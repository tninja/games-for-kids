export type Ch10MissionId =
  | "linearizability_cap"
  | "logical_clocks_ids"
  | "consensus_faces"
  | "consensus_practice"
  | "coordination_services";
export type Ch10Tab = Ch10MissionId | "synthesis";

export const ch10Missions: readonly Ch10MissionId[] = [
  "linearizability_cap",
  "logical_clocks_ids",
  "consensus_faces",
  "consensus_practice",
  "coordination_services",
];
export const ch10Summary = "id288";
export const ch10Sidebars = [
  "sidebar_consistency_serializability",
  "sidebar_consistency_cap_theorem",
  "sidebar_consistency_flp",
  "sidebar_leader_election",
  "sidebar_config_management",
] as const;

// Every Chapter 10 leaf topic (23 total) in catalog.json maps to exactly one mission.
export const ch10MissionTopics: Record<Ch10MissionId, readonly string[]> = {
  linearizability_cap: [
    "sec_consistency_lin_definition",
    "id263",
    "sec_consistency_uniqueness",
    "sec_consistency_multi_channel",
    "sec_consistency_implementing_linearizable",
    "sec_consistency_cap",
    "id267",
  ],
  logical_clocks_ids: ["id270", "id271", "id433", "id272", "id273"],
  consensus_faces: ["id276", "id435", "sec_consistency_shared_logs", "id278", "id279"],
  consensus_practice: [
    "sec_consistency_smr",
    "sec_consistency_consensus_leader",
    "id283",
    "id284",
  ],
  coordination_services: ["id286", "id287"],
};

export const ch10LeafTopics: readonly string[] = ch10Missions.flatMap((m) => [...ch10MissionTopics[m]]);

export const ch10MissionCheckpoints: Record<Ch10MissionId, readonly string[]> = {
  linearizability_cap: ["cp10_lin_vs_ser", "cp10_dynamo_quorum"],
  logical_clocks_ids: ["cp10_lamport_vs_vector", "cp10_id_not_consensus"],
  consensus_faces: ["cp10_flp_practice", "cp10_fetch_and_add_cn2"],
  consensus_practice: ["cp10_consensus_vs_2pc", "cp10_unclean_election"],
  coordination_services: ["cp10_zk_workload", "cp10_service_discovery"],
};

export const ch10CheckpointAnswers: Record<string, number> = {
  cp10_lin_vs_ser: 0,
  cp10_dynamo_quorum: 1,
  cp10_lamport_vs_vector: 1,
  cp10_id_not_consensus: 0,
  cp10_flp_practice: 0,
  cp10_fetch_and_add_cn2: 1,
  cp10_consensus_vs_2pc: 0,
  cp10_unclean_election: 1,
  cp10_zk_workload: 0,
  cp10_service_discovery: 1,
};

export function topicToCh10Tab(anchor: string): Ch10Tab | undefined {
  if (
    anchor === "sec_consistency_linearizability" ||
    anchor === "sidebar_consistency_serializability" ||
    anchor === "sec_consistency_linearizability_usage" ||
    anchor === "sec_linearizability_cost" ||
    anchor === "sidebar_consistency_cap_theorem"
  )
    return "linearizability_cap";
  if (
    anchor === "sec_consistency_logical" ||
    anchor === "sec_consistency_timestamps" ||
    anchor === "sec_consistency_linearizable_id"
  )
    return "logical_clocks_ids";
  if (
    anchor === "sec_consistency_consensus" ||
    anchor === "sidebar_consistency_flp" ||
    anchor === "sec_consistency_faces"
  )
    return "consensus_faces";
  if (anchor === "sec_consistency_total_order" || anchor === "sidebar_leader_election")
    return "consensus_practice";
  if (anchor === "sec_consistency_coordination" || anchor === "sidebar_config_management")
    return "coordination_services";
  if (anchor === ch10Summary) return "synthesis";
  for (const m of ch10Missions) {
    if (ch10MissionTopics[m].includes(anchor)) return m;
  }
  return undefined;
}

// Mission 1: Linearizability, Cross-Channel Races & CAP Cost
export const linModes = ["async_replica_read", "dynamo_quorum_lww", "consensus_linearizable"] as const;
export type LinMode = (typeof linModes)[number];
export interface LinearizabilityConfig {
  mode: LinMode;
  quorumReadCheck: boolean;
  crossChannelRace: boolean;
}
export const initialLinearizability: LinearizabilityConfig = {
  mode: "async_replica_read",
  quorumReadCheck: false,
  crossChannelRace: true,
};

