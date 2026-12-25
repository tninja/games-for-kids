import { attempt, type Attempt, type Lesson, placement, nextLantern } from "./tutorial";
import { projects } from "./projects";
import { type Translation, chineseText } from "./reader";
import { renderDiagram } from "./diagrams";
import { checkBrackets, diagnoseFailure, sameSchemeText } from "./helper";
import { resolveGuide, resolveHint, type KidsData } from "./kids";
import {
  options,
  type Book,
  type Notes,
  type Labels,
  type Save,
  fresh,
  restore,
  start,
  turn,
  open,
  yearOpen,
  category,
  quests,
  path,
  checks,
  matches,
  orderExample,
} from "./engine";
import type { Result } from "./scheme";
import { audio, sfx, points, enchant, themeForYear, bgmThemes, type SfxKind } from "./media";
import { computeBadges, earnedBadgeIds, islandTorches, renderBadgeSvg, wizardRank, type Badge } from "./badges";
import { save, load, download, buildZip } from "./store";

const $ = <T extends HTMLElement = HTMLElement>(q: string) => document.querySelector<T>(q)!;
const html = (v: unknown) =>
  String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function mount(el: Element, markup: string) {
  const doc = new DOMParser().parseFromString(markup, "text/html");
  for (const bad of Array.from(doc.body.querySelectorAll("script,iframe,object,embed"))) bad.remove();
  for (const nodeEl of Array.from(doc.body.querySelectorAll("*"))) {
    for (let i = nodeEl.attributes.length - 1; i >= 0; i--) {
      const attr = nodeEl.attributes.item(i);
      if (attr && (attr.name.toLowerCase().startsWith("on") || /^\s*javascript:/i.test(attr.value))) {
        nodeEl.removeAttribute(attr.name);
      }
    }
  }
  el.replaceChildren(...Array.from(doc.body.childNodes));
}
const button = (action: string, text: string, cls = "") =>
  `<button type="button" data-act="${html(action)}" class="${cls}">${html(text)}</button>`;
const bar = (v: number, total: number, text: string) =>
  `<div class="metric"><span>${text}</span> <b>${v} / ${total}</b><progress value="${v}" max="${total}"></progress></div>`;

let translation: Translation;
let book: Book, lessons: Notes, exercises: Notes, labels: Labels, kidsData: KidsData;
let s: Save = fresh();
const t = (key: string) => labels[key]?.[s.lang] ?? key;
const node = (id: string) => book.find((b) => b.id === id)!;
const title = (id: string) => (s.lang ? node(id).title : lessons[id][0]);
const owner = (key: string) => book.find((b) => Object.prototype.hasOwnProperty.call(b.exercises, key))!;
const caption = (key: string) => key + " · " + exercises[key][s.lang];
const years = [1, 2, 3, 4, 5];
const dialog = $<HTMLDialogElement>("dialog");

let approach = "",
  model = "local-model",
  project = "",
  view = "map",
  year = 1,
  key = "",
  exam = false,
  endpoint = "",
  hint = 0,
  answer = false,
  normal = false,
  cardIndex = 0,
  libraryVault = false;

let warmupPicks: Record<string, string> = {};
let fight = start(1),
  history: { source: string; result: Result; state: string }[] = [];
let result: Result | undefined,
  step = 0,
  noticeTimer = 0,
  celebrateTimer = 0;
let seenBadges = new Set<string>();

function playCue(kind: SfxKind, y = year) {
  if (s.sfx) sfx(s.music, kind, y);
  else audio(s.music, 0, y);
}

function celebrate(unlocked: Badge[]) {
  const host = document.querySelector<HTMLElement>("#celebrate");
  if (!host || !unlocked.length) return;
  const lead = unlocked.find((b) => b.year) ?? unlocked[0];
  const heading = lead.year ? t("torchCelebration") : t("badgeUnlocked");
  const stars = Array.from({ length: 18 }, (_, i) => {
    const left = (i * 5.7 + 3) % 96;
    const delay = ((i % 6) * 0.12).toFixed(2);
    const glyph = ["✦", "★", "✨", "🔥"][i % 4];
    const color = ["#f59e0b", "#10b981", "#3b82f6", "#ef4444", "#8b5cf6"][i % 5];
    return `<span class="confetti-star" style="left:${left}%;animation-delay:${delay}s;color:${color}">${glyph}</span>`;
  }).join("");
  mount(
    host,
    `${stars}<div class="celebrate-card">
      ${renderBadgeSvg(lead, s.lang)}
      <div>
        <h3>★ ${html(heading)}</h3>
        <p><b>${html(lead.title[s.lang])}</b> — ${html(lead.desc[s.lang])}</p>
        <div class="row">${button("badges", "🏆 " + t("viewBadges"), "active")}${button("dismissCelebrate", t("close"))}</div>
      </div>
    </div>`,
  );
  playCue("torch", lead.year ?? year);
  clearTimeout(celebrateTimer);
  celebrateTimer = window.setTimeout(() => {
    host.textContent = "";
  }, 6200);
}

function checkNewBadges() {
  const current = computeBadges(s).filter((b) => b.earned);
  const freshOnes = current.filter((b) => !seenBadges.has(b.id));
  for (const b of current) seenBadges.add(b.id);
  if (freshOnes.length) celebrate(freshOnes);
}

const topic = () => s.topic;
const draft = () =>
  view === "tutorial"
    ? "lantern." + currentIndex()
    : view === "task"
      ? "q" + key
      : view === "lesson"
        ? "l" + topic()
        : view === "lab" && project
          ? "project." + project
          : view;

const defaultSource = () =>
  view === "tutorial"
    ? tutorials[currentIndex()].starter
    : view === "lab" && project
      ? templates[project]
      : view === "task"
        ? (checks[key]?.[0] ?? "")
        : view === "battle"
          ? "(if (= (remainder round 3) 0)\n    -12\n    12)"
          : lessons[topic()][3];

function code() {
  return s.drafts[draft()] ?? defaultSource();
}

function notice(text: string) {
  $("#notice").textContent = text;
  clearTimeout(noticeTimer);
  noticeTimer = window.setTimeout(() => ($("#notice").textContent = ""), 4500);
}

function persist() {
  void save(s).catch(() => notice(t("saveError")));
}

function add<T>(xs: T[], x: T) {
  if (!xs.includes(x)) xs.push(x);
}

function change(nextView: string) {
  lessonRun++;
  $("#book").textContent = "";
  view = nextView;
  triedEager = triedNormal = failed = debug = false;
  approach = "";
  result = undefined;
  hint = 0;
  answer = false;
  normal = false;
  cardIndex = 0;
  warmupPicks = {};
  dialog.close();
  render();
  window.scrollTo(0, 0);
}

function lesson(id: string, taskKey = "", placementExam = false) {
  if (!placementExam && !open(s, id)) {
    dialog.close();
    return notice(t("locked"));
  }
  s.topic = id;
  year = Number(id[0]);
  audio(s.music, 0, year);
  key = taskKey;
  exam = placementExam;
  // Teach first! Go directly to task only when the player already read this topic and asks to practice again.
  change(taskKey && s.read.includes(id) ? "task" : "lesson");
}

function exercise(id: string, placementExam = false) {
  lesson(owner(id).id, id, placementExam);
}

function mainQuest(y: number) {
  return quests[y - 1].find((k) => !s.mastered.includes(k)) ?? quests[y - 1][0];
}

