import * as THREE from "three";

export function createSnowGroundTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#e8f3ff";
  ctx.fillRect(0, 0, 512, 512);

  // Soft winter snow drifts and blue-white sparkles
  for (let i = 0; i < 420; i += 1) {
    const x = (i * 97) % 512;
    const y = (i * 151) % 512;
    const r = 8 + (i % 18);
    ctx.fillStyle = i % 2 === 0 ? "rgba(255, 255, 255, 0.55)" : "rgba(189, 220, 250, 0.35)";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < 180; i += 1) {
    const x = (i * 211 + 37) % 512;
    const y = (i * 139 + 71) % 512;
    ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
    ctx.fillRect(x, y, 3, 3);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 16);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSkyDomeTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, "#07132b");
  grad.addColorStop(0.45, "#122b57");
  grad.addColorStop(0.78, "#295287");
  grad.addColorStop(1, "#a6c8ee");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Subtle Christmas aurora ribbon
  const aurora = ctx.createLinearGradient(60, 40, 450, 120);
  aurora.addColorStop(0, "rgba(82, 240, 195, 0)");
  aurora.addColorStop(0.35, "rgba(82, 240, 195, 0.22)");
  aurora.addColorStop(0.65, "rgba(130, 190, 255, 0.20)");
  aurora.addColorStop(1, "rgba(255, 215, 110, 0)");
  ctx.fillStyle = aurora;
  ctx.beginPath();
  ctx.ellipse(256, 86, 210, 24, -0.08, 0, Math.PI * 2);
  ctx.fill();

  // Twinkling winter stars
  for (let i = 0; i < 140; i += 1) {
    const x = (i * 89 + 19) % 512;
    const y = (i * 53 + 11) % 145;
    const size = i % 7 === 0 ? 2.6 : 1.5;
    ctx.fillStyle = i % 5 === 0 ? "#ffeaa0" : "#ffffff";
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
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
  // Main pad
  ctx.beginPath();
  ctx.ellipse(64, 78, 22, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  // Four toes
  const toes: [number, number][] = [
    [38, 48],
    [55, 36],
    [73, 36],
    [90, 48]
  ];
  for (const [tx, ty] of toes) {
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

  ctx.fillStyle = "#182848";
  ctx.fillRect(0, 0, 512, 192);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, 492, 172);

  ctx.fillStyle = "#fff9e8";
  ctx.font = "bold 40px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(title, 256, 76);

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
