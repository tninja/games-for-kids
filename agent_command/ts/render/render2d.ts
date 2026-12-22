// High-DPI HTML5 Canvas 2D Sci-Fi Tactical Blueprint renderer.
// Runs smoothly at 60fps without WebGL and serves as both the tactical 2D mode and automatic WebGL fallback.

import { STRATUM_LABELS, t } from "../content/i18n";
import type { HubEdge, HubNode, HubRenderState, Stratum } from "../types";
import {
  colorForEdgeKind,
  colorForNodeKind,
  PALETTE,
  type RendererAdapter,
  type RendererCallbacks,
  stratumColor,
} from "./adapter";

interface StarParticle {
  x: number;
  y: number;
  r: number;
  speed: number;
  alpha: number;
}

interface HitTarget {
  kind: "node" | "edge";
  id: string;
  x: number;
  y: number;
  r: number;
}

function hex(c: number): string {
  return `#${c.toString(16).padStart(6, "0")}`;
}

function rgba(c: number, a: number): string {
  const r = (c >> 16) & 255;
  const g = (c >> 8) & 255;
  const b = c & 255;
  return `rgba(${r},${g},${b},${a})`;
}

export class OrbitalRenderer2D implements RendererAdapter {
  public readonly mode = "2d" as const;
  private container: HTMLElement | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private callbacks: RendererCallbacks;
  private state: HubRenderState | null = null;

  private stars: StarParticle[] = [];
  private hits: HitTarget[] = [];
  private hoveredId: string | null = null;
  private rafId = 0;
  private elapsed = 0;
  private lastTime = 0;
  private width = 900;
  private height = 560;

  private boundPointerDown: ((e: PointerEvent) => void) | null = null;
  private boundPointerMove: ((e: PointerEvent) => void) | null = null;

  constructor(callbacks: RendererCallbacks) {
    this.callbacks = callbacks;
  }

  public async mount(container: HTMLElement): Promise<boolean> {
    this.container = container;
    container.replaceChildren();
    const canvas = document.createElement("canvas");
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return false;
    }
    this.canvas = canvas;
    this.ctx = ctx;

    this.initStars();
    this.resize();

    this.boundPointerDown = (e: PointerEvent) => {
      const hit = this.pickAt(e);
      if (!hit) {
        this.callbacks.onClearSelection();
      } else if (hit.kind === "node") {
        this.callbacks.onSelectNode(hit.id);
      } else {
        this.callbacks.onSelectEdge(hit.id);
      }
    };
    this.boundPointerMove = (e: PointerEvent) => {
      const hit = this.pickAt(e);
      this.hoveredId = hit ? hit.id : null;
      if (this.canvas) {
        this.canvas.style.cursor = hit ? "pointer" : "default";
      }
    };

    canvas.addEventListener("pointerdown", this.boundPointerDown);
    canvas.addEventListener("pointermove", this.boundPointerMove);

