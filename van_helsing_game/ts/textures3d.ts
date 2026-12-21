import * as THREE from "three";

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] | null {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (!ctx) return null;
  return [c, ctx];
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
  isColor = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a rich procedural equirectangular gothic reflection map so PBR metals
 * (silver revolvers, brass crossbow drum, bronze bell, wet slate) gleam realistically
 * instead of rendering black without external HDR files.
 */
export function createGothicEnvTexture(warmInterior: boolean): THREE.CanvasTexture | null {
  const pair = makeCanvas(512, 256);
  if (!pair) return null;
  const [c, ctx] = pair;

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  if (warmInterior) {
    grad.addColorStop(0.0, "#3b2618");
    grad.addColorStop(0.32, "#784c28");
    grad.addColorStop(0.5, "#ffdca2");
    grad.addColorStop(0.66, "#5c3b24");
    grad.addColorStop(1.0, "#1d1410");
  } else {
    grad.addColorStop(0.0, "#12203b");
    grad.addColorStop(0.28, "#33538a");
    grad.addColorStop(0.48, "#a6c8f5");
    grad.addColorStop(0.56, "#4d678f");
    grad.addColorStop(0.76, "#2c3447");
    grad.addColorStop(1.0, "#111622");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Specular light studio/window highlights for crisp metal reflections
  const spots: [number, number, number, string][] = warmInterior
    ? [
        [96, 92, 48, "rgba(255, 232, 168, 0.9)"],
        [256, 84, 58, "rgba(255, 244, 210, 0.95)"],
        [416, 96, 46, "rgba(255, 200, 118, 0.85)"],
        [180, 150, 36, "rgba(130, 195, 255, 0.45)"]
      ]
    : [
        [135, 76, 56, "rgba(232, 244, 255, 0.95)"],
        [320, 110, 44, "rgba(255, 186, 92, 0.72)"],
        [440, 102, 42, "rgba(170, 212, 255, 0.78)"]
      ];
  for (const [x, y, r, col] of spots) {
    const sg = ctx.createRadialGradient(x, y, 4, x, y, r);
    sg.addColorStop(0, col);
    sg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.needsUpdate = true;
  return tex;
}

export function createStormSkyDomeTexture(): THREE.CanvasTexture | null {
  const pair = makeCanvas(1024, 512);
  if (!pair) return null;
  const [c, ctx] = pair;

  // Dramatic 2004 Van Helsing midnight storm sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0.0, "#091122");
  sky.addColorStop(0.28, "#162647");
  sky.addColorStop(0.5, "#2b426d");
  sky.addColorStop(0.62, "#405275");
  sky.addColorStop(0.72, "#242c42");
  sky.addColorStop(1.0, "#0b0f1b");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1024, 512);

  // Luminous full moon halo in the northern-west storm sky
  const moonX = 430;
  const moonY = 175;
  const halo = ctx.createRadialGradient(moonX, moonY, 12, moonX, moonY, 210);
  halo.addColorStop(0, "rgba(248, 252, 255, 0.95)");
  halo.addColorStop(0.16, "rgba(196, 224, 255, 0.65)");
  halo.addColorStop(0.45, "rgba(104, 152, 218, 0.28)");
  halo.addColorStop(1, "rgba(18, 32, 62, 0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, 1024, 512);

  // Layered rolling storm clouds lit with silver moonlit rims
  for (let i = 0; i < 64; i += 1) {
    const cx = (i * 137 + 41) % 1024;
    const cy = 75 + ((i * 53) % 210);
    const rx = 68 + (i % 5) * 28;
    const ry = 22 + (i % 4) * 10;
    const distMoon = Math.hypot(cx - moonX, cy - moonY);
    const rim = Math.max(0, 1 - distMoon / 320);
    const cg = ctx.createRadialGradient(cx, cy - ry * 0.25, 4, cx, cy, rx);
    const bright = Math.round(48 + rim * 125);
    cg.addColorStop(0, `rgba(${bright}, ${bright + 18}, ${bright + 44}, 0.42)`);
    cg.addColorStop(0.65, "rgba(22, 32, 54, 0.36)");
    cg.addColorStop(1, "rgba(12, 18, 34, 0)");
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Warm Parisian gaslamp horizon glow below the clouds
  const cityGlow = ctx.createLinearGradient(0, 290, 0, 360);
  cityGlow.addColorStop(0, "rgba(245, 166, 72, 0)");
  cityGlow.addColorStop(0.55, "rgba(218, 134, 54, 0.26)");
  cityGlow.addColorStop(1, "rgba(14, 18, 30, 0.95)");
  ctx.fillStyle = cityGlow;
  ctx.fillRect(0, 290, 1024, 90);

  // Silhouetted 1888 Paris gothic skyline & spires along horizon
  ctx.fillStyle = "#0e1320";
  ctx.fillRect(0, 348, 1024, 164);
  for (let i = 0; i < 42; i += 1) {
    const bx = i * 26;
    const bw = 18 + ((i * 11) % 16);
    const bh = 22 + ((i * 29) % 48);
    ctx.fillRect(bx, 352 - bh, bw, bh);
    if (i % 5 === 2) {
      ctx.beginPath();
      ctx.moveTo(bx + 2, 352 - bh);
      ctx.lineTo(bx + bw * 0.5, 352 - bh - 34);
      ctx.lineTo(bx + bw - 2, 352 - bh);
      ctx.fill();
    }
    // Tiny warm Paris attic window lights
    ctx.fillStyle = "rgba(255, 206, 118, 0.65)";
    for (let w = 0; w < 3; w += 1) {
      if ((i + w) % 2 === 0) {
        ctx.fillRect(bx + 4 + w * 5, 356 - bh + ((i * 7 + w * 9) % Math.max(8, bh - 8)), 2, 3);
      }
    }
    ctx.fillStyle = "#0e1320";
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createWetSlateTexture(): THREE.CanvasTexture | null {
  const pair = makeCanvas(512, 512);
  if (!pair) return null;
  const [c, ctx] = pair;
  ctx.fillStyle = "#172033";
  ctx.fillRect(0, 0, 512, 512);

  // Deep moonlit gothic roof flagstones with dark mortar & wet specular streaks
  const rows = 8;
  const cols = 4;
  const rw = 512 / cols;
  const rh = 512 / rows;
  for (let r = 0; r < rows; r += 1) {
    const offset = (r % 2) * (rw * 0.5);
    for (let col = -1; col <= cols; col += 1) {
      const shade = 26 + ((r * 23 + col * 37) & 18);
      const x = col * rw + offset;
      const y = r * rh;
      ctx.fillStyle = `rgb(${shade}, ${shade + 9}, ${shade + 22})`;
      ctx.fillRect(x + 3, y + 3, rw - 6, rh - 6);

      // Wet slate bevel highlight & mortar shadow
      ctx.fillStyle = "rgba(148, 197, 255, 0.14)";
      ctx.fillRect(x + 4, y + 4, rw - 8, 4);
      ctx.fillStyle = "rgba(4, 7, 14, 0.58)";
      ctx.fillRect(x + 4, y + rh - 8, rw - 8, 4);
    }
  }

  for (let i = 0; i < 1400; i += 1) {
    const gx = (i * 131) % 512;
    const gy = (i * 257) % 512;
    ctx.fillStyle = i % 2 === 0 ? "rgba(180, 214, 255, 0.07)" : "rgba(4, 7, 14, 0.22)";
    ctx.fillRect(gx, gy, 3, 2);
  }

  // Distinct wet moonlight puddles
  const puddles: [number, number, number, number, string][] = [
    [130, 150, 88, 36, "rgba(120, 182, 255, 0.25)"],
    [360, 310, 96, 38, "rgba(248, 168, 72, 0.18)"],
    [220, 420, 76, 28, "rgba(126, 190, 255, 0.22)"]
  ];
  for (const [px, py, rx, ry, col] of puddles) {
    const pg = ctx.createRadialGradient(px, py, 6, px, py, rx);
    pg.addColorStop(0, col);
    pg.addColorStop(1, "rgba(20, 30, 48, 0)");
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.ellipse(px, py, rx, ry, 0.15, 0, Math.PI * 2);
    ctx.fill();
  }

  return finalizeTexture(c, 7, 6);
}

export function createGothicStoneTexture(warm = false): THREE.CanvasTexture | null {
  const pair = makeCanvas(512, 512);
  if (!pair) return null;
  const [c, ctx] = pair;
  ctx.fillStyle = warm ? "#473b32" : "#3a4358";
  ctx.fillRect(0, 0, 512, 512);

  for (let r = 0; r < 10; r += 1) {
    const off = (r % 2) * 42;
    const rh = 51.2;
    for (let k = -1; k < 7; k += 1) {
      const x = k * 86 + off;
      const y = r * rh;
      const v = (warm ? 82 : 68) + ((r * 29 + k * 19) & 24);
      ctx.fillStyle = warm
        ? `rgb(${v + 16}, ${v + 4}, ${v - 8})`
        : `rgb(${v}, ${v + 8}, ${v + 20})`;
      ctx.fillRect(x + 3, y + 3, 80, rh - 6);
      ctx.fillStyle = "rgba(255, 255, 255, 0.09)";
      ctx.fillRect(x + 4, y + 4, 78, 4);
      ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
      ctx.fillRect(x + 4, y + rh - 7, 78, 3);
    }
  }

  // Carved horizontal gothic molding band
  ctx.fillStyle = warm ? "rgba(218, 174, 102, 0.16)" : "rgba(176, 204, 240, 0.12)";
  ctx.fillRect(0, 242, 512, 16);
  ctx.fillStyle = "rgba(0, 0, 0, 0.32)";
  ctx.fillRect(0, 258, 512, 6);

  return finalizeTexture(c, 3, 3);
}

export function createVaticanMarbleTexture(): THREE.CanvasTexture | null {
  const pair = makeCanvas(512, 512);
  if (!pair) return null;
  const [c, ctx] = pair;
  ctx.fillStyle = "#524338";
  ctx.fillRect(0, 0, 512, 512);

  const step = 128;
  for (let y = 0; y < 4; y += 1) {
    for (let x = 0; x < 4; x += 1) {
      const light = (x + y) % 2 === 0;
      const tx = x * step;
      const ty = y * step;
      ctx.fillStyle = light ? "#9b8773" : "#4b3e35";
      ctx.fillRect(tx + 3, ty + 3, step - 6, step - 6);

      // Marble diagonal veins
      ctx.strokeStyle = light ? "rgba(75, 58, 45, 0.24)" : "rgba(222, 198, 162, 0.22)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(tx + 12, ty + 24);
      ctx.bezierCurveTo(tx + 44, ty + 52, tx + 78, ty + 38, tx + 114, ty + 104);
      ctx.stroke();

      // Gold inlaid tile frame
      ctx.strokeStyle = "rgba(232, 186, 94, 0.42)";
      ctx.lineWidth = 2;
      ctx.strokeRect(tx + 8, ty + 8, step - 16, step - 16);
    }
  }
  return finalizeTexture(c, 6, 8);
}

export function createCrimsonCarpetTexture(): THREE.CanvasTexture | null {
  const pair = makeCanvas(256, 512);
  if (!pair) return null;
  const [c, ctx] = pair;
  ctx.fillStyle = "#7a1420";
  ctx.fillRect(0, 0, 256, 512);

  // Ornate gold brocade borders
  ctx.fillStyle = "#d9a23b";
  ctx.fillRect(10, 0, 12, 512);
  ctx.fillRect(234, 0, 12, 512);
  ctx.fillStyle = "#4d0b14";
  ctx.fillRect(26, 0, 6, 512);
  ctx.fillRect(224, 0, 6, 512);

  // Repeating woven gold fleur medallions
  ctx.strokeStyle = "rgba(246, 206, 108, 0.35)";
  ctx.lineWidth = 3;
  for (let y = 32; y < 512; y += 64) {
    ctx.beginPath();
    ctx.moveTo(128, y - 20);
    ctx.lineTo(154, y);
    ctx.lineTo(128, y + 20);
    ctx.lineTo(102, y);
    ctx.closePath();
    ctx.stroke();
  }
  return finalizeTexture(c, 1, 5);
}

export function createRoseWindowTexture(): THREE.CanvasTexture | null {
  const pair = makeCanvas(512, 512);
  if (!pair) return null;
  const [c, ctx] = pair;
  ctx.fillStyle = "#080b14";
  ctx.fillRect(0, 0, 512, 512);

  const cx = 256;
  const cy = 256;
  const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, 240);
  grad.addColorStop(0.0, "#fff9c4");
  grad.addColorStop(0.22, "#fbbf24");
  grad.addColorStop(0.46, "#dc2626");
  grad.addColorStop(0.72, "#2563eb");
  grad.addColorStop(0.92, "#4c1d95");
  grad.addColorStop(1.0, "#0b0e18");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, 236, 0, Math.PI * 2);
  ctx.fill();

  // Jewel-toned stained petals
  for (let i = 0; i < 16; i += 1) {
    const a = (i / 16) * Math.PI * 2;
    ctx.fillStyle = i % 2 === 0 ? "rgba(254, 240, 138, 0.52)" : "rgba(96, 165, 250, 0.45)";
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * 165, cy + Math.sin(a) * 165, 24, 0, Math.PI * 2);
    ctx.fill();
  }

  // Dark gothic stone & lead tracery
  ctx.strokeStyle = "#0b0d14";
  ctx.lineWidth = 10;
  for (let i = 0; i < 16; i += 1) {
    const a = (i / 16) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * 236, cy + Math.sin(a) * 236);
    ctx.stroke();
  }
  for (const r of [46, 118, 198, 234]) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  return finalizeTexture(c, 1, 1);
}

export function createStainedLancetTexture(): THREE.CanvasTexture | null {
  const pair = makeCanvas(256, 512);
  if (!pair) return null;
  const [c, ctx] = pair;
  ctx.fillStyle = "#100d18";
  ctx.fillRect(0, 0, 256, 512);

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, "#fde047");
  grad.addColorStop(0.32, "#f59e0b");
  grad.addColorStop(0.6, "#dc2626");
  grad.addColorStop(0.85, "#2563eb");
  grad.addColorStop(1.0, "#312e81");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(22, 500);
  ctx.lineTo(22, 160);
  ctx.quadraticCurveTo(22, 24, 128, 10);
  ctx.quadraticCurveTo(234, 24, 234, 160);
  ctx.lineTo(234, 500);
  ctx.closePath();
  ctx.fill();

  // Golden saint halo medallion
  ctx.fillStyle = "rgba(255, 248, 200, 0.72)";
  ctx.beginPath();
  ctx.arc(128, 148, 42, 0, Math.PI * 2);
  ctx.fill();

  // Lead grid mullions
  ctx.strokeStyle = "#13101a";
  ctx.lineWidth = 7;
  for (let y = 120; y < 500; y += 72) {
    ctx.beginPath();
    ctx.moveTo(20, y);
    ctx.lineTo(236, y);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(128, 16);
  ctx.lineTo(128, 500);
  ctx.stroke();
  return finalizeTexture(c, 1, 1);
}

export function createConfessionalLatticeTexture(): THREE.CanvasTexture | null {
  const pair = makeCanvas(256, 256);
  if (!pair) return null;
  const [c, ctx] = pair;
  // Warm candlelit glow behind gothic wood grille
  const glow = ctx.createRadialGradient(128, 128, 12, 128, 128, 140);
  glow.addColorStop(0, "#ffe89e");
  glow.addColorStop(0.6, "#d97706");
  glow.addColorStop(1, "#5c2b0e");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = "#2d1609";
  ctx.lineWidth = 9;
  for (let i = -256; i < 512; i += 24) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 256, 256);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(i + 256, 0);
    ctx.lineTo(i, 256);
    ctx.stroke();
  }
  ctx.strokeStyle = "#7c471f";
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, 242, 242);
  return finalizeTexture(c, 1, 1);
}

