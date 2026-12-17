import type { GameSnapshot } from "./types";
import { SQUAD_LABELS } from "./story";

export interface KeepsakeSpec {
  width: number;
  height: number;
  headline: string;
  subtitle: string;
  squadLine: string;
  highlightsLine: string;
  customNote: string;
}

export function sanitizeKeepsakeNote(raw?: string): string {
  if (!raw) return "";
  return raw.replace(/\s+/g, " ").trim().slice(0, 64);
}

export function buildKeepsakeSpec(
  snap: GameSnapshot,
  rawNote?: string,
  bilingualCheer = false
): KeepsakeSpec {
  const squadNames =
    snap.squadUnlocked.length > 0
      ? snap.squadUnlocked.map((m) => SQUAD_LABELS[m]).join(", ")
      : "Saber, Santa, Rudolph, Hippo, Tom & Jerry, Pokemon Trio";

  const highlights: string[] = [
    `Snowmen ${snap.snowmenBuilt}/${snap.snowmenTotal}`,
    `Gifts ${snap.giftsOpened}/${snap.giftsTotal}`,
    `Springs ${snap.springBounces}`
  ];
  if (snap.discoveredZones.includes("ice_cavern") || snap.pikachuEeveeMet) {
    highlights.push("Mt. Fuji Japan");
  }
  if (snap.discoveredZones.includes("foster_city") || snap.fosterBridgeRung) {
    highlights.push("Foster City CA");
  }
  if (snap.boatRidden) {
    highlights.push("Lagoon Sailor");
  }
  if (snap.soccerGoalsScored > 0) {
    highlights.push(`Soccer ${snap.soccerGoalsScored}`);
  }
  if (snap.safewayCocoaBought) {
    highlights.push("Safeway Cocoa");
  }
  if (snap.discoveredZones.includes("church_cupertino") || snap.churchChimesRung) {
    highlights.push("Home of Christ");
  }
  if (snap.foosballWon) {
    highlights.push("Foosball Champ");
  } else if (snap.foosballPlayed) {
    highlights.push("Foosball 3D");
  }
  if (snap.churchCandlesLit) {
    highlights.push("Silent Night");
  }
  if (snap.churchChoirSung) {
    highlights.push("Church Choir");
  }
  if (snap.lanternsReleased > 0) {
    highlights.push("Sky Lanterns");
  }
  if (snap.worldTourCompleted) {
    highlights.push("World Tour 9/9");
  }
  if (snap.coopPlayed) {
    highlights.push("2P Co-op Badge");
  }
  if (snap.sharpshooterUnlocked) {
    highlights.push("Sharpshooter");
  }
  if (snap.trainWaved) {
    highlights.push("Polar Express");
  }
  if (snap.skatedOnRink) {
    highlights.push("Ice Skater");
  }
  if (snap.slidesRidden > 0) {
    highlights.push("Ice Slide");
  }
  if (snap.rainbowTreeShow) {
    highlights.push("Rainbow Tree");
  }
  if (snap.mcTrophyUnlocked) {
    highlights.push("MC Trophy");
  }
  if (snap.goldenCrownUnlocked) {
    highlights.push("Golden Crown");
  }

  return {
    width: 1080,
    height: 1440,
    headline: bilingualCheer
      ? "Merry Christmas 2026 - Sheng Dan Kuai Le!"
      : "Merry Christmas 2026, John & Luke!",
    subtitle: `Christmas Saved! ${snap.ornamentsCollected.length}/4 Spirit Ornaments | ${snap.snowflakesCollected}/${snap.snowflakesTotal} Golden Snowflakes`,
    squadLine: `Holiday Squad: John, Luke, Saber & ${squadNames}`,
    highlightsLine: `2026 Highlights: ${highlights.join(" | ")}`,
    customNote: sanitizeKeepsakeNote(rawNote)
  };
}

