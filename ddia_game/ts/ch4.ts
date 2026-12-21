export type Ch4MissionId = "lsm_log" | "btree_compare" | "secondary_mem" | "column_olap" | "search_vector";
export type Ch4Tab = Ch4MissionId | "synthesis";

export const ch4Missions: readonly Ch4MissionId[] = [
  "lsm_log",
  "btree_compare",
  "secondary_mem",
  "column_olap",
  "search_vector",
];
export const ch4Summary = "id95";
export const ch4Sidebars = ["sidebar_embedded", "sidebar_sequential"] as const;

// Every Chapter 4 leaf topic (21 total) in catalog.json maps to exactly one mission.
export const ch4MissionTopics: Record<Ch4MissionId, readonly string[]> = {
  lsm_log: ["sec_storage_sstable", "id71", "sec_storage_bloom_filter", "sec_storage_lsm_compaction"],
  btree_compare: ["sec_storage_btree_wal", "id76", "id78", "id79", "id80", "id81"],
  secondary_mem: ["sec_storage_index_multicolumn", "sec_storage_index_heap", "sec_storage_inmemory"],
  column_olap: [
    "sec_cloud_data_warehouses",
    "sec_storage_column_compression",
    "id402",
    "id89",
    "sec_storage_vectorized",
    "sec_storage_materialized_views",
  ],
  search_vector: ["sec_storage_full_text", "id94"],
};

export const ch4LeafTopics: readonly string[] = ch4Missions.flatMap((m) => [...ch4MissionTopics[m]]);

export const ch4MissionCheckpoints: Record<Ch4MissionId, readonly string[]> = {
  lsm_log: ["cp4_sstable_memtable", "cp4_bloom_missing"],
  btree_compare: ["cp4_btree_wal", "cp4_btree_vs_lsm"],
  secondary_mem: ["cp4_concat_index", "cp4_inmemory_speed"],
  column_olap: ["cp4_column_rle", "cp4_vectorized_cpu"],
  search_vector: ["cp4_inverted_index", "cp4_vector_ann"],
};

export const ch4CheckpointAnswers: Record<string, number> = {
  cp4_sstable_memtable: 0,
  cp4_bloom_missing: 1,
  cp4_btree_wal: 0,
  cp4_btree_vs_lsm: 1,
  cp4_concat_index: 0,
  cp4_inmemory_speed: 1,
  cp4_column_rle: 0,
  cp4_vectorized_cpu: 1,
  cp4_inverted_index: 0,
  cp4_vector_ann: 1,
};

export function topicToCh4Tab(anchor: string): Ch4Tab | undefined {
  if (anchor === "sec_storage_oltp" || anchor === "sec_storage_log_structured" || anchor === "sidebar_embedded")
    return "lsm_log";
  if (
    anchor === "sec_storage_b_trees" ||
    anchor === "sec_storage_btree_lsm_comparison" ||
    anchor === "sidebar_sequential"
  )
    return "btree_compare";
  if (anchor === "sec_storage_analytics" || anchor === "sec_storage_column") return "column_olap";
  if (anchor === "sec_storage_multidimensional") return "search_vector";
  if (anchor === ch4Summary) return "synthesis";
  for (const m of ch4Missions) {
    if (ch4MissionTopics[m].includes(anchor)) return m;
  }
  return undefined;
}

// Mission 1: Log-Structured Storage, SSTables, Bloom Filters & Compaction
export const lsmLayouts = ["append_hash", "sstable_size_tiered", "sstable_leveled"] as const;
export type LsmLayout = (typeof lsmLayouts)[number];
export interface LsmConfig {
  layout: LsmLayout;
  bloomFilter: boolean;
  missingKeyBurst: boolean;
}
export const initialLsm: LsmConfig = {
  layout: "append_hash",
  bloomFilter: false,
  missingKeyBurst: true,
};

// Mission 2: B-Trees vs LSM-Trees & Crash Recovery
export const btreeModes = ["btree_no_wal", "lsm_heavy_compaction", "btree_wal_cow"] as const;
export type BtreeMode = (typeof btreeModes)[number];
export interface BtreeConfig {
  mode: BtreeMode;
  readHeavyMix: boolean;
  crashDrill: boolean;
}
export const initialBtree: BtreeConfig = {
  mode: "btree_no_wal",
  readHeavyMix: true,
  crashDrill: true,
};

// Mission 3: Secondary Indexes, Covering Indexes & In-Memory Engines
export const secondaryModes = ["heap_lookup_only", "clustered_full_copy", "covering_plus_mem"] as const;
export type SecondaryMode = (typeof secondaryModes)[number];
export interface SecondaryConfig {
  mode: SecondaryMode;
  hotDashboardQuery: boolean;
  persistWal: boolean;
}
export const initialSecondary: SecondaryConfig = {
  mode: "heap_lookup_only",
  hotDashboardQuery: true,
  persistWal: false,
};