export function createBlueprintParchmentTexture(): THREE.CanvasTexture | null {
  const pair = makeCanvas(256, 256);
  if (!pair) return null;
  const [c, ctx] = pair;
  ctx.fillStyle = "#d9c298";
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "#4b3621";
  ctx.lineWidth = 3;
  ctx.strokeRect(14, 14, 228, 228);

  // Drawn crossbow & silver stake blueprint lines
  ctx.beginPath();
  ctx.moveTo(36, 128);
  ctx.lineTo(220, 128);
  ctx.moveTo(154, 62);
  ctx.quadraticCurveTo(194, 128, 154, 194);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(104, 128, 28, 0, Math.PI * 2);
  ctx.stroke();
  return finalizeTexture(c, 1, 1);
}

export function createCobblestoneTexture(): THREE.CanvasTexture | null {
  const pair = makeCanvas(512, 512);
  if (!pair) return null;
  const [c, ctx] = pair;
  ctx.fillStyle = "#1c222e";
  ctx.fillRect(0, 0, 512, 512);

  for (let row = 0; row < 12; row += 1) {
    const off = (row % 2) * 26;
    for (let col = -1; col < 11; col += 1) {
      const cx = col * 52 + off;
      const cy = row * 43;
      const shade = 44 + ((row * 31 + col * 19) & 24);
      ctx.fillStyle = `rgb(${shade}, ${shade + 6}, ${shade + 14})`;
      ctx.beginPath();
      ctx.roundRect(cx + 3, cy + 3, 46, 37, 8);
      ctx.fill();
      ctx.fillStyle = "rgba(186, 214, 255, 0.14)";
      ctx.fillRect(cx + 8, cy + 5, 36, 4);
    }
  }
  return finalizeTexture(c, 9, 9);
}

