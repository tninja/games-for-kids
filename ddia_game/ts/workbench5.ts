import ch5Data from "../../docs/ddia_game/ch5.json";
import type {
  CodecAuditReport,
  DataflowDbConfig,
  DataflowDbReport,
  FormatsJsonConfig,
  FormatsJsonReport,
  ProtobufAvroConfig,
  ProtobufAvroReport,
  ServicesRpcConfig,
  ServicesRpcReport,
  WorkflowsEventsConfig,
  WorkflowsEventsReport,
} from "./ch5";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const d = (k: keyof typeof ch5Data.diagrams, zh: boolean) => esc(ch5Data.diagrams[k][zh ? 1 : 0]);
const box = (x: number, y: number, w: number, h: number, title: string, sub: string, fill: string, stroke = "#123e42") =>
  `<g transform="translate(${x},${y})">
    <rect width="${w}" height="${h}" rx="11" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
    <text x="${w / 2}" y="${h / 2 - 4}" fill="${fill === "#134f54" || fill === "#0b6863" || fill === "#ac3b20" ? "#fffbee" : "#123e42"}" font-weight="700">${title}</text>
    <text x="${w / 2}" y="${h / 2 + 15}" fill="${fill === "#134f54" || fill === "#0b6863" || fill === "#ac3b20" ? "#ffe3a8" : "#445f5d"}" font-size="12">${sub}</text>
  </g>`;
const arrow = (x1: number, y1: number, x2: number, y2: number, color = "#123e42", label = "") => {
  const dx = x2 - x1;
  const head = dx >= 0 ? `M${x2} ${y2} l-9 -5 v10 Z` : `M${x2} ${y2} l9 -5 v10 Z`;
  return `<g><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2.4"/>
    <path d="${head}" fill="${color}"/>
    ${label ? `<text x="${(x1 + x2) / 2}" y="${Math.min(y1, y2) - 7}" fill="${color}" font-size="12" font-weight="700">${label}</text>` : ""}</g>`;
};

export function formatsJsonDiagram(_cfg: FormatsJsonConfig, rep: FormatsJsonReport, zh: boolean) {
  const fill = rep.crossLangSafe && rep.idPrecisionOk && rep.payloadBytes <= 80 ? "#0b6863" : "#ac3b20";
  const svg = `<svg viewBox="0 0 744 200" role="img" aria-label="Formats">
    ${box(36, 60, 260, 74, d("encoder", zh), `${rep.payloadBytes} B · ${rep.rceSecurityOk ? "Safe" : "RCE risk!"}`, fill)}
    ${arrow(296, 97, 420, 97, fill, rep.idPrecisionOk ? "int64 OK" : "precision loss")}
    ${box(420, 60, 280, 74, d("fleet", zh), rep.crossLangSafe ? "Python · Go · JS OK" : "Single language!", rep.crossLangSafe ? "#134f54" : "#ac3b20")}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("encoder", zh)}</b><span>${rep.payloadBytes} B · ${rep.rceSecurityOk ? "Safe" : "RCE risk"}</span></div>
    <div><b>${d("fleet", zh)}</b><span>${rep.idPrecisionOk ? "64-bit exact" : "ID drift"}</span></div>
  </div>`;
  return svg + compact;
}

export function protobufAvroDiagram(_cfg: ProtobufAvroConfig, rep: ProtobufAvroReport, zh: boolean) {
  const regFill = rep.schemaResolved ? "#0b6863" : "#ac3b20";
  const ok = rep.backwardCompatOk && rep.forwardCompatOk;
  const svg = `<svg viewBox="0 0 744 200" role="img" aria-label="Schema Evolution">
    ${box(24, 60, 195, 74, d("writer", zh), `${rep.payloadBytes} B binary`, "#134f54")}
    ${arrow(219, 97, 282, 97, regFill, "v2")}
    ${box(282, 60, 190, 74, d("registry", zh), rep.schemaResolved ? "Resolved" : "Missing!", regFill)}
    ${arrow(472, 97, 535, 97, ok ? "#0b6863" : "#ac3b20", ok ? "compat" : "break")}
    ${box(535, 60, 185, 74, d("reader", zh), `Bwd:${rep.backwardCompatOk ? "OK" : "No"} Fwd:${rep.forwardCompatOk ? "OK" : "No"}`, ok ? "#0b6863" : "#ac3b20")}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("registry", zh)}</b><span>${rep.payloadBytes} B · ${rep.schemaResolved ? "OK" : "Missing"}</span></div>
    <div><b>${d("reader", zh)}</b><span>Bwd ${rep.backwardCompatOk ? "OK" : "No"} · Fwd ${rep.forwardCompatOk ? "OK" : "No"}</span></div>
  </div>`;
  return svg + compact;
}

