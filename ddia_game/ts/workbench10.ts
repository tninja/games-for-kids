import ch10Data from "../../docs/ddia_game/ch10.json";
import type {
  ConsensusAuditReport,
  ConsensusFacesConfig,
  ConsensusFacesReport,
  ConsensusPracticeConfig,
  ConsensusPracticeReport,
  CoordinationConfig,
  CoordinationReport,
  LinearizabilityConfig,
  LinearizabilityReport,
  LogicalClocksConfig,
  LogicalClocksReport,
} from "./ch10";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const d = (key: keyof typeof ch10Data.diagrams, zh: boolean) => esc(ch10Data.diagrams[key][zh ? 1 : 0]);
const box = (x: number, y: number, w: number, h: number, title: string, sub: string, fill: string, stroke = "#123e42") =>
  `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
   <text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" font-weight="700" font-size="13" fill="#123e42">${esc(title)}</text>
   <text x="${x + w / 2}" y="${y + 40}" text-anchor="middle" font-size="11.5" fill="#465f62">${esc(sub)}</text></g>`;
const arrow = (x1: number, y1: number, x2: number, y2: number, color = "#0b6863", dash = false) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2.4" ${dash ? 'stroke-dasharray="5 4"' : ""}/>
   <circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`;

export function linearizabilityDiagram(cfg: LinearizabilityConfig, rep: LinearizabilityReport, zh: boolean) {
  const sFill = rep.recencyViolations === 0 && rep.uniquenessSafe ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Linearizability diagram">
    ${box(22, 48, 170, 58, d("linClientA", zh), "Write + Queue", "#fffdf2")}
    ${box(235, 48, 175, 58, d("linStore", zh), cfg.quorumReadCheck ? "CAS + Quorum Rd" : cfg.mode, sFill)}
    ${box(450, 48, 170, 58, d("linClientB", zh), `Stale: ${rep.recencyViolations}`, sFill)}
    ${arrow(192, 68, 233, 68, "#0b6863")}
    ${arrow(410, 68, 448, 68, rep.recencyViolations > 0 ? "#b83a1d" : "#0b6863")}
    ${arrow(192, 90, 448, 90, "#9a6c16", true)}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("linStore", zh)}</b>Violations: ${rep.recencyViolations} · Unique: ${rep.uniquenessSafe ? "OK" : "NO"}</div>
    <div><b>${d("linClientB", zh)}</b>Cross-channel: ${rep.crossChannelSafe ? "OK" : "RACE"}</div>
  </div>`;
  return svg + cards;
}

export function logicalClocksDiagram(cfg: LogicalClocksConfig, rep: LogicalClocksReport, zh: boolean) {
  const oFill = rep.privacyLeaks === 0 && rep.durableNoDupIds ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Logical clocks and linearizable IDs diagram">
    ${box(20, 48, 175, 58, d("clkDev1", zh), "Set Private (t1)", "#fffdf2")}
    ${box(232, 48, 180, 58, d("clkOracle", zh), cfg.batchPersistReplicate ? "Batched + Replicated" : cfg.mode, oFill)}
    ${box(448, 48, 172, 58, d("clkDev2", zh), `Leaks: ${rep.privacyLeaks}`, oFill)}
    ${arrow(195, 77, 230, 77, "#0b6863")}
    ${arrow(412, 77, 446, 77, rep.privacyLeaks > 0 ? "#b83a1d" : "#0b6863")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("clkOracle", zh)}</b>Leaks: ${rep.privacyLeaks} · Durable: ${rep.durableNoDupIds ? "OK" : "NO"}</div>
    <div><b>${d("clkDev2", zh)}</b>Causal: ${rep.causalOrderOk ? "OK" : "BROKEN"}</div>
  </div>`;
  return svg + cards;
}

export function consensusFacesDiagram(cfg: ConsensusFacesConfig, rep: ConsensusFacesReport, zh: boolean) {
  const fFill = rep.safetyPreserved && rep.terminatesOnMinorityCrash ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Many faces of consensus diagram">
    ${box(22, 48, 170, 58, d("faceProp", zh), "2/5 Crash Drill", "#fffdf2")}
    ${box(232, 48, 180, 58, d("faceLog", zh), `CN=${rep.consensusNumber} · ${cfg.strictMajorityQuorum ? "Quorum" : "No maj"}`, fFill)}
    ${box(450, 48, 170, 58, d("faceSmr", zh), rep.terminatesOnMinorityCrash ? "Terminates" : "Hangs!", fFill)}
    ${arrow(192, 77, 230, 77, "#0b6863")}
    ${arrow(412, 77, 448, 77, rep.terminatesOnMinorityCrash ? "#0b6863" : "#b83a1d")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("faceLog", zh)}</b>Consensus # = ${rep.consensusNumber} · Safety: ${rep.safetyPreserved ? "OK" : "NO"}</div>
    <div><b>${d("faceSmr", zh)}</b>Minority crash: ${rep.terminatesOnMinorityCrash ? "Terminates" : "Hangs"}</div>
  </div>`;
  return svg + cards;
}

