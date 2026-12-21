export type MissionId = "analytics" | "cloud" | "distributed" | "compliance";
export type WorkbenchTab = MissionId | "synthesis";

export const missions: readonly MissionId[] = ["analytics", "cloud", "distributed", "compliance"];
export const ch1Sidebar = "sidebar_backend";
export const ch1Summary = "id592";

// Every Chapter 1 leaf topic in catalog.json maps to exactly one mission.
export const missionTopics: Record<MissionId, readonly string[]> = {
  analytics: ["sec_introduction_oltp", "id5", "id6", "sec_introduction_derived"],
  cloud: [
    "sec_introduction_cloud_tradeoffs",
    "id11",
    "sec_introduction_storage_compute",
    "sec_introduction_operations",
  ],
  distributed: ["sec_introduction_dist_sys_problems", "sec_introduction_microservices", "id17"],
  compliance: ["sec_introduction_compliance"],
};

export const ch1LeafTopics: readonly string[] = missions.flatMap((m) => [...missionTopics[m]]);

export const missionCheckpoints: Record<MissionId, readonly string[]> = {
  analytics: ["cp_backend", "cp_derived"],
  cloud: ["cp_cloud_when", "cp_storage_compute"],
  distributed: ["cp_single_fast", "cp_hpc_cloud"],
  compliance: ["cp_erasure_hard", "cp_minimization"],
};

export const prefaceCheckpoints = ["cp_pref_search", "cp_pref_tradeoff"] as const;
export const ch6Checkpoints = ["cp_ch6_async", "cp_ch6_scope", "cp_ch6_storm"] as const;

export const checkpointAnswers: Record<string, number> = {
  cp_pref_search: 1,
  cp_pref_tradeoff: 0,
  cp_backend: 1,
  cp_derived: 0,
  cp_cloud_when: 0,
  cp_storage_compute: 1,
  cp_single_fast: 1,
  cp_hpc_cloud: 0,
  cp_erasure_hard: 1,
  cp_minimization: 0,
  cp_ch6_async: 0,
  cp_ch6_scope: 0,
  cp_ch6_storm: 1,
};

// Recommended engineering choice (1 or 2) for each field-note island decision card.
export const decisionAnswers: Record<number, number> = {
  1: 2,
  2: 2,
  3: 1,
  4: 2,
  5: 1,
  7: 2,
  8: 1,
  9: 2,
  10: 1,
  11: 1,
  12: 2,
  13: 1,
  14: 2,
};

export function topicToWorkbench(anchor: string): WorkbenchTab | undefined {
  if (anchor === ch1Sidebar || anchor === "sec_introduction_analytics" || anchor === "sec_introduction_dwh")
    return "analytics";
  if (anchor === "sec_introduction_cloud" || anchor === "sec_introduction_cloud_native") return "cloud";
  if (anchor === "sec_introduction_distributed") return "distributed";
  if (anchor === ch1Summary) return "synthesis";
  for (const id of missions) {
    if (missionTopics[id].includes(anchor)) return id;
  }
  return undefined;
}

export const analyticsModes = ["oltp", "warehouse", "lake_stream"] as const;
export type AnalyticsMode = (typeof analyticsModes)[number];
export interface AnalyticsConfig {
  mode: AnalyticsMode;
  cache: boolean;
  mlNeed: boolean;
}
export const initialAnalytics: AnalyticsConfig = { mode: "oltp", cache: false, mlNeed: true };

export const hostingModes = ["self_hosted", "iaas_vm", "cloud_native"] as const;
export type HostingMode = (typeof hostingModes)[number];
export const workloadProfiles = ["spiky", "steady"] as const;
export type WorkloadProfile = (typeof workloadProfiles)[number];
export interface CloudConfig {
  hosting: HostingMode;
  workload: WorkloadProfile;
  finops: boolean;
  outage: boolean;
}
export const initialCloud: CloudConfig = { hosting: "self_hosted", workload: "spiky", finops: false, outage: false };

