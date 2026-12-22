// Shared precision SVG visualizers (6D System-Wide Fitness Radar,
// Ca/Ce Distance-from-Main-Sequence Scatter Plot, and DSM Matrix)
// overlaid seamlessly alongside both 2D and 3D Bio-Citadel views.

import { DIMENSION_LABELS, t } from "../content/i18n";
import type { EngineeringMetrics, Language, SixDimensions } from "../types";

const DIM_KEYS: Array<keyof SixDimensions> = [
  "evolvability",
  "cycleTime",
  "resiliency",
  "performance",
  "security",
  "cognitiveBudget",
];

function polar(cx: number, cy: number, r: number, index: number, total: number): [number, number] {
  const ang = -Math.PI / 2 + (Math.PI * 2 * index) / total;
  return [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r];
}

export function renderRadarSvg(
  current: SixDimensions,
  baseline: SixDimensions | null,
  lang: Language,
): string {
  const cx = 132;
  const cy = 110;
  const maxR = 76;

  let grid = "";
  for (const level of [0.33, 0.66, 1]) {
    const pts = DIM_KEYS.map((_, i) => polar(cx, cy, maxR * level, i, DIM_KEYS.length).join(",")).join(" ");
    grid += `<polygon points="${pts}" fill="none" stroke="rgba(126,249,255,0.16)" stroke-width="1"/>`;
  }
  for (let i = 0; i < DIM_KEYS.length; i += 1) {
    const [x, y] = polar(cx, cy, maxR, i, DIM_KEYS.length);
    grid += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(126,249,255,0.14)"/>`;
  }

  let basePoly = "";
  if (baseline) {
    const bPts = DIM_KEYS.map((k, i) =>
      polar(cx, cy, (baseline[k] / 100) * maxR, i, DIM_KEYS.length).join(","),
    ).join(" ");
    basePoly = `<polygon points="${bPts}" fill="rgba(255,179,71,0.16)" stroke="#ffb347" stroke-width="1.6" stroke-dasharray="4 3"/>`;
  }

  const curPts = DIM_KEYS.map((k, i) =>
    polar(cx, cy, (current[k] / 100) * maxR, i, DIM_KEYS.length).join(","),
  ).join(" ");

  let labels = "";
  for (let i = 0; i < DIM_KEYS.length; i += 1) {
    const k = DIM_KEYS[i];
    const [lx, ly] = polar(cx, cy, maxR + 22, i, DIM_KEYS.length);
    const short = t(DIMENSION_LABELS[k], lang).split(" ")[0];
    const val = current[k];
    const delta = baseline ? val - baseline[k] : 0;
    const deltaStr =
      baseline && delta !== 0 ? ` (${delta > 0 ? "+" : ""}${delta})` : "";
    labels += `<text x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="middle" fill="#cfeef7" font-size="9.5" font-weight="600">${short} ${val}${deltaStr}</text>`;
  }

  return `
    <svg viewBox="0 0 264 222" class="radar-svg">
      ${grid}
      ${basePoly}
      <polygon points="${curPts}" fill="rgba(62,242,165,0.24)" stroke="#3ef2a5" stroke-width="2.2"/>
      ${labels}
    </svg>`;
}

export function renderMainSequenceSvg(
  metrics: EngineeringMetrics,
  selectedNodeId: string | null,
  lang: Language,
): string {
  const x0 = 32;
  const y0 = 16;
  const w = 196;
  const h = 148;

  let dots = "";
  for (const m of metrics.coupling) {
    const px = x0 + m.instability * w;
    const py = y0 + (1 - m.abstractness) * h;
    const col =
      m.zone === "zone_of_pain"
        ? "#ff4d6d"
        : m.zone === "zone_of_uselessness"
          ? "#ffb347"
          : "#3ef2a5";
    const sel = m.nodeId === selectedNodeId;
    dots += `<g class="ms-dot" data-node="${m.nodeId}" style="cursor:pointer">
      <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${sel ? 7 : 5}" fill="${col}" stroke="${sel ? "#fff" : "#061621"}" stroke-width="${sel ? 2 : 1.2}"/>
      <text x="${(px + 7).toFixed(1)}" y="${(py + 3).toFixed(1)}" fill="#d9f4fb" font-size="8.5">${m.nodeId} (D=${m.distance})</text>
    </g>`;
  }

  return `
    <svg viewBox="0 0 250 190" class="ms-svg">
      <rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="6" fill="#071d2c" stroke="#285c75"/>
      <polygon points="${x0},${y0 + h} ${x0},${y0 + h * 0.58} ${x0 + w * 0.42},${y0 + h}" fill="rgba(255,77,109,0.22)"/>
      <polygon points="${x0 + w},${y0} ${x0 + w},${y0 + h * 0.42} ${x0 + w * 0.58},${y0}" fill="rgba(255,179,71,0.22)"/>
      <line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0 + h}" stroke="#3ef2a5" stroke-width="1.8" stroke-dasharray="4 3"/>
      ${dots}
      <text x="${x0 + 4}" y="${y0 + h - 5}" fill="#ff8fa3" font-size="8.5">${lang === "zh" ? "痛苦区" : "Pain"}</text>
      <text x="${x0 + w - 4}" y="${y0 + 12}" text-anchor="end" fill="#ffd166" font-size="8.5">${lang === "zh" ? "无用区" : "Useless"}</text>
      <text x="${x0 + w / 2}" y="182" text-anchor="middle" fill="#8ed8e8" font-size="9">${lang === "zh" ? "不稳定性 I = Ce/(Ca+Ce) →" : "Instability I ->"}</text>
      <text x="12" y="${y0 + h / 2}" text-anchor="middle" fill="#8ed8e8" font-size="9" transform="rotate(-90 12 ${y0 + h / 2})">${lang === "zh" ? "抽象度 A →" : "Abstractness A ->"}</text>
    </svg>`;
}

export function renderDsmHtml(metrics: EngineeringMetrics): string {
  const { nodeIds, matrix } = metrics.dsm;
  if (nodeIds.length === 0) return "";
  const cycleSet = new Set<string>();
  for (const c of metrics.cycles) {
    for (const id of c) cycleSet.add(id);
  }
  let head = "<tr><th>DSM</th>";
  for (const id of nodeIds) {
    head += `<th title="${id}">${id.slice(0, 5)}</th>`;
  }
  head += "</tr>";

  let rows = "";
  for (let r = 0; r < nodeIds.length; r += 1) {
    rows += `<tr><th title="${nodeIds[r]}">${nodeIds[r].slice(0, 6)}</th>`;
    for (let c = 0; c < nodeIds.length; c += 1) {
      const val = matrix[r][c];
      const diag = r === c;
      const inCyc = val > 0 && cycleSet.has(nodeIds[r]) && cycleSet.has(nodeIds[c]);
      const cls = diag ? "dsm-diag" : inCyc ? "dsm-cycle" : val > 0 ? "dsm-dep" : "dsm-zero";
      rows += `<td class="${cls}">${diag ? "—" : val > 0 ? val : ""}</td>`;
    }
    rows += "</tr>";
  }
  return `<table class="dsm-table"><thead>${head}</thead><tbody>${rows}</tbody></table>`;
}
