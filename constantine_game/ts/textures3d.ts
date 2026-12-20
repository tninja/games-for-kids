import * as THREE from "three";

function createCanvas(w: number, h: number): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

export function createWetAsphaltTexture(): THREE.Texture {
  const c = createCanvas(512, 512);
  if (!c) return new THREE.Texture();
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#0e131d";
    ctx.fillRect(0, 0, 512, 512);

    // Asphalt grain & rain streaks
    for (let i = 0; i < 1600; i += 1) {
      const x = (i * 97) % 512;
      const y = (i * 193) % 512;
      const v = 14 + (i % 20);
      ctx.fillStyle = `rgba(${v}, ${v + 5}, ${v + 14}, 0.55)`;
      ctx.fillRect(x, y, 2 + (i % 4), 2 + (i % 5));
    }

    // Cracked road seams
    ctx.strokeStyle = "rgba(4, 7, 12, 0.72)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 10; i += 1) {
      const sx = (i * 71) % 512;
      const sy = (i * 113) % 512;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo((sx + 54) % 512, (sy + 38) % 512);
      ctx.lineTo((sx + 88) % 512, (sy + 94) % 512);
      ctx.stroke();
    }

    // Rain-slicked neon reflection puddles (amber + cyan noir bounce)
    const puddles: [number, number, number, number, string][] = [
      [120, 140, 82, 34, "rgba(74, 158, 224, 0.22)"],
      [350, 290, 96, 38, "rgba(240, 178, 72, 0.18)"],
      [210, 410, 74, 28, "rgba(182, 82, 168, 0.14)"],
      [410, 100, 62, 24, "rgba(96, 186, 236, 0.17)"]
    ];
    for (const [px, py, rx, ry, col] of puddles) {
      const grad = ctx.createRadialGradient(px, py, 4, px, py, rx);
      grad.addColorStop(0, col);
      grad.addColorStop(1, "rgba(14, 19, 29, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(px, py, rx, ry, 0.18, 0, Math.PI * 2);
      ctx.fill();
    }

    // Faded double-yellow LA road centerlines
    ctx.fillStyle = "rgba(226, 176, 68, 0.34)";
    ctx.fillRect(246, 0, 6, 512);
    ctx.fillRect(258, 0, 6, 512);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(18, 18);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createHellGroundTexture(): THREE.Texture {
  const c = createCanvas(512, 512);
  if (!c) return new THREE.Texture();
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#160807";
    ctx.fillRect(0, 0, 512, 512);

    // Scorched basalt ash patches
    for (let i = 0; i < 900; i += 1) {
      const x = (i * 83) % 512;
      const y = (i * 151) % 512;
      const v = 18 + (i % 26);
      ctx.fillStyle = `rgba(${v + 14}, ${v}, ${v - 2}, 0.5)`;
      ctx.fillRect(x, y, 4 + (i % 8), 3 + (i % 6));
    }

    // Glowing molten magma fissures
    for (let i = 0; i < 16; i += 1) {
      const sx = (i * 67) % 512;
      const sy = (i * 127) % 512;
      const mx = (sx + 74) % 512;
      const my = (sy + 48) % 512;
      const ex = (sx + 132) % 512;
      const ey = (sy + 114) % 512;

      ctx.strokeStyle = "rgba(255, 76, 20, 0.55)";
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(mx, my);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      ctx.strokeStyle = "#ffd066";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(mx, my);
      ctx.lineTo(ex, ey);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 16);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createBuildingFacadeTexture(accentColor: string, gothic = false): THREE.Texture {
  const c = createCanvas(512, 512);
  if (!c) return new THREE.Texture();
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = gothic ? "#151722" : "#121722";
    ctx.fillRect(0, 0, 512, 512);

    // Brick / concrete horizontal courses & rain streaks
    ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
    for (let y = 0; y < 512; y += 16) {
      ctx.fillRect(0, y, 512, 2);
    }
    ctx.fillStyle = "rgba(6, 10, 18, 0.35)";
    for (let x = 12; x < 512; x += 28) {
      ctx.fillRect(x, 0, 4, 512);
    }

    // Lit noir windows with blinds and soft bloom
    for (let row = 0; row < 5; row += 1) {
      for (let col = 0; col < 4; col += 1) {
        const wx = 34 + col * 116;
        const wy = 32 + row * 92;
        const lit = (row * 5 + col * 3) % 5 === 0 || (gothic && row === 2 && col === 1);
        ctx.fillStyle = "#080b12";
        ctx.fillRect(wx - 4, wy - 4, 72, 62);

        if (lit) {
          const wg = ctx.createLinearGradient(wx, wy, wx, wy + 54);
          wg.addColorStop(0, accentColor);
          wg.addColorStop(1, "#2a1e14");
          ctx.fillStyle = wg;
          ctx.fillRect(wx, wy, 64, 54);
          // Venetian blind slats
          ctx.fillStyle = "rgba(8, 12, 20, 0.35)";
          for (let s = 6; s < 54; s += 8) {
            ctx.fillRect(wx, wy + s, 64, 2);
          }
        } else {
          ctx.fillStyle = "#0e1522";
          ctx.fillRect(wx, wy, 64, 54);
        }

        // Window sill & frame
        ctx.strokeStyle = "rgba(160, 180, 210, 0.2)";
        ctx.lineWidth = 2;
        ctx.strokeRect(wx, wy, 64, 54);
        ctx.fillStyle = "#262d3d";
        ctx.fillRect(wx - 6, wy + 54, 76, 6);
      }
    }

    // Cornice ledge
    ctx.fillStyle = "#222938";
    ctx.fillRect(0, 0, 512, 18);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createNeonSignTexture(label: string, color: string, subtitle = ""): THREE.Texture {
  const c = createCanvas(512, 148);
  if (!c) return new THREE.Texture();
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#070a12";
    ctx.fillRect(0, 0, 512, 148);

    // Outer double neon border
    ctx.shadowColor = color;
    ctx.shadowBlur = 22;
    ctx.strokeStyle = color;
    ctx.lineWidth = 5;
    ctx.strokeRect(10, 10, 492, 128);
    ctx.lineWidth = 2;
    ctx.strokeRect(18, 18, 476, 112);

    ctx.fillStyle = "#fff6dc";
    ctx.font = "900 44px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, 256, subtitle ? 58 : 74);

    if (subtitle) {
      ctx.shadowBlur = 10;
      ctx.fillStyle = color;
      ctx.font = "700 20px system-ui, sans-serif";
      ctx.fillText(subtitle, 256, 106);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSigilTexture(): THREE.Texture {
  const c = createCanvas(256, 256);
  if (!c) return new THREE.Texture();
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, 256, 256);
    ctx.shadowColor = "#ffba3b";
    ctx.shadowBlur = 14;
    ctx.strokeStyle = "#ffd97d";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(128, 128, 112, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(128, 128, 86, 0, Math.PI * 2);
    ctx.stroke();

    // Inner occult hexagram / compass points
    for (let t = 0; t < 2; t += 1) {
      ctx.beginPath();
      for (let i = 0; i < 3; i += 1) {
        const a = (i * Math.PI * 2) / 3 + (t * Math.PI) / 3 - Math.PI / 2;
        const px = 128 + Math.cos(a) * 84;
        const py = 128 + Math.sin(a) * 84;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }

    for (let i = 0; i < 12; i += 1) {
      const a = (i * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(128 + Math.cos(a) * 88, 128 + Math.sin(a) * 88);
      ctx.lineTo(128 + Math.cos(a) * 110, 128 + Math.sin(a) * 110);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