function top() {
  document.documentElement.lang = s.lang ? "en" : "zh-CN";
  document.title = t("title");
  const badgeTotal = computeBadges(s).length;
  const badgeCount = earnedBadgeIds(s).length;
  mount(
    $("header"),
    `<div class="brand"><img src="icon.svg" alt="">${t("title")}</div>
 <nav>${["map", "catalog", "lab", "battle"].map((k) => button(k, t(k), view === k ? "active" : "")).join("")}${button("badges", `🏆 ${t("badges")} ${badgeCount}/${badgeTotal}`, "badge-nav")}</nav>
 <div class="tools">${button("mode", t(s.free ? "free" : "story"), "chip")}${button("lang", t("language"))}${button("tips", t(s.tips ? "hide" : "help"))}${button("settings", "⚙ " + t("settings"))}</div>`,
  );
  mount(
    $("footer"),
    [
      bar(
        years.filter((y) => quests[y - 1].every((k) => s.mastered.includes(k)) || s.cleared.includes(y))
          .length,
        5,
        t("progress"),
      ),
      bar(s.mastered.length, Object.keys(checks).length, t("mastery")),
      bar(s.read.length, book.length, t("read")),
      bar(s.done.length, Object.keys(exercises).length, t("done")),
    ].join("") + `<a href="credits.txt" target="_blank" rel="noopener">${t("credit")} ↗</a>`,
  );
}

let triedEager = false,
  triedNormal = false,
  failed = false,
  debug = false;

function guide() {
  const message = (id: string, actions = "") => `<section class="guidance" aria-live="polite">
 <b>✦ ${t("guide")}</b><p>${html(t(id))}</p>${actions}</section>`;
  if (!s.tips) return "";
  if (view === "map") {
    if (!yearOpen(s, year)) return message("locked", button("next", t("next")));
    if (quests[year - 1].every((k) => s.mastered.includes(k)) || s.cleared.includes(year))
      return path.some((k) => !s.mastered.includes(k) && !s.cleared.includes(Number(k[0])))
        ? message("mapDone", button("next", t("next")))
        : message("victory", button("battle", t("battle")));
    return message(beginner() ? "first" : "mapTip");
  }
  if (view === "lab") return message("explore");
  if (view === "battle") {
    if (!fight.hp) return message("defeat", button("guard", t("applyHint")));
    if (!fight.foe) return message("victory");
    return message("fight", button("guard", t("applyHint")));
  }
  if (view === "lesson") {
    const upcoming = key || Object.keys(node(topic()).exercises)[0];
    return message(
      upcoming ? "startTip" : "doneTip",
      upcoming ? button("practiceNow:" + upcoming, t("skipToTask"), "primary") : "",
    );
  }
  if (s.done.includes(key)) return message("moveOn", button("next", t("next") + " →", "primary"));
  if (key === "1.5") {
    if (!triedEager) return message("tryEager", button("eager", t("eager"), "primary"));
    if (!triedNormal) return message("tryNormal", button("normal", t("normal"), "primary"));
    return message("tryPredict");
  }
  if (!checks[key]) return message("write");
  return message(
    labels["tip" + key] ? "tip" + key : checks[key][1] ? "tipCode" : "tipData",
    button("hint", t("nextHintBtn")),
  );
}

function arena() {
  return `<svg viewBox="0 0 320 96" class="duel-art" aria-hidden="true">
  <path d="M0 84L160 56 320 84V96H0Z" fill="#5fb977"/>
  <g fill="#fde68a"><circle cx="42" cy="48" r="10"/><path d="M55 68l12-37 2 1-11 39z"/></g>
  <path d="M23 79l17-28 17 28zM23 44l23-33 1 12 12 21Z" fill="#e05a5a" stroke="#ffd97d" stroke-width="1.5"/>
  <g stroke="#ffffff" stroke-width="2" fill="#3a86a8">
   <path d="M250 75l-9-34-14-18 28 9 15-14 13 14 26-9-13 18-9 34-18 9z"/>
   <path d="M246 45l16 6-3 4zM291 45l-16 6 3 4z" fill="#ffe066"/>
  </g>
  <path class="bolt" d="M66 29l3 9 10 3-10 3-3 9-3-9-10-3 10-3z" fill="#f59e0b"/>
 </svg>`;
}

let tutorials: Lesson[];
let stage = 0,
  quiz = -1,
  selected = "",
  attemptResult: Attempt | undefined,
  lessonRun = 0;

const currentIndex = () => (quiz >= 0 ? placement[quiz] : s.tutorial.current);
const lightCount = () => s.tutorial.levels.filter((level) => level === 3).length;
const beginner = () =>
  year === 1 && !s.free && !s.mastered.includes("1.1") && !s.cleared.includes(1) && lightCount() < 8;

function firstSteps() {
  const count = lightCount();
  const primary = beginner();
  const label = count === 8 ? "tourReview" : s.tutorial.levels.some(Boolean) ? "tourResume" : "tourStart";
  return `<div class="tour-entry">
  ${bar(count, 8, t("lanterns"))}
  ${button("tour", t(label) + " →", primary ? "primary cue" : "")}
  ${button("quiz", t("diagnose"))}
 </div>`;
}

function visit(index: number, check = -1, review = false) {
  if (check < 0) {
    s.tutorial.current = index;
    s.topic = "1.1." + (index + 1);
  }
  year = 1;
  quiz = check;
  stage = check >= 0 || review ? 0 : s.tutorial.levels[index];
  selected = "";
  attemptResult = undefined;
  change("tutorial");
}

function route() {
  const i = currentIndex();
  const nav = tutorials
    .map(
      (
        _,
        j,
      ) => `<button data-act="light:${j}" class="lamp ${s.tutorial.levels[j] === 3 ? "lit" : ""}" aria-label="${html(title("1.1." + (j + 1)))}" aria-current="${i === j ? "step" : "false"}">
 <svg viewBox="0 0 32 42" aria-hidden="true"><path d="M13 8V6a3 3 0 0 1 6 0v2M5 15l11-8 11 8-3 18H8Z" stroke="currentColor" stroke-width="2" fill="none"/><path d="M3 15h26M6 34h20M11 37h10" stroke="currentColor" stroke-width="3"/><path class="flame" d="M16 17q11 13 0 14-10-1 0-14"/></svg>
 ${j + 1}</button>`,
    )
    .join("");
  return `<div class="lanterns">${nav}</div><small>${t("routeHelp")}</small>`;
}

function bracketBadge(source: string) {
  const b = checkBrackets(source, s.lang);
  const cls = b.ok ? "ok" : b.extraClose > 0 ? "err" : "warn";
  const icon = b.ok ? "✓" : "⚠";
  return `<div id="bracket-pill" class="bracket-pill ${cls}" aria-live="polite">${icon} ${html(b.message)}</div>`;
}

function chipBar(chips: string[]) {
  if (!chips.length) return "";
  return `<div class="chip-bar"><small>${html(t("chipsLabel"))}</small>${chips
    .map((chip, idx) => `<button type="button" class="code-chip" data-chip="${idx}">${html(chip)}</button>`)
    .join("")}</div>`;
}

let activeChips: string[] = [];

