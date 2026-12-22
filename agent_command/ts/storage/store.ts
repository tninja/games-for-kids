// Local IndexedDB + localStorage persistence for AgentOps Command saves and JSON export/import.
// Strictly client-side; zero dead-end "Original Book Reader" UI.

import type { HubMetrics, SaveState } from "../types";

const DB_NAME = "agent_command_db";
const DB_VERSION = 1;
const STORE_NAME = "saves";
const SAVE_KEY = "orbital_hub_v1";
const FALLBACK_LS_KEY = "agent_command_save_v1";

export const DEFAULT_HUB_METRICS: HubMetrics = {
  accuracy: 60,
  resilience: 60,
  latency: 64,
  cost: 62,
  security: 58,
  trust: 60,
};

export function createDefaultSave(): SaveState {
  return {
    version: 1,
    lang: "zh",
    viewMode: "3d",
    activeScenarioId: "S01",
    musicVolume: 0.34,
    sfxVolume: 0.65,
    muted: false,
    progress: {},
    hubMetrics: { ...DEFAULT_HUB_METRICS },
  };
}

export function serializeSaveJson(save: SaveState): string {
  return JSON.stringify(save, null, 2);
}

export function parseSaveJson(raw: string): SaveState {
  const parsed = JSON.parse(raw) as Partial<SaveState>;
  const def = createDefaultSave();
  return {
    version: 1,
    lang: parsed.lang === "en" ? "en" : "zh",
    viewMode: parsed.viewMode === "2d" ? "2d" : "3d",
    activeScenarioId: typeof parsed.activeScenarioId === "string" ? parsed.activeScenarioId : def.activeScenarioId,
    musicVolume: typeof parsed.musicVolume === "number" ? Math.max(0, Math.min(1, parsed.musicVolume)) : def.musicVolume,
    sfxVolume: typeof parsed.sfxVolume === "number" ? Math.max(0, Math.min(1, parsed.sfxVolume)) : def.sfxVolume,
    muted: Boolean(parsed.muted),
    progress: parsed.progress && typeof parsed.progress === "object" ? parsed.progress : {},
    hubMetrics: parsed.hubMetrics ? { ...def.hubMetrics, ...parsed.hubMetrics } : def.hubMetrics,
  };
}

function openDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === "undefined") {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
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
    const raw = localStorage.getItem(FALLBACK_LS_KEY);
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
      localStorage.setItem(FALLBACK_LS_KEY, json);
    } catch {
      // Ignore storage quota errors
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

export function totalHubDebt(save: SaveState): number {
  let sum = 0;
  for (const prog of Object.values(save.progress)) {
    sum += prog.debtAmount || 0;
  }
  return sum;
}
