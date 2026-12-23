import diagramData from "../../docs/ddia_game/diagrams.json";

type Pair = readonly [string, string];
type Tone = "teal" | "gold" | "rust" | "slate";

export interface CompareDiagram {
  kind: "compare";
  caption: Pair;
  leftTitle: Pair;
  leftA: Pair;
  leftB: Pair;
  leftBadge: Pair;
  leftTone?: Tone;
  rightTitle: Pair;
  rightA: Pair;
  rightB: Pair;
  rightBadge: Pair;
  rightTone?: Tone;
}

export interface PipelineDiagram {
  kind: "pipeline";
  caption: Pair;
  stages: readonly { title: Pair; sub: Pair; tone?: Tone }[];
  note: Pair;
}

export interface TopologyDiagram {
  kind: "topology";
  caption: Pair;
  hub: Pair;
  hubSub: Pair;
  nodes: readonly { label: Pair; sub: Pair; edge: Pair; tone?: Tone }[];
  note: Pair;
}

export interface TimelineDiagram {
  kind: "timeline";
  caption: Pair;
  lanes: readonly Pair[];
  events: readonly {
    lane: number; // 0, 1, or 2
    x: number; // 0..100 percentage along track
    label: Pair;
    tone?: Tone;
  }[];
  arrows?: readonly {
    fromLane: number;
    fromX: number;
    toLane: number;
    toX: number;
    label?: Pair;
    tone?: Tone;
  }[];
  note: Pair;
}

export interface LayersDiagram {
  kind: "layers";
  caption: Pair;
  tiers: readonly { title: Pair; sub: Pair; tone?: Tone }[];
  sideTitle: Pair;
  sideItems: readonly Pair[];
}

export interface CycleDiagram {
  kind: "cycle";
  caption: Pair;
  nodes: readonly { title: Pair; sub: Pair; tone?: Tone }[]; // 3 or 4 nodes
  edges: readonly Pair[]; // labels between nodes
  note: Pair;
}

export type DiagramSpec =
  | CompareDiagram
  | PipelineDiagram
  | TopologyDiagram
  | TimelineDiagram
  | LayersDiagram
  | CycleDiagram;

export const missionDiagrams: Record<string, DiagramSpec> =
  diagramData.diagrams as unknown as Record<string, DiagramSpec>;

export const checkpointPointMap: Record<string, number> =
  diagramData.cpPoints as unknown as Record<string, number>;

