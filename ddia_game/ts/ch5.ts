export type Ch5MissionId = "formats_json" | "protobuf_avro" | "dataflow_db" | "services_rpc" | "workflows_events";
export type Ch5Tab = Ch5MissionId | "synthesis";

export const ch5Missions: readonly Ch5MissionId[] = [
  "formats_json",
  "protobuf_avro",
  "dataflow_db",
  "services_rpc",
  "workflows_events",
];
export const ch5Summary = "id405";

// Every Chapter 5 leaf topic (18 total) in catalog.json maps to exactly one mission.
export const ch5MissionTopics: Record<Ch5MissionId, readonly string[]> = {
  formats_json: ["id98", "id100", "id101"],
  protobuf_avro: ["id103", "id105", "id106", "id403", "id107", "sec_encoding_schemas"],
  dataflow_db: ["id110", "id111"],
  services_rpc: ["sec_web_services", "sec_problems_with_rpc", "sec_encoding_service_discovery", "id116"],
  workflows_events: ["sec_encoding_dataflow_workflows", "id119", "sec_encoding_actors"],
};

export const ch5LeafTopics: readonly string[] = ch5Missions.flatMap((m) => [...ch5MissionTopics[m]]);

export const ch5MissionCheckpoints: Record<Ch5MissionId, readonly string[]> = {
  formats_json: ["cp5_lang_pickle", "cp5_json_numbers"],
  protobuf_avro: ["cp5_field_tags", "cp5_avro_schemas"],
  dataflow_db: ["cp5_db_unknown_fields", "cp5_archival"],
  services_rpc: ["cp5_rpc_vs_local", "cp5_rpc_compat"],
  workflows_events: ["cp5_durable_workflow", "cp5_broker_decouple"],
};

export const ch5CheckpointAnswers: Record<string, number> = {
  cp5_lang_pickle: 0,
  cp5_json_numbers: 1,
  cp5_field_tags: 0,
  cp5_avro_schemas: 1,
  cp5_db_unknown_fields: 0,
  cp5_archival: 1,
  cp5_rpc_vs_local: 0,
  cp5_rpc_compat: 1,
  cp5_durable_workflow: 0,
  cp5_broker_decouple: 1,
};

export function topicToCh5Tab(anchor: string): Ch5Tab | undefined {
  if (anchor === "sec_encoding_formats" || anchor === "sec_encoding_json") return "formats_json";
  if (anchor === "sec_encoding_protobuf" || anchor === "sec_encoding_avro") return "protobuf_avro";
  if (anchor === "sec_encoding_dataflow" || anchor === "sec_encoding_dataflow_db") return "dataflow_db";
  if (anchor === "sec_encoding_dataflow_rpc") return "services_rpc";
  if (anchor === "sec_encoding_dataflow_msg") return "workflows_events";
  if (anchor === ch5Summary) return "synthesis";
  for (const m of ch5Missions) {
    if (ch5MissionTopics[m].includes(anchor)) return m;
  }
  return undefined;
}

// Mission 1: Language-Specific Formats vs JSON, JSON Schema & Binary Variants
export const wireFormats = ["lang_pickle", "plain_json_unvalidated", "json_schema_or_bin"] as const;
export type WireFormat = (typeof wireFormats)[number];
export interface FormatsJsonConfig {
  format: WireFormat;
  stringifyBigInt: boolean;
  crossLangFleet: boolean;
}
export const initialFormatsJson: FormatsJsonConfig = {
  format: "lang_pickle",
  stringifyBigInt: false,
  crossLangFleet: true,
};

// Mission 2: Protocol Buffers Field Tags, Avro Writer/Reader Schemas & Schema Registry
export const schemaEngines = ["reuse_field_tag", "avro_no_registry", "proto_or_avro_registry"] as const;
export type SchemaEngine = (typeof schemaEngines)[number];
export interface ProtobufAvroConfig {
  engine: SchemaEngine;
  defaultNewFields: boolean;
  rollingUpgrade: boolean;
}
export const initialProtobufAvro: ProtobufAvroConfig = {
  engine: "reuse_field_tag",
  defaultNewFields: false,
  rollingUpgrade: true,
};

