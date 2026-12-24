import { NODE_LABELS, pickText } from "../content/i18n";
import type {
  Bilingual,
  CircuitNodeId,
  FigureArchetype,
  Language,
  SimFrame,
} from "../types";

const esc = (raw: string): string =>
  raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const CIRCUIT_ORDER: readonly CircuitNodeId[] = [
  "intake",
  "context",
  "spec",
  "core",
  "tools",
  "security",
  "verifier",
  "vault",
];

const NODE_COORDS: Record<CircuitNodeId, readonly [x: number, y: number]> = {
  intake: [20, 32],
  context: [210, 32],
  spec: [400, 32],
  core: [590, 32],
  tools: [590, 142],
  security: [400, 142],
  verifier: [210, 142],
  vault: [20, 142],
};

function severityColors(sev?: SimFrame["severity"]): { fill: string; stroke: string } {
  if (sev === "breach") return { fill: "#4b1b1d", stroke: "#ff6b5b" };
  if (sev === "warn") return { fill: "#463416", stroke: "#f7be57" };
  if (sev === "ok") return { fill: "#133b35", stroke: "#49d49d" };
  return { fill: "#182631", stroke: "#3d5564" };
}

export function renderCircuitSvg(
  frames: readonly SimFrame[],
  activeCursor: number,
  lang: Language,
  useMetaphor: boolean,
): string {
  const activeFrame = activeCursor >= 0 && activeCursor < frames.length ? frames[activeCursor] : undefined;
  const latestByNode = new Map<CircuitNodeId, SimFrame>();
  const upto = activeCursor >= 0 ? activeCursor : frames.length - 1;
  for (let i = 0; i <= upto && i < frames.length; i++) {
    latestByNode.set(frames[i].node, frames[i]);
  }

  const edges: readonly [CircuitNodeId, CircuitNodeId][] = [
    ["intake", "context"],
    ["context", "spec"],
    ["spec", "core"],
    ["core", "tools"],
    ["tools", "security"],
    ["security", "verifier"],
    ["verifier", "vault"],
  ];

  const edgeSvg = edges
    .map(([from, to]) => {
      const [x1, y1] = NODE_COORDS[from];
      const [x2, y2] = NODE_COORDS[to];
      const touched = latestByNode.has(to);
      const colors = severityColors(latestByNode.get(to)?.severity);
      const stroke = touched ? colors.stroke : "#445a67";
      return `<line x1="${x1 + 82}" y1="${y1 + 32}" x2="${x2 + 82}" y2="${y2 + 32}" stroke="${stroke}" stroke-width="${touched ? 3.2 : 2}" stroke-dasharray="${touched ? "none" : "5 4"}" />`;
    })
    .join("");

  const nodesSvg = CIRCUIT_ORDER.map((nodeId, idx) => {
    const [x, y] = NODE_COORDS[nodeId];
    const meta = NODE_LABELS[nodeId];
    const primary = pickText(useMetaphor ? meta.arcane : meta.eng, lang);
    const secondary = pickText(useMetaphor ? meta.eng : meta.arcane, lang);
    const state = latestByNode.get(nodeId);
    const isCurrent = activeFrame?.node === nodeId;
    const { fill, stroke } = severityColors(state?.severity);

    let badge = `${idx + 1}`;
    if (state?.poisonActive) badge = "☠";
    else if (state?.gremlinActive) badge = "✂";
    else if (state?.severity === "breach") badge = "✗";
    else if (state?.severity === "warn") badge = "!";
    else if (state?.severity === "ok") badge = "✓";

    return `<g class="circuit-node" data-action="jump-node-${nodeId}" data-circuit-node="${nodeId}" transform="translate(${x},${y})">
      <rect width="164" height="66" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="${isCurrent ? 3.4 : 1.8}" />
      ${isCurrent ? `<rect x="-4" y="-4" width="172" height="74" rx="15" fill="none" stroke="#ffd479" stroke-width="2" stroke-dasharray="6 4" />` : ""}
      <circle cx="22" cy="22" r="11" fill="${stroke}" />
      <text x="22" y="26" text-anchor="middle" fill="#0d1821" font-size="11" font-weight="800">${esc(badge)}</text>
      <text x="40" y="25" fill="#f5efe0" font-size="12.2" font-weight="700">${esc(primary.slice(0, 18))}</text>
      <text x="14" y="48" fill="#a8bec9" font-size="10.5">${esc(secondary.slice(0, 22))}</text>
    </g>`;
  }).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="774" height="226" class="circuit-svg" viewBox="0 0 774 226" role="img" aria-label="Agentic Engineering Loop Circuit">
    <defs>
      <linearGradient id="forgePlate" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#101c24" />
        <stop offset="100%" stop-color="#172834" />
      </linearGradient>
    </defs>
    <rect width="774" height="226" rx="16" fill="url(#forgePlate)" stroke="#314957" stroke-width="1.5" />
    ${edgeSvg}
    ${nodesSvg}
  </svg>`;
}

export interface FigureSliderMeta {
  label: Bilingual;
  unit: string;
  min: number;
  max: number;
  defaultVal: number;
}

export function getFigureSliderMeta(figId: string, archetype: FigureArchetype): FigureSliderMeta {
  if (figId === "b1_fig_04_1" || figId === "b2_fig_03_1" || archetype === "context") {
    return {
      label: ["How much text you feed AI (k tokens)", "塞给 AI 的背景大小（k Tokens）"],
      unit: "k",
      min: 5,
      max: 180,
      defaultVal: 45,
    };
  }
  if (figId === "b1_fig_15_1" || figId === "b1_fig_12_1" || figId === "b1_fig_16_1" || archetype === "debt") {
    return {
      label: ["AI tasks running at the same time", "同时跑的 AI 任务数量"],
      unit: " tasks",
      min: 1,
      max: 14,
      defaultVal: 3,
    };
  }
  if (figId === "b2_fig_01_2" || figId === "b2_fig_05_1") {
    return {
      label: ["How reliable production needs to be (%)", "线上要求达到的稳定度（%）"],
      unit: "%",
      min: 70,
      max: 99,
      defaultVal: 95,
    };
  }
  if (figId === "b2_fig_01_1") {
    return {
      label: ["AI Coding Speed Multiplier", "AI 写代码提速倍数"],
      unit: "x",
      min: 1,
      max: 10,
      defaultVal: 6,
    };
  }
  if (figId === "b2_fig_01_3") {
    return {
      label: ["Automated Test & Review Capacity (%)", "自动化测试与验收吞吐能力（%）"],
      unit: "%",
      min: 15,
      max: 100,
      defaultVal: 70,
    };
  }
  if (figId === "b1_fig_00_1" || figId === "b1_fig_00_2") {
    return {
      label: ["Share of Work Delegated to AI Inner Loop (%)", "交给 AI 自动循环处理的比例（%）"],
      unit: "%",
      min: 10,
      max: 95,
      defaultVal: 75,
    };
  }
  if (archetype === "security") {
    return {
      label: ["Active Technical Security Layers (0 to 3)", "开启的硬核安全防线层数（0 到 3 层）"],
      unit: "/3",
      min: 0,
      max: 3,
      defaultVal: 3,
    };
  }
  if (archetype === "spec") {
    return {
      label: ["How Clear Your Spec & Schema Are (%)", "需求边界与数据格式清晰度（%）"],
      unit: "%",
      min: 10,
      max: 100,
      defaultVal: 85,
    };
  }
  if (archetype === "squad" || archetype === "factory") {
    return {
      label: ["Active Stage Along the Delivery Line", "当前查看流水线第几步"],
      unit: "/6",
      min: 1,
      max: 6,
      defaultVal: 4,
    };
  }
  if (figId === "b2_fig_09_2" || figId === "b1_fig_13_1") {
    return {
      label: ["Automated test & review coverage (%)", "自动检查覆盖率（%）"],
      unit: "%",
      min: 10,
      max: 100,
      defaultVal: 80,
    };
  }
  return {
    label: ["How strict your automated checks are (%)", "自动检查的严格程度（%）"],
    unit: "%",
    min: 10,
    max: 100,
    defaultVal: 75,
  };
}

export function formatFigureTabLabel(
  figRow: readonly [string, number, string, string, string, string, string, FigureArchetype],
  lang: Language,
  index: number,
): string {
  const raw = lang === "zh" ? figRow[5] : figRow[4];
  const short = raw.split(/[：:(（]/)[0].trim();
  const clipped = short.length > 16 ? `${short.slice(0, 15)}…` : short;
  return `${lang === "zh" ? `图 ${index + 1}` : `Fig ${index + 1}`}: ${clipped}`;
}

function formatUnitBadge(bookNum: number, unit: string, lang: Language): string {
  const author = bookNum === 1 ? "Addy Osmani" : "Alex Merced";
  if (unit === "intro") return `${author} · ${lang === "zh" ? "导论" : "Introduction"}`;
  if (unit === "preface") return `${author} · ${lang === "zh" ? "前言" : "Preface"}`;
  if (unit === "conclusion") return `${author} · ${lang === "zh" ? "结语" : "Conclusion"}`;
  const num = Number(unit.replace(/^ch0?/, ""));
  if (Number.isFinite(num) && num > 0) {
    return `${author} · ${lang === "zh" ? `第 ${num} 章` : `Chapter ${num}`}`;
  }
  return `${author} · ${unit.toUpperCase()}`;
}

export function renderFigureSchematicSvg(
  figRow: readonly [string, number, string, string, string, string, string, FigureArchetype],
  lang: Language,
  useMetaphor: boolean,
  sliderVal?: number,
): string {
  const [figId, bookNum, unit, , titleEn, titleZh, , archetype] = figRow;
  const title = lang === "zh" ? titleZh : titleEn;
  const subtitle = formatUnitBadge(bookNum, unit, lang);
  const meta = getFigureSliderMeta(figId, archetype);
  const val = sliderVal ?? meta.defaultVal;
  const zh = lang === "zh";

  const L = (enEng: string, zhEng: string, enArc?: string, zhArc?: string): string => {
    if (useMetaphor && enArc && zhArc) return zh ? zhArc : enArc;
    return zh ? zhEng : enEng;
  };

  let body = "";

  // 1. Attention Degradation & Context Window Desk
  if (figId === "b1_fig_04_1" || figId === "b2_fig_03_1" || figId === "b2_fig_03_3" || archetype === "context") {
    const tokens = Math.max(5, Math.min(180, val));
    const recall =
      tokens < 18
        ? 55 + tokens * 2.1
        : tokens <= 55
          ? 96 - (tokens - 18) * 0.15
          : Math.max(28, 90 - (tokens - 55) * 0.55);
    const px = 88 + ((tokens - 5) / 175) * 560;
    const py = 200 - (recall / 100) * 124;
    const zoneColor = tokens < 18 ? "#f0a84b" : tokens <= 65 ? "#49d49d" : "#ef5b4c";
    const zoneText =
      tokens < 18
        ? L("TOO LITTLE: AI guesses repo rules", "太少了：背景不够，AI 只能瞎猜")
        : tokens <= 65
          ? L("JUST RIGHT: Short rules + ADRs + Schemas", "刚刚好：精简规则 + 设计说明")
          : L("TOO MUCH: Key rule buried in noise!", "塞爆了：关键规矩淹没在噪音里！");
    body = `
      <rect x="88" y="68" width="110" height="132" fill="#462b17" opacity="0.35" />
      <rect x="198" y="68" width="165" height="132" fill="#133d35" opacity="0.42" />
      <rect x="363" y="68" width="290" height="132" fill="#4a1c22" opacity="0.38" />
      <line x1="88" y1="200" x2="656" y2="200" stroke="#7c98a8" stroke-width="2" />
      <line x1="88" y1="200" x2="88" y2="68" stroke="#7c98a8" stroke-width="2" />
      <path d="M 88 134 Q 160 76 260 80 T 460 124 T 650 170" fill="none" stroke="#ffd479" stroke-width="3" />
      <line x1="${px.toFixed(1)}" y1="68" x2="${px.toFixed(1)}" y2="200" stroke="${zoneColor}" stroke-width="2" stroke-dasharray="5 4" />
      <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="8" fill="${zoneColor}" stroke="#fff" stroke-width="2" />
      <text x="372" y="232" text-anchor="middle" fill="#a8c3d1" font-size="11.5">${esc(L("Prompt Size (5k to 180k tokens)", "给 AI 的内容大小（5k 到 180k Tokens）"))}</text>
      <text x="142" y="88" text-anchor="middle" fill="#ffd18b" font-size="10.5" font-weight="700">${esc(L("Too Little", "太少"))}</text>
      <text x="280" y="88" text-anchor="middle" fill="#9ff5d1" font-size="10.5" font-weight="700">${esc(L("Sweet Spot", "最佳区间"))}</text>
      <text x="508" y="88" text-anchor="middle" fill="#ffa39b" font-size="10.5" font-weight="700">${esc(L("Overloaded", "塞太满"))}</text>
      <rect x="372" y="102" width="272" height="44" rx="8" fill="#0d1821" stroke="${zoneColor}" stroke-width="1.6" />
      <text x="508" y="121" text-anchor="middle" fill="${zoneColor}" font-size="11.5" font-weight="800">${tokens}k tokens · Recall ${Math.round(recall)}%</text>
      <text x="508" y="138" text-anchor="middle" fill="#dce9f0" font-size="10.5">${esc(zoneText)}</text>`;
  } else if (figId === "b2_fig_01_1") {
    // AI Amplifier Thesis: diverging strong vs. weak team curves as AI multiplier rises
    const mult = Math.max(1, Math.min(10, val));
    const px = 96 + ((mult - 1) / 9) * 536;
    const goodY = 148 - (mult - 1) * 8.2;
    const badY = 152 + (mult - 1) * 5.2;
    body = `
      <line x1="96" y1="210" x2="640" y2="210" stroke="#7c98a8" stroke-width="2" />
      <line x1="96" y1="210" x2="96" y2="66" stroke="#7c98a8" stroke-width="2" />
      <line x1="96" y1="150" x2="632" y2="150" stroke="#3c5a6c" stroke-width="1.5" stroke-dasharray="5 4" />
      <path d="M 96 148 Q 320 120 632 74" fill="none" stroke="#49d49d" stroke-width="3.2" />
      <path d="M 96 152 Q 320 172 632 199" fill="none" stroke="#ef5b4c" stroke-width="3.2" />
      <line x1="${px.toFixed(1)}" y1="68" x2="${px.toFixed(1)}" y2="210" stroke="#ffd479" stroke-width="1.8" stroke-dasharray="4 4" />
      <circle cx="${px.toFixed(1)}" cy="${goodY.toFixed(1)}" r="7.5" fill="#49d49d" stroke="#fff" stroke-width="2" />
      <circle cx="${px.toFixed(1)}" cy="${badY.toFixed(1)}" r="7.5" fill="#ef5b4c" stroke="#fff" stroke-width="2" />
      <text x="190" y="92" fill="#9ff5d1" font-size="11.5" font-weight="700">${esc(L("Team WITH tests & clear specs: compounds wins", "有测试、规矩清的团队：AI 加速正向复利"))}</text>
      <text x="190" y="196" fill="#ff9e95" font-size="11.5" font-weight="700">${esc(L("Team WITHOUT tests: ships bugs faster", "没测试的团队：AI 越快，返工和 Bug 越多"))}</text>
      <text x="368" y="236" text-anchor="middle" fill="#ffd479" font-size="11.5" font-weight="700">${esc(L(`AI Speed Multiplier: ${mult}x (Gap widens as speed grows)`, `AI 提速倍数：${mult} 倍（速度越快，强弱差距拉得越大）`))}</text>`;
  } else if (figId === "b2_fig_01_3") {
    // Theory of Constraints: 10x Value vs 10x Code Volume pipe bottleneck
    const verifyCap = Math.max(15, Math.min(100, val));
    const delivered = verifyCap;
    const backlog = Math.max(0, 100 - verifyCap);
    const chokeH = Math.max(20, (verifyCap / 100) * 86);
    const chokeY = 140 - chokeH / 2;
    body = `
      <rect x="46" y="96" width="176" height="88" rx="10" fill="#1b3a4a" stroke="#6ec1e4" stroke-width="2" />
      <text x="134" y="132" text-anchor="middle" fill="#e5f6ff" font-size="12.5" font-weight="700">${esc(L("AI Code Generation", "AI 写代码速度"))}</text>
      <text x="134" y="154" text-anchor="middle" fill="#8ad4f5" font-size="11">10x Volume</text>
      <rect x="260" y="${chokeY.toFixed(1)}" width="196" height="${chokeH.toFixed(1)}" rx="10" fill="${verifyCap < 55 ? "#4c1c20" : "#153f36"}" stroke="${verifyCap < 55 ? "#ef5b4c" : "#49d49d"}" stroke-width="2.4" />
      <text x="358" y="136" text-anchor="middle" fill="#ffe7ad" font-size="12" font-weight="800">${esc(L("Tests & Review Pipe", "测试与验收管道"))}</text>
      <text x="358" y="156" text-anchor="middle" fill="#cfe2ec" font-size="11">${verifyCap}% ${esc(L("capacity", "吞吐能力"))}</text>
      <rect x="494" y="96" width="184" height="88" rx="10" fill="#133a35" stroke="#ffd479" stroke-width="2" />
      <text x="586" y="132" text-anchor="middle" fill="#fff2cf" font-size="12.5" font-weight="700">${esc(L("Real Shipped Value", "真正上线的价值"))}</text>
      <text x="586" y="154" text-anchor="middle" fill="#9ff5d1" font-size="12" font-weight="800">${delivered}% (${esc(L(`Queue ${backlog}%`, `积压 ${backlog}%`))})</text>
      <line x1="222" y1="140" x2="260" y2="140" stroke="#6ec1e4" stroke-width="3" />
      <line x1="456" y1="140" x2="494" y2="140" stroke="${verifyCap < 55 ? "#ef5b4c" : "#49d49d"}" stroke-width="3" />
      <text x="362" y="230" text-anchor="middle" fill="#ffd479" font-size="11.5" font-weight="700">${esc(L("Real throughput is capped by verification, not typing speed!", "真正决定交付速度的不是写多快，而是测试和验收能不能跟上！"))}</text>`;
  } else if (figId === "b2_fig_01_2" || figId === "b2_fig_05_1") {
    const pct = Math.max(70, Math.min(99, val));
    const effort = pct <= 70 ? 15 : Math.min(100, 15 + ((pct - 70) / 29) ** 2.3 * 85);
    const px = 96 + ((pct - 70) / 29) * 536;
    const py = 200 - effort * 1.24;
    body = `
      <line x1="96" y1="200" x2="640" y2="200" stroke="#7c98a8" stroke-width="2" />
      <line x1="96" y1="200" x2="96" y2="68" stroke="#7c98a8" stroke-width="2" />
      <path d="M 96 184 Q 320 176 480 144 T 632 72" fill="none" stroke="#ef5b4c" stroke-width="3.2" />
      <path d="M 96 188 Q 340 168 510 132 T 632 104" fill="none" stroke="#49d49d" stroke-width="2.6" stroke-dasharray="6 4" />
      <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="8" fill="#ffd479" stroke="#fff" stroke-width="2" />
      <text x="368" y="232" text-anchor="middle" fill="#ffd479" font-size="11.5" font-weight="700">${esc(L("From 70% Demo to 99.9% Production Quality", "从 70% 演示到 99.9% 生产稳定，越往后越吃测试功底"))}</text>
      <text x="200" y="102" fill="#ff9f96" font-size="11.5" font-weight="700">— ${esc(L("Vibe Coding (Bugs pile up fast)", "靠感觉盲跑（越改 Bug 越多）"))}</text>
      <text x="200" y="122" fill="#9ff5d1" font-size="11.5" font-weight="700">-- ${esc(L("Test-First + Automated Checks", "测试先行 + 自动化检查"))}</text>
      <rect x="440" y="142" width="188" height="44" rx="8" fill="#11222e" stroke="#ffd479" stroke-width="1.6" />
      <text x="534" y="161" text-anchor="middle" fill="#ffd479" font-size="11.5" font-weight="800">Target: ${pct}% Reliability</text>
      <text x="534" y="178" text-anchor="middle" fill="#cfe2ec" font-size="10.5">${esc(L(`Testing Effort: ${Math.round(effort)}%`, `所需测试投入：${Math.round(effort)}%`))}</text>`;
  } else if (figId === "b1_fig_00_2") {
    // Outer Loop Ownership: Plan · Direct · Test · Own interactive 4-pillar meter
    const activePillars = Math.max(1, Math.min(4, Math.ceil((val / 100) * 4)));
    const pillars = [
      { en: "1. Plan", zh: "1. 先规划", subEn: "Clear goal & non-goals", subZh: "定目标和不改啥" },
      { en: "2. Direct", zh: "2. 再指路", subEn: "Clean context & specs", subZh: "给对背景和格式" },
      { en: "3. Test", zh: "3. 加测试", subEn: "Automated pass/fail", subZh: "自动检查防翻车" },
      { en: "4. Own", zh: "4. 负全责", subEn: "Human review & taste", subZh: "人做最终把关" },
    ];
    body = pillars
      .map((p, idx) => {
        const x = 36 + idx * 168;
        const lit = idx < activePillars;
        return `<g transform="translate(${x},84)">
          <rect width="152" height="104" rx="12" fill="${lit ? "#153d36" : "#182834"}" stroke="${lit ? "#49d49d" : "#3a5363"}" stroke-width="${lit ? 2.4 : 1.5}" />
          <text x="76" y="40" text-anchor="middle" fill="${lit ? "#ffe3a3" : "#8ba5b4"}" font-size="13.5" font-weight="800">${esc(zh ? p.zh : p.en)}</text>
          <text x="76" y="70" text-anchor="middle" fill="${lit ? "#bfead9" : "#7892a1"}" font-size="11">${esc(zh ? p.subZh : p.subEn)}</text>
        </g>`;
      })
      .join("") +
      `<text x="362" y="226" text-anchor="middle" fill="#ffd479" font-size="11.5" font-weight="700">${esc(L(`${activePillars}/4 Outer-Loop Pillars Active`, `已点亮 ${activePillars}/4 项外环把关支柱`))}</text>`;
  } else if (figId === "b2_fig_07_1" || figId === "b2_fig_07_2" || figId === "b1_fig_18_1") {
    const rungs =
      figId === "b2_fig_07_1"
        ? ["L0 Manual", "L1 Assist", "L2 Chat", "L3 Loop", "L4 Harness", "L5 Dark"]
        : figId === "b2_fig_07_2"
          ? ["L1 Ad-Hoc", "L2 Collab", "L3 Manager", "L4 Orchest.", "L5 Fleet"]
          : ["Syntax", "Context", "Harness", "Judgment", "Taste"];
    const activeRung = Math.min(rungs.length - 1, Math.floor((val / 101) * rungs.length));
    body = rungs
      .map((label, idx) => {
        const w = 580 / rungs.length - 10;
        const x = 72 + idx * (w + 10);
        const h = 36 + idx * 22;
        const y = 212 - h;
        const lit = idx <= activeRung;
        return `<g>
          <rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${h}" rx="8" fill="${lit ? "#17433c" : "#162632"}" stroke="${lit ? "#49d49d" : "#3a5363"}" stroke-width="${idx === activeRung ? 2.6 : 1.5}" />
          <text x="${(x + w / 2).toFixed(1)}" y="${y + 22}" text-anchor="middle" fill="${lit ? "#ffe3a3" : "#8ba5b4"}" font-size="11" font-weight="700">${esc(label)}</text>
        </g>`;
      })
      .join("");
  } else if (figId === "b2_fig_10_4" || figId === "b2_fig_10_2") {
    const shift = Math.max(0, Math.min(1, (val - 10) / 90));
    const bars = [
      { name: "L1 Traditional", code: 68, spec: 16, verify: 16 },
      { name: "L4 Harnessed", code: Math.round(32 - shift * 14), spec: Math.round(38 + shift * 8), verify: Math.round(30 + shift * 6) },
      { name: "L5 Maestro Fleet", code: 8, spec: 52, verify: 40 },
    ];
    body =
      bars
        .map((b, idx) => {
          const y = 78 + idx * 44;
          const wCode = b.code * 4.5;
          const wSpec = b.spec * 4.5;
          const wVer = b.verify * 4.5;
          return `<g>
            <text x="26" y="${y + 18}" fill="#f2ead9" font-size="11.5" font-weight="700">${esc(b.name)}</text>
            <rect x="158" y="${y}" width="${wCode}" height="26" rx="4" fill="#3a667c" />
            <rect x="${158 + wCode}" y="${y}" width="${wSpec}" height="26" rx="4" fill="#d99a38" />
            <rect x="${158 + wCode + wSpec}" y="${y}" width="${wVer}" height="26" rx="4" fill="#34a87e" />
          </g>`;
        })
        .join("") +
      `<text x="160" y="232" fill="#89c5e0" font-size="11" font-weight="700">■ ${esc(L("Typing Code", "敲代码"))}</text>
       <text x="310" y="232" fill="#ffd479" font-size="11" font-weight="700">■ ${esc(L("Planning & Specs", "想方案、写需求"))}</text>
       <text x="515" y="232" fill="#8cf2c8" font-size="11" font-weight="700">■ ${esc(L("Testing & Reviewing", "测试、验收与把关"))}</text>`;
  } else if (figId === "b1_fig_14_1" || archetype === "ratchet") {
    const steps = 6;
    const activeStep = Math.max(1, Math.min(steps, Math.ceil((val / 100) * steps)));
    let pts = "";
    for (let i = 0; i < steps; i++) {
      const x1 = 76 + i * 98;
      const y1 = 198 - i * 20;
      const x2 = x1 + 98;
      const y2 = y1 - 20;
      pts += `${x1},${y1} ${x1 + 18},${y2} ${x2},${y2} `;
    }
    body = `
      <polyline points="${pts}" fill="none" stroke="#49d49d" stroke-width="3.2" />
      ${Array.from({ length: steps }, (_, i) => {
        const x = 94 + i * 98;
        const y = 178 - i * 20;
        const lit = i < activeStep;
        return `<circle cx="${x}" cy="${y}" r="8" fill="${lit ? "#ffd479" : "#253946"}" stroke="#49d49d" stroke-width="2" />
          <text x="${x}" y="${y + 24}" text-anchor="middle" fill="#a8c2d0" font-size="10">U${i + 1}</text>`;
      }).join("")}
      <text x="362" y="232" text-anchor="middle" fill="#ffd479" font-size="11.5" font-weight="700">${esc(L("Legacy Ratchet: Lock Behavior → Upgrade One Module → Never Slip Back", "老项目翻新：先用测试锁住现状 → 逐个模块改造 → 质量只升不降"))}</text>`;
  } else if (figId === "b1_fig_15_1" || figId === "b1_fig_16_1" || archetype === "debt") {
    const loops = Math.max(1, Math.min(14, val));
    const humanCeiling = 4;
    const overloaded = loops > humanCeiling;
    const throughput = loops <= humanCeiling ? loops * 22 : Math.max(30, 88 - (loops - humanCeiling) * 6);
    const comprehension = loops <= humanCeiling ? 92 - loops * 3 : Math.max(18, 80 - (loops - humanCeiling) * 9);
    const lx = 88 + ((loops - 1) / 13) * 556;
    body = `
      <rect x="88" y="68" width="160" height="132" fill="#133b35" opacity="0.38" />
      <rect x="248" y="68" width="400" height="132" fill="#4b1b1d" opacity="0.34" />
      <line x1="88" y1="200" x2="650" y2="200" stroke="#7c98a8" stroke-width="2" />
      <line x1="88" y1="200" x2="88" y2="68" stroke="#7c98a8" stroke-width="2" />
      <line x1="248" y1="68" x2="248" y2="200" stroke="#ffd479" stroke-width="2" stroke-dasharray="6 4" />
      <path d="M 88 184 Q 200 92 270 86 T 644 166" fill="none" stroke="#49d49d" stroke-width="3" />
      <path d="M 88 80 Q 230 90 360 132 T 644 188" fill="none" stroke="#ef5b4c" stroke-width="3" />
      <line x1="${lx.toFixed(1)}" y1="68" x2="${lx.toFixed(1)}" y2="200" stroke="#fff" stroke-width="2" />
      <text x="256" y="84" fill="#ffd479" font-size="10.5" font-weight="700">${esc(L("Human Review Limit (~3-4 tasks)", "一个人盯得过来的上限（约 3–4 个任务）"))}</text>
      <rect x="388" y="96" width="250" height="58" rx="8" fill="#0d1821" stroke="${overloaded ? "#ef5b4c" : "#49d49d"}" stroke-width="1.8" />
      <text x="513" y="117" text-anchor="middle" fill="${overloaded ? "#ff9b91" : "#9ff5d1"}" font-size="11.5" font-weight="800">${loops} Parallel Tasks · Understanding ${comprehension}%</text>
      <text x="513" y="136" text-anchor="middle" fill="#dce9f0" font-size="10.5">${esc(overloaded ? L("OVERLOADED: Merging code nobody understands", "超载了：光点合入，团队渐渐看不懂代码") : L(`HEALTHY PACE: Clean throughput ${throughput}%`, `健康节奏：有效产出 ${throughput}%`))}</text>`;
  } else if (figId === "b2_fig_09_2" || figId === "b1_fig_13_1" || figId === "b1_fig_13_2") {
    const gateCov = Math.max(10, Math.min(100, val));
    const deployFreq = Math.min(96, 52 + gateCov * 0.42);
    const cfr = Math.max(2, Math.round(42 - gateCov * 0.39));
    const mttr = Math.max(12, Math.round(180 - gateCov * 1.55));
    const reviewLoad = Math.max(18, Math.round(100 - gateCov * 0.65));
    const metrics = [
      { label: "Deploy Freq", v: `${Math.round(deployFreq)}/wk`, pct: deployFreq, color: "#49d49d" },
      { label: "Change Failure Rate", v: `${cfr}%`, pct: 100 - cfr * 2, color: cfr > 15 ? "#ef5b4c" : "#49d49d" },
      { label: "MTTR", v: `${mttr}m`, pct: Math.max(12, 100 - mttr * 0.48), color: mttr > 60 ? "#f2b857" : "#49d49d" },
      { label: "Human Review Load", v: `${reviewLoad}%`, pct: 100 - reviewLoad * 0.7, color: reviewLoad > 65 ? "#ef5b4c" : "#6ec1e4" },
    ];
    body = metrics
      .map((m, idx) => {
        const y = 76 + idx * 38;
        return `<g>
          <text x="32" y="${y + 16}" fill="#e9f2f7" font-size="11.5" font-weight="700">${esc(m.label)}</text>
          <rect x="190" y="${y + 2}" width="400" height="18" rx="6" fill="#182b37" />
          <rect x="190" y="${y + 2}" width="${Math.max(18, m.pct * 4)}" height="18" rx="6" fill="${m.color}" />
          <text x="604" y="${y + 16}" fill="${m.color}" font-size="12" font-weight="800">${esc(m.v)}</text>
        </g>`;
      })
      .join("");
  } else if (figId === "b2_fig_05_2") {
    const activePhase = val < 40 ? 0 : val < 75 ? 1 : 2;
    body = `
      <rect x="54" y="88" width="184" height="96" rx="12" fill="${activePhase === 0 ? "#682228" : "#4c1c20"}" stroke="#ff6b5b" stroke-width="${activePhase === 0 ? 3.5 : 2}" />
      <text x="146" y="118" text-anchor="middle" fill="#ffb3ab" font-weight="800" font-size="13">1. RED (You Write Test)</text>
      <text x="146" y="144" text-anchor="middle" fill="#f0c8c4" font-size="11">${esc(L("Define right behavior first", "人先写失败测试定预期"))}</text>
      <rect x="270" y="88" width="184" height="96" rx="12" fill="${activePhase === 1 ? "#195548" : "#133d34"}" stroke="#49d49d" stroke-width="${activePhase === 1 ? 3.5 : 2}" />
      <text x="362" y="118" text-anchor="middle" fill="#b4fbe0" font-weight="800" font-size="13">2. GREEN (AI Codes)</text>
      <text x="362" y="144" text-anchor="middle" fill="#9cdac2" font-size="11">${esc(L("AI iterates until it passes", "AI 改代码直到跑绿"))}</text>
      <rect x="486" y="88" width="184" height="96" rx="12" fill="${activePhase === 2 ? "#21435c" : "#1b3042"}" stroke="#6ec1e4" stroke-width="${activePhase === 2 ? 3.5 : 2}" />
      <text x="578" y="118" text-anchor="middle" fill="#c7ecff" font-weight="800" font-size="13">3. REFACTOR (Clean Up)</text>
      <text x="578" y="144" text-anchor="middle" fill="#a2c8dc" font-size="11">${esc(L("Tidy code while green", "有测试兜底放心重构"))}</text>
      <line x1="238" y1="136" x2="270" y2="136" stroke="#ffd479" stroke-width="3" />
      <line x1="454" y1="136" x2="486" y2="136" stroke="#ffd479" stroke-width="3" />`;
  } else if (archetype === "matrix") {
    const autonomyPos = 120 + (val / 100) * 440;
    const verifyPos = 190 - (val / 100) * 110;
    body = `
      <line x1="96" y1="205" x2="610" y2="205" stroke="#8aa4b3" stroke-width="2" />
      <line x1="96" y1="205" x2="96" y2="58" stroke="#8aa4b3" stroke-width="2" />
      <polygon points="98,203 585,203 585,68" fill="#173d36" opacity="0.45" />
      <polygon points="98,203 585,68 98,68" fill="#4a1d1f" opacity="0.32" />
      <circle cx="${autonomyPos.toFixed(1)}" cy="${verifyPos.toFixed(1)}" r="15" fill="#49d49d" stroke="#fff" stroke-width="2" />
      <text x="${autonomyPos.toFixed(1)}" y="${(verifyPos + 4).toFixed(1)}" text-anchor="middle" fill="#0d1821" font-size="10.5" font-weight="800">YOU</text>
      <circle cx="545" cy="176" r="14" fill="#ef5b4c" /><text x="545" y="180" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">S5!</text>
      <text x="355" y="234" text-anchor="middle" fill="#ffd479" font-size="11.5" font-weight="700">${esc(L("Give AI Only as Much Freedom as Your Tests Can Safely Catch", "给 AI 的自由度，不能超过自动检查能兜住的范围"))}</text>`;
  } else if (archetype === "spec") {
    const clarity = Math.max(10, Math.min(100, val));
    const wrongOpacity = Math.max(0.15, (100 - clarity) / 100);
    body = `
      <rect x="64" y="74" width="245" height="122" rx="12" fill="#461e22" stroke="#ef5b4c" stroke-width="2" opacity="${wrongOpacity.toFixed(2)}" />
      <text x="186" y="100" text-anchor="middle" fill="#ffb0a8" font-weight="700" font-size="13">${esc(L("Vague 1-Line Prompt", "一句模糊需求 → AI 乱猜"))}</text>
      <line x1="110" y1="145" x2="195" y2="118" stroke="#ef5b4c" stroke-width="2" opacity="${wrongOpacity.toFixed(2)}" />
      <line x1="110" y1="145" x2="215" y2="145" stroke="#ef5b4c" stroke-width="2" opacity="${wrongOpacity.toFixed(2)}" />
      <line x1="110" y1="145" x2="195" y2="174" stroke="#ef5b4c" stroke-width="2" opacity="${wrongOpacity.toFixed(2)}" />
      <text x="242" y="122" fill="#ff9e95" font-size="10.5">? OOM Crash</text>
      <text x="248" y="149" fill="#ff9e95" font-size="10.5">? Privacy Leak</text>
      <text x="242" y="177" fill="#ff9e95" font-size="10.5">? Wrong Auth</text>
      <rect x="378" y="74" width="282" height="122" rx="12" fill="#133a35" stroke="#49d49d" stroke-width="${clarity > 65 ? 3 : 1.6}" />
      <text x="519" y="100" text-anchor="middle" fill="#b8fbe0" font-weight="700" font-size="13">${esc(L("Clear Spec + Schema + Checks", "写清目标、接口格式与验收标准"))}</text>
      <text x="519" y="130" text-anchor="middle" fill="#9cdac2" font-size="11.5">Plan → Build → Verify</text>
      <text x="519" y="156" text-anchor="middle" fill="#ffd479" font-size="11">${esc(L(`Clarity: ${clarity}% (Prunes ${Math.round(clarity * 0.9)}% wrong guesses)`, `清晰度 ${clarity}%（帮你剪掉约 ${Math.round(clarity * 0.9)}% 瞎猜分支）`))}</text>`;
  } else if (archetype === "security") {
    const layers = Math.max(0, Math.min(3, Math.round(val)));
    const safe = layers >= 3;
    body = `
      <rect x="48" y="84" width="156" height="98" rx="10" fill="#4b1b29" stroke="#e066ff" stroke-width="2" />
      <text x="126" y="114" text-anchor="middle" fill="#f3b6ff" font-weight="700" font-size="12">${esc(L("Poisoned Issue + Fake Pkg", "带毒工单与假包陷阱"))}</text>
      <text x="126" y="140" text-anchor="middle" fill="#d9a6e5" font-size="10.5">huggingface-cli trap</text>
      <rect x="260" y="72" width="200" height="126" rx="12" fill="${safe ? "#153c37" : "#3a2518"}" stroke="${safe ? "#49d49d" : "#f2a942"}" stroke-width="2.6" />
      <text x="360" y="98" text-anchor="middle" fill="#bafbe0" font-weight="800" font-size="12.5">${esc(L(`${layers}/3 Security Layers On`, `已启用 ${layers}/3 道硬安全门禁`))}</text>
      <text x="360" y="124" text-anchor="middle" fill="${layers >= 1 ? "#9ff5d1" : "#788f9e"}" font-size="11">${layers >= 1 ? "✓" : "○"} 1. Screen Untrusted Text</text>
      <text x="360" y="146" text-anchor="middle" fill="${layers >= 2 ? "#9ff5d1" : "#788f9e"}" font-size="11">${layers >= 2 ? "✓" : "○"} 2. Pin Real Packages</text>
      <text x="360" y="168" text-anchor="middle" fill="${layers >= 3 ? "#9ff5d1" : "#788f9e"}" font-size="11">${layers >= 3 ? "✓" : "○"} 3. Git Secret &amp; PII Scan</text>
      <rect x="516" y="84" width="158" height="98" rx="10" fill="${safe ? "#133b35" : "#4b1b1d"}" stroke="${safe ? "#49d49d" : "#ef5b4c"}" stroke-width="2" />
      <text x="595" y="116" text-anchor="middle" fill="${safe ? "#b8fbe0" : "#ffb0a8"}" font-weight="700" font-size="12">${esc(safe ? L("Protected AI Agent", "安全无泄露") : L("Exposed to Attack!", "防线有缺口！")) }</text>
      <text x="595" y="142" text-anchor="middle" fill="#cfe2ec" font-size="10.5">${safe ? "0 Secret / PII Leaks" : "Risk of Key / Pkg Breach"}</text>
      <line x1="204" y1="133" x2="260" y2="133" stroke="#e066ff" stroke-width="2.5" />
      <line x1="460" y1="133" x2="516" y2="133" stroke="${safe ? "#49d49d" : "#ef5b4c"}" stroke-width="2.5" />`;
  } else if (archetype === "squad" || archetype === "factory") {
    const activeStage = Math.max(1, Math.min(6, Math.round(val))) - 1;
    const stages =
      archetype === "factory"
        ? ["1.Plan", "2.Spawn", "3.Monitor", "4.Verify", "5.Integrate", "6.Learn"]
        : ["Lead AI", "DB Agent", "API Agent", "UI Agent", "Reviewer", "Clean Merge"];
    body = stages
      .map((st, idx) => {
        const x = 44 + idx * 108;
        const isCurrent = idx === activeStage;
        const isDone = idx < activeStage;
        return `<g transform="translate(${x},92)">
          <rect width="94" height="82" rx="10" fill="${isCurrent ? "#1d5248" : isDone ? "#153632" : "#1c2e3a"}" stroke="${isCurrent ? "#ffd479" : isDone ? "#49d49d" : "#436073"}" stroke-width="${isCurrent ? 3 : 1.8}" />
          <text x="47" y="34" text-anchor="middle" fill="#f7efe0" font-size="11.2" font-weight="700">${esc(st)}</text>
          <text x="47" y="58" text-anchor="middle" fill="${isCurrent ? "#ffd479" : "#9ab5c4"}" font-size="9.6">${idx === 4 ? "Red-Zone Lock" : "1 File = 1 Owner"}</text>
        </g>`;
      })
      .join("");
  } else if (archetype === "loop") {
    // Interactive Inner Loop vs Outer Loop shift responding directly to slider %!
    const aiShare = Math.max(10, Math.min(95, val));
    const innerR = 34 + (aiShare / 100) * 30;
    body = `
      <circle cx="218" cy="140" r="88" fill="none" stroke="#f2b857" stroke-width="2.6" stroke-dasharray="8 5" />
      <circle cx="218" cy="140" r="${innerR.toFixed(1)}" fill="#17353d" stroke="#49d49d" stroke-width="2.8" />
      <text x="218" y="135" text-anchor="middle" fill="#f7f1df" font-weight="800" font-size="13">${esc(L("AI Inner Loop", "AI 内环干活"))}</text>
      <text x="218" y="155" text-anchor="middle" fill="#9ff5d1" font-size="11">${aiShare}% · Edit → Test → Fix</text>
      <rect x="386" y="72" width="292" height="58" rx="10" fill="#2a2216" stroke="#f2b857" stroke-width="2" />
      <text x="532" y="97" text-anchor="middle" fill="#ffe3a3" font-weight="700" font-size="13">${esc(L("Human Outer Loop (Direction & Taste)", "人管外环：定目标、设规则、把关结果"))}</text>
      <text x="532" y="117" text-anchor="middle" fill="#cbb993" font-size="11">Spec · Save Points · Stop Caps</text>
      <rect x="386" y="148" width="292" height="58" rx="10" fill="#16332f" stroke="#49d49d" stroke-width="2" />
      <text x="532" y="173" text-anchor="middle" fill="#b7f7dc" font-weight="700" font-size="13">${esc(L("Automated Checks Keep AI Honest", "靠自动化测试反馈对错，不靠瞎猜"))}</text>
      <text x="532" y="193" text-anchor="middle" fill="#94c6b5" font-size="11">Types · Unit Tests · Hidden Checks</text>
      <line x1="306" y1="116" x2="386" y2="100" stroke="#f2b857" stroke-width="2.4" />
      <line x1="386" y1="176" x2="306" y2="158" stroke="#49d49d" stroke-width="2.4" />`;
  } else {
    const strict = Math.max(10, Math.min(100, val));
    const barW = Math.round((strict / 100) * 150);
    body = `
      <rect x="66" y="76" width="184" height="122" rx="12" fill="#1b2d3a" stroke="#6ec1e4" stroke-width="2" />
      <text x="158" y="106" text-anchor="middle" fill="#d9f1ff" font-weight="700" font-size="13">KNOW (背景与规矩)</text>
      <text x="158" y="132" text-anchor="middle" fill="#9ec2d6" font-size="11">Rules · ADRs · AGENTS.md</text>
      <rect x="83" y="164" width="150" height="10" rx="5" fill="#10202b" />
      <rect x="83" y="164" width="${barW}" height="10" rx="5" fill="#6ec1e4" />
      <rect x="272" y="76" width="184" height="122" rx="12" fill="#2b2416" stroke="#f2b857" stroke-width="2" />
      <text x="364" y="106" text-anchor="middle" fill="#ffe3a3" font-weight="700" font-size="13">DO (工具与技能)</text>
      <text x="364" y="132" text-anchor="middle" fill="#d4bf94" font-size="11">Sandbox · Helper Skills</text>
      <rect x="289" y="164" width="150" height="10" rx="5" fill="#1c180f" />
      <rect x="289" y="164" width="${barW}" height="10" rx="5" fill="#f2b857" />
      <rect x="478" y="76" width="184" height="122" rx="12" fill="#133b35" stroke="#49d49d" stroke-width="2.4" />
      <text x="570" y="106" text-anchor="middle" fill="#bafbe0" font-weight="700" font-size="13">VERIFY (检查与清理)</text>
      <text x="570" y="132" text-anchor="middle" fill="#9ad8c1" font-size="11">Test-First TDD · Hooks</text>
      <rect x="495" y="164" width="150" height="10" rx="5" fill="#0d2621" />
      <rect x="495" y="164" width="${barW}" height="10" rx="5" fill="#49d49d" />`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="724" height="256" class="figure-svg" data-fig-id="${esc(figId)}" viewBox="0 0 724 256" role="img" aria-label="${esc(title)}">
    <rect width="724" height="256" rx="14" fill="#0f1b24" stroke="#355061" stroke-width="1.6" />
    <text x="22" y="28" fill="#ffd479" font-size="13.5" font-weight="800">${esc(title)}</text>
    <text x="22" y="46" fill="#88a6b5" font-size="11">${esc(subtitle)}</text>
    ${body}
  </svg>`;
}
