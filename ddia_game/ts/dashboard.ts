import reviewData from "../../docs/ddia_game/review.json";
import { computeAchievements, renderAchievementsHtml } from "./achievements";
import {
  chapterLearningStats,
  finishedChapters,
  playableIslands,
  playableLeafTopics,
  type PlayableIsland,
  type World,
} from "./engine";
import { allReviewCards } from "./review";

export interface PartDef {
  id: "part1" | "part2" | "part3";
  chapters: readonly PlayableIsland[];
}

export const partDefinitions: readonly PartDef[] = [
  { id: "part1", chapters: [1, 2, 3, 4, 5] },
  { id: "part2", chapters: [6, 7, 8, 9, 10] },
  { id: "part3", chapters: [11, 12, 13, 14] },
];

export interface ChapterSummaryRow {
  chapter: PlayableIsland;
  mastered: number;
  totalTopics: number;
  pillarsDone: number;
  pillarsTotal: number;
  finished: boolean;
  cardsMastered: number;
  cardsTotal: number;
  cardsMissed: number;
}

export interface PartSummaryRow {
  id: PartDef["id"];
  chapters: readonly PlayableIsland[];
  cleared: number;
  totalChapters: number;
  masteredTopics: number;
  totalTopics: number;
  masteredCards: number;
  totalCards: number;
  pct: number;
}

