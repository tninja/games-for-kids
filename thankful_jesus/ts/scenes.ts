import {
  drawBarleyLoaf,
  drawFish,
  drawGalileeBackdrop,
  drawGalileeBoat,
  drawGratitudeOliveTree,
  drawGroundShadow,
  drawRoundedRect,
  drawSoftCloud,
  drawWildflower,
  drawWovenBasket,
  safeArc,
  safeEllipse
} from "./artwork";
import { sharedAssetStore } from "./assets";
import { PALETTE } from "./constants";
import { drawDustMotes, drawFireflies, drawMorningSunbeams, drawWaterGlints } from "./effects";
import { PrayerLeaf } from "./types";

export function drawLayeredGalileeScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  timeSec: number,
  reducedMotion: boolean,
  options: {
    showTree?: boolean;
    showBoat?: boolean;
    sunBoost?: number;
    prayers?: PrayerLeaf[];
    treeRustleTimer?: number;
  } = {}
): void {
  const t = reducedMotion ? 0 : timeSec;
  const skyImg = sharedAssetStore.getReadyImage("galilee_sky");
  const shoreImg = sharedAssetStore.getReadyImage("far_shore");

  if (!skyImg) {
    drawGalileeBackdrop(ctx, w, h, t);
    if (options.showTree !== false) {
      drawGratitudeOliveTree(
        ctx,
        w * 0.80,
        h * 0.72,
        152,
        168,
        options.prayers || [],
        t,
        options.treeRustleTimer || 0
      );
    }
    return;
  }

  // 1. Sky wash (galilee-sky.webp)
  ctx.drawImage(skyImg, 0, 0, w, h * 0.65);

  // 2. Gentle sunbeams from upper left
  drawMorningSunbeams(ctx, w * 0.14, h * 0.12, 165, t, 0.16 + (options.sunBoost || 0), reducedMotion);

  // 3. Drifting clouds
  const c1x = ((t * 5.5 + w * 0.20) % (w + 90)) - 45;
  const c2x = ((t * 3.8 + w * 0.68) % (w + 90)) - 45;
  drawSoftCloud(ctx, c1x, h * 0.13, 0.85);
  drawSoftCloud(ctx, c2x, h * 0.21, 0.68);

  // 4. Calm lake layer (y=0.43..0.66)
  const lakeTop = h * 0.43;
  const lakeBot = h * 0.68;
  const lakeGrad = ctx.createLinearGradient(0, lakeTop, 0, lakeBot);
  lakeGrad.addColorStop(0, "#8AC4D6");
  lakeGrad.addColorStop(0.5, "#83C5D8");
  lakeGrad.addColorStop(1, "#6DA7BC");
  ctx.fillStyle = lakeGrad;
  ctx.fillRect(0, lakeTop, w, lakeBot - lakeTop);
  drawWaterGlints(ctx, w, lakeTop + 8, lakeTop + 56, t, reducedMotion);

  // 5. Distant ridge and limestone village (far-shore.png, shore around y=0.44)
  if (shoreImg) {
    const shoreH = w * (shoreImg.naturalHeight / Math.max(1, shoreImg.naturalWidth));
    const drawY = h * 0.44 - shoreH * 0.44;
    ctx.drawImage(shoreImg, 0, drawY, w, shoreH);
  }

  // 6. Galilean wooden fishing boat
  if (options.showBoat !== false) {
    drawGalileeBoat(ctx, w * 0.26 + Math.sin(t * 0.35) * 10, h * 0.495, 0.68, t);
  }

  // 7. Near grassy olive hillside (crest around y=0.56)
  const grassGrad = ctx.createLinearGradient(0, h * 0.54, 0, h);
  grassGrad.addColorStop(0, "#B8C77F");
  grassGrad.addColorStop(0.36, "#91AD67");
  grassGrad.addColorStop(1, "#6E8E4F");
  ctx.fillStyle = grassGrad;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.57);
  ctx.quadraticCurveTo(w * 0.28, h * 0.59, w * 0.55, h * 0.555);
  ctx.quadraticCurveTo(w * 0.80, h * 0.52, w, h * 0.545);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Sunlit clearing in middle grass
  ctx.fillStyle = "rgba(255, 243, 216, 0.24)";
  ctx.beginPath();
  safeEllipse(ctx, w * 0.46, h * 0.72, w * 0.34, h * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();

  // 8. Olive tree at right edge
  if (options.showTree !== false) {
    drawGratitudeOliveTree(
      ctx,
      w * 0.84,
      h * 0.68,
      148,
      166,
      options.prayers || [],
      t,
      options.treeRustleTimer || 0
    );
  }

  // 9. Foreground wildflowers & dust motes
  drawWildflower(ctx, w * 0.09, h * 0.88, 0.85, "#FFF3D8", t);
  drawWildflower(ctx, w * 0.16, h * 0.93, 0.75, "#F6C453", t + 0.6);
  drawWildflower(ctx, w * 0.91, h * 0.89, 0.82, "#FFF3D8", t + 1.2);
  drawDustMotes(ctx, w, h, t, reducedMotion);
}

