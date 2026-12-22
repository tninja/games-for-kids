import ch1Data from "../../docs/ddia_game/ch1.json";
import ch11Data from "../../docs/ddia_game/ch11.json";
import {
  batchEngineModes,
  batchStorageModes,
  ch11MissionCheckpoints,
  ch11Missions,
  ch11MissionTopics,
  ch11Summary,
  initialBatchServing,
  initialDataflowShuffle,
  initialOrchestration,
  initialUnixStorage,
  orchModes,
  qualifiesBatchServing,
  qualifiesDataflowShuffle,
  qualifiesOrchestration,
  qualifiesUnixStorage,
  runBatchAudit,
  serveDerivedModes,
  simulateBatchServing,
  simulateDataflowShuffle,
  simulateOrchestration,
  simulateUnixStorage,
  type BatchAuditReport,
  type BatchEngineMode,
  type BatchServingConfig,
  type BatchServingReport,
  type BatchStorageMode,
  type Ch11MissionId,
  type Ch11Tab,
  type DataflowShuffleConfig,
  type DataflowShuffleReport,
  type OrchestrationConfig,
  type OrchestrationReport,
  type OrchMode,
  type ServeDerivedMode,
  type UnixStorageConfig,
  type UnixStorageReport,
} from "./ch11";
import {
  ch11DeployedCount,
  ch11MissionCheckpointsComplete,
  completeCh11Synthesis,
  deployCh11,
  isDockedAt,
  type World,
} from "./engine";
import {
  batchAuditGrid,
  batchServingDiagram,
  dataflowShuffleDiagram,
  orchestrationDiagram,
  unixStorageDiagram,
} from "./workbench11";
import type { Ch2RenderCtx } from "./ch2view";

export type Ch11Role = keyof typeof ch11Data.harbor.roles;

const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const btn = (action: string, label: string, style = "", disabled = false) =>
  `<button data-action="${action}" class="${style}" ${disabled ? "disabled" : ""}>${label}</button>`;

export let ch11Tab: Ch11Tab = "unix_storage";
export let ch11Role: Ch11Role = "unix";
let unixCfg: UnixStorageConfig = { ...initialUnixStorage };
let orchCfg: OrchestrationConfig = { ...initialOrchestration };
let flowCfg: DataflowShuffleConfig = { ...initialDataflowShuffle };
let serveCfg: BatchServingConfig = { ...initialBatchServing };

let unixRep: UnixStorageReport = simulateUnixStorage(unixCfg);
let orchRep: OrchestrationReport = simulateOrchestration(orchCfg);
let flowRep: DataflowShuffleReport = simulateDataflowShuffle(flowCfg);
let serveRep: BatchServingReport = simulateBatchServing(serveCfg);
let auditRep: BatchAuditReport = runBatchAudit({
  unix_storage: null,
  orchestration_faults: null,
  dataflow_shuffle: null,
  batch_serving: null,
});

let ch11History: Record<Ch11MissionId, { label: string; summary: string; pass: boolean }[]> = {
  unix_storage: [],
  orchestration_faults: [],
  dataflow_shuffle: [],
  batch_serving: [],
};

export function setCh11Tab(tab: Ch11Tab) {
  ch11Tab = tab;
}
export function setCh11Role(r: Ch11Role) {
  ch11Role = r;
}

export function resetCh11History() {
  ch11Role = "unix";
  ch11Tab = "unix_storage";
  ch11History = {
    unix_storage: [],
    orchestration_faults: [],
    dataflow_shuffle: [],
    batch_serving: [],
  };
}

export function syncCh11FromWorld(world: World) {
  unixCfg = { ...(world.ch11Deployments.unix_storage ?? initialUnixStorage) };
  orchCfg = { ...(world.ch11Deployments.orchestration_faults ?? initialOrchestration) };
  flowCfg = { ...(world.ch11Deployments.dataflow_shuffle ?? initialDataflowShuffle) };
  serveCfg = { ...(world.ch11Deployments.batch_serving ?? initialBatchServing) };
  unixRep = simulateUnixStorage(unixCfg);
  orchRep = simulateOrchestration(orchCfg);
  flowRep = simulateDataflowShuffle(flowCfg);
  serveRep = simulateBatchServing(serveCfg);
  auditRep = runBatchAudit(world.ch11Deployments);
}

