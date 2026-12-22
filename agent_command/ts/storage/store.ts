// IndexedDB + localStorage persistence for AgentOps Diorama V2.

import type { SaveState } from "../types";

const DB_NAME = "agent_command_diorama_db";
const DB_VERSION = 1;
const STORE_NAME = "saves";
const SAVE_KEY = "diorama_v2";
const LS_KEY = "agent_command_diorama_v2";

export function createDefaultSave(): SaveState {
  return {
    version: 2,
    lang: "zh",
    viewMode: "3d",
    activeStageId: "M01",
    musicVolume: 0.3,
    sfxVolume: 0.65,
    muted: false,
    learnedStages: [],
    progress: {},
  };
}

export function serializeSaveJson(save: SaveState): string {
  return JSON.stringify(save, null, 2);
}

export function parseSaveJson(raw: string): SaveState {
  const parsed = JSON.parse(raw) as Partial<SaveState>;
  const def = createDefaultSave();
  return {
    version: 2,
    lang: parsed.lang === "en" ? "en" : "zh",
    viewMode: parsed.viewMode === "2d" ? "2d" : "3d",
    activeStageId: typeof parsed.activeStageId === "string" ? parsed.activeStageId : def.activeStageId,
    musicVolume: typeof parsed.musicVolume === "number" ? Math.max(0, Math.min(1, parsed.musicVolume)) : def.musicVolume,
    sfxVolume: typeof parsed.sfxVolume === "number" ? Math.max(0, Math.min(1, parsed.sfxVolume)) : def.sfxVolume,
    muted: Boolean(parsed.muted),
    learnedStages: Array.isArray(parsed.learnedStages)
      ? parsed.learnedStages.filter((x): x is string => typeof x === "string")
      : [],
    progress: parsed.progress && typeof parsed.progress === "object" ? parsed.progress : {},
  };
}

function openDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === "undefined") return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(STORE_NAME)) {
          req.result.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function loadSave(): Promise<SaveState> {
  const db = await openDb();
  if (db) {
    const found = await new Promise<string | null>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, "readonly");
        const req = tx.objectStore(STORE_NAME).get(SAVE_KEY);
        req.onsuccess = () => resolve(typeof req.result === "string" ? req.result : null);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    if (found) {
      try {
        return parseSaveJson(found);
      } catch {
        return createDefaultSave();
      }
    }
  }
  if (typeof localStorage !== "undefined") {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      try {
        return parseSaveJson(raw);
      } catch {
        return createDefaultSave();
      }
    }
  }
  return createDefaultSave();
}

export async function persistSave(save: SaveState): Promise<void> {
  const json = serializeSaveJson(save);
  if (typeof localStorage !== "undefined") {
    try {
      localStorage.setItem(LS_KEY, json);
    } catch {
      // Ignore quota errors
    }
  }
  const db = await openDb();
  if (db) {
    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).put(json, SAVE_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }
}
