import ch8Data from "../../docs/ddia_game/ch8.json";
import type {
  AcidReadSnapConfig,
  AcidReadSnapReport,
  DistributedTxConfig,
  DistributedTxReport,
  LostUpdateConfig,
  LostUpdateReport,
  SerializableConfig,
  SerializableReport,
  TransactionAuditReport,
  WriteSkewConfig,
  WriteSkewReport,
} from "./ch8";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const d = (k: keyof typeof ch8Data.diagrams, zh: boolean) => esc(ch8Data.diagrams[k][zh ? 1 : 0]);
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

export function acidReadSnapDiagram(cfg: AcidReadSnapConfig, rep: AcidReadSnapReport, zh: boolean) {
  const ok = rep.dirtyAnomalies === 0 && rep.readSkewErrors === 0;
  const fill = ok ? "#0b6863" : "#ac3b20";
  const svg = `<svg viewBox="0 0 744 200" role="img" aria-label="ACID MVCC">
    ${box(24, 60, 195, 74, d("txA", zh), cfg.mode, "#134f54")}
    ${arrow(219, 97, 290, 97, fill, `dirty ${rep.dirtyAnomalies}`)}
    ${box(290, 60, 200, 74, d("mvcc", zh), `Skew ${rep.readSkewErrors}`, fill)}
    ${arrow(490, 97, 545, 97, rep.safeAbortHandling ? "#0b6863" : "#d48a29", "snapshot")}
    ${box(545, 60, 175, 74, d("txB", zh), rep.safeAbortHandling ? "Consistent OK" : "Retry off", rep.safeAbortHandling ? "#0b6863" : "#d48a29")}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("mvcc", zh)}</b><span>Dirty ${rep.dirtyAnomalies} · Skew ${rep.readSkewErrors}</span></div>
  </div>`;
  return svg + compact;
}

export function lostUpdateDiagram(_cfg: LostUpdateConfig, rep: LostUpdateReport, zh: boolean) {
  const fill = rep.lostIncrements === 0 ? "#0b6863" : "#ac3b20";
  const svg = `<svg viewBox="0 0 744 200" role="img" aria-label="Lost Updates">
    ${box(24, 24, 200, 66, d("txA", zh), "+100 increments", "#134f54")}
    ${box(24, 112, 200, 66, d("txB", zh), "+100 increments", "#134f54")}
    ${arrow(224, 57, 355, 94, fill)}
    ${arrow(224, 145, 355, 108, fill)}
    ${box(355, 62, 345, 78, d("counter", zh), `Lost ${rep.lostIncrements} · P99 ${rep.writeP99Ms} ms`, fill)}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("counter", zh)}</b><span>Lost ${rep.lostIncrements} · P99 ${rep.writeP99Ms} ms</span></div>
  </div>`;
  return svg + compact;
}

export function writeSkewDiagram(_cfg: WriteSkewConfig, rep: WriteSkewReport, zh: boolean) {
  const fill = rep.minPilotsKept ? "#0b6863" : "#ac3b20";
  const svg = `<svg viewBox="0 0 744 200" role="img" aria-label="Write Skew">
    ${box(24, 24, 210, 66, d("txA", zh), "Alice off-call / Slot A", "#134f54")}
    ${box(24, 112, 210, 66, d("txB", zh), "Bob off-call / Slot A", "#134f54")}
    ${arrow(234, 57, 360, 94, fill)}
    ${arrow(234, 145, 360, 108, fill)}
    ${box(360, 62, 340, 78, d("roster", zh), `Skew ${rep.invariantViolations} · Phantoms ${rep.phantomBreaches}`, fill)}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("roster", zh)}</b><span>Skew ${rep.invariantViolations} · Phantoms ${rep.phantomBreaches}</span></div>
  </div>`;
  return svg + compact;
}

