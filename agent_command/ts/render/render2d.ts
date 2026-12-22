// High-DPI HTML5 Canvas 2D Bright Daylight Miniature Diorama renderer.
// Warm ivory parchment aesthetic with sunlit drop shadows, curved wooden-rail tracks,
// live rolling Request Capsules with readable mini speech bubbles, buildable pads & animations.

import { STATION_META, t } from "../content/i18n";
import type { DioramaRenderState, LiveCapsule, TrackSlot } from "../types";
import {
  type RendererAdapter,
  type RendererCallbacks,
  sampleTrackPoint,
  threatColorHex,
} from "./adapter";

interface HitBox {
  kind: "slot" | "capsule";
  id: string;
  x: number;
  y: number;
  r: number;
}

export class DaylightRenderer2D implements RendererAdapter {
  public readonly mode = "2d" as const;
  private container: HTMLElement | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private callbacks: RendererCallbacks;
  private state: DioramaRenderState | null = null;

  private hits: HitBox[] = [];
  private hoveredId: string | null = null;
  private rafId = 0;
  private elapsed = 0;
  private lastTime = 0;
  private width = 960;
  private height = 460;

  private boundDown: ((e: PointerEvent) => void) | null = null;
  private boundMove: ((e: PointerEvent) => void) | null = null;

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
    this.resize();

    this.boundDown = (e: PointerEvent) => {
      const hit = this.pickAt(e);
      if (!hit) {
        this.callbacks.onClearSelection();
      } else if (hit.kind === "capsule") {
        this.callbacks.onSelectCapsule(hit.id);
      } else {
        this.callbacks.onSelectSlot(hit.id);
      }
    };
    this.boundMove = (e: PointerEvent) => {
      const hit = this.pickAt(e);
      this.hoveredId = hit ? hit.id : null;
      if (this.canvas) {
        this.canvas.style.cursor = hit ? "pointer" : "default";
      }
    };

    canvas.addEventListener("pointerdown", this.boundDown);
    canvas.addEventListener("pointermove", this.boundMove);

