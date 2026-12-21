export type Ch6MissionId = "leader_ops" | "lag_guarantees" | "multi_leader" | "leaderless";
export type Ch6Tab = "ryw" | Ch6MissionId | "synthesis";

export const ch6Missions: readonly Ch6MissionId[] = ["leader_ops", "lag_guarantees", "multi_leader", "leaderless"];
export const ch6Summary = "id156";
export const ch6Sidebars = [
  "sidebar_backup_replication",
  "sec_replication_object_storage",
  "sidebar_regions_zones",
  "sidebar_replication_concurrency",
] as const;

// Together with sec_replication_ryw (1 leaf), these cover all 30 Chapter 6 leaf topics.
export const ch6MissionTopics: Record<Ch6MissionId, readonly string[]> = {
  leader_ops: [
    "sec_replication_sync_async",
    "sec_replication_new_replica",
    "id407",
    "id125",
    "id126",
    "id127",
    "sec_replication_logical",
  ],
  lag_guarantees: ["sec_replication_monotonic_reads", "sec_replication_consistent_prefix", "id133"],
  multi_leader: [
    "sec_replication_topologies",
    "id137",
    "id139",
    "id140",
    "id410",
    "sec_replication_lww",
    "id142",
    "sec_replication_automatic_resolution",
    "sec_replication_crdts",
    "sec_replication_what_is_conflict",
  ],
  leaderless: [
    "sec_replication_read_repair",
    "sec_replication_quorum_condition",
    "sec_replication_quorum_limitations",
    "id149",
    "sec_replication_leaderless_perf",
    "id151",
    "sec_replication_happens_before",
    "id154",
    "id155",
  ],
};

export const ch6ExtraLeafTopics: readonly string[] = ch6Missions.flatMap((m) => [...ch6MissionTopics[m]]);

export const ch6MissionCheckpoints: Record<Ch6MissionId, readonly string[]> = {
  leader_ops: ["cp6_semisync", "cp6_logical_log"],
  lag_guarantees: ["cp6_monotonic", "cp6_prefix"],
  multi_leader: ["cp6_lww_loss", "cp6_crdt_topo"],
  leaderless: ["cp6_quorum_math", "cp6_version_vec"],
};

export const ch6ExtraCheckpointAnswers: Record<string, number> = {
  cp6_semisync: 0,
  cp6_logical_log: 1,
  cp6_monotonic: 0,
  cp6_prefix: 1,
  cp6_lww_loss: 0,
  cp6_crdt_topo: 1,
  cp6_quorum_math: 0,
  cp6_version_vec: 1,
};

export function topicToCh6Tab(anchor: string): Ch6Tab | undefined {
  if (anchor === "sec_replication_ryw") return "ryw";
  if (
    anchor === "sec_replication_leader" ||
    anchor === "sec_replication_failover" ||
    anchor === "sec_replication_implementation" ||
    anchor === "sidebar_backup_replication" ||
    anchor === "sec_replication_object_storage"
  )
    return "leader_ops";
  if (anchor === "sec_replication_lag" || anchor === "sidebar_regions_zones") return "lag_guarantees";
  if (
    anchor === "sec_replication_multi_leader" ||
    anchor === "sec_replication_multi_dc" ||
    anchor === "sec_replication_offline_clients" ||
    anchor === "sec_replication_write_conflicts"
  )
    return "multi_leader";
  if (
    anchor === "sec_replication_leaderless" ||
    anchor === "id411" ||
    anchor === "sec_replication_concurrent" ||
    anchor === "sidebar_replication_concurrency"
  )
    return "leaderless";
  if (anchor === ch6Summary) return "synthesis";
  for (const m of ch6Missions) {
    if (ch6MissionTopics[m].includes(anchor)) return m;
  }
  return undefined;
}

// Mission 2 (after RYW): Single-Leader Failover, Sync Mode & Replication Log
export const syncModes = ["all_async", "all_sync", "semi_sync"] as const;
export type SyncMode = (typeof syncModes)[number];
export const logFormats = ["statement_sql", "physical_wal", "logical_row"] as const;
export type LogFormat = (typeof logFormats)[number];
export interface LeaderOpsConfig {
  syncMode: SyncMode;
  logFormat: LogFormat;
  fenceSplitBrain: boolean;
}
export const initialLeaderOps: LeaderOpsConfig = {
  syncMode: "all_async",
  logFormat: "statement_sql",
  fenceSplitBrain: false,
};

// Mission 3: Replication Lag Guarantees (Monotonic Reads & Consistent Prefix)
export const lagPolicies = ["random_replica", "sticky_replica", "sticky_plus_causal"] as const;
export type LagPolicy = (typeof lagPolicies)[number];
export interface LagGuaranteesConfig {
  policy: LagPolicy;
  partitionedCausal: boolean;
  lagSkewStress: boolean;
}
export const initialLagGuarantees: LagGuaranteesConfig = {
  policy: "random_replica",
  partitionedCausal: false,
  lagSkewStress: true,
};

