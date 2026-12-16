import * as THREE from "three";
import type { Stage } from "../../pokemon_fight/ts/stages";

// Procedural CanvasTextures for crisp, stylized 3D materials with zero external asset overhead.

export function createGlowSpriteTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.22, "rgba(255,255,255,0.85)");
  g.addColorStop(0.55, "rgba(255,255,255,0.28)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createShadowDiscTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
  g.addColorStop(0, "rgba(0,0,0,0.58)");
  g.addColorStop(0.6, "rgba(0,0,0,0.26)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

export function createSkyDomeTexture(theme: Stage["theme"]): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  if (theme === "woods") {
    grad.addColorStop(0, "#080f24");
    grad.addColorStop(0.38, "#162547");
    grad.addColorStop(0.68, "#293c63");
    grad.addColorStop(1, "#18233a");
  } else if (theme === "quarry") {
    grad.addColorStop(0, "#241d38");
    grad.addColorStop(0.32, "#63424a");
    grad.addColorStop(0.58, "#c77d56");
    grad.addColorStop(0.76, "#f2b872");
    grad.addColorStop(1, "#4e3e33");
  } else {
    grad.addColorStop(0, "#1d6eb8");
    grad.addColorStop(0.36, "#4ca9e6");
    grad.addColorStop(0.64, "#9ee0f5");
    grad.addColorStop(0.78, "#d9f4df");
    grad.addColorStop(1, "#436e54");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  if (theme === "woods") {
    // Twinkling starfield & luminous full moon
    for (let i = 0; i < 240; i++) {
      const sx = (i * 197 + 41) % 1024;
      const sy = (i * 89 + 13) % 270;
      const r = i % 9 === 0 ? 2.1 : i % 3 === 0 ? 1.3 : 0.8;
      ctx.fillStyle = i % 7 === 0 ? "rgba(180,220,255,0.9)" : "rgba(255,250,230,0.8)";
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    const moonG = ctx.createRadialGradient(260, 130, 10, 260, 130, 110);
    moonG.addColorStop(0, "rgba(245,252,255,1)");
    moonG.addColorStop(0.24, "rgba(215,236,255,0.92)");
    moonG.addColorStop(0.5, "rgba(145,192,255,0.28)");
    moonG.addColorStop(1, "rgba(145,192,255,0)");
    ctx.fillStyle = moonG;
    ctx.beginPath();
    ctx.arc(260, 130, 110, 0, Math.PI * 2);
    ctx.fill();

    // Subtle aurora wisps
    ctx.strokeStyle = "rgba(145, 225, 255, 0.14)";
    ctx.lineWidth = 24;
    ctx.beginPath();
    ctx.moveTo(80, 165);
    ctx.bezierCurveTo(320, 95, 620, 215, 950, 120);
    ctx.stroke();
  } else if (theme === "quarry") {
    // Glowing golden sunset disc
    const sunG = ctx.createRadialGradient(740, 240, 12, 740, 240, 150);
    sunG.addColorStop(0, "rgba(255,250,220,1)");
    sunG.addColorStop(0.22, "rgba(255,214,125,0.85)");
    sunG.addColorStop(0.55, "rgba(242,145,86,0.28)");
    sunG.addColorStop(1, "rgba(242,145,86,0)");
    ctx.fillStyle = sunG;
    ctx.beginPath();
    ctx.arc(740, 240, 150, 0, Math.PI * 2);
    ctx.fill();

    // Horizon canyon clouds
    ctx.fillStyle = "rgba(255, 200, 145, 0.2)";
    for (let i = 0; i < 10; i++) {
      ctx.beginPath();
      ctx.ellipse((i * 127 + 60) % 1024, 210 + (i % 3) * 28, 70 + (i % 4) * 20, 14, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Warm sunlit sky + fluffy stylized clouds
    const sunG = ctx.createRadialGradient(780, 130, 12, 780, 130, 130);
    sunG.addColorStop(0, "rgba(255,255,240,1)");
    sunG.addColorStop(0.22, "rgba(255,242,178,0.82)");
    sunG.addColorStop(0.6, "rgba(255,235,165,0.18)");
    sunG.addColorStop(1, "rgba(255,235,165,0)");
    ctx.fillStyle = sunG;
    ctx.beginPath();
    ctx.arc(780, 130, 130, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
    for (let i = 0; i < 12; i++) {
      const cx = (i * 93 + 50) % 1024;
      const cy = 155 + (i % 4) * 28;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 52 + (i % 3) * 18, 16, 0, 0, Math.PI * 2);
      ctx.ellipse(cx - 24, cy + 5, 30, 12, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + 26, cy + 4, 34, 12, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createArenaFloorTexture(stage: Stage): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Base gradient from center to perimeter
  const g = ctx.createRadialGradient(512, 320, 40, 512, 320, 560);
  g.addColorStop(0, stage.colors.ground);
  g.addColorStop(1, stage.colors.edge);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1024, 640);

  // Stage-themed surface detail
  if (stage.theme === "meadow") {
    // Mowed sunlit stadium turf stripes + tiny grass tufts & petals
    for (let x = 0; x < 1024; x += 64) {
      ctx.fillStyle = (x / 64) % 2 === 0 ? "rgba(255,255,255,0.045)" : "rgba(0,0,0,0.035)";
      ctx.fillRect(x, 0, 64, 640);
    }
    for (let i = 0; i < 420; i++) {
      const gx = (i * 151 + 17) % 1000 + 12;
      const gy = (i * 97 + 29) % 616 + 12;
      ctx.fillStyle = i % 11 === 0 ? "rgba(255,232,140,0.55)" : i % 2 === 0 ? "rgba(180,240,165,0.16)" : "rgba(24,58,36,0.18)";
      ctx.fillRect(gx, gy, i % 11 === 0 ? 4 : 3, i % 11 === 0 ? 4 : 8);
    }
  } else if (stage.theme === "woods") {
    // Mossy woodland stones and moonlit glade rings
    for (let i = 0; i < 240; i++) {
      const gx = (i * 173 + 23) % 980 + 22;
      const gy = (i * 109 + 19) % 596 + 22;
      ctx.fillStyle = i % 5 === 0 ? "rgba(166, 152, 232, 0.14)" : "rgba(14, 22, 42, 0.24)";
      ctx.beginPath();
      ctx.ellipse(gx, gy, 10 + (i % 12), 7 + (i % 8), (i % 6) * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Quarry cracked slate & glowing crystal veins
    ctx.strokeStyle = "rgba(0, 0, 0, 0.22)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 55; i++) {
      const sx = (i * 193 + 31) % 980 + 20;
      const sy = (i * 127 + 43) % 600 + 20;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + ((i % 7) - 3) * 22, sy + (((i * 3) % 7) - 3) * 18);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(155, 234, 255, 0.24)";
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 26; i++) {
      const sx = (i * 211 + 55) % 940 + 40;
      const sy = (i * 139 + 61) % 560 + 40;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + 28, sy + ((i % 2) ? 14 : -14));
      ctx.stroke();
    }
  }

  // Painted trainer battle field markings (outer border, halfway line, Pokeball center ring)
  ctx.strokeStyle = stage.colors.line;
  ctx.globalAlpha = 0.42;
  ctx.lineWidth = 5;
  ctx.strokeRect(24, 24, 976, 592);

  ctx.beginPath();
  ctx.moveTo(24, 320);
  ctx.lineTo(410, 320);
  ctx.moveTo(614, 320);
  ctx.lineTo(1000, 320);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(512, 320, 102, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(512, 320, 34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createStoneBlockTexture(stage: Stage): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = stage.colors.stone;
  ctx.fillRect(0, 0, 256, 256);

  // Ashlar stone blocks with highlight & shadow bevels
  const rows = 4;
  const rowH = 256 / rows;
  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * 44;
    for (let c = -1; c < 4; c++) {
      const bx = c * 88 + offset;
      const by = r * rowH;
      ctx.fillStyle = (r + c) % 2 === 0 ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.09)";
      ctx.fillRect(bx + 3, by + 3, 82, rowH - 6);
      ctx.strokeStyle = "rgba(18,26,34,0.38)";
      ctx.lineWidth = 3;
      ctx.strokeRect(bx + 1.5, by + 1.5, 85, rowH - 3);
      ctx.strokeStyle = "rgba(255,255,255,0.16)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(bx + 4, by + 4);
      ctx.lineTo(bx + 83, by + 4);
      ctx.stroke();
    }
  }

  // Subtle carved stage accent rune band in the middle
  ctx.fillStyle = stage.colors.accent;
  ctx.globalAlpha = 0.28;
  ctx.fillRect(0, 120, 256, 16);
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createCardBackTexture(accent: string): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 340;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#162d54";
  ctx.fillRect(0, 0, 256, 340);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 16;
  ctx.strokeRect(10, 10, 236, 320);

  // Stylized vortex & Pokeball emblem on card back
  const g = ctx.createRadialGradient(128, 170, 10, 128, 170, 95);
  g.addColorStop(0, "rgba(130, 215, 255, 0.7)");
  g.addColorStop(1, "rgba(22, 45, 84, 0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(128, 170, 95, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(128, 170, 48, Math.PI, 0);
  ctx.fillStyle = "#e64f48";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(128, 170, 48, 0, Math.PI);
  ctx.fillStyle = "#f2f8fc";
  ctx.fill();
  ctx.fillStyle = "#132233";
  ctx.fillRect(78, 164, 100, 12);
  ctx.beginPath();
  ctx.arc(128, 170, 15, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#132233";
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
