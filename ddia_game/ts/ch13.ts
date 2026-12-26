export type Ch13MissionId =
  | "integration_unify"
  | "unbundling_dataflow"
  | "observing_state"
  | "e2e_constraints"
  | "trust_verify";
export type Ch13Tab = Ch13MissionId | "synthesis";

export const ch13Missions: readonly Ch13MissionId[] = [
  "integration_unify",
  "unbundling_dataflow",
  "observing_state",
  "e2e_constraints",
  "trust_verify",
];
export const ch13Summary = "id595";
export const ch13Sidebars = ["sidebar_railway_gauges"] as const;

// Every Chapter 13 leaf topic (37 total) in catalog.json maps to exactly one mission.
export const ch13MissionTopics: Record<Ch13MissionId, readonly string[]> = {
  integration_unify: [
    "id448",
    "sec_future_derived_vs_transactions",
    "id450",
    "sec_future_capture_causality",
    "id452",
    "sec_future_reprocessing",
    "id356",
  ],
  unbundling_dataflow: [
    "id358",
    "id359",
    "sec_future_unbundling_favor",
    "id361",
    "sec_future_dataflow_derivation",
    "id363",
    "id455",
    "id364",
  ],
  observing_state: [
    "id456",
    "id366",
    "id367",
    "id368",
    "sec_future_read_events",
    "sec_future_unbundled_multi_shard",
  ],
  e2e_constraints: [
    "id372",
    "id373",
    "id374",
    "sec_future_e2e_argument",
    "id376",
    "id377",
    "sec_future_uniqueness_log",
    "id379",
    "id381",
    "id382",
    "id458",
  ],
  trust_verify: ["id384", "id385", "id386", "id459", "id387"],
};

export const ch13LeafTopics: readonly string[] = ch13Missions.flatMap((m) => [...ch13MissionTopics[m]]);

export const ch13MissionCheckpoints: Record<Ch13MissionId, readonly string[]> = {
  integration_unify: ["cp13_kappa_vs_lambda", "cp13_causality_gradual_mig"],
  unbundling_dataflow: ["cp13_unbundling_vs_federation", "cp13_stream_vs_rpc"],
  observing_state: ["cp13_write_read_boundary", "cp13_reads_as_events"],
  e2e_constraints: ["cp13_e2e_request_id", "cp13_timeliness_vs_integrity"],
  trust_verify: ["cp13_coordination_avoidance", "cp13_trust_but_verify"],
};

export const ch13CheckpointAnswers: Record<string, number> = {
  cp13_kappa_vs_lambda: 0,
  cp13_causality_gradual_mig: 1,
  cp13_unbundling_vs_federation: 0,
  cp13_stream_vs_rpc: 1,
  cp13_write_read_boundary: 3,
  cp13_reads_as_events: 2,
  cp13_e2e_request_id: 0,
  cp13_timeliness_vs_integrity: 1,
  cp13_coordination_avoidance: 0,
  cp13_trust_but_verify: 1,
};

export function topicToCh13Tab(anchor: string): Ch13Tab | undefined {
  if (
    anchor === "sec_future_integration" ||
    anchor === "id447" ||
    anchor === "sec_future_batch_streaming" ||
    anchor === "sidebar_railway_gauges"
  )
    return "integration_unify";
  if (anchor === "sec_future_unbundling" || anchor === "id453" || anchor === "sec_future_dataflow")
    return "unbundling_dataflow";
  if (anchor === "sec_future_observing") return "observing_state";
  if (
    anchor === "sec_future_correctness" ||
    anchor === "sec_future_end_to_end" ||
    anchor === "sec_future_constraints" ||
    anchor === "sec_future_integrity"
  )
    return "e2e_constraints";
  if (anchor === "sec_future_verification") return "trust_verify";
  if (anchor === ch13Summary) return "synthesis";
  for (const m of ch13Missions) {
    if (ch13MissionTopics[m].includes(anchor)) return m;
  }
  return undefined;
}

// Mission 1: Data Integration, Causal Order & Kappa Unification
export const unifyModes = ["xa_2pc_everywhere", "dual_lambda_pipelines", "kappa_derived_views"] as const;
export type UnifyMode = (typeof unifyModes)[number];
export interface IntegrationUnifyConfig {
  mode: UnifyMode;
  sideBySideMigration: boolean;
  schemaEvolutionWave: boolean;
}
export const initialIntegrationUnify: IntegrationUnifyConfig = {
  mode: "xa_2pc_everywhere",
  sideBySideMigration: false,
  schemaEvolutionWave: true,
};

