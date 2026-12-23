// Main UI controller for Grand Conservatory of Living Magic (SDF / SICPv2).

import { conservatoryAudio } from "./audio";
import {
  type BookData,
  type BookSection,
  type ExerciseSpec,
  type FigureEntry,
  type Labels,
  type LessonEntry,
  type ReaderMode,
  type SaveState,
  type WarmupLesson,
  WING_GATES,
  WING_ORDER,
  computeMetrics,
  errorAdviceKey,
  freshSave,
  isBookExerciseId,
  isSectionExercisesOpen,
  isWingCleared,
  isWingOpen,
  restoreSave,
} from "./engine";
import { chapterPrelude } from "./prelude";
import { type Result, run as runDirect } from "./scheme";
import { downloadJson, loadSave, persistSave } from "./store";
import {
  type VisualizerState,
  defaultVizState,
  renderCastleMapSvg,
  renderWingVisualizer,
} from "./visualizers";

const $ = <T extends HTMLElement = HTMLElement>(sel: string) => document.querySelector<T>(sel)!;
const esc = (v: unknown) =>
  String(v)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

let labels: Labels;
let book: BookData;
let figures: Record<string, FigureEntry>;
let lessons: Record<string, LessonEntry>;
let exercises: Record<string, ExerciseSpec>;
let warmup: WarmupLesson[];
let validSections = new Set<string>();

let state: SaveState = freshSave();
let view: "map" | "wing" | "warmup" | "catalog" | "sandbox" = "map";
let wingTab: "lesson" | "micro" | "exercises" | "evolution" = "lesson";
let activeExerciseId = "";
let warmupIdx = 0;
let warmupPredicted = false;
let warmupPredictMsg = "";
let microFeedback: { ok: boolean; text: string } | null = null;
let lastResult: Result | null = null;
let gradeFeedback: { ok: boolean; text: string; expected?: string; actual?: string } | null = null;
let hintLevel = 0;
let showSolution = false;
let showTrace = false;
let showBookDrawer = false;
let rubricChecks = [false, false, false];
let catalogFilter = "";
let sandboxChapter = "2";
let viz: VisualizerState = defaultVizState();
let noticeTimer = 0;

// Sandboxed Scheme Web Worker with timeout protection
let worker: Worker | null = null;
let evalCounter = 0;

function evalScheme(source: string, chapter?: string): Promise<Result> {
  if (typeof Worker === "undefined") {
    const prefix = chapter ? chapterPrelude(chapter) + "\n" : "";
    return Promise.resolve(runDirect(prefix + source, 150000));
  }
  const token = ++evalCounter;
  return new Promise((resolve) => {
    if (!worker) worker = new Worker("worker.js");
    const timer = window.setTimeout(() => {
      worker?.terminate();
      worker = null;
      if (token === evalCounter) {
        resolve({ value: "", output: "", frames: [], steps: 150000, error: "Step limit exceeded (timeout)" });
      }
    }, 2500);
    worker.onmessage = (ev: MessageEvent<Result>) => {
      window.clearTimeout(timer);
      if (token === evalCounter) resolve(ev.data);
    };
    worker.onerror = (err) => {
      window.clearTimeout(timer);
      worker?.terminate();
      worker = null;
      if (token === evalCounter) {
        resolve({ value: "", output: "", frames: [], steps: 0, error: err.message || "Worker error" });
      }
    };
    worker.postMessage({ source, chapter, limit: 150000 });
  });
}

function t(key: string): string {
  return labels[key]?.[state.lang] ?? key;
}

function pick(en: string, zh: string): string {
  return state.lang === 1 ? en : zh;
}

function notify(msg: string): void {
  const el = $("#notice");
  el.textContent = msg;
  el.classList.add("show");
  window.clearTimeout(noticeTimer);
  noticeTimer = window.setTimeout(() => el.classList.remove("show"), 4200);
}

function saveNow(): void {
  conservatoryAudio.configure({
    music: state.music,
    sfx: state.sfx,
    volume: state.volume,
    wing: state.wing,
  });
  void persistSave(state).catch(() => {});
}

function pushUnique(arr: string[], item: string): void {
  if (!arr.includes(item)) arr.push(item);
}

function sectionsInWing(wingId: string): BookSection[] {
  return book.sections.filter((s) => s.chapter === wingId);
}