export interface LearningSummary {
  clearedIslands: number;
  totalIslands: number;
  allCleared: boolean;
  masteredTopics: number;
  totalTopics: number;
  topicsPct: number;
  masteredCards: number;
  totalCards: number;
  cardsPct: number;
  missedCards: number;
  nextUnfinished: PlayableIsland | null;
  parts: PartSummaryRow[];
  chapters: ChapterSummaryRow[];
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function computeLearningSummary(world: World): LearningSummary {
  const chapters: ChapterSummaryRow[] = playableIslands.map((ch) => {
    const st = chapterLearningStats(world, ch);
    const chCards = allReviewCards.filter((c) => c.chapter === ch);
    const cardsMastered = chCards.filter((c) => world.ch1Checkpoints.includes(c.id)).length;
    const cardsMissed = chCards.filter((c) => world.missedCheckpoints.includes(c.id)).length;
    return {
      chapter: ch,
      mastered: st.mastered,
      totalTopics: st.totalTopics,
      pillarsDone: st.pillarsDone,
      pillarsTotal: st.pillarsTotal,
      finished: st.finished,
      cardsMastered,
      cardsTotal: chCards.length,
      cardsMissed,
    };
  });

  const parts: PartSummaryRow[] = partDefinitions.map((def) => {
    const rows = chapters.filter((r) => def.chapters.includes(r.chapter));
    const cleared = rows.filter((r) => r.finished).length;
    const masteredTopics = rows.reduce((s, r) => s + r.mastered, 0);
    const totalTopics = rows.reduce((s, r) => s + r.totalTopics, 0);
    const masteredCards = rows.reduce((s, r) => s + r.cardsMastered, 0);
    const totalCards = rows.reduce((s, r) => s + r.cardsTotal, 0);
    const pct = totalTopics ? Math.round((masteredTopics / totalTopics) * 100) : 0;
    return {
      id: def.id,
      chapters: def.chapters,
      cleared,
      totalChapters: def.chapters.length,
      masteredTopics,
      totalTopics,
      masteredCards,
      totalCards,
      pct,
    };
  });

  const clearedIslands = finishedChapters(world).length;
  const totalIslands = playableIslands.length;
  const masteredTopics = world.masteredTopics.length;
  const totalTopics = playableLeafTopics.length;
  const masteredCards = allReviewCards.filter((c) => world.ch1Checkpoints.includes(c.id)).length;
  const totalCards = allReviewCards.length;
  const nextUnfinished = chapters.find((c) => !c.finished)?.chapter ?? null;

  return {
    clearedIslands,
    totalIslands,
    allCleared: clearedIslands === totalIslands,
    masteredTopics,
    totalTopics,
    topicsPct: totalTopics ? Math.round((masteredTopics / totalTopics) * 100) : 0,
    masteredCards,
    totalCards,
    cardsPct: totalCards ? Math.round((masteredCards / totalCards) * 100) : 0,
    missedCards: world.missedCheckpoints.length,
    nextUnfinished,
    parts,
    chapters,
  };
}

export function buildMarkdownReport(
  world: World,
  zh: boolean,
  chapterTitles: Record<number, string>,
): string {
  const s = computeLearningSummary(world);
  const ach = computeAchievements(world);
  const r = reviewData;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const lines: string[] = [
    `# ${p(r.reportTitle)}`,
    "",
    `- ${p(r.dashIslands)}: **${s.clearedIslands} / ${s.totalIslands}**${s.allCleared ? " (★ " + p(r.certUnlockedTag) + ")" : ""}`,
    `- ${p(r.dashTopics)}: **${s.masteredTopics} / ${s.totalTopics}** (${s.topicsPct}%)`,
    `- ${p(r.dashCards)}: **${s.masteredCards} / ${s.totalCards}** (${s.cardsPct}%)`,
    `- ${p(r.medalsHeading)}: **${ach.unlockedCount} / ${ach.totalCount}**`,
    `- ${p(r.missedCards)}: **${s.missedCards}**`,
    `- ${p(r.dashTurns)}: **${world.seconds}**`,
    "",
    `## ${p(r.partHeading)}`,
    "",
  ];
  for (const part of s.parts) {
    lines.push(
      `- **${p(r[part.id])}**: ${part.cleared}/${part.totalChapters} ${p(r.dashIslands)} · ${part.masteredTopics}/${part.totalTopics} (${part.pct}%) · ${part.masteredCards}/${part.totalCards} ${p(r.dashCards)}`,
    );
  }
  lines.push("", `## ${p(r.chapterGridHeading)}`, "", `| # | ${p(r.chapterLabel)} | ${p(r.dashTopics)} | ${p(r.dashPillars)} | ${p(r.dashCards)} | ${p(r.dashStatus)} |`, "|---|---|---:|---:|---:|---|");
  for (const row of s.chapters) {
    const status = row.finished
      ? "★ " + p(r.statusMastered)
      : row.pillarsDone > 0
        ? p(r.dashInProgress)
        : p(r.statusUnseen);
    const title = chapterTitles[row.chapter] ?? p(r.chN).replace("{n}", String(row.chapter));
    lines.push(
      `| ${String(row.chapter).padStart(2, "0")} | ${title} | ${row.mastered}/${row.totalTopics} | ${row.pillarsDone}/${row.pillarsTotal} | ${row.cardsMastered}/${row.cardsTotal} | ${status} |`,
    );
  }
  return lines.join("\n") + "\n";
}

export function renderDashboardHtml(
  world: World,
  zh: boolean,
  chapterTitles: Record<number, string>,
): string {
  const s = computeLearningSummary(world);
  const r = reviewData;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const btn = (action: string, label: string, style = "") =>
    `<button data-action="${action}" class="${style}">${label}</button>`;

  const certHtml = s.allCleared
    ? `<div class="cert-card unlocked">
        <div class="cert-seal">★ 14 / 14 ★</div>
        <h2>${esc(p(r.certTitle))}</h2>
        <p>${esc(p(r.certDesc).replace("{turns}", String(world.seconds)).replace("{cards}", String(s.masteredCards)).replace("{totalCards}", String(s.totalCards)))}</p>
        <div class="review-actions">
          ${btn("exportReport", esc(p(r.exportReport)), "primary")}
          ${btn("revHub-exam", esc(p(r.hubExam)), "")}
        </div>
      </div>`
    : `<div class="cert-card locked">
        <div class="cert-seal">${s.clearedIslands} / ${s.totalIslands}</div>
        <h2>${esc(p(r.certLockedTitle))}</h2>
        <p>${esc(p(r.certLockedDesc).replace("{left}", String(s.totalIslands - s.clearedIslands)))}</p>
        <div class="review-actions">
          ${s.nextUnfinished ? btn("dashJump-" + s.nextUnfinished, esc(p(r.continueNext).replace("{n}", String(s.nextUnfinished))), "primary") : ""}
          ${btn("exportReport", esc(p(r.exportReport)), "")}
        </div>
      </div>`;

  const partsHtml = s.parts
    .map(
      (part) => `<div class="part-bar-card">
        <div class="part-bar-head">
          <strong>${esc(p(r[part.id]))}</strong>
          <span>${part.cleared}/${part.totalChapters} ★ · ${part.masteredTopics}/${part.totalTopics} (${part.pct}%)</span>
        </div>
        <div class="prog-track"><div class="prog-fill" style="width:${part.pct}%"></div></div>
      </div>`,
    )
    .join("");

  const gridHtml = s.chapters
    .map((row) => {
      const pct = row.totalTopics ? Math.round((row.mastered / row.totalTopics) * 100) : 0;
      const cls = row.finished ? "done" : row.pillarsDone > 0 ? "progress" : "";
      const badge = row.finished
        ? `<span class="chapter-badge done">★</span>`
        : row.pillarsDone > 0
          ? `<span class="chapter-badge progress">${row.pillarsDone}/${row.pillarsTotal}</span>`
          : `<span class="chip">${esc(p(r.statusUnseen))}</span>`;
      const title = chapterTitles[row.chapter] ?? p(r.chN).replace("{n}", String(row.chapter));
      return `<div class="dash-ch-card ${cls}">
        <div class="dash-ch-head"><strong>${String(row.chapter).padStart(2, "0")}. ${esc(title)}</strong>${badge}</div>
        <div class="prog-track"><div class="prog-fill" style="width:${pct}%"></div></div>
        <div class="dash-ch-meta">
          <span>${esc(p(r.dashTopics))}: ${row.mastered}/${row.totalTopics}</span>
          <span>${esc(p(r.dashCards))}: ${row.cardsMastered}/${row.cardsTotal}${row.cardsMissed ? ` · ✗${row.cardsMissed}` : ""}</span>
        </div>
        <div class="dash-ch-actions">
          ${btn("dashJump-" + row.chapter, esc(p(r.openChapterLab)), "reference")}
        </div>
      </div>`;
    })
    .join("");

  return `<div class="metrics-grid">
      <div class="metric-card ${s.allCleared ? "ok" : ""}"><small>${esc(p(r.dashIslands))}</small><b>${s.clearedIslands} / ${s.totalIslands}</b></div>
      <div class="metric-card ${s.topicsPct === 100 ? "ok" : ""}"><small>${esc(p(r.dashTopics))}</small><b>${s.masteredTopics} / ${s.totalTopics} (${s.topicsPct}%)</b></div>
      <div class="metric-card ${s.cardsPct === 100 ? "ok" : ""}"><small>${esc(p(r.dashCards))}</small><b>${s.masteredCards} / ${s.totalCards}</b></div>
      <div class="metric-card ${s.missedCards ? "bad" : "ok"}"><small>${esc(p(r.missedCards))}</small><b>${s.missedCards}</b></div>
    </div>
    ${certHtml}
    ${renderAchievementsHtml(world, zh)}
    <h2 class="dash-heading">${esc(p(r.partHeading))}</h2>
    <div class="part-bars">${partsHtml}</div>
    <h2 class="dash-heading">${esc(p(r.chapterGridHeading))}</h2>
    <div class="dash-grid">${gridHtml}</div>`;
}
