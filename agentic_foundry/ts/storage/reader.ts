import { strFromU8, unzipSync } from "fflate";

export type BookSlot = 1 | 2;

export const MAX_BOOK_BYTES = 64 * 1024 * 1024; // 64 MB limit (supports Packt 39.6 MB EPUB)
const MAX_UNZIPPED_BYTES = 96 * 1024 * 1024;

const ALLOWED_TAGS = new Set([
  "p",
  "ul",
  "ol",
  "li",
  "dl",
  "dt",
  "dd",
  "em",
  "strong",
  "blockquote",
  "code",
  "pre",
  "sub",
  "sup",
  "br",
  "table",
  "tr",
  "td",
  "th",
  "caption",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "figure",
  "aside",
  "div",
  "span",
]);

const XHTML_FILE = /^OEBPS\/[\w.-]+\.xhtml$/;
const IMAGE_FILE = /^OEBPS\/Images\/[\w.-]+\.(?:png|jpe?g|webp|gif|svg)$/i;

export interface LocalBookHandle {
  slot: BookSlot;
  format: "epub" | "md";
  fileName: string;
  renderUnit: (xhtmlFile: string, headingTitle: string, container: HTMLElement) => () => void;
  renderImage: (imageFile: string, container: HTMLElement) => () => void;
}

export function parseLocalBook(slot: BookSlot, fileName: string, bytes: ArrayBuffer): LocalBookHandle {
  if (bytes.byteLength > MAX_BOOK_BYTES) {
    throw new Error("Book exceeds 64 MB local shelf limit");
  }
  const lower = fileName.toLowerCase();
  if (lower.endsWith(".md") || lower.endsWith(".markdown")) {
    const text = new TextDecoder("utf-8").decode(bytes);
    return createMarkdownReader(slot, fileName, text);
  }
  return createEpubReader(slot, fileName, bytes);
}

function createMarkdownReader(slot: BookSlot, fileName: string, markdown: string): LocalBookHandle {
  const lines = markdown.split("\n");
  return {
    slot,
    format: "md",
    fileName,
    renderUnit(_xhtmlFile: string, headingTitle: string, container: HTMLElement) {
      container.replaceChildren();
      const needle = headingTitle.toLowerCase();
      let startIdx = lines.findIndex((l) => l.startsWith("#") && l.toLowerCase().includes(needle));
      if (startIdx < 0) startIdx = 0;
      const slice = lines.slice(startIdx, Math.min(lines.length, startIdx + 140));
      const pre = document.createElement("pre");
      pre.className = "md-excerpt";
      pre.textContent = slice.join("\n");
      container.append(pre);
      return () => {};
    },
    renderImage(_imageFile: string, container: HTMLElement) {
      container.replaceChildren();
      const note = document.createElement("p");
      note.textContent = "Markdown edition contains text only. Mount the .epub file in this slot to view original embedded PNG figures.";
      container.append(note);
      return () => {};
    },
  };
}

function mimeFor(path: string): string {
  const lower = path.toLowerCase();
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
  if (lower.endsWith(".svg")) return "image/svg+xml";
  if (lower.endsWith(".webp")) return "image/webp";
  return "image/png";
}

