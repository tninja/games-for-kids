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

  return `<svg class="circuit-svg" viewBox="0 0 774 226" role="img" aria-label="Agentic Engineering Loop Circuit">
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
      label: ["Context Window Saturation (k tokens)", "上下文窗口填充度（k Tokens）"],
      unit: "k",
      min: 5,
      max: 180,
      defaultVal: 45,
    };
  }
  if (figId === "b1_fig_15_1" || figId === "b1_fig_12_1" || figId === "b1_fig_16_1" || archetype === "debt") {
    return {
      label: ["Concurrent Autonomous Agent Loops (WIP)", "同时运行的并行智能体回路数（WIP）"],
      unit: " loops",
      min: 1,
      max: 14,
      defaultVal: 3,
    };
  }
  if (figId === "b2_fig_01_2" || figId === "b2_fig_05_1") {
    return {
      label: ["Target Production Reliability Bar (%)", "目标生产可靠性门槛（九之行军 %）"],
      unit: "%",
      min: 70,
      max: 99,
      defaultVal: 95,
    };
  }
  if (figId === "b2_fig_09_2" || figId === "b1_fig_13_1") {
    return {
      label: ["Automated Harness Verification Coverage (%)", "自动化挽具与对抗审查覆盖率（%）"],
      unit: "%",
      min: 10,
      max: 100,
      defaultVal: 80,
    };
  }
  return {
    label: ["Verification & Harness Strictness (%)", "挽具约束与检定严格度（%）"],
    unit: "%",
    min: 10,
    max: 100,
    defaultVal: 75,
  };
}

export function renderFigureSchematicSvg(
  figRow: readonly [string, number, string, string, string, string, string, FigureArchetype],
  lang: Language,
  useMetaphor: boolean,
  sliderVal?: number,
): string {
  const [figId, bookNum, unit, fileName, titleEn, titleZh, , archetype] = figRow;
  const title = lang === "zh" ? titleZh : titleEn;
  const subtitle = `${bookNum === 1 ? "Osmani" : "Merced"} · ${unit.toUpperCase()} · ${fileName}`;
  const meta = getFigureSliderMeta(figId, archetype);
  const val = sliderVal ?? meta.defaultVal;
  const zh = lang === "zh";

  const L = (enEng: string, zhEng: string, enArc?: string, zhArc?: string): string => {
    if (useMetaphor && enArc && zhArc) return zh ? zhArc : enArc;
    return zh ? zhEng : enEng;
  };

  let body = "";

  // 1. Attention Degradation & Context Window Desk (b1_fig_04_1, b2_fig_03_1, b2_fig_03_3)
  if (figId === "b1_fig_04_1" || figId === "b2_fig_03_1" || figId === "b2_fig_03_3" || archetype === "context") {
    const tokens = Math.max(5, Math.min(180, val));
    // U-shaped sweet spot: starved (<20k) or polluted (>80k) drops signal!
    const recall = tokens < 18 ? 55 + tokens * 2.1 : tokens <= 55 ? 96 - (tokens - 18) * 0.15 : Math.max(28, 90 - (tokens - 55) * 0.55);
    const px = 88 + ((tokens - 5) / 175) * 560;
    const py = 200 - (recall / 100) * 124;
    const zoneColor = tokens < 18 ? "#f0a84b" : tokens <= 65 ? "#49d49d" : "#ef5b4c";
    const zoneText =
      tokens < 18
        ? L("STARVATION: Hallucinating repo rules", "饥饿极：背景缺失引发幻觉")
        : tokens <= 65
          ? L("SWEET SPOT: High-signal ADRs + Schemas", "黄金区：高信噪比 ADR + Schema")
          : L("POLLUTION ROT: ADR lost in the middle!", "污染极：核心铁律淹没在大海捞针中！");
    body = `
      <rect x="88" y="68" width="110" height="132" fill="#462b17" opacity="0.35" />
      <rect x="198" y="68" width="165" height="132" fill="#133d35" opacity="0.42" />
      <rect x="363" y="68" width="290" height="132" fill="#4a1c22" opacity="0.38" />
      <line x1="88" y1="200" x2="656" y2="200" stroke="#7c98a8" stroke-width="2" />
      <line x1="88" y1="200" x2="88" y2="68" stroke="#7c98a8" stroke-width="2" />
      <path d="M 88 134 Q 160 76 260 80 T 460 124 T 650 170" fill="none" stroke="#ffd479" stroke-width="3" />
      <line x1="${px.toFixed(1)}" y1="68" x2="${px.toFixed(1)}" y2="200" stroke="${zoneColor}" stroke-width="2" stroke-dasharray="5 4" />
      <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="8" fill="${zoneColor}" stroke="#fff" stroke-width="2" />
      <text x="372" y="226" text-anchor="middle" fill="#a8c3d1" font-size="11.5">${esc(L("Input Context Size (5k -> 180k tokens)", "输入上下文体积（5k -> 180k Tokens）"))}</text>
      <text x="142" y="88" text-anchor="middle" fill="#ffd18b" font-size="10.5" font-weight="700">${esc(L("Starved", "饥饿极"))}</text>
      <text x="280" y="88" text-anchor="middle" fill="#9ff5d1" font-size="10.5" font-weight="700">${esc(L("Curated ADRs", "策展甜点区"))}</text>
      <text x="508" y="88" text-anchor="middle" fill="#ffa39b" font-size="10.5" font-weight="700">${esc(L("Context Rot / 40 MCPs", "污染腐烂区"))}</text>
      <rect x="372" y="102" width="272" height="44" rx="8" fill="#0d1821" stroke="${zoneColor}" stroke-width="1.6" />
      <text x="508" y="121" text-anchor="middle" fill="${zoneColor}" font-size="11.5" font-weight="800">${tokens}k tokens · Recall ${Math.round(recall)}%</text>
      <text x="508" y="138" text-anchor="middle" fill="#dce9f0" font-size="10.5">${esc(zoneText)}</text>`;
  } else if (figId === "b2_fig_01_2" || figId === "b2_fig_05_1") {
    // 70% Wall & March of Nines Exponential Effort Curve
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
      <text x="368" y="226" text-anchor="middle" fill="#ffd479" font-size="11.5" font-weight="700">${esc(L("Production Reliability: 70% Demo -> 90% -> 99% -> 99.9%", "生产可靠度攀升：70% 演示 -> 90% -> 99% -> 99.9%（九之行军）"))}</text>
      <text x="200" y="102" fill="#ff9f96" font-size="11.5" font-weight="700">— ${esc(L("Vibe Coding (Entropy Explosion)", "Vibe Coding（无验证熵增崩塌）"))}</text>
      <text x="200" y="122" fill="#9ff5d1" font-size="11.5" font-weight="700">-- ${esc(L("AI-TDD + Deterministic Gates", "AI-TDD 红绿闭环 + 确定性门禁"))}</text>
      <rect x="440" y="142" width="188" height="44" rx="8" fill="#11222e" stroke="#ffd479" stroke-width="1.6" />
      <text x="534" y="161" text-anchor="middle" fill="#ffd479" font-size="11.5" font-weight="800">Target: ${pct}% Reliability</text>
      <text x="534" y="178" text-anchor="middle" fill="#cfe2ec" font-size="10.5">${esc(L(`Verification Load: ${Math.round(effort)}%`, `所需验证工程投入：${Math.round(effort)}%`))}</text>`;
  } else if (figId === "b2_fig_07_1" || figId === "b2_fig_07_2" || figId === "b1_fig_18_1") {
    // Stepped Maturity Ladder (SAE L0-L5 / AEMM L1-L5 / Agency Ladder)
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
        const y = 204 - h;
        const lit = idx <= activeRung;
        return `<g>
          <rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${h}" rx="8" fill="${lit ? "#17433c" : "#162632"}" stroke="${lit ? "#49d49d" : "#3a5363"}" stroke-width="${idx === activeRung ? 2.6 : 1.5}" />
          <text x="${(x + w / 2).toFixed(1)}" y="${y + 22}" text-anchor="middle" fill="${lit ? "#ffe3a3" : "#8ba5b4"}" font-size="11" font-weight="700">${esc(label)}</text>
        </g>`;
      })
      .join("");
  } else if (figId === "b2_fig_10_4" || figId === "b2_fig_10_2") {
    // Sarah's Workday Time Allocation Inversion Bars (L1 vs L4 vs L5)
    const bars = [
      { name: "L1 Traditional", code: 68, spec: 16, verify: 16 },
      { name: "L4 Harnessed", code: 22, spec: 44, verify: 34 },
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
      `<text x="160" y="224" fill="#89c5e0" font-size="11" font-weight="700">■ ${esc(L("Manual Typing", "手敲语法"))}</text>
       <text x="310" y="224" fill="#ffd479" font-size="11" font-weight="700">■ ${esc(L("Intent / Spec / Architecture", "架构意图与契约设计"))}</text>
       <text x="515" y="224" fill="#8cf2c8" font-size="11" font-weight="700">■ ${esc(L("Verify / Receipts / Taste", "检定回执与品味裁决"))}</text>`;
  } else if (figId === "b1_fig_14_1" || archetype === "ratchet") {
    // Brownfield Quality Ratchet (One-Way Teeth Preventing Regression)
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
      <text x="362" y="224" text-anchor="middle" fill="#ffd479" font-size="11.5" font-weight="700">${esc(L("Brownfield Ratchet: Lock Behavior -> Migrate Complete Unit -> Quality Never Regresses", "存量单向棘轮：特征测试锁死现状 -> 按完整单元迁移 -> 质量只进不退"))}</text>`;
  } else if (figId === "b1_fig_15_1" || figId === "b1_fig_16_1" || archetype === "debt") {
    // Orchestration Tax WIP Ceiling & Three Debts Mutual Spiral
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
      <text x="256" y="84" fill="#ffd479" font-size="10.5" font-weight="700">${esc(L("Serial Human WIP Ceiling (~3-4 loops)", "人类串行心智天花板（~3-4 路）"))}</text>
      <rect x="388" y="96" width="250" height="58" rx="8" fill="#0d1821" stroke="${overloaded ? "#ef5b4c" : "#49d49d"}" stroke-width="1.8" />
      <text x="513" y="117" text-anchor="middle" fill="${overloaded ? "#ff9b91" : "#9ff5d1"}" font-size="11.5" font-weight="800">${loops} Parallel Loops · Comp ${comprehension}%</text>
      <text x="513" y="136" text-anchor="middle" fill="#dce9f0" font-size="10.5">${esc(overloaded ? L("DEBT SPIRAL: Surrender + Comprehension Collapse", "认知投降！理解债与意图债互激雪崩") : L("SUSTAINABLE: Verified Throughput " + throughput + "%", "健康区间：有效吞吐 " + throughput + "%"))}</text>`;
  } else if (figId === "b2_fig_09_2" || figId === "b1_fig_13_1" || figId === "b1_fig_13_2") {
    // Balanced DORA 4-Metric Dashboard vs Acceleration Whiplash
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
        const y = 76 + idx * 36;
        return `<g>
          <text x="32" y="${y + 16}" fill="#e9f2f7" font-size="11.5" font-weight="700">${esc(m.label)}</text>
          <rect x="190" y="${y + 2}" width="400" height="18" rx="6" fill="#182b37" />
          <rect x="190" y="${y + 2}" width="${Math.max(18, m.pct * 4)}" height="18" rx="6" fill="${m.color}" />
          <text x="604" y="${y + 16}" fill="${m.color}" font-size="12" font-weight="800">${esc(m.v)}</text>
        </g>`;
      })
      .join("");
  } else if (figId === "b2_fig_05_2") {
    // AI-TDD Red-Green-Refactor Ownership Ring
    body = `
      <rect x="54" y="88" width="184" height="96" rx="12" fill="#4c1c20" stroke="#ff6b5b" stroke-width="2.4" />
      <text x="146" y="118" text-anchor="middle" fill="#ffb3ab" font-weight="800" font-size="13">1. RED (Human Intent)</text>
      <text x="146" y="144" text-anchor="middle" fill="#f0c8c4" font-size="11">${esc(L("Write failing test first", "人类先写失败断言锁意图"))}</text>
      <rect x="270" y="88" width="184" height="96" rx="12" fill="#133d34" stroke="#49d49d" stroke-width="2.4" />
      <text x="362" y="118" text-anchor="middle" fill="#b4fbe0" font-weight="800" font-size="13">2. GREEN (Agent Loop)</text>
      <text x="362" y="144" text-anchor="middle" fill="#9cdac2" font-size="11">${esc(L("Iterate until tests pass", "智能体迭代实现跑通绿灯"))}</text>
      <rect x="486" y="88" width="184" height="96" rx="12" fill="#1b3042" stroke="#6ec1e4" stroke-width="2.4" />
      <text x="578" y="118" text-anchor="middle" fill="#c7ecff" font-weight="800" font-size="13">3. REFACTOR (Guarded)</text>
      <text x="578" y="144" text-anchor="middle" fill="#a2c8dc" font-size="11">${esc(L("Clean design under green", "绿灯保护下安全重构"))}</text>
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
      <text x="355" y="226" text-anchor="middle" fill="#ffd479" font-size="11.5" font-weight="700">${esc(L("Autonomy Depth (S1 -> S5) vs. Verification & Orchestration Scale", "自主深度（S1–S5）× 检定承载力双轴星盘"))}</text>`;
  } else if (archetype === "spec") {
    body = `
      <rect x="64" y="74" width="245" height="122" rx="12" fill="#461e22" stroke="#ef5b4c" stroke-width="2" />
      <text x="186" y="100" text-anchor="middle" fill="#ffb0a8" font-weight="700" font-size="13">${esc(L("Ambiguous English Wish", "模糊自然语言分叉树"))}</text>
      <line x1="110" y1="145" x2="195" y2="118" stroke="#ef5b4c" stroke-width="2" />
      <line x1="110" y1="145" x2="215" y2="145" stroke="#ef5b4c" stroke-width="2" />
      <line x1="110" y1="145" x2="195" y2="174" stroke="#ef5b4c" stroke-width="2" />
      <text x="242" y="122" fill="#ff9e95" font-size="10.5">? OOM Dump</text>
      <text x="248" y="149" fill="#ff9e95" font-size="10.5">? Leak PII</text>
      <text x="242" y="177" fill="#ff9e95" font-size="10.5">? Wrong Auth</text>
      <rect x="378" y="74" width="282" height="122" rx="12" fill="#133a35" stroke="#49d49d" stroke-width="2.5" />
      <text x="519" y="100" text-anchor="middle" fill="#b8fbe0" font-weight="700" font-size="13">${esc(L("Intent + OpenAPI Schema + Check", "可执行契约（意图+Schema+检定）", "Spec Casting Mold", "精密契约浇筑模"))}</text>
      <text x="519" y="130" text-anchor="middle" fill="#9cdac2" font-size="11.5">Plan -> Build -> Verify</text>
      <text x="519" y="156" text-anchor="middle" fill="#ffd479" font-size="11">${esc(L("Outcome + Non-Goals + Pre-Check", "成果 + 非目标 + 前置验收脚本"))}</text>`;
  } else if (archetype === "security") {
    body = `
      <rect x="52" y="84" width="156" height="98" rx="10" fill="#4b1b29" stroke="#e066ff" stroke-width="2" />
      <text x="130" y="114" text-anchor="middle" fill="#f3b6ff" font-weight="700" font-size="12">${esc(L("Indirect Injection + Squat", "间接注入与幻觉包投毒"))}</text>
      <text x="130" y="140" text-anchor="middle" fill="#d9a6e5" font-size="10.5">huggingface-cli trap</text>
      <rect x="266" y="72" width="190" height="122" rx="12" fill="#153c37" stroke="#49d49d" stroke-width="2.6" />
      <text x="361" y="100" text-anchor="middle" fill="#bafbe0" font-weight="800" font-size="12.5">${esc(L("Defense-in-Depth Gates", "纵深机械安全门禁"))}</text>
      <text x="361" y="126" text-anchor="middle" fill="#9ad8c1" font-size="11">1. Context Input Sieve</text>
      <text x="361" y="147" text-anchor="middle" fill="#9ad8c1" font-size="11">2. Lockfile Registry Pin</text>
      <text x="361" y="168" text-anchor="middle" fill="#9ad8c1" font-size="11">3. Git Secret &amp; PII Gate</text>
      <rect x="512" y="84" width="156" height="98" rx="10" fill="#1b303d" stroke="#ffd479" stroke-width="2" />
      <text x="590" y="116" text-anchor="middle" fill="#ffe7ad" font-weight="700" font-size="12">${esc(L("Guarded Insider Agent", "受护佑的高权限代理"))}</text>
      <text x="590" y="142" text-anchor="middle" fill="#b7cad6" font-size="10.5">Zero Secret / PII Leak</text>
      <line x1="208" y1="133" x2="266" y2="133" stroke="#e066ff" stroke-width="2.5" />
      <line x1="456" y1="133" x2="512" y2="133" stroke="#49d49d" stroke-width="2.5" />`;
  } else if (archetype === "squad" || archetype === "factory") {
    const stages =
      archetype === "factory"
        ? ["1.Plan", "2.Spawn", "3.Monitor", "4.Verify", "5.Integrate", "6.Retro"]
        : ["Orchestrator", "Subagent DB", "Subagent API", "Subagent UI", "Indep. Grader", "Clean Merge"];
    body = stages
      .map((st, idx) => {
        const x = 44 + idx * 108;
        const isGate = idx === 3 || idx === 4;
        return `<g transform="translate(${x},92)">
          <rect width="94" height="78" rx="10" fill="${isGate ? "#153d36" : "#1c2e3a"}" stroke="${isGate ? "#49d49d" : "#f2b857"}" stroke-width="2" />
          <text x="47" y="34" text-anchor="middle" fill="#f7efe0" font-size="11.2" font-weight="700">${esc(st)}</text>
          <text x="47" y="56" text-anchor="middle" fill="#9ab5c4" font-size="9.6">${idx === 4 ? "Red-Zone Lock" : "1-File-1-Owner"}</text>
        </g>`;
      })
      .join("");
  } else if (archetype === "loop") {
    body = `
      <circle cx="220" cy="134" r="56" fill="#17353d" stroke="#49d49d" stroke-width="2.5" />
      <text x="220" y="128" text-anchor="middle" fill="#f7f1df" font-weight="700" font-size="13">${esc(L("Inner Control Loop", "内环执行与纠偏"))}</text>
      <text x="220" y="148" text-anchor="middle" fill="#9ec5cb" font-size="11">Predict -> Tool -> Check</text>
      <circle cx="220" cy="134" r="88" fill="none" stroke="#f2b857" stroke-width="2.5" stroke-dasharray="8 5" />
      <rect x="394" y="68" width="246" height="54" rx="10" fill="#2a2216" stroke="#f2b857" stroke-width="2" />
      <text x="517" y="92" text-anchor="middle" fill="#ffe3a3" font-weight="700" font-size="13">${esc(L("Human Outer Loop Ownership", "人类外环主权：意图·品味·追责"))}</text>
      <text x="517" y="110" text-anchor="middle" fill="#cbb993" font-size="11">Spec · Checkpoints · Kill Criteria</text>
      <rect x="394" y="146" width="246" height="54" rx="10" fill="#16332f" stroke="#49d49d" stroke-width="2" />
      <text x="517" y="170" text-anchor="middle" fill="#b7f7dc" font-weight="700" font-size="13">${esc(L("External Error Feedback Signal", "外部确定性误差反馈环"))}</text>
      <text x="517" y="188" text-anchor="middle" fill="#94c6b5" font-size="11">Types · Tests · Holdout Oracle</text>
      <line x1="308" y1="112" x2="394" y2="94" stroke="#f2b857" stroke-width="2.4" />
      <line x1="394" y1="172" x2="308" y2="154" stroke="#49d49d" stroke-width="2.4" />`;
  } else {
    // Know / Do / Verify 6-Component Project Harness & Maestro Triad
    body = `
      <rect x="66" y="76" width="184" height="114" rx="12" fill="#1b2d3a" stroke="#6ec1e4" stroke-width="2" />
      <text x="158" y="106" text-anchor="middle" fill="#d9f1ff" font-weight="700" font-size="13">KNOW (认知层)</text>
      <text x="158" y="132" text-anchor="middle" fill="#9ec2d6" font-size="11">Rules · ADRs · AGENTS.md</text>
      <text x="158" y="154" text-anchor="middle" fill="#9ec2d6" font-size="11">Comprehension Memo</text>
      <rect x="272" y="76" width="184" height="114" rx="12" fill="#2b2416" stroke="#f2b857" stroke-width="2" />
      <text x="364" y="106" text-anchor="middle" fill="#ffe3a3" font-weight="700" font-size="13">DO (执行层)</text>
      <text x="364" y="132" text-anchor="middle" fill="#d4bf94" font-size="11">Sandboxed Tools · Skills</text>
      <text x="364" y="154" text-anchor="middle" fill="#d4bf94" font-size="11">Anti-Rationalization</text>
      <rect x="478" y="76" width="184" height="114" rx="12" fill="#133b35" stroke="#49d49d" stroke-width="2.4" />
      <text x="570" y="106" text-anchor="middle" fill="#bafbe0" font-weight="700" font-size="13">VERIFY (检定层)</text>
      <text x="570" y="132" text-anchor="middle" fill="#9ad8c1" font-size="11">Human RED TDD · Hooks</text>
      <text x="570" y="154" text-anchor="middle" fill="#9ad8c1" font-size="11">Holdout Evals · GC</text>`;
  }

  return `<svg class="figure-svg" data-fig-id="${esc(figId)}" viewBox="0 0 724 244" role="img" aria-label="${esc(title)}">
    <rect width="724" height="244" rx="14" fill="#0f1b24" stroke="#355061" stroke-width="1.6" />
    <text x="22" y="28" fill="#ffd479" font-size="13.5" font-weight="800">${esc(title)}</text>
    <text x="22" y="46" fill="#88a6b5" font-size="11">${esc(subtitle)}</text>
    ${body}
  </svg>`;
}
