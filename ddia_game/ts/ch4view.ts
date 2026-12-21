import ch1Data from "../../docs/ddia_game/ch1.json";
import ch4Data from "../../docs/ddia_game/ch4.json";
import {
  btreeModes,
  ch4MissionCheckpoints,
  ch4Missions,
  ch4MissionTopics,
  ch4Summary,
  initialBtree,
  initialColumnOlap,
  initialLsm,
  initialSearchVector,
  initialSecondary,
  lsmLayouts,
  olapStorageModes,
  qualifiesBtree,
  qualifiesColumnOlap,
  qualifiesLsm,
  qualifiesSearchVector,
  qualifiesSecondary,
  runStorageAudit,
  searchModes,
  secondaryModes,
  simulateBtree,
  simulateColumnOlap,
  simulateLsm,
  simulateSearchVector,
  simulateSecondary,
  type BtreeConfig,
  type BtreeMode,
  type BtreeReport,
  type Ch4MissionId,
  type Ch4Tab,
  type ColumnOlapConfig,
  type ColumnOlapReport,
  type LsmConfig,
  type LsmLayout,
  type LsmReport,
  type OlapStorageMode,
  type SearchMode,
  type SearchVectorConfig,
  type SearchVectorReport,
  type SecondaryConfig,
  type SecondaryMode,
  type SecondaryReport,
  type StorageAuditReport,
} from "./ch4";
import {
  ch4DeployedCount,
  ch4MissionCheckpointsComplete,
  completeCh4Synthesis,
  deployCh4,
  isDockedAt,
  type World,
} from "./engine";
import {
  btreeDiagram,
  columnOlapDiagram,
  lsmDiagram,
  searchVectorDiagram,
  secondaryDiagram,
  storageAuditGrid,
} from "./workbench4";
import type { Ch2RenderCtx } from "./ch2view";

export type Ch4Role = keyof typeof ch4Data.harbor.roles;

const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const btn = (action: string, label: string, style = "", disabled = false) =>
  `<button data-action="${action}" class="${style}" ${disabled ? "disabled" : ""}>${label}</button>`;

export let ch4Tab: Ch4Tab = "lsm_log";
export let ch4Role: Ch4Role = "lsm";
let lsmCfg: LsmConfig = { ...initialLsm };
let btreeCfg: BtreeConfig = { ...initialBtree };
let secCfg: SecondaryConfig = { ...initialSecondary };
let olapCfg: ColumnOlapConfig = { ...initialColumnOlap };
let vecCfg: SearchVectorConfig = { ...initialSearchVector };

let lsmRep: LsmReport = simulateLsm(lsmCfg);
let btreeRep: BtreeReport = simulateBtree(btreeCfg);
let secRep: SecondaryReport = simulateSecondary(secCfg);
let olapRep: ColumnOlapReport = simulateColumnOlap(olapCfg);
let vecRep: SearchVectorReport = simulateSearchVector(vecCfg);
let auditRep: StorageAuditReport = runStorageAudit({
  lsm_log: null,
  btree_compare: null,
  secondary_mem: null,
  column_olap: null,
  search_vector: null,
});

let ch4History: Record<Ch4MissionId, { label: string; summary: string; pass: boolean }[]> = {
  lsm_log: [],
  btree_compare: [],
  secondary_mem: [],
  column_olap: [],
  search_vector: [],
};

export function setCh4Tab(tab: Ch4Tab) {
  ch4Tab = tab;
}
export function setCh4Role(r: Ch4Role) {
  ch4Role = r;
}

export function resetCh4History() {
  ch4Role = "lsm";
  ch4Tab = "lsm_log";
  ch4History = {
    lsm_log: [],
    btree_compare: [],
    secondary_mem: [],
    column_olap: [],
    search_vector: [],
  };
}

