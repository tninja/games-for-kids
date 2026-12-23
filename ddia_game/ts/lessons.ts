import lessonsP1 from "../../docs/ddia_game/lessons_p1.json";
import lessonsP2 from "../../docs/ddia_game/lessons_p2.json";
import lessonsP3 from "../../docs/ddia_game/lessons_p3.json";
import { diagramUi, pointIndexForCheckpoint, renderMissionDiagramHtml } from "./diagrams";
import { renderMissionReferencesHtml } from "./references";

export interface MissionLesson {
  chapter: number;
  title: readonly [string, string];
  summary: readonly [string, string];
  points: readonly (readonly [string, string])[];
  takeaway: readonly [string, string];
}

export interface LessonReviewHint {
  lessonKey: string;
  pointIdx: number;
  cpId?: string;
}

export const chapterPrimers: Record<number, readonly [string, string]> = {
  ...(lessonsP1.chapters as unknown as Record<number, readonly [string, string]>),
  ...(lessonsP2.chapters as unknown as Record<number, readonly [string, string]>),
  ...(lessonsP3.chapters as unknown as Record<number, readonly [string, string]>),
};

export const missionLessons: Record<string, MissionLesson> = {
  ...(lessonsP1.missions as unknown as Record<string, MissionLesson>),
  ...(lessonsP2.missions as unknown as Record<string, MissionLesson>),
  ...(lessonsP3.missions as unknown as Record<string, MissionLesson>),
};

const readSet = new Set<string>();
let reviewHint: LessonReviewHint | null = null;
const cpLessonIndex = new Map<string, string>();

export function registerCheckpointLessons(groups: readonly (readonly string[])[]) {
  for (const ids of groups) {
    if (!ids.length) continue;
    const first = ids[0];
    if (!missionLessons[first]) continue;
    for (const id of ids) cpLessonIndex.set(id, first);
  }
}

export function lessonKeyForCheckpoint(cpId: string): string | null {
  if (missionLessons[cpId]) return cpId;
  return cpLessonIndex.get(cpId) ?? null;
}

export function renderInlineLessonCardHtml(cpId: string, zh: boolean, openByDefault = false): string {
  const key = lessonKeyForCheckpoint(cpId);
  if (!key) return "";
  const lesson = missionLessons[key];
  if (!lesson) return "";
  const ui = lessonsP1.ui;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const hitIdx = pointIndexForCheckpoint(cpId);
  const diagramHtml = renderMissionDiagramHtml(key, zh);
  const items = lesson.points
    .map((pt, idx) => {
      const hit = idx === hitIdx;
      const badge = hit ? ` <span class="point-hit-badge">← ${esc(p(diagramUi.matchedPointBadge))}</span>` : "";
      return `<li class="${hit ? "lesson-point-hit" : ""}">${esc(p(pt))}${badge}</li>`;
    })
    .join("");
  return `<details class="book-lesson review-lesson-ref"${openByDefault ? " open" : ""}>
    <summary>📖 ${esc(p(ui.foldedPrefix))} · ${esc(p(lesson.title))}</summary>
    <div class="lesson-body">
      <p class="lesson-summary">${esc(p(lesson.summary))}</p>
      ${diagramHtml}
      <ul class="lesson-points">${items}</ul>
      <p class="lesson-takeaway"><strong>${esc(p(ui.takeawayLabel))}:</strong> ${esc(p(lesson.takeaway))}</p>
      ${renderMissionReferencesHtml(key, zh)}
    </div>
  </details>`;
}

export function isLessonRead(key: string): boolean {
  return readSet.has(key);
}

export function markLessonRead(key: string) {
  if (key) readSet.add(key);
}

export function highlightLessonPoint(lessonKey: string, pointIdx: number, cpId?: string) {
  if (!missionLessons[lessonKey]) return;
  const maxIdx = Math.max(0, missionLessons[lessonKey].points.length - 1);
  const clamped = Math.min(maxIdx, Math.max(0, pointIdx));
  reviewHint = { lessonKey, pointIdx: clamped, cpId };
}

