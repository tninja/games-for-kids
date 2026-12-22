import ch11Data from "../../docs/ddia_game/ch11.json";
import type {
  BatchAuditReport,
  BatchServingConfig,
  BatchServingReport,
  DataflowShuffleConfig,
  DataflowShuffleReport,
  OrchestrationConfig,
  OrchestrationReport,
  UnixStorageConfig,
  UnixStorageReport,
} from "./ch11";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const d = (key: keyof typeof ch11Data.diagrams, zh: boolean) => esc(ch11Data.diagrams[key][zh ? 1 : 0]);
const box = (x: number, y: number, w: number, h: number, title: string, sub: string, fill: string, stroke = "#123e42") =>
  `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
   <text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" font-weight="700" font-size="13" fill="#123e42">${esc(title)}</text>
   <text x="${x + w / 2}" y="${y + 40}" text-anchor="middle" font-size="11.5" fill="#465f62">${esc(sub)}</text></g>`;
const arrow = (x1: number, y1: number, x2: number, y2: number, color = "#0b6863", dash = false) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2.4" ${dash ? 'stroke-dasharray="5 4"' : ""}/>
   <circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`;

export function unixStorageDiagram(cfg: UnixStorageConfig, rep: UnixStorageReport, zh: boolean) {
  const mFill = rep.oomCrashes === 0 && rep.elasticComputeScale ? "#e3f2ec" : "#fbe2dc";
  const rFill = rep.humanFaultRollback ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Unix sort and object storage diagram">
    ${box(20, 48, 175, 58, d("uInput", zh), "Read-only bounded", "#fffdf2")}
    ${box(232, 48, 180, 58, d("uSort", zh), rep.oomCrashes > 0 ? `OOM: ${rep.oomCrashes}` : cfg.mode === "ext_sort_object_store" ? "S3 + Mergesort" : "Coupled HDFS", mFill)}
    ${box(448, 48, 172, 58, d("uSnap", zh), rep.humanFaultRollback ? "Rollback OK" : "Overwrites!", rFill)}
    ${arrow(195, 77, 230, 77, "#0b6863")}
    ${arrow(412, 77, 446, 77, rep.humanFaultRollback ? "#0b6863" : "#b83a1d")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("uSort", zh)}</b>OOM: ${rep.oomCrashes} · Elastic: ${rep.elasticComputeScale ? "OK" : "Coupled"}</div>
    <div><b>${d("uSnap", zh)}</b>Time travel: ${rep.humanFaultRollback ? "OK" : "Risk"}</div>
  </div>`;
  return svg + cards;
}

export function orchestrationDiagram(cfg: OrchestrationConfig, rep: OrchestrationReport, zh: boolean) {
  const sFill = rep.clusterUtilPct >= 80 ? "#e3f2ec" : "#fbe2dc";
  const fFill = rep.wastedRecomputePct <= 10 && rep.dagAutoRecovery ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Distributed job orchestration diagram">
    ${box(20, 48, 175, 58, d("oDag", zh), cfg.mode === "dag_heuristic_lineage" ? "Airflow / Dagster" : "Manual / Gang", sFill)}
    ${box(232, 48, 180, 58, d("oSched", zh), `Util ${rep.clusterUtilPct}%`, sFill)}
    ${box(448, 48, 172, 58, d("oSpot", zh), `Waste ${rep.wastedRecomputePct}%`, fFill)}
    ${arrow(195, 77, 230, 77, "#0b6863")}
    ${arrow(412, 77, 446, 77, rep.dagAutoRecovery ? "#0b6863" : "#b83a1d")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("oSched", zh)}</b>Util ${rep.clusterUtilPct}% · Waste ${rep.wastedRecomputePct}%</div>
    <div><b>${d("oSpot", zh)}</b>Task recovery: ${rep.dagAutoRecovery ? "OK" : "Full restart"}</div>
  </div>`;
  return svg + cards;
}

export function dataflowShuffleDiagram(_cfg: DataflowShuffleConfig, rep: DataflowShuffleReport, zh: boolean) {
  const fFill = rep.optimizerPipelined ? "#e3f2ec" : "#fbe2dc";
  const jFill = rep.jobDurationMin <= 35 && rep.reducerRamPerKeyOk ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Dataflow shuffle and sort-merge join diagram">
    ${box(20, 48, 175, 58, d("dFlow", zh), rep.optimizerPipelined ? "Pipelined Plan" : "No Pipeline", fFill)}
    ${box(232, 48, 180, 58, d("dShuf", zh), `${rep.jobDurationMin} min`, jFill)}
    ${box(448, 48, 172, 58, d("dJoin", zh), rep.reducerRamPerKeyOk ? "1-user RAM" : "High RAM / RPC", jFill)}
    ${arrow(195, 77, 230, 77, "#0b6863")}
    ${arrow(412, 77, 446, 77, rep.reducerRamPerKeyOk ? "#0b6863" : "#b83a1d")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("dShuf", zh)}</b>${rep.jobDurationMin} min · Pipeline: ${rep.optimizerPipelined ? "OK" : "NO"}</div>
    <div><b>${d("dJoin", zh)}</b>1-user RAM: ${rep.reducerRamPerKeyOk ? "OK" : "NO"}</div>
  </div>`;
  return svg + cards;
}

