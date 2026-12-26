export type Ch12MissionId =
  | "messaging_logs"
  | "cdc_immutability"
  | "stream_uses_time"
  | "stream_joins"
  | "stream_faults";
export type Ch12Tab = Ch12MissionId | "synthesis";

export const ch12Missions: readonly Ch12MissionId[] = [
  "messaging_logs",
  "cdc_immutability",
  "stream_uses_time",
  "stream_joins",
  "stream_faults",
];
export const ch12Summary = "id351";
export const ch12Sidebars = ["sidebar_cdc_schemas", "sec_stream_ivm"] as const;

// Every Chapter 12 leaf topic (38 total) in catalog.json maps to exactly one mission.
export const ch12MissionTopics: Record<Ch12MissionId, readonly string[]> = {
  messaging_logs: [
    "id314",
    "id439",
    "id315",
    "id316",
    "sec_stream_reordering",
    "id318",
    "sec_stream_logs_vs_messaging",
    "sec_stream_log_offsets",
    "sec_stream_disk_usage",
    "id462",
    "sec_stream_replay",
  ],
  cdc_immutability: [
    "sec_stream_sync",
    "id326",
    "sec_stream_cdc_snapshot",
    "sec_stream_log_compaction",
    "sec_stream_change_api",
    "sec_stream_event_sourcing",
    "sec_stream_immutability_pros",
    "sec_stream_deriving_views",
    "sec_stream_concurrency",
    "sec_stream_immutability_limitations",
  ],
  stream_uses_time: [
    "id336",
    "id337",
    "sec_stream_mat_view",
    "id339",
    "sec_stream_actors_drpc",
    "id342",
    "id343",
    "id442",
    "id344",
  ],
  stream_joins: ["id444", "sec_stream_table_joins", "id346", "sec_stream_join_time"],
  stream_faults: [
    "id349",
    "sec_stream_atomic_commit",
    "sec_stream_idempotence",
    "sec_stream_state_fault_tolerance",
  ],
};

export const ch12LeafTopics: readonly string[] = ch12Missions.flatMap((m) => [...ch12MissionTopics[m]]);

export const ch12MissionCheckpoints: Record<Ch12MissionId, readonly string[]> = {
  messaging_logs: ["cp12_log_vs_amqp", "cp12_redelivery_dlq"],
  cdc_immutability: ["cp12_dual_write_outbox", "cp12_cdc_vs_es_compact"],
  stream_uses_time: ["cp12_event_vs_proc_time", "cp12_ivm_and_windows"],
  stream_joins: ["cp12_stream_table_join", "cp12_scd_time_join"],
  stream_faults: ["cp12_checkpoint_side_effect", "cp12_idempotent_offset"],
};

export const ch12CheckpointAnswers: Record<string, number> = {
  cp12_log_vs_amqp: 2,
  cp12_redelivery_dlq: 3,
  cp12_dual_write_outbox: 0,
  cp12_cdc_vs_es_compact: 1,
  cp12_event_vs_proc_time: 0,
  cp12_ivm_and_windows: 1,
  cp12_stream_table_join: 0,
  cp12_scd_time_join: 1,
  cp12_checkpoint_side_effect: 0,
  cp12_idempotent_offset: 1,
};

export function topicToCh12Tab(anchor: string): Ch12Tab | undefined {
  if (anchor === "sec_stream_transmit" || anchor === "sec_stream_messaging" || anchor === "sec_stream_log")
    return "messaging_logs";
  if (
    anchor === "sec_stream_databases" ||
    anchor === "sec_stream_cdc" ||
    anchor === "sec_stream_immutability" ||
    anchor === "sidebar_cdc_schemas"
  )
    return "cdc_immutability";
  if (
    anchor === "sec_stream_processing" ||
    anchor === "sec_stream_uses" ||
    anchor === "sec_stream_time" ||
    anchor === "sec_stream_ivm"
  )
    return "stream_uses_time";
  if (anchor === "sec_stream_joins") return "stream_joins";
  if (anchor === "sec_stream_fault_tolerance") return "stream_faults";
  if (anchor === ch12Summary) return "synthesis";
  for (const m of ch12Missions) {
    if (ch12MissionTopics[m].includes(anchor)) return m;
  }
  return undefined;
}

