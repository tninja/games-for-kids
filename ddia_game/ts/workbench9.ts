import ch9Data from "../../docs/ddia_game/ch9.json";
import type {
  ByzantineModelsConfig,
  ByzantineModelsReport,
  ClocksPausesConfig,
  ClocksPausesReport,
  FaultAuditReport,
  FormalDstConfig,
  FormalDstReport,
  QuorumFencingConfig,
  QuorumFencingReport,
  UnreliableNetConfig,
  UnreliableNetReport,
} from "./ch9";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const d = (key: keyof typeof ch9Data.diagrams, zh: boolean) => esc(ch9Data.diagrams[key][zh ? 1 : 0]);
const box = (x: number, y: number, w: number, h: number, title: string, sub: string, fill: string, stroke = "#123e42") =>
  `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
   <text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" font-weight="700" font-size="13" fill="#123e42">${esc(title)}</text>
   <text x="${x + w / 2}" y="${y + 40}" text-anchor="middle" font-size="11.5" fill="#465f62">${esc(sub)}</text></g>`;
const arrow = (x1: number, y1: number, x2: number, y2: number, color = "#0b6863", dash = false) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2.4" ${dash ? 'stroke-dasharray="5 4"' : ""}/>
   <circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`;

export function unreliableNetDiagram(cfg: UnreliableNetConfig, rep: UnreliableNetReport, zh: boolean) {
  const qFill = rep.falseDeadNodes > 0 ? "#fbe2dc" : "#e3f2ec";
  const bFill = rep.unknownOutcomeRisk ? "#fbe2dc" : "#e3f2ec";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Unreliable network diagram">
    ${box(20, 48, 165, 58, d("netNodeA", zh), cfg.appIdempotentAck ? "App ACK + Idem" : "TCP ACK only", bFill)}
    ${box(238, 48, 165, 58, d("netSwitch", zh), cfg.mode === "circuit_static_only" ? `Util ${rep.linkUtilizationPct}%` : `False dead: ${rep.falseDeadNodes}`, qFill)}
    ${box(456, 48, 165, 58, d("netNodeB", zh), cfg.mode === "adaptive_phi_app_ack" ? "Phi Accrual" : cfg.mode, "#fffdf2")}
    ${arrow(185, 70, 236, 70, rep.falseDeadNodes > 0 ? "#b83a1d" : "#0b6863")}
    ${arrow(403, 70, 454, 70, "#0b6863")}
    ${arrow(454, 88, 187, 88, rep.unknownOutcomeRisk ? "#b83a1d" : "#0b6863", rep.unknownOutcomeRisk)}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("netNodeA", zh)}</b>${cfg.appIdempotentAck ? "App ACK OK" : "TCP ACK ambiguous"}</div>
    <div><b>${d("netSwitch", zh)}</b>False dead: ${rep.falseDeadNodes} · Util ${rep.linkUtilizationPct}%</div>
  </div>`;
  return svg + cards;
}

export function clocksPausesDiagram(cfg: ClocksPausesConfig, rep: ClocksPausesReport, zh: boolean) {
  const cFill = rep.silentLwwDrops > 0 ? "#fbe2dc" : "#e3f2ec";
  const gFill = rep.gcTailMs >= 50 ? "#fbe2dc" : "#e3f2ec";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Clocks and process pauses diagram">
    ${box(24, 48, 185, 58, d("clockWall", zh), `LWW drops: ${rep.silentLwwDrops}`, cFill)}
    ${box(234, 48, 185, 58, d("clockMono", zh), `Timeout bugs: ${rep.timeoutJumpBugs}`, cFill)}
    ${box(444, 48, 174, 58, "GC / VM Pause", `Tail ${rep.gcTailMs} ms`, gFill)}
    ${arrow(209, 77, 232, 77, "#0b6863")}
    ${arrow(419, 77, 442, 77, rep.gcTailMs >= 50 ? "#b83a1d" : "#0b6863", !cfg.drainBeforeGc)}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("clockMono", zh)}</b>LWW drops: ${rep.silentLwwDrops} · Bugs: ${rep.timeoutJumpBugs}</div>
    <div><b>GC / VM Pause</b>Tail ${rep.gcTailMs} ms</div>
  </div>`;
  return svg + cards;
}

export function quorumFencingDiagram(cfg: QuorumFencingConfig, rep: QuorumFencingReport, zh: boolean) {
  const sFill = rep.corruptedFiles === 0 && rep.multiReplicaSafe ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 165" role="img" aria-label="Fencing tokens diagram">
    ${box(18, 52, 130, 56, d("fenceLock", zh), "33 → 34", "#fffdf2")}
    ${box(176, 18, 170, 52, d("fenceZombie", zh), cfg.mode === "monotonic_fencing_token" ? "Blocked!" : "Corrupts!", rep.corruptedFiles > 0 ? "#fbe2dc" : "#eef1db")}
    ${box(176, 94, 170, 52, d("fenceActive", zh), cfg.replicaHighBits ? "34... high bits" : "Token 34", "#e3f2ec")}
    ${box(386, 48, 234, 64, d("fenceStore", zh), `Corrupted: ${rep.corruptedFiles} · Multi-rep: ${rep.multiReplicaSafe ? "OK" : "Risk"}`, sFill)}
    ${arrow(148, 70, 174, 44, "#9a6c16", true)}
    ${arrow(148, 86, 174, 118, "#0b6863")}
    ${arrow(346, 44, 384, 70, rep.corruptedFiles > 0 ? "#b83a1d" : "#888", true)}
    ${arrow(346, 118, 384, 92, "#0b6863")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("fenceZombie", zh)} → ${d("fenceStore", zh)}</b>Corrupted: ${rep.corruptedFiles}</div>
    <div><b>${d("fenceActive", zh)}</b>Delayed blocked: ${rep.delayedPacketBlocked ? "OK" : "NO"} · Replicas: ${rep.multiReplicaSafe ? "OK" : "NO"}</div>
  </div>`;
  return svg + cards;
}

