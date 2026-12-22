import ch13Data from "../../docs/ddia_game/ch13.json";
import type {
  E2eConstraintsConfig,
  E2eConstraintsReport,
  IntegrationUnifyConfig,
  IntegrationUnifyReport,
  ObservingStateConfig,
  ObservingStateReport,
  PhilosophyAuditReport,
  TrustVerifyConfig,
  TrustVerifyReport,
  UnbundlingDataflowConfig,
  UnbundlingDataflowReport,
} from "./ch13";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const d = (key: keyof typeof ch13Data.diagrams, zh: boolean) => esc(ch13Data.diagrams[key][zh ? 1 : 0]);
const box = (x: number, y: number, w: number, h: number, title: string, sub: string, fill: string, stroke = "#123e42") =>
  `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
   <text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" font-weight="700" font-size="13" fill="#123e42">${esc(title)}</text>
   <text x="${x + w / 2}" y="${y + 40}" text-anchor="middle" font-size="11.5" fill="#465f62">${esc(sub)}</text></g>`;
const arrow = (x1: number, y1: number, x2: number, y2: number, color = "#0b6863", dash = false) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2.4" ${dash ? 'stroke-dasharray="5 4"' : ""}/>
   <circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`;

export function integrationUnifyDiagram(_cfg: IntegrationUnifyConfig, rep: IntegrationUnifyReport, zh: boolean) {
  const kFill = rep.logicCodebases === 1 && rep.causalDrift === 0 ? "#e3f2ec" : "#fbe2dc";
  const mFill = rep.reversibleZeroDowntime ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Kappa data integration diagram">
    ${box(20, 48, 175, 58, d("iSrc", zh), "Replayable Truth", "#fffdf2")}
    ${box(232, 48, 180, 58, d("iKap", zh), `${rep.logicCodebases} Codebase · Drift ${rep.causalDrift}`, kFill)}
    ${box(448, 48, 172, 58, d("iMig", zh), rep.reversibleZeroDowntime ? "Dual-Gauge OK" : "Risky cutover", mFill)}
    ${arrow(195, 77, 230, 77, "#0b6863")}
    ${arrow(412, 77, 446, 77, rep.reversibleZeroDowntime ? "#0b6863" : "#b83a1d")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("iKap", zh)}</b>Codebases: ${rep.logicCodebases} · Drift: ${rep.causalDrift}</div>
    <div><b>${d("iMig", zh)}</b>Reversible side-by-side: ${rep.reversibleZeroDowntime ? "OK" : "NO"}</div>
  </div>`;
  return svg + cards;
}

export function unbundlingDataflowDiagram(_cfg: UnbundlingDataflowConfig, rep: UnbundlingDataflowReport, zh: boolean) {
  const lFill = rep.writeSyncDecoupled ? "#e3f2ec" : "#fbe2dc";
  const sFill = rep.checkoutP99Ms < 30 && rep.faultContained ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Unbundled dataflow local join diagram">
    ${box(20, 48, 175, 58, d("uStream", zh), rep.writeSyncDecoupled ? "Async CDC Stream" : "Sync RPC / FDW", lFill)}
    ${box(232, 48, 180, 58, d("uLocal", zh), rep.faultContained ? "0 RPCs on Hot Path" : "Network Coupled", sFill)}
    ${box(448, 48, 172, 58, d("uSvc", zh), `P99 ${rep.checkoutP99Ms} ms`, sFill)}
    ${arrow(195, 77, 230, 77, "#0b6863")}
    ${arrow(412, 77, 446, 77, rep.faultContained ? "#0b6863" : "#b83a1d")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("uLocal", zh)}</b>Checkout P99: ${rep.checkoutP99Ms} ms · Fault isolated: ${rep.faultContained ? "OK" : "NO"}</div>
    <div><b>${d("uSvc", zh)}</b>Unbundled write sync: ${rep.writeSyncDecoupled ? "OK" : "NO"}</div>
  </div>`;
  return svg + cards;
}

export function observingStateDiagram(_cfg: ObservingStateConfig, rep: ObservingStateReport, zh: boolean) {
  const pFill = rep.staleUiSeconds <= 2 && rep.offlineResumeOk ? "#e3f2ec" : "#fbe2dc";
  const rFill = rep.readProvenanceLogged ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Observing derived state and read events diagram">
    ${box(20, 48, 175, 58, d("oWrite", zh), "Derived Views", "#fffdf2")}
    ${box(232, 48, 180, 58, d("oPush", zh), `Stale ${rep.staleUiSeconds}s · ${rep.offlineResumeOk ? "Offset OK" : "No Offset"}`, pFill)}
    ${box(448, 48, 172, 58, d("oRead", zh), rep.readProvenanceLogged ? "Causal Log OK" : "Unlogged Reads", rFill)}
    ${arrow(195, 77, 230, 77, "#0b6863")}
    ${arrow(412, 77, 446, 77, rep.readProvenanceLogged ? "#0b6863" : "#b83a1d")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("oPush", zh)}</b>Stale UI: ${rep.staleUiSeconds}s · Offline resume: ${rep.offlineResumeOk ? "OK" : "NO"}</div>
    <div><b>${d("oRead", zh)}</b>Read-event provenance: ${rep.readProvenanceLogged ? "OK" : "NO"}</div>
  </div>`;
  return svg + cards;
}

