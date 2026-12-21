import {
  advance,
  benchmark,
  crossing,
  deploy,
  freshWorld,
  initial,
  policies,
  qualifies,
  restore,
  speeds,
  topic,
  trace,
  type Policy,
  type Report,
} from "./engine";
import { createScene, islands } from "./scene";
import { load, save } from "./store";
import labels from "../../docs/ddia_game/labels.json";
import catalog from "../../docs/ddia_game/catalog.json";

type View = "map" | "port" | "lab" | "book";
type Key = keyof typeof labels;
type Entry = [number, number, string, string, string];
const entries = catalog.entries as Entry[];
const chapters = entries.filter((row) => row[1] === 0);
const el = (id: string) => document.getElementById(id)!;
const html = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const main = el("main");
const canvas = el("chart") as HTMLCanvasElement;
let view: View = "map",
  selected = 6;
let world = freshWorld();
let config = { ...initial };
let scene: Awaited<ReturnType<typeof createScene>>;
let frames = trace(config).frames,
  cursor = -1,
  running = false,
  requestId = 0;
let report: Report | undefined;
let history: { config: typeof config; result: Report }[] = [];
let storageError = false;
const t = (key: Key) => labels[key][world.language === "zh" ? 1 : 0];
const nameOf = (row: Entry) => html(row[world.language === "zh" ? 4 : 3]);
const done = () => cursor === frames.length - 1;
const arrived = () => world.voyage === crossing;
const btn = (action: string, label: string, style = "", disabled = false) =>
  `<button data-action="${action}" class="${style}" ${disabled ? "disabled" : ""}>${label}</button>`;
const action = (key: Key, style = "", disabled = false) => btn(key, t(key), style, disabled);
const persist = () =>
  save(world, () => {
    storageError = true;
    el("storage").textContent = t("unsaved");
  });

function stats() {
  return `<div class="stats"><span>${t("queue")}<b id="queue"></b></span>
    <span>${t("delivery")}<b id="delivery"></b></span>
    <span>${t("rate")}<b>${world.deployment ? (world.deployment.second ? 5 : 3) : 1}</b></span></div>`;
}

function navigation() {
  el("brand").innerHTML = `<strong>${t("title")}</strong><small>${t("edition")}</small>`;
  el("tabs").innerHTML = (["map", "port", "lab", "book"] as const)
    .map((v) => action(v, view === v ? "active" : "", v === "port" && !arrived()))
    .join("");
  el("tools").innerHTML = btn("language", t("language")) + action("save");
  el("clock").innerHTML =
    `<span>${view === "lab" ? t("paused") : t("time")} <b id="time"></b></span>` +
    speeds
      .map((s) =>
        btn("speed-" + s, s ? s + "×" : t("pause"), s === world.speed ? "chosen" : "", view === "lab"),
      )
      .join("");
  el("progress").textContent =
    t("explored") +
    " " +
    Number(world.explored) +
    " / 325   ·   " +
    t("mastered") +
    " " +
    Number(world.mastered) +
    " / 325";
  el("storage").textContent = t(storageError ? "unsaved" : "local");
  el("storage").classList.toggle("warn", storageError);
  el("manage").innerHTML = action("export", "primary") + action("import") + action("close");
}

function refreshWorld() {
  scene(world, view);
  el("time").textContent = Math.floor(world.seconds / 60) + ":" + String(world.seconds % 60).padStart(2, "0");
  if (el("queue")) {
    el("queue").textContent = String(world.backlog);
    el("delivery").textContent = String(world.delivered);
  }
}

function voyage() {
  const bookOnly = selected !== 6 && view === "map";
  const harbor = view === "port";
  const live = world.deployment;
  const atSea = world.voyage > 0 && !arrived();
  const next = harbor
    ? action("enter", "primary")
    : arrived()
      ? action("arrive", "primary")
      : atSea
        ? action("sailing", "primary", true)
        : action("sail", "primary");
  main.innerHTML = `<aside class="mission"><small class="tag">${bookOnly ? t("later") : t("route") + " · 06"}</small>
    <h1>${bookOnly ? nameOf(chapters[selected - 1]) : t(live ? "success" : "mission")}</h1>
    <p>${t(bookOnly ? "coverage" : live ? "fixed" : harbor ? "clue" : "brief")}</p>
    ${
      bookOnly
        ? btn("chapter-" + selected, t("book"), "primary") + btn("isle-6", t("mission"))
        : `<div class="route">${t("origin")} &nbsp; ⟶ &nbsp; ${t("island")}</div>
      ${live ? `<p>${t("policy")} · ${t(live.policy)} · ${live.lag} ms</p>` : ""}
      ${next}${stats()}<p class="fine">${t(harbor ? "economy" : "clock")}</p>`
    }
    </aside>`;
  el("markers").innerHTML = harbor
    ? btn("enter", t("enter"), "dock")
    : islands
        .map(
          (
            [x, y],
            i,
          ) => `<button style="left:${x / 10}%;top:${(y + 39) / 6.4}%" class="pin ${selected === i + 1 ? "selected" : ""}"
      title="${nameOf(chapters[i]).replace(/"/g, "&quot;")}" data-action="isle-${i + 1}">${String(i + 1).padStart(2, "0")}
      ${i === 5 ? t("island") : i === 0 ? t("origin") : ""}</button>`,
        )
        .join("") +
      (["startSea", "dataSea", "stormSea", "endSea"] as const)
        .map((key, i) => `<span class="sea s${i}">${t(key)}</span>`)
        .join("");
}