// Mission 4: Cloud Warehouses, Column Storage, Compression & Vectorization
export const olapStorageModes = ["row_oriented_scan", "col_uncompressed_rowloop", "cloud_col_sorted_vec"] as const;
export type OlapStorageMode = (typeof olapStorageModes)[number];
export interface ColumnOlapConfig {
  mode: OlapStorageMode;
  materializedCube: boolean;
  wideTableScan: boolean;
}
export const initialColumnOlap: ColumnOlapConfig = {
  mode: "row_oriented_scan",
  materializedCube: false,
  wideTableScan: true,
};

// Mission 5: Multidimensional, Full-Text & Vector Embeddings
export const searchModes = ["sql_like_scan", "inverted_only", "hybrid_bm25_hnsw"] as const;
export type SearchMode = (typeof searchModes)[number];
export interface SearchVectorConfig {
  mode: SearchMode;
  semanticQueries: boolean;
  rerankHybrid: boolean;
}
export const initialSearchVector: SearchVectorConfig = {
  mode: "sql_like_scan",
  semanticQueries: true,
  rerankHybrid: false,
};

export interface Ch4Deployments {
  lsm_log: LsmConfig | null;
  btree_compare: BtreeConfig | null;
  secondary_mem: SecondaryConfig | null;
  column_olap: ColumnOlapConfig | null;
  search_vector: SearchVectorConfig | null;
}

export function emptyCh4Deployments(): Ch4Deployments {
  return {
    lsm_log: null,
    btree_compare: null,
    secondary_mem: null,
    column_olap: null,
    search_vector: null,
  };
}

function lcg(seed: number) {
  let state = seed >>> 0;
  return (range: number) => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return Math.floor((range * state) / 4294967296);
  };
}

export interface LsmReport {
  writeThroughputK: number;
  missingReadP99: number;
  spaceAmpX: number;
  rangeScanOk: boolean;
}

export function simulateLsm(config: LsmConfig, seed = 1001): LsmReport {
  const rand = lcg(seed);
  const reads: number[] = [];
  for (let i = 0; i < 1000; i++) {
    let ms = 6 + rand(8);
    if (config.layout === "append_hash") {
      ms = config.missingKeyBurst ? 4 + rand(5) : 5 + rand(6);
    } else if (config.layout === "sstable_size_tiered") {
      ms = config.missingKeyBurst ? (config.bloomFilter ? 10 + rand(12) : 48 + rand(44)) : 12 + rand(14);
    } else {
      ms = config.missingKeyBurst ? (config.bloomFilter ? 6 + rand(10) : 34 + rand(32)) : 9 + rand(11);
    }
    reads.push(ms);
  }
  reads.sort((a, b) => a - b);
  const writeThroughputK =
    config.layout === "append_hash" ? 42 : config.layout === "sstable_size_tiered" ? 38 : 31;
  const spaceAmpX =
    config.layout === "append_hash" ? 2.6 : config.layout === "sstable_size_tiered" ? 2.1 : 1.2;
  const rangeScanOk = config.layout !== "append_hash";
  return {
    writeThroughputK,
    missingReadP99: reads[989],
    spaceAmpX,
    rangeScanOk,
  };
}

export function qualifiesLsm(config: LsmConfig, report = simulateLsm(config)) {
  return (
    config.missingKeyBurst &&
    report.writeThroughputK >= 25 &&
    report.missingReadP99 < 25 &&
    report.spaceAmpX <= 1.4 &&
    report.rangeScanOk
  );
}

export interface BtreeReport {
  readP99Ms: number;
  writeAmpX: number;
  crashSafe: boolean;
  tailPredictable: boolean;
}

export function simulateBtree(config: BtreeConfig, seed = 1002): BtreeReport {
  const rand = lcg(seed);
  const reads: number[] = [];
  for (let i = 0; i < 1000; i++) {
    let ms = 6 + rand(6);
    if (config.mode === "lsm_heavy_compaction") {
      // Compaction pauses inflate read tail under read-heavy load, though write amp stays low.
      ms = config.readHeavyMix ? 14 + (i % 19 === 0 ? 38 + rand(25) : rand(14)) : 8 + rand(9);
    } else {
      ms = config.readHeavyMix ? 5 + rand(7) : 7 + rand(8);
    }
    reads.push(ms);
  }
  reads.sort((a, b) => a - b);
  const writeAmpX = config.mode === "lsm_heavy_compaction" ? 2.1 : 3.4;
  const crashSafe = !config.crashDrill || config.mode !== "btree_no_wal";
  const tailPredictable = config.mode !== "lsm_heavy_compaction" || !config.readHeavyMix;
  return {
    readP99Ms: reads[989],
    writeAmpX,
    crashSafe,
    tailPredictable,
  };
}

