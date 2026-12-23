// High-DPI HTML5 Canvas 2D Bioluminescent Bio-Citadel renderer.
// Guarantees crisp 60fps tactical blueprint visuals AND true WebGL-free fallback.

import { t } from "../content/i18n";
import { CONNASCENCE_WEIGHT } from "../engine/metrics";
import type { CitadelEdge, CitadelNode, CitadelRenderState } from "../types";
import {
  colorForEdgeKind,
  colorForNodeKind,
  PALETTE,
  type RendererAdapter,
  type RendererCallbacks,
  teamColor,
} from "./adapter";

interface Plankton {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
}

interface HitCircle {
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

export class BioCitadelRenderer2D implements RendererAdapter {
  public readonly mode = "2d" as const;
  private container: HTMLElement | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private callbacks: RendererCallbacks;
  private state: CitadelRenderState | null = null;

  private plankton: Plankton[] = [];
  private hits: HitCircle[] = [];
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
    if (!ctx) return false;
    this.canvas = canvas;
    this.ctx = ctx;

    this.initPlankton();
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
    const loop = (now: number): void => {
      this.rafId = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;
      this.elapsed += dt;
      this.draw();
    };
    this.rafId = requestAnimationFrame(loop);
    return true;
  }

  private initPlankton(): void {
    this.plankton = [];
    for (let i = 0; i < 46; i += 1) {
      this.plankton.push({
        x: ((i * 197) % 1000) / 1000,
        y: ((i * 353) % 1000) / 1000,
        r: 1.2 + (i % 4) * 0.7,
        vx: ((i % 7) - 3) * 0.004 || 0.003,
        vy: -0.005 - (i % 5) * 0.002,
        alpha: 0.16 + (i % 5) * 0.07,
      });
    }
  }

  public update(state: CitadelRenderState): void {
    this.state = state;
  }