export function createFrozenMirrorTexture(): THREE.CanvasTexture | null {
  const pair = makeCanvas(512, 512);
  if (!pair) return null;
  const [c, ctx] = pair;
  const g = ctx.createRadialGradient(256, 256, 18, 256, 256, 250);
  g.addColorStop(0.0, "#e0f2fe");
  g.addColorStop(0.35, "#38bdf8");
  g.addColorStop(0.7, "#1d4ed8");
  g.addColorStop(1.0, "#0c1736");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = "rgba(224, 242, 254, 0.45)";
  ctx.lineWidth = 4;
  for (let r = 36; r < 245; r += 34) {
    ctx.beginPath();
    ctx.arc(256, 256, r, 0, Math.PI * 1.72);
    ctx.stroke();
  }
  return finalizeTexture(c, 1, 1);
}

export function createBloodMoonSkyTexture(): THREE.CanvasTexture | null {
  const pair = makeCanvas(1024, 512);
  if (!pair) return null;
  const [c, ctx] = pair;

  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0.0, "#12060c");
  sky.addColorStop(0.3, "#360a18");
  sky.addColorStop(0.54, "#6b1224");
  sky.addColorStop(0.7, "#2a0e1b");
  sky.addColorStop(1.0, "#0b060a");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1024, 512);

  // Giant Crimson Blood Moon hanging over Castle Dracula's spire!
  const mx = 512;
  const my = 165;
  const halo = ctx.createRadialGradient(mx, my, 24, mx, my, 230);
  halo.addColorStop(0.0, "rgba(255, 224, 210, 0.98)");
  halo.addColorStop(0.2, "rgba(244, 63, 94, 0.85)");
  halo.addColorStop(0.46, "rgba(159, 18, 57, 0.44)");
  halo.addColorStop(1.0, "rgba(24, 6, 12, 0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, 1024, 512);

  // Storm clouds lit crimson from below
  for (let i = 0; i < 48; i += 1) {
    const cx = (i * 151 + 29) % 1024;
    const cy = 70 + ((i * 61) % 210);
    const rx = 74 + (i % 5) * 26;
    const ry = 22 + (i % 4) * 10;
    const cg = ctx.createRadialGradient(cx, cy, 4, cx, cy, rx);
    cg.addColorStop(0, "rgba(185, 28, 52, 0.34)");
    cg.addColorStop(1, "rgba(14, 5, 10, 0)");
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Jagged Carpathian mountain crags silhouette
  ctx.fillStyle = "#0c070c";
  ctx.beginPath();
  ctx.moveTo(0, 512);
  ctx.lineTo(0, 355);
  for (let x = 0; x <= 1024; x += 64) {
    const peak = 305 + ((x * 17) % 62);
    ctx.lineTo(x, peak);
  }
  ctx.lineTo(1024, 512);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createClockDialTexture(): THREE.CanvasTexture | null {
  const pair = makeCanvas(512, 512);
  if (!pair) return null;
  const [c, ctx] = pair;
  const cx = 256;
  const cy = 256;

  // Aged moonlit gothic parchment clock face
  const grad = ctx.createRadialGradient(cx, cy, 22, cx, cy, 248);
  grad.addColorStop(0.0, "#fff8db");
  grad.addColorStop(0.72, "#e8d5a8");
  grad.addColorStop(1.0, "#9a7c4d");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, 248, 0, Math.PI * 2);
  ctx.fill();

  // Concentric iron & gold rings
  ctx.strokeStyle = "#2b1c12";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(cx, cy, 232, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 166, 0, Math.PI * 2);
  ctx.stroke();

  // 12 Roman numerals around the dial
  const numerals = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
  ctx.fillStyle = "#1c120d";
  ctx.font = "bold 36px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
    const rx = cx + Math.cos(a) * 198;
    const ry = cy + Math.sin(a) * 198;
    ctx.fillText(numerals[i], rx, ry);
    // Minute tick
    ctx.strokeStyle = "#451a03";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 224, cy + Math.sin(a) * 224);
    ctx.lineTo(cx + Math.cos(a) * 238, cy + Math.sin(a) * 238);
    ctx.stroke();
  }

  // Filigree inner star
  ctx.strokeStyle = "rgba(153, 27, 27, 0.42)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * 158, cy + Math.sin(a) * 158);
    ctx.stroke();
  }
  return finalizeTexture(c, 1, 1);
}

