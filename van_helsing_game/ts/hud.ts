import type { VanHelsingSimulation } from "./game";
import { tr } from "./i18n";
import type { VanHelsingRenderer3D } from "./renderer3d";
import {
  CARRIAGE_EXIT_POS,
  CASTLE_SPIRE_GATE_POS,
  SPIRE_CURE_PEDESTAL_POS,
  VATICAN_ALTAR_POS,
  VATICAN_CONFESSION_POS,
  VATICAN_DEPART_POS,
  VILLAGE_CARL_WORKSHOP_POS,
  VILLAGE_COACH_POS,
  VILLAGE_NORTH_GATE_POS,
  WEAPON_RACKS,
  WINDMILL_EXIT_POS,
  WINDMILL_SWITCH_1_POS,
  WINDMILL_SWITCH_2_POS,
  WORLD_RELIC_PEDESTALS
} from "./world";

export function drawHudOverlay(
  canvas: HTMLCanvasElement,
  sim: VanHelsingSimulation,
  renderer: VanHelsingRenderer3D
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  if (sim.phase !== "explore") return;

  // Silver Moon Werewolf atmospheric crimson-silver edge aura!
  if (sim.form === "werewolf") {
    const grad = ctx.createRadialGradient(
      w * 0.5,
      h * 0.5,
      Math.min(w, h) * 0.34,
      w * 0.5,
      h * 0.5,
      Math.max(w, h) * 0.72
    );
    grad.addColorStop(0, "rgba(125,211,252,0)");
    grad.addColorStop(0.78, "rgba(125,211,252,0.08)");
    grad.addColorStop(1, "rgba(190,18,60,0.34)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }

  // Hurt crimson vignette
  if (sim.hurtFlash > 0.02) {
    const grad = ctx.createRadialGradient(
      w * 0.5,
      h * 0.5,
      Math.min(w, h) * 0.25,
      w * 0.5,
      h * 0.5,
      Math.max(w, h) * 0.65
    );
    grad.addColorStop(0, "rgba(220,38,38,0)");
    grad.addColorStop(1, `rgba(220,38,38,${sim.hurtFlash * 0.45})`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }

  // 1P First-Person 4-way edge danger alerts (pokemon_fight_fps heritage)
  if (sim.viewBlend < 0.55) {
    drawEdgeWarnings(ctx, w, h, sim, 1 - sim.viewBlend * 1.4);
  }

  drawBossTopBar(ctx, w, sim);
  drawCureRaceBanner(ctx, w, sim);
  drawGrappleIndicator(ctx, w, h, sim, renderer);
  drawObjectiveWaypoint(ctx, w, h, sim, renderer);
  drawTargetHealthBars(ctx, sim, renderer);
  drawFloatingPopups(ctx, sim, renderer);
  drawCrosshair(ctx, w, h, sim);
  drawMiniRadar(ctx, w, h, sim);
}

function drawGrappleIndicator(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sim: VanHelsingSimulation,
  renderer: VanHelsingRenderer3D
): void {
  const anchor = sim.activeGrappleAnchor;
  if (!anchor || (sim.zone !== "paris_notre_dame" && sim.zone !== "transylvania_hub")) return;
  const proj = renderer.projectWorldToScreen(anchor.x, anchor.y + 0.55, anchor.z);
  if (!proj.inFront || proj.x < 40 || proj.x > w - 40 || proj.y < 60 || proj.y > h - 60) return;

  ctx.save();
  ctx.translate(proj.x, proj.y);
  ctx.strokeStyle = "#38bdf8";
  ctx.fillStyle = "rgba(14, 116, 144, 0.35)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#fde047";
  ctx.beginPath();
  ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = "bold 10.5px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.strokeStyle = "rgba(0,0,0,0.85)";
  ctx.lineWidth = 3;
  const label = tr(sim.locale, "grapplePrompt");
  ctx.strokeText(label, 0, -17);
  ctx.fillStyle = "#bae6fd";
  ctx.fillText(label, 0, -17);
  ctx.restore();
}

function drawBossTopBar(ctx: CanvasRenderingContext2D, w: number, sim: VanHelsingSimulation): void {
  const boss = sim.activeBossTarget;
  if (!boss) return;

  const bw = Math.min(360, w * 0.48);
  const bx = (w - bw) * 0.5;
  const by = 104;
  const pct = Math.max(0, Math.min(1, boss.hp / boss.maxHp));
  const showAegisPill = boss.kind === "dracula_boss" && boss.bossPhase >= 2;
  const boxH = showAegisPill ? 62 : 44;

  let borderCol = "rgba(212, 175, 55, 0.72)";
  if (boss.aegisActive) borderCol = "#f43f5e";
  else if (boss.enraged) borderCol = "#ef4444";

  let labelCol = "#f8fafc";
  if (boss.stunTimer > 0) labelCol = "#fde047";
  else if (boss.enraged) labelCol = "#fca5a5";

  ctx.save();
  ctx.fillStyle = "rgba(10, 14, 24, 0.86)";
  ctx.strokeStyle = borderCol;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(bx - 12, by - 18, bw + 24, boxH, 8);
  ctx.fill();
  ctx.stroke();

  ctx.font = "bold 11px system-ui, sans-serif";
  ctx.fillStyle = labelCol;
  ctx.textAlign = "left";
  ctx.fillText(sim.getTargetLabel(boss), bx, by - 4);
  ctx.textAlign = "right";
  ctx.fillText(`${Math.ceil(boss.hp)} / ${boss.maxHp}`, bx + bw, by - 4);

  ctx.fillStyle = "rgba(30, 41, 59, 0.9)";
  ctx.fillRect(bx, by + 2, bw, 8);
  let hpColor = "#f59e0b";
  if (boss.aegisActive) hpColor = "#f43f5e";
  else if (boss.enraged) hpColor = "#ef4444";
  ctx.fillStyle = hpColor;
  ctx.fillRect(bx, by + 2, bw * pct, 8);

  // V2 Stagger Meter bar beneath Boss HP (turns bright gold when ready for [E] Silver Heart Finisher!)
  const stagPct = Math.max(0, Math.min(1, boss.stagger / Math.max(1, boss.maxStagger)));
  ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
  ctx.fillRect(bx, by + 13, bw, 5);
  ctx.fillStyle = boss.stunTimer > 0 || stagPct >= 0.99 ? "#fde047" : "#38bdf8";
  ctx.fillRect(bx, by + 13, bw * (boss.stunTimer > 0 ? 1 : stagPct), 5);

  if (showAegisPill) {
    ctx.font = "bold 10.5px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = boss.aegisActive ? "#fda4af" : "#86efac";
    ctx.fillText(
      tr(sim.locale, boss.aegisActive ? "aegisShieldTag" : "aegisBrokenTag"),
      bx + bw * 0.5,
      by + 33
    );
  }
  ctx.restore();
}

function drawCureRaceBanner(ctx: CanvasRenderingContext2D, w: number, sim: VanHelsingSimulation): void {
  if (sim.stage !== "act5_cure_race") return;
  const bw = Math.min(440, w * 0.72);
  const bx = (w - bw) * 0.5;
  const by = 104;
  const pct = Math.max(0, Math.min(1, sim.cureTimer / 20));
  const msg = tr(sim.locale, "cureBannerFmt")
    .split("{chime}")
    .join(String(sim.cureChime))
    .split("{sec}")
    .join(sim.cureTimer.toFixed(1));

  ctx.save();
  ctx.fillStyle = "rgba(22, 12, 16, 0.92)";
  ctx.strokeStyle = "#4ade80";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(bx - 12, by - 18, bw + 24, 40, 9);
  ctx.fill();
  ctx.stroke();

  ctx.font = "bold 12px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "#fef08a";
  ctx.fillText(msg, w * 0.5, by - 2);

  ctx.fillStyle = "rgba(30, 41, 59, 0.9)";
  ctx.fillRect(bx, by + 7, bw, 8);
  ctx.fillStyle = pct > 0.35 ? "#4ade80" : "#ef4444";
  ctx.fillRect(bx, by + 7, bw * pct, 8);
  ctx.restore();
}

function drawEdgeWarnings(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sim: VanHelsingSimulation,
  weight: number
): void {
  const ew = sim.edgeWarnings;
  const alphaScale = Math.max(0, Math.min(1, weight));

  if (ew.left > 0.05) {
    const g = ctx.createLinearGradient(0, 0, 72, 0);
    g.addColorStop(0, `rgba(239,68,68,${ew.left * 0.55 * alphaScale})`);
    g.addColorStop(1, "rgba(239,68,68,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 72, h);
  }
  if (ew.right > 0.05) {
    const g = ctx.createLinearGradient(w, 0, w - 72, 0);
    g.addColorStop(0, `rgba(239,68,68,${ew.right * 0.55 * alphaScale})`);
    g.addColorStop(1, "rgba(239,68,68,0)");
    ctx.fillStyle = g;
    ctx.fillRect(w - 72, 0, 72, h);
  }
  if (ew.back > 0.05) {
    const g = ctx.createLinearGradient(0, h, 0, h - 78);
    g.addColorStop(0, `rgba(249,115,22,${ew.back * 0.58 * alphaScale})`);
    g.addColorStop(1, "rgba(249,115,22,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, h - 78, w, 78);
  }
  if (ew.underfoot > 0.05) {
    ctx.save();
    ctx.fillStyle = `rgba(239,68,68,${(0.32 + ew.underfoot * 0.4) * alphaScale})`;
    ctx.fillRect(w * 0.5 - 92, h * 0.64 - 18, 184, 34);
    ctx.strokeStyle = "#fde047";
    ctx.lineWidth = 2;
    ctx.strokeRect(w * 0.5 - 92, h * 0.64 - 18, 184, 34);
    ctx.fillStyle = "#fef9c3";
    ctx.font = "bold 15px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(tr(sim.locale, "stepOutWarning"), w * 0.5, h * 0.64);
    ctx.restore();
  }
}

function drawCrosshair(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sim: VanHelsingSimulation
): void {
  const cx = w * 0.5;
  const cy = h * 0.5;
  const locked = sim.aimTargetId !== null;
  const isWolf = sim.form === "werewolf";
  let baseRadius = 12;
  if (isWolf) baseRadius = 18;
  else if (locked) baseRadius = 16;
  const radius = baseRadius - sim.adsBlend * 4 + sim.recoilKick * 8;

  let ringColor = "rgba(226, 232, 240, 0.86)";
  if (isWolf) ringColor = "#7dd3fc";
  else if (locked) ringColor = "#facc15";

  ctx.save();
  ctx.translate(cx, cy);

  ctx.strokeStyle = ringColor;
  ctx.lineWidth = locked || isWolf ? 2.4 : 1.7;
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(5, radius), 0, Math.PI * 2);
  ctx.stroke();

  const tickIn = Math.max(4, radius - 3);
  const tickOut = radius + 7;
  for (let i = 0; i < 4; i += 1) {
    const a = (i * Math.PI) / 2 + (isWolf ? Math.PI * 0.25 : 0);
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * tickIn, Math.sin(a) * tickIn);
    ctx.lineTo(Math.cos(a) * tickOut, Math.sin(a) * tickOut);
    ctx.stroke();
  }

  let dotColor = "#f8fafc";
  if (isWolf) dotColor = "#e0f2fe";
  else if (locked) dotColor = "#fde047";
  ctx.fillStyle = dotColor;
  ctx.beginPath();
  ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
  ctx.fill();

  if (sim.hitMarkerTimer > 0) {
    ctx.strokeStyle = sim.hitMarkerCrit ? "#facc15" : "#ffffff";
    ctx.lineWidth = 2.6;
    const s = 11;
    ctx.beginPath();
    ctx.moveTo(-s, -s);
    ctx.lineTo(-4, -4);
    ctx.moveTo(s, -s);
    ctx.lineTo(4, -4);
    ctx.moveTo(-s, s);
    ctx.lineTo(-4, 4);
    ctx.moveTo(s, s);
    ctx.lineTo(4, 4);
    ctx.stroke();
  }

  if (!isWolf && sim.activeWeapon === "gas_crossbow" && sim.crossbowReloadTimer > 0) {
    ctx.fillStyle = "#fde68a";
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(tr(sim.locale, "reloadingTag"), 0, radius + 24);
  }

  ctx.restore();
}

function drawObjectiveWaypoint(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sim: VanHelsingSimulation,
  renderer: VanHelsingRenderer3D
): void {
  const wp = sim.objectiveWaypoint;
  if (!wp) return;

  const isLiveBoss = Boolean(sim.activeBossTarget) && sim.stage !== "act4_destroy_coils";
  const proj = renderer.projectWorldToScreen(wp.x, wp.y + (isLiveBoss ? 0.55 : 0.35), wp.z);
  const dist = Math.max(1, Math.round(Math.hypot(wp.x - sim.x, wp.z - sim.z)));
  const color = `#${wp.colorHex.toString(16).padStart(6, "0")}`;

  ctx.save();
  if (proj.inFront && proj.x > 40 && proj.x < w - 40 && proj.y > 70 && proj.y < h - 70) {
    ctx.translate(proj.x, proj.y);
    ctx.fillStyle = color;
    ctx.strokeStyle = "#090d16";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -8);
    ctx.lineTo(7, 0);
    ctx.lineTo(0, 8);
    ctx.lineTo(-7, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (!isLiveBoss) {
      ctx.font = "bold 11px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.strokeStyle = "rgba(0,0,0,0.85)";
      ctx.lineWidth = 3;
      const title = `${wp.label} (${dist}m)`;
      ctx.strokeText(title, 0, -14);
      ctx.fillStyle = "#f8fafc";
      ctx.fillText(title, 0, -14);
      ctx.font = "600 10px system-ui, sans-serif";
      ctx.strokeText(wp.tag, 0, 20);
      ctx.fillStyle = color;
      ctx.fillText(wp.tag, 0, 20);
    }
  } else {
    let dx = proj.x - w * 0.5;
    let dy = proj.y - h * 0.5;
    if (!proj.inFront) {
      dx = -dx;
      dy = -dy;
    }
    const angle = Math.atan2(dy, dx);
    const ex = w * 0.5 + Math.cos(angle) * (w * 0.42);
    const ey = h * 0.5 + Math.sin(angle) * (h * 0.36);

    ctx.translate(ex, ey);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(12, 0);
    ctx.lineTo(-8, -7);
    ctx.lineTo(-8, 7);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawTargetHealthBars(
  ctx: CanvasRenderingContext2D,
  sim: VanHelsingSimulation,
  renderer: VanHelsingRenderer3D
): void {
  const topBossId = sim.activeBossTarget?.id ?? null;
  for (const t of sim.targets) {
    if (t.zone !== sim.zone || !t.alive || !t.visible) continue;
    if (t.id === topBossId) continue;
    if ((t.kind === "belfry_bell" || t.kind === "supply_crate") && sim.aimTargetId !== t.id) continue;

    let topY = t.y + 2.1;
    if (t.kind === "gargoyle_dummy") topY = 0.65;
    else if (t.kind === "supply_crate") topY = t.y + 1.05;
    else if (t.kind === "lightning_coil") topY = t.y + 2.4;
    const proj = renderer.projectWorldToScreen(t.x, topY, t.z);
    if (!proj.visible) continue;

    ctx.save();
    ctx.translate(proj.x, proj.y);
    if (t.kind === "belfry_bell") {
      ctx.font = "bold 11px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.strokeStyle = "rgba(0,0,0,0.85)";
      ctx.lineWidth = 3;
      ctx.strokeText(sim.getTargetLabel(t), 0, -8);
      ctx.fillStyle = "#fde68a";
      ctx.fillText(sim.getTargetLabel(t), 0, -8);
    } else {
      const bw = 74;
      const pct = Math.max(0, Math.min(1, t.hp / t.maxHp));
      ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
      ctx.fillRect(-bw * 0.5, -4, bw, 8);
      ctx.fillStyle = t.kind === "lightning_coil" ? "#38bdf8" : "#f59e0b";
      ctx.fillRect(-bw * 0.5 + 1, -3, (bw - 2) * pct, 6);
    }
    ctx.restore();
  }
}

function drawFloatingPopups(
  ctx: CanvasRenderingContext2D,
  sim: VanHelsingSimulation,
  renderer: VanHelsingRenderer3D
): void {
  for (const pop of sim.floatingPopups) {
    const proj = renderer.projectWorldToScreen(pop.x, pop.y, pop.z);
    if (!proj.visible) continue;
    const alpha = Math.max(0, 1 - pop.age / pop.duration);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = "bold 14px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.strokeStyle = "rgba(0,0,0,0.85)";
    ctx.lineWidth = 3;
    ctx.strokeText(pop.text, proj.x, proj.y);
    ctx.fillStyle = pop.color;
    ctx.fillText(pop.text, proj.x, proj.y);
    ctx.restore();
  }
}

function drawMiniRadar(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sim: VanHelsingSimulation
): void {
  const r = Math.min(54, Math.max(40, Math.min(w, h) * 0.085));
  const cx = w - r - 16;
  const cy = h - r - 18;
  const scale = r / 26;

  ctx.save();
  ctx.translate(cx, cy);

  ctx.fillStyle = "rgba(10, 14, 24, 0.78)";
  ctx.strokeStyle = sim.form === "werewolf" ? "#7dd3fc" : "rgba(212, 175, 55, 0.65)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "rgba(226, 232, 240, 0.12)";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, r - 3, -Math.PI * 0.5 - 0.55, -Math.PI * 0.5 + 0.55);
  ctx.closePath();
  ctx.fill();

  const cosY = Math.cos(sim.yaw);
  const sinY = Math.sin(sim.yaw);
  const toRadar = (wx: number, wz: number): { rx: number; ry: number } => {
    const dx = wx - sim.x;
    const dz = wz - sim.z;
    const rx = (dx * cosY - dz * sinY) * scale;
    const ry = (dx * sinY + dz * cosY) * scale;
    const d = Math.hypot(rx, ry);
    const maxR = r - 6;
    if (d > maxR) return { rx: (rx / d) * maxR, ry: (ry / d) * maxR };
    return { rx, ry };
  };

  const dot = (wx: number, wz: number, color: string, size: number) => {
    const p = toRadar(wx, wz);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(p.rx, p.ry, size, 0, Math.PI * 2);
    ctx.fill();
  };

  // Allies
  for (const a of sim.allies) {
    if (a.zone !== sim.zone || !a.visible) continue;
    dot(a.x, a.z, a.id === "anna" ? "#fda4af" : "#38bdf8", 3.2);
  }

  // Active targets across all zones
  for (const t of sim.targets) {
    if (!t.alive || !t.visible || t.zone !== sim.zone) continue;
    let col = "#ef4444";
    if (t.kind === "belfry_bell") col = "#facc15";
    else if (t.kind === "lightning_coil") col = "#38bdf8";
    else if (t.kind === "supply_crate") col = "#4ade80";
    dot(t.x, t.z, col, t.kind.includes("boss") ? 4.6 : 3.2);
  }

  // Unclaimed physical 3D Sacred Relic Pedestals (shimmering gold diamond on radar!)
  for (const rel of WORLD_RELIC_PEDESTALS) {
    if (rel.zone !== sim.zone || sim.relics[rel.key]) continue;
    const p = toRadar(rel.x, rel.z);
    ctx.fillStyle = "#fde047";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(p.rx, p.ry - 5.2);
    ctx.lineTo(p.rx + 4.4, p.ry);
    ctx.lineTo(p.rx, p.ry + 5.2);
    ctx.lineTo(p.rx - 4.4, p.ry);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Zone landmarks
  if (sim.zone === "vatican_sanctuary") {
    dot(VATICAN_CONFESSION_POS.x, VATICAN_CONFESSION_POS.z, "#f59e0b", 3.5);
    dot(VATICAN_ALTAR_POS.x, VATICAN_ALTAR_POS.z, "#facc15", 3.8);
    if (sim.armoryUnlocked) {
      for (const rack of WEAPON_RACKS) dot(rack.x, rack.z, "#38bdf8", 2.4);
      dot(VATICAN_DEPART_POS.x, VATICAN_DEPART_POS.z, "#22c55e", 3.6);
    }
  } else if (sim.zone === "transylvania_hub") {
    dot(VILLAGE_CARL_WORKSHOP_POS.x, VILLAGE_CARL_WORKSHOP_POS.z, "#facc15", 3.4);
    dot(VILLAGE_COACH_POS.x, VILLAGE_COACH_POS.z, "#94a3b8", 3.2);
    dot(VILLAGE_NORTH_GATE_POS.x, VILLAGE_NORTH_GATE_POS.z, "#22c55e", 3.8);
  } else if (sim.zone === "windmill_lab") {
    if (!sim.dynamo1On) dot(WINDMILL_SWITCH_1_POS.x, WINDMILL_SWITCH_1_POS.z, "#38bdf8", 3.5);
    if (!sim.dynamo2On) dot(WINDMILL_SWITCH_2_POS.x, WINDMILL_SWITCH_2_POS.z, "#38bdf8", 3.5);
    dot(WINDMILL_EXIT_POS.x, WINDMILL_EXIT_POS.z, "#22c55e", 3.5);
  } else if (sim.zone === "carriage_crypt") {
    dot(CARRIAGE_EXIT_POS.x, CARRIAGE_EXIT_POS.z, "#38bdf8", 3.6);
  } else if (sim.zone === "castle_gallery") {
    dot(CASTLE_SPIRE_GATE_POS.x, CASTLE_SPIRE_GATE_POS.z, "#f43f5e", 3.8);
  } else if (sim.zone === "dracula_spire" && sim.stage === "act5_cure_race") {
    dot(SPIRE_CURE_PEDESTAL_POS.x, SPIRE_CURE_PEDESTAL_POS.z, "#4ade80", 4.8);
  }

  ctx.fillStyle = sim.form === "werewolf" ? "#7dd3fc" : "#f8fafc";
  ctx.beginPath();
  ctx.moveTo(0, -6);
  ctx.lineTo(4.5, 5);
  ctx.lineTo(-4.5, 5);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}
