export type Ch11MissionId = "unix_storage" | "orchestration_faults" | "dataflow_shuffle" | "batch_serving";
export type Ch11Tab = Ch11MissionId | "synthesis";

export const ch11Missions: readonly Ch11MissionId[] = [
  "unix_storage",
  "orchestration_faults",
  "dataflow_shuffle",
  "batch_serving",
];
export const ch11Summary = "id310";
export const ch11Sidebars = [
  "sidebar_shared_nothing",
  "sec_map_reduce_functional",
  "sec_batch_sql_cdwh",
] as const;

// Every Chapter 11 leaf topic (18 total) in catalog.json maps to exactly one mission.
export const ch11MissionTopics: Record<Ch11MissionId, readonly string[]> = {
  unix_storage: ["sec_batch_log_analysis", "sec_batch_custom_program", "id292", "sec_batch_dfs", "id295"],
  orchestration_faults: ["id297", "sec_batch_workflows", "id299"],
  dataflow_shuffle: [
    "sec_batch_mapreduce",
    "sec_batch_dataflow",
    "sec_shuffle",
    "sec_batch_join",
    "sec_batch_query_lanauges",
    "id305",
  ],
  batch_serving: ["sec_batch_etl_usage", "sec_batch_olap", "id308", "sec_batch_serving_derived"],
};

export const ch11LeafTopics: readonly string[] = ch11Missions.flatMap((m) => [...ch11MissionTopics[m]]);

export const ch11MissionCheckpoints: Record<Ch11MissionId, readonly string[]> = {
  unix_storage: ["cp11_sort_vs_hash", "cp11_object_vs_dfs"],
  orchestration_faults: ["cp11_gang_vs_heuristic", "cp11_spot_recovery"],
  dataflow_shuffle: ["cp11_shuffle_secondary_sort", "cp11_pandas_vs_spark_df"],
  batch_serving: ["cp11_direct_db_write", "cp11_serving_derived"],
};

export const ch11CheckpointAnswers: Record<string, number> = {
  cp11_sort_vs_hash: 0,
  cp11_object_vs_dfs: 1,
  cp11_gang_vs_heuristic: 0,
  cp11_spot_recovery: 1,
  cp11_shuffle_secondary_sort: 0,
  cp11_pandas_vs_spark_df: 1,
  cp11_direct_db_write: 0,
  cp11_serving_derived: 1,
};

export function topicToCh11Tab(anchor: string): Ch11Tab | undefined {
  if (
    anchor === "sec_batch_unix" ||
    anchor === "sec_batch_distributed" ||
    anchor === "sidebar_shared_nothing"
  )
    return "unix_storage";
  if (anchor === "id296") return "orchestration_faults";
  if (
    anchor === "id437" ||
    anchor === "sec_map_reduce_functional" ||
    anchor === "sec_batch_sql_cdwh"
  )
    return "dataflow_shuffle";
  if (anchor === "sec_batch_output") return "batch_serving";
  if (anchor === ch11Summary) return "synthesis";
  for (const m of ch11Missions) {
    if (ch11MissionTopics[m].includes(anchor)) return m;
  }
  return undefined;
}

// Mission 1: Unix External Sort & Cloud Object Storage / DFS
export const batchStorageModes = ["in_memory_local_nas", "dfs_fixed_colocated", "ext_sort_object_store"] as const;
export type BatchStorageMode = (typeof batchStorageModes)[number];
export interface UnixStorageConfig {
  mode: BatchStorageMode;
  immutableTimeTravel: boolean;
  exceedsRamDataset: boolean;
}
export const initialUnixStorage: UnixStorageConfig = {
  mode: "in_memory_local_nas",
  immutableTimeTravel: false,
  exceedsRamDataset: true,
};

// Mission 2: Distributed Job Orchestration, Workflow DAGs & Spot Fault Tolerance
export const orchModes = ["gang_whole_job_retry", "manual_cron_dfs", "dag_heuristic_lineage"] as const;
export type OrchMode = (typeof orchModes)[number];
export interface OrchestrationConfig {
  mode: OrchMode;
  cgroupsAndTaskRetry: boolean;
  spotPreemptionBurst: boolean;
}
export const initialOrchestration: OrchestrationConfig = {
  mode: "gang_whole_job_retry",
  cgroupsAndTaskRetry: false,
  spotPreemptionBurst: true,
};

// Mission 3: Dataflow Engines, Shuffle, Sort-Merge Join & SQL/DataFrames
export const batchEngineModes = ["raw_mapreduce_jobs", "eager_single_pandas", "dataflow_sql_df"] as const;
export type BatchEngineMode = (typeof batchEngineModes)[number];
export interface DataflowShuffleConfig {
  mode: BatchEngineMode;
  secondarySortMerge: boolean;
  petabyteJoinLoad: boolean;
}
export const initialDataflowShuffle: DataflowShuffleConfig = {
  mode: "raw_mapreduce_jobs",
  secondarySortMerge: false,
  petabyteJoinLoad: true,
};

