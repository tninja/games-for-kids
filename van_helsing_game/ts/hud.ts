import type { VanHelsingSimulation } from "./game";
import { tr } from "./i18n";
import type { VanHelsingRenderer3D } from "./renderer3d";
import {
  VATICAN_ALTAR_POS,
  VATICAN_CONFESSION_POS,
  VATICAN_DEPART_POS,
  WEAPON_RACKS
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
  if (!anchor || sim.zone !== "paris_notre_dame") return;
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

/**
 * Clean top-center Boss Health Bar for Mr. Hyde (prevents any text overlap over Hyde's head!)
 */
function drawBossTopBar(ctx: CanvasRenderingContext2D, w: number, sim: VanHelsingSimulation): void {
  if (sim.zone !== "paris_notre_dame" || sim.stage !== "defeat_hyde") return;
  const hyde = sim.findTarget("paris_mr_hyde");
  if (!hyde || !hyde.alive) return;

  const bw = Math.min(340, w * 0.46);
  const bx = (w - bw) * 0.5;
  const by = 92;
  const pct = Math.max(0, Math.min(1, hyde.hp / hyde.maxHp));

  ctx.save();
  ctx.fillStyle = "rgba(10, 14, 24, 0.84)";
  ctx.strokeStyle = hyde.enraged ? "#ef4444" : "rgba(212, 175, 55, 0.72)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(bx - 10, by - 18, bw + 20, 34, 8);
  ctx.fill();
  ctx.stroke();

  ctx.font = "bold 11px system-ui, sans-serif";
  ctx.fillStyle = hyde.stunTimer > 0 ? "#fde047" : hyde.enraged ? "#fca5a5" : "#f8fafc";
  ctx.textAlign = "left";
  ctx.fillText(sim.getTargetLabel(hyde), bx, by - 4);
  ctx.textAlign = "right";
  ctx.fillText(`${Math.ceil(hyde.hp)} / ${hyde.maxHp}`, bx + bw, by - 4);

  ctx.fillStyle = "rgba(30, 41, 59, 0.9)";
  ctx.fillRect(bx, by + 2, bw, 8);
  ctx.fillStyle = hyde.enraged ? "#ef4444" : "#f59e0b";
  ctx.fillRect(bx, by + 2, bw * pct, 8);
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
  const radius = (locked ? 16 : 12) - sim.adsBlend * 4 + sim.recoilKick * 8;

  ctx.save();
  ctx.translate(cx, cy);

  ctx.strokeStyle = locked ? "#facc15" : "rgba(226, 232, 240, 0.86)";
  ctx.lineWidth = locked ? 2.4 : 1.7;
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(5, radius), 0, Math.PI * 2);
  ctx.stroke();

  const tickIn = Math.max(4, radius - 3);
  const tickOut = radius + 7;
  for (let i = 0; i < 4; i += 1) {
    const a = (i * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * tickIn, Math.sin(a) * tickIn);
    ctx.lineTo(Math.cos(a) * tickOut, Math.sin(a) * tickOut);
    ctx.stroke();
  }

  ctx.fillStyle = locked ? "#fde047" : "#f8fafc";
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

  if (sim.activeWeapon === "gas_crossbow" && sim.crossbowReloadTimer > 0) {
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

  // When Mr. Hyde is on screen, his top Boss Bar + subtle chevron keep the view crisp and overlap-free
  const isLiveBoss = sim.stage === "defeat_hyde";
  const proj = renderer.projectWorldToScreen(wp.x, wp.y + (isLiveBoss ? 0.55 : 0.35), wp.z);
  const dist = Math.max(1, Math.round(Math.hypot(wp.x - sim.x, wp.z - sim.z)));
  const color = "#" + wp.colorHex.toString(16).padStart(6, "0");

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
  for (const t of sim.targets) {
    if (t.zone !== sim.zone || !t.alive || !t.visible) continue;
    // Mr. Hyde uses the dedicated clean top-center Boss Health Bar
    if (t.kind === "hyde_boss") continue;
    if ((t.kind === "belfry_bell" || t.kind === "supply_crate") && sim.aimTargetId !== t.id) continue;

    // Position Gargoyle HP bar cleanly on its lower stone plinth so zero text ever overlaps!
    const topY = t.kind === "gargoyle_dummy" ? 0.65 : t.kind === "supply_crate" ? t.y + 1.05 : t.y + 1.5;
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
      ctx.fillStyle = "#f59e0b";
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
  const scale = r / 24;

  ctx.save();
  ctx.translate(cx, cy);

  ctx.fillStyle = "rgba(10, 14, 24, 0.78)";
  ctx.strokeStyle = "rgba(212, 175, 55, 0.65)";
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
    if (d > maxR) {
      return { rx: (rx / d) * maxR, ry: (ry / d) * maxR };
    }
    return { rx, ry };
  };

  const dot = (wx: number, wz: number, color: string, size: number) => {
    const p = toRadar(wx, wz);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(p.rx, p.ry, size, 0, Math.PI * 2);
    ctx.fill();
  };

  if (sim.zone === "paris_notre_dame") {
    for (const t of sim.targets) {
      if (!t.alive || t.zone !== "paris_notre_dame") continue;
      dot(
        t.x,
        t.z,
        t.kind === "hyde_boss" ? "#ef4444" : "#facc15",
        t.kind === "hyde_boss" ? 4.5 : 3.2
      );
    }
  } else {
    dot(VATICAN_CONFESSION_POS.x, VATICAN_CONFESSION_POS.z, "#f59e0b", 3.5);
    dot(VATICAN_ALTAR_POS.x, VATICAN_ALTAR_POS.z, "#facc15", 3.8);
    if (sim.armoryUnlocked) {
      for (const rack of WEAPON_RACKS) {
        dot(rack.x, rack.z, rack.weaponId === "gas_crossbow" ? "#38bdf8" : "#94a3b8", 2.5);
      }
      dot(VATICAN_DEPART_POS.x, VATICAN_DEPART_POS.z, "#22c55e", 3.6);
    }
  }

  ctx.fillStyle = "#f8fafc";
  ctx.beginPath();
  ctx.moveTo(0, -6);
  ctx.lineTo(4.5, 5);
  ctx.lineTo(-4.5, 5);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}