// Mission 1: Messaging Systems & Log-Based Message Brokers
export const brokerModes = ["direct_udp_webhooks", "amqp_load_balanced", "partitioned_log_broker"] as const;
export type BrokerMode = (typeof brokerModes)[number];
export interface MessagingLogsConfig {
  mode: BrokerMode;
  offsetsAndDlq: boolean;
  offlineConsumerReplay: boolean;
}
export const initialMessagingLogs: MessagingLogsConfig = {
  mode: "direct_udp_webhooks",
  offsetsAndDlq: false,
  offlineConsumerReplay: true,
};

// Mission 2: CDC, Outbox, Log Compaction & Event Sourcing Immutability
export const syncModes = ["app_dual_writes", "polling_no_snapshot", "cdc_outbox_compacted"] as const;
export type SyncMode = (typeof syncModes)[number];
export interface CdcImmutabilityConfig {
  mode: SyncMode;
  snapshotAndImmutableViews: boolean;
  concurrentUpdates: boolean;
}
export const initialCdcImmutability: CdcImmutabilityConfig = {
  mode: "app_dual_writes",
  snapshotAndImmutableViews: false,
  concurrentUpdates: true,
};

// Mission 3: Stream Uses, IVM & Event-Time Windows
export const timeModes = ["processing_time_full_refresh", "event_time_drop_stragglers", "event_time_ivm_retract"] as const;
export type TimeMode = (typeof timeModes)[number];
export interface StreamUsesTimeConfig {
  mode: TimeMode;
  threeTsClockOffset: boolean;
  backlogAndOfflineDevices: boolean;
}
export const initialStreamUsesTime: StreamUsesTimeConfig = {
  mode: "processing_time_full_refresh",
  threeTsClockOffset: false,
  backlogAndOfflineDevices: true,
};

// Mission 4: Stream Joins & Time-Dependent Dimensions (SCD)
export const joinModes = ["remote_rpc_enrichment", "latest_table_overwrite", "local_cdc_table_versioned"] as const;
export type JoinMode = (typeof joinModes)[number];
export interface StreamJoinsConfig {
  mode: JoinMode;
  windowAndScdVersion: boolean;
  taxRateMidQuarterChange: boolean;
}
export const initialStreamJoins: StreamJoinsConfig = {
  mode: "remote_rpc_enrichment",
  windowAndScdVersion: false,
  taxRateMidQuarterChange: true,
};

// Mission 5: Stream Fault Tolerance, Checkpoints & Idempotent Sinks
export const faultModes = ["at_least_once_raw_sink", "checkpoint_only_external", "barrier_tx_idempotent_offset"] as const;
export type FaultMode = (typeof faultModes)[number];
export interface StreamFaultsConfig {
  mode: FaultMode;
  durableStateChangelog: boolean;
  workerCrashDuringReplay: boolean;
}
export const initialStreamFaults: StreamFaultsConfig = {
  mode: "at_least_once_raw_sink",
  durableStateChangelog: false,
  workerCrashDuringReplay: true,
};

export interface Ch12Deployments {
  messaging_logs: MessagingLogsConfig | null;
  cdc_immutability: CdcImmutabilityConfig | null;
  stream_uses_time: StreamUsesTimeConfig | null;
  stream_joins: StreamJoinsConfig | null;
  stream_faults: StreamFaultsConfig | null;
}

export function emptyCh12Deployments(): Ch12Deployments {
  return {
    messaging_logs: null,
    cdc_immutability: null,
    stream_uses_time: null,
    stream_joins: null,
    stream_faults: null,
  };
}

export interface MessagingLogsReport {
  reorderedOrLost: number;
  replayablePartitions: boolean;
  slowConsumerIsolated: boolean;
}

export function simulateMessagingLogs(config: MessagingLogsConfig): MessagingLogsReport {
  const burst = config.offlineConsumerReplay ? 1 : 0;
  const reorderedOrLost =
    config.mode === "direct_udp_webhooks"
      ? 42 * burst
      : config.mode === "amqp_load_balanced"
        ? 11 * burst
        : config.offsetsAndDlq
          ? 0
          : 5 * burst;
  const replayablePartitions = config.mode === "partitioned_log_broker";
  const slowConsumerIsolated = config.mode === "partitioned_log_broker" && config.offsetsAndDlq;
  return { reorderedOrLost, replayablePartitions, slowConsumerIsolated };
}

export function qualifiesMessagingLogs(
  config: MessagingLogsConfig,
  report = simulateMessagingLogs(config),
) {
  return (
    config.offlineConsumerReplay &&
    report.reorderedOrLost === 0 &&
    report.replayablePartitions &&
    report.slowConsumerIsolated
  );
}