function tutorialView() {
  const i = currentIndex(),
    lessonItem = tutorials[i],
    id = "1.1." + (i + 1);
  const testing = quiz >= 0,
    att = attemptResult;
  const passed = att?.ok,
    finished = stage === 3 || (stage === 2 && passed);
  const titleText = testing
    ? t("diagnose") + " · " + (quiz + 1) + " / " + placement.length
    : t("tour") + " · " + id;
  const stages = ["predict", "imitate", "create"]
    .map(
      (label, n) =>
        `<li class="${n < stage || (passed && n === stage) ? "past" : n === stage ? "here" : ""}">${n < stage || (passed && n === stage) ? "✓" : n + 1} ${t(label)}</li>`,
    )
    .join("");

  let response = "",
    action = "";
  if (att) {
    const msg =
      att.message === "why"
        ? lessonItem.why[s.lang]
        : att.message === "explain"
          ? lessonItem.explain[s.lang]
          : t(att.message);
    const outcome = att.input
      ? `<code>${html(att.input)}</code> · ${t("expected")} ${html(att.expected)}<br>`
      : "";
    response = `<section role="status" class="remark ${passed ? "success" : "retry"}"><b>${passed ? "✓" : "↺"} ${stage === 2 && passed ? t("crystal") : passed ? t("correct") : testing ? t("notYet") : t("tryAgain")}</b>
    ${stage === 2 && passed ? "" : `<p>${stage === 0 ? html(t("answered") + " · " + selected) + "<br>" : ""}${outcome}${att.actual ? t("actual") + " · <code>" + html(att.actual) + "</code>" : ""}</p><p>${html(msg)}</p>`}
    ${!passed && i > 0 && !testing ? button("light:" + (i - 1), t("recap") + " · " + title("1.1." + i)) : ""}</section>`;
  }

  if (testing && att) {
    if (!passed) action = button("light:" + i, t("goReview"), "primary cue");
    else if (quiz < placement.length - 1)
      action = button("quizNext", t("continueStep") + " →", "primary cue");
    else action = `<p>${t("ready")}</p>${button("exercise:1.1", t("chooseTask") + " 1.1 →", "primary cue")}`;
  } else if (finished || (stage === 2 && passed)) {
    const nextIdx = nextLantern(s.tutorial);
    action =
      nextIdx < 0
        ? `<p>${t("completeTour")}</p>${button("exercise:1.1", t("chooseTask") + " 1.1 →", "primary cue")}`
        : button("light:" + nextIdx, t("oneMore") + " · " + title("1.1." + (nextIdx + 1)) + " →", "primary cue");
  } else if (passed)
    action = button(
      "tourNext",
      t("continueStep") + " · " + t(stage === 0 ? "imitate" : "create") + " →",
      "primary cue",
    );

  const diagramHtml = lessonItem.diagram ? renderDiagram(lessonItem.diagram, s.lang) : "";
  const left = `<article class="tutor"><div class="eyebrow">${titleText}</div>
 <h2>${html(title(id))}</h2>
 ${testing ? "" : `<ol class="stages">${stages}</ol>`}
 <div class="mentor"><img src="professor.svg" alt=""><b>${t("prof")}</b></div>
 <p>${html(testing ? t("diagnosticIntro") : lessonItem.intro[s.lang])}</p>
 ${testing ? "" : diagramHtml}
 ${testing || stage === 0 ? "" : `<details class="review" ${stage === 1 ? "open" : ""}><summary>${t("exampleSteps")}</summary><pre>${html(lessonItem.demo)}</pre><p>${html(lessonItem.why[s.lang])}</p></details>`}
 ${route()}
 <div class="row">${button("exercise:1.1", t("chooseTask") + " 1.1")}${testing ? button("tour", t("tourStart")) : button("quiz", t("diagnose"))}</div>
 </article>`;

  let work = "";
  activeChips = [];
  if (stage < 2) {
    const demo = stage === 0;
    const choices = (demo ? lessonItem.predict : lessonItem.options)
      .map(
        (value, index) =>
          `<button class="${selected === value ? (passed ? "hit" : "miss") : ""}" data-act="pick:${index}" ${passed || (testing && att) ? "disabled" : ""}>${html(value)}</button>`,
      )
      .join("");
    const example = demo
      ? html(lessonItem.demo)
      : html(lessonItem.practice).replace("_", "<mark>" + html(selected || "_") + "</mark>");
    work = `<h3>${demo ? t("guessValue") : t("chooseRune") + " " + lessonItem.goal}</h3>
   <pre class="demo">${example}</pre>
   <div class="picks ${!action ? "cue" : ""}">${choices}</div>`;
  } else {
    activeChips = lessonItem.chips ?? [];
    const values = lessonItem.cases
      .map(
        ([name, n, target]) =>
          `<code>${lessonItem.call ? "(" + name + " " + n + ")" : name + " = " + n} → ${target}</code>`,
      )
      .join("");
    const example = lessonItem.setup ? "<pre>" + html(lessonItem.setup) + "</pre>" : "";
    const tutHints = `<section class="hint-panel">
      <div class="hint-head"><b>✦ ${t("hintLadder")}</b><span class="hint-free">${t("hintFreeBadge")}</span></div>
      <div class="row">${button("hint", hint < 3 ? t("nextHintBtn") + " (" + hint + "/3)" : t("hideHintsBtn"))}</div>
      ${hint >= 1 ? `<div class="hint-step"><span class="hint-badge">${t("hintLevel2")}</span><p>${html((lessonItem.steps ?? lessonItem.hint)[s.lang])}</p></div>` : ""}
      ${hint >= 2 ? `<div class="hint-step"><span class="hint-badge">${t("hintLevel3")}</span><pre>${html(lessonItem.skeleton || lessonItem.solution)}</pre><p>${html(lessonItem.hint[s.lang])}</p>${lessonItem.skeleton ? button("fillTutSkeleton", t("fillSkeleton"), "active") : ""}</div>` : ""}
      ${hint >= 3 ? `<div class="hint-step"><span class="hint-badge">${t("hintLevel4")}</span><pre>${html(lessonItem.solution)}</pre><p>${html((lessonItem.walkthrough ?? lessonItem.why)[s.lang])}</p><small>${t("reveal")}</small></div>` : ""}
    </section>`;

    work = `<h3>${t("writeSpell")}</h3><p>${html(lessonItem.prompt[s.lang])}</p>${example}
   <small>${t("testInputs")}</small><div class="samples">${values}</div>
   ${
     finished
       ? `<pre class="demo">${html(code())}</pre>`
       : `<small>${lessonItem.starter ? t("fillBlank") : t("writeHere")}</small>
   ${bracketBadge(code())}
   <textarea id="code" spellcheck="false" maxlength="10000" aria-label="Scheme" placeholder="${t("writeHere")}">${html(code())}</textarea>
   ${chipBar(activeChips)}
   <div class="row">${button("checkSpell", t("testSpell"), passed ? "" : "primary cue")}</div>
   ${tutHints}`
   }`;
  }
  return (
    left +
    `<article class="spell-practice">${work}<div id="feedback" aria-live="polite">${response}${action}</div>
 ${finished ? button("repeat", t("reviewStep")) : ""}</article>`
  );
}

async function tryLesson(choice?: number) {
  if (running || view !== "tutorial" || stage > 2 || (quiz >= 0 && attemptResult)) return;
  const i = currentIndex(),
    lessonItem = tutorials[i];
  const chosen = choice === undefined ? code() : (stage === 0 ? lessonItem.predict : lessonItem.options)[choice];
  const ticket = ++lessonRun;
  running = true;
  $("#feedback").textContent = t("loading");
  try {
    const verdict = await attempt(lessonItem, stage, chosen, (source) => execute(source, false));
    if (ticket !== lessonRun || view !== "tutorial") return;
    attemptResult = verdict;
    selected = chosen;
    if (quiz < 0 && verdict.ok) {
      const progress = s.tutorial;
      progress.levels[i] = Math.max(progress.levels[i], stage + 1);
    }
    render();
    playCue(verdict.ok ? "correct" : "retry", year);
    checkNewBadges();
    $("#feedback").scrollIntoView?.({ block: "nearest" });
  } catch (e) {
    if (ticket === lessonRun) $("#feedback").textContent = String(e);
  } finally {
    running = false;
  }
}

