// Interactive 2D/2.5D SVG Castle Map and Chapter-Specific System Visualizers.
// Corresponds directly to the 14 figures and core mechanisms of SDF.

import type { Lang, SaveState } from "./engine";
import { isWingCleared, isWingOpen } from "./engine";

export interface WingCoord {
  id: string;
  x: number;
  y: number;
  icon: string;
  shortEn: string;
  shortZh: string;
}

export const WING_NODES: WingCoord[] = [
  { id: "1", x: 165, y: 405, icon: "I", shortEn: "Sorting Hall", shortZh: "I" },
  { id: "2", x: 300, y: 345, icon: "II", shortEn: "Combinators", shortZh: "II" },
  { id: "3", x: 455, y: 315, icon: "III", shortEn: "Generics", shortZh: "III" },
  { id: "4", x: 615, y: 340, icon: "IV", shortEn: "Patterns", shortZh: "IV" },
  { id: "5", x: 750, y: 265, icon: "V", shortEn: "Continuations", shortZh: "V" },
  { id: "6", x: 605, y: 190, icon: "VI", shortEn: "Layering", shortZh: "VI" },
  { id: "7", x: 430, y: 150, icon: "VII", shortEn: "Propagation", shortZh: "VII" },
  { id: "8", x: 265, y: 175, icon: "VIII", shortEn: "Epilogue", shortZh: "VIII" },
  { id: "A", x: 115, y: 270, icon: "A", shortEn: "App. A", shortZh: "A" },
  { id: "B", x: 115, y: 155, icon: "B", shortEn: "App. B", shortZh: "B" },
];

export function renderCastleMapSvg(state: SaveState, wingTitles: Record<string, string>): string {
  const stairs = [
    ["1", "2"], ["2", "3"], ["3", "4"], ["4", "5"], ["5", "6"], ["6", "7"], ["7", "8"], ["B", "1"], ["A", "2"],
  ];
  const byId = Object.fromEntries(WING_NODES.map((n) => [n.id, n]));
  const stars = Array.from({ length: 34 }, (_, i) => {
    const cx = (i * 197 + 43) % 880 + 10;
    const cy = (i * 89 + 19) % 180 + 12;
    const r = (i % 3 === 0 ? 2.1 : 1.2);
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fde68a" opacity="${(0.35 + (i % 5) * 0.13).toFixed(2)}"/>`;
  }).join("");

  const edges = stairs
    .map(([a, b]) => {
      const p1 = byId[a];
      const p2 = byId[b];
      const unlocked = isWingOpen(state, b);
      const cls = unlocked ? "stair-open" : "stair-locked";
      return `<path class="${cls}" d="M ${p1.x} ${p1.y} Q ${(p1.x + p2.x) / 2} ${(p1.y + p2.y) / 2 - 22} ${p2.x} ${p2.y}" fill="none"/>`;
    })
    .join("");

  const nodes = WING_NODES.map((n) => {
    const open = isWingOpen(state, n.id);
    const cleared = isWingCleared(state, n.id) && !["A", "B"].includes(n.id);
    const active = state.wing === n.id;
    const title = wingTitles[n.id] ?? n.shortEn;
    const fill = cleared ? "#34d399" : active ? "#fbbf24" : open ? "#60a5fa" : "#475569";
    const ring = active ? `<circle cx="${n.x}" cy="${n.y}" r="30" fill="none" stroke="#fde68a" stroke-width="2.5" stroke-dasharray="5 4"/>` : "";
    return `
      <g class="castle-node ${open ? "is-open" : "is-locked"} ${active ? "is-active" : ""}" data-wing="${n.id}" tabindex="0" role="button" aria-label="${title}">
        ${ring}
        <polygon points="${n.x - 16},${n.y - 8} ${n.x},${n.y - 34} ${n.x + 16},${n.y - 8}" fill="#1e293b" stroke="${fill}" stroke-width="2"/>
        <rect x="${n.x - 18}" y="${n.y - 8}" width="36" height="24" rx="5" fill="#0f172a" stroke="${fill}" stroke-width="2.2"/>
        <text x="${n.x}" y="${n.y + 8}" text-anchor="middle" fill="${fill}" font-size="13" font-weight="700">${n.icon}</text>
        <text x="${n.x}" y="${n.y + 33}" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="600">${title.slice(0, 18)}</text>
      </g>`;
  }).join("");

  return `
  <svg viewBox="0 0 900 470" class="castle-svg" role="img" aria-label="Grand Conservatory Castle Map">
    <defs>
      <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0b132b"/>
        <stop offset="55%" stop-color="#1c2541"/>
        <stop offset="100%" stop-color="#162032"/>
      </linearGradient>
      <linearGradient id="hillGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1e293b"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </linearGradient>
    </defs>
    <rect width="900" height="470" rx="18" fill="url(#skyGrad)"/>
    ${stars}
    <circle cx="812" cy="74" r="28" fill="#fef3c7" opacity="0.9"/>
    <circle cx="822" cy="68" r="24" fill="#0b132b"/>
    <path d="M0 390 Q210 315 430 355 T900 345 L900 470 L0 470 Z" fill="url(#hillGrad)"/>
    <path d="M180 395 L235 200 L330 220 L430 105 L535 210 L650 165 L750 250 L795 395 Z" fill="#131c31" stroke="#334155" stroke-width="1.5" opacity="0.88"/>
    ${edges}
    ${nodes}
  </svg>`;
}

