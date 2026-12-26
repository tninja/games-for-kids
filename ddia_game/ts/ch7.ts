export type Ch7MissionId = "range_tenant" | "hash_rebalance" | "routing" | "secondary_idx";
export type Ch7Tab = Ch7MissionId | "synthesis";

export const ch7Missions: readonly Ch7MissionId[] = ["range_tenant", "hash_rebalance", "routing", "secondary_idx"];
export const ch7Summary = "id173";
export const ch7Sidebars = ["sidebar_sharding_sharding", "sidebar_partitioning_dwh"] as const;

// Every Chapter 7 leaf topic (12 total) in catalog.json maps to exactly one mission.
export const ch7MissionTopics: Record<Ch7MissionId, readonly string[]> = {
  range_tenant: ["sec_sharding_reasons", "sec_sharding_multitenancy", "id162", "sec_sharding_skew"],
  hash_rebalance: ["id164", "id165", "id166", "sec_sharding_consistent_hashing", "sec_sharding_operations"],
  routing: ["sec_sharding_routing"],
  secondary_idx: ["id171", "id172"],
};

export const ch7LeafTopics: readonly string[] = ch7Missions.flatMap((m) => [...ch7MissionTopics[m]]);

export const ch7MissionCheckpoints: Record<Ch7MissionId, readonly string[]> = {
  range_tenant: ["cp7_range_hotspot", "cp7_multitenant_salt"],
  hash_rebalance: ["cp7_mod_n", "cp7_auto_rebalance"],
  routing: ["cp7_routing_tiers", "cp7_zk_watch"],
  secondary_idx: ["cp7_local_scatter", "cp7_global_async"],
};

export const ch7CheckpointAnswers: Record<string, number> = {
  cp7_range_hotspot: 0,
  cp7_multitenant_salt: 1,
  cp7_mod_n: 0,
  cp7_auto_rebalance: 1,
  cp7_routing_tiers: 0,
  cp7_zk_watch: 1,
  cp7_local_scatter: 2,
  cp7_global_async: 3,
};

export function topicToCh7Tab(anchor: string): Ch7Tab | undefined {
  if (
    anchor === "sidebar_sharding_sharding" ||
    anchor === "sec_sharding_key_value" ||
    anchor === "sec_sharding_key_range"
  )
    return "range_tenant";
  if (anchor === "sec_sharding_hash" || anchor === "sidebar_partitioning_dwh") return "hash_rebalance";
  if (anchor === "sec_sharding_routing") return "routing";
  if (anchor === "sec_sharding_secondary_indexes") return "secondary_idx";
  if (anchor === ch7Summary) return "synthesis";
  for (const m of ch7Missions) {
    if (ch7MissionTopics[m].includes(anchor)) return m;
  }
  return undefined;
}

// Mission 1: Multitenancy, Key-Range Sharding & Skew/Hot Spots
export const rangeKeyModes = ["timestamp_only", "pure_random_hash", "compound_tenant_ts"] as const;
export type RangeKeyMode = (typeof rangeKeyModes)[number];
export interface RangeTenantConfig {
  keyMode: RangeKeyMode;
  saltHotKeys: boolean;
  celebritySkew: boolean;
}
export const initialRangeTenant: RangeTenantConfig = {
  keyMode: "timestamp_only",
  saltHotKeys: false,
  celebritySkew: true,
};

// Mission 2: Hash Sharding & Rebalancing Operations
export const rebalanceModes = ["hash_mod_n", "fixed_shards_or_hash_range"] as const;
export type RebalanceMode = (typeof rebalanceModes)[number];
export interface HashRebalanceConfig {
  mode: RebalanceMode;
  humanApproval: boolean;
  scaleCluster: boolean;
}
export const initialHashRebalance: HashRebalanceConfig = {
  mode: "hash_mod_n",
  humanApproval: false,
  scaleCluster: true,
};

// Mission 3: Request Routing & Cluster Metadata
export const routingModes = ["static_host_list", "broadcast_all_shards", "coord_router_or_aware"] as const;
export type RoutingMode = (typeof routingModes)[number];
export interface RoutingConfig {
  mode: RoutingMode;
  watchMetadata: boolean;
  rebalanceInFlight: boolean;
}
export const initialRouting: RoutingConfig = {
  mode: "static_host_list",
  watchMetadata: false,
  rebalanceInFlight: true,
};