  public resize(): void {
    if (!this.container || !this.canvas || !this.ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = Math.max(320, this.container.clientWidth || 900);
    this.height = Math.max(240, this.container.clientHeight || 560);
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  private toScreen(pos: { x: number; z: number }): { x: number; y: number } {
    const cx = this.width * 0.5;
    const cy = this.height * 0.56;
    const rx = Math.min(this.width * 0.36, 340);
    const ry = Math.min(this.height * 0.31, 210);
    return { x: cx + pos.x * rx, y: cy + pos.z * ry };
  }

  private pickAt(e: PointerEvent): HitCircle | null {
    if (!this.canvas) return null;
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    // Check nodes first, then edges
    for (let i = this.hits.length - 1; i >= 0; i -= 1) {
      const h = this.hits[i];
      if (Math.hypot(x - h.x, y - h.y) <= h.r) {
        return h;
      }
    }
    return null;
  }

  private drawPolygon(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    sides: number,
    rotOffset = 0,
    yScale = 1,
  ): void {
    ctx.beginPath();
    for (let k = 0; k < sides; k += 1) {
      const ang = ((Math.PI * 2) / sides) * k + rotOffset;
      const px = cx + Math.cos(ang) * r;
      const py = cy + Math.sin(ang) * r * yScale;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  }

  private draw(): void {
    const ctx = this.ctx;
    const state = this.state;
    if (!ctx || !state) return;

    const w = this.width;
    const h = this.height;
    this.hits = [];

    // 1. Deep-reef bioluminescent backdrop
    const bgGrad = ctx.createRadialGradient(w * 0.5, h * 0.52, 24, w * 0.5, h * 0.52, Math.max(w, h) * 0.65);
    bgGrad.addColorStop(0, "#0e3348");
    bgGrad.addColorStop(0.55, "#082030");
    bgGrad.addColorStop(1, "#04111a");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle concentric blueprint strata rings & crosshairs
    ctx.save();
    ctx.strokeStyle = "rgba(82, 184, 212, 0.14)";
    ctx.lineWidth = 1;
    const cx = w * 0.5;
    const cy = h * 0.56;
    for (const frac of [0.18, 0.3, 0.42]) {
      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(w, h) * frac, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Stratum label hints
    ctx.fillStyle = "rgba(142, 216, 232, 0.42)";
    ctx.font = "600 10px ui-monospace, monospace";
    ctx.textAlign = "left";
    ctx.fillText(
      state.lang === "zh" ? "▲ 治理层 · 适应度函数 (Fitness Functions)" : "▲ GOVERNANCE LAYER · FITNESS FUNCTIONS",
      16,
      24,
    );
    ctx.fillText(
      state.lang === "zh" ? "▼ 数据层 · 演化式数据库 (Evolutionary Data)" : "▼ DATA LAYER · EVOLUTIONARY DATABASE",
      16,
      h - 14,
    );
    ctx.restore();

    // Floating plankton
    for (const pl of this.plankton) {
      pl.x = (pl.x + pl.vx * 0.08 + 1) % 1;
      pl.y = (pl.y + pl.vy * 0.08 + 1) % 1;
      const shimmer = pl.alpha * (0.65 + 0.35 * Math.sin(this.elapsed * 2.2 + pl.x * 14));
      ctx.fillStyle = `rgba(126, 249, 255, ${shimmer.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(pl.x * w, pl.y * h, pl.r, 0, Math.PI * 2);
      ctx.fill();
    }

    const nodeMap = new Map<string, CitadelNode>();
    for (const n of state.topology.nodes) nodeMap.set(n.id, n);

    const pulseWave = 0.5 + 0.5 * Math.sin(this.elapsed * 4.5);

    // 2. Quantum grouping halos
    for (const qGroup of state.metrics.quantaGroups) {
      if (qGroup.length < 2) continue;
      let sx = 0;
      let sy = 0;
      const pts: Array<{ x: number; y: number }> = [];
      for (const id of qGroup) {
        const n = nodeMap.get(id);
        if (!n) continue;
        const p = this.toScreen(n.pos);
        sx += p.x;
        sy += p.y;
        pts.push(p);
      }
      if (pts.length === 0) continue;
      const gx = sx / pts.length;
      const gy = sy / pts.length;
      let maxR = 64;
      for (const p of pts) maxR = Math.max(maxR, Math.hypot(p.x - gx, p.y - gy) + 48);

      ctx.save();
      ctx.fillStyle = "rgba(26, 86, 114, 0.14)";
      ctx.strokeStyle = "rgba(75, 227, 193, 0.28)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.arc(gx, gy, maxR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 3. Sky Governance Canopy (top arc of Fitness Sentinels)
    const sentinels = state.topology.sentinels;
    const arcY = 48;
    ctx.save();
    ctx.strokeStyle = "rgba(62, 242, 165, 0.32)";
    ctx.lineWidth = state.topology.pipeline.fanOutParallel ? 2.5 : 1.5;
    ctx.beginPath();
    ctx.moveTo(w * 0.16, arcY + 12);
    ctx.quadraticCurveTo(w * 0.5, arcY - 22, w * 0.84, arcY + 12);
    ctx.stroke();

    const sCount = Math.max(1, sentinels.length);
    for (let i = 0; i < sentinels.length; i += 1) {
      const s = sentinels[i];
      const frac = sCount === 1 ? 0.5 : i / (sCount - 1);
      const sx = w * (0.22 + frac * 0.56);
      const sy = arcY + Math.pow((frac - 0.5) * 2, 2) * 10;
      const col = s.enabled ? PALETTE.sentinelEmerald : PALETTE.sentinelOff;
      if (s.enabled) {
        ctx.fillStyle = rgba(col, 0.18 + pulseWave * 0.1);
        ctx.beginPath();
        ctx.arc(sx, sy, 13 + pulseWave * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = rgba(col, s.enabled ? 0.95 : 0.45);
      this.drawPolygon(ctx, sx, sy, s.enabled ? 8.5 : 6.5, 4, Math.PI / 4);
      ctx.fill();
    }

    // Permanent Built Architecture Wonders glowing along upper corners (Civilization II Empire Growth!)
    if (state.builtWonders.length > 0) {
      ctx.font = "700 11px system-ui, sans-serif";
      ctx.textAlign = "right";
      ctx.fillStyle = "#ffd166";
      const label =
        state.lang === "zh"
          ? `🏛 架构奇观 ${state.builtWonders.length}/9 · ${state.year}`
          : `🏛 Wonders ${state.builtWonders.length}/9 · ${state.year}`;
      ctx.fillText(label, w - 16, 22);
      for (let i = 0; i < state.builtWonders.length; i += 1) {
        const wonder = state.builtWonders[i];
        const wx = w - 22 - i * 24;
        const wy = 42;
        ctx.fillStyle = rgba(wonder.color, 0.24);
        ctx.strokeStyle = hex(wonder.color);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(wx, wy, 9.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#fff8dc";
        ctx.font = "11px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(wonder.icon, wx, wy + 4);
      }
    }
    ctx.restore();

    // 4. Organic Bezier Hyphae Edges & animated packets
    const cycleNodes = new Set<string>();
    for (const cyc of state.metrics.cycles) {
      for (const id of cyc) cycleNodes.add(id);
    }

    const edgeMidpoints: Array<{ edge: CitadelEdge; cx: number; cy: number; col: number }> = [];

    for (const edge of state.topology.edges) {
      const a = nodeMap.get(edge.from);
      const b = nodeMap.get(edge.to);
      if (!a || !b) continue;
      const pa = this.toScreen(a.pos);
      const pb = this.toScreen(b.pos);
      const mx = (pa.x + pb.x) * 0.5;
      const my = (pa.y + pb.y) * 0.5;
      const dx = pb.x - pa.x;
      const dy = pb.y - pa.y;
      const len = Math.hypot(dx, dy) || 1;
      const qx = mx - (dy / len) * 32;
      const qy = my + (dx / len) * 32;
      // Actual point at u=0.5 on quadratic curve
      const midX = 0.25 * pa.x + 0.5 * qx + 0.25 * pb.x;
      const midY = 0.25 * pa.y + 0.5 * qy + 0.25 * pb.y;

      const inCycle =
        cycleNodes.has(edge.from) && cycleNodes.has(edge.to) && edge.kind !== "async_event";
      const col = inCycle ? PALETTE.dangerCrimson : colorForEdgeKind(edge.kind);
      const thickness = 1.8 + Math.min(4.6, (CONNASCENCE_WEIGHT[edge.connascence] || 2) * 0.42);
      const isSelected = state.selectedEdgeId === edge.id;

      ctx.save();
      ctx.strokeStyle = rgba(col, isSelected ? 1 : 0.78);
      ctx.lineWidth = isSelected ? thickness + 1.5 : thickness;
      ctx.shadowColor = hex(col);
      ctx.shadowBlur = isSelected ? 12 : 6;
      if (edge.kind === "async_event") {
        ctx.setLineDash([7, 5]);
      }
      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.quadraticCurveTo(qx, qy, pb.x, pb.y);
      ctx.stroke();
      ctx.restore();

      // Expand/Contract dual-root emerald parallel arc
      if (
        (edge.kind === "shared_db" || a.layer === "root" || b.layer === "root") &&
        (state.topology.data.expandContractStage === "expand" ||
          state.topology.data.expandContractStage === "migrate")
      ) {
        ctx.save();
        ctx.strokeStyle = rgba(PALETTE.sentinelEmerald, 0.72);
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.quadraticCurveTo(mx + (dy / len) * 28, my - (dx / len) * 28, pb.x, pb.y);
        ctx.stroke();
        ctx.restore();
      }

      // Direction arrowhead near target
      const uArr = 0.72;
      const invA = 1 - uArr;
      const ax = invA * invA * pa.x + 2 * invA * uArr * qx + uArr * uArr * pb.x;
      const ay = invA * invA * pa.y + 2 * invA * uArr * qy + uArr * uArr * pb.y;
      const tx = 2 * invA * (qx - pa.x) + 2 * uArr * (pb.x - qx);
      const ty = 2 * invA * (qy - pa.y) + 2 * uArr * (pb.y - qy);
      const ang = Math.atan2(ty, tx);
      ctx.fillStyle = hex(col);
      ctx.beginPath();
      ctx.moveTo(ax + Math.cos(ang) * 7, ay + Math.sin(ang) * 7);
      ctx.lineTo(ax + Math.cos(ang + 2.5) * 6, ay + Math.sin(ang + 2.5) * 6);
      ctx.lineTo(ax + Math.cos(ang - 2.5) * 6, ay + Math.sin(ang - 2.5) * 6);
      ctx.closePath();
      ctx.fill();

      // Animated bioluminescent flow packet
      const u = (this.elapsed * 0.42 + (edge.id.charCodeAt(edge.id.length - 1) % 7) * 0.14) % 1;
      const inv = 1 - u;
      const px = inv * inv * pa.x + 2 * inv * u * qx + u * u * pb.x;
      const py = inv * inv * pa.y + 2 * inv * u * qy + u * u * pb.y;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(px, py, 3.2, 0, Math.PI * 2);
      ctx.fill();

      edgeMidpoints.push({ edge, cx: midX, cy: midY, col });
    }

    // Active simulation pulses
    if (state.activeFrame) {
      const waveU = (this.elapsed * 1.35) % 1;
      for (const pulse of state.activeFrame.pulses) {
        const a = nodeMap.get(pulse.fromId);
        const b = nodeMap.get(pulse.toId);
        if (!a || !b) continue;
        const pa = this.toScreen(a.pos);
        const pb = this.toScreen(b.pos);
        const px = pa.x + (pb.x - pa.x) * waveU;
        const py = pa.y + (pb.y - pa.y) * waveU;
        let col = PALETTE.sidecarCyan;
        if (pulse.kind === "corruption") col = PALETTE.dangerCrimson;
        else if (pulse.kind === "intercept") col = PALETTE.sentinelEmerald;
        ctx.fillStyle = rgba(col, 0.35);
        ctx.beginPath();
        ctx.arc(px, py, 8 + pulseWave * 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(px, py, 3.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Draw clickable edge midpoint orbs (pushed first to hits so nodes take priority if overlapping)
    for (const em of edgeMidpoints) {
      const { edge, cx: ex, cy: ey, col } = em;
      const sel = state.selectedEdgeId === edge.id || this.hoveredId === edge.id;
      const r = sel ? 12 : 9.5;
      ctx.fillStyle = "rgba(13, 38, 55, 0.94)";
      ctx.strokeStyle = edge.crisisTarget && !edge.inspected ? hex(PALETTE.crisisAmber) : hex(col);
      ctx.lineWidth = sel ? 2.8 : 2;
      ctx.beginPath();
      ctx.arc(ex, ey, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = hex(col);
      ctx.beginPath();
      ctx.arc(ex, ey, 3.4, 0, Math.PI * 2);
      ctx.fill();

      if (edge.crisisTarget && !edge.inspected) {
        ctx.fillStyle = "#ffd166";
        ctx.font = "800 12px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("!", ex, ey - 14);
      }

      this.hits.push({ kind: "edge", id: edge.id, x: ex, y: ey, r: 15 });
    }

    // 5. Sculpted Coral Citadel Nodes
    for (const node of state.topology.nodes) {
      const p = this.toScreen(node.pos);
      const col = colorForNodeKind(node.kind);
      const selected = state.selectedNodeId === node.id;
      const hovered = this.hoveredId === node.id;
      const liveHealth = state.activeFrame?.nodeHealth[node.id] ?? node.health;
      let radius = 28;
      if (node.kind === "monolith") radius = 36;
      else if (node.layer === "root") radius = 30;

      // Pulsing crisis beacon
      if (node.crisisTarget && !node.inspected) {
        ctx.strokeStyle = rgba(PALETTE.crisisAmber, 0.9 - pulseWave * 0.55);
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius + 12 + pulseWave * 14, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Conway team guild halo
      ctx.strokeStyle = rgba(teamColor(node.teamId), 0.48);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius + 11, 0, Math.PI * 2);
      ctx.stroke();

      // Sidecar translucent glass shell
      if (node.hasSidecar || node.hasServiceMesh) {
        ctx.strokeStyle = rgba(PALETTE.sidecarCyan, 0.85);
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius + 6, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Golden hexagonal ACL shield
      if (node.hasAcl) {
        ctx.strokeStyle = hex(PALETTE.aclGold);
        ctx.lineWidth = 2.4;
        this.drawPolygon(ctx, p.x, p.y, radius + 9, 6, -Math.PI / 6);
        ctx.stroke();
      }

      // Main sculpted coral silhouette
      ctx.save();
      ctx.shadowColor = hex(col);
      let glowBlur = 8;
      if (selected) glowBlur = 18;
      else if (hovered) glowBlur = 12;
      ctx.shadowBlur = glowBlur;
      if (node.layer === "root") {
        ctx.fillStyle = rgba(col, 0.28);
        ctx.strokeStyle = selected ? "#ffffff" : hex(col);
        ctx.lineWidth = selected ? 3.2 : 2.2;
        this.drawPolygon(ctx, p.x, p.y, radius, 6, 0, 0.88);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = rgba(col, 0.85);
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius * 0.42, 0, Math.PI * 2);
        ctx.fill();
      } else if (node.kind === "monolith") {
        ctx.fillStyle = rgba(col, 0.34);
        ctx.beginPath();
        ctx.arc(p.x - 10, p.y - 5, 18, 0, Math.PI * 2);
        ctx.arc(p.x + 10, p.y - 5, 18, 0, Math.PI * 2);
        ctx.arc(p.x, p.y + 8, 21, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = selected ? "#ffffff" : hex(col);
        ctx.lineWidth = selected ? 3.2 : 2.4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = rgba(PALETTE.coralPearl, 0.92);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 11, 0, Math.PI * 2);
        ctx.fill();
      } else if (node.kind === "gateway") {
        ctx.fillStyle = rgba(col, 0.3);
        ctx.strokeStyle = selected ? "#ffffff" : hex(col);
        ctx.lineWidth = selected ? 3.2 : 2.2;
        this.drawPolygon(ctx, p.x, p.y, radius, 4, 0);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const grad = ctx.createRadialGradient(p.x - 6, p.y - 6, 3, p.x, p.y, radius);
        grad.addColorStop(0, hex(PALETTE.coralPearl));
        grad.addColorStop(0.55, rgba(col, 0.72));
        grad.addColorStop(1, rgba(col, 0.22));
        ctx.fillStyle = grad;
        ctx.strokeStyle = selected ? "#ffffff" : hex(col);
        ctx.lineWidth = selected ? 3.2 : 2.2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();

      // Antipattern crimson spores
      if (node.antipattern !== "none") {
        ctx.strokeStyle = hex(PALETTE.dangerCrimson);
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius + 3, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = hex(PALETTE.dangerCrimson);
        for (let k = 0; k < 5; k += 1) {
          const ang = (Math.PI * 2 * k) / 5 + this.elapsed * 0.4;
          ctx.beginPath();
          ctx.arc(
            p.x + Math.cos(ang) * (radius - 1),
            p.y + Math.sin(ang) * (radius - 1),
            4,
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }
      }

      // Health bar
      const hpRatio = Math.max(0.05, Math.min(1, liveHealth / 100));
      const bw = 48;
      ctx.fillStyle = "rgba(6, 22, 33, 0.9)";
      ctx.fillRect(p.x - bw / 2, p.y + radius + 7, bw, 5);
      let hpColor = PALETTE.dangerCrimson;
      if (hpRatio > 0.65) hpColor = PALETTE.sentinelEmerald;
      else if (hpRatio > 0.4) hpColor = PALETTE.crisisAmber;
      ctx.fillStyle = hex(hpColor);
      ctx.fillRect(p.x - bw / 2, p.y + radius + 7, bw * hpRatio, 5);

      // Quantum pill above node
      ctx.fillStyle = "#8ed8e8";
      ctx.font = "600 10px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.fillText(
        `${node.quantumId.toUpperCase()} · ${node.layer === "root" ? "DATA" : node.tier.toUpperCase()}`,
        p.x,
        p.y - radius - 11,
      );

      // Bilingual node label below health bar
      ctx.fillStyle = "#e8f6fa";
      ctx.font = "600 12px system-ui, -apple-system, sans-serif";
      ctx.fillText(t(node.label, state.lang), p.x, p.y + radius + 25);

      this.hits.push({ kind: "node", id: node.id, x: p.x, y: p.y, r: radius + 8 });
    }
  }

  public dispose(): void {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    if (this.canvas && this.boundPointerDown) {
      this.canvas.removeEventListener("pointerdown", this.boundPointerDown);
    }
    if (this.canvas && this.boundPointerMove) {
      this.canvas.removeEventListener("pointermove", this.boundPointerMove);
    }
    this.canvas = null;
    this.ctx = null;
    if (this.container) {
      this.container.replaceChildren();
    }
  }
}
