import type { Save } from "./engine";
const db = new Promise<IDBDatabase>((resolve, reject) => {
  const request = indexedDB.open("sicp-academy", 1);
  request.onupgradeneeded = () => request.result.createObjectStore("academy");
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});
export async function load() {
  const conn = await db;
  return new Promise<Save | undefined>((resolve, reject) => {
    const req = conn.transaction("academy").objectStore("academy").get("save");
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
export async function save(data: Save) {
  const conn = await db;
  return new Promise<void>((resolve, reject) => {
    const tx = conn.transaction("academy", "readwrite");
    tx.oncomplete = () => resolve();
    tx.onabort = () => reject(tx.error);
    tx.objectStore("academy").put(data, "save");
  });
}
export function download(name: string, value: string) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([value], { type: "text/plain;charset=utf-8" }));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 5000);
}