// Mission 4: Local vs Global Secondary Indexes
export const secIdxModes = ["local_scatter_gather", "global_sync_2pc", "global_async_term"] as const;
export type SecIdxMode = (typeof secIdxModes)[number];
export interface SecondaryIdxConfig {
  mode: SecIdxMode;
  readHeavySecondary: boolean;
}
export const initialSecondaryIdx: SecondaryIdxConfig = {
  mode: "local_scatter_gather",
  readHeavySecondary: true,
};

export interface Ch7Deployments {
  range_tenant: RangeTenantConfig | null;
  hash_rebalance: HashRebalanceConfig | null;
  routing: RoutingConfig | null;
  secondary_idx: SecondaryIdxConfig | null;
}

export function emptyCh7Deployments(): Ch7Deployments {
  return {
    range_tenant: null,
    hash_rebalance: null,
    routing: null,
    secondary_idx: null,
  };
}

export interface RangeTenantReport {
  hottestShardPct: number;
  rangeScanOk: boolean;
  writeP99Ms: number;
  skewTamed: boolean;
}

export function simulateRangeTenant(config: RangeTenantConfig): RangeTenantReport {
  const hottestShardPct =
    config.keyMode === "timestamp_only"
      ? 96
      : config.celebritySkew && !config.saltHotKeys
        ? 64
        : 16;
  const rangeScanOk = config.keyMode !== "pure_random_hash";
  const writeP99Ms = hottestShardPct > 50 ? 290 : 24;
  const skewTamed = hottestShardPct <= 25;
  return { hottestShardPct, rangeScanOk, writeP99Ms, skewTamed };
}

export function qualifiesRangeTenant(config: RangeTenantConfig, report = simulateRangeTenant(config)) {
  return (
    config.celebritySkew &&
    report.hottestShardPct <= 25 &&
    report.rangeScanOk &&
    report.writeP99Ms < 60 &&
    report.skewTamed
  );
}

export interface HashRebalanceReport {
  keysMovedPct: number;
  cascadeRisk: boolean;
  rebalanceMinutes: number;
}

export function simulateHashRebalance(config: HashRebalanceConfig): HashRebalanceReport {
  const keysMovedPct = config.mode === "hash_mod_n" ? (config.scaleCluster ? 91 : 0) : 9;
  const cascadeRisk = !config.humanApproval;
  const rebalanceMinutes = config.mode === "hash_mod_n" ? 210 : 18;
  return { keysMovedPct, cascadeRisk, rebalanceMinutes };
}

export function qualifiesHashRebalance(config: HashRebalanceConfig, report = simulateHashRebalance(config)) {
  return (
    config.scaleCluster &&
    report.keysMovedPct <= 15 &&
    !report.cascadeRisk &&
    report.rebalanceMinutes <= 30
  );
}

export interface RoutingReport {
  misroutedPct: number;
  routingHops: number;
  lookupP99Ms: number;
  liveRebalanceSafe: boolean;
}

export function simulateRouting(config: RoutingConfig): RoutingReport {
  const misroutedPct =
    config.mode === "static_host_list" && config.rebalanceInFlight
      ? 34
      : config.mode === "coord_router_or_aware" && !config.watchMetadata && config.rebalanceInFlight
        ? 18
        : 0;
  const routingHops = config.mode === "broadcast_all_shards" ? 16 : 1;
  const lookupP99Ms = config.mode === "broadcast_all_shards" ? 175 : misroutedPct > 0 ? 140 : 18;
  const liveRebalanceSafe = misroutedPct === 0 && routingHops <= 2;
  return { misroutedPct, routingHops, lookupP99Ms, liveRebalanceSafe };
}

export function qualifiesRouting(config: RoutingConfig, report = simulateRouting(config)) {
  return (
    config.rebalanceInFlight &&
    report.misroutedPct === 0 &&
    report.routingHops <= 2 &&
    report.lookupP99Ms < 40 &&
    report.liveRebalanceSafe
  );
}

export interface SecondaryIdxReport {
  shardsHitPerRead: number;
  readP99Ms: number;
  writeP99Ms: number;
  scalesReads: boolean;
}

