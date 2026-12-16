import * as THREE from "three";
import { AUDIO_ASSET_MANIFEST, IMAGE_ASSET_MANIFEST, sharedAssetStore } from "../../thankful_jesus/ts/assets";

export const DEFAULT_ASSET_PREFIX = "../thankful_jesus/";

let pathsConfigured = false;

// Point shared 2D manifests to ../thankful_jesus/assets/ without duplicating ~30MB of art/audio.
export function configure3DAssetPaths(prefix = DEFAULT_ASSET_PREFIX): void {
  if (pathsConfigured) return;
  pathsConfigured = true;
  for (let i = 0; i < IMAGE_ASSET_MANIFEST.length; i++) {
    if (!IMAGE_ASSET_MANIFEST[i].src.startsWith(prefix)) {
      IMAGE_ASSET_MANIFEST[i].src = prefix + IMAGE_ASSET_MANIFEST[i].src;
    }
  }
  for (let i = 0; i < AUDIO_ASSET_MANIFEST.length; i++) {
    if (!AUDIO_ASSET_MANIFEST[i].src.startsWith(prefix)) {
      AUDIO_ASSET_MANIFEST[i].src = prefix + AUDIO_ASSET_MANIFEST[i].src;
    }
  }
}

export type SkyMood = "morning" | "sunset" | "twilight" | "garden";

