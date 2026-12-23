import refData from "../../docs/ddia_game/references.json";

export interface ConceptReference {
  key: string;
  label: string;
  url: string;
  isZhWiki: boolean;
}

interface RawConcept {
  label: readonly string[];
  en: string;
  zh?: string;
}

const concepts = refData.concepts as unknown as Record<string, RawConcept>;
const byMission = refData.byMission as unknown as Record<string, readonly string[]>;
const byTerm = refData.byTerm as unknown as Record<string, string>;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function resolveConcept(key: string, zh: boolean): ConceptReference | null {
  const raw = concepts[key];
  if (!raw) return null;
  const useZh = zh && Boolean(raw.zh);
  return {
    key,
    label: raw.label[zh ? 1 : 0],
    url: useZh ? (raw.zh as string) : raw.en,
    isZhWiki: useZh,
  };
}

export function referencesForMission(missionKey: string, zh: boolean): ConceptReference[] {
  const keys = byMission[missionKey] ?? [];
  const out: ConceptReference[] = [];
  for (const k of keys) {
    const item = resolveConcept(k, zh);
    if (item) out.push(item);
  }
  return out;
}

export function referenceForTerm(termEn: string, zh: boolean): ConceptReference | null {
  const key = byTerm[termEn];
  if (!key) return null;
  return resolveConcept(key, zh);
}

export function renderMissionReferencesHtml(missionKey: string, zh: boolean): string {
  const list = referencesForMission(missionKey, zh);
  if (!list.length) return "";
  const heading = (refData.ui.heading as readonly string[])[zh ? 1 : 0];
  const links = list
    .map(
      (item) =>
        `<a class="concept-ref-link" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.label)} ↗</a>`,
    )
    .join("");
  return `<div class="concept-refs"><span class="concept-refs-label">🔗 ${esc(heading)}:</span>${links}</div>`;
}

export function renderMissionReferencesMarkdown(missionKey: string, zh: boolean): string {
  const list = referencesForMission(missionKey, zh);
  if (!list.length) return "";
  const heading = (refData.ui.heading as readonly string[])[zh ? 1 : 0];
  const links = list.map((item) => `[${item.label}](${item.url})`).join(" · ");
  return `**${heading}:** ${links}`;
}

export function renderTermReferenceLinkHtml(termEn: string, zh: boolean): string {
  const item = referenceForTerm(termEn, zh);
  if (!item) return "";
  const tag = (refData.ui.wikiTag as readonly string[])[zh ? 1 : 0];
  return ` <a class="term-ref-link" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${esc(tag)} ↗</a>`;
}

export function renderDdiaRefsLinkHtml(zh: boolean): string {
  const label = (refData.ui.ddiaRefs as readonly string[])[zh ? 1 : 0];
  return `<a class="concept-ref-link ddia-refs-link" href="${esc(refData.ddiaRefsUrl)}" target="_blank" rel="noopener noreferrer">📚 ${esc(label)} ↗</a>`;
}

export const allReferenceConcepts = concepts;
export const missionReferenceKeys = byMission;
export const termReferenceKeys = byTerm;