    this.lastTime = performance.now();
    this.startLoop();
    return true;
  }

  public update(state: HubRenderState): void {
    this.state = state;
  }

  public resize(): void {
    if (!this.container || !this.canvas || !this.ctx) {
      return;
    }
    const rect = this.container.getBoundingClientRect();
    this.width = Math.max(320, Math.floor(rect.width));
    this.height = Math.max(300, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  public dispose(): void {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    if (this.canvas) {
      if (this.boundPointerDown) {
        this.canvas.removeEventListener("pointerdown", this.boundPointerDown);
      }
      if (this.boundPointerMove) {
        this.canvas.removeEventListener("pointermove", this.boundPointerMove);
      }
    }
    if (this.container) {
      this.container.replaceChildren();
    }
    this.canvas = null;
    this.ctx = null;
    this.container = null;
  }

  private initStars(): void {
    this.stars = [];
    for (let i = 0; i < 48; i += 1) {
      this.stars.push({
        x: ((i * 137) % 1000) / 1000,
        y: ((i * 263) % 1000) / 1000,
        r: 0.9 + (i % 3) * 0.7,
        speed: 0.008 + (i % 5) * 0.004,
        alpha: 0.16 + (i % 4) * 0.12,
      });
    }
  }

  private projectNode(node: HubNode): { x: number; y: number } {
    const padX = Math.max(84, this.width * 0.13);
    const usableW = Math.max(180, this.width - padX * 2);
    const x = padX + ((node.x + 1) * 0.5) * usableW;

    let bandCenter = this.height * 0.51;
    if (node.stratum === "governance") {
      bandCenter = this.height * 0.21;
    } else if (node.stratum === "foundation") {
      bandCenter = this.height * 0.8;
    }
    const jitterY = Math.max(-24, Math.min(24, -node.y * 28));
    return { x, y: bandCenter + jitterY };
  }

  private pickAt(e: PointerEvent): HitTarget | null {
    if (!this.canvas) {
      return null;
    }
    const rect = this.canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    // Prefer nodes over edge midpoints
    for (const h of this.hits) {
      if (h.kind === "node" && Math.hypot(px - h.x, py - h.y) <= h.r) {
        return h;
      }
    }
    for (const h of this.hits) {
      if (h.kind === "edge" && Math.hypot(px - h.x, py - h.y) <= h.r) {
        return h;
      }
    }
    return null;
  }

  private startLoop(): void {
    const frame = (now: number): void => {
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
      this.lastTime = now;
      this.elapsed += dt;
      this.draw(dt);
      this.rafId = requestAnimationFrame(frame);
    };
    this.rafId = requestAnimationFrame(frame);
  }

  private draw(dt: number): void {
    const ctx = this.ctx;
    if (!ctx) {
      return;
    }

    // Background orbital blueprint gradient
    const bg = ctx.createLinearGradient(0, 0, 0, this.height);
    bg.addColorStop(0, "#060e1f");
    bg.addColorStop(0.5, "#081427");
    bg.addColorStop(1, "#050b16");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, this.width, this.height);

    // Tactical blueprint grid
    ctx.strokeStyle = "rgba(56, 232, 255, 0.06)";
    ctx.lineWidth = 1;
    const gridStep = 40;
    for (let x = 0; x < this.width; x += gridStep) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, this.height);
      ctx.stroke();
    }
    for (let y = 0; y < this.height; y += gridStep) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(this.width, y);
      ctx.stroke();
    }

    // Drifting ambient telemetry motes
    for (const s of this.stars) {
      s.x = (s.x + s.speed * dt) % 1;
      ctx.fillStyle = `rgba(116, 232, 255, ${s.alpha})`;
      ctx.beginPath();
      ctx.arc(s.x * this.width, s.y * this.height, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    const st = this.state;
    if (!st) {
      return;
    }

    // 3 Stratum Horizontal Deck Bands
    const strata: Array<{ key: Stratum; y0: number; y1: number }> = [
      { key: "governance", y0: 14, y1: this.height * 0.34 },
      { key: "execution", y0: this.height * 0.36, y1: this.height * 0.65 },
      { key: "foundation", y0: this.height * 0.67, y1: this.height - 14 },
    ];
    for (const band of strata) {
      const col = stratumColor(band.key);
      ctx.fillStyle = rgba(col, 0.035);
      ctx.strokeStyle = rgba(col, 0.18);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(14, band.y0, this.width - 28, band.y1 - band.y0, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = rgba(col, 0.72);
      ctx.font = "600 11px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillText(t(STRATUM_LABELS[band.key], st.lang).toUpperCase(), 26, band.y0 + 18);
    }

    this.hits = [];
    const posMap = new Map<string, { x: number; y: number }>();
    for (const node of st.topology.nodes) {
      posMap.set(node.id, this.projectNode(node));
    }

    // Draw edges & animated telemetry packets
    for (const edge of st.topology.edges) {
      const from = posMap.get(edge.from);
      const to = posMap.get(edge.to);
      if (!from || !to) {
        continue;
      }
      this.drawEdge(ctx, edge, from, to, st);
    }

    // Draw nodes
    for (const node of st.topology.nodes) {
      const pos = posMap.get(node.id);
      if (!pos) {
        continue;
      }
      this.drawNode(ctx, node, pos, st);
    }

    // Active Module Telemetry Strip along top right
    const activeCount = st.topology.enabledModules.length;
    ctx.fillStyle = "rgba(8, 22, 42, 0.85)";
    ctx.strokeStyle = "rgba(56, 232, 255, 0.32)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(this.width - 210, 20, 188, 28, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#9be8ff";
    ctx.font = "600 11px system-ui, sans-serif";
    ctx.fillText(
      st.lang === "zh"
        ? `2D 战术蓝图 · 已启模块 ${activeCount}`
        : `2D Blueprint · ${activeCount} Modules Active`,
      this.width - 196,
      38,
    );
  }

  private drawEdge(
    ctx: CanvasRenderingContext2D,
    edge: HubEdge,
    from: { x: number; y: number },
    to: { x: number; y: number },
    st: HubRenderState,
  ): void {
    const col = colorForEdgeKind(edge.kind);
    const selected = st.selectedEdgeId === edge.id;
    const hovered = this.hoveredId === edge.id;
    const mx = (from.x + to.x) * 0.5;
    const my = (from.y + to.y) * 0.5;
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const len = Math.max(1, Math.hypot(dx, dy));
    const curveLift = Math.min(46, len * 0.16);
    const cx = mx - (dy / len) * curveLift;
    const cy = my + (dx / len) * curveLift;

    ctx.save();
    if (edge.kind === "unbounded_link") {
      ctx.setLineDash([7, 5]);
      ctx.lineDashOffset = -this.elapsed * 28;
    }
    let edgeWidth = 2.1;
    if (selected || hovered) {
      edgeWidth = 3.4;
    } else if (edge.kind === "unbounded_link") {
      edgeWidth = 2.6;
    }
    ctx.strokeStyle = selected ? "#ffffff" : rgba(col, hovered ? 0.95 : 0.72);
    ctx.lineWidth = edgeWidth;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.quadraticCurveTo(cx, cy, to.x, to.y);
    ctx.stroke();
    ctx.restore();

    // Flowing signal packet along Bezier curve
    const speed = st.simulating ? 0.95 : 0.35;
    const pT = (this.elapsed * speed + edge.id.charCodeAt(edge.id.length - 1) * 0.17) % 1;
    const inv = 1 - pT;
    const px = inv * inv * from.x + 2 * inv * pT * cx + pT * pT * to.x;
    const py = inv * inv * from.y + 2 * inv * pT * cy + pT * pT * to.y;

    ctx.fillStyle = hex(col);
    ctx.shadowColor = hex(col);
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(px, py, st.simulating ? 5.2 : 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Edge interactive midpoint badge
    const bX = 0.25 * from.x + 0.5 * cx + 0.25 * to.x;
    const bY = 0.25 * from.y + 0.5 * cy + 0.25 * to.y;
    this.hits.push({ kind: "edge", id: edge.id, x: bX, y: bY, r: 16 });

    if (edge.crisisTarget && !edge.inspected) {
      const pulse = 11 + Math.sin(this.elapsed * 6) * 4;
      ctx.strokeStyle = rgba(PALETTE.amberWarn, 0.85);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(bX, bY, pulse, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.fillStyle = selected ? "#102846" : "rgba(6, 15, 30, 0.9)";
    ctx.strokeStyle = selected ? "#ffffff" : rgba(col, 0.8);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(bX, bY, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = hex(col);
    ctx.font = "700 9px ui-monospace, monospace";
    ctx.textAlign = "center";
    ctx.fillText(edge.kind === "unbounded_link" ? "!" : "⚡", bX, bY + 3);
    ctx.textAlign = "left";
  }

  private drawNode(
    ctx: CanvasRenderingContext2D,
    node: HubNode,
    pos: { x: number; y: number },
    st: HubRenderState,
  ): void {
    const col = colorForNodeKind(node.kind);
    const selected = st.selectedNodeId === node.id;
    const hovered = this.hoveredId === node.id;
    const hasFault = Boolean(node.faultTag);
    const radius = 25;

    this.hits.push({ kind: "node", id: node.id, x: pos.x, y: pos.y, r: radius + 7 });

    // Crisis alert pulsing ring
    if ((node.crisisTarget && !node.inspected) || hasFault) {
      const pulse = radius + 7 + Math.sin(this.elapsed * 5.5) * 4;
      ctx.strokeStyle = rgba(hasFault ? PALETTE.crimsonFault : PALETTE.amberWarn, 0.8);
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, pulse, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Zero-Trust Sandbox hexagonal shield halo
    if (node.sandboxed) {
      ctx.strokeStyle = rgba(PALETTE.emeraldGov, 0.82);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let i = 0; i < 6; i += 1) {
        const a = (Math.PI / 3) * i + this.elapsed * 0.4;
        const hx = pos.x + Math.cos(a) * (radius + 6);
        const hy = pos.y + Math.sin(a) * (radius + 6);
        if (i === 0) {
          ctx.moveTo(hx, hy);
        } else {
          ctx.lineTo(hx, hy);
        }
      }
      ctx.closePath();
      ctx.stroke();
    }

    // Octagonal node chassis
    let nodeStroke = hex(col);
    if (selected) {
      nodeStroke = "#ffffff";
    } else if (hasFault) {
      nodeStroke = hex(PALETTE.crimsonFault);
    }
    ctx.fillStyle = selected ? "#143054" : "#0b1a30";
    ctx.strokeStyle = nodeStroke;
    ctx.lineWidth = selected || hovered ? 3 : 2;
    ctx.beginPath();
    for (let i = 0; i < 8; i += 1) {
      const a = (Math.PI / 4) * i + Math.PI / 8;
      const nx = pos.x + Math.cos(a) * radius;
      const ny = pos.y + Math.sin(a) * radius;
      if (i === 0) {
        ctx.moveTo(nx, ny);
      } else {
        ctx.lineTo(nx, ny);
      }
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner energy core glow
    ctx.fillStyle = rgba(hasFault ? PALETTE.crimsonFault : col, 0.35);
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 11, 0, Math.PI * 2);
    ctx.fill();

    // Authority badge
    ctx.fillStyle = "#e6f4ff";
    ctx.font = "700 10px ui-monospace, monospace";
    ctx.textAlign = "center";
    ctx.fillText(`L${node.authorityTier}`, pos.x, pos.y + 4);

    // Status pills (Contract / Hygiene / Calibrated)
    const badges: string[] = [];
    if (node.contractValidated) badges.push("C");
    if (node.memoryHygiene) badges.push("M");
    if (node.calibrated) badges.push("✓");
    if (badges.length > 0) {
      ctx.fillStyle = "#34f5a8";
      ctx.font = "700 9px ui-monospace, monospace";
      ctx.fillText(badges.join("·"), pos.x, pos.y - radius - 6);
    }

    // Bilingual node label pill
    const title = t(node.label, st.lang);
    ctx.font = "600 11px system-ui, -apple-system, sans-serif";
    const textW = Math.min(180, ctx.measureText(title).width + 16);
    ctx.fillStyle = "rgba(5, 12, 24, 0.9)";
    ctx.strokeStyle = rgba(col, 0.45);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(pos.x - textW / 2, pos.y + radius + 5, textW, 20, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#e2f1ff";
    ctx.fillText(title, pos.x, pos.y + radius + 19, 170);
    ctx.textAlign = "left";
  }
}
