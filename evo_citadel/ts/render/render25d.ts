// Sunlit Civilization II-inspired 2.5D Isometric Architectural Diorama renderer.
// High-DPI Retina HTML5 Canvas with true painter-sorted isometric buildings, terraced island cliffs,
// animated harbor water, sky-bridges, ACL walls, Sidecar annexes, Governance Obelisks & permanent Wonders.

import { t } from "../content/i18n";
import { CONNASCENCE_WEIGHT } from "../engine/metrics";
import type { CitadelEdge, CitadelNode, CitadelRenderState, WonderDefinition } from "../types";
import {
  colorForEdgeKind,
  PALETTE,
  type RendererAdapter,
  type RendererCallbacks,
  teamColor,
} from "./adapter";

interface HitBox {
  kind: "node" | "edge";
  id: string;
  x: number;
  y: number;
  r: number;
}

interface Cloud {
  x: number;
  y: number;
  scale: number;
  speed: number;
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

// Shade a 24-bit RGB color by a brightness factor (e.g., 1.15 sunlit, 0.72 shadow)
function shade(c: number, factor: number): string {
  const r = Math.min(255, Math.max(0, Math.round(((c >> 16) & 255) * factor)));
  const g = Math.min(255, Math.max(0, Math.round(((c >> 8) & 255) * factor)));
  const b = Math.min(255, Math.max(0, Math.round((c & 255) * factor)));
  return `rgb(${r},${g},${b})`;
}

function buildingColors(kind: CitadelNode["kind"]): { wall: number; roof: number; accent: number } {
  switch (kind) {
    case "monolith":
      return { wall: 0xebd9c3, roof: 0xd46a4c, accent: 0xf4a261 };
    case "service":
      return { wall: 0xe6f2f5, roof: 0x2ec4b6, accent: 0x7ef9ff };
    case "ui":
      return { wall: 0xece9fa, roof: 0x7b6cf6, accent: 0x9ef0ff };
    case "gateway":
      return { wall: 0xe4effa, roof: 0x3a86ff, accent: 0xffd166 };
    case "database":
      return { wall: 0xc2b29f, roof: 0xe09f3e, accent: 0xffca62 };
    case "data_product":
      return { wall: 0xd8f3f8, roof: 0x00b4d8, accent: 0x72efdd };
    case "cots":
      return { wall: 0xd6bfa2, roof: 0x8d6e4e, accent: 0xe9c46a };
    case "legacy":
      return { wall: 0xcfc4b8, roof: 0x7a6c5d, accent: 0xc4a484 };
    case "sacrificial":
      return { wall: 0xf3f5dc, roof: 0x8ac926, accent: 0xffd166 };
  }
}

export class BioCitadelRenderer25D implements RendererAdapter {
  public readonly mode = "2.5d" as const;
  private container: HTMLElement | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private callbacks: RendererCallbacks;
  private state: CitadelRenderState | null = null;

  private width = 900;
  private height = 560;
  private elapsed = 0;
  private lastTime = 0;
  private rafId = 0;

  // Interactive pan & zoom camera
  private panX = 0;
  private panY = 12;
  private zoom = 1.0;
  private dragging = false;
  private dragMoved = false;
  private dragStart = { x: 0, y: 0 };

  private hits: HitBox[] = [];
  private hoveredId: string | null = null;
  private clouds: Cloud[] = [];

  private boundPointerDown: ((e: PointerEvent) => void) | null = null;
  private boundPointerMove: ((e: PointerEvent) => void) | null = null;
  private boundPointerUp: ((e: PointerEvent) => void) | null = null;
  private boundWheel: ((e: WheelEvent) => void) | null = null;
  private boundDblClick: (() => void) | null = null;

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

    this.initClouds();
    this.resize();
    this.attachEvents(canvas);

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

  private initClouds(): void {
    this.clouds = [];
    for (let i = 0; i < 6; i += 1) {
      this.clouds.push({
        x: ((i * 211) % 1000) / 1000,
        y: 0.06 + (i % 3) * 0.07,
        scale: 0.75 + (i % 3) * 0.3,
        speed: 0.005 + (i % 4) * 0.002,
      });
    }
  }

