import ch1Data from "../../docs/ddia_game/ch1.json";
import ch9Data from "../../docs/ddia_game/ch9.json";
import ch10Data from "../../docs/ddia_game/ch10.json";
import {
  ch9MissionCheckpoints,
  ch9Missions,
  ch9MissionTopics,
  ch9Summary,
  clockOrderModes,
  fencingModes,
  initialByzantineModels,
  initialClocksPauses,
  initialFormalDst,
  initialQuorumFencing,
  initialUnreliableNet,
  modelModes,
  netTimeoutModes,
  qualifiesByzantineModels,
  qualifiesClocksPauses,
  qualifiesFormalDst,
  qualifiesQuorumFencing,
  qualifiesUnreliableNet,
  runFaultAudit,
  simulateByzantineModels,
  simulateClocksPauses,
  simulateFormalDst,
  simulateQuorumFencing,
  simulateUnreliableNet,
  verifyModes,
  type ByzantineModelsConfig,
  type ByzantineModelsReport,
  type Ch9MissionId,
  type Ch9Tab,
  type ClockOrderMode,
  type ClocksPausesConfig,
  type ClocksPausesReport,
  type FaultAuditReport,
  type FencingMode,
  type FormalDstConfig,
  type FormalDstReport,
  type ModelMode,
  type NetTimeoutMode,
  type QuorumFencingConfig,
  type QuorumFencingReport,
  type UnreliableNetConfig,
  type UnreliableNetReport,
  type VerifyMode,
} from "./ch9";
import {
  ch9DeployedCount,
  ch9MissionCheckpointsComplete,
  completeCh9Synthesis,
  deployCh9,
  isDockedAt,
  type World,
} from "./engine";
import {
  byzantineModelsDiagram,
  clocksPausesDiagram,
  faultAuditGrid,
  formalDstDiagram,
  quorumFencingDiagram,
  unreliableNetDiagram,
} from "./workbench9";
import type { Ch2RenderCtx } from "./ch2view";

export type Ch9Role = keyof typeof ch9Data.harbor.roles;

const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const btn = (action: string, label: string, style = "", disabled = false) =>
  `<button data-action="${action}" class="${style}" ${disabled ? "disabled" : ""}>${label}</button>`;

export let ch9Tab: Ch9Tab = "unreliable_networks";
export let ch9Role: Ch9Role = "net";
let netCfg: UnreliableNetConfig = { ...initialUnreliableNet };
let clockCfg: ClocksPausesConfig = { ...initialClocksPauses };
let fenceCfg: QuorumFencingConfig = { ...initialQuorumFencing };
let modelCfg: ByzantineModelsConfig = { ...initialByzantineModels };
let dstCfg: FormalDstConfig = { ...initialFormalDst };

let netRep: UnreliableNetReport = simulateUnreliableNet(netCfg);
let clockRep: ClocksPausesReport = simulateClocksPauses(clockCfg);
let fenceRep: QuorumFencingReport = simulateQuorumFencing(fenceCfg);
let modelRep: ByzantineModelsReport = simulateByzantineModels(modelCfg);
let dstRep: FormalDstReport = simulateFormalDst(dstCfg);
let auditRep: FaultAuditReport = runFaultAudit({
  unreliable_networks: null,
  clocks_pauses: null,
  quorum_fencing: null,
  byzantine_models: null,
  formal_dst: null,
});

let ch9History: Record<Ch9MissionId, { label: string; summary: string; pass: boolean }[]> = {
  unreliable_networks: [],
  clocks_pauses: [],
  quorum_fencing: [],
  byzantine_models: [],
  formal_dst: [],
};

export function setCh9Tab(tab: Ch9Tab) {
  ch9Tab = tab;
}
export function setCh9Role(r: Ch9Role) {
  ch9Role = r;
}

export function resetCh9History() {
  ch9Role = "net";
  ch9Tab = "unreliable_networks";
  ch9History = {
    unreliable_networks: [],
    clocks_pauses: [],
    quorum_fencing: [],
    byzantine_models: [],
    formal_dst: [],
  };
}