export function syncCh4FromWorld(world: World) {
  lsmCfg = { ...(world.ch4Deployments.lsm_log ?? initialLsm) };
  btreeCfg = { ...(world.ch4Deployments.btree_compare ?? initialBtree) };
  secCfg = { ...(world.ch4Deployments.secondary_mem ?? initialSecondary) };
  olapCfg = { ...(world.ch4Deployments.column_olap ?? initialColumnOlap) };
  vecCfg = { ...(world.ch4Deployments.search_vector ?? initialSearchVector) };
  lsmRep = simulateLsm(lsmCfg);
  btreeRep = simulateBtree(btreeCfg);
  secRep = simulateSecondary(secCfg);
  olapRep = simulateColumnOlap(olapCfg);
  vecRep = simulateSearchVector(vecCfg);
  auditRep = runStorageAudit(world.ch4Deployments);
}

export function ch4AnchorForTab(tab: Ch4Tab) {
  if (tab === "lsm_log") return "sec_storage_log_structured";
  if (tab === "btree_compare") return "sec_storage_b_trees";
  if (tab === "secondary_mem") return "sec_storage_index_multicolumn";
  if (tab === "column_olap") return "sec_storage_column";
  if (tab === "search_vector") return "sec_storage_multidimensional";
  return ch4Summary;
}

function pushHist(m: Ch4MissionId, label: string, summary: string, pass: boolean) {
  ch4History[m] = [{ label, summary, pass }, ...ch4History[m].filter((x) => x.label !== label)].slice(0, 4);
}

