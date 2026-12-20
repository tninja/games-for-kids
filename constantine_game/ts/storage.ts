import type { ActId, CameraPreset, LanguageMode, RelicId, SaveDataV1, UpgradeLevels } from "./types";

export const STORAGE_KEY = "constantine-fps-rpg-v1";

export function createDefaultSaveData(): SaveDataV1 {
  return {
    version: 1,
    currentAct: "act1",
    completedActs: [],
    unlockedRelics: ["sidearm"],
    banishUnlocked: false,
    essence: 0,
    upgrades: {
      firepower: 1,
      truesight: 1,
      soul_shield: 1,
      soul_anchor: 1
    },
    activeRelic: "sidearm",
    cameraPreset: "normal",
    language: "en",
    muted: false,
    reducedMotion: false
  };
}

function clampLevel(val: unknown): 1 | 2 | 3 {
  if (val === 2 || val === 3) return val;
  return 1;
}

function isCameraPreset(val: unknown): val is CameraPreset {
  return val === "close" || val === "normal" || val === "wide";
}

function isLanguageMode(val: unknown): val is LanguageMode {
  return val === "en" || val === "zh";
}

function isActId(val: unknown): val is ActId {
  return val === "act1" || val === "act2" || val === "act3" || val === "act4" || val === "act5";
}

function isRelicId(val: unknown): val is RelicId {
  return val === "sidearm" || val === "shotgun" || val === "holy_water" || val === "dragon_breath";
}

export function serializeSaveData(data: SaveDataV1): string {
  return JSON.stringify(data);
}

export function parseSaveData(raw: string | null | undefined): SaveDataV1 | null {
  if (!raw || typeof raw !== "string") return null;
  try {
    const parsed = JSON.parse(raw) as Partial<SaveDataV1>;
    if (!parsed || parsed.version !== 1) return null;
    const base = createDefaultSaveData();
    const completedActs = Array.isArray(parsed.completedActs)
      ? parsed.completedActs.filter(isActId)
      : [];
    const unlockedRaw = Array.isArray(parsed.unlockedRelics)
      ? parsed.unlockedRelics.filter(isRelicId)
      : ["sidearm" as RelicId];
    const unlockedRelics: RelicId[] = unlockedRaw.includes("sidearm")
      ? unlockedRaw
      : ["sidearm", ...unlockedRaw];
    const upgradesRaw = (parsed.upgrades || {}) as Partial<UpgradeLevels>;
    const upgrades: UpgradeLevels = {
      firepower: clampLevel(upgradesRaw.firepower),
      truesight: clampLevel(upgradesRaw.truesight),
      soul_shield: clampLevel(upgradesRaw.soul_shield),
      soul_anchor: clampLevel(upgradesRaw.soul_anchor)
    };
    const activeRelic =
      isRelicId(parsed.activeRelic) && unlockedRelics.includes(parsed.activeRelic)
        ? parsed.activeRelic
        : "sidearm";

    return {
      version: 1,
      currentAct: isActId(parsed.currentAct) ? parsed.currentAct : base.currentAct,
      completedActs,
      unlockedRelics,
      banishUnlocked: Boolean(parsed.banishUnlocked),
      essence:
        typeof parsed.essence === "number" && Number.isFinite(parsed.essence) && parsed.essence >= 0
          ? Math.floor(parsed.essence)
          : 0,
      upgrades,
      activeRelic,
      cameraPreset: isCameraPreset(parsed.cameraPreset) ? parsed.cameraPreset : "normal",
      language: isLanguageMode(parsed.language) ? parsed.language : "en",
      muted: Boolean(parsed.muted),
      reducedMotion: Boolean(parsed.reducedMotion)
    };
  } catch {
    return null;
  }
}

export function loadSaveData(): SaveDataV1 | null {
  try {
    if (typeof localStorage === "undefined") return null;
    return parseSaveData(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export function writeSaveData(data: SaveDataV1): boolean {
  try {
    if (typeof localStorage === "undefined") return false;
    localStorage.setItem(STORAGE_KEY, serializeSaveData(data));
    return true;
  } catch {
    return false;
  }
}