/**
 * Half-timbered 1888 Carpathian medieval plaster & dark oak timber beams with warm mullioned windows.
 */
export function createTimberPlasterTexture(): THREE.CanvasTexture | null {
  const pair = makeCanvas(512, 512);
  if (!pair) return null;
  const [c, ctx] = pair;

  // Lower stone foundation + upper weathered moonlit plaster
  ctx.fillStyle = "#484f5e";
  ctx.fillRect(0, 360, 512, 152);
  ctx.fillStyle = "#b7a994";
  ctx.fillRect(0, 0, 512, 360);

  // Subtle plaster weathering grain
  for (let i = 0; i < 900; i += 1) {
    const gx = (i * 173) % 512;
    const gy = (i * 97) % 360;
    ctx.fillStyle = i % 2 === 0 ? "rgba(65, 52, 40, 0.08)" : "rgba(255, 248, 232, 0.06)";
    ctx.fillRect(gx, gy, 5, 4);
  }

  // Dark oak horizontal & vertical Tudor timber framing + diagonal braces
  ctx.fillStyle = "#2b1d14";
  for (const y of [0, 172, 344]) ctx.fillRect(0, y, 512, 22);
  for (const x of [0, 164, 336, 490]) ctx.fillRect(x, 0, 22, 366);
  ctx.strokeStyle = "#2b1d14";
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(16, 180);
  ctx.lineTo(164, 348);
  ctx.moveTo(496, 180);
  ctx.lineTo(352, 348);
  ctx.stroke();

  // Warm amber candlelit leaded-glass cottage windows
  const drawWin = (wx: number, wy: number) => {
    const g = ctx.createRadialGradient(wx + 44, wy + 52, 8, wx + 44, wy + 52, 68);
    g.addColorStop(0, "#fff2b2");
    g.addColorStop(0.55, "#f59e0b");
    g.addColorStop(1, "#9a3412");
    ctx.fillStyle = g;
    ctx.fillRect(wx, wy, 88, 102);
    ctx.strokeStyle = "#1c120d";
    ctx.lineWidth = 6;
    ctx.strokeRect(wx, wy, 88, 102);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(wx + 44, wy);
    ctx.lineTo(wx + 44, wy + 102);
    ctx.moveTo(wx, wy + 51);
    ctx.lineTo(wx + 88, wy + 51);
    ctx.stroke();
  };
  drawWin(46, 44);
  drawWin(214, 44);
  drawWin(378, 44);
  drawWin(214, 214);

  // Stone foundation masonry blocks
  ctx.strokeStyle = "rgba(12, 16, 24, 0.55)";
  ctx.lineWidth = 4;
  for (let y = 366; y < 512; y += 36) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
    const off = ((y / 36) % 2) * 32;
    for (let x = off; x < 512; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 36);
      ctx.stroke();
    }
  }
  return finalizeTexture(c, 1, 1);
}

