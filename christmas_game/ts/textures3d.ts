import * as THREE from "three";

export function createSnowGroundTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#e7f2ff";
  ctx.fillRect(0, 0, 512, 512);

  // Soft snowbank waves
  for (let i = 0; i < 420; i += 1) {
    const x = (i * 97) % 512;
    const y = (i * 151) % 512;
    const r = 10 + (i % 24);
    ctx.fillStyle = i % 2 === 0 ? "rgba(255, 255, 255, 0.58)" : "rgba(181, 211, 245, 0.34)";
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.4, r * 0.85, (i % 6) * 0.3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Crisp frost micro-glints
  for (let i = 0; i < 260; i += 1) {
    const x = (i * 211 + 37) % 512;
    const y = (i * 139 + 71) % 512;
    ctx.fillStyle = i % 4 === 0 ? "rgba(255, 252, 232, 0.95)" : "rgba(255, 255, 255, 0.92)";
    ctx.fillRect(x, y, 2.5, 2.5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(22, 22);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSnowBumpTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 320; i += 1) {
    const x = (i * 73) % 256;
    const y = (i * 113) % 256;
    const r = 6 + (i % 16);
    const v = i % 2 === 0 ? 175 : 95;
    ctx.fillStyle = `rgba(${v},${v},${v},0.32)`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(22, 22);
  return tex;
}

export function createCobblePlazaTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#d9e8fa";
  ctx.fillRect(0, 0, 512, 512);

  // Concentric warm holiday cobblestones dusted with snow
  for (let row = 0; row < 12; row += 1) {
    for (let col = 0; col < 10; col += 1) {
      const offset = (row % 2) * 26;
      const x = col * 52 + offset - 20;
      const y = row * 44 + 4;
      const shade = 128 + ((row * 17 + col * 31) % 34);
      ctx.fillStyle = `rgb(${shade}, ${shade + 8}, ${shade + 22})`;
      ctx.strokeStyle = "rgba(235, 246, 255, 0.85)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(x, y, 46, 36, 10);
      ctx.fill();
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createWoodLogTexture(tint = "#8a5328"): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = tint;
  ctx.fillRect(0, 0, 256, 256);

  // Horizontal stacked timber logs with warm shading & bevels
  const rows = 8;
  const h = 256 / rows;
  for (let i = 0; i < rows; i += 1) {
    const y = i * h;
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, "rgba(255, 232, 198, 0.22)");
    g.addColorStop(0.5, "rgba(0, 0, 0, 0)");
    g.addColorStop(1, "rgba(24, 10, 4, 0.42)");
    ctx.fillStyle = g;
    ctx.fillRect(0, y, 256, h);

    // Subtle wood grain lines
    ctx.strokeStyle = "rgba(42, 20, 8, 0.28)";
    ctx.lineWidth = 1.5;
    for (let k = 0; k < 3; k += 1) {
      ctx.beginPath();
      ctx.moveTo(0, y + 6 + k * 9);
      ctx.bezierCurveTo(80, y + 4 + k * 8, 170, y + 10 + k * 8, 256, y + 6 + k * 9);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createWindowPaneTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const g = ctx.createRadialGradient(128, 128, 16, 128, 128, 140);
  g.addColorStop(0, "#fffbe0");
  g.addColorStop(0.55, "#ffd266");
  g.addColorStop(1, "#e08724");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  // Cozy frosted wooden frame & crossbars
  ctx.strokeStyle = "#5c3317";
  ctx.lineWidth = 18;
  ctx.strokeRect(9, 9, 238, 238);
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(128, 0);
  ctx.lineTo(128, 256);
  ctx.moveTo(0, 128);
  ctx.lineTo(256, 128);
  ctx.stroke();

  // Snow sill dusting
  ctx.fillStyle = "rgba(245, 250, 255, 0.9)";
  ctx.fillRect(10, 224, 236, 22);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSkyDomeTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#050d21");
  grad.addColorStop(0.32, "#0d224a");
  grad.addColorStop(0.62, "#20447c");
  grad.addColorStop(0.82, "#4f7eb3");
  grad.addColorStop(1, "#b4d5f5");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  // Layered Christmas Northern Lights (Aurora) ribbons
  const ribbons: [number, number, number, string, string][] = [
    [280, 150, -0.09, "rgba(72, 245, 195, 0.28)", "rgba(110, 190, 255, 0.24)"],
    [720, 130, 0.08, "rgba(170, 125, 255, 0.24)", "rgba(82, 245, 200, 0.26)"]
  ];
  for (const [cx, cy, rot, c1, c2] of ribbons) {
    const a = ctx.createLinearGradient(cx - 260, cy - 30, cx + 260, cy + 30);
    a.addColorStop(0, "rgba(0,0,0,0)");
    a.addColorStop(0.35, c1);
    a.addColorStop(0.68, c2);
    a.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = a;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 290, 38, rot, 0, Math.PI * 2);
    ctx.fill();
  }

  // Luminous full winter moon with soft atmospheric halo
  const moonG = ctx.createRadialGradient(240, 128, 12, 240, 128, 125);
  moonG.addColorStop(0, "rgba(255, 253, 238, 1)");
  moonG.addColorStop(0.24, "rgba(232, 244, 255, 0.92)");
  moonG.addColorStop(0.55, "rgba(145, 198, 255, 0.26)");
  moonG.addColorStop(1, "rgba(145, 198, 255, 0)");
  ctx.fillStyle = moonG;
  ctx.beginPath();
  ctx.arc(240, 128, 125, 0, Math.PI * 2);
  ctx.fill();

  // Crisp twinkling starfield
  for (let i = 0; i < 280; i += 1) {
    const x = (i * 197 + 41) % 1024;
    const y = (i * 89 + 13) % 280;
    const r = i % 11 === 0 ? 2.5 : i % 3 === 0 ? 1.5 : 0.95;
    ctx.fillStyle = i % 5 === 0 ? "#ffeaa0" : i % 7 === 0 ? "#b8e0ff" : "#ffffff";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createGlowSpriteTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.24, "rgba(255,255,255,0.82)");
  g.addColorStop(0.58, "rgba(255,255,255,0.22)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSnowflakeParticleTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const g = ctx.createRadialGradient(32, 32, 3, 32, 32, 30);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.5, "rgba(230,245,255,0.85)");
  g.addColorStop(1, "rgba(220,240,255,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(32, 32, 30, 0, Math.PI * 2);
  ctx.fill();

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

  const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 58);
  g.addColorStop(0, "rgba(10, 22, 46, 0.56)");
  g.addColorStop(0.6, "rgba(10, 22, 46, 0.24)");
  g.addColorStop(1, "rgba(10, 22, 46, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

export function createPawprintTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, 128, 128);
  const glow = ctx.createRadialGradient(64, 64, 10, 64, 64, 58);
  glow.addColorStop(0, "rgba(255, 224, 110, 0.92)");
  glow.addColorStop(0.65, "rgba(255, 195, 70, 0.35)");
  glow.addColorStop(1, "rgba(255, 195, 70, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 128, 128);

  ctx.fillStyle = "#fff6cc";
  ctx.beginPath();
  ctx.ellipse(64, 78, 22, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  for (const [tx, ty] of [
    [38, 48],
    [55, 36],
    [73, 36],
    [90, 48]
  ]) {
    ctx.beginPath();
    ctx.ellipse(tx, ty, 9, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createCandyStripeTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#fff7f7";
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = "#e02b3d";
  ctx.lineWidth = 22;
  for (let i = -128; i <= 256; i += 46) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 128, 128);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSignTexture(title: string, subtitle: string, accent: string): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const g = ctx.createLinearGradient(0, 0, 0, 192);
  g.addColorStop(0, "#1d3563");
  g.addColorStop(1, "#0d1b36");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 192);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, 492, 172);

  ctx.fillStyle = "#fff9e8";
  ctx.font = "bold 40px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(title, 256, 74);

  ctx.fillStyle = accent;
  ctx.font = "bold 26px sans-serif";
  ctx.fillText(subtitle, 256, 130);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function loadPhotoTexture(url: string): THREE.Texture | null {
  if (typeof document === "undefined") return null;
  const loader = new THREE.TextureLoader();
  const tex = loader.load(url);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
