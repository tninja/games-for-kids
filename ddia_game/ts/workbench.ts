import ch1Data from "../../docs/ddia_game/ch1.json";
import type {
  AnalyticsConfig,
  AnalyticsReport,
  CloudConfig,
  CloudReport,
  ComplianceConfig,
  ComplianceReport,
  DistributedConfig,
  DistributedReport,
  TradeFairReport,
} from "./ch1";

type DiagramKey = keyof typeof ch1Data.diagrams;
const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const d = (key: DiagramKey, zh: boolean) => ch1Data.diagrams[key][zh ? 1 : 0];
const tabLabel = (key: keyof typeof ch1Data.tabs, zh: boolean) => ch1Data.tabs[key][zh ? 1 : 0];

function box(x: number, y: number, w: number, h: number, title: string, sub: string, fill: string, text = "#fff") {
  return `<g transform="translate(${x},${y})">
    <rect width="${w}" height="${h}" rx="12" fill="${fill}" stroke="#123e42" stroke-width="1.6"/>
    <text x="${w / 2}" y="26" fill="${text}" font-weight="700">${esc(title)}</text>
    <text x="${w / 2}" y="47" fill="${text}" opacity="0.9" font-size="12">${esc(sub)}</text>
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

export function analyticsDiagram(cfg: AnalyticsConfig, rep: AnalyticsReport, zh: boolean) {
  const ok = rep.checkoutP99 < 80;
  const oltpColor = ok ? "#134f54" : "#ac3b20";
  const lakeColor = cfg.mode === "lake_stream" ? "#0b6863" : cfg.mode === "warehouse" ? "#466e66" : "#8c9a8d";
  const svg = `<svg viewBox="0 0 744 260" role="img" aria-label="Analytics architecture">
    ${box(14, 34, 152, 62, d("feBe", zh), d("checkoutReq", zh), "#134f54")}
    ${box(226, 34, 180, 62, d("oltpSor", zh), `P99 ${rep.checkoutP99} ms`, oltpColor)}
    ${cfg.cache ? box(226, 150, 180, 56, d("readCache", zh), d("hotReads", zh), "#2c7a74") : ""}
    ${
      cfg.mode === "oltp"
        ? box(510, 34, 214, 62, d("biOnOltp", zh), d("scanContention", zh), "#ac3b20")
        : box(
            486,
            24,
            240,
            66,
            d(cfg.mode === "lake_stream" ? "lakeDwh" : "dwhEtl", zh),
            `${d("lag", zh)} ${rep.reportLagMin} min · ${d(rep.mlReady ? "mlReady" : "noRawLake", zh)}`,
            lakeColor,
          )
    }
    ${box(486, 150, 240, 56, d("biMl", zh), d(cfg.mode === "lake_stream" ? "revEtlLive" : "batchReports", zh), cfg.mlNeed && !rep.mlReady ? "#ac3b20" : "#1f5f63")}
    ${arrow(166, 65, 226, 65, "#134f54", "OLTP")}
    ${cfg.cache ? arrow(120, 96, 226, 178, "#2c7a74", "Cache") : ""}
    ${
      cfg.mode === "oltp"
        ? arrow(510, 65, 406, 65, "#ac3b20", d("fullScan", zh))
        : arrow(406, 57, 486, 57, "#0b6863", cfg.mode === "lake_stream" ? "Stream/ETL" : "Hourly ETL")
    }
    ${cfg.mode !== "oltp" ? arrow(606, 90, 606, 150, "#0b6863", d("derivedLabel", zh)) : ""}
    ${cfg.mode === "lake_stream" ? arrow(486, 182, 406, 86, "#d48a29", "Reverse ETL") : ""}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${esc(d("sorTitle", zh))}</b><span>P99 ${rep.checkoutP99} ms${cfg.cache ? " + Cache" : ""}</span></div>
    <div><b>${esc(d("analyticsPath", zh))}</b><span>${esc(d(cfg.mode === "oltp" ? "directOltp" : cfg.mode === "warehouse" ? "wh60m" : "lake1m", zh))}</span></div>
  </div>`;
  return svg + compact;
}

export function cloudDiagram(cfg: CloudConfig, rep: CloudReport, zh: boolean) {
  const computeFill = rep.spikeP99 < 100 ? "#134f54" : "#ac3b20";
  const storageFill = cfg.hosting === "cloud_native" ? "#0b6863" : cfg.hosting === "iaas_vm" ? "#8c5d2a" : "#3a5a5c";
  const guardFill = cfg.finops ? "#0b6863" : rep.quotaBreaches > 0 ? "#ac3b20" : "#6c7b78";
  const svg = `<svg viewBox="0 0 744 240" role="img" aria-label="Cloud architecture">
    ${box(14, 72, 166, 66, d(cfg.workload === "spiky" ? "spike10x" : "steadyLoad", zh), d(cfg.outage ? "glitchOn" : "normalNet", zh), cfg.outage ? "#ac3b20" : "#134f54")}
    ${box(238, 28, 214, 66, d("computeTier", zh), `${d("peakP99", zh)} ${rep.spikeP99} ms`, computeFill)}
    ${box(
      238,
      138,
      214,
      66,
      d(cfg.hosting === "self_hosted" ? "localRaid" : cfg.hosting === "iaas_vm" ? "ebsBlock" : "objStore", zh),
      d(cfg.hosting === "cloud_native" ? "disagg" : cfg.hosting === "iaas_vm" ? "netBlockIo" : "fixedCap", zh),
      storageFill,
    )}
    ${box(510, 72, 216, 66, d("opsFinops", zh), `$${rep.monthlyCostK}k/mo · ${rep.opsHours}h/wk`, guardFill)}
    ${arrow(180, 92, 238, 62, "#134f54")}
    ${arrow(345, 94, 345, 138, storageFill, cfg.hosting === "cloud_native" ? d("disaggEdge", zh) : "Disk I/O")}
    ${arrow(452, 65, 510, 96, guardFill, rep.quotaBreaches ? `${rep.quotaBreaches} ${d("quotaHits", zh)}` : "OK")}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${esc(d("tierLabel", zh))}</b><span>${cfg.hosting} · $${rep.monthlyCostK}k/mo</span></div>
    <div><b>${esc(d("opsQuotas", zh))}</b><span>${rep.opsHours} h/wk · ${rep.quotaBreaches} ${esc(d("breaches", zh))}</span></div>
  </div>`;
  return svg + compact;
}

export function distributedDiagram(cfg: DistributedConfig, rep: DistributedReport, zh: boolean) {
  const teamLabel = d(cfg.teams === 5 ? "guilds5" : "crew1", zh);
  const topFill = rep.requestP99 < 100 && rep.couplingRisk === "low" ? "#134f54" : "#ac3b20";
  const obsFill = cfg.topology === "single_node" || cfg.tracing ? "#0b6863" : "#ac3b20";
  const topoKey: DiagramKey =
    cfg.topology === "single_node"
      ? "singleProc"
      : cfg.topology === "shared_db_micro"
        ? "microShared"
        : cfg.topology === "isolated_micro"
          ? "microIso"
          : "serverlessFaas";
  const svg = `<svg viewBox="0 0 744 240" role="img" aria-label="Distributed topology">
    ${box(14, 72, 168, 66, teamLabel, `${rep.teamDelivery} ${d("deploysWk", zh)}`, rep.teamDelivery >= (cfg.teams === 5 ? 20 : 12) ? "#0b6863" : "#ac3b20")}
    ${box(238, 28, 224, 66, d(topoKey, zh), `P99 ${rep.requestP99} ms${cfg.netFault ? d("timeoutTag", zh) : ""}`, topFill)}
    ${box(238, 138, 224, 66, d("obsTracing", zh), `MTTR ${rep.mttrMin} min`, obsFill)}
    ${box(516, 72, 212, 66, d("cloudVsHpc", zh), d("faultIsoHa", zh), "#234f54")}
    ${arrow(182, 92, 238, 62, "#134f54")}
    ${arrow(350, 94, 350, 138, obsFill, cfg.tracing ? "OpenTelemetry" : d("blindObs", zh))}
    ${arrow(462, 65, 516, 98, "#234f54")}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${esc(teamLabel)}</b><span>${rep.teamDelivery}/wk · P99 ${rep.requestP99} ms</span></div>
    <div><b>${esc(d("mttr", zh))}</b><span>${rep.mttrMin} min · ${cfg.tracing ? "Tracing ON" : "Tracing OFF"}</span></div>
  </div>`;
  return svg + compact;
}

export function complianceDiagram(
  cfg: ComplianceConfig,
  rep: ComplianceReport,
  storeNames: Record<string, string[]>,
  zh: boolean,
) {
  const cards = rep.stores
    .map((s) => {
      const label = storeNames[s.id]?.[zh ? 1 : 0] ?? s.id;
      const badge = d(s.cleared ? "erased" : "retained", zh);
      const role = d(s.derived ? "derivedCopy" : "sorRole", zh);
      return `<div class="lineage-node ${s.cleared ? "ok" : "bad"}">
        <small>${esc(role)}</small>
        <strong>${esc(label)}</strong>
        <span>${esc(badge)}</span>
      </div>`;
    })
    .join("");
  return `<div class="lineage-grid" role="region" aria-label="Inherited data lineage">${cards}</div>
    <p class="fine">${esc(d("inheritedAudited", zh))}: ${rep.stores.length} · ${esc(d(cfg.collection === "minimal" ? "minOn" : "specOn", zh))} · TTL ${cfg.retentionDays}d</p>`;
}

export function synthesisSummaryGrid(rep: TradeFairReport, zh: boolean) {
  const rows = [
    [
      tabLabel("analytics", zh),
      rep.analytics.ready,
      rep.analytics.passed,
      `P99 ${rep.analytics.report.checkoutP99} ms · ${rep.analytics.report.reportLagMin} min`,
      "analytics",
    ],
    [
      tabLabel("cloud", zh),
      rep.cloud.ready,
      rep.cloud.passed,
      `$${rep.cloud.report.monthlyCostK}k/mo · P99 ${rep.cloud.report.spikeP99} ms`,
      "cloud",
    ],
    [
      tabLabel("distributed", zh),
      rep.distributed.ready,
      rep.distributed.passed,
      `P99 ${rep.distributed.report.requestP99} ms · ${rep.distributed.report.teamDelivery}/wk`,
      "distributed",
    ],
    [
      tabLabel("compliance", zh),
      rep.compliance.ready,
      rep.compliance.passed,
      `${rep.compliance.report.erasureCoverage}% · Risk ${rep.compliance.report.breachExposure}`,
      "compliance",
    ],
  ] as const;
  return `<div class="lineage-grid">${rows
    .map(
      ([name, ready, passed, summary, id]) => `<div class="lineage-node ${passed ? "ok" : "bad"}">
      <small>${esc(d(ready ? (passed ? "drillPass" : "drillFail") : "notDeployed", zh))}</small>
      <strong>${esc(name)}</strong>
      <span>${esc(summary)}</span>
      ${!passed ? `<button class="reference" data-action="ch1tab-${id}">${esc(d("tuneArrow", zh))}</button>` : ""}
    </div>`,
    )
    .join("")}</div>`;
}
