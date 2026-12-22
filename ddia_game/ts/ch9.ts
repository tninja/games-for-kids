export type Ch9MissionId =
  | "unreliable_networks"
  | "clocks_pauses"
  | "quorum_fencing"
  | "byzantine_models"
  | "formal_dst";
export type Ch9Tab = Ch9MissionId | "synthesis";

export const ch9Missions: readonly Ch9MissionId[] = [
  "unreliable_networks",
  "clocks_pauses",
  "quorum_fencing",
  "byzantine_models",
  "formal_dst",
];
export const ch9Summary = "id260";
export const ch9Sidebars = [
  "sidebar_distributed_tcp_udp",
  "sidebar_distributed_latency_utilization",
  "sidebar_distributed_byzantine_generals",
  "sidebar_distributed_determinism",
] as const;

// Every Chapter 9 leaf topic (27 total) in catalog.json maps to exactly one mission.
export const ch9MissionTopics: Record<Ch9MissionId, readonly string[]> = {
  unreliable_networks: [
    "sec_distributed_partial_failure",
    "sec_distributed_tcp",
    "sec_distributed_network_faults",
    "id423",
    "sec_distributed_congestion",
    "id234",
    "id236",
    "id237",
  ],
  clocks_pauses: [
    "id239",
    "id240",
    "sec_distributed_clock_accuracy",
    "sec_distributed_lww",
    "id243",
    "sec_distributed_spanner",
    "sec_distributed_clocks_realtime",
    "sec_distributed_gc_impact",
  ],
  quorum_fencing: ["sec_distributed_majority", "sec_distributed_fencing_tokens", "id250"],
  byzantine_models: [
    "id252",
    "sec_distributed_weak_lying",
    "id428",
    "sec_distributed_safety_liveness",
    "sec_distributed_model_real_world",
  ],
  formal_dst: ["id257", "sec_fault_injection", "sec_deterministic_simulation_testing"],
};

export const ch9LeafTopics: readonly string[] = ch9Missions.flatMap((m) => [...ch9MissionTopics[m]]);

export const ch9MissionCheckpoints: Record<Ch9MissionId, readonly string[]> = {
  unreliable_networks: ["cp9_tcp_ack", "cp9_packet_vs_circuit"],
  clocks_pauses: ["cp9_monotonic_vs_tod", "cp9_lww_clock_skew"],
  quorum_fencing: ["cp9_fencing_token", "cp9_stonith_gap"],
  byzantine_models: ["cp9_safety_liveness", "cp9_bft_datacenter"],
  formal_dst: ["cp9_model_vs_dst", "cp9_determinism_pitfall"],
};

export const ch9CheckpointAnswers: Record<string, number> = {
  cp9_tcp_ack: 1,
  cp9_packet_vs_circuit: 0,
  cp9_monotonic_vs_tod: 1,
  cp9_lww_clock_skew: 0,
  cp9_fencing_token: 0,
  cp9_stonith_gap: 1,
  cp9_safety_liveness: 0,
  cp9_bft_datacenter: 1,
  cp9_model_vs_dst: 1,
  cp9_determinism_pitfall: 0,
};

export function topicToCh9Tab(anchor: string): Ch9Tab | undefined {
  if (
    anchor === "sec_distributed_networks" ||
    anchor === "sec_distributed_queueing" ||
    anchor === "sec_distributed_sync_networks" ||
    anchor === "sidebar_distributed_tcp_udp" ||
    anchor === "sidebar_distributed_latency_utilization"
  )
    return "unreliable_networks";
  if (
    anchor === "sec_distributed_clocks" ||
    anchor === "sec_distributed_monotonic_timeofday" ||
    anchor === "sec_distributed_clocks_relying" ||
    anchor === "sec_distributed_clocks_pauses"
  )
    return "clocks_pauses";
  if (anchor === "sec_distributed_truth" || anchor === "sec_distributed_lock_fencing")
    return "quorum_fencing";
  if (
    anchor === "sec_distributed_byzantine" ||
    anchor === "sidebar_distributed_byzantine_generals" ||
    anchor === "sec_distributed_system_model"
  )
    return "byzantine_models";
  if (anchor === "sec_distributed_formal" || anchor === "sidebar_distributed_determinism")
    return "formal_dst";
  if (anchor === ch9Summary) return "synthesis";
  for (const m of ch9Missions) {
    if (ch9MissionTopics[m].includes(anchor)) return m;
  }
  return undefined;
}

