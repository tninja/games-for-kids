import ch7Data from "../../docs/ddia_game/ch7.json";
import type {
  HashRebalanceConfig,
  HashRebalanceReport,
  RangeTenantConfig,
  RangeTenantReport,
  RoutingConfig,
  RoutingReport,
  SecondaryIdxConfig,
  SecondaryIdxReport,
  ShardingAuditReport,
} from "./ch7";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const d = (k: keyof typeof ch7Data.diagrams, zh: boolean) => esc(ch7Data.diagrams[k][zh ? 1 : 0]);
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

export function rangeTenantDiagram(cfg: RangeTenantConfig, rep: RangeTenantReport, zh: boolean) {
  const hotFill = rep.skewTamed ? "#0b6863" : "#ac3b20";
  const svg = `<svg viewBox="0 0 744 200" role="img" aria-label="Range Sharding">
    ${box(24, 60, 200, 74, d("writers", zh), cfg.saltHotKeys ? "Salted hot keys" : "Unsalted", "#134f54")}
    ${arrow(224, 97, 300, 97, hotFill, `P99 ${rep.writeP99Ms} ms`)}
    ${box(300, 60, 205, 74, d("shards", zh), rep.rangeScanOk ? "Range scan OK" : "No range scan", rep.rangeScanOk ? "#0b6863" : "#d48a29")}
    ${box(530, 60, 190, 74, d("hotShard", zh), `${rep.hottestShardPct}% load`, hotFill)}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("hotShard", zh)}</b><span>${rep.hottestShardPct}% · P99 ${rep.writeP99Ms} ms</span></div>
    <div><b>${d("shards", zh)}</b><span>${rep.rangeScanOk ? "Range OK" : "No range"}</span></div>
  </div>`;
  return svg + compact;
}

export function hashRebalanceDiagram(cfg: HashRebalanceConfig, rep: HashRebalanceReport, zh: boolean) {
  const moveFill = rep.keysMovedPct <= 15 && !rep.cascadeRisk ? "#0b6863" : "#ac3b20";
  const svg = `<svg viewBox="0 0 744 200" role="img" aria-label="Hash Rebalancing">
    ${box(36, 60, 210, 74, d("oldCluster", zh), cfg.mode === "hash_mod_n" ? "hash mod N" : "Fixed / Range", "#134f54")}
    ${arrow(246, 97, 430, 97, moveFill, `moves ${rep.keysMovedPct}% (${rep.rebalanceMinutes}m)`)}
    ${box(430, 60, 270, 74, d("newCluster", zh), rep.cascadeRisk ? "Auto cascade risk!" : "Human-approved OK", moveFill)}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("newCluster", zh)}</b><span>Moved ${rep.keysMovedPct}% · ${rep.rebalanceMinutes} min</span></div>
  </div>`;
  return svg + compact;
}

export function routingDiagram(cfg: RoutingConfig, rep: RoutingReport, zh: boolean) {
  const zkFill = cfg.watchMetadata ? "#0b6863" : "#d48a29";
  const rFill = rep.liveRebalanceSafe ? "#0b6863" : "#ac3b20";
  const svg = `<svg viewBox="0 0 744 200" role="img" aria-label="Request Routing">
    ${box(24, 60, 195, 74, d("zk", zh), cfg.watchMetadata ? "Live watches" : "No watches", zkFill)}
    ${arrow(219, 97, 286, 97, zkFill, "map")}
    ${box(286, 60, 200, 74, d("router", zh), `${rep.routingHops} shard(s) · ${rep.lookupP99Ms}ms`, rFill)}
    ${arrow(486, 97, 545, 97, rFill, `err ${rep.misroutedPct}%`)}
    ${box(545, 60, 175, 74, d("shards", zh), rep.liveRebalanceSafe ? "Zero misroute" : "Misrouted!", rFill)}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("router", zh)}</b><span>${rep.routingHops} shard(s) · ${rep.lookupP99Ms} ms</span></div>
    <div><b>${d("shards", zh)}</b><span>Misrouted ${rep.misroutedPct}%</span></div>
  </div>`;
  return svg + compact;
}

export function secondaryIdxDiagram(cfg: SecondaryIdxConfig, rep: SecondaryIdxReport, zh: boolean) {
  const ok = rep.scalesReads && rep.writeP99Ms < 40;
  const fill = ok ? "#0b6863" : "#ac3b20";
  const svg = `<svg viewBox="0 0 744 200" role="img" aria-label="Secondary Indexes">
    ${box(36, 60, 230, 74, d("secQuery", zh), `Hits ${rep.shardsHitPerRead} shard(s)`, fill)}
    ${arrow(266, 97, 420, 97, fill, `Read ${rep.readP99Ms}ms`)}
    ${box(420, 60, 280, 74, d("idxShards", zh), `Write ${rep.writeP99Ms}ms · ${cfg.mode === "global_async_term" ? "Global Async" : cfg.mode === "local_scatter_gather" ? "Local Scatter" : "Global 2PC"}`, fill)}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("secQuery", zh)}</b><span>${rep.shardsHitPerRead} shard(s) · Read ${rep.readP99Ms} ms</span></div>
    <div><b>${d("idxShards", zh)}</b><span>Write ${rep.writeP99Ms} ms</span></div>
  </div>`;
  return svg + compact;
}

export function shardingAuditGrid(rep: ShardingAuditReport, zh: boolean) {
  const card = (key: keyof typeof ch7Data.tabs, ok: boolean, ready: boolean, detail: string) =>
    `<div class="lineage-node ${ok ? "ok" : "bad"}">
      <small>${ready ? (ok ? "PASS" : "FAIL") : "PENDING"}</small>
      <strong>${esc(ch7Data.tabs[key][zh ? 1 : 0])}</strong>
      <span>${esc(detail)}</span>
    </div>`;
  return `<div class="lineage-grid">
    ${card("range_tenant", rep.range_tenant.passed, rep.range_tenant.ready, `Hot ${rep.range_tenant.report.hottestShardPct}% · ${rep.range_tenant.report.writeP99Ms}ms`)}
    ${card("hash_rebalance", rep.hash_rebalance.passed, rep.hash_rebalance.ready, `Moved ${rep.hash_rebalance.report.keysMovedPct}% · ${rep.hash_rebalance.report.rebalanceMinutes}m`)}
    ${card("routing", rep.routing.passed, rep.routing.ready, `Err ${rep.routing.report.misroutedPct}% · ${rep.routing.report.lookupP99Ms}ms`)}
    ${card("secondary_idx", rep.secondary_idx.passed, rep.secondary_idx.ready, `R ${rep.secondary_idx.report.readP99Ms}ms · W ${rep.secondary_idx.report.writeP99Ms}ms`)}
  </div>`;
}
