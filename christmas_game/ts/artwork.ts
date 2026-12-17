import * as THREE from "three";

export type CharacterArtId =
  | "tom"
  | "jerry"
  | "charmander"
  | "jigglypuff"
  | "mewtwo"
  | "snow_golem"
  | "santa"
  | "grinch";

export function createCharacterBillboardTexture(id: CharacterArtId): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 300;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, 256, 300);

  // Soft festive medallion card backdrop so characters pop clearly against snow
  const bgColors: Record<CharacterArtId, [string, string, string]> = {
    tom: ["#3a5a8c", "#1d2f4f", "TOM"],
    jerry: ["#b87333", "#633816", "JERRY"],
    charmander: ["#ff6b2b", "#a3280a", "CHARMANDER"],
    jigglypuff: ["#ff9ed2", "#b84a8c", "JIGGLYPUFF"],
    mewtwo: ["#9b72ff", "#3e2278", "MEWTWO"],
    snow_golem: ["#6bc5e8", "#22577a", "SNOW-GOLEM"],
    santa: ["#d92638", "#78101c", "SANTA"],
    grinch: ["#52c44d", "#1e5921", "GRINCH"]
  };
  const [topC, botC, label] = bgColors[id];

  const grad = ctx.createLinearGradient(0, 12, 0, 288);
  grad.addColorStop(0, topC);
  grad.addColorStop(1, botC);
  ctx.fillStyle = grad;
  ctx.strokeStyle = "#ffe07d";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.roundRect(14, 14, 228, 272, 30);
  ctx.fill();
  ctx.stroke();

  ctx.save();
  ctx.translate(128, 138);
  drawCharacterFigure(ctx, id);
  ctx.restore();

  // Nameplate ribbon at bottom
  ctx.fillStyle = "rgba(10, 22, 44, 0.88)";
  ctx.beginPath();
  ctx.roundRect(30, 232, 196, 38, 14);
  ctx.fill();
  ctx.fillStyle = "#fff6d6";
  ctx.font = "bold 22px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, 128, 251);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function drawCharacterFigure(ctx: CanvasRenderingContext2D, id: CharacterArtId): void {
  switch (id) {
    case "tom": {
      // Blue-grey cartoon cat with pointed ears, white muzzle, red bow
      ctx.fillStyle = "#7a8da8";
      ctx.beginPath();
      ctx.moveTo(-46, -24);
      ctx.lineTo(-56, -74);
      ctx.lineTo(-14, -46);
      ctx.moveTo(46, -24);
      ctx.lineTo(56, -74);
      ctx.lineTo(14, -46);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, -10, 52, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#eef4fc";
      ctx.beginPath();
      ctx.ellipse(0, 12, 34, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      drawEyes(ctx, -18, -16, 18, -16, "#ffe156");
      ctx.fillStyle = "#222";
      ctx.beginPath();
      ctx.arc(0, 4, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#e03131";
      ctx.beginPath();
      ctx.ellipse(0, 48, 24, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "jerry": {
      // Cheerful brown mouse with big round ears & golden cheese wedge
      ctx.fillStyle = "#b56935";
      ctx.beginPath();
      ctx.arc(-44, -44, 28, 0, Math.PI * 2);
      ctx.arc(44, -44, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f2b8a0";
      ctx.beginPath();
      ctx.arc(-44, -44, 17, 0, Math.PI * 2);
      ctx.arc(44, -44, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#c97a40";
      ctx.beginPath();
      ctx.arc(0, -4, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f7dec0";
      ctx.beginPath();
      ctx.ellipse(0, 14, 26, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      drawEyes(ctx, -14, -12, 14, -12, "#ffffff");
      ctx.fillStyle = "#2b1912";
      ctx.beginPath();
      ctx.arc(0, 6, 6, 0, Math.PI * 2);
      ctx.fill();
      // Little cheese slice
      ctx.fillStyle = "#ffd43b";
      ctx.beginPath();
      ctx.moveTo(-22, 42);
      ctx.lineTo(28, 56);
      ctx.lineTo(-18, 68);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "charmander": {
      // Orange lizard buddy with cozy tail flame
      ctx.fillStyle = "#ff7b29";
      ctx.beginPath();
      ctx.ellipse(0, 34, 34, 38, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffe599";
      ctx.beginPath();
      ctx.ellipse(0, 42, 20, 26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ff7b29";
      ctx.beginPath();
      ctx.arc(-4, -18, 40, 0, Math.PI * 2);
      ctx.fill();
      drawEyes(ctx, -18, -22, 10, -22, "#40c4ff");
      // Tail + glowing flame
      ctx.strokeStyle = "#ff7b29";
      ctx.lineWidth = 14;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(28, 48);
      ctx.quadraticCurveTo(64, 42, 62, 6);
      ctx.stroke();
      ctx.fillStyle = "#ff3b1f";
      ctx.beginPath();
      ctx.ellipse(62, -12, 14, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffea56";
      ctx.beginPath();
      ctx.ellipse(62, -8, 7, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "jigglypuff": {
      // Round pink puffball with curl & microphone
      ctx.fillStyle = "#ffb3d9";
      ctx.beginPath();
      ctx.moveTo(-42, -32);
      ctx.lineTo(-56, -70);
      ctx.lineTo(-18, -50);
      ctx.moveTo(42, -32);
      ctx.lineTo(56, -70);
      ctx.lineTo(18, -50);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 6, 56, 0, Math.PI * 2);
      ctx.fill();
      // Forehead curl
      ctx.strokeStyle = "#d96aa7";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, -34, 15, 0.2, Math.PI * 1.65);
      ctx.stroke();
      // Big sparkling teal eyes
      drawEyes(ctx, -20, -2, 20, -2, "#38d9a9", 15);
      // Cute smile
      ctx.strokeStyle = "#7a2954";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 18, 10, 0.1, Math.PI - 0.1);
      ctx.stroke();
      // Marker microphone
      ctx.fillStyle = "#2b8a3e";
      ctx.fillRect(46, 8, 12, 38);
      ctx.fillStyle = "#222";
      ctx.beginPath();
      ctx.arc(52, 4, 10, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "mewtwo": {
      // Sleek lavender psychic hero with glowing purple aura
      const aura = ctx.createRadialGradient(0, 0, 14, 0, 0, 80);
      aura.addColorStop(0, "rgba(196, 155, 255, 0.7)");
      aura.addColorStop(1, "rgba(196, 155, 255, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, 80, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#dcd3eb";
      ctx.beginPath();
      ctx.ellipse(0, 38, 28, 38, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#8a5cf5";
      ctx.beginPath();
      ctx.ellipse(0, 48, 22, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      // Head + twin horns
      ctx.fillStyle = "#e6dff2";
      ctx.beginPath();
      ctx.roundRect(-26, -68, 14, 34, 6);
      ctx.roundRect(12, -68, 14, 34, 6);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(0, -18, 34, 36, 0, 0, Math.PI * 2);
      ctx.fill();
      drawEyes(ctx, -14, -22, 14, -22, "#a855f7");
      break;
    }
    case "snow_golem": {
      // Wind-up mechanical snowman with golden key on top
      ctx.fillStyle = "#e8f7ff";
      ctx.beginPath();
      ctx.arc(0, 38, 42, 0, Math.PI * 2);
      ctx.arc(0, -18, 32, 0, Math.PI * 2);
      ctx.fill();
      // Wind-up golden key
      ctx.strokeStyle = "#ffd43b";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(0, -50);
      ctx.lineTo(0, -72);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-12, -74, 10, 0, Math.PI * 2);
      ctx.arc(12, -74, 10, 0, Math.PI * 2);
      ctx.stroke();
      drawEyes(ctx, -12, -22, 12, -22, "#38bdf8");
      // Carrot nose
      ctx.fillStyle = "#ff8a2b";
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(24, -8);
      ctx.lineTo(0, -2);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "santa": {
      // Jolly Santa with red hat & fluffy white beard
      ctx.fillStyle = "#d92638";
      ctx.beginPath();
      ctx.ellipse(0, 50, 48, 34, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffd6b8";
      ctx.beginPath();
      ctx.arc(0, -8, 36, 0, Math.PI * 2);
      ctx.fill();
      // White beard
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(0, 18, 38, 0, Math.PI);
      ctx.fill();
      // Red hat
      ctx.fillStyle = "#d92638";
      ctx.beginPath();
      ctx.moveTo(-40, -28);
      ctx.lineTo(40, -28);
      ctx.lineTo(10, -82);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.roundRect(-44, -36, 88, 16, 8);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(12, -82, 12, 0, Math.PI * 2);
      ctx.fill();
      drawEyes(ctx, -13, -14, 13, -14, "#3b82f6");
      break;
    }
    case "grinch": {
      // Silly green Grinch with mischievous yellow eyes & tiny Santa hat
      ctx.fillStyle = "#69db5e";
      ctx.beginPath();
      ctx.ellipse(0, 6, 44, 52, 0, 0, Math.PI * 2);
      ctx.fill();
      drawEyes(ctx, -16, -10, 16, -10, "#ffe033");
      ctx.strokeStyle = "#1b4d1d";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-28, -28);
      ctx.lineTo(-6, -20);
      ctx.moveTo(28, -28);
      ctx.lineTo(6, -20);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 18, 22, 0.15, Math.PI - 0.15);
      ctx.stroke();
      break;
    }
  }
}

function drawEyes(
  ctx: CanvasRenderingContext2D,
  lx: number,
  ly: number,
  rx: number,
  ry: number,
  iris: string,
  r = 10
): void {
  for (const [x, y] of [
    [lx, ly],
    [rx, ry]
  ]) {
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = iris;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.68, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#111827";
    ctx.beginPath();
    ctx.arc(x, y, r * 0.36, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(x - r * 0.25, y - r * 0.25, r * 0.2, 0, Math.PI * 2);
    ctx.fill();
  }
}