function loadImageSafe(url: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    if (typeof Image === "undefined") {
      resolve(null);
      return;
    }
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

export async function renderKeepsakeCanvas(
  snap: GameSnapshot,
  customNote?: string,
  bilingualCheer = false
): Promise<HTMLCanvasElement | null> {
  if (typeof document === "undefined") return null;
  const spec = buildKeepsakeSpec(snap, customNote, bilingualCheer);
  const canvas = document.createElement("canvas");
  canvas.width = spec.width;
  canvas.height = spec.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Festive midnight-to-winter-blue postcard backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, spec.height);
  bg.addColorStop(0, "#0b1a3d");
  bg.addColorStop(0.55, "#193a72");
  bg.addColorStop(1, "#0d2248");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, spec.width, spec.height);

  // Decorative gold double border
  ctx.strokeStyle = "#ffd76a";
  ctx.lineWidth = 14;
  ctx.strokeRect(28, 28, spec.width - 56, spec.height - 56);
  ctx.strokeStyle = "rgba(255, 215, 106, 0.45)";
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 48, spec.width - 96, spec.height - 96);

  // Falling snowflakes & golden stars
  for (let i = 0; i < 80; i += 1) {
    const x = (i * 137 + 60) % (spec.width - 120) + 60;
    const y = (i * 193 + 70) % (spec.height - 140) + 70;
    ctx.fillStyle = i % 3 === 0 ? "rgba(255, 224, 118, 0.65)" : "rgba(255, 255, 255, 0.55)";
    ctx.beginPath();
    ctx.arc(x, y, i % 4 === 0 ? 5 : 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Header badge & title
  ctx.fillStyle = "#ffd76a";
  ctx.beginPath();
  ctx.roundRect(270, 82, 540, 56, 28);
  ctx.fill();
  ctx.fillStyle = "#162544";
  ctx.font = "bold 28px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("OPERATION SAVE CHRISTMAS 2026", 540, 110);

  ctx.fillStyle = "#fff9e6";
  ctx.font = "bold 50px sans-serif";
  ctx.fillText(spec.headline, 540, 198);

  const [treeImg, saberImg, rudolphImg, hippoImg] = await Promise.all([
    loadImageSafe("img/christmas_tree.jpg"),
    loadImageSafe("img/saber_side.jpg"),
    loadImageSafe("img/rudolph_jingle.jpg"),
    loadImageSafe("img/christmas_hippo.jpg")
  ]);

  // Centerpiece upright family Christmas tree framed in gold
  drawFramedPhoto(ctx, treeImg, 130, 260, 480, 640);
  // Companion photo stack on the right
  drawFramedPhoto(ctx, saberImg, 645, 260, 305, 230);
  drawFramedPhoto(ctx, rudolphImg, 645, 515, 305, 180);
  drawFramedPhoto(ctx, hippoImg, 645, 720, 305, 180);

  // Grinch Heart Redemption Banner
  ctx.fillStyle = "rgba(18, 42, 84, 0.9)";
  ctx.strokeStyle = "#ff6f91";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(100, 955, 880, 145, 26);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#ffe585";
  ctx.font = "bold 34px sans-serif";
  ctx.fillText("The Grinch's Heart Grew THREE Sizes!", 540, 1005);
  ctx.fillStyle = "#e6f2ff";
  ctx.font = "bold 26px sans-serif";
  ctx.fillText(spec.subtitle, 540, 1058);

  // Holiday Squad footer ribbon
  ctx.fillStyle = "#dceaff";
  ctx.font = "bold 24px sans-serif";
  ctx.fillText("Heroes: John (Star Scout) & Luke (Buddy Captain)", 540, 1165);
  ctx.fillStyle = "#ffd76a";
  ctx.font = "22px sans-serif";
  ctx.fillText(spec.squadLine.slice(0, 74), 540, 1210);
  if (spec.squadLine.length > 74) {
    ctx.fillText(spec.squadLine.slice(74), 540, 1242);
  }
  ctx.fillStyle = "#93e5ff";
  ctx.font = "bold 22px sans-serif";
  ctx.fillText(spec.highlightsLine, 540, 1278);

  // Custom family Christmas wish line if provided
  if (spec.customNote) {
    ctx.fillStyle = "#fff3a6";
    ctx.font = "italic bold 26px sans-serif";
    ctx.fillText(`"${spec.customNote}"`, 540, 1322);
  }

  ctx.fillStyle = "rgba(255, 249, 230, 0.8)";
  ctx.font = "italic 22px sans-serif";
  ctx.fillText("Snowflake Village 3D Adventure - Family Keepsake", 540, 1368);

  return canvas;
}

function drawFramedPhoto(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | null,
  x: number,
  y: number,
  w: number,
  h: number
): void {
  ctx.save();
  ctx.fillStyle = "#162952";
  ctx.strokeStyle = "#ffd76a";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 20);
  ctx.fill();
  ctx.stroke();

  if (img) {
    ctx.beginPath();
    ctx.roundRect(x + 4, y + 4, w - 8, h - 8, 16);
    ctx.clip();
    const scale = Math.max(w / img.width, h / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  }
  ctx.restore();
}

export async function exportKeepsakePng(
  snap: GameSnapshot,
  customNote?: string,
  bilingualCheer = false
): Promise<boolean> {
  const canvas = await renderKeepsakeCanvas(snap, customNote, bilingualCheer);
  if (!canvas || typeof document === "undefined") return false;
  try {
    const dataUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = "merry-christmas-2026-john-and-luke.png";
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch {
    return false;
  }
}

export function captureFramedPhotoPng(
  sourceCanvas: HTMLCanvasElement | null,
  zoneName: string,
  bilingualCheer = false
): boolean {
  if (!sourceCanvas || typeof document === "undefined") return false;
  const out = document.createElement("canvas");
  out.width = 1280;
  out.height = 720;
  const ctx = out.getContext("2d");
  if (!ctx) return false;

  // Festive midnight gold frame border around live 3D screenshot
  ctx.fillStyle = "#0b1a3d";
  ctx.fillRect(0, 0, out.width, out.height);

  try {
    ctx.drawImage(sourceCanvas, 26, 26, out.width - 52, out.height - 110);
  } catch {
    return false;
  }

  ctx.strokeStyle = "#ffd76a";
  ctx.lineWidth = 10;
  ctx.strokeRect(22, 22, out.width - 44, out.height - 44);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
  ctx.lineWidth = 3;
  ctx.strokeRect(32, 32, out.width - 64, out.height - 122);

  // Decorative holiday snowflakes in corners
  ctx.fillStyle = "#fff8dc";
  for (const [cx, cy] of [
    [54, 54],
    [out.width - 54, 54],
    [54, out.height - 110],
    [out.width - 54, out.height - 110]
  ]) {
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Bottom 2026 Holiday Photo Caption Ribbon
  ctx.fillStyle = "rgba(12, 26, 56, 0.94)";
  ctx.fillRect(28, out.height - 82, out.width - 56, 54);
  ctx.fillStyle = "#ffe478";
  ctx.font = "bold 28px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const captionPrefix = bilingualCheer
    ? "MERRY CHRISTMAS 2026 (SHENG DAN KUAI LE!)"
    : "MERRY CHRISTMAS 2026 - JOHN & LUKE";
  ctx.fillText(`${captionPrefix}  |  ${zoneName}`, out.width / 2, out.height - 55);

  try {
    const dataUrl = out.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = "christmas-2026-photo.png";
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch {
    return false;
  }
}