export function consensusPracticeDiagram(_cfg: ConsensusPracticeConfig, rep: ConsensusPracticeReport, zh: boolean) {
  const eFill = rep.electionChurnPerMin <= 2 && rep.lostCommittedEntries === 0 ? "#e3f2ec" : "#fbe2dc";
  const rFill = rep.staleLeaderReads === 0 ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Practical consensus Raft Paxos diagram">
    ${box(20, 48, 175, 58, d("raftElect", zh), `Churn: ${rep.electionChurnPerMin}/min`, eFill)}
    ${box(232, 48, 180, 58, d("raftQuorum", zh), `Lost: ${rep.lostCommittedEntries}`, eFill)}
    ${box(448, 48, 172, 58, d("raftRead", zh), `Stale: ${rep.staleLeaderReads}`, rFill)}
    ${arrow(195, 77, 230, 77, rep.electionChurnPerMin > 2 ? "#b83a1d" : "#0b6863")}
    ${arrow(412, 77, 446, 77, rep.staleLeaderReads > 0 ? "#b83a1d" : "#0b6863")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("raftQuorum", zh)}</b>Lost: ${rep.lostCommittedEntries} · Churn: ${rep.electionChurnPerMin}/min</div>
    <div><b>${d("raftRead", zh)}</b>Stale reads: ${rep.staleLeaderReads}</div>
  </div>`;
  return svg + cards;
}

export function coordinationDiagram(cfg: CoordinationConfig, rep: CoordinationReport, zh: boolean) {
  const zFill = rep.zkWriteLoadPct <= 30 && rep.autoFailoverSafe ? "#e3f2ec" : "#fbe2dc";
  const oFill = rep.discoveryAvailPct >= 99 ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Coordination services diagram">
    ${box(20, 48, 180, 58, d("coordZk", zh), `Write load ${rep.zkWriteLoadPct}%`, zFill)}
    ${box(234, 48, 175, 58, d("coordObs", zh), `Avail ${rep.discoveryAvailPct}%`, oFill)}
    ${box(444, 48, 176, 58, d("coordShards", zh), cfg.ephemeralWatchFence ? "Ephemeral+Fence" : "Manual", zFill)}
    ${arrow(200, 77, 232, 77, "#0b6863")}
    ${arrow(409, 77, 442, 77, rep.autoFailoverSafe ? "#0b6863" : "#b83a1d")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("coordZk", zh)}</b>Load ${rep.zkWriteLoadPct}% · Failover: ${rep.autoFailoverSafe ? "Safe" : "Risk"}</div>
    <div><b>${d("coordObs", zh)}</b>Discovery Avail ${rep.discoveryAvailPct}%</div>
  </div>`;
  return svg + cards;
}

export function consensusAuditGrid(rep: ConsensusAuditReport, zh: boolean) {
  const rows: [keyof typeof ch10Data.tabs, { ready: boolean; passed: boolean }, string][] = [
    [
      "linearizability_cap",
      rep.linearizability_cap,
      `Violations ${rep.linearizability_cap.report.recencyViolations} · Unique ${rep.linearizability_cap.report.uniquenessSafe ? "OK" : "NO"}`,
    ],
    [
      "logical_clocks_ids",
      rep.logical_clocks_ids,
      `Leaks ${rep.logical_clocks_ids.report.privacyLeaks} · Durable ${rep.logical_clocks_ids.report.durableNoDupIds ? "OK" : "NO"}`,
    ],
    [
      "consensus_faces",
      rep.consensus_faces,
      `CN=${rep.consensus_faces.report.consensusNumber} · Term ${rep.consensus_faces.report.terminatesOnMinorityCrash ? "OK" : "NO"}`,
    ],
    [
      "consensus_practice",
      rep.consensus_practice,
      `Lost ${rep.consensus_practice.report.lostCommittedEntries} · Churn ${rep.consensus_practice.report.electionChurnPerMin}/m`,
    ],
    [
      "coordination_services",
      rep.coordination_services,
      `ZK ${rep.coordination_services.report.zkWriteLoadPct}% · Avail ${rep.coordination_services.report.discoveryAvailPct}%`,
    ],
  ];
  return `<div class="synth-grid">${rows
    .map(([key, st, summary]) => {
      const lbl = ch10Data.tabs[key][zh ? 1 : 0];
      const cls = st.passed ? "ok" : st.ready ? "bad" : "pending";
      const badge = st.passed ? "✓" : st.ready ? "✗" : "…";
      return `<div class="synth-card ${cls}"><strong>${badge} ${esc(lbl)}</strong><span>${esc(summary)}</span></div>`;
    })
    .join("")}</div>`;
}