// Mission 3: Dataflow Through Databases & Archival Storage
export const dbEvolutionModes = ["drop_unknown_fields", "preserve_unknown_fields"] as const;
export type DbEvolutionMode = (typeof dbEvolutionModes)[number];
export interface DataflowDbConfig {
  mode: DbEvolutionMode;
  archiveLatestSchema: boolean;
  mixedVersionWriters: boolean;
}
export const initialDataflowDb: DataflowDbConfig = {
  mode: "drop_unknown_fields",
  archiveLatestSchema: false,
  mixedVersionWriters: true,
};

// Mission 4: REST, RPC, Service Discovery / Mesh & API Evolution
export const rpcModes = ["naive_transparent_rpc", "rest_or_grpc_mesh"] as const;
export type RpcMode = (typeof rpcModes)[number];
export interface ServicesRpcConfig {
  mode: RpcMode;
  idempotentRetryTimeout: boolean;
  versionedContract: boolean;
}
export const initialServicesRpc: ServicesRpcConfig = {
  mode: "naive_transparent_rpc",
  idempotentRetryTimeout: false,
  versionedContract: false,
};

// Mission 5: Durable Execution Workflows, Message Brokers & Distributed Actors
export const asyncFlowModes = ["sync_chain_fragile", "broker_only_nondet", "durable_wf_and_broker"] as const;
export type AsyncFlowMode = (typeof asyncFlowModes)[number];
export interface WorkflowsEventsConfig {
  mode: AsyncFlowMode;
  schemaCheckedTopic: boolean;
  workerCrashDrill: boolean;
}
export const initialWorkflowsEvents: WorkflowsEventsConfig = {
  mode: "sync_chain_fragile",
  schemaCheckedTopic: false,
  workerCrashDrill: true,
};

export interface Ch5Deployments {
  formats_json: FormatsJsonConfig | null;
  protobuf_avro: ProtobufAvroConfig | null;
  dataflow_db: DataflowDbConfig | null;
  services_rpc: ServicesRpcConfig | null;
  workflows_events: WorkflowsEventsConfig | null;
}

export function emptyCh5Deployments(): Ch5Deployments {
  return {
    formats_json: null,
    protobuf_avro: null,
    dataflow_db: null,
    services_rpc: null,
    workflows_events: null,
  };
}

export interface FormatsJsonReport {
  crossLangSafe: boolean;
  rceSecurityOk: boolean;
  idPrecisionOk: boolean;
  payloadBytes: number;
}

export function simulateFormatsJson(config: FormatsJsonConfig): FormatsJsonReport {
  const crossLangSafe = !config.crossLangFleet || config.format !== "lang_pickle";
  const rceSecurityOk = config.format !== "lang_pickle";
  const idPrecisionOk = config.format === "json_schema_or_bin" && config.stringifyBigInt;
  const payloadBytes =
    config.format === "lang_pickle" ? 190 : config.format === "plain_json_unvalidated" ? 148 : 54;
  return { crossLangSafe, rceSecurityOk, idPrecisionOk, payloadBytes };
}

export function qualifiesFormatsJson(config: FormatsJsonConfig, report = simulateFormatsJson(config)) {
  return (
    config.crossLangFleet &&
    report.crossLangSafe &&
    report.rceSecurityOk &&
    report.idPrecisionOk &&
    report.payloadBytes <= 80
  );
}

export interface ProtobufAvroReport {
  backwardCompatOk: boolean;
  forwardCompatOk: boolean;
  payloadBytes: number;
  schemaResolved: boolean;
}