// Mission 4: Batch Use Cases (ETL, Lakehouse OLAP, ML/LLM) & Serving Derived Data
export const serveDerivedModes = ["direct_row_db_writes", "unbuffered_stream_no_commit", "dmz_stream_or_bulk_sst"] as const;
export type ServeDerivedMode = (typeof serveDerivedModes)[number];
export interface BatchServingConfig {
  mode: ServeDerivedMode;
  atomicSwapOrNotify: boolean;
  liveTrafficPeak: boolean;
}
export const initialBatchServing: BatchServingConfig = {
  mode: "direct_row_db_writes",
  atomicSwapOrNotify: false,
  liveTrafficPeak: true,
};

export interface Ch11Deployments {
  unix_storage: UnixStorageConfig | null;
  orchestration_faults: OrchestrationConfig | null;
  dataflow_shuffle: DataflowShuffleConfig | null;
  batch_serving: BatchServingConfig | null;
}

export function emptyCh11Deployments(): Ch11Deployments {
  return {
    unix_storage: null,
    orchestration_faults: null,
    dataflow_shuffle: null,
    batch_serving: null,
  };
}

export interface UnixStorageReport {
  oomCrashes: number;
  elasticComputeScale: boolean;
  humanFaultRollback: boolean;
}

export function simulateUnixStorage(config: UnixStorageConfig): UnixStorageReport {
  const big = config.exceedsRamDataset ? 1 : 0;
  const oomCrashes = config.mode === "in_memory_local_nas" ? 8 * big : 0;
  const elasticComputeScale = config.mode === "ext_sort_object_store";
  const humanFaultRollback = config.immutableTimeTravel && config.mode !== "in_memory_local_nas";
  return { oomCrashes, elasticComputeScale, humanFaultRollback };
}

export function qualifiesUnixStorage(config: UnixStorageConfig, report = simulateUnixStorage(config)) {
  return (
    config.exceedsRamDataset &&
    report.oomCrashes === 0 &&
    report.elasticComputeScale &&
    report.humanFaultRollback
  );
}

export interface OrchestrationReport {
  clusterUtilPct: number;
  wastedRecomputePct: number;
  dagAutoRecovery: boolean;
}

export function simulateOrchestration(config: OrchestrationConfig): OrchestrationReport {
  const spot = config.spotPreemptionBurst ? 1 : 0;
  const clusterUtilPct = config.mode === "gang_whole_job_retry" ? 41 : config.mode === "manual_cron_dfs" ? 64 : 88;
  const wastedRecomputePct =
    config.mode === "gang_whole_job_retry"
      ? 72 * spot
      : config.cgroupsAndTaskRetry && config.mode === "dag_heuristic_lineage"
        ? 6 * spot
        : 38 * spot;
  const dagAutoRecovery = config.mode === "dag_heuristic_lineage" && config.cgroupsAndTaskRetry;
  return { clusterUtilPct, wastedRecomputePct, dagAutoRecovery };
}

export function qualifiesOrchestration(
  config: OrchestrationConfig,
  report = simulateOrchestration(config),
) {
  return (
    config.spotPreemptionBurst &&
    report.clusterUtilPct >= 80 &&
    report.wastedRecomputePct <= 10 &&
    report.dagAutoRecovery
  );
}

export interface DataflowShuffleReport {
  jobDurationMin: number;
  reducerRamPerKeyOk: boolean;
  optimizerPipelined: boolean;
}

export function simulateDataflowShuffle(config: DataflowShuffleConfig): DataflowShuffleReport {
  const big = config.petabyteJoinLoad ? 1 : 0;
  const jobDurationMin =
    config.mode === "eager_single_pandas"
      ? 999 * big + 20
      : config.mode === "raw_mapreduce_jobs"
        ? 170 * big + 15
        : config.secondarySortMerge
          ? 24 * big + 4
          : 78 * big + 8;
  const reducerRamPerKeyOk = config.secondarySortMerge && config.mode !== "eager_single_pandas";
  const optimizerPipelined = config.mode === "dataflow_sql_df";
  return { jobDurationMin, reducerRamPerKeyOk, optimizerPipelined };
}

export function qualifiesDataflowShuffle(
  config: DataflowShuffleConfig,
  report = simulateDataflowShuffle(config),
) {
  return (
    config.petabyteJoinLoad &&
    report.jobDurationMin <= 35 &&
    report.reducerRamPerKeyOk &&
    report.optimizerPipelined
  );
}