function campus() {
  const torches = islandTorches(s);
  const rank = wizardRank(s);
  const theme = themeForYear(year);
  $("canvas").dataset.year = String(year);
  $("canvas").dataset.torches = torches
    .map((lit, i) => (lit ? i + 1 : 0))
    .filter(Boolean)
    .join(",");
  mount(
    $("#markers"),
    points
      .map(
        ([x, y], i) =>
          `<div style="left:${x}%;top:${y}%">${button("year:" + (i + 1), (torches[i] ? "🔥 " : yearOpen(s, i + 1) ? i + 1 + "  " : "◇ ") + t("gate" + (i + 1)), year === i + 1 ? "chosen" : "")}</div>`,
      )
      .join("") +
      points
        .map(
          ([x, y], i) =>
            '<button class="building" aria-label="' +
            t("gate" + (i + 1)) +
            '" style="left:' +
            x +
            "%;top:" +
            (y - 5) +
            '%" data-act="year:' +
            (i + 1) +
            '"></button>',
        )
        .join("") +
      '<span class="maphelp">' +
      t("select") +
      "</span>",
  );
  const q = mainQuest(year),
    list = quests[year - 1];
  const graduated = torches.every(Boolean);
  const torchRow = torches
    .map(
      (lit, i) =>
        `<div class="torch-chip ${lit ? "lit" : ""}" title="${html(t("gate" + (i + 1)))}">${lit ? "🔥" : "○"} ${i + 1}</div>`,
    )
    .join("");
  mount(
    $("aside"),
    `<div class="eyebrow">✦ ${t("year")} 0${year} / 05 · ♪ ${html(theme.label[s.lang])}</div>
 <h1>${t("gate" + year)}</h1><h3>${title(String(year))}</h3><p>${t(graduated ? "graduated" : "story" + year)}</p>
 <div class="rank-card">
   <div class="rank-head">
     <span class="rank-pill" style="background:${rank.color}">★ ${html(rank.title[s.lang])}</span>
     ${button("badges", `🏆 ${earnedBadgeIds(s).length}/${computeBadges(s).length}`, "badge-nav")}
   </div>
   <div class="torch-row">${torchRow}</div>
 </div>
 ${bar(list.filter((k) => s.mastered.includes(k)).length, list.length, t("main"))}
 ${guide()}${year === 1 ? firstSteps() : ""}<div class="quest">${yearOpen(s, year) ? `<b>${t("task")} ${html(caption(q))}</b>${button("exercise:" + q, t("study") + "   →", beginner() ? "" : "primary")}` : t("locked")}</div>
 <div class="row">${button("shelf:" + year, t("choose"))}${button("exam", t("skip"))}${button("battle", t("battle"))}</div>
 <small>✧ ${t("stone")} × ${s.wins.length}</small>`,
  );
}

function badgeWall() {
  const rank = wizardRank(s);
  const badges = computeBadges(s);
  const earnedCount = badges.filter((b) => b.earned).length;
  const torches = islandTorches(s);
  const nextInfo =
    rank.points >= rank.nextAt
      ? t("maxRank")
      : `${t("nextRank")}: ${rank.points} / ${rank.nextAt}`;
  const cards = badges
    .map(
      (b) => `<div class="badge-card ${b.earned ? "earned" : "locked"}">
        ${renderBadgeSvg(b, s.lang)}
        <b>${html(b.title[s.lang])}</b>
        <small>${html(b.desc[s.lang])}</small>
        <span class="badge-status ${b.earned ? "yes" : "no"}">${b.earned ? "✓ " + t("earned") : t("lockedBadge")}</span>
      </div>`,
    )
    .join("");
  modal(`<h2>🏆 ${t("badgeWall")} (${earnedCount} / ${badges.length})</h2>
    <div class="badge-hero">
      <div class="rank-head">
        <span class="rank-pill" style="background:${rank.color}">★ ${t("wizardRank")} · ${html(rank.title[s.lang])}</span>
        <small>${html(nextInfo)}</small>
      </div>
      <div class="torch-row">${torches
        .map(
          (lit, i) =>
            `<div class="torch-chip ${lit ? "lit" : ""}">${lit ? "🔥" : "○"} ${html(t("gate" + (i + 1)))} · ${lit ? t("torchLit") : t("torchUnlit")}</div>`,
        )
        .join("")}</div>
    </div>
    <div class="badge-grid">${cards}</div>`);
}

function modal(content: string) {
  mount(dialog, `<div class="dialogTop">${button("close", "×  " + t("close"))}</div>` + content);
  if (!dialog.open) dialog.showModal();
}

function cheatSheet() {
  const g = resolveGuide(kidsData, view === "task" ? owner(key).id : topic(), view === "task" ? key : "");
  const cardsHtml = g.cards
    .map(
      (c) => `<div class="hint-step">
        <h3>${html(c.title[s.lang])}</h3>
        <p>${html(c.body[s.lang])}</p>
        ${c.code ? `<pre>${html(c.code)}</pre>` : ""}
        ${c.callout ? `<div class="magic-rule">✦ ${html(c.callout[s.lang])}</div>` : ""}
      </div>`,
    )
    .join("");
  modal(`<h2>${t("cheatSheet")} · ${html(g.title[s.lang])}</h2>
    ${renderDiagram(g.diagram, s.lang)}
    ${cardsHtml}`);
}

function library(y = 0) {
  const showVault = s.parentMode || libraryVault;
  modal(`<h2>${t("catalog")}</h2>
  <div class="row">${button("catalog", t("all"))}${years.map((n) => button("shelf:" + n, t("year") + " " + n, n === y ? "active" : "")).join("")}</div>
  <div class="row">${!y || y === 1 ? button("tour", t("tour") + " · 1.1", "active") : ""}${button("toggleVault:" + y, showVault ? t("kidShelfOnly") : t("showFullVault"))}</div>
  <input id="search" type="search" placeholder="${t("search")}"><div id="entries"></div>`);
  const search = $<HTMLInputElement>("#search");
  function filter() {
    const query = search.value.toLowerCase().trim();
    mount(
      $("#entries"),
      book
        .filter((b) => !y || Number(b.id[0]) === y)
        .map((b) => {
          const hit = !query || [b.id, b.title, lessons[b.id][0]].join(" ").toLowerCase().includes(query);
          const tasks = Object.keys(b.exercises).filter((k) => {
            if (!showVault && !checks[k]) return false;
            return hit || [k, ...exercises[k].slice(0, 2)].join(" ").toLowerCase().includes(query);
          });
          if (!tasks.length && (!showVault || !hit)) return "";
          return `<div class="entry">${button("lesson:" + b.id, (open(s, b.id) ? (s.read.includes(b.id) ? "✓ " : "") : "◇ ") + b.id + " " + title(b.id), "link")}
    ${tasks
      .map((k) => {
        const cat = category(k);
        return button(
          "exercise:" + k,
          (s.done.includes(k) ? "✓ " : "") + "[" + t(cat) + "] " + caption(k),
          "sub",
        );
      })
      .join("")}</div>`;
        })
        .join("") || t("noMatch"),
    );
  }
  search.oninput = filter;
  filter();
}

function settings() {
  const trackButtons = bgmThemes
    .map((th) => button(`previewBgm:${th.year}`, `♪ ${th.label[s.lang]}`, year === th.year ? "active" : ""))
    .join("");
  modal(`<h2>${t("settings")}</h2>
  <div class="row">${button("music", t("music") + " · " + t(s.music ? "on" : "off"))}${button("sound", t("sound") + " · " + t(s.sfx ? "on" : "off"))}</div>
  <div class="rank-card">
    <small><b>♪ ${s.lang ? "Chapter BGM Jukebox (Try Each Chapter's Music!)" : "分章背景音乐点唱机（点击试听每一章专属配乐）"}</b></small>
    <div class="row">${trackButtons}</div>
    <small><b>🔊 ${s.lang ? "Try Kid-Friendly Sound Effects" : "试听 10 岁专属趣味音效"}</b></small>
    <div class="row">
      ${button("previewSfx:page", s.lang ? "Page Flip" : "翻页声")}
      ${button("previewSfx:chip", s.lang ? "Code Block" : "积木咔哒")}
      ${button("previewSfx:hint", s.lang ? "Magic Hint" : "提示星铃")}
      ${button("previewSfx:correct", s.lang ? "Success!" : "过关欢呼")}
      ${button("previewSfx:retry", s.lang ? "Try Again" : "轻柔重试")}
      ${button("previewSfx:torch", s.lang ? "Torch Fanfare!" : "火炬庆典")}
    </div>
  </div>
  <div class="row">${button("export", t("export"))}${button("import", t("import"))}<input id="file" hidden type="file" accept=".json"></div>
  <div class="parent-card">
    <div class="row">${button("parentMode", t("parentMode") + " · " + t(s.parentMode ? "on" : "off"), s.parentMode ? "active" : "")}</div>
    <small>${t("parentModeDesc")}</small>
  </div>
  ${
    s.parentMode
      ? `<label>${t("endpoint")}<input id="endpoint" type="url" value="${html(endpoint)}" placeholder="http://localhost:1234/v1/chat/completions"></label>
         <label>${t("model")}<input id="model" value="${html(model)}"></label>
         <p>${t("privacy")}</p>`
      : ""
  }`);
  const ep = document.querySelector<HTMLInputElement>("#endpoint");
  if (ep) ep.oninput = (e) => (endpoint = (e.target as HTMLInputElement).value.trim());
  const md = document.querySelector<HTMLInputElement>("#model");
  if (md) md.oninput = (e) => (model = (e.target as HTMLInputElement).value.trim());
  $<HTMLInputElement>("#file").onchange = async (e) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    try {
      if (file.size > 20000000) throw Error();
      const nextSave = restore(JSON.parse(await file.text()), book);
      if (!confirm(t("replace"))) return;
      s = nextSave;
      seenBadges = new Set(earnedBadgeIds(s));
      year = Number(s.topic[0]);
      fight = start(year);
      history = [];
      change("map");
    } catch {
      notice(t("invalid"));
    }
  };
}