export const topologyModes = ["single_node", "shared_db_micro", "isolated_micro", "serverless"] as const;
export type TopologyMode = (typeof topologyModes)[number];
export const teamSizes = [1, 5] as const;
export type TeamSize = (typeof teamSizes)[number];
export interface DistributedConfig {
  topology: TopologyMode;
  teams: TeamSize;
  tracing: boolean;
  netFault: boolean;
}
export const initialDistributed: DistributedConfig = {
  topology: "single_node",
  teams: 5,
  tracing: false,
  netFault: false,
};

export const collectionModes = ["speculative", "minimal"] as const;
export type CollectionMode = (typeof collectionModes)[number];
export const erasureModes = ["primary_only", "tombstone_compact", "crypto_shred"] as const;
export type ErasureMode = (typeof erasureModes)[number];
export const retentionOptions = [30, 90, 365, 3650] as const;
export type RetentionDays = (typeof retentionOptions)[number];
export interface ComplianceConfig {
  collection: CollectionMode;
  erasure: ErasureMode;
  retentionDays: RetentionDays;
}
export const initialCompliance: ComplianceConfig = {
  collection: "speculative",
  erasure: "primary_only",
  retentionDays: 3650,
};

export interface Ch1Deployments {
  analytics: AnalyticsConfig | null;
  cloud: CloudConfig | null;
  distributed: DistributedConfig | null;
  compliance: ComplianceConfig | null;
}

export function emptyCh1Deployments(): Ch1Deployments {
  return { analytics: null, cloud: null, distributed: null, compliance: null };
}

function lcg(seed: number) {
  let state = seed >>> 0;
  return (range: number) => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return Math.floor((range * state) / 4294967296);
  };
}

export interface AnalyticsReport {
  checkoutP99: number;
  reportLagMin: number;
  mlReady: boolean;
  lineageClear: boolean;
}

// Deterministic 1,000-order noon checkout + analytical scan simulation.
export function simulateAnalytics(config: AnalyticsConfig, seed = 101): AnalyticsReport {
  const rand = lcg(seed);
  const latencies: number[] = [];
  for (let i = 0; i < 1000; i++) {
    const scanRunning = i % 10 < 4;
    let ms = 14 + rand(16);
    if (config.cache && rand(100) < 62) ms = 6 + rand(8);
    if (config.mode === "oltp") {
      if (scanRunning) ms += 240 + rand(280);
      if (config.mlNeed && i % 5 === 0) ms += 110 + rand(140);
    } else if (config.mode === "warehouse") {
      ms += 4 + rand(8);
    } else {
      ms += 6 + rand(10);
    }
    latencies.push(ms);
  }
  latencies.sort((a, b) => a - b);
  const reportLagMin = config.mode === "oltp" ? 0 : config.mode === "warehouse" ? 60 : 1;
  const mlReady = !config.mlNeed || config.mode === "lake_stream";
  const lineageClear = config.mode !== "oltp";
  return {
    checkoutP99: latencies[989],
    reportLagMin,
    mlReady,
    lineageClear,
  };
}

export function qualifiesAnalytics(config: AnalyticsConfig, report = simulateAnalytics(config)) {
  return (
    config.mlNeed &&
    report.checkoutP99 < 80 &&
    report.reportLagMin <= 5 &&
    report.mlReady &&
    report.lineageClear
  );
}

export interface CloudReport {
  monthlyCostK: number;
  spikeP99: number;
  opsHours: number;
  quotaBreaches: number;
  lockInRisk: "low" | "medium" | "high";
}