export function syncCh9FromWorld(world: World) {
  netCfg = { ...(world.ch9Deployments.unreliable_networks ?? initialUnreliableNet) };
  clockCfg = { ...(world.ch9Deployments.clocks_pauses ?? initialClocksPauses) };
  fenceCfg = { ...(world.ch9Deployments.quorum_fencing ?? initialQuorumFencing) };
  modelCfg = { ...(world.ch9Deployments.byzantine_models ?? initialByzantineModels) };
  dstCfg = { ...(world.ch9Deployments.formal_dst ?? initialFormalDst) };
  netRep = simulateUnreliableNet(netCfg);
  clockRep = simulateClocksPauses(clockCfg);
  fenceRep = simulateQuorumFencing(fenceCfg);
  modelRep = simulateByzantineModels(modelCfg);
  dstRep = simulateFormalDst(dstCfg);
  auditRep = runFaultAudit(world.ch9Deployments);
}

export function ch9AnchorForTab(tab: Ch9Tab) {
  if (tab === "unreliable_networks") return "sec_distributed_networks";
  if (tab === "clocks_pauses") return "sec_distributed_clocks";
  if (tab === "quorum_fencing") return "sec_distributed_fencing_tokens";
  if (tab === "byzantine_models") return "sec_distributed_system_model";
  if (tab === "formal_dst") return "sec_deterministic_simulation_testing";
  return ch9Summary;
}

function pushHist(mission: Ch9MissionId, label: string, summary: string, pass: boolean) {
  ch9History[mission] = [
    { label, summary, pass },
    ...ch9History[mission].filter((item) => item.label !== label),
  ].slice(0, 4);
}