function reading(id: string, isEx = false) {
  if (!s.parentMode) return "";
  const original = isEx ? owner(id).exercises[id] : node(id).reading;
  const english = s.reader === 0 ? "" : '<pre lang="en">' + html(original) + "</pre>";
  const chinese =
    s.reader === 1 ? "" : '<pre lang="zh-CN">' + chineseText(translation, id, isEx, html) + "</pre>";
  return `<details id="reading" ${s.depth === 2 ? "open" : ""}>
 <summary>${t(isEx ? "source" : "reader")} · ${t(["zh", "en", "both"][s.reader])}</summary>
 <div class="row" aria-label="${t("menu")}">${["en", "zh", "both"].map((name, i) => button("reader:" + [1, 0, 2][i], t(name), [1, 0, 2][i] === s.reader ? "active" : "")).join("")}</div>
 ${chinese ? "<small>" + t("machineNote") + "</small>" : ""}
 <div class="pages">${english}${chinese}</div></details>`;
}

function ideas() {
  return (
    '<div class="choices"><b>' +
    t("idea") +
    "</b>" +
    options(key, exercises)
      .map((k) =>
        button("idea:" + k, exercises[k][2 + s.lang], approach === k ? (k === key ? "hit" : "miss") : ""),
      )
      .join("") +
    (approach ? "<p>" + t(approach === key ? "right" : "wrong") + "</p>" : "") +
    "<small>" +
    t("openGrade") +
    "</small></div>"
  );
}

function lecture() {
  const b = node(topic());
  const g = resolveGuide(kidsData, b.id, key);
  const idx = Math.max(0, Math.min(g.cards.length - 1, cardIndex));
  const card = g.cards[idx];
  const neighbor = book[book.indexOf(b) + 1],
    before = book[book.indexOf(b) - 1];
  const tasks = key ? [key] : Object.keys(b.exercises);

  const dots = g.cards
    .map((_, i) => `<button type="button" class="story-dot ${i === idx ? "here" : ""}" data-act="card:${i}">${i + 1} / ${g.cards.length}</button>`)
    .join("");

  const warmupsHtml = g.warmups
    .map((w, wi) => {
      const wKey = g.id + ":" + wi;
      const picked = warmupPicks[wKey];
      const ok = picked === w.answer;
      const codePreview =
        w.kind === "fill"
          ? html(w.code).replace("_", "<mark>" + html(picked || "_") + "</mark>")
          : html(w.code);
      return `<div class="warmup-box">
        <h3>✦ ${t("warmupTitle")} (${wi + 1}/${g.warmups.length})</h3>
        <p>${html(w.prompt[s.lang])}</p>
        <pre>${codePreview}</pre>
        <div class="warmup-picks">${w.options
          .map(
            (opt, oi) =>
              `<button type="button" data-act="warmup:${wi}:${oi}" class="${picked === opt ? (opt === w.answer ? "hit" : "miss") : ""}">${html(opt)}</button>`,
          )
          .join("")}</div>
        ${picked ? `<div class="warmup-msg ${ok ? "ok" : "no"}">${ok ? "✓ " : "↺ "}${html((ok ? w.rightMsg : w.wrongMsg)[s.lang])}</div>` : ""}
      </div>`;
    })
    .join("");

  const allWarmupsDone =
    g.warmups.length > 0 && g.warmups.every((w, wi) => warmupPicks[g.id + ":" + wi] === w.answer);

  return `<div class="eyebrow">${t("storyCards")} · ${b.id}</div>
  <h1>${html(g.title[s.lang])}</h1>
  <p>${html(g.story[s.lang])}</p>

  <section class="story-deck">
    <div class="story-dots">${dots}</div>
    <div class="story-card">
      <h3>${html(card.title[s.lang])}</h3>
      <p>${html(card.body[s.lang])}</p>
      ${card.diagram ? renderDiagram(card.diagram, s.lang) : ""}
      ${card.code ? `<pre>${html(card.code)}</pre>` : ""}
      ${card.callout ? `<div class="magic-rule">✦ ${html(card.callout[s.lang])}</div>` : ""}
    </div>
    <div class="story-nav">
      ${idx > 0 ? button("card:" + (idx - 1), t("prevCard")) : "<span></span>"}
      ${
        idx < g.cards.length - 1
          ? button("card:" + (idx + 1), t("nextCard"), "active")
          : tasks.length
            ? button("practiceNow:" + tasks[0], t("chooseTask") + " " + tasks[0] + " →", "primary")
            : ""
      }
    </div>
  </section>

  ${warmupsHtml}
  ${allWarmupsDone ? `<div class="warmup-msg ok">★ ${t("warmupDone")}</div>` : ""}

  ${b.id.startsWith("1.1.") ? `<div class="row">${button("light:" + (Number(b.id.slice(4)) - 1), t("tour") + " · " + b.id)}</div>` : ""}
  ${reading(b.id)}

  <hr><h3>${key ? t("task") + " " + key : t("tasks")}</h3>
  ${
    !tasks.length
      ? "<p>" + t("noTasks") + "</p>"
      : `<div class="row">${tasks.map((k) => button("practiceNow:" + k, t(category(k)) + " · " + caption(k), "primary")).join("")}</div>`
  }
  <div class="row">${before ? button("lesson:" + before.id, "← " + t("previous")) : ""}${neighbor ? button("lesson:" + neighbor.id, t("nextLesson") + " →") : ""}</div>`;
}