// Mission 4: Multi-Leader Topologies, Local-First Sync & Conflict Resolution
export const multiTopologies = ["circular_ring", "star_hub", "all_to_all"] as const;
export type MultiTopology = (typeof multiTopologies)[number];
export const conflictStrategies = ["lww_timestamp", "crdt_auto_merge"] as const;
export type ConflictStrategy = (typeof conflictStrategies)[number];
export interface MultiLeaderConfig {
  topology: MultiTopology;
  conflictStrategy: ConflictStrategy;
  offlineEdits: boolean;
}
export const initialMultiLeader: MultiLeaderConfig = {
  topology: "circular_ring",
  conflictStrategy: "lww_timestamp",
  offlineEdits: true,
};

// Mission 5: Leaderless Quorums, Read Repair & Version Vectors
export const quorumModes = ["eventual_w1_r1", "sloppy_hinted", "strict_quorum_repair"] as const;
export type QuorumMode = (typeof quorumModes)[number];
export interface LeaderlessConfig {
  quorumMode: QuorumMode;
  versionVectors: boolean;
  nodeOutageDrill: boolean;
}
export const initialLeaderless: LeaderlessConfig = {
  quorumMode: "eventual_w1_r1",
  versionVectors: false,
  nodeOutageDrill: true,
};

export interface Ch6Deployments {
  leader_ops: LeaderOpsConfig | null;
  lag_guarantees: LagGuaranteesConfig | null;
  multi_leader: MultiLeaderConfig | null;
  leaderless: LeaderlessConfig | null;
}

export function emptyCh6Deployments(): Ch6Deployments {
  return {
    leader_ops: null,
    lag_guarantees: null,
    multi_leader: null,
    leaderless: null,
  };
}

export interface LeaderOpsReport {
  writeAvailabilityPct: number;
  failoverDataLoss: number;
  rollingUpgradeSafe: boolean;
  splitBrainBlocked: boolean;
}

export function simulateLeaderOps(config: LeaderOpsConfig): LeaderOpsReport {
  const writeAvailabilityPct = config.syncMode === "all_sync" ? 68 : 99.9;
  const failoverDataLoss = config.syncMode === "all_async" ? 37 : 0;
  const rollingUpgradeSafe = config.logFormat === "logical_row";
  const splitBrainBlocked = config.fenceSplitBrain;
  return {
    writeAvailabilityPct,
    failoverDataLoss,
    rollingUpgradeSafe,
    splitBrainBlocked,
  };
}

export function qualifiesLeaderOps(config: LeaderOpsConfig, report = simulateLeaderOps(config)) {
  return (
    report.writeAvailabilityPct >= 99 &&
    report.failoverDataLoss === 0 &&
    report.rollingUpgradeSafe &&
    report.splitBrainBlocked
  );
}

export interface LagGuaranteesReport {
  timeTravelGlitches: number;
  causalInversions: number;
  readP99Ms: number;
  monotonicSafe: boolean;
}

export function simulateLagGuarantees(config: LagGuaranteesConfig): LagGuaranteesReport {
  const stress = config.lagSkewStress ? 1 : 0;
  const timeTravelGlitches = config.policy === "random_replica" ? 148 * stress : 0;
  const causalInversions =
    config.policy === "sticky_plus_causal" && config.partitionedCausal ? 0 : (config.partitionedCausal ? 18 : 64) * stress;
  const readP99Ms = config.policy === "random_replica" ? 28 : config.policy === "sticky_replica" ? 31 : 36;
  const monotonicSafe = timeTravelGlitches === 0;
  return {
    timeTravelGlitches,
    causalInversions,
    readP99Ms,
    monotonicSafe,
  };
}

export function qualifiesLagGuarantees(config: LagGuaranteesConfig, report = simulateLagGuarantees(config)) {
  return (
    config.lagSkewStress &&
    report.timeTravelGlitches === 0 &&
    report.causalInversions === 0 &&
    report.readP99Ms < 60 &&
    report.monotonicSafe
  );
}

export interface MultiLeaderReport {
  relaySpof: number;
  droppedConcurrentWrites: number;
  offlineSyncReady: boolean;
  causalOrderOk: boolean;
}

export function simulateMultiLeader(config: MultiLeaderConfig): MultiLeaderReport {
  const relaySpof = config.topology === "all_to_all" ? 0 : 1;
  const droppedConcurrentWrites =
    config.conflictStrategy === "lww_timestamp" ? (config.offlineEdits ? 84 : 16) : 0;
  const offlineSyncReady = config.offlineEdits && config.conflictStrategy === "crdt_auto_merge";
  const causalOrderOk = config.topology === "all_to_all" && config.conflictStrategy === "crdt_auto_merge";
  return {
    relaySpof,
    droppedConcurrentWrites,
    offlineSyncReady,
    causalOrderOk,
  };
}

