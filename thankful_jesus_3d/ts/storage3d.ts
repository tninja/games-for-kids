import { createPrayerLeaf, getStickerPreset } from "../../thankful_jesus/ts/gratitude";
import {
  SCHEMA_VERSION,
  STORAGE_KEY as STORAGE_KEY_2D,
  createDefaultSavedProgress,
  extractSavedProgress,
  sanitizeLoadedProgress
} from "../../thankful_jesus/ts/storage";
import type { GameState, LeafColor, SavedProgress, StickerId } from "../../thankful_jesus/ts/types";

export const STORAGE_KEY_3D = "thankful_jesus_3d_v1_progress";

export interface StorageLike {
  getItem(k: string): string | null;
  setItem(k: string, v: string): void;
  removeItem?(k: string): void;
}

const LEAF_CYCLE: LeafColor[] = ["gold", "olive", "crimson", "sky"];

// Independent 3D storage with one-time read-only migration from 2D progress & garden decorations.
export function loadSavedProgress3D(storageOverride?: StorageLike): { progress: SavedProgress; migratedFrom2D: boolean } {
  const store = storageOverride || (typeof localStorage !== "undefined" ? localStorage : null);
  if (!store) return { progress: createDefaultSavedProgress(), migratedFrom2D: false };

  try {
    const raw3d = store.getItem(STORAGE_KEY_3D);
    if (raw3d) {
      return { progress: sanitizeLoadedProgress(JSON.parse(raw3d)), migratedFrom2D: false };
    }
  } catch {
    // Fall through to 2D migration check
  }

  try {
    const raw2d = store.getItem(STORAGE_KEY_2D);
    if (raw2d) {
      const imported = sanitizeLoadedProgress(JSON.parse(raw2d));
      return { progress: imported, migratedFrom2D: true };
    }
  } catch {
    // Ignore storage read errors
  }

  return { progress: createDefaultSavedProgress(), migratedFrom2D: false };
}

export function saveProgress3D(state: GameState, storageOverride?: StorageLike): boolean {
  const store = storageOverride || (typeof localStorage !== "undefined" ? localStorage : null);
  if (!store) return false;
  const clean = extractSavedProgress(state);
  try {
    store.setItem(STORAGE_KEY_3D, JSON.stringify({ ...clean, schemaVersion: SCHEMA_VERSION }));
    return true;
  } catch {
    return false;
  }
}

export function resetProgress3D(storageOverride?: StorageLike): SavedProgress {
  const store = storageOverride || (typeof localStorage !== "undefined" ? localStorage : null);
  if (store?.removeItem) {
    try { store.removeItem(STORAGE_KEY_3D); } catch { /* Ignore */ }
  }
  return createDefaultSavedProgress();
}

// Populate preset gratitude leaves onto the 3D Olive Tree from saved gardenDecorations
// (strictly non-personal preset captions, honoring the original child-privacy guarantee).
export function seedGardenLeavesFromDecorations(state: GameState): void {
  if (state.prayers.length > 0 || state.gardenDecorations.length === 0) return;
  for (let i = 0; i < state.gardenDecorations.length; i++) {
    const stickerId = state.gardenDecorations[i] as StickerId;
    const preset = getStickerPreset(stickerId);
    const caption = state.langMode === "zh" ? preset.caption.zh : preset.caption.en;
    const leaf = createPrayerLeaf(
      state.prayers.length,
      stickerId,
      LEAF_CYCLE[i % LEAF_CYCLE.length],
      caption,
      state.langMode === "zh" ? "感恩叶" : "Thankful Leaf",
      state.langMode
    );
    if (leaf) state.prayers.push(leaf);
  }
}
