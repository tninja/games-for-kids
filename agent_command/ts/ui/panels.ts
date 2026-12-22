// Precision SVG scientific instruments for AgentOps Command:
//  - 6-Dimension Counterfactual Radar (Before vs After)
//  - 4x4 Tool-Call Transition Failure Heatmap (Evals Ch8)
//  - Rogan-Gladen True Success Rate & Bootstrap 95% CI Gauge (Evals Ch5)
//  - Cohen's Kappa vs Percent Agreement Matrix (Evals Ch4)
//  - RAG Precision@k / Recall@k / MRR / NDCG@k Bar Telemetry (Evals Ch7)

import { METRIC_LABELS, t } from "../content/i18n";
import type { HubMetrics, Lang } from "../types";

const METRIC_KEYS: Array<keyof HubMetrics> = [
  "accuracy",
  "resilience",
  "latency",
  "cost",
  "security",
  "trust",
];

function polar(cx: number, cy: number, radius: number, idx: number): [number, number] {
  const angle = -Math.PI / 2 + (idx * Math.PI * 2) / 6;
  return [cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius];
}

export function renderRadarSvg(before: HubMetrics, after: HubMetrics, lang: Lang): string {
  const cx = 145;
  const cy = 115;
  const maxR = 76;

  const rings = [0.33, 0.66, 1.0]
    .map((frac) => {
      const pts = METRIC_KEYS.map((_, i) => polar(cx, cy, maxR * frac, i).join(",")).join(" ");
      return `<polygon points="${pts}" fill="none" stroke="rgba(125,180,224,0.22)" stroke-width="1"/>`;
    })
    .join("");

  const axes = METRIC_KEYS.map((k, i) => {
    const [x, y] = polar(cx, cy, maxR, i);
    const [lx, ly] = polar(cx, cy, maxR + 22, i);
    const lbl = t(METRIC_LABELS[k], lang);
    return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(125,180,224,0.2)"/>
      <text x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="middle" fill="#b8d9f5" font-size="9.5" font-family="system-ui,sans-serif">${lbl}</text>`;
  }).join("");

  const polyFor = (m: HubMetrics): string =>
    METRIC_KEYS.map((k, i) => polar(cx, cy, (m[k] / 100) * maxR, i).map((v) => v.toFixed(1)).join(",")).join(" ");

  return `<svg viewBox="0 0 290 232" width="100%" height="220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="6-Metric Counterfactual Radar">
  <rect width="290" height="232" rx="10" fill="#071224" stroke="#1b375c"/>
  ${rings}
  ${axes}
  <polygon points="${polyFor(before)}" fill="rgba(255,184,77,0.18)" stroke="#ffb84d" stroke-width="1.8" stroke-dasharray="4 3"/>
  <polygon points="${polyFor(after)}" fill="rgba(56,232,255,0.28)" stroke="#38e8ff" stroke-width="2.2"/>
  <g transform="translate(18,214)" font-size="9.5" font-family="system-ui,sans-serif">
    <rect x="0" y="-8" width="10" height="10" rx="2" fill="#ffb84d"/>
    <text x="15" y="1" fill="#ffd99a">${lang === "zh" ? "改造前" : "Before"}</text>
    <rect x="92" y="-8" width="10" height="10" rx="2" fill="#38e8ff"/>
    <text x="107" y="1" fill="#9be8ff">${lang === "zh" ? "改造后" : "After"}</text>
  </g>
</svg>`;
}

export function renderHeatmapSvg(heatmap: number[][], lang: Lang): string {
  const labels =
    lang === "zh"
      ? ["1.选工具", "2.填参数", "3.执行", "4.输出"]
      : ["1.Select", "2.Args", "3.Exec", "4.Output"];
  const cells: string[] = [];

  for (let r = 0; r < 4; r += 1) {
    for (let c = 0; c < 4; c += 1) {
      const val = heatmap[r]?.[c] ?? 0;
      let fill = "#133a55";
      if (val >= 0.4) {
        fill = "#ff4668";
      } else if (val >= 0.2) {
        fill = "#ffb84d";
      } else if (val >= 0.1) {
        fill = "#2a6988";
      } else {
        fill = "#134e4a";
      }
      const x = 68 + c * 52;
      const y = 30 + r * 30;
      cells.push(
        `<rect x="${x}" y="${y}" width="48" height="26" rx="4" fill="${fill}" fill-opacity="0.82" stroke="#1e3c63"/>
         <text x="${x + 24}" y="${y + 16}" text-anchor="middle" fill="#ffffff" font-size="10" font-family="ui-monospace,monospace">${Math.round(val * 100)}%</text>`,
      );
    }
  }

  const headers = labels
    .map(
      (l, i) =>
        `<text x="${92 + i * 52}" y="20" text-anchor="middle" fill="#9be8ff" font-size="9" font-family="system-ui,sans-serif">${l}</text>
         <text x="62" y="${47 + i * 30}" text-anchor="end" fill="#9be8ff" font-size="9" font-family="system-ui,sans-serif">${l}</text>`,
    )
    .join("");

  return `<svg viewBox="0 0 284 162" width="100%" height="162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Transition Failure Heatmap">
  <rect width="284" height="162" rx="10" fill="#071224" stroke="#1b375c"/>
  ${headers}
  ${cells.join("")}
</svg>`;
}

export function renderJudgeGaugeSvg(
  observed: number,
  trueRate: number,
  ciLow: number,
  ciHigh: number,
  tpr: number,
  tnr: number,
  lang: Lang,
): string {
  const xOf = (p: number): number => 24 + Math.max(0, Math.min(1, p)) * 236;
  const xObs = xOf(observed);
  const xTrue = xOf(trueRate);
  const xLo = xOf(ciLow);
  const xHi = xOf(ciHigh);

  return `<svg viewBox="0 0 284 118" width="100%" height="118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Judge Calibration Gauge">
  <rect width="284" height="118" rx="10" fill="#071224" stroke="#1b375c"/>
  <text x="14" y="20" fill="#dbeeff" font-size="10" font-weight="700" font-family="system-ui,sans-serif">${lang === "zh" ? "Rogan-Gladen 真实成功率 & 95% Bootstrap CI" : "Rogan-Gladen True Success & 95% CI"}</text>
  <text x="14" y="36" fill="#9bc2e6" font-size="9" font-family="ui-monospace,monospace">TPR=${tpr.toFixed(2)}  TNR=${tnr.toFixed(2)}  Raw=${Math.round(observed * 100)}% → True=${Math.round(trueRate * 100)}%</text>
  <rect x="24" y="54" width="236" height="18" rx="9" fill="#102542" stroke="#24486f"/>
  <rect x="${xLo.toFixed(1)}" y="54" width="${Math.max(4, xHi - xLo).toFixed(1)}" height="18" rx="9" fill="rgba(52,245,168,0.45)"/>
  <line x1="${xObs.toFixed(1)}" y1="48" x2="${xObs.toFixed(1)}" y2="78" stroke="#ffb84d" stroke-width="2" stroke-dasharray="3 2"/>
  <line x1="${xTrue.toFixed(1)}" y1="46" x2="${xTrue.toFixed(1)}" y2="80" stroke="#34f5a8" stroke-width="2.6"/>
  <text x="${xObs.toFixed(1)}" y="96" text-anchor="middle" fill="#ffd166" font-size="8.5" font-family="ui-monospace,monospace">Raw ${Math.round(observed * 100)}%</text>
  <text x="${xTrue.toFixed(1)}" y="108" text-anchor="middle" fill="#7cf5c4" font-size="9" font-weight="700" font-family="ui-monospace,monospace">True ${Math.round(trueRate * 100)}% [${Math.round(ciLow * 100)}-${Math.round(ciHigh * 100)}%]</text>
</svg>`;
}

export function renderKappaMatrixSvg(
  matrix: [number, number, number, number],
  percentAgreement: number,
  kappa: number,
  lang: Lang,
): string {
  const [a, b, c, d] = matrix;
  let kCol = "#34f5a8";
  if (kappa < 0.6) {
    kCol = "#ff4668";
  } else if (kappa < 0.78) {
    kCol = "#ffb84d";
  }
  return `<svg viewBox="0 0 284 110" width="100%" height="110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cohen's Kappa Confusion Matrix">
  <rect width="284" height="110" rx="10" fill="#071224" stroke="#1b375c"/>
  <g transform="translate(14,14)" font-family="ui-monospace,monospace" font-size="10">
    <rect x="0" y="0" width="54" height="36" rx="5" fill="#134e4a" stroke="#34f5a8"/>
    <text x="27" y="22" text-anchor="middle" fill="#ffffff">PP: ${a}</text>
    <rect x="60" y="0" width="54" height="36" rx="5" fill="#4a1d30" stroke="#ff4668"/>
    <text x="87" y="22" text-anchor="middle" fill="#ffffff">PF: ${b}</text>
    <rect x="0" y="42" width="54" height="36" rx="5" fill="#4a1d30" stroke="#ff4668"/>
    <text x="27" y="64" text-anchor="middle" fill="#ffffff">FP: ${c}</text>
    <rect x="60" y="42" width="54" height="36" rx="5" fill="#134e4a" stroke="#34f5a8"/>
    <text x="87" y="64" text-anchor="middle" fill="#ffffff">FF: ${d}</text>
  </g>
  <text x="148" y="34" fill="#9bc2e6" font-size="9.5" font-family="system-ui,sans-serif">${lang === "zh" ? "表面一致率 Percent" : "Percent Agreement"}</text>
  <text x="148" y="52" fill="#ffd166" font-size="14" font-weight="700" font-family="ui-monospace,monospace">${Math.round(percentAgreement * 100)}%</text>
  <text x="148" y="74" fill="#9bc2e6" font-size="9.5" font-family="system-ui,sans-serif">Cohen's Kappa (κ)</text>
  <text x="148" y="94" fill="${kCol}" font-size="16" font-weight="700" font-family="ui-monospace,monospace">${kappa.toFixed(2)}</text>
</svg>`;
}

export function renderRagBarsSvg(
  pAtK: number,
  rAtK: number,
  mrr: number,
  ndcg: number,
  lang: Lang,
): string {
  const rows: Array<{ label: string; val: number; col: string }> = [
    { label: "Precision@k", val: pAtK, col: "#38e8ff" },
    { label: "Recall@k", val: rAtK, col: "#60a5fa" },
    { label: "MRR", val: mrr, col: "#a78bfa" },
    { label: "NDCG@k", val: ndcg, col: "#34f5a8" },
  ];
  const bars = rows
    .map((r, i) => {
      const y = 26 + i * 22;
      const w = Math.max(8, Math.round(r.val * 164));
      return `<text x="12" y="${y + 11}" fill="#cfe6fb" font-size="9.5" font-family="ui-monospace,monospace">${r.label}</text>
        <rect x="86" y="${y}" width="164" height="14" rx="5" fill="#102542"/>
        <rect x="86" y="${y}" width="${w}" height="14" rx="5" fill="${r.col}" fill-opacity="0.82"/>
        <text x="276" y="${y + 11}" text-anchor="end" fill="#ffffff" font-size="9.5" font-family="ui-monospace,monospace">${r.val.toFixed(2)}</text>`;
    })
    .join("");

  return `<svg viewBox="0 0 284 118" width="100%" height="118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RAG Retrieval Metrics">
  <rect width="284" height="118" rx="10" fill="#071224" stroke="#1b375c"/>
  <text x="12" y="16" fill="#9be8ff" font-size="9.5" font-weight="700" font-family="system-ui,sans-serif">${lang === "zh" ? "RAG 检索排序质量实时仪表" : "Live RAG Retrieval Quality Telemetry"}</text>
  ${bars}
</svg>`;
}