// Mission 2: ID Generators, Lamport/HLC Clocks & Linearizable IDs
export const idGenModes = ["uuid4_or_wallclock", "hlc_only_unlinked", "oracle_batch_or_truetime"] as const;
export type IdGenMode = (typeof idGenModes)[number];
export interface LogicalClocksConfig {
  mode: IdGenMode;
  batchPersistReplicate: boolean;
  crossDevicePrivacy: boolean;
}
export const initialLogicalClocks: LogicalClocksConfig = {
  mode: "uuid4_or_wallclock",
  batchPersistReplicate: false,
  crossDevicePrivacy: true,
};

// Mission 3: The Many Faces of Consensus (CAS, Shared Logs, Fetch-and-Add, Atomic Commit)
export const consensusFaceModes = ["fetch_and_add_n3", "naive_dictator", "total_order_shared_log"] as const;
export type ConsensusFaceMode = (typeof consensusFaceModes)[number];
export interface ConsensusFacesConfig {
  mode: ConsensusFaceMode;
  strictMajorityQuorum: boolean;
  nodeCrashDrill: boolean;
}
export const initialConsensusFaces: ConsensusFacesConfig = {
  mode: "fetch_and_add_n3",
  strictMajorityQuorum: false,
  nodeCrashDrill: true,
};

// Mission 4: Consensus in Practice (Raft/Paxos Epochs, Subtleties & Pre-Vote)
export const practiceModes = ["unclean_leader_election", "vanilla_raft_flaky_link", "raft_up_to_date_prevote"] as const;
export type PracticeMode = (typeof practiceModes)[number];
export interface ConsensusPracticeConfig {
  mode: PracticeMode;
  linearizableQuorumReads: boolean;
  leaderFailAndFlakyLink: boolean;
}
export const initialConsensusPractice: ConsensusPracticeConfig = {
  mode: "unclean_leader_election",
  linearizableQuorumReads: false,
  leaderFailAndFlakyLink: true,
};

// Mission 5: Coordination Services (ZooKeeper / etcd / Service Discovery)
export const coordModes = ["hot_app_writes_in_zk", "consensus_every_lookup", "zk_metadata_plus_observers"] as const;
export type CoordMode = (typeof coordModes)[number];
export interface CoordinationConfig {
  mode: CoordMode;
  ephemeralWatchFence: boolean;
  thousandShardCluster: boolean;
}
export const initialCoordination: CoordinationConfig = {
  mode: "hot_app_writes_in_zk",
  ephemeralWatchFence: false,
  thousandShardCluster: true,
};

export interface Ch10Deployments {
  linearizability_cap: LinearizabilityConfig | null;
  logical_clocks_ids: LogicalClocksConfig | null;
  consensus_faces: ConsensusFacesConfig | null;
  consensus_practice: ConsensusPracticeConfig | null;
  coordination_services: CoordinationConfig | null;
}

export function emptyCh10Deployments(): Ch10Deployments {
  return {
    linearizability_cap: null,
    logical_clocks_ids: null,
    consensus_faces: null,
    consensus_practice: null,
    coordination_services: null,
  };
}

export interface LinearizabilityReport {
  recencyViolations: number;
  uniquenessSafe: boolean;
  crossChannelSafe: boolean;
}

export function simulateLinearizability(config: LinearizabilityConfig): LinearizabilityReport {
  const stress = config.crossChannelRace ? 1 : 0;
  const recencyViolations =
    config.mode === "async_replica_read"
      ? 24 * stress
      : config.mode === "dynamo_quorum_lww"
        ? 9 * stress
        : config.quorumReadCheck
          ? 0
          : 5 * stress;
  const uniquenessSafe = config.mode === "consensus_linearizable" && config.quorumReadCheck;
  const crossChannelSafe = recencyViolations === 0;
  return { recencyViolations, uniquenessSafe, crossChannelSafe };
}

export function qualifiesLinearizability(
  config: LinearizabilityConfig,
  report = simulateLinearizability(config),
) {
  return (
    config.crossChannelRace &&
    report.recencyViolations === 0 &&
    report.uniquenessSafe &&
    report.crossChannelSafe
  );
}

