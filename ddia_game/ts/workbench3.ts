import ch1Data from "../../docs/ddia_game/ch1.json";
import ch3Data from "../../docs/ddia_game/ch3.json";
import type {
  DataFramesConfig,
  DataFramesReport,
  EventSourcingConfig,
  EventSourcingReport,
  GraphConfig,
  GraphReport,
  LocalityConfig,
  LocalityReport,
  RegistryShowcaseReport,
  RelDocConfig,
  RelDocReport,
} from "./ch3";

type D3Key = keyof typeof ch3Data.diagrams;
const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const d3 = (key: D3Key, zh: boolean) => ch3Data.diagrams[key][zh ? 1 : 0];
const d1 = (key: keyof typeof ch1Data.diagrams, zh: boolean) => ch1Data.diagrams[key][zh ? 1 : 0];
const tab3 = (key: keyof typeof ch3Data.tabs, zh: boolean) => ch3Data.tabs[key][zh ? 1 : 0];

function box(x: number, y: number, w: number, h: number, title: string, sub: string, fill: string) {
  return `<g transform="translate(${x},${y})">
    <rect width="${w}" height="${h}" rx="12" fill="${fill}" stroke="#123e42" stroke-width="1.6"/>
    <text x="${w / 2}" y="26" fill="#fff" font-weight="700">${esc(title)}</text>
    <text x="${w / 2}" y="47" fill="#fff" opacity="0.92" font-size="12">${esc(sub)}</text>
  </g>`;
}

function arrow(x1: number, y1: number, x2: number, y2: number, color: string, label?: string) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 - 7;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const ax = x2 - ux * 9;
  const ay = y2 - uy * 9;
  const px = -uy * 5;
  const py = ux * 5;
  return `<g>
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2.4"/>
    <polygon points="${x2},${y2} ${ax + px},${ay + py} ${ax - px},${ay - py}" fill="${color}"/>
    ${label ? `<text x="${mx}" y="${my}" fill="${color}" font-size="12" font-weight="700">${esc(label)}</text>` : ""}
  </g>`;
}

export function relDocDiagram(cfg: RelDocConfig, rep: RelDocReport, zh: boolean) {
  const mFill = rep.readP99 < 60 && rep.dupDriftErrors === 0 ? "#0b6863" : "#ac3b20";
  const sFill = cfg.starWarehouse ? "#0b6863" : "#8c5d2a";
  const svg = `<svg viewBox="0 0 744 205" role="img" aria-label="Relational vs document model">
    ${box(14, 68, 186, 66, d3("manifestIn", zh), cfg.manyToManyLoad ? "M:N ON" : "1:N Only", "#134f54")}
    ${box(258, 68, 218, 66, d3("modelLayer", zh), `P99 ${rep.readP99}ms · Drift ${rep.dupDriftErrors}`, mFill)}
    ${box(534, 68, 196, 66, d3("starLayer", zh), `${d3(cfg.starWarehouse ? "starOn" : "starOff", zh)} (${rep.analyticsSpeedMs}ms)`, sFill)}
    ${arrow(200, 101, 258, 101, mFill, cfg.mode)}
    ${arrow(476, 101, 534, 101, sFill, "SQL")}
  </svg>`;
  return (
    svg +
    `<div class="compact-cards">
      <div><b>${esc(d3("modelLayer", zh))}</b><span>P99 ${rep.readP99}ms · Drift ${rep.dupDriftErrors}</span></div>
      <div><b>${esc(d3("starLayer", zh))}</b><span>${rep.analyticsSpeedMs}ms</span></div>
    </div>`
  );
}

export function localityDiagram(cfg: LocalityConfig, rep: LocalityReport, zh: boolean) {
  const lFill = rep.readSeeks <= 2 && rep.writeAmpPct <= 150 ? "#0b6863" : "#ac3b20";
  const sFill = rep.migrationDowntimeMin === 0 ? "#0b6863" : "#ac3b20";
  const svg = `<svg viewBox="0 0 744 205" role="img" aria-label="Schema and locality">
    ${box(14, 68, 180, 66, d3("partnerFeeds", zh), d3(cfg.heterogeneousFeeds ? "heteroOn" : "uniformOn", zh), "#134f54")}
    ${box(254, 68, 222, 66, d3("storageLoc", zh), `${rep.readSeeks} seeks · ${rep.writeAmpPct}% write`, lFill)}
    ${box(534, 68, 196, 66, d3("schemaEvol", zh), `${rep.migrationDowntimeMin} min downtime`, sFill)}
    ${arrow(194, 101, 254, 101, lFill)}
    ${arrow(476, 101, 534, 101, sFill)}
  </svg>`;
  return (
    svg +
    `<div class="compact-cards">
      <div><b>${esc(d3("storageLoc", zh))}</b><span>${rep.readSeeks} seeks · ${rep.writeAmpPct}%</span></div>
      <div><b>${esc(d3("schemaEvol", zh))}</b><span>${rep.migrationDowntimeMin} min</span></div>
    </div>`
  );
}

