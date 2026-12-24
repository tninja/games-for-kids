import catalogRaw from "../../docs/agentic_foundry/catalog.json";
import { FoundrySoundscape } from "./audio/soundscape";
import {
  buildLiveHarnessArtifact,
  expectedPrescriptionForChapter,
  TRIAGE_PRESCRIPTIONS,
  type TriagePrescriptionId,
} from "./content/artifacts";
import { CHAOS_META, pickText, SLOT_META, UI_TEXT } from "./content/i18n";
import { CHAPTER_STUDY_NOTES, MISSION_LESSONS } from "./content/lessons";
import { ALL_SLOTS, getMission, MASTER_REFERENCE_CONFIG, MISSIONS, TIERS } from "./content/tiers";
import {
  evaluateFoundryEmpire,
  freshWorldState,
  qualifiesMission,
  restoreWorldState,
  simulateLoop,
} from "./engine/simulator";
import { createFoundryScene } from "./render/foundryScene";
import {
  type BookSlot,
  type LocalBookHandle,
  parseLocalBook,
  vaultBookCache,
} from "./storage/reader";
import { loadWorld, saveWorld } from "./storage/store";
import type {
  Bilingual,
  CatalogData,
  ChaosVector,
  FoundryWorldState,
  HarnessConfig,
  MissionId,
  MissionSpec,
  SimulationRun,
  SlotKey,
} from "./types";
import {
  formatFigureTabLabel,
  getFigureSliderMeta,
  renderCircuitSvg,
  renderFigureSchematicSvg,
} from "./ui/schematics";

type AppTab = "foundry" | "workbench" | "sandbox" | "codex";
type StagePhase = "learn" | "practice" | "complete";
type CodexSubTab = "book1" | "book2" | "figures" | "questions";

// SAFETY: docs/agentic_foundry/catalog.json tuple schema is asserted by agentic_foundry/engine.test.mjs.
const catalog = catalogRaw as unknown as CatalogData;

const domParser = new DOMParser();
const BLOCKED_TAGS = new Set(["script", "iframe", "object", "embed", "link", "meta"]);

function sanitizeTree(root: ParentNode): void {
  const nodes = Array.from(root.querySelectorAll("*"));
  for (let i = 0; i < nodes.length; i++) {
    const el = nodes[i];
    if (BLOCKED_TAGS.has(el.localName.toLowerCase())) {
      el.remove();
      continue;
    }
    const attrs = Array.from(el.attributes);
    for (let j = 0; j < attrs.length; j++) {
      const attr = attrs[j];
      const name = attr.name.toLowerCase();
      if (name.startsWith("on") || (name === "href" && attr.value.trim().toLowerCase().startsWith("javascript:"))) {
        el.removeAttribute(attr.name);
      }
    }
  }
}

function setMarkup(target: HTMLElement, markup: string): void {
  const parsed = domParser.parseFromString(markup, "text/html");
  sanitizeTree(parsed.body);
  target.replaceChildren(...Array.from(parsed.body.childNodes).map((n) => document.importNode(n, true)));
}

function mountSvg(host: HTMLElement, svgMarkup: string): void {
  const svgDoc = domParser.parseFromString(svgMarkup, "image/svg+xml");
  const root = svgDoc.documentElement;
  if (root && root.localName.toLowerCase() === "svg") {
    host.replaceChildren(document.importNode(root, true));
  }
}

const esc = (raw: string): string =>
  raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const byId = <T extends HTMLElement = HTMLElement>(id: string): T =>
  document.getElementById(id) as T;

let world: FoundryWorldState = freshWorldState();
let currentTab: AppTab = "foundry";
let codexTab: CodexSubTab = "book1";
let codexQuery = "";
let activeFigId = "b1_fig_00_1";
const figSliderValues: Record<string, number> = {};

// Architecture Triage Clinic state (for 69 Ch12 diagnostic questions)
let activeClinicQId = catalog.reviewQuestions[0]?.[0] ?? "b2_q_01_1";
let clinicFeedback: { ok: boolean; text: Bilingual } | null = null;

// Workbench & Sandbox state
let benchConfig: HarnessConfig = { ...getMission("m01").brokenConfig };
let sandboxConfig: HarnessConfig = { ...MASTER_REFERENCE_CONFIG };
let sandboxChaos: ChaosVector = "reward_hacking_gremlin";

let activeRun: SimulationRun = simulateLoop(benchConfig, "edge_case_30pct", 5097, getMission("m01"));
let replayCursor = activeRun.frames.length - 1;
let replayTimer = 0;
let pickedForensicIdx: number | null = null;
let deployNotice: Bilingual | null = null;
let stagePhase: StagePhase = "learn";

const localBooks: Record<BookSlot, LocalBookHandle | null> = { 1: null, 2: null };
let releaseModalMedia: (() => void) | null = null;

const sound = new FoundrySoundscape();
let sceneHandle: ReturnType<typeof createFoundryScene> | null = null;

const T = (pair: Bilingual): string => pickText(pair, world.language);

function stopReplay(): void {
  if (replayTimer) {
    window.clearInterval(replayTimer);
    replayTimer = 0;
  }
}

function copySlot<K extends SlotKey>(dst: HarnessConfig, src: HarnessConfig, key: K): void {
  dst[key] = src[key];
}

function buildCarryForwardConfig(m: MissionSpec): HarnessConfig {
  const savedCfg = world.deployments[m.id];
  if (savedCfg) return { ...savedCfg };

  // Carry forward verified engineering layers from earlier levels so the workshop evolves continuously,
  // while seeding only this level's stageFocusSlots with the fresh scenario problem!
  const next: HarnessConfig = { ...m.brokenConfig };
  const focusSet = new Set<SlotKey>(m.stageFocusSlots);
  for (const prev of MISSIONS) {
    if (prev.order >= m.order) break;
    const prevDeployed = world.deployments[prev.id];
    if (!prevDeployed) continue;
    for (const slot of prev.stageFocusSlots) {
      if (!focusSet.has(slot) && m.unlockedSlots.includes(slot)) {
        copySlot(next, prevDeployed, slot);
      }
    }
  }
  return next;
}

function syncMissionBench(missionId: MissionId, preferredPhase?: StagePhase): void {
  const m = getMission(missionId);
  world.activeMission = missionId;
  benchConfig = buildCarryForwardConfig(m);
  pickedForensicIdx = world.forensicSolved.includes(missionId) ? m.culpritIndex : null;
  stagePhase = preferredPhase ?? "learn";
  deployNotice = null;
  activeRun = simulateLoop(benchConfig, m.targetChaos, 5000 + m.order * 97, m);
  replayCursor = activeRun.frames.length - 1;
  activeFigId = m.featuredFigures[0] ?? "b1_fig_00_1";
  stopReplay();
}

function startReplay(run: SimulationRun): void {
  stopReplay();
  activeRun = run;
  replayCursor = 0;
  renderAll();
  replayTimer = window.setInterval(() => {
    if (replayCursor < activeRun.frames.length - 1) {
      replayCursor += 1;
      const frame = activeRun.frames[replayCursor];
      if (frame.severity === "breach") sound.play("chaos_breach");
      else sound.play("step_tick");
      renderAll();
    } else {
      stopReplay();
      if (activeRun.metrics.passed) sound.play("gate_pass");
      renderAll();
    }
  }, 480);
}

function markBookExploredForMission(missionId: MissionId): void {
  const keys = new Set(world.exploredBookKeys);
  for (const row of catalog.book1) {
    if (row[6] === missionId) keys.add(`b1:${row[3]}`);
  }
  for (const row of catalog.book2) {
    if (row[6] === missionId) keys.add(`b2:${row[3]}`);
  }
  for (const fig of catalog.figures) {
    if (fig[6] === missionId) keys.add(`fig:${fig[0]}`);
  }
  world.exploredBookKeys = [...keys];
}

