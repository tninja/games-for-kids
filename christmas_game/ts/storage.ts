import type { Act4Stage, HeroHatId, HeroTrailId, SaberCostumeId, SaveData } from "./types";

export const STORAGE_KEY = "christmas-fps-2026-v1";

const VALID_HATS: readonly HeroHatId[] = [
  "beanie",
  "santa",
  "pikachu_ears",
  "diamond_helmet",
  "penguin_scarf"
];
const VALID_TRAILS: readonly HeroTrailId[] = ["snow", "gold_stars", "rainbow", "sakura"];
const VALID_SABER_COSTUMES: readonly SaberCostumeId[] = [
  "collar",
  "santa_hat",
  "reindeer_antlers",
  "hero_cape"
];

const VALID_ACT4: readonly Act4Stage[] = [
  "locked",
  "align_gears",
  "pop_latches",
  "ready_takeoff",
  "complete"
];

export function serializeSaveData(data: SaveData): string {
  return JSON.stringify(data);
}

export function parseSaveData(raw: string | null): SaveData | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<SaveData> | null;
    if (!parsed || typeof parsed !== "object" || parsed.version !== 1) {
      return null;
    }
    const act4Stage: Act4Stage =
      typeof parsed.act4Stage === "string" && VALID_ACT4.includes(parsed.act4Stage as Act4Stage)
        ? (parsed.act4Stage as Act4Stage)
        : "locked";
    return {
      version: 1,
      activeHero: parsed.activeHero === "luke" ? "luke" : "john",
      discoveredZones: Array.isArray(parsed.discoveredZones) ? parsed.discoveredZones : ["plaza"],
      completedQuests: Array.isArray(parsed.completedQuests) ? parsed.completedQuests : [],
      ornamentsCollected: Array.isArray(parsed.ornamentsCollected) ? parsed.ornamentsCollected : [],
      squadUnlocked: Array.isArray(parsed.squadUnlocked) ? parsed.squadUnlocked : [],
      collectedSnowflakes: Array.isArray(parsed.collectedSnowflakes) ? parsed.collectedSnowflakes : [],
      foundLetters: Array.isArray(parsed.foundLetters) ? parsed.foundLetters : [],
      mcTrophyUnlocked: parsed.mcTrophyUnlocked === true,
      seattleBestLapTime:
        typeof parsed.seattleBestLapTime === "number" && Number.isFinite(parsed.seattleBestLapTime)
          ? parsed.seattleBestLapTime
          : null,
      snowmenBuilt: typeof parsed.snowmenBuilt === "number" ? parsed.snowmenBuilt : 0,
      springBounces: typeof parsed.springBounces === "number" ? parsed.springBounces : 0,
      coopPlayed: parsed.coopPlayed === true,
      pikachuEeveeMet: parsed.pikachuEeveeMet === true,
      openedGifts: Array.isArray(parsed.openedGifts) ? parsed.openedGifts : [],
      rangeHits: typeof parsed.rangeHits === "number" ? parsed.rangeHits : 0,
      sharpshooterUnlocked: parsed.sharpshooterUnlocked === true,
      trainWaved: parsed.trainWaved === true,
      skatedOnRink: parsed.skatedOnRink === true,
      foundGingerbread: Array.isArray(parsed.foundGingerbread) ? parsed.foundGingerbread : [],
      heroHat:
        typeof parsed.heroHat === "string" && VALID_HATS.includes(parsed.heroHat as HeroHatId)
          ? (parsed.heroHat as HeroHatId)
          : "beanie",
      slidesRidden: typeof parsed.slidesRidden === "number" ? parsed.slidesRidden : 0,
      fosterBridgeRung: parsed.fosterBridgeRung === true,
      boatRidden: parsed.boatRidden === true,
      geeseHonked: parsed.geeseHonked === true,
      soccerGoalsScored: typeof parsed.soccerGoalsScored === "number" ? parsed.soccerGoalsScored : 0,
      soccerBestMatchGoals:
        typeof parsed.soccerBestMatchGoals === "number" ? parsed.soccerBestMatchGoals : 0,
      safewayCocoaBought: parsed.safewayCocoaBought === true,
      foosballPlayed: parsed.foosballPlayed === true,
      foosballWon: parsed.foosballWon === true,
      churchChimesRung: parsed.churchChimesRung === true,
      churchCandlesLit: parsed.churchCandlesLit === true,
      churchChoirSung: parsed.churchChoirSung === true,
      lanternsReleased: typeof parsed.lanternsReleased === "number" ? parsed.lanternsReleased : 0,
      sleighBestGifts: typeof parsed.sleighBestGifts === "number" ? parsed.sleighBestGifts : 0,
      rudolphFedCarrots: parsed.rudolphFedCarrots === true,
      toysWrapped: typeof parsed.toysWrapped === "number" ? parsed.toysWrapped : 0,
      cheeseCatapultLaunched: parsed.cheeseCatapultLaunched === true,
      cabinMilkSipped: parsed.cabinMilkSipped === true,
      heroTrail:
        typeof parsed.heroTrail === "string" && VALID_TRAILS.includes(parsed.heroTrail as HeroTrailId)
          ? (parsed.heroTrail as HeroTrailId)
          : "snow",
      saberFetchesCompleted:
        typeof parsed.saberFetchesCompleted === "number" ? parsed.saberFetchesCompleted : 0,
      fortBlocksBuilt: typeof parsed.fortBlocksBuilt === "number" ? parsed.fortBlocksBuilt : 0,
      saberCostume:
        typeof parsed.saberCostume === "string" &&
        VALID_SABER_COSTUMES.includes(parsed.saberCostume as SaberCostumeId)
          ? (parsed.saberCostume as SaberCostumeId)
          : "collar",
      saberRidden: parsed.saberRidden === true,
      saberTandemRidden: parsed.saberTandemRidden === true,
      saberTreatsFed: typeof parsed.saberTreatsFed === "number" ? parsed.saberTreatsFed : 0,
      saberTricksPerformed:
        typeof parsed.saberTricksPerformed === "number" ? parsed.saberTricksPerformed : 0,
      saberHuntBestTime:
        typeof parsed.saberHuntBestTime === "number" && Number.isFinite(parsed.saberHuntBestTime)
          ? parsed.saberHuntBestTime
          : null,
      saberHuntsWon: typeof parsed.saberHuntsWon === "number" ? parsed.saberHuntsWon : 0,
      rhythmBestScore: typeof parsed.rhythmBestScore === "number" ? parsed.rhythmBestScore : 0,
      paradesWatched: typeof parsed.paradesWatched === "number" ? parsed.paradesWatched : 0,
      puppyUnlocked: parsed.puppyUnlocked === true,
      puppyWiggles: typeof parsed.puppyWiggles === "number" ? parsed.puppyWiggles : 0,
      johnHouseOpened: parsed.johnHouseOpened === true,
      johnHouseClockRung: parsed.johnHouseClockRung === true,
      johnHouseBakeryOpen: parsed.johnHouseBakeryOpen === true,
      johnHouseBreadBaked: typeof parsed.johnHouseBreadBaked === "number" ? parsed.johnHouseBreadBaked : 0,
      johnHouseMailboxChecked: parsed.johnHouseMailboxChecked === true,
      johnHouseTrashBounced: parsed.johnHouseTrashBounced === true,
      johnHouseRoofClimbed: parsed.johnHouseRoofClimbed === true,
      johnHouseSnowballsThrown:
        typeof parsed.johnHouseSnowballsThrown === "number" ? parsed.johnHouseSnowballsThrown : 0,
      penguinZooVisited: parsed.penguinZooVisited === true,
      penguinFishFed: typeof parsed.penguinFishFed === "number" ? parsed.penguinFishFed : 0,
      penguinSlides: typeof parsed.penguinSlides === "number" ? parsed.penguinSlides : 0,
      penguinTargetsHit: typeof parsed.penguinTargetsHit === "number" ? parsed.penguinTargetsHit : 0,
      worldTourCompleted: parsed.worldTourCompleted === true,
      santaGateUnlocked: parsed.santaGateUnlocked === true,
      act4Stage,
      finaleUnlocked: parsed.finaleUnlocked === true,
      soundMuted: parsed.soundMuted === true,
      speechEnabled: parsed.speechEnabled !== false
    };
  } catch {
    return null;
  }
}

export function loadSavedProgress(): SaveData | null {
  if (typeof localStorage === "undefined") return null;
  try {
    return parseSaveData(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export function saveProgress(data: SaveData): void {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, serializeSaveData(data));
  } catch {
    // Ignore private-browsing quota errors
  }
}

export function clearSavedProgress(): void {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