export function drawLayeredBasket(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  widthPx: number,
  loavesCount: number,
  fishCount: number
): void {
  const emptyImg = sharedAssetStore.getReadyImage("basket_empty");
  const frontImg = sharedAssetStore.getReadyImage("basket_front");
  if (!emptyImg) {
    drawWovenBasket(ctx, cx, cy, widthPx / 74, loavesCount + fishCount);
    return;
  }
  const h = widthPx * (emptyImg.naturalHeight / Math.max(1, emptyImg.naturalWidth));
  drawGroundShadow(ctx, cx, cy + h * 0.34, widthPx * 0.38, h * 0.12);
  ctx.drawImage(emptyImg, cx - widthPx * 0.5, cy - h * 0.5, widthPx, h);

  // Food items tucked cleanly inside the basket cavity
  const foodScale = widthPx / 108;
  const maxL = Math.min(5, loavesCount);
  for (let i = 0; i < maxL; i++) {
    const lx = cx + (-0.20 + i * 0.10) * widthPx;
    const ly = cy - h * (0.06 + (i % 2) * 0.04);
    drawBarleyLoaf(ctx, lx, ly, foodScale * 0.72);
  }
  const maxF = Math.min(2, fishCount);
  for (let i = 0; i < maxF; i++) {
    const fx = cx + (i === 0 ? -0.11 : 0.12) * widthPx;
    const fy = cy - h * 0.14;
    drawFish(ctx, fx, fy, foodScale * 0.72);
  }

  if (frontImg) {
    ctx.drawImage(frontImg, cx - widthPx * 0.5, cy - h * 0.5, widthPx, h);
  }
}

export function drawDistinctLoaf(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  variantIndex: number
): void {
  drawBarleyLoaf(ctx, cx, cy, scale);
  // Subtle distinct scoring / flour-dust marks per loaf 0..4
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.strokeStyle = variantIndex % 2 === 0 ? "#8C4E18" : "rgba(255, 246, 229, 0.78)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  if (variantIndex === 0) {
    ctx.moveTo(-4, -3);
    ctx.lineTo(4, 2);
  } else if (variantIndex === 2) {
    safeArc(ctx, 0, -2, 6, 3.4, 5.9);
  } else if (variantIndex === 3) {
    safeArc(ctx, 3, -1, 1.4, 0, Math.PI * 2);
  } else if (variantIndex === 4) {
    ctx.moveTo(-8, 1);
    ctx.lineTo(7, -1);
  }
  ctx.stroke();
  ctx.restore();
}

export function drawDistinctFish(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  variantIndex: number
): void {
  ctx.save();
  ctx.translate(cx, cy);
  if (variantIndex % 2 === 1) {
    ctx.scale(-1, 1);
  }
  drawFish(ctx, 0, 0, scale);
  ctx.restore();
}

export function drawPastureSunsetBackdrop(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  timeSec: number,
  reducedMotion: boolean
): void {
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.65);
  sky.addColorStop(0, "#726495");
  sky.addColorStop(0.45, "#D9926E");
  sky.addColorStop(0.85, "#F6C453");
  sky.addColorStop(1, "#FCE6B0");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  drawMorningSunbeams(ctx, w * 0.72, h * 0.34, 150, timeSec, 0.24, reducedMotion);

  const hill = ctx.createLinearGradient(0, h * 0.48, 0, h);
  hill.addColorStop(0, "#9EAB64");
  hill.addColorStop(1, "#627C47");
  ctx.fillStyle = hill;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.56);
  ctx.quadraticCurveTo(w * 0.35, h * 0.46, w * 0.72, h * 0.54);
  ctx.quadraticCurveTo(w * 0.88, h * 0.56, w, h * 0.51);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();
}

export function drawEveningGardenBackdrop(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  timeSec: number,
  reducedMotion: boolean,
  prayers: PrayerLeaf[],
  treeRustleTimer: number
): void {
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.7);
  sky.addColorStop(0, "#3D385C");
  sky.addColorStop(0.55, "#726495");
  sky.addColorStop(1, "#D89E7A");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Gentle dusk stars
  ctx.fillStyle = "rgba(255, 246, 229, 0.78)";
  const stars = [[0.14, 0.14], [0.29, 0.09], [0.48, 0.16], [0.66, 0.11], [0.84, 0.18]];
  for (let i = 0; i < stars.length; i++) {
    ctx.beginPath();
    safeArc(ctx, w * stars[i][0], h * stars[i][1], 1.7, 0, Math.PI * 2);
    ctx.fill();
  }

  // Garden meadow
  const meadow = ctx.createLinearGradient(0, h * 0.58, 0, h);
  meadow.addColorStop(0, "#5E7B4F");
  meadow.addColorStop(1, "#3E5835");
  ctx.fillStyle = meadow;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.62);
  ctx.quadraticCurveTo(w * 0.5, h * 0.56, w, h * 0.62);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Warm stone bench
  drawRoundedRect(ctx, w * 0.12, h * 0.80, w * 0.34, 16, 5);
  ctx.fillStyle = "#D8C8B0";
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.stroke();

  drawGratitudeOliveTree(
    ctx,
    w * 0.67,
    h - 24,
    218,
    244,
    prayers,
    reducedMotion ? 0 : timeSec,
    treeRustleTimer
  );
  drawFireflies(ctx, w, h, timeSec, reducedMotion);
}