export function runCh4Simulation(tab: Ch4Tab, world: World, zh: boolean) {
  const c1 = ch1Data.common;
  const passLbl = (ok: boolean) => (ok ? c1.statusPass[zh ? 1 : 0] : c1.statusFail[zh ? 1 : 0]);
  if (tab === "lsm_log") {
    lsmRep = simulateLsm(lsmCfg);
    const ok = qualifiesLsm(lsmCfg, lsmRep);
    pushHist(
      tab,
      `${lsmCfg.layout}${lsmCfg.bloomFilter ? "+bloom" : ""}`,
      `${lsmRep.writeThroughputK}k/s · ${lsmRep.missingReadP99}ms · ${lsmRep.spaceAmpX}x · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "btree_compare") {
    btreeRep = simulateBtree(btreeCfg);
    const ok = qualifiesBtree(btreeCfg, btreeRep);
    pushHist(
      tab,
      `${btreeCfg.mode}${btreeCfg.crashDrill ? "+crash" : ""}`,
      `P99 ${btreeRep.readP99Ms}ms · ${btreeRep.writeAmpX}x · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "secondary_mem") {
    secRep = simulateSecondary(secCfg);
    const ok = qualifiesSecondary(secCfg, secRep);
    pushHist(
      tab,
      `${secCfg.mode}${secCfg.persistWal ? "+WAL" : ""}`,
      `P99 ${secRep.lookupP99Ms}ms · ${secRep.heapHops} hops · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "column_olap") {
    olapRep = simulateColumnOlap(olapCfg);
    const ok = qualifiesColumnOlap(olapCfg, olapRep);
    pushHist(
      tab,
      `${olapCfg.mode}${olapCfg.materializedCube ? "+cube" : ""}`,
      `${olapRep.scannedGb}GB · ${olapRep.scanMs}ms · BI ${olapRep.dashboardMs}ms · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "search_vector") {
    vecRep = simulateSearchVector(vecCfg);
    const ok = qualifiesSearchVector(vecCfg, vecRep);
    pushHist(
      tab,
      `${vecCfg.mode}${vecCfg.rerankHybrid ? "+rerank" : ""}`,
      `P99 ${vecRep.queryP99Ms}ms · Recall ${vecRep.semanticRecallPct}% · ${passLbl(ok)}`,
      ok,
    );
  } else {
    auditRep = runStorageAudit(world.ch4Deployments);
  }
}

export function handleCh4Pick(group: string, val: string, world: World, zh: boolean) {
  if (group === "llay") lsmCfg.layout = val as LsmLayout;
  else if (group === "bmode") btreeCfg.mode = val as BtreeMode;
  else if (group === "smode") secCfg.mode = val as SecondaryMode;
  else if (group === "cmode") olapCfg.mode = val as OlapStorageMode;
  else if (group === "vmode") vecCfg.mode = val as SearchMode;
  runCh4Simulation(ch4Tab, world, zh);
}

export function handleCh4Input(field: HTMLInputElement, world: World, zh: boolean) {
  if (field.id === "ch4-l-bloom") lsmCfg.bloomFilter = field.checked;
  if (field.id === "ch4-l-burst") lsmCfg.missingKeyBurst = field.checked;
  if (field.id === "ch4-b-read") btreeCfg.readHeavyMix = field.checked;
  if (field.id === "ch4-b-crash") btreeCfg.crashDrill = field.checked;
  if (field.id === "ch4-s-hot") secCfg.hotDashboardQuery = field.checked;
  if (field.id === "ch4-s-wal") secCfg.persistWal = field.checked;
  if (field.id === "ch4-c-cube") olapCfg.materializedCube = field.checked;
  if (field.id === "ch4-c-wide") olapCfg.wideTableScan = field.checked;
  if (field.id === "ch4-v-sem") vecCfg.semanticQueries = field.checked;
  if (field.id === "ch4-v-rr") vecCfg.rerankHybrid = field.checked;
  runCh4Simulation(ch4Tab, world, zh);
}

export function deployCurrentCh4(world: World) {
  if (ch4Tab === "synthesis") return false;
  const payload =
    ch4Tab === "lsm_log"
      ? ({ mission: "lsm_log", config: lsmCfg } as const)
      : ch4Tab === "btree_compare"
        ? ({ mission: "btree_compare", config: btreeCfg } as const)
        : ch4Tab === "secondary_mem"
          ? ({ mission: "secondary_mem", config: secCfg } as const)
          : ch4Tab === "column_olap"
            ? ({ mission: "column_olap", config: olapCfg } as const)
            : ({ mission: "search_vector", config: vecCfg } as const);
  if (!deployCh4(world, payload)) return false;
  auditRep = runStorageAudit(world.ch4Deployments);
  const idx = ch4Missions.indexOf(ch4Tab);
  ch4Tab = idx >= 0 && idx < ch4Missions.length - 1 ? ch4Missions[idx + 1] : "synthesis";
  return true;
}

export function certifyCurrentCh4(world: World) {
  auditRep = runStorageAudit(world.ch4Deployments);
  return completeCh4Synthesis(world);
}

export function indexHarborPins(world: World, zh: boolean) {
  const list: Ch4Role[] = ["lsm", "btree", "sec", "col", "vec"];
  const dep = world.ch4Deployments;
  const statusOf = (r: Ch4Role) => {
    if (r === "lsm") return dep.lsm_log ? "LSM+Bloom" : "Hash";
    if (r === "btree") return dep.btree_compare ? "B-Tree+WAL" : "No WAL";
    if (r === "sec") return dep.secondary_mem ? "Cover+RAM" : "Heap";
    if (r === "col") return dep.column_olap ? "Col+SIMD" : "Row";
    return dep.search_vector ? "BM25+HNSW" : "LIKE";
  };
  return list
    .map((r) => {
      const info = ch4Data.harbor.roles[r];
      return btn(
        "ch4role-" + r,
        `<b>${esc(info[zh ? 1 : 0])}</b><span>${esc(statusOf(r))}</span>`,
        `pin role ch4role-${r}` + (ch4Role === r ? " selected" : ""),
      );
    })
    .join("");
}

export function ch4RoleInfoHtml(zh: boolean) {
  const info = ch4Data.harbor.roles[ch4Role];
  return `<div class="primer" id="ch4role"><b>${esc(info[zh ? 1 : 0])}</b><p>${esc(info[zh ? 3 : 2])}</p></div>`;
}

export function renderCh4WorkbenchHtml(ctx: Ch2RenderCtx) {
  const { world, zh, entries, readButton, renderCheckpointGroup, choiceCards, focusWrap, nextStepBanner } = ctx;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const c1 = ch1Data.common;
  const c4 = ch4Data.common;
  const firstMissing = ch4Missions.find((id) => world.ch4Deployments[id] === null);

  const tabsHtml = ([...ch4Missions, "synthesis"] as Ch4Tab[])
    .map((id) => {
      const isDone = id === "synthesis" ? world.ch4SynthesisPassed : world.ch4Deployments[id] !== null;
      const lbl = p(ch4Data.tabs[id]) + (isDone ? " ✓" : "");
      const focusTab = ch4Tab === "synthesis" && id === firstMissing;
      return btn(
        "ch4tab-" + id,
        (focusTab ? "👉 " : "") + esc(lbl),
        (ch4Tab === id ? "active " : "") + (isDone ? "done " : "") + (focusTab ? "next-focus" : ""),
      );
    })
    .join("");

  const anchor = ch4AnchorForTab(ch4Tab);
  const docked4 = isDockedAt(world, 4);

  if (ch4Tab === "synthesis") {
    auditRep = runStorageAudit(world.ch4Deployments);
    const s = ch4Data.missions.synthesis;
    const allDeployed = ch4DeployedCount(world) === 5;
    const passed = auditRep.passed;
    const statusText = !allDeployed ? p(s.needAll) : passed ? p(s.passedMsg) : p(s.failedMsg);
    const synthMsg = world.ch4SynthesisPassed
      ? p(c4.guideSynthDone)
      : !allDeployed || !passed
        ? p(c4.guideSynthNeed)
        : docked4
          ? p(c4.guideSynthReady)
          : p(c4.guideReturn);
    const banner = nextStepBanner(
      allDeployed && passed ? 3 : 2,
      allDeployed,
      passed,
      world.ch4SynthesisPassed,
      synthMsg,
    );
    const actionBlock = world.ch4SynthesisPassed
      ? `<p class="feedback">${esc(p(s.certified))}</p>` +
        focusWrap(btn("isle-6", esc(p(ch1Data.harbor.sailTo6)), "primary"), true, p(c1.nextStepTag))
      : passed && !docked4
        ? focusWrap(btn("sail-4", esc(p(c4.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
        : focusWrap(
            btn("ch4certify", esc(p(s.complete)), "primary", !(passed && docked4)),
            passed && docked4,
            p(c1.pointerCertify),
          );
    return `<section class="instrument">
      ${btn("ch4source", esc(p(s.source)) + " ↗", "reference")}
      <h1>${esc(p(s.title))}</h1>
      ${readButton(4, ch4Summary)}
      <div class="wb-tabs">${tabsHtml}</div>
      ${banner}
      <p>${esc(p(s.brief))}</p>
      ${storageAuditGrid(auditRep, zh)}
      <div id="controls">${btn("ch4sim", esc(p(s.run)), "")}</div>
    </section><aside>
      <b>${esc(p(c4.workbenchTitle))}</b>
      <p class="callout ${passed ? "is-ok" : "is-wrong"}">${esc(statusText)}</p>
      ${actionBlock}
    </aside>`;
  }

  const m = ch4Tab;
  const cpsOk = ch4MissionCheckpointsComplete(world, m);
  const remainingCps = ch4MissionCheckpoints[m].filter((id) => !world.ch1Checkpoints.includes(id)).length;
  const topicChips = ch4MissionTopics[m]
    .map((tid) => {
      const row = entries.find((e) => e[0] === 4 && e[2] === tid);
      const mastered = world.masteredTopics.includes(tid);
      return `<span class="chip ${mastered ? "done" : ""}">${row ? esc(row[zh ? 4 : 3]) : tid}${mastered ? " ✓" : ""}</span>`;
    })
    .join("");

  let titleText = "",
    sourceText = "",
    briefText = "",
    targetsText = "",
    assumptionsText = "",
    diagramHtml = "",
    metricsHtml = "",
    controlsHtml = "",
    adviceText = "",
    simPassed = false;

  if (m === "lsm_log") {
    const txt = ch4Data.missions.lsm_log;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesLsm(lsmCfg, lsmRep);
    const needTune = cpsOk && !simPassed;
    const fBurst = needTune && !lsmCfg.missingKeyBurst;
    const fLay = needTune && !fBurst && lsmCfg.layout !== "sstable_leveled";
    const fBloom = needTune && !fBurst && !fLay && !lsmCfg.bloomFilter;
    diagramHtml = lsmDiagram(lsmCfg, lsmRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${lsmRep.writeThroughputK >= 25 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.writeThroughputK))}</small><b>${lsmRep.writeThroughputK}k/s</b></div>
      <div class="metric-card ${lsmRep.missingReadP99 < 25 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.missingReadP99))}</small><b>${lsmRep.missingReadP99} ms</b></div>
      <div class="metric-card ${lsmRep.spaceAmpX <= 1.4 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.spaceAmpX))}</small><b>${lsmRep.spaceAmpX}×</b></div>
      <div class="metric-card ${lsmRep.rangeScanOk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.rangeScanOk))}</small><b>${esc(p(lsmRep.rangeScanOk ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.layout),
        "ch4pick-llay",
        lsmLayouts,
        lsmCfg.layout,
        (v) => p(txt.controls[`layout_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`layout_${v}_info` as keyof typeof txt.controls]),
        fLay,
      ) +
      focusWrap(
        `<label><input id="ch4-l-bloom" type="checkbox" ${lsmCfg.bloomFilter ? "checked" : ""}> ${esc(p(txt.controls.bloomFilter))}</label>`,
        fBloom,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch4-l-burst" type="checkbox" ${lsmCfg.missingKeyBurst ? "checked" : ""}> ${esc(p(txt.controls.missingKeyBurst))}</label>`,
        fBurst,
        p(c1.pointerTune),
      );
    adviceText = !lsmCfg.missingKeyBurst
      ? p(txt.advice.enableBurst)
      : !lsmRep.rangeScanOk
        ? p(txt.advice.hashNoRange)
        : lsmRep.spaceAmpX > 1.4
          ? p(txt.advice.spaceHigh)
          : !lsmCfg.bloomFilter
            ? p(txt.advice.needBloom)
            : p(c4.passMission);
  } else if (m === "btree_compare") {
    const txt = ch4Data.missions.btree_compare;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesBtree(btreeCfg, btreeRep);
    const needTune = cpsOk && !simPassed;
    const fDrill = needTune && (!btreeCfg.readHeavyMix || !btreeCfg.crashDrill);
    const fMode = needTune && !fDrill && btreeCfg.mode !== "btree_wal_cow";
    diagramHtml = btreeDiagram(btreeCfg, btreeRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${btreeRep.readP99Ms < 15 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.readP99Ms))}</small><b>${btreeRep.readP99Ms} ms</b></div>
      <div class="metric-card ${btreeRep.writeAmpX <= 4 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.writeAmpX))}</small><b>${btreeRep.writeAmpX}×</b></div>
      <div class="metric-card ${btreeRep.crashSafe ? "ok" : "bad"}"><small>${esc(p(txt.metrics.crashSafe))}</small><b>${esc(p(btreeRep.crashSafe ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${btreeRep.tailPredictable ? "ok" : "bad"}"><small>${esc(p(txt.metrics.tailPredictable))}</small><b>${esc(p(btreeRep.tailPredictable ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch4pick-bmode",
        btreeModes,
        btreeCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch4-b-read" type="checkbox" ${btreeCfg.readHeavyMix ? "checked" : ""}> ${esc(p(txt.controls.readHeavyMix))}</label>`,
        needTune && !btreeCfg.readHeavyMix,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch4-b-crash" type="checkbox" ${btreeCfg.crashDrill ? "checked" : ""}> ${esc(p(txt.controls.crashDrill))}</label>`,
        needTune && btreeCfg.readHeavyMix && !btreeCfg.crashDrill,
        p(c1.pointerTune),
      );
    adviceText = !btreeCfg.readHeavyMix || !btreeCfg.crashDrill
      ? p(txt.advice.enableDrill)
      : !btreeRep.crashSafe
        ? p(txt.advice.noWalUnsafe)
        : !btreeRep.tailPredictable
          ? p(txt.advice.lsmTail)
          : p(c4.passMission);
  } else if (m === "secondary_mem") {
    const txt = ch4Data.missions.secondary_mem;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesSecondary(secCfg, secRep);
    const needTune = cpsOk && !simPassed;
    const fHot = needTune && !secCfg.hotDashboardQuery;
    const fMode = needTune && !fHot && secCfg.mode !== "covering_plus_mem";
    const fWal = needTune && !fHot && !fMode && !secCfg.persistWal;
    diagramHtml = secondaryDiagram(secCfg, secRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${secRep.lookupP99Ms < 8 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.lookupP99Ms))}</small><b>${secRep.lookupP99Ms} ms</b></div>
      <div class="metric-card ${secRep.heapHops === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.heapHops))}</small><b>${secRep.heapHops}</b></div>
      <div class="metric-card ${secRep.writeOverheadX <= 1.3 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.writeOverheadX))}</small><b>${secRep.writeOverheadX}×</b></div>
      <div class="metric-card ${secRep.durableRestart ? "ok" : "bad"}"><small>${esc(p(txt.metrics.durableRestart))}</small><b>${esc(p(secRep.durableRestart ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch4pick-smode",
        secondaryModes,
        secCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch4-s-wal" type="checkbox" ${secCfg.persistWal ? "checked" : ""}> ${esc(p(txt.controls.persistWal))}</label>`,
        fWal,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch4-s-hot" type="checkbox" ${secCfg.hotDashboardQuery ? "checked" : ""}> ${esc(p(txt.controls.hotDashboardQuery))}</label>`,
        fHot,
        p(c1.pointerTune),
      );
    adviceText = !secCfg.hotDashboardQuery
      ? p(txt.advice.enableHot)
      : secRep.heapHops > 0
        ? p(txt.advice.heapSlow)
        : secRep.writeOverheadX > 1.3
          ? p(txt.advice.writeTooHeavy)
          : !secRep.durableRestart
            ? p(txt.advice.needDurability)
            : p(c4.passMission);
  } else if (m === "column_olap") {
    const txt = ch4Data.missions.column_olap;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesColumnOlap(olapCfg, olapRep);
    const needTune = cpsOk && !simPassed;
    const fWide = needTune && !olapCfg.wideTableScan;
    const fMode = needTune && !fWide && olapCfg.mode !== "cloud_col_sorted_vec";
    const fCube = needTune && !fWide && !fMode && !olapCfg.materializedCube;
    diagramHtml = columnOlapDiagram(olapCfg, olapRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${olapRep.scannedGb <= 1.5 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.scannedGb))}</small><b>${olapRep.scannedGb} GB</b></div>
      <div class="metric-card ${olapRep.scanMs < 400 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.scanMs))}</small><b>${olapRep.scanMs} ms</b></div>
      <div class="metric-card ${olapRep.compressionRatioX >= 6 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.compressionRatioX))}</small><b>${olapRep.compressionRatioX}×</b></div>
      <div class="metric-card ${olapRep.dashboardMs < 25 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.dashboardMs))}</small><b>${olapRep.dashboardMs} ms</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch4pick-cmode",
        olapStorageModes,
        olapCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch4-c-cube" type="checkbox" ${olapCfg.materializedCube ? "checked" : ""}> ${esc(p(txt.controls.materializedCube))}</label>`,
        fCube,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch4-c-wide" type="checkbox" ${olapCfg.wideTableScan ? "checked" : ""}> ${esc(p(txt.controls.wideTableScan))}</label>`,
        fWide,
        p(c1.pointerTune),
      );
    adviceText = !olapCfg.wideTableScan
      ? p(txt.advice.enableWide)
      : olapCfg.mode === "row_oriented_scan"
        ? p(txt.advice.rowTooBig)
        : olapCfg.mode === "col_uncompressed_rowloop"
          ? p(txt.advice.needSortVec)
          : !olapCfg.materializedCube
            ? p(txt.advice.needCube)
            : p(c4.passMission);
  } else {
    const txt = ch4Data.missions.search_vector;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesSearchVector(vecCfg, vecRep);
    const needTune = cpsOk && !simPassed;
    const fSem = needTune && !vecCfg.semanticQueries;
    const fMode = needTune && !fSem && vecCfg.mode !== "hybrid_bm25_hnsw";
    const fRr = needTune && !fSem && !fMode && !vecCfg.rerankHybrid;
    diagramHtml = searchVectorDiagram(vecCfg, vecRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${vecRep.queryP99Ms < 45 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.queryP99Ms))}</small><b>${vecRep.queryP99Ms} ms</b></div>
      <div class="metric-card ${vecRep.semanticRecallPct >= 92 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.semanticRecallPct))}</small><b>${vecRep.semanticRecallPct}%</b></div>
      <div class="metric-card ${vecRep.exactKeywordOk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.exactKeywordOk))}</small><b>${esc(p(vecRep.exactKeywordOk ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${vecRep.geoTextOk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.geoTextOk))}</small><b>${esc(p(vecRep.geoTextOk ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch4pick-vmode",
        searchModes,
        vecCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch4-v-rr" type="checkbox" ${vecCfg.rerankHybrid ? "checked" : ""}> ${esc(p(txt.controls.rerankHybrid))}</label>`,
        fRr,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch4-v-sem" type="checkbox" ${vecCfg.semanticQueries ? "checked" : ""}> ${esc(p(txt.controls.semanticQueries))}</label>`,
        fSem,
        p(c1.pointerTune),
      );
    adviceText = !vecCfg.semanticQueries
      ? p(txt.advice.enableSem)
      : vecCfg.mode === "sql_like_scan"
        ? p(txt.advice.sqlSlow)
        : vecCfg.mode === "inverted_only"
          ? p(txt.advice.invMissSem)
          : !vecCfg.rerankHybrid
            ? p(txt.advice.needRerank)
            : p(c4.passMission);
  }

  const canDeploy = simPassed && cpsOk && docked4;
  const isDeployed = world.ch4Deployments[m] !== null;
  const activeStep: 1 | 2 | 3 = !cpsOk ? 1 : !simPassed ? 2 : 3;
  const guideMsg = !cpsOk
    ? p(c1.guideAnswer).replace("{n}", String(remainingCps))
    : !simPassed
      ? p(c1.guideTune)
      : docked4
        ? p(c4.guideDeploy)
        : p(c4.guideReturn);
  const banner = nextStepBanner(activeStep, cpsOk, simPassed, isDeployed, guideMsg);
  const finalAdvice = !cpsOk
    ? p(c1.completeCheckpoints)
    : simPassed && !docked4
      ? p(c4.previewMission)
      : adviceText;
  const histRows = ch4History[m];
  const compareHtml = histRows.length
    ? `<table><thead><tr><th>${esc(p(c1.configCol))}</th><th>${esc(p(c1.statusPass))}</th></tr></thead><tbody>${histRows
        .map(
          (h) =>
            `<tr><td>${esc(h.label)}</td><td class="${h.pass ? "feedback" : "warn"}">${esc(h.summary)}</td></tr>`,
        )
        .join("")}</tbody></table>`
    : esc(p(c1.compareEmpty));
  const submitHtml =
    simPassed && cpsOk && !docked4
      ? focusWrap(btn("sail-4", esc(p(c4.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
      : focusWrap(
          btn("ch4deploy", esc(p(c4.deployMission)), "primary", !canDeploy),
          canDeploy,
          p(c1.pointerDeploy),
        );

  return `<section class="instrument">
    ${btn("ch4source", esc(sourceText) + " ↗", "reference")}
    <h1>${esc(titleText)}</h1>
    ${readButton(4, anchor)}
    <div class="wb-tabs">${tabsHtml}</div>
    ${banner}
    <p>${esc(briefText)}</p>
    <div class="topic-chips"><small class="fine">${esc(p(c1.mappedTopics))}:</small> ${topicChips}</div>
    ${renderCheckpointGroup(
      ch4MissionCheckpoints[m],
      p(c1.checkpointTitle),
      p(cpsOk ? c1.checkpointDone : c1.checkpointTodo),
      !cpsOk,
    )}
    <div class="diagram">${diagramHtml}</div>
    ${metricsHtml}
    <div id="controls">${btn("ch4sim", esc(p(c1.rerunSim)), "")}</div>
    <details open><summary>${esc(targetsText)}</summary><div id="compare">${compareHtml}</div></details>
    <details><summary>${esc(p(c1.modelTitle))}</summary><p class="fine">${esc(assumptionsText)}</p></details>
  </section><aside>
    ${controlsHtml}
    <hr>
    <b>${esc(p(c4.workbenchTitle))}</b>
    <p id="help" class="callout ${simPassed && cpsOk ? "is-ok" : "is-wrong"}"><strong>${
      simPassed && cpsOk ? "✓ " + esc(p(c1.statusPass)) : "✗ " + esc(p(c1.statusFail))
    }</strong> · ${esc(finalAdvice)}</p>
    <div id="submit">${submitHtml}</div>
  </aside>`;
}