export function simulateProtobufAvro(config: ProtobufAvroConfig): ProtobufAvroReport {
  const backwardCompatOk = config.engine === "proto_or_avro_registry" && config.defaultNewFields;
  const forwardCompatOk = config.engine === "proto_or_avro_registry";
  const payloadBytes = config.engine === "proto_or_avro_registry" ? 32 : 44;
  const schemaResolved = config.engine !== "avro_no_registry";
  return { backwardCompatOk, forwardCompatOk, payloadBytes, schemaResolved };
}

export function qualifiesProtobufAvro(config: ProtobufAvroConfig, report = simulateProtobufAvro(config)) {
  return (
    config.rollingUpgrade &&
    report.backwardCompatOk &&
    report.forwardCompatOk &&
    report.schemaResolved &&
    report.payloadBytes <= 40
  );
}

export interface DataflowDbReport {
  lostFieldsCount: number;
  archiveReadable: boolean;
  zeroDowntimeRewrite: boolean;
}

export function simulateDataflowDb(config: DataflowDbConfig): DataflowDbReport {
  const lostFieldsCount = config.mixedVersionWriters && config.mode === "drop_unknown_fields" ? 19 : 0;
  const archiveReadable = config.archiveLatestSchema;
  const zeroDowntimeRewrite = config.mode === "preserve_unknown_fields";
  return { lostFieldsCount, archiveReadable, zeroDowntimeRewrite };
}

export function qualifiesDataflowDb(config: DataflowDbConfig, report = simulateDataflowDb(config)) {
  return (
    config.mixedVersionWriters &&
    report.lostFieldsCount === 0 &&
    report.archiveReadable &&
    report.zeroDowntimeRewrite
  );
}

export interface ServicesRpcReport {
  partialFailureSafe: boolean;
  discoveryMeshOk: boolean;
  apiEvolutionSafe: boolean;
  rpcP99Ms: number;
}

export function simulateServicesRpc(config: ServicesRpcConfig): ServicesRpcReport {
  const partialFailureSafe = config.mode === "rest_or_grpc_mesh" && config.idempotentRetryTimeout;
  const discoveryMeshOk = config.mode === "rest_or_grpc_mesh";
  const apiEvolutionSafe = config.versionedContract;
  const rpcP99Ms = config.mode === "naive_transparent_rpc" ? 410 : config.idempotentRetryTimeout ? 38 : 190;
  return { partialFailureSafe, discoveryMeshOk, apiEvolutionSafe, rpcP99Ms };
}

export function qualifiesServicesRpc(config: ServicesRpcConfig, report = simulateServicesRpc(config)) {
  return (
    report.partialFailureSafe &&
    report.discoveryMeshOk &&
    report.apiEvolutionSafe &&
    report.rpcP99Ms < 60
  );
}

export interface WorkflowsEventsReport {
  resumedStepsPct: number;
  brokerDecoupled: boolean;
  schemaSafeEvents: boolean;
}

export function simulateWorkflowsEvents(config: WorkflowsEventsConfig): WorkflowsEventsReport {
  const resumedStepsPct =
    config.mode === "sync_chain_fragile" ? 0 : config.mode === "broker_only_nondet" ? 65 : 100;
  const brokerDecoupled = config.mode !== "sync_chain_fragile";
  const schemaSafeEvents = config.schemaCheckedTopic && config.mode === "durable_wf_and_broker";
  return { resumedStepsPct, brokerDecoupled, schemaSafeEvents };
}

export function qualifiesWorkflowsEvents(config: WorkflowsEventsConfig, report = simulateWorkflowsEvents(config)) {
  return (
    config.workerCrashDrill &&
    report.resumedStepsPct === 100 &&
    report.brokerDecoupled &&
    report.schemaSafeEvents
  );
}

export interface CodecAuditReport {
  formats_json: { ready: boolean; passed: boolean; report: FormatsJsonReport };
  protobuf_avro: { ready: boolean; passed: boolean; report: ProtobufAvroReport };
  dataflow_db: { ready: boolean; passed: boolean; report: DataflowDbReport };
  services_rpc: { ready: boolean; passed: boolean; report: ServicesRpcReport };
  workflows_events: { ready: boolean; passed: boolean; report: WorkflowsEventsReport };
  passed: boolean;
}