/**
 * Generates a tangent-space normal map for rain-slicked gothic slate flagstones
 * so directional moon & lightning streaks carve crisp physical mortar depth.
 */
export function createWetSlateNormalTexture(): THREE.CanvasTexture | null {
  const pair = makeCanvas(512, 512);
  if (!pair) {
    return null;
  }
  const [c, ctx] = pair;
  ctx.fillStyle = "rgb(128, 128, 255)";
  ctx.fillRect(0, 0, 512, 512);

  const rows = 8;
  const cols = 4;
  const rw = 512 / cols;
  const rh = 512 / rows;
  for (let r = 0; r < rows; r += 1) {
    const offset = (r % 2) * (rw * 0.5);
    for (let col = -1; col <= cols; col += 1) {
      const x = col * rw + offset;
      const y = r * rh;
      ctx.fillStyle = "rgb(128, 198, 232)";
      ctx.fillRect(x + 3, y + 3, rw - 6, 6);
      ctx.fillStyle = "rgb(128, 58, 232)";
      ctx.fillRect(x + 3, y + rh - 9, rw - 6, 6);
      ctx.fillStyle = "rgb(64, 128, 232)";
      ctx.fillRect(x + 3, y + 3, 5, rh - 6);
      ctx.fillStyle = "rgb(192, 128, 232)";
      ctx.fillRect(x + rw - 8, y + 3, 5, rh - 6);
    }
  }
  return finalizeTexture(c, 7, 6, false);
}

