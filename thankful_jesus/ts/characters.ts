import {
  drawBarleyLoaf,
  drawChildFriend,
  drawGroundShadow,
  drawJesus,
  drawLittleSheep,
  drawRoundedRect,
  drawWhiteDove,
  safeArc,
  safeEllipse
} from "./artwork";
import { sharedAssetStore } from "./assets";
import { PALETTE } from "./constants";

export type JesusActorPose =
  | "idle"
  | "smile"
  | "welcome"
  | "receive"
  | "raise_bread"
  | "give_thanks"
  | "break_bread"
  | "share_bread"
  | "bless"
  | "listen";

export type DoveActorPose = "perch" | "land" | "glide" | "downstroke" | "guide";

function drawBitmapAnchored(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cx: number,
  baseY: number,
  targetH: number,
  flipX = false
): void {
  const natW = img.naturalWidth || img.width || 683;
  const natH = img.naturalHeight || img.height || 1024;
  const w = (natW / natH) * targetH;
  ctx.save();
  ctx.translate(cx, baseY);
  if (flipX) {
    ctx.scale(-1, 1);
  }
  ctx.drawImage(img, -w * 0.5, -targetH, w, targetH);
  ctx.restore();
}

export function drawJesusActor(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  heightPx: number,
  pose: JesusActorPose,
  timeSec: number,
  reducedMotion = false,
  flipX = false
): void {
  const t = reducedMotion ? 0 : timeSec;
  const breath = reducedMotion ? 1 : 1 + Math.sin(t * 1.9) * 0.012;
  const blinkPhase = t % 4.6;
  const isBlinking = !reducedMotion && blinkPhase > 4.42;

  const spriteId = isBlinking
    ? "jesus_blink"
    : pose === "smile" || pose === "welcome" || pose === "receive" || pose === "share_bread" || pose === "bless"
      ? "jesus_smile"
      : "jesus_idle";
  const img = sharedAssetStore.getReadyImage(spriteId) || sharedAssetStore.getReadyImage("jesus_idle");

  drawGroundShadow(ctx, cx, baseY + 2, heightPx * 0.24, heightPx * 0.045);

  if (img) {
    ctx.save();
    ctx.translate(cx, baseY);
    ctx.scale(1, breath);
    drawBitmapAnchored(ctx, img, 0, 0, heightPx, flipX);

    // Dedicated articulated overlays for bread-blessing / breaking / sharing poses
    if (pose === "raise_bread" || pose === "give_thanks" || pose === "break_bread" || pose === "share_bread") {
      const s = heightPx / 160;
      const breadY = pose === "give_thanks" ? -heightPx * 0.66 : -heightPx * 0.56;
      const breadX = flipX ? 12 * s : -12 * s;
      if (pose === "break_bread" || pose === "share_bread") {
        drawBarleyLoaf(ctx, breadX - 7 * s, breadY, 0.72 * s);
        drawBarleyLoaf(ctx, breadX + (pose === "share_bread" ? -18 * s : 7 * s), breadY + (pose === "share_bread" ? 3 * s : 0), 0.72 * s);
      } else {
        drawBarleyLoaf(ctx, breadX, breadY, 0.92 * s);
      }
    }
    ctx.restore();
    return;
  }

  const procPose = pose === "give_thanks" || pose === "raise_bread" ? "bless" : pose === "bless" ? "celebrate" : "welcome";
  drawJesus(ctx, cx, baseY, heightPx / 92, procPose, t);
  if (pose === "raise_bread" || pose === "give_thanks") {
    drawBarleyLoaf(ctx, cx, baseY - heightPx * 0.65, heightPx / 135);
  }
}