function task() {
  const b = owner(key),
    data = exercises[key],
    check = checks[key];
  const h = resolveHint(kidsData, key, b.id, lessons, exercises, labels);
  activeChips = h.chips;
  const g = resolveGuide(kidsData, b.id, key);

  return `<div class="eyebrow">${t(category(key))} · ${t("task")} ${key}</div>
  <h2>${html(data[s.lang])}</h2>
  ${exam ? "<p>" + t("exam") + "</p>" : ""}
  <div class="row">
    ${button("cheatsheet", "📖 " + t("cheatSheet"), "cheatsheet-btn")}
    ${button("review", "← " + t("review"))}
  </div>
  <p>${html(h.story[s.lang])}</p>
  ${renderDiagram(g.diagram, s.lang)}
  ${reading(key, true)}
  ${key === "1.5" ? `<pre>${orderExample}</pre><div class="row">${button("eager", t("eager"), triedEager ? "active" : "")}${button("normal", t("normal"), triedNormal ? "active" : "")}</div>` : ""}
  ${key === "1.5" && triedEager && triedNormal ? `<h3>${t("guess")}</h3><div class="row">${["0 / loop", "loop / 0", "0 / 0"].map((v, i) => button("guess:" + i, v)).join("")}</div>` : ""}
  ${check?.[1] ? `<details open><summary>${t("test")}</summary><pre>${html(check[1])}</pre><small>${t("check")}</small></details>` : ""}

  <section class="hint-panel">
    <div class="hint-head">
      <b>✦ ${t("hintLadder")}</b>
      <span class="hint-free">${t("hintFreeBadge")}</span>
    </div>
    <div class="row">
      ${button("hint", hint < 4 ? t("nextHintBtn") + " (" + hint + "/4)" : t("hideHintsBtn"), hint === 0 ? "active" : "")}
      ${hint > 0 ? button("hintReset", t("hideHintsBtn")) : ""}
    </div>
    ${hint >= 1 ? `<div class="hint-step"><span class="hint-badge">${t("hintLevel1")}</span><p>${html(h.story[s.lang])}</p></div>` : ""}
    ${hint >= 2 ? `<div class="hint-step"><span class="hint-badge">${t("hintLevel2")}</span><p>${html(h.steps[s.lang])}</p></div>` : ""}
    ${
      hint >= 3
        ? `<div class="hint-step"><span class="hint-badge">${t("hintLevel3")}</span><pre>${html(h.skeleton)}</pre><p>${html(h.skeletonNote[s.lang])}</p>${button("fillSkeleton", t("fillSkeleton"), "active")}</div>`
        : ""
    }
    ${
      hint >= 4
        ? `<div class="hint-step"><span class="hint-badge">${t("hintLevel4")}</span><p>${html(h.walkthrough[s.lang])}</p>${check && solutions[key] ? `<pre>${html(solutions[key])}</pre><small>${t("reveal")}</small>` : ""}</div>`
        : ""
    }
  </section>

  ${s.parentMode && (key === "5.51" || key === "5.52") ? button("external", t("external"), "primary") : ""}
  ${!check ? ideas() : ""}
  ${s.parentMode && endpoint ? button("tutor", t("ai")) : ""}<div id="reply"></div>
  ${s.done.includes(key) ? `<p>★ ${t("done")}</p>${button("next", t("next") + " →", "primary")}` : ""}`;
}

function duel() {
  const over = !fight.hp || !fight.foe;
  activeChips = [
    "(if (= (remainder round 3) 0)\n    -12\n    12)",
    "12",
    "-12",
    "round",
    "stone",
  ];
  return `<div class="eyebrow">${t("battle")} · ${t("round")} ${fight.round}</div><h1>${t("gate" + year)}</h1>
  ${arena()}${bar(fight.hp, 24, t("health"))}${bar(fight.foe, start(year).foe, t("enemy"))}
  <p><b>${t("incoming")}: ${fight.round % 3 === 0 ? "12 ⚡" : 3 + year}</b>　✧ ${t("stone")} × ${s.wins.length}</p>
  ${renderDiagram("duel-shield", s.lang)}
  <section class="hint-panel">
    <div class="hint-head"><b>✦ ${t("duelGuide")}</b><span class="hint-free">${t("hintFreeBadge")}</span></div>
    <p>1) ${html(t("duelHint1"))}</p>
    <p>2) ${html(t("duelHint2"))}</p>
    <div class="row">${button("guard", t("applyHint"), "active")}</div>
  </section>
  ${over ? `<h2>${t(fight.hp ? "won" : "lost")}</h2>` : ""}
  ${button("again", t("again"))}<hr>
  ${history.map((h, i) => button("replay:" + i, t("replay") + " " + (i + 1) + " · " + h.state)).join("")}
  <pre id="playback"></pre>`;
}

function studio() {
  activeChips = ["(+ _ _)", "(* _ _)", "(define (_ x)\n  _)", "(if (= _ _) _ _)", "(map _ _)"];
  return `<div class="eyebrow">S C H E M E · ${t("lab")}</div><h1>${t("collection")}</h1>
 <p>${t("labHelp")}</p>
 <div class="row">${["", ...Object.keys(templates)].map((k) => button("template:" + k, t(k || "lab"), project === k ? "active" : "")).join("")}</div>
 <div class="row">${button("blank", t("blank"))}${button("example", t("example"))}</div>
 ${Object.keys(s.inventory)
   .map(
     (name) =>
       `<div class="row">${button("load:" + name, name)}${button("merge:" + name, t("combine"))}</div>`,
   )
   .join("")}`;
}

function editor() {
  const playing = view === "battle",
    doing = view === "task";
  if (view === "lesson") {
    activeChips = resolveHint(kidsData, key || "1.1", topic(), lessons, exercises, labels).chips;
  }
  return `<div class="eyebrow">✦ ${t(view === "lesson" ? "demo" : "code")}</div>
  ${bracketBadge(code())}
  <textarea id="code" spellcheck="false" maxlength="200000" aria-label="Scheme" placeholder="${t("draft")}">${html(code())}</textarea>
  ${chipBar(activeChips)}
  <div class="row">${button("run", "▶ " + t(playing ? "preview" : "run"), "active")}${button("debug", t("debug"))}
  ${doing ? (checks[key] ? button("submit", t("submit"), "primary") : button("mark", t("mark"), "primary")) : ""}
  ${playing && fight.hp && fight.foe ? button("cast", t("cast"), "primary") : ""}
  ${button("reset", t("reset"))}${playing ? "" : button("order", t(normal ? "normal" : "eager"))}</div>
  <div id="trace"></div>
  <div class="row">${button("save", t("save"))}${button("codeExport", t("projectFile"))}</div>
  ${
    playing
      ? Object.keys(s.inventory)
          .map((k) => button("load:" + k, k))
          .join("")
      : ""
  }`;
}

function trace() {
  const el = $("#trace");
  if (!el) return;
  const r = result;
  if (!r) {
    el.textContent = "";
    return;
  }
  if (debug && step < r.frames.length - 1) {
    el.classList.add("debugging");
  } else el.classList.remove("debugging");

  let doctorHtml = "";
  if (r.error || (failed && view === "task")) {
    const diag = diagnoseFailure(
      {
        error: r.error,
        actual: r.value,
        expected: view === "task" ? checks[key]?.[2] : undefined,
        source: code(),
      },
      s.lang,
    );
    doctorHtml = `<div class="doctor-box" role="status">
      <b>🩺 ${html(diag.title)}</b>
      <p>${html(diag.body)}</p>
      <p><b>→</b> ${html(diag.suggestion)}</p>
    </div>`;
  }

  mount(
    el,
    `${debug && step < r.frames.length - 1 ? "<p>" + t("dbgTip") + "</p>" : ""}
  <pre class="output">${t("result")}　${html(r.output + (r.error || r.value))}　·　${r.steps} ${t("step")}</pre>
  ${doctorHtml}
  ${
    r.frames.length
      ? `<small>${t("trace")} ${r.steps > 300 ? t("truncated") : ""}</small>
  <div class="row">${button("prevStep", "◀")}<input id="slider" type="range" min="0" max="${r.frames.length - 1}" value="${step}" aria-label="${t("step")}">${button("nextStep", "▶")}</div><pre id="frame"></pre>`
      : ""
  }`,
  );

  const slider = document.querySelector<HTMLInputElement>("#slider");
  if (slider) {
    const update = () => {
      step = Number(slider.value);
      const [expr, bindings] = r.frames[step].split("   |  ");
      mount(
        $("#frame"),
        `<small>${step + 1} / ${r.frames.length}</small>   ${html(expr)}${bindings ? '<span class="locals">' + t("watch") + " · " + html(bindings) + "</span>" : ""}`,
      );
      if (step === r.frames.length - 1) el.classList.remove("debugging");
    };
    slider.oninput = update;
    update();
  }
}

function updateLiveBracketPill(val: string) {
  const pill = document.querySelector<HTMLElement>("#bracket-pill");
  if (!pill) return;
  const b = checkBrackets(val, s.lang);
  pill.className = "bracket-pill " + (b.ok ? "ok" : b.extraClose > 0 ? "err" : "warn");
  pill.textContent = (b.ok ? "✓ " : "⚠ ") + b.message;
}

