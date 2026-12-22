import ch1Data from "../../docs/ddia_game/ch1.json";
import ch10Data from "../../docs/ddia_game/ch10.json";
import {
  ch10MissionCheckpoints,
  ch10Missions,
  ch10MissionTopics,
  ch10Summary,
  consensusFaceModes,
  coordModes,
  idGenModes,
  initialConsensusFaces,
  initialConsensusPractice,
  initialCoordination,
  initialLinearizability,
  initialLogicalClocks,
  linModes,
  practiceModes,
  qualifiesConsensusFaces,
  qualifiesConsensusPractice,
  qualifiesCoordination,
  qualifiesLinearizability,
  qualifiesLogicalClocks,
  runConsensusAudit,
  simulateConsensusFaces,
  simulateConsensusPractice,
  simulateCoordination,
  simulateLinearizability,
  simulateLogicalClocks,
  type Ch10MissionId,
  type Ch10Tab,
  type ConsensusAuditReport,
  type ConsensusFaceMode,
  type ConsensusFacesConfig,
  type ConsensusFacesReport,
  type ConsensusPracticeConfig,
  type ConsensusPracticeReport,
  type CoordinationConfig,
  type CoordinationReport,
  type CoordMode,
  type IdGenMode,
  type LinearizabilityConfig,
  type LinearizabilityReport,
  type LinMode,
  type LogicalClocksConfig,
  type LogicalClocksReport,
  type PracticeMode,
} from "./ch10";
import {
  ch10DeployedCount,
  ch10MissionCheckpointsComplete,
  completeCh10Synthesis,
  deployCh10,
  isDockedAt,
  type World,
} from "./engine";
import {
  consensusAuditGrid,
  consensusFacesDiagram,
  consensusPracticeDiagram,
  coordinationDiagram,
  linearizabilityDiagram,
  logicalClocksDiagram,
} from "./workbench10";
import type { Ch2RenderCtx } from "./ch2view";

export type Ch10Role = keyof typeof ch10Data.harbor.roles;

const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const btn = (action: string, label: string, style = "", disabled = false) =>
  `<button data-action="${action}" class="${style}" ${disabled ? "disabled" : ""}>${label}</button>`;

export let ch10Tab: Ch10Tab = "linearizability_cap";
export let ch10Role: Ch10Role = "lin";
let linCfg: LinearizabilityConfig = { ...initialLinearizability };
let clkCfg: LogicalClocksConfig = { ...initialLogicalClocks };
let faceCfg: ConsensusFacesConfig = { ...initialConsensusFaces };
let pracCfg: ConsensusPracticeConfig = { ...initialConsensusPractice };
let coordCfg: CoordinationConfig = { ...initialCoordination };

let linRep: LinearizabilityReport = simulateLinearizability(linCfg);
let clkRep: LogicalClocksReport = simulateLogicalClocks(clkCfg);
let faceRep: ConsensusFacesReport = simulateConsensusFaces(faceCfg);
let pracRep: ConsensusPracticeReport = simulateConsensusPractice(pracCfg);
let coordRep: CoordinationReport = simulateCoordination(coordCfg);
let auditRep: ConsensusAuditReport = runConsensusAudit({
  linearizability_cap: null,
  logical_clocks_ids: null,
  consensus_faces: null,
  consensus_practice: null,
  coordination_services: null,
});

let ch10History: Record<Ch10MissionId, { label: string; summary: string; pass: boolean }[]> = {
  linearizability_cap: [],
  logical_clocks_ids: [],
  consensus_faces: [],
  consensus_practice: [],
  coordination_services: [],
};

export function setCh10Tab(tab: Ch10Tab) {
  ch10Tab = tab;
}
export function setCh10Role(r: Ch10Role) {
  ch10Role = r;
}

export function resetCh10History() {
  ch10Role = "lin";
  ch10Tab = "linearizability_cap";
  ch10History = {
    linearizability_cap: [],
    logical_clocks_ids: [],
    consensus_faces: [],
    consensus_practice: [],
    coordination_services: [],
  };
}

