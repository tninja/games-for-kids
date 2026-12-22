import ch12Data from "../../docs/ddia_game/ch12.json";
import type {
  CdcImmutabilityConfig,
  CdcImmutabilityReport,
  MessagingLogsConfig,
  MessagingLogsReport,
  StreamAuditReport,
  StreamFaultsConfig,
  StreamFaultsReport,
  StreamJoinsConfig,
  StreamJoinsReport,
  StreamUsesTimeConfig,
  StreamUsesTimeReport,
} from "./ch12";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const d = (key: keyof typeof ch12Data.diagrams, zh: boolean) => esc(ch12Data.diagrams[key][zh ? 1 : 0]);
const box = (x: number, y: number, w: number, h: number, title: string, sub: string, fill: string, stroke = "#123e42") =>
  `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
   <text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" font-weight="700" font-size="13" fill="#123e42">${esc(title)}</text>
   <text x="${x + w / 2}" y="${y + 40}" text-anchor="middle" font-size="11.5" fill="#465f62">${esc(sub)}</text></g>`;
const arrow = (x1: number, y1: number, x2: number, y2: number, color = "#0b6863", dash = false) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2.4" ${dash ? 'stroke-dasharray="5 4"' : ""}/>
   <circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`;

export function messagingLogsDiagram(cfg: MessagingLogsConfig, rep: MessagingLogsReport, zh: boolean) {
  const bFill = rep.replayablePartitions ? "#e3f2ec" : "#fbe2dc";
  const cFill = rep.reorderedOrLost === 0 && rep.slowConsumerIsolated ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Log-based message broker diagram">
    ${box(20, 48, 175, 58, d("mProd", zh), "Key-partitioned", "#fffdf2")}
    ${box(232, 48, 180, 58, d("mBroker", zh), rep.replayablePartitions ? "Append-only Log" : cfg.mode === "amqp_load_balanced" ? "Delete on ack" : "No broker", bFill)}
    ${box(448, 48, 172, 58, d("mCons", zh), rep.reorderedOrLost === 0 ? "Offsets + DLQ OK" : `Lost/Reord: ${rep.reorderedOrLost}`, cFill)}
    ${arrow(195, 77, 230, 77, "#0b6863")}
    ${arrow(412, 77, 446, 77, rep.reorderedOrLost === 0 ? "#0b6863" : "#b83a1d")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("mBroker", zh)}</b>Replayable: ${rep.replayablePartitions ? "OK" : "NO"} · Lost/Reordered: ${rep.reorderedOrLost}</div>
    <div><b>${d("mCons", zh)}</b>Slow consumer isolated: ${rep.slowConsumerIsolated ? "OK" : "Blocked"}</div>
  </div>`;
  return svg + cards;
}

export function cdcImmutabilityDiagram(_cfg: CdcImmutabilityConfig, rep: CdcImmutabilityReport, zh: boolean) {
  const cFill = rep.schemaDecoupledOutbox ? "#e3f2ec" : "#fbe2dc";
  const vFill = rep.divergentKeys === 0 && rep.fullHistoryReplayOk ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="CDC outbox and immutable views diagram">
    ${box(20, 48, 175, 58, d("cDb", zh), rep.schemaDecoupledOutbox ? "Single Leader + Outbox" : "Dual Writes!", cFill)}
    ${box(232, 48, 180, 58, d("cCdc", zh), rep.fullHistoryReplayOk ? "Snapshot + Compact" : "Missing history", vFill)}
    ${box(448, 48, 172, 58, d("cViews", zh), rep.divergentKeys === 0 ? "0 Divergent" : `Drift: ${rep.divergentKeys}`, vFill)}
    ${arrow(195, 77, 230, 77, "#0b6863")}
    ${arrow(412, 77, 446, 77, rep.divergentKeys === 0 ? "#0b6863" : "#b83a1d")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("cCdc", zh)}</b>Outbox: ${rep.schemaDecoupledOutbox ? "OK" : "NO"} · Snapshot/Views: ${rep.fullHistoryReplayOk ? "OK" : "NO"}</div>
    <div><b>${d("cViews", zh)}</b>Divergent keys: ${rep.divergentKeys}</div>
  </div>`;
  return svg + cards;
}

export function streamUsesTimeDiagram(cfg: StreamUsesTimeConfig, rep: StreamUsesTimeReport, zh: boolean) {
  const wFill = rep.phantomSpikePct === 0 ? "#e3f2ec" : "#fbe2dc";
  const iFill = rep.ivmDeltaUpdate && rep.stragglerAccurate ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Event time windows and IVM diagram">
    ${box(20, 48, 175, 58, d("tDev", zh), cfg.threeTsClockOffset ? "3-TS Adjusted" : "Skewed Clocks", wFill)}
    ${box(232, 48, 180, 58, d("tWin", zh), rep.phantomSpikePct === 0 ? "Event Time OK" : `Spike +${rep.phantomSpikePct}%`, wFill)}
    ${box(448, 48, 172, 58, d("tIvm", zh), rep.ivmDeltaUpdate ? "IVM + Retract" : "Full / Drop", iFill)}
    ${arrow(195, 77, 230, 77, "#0b6863")}
    ${arrow(412, 77, 446, 77, rep.stragglerAccurate ? "#0b6863" : "#b83a1d")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("tWin", zh)}</b>Phantom spike: ${rep.phantomSpikePct}% · IVM: ${rep.ivmDeltaUpdate ? "OK" : "NO"}</div>
    <div><b>${d("tIvm", zh)}</b>Stragglers & clock offset: ${rep.stragglerAccurate ? "OK" : "Skewed"}</div>
  </div>`;
  return svg + cards;
}