export interface CdcImmutabilityReport {
  divergentKeys: number;
  schemaDecoupledOutbox: boolean;
  fullHistoryReplayOk: boolean;
}

export function simulateCdcImmutability(config: CdcImmutabilityConfig): CdcImmutabilityReport {
  const race = config.concurrentUpdates ? 1 : 0;
  const divergentKeys =
    config.mode === "app_dual_writes"
      ? 18 * race
      : config.mode === "polling_no_snapshot"
        ? 9 * race
        : config.snapshotAndImmutableViews
          ? 0
          : 4 * race;
  const schemaDecoupledOutbox = config.mode === "cdc_outbox_compacted";
  const fullHistoryReplayOk = config.mode === "cdc_outbox_compacted" && config.snapshotAndImmutableViews;
  return { divergentKeys, schemaDecoupledOutbox, fullHistoryReplayOk };
}

export function qualifiesCdcImmutability(
  config: CdcImmutabilityConfig,
  report = simulateCdcImmutability(config),
) {
  return (
    config.concurrentUpdates &&
    report.divergentKeys === 0 &&
    report.schemaDecoupledOutbox &&
    report.fullHistoryReplayOk
  );
}

export interface StreamUsesTimeReport {
  phantomSpikePct: number;
  ivmDeltaUpdate: boolean;
  stragglerAccurate: boolean;
}

export function simulateStreamUsesTime(config: StreamUsesTimeConfig): StreamUsesTimeReport {
  const lag = config.backlogAndOfflineDevices ? 1 : 0;
  const phantomSpikePct =
    config.mode === "processing_time_full_refresh"
      ? 240 * lag
      : config.threeTsClockOffset
        ? 0
        : 28 * lag;
  const ivmDeltaUpdate = config.mode === "event_time_ivm_retract";
  const stragglerAccurate = config.mode === "event_time_ivm_retract" && config.threeTsClockOffset;
  return { phantomSpikePct, ivmDeltaUpdate, stragglerAccurate };
}

export function qualifiesStreamUsesTime(
  config: StreamUsesTimeConfig,
  report = simulateStreamUsesTime(config),
) {
  return (
    config.backlogAndOfflineDevices &&
    report.phantomSpikePct === 0 &&
    report.ivmDeltaUpdate &&
    report.stragglerAccurate
  );
}

export interface StreamJoinsReport {
  joinThroughputKps: number;
  deterministicTaxReplay: boolean;
  localStateEnriched: boolean;
}

export function simulateStreamJoins(config: StreamJoinsConfig): StreamJoinsReport {
  const change = config.taxRateMidQuarterChange ? 1 : 0;
  const joinThroughputKps = config.mode === "remote_rpc_enrichment" ? 3 : config.mode === "latest_table_overwrite" ? 82 : 96;
  const deterministicTaxReplay =
    config.mode === "local_cdc_table_versioned" && (config.windowAndScdVersion || change === 0);
  const localStateEnriched = config.mode !== "remote_rpc_enrichment";
  return { joinThroughputKps, deterministicTaxReplay, localStateEnriched };
}

export function qualifiesStreamJoins(config: StreamJoinsConfig, report = simulateStreamJoins(config)) {
  return (
    config.taxRateMidQuarterChange &&
    report.joinThroughputKps >= 80 &&
    report.deterministicTaxReplay &&
    report.localStateEnriched
  );
}

export interface StreamFaultsReport {
  duplicateSideEffects: number;
  stateRebuiltCleanly: boolean;
  effectivelyOnceOk: boolean;
}

export function simulateStreamFaults(config: StreamFaultsConfig): StreamFaultsReport {
  const crash = config.workerCrashDuringReplay ? 1 : 0;
  const duplicateSideEffects =
    config.mode === "at_least_once_raw_sink"
      ? 14 * crash
      : config.mode === "checkpoint_only_external"
        ? 6 * crash
        : 0;
  const stateRebuiltCleanly = config.durableStateChangelog && config.mode === "barrier_tx_idempotent_offset";
  const effectivelyOnceOk = duplicateSideEffects === 0 && stateRebuiltCleanly;
  return { duplicateSideEffects, stateRebuiltCleanly, effectivelyOnceOk };
}

export function qualifiesStreamFaults(config: StreamFaultsConfig, report = simulateStreamFaults(config)) {
  return (
    config.workerCrashDuringReplay &&
    report.duplicateSideEffects === 0 &&
    report.stateRebuiltCleanly &&
    report.effectivelyOnceOk
  );
}