export function syncCh10FromWorld(world: World) {
  linCfg = { ...(world.ch10Deployments.linearizability_cap ?? initialLinearizability) };
  clkCfg = { ...(world.ch10Deployments.logical_clocks_ids ?? initialLogicalClocks) };
  faceCfg = { ...(world.ch10Deployments.consensus_faces ?? initialConsensusFaces) };
  pracCfg = { ...(world.ch10Deployments.consensus_practice ?? initialConsensusPractice) };
  coordCfg = { ...(world.ch10Deployments.coordination_services ?? initialCoordination) };
  linRep = simulateLinearizability(linCfg);
  clkRep = simulateLogicalClocks(clkCfg);
  faceRep = simulateConsensusFaces(faceCfg);
  pracRep = simulateConsensusPractice(pracCfg);
  coordRep = simulateCoordination(coordCfg);
  auditRep = runConsensusAudit(world.ch10Deployments);
}

export function ch10AnchorForTab(tab: Ch10Tab) {
  if (tab === "linearizability_cap") return "sec_consistency_linearizability";
  if (tab === "logical_clocks_ids") return "sec_consistency_logical";
  if (tab === "consensus_faces") return "sec_consistency_faces";
  if (tab === "consensus_practice") return "sec_consistency_total_order";
  if (tab === "coordination_services") return "sec_consistency_coordination";
  return ch10Summary;
}

function pushHist(mission: Ch10MissionId, label: string, summary: string, pass: boolean) {
  ch10History[mission] = [
    { label, summary, pass },
    ...ch10History[mission].filter((item) => item.label !== label),
  ].slice(0, 4);
}

