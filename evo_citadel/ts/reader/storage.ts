// IndexedDB persistence for EvoCitadel saves, JSON import/export,
// and an optional local private Markdown (.md) book companion vault.

import { createInitialSave } from "../engine";
import type { SaveData } from "../types";

const DB_NAME = "evo_citadel_v1";
const STORE_KV = "kv";
const SAVE_KEY = "save_data";
const BOOK_KEY = "local_book_md";
const MAX_BOOK_BYTES = 16 * 1024 * 1024; // 16 MB comfortably holds the 792 KB book Markdown

function openDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === "undefined") return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_KV)) {
          db.createObjectStore(STORE_KV);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function kvGet<T>(key: string): Promise<T | null> {
  const db = await openDb();
  if (!db) {
    try {
      const raw = localStorage.getItem(`${DB_NAME}:${key}`);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_KV, "readonly");
      const req = tx.objectStore(STORE_KV).get(key);
      req.onsuccess = () => resolve((req.result as T) ?? null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function kvSet<T>(key: string, value: T): Promise<void> {
  const db = await openDb();
  if (!db) {
    try {
      localStorage.setItem(`${DB_NAME}:${key}`, JSON.stringify(value));
    } catch {
      // Ignore quota errors in restricted storage environments
    }
    return;
  }
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_KV, "readwrite");
      tx.objectStore(STORE_KV).put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

async function kvDelete(key: string): Promise<void> {
  const db = await openDb();
  if (!db) {
    try {
      localStorage.removeItem(`${DB_NAME}:${key}`);
    } catch {
      // Ignore
    }
    return;
  }
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_KV, "readwrite");
      tx.objectStore(STORE_KV).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export async function loadSaveData(): Promise<SaveData> {
  const fallback = createInitialSave();
  const stored = await kvGet<Partial<SaveData>>(SAVE_KEY);
  if (!stored) return fallback;
  return {
    ...fallback,
    ...stored,
    persistentDimensions: {
      ...fallback.persistentDimensions,
      ...(stored.persistentDimensions || {}),
    },
    completedScenarios: Array.isArray(stored.completedScenarios)
      ? stored.completedScenarios
      : [],
    masteredScenarios: Array.isArray(stored.masteredScenarios)
      ? stored.masteredScenarios
      : [],
    inspectedFigures: Array.isArray(stored.inspectedFigures)
      ? stored.inspectedFigures
      : [],
    inspectedSections: Array.isArray(stored.inspectedSections)
      ? stored.inspectedSections
      : [],
    debtLedger: Array.isArray(stored.debtLedger) ? stored.debtLedger : [],
  };
}

export async function persistSaveData(save: SaveData): Promise<void> {
  await kvSet(SAVE_KEY, save);
}

export function serializeSaveJson(save: SaveData): string {
  return JSON.stringify(save, null, 2);
}

export function parseSaveJson(raw: string): SaveData | null {
  try {
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    if (!parsed || typeof parsed !== "object") return null;
    const base = createInitialSave();
    return {
      ...base,
      ...parsed,
      persistentDimensions: {
        ...base.persistentDimensions,
        ...(parsed.persistentDimensions || {}),
      },
      completedScenarios: Array.isArray(parsed.completedScenarios)
        ? parsed.completedScenarios
        : [],
      masteredScenarios: Array.isArray(parsed.masteredScenarios)
        ? parsed.masteredScenarios
        : [],
      inspectedFigures: Array.isArray(parsed.inspectedFigures)
        ? parsed.inspectedFigures
        : [],
      inspectedSections: Array.isArray(parsed.inspectedSections)
        ? parsed.inspectedSections
        : [],
      debtLedger: Array.isArray(parsed.debtLedger) ? parsed.debtLedger : [],
    };
  } catch {
    return null;
  }
}

export interface LocalBookRecord {
  filename: string;
  size: number;
  mountedAt: string;
  lines: string[];
}

export async function mountLocalBookMarkdown(file: File): Promise<LocalBookRecord> {
  if (file.size > MAX_BOOK_BYTES) {
    throw new Error("Book Markdown exceeds 16 MB safety limit.");
  }
  const text = await file.text();
  const record: LocalBookRecord = {
    filename: file.name,
    size: file.size,
    mountedAt: new Date().toISOString(),
    lines: text.split(/\r?\n/),
  };
  await kvSet(BOOK_KEY, record);
  return record;
}

export async function loadMountedBook(): Promise<LocalBookRecord | null> {
  return kvGet<LocalBookRecord>(BOOK_KEY);
}

export async function unmountLocalBook(): Promise<void> {
  await kvDelete(BOOK_KEY);
}

// Extracts a clean readable excerpt around a 1-based line number from the user's local .md file.
export function extractBookExcerpt(record: LocalBookRecord, startLine: number, maxLines = 48): string {
  const from = Math.max(0, startLine - 1);
  const slice = record.lines.slice(from, Math.min(record.lines.length, from + maxLines));
  return slice
    .join("\n")
    .replace(/\[([^\]]+)\]\{[^}]+\}/g, "$1")
    .replace(/\{#[^}]+\}/g, "")
    .replace(/^:{2,}.*$/gm, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