// Mission 1: Unreliable Networks, TCP Limits & Adaptive Timeouts
export const netTimeoutModes = ["aggressive_fixed_tcp", "circuit_static_only", "adaptive_phi_app_ack"] as const;
export type NetTimeoutMode = (typeof netTimeoutModes)[number];
export interface UnreliableNetConfig {
  mode: NetTimeoutMode;
  appIdempotentAck: boolean;
  noisyNeighborBurst: boolean;
}
export const initialUnreliableNet: UnreliableNetConfig = {
  mode: "aggressive_fixed_tcp",
  appIdempotentAck: false,
  noisyNeighborBurst: true,
};

// Mission 2: Unreliable Clocks, TrueTime Confidence Intervals & Process Pauses
export const clockOrderModes = ["wall_clock_lww", "monotonic_plus_uncertainty"] as const;
export type ClockOrderMode = (typeof clockOrderModes)[number];
export interface ClocksPausesConfig {
  mode: ClockOrderMode;
  drainBeforeGc: boolean;
  ntpSkewAndPause: boolean;
}
export const initialClocksPauses: ClocksPausesConfig = {
  mode: "wall_clock_lww",
  drainBeforeGc: false,
  ntpSkewAndPause: true,
};

// Mission 3: Majority Quorum & Fencing Tokens
export const fencingModes = ["lease_only", "stonith_only", "monotonic_fencing_token"] as const;
export type FencingMode = (typeof fencingModes)[number];
export interface QuorumFencingConfig {
  mode: FencingMode;
  replicaHighBits: boolean;
  zombieAndDelayStorm: boolean;
}
export const initialQuorumFencing: QuorumFencingConfig = {
  mode: "lease_only",
  replicaHighBits: false,
  zombieAndDelayStorm: true,
};

// Mission 4: Byzantine Faults, Weak Lying & System Models
export const modelModes = ["sync_crash_stop", "full_bft_datacenter", "partial_sync_weak_guards"] as const;
export type ModelMode = (typeof modelModes)[number];
export interface ByzantineModelsConfig {
  mode: ModelMode;
  detectLimpingNodes: boolean;
  partitionAndSlowNic: boolean;
}
export const initialByzantineModels: ByzantineModelsConfig = {
  mode: "sync_crash_stop",
  detectLimpingNodes: false,
  partitionAndSlowNic: true,
};

// Mission 5: Formal Methods, Fault Injection & Deterministic Simulation Testing (DST)
export const verifyModes = ["spec_only_tla", "live_chaos_only", "spec_plus_dst"] as const;
export type VerifyMode = (typeof verifyModes)[number];
export interface FormalDstConfig {
  mode: VerifyMode;
  seedDeterminism: boolean;
  rareEdgeFaults: boolean;
}
export const initialFormalDst: FormalDstConfig = {
  mode: "spec_only_tla",
  seedDeterminism: false,
  rareEdgeFaults: true,
};

export interface Ch9Deployments {
  unreliable_networks: UnreliableNetConfig | null;
  clocks_pauses: ClocksPausesConfig | null;
  quorum_fencing: QuorumFencingConfig | null;
  byzantine_models: ByzantineModelsConfig | null;
  formal_dst: FormalDstConfig | null;
}

export function emptyCh9Deployments(): Ch9Deployments {
  return {
    unreliable_networks: null,
    clocks_pauses: null,
    quorum_fencing: null,
    byzantine_models: null,
    formal_dst: null,
  };
}

export interface UnreliableNetReport {
  falseDeadNodes: number;
  unknownOutcomeRisk: boolean;
  linkUtilizationPct: number;
}

export function simulateUnreliableNet(config: UnreliableNetConfig): UnreliableNetReport {
  const burst = config.noisyNeighborBurst ? 1 : 0;
  const falseDeadNodes = config.mode === "aggressive_fixed_tcp" ? 14 * burst : 0;
  const unknownOutcomeRisk = !config.appIdempotentAck;
  const linkUtilizationPct = config.mode === "circuit_static_only" ? 18 : 84;
  return { falseDeadNodes, unknownOutcomeRisk, linkUtilizationPct };
}