function insertChipIntoEditor(snippet: string) {
  const ta = document.querySelector<HTMLTextAreaElement>("#code");
  if (!ta) return;
  const val = ta.value;
  let startPos = ta.selectionStart ?? val.length;
  let endPos = ta.selectionEnd ?? val.length;
  // If user didn't select anything and there is a "_" placeholder, replace the first "_" cleanly!
  if (startPos === endPos) {
    const blankPos = val.indexOf("_");
    if (blankPos >= 0 && !snippet.includes("_")) {
      startPos = blankPos;
      endPos = blankPos + 1;
    }
  }
  const nextVal = val.slice(0, startPos) + snippet + val.slice(endPos);
  ta.value = nextVal;
  s.drafts[draft()] = nextVal;
  const firstBlank = snippet.indexOf("_");
  const cursor = firstBlank >= 0 ? startPos + firstBlank : startPos + snippet.length;
  ta.focus();
  ta.setSelectionRange(cursor, firstBlank >= 0 ? cursor + 1 : cursor);
  result = undefined;
  updateLiveBracketPill(nextVal);
  trace();
  persist();
}

function render() {
  const wasReading = document.querySelector<HTMLDetailsElement>("#reading")?.open;
  top();
  $("#campus").hidden = view !== "map";
  $("#book").hidden = view === "map";
  if (view === "map") {
    $("#book").textContent = "";
    campus();
  } else if (view === "tutorial") {
    mount($("#book"), tutorialView());
    const ta = document.querySelector<HTMLTextAreaElement>("#code");
    if (ta)
      ta.oninput = () => {
        lessonRun++;
        attemptResult = undefined;
        $("#feedback").textContent = "";
        s.drafts[draft()] = ta.value;
        updateLiveBracketPill(ta.value);
        persist();
      };
  } else {
    const leftHtml =
      view === "lesson" ? lecture() : view === "task" ? task() : view === "battle" ? duel() : studio();
    mount($("#book"), `<article>${guide()}${leftHtml}</article><article>${editor()}</article>`);
    if (wasReading && $("#reading")) $<HTMLDetailsElement>("#reading").open = true;
    const ta = document.querySelector<HTMLTextAreaElement>("#code");
    if (ta) {
      ta.oninput = () => {
        s.drafts[draft()] = ta.value;
        result = undefined;
        updateLiveBracketPill(ta.value);
        trace();
        persist();
      };
    }
    trace();
  }
  persist();
}

function execute(source: string, lazy: boolean) {
  return new Promise<Result>((resolve) => {
    const worker = new Worker("worker.js");
    const finish = (r: Result) => {
      clearTimeout(timer);
      worker.terminate();
      resolve(r);
    };
    const timer = setTimeout(
      () => finish({ error: t("slow"), frames: [], steps: 0, value: "", output: "" }),
      2200,
    );
    worker.onmessage = (e) => finish(e.data);
    worker.onerror = (e) => finish({ error: e.message, frames: [], steps: 0, value: "", output: "" });
    worker.postMessage({ source, normal: lazy });
  });
}

function complete(verified: boolean) {
  add(s.done, key);
  if (verified) {
    add(s.mastered, key);
    if (exam) add(s.cleared, year);
  }
  render();
  notice(t(verified ? "pass" : "saved"));
  playCue("correct", year);
  checkNewBadges();
}

let running = false;
async function evaluate(action: string) {
  if (running) return;
  const grading = action === "submit",
    casting = action === "cast",
    compare = action === "eager" || action === "normal";
  const current = s,
    oldKey = draft(),
    original = code(),
    arenaState = fight;
  if (compare || casting || grading) normal = action === "normal";
  const source = compare
    ? orderExample
    : view === "battle"
      ? `(define round ${fight.round}) (define hp ${fight.hp}) (define foe ${fight.foe}) (define stone ${s.wins.length})\n${original}`
      : original + (grading ? "\n" + checks[key][1] : "");
  running = true;
  $("#trace").textContent = t("loading");
  try {
    const r = await execute(source, normal && !grading && view !== "battle");
    if (current !== s || draft() !== oldKey || code() !== original || arenaState !== fight) return;
    result = r;
    step = 0;
    debug = action === "debug";
    failed = false;
    if (action === "eager") triedEager = true;
    if (action === "normal") triedNormal = true;
    if (grading) {
      if (!r.error && matches(key, r.value)) return complete(true);
      failed = true;
      hint = Math.max(1, hint);
      playCue("retry", year);
      notice(t("fail"));
    } else if (!casting) {
      playCue(r.error ? "retry" : "run", year);
    }
    if (!r.error && view === "lesson" && sameSchemeText(original, defaultSource())) {
      for (const id of topic()
        .split(".")
        .map((_, i, a) => a.slice(0, i + 1).join(".")))
        add(s.read, id);
      if (key) notice(t("chooseTask"));
    }
    if (!r.error && casting && fight.hp && fight.foe) {
      try {
        fight = turn(fight, year, r.value);
        history.push({ source, result: r, state: r.value + " → " + fight.hp + " / " + fight.foe });
        if (!fight.foe) add(s.wins, year);
        playCue("shield", year);
        checkNewBadges();
      } catch {
        playCue("retry", year);
        notice(t("badSpell"));
      }
    }
    render();
  } catch (e) {
    notice(String(e));
  } finally {
    running = false;
  }
}

async function tutor() {
  try {
    const url = new URL(endpoint);
    if (
      url.protocol !== "https:" &&
      !(url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname))
    )
      throw Error();
    if (!confirm(t("consent") + " " + url.href + " ?")) return;
    const target = $("#reply");
    target.textContent = t("loading");
    const response = await fetch(url, {
      method: "POST",
      credentials: "omit",
      redirect: "error",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content:
              "Offer one kid-friendly (age 10) SICP hint without the full answer. Use " +
              (s.lang ? "English" : "Simplified Chinese"),
          },
          { role: "user", content: caption(key) + "\n" + code() },
        ],
      }),
    });
    if (!response.ok) throw Error();
    target.textContent = (await response.json()).choices[0].message.content;
  } catch {
    notice(t("offline"));
  }
}

function kit() {
  const bundle: Record<string, string> = {
    ...kitFiles,
    "exercise.txt": caption(key) + "\n" + owner(key).exercises[key] + "\n" + exercises[key][s.lang + 2],
    "draft.txt": code(),
  };
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([buildZip(bundle)], { type: "application/zip" }));
  link.download = "sicp-" + key + ".zip";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 5000);
}

function next() {
  const nextKey = path.find((k) => !s.mastered.includes(k) && !s.cleared.includes(Number(k[0])));
  if (nextKey) exercise(nextKey);
  else change("map");
}

