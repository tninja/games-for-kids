export type Ch3MissionId = "relational_doc" | "locality_schema" | "graphs" | "event_sourcing" | "dataframes";
export type Ch3Tab = Ch3MissionId | "synthesis";

export const ch3Missions: readonly Ch3MissionId[] = [
  "relational_doc",
  "locality_schema",
  "graphs",
  "event_sourcing",
  "dataframes",
];
export const ch3Summary = "id66";
export const ch3Sidebars = ["sidebar_declarative", "sidebar_semantic_web"] as const;

// Every Chapter 3 leaf topic (19 total) in catalog.json maps to exactly one mission.
export const ch3MissionTopics: Record<Ch3MissionId, readonly string[]> = {
  relational_doc: [
    "id44",
    "id45",
    "id401",
    "id47",
    "sec_datamodels_many_to_many",
    "sec_datamodels_analytics",
  ],
  locality_schema: [
    "sec_datamodels_schema_flexibility",
    "sec_datamodels_document_locality",
    "id53",
    "id54",
  ],
  graphs: ["id56", "id57", "id58", "id60", "id61", "id62", "id63"],
  event_sourcing: ["sec_datamodels_events"],
  dataframes: ["sec_datamodels_dataframes"],
};

export const ch3LeafTopics: readonly string[] = ch3Missions.flatMap((m) => [...ch3MissionTopics[m]]);

export const ch3MissionCheckpoints: Record<Ch3MissionId, readonly string[]> = {
  relational_doc: ["cp3_norm_m2m", "cp3_star_declarative"],
  locality_schema: ["cp3_schema_read", "cp3_locality"],
  graphs: ["cp3_graph_recursive", "cp3_graphql_limit"],
  event_sourcing: ["cp3_event_replay", "cp3_event_determinism"],
  dataframes: ["cp3_sparse_matrix", "cp3_df_wrangle"],
};

export const ch3CheckpointAnswers: Record<string, number> = {
  cp3_norm_m2m: 3,
  cp3_star_declarative: 2,
  cp3_schema_read: 1,
  cp3_locality: 0,
  cp3_graph_recursive: 0,
  cp3_graphql_limit: 1,
  cp3_event_replay: 1,
  cp3_event_determinism: 0,
  cp3_sparse_matrix: 1,
  cp3_df_wrangle: 0,
};

export function topicToCh3Tab(anchor: string): Ch3Tab | undefined {
  if (
    anchor === "sec_datamodels_history" ||
    anchor === "sec_datamodels_document" ||
    anchor === "sec_datamodels_normalization" ||
    anchor === "sidebar_declarative"
  )
    return "relational_doc";
  if (anchor === "sec_datamodels_document_summary") return "locality_schema";
  if (anchor === "sec_datamodels_graph" || anchor === "id59" || anchor === "sidebar_semantic_web") return "graphs";
  if (anchor === "sec_datamodels_events") return "event_sourcing";
  if (anchor === "sec_datamodels_dataframes") return "dataframes";
  if (anchor === ch3Summary) return "synthesis";
  for (const m of ch3Missions) {
    if (ch3MissionTopics[m].includes(anchor)) return m;
  }
  return undefined;
}

// Mission 1: Relational vs Document & Normalization (Fig 3-1, 3-2, Star/Snowflake)
export const relDocModes = ["pure_doc_embed", "pure_norm_shred", "hybrid_rel_json"] as const;
export type RelDocMode = (typeof relDocModes)[number];
export interface RelDocConfig {
  mode: RelDocMode;
  starWarehouse: boolean;
  manyToManyLoad: boolean;
}
export const initialRelDoc: RelDocConfig = { mode: "pure_doc_embed", starWarehouse: false, manyToManyLoad: true };

// Mission 2: Schema Flexibility, Locality & Convergence
export const localityModes = ["huge_doc_rewrite", "shred_multi_seek", "hybrid_compact_json"] as const;
export type LocalityMode = (typeof localityModes)[number];
export const schemaPolicies = ["rigid_rewrite", "schema_on_read_lazy"] as const;
export type SchemaPolicy = (typeof schemaPolicies)[number];
export interface LocalityConfig {
  layout: LocalityMode;
  schemaPolicy: SchemaPolicy;
  heterogeneousFeeds: boolean;
}
export const initialLocality: LocalityConfig = {
  layout: "huge_doc_rewrite",
  schemaPolicy: "rigid_rewrite",
  heterogeneousFeeds: true,
};