export function qualifiesBtree(config: BtreeConfig, report = simulateBtree(config)) {
  return (
    config.readHeavyMix &&
    config.crashDrill &&
    report.readP99Ms < 15 &&
    report.writeAmpX <= 4 &&
    report.crashSafe &&
    report.tailPredictable
  );
}

export interface SecondaryReport {
  lookupP99Ms: number;
  heapHops: number;
  writeOverheadX: number;
  durableRestart: boolean;
}

export function simulateSecondary(config: SecondaryConfig, seed = 1003): SecondaryReport {
  const rand = lcg(seed);
  const samples: number[] = [];
  for (let i = 0; i < 1000; i++) {
    let ms = 4 + rand(5);
    if (config.mode === "heap_lookup_only") {
      ms = config.hotDashboardQuery ? 24 + rand(22) : 11 + rand(10);
    } else if (config.mode === "clustered_full_copy") {
      ms = 6 + rand(8);
    } else {
      ms = 2 + rand(4);
    }
    samples.push(ms);
  }
  samples.sort((a, b) => a - b);
  const heapHops = config.mode === "heap_lookup_only" ? 2 : 0;
  const writeOverheadX =
    config.mode === "clustered_full_copy" ? 2.8 : config.mode === "heap_lookup_only" ? 1.1 : 1.2;
  const durableRestart = config.mode !== "covering_plus_mem" || config.persistWal;
  return {
    lookupP99Ms: samples[989],
    heapHops,
    writeOverheadX,
    durableRestart,
  };
}

export function qualifiesSecondary(config: SecondaryConfig, report = simulateSecondary(config)) {
  return (
    config.hotDashboardQuery &&
    report.lookupP99Ms < 8 &&
    report.heapHops === 0 &&
    report.writeOverheadX <= 1.3 &&
    report.durableRestart
  );
}

export interface ColumnOlapReport {
  scannedGb: number;
  scanMs: number;
  compressionRatioX: number;
  dashboardMs: number;
}

export function simulateColumnOlap(config: ColumnOlapConfig, _seed = 1004): ColumnOlapReport {
  const scale = config.wideTableScan ? 1 : 0.25;
  const scannedGb =
    config.mode === "row_oriented_scan"
      ? Number((42 * scale).toFixed(1))
      : config.mode === "col_uncompressed_rowloop"
        ? Number((5.2 * scale).toFixed(1))
        : Number((0.9 * scale).toFixed(1));
  const scanMs =
    config.mode === "row_oriented_scan"
      ? Math.round(6400 * scale)
      : config.mode === "col_uncompressed_rowloop"
        ? Math.round(1450 * scale)
        : Math.round(210 * scale);
  const compressionRatioX =
    config.mode === "row_oriented_scan" ? 1.3 : config.mode === "col_uncompressed_rowloop" ? 2.4 : 8.2;
  const dashboardMs = config.materializedCube ? 14 : Math.min(scanMs, 480);
  return {
    scannedGb,
    scanMs,
    compressionRatioX,
    dashboardMs,
  };
}

export function qualifiesColumnOlap(config: ColumnOlapConfig, report = simulateColumnOlap(config)) {
  return (
    config.wideTableScan &&
    report.scannedGb <= 1.5 &&
    report.scanMs < 400 &&
    report.compressionRatioX >= 6 &&
    report.dashboardMs < 25
  );
}

export interface SearchVectorReport {
  queryP99Ms: number;
  semanticRecallPct: number;
  exactKeywordOk: boolean;
  geoTextOk: boolean;
}

export function simulateSearchVector(config: SearchVectorConfig, seed = 1005): SearchVectorReport {
  const rand = lcg(seed);
  const samples: number[] = [];
  for (let i = 0; i < 1000; i++) {
    let ms = 18 + rand(16);
    if (config.mode === "sql_like_scan") {
      ms = 420 + rand(260);
    } else if (config.mode === "inverted_only") {
      ms = 14 + rand(12);
    } else {
      ms = 16 + rand(18) + (config.rerankHybrid ? 4 : 0);
    }
    samples.push(ms);
  }
  samples.sort((a, b) => a - b);
  const semanticRecallPct =
    config.mode === "sql_like_scan"
      ? 28
      : config.mode === "inverted_only"
        ? config.semanticQueries
          ? 44
          : 95
        : config.rerankHybrid
          ? 96
          : 86;
  const exactKeywordOk = config.mode !== "sql_like_scan";
  const geoTextOk = config.mode === "hybrid_bm25_hnsw";
  return {
    queryP99Ms: samples[989],
    semanticRecallPct,
    exactKeywordOk,
    geoTextOk,
  };
}