    this.lastTime = performance.now();
    this.startLoop();
    return true;
  }

  public update(state: DioramaRenderState): void {
    this.state = state;
  }

  public resize(): void {
    if (!this.container || !this.canvas || !this.ctx) return;
    const rect = this.container.getBoundingClientRect();
    this.width = Math.max(320, Math.floor(rect.width));
    this.height = Math.max(280, Math.floor(rect.height));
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
      if (this.boundDown) this.canvas.removeEventListener("pointerdown", this.boundDown);
      if (this.boundMove) this.canvas.removeEventListener("pointermove", this.boundMove);
    }
    if (this.container) this.container.replaceChildren();
    this.canvas = null;
    this.ctx = null;
    this.container = null;
  }

  private toScreen(pt: { x: number; z: number }): { x: number; y: number } {
    const padX = Math.max(76, this.width * 0.1);
    const padY = Math.max(66, this.height * 0.16);
    const uw = this.width - padX * 2;
    const uh = this.height - padY * 2;
    return {
      x: padX + ((pt.x + 1) * 0.5) * uw,
      y: padY + ((pt.z + 0.55) / 1.1) * uh,
    };
  }

  private pickAt(e: PointerEvent): HitBox | null {
    if (!this.canvas) return null;
    const rect = this.canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    // Prefer crashed capsules first so players can easily open Trace Forensics!
    for (const h of this.hits) {
      if (h.kind === "capsule" && Math.hypot(px - h.x, py - h.y) <= h.r) {
        return h;
      }
    }
    for (const h of this.hits) {
      if (h.kind === "slot" && Math.hypot(px - h.x, py - h.y) <= h.r) {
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
      this.draw();
      this.rafId = requestAnimationFrame(frame);
    };
    this.rafId = requestAnimationFrame(frame);
  }

  private draw(): void {
    const ctx = this.ctx;
    if (!ctx) return;

    // Warm sunlit miniature studio parchment surface
    const bg = ctx.createLinearGradient(0, 0, this.width, this.height);
    bg.addColorStop(0, "#f9f5ec");
    bg.addColorStop(1, "#efe6d5");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, this.width, this.height);

    // Sculpted ceramic tabletop card inside warm oak border
    const margin = 18;
    ctx.save();
    ctx.shadowColor = "rgba(70, 52, 30, 0.14)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = "#fffdf8";
    ctx.strokeStyle = "#d9c7ab";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(margin, margin, this.width - margin * 2, this.height - margin * 2, 18);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Subtle warm architectural blueprint grid
    ctx.strokeStyle = "rgba(130, 108, 82, 0.09)";
    ctx.lineWidth = 1;
    for (let x = margin + 32; x < this.width - margin; x += 36) {
      ctx.beginPath();
      ctx.moveTo(x, margin + 2);
      ctx.lineTo(x, this.height - margin - 2);
      ctx.stroke();
    }
    for (let y = margin + 32; y < this.height - margin; y += 36) {
      ctx.beginPath();
      ctx.moveTo(margin + 2, y);
      ctx.lineTo(this.width - margin - 2, y);
      ctx.stroke();
    }

    const st = this.state;
    if (!st) return;

    this.hits = [];
    const shape = st.stage.trackShape;

    // Draw wooden track bed + metallic twin rails
    const samples: Array<{ x: number; y: number }> = [];
    for (let i = 0; i <= 64; i += 1) {
      samples.push(this.toScreen(sampleTrackPoint(shape, i / 64)));
    }

    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Soft cast shadow under rail bed
    ctx.strokeStyle = "rgba(75, 58, 38, 0.12)";
    ctx.lineWidth = 34;
    ctx.beginPath();
    for (let i = 0; i < samples.length; i += 1) {
      if (i === 0) ctx.moveTo(samples[i].x, samples[i].y + 5);
      else ctx.lineTo(samples[i].x, samples[i].y + 5);
    }
    ctx.stroke();

    // Recessed sandstone rail bed
    ctx.strokeStyle = "#e8dcc8";
    ctx.lineWidth = 28;
    ctx.beginPath();
    for (let i = 0; i < samples.length; i += 1) {
      if (i === 0) ctx.moveTo(samples[i].x, samples[i].y);
      else ctx.lineTo(samples[i].x, samples[i].y);
    }
    ctx.stroke();

    // Wooden railway ties
    ctx.strokeStyle = "#c9b393";
    ctx.lineWidth = 2.5;
    for (let i = 2; i < samples.length - 2; i += 2) {
      const a = samples[i - 1];
      const b = samples[i + 1];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.max(1, Math.hypot(dx, dy));
      const nx = (-dy / len) * 9;
      const ny = (dx / len) * 9;
      ctx.beginPath();
      ctx.moveTo(samples[i].x - nx, samples[i].y - ny);
      ctx.lineTo(samples[i].x + nx, samples[i].y + ny);
      ctx.stroke();
    }

    // Brushed steel center guide rail
    ctx.strokeStyle = "#5b6d85";
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let i = 0; i < samples.length; i += 1) {
      if (i === 0) ctx.moveTo(samples[i].x, samples[i].y);
      else ctx.lineTo(samples[i].x, samples[i].y);
    }
    ctx.stroke();

    // Intake Portal (IN) & Delivery Gate (OUT)
    this.drawPortal(ctx, samples[0], st.lang === "zh" ? "请求入口 IN" : "INGRESS", "#2563eb");
    this.drawPortal(ctx, samples[samples.length - 1], st.lang === "zh" ? "生产交付 OUT" : "DELIVERY", "#169873");

    // Draw buildable station slots
    for (const slot of st.runtime.slots) {
      this.drawSlot(ctx, slot, st);
    }

    // Draw animated particles (sparks, shields, smoke)
    for (const p of st.runtime.particles) {
      const sp = this.toScreen(sampleTrackPoint(shape, p.progress));
      const r = (1 - p.life) * 30 + 10;
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      if (p.kind === "spark") {
        ctx.strokeStyle = "#169873";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, r, 0, Math.PI * 2);
        ctx.stroke();
      } else if (p.kind === "shield") {
        ctx.strokeStyle = "#2563eb";
        ctx.fillStyle = "rgba(37, 99, 235, 0.16)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, r + 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = "rgba(100, 116, 139, 0.45)";
        ctx.beginPath();
        ctx.arc(sp.x, sp.y - (1 - p.life) * 22, r * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Draw moving & crashed Request Capsules with live speech bubbles!
    for (const cap of st.runtime.capsules) {
      this.drawCapsule(ctx, cap, st);
    }
  }

  private drawPortal(
    ctx: CanvasRenderingContext2D,
    pos: { x: number; y: number },
    title: string,
    color: string,
  ): void {
    ctx.save();
    ctx.shadowColor = "rgba(30, 41, 59, 0.16)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(pos.x - 36, pos.y - 22, 72, 44, 12);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = "#ffffff";
    ctx.font = "800 10px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(title, pos.x, pos.y + 4);
    ctx.textAlign = "left";
  }

  private drawSlot(ctx: CanvasRenderingContext2D, slot: TrackSlot, st: DioramaRenderState): void {
    const pt = this.toScreen(sampleTrackPoint(st.stage.trackShape, slot.progress));
    const meta = STATION_META[slot.stationKind];
    const selected = st.selectedSlotId === slot.id;
    const hovered = this.hoveredId === slot.id;
    this.hits.push({ kind: "slot", id: slot.id, x: pt.x, y: pt.y, r: 40 });

    ctx.save();
    if (slot.built) {
      // Built miniature ceramic station block with crisp sunlit shadow
      ctx.shadowColor = "rgba(30, 41, 59, 0.2)";
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 5;
      ctx.fillStyle = meta.colorHex;
      ctx.strokeStyle = selected ? "#1f2937" : "#ffffff";
      ctx.lineWidth = selected ? 3.5 : 2.5;
      ctx.beginPath();
      ctx.roundRect(pt.x - 32, pt.y - 30, 64, 60, 14);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.fillStyle = "#ffffff";
      ctx.font = "700 22px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(meta.icon, pt.x, pt.y + 8);
    } else {
      // Inviting amber sunlit construction pad
      const pulse = 32 + Math.sin(this.elapsed * 4.5) * 3.5;
      ctx.fillStyle = selected || hovered ? "#fef0c7" : "#fff7e6";
      ctx.strokeStyle = selected ? "#1f2937" : "#d98218";
      ctx.lineWidth = selected ? 3 : 2.2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = "#b45309";
      ctx.font = "800 18px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("+", pt.x, pt.y + 6);
    }

    // Station label pill below track
    const lbl = t(slot.label, st.lang);
    ctx.font = "700 11px system-ui, -apple-system, sans-serif";
    const w = Math.min(185, ctx.measureText(lbl).width + 18);
    ctx.fillStyle = slot.built ? "#1f2937" : "#fffaf0";
    ctx.strokeStyle = slot.built ? meta.colorHex : "#d98218";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(pt.x - w / 2, pt.y + 38, w, 22, 11);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = slot.built ? "#ffffff" : "#92400e";
    ctx.textAlign = "center";
    ctx.fillText(slot.built ? `✓ ${lbl}` : `+ ${lbl}`, pt.x, pt.y + 53, 174);
    ctx.restore();
  }

  private drawCapsule(ctx: CanvasRenderingContext2D, cap: LiveCapsule, st: DioramaRenderState): void {
    const pt = this.toScreen(sampleTrackPoint(st.stage.trackShape, cap.progress));
    const bob = cap.status === "moving" ? Math.sin(this.elapsed * 9 + cap.spawnTick) * 2.5 : 0;
    const cy = pt.y + bob;
    const col = cap.status === "crashed" ? "#e25544" : threatColorHex(cap.threat);
    const selected = st.selectedCapsuleId === cap.id;

    this.hits.push({ kind: "capsule", id: cap.id, x: pt.x, y: cy, r: 22 });

    ctx.save();
    ctx.shadowColor = "rgba(31, 41, 55, 0.24)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 3;
    ctx.fillStyle = col;
    ctx.strokeStyle = selected ? "#111827" : "#ffffff";
    ctx.lineWidth = selected ? 3 : 2;
    ctx.beginPath();
    ctx.roundRect(pt.x - 16, cy - 11, 32, 22, 11);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Inner status glyph
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 11px system-ui, sans-serif";
    ctx.textAlign = "center";
    let glyph = "●";
    if (cap.status === "crashed") glyph = "!";
    else if (cap.status === "blocked") glyph = "🛡";
    else if (cap.threat !== "normal") glyph = "⚡";
    ctx.fillText(glyph, pt.x, cy + 4);

    // Live readable speech bubble above threat / crashed capsules!
    if (cap.threat !== "normal" || cap.status === "crashed") {
      const bubbleText =
        cap.status === "crashed"
          ? `🔍 ${t(cap.label, st.lang)}`
          : t(cap.label, st.lang);
      ctx.font = "700 10.5px system-ui, sans-serif";
      const bw = Math.min(185, ctx.measureText(bubbleText).width + 16);
      const by = cy - 36;
      ctx.fillStyle = cap.status === "crashed" ? "#fee2e2" : "#ffffff";
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(pt.x - bw / 2, by, bw, 20, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = cap.status === "crashed" ? "#991b1b" : "#1f2937";
      ctx.fillText(bubbleText, pt.x, by + 13.5, 174);
    }
    ctx.textAlign = "left";
  }
}