export function qualifiesMultiLeader(config: MultiLeaderConfig, report = simulateMultiLeader(config)) {
  return (
    config.offlineEdits &&
    report.relaySpof === 0 &&
    report.droppedConcurrentWrites === 0 &&
    report.offlineSyncReady &&
    report.causalOrderOk
  );
}

export interface LeaderlessReport {
  staleQuorumReads: number;
  lostSiblingWrites: number;
  availabilityOnOutage: boolean;
  causalTrackingOk: boolean;
}

export function simulateLeaderless(config: LeaderlessConfig): LeaderlessReport {
  const staleQuorumReads =
    config.quorumMode === "eventual_w1_r1" ? 210 : config.quorumMode === "sloppy_hinted" ? 46 : 0;
  const lostSiblingWrites = config.versionVectors ? 0 : 52;
  const availabilityOnOutage = true;
  const causalTrackingOk = config.versionVectors && config.quorumMode === "strict_quorum_repair";
  return {
    staleQuorumReads,
    lostSiblingWrites,
    availabilityOnOutage,
    causalTrackingOk,
  };
}

export function qualifiesLeaderless(config: LeaderlessConfig, report = simulateLeaderless(config)) {
  return (
    config.nodeOutageDrill &&
    report.staleQuorumReads === 0 &&
    report.lostSiblingWrites === 0 &&
    report.availabilityOnOutage &&
    report.causalTrackingOk
  );
}

export interface ReplicationAuditReport {
  ryw: { ready: boolean; passed: boolean };
  leader_ops: { ready: boolean; passed: boolean; report: LeaderOpsReport };
  lag_guarantees: { ready: boolean; passed: boolean; report: LagGuaranteesReport };
  multi_leader: { ready: boolean; passed: boolean; report: MultiLeaderReport };
  leaderless: { ready: boolean; passed: boolean; report: LeaderlessReport };
  passed: boolean;
}

export function runReplicationAudit(rywReady: boolean, deployments: Ch6Deployments): ReplicationAuditReport {
  const lCfg = deployments.leader_ops ?? initialLeaderOps;
  const gCfg = deployments.lag_guarantees ?? initialLagGuarantees;
  const mCfg = deployments.multi_leader ?? initialMultiLeader;
  const qCfg = deployments.leaderless ?? initialLeaderless;

  const gStress: LagGuaranteesConfig = { ...gCfg, lagSkewStress: true };
  const mStress: MultiLeaderConfig = { ...mCfg, offlineEdits: true };
  const qStress: LeaderlessConfig = { ...qCfg, nodeOutageDrill: true };

  const lRep = simulateLeaderOps(lCfg);
  const gRep = simulateLagGuarantees(gStress);
  const mRep = simulateMultiLeader(mStress);
  const qRep = simulateLeaderless(qStress);

  const lPass = deployments.leader_ops !== null && qualifiesLeaderOps(lCfg, lRep);
  const gPass = deployments.lag_guarantees !== null && qualifiesLagGuarantees(gStress, gRep);
  const mPass = deployments.multi_leader !== null && qualifiesMultiLeader(mStress, mRep);
  const qPass = deployments.leaderless !== null && qualifiesLeaderless(qStress, qRep);

  return {
    ryw: { ready: rywReady, passed: rywReady },
    leader_ops: { ready: deployments.leader_ops !== null, passed: lPass, report: lRep },
    lag_guarantees: { ready: deployments.lag_guarantees !== null, passed: gPass, report: gRep },
    multi_leader: { ready: deployments.multi_leader !== null, passed: mPass, report: mRep },
    leaderless: { ready: deployments.leaderless !== null, passed: qPass, report: qRep },
    passed: rywReady && lPass && gPass && mPass && qPass,
  };
}

export function isValidLeaderOpsConfig(v: unknown): v is LeaderOpsConfig {
  const c = v as LeaderOpsConfig;
  return (
    !!c &&
    syncModes.includes(c.syncMode) &&
    logFormats.includes(c.logFormat) &&
    typeof c.fenceSplitBrain === "boolean"
  );
}
export function isValidLagGuaranteesConfig(v: unknown): v is LagGuaranteesConfig {
  const c = v as LagGuaranteesConfig;
  return (
    !!c &&
    lagPolicies.includes(c.policy) &&
    typeof c.partitionedCausal === "boolean" &&
    typeof c.lagSkewStress === "boolean"
  );
}
export function isValidMultiLeaderConfig(v: unknown): v is MultiLeaderConfig {
  const c = v as MultiLeaderConfig;
  return (
    !!c &&
    multiTopologies.includes(c.topology) &&
    conflictStrategies.includes(c.conflictStrategy) &&
    typeof c.offlineEdits === "boolean"
  );
}
export function isValidLeaderlessConfig(v: unknown): v is LeaderlessConfig {
  const c = v as LeaderlessConfig;
  return (
    !!c &&
    quorumModes.includes(c.quorumMode) &&
    typeof c.versionVectors === "boolean" &&
    typeof c.nodeOutageDrill === "boolean"
  );
}
