// XSS-safe DOM helpers avoiding raw innerHTML assignments.
// Parses structured template markup via DOMParser, strips any dangerous tags or attributes,
// and mounts sanitized nodes via replaceChildren().

const FORBIDDEN_TAGS = new Set(["script", "iframe", "object", "embed", "link", "meta"]);

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function clearElement(el: Element): void {
  el.replaceChildren();
}

function sanitizeSubtree(root: Element): void {
  const stack: Element[] = [root];
  while (stack.length > 0) {
    const cur = stack.pop();
    if (!cur) {
      continue;
    }
    const children = Array.from(cur.children);
    for (const child of children) {
      const tag = child.tagName.toLowerCase();
      if (FORBIDDEN_TAGS.has(tag)) {
        child.remove();
        continue;
      }
      for (const attr of Array.from(child.attributes)) {
        const name = attr.name.toLowerCase();
        const val = attr.value.trim().toLowerCase();
        if (name.startsWith("on") || val.startsWith("javascript:")) {
          child.removeAttribute(attr.name);
        }
      }
      stack.push(child);
    }
  }
}

export function renderSanitizedHtml(target: HTMLElement, markup: string): void {
  const parser = new DOMParser();
  const doc = parser.parseFromString(`<div>${markup}</div>`, "text/html");
  const wrapper = doc.body.firstElementChild;
  if (!wrapper) {
    target.replaceChildren();
    return;
  }
  sanitizeSubtree(wrapper);
  const imported: Node[] = [];
  for (const child of Array.from(wrapper.childNodes)) {
    imported.push(document.importNode(child, true));
  }
  target.replaceChildren(...imported);
}
