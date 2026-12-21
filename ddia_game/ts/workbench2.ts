import ch2Data from "../../docs/ddia_game/ch2.json";
import ch1Data from "../../docs/ddia_game/ch1.json";
import type {
  MaintainabilityConfig,
  MaintainabilityReport,
  MarketDayReport,
  PerformanceConfig,
  PerformanceReport,
  ReliabilityConfig,
  ReliabilityReport,
  ScalabilityConfig,
  ScalabilityReport,
  TimelinesConfig,
  TimelinesReport,
} from "./ch2";

type D2Key = keyof typeof ch2Data.diagrams;
const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const d2 = (key: D2Key, zh: boolean) => ch2Data.diagrams[key][zh ? 1 : 0];
const d1 = (key: keyof typeof ch1Data.diagrams, zh: boolean) => ch1Data.diagrams[key][zh ? 1 : 0];
const tab2 = (key: keyof typeof ch2Data.tabs, zh: boolean) => ch2Data.tabs[key][zh ? 1 : 0];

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

export function timelinesDiagram(cfg: TimelinesConfig, rep: TimelinesReport, zh: boolean) {
  const modeKey: D2Key =
    cfg.mode === "pull_join" ? "pullSql" : cfg.mode === "fanout_write" ? "pureFanout" : "hybridFanout";
  const midFill = rep.readP99 < 80 && rep.writeFanoutK <= 2000 ? "#0b6863" : "#ac3b20";
  const feedFill = rep.celebDelaySec <= 5 ? "#134f54" : "#ac3b20";
  const svg = `<svg viewBox="0 0 744 210" role="img" aria-label="Home timelines architecture">
    ${box(14, 72, 180, 66, d2("postsStream", zh), d2(cfg.celebSpike ? "celebBurst" : "normalStream", zh), cfg.celebSpike ? "#8c4a20" : "#134f54")}
    ${box(252, 72, 232, 66, d2(modeKey, zh), `${rep.writeFanoutK}k writes/s · ${rep.dbLookupsM}M lookups/s`, midFill)}
    ${box(542, 72, 188, 66, d2("homeFeed", zh), `P99 ${rep.readP99} ms · ${rep.celebDelaySec}s`, feedFill)}
    ${arrow(194, 105, 252, 105, midFill, "Fan-out")}
    ${arrow(484, 105, 542, 105, feedFill, d2(cfg.pushOnline ? "pushMode" : "pollMode", zh))}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${esc(d2(modeKey, zh))}</b><span>P99 ${rep.readP99} ms · ${rep.writeFanoutK}k/s</span></div>
    <div><b>${esc(d2("homeFeed", zh))}</b><span>${esc(d2(cfg.pushOnline ? "pushMode" : "pollMode", zh))} · ${rep.celebDelaySec}s</span></div>
  </div>`;
  return svg + compact;
}

export function performanceDiagram(cfg: PerformanceConfig, rep: PerformanceReport, zh: boolean) {
  const qKey: D2Key =
    cfg.guard === "blind_retry" ? "retryStorm" : cfg.guard === "backoff_shed" ? "protectedQ" : "hedgedQ";
  const qFill = rep.recovered && rep.p99Ms < 200 ? "#0b6863" : rep.recovered ? "#8c5d2a" : "#ac3b20";
  const sloFill = rep.sloMet ? "#0b6863" : "#ac3b20";
  const svg = `<svg viewBox="0 0 744 210" role="img" aria-label="Performance and tail latency">
    ${box(14, 72, 180, 66, d2("pageReq", zh), d2(cfg.backendCalls === 5 ? "parallel5" : "single1", zh), "#134f54")}
    ${box(252, 72, 224, 66, d2("queueGate", zh), d2(qKey, zh), qFill)}
    ${box(534, 72, 196, 66, d2(cfg.clientMeasure ? "clientSlo" : "serverBlind", zh), `P50 ${rep.p50Ms}ms · P99 ${rep.p99Ms}ms`, sloFill)}
    ${arrow(194, 105, 252, 105, qFill, cfg.backendCalls === 5 ? "×5" : "×1")}
    ${arrow(476, 105, 534, 105, sloFill, `Mean ${rep.meanMs}ms`)}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${esc(d2("queueGate", zh))}</b><span>${esc(d2(qKey, zh))}</span></div>
    <div><b>${esc(d2(cfg.clientMeasure ? "clientSlo" : "serverBlind", zh))}</b><span>P50 ${rep.p50Ms}ms · P99 ${rep.p99Ms}ms</span></div>
  </div>`;
  return svg + compact;
}