function renderTopChrome(): void {
  const empire = evaluateFoundryEmpire(world);
  sound.setMood(empire.avalancheActive || activeRun.metrics.breaches > 0);

  setMarkup(
    byId("brand"),
    `<strong>${esc(T(UI_TEXT.brandTitle))}</strong><small>${esc(T(UI_TEXT.brandSub))}</small>`,
  );

  const navItems: readonly [AppTab, Bilingual][] = [
    ["foundry", UI_TEXT.navFoundry],
    ["workbench", UI_TEXT.navWorkbench],
    ["sandbox", UI_TEXT.navSandbox],
    ["codex", UI_TEXT.navCodex],
  ];
  setMarkup(
    byId("tabs"),
    navItems
      .map(
        ([tab, label]) =>
          `<button data-action="tab-${tab}" class="${currentTab === tab ? "active" : ""}">${esc(T(label))}</button>`,
      )
      .join(""),
  );

  setMarkup(
    byId("tools"),
    [
      `<button data-action="toggle-lang">${esc(T(UI_TEXT.btnLang))}</button>`,
      `<button data-action="toggle-labels">${esc(T(world.metaphorLabels ? UI_TEXT.btnLabelsArcane : UI_TEXT.btnLabelsEng))}</button>`,
      `<button data-action="toggle-sound">${esc(T(world.soundEnabled ? UI_TEXT.btnSoundOn : UI_TEXT.btnSoundOff))}</button>`,
      `<button data-action="toggle-bgm">${esc(T(world.bgmEnabled ? UI_TEXT.btnBgmOn : UI_TEXT.btnBgmOff))}</button>`,
      `<button data-action="open-save">${esc(T(UI_TEXT.btnSaveVault))}</button>`,
      `<button data-action="reset-world" class="subtle">${esc(T(UI_TEXT.btnResetWorld))}</button>`,
    ].join(""),
  );

  const totalBookItems = catalog.book1.length + catalog.book2.length + catalog.figures.length;
  const zh = world.language === "zh";
  setMarkup(
    byId("progress"),
    [
      `<span class="pill teal">📚 ${zh ? "已学课程" : "Lessons"} ${world.lessonsRead.length}/${MISSIONS.length}</span>`,
      `<span class="pill gold">★ ${zh ? "已通关" : "Shipped"} ${empire.deployedCount}/${MISSIONS.length}${empire.quickShipCount ? ` (⚡${empire.quickShipCount})` : ""}</span>`,
      `<span class="pill slate">📖 ${zh ? "知识卡片" : "Study Topics"} ${world.exploredBookKeys.length}/${totalBookItems}</span>`,
    ].join(""),
  );
}

function renderMetricsStrip(
  metrics: {
    completionPct: number;
    reliabilityNines: number;
    tokenCost: number;
    maestroWip: number;
    comprehensionSurplus: number;
    cfrPercent?: number;
  },
  baseline?: {
    completionPct: number;
    reliabilityNines: number;
    tokenCost: number;
    maestroWip: number;
    comprehensionSurplus: number;
  },
): string {
  const zh = world.language === "zh";
  const fmtDelta = (val: number, base: number | undefined, lowerBetter = false): string => {
    if (base === undefined) return "";
    const diff = Number((val - base).toFixed(1));
    if (diff === 0) return "";
    const good = lowerBetter ? diff < 0 : diff > 0;
    const sign = diff > 0 ? "+" : "";
    return ` <em class="${good ? "delta-good" : "delta-bad"}">(${sign}${diff})</em>`;
  };

  return `<div class="metric-grid">
    <div class="metric-card">
      <span>${zh ? "任务完成度" : "Task Done"}</span>
      <strong>${metrics.completionPct}%${fmtDelta(metrics.completionPct, baseline?.completionPct)}</strong>
    </div>
    <div class="metric-card">
      <span>${zh ? "线上稳定度" : "Reliability"}</span>
      <strong>${metrics.reliabilityNines}%${fmtDelta(metrics.reliabilityNines, baseline?.reliabilityNines)}</strong>
    </div>
    <div class="metric-card">
      <span>${zh ? "花费 ($)" : "Cost ($)"}</span>
      <strong>$${metrics.tokenCost}${fmtDelta(metrics.tokenCost, baseline?.tokenCost, true)}</strong>
    </div>
    <div class="metric-card">
      <span>${zh ? "人的精力占用" : "Mental Load"}</span>
      <strong>${metrics.maestroWip}%${fmtDelta(metrics.maestroWip, baseline?.maestroWip, true)}</strong>
    </div>
    <div class="metric-card">
      <span>${zh ? "团队理解度" : "Code Understanding"}</span>
      <strong>${metrics.comprehensionSurplus}%${fmtDelta(metrics.comprehensionSurplus, baseline?.comprehensionSurplus)}</strong>
    </div>
    ${
      metrics.cfrPercent !== undefined
        ? `<div class="metric-card">
            <span>${zh ? "上线出错率" : "Deploy Failure Rate"}</span>
            <strong>${metrics.cfrPercent}%</strong>
          </div>`
        : ""
    }
  </div>`;
}

function renderReplayTimeline(run: SimulationRun, showCircuitSvg = false): string {
  const zh = world.language === "zh";
  const framesHtml = run.frames
    .map((f, idx) => {
      const active = idx === replayCursor;
      return `<button
        type="button"
        data-action="seek-frame-${idx}"
        class="trace-pill sev-${f.severity} ${active ? "active" : ""}"
      >
        <b>#${f.step}</b> ${esc(T(f.title))}
      </button>`;
    })
    .join("");

  const cur = run.frames[Math.max(0, Math.min(replayCursor, run.frames.length - 1))];
  const diagHtml = run.diagnostics.map((d) => `<li>${esc(T(d))}</li>`).join("");

  return `<div class="replay-box">
    <div class="replay-controls">
      <div class="btn-row">
        <button data-action="frame-prev">${esc(T(UI_TEXT.btnStepPrev))}</button>
        <button data-action="frame-play">${esc(T(UI_TEXT.btnPlayPause))}</button>
        <button data-action="frame-next">${esc(T(UI_TEXT.btnStepNext))}</button>
      </div>
      <span class="verdict-pill ${run.metrics.passed ? "pass" : "fail"}">${esc(T(run.summaryBadge))}</span>
    </div>
    ${showCircuitSvg ? `<div class="circuit-mount" data-circuit-mount="1"></div>` : ""}
    <div class="trace-strip">${framesHtml}</div>
    ${
      cur
        ? `<div class="active-frame-detail sev-${cur.severity}">
            <strong>[${zh ? "第" : "Step"} ${cur.step}/${run.frames.length}${zh ? "步" : ""}] ${esc(T(cur.title))}</strong>
            <p>${esc(T(cur.detail))}</p>
          </div>`
        : ""
    }
    <ul class="diag-list">${diagHtml}</ul>
  </div>`;
}

function renderInteractiveFigureCard(
  figRow: CatalogData["figures"][number],
): string {
  const figId = figRow[0];
  const sliderMeta = getFigureSliderMeta(figId, figRow[7]);
  const curVal = figSliderValues[figId] ?? sliderMeta.defaultVal;
  return `
    <div class="fig-slider-bar">
      <label for="figSlider-${esc(figId)}"><strong>🎛 ${esc(T(sliderMeta.label))}:</strong> <b>${curVal}${esc(sliderMeta.unit)}</b></label>
      <input
        id="figSlider-${esc(figId)}"
        class="fig-slider-input"
        data-fig-slider="${esc(figId)}"
        type="range"
        min="${sliderMeta.min}"
        max="${sliderMeta.max}"
        value="${curVal}"
      />
    </div>
    <div class="figure-mount" data-fig-mount="${esc(figId)}"></div>
  `;
}

function renderStickyDock(): void {
  const dock = byId("liveDock");
  const showDock =
    currentTab === "sandbox" || (currentTab === "workbench" && stagePhase === "practice");
  if (!showDock) {
    dock.replaceChildren();
    return;
  }

  const mission = getMission(world.activeMission);
  const cfg = currentTab === "sandbox" ? sandboxConfig : benchConfig;
  const baseline =
    currentTab === "workbench"
      ? simulateLoop(mission.brokenConfig, mission.targetChaos, 5000 + mission.order * 97, mission).metrics
      : undefined;
  const liveArtifact = buildLiveHarnessArtifact(cfg, mission);

  // Keep Sandbox with optional full SVG circuit; Practice relies cleanly on the animated Canvas above (no duplicate diagram!)
  setMarkup(
    dock,
    `
      ${renderMetricsStrip(activeRun.metrics, baseline)}
      ${renderReplayTimeline(activeRun, currentTab === "sandbox")}
      <div class="artifact-box quality-${liveArtifact.quality}">
        <div class="artifact-head">
          <strong>${esc(T(liveArtifact.label))}</strong>
          <span class="artifact-path">${esc(liveArtifact.fileName)}</span>
        </div>
        <pre class="artifact-code">${esc(liveArtifact.code)}</pre>
      </div>
    `,
  );
}