// Mission 2: Unbundling Databases & Dataflow Application Design
export const unbundleModes = ["synchronous_rpc_mesh", "read_only_federation", "unbundled_dataflow_join"] as const;
export type UnbundleMode = (typeof unbundleModes)[number];
export interface UnbundlingDataflowConfig {
  mode: UnbundleMode;
  localStreamTableJoin: boolean;
  fxServiceBrownout: boolean;
}
export const initialUnbundlingDataflow: UnbundlingDataflowConfig = {
  mode: "synchronous_rpc_mesh",
  localStreamTableJoin: false,
  fxServiceBrownout: true,
};

// Mission 3: Observing Derived State, Offline Clients & Reads as Events
export const observeModes = ["stateless_poll_only", "push_without_read_log", "e2e_push_and_read_events"] as const;
export type ObserveMode = (typeof observeModes)[number];
export interface ObservingStateConfig {
  mode: ObserveMode;
  offlineOffsetSync: boolean;
  mobileDisconnectStorm: boolean;
}
export const initialObservingState: ObservingStateConfig = {
  mode: "stateless_poll_only",
  offlineOffsetSync: false,
  mobileDisconnectStorm: true,
};

// Mission 4: End-to-End Correctness, Multishard Dataflow & Timeliness vs Integrity
export const e2eModes = ["tcp_2pc_no_req_id", "blocking_multishard_2pc", "e2e_req_id_dataflow"] as const;
export type E2eMode = (typeof e2eModes)[number];
export interface E2eConstraintsConfig {
  mode: E2eMode;
  compensatingPolicy: boolean;
  clientRetryAndPartition: boolean;
}
export const initialE2eConstraints: E2eConstraintsConfig = {
  mode: "tcp_2pc_no_req_id",
  compensatingPolicy: false,
  clientRetryAndPartition: true,
};

// Mission 5: Trust, but Verify — Self-Auditing & Cryptographic Proofs
export const verifyModes = ["blind_trust_mutable_db", "manual_spot_checks", "self_auditing_merkle_log"] as const;
export type VerifyMode = (typeof verifyModes)[number];
export interface TrustVerifyConfig {
  mode: VerifyMode;
  e2eAuditAndRestoreTest: boolean;
  silentBitRotOrBug: boolean;
}
export const initialTrustVerify: TrustVerifyConfig = {
  mode: "blind_trust_mutable_db",
  e2eAuditAndRestoreTest: false,
  silentBitRotOrBug: true,
};

export interface Ch13Deployments {
  integration_unify: IntegrationUnifyConfig | null;
  unbundling_dataflow: UnbundlingDataflowConfig | null;
  observing_state: ObservingStateConfig | null;
  e2e_constraints: E2eConstraintsConfig | null;
  trust_verify: TrustVerifyConfig | null;
}

export function emptyCh13Deployments(): Ch13Deployments {
  return {
    integration_unify: null,
    unbundling_dataflow: null,
    observing_state: null,
    e2e_constraints: null,
    trust_verify: null,
  };
}

export interface IntegrationUnifyReport {
  logicCodebases: number;
  reversibleZeroDowntime: boolean;
  causalDrift: number;
}

export function simulateIntegrationUnify(config: IntegrationUnifyConfig): IntegrationUnifyReport {
  const wave = config.schemaEvolutionWave ? 1 : 0;
  const logicCodebases = config.mode === "dual_lambda_pipelines" ? 2 : 1;
  const causalDrift =
    config.mode === "xa_2pc_everywhere"
      ? 9 * wave
      : config.mode === "dual_lambda_pipelines"
        ? 6 * wave
        : config.sideBySideMigration
          ? 0
          : 3 * wave;
  const reversibleZeroDowntime = config.mode === "kappa_derived_views" && config.sideBySideMigration;
  return { logicCodebases, reversibleZeroDowntime, causalDrift };
}

export function qualifiesIntegrationUnify(
  config: IntegrationUnifyConfig,
  report = simulateIntegrationUnify(config),
) {
  return (
    config.schemaEvolutionWave &&
    report.logicCodebases === 1 &&
    report.causalDrift === 0 &&
    report.reversibleZeroDowntime
  );
}

export interface UnbundlingDataflowReport {
  checkoutP99Ms: number;
  faultContained: boolean;
  writeSyncDecoupled: boolean;
}