  private attachEvents(canvas: HTMLCanvasElement): void {
    this.boundPointerDown = (e: PointerEvent) => {
      this.dragging = true;
      this.dragMoved = false;
      this.dragStart = { x: e.clientX, y: e.clientY };
    };
    this.boundPointerMove = (e: PointerEvent) => {
      if (this.dragging) {
        const dx = e.clientX - this.dragStart.x;
        const dy = e.clientY - this.dragStart.y;
        if (Math.abs(dx) + Math.abs(dy) > 4) this.dragMoved = true;
        if (this.dragMoved) {
          this.panX += dx;
          this.panY += dy;
          this.dragStart = { x: e.clientX, y: e.clientY };
        }
        return;
      }
      const hit = this.pickAt(e);
      this.hoveredId = hit ? hit.id : null;
      canvas.style.cursor = hit ? "pointer" : "grab";
    };
    this.boundPointerUp = (e: PointerEvent) => {
      const wasClick = this.dragging && !this.dragMoved;
      this.dragging = false;
      if (wasClick) {
        const hit = this.pickAt(e);
        if (!hit) this.callbacks.onClearSelection();
        else if (hit.kind === "node") this.callbacks.onSelectNode(hit.id);
        else this.callbacks.onSelectEdge(hit.id);
      }
    };
    this.boundWheel = (e: WheelEvent) => {
      e.preventDefault();
      this.zoom = Math.max(0.68, Math.min(1.65, this.zoom - e.deltaY * 0.0009));
    };
    this.boundDblClick = () => {
      this.panX = 0;
      this.panY = 12;
      this.zoom = 1.0;
    };

    canvas.addEventListener("pointerdown", this.boundPointerDown);
    window.addEventListener("pointermove", this.boundPointerMove);
    window.addEventListener("pointerup", this.boundPointerUp);
    canvas.addEventListener("wheel", this.boundWheel, { passive: false });
    canvas.addEventListener("dblclick", this.boundDblClick);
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

  private pickAt(e: PointerEvent): HitBox | null {
    if (!this.canvas) return null;
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    for (let i = this.hits.length - 1; i >= 0; i -= 1) {
      const h = this.hits[i];
      if (Math.hypot(x - h.x, y - h.y) <= h.r) return h;
    }
    return null;
  }

  // Canonical 2.5D isometric projection (2:1 diamond ratio)
  private isoProject(nx: number, nz: number, elevation = 0): { x: number; y: number } {
    const unit = Math.min(this.width * 0.25, this.height * 0.42) * this.zoom;
    const cx = this.width * 0.5 + this.panX;
    const cy = this.height * 0.54 + this.panY;
    const ix = (nx - nz) * unit * 0.92;
    const iy = (nx + nz) * unit * 0.46 - elevation * this.zoom;
    return { x: cx + ix, y: cy + iy };
  }

  // Helper: draw an isometric diamond centered at (cx, cy)
  private drawIsoDiamond(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    fill: string,
    stroke?: string,
    lineWidth = 1.2,
  ): void {
    ctx.beginPath();
    ctx.moveTo(cx, cy - ry);
    ctx.lineTo(cx + rx, cy);
    ctx.lineTo(cx, cy + ry);
    ctx.lineTo(cx - rx, cy);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  }

  // Helper: draw a crisp shaded 2.5D isometric prism box
  private drawIsoBox(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    h: number,
    wallColor: number,
    roofColor: number,
    strokeColor = "rgba(18, 44, 62, 0.55)",
  ): void {
    // Left sunlit wall
    ctx.beginPath();
    ctx.moveTo(cx - rx, cy);
    ctx.lineTo(cx, cy + ry);
    ctx.lineTo(cx, cy + ry - h);
    ctx.lineTo(cx - rx, cy - h);
    ctx.closePath();
    ctx.fillStyle = shade(wallColor, 1.04);
    ctx.fill();
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Right shaded wall
    ctx.beginPath();
    ctx.moveTo(cx, cy + ry);
    ctx.lineTo(cx + rx, cy);
    ctx.lineTo(cx + rx, cy - h);
    ctx.lineTo(cx, cy + ry - h);
    ctx.closePath();
    ctx.fillStyle = shade(wallColor, 0.78);
    ctx.fill();
    ctx.stroke();

    // Sunlit top roof diamond
    this.drawIsoDiamond(ctx, cx, cy - h, rx, ry, shade(roofColor, 1.06), strokeColor, 1.1);
  }

  // Draw crisp isometric window bands on a prism wall
  private drawIsoWindows(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    h: number,
    rows: number,
    accent: number,
  ): void {
    ctx.save();
    for (let r = 1; r <= rows; r += 1) {
      const yOff = (h / (rows + 1)) * r;
      // Left facade sunlit glass strip
      ctx.strokeStyle = rgba(accent, 0.85);
      ctx.lineWidth = Math.max(1.8, 2.6 * this.zoom);
      ctx.beginPath();
      ctx.moveTo(cx - rx * 0.76, cy - yOff + ry * 0.24);
      ctx.lineTo(cx - rx * 0.22, cy - yOff + ry * 0.78);
      ctx.stroke();
      // Right facade cooler glass strip
      ctx.strokeStyle = rgba(accent, 0.55);
      ctx.beginPath();
      ctx.moveTo(cx + rx * 0.22, cy - yOff + ry * 0.78);
      ctx.lineTo(cx + rx * 0.76, cy - yOff + ry * 0.24);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Draw miniature decorative cypress tree for Civilization II island charm
  private drawTree(ctx: CanvasRenderingContext2D, x: number, y: number, s: number): void {
    const sway = Math.sin(this.elapsed * 1.6 + x * 0.05) * 1.2 * s;
    ctx.fillStyle = "rgba(10, 42, 46, 0.26)";
    ctx.beginPath();
    ctx.ellipse(x + 2 * s, y + 2 * s, 6 * s, 3 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#5c4033";
    ctx.fillRect(x - 1.2 * s, y - 5 * s, 2.4 * s, 6 * s);

    ctx.fillStyle = "#2b7a57";
    ctx.beginPath();
    ctx.moveTo(x + sway, y - 19 * s);
    ctx.lineTo(x + 6 * s, y - 4 * s);
    ctx.lineTo(x - 6 * s, y - 4 * s);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#48a979";
    ctx.beginPath();
    ctx.moveTo(x + sway, y - 19 * s);
    ctx.lineTo(x, y - 4 * s);
    ctx.lineTo(x - 5.5 * s, y - 4 * s);
    ctx.closePath();
    ctx.fill();
  }

  // Draw tiny gently bobbing harbor sailboat
  private drawSailboat(ctx: CanvasRenderingContext2D, x: number, y: number, s: number): void {
    const bob = Math.sin(this.elapsed * 2 + x * 0.03) * 2 * s;
    ctx.save();
    ctx.translate(x, y + bob);
    ctx.fillStyle = "rgba(255,255,255,0.22)";
    ctx.beginPath();
    ctx.ellipse(0, 4 * s, 11 * s, 3.5 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    // Hull
    ctx.fillStyle = "#8c4a2f";
    ctx.beginPath();
    ctx.moveTo(-8 * s, 1 * s);
    ctx.lineTo(9 * s, 1 * s);
    ctx.lineTo(6 * s, 4.5 * s);
    ctx.lineTo(-6 * s, 4.5 * s);
    ctx.closePath();
    ctx.fill();
    // Sunlit white sail
    ctx.fillStyle = "#fff9eb";
    ctx.beginPath();
    ctx.moveTo(0, -13 * s);
    ctx.lineTo(7 * s, 0);
    ctx.lineTo(-1 * s, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Draw the Civilization II sunlit isometric island plateau (expands slightly as Era grows!)
  private drawIslandPlateau(ctx: CanvasRenderingContext2D, state: CitadelRenderState): void {
    const span = 1.18 + Math.min(0.16, (state.era - 1) * 0.04);
    const pTop = this.isoProject(-span, -span, 0);
    const pRight = this.isoProject(span, -span, 0);
    const pBottom = this.isoProject(span, span, 0);
    const pLeft = this.isoProject(-span, span, 0);
    const cliffH = 34 * this.zoom;

    // Soft ocean shadow beneath island
    ctx.save();
    ctx.fillStyle = "rgba(5, 32, 48, 0.42)";
    ctx.beginPath();
    ctx.moveTo(pLeft.x - 10, pLeft.y + cliffH + 6);
    ctx.lineTo(pBottom.x, pBottom.y + cliffH + 16);
    ctx.lineTo(pRight.x + 10, pRight.y + cliffH + 6);
    ctx.lineTo(pTop.x, pTop.y + cliffH);
    ctx.closePath();
    ctx.fill();

    // Coastal reef turquoise shoal halo
    ctx.strokeStyle = "rgba(126, 249, 255, 0.34)";
    ctx.lineWidth = 8 * this.zoom;
    ctx.beginPath();
    ctx.moveTo(pLeft.x, pLeft.y + cliffH);
    ctx.lineTo(pBottom.x, pBottom.y + cliffH + 4);
    ctx.lineTo(pRight.x, pRight.y + cliffH);
    ctx.stroke();

    // Front-left sunlit sandstone cliff wall
    ctx.beginPath();
    ctx.moveTo(pLeft.x, pLeft.y);
    ctx.lineTo(pBottom.x, pBottom.y);
    ctx.lineTo(pBottom.x, pBottom.y + cliffH);
    ctx.lineTo(pLeft.x, pLeft.y + cliffH);
    ctx.closePath();
    const leftCliff = ctx.createLinearGradient(0, pLeft.y, 0, pBottom.y + cliffH);
    leftCliff.addColorStop(0, "#d8c39e");
    leftCliff.addColorStop(0.45, "#a68b67");
    leftCliff.addColorStop(1, "#5c5346");
    ctx.fillStyle = leftCliff;
    ctx.fill();
    ctx.strokeStyle = "rgba(25, 45, 55, 0.45)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Front-right shaded basalt/limestone cliff wall
    ctx.beginPath();
    ctx.moveTo(pBottom.x, pBottom.y);
    ctx.lineTo(pRight.x, pRight.y);
    ctx.lineTo(pRight.x, pRight.y + cliffH);
    ctx.lineTo(pBottom.x, pBottom.y + cliffH);
    ctx.closePath();
    const rightCliff = ctx.createLinearGradient(0, pRight.y, 0, pBottom.y + cliffH);
    rightCliff.addColorStop(0, "#9c896d");
    rightCliff.addColorStop(0.5, "#6b5d4c");
    rightCliff.addColorStop(1, "#3d3832");
    ctx.fillStyle = rightCliff;
    ctx.fill();
    ctx.stroke();

    // Lush sunlit isometric island surface (shifts subtly from meadow to marble metropolis with Era!)
    ctx.beginPath();
    ctx.moveTo(pTop.x, pTop.y);
    ctx.lineTo(pRight.x, pRight.y);
    ctx.lineTo(pBottom.x, pBottom.y);
    ctx.lineTo(pLeft.x, pLeft.y);
    ctx.closePath();
    const topGrad = ctx.createLinearGradient(pTop.x, pTop.y, pBottom.x, pBottom.y);
    if (state.era >= 4) {
      topGrad.addColorStop(0, "#5ea88d");
      topGrad.addColorStop(0.5, "#468f7a");
      topGrad.addColorStop(1, "#367367");
    } else {
      topGrad.addColorStop(0, "#6eb887");
      topGrad.addColorStop(0.5, "#519b72");
      topGrad.addColorStop(1, "#3e8062");
    }
    ctx.fillStyle = topGrad;
    ctx.fill();
    ctx.strokeStyle = "#e8d7b7";
    ctx.lineWidth = 2.4 * this.zoom;
    ctx.stroke();

    // Crisp Civilization II isometric paving tile grid across plateau
    ctx.strokeStyle = "rgba(255, 250, 232, 0.14)";
    ctx.lineWidth = 1;
    const steps = 8;
    for (let i = 1; i < steps; i += 1) {
      const f = -span + (2 * span * i) / steps;
      const a1 = this.isoProject(f, -span, 0);
      const a2 = this.isoProject(f, span, 0);
      ctx.beginPath();
      ctx.moveTo(a1.x, a1.y);
      ctx.lineTo(a2.x, a2.y);
      ctx.stroke();

      const b1 = this.isoProject(-span, f, 0);
      const b2 = this.isoProject(span, f, 0);
      ctx.beginPath();
      ctx.moveTo(b1.x, b1.y);
      ctx.lineTo(b2.x, b2.y);
      ctx.stroke();
    }

    // Central sunlit limestone avenue cross
    ctx.strokeStyle = "rgba(244, 233, 208, 0.28)";
    ctx.lineWidth = 6 * this.zoom;
    const ax1 = this.isoProject(-span * 0.88, 0, 0);
    const ax2 = this.isoProject(span * 0.88, 0, 0);
    const az1 = this.isoProject(0, -span * 0.88, 0);
    const az2 = this.isoProject(0, span * 0.88, 0);
    ctx.beginPath();
    ctx.moveTo(ax1.x, ax1.y);
    ctx.lineTo(ax2.x, ax2.y);
    ctx.moveTo(az1.x, az1.y);
    ctx.lineTo(az2.x, az2.y);
    ctx.stroke();

    // Decorative coastal cypress trees along safe corners
    const treeCoords: Array<[number, number]> = [
      [-1.08, -1.04],
      [-1.05, 0.88],
      [1.06, -1.02],
      [1.05, 0.86],
      [-0.95, 1.04],
      [0.95, 1.04],
    ];
    for (const [tx, tz] of treeCoords) {
      const tp = this.isoProject(tx, tz, 0);
      this.drawTree(ctx, tp.x, tp.y, this.zoom * 0.82);
    }

    // Two calm harbor sailboats bobbing in the turquoise sea
    const boat1 = this.isoProject(-1.42, 0.45, -18);
    const boat2 = this.isoProject(1.42, -0.35, -18);
    this.drawSailboat(ctx, boat1.x, boat1.y, this.zoom);
    this.drawSailboat(ctx, boat2.x, boat2.y, this.zoom * 0.9);
    ctx.restore();
  }

  // Draw northern Governance Promenade of Fitness Function Obelisks
  private drawGovernanceObelisks(ctx: CanvasRenderingContext2D, state: CitadelRenderState, pulse: number): void {
    const sentinels = state.topology.sentinels;
    const count = Math.max(1, sentinels.length);
    for (let i = 0; i < sentinels.length; i += 1) {
      const s = sentinels[i];
      const frac = count === 1 ? 0.5 : i / (count - 1);
      const nx = -0.88 + frac * 1.76;
      const nz = -1.16;
      const p = this.isoProject(nx, nz, 4);
      const col = s.enabled ? PALETTE.sentinelEmerald : 0x5c7685;
      const h = (s.enabled ? 28 : 16) * this.zoom;

      // Small marble plinth + crystalline obelisk
      this.drawIsoBox(ctx, p.x, p.y, 7 * this.zoom, 3.5 * this.zoom, 6 * this.zoom, 0xdfe8ec, 0xf4f9fa);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y - 6 * this.zoom - h);
      ctx.lineTo(p.x + 4.5 * this.zoom, p.y - 6 * this.zoom);
      ctx.lineTo(p.x, p.y - 3 * this.zoom);
      ctx.lineTo(p.x - 4.5 * this.zoom, p.y - 6 * this.zoom);
      ctx.closePath();
      ctx.fillStyle = rgba(col, s.enabled ? 0.92 : 0.45);
      ctx.fill();
      if (s.enabled) {
        ctx.fillStyle = rgba(col, 0.25 + pulse * 0.16);
        ctx.beginPath();
        ctx.arc(p.x, p.y - 6 * this.zoom - h, (6 + pulse * 3) * this.zoom, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Draw southern Wonder Promenade with permanent miniature Civ-II Monuments!
  private drawWonderPromenade(
    ctx: CanvasRenderingContext2D,
    wonders: WonderDefinition[],
    lang: CitadelRenderState["lang"],
    year: number,
  ): void {
    if (wonders.length === 0) return;
    for (let i = 0; i < wonders.length; i += 1) {
      const w = wonders[i];
      const frac = wonders.length === 1 ? 0.5 : i / Math.max(8, wonders.length - 1);
      const nx = -0.82 + frac * 1.64;
      const nz = 1.14;
      const p = this.isoProject(nx, nz, 2);
      const s = this.zoom;

      // Golden marble pedestal + miniature spire
      this.drawIsoBox(ctx, p.x, p.y, 10 * s, 5 * s, 7 * s, 0xf3e5c8, 0xffd166);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y - 26 * s);
      ctx.lineTo(p.x + 5 * s, p.y - 7 * s);
      ctx.lineTo(p.x - 5 * s, p.y - 7 * s);
      ctx.closePath();
      ctx.fillStyle = hex(w.color);
      ctx.fill();

      ctx.font = `${Math.round(11 * s)}px system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText(w.icon, p.x, p.y - 29 * s);
    }

    // Crisp sunlit Era & Wonder banner in top-right corner
    ctx.save();
    const banner =
      lang === "zh"
        ? `🏛 ${year} 年 · 已建奇观 ${wonders.length}/9`
        : `🏛 Year ${year} · Wonders ${wonders.length}/9`;
    ctx.font = "700 12px system-ui, sans-serif";
    const tw = ctx.measureText(banner).width + 20;
    ctx.fillStyle = "rgba(8, 30, 46, 0.82)";
    ctx.strokeStyle = "rgba(255, 209, 102, 0.7)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(this.width - tw - 14, 12, tw, 26, 13);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#ffe599";
    ctx.textAlign = "center";
    ctx.fillText(banner, this.width - tw / 2 - 14, 29);
    ctx.restore();
  }

  // Draw an individual 2.5D illustrated isometric architectural building
  private drawBuilding(
    ctx: CanvasRenderingContext2D,
    node: CitadelNode,
    state: CitadelRenderState,
    pulse: number,
  ): void {
    const p = this.isoProject(node.pos.x, node.pos.z, 0);
    const s = this.zoom;
    const colors = buildingColors(node.kind);
    const selected = state.selectedNodeId === node.id;
    const hovered = this.hoveredId === node.id;
    const liveHealth = state.activeFrame?.nodeHealth[node.id] ?? node.health;

    // 1. Conway Team District Isometric Base Tile
    const tileRx = (node.kind === "monolith" ? 36 : 30) * s;
    const tileRy = tileRx * 0.5;
    const tCol = teamColor(node.teamId);
    const baseStroke = selected ? "#ffffff" : rgba(tCol, hovered ? 0.95 : 0.65);
    this.drawIsoDiamond(
      ctx,
      p.x,
      p.y + 2 * s,
      tileRx + 6 * s,
      tileRy + 3 * s,
      rgba(tCol, 0.22),
      baseStroke,
      selected ? 2.6 : 1.5,
    );

    // Pulsing amber alert diamond for active year issues
    if (node.crisisTarget) {
      const grow = (4 + pulse * 8) * s;
      this.drawIsoDiamond(
        ctx,
        p.x,
        p.y + 2 * s,
        tileRx + grow,
        tileRy + grow * 0.5,
        "rgba(255, 179, 71, 0.08)",
        rgba(PALETTE.crisisAmber, 0.9 - pulse * 0.5),
        2.2,
      );
    }

    // Golden isometric courtyard wall if Anticorruption Layer (ACL) is active!
    if (node.hasAcl) {
      this.drawIsoDiamond(
        ctx,
        p.x,
        p.y + 1 * s,
        tileRx + 11 * s,
        tileRy + 5.5 * s,
        "rgba(255, 209, 102, 0.08)",
        "#ffd166",
        2.6,
      );
    }

    // 2. Soft isometric ground contact shadow
    this.drawIsoDiamond(ctx, p.x + 5 * s, p.y + 4 * s, tileRx * 0.85, tileRy * 0.85, "rgba(10, 32, 42, 0.26)");

    // 3. Sculpted 2.5D Building by NodeKind
    let roofY = p.y - 34 * s;
    if (node.layer === "root") {
      // Sunken Aqueduct Vault / Data Product Harbor Exchange
      const rx = 24 * s;
      const ry = 12 * s;
      const h = (node.kind === "data_product" ? 26 : 18) * s;
      this.drawIsoBox(ctx, p.x, p.y + 2 * s, rx, ry, h, colors.wall, colors.roof);
      // Glowing data reservoir core inside top diamond
      this.drawIsoDiamond(
        ctx,
        p.x,
        p.y + 2 * s - h,
        rx * 0.65,
        ry * 0.65,
        rgba(colors.accent, 0.9),
        "#ffffff",
        1,
      );
      if (node.kind === "data_product") {
        // Faceted crystalline spire for Data Mesh product quantum
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - h - 18 * s);
        ctx.lineTo(p.x + 11 * s, p.y - h);
        ctx.lineTo(p.x, p.y - h + 6 * s);
        ctx.lineTo(p.x - 11 * s, p.y - h);
        ctx.closePath();
        ctx.fillStyle = "rgba(114, 239, 221, 0.82)";
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1;
        ctx.stroke();
        roofY = p.y - h - 18 * s;
      } else {
        roofY = p.y - h - 6 * s;
      }
    } else if (node.kind === "monolith") {
      // Grand Terraced Citadel Keep (base hall + upper keep + sunlit dome)
      this.drawIsoBox(ctx, p.x, p.y, 28 * s, 14 * s, 26 * s, colors.wall, colors.roof);
      this.drawIsoWindows(ctx, p.x, p.y, 28 * s, 14 * s, 26 * s, 2, 0xffe599);
      this.drawIsoBox(ctx, p.x, p.y - 26 * s, 18 * s, 9 * s, 18 * s, 0xf7ead9, colors.roof);
      ctx.fillStyle = shade(colors.accent, 1.05);
      ctx.beginPath();
      ctx.arc(p.x, p.y - 45 * s, 9 * s, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      roofY = p.y - 54 * s;
    } else if (node.kind === "ui") {
      // Harbor Glass Atrium Pavilion with arched skylight dome
      this.drawIsoBox(ctx, p.x, p.y, 24 * s, 12 * s, 20 * s, colors.wall, colors.roof);
      this.drawIsoWindows(ctx, p.x, p.y, 24 * s, 12 * s, 20 * s, 2, 0x9ef0ff);
      ctx.fillStyle = "rgba(158, 240, 255, 0.78)";
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y - 23 * s, 14 * s, 9 * s, 0, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      roofY = p.y - 34 * s;
    } else if (node.kind === "gateway") {
      // Twin-pillar Archway & Lighthouse Spire
      this.drawIsoBox(ctx, p.x, p.y, 20 * s, 10 * s, 36 * s, colors.wall, colors.roof);
      this.drawIsoWindows(ctx, p.x, p.y, 20 * s, 10 * s, 36 * s, 3, 0xffd166);
      ctx.fillStyle = "#ffd166";
      ctx.beginPath();
      ctx.arc(p.x, p.y - 42 * s, 5.5 * s, 0, Math.PI * 2);
      ctx.fill();
      roofY = p.y - 48 * s;
    } else if (node.kind === "cots") {
      // Heavy Armored Brass/Sandstone Vendor Vault
      this.drawIsoBox(ctx, p.x, p.y, 24 * s, 12 * s, 24 * s, colors.wall, colors.roof);
      this.drawIsoBox(ctx, p.x, p.y - 24 * s, 14 * s, 7 * s, 6 * s, 0x9c7e5e, 0xe9c46a);
      roofY = p.y - 32 * s;
    } else if (node.kind === "sacrificial") {
      // Light Modular Timber/Glass MVP Pavilion with tiny crane boom
      this.drawIsoBox(ctx, p.x, p.y, 20 * s, 10 * s, 18 * s, colors.wall, colors.roof);
      ctx.strokeStyle = "#ffd166";
      ctx.lineWidth = 2 * s;
      ctx.beginPath();
      ctx.moveTo(p.x + 8 * s, p.y - 18 * s);
      ctx.lineTo(p.x + 8 * s, p.y - 36 * s);
      ctx.lineTo(p.x - 10 * s, p.y - 33 * s);
      ctx.stroke();
      roofY = p.y - 36 * s;
    } else {
      // Sleek Modern Glass & Limestone Service Tower
      const h = (node.kind === "legacy" ? 28 : 34) * s;
      this.drawIsoBox(ctx, p.x, p.y, 21 * s, 10.5 * s, h, colors.wall, colors.roof);
      this.drawIsoWindows(ctx, p.x, p.y, 21 * s, 10.5 * s, h, 3, colors.accent);
      // Rooftop terrace accent
      this.drawIsoBox(ctx, p.x, p.y - h, 11 * s, 5.5 * s, 6 * s, 0xf2f7f9, colors.accent);
      roofY = p.y - h - 8 * s;
    }

    // 4. Sidecar Glass Annex attached neatly to the right flank!
    if (node.hasSidecar || node.hasServiceMesh) {
      this.drawIsoBox(
        ctx,
        p.x + 22 * s,
        p.y + 4 * s,
        8 * s,
        4 * s,
        14 * s,
        0xb5f8ff,
        0x3ef2a5,
        "rgba(255,255,255,0.7)",
      );
    }

    // 5. Antipattern dark crimson smog puffs visibly hovering over infected buildings!
    if (node.antipattern !== "none") {
      ctx.save();
      for (let k = 0; k < 3; k += 1) {
        const lift = ((this.elapsed * 14 + k * 10) % 24) * s;
        const drift = Math.sin(this.elapsed * 2 + k * 2) * 7 * s;
        ctx.fillStyle = `rgba(180, 28, 58, ${(0.55 - lift / (44 * s)).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x + drift, roofY - 4 * s - lift, (6 + k * 2) * s, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 6. Crisp high-contrast Civ-II city nameplate pill with health bar
    const labelText = `${node.quantumId.toUpperCase()} · ${t(node.label, state.lang)}`;
    ctx.save();
    ctx.font = `700 ${Math.max(10, Math.round(11 * s))}px system-ui, -apple-system, sans-serif`;
    const padX = 7 * s;
    const tw = ctx.measureText(labelText).width + padX * 2;
    const pillY = p.y + tileRy + 8 * s;
    ctx.fillStyle = selected ? "rgba(18, 86, 78, 0.96)" : "rgba(10, 28, 42, 0.88)";
    let pillStroke = "rgba(190, 232, 245, 0.5)";
    if (selected) pillStroke = "#ffffff";
    else if (node.crisisTarget) pillStroke = "#ffb347";
    ctx.strokeStyle = pillStroke;
    ctx.lineWidth = selected ? 1.8 : 1;
    ctx.beginPath();
    ctx.roundRect(p.x - tw / 2, pillY, tw, 19 * s, 6 * s);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#f4fcff";
    ctx.textAlign = "center";
    ctx.fillText(labelText, p.x, pillY + 12.5 * s);

    // Health bar tucked neatly along bottom edge of nameplate
    const hpRatio = Math.max(0.05, Math.min(1, liveHealth / 100));
    let hpCol = PALETTE.dangerCrimson;
    if (hpRatio > 0.65) hpCol = PALETTE.sentinelEmerald;
    else if (hpRatio > 0.4) hpCol = PALETTE.crisisAmber;
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.fillRect(p.x - tw / 2 + 4 * s, pillY + 15.5 * s, tw - 8 * s, 2.5 * s);
    ctx.fillStyle = hex(hpCol);
    ctx.fillRect(p.x - tw / 2 + 4 * s, pillY + 15.5 * s, (tw - 8 * s) * hpRatio, 2.5 * s);
    ctx.restore();

    this.hits.push({
      kind: "node",
      id: node.id,
      x: p.x,
      y: p.y - 12 * s,
      r: Math.max(26, 32 * s),
    });
  }

  // Draw elevated 2.5D curved isometric viaducts / bridges / subterranean pipes
  private drawEdges(
    ctx: CanvasRenderingContext2D,
    state: CitadelRenderState,
    nodeMap: Map<string, CitadelNode>,
  ): void {
    const cycleNodes = new Set<string>();
    for (const cyc of state.metrics.cycles) {
      for (const id of cyc) cycleNodes.add(id);
    }

    const orbs: Array<{ edge: CitadelEdge; mx: number; my: number; col: number }> = [];

    for (const edge of state.topology.edges) {
      const a = nodeMap.get(edge.from);
      const b = nodeMap.get(edge.to);
      if (!a || !b) continue;
      const elevA = a.layer === "root" ? 8 : 22;
      const elevB = b.layer === "root" ? 8 : 22;
      const pa = this.isoProject(a.pos.x, a.pos.z, elevA);
      const pb = this.isoProject(b.pos.x, b.pos.z, elevB);

      const mx = (pa.x + pb.x) * 0.5;
      const my = (pa.y + pb.y) * 0.5;
      const dx = pb.x - pa.x;
      const dy = pb.y - pa.y;
      const len = Math.hypot(dx, dy) || 1;
      // Arch upwards smoothly in 2.5D space + slight perpendicular separation for bidirectional links
      const qx = mx - (dy / len) * 18 * this.zoom;
      const qy = my + (dx / len) * 10 * this.zoom - 26 * this.zoom;
      const midX = 0.25 * pa.x + 0.5 * qx + 0.25 * pb.x;
      const midY = 0.25 * pa.y + 0.5 * qy + 0.25 * pb.y;

      const inCycle =
        cycleNodes.has(edge.from) && cycleNodes.has(edge.to) && edge.kind !== "async_event";
      const col = inCycle ? PALETTE.dangerCrimson : colorForEdgeKind(edge.kind);
      const width = (2 + Math.min(4, (CONNASCENCE_WEIGHT[edge.connascence] || 2) * 0.36)) * this.zoom;
      const sel = state.selectedEdgeId === edge.id;

      // Ground cast shadow under arched bridge
      ctx.save();
      ctx.strokeStyle = "rgba(8, 32, 42, 0.22)";
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y + 18 * this.zoom);
      ctx.quadraticCurveTo(qx, qy + 34 * this.zoom, pb.x, pb.y + 18 * this.zoom);
      ctx.stroke();

      // Main 2.5D bridge arc
      ctx.strokeStyle = rgba(col, sel ? 1 : 0.88);
      ctx.lineWidth = sel ? width + 2 : width;
      if (edge.kind === "async_event") ctx.setLineDash([7 * this.zoom, 5 * this.zoom]);
      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.quadraticCurveTo(qx, qy, pb.x, pb.y);
      ctx.stroke();
      ctx.restore();

      // Expand/Contract parallel emerald dual aqueduct bridge
      if (
        (edge.kind === "shared_db" || a.layer === "root" || b.layer === "root") &&
        (state.topology.data.expandContractStage === "expand" ||
          state.topology.data.expandContractStage === "migrate")
      ) {
        ctx.save();
        ctx.strokeStyle = "#3ef2a5";
        ctx.lineWidth = 2.4 * this.zoom;
        ctx.setLineDash([5 * this.zoom, 4 * this.zoom]);
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y - 6 * this.zoom);
        ctx.quadraticCurveTo(qx, qy - 16 * this.zoom, pb.x, pb.y - 6 * this.zoom);
        ctx.stroke();
        ctx.restore();
      }

      // Animated data courier gliding along the viaduct
      const u = (this.elapsed * 0.45 + (edge.id.charCodeAt(edge.id.length - 1) % 7) * 0.14) % 1;
      const inv = 1 - u;
      const px = inv * inv * pa.x + 2 * inv * u * qx + u * u * pb.x;
      const py = inv * inv * pa.y + 2 * inv * u * qy + u * u * pb.y;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(px, py, 3.4 * this.zoom, 0, Math.PI * 2);
      ctx.fill();

      orbs.push({ edge, mx: midX, my: midY, col });
    }

    // Draw clickable bridge midpoint medallions
    for (const item of orbs) {
      const { edge, mx, my, col } = item;
      const sel = state.selectedEdgeId === edge.id || this.hoveredId === edge.id;
      const r = (sel ? 11.5 : 9) * this.zoom;
      ctx.fillStyle = "rgba(10, 32, 46, 0.94)";
      ctx.strokeStyle = edge.crisisTarget ? "#ffb347" : hex(col);
      ctx.lineWidth = sel ? 2.6 : 2;
      ctx.beginPath();
      ctx.arc(mx, my, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = hex(col);
      ctx.beginPath();
      ctx.arc(mx, my, 3.5 * this.zoom, 0, Math.PI * 2);
      ctx.fill();

      if (edge.crisisTarget) {
        ctx.fillStyle = "#ffd166";
        ctx.font = `800 ${Math.round(12 * this.zoom)}px system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText("!", mx, my - 12 * this.zoom);
      }

      this.hits.push({ kind: "edge", id: edge.id, x: mx, y: my, r: Math.max(14, 15 * this.zoom) });
    }
  }

  private draw(): void {
    const ctx = this.ctx;
    const state = this.state;
    if (!ctx || !state) return;

    const w = this.width;
    const h = this.height;
    this.hits = [];
    const pulse = 0.5 + 0.5 * Math.sin(this.elapsed * 4.2);

    // 1. Bright sunlit Mediterranean/Aegean ocean backdrop (Civilization II daylight archipelago!)
    const seaGrad = ctx.createLinearGradient(0, 0, 0, h);
    seaGrad.addColorStop(0, "#2f8aa8");
    seaGrad.addColorStop(0.45, "#1f6c8a");
    seaGrad.addColorStop(1, "#124861");
    ctx.fillStyle = seaGrad;
    ctx.fillRect(0, 0, w, h);

    // Gentle sunlit ocean wave sparkles
    ctx.strokeStyle = "rgba(216, 248, 255, 0.16)";
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 24; i += 1) {
      const wx = ((i * 173 + this.elapsed * 14) % (w + 60)) - 30;
      const wy = ((i * 97) % (h - 30)) + 15;
      ctx.beginPath();
      ctx.moveTo(wx, wy);
      ctx.quadraticCurveTo(wx + 12, wy - 3, wx + 24, wy);
      ctx.stroke();
    }

    // Soft drifting sunlit clouds near top horizon
    ctx.fillStyle = "rgba(255, 252, 242, 0.18)";
    for (const c of this.clouds) {
      c.x = (c.x + c.speed * 0.08) % 1.15;
      const cx = (c.x - 0.08) * w;
      const cy = c.y * h;
      const sc = c.scale * 24;
      ctx.beginPath();
      ctx.ellipse(cx, cy, sc * 1.4, sc * 0.45, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + sc * 0.7, cy - sc * 0.2, sc * 0.9, sc * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Stepped 2.5D Isometric Island Plateau + trees + harbor sailboats
    this.drawIslandPlateau(ctx, state);

    // 3. Northern Governance Promenade (Fitness Function Obelisks)
    this.drawGovernanceObelisks(ctx, state, pulse);

    const nodeMap = new Map<string, CitadelNode>();
    for (const n of state.topology.nodes) nodeMap.set(n.id, n);

    // 4. Painter-sorted 2.5D Buildings (sorted back-to-front by iso depth x + z!)
    const sortedNodes = [...state.topology.nodes].sort(
      (a, b) => a.pos.x + a.pos.z - (b.pos.x + b.pos.z),
    );
    for (const node of sortedNodes) {
      this.drawBuilding(ctx, node, state, pulse);
    }

    // 5. Elevated 2.5D Viaducts / Dependency Bridges & Clickable Midpoint Medallions
    this.drawEdges(ctx, state, nodeMap);

    // 6. Active simulation stress/interceptor beams
    if (state.activeFrame) {
      const waveU = (this.elapsed * 1.45) % 1;
      for (const p of state.activeFrame.pulses) {
        const target = nodeMap.get(p.toId);
        if (!target) continue;
        const tp = this.isoProject(target.pos.x, target.pos.z, 24);
        const sky = this.isoProject(target.pos.x * 0.6, -1.16, 26);
        let beamCol = PALETTE.sidecarCyan;
        if (p.kind === "corruption") beamCol = PALETTE.dangerCrimson;
        else if (p.kind === "intercept") beamCol = PALETTE.sentinelEmerald;

        ctx.save();
        ctx.strokeStyle = rgba(beamCol, 0.78);
        ctx.lineWidth = 2.6 * this.zoom;
        ctx.beginPath();
        ctx.moveTo(sky.x, sky.y);
        ctx.lineTo(tp.x, tp.y);
        ctx.stroke();

        const bx = sky.x + (tp.x - sky.x) * waveU;
        const by = sky.y + (tp.y - sky.y) * waveU;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(bx, by, 4.5 * this.zoom, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // 7. Permanent Built Architecture Wonders along southern promenade
    this.drawWonderPromenade(ctx, state.builtWonders, state.lang, state.year);
  }

  public dispose(): void {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    if (this.canvas && this.boundPointerDown) {
      this.canvas.removeEventListener("pointerdown", this.boundPointerDown);
    }
    if (this.boundPointerMove) window.removeEventListener("pointermove", this.boundPointerMove);
    if (this.boundPointerUp) window.removeEventListener("pointerup", this.boundPointerUp);
    if (this.canvas && this.boundWheel) this.canvas.removeEventListener("wheel", this.boundWheel);
    if (this.canvas && this.boundDblClick) {
      this.canvas.removeEventListener("dblclick", this.boundDblClick);
    }
    this.canvas = null;
    this.ctx = null;
    if (this.container) this.container.replaceChildren();
  }
}
