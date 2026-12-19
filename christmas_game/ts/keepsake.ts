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

export interface StickerEntry {
  name: string;
  unlocked: boolean;
}

export interface CertificateSpec {
  width: number;
  height: number;
  title: string;
  awardedTo: string;
  summaryLine: string;
  stickers: StickerEntry[];
  unlockedCount: number;
  customNote: string;
}

export function collectAlbumStickers(snap: GameSnapshot): StickerEntry[] {
  const pairs: [string, boolean][] = [
    ["John & Luke", true],
    ["Saber (Plush)", true],
    ["Rudolph", snap.squadUnlocked.includes("rudolph")],
    ["Christmas Hippo", snap.squadUnlocked.includes("hippo")],
    ["Tom & Jerry", snap.squadUnlocked.includes("tom")],
    ["Charmander", snap.squadUnlocked.includes("charmander")],
    ["Jigglypuff", snap.squadUnlocked.includes("jigglypuff")],
    ["Mewtwo", snap.squadUnlocked.includes("mewtwo")],
    ["Santa Claus", snap.santaGateUnlocked],
    ["The Grinch (Redeemed)", snap.finaleUnlocked],
    ["Minecraft 6-Pack", snap.discoveredZones.includes("minecraft_park") || snap.minecraftHits > 0],
    ["Sonic, Tails, Knuckles & Amy", snap.discoveredZones.includes("seattle_sonic") || snap.sonicRingsCollected > 0],
    ["Foster City Lagoon & Bridge", snap.discoveredZones.includes("foster_city") || snap.fosterBridgeRung],
    ["Foster City Lagoon Sailor", snap.boatRidden],
    ["Foster City Canada Geese", snap.geeseHonked],
    ["Foster City Soccer Star", snap.soccerGoalsScored > 0],
    ["60s Soccer Match Finisher", snap.soccerBestMatchGoals > 0],
    ["Safeway Hot Cocoa Fan", snap.safewayCocoaBought],
    ["Home of Christ Cupertino", snap.discoveredZones.includes("church_cupertino") || snap.churchChimesRung],
    ["Christmas Eve Candlelight", snap.churchCandlesLit],
    ["Home of Christ Choir", snap.churchChoirSung],
    ["Church Foosball 3D", snap.foosballPlayed],
    ["Church Foosball Champion", snap.foosballWon],
    ["Wish Sky Lanterns", snap.lanternsReleased > 0],
    ["Sleigh Gift Dropper", snap.sleighBestGifts > 0],
    ["Rudolph's Carrot Buddy", snap.rudolphFedCarrots],
    ["Santa's Chief Elf", snap.toysWrapped > 0],
    ["Cartoon Catapult Prankster", snap.cheeseCatapultLaunched],
    ["Warm Milk & Cheese Fan", snap.cabinMilkSipped],
    ["Saber Fetch Bestie", snap.saberFetchesCompleted > 0],
    ["Giant Saber Rider", snap.saberRidden],
    ["Brothers Tandem Saber Ride", snap.saberTandemRidden],
    ["Saber Treat Chef", snap.saberTreatsFed > 0],
    ["Saber Trick Master", snap.saberTricksPerformed > 0],
    ["Saber Treasure Sniffer", snap.saberHuntsWon > 0],
    ["Jukebox Rhythm Star", snap.rhythmBestScore > 0],
    ["Christmas Eve Parade VIP", snap.paradesWatched > 0],
    ["John's After-School Puppy", snap.puppyUnlocked],
    ["Puppy & Saber Besties", snap.puppyUnlocked && snap.puppyWiggles > 0],
    ["John's Painting House (2026)", snap.discoveredZones.includes("john_painting_house") || snap.johnHouseOpened],
    ["Rooftop Snowball Scout (John)", snap.johnHouseRoofClimbed && snap.johnHouseSnowballsThrown > 0],
    ["Secret Bakery Chef (Luke)", snap.johnHouseBreadBaked > 0],
    ["Luke's Pink-Scarf Penguin", snap.penguinZooVisited || snap.penguinSlides > 0],
    ["Penguin Zoo Keeper (7 Penguins)", snap.penguinFishFed > 0 || snap.penguinTargetsHit > 0],
    ["Snow Fort Architect", snap.fortBlocksBuilt >= 3],
    [`World Tour Explorer (${snap.villageZonesTotal}/${snap.villageZonesTotal})`, snap.worldTourCompleted],
    ["Mt. Fuji & Japan Sanctuary", snap.discoveredZones.includes("ice_cavern")],
    ["Pikachu & Eevee", snap.pikachuEeveeMet],
    ["Master Snowman Builder", snap.snowmenBuilt >= snap.snowmenTotal],
    ["Gift Unwrapper (8/8)", snap.giftsOpened >= snap.giftsTotal],
    ["Snow Range Sharpshooter", snap.sharpshooterUnlocked],
    ["Polar Express Train Wave", snap.trainWaved],
    ["Starlight Ice Skater", snap.skatedOnRink],
    ["Candy Cane Slide Pro", snap.slidesRidden > 0],
    ["Gingerbread Hunter (5/5)", snap.rainbowTreeShow],
    ["2P Brothers Co-op Team", snap.coopPlayed]
  ];
  return pairs.map(([name, unlocked]) => ({ name, unlocked }));
}