export function simulateUnbundlingDataflow(config: UnbundlingDataflowConfig): UnbundlingDataflowReport {
  const brownout = config.fxServiceBrownout ? 1 : 0;
  const checkoutP99Ms =
    config.mode === "synchronous_rpc_mesh"
      ? 920 * brownout + 45
      : config.mode === "read_only_federation"
        ? 410 * brownout + 30
        : config.localStreamTableJoin
          ? 14 * brownout + 5
          : 180 * brownout + 20;
  const faultContained = config.mode === "unbundled_dataflow_join" && config.localStreamTableJoin;
  const writeSyncDecoupled = config.mode === "unbundled_dataflow_join";
  return { checkoutP99Ms, faultContained, writeSyncDecoupled };
}

export function qualifiesUnbundlingDataflow(
  config: UnbundlingDataflowConfig,
  report = simulateUnbundlingDataflow(config),
) {
  return (
    config.fxServiceBrownout &&
    report.checkoutP99Ms < 30 &&
    report.faultContained &&
    report.writeSyncDecoupled
  );
}

export interface ObservingStateReport {
  staleUiSeconds: number;
  offlineResumeOk: boolean;
  readProvenanceLogged: boolean;
}

export function simulateObservingState(config: ObservingStateConfig): ObservingStateReport {
  const storm = config.mobileDisconnectStorm ? 1 : 0;
  const staleUiSeconds =
    config.mode === "stateless_poll_only" ? 45 * storm + 5 : config.offlineOffsetSync ? 1 : 18 * storm + 2;
  const offlineResumeOk = config.offlineOffsetSync && config.mode !== "stateless_poll_only";
  const readProvenanceLogged = config.mode === "e2e_push_and_read_events";
  return { staleUiSeconds, offlineResumeOk, readProvenanceLogged };
}

export function qualifiesObservingState(
  config: ObservingStateConfig,
  report = simulateObservingState(config),
) {
  return (
    config.mobileDisconnectStorm &&
    report.staleUiSeconds <= 2 &&
    report.offlineResumeOk &&
    report.readProvenanceLogged
  );
}

export interface E2eConstraintsReport {
  doubleTransfers: number;
  integrityPreserved: boolean;
  multiRegionAvailable: boolean;
}

export function simulateE2eConstraints(config: E2eConstraintsConfig): E2eConstraintsReport {
  const fault = config.clientRetryAndPartition ? 1 : 0;
  const doubleTransfers = config.mode === "tcp_2pc_no_req_id" ? 12 * fault : 0;
  const integrityPreserved = doubleTransfers === 0 && config.mode === "e2e_req_id_dataflow";
  const multiRegionAvailable = config.mode === "e2e_req_id_dataflow" && config.compensatingPolicy;
  return { doubleTransfers, integrityPreserved, multiRegionAvailable };
}

export function qualifiesE2eConstraints(
  config: E2eConstraintsConfig,
  report = simulateE2eConstraints(config),
) {
  return (
    config.clientRetryAndPartition &&
    report.doubleTransfers === 0 &&
    report.integrityPreserved &&
    report.multiRegionAvailable
  );
}

export interface TrustVerifyReport {
  undetectedCorruptions: number;
  deterministicAuditOk: boolean;
  merkleTamperEvident: boolean;
}

export function simulateTrustVerify(config: TrustVerifyConfig): TrustVerifyReport {
  const rot = config.silentBitRotOrBug ? 1 : 0;
  const undetectedCorruptions =
    config.mode === "blind_trust_mutable_db"
      ? 15 * rot
      : config.mode === "manual_spot_checks"
        ? 5 * rot
        : config.e2eAuditAndRestoreTest
          ? 0
          : 2 * rot;
  const deterministicAuditOk = config.mode === "self_auditing_merkle_log" && config.e2eAuditAndRestoreTest;
  const merkleTamperEvident = config.mode === "self_auditing_merkle_log";
  return { undetectedCorruptions, deterministicAuditOk, merkleTamperEvident };
}

export function qualifiesTrustVerify(config: TrustVerifyConfig, report = simulateTrustVerify(config)) {
  return (
    config.silentBitRotOrBug &&
    report.undetectedCorruptions === 0 &&
    report.deterministicAuditOk &&
    report.merkleTamperEvident
  );
}

