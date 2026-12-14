import type { Artwork } from "./artwork";
import { hero, type HeroId } from "./data";
import type { ArenaGame } from "./game";
import { FORMS, INTRO_SECONDS } from "./evolution";
import { foil } from "./card-animation";

const tau = Math.PI * 2;

function ring(ctx: CanvasRenderingContext2D, x: number, y: number, r: number): void {
  ctx.beginPath(); ctx.arc(x, y, r, 0, tau); ctx.stroke();
}

// Each crest frames the supplied card art. Draw the same silhouette at small
// scale behind the player so the active form is recognizable during play.
function crest(ctx: CanvasRenderingContext2D, id: HeroId, t: number): void {
  const color = hero(id).color;
  ctx.save(); ctx.lineJoin = "round"; ctx.lineWidth = 3;
  ctx.fillStyle = color + "80"; ctx.strokeStyle = color;
  switch (id) {
    case "steelix":
      ctx.rotate(t * 0.78);
      for (let i = 0; i < 16; i++) {
        ctx.rotate(tau / 16); ctx.beginPath();
        ctx.moveTo(0, -96); ctx.lineTo(17, -75); ctx.lineTo(0, -61); ctx.lineTo(-17, -75);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = i % 2 ? "#fff6bc88" : "#d1873788";
      }
      break;
    case "duskull":
      for (let i = 0; i < 5; i++) {
        const a = i * tau / 5 + t * 0.75;
        ctx.save(); ctx.translate(Math.cos(a) * 79, Math.sin(a) * 74);
        ctx.beginPath(); ctx.arc(0, 0, 13, Math.PI, tau);
        ctx.lineTo(14, 15); ctx.lineTo(5, 11); ctx.lineTo(-2, 19); ctx.lineTo(-12, 13); ctx.closePath();
        ctx.fill(); ctx.stroke(); ctx.fillStyle = "#2d2147"; ctx.fillRect(-7, -2, 4, 6); ctx.fillRect(3, -2, 4, 6);
        ctx.restore();
      }
      break;
    case "greninja":
      ctx.rotate(t * 1.5);
      for (let i = 0; i < 4; i++) {
        ctx.rotate(tau / 4);
        ctx.beginPath(); ctx.moveTo(-40, -30); ctx.quadraticCurveTo(-5, -70, 5, -105);
        ctx.quadraticCurveTo(8, -54, 44, -34); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ring(ctx, 0, 0, 67);
      break;
    case "darmanitan":
      for (let i = 0; i < 14; i++) {
        ctx.rotate(tau / 14);
        ctx.fillStyle = i % 2 ? "#ff942ab3" : "#fee49082";
        ctx.beginPath(); ctx.moveTo(-16, -49);
        ctx.quadraticCurveTo(-17, -68, 11, -88 - 14 * Math.sin(t * 5 + i));
        ctx.quadraticCurveTo(4, -70, 18, -50); ctx.fill(); ctx.stroke();
      }
      break;
    case "salamence":
      for (const side of [-1, 1]) {
        ctx.save(); ctx.scale(side, 1); ctx.rotate(Math.sin(t * 4) * 0.09);
        ctx.beginPath(); ctx.moveTo(24, 22); ctx.quadraticCurveTo(45, -70, 129, -84);
        ctx.lineTo(104, -45); ctx.lineTo(122, -51); ctx.lineTo(97, -16); ctx.lineTo(115, -21);
        ctx.quadraticCurveTo(94, 14, 24, 22); ctx.fill(); ctx.stroke();
        ctx.moveTo(38, 11); ctx.lineTo(113, -67); ctx.stroke(); ctx.restore();
      }
      break;
    case "espathra":
      ctx.rotate(t * 0.4);
      for (let i = 0; i < 8; i++) {
        ctx.rotate(tau / 8); ctx.beginPath(); ctx.moveTo(0, -91); ctx.lineTo(64, 64); ctx.stroke();
        ctx.fillStyle = "#fff1ff"; ctx.fillRect(-4, -95, 8, 8);
      }
      ring(ctx, 0, 0, 78);
      break;
    case "metagross":
      ctx.rotate(Math.PI / 4);
      for (let i = 0; i < 4; i++) {
        ctx.rotate(tau / 4);
        const y = -94 + 7 * Math.sin(t * 4);
        ctx.fillRect(-18, y, 36, 60); ctx.strokeRect(-18, y, 36, 60);
        for (let j = 0; j < 3; j++) {
          ctx.fillRect(-27 + j * 18, y, 18, 24); ctx.strokeRect(-27 + j * 18, y, 18, 24);
        }
      }
      break;
    case "araquanid":
      ring(ctx, 0, 0, 79);
      for (let i = 0; i < 12; i++) {
        const a = i * tau / 12 + t * 0.54;
        const x = Math.cos(a) * 80, y = Math.sin(a) * 80;
        ctx.strokeStyle = ["#afffe1", "#a2eaff", "#ffd4fa"][i % 3];
        ring(ctx, x, y, 8 + i % 4 * 3);
        ctx.fillStyle = "#ffffffcc"; ctx.fillRect(x - 6, y - 6, 5, 4);
      }
      break;
  }
  ctx.restore();
}

export function evolutionScene(ctx: CanvasRenderingContext2D, game: ArenaGame, art: Artwork, width: number, height: number, still: boolean): void {
  const id = game.options.character, color = hero(id).color;
  const form = FORMS[id];
  const p = still ? 0.8 : 1 - game.evolution.intro / INTRO_SECONDS;
  const size = Math.min(width / 354, height / 336, 1.64);
  ctx.save();
  ctx.fillStyle = "#071830"; ctx.globalAlpha = 0.93 * Math.min(1, 0.45 + p * 5);
  ctx.fillRect(0, 0, width, height); ctx.globalAlpha = 1;
  ctx.translate(width / 2, height * 0.43); ctx.scale(size, size);
  const glow = ctx.createRadialGradient(0, 0, 12, 0, 0, 182);
  glow.addColorStop(0, color + "ca"); glow.addColorStop(1, color + "00");
  ctx.fillStyle = glow; ctx.fillRect(-182, -182, 364, 364);
  ctx.save(); ctx.rotate(p * 0.65); ctx.fillStyle = color + "30";
  for (let i = 0; i < 24; i++) {
    ctx.rotate(tau / 24);
    const reach = 65 + 155 * ((i * 0.71 + 2 - p * 1.4) % 1);
    ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(-7, -reach); ctx.lineTo(6, -reach); ctx.fill();
  }
  ctx.restore();
  const bloom = Math.min(1, Math.max(0, (p - 0.24) * 4));
  if (bloom > 0) {
    ctx.save(); ctx.scale(bloom * 1.22, bloom * 1.22); crest(ctx, id, p * 2.5); ctx.restore();
  }
  const scale = 0.65 + Math.sin(Math.min(1, p * 2) * Math.PI / 2) * 0.35;
  ctx.save(); ctx.scale(scale, scale);
  ctx.rotate(-0.15 * (1 - bloom)); ctx.beginPath(); ctx.roundRect(-76, -51, 152, 102, 12);
  ctx.save(); ctx.clip(); art.paint(ctx, id, -76, -51, 152, 102);
  if (!still) foil(ctx, -76, -51, 152, 102, p * 1.55);
  ctx.restore(); ctx.strokeStyle = "#ffde80"; ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  if (p > 0.67 && !still) {
    ctx.globalAlpha = (1 - p) * 2; ctx.strokeStyle = color; ctx.lineWidth = 5;
    ring(ctx, 0, 0, 78 + (p - 0.67) * 340); ctx.globalAlpha = 1;
  }
  ctx.textAlign = "center"; ctx.font = "900 14px system-ui"; ctx.fillStyle = "#ffdf85";
  ctx.fillText("S U P E R   E V O L U T I O N", 0, -115, 278);
  ctx.fillStyle = "#fff9ec"; ctx.font = "900 28px system-ui";
  ctx.fillText(form.name, 0, 129, 288);
  ctx.font = "bold 17px system-ui"; ctx.fillStyle = color;
  ctx.fillText(form.move, 0, 154, 270);
  ctx.restore();
}

export function evolutionField(ctx: CanvasRenderingContext2D, game: ArenaGame, still: boolean): void {
  const t = still ? 0 : game.elapsed;
  const id = game.options.character, evo = game.evolution;
  for (const star of evo.stars) {
    ctx.save(); ctx.translate(star.x, star.y + Math.sin(t * 3) * 3);
    ctx.fillStyle = "#202d59"; ctx.beginPath(); ctx.arc(0, 0, 18, 0, tau); ctx.fill();
    ctx.lineWidth = 4;
    for (let i = 0; i < 4; i++) {
      ctx.strokeStyle = ["#8fffd5", "#ffe083", "#ff9dd8", "#a8bfff"][i];
      ctx.beginPath(); ctx.arc(0, 0, 18, i * tau / 4 + t, (i + 1) * tau / 4 + t); ctx.stroke();
    }
    ctx.fillStyle = "#ffe880"; ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 6 : 14;
      ctx.lineTo(Math.sin(i * tau / 10) * r, -Math.cos(i * tau / 10) * r);
    }
    ctx.fill(); ctx.restore();
  }
  if (evo.active <= 0) return;
  ctx.save(); ctx.translate(game.player.x, game.player.y - 53);
  ctx.scale(0.82, 0.82); ctx.globalAlpha = 0.78; crest(ctx, id, t); ctx.restore();
  ctx.save(); ctx.strokeStyle = "#99ffe2"; ctx.lineWidth = 3;
  for (const strike of evo.strikes) {
    if (strike.wait > 0.4) continue;
    const p = still ? 0.5 : 1 - strike.wait / Math.min(0.4, strike.delay);
    ctx.globalAlpha = 0.2 + 0.38 * p;
    ring(ctx, strike.x, strike.y, strike.radius * (0.7 + 0.3 * p));
    if (id === "metagross" || id === "darmanitan") {
      const y = strike.y - 195 * (1 - p);
      ctx.fillStyle = hero(id).color;
      ctx.beginPath(); ctx.moveTo(strike.x, y - 65); ctx.lineTo(strike.x + 14, y);
      ctx.arc(strike.x, y, 14, 0, Math.PI); ctx.fill();
    }
  }
  ctx.restore();
}