export function qualifiesUnreliableNet(
  config: UnreliableNetConfig,
  report = simulateUnreliableNet(config),
) {
  return (
    config.noisyNeighborBurst &&
    report.falseDeadNodes === 0 &&
    !report.unknownOutcomeRisk &&
    report.linkUtilizationPct >= 70
  );
}

export interface ClocksPausesReport {
  silentLwwDrops: number;
  timeoutJumpBugs: number;
  gcTailMs: number;
}

export function simulateClocksPauses(config: ClocksPausesConfig): ClocksPausesReport {
  const stress = config.ntpSkewAndPause ? 1 : 0;
  const silentLwwDrops = config.mode === "wall_clock_lww" ? 27 * stress : 0;
  const timeoutJumpBugs = config.mode === "wall_clock_lww" ? 9 * stress : 0;
  const gcTailMs = config.drainBeforeGc ? 18 : stress ? 1420 : 65;
  return { silentLwwDrops, timeoutJumpBugs, gcTailMs };
}

export function qualifiesClocksPauses(
  config: ClocksPausesConfig,
  report = simulateClocksPauses(config),
) {
  return (
    config.ntpSkewAndPause &&
    report.silentLwwDrops === 0 &&
    report.timeoutJumpBugs === 0 &&
    report.gcTailMs < 50
  );
}

export interface QuorumFencingReport {
  corruptedFiles: number;
  delayedPacketBlocked: boolean;
  multiReplicaSafe: boolean;
}

export function simulateQuorumFencing(config: QuorumFencingConfig): QuorumFencingReport {
  const stress = config.zombieAndDelayStorm ? 1 : 0;
  const corruptedFiles =
    config.mode === "lease_only" ? 16 * stress : config.mode === "stonith_only" ? 6 * stress : 0;
  const delayedPacketBlocked = config.mode === "monotonic_fencing_token";
  const multiReplicaSafe = config.mode === "monotonic_fencing_token" && config.replicaHighBits;
  return { corruptedFiles, delayedPacketBlocked, multiReplicaSafe };
}

export function qualifiesQuorumFencing(
  config: QuorumFencingConfig,
  report = simulateQuorumFencing(config),
) {
  return (
    config.zombieAndDelayStorm &&
    report.corruptedFiles === 0 &&
    report.delayedPacketBlocked &&
    report.multiReplicaSafe
  );
}

export interface ByzantineModelsReport {
  safetyHolds: boolean;
  overheadPct: number;
  limpingHandled: boolean;
}

export function simulateByzantineModels(config: ByzantineModelsConfig): ByzantineModelsReport {
  const safetyHolds = config.mode !== "sync_crash_stop" || !config.partitionAndSlowNic;
  const overheadPct = config.mode === "full_bft_datacenter" ? 260 : 8;
  const limpingHandled = config.detectLimpingNodes && config.mode === "partial_sync_weak_guards";
  return { safetyHolds, overheadPct, limpingHandled };
}

export function qualifiesByzantineModels(
  config: ByzantineModelsConfig,
  report = simulateByzantineModels(config),
) {
  return config.partitionAndSlowNic && report.safetyHolds && report.overheadPct <= 25 && report.limpingHandled;
}

export interface FormalDstReport {
  implBugsCaughtPct: number;
  reproducibleSeed: boolean;
  simSpeedupX: number;
}

export function simulateFormalDst(config: FormalDstConfig): FormalDstReport {
  const implBugsCaughtPct =
    config.mode === "spec_only_tla" ? 45 : config.mode === "live_chaos_only" ? 72 : config.seedDeterminism ? 98 : 80;
  const reproducibleSeed = config.mode === "spec_plus_dst" && config.seedDeterminism;
  const simSpeedupX = config.mode === "spec_plus_dst" ? 120 : 1;
  return { implBugsCaughtPct, reproducibleSeed, simSpeedupX };
}

export function qualifiesFormalDst(config: FormalDstConfig, report = simulateFormalDst(config)) {
  return (
    config.rareEdgeFaults &&
    report.implBugsCaughtPct >= 95 &&
    report.reproducibleSeed &&
    report.simSpeedupX >= 50
  );
}