// Mission 3: Graph-Like Data Models & Query Languages (Property Graph, Cypher, RDF/SPARQL, Datalog, GraphQL)
export const graphEngines = ["fixed_sql_joins", "precomputed_trips", "property_graph_cypher"] as const;
export type GraphEngine = (typeof graphEngines)[number];
export interface GraphConfig {
  engine: GraphEngine;
  graphqlApi: boolean;
  variableHops: boolean;
}
export const initialGraph: GraphConfig = {
  engine: "fixed_sql_joins",
  graphqlApi: false,
  variableHops: true,
};

// Mission 4: Event Sourcing & CQRS (Fig 3-8)
export const statePatterns = ["mutable_crud", "event_log_nondet", "es_cqrs_det"] as const;
export type StatePattern = (typeof statePatterns)[number];
export interface EventSourcingConfig {
  pattern: StatePattern;
  guardSideEffects: boolean;
  cryptoShredPii: boolean;
}
export const initialEventSourcing: EventSourcingConfig = {
  pattern: "mutable_crud",
  guardSideEffects: false,
  cryptoShredPii: false,
};

// Mission 5: DataFrames, Matrices & Arrays (Fig 3-9)
export const mlDataModes = ["wide_sql_table", "dense_csv_loop", "df_sparse_matrix"] as const;
export type MlDataMode = (typeof mlDataModes)[number];
export interface DataFramesConfig {
  mode: MlDataMode;
  numericEncoding: boolean;
  sparseFeatures: boolean;
}
export const initialDataFrames: DataFramesConfig = {
  mode: "wide_sql_table",
  numericEncoding: false,
  sparseFeatures: true,
};

export interface Ch3Deployments {
  relational_doc: RelDocConfig | null;
  locality_schema: LocalityConfig | null;
  graphs: GraphConfig | null;
  event_sourcing: EventSourcingConfig | null;
  dataframes: DataFramesConfig | null;
}

export function emptyCh3Deployments(): Ch3Deployments {
  return {
    relational_doc: null,
    locality_schema: null,
    graphs: null,
    event_sourcing: null,
    dataframes: null,
  };
}

function lcg(seed: number) {
  let state = seed >>> 0;
  return (range: number) => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return Math.floor((range * state) / 4294967296);
  };
}

export interface RelDocReport {
  readP99: number;
  dupDriftErrors: number;
  analyticsSpeedMs: number;
  m2mHealthy: boolean;
}

export function simulateRelDoc(config: RelDocConfig, seed = 801): RelDocReport {
  const rand = lcg(seed);
  const reads: number[] = [];
  for (let i = 0; i < 1000; i++) {
    let ms = 14 + rand(12);
    if (config.mode === "pure_doc_embed") {
      // Fast whole-doc read on 1:N, but M:N cross-references require app-level joins
      ms = config.manyToManyLoad ? 58 + rand(66) : 12 + rand(10);
    } else if (config.mode === "pure_norm_shred") {
      // Shredding a tree across 6 tables requires multiple joins/seeks
      ms = 64 + rand(52);
    } else {
      // Relational IDs for shared M:N entities + JSONB/document for 1:N order lines
      ms = 18 + rand(22);
    }
    reads.push(ms);
  }
  reads.sort((a, b) => a - b);
  const dupDriftErrors = config.mode === "pure_doc_embed" && config.manyToManyLoad ? 42 : 0;
  const analyticsSpeedMs = config.starWarehouse ? 45 : 320;
  const m2mHealthy = !config.manyToManyLoad || config.mode !== "pure_doc_embed";
  return {
    readP99: reads[989],
    dupDriftErrors,
    analyticsSpeedMs,
    m2mHealthy,
  };
}

export function qualifiesRelDoc(config: RelDocConfig, report = simulateRelDoc(config)) {
  return (
    config.manyToManyLoad &&
    report.readP99 < 60 &&
    report.dupDriftErrors === 0 &&
    report.analyticsSpeedMs <= 80 &&
    report.m2mHealthy
  );
}

export interface LocalityReport {
  readSeeks: number;
  writeAmpPct: number;
  migrationDowntimeMin: number;
  heteroReady: boolean;
}

