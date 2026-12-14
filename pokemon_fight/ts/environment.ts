import type { Stage } from "./stages";

const tau = Math.PI * 2;

function glint(ctx: CanvasRenderingContext2D, x: number, y: number, r: number): void {
  ctx.beginPath(); ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r * 0.72, y); ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r * 0.72, y); ctx.quadraticCurveTo(x, y, x, y - r); ctx.fill();
}

function leaf(ctx: CanvasRenderingContext2D, x: number, y: number, angle: number, size: number): void {
  ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
  ctx.beginPath(); ctx.moveTo(-size, 0); ctx.quadraticCurveTo(0, -size, size, 0);
  ctx.quadraticCurveTo(0, size, -size, 0); ctx.fill();
  ctx.strokeStyle = "#40562b99"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-size, 0); ctx.lineTo(size * 0.6, 0); ctx.stroke();
  ctx.restore();
}

// World-space decoration under the obstacles, missions and all combat layers.
// Each position depends only on its index and the simulation clock.
export function landscape(ctx: CanvasRenderingContext2D, theme: Stage["theme"], t: number, detail: number): void {
  ctx.save();
  ctx.beginPath(); ctx.rect(24, 24, 952, 572); ctx.clip();
  const count = Math.ceil(18 * detail);
  switch (theme) {
    case "meadow":
      for (let i = 0; i < count * 2; i++) {
        const x = 45 + i * 179 % 910, y = 55 + i * 97 % 520;
        const wind = Math.sin(t * 2 + x * 0.014 + y * 0.01) * 5;
        ctx.strokeStyle = i % 2 ? "#c1ea895e" : "#23463255"; ctx.lineWidth = 2;
        ctx.beginPath();
        for (let j = -1; j <= 1; j++) {
          ctx.moveTo(x + j * 3, y); ctx.quadraticCurveTo(x + j * 5, y - 7, x + wind + j * 8, y - 15 + Math.abs(j) * 4);
        }
        ctx.stroke();
      }
      for (let i = 0; i < Math.ceil(5 * detail); i++) {
        const x = 105 + i * 183 + 65 * Math.sin(t * 0.52 + i * 2.1), y = 110 + i * 173 % 420 + 34 * Math.sin(t + i);
        const flap = 1.5 + 4 * (1 + Math.cos(8 * t + i * 4));
        ctx.fillStyle = i % 2 ? "#ffdb8cbf" : "#ffbdd7bb";
        for (const sign of [-1, 1]) {
          ctx.beginPath(); ctx.ellipse(x + sign * flap * 0.55, y, flap * 0.64, 7, sign * 0.48, 0, tau); ctx.fill();
        }
        ctx.fillStyle = "#3c423c"; ctx.fillRect(x - 1, y - 4, 2, 10);
      }
      break;
    case "woods":
      for (let i = 0; i < 4; i++) {
        const x = 95 + i * 240 + Math.sin(t * 0.32 + i) * 38;
        const light = ctx.createLinearGradient(x, 20, x + 140, 580);
        light.addColorStop(0, "#dcfaff21"); light.addColorStop(1, "#adcaff00");
        ctx.fillStyle = light; ctx.beginPath(); ctx.moveTo(x, 20); ctx.lineTo(x + 32, 20);
        ctx.lineTo(x + 284, 610); ctx.lineTo(x + 65, 610); ctx.fill();
      }
      for (let i = 0; i < count; i++) {
        ctx.fillStyle = "#dedcff";
        ctx.globalAlpha = 0.35 + Math.sin(t * 1.6 + i) * 0.24;
        glint(ctx, 45 + i * 149 % 915, 64 + i * 283 % 485 + Math.sin(i + t) * 12, 5);
      }
      break;
    case "quarry":
      for (let i = 0; i < count; i++) {
        const x = 60 + i * 133 % 880, y = 62 + i * 73 % 510;
        const shine = (1 + Math.cos(t * 1.6 - x * 0.018 - y * 0.006)) / 2;
        ctx.fillStyle = "#99f8ff"; ctx.globalAlpha = 0.08 + shine * 0.14;
        ctx.beginPath(); ctx.moveTo(x - 22, y + 10); ctx.lineTo(x - 5, y - 13);
        ctx.lineTo(x + 26, y - 9); ctx.lineTo(x + 4, y + 13); ctx.fill();
        ctx.fillStyle = "#edffff"; ctx.globalAlpha = shine ** 3 * 0.84;
        glint(ctx, x + 5, y - 8, 4 + 8 * shine);
      }
      break;
    case "ember":
      // Lava seams stay along the rim, distinct from the enemy's warning circles.
      for (const y of [39, 581]) {
        ctx.beginPath();
        for (let x = 0; x <= 1020; x += 30) ctx.lineTo(x, y + Math.sin(x * 12.1) * 7 + Math.sin(x / 39 + t) * 5);
        ctx.strokeStyle = "#512e32"; ctx.lineWidth = 16; ctx.stroke();
        ctx.strokeStyle = "#ff884c"; ctx.lineWidth = 7; ctx.stroke();
        ctx.setLineDash([32, 18]); ctx.lineDashOffset = -t * 23;
        ctx.strokeStyle = "#ffd58c"; ctx.lineWidth = 3; ctx.stroke(); ctx.setLineDash([]);
      }
      for (let i = 0; i < count; i++) {
        const age = (i * 0.371 + t * 0.29) % 1;
        ctx.fillStyle = "#ffcd7a"; ctx.globalAlpha = Math.sin(age * Math.PI) * 0.82;
        ctx.beginPath(); ctx.ellipse(45 + i * 127 % 913 + Math.sin(t + i) * 12, 575 - i * 149 % 360 - age * 180, 1.8, 5, 0.3, 0, tau); ctx.fill();
      }
      break;
    case "sky":
      for (let i = 0; i < Math.ceil(9 * detail); i++) {
        const x = ((i * 319 + t * (i % 2 ? 24 : 13)) % 1320) - 160;
        const y = 68 + i * 153 % 490;
        ctx.fillStyle = i % 2 ? "#ffffff1c" : "#c8fcff14";
        ctx.beginPath();
        for (let j = -1; j <= 1; j++) {
          ctx.moveTo(x + j * 46 + 52, y);
          ctx.ellipse(x + 46 * j, y, 52, j === 0 ? 33 : 20, 0, 0, tau);
        }
        ctx.fill();
      }
      break;
    case "orchard":
      for (let i = 0; i < count; i++) {
        const age = (t * (0.11 + i % 3 * 0.025) + i * 0.343) % 1;
        const x = 50 + i * 159 % 875 + 42 * Math.sin(t * 1.1 + i);
        ctx.globalAlpha = Math.sin(age * Math.PI) * 0.86;
        ctx.fillStyle = ["#ffab6a", "#d0e882", "#f5ce7c"][i % 3];
        leaf(ctx, x, 15 + age * 590, Math.sin(i + t * 1.8) * 1.2, 7 + i % 4);
      }
      break;
    case "foundry":
      for (let i = 0; i < 4; i++) {
        ctx.save(); ctx.translate(i % 2 ? 865 : 135, i < 2 ? 150 : 470);
        ctx.rotate((i % 2 ? 1 : -1) * t * 0.42);
        ctx.fillStyle = "#a2c4ff22"; ctx.strokeStyle = "#a2c4ff33"; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.arc(0, 0, 29, 0, tau); ctx.stroke();
        for (let j = 0; j < 10; j++) { ctx.fillRect(-6, -41, 12, 10); ctx.rotate(tau / 10); }
        ctx.fillRect(-12, -12, 24, 24); ctx.restore();
      }
      ctx.fillStyle = "#b1ebff88";
      for (let i = 0; i < count; i++) {
        const x = (t * 80 + i * 97) % 820;
        ctx.fillRect(i % 2 ? 80 + x : 900 - x, i % 2 ? 113 : 503, 16, 4);
      }
      break;
    case "marsh":
      for (let i = 0; i < count; i++) {
        const age = (t * 0.36 + i * 0.71) % 1;
        const x = 65 + i * 127 % 877, y = 65 + i * 167 % 495;
        ctx.globalAlpha = Math.sin(Math.PI * age) * 0.4;
        ctx.lineWidth = 2; ctx.strokeStyle = "#b6faff";
        ctx.beginPath(); ctx.ellipse(x, y, 6 + 38 * age, 3 + 13 * age, -0.08, 0, tau); ctx.stroke();
        ctx.fillStyle = "#b6faff";
        ctx.beginPath(); ctx.arc(x + 4, y - age * 35, 3, 0, tau); ctx.fill();
      }
      break;
    case "cliffs":
      for (let i = 0; i < count; i++) {
        const x = (t * (165 + i % 4 * 30) + i * 191) % 1280 - 180;
        const y = 65 + i * 131 % 490 + Math.sin(t * 3 + i) * 16;
        ctx.strokeStyle = "#c5ffe53d"; ctx.lineWidth = i % 2 + 1;
        ctx.beginPath(); ctx.moveTo(x, y);
        ctx.bezierCurveTo(x + 62, y + 21, x + 90, y - 32, x + 146, y - 18); ctx.stroke();
        if (i % 3 === 0) { ctx.fillStyle = "#bfe3a983"; leaf(ctx, x + 149, y - 18, t * 5 + i, 8); }
      }
      break;
    case "aurora":
      for (let i = 0; i < 3; i++) {
        const y = 130 + i * 163, wave = Math.sin(t * 0.54 + i) * 85;
        const curtain = ctx.createLinearGradient(0, y - 70, 0, y + 70);
        curtain.addColorStop(0, "#7dfdff00"); curtain.addColorStop(0.55, i % 2 ? "#9affdf42" : "#c4b1ff55");
        curtain.addColorStop(1, "#ffabfa00");
        ctx.strokeStyle = curtain; ctx.lineWidth = 55;
        ctx.beginPath(); ctx.moveTo(0, y); ctx.bezierCurveTo(290, y + wave * 2, 670, y - wave * 2, 1000, y); ctx.stroke();
      }
      for (let i = 0; i < count; i++) {
        ctx.fillStyle = "#fff4fc"; ctx.globalAlpha = 0.42 + Math.sin(t * 1.3 + i) * 0.34;
        glint(ctx, 50 + i * 229 % 900, 48 + i * 97 % 535, 4 + i % 6);
      }
      break;
  }
  ctx.restore();
}
