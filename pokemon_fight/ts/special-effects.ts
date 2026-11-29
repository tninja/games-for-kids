import { hero, type HeroId } from "./data";
import type { SpecialCast } from "./specials";

const TAU = Math.PI * 2;
function circle(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number): void {
  ctx.beginPath(); ctx.arc(x, y, radius, 0, TAU);
}
function star(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, points = 4): void {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const angle = -Math.PI / 2 + i * Math.PI / points;
    const size = i % 2 ? radius * 0.32 : radius;
    if (i) ctx.lineTo(x + Math.cos(angle) * size, y + Math.sin(angle) * size);
    else ctx.moveTo(x + Math.cos(angle) * size, y + Math.sin(angle) * size);
  }
  ctx.closePath();
}
function spirit(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
  ctx.beginPath(); ctx.moveTo(x, y - size);
  ctx.bezierCurveTo(x + size * 1.5, y, x + size, y + size, x, y + size * 0.7);
  ctx.bezierCurveTo(x - size, y + size, x - size, y, x, y - size); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.fillStyle = "#253044";
  circle(ctx, x - size * 0.25, y, 3); ctx.fill(); circle(ctx, x + size * 0.25, y, 3); ctx.fill(); ctx.restore();
}

interface SpecialFrame {
  ctx: CanvasRenderingContext2D; cast: SpecialCast;
  p: number; growth: number; radius: number;
}
const SPECIAL_PAINTERS: Record<HeroId, (frame: SpecialFrame) => void> = {
  steelix: ({ ctx, cast, p, radius }) => {
    ctx.rotate(cast.angle + p * TAU);
    ctx.strokeStyle = "#ffeaa0"; ctx.lineWidth = 13;
    ctx.beginPath(); ctx.arc(0, 0, radius * 0.78, -2.8, 1.4); ctx.stroke();
    ctx.strokeStyle = "#ffd56a66"; ctx.lineWidth = 28;
    ctx.beginPath(); ctx.arc(0, 0, radius, -2.6, 1.2); ctx.stroke();
    ctx.strokeStyle = "#fff8db"; ctx.lineWidth = 2;
    for (let i = 0; i < 18; i++) {
      const angle = i * TAU / 18;
      ctx.save(); ctx.translate(Math.cos(angle) * radius * 0.78, Math.sin(angle) * radius * 0.78); ctx.rotate(angle);
      ctx.beginPath(); ctx.moveTo(-19, 0); ctx.lineTo(0, -13); ctx.lineTo(23, 0); ctx.lineTo(0, 13); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    }
    star(ctx, radius * 0.78, 0, 38, 6); ctx.fill();
  },
  duskull: ({ ctx, p, radius }) => {
    ctx.strokeStyle = "#e7ceff"; ctx.fillStyle = "#c6a0ff24";
    ctx.beginPath(); ctx.ellipse(0, -25, 95, 118, 0, 0, TAU); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 9; i++) {
      const angle = i * TAU / 9 + p * TAU * 0.6;
      const x = Math.cos(angle) * radius, y = Math.sin(angle) * radius - 20;
      ctx.strokeStyle = "#c6a0ff55"; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.arc(0, -20, radius, angle - 0.35, angle); ctx.stroke();
      ctx.fillStyle = "#d5b7ff"; ctx.strokeStyle = "#f2e6ff"; ctx.lineWidth = 2;
      spirit(ctx, x, y, 23);
    }
    ctx.fillStyle = "#fff2dc"; circle(ctx, 0, -40, 30); ctx.fill();
    ctx.fillStyle = "#45375b"; circle(ctx, -10, -42, 8); ctx.fill(); circle(ctx, 10, -42, 8); ctx.fill();
    ctx.fillStyle = "#ff859a"; circle(ctx, 10, -42, 4); ctx.fill();
  },
  greninja: ({ ctx, cast, p, growth }) => {
    ctx.rotate(cast.angle);
    for (let i = -2; i <= 2; i++) {
      ctx.save(); ctx.rotate(i * 0.15);
      const length = 35 + 365 * growth;
      ctx.fillStyle = "#71dbff28"; ctx.strokeStyle = "#b7faff"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(length, -19); ctx.lineTo(length + 34, 0); ctx.lineTo(length, 19); ctx.lineTo(0, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.translate(length, 0); ctx.rotate(p * TAU * 2);
      ctx.fillStyle = "#71dbff"; ctx.strokeStyle = "#f1ffff";
      star(ctx, 0, 0, 34, 4); ctx.fill(); ctx.stroke(); circle(ctx, 0, 0, 8); ctx.stroke(); ctx.restore();
    }
  },
  darmanitan: ({ ctx, radius, growth }) => {
    ctx.fillStyle = "#ff9c7822"; ctx.strokeStyle = "#ffcf85"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(0, 0, radius * 1.4, radius * 0.65, 0, 0, TAU); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const angle = i * TAU / 12;
      const x = Math.cos(angle) * radius * 1.35, y = Math.sin(angle) * radius - 35 * growth;
      ctx.strokeStyle = i % 2 ? "#ffbc61" : "#fff0a6"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(x * 0.35, y * 0.35); ctx.lineTo(x, y); ctx.stroke();
      ctx.fillStyle = i % 2 ? "#ff9c78" : "#ffe49a"; star(ctx, x, y, 15 + i % 3 * 4, 5); ctx.fill();
    }
    ctx.fillStyle = "#ff8f4d"; ctx.strokeStyle = "#ffe6a8"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, -radius * 1.7); ctx.bezierCurveTo(70, -25, 85, 28, 0, 32);
    ctx.bezierCurveTo(-85, 28, -55, -30, 0, -radius * 1.7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fff0ad"; star(ctx, 0, -30, 38, 5); ctx.fill();
  },
  salamence: ({ ctx, cast, p, radius }) => {
    ctx.rotate(cast.angle);
    ctx.strokeStyle = "#caffef"; ctx.fillStyle = "#86e7c822"; ctx.lineWidth = 4;
    for (const sign of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(-25, 0); ctx.bezierCurveTo(-100, sign * 65, 65, sign * radius, 150, sign * radius * 0.8);
      ctx.lineTo(90, sign * 65); ctx.lineTo(130, sign * 35); ctx.lineTo(35, sign * 20); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    for (let i = 0; i < 8; i++) {
      const angle = i * TAU / 8 + p;
      ctx.save(); ctx.rotate(angle); ctx.strokeStyle = i % 2 ? "#baffdf" : "#86e7c855"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(0, 0, radius * (0.7 + i % 2 * 0.2), -0.22, 0.22); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(radius * 0.4, 0); ctx.lineTo(radius * 0.7, 0); ctx.stroke(); ctx.restore();
    }
  },
  espathra: ({ ctx, p, radius }) => {
    ctx.rotate(p * TAU * 0.35);
    for (let i = 0; i < 10; i++) {
      const angle = i * TAU / 10;
      ctx.save(); ctx.rotate(angle); ctx.translate(radius * 0.75, 0);
      ctx.fillStyle = "#f2b7ff24"; ctx.strokeStyle = "#f2b7ff"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(0, 0, 35, 17, 0, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fff2ff"; circle(ctx, 0, 0, 11); ctx.fill(); ctx.fillStyle = "#8461a9"; circle(ctx, 0, 0, 5); ctx.fill(); ctx.restore();
      const inward = radius * (1 - p * 0.8);
      ctx.fillStyle = "#b8f2d2"; star(ctx, Math.cos(angle) * inward, Math.sin(angle) * inward, 7); ctx.fill();
    }
    ctx.strokeStyle = "#f8dcff"; ctx.lineWidth = 5;
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const angle = i / 60 * Math.PI * 5, r = 7 + i / 60 * radius * 0.5;
      if (i) ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r); else ctx.moveTo(r, 0);
    }
    ctx.stroke();
  },
  metagross: ({ ctx, growth }) => {
    ctx.strokeStyle = "#dfe8ff"; ctx.fillStyle = "#bacbff20"; ctx.lineWidth = 4;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const angle = i * TAU / 6 - Math.PI / 2;
      const x = Math.cos(angle) * 100, y = Math.sin(angle) * 100 - 20;
      if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.rotate(Math.PI / 4);
    for (let i = 0; i < 4; i++) {
      ctx.save(); ctx.rotate(i * Math.PI / 2);
      const reach = 90 + (1 - growth) * 150;
      ctx.fillStyle = "#bacbff"; ctx.strokeStyle = "#f4f8ff"; ctx.lineWidth = 3;
      ctx.fillRect(0, -14, reach, 28); ctx.strokeRect(0, -14, reach, 28);
      ctx.fillRect(reach - 22, -30, 45, 60); ctx.strokeRect(reach - 22, -30, 45, 60);
      ctx.strokeStyle = "#bacbff66"; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(reach + 35, -13); ctx.lineTo(reach + 85, -13); ctx.moveTo(reach + 35, 13); ctx.lineTo(reach + 70, 13); ctx.stroke(); ctx.restore();
    }
    ctx.fillStyle = "#fff1a8"; star(ctx, 0, 0, 36, 4); ctx.fill();
  },
  araquanid: ({ ctx, p, growth }) => {
    ctx.strokeStyle = "#c7fff0"; ctx.fillStyle = "#8fe9ed18"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(0, -25, 125 * growth, 130 * growth, 0, 0, TAU); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 14; i++) {
      const angle = i * TAU / 14 + p * 0.7;
      const r = 65 + i % 3 * 30 + growth * 40;
      const x = Math.cos(angle) * r, y = Math.sin(angle) * r - 20;
      ctx.fillStyle = "#8fe9ed22"; ctx.strokeStyle = i % 2 ? "#9bf0ed" : "#e8fffd"; ctx.lineWidth = 2;
      circle(ctx, x, y, 13 + i % 4 * 5); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(x - 3, y - 3, 7, Math.PI, Math.PI * 1.6); ctx.stroke();
      if (i % 3 === 0) { ctx.fillStyle = "#fff1a8"; star(ctx, x, y, 8); ctx.fill(); }
    }
  },
};

// Combat owns the lifetime. This drawing path never reads wall time, changes
// the camera, or updates gameplay, so pause and upgrade menus freeze the scene.
export function drawSpecialMove(ctx: CanvasRenderingContext2D, cast: SpecialCast, reducedMotion: boolean): void {
  const p = reducedMotion ? 0.58 : 1 - cast.life / cast.duration;
  const growth = Math.min(1, p / 0.32);
  const radius = 40 + (cast.radius - 40) * growth;
  const color = hero(cast.hero).color;
  ctx.save(); ctx.translate(cast.x, cast.y);
  ctx.globalAlpha = Math.min(1, cast.life / 0.4) * (cast.companion ? 0.65 : 0.9);
  ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 3;
  SPECIAL_PAINTERS[cast.hero]({ ctx, cast, p, growth, radius });
  ctx.restore();
}
