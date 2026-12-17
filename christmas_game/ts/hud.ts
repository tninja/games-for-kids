import type { ChristmasFpsSimulation } from "./game";
import { LANDMARKS, VILLAGE_RADIUS } from "./world";

export function drawFpsHudOverlay(
  canvas: HTMLCanvasElement,
  sim: ChristmasFpsSimulation
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  if (sim.phase !== "explore") return;

  drawCrosshair(ctx, w, h, sim);
  drawViewmodel(ctx, w, h, sim);
  drawMiniRadar(ctx, w, h, sim);
}

function drawCrosshair(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sim: ChristmasFpsSimulation
): void {
  const cx = w * 0.5;
  const cy = h * 0.5;
  const locked = sim.aimTargetId !== null;

  ctx.save();
  ctx.translate(cx, cy);

  if (sim.scanPulse > 0.01) {
    const r = 24 + (1 - sim.scanPulse) * Math.min(w, h) * 0.38;
    ctx.strokeStyle = `rgba(255, 224, 118, ${sim.scanPulse * 0.65})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.strokeStyle = locked ? "#ffd95e" : "rgba(255, 255, 255, 0.82)";
  ctx.lineWidth = locked ? 3 : 2;
  const ringR = locked ? 18 + Math.sin(sim.elapsed * 12) * 2.5 : 10;
  ctx.beginPath();
  ctx.arc(0, 0, ringR, 0, Math.PI * 2);
  ctx.stroke();

  // Four snowflake ticks
  for (let i = 0; i < 4; i += 1) {
    const a = (i * Math.PI) / 2 + (locked ? sim.elapsed * 2 : 0);
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (ringR - 4), Math.sin(a) * (ringR - 4));
    ctx.lineTo(Math.cos(a) * (ringR + 7), Math.sin(a) * (ringR + 7));
    ctx.stroke();
  }

  ctx.fillStyle = locked ? "#fff3a6" : "#ffffff";
  ctx.beginPath();
  ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawViewmodel(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sim: ChristmasFpsSimulation
): void {
  const scale = Math.max(0.65, Math.min(1.15, Math.min(w, h) / 720));
  const bobX = Math.cos(sim.walkBob * 0.5) * 9 * scale;
  const bobY = Math.abs(Math.sin(sim.walkBob)) * 11 * scale;
  const swing = Math.sin(sim.toolSwing * Math.PI) * 28 * scale;

  ctx.save();
  ctx.translate(w - 135 * scale + bobX, h - 105 * scale + bobY - swing);
  ctx.scale(scale, scale);

  if (sim.activeHero === "john") {
    // John's Snowflake Lantern & Brass Magnifier
    ctx.rotate(-0.18 + sim.toolSwing * 0.25);

    // Warm scan aura
    const glowR = 62 + sim.scanPulse * 48;
    const glow = ctx.createRadialGradient(0, -34, 8, 0, -34, glowR);
    glow.addColorStop(0, `rgba(255, 234, 145, ${0.42 + sim.scanPulse * 0.45})`);
    glow.addColorStop(1, "rgba(255, 210, 90, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -34, glowR, 0, Math.PI * 2);
    ctx.fill();

    // Blue mitten hand
    ctx.fillStyle = "#2b6cb0";
    ctx.beginPath();
    ctx.roundRect(-24, 34, 48, 56, 18);
    ctx.fill();
    ctx.fillStyle = "#e6f2ff";
    ctx.fillRect(-26, 72, 52, 14);

    // Brass lantern body
    ctx.fillStyle = "#d9a441";
    ctx.fillRect(-10, -4, 20, 44);
    ctx.fillStyle = "#fff4bd";
    ctx.strokeStyle = "#b57c1f";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(0, -34, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Snowflake inside lens
    ctx.strokeStyle = "#3b82f6";
    ctx.lineWidth = 3;
    for (let i = 0; i < 6; i += 1) {
      const a = (i * Math.PI) / 3 + sim.elapsed * 0.7;
      ctx.beginPath();
      ctx.moveTo(0, -34);
      ctx.lineTo(Math.cos(a) * 20, -34 + Math.sin(a) * 20);
      ctx.stroke();
    }
  } else {
    // Luke's Striped Cheer Snowball Launcher & Jingle Whistle
    ctx.rotate(0.14 - sim.toolSwing * 0.28);

    // Red festive mitten
    ctx.fillStyle = "#c92a3e";
    ctx.beginPath();
    ctx.roundRect(-24, 36, 48, 56, 18);
    ctx.fill();
    ctx.fillStyle = "#fff4e6";
    ctx.fillRect(-26, 74, 52, 14);

    // Candy-cane barrel
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#d92b3a";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.roundRect(-22, -52, 44, 96, 18);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = "#d92b3a";
    ctx.lineWidth = 7;
    for (let y = -32; y <= 24; y += 22) {
      ctx.beginPath();
      ctx.moveTo(-18, y);
      ctx.lineTo(18, y - 10);
      ctx.stroke();
    }

    // Glowing Cheer Snowball perched on top
    const snowGlow = ctx.createRadialGradient(0, -64, 4, 0, -64, 32);
    snowGlow.addColorStop(0, "rgba(255, 255, 255, 0.95)");
    snowGlow.addColorStop(0.7, "rgba(135, 224, 255, 0.55)");
    snowGlow.addColorStop(1, "rgba(135, 224, 255, 0)");
    ctx.fillStyle = snowGlow;
    ctx.beginPath();
    ctx.arc(0, -64, 32, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#f0fbff";
    ctx.beginPath();
    ctx.arc(0, -64, 17, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawMiniRadar(
  ctx: CanvasRenderingContext2D,
  w: number,
  _h: number,
  sim: ChristmasFpsSimulation
): void {
  const radius = w < 520 ? 44 : 56;
  const cx = w - radius - 16;
  const cy = radius + 68;
  const scale = (radius - 8) / VILLAGE_RADIUS;

  ctx.save();
  ctx.translate(cx, cy);

  // Dark snowy compass disc
  ctx.fillStyle = "rgba(10, 22, 44, 0.72)";
  ctx.strokeStyle = "rgba(255, 226, 130, 0.75)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Rotate radar relative to player yaw so "up" is always where player looks
  ctx.save();
  ctx.rotate(-sim.yaw);

  // Landmarks
  for (const lm of LANDMARKS) {
    const rx = (lm.x - sim.x) * scale;
    const rz = (lm.z - sim.z) * scale;
    const dist = Math.hypot(rx, rz);
    const maxR = radius - 7;
    const clampScale = dist > maxR && dist > 0.01 ? maxR / dist : 1;
    const px = rx * clampScale;
    const py = rz * clampScale;

    ctx.fillStyle = lm.beaconHex;
    ctx.beginPath();
    ctx.arc(px, py, lm.id === sim.trackedZone ? 5.2 : 3.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Saber companion dot
  const sx = (sim.saberPose.x - sim.x) * scale;
  const sz = (sim.saberPose.z - sim.z) * scale;
  ctx.fillStyle = "#ffe08a";
  ctx.beginPath();
  ctx.arc(sx, sz, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  // Player forward arrow at center
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(0, -7);
  ctx.lineTo(5, 5);
  ctx.lineTo(0, 2);
  ctx.lineTo(-5, 5);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}