export interface LogicalClocksReport {
  privacyLeaks: number;
  causalOrderOk: boolean;
  durableNoDupIds: boolean;
}

export function simulateLogicalClocks(config: LogicalClocksConfig): LogicalClocksReport {
  const stress = config.crossDevicePrivacy ? 1 : 0;
  const privacyLeaks =
    config.mode === "uuid4_or_wallclock"
      ? 31 * stress
      : config.mode === "hlc_only_unlinked"
        ? 7 * stress
        : 0;
  const causalOrderOk = config.mode !== "uuid4_or_wallclock";
  const durableNoDupIds = config.mode === "oracle_batch_or_truetime" && config.batchPersistReplicate;
  return { privacyLeaks, causalOrderOk, durableNoDupIds };
}

export function qualifiesLogicalClocks(
  config: LogicalClocksConfig,
  report = simulateLogicalClocks(config),
) {
  return (
    config.crossDevicePrivacy &&
    report.privacyLeaks === 0 &&
    report.causalOrderOk &&
    report.durableNoDupIds
  );
}

export interface ConsensusFacesReport {
  consensusNumber: string;
  safetyPreserved: boolean;
  terminatesOnMinorityCrash: boolean;
}

export function simulateConsensusFaces(config: ConsensusFacesConfig): ConsensusFacesReport {
  const consensusNumber = config.mode === "fetch_and_add_n3" ? "2" : "∞";
  const safetyPreserved = config.mode === "total_order_shared_log" && config.strictMajorityQuorum;
  const terminatesOnMinorityCrash =
    config.mode === "total_order_shared_log" && config.strictMajorityQuorum && config.nodeCrashDrill;
  return { consensusNumber, safetyPreserved, terminatesOnMinorityCrash };
}

export function qualifiesConsensusFaces(
  config: ConsensusFacesConfig,
  report = simulateConsensusFaces(config),
) {
  return (
    config.nodeCrashDrill &&
    report.consensusNumber === "∞" &&
    report.safetyPreserved &&
    report.terminatesOnMinorityCrash
  );
}

export interface ConsensusPracticeReport {
  lostCommittedEntries: number;
  electionChurnPerMin: number;
  staleLeaderReads: number;
}

export function simulateConsensusPractice(config: ConsensusPracticeConfig): ConsensusPracticeReport {
  const stress = config.leaderFailAndFlakyLink ? 1 : 0;
  const lostCommittedEntries = config.mode === "unclean_leader_election" ? 19 * stress : 0;
  const electionChurnPerMin = config.mode === "vanilla_raft_flaky_link" ? 28 * stress : 1;
  const staleLeaderReads = config.linearizableQuorumReads && config.mode === "raft_up_to_date_prevote" ? 0 : 12 * stress;
  return { lostCommittedEntries, electionChurnPerMin, staleLeaderReads };
}

export function qualifiesConsensusPractice(
  config: ConsensusPracticeConfig,
  report = simulateConsensusPractice(config),
) {
  return (
    config.leaderFailAndFlakyLink &&
    report.lostCommittedEntries === 0 &&
    report.electionChurnPerMin <= 2 &&
    report.staleLeaderReads === 0
  );
}

export interface CoordinationReport {
  zkWriteLoadPct: number;
  discoveryAvailPct: number;
  autoFailoverSafe: boolean;
}

export function simulateCoordination(config: CoordinationConfig): CoordinationReport {
  const zkWriteLoadPct = config.mode === "hot_app_writes_in_zk" ? 99 : 14;
  const discoveryAvailPct =
    config.mode === "consensus_every_lookup" ? 74 : config.mode === "hot_app_writes_in_zk" ? 68 : 99.9;
  const autoFailoverSafe = config.mode === "zk_metadata_plus_observers" && config.ephemeralWatchFence;
  return { zkWriteLoadPct, discoveryAvailPct, autoFailoverSafe };
}

export function qualifiesCoordination(
  config: CoordinationConfig,
  report = simulateCoordination(config),
) {
  return (
    config.thousandShardCluster &&
    report.zkWriteLoadPct <= 30 &&
    report.discoveryAvailPct >= 99 &&
    report.autoFailoverSafe
  );
}