export function byzantineModelsDiagram(cfg: ByzantineModelsConfig, rep: ByzantineModelsReport, zh: boolean) {
  const mFill = rep.safetyHolds && rep.overheadPct <= 25 ? "#e3f2ec" : "#fbe2dc";
  const gFill = rep.limpingHandled ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="System models and BFT diagram">
    ${box(24, 48, 200, 58, d("modelSpec", zh), cfg.mode, mFill)}
    ${box(252, 48, 175, 58, d("modelGuard", zh), `Safety: ${rep.safetyHolds ? "OK" : "BROKEN"}`, mFill)}
    ${box(454, 48, 165, 58, "Overhead / Limp", `+${rep.overheadPct}% · ${rep.limpingHandled ? "Isolated" : "Missed"}`, gFill)}
    ${arrow(224, 77, 250, 77, "#0b6863")}
    ${arrow(427, 77, 452, 77, rep.limpingHandled ? "#0b6863" : "#b83a1d")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("modelSpec", zh)}</b>Safety: ${rep.safetyHolds ? "OK" : "FAIL"} · +${rep.overheadPct}%</div>
    <div><b>Limping Node</b>${rep.limpingHandled ? "Isolated" : "Missed by ping"}</div>
  </div>`;
  return svg + cards;
}

export function formalDstDiagram(cfg: FormalDstConfig, rep: FormalDstReport, zh: boolean) {
  const sFill = rep.implBugsCaughtPct >= 95 && rep.reproducibleSeed ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Formal methods and DST diagram">
    ${box(24, 48, 175, 58, d("dstSpec", zh), cfg.mode === "live_chaos_only" ? "None" : "Invariants", "#fffdf2")}
    ${box(232, 48, 185, 58, d("dstSim", zh), `${rep.simSpeedupX}x · Replay: ${rep.reproducibleSeed ? "100%" : "NO"}`, sFill)}
    ${box(448, 48, 168, 58, "Bug Catch Rate", `${rep.implBugsCaughtPct}% caught`, sFill)}
    ${arrow(199, 77, 230, 77, "#0b6863")}
    ${arrow(417, 77, 446, 77, rep.implBugsCaughtPct >= 95 ? "#0b6863" : "#b83a1d")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("dstSim", zh)}</b>${rep.simSpeedupX}x · Replay: ${rep.reproducibleSeed ? "YES" : "NO"}</div>
    <div><b>Bug Catch Rate</b>${rep.implBugsCaughtPct}%</div>
  </div>`;
  return svg + cards;
}

export function faultAuditGrid(rep: FaultAuditReport, zh: boolean) {
  const rows: [keyof typeof ch9Data.tabs, { ready: boolean; passed: boolean }, string][] = [
    [
      "unreliable_networks",
      rep.unreliable_networks,
      `False dead ${rep.unreliable_networks.report.falseDeadNodes} · Util ${rep.unreliable_networks.report.linkUtilizationPct}%`,
    ],
    [
      "clocks_pauses",
      rep.clocks_pauses,
      `LWW drops ${rep.clocks_pauses.report.silentLwwDrops} · GC ${rep.clocks_pauses.report.gcTailMs}ms`,
    ],
    [
      "quorum_fencing",
      rep.quorum_fencing,
      `Corrupted ${rep.quorum_fencing.report.corruptedFiles} · Multi-rep ${rep.quorum_fencing.report.multiReplicaSafe ? "OK" : "NO"}`,
    ],
    [
      "byzantine_models",
      rep.byzantine_models,
      `Safety ${rep.byzantine_models.report.safetyHolds ? "OK" : "NO"} · +${rep.byzantine_models.report.overheadPct}%`,
    ],
    [
      "formal_dst",
      rep.formal_dst,
      `${rep.formal_dst.report.implBugsCaughtPct}% · ${rep.formal_dst.report.simSpeedupX}x`,
    ],
  ];
  return `<div class="synth-grid">${rows
    .map(([key, st, summary]) => {
      const lbl = ch9Data.tabs[key][zh ? 1 : 0];
      const cls = st.passed ? "ok" : st.ready ? "bad" : "pending";
      const badge = st.passed ? "✓" : st.ready ? "✗" : "…";
      return `<div class="synth-card ${cls}"><strong>${badge} ${esc(lbl)}</strong><span>${esc(summary)}</span></div>`;
    })
    .join("")}</div>`;
}