export function runCh10Simulation(tab: Ch10Tab, world: World, zh: boolean) {
  const passLbl = (ok: boolean) => ch1Data.common[ok ? "statusPass" : "statusFail"][zh ? 1 : 0];
  if (tab === "linearizability_cap") {
    linRep = simulateLinearizability(linCfg);
    const ok = qualifiesLinearizability(linCfg, linRep);
    pushHist(
      tab,
      `${linCfg.mode}${linCfg.quorumReadCheck ? "+qRd" : ""}`,
      `Viol ${linRep.recencyViolations} · Uniq ${linRep.uniquenessSafe ? "OK" : "NO"} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "logical_clocks_ids") {
    clkRep = simulateLogicalClocks(clkCfg);
    const ok = qualifiesLogicalClocks(clkCfg, clkRep);
    pushHist(
      tab,
      `${clkCfg.mode}${clkCfg.batchPersistReplicate ? "+batch" : ""}`,
      `Leaks ${clkRep.privacyLeaks} · Dur ${clkRep.durableNoDupIds ? "OK" : "NO"} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "consensus_faces") {
    faceRep = simulateConsensusFaces(faceCfg);
    const ok = qualifiesConsensusFaces(faceCfg, faceRep);
    pushHist(
      tab,
      `${faceCfg.mode}${faceCfg.strictMajorityQuorum ? "+maj" : ""}`,
      `CN=${faceRep.consensusNumber} · Term ${faceRep.terminatesOnMinorityCrash ? "OK" : "NO"} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "consensus_practice") {
    pracRep = simulateConsensusPractice(pracCfg);
    const ok = qualifiesConsensusPractice(pracCfg, pracRep);
    pushHist(
      tab,
      `${pracCfg.mode}${pracCfg.linearizableQuorumReads ? "+qRd" : ""}`,
      `Lost ${pracRep.lostCommittedEntries} · Churn ${pracRep.electionChurnPerMin}/m · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "coordination_services") {
    coordRep = simulateCoordination(coordCfg);
    const ok = qualifiesCoordination(coordCfg, coordRep);
    pushHist(
      tab,
      `${coordCfg.mode}${coordCfg.ephemeralWatchFence ? "+eph" : ""}`,
      `Load ${coordRep.zkWriteLoadPct}% · Avail ${coordRep.discoveryAvailPct}% · ${passLbl(ok)}`,
      ok,
    );
  } else {
    auditRep = runConsensusAudit(world.ch10Deployments);
  }
}

export function handleCh10Pick(group: string, val: string, world: World, zh: boolean) {
  if (group === "lin") linCfg.mode = val as LinMode;
  else if (group === "idg") clkCfg.mode = val as IdGenMode;
  else if (group === "fac") faceCfg.mode = val as ConsensusFaceMode;
  else if (group === "prc") pracCfg.mode = val as PracticeMode;
  else if (group === "crd") coordCfg.mode = val as CoordMode;
  runCh10Simulation(ch10Tab, world, zh);
}

export function handleCh10Input(field: HTMLInputElement, world: World, zh: boolean) {
  if (field.id === "ch10-l-qrd") linCfg.quorumReadCheck = field.checked;
  if (field.id === "ch10-l-race") linCfg.crossChannelRace = field.checked;
  if (field.id === "ch10-i-batch") clkCfg.batchPersistReplicate = field.checked;
  if (field.id === "ch10-i-priv") clkCfg.crossDevicePrivacy = field.checked;
  if (field.id === "ch10-f-maj") faceCfg.strictMajorityQuorum = field.checked;
  if (field.id === "ch10-f-crash") faceCfg.nodeCrashDrill = field.checked;
  if (field.id === "ch10-p-qrd") pracCfg.linearizableQuorumReads = field.checked;
  if (field.id === "ch10-p-flaky") pracCfg.leaderFailAndFlakyLink = field.checked;
  if (field.id === "ch10-c-eph") coordCfg.ephemeralWatchFence = field.checked;
  if (field.id === "ch10-c-shards") coordCfg.thousandShardCluster = field.checked;
  runCh10Simulation(ch10Tab, world, zh);
}

export function deployCurrentCh10(world: World) {
  if (ch10Tab === "synthesis") return false;
  const payload =
    ch10Tab === "linearizability_cap"
      ? ({ mission: "linearizability_cap", config: linCfg } as const)
      : ch10Tab === "logical_clocks_ids"
        ? ({ mission: "logical_clocks_ids", config: clkCfg } as const)
        : ch10Tab === "consensus_faces"
          ? ({ mission: "consensus_faces", config: faceCfg } as const)
          : ch10Tab === "consensus_practice"
            ? ({ mission: "consensus_practice", config: pracCfg } as const)
            : ({ mission: "coordination_services", config: coordCfg } as const);
  if (!deployCh10(world, payload)) return false;
  auditRep = runConsensusAudit(world.ch10Deployments);
  const idx = ch10Missions.indexOf(ch10Tab);
  ch10Tab = idx >= 0 && idx < ch10Missions.length - 1 ? ch10Missions[idx + 1] : "synthesis";
  return true;
}

export function certifyCurrentCh10(world: World) {
  auditRep = runConsensusAudit(world.ch10Deployments);
  return completeCh10Synthesis(world);
}

export function quorumHarborPins(world: World, zh: boolean) {
  const list: Ch10Role[] = ["lin", "clock", "faces", "raft", "coord"];
  const dep = world.ch10Deployments;
  const statusOf = (r: Ch10Role) => {
    if (r === "lin") return dep.linearizability_cap ? "Lin OK" : "Stale race";
    if (r === "clock") return dep.logical_clocks_ids ? "Oracle OK" : "Skew leak";
    if (r === "faces") return dep.consensus_faces ? "CN = ∞" : "CN = 2";
    if (r === "raft") return dep.consensus_practice ? "Pre-Vote" : "Unclean";
    return dep.coordination_services ? "Observers" : "ZK 99%";
  };
  return list
    .map((r) => {
      const info = ch10Data.harbor.roles[r];
      return btn(
        "ch10role-" + r,
        `<b>${esc(info[zh ? 1 : 0])}</b><span>${esc(statusOf(r))}</span>`,
        `pin role ch10role-${r}` + (ch10Role === r ? " selected" : ""),
      );
    })
    .join("");
}

export function ch10RoleInfoHtml(zh: boolean) {
  const info = ch10Data.harbor.roles[ch10Role];
  return `<div class="primer" id="ch10role"><b>${esc(info[zh ? 1 : 0])}</b><p>${esc(info[zh ? 3 : 2])}</p></div>`;
}

export function renderCh10WorkbenchHtml(ctx: Ch2RenderCtx) {
  const { world, zh, entries, readButton, renderCheckpointGroup, choiceCards, focusWrap, nextStepBanner } = ctx;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const c1 = ch1Data.common;
  const c10 = ch10Data.common;
  const firstMissing = ch10Missions.find((id) => world.ch10Deployments[id] === null);

  const tabsHtml = ([...ch10Missions, "synthesis"] as Ch10Tab[])
    .map((id) => {
      const isDone = id === "synthesis" ? world.ch10SynthesisPassed : world.ch10Deployments[id] !== null;
      const lbl = p(ch10Data.tabs[id]) + (isDone ? " ✓" : "");
      const focusTab = ch10Tab === "synthesis" && id === firstMissing;
      return btn(
        "ch10tab-" + id,
        (focusTab ? "👉 " : "") + esc(lbl),
        (ch10Tab === id ? "active " : "") + (isDone ? "done " : "") + (focusTab ? "next-focus" : ""),
      );
    })
    .join("");

  const anchor = ch10AnchorForTab(ch10Tab);
  const docked10 = isDockedAt(world, 10);

  if (ch10Tab === "synthesis") {
    auditRep = runConsensusAudit(world.ch10Deployments);
    const s = ch10Data.missions.synthesis;
    const allDeployed = ch10DeployedCount(world) === 5;
    const passed = auditRep.passed;
    const statusText = !allDeployed ? p(s.needAll) : passed ? p(s.passedMsg) : p(s.failedMsg);
    const synthMsg = world.ch10SynthesisPassed
      ? p(c10.guideSynthDone)
      : !allDeployed || !passed
        ? p(c10.guideSynthNeed)
        : docked10
          ? p(c10.guideSynthReady)
          : p(c10.guideReturn);
    const banner = nextStepBanner(allDeployed && passed ? 3 : 2, allDeployed, passed, world.ch10SynthesisPassed, synthMsg);
    const actionBlock = world.ch10SynthesisPassed
      ? `<p class="feedback">${esc(p(s.certified))}</p>` +
        focusWrap(btn("review", esc(p(c10.openReview)), "primary"), true, p(c1.nextStepTag))
      : passed && !docked10
        ? focusWrap(btn("sail-10", esc(p(c10.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
        : focusWrap(btn("ch10certify", esc(p(s.complete)), "primary", !(passed && docked10)), passed && docked10, p(c1.pointerCertify));
    return `<section class="instrument">
      ${btn("ch10source", esc(p(s.source)) + " ↗", "reference")}
      <h1>${esc(p(s.title))}</h1>
      ${readButton(10, ch10Summary)}
      <div class="wb-tabs">${tabsHtml}</div>
      ${banner}
      <p>${esc(p(s.brief))}</p>
      ${consensusAuditGrid(auditRep, zh)}
      <div id="controls">${btn("ch10sim", esc(p(s.run)), "")}</div>
    </section><aside>
      <b>${esc(p(c10.workbenchTitle))}</b>
      <p class="callout ${passed ? "is-ok" : "is-wrong"}">${esc(statusText)}</p>
      ${actionBlock}
    </aside>`;
  }

  const m = ch10Tab;
  const cpsOk = ch10MissionCheckpointsComplete(world, m);
  const remainingCps = ch10MissionCheckpoints[m].filter((id) => !world.ch1Checkpoints.includes(id)).length;
  const topicChips = ch10MissionTopics[m]
    .map((tid) => {
      const row = entries.find((e) => e[0] === 10 && e[2] === tid);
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

  if (m === "linearizability_cap") {
    const txt = ch10Data.missions.linearizability_cap;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesLinearizability(linCfg, linRep);
    const needTune = cpsOk && !simPassed;
    const fRace = needTune && !linCfg.crossChannelRace;
    const fMode = needTune && !fRace && linCfg.mode !== "consensus_linearizable";
    const fQrd = needTune && !fRace && !fMode && !linCfg.quorumReadCheck;
    diagramHtml = linearizabilityDiagram(linCfg, linRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${linRep.recencyViolations === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.violations))}</small><b>${linRep.recencyViolations}</b></div>
      <div class="metric-card ${linRep.uniquenessSafe ? "ok" : "bad"}"><small>${esc(p(txt.metrics.unique))}</small><b>${esc(p(linRep.uniquenessSafe ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${linRep.crossChannelSafe ? "ok" : "bad"}"><small>${esc(p(txt.metrics.xchan))}</small><b>${esc(p(linRep.crossChannelSafe ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch10pick-lin",
        linModes,
        linCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch10-l-qrd" type="checkbox" ${linCfg.quorumReadCheck ? "checked" : ""}> ${esc(p(txt.controls.qRead))}</label>`,
        fQrd,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch10-l-race" type="checkbox" ${linCfg.crossChannelRace ? "checked" : ""}> ${esc(p(txt.controls.race))}</label>`,
        fRace,
        p(c1.pointerTune),
      );
    adviceText = !linCfg.crossChannelRace
      ? p(txt.advice.enableRace)
      : linCfg.mode === "async_replica_read"
        ? p(txt.advice.asyncStale)
        : linCfg.mode === "dynamo_quorum_lww"
          ? p(txt.advice.dynamoTrap)
          : !linCfg.quorumReadCheck
            ? p(txt.advice.needQRead)
            : p(c10.passMission);
  } else if (m === "logical_clocks_ids") {
    const txt = ch10Data.missions.logical_clocks_ids;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesLogicalClocks(clkCfg, clkRep);
    const needTune = cpsOk && !simPassed;
    const fPriv = needTune && !clkCfg.crossDevicePrivacy;
    const fMode = needTune && !fPriv && clkCfg.mode !== "oracle_batch_or_truetime";
    const fBat = needTune && !fPriv && !fMode && !clkCfg.batchPersistReplicate;
    diagramHtml = logicalClocksDiagram(clkCfg, clkRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${clkRep.privacyLeaks === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.leaks))}</small><b>${clkRep.privacyLeaks}</b></div>
      <div class="metric-card ${clkRep.causalOrderOk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.causal))}</small><b>${esc(p(clkRep.causalOrderOk ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${clkRep.durableNoDupIds ? "ok" : "bad"}"><small>${esc(p(txt.metrics.durable))}</small><b>${esc(p(clkRep.durableNoDupIds ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch10pick-idg",
        idGenModes,
        clkCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch10-i-batch" type="checkbox" ${clkCfg.batchPersistReplicate ? "checked" : ""}> ${esc(p(txt.controls.batch))}</label>`,
        fBat,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch10-i-priv" type="checkbox" ${clkCfg.crossDevicePrivacy ? "checked" : ""}> ${esc(p(txt.controls.privacy))}</label>`,
        fPriv,
        p(c1.pointerTune),
      );
    adviceText = !clkCfg.crossDevicePrivacy
      ? p(txt.advice.enablePrivacy)
      : clkCfg.mode === "uuid4_or_wallclock"
        ? p(txt.advice.wallBroken)
        : clkCfg.mode === "hlc_only_unlinked"
          ? p(txt.advice.hlcGap)
          : !clkCfg.batchPersistReplicate
            ? p(txt.advice.needBatch)
            : p(c10.passMission);
  } else if (m === "consensus_faces") {
    const txt = ch10Data.missions.consensus_faces;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesConsensusFaces(faceCfg, faceRep);
    const needTune = cpsOk && !simPassed;
    const fCr = needTune && !faceCfg.nodeCrashDrill;
    const fMode = needTune && !fCr && faceCfg.mode !== "total_order_shared_log";
    const fMaj = needTune && !fCr && !fMode && !faceCfg.strictMajorityQuorum;
    diagramHtml = consensusFacesDiagram(faceCfg, faceRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${faceRep.consensusNumber === "∞" ? "ok" : "bad"}"><small>${esc(p(txt.metrics.cnum))}</small><b>${faceRep.consensusNumber}</b></div>
      <div class="metric-card ${faceRep.safetyPreserved ? "ok" : "bad"}"><small>${esc(p(txt.metrics.safety))}</small><b>${esc(p(faceRep.safetyPreserved ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${faceRep.terminatesOnMinorityCrash ? "ok" : "bad"}"><small>${esc(p(txt.metrics.term))}</small><b>${esc(p(faceRep.terminatesOnMinorityCrash ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch10pick-fac",
        consensusFaceModes,
        faceCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch10-f-maj" type="checkbox" ${faceCfg.strictMajorityQuorum ? "checked" : ""}> ${esc(p(txt.controls.maj))}</label>`,
        fMaj,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch10-f-crash" type="checkbox" ${faceCfg.nodeCrashDrill ? "checked" : ""}> ${esc(p(txt.controls.crash))}</label>`,
        fCr,
        p(c1.pointerTune),
      );
    adviceText = !faceCfg.nodeCrashDrill
      ? p(txt.advice.enableCrash)
      : faceCfg.mode === "fetch_and_add_n3"
        ? p(txt.advice.faaLimit)
        : faceCfg.mode === "naive_dictator"
          ? p(txt.advice.dictatorStops)
          : !faceCfg.strictMajorityQuorum
            ? p(txt.advice.needMajority)
            : p(c10.passMission);
  } else if (m === "consensus_practice") {
    const txt = ch10Data.missions.consensus_practice;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesConsensusPractice(pracCfg, pracRep);
    const needTune = cpsOk && !simPassed;
    const fFlk = needTune && !pracCfg.leaderFailAndFlakyLink;
    const fMode = needTune && !fFlk && pracCfg.mode !== "raft_up_to_date_prevote";
    const fQrd = needTune && !fFlk && !fMode && !pracCfg.linearizableQuorumReads;
    diagramHtml = consensusPracticeDiagram(pracCfg, pracRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${pracRep.lostCommittedEntries === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.lost))}</small><b>${pracRep.lostCommittedEntries}</b></div>
      <div class="metric-card ${pracRep.electionChurnPerMin <= 2 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.churn))}</small><b>${pracRep.electionChurnPerMin}/m</b></div>
      <div class="metric-card ${pracRep.staleLeaderReads === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.stale))}</small><b>${pracRep.staleLeaderReads}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch10pick-prc",
        practiceModes,
        pracCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch10-p-qrd" type="checkbox" ${pracCfg.linearizableQuorumReads ? "checked" : ""}> ${esc(p(txt.controls.qRead))}</label>`,
        fQrd,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch10-p-flaky" type="checkbox" ${pracCfg.leaderFailAndFlakyLink ? "checked" : ""}> ${esc(p(txt.controls.flaky))}</label>`,
        fFlk,
        p(c1.pointerTune),
      );
    adviceText = !pracCfg.leaderFailAndFlakyLink
      ? p(txt.advice.enableFlaky)
      : pracCfg.mode === "unclean_leader_election"
        ? p(txt.advice.uncleanBad)
        : pracCfg.mode === "vanilla_raft_flaky_link"
          ? p(txt.advice.needPreVote)
          : !pracCfg.linearizableQuorumReads
            ? p(txt.advice.needReadCheck)
            : p(c10.passMission);
  } else {
    const txt = ch10Data.missions.coordination_services;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesCoordination(coordCfg, coordRep);
    const needTune = cpsOk && !simPassed;
    const fSh = needTune && !coordCfg.thousandShardCluster;
    const fMode = needTune && !fSh && coordCfg.mode !== "zk_metadata_plus_observers";
    const fEph = needTune && !fSh && !fMode && !coordCfg.ephemeralWatchFence;
    diagramHtml = coordinationDiagram(coordCfg, coordRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${coordRep.zkWriteLoadPct <= 30 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.load))}</small><b>${coordRep.zkWriteLoadPct}%</b></div>
      <div class="metric-card ${coordRep.discoveryAvailPct >= 99 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.avail))}</small><b>${coordRep.discoveryAvailPct}%</b></div>
      <div class="metric-card ${coordRep.autoFailoverSafe ? "ok" : "bad"}"><small>${esc(p(txt.metrics.failover))}</small><b>${esc(p(coordRep.autoFailoverSafe ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch10pick-crd",
        coordModes,
        coordCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch10-c-eph" type="checkbox" ${coordCfg.ephemeralWatchFence ? "checked" : ""}> ${esc(p(txt.controls.ephem))}</label>`,
        fEph,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch10-c-shards" type="checkbox" ${coordCfg.thousandShardCluster ? "checked" : ""}> ${esc(p(txt.controls.shards))}</label>`,
        fSh,
        p(c1.pointerTune),
      );
    adviceText = !coordCfg.thousandShardCluster
      ? p(txt.advice.enableShards)
      : coordCfg.mode === "hot_app_writes_in_zk"
        ? p(txt.advice.hotOverload)
        : coordCfg.mode === "consensus_every_lookup"
          ? p(txt.advice.overkillLookup)
          : !coordCfg.ephemeralWatchFence
            ? p(txt.advice.needEphem)
            : p(c10.passMission);
  }

  const canDeploy = simPassed && cpsOk && docked10;
  const isDeployed = world.ch10Deployments[m] !== null;
  const activeStep: 1 | 2 | 3 = !cpsOk ? 1 : !simPassed ? 2 : 3;
  const guideMsg = !cpsOk
    ? p(c1.guideAnswer).replace("{n}", String(remainingCps))
    : !simPassed
      ? p(c1.guideTune)
      : docked10
        ? p(c10.guideDeploy)
        : p(c10.guideReturn);
  const banner = nextStepBanner(activeStep, cpsOk, simPassed, isDeployed, guideMsg);
  const finalAdvice = !cpsOk
    ? p(c1.completeCheckpoints)
    : simPassed && !docked10
      ? p(c10.previewMission)
      : adviceText;
  const histRows = ch10History[m];
  const compareHtml = histRows.length
    ? `<table><thead><tr><th>${esc(p(c1.configCol))}</th><th>${esc(p(c1.statusPass))}</th></tr></thead><tbody>${histRows
        .map(
          (h) =>
            `<tr><td>${esc(h.label)}</td><td class="${h.pass ? "feedback" : "warn"}">${esc(h.summary)}</td></tr>`,
        )
        .join("")}</tbody></table>`
    : esc(p(c1.compareEmpty));
  const submitHtml =
    simPassed && cpsOk && !docked10
      ? focusWrap(btn("sail-10", esc(p(c10.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
      : focusWrap(
          btn("ch10deploy", esc(p(c10.deployMission)), "primary", !canDeploy),
          canDeploy,
          p(c1.pointerDeploy),
        );

  return `<section class="instrument">
    ${btn("ch10source", esc(sourceText) + " ↗", "reference")}
    <h1>${esc(titleText)}</h1>
    ${readButton(10, anchor)}
    <div class="wb-tabs">${tabsHtml}</div>
    ${banner}
    <p>${esc(briefText)}</p>
    <div class="topic-chips"><small class="fine">${esc(p(c1.mappedTopics))}:</small> ${topicChips}</div>
    ${renderCheckpointGroup(
      ch10MissionCheckpoints[m],
      p(c1.checkpointTitle),
      p(cpsOk ? c1.checkpointDone : c1.checkpointTodo),
      !cpsOk,
    )}
    <div class="diagram">${diagramHtml}</div>
    ${metricsHtml}
    <div id="controls">${btn("ch10sim", esc(p(c1.rerunSim)), "")}</div>
    <details open><summary>${esc(targetsText)}</summary><div id="compare">${compareHtml}</div></details>
    <details><summary>${esc(p(c1.modelTitle))}</summary><p class="fine">${esc(assumptionsText)}</p></details>
  </section><aside>
    ${controlsHtml}
    <hr>
    <b>${esc(p(c10.workbenchTitle))}</b>
    <p id="help" class="callout ${simPassed && cpsOk ? "is-ok" : "is-wrong"}"><strong>${
      simPassed && cpsOk ? "✓ " + esc(p(c1.statusPass)) : "✗ " + esc(p(c1.statusFail))
    }</strong> · ${esc(finalAdvice)}</p>
    <div id="submit">${submitHtml}</div>
  </aside>`;
}