function renderFoundryHallView(): string {
  const empire = evaluateFoundryEmpire(world);
  const zh = world.language === "zh";

  const bannerHtml = empire.avalancheActive
    ? `<div class="avalanche-alert">
        <strong>${esc(T(UI_TEXT.avalancheBannerTitle))}</strong>
        <p>${esc(T(empire.headline))}</p>
        <div class="btn-row">
          ${empire.weakStations
            .map(
              (id) =>
                `<button data-action="jump-mission-${id}" class="warn-btn">${zh ? "回去修" : "Fix"} ${id.toUpperCase()}</button>`,
            )
            .join("")}
        </div>
      </div>`
    : `<div class="empire-banner">
        <strong>${zh ? `当前进度：第 ${empire.era} 阶段（点上面画布或下面卡片即可开始）` : `Stage ${empire.era} Progress (Click the canvas above or any level below)`}</strong>
        <p>${esc(T(empire.headline))}</p>
      </div>`;

  const tiersHtml = TIERS.map((tier) => {
    const cards = tier.missions
      .map((mId) => {
        const m = getMission(mId);
        const solved = world.forensicSolved.includes(mId);
        const deployed = Boolean(world.deployments[mId]);
        const mode = world.deploymentModes[mId];
        const isWeak = empire.weakStations.includes(mId);

        let statusCls = "";
        if (isWeak) statusCls = "station-weak";
        else if (deployed) statusCls = "station-done";
        else if (solved) statusCls = "station-solved";

        let actionLabel = zh ? "进入这一关 ->" : "Play This Level ->";
        if (isWeak) actionLabel = zh ? "⚠ 回去修好隐患 ->" : "⚠ Fix Tech Debt ->";
        else if (deployed) actionLabel = zh ? "再玩一次 / 调配置 ->" : "Replay / Tune ->";

        return `<article class="station-card ${statusCls}">
          <div class="station-top">
            <span class="station-order">#${String(m.order).padStart(2, "0")} · ${m.taskScale.toUpperCase()}</span>
            <div class="station-badges">
              ${solved ? `<span class="mini-badge teal">${zh ? "已找原因" : "Solved"}</span>` : ""}
              ${deployed && mode === "certified" && !isWeak ? `<span class="mini-badge gold">${zh ? "稳妥上线" : "Clean"}</span>` : ""}
              ${deployed && mode === "quick" ? `<span class="mini-badge red">${zh ? "凑合上线" : "Quick-Ship"}</span>` : ""}
            </div>
          </div>
          <h4>${esc(T(m.title))}</h4>
          <p class="station-sub">${esc(T(m.subtitle))}</p>
          <p class="station-refs">📘 ${esc(T(m.book1Refs))}<br/>📙 ${esc(T(m.book2Refs))}</p>
          <button data-action="jump-mission-${m.id}" class="primary full-w">${esc(actionLabel)}</button>
        </article>`;
      })
      .join("");

    return `<section class="tier-block">
      <div class="tier-header">
        <div>
          <h3>${esc(T(tier.name))} · <span>${esc(T(tier.eraName))}</span></h3>
          <p>${esc(T(tier.tagline))}</p>
        </div>
      </div>
      <div class="station-grid">${cards}</div>
    </section>`;
  }).join("");

  return `
    ${bannerHtml}
    ${renderMetricsStrip({
      completionPct: Math.min(100, empire.throughput),
      reliabilityNines: empire.reliabilityNines,
      tokenCost: empire.dailyTokenCost,
      maestroWip: empire.maestroWipLoad,
      comprehensionSurplus: empire.comprehensionSurplus,
      cfrPercent: empire.cfrPercent,
    })}
    ${tiersHtml}
  `;
}

function renderSlotControls(
  slots: readonly SlotKey[],
  cfg: HarnessConfig,
  prefix: "bench" | "sandbox",
  lockedFocusSlot?: SlotKey,
): string {
  const zh = world.language === "zh";
  return `<div class="slots-grid">
    ${slots
      .map((slotKey) => {
        const meta = SLOT_META[slotKey];
        const currentVal = cfg[slotKey];
        const isLocked = lockedFocusSlot === slotKey;
        const buttons = meta.options
          .map((opt) => {
            const chosen = opt.value === currentVal;
            return `<button
              type="button"
              data-action="${prefix}-slot-${slotKey}-${opt.value}"
              class="slot-opt ${chosen ? "chosen" : ""}"
              title="${esc(T(opt.tip))}"
              ${isLocked ? "disabled" : ""}
            >
              <span>${esc(T(opt.label))}</span>
              <small>${esc(T(opt.tip))}</small>
            </button>`;
          })
          .join("");
        return `<div class="slot-card ${isLocked ? "slot-locked" : ""}">
          <div class="slot-head">
            <strong>${esc(T(world.metaphorLabels ? meta.metaphor : meta.label))}</strong>
            <span>${esc(T(world.metaphorLabels ? meta.label : meta.metaphor))}</span>
          </div>
          ${
            isLocked
              ? `<div class="slot-lock-banner">🔒 ${
                  zh
                    ? "先在上面第 1 步点出真正导致翻车的原因，这一项就会解锁让你修改。"
                    : "Pick the real root cause in Step 1 above to unlock this setting."
                }</div>`
              : ""
          }
          <div class="slot-options">${buttons}</div>
        </div>`;
      })
      .join("")}
  </div>`;
}

