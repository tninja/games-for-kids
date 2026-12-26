import { checkpointChoices, checkpointOption, checkpointFeedback } from "./checkpoints";
import ch1Data from "../../docs/ddia_game/ch1.json";
import ch2Data from "../../docs/ddia_game/ch2.json";
import ch3Data from "../../docs/ddia_game/ch3.json";
import ch4Data from "../../docs/ddia_game/ch4.json";
import ch5Data from "../../docs/ddia_game/ch5.json";
import ch6Data from "../../docs/ddia_game/ch6.json";
import ch7Data from "../../docs/ddia_game/ch7.json";
import ch8Data from "../../docs/ddia_game/ch8.json";
import ch9Data from "../../docs/ddia_game/ch9.json";
import ch10Data from "../../docs/ddia_game/ch10.json";
import ch11Data from "../../docs/ddia_game/ch11.json";
import ch12Data from "../../docs/ddia_game/ch12.json";
import ch13Data from "../../docs/ddia_game/ch13.json";
import ch14Data from "../../docs/ddia_game/ch14.json";
import reviewData from "../../docs/ddia_game/review.json";
import { ch6Checkpoints, missionCheckpoints, missions, prefaceCheckpoints } from "./ch1";
import { ch2MissionCheckpoints, ch2Missions } from "./ch2";
import { ch3MissionCheckpoints, ch3Missions } from "./ch3";
import { ch4MissionCheckpoints, ch4Missions } from "./ch4";
import { ch5MissionCheckpoints, ch5Missions } from "./ch5";
import { ch6MissionCheckpoints, ch6Missions } from "./ch6";
import { ch7MissionCheckpoints, ch7Missions } from "./ch7";
import { ch8MissionCheckpoints, ch8Missions } from "./ch8";
import { ch9MissionCheckpoints, ch9Missions } from "./ch9";
import { ch10MissionCheckpoints, ch10Missions } from "./ch10";
import { ch11MissionCheckpoints, ch11Missions } from "./ch11";
import { ch12MissionCheckpoints, ch12Missions } from "./ch12";
import { ch13MissionCheckpoints, ch13Missions } from "./ch13";
import { ch14MissionCheckpoints, ch14Missions } from "./ch14";
import { allCheckpointAnswers, recordReviewAnswer, type World } from "./engine";
import { registerCheckpointLessons, renderInlineLessonCardHtml } from "./lessons";

export type ReviewDeckMode = "missed" | "mastered" | "unseen" | "all";
export type ReviewDisplay = "quiz" | "list";
export type ReviewHubTab = "cards" | "exam" | "handbook" | "dashboard";

