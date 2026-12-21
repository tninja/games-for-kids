import ch6Data from "../../docs/ddia_game/ch6.json";
import type {
  LagGuaranteesConfig,
  LagGuaranteesReport,
  LeaderlessConfig,
  LeaderlessReport,
  LeaderOpsConfig,
  LeaderOpsReport,
  MultiLeaderConfig,
  MultiLeaderReport,
  ReplicationAuditReport,
} from "./ch6";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const d = (k: keyof typeof ch6Data.diagrams, zh: boolean) => esc(ch6Data.diagrams[k][zh ? 1 : 0]);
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

export function leaderOpsDiagram(cfg: LeaderOpsConfig, rep: LeaderOpsReport, zh: boolean) {
  const syncFill = cfg.syncMode === "semi_sync" ? "#0b6863" : "#ac3b20";
  const logFill = cfg.logFormat === "logical_row" ? "#0b6863" : "#d48a29";
  const svg = `<svg viewBox="0 0 744 210" role="img" aria-label="Leader Ops">
    ${box(24, 65, 190, 74, d("leader", zh), cfg.fenceSplitBrain ? "Fenced OK" : "Split-brain risk", cfg.fenceSplitBrain ? "#134f54" : "#ac3b20")}
    ${arrow(214, 102, 286, 102, logFill, cfg.logFormat)}
    ${box(286, 65, 195, 74, d("logPipe", zh), rep.rollingUpgradeSafe ? "Upgrade OK" : "Version locked", logFill)}
    ${arrow(481, 102, 540, 102, syncFill, `${rep.writeAvailabilityPct}%`)}
    ${box(540, 65, 180, 74, d("syncF", zh), `Loss ${rep.failoverDataLoss}`, syncFill)}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("leader", zh)}</b><span>${cfg.fenceSplitBrain ? "Fenced" : "No fence"}</span></div>
    <div><b>${d("logPipe", zh)}</b><span>${cfg.logFormat}</span></div>
    <div><b>${d("syncF", zh)}</b><span>Avail ${rep.writeAvailabilityPct}% · Loss ${rep.failoverDataLoss}</span></div>
  </div>`;
  return svg + compact;
}

export function lagGuaranteesDiagram(cfg: LagGuaranteesConfig, rep: LagGuaranteesReport, zh: boolean) {
  const ok = rep.timeTravelGlitches === 0 && rep.causalInversions === 0;
  const svg = `<svg viewBox="0 0 744 210" role="img" aria-label="Lag Guarantees">
    ${box(24, 65, 200, 74, d("userRead", zh), cfg.policy === "random_replica" ? "Jumping replicas" : "Pinned session", ok ? "#0b6863" : "#ac3b20")}
    ${arrow(224, 86, 330, 56, "#0b6863", "sticky")}
    ${arrow(224, 118, 330, 148, cfg.policy === "random_replica" ? "#ac3b20" : "#8b795e", cfg.policy === "random_replica" ? "regress!" : "causal")}
    ${box(330, 20, 380, 70, d("repA", zh), `Glitches ${rep.timeTravelGlitches} · P99 ${rep.readP99Ms}ms`, rep.monotonicSafe ? "#0b6863" : "#ac3b20")}
    ${box(330, 114, 380, 70, d("repB", zh), `Causal inversions ${rep.causalInversions}`, rep.causalInversions === 0 ? "#0b6863" : "#ac3b20")}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("userRead", zh)}</b><span>Glitches ${rep.timeTravelGlitches}</span></div>
    <div><b>${d("repB", zh)}</b><span>Causal inversions ${rep.causalInversions}</span></div>
  </div>`;
  return svg + compact;
}