function renderWorkbenchView(mission: MissionSpec): string {
  const zh = world.language === "zh";
  const lesson = MISSION_LESSONS[mission.id];
  const solved = world.forensicSolved.includes(mission.id);
  const deployed = Boolean(world.deployments[mission.id]);
  const deployMode = world.deploymentModes[mission.id];
  const qualification = qualifiesMission(mission, benchConfig);
  const canCertifyNow = qualification.qualified;
  const prevMission = MISSIONS.find((m) => m.order === mission.order - 1);
  const nextMission = MISSIONS.find((m) => m.order === mission.order + 1);

  const featuredFigs = catalog.figures.filter((f) => mission.featuredFigures.includes(f[0]));
  const currentFig = featuredFigs.find((f) => f[0] === activeFigId) ?? featuredFigs[0];

  const statusBadgeHtml = deployed
    ? `<span class="pill ${deployMode === "quick" ? "slate" : "gold"}">${esc(T(deployMode === "quick" ? UI_TEXT.quickShippedBadge : UI_TEXT.deployedBadge))}</span>`
    : "";

  // Clean compact level nav + 3-phase progress stepper (replaces 16-button clutter wall!)
  const levelOptionsHtml = MISSIONS.map((m) => {
    const done = Boolean(world.deployments[m.id]);
    const mark = done ? (world.deploymentModes[m.id] === "quick" ? " ⚡" : " ★") : "";
    return `<option value="${m.id}" ${m.id === mission.id ? "selected" : ""}>${esc(T(m.title))}${mark}</option>`;
  }).join("");

  const headerAndStepper = `
    <div class="level-topbar">
      <div class="level-nav-group">
        ${prevMission ? `<button data-action="jump-mission-${prevMission.id}" class="subtle">◀ ${prevMission.id.toUpperCase()}</button>` : ""}
        <select id="levelPicker" class="level-select" aria-label="Select Level">${levelOptionsHtml}</select>
        ${nextMission ? `<button data-action="jump-mission-${nextMission.id}" class="subtle">${nextMission.id.toUpperCase()} ▶</button>` : ""}
      </div>
      <div class="phase-stepper" role="tablist">
        <button data-action="goto-phase-learn" class="step-pill ${stagePhase === "learn" ? "active" : ""}">
          1 · ${zh ? "先懂原理" : "Learn"}
        </button>
        <span class="step-arrow">→</span>
        <button data-action="goto-phase-practice" class="step-pill ${stagePhase === "practice" ? "active" : ""}">
          2 · ${zh ? "动手修复" : "Practice"}
        </button>
        <span class="step-arrow">→</span>
        <button data-action="goto-phase-complete" class="step-pill ${stagePhase === "complete" ? "active" : ""} ${canCertifyNow ? "ready" : ""}">
          3 · ${zh ? "上线与下一关" : "Ship & Next"}
        </button>
      </div>
    </div>
  `;

  // PHASE 1: Calm, airy single-column Learn screen — zero duplicate clutter!
  if (stagePhase === "learn") {
    const lessonPointsHtml = lesson.points
      .map(
        (pt) => `<article class="lesson-point">
          <h4>${esc(T(pt.heading))}</h4>
          <p>${esc(T(pt.body))}</p>
        </article>`,
      )
      .join("");

    return `
      ${headerAndStepper}
      <div class="calm-reading-column">
        <section class="story-bridge-card">
          <span class="bridge-tag">${zh ? `第 ${mission.order} / 16 关 · 为什么会遇到这个问题` : `Level ${mission.order} of 16 · How We Got Here`}</span>
          <p>${esc(T(lesson.bridgeFromPrev))}</p>
        </section>

        <section class="mission-hero clean-hero">
          <div class="hero-head">
            <div>
              <h2>${esc(T(mission.title))}</h2>
              <p class="hero-sub">${esc(T(mission.subtitle))}</p>
            </div>
            ${statusBadgeHtml}
          </div>
          <p class="lesson-intro">${esc(T(lesson.intro))}</p>
          <div class="book-links-row">
            <span>📘 ${esc(T(mission.book1Refs))}</span>
            <span>📙 ${esc(T(mission.book2Refs))}</span>
          </div>
        </section>

        <section class="stage-panel lesson-panel">
          <h3>📚 ${zh ? "核心知识（3 个关键点）" : "Core Knowledge (3 Key Ideas)"}</h3>
          <div class="lesson-points-grid">${lessonPointsHtml}</div>

          <div class="compare-grid">
            <div class="compare-card bad">
              <strong>✗ ${esc(T(lesson.badExampleTitle))}</strong>
              <pre class="artifact-code">${esc(lesson.badExample)}</pre>
            </div>
            <div class="compare-card good">
              <strong>✓ ${esc(T(lesson.goodExampleTitle))}</strong>
              <pre class="artifact-code">${esc(lesson.goodExample)}</pre>
            </div>
          </div>

          ${
            currentFig
              ? `<div class="lesson-diagram-box">
                  <div class="stage-head-row">
                    <strong>📐 ${zh ? "看图理解（拖动滑块看看规律）" : "Visual Guide (Drag the Slider)"}</strong>
                    <div class="btn-row">
                      ${featuredFigs
                        .map(
                          (f, idx) =>
                            `<button data-action="pick-fig-${f[0]}" class="mini-tab ${f[0] === currentFig[0] ? "active" : ""}">${esc(formatFigureTabLabel(f, world.language, idx))}</button>`,
                        )
                        .join("")}
                    </div>
                  </div>
                  ${renderInteractiveFigureCard(currentFig)}
                </div>`
              : ""
          }

          <div class="watchout-note">💡 <strong>${zh ? "避坑提醒：" : "Watch Out:"}</strong> ${esc(T(lesson.watchOut))}</div>

          <div class="lesson-cta-row">
            <button data-action="complete-lesson" class="primary big-cta">
              ${zh ? "懂了！去动手修复这个真实案例 →" : "Got It! Let's Fix This Real Case →"}
            </button>
          </div>
        </section>
      </div>
    `;
  }

  // PHASE 2: Laser-focused Hands-On Practice — shows ONLY this stage's 1..4 focus controls!
  if (stagePhase === "practice") {
    const focusSet = new Set<SlotKey>(mission.stageFocusSlots);
    const inheritedSlots = mission.unlockedSlots.filter((s) => !focusSet.has(s));

    const inheritedChipsHtml = inheritedSlots
      .map((s) => {
        const meta = SLOT_META[s];
        const opt = meta.options.find((o) => o.value === benchConfig[s]);
        return `<span class="carried-chip">✓ ${esc(T(meta.label))}: <b>${esc(opt ? T(opt.label) : benchConfig[s])}</b></span>`;
      })
      .join("");

    const criteriaText = zh
      ? `过关目标：完成度 ≥ ${mission.criteria.minCompletion}% · 稳定度 ≥ ${mission.criteria.minReliability}% · 花费 ≤ $${mission.criteria.maxTokenCost} · 精力 ≤ ${mission.criteria.maxWip}% · 理解度 ≥ ${mission.criteria.minComprehension}%`
      : `Target: Done >= ${mission.criteria.minCompletion}% · Reliability >= ${mission.criteria.minReliability}% · Cost <= $${mission.criteria.maxTokenCost} · Load <= ${mission.criteria.maxWip}% · Understanding >= ${mission.criteria.minComprehension}%`;

    return `
      ${headerAndStepper}
      <section class="stage-panel compact-scenario">
        <div class="stage-head-row">
          <h3>🔧 ${esc(T(mission.title))}</h3>
          <button data-action="goto-phase-learn" class="subtle">📖 ${zh ? "回看原理讲解" : "Review Lesson"}</button>
        </div>
        <p class="story-hook">${esc(T(mission.storyHook))}</p>
        <div class="artifact-box quality-fragile">
          <div class="artifact-head">
            <strong>📄 ${zh ? "需要修复的代码 / 日志" : "Broken Code / Log to Fix"}</strong>
            <span class="artifact-path">${esc(mission.incidentArtifact.filePath)}</span>
          </div>
          <pre class="artifact-code">${esc(mission.incidentArtifact.snippet)}</pre>
        </div>
      </section>

      <section class="stage-panel">
        <div class="stage-head-row">
          <h3>${zh ? `本关核心调整（聚焦 ${mission.stageFocusSlots.length} 项）` : `Focus Controls for This Level (${mission.stageFocusSlots.length})`}</h3>
        </div>
        ${renderSlotControls(mission.stageFocusSlots, benchConfig, "bench")}

        ${
          inheritedSlots.length > 0
            ? `<details class="carried-layers-box">
                <summary>✓ ${zh ? `沿用前几关已搭好的 ${inheritedSlots.length} 项基础护栏（点此可微调）` : `Carrying forward ${inheritedSlots.length} earlier layers (click to inspect or tweak)`}</summary>
                <div class="carried-chips">${inheritedChipsHtml}</div>
                ${renderSlotControls(inheritedSlots, benchConfig, "bench")}
              </details>`
            : ""
        }

        <div class="chaos-action-bar">
          <div class="chaos-info">
            <strong>⚡ ${zh ? "测试场景：" : "Test Case:"} ${esc(T(CHAOS_META[mission.targetChaos].title))}</strong>
            <span>${esc(T(CHAOS_META[mission.targetChaos].desc))}</span>
          </div>
          <div class="btn-row">
            <button data-action="bench-run-chaos" class="chaos-btn">⚡ ${esc(T(UI_TEXT.btnRunChaos))}</button>
            <button data-action="bench-run-normal" class="secondary">${esc(T(UI_TEXT.btnRunNormal))}</button>
            <button data-action="bench-reset-broken" class="subtle">${esc(T(UI_TEXT.btnLoadBroken))}</button>
          </div>
        </div>

        <p class="criteria-bar">${esc(criteriaText)}</p>

        ${
          canCertifyNow
            ? `<div class="pass-ready-bar">
                <span>🎉 ${zh ? "太棒了！常规和压力测试全部通过，左边已生成对应配置文件。" : "Awesome! Both Normal & Hard tests passed—see your live config on the left."}</span>
                <button data-action="goto-phase-complete" class="primary big-cta">
                  ${zh ? "去上线并进入下一关 →" : "Review, Ship & Next Level →"}
                </button>
              </div>`
            : `<div class="coach-hint">
                💡 <strong>${zh ? "小提示：" : "Hint:"}</strong> ${esc(T(mission.recommendedHint))}
                ${
                  qualification.canQuickShip
                    ? `<div class="quick-ship-inline">
                        <button data-action="quick-ship-station" class="quick-ship-btn">${esc(T(UI_TEXT.btnQuickShip))}</button>
                      </div>`
                    : ""
                }
              </div>`
        }
      </section>
    `;
  }

  // PHASE 3: Calm Wrap-Up, Ship & Smooth Transition to Next Level!
  const baseline = simulateLoop(mission.brokenConfig, mission.targetChaos, 5000 + mission.order * 97, mission);
  const currentChaos = qualification.chaosRun;

  const forensicCards = mission.forensicSteps
    .map((step) => {
      const isPicked = pickedForensicIdx === step.index;
      const isCulprit = step.index === mission.culpritIndex;
      let pickClass = "";
      if (isPicked) pickClass = isCulprit ? "picked-right" : "picked-wrong";
      return `<button
        type="button"
        data-action="indict-step-${step.index}"
        class="forensic-step sev-${step.severity} ${pickClass}"
      >
        <div class="f-head">
          <span class="f-idx">#${step.index + 1} · ${step.node.toUpperCase()}</span>
          <strong>${esc(T(step.actor))}</strong>
        </div>
        <p>${esc(T(step.action))}</p>
        ${isPicked ? `<div class="f-verdict">${esc(T(step.verdictOnPick))}</div>` : ""}
      </button>`;
    })
    .join("");

  return `
    ${headerAndStepper}
    <div class="calm-reading-column">
      <section class="stage-panel wrapup-panel">
        <div class="stage-head-row">
          <h2>${canCertifyNow ? (zh ? "🎉 本关修复达标！" : "🎉 Fix Verified!") : zh ? "本关上线确认" : "Ship Check"}</h2>
          ${statusBadgeHtml}
        </div>
        <p class="lesson-intro">${esc(T(mission.engineeringEssence))}</p>
        ${renderMetricsStrip(currentChaos.metrics, baseline.metrics)}

        <div class="deploy-row wrapup-actions">
          <div>
            ${deployNotice ? `<p class="deploy-ok">${esc(T(deployNotice))}</p>` : ""}
            ${
              !canCertifyNow
                ? `<p class="progressive-note">${zh ? "当前配置还没通过压力测试，可以回第 2 步微调，或先凑合上线体验技术债后果。" : "Not passing stress tests yet—go back to Step 2 to tune, or Quick-Ship to test tech debt."}</p>`
                : ""
            }
          </div>
          <div class="btn-row">
            <button data-action="goto-phase-practice" class="subtle">◀ ${zh ? "回去微调" : "Back to Practice"}</button>
            ${
              qualification.canQuickShip
                ? `<button data-action="quick-ship-station" class="quick-ship-btn">${esc(T(UI_TEXT.btnQuickShip))}</button>`
                : ""
            }
            <button
              data-action="deploy-station"
              class="primary"
              ${canCertifyNow ? "" : "disabled"}
            >
              ${deployed && deployMode === "certified" ? (zh ? "✓ 已稳妥上线（更新配置）" : "✓ Shipped Cleanly (Update)") : esc(T(UI_TEXT.btnDeployStation))}
            </button>
          </div>
        </div>
      </section>

      <details class="stage-panel optional-case-panel" ${solved ? "open" : ""}>
        <summary>
          <span>🔍 ${zh ? "选做复习：点一下事故日志里最关键的那一步" : "Optional Bonus: Spot the Exact Failure Step in the Trace"}</span>
          ${solved ? `<span class="mini-badge teal">✓ ${zh ? "已答对" : "Checked"}</span>` : ""}
        </summary>
        <p class="stage-lead">${esc(T(mission.forensicQuestion))}</p>
        <div class="forensic-grid">${forensicCards}</div>
      </details>

      <section class="next-bridge-card">
        <span class="bridge-tag">${nextMission ? (zh ? "接下来会发生什么？" : "What Happens Next?") : zh ? "旅程圆满收官！" : "Journey Complete!"}</span>
        <h3>${nextMission ? esc(T(nextMission.title)) : zh ? "全部 16 关已完成！" : "All 16 Levels Complete!"}</h3>
        <p>${esc(T(lesson.nextTeaser))}</p>
        <div class="btn-row">
          ${
            nextMission
              ? `<button data-action="ship-and-next" class="primary big-cta">
                  ${canCertifyNow ? (zh ? "稳妥上线，顺滑进入下一关 →" : "Ship & Continue to Next Level →") : zh ? "先去看看下一关原理 →" : "Continue to Next Level →"}
                </button>`
              : `<button data-action="tab-foundry" class="primary big-cta">${zh ? "回到总览查看完整工坊 →" : "View Your Full Workshop →"}</button>`
          }
        </div>
      </section>
    </div>
  `;
}