export function runCh9Simulation(tab: Ch9Tab, world: World, zh: boolean) {
  const passLbl = (ok: boolean) => ch1Data.common[ok ? "statusPass" : "statusFail"][zh ? 1 : 0];
  if (tab === "unreliable_networks") {
    netRep = simulateUnreliableNet(netCfg);
    const ok = qualifiesUnreliableNet(netCfg, netRep);
    pushHist(
      tab,
      `${netCfg.mode}${netCfg.appIdempotentAck ? "+appAck" : ""}`,
      `FalseDead ${netRep.falseDeadNodes} · Util ${netRep.linkUtilizationPct}% · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "clocks_pauses") {
    clockRep = simulateClocksPauses(clockCfg);
    const ok = qualifiesClocksPauses(clockCfg, clockRep);
    pushHist(
      tab,
      `${clockCfg.mode}${clockCfg.drainBeforeGc ? "+drain" : ""}`,
      `Drops ${clockRep.silentLwwDrops} · GC ${clockRep.gcTailMs}ms · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "quorum_fencing") {
    fenceRep = simulateQuorumFencing(fenceCfg);
    const ok = qualifiesQuorumFencing(fenceCfg, fenceRep);
    pushHist(
      tab,
      `${fenceCfg.mode}${fenceCfg.replicaHighBits ? "+hiBits" : ""}`,
      `Corrupt ${fenceRep.corruptedFiles} · MultiRep ${fenceRep.multiReplicaSafe ? "OK" : "NO"} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "byzantine_models") {
    modelRep = simulateByzantineModels(modelCfg);
    const ok = qualifiesByzantineModels(modelCfg, modelRep);
    pushHist(
      tab,
      `${modelCfg.mode}${modelCfg.detectLimpingNodes ? "+limp" : ""}`,
      `Safe ${modelRep.safetyHolds ? "OK" : "NO"} · +${modelRep.overheadPct}% · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "formal_dst") {
    dstRep = simulateFormalDst(dstCfg);
    const ok = qualifiesFormalDst(dstCfg, dstRep);
    pushHist(
      tab,
      `${dstCfg.mode}${dstCfg.seedDeterminism ? "+det" : ""}`,
      `Catch ${dstRep.implBugsCaughtPct}% · ${dstRep.simSpeedupX}x · ${passLbl(ok)}`,
      ok,
    );
  } else {
    auditRep = runFaultAudit(world.ch9Deployments);
  }
}

export function handleCh9Pick(group: string, val: string, world: World, zh: boolean) {
  if (group === "net") netCfg.mode = val as NetTimeoutMode;
  else if (group === "clk") clockCfg.mode = val as ClockOrderMode;
  else if (group === "fnc") fenceCfg.mode = val as FencingMode;
  else if (group === "mod") modelCfg.mode = val as ModelMode;
  else if (group === "dst") dstCfg.mode = val as VerifyMode;
  runCh9Simulation(ch9Tab, world, zh);
}

export function handleCh9Input(field: HTMLInputElement, world: World, zh: boolean) {
  if (field.id === "ch9-n-ack") netCfg.appIdempotentAck = field.checked;
  if (field.id === "ch9-n-burst") netCfg.noisyNeighborBurst = field.checked;
  if (field.id === "ch9-c-drain") clockCfg.drainBeforeGc = field.checked;
  if (field.id === "ch9-c-stress") clockCfg.ntpSkewAndPause = field.checked;
  if (field.id === "ch9-f-bits") fenceCfg.replicaHighBits = field.checked;
  if (field.id === "ch9-f-storm") fenceCfg.zombieAndDelayStorm = field.checked;
  if (field.id === "ch9-m-limp") modelCfg.detectLimpingNodes = field.checked;
  if (field.id === "ch9-m-fault") modelCfg.partitionAndSlowNic = field.checked;
  if (field.id === "ch9-d-det") dstCfg.seedDeterminism = field.checked;
  if (field.id === "ch9-d-rare") dstCfg.rareEdgeFaults = field.checked;
  runCh9Simulation(ch9Tab, world, zh);
}

export function deployCurrentCh9(world: World) {
  if (ch9Tab === "synthesis") return false;
  const payload =
    ch9Tab === "unreliable_networks"
      ? ({ mission: "unreliable_networks", config: netCfg } as const)
      : ch9Tab === "clocks_pauses"
        ? ({ mission: "clocks_pauses", config: clockCfg } as const)
        : ch9Tab === "quorum_fencing"
          ? ({ mission: "quorum_fencing", config: fenceCfg } as const)
          : ch9Tab === "byzantine_models"
            ? ({ mission: "byzantine_models", config: modelCfg } as const)
            : ({ mission: "formal_dst", config: dstCfg } as const);
  if (!deployCh9(world, payload)) return false;
  auditRep = runFaultAudit(world.ch9Deployments);
  const idx = ch9Missions.indexOf(ch9Tab);
  ch9Tab = idx >= 0 && idx < ch9Missions.length - 1 ? ch9Missions[idx + 1] : "synthesis";
  return true;
}

export function certifyCurrentCh9(world: World) {
  auditRep = runFaultAudit(world.ch9Deployments);
  return completeCh9Synthesis(world);
}

export function faultHarborPins(world: World, zh: boolean) {
  const list: Ch9Role[] = ["net", "clock", "fence", "model", "dst"];
  const dep = world.ch9Deployments;
  const statusOf = (r: Ch9Role) => {
    if (r === "net") return dep.unreliable_networks ? "Phi OK" : "Queue drop";
    if (r === "clock") return dep.clocks_pauses ? "Mono+CI" : "NTP skew";
    if (r === "fence") return dep.quorum_fencing ? "Tok 34" : "Zombie 33";
    if (r === "model") return dep.byzantine_models ? "Safe OK" : "Limping";
    return dep.formal_dst ? "DST 120x" : "Spec only";
  };
  return list
    .map((r) => {
      const info = ch9Data.harbor.roles[r];
      return btn(
        "ch9role-" + r,
        `<b>${esc(info[zh ? 1 : 0])}</b><span>${esc(statusOf(r))}</span>`,
        `pin role ch9role-${r}` + (ch9Role === r ? " selected" : ""),
      );
    })
    .join("");
}

export function ch9RoleInfoHtml(zh: boolean) {
  const info = ch9Data.harbor.roles[ch9Role];
  return `<div class="primer" id="ch9role"><b>${esc(info[zh ? 1 : 0])}</b><p>${esc(info[zh ? 3 : 2])}</p></div>`;
}

export function renderCh9WorkbenchHtml(ctx: Ch2RenderCtx) {
  const { world, zh, entries, readButton, renderCheckpointGroup, choiceCards, focusWrap, nextStepBanner } = ctx;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const c1 = ch1Data.common;
  const c9 = ch9Data.common;
  const firstMissing = ch9Missions.find((id) => world.ch9Deployments[id] === null);

  const tabsHtml = ([...ch9Missions, "synthesis"] as Ch9Tab[])
    .map((id) => {
      const isDone = id === "synthesis" ? world.ch9SynthesisPassed : world.ch9Deployments[id] !== null;
      const lbl = p(ch9Data.tabs[id]) + (isDone ? " ✓" : "");
      const focusTab = ch9Tab === "synthesis" && id === firstMissing;
      return btn(
        "ch9tab-" + id,
        (focusTab ? "👉 " : "") + esc(lbl),
        (ch9Tab === id ? "active " : "") + (isDone ? "done " : "") + (focusTab ? "next-focus" : ""),
      );
    })
    .join("");

  const anchor = ch9AnchorForTab(ch9Tab);
  const docked9 = isDockedAt(world, 9);

  if (ch9Tab === "synthesis") {
    auditRep = runFaultAudit(world.ch9Deployments);
    const s = ch9Data.missions.synthesis;
    const allDeployed = ch9DeployedCount(world) === 5;
    const passed = auditRep.passed;
    const statusText = !allDeployed ? p(s.needAll) : passed ? p(s.passedMsg) : p(s.failedMsg);
    const synthMsg = world.ch9SynthesisPassed
      ? p(c9.guideSynthDone)
      : !allDeployed || !passed
        ? p(c9.guideSynthNeed)
        : docked9
          ? p(c9.guideSynthReady)
          : p(c9.guideReturn);
    const banner = nextStepBanner(allDeployed && passed ? 3 : 2, allDeployed, passed, world.ch9SynthesisPassed, synthMsg);
    const actionBlock = world.ch9SynthesisPassed
      ? `<p class="feedback">${esc(p(s.certified))}</p>` +
        focusWrap(btn("isle-10", esc(p(ch10Data.harbor.sailTo10)), "primary"), true, p(c1.nextStepTag))
      : passed && !docked9
        ? focusWrap(btn("sail-9", esc(p(c9.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
        : focusWrap(btn("ch9certify", esc(p(s.complete)), "primary", !(passed && docked9)), passed && docked9, p(c1.pointerCertify));
    return `<section class="instrument">
      ${btn("ch9source", esc(p(s.source)) + " ↗", "reference")}
      <h1>${esc(p(s.title))}</h1>
      ${readButton(9, ch9Summary)}
      <div class="wb-tabs">${tabsHtml}</div>
      ${banner}
      <p>${esc(p(s.brief))}</p>
      ${faultAuditGrid(auditRep, zh)}
      <div id="controls">${btn("ch9sim", esc(p(s.run)), "")}</div>
    </section><aside>
      <b>${esc(p(c9.workbenchTitle))}</b>
      <p class="callout ${passed ? "is-ok" : "is-wrong"}">${esc(statusText)}</p>
      ${actionBlock}
    </aside>`;
  }

  const m = ch9Tab;
  const cpsOk = ch9MissionCheckpointsComplete(world, m);
  const remainingCps = ch9MissionCheckpoints[m].filter((id) => !world.ch1Checkpoints.includes(id)).length;
  const topicChips = ch9MissionTopics[m]
    .map((tid) => {
      const row = entries.find((e) => e[0] === 9 && e[2] === tid);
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

  if (m === "unreliable_networks") {
    const txt = ch9Data.missions.unreliable_networks;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesUnreliableNet(netCfg, netRep);
    const needTune = cpsOk && !simPassed;
    const fBurst = needTune && !netCfg.noisyNeighborBurst;
    const fMode = needTune && !fBurst && netCfg.mode !== "adaptive_phi_app_ack";
    const fAck = needTune && !fBurst && !fMode && !netCfg.appIdempotentAck;
    diagramHtml = unreliableNetDiagram(netCfg, netRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${netRep.falseDeadNodes === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.falseDead))}</small><b>${netRep.falseDeadNodes}</b></div>
      <div class="metric-card ${!netRep.unknownOutcomeRisk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.unknownOutcome))}</small><b>${esc(p(netRep.unknownOutcomeRisk ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${netRep.linkUtilizationPct >= 70 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.utilization))}</small><b>${netRep.linkUtilizationPct}%</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch9pick-net",
        netTimeoutModes,
        netCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch9-n-ack" type="checkbox" ${netCfg.appIdempotentAck ? "checked" : ""}> ${esc(p(txt.controls.appAck))}</label>`,
        fAck,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch9-n-burst" type="checkbox" ${netCfg.noisyNeighborBurst ? "checked" : ""}> ${esc(p(txt.controls.burst))}</label>`,
        fBurst,
        p(c1.pointerTune),
      );
    adviceText = !netCfg.noisyNeighborBurst
      ? p(txt.advice.enableBurst)
      : netCfg.mode === "aggressive_fixed_tcp"
        ? p(txt.advice.falsePos)
        : netCfg.mode === "circuit_static_only"
          ? p(txt.advice.lowUtil)
          : !netCfg.appIdempotentAck
            ? p(txt.advice.needAppAck)
            : p(c9.passMission);
  } else if (m === "clocks_pauses") {
    const txt = ch9Data.missions.clocks_pauses;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesClocksPauses(clockCfg, clockRep);
    const needTune = cpsOk && !simPassed;
    const fSt = needTune && !clockCfg.ntpSkewAndPause;
    const fMode = needTune && !fSt && clockCfg.mode !== "monotonic_plus_uncertainty";
    const fDr = needTune && !fSt && !fMode && !clockCfg.drainBeforeGc;
    diagramHtml = clocksPausesDiagram(clockCfg, clockRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${clockRep.silentLwwDrops === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.lwwDrops))}</small><b>${clockRep.silentLwwDrops}</b></div>
      <div class="metric-card ${clockRep.timeoutJumpBugs === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.timeoutBugs))}</small><b>${clockRep.timeoutJumpBugs}</b></div>
      <div class="metric-card ${clockRep.gcTailMs < 50 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.gcTail))}</small><b>${clockRep.gcTailMs} ms</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch9pick-clk",
        clockOrderModes,
        clockCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch9-c-drain" type="checkbox" ${clockCfg.drainBeforeGc ? "checked" : ""}> ${esc(p(txt.controls.drainGc))}</label>`,
        fDr,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch9-c-stress" type="checkbox" ${clockCfg.ntpSkewAndPause ? "checked" : ""}> ${esc(p(txt.controls.stress))}</label>`,
        fSt,
        p(c1.pointerTune),
      );
    adviceText = !clockCfg.ntpSkewAndPause
      ? p(txt.advice.enableStress)
      : clockCfg.mode !== "monotonic_plus_uncertainty"
        ? p(txt.advice.fixClock)
        : !clockCfg.drainBeforeGc
          ? p(txt.advice.fixGc)
          : p(c9.passMission);
  } else if (m === "quorum_fencing") {
    const txt = ch9Data.missions.quorum_fencing;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesQuorumFencing(fenceCfg, fenceRep);
    const needTune = cpsOk && !simPassed;
    const fSt = needTune && !fenceCfg.zombieAndDelayStorm;
    const fMode = needTune && !fSt && fenceCfg.mode !== "monotonic_fencing_token";
    const fHi = needTune && !fSt && !fMode && !fenceCfg.replicaHighBits;
    diagramHtml = quorumFencingDiagram(fenceCfg, fenceRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${fenceRep.corruptedFiles === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.corrupted))}</small><b>${fenceRep.corruptedFiles}</b></div>
      <div class="metric-card ${fenceRep.delayedPacketBlocked ? "ok" : "bad"}"><small>${esc(p(txt.metrics.delayedBlocked))}</small><b>${esc(p(fenceRep.delayedPacketBlocked ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${fenceRep.multiReplicaSafe ? "ok" : "bad"}"><small>${esc(p(txt.metrics.multiReplica))}</small><b>${esc(p(fenceRep.multiReplicaSafe ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch9pick-fnc",
        fencingModes,
        fenceCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch9-f-bits" type="checkbox" ${fenceCfg.replicaHighBits ? "checked" : ""}> ${esc(p(txt.controls.highBits))}</label>`,
        fHi,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch9-f-storm" type="checkbox" ${fenceCfg.zombieAndDelayStorm ? "checked" : ""}> ${esc(p(txt.controls.storm))}</label>`,
        fSt,
        p(c1.pointerTune),
      );
    adviceText = !fenceCfg.zombieAndDelayStorm
      ? p(txt.advice.enableStorm)
      : fenceCfg.mode !== "monotonic_fencing_token"
        ? p(txt.advice.needToken)
        : !fenceCfg.replicaHighBits
          ? p(txt.advice.needReplicaBits)
          : p(c9.passMission);
  } else if (m === "byzantine_models") {
    const txt = ch9Data.missions.byzantine_models;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesByzantineModels(modelCfg, modelRep);
    const needTune = cpsOk && !simPassed;
    const fFlt = needTune && !modelCfg.partitionAndSlowNic;
    const fMode = needTune && !fFlt && modelCfg.mode !== "partial_sync_weak_guards";
    const fLmp = needTune && !fFlt && !fMode && !modelCfg.detectLimpingNodes;
    diagramHtml = byzantineModelsDiagram(modelCfg, modelRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${modelRep.safetyHolds ? "ok" : "bad"}"><small>${esc(p(txt.metrics.safety))}</small><b>${esc(p(modelRep.safetyHolds ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${modelRep.overheadPct <= 25 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.overhead))}</small><b>+${modelRep.overheadPct}%</b></div>
      <div class="metric-card ${modelRep.limpingHandled ? "ok" : "bad"}"><small>${esc(p(txt.metrics.limping))}</small><b>${esc(p(modelRep.limpingHandled ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch9pick-mod",
        modelModes,
        modelCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch9-m-limp" type="checkbox" ${modelCfg.detectLimpingNodes ? "checked" : ""}> ${esc(p(txt.controls.limping))}</label>`,
        fLmp,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch9-m-fault" type="checkbox" ${modelCfg.partitionAndSlowNic ? "checked" : ""}> ${esc(p(txt.controls.fault))}</label>`,
        fFlt,
        p(c1.pointerTune),
      );
    adviceText = !modelCfg.partitionAndSlowNic
      ? p(txt.advice.enableFault)
      : modelCfg.mode === "sync_crash_stop"
        ? p(txt.advice.syncBreaks)
        : modelCfg.mode === "full_bft_datacenter"
          ? p(txt.advice.bftCost)
          : !modelCfg.detectLimpingNodes
            ? p(txt.advice.needLimping)
            : p(c9.passMission);
  } else {
    const txt = ch9Data.missions.formal_dst;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesFormalDst(dstCfg, dstRep);
    const needTune = cpsOk && !simPassed;
    const fRare = needTune && !dstCfg.rareEdgeFaults;
    const fMode = needTune && !fRare && dstCfg.mode !== "spec_plus_dst";
    const fDet = needTune && !fRare && !fMode && !dstCfg.seedDeterminism;
    diagramHtml = formalDstDiagram(dstCfg, dstRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${dstRep.implBugsCaughtPct >= 95 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.caught))}</small><b>${dstRep.implBugsCaughtPct}%</b></div>
      <div class="metric-card ${dstRep.reproducibleSeed ? "ok" : "bad"}"><small>${esc(p(txt.metrics.replay))}</small><b>${esc(p(dstRep.reproducibleSeed ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${dstRep.simSpeedupX >= 50 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.speedup))}</small><b>${dstRep.simSpeedupX}×</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch9pick-dst",
        verifyModes,
        dstCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch9-d-det" type="checkbox" ${dstCfg.seedDeterminism ? "checked" : ""}> ${esc(p(txt.controls.seedDet))}</label>`,
        fDet,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch9-d-rare" type="checkbox" ${dstCfg.rareEdgeFaults ? "checked" : ""}> ${esc(p(txt.controls.rare))}</label>`,
        fRare,
        p(c1.pointerTune),
      );
    adviceText = !dstCfg.rareEdgeFaults
      ? p(txt.advice.enableRare)
      : dstCfg.mode === "spec_only_tla"
        ? p(txt.advice.specDrift)
        : dstCfg.mode === "live_chaos_only"
          ? p(txt.advice.noReplay)
          : !dstCfg.seedDeterminism
            ? p(txt.advice.auditDet)
            : p(c9.passMission);
  }

  const canDeploy = simPassed && cpsOk && docked9;
  const isDeployed = world.ch9Deployments[m] !== null;
  const activeStep: 1 | 2 | 3 = !cpsOk ? 1 : !simPassed ? 2 : 3;
  const guideMsg = !cpsOk
    ? p(c1.guideAnswer).replace("{n}", String(remainingCps))
    : !simPassed
      ? p(c1.guideTune)
      : docked9
        ? p(c9.guideDeploy)
        : p(c9.guideReturn);
  const banner = nextStepBanner(activeStep, cpsOk, simPassed, isDeployed, guideMsg);
  const finalAdvice = !cpsOk
    ? p(c1.completeCheckpoints)
    : simPassed && !docked9
      ? p(c9.previewMission)
      : adviceText;
  const histRows = ch9History[m];
  const compareHtml = histRows.length
    ? `<table><thead><tr><th>${esc(p(c1.configCol))}</th><th>${esc(p(c1.statusPass))}</th></tr></thead><tbody>${histRows
        .map(
          (h) =>
            `<tr><td>${esc(h.label)}</td><td class="${h.pass ? "feedback" : "warn"}">${esc(h.summary)}</td></tr>`,
        )
        .join("")}</tbody></table>`
    : esc(p(c1.compareEmpty));
  const submitHtml =
    simPassed && cpsOk && !docked9
      ? focusWrap(btn("sail-9", esc(p(c9.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
      : focusWrap(
          btn("ch9deploy", esc(p(c9.deployMission)), "primary", !canDeploy),
          canDeploy,
          p(c1.pointerDeploy),
        );

  return `<section class="instrument">
    ${btn("ch9source", esc(sourceText) + " ↗", "reference")}
    <h1>${esc(titleText)}</h1>
    ${readButton(9, anchor)}
    <div class="wb-tabs">${tabsHtml}</div>
    ${banner}
    <p>${esc(briefText)}</p>
    <div class="topic-chips"><small class="fine">${esc(p(c1.mappedTopics))}:</small> ${topicChips}</div>
    ${renderCheckpointGroup(
      ch9MissionCheckpoints[m],
      p(c1.checkpointTitle),
      p(cpsOk ? c1.checkpointDone : c1.checkpointTodo),
      !cpsOk,
    )}
    <div class="diagram">${diagramHtml}</div>
    ${metricsHtml}
    <div id="controls">${btn("ch9sim", esc(p(c1.rerunSim)), "")}</div>
    <details open><summary>${esc(targetsText)}</summary><div id="compare">${compareHtml}</div></details>
    <details><summary>${esc(p(c1.modelTitle))}</summary><p class="fine">${esc(assumptionsText)}</p></details>
  </section><aside>
    ${controlsHtml}
    <hr>
    <b>${esc(p(c9.workbenchTitle))}</b>
    <p id="help" class="callout ${simPassed && cpsOk ? "is-ok" : "is-wrong"}"><strong>${
      simPassed && cpsOk ? "✓ " + esc(p(c1.statusPass)) : "✗ " + esc(p(c1.statusFail))
    }</strong> · ${esc(finalAdvice)}</p>
    <div id="submit">${submitHtml}</div>
  </aside>`;
}