export function multiLeaderDiagram(cfg: MultiLeaderConfig, rep: MultiLeaderReport, zh: boolean) {
  const topoFill = cfg.topology === "all_to_all" ? "#0b6863" : "#ac3b20";
  const mergeFill = cfg.conflictStrategy === "crdt_auto_merge" ? "#0b6863" : "#ac3b20";
  const svg = `<svg viewBox="0 0 744 210" role="img" aria-label="Multi-Leader">
    ${box(24, 24, 195, 68, d("regionW", zh), cfg.topology, topoFill)}
    ${box(24, 118, 195, 68, d("regionE", zh), `SPOF ${rep.relaySpof}`, topoFill)}
    ${arrow(219, 58, 340, 96, topoFill)}
    ${arrow(219, 152, 340, 114, topoFill)}
    ${box(340, 65, 370, 78, d("merge", zh), `Dropped ${rep.droppedConcurrentWrites} · ${cfg.conflictStrategy === "crdt_auto_merge" ? "CRDT OK" : "LWW loss"}`, mergeFill)}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("regionW", zh)}</b><span>${cfg.topology} · SPOF ${rep.relaySpof}</span></div>
    <div><b>${d("merge", zh)}</b><span>Dropped ${rep.droppedConcurrentWrites}</span></div>
  </div>`;
  return svg + compact;
}

export function leaderlessDiagram(cfg: LeaderlessConfig, rep: LeaderlessReport, zh: boolean) {
  const qFill = cfg.quorumMode === "strict_quorum_repair" ? "#0b6863" : "#ac3b20";
  const vvFill = cfg.versionVectors ? "#0b6863" : "#ac3b20";
  const svg = `<svg viewBox="0 0 744 210" role="img" aria-label="Leaderless">
    ${box(24, 65, 190, 74, d("coord", zh), cfg.quorumMode === "strict_quorum_repair" ? "w=2, r=2 (n=3)" : cfg.quorumMode, "#134f54")}
    ${arrow(214, 102, 286, 102, qFill, "quorum")}
    ${box(286, 65, 200, 74, d("qNodes", zh), `Stale reads ${rep.staleQuorumReads}`, qFill)}
    ${arrow(486, 102, 540, 102, vvFill, "causal")}
    ${box(540, 65, 180, 74, d("vv", zh), `Lost ${rep.lostSiblingWrites}`, vvFill)}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("qNodes", zh)}</b><span>Stale ${rep.staleQuorumReads}</span></div>
    <div><b>${d("vv", zh)}</b><span>Lost siblings ${rep.lostSiblingWrites}</span></div>
  </div>`;
  return svg + compact;
}

export function replicationAuditGrid(rep: ReplicationAuditReport, zh: boolean) {
  const card = (key: keyof typeof ch6Data.tabs, ok: boolean, ready: boolean, detail: string) =>
    `<div class="lineage-node ${ok ? "ok" : "bad"}">
      <small>${ready ? (ok ? "PASS" : "FAIL") : "PENDING"}</small>
      <strong>${esc(ch6Data.tabs[key][zh ? 1 : 0])}</strong>
      <span>${esc(detail)}</span>
    </div>`;
  return `<div class="lineage-grid">
    ${card("ryw", rep.ryw.passed, rep.ryw.ready, rep.ryw.passed ? "LSN 0 stale · <100ms" : "Deploy RYW first")}
    ${card("leader_ops", rep.leader_ops.passed, rep.leader_ops.ready, `${rep.leader_ops.report.writeAvailabilityPct}% · Loss ${rep.leader_ops.report.failoverDataLoss}`)}
    ${card("lag_guarantees", rep.lag_guarantees.passed, rep.lag_guarantees.ready, `Glitch ${rep.lag_guarantees.report.timeTravelGlitches} · Inv ${rep.lag_guarantees.report.causalInversions}`)}
    ${card("multi_leader", rep.multi_leader.passed, rep.multi_leader.ready, `SPOF ${rep.multi_leader.report.relaySpof} · Drop ${rep.multi_leader.report.droppedConcurrentWrites}`)}
    ${card("leaderless", rep.leaderless.passed, rep.leaderless.ready, `Stale ${rep.leaderless.report.staleQuorumReads} · Sib ${rep.leaderless.report.lostSiblingWrites}`)}
  </div>`;
}