export const diagramUi = diagramData.ui as unknown as {
  diagramLabel: Pair;
  reviewPointBtn: Pair;
  matchedPointBadge: Pair;
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const PALETTE: Record<Tone, { fill: string; stroke: string; text: string; badgeBg: string }> = {
  teal: { fill: "#e6f4f1", stroke: "#0b6863", text: "#0e3e3d", badgeBg: "#0b6863" },
  gold: { fill: "#fff4d6", stroke: "#c47d1c", text: "#5c3b07", badgeBg: "#b87014" },
  rust: { fill: "#fdece8", stroke: "#b84534", text: "#691d14", badgeBg: "#b33f2e" },
  slate: { fill: "#eef1e8", stroke: "#6c7a74", text: "#233638", badgeBg: "#495c5a" },
};

function pal(t?: Tone) {
  return PALETTE[t ?? "teal"];
}

function defsSvg(idPrefix: string): string {
  return `<defs>
    <marker id="${idPrefix}-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#0b6863"/>
    </marker>
    <marker id="${idPrefix}-arr-rust" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#b84534"/>
    </marker>
    <marker id="${idPrefix}-arr-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#c47d1c"/>
    </marker>
    <marker id="${idPrefix}-arr-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#5e6e6a"/>
    </marker>
  </defs>`;
}

function renderCompare(spec: CompareDiagram, p: (x: Pair) => string, id: string): string {
  const lp = pal(spec.leftTone ?? "rust");
  const rp = pal(spec.rightTone ?? "teal");
  return `<svg class="lesson-svg" viewBox="0 0 560 156" role="img" aria-label="${esc(p(spec.caption))}">
    ${defsSvg(id)}
    <rect x="6" y="6" width="252" height="144" rx="11" fill="${lp.fill}" stroke="${lp.stroke}" stroke-width="1.4"/>
    <rect x="302" y="6" width="252" height="144" rx="11" fill="${rp.fill}" stroke="${rp.stroke}" stroke-width="1.4"/>
    <circle cx="280" cy="78" r="16" fill="#fff8e4" stroke="#b8a57a" stroke-width="1.4"/>
    <text x="280" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#5b4926">VS</text>

    <text x="132" y="27" text-anchor="middle" font-size="12" font-weight="700" fill="${lp.text}">${esc(p(spec.leftTitle))}</text>
    <rect x="20" y="40" width="96" height="44" rx="8" fill="#fffdf6" stroke="${lp.stroke}" stroke-width="1.2"/>
    <text x="68" y="66" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1b3235">${esc(p(spec.leftA))}</text>
    <line x1="118" y1="62" x2="144" y2="62" stroke="${lp.stroke}" stroke-width="1.8" marker-end="url(#${id}-arr-${spec.leftTone ?? "rust"})"/>
    <rect x="148" y="40" width="96" height="44" rx="8" fill="#fffdf6" stroke="${lp.stroke}" stroke-width="1.2"/>
    <text x="196" y="66" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1b3235">${esc(p(spec.leftB))}</text>
    <rect x="22" y="102" width="220" height="32" rx="8" fill="${lp.badgeBg}"/>
    <text x="132" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fffbee">${esc(p(spec.leftBadge))}</text>

    <text x="428" y="27" text-anchor="middle" font-size="12" font-weight="700" fill="${rp.text}">${esc(p(spec.rightTitle))}</text>
    <rect x="316" y="40" width="96" height="44" rx="8" fill="#fffdf6" stroke="${rp.stroke}" stroke-width="1.2"/>
    <text x="364" y="66" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1b3235">${esc(p(spec.rightA))}</text>
    <line x1="414" y1="62" x2="440" y2="62" stroke="${rp.stroke}" stroke-width="1.8" marker-end="url(#${id}-arr-${spec.rightTone ?? "teal"})"/>
    <rect x="444" y="40" width="96" height="44" rx="8" fill="#fffdf6" stroke="${rp.stroke}" stroke-width="1.2"/>
    <text x="492" y="66" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1b3235">${esc(p(spec.rightB))}</text>
    <rect x="318" y="102" width="220" height="32" rx="8" fill="${rp.badgeBg}"/>
    <text x="428" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fffbee">${esc(p(spec.rightBadge))}</text>
  </svg>`;
}

function renderPipeline(spec: PipelineDiagram, p: (x: Pair) => string, id: string): string {
  const n = spec.stages.length;
  const gap = 22;
  const pad = 14;
  const boxW = Math.floor((560 - pad * 2 - gap * (n - 1)) / n);
  const parts: string[] = [];
  spec.stages.forEach((st, i) => {
    const x = pad + i * (boxW + gap);
    const tone = st.tone ?? (i === n - 1 ? "teal" : i === 0 ? "slate" : "gold");
    const c = pal(tone);
    parts.push(
      `<rect x="${x}" y="22" width="${boxW}" height="74" rx="10" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.5"/>`,
      `<text x="${x + boxW / 2}" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="${c.text}">${esc(p(st.title))}</text>`,
      `<text x="${x + boxW / 2}" y="73" text-anchor="middle" font-size="10" fill="#3a5154">${esc(p(st.sub))}</text>`,
    );
    if (i < n - 1) {
      const ax1 = x + boxW + 2;
      const ax2 = x + boxW + gap - 4;
      parts.push(
        `<line x1="${ax1}" y1="59" x2="${ax2}" y2="59" stroke="#0b6863" stroke-width="2" marker-end="url(#${id}-arr-teal)"/>`,
      );
    }
  });
  return `<svg class="lesson-svg" viewBox="0 0 560 144" role="img" aria-label="${esc(p(spec.caption))}">
    ${defsSvg(id)}
    <rect x="4" y="4" width="552" height="136" rx="12" fill="#fbf9f1" stroke="#d5d3bd" stroke-width="1.2"/>
    ${parts.join("")}
    <rect x="16" y="106" width="528" height="25" rx="7" fill="#eef4ee" stroke="#c3d4c7"/>
    <text x="280" y="122" text-anchor="middle" font-size="10.5" font-weight="600" fill="#174446">${esc(p(spec.note))}</text>
  </svg>`;
}

function renderTopology(spec: TopologyDiagram, p: (x: Pair) => string, id: string): string {
  const n = spec.nodes.length;
  const hubX = 18;
  const hubY = 34;
  const hubW = 148;
  const hubH = 66;
  const nodeX = 356;
  const nodeW = 186;
  const nodeH = n === 2 ? 44 : 32;
  const startY = n === 2 ? 16 : 12;
  const stepY = n === 2 ? 56 : 38;
  const parts: string[] = [];

  spec.nodes.forEach((nd, i) => {
    const ny = startY + i * stepY;
    const tone = nd.tone ?? "teal";
    const c = pal(tone);
    const cy = ny + nodeH / 2;
    const hy = hubY + hubH / 2 + (i - (n - 1) / 2) * 14;
    const midX = (hubX + hubW + nodeX) / 2;
    const midY = (hy + cy) / 2 - 5;
    parts.push(
      `<line x1="${hubX + hubW + 2}" y1="${hy}" x2="${nodeX - 4}" y2="${cy}" stroke="${c.stroke}" stroke-width="1.8" marker-end="url(#${id}-arr-${tone})"/>`,
      `<rect x="${midX - 58}" y="${midY - 10}" width="116" height="16" rx="6" fill="#fffdf6" stroke="${c.stroke}" stroke-width="0.9"/>`,
      `<text x="${midX}" y="${midY + 1.5}" text-anchor="middle" font-size="9.5" font-weight="600" fill="${c.text}">${esc(p(nd.edge))}</text>`,
      `<rect x="${nodeX}" y="${ny}" width="${nodeW}" height="${nodeH}" rx="9" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.4"/>`,
      `<text x="${nodeX + nodeW / 2}" y="${ny + (n === 2 ? 20 : 14)}" text-anchor="middle" font-size="11" font-weight="700" fill="${c.text}">${esc(p(nd.label))}</text>`,
      `<text x="${nodeX + nodeW / 2}" y="${ny + (n === 2 ? 35 : 26)}" text-anchor="middle" font-size="9.5" fill="#3a5154">${esc(p(nd.sub))}</text>`,
    );
  });

  return `<svg class="lesson-svg" viewBox="0 0 560 154" role="img" aria-label="${esc(p(spec.caption))}">
    ${defsSvg(id)}
    <rect x="4" y="4" width="552" height="146" rx="12" fill="#fbf9f1" stroke="#d5d3bd" stroke-width="1.2"/>
    <rect x="${hubX}" y="${hubY}" width="${hubW}" height="${hubH}" rx="11" fill="#0b6863" stroke="#084a47" stroke-width="1.6"/>
    <text x="${hubX + hubW / 2}" y="${hubY + 29}" text-anchor="middle" font-size="12" font-weight="700" fill="#fffbee">${esc(p(spec.hub))}</text>
    <text x="${hubX + hubW / 2}" y="${hubY + 48}" text-anchor="middle" font-size="10" fill="#d7f2ec">${esc(p(spec.hubSub))}</text>
    ${parts.join("")}
    <rect x="16" y="122" width="528" height="22" rx="7" fill="#fff5d6" stroke="#dfc185"/>
    <text x="280" y="137" text-anchor="middle" font-size="10.2" font-weight="700" fill="#5c3b07">${esc(p(spec.note))}</text>
  </svg>`;
}

function renderTimeline(spec: TimelineDiagram, p: (x: Pair) => string, id: string): string {
  const lanes = spec.lanes.length;
  const leftLabelW = 104;
  const trackX1 = leftLabelW + 10;
  const trackX2 = 538;
  const trackW = trackX2 - trackX1;
  const laneY = (idx: number) => (lanes === 2 ? 38 + idx * 46 : 26 + idx * 36);

  const laneSvg = spec.lanes
    .map((ln, idx) => {
      const y = laneY(idx);
      return `<text x="${leftLabelW}" y="${y + 4}" text-anchor="end" font-size="10.5" font-weight="700" fill="#1b3e42">${esc(p(ln))}</text>
      <line x1="${trackX1}" y1="${y}" x2="${trackX2}" y2="${y}" stroke="#b9c3b8" stroke-width="1.6" stroke-dasharray="4 3"/>`;
    })
    .join("");

  const arrowSvg = (spec.arrows ?? [])
    .map((a) => {
      const x1 = trackX1 + (a.fromX / 100) * trackW;
      const y1 = laneY(a.fromLane);
      const x2 = trackX1 + (a.toX / 100) * trackW;
      const y2 = laneY(a.toLane);
      const tone = a.tone ?? "teal";
      const c = pal(tone);
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2 - 4;
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c.stroke}" stroke-width="1.7" marker-end="url(#${id}-arr-${tone})"/>
      ${a.label ? `<text x="${mx}" y="${my}" text-anchor="middle" font-size="9.2" font-weight="700" fill="${c.text}">${esc(p(a.label))}</text>` : ""}`;
    })
    .join("");

  const evSvg = spec.events
    .map((ev) => {
      const cx = trackX1 + (ev.x / 100) * trackW;
      const cy = laneY(ev.lane);
      const c = pal(ev.tone ?? "teal");
      const label = esc(p(ev.label));
      const boxW = Math.min(124, Math.max(58, label.length * 6.8 + 16));
      return `<rect x="${cx - boxW / 2}" y="${cy - 12}" width="${boxW}" height="24" rx="12" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.4"/>
      <text x="${cx}" y="${cy + 3.5}" text-anchor="middle" font-size="9.8" font-weight="700" fill="${c.text}">${label}</text>`;
    })
    .join("");

  return `<svg class="lesson-svg" viewBox="0 0 560 156" role="img" aria-label="${esc(p(spec.caption))}">
    ${defsSvg(id)}
    <rect x="4" y="4" width="552" height="148" rx="12" fill="#fbf9f1" stroke="#d5d3bd" stroke-width="1.2"/>
    ${laneSvg}
    ${arrowSvg}
    ${evSvg}
    <rect x="16" y="122" width="528" height="23" rx="7" fill="#eef4ee" stroke="#c3d4c7"/>
    <text x="280" y="137" text-anchor="middle" font-size="10.2" font-weight="600" fill="#174446">${esc(p(spec.note))}</text>
  </svg>`;
}

function renderLayers(spec: LayersDiagram, p: (x: Pair) => string, id: string): string {
  const n = spec.tiers.length;
  const h = n === 3 ? 34 : 26;
  const gap = n === 3 ? 11 : 7;
  const startY = 14;
  const tiersSvg = spec.tiers
    .map((tr, i) => {
      const y = startY + i * (h + gap);
      const c = pal(tr.tone ?? (i === 0 ? "teal" : i === n - 1 ? "slate" : "gold"));
      const arrow =
        i < n - 1
          ? `<line x1="176" y1="${y + h}" x2="176" y2="${y + h + gap - 1}" stroke="#0b6863" stroke-width="1.6" marker-end="url(#${id}-arr-teal)"/>`
          : "";
      return `<rect x="18" y="${y}" width="318" height="${h}" rx="8" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.4"/>
      <text x="30" y="${y + h / 2 + 4}" font-size="11" font-weight="700" fill="${c.text}">${esc(p(tr.title))}</text>
      <text x="326" y="${y + h / 2 + 3.5}" text-anchor="end" font-size="9.8" fill="#3a5154">${esc(p(tr.sub))}</text>
      ${arrow}`;
    })
    .join("");

  const sideSvg = spec.sideItems
    .map(
      (it, idx) =>
        `<text x="366" y="${54 + idx * 24}" font-size="10.2" fill="#233638">• ${esc(p(it))}</text>`,
    )
    .join("");

  return `<svg class="lesson-svg" viewBox="0 0 560 152" role="img" aria-label="${esc(p(spec.caption))}">
    ${defsSvg(id)}
    <rect x="4" y="4" width="552" height="144" rx="12" fill="#fbf9f1" stroke="#d5d3bd" stroke-width="1.2"/>
    ${tiersSvg}
    <rect x="352" y="14" width="190" height="124" rx="10" fill="#fff8e4" stroke="#d8b97a" stroke-width="1.3"/>
    <text x="447" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#6b470c">${esc(p(spec.sideTitle))}</text>
    <line x1="364" y1="40" x2="530" y2="40" stroke="#e4cf9f"/>
    ${sideSvg}
  </svg>`;
}

function renderCycle(spec: CycleDiagram, p: (x: Pair) => string, id: string): string {
  const n = spec.nodes.length;
  const coords =
    n === 3
      ? [
          { x: 204, y: 12, w: 152, h: 36 },
          { x: 374, y: 74, w: 164, h: 38 },
          { x: 22, y: 74, w: 164, h: 38 },
        ]
      : [
          { x: 30, y: 14, w: 214, h: 38 },
          { x: 316, y: 14, w: 214, h: 38 },
          { x: 316, y: 74, w: 214, h: 38 },
          { x: 30, y: 74, w: 214, h: 38 },
        ];

  const arrows =
    n === 3
      ? [
          { x1: 356, y1: 36, x2: 424, y2: 72, lx: 416, ly: 48, e: spec.edges[0] },
          { x1: 372, y1: 93, x2: 190, y2: 93, lx: 280, ly: 87, e: spec.edges[1] },
          { x1: 136, y1: 72, x2: 204, y2: 36, lx: 142, ly: 48, e: spec.edges[2] },
        ]
      : [
          { x1: 246, y1: 33, x2: 312, y2: 33, lx: 280, ly: 26, e: spec.edges[0] },
          { x1: 423, y1: 54, x2: 423, y2: 71, lx: 472, ly: 66, e: spec.edges[1] },
          { x1: 312, y1: 93, x2: 246, y2: 93, lx: 280, ly: 106, e: spec.edges[2] },
          { x1: 137, y1: 71, x2: 137, y2: 54, lx: 88, ly: 66, e: spec.edges[3] },
        ];

  const arrowSvg = arrows
    .map(
      (a) => `<line x1="${a.x1}" y1="${a.y1}" x2="${a.x2}" y2="${a.y2}" stroke="#0b6863" stroke-width="1.7" marker-end="url(#${id}-arr-teal)"/>
      ${a.e ? `<text x="${a.lx}" y="${a.ly}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#174446">${esc(p(a.e))}</text>` : ""}`,
    )
    .join("");

  const nodesSvg = spec.nodes
    .map((nd, i) => {
      const box = coords[i];
      const c = pal(nd.tone ?? (i === 0 ? "teal" : i === 1 ? "gold" : "rust"));
      return `<rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" rx="9" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.4"/>
      <text x="${box.x + box.w / 2}" y="${box.y + 16}" text-anchor="middle" font-size="10.8" font-weight="700" fill="${c.text}">${esc(p(nd.title))}</text>
      <text x="${box.x + box.w / 2}" y="${box.y + 30}" text-anchor="middle" font-size="9.4" fill="#3a5154">${esc(p(nd.sub))}</text>`;
    })
    .join("");

  return `<svg class="lesson-svg" viewBox="0 0 560 152" role="img" aria-label="${esc(p(spec.caption))}">
    ${defsSvg(id)}
    <rect x="4" y="4" width="552" height="144" rx="12" fill="#fbf9f1" stroke="#d5d3bd" stroke-width="1.2"/>
    ${arrowSvg}
    ${nodesSvg}
    <rect x="16" y="120" width="528" height="22" rx="7" fill="#eef4ee" stroke="#c3d4c7"/>
    <text x="280" y="135" text-anchor="middle" font-size="10.2" font-weight="600" fill="#174446">${esc(p(spec.note))}</text>
  </svg>`;
}

export function renderMissionDiagramHtml(lessonKey: string, zh: boolean): string {
  const spec = missionDiagrams[lessonKey];
  if (!spec) return "";
  const p = (pair: Pair) => pair[zh ? 1 : 0];
  const safeId = "dg-" + lessonKey.replace(/[^a-zA-Z0-9_-]/g, "");
  let svg = "";
  switch (spec.kind) {
    case "compare":
      svg = renderCompare(spec, p, safeId);
      break;
    case "pipeline":
      svg = renderPipeline(spec, p, safeId);
      break;
    case "topology":
      svg = renderTopology(spec, p, safeId);
      break;
    case "timeline":
      svg = renderTimeline(spec, p, safeId);
      break;
    case "layers":
      svg = renderLayers(spec, p, safeId);
      break;
    case "cycle":
      svg = renderCycle(spec, p, safeId);
      break;
  }
  return `<figure class="lesson-diagram">
    ${svg}
    <figcaption>${esc(p(diagramUi.diagramLabel))} · ${esc(p(spec.caption))}</figcaption>
  </figure>`;
}

export function pointIndexForCheckpoint(cpId: string): number {
  const idx = checkpointPointMap[cpId];
  return typeof idx === "number" && idx >= 0 && idx <= 2 ? idx : 0;
}
