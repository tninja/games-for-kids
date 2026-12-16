import { HEIGHT, WIDTH, hero } from "../../pokemon_fight/ts/data";
import type { FpsArtwork } from "./artwork";
import type { FpsArenaGame } from "./game";

// Draw a heading-up circular minimap radar so "up" always matches where the player is looking.
export function drawRadar(canvas: HTMLCanvasElement, game: FpsArenaGame): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;
  const cy = h / 2;
  const radius = Math.min(cx, cy) - 4;
  const range = 430; // Arena units visible from center to radar edge
  const scale = radius / range;

  ctx.clearRect(0, 0, w, h);

  // Outer radar frame
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(12, 24, 36, 0.78)";
  ctx.fill();
  ctx.clip();

  // Subtle range rings
  ctx.strokeStyle = "rgba(160, 210, 230, 0.14)";
  ctx.lineWidth = 1;
  for (const frac of [0.35, 0.7]) {
    ctx.beginPath();
    ctx.arc(cx, cy, radius * frac, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Forward FOV cone (always pointing straight up on heading-up radar)
  ctx.fillStyle = "rgba(140, 235, 255, 0.11)";
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.arc(cx, cy, radius, -Math.PI / 2 - 0.62, -Math.PI / 2 + 0.62);
  ctx.closePath();
  ctx.fill();

  // Transform world coordinates into heading-up radar space.
  // Player forward (cos(yaw), sin(yaw)) maps to (0, -1) (up).
  // Player right (-sin(yaw), cos(yaw)) maps to (+1, 0) (right).
  const cos = Math.cos(game.yaw);
  const sin = Math.sin(game.yaw);
  const toRadar = (x: number, y: number): { rx: number; ry: number } => {
    const dx = x - game.player.x;
    const dy = y - game.player.y;
    const forward = dx * cos + dy * sin;
    const right = -dx * sin + dy * cos;
    return { rx: cx + right * scale, ry: cy - forward * scale };
  };

  // Arena bounds polygon
  const corners = [
    toRadar(0, 0),
    toRadar(WIDTH, 0),
    toRadar(WIDTH, HEIGHT),
    toRadar(0, HEIGHT)
  ];
  ctx.strokeStyle = "rgba(200, 230, 210, 0.35)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(corners[0].rx, corners[0].ry);
  for (let i = 1; i < corners.length; i++) ctx.lineTo(corners[i].rx, corners[i].ry);
  ctx.closePath();
  ctx.stroke();

  // Obstacles (rotated rectangles)
  ctx.fillStyle = "rgba(170, 190, 185, 0.48)";
  for (const rect of game.obstacles) {
    const p0 = toRadar(rect.x, rect.y);
    const p1 = toRadar(rect.x + rect.w, rect.y);
    const p2 = toRadar(rect.x + rect.w, rect.y + rect.h);
    const p3 = toRadar(rect.x, rect.y + rect.h);
    ctx.beginPath();
    ctx.moveTo(p0.rx, p0.ry);
    ctx.lineTo(p1.rx, p1.ry);
    ctx.lineTo(p2.rx, p2.ry);
    ctx.lineTo(p3.rx, p3.ry);
    ctx.closePath();
    ctx.fill();
  }

  // Active ground hazards (bright red zones)
  for (const hazard of game.hazards) {
    ctx.fillStyle = hazard.fired ? "rgba(255, 110, 90, 0.52)" : "rgba(255, 145, 95, 0.36)";
    ctx.strokeStyle = "rgba(255, 120, 95, 0.9)";
    ctx.lineWidth = 1.5;
    if (hazard.kind === "circle") {
      const p = toRadar(hazard.x, hazard.y);
      ctx.beginPath();
      ctx.arc(p.rx, p.ry, Math.max(4, hazard.radius * scale), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      const a = toRadar(hazard.x, hazard.y);
      const b = toRadar(hazard.end.x, hazard.end.y);
      ctx.lineWidth = Math.max(3, hazard.radius * scale * 1.4);
      ctx.beginPath();
      ctx.moveTo(a.rx, a.ry);
      ctx.lineTo(b.rx, b.ry);
      ctx.stroke();
    }
  }

  // Crystal pillars
  for (const pillar of game.crystals) {
    if (pillar.broken) continue;
    const p = toRadar(pillar.x, pillar.y);
    ctx.fillStyle = "#8ef1ff";
    ctx.beginPath();
    ctx.moveTo(p.rx, p.ry - 5);
    ctx.lineTo(p.rx + 4.5, p.ry);
    ctx.lineTo(p.rx, p.ry + 5);
    ctx.lineTo(p.rx - 4.5, p.ry);
    ctx.closePath();
    ctx.fill();
  }

  // Moon lanterns
  for (const lantern of game.lanterns) {
    const p = toRadar(lantern.x, lantern.y);
    ctx.fillStyle = lantern.light > 0 ? "#b8f2ff" : "#96a6d8";
    ctx.beginPath();
    ctx.arc(p.rx, p.ry, lantern.light > 0 ? 5 : 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Bonus goal nodes (clamped to rim if off-radar so kids always have a direction cue)
  for (const node of game.goalNodes) {
    if (node.done) continue;
    const raw = toRadar(node.x, node.y);
    const dx = raw.rx - cx;
    const dy = raw.ry - cy;
    const d = Math.hypot(dx, dy);
    const rx = d > radius - 6 ? cx + (dx / d) * (radius - 6) : raw.rx;
    const ry = d > radius - 6 ? cy + (dy / d) * (radius - 6) : raw.ry;
    ctx.fillStyle = "#ffe074";
    ctx.beginPath();
    ctx.arc(rx, ry, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Pickups
  for (const pickup of game.pickups) {
    const p = toRadar(pickup.x, pickup.y);
    ctx.fillStyle = pickup.kind === "crystal" ? "#7df7ff" : pickup.kind === "health" ? "#8ff5ba" : "#ffd66b";
    ctx.beginPath();
    ctx.arc(p.rx, p.ry, pickup.kind === "crystal" ? 4.5 : 2.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Buddy
  if (game.buddy) {
    const p = toRadar(game.buddy.x, game.buddy.y);
    ctx.fillStyle = game.buddy.hp > 0 ? "#7ff2c2" : "#ff9b8f";
    ctx.beginPath();
    ctx.arc(p.rx, p.ry, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Enemies (clamp boss to rim if far)
  for (const enemy of game.enemies) {
    if (enemy.hp <= 0) continue;
    const raw = toRadar(enemy.x, enemy.y);
    const dx = raw.rx - cx;
    const dy = raw.ry - cy;
    const d = Math.hypot(dx, dy);
    if (d > radius - 4 && enemy.kind !== "boss") continue;
    const rx = d > radius - 6 ? cx + (dx / d) * (radius - 6) : raw.rx;
    const ry = d > radius - 6 ? cy + (dy / d) * (radius - 6) : raw.ry;
    if (enemy.kind === "boss") {
      ctx.fillStyle = "#ffd56a";
      ctx.strokeStyle = "#ff4e42";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(rx, ry - 6.5);
      ctx.lineTo(rx + 6, ry);
      ctx.lineTo(rx, ry + 6.5);
      ctx.lineTo(rx - 6, ry);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      const charging = enemy.kind === "charger" && ((enemy.windup ?? 0) > 0 || (enemy.dash ?? 0) > 0);
      ctx.fillStyle = charging ? "#ff9f43" : enemy.id === game.aimTargetId ? "#ffffff" : "#ff6b6b";
      ctx.beginPath();
      ctx.arc(rx, ry, charging ? 4.4 : 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Player arrow pointing UP at center
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(cx, cy - 6);
  ctx.lineTo(cx + 4.5, cy + 5);
  ctx.lineTo(cx, cy + 2.5);
  ctx.lineTo(cx - 4.5, cy + 5);
  ctx.closePath();
  ctx.fill();

  ctx.restore();

  // Outer crisp ring
  ctx.strokeStyle = "rgba(180, 232, 245, 0.6)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();
}

// Draw the player's own real Pokemon card in the bottom-right first-person hand viewmodel.
export function drawViewmodel(
  canvas: HTMLCanvasElement,
  game: FpsArenaGame,
  art: FpsArtwork,
  reducedMotion: boolean,
  strafeSway = 0,
  turnSway = 0
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const spec = hero(game.options.character);
  const time = game.phase === "practice" ? game.practiceTime : game.elapsed;
  const bobX = reducedMotion ? 0 : Math.sin(game.walkBob) * 6.5 + strafeSway * 10 + turnSway * 14;
  const bobY = reducedMotion ? 0 : Math.abs(Math.cos(game.walkBob)) * 7.5;
  const kick = reducedMotion ? 0 : game.recoil;
  const charged = (game.player.crystalPower ?? 0) > 0;
  const evolved = game.evolution.active > 0;
  const combo = game.comboForActor(game.player);
  const fullEnergy = game.player.energy >= 100;

  ctx.save();
  ctx.translate(w * 0.56 + bobX + kick * 12, h * 0.62 + bobY + kick * 26);
  ctx.rotate(-0.14 - kick * 0.22 - strafeSway * 0.08 - turnSway * 0.12);
  const scale = 1 + kick * 0.1;
  ctx.scale(scale, scale);

  const cw = 138;
  const ch = 178;
  const x = -cw / 2;
  const y = -ch / 2;

  // Aura glow when powered up, full energy, or firing
  if (charged || evolved || fullEnergy || kick > 0.12) {
    ctx.save();
    ctx.shadowColor = evolved ? "#ffe37a" : charged ? "#8bf7ff" : spec.color;
    ctx.shadowBlur = 26 + kick * 22;
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.fillRect(x, y, cw, ch);
    ctx.restore();
  }

  const r = 13;
  const round = (rx: number, ry: number, rw: number, rh: number, rad: number): void => {
    ctx.beginPath();
    ctx.moveTo(rx + rad, ry);
    ctx.arcTo(rx + rw, ry, rx + rw, ry + rh, rad);
    ctx.arcTo(rx + rw, ry + rh, rx, ry + rh, rad);
    ctx.arcTo(rx, ry + rh, rx, ry, rad);
    ctx.arcTo(rx, ry, rx + rw, ry, rad);
    ctx.closePath();
  };

  // Outer holographic/metallic frame (rainbow for combo, gold for evolved/2 upgrades, silver for 1 upgrade)
  round(x, y, cw, ch, r);
  if (combo || evolved) {
    const grad = ctx.createLinearGradient(x, y, x + cw, y + ch);
    grad.addColorStop(0, "#ffe47a");
    grad.addColorStop(0.33, "#9bf4ff");
    grad.addColorStop(0.66, "#f2b7ff");
    grad.addColorStop(1, "#ffe47a");
    ctx.fillStyle = grad;
  } else if (charged) {
    ctx.fillStyle = "#9bf4ff";
  } else {
    ctx.fillStyle = spec.color;
  }
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = game.upgradesTaken.length >= 2 ? "#ffe47a" : game.upgradesTaken.length === 1 ? "#dbe9f5" : "#ffffff";
  ctx.stroke();

  round(x + 7, y + 7, cw - 14, ch - 14, 8);
  ctx.fillStyle = "#152536";
  ctx.fill();

  // Artwork portrait + animated holographic foil sweep
  ctx.save();
  round(x + 12, y + 26, cw - 24, 92, 6);
  ctx.clip();
  art.paint(ctx, game.options.character, x + 12, y + 26, cw - 24, 92);

  if (!reducedMotion) {
    const sweep = ((time * 0.55) % 2.4) - 0.7;
    const sx = x + 12 + sweep * (cw - 24);
    const foilGrad = ctx.createLinearGradient(sx - 28, y + 26, sx + 28, y + 118);
    foilGrad.addColorStop(0, "rgba(255,255,255,0)");
    foilGrad.addColorStop(0.5, "rgba(255,255,255,0.34)");
    foilGrad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = foilGrad;
    ctx.fillRect(x + 12, y + 26, cw - 24, 92);
  }
  ctx.restore();

  round(x + 12, y + 26, cw - 24, 92, 6);
  ctx.lineWidth = 2;
  ctx.strokeStyle = spec.color;
  ctx.stroke();

  // Card header
  ctx.fillStyle = "#f2fbff";
  ctx.font = "800 11px system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(spec.name.slice(0, 15), x + 13, y + 16);

  // Energy bar inside card footer
  ctx.fillStyle = "rgba(255,255,255,0.16)";
  ctx.fillRect(x + 14, y + 130, cw - 28, 9);
  ctx.fillStyle = fullEnergy ? "#ffe178" : spec.color;
  ctx.fillRect(x + 14, y + 130, (cw - 28) * Math.min(1, game.player.energy / 100), 9);

  ctx.fillStyle = fullEnergy ? "#ffe88a" : "rgba(230,245,255,0.85)";
  ctx.font = "800 9.5px system-ui, sans-serif";
  ctx.fillText(
    evolved ? "SUPER EVOLUTION!" : charged ? "CRYSTAL POWER!" : fullEnergy ? "SPECIAL READY (E)" : spec.special.slice(0, 18),
    x + 14,
    y + 153
  );

  // Elemental muzzle flash & burst rays at top of card when firing
  if (kick > 0.16) {
    const glow = ctx.createRadialGradient(0, y - 6, 3, 0, y - 6, 56 * kick);
    glow.addColorStop(0, "rgba(255, 255, 255, 0.96)");
    glow.addColorStop(0.35, spec.color);
    glow.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, y - 6, 56 * kick, 0, Math.PI * 2);
    ctx.fill();

    // Stylized elemental spark rays
    ctx.strokeStyle = spec.color;
    ctx.lineWidth = 2.5 * kick;
    for (let i = 0; i < 6; i++) {
      const ang = -Math.PI + (i / 5) * Math.PI + (kick - 0.5) * 0.4;
      const r0 = 14 * kick;
      const r1 = (34 + (i % 2) * 16) * kick;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * r0, y - 6 + Math.sin(ang) * r0);
      ctx.lineTo(Math.cos(ang) * r1, y - 6 + Math.sin(ang) * r1);
      ctx.stroke();
    }
  }

  ctx.restore();
}
