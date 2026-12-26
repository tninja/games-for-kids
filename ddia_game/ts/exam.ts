import { checkpointChoices, checkpointOption, checkpointFeedback } from "./checkpoints";
import ch1Data from "../../docs/ddia_game/ch1.json";
import reviewData from "../../docs/ddia_game/review.json";
import { allCheckpointAnswers, type World } from "./engine";
import { renderInlineLessonCardHtml } from "./lessons";
import { allReviewCards, type ReviewCard } from "./review";

export type ExamScope = "all" | "part1" | "part2" | "part3";

export interface ExamState {
  scope: ExamScope;
  questionIds: string[];
  answers: Record<string, number>;
  submitted: boolean;
  mistakesSynced: boolean;
  addedMistakes: number;
}

export interface ExamBreakdownRow {
  key: string;
  chapter?: number;
  correct: number;
  total: number;
  pct: number;
}

export interface ExamGrade {
  total: number;
  answered: number;
  correct: number;
  pct: number;
  passed: boolean;
  byPart: ExamBreakdownRow[];
  byChapter: ExamBreakdownRow[];
  missedIds: string[];
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const btn = (action: string, label: string, style = "", disabled = false) =>
  `<button data-action="${action}" class="${style}" ${disabled ? "disabled" : ""}>${label}</button>`;

function partOfChapter(ch: number): "part1" | "part2" | "part3" {
  if (ch <= 5) return "part1";
  if (ch <= 10) return "part2";
  return "part3";
}

function seededShuffle<T>(items: readonly T[], seed?: number): T[] {
  const arr = [...items];
  let state = seed === undefined ? (Math.random() * 0xffffffff) >>> 0 : seed >>> 0;
  const nextRand = () => {
    if (seed === undefined) return Math.random();
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateExamQuestionIds(scope: ExamScope, count = 20, seed?: number): string[] {
  if (scope === "all") {
    const p1 = seededShuffle(allReviewCards.filter((c) => c.chapter <= 5), seed).slice(0, 7);
    const p2 = seededShuffle(
      allReviewCards.filter((c) => c.chapter >= 6 && c.chapter <= 10),
      seed === undefined ? undefined : seed + 17,
    ).slice(0, 7);
    const p3 = seededShuffle(
      allReviewCards.filter((c) => c.chapter >= 11),
      seed === undefined ? undefined : seed + 31,
    ).slice(0, Math.max(0, count - 14));
    return seededShuffle([...p1, ...p2, ...p3], seed === undefined ? undefined : seed + 53).map((c) => c.id);
  }
  const pool = allReviewCards.filter((c) => partOfChapter(c.chapter) === scope);
  return seededShuffle(pool, seed).slice(0, Math.min(count, pool.length)).map((c) => c.id);
}

export function gradeExam(questionIds: readonly string[], answers: Record<string, number>): ExamGrade {
  const partMap = new Map<string, { correct: number; total: number }>();
  const chMap = new Map<number, { correct: number; total: number }>();
  let correct = 0;
  let answered = 0;
  const missedIds: string[] = [];

  for (const id of questionIds) {
    const card = allReviewCards.find((c) => c.id === id);
    if (!card) continue;
    const part = partOfChapter(card.chapter);
    const pRow = partMap.get(part) ?? { correct: 0, total: 0 };
    const cRow = chMap.get(card.chapter) ?? { correct: 0, total: 0 };
    pRow.total++;
    cRow.total++;
    const hasAns = id in answers;
    if (hasAns) answered++;
    const ok = hasAns && answers[id] === allCheckpointAnswers[id];
    if (ok) {
      correct++;
      pRow.correct++;
      cRow.correct++;
    } else {
      missedIds.push(id);
    }
    partMap.set(part, pRow);
    chMap.set(card.chapter, cRow);
  }

  const total = questionIds.length;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  const byPart: ExamBreakdownRow[] = (["part1", "part2", "part3"] as const)
    .filter((k) => partMap.has(k))
    .map((k) => {
      const v = partMap.get(k)!;
      return { key: k, correct: v.correct, total: v.total, pct: Math.round((v.correct / v.total) * 100) };
    });
  const byChapter: ExamBreakdownRow[] = [...chMap.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([ch, v]) => ({
      key: String(ch),
      chapter: ch,
      correct: v.correct,
      total: v.total,
      pct: Math.round((v.correct / v.total) * 100),
    }));

  return { total, answered, correct, pct, passed: pct >= 80, byPart, byChapter, missedIds };
}

export function addExamMistakesToNotebook(world: World, missedIds: readonly string[]): number {
  let added = 0;
  for (const id of missedIds) {
    if (id in allCheckpointAnswers && !world.missedCheckpoints.includes(id)) {
      world.missedCheckpoints.push(id);
      added++;
    }
  }
  return added;
}

let exam: ExamState = {
  scope: "all",
  questionIds: [],
  answers: {},
  submitted: false,
  mistakesSynced: false,
  addedMistakes: 0,
};

export function resetExamState() {
  exam = { scope: "all", questionIds: [], answers: {}, submitted: false, mistakesSynced: false, addedMistakes: 0 };
}

export function startMockExam(scope: ExamScope = exam.scope, seed?: number) {
  exam = {
    scope,
    questionIds: generateExamQuestionIds(scope, 20, seed),
    answers: {},
    submitted: false,
    mistakesSynced: false,
    addedMistakes: 0,
  };
}

export function setExamScope(scope: ExamScope) {
  startMockExam(scope);
}

export function answerExamQuestion(id: string, choice: number) {
  if (exam.submitted || !exam.questionIds.includes(id)) return;
  const card = allReviewCards.find((c) => c.id === id);
  if (!card || !checkpointChoices(card.cp).includes(choice)) return;
  exam.answers[id] = choice;
}

export function submitMockExam() {
  if (!exam.questionIds.length) return;
  exam.submitted = true;
}

export function syncExamMistakes(world: World): number {
  if (!exam.submitted) return 0;
  const g = gradeExam(exam.questionIds, exam.answers);
  const added = addExamMistakesToNotebook(world, g.missedIds);
  exam.mistakesSynced = true;
  exam.addedMistakes = added;
  return added;
}

export function renderExamHtml(
  _world: World,
  zh: boolean,
  readButton: (ch: number, key: string) => string,
): string {
  const r = reviewData;
  const c1 = ch1Data.common;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const chapterName = (ch: number) => (ch === 0 ? p(r.ch0) : p(r.chN).replace("{n}", String(ch)));

  if (!exam.questionIds.length) startMockExam(exam.scope);

  const scopeTabs = (["all", "part1", "part2", "part3"] as ExamScope[])
    .map((sc) => {
      const lbl = sc === "all" ? p(r.examScopeAll) : p(r[sc]);
      return btn("examScope-" + sc, esc(lbl), exam.scope === sc ? "active" : "");
    })
    .join("");

  const answeredCount = Object.keys(exam.answers).length;
  const totalCount = exam.questionIds.length;

  const header = `<div class="review-filters">
    <div class="review-row"><small class="fine">${esc(p(r.examScopeLabel))}</small><div class="wb-tabs">${scopeTabs}</div></div>
    <div class="review-actions">
      <span class="chip ${answeredCount === totalCount ? "done" : ""}">${esc(p(r.examAnswered).replace("{i}", String(answeredCount)).replace("{n}", String(totalCount)))}</span>
      ${btn("examNew", esc(p(r.examNew)), "")}
      ${!exam.submitted ? btn("examSubmit", esc(p(r.examSubmit)), "primary", answeredCount === 0) : ""}
    </div>
  </div>`;

  if (exam.submitted) {
    const g = gradeExam(exam.questionIds, exam.answers);
    const partRows = g.byPart
      .map(
        (row) => `<div class="part-bar-card">
          <div class="part-bar-head"><strong>${esc(p(r[row.key as "part1" | "part2" | "part3"]))}</strong><span>${row.correct}/${row.total} (${row.pct}%)</span></div>
          <div class="prog-track"><div class="prog-fill ${row.pct < 70 ? "warn-fill" : ""}" style="width:${row.pct}%"></div></div>
        </div>`,
      )
      .join("");

    const weakChapters = g.byChapter.filter((c) => c.correct < c.total);
    const weakHtml = weakChapters.length
      ? `<div class="exam-weak"><strong>${esc(p(r.examWeakTitle))}</strong><div class="topic-chips">${weakChapters
          .map(
            (c) =>
              `<span class="chip bad">${esc(chapterName(c.chapter!))} · ${c.correct}/${c.total} (${c.pct}%)</span>`,
          )
          .join("")}</div></div>`
      : `<p class="feedback">★ ${esc(p(r.examPerfect))}</p>`;

    const reviewItems = exam.questionIds
      .map((id, idx) => {
        const card = allReviewCards.find((c) => c.id === id) as ReviewCard;
        const picked = exam.answers[id];
        const right = allCheckpointAnswers[id];
        const ok = picked === right;
        const explain = checkpointFeedback(card.cp, right, zh);
        const rightOpt = checkpointOption(card.cp, right, zh);
        return `<div class="exam-item ${ok ? "is-ok" : "is-wrong"}">
          <div class="cp-head">
            <small class="tag">#${idx + 1} · ${esc(chapterName(card.chapter))}</small>
            <span class="chip ${ok ? "done" : "bad"}">${ok ? "✓ " + esc(p(c1.correctBadge)) : "✗ " + esc(p(c1.wrongBadge))}</span>
          </div>
          <p><strong>${esc(card.cp[zh ? 1 : 0])}</strong></p>
          <p class="fine">${esc(p(r.examRightAnswer))}: ${esc(rightOpt)}</p>
          <p class="fine">${esc(explain)}</p>
          ${renderInlineLessonCardHtml(id, zh, !ok)}
          <div class="review-item-btns">${readButton(card.chapter, card.anchor)} ${btn(card.labAction, esc(p(r.openLab)), "reference")}</div>
        </div>`;
      })
      .join("");

    const syncBlock = g.missedIds.length
      ? exam.mistakesSynced
        ? `<p class="feedback">${esc(p(r.examSynced).replace("{n}", String(exam.addedMistakes)))}</p>
           ${btn("examGoMissed", esc(p(r.practiceMissed)) + ` (${g.missedIds.length})`, "primary")}`
        : btn("examSyncMistakes", esc(p(r.examAddMissed).replace("{n}", String(g.missedIds.length))), "primary")
      : "";

    return `${header}
      <div class="review-card exam-summary">
        <h2>${g.passed ? "★ " : ""}${esc(p(r.examResultTitle))} · ${g.correct} / ${g.total} (${g.pct}%)</h2>
        <div class="part-bars">${partRows}</div>
        ${weakHtml}
        <div class="review-actions">
          ${syncBlock}
          ${btn("examNew", esc(p(r.examNew)), g.missedIds.length ? "" : "primary")}
        </div>
      </div>
      <div class="exam-list">${reviewItems}</div>`;
  }

  const questionsHtml = exam.questionIds
    .map((id, idx) => {
      const card = allReviewCards.find((c) => c.id === id) as ReviewCard;
      const picked = exam.answers[id];
      const optBtn = (choice: number) => {
        const lbl = checkpointOption(card.cp, choice, zh);
        return btn(
          `examAns-${id}-${choice}`,
          (picked === choice ? "● " : "") + esc(lbl),
          picked === choice ? "active" : "",
        );
      };
      return `<article class="exam-item">
        <div class="cp-head">
          <small class="tag">#${idx + 1} / ${totalCount} · ${esc(chapterName(card.chapter))}</small>
          ${picked !== undefined ? `<span class="chip done">✓</span>` : ""}
        </div>
        <p><strong>${esc(card.cp[zh ? 1 : 0])}</strong></p>
        <div class="cp-opts">${checkpointChoices(card.cp).map(optBtn).join("")}</div>
      </article>`;
    })
    .join("");

  return `${header}
    <div class="exam-list">${questionsHtml}</div>
    <div class="exam-footer">
      ${btn("examSubmit", esc(p(r.examSubmit)) + ` (${answeredCount}/${totalCount})`, "primary", answeredCount === 0)}
    </div>`;
}
