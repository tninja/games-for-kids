import lessonsP1 from "../../docs/ddia_game/lessons_p1.json";
import lessonsP2 from "../../docs/ddia_game/lessons_p2.json";
import lessonsP3 from "../../docs/ddia_game/lessons_p3.json";

export interface MissionLesson {
  chapter: number;
  title: readonly [string, string];
  summary: readonly [string, string];
  points: readonly (readonly [string, string])[];
  takeaway: readonly [string, string];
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

export function isLessonRead(key: string): boolean {
  return readSet.has(key);
}

export function markLessonRead(key: string) {
  if (key) readSet.add(key);
}

export function resetReadLessons() {
  readSet.clear();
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

  const listItems = lesson.points.map((pt) => `<li>${esc(p(pt))}</li>`).join("");
  const body = `<p class="lesson-summary">${esc(p(lesson.summary))}</p>
    <ul class="lesson-points">${listItems}</ul>
    <p class="lesson-takeaway"><strong>${esc(p(ui.takeawayLabel))}:</strong> ${esc(p(lesson.takeaway))}</p>`;

  if (alreadyDone) {
    return {
      waitingForRead: false,
      html: `<details class="book-lesson lesson-folded">
        <summary>📖 ${esc(p(ui.foldedPrefix))} · ${esc(p(lesson.title))}</summary>
        <div class="lesson-body">${body}</div>
      </details>`,
    };
  }

  return {
    waitingForRead: true,
    html: `<section class="book-lesson ${highlightNext ? "next-focus" : ""}">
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