export interface VisualizerState {
  combMode: "compose" | "parallel" | "spread" | "permute";
  trieKey: "number-number" | "number-vector" | "symbol-any";
  ambStep: number;
  layerUnits: boolean;
  layerSupport: boolean;
  propA: [number, number];
  propB: [number, number];
}

export function defaultVizState(): VisualizerState {
  return {
    combMode: "spread",
    trieKey: "number-vector",
    ambStep: 1,
    layerUnits: true,
    layerSupport: true,
    propA: [4, 7],
    propB: [6, 9],
  };
}

export function renderWingVisualizer(wing: string, viz: VisualizerState, lang: Lang): string {
  const L = (en: string, _zhKey?: string) => (lang === 1 ? en : (_zhKey ?? en));

  if (wing === "1") {
    return `<div class="viz-card">
      <div class="viz-head"><b>Parti &amp; Generate-and-Test (Fig. 1.1 &amp; 1.2)</b></div>
      <svg viewBox="0 0 640 150" class="viz-svg">
        <rect x="20" y="45" width="120" height="58" rx="10" fill="#1e293b" stroke="#60a5fa" stroke-width="2"/>
        <text x="80" y="72" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="700">Generator</text>
        <text x="80" y="90" text-anchor="middle" fill="#94a3b8" font-size="11">1..15 candidates</text>
        <line x1="140" y1="74" x2="215" y2="74" stroke="#fbbf24" stroke-width="2.5"/>
        <rect x="215" y="45" width="135" height="58" rx="10" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
        <text x="282" y="72" text-anchor="middle" fill="#fde68a" font-size="13" font-weight="700">Smart Interface</text>
        <text x="282" y="90" text-anchor="middle" fill="#94a3b8" font-size="11">even? &amp; mod 3 = 0</text>
        <line x1="350" y1="74" x2="430" y2="74" stroke="#34d399" stroke-width="2.5"/>
        <rect x="430" y="45" width="185" height="58" rx="10" fill="#064e3b" stroke="#34d399" stroke-width="2"/>
        <text x="522" y="72" text-anchor="middle" fill="#a7f3d0" font-size="13" font-weight="700">Degenerate Output</text>
        <text x="522" y="90" text-anchor="middle" fill="#ecfdf5" font-size="12">(6 12) verified!</text>
      </svg>
    </div>`;
  }

  if (wing === "2") {
    const modes: [VisualizerState["combMode"], string][] = [
      ["compose", "compose (Fig 2.1)"],
      ["parallel", "parallel-combine (Fig 2.2)"],
      ["spread", "spread-combine (Fig 2.3)"],
      ["permute", "permute-arguments (Fig 2.7)"],
    ];
    const btns = modes
      .map(
        ([m, label]) =>
          `<button type="button" class="viz-btn ${viz.combMode === m ? "active" : ""}" data-viz="comb:${m}">${label}</button>`,
      )
      .join("");
    let diagram = "";
    if (viz.combMode === "compose") {
      diagram = `<rect x="25" y="55" width="90" height="42" rx="8" fill="#1e293b" stroke="#94a3b8"/>
        <text x="70" y="81" text-anchor="middle" fill="#f8fafc" font-size="13">x = 4</text>
        <line x1="115" y1="76" x2="185" y2="76" stroke="#60a5fa" stroke-width="2.5"/>
        <rect x="185" y="50" width="110" height="52" rx="10" fill="#1e3a5f" stroke="#60a5fa" stroke-width="2"/>
        <text x="240" y="80" text-anchor="middle" fill="#bfdbfe" font-size="13">g(x) = x + 1</text>
        <line x1="295" y1="76" x2="365" y2="76" stroke="#fbbf24" stroke-width="2.5"/>
        <rect x="365" y="50" width="110" height="52" rx="10" fill="#422006" stroke="#fbbf24" stroke-width="2"/>
        <text x="420" y="80" text-anchor="middle" fill="#fde68a" font-size="13">f(y) = y * y</text>
        <line x1="475" y1="76" x2="530" y2="76" stroke="#34d399" stroke-width="2.5"/>
        <text x="575" y="81" text-anchor="middle" fill="#6ee7b7" font-size="15" font-weight="700">25</text>`;
    } else if (viz.combMode === "parallel") {
      diagram = `<text x="65" y="81" text-anchor="middle" fill="#f8fafc" font-size="13">(3, 4)</text>
        <path d="M95 76 C140 76 140 38 190 38" fill="none" stroke="#60a5fa" stroke-width="2.5"/>
        <path d="M95 76 C140 76 140 116 190 116" fill="none" stroke="#c084fc" stroke-width="2.5"/>
        <rect x="190" y="18" width="115" height="40" rx="8" fill="#1e3a5f" stroke="#60a5fa"/>
        <text x="247" y="43" text-anchor="middle" fill="#bfdbfe" font-size="12">f: (+) -&gt; 7</text>
        <rect x="190" y="96" width="115" height="40" rx="8" fill="#3b0764" stroke="#c084fc"/>
        <text x="247" y="121" text-anchor="middle" fill="#e9d5ff" font-size="12">g: (*) -&gt; 12</text>
        <path d="M305 38 C355 38 355 76 405 76" fill="none" stroke="#fbbf24" stroke-width="2.5"/>
        <path d="M305 116 C355 116 355 76 405 76" fill="none" stroke="#fbbf24" stroke-width="2.5"/>
        <rect x="405" y="54" width="95" height="44" rx="8" fill="#422006" stroke="#fbbf24"/>
        <text x="452" y="81" text-anchor="middle" fill="#fde68a" font-size="13">h: list</text>
        <text x="565" y="81" text-anchor="middle" fill="#6ee7b7" font-size="14" font-weight="700">(7 12)</text>`;
    } else if (viz.combMode === "spread") {
      diagram = `<text x="65" y="42" text-anchor="middle" fill="#bfdbfe" font-size="13">a=2, b=3</text>
        <text x="65" y="116" text-anchor="middle" fill="#e9d5ff" font-size="13">c=5</text>
        <line x1="110" y1="38" x2="195" y2="38" stroke="#60a5fa" stroke-width="2.5"/>
        <line x1="110" y1="112" x2="195" y2="112" stroke="#c084fc" stroke-width="2.5"/>
        <rect x="195" y="18" width="120" height="40" rx="8" fill="#1e3a5f" stroke="#60a5fa"/>
        <text x="255" y="43" text-anchor="middle" fill="#bfdbfe" font-size="12">f(arity 2) -&gt; 5</text>
        <rect x="195" y="92" width="120" height="40" rx="8" fill="#3b0764" stroke="#c084fc"/>
        <text x="255" y="117" text-anchor="middle" fill="#e9d5ff" font-size="12">g(arity 1) -&gt; 25</text>
        <path d="M315 38 C365 38 365 76 410 76" fill="none" stroke="#fbbf24" stroke-width="2.5"/>
        <path d="M315 112 C365 112 365 76 410 76" fill="none" stroke="#fbbf24" stroke-width="2.5"/>
        <rect x="410" y="54" width="95" height="44" rx="8" fill="#422006" stroke="#fbbf24"/>
        <text x="457" y="81" text-anchor="middle" fill="#fde68a" font-size="13">arity = 3</text>
        <text x="572" y="81" text-anchor="middle" fill="#6ee7b7" font-size="14" font-weight="700">(5 25)</text>`;
    } else {
      diagram = `<text x="70" y="34" fill="#93c5fd" font-size="12">0: a</text>
        <text x="70" y="64" fill="#c4b5fd" font-size="12">1: b</text>
        <text x="70" y="94" fill="#fde68a" font-size="12">2: c</text>
        <text x="70" y="124" fill="#6ee7b7" font-size="12">3: d</text>
        <line x1="110" y1="30" x2="310" y2="90" stroke="#93c5fd" stroke-width="2"/>
        <line x1="110" y1="60" x2="310" y2="30" stroke="#c4b5fd" stroke-width="2"/>
        <line x1="110" y1="90" x2="310" y2="60" stroke="#fde68a" stroke-width="2"/>
        <line x1="110" y1="120" x2="310" y2="120" stroke="#6ee7b7" stroke-width="2"/>
        <rect x="315" y="18" width="265" height="114" rx="10" fill="#1e293b" stroke="#fbbf24"/>
        <text x="448" y="64" text-anchor="middle" fill="#fde68a" font-size="13" font-weight="700">(permute-arguments 1 2 0 3)</text>
        <text x="448" y="92" text-anchor="middle" fill="#6ee7b7" font-size="13">f receives (b c a d)</text>`;
    }
    return `<div class="viz-card">
      <div class="viz-head"><b>Combinator Wiring Lab</b><div class="viz-controls">${btns}</div></div>
      <svg viewBox="0 0 640 152" class="viz-svg">${diagram}</svg>
    </div>`;
  }

  if (wing === "3") {
    const keys: [VisualizerState["trieKey"], string][] = [
      ["number-number", "(number, number)"],
      ["number-vector", "(number, vector)"],
      ["symbol-any", "(symbol, *)"],
    ];
    const btns = keys
      .map(
        ([k, lbl]) =>
          `<button type="button" class="viz-btn ${viz.trieKey === k ? "active" : ""}" data-viz="trie:${k}">${lbl}</button>`,
      )
      .join("");
    const hi1 = viz.trieKey === "number-number" ? "#34d399" : "#475569";
    const hi2 = viz.trieKey === "number-vector" ? "#34d399" : "#475569";
    const hi3 = viz.trieKey === "symbol-any" ? "#34d399" : "#475569";
    return `<div class="viz-card">
      <div class="viz-head"><b>Generic Dispatch Trie (Fig. 3.1)</b><div class="viz-controls">${btns}</div></div>
      <svg viewBox="0 0 640 158" class="viz-svg">
        <circle cx="70" cy="78" r="24" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
        <text x="70" y="82" text-anchor="middle" fill="#fde68a" font-size="12">root</text>
        <line x1="94" y1="68" x2="210" y2="42" stroke="${viz.trieKey.startsWith("number") ? "#34d399" : "#475569"}" stroke-width="2.5"/>
        <line x1="94" y1="88" x2="210" y2="118" stroke="${hi3}" stroke-width="2.5"/>
        <rect x="210" y="24" width="110" height="36" rx="8" fill="#1e293b" stroke="${viz.trieKey.startsWith("number") ? "#34d399" : "#64748b"}"/>
        <text x="265" y="46" text-anchor="middle" fill="#e2e8f0" font-size="12">arg1: number?</text>
        <rect x="210" y="100" width="110" height="36" rx="8" fill="#1e293b" stroke="${hi3}"/>
        <text x="265" y="122" text-anchor="middle" fill="#e2e8f0" font-size="12">arg1: symbol?</text>
        <line x1="320" y1="36" x2="430" y2="26" stroke="${hi1}" stroke-width="2.5"/>
        <line x1="320" y1="48" x2="430" y2="74" stroke="${hi2}" stroke-width="2.5"/>
        <line x1="320" y1="118" x2="430" y2="122" stroke="${hi3}" stroke-width="2.5"/>
        <rect x="430" y="10" width="185" height="34" rx="8" fill="#0f172a" stroke="${hi1}" stroke-width="2"/>
        <text x="522" y="31" text-anchor="middle" fill="#a7f3d0" font-size="12">number? -&gt; numeric +</text>
        <rect x="430" y="56" width="185" height="34" rx="8" fill="#0f172a" stroke="${hi2}" stroke-width="2"/>
        <text x="522" y="77" text-anchor="middle" fill="#a7f3d0" font-size="12">vector? -&gt; scale-vec</text>
        <rect x="430" y="104" width="185" height="34" rx="8" fill="#0f172a" stroke="${hi3}" stroke-width="2"/>
        <text x="522" y="125" text-anchor="middle" fill="#a7f3d0" font-size="12">* -&gt; symbolic (+ a b)</text>
      </svg>
    </div>`;
  }

  if (wing === "4") {
    return `<div class="viz-card">
      <div class="viz-head"><b>Pattern Match &amp; Unification Binding View</b></div>
      <svg viewBox="0 0 640 148" class="viz-svg">
        <rect x="20" y="24" width="245" height="44" rx="8" fill="#1e293b" stroke="#60a5fa" stroke-width="2"/>
        <text x="142" y="51" text-anchor="middle" fill="#bfdbfe" font-size="13">(+ (?? a) (* (? x) (? y)) (?? b))</text>
        <rect x="20" y="88" width="245" height="44" rx="8" fill="#1e293b" stroke="#c084fc" stroke-width="2"/>
        <text x="142" y="115" text-anchor="middle" fill="#e9d5ff" font-size="13">(+ 1 (* 2 3) 4)</text>
        <line x1="265" y1="76" x2="340" y2="76" stroke="#fbbf24" stroke-width="2.5"/>
        <rect x="340" y="18" width="280" height="114" rx="10" fill="#064e3b" stroke="#34d399" stroke-width="2"/>
        <text x="480" y="44" text-anchor="middle" fill="#fde68a" font-size="13" font-weight="700">Unified Dictionary</text>
        <text x="480" y="68" text-anchor="middle" fill="#ecfdf5" font-size="12">a =&gt; (1)   |   b =&gt; (4)</text>
        <text x="480" y="92" text-anchor="middle" fill="#a7f3d0" font-size="12">x =&gt; 2     |   y =&gt; 3</text>
        <text x="480" y="115" text-anchor="middle" fill="#94a3b8" font-size="11">Backtracking tries segment lengths 0, 1, 2...</text>
      </svg>
    </div>`;
  }

  if (wing === "5") {
    const step = viz.ambStep;
    const btns = [1, 2, 3]
      .map(
        (s) =>
          `<button type="button" class="viz-btn ${step === s ? "active" : ""}" data-viz="amb:${s}">Step ${s}</button>`,
      )
      .join("");
    const c1 = step >= 1 ? "#f87171" : "#475569";
    const c2 = step >= 2 ? "#34d399" : "#475569";
    const c3 = step >= 3 ? "#34d399" : "#475569";
    return `<div class="viz-card">
      <div class="viz-head"><b>Continuation Clocktower: amb Search Tree (a + b = 5, a &lt; b)</b><div class="viz-controls">${btns}</div></div>
      <svg viewBox="0 0 640 156" class="viz-svg">
        <circle cx="320" cy="24" r="18" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
        <text x="320" y="29" text-anchor="middle" fill="#fde68a" font-size="11">amb</text>
        <line x1="305" y1="36" x2="115" y2="88" stroke="${c1}" stroke-width="2.2"/>
        <line x1="320" y1="42" x2="320" y2="88" stroke="${c2}" stroke-width="2.2"/>
        <line x1="335" y1="36" x2="525" y2="88" stroke="${c3}" stroke-width="2.2"/>
        <rect x="35" y="90" width="160" height="48" rx="8" fill="#1e293b" stroke="${c1}" stroke-width="2"/>
        <text x="115" y="112" text-anchor="middle" fill="#fecaca" font-size="12">(1, 2) -&gt; sum 3</text>
        <text x="115" y="129" text-anchor="middle" fill="#f87171" font-size="11">FAIL -&gt; rewind!</text>
        <rect x="240" y="90" width="160" height="48" rx="8" fill="#1e293b" stroke="${c2}" stroke-width="2"/>
        <text x="320" y="112" text-anchor="middle" fill="#a7f3d0" font-size="12">(1, 4) -&gt; sum 5</text>
        <text x="320" y="129" text-anchor="middle" fill="#34d399" font-size="11">SOLUTION #1</text>
        <rect x="445" y="90" width="160" height="48" rx="8" fill="#1e293b" stroke="${c3}" stroke-width="2"/>
        <text x="525" y="112" text-anchor="middle" fill="#a7f3d0" font-size="12">(2, 3) -&gt; sum 5</text>
        <text x="525" y="129" text-anchor="middle" fill="#34d399" font-size="11">SOLUTION #2</text>
      </svg>
    </div>`;
  }

  if (wing === "6") {
    return `<div class="viz-card">
      <div class="viz-head"><b>Layered Potion Vial Inspector</b>
        <div class="viz-controls">
          <button type="button" class="viz-btn ${viz.layerUnits ? "active" : ""}" data-viz="layer:unit">Unit Layer</button>
          <button type="button" class="viz-btn ${viz.layerSupport ? "active" : ""}" data-viz="layer:support">Support Layer</button>
        </div>
      </div>
      <svg viewBox="0 0 640 150" class="viz-svg">
        <rect x="30" y="34" width="155" height="82" rx="12" fill="#1e293b" stroke="#60a5fa" stroke-width="2"/>
        <text x="107" y="60" text-anchor="middle" fill="#f8fafc" font-size="15" font-weight="700">12</text>
        ${viz.layerUnits ? `<text x="107" y="82" text-anchor="middle" fill="#fde68a" font-size="12">unit: m</text>` : ""}
        ${viz.layerSupport ? `<text x="107" y="102" text-anchor="middle" fill="#a7f3d0" font-size="11">support: (ruler)</text>` : ""}
        <text x="215" y="80" text-anchor="middle" fill="#fbbf24" font-size="20" font-weight="700">*</text>
        <rect x="245" y="34" width="155" height="82" rx="12" fill="#1e293b" stroke="#c084fc" stroke-width="2"/>
        <text x="322" y="60" text-anchor="middle" fill="#f8fafc" font-size="15" font-weight="700">5</text>
        ${viz.layerUnits ? `<text x="322" y="82" text-anchor="middle" fill="#fde68a" font-size="12">unit: N</text>` : ""}
        ${viz.layerSupport ? `<text x="322" y="102" text-anchor="middle" fill="#a7f3d0" font-size="11">support: (spring)</text>` : ""}
        <text x="428" y="80" text-anchor="middle" fill="#34d399" font-size="20" font-weight="700">=</text>
        <rect x="455" y="26" width="165" height="98" rx="12" fill="#064e3b" stroke="#34d399" stroke-width="2.5"/>
        <text x="537" y="56" text-anchor="middle" fill="#ecfdf5" font-size="16" font-weight="700">60</text>
        ${viz.layerUnits ? `<text x="537" y="80" text-anchor="middle" fill="#fde68a" font-size="12">unit: (* m N)</text>` : ""}
        ${viz.layerSupport ? `<text x="537" y="104" text-anchor="middle" fill="#a7f3d0" font-size="11">support: (ruler spring)</text>` : ""}
      </svg>
    </div>`;
  }

  if (wing === "7") {
    const lo = Math.max(viz.propA[0], viz.propB[0]);
    const hi = Math.min(viz.propA[1], viz.propB[1]);
    const contra = lo > hi;
    const merged = contra ? "CONTRADICTION!" : `[${lo}, ${hi}]`;
    return `<div class="viz-card">
      <div class="viz-head"><b>Propagator Cell Network (Fig. 7.3 &amp; 7.4)</b>
        <div class="viz-controls">
          <button type="button" class="viz-btn" data-viz="prop:narrow">Tighten Sensor B [5, 6]</button>
          <button type="button" class="viz-btn" data-viz="prop:conflict">Inject Conflict [9, 11]</button>
          <button type="button" class="viz-btn" data-viz="prop:reset">Reset</button>
        </div>
      </div>
      <svg viewBox="0 0 640 152" class="viz-svg">
        <rect x="25" y="18" width="165" height="48" rx="10" fill="#1e293b" stroke="#60a5fa" stroke-width="2"/>
        <text x="107" y="47" text-anchor="middle" fill="#bfdbfe" font-size="13">Sensor A: [${viz.propA[0]}, ${viz.propA[1]}]</text>
        <rect x="25" y="88" width="165" height="48" rx="10" fill="#1e293b" stroke="#c084fc" stroke-width="2"/>
        <text x="107" y="117" text-anchor="middle" fill="#e9d5ff" font-size="13">Sensor B: [${viz.propB[0]}, ${viz.propB[1]}]</text>
        <line x1="190" y1="42" x2="290" y2="76" stroke="#60a5fa" stroke-width="2.5"/>
        <line x1="190" y1="112" x2="290" y2="76" stroke="#c084fc" stroke-width="2.5"/>
        <circle cx="322" cy="76" r="32" fill="#422006" stroke="#fbbf24" stroke-width="2"/>
        <text x="322" y="80" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="700">merge</text>
        <line x1="354" y1="76" x2="425" y2="76" stroke="${contra ? "#f87171" : "#34d399"}" stroke-width="2.5"/>
        <rect x="425" y="42" width="190" height="68" rx="12" fill="${contra ? "#450a0a" : "#064e3b"}" stroke="${contra ? "#f87171" : "#34d399"}" stroke-width="2.5"/>
        <text x="520" y="70" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700">Star Distance Cell</text>
        <text x="520" y="94" text-anchor="middle" fill="${contra ? "#fca5a5" : "#6ee7b7"}" font-size="14" font-weight="700">${merged}</text>
      </svg>
    </div>`;
  }

  return `<div class="viz-card">
    <div class="viz-head"><b>${L("Six Pillars of Living Architecture")}</b></div>
    <svg viewBox="0 0 640 132" class="viz-svg">
      ${["Combinators", "Generics", "Patterns", "Continuations", "Layering", "Propagation"]
        .map((name, i) => {
          const x = 18 + i * 102;
          return `<rect x="${x}" y="30" width="92" height="72" rx="10" fill="#1e293b" stroke="#fbbf24" stroke-width="1.8"/>
            <text x="${x + 46}" y="70" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="700">${name}</text>`;
        })
        .join("")}
    </svg>
  </div>`;
}