export function qualifiesSearchVector(config: SearchVectorConfig, report = simulateSearchVector(config)) {
  return (
    config.semanticQueries &&
    report.queryP99Ms < 45 &&
    report.semanticRecallPct >= 92 &&
    report.exactKeywordOk &&
    report.geoTextOk
  );
}

export interface StorageAuditReport {
  lsm_log: { ready: boolean; passed: boolean; report: LsmReport };
  btree_compare: { ready: boolean; passed: boolean; report: BtreeReport };
  secondary_mem: { ready: boolean; passed: boolean; report: SecondaryReport };
  column_olap: { ready: boolean; passed: boolean; report: ColumnOlapReport };
  search_vector: { ready: boolean; passed: boolean; report: SearchVectorReport };
  passed: boolean;
}

export function runStorageAudit(deployments: Ch4Deployments): StorageAuditReport {
  const lCfg = deployments.lsm_log ?? initialLsm;
  const bCfg = deployments.btree_compare ?? initialBtree;
  const sCfg = deployments.secondary_mem ?? initialSecondary;
  const cCfg = deployments.column_olap ?? initialColumnOlap;
  const vCfg = deployments.search_vector ?? initialSearchVector;

  const lStress: LsmConfig = { ...lCfg, missingKeyBurst: true };
  const bStress: BtreeConfig = { ...bCfg, readHeavyMix: true, crashDrill: true };
  const sStress: SecondaryConfig = { ...sCfg, hotDashboardQuery: true };
  const cStress: ColumnOlapConfig = { ...cCfg, wideTableScan: true };
  const vStress: SearchVectorConfig = { ...vCfg, semanticQueries: true };

  const lRep = simulateLsm(lStress, 1101);
  const bRep = simulateBtree(bStress, 1102);
  const sRep = simulateSecondary(sStress, 1103);
  const cRep = simulateColumnOlap(cStress, 1104);
  const vRep = simulateSearchVector(vStress, 1105);

  const lPass = deployments.lsm_log !== null && qualifiesLsm(lStress, lRep);
  const bPass = deployments.btree_compare !== null && qualifiesBtree(bStress, bRep);
  const sPass = deployments.secondary_mem !== null && qualifiesSecondary(sStress, sRep);
  const cPass = deployments.column_olap !== null && qualifiesColumnOlap(cStress, cRep);
  const vPass = deployments.search_vector !== null && qualifiesSearchVector(vStress, vRep);

  return {
    lsm_log: { ready: deployments.lsm_log !== null, passed: lPass, report: lRep },
    btree_compare: { ready: deployments.btree_compare !== null, passed: bPass, report: bRep },
    secondary_mem: { ready: deployments.secondary_mem !== null, passed: sPass, report: sRep },
    column_olap: { ready: deployments.column_olap !== null, passed: cPass, report: cRep },
    search_vector: { ready: deployments.search_vector !== null, passed: vPass, report: vRep },
    passed: lPass && bPass && sPass && cPass && vPass,
  };
}

export function isValidLsmConfig(v: unknown): v is LsmConfig {
  const c = v as LsmConfig;
  return (
    !!c &&
    lsmLayouts.includes(c.layout) &&
    typeof c.bloomFilter === "boolean" &&
    typeof c.missingKeyBurst === "boolean"
  );
}
export function isValidBtreeConfig(v: unknown): v is BtreeConfig {
  const c = v as BtreeConfig;
  return (
    !!c &&
    btreeModes.includes(c.mode) &&
    typeof c.readHeavyMix === "boolean" &&
    typeof c.crashDrill === "boolean"
  );
}
export function isValidSecondaryConfig(v: unknown): v is SecondaryConfig {
  const c = v as SecondaryConfig;
  return (
    !!c &&
    secondaryModes.includes(c.mode) &&
    typeof c.hotDashboardQuery === "boolean" &&
    typeof c.persistWal === "boolean"
  );
}
export function isValidColumnOlapConfig(v: unknown): v is ColumnOlapConfig {
  const c = v as ColumnOlapConfig;
  return (
    !!c &&
    olapStorageModes.includes(c.mode) &&
    typeof c.materializedCube === "boolean" &&
    typeof c.wideTableScan === "boolean"
  );
}
export function isValidSearchVectorConfig(v: unknown): v is SearchVectorConfig {
  const c = v as SearchVectorConfig;
  return (
    !!c &&
    searchModes.includes(c.mode) &&
    typeof c.semanticQueries === "boolean" &&
    typeof c.rerankHybrid === "boolean"
  );
}