export interface BatchServingReport {
  prodDbP99Ms: number;
  partialVisibleLeaks: number;
  dmzIsolated: boolean;
}

export function simulateBatchServing(config: BatchServingConfig): BatchServingReport {
  const peak = config.liveTrafficPeak ? 1 : 0;
  const prodDbP99Ms =
    config.mode === "direct_row_db_writes" ? 640 * peak + 40 : 18 * peak + 6;
  const partialVisibleLeaks =
    config.mode === "direct_row_db_writes"
      ? 19 * peak
      : config.atomicSwapOrNotify && config.mode === "dmz_stream_or_bulk_sst"
        ? 0
        : 11 * peak;
  const dmzIsolated = config.mode === "dmz_stream_or_bulk_sst";
  return { prodDbP99Ms, partialVisibleLeaks, dmzIsolated };
}

export function qualifiesBatchServing(
  config: BatchServingConfig,
  report = simulateBatchServing(config),
) {
  return (
    config.liveTrafficPeak &&
    report.prodDbP99Ms < 40 &&
    report.partialVisibleLeaks === 0 &&
    report.dmzIsolated
  );
}

export interface BatchAuditReport {
  unix_storage: { ready: boolean; passed: boolean; report: UnixStorageReport };
  orchestration_faults: { ready: boolean; passed: boolean; report: OrchestrationReport };
  dataflow_shuffle: { ready: boolean; passed: boolean; report: DataflowShuffleReport };
  batch_serving: { ready: boolean; passed: boolean; report: BatchServingReport };
  passed: boolean;
}

export function runBatchAudit(deployments: Ch11Deployments): BatchAuditReport {
  const uCfg: UnixStorageConfig = { ...(deployments.unix_storage ?? initialUnixStorage), exceedsRamDataset: true };
  const oCfg: OrchestrationConfig = { ...(deployments.orchestration_faults ?? initialOrchestration), spotPreemptionBurst: true };
  const dCfg: DataflowShuffleConfig = { ...(deployments.dataflow_shuffle ?? initialDataflowShuffle), petabyteJoinLoad: true };
  const sCfg: BatchServingConfig = { ...(deployments.batch_serving ?? initialBatchServing), liveTrafficPeak: true };

  const uRep = simulateUnixStorage(uCfg);
  const oRep = simulateOrchestration(oCfg);
  const dRep = simulateDataflowShuffle(dCfg);
  const sRep = simulateBatchServing(sCfg);

  const uPass = deployments.unix_storage !== null && qualifiesUnixStorage(uCfg, uRep);
  const oPass = deployments.orchestration_faults !== null && qualifiesOrchestration(oCfg, oRep);
  const dPass = deployments.dataflow_shuffle !== null && qualifiesDataflowShuffle(dCfg, dRep);
  const sPass = deployments.batch_serving !== null && qualifiesBatchServing(sCfg, sRep);

  return {
    unix_storage: { ready: deployments.unix_storage !== null, passed: uPass, report: uRep },
    orchestration_faults: { ready: deployments.orchestration_faults !== null, passed: oPass, report: oRep },
    dataflow_shuffle: { ready: deployments.dataflow_shuffle !== null, passed: dPass, report: dRep },
    batch_serving: { ready: deployments.batch_serving !== null, passed: sPass, report: sRep },
    passed: uPass && oPass && dPass && sPass,
  };
}

export function isValidUnixStorageConfig(v: unknown): v is UnixStorageConfig {
  const c = v as UnixStorageConfig;
  return (
    !!c &&
    batchStorageModes.includes(c.mode) &&
    typeof c.immutableTimeTravel === "boolean" &&
    typeof c.exceedsRamDataset === "boolean"
  );
}
export function isValidOrchestrationConfig(v: unknown): v is OrchestrationConfig {
  const c = v as OrchestrationConfig;
  return (
    !!c &&
    orchModes.includes(c.mode) &&
    typeof c.cgroupsAndTaskRetry === "boolean" &&
    typeof c.spotPreemptionBurst === "boolean"
  );
}
export function isValidDataflowShuffleConfig(v: unknown): v is DataflowShuffleConfig {
  const c = v as DataflowShuffleConfig;
  return (
    !!c &&
    batchEngineModes.includes(c.mode) &&
    typeof c.secondarySortMerge === "boolean" &&
    typeof c.petabyteJoinLoad === "boolean"
  );
}
export function isValidBatchServingConfig(v: unknown): v is BatchServingConfig {
  const c = v as BatchServingConfig;
  return (
    !!c &&
    serveDerivedModes.includes(c.mode) &&
    typeof c.atomicSwapOrNotify === "boolean" &&
    typeof c.liveTrafficPeak === "boolean"
  );
}
