export type Ch8MissionId = "acid_read_snap" | "lost_update" | "write_skew" | "serializable" | "distributed_tx";
export type Ch8Tab = Ch8MissionId | "synthesis";

export const ch8Missions: readonly Ch8MissionId[] = [
  "acid_read_snap",
  "lost_update",
  "write_skew",
  "serializable",
  "distributed_tx",
];
export const ch8Summary = "id226";
export const ch8Sidebars = ["sidebar_transactions_durability"] as const;

// Every Chapter 8 leaf topic (46 total) in catalog.json maps to exactly one mission.
export const ch8MissionTopics: Record<Ch8MissionId, readonly string[]> = {
  acid_read_snap: [
    "sec_transactions_acid_atomicity",
    "sec_transactions_acid_consistency",
    "sec_transactions_acid_isolation",
    "sec_transactions_acid_durability",
    "sec_transactions_single_object",
    "sec_transactions_need",
    "id184",
    "id187",
    "sec_transactions_dirty_write",
    "sec_transactions_read_committed_impl",
    "sec_transactions_snapshot_impl",
    "sec_transactions_mvcc_visibility",
    "sec_transactions_snapshot_indexes",
    "id193",
  ],
  lost_update: ["id195", "id196", "id414", "sec_transactions_compare_and_set", "id198"],
  write_skew: ["id200", "id201", "sec_transactions_phantom", "sec_transactions_materializing_conflicts"],
  serializable: [
    "id206",
    "sec_transactions_stored_proc_tradeoffs",
    "id415",
    "id416",
    "id209",
    "id417",
    "sec_transactions_2pl_predicate",
    "sec_transactions_2pl_range",
    "sec_optimistic_concurrency",
    "sec_transactions_outdated_premise",
    "id419",
    "sec_detecting_writes_affect_reads",
    "id214",
  ],
  distributed_tx: [
    "id216",
    "id217",
    "sec_transactions_3pc",
    "sec_transactions_exactly_once",
    "id221",
    "sec_transactions_locking",
    "id222",
    "id223",
    "sec_transactions_internal",
    "id225",
  ],
};

export const ch8LeafTopics: readonly string[] = ch8Missions.flatMap((m) => [...ch8MissionTopics[m]]);

export const ch8MissionCheckpoints: Record<Ch8MissionId, readonly string[]> = {
  acid_read_snap: ["cp8_acid_atomicity", "cp8_mvcc_read_skew"],
  lost_update: ["cp8_lost_update_rc", "cp8_atomic_or_for_update"],
  write_skew: ["cp8_write_skew_si", "cp8_phantom_conflict"],
  serializable: ["cp8_2pl_blocking", "cp8_ssi_optimistic"],
  distributed_tx: ["cp8_2pc_indoubt", "cp8_xa_vs_idempotent"],
};

export const ch8CheckpointAnswers: Record<string, number> = {
  cp8_acid_atomicity: 0,
  cp8_mvcc_read_skew: 1,
  cp8_lost_update_rc: 0,
  cp8_atomic_or_for_update: 1,
  cp8_write_skew_si: 0,
  cp8_phantom_conflict: 1,
  cp8_2pl_blocking: 3,
  cp8_ssi_optimistic: 2,
  cp8_2pc_indoubt: 0,
  cp8_xa_vs_idempotent: 1,
};

export function topicToCh8Tab(anchor: string): Ch8Tab | undefined {
  if (
    anchor === "sec_transactions_overview" ||
    anchor === "sec_transactions_acid" ||
    anchor === "sidebar_transactions_durability" ||
    anchor === "sec_transactions_multi_object" ||
    anchor === "sec_transactions_isolation_levels" ||
    anchor === "sec_transactions_read_committed" ||
    anchor === "sec_transactions_snapshot_isolation"
  )
    return "acid_read_snap";
  if (anchor === "sec_transactions_lost_update") return "lost_update";
  if (anchor === "sec_transactions_write_skew") return "write_skew";
  if (
    anchor === "sec_transactions_serializability" ||
    anchor === "sec_transactions_serial" ||
    anchor === "sec_transactions_2pl" ||
    anchor === "sec_transactions_ssi"
  )
    return "serializable";
  if (
    anchor === "sec_transactions_distributed" ||
    anchor === "sec_transactions_2pc" ||
    anchor === "sec_transactions_xa"
  )
    return "distributed_tx";
  if (anchor === ch8Summary) return "synthesis";
  for (const m of ch8Missions) {
    if (ch8MissionTopics[m].includes(anchor)) return m;
  }
  return undefined;
}