function renderSandboxView(): string {
  const zh = world.language === "zh";
  const chaosButtons = (Object.keys(CHAOS_META) as ChaosVector[])
    .map(
      (cKey) =>
        `<button data-action="sandbox-chaos-${cKey}" class="slot-opt ${sandboxChaos === cKey ? "chosen" : ""}">
          <span>${esc(T(CHAOS_META[cKey].title))}</span>
          <small>${esc(T(CHAOS_META[cKey].desc))}</small>
        </button>`,
    )
    .join("");

  return `
    <section class="mission-hero">
      <h2>${zh ? "自由沙盒：一次试遍全部 12 项配置和 8 种故障场景" : "Sandbox: Mix All 12 Settings & 8 Failure Scenarios Freely"}</h2>
      <p class="story-hook">
        ${
          zh
            ? "左边实时显示流程动画、各项指标和对应配置文件；右边可以随便搭配所有开关，亲眼看看改一项配置会带来什么后果。"
            : "The left side shows the live animation, metrics, and generated config files while you freely experiment with every setting on the right."
        }
      </p>
      <div class="btn-row">
        <button data-action="sandbox-preset-broken" class="subtle">${zh ? "试试最粗糙的盲跑配置" : "Try Raw Vibe Setup"}</button>
        <button data-action="sandbox-preset-maestro" class="secondary">${zh ? "试试全套最佳实践" : "Try Full Best-Practice Setup"}</button>
        <button data-action="sandbox-ignite" class="chaos-btn">⚡ ${zh ? "跑一遍看看结果！" : "Run Simulation!"}</button>
      </div>
    </section>

    <section class="stage-panel">
      <h3>1 · ${zh ? "挑一个想测试的故障场景" : "Pick a Scenario to Test"}</h3>
      <div class="slots-grid">${chaosButtons}</div>
    </section>

    <section class="stage-panel">
      <h3>2 · ${zh ? "调整全部 12 项开发配置" : "Adjust All 12 Settings"}</h3>
      ${renderSlotControls(ALL_SLOTS, sandboxConfig, "sandbox")}
    </section>
  `;
}

function renderCodexView(): string {
  const zh = world.language === "zh";
  const q = codexQuery.trim().toLowerCase();
  const exploredSet = new Set(world.exploredBookKeys);

  let bodyHtml = "";
  if (codexTab === "book1") {
    const rows = catalog.book1.filter(
      (r) => !q || r[4].toLowerCase().includes(q) || r[5].toLowerCase().includes(q) || r[0].includes(q),
    );
    bodyHtml = `<div class="codex-list">
      ${rows
        .map(([unit, level, xhtml, anchor, en, zhTitle, mId]) => {
          const done = Boolean(world.deployments[mId]);
          const seen = exploredSet.has(`b1:${anchor}`);
          const badge = done ? `<span class="mini-badge gold">★</span>` : seen ? `<span class="mini-badge teal">✓</span>` : "";
          const readBtn = localBooks[1]
            ? `<button data-action="read-local-1-${xhtml}-${encodeURIComponent(en)}" class="subtle">${zh ? "读原文" : "Read"}</button>`
            : "";
          return `<div class="codex-row lvl-${level}">
            <div class="codex-main">
              <span class="unit-pill">${esc(unit.toUpperCase())}</span>
              <strong>${esc(zh ? zhTitle : en)}</strong>
              <small>${esc(zh ? en : zhTitle)}</small>
            </div>
            <div class="codex-actions">
              ${badge}
              ${readBtn}
              <button data-action="jump-mission-${mId}" class="secondary">${mId.toUpperCase()}</button>
            </div>
          </div>`;
        })
        .join("")}
    </div>`;
  } else if (codexTab === "book2") {
    const rows = catalog.book2.filter(
      (r) => !q || r[4].toLowerCase().includes(q) || r[5].toLowerCase().includes(q) || r[0].includes(q),
    );
    bodyHtml = `<div class="codex-list">
      ${rows
        .map(([unit, level, xhtml, anchor, en, zhTitle, mId, isWalk]) => {
          const done = Boolean(world.deployments[mId]);
          const seen = exploredSet.has(`b2:${anchor}`);
          const badge = done ? `<span class="mini-badge gold">★</span>` : seen ? `<span class="mini-badge teal">✓</span>` : "";
          const readBtn = localBooks[2]
            ? `<button data-action="read-local-2-${xhtml}-${encodeURIComponent(en)}" class="subtle">${zh ? "读原文" : "Read"}</button>`
            : "";
          return `<div class="codex-row lvl-${level}">
            <div class="codex-main">
              <span class="unit-pill b2">${esc(unit.toUpperCase())}</span>
              ${isWalk ? `<span class="mini-badge gold">WALKTHROUGH</span>` : ""}
              <strong>${esc(zh ? zhTitle : en)}</strong>
              <small>${esc(zh ? en : zhTitle)}</small>
            </div>
            <div class="codex-actions">
              ${badge}
              ${readBtn}
              <button data-action="jump-mission-${mId}" class="secondary">${mId.toUpperCase()}</button>
            </div>
          </div>`;
        })
        .join("")}
    </div>`;
  } else if (codexTab === "figures") {
    const figs = catalog.figures.filter(
      (f) => !q || f[4].toLowerCase().includes(q) || f[5].toLowerCase().includes(q) || f[3].toLowerCase().includes(q),
    );
    const selectedFig = figs.find((f) => f[0] === activeFigId) ?? figs[0] ?? catalog.figures[0];
    bodyHtml = `
      ${selectedFig ? renderInteractiveFigureCard(selectedFig) : ""}
      <div class="codex-list">
        ${figs
          .map(([fId, bookNum, unit, file, en, zhTitle, mId]) => {
            const pngBtn = localBooks[bookNum as BookSlot]
              ? `<button data-action="open-local-fig-${bookNum}-${file}" class="subtle">${zh ? "原书 PNG" : "EPUB PNG"}</button>`
              : "";
            return `<div class="codex-row ${selectedFig?.[0] === fId ? "row-selected" : ""}">
              <div class="codex-main">
                <span class="unit-pill ${bookNum === 2 ? "b2" : ""}">${bookNum === 1 ? "OSMANI" : "MERCED"} · ${esc(unit.toUpperCase())}</span>
                <strong>${esc(zh ? zhTitle : en)}</strong>
                <small>${esc(zh ? en : zhTitle)}</small>
              </div>
              <div class="codex-actions">
                <button data-action="codex-fig-${fId}" class="subtle">${zh ? "展开交互图" : "Blueprint"}</button>
                ${pngBtn}
                <button data-action="jump-mission-${mId}" class="secondary">${mId.toUpperCase()}</button>
              </div>
            </div>`;
          })
          .join("")}
      </div>
    `;
  } else {
    // Teach-First Study Cards for all 69 Chapter 12 topics (explanation upfront, optional self-check!)
    const qs = catalog.reviewQuestions.filter(
      (r) => !q || r[3].toLowerCase().includes(q) || r[4].toLowerCase().includes(q) || r[1].includes(q),
    );
    const activeQ = qs.find((r) => r[0] === activeClinicQId) ?? qs[0] ?? catalog.reviewQuestions[0];
    const activeStudyNote = activeQ ? CHAPTER_STUDY_NOTES[activeQ[0]] : undefined;
    const clinicPanel = activeQ
      ? `<div class="clinic-panel">
          <div class="stage-head-row">
            <strong>📖 ${zh ? "核心知识卡（先读要点，再按需自测）" : "Key Study Card (Learn the Answer First, Optional Self-Check)"}</strong>
            <span class="pill teal">${zh ? "已掌握" : "Checked"} ${world.triageSolved.length} / ${catalog.reviewQuestions.length}</span>
          </div>
          <p class="study-q"><b>[${activeQ[1].toUpperCase()} Q${activeQ[2]}]</b> ${esc(zh ? activeQ[4] : activeQ[3])}</p>
          ${
            activeStudyNote
              ? `<div class="study-answer-box">
                  <strong>💡 ${zh ? "一句话讲透：" : "Plain-English Answer:"}</strong>
                  <p>${esc(T(activeStudyNote))}</p>
                </div>`
              : ""
          }
          <details class="optional-selfcheck">
            <summary>${zh ? "想考考自己？展开匹配对应的工程解法（选做）" : "Optional: Test yourself — match the right fix"}</summary>
            <div class="clinic-options">
              ${TRIAGE_PRESCRIPTIONS.map(
                (rx) => `<button type="button" data-action="triage-rx-${activeQ[0]}-${rx.id}" class="slot-opt">
                  <span>${esc(T(rx.label))}</span>
                  <small>${esc(T(rx.detail))}</small>
                </button>`,
              ).join("")}
            </div>
            ${
              clinicFeedback
                ? `<div class="clinic-feedback ${clinicFeedback.ok ? "ok" : "bad"}">${esc(T(clinicFeedback.text))}</div>`
                : ""
            }
          </details>
        </div>`
      : "";

    bodyHtml = `
      ${clinicPanel}
      <div class="codex-list">
        ${qs
          .map(([qId, srcCh, qIdx, en, zhTopic, mId]) => {
            const cured = world.triageSolved.includes(qId);
            const note = CHAPTER_STUDY_NOTES[qId];
            return `<div class="codex-row ${activeQ?.[0] === qId ? "row-selected" : ""}">
              <div class="codex-main">
                <span class="unit-pill b2">${esc(srcCh.toUpperCase())} #${qIdx}</span>
                <strong>${esc(zh ? zhTopic : en)}</strong>
                ${note ? `<small class="note-preview">${esc(T(note))}</small>` : ""}
              </div>
              <div class="codex-actions">
                ${cured ? `<span class="mini-badge teal">✓</span>` : ""}
                <button data-action="clinic-pick-${qId}" class="subtle">${zh ? "展开看卡" : "Study"}</button>
                <button data-action="jump-mission-${mId}" class="secondary">${mId.toUpperCase()}</button>
              </div>
            </div>`;
          })
          .join("")}
      </div>
    `;
  }

  const slot1Status = localBooks[1]
    ? `✓ ${esc(localBooks[1].fileName)}`
    : zh
      ? "未挂载本地文件（已内置全部 341 节与 23 图交互映射）"
      : "Not mounted (341 sections & 23 blueprints built-in)";
  const slot2Status = localBooks[2]
    ? `✓ ${esc(localBooks[2].fileName)}`
    : zh
      ? "未挂载本地文件（已内置全部 317 节、32 图与 69 道门诊题）"
      : "Not mounted (317 sections, 32 blueprints & 69 clinic cases built-in)";

  return `
    <section class="stage-panel vault-panel">
      <h3>📚 ${esc(T(UI_TEXT.localVaultTitle))}</h3>
      <p class="progressive-note">${esc(T(UI_TEXT.localVaultHint))}</p>
      <div class="vault-slots">
        <div class="vault-card">
          <strong>📘 ${esc(catalog.book1Title[zh ? 1 : 0])}</strong>
          <span>${slot1Status}</span>
          <div class="btn-row">
            <button data-action="mount-book-1" class="secondary">${zh ? "挂载本地 .epub / .md" : "Mount Local .epub / .md"}</button>
            ${localBooks[1] ? `<button data-action="unmount-book-1" class="subtle">${zh ? "移除" : "Remove"}</button>` : ""}
          </div>
        </div>
        <div class="vault-card">
          <strong>📙 ${esc(catalog.book2Title[zh ? 1 : 0])}</strong>
          <span>${slot2Status}</span>
          <div class="btn-row">
            <button data-action="mount-book-2" class="secondary">${zh ? "挂载本地 .epub / .md (≤64MB)" : "Mount Local .epub / .md (≤64MB)"}</button>
            ${localBooks[2] ? `<button data-action="unmount-book-2" class="subtle">${zh ? "移除" : "Remove"}</button>` : ""}
          </div>
        </div>
      </div>
    </section>

    <section class="stage-panel">
      <div class="codex-toolbar">
        <div class="btn-row">
          <button data-action="codex-sub-book1" class="mini-tab ${codexTab === "book1" ? "active" : ""}">
            📘 Osmani (${catalog.book1.length})
          </button>
          <button data-action="codex-sub-book2" class="mini-tab ${codexTab === "book2" ? "active" : ""}">
            📙 Merced (${catalog.book2.length})
          </button>
          <button data-action="codex-sub-figures" class="mini-tab ${codexTab === "figures" ? "active" : ""}">
            📐 ${zh ? "全部 55 张交互图" : "All 55 Diagrams"} (${catalog.figures.length})
          </button>
          <button data-action="codex-sub-questions" class="mini-tab ${codexTab === "questions" ? "active" : ""}">
            📖 ${zh ? "69 条核心知识卡" : "69 Study Notes"} (${catalog.reviewQuestions.length})
          </button>
        </div>
        <input
          id="codexSearch"
          type="search"
          value="${esc(codexQuery)}"
          placeholder="${zh ? "搜索章节、AGENTS.md、Reward Hacking、DORA、Walkthrough..." : "Filter chapters, figures, walkthroughs..."}"
        />
      </div>
      ${bodyHtml}
    </section>
  `;
}