export function batchServingDiagram(cfg: BatchServingConfig, rep: BatchServingReport, zh: boolean) {
  const bFill = rep.dmzIsolated && rep.partialVisibleLeaks === 0 ? "#e3f2ec" : "#fbe2dc";
  const pFill = rep.prodDbP99Ms < 40 ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Serving derived batch data diagram">
    ${box(20, 48, 175, 58, d("sBatch", zh), "Iceberg / Ray / ML", "#fffdf2")}
    ${box(232, 48, 180, 58, d("sBridge", zh), cfg.atomicSwapOrNotify ? "Atomic / Notify" : `Leaks: ${rep.partialVisibleLeaks}`, bFill)}
    ${box(448, 48, 172, 58, d("sProd", zh), `P99 ${rep.prodDbP99Ms} ms`, pFill)}
    ${arrow(195, 77, 230, 77, "#0b6863")}
    ${arrow(412, 77, 446, 77, rep.prodDbP99Ms < 40 ? "#0b6863" : "#b83a1d")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("sBridge", zh)}</b>DMZ: ${rep.dmzIsolated ? "OK" : "Direct"} · Leaks: ${rep.partialVisibleLeaks}</div>
    <div><b>${d("sProd", zh)}</b>Live P99 ${rep.prodDbP99Ms} ms</div>
  </div>`;
  return svg + cards;
}

export function batchAuditGrid(rep: BatchAuditReport, zh: boolean) {
  const rows: [keyof typeof ch11Data.tabs, { ready: boolean; passed: boolean }, string][] = [
    [
      "unix_storage",
      rep.unix_storage,
      `OOM ${rep.unix_storage.report.oomCrashes} · Rollback ${rep.unix_storage.report.humanFaultRollback ? "OK" : "NO"}`,
    ],
    [
      "orchestration_faults",
      rep.orchestration_faults,
      `Util ${rep.orchestration_faults.report.clusterUtilPct}% · Waste ${rep.orchestration_faults.report.wastedRecomputePct}%`,
    ],
    [
      "dataflow_shuffle",
      rep.dataflow_shuffle,
      `${rep.dataflow_shuffle.report.jobDurationMin}m · 1-user RAM ${rep.dataflow_shuffle.report.reducerRamPerKeyOk ? "OK" : "NO"}`,
    ],
    [
      "batch_serving",
      rep.batch_serving,
      `Prod P99 ${rep.batch_serving.report.prodDbP99Ms}ms · Leaks ${rep.batch_serving.report.partialVisibleLeaks}`,
    ],
  ];
  return `<div class="synth-grid">${rows
    .map(([key, st, summary]) => {
      const lbl = ch11Data.tabs[key][zh ? 1 : 0];
      const cls = st.passed ? "ok" : st.ready ? "bad" : "pending";
      const badge = st.passed ? "✓" : st.ready ? "✗" : "…";
      return `<div class="synth-card ${cls}"><strong>${badge} ${esc(lbl)}</strong><span>${esc(summary)}</span></div>`;
    })
    .join("")}</div>`;
}