// Mission 1: ACID, Read Committed & MVCC Snapshot Isolation
export const isolationBaseModes = ["read_uncommitted", "read_committed", "snapshot_mvcc"] as const;
export type IsolationBaseMode = (typeof isolationBaseModes)[number];
export interface AcidReadSnapConfig {
  mode: IsolationBaseMode;
  retryOnAbort: boolean;
  liveBackupScan: boolean;
}
export const initialAcidReadSnap: AcidReadSnapConfig = {
  mode: "read_uncommitted",
  retryOnAbort: false,
  liveBackupScan: true,
};

// Mission 2: Preventing Lost Updates
export const lostUpdateModes = ["naive_rmw", "atomic_or_for_update"] as const;
export type LostUpdateMode = (typeof lostUpdateModes)[number];
export interface LostUpdateConfig {
  mode: LostUpdateMode;
  casRetryOrDetect: boolean;
  concurrentWriters: boolean;
}
export const initialLostUpdate: LostUpdateConfig = {
  mode: "naive_rmw",
  casRetryOrDetect: false,
  concurrentWriters: true,
};

// Mission 3: Write Skew & Phantoms (On-Call Pilots / Room Booking)
export const writeSkewModes = ["snapshot_only", "for_update_or_serializable"] as const;
export type WriteSkewMode = (typeof writeSkewModes)[number];
export interface WriteSkewConfig {
  mode: WriteSkewMode;
  guardPhantoms: boolean;
  concurrentClaim: boolean;
}
export const initialWriteSkew: WriteSkewConfig = {
  mode: "snapshot_only",
  guardPhantoms: false,
  concurrentClaim: true,
};

// Mission 4: Serializability (Actual Serial vs 2PL vs SSI)
export const serializableModes = ["actual_serial_slow_io", "two_phase_locking", "ssi_optimistic"] as const;
export type SerializableMode = (typeof serializableModes)[number];
export interface SerializableConfig {
  mode: SerializableMode;
  shortTransactions: boolean;
  mixedReadWrite: boolean;
}
export const initialSerializable: SerializableConfig = {
  mode: "two_phase_locking",
  shortTransactions: false,
  mixedReadWrite: true,
};

// Mission 5: Distributed Transactions (2PC, XA vs Outbox + Idempotence)
export const distTxModes = ["uncoordinated_dual_write", "xa_2pc_cross_system", "outbox_idempotent"] as const;
export type DistTxMode = (typeof distTxModes)[number];
export interface DistributedTxConfig {
  mode: DistTxMode;
  idempotencyKey: boolean;
  coordinatorCrash: boolean;
}
export const initialDistributedTx: DistributedTxConfig = {
  mode: "uncoordinated_dual_write",
  idempotencyKey: false,
  coordinatorCrash: true,
};

export interface Ch8Deployments {
  acid_read_snap: AcidReadSnapConfig | null;
  lost_update: LostUpdateConfig | null;
  write_skew: WriteSkewConfig | null;
  serializable: SerializableConfig | null;
  distributed_tx: DistributedTxConfig | null;
}

export function emptyCh8Deployments(): Ch8Deployments {
  return {
    acid_read_snap: null,
    lost_update: null,
    write_skew: null,
    serializable: null,
    distributed_tx: null,
  };
}

export interface AcidReadSnapReport {
  dirtyAnomalies: number;
  readSkewErrors: number;
  readerBlocksWriter: boolean;
  safeAbortHandling: boolean;
}

export function simulateAcidReadSnap(config: AcidReadSnapConfig): AcidReadSnapReport {
  const dirtyAnomalies = config.mode === "read_uncommitted" ? 42 : 0;
  const readSkewErrors =
    config.mode === "snapshot_mvcc" ? 0 : config.liveBackupScan ? (config.mode === "read_committed" ? 18 : 65) : 0;
  const readerBlocksWriter = false;
  const safeAbortHandling = config.retryOnAbort && config.mode === "snapshot_mvcc";
  return { dirtyAnomalies, readSkewErrors, readerBlocksWriter, safeAbortHandling };
}