export function streamJoinsDiagram(_cfg: StreamJoinsConfig, rep: StreamJoinsReport, zh: boolean) {
  const tFill = rep.localStateEnriched && rep.joinThroughputKps >= 80 ? "#e3f2ec" : "#fbe2dc";
  const oFill = rep.deterministicTaxReplay ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Stream joins and SCD versioning diagram">
    ${box(20, 48, 175, 58, d("jEvt", zh), "Windowed Events", "#fffdf2")}
    ${box(232, 48, 180, 58, d("jTbl", zh), rep.localStateEnriched ? `${rep.joinThroughputKps}k/s Local` : "3k/s RPC", tFill)}
    ${box(448, 48, 172, 58, d("jOut", zh), rep.deterministicTaxReplay ? "Versioned SCD OK" : "Wrong Replay Tax", oFill)}
    ${arrow(195, 77, 230, 77, "#0b6863")}
    ${arrow(412, 77, 446, 77, rep.deterministicTaxReplay ? "#0b6863" : "#b83a1d")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("jTbl", zh)}</b>${rep.joinThroughputKps}k/s · Local CDC: ${rep.localStateEnriched ? "OK" : "RPC"}</div>
    <div><b>${d("jOut", zh)}</b>Deterministic SCD replay: ${rep.deterministicTaxReplay ? "OK" : "NO"}</div>
  </div>`;
  return svg + cards;
}

export function streamFaultsDiagram(_cfg: StreamFaultsConfig, rep: StreamFaultsReport, zh: boolean) {
  const sFill = rep.stateRebuiltCleanly ? "#e3f2ec" : "#fbe2dc";
  const kFill = rep.duplicateSideEffects === 0 ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Stream fault tolerance and idempotence diagram">
    ${box(20, 48, 175, 58, d("fOp", zh), rep.stateRebuiltCleanly ? "Compacted State" : "Ephemeral State", sFill)}
    ${box(232, 48, 180, 58, d("fChk", zh), rep.effectivelyOnceOk ? "Barriers + Tx" : "Partial / Raw", sFill)}
    ${box(448, 48, 172, 58, d("fSink", zh), rep.duplicateSideEffects === 0 ? "0 Duplicates" : `Dups: ${rep.duplicateSideEffects}`, kFill)}
    ${arrow(195, 77, 230, 77, "#0b6863")}
    ${arrow(412, 77, 446, 77, rep.duplicateSideEffects === 0 ? "#0b6863" : "#b83a1d")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("fChk", zh)}</b>State rebuild: ${rep.stateRebuiltCleanly ? "OK" : "NO"} · Effectively-once: ${rep.effectivelyOnceOk ? "OK" : "NO"}</div>
    <div><b>${d("fSink", zh)}</b>Duplicate side effects: ${rep.duplicateSideEffects}</div>
  </div>`;
  return svg + cards;
}

export function streamAuditGrid(rep: StreamAuditReport, zh: boolean) {
  const rows: [keyof typeof ch12Data.tabs, { ready: boolean; passed: boolean }, string][] = [
    [
      "messaging_logs",
      rep.messaging_logs,
      `Lost/Reord ${rep.messaging_logs.report.reorderedOrLost} · Replay ${rep.messaging_logs.report.replayablePartitions ? "OK" : "NO"}`,
    ],
    [
      "cdc_immutability",
      rep.cdc_immutability,
      `Drift ${rep.cdc_immutability.report.divergentKeys} · Outbox ${rep.cdc_immutability.report.schemaDecoupledOutbox ? "OK" : "NO"}`,
    ],
    [
      "stream_uses_time",
      rep.stream_uses_time,
      `Spike ${rep.stream_uses_time.report.phantomSpikePct}% · IVM ${rep.stream_uses_time.report.ivmDeltaUpdate ? "OK" : "NO"}`,
    ],
    [
      "stream_joins",
      rep.stream_joins,
      `${rep.stream_joins.report.joinThroughputKps}k/s · SCD ${rep.stream_joins.report.deterministicTaxReplay ? "OK" : "NO"}`,
    ],
    [
      "stream_faults",
      rep.stream_faults,
      `Dups ${rep.stream_faults.report.duplicateSideEffects} · E-Once ${rep.stream_faults.report.effectivelyOnceOk ? "OK" : "NO"}`,
    ],
  ];
  return `<div class="synth-grid">${rows
    .map(([key, st, summary]) => {
      const lbl = ch12Data.tabs[key][zh ? 1 : 0];
      const cls = st.passed ? "ok" : st.ready ? "bad" : "pending";
      const badge = st.passed ? "✓" : st.ready ? "✗" : "…";
      return `<div class="synth-card ${cls}"><strong>${badge} ${esc(lbl)}</strong><span>${esc(summary)}</span></div>`;
    })
    .join("")}</div>`;
}