export function simulateSecondaryIdx(config: SecondaryIdxConfig): SecondaryIdxReport {
  const shardsHitPerRead = config.mode === "local_scatter_gather" ? 16 : 1;
  const readP99Ms =
    config.mode === "local_scatter_gather" ? (config.readHeavySecondary ? 195 : 88) : 19;
  const writeP99Ms = config.mode === "global_sync_2pc" ? 165 : config.mode === "local_scatter_gather" ? 12 : 21;
  const scalesReads = shardsHitPerRead === 1 && readP99Ms < 40;
  return { shardsHitPerRead, readP99Ms, writeP99Ms, scalesReads };
}

export function qualifiesSecondaryIdx(config: SecondaryIdxConfig, report = simulateSecondaryIdx(config)) {
  return (
    config.readHeavySecondary &&
    report.shardsHitPerRead === 1 &&
    report.readP99Ms < 40 &&
    report.writeP99Ms < 40 &&
    report.scalesReads
  );
}

export interface ShardingAuditReport {
  range_tenant: { ready: boolean; passed: boolean; report: RangeTenantReport };
  hash_rebalance: { ready: boolean; passed: boolean; report: HashRebalanceReport };
  routing: { ready: boolean; passed: boolean; report: RoutingReport };
  secondary_idx: { ready: boolean; passed: boolean; report: SecondaryIdxReport };
  passed: boolean;
}

export function runShardingAudit(deployments: Ch7Deployments): ShardingAuditReport {
  const rCfg = deployments.range_tenant ?? initialRangeTenant;
  const hCfg = deployments.hash_rebalance ?? initialHashRebalance;
  const oCfg = deployments.routing ?? initialRouting;
  const sCfg = deployments.secondary_idx ?? initialSecondaryIdx;

  const rStress: RangeTenantConfig = { ...rCfg, celebritySkew: true };
  const hStress: HashRebalanceConfig = { ...hCfg, scaleCluster: true };
  const oStress: RoutingConfig = { ...oCfg, rebalanceInFlight: true };
  const sStress: SecondaryIdxConfig = { ...sCfg, readHeavySecondary: true };

  const rRep = simulateRangeTenant(rStress);
  const hRep = simulateHashRebalance(hStress);
  const oRep = simulateRouting(oStress);
  const sRep = simulateSecondaryIdx(sStress);

  const rPass = deployments.range_tenant !== null && qualifiesRangeTenant(rStress, rRep);
  const hPass = deployments.hash_rebalance !== null && qualifiesHashRebalance(hStress, hRep);
  const oPass = deployments.routing !== null && qualifiesRouting(oStress, oRep);
  const sPass = deployments.secondary_idx !== null && qualifiesSecondaryIdx(sStress, sRep);

  return {
    range_tenant: { ready: deployments.range_tenant !== null, passed: rPass, report: rRep },
    hash_rebalance: { ready: deployments.hash_rebalance !== null, passed: hPass, report: hRep },
    routing: { ready: deployments.routing !== null, passed: oPass, report: oRep },
    secondary_idx: { ready: deployments.secondary_idx !== null, passed: sPass, report: sRep },
    passed: rPass && hPass && oPass && sPass,
  };
}

export function isValidRangeTenantConfig(v: unknown): v is RangeTenantConfig {
  const c = v as RangeTenantConfig;
  return (
    !!c &&
    rangeKeyModes.includes(c.keyMode) &&
    typeof c.saltHotKeys === "boolean" &&
    typeof c.celebritySkew === "boolean"
  );
}
export function isValidHashRebalanceConfig(v: unknown): v is HashRebalanceConfig {
  const c = v as HashRebalanceConfig;
  return (
    !!c &&
    rebalanceModes.includes(c.mode) &&
    typeof c.humanApproval === "boolean" &&
    typeof c.scaleCluster === "boolean"
  );
}
export function isValidRoutingConfig(v: unknown): v is RoutingConfig {
  const c = v as RoutingConfig;
  return (
    !!c &&
    routingModes.includes(c.mode) &&
    typeof c.watchMetadata === "boolean" &&
    typeof c.rebalanceInFlight === "boolean"
  );
}
export function isValidSecondaryIdxConfig(v: unknown): v is SecondaryIdxConfig {
  const c = v as SecondaryIdxConfig;
  return (
    !!c &&
    secIdxModes.includes(c.mode) &&
    typeof c.readHeavySecondary === "boolean"
  );
}