/**
 * Generates a wet-puddle roughness map (dark = mirror-slick rainwater puddles,
 * light = matte damp slate stone) for realistic stormy moonlight specular glare.
 */
export function createWetSlateRoughnessTexture(): THREE.CanvasTexture | null {
  const pair = makeCanvas(512, 512);
  if (!pair) {
    return null;
  }
  const [c, ctx] = pair;
  ctx.fillStyle = "rgb(156, 156, 156)";
  ctx.fillRect(0, 0, 512, 512);

  const rows = 8;
  const rh = 512 / rows;
  ctx.fillStyle = "rgb(210, 210, 210)";
  for (let r = 0; r < rows; r += 1) {
    ctx.fillRect(0, r * rh, 512, 4);
  }

  const puddles: [number, number, number, number][] = [
    [130, 150, 96, 42],
    [360, 310, 108, 46],
    [220, 420, 86, 36],
    [410, 92, 74, 34]
  ];
  for (const [px, py, rx, ry] of puddles) {
    const g = ctx.createRadialGradient(px, py, 8, px, py, rx);
    g.addColorStop(0.0, "rgb(24, 24, 24)");
    g.addColorStop(0.7, "rgb(68, 68, 68)");
    g.addColorStop(1.0, "rgba(156, 156, 156, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(px, py, rx, ry, 0.15, 0, Math.PI * 2);
    ctx.fill();
  }
  return finalizeTexture(c, 7, 6, false);
}

export function createGothicStoneNormalTexture(): THREE.CanvasTexture | null {
  const pair = makeCanvas(512, 512);
  if (!pair) {
    return null;
  }
  const [c, ctx] = pair;
  ctx.fillStyle = "rgb(128, 128, 255)";
  ctx.fillRect(0, 0, 512, 512);
  const rh = 51.2;
  for (let r = 0; r < 10; r += 1) {
    const off = (r % 2) * 42;
    for (let k = -1; k < 7; k += 1) {
      const x = k * 86 + off;
      const y = r * rh;
      ctx.fillStyle = "rgb(128, 188, 236)";
      ctx.fillRect(x + 3, y + 3, 80, 5);
      ctx.fillStyle = "rgb(128, 68, 236)";
      ctx.fillRect(x + 3, y + rh - 8, 80, 5);
      ctx.fillStyle = "rgb(74, 128, 236)";
      ctx.fillRect(x + 3, y + 3, 4, rh - 6);
      ctx.fillStyle = "rgb(182, 128, 236)";
      ctx.fillRect(x + 79, y + 3, 4, rh - 6);
    }
  }
  return finalizeTexture(c, 3, 3, false);
}
