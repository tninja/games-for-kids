import { drawLightMotes, drawSunRays, safeArc, safeEllipse } from "./artwork";
import { PALETTE } from "./constants";

export function drawMorningSunbeams(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  timeSec: number,
  alpha: number,
  reducedMotion: boolean
): void {
  const t = reducedMotion ? 0 : timeSec;
  drawSunRays(ctx, x, y, radius, t, alpha);
}

export function drawDustMotes(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  timeSec: number,
  reducedMotion: boolean
): void {
  if (reducedMotion) {
    return;
  }
  drawLightMotes(ctx, w, h, timeSec);
}

export function drawWaterGlints(
  ctx: CanvasRenderingContext2D,
  w: number,
  yTop: number,
  yBot: number,
  timeSec: number,
  reducedMotion: boolean
): void {
  const t = reducedMotion ? 0.5 : timeSec;
  ctx.save();
  for (let i = 0; i < 8; i++) {
    const wy = yTop + ((i + 0.5) / 8) * (yBot - yTop);
    const wx = w * (0.16 + ((i * 0.19) % 0.72)) + Math.sin(t * 1.4 + i) * 6;
    const rw = 10 + (i % 3) * 7 + Math.sin(t * 2.5 + i) * 2.5;
    const alpha = 0.24 + 0.18 * (0.5 + 0.5 * Math.sin(t * 2.2 + i * 1.3));
    ctx.fillStyle = "rgba(255, 244, 198, " + alpha.toFixed(2) + ")";
    ctx.beginPath();
    safeEllipse(ctx, wx, wy, Math.max(2, rw), 1.8, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawFireflies(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  timeSec: number,
  reducedMotion: boolean
): void {
  const t = reducedMotion ? 0 : timeSec;
  ctx.save();
  for (let i = 0; i < 11; i++) {
    const fx = w * (0.08 + ((i * 0.17) % 0.84)) + Math.sin(t * 0.9 + i * 1.7) * 14;
    const fy = h * (0.28 + ((i * 0.13) % 0.52)) + Math.cos(t * 1.1 + i * 2.1) * 10;
    const glow = reducedMotion ? 0.65 : 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 3.1 + i * 1.9));
    ctx.fillStyle = "rgba(246, 196, 83, " + (glow * 0.32).toFixed(2) + ")";
    ctx.beginPath();
    safeArc(ctx, fx, fy, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255, 248, 198, " + glow.toFixed(2) + ")";
    ctx.beginPath();
    safeArc(ctx, fx, fy, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawFocusRing(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  timeSec: number,
  reducedMotion: boolean
): void {
  const pulse = reducedMotion ? 1 : 1 + Math.sin(timeSec * 4.5) * 0.08;
  ctx.save();
  ctx.strokeStyle = PALETTE.sunGold;
  ctx.lineWidth = 2.6;
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  safeEllipse(ctx, cx, cy, Math.max(4, rx * pulse), Math.max(4, ry * pulse), 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}