export function simulateLocality(config: LocalityConfig, seed = 802): LocalityReport {
  const rand = lcg(seed);
  const readSeeks =
    config.layout === "shred_multi_seek" ? 6 + (rand(2) ? 1 : 0) : config.layout === "huge_doc_rewrite" ? 2 : 1;
  const writeAmpPct =
    config.layout === "huge_doc_rewrite" ? 420 : config.layout === "shred_multi_seek" ? 130 : 115;
  const migrationDowntimeMin = config.schemaPolicy === "rigid_rewrite" ? 38 : 0;
  const heteroReady = !config.heterogeneousFeeds || config.schemaPolicy === "schema_on_read_lazy";
  return { readSeeks, writeAmpPct, migrationDowntimeMin, heteroReady };
}

export function qualifiesLocality(config: LocalityConfig, report = simulateLocality(config)) {
  return (
    config.heterogeneousFeeds &&
    report.readSeeks <= 2 &&
    report.writeAmpPct <= 150 &&
    report.migrationDowntimeMin === 0 &&
    report.heteroReady
  );
}

export interface GraphReport {
  hopQueryMs: number;
  invalidationCost: number;
  uiPayloadKb: number;
  supportsVarHops: boolean;
}

export function simulateGraph(config: GraphConfig, seed = 803): GraphReport {
  const rand = lcg(seed);
  const samples: number[] = [];
  for (let i = 0; i < 1000; i++) {
    let ms = 16 + rand(18);
    if (config.engine === "fixed_sql_joins") {
      ms = config.variableHops ? 220 + rand(190) : 34 + rand(22);
    } else if (config.engine === "precomputed_trips") {
      ms = 14 + rand(12);
    } else {
      // Property graph / Cypher adjacency list traversal
      ms = 18 + rand(24);
    }
    samples.push(ms);
  }
  samples.sort((a, b) => a - b);
  const invalidationCost = config.engine === "precomputed_trips" ? 840 : 1;
  const uiPayloadKb = config.graphqlApi ? 14 : 96;
  const supportsVarHops = !config.variableHops || config.engine === "property_graph_cypher";
  return {
    hopQueryMs: samples[989],
    invalidationCost,
    uiPayloadKb,
    supportsVarHops,
  };
}

export function qualifiesGraph(config: GraphConfig, report = simulateGraph(config)) {
  return (
    config.variableHops &&
    report.hopQueryMs < 80 &&
    report.invalidationCost <= 10 &&
    report.uiPayloadKb <= 25 &&
    report.supportsVarHops
  );
}

export interface EventSourcingReport {
  replayMatchPct: number;
  duplicateEmails: number;
  auditComplete: boolean;
  gdprReady: boolean;
}

export function simulateEventSourcing(config: EventSourcingConfig, _seed = 804): EventSourcingReport {
  const auditComplete = config.pattern !== "mutable_crud";
  const replayMatchPct =
    config.pattern === "mutable_crud" ? 0 : config.pattern === "event_log_nondet" ? 72 : 100;
  const duplicateEmails = config.pattern === "mutable_crud" ? 0 : config.guardSideEffects ? 0 : 128;
  const gdprReady = config.pattern === "mutable_crud" ? true : config.cryptoShredPii;
  return { replayMatchPct, duplicateEmails, auditComplete, gdprReady };
}

export function qualifiesEventSourcing(
  config: EventSourcingConfig,
  report = simulateEventSourcing(config),
) {
  return (
    config.pattern === "es_cqrs_det" &&
    report.replayMatchPct === 100 &&
    report.duplicateEmails === 0 &&
    report.auditComplete &&
    report.gdprReady
  );
}

export interface DataFramesReport {
  trainPrepSec: number;
  memoryMb: number;
  columnLimitOk: boolean;
  mlVectorReady: boolean;
}

export function simulateDataFrames(config: DataFramesConfig, _seed = 805): DataFramesReport {
  const trainPrepSec =
    config.mode === "wide_sql_table" ? 185 : config.mode === "dense_csv_loop" ? 92 : 8;
  const memoryMb =
    config.mode === "wide_sql_table"
      ? 6400
      : config.mode === "dense_csv_loop"
        ? config.sparseFeatures
          ? 4800
          : 420
        : 180;
  const columnLimitOk = !config.sparseFeatures || config.mode !== "wide_sql_table";
  const mlVectorReady = config.numericEncoding && config.mode === "df_sparse_matrix";
  return { trainPrepSec, memoryMb, columnLimitOk, mlVectorReady };
}

