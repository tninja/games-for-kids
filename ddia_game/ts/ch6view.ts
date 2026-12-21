import ch1Data from "../../docs/ddia_game/ch1.json";
import ch6Data from "../../docs/ddia_game/ch6.json";
import {
  ch6MissionCheckpoints,
  ch6Missions,
  ch6MissionTopics,
  ch6Summary,
  conflictStrategies,
  initialLagGuarantees,
  initialLeaderless,
  initialLeaderOps,
  initialMultiLeader,
  lagPolicies,
  logFormats,
  multiTopologies,
  qualifiesLagGuarantees,
  qualifiesLeaderless,
  qualifiesLeaderOps,
  qualifiesMultiLeader,
  quorumModes,
  runReplicationAudit,
  simulateLagGuarantees,
  simulateLeaderless,
  simulateLeaderOps,
  simulateMultiLeader,
  syncModes,
  type Ch6MissionId,
  type Ch6Tab,
  type ConflictStrategy,
  type LagGuaranteesConfig,
  type LagGuaranteesReport,
  type LagPolicy,
  type LeaderlessConfig,
  type LeaderlessReport,
  type LeaderOpsConfig,
  type LeaderOpsReport,
  type LogFormat,
  type MultiLeaderConfig,
  type MultiLeaderReport,
  type MultiTopology,
  type QuorumMode,
  type ReplicationAuditReport,
  type SyncMode,
} from "./ch6";
import {
  ch6DeployedCount,
  ch6MissionCheckpointsComplete,
  completeCh6Synthesis,
  deployCh6Extra,
  isDockedAt,
  type World,
} from "./engine";
import {
  lagGuaranteesDiagram,
  leaderlessDiagram,
  leaderOpsDiagram,
  multiLeaderDiagram,
  replicationAuditGrid,
} from "./workbench6";
import type { Ch2RenderCtx } from "./ch2view";

const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const btn = (action: string, label: string, style = "", disabled = false) =>
  `<button data-action="${action}" class="${style}" ${disabled ? "disabled" : ""}>${label}</button>`;

export let ch6Tab: Ch6Tab = "ryw";
let leaderCfg: LeaderOpsConfig = { ...initialLeaderOps };
let lagCfg: LagGuaranteesConfig = { ...initialLagGuarantees };
let multiCfg: MultiLeaderConfig = { ...initialMultiLeader };
let leaderlessCfg: LeaderlessConfig = { ...initialLeaderless };

let leaderRep: LeaderOpsReport = simulateLeaderOps(leaderCfg);
let lagRep: LagGuaranteesReport = simulateLagGuarantees(lagCfg);
let multiRep: MultiLeaderReport = simulateMultiLeader(multiCfg);
let leaderlessRep: LeaderlessReport = simulateLeaderless(leaderlessCfg);
let auditRep: ReplicationAuditReport = runReplicationAudit(false, {
  leader_ops: null,
  lag_guarantees: null,
  multi_leader: null,
  leaderless: null,
});

let ch6History: Record<Ch6MissionId, { label: string; summary: string; pass: boolean }[]> = {
  leader_ops: [],
  lag_guarantees: [],
  multi_leader: [],
  leaderless: [],
};

export function setCh6Tab(tab: Ch6Tab) {
  ch6Tab = tab;
}

export function resetCh6History() {
  ch6Tab = "ryw";
  ch6History = {
    leader_ops: [],
    lag_guarantees: [],
    multi_leader: [],
    leaderless: [],
  };
}

export function syncCh6FromWorld(world: World) {
  leaderCfg = { ...(world.ch6Deployments.leader_ops ?? initialLeaderOps) };
  lagCfg = { ...(world.ch6Deployments.lag_guarantees ?? initialLagGuarantees) };
  multiCfg = { ...(world.ch6Deployments.multi_leader ?? initialMultiLeader) };
  leaderlessCfg = { ...(world.ch6Deployments.leaderless ?? initialLeaderless) };
  leaderRep = simulateLeaderOps(leaderCfg);
  lagRep = simulateLagGuarantees(lagCfg);
  multiRep = simulateMultiLeader(multiCfg);
  leaderlessRep = simulateLeaderless(leaderlessCfg);
  auditRep = runReplicationAudit(world.deployment !== null, world.ch6Deployments);
}

