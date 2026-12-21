import type {
  ActId,
  CrossbowBoltKind,
  DifficultyMode,
  EndingId,
  LocaleId,
  MouseSensId,
  MusicVolumeId,
  RelicFlags,
  SaveDataV1,
  TpsPreset,
  UpgradeLevels,
  ViewMode,
  WeaponId
} from "./types";

export const STORAGE_KEY = "van-helsing-3d-v1";

export function createDefaultSaveData(): SaveDataV1 {
  return {
    version: 1,
    currentAct: "act0_paris",
    completedActs: [],
    unlockedWeapons: ["revolvers"],
    activeWeapon: "revolvers",
    primarySlot: "revolvers",
    secondarySlot: "revolvers",
    werewolfUnlocked: false,
    lunarMedallionUnlocked: false,
    essence: 0,
    upgrades: {
      silver_firepower: 1,
      gadget_recharge: 1,
      coat_ward: 1,
      lunar_control: 1
    },
    viewMode: "tps",
    tpsPreset: "normal",
    mouseSens: "med",
    locale: "en",
    muted: false,
    musicMuted: false,
    musicVolume: "normal",
    voiceEnabled: true,
    reducedMotion: false,
    confessed: false,
    missionAccepted: false,
    dummyTested: false,
    difficulty: "hunter_standard",
    crossbowBolt: "steel",
    relics: {
      vaticanTornScroll: false,
      valeriousCrestShard: false,
      blessedRosarium: false
    },
    unlockedEndings: []
  };
}

function clampLevel(val: unknown): 1 | 2 | 3 {
  if (val === 2 || val === 3) return val;
  return 1;
}

function isViewMode(val: unknown): val is ViewMode {
  return val === "fpv" || val === "tps";
}

function isTpsPreset(val: unknown): val is TpsPreset {
  return val === "close" || val === "normal" || val === "wide";
}

function isMouseSensId(val: unknown): val is MouseSensId {
  return val === "low" || val === "med" || val === "high";
}

function isMusicVolumeId(val: unknown): val is MusicVolumeId {
  return val === "soft" || val === "normal" || val === "loud";
}

function isLocaleId(val: unknown): val is LocaleId {
  return val === "en" || val === "zh";
}

function isDifficultyMode(val: unknown): val is DifficultyMode {
  return val === "hunter_standard" || val === "story_assist";
}

function isCrossbowBoltKind(val: unknown): val is CrossbowBoltKind {
  return val === "steel" || val === "holy_water" || val === "greek_fire";
}

function isEndingId(val: unknown): val is EndingId {
  return val === "canon_bittersweet" || val === "sacred_redemption";
}

function isActId(val: unknown): val is ActId {
  return (
    val === "act0_paris" ||
    val === "vatican" ||
    val === "act1_village" ||
    val === "act2_windmill" ||
    val === "act3_carriage" ||
    val === "act3b_budapest" ||
    val === "act4_castle" ||
    val === "act5_spire"
  );
}

function isWeaponId(val: unknown): val is WeaponId {
  return (
    val === "revolvers" ||
    val === "tojo_blades" ||
    val === "gas_crossbow" ||
    val === "sunlight_bomb" ||
    val === "silver_stake"
  );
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
    const unlockedRaw = Array.isArray(parsed.unlockedWeapons)
      ? parsed.unlockedWeapons.filter(isWeaponId)
      : ["revolvers" as WeaponId];
    const unlockedWeapons: WeaponId[] = unlockedRaw.includes("revolvers")
      ? unlockedRaw
      : ["revolvers", ...unlockedRaw];

    const upgradesRaw = (parsed.upgrades || {}) as Partial<UpgradeLevels>;
    const upgrades: UpgradeLevels = {
      silver_firepower: clampLevel(upgradesRaw.silver_firepower),
      gadget_recharge: clampLevel(upgradesRaw.gadget_recharge),
      coat_ward: clampLevel(upgradesRaw.coat_ward),
      lunar_control: clampLevel(upgradesRaw.lunar_control)
    };

    const pickUnlocked = (candidate: unknown, fallback: WeaponId): WeaponId =>
      isWeaponId(candidate) && unlockedWeapons.includes(candidate) ? candidate : fallback;

    const primarySlot = pickUnlocked(parsed.primarySlot, "revolvers");
    const defaultSecondary = unlockedWeapons.find((w) => w !== primarySlot) || primarySlot;
    const secondarySlot = pickUnlocked(parsed.secondarySlot, defaultSecondary);
    const activeWeapon = pickUnlocked(parsed.activeWeapon, primarySlot);

    return {
      version: 1,
      currentAct: isActId(parsed.currentAct) ? parsed.currentAct : base.currentAct,
      completedActs,
      unlockedWeapons,
      activeWeapon,
      primarySlot,
      secondarySlot,
      werewolfUnlocked: Boolean(parsed.werewolfUnlocked),
      lunarMedallionUnlocked: Boolean(parsed.lunarMedallionUnlocked),
      essence:
        typeof parsed.essence === "number" && Number.isFinite(parsed.essence) && parsed.essence >= 0
          ? Math.floor(parsed.essence)
          : 0,
      upgrades,
      viewMode: isViewMode(parsed.viewMode) ? parsed.viewMode : "tps",
      tpsPreset: isTpsPreset(parsed.tpsPreset) ? parsed.tpsPreset : "normal",
      mouseSens: isMouseSensId(parsed.mouseSens) ? parsed.mouseSens : "med",
      locale: isLocaleId(parsed.locale) ? parsed.locale : "en",
      muted: Boolean(parsed.muted),
      musicMuted: Boolean(parsed.musicMuted),
      musicVolume: isMusicVolumeId(parsed.musicVolume) ? parsed.musicVolume : "normal",
      voiceEnabled: parsed.voiceEnabled === undefined ? true : Boolean(parsed.voiceEnabled),
      reducedMotion: Boolean(parsed.reducedMotion),
      confessed: Boolean(parsed.confessed),
      missionAccepted: Boolean(parsed.missionAccepted),
      dummyTested: Boolean(parsed.dummyTested),
      difficulty: isDifficultyMode(parsed.difficulty) ? parsed.difficulty : "hunter_standard",
      crossbowBolt: isCrossbowBoltKind(parsed.crossbowBolt) ? parsed.crossbowBolt : "steel",
      relics: {
        vaticanTornScroll: Boolean((parsed.relics as Partial<RelicFlags> | undefined)?.vaticanTornScroll),
        valeriousCrestShard: Boolean((parsed.relics as Partial<RelicFlags> | undefined)?.valeriousCrestShard),
        blessedRosarium: Boolean((parsed.relics as Partial<RelicFlags> | undefined)?.blessedRosarium)
      },
      unlockedEndings: Array.isArray(parsed.unlockedEndings)
        ? parsed.unlockedEndings.filter(isEndingId)
        : []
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