export function drawBoyActor(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  heightPx: number,
  pose: "idle" | "offer" | "smile",
  timeSec: number,
  reducedMotion = false,
  flipX = false
): void {
  const t = reducedMotion ? 0 : timeSec;
  const breath = reducedMotion ? 1 : 1 + Math.sin(t * 2.2 + 0.6) * 0.014;
  const img = sharedAssetStore.getReadyImage("boy_idle");
  drawGroundShadow(ctx, cx, baseY + 2, heightPx * 0.22, heightPx * 0.045);

  if (img) {
    ctx.save();
    ctx.translate(cx, baseY);
    ctx.scale(1, breath);
    drawBitmapAnchored(ctx, img, 0, 0, heightPx, flipX);
    if (pose === "offer") {
      // Articulated offering hand reach toward basket
      const dir = flipX ? -1 : 1;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.2;
      ctx.fillStyle = "#D79B70";
      ctx.beginPath();
      safeArc(ctx, dir * heightPx * 0.22, -heightPx * 0.44, Math.max(3, heightPx * 0.045), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  drawChildFriend(ctx, cx, baseY, heightPx / 62, "#5A95B8", pose === "smile", t);
}

export function drawDoveActor(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  sizePx: number,
  pose: DoveActorPose,
  timeSec: number,
  reducedMotion = false,
  flipX = false
): void {
  const t = reducedMotion ? 0 : timeSec;
  let activePose = pose;
  if (!reducedMotion && pose === "glide" && Math.sin(t * 7.5) > 0.25) {
    activePose = "downstroke";
  }
  const idMap: Record<DoveActorPose, string> = {
    perch: "dove_perch",
    land: "dove_land",
    glide: "dove_glide",
    downstroke: "dove_downstroke",
    guide: "dove_guide"
  };
  const img = sharedAssetStore.getReadyImage(idMap[activePose]) || sharedAssetStore.getReadyImage("dove_perch");
  const bob = reducedMotion ? 0 : Math.sin(t * 3.5) * 2.5;
  if (img) {
    ctx.save();
    ctx.translate(cx, cy + (pose === "perch" || pose === "guide" ? 0 : bob));
    if (flipX) {
      ctx.scale(-1, 1);
    }
    ctx.drawImage(img, -sizePx * 0.5, -sizePx * 0.5, sizePx, sizePx);
    ctx.restore();
    return;
  }
  drawWhiteDove(ctx, cx, cy + bob, sizePx / 34, t);
}

export function drawReceivingFamily(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  scale: number,
  variant: "a" | "b" | "c",
  served: boolean,
  timeSec: number,
  reducedMotion = false
): void {
  const t = reducedMotion ? 0 : timeSec;
  const s = Math.max(0.4, scale);
  const adultTunic = variant === "a" ? "#78965B" : variant === "b" ? "#5A95B8" : "#726495";
  const childTunic = variant === "a" ? "#E5A93B" : variant === "b" ? "#FFF6E5" : "#83C5D8";

  ctx.save();
  drawGroundShadow(ctx, cx, baseY + 3 * s, 32 * s, 6 * s);
  ctx.translate(cx, baseY);
  ctx.scale(s, s);

  // Seated adult figure
  ctx.fillStyle = adultTunic;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-24, -30);
  ctx.lineTo(-4, -30);
  ctx.lineTo(0, 0);
  ctx.lineTo(-28, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#E6B38B";
  ctx.beginPath();
  safeArc(ctx, -14, -40, 9.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Head covering for mother/elder
  if (variant !== "b") {
    ctx.fillStyle = variant === "a" ? "#9CB58A" : "#6D5B8A";
    ctx.beginPath();
    safeArc(ctx, -14, -41, 10.2, Math.PI * 0.85, Math.PI * 2.15);
    ctx.fill();
    ctx.stroke();
  }

  // Child beside adult
  const bounce = served && !reducedMotion ? Math.abs(Math.sin(t * 5)) * 2.5 : 0;
  ctx.fillStyle = childTunic;
  ctx.beginPath();
  ctx.moveTo(4, -22 - bounce);
  ctx.lineTo(22, -22 - bounce);
  ctx.lineTo(24, 0 - bounce);
  ctx.lineTo(2, 0 - bounce);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#EAB890";
  ctx.beginPath();
  safeArc(ctx, 13, -31 - bounce, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Smile & held bread portion when served
  if (served) {
    drawBarleyLoaf(ctx, 12, -13 - bounce, 0.55);
  } else {
    // Open welcoming hands
    ctx.fillStyle = "#EAB890";
    ctx.beginPath();
    safeArc(ctx, 2, -14, 2.8, 0, Math.PI * 2);
    safeArc(ctx, 24, -14, 2.8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawHillsideCrowdBand(
  ctx: CanvasRenderingContext2D,
  w: number,
  yBase: number
): void {
  const colors = ["#FFF6E5", "#78965B", "#BD674A", "#83C5D8", "#E5A93B"];
  ctx.save();
  for (let i = 0; i < 16; i++) {
    // Leave clean opening in center for Jesus and boy
    const norm = i < 8 ? 0.06 + i * 0.042 : 0.64 + (i - 8) * 0.044;
    const x = w * norm;
    const y = yBase + (i % 3) * 4;
    ctx.fillStyle = colors[i % colors.length];
    ctx.strokeStyle = "rgba(73, 51, 38, 0.45)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    safeEllipse(ctx, x, y - 5, 5.2, 6.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#D4A37E";
    ctx.beginPath();
    safeArc(ctx, x, y - 13, 3.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

export function drawSamaritanTraveler(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  scale: number,
  pose: "walk" | "turn" | "bow",
  timeSec: number,
  reducedMotion = false
): void {
  const t = reducedMotion ? 0 : timeSec;
  const s = Math.max(0.4, scale);
  const stepBob = pose === "walk" && !reducedMotion ? Math.abs(Math.sin(t * 7)) * 3 * s : 0;
  ctx.save();
  drawGroundShadow(ctx, cx, baseY + 3 * s, 20 * s, 5 * s);
  ctx.translate(cx, baseY - stepBob);
  ctx.scale(s, s);

  if (pose === "bow") {
    // Kneeling grateful posture facing left toward Jesus
    ctx.fillStyle = "#BD674A";
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    safeEllipse(ctx, 2, -16, 18, 12, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#5A7D95";
    ctx.beginPath();
    safeEllipse(ctx, 4, -20, 14, 7, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#D49B72";
    ctx.beginPath();
    safeArc(ctx, -14, -22, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#3B281E";
    ctx.beginPath();
    safeArc(ctx, -12, -25, 9, Math.PI * 0.85, Math.PI * 2.05);
    ctx.fill();
    ctx.restore();
    return;
  }

  // Standing / returning Samaritan traveler in clay tunic + blue-gray wrap
  const lean = pose === "turn" ? -0.06 : 0;
  ctx.rotate(lean);
  ctx.fillStyle = "#BD674A";
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2.1;
  drawRoundedRect(ctx, -13, -44, 26, 40, 7);
  ctx.fill();
  ctx.stroke();

  // Blue-gray travel wrap
  ctx.fillStyle = "#6B8BA4";
  ctx.beginPath();
  ctx.moveTo(-13, -42);
  ctx.lineTo(10, -42);
  ctx.lineTo(13, -18);
  ctx.lineTo(-4, -18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#D49B72";
  ctx.beginPath();
  safeArc(ctx, 0, -56, 10.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#3B281E";
  ctx.beginPath();
  safeArc(ctx, 0, -59, 10.5, Math.PI * 0.9, Math.PI * 2.1);
  ctx.fill();

  ctx.fillStyle = PALETTE.ink;
  ctx.beginPath();
  safeArc(ctx, -3.5, -56, 1.5, 0, Math.PI * 2);
  safeArc(ctx, 3.5, -56, 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawPastureEnsemble(
  ctx: CanvasRenderingContext2D,
  w: number,
  baseY: number,
  timeSec: number,
  reducedMotion: boolean
): void {
  const t = reducedMotion ? 0 : timeSec;
  drawChildFriend(ctx, w * 0.42, baseY, 1.0, "#E5A93B", true, t);
  drawLittleSheep(ctx, w * 0.72, baseY + 2, 1.05, t);
  drawLittleSheep(ctx, w * 0.86, baseY + 6, 0.85, t + 1.2);
}