function guide(query = "", chapter = selected) {
  const q = query.trim().toLowerCase();
  const match = (row: Entry) => row.slice(3).join(" ").toLowerCase().includes(q);
  const rows = chapters
    .map((ch) => {
      const children = entries.filter((row) => row[0] === ch[0] && row[1] && (match(ch) || match(row)));
      if (!children.length) return "";
      return (
        `<details ${q || ch[0] === chapter ? "open" : ""}><summary>${ch[0]}. ${nameOf(ch)}
        <small>${t(ch[0] === 6 ? "available" : "later")}</small></summary>` +
        children
          .map((row) => {
            const playable = row[2] === topic;
            return `<div class="entry depth${row[1]}" id="ch${row[0]}-${row[2]}">
          ${row[1] === 4 ? t("side") + " · " : ""}${nameOf(row)}
          ${playable ? btn("lab", t(world.mastered ? "mastered" : "available") + " →", "primary") : ""}</div>`;
          })
          .join("") +
        "</details>"
      );
    })
    .join("");
  const terms = Object.entries(catalog.terms).filter((pair) => pair.join(" ").toLowerCase().includes(q));
  el("entries").innerHTML =
    rows +
      (terms.length
        ? `<details ${q ? "open" : ""}><summary>${t("terms")} · ${terms.length}</summary>` +
          terms.map(([a, b]) => `<div class="entry">${html(a)} · ${html(b)}</div>`).join("") +
          "</details>"
        : "") || t("empty");
}