export function reliabilityDiagram(cfg: ReliabilityConfig, rep: ReliabilityReport, zh: boolean) {
  const rFill = rep.spofCount === 0 ? "#0b6863" : "#ac3b20";
  const dFill = cfg.chaosDrills && cfg.gradualRollback ? "#0b6863" : "#8c5d2a";
  const svg = `<svg viewBox="0 0 744 210" role="img" aria-label="Reliability and fault tolerance">
    ${box(14, 72, 184, 66, d2("faultsIn", zh), d2(cfg.azOutage ? "azOut" : "diskBugs", zh), "#ac3b20")}
    ${box(256, 72, 220, 66, d2("redundancyBox", zh), d2(rep.spofCount === 0 ? "noSpof" : "spofWarn", zh), rFill)}
    ${box(534, 72, 196, 66, d2("drillsOps", zh), `${rep.availabilityPct}% · ${rep.rollbackMin}m`, dFill)}
    ${arrow(198, 105, 256, 105, rFill, `SPOF ${rep.spofCount}`)}
    ${arrow(476, 105, 534, 105, dFill, `${rep.incidentsSurvived}%`)}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${esc(d2("redundancyBox", zh))}</b><span>${esc(d2(rep.spofCount === 0 ? "noSpof" : "spofWarn", zh))}</span></div>
    <div><b>${esc(d2("drillsOps", zh))}</b><span>${rep.availabilityPct}% · ${rep.rollbackMin} min</span></div>
  </div>`;
  return svg + compact;
}

export function scalabilityDiagram(cfg: ScalabilityConfig, rep: ScalabilityReport, zh: boolean) {
  const aKey: D2Key =
    cfg.arch === "shared_memory" ? "sharedMem" : cfg.arch === "shared_disk" ? "sharedDisk" : "sharedNothing";
  const aFill = rep.p99Ms < 100 && rep.linearEfficiencyPct >= 88 ? "#0b6863" : "#ac3b20";
  const svg = `<svg viewBox="0 0 744 210" role="img" aria-label="Scalability architecture">
    ${box(14, 72, 176, 66, d2("loadIn", zh), `${cfg.loadX}× (${cfg.loadX * 10}k req/s)`, "#134f54")}
    ${box(252, 72, 226, 66, d2(aKey, zh), `P99 ${rep.p99Ms} ms · ${rep.throughputK}k/s`, aFill)}
    ${box(540, 72, 190, 66, d2("efficiency", zh), `${rep.linearEfficiencyPct}% · Cost ${rep.costPerUnit}`, aFill)}
    ${arrow(190, 105, 252, 105, aFill, `${cfg.loadX}×`)}
    ${arrow(478, 105, 540, 105, aFill)}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${esc(d2(aKey, zh))}</b><span>${cfg.loadX}× · P99 ${rep.p99Ms} ms</span></div>
    <div><b>${esc(d2("efficiency", zh))}</b><span>${rep.linearEfficiencyPct}% · Cost ${rep.costPerUnit}</span></div>
  </div>`;
  return svg + compact;
}

export function maintainabilityDiagram(cfg: MaintainabilityConfig, rep: MaintainabilityReport, zh: boolean) {
  const pillars = [
    [d2("operability", zh), rep.incidentDiagnoseMin <= 15, `${rep.incidentDiagnoseMin} min`],
    [d2("simplicity", zh), rep.onboardingDays <= 10, `${rep.onboardingDays} d`],
    [d2("evolvability", zh), rep.changeLeadHrs <= 10 && rep.rollbackSafe, `${rep.changeLeadHrs} h · ${cfg.reversibleDeploy ? "Rollback OK" : "Irreversible"}`],
  ] as const;
  return `<div class="lineage-grid" role="region" aria-label="Maintainability pillars">${pillars
    .map(
      ([name, ok, val]) => `<div class="lineage-node ${ok ? "ok" : "bad"}">
        <small>${esc(d2(ok ? "okBadge" : "badBadge", zh))}</small>
        <strong>${esc(name)}</strong>
        <span>${esc(val)}</span>
      </div>`,
    )
    .join("")}</div>`;
}

export function marketDaySummaryGrid(rep: MarketDayReport, zh: boolean) {
  const rows = [
    [tab2("timelines", zh), rep.timelines.ready, rep.timelines.passed, `P99 ${rep.timelines.report.readP99}ms · ${rep.timelines.report.celebDelaySec}s`, "timelines"],
    [tab2("performance", zh), rep.performance.ready, rep.performance.passed, `P99 ${rep.performance.report.p99Ms}ms`, "performance"],
    [tab2("reliability", zh), rep.reliability.ready, rep.reliability.passed, `${rep.reliability.report.availabilityPct}% · SPOF ${rep.reliability.report.spofCount}`, "reliability"],
    [tab2("scalability", zh), rep.scalability.ready, rep.scalability.passed, `${rep.scalability.report.linearEfficiencyPct}% · P99 ${rep.scalability.report.p99Ms}ms`, "scalability"],
    [tab2("maintainability", zh), rep.maintainability.ready, rep.maintainability.passed, `${rep.maintainability.report.onboardingDays}d · ${rep.maintainability.report.changeLeadHrs}h`, "maintainability"],
  ] as const;
  return `<div class="lineage-grid">${rows
    .map(
      ([name, ready, passed, summary, id]) => `<div class="lineage-node ${passed ? "ok" : "bad"}">
        <small>${esc(d1(ready ? (passed ? "drillPass" : "drillFail") : "notDeployed", zh))}</small>
        <strong>${esc(name)}</strong>
        <span>${esc(summary)}</span>
        ${!passed ? `<button class="reference" data-action="ch2tab-${id}">${esc(d1("tuneArrow", zh))}</button>` : ""}
      </div>`,
    )
    .join("")}</div>`;
}
