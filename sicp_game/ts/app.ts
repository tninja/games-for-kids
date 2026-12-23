import { projects } from "./projects";
import { type Translation, chineseText } from "./reader";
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
import { audio, points, enchant } from "./media";
import { save, load, download } from "./store";
import { zipSync, strToU8 } from "fflate";

const $ = <T extends HTMLElement = HTMLElement>(q: string) => document.querySelector<T>(q)!;
const html = (v: unknown) =>
  String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const button = (action: string, text: string, cls = "") =>
  `<button type="button" data-act="${html(action)}" class="${cls}">${html(text)}</button>`;
const bar = (v: number, total: number, text: string) =>
  `<div class="metric"><span>${text}</span> <b>${v} / ${total}</b><progress value="${v}" max="${total}"></progress></div>`;
let translation: Translation;
let book: Book, lessons: Notes, exercises: Notes, labels: Labels;
let s: Save = fresh();
const t = (key: string) => labels[key]?.[s.lang] ?? key;
const node = (id: string) => book.find((b) => b.id === id)!;
const title = (id: string) => (s.lang ? node(id).title : lessons[id][0]);
const owner = (key: string) => book.find((b) => Object.prototype.hasOwnProperty.call(b.exercises, key))!;
const caption = (key: string) => key + " · " + exercises[key][s.lang];
const years = [1, 2, 3, 4, 5];
const dialog = $<HTMLDialogElement>("dialog");
let approach = "",
  model = "local-model";
let project = "";
let view = "map",
  year = 1,
  key = "",
  exam = false,
  endpoint = "",
  hint = 0,
  answer = false,
  normal = false;
let fight = start(1),
  history: { source: string; result: Result; state: string }[] = [];
let result: Result | undefined,
  step = 0,
  noticeTimer = 0;
const topic = () => s.topic;
const draft = () =>
  view === "task"
    ? "q" + key
    : view === "lesson"
      ? "l" + topic()
      : view === "lab" && project
        ? "project." + project
        : view;
