// Civilization II-style Interactive Architecture Tech Tree, Civilopedia Discovery Cards,
// and 10-Year Empire Chronicle / Hall of Wonders views.

import { WONDERS } from "../content/campaign";
import { ERA_TITLES, t } from "../content/i18n";
import { canResearchTech, getTechById, TECH_TREE } from "../content/techTree";
import type { BookCatalog, Language, SaveData, TechId, TechNode } from "../types";
import { escapeHtml } from "./dom";
import { renderInteractiveFigureSvg } from "./figures";

export function renderCivilopediaCardHtml(
  tech: TechNode,
  catalog: BookCatalog,
  lang: Language,
  justDiscovered = false,
): string {
  const fig = catalog.figures.find((f) => f.id === tech.lesson.figureId);
  const figSvg = fig ? renderInteractiveFigureSvg(fig, lang) : "";
  const badge = justDiscovered
    ? lang === "zh"
      ? "✨ 发现新架构科技 · Civilopedia"
      : "✨ Technology Discovered · Civilopedia"
    : lang === "zh"
      ? "📖 Civilopedia 架构百科"
      : "📖 Civilopedia Architecture Guide";

  return `
    <div class="civilopedia-card">
      <div class="lesson-eyebrow">${badge} · ${tech.id} (Ch${tech.chapter})</div>
      <h3 class="lesson-headline">${t(tech.lesson.headline, lang)}</h3>
      <p class="lesson-explain">${t(tech.lesson.plainExplain, lang)}</p>

      <div class="civilopedia-grid">
        <div>
          <div class="lesson-section">
            <h4>${lang === "zh" ? "核心知识点（记住这 3 条）" : "Key Takeaways"}</h4>
            <ul class="lesson-points">
              ${tech.lesson.keyPoints.map((pt) => `<li>${t(pt, lang)}</li>`).join("")}
            </ul>
          </div>
          <div class="lesson-section">
            <h4>${t(tech.lesson.workedExample.title, lang)}</h4>
            <pre class="lesson-code">${escapeHtml(tech.lesson.workedExample.code)}</pre>
            <p class="lesson-caption">${t(tech.lesson.workedExample.caption, lang)}</p>
          </div>
        </div>
        <div>
          ${
            fig
              ? `<div class="lesson-section">
                  <h4>${lang === "zh" ? "原书核心图解" : "Book Concept Diagram"} (Fig ${fig.number})</h4>
                  <div class="fig-card">${figSvg}</div>
                </div>`
              : ""
          }
          <div class="tech-unlocks-box">
            <strong>${lang === "zh" ? "已解锁能力：" : "Unlocked Capabilities:"}</strong>
            <div>${
              tech.unlocksSentinels.length > 0
                ? tech.unlocksSentinels.join(" · ")
                : tech.unlocksTools.join(" · ")
            }</div>
          </div>
        </div>
      </div>

      <div class="civilopedia-foot">
        <button class="btn btn-primary" id="btn-apply-tech">${lang === "zh" ? "学会了，应用到我的系统 →" : "Got it — Apply to My Empire →"}</button>
      </div>
    </div>`;
}