export function clearLessonPointHint(cpId?: string) {
  if (!cpId || !reviewHint?.cpId || reviewHint.cpId === cpId) {
    reviewHint = null;
  }
}

export function getLessonPointHint(): LessonReviewHint | null {
  return reviewHint;
}

export function resetReadLessons() {
  readSet.clear();
  reviewHint = null;
}

export function lessonsForChapter(chapter: number): (MissionLesson & { key: string })[] {
  return Object.entries(missionLessons)
    .filter(([, l]) => l.chapter === chapter)
    .map(([key, l]) => ({ key, ...l }));
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function renderMissionLessonHtml(
  firstCheckpointId: string,
  solvedCount: number,
  highlightNext: boolean,
  zh: boolean,
): { html: string; waitingForRead: boolean } {
  const lesson = missionLessons[firstCheckpointId];
  if (!lesson) return { html: "", waitingForRead: false };
  const ui = lessonsP1.ui;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const alreadyDone = solvedCount > 0 || isLessonRead(firstCheckpointId);
  const hitIdx = reviewHint?.lessonKey === firstCheckpointId ? reviewHint.pointIdx : -1;

  const listItems = lesson.points
    .map((pt, idx) => {
      const hit = idx === hitIdx;
      const badge = hit
        ? ` <span class="point-hit-badge">← ${esc(p(diagramUi.matchedPointBadge))}</span>`
        : "";
      return `<li data-point-idx="${idx}" class="${hit ? "lesson-point-hit" : ""}">${esc(p(pt))}${badge}</li>`;
    })
    .join("");
  const diagramHtml = renderMissionDiagramHtml(firstCheckpointId, zh);
  const body = `<p class="lesson-summary">${esc(p(lesson.summary))}</p>
    ${diagramHtml}
    <ul class="lesson-points">${listItems}</ul>
    <p class="lesson-takeaway"><strong>${esc(p(ui.takeawayLabel))}:</strong> ${esc(p(lesson.takeaway))}</p>
    ${renderMissionReferencesHtml(firstCheckpointId, zh)}`;

  const anchorId = `lesson-${esc(firstCheckpointId)}`;

  if (alreadyDone) {
    const forceOpen = hitIdx >= 0 ? " open" : "";
    return {
      waitingForRead: false,
      html: `<details id="${anchorId}" class="book-lesson lesson-folded ${hitIdx >= 0 ? "lesson-reviewing" : ""}"${forceOpen}>
        <summary>📖 ${esc(p(ui.foldedPrefix))} · ${esc(p(lesson.title))}</summary>
        <div class="lesson-body">${body}</div>
      </details>`,
    };
  }

  return {
    waitingForRead: true,
    html: `<section id="${anchorId}" class="book-lesson ${highlightNext ? "next-focus" : ""} ${hitIdx >= 0 ? "lesson-reviewing" : ""}">
      ${highlightNext ? `<span class="pointer-badge">${esc(p(ui.pointer))}</span>` : ""}
      <div class="lesson-head">
        <span class="lesson-badge">📖 ${esc(p(ui.badge))}</span>
      </div>
      <h3>${esc(p(lesson.title))}</h3>
      <div class="lesson-body">${body}</div>
      <div class="lesson-actions">
        <button data-action="lessonRead-${esc(firstCheckpointId)}" class="primary">${esc(p(ui.readyBtn))}</button>
      </div>
    </section>`,
  };
}

export function renderChapterPrimerHtml(chapter: number, zh: boolean): string {
  const overview = chapterPrimers[chapter];
  if (!overview) return "";
  const ui = lessonsP1.ui;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const list = lessonsForChapter(chapter);
  const items = list
    .map((l) => {
      const full = p(l.title);
      const parts = full.split(" · ");
      return `<li>${esc(parts.length > 1 ? parts.slice(1).join(" · ") : full)}</li>`;
    })
    .join("");
  const heading = p(ui.chapterPrimer).replace("{n}", String(list.length));
  return `<details class="chapter-primer" open>
    <summary>📖 ${esc(heading)}</summary>
    <p class="fine">${esc(p(overview))}</p>
    <ol class="primer-topics">${items}</ol>
  </details>`;
}