export function ch6AnchorForTab(tab: Ch6Tab) {
  if (tab === "ryw") return "sec_replication_ryw";
  if (tab === "leader_ops") return "sec_replication_leader";
  if (tab === "lag_guarantees") return "sec_replication_lag";
  if (tab === "multi_leader") return "sec_replication_multi_leader";
  if (tab === "leaderless") return "sec_replication_leaderless";
  return ch6Summary;
}

function pushHist(m: Ch6MissionId, label: string, summary: string, pass: boolean) {
  ch6History[m] = [{ label, summary, pass }, ...ch6History[m].filter((x) => x.label !== label)].slice(0, 4);
}

export function runCh6Simulation(tab: Ch6Tab, world: World, zh: boolean) {
  const c1 = ch1Data.common;
  const passLbl = (ok: boolean) => (ok ? c1.statusPass[zh ? 1 : 0] : c1.statusFail[zh ? 1 : 0]);
  if (tab === "leader_ops") {
    leaderRep = simulateLeaderOps(leaderCfg);
    const ok = qualifiesLeaderOps(leaderCfg, leaderRep);
    pushHist(
      tab,
      `${leaderCfg.syncMode}/${leaderCfg.logFormat}`,
      `${leaderRep.writeAvailabilityPct}% · Loss ${leaderRep.failoverDataLoss} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "lag_guarantees") {
    lagRep = simulateLagGuarantees(lagCfg);
    const ok = qualifiesLagGuarantees(lagCfg, lagRep);
    pushHist(
      tab,
      `${lagCfg.policy}${lagCfg.partitionedCausal ? "+causal" : ""}`,
      `Glitch ${lagRep.timeTravelGlitches} · Inv ${lagRep.causalInversions} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "multi_leader") {
    multiRep = simulateMultiLeader(multiCfg);
    const ok = qualifiesMultiLeader(multiCfg, multiRep);
    pushHist(
      tab,
      `${multiCfg.topology}/${multiCfg.conflictStrategy}`,
      `SPOF ${multiRep.relaySpof} · Drop ${multiRep.droppedConcurrentWrites} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "leaderless") {
    leaderlessRep = simulateLeaderless(leaderlessCfg);
    const ok = qualifiesLeaderless(leaderlessCfg, leaderlessRep);
    pushHist(
      tab,
      `${leaderlessCfg.quorumMode}${leaderlessCfg.versionVectors ? "+VV" : ""}`,
      `Stale ${leaderlessRep.staleQuorumReads} · Sib ${leaderlessRep.lostSiblingWrites} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "synthesis") {
    auditRep = runReplicationAudit(world.deployment !== null, world.ch6Deployments);
  }
}

export function handleCh6Pick(group: string, val: string, world: World, zh: boolean) {
  if (group === "sync") leaderCfg.syncMode = val as SyncMode;
  else if (group === "log") leaderCfg.logFormat = val as LogFormat;
  else if (group === "lagp") lagCfg.policy = val as LagPolicy;
  else if (group === "mtopo") multiCfg.topology = val as MultiTopology;
  else if (group === "mconf") multiCfg.conflictStrategy = val as ConflictStrategy;
  else if (group === "qmode") leaderlessCfg.quorumMode = val as QuorumMode;
  runCh6Simulation(ch6Tab, world, zh);
}

export function handleCh6Input(field: HTMLInputElement, world: World, zh: boolean) {
  if (field.id === "ch6-l-fence") leaderCfg.fenceSplitBrain = field.checked;
  if (field.id === "ch6-g-part") lagCfg.partitionedCausal = field.checked;
  if (field.id === "ch6-g-skew") lagCfg.lagSkewStress = field.checked;
  if (field.id === "ch6-m-off") multiCfg.offlineEdits = field.checked;
  if (field.id === "ch6-q-vv") leaderlessCfg.versionVectors = field.checked;
  if (field.id === "ch6-q-out") leaderlessCfg.nodeOutageDrill = field.checked;
  runCh6Simulation(ch6Tab, world, zh);
}

export function deployCurrentCh6Extra(world: World) {
  if (ch6Tab === "ryw" || ch6Tab === "synthesis") return false;
  const payload =
    ch6Tab === "leader_ops"
      ? ({ mission: "leader_ops", config: leaderCfg } as const)
      : ch6Tab === "lag_guarantees"
        ? ({ mission: "lag_guarantees", config: lagCfg } as const)
        : ch6Tab === "multi_leader"
          ? ({ mission: "multi_leader", config: multiCfg } as const)
          : ({ mission: "leaderless", config: leaderlessCfg } as const);
  if (!deployCh6Extra(world, payload)) return false;
  auditRep = runReplicationAudit(world.deployment !== null, world.ch6Deployments);
  const idx = ch6Missions.indexOf(ch6Tab);
  ch6Tab = idx >= 0 && idx < ch6Missions.length - 1 ? ch6Missions[idx + 1] : "synthesis";
  return true;
}

export function certifyCurrentCh6(world: World) {
  auditRep = runReplicationAudit(world.deployment !== null, world.ch6Deployments);
  return completeCh6Synthesis(world);
}

export function ch6TabsHtml(world: World, zh: boolean) {
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const allTabs: Ch6Tab[] = ["ryw", ...ch6Missions, "synthesis"];
  const firstMissing: Ch6Tab | undefined =
    world.deployment === null ? "ryw" : ch6Missions.find((id) => world.ch6Deployments[id] === null);
  return `<div class="wb-tabs">${allTabs
    .map((id) => {
      const isDone =
        id === "ryw"
          ? world.deployment !== null
          : id === "synthesis"
            ? world.ch6SynthesisPassed
            : world.ch6Deployments[id] !== null;
      const lbl = p(ch6Data.tabs[id]) + (isDone ? " ✓" : "");
      const focusTab = ch6Tab === "synthesis" && id === firstMissing;
      return btn(
        "ch6tab-" + id,
        (focusTab ? "👉 " : "") + esc(lbl),
        (ch6Tab === id ? "active " : "") + (isDone ? "done " : "") + (focusTab ? "next-focus" : ""),
      );
    })
    .join("")}</div>`;
}

export function renderCh6ExtraWorkbenchHtml(ctx: Ch2RenderCtx) {
  const { world, zh, entries, readButton, renderCheckpointGroup, choiceCards, focusWrap, nextStepBanner } = ctx;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const c1 = ch1Data.common;
  const c6 = ch6Data.common;
  const tabsHtml = ch6TabsHtml(world, zh);
  const anchor = ch6AnchorForTab(ch6Tab);
  const docked6 = isDockedAt(world, 6);

  if (ch6Tab === "synthesis") {
    auditRep = runReplicationAudit(world.deployment !== null, world.ch6Deployments);
    const s = ch6Data.missions.synthesis;
    const allDeployed = ch6DeployedCount(world) === 5;
    const passed = auditRep.passed;
    const statusText = !allDeployed ? p(s.needAll) : passed ? p(s.passedMsg) : p(s.failedMsg);
    const synthMsg = world.ch6SynthesisPassed
      ? p(c6.guideSynthDone)
      : !allDeployed || !passed
        ? p(c6.guideSynthNeed)
        : docked6
          ? p(c6.guideSynthReady)
          : p(c6.guideReturn);
    const banner = nextStepBanner(
      allDeployed && passed ? 3 : 2,
      allDeployed,
      passed,
      world.ch6SynthesisPassed,
      synthMsg,
    );
    const actionBlock = world.ch6SynthesisPassed
      ? `<p class="feedback">${esc(p(s.certified))}</p>` +
        focusWrap(btn("map", esc(p(c1.nextStepTag)), "primary"), false, "")
      : passed && !docked6
        ? focusWrap(btn("sail", esc(p(c6.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
        : focusWrap(
            btn("ch6certify", esc(p(s.complete)), "primary", !(passed && docked6)),
            passed && docked6,
            p(c1.pointerCertify),
          );
    return `<section class="instrument">
      ${btn("ch6source", esc(p(s.source)) + " ↗", "reference")}
      <h1>${esc(p(s.title))}</h1>
      ${readButton(6, ch6Summary)}
      ${tabsHtml}
      ${banner}
      <p>${esc(p(s.brief))}</p>
      ${replicationAuditGrid(auditRep, zh)}
      <div id="controls">${btn("ch6sim", esc(p(s.run)), "")}</div>
    </section><aside>
      <b>${esc(p(c6.workbenchTitle))}</b>
      <p class="callout ${passed ? "is-ok" : "is-wrong"}">${esc(statusText)}</p>
      ${actionBlock}
    </aside>`;
  }

  const m = ch6Tab as Ch6MissionId;
  const cpsOk = ch6MissionCheckpointsComplete(world, m);
  const remainingCps = ch6MissionCheckpoints[m].filter((id) => !world.ch1Checkpoints.includes(id)).length;
  const topicChips = ch6MissionTopics[m]
    .map((tid) => {
      const row = entries.find((e) => e[0] === 6 && e[2] === tid);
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

  if (m === "leader_ops") {
    const txt = ch6Data.missions.leader_ops;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesLeaderOps(leaderCfg, leaderRep);
    const needTune = cpsOk && !simPassed;
    const fSync = needTune && leaderCfg.syncMode !== "semi_sync";
    const fLog = needTune && !fSync && leaderCfg.logFormat !== "logical_row";
    const fFence = needTune && !fSync && !fLog && !leaderCfg.fenceSplitBrain;
    diagramHtml = leaderOpsDiagram(leaderCfg, leaderRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${leaderRep.writeAvailabilityPct >= 99 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.writeAvailabilityPct))}</small><b>${leaderRep.writeAvailabilityPct}%</b></div>
      <div class="metric-card ${leaderRep.failoverDataLoss === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.failoverDataLoss))}</small><b>${leaderRep.failoverDataLoss}</b></div>
      <div class="metric-card ${leaderRep.rollingUpgradeSafe ? "ok" : "bad"}"><small>${esc(p(txt.metrics.rollingUpgradeSafe))}</small><b>${esc(p(leaderRep.rollingUpgradeSafe ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${leaderRep.splitBrainBlocked ? "ok" : "bad"}"><small>${esc(p(txt.metrics.splitBrainBlocked))}</small><b>${esc(p(leaderRep.splitBrainBlocked ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.syncMode),
        "ch6xpick-sync",
        syncModes,
        leaderCfg.syncMode,
        (v) => p(txt.controls[`sync_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`sync_${v}_info` as keyof typeof txt.controls]),
        fSync,
      ) +
      choiceCards(
        p(txt.controls.logFormat),
        "ch6xpick-log",
        logFormats,
        leaderCfg.logFormat,
        (v) => p(txt.controls[`log_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`log_${v}_info` as keyof typeof txt.controls]),
        fLog,
      ) +
      focusWrap(
        `<label><input id="ch6-l-fence" type="checkbox" ${leaderCfg.fenceSplitBrain ? "checked" : ""}> ${esc(p(txt.controls.fenceSplitBrain))}</label>`,
        fFence,
        p(c1.pointerTune),
      );
    adviceText =
      leaderCfg.syncMode === "all_async"
        ? p(txt.advice.asyncLoss)
        : leaderCfg.syncMode === "all_sync"
          ? p(txt.advice.syncBlocks)
          : leaderCfg.logFormat !== "logical_row"
            ? p(txt.advice.needLogical)
            : !leaderCfg.fenceSplitBrain
              ? p(txt.advice.needFence)
              : p(c6.passMission);
  } else if (m === "lag_guarantees") {
    const txt = ch6Data.missions.lag_guarantees;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesLagGuarantees(lagCfg, lagRep);
    const needTune = cpsOk && !simPassed;
    const fSkew = needTune && !lagCfg.lagSkewStress;
    const fPol = needTune && !fSkew && lagCfg.policy !== "sticky_plus_causal";
    const fPart = needTune && !fSkew && !fPol && !lagCfg.partitionedCausal;
    diagramHtml = lagGuaranteesDiagram(lagCfg, lagRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${lagRep.timeTravelGlitches === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.timeTravelGlitches))}</small><b>${lagRep.timeTravelGlitches}</b></div>
      <div class="metric-card ${lagRep.causalInversions === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.causalInversions))}</small><b>${lagRep.causalInversions}</b></div>
      <div class="metric-card ${lagRep.readP99Ms < 60 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.readP99Ms))}</small><b>${lagRep.readP99Ms} ms</b></div>
      <div class="metric-card ${lagRep.monotonicSafe ? "ok" : "bad"}"><small>${esc(p(txt.metrics.monotonicSafe))}</small><b>${esc(p(lagRep.monotonicSafe ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.policy),
        "ch6xpick-lagp",
        lagPolicies,
        lagCfg.policy,
        (v) => p(txt.controls[`policy_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`policy_${v}_info` as keyof typeof txt.controls]),
        fPol,
      ) +
      focusWrap(
        `<label><input id="ch6-g-part" type="checkbox" ${lagCfg.partitionedCausal ? "checked" : ""}> ${esc(p(txt.controls.partitionedCausal))}</label>`,
        fPart,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch6-g-skew" type="checkbox" ${lagCfg.lagSkewStress ? "checked" : ""}> ${esc(p(txt.controls.lagSkewStress))}</label>`,
        fSkew,
        p(c1.pointerTune),
      );
    adviceText = !lagCfg.lagSkewStress
      ? p(txt.advice.enableSkew)
      : lagCfg.policy === "random_replica"
        ? p(txt.advice.randomBad)
        : !simPassed
          ? p(txt.advice.needCausal)
          : p(c6.passMission);
  } else if (m === "multi_leader") {
    const txt = ch6Data.missions.multi_leader;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesMultiLeader(multiCfg, multiRep);
    const needTune = cpsOk && !simPassed;
    const fOff = needTune && !multiCfg.offlineEdits;
    const fTopo = needTune && !fOff && multiCfg.topology !== "all_to_all";
    const fConf = needTune && !fOff && !fTopo && multiCfg.conflictStrategy !== "crdt_auto_merge";
    diagramHtml = multiLeaderDiagram(multiCfg, multiRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${multiRep.relaySpof === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.relaySpof))}</small><b>${multiRep.relaySpof}</b></div>
      <div class="metric-card ${multiRep.droppedConcurrentWrites === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.droppedConcurrentWrites))}</small><b>${multiRep.droppedConcurrentWrites}</b></div>
      <div class="metric-card ${multiRep.offlineSyncReady ? "ok" : "bad"}"><small>${esc(p(txt.metrics.offlineSyncReady))}</small><b>${esc(p(multiRep.offlineSyncReady ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${multiRep.causalOrderOk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.causalOrderOk))}</small><b>${esc(p(multiRep.causalOrderOk ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.topology),
        "ch6xpick-mtopo",
        multiTopologies,
        multiCfg.topology,
        (v) => p(txt.controls[`topo_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`topo_${v}_info` as keyof typeof txt.controls]),
        fTopo,
      ) +
      choiceCards(
        p(txt.controls.conflictStrategy),
        "ch6xpick-mconf",
        conflictStrategies,
        multiCfg.conflictStrategy,
        (v) => p(txt.controls[`conflict_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`conflict_${v}_info` as keyof typeof txt.controls]),
        fConf,
      ) +
      focusWrap(
        `<label><input id="ch6-m-off" type="checkbox" ${multiCfg.offlineEdits ? "checked" : ""}> ${esc(p(txt.controls.offlineEdits))}</label>`,
        fOff,
        p(c1.pointerTune),
      );
    adviceText = !multiCfg.offlineEdits
      ? p(txt.advice.enableOffline)
      : multiCfg.topology !== "all_to_all"
        ? p(txt.advice.topoSpof)
        : multiCfg.conflictStrategy !== "crdt_auto_merge"
          ? p(txt.advice.lwwLost)
          : p(c6.passMission);
  } else {
    const txt = ch6Data.missions.leaderless;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesLeaderless(leaderlessCfg, leaderlessRep);
    const needTune = cpsOk && !simPassed;
    const fOut = needTune && !leaderlessCfg.nodeOutageDrill;
    const fQ = needTune && !fOut && leaderlessCfg.quorumMode !== "strict_quorum_repair";
    const fVv = needTune && !fOut && !fQ && !leaderlessCfg.versionVectors;
    diagramHtml = leaderlessDiagram(leaderlessCfg, leaderlessRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${leaderlessRep.staleQuorumReads === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.staleQuorumReads))}</small><b>${leaderlessRep.staleQuorumReads}</b></div>
      <div class="metric-card ${leaderlessRep.lostSiblingWrites === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.lostSiblingWrites))}</small><b>${leaderlessRep.lostSiblingWrites}</b></div>
      <div class="metric-card ${leaderlessRep.availabilityOnOutage ? "ok" : "bad"}"><small>${esc(p(txt.metrics.availabilityOnOutage))}</small><b>${esc(p(leaderlessRep.availabilityOnOutage ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${leaderlessRep.causalTrackingOk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.causalTrackingOk))}</small><b>${esc(p(leaderlessRep.causalTrackingOk ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.quorumMode),
        "ch6xpick-qmode",
        quorumModes,
        leaderlessCfg.quorumMode,
        (v) => p(txt.controls[`q_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`q_${v}_info` as keyof typeof txt.controls]),
        fQ,
      ) +
      focusWrap(
        `<label><input id="ch6-q-vv" type="checkbox" ${leaderlessCfg.versionVectors ? "checked" : ""}> ${esc(p(txt.controls.versionVectors))}</label>`,
        fVv,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch6-q-out" type="checkbox" ${leaderlessCfg.nodeOutageDrill ? "checked" : ""}> ${esc(p(txt.controls.nodeOutageDrill))}</label>`,
        fOut,
        p(c1.pointerTune),
      );
    adviceText = !leaderlessCfg.nodeOutageDrill
      ? p(txt.advice.enableDrill)
      : leaderlessCfg.quorumMode !== "strict_quorum_repair"
        ? p(txt.advice.needStrictQuorum)
        : !leaderlessCfg.versionVectors
          ? p(txt.advice.needVV)
          : p(c6.passMission);
  }

  const canDeploy = simPassed && cpsOk && docked6;
  const isDeployed = world.ch6Deployments[m] !== null;
  const activeStep: 1 | 2 | 3 = !cpsOk ? 1 : !simPassed ? 2 : 3;
  const guideMsg = !cpsOk
    ? p(c1.guideAnswer).replace("{n}", String(remainingCps))
    : !simPassed
      ? p(c1.guideTune)
      : docked6
        ? p(c6.guideDeploy)
        : p(c6.guideReturn);
  const banner = nextStepBanner(activeStep, cpsOk, simPassed, isDeployed, guideMsg);
  const finalAdvice = !cpsOk
    ? p(c1.completeCheckpoints)
    : simPassed && !docked6
      ? p(c6.previewMission)
      : adviceText;
  const histRows = ch6History[m];
  const compareHtml = histRows.length
    ? `<table><thead><tr><th>${esc(p(c1.configCol))}</th><th>${esc(p(c1.statusPass))}</th></tr></thead><tbody>${histRows
        .map(
          (h) =>
            `<tr><td>${esc(h.label)}</td><td class="${h.pass ? "feedback" : "warn"}">${esc(h.summary)}</td></tr>`,
        )
        .join("")}</tbody></table>`
    : esc(p(c1.compareEmpty));
  const submitHtml =
    simPassed && cpsOk && !docked6
      ? focusWrap(btn("sail", esc(p(c6.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
      : focusWrap(
          btn("ch6deploy", esc(p(c6.deployMission)), "primary", !canDeploy),
          canDeploy,
          p(c1.pointerDeploy),
        );

  return `<section class="instrument">
    ${btn("ch6source", esc(sourceText) + " ↗", "reference")}
    <h1>${esc(titleText)}</h1>
    ${readButton(6, anchor)}
    ${tabsHtml}
    ${banner}
    <p>${esc(briefText)}</p>
    <div class="topic-chips"><small class="fine">${esc(p(c1.mappedTopics))}:</small> ${topicChips}</div>
    ${renderCheckpointGroup(
      ch6MissionCheckpoints[m],
      p(c1.checkpointTitle),
      p(cpsOk ? c1.checkpointDone : c1.checkpointTodo),
      !cpsOk,
    )}
    <div class="diagram">${diagramHtml}</div>
    ${metricsHtml}
    <div id="controls">${btn("ch6sim", esc(p(c1.rerunSim)), "")}</div>
    <details open><summary>${esc(targetsText)}</summary><div id="compare">${compareHtml}</div></details>
    <details><summary>${esc(p(c1.modelTitle))}</summary><p class="fine">${esc(assumptionsText)}</p></details>
  </section><aside>
    ${controlsHtml}
    <hr>
    <b>${esc(p(c6.workbenchTitle))}</b>
    <p id="help" class="callout ${simPassed && cpsOk ? "is-ok" : "is-wrong"}"><strong>${
      simPassed && cpsOk ? "✓ " + esc(p(c1.statusPass)) : "✗ " + esc(p(c1.statusFail))
    }</strong> · ${esc(finalAdvice)}</p>
    <div id="submit">${submitHtml}</div>
  </aside>`;
}