export function e2eConstraintsDiagram(_cfg: E2eConstraintsConfig, rep: E2eConstraintsReport, zh: boolean) {
  const fFill = rep.doubleTransfers === 0 && rep.integrityPreserved ? "#e3f2ec" : "#fbe2dc";
  const cFill = rep.multiRegionAvailable ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="End-to-end request ID and multishard dataflow diagram">
    ${box(20, 48, 175, 58, d("eReq", zh), rep.doubleTransfers === 0 ? "UNIQUE Idempotent" : `Dups: ${rep.doubleTransfers}`, fFill)}
    ${box(232, 48, 180, 58, d("eFlow", zh), rep.integrityPreserved ? "No-2PC Dataflow" : "Blocking / Unsafe", fFill)}
    ${box(448, 48, 172, 58, d("eComp", zh), rep.multiRegionAvailable ? "Multi-Region OK" : "Partition Stall", cFill)}
    ${arrow(195, 77, 230, 77, "#0b6863")}
    ${arrow(412, 77, 446, 77, rep.multiRegionAvailable ? "#0b6863" : "#b83a1d")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("eFlow", zh)}</b>Double transfers: ${rep.doubleTransfers} · Integrity: ${rep.integrityPreserved ? "OK" : "NO"}</div>
    <div><b>${d("eComp", zh)}</b>Multi-region available: ${rep.multiRegionAvailable ? "OK" : "Stalls"}</div>
  </div>`;
  return svg + cards;
}

export function trustVerifyDiagram(_cfg: TrustVerifyConfig, rep: TrustVerifyReport, zh: boolean) {
  const mFill = rep.merkleTamperEvident ? "#e3f2ec" : "#fbe2dc";
  const aFill = rep.undetectedCorruptions === 0 && rep.deterministicAuditOk ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Trust but verify self-auditing diagram">
    ${box(20, 48, 175, 58, d("vLog", zh), "Append-only Facts", "#fffdf2")}
    ${box(232, 48, 180, 58, d("vMerk", zh), rep.merkleTamperEvident ? "Tamper-Evident" : "Mutable / Blind", mFill)}
    ${box(448, 48, 172, 58, d("vAud", zh), rep.undetectedCorruptions === 0 ? "0 Missed" : `Missed: ${rep.undetectedCorruptions}`, aFill)}
    ${arrow(195, 77, 230, 77, "#0b6863")}
    ${arrow(412, 77, 446, 77, rep.undetectedCorruptions === 0 ? "#0b6863" : "#b83a1d")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("vMerk", zh)}</b>Merkle proofs: ${rep.merkleTamperEvident ? "OK" : "NO"} · E2E audit: ${rep.deterministicAuditOk ? "OK" : "NO"}</div>
    <div><b>${d("vAud", zh)}</b>Undetected corruptions: ${rep.undetectedCorruptions}</div>
  </div>`;
  return svg + cards;
}

export function philosophyAuditGrid(rep: PhilosophyAuditReport, zh: boolean) {
  const rows: [keyof typeof ch13Data.tabs, { ready: boolean; passed: boolean }, string][] = [
    [
      "integration_unify",
      rep.integration_unify,
      `${rep.integration_unify.report.logicCodebases} codebase · Drift ${rep.integration_unify.report.causalDrift}`,
    ],
    [
      "unbundling_dataflow",
      rep.unbundling_dataflow,
      `P99 ${rep.unbundling_dataflow.report.checkoutP99Ms}ms · Isolated ${rep.unbundling_dataflow.report.faultContained ? "OK" : "NO"}`,
    ],
    [
      "observing_state",
      rep.observing_state,
      `Stale ${rep.observing_state.report.staleUiSeconds}s · ReadLog ${rep.observing_state.report.readProvenanceLogged ? "OK" : "NO"}`,
    ],
    [
      "e2e_constraints",
      rep.e2e_constraints,
      `Dups ${rep.e2e_constraints.report.doubleTransfers} · Multi-Reg ${rep.e2e_constraints.report.multiRegionAvailable ? "OK" : "NO"}`,
    ],
    [
      "trust_verify",
      rep.trust_verify,
      `Missed ${rep.trust_verify.report.undetectedCorruptions} · Merkle ${rep.trust_verify.report.merkleTamperEvident ? "OK" : "NO"}`,
    ],
  ];
  return `<div class="synth-grid">${rows
    .map(([key, st, summary]) => {
      const lbl = ch13Data.tabs[key][zh ? 1 : 0];
      const cls = st.passed ? "ok" : st.ready ? "bad" : "pending";
      const badge = st.passed ? "✓" : st.ready ? "✗" : "…";
      return `<div class="synth-card ${cls}"><strong>${badge} ${esc(lbl)}</strong><span>${esc(summary)}</span></div>`;
    })
    .join("")}</div>`;
}