function updateCanvasScene(): void {
  if (!sceneHandle) return;
  const empire = evaluateFoundryEmpire(world);
  sceneHandle.update({
    mode: currentTab === "workbench" || currentTab === "sandbox" ? "workbench" : "empire",
    lang: world.language,
    empire,
    frames: activeRun.frames,
    cursor: replayCursor,
  });
}

function renderAll(): void {
  const shell = byId("workspaceShell");
  const stickyStage = byId("stickyStage");
  const showSplit = currentTab === "sandbox" || (currentTab === "workbench" && stagePhase === "practice");
  const showStage = currentTab === "foundry" || showSplit;
  shell.className = showSplit ? "shell-split" : "shell-wide";
  stickyStage.hidden = !showStage;

  renderTopChrome();
  renderStickyDock();

  const mainEl = byId("main");
  if (currentTab === "foundry") {
    setMarkup(mainEl, renderFoundryHallView());
  } else if (currentTab === "workbench") {
    setMarkup(mainEl, renderWorkbenchView(getMission(world.activeMission)));
  } else if (currentTab === "sandbox") {
    setMarkup(mainEl, renderSandboxView());
  } else {
    setMarkup(mainEl, renderCodexView());
  }
  updateCanvasScene();

  const levelPicker = document.getElementById("levelPicker") as HTMLSelectElement | null;
  if (levelPicker) {
    levelPicker.onchange = () => {
      handleAction(`jump-mission-${levelPicker.value}`);
    };
  }

  const searchInput = document.getElementById("codexSearch") as HTMLInputElement | null;
  if (searchInput) {
    searchInput.oninput = () => {
      codexQuery = searchInput.value;
      renderAll();
      const restored = document.getElementById("codexSearch") as HTMLInputElement | null;
      if (restored) {
        restored.focus();
        restored.setSelectionRange(codexQuery.length, codexQuery.length);
      }
    };
  }

  // Mount all interactive SVGs natively via image/svg+xml so every browser paints true SVG elements!
  const figMounts = Array.from(document.querySelectorAll<HTMLElement>("[data-fig-mount]"));
  for (let i = 0; i < figMounts.length; i++) {
    const host = figMounts[i];
    const fId = host.dataset.figMount;
    const figRow = catalog.figures.find((f) => f[0] === fId);
    if (!figRow) continue;
    const meta = getFigureSliderMeta(figRow[0], figRow[7]);
    const val = figSliderValues[figRow[0]] ?? meta.defaultVal;
    mountSvg(host, renderFigureSchematicSvg(figRow, world.language, world.metaphorLabels, val));
  }
  const circuitHost = document.querySelector<HTMLElement>("[data-circuit-mount]");
  if (circuitHost) {
    mountSvg(circuitHost, renderCircuitSvg(activeRun.frames, replayCursor, world.language, world.metaphorLabels));
  }

  const sliders = Array.from(document.querySelectorAll<HTMLInputElement>("[data-fig-slider]"));
  for (let i = 0; i < sliders.length; i++) {
    const slider = sliders[i];
    slider.oninput = () => {
      const fId = slider.dataset.figSlider;
      if (!fId) return;
      figSliderValues[fId] = Number(slider.value);
      const figRow = catalog.figures.find((f) => f[0] === fId);
      if (!figRow) return;
      const meta = getFigureSliderMeta(fId, figRow[7]);
      const labelBold = slider.parentElement?.querySelector("b");
      if (labelBold) labelBold.textContent = `${figSliderValues[fId]}${meta.unit}`;
      const mountHost = slider.parentElement?.nextElementSibling as HTMLElement | null;
      if (mountHost?.dataset.figMount === fId) {
        mountSvg(mountHost, renderFigureSchematicSvg(figRow, world.language, world.metaphorLabels, figSliderValues[fId]));
      }
    };
  }
}

async function persistWorld(): Promise<void> {
  const ok = await saveWorld(world);
  const zh = world.language === "zh";
  const statusText = ok
    ? zh
      ? "本地存档已同步（IndexedDB · 支持离线运行）"
      : "Saved locally (IndexedDB · Offline Ready)"
    : zh
      ? "本地存储受限（可导出 JSON 备份）"
      : "Storage restricted (Use JSON Export)";
  byId("storageStatus").textContent = statusText;
}