export interface ConsensusAuditReport {
  linearizability_cap: { ready: boolean; passed: boolean; report: LinearizabilityReport };
  logical_clocks_ids: { ready: boolean; passed: boolean; report: LogicalClocksReport };
  consensus_faces: { ready: boolean; passed: boolean; report: ConsensusFacesReport };
  consensus_practice: { ready: boolean; passed: boolean; report: ConsensusPracticeReport };
  coordination_services: { ready: boolean; passed: boolean; report: CoordinationReport };
  passed: boolean;
}

export function runConsensusAudit(deployments: Ch10Deployments): ConsensusAuditReport {
  const lCfg: LinearizabilityConfig = { ...(deployments.linearizability_cap ?? initialLinearizability), crossChannelRace: true };
  const iCfg: LogicalClocksConfig = { ...(deployments.logical_clocks_ids ?? initialLogicalClocks), crossDevicePrivacy: true };
  const fCfg: ConsensusFacesConfig = { ...(deployments.consensus_faces ?? initialConsensusFaces), nodeCrashDrill: true };
  const pCfg: ConsensusPracticeConfig = { ...(deployments.consensus_practice ?? initialConsensusPractice), leaderFailAndFlakyLink: true };
  const cCfg: CoordinationConfig = { ...(deployments.coordination_services ?? initialCoordination), thousandShardCluster: true };

  const lRep = simulateLinearizability(lCfg);
  const iRep = simulateLogicalClocks(iCfg);
  const fRep = simulateConsensusFaces(fCfg);
  const pRep = simulateConsensusPractice(pCfg);
  const cRep = simulateCoordination(cCfg);

  const lPass = deployments.linearizability_cap !== null && qualifiesLinearizability(lCfg, lRep);
  const iPass = deployments.logical_clocks_ids !== null && qualifiesLogicalClocks(iCfg, iRep);
  const fPass = deployments.consensus_faces !== null && qualifiesConsensusFaces(fCfg, fRep);
  const pPass = deployments.consensus_practice !== null && qualifiesConsensusPractice(pCfg, pRep);
  const cPass = deployments.coordination_services !== null && qualifiesCoordination(cCfg, cRep);

  return {
    linearizability_cap: { ready: deployments.linearizability_cap !== null, passed: lPass, report: lRep },
    logical_clocks_ids: { ready: deployments.logical_clocks_ids !== null, passed: iPass, report: iRep },
    consensus_faces: { ready: deployments.consensus_faces !== null, passed: fPass, report: fRep },
    consensus_practice: { ready: deployments.consensus_practice !== null, passed: pPass, report: pRep },
    coordination_services: { ready: deployments.coordination_services !== null, passed: cPass, report: cRep },
    passed: lPass && iPass && fPass && pPass && cPass,
  };
}

export function isValidLinearizabilityConfig(v: unknown): v is LinearizabilityConfig {
  const c = v as LinearizabilityConfig;
  return (
    !!c &&
    linModes.includes(c.mode) &&
    typeof c.quorumReadCheck === "boolean" &&
    typeof c.crossChannelRace === "boolean"
  );
}
export function isValidLogicalClocksConfig(v: unknown): v is LogicalClocksConfig {
  const c = v as LogicalClocksConfig;
  return (
    !!c &&
    idGenModes.includes(c.mode) &&
    typeof c.batchPersistReplicate === "boolean" &&
    typeof c.crossDevicePrivacy === "boolean"
  );
}
export function isValidConsensusFacesConfig(v: unknown): v is ConsensusFacesConfig {
  const c = v as ConsensusFacesConfig;
  return (
    !!c &&
    consensusFaceModes.includes(c.mode) &&
    typeof c.strictMajorityQuorum === "boolean" &&
    typeof c.nodeCrashDrill === "boolean"
  );
}
export function isValidConsensusPracticeConfig(v: unknown): v is ConsensusPracticeConfig {
  const c = v as ConsensusPracticeConfig;
  return (
    !!c &&
    practiceModes.includes(c.mode) &&
    typeof c.linearizableQuorumReads === "boolean" &&
    typeof c.leaderFailAndFlakyLink === "boolean"
  );
}
export function isValidCoordinationConfig(v: unknown): v is CoordinationConfig {
  const c = v as CoordinationConfig;
  return (
    !!c &&
    coordModes.includes(c.mode) &&
    typeof c.ephemeralWatchFence === "boolean" &&
    typeof c.thousandShardCluster === "boolean"
  );
}
