// Bright sunlit daylight precision SVG instruments for AgentOps Diorama V2.
// Renders Cohen's Kappa Matrix, Rogan-Gladen True Success Rate + Bootstrap 95% CI,
// RAG Metrics Bars, and the 4x4 Tool-Call Transition Failure Heatmap in warm parchment style.

import type { Lang } from "../types";

export function renderHeatmapSvg(heatmap: number[][], lang: Lang): string {
  const labels =
    lang === "zh"
      ? ["1.选工具", "2.填参数", "3.执行", "4.输出"]
      : ["1.Select", "2.Args", "3.Exec", "4.Output"];
  const cells: string[] = [];

  for (let r = 0; r < 4; r += 1) {
    for (let c = 0; c < 4; c += 1) {
      const val = heatmap[r]?.[c] ?? 0;
      let fill = "#d1fae5";
      let text = "#065f46";
      if (val >= 0.4) {
        fill = "#e25544";
        text = "#ffffff";
      } else if (val >= 0.2) {
        fill = "#f59e0b";
        text = "#ffffff";
      } else if (val >= 0.1) {
        fill = "#bfdbfe";
        text = "#1e3a8a";
      }
      const x = 66 + c * 52;
      const y = 26 + r * 28;
      cells.push(
        `<rect x="${x}" y="${y}" width="48" height="24" rx="5" fill="${fill}" stroke="#d6cbb8"/>
         <text x="${x + 24}" y="${y + 15}" text-anchor="middle" fill="${text}" font-size="10" font-weight="700" font-family="ui-monospace,monospace">${Math.round(val * 100)}%</text>`,
      );
    }
  }

  const headers = labels
    .map(
      (l, i) =>
        `<text x="${90 + i * 52}" y="17" text-anchor="middle" fill="#475569" font-size="9" font-weight="700" font-family="system-ui,sans-serif">${l}</text>
         <text x="60" y="${41 + i * 28}" text-anchor="end" fill="#475569" font-size="9" font-weight="700" font-family="system-ui,sans-serif">${l}</text>`,
    )
    .join("");

  return `<svg viewBox="0 0 282 146" width="100%" height="146" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Transition Failure Heatmap">
  <rect width="282" height="146" rx="10" fill="#fffdf8" stroke="#dfd3be"/>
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
  const xOf = (p: number): number => 20 + Math.max(0, Math.min(1, p)) * 240;
  const xObs = xOf(observed);
  const xTrue = xOf(trueRate);
  const xLo = xOf(ciLow);
  const xHi = xOf(ciHigh);

  return `<svg viewBox="0 0 282 106" width="100%" height="106" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Judge Calibration Gauge">
  <rect width="282" height="106" rx="10" fill="#fffdf8" stroke="#dfd3be"/>
  <text x="14" y="18" fill="#1f2937" font-size="10" font-weight="800" font-family="system-ui,sans-serif">${lang === "zh" ? "Rogan-Gladen 真实成功率 & 95% CI" : "Rogan-Gladen True Success & 95% CI"}</text>
  <text x="14" y="33" fill="#64748b" font-size="9" font-family="ui-monospace,monospace">TPR=${tpr.toFixed(2)}  TNR=${tnr.toFixed(2)}  Raw=${Math.round(observed * 100)}% → True=${Math.round(trueRate * 100)}%</text>
  <rect x="20" y="48" width="240" height="16" rx="8" fill="#ede5d5" stroke="#d5c6ac"/>
  <rect x="${xLo.toFixed(1)}" y="48" width="${Math.max(4, xHi - xLo).toFixed(1)}" height="16" rx="8" fill="rgba(22,152,115,0.35)"/>
  <line x1="${xObs.toFixed(1)}" y1="42" x2="${xObs.toFixed(1)}" y2="70" stroke="#d98218" stroke-width="2" stroke-dasharray="3 2"/>
  <line x1="${xTrue.toFixed(1)}" y1="40" x2="${xTrue.toFixed(1)}" y2="72" stroke="#169873" stroke-width="2.8"/>
  <text x="${xTrue.toFixed(1)}" y="92" text-anchor="middle" fill="#0f766e" font-size="9.5" font-weight="800" font-family="ui-monospace,monospace">True ${Math.round(trueRate * 100)}% [${Math.round(ciLow * 100)}–${Math.round(ciHigh * 100)}%]</text>
</svg>`;
}

export function renderKappaMatrixSvg(
  matrix: [number, number, number, number],
  percentAgreement: number,
  kappa: number,
  lang: Lang,
): string {
  const [a, b, c, d] = matrix;
  let kCol = "#169873";
  if (kappa < 0.6) kCol = "#e25544";
  else if (kappa < 0.78) kCol = "#d98218";

  return `<svg viewBox="0 0 282 104" width="100%" height="104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cohen's Kappa Matrix">
  <rect width="282" height="104" rx="10" fill="#fffdf8" stroke="#dfd3be"/>
  <g transform="translate(12,12)" font-family="ui-monospace,monospace" font-size="10" font-weight="700">
    <rect x="0" y="0" width="54" height="34" rx="6" fill="#d1fae5" stroke="#169873"/>
    <text x="27" y="21" text-anchor="middle" fill="#065f46">PP: ${a}</text>
    <rect x="60" y="0" width="54" height="34" rx="6" fill="#fee2e2" stroke="#e25544"/>
    <text x="87" y="21" text-anchor="middle" fill="#991b1b">PF: ${b}</text>
    <rect x="0" y="40" width="54" height="34" rx="6" fill="#fee2e2" stroke="#e25544"/>
    <text x="27" y="61" text-anchor="middle" fill="#991b1b">FP: ${c}</text>
    <rect x="60" y="40" width="54" height="34" rx="6" fill="#d1fae5" stroke="#169873"/>
    <text x="87" y="61" text-anchor="middle" fill="#065f46">FF: ${d}</text>
  </g>
  <text x="142" y="30" fill="#64748b" font-size="9.5" font-family="system-ui,sans-serif">${lang === "zh" ? "表面一致率 Percent" : "Percent Agreement"}</text>
  <text x="142" y="48" fill="#d98218" font-size="14" font-weight="800" font-family="ui-monospace,monospace">${Math.round(percentAgreement * 100)}%</text>
  <text x="142" y="68" fill="#64748b" font-size="9.5" font-family="system-ui,sans-serif">Cohen's Kappa (κ)</text>
  <text x="142" y="88" fill="${kCol}" font-size="16" font-weight="800" font-family="ui-monospace,monospace">${kappa.toFixed(2)}</text>
</svg>`;
}

export function renderRagBarsSvg(
  pAtK: number,
  rAtK: number,
  mrr: number,
  ndcg: number,
  lang: Lang,
): string {
  const rows = [
    { label: "Precision@k", val: pAtK, col: "#2563eb" },
    { label: "Recall@k", val: rAtK, col: "#0f766e" },
    { label: "MRR", val: mrr, col: "#7c4dff" },
    { label: "NDCG@k", val: ndcg, col: "#169873" },
  ];
  const bars = rows
    .map((r, i) => {
      const y = 24 + i * 20;
      const w = Math.max(8, Math.round(r.val * 160));
      return `<text x="10" y="${y + 10}" fill="#334155" font-size="9.5" font-weight="700" font-family="ui-monospace,monospace">${r.label}</text>
        <rect x="84" y="${y}" width="160" height="12" rx="6" fill="#ede5d5"/>
        <rect x="84" y="${y}" width="${w}" height="12" rx="6" fill="${r.col}"/>
        <text x="274" y="${y + 10}" text-anchor="end" fill="#1f2937" font-size="9.5" font-weight="800" font-family="ui-monospace,monospace">${r.val.toFixed(2)}</text>`;
    })
    .join("");

  return `<svg viewBox="0 0 282 108" width="100%" height="108" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RAG Retrieval Metrics">
  <rect width="282" height="108" rx="10" fill="#fffdf8" stroke="#dfd3be"/>
  <text x="10" y="15" fill="#1f2937" font-size="9.5" font-weight="800" font-family="system-ui,sans-serif">${lang === "zh" ? "RAG 检索排序质量实时仪表" : "Live RAG Ranking Telemetry"}</text>
  ${bars}
</svg>`;
}