const defaultSource = () =>
  view === "lab" && project
    ? templates[project]
    : view === "task"
      ? (checks[key]?.[0] ?? "")
      : view === "battle"
        ? "(+ 6 stone (if (= (remainder round 3) 0) 3 0))"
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
function change(next: string) {
  $("#book").textContent = "";
  view = next;
  triedEager = triedNormal = failed = debug = false;
  approach = "";
  result = undefined;
  hint = 0;
  answer = false;
  normal = false;
  dialog.close();
  render();
  window.scrollTo(0, 0);
}
function lesson(id: string, task = "", placement = false) {
  if (!placement && !open(s, id)) {
    dialog.close();
    return notice(t("locked"));
  }
  s.topic = id;
  year = Number(id[0]);
  key = task;
  exam = placement;
  change(task && s.read.includes(id) ? "task" : "lesson");
}
function exercise(id: string, placement = false) {
  lesson(owner(id).id, id, placement);
}
function mainQuest(y: number) {
  return quests[y - 1].find((k) => !s.mastered.includes(k)) ?? quests[y - 1][0];
}
function top() {
  document.documentElement.lang = s.lang ? "en" : "zh-CN";
  document.title = t("title");
  $("header").innerHTML = `<div class="brand"><img src="icon.svg" alt="">${t("title")}</div>
 <nav>${["map", "catalog", "lab", "battle"].map((k) => button(k, t(k), view === k ? "active" : "")).join("")}</nav>
 <div class="tools">${button("mode", t(s.free ? "free" : "story"), "chip")}${button("lang", t("language"))}${button("tips", t(s.tips ? "hide" : "help"))}${button("settings", "⚙ " + t("settings"))}</div>`;
  $("footer").innerHTML =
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
    ].join("") + `<a href="credits.txt" target="_blank" rel="noopener">${t("credit")} ↗</a>`;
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
    return message(!s.read.length && year === 1 ? "first" : "mapTip");
  }
  if (view === "lab") return message("explore");
  if (view === "battle") {
    if (!fight.hp) return message("defeat", button("guard", t("applyHint")));
    if (!fight.foe) return message("victory");
    return message("fight", button("guard", t("applyHint")));
  }
  if (view === "lesson") {
    const reset = code().trim() !== defaultSource().trim();
    if (!s.read.includes(topic()))
      return message(
        reset ? "unlockHelp" : key === "1.5" ? "startFirst" : "startTip",
        button(reset ? "reset" : "run", t(reset ? "reset" : "run"), "active"),
      );
    const upcoming = key || Object.keys(node(topic()).exercises)[0];
    return message(
      key === "1.5" ? "doneFirst" : "doneTip",
      upcoming ? button("practice:" + upcoming, t("chooseTask") + "  " + upcoming + " →", "active") : "",
    );
  }
  if (s.done.includes(key)) return message("moveOn", button("next", t("next") + " →", "active"));
  if (failed) return message(key === "1.5" ? "wrongOrder" : "checkAgain", button("hint", t("more")));
  if (key === "1.5") {
    if (!triedEager) return message("tryEager", button("eager", t("eager"), "active"));
    if (!triedNormal) return message("tryNormal", button("normal", t("normal"), "active"));
    return message("tryPredict");
  }
  if (!checks[key]) return message("write");
  return message(
    labels["tip" + key] ? "tip" + key : checks[key][1] ? "tipCode" : "tipData",
    button("hint", t("more")),
  );
}
function arena() {
  return `<svg viewBox="0 0 320 96" class="duel-art" aria-hidden="true">
  <path d="M0 87L160 53 320 87V96H0Z" fill="#265556"/>
  <g fill="#f6cd81"><circle cx="42" cy="48" r="10"/><path d="M55 68l12-37 2 1-11 39z"/></g>
  <path d="M23 79l17-28 17 28zM23 44l23-33 1 12 12 21Z" fill="#c36570" stroke="#fcd993"/>
  <g stroke="#d3e1c7" stroke-width="2" fill="#437d7b">
   <path d="M250 75l-9-34-14-18 28 9 15-14 13 14 26-9-13 18-9 34-18 9z"/>
   <path d="M246 45l16 6-3 4zM291 45l-16 6 3 4z" fill="#ffd569"/>
  </g>
  <path class="bolt" d="M66 29l3 9 10 3-10 3-3 9-3-9-10-3 10-3z" fill="#ffe09a"/>
 </svg>`;
}
function campus() {
  $("canvas").dataset.year = String(year);
  $("#markers").innerHTML = points
    .map(
      ([x, y], i) =>
        `<div style="left:${x}%;top:${y}%">${button("year:" + (i + 1), (yearOpen(s, i + 1) ? i + 1 + "  " : "◇ ") + t("gate" + (i + 1)), year === i + 1 ? "chosen" : "")}</div>`,
    )
    .join("");
  $("#markers").innerHTML +=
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
    "</span>";
  const q = mainQuest(year),
    list = quests[year - 1];
  const graduated = years.every(
    (y) => quests[y - 1].every((k) => s.mastered.includes(k)) || s.cleared.includes(y),
  );
  $("aside").innerHTML = `<div class="eyebrow">✦　${t("year")} 0${year}　 /　05</div>
 <h1>${t("gate" + year)}</h1><h3>${title(String(year))}</h3><p>${t(graduated ? "graduated" : "story" + year)}</p>
 ${bar(list.filter((k) => s.mastered.includes(k)).length, list.length, t("main"))}
 ${guide()}<div class="quest">${yearOpen(s, year) ? `<b>${t("task")} ${html(caption(q))}</b>${button("exercise:" + q, t("study") + "   →", "primary")}` : t("locked")}</div>
 <div class="row">${button("shelf:" + year, t("choose"))}${button("exam", t("skip"))}${button("battle", t("battle"))}</div>
 <small>✧ ${t("stone")} × ${s.wins.length}</small>`;
}
function modal(content: string) {
  dialog.innerHTML = `<div class="dialogTop">${button("close", "×  " + t("close"))}</div>` + content;
  if (!dialog.open) dialog.showModal();
}
function library(y = 0) {
  modal(`<h2>${t("catalog")}</h2><div class="row">${button("catalog", t("all"))}${years.map((n) => button("shelf:" + n, t("year") + " " + n, n === y ? "active" : "")).join("")}</div>
 <input id="search" type="search" placeholder="${t("search")}"><div id="entries"></div>`);
  const search = $<HTMLInputElement>("#search");
  function filter() {
    const query = search.value.toLowerCase().trim();
    $("#entries").innerHTML =
      book
        .filter((b) => !y || Number(b.id[0]) === y)
        .map((b) => {
          const hit = !query || [b.id, b.title, lessons[b.id][0]].join(" ").toLowerCase().includes(query);
          const tasks = Object.keys(b.exercises).filter(
            (k) => hit || [k, ...exercises[k].slice(0, 2)].join(" ").toLowerCase().includes(query),
          );
          if (!hit && !tasks.length) return "";
          return `<div class="entry">${button("lesson:" + b.id, (open(s, b.id) ? (s.read.includes(b.id) ? "✓ " : "") : "◇ ") + b.id + " " + title(b.id), "link")}
    ${tasks.map((k) => button("exercise:" + k, (s.done.includes(k) ? "✓ " : "") + t(category(k)) + "  " + caption(k), "sub")).join("")}</div>`;
        })
        .join("") || t("noMatch");
  }
  search.oninput = filter;
  filter();
}
function settings() {
  modal(`<h2>${t("settings")}</h2><div class="row">${button("music", t("music") + " · " + t(s.music ? "on" : "off"))}${button("sound", t("sound") + " · " + t(s.sfx ? "on" : "off"))}</div>
 <div class="row">${button("export", t("export"))}${button("import", t("import"))}<input id="file" hidden type="file" accept=".json"></div>
 <label>${t("endpoint")}<input id="endpoint" type="url" value="${html(endpoint)}" placeholder="http://localhost:1234/v1/chat/completions"></label><label>${t("model")}<input id="model" value="${html(model)}"></label><p>${t("privacy")}</p>`);
  $<HTMLInputElement>("#endpoint").oninput = (e) => (endpoint = (e.target as HTMLInputElement).value.trim());
  $<HTMLInputElement>("#model").oninput = (e) => (model = (e.target as HTMLInputElement).value.trim());
  $<HTMLInputElement>("#file").onchange = async (e) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    try {
      if (file.size > 20000000) throw Error();
      const next = restore(JSON.parse(await file.text()), book);
      if (!confirm(t("replace"))) return;
      s = next;
      year = Number(s.topic[0]);
      fight = start(year);
      history = [];
      change("map");
    } catch {
      notice(t("invalid"));
    }
  };
}
function reading(id: string, exercise = false) {
  const original = exercise ? owner(id).exercises[id] : node(id).reading;
  const english = s.reader === 0 ? "" : '<pre lang="en">' + html(original) + "</pre>";
  const chinese =
    s.reader === 1 ? "" : '<pre lang="zh-CN">' + chineseText(translation, id, exercise, html) + "</pre>";
  return `<details id="reading" ${s.depth === 2 ? "open" : ""}>
 <summary>${t(exercise ? "source" : "reader")} · ${t(["zh", "en", "both"][s.reader])}</summary>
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
  const b = node(topic()),
    ids = b.id.split(".").map((_, i, a) => a.slice(0, i + 1).join("."));
  const neighbor = book[book.indexOf(b) + 1],
    before = book[book.indexOf(b) - 1];
  if (key === "1.5") ids.splice(-1, 0, "1.1.5");
  const tasks = key ? [key] : Object.keys(b.exercises);
  return `<div class="eyebrow">${t("learn")}　 /　${b.id}</div><h1>${html(title(b.id))}</h1>
 <div class="row">${["basic", "principle", "deep"].map((k, i) => button("depth:" + i, t(k), i === s.depth ? "active" : "")).join("")}</div>
 ${ids.map((id) => `<p><b>${id} ${html(title(id))}</b><br>${html(lessons[id][s.lang + 1])}</p>`).join("")}
 ${s.depth > 0 ? `<blockquote>${t("transfer")}</blockquote><pre>${html(lessons[b.id][3])}</pre>` : ""}
 <small>${t("readingHelp")}</small>${reading(b.id)}
 <hr><h3>${key ? t("task") + " " + key : t("tasks")}</h3>
 ${!tasks.length ? "<p>" + t("noTasks") + "</p>" : s.read.includes(b.id) ? tasks.map((k) => button("practice:" + k, t(category(k)) + " · " + caption(k), "primary")).join("") : "<p>" + t("unlock") + "</p>"}
 <div class="row">${before ? button("lesson:" + before.id, "← " + t("previous")) : ""}${neighbor ? button("lesson:" + neighbor.id, t("nextLesson") + " →") : ""}</div>`;
}
function task() {
  const b = owner(key),
    data = exercises[key],
    check = checks[key];
  const explanation = data[s.lang + 2],
    level = lessons[b.id];
  return `<div class="eyebrow">${t(category(key))}　 /　${t("task")} ${key}</div>
 <h2>${html(data[s.lang])}</h2>${exam ? "<p>" + t("exam") + "</p>" : ""}
 ${reading(key, true)}
 <p>${key === "1.5" ? t("compareOrder") : labels[key] ? t(key) : check ? (check[1] ? t("exerciseHelp") : t("contract")) : t("self")}</p>
 ${key === "1.5" ? `<pre>${orderExample}</pre><div class="row">${button("eager", t("eager"))}${button("normal", t("normal"))}</div>` : ""}
 ${key === "1.5" && triedEager && triedNormal ? `<h3>${t("guess")}</h3><div class="row">${["0 / loop", "loop / 0", "0 / 0"].map((v, i) => button("guess:" + i, v)).join("")}</div>` : ""}
 ${check?.[1] ? `<details open><summary>${t("test")}</summary><pre>${html(check[1])}</pre><small>${t("check")}</small></details>` : ""}
 <div class="row">${button("review", t("review"))}${button("hint", t("hint") + " " + hint + "/2")}${button("answer", t("answer"))}</div>
 ${hint ? `<blockquote>${html(level[1 + s.lang])}<br>${hint === 1 ? html(labels["tip" + key] ? t("tip" + key) : check ? t(check[1] ? "tipCode" : "tipData") : t("firstHint")) : html(check ? t("format") + " · " + check[2].replace(/-?\d+(\.\d+)?/g, "?") : explanation.split(/[。．]|\. /)[0])}</blockquote>` : ""}
 ${answer ? `<blockquote>${html(explanation)}${check ? "<pre>" + html(solutions[key]) + "</pre>" : ""}</blockquote>` : ""}
 ${key === "5.51" || key === "5.52" ? button("external", t("external"), "primary") : ""}
 ${!check ? ideas() : ""}
 ${endpoint ? button("tutor", t("ai")) : ""}<div id="reply"></div>
 ${s.done.includes(key) ? `<p>✓ ${t("done")}</p>${button("next", t("next") + " →", "primary")}` : ""}`;
}
function duel() {
  const over = !fight.hp || !fight.foe;
  return `<div class="eyebrow">${t("battle")}　/　${t("round")} ${fight.round}</div><h1>${t("gate" + year)}</h1>
 ${arena()}${bar(fight.hp, 24, t("health"))}${bar(fight.foe, start(year).foe, t("enemy"))}
 <p>${t("incoming")} · ${fight.round % 3 === 0 ? 12 : 3 + year}　✧ ${t("stone")} × ${s.wins.length}</p><p>${t("duelHelp")}</p>
 ${over ? `<h2>${t(fight.hp ? "won" : "lost")}</h2>` : ""}
 ${button("again", t("again"))}<hr>
 ${history.map((h, i) => button("replay:" + i, t("replay") + " " + (i + 1) + " · " + h.state)).join("")}
 <pre id="playback"></pre>`;
}
function studio() {
  return `<div class="eyebrow">S C H E M E　 /　${t("lab")}</div><h1>${t("collection")}</h1>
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
  return `<div class="eyebrow">✦　${t(view === "lesson" ? "demo" : "code")}</div>
 <textarea id="code" spellcheck="false" maxlength="200000" aria-label="Scheme" placeholder="${t("draft")}">${html(code())}</textarea>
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
    el.innerHTML = "";
    return;
  }
  if (debug && step < r.frames.length - 1) {
    el.classList.add("debugging");
  } else el.classList.remove("debugging");
  el.innerHTML = `${debug && step < r.frames.length - 1 ? "<p>" + t("dbgTip") + "</p>" : ""}<pre class="output">${t("result")}　${html(r.output + (r.error || r.value))}　·　${r.steps} ${t("step")}</pre>
 ${r.error ? `<p>${t(r.error === "Step limit" ? "limit" : r.error.startsWith("Unbound") ? "missing" : r.error === t("slow") ? "slow" : "syntax")}</p>` : ""}
 ${
   r.frames.length
     ? `<small>${t("trace")} ${r.steps > 300 ? t("truncated") : ""}</small>
 <div class="row">${button("prevStep", "◀")}<input id="slider" type="range" min="0" max="${r.frames.length - 1}" value="${step}" aria-label="${t("step")}">${button("nextStep", "▶")}</div><pre id="frame"></pre>`
     : ""
 }`;
  const slider = $<HTMLInputElement>("#slider");
  if (slider) {
    const update = () => {
      step = Number(slider.value);
      const [expr, bindings] = r.frames[step].split("   |  ");
      $("#frame").innerHTML =
        `<small>${step + 1} / ${r.frames.length}</small>   ${html(expr)}${bindings ? '<span class="locals">' + t("watch") + " · " + html(bindings) + "</span>" : ""}`;
      if (step === r.frames.length - 1) el.classList.remove("debugging");
    };
    slider.oninput = update;
    update();
  }
}
function render() {
  const wasReading = $<HTMLDetailsElement>("#reading")?.open;
  top();
  $("#campus").hidden = view !== "map";
  $("#book").hidden = view === "map";
  if (view === "map") {
    $("#book").textContent = "";
    campus();
  } else {
    $("#book").innerHTML =
      `<article>${guide()}${view === "lesson" ? lecture() : view === "task" ? task() : view === "battle" ? duel() : studio()}</article><article>${editor()}</article>`;
    if (wasReading && $("#reading")) $<HTMLDetailsElement>("#reading").open = true;
    $<HTMLTextAreaElement>("#code").oninput = (e) => {
      s.drafts[draft()] = (e.target as HTMLTextAreaElement).value;
      result = undefined;
      trace();
      persist();
    };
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
  audio(s.music, s.sfx ? 81 : 0);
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
    arena = fight;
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
    if (current !== s || draft() !== oldKey || code() !== original || arena !== fight) return;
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
      notice(t("fail"));
    }
    if (
      !r.error &&
      view === "lesson" &&
      !s.read.includes(topic()) &&
      original.trim() !== defaultSource().trim()
    )
      notice(t("new"));
    if (!r.error && view === "lesson" && original.trim() === defaultSource().trim()) {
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
        audio(s.music, s.sfx ? 76 : 0);
      } catch {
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
              "Offer one SICP hint without the answer. Use " + (s.lang ? "English" : "Simplified Chinese"),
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
  const bundle: Record<string, Uint8Array> = {};
  for (const [name, data] of Object.entries(kitFiles)) bundle[name] = strToU8(data);
  bundle["exercise.txt"] = strToU8(
    caption(key) + "\n" + owner(key).exercises[key] + "\n" + exercises[key][s.lang + 2],
  );
  bundle["draft.txt"] = strToU8(code());
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([new Uint8Array(zipSync(bundle))], { type: "application/zip" }));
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
  const [a, arg = ""] = input.split(":");
  if (a === "music") s.music = !s.music;
  if (a === "sound") s.sfx = !s.sfx;
  audio(s.music, s.sfx ? 66 : 0);
  switch (a) {
    case "map":
    case "lab":
      return change(a);
    case "tips":
      s.tips = !s.tips;
      break;
    case "guard":
      if (s.drafts.battle && !confirm(t("replaceCode"))) return;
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
      $<HTMLDetailsElement>("#reading").open = s.depth === 2;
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
      if (arg !== key) hint = 1;
      audio(s.music, s.sfx ? (arg === key ? 81 : 48) : 0);
      break;
    case "answer":
      answer = !answer;
      break;
    case "hint":
      hint = hint === 2 ? 0 : hint + 1;
      break;
    case "mark":
      if (!code().trim()) return notice(t("notReady"));
      if (!answer) return notice(t("compare"));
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
  [book, lessons, exercises, labels, kitFiles, solutions, translation] = await Promise.all(
    ["book", "lessons", "exercises", "labels", "kit", "solutions", "zh"].map(async (name) =>
      (await fetch(name + ".json")).json(),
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
  document.addEventListener("keydown", (e) => {
    if (view !== "map" || dialog.open || e.altKey || e.ctrlKey || e.metaKey) return;
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      act("year:" + (((year - 1 + (e.key === "ArrowRight" ? 1 : 4)) % 5) + 1));
    } else if (e.key === "Enter" && e.target === document.body) exercise(mainQuest(year));
  });
  document.addEventListener("click", (e) => {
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
