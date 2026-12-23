import type { SaveState } from "./engine";

const DB_NAME = "sdf-conservatory";
const STORE_NAME = "progress";
const KEY = "save";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE_NAME)) {
        req.result.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

let dbPromise: Promise<IDBDatabase> | null = null;
function db(): Promise<IDBDatabase> {
  if (!dbPromise) dbPromise = openDb();
  return dbPromise;
}

export async function loadSave(): Promise<SaveState | undefined> {
  if (typeof indexedDB === "undefined") return undefined;
  const conn = await db();
  return new Promise((resolve, reject) => {
    const req = conn.transaction(STORE_NAME).objectStore(STORE_NAME).get(KEY);
    req.onsuccess = () => resolve(req.result as SaveState | undefined);
    req.onerror = () => reject(req.error);
  });
}

export async function persistSave(data: SaveState): Promise<void> {
  if (typeof indexedDB === "undefined") return;
  const conn = await db();
  return new Promise((resolve, reject) => {
    const tx = conn.transaction(STORE_NAME, "readwrite");
    tx.oncomplete = () => resolve();
    tx.onabort = () => reject(tx.error);
    tx.objectStore(STORE_NAME).put(data, KEY);
  });
}

export function downloadJson(filename: string, data: unknown): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 5000);
}