function openBookModal(title: string, renderFn: (body: HTMLElement) => () => void): void {
  releaseModalMedia?.();
  const dlg = byId<HTMLDialogElement>("bookDialog");
  byId("bookDialogTitle").textContent = title;
  const body = byId("bookDialogBody");
  releaseModalMedia = renderFn(body);
  dlg.showModal();
}

function handleAction(action: string): void {
  if (action.startsWith("tab-")) {
    currentTab = action.slice(4) as AppTab;
    sound.play("gear_slot");
    if (currentTab === "workbench") {
      markBookExploredForMission(world.activeMission);
      void persistWorld();
    } else if (currentTab === "sandbox") {
      activeRun = simulateLoop(sandboxConfig, sandboxChaos, 7777);
      replayCursor = activeRun.frames.length - 1;
    }
    renderAll();
    return;
  }

  if (action === "toggle-lang") {
    world.language = world.language === "zh" ? "en" : "zh";
    sound.play("gear_slot");
    void persistWorld();
    renderAll();
    return;
  }

  if (action === "toggle-labels") {
    world.metaphorLabels = !world.metaphorLabels;
    sound.play("gear_slot");
    void persistWorld();
    renderAll();
    return;
  }

  if (action === "toggle-sound") {
    world.soundEnabled = !world.soundEnabled;
    sound.setEnabled(world.soundEnabled);
    if (world.soundEnabled) sound.play("gate_pass");
    void persistWorld();
    renderAll();
    return;
  }

  if (action === "toggle-bgm") {
    world.bgmEnabled = !world.bgmEnabled;
    sound.setBgmEnabled(world.bgmEnabled);
    if (!world.bgmEnabled) sound.play("step_tick");
    void persistWorld();
    renderAll();
    return;
  }

  if (action === "reset-world") {
    const lang = world.language;
    world = freshWorldState();
    world.language = lang;
    sound.setEnabled(world.soundEnabled);
    sound.setBgmEnabled(world.bgmEnabled);
    syncMissionBench("m01");
    currentTab = "foundry";
    sound.play("parchment_seal");
    void persistWorld();
    renderAll();
    return;
  }

  if (action === "open-save") {
    byId<HTMLDialogElement>("saveDialog").showModal();
    return;
  }

  if (action === "close-save") {
    byId<HTMLDialogElement>("saveDialog").close();
    return;
  }

  if (action === "export-save") {
    const blob = new Blob([JSON.stringify(world, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "agentic-foundry-save.json";
    a.click();
    URL.revokeObjectURL(url);
    sound.play("parchment_seal");
    return;
  }

  if (action === "import-save") {
    byId<HTMLInputElement>("saveUpload").click();
    return;
  }

  if (action.startsWith("jump-mission-") || action.startsWith("select-mission-")) {
    const mId = (action.startsWith("jump-mission-") ? action.slice(13) : action.slice(15)) as MissionId;
    syncMissionBench(mId);
    markBookExploredForMission(mId);
    currentTab = "workbench";
    sound.play("gear_slot");
    void persistWorld();
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (action === "next-mission") {
    const cur = getMission(world.activeMission);
    const next = MISSIONS.find((m) => m.order === cur.order + 1);
    if (next) {
      syncMissionBench(next.id);
      markBookExploredForMission(next.id);
      sound.play("gear_slot");
      void persistWorld();
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    return;
  }

  if (action.startsWith("indict-step-")) {
    const idx = Number(action.slice(12));
    const m = getMission(world.activeMission);
    pickedForensicIdx = idx;
    if (idx === m.culpritIndex) {
      if (!world.forensicSolved.includes(m.id)) {
        world.forensicSolved.push(m.id);
        void persistWorld();
      }
      sound.play("forensic_solved");
    } else {
      sound.play("chaos_breach");
    }
    renderAll();
    return;
  }

  if (action.startsWith("bench-slot-")) {
    const rest = action.slice(11);
    const dash = rest.indexOf("-");
    const slotKey = rest.slice(0, dash) as SlotKey;
    const val = rest.slice(dash + 1);
    benchConfig = { ...benchConfig, [slotKey]: val } as HarnessConfig;
    const m = getMission(world.activeMission);
    activeRun = simulateLoop(benchConfig, m.targetChaos, 5000 + m.order * 97, m);
    replayCursor = activeRun.frames.length - 1;
    deployNotice = null;
    sound.play("gear_slot");
    renderAll();
    return;
  }

  if (action === "bench-run-normal") {
    const m = getMission(world.activeMission);
    sound.play("anvil_strike");
    startReplay(simulateLoop(benchConfig, "none", 1000 + m.order * 37, m));
    return;
  }

  if (action === "bench-run-chaos") {
    const m = getMission(world.activeMission);
    sound.play("anvil_strike");
    startReplay(simulateLoop(benchConfig, m.targetChaos, 5000 + m.order * 97, m));
    return;
  }

  if (action === "bench-reset-broken") {
    const m = getMission(world.activeMission);
    benchConfig = { ...m.brokenConfig };
    activeRun = simulateLoop(benchConfig, m.targetChaos, 5000 + m.order * 97, m);
    replayCursor = activeRun.frames.length - 1;
    sound.play("parchment_seal");
    renderAll();
    return;
  }

  if (action === "quick-ship-station") {
    const m = getMission(world.activeMission);
    const qual = qualifiesMission(m, benchConfig);
    if (!qual.canQuickShip) return;
    world.deployments[m.id] = { ...benchConfig };
    world.deploymentModes[m.id] = "quick";
    markBookExploredForMission(m.id);
    world.empireTicks += 1;
    deployNotice = [
      `⚡ ${m.id.toUpperCase()} quick-shipped! Check the Overview tab as you progress to see how shortcuts add up.`,
      `⚡ ${m.id.toUpperCase()} 已凑合上线！多过几关后再回「关卡总览」看看前面埋的雷会带来什么影响。`,
    ];
    sound.play("chaos_breach");
    void persistWorld();
    renderAll();
    return;
  }

  if (action.startsWith("goto-phase-")) {
    const targetPhase = action.slice(11) as StagePhase;
    const m = getMission(world.activeMission);
    if (stagePhase === "learn" && targetPhase !== "learn" && !world.lessonsRead.includes(m.id)) {
      world.lessonsRead.push(m.id);
      void persistWorld();
    }
    stagePhase = targetPhase;
    sound.play("gear_slot");
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (action === "complete-lesson") {
    const m = getMission(world.activeMission);
    if (!world.lessonsRead.includes(m.id)) {
      world.lessonsRead.push(m.id);
      void persistWorld();
    }
    stagePhase = "practice";
    sound.play("gate_pass");
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (action === "ship-and-next") {
    const cur = getMission(world.activeMission);
    const qual = qualifiesMission(cur, benchConfig);
    if (qual.qualified) {
      world.deployments[cur.id] = { ...benchConfig };
      world.deploymentModes[cur.id] = "certified";
      if (!world.masteredMissions.includes(cur.id)) world.masteredMissions.push(cur.id);
      if (!world.lessonsRead.includes(cur.id)) world.lessonsRead.push(cur.id);
      markBookExploredForMission(cur.id);
      world.empireTicks += 1;
      sound.play("deploy_fanfare");
    } else {
      sound.play("gear_slot");
    }
    const next = MISSIONS.find((m) => m.order === cur.order + 1);
    if (next) {
      syncMissionBench(next.id, "learn");
      markBookExploredForMission(next.id);
      void persistWorld();
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    return;
  }

  if (action === "deploy-station") {
    const m = getMission(world.activeMission);
    const qual = qualifiesMission(m, benchConfig);
    if (!qual.qualified) return;
    if (!world.lessonsRead.includes(m.id)) {
      world.lessonsRead.push(m.id);
    }
    world.deployments[m.id] = { ...benchConfig };
    world.deploymentModes[m.id] = "certified";
    if (!world.masteredMissions.includes(m.id)) {
      world.masteredMissions.push(m.id);
    }
    markBookExploredForMission(m.id);
    world.empireTicks += 1;
    deployNotice = [
      `★ ${m.id.toUpperCase()} shipped cleanly! Ready for the next level.`,
      `★ ${m.id.toUpperCase()} 已稳妥上线！可以放心去玩下一关了。`,
    ];
    sound.play("deploy_fanfare");
    void persistWorld();
    renderAll();
    return;
  }

  if (action.startsWith("sandbox-slot-")) {
    const rest = action.slice(13);
    const dash = rest.indexOf("-");
    const slotKey = rest.slice(0, dash) as SlotKey;
    const val = rest.slice(dash + 1);
    sandboxConfig = { ...sandboxConfig, [slotKey]: val } as HarnessConfig;
    activeRun = simulateLoop(sandboxConfig, sandboxChaos, 7777);
    replayCursor = activeRun.frames.length - 1;
    sound.play("gear_slot");
    renderAll();
    return;
  }

  if (action.startsWith("sandbox-chaos-")) {
    sandboxChaos = action.slice(14) as ChaosVector;
    activeRun = simulateLoop(sandboxConfig, sandboxChaos, 7777);
    replayCursor = activeRun.frames.length - 1;
    sound.play("parchment_seal");
    renderAll();
    return;
  }

  if (action === "sandbox-preset-broken") {
    sandboxConfig = {
      ...getMission("m01").brokenConfig,
      autonomy: "vibe_raw",
      verificationGate: "none",
      securityWard: "gullible_open",
      maestroGovernance: "surrender_overload",
    };
    activeRun = simulateLoop(sandboxConfig, sandboxChaos, 7777);
    replayCursor = activeRun.frames.length - 1;
    sound.play("chaos_breach");
    renderAll();
    return;
  }

  if (action === "sandbox-preset-maestro") {
    sandboxConfig = { ...MASTER_REFERENCE_CONFIG };
    activeRun = simulateLoop(sandboxConfig, sandboxChaos, 7777);
    replayCursor = activeRun.frames.length - 1;
    sound.play("gate_pass");
    renderAll();
    return;
  }

  if (action === "sandbox-ignite") {
    sound.play("anvil_strike");
    startReplay(simulateLoop(sandboxConfig, sandboxChaos, 7777));
    return;
  }

  if (action.startsWith("jump-node-")) {
    const nodeId = action.slice(10);
    const idx = activeRun.frames.findIndex((f) => f.node === nodeId);
    if (idx >= 0) {
      stopReplay();
      replayCursor = idx;
      sound.play("step_tick");
      renderAll();
    }
    return;
  }

  if (action.startsWith("seek-frame-")) {
    stopReplay();
    replayCursor = Number(action.slice(11));
    sound.play("step_tick");
    renderAll();
    return;
  }

  if (action === "frame-prev") {
    stopReplay();
    replayCursor = Math.max(0, replayCursor - 1);
    sound.play("step_tick");
    renderAll();
    return;
  }

  if (action === "frame-next") {
    stopReplay();
    replayCursor = Math.min(activeRun.frames.length - 1, replayCursor + 1);
    sound.play("step_tick");
    renderAll();
    return;
  }

  if (action === "frame-play") {
    if (replayTimer) {
      stopReplay();
      renderAll();
    } else {
      startReplay(activeRun);
    }
    return;
  }

  if (action.startsWith("pick-fig-") || action.startsWith("codex-fig-")) {
    activeFigId = action.startsWith("pick-fig-") ? action.slice(9) : action.slice(10);
    if (!world.exploredBookKeys.includes(`fig:${activeFigId}`)) {
      world.exploredBookKeys.push(`fig:${activeFigId}`);
      void persistWorld();
    }
    sound.play("parchment_seal");
    renderAll();
    return;
  }

  if (action.startsWith("clinic-pick-")) {
    activeClinicQId = action.slice(12);
    clinicFeedback = null;
    sound.play("gear_slot");
    renderAll();
    return;
  }

  if (action.startsWith("triage-rx-")) {
    const rest = action.slice(10);
    const lastDash = rest.indexOf("-");
    const qId = rest.slice(0, lastDash);
    const rxId = rest.slice(lastDash + 1) as TriagePrescriptionId;
    const row = catalog.reviewQuestions.find((r) => r[0] === qId);
    if (!row) return;
    const expected = expectedPrescriptionForChapter(row[1]);
    if (rxId === expected) {
      if (!world.triageSolved.includes(qId)) {
        world.triageSolved.push(qId);
        void persistWorld();
      }
      clinicFeedback = {
        ok: true,
        text: [
          `✓ Spot on for ${row[1].toUpperCase()} Q${row[2]}! Click ${row[5].toUpperCase()} if you want to try this hands-on in the workshop.`,
          `✓ 答对了（${row[1].toUpperCase()} 第 ${row[2]} 题）！如果想亲手演练，点旁边的 ${row[5].toUpperCase()} 就能直接进对应关卡。`,
        ],
      };
      sound.play("forensic_solved");
    } else {
      const targetMeta = TRIAGE_PRESCRIPTIONS.find((p) => p.id === expected);
      clinicFeedback = {
        ok: false,
        text: [
          `✗ Not quite the main fix here. Hint: try "${targetMeta?.label[0] ?? expected}".`,
          `✗ 这道题的核心解法不太是这个。提示：看看「${targetMeta?.label[1] ?? expected}」。`,
        ],
      };
      sound.play("chaos_breach");
    }
    renderAll();
    return;
  }

  if (action.startsWith("codex-sub-")) {
    codexTab = action.slice(10) as CodexSubTab;
    sound.play("gear_slot");
    renderAll();
    return;
  }

  if (action === "mount-book-1" || action === "mount-book-2") {
    const slot = action.endsWith("1") ? "1" : "2";
    byId<HTMLInputElement>(`bookPicker${slot}`).click();
    return;
  }

  if (action === "unmount-book-1" || action === "unmount-book-2") {
    const slot: BookSlot = action.endsWith("1") ? 1 : 2;
    localBooks[slot] = null;
    void vaultBookCache(slot, null);
    renderAll();
    return;
  }

  if (action.startsWith("read-local-")) {
    const parts = action.slice(11).split("-");
    const slot = Number(parts[0]) as BookSlot;
    const xhtml = parts[1];
    const heading = decodeURIComponent(parts.slice(2).join("-"));
    const handle = localBooks[slot];
    if (handle) {
      openBookModal(`${handle.fileName} · ${heading}`, (body) => handle.renderUnit(xhtml, heading, body));
    }
    return;
  }

  if (action.startsWith("open-local-fig-")) {
    const rest = action.slice(15);
    const slot = Number(rest[0]) as BookSlot;
    const file = rest.slice(2);
    const handle = localBooks[slot];
    if (handle) {
      openBookModal(`${handle.fileName} · ${file}`, (body) => handle.renderImage(file, body));
    }
    return;
  }

  if (action === "close-book") {
    byId<HTMLDialogElement>("bookDialog").close();
  }
}

function wireBookPicker(slot: BookSlot): void {
  const input = byId<HTMLInputElement>(`bookPicker${slot}`);
  input.onchange = async () => {
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    try {
      const bytes = await file.arrayBuffer();
      localBooks[slot] = parseLocalBook(slot, file.name, bytes);
      await vaultBookCache(slot, { fileName: file.name, bytes });
      sound.play("gate_pass");
      renderAll();
    } catch {
      sound.play("chaos_breach");
    }
  };
}

async function boot(): Promise<void> {
  world = await loadWorld();
  sound.setEnabled(world.soundEnabled);
  sound.setBgmEnabled(world.bgmEnabled);
  syncMissionBench(world.activeMission);

  for (const slot of [1, 2] as const) {
    try {
      const cached = await vaultBookCache(slot);
      if (cached) {
        localBooks[slot] = parseLocalBook(slot, cached.fileName, cached.bytes);
      }
    } catch {
      // Ignore corrupt cache entry
    }
    wireBookPicker(slot);
  }

  const canvas = byId<HTMLCanvasElement>("foundryCanvas");
  sceneHandle = createFoundryScene(canvas);
  canvas.addEventListener("click", (ev) => {
    const hit = sceneHandle?.hitTest(ev.clientX, ev.clientY);
    if (!hit) return;
    if (hit.kind === "wing") {
      const tier = TIERS.find((t) => t.id === hit.tier);
      const firstMission = tier?.missions[0];
      if (firstMission) handleAction(`jump-mission-${firstMission}`);
    } else if (hit.kind === "node") {
      handleAction(`jump-node-${hit.nodeId}`);
    }
  });

  document.addEventListener("click", (ev) => {
    const target = (ev.target as HTMLElement | null)?.closest<HTMLElement>("[data-action]");
    if (target?.dataset.action) {
      handleAction(target.dataset.action);
    }
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.target instanceof HTMLInputElement || ev.target instanceof HTMLTextAreaElement) return;
    if (ev.key === "1") handleAction("tab-foundry");
    else if (ev.key === "2") handleAction("tab-workbench");
    else if (ev.key === "3") handleAction("tab-sandbox");
    else if (ev.key === "4") handleAction("tab-codex");
    else if (ev.key === "[") handleAction("frame-prev");
    else if (ev.key === "]") handleAction("frame-next");
  });

  byId<HTMLDialogElement>("bookDialog").onclose = () => {
    releaseModalMedia?.();
    releaseModalMedia = null;
    byId("bookDialogBody").replaceChildren();
  };

  byId<HTMLInputElement>("saveUpload").onchange = async (ev) => {
    const input = ev.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      world = restoreWorldState(JSON.parse(text));
      sound.setEnabled(world.soundEnabled);
      sound.setBgmEnabled(world.bgmEnabled);
      syncMissionBench(world.activeMission);
      await persistWorld();
      byId<HTMLDialogElement>("saveDialog").close();
      sound.play("deploy_fanfare");
      renderAll();
    } catch {
      sound.play("chaos_breach");
    }
  };

  await persistWorld();
  renderAll();

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    void navigator.serviceWorker.register("sw.js").catch(() => {});
  }
}

void boot();