// Deterministic 1,000-hour cost, tail latency, and quota model.
export function simulateCloud(config: CloudConfig, seed = 202): CloudReport {
  const rand = lcg(seed);
  const latencies: number[] = [];
  let costUnits = 0;
  let quotaBreaches = 0;

  for (let hour = 0; hour < 1000; hour++) {
    const spike = config.workload === "spiky" && hour % 24 >= 18 && hour % 24 <= 20;
    const load = config.workload === "steady" ? 60 + rand(15) : spike ? 180 + rand(70) : 12 + rand(14);
    const glitch = config.outage && hour % 40 === 7;

    if (config.hosting === "self_hosted") {
      // Must provision fixed hardware for peak load.
      costUnits += config.workload === "spiky" ? 42 : 16;
      let ms = 18 + Math.round(load * 0.16) + rand(12);
      if (glitch) ms += 95 + rand(45);
      latencies.push(ms);
    } else if (config.hosting === "iaas_vm") {
      const waste = config.finops ? 0 : 8;
      costUnits += (config.workload === "spiky" ? 30 : 24) + waste;
      // Virtual block storage (EBS) adds network overhead and is sensitive to glitches.
      let ms = 32 + Math.round(load * 0.34) + rand(22);
      if (glitch) ms += 140 + rand(60);
      if (!config.finops && spike && rand(100) < 12) quotaBreaches++;
      latencies.push(ms);
    } else {
      const activeCost = config.workload === "spiky" ? (spike ? 44 : 11) : 21;
      const runaway = !config.finops && spike ? 65 : !config.finops ? 12 : 0;
      costUnits += activeCost + runaway;
      let ms = 20 + Math.round(load * 0.12) + rand(14);
      if (glitch) ms += 24 + rand(16);
      if (!config.finops && spike && rand(100) < 10) quotaBreaches++;
      latencies.push(ms);
    }
  }

  latencies.sort((a, b) => a - b);
  const opsHours =
    config.hosting === "self_hosted"
      ? 38
      : config.hosting === "iaas_vm"
        ? config.finops
          ? 24
          : 21
        : config.finops
          ? 11
          : 9;
  const lockInRisk =
    config.hosting === "self_hosted" ? "low" : config.hosting === "iaas_vm" ? "medium" : "high";

  return {
    monthlyCostK: Math.round(costUnits / 1000),
    spikeP99: latencies[989],
    opsHours,
    quotaBreaches,
    lockInRisk,
  };
}

export function qualifiesCloud(config: CloudConfig, report = simulateCloud(config)) {
  return (
    config.workload === "spiky" &&
    report.monthlyCostK <= 24 &&
    report.spikeP99 < 100 &&
    report.opsHours <= 16 &&
    report.quotaBreaches === 0
  );
}

export interface DistributedReport {
  requestP99: number;
  teamDelivery: number;
  mttrMin: number;
  couplingRisk: "low" | "high";
}

// Deterministic 1,000-request latency, team velocity, and partial-failure model.
export function simulateDistributed(config: DistributedConfig, seed = 303): DistributedReport {
  const rand = lcg(seed);
  const latencies: number[] = [];

  for (let i = 0; i < 1000; i++) {
    const fault = config.netFault && i % 50 === 11;
    let ms = 8 + rand(10);
    if (config.topology === "single_node") {
      // Single-process function call avoids network hops.
      ms = 9 + rand(10) + (config.teams === 5 ? 4 : 0);
    } else if (config.topology === "shared_db_micro") {
      ms = 34 + rand(48) + (i % 8 === 0 ? 60 + rand(30) : 0);
      if (fault) ms += config.tracing ? 45 : 130;
    } else if (config.topology === "isolated_micro") {
      ms = 24 + rand(28);
      if (fault) ms += config.tracing ? 26 + rand(12) : 120 + rand(50);
    } else {
      // Serverless cold starts affect tail latency.
      const coldStart = i % 35 === 3;
      ms = 28 + rand(24) + (coldStart ? 150 + rand(65) : 0);
      if (fault) ms += config.tracing ? 30 : 110;
    }
    latencies.push(ms);
  }
  latencies.sort((a, b) => a - b);

  let teamDelivery: number;
  if (config.teams === 1) {
    teamDelivery =
      config.topology === "single_node"
        ? 14
        : config.topology === "serverless"
          ? 11
          : config.topology === "isolated_micro"
            ? 7
            : 6;
  } else {
    teamDelivery =
      config.topology === "single_node"
        ? 9
        : config.topology === "shared_db_micro"
          ? 8
          : config.topology === "isolated_micro"
            ? 24
            : 19;
  }

  const mttrMin =
    config.topology === "single_node"
      ? 6
      : config.tracing
        ? config.topology === "isolated_micro"
          ? 12
          : 15
        : 54;

  return {
    requestP99: latencies[989],
    teamDelivery,
    mttrMin,
    couplingRisk: config.topology === "shared_db_micro" ? "high" : "low",
  };
}