export function qualifiesAcidReadSnap(config: AcidReadSnapConfig, report = simulateAcidReadSnap(config)) {
  return (
    config.liveBackupScan &&
    report.dirtyAnomalies === 0 &&
    report.readSkewErrors === 0 &&
    !report.readerBlocksWriter &&
    report.safeAbortHandling
  );
}

export interface LostUpdateReport {
  lostIncrements: number;
  finalBalanceMatch: boolean;
  writeP99Ms: number;
}

export function simulateLostUpdate(config: LostUpdateConfig): LostUpdateReport {
  const lostIncrements =
    !config.concurrentWriters
      ? 0
      : config.mode === "naive_rmw"
        ? 63
        : config.casRetryOrDetect
          ? 0
          : 12;
  const finalBalanceMatch = lostIncrements === 0;
  const writeP99Ms = config.mode === "atomic_or_for_update" ? 18 : 15;
  return { lostIncrements, finalBalanceMatch, writeP99Ms };
}

export function qualifiesLostUpdate(config: LostUpdateConfig, report = simulateLostUpdate(config)) {
  return config.concurrentWriters && report.lostIncrements === 0 && report.finalBalanceMatch && report.writeP99Ms < 40;
}

export interface WriteSkewReport {
  invariantViolations: number;
  phantomBreaches: number;
  minPilotsKept: boolean;
}

export function simulateWriteSkew(config: WriteSkewConfig): WriteSkewReport {
  const stress = config.concurrentClaim ? 1 : 0;
  const invariantViolations = config.mode === "snapshot_only" ? 14 * stress : 0;
  const phantomBreaches = config.guardPhantoms && config.mode === "for_update_or_serializable" ? 0 : 9 * stress;
  const minPilotsKept = invariantViolations === 0 && phantomBreaches === 0;
  return { invariantViolations, phantomBreaches, minPilotsKept };
}

export function qualifiesWriteSkew(config: WriteSkewConfig, report = simulateWriteSkew(config)) {
  return (
    config.concurrentClaim &&
    report.invariantViolations === 0 &&
    report.phantomBreaches === 0 &&
    report.minPilotsKept
  );
}

export interface SerializableReport {
  serializableOk: boolean;
  readP99Ms: number;
  deadlockAbortsPct: number;
  nonBlockingReads: boolean;
}

export function simulateSerializable(config: SerializableConfig): SerializableReport {
  const serializableOk = true;
  const readP99Ms =
    config.mode === "actual_serial_slow_io"
      ? 240
      : config.mode === "two_phase_locking"
        ? config.mixedReadWrite
          ? 185
          : 42
        : config.shortTransactions
          ? 24
          : 95;
  const deadlockAbortsPct =
    config.mode === "two_phase_locking" ? 14 : config.mode === "ssi_optimistic" ? (config.shortTransactions ? 2 : 19) : 0;
  const nonBlockingReads = config.mode === "ssi_optimistic";
  return { serializableOk, readP99Ms, deadlockAbortsPct, nonBlockingReads };
}

export function qualifiesSerializable(config: SerializableConfig, report = simulateSerializable(config)) {
  return (
    config.mixedReadWrite &&
    report.serializableOk &&
    report.readP99Ms < 50 &&
    report.deadlockAbortsPct <= 5 &&
    report.nonBlockingReads
  );
}

export interface DistributedTxReport {
  inDoubtLockedRows: number;
  duplicateSideEffects: number;
  partialInconsistency: boolean;
  exactlyOnceEffect: boolean;
}

export function simulateDistributedTx(config: DistributedTxConfig): DistributedTxReport {
  const inDoubtLockedRows = config.mode === "xa_2pc_cross_system" && config.coordinatorCrash ? 480 : 0;
  const partialInconsistency = config.mode === "uncoordinated_dual_write";
  const duplicateSideEffects =
    config.mode === "xa_2pc_cross_system" || (config.mode === "outbox_idempotent" && config.idempotencyKey)
      ? 0
      : config.mode === "uncoordinated_dual_write"
        ? 29
        : 11;
  const exactlyOnceEffect = !partialInconsistency && inDoubtLockedRows === 0 && duplicateSideEffects === 0;
  return { inDoubtLockedRows, duplicateSideEffects, partialInconsistency, exactlyOnceEffect };
}

export function qualifiesDistributedTx(config: DistributedTxConfig, report = simulateDistributedTx(config)) {
  return (
    config.coordinatorCrash &&
    report.inDoubtLockedRows === 0 &&
    report.duplicateSideEffects === 0 &&
    !report.partialInconsistency &&
    report.exactlyOnceEffect
  );
}

