import reviewData from "../../docs/ddia_game/review.json";
import lessonsP1 from "../../docs/ddia_game/lessons_p1.json";
import { ANIM_LAB_ROUTES, animLabOpenLabel, isAnimLab } from "./animlabs";
import { renderMissionDiagramHtml } from "./diagrams";
import { renderMissionReferencesHtml, renderMissionReferencesMarkdown } from "./references";
import { isChapterFinished, type World } from "./engine";
import { chapterPrimers, lessonsForChapter } from "./lessons";

export type HandbookPart = "all" | "part1" | "part2" | "part3";

let hbPart: HandbookPart = "all";
let hbChapter = 0; // 0 = all in selected part
let hbQuery = "";

export function setHandbookPart(part: HandbookPart) {
  hbPart = part;
  hbChapter = 0;
}

export function setHandbookChapter(ch: number) {
  hbChapter = ch;
}

export function setHandbookQuery(q: string) {
  hbQuery = q;
}

export function getHandbookState() {
  return { part: hbPart, chapter: hbChapter, query: hbQuery };
}

export function resetHandbookState() {
  hbPart = "all";
  hbChapter = 0;
  hbQuery = "";
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const btn = (action: string, label: string, style = "") =>
  `<button data-action="${action}" class="${style}">${label}</button>`;

function chaptersInPart(part: HandbookPart): number[] {
  if (part === "part1") return [1, 2, 3, 4, 5];
  if (part === "part2") return [6, 7, 8, 9, 10];
  if (part === "part3") return [11, 12, 13, 14];
  return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
}

export function buildFullHandbookMarkdown(zh: boolean, chapterTitles: Record<number, string>): string {
  const r = reviewData as unknown as Record<string, readonly [string, string]>;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const ui = lessonsP1.ui;
  const lines: string[] = [];
  lines.push(`# ${p(r.hbTitle)}`);
  lines.push("");
  for (let ch = 1; ch <= 14; ch++) {
    const title = chapterTitles[ch] ?? `Chapter ${ch}`;
    lines.push(`## ${String(ch).padStart(2, "0")}. ${title}`);
    const overview = chapterPrimers[ch];
    if (overview) {
      lines.push("");
      lines.push(p(overview));
    }
    for (const l of lessonsForChapter(ch)) {
      lines.push("");
      lines.push(`### ${p(l.title)}`);
      lines.push("");
      lines.push(p(l.summary));
      lines.push("");
      for (const pt of l.points) lines.push(`- ${p(pt)}`);
      lines.push("");
      lines.push(`> **${p(ui.takeawayLabel)}:** ${p(l.takeaway)}`);
      const refsMd = renderMissionReferencesMarkdown(l.key, zh);
      if (refsMd) {
        lines.push("");
        lines.push(refsMd);
      }
    }
    lines.push("");
  }
  return lines.join("\n");
}

export function renderHandbookHtml(
  world: World,
  zh: boolean,
  chapterTitles: Record<number, string>,
): string {
  const r = reviewData as unknown as Record<string, readonly [string, string]>;
  const ui = lessonsP1.ui;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const partChapters = chaptersInPart(hbPart);
  const selectedChapters = hbChapter > 0 && partChapters.includes(hbChapter) ? [hbChapter] : partChapters;
  const q = hbQuery.trim().toLowerCase();

  let shownMissions = 0;
  const blocks: string[] = [];

  for (const ch of selectedChapters) {
    const chTitle = chapterTitles[ch] ?? p(r.chN).replace("{n}", String(ch));
    const overview = chapterPrimers[ch];
    const allLessons = lessonsForChapter(ch);
    const matching = q
      ? allLessons.filter((l) => {
          const blob = [
            chTitle,
            overview?.[0] ?? "",
            overview?.[1] ?? "",
            l.title[0],
            l.title[1],
            l.summary[0],
            l.summary[1],
            ...l.points.flat(),
            l.takeaway[0],
            l.takeaway[1],
          ]
            .join(" ")
            .toLowerCase();
          return blob.includes(q);
        })
      : allLessons;

    if (!matching.length) continue;
    shownMissions += matching.length;
    const cleared = isChapterFinished(world, ch);

    const cardsHtml = matching
      .map((l) => {
        const pts = l.points.map((pt) => `<li>${esc(p(pt))}</li>`).join("");
        const labJump = isAnimLab(l.key)
          ? `<button class="anim-jump-btn" data-action="ch${ANIM_LAB_ROUTES[l.key].chapter}go-${ANIM_LAB_ROUTES[l.key].tab}">${esc(animLabOpenLabel(zh))}</button>`
          : "";
        return `<article class="handbook-lesson-card">
          <div class="handbook-card-head">
            <h4>${esc(p(l.title))}</h4>
            ${labJump}
          </div>
          <p class="lesson-summary">${esc(p(l.summary))}</p>
          ${renderMissionDiagramHtml(l.key, zh)}
          <ul class="lesson-points">${pts}</ul>
          <p class="lesson-takeaway"><strong>${esc(p(ui.takeawayLabel))}:</strong> ${esc(p(l.takeaway))}</p>
          ${renderMissionReferencesHtml(l.key, zh)}
        </article>`;
      })
      .join("");

    blocks.push(`<section class="handbook-chapter">
      <div class="handbook-ch-head">
        <div>
          <h3>${String(ch).padStart(2, "0")}. ${esc(chTitle)} ${cleared ? `<span class="chip done">★</span>` : ""}</h3>
          ${overview ? `<p class="fine">${esc(p(overview))}</p>` : ""}
        </div>
        ${btn("dashJump-" + ch, esc(p(r.openChapterLab)), "reference")}
      </div>
      <div class="handbook-cards">${cardsHtml}</div>
    </section>`);
  }

  const partTabs = (["all", "part1", "part2", "part3"] as const)
    .map((pt) => {
      const lbl = pt === "all" ? p(r.examScopeAll) : p(r[pt]);
      return btn("hbPart-" + pt, esc(lbl), hbPart === pt ? "active" : "");
    })
    .join("");

  const chOpts =
    `<option value="0">${esc(p(r.hbAllChapters))}</option>` +
    partChapters
      .map((ch) => {
        const title = chapterTitles[ch] ?? p(r.chN).replace("{n}", String(ch));
        return `<option value="${ch}" ${hbChapter === ch ? "selected" : ""}>${String(ch).padStart(2, "0")}. ${esc(title)}</option>`;
      })
      .join("");

  const countLabel = p(r.hbCount).replace("{n}", String(shownMissions));

  return `<div class="handbook-toolbar">
      <div class="handbook-top">
        <div>
          <strong>${esc(p(r.hbTitle))}</strong>
          <p class="fine">${esc(p(r.hbSub))}</p>
        </div>
        ${btn("exportHandbook", esc(p(r.hbExport)), "primary")}
      </div>
      <div class="wb-tabs">${partTabs}</div>
      <div class="handbook-filters">
        <select id="hbChapter" aria-label="${esc(p(r.hbAllChapters))}">${chOpts}</select>
        <input id="hbSearch" type="search" value="${esc(hbQuery)}" placeholder="${esc(p(r.hbSearchPlaceholder))}" />
        <span class="chip">${esc(countLabel)}</span>
      </div>
    </div>
    ${blocks.length ? blocks.join("") : `<p class="fine">${esc(p(r.hbEmpty))}</p>`}`;
}