export interface FaultAuditReport {
  unreliable_networks: { ready: boolean; passed: boolean; report: UnreliableNetReport };
  clocks_pauses: { ready: boolean; passed: boolean; report: ClocksPausesReport };
  quorum_fencing: { ready: boolean; passed: boolean; report: QuorumFencingReport };
  byzantine_models: { ready: boolean; passed: boolean; report: ByzantineModelsReport };
  formal_dst: { ready: boolean; passed: boolean; report: FormalDstReport };
  passed: boolean;
}

export function runFaultAudit(deployments: Ch9Deployments): FaultAuditReport {
  const nCfg: UnreliableNetConfig = { ...(deployments.unreliable_networks ?? initialUnreliableNet), noisyNeighborBurst: true };
  const cCfg: ClocksPausesConfig = { ...(deployments.clocks_pauses ?? initialClocksPauses), ntpSkewAndPause: true };
  const qCfg: QuorumFencingConfig = { ...(deployments.quorum_fencing ?? initialQuorumFencing), zombieAndDelayStorm: true };
  const bCfg: ByzantineModelsConfig = { ...(deployments.byzantine_models ?? initialByzantineModels), partitionAndSlowNic: true };
  const fCfg: FormalDstConfig = { ...(deployments.formal_dst ?? initialFormalDst), rareEdgeFaults: true };

  const nRep = simulateUnreliableNet(nCfg);
  const cRep = simulateClocksPauses(cCfg);
  const qRep = simulateQuorumFencing(qCfg);
  const bRep = simulateByzantineModels(bCfg);
  const fRep = simulateFormalDst(fCfg);

  const nPass = deployments.unreliable_networks !== null && qualifiesUnreliableNet(nCfg, nRep);
  const cPass = deployments.clocks_pauses !== null && qualifiesClocksPauses(cCfg, cRep);
  const qPass = deployments.quorum_fencing !== null && qualifiesQuorumFencing(qCfg, qRep);
  const bPass = deployments.byzantine_models !== null && qualifiesByzantineModels(bCfg, bRep);
  const fPass = deployments.formal_dst !== null && qualifiesFormalDst(fCfg, fRep);

  return {
    unreliable_networks: { ready: deployments.unreliable_networks !== null, passed: nPass, report: nRep },
    clocks_pauses: { ready: deployments.clocks_pauses !== null, passed: cPass, report: cRep },
    quorum_fencing: { ready: deployments.quorum_fencing !== null, passed: qPass, report: qRep },
    byzantine_models: { ready: deployments.byzantine_models !== null, passed: bPass, report: bRep },
    formal_dst: { ready: deployments.formal_dst !== null, passed: fPass, report: fRep },
    passed: nPass && cPass && qPass && bPass && fPass,
  };
}

export function isValidUnreliableNetConfig(v: unknown): v is UnreliableNetConfig {
  const c = v as UnreliableNetConfig;
  return (
    !!c &&
    netTimeoutModes.includes(c.mode) &&
    typeof c.appIdempotentAck === "boolean" &&
    typeof c.noisyNeighborBurst === "boolean"
  );
}
export function isValidClocksPausesConfig(v: unknown): v is ClocksPausesConfig {
  const c = v as ClocksPausesConfig;
  return (
    !!c &&
    clockOrderModes.includes(c.mode) &&
    typeof c.drainBeforeGc === "boolean" &&
    typeof c.ntpSkewAndPause === "boolean"
  );
}
export function isValidQuorumFencingConfig(v: unknown): v is QuorumFencingConfig {
  const c = v as QuorumFencingConfig;
  return (
    !!c &&
    fencingModes.includes(c.mode) &&
    typeof c.replicaHighBits === "boolean" &&
    typeof c.zombieAndDelayStorm === "boolean"
  );
}
export function isValidByzantineModelsConfig(v: unknown): v is ByzantineModelsConfig {
  const c = v as ByzantineModelsConfig;
  return (
    !!c &&
    modelModes.includes(c.mode) &&
    typeof c.detectLimpingNodes === "boolean" &&
    typeof c.partitionAndSlowNic === "boolean"
  );
}
export function isValidFormalDstConfig(v: unknown): v is FormalDstConfig {
  const c = v as FormalDstConfig;
  return (
    !!c &&
    verifyModes.includes(c.mode) &&
    typeof c.seedDeterminism === "boolean" &&
    typeof c.rareEdgeFaults === "boolean"
  );
}
