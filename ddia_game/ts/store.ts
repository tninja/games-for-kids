import { restore, type World } from "./engine";

let db: IDBDatabase | undefined;

export function load(): Promise<World | undefined> {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open("ddia-voyages", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("world");
    open.onerror = open.onblocked = () => reject(new Error("Storage unavailable"));
    open.onsuccess = () => {
      db = open.result;
      const request = db.transaction("world").objectStore("world").get("current");
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        try {
          resolve(request.result ? restore(request.result) : undefined);
        } catch (error) {
          db?.close();
          db = undefined;
          reject(error);
        }
      };
    };
  });
}

export function save(world: World, failed: () => void) {
  if (!db) return failed();
  try {
    const tx = db.transaction("world", "readwrite");
    tx.onabort = failed;
    tx.objectStore("world").put(JSON.stringify(world), "current");
  } catch {
    failed();
  }
}