export function qualifiesDataFrames(config: DataFramesConfig, report = simulateDataFrames(config)) {
  return (
    config.sparseFeatures &&
    report.trainPrepSec <= 20 &&
    report.memoryMb <= 500 &&
    report.columnLimitOk &&
    report.mlVectorReady
  );
}

export interface RegistryShowcaseReport {
  relational_doc: { ready: boolean; passed: boolean; report: RelDocReport };
  locality_schema: { ready: boolean; passed: boolean; report: LocalityReport };
  graphs: { ready: boolean; passed: boolean; report: GraphReport };
  event_sourcing: { ready: boolean; passed: boolean; report: EventSourcingReport };
  dataframes: { ready: boolean; passed: boolean; report: DataFramesReport };
  passed: boolean;
}

export function runRegistryShowcase(deployments: Ch3Deployments): RegistryShowcaseReport {
  const rCfg = deployments.relational_doc ?? initialRelDoc;
  const lCfg = deployments.locality_schema ?? initialLocality;
  const gCfg = deployments.graphs ?? initialGraph;
  const eCfg = deployments.event_sourcing ?? initialEventSourcing;
  const dCfg = deployments.dataframes ?? initialDataFrames;

  const rStress: RelDocConfig = { ...rCfg, manyToManyLoad: true };
  const lStress: LocalityConfig = { ...lCfg, heterogeneousFeeds: true };
  const gStress: GraphConfig = { ...gCfg, variableHops: true };
  const dStress: DataFramesConfig = { ...dCfg, sparseFeatures: true };

  const rRep = simulateRelDoc(rStress, 901);
  const lRep = simulateLocality(lStress, 902);
  const gRep = simulateGraph(gStress, 903);
  const eRep = simulateEventSourcing(eCfg, 904);
  const dRep = simulateDataFrames(dStress, 905);

  const rPass = deployments.relational_doc !== null && qualifiesRelDoc(rStress, rRep);
  const lPass = deployments.locality_schema !== null && qualifiesLocality(lStress, lRep);
  const gPass = deployments.graphs !== null && qualifiesGraph(gStress, gRep);
  const ePass = deployments.event_sourcing !== null && qualifiesEventSourcing(eCfg, eRep);
  const dPass = deployments.dataframes !== null && qualifiesDataFrames(dStress, dRep);

  return {
    relational_doc: { ready: deployments.relational_doc !== null, passed: rPass, report: rRep },
    locality_schema: { ready: deployments.locality_schema !== null, passed: lPass, report: lRep },
    graphs: { ready: deployments.graphs !== null, passed: gPass, report: gRep },
    event_sourcing: { ready: deployments.event_sourcing !== null, passed: ePass, report: eRep },
    dataframes: { ready: deployments.dataframes !== null, passed: dPass, report: dRep },
    passed: rPass && lPass && gPass && ePass && dPass,
  };
}

export function isValidRelDocConfig(v: unknown): v is RelDocConfig {
  const c = v as RelDocConfig;
  return (
    !!c &&
    relDocModes.includes(c.mode) &&
    typeof c.starWarehouse === "boolean" &&
    typeof c.manyToManyLoad === "boolean"
  );
}
export function isValidLocalityConfig(v: unknown): v is LocalityConfig {
  const c = v as LocalityConfig;
  return (
    !!c &&
    localityModes.includes(c.layout) &&
    schemaPolicies.includes(c.schemaPolicy) &&
    typeof c.heterogeneousFeeds === "boolean"
  );
}
export function isValidGraphConfig(v: unknown): v is GraphConfig {
  const c = v as GraphConfig;
  return (
    !!c &&
    graphEngines.includes(c.engine) &&
    typeof c.graphqlApi === "boolean" &&
    typeof c.variableHops === "boolean"
  );
}
export function isValidEventSourcingConfig(v: unknown): v is EventSourcingConfig {
  const c = v as EventSourcingConfig;
  return (
    !!c &&
    statePatterns.includes(c.pattern) &&
    typeof c.guardSideEffects === "boolean" &&
    typeof c.cryptoShredPii === "boolean"
  );
}
export function isValidDataFramesConfig(v: unknown): v is DataFramesConfig {
  const c = v as DataFramesConfig;
  return (
    !!c &&
    mlDataModes.includes(c.mode) &&
    typeof c.numericEncoding === "boolean" &&
    typeof c.sparseFeatures === "boolean"
  );
}