export function renderTechTreeModalHtml(
  save: SaveData,
  currentChapter: number,
  selectedTechId: TechId | null,
  justDiscovered: boolean,
  catalog: BookCatalog,
  lang: Language,
): string {
  const headerBar = `
    <div class="tech-header-bar">
      <span>${lang === "zh" ? "当前年代：" : "Year: "}<b>${save.currentYear} (Ch${currentChapter})</b></span>
      <span class="rp-pill">🔬 ${lang === "zh" ? "可用研发点 (RP)" : "Research Points"}: <b>${save.researchPoints}</b></span>
      <span>${lang === "zh" ? "已研发科技" : "Researched"}: <b>${save.unlockedTechs.length} / ${TECH_TREE.length}</b></span>
    </div>`;

  let columns = "";
  for (let era = 1; era <= 5; era += 1) {
    const eraTechs = TECH_TREE.filter((node) => node.era === era);
    const cards = eraTechs
      .map((node) => {
        const unlocked = save.unlockedTechs.includes(node.id);
        const check = canResearchTech(node.id, save.unlockedTechs, save.researchPoints);
        const isCurrentCh = node.chapter === currentChapter && !unlocked;
        let stateClass = "is-locked";
        let actionLabel = lang === "zh" ? `需前置 ${node.prerequisites.join("+")}` : `Needs ${node.prerequisites.join("+")}`;
        if (unlocked) {
          stateClass = "is-unlocked";
          actionLabel = lang === "zh" ? "✓ 已掌握（点此温习）" : "✓ Known (Review)";
        } else if (check.ok) {
          stateClass = "is-available";
          actionLabel = lang === "zh" ? `🔬 研发 (${node.costRp} RP)` : `🔬 Research (${node.costRp} RP)`;
        } else if (check.reason === "not_enough_rp") {
          actionLabel = lang === "zh" ? `需要 ${node.costRp} RP` : `Need ${node.costRp} RP`;
        }
        const selectedCls = selectedTechId === node.id ? " is-selected" : "";
        return `
          <button class="tech-node ${stateClass}${isCurrentCh ? " is-chapter-target" : ""}${selectedCls}" data-tech-id="${node.id}">
            <div class="tech-node-top">
              <span class="tech-id">${node.id} · Ch${node.chapter}</span>
              <span class="tech-cost">${unlocked ? "✓" : `${node.costRp} RP`}</span>
            </div>
            <div class="tech-name">${t(node.name, lang)}</div>
            <div class="tech-short">${t(node.shortDesc, lang)}</div>
            <div class="tech-foot">${actionLabel}</div>
          </button>`;
      })
      .join("");

    columns += `
      <div class="tech-era-col">
        <div class="tech-era-title">${t(ERA_TITLES[era], lang)}</div>
        <div class="tech-era-stack">${cards}</div>
      </div>`;
  }

  const activeTech = selectedTechId ? getTechById(selectedTechId) : null;
  const detailHtml = activeTech
    ? renderCivilopediaCardHtml(activeTech, catalog, lang, justDiscovered)
    : `<p class="muted tech-hint">${
        lang === "zh"
          ? "点击任意金色【可研发】科技即可学习原书核心原理并解锁对应工程工具；点击已掌握科技可随时打开 Civilopedia 百科复习。"
          : "Click any glowing Available tech to research it, open its Civilopedia lesson, and unlock its tools on your live architecture."
      }</p>`;

  return `${headerBar}<div class="tech-tree-grid">${columns}</div>${detailHtml}`;
}

export function renderChronicleModalHtml(save: SaveData, lang: Language): string {
  const wondersGrid = WONDERS.map((w) => {
    const built = save.builtWonders.includes(w.id);
    return `
      <div class="wonder-card${built ? " is-built" : ""}">
        <div class="wonder-icon">${w.icon}</div>
        <div>
          <div class="wonder-name">${t(w.name, lang)} <small>(Ch${w.chapter})</small></div>
          <div class="wonder-eff">${built ? t(w.effect, lang) : lang === "zh" ? "尚未建成 — 推进该章节年份即可解锁" : "Unbuilt — advance through this chapter to build"}</div>
        </div>
      </div>`;
  }).join("");

  const timelineRows =
    save.chronicle.length > 0
      ? save.chronicle
          .map(
            (entry) => `
            <div class="chron-row">
              <span class="chron-year">${entry.year}</span>
              <span><b>${t(entry.title, lang)}</b> · ${lang === "zh" ? "建成奇观" : "Built"}: ${t(entry.wonderName, lang)}</span>
              <span class="stat-chip">${entry.mastery ? "★ Mastery" : "✓ Cleared"} · Q=${entry.quantaCount} · Evo=${entry.evolvability}</span>
            </div>`,
          )
          .join("")
      : `<p class="muted">${lang === "zh" ? "尚未推进第一个年份。完成 2016 年（Ch1）即可开启 PenultimateWidgets 十年演化编年史！" : "No years completed yet. Finish 2016 (Ch1) to begin PenultimateWidgets' 10-year Chronicle!"}</p>`;

  return `
    <div class="section-box">
      <h4>🏛 ${lang === "zh" ? "架构奇观殿堂（永久展示于 2D/3D 生态城）" : "Hall of Architecture Wonders (Displayed in 2D/3D)"} (${save.builtWonders.length}/9)</h4>
      <div class="wonder-grid">${wondersGrid}</div>
    </div>
    <div class="section-box">
      <h4>📜 ${lang === "zh" ? "PenultimateWidgets 十年演化编年史 (2016 → 2026)" : "PenultimateWidgets 10-Year Evolution Chronicle (2016 -> 2026)"}</h4>
      <div class="chron-list">${timelineRows}</div>
    </div>`;
}