function exerciseIdsInSection(secId: string): string[] {
  return Object.keys(exercises)
    .filter((id) => exercises[id].section === secId && exercises[id].kind !== "evolution")
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

function evolutionIdForWing(wingId: string): string | null {
  const id = "E" + wingId;
  return exercises[id] ? id : null;
}

function currentSection(): BookSection {
  return book.sections.find((s) => s.id === state.section) ?? book.sections[0];
}

function draftKey(): string {
  if (view === "warmup") return "warmup:" + warmup[warmupIdx].id;
  if (view === "sandbox") return "sandbox:" + sandboxChapter;
  if (wingTab === "lesson") return "demo:" + state.section;
  if (wingTab === "evolution") return "ex:" + (evolutionIdForWing(state.wing) ?? "");
  return "ex:" + activeExerciseId;
}

function defaultEditorCode(): string {
  if (view === "warmup") return warmup[warmupIdx].starter;
  if (view === "sandbox") return lessons[sectionsInWing(sandboxChapter)[0]?.id ?? "2.1"]?.demo ?? "(+ 1 2)";
  if (wingTab === "lesson") return lessons[state.section]?.demo ?? "(+ 1 2)";
  if (wingTab === "evolution") {
    const eid = evolutionIdForWing(state.wing);
    return eid ? exercises[eid].starter : "";
  }
  return exercises[activeExerciseId]?.starter ?? "";
}

function currentCode(): string {
  return state.drafts[draftKey()] ?? defaultEditorCode();
}

function openWing(wingId: string, sectionId?: string, exId?: string): void {
  if (!isWingOpen(state, wingId)) {
    conservatoryAudio.play("error");
    notify(t("lockedWing"));
    return;
  }
  state.wing = wingId;
  const secs = sectionsInWing(wingId);
  state.section = sectionId && secs.some((s) => s.id === sectionId) ? sectionId : secs[0].id;
  view = "wing";
  microFeedback = null;
  lastResult = null;
  gradeFeedback = null;
  hintLevel = 0;
  showSolution = false;
  showTrace = false;
  rubricChecks = [false, false, false];
  if (exId && exercises[exId]) {
    if (exercises[exId].kind === "evolution") {
      wingTab = "evolution";
      activeExerciseId = exId;
    } else if (isSectionExercisesOpen(state, state.section)) {
      wingTab = "exercises";
      activeExerciseId = exId;
    } else {
      wingTab = "lesson";
      activeExerciseId = exId;
      notify(t("lockedExercises"));
    }
  } else {
    wingTab = "lesson";
    activeExerciseId = exerciseIdsInSection(state.section)[0] ?? "";
  }
  conservatoryAudio.play("page");
  saveNow();
  render();
  window.scrollTo(0, 0);
}

function renderHeader(): void {
  document.documentElement.lang = state.lang === 1 ? "en" : "zh-CN";
  document.title = t("title");
  $("header").innerHTML = `
    <div class="brand" data-act="nav:map" role="button" tabindex="0">
      <img src="icon.svg" alt="" width="34" height="34"/>
      <div>
        <div class="brand-title">${esc(t("title"))}</div>
        <div class="brand-sub">${esc(t("subtitle"))}</div>
      </div>
    </div>
    <nav class="main-nav">
      <button type="button" data-act="nav:map" class="${view === "map" ? "active" : ""}">${esc(t("navMap"))}</button>
      <button type="button" data-act="nav:warmup" class="${view === "warmup" ? "active" : ""}">${esc(t("navWarmup"))}</button>
      <button type="button" data-act="nav:catalog" class="${view === "catalog" ? "active" : ""}">${esc(t("navCatalog"))}</button>
      <button type="button" data-act="nav:sandbox" class="${view === "sandbox" ? "active" : ""}">${esc(t("navSandbox"))}</button>
    </nav>
    <div class="tool-bar">
      <button type="button" class="chip ${state.free ? "chip-free" : ""}" data-act="toggle:free">${esc(t(state.free ? "modeFree" : "modeStory"))}</button>
      <button type="button" data-act="toggle:lang">${esc(t("langToggle"))}</button>
      <button type="button" data-act="toggle:tips">${esc(t(state.tips ? "hideHelp" : "help"))}</button>
      <button type="button" data-act="open:settings">&#9881; ${esc(t("settings"))}</button>
    </div>`;
}

function renderFooter(): void {
  const m = computeMetrics(state, book, exercises);
  const meter = (val: number, max: number, label: string) =>
    `<div class="meter"><span>${esc(label)}</span><b>${val} / ${max}</b><progress value="${val}" max="${max}"></progress></div>`;
  $("footer").innerHTML = `
    <div class="meters">
      ${meter(m.wingsCleared, m.wingsTotal, t("metricWings"))}
      ${meter(m.sectionsRead, m.sectionsTotal, t("metricLessons"))}
      ${meter(m.bookDone, m.bookTotal, t("metricBookEx"))}
      ${meter(m.autoMastered, m.autoTotal, t("metricAuto"))}
      ${meter(m.originalsDone, m.originalsTotal, t("metricOriginals"))}
    </div>
    <a class="credits-link" href="credits.txt" target="_blank" rel="noopener">${esc(t("credits"))} &#8599;</a>`;
}

function renderReaderDrawer(textEn: string, textZh: string, figIds: string[] = []): string {
  const modeBtns = ([1, 0, 2] as ReaderMode[])
    .map((m) => {
      const k = m === 1 ? "readerEn" : m === 0 ? "readerZh" : "readerBoth";
      return `<button type="button" class="viz-btn ${state.reader === m ? "active" : ""}" data-act="reader:${m}">${esc(t(k))}</button>`;
    })
    .join("");
  const figHtml = figIds
    .map((fid) => figures[fid])
    .filter((f) => f && f.dataUrl)
    .map(
      (f) => `<figure class="book-fig"><img src="${f.dataUrl}" alt="${esc(f.captionEn)}"/><figcaption>${esc(pick(f.captionEn, f.captionZh))}</figcaption></figure>`,
    )
    .join("");
  const formatParas = (txt: string) =>
    txt
      .split(/\n\n+/)
      .map((p) => (p.startsWith("### ") ? `<h4>${esc(p.slice(4))}</h4>` : `<p>${esc(p)}</p>`))
      .join("");
  const body =
    state.reader === 1
      ? `<div class="reader-col">${formatParas(textEn)}</div>`
      : state.reader === 0
        ? `<div class="reader-col">${formatParas(textZh)}</div>`
        : `<div class="reader-split"><div class="reader-col">${formatParas(textEn)}</div><div class="reader-col">${formatParas(textZh)}</div></div>`;
  return `
    <details class="book-drawer" ${showBookDrawer ? "open" : ""}>
      <summary data-act="toggle:drawer">${esc(t("bookDrawer"))}</summary>
      <div class="reader-bar">
        <div class="viz-controls">${modeBtns}</div>
        <div class="mt-note">${esc(t("mtNotice"))}</div>
      </div>
      ${figHtml}
      ${body}
    </details>`;
}

function renderEditorPanel(chapter: string, canGrade: boolean): string {
  const code = currentCode();
  const traceHtml =
    showTrace && lastResult && lastResult.frames.length
      ? `<div class="trace-box"><b>${esc(t("traceToggle"))} (${lastResult.steps} steps, showing first ${lastResult.frames.length}):</b><pre>${esc(lastResult.frames.slice(0, 60).join("\n"))}</pre></div>`
      : "";
  const resultHtml = lastResult
    ? `<div class="output-box ${lastResult.error ? "is-err" : "is-ok"}">
         <div><b>${lastResult.error ? "Error:" : "Result:"}</b> <code>${esc(lastResult.error ?? lastResult.value)}</code> <span class="steps-tag">(${lastResult.steps} steps)</span></div>
         ${lastResult.output ? `<pre class="stdout">${esc(lastResult.output)}</pre>` : ""}
         ${lastResult.error ? `<div class="advice-line">${esc(t(errorAdviceKey(lastResult.error)))}</div>` : ""}
       </div>`
    : "";
  const gradeHtml = gradeFeedback
    ? `<div class="grade-banner ${gradeFeedback.ok ? "is-ok" : "is-err"}">
         <b>${esc(gradeFeedback.text)}</b>
         ${gradeFeedback.expected ? `<div class="grade-diff">Expected: <code>${esc(gradeFeedback.expected)}</code> | Got: <code>${esc(gradeFeedback.actual ?? "")}</code></div>` : ""}
       </div>`
    : "";
  return `
    <div class="editor-panel">
      <div class="editor-head">
        <span class="prelude-badge">Scheme Sandbox &middot; Ch ${esc(chapter)} Prelude</span>
        <div class="editor-actions">
          <button type="button" class="btn-primary" data-act="run">${esc(t("runCode"))}</button>
          ${canGrade ? `<button type="button" class="btn-gold" data-act="grade">${esc(t("gradeCode"))}</button>` : ""}
          <button type="button" data-act="reset-code">${esc(t("resetCode"))}</button>
          <button type="button" data-act="toggle:trace">${esc(t("traceToggle"))}</button>
        </div>
      </div>
      <textarea id="code-editor" spellcheck="false" rows="8">${esc(code)}</textarea>
      ${gradeHtml}
      ${resultHtml}
      ${traceHtml}
    </div>`;
}

function renderMapView(): string {
  const wingTitles: Record<string, string> = {};
  for (const w of WING_ORDER) wingTitles[w] = t(`wing${w}Name`);
  const selWing = state.wing;
  const open = isWingOpen(state, selWing);
  const cleared = isWingCleared(state, selWing);
  const gates = WING_GATES[selWing] ?? [];
  const secs = sectionsInWing(selWing);
  const gateChips = gates
    .map((gid) => {
      const done = state.mastered.includes(gid);
      return `<span class="gate-chip ${done ? "done" : ""}">${done ? "&#10003;" : "&#9675;"} ${esc(gid)}</span>`;
    })
    .join("");
  const secLinks = secs
    .map((s) => {
      const l = lessons[s.id];
      const passed = state.microsPassed.includes(s.id);
      const exCount = exerciseIdsInSection(s.id).length;
      return `<button type="button" class="sec-pill ${passed ? "done" : ""}" data-act="open-sec:${esc(s.id)}">
        <span>${passed ? "&#10003; " : ""}${esc(pick(l.titleEn, l.titleZh))}</span>
        <small>${exCount ? exCount + " ex" : "concept"}</small>
      </button>`;
    })
    .join("");

  return `
    ${state.tips ? `<div class="mentor-bar"><b>&#10022; Mentor:</b> ${esc(t("mentorWelcome"))}</div>` : ""}
    <div class="map-layout">
      <div class="castle-stage">
        ${renderCastleMapSvg(state, wingTitles)}
        <div class="warmup-strip">
          <button type="button" class="btn-gold" data-act="nav:warmup">&#9733; ${esc(t("startWarmup"))} (${state.warmupDone.length}/${warmup.length})</button>
          <button type="button" class="btn-primary" data-act="enter-wing:${esc(selWing)}">${esc(t("enterWing"))} &rarr;</button>
        </div>
      </div>
      <aside class="wing-card">
        <div class="wing-card-head">
          <span class="status-pill ${cleared ? "done" : open ? "open" : "locked"}">${esc(t(cleared ? "statusMastered" : open ? "statusOpen" : "statusLocked"))}</span>
          <h2>${esc(t(`wing${selWing}Name`))}</h2>
          <p>${esc(t(`wing${selWing}Desc`))}</p>
        </div>
        ${gates.length ? `<div class="gates-box"><b>Main Quests to Unlock Next Wing:</b><div class="gate-list">${gateChips}</div></div>` : ""}
        <div class="sec-list">${secLinks}</div>
        <button type="button" class="btn-primary full-w" data-act="enter-wing:${esc(selWing)}">${esc(t("enterWing"))} &rarr;</button>
      </aside>
    </div>`;
}

function renderWarmupView(): string {
  const w = warmup[warmupIdx];
  const isDone = state.warmupDone.includes(w.id);
  const pills = warmup
    .map(
      (item, idx) =>
        `<button type="button" class="tab-pill ${idx === warmupIdx ? "active" : ""} ${state.warmupDone.includes(item.id) ? "done" : ""}" data-act="warmup-idx:${idx}">
          ${state.warmupDone.includes(item.id) ? "&#10003; " : ""}${idx + 1}. ${esc(pick(item.titleEn, item.titleZh))}
        </button>`,
    )
    .join("");
  const choices = w.predictChoices
    .map(
      (c, idx) =>
        `<button type="button" class="choice-btn" data-act="warmup-predict:${idx}"><code>${esc(c)}</code></button>`,
    )
    .join("");
  return `
    <div class="warmup-layout">
      <div class="rail">${pills}</div>
      <section class="stage-card">
        <span class="status-pill ${isDone ? "done" : "open"}">${esc(t(isDone ? "statusMastered" : "statusOpen"))}</span>
        <h2>${esc(pick(w.titleEn, w.titleZh))}</h2>
        <p class="lead">${esc(pick(w.introEn, w.introZh))}</p>
        <div class="micro-card">
          <h3>Step 1: Predict Before Running</h3>
          <pre class="code-box">${esc(w.demo)}</pre>
          <div class="choice-row">${choices}</div>
          ${warmupPredictMsg ? `<p class="micro-msg ${warmupPredicted ? "is-ok" : "is-err"}">${esc(warmupPredictMsg)}</p>` : ""}
        </div>
        <div class="micro-card">
          <h3>Step 2: Cast Your Own Spell</h3>
          <p>${esc(pick(w.promptEn, w.promptZh))}</p>
          ${renderEditorPanel("1", true)}
          <div class="hint-row">
            <button type="button" data-act="warmup-hint">${esc(t("hintBtn"))}</button>
            <button type="button" data-act="toggle:solution">${esc(t(showSolution ? "hideSolution" : "showSolution"))}</button>
          </div>
          ${hintLevel > 0 ? `<div class="hint-box">${esc(pick(w.hintEn, w.hintZh))}</div>` : ""}
          ${showSolution ? `<pre class="sol-box">${esc(w.solution)}</pre>` : ""}
        </div>
      </section>
    </div>`;
}

function renderExerciseBody(exId: string): string {
  const ex = exercises[exId];
  if (!ex) return `<p>No exercises in this section.</p>`;
  const isDone = state.done.includes(exId);
  const isMastered = state.mastered.includes(exId);
  const badgeKey =
    ex.kind === "auto"
      ? "badgeAuto"
      : ex.kind === "design"
        ? "badgeDesign"
        : ex.kind === "original"
          ? "badgeOriginal"
          : "badgeEvolution";
  const diffKey = `diff${ex.difficulty}`;
  const secObj = book.sections.find((s) => s.exercises[exId]);
  const bookEx = secObj?.exercises[exId];

  if (ex.kind === "design") {
    const rubrics = pick((ex.rubricEn ?? []).join("\n"), (ex.rubricZh ?? []).join("\n")).split("\n");
    const checksHtml = rubrics
      .map(
        (txt, i) =>
          `<label class="rubric-item"><input type="checkbox" data-rubric="${i}" ${rubricChecks[i] ? "checked" : ""}/> <span>${esc(txt)}</span></label>`,
      )
      .join("");
    const savedNote = state.notes[exId] ?? "";
    return `
      <div class="ex-header">
        <span class="kind-badge ${ex.kind}">${esc(t(badgeKey))}</span>
        <span class="diff-badge d${ex.difficulty}">${esc(t(diffKey))}</span>
        <span class="status-pill ${isDone ? "done" : "open"}">${esc(t(isDone ? "statusDone" : "statusOpen"))}</span>
      </div>
      <h3>${esc(exId)} &middot; ${esc(pick(ex.titleEn, ex.titleZh))}</h3>
      <p class="lead">${esc(pick(ex.storyEn, ex.storyZh))}</p>
      ${renderEditorPanel(ex.chapter, false)}
      <div class="rubric-box">
        <p><b>${esc(t("rubricPrompt"))}</b></p>
        ${checksHtml}
        <textarea id="design-note" rows="3" placeholder="Write your key architectural takeaway...">${esc(savedNote)}</textarea>
        <div class="hint-row">
          <button type="button" class="btn-gold" data-act="complete-design">${esc(t("completeDesign"))}</button>
          <button type="button" data-act="toggle:solution">${esc(t(showSolution ? "hideSolution" : "showSolution"))}</button>
        </div>
        ${showSolution ? `<div class="hint-box"><b>Architectural Notes:</b> ${esc(pick(ex.discussionEn ?? "", ex.discussionZh ?? ""))}</div>` : ""}
      </div>
      ${bookEx ? renderReaderDrawer(bookEx.textEn, bookEx.textZh) : ""}`;
  }

  const hints = state.lang === 1 ? (ex.hintsEn ?? []) : (ex.hintsZh ?? []);
  const shownHints = hints
    .slice(0, hintLevel)
    .map((h, i) => `<div class="hint-box"><b>${esc(t("hintBtn"))} ${i + 1}:</b> ${esc(h)}</div>`)
    .join("");
  return `
    <div class="ex-header">
      <span class="kind-badge ${ex.kind}">${esc(t(badgeKey))}</span>
      <span class="diff-badge d${ex.difficulty}">${esc(t(diffKey))}</span>
      <span class="status-pill ${isMastered ? "done" : "open"}">${esc(t(isMastered ? "statusMastered" : "statusOpen"))}</span>
    </div>
    <h3>${esc(exId)} &middot; ${esc(pick(ex.titleEn, ex.titleZh))}</h3>
    <p class="lead">${esc(pick(ex.storyEn, ex.storyZh))}</p>
    <div class="contract-line"><b>Test Harness:</b> <code>${esc(ex.test ?? "")}</code> &rArr; <code>${esc(ex.expected ?? "")}</code></div>
    ${renderEditorPanel(ex.chapter, true)}
    <div class="hint-row">
      <button type="button" data-act="next-hint">${esc(t("hintBtn"))} (${Math.min(hintLevel, hints.length)}/${hints.length})</button>
      <button type="button" data-act="toggle:solution">${esc(t(showSolution ? "hideSolution" : "showSolution"))}</button>
    </div>
    ${shownHints}
    ${showSolution ? `<pre class="sol-box">${esc(ex.solution ?? "")}</pre>` : ""}
    ${bookEx ? renderReaderDrawer(bookEx.textEn, bookEx.textZh) : ""}`;
}

function renderWingView(): string {
  const sec = currentSection();
  const lesson = lessons[sec.id];
  const wingSecs = sectionsInWing(state.wing);
  const exIds = exerciseIdsInSection(sec.id);
  const evoId = evolutionIdForWing(state.wing);
  const exOpen = isSectionExercisesOpen(state, sec.id);

  const railSecs = wingSecs
    .map((s) => {
      const l = lessons[s.id];
      const passed = state.microsPassed.includes(s.id);
      return `<button type="button" class="tab-pill ${s.id === sec.id && wingTab !== "evolution" ? "active" : ""} ${passed ? "done" : ""}" data-act="pick-sec:${esc(s.id)}">
        ${passed ? "&#10003; " : ""}${esc(pick(l.titleEn, l.titleZh))}
      </button>`;
    })
    .join("");

  const evoBtn = evoId
    ? `<button type="button" class="tab-pill evo-pill ${wingTab === "evolution" ? "active" : ""} ${state.mastered.includes(evoId) ? "done" : ""}" data-act="pick-evo:${esc(evoId)}">
        &#9889; ${esc(t("tabEvolution"))} (${esc(evoId)})
      </button>`
    : "";

  let stageHtml = "";
  if (wingTab === "lesson") {
    const takeaways = (state.lang === 1 ? lesson.takeawaysEn : lesson.takeawaysZh)
      .map((item) => `<li>${esc(item)}</li>`)
      .join("");
    const demoDone = state.demosRun.includes(sec.id);
    stageHtml = `
      <p class="lead">${esc(pick(lesson.summaryEn, lesson.summaryZh))}</p>
      <ul class="takeaways">${takeaways}</ul>
      ${renderWingVisualizer(state.wing, viz, state.lang)}
      <div class="demo-block">
        <div class="demo-head"><b>Interactive Book Example</b> ${demoDone ? `<span class="status-pill done">&#10003; Ran</span>` : ""}</div>
        ${renderEditorPanel(sec.chapter, false)}
      </div>
      <div class="next-row">
        <button type="button" class="btn-gold" data-act="tab:micro">${esc(t("tabMicro"))} &rarr;</button>
      </div>
      ${renderReaderDrawer(sec.textEn, sec.textZh, sec.figures)}`;
  } else if (wingTab === "micro") {
    const m = lesson.micro;
    const passed = state.microsPassed.includes(sec.id);
    const choices = m.choices
      .map(
        (c, i) => `<button type="button" class="choice-btn" data-act="micro-ans:${i}"><code>${esc(c)}</code></button>`,
      )
      .join("");
    stageHtml = `
      <div class="micro-card">
        <span class="status-pill ${passed ? "done" : "open"}">${esc(t(passed ? "statusMastered" : "statusOpen"))}</span>
        <h3>${esc(pick(m.promptEn, m.promptZh))}</h3>
        <pre class="code-box">${esc(lesson.demo)}</pre>
        <div class="choice-row">${choices}</div>
        ${microFeedback ? `<p class="micro-msg ${microFeedback.ok ? "is-ok" : "is-err"}">${esc(microFeedback.text)}</p>` : ""}
        ${passed && exIds.length ? `<div class="next-row"><button type="button" class="btn-gold" data-act="tab:exercises">${esc(t("tabExercises"))} (${exIds.length}) &rarr;</button></div>` : ""}
      </div>`;
  } else if (wingTab === "exercises") {
    if (!exOpen) {
      stageHtml = `<div class="lock-card"><p>${esc(t("lockedExercises"))}</p><button type="button" class="btn-primary" data-act="tab:lesson">${esc(t("tabLesson"))}</button></div>`;
    } else if (!exIds.length) {
      stageHtml = `<div class="lock-card"><p>This section is conceptual (0 exercises). Continue to the next section or Wing Evolution Trial!</p></div>`;
    } else {
      if (!exIds.includes(activeExerciseId)) activeExerciseId = exIds[0];
      const exChips = exIds
        .map((eid) => {
          const done = state.done.includes(eid);
          return `<button type="button" class="ex-chip ${eid === activeExerciseId ? "active" : ""} ${done ? "done" : ""}" data-act="pick-ex:${esc(eid)}">${done ? "&#10003; " : ""}${esc(eid)}</button>`;
        })
        .join("");
      stageHtml = `<div class="ex-chip-bar">${exChips}</div>${renderExerciseBody(activeExerciseId)}`;
    }
  } else if (wingTab === "evolution" && evoId) {
    stageHtml = renderExerciseBody(evoId);
  }

  return `
    ${state.tips ? `<div class="mentor-bar"><b>&#10022; Mentor:</b> ${esc(t(wingTab === "exercises" || wingTab === "evolution" ? "mentorExercise" : "mentorLesson"))}</div>` : ""}
    <div class="wing-layout">
      <aside class="rail">
        <div class="rail-title">${esc(t(`wing${state.wing}Name`))}</div>
        ${railSecs}
        ${evoBtn}
      </aside>
      <section class="stage-card">
        <div class="stage-top">
          <h2>${esc(pick(lesson.titleEn, lesson.titleZh))}</h2>
          <div class="step-tabs">
            <button type="button" class="${wingTab === "lesson" ? "active" : ""}" data-act="tab:lesson">${esc(t("tabLesson"))}</button>
            <button type="button" class="${wingTab === "micro" ? "active" : ""}" data-act="tab:micro">${esc(t("tabMicro"))}</button>
            <button type="button" class="${wingTab === "exercises" ? "active" : ""}" data-act="tab:exercises">${esc(t("tabExercises"))} (${exIds.length})</button>
            ${evoId ? `<button type="button" class="${wingTab === "evolution" ? "active" : ""}" data-act="tab:evolution">${esc(t("tabEvolution"))}</button>` : ""}
          </div>
        </div>
        ${stageHtml}
      </section>
    </div>`;
}

function renderCatalogView(): string {
  const q = catalogFilter.trim().toLowerCase();
  const rows = book.sections
    .map((sec) => {
      const l = lessons[sec.id];
      const exIds = Object.keys(exercises)
        .filter((id) => exercises[id].section === sec.id)
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
      const matchesSec =
        !q ||
        sec.id.toLowerCase().includes(q) ||
        l.titleEn.toLowerCase().includes(q) ||
        l.titleZh.toLowerCase().includes(q) ||
        exIds.some((id) => id.toLowerCase().includes(q) || exercises[id].titleEn.toLowerCase().includes(q) || exercises[id].titleZh.toLowerCase().includes(q));
      if (!matchesSec) return "";
      const chips = exIds
        .map((eid) => {
          const ex = exercises[eid];
          const done = state.done.includes(eid);
          const cls = ex.kind === "original" ? "orig" : ex.kind === "evolution" ? "evo" : ex.kind === "design" ? "des" : "auto";
          return `<button type="button" class="cat-ex ${cls} ${done ? "done" : ""}" data-act="jump-ex:${esc(sec.chapter)}:${esc(sec.id)}:${esc(eid)}">${done ? "&#10003; " : ""}${esc(eid)} &middot; ${esc(pick(ex.titleEn, ex.titleZh))}</button>`;
        })
        .join("");
      return `<div class="cat-row">
        <div class="cat-sec">
          <button type="button" class="cat-sec-btn" data-act="open-sec:${esc(sec.id)}">${esc(pick(l.titleEn, l.titleZh))}</button>
          <small>${sec.subsections.length} subsections &middot; ${Object.keys(sec.exercises).length} book ex</small>
        </div>
        <div class="cat-chips">${chips || "<span class='muted'>Concept section</span>"}</div>
      </div>`;
    })
    .join("");
  return `
    <div class="catalog-card">
      <div class="catalog-head">
        <h2>${esc(t("navCatalog"))}</h2>
        <input id="cat-search" type="search" value="${esc(catalogFilter)}" placeholder="Search chapter, section, or exercise (e.g. 4.10, amb, trie)..."/>
      </div>
      <div class="cat-list">${rows}</div>
    </div>`;
}

function renderSandboxView(): string {
  const opts = ["1", "2", "3", "4", "5", "6", "7", "8"]
    .map((c) => `<option value="${c}" ${sandboxChapter === c ? "selected" : ""}>Chapter ${c} Prelude</option>`)
    .join("");
  return `
    <div class="stage-card">
      <div class="sandbox-head">
        <h2>${esc(t("navSandbox"))}</h2>
        <select id="sandbox-prelude">${opts}</select>
      </div>
      <p class="lead">Experiment freely with the extended SDF Scheme runtime: combinators, generic dispatch, pattern matching, unification, call/cc, amb, layering, and propagators.</p>
      ${renderEditorPanel(sandboxChapter, false)}
    </div>`;
}

function renderSettingsDialog(): void {
  const dlg = $<HTMLDialogElement>("#settings-dialog");
  dlg.innerHTML = `
    <div class="dlg-box">
      <h3>${esc(t("settings"))}</h3>
      <div class="dlg-row">
        <button type="button" data-act="toggle:music">${esc(t(state.music ? "bgmOn" : "bgmOff"))}</button>
        <button type="button" data-act="toggle:sfx">${esc(t(state.sfx ? "sfxOn" : "sfxOff"))}</button>
      </div>
      <label class="vol-row">${esc(t("volume"))}: <input id="vol-slider" type="range" min="0" max="1" step="0.05" value="${state.volume}"/></label>
      <div class="dlg-row">
        <button type="button" data-act="export-save">${esc(t("exportSave"))}</button>
        <label class="file-btn">${esc(t("importSave"))}<input id="import-file" type="file" accept="application/json" hidden/></label>
      </div>
      <div class="dlg-row">
        <button type="button" class="btn-danger" data-act="reset-save">${esc(t("resetSave"))}</button>
        <button type="button" class="btn-primary" data-act="close:settings">${esc(t("close"))}</button>
      </div>
    </div>`;
}

function render(): void {
  renderHeader();
  const main = $("main");
  if (view === "map") main.innerHTML = renderMapView();
  else if (view === "warmup") main.innerHTML = renderWarmupView();
  else if (view === "wing") main.innerHTML = renderWingView();
  else if (view === "catalog") main.innerHTML = renderCatalogView();
  else main.innerHTML = renderSandboxView();
  renderFooter();
}

async function handleRun(): Promise<void> {
  conservatoryAudio.play("cast");
  const editor = document.querySelector<HTMLTextAreaElement>("#code-editor");
  const src = editor ? editor.value : currentCode();
  state.drafts[draftKey()] = src;
  const ch =
    view === "warmup"
      ? "1"
      : view === "sandbox"
        ? sandboxChapter
        : wingTab === "evolution"
          ? state.wing
          : currentSection().chapter;
  lastResult = await evalScheme(src, ch);
  gradeFeedback = null;
  if (!lastResult.error && view === "wing" && wingTab === "lesson") {
    pushUnique(state.demosRun, state.section);
    conservatoryAudio.play("success");
  } else if (lastResult.error) {
    conservatoryAudio.play("error");
  }
  saveNow();
  render();
}

async function handleGrade(): Promise<void> {
  conservatoryAudio.play("cast");
  const editor = document.querySelector<HTMLTextAreaElement>("#code-editor");
  const src = editor ? editor.value : currentCode();
  state.drafts[draftKey()] = src;

  if (view === "warmup") {
    const w = warmup[warmupIdx];
    if (w.cases) {
      for (const [varName, val, expected] of w.cases) {
        const res = await evalScheme(`(define ${varName} ${val})\n${src}`, "1");
        lastResult = res;
        if (res.error || res.value !== expected) {
          gradeFeedback = { ok: false, text: t("failMsg"), expected, actual: res.error ?? res.value };
          conservatoryAudio.play("error");
          saveNow();
          render();
          return;
        }
      }
      gradeFeedback = { ok: true, text: t("passMsg") };
      pushUnique(state.warmupDone, w.id);
      conservatoryAudio.play("success");
      saveNow();
      render();
      return;
    }
    const res = await evalScheme(`${src}\n${w.test ?? ""}`, "1");
    lastResult = res;
    const ok = !res.error && res.value === w.expected;
    gradeFeedback = ok
      ? { ok: true, text: t("passMsg") }
      : { ok: false, text: t("failMsg"), expected: w.expected, actual: res.error ?? res.value };
    if (ok) {
      pushUnique(state.warmupDone, w.id);
      conservatoryAudio.play("success");
    } else {
      conservatoryAudio.play("error");
    }
    saveNow();
    render();
    return;
  }

  const exId = wingTab === "evolution" ? (evolutionIdForWing(state.wing) ?? "") : activeExerciseId;
  const ex = exercises[exId];
  if (!ex || ex.kind === "design") return;
  const wasCleared = isWingCleared(state, ex.chapter);
  const res = await evalScheme(`${src}\n${ex.test ?? ""}`, ex.chapter);
  lastResult = res;
  const ok = !res.error && res.value === ex.expected;
  if (ok) {
    pushUnique(state.mastered, exId);
    pushUnique(state.done, exId);
    gradeFeedback = { ok: true, text: t("passMsg") };
    const nowCleared = isWingCleared(state, ex.chapter);
    conservatoryAudio.play(!wasCleared && nowCleared ? "unlock" : "success");
    if (isBookExerciseId(exId) || ex.kind === "evolution") {
      notify(t("passMsg"));
    }
  } else {
    gradeFeedback = {
      ok: false,
      text: t("failMsg"),
      expected: ex.expected,
      actual: res.error ?? res.value,
    };
    conservatoryAudio.play("error");
  }
  saveNow();
  render();
}

function handleAction(act: string): void {
  conservatoryAudio.unlock();
  if (act.startsWith("nav:")) {
    view = act.slice(4) as typeof view;
    lastResult = null;
    gradeFeedback = null;
    hintLevel = 0;
    showSolution = false;
    conservatoryAudio.play("page");
    render();
    return;
  }
  if (act === "toggle:free") {
    state.free = !state.free;
    conservatoryAudio.play("gear");
    saveNow();
    render();
    return;
  }
  if (act === "toggle:lang") {
    state.lang = state.lang === 1 ? 0 : 1;
    conservatoryAudio.play("page");
    saveNow();
    render();
    return;
  }
  if (act === "toggle:tips") {
    state.tips = !state.tips;
    saveNow();
    render();
    return;
  }
  if (act === "open:settings") {
    renderSettingsDialog();
    $<HTMLDialogElement>("#settings-dialog").showModal();
    return;
  }
  if (act === "close:settings") {
    $<HTMLDialogElement>("#settings-dialog").close();
    return;
  }
  if (act === "toggle:music") {
    state.music = !state.music;
    saveNow();
    renderSettingsDialog();
    return;
  }
  if (act === "toggle:sfx") {
    state.sfx = !state.sfx;
    saveNow();
    renderSettingsDialog();
    return;
  }
  if (act === "export-save") {
    downloadJson("sdf-conservatory-save.json", state);
    notify(t("saveExported"));
    return;
  }
  if (act === "reset-save") {
    state = freshSave();
    saveNow();
    $<HTMLDialogElement>("#settings-dialog").close();
    view = "map";
    render();
    return;
  }
  if (act.startsWith("enter-wing:")) {
    openWing(act.slice("enter-wing:".length));
    return;
  }
  if (act.startsWith("open-sec:")) {
    const sid = act.slice("open-sec:".length);
    const sec = book.sections.find((s) => s.id === sid);
    if (sec) openWing(sec.chapter, sec.id);
    return;
  }
  if (act.startsWith("pick-sec:")) {
    state.section = act.slice("pick-sec:".length);
    wingTab = "lesson";
    activeExerciseId = exerciseIdsInSection(state.section)[0] ?? "";
    microFeedback = null;
    lastResult = null;
    gradeFeedback = null;
    hintLevel = 0;
    showSolution = false;
    conservatoryAudio.play("page");
    saveNow();
    render();
    return;
  }
  if (act.startsWith("pick-evo:")) {
    wingTab = "evolution";
    activeExerciseId = act.slice("pick-evo:".length);
    lastResult = null;
    gradeFeedback = null;
    hintLevel = 0;
    showSolution = false;
    conservatoryAudio.play("shift");
    render();
    return;
  }
  if (act.startsWith("tab:")) {
    wingTab = act.slice(4) as typeof wingTab;
    lastResult = null;
    gradeFeedback = null;
    hintLevel = 0;
    showSolution = false;
    if (wingTab === "evolution") {
      activeExerciseId = evolutionIdForWing(state.wing) ?? "";
      conservatoryAudio.play("shift");
    } else {
      conservatoryAudio.play("page");
    }
    render();
    return;
  }
  if (act.startsWith("pick-ex:")) {
    activeExerciseId = act.slice("pick-ex:".length);
    lastResult = null;
    gradeFeedback = null;
    hintLevel = 0;
    showSolution = false;
    rubricChecks = [false, false, false];
    conservatoryAudio.play("page");
    render();
    return;
  }
  if (act.startsWith("jump-ex:")) {
    const [, ch, sid, eid] = act.split(":");
    openWing(ch, sid, eid);
    return;
  }
  if (act.startsWith("reader:")) {
    state.reader = Number(act.slice(7)) as ReaderMode;
    showBookDrawer = true;
    saveNow();
    render();
    return;
  }
  if (act === "toggle:drawer") {
    showBookDrawer = !showBookDrawer;
    return;
  }
  if (act === "toggle:trace") {
    showTrace = !showTrace;
    render();
    return;
  }
  if (act === "toggle:solution") {
    showSolution = !showSolution;
    render();
    return;
  }
  if (act === "next-hint" || act === "warmup-hint") {
    hintLevel++;
    conservatoryAudio.play("page");
    render();
    return;
  }
  if (act === "reset-code") {
    delete state.drafts[draftKey()];
    lastResult = null;
    gradeFeedback = null;
    saveNow();
    render();
    return;
  }
  if (act === "run") {
    void handleRun();
    return;
  }
  if (act === "grade") {
    void handleGrade();
    return;
  }
  if (act.startsWith("micro-ans:")) {
    const idx = Number(act.slice("micro-ans:".length));
    const m = lessons[state.section].micro;
    const ok = idx === m.answer;
    microFeedback = { ok, text: pick(m.explainEn, m.explainZh) };
    if (ok) {
      pushUnique(state.microsPassed, state.section);
      pushUnique(state.demosRun, state.section);
      conservatoryAudio.play("success");
    } else {
      conservatoryAudio.play("error");
    }
    saveNow();
    render();
    return;
  }
  if (act.startsWith("warmup-idx:")) {
    warmupIdx = Number(act.slice("warmup-idx:".length));
    warmupPredicted = false;
    warmupPredictMsg = "";
    lastResult = null;
    gradeFeedback = null;
    hintLevel = 0;
    showSolution = false;
    conservatoryAudio.play("page");
    render();
    return;
  }
  if (act.startsWith("warmup-predict:")) {
    const idx = Number(act.slice("warmup-predict:".length));
    const w = warmup[warmupIdx];
    warmupPredicted = idx === w.predictAnswer;
    warmupPredictMsg = pick(w.predictExplainEn, w.predictExplainZh);
    conservatoryAudio.play(warmupPredicted ? "success" : "error");
    render();
    return;
  }
  if (act === "complete-design") {
    const noteEl = document.querySelector<HTMLTextAreaElement>("#design-note");
    const note = noteEl?.value.trim() ?? "";
    if (!rubricChecks.every(Boolean) || note.length < 4) {
      conservatoryAudio.play("error");
      notify(t("rubricPrompt"));
      return;
    }
    state.notes[activeExerciseId] = note;
    pushUnique(state.done, activeExerciseId);
    conservatoryAudio.play("success");
    notify(t("passMsg"));
    saveNow();
    render();
  }
}

function handleVizAction(cmd: string): void {
  conservatoryAudio.play("gear");
  if (cmd.startsWith("comb:")) viz.combMode = cmd.slice(5) as VisualizerState["combMode"];
  else if (cmd.startsWith("trie:")) viz.trieKey = cmd.slice(5) as VisualizerState["trieKey"];
  else if (cmd.startsWith("amb:")) viz.ambStep = Number(cmd.slice(4));
  else if (cmd === "layer:unit") viz.layerUnits = !viz.layerUnits;
  else if (cmd === "layer:support") viz.layerSupport = !viz.layerSupport;
  else if (cmd === "prop:narrow") viz.propB = [5, 6];
  else if (cmd === "prop:conflict") viz.propB = [9, 11];
  else if (cmd === "prop:reset") {
    viz.propA = [4, 7];
    viz.propB = [6, 9];
  }
  render();
}

function attachEvents(): void {
  document.addEventListener("click", (ev) => {
    const target = ev.target as HTMLElement | null;
    if (!target) return;
    const actEl = target.closest<HTMLElement>("[data-act]");
    if (actEl) {
      handleAction(actEl.dataset.act!);
      return;
    }
    const vizEl = target.closest<HTMLElement>("[data-viz]");
    if (vizEl) {
      handleVizAction(vizEl.dataset.viz!);
      return;
    }
    const wingEl = target.closest<SVGElement>("[data-wing]");
    if (wingEl) {
      const wid = wingEl.dataset.wing!;
      state.wing = wid;
      conservatoryAudio.play("page");
      saveNow();
      render();
    }
  });

  document.addEventListener("input", (ev) => {
    const target = ev.target as HTMLInputElement | HTMLTextAreaElement | null;
    if (!target) return;
    if (target.id === "code-editor") {
      state.drafts[draftKey()] = target.value;
    } else if (target.id === "cat-search") {
      catalogFilter = target.value;
      render();
      const el = document.querySelector<HTMLInputElement>("#cat-search");
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    } else if (target.id === "vol-slider") {
      state.volume = Number(target.value);
      saveNow();
    } else if (target.id === "design-note") {
      state.notes[activeExerciseId] = target.value;
    }
  });

  document.addEventListener("change", (ev) => {
    const target = ev.target as HTMLInputElement | HTMLSelectElement | null;
    if (!target) return;
    if (target.dataset.rubric !== undefined) {
      rubricChecks[Number(target.dataset.rubric)] = (target as HTMLInputElement).checked;
    } else if (target.id === "sandbox-prelude") {
      sandboxChapter = target.value;
      lastResult = null;
      render();
    } else if (target.id === "import-file") {
      const file = (target as HTMLInputElement).files?.[0];
      if (!file) return;
      void file.text().then((txt) => {
        try {
          state = restoreSave(JSON.parse(txt), validSections, exercises);
          saveNow();
          $<HTMLDialogElement>("#settings-dialog").close();
          notify(t("saveImported"));
          render();
        } catch {
          notify(t("saveImportErr"));
        }
      });
    }
  });
}

async function boot(): Promise<void> {
  const [lbl, bk, figs, lsn, exs, wu] = await Promise.all(
    ["labels.json", "book.json", "figures.json", "lessons.json", "exercises.json", "warmup.json"].map((f) =>
      fetch(f).then((r) => r.json()),
    ),
  );
  labels = lbl;
  book = bk;
  figures = figs;
  lessons = lsn;
  exercises = exs;
  warmup = wu;
  validSections = new Set(book.sections.map((s) => s.id));

  try {
    const saved = await loadSave();
    if (saved) state = restoreSave(saved, validSections, exercises);
  } catch {
    state = freshSave();
  }
  conservatoryAudio.configure({
    music: state.music,
    sfx: state.sfx,
    volume: state.volume,
    wing: state.wing,
  });

  attachEvents();
  render();

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    void navigator.serviceWorker.register("sw.js").catch(() => {});
  }
}

void boot();
