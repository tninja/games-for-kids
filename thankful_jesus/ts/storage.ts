import { GameState, SavedProgress, StageId, VerseId } from "./types";

export const STORAGE_KEY = "thankful_jesus_v2_progress";
export const SCHEMA_VERSION = 2;

export type { SavedProgress };

const VALID_STAGES: StageId[] = ["loaves_and_fish", "run_back_to_jesus", "david_harp", "verse_builder"];
const VALID_VERSES: VerseId[] = ["john_6_11", "luke_17_15_16", "psalm_100_4", "psalm_107_1", "thess_5_18"];
const VALID_SONGS = ["jesus_loves_me", "amazing_grace", "doxology", "what_a_friend"];
const VALID_DECORATIONS = ["jesus_love", "bible", "family", "church", "food", "healing", "creation", "joy"];

export function createDefaultSavedProgress(): SavedProgress {
  return {
    schemaVersion: SCHEMA_VERSION,
    unlockedStories: [],
    unlockedVerses: [],
    unlockedSongs: ["jesus_loves_me"],
    gardenDecorations: [],
    bestScores: {},
    preferences: {
      ageMode: "explorer",
      langMode: "dual",
      muted: false,
      autoRead: false,
      harpMusic: true,
      reducedMotion: false
    }
  };
}

function uniqueValid<T extends string>(arr: unknown, allowed: T[]): T[] {
  if (!Array.isArray(arr)) {
    return [];
  }
  const out: T[] = [];
  for (let i = 0; i < arr.length; i++) {
    const v = arr[i];
    if (typeof v === "string" && allowed.indexOf(v as T) >= 0 && out.indexOf(v as T) < 0) {
      out.push(v as T);
    }
  }
  return out;
}

export function sanitizeLoadedProgress(raw: unknown): SavedProgress {
  const def = createDefaultSavedProgress();
  if (!raw || typeof raw !== "object") {
    return def;
  }
  const obj = raw as Record<string, unknown>;
  if (obj.schemaVersion !== SCHEMA_VERSION) {
    return def;
  }
  const unlockedStories = uniqueValid(obj.unlockedStories, VALID_STAGES);
  const unlockedVerses = uniqueValid(obj.unlockedVerses, VALID_VERSES);
  const unlockedSongs = uniqueValid(obj.unlockedSongs, VALID_SONGS);
  if (unlockedSongs.indexOf("jesus_loves_me") < 0) {
    unlockedSongs.unshift("jesus_loves_me");
  }
  const gardenDecorations = uniqueValid(obj.gardenDecorations, VALID_DECORATIONS);

  const bestScores: Partial<Record<StageId, { stars: number; score: number }>> = {};
  if (obj.bestScores && typeof obj.bestScores === "object") {
    const bs = obj.bestScores as Record<string, unknown>;
    for (let i = 0; i < VALID_STAGES.length; i++) {
      const st = VALID_STAGES[i];
      const rec = bs[st];
      if (rec && typeof rec === "object") {
        const r = rec as Record<string, unknown>;
        const stars = typeof r.stars === "number" && Number.isFinite(r.stars) ? Math.max(1, Math.min(3, Math.round(r.stars))) : 1;
        const score = typeof r.score === "number" && Number.isFinite(r.score) ? Math.max(0, Math.round(r.score)) : 0;
        bestScores[st] = { stars, score };
      }
    }
  }

  const prefsObj = (obj.preferences && typeof obj.preferences === "object" ? obj.preferences : {}) as Record<string, unknown>;
  return {
    schemaVersion: SCHEMA_VERSION,
    unlockedStories,
    unlockedVerses,
    unlockedSongs,
    gardenDecorations,
    bestScores,
    preferences: {
      ageMode: prefsObj.ageMode === "adventurer" ? "adventurer" : "explorer",
      langMode: prefsObj.langMode === "en" || prefsObj.langMode === "zh" ? prefsObj.langMode : "dual",
      muted: Boolean(prefsObj.muted),
      autoRead: Boolean(prefsObj.autoRead),
      harpMusic: prefsObj.harpMusic === undefined ? true : Boolean(prefsObj.harpMusic),
      reducedMotion: Boolean(prefsObj.reducedMotion)
    }
  };
}

let inMemoryFallback: SavedProgress = createDefaultSavedProgress();

export function loadSavedProgress(storageOverride?: { getItem(k: string): string | null }): SavedProgress {
  const store = storageOverride || (typeof localStorage !== "undefined" ? localStorage : null);
  if (!store) {
    return inMemoryFallback;
  }
  let txt: string | null = null;
  try {
    txt = store.getItem(STORAGE_KEY);
  } catch {
    return inMemoryFallback;
  }
  if (!txt) {
    return createDefaultSavedProgress();
  }
  try {
    const parsed = JSON.parse(txt);
    const clean = sanitizeLoadedProgress(parsed);
    inMemoryFallback = clean;
    return clean;
  } catch {
    inMemoryFallback = createDefaultSavedProgress();
    return inMemoryFallback;
  }
}

export function extractSavedProgress(state: GameState): SavedProgress {
  // Strictly whitelist non-personal IDs, best skill scores, preset decorations, and preferences only.
  return sanitizeLoadedProgress({
    schemaVersion: SCHEMA_VERSION,
    unlockedStories: state.unlockedStories,
    unlockedVerses: state.savedVerses,
    unlockedSongs: state.unlockedSongs,
    gardenDecorations: state.gardenDecorations,
    bestScores: state.bestScores,
    preferences: {
      ageMode: state.ageMode,
      langMode: state.langMode,
      muted: state.muted,
      autoRead: state.autoRead,
      harpMusic: state.harpMusic,
      reducedMotion: state.reducedMotion
    }
  });
}

export function saveProgress(
  progress: SavedProgress,
  storageOverride?: { setItem(k: string, v: string): void }
): boolean {
  // Whitelist strictly non-personal data before serializing; never save names or prayer text.
  const clean = sanitizeLoadedProgress(progress);
  inMemoryFallback = clean;
  const store = storageOverride || (typeof localStorage !== "undefined" ? localStorage : null);
  if (!store) {
    return false;
  }
  try {
    store.setItem(STORAGE_KEY, JSON.stringify(clean));
    return true;
  } catch {
    return false;
  }
}

export function resetSavedProgress(storageOverride?: { removeItem(k: string): void }): SavedProgress {
  inMemoryFallback = createDefaultSavedProgress();
  const store = storageOverride || (typeof localStorage !== "undefined" ? localStorage : null);
  if (store) {
    try {
      store.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
  return inMemoryFallback;
}