function act(input: string) {
  const parts = input.split(":");
  const a = parts[0],
    arg = parts[1] ?? "",
    arg2 = parts[2] ?? "";
  if (a === "music") s.music = !s.music;
  if (a === "sound") s.sfx = !s.sfx;
  const nextYear = a === "year" || a === "previewBgm" ? Number(arg) : year;
  const customCue: Partial<Record<string, SfxKind>> = {
    card: "page",
    hint: "hint",
    cheatsheet: "hint",
    fillSkeleton: "chip",
    fillTutSkeleton: "chip",
    badges: "hint",
  };
  if (a === "previewSfx") {
    playCue(arg as SfxKind, year);
    return;
  }
  if (a === "previewBgm") {
    year = Number(arg);
    s.music = true;
    playCue("tap", year);
    render();
    return settings();
  }
  if (!["warmup", "idea", "dismissCelebrate"].includes(a)) {
    playCue(customCue[a] ?? "tap", nextYear);
  }
  switch (a) {
    case "badges":
      return badgeWall();
    case "dismissCelebrate": {
      const host = document.querySelector<HTMLElement>("#celebrate");
      if (host) host.textContent = "";
      return;
    }
    case "tour": {
      const p = s.tutorial;
      return visit(p.levels[p.current] === 3 && lightCount() < 8 ? nextLantern(p) : p.current);
    }
    case "light":
      return visit(Number(arg));
    case "repeat":
      return visit(currentIndex(), -1, true);
    case "quiz":
      return visit(placement[0], 0);
    case "quizNext":
      return visit(placement[quiz + 1], quiz + 1);
    case "pick":
      return void tryLesson(Number(arg));
    case "checkSpell":
      return void tryLesson();
    case "tourNext":
      stage++;
      selected = "";
      attemptResult = undefined;
      hint = 0;
      window.scrollTo(0, 0);
      break;
    case "card":
      cardIndex = Number(arg);
      break;
    case "warmup": {
      const g = resolveGuide(kidsData, topic(), key);
      const wi = Number(arg),
        oi = Number(arg2);
      const w = g.warmups[wi];
      if (!w) break;
      const opt = w.options[oi];
      warmupPicks[g.id + ":" + wi] = opt;
      if (opt === w.answer) {
        add(s.warmups, g.id + ":" + wi);
        playCue("correct", year);
        checkNewBadges();
      } else {
        playCue("retry", year);
      }
      break;
    }
    case "practiceNow": {
      // Gentle non-blocking transition into the exercise while recording that the student visited the lesson.
      const secId = owner(arg).id;
      for (const id of secId.split(".").map((_, i, arr) => arr.slice(0, i + 1).join("."))) add(s.read, id);
      s.topic = secId;
      year = Number(secId[0]);
      audio(s.music, 0, year);
      key = arg;
      return change("task");
    }
    case "cheatsheet":
      return cheatSheet();
    case "fillSkeleton": {
      const h = resolveHint(kidsData, key, owner(key).id, lessons, exercises, labels);
      s.drafts[draft()] = h.skeleton;
      result = undefined;
      notice(t("skeletonLoaded"));
      break;
    }
    case "fillTutSkeleton": {
      const lessonItem = tutorials[currentIndex()];
      if (lessonItem.skeleton) {
        s.drafts[draft()] = lessonItem.skeleton;
        attemptResult = undefined;
        notice(t("skeletonLoaded"));
      }
      break;
    }
    case "parentMode":
      s.parentMode = !s.parentMode;
      persist();
      return settings();
    case "toggleVault":
      libraryVault = !libraryVault;
      return library(Number(arg) || 0);
    case "map":
    case "lab":
      return change(a);
    case "tips":
      s.tips = !s.tips;
      break;
    case "guard":
      s.drafts.battle = "(if (= (remainder round 3) 0)\n    -12\n    12)";
      result = undefined;
      break;
    case "guess":
      s.drafts[draft()] = ["(list 0 'loop)", "(list 'loop 0)", "(list 0 0)"][Number(arg)];
      result = undefined;
      failed = false;
      break;
    case "catalog":
      return library();
    case "shelf":
      return library(Number(arg));
    case "settings":
    case "music":
    case "sound":
      persist();
      return settings();
    case "close":
      return dialog.close();
    case "lang":
      s.lang = s.lang ? 0 : 1;
      break;
    case "mode":
      s.free = !s.free;
      exam = false;
      return change("map");
    case "year":
      year = Number(arg);
      break;
    case "exam":
      if (!yearOpen(s, year)) return notice(t("end"));
      return exercise(quests[year - 1].slice(-1)[0], true);
    case "lesson":
      return lesson(arg);
    case "reader":
      s.reader = Number(arg) as 0 | 1 | 2;
      render();
      $<HTMLDetailsElement>("#reading").open = true;
      return;
    case "depth":
      s.depth = Number(arg);
      render();
      if ($("#reading")) $<HTMLDetailsElement>("#reading").open = s.depth === 2;
      return;
    case "exercise":
      return exercise(arg);
    case "practice":
      return exercise(arg, exam);
    case "review":
      return change("lesson");
    case "next":
      return next();
    case "reset":
      if (s.drafts[draft()] && code() !== defaultSource() && !confirm(t("replaceCode"))) return;
      delete s.drafts[draft()];
      result = undefined;
      break;
    case "idea":
      approach = arg;
      if (arg !== key) hint = Math.max(1, hint);
      playCue(arg === key ? "correct" : "retry", year);
      break;
    case "answer":
      answer = !answer;
      break;
    case "hint": {
      const maxHint = view === "tutorial" ? 3 : 4;
      hint = hint >= maxHint ? 0 : hint + 1;
      break;
    }
    case "hintReset":
      hint = 0;
      break;
    case "mark":
      if (!code().trim()) return notice(t("notReady"));
      if (hint < 4 && !answer) {
        hint = 4;
        notice(t("compare"));
        break;
      }
      return complete(false);
    case "tutor":
      return void tutor();
    case "order":
      normal = !normal;
      result = undefined;
      break;
    case "debug":
    case "submit":
    case "run":
    case "cast":
    case "normal":
    case "eager":
      return void evaluate(a);
    case "prevStep":
    case "nextStep":
      step = Math.max(0, Math.min((result?.frames.length || 1) - 1, step + (a === "prevStep" ? -1 : 1)));
      return trace();
    case "save": {
      if (!code().trim()) return;
      const name = prompt(t("name"), "spell-" + (Object.keys(s.inventory).length + 1))?.trim();
      if (!name) return;
      if (!/^[\p{L}\p{N} _.-]{1,80}$/u.test(name) || name in Object.prototype) return notice(t("savedName"));
      if (Object.prototype.hasOwnProperty.call(s.inventory, name) && !confirm(t("replace"))) return;
      s.inventory[name] = code();
      notice(t("saved"));
      checkNewBadges();
      break;
    }
    case "template":
      project = arg;
      return change("lab");
    case "blank":
    case "load":
    case "merge":
    case "example":
      if (view === "lab" && project && a !== "merge") project = "";
      s.drafts[draft()] =
        a === "blank"
          ? ""
          : a === "example"
            ? lessons[topic()][3]
            : (a === "merge" ? code() + "\n" : "") + s.inventory[arg];
      result = undefined;
      break;
    case "battle":
    case "again":
      if (!yearOpen(s, year)) return notice(t("locked"));
      fight = start(year);
      history = [];
      return change("battle");
    case "replay": {
      const h = history[Number(arg)];
      result = h.result;
      step = 0;
      trace();
      $("#playback").textContent = h.source;
      return;
    }
    case "export":
      return download("academy.json", JSON.stringify(s));
    case "import":
      return $("#file").click();
    case "codeExport":
      return download(draft() + ".scm", code());
    case "external":
      return kit();
  }
  render();
}

let templates: Record<string, string>;
let kitFiles: Record<string, string>, solutions: Record<string, string>;

async function init() {
  [book, lessons, exercises, labels, kitFiles, solutions, translation, tutorials, kidsData] =
    await Promise.all(
      ["book", "lessons", "exercises", "labels", "kit", "solutions", "zh", "tutorial", "kids"].map(
        async (name) => (await fetch(name + ".json")).json(),
      ),
    );
  templates = projects(book);
  try {
    const data = await load();
    if (data) s = restore(data, book);
  } catch {
    notice(t("saveError"));
  }
  year = Number(s.topic[0]);
  seenBadges = new Set(earnedBadgeIds(s));
  document.addEventListener("keydown", (e) => {
    if (view !== "map" || dialog.open || e.altKey || e.ctrlKey || e.metaKey) return;
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      act("year:" + (((year - 1 + (e.key === "ArrowRight" ? 1 : 4)) % 5) + 1));
    } else if (e.key === "Enter" && e.target === document.body) {
      if (beginner()) act("tour");
      else exercise(mainQuest(year));
    }
  });
  document.addEventListener("click", (e) => {
    const chipBtn = (e.target as HTMLElement).closest<HTMLButtonElement>("button[data-chip]");
    if (chipBtn) {
      const idx = Number(chipBtn.dataset.chip);
      if (activeChips[idx] !== undefined) {
        playCue("chip", year);
        insertChipIntoEditor(activeChips[idx]);
      }
      return;
    }
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>("button[data-act]");
    if (b) act(b.dataset.act!);
  });
  render();
  void enchant($<HTMLCanvasElement>("canvas")).catch(() => {
    $("canvas").hidden = true;
  });
  if ("serviceWorker" in navigator)
    void navigator.serviceWorker.register("./sw.js").catch(() => notice(t("offlineFail")));
}

void init().catch((e) => {
  $("main").textContent = String(e);
});
