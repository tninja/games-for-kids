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

// Red stores fine relief, green stores roughness. Both channels are linear.
// Periodic drifts tile across the valley and mipmaps suppress distant shimmer.
export function createSnowBumpTexture(): THREE.DataTexture {
  const size = 256;
  const pixels = new Uint8Array(size*size*4);
  let seed = 7919;
  const noise = () => ((seed = (Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  for (let y=0;y<size;y++) {
    const v = y*2*Math.PI/size;
    for (let x=0;x<size;x++) {
      const u = x*2*Math.PI/size;
      const drift = 0.56*Math.sin(u*2+Math.sin(v*3)) + 0.44*Math.cos(v*5+u*2);
      const grain = noise()-0.5;
      const offset = (y*size+x)*4;
      pixels[offset] = 128 + 57*drift + 39*grain;
      pixels[offset+1] = noise()<0.023 ? 74 : 182 + 40*drift + 38*grain;
      pixels[offset+3] = 255;
    }
  }
  const map = new THREE.DataTexture(pixels,size,size);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(64,66);
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.needsUpdate = true;
  return map;
}

// The dome is viewed from inside. Mirror its longitude for the reflection
// lookup and prefilter a small copy instead of rendering a second camera.
export function snowSky(dome: THREE.Texture): THREE.CanvasTexture | null {
  if (typeof document==="undefined" || !(dome instanceof THREE.CanvasTexture)) return null;
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext("2d");
  if (!ctx) return null;
  ctx.translate(c.width,0);
  ctx.scale(-1,1);
  ctx.drawImage(dome.image,0,0,c.width,c.height);
  const sky = new THREE.CanvasTexture(c);
  sky.colorSpace = THREE.SRGBColorSpace;
  sky.mapping = THREE.EquirectangularReflectionMapping;
  return sky;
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
  grad.addColorStop(0, "#101936");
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

export function createSweaterTexture(
  baseHex: string,
  stripeHex = "#fff8e1"
): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle knit stitch weave
  ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  for (let y = 0; y < 256; y += 8) {
    for (let x = (y % 16 === 0 ? 0 : 4); x < 256; x += 8) {
      ctx.fillRect(x, y, 3, 4);
    }
  }

  // Nordic holiday band across chest
  ctx.fillStyle = stripeHex;
  ctx.fillRect(0, 82, 256, 8);
  ctx.fillRect(0, 146, 256, 8);

  // Branches and pearl stitches follow the same repeat on the hat and sleeves.
  ctx.strokeStyle = stripeHex;
  ctx.lineWidth = 2.5;
  ctx.lineCap = "round";
  for (let cx = 32; cx < 256; cx += 64) {
    for (let i = 0; i < 6; i++) {
      const a = Math.PI/6 + i*Math.PI/3;
      const dx = Math.cos(a), dy = Math.sin(a);
      ctx.beginPath();
      ctx.moveTo(cx,118);
      ctx.lineTo(cx+dx*20,118+dy*20);
      ctx.stroke();
      for (const side of [-1,1]) {
        ctx.beginPath();
        ctx.moveTo(cx+dx*11,118+dy*11);
        ctx.lineTo(cx+dx*15+side*dy*5,118+dy*15-side*dx*5);
        ctx.stroke();
      }
    }
    ctx.fillRect(cx-32,116,4,4);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPlushFurTexture(spotted = true): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = spotted ? "#a6784c" : "#fafafa";
  ctx.fillRect(0, 0, 256, 256);

  // Warm dark leopard rosettes inspired by John & Luke's real Saber plushie!
  for (let i = 0; spotted && i < 28; i += 1) {
    const x = (i * 89 + 22) % 236 + 10;
    const y = (i * 61 + 18) % 236 + 10;
    const r = 10 + (i % 6);
    ctx.fillStyle = "#52321b";
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.78, (i % 5) * 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#8a5a34";
    ctx.beginPath();
    ctx.ellipse(x, y, r * 0.48, r * 0.36, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Follow the nap around each patch, including across the texture seam.
  let seed = 193;
  const random = () => ((seed = Math.imul(1664525,seed) + 1013904223 >>> 0) / 4294967296);
  for (let i = 0; i < 4200; i++) {
    const x = random()*256, y = random()*256;
    const dx = Math.sin(x*Math.PI/32 + Math.cos(y*Math.PI/64))*3 + random()*2-1;
    const dy = 3 + random()*6;
    ctx.strokeStyle = i%2 ? "rgba(255,248,234,0.18)" : "rgba(50,28,18,0.12)";
    ctx.lineWidth = 0.65 + random();
    ctx.beginPath();
    for (let px = x; px >= -4; px -= 256) {
      for (let py = y; py >= -9; py -= 256) {
        ctx.moveTo(px,py);
        ctx.lineTo(px+dx,py+dy);
      }
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSmilingFaceTexture(
  skinHex = "#ffd5b8",
  blushHex = "#ff8fa3",
  browHex = "#4a2e1b"
): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = skinHex;
  ctx.fillRect(0, 0, 256, 128);

  // Face center on SphereGeometry UV is around u=0.25 or u=0.5 depending on rotation; draw at center x=128
  // Rosy winter cheeks
  ctx.fillStyle = blushHex;
  ctx.globalAlpha = 0.45;
  ctx.beginPath();
  ctx.ellipse(104, 72, 13, 8, 0, 0, Math.PI * 2);
  ctx.ellipse(152, 72, 13, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Cheerful eyebrows
  ctx.strokeStyle = browHex;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(110, 50, 10, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(146, 50, 10, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();

  // Warm happy smile
  ctx.strokeStyle = "#7c2d12";
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(128, 70, 16, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPixelOreTexture(
  oreHex: string,
  sparkleHex: string
): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Classic Minecraft speckled stone base
  const greys = ["#7a7e85", "#6d7178", "#888c94", "#64686f"];
  for (let y = 0; y < 16; y += 1) {
    for (let x = 0; x < 16; x += 1) {
      ctx.fillStyle = greys[(x * 7 + y * 13) % greys.length];
      ctx.fillRect(x, y, 1, 1);
    }
  }

  // Embedded glowing ore vein clusters
  const orePixels: [number, number][] = [
    [2, 3],
    [3, 3],
    [3, 4],
    [9, 2],
    [10, 2],
    [10, 3],
    [11, 3],
    [4, 9],
    [5, 9],
    [5, 10],
    [6, 10],
    [11, 10],
    [12, 10],
    [12, 11],
    [7, 13],
    [8, 13]
  ];
  for (let i = 0; i < orePixels.length; i += 1) {
    const [ox, oy] = orePixels[i];
    ctx.fillStyle = i % 3 === 0 ? sparkleHex : oreHex;
    ctx.fillRect(ox, oy, 1, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPixelWoodPlankTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const tones = ["#a27b4b", "#946d40", "#b08956", "#876136"];
  for (let y = 0; y < 16; y += 1) {
    const isSeam = y % 4 === 0;
    for (let x = 0; x < 16; x += 1) {
      if (isSeam || (x === 8 && y % 8 < 4) || (x === 0 && y % 8 >= 4)) {
        ctx.fillStyle = "#5d4021";
      } else {
        ctx.fillStyle = tones[(x * 3 + y * 5) % tones.length];
      }
      ctx.fillRect(x, y, 1, 1);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSunnySkyDomeTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, "#1d6fd8");
  grad.addColorStop(0.45, "#59a8f5");
  grad.addColorStop(0.78, "#bce0ff");
  grad.addColorStop(1, "#fff3d6");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Warm golden winter sun
  const sun = ctx.createRadialGradient(380, 74, 8, 380, 74, 62);
  sun.addColorStop(0, "rgba(255, 252, 224, 1)");
  sun.addColorStop(0.4, "rgba(255, 232, 148, 0.72)");
  sun.addColorStop(1, "rgba(255, 232, 148, 0)");
  ctx.fillStyle = sun;
  ctx.fillRect(300, 6, 160, 140);

  // Soft puffy sunlit winter clouds
  ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
  for (const [cx, cy, rx, ry] of [
    [95, 118, 48, 16],
    [225, 96, 56, 18],
    [445, 128, 44, 14],
    [310, 140, 52, 15]
  ]) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createBlizzardSkyDomeTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, "#0b0724");
  grad.addColorStop(0.35, "#231454");
  grad.addColorStop(0.7, "#31246e");
  grad.addColorStop(1, "#1e2a54");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Festive rainbow aurora ribbons painted high into the storm dome
  const ribbonColors = [
    "rgba(255, 75, 119, 0.35)",
    "rgba(255, 215, 106, 0.32)",
    "rgba(74, 222, 128, 0.36)",
    "rgba(56, 189, 248, 0.35)",
    "rgba(192, 132, 252, 0.36)"
  ];
  for (let i = 0; i < ribbonColors.length; i += 1) {
    ctx.strokeStyle = ribbonColors[i];
    ctx.lineWidth = 14;
    ctx.beginPath();
    for (let x = 0; x <= 512; x += 24) {
      const y = 52 + i * 16 + Math.sin((x / 512) * Math.PI * 4 + i * 0.9) * 14;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Sparkling stars peeking through the snowy blizzard
  ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
  for (let i = 0; i < 85; i += 1) {
    const sx = (i * 67) % 512;
    const sy = (i * 37) % 145;
    ctx.fillRect(sx, sy, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