export interface StreamAuditReport {
  messaging_logs: { ready: boolean; passed: boolean; report: MessagingLogsReport };
  cdc_immutability: { ready: boolean; passed: boolean; report: CdcImmutabilityReport };
  stream_uses_time: { ready: boolean; passed: boolean; report: StreamUsesTimeReport };
  stream_joins: { ready: boolean; passed: boolean; report: StreamJoinsReport };
  stream_faults: { ready: boolean; passed: boolean; report: StreamFaultsReport };
  passed: boolean;
}

export function runStreamAudit(deployments: Ch12Deployments): StreamAuditReport {
  const mCfg: MessagingLogsConfig = { ...(deployments.messaging_logs ?? initialMessagingLogs), offlineConsumerReplay: true };
  const cCfg: CdcImmutabilityConfig = { ...(deployments.cdc_immutability ?? initialCdcImmutability), concurrentUpdates: true };
  const tCfg: StreamUsesTimeConfig = { ...(deployments.stream_uses_time ?? initialStreamUsesTime), backlogAndOfflineDevices: true };
  const jCfg: StreamJoinsConfig = { ...(deployments.stream_joins ?? initialStreamJoins), taxRateMidQuarterChange: true };
  const fCfg: StreamFaultsConfig = { ...(deployments.stream_faults ?? initialStreamFaults), workerCrashDuringReplay: true };

  const mRep = simulateMessagingLogs(mCfg);
  const cRep = simulateCdcImmutability(cCfg);
  const tRep = simulateStreamUsesTime(tCfg);
  const jRep = simulateStreamJoins(jCfg);
  const fRep = simulateStreamFaults(fCfg);

  const mPass = deployments.messaging_logs !== null && qualifiesMessagingLogs(mCfg, mRep);
  const cPass = deployments.cdc_immutability !== null && qualifiesCdcImmutability(cCfg, cRep);
  const tPass = deployments.stream_uses_time !== null && qualifiesStreamUsesTime(tCfg, tRep);
  const jPass = deployments.stream_joins !== null && qualifiesStreamJoins(jCfg, jRep);
  const fPass = deployments.stream_faults !== null && qualifiesStreamFaults(fCfg, fRep);

  return {
    messaging_logs: { ready: deployments.messaging_logs !== null, passed: mPass, report: mRep },
    cdc_immutability: { ready: deployments.cdc_immutability !== null, passed: cPass, report: cRep },
    stream_uses_time: { ready: deployments.stream_uses_time !== null, passed: tPass, report: tRep },
    stream_joins: { ready: deployments.stream_joins !== null, passed: jPass, report: jRep },
    stream_faults: { ready: deployments.stream_faults !== null, passed: fPass, report: fRep },
    passed: mPass && cPass && tPass && jPass && fPass,
  };
}

export function isValidMessagingLogsConfig(v: unknown): v is MessagingLogsConfig {
  const c = v as MessagingLogsConfig;
  return (
    Boolean(c) &&
    brokerModes.includes(c.mode) &&
    typeof c.offsetsAndDlq === "boolean" &&
    typeof c.offlineConsumerReplay === "boolean"
  );
}

export function isValidCdcImmutabilityConfig(v: unknown): v is CdcImmutabilityConfig {
  const c = v as CdcImmutabilityConfig;
  return (
    Boolean(c) &&
    syncModes.includes(c.mode) &&
    typeof c.snapshotAndImmutableViews === "boolean" &&
    typeof c.concurrentUpdates === "boolean"
  );
}

export function isValidStreamUsesTimeConfig(v: unknown): v is StreamUsesTimeConfig {
  const c = v as StreamUsesTimeConfig;
  return (
    Boolean(c) &&
    timeModes.includes(c.mode) &&
    typeof c.threeTsClockOffset === "boolean" &&
    typeof c.backlogAndOfflineDevices === "boolean"
  );
}

export function isValidStreamJoinsConfig(v: unknown): v is StreamJoinsConfig {
  const c = v as StreamJoinsConfig;
  return (
    Boolean(c) &&
    joinModes.includes(c.mode) &&
    typeof c.windowAndScdVersion === "boolean" &&
    typeof c.taxRateMidQuarterChange === "boolean"
  );
}

export function isValidStreamFaultsConfig(v: unknown): v is StreamFaultsConfig {
  const c = v as StreamFaultsConfig;
  return (
    Boolean(c) &&
    faultModes.includes(c.mode) &&
    typeof c.durableStateChangelog === "boolean" &&
    typeof c.workerCrashDuringReplay === "boolean"
  );
}
