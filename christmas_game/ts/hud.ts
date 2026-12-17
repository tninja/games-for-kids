import type { ChristmasFpsSimulation } from "./game";
import {
  CHURCH_X,
  CHURCH_Z,
  FOSTER_CITY_X,
  FOSTER_CITY_Z,
  FOSTER_LAGOON_RADIUS,
  ICE_RINK_RADIUS,
  ICE_RINK_X,
  ICE_RINK_Z,
  LANDMARKS,
  VILLAGE_RADIUS
} from "./world";

export function drawFpsHudOverlay(
  canvas: HTMLCanvasElement,
  sim: ChristmasFpsSimulation
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  if (sim.photoMode) return;
  if (sim.phase !== "explore" && sim.phase !== "grinch_showdown") return;

  drawCrosshair(ctx, w, h, sim);
  if (sim.phase === "explore") {
    drawMiniRadar(ctx, w, h, sim);
  }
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
    const r = 24 + (1 - sim.scanPulse) * Math.min(w, h) * 0.36;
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

function drawMiniRadar(
  ctx: CanvasRenderingContext2D,
  w: number,
  _h: number,
  sim: ChristmasFpsSimulation
): void {
  const radius = w < 520 ? 44 : 56;
  const cx = w - radius - 16;
  const cy = radius + 82;
  const scale = (radius - 8) / VILLAGE_RADIUS;

  ctx.save();
  ctx.translate(cx, cy);

  ctx.fillStyle = "rgba(10, 22, 44, 0.72)";
  ctx.strokeStyle = "rgba(255, 226, 130, 0.75)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.save();
  ctx.rotate(-sim.yaw);

  // Starlight Ice Skating Rink (translucent icy-blue pond circle on mini-radar!)
  const rinkX = (ICE_RINK_X - sim.x) * scale;
  const rinkZ = (ICE_RINK_Z - sim.z) * scale;
  if (Math.hypot(rinkX, rinkZ) < radius - 4) {
    ctx.fillStyle = "rgba(125, 211, 252, 0.38)";
    ctx.strokeStyle = "rgba(186, 230, 253, 0.85)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(rinkX, rinkZ, Math.max(4, ICE_RINK_RADIUS * scale), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Foster City, CA Lagoon & Bridge (aqua lake circle + white arched bridge line on mini-radar!)
  const fcX = (FOSTER_CITY_X - sim.x) * scale;
  const fcZ = (FOSTER_CITY_Z - sim.z) * scale;
  if (Math.hypot(fcX, fcZ) < radius - 3) {
    const fcR = Math.max(5.5, FOSTER_LAGOON_RADIUS * scale);
    ctx.fillStyle = "rgba(45, 212, 191, 0.42)";
    ctx.strokeStyle = "rgba(153, 246, 228, 0.9)";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(fcX, fcZ, fcR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(fcX - fcR, fcZ);
    ctx.lineTo(fcX + fcR, fcZ);
    ctx.stroke();
  }

  // Home of Christ Cupertino golden cross emblem on mini-radar!
  const chX = (CHURCH_X - sim.x) * scale;
  const chZ = (CHURCH_Z - sim.z) * scale;
  if (Math.hypot(chX, chZ) < radius - 5) {
    ctx.strokeStyle = "#ffe082";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(chX, chZ - 4.5);
    ctx.lineTo(chX, chZ + 4.5);
    ctx.moveTo(chX - 3.5, chZ - 1.5);
    ctx.lineTo(chX + 3.5, chZ - 1.5);
    ctx.stroke();
  }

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

  // Minecraft snowball-fight characters as crisp green voxel squares on mini-radar
  for (const mob of sim.minecraftMobs) {
    const mx = (mob.x - sim.x) * scale;
    const mz = (mob.z - sim.z) * scale;
    const dist = Math.hypot(mx, mz);
    if (dist > radius - 8) continue;
    ctx.fillStyle = "#4ade80";
    ctx.fillRect(mx - 2.5, mz - 2.5, 5, 5);
  }

  // Unfound Golden Gingerbread Men as twinkling amber-gold diamond stars!
  const gbPulse = 0.65 + Math.sin(sim.elapsed * 6) * 0.35;
  ctx.fillStyle = `rgba(255, 200, 70, ${gbPulse})`;
  for (const gb of sim.gingerbreadMen) {
    if (gb.found) continue;
    const gx = (gb.x - sim.x) * scale;
    const gz = (gb.z - sim.z) * scale;
    if (Math.hypot(gx, gz) > radius - 7) continue;
    ctx.beginPath();
    ctx.moveTo(gx, gz - 3.5);
    ctx.lineTo(gx + 3.5, gz);
    ctx.lineTo(gx, gz + 3.5);
    ctx.lineTo(gx - 3.5, gz);
    ctx.closePath();
    ctx.fill();
  }

  // Moving Polar Express Mini Train as a bright golden-red locomotive beacon!
  const tPos = sim.getPolarTrainPos();
  const tx = (tPos.x - sim.x) * scale;
  const tz = (tPos.z - sim.z) * scale;
  if (Math.hypot(tx, tz) <= radius - 6) {
    ctx.fillStyle = "#ff4b5c";
    ctx.strokeStyle = "#ffd76a";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(tx, tz, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  const sx = (sim.saberPose.x - sim.x) * scale;
  const sz = (sim.saberPose.z - sim.z) * scale;
  ctx.fillStyle = "#ffe08a";
  ctx.beginPath();
  ctx.arc(sx, sz, 3, 0, Math.PI * 2);
  ctx.fill();

  // In 2P Co-op mode, highlight P2 Luke as a bright red dot with white ring!
  if (sim.coopMode) {
    const bx = (sim.brotherPose.x - sim.x) * scale;
    const bz = (sim.brotherPose.z - sim.z) * scale;
    ctx.fillStyle = "#ff4b5c";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(bx, bz, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();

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
