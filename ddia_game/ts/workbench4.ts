import ch4Data from "../../docs/ddia_game/ch4.json";
import type {
  BtreeConfig,
  BtreeReport,
  ColumnOlapConfig,
  ColumnOlapReport,
  LsmConfig,
  LsmReport,
  SearchVectorConfig,
  SearchVectorReport,
  SecondaryConfig,
  SecondaryReport,
  StorageAuditReport,
} from "./ch4";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const d = (k: keyof typeof ch4Data.diagrams, zh: boolean) => esc(ch4Data.diagrams[k][zh ? 1 : 0]);
const box = (x: number, y: number, w: number, h: number, title: string, sub: string, fill: string, stroke = "#123e42") =>
  `<g transform="translate(${x},${y})">
    <rect width="${w}" height="${h}" rx="11" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
    <text x="${w / 2}" y="${h / 2 - 4}" fill="${fill === "#134f54" || fill === "#0b6863" || fill === "#ac3b20" ? "#fffbee" : "#123e42"}" font-weight="700">${title}</text>
    <text x="${w / 2}" y="${h / 2 + 15}" fill="${fill === "#134f54" || fill === "#0b6863" || fill === "#ac3b20" ? "#ffe3a8" : "#445f5d"}" font-size="12">${sub}</text>
  </g>`;
const arrow = (x1: number, y1: number, x2: number, y2: number, color = "#123e42", label = "") => {
  const dx = x2 - x1;
  const head = dx >= 0 ? `M${x2} ${y2} l-9 -5 v10 Z` : `M${x2} ${y2} l9 -5 v10 Z`;
  return `<g><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2.4"/>
    <path d="${head}" fill="${color}"/>
    ${label ? `<text x="${(x1 + x2) / 2}" y="${Math.min(y1, y2) - 7}" fill="${color}" font-size="12" font-weight="700">${label}</text>` : ""}</g>`;
};

export function lsmDiagram(cfg: LsmConfig, rep: LsmReport, zh: boolean) {
  const segFill = cfg.layout === "append_hash" ? "#ac3b20" : cfg.layout === "sstable_leveled" ? "#0b6863" : "#d48a29";
  const bloomFill = cfg.bloomFilter ? "#0b6863" : "#e8e3cc";
  const svg = `<svg viewBox="0 0 744 210" role="img" aria-label="LSM">
    ${box(24, 65, 190, 74, d("memtable", zh), `${rep.writeThroughputK}k writes/s`, "#134f54")}
    ${arrow(214, 102, 278, 102, "#0b6863", "flush")}
    ${box(278, 65, 200, 74, d("sstable", zh), `${rep.spaceAmpX}x · ${cfg.layout === "append_hash" ? "Hash" : cfg.layout === "sstable_leveled" ? "Leveled" : "Tiered"}`, segFill)}
    ${arrow(478, 102, 536, 102, cfg.bloomFilter ? "#0b6863" : "#ac3b20", `${rep.missingReadP99}ms`)}
    ${box(536, 65, 184, 74, d("bloom", zh), cfg.bloomFilter ? "0 disk misses" : "OFF", bloomFill)}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("memtable", zh)}</b><span>${rep.writeThroughputK}k/s</span></div>
    <div><b>${d("sstable", zh)}</b><span>${rep.spaceAmpX}x · ${rep.rangeScanOk ? "Range OK" : "No range"}</span></div>
    <div><b>${d("bloom", zh)}</b><span>${rep.missingReadP99} ms</span></div>
  </div>`;
  return svg + compact;
}

export function btreeDiagram(cfg: BtreeConfig, rep: BtreeReport, zh: boolean) {
  const walFill = cfg.mode === "btree_no_wal" ? "#ac3b20" : "#0b6863";
  const pageFill = rep.readP99Ms < 15 && rep.crashSafe ? "#0b6863" : "#ac3b20";
  const svg = `<svg viewBox="0 0 744 210" role="img" aria-label="B-Tree">
    ${box(36, 65, 205, 74, d("walLog", zh), cfg.mode === "btree_no_wal" ? "DISABLED" : "Crash-safe", walFill)}
    ${arrow(241, 102, 315, 102, walFill, cfg.crashDrill ? "crash drill" : "sync")}
    ${box(315, 65, 220, 74, d("btreePage", zh), `Read P99 ${rep.readP99Ms} ms`, pageFill)}
    ${box(560, 65, 160, 74, "Write Amp", `${rep.writeAmpX}x`, "#eef1db")}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("walLog", zh)}</b><span>${rep.crashSafe ? "Safe" : "Corrupt!"}</span></div>
    <div><b>${d("btreePage", zh)}</b><span>P99 ${rep.readP99Ms} ms · ${rep.writeAmpX}x</span></div>
  </div>`;
  return svg + compact;
}

export function secondaryDiagram(cfg: SecondaryConfig, rep: SecondaryReport, zh: boolean) {
  const idxFill = cfg.mode === "covering_plus_mem" ? "#0b6863" : cfg.mode === "clustered_full_copy" ? "#d48a29" : "#134f54";
  const heapFill = rep.heapHops > 0 ? "#ac3b20" : "#eef1db";
  const memFill = cfg.mode === "covering_plus_mem" && cfg.persistWal ? "#0b6863" : "#ac3b20";
  const svg = `<svg viewBox="0 0 744 210" role="img" aria-label="Secondary">
    ${box(24, 65, 210, 74, d("secIndex", zh), `P99 ${rep.lookupP99Ms} ms`, idxFill)}
    ${arrow(234, 102, 294, 102, rep.heapHops > 0 ? "#ac3b20" : "#0b6863", `${rep.heapHops} hops`)}
    ${box(294, 65, 185, 74, d("heapFile", zh), `Write ${rep.writeOverheadX}x`, heapFill)}
    ${arrow(479, 102, 535, 102, memFill, cfg.persistWal ? "WAL" : "RAM")}
    ${box(535, 65, 185, 74, d("memCache", zh), rep.durableRestart ? "Durable" : "Volatile!", memFill)}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("secIndex", zh)}</b><span>P99 ${rep.lookupP99Ms} ms · ${rep.heapHops} hops</span></div>
    <div><b>${d("memCache", zh)}</b><span>Write ${rep.writeOverheadX}x · ${rep.durableRestart ? "WAL OK" : "Volatile"}</span></div>
  </div>`;
  return svg + compact;
}