export function graphDiagram(cfg: GraphConfig, rep: GraphReport, zh: boolean) {
  const gFill = rep.hopQueryMs < 80 && rep.invalidationCost <= 10 ? "#0b6863" : "#ac3b20";
  const aFill = cfg.graphqlApi ? "#0b6863" : "#8c5d2a";
  const svg = `<svg viewBox="0 0 744 205" role="img" aria-label="Graph query engine">
    ${box(14, 68, 180, 66, d3("routeGraph", zh), d3(cfg.variableHops ? "varHopsOn" : "fixedHops", zh), "#134f54")}
    ${box(254, 68, 222, 66, d3("graphStore", zh), `${rep.hopQueryMs}ms · Cost ${rep.invalidationCost}`, gFill)}
    ${box(534, 68, 196, 66, d3("apiLayer", zh), `${d3(cfg.graphqlApi ? "gqlOn" : "restOver", zh)} (${rep.uiPayloadKb}KB)`, aFill)}
    ${arrow(194, 101, 254, 101, gFill, "Cypher")}
    ${arrow(476, 101, 534, 101, aFill, `${rep.uiPayloadKb}KB`)}
  </svg>`;
  return (
    svg +
    `<div class="compact-cards">
      <div><b>${esc(d3("graphStore", zh))}</b><span>${rep.hopQueryMs}ms · Cost ${rep.invalidationCost}</span></div>
      <div><b>${esc(d3("apiLayer", zh))}</b><span>${rep.uiPayloadKb} KB</span></div>
    </div>`
  );
}

export function eventSourcingDiagram(cfg: EventSourcingConfig, rep: EventSourcingReport, zh: boolean) {
  const logFill = rep.auditComplete ? "#0b6863" : "#ac3b20";
  const viewFill = rep.replayMatchPct === 100 && rep.duplicateEmails === 0 && rep.gdprReady ? "#0b6863" : "#ac3b20";
  const svg = `<svg viewBox="0 0 744 205" role="img" aria-label="Event sourcing and CQRS">
    ${box(14, 68, 186, 66, d3("commandsIn", zh), cfg.pattern, "#134f54")}
    ${box(258, 68, 218, 66, d3("eventLog", zh), `${rep.auditComplete ? "Append-Only" : "Overwrite"} · ${rep.gdprReady ? "GDPR OK" : "PII Risk"}`, logFill)}
    ${box(534, 68, 196, 66, d3("readModels", zh), `Match ${rep.replayMatchPct}% · Dup ${rep.duplicateEmails}`, viewFill)}
    ${arrow(200, 101, 258, 101, logFill, "Append")}
    ${arrow(476, 101, 534, 101, viewFill, "Replay")}
  </svg>`;
  return (
    svg +
    `<div class="compact-cards">
      <div><b>${esc(d3("eventLog", zh))}</b><span>${rep.auditComplete ? "Audit ON" : "No Audit"}</span></div>
      <div><b>${esc(d3("readModels", zh))}</b><span>${rep.replayMatchPct}% · Dup ${rep.duplicateEmails}</span></div>
    </div>`
  );
}

export function dataFramesDiagram(cfg: DataFramesConfig, rep: DataFramesReport, zh: boolean) {
  const mFill = rep.trainPrepSec <= 20 && rep.memoryMb <= 500 && rep.mlVectorReady ? "#0b6863" : "#ac3b20";
  const svg = `<svg viewBox="0 0 744 205" role="img" aria-label="DataFrames and sparse matrices">
    ${box(14, 68, 184, 66, d3("rawLogs", zh), cfg.sparseFeatures ? "50,000 cols" : "Dense small", "#134f54")}
    ${box(256, 68, 220, 66, d3("wrangle", zh), cfg.numericEncoding ? "Numeric Encoded" : "Raw Strings", cfg.numericEncoding ? "#0b6863" : "#ac3b20")}
    ${box(534, 68, 196, 66, d3("matrixOut", zh), `${rep.trainPrepSec}s · ${rep.memoryMb} MB`, mFill)}
    ${arrow(198, 101, 256, 101, "#134f54", "Pivot")}
    ${arrow(476, 101, 534, 101, mFill, "Sparse")}
  </svg>`;
  return (
    svg +
    `<div class="compact-cards">
      <div><b>${esc(d3("wrangle", zh))}</b><span>${cfg.numericEncoding ? "Encoded" : "Raw"}</span></div>
      <div><b>${esc(d3("matrixOut", zh))}</b><span>${rep.trainPrepSec}s · ${rep.memoryMb} MB</span></div>
    </div>`
  );
}

export function registryShowcaseGrid(rep: RegistryShowcaseReport, zh: boolean) {
  const rows = [
    [tab3("relational_doc", zh), rep.relational_doc.ready, rep.relational_doc.passed, `P99 ${rep.relational_doc.report.readP99}ms · Drift ${rep.relational_doc.report.dupDriftErrors}`, "relational_doc"],
    [tab3("locality_schema", zh), rep.locality_schema.ready, rep.locality_schema.passed, `${rep.locality_schema.report.readSeeks} seeks · ${rep.locality_schema.report.migrationDowntimeMin}m`, "locality_schema"],
    [tab3("graphs", zh), rep.graphs.ready, rep.graphs.passed, `${rep.graphs.report.hopQueryMs}ms · ${rep.graphs.report.uiPayloadKb}KB`, "graphs"],
    [tab3("event_sourcing", zh), rep.event_sourcing.ready, rep.event_sourcing.passed, `Replay ${rep.event_sourcing.report.replayMatchPct}% · Dup ${rep.event_sourcing.report.duplicateEmails}`, "event_sourcing"],
    [tab3("dataframes", zh), rep.dataframes.ready, rep.dataframes.passed, `${rep.dataframes.report.trainPrepSec}s · ${rep.dataframes.report.memoryMb}MB`, "dataframes"],
  ] as const;
  return `<div class="lineage-grid">${rows
    .map(
      ([name, ready, passed, summary, id]) => `<div class="lineage-node ${passed ? "ok" : "bad"}">
        <small>${esc(d1(ready ? (passed ? "drillPass" : "drillFail") : "notDeployed", zh))}</small>
        <strong>${esc(name)}</strong>
        <span>${esc(summary)}</span>
        ${!passed ? `<button class="reference" data-action="ch3tab-${id}">${esc(d1("tuneArrow", zh))}</button>` : ""}
      </div>`,
    )
    .join("")}</div>`;
}