export interface TransactionAuditReport {
  acid_read_snap: { ready: boolean; passed: boolean; report: AcidReadSnapReport };
  lost_update: { ready: boolean; passed: boolean; report: LostUpdateReport };
  write_skew: { ready: boolean; passed: boolean; report: WriteSkewReport };
  serializable: { ready: boolean; passed: boolean; report: SerializableReport };
  distributed_tx: { ready: boolean; passed: boolean; report: DistributedTxReport };
  passed: boolean;
}

export function runTransactionAudit(deployments: Ch8Deployments): TransactionAuditReport {
  const aCfg = deployments.acid_read_snap ?? initialAcidReadSnap;
  const lCfg = deployments.lost_update ?? initialLostUpdate;
  const wCfg = deployments.write_skew ?? initialWriteSkew;
  const sCfg = deployments.serializable ?? initialSerializable;
  const dCfg = deployments.distributed_tx ?? initialDistributedTx;

  const aStress: AcidReadSnapConfig = { ...aCfg, liveBackupScan: true };
  const lStress: LostUpdateConfig = { ...lCfg, concurrentWriters: true };
  const wStress: WriteSkewConfig = { ...wCfg, concurrentClaim: true };
  const sStress: SerializableConfig = { ...sCfg, mixedReadWrite: true };
  const dStress: DistributedTxConfig = { ...dCfg, coordinatorCrash: true };

  const aRep = simulateAcidReadSnap(aStress);
  const lRep = simulateLostUpdate(lStress);
  const wRep = simulateWriteSkew(wStress);
  const sRep = simulateSerializable(sStress);
  const dRep = simulateDistributedTx(dStress);

  const aPass = deployments.acid_read_snap !== null && qualifiesAcidReadSnap(aStress, aRep);
  const lPass = deployments.lost_update !== null && qualifiesLostUpdate(lStress, lRep);
  const wPass = deployments.write_skew !== null && qualifiesWriteSkew(wStress, wRep);
  const sPass = deployments.serializable !== null && qualifiesSerializable(sStress, sRep);
  const dPass = deployments.distributed_tx !== null && qualifiesDistributedTx(dStress, dRep);

  return {
    acid_read_snap: { ready: deployments.acid_read_snap !== null, passed: aPass, report: aRep },
    lost_update: { ready: deployments.lost_update !== null, passed: lPass, report: lRep },
    write_skew: { ready: deployments.write_skew !== null, passed: wPass, report: wRep },
    serializable: { ready: deployments.serializable !== null, passed: sPass, report: sRep },
    distributed_tx: { ready: deployments.distributed_tx !== null, passed: dPass, report: dRep },
    passed: aPass && lPass && wPass && sPass && dPass,
  };
}

export function isValidAcidReadSnapConfig(v: unknown): v is AcidReadSnapConfig {
  const c = v as AcidReadSnapConfig;
  return (
    !!c &&
    isolationBaseModes.includes(c.mode) &&
    typeof c.retryOnAbort === "boolean" &&
    typeof c.liveBackupScan === "boolean"
  );
}
export function isValidLostUpdateConfig(v: unknown): v is LostUpdateConfig {
  const c = v as LostUpdateConfig;
  return (
    !!c &&
    lostUpdateModes.includes(c.mode) &&
    typeof c.casRetryOrDetect === "boolean" &&
    typeof c.concurrentWriters === "boolean"
  );
}
export function isValidWriteSkewConfig(v: unknown): v is WriteSkewConfig {
  const c = v as WriteSkewConfig;
  return (
    !!c &&
    writeSkewModes.includes(c.mode) &&
    typeof c.guardPhantoms === "boolean" &&
    typeof c.concurrentClaim === "boolean"
  );
}
export function isValidSerializableConfig(v: unknown): v is SerializableConfig {
  const c = v as SerializableConfig;
  return (
    !!c &&
    serializableModes.includes(c.mode) &&
    typeof c.shortTransactions === "boolean" &&
    typeof c.mixedReadWrite === "boolean"
  );
}
export function isValidDistributedTxConfig(v: unknown): v is DistributedTxConfig {
  const c = v as DistributedTxConfig;
  return (
    !!c &&
    distTxModes.includes(c.mode) &&
    typeof c.idempotencyKey === "boolean" &&
    typeof c.coordinatorCrash === "boolean"
  );
}
