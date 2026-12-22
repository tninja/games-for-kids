import ch14Data from "../../docs/ddia_game/ch14.json";
import type {
  EthicsAuditReport,
  PredictiveEthicsConfig,
  PredictiveEthicsReport,
  PrivacySurveillanceConfig,
  PrivacySurveillanceReport,
  ToxicAssetsConfig,
  ToxicAssetsReport,
} from "./ch14";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const d = (key: keyof typeof ch14Data.diagrams, zh: boolean) => esc(ch14Data.diagrams[key][zh ? 1 : 0]);
const box = (x: number, y: number, w: number, h: number, title: string, sub: string, fill: string, stroke = "#123e42") =>
  `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
   <text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" font-weight="700" font-size="13" fill="#123e42">${esc(title)}</text>
   <text x="${x + w / 2}" y="${y + 40}" text-anchor="middle" font-size="11.5" fill="#465f62">${esc(sub)}</text></g>`;
const arrow = (x1: number, y1: number, x2: number, y2: number, color = "#0b6863", dash = false) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2.4" ${dash ? 'stroke-dasharray="5 4"' : ""}/>
   <circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`;

export function predictiveEthicsDiagram(_cfg: PredictiveEthicsConfig, rep: PredictiveEthicsReport, zh: boolean) {
  const mFill = rep.unfairDenialsPct === 0 ? "#e3f2ec" : "#fbe2dc";
  const lFill = rep.humanRecourseOk && rep.feedbackLoopGuarded ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Algorithmic bias and feedback loop diagram">
    ${box(20, 48, 175, 58, d("pData", zh), "Skewed Past", "#fffdf2")}
    ${box(232, 48, 180, 58, d("pMod", zh), rep.unfairDenialsPct === 0 ? "Audited · 0% Bias" : `Bias ${rep.unfairDenialsPct}%`, mFill)}
    ${box(448, 48, 172, 58, d("pLoop", zh), rep.humanRecourseOk ? "Appeal + Guard OK" : "Algorithmic Prison", lFill)}
    ${arrow(195, 77, 230, 77, "#0b6863")}
    ${arrow(412, 77, 446, 77, rep.humanRecourseOk ? "#0b6863" : "#b83a1d")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("pMod", zh)}</b>Unfair proxy denials: ${rep.unfairDenialsPct}%</div>
    <div><b>${d("pLoop", zh)}</b>Human appeal & feedback guard: ${rep.humanRecourseOk ? "OK" : "Missing"}</div>
  </div>`;
  return svg + cards;
}

export function privacySurveillanceDiagram(_cfg: PrivacySurveillanceConfig, rep: PrivacySurveillanceReport, zh: boolean) {
  const gFill = rep.privacyDecisionRight ? "#e3f2ec" : "#fbe2dc";
  const uFill = rep.coercedOptInPct === 0 && rep.meaningfulConsentOk ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Privacy decision right and consent diagram">
    ${box(20, 48, 175, 58, d("sUser", zh), rep.privacyDecisionRight ? "Owns Decision Right" : "Surveilled", gFill)}
    ${box(232, 48, 180, 58, d("sGate", zh), rep.coercedOptInPct === 0 ? "0% Coerced" : `Coerced ${rep.coercedOptInPct}%`, uFill)}
    ${box(448, 48, 172, 58, d("sUse", zh), rep.meaningfulConsentOk ? "Revocable Opt-in" : "Dark Pattern", uFill)}
    ${arrow(195, 77, 230, 77, "#0b6863")}
    ${arrow(412, 77, 446, 77, rep.meaningfulConsentOk ? "#0b6863" : "#b83a1d")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("sGate", zh)}</b>Coerced opt-in: ${rep.coercedOptInPct}% · Decision right: ${rep.privacyDecisionRight ? "OK" : "NO"}</div>
    <div><b>${d("sUse", zh)}</b>Penalty-free revocable consent: ${rep.meaningfulConsentOk ? "OK" : "NO"}</div>
  </div>`;
  return svg + cards;
}

export function toxicAssetsDiagram(_cfg: ToxicAssetsConfig, rep: ToxicAssetsReport, zh: boolean) {
  const vFill = rep.dataMinimizedOk ? "#e3f2ec" : "#fbe2dc";
  const pFill = rep.exposedPersonalRecordsK === 0 && rep.ongoingEthicsCulture ? "#e3f2ec" : "#fbe2dc";
  const svg = `<svg viewBox="0 0 640 160" role="img" aria-label="Toxic assets and data minimization diagram">
    ${box(20, 48, 175, 58, d("tCol", zh), rep.dataMinimizedOk ? "Purpose-Bound" : "Hoard Everything", vFill)}
    ${box(232, 48, 180, 58, d("tVault", zh), rep.exposedPersonalRecordsK === 0 ? "0 Exposed" : `Exposed ${rep.exposedPersonalRecordsK}k`, pFill)}
    ${box(448, 48, 172, 58, d("tPurge", zh), rep.ongoingEthicsCulture ? "TTL Purge + Dignity" : "Toxic Liability", pFill)}
    ${arrow(195, 77, 230, 77, "#0b6863")}
    ${arrow(412, 77, 446, 77, rep.exposedPersonalRecordsK === 0 ? "#0b6863" : "#b83a1d")}
  </svg>`;
  const cards = `<div class="compact-cards">
    <div><b>${d("tVault", zh)}</b>Exposed records: ${rep.exposedPersonalRecordsK}k · Minimized: ${rep.dataMinimizedOk ? "OK" : "NO"}</div>
    <div><b>${d("tPurge", zh)}</b>TTL purge & ethics culture: ${rep.ongoingEthicsCulture ? "OK" : "NO"}</div>
  </div>`;
  return svg + cards;
}

export function ethicsAuditGrid(rep: EthicsAuditReport, zh: boolean) {
  const rows: [keyof typeof ch14Data.tabs, { ready: boolean; passed: boolean }, string][] = [
    [
      "predictive_ethics",
      rep.predictive_ethics,
      `Bias ${rep.predictive_ethics.report.unfairDenialsPct}% · Appeal ${rep.predictive_ethics.report.humanRecourseOk ? "OK" : "NO"}`,
    ],
    [
      "privacy_surveillance",
      rep.privacy_surveillance,
      `Coerced ${rep.privacy_surveillance.report.coercedOptInPct}% · Consent ${rep.privacy_surveillance.report.meaningfulConsentOk ? "OK" : "NO"}`,
    ],
    [
      "toxic_assets_stewardship",
      rep.toxic_assets_stewardship,
      `Exposed ${rep.toxic_assets_stewardship.report.exposedPersonalRecordsK}k · Min ${rep.toxic_assets_stewardship.report.dataMinimizedOk ? "OK" : "NO"}`,
    ],
  ];
  return `<div class="synth-grid">${rows
    .map(([key, st, summary]) => {
      const lbl = ch14Data.tabs[key][zh ? 1 : 0];
      const cls = st.passed ? "ok" : st.ready ? "bad" : "pending";
      const badge = st.passed ? "✓" : st.ready ? "✗" : "…";
      return `<div class="synth-card ${cls}"><strong>${badge} ${esc(lbl)}</strong><span>${esc(summary)}</span></div>`;
    })
    .join("")}</div>`;
}