export function createStorybookSkyTexture(mood: SkyMood): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  if (mood === "twilight") {
    grad.addColorStop(0, "#23254a");
    grad.addColorStop(0.36, "#464275");
    grad.addColorStop(0.68, "#8c6b8e");
    grad.addColorStop(0.86, "#e6b88e");
    grad.addColorStop(1, "#5d6a49");
  } else if (mood === "sunset") {
    grad.addColorStop(0, "#4a78a8");
    grad.addColorStop(0.36, "#9cc0d6");
    grad.addColorStop(0.62, "#f8d49a");
    grad.addColorStop(0.82, "#f5ae72");
    grad.addColorStop(1, "#7b8c52");
  } else if (mood === "garden") {
    grad.addColorStop(0, "#5c9bc4");
    grad.addColorStop(0.4, "#9cd4e6");
    grad.addColorStop(0.7, "#fff0c9");
    grad.addColorStop(0.88, "#f7d49e");
    grad.addColorStop(1, "#728f55");
  } else {
    grad.addColorStop(0, "#59a7d4");
    grad.addColorStop(0.42, "#9dd5e6");
    grad.addColorStop(0.72, "#fff3d6");
    grad.addColorStop(0.88, "#f5d7a3");
    grad.addColorStop(1, "#7d9b5c");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  if (mood === "twilight") {
    // Gentle twinkling stars and warm crescent moon for David's pasture
    for (let i = 0; i < 180; i++) {
      const sx = (i * 193 + 29) % 1024;
      const sy = (i * 71 + 17) % 245;
      ctx.fillStyle = i % 5 === 0 ? "rgba(255, 236, 170, 0.9)" : "rgba(255, 252, 240, 0.78)";
      ctx.beginPath();
      ctx.arc(sx, sy, i % 7 === 0 ? 2 : 1.1, 0, Math.PI * 2);
      ctx.fill();
    }
    const mg = ctx.createRadialGradient(740, 125, 8, 740, 125, 95);
    mg.addColorStop(0, "rgba(255, 249, 224, 1)");
    mg.addColorStop(0.28, "rgba(255, 234, 178, 0.8)");
    mg.addColorStop(1, "rgba(255, 234, 178, 0)");
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.arc(740, 125, 95, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Warm sunlit halo & soft watercolor clouds
    const sunX = mood === "sunset" ? 512 : 270;
    const sunY = mood === "sunset" ? 210 : 145;
    const sg = ctx.createRadialGradient(sunX, sunY, 12, sunX, sunY, 150);
    sg.addColorStop(0, "rgba(255, 253, 235, 1)");
    sg.addColorStop(0.24, "rgba(255, 233, 158, 0.82)");
    sg.addColorStop(0.58, "rgba(246, 196, 83, 0.25)");
    sg.addColorStop(1, "rgba(246, 196, 83, 0)");
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 150, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(255, 252, 244, 0.72)";
    for (let i = 0; i < 11; i++) {
      const cx = (i * 107 + 40) % 1024;
      const cy = 150 + (i % 4) * 26;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 56 + (i % 3) * 16, 15, 0, 0, Math.PI * 2);
      ctx.ellipse(cx - 26, cy + 5, 32, 12, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + 28, cy + 4, 34, 11, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createMeadowTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const g = ctx.createRadialGradient(256, 256, 20, 256, 256, 320);
  g.addColorStop(0, "#b8c97d");
  g.addColorStop(0.55, "#8fae62");
  g.addColorStop(1, "#6c8b4c");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Soft watercolor grass brushstrokes and wildflowers
  for (let i = 0; i < 360; i++) {
    const x = (i * 137 + 19) % 496 + 8;
    const y = (i * 89 + 23) % 496 + 8;
    if (i % 13 === 0) {
      ctx.fillStyle = i % 26 === 0 ? "#fff6d8" : "#f6c453";
      ctx.beginPath();
      ctx.arc(x, y, 3.2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = i % 2 === 0 ? "rgba(255, 245, 205, 0.14)" : "rgba(56, 84, 38, 0.16)";
      ctx.fillRect(x, y, 3, 9);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createGalileeWaterTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, "#75bad1");
  g.addColorStop(0.5, "#83c5d8");
  g.addColorStop(1, "#5d9eb5");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Gentle sunlit shimmer lines
  ctx.strokeStyle = "rgba(255, 250, 232, 0.34)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 64; i++) {
    const x = (i * 97 + 13) % 470;
    const y = (i * 53 + 17) % 500;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 22, y - 3, x + 44, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createRoadTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#e8cfa6";
  ctx.fillRect(0, 0, 512, 512);

  // Warm limestone road cobblestones & soft 3-lane guide lines
  for (let i = 0; i < 220; i++) {
    const x = (i * 127 + 11) % 490 + 10;
    const y = (i * 73 + 19) % 490 + 10;
    ctx.fillStyle = i % 2 === 0 ? "rgba(255, 248, 232, 0.28)" : "rgba(148, 108, 72, 0.18)";
    ctx.beginPath();
    ctx.ellipse(x, y, 14 + (i % 10), 8 + (i % 5), 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft dashed lane dividers (3 lanes: 1/3 and 2/3)
  ctx.strokeStyle = "rgba(189, 103, 74, 0.35)";
  ctx.lineWidth = 5;
  ctx.setLineDash([28, 22]);
  for (const x of [171, 341]) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Curb stone edges
  ctx.fillStyle = "#c9a57a";
  ctx.fillRect(0, 0, 18, 512);
  ctx.fillRect(494, 0, 18, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 5);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createGlowTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 60);
  g.addColorStop(0, "rgba(255, 255, 245, 1)");
  g.addColorStop(0.28, "rgba(255, 236, 170, 0.78)");
  g.addColorStop(0.6, "rgba(246, 196, 83, 0.24)");
  g.addColorStop(1, "rgba(246, 196, 83, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createShadowTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 58);
  g.addColorStop(0, "rgba(52, 36, 22, 0.42)");
  g.addColorStop(0.65, "rgba(52, 36, 22, 0.16)");
  g.addColorStop(1, "rgba(52, 36, 22, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

// Create a crisp Three.js texture from a loaded watercolor sprite in sharedAssetStore, with a warm fallback.
export function getWatercolorSpriteTexture(
  id: string,
  cache: Map<string, THREE.CanvasTexture>,
  fallbackLabel: string,
  fallbackColor: string
): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const img = sharedAssetStore.getReadyImage(id);
  const key = img ? id + ":img" : id + ":fallback";
  const existing = cache.get(key);
  if (existing) return existing;

  const canvas = document.createElement("canvas");
  canvas.width = 320;
  canvas.height = 420;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  if (img) {
    // Fit image cleanly preserving aspect ratio
    const scale = Math.min(canvas.width / Math.max(1, img.naturalWidth), canvas.height / Math.max(1, img.naturalHeight));
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    ctx.drawImage(img, (canvas.width - dw) / 2, canvas.height - dh, dw, dh);
  } else {
    // Warm paper-craft silhouette fallback before image finishes loading
    ctx.fillStyle = "#fffdf6";
    ctx.strokeStyle = "#493326";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.roundRect?.(28, 36, 264, 356, 36);
    if (!ctx.roundRect) ctx.rect(28, 36, 264, 356);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = fallbackColor;
    ctx.beginPath();
    ctx.arc(160, 170, 74, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#493326";
    ctx.font = "900 34px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(fallbackLabel, 160, 315);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set(key, tex);
  return tex;
}