export interface ReviewCard {
  id: string;
  chapter: number; // 0 for Preface, 1..6 for Chapters 1..6
  labAction: string; // action to jump to exact workbench tab
  anchor: string; // EPUB anchor
  cp: readonly string[]; // EN/ZH prompt, option pairs, feedback pairs
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const btn = (action: string, label: string, style = "", disabled = false) =>
  `<button data-action="${action}" class="${style}" ${disabled ? "disabled" : ""}>${label}</button>`;

function buildAllReviewCards(): ReviewCard[] {
  const cards: ReviewCard[] = [];
  const c1 = ch1Data.checkpoints as Record<string, string[]>;
  const c2 = ch2Data.checkpoints as Record<string, string[]>;
  const c3 = ch3Data.checkpoints as Record<string, string[]>;
  const c4 = ch4Data.checkpoints as Record<string, string[]>;
  const c5 = ch5Data.checkpoints as Record<string, string[]>;
  const c6 = ch6Data.checkpoints as Record<string, string[]>;
  const c7 = ch7Data.checkpoints as Record<string, string[]>;
  const c8 = ch8Data.checkpoints as Record<string, string[]>;
  const c9 = ch9Data.checkpoints as Record<string, string[]>;
  const c10 = ch10Data.checkpoints as Record<string, string[]>;
  const c11 = ch11Data.checkpoints as Record<string, string[]>;
  const c12 = ch12Data.checkpoints as Record<string, string[]>;
  const c13 = ch13Data.checkpoints as Record<string, string[]>;
  const c14 = ch14Data.checkpoints as Record<string, string[]>;

  for (const id of prefaceCheckpoints) {
    cards.push({ id, chapter: 0, labAction: "reopenPreface", anchor: "preface", cp: c1[id] });
  }
  for (const m of missions) {
    for (const id of missionCheckpoints[m]) {
      cards.push({ id, chapter: 1, labAction: "ch1go-" + m, anchor: "sec_introduction_" + m, cp: c1[id] });
    }
  }
  for (const m of ch2Missions) {
    for (const id of ch2MissionCheckpoints[m]) {
      cards.push({ id, chapter: 2, labAction: "ch2go-" + m, anchor: "ch_nonfunctional", cp: c2[id] });
    }
  }
  for (const m of ch3Missions) {
    for (const id of ch3MissionCheckpoints[m]) {
      cards.push({ id, chapter: 3, labAction: "ch3go-" + m, anchor: "ch_datamodels", cp: c3[id] });
    }
  }
  for (const m of ch4Missions) {
    for (const id of ch4MissionCheckpoints[m]) {
      cards.push({ id, chapter: 4, labAction: "ch4go-" + m, anchor: "ch_storage", cp: c4[id] });
    }
  }
  for (const m of ch5Missions) {
    for (const id of ch5MissionCheckpoints[m]) {
      cards.push({ id, chapter: 5, labAction: "ch5go-" + m, anchor: "ch_encoding", cp: c5[id] });
    }
  }
  for (const id of ch6Checkpoints) {
    cards.push({ id, chapter: 6, labAction: "sandbox", anchor: "sec_replication_ryw", cp: c1[id] });
  }
  for (const m of ch6Missions) {
    for (const id of ch6MissionCheckpoints[m]) {
      cards.push({ id, chapter: 6, labAction: "ch6go-" + m, anchor: "ch_replication", cp: c6[id] });
    }
  }
  for (const m of ch7Missions) {
    for (const id of ch7MissionCheckpoints[m]) {
      cards.push({ id, chapter: 7, labAction: "ch7go-" + m, anchor: "ch_sharding", cp: c7[id] });
    }
  }
  for (const m of ch8Missions) {
    for (const id of ch8MissionCheckpoints[m]) {
      cards.push({ id, chapter: 8, labAction: "ch8go-" + m, anchor: "ch_transactions", cp: c8[id] });
    }
  }
  for (const m of ch9Missions) {
    for (const id of ch9MissionCheckpoints[m]) {
      cards.push({ id, chapter: 9, labAction: "ch9go-" + m, anchor: "ch_distributed", cp: c9[id] });
    }
  }
  for (const m of ch10Missions) {
    for (const id of ch10MissionCheckpoints[m]) {
      cards.push({ id, chapter: 10, labAction: "ch10go-" + m, anchor: "ch_consistency", cp: c10[id] });
    }
  }
  for (const m of ch11Missions) {
    for (const id of ch11MissionCheckpoints[m]) {
      cards.push({ id, chapter: 11, labAction: "ch11go-" + m, anchor: "ch_batch", cp: c11[id] });
    }
  }
  for (const m of ch12Missions) {
    for (const id of ch12MissionCheckpoints[m]) {
      cards.push({ id, chapter: 12, labAction: "ch12go-" + m, anchor: "ch_stream", cp: c12[id] });
    }
  }
  for (const m of ch13Missions) {
    for (const id of ch13MissionCheckpoints[m]) {
      cards.push({ id, chapter: 13, labAction: "ch13go-" + m, anchor: "ch_philosophy", cp: c13[id] });
    }
  }
  for (const m of ch14Missions) {
    for (const id of ch14MissionCheckpoints[m]) {
      cards.push({ id, chapter: 14, labAction: "ch14go-" + m, anchor: "ch_ethics", cp: c14[id] });
    }
  }
  return cards;
}

export const allReviewCards: readonly ReviewCard[] = buildAllReviewCards();

registerCheckpointLessons([
  ...missions.map((m) => missionCheckpoints[m]),
  ...ch2Missions.map((m) => ch2MissionCheckpoints[m]),
  ...ch3Missions.map((m) => ch3MissionCheckpoints[m]),
  ...ch4Missions.map((m) => ch4MissionCheckpoints[m]),
  ...ch5Missions.map((m) => ch5MissionCheckpoints[m]),
  ch6Checkpoints,
  ...ch6Missions.map((m) => ch6MissionCheckpoints[m]),
  ...ch7Missions.map((m) => ch7MissionCheckpoints[m]),
  ...ch8Missions.map((m) => ch8MissionCheckpoints[m]),
  ...ch9Missions.map((m) => ch9MissionCheckpoints[m]),
  ...ch10Missions.map((m) => ch10MissionCheckpoints[m]),
  ...ch11Missions.map((m) => ch11MissionCheckpoints[m]),
  ...ch12Missions.map((m) => ch12MissionCheckpoints[m]),
  ...ch13Missions.map((m) => ch13MissionCheckpoints[m]),
  ...ch14Missions.map((m) => ch14MissionCheckpoints[m]),
]);

let hubTab: ReviewHubTab = "cards";
let deckMode: ReviewDeckMode = "all";
let chapterFilter: number = -1; // -1 = all, 0..14 = specific chapter
let displayMode: ReviewDisplay = "quiz";
let queueIds: string[] = [];
let cursor = 0;
let sessionAnswers: Record<string, { choice: number; ok: boolean; wasMissed: boolean }> = {};
let roundFinished = false;

export function getReviewHubTab(): ReviewHubTab {
  return hubTab;
}

export function setReviewHubTab(tab: ReviewHubTab) {
  hubTab = tab;
}

export function getActiveQuizCardId(): string | null {
  if (hubTab !== "cards" || displayMode !== "quiz" || roundFinished || !queueIds.length) return null;
  return queueIds[Math.min(cursor, queueIds.length - 1)] ?? null;
}

export function resetReviewState(world: World) {
  hubTab = "cards";
  deckMode = world.missedCheckpoints.length > 0 ? "missed" : "all";
  chapterFilter = -1;
  displayMode = "quiz";
  rebuildDeck(world, false);
}

export function filterReviewCards(world: World, mode = deckMode, ch = chapterFilter): ReviewCard[] {
  return allReviewCards.filter((card) => {
    if (ch >= 0 && card.chapter !== ch) return false;
    const isMissed = world.missedCheckpoints.includes(card.id);
    const isSolved = world.ch1Checkpoints.includes(card.id);
    if (mode === "missed") return isMissed;
    if (mode === "mastered") return isSolved;
    if (mode === "unseen") return !isSolved && !isMissed;
    return true;
  });
}

export function rebuildDeck(world: World, shuffle = false) {
  const list = filterReviewCards(world).map((c) => c.id);
  if (shuffle) {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
  }
  queueIds = list;
  cursor = 0;
  sessionAnswers = {};
  roundFinished = false;
}

export function setReviewMode(mode: ReviewDeckMode, world: World) {
  deckMode = mode;
  rebuildDeck(world, false);
}

export function setReviewChapter(ch: number, world: World) {
  chapterFilter = ch;
  rebuildDeck(world, false);
}

export function setReviewDisplay(disp: ReviewDisplay) {
  displayMode = disp;
}

export function jumpToReviewCard(id: string) {
  const idx = queueIds.indexOf(id);
  if (idx >= 0) {
    cursor = idx;
    roundFinished = false;
    displayMode = "quiz";
  }
}

export function answerReviewCard(world: World, id: string, choice: number) {
  const card = allReviewCards.find((c) => c.id === id);
  if (!card || !checkpointChoices(card.cp).includes(choice)) return false;
  const wasMissed = world.missedCheckpoints.includes(id);
  const ok = recordReviewAnswer(world, id, choice);
  sessionAnswers[id] = { choice, ok, wasMissed };
  return ok;
}

export function stepReviewCard(delta: number) {
  if (!queueIds.length) return;
  const next = cursor + delta;
  if (next >= queueIds.length) {
    roundFinished = true;
  } else if (next >= 0) {
    cursor = next;
    roundFinished = false;
  }
}

export function renderReviewHtml(world: World, zh: boolean, readButton: (ch: number, key: string) => string) {
  const r = reviewData;
  const c1 = ch1Data.common;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const chapterName = (ch: number) => (ch === 0 ? p(r.ch0) : p(r.chN).replace("{n}", String(ch)));

  // Keep queue initialized if empty on first visit
  if (!queueIds.length && Object.keys(sessionAnswers).length === 0) {
    const initialList = filterReviewCards(world).map((c) => c.id);
    if (initialList.length) queueIds = initialList;
  }

  const totalCount = allReviewCards.length;
  const masteredCount = allReviewCards.filter((c) => world.ch1Checkpoints.includes(c.id)).length;
  const missedCount = world.missedCheckpoints.length;
  const answeredEntries = Object.values(sessionAnswers);
  const rightSession = answeredEntries.filter((x) => x.ok).length;
  const sessionText = answeredEntries.length ? `${rightSession}/${answeredEntries.length}` : "—";

  const modeCounts: Record<ReviewDeckMode, number> = {
    missed: filterReviewCards(world, "missed", chapterFilter).length,
    mastered: filterReviewCards(world, "mastered", chapterFilter).length,
    unseen: filterReviewCards(world, "unseen", chapterFilter).length,
    all: filterReviewCards(world, "all", chapterFilter).length,
  };

  const modeButtons = (["missed", "all", "mastered", "unseen"] as ReviewDeckMode[])
    .map((m) => {
      const labelKey =
        m === "missed" ? "modeMissed" : m === "mastered" ? "modeMastered" : m === "unseen" ? "modeUnseen" : "modeAll";
      return btn(
        "revMode-" + m,
        `${esc(p(r[labelKey]))} (${modeCounts[m]})`,
        deckMode === m ? "active" : "",
      );
    })
    .join("");

  const chapterButtons = [-1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
    .map((ch) =>
      btn("revCh-" + ch, esc(ch === -1 ? p(r.chAll) : chapterName(ch)), chapterFilter === ch ? "active" : ""),
    )
    .join("");

  const toolbar = `<div class="review-filters">
    <div class="review-row"><small class="fine">${esc(p(r.filterLabel))}</small><div class="wb-tabs">${modeButtons}</div></div>
    <div class="review-row"><small class="fine">${esc(p(r.chapterLabel))}</small><div class="wb-tabs">${chapterButtons}</div></div>
    <div class="review-actions">
      ${btn("revDisp-quiz", esc(p(r.viewQuiz)), displayMode === "quiz" ? "active" : "")}
      ${btn("revDisp-list", esc(p(r.viewList)), displayMode === "list" ? "active" : "")}
      ${btn("revShuffle", esc(p(r.shuffle)), "", queueIds.length < 2)}
      ${btn("revRestart", esc(p(r.restart)), "", queueIds.length === 0)}
    </div>
  </div>`;

  let bodyHtml = "";
  if (!queueIds.length) {
    bodyHtml = `<div class="primer"><p>${esc(p(deckMode === "missed" ? r.emptyMissed : r.emptyDeck))}</p>
      ${deckMode === "missed" ? btn("revMode-all", esc(p(r.modeAll)), "primary") : ""}</div>`;
  } else if (displayMode === "list") {
    const items = queueIds
      .map((id, idx) => {
        const card = allReviewCards.find((c) => c.id === id)!;
        const isMissed = world.missedCheckpoints.includes(id);
        const isMastered = world.ch1Checkpoints.includes(id);
        const badge = isMissed
          ? `<span class="chip bad">${esc(p(r.statusMissed))}</span>`
          : isMastered
            ? `<span class="chip done">${esc(p(r.statusMastered))}</span>`
            : `<span class="chip">${esc(p(r.statusUnseen))}</span>`;
        return `<div class="review-list-item">
          <div><small class="tag">${esc(chapterName(card.chapter))} · #${idx + 1}</small> ${badge}
          <p>${esc(card.cp[zh ? 1 : 0])}</p></div>
          <div class="review-item-btns">${btn("revJump-" + id, esc(p(r.practiceThis)), "")}
          ${btn(card.labAction, esc(p(r.openLab)), "reference")}</div>
        </div>`;
      })
      .join("");
    bodyHtml = `<div class="review-list">${items}</div>`;
  } else if (roundFinished) {
    const total = queueIds.length;
    const pct = total ? Math.round((rightSession / total) * 100) : 0;
    const clearedNow = answeredEntries.filter((x) => x.ok && x.wasMissed).length;
    const summaryText = p(r.doneStats)
      .replace("{right}", String(rightSession))
      .replace("{total}", String(total))
      .replace("{pct}", String(pct))
      .replace("{cleared}", String(clearedNow));
    bodyHtml = `<div class="review-card review-done">
      <h2>★ ${esc(p(r.doneTitle))}</h2>
      <p>${esc(summaryText)}</p>
      <div class="review-actions">
        ${world.missedCheckpoints.length ? btn("revMode-missed", esc(p(r.practiceMissed)) + ` (${world.missedCheckpoints.length})`, "primary") : ""}
        ${btn("revShuffle", esc(p(r.shuffle)), world.missedCheckpoints.length ? "" : "primary")}
        ${btn("revRestart", esc(p(r.restart)), "")}
      </div>
    </div>`;
  } else {
    const currentId = queueIds[Math.min(cursor, queueIds.length - 1)];
    const card = allReviewCards.find((c) => c.id === currentId)!;
    const ans = sessionAnswers[currentId];
    const rightIdx = allCheckpointAnswers[currentId];
    const wasOrIsMissed = ans ? ans.wasMissed : world.missedCheckpoints.includes(currentId);
    const optButton = (idx: number) => {
      const label = esc(checkpointOption(card.cp, idx, zh));
      const isPicked = ans?.choice === idx;
      const showRight = isPicked && ans.ok;
      const showWrong = isPicked && !ans.ok;
      const revealRight = ans && !ans.ok && idx === rightIdx;
      const style = showRight || revealRight ? "choice-right" : showWrong ? "choice-wrong" : "";
      const prefix = showRight || revealRight ? "✓ " : showWrong ? "✗ " : "";
      return btn(`revAns-${currentId}-${idx}`, prefix + label, style);
    };
    const explain = ans
      ? checkpointFeedback(card.cp, ans.choice, zh)
      : "";
    const statusNote = ans
      ? ans.ok && ans.wasMissed
        ? p(r.clearedMissed)
        : !ans.ok
          ? p(r.stillMissed)
          : ""
      : "";
    const progressLbl = p(r.cardProgress)
      .replace("{i}", String(cursor + 1))
      .replace("{n}", String(queueIds.length));

    bodyHtml = `<article class="review-card">
      <div class="cp-head">
        <small class="tag">${esc(chapterName(card.chapter))} · ${esc(progressLbl)}</small>
        <div>${wasOrIsMissed ? `<span class="chip bad">${esc(p(r.missedTag))}</span>` : ""} ${readButton(card.chapter, card.anchor)}</div>
      </div>
      <h2>${esc(card.cp[zh ? 1 : 0])}</h2>
      <div class="cp-opts">${checkpointChoices(card.cp).map(optButton).join("")}</div>
      ${
        ans
          ? `<p class="callout ${ans.ok ? "is-ok" : "is-wrong"}" aria-live="polite"><strong>${
              ans.ok ? "✓ " + esc(p(c1.correctBadge)) : "✗ " + esc(p(c1.wrongBadge))
            }</strong> · ${esc(explain)}${statusNote ? " " + esc(statusNote) : ""}</p>${renderInlineLessonCardHtml(
              currentId,
              zh,
              !ans.ok,
            )}`
          : ""
      }
      <div class="review-nav">
        ${btn("revPrev", esc(p(r.prevCard)), "", cursor === 0)}
        ${btn(card.labAction, esc(p(r.openLab)), "reference")}
        ${btn("revNext", esc(p(r.nextCard)), ans ? "primary next-focus" : "")}
      </div>
      <p class="fine shortcut-hint">${esc(p(r.shortcutHint).replace("{n}", String(checkpointChoices(card.cp).length)))}</p>
    </article>`;
  }

  return `<div class="metrics-grid">
      <div class="metric-card"><small>${esc(p(r.totalCards))}</small><b>${totalCount}</b></div>
      <div class="metric-card ok"><small>${esc(p(r.masteredCards))}</small><b>${masteredCount} / ${totalCount}</b></div>
      <div class="metric-card ${missedCount ? "bad" : "ok"}"><small>${esc(p(r.missedCards))}</small><b>${missedCount}</b></div>
      <div class="metric-card"><small>${esc(p(r.sessionScore))}</small><b>${sessionText}</b></div>
    </div>
    ${toolbar}
    ${bodyHtml}`;
}

export function renderReviewShellHtml(zh: boolean, bodyHtml: string, missedCount: number) {
  const r = reviewData as unknown as Record<string, readonly [string, string]>;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const tabsHtml = `<div class="wb-tabs hub-tabs" role="tablist">
    ${btn("revHub-cards", esc(p(r.hubCards)) + (missedCount ? ` (${missedCount})` : ""), hubTab === "cards" ? "active" : "")}
    ${btn("revHub-exam", esc(p(r.hubExam)), hubTab === "exam" ? "active" : "")}
    ${btn("revHub-handbook", esc(p(r.hubHandbook)), hubTab === "handbook" ? "active" : "")}
    ${btn("revHub-dashboard", esc(p(r.hubDashboard)), hubTab === "dashboard" ? "active" : "")}
  </div>`;
  return `<section class="guide review-shell">
    <h1>${esc(p(r.title))}</h1>
    <p class="fine">${esc(p(r.subtitle))}</p>
    ${tabsHtml}
    ${bodyHtml}
  </section>`;
}