function createEpubReader(slot: BookSlot, fileName: string, bytes: ArrayBuffer): LocalBookHandle {
  let totalUnzipped = 0;
  const archive = unzipSync(new Uint8Array(bytes), {
    filter(file) {
      if (!XHTML_FILE.test(file.name) && !IMAGE_FILE.test(file.name)) return false;
      totalUnzipped += file.originalSize;
      if (totalUnzipped > MAX_UNZIPPED_BYTES) {
        throw new Error("EPUB unzipped content exceeds 96 MB safety limit");
      }
      return true;
    },
  });

  const docs = new Map<string, Document>();
  const parser = new DOMParser();
  for (const path of Object.keys(archive)) {
    if (!XHTML_FILE.test(path)) continue;
    const shortName = path.slice("OEBPS/".length);
    const source = strFromU8(archive[path]);
    // Strip DOCTYPE entities safely before XML parse
    const cleaned = source.replace(/<!DOCTYPE[^>]*>/gi, "");
    const xml = parser.parseFromString(cleaned, "application/xml");
    docs.set(shortName, xml);
    delete archive[path];
  }

  return {
    slot,
    format: "epub",
    fileName,
    renderUnit(xhtmlFile: string, headingTitle: string, container: HTMLElement) {
      container.replaceChildren();
      const urls: string[] = [];
      const xml = docs.get(xhtmlFile);
      if (!xml) {
        const fallback = document.createElement("p");
        fallback.textContent = `Section file ${xhtmlFile} not found in mounted EPUB (${fileName}).`;
        container.append(fallback);
        return () => {};
      }

      function sanitizeCopy(node: Node, target: HTMLElement): void {
        if (node.nodeType === Node.TEXT_NODE) {
          target.append(node.textContent ?? "");
          return;
        }
        if (!(node instanceof Element)) return;
        const tag = node.localName.toLowerCase();
        if (tag === "img") {
          const rawSrc = node.getAttribute("src") ?? "";
          const norm = rawSrc.startsWith("OEBPS/") ? rawSrc : `OEBPS/${rawSrc.replace(/^\.\.\//, "")}`;
          if (IMAGE_FILE.test(norm) && archive[norm]) {
            const img = document.createElement("img");
            const blobUrl = URL.createObjectURL(new Blob([archive[norm].slice()], { type: mimeFor(norm) }));
            urls.push(blobUrl);
            img.src = blobUrl;
            img.alt = node.getAttribute("alt") ?? "";
            img.loading = "lazy";
            target.append(img);
          }
          return;
        }
        let nextTarget = target;
        if (ALLOWED_TAGS.has(tag)) {
          const el = document.createElement(tag);
          target.append(el);
          nextTarget = el;
        }
        for (const child of Array.from(node.childNodes)) {
          sanitizeCopy(child, nextTarget);
        }
      }

      const body = xml.querySelector("body") ?? xml.documentElement;
      sanitizeCopy(body, container);

      // Scroll to matching heading text inside dialog if present
      const needle = headingTitle.toLowerCase().slice(0, 32);
      const headings = Array.from(container.querySelectorAll("h1, h2, h3"));
      const hit = headings.find((h) => (h.textContent ?? "").toLowerCase().includes(needle));
      if (hit) {
        requestAnimationFrame(() => hit.scrollIntoView({ block: "start" }));
      }

      return () => {
        for (const u of urls) URL.revokeObjectURL(u);
      };
    },
    renderImage(imageFile: string, container: HTMLElement) {
      container.replaceChildren();
      const key = `OEBPS/Images/${imageFile}`;
      if (!archive[key]) {
        const msg = document.createElement("p");
        msg.textContent = `Figure ${imageFile} not found in mounted EPUB (${fileName}).`;
        container.append(msg);
        return () => {};
      }
      const url = URL.createObjectURL(new Blob([archive[key].slice()], { type: mimeFor(key) }));
      const img = document.createElement("img");
      img.src = url;
      img.alt = imageFile;
      container.append(img);
      return () => URL.revokeObjectURL(url);
    },
  };
}

const VAULT_DB = "agentic-foundry-book-vault";
const VAULT_STORE = "books";

export interface StoredBookRecord {
  fileName: string;
  bytes: ArrayBuffer;
}

export function vaultBookCache(slot: BookSlot, record?: StoredBookRecord | null): Promise<StoredBookRecord | undefined> {
  return new Promise((resolve, reject) => {
    const dbReq = indexedDB.open(VAULT_DB, 1);
    dbReq.onerror = () => reject(dbReq.error);
    dbReq.onupgradeneeded = () => {
      dbReq.result.createObjectStore(VAULT_STORE);
    };
    dbReq.onsuccess = () => {
      const db = dbReq.result;
      const key = `book_${slot}`;
      const tx = db.transaction(VAULT_STORE, record === undefined ? "readonly" : "readwrite");
      const store = tx.objectStore(VAULT_STORE);
      const op =
        record === undefined
          ? store.get(key)
          : record === null
            ? store.delete(key)
            : store.put(record, key);
      tx.oncomplete = () => {
        db.close();
        resolve(record === undefined ? (op.result as StoredBookRecord | undefined) : undefined);
      };
      tx.onabort = () => {
        db.close();
        reject(tx.error);
      };
    };
  });
}