export interface PhilosophyAuditReport {
  integration_unify: { ready: boolean; passed: boolean; report: IntegrationUnifyReport };
  unbundling_dataflow: { ready: boolean; passed: boolean; report: UnbundlingDataflowReport };
  observing_state: { ready: boolean; passed: boolean; report: ObservingStateReport };
  e2e_constraints: { ready: boolean; passed: boolean; report: E2eConstraintsReport };
  trust_verify: { ready: boolean; passed: boolean; report: TrustVerifyReport };
  passed: boolean;
}

export function runPhilosophyAudit(deployments: Ch13Deployments): PhilosophyAuditReport {
  const iCfg: IntegrationUnifyConfig = { ...(deployments.integration_unify ?? initialIntegrationUnify), schemaEvolutionWave: true };
  const uCfg: UnbundlingDataflowConfig = { ...(deployments.unbundling_dataflow ?? initialUnbundlingDataflow), fxServiceBrownout: true };
  const oCfg: ObservingStateConfig = { ...(deployments.observing_state ?? initialObservingState), mobileDisconnectStorm: true };
  const eCfg: E2eConstraintsConfig = { ...(deployments.e2e_constraints ?? initialE2eConstraints), clientRetryAndPartition: true };
  const vCfg: TrustVerifyConfig = { ...(deployments.trust_verify ?? initialTrustVerify), silentBitRotOrBug: true };

  const iRep = simulateIntegrationUnify(iCfg);
  const uRep = simulateUnbundlingDataflow(uCfg);
  const oRep = simulateObservingState(oCfg);
  const eRep = simulateE2eConstraints(eCfg);
  const vRep = simulateTrustVerify(vCfg);

  const iPass = deployments.integration_unify !== null && qualifiesIntegrationUnify(iCfg, iRep);
  const uPass = deployments.unbundling_dataflow !== null && qualifiesUnbundlingDataflow(uCfg, uRep);
  const oPass = deployments.observing_state !== null && qualifiesObservingState(oCfg, oRep);
  const ePass = deployments.e2e_constraints !== null && qualifiesE2eConstraints(eCfg, eRep);
  const vPass = deployments.trust_verify !== null && qualifiesTrustVerify(vCfg, vRep);

  return {
    integration_unify: { ready: deployments.integration_unify !== null, passed: iPass, report: iRep },
    unbundling_dataflow: { ready: deployments.unbundling_dataflow !== null, passed: uPass, report: uRep },
    observing_state: { ready: deployments.observing_state !== null, passed: oPass, report: oRep },
    e2e_constraints: { ready: deployments.e2e_constraints !== null, passed: ePass, report: eRep },
    trust_verify: { ready: deployments.trust_verify !== null, passed: vPass, report: vRep },
    passed: iPass && uPass && oPass && ePass && vPass,
  };
}

export function isValidIntegrationUnifyConfig(v: unknown): v is IntegrationUnifyConfig {
  const c = v as IntegrationUnifyConfig;
  return (
    Boolean(c) &&
    unifyModes.includes(c.mode) &&
    typeof c.sideBySideMigration === "boolean" &&
    typeof c.schemaEvolutionWave === "boolean"
  );
}

export function isValidUnbundlingDataflowConfig(v: unknown): v is UnbundlingDataflowConfig {
  const c = v as UnbundlingDataflowConfig;
  return (
    Boolean(c) &&
    unbundleModes.includes(c.mode) &&
    typeof c.localStreamTableJoin === "boolean" &&
    typeof c.fxServiceBrownout === "boolean"
  );
}

export function isValidObservingStateConfig(v: unknown): v is ObservingStateConfig {
  const c = v as ObservingStateConfig;
  return (
    Boolean(c) &&
    observeModes.includes(c.mode) &&
    typeof c.offlineOffsetSync === "boolean" &&
    typeof c.mobileDisconnectStorm === "boolean"
  );
}

export function isValidE2eConstraintsConfig(v: unknown): v is E2eConstraintsConfig {
  const c = v as E2eConstraintsConfig;
  return (
    Boolean(c) &&
    e2eModes.includes(c.mode) &&
    typeof c.compensatingPolicy === "boolean" &&
    typeof c.clientRetryAndPartition === "boolean"
  );
}

export function isValidTrustVerifyConfig(v: unknown): v is TrustVerifyConfig {
  const c = v as TrustVerifyConfig;
  return (
    Boolean(c) &&
    verifyModes.includes(c.mode) &&
    typeof c.e2eAuditAndRestoreTest === "boolean" &&
    typeof c.silentBitRotOrBug === "boolean"
  );
}