export function qualifiesDistributed(config: DistributedConfig, report = simulateDistributed(config)) {
  return (
    config.teams === 5 &&
    report.requestP99 < 100 &&
    report.teamDelivery >= 20 &&
    report.mttrMin <= 15 &&
    report.couplingRisk === "low"
  );
}

export type StoreKind =
  | "primary_ledger"
  | "immutable_wal"
  | "read_cache"
  | "data_warehouse"
  | "data_lake"
  | "ml_model"
  | "cloud_snapshots"
  | "service_logs";

export interface StoreAudit {
  id: StoreKind;
  derived: boolean;
  cleared: boolean;
}

export interface ComplianceReport {
  erasureCoverage: number;
  breachExposure: number;
  utilityScore: number;
  stores: StoreAudit[];
}

// Mission 4 inherits every derived store created in Missions 1-3.
export function inheritedStores(deployments: Ch1Deployments): StoreKind[] {
  const list: StoreKind[] = ["primary_ledger", "immutable_wal"];
  const a = deployments.analytics ?? initialAnalytics;
  const c = deployments.cloud ?? initialCloud;
  const d = deployments.distributed ?? initialDistributed;
  if (a.cache) list.push("read_cache");
  if (a.mode === "warehouse" || a.mode === "lake_stream") list.push("data_warehouse");
  if (a.mode === "lake_stream") {
    list.push("data_lake", "ml_model");
  }
  if (c.hosting === "cloud_native" || c.hosting === "iaas_vm") list.push("cloud_snapshots");
  if (d.topology === "isolated_micro" || d.topology === "shared_db_micro") list.push("service_logs");
  return list;
}

export function simulateCompliance(
  config: ComplianceConfig,
  deployments: Ch1Deployments,
  _seed = 404,
): ComplianceReport {
  const kinds = inheritedStores(deployments);
  const stores: StoreAudit[] = kinds.map((id) => {
    const derived = id !== "primary_ledger";
    let cleared = false;
    if (id === "primary_ledger") {
      cleared = true;
    } else if (id === "read_cache") {
      cleared = config.erasure !== "primary_only" || config.retentionDays <= 30;
    } else if (id === "data_warehouse" || id === "data_lake" || id === "service_logs") {
      cleared = config.erasure === "tombstone_compact" || config.erasure === "crypto_shred";
    } else if (id === "immutable_wal" || id === "cloud_snapshots" || id === "ml_model") {
      cleared = config.erasure === "crypto_shred" && config.retentionDays <= 90;
    }
    return { id, derived, cleared };
  });

  const clearedCount = stores.filter((s) => s.cleared).length;
  const erasureCoverage = Math.round((clearedCount * 100) / stores.length);

  let breachExposure = config.collection === "speculative" ? 46 : 12;
  breachExposure +=
    config.retentionDays === 3650 ? 28 : config.retentionDays === 365 ? 16 : config.retentionDays === 90 ? 6 : 2;
  breachExposure += Math.round((100 - erasureCoverage) * 0.26);
  breachExposure = Math.min(100, breachExposure);

  const utilityScore =
    config.collection === "speculative"
      ? 98
      : config.retentionDays >= 90
        ? 94
        : 86;

  return { erasureCoverage, breachExposure, utilityScore, stores };
}

