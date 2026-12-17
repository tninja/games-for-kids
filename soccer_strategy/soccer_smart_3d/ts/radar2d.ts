import type { PitchSnapshot3D } from "./types";

// Compact 2D tactical pitch radar in the corner showing full-field positions & the player's FPV view cone.
export function drawTacticalRadar(
  canvas: HTMLCanvasElement,
  snapshot: PitchSnapshot3D,
  playerYaw: number
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  const pad = 8;
  const pw = w - pad * 2;
  const ph = h - pad * 2;

  ctx.clearRect(0, 0, w, h);

  // Rounded dark pitch card
  ctx.fillStyle = "rgba(17, 56, 36, 0.88)";
  ctx.strokeStyle = "rgba(159, 235, 164, 0.65)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect?.(2, 2, w - 4, h - 4, 10);
  if (!ctx.roundRect) ctx.rect(2, 2, w - 4, h - 4);
  ctx.fill();
  ctx.stroke();

  const sx = (px: number): number => pad + (px / 100) * pw;
  const sy = (py: number): number => pad + (py / 100) * ph;

  // Pitch markings
  ctx.strokeStyle = "rgba(240, 250, 244, 0.45)";
  ctx.lineWidth = 1;
  ctx.strokeRect(pad, pad, pw, ph);
  ctx.beginPath();
  ctx.moveTo(pad, pad + ph / 2);
  ctx.lineTo(pad + pw, pad + ph / 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(pad + pw / 2, pad + ph / 2, pw * 0.14, 0, Math.PI * 2);
  ctx.stroke();

  // Opponent goal marker at top
  ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
  ctx.fillRect(sx(39), pad - 2, sx(61) - sx(39), 3);

  // Pro Vision offside & build-out lines
  if (snapshot.proVision.enabled) {
    if (snapshot.proVision.offsideY !== null) {
      ctx.strokeStyle = "rgba(255, 107, 107, 0.85)";
      ctx.beginPath();
      ctx.moveTo(pad, sy(snapshot.proVision.offsideY));
      ctx.lineTo(pad + pw, sy(snapshot.proVision.offsideY));
      ctx.stroke();
    }
    if (snapshot.proVision.buildOutY !== null) {
      ctx.strokeStyle = "rgba(108, 224, 240, 0.65)";
      ctx.beginPath();
      ctx.moveTo(pad, sy(snapshot.proVision.buildOutY));
      ctx.lineTo(pad + pw, sy(snapshot.proVision.buildOutY));
      ctx.stroke();
    }
  }

  // Player FPV view cone so kids see exactly what part of the pitch they are currently looking at!
  const you = snapshot.players.find(p => p.isYou);
  if (you) {
    const yx = sx(you.x);
    const yy = sy(you.y);
    ctx.fillStyle = "rgba(255, 207, 107, 0.22)";
    ctx.beginPath();
    ctx.moveTo(yx, yy);
    ctx.arc(yx, yy, pw * 0.45, playerYaw - 0.64, playerYaw + 0.64);
    ctx.closePath();
    ctx.fill();
  }

  // Aim line preview
  if (snapshot.aimAction && snapshot.aimFrom) {
    ctx.strokeStyle = "rgba(255, 207, 107, 0.85)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(sx(snapshot.aimFrom[0]), sy(snapshot.aimFrom[1]));
    ctx.lineTo(sx(snapshot.aimAction.tx), sy(snapshot.aimAction.ty));
    ctx.stroke();
  }

  // Players
  for (const p of snapshot.players) {
    const x = sx(p.x);
    const y = sy(p.y);
    ctx.fillStyle = p.isYou
      ? "#ffcf6b"
      : p.role === "gk"
        ? "#e8c84a"
        : p.team === "home"
          ? "#54b2ff"
          : "#f97566";
    ctx.beginPath();
    ctx.arc(x, y, p.isYou ? 4.4 : 3.4, 0, Math.PI * 2);
    ctx.fill();
    if (p.isYou) {
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }

  // Ball
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#111a22";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(sx(snapshot.ball.x), sy(snapshot.ball.y), 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}