export function columnOlapDiagram(cfg: ColumnOlapConfig, rep: ColumnOlapReport, zh: boolean) {
  const colFill = cfg.mode === "cloud_col_sorted_vec" ? "#0b6863" : cfg.mode === "col_uncompressed_rowloop" ? "#d48a29" : "#ac3b20";
  const cubeFill = cfg.materializedCube ? "#0b6863" : "#eef1db";
  const svg = `<svg viewBox="0 0 744 210" role="img" aria-label="Columnar">
    ${box(24, 65, 210, 74, d("colStore", zh), `${rep.scannedGb} GB · ${rep.compressionRatioX}x`, colFill)}
    ${arrow(234, 102, 294, 102, colFill, "batches")}
    ${box(294, 65, 195, 74, d("simd", zh), `Scan ${rep.scanMs} ms`, colFill)}
    ${arrow(489, 102, 545, 102, cfg.materializedCube ? "#0b6863" : "#8b795e", "rollup")}
    ${box(545, 65, 175, 74, d("cube", zh), `${rep.dashboardMs} ms`, cubeFill)}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("colStore", zh)}</b><span>${rep.scannedGb} GB · ${rep.compressionRatioX}x</span></div>
    <div><b>${d("simd", zh)}</b><span>${rep.scanMs} ms</span></div>
    <div><b>${d("cube", zh)}</b><span>${rep.dashboardMs} ms</span></div>
  </div>`;
  return svg + compact;
}

export function searchVectorDiagram(cfg: SearchVectorConfig, rep: SearchVectorReport, zh: boolean) {
  const invFill = cfg.mode === "sql_like_scan" ? "#ac3b20" : "#0b6863";
  const vecFill = cfg.mode === "hybrid_bm25_hnsw" ? "#0b6863" : "#ac3b20";
  const rrFill = rep.semanticRecallPct >= 92 && rep.queryP99Ms < 45 ? "#0b6863" : "#ac3b20";
  const svg = `<svg viewBox="0 0 744 210" role="img" aria-label="Search">
    ${box(24, 24, 210, 68, d("inverted", zh), rep.exactKeywordOk ? "BM25 OK" : "SQL LIKE", invFill)}
    ${box(24, 118, 210, 68, d("hnsw", zh), cfg.mode === "hybrid_bm25_hnsw" ? "ANN + R-Tree" : "None", vecFill)}
    ${arrow(234, 58, 340, 96, invFill)}
    ${arrow(234, 152, 340, 114, vecFill)}
    ${box(340, 65, 360, 78, d("rerank", zh), `P99 ${rep.queryP99Ms} ms · Recall ${rep.semanticRecallPct}%`, rrFill)}
  </svg>`;
  const compact = `<div class="compact-cards">
    <div><b>${d("inverted", zh)}</b><span>${rep.exactKeywordOk ? "BM25 OK" : "Full scan"}</span></div>
    <div><b>${d("hnsw", zh)}</b><span>${cfg.mode === "hybrid_bm25_hnsw" ? "HNSW + R-Tree" : "None"}</span></div>
    <div><b>${d("rerank", zh)}</b><span>P99 ${rep.queryP99Ms} ms · ${rep.semanticRecallPct}%</span></div>
  </div>`;
  return svg + compact;
}

export function storageAuditGrid(rep: StorageAuditReport, zh: boolean) {
  const card = (key: keyof typeof ch4Data.tabs, ok: boolean, ready: boolean, detail: string) =>
    `<div class="lineage-node ${ok ? "ok" : "bad"}">
      <small>${ready ? (ok ? "PASS" : "FAIL") : "PENDING"}</small>
      <strong>${esc(ch4Data.tabs[key][zh ? 1 : 0])}</strong>
      <span>${esc(detail)}</span>
    </div>`;
  return `<div class="lineage-grid">
    ${card("lsm_log", rep.lsm_log.passed, rep.lsm_log.ready, `${rep.lsm_log.report.writeThroughputK}k/s · ${rep.lsm_log.report.missingReadP99}ms`)}
    ${card("btree_compare", rep.btree_compare.passed, rep.btree_compare.ready, `P99 ${rep.btree_compare.report.readP99Ms}ms · ${rep.btree_compare.report.crashSafe ? "WAL OK" : "FAIL"}`)}
    ${card("secondary_mem", rep.secondary_mem.passed, rep.secondary_mem.ready, `P99 ${rep.secondary_mem.report.lookupP99Ms}ms · ${rep.secondary_mem.report.heapHops} hops`)}
    ${card("column_olap", rep.column_olap.passed, rep.column_olap.ready, `${rep.column_olap.report.scannedGb}GB · ${rep.column_olap.report.scanMs}ms`)}
    ${card("search_vector", rep.search_vector.passed, rep.search_vector.ready, `${rep.search_vector.report.queryP99Ms}ms · ${rep.search_vector.report.semanticRecallPct}%`)}
  </div>`;
}