export function ch11AnchorForTab(tab: Ch11Tab) {
  if (tab === "unix_storage") return "sec_batch_unix";
  if (tab === "orchestration_faults") return "id296";
  if (tab === "dataflow_shuffle") return "sec_batch_dataflow";
  if (tab === "batch_serving") return "sec_batch_serving_derived";
  return ch11Summary;
}

function pushHist(mission: Ch11MissionId, label: string, summary: string, pass: boolean) {
  ch11History[mission] = [
    { label, summary, pass },
    ...ch11History[mission].filter((item) => item.label !== label),
  ].slice(0, 4);
}

export function runCh11Simulation(tab: Ch11Tab, world: World, zh: boolean) {
  const passLbl = (ok: boolean) => ch1Data.common[ok ? "statusPass" : "statusFail"][zh ? 1 : 0];
  if (tab === "unix_storage") {
    unixRep = simulateUnixStorage(unixCfg);
    const ok = qualifiesUnixStorage(unixCfg, unixRep);
    pushHist(
      tab,
      `${unixCfg.mode}${unixCfg.immutableTimeTravel ? "+tt" : ""}`,
      `OOM ${unixRep.oomCrashes} · Elastic ${unixRep.elasticComputeScale ? "OK" : "NO"} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "orchestration_faults") {
    orchRep = simulateOrchestration(orchCfg);
    const ok = qualifiesOrchestration(orchCfg, orchRep);
    pushHist(
      tab,
      `${orchCfg.mode}${orchCfg.cgroupsAndTaskRetry ? "+cg" : ""}`,
      `Util ${orchRep.clusterUtilPct}% · Waste ${orchRep.wastedRecomputePct}% · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "dataflow_shuffle") {
    flowRep = simulateDataflowShuffle(flowCfg);
    const ok = qualifiesDataflowShuffle(flowCfg, flowRep);
    pushHist(
      tab,
      `${flowCfg.mode}${flowCfg.secondarySortMerge ? "+secSort" : ""}`,
      `${flowRep.jobDurationMin}m · 1-RAM ${flowRep.reducerRamPerKeyOk ? "OK" : "NO"} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "batch_serving") {
    serveRep = simulateBatchServing(serveCfg);
    const ok = qualifiesBatchServing(serveCfg, serveRep);
    pushHist(
      tab,
      `${serveCfg.mode}${serveCfg.atomicSwapOrNotify ? "+atom" : ""}`,
      `P99 ${serveRep.prodDbP99Ms}ms · Leaks ${serveRep.partialVisibleLeaks} · ${passLbl(ok)}`,
      ok,
    );
  } else {
    auditRep = runBatchAudit(world.ch11Deployments);
  }
}

export function handleCh11Pick(group: string, val: string, world: World, zh: boolean) {
  if (group === "sto") unixCfg.mode = val as BatchStorageMode;
  else if (group === "orc") orchCfg.mode = val as OrchMode;
  else if (group === "eng") flowCfg.mode = val as BatchEngineMode;
  else if (group === "srv") serveCfg.mode = val as ServeDerivedMode;
  runCh11Simulation(ch11Tab, world, zh);
}

export function handleCh11Input(field: HTMLInputElement, world: World, zh: boolean) {
  if (field.id === "ch11-u-tt") unixCfg.immutableTimeTravel = field.checked;
  if (field.id === "ch11-u-big") unixCfg.exceedsRamDataset = field.checked;
  if (field.id === "ch11-o-cg") orchCfg.cgroupsAndTaskRetry = field.checked;
  if (field.id === "ch11-o-spot") orchCfg.spotPreemptionBurst = field.checked;
  if (field.id === "ch11-d-sec") flowCfg.secondarySortMerge = field.checked;
  if (field.id === "ch11-d-pb") flowCfg.petabyteJoinLoad = field.checked;
  if (field.id === "ch11-s-atom") serveCfg.atomicSwapOrNotify = field.checked;
  if (field.id === "ch11-s-peak") serveCfg.liveTrafficPeak = field.checked;
  runCh11Simulation(ch11Tab, world, zh);
}

export function deployCurrentCh11(world: World) {
  if (ch11Tab === "synthesis") return false;
  const payload =
    ch11Tab === "unix_storage"
      ? ({ mission: "unix_storage", config: unixCfg } as const)
      : ch11Tab === "orchestration_faults"
        ? ({ mission: "orchestration_faults", config: orchCfg } as const)
        : ch11Tab === "dataflow_shuffle"
          ? ({ mission: "dataflow_shuffle", config: flowCfg } as const)
          : ({ mission: "batch_serving", config: serveCfg } as const);
  if (!deployCh11(world, payload)) return false;
  auditRep = runBatchAudit(world.ch11Deployments);
  const idx = ch11Missions.indexOf(ch11Tab);
  ch11Tab = idx >= 0 && idx < ch11Missions.length - 1 ? ch11Missions[idx + 1] : "synthesis";
  return true;
}

export function certifyCurrentCh11(world: World) {
  auditRep = runBatchAudit(world.ch11Deployments);
  return completeCh11Synthesis(world);
}

export function batchHarborPins(world: World, zh: boolean) {
  const list: Ch11Role[] = ["unix", "orch", "flow", "serve"];
  const dep = world.ch11Deployments;
  const statusOf = (r: Ch11Role) => {
    if (r === "unix") return dep.unix_storage ? "S3 + Sort" : "RAM OOM";
    if (r === "orch") return dep.orchestration_faults ? "DAG + Spot" : "Gang idle";
    if (r === "flow") return dep.dataflow_shuffle ? "Dataflow" : "Raw MR";
    return dep.batch_serving ? "DMZ / SST" : "Prod spike";
  };
  return list
    .map((r) => {
      const info = ch11Data.harbor.roles[r];
      return btn(
        "ch11role-" + r,
        `<b>${esc(info[zh ? 1 : 0])}</b><span>${esc(statusOf(r))}</span>`,
        `pin role ch11role-${r}` + (ch11Role === r ? " selected" : ""),
      );
    })
    .join("");
}

export function ch11RoleInfoHtml(zh: boolean) {
  const info = ch11Data.harbor.roles[ch11Role];
  return `<div class="primer" id="ch11role"><b>${esc(info[zh ? 1 : 0])}</b><p>${esc(info[zh ? 3 : 2])}</p></div>`;
}

export function renderCh11WorkbenchHtml(ctx: Ch2RenderCtx) {
  const { world, zh, entries, readButton, renderCheckpointGroup, choiceCards, focusWrap, nextStepBanner } = ctx;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const c1 = ch1Data.common;
  const c11 = ch11Data.common;
  const firstMissing = ch11Missions.find((id) => world.ch11Deployments[id] === null);

  const tabsHtml = ([...ch11Missions, "synthesis"] as Ch11Tab[])
    .map((id) => {
      const isDone = id === "synthesis" ? world.ch11SynthesisPassed : world.ch11Deployments[id] !== null;
      const lbl = p(ch11Data.tabs[id]) + (isDone ? " ✓" : "");
      const focusTab = ch11Tab === "synthesis" && id === firstMissing;
      return btn(
        "ch11tab-" + id,
        (focusTab ? "👉 " : "") + esc(lbl),
        (ch11Tab === id ? "active " : "") + (isDone ? "done " : "") + (focusTab ? "next-focus" : ""),
      );
    })
    .join("");

  const anchor = ch11AnchorForTab(ch11Tab);
  const docked11 = isDockedAt(world, 11);

  if (ch11Tab === "synthesis") {
    auditRep = runBatchAudit(world.ch11Deployments);
    const s = ch11Data.missions.synthesis;
    const allDeployed = ch11DeployedCount(world) === 4;
    const passed = auditRep.passed;
    const statusText = !allDeployed ? p(s.needAll) : passed ? p(s.passedMsg) : p(s.failedMsg);
    const synthMsg = world.ch11SynthesisPassed
      ? p(c11.guideSynthDone)
      : !allDeployed || !passed
        ? p(c11.guideSynthNeed)
        : docked11
          ? p(c11.guideSynthReady)
          : p(c11.guideReturn);
    const banner = nextStepBanner(allDeployed && passed ? 3 : 2, allDeployed, passed, world.ch11SynthesisPassed, synthMsg);
    const actionBlock = world.ch11SynthesisPassed
      ? `<p class="feedback">${esc(p(s.certified))}</p>` +
        focusWrap(btn("review", esc(p(c11.openReview)), "primary"), true, p(c1.nextStepTag))
      : passed && !docked11
        ? focusWrap(btn("sail-11", esc(p(c11.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
        : focusWrap(btn("ch11certify", esc(p(s.complete)), "primary", !(passed && docked11)), passed && docked11, p(c1.pointerCertify));
    return `<section class="instrument">
      ${btn("ch11source", esc(p(s.source)) + " ↗", "reference")}
      <h1>${esc(p(s.title))}</h1>
      ${readButton(11, ch11Summary)}
      <div class="wb-tabs">${tabsHtml}</div>
      ${banner}
      <p>${esc(p(s.brief))}</p>
      ${batchAuditGrid(auditRep, zh)}
      <div id="controls">${btn("ch11sim", esc(p(s.run)), "")}</div>
    </section><aside>
      <b>${esc(p(c11.workbenchTitle))}</b>
      <p class="callout ${passed ? "is-ok" : "is-wrong"}">${esc(statusText)}</p>
      ${actionBlock}
    </aside>`;
  }

  const m = ch11Tab;
  const cpsOk = ch11MissionCheckpointsComplete(world, m);
  const remainingCps = ch11MissionCheckpoints[m].filter((id) => !world.ch1Checkpoints.includes(id)).length;
  const topicChips = ch11MissionTopics[m]
    .map((tid) => {
      const row = entries.find((e) => e[0] === 11 && e[2] === tid);
      const mastered = world.masteredTopics.includes(tid);
      return `<span class="chip ${mastered ? "done" : ""}">${row ? esc(row[zh ? 4 : 3]) : tid}${mastered ? " ✓" : ""}</span>`;
    })
    .join("");

  let diagramHtml = "",
    metricsHtml = "",
    controlsHtml = "",
    adviceText = "",
    targetsText = "",
    assumptionsText = "",
    titleText = "",
    sourceText = "",
    briefText = "",
    simPassed = false;

  if (m === "unix_storage") {
    const txt = ch11Data.missions.unix_storage;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesUnixStorage(unixCfg, unixRep);
    const needTune = cpsOk && !simPassed;
    const fBig = needTune && !unixCfg.exceedsRamDataset;
    const fMode = needTune && !fBig && unixCfg.mode !== "ext_sort_object_store";
    const fTt = needTune && !fBig && !fMode && !unixCfg.immutableTimeTravel;
    diagramHtml = unixStorageDiagram(unixCfg, unixRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${unixRep.oomCrashes === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.oom))}</small><b>${unixRep.oomCrashes}</b></div>
      <div class="metric-card ${unixRep.elasticComputeScale ? "ok" : "bad"}"><small>${esc(p(txt.metrics.elastic))}</small><b>${esc(p(unixRep.elasticComputeScale ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${unixRep.humanFaultRollback ? "ok" : "bad"}"><small>${esc(p(txt.metrics.rollback))}</small><b>${esc(p(unixRep.humanFaultRollback ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch11pick-sto",
        batchStorageModes,
        unixCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch11-u-tt" type="checkbox" ${unixCfg.immutableTimeTravel ? "checked" : ""}> ${esc(p(txt.controls.tt))}</label>`,
        fTt,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch11-u-big" type="checkbox" ${unixCfg.exceedsRamDataset ? "checked" : ""}> ${esc(p(txt.controls.big))}</label>`,
        fBig,
        p(c1.pointerTune),
      );
    adviceText = !unixCfg.exceedsRamDataset
      ? p(txt.advice.enableBig)
      : unixCfg.mode === "in_memory_local_nas"
        ? p(txt.advice.oomBad)
        : unixCfg.mode === "dfs_fixed_colocated"
          ? p(txt.advice.coupled)
          : !unixCfg.immutableTimeTravel
            ? p(txt.advice.needTimeTravel)
            : p(c11.passMission);
  } else if (m === "orchestration_faults") {
    const txt = ch11Data.missions.orchestration_faults;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesOrchestration(orchCfg, orchRep);
    const needTune = cpsOk && !simPassed;
    const fSp = needTune && !orchCfg.spotPreemptionBurst;
    const fMode = needTune && !fSp && orchCfg.mode !== "dag_heuristic_lineage";
    const fCg = needTune && !fSp && !fMode && !orchCfg.cgroupsAndTaskRetry;
    diagramHtml = orchestrationDiagram(orchCfg, orchRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${orchRep.clusterUtilPct >= 80 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.util))}</small><b>${orchRep.clusterUtilPct}%</b></div>
      <div class="metric-card ${orchRep.wastedRecomputePct <= 10 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.waste))}</small><b>${orchRep.wastedRecomputePct}%</b></div>
      <div class="metric-card ${orchRep.dagAutoRecovery ? "ok" : "bad"}"><small>${esc(p(txt.metrics.dag))}</small><b>${esc(p(orchRep.dagAutoRecovery ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch11pick-orc",
        orchModes,
        orchCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch11-o-cg" type="checkbox" ${orchCfg.cgroupsAndTaskRetry ? "checked" : ""}> ${esc(p(txt.controls.cgroups))}</label>`,
        fCg,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch11-o-spot" type="checkbox" ${orchCfg.spotPreemptionBurst ? "checked" : ""}> ${esc(p(txt.controls.spot))}</label>`,
        fSp,
        p(c1.pointerTune),
      );
    adviceText = !orchCfg.spotPreemptionBurst
      ? p(txt.advice.enableSpot)
      : orchCfg.mode === "gang_whole_job_retry"
        ? p(txt.advice.gangIdle)
        : orchCfg.mode === "manual_cron_dfs"
          ? p(txt.advice.cronFragile)
          : !orchCfg.cgroupsAndTaskRetry
            ? p(txt.advice.needTaskRetry)
            : p(c11.passMission);
  } else if (m === "dataflow_shuffle") {
    const txt = ch11Data.missions.dataflow_shuffle;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesDataflowShuffle(flowCfg, flowRep);
    const needTune = cpsOk && !simPassed;
    const fPb = needTune && !flowCfg.petabyteJoinLoad;
    const fMode = needTune && !fPb && flowCfg.mode !== "dataflow_sql_df";
    const fSec = needTune && !fPb && !fMode && !flowCfg.secondarySortMerge;
    diagramHtml = dataflowShuffleDiagram(flowCfg, flowRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${flowRep.jobDurationMin <= 35 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.dur))}</small><b>${flowRep.jobDurationMin} min</b></div>
      <div class="metric-card ${flowRep.reducerRamPerKeyOk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.ram))}</small><b>${esc(p(flowRep.reducerRamPerKeyOk ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${flowRep.optimizerPipelined ? "ok" : "bad"}"><small>${esc(p(txt.metrics.pipe))}</small><b>${esc(p(flowRep.optimizerPipelined ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch11pick-eng",
        batchEngineModes,
        flowCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch11-d-sec" type="checkbox" ${flowCfg.secondarySortMerge ? "checked" : ""}> ${esc(p(txt.controls.secSort))}</label>`,
        fSec,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch11-d-pb" type="checkbox" ${flowCfg.petabyteJoinLoad ? "checked" : ""}> ${esc(p(txt.controls.pb))}</label>`,
        fPb,
        p(c1.pointerTune),
      );
    adviceText = !flowCfg.petabyteJoinLoad
      ? p(txt.advice.enablePb)
      : flowCfg.mode === "eager_single_pandas"
        ? p(txt.advice.pandasSmall)
        : flowCfg.mode === "raw_mapreduce_jobs"
          ? p(txt.advice.mrSlow)
          : !flowCfg.secondarySortMerge
            ? p(txt.advice.needSecSort)
            : p(c11.passMission);
  } else {
    const txt = ch11Data.missions.batch_serving;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesBatchServing(serveCfg, serveRep);
    const needTune = cpsOk && !simPassed;
    const fPk = needTune && !serveCfg.liveTrafficPeak;
    const fMode = needTune && !fPk && serveCfg.mode !== "dmz_stream_or_bulk_sst";
    const fAt = needTune && !fPk && !fMode && !serveCfg.atomicSwapOrNotify;
    diagramHtml = batchServingDiagram(serveCfg, serveRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${serveRep.prodDbP99Ms < 40 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.p99))}</small><b>${serveRep.prodDbP99Ms} ms</b></div>
      <div class="metric-card ${serveRep.partialVisibleLeaks === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.leaks))}</small><b>${serveRep.partialVisibleLeaks}</b></div>
      <div class="metric-card ${serveRep.dmzIsolated ? "ok" : "bad"}"><small>${esc(p(txt.metrics.dmz))}</small><b>${esc(p(serveRep.dmzIsolated ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch11pick-srv",
        serveDerivedModes,
        serveCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch11-s-atom" type="checkbox" ${serveCfg.atomicSwapOrNotify ? "checked" : ""}> ${esc(p(txt.controls.atomic))}</label>`,
        fAt,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch11-s-peak" type="checkbox" ${serveCfg.liveTrafficPeak ? "checked" : ""}> ${esc(p(txt.controls.peak))}</label>`,
        fPk,
        p(c1.pointerTune),
      );
    adviceText = !serveCfg.liveTrafficPeak
      ? p(txt.advice.enablePeak)
      : serveCfg.mode === "direct_row_db_writes"
        ? p(txt.advice.directBad)
        : !serveCfg.atomicSwapOrNotify || serveCfg.mode === "unbuffered_stream_no_commit"
          ? p(txt.advice.needAtomic)
          : p(c11.passMission);
  }

  const canDeploy = simPassed && cpsOk && docked11;
  const isDeployed = world.ch11Deployments[m] !== null;
  const activeStep: 1 | 2 | 3 = !cpsOk ? 1 : !simPassed ? 2 : 3;
  const guideMsg = !cpsOk
    ? p(c1.guideAnswer).replace("{n}", String(remainingCps))
    : !simPassed
      ? p(c1.guideTune)
      : docked11
        ? p(c11.guideDeploy)
        : p(c11.guideReturn);
  const banner = nextStepBanner(activeStep, cpsOk, simPassed, isDeployed, guideMsg);
  const finalAdvice = !cpsOk
    ? p(c1.completeCheckpoints)
    : simPassed && !docked11
      ? p(c11.previewMission)
      : adviceText;
  const histRows = ch11History[m];
  const compareHtml = histRows.length
    ? `<table><thead><tr><th>${esc(p(c1.configCol))}</th><th>${esc(p(c1.statusPass))}</th></tr></thead><tbody>${histRows
        .map(
          (h) =>
            `<tr><td>${esc(h.label)}</td><td class="${h.pass ? "feedback" : "warn"}">${esc(h.summary)}</td></tr>`,
        )
        .join("")}</tbody></table>`
    : esc(p(c1.compareEmpty));
  const submitHtml =
    simPassed && cpsOk && !docked11
      ? focusWrap(btn("sail-11", esc(p(c11.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
      : focusWrap(
          btn("ch11deploy", esc(p(c11.deployMission)), "primary", !canDeploy),
          canDeploy,
          p(c1.pointerDeploy),
        );

  return `<section class="instrument">
    ${btn("ch11source", esc(sourceText) + " ↗", "reference")}
    <h1>${esc(titleText)}</h1>
    ${readButton(11, anchor)}
    <div class="wb-tabs">${tabsHtml}</div>
    ${banner}
    <p>${esc(briefText)}</p>
    <div class="topic-chips"><small class="fine">${esc(p(c1.mappedTopics))}:</small> ${topicChips}</div>
    ${renderCheckpointGroup(
      ch11MissionCheckpoints[m],
      p(c1.checkpointTitle),
      p(cpsOk ? c1.checkpointDone : c1.checkpointTodo),
      !cpsOk,
    )}
    <div class="diagram">${diagramHtml}</div>
    ${metricsHtml}
    <div id="controls">${btn("ch11sim", esc(p(c1.rerunSim)), "")}</div>
    <details open><summary>${esc(targetsText)}</summary><div id="compare">${compareHtml}</div></details>
    <details><summary>${esc(p(c1.modelTitle))}</summary><p class="fine">${esc(assumptionsText)}</p></details>
  </section><aside>
    ${controlsHtml}
    <hr>
    <b>${esc(p(c11.workbenchTitle))}</b>
    <p id="help" class="callout ${simPassed && cpsOk ? "is-ok" : "is-wrong"}"><strong>${
      simPassed && cpsOk ? "✓ " + esc(p(c1.statusPass)) : "✗ " + esc(p(c1.statusFail))
    }</strong> · ${esc(finalAdvice)}</p>
    <div id="submit">${submitHtml}</div>
  </aside>`;
}