function timeline() {
  const frame = frames[cursor];
  const positions = { C: 74, L: 270, A: 466, B: 662 };
  const lanes = ["C", "L", "A", "B"] as const;
  const nodes = lanes
    .map((n) => {
      const disabled = n === "B" && !config.second;
      return `<g transform="translate(${positions[n]},0)" opacity="${disabled ? 0.45 : 1}">
      <rect x="-70" y="2" width="140" height="58" rx="12" fill="${frame?.to === n ? "#f6b54b" : "#134f54"}"/>
      <text y="25" fill="${frame?.to === n ? "#163b3b" : "white"}">${t(n)}</text>
      <text y="47" fill="${frame?.to === n ? "#163b3b" : "#ffe1ac"}">${disabled ? t("off") : "LSN " + (frame?.lsn[n] ?? 40)}</text>
      <path d="M0 60V375" stroke="#96b5aa" stroke-dasharray="5 5"/></g>`;
    })
    .join("");
  const arrows = frames
    .slice(0, cursor + 1)
    .map((f, i) => {
      const x = positions[f.from],
        end = positions[f.to],
        y = 92 + i * 37;
      const color = f.event === "stale" ? "#be472c" : i === cursor ? "#007369" : "#465f62";
      const path = x === end ? `M${x} ${y - 15} h38 v15 h-38` : `M${x} ${y}H${end}`;
      const label = f.event === "fresh" ? "LSN 41" : f.event === "stale" ? "LSN 40" : t(f.event);
      return `<g fill="${color}"><path d="${path}" stroke="${color}" stroke-width="2" fill="none"/>
      <path d="M${end} ${y}l${end > x ? -9 : 9} -5v10Z"/>
      <text x="${x === end ? x + 112 : (x + end) / 2}" y="${y - 7}">${f.time} ms · ${label}</text></g>`;
    })
    .join("");
  const compactNodes = lanes
    .map((n) => {
      const value = n === "B" && !config.second ? t("off") : "LSN " + (frame?.lsn[n] ?? 40);
      return `<span class="${frame?.to === n ? "current" : ""}">${t(n)}<br>${value}</span>`;
    })
    .join("");
  const events = frames
    .slice(0, cursor + 1)
    .map((f) => {
      const route = f.from === f.to ? t(f.from) : t(f.from) + " → " + t(f.to);
      const label = f.event === "fresh" ? "LSN 41" : f.event === "stale" ? "LSN 40" : t(f.event);
      return `<li><time>${f.time} ms</time><span>${route}</span><b>${label}</b></li>`;
    })
    .join("");
  el("timeline").innerHTML =
    `<svg viewBox="0 0 744 380" role="img" aria-label="${t("log")}">${nodes + arrows}</svg>
     <div class="compact"><div>${compactNodes}</div><ol>${events}</ol></div>`;
  const response = frames.slice(0, cursor + 1).find((f) => f.event === "fresh" || f.event === "stale");
  el("result").textContent = t(response?.event ?? "status");
  el("result").className = response?.event === "stale" ? "warn" : "";
  el("controls").innerHTML =
    action("back", "", cursor < 0) +
    btn("run", t(running ? "pause" : done() ? "replay" : "run"), "primary") +
    action("step", "", done()) +
    action("finish", "", done()) +
    action("reset");
  el("compare").innerHTML = history.length
    ? `<table><thead><tr><th>${t("policy")}</th><th>${t("stales")}</th><th>P99</th><th>${t("leader")}</th></tr></thead>
    <tbody>${history
      .map(
        ({
          config: c,
          result: r,
        }) => `<tr><td>${t(c.policy)} · ${c.lag} ms · ${c.second ? "A+B" : "A"}${c.storm ? " +300" : ""}</td>
      <td class="${r.failures ? "warn" : ""}">${r.failures}</td><td class="${r.p99 >= 100 ? "warn" : ""}">${r.p99} ms</td>
      <td class="${r.leaderPercent > 50 ? "warn" : ""}">${r.leaderPercent}%</td></tr>`,
      )
      .join("")}</tbody></table>`
    : t("trial");
  const ok = report && qualifies(report) && world.witnessed && done();
  el("help").textContent = t(
    !world.witnessed ? "hint" : !report ? "solve" : !ok ? "fail" : arrived() ? "pass" : "preview",
  );
  el("submit").innerHTML = ok && !arrived() ? action("home", "primary") : action("deploy", "primary", !ok);
}

function laboratory() {
  main.innerHTML = `<section class="instrument">
    ${btn("source", t("source") + " ↗", "reference")}
    <h1>${t("topic")} <small>${world.language === "zh" ? labels.topic[0] : t("mission")}</small></h1>
    <div id="timeline"></div>
    <strong id="result" aria-live="polite"></strong><div id="controls"></div>
    <p>${t("goals")}</p><div id="compare"></div>
    <details><summary>${t("model")}</summary>${t("details")}</details>
    </section><aside>
      <label>${t("policy")}<select id="policy">${policies.map((p) => `<option value="${p}" ${config.policy === p ? "selected" : ""}>${t(p)}</option>`).join("")}</select></label>
      <p class="fine">${t(`${config.policy}Info`)}</p>
      <label>${t("lag")} <output id="ms">${config.lag}</output> ms
        <input type="range" id="lag" min="20" max="300" step="10" value="${config.lag}"></label>
      <label><input id="second" type="checkbox" ${config.second ? "checked" : ""}> ${t("second")}</label>
      <label><input id="storm" type="checkbox" ${config.storm ? "checked" : ""}> ${t("storm")}</label>
      <hr><b>${t("test")}</b><p id="help"></p><div id="submit"></div></aside>`;
  timeline();
}

function render() {
  document.documentElement.lang = world.language === "zh" ? "zh-CN" : "en";
  document.title = t("title") + " · DDIA";
  navigation();
  el("panel").className = view;
  if (view === "book") {
    main.innerHTML = `<section class="guide"><h1>${t("chapters")}</h1><p>${t("coverage")}</p>
      <input type="search" id="search" placeholder="${t("search")}" aria-label="${t("search")}"><div id="entries"></div></section>`;
    guide();
  } else if (view === "lab") laboratory();
  else voyage();
  refreshWorld();
}

function reset() {
  running = false;
  requestId++;
  report = undefined;
  cursor = -1;
  frames = trace(config).frames;
}

