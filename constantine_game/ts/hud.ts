import type { ConstantineFpsSimulation } from "./game";
import { tr } from "./i18n";
import type { ScreenProjection } from "./renderer3d";
import { BEEMAN_BENCH_POS, WATER_CONDUITS } from "./world";

export type WorldProjector = (
  wx: number,
  wy: number,
  wz: number,
  width: number,
  height: number
) => ScreenProjection | null;

export function drawConstantineHudOverlay(
  canvas: HTMLCanvasElement,
  sim: ConstantineFpsSimulation,
  projectWorld?: WorldProjector
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  if (sim.phase !== "explore" && sim.phase !== "realm_transition") return;

  drawNoirVignette(ctx, w, h, sim.realmBlend, sim.lightningFlash);

  if (projectWorld) {
    drawObjectiveWaypoint(ctx, w, h, sim, projectWorld);
    drawTargetHealthBars(ctx, w, h, sim, projectWorld);
    drawCombatPopups(ctx, w, h, sim, projectWorld);
  }

  drawReticle(ctx, w, h, sim);

  if (sim.realm === "hell") {
    drawSoulAnchorRing(ctx, w, h, sim);
  }

  drawMiniRadar(ctx, w, h, sim);
}

function drawNoirVignette(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  realmBlend: number,
  lightningFlash: number
): void {
  // Cinematic dark edges in LA, scorching crimson edges in Fiery Hell
  const grad = ctx.createRadialGradient(
    w * 0.5,
    h * 0.5,
    Math.min(w, h) * 0.3,
    w * 0.5,
    h * 0.5,
    Math.max(w, h) * 0.72
  );
  if (realmBlend > 0.05) {
    grad.addColorStop(0, "rgba(255, 80, 24, 0)");
    grad.addColorStop(1, `rgba(170, 26, 10, ${0.22 + 0.28 * realmBlend})`);
  } else {
    grad.addColorStop(0, "rgba(4, 8, 16, 0)");
    grad.addColorStop(1, "rgba(3, 6, 14, 0.38)");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Brief noir lightning flash sheen
  if (lightningFlash > 0.04 && realmBlend < 0.5) {
    ctx.fillStyle = `rgba(180, 215, 255, ${lightningFlash * 0.14})`;
    ctx.fillRect(0, 0, w, h);
  }
}

function drawObjectiveWaypoint(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sim: ConstantineFpsSimulation,
  projectWorld: WorldProjector
): void {
  const wp = sim.objectiveWaypoint;
  const dist = Math.round(Math.hypot(wp.x - sim.x, wp.z - sim.z));
  const proj = projectWorld(wp.x, wp.y, wp.z, w, h);
  if (!proj) return;

  const pulse = 1 + Math.sin(sim.elapsed * 5.2) * 0.12 + (sim.hintTimer > 0 ? 0.22 : 0);

  if (proj.onScreen) {
    const sx = proj.x;
    const sy = Math.max(82, Math.min(h - 96, proj.y));
    ctx.save();
    ctx.translate(sx, sy);

    // Rotating golden occult diamond
    const r = 11 * pulse;
    ctx.strokeStyle = "#ffe28a";
    ctx.fillStyle = "rgba(18, 14, 8, 0.78)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(r, 0);
    ctx.lineTo(0, r);
    ctx.lineTo(-r, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#f6c95e";
    ctx.beginPath();
    ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Label & live distance pill above diamond
    const unit = sim.language === "zh" ? "\u7c73" : "m";
    const topLine = `${wp.label} (${dist}${unit})`;
    const subLine = wp.actionTag;
    ctx.font = "700 12px system-ui, sans-serif";
    const textW = Math.max(ctx.measureText(topLine).width, ctx.measureText(subLine).width) + 18;
    const boxY = -r - 38;
    ctx.fillStyle = "rgba(8, 12, 22, 0.84)";
    ctx.strokeStyle = sim.hintTimer > 0 ? "#ffe896" : "rgba(246, 201, 94, 0.65)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(-textW * 0.5, boxY, textW, 32, 7);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = "#ffe89e";
    ctx.fillText(topLine, 0, boxY + 13);
    ctx.font = "700 10px system-ui, sans-serif";
    ctx.fillStyle = "#8ce0ff";
    ctx.fillText(subLine, 0, boxY + 26);
    ctx.restore();
    return;
  }

  // Off-screen directional edge arrow so the player always knows which way to turn
  let dx = proj.x - w * 0.5;
  let dy = proj.y - h * 0.5;
  if (!proj.inFront) {
    dx = -dx;
    dy = -dy;
  }
  const angle = Math.atan2(dy, dx);
  const padX = w * 0.5 - 56;
  const padY = h * 0.5 - 98;
  const scale = Math.min(
    padX / Math.max(0.001, Math.abs(Math.cos(angle))),
    padY / Math.max(0.001, Math.abs(Math.sin(angle)))
  );
  const ex = w * 0.5 + Math.cos(angle) * scale;
  const ey = h * 0.5 + Math.sin(angle) * scale;

  ctx.save();
  ctx.translate(ex, ey);
  ctx.rotate(angle);
  ctx.fillStyle = "#f6c95e";
  ctx.strokeStyle = "#161006";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(14, 0);
  ctx.lineTo(-8, -9);
  ctx.lineTo(-4, 0);
  ctx.lineTo(-8, 9);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.save();
  const unit = sim.language === "zh" ? "\u7c73" : "m";
  ctx.font = "700 11px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffe69a";
  ctx.fillText(`${wp.label} ${dist}${unit}`, Math.max(76, Math.min(w - 76, ex)), ey + 22);
  ctx.restore();
}

function drawTargetHealthBars(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sim: ConstantineFpsSimulation,
  projectWorld: WorldProjector
): void {
  for (const t of sim.targets) {
    if (t.destroyed || !t.visible || t.kind === "anomaly") continue;
    if (t.realm !== "both" && t.realm !== sim.realm) continue;
    const dist = Math.hypot(t.x - sim.x, t.z - sim.z);
    if (dist > 32) continue;

    const proj = projectWorld(t.x, t.y + 1.35, t.z, w, h);
    if (!proj || !proj.onScreen) continue;

    const barW = t.kind === "enemy" ? 78 : 56;
    const barH = 7;
    const x = proj.x - barW * 0.5;
    const y = proj.y;
    const frac = Math.max(0, Math.min(1, t.hp / Math.max(1, t.maxHp)));

    ctx.save();
    ctx.fillStyle = "rgba(8, 10, 18, 0.85)";
    ctx.fillRect(x - 2, y - 2, barW + 4, barH + 4);
    ctx.fillStyle = t.kind === "hell_beacon" ? "#ffd25a" : t.exposedTimer > 0 ? "#ffae42" : "#e63956";
    ctx.fillRect(x, y, barW * frac, barH);

    ctx.font = "700 10px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = t.exposedTimer > 0 ? "#ffe69a" : "#e5ecf7";
    const exposedLabel = tr(sim.language, "exposedTag");
    const tag = t.exposedTimer > 0 ? `${t.label} [${exposedLabel}]` : t.label;
    ctx.fillText(tag, proj.x, y - 5);
    ctx.restore();
  }
}

function drawCombatPopups(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sim: ConstantineFpsSimulation,
  projectWorld: WorldProjector
): void {
  for (const pop of sim.floatingPopups) {
    const proj = projectWorld(pop.x, pop.y, pop.z, w, h);
    if (!proj || !proj.inFront) continue;
    const alpha = Math.max(0, Math.min(1, pop.ttl / Math.max(0.01, pop.maxTtl)));
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = "800 14px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.strokeStyle = "rgba(8, 10, 16, 0.9)";
    ctx.lineWidth = 3.5;
    ctx.strokeText(pop.text, proj.x, proj.y);
    ctx.fillStyle = pop.color;
    ctx.fillText(pop.text, proj.x, proj.y);
    ctx.restore();
  }
}

function drawReticle(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sim: ConstantineFpsSimulation
): void {
  const cx = w * 0.5;
  const cy = h * 0.5;
  const locked = sim.aimTargetId !== null;
  const ads = sim.adsBlend;
  const bloom = sim.recoilKick * 14;

  ctx.save();
  ctx.translate(cx, cy);

  if (sim.scanPulse > 0.02) {
    const r = 26 + (1 - sim.scanPulse) * Math.min(w, h) * 0.38;
    ctx.strokeStyle = `rgba(246, 201, 94, ${sim.scanPulse * 0.72})`;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  const baseR = (locked ? 15 : 11) - ads * 4.5 + bloom;
  ctx.strokeStyle = locked ? "#f6c95e" : ads > 0.5 ? "#9be8ff" : "rgba(238, 243, 251, 0.85)";
  ctx.lineWidth = locked || ads > 0.5 ? 2.4 : 1.8;

  ctx.beginPath();
  ctx.arc(0, 0, Math.max(5, baseR), 0, Math.PI * 2);
  ctx.stroke();

  const tickStart = Math.max(4, baseR - 3);
  const tickEnd = baseR + 6;
  for (let i = 0; i < 4; i += 1) {
    const a = (i * Math.PI) / 2 + (locked ? Math.PI / 4 : 0);
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * tickStart, Math.sin(a) * tickStart);
    ctx.lineTo(Math.cos(a) * tickEnd, Math.sin(a) * tickEnd);
    ctx.stroke();
  }

  if (sim.hitMarkerTimer > 0) {
    ctx.strokeStyle = sim.lastHitCrit ? "#ffdc6b" : "#ffffff";
    ctx.lineWidth = sim.lastHitCrit ? 3.2 : 2.2;
    const m = 9;
    for (let i = 0; i < 4; i += 1) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 5, Math.sin(a) * 5);
      ctx.lineTo(Math.cos(a) * (5 + m), Math.sin(a) * (5 + m));
      ctx.stroke();
    }
  }

  ctx.fillStyle = locked ? "#ffe69a" : "#ffffff";
  ctx.beginPath();
  ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSoulAnchorRing(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sim: ConstantineFpsSimulation
): void {
  const frac = Math.max(0, Math.min(1, sim.soulAnchor / Math.max(1, sim.maxSoulAnchor)));
  const cx = w * 0.5;
  const cy = h * 0.5;
  const r = 36;

  ctx.save();
  ctx.strokeStyle = "rgba(255, 110, 64, 0.25)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = frac < 0.28 ? "#ff4026" : "#ffad42";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, r, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * frac);
  ctx.stroke();
  ctx.restore();
}

function drawMiniRadar(
  ctx: CanvasRenderingContext2D,
  w: number,
  _h: number,
  sim: ConstantineFpsSimulation
): void {
  const radius = w < 560 ? 44 : 56;
  const cx = w - radius - 16;
  const cy = radius + 86;
  const range = 62;
  const scale = (radius - 8) / range;

  ctx.save();
  ctx.translate(cx, cy);

  ctx.fillStyle = sim.realm === "hell" ? "rgba(42, 10, 8, 0.8)" : "rgba(8, 15, 28, 0.8)";
  ctx.strokeStyle = sim.realm === "hell" ? "rgba(255, 120, 72, 0.85)" : "rgba(246, 201, 94, 0.78)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.save();
  ctx.rotate(sim.yaw);

  for (const c of WATER_CONDUITS) {
    const rx = (c.x - sim.x) * scale;
    const rz = (c.z - sim.z) * scale;
    if (Math.hypot(rx, rz) > radius - 6) continue;
    ctx.fillStyle = "#5ed4f6";
    ctx.beginPath();
    ctx.arc(rx, rz, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  if (sim.realm === "la") {
    const bx = (BEEMAN_BENCH_POS.x - sim.x) * scale;
    const bz = (BEEMAN_BENCH_POS.z - sim.z) * scale;
    if (Math.hypot(bx, bz) <= radius - 6) {
      ctx.fillStyle = "#f6c95e";
      ctx.fillRect(bx - 3.5, bz - 3.5, 7, 7);
    }
  }

  for (const t of sim.targets) {
    if (t.destroyed || !t.visible) continue;
    if (t.realm !== "both" && t.realm !== sim.realm) continue;
    const tx = (t.x - sim.x) * scale;
    const tz = (t.z - sim.z) * scale;
    if (Math.hypot(tx, tz) > radius - 5) continue;
    ctx.fillStyle =
      t.kind === "hell_beacon"
        ? "#ffd95e"
        : t.kind === "anomaly"
          ? "#62d9ff"
          : "#ff4f4f";
    ctx.beginPath();
    ctx.arc(tx, tz, t.kind === "enemy" ? 4.5 : 3.2, 0, Math.PI * 2);
    ctx.fill();
  }

  const obj = sim.objectivePoint;
  let ox = (obj.x - sim.x) * scale;
  let oz = (obj.z - sim.z) * scale;
  const od = Math.hypot(ox, oz);
  if (od > radius - 6) {
    ox = (ox / od) * (radius - 6);
    oz = (oz / od) * (radius - 6);
  }
  ctx.fillStyle = "#ffe88a";
  ctx.beginPath();
  ctx.arc(ox, oz, 4.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  ctx.fillStyle = "rgba(246, 201, 94, 0.25)";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, 18, -Math.PI * 0.5 - 0.38, -Math.PI * 0.5 + 0.38);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