export function runCodecAudit(deployments: Ch5Deployments): CodecAuditReport {
  const fCfg = deployments.formats_json ?? initialFormatsJson;
  const pCfg = deployments.protobuf_avro ?? initialProtobufAvro;
  const dCfg = deployments.dataflow_db ?? initialDataflowDb;
  const rCfg = deployments.services_rpc ?? initialServicesRpc;
  const wCfg = deployments.workflows_events ?? initialWorkflowsEvents;

  const fStress: FormatsJsonConfig = { ...fCfg, crossLangFleet: true };
  const pStress: ProtobufAvroConfig = { ...pCfg, rollingUpgrade: true };
  const dStress: DataflowDbConfig = { ...dCfg, mixedVersionWriters: true };
  const wStress: WorkflowsEventsConfig = { ...wCfg, workerCrashDrill: true };

  const fRep = simulateFormatsJson(fStress);
  const pRep = simulateProtobufAvro(pStress);
  const dRep = simulateDataflowDb(dStress);
  const rRep = simulateServicesRpc(rCfg);
  const wRep = simulateWorkflowsEvents(wStress);

  const fPass = deployments.formats_json !== null && qualifiesFormatsJson(fStress, fRep);
  const pPass = deployments.protobuf_avro !== null && qualifiesProtobufAvro(pStress, pRep);
  const dPass = deployments.dataflow_db !== null && qualifiesDataflowDb(dStress, dRep);
  const rPass = deployments.services_rpc !== null && qualifiesServicesRpc(rCfg, rRep);
  const wPass = deployments.workflows_events !== null && qualifiesWorkflowsEvents(wStress, wRep);

  return {
    formats_json: { ready: deployments.formats_json !== null, passed: fPass, report: fRep },
    protobuf_avro: { ready: deployments.protobuf_avro !== null, passed: pPass, report: pRep },
    dataflow_db: { ready: deployments.dataflow_db !== null, passed: dPass, report: dRep },
    services_rpc: { ready: deployments.services_rpc !== null, passed: rPass, report: rRep },
    workflows_events: { ready: deployments.workflows_events !== null, passed: wPass, report: wRep },
    passed: fPass && pPass && dPass && rPass && wPass,
  };
}

export function isValidFormatsJsonConfig(v: unknown): v is FormatsJsonConfig {
  const c = v as FormatsJsonConfig;
  return (
    !!c &&
    wireFormats.includes(c.format) &&
    typeof c.stringifyBigInt === "boolean" &&
    typeof c.crossLangFleet === "boolean"
  );
}
export function isValidProtobufAvroConfig(v: unknown): v is ProtobufAvroConfig {
  const c = v as ProtobufAvroConfig;
  return (
    !!c &&
    schemaEngines.includes(c.engine) &&
    typeof c.defaultNewFields === "boolean" &&
    typeof c.rollingUpgrade === "boolean"
  );
}
export function isValidDataflowDbConfig(v: unknown): v is DataflowDbConfig {
  const c = v as DataflowDbConfig;
  return (
    !!c &&
    dbEvolutionModes.includes(c.mode) &&
    typeof c.archiveLatestSchema === "boolean" &&
    typeof c.mixedVersionWriters === "boolean"
  );
}
export function isValidServicesRpcConfig(v: unknown): v is ServicesRpcConfig {
  const c = v as ServicesRpcConfig;
  return (
    !!c &&
    rpcModes.includes(c.mode) &&
    typeof c.idempotentRetryTimeout === "boolean" &&
    typeof c.versionedContract === "boolean"
  );
}
export function isValidWorkflowsEventsConfig(v: unknown): v is WorkflowsEventsConfig {
  const c = v as WorkflowsEventsConfig;
  return (
    !!c &&
    asyncFlowModes.includes(c.mode) &&
    typeof c.schemaCheckedTopic === "boolean" &&
    typeof c.workerCrashDrill === "boolean"
  );
}
