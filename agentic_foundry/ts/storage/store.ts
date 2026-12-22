import { freshWorldState, restoreWorldState } from "../engine/simulator";
import type { FoundryWorldState } from "../types";

const DB_NAME = "agentic-foundry-state";
const STORE_NAME = "world";
const KEY = "active";
const LS_FALLBACK = "agentic_foundry_save_v1";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onerror = () => reject(req.error);
    req.onupgradeneeded = () => {
      req.result.createObjectStore(STORE_NAME);
    };
    req.onsuccess = () => resolve(req.result);
  });
}

export async function loadWorld(): Promise<FoundryWorldState> {
  try {
    const db = await openDb();
    const loaded = await new Promise<unknown>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).get(KEY);
      tx.oncomplete = () => {
        db.close();
        resolve(req.result);
      };
      tx.onabort = () => {
        db.close();
        reject(tx.error);
      };
    });
    if (loaded) return restoreWorldState(loaded);
  } catch {
    // Fall back to localStorage when IndexedDB is unavailable in private browsing
  }
  try {
    const raw = localStorage.getItem(LS_FALLBACK);
    if (raw) return restoreWorldState(JSON.parse(raw));
  } catch {
    // Ignore storage read failure
  }
  return freshWorldState();
}

export async function saveWorld(world: FoundryWorldState): Promise<boolean> {
  let saved = false;
  try {
    localStorage.setItem(LS_FALLBACK, JSON.stringify(world));
    saved = true;
  } catch {
    // Continue to IndexedDB attempt
  }
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put(world, KEY);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onabort = () => {
        db.close();
        reject(tx.error);
      };
    });
    saved = true;
  } catch {
    // Return whether localStorage succeeded
  }
  return saved;
}