export function dataflowDbDiagram(cfg: DataflowDbConfig, rep: DataflowDbReport, zh: boolean) {
  const dbFill = rep.lostFieldsCount === 0 ? "#0b6863" : "#ac3b20";
  const arcFill = rep.archiveReadable ? "#0b6863" : "#d48a29";
  const svg = `<svg viewBox="0 0 744 200" role="img" aria-label="DB Dataflow">
    ${box(24, 60, 195, 74, d("oldCode", zh), cfg.mode === "preserve_unknown_fields" ? "Preserves unknown" : "Strips v2 fields!", dbFill)}
    ${arrow(219, 97, 282, 97, dbFill, `lost ${rep.lostFieldsCount}`)}
    ${box(282, 60, 190, 74, d("dbStore", zh), rep.zeroDowntimeRewrite ? "Mixed v1/v2 OK" : "Clobbered!", dbFill)}
    ${arrow(472, 97, 535, 97, arcFill, "dump")}
    ${box(535, 60, 185, 74, d("archive", zh), rep.archiveReadable ? "Latest schema" : "Mixed formats", arcFill)}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("dbStore", zh)}</b><span>Lost ${rep.lostFieldsCount} fields</span></div>
    <div><b>${d("archive", zh)}</b><span>${rep.archiveReadable ? "Unified OK" : "Mixed"}</span></div>
  </div>`;
  return svg + compact;
}

export function servicesRpcDiagram(cfg: ServicesRpcConfig, rep: ServicesRpcReport, zh: boolean) {
  const meshFill = rep.discoveryMeshOk && rep.partialFailureSafe ? "#0b6863" : "#ac3b20";
  const srvFill = rep.apiEvolutionSafe ? "#0b6863" : "#d48a29";
  const svg = `<svg viewBox="0 0 744 200" role="img" aria-label="Services RPC">
    ${box(24, 60, 185, 74, d("client", zh), cfg.idempotentRetryTimeout ? "Timeout + Idem" : "No timeout!", "#134f54")}
    ${arrow(209, 97, 275, 97, meshFill, `${rep.rpcP99Ms} ms`)}
    ${box(275, 60, 200, 74, d("mesh", zh), rep.discoveryMeshOk ? "Mesh + LB" : "Hardcoded IP", meshFill)}
    ${arrow(475, 97, 540, 97, srvFill, rep.apiEvolutionSafe ? "v2 compat" : "breaks")}
    ${box(540, 60, 180, 74, d("server", zh), rep.apiEvolutionSafe ? "Contract OK" : "Unversioned", srvFill)}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("mesh", zh)}</b><span>P99 ${rep.rpcP99Ms} ms</span></div>
    <div><b>${d("server", zh)}</b><span>${rep.apiEvolutionSafe ? "Versioned OK" : "Breaks old"}</span></div>
  </div>`;
  return svg + compact;
}

export function workflowsEventsDiagram(_cfg: WorkflowsEventsConfig, rep: WorkflowsEventsReport, zh: boolean) {
  const wfFill = rep.resumedStepsPct === 100 ? "#0b6863" : "#ac3b20";
  const brFill = rep.brokerDecoupled && rep.schemaSafeEvents ? "#0b6863" : "#d48a29";
  const svg = `<svg viewBox="0 0 744 200" role="img" aria-label="Workflows Events">
    ${box(24, 60, 200, 74, d("wfEngine", zh), `Resume ${rep.resumedStepsPct}%`, wfFill)}
    ${arrow(224, 97, 286, 97, brFill, "events")}
    ${box(286, 60, 195, 74, d("broker", zh), rep.schemaSafeEvents ? "Schema OK" : "Unchecked", brFill)}
    ${arrow(481, 97, 540, 97, brFill, "fanout")}
    ${box(540, 60, 180, 74, d("actors", zh), rep.brokerDecoupled ? "Buffered OK" : "Sync fail", brFill)}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("wfEngine", zh)}</b><span>Resume ${rep.resumedStepsPct}%</span></div>
    <div><b>${d("broker", zh)}</b><span>${rep.schemaSafeEvents ? "Schema OK" : "Unchecked"}</span></div>
  </div>`;
  return svg + compact;
}

export function codecAuditGrid(rep: CodecAuditReport, zh: boolean) {
  const card = (key: keyof typeof ch5Data.tabs, ok: boolean, ready: boolean, detail: string) =>
    `<div class="lineage-node ${ok ? "ok" : "bad"}">
      <small>${ready ? (ok ? "PASS" : "FAIL") : "PENDING"}</small>
      <strong>${esc(ch5Data.tabs[key][zh ? 1 : 0])}</strong>
      <span>${esc(detail)}</span>
    </div>`;
  return `<div class="lineage-grid">
    ${card("formats_json", rep.formats_json.passed, rep.formats_json.ready, `${rep.formats_json.report.payloadBytes} B · ${rep.formats_json.report.idPrecisionOk ? "int64 OK" : "Drift"}`)}
    ${card("protobuf_avro", rep.protobuf_avro.passed, rep.protobuf_avro.ready, `${rep.protobuf_avro.report.payloadBytes} B · Bwd/Fwd ${rep.protobuf_avro.passed ? "OK" : "No"}`)}
    ${card("dataflow_db", rep.dataflow_db.passed, rep.dataflow_db.ready, `Lost ${rep.dataflow_db.report.lostFieldsCount} · Archive ${rep.dataflow_db.report.archiveReadable ? "OK" : "No"}`)}
    ${card("services_rpc", rep.services_rpc.passed, rep.services_rpc.ready, `P99 ${rep.services_rpc.report.rpcP99Ms} ms · Mesh ${rep.services_rpc.report.discoveryMeshOk ? "OK" : "No"}`)}
    ${card("workflows_events", rep.workflows_events.passed, rep.workflows_events.ready, `Resume ${rep.workflows_events.report.resumedStepsPct}% · Schema ${rep.workflows_events.report.schemaSafeEvents ? "OK" : "No"}`)}
  </div>`;
}