let worker: Worker | undefined;
function receive(id: number, result: Report) {
  if (id !== requestId || !done()) return;
  report = result;
  history = [
    { config: { ...config }, result },
    ...history.filter((h) => JSON.stringify(h.config) !== JSON.stringify(config)),
  ].slice(0, 4);
  if (view === "lab") timeline();
}
function step() {
  if (done()) return;
  const frame = frames[++cursor];
  if (frame.event === "stale") {
    world.witnessed = true;
    persist();
  }
  if (done()) {
    running = false;
    const id = ++requestId;
    if (worker) worker.postMessage({ id, config });
    else receive(id, benchmark(config));
  }
  timeline();
}
function openView(next: View) {
  running = false;
  view = next;
  window.scrollTo(0, 0);
  if (view === "lab") {
    world.explored = true;
    persist();
  }
  if (view === "port") selected = 6;
  render();
}

document.addEventListener("click", (event) => {
  const key = (event.target as Element).closest("button")?.dataset.action;
  if (!key) return;
  if (key === "map" || key === "lab" || key === "book" || key === "port") return openView(key);
  if (key.startsWith("isle-") || key.startsWith("chapter-")) {
    selected = Number(key.split("-")[1]);
    return openView(key.startsWith("isle-") ? "map" : "book");
  }
  if (key.startsWith("speed-")) world.speed = Number(key.split("-")[1]);
  if (key === "language") world.language = world.language === "zh" ? "en" : "zh";
  if (key === "sail") {
    world.voyage = 1;
    if (!world.speed) world.speed = 1;
  }
  if (key === "home") {
    selected = 6;
    return openView("map");
  }
  if (key === "arrive") return openView("port");
  if (key === "enter") return openView("lab");
  if (key === "source") {
    selected = 6;
    openView("book");
    el("ch6-" + topic).scrollIntoView({ block: "center" });
    return;
  }
  if (key === "reset") reset();
  if (key === "run") {
    if (done()) reset();
    running = !running;
    if (running) step();
    else timeline();
    return;
  }
  if (key === "back" && cursor >= 0) {
    cursor--;
    report = undefined;
    requestId++;
    running = false;
  }
  if (key === "step") {
    running = false;
    return step();
  }
  if (key === "finish") {
    while (!done()) step();
    return;
  }
  if (key === "deploy" && done() && report && deploy(world, config)) {
    persist();
    return openView("port");
  }
  const dialog = el("save") as HTMLDialogElement;
  if (key === "save") return dialog.showModal();
  if (key === "close") return dialog.close();
  if (key === "import") return el("upload").click();
  if (key === "export") {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([JSON.stringify(world)], { type: "application/json" }));
    link.download = "sea-of-data.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    return;
  }
  persist();
  render();
});

main.oninput = (event) => {
  const field = event.target as HTMLInputElement;
  if (field.id === "search") guide(field.value);
  if (field.id === "lag") {
    el("ms").textContent = field.value;
    reset();
    timeline();
  }
};
main.onchange = (event) => {
  const field = event.target as HTMLInputElement;
  if (field.id === "search") return;
  if (field.id === "policy") config.policy = field.value as Policy;
  if (field.id === "lag") config.lag = Number(field.value);
  if (field.id === "storm" || field.id === "second") config[field.id] = field.checked;
  reset();
  laboratory();
};
el("upload").onchange = async (event) => {
  const field = event.target as HTMLInputElement;
  const file = field.files?.[0];
  field.value = "";
  if (!file) return;
  try {
    if (file.size > 65536) throw new Error("Oversized save");
    const next = restore(await file.text());
    if (!confirm(t("replace"))) return;
    world = next;
    config = { ...(world.deployment ?? initial) };
    history = [];
    selected = 6;
    reset();
    persist();
    (el("save") as HTMLDialogElement).close();
    openView("map");
  } catch {
    alert(t("invalid"));
  }
};

async function start() {
  world = await load()
    .then((saved) => saved ?? world)
    .catch(() => {
      storageError = true;
      return world;
    });
  config = { ...(world.deployment ?? initial) };
  reset();
  if (location.protocol !== "file:" && "Worker" in window) {
    worker = new Worker("worker.js");
    worker.onmessage = (event) => receive(event.data.id, event.data.report);
    worker.onerror = () => {
      worker?.terminate();
      worker = undefined;
      if (done()) receive(requestId, benchmark(config));
    };
  }
  scene = await createScene(canvas);
  render();
  setInterval(() => {
    if (running && view === "lab") step();
  }, 650);
  setInterval(() => {
    if (!world.speed) return;
    const wasHere = arrived();
    advance(world, view === "lab");
    if (view === "lab") return;
    if (!wasHere && arrived() && view === "map") {
      selected = 6;
      voyage();
    }
    refreshWorld();
    persist();
  }, 1000);
  if ("serviceWorker" in navigator && location.protocol !== "file:")
    navigator.serviceWorker.register("sw.js").catch(() => {
      el("storage").textContent = t("offlineError");
    });
}
void start();