export function buildCertificateSpec(
  snap: GameSnapshot,
  rawNote?: string,
  bilingualCheer = false
): CertificateSpec {
  const stickers = collectAlbumStickers(snap);
  const unlockedCount = stickers.filter((s) => s.unlocked).length;
  return {
    width: 1440,
    height: 1080,
    title: bilingualCheer
      ? "2026 CHRISTMAS ADVENTURE CERTIFICATE - SHENG DAN KUAI LE!"
      : "OFFICIAL 2026 CHRISTMAS ADVENTURE CERTIFICATE",
    awardedTo: "Proudly Awarded to JOHN & LUKE (and Saber!)",
    summaryLine:
      `Ornaments ${snap.ornamentsCollected.length}/4 | World Tour ${snap.villageZonesVisited}/${snap.villageZonesTotal}` +
      ` | Stickers ${unlockedCount}/${stickers.length}` +
      ` | Soccer Best ${snap.soccerBestMatchGoals} | Sky Lanterns ${snap.lanternsReleased}`,
    stickers,
    unlockedCount,
    customNote: sanitizeKeepsakeNote(rawNote)
  };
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
  if (snap.sleighBestGifts > 0) {
    highlights.push(`Sleigh Gifts ${snap.sleighBestGifts}`);
  }
  if (snap.rudolphFedCarrots) {
    highlights.push("Reindeer Ranch");
  }
  if (snap.toysWrapped > 0) {
    highlights.push(`Chief Elf (${snap.toysWrapped})`);
  }
  if (snap.cheeseCatapultLaunched || snap.cabinMilkSipped) {
    highlights.push("Cheese Windmill");
  }
  if (snap.saberFetchesCompleted > 0) {
    highlights.push(`Saber Fetch ${snap.saberFetchesCompleted}`);
  }
  if (snap.saberRidden) {
    highlights.push("Giant Saber Rider");
  }
  if (snap.saberTandemRidden) {
    highlights.push("Tandem Saber");
  }
  if (snap.saberTreatsFed > 0) {
    highlights.push("Saber Treats");
  }
  if (snap.saberTricksPerformed > 0) {
    highlights.push("Saber Tricks");
  }
  if (snap.saberHuntBestTime !== null) {
    highlights.push(`Sniff Hunt ${snap.saberHuntBestTime.toFixed(1)}s`);
  }
  if (snap.rhythmBestScore > 0) {
    highlights.push(`Bell Rhythm ${snap.rhythmBestScore}`);
  }
  if (snap.paradesWatched > 0) {
    highlights.push("Christmas Parade");
  }
  if (snap.puppyUnlocked) {
    highlights.push("John's Puppy");
  }
  if (snap.johnHouseOpened || snap.discoveredZones.includes("john_painting_house")) {
    highlights.push("John's House");
  }
  if (snap.johnHouseBreadBaked > 0) {
    highlights.push(`Baked Bread (${snap.johnHouseBreadBaked})`);
  }
  if (snap.johnHouseSnowballsThrown > 0) {
    highlights.push(`Roof Snowballs (${snap.johnHouseSnowballsThrown})`);
  }
  if (snap.penguinZooVisited || snap.penguinFishFed > 0 || snap.penguinSlides > 0) {
    highlights.push("Penguin Zoo (7)");
  }
  if (snap.penguinSlides > 0) {
    highlights.push(`Belly Slides (${snap.penguinSlides})`);
  }
  if (snap.fortBlocksBuilt >= 3) {
    highlights.push("Snow Fort");
  }
  if (snap.worldTourCompleted) {
    highlights.push(`World Tour ${snap.villageZonesTotal}/${snap.villageZonesTotal}`);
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
    squadLine: snap.puppyUnlocked
      ? `Holiday Squad: John, Luke, Saber, Puppy & ${squadNames}`
      : `Holiday Squad: John, Luke, Saber & ${squadNames}`,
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

  const [treeImg, saberImg, puppyImg, rudolphImg] = await Promise.all([
    loadImageSafe("img/christmas_tree.jpg"),
    loadImageSafe("img/saber_side.jpg"),
    loadImageSafe("img/puppy_belly.jpg"),
    loadImageSafe("img/rudolph_jingle.jpg")
  ]);

  // Centerpiece upright family Christmas tree framed in gold
  drawFramedPhoto(ctx, treeImg, 130, 260, 480, 640);
  // Companion photo stack on the right (Saber + John's After-School Puppy + Rudolph!)
  drawFramedPhoto(ctx, saberImg, 645, 260, 305, 210);
  drawFramedPhoto(ctx, puppyImg, 645, 495, 305, 200);
  drawFramedPhoto(ctx, rudolphImg, 645, 720, 305, 180);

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
  ctx.fillText("You brought the magic of Christmas back together!", 540, 1005, 820);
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

export async function renderCertificateCanvas(
  snap: GameSnapshot,
  customNote?: string,
  bilingualCheer = false
): Promise<HTMLCanvasElement | null> {
  if (typeof document === "undefined") return null;
  const spec = buildCertificateSpec(snap, customNote, bilingualCheer);
  const canvas = document.createElement("canvas");
  canvas.width = spec.width;
  canvas.height = spec.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Warm printable parchment-cream backdrop with royal navy & gold ornamental border
  const bg = ctx.createLinearGradient(0, 0, 0, spec.height);
  bg.addColorStop(0, "#fffdf5");
  bg.addColorStop(0.5, "#fef9e7");
  bg.addColorStop(1, "#fdf3d7");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, spec.width, spec.height);

  ctx.strokeStyle = "#162952";
  ctx.lineWidth = 22;
  ctx.strokeRect(24, 24, spec.width - 48, spec.height - 48);
  ctx.strokeStyle = "#d99a00";
  ctx.lineWidth = 8;
  ctx.strokeRect(46, 46, spec.width - 92, spec.height - 92);
  ctx.strokeStyle = "#b91c1c";
  ctx.lineWidth = 3;
  ctx.strokeRect(60, 60, spec.width - 120, spec.height - 120);

  // Corner festive holly medallions
  for (const [hx, hy] of [
    [76, 76],
    [spec.width - 76, 76],
    [76, spec.height - 76],
    [spec.width - 76, spec.height - 76]
  ]) {
    ctx.fillStyle = "#166534";
    ctx.beginPath();
    ctx.arc(hx, hy, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#dc2626";
    ctx.beginPath();
    ctx.arc(hx, hy, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  // Top Header Ribbon & Award Title
  ctx.fillStyle = "#162952";
  ctx.beginPath();
  ctx.roundRect(210, 84, 1020, 58, 29);
  ctx.fill();
  ctx.strokeStyle = "#ffd76a";
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = "#ffe585";
  ctx.font = "bold 26px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(spec.title, spec.width / 2, 113);

  ctx.fillStyle = "#9f1239";
  ctx.font = "bold 46px sans-serif";
  ctx.fillText(spec.awardedTo, spec.width / 2, 188);

  ctx.fillStyle = "#1e3a5f";
  ctx.font = "bold 22px sans-serif";
  ctx.fillText(spec.summaryLine, spec.width / 2, 236);

  // Framed Family Photos flanking the Official Seal
  const [treeImg, saberImg] = await Promise.all([
    loadImageSafe("img/christmas_tree.jpg"),
    loadImageSafe("img/saber_side.jpg")
  ]);
  drawFramedPhoto(ctx, treeImg, 96, 102, 104, 146);
  drawFramedPhoto(ctx, saberImg, spec.width - 216, 102, 120, 146);

  // Multi-column Sticker Showcase Grid (auto-fits all stickers cleanly above the wish banner!)
  const cols = 5;
  const rows = Math.max(1, Math.ceil(spec.stickers.length / cols));
  const startX = 90;
  const startY = 278;
  const cellW = 244;
  const gapX = 10;
  const gapY = 7;
  const cellH = Math.min(72, Math.floor((574 - (rows - 1) * gapY) / rows));

  for (let i = 0; i < spec.stickers.length; i += 1) {
    const st = spec.stickers[i];
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = startX + col * (cellW + gapX);
    const y = startY + row * (cellH + gapY);

    ctx.fillStyle = st.unlocked ? "#e8f8ef" : "#f1f5f9";
    ctx.strokeStyle = st.unlocked ? "#16a34a" : "#cbd5e1";
    ctx.lineWidth = st.unlocked ? 3 : 1.5;
    ctx.beginPath();
    ctx.roundRect(x, y, cellW, cellH, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = st.unlocked ? "#14532d" : "#94a3b8";
    ctx.font = st.unlocked ? "bold 16px sans-serif" : "15px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const prefix = st.unlocked ? "[*] " : "[ ] ";
    const label = (prefix + st.name).slice(0, 26);
    ctx.fillText(label, x + cellW / 2, y + cellH / 2);
  }

  // Custom Family Wish Banner
  const wishText =
    spec.customNote || "Merry Christmas 2026! May joy, kindness, and adventure shine all year long!";
  ctx.fillStyle = "#162952";
  ctx.beginPath();
  ctx.roundRect(120, 868, 1200, 56, 18);
  ctx.fill();
  ctx.fillStyle = "#ffe585";
  ctx.font = "italic bold 24px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`"${wishText}"`, spec.width / 2, 896);

  // Official Santa & Saber Signatures + Gold Seal
  ctx.strokeStyle = "#8a5b00";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(180, 972);
  ctx.lineTo(500, 972);
  ctx.moveTo(940, 972);
  ctx.lineTo(1260, 972);
  ctx.stroke();

  ctx.fillStyle = "#1e293b";
  ctx.font = "bold 20px sans-serif";
  ctx.fillText("Santa Claus & Rudolph", 340, 998);
  ctx.fillText("Saber (Chief Holiday Cat)", 1100, 998);

  // Golden Wax Seal in center bottom
  ctx.fillStyle = "#d92638";
  ctx.strokeStyle = "#ffd76a";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(spec.width / 2, 972, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#fff9e6";
  ctx.font = "bold 17px sans-serif";
  ctx.fillText("2026", spec.width / 2, 964);
  ctx.font = "bold 13px sans-serif";
  ctx.fillText("VERIFIED", spec.width / 2, 984);

  return canvas;
}

export async function exportCertificatePng(
  snap: GameSnapshot,
  customNote?: string,
  bilingualCheer = false
): Promise<boolean> {
  const canvas = await renderCertificateCanvas(snap, customNote, bilingualCheer);
  if (!canvas || typeof document === "undefined") return false;
  try {
    const dataUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = "christmas-2026-adventure-certificate-john-and-luke.png";
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch {
    return false;
  }
}