export function qualifiesCompliance(
  config: ComplianceConfig,
  deployments: Ch1Deployments,
  report = simulateCompliance(config, deployments),
) {
  return (
    config.collection === "minimal" &&
    report.erasureCoverage === 100 &&
    report.breachExposure <= 30 &&
    report.utilityScore >= 85
  );
}

export interface TradeFairReport {
  analytics: { ready: boolean; passed: boolean; report: AnalyticsReport };
  cloud: { ready: boolean; passed: boolean; report: CloudReport };
  distributed: { ready: boolean; passed: boolean; report: DistributedReport };
  compliance: { ready: boolean; passed: boolean; report: ComplianceReport };
  passed: boolean;
}

// Chapter 1 Summary synthesis check: tests all four deployed subsystems together.
export function runTradeFair(deployments: Ch1Deployments): TradeFairReport {
  const aCfg = deployments.analytics ?? initialAnalytics;
  const cCfg = deployments.cloud ?? initialCloud;
  const dCfg = deployments.distributed ?? initialDistributed;
  const gCfg = deployments.compliance ?? initialCompliance;

  const aStress: AnalyticsConfig = { ...aCfg, mlNeed: true };
  const cStress: CloudConfig = { ...cCfg, workload: "spiky", outage: true };
  const dStress: DistributedConfig = { ...dCfg, teams: 5, netFault: true };

  const aRep = simulateAnalytics(aStress, 501);
  const cRep = simulateCloud(cStress, 502);
  const dRep = simulateDistributed(dStress, 503);
  const gRep = simulateCompliance(gCfg, deployments, 504);

  const aPass = deployments.analytics !== null && qualifiesAnalytics(aStress, aRep);
  const cPass = deployments.cloud !== null && qualifiesCloud(cStress, cRep);
  const dPass = deployments.distributed !== null && qualifiesDistributed(dStress, dRep);
  const gPass = deployments.compliance !== null && qualifiesCompliance(gCfg, deployments, gRep);

  return {
    analytics: { ready: deployments.analytics !== null, passed: aPass, report: aRep },
    cloud: { ready: deployments.cloud !== null, passed: cPass, report: cRep },
    distributed: { ready: deployments.distributed !== null, passed: dPass, report: dRep },
    compliance: { ready: deployments.compliance !== null, passed: gPass, report: gRep },
    passed: aPass && cPass && dPass && gPass,
  };
}

export function isValidAnalyticsConfig(v: unknown): v is AnalyticsConfig {
  const c = v as AnalyticsConfig;
  return (
    !!c &&
    analyticsModes.includes(c.mode) &&
    typeof c.cache === "boolean" &&
    typeof c.mlNeed === "boolean"
  );
}

export function isValidCloudConfig(v: unknown): v is CloudConfig {
  const c = v as CloudConfig;
  return (
    !!c &&
    hostingModes.includes(c.hosting) &&
    workloadProfiles.includes(c.workload) &&
    typeof c.finops === "boolean" &&
    typeof c.outage === "boolean"
  );
}

export function isValidDistributedConfig(v: unknown): v is DistributedConfig {
  const c = v as DistributedConfig;
  return (
    !!c &&
    topologyModes.includes(c.topology) &&
    teamSizes.includes(c.teams) &&
    typeof c.tracing === "boolean" &&
    typeof c.netFault === "boolean"
  );
}

export function isValidComplianceConfig(v: unknown): v is ComplianceConfig {
  const c = v as ComplianceConfig;
  return (
    !!c &&
    collectionModes.includes(c.collection) &&
    erasureModes.includes(c.erasure) &&
    retentionOptions.includes(c.retentionDays)
  );
}
