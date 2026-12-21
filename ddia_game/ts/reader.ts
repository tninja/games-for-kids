import { unzipSync, strFromU8 } from "fflate";
import catalog from "../../docs/ddia_game/catalog.json";

// Only the local bilingual edition with matching anchors can be linked reliably.
// Never mount book markup, styles, URLs or scripts in the game document.
const chapterFile = /^OEBPS\/ch(\d\d)(?:_split_\d{3})?\.xhtml$/;
const prefaceFile = /^OEBPS\/preface01\.xhtml$/;
const illustration = /^OEBPS\/Images\/[\w.-]+\.png$/;
const allowed = new Set(
  "p ul ol li dl dt dd em strong blockquote code pre sub sup br table tr td th caption h1 h2 h3 h5 h6 figure".split(
    " ",
  ),
);

export function openBook(bytes: ArrayBuffer) {
  if (bytes.byteLength > 24000000) throw new Error("Unexpected file size");
  let total = 0;
  const files = unzipSync(new Uint8Array(bytes), {
    filter(file) {
      if (!chapterFile.test(file.name) && !prefaceFile.test(file.name) && !illustration.test(file.name)) return false;
      total += file.originalSize;
      if (total > 40000000) throw new Error("Unexpected book size");
      return true;
    },
  });
  const sections = new Map<string, Element[]>();
  const parser = new DOMParser();
  for (const path of Object.keys(files).sort()) {
    const chapter = prefaceFile.test(path) ? "0" : chapterFile.exec(path)?.[1];
    if (!chapter) continue;
    const source = strFromU8(files[path]);
    if (/<!DOCTYPE/i.test(source)) throw new Error("Unexpected declaration");
    const xml = parser.parseFromString(source, "application/xml");
    for (const section of Array.from(xml.querySelectorAll("section, aside"))) {
      const id = section.firstElementChild?.id;
      if (!id) continue;
      const key = Number(chapter) + "/" + id;
      if (!sections.has(key)) sections.set(key, []);
      sections.get(key)!.push(section);
    }
    delete files[path];
  }
  if (catalog.entries.some(([chapter, , anchor]) => !sections.has(chapter + "/" + anchor)))
    throw new Error("Different edition");

  return (key: string, container: HTMLElement) => {
    const images: string[] = [];
    function copy(node: Node, parent: HTMLElement) {
      if (node.nodeType === Node.TEXT_NODE) {
        parent.append(node.textContent ?? "");
        return;
      }
      if (!(node instanceof Element)) return;
      const tag = node.localName;
      if (tag === "img") {
        const path = "OEBPS/" + node.getAttribute("src");
        if (illustration.test(path) && files[path]) {
          const image = document.createElement("img");
          image.src = URL.createObjectURL(new Blob([files[path].slice()], { type: "image/png" }));
          images.push(image.src);
          image.alt = node.getAttribute("alt") ?? "";
          image.loading = "lazy";
          parent.append(image);
        }
        return;
      }
      if (allowed.has(tag)) {
        const child = document.createElement(tag);
        if (node.getAttribute("lang") === "zh") child.lang = "zh";
        parent.append(child);
        parent = child;
      }
      for (const child of Array.from(node.childNodes)) copy(child, parent);
    }
    for (const part of sections.get(key) ?? []) copy(part, container);
    return () => images.forEach((url) => URL.revokeObjectURL(url));
  };
}

export function bookCache(data?: ArrayBuffer | null): Promise<ArrayBuffer | undefined> {
  return new Promise((resolve, reject) => {
    const db = indexedDB.open("ddia-local-reading", 1);
    db.onerror = () => reject(db.error);
    db.onupgradeneeded = () => db.result.createObjectStore("shelf");
    db.onsuccess = () => {
      const tx = db.result.transaction("shelf", data === undefined ? "readonly" : "readwrite");
      const store = tx.objectStore("shelf");
      const req =
        data === undefined
          ? store.get("edition")
          : data === null
            ? store.delete("edition")
            : store.put(data, "edition");
      tx.oncomplete = () => resolve(data === undefined ? req.result : undefined);
      tx.onabort = () => reject(tx.error);
      db.result.close();
    };
  });
}