export function serializableDiagram(cfg: SerializableConfig, rep: SerializableReport, zh: boolean) {
  const fill = rep.readP99Ms < 50 && rep.deadlockAbortsPct <= 5 && rep.nonBlockingReads ? "#0b6863" : "#ac3b20";
  const svg = `<svg viewBox="0 0 744 200" role="img" aria-label="Serializability">
    ${box(36, 60, 230, 74, d("engine", zh), cfg.mode === "ssi_optimistic" ? "Optimistic SSI" : cfg.mode === "two_phase_locking" ? "Pessimistic 2PL" : "Single-Thread", fill)}
    ${arrow(266, 97, 420, 97, fill, `P99 ${rep.readP99Ms}ms`)}
    ${box(420, 60, 280, 74, d("txB", zh), `Aborts ${rep.deadlockAbortsPct}% · ${rep.nonBlockingReads ? "Non-blocking" : "Blocks!"}`, fill)}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("engine", zh)}</b><span>P99 ${rep.readP99Ms} ms · Aborts ${rep.deadlockAbortsPct}%</span></div>
  </div>`;
  return svg + compact;
}

export function distributedTxDiagram(cfg: DistributedTxConfig, rep: DistributedTxReport, zh: boolean) {
  const fill = rep.exactlyOnceEffect ? "#0b6863" : "#ac3b20";
  const svg = `<svg viewBox="0 0 744 200" role="img" aria-label="Distributed Tx">
    ${box(36, 60, 240, 74, d("coord", zh), cfg.mode === "outbox_idempotent" ? "Local Outbox" : cfg.mode === "xa_2pc_cross_system" ? `In-doubt ${rep.inDoubtLockedRows}` : "Dual write drift", fill)}
    ${arrow(276, 97, 430, 97, fill, cfg.idempotencyKey ? "idempotent" : "replay dup")}
    ${box(430, 60, 270, 74, d("broker", zh), `Duplicates ${rep.duplicateSideEffects} · ${rep.exactlyOnceEffect ? "Exactly-Once" : "Unsafe"}`, fill)}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("coord", zh)}</b><span>In-doubt ${rep.inDoubtLockedRows} · Dup ${rep.duplicateSideEffects}</span></div>
  </div>`;
  return svg + compact;
}

export function transactionAuditGrid(rep: TransactionAuditReport, zh: boolean) {
  const card = (key: keyof typeof ch8Data.tabs, ok: boolean, ready: boolean, detail: string) =>
    `<div class="lineage-node ${ok ? "ok" : "bad"}">
      <small>${ready ? (ok ? "PASS" : "FAIL") : "PENDING"}</small>
      <strong>${esc(ch8Data.tabs[key][zh ? 1 : 0])}</strong>
      <span>${esc(detail)}</span>
    </div>`;
  return `<div class="lineage-grid">
    ${card("acid_read_snap", rep.acid_read_snap.passed, rep.acid_read_snap.ready, `Dirty ${rep.acid_read_snap.report.dirtyAnomalies} · Skew ${rep.acid_read_snap.report.readSkewErrors}`)}
    ${card("lost_update", rep.lost_update.passed, rep.lost_update.ready, `Lost ${rep.lost_update.report.lostIncrements} · ${rep.lost_update.report.writeP99Ms}ms`)}
    ${card("write_skew", rep.write_skew.passed, rep.write_skew.ready, `Skew ${rep.write_skew.report.invariantViolations} · Ph ${rep.write_skew.report.phantomBreaches}`)}
    ${card("serializable", rep.serializable.passed, rep.serializable.ready, `P99 ${rep.serializable.report.readP99Ms}ms · Ab ${rep.serializable.report.deadlockAbortsPct}%`)}
    ${card("distributed_tx", rep.distributed_tx.passed, rep.distributed_tx.ready, `Lock ${rep.distributed_tx.report.inDoubtLockedRows} · Dup ${rep.distributed_tx.report.duplicateSideEffects}`)}
  </div>`;
}
