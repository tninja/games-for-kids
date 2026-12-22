import ch1Data from "../../docs/ddia_game/ch1.json";
import ch13Data from "../../docs/ddia_game/ch13.json";
import {
  ch13MissionCheckpoints,
  ch13Missions,
  ch13MissionTopics,
  ch13Summary,
  e2eModes,
  initialE2eConstraints,
  initialIntegrationUnify,
  initialObservingState,
  initialTrustVerify,
  initialUnbundlingDataflow,
  observeModes,
  qualifiesE2eConstraints,
  qualifiesIntegrationUnify,
  qualifiesObservingState,
  qualifiesTrustVerify,
  qualifiesUnbundlingDataflow,
  runPhilosophyAudit,
  simulateE2eConstraints,
  simulateIntegrationUnify,
  simulateObservingState,
  simulateTrustVerify,
  simulateUnbundlingDataflow,
  unbundleModes,
  unifyModes,
  verifyModes,
  type Ch13MissionId,
  type Ch13Tab,
  type E2eConstraintsConfig,
  type E2eConstraintsReport,
  type E2eMode,
  type IntegrationUnifyConfig,
  type IntegrationUnifyReport,
  type ObserveMode,
  type ObservingStateConfig,
  type ObservingStateReport,
  type PhilosophyAuditReport,
  type TrustVerifyConfig,
  type TrustVerifyReport,
  type UnbundleMode,
  type UnbundlingDataflowConfig,
  type UnbundlingDataflowReport,
  type UnifyMode,
  type VerifyMode,
} from "./ch13";
import {
  ch13DeployedCount,
  ch13MissionCheckpointsComplete,
  completeCh13Synthesis,
  deployCh13,
  isDockedAt,
  type World,
} from "./engine";
import {
  e2eConstraintsDiagram,
  integrationUnifyDiagram,
  observingStateDiagram,
  philosophyAuditGrid,
  trustVerifyDiagram,
  unbundlingDataflowDiagram,
} from "./workbench13";
import type { Ch2RenderCtx } from "./ch2view";

export type Ch13Role = keyof typeof ch13Data.harbor.roles;

const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const btn = (action: string, label: string, style = "", disabled = false) =>
  `<button data-action="${action}" class="${style}" ${disabled ? "disabled" : ""}>${label}</button>`;

export let ch13Tab: Ch13Tab = "integration_unify";
export let ch13Role: Ch13Role = "kappa";
let intCfg: IntegrationUnifyConfig = { ...initialIntegrationUnify };
let unbCfg: UnbundlingDataflowConfig = { ...initialUnbundlingDataflow };
let obsCfg: ObservingStateConfig = { ...initialObservingState };
let e2eCfg: E2eConstraintsConfig = { ...initialE2eConstraints };
let verCfg: TrustVerifyConfig = { ...initialTrustVerify };

let intRep: IntegrationUnifyReport = simulateIntegrationUnify(intCfg);
let unbRep: UnbundlingDataflowReport = simulateUnbundlingDataflow(unbCfg);
let obsRep: ObservingStateReport = simulateObservingState(obsCfg);
let e2eRep: E2eConstraintsReport = simulateE2eConstraints(e2eCfg);
let verRep: TrustVerifyReport = simulateTrustVerify(verCfg);
let auditRep: PhilosophyAuditReport = runPhilosophyAudit({
  integration_unify: null,
  unbundling_dataflow: null,
  observing_state: null,
  e2e_constraints: null,
  trust_verify: null,
});

let ch13History: Record<Ch13MissionId, { label: string; summary: string; pass: boolean }[]> = {
  integration_unify: [],
  unbundling_dataflow: [],
  observing_state: [],
  e2e_constraints: [],
  trust_verify: [],
};

export function setCh13Tab(tab: Ch13Tab) {
  ch13Tab = tab;
}
export function setCh13Role(r: Ch13Role) {
  ch13Role = r;
}

export function resetCh13History() {
  ch13Role = "kappa";
  ch13Tab = "integration_unify";
  ch13History = {
    integration_unify: [],
    unbundling_dataflow: [],
    observing_state: [],
    e2e_constraints: [],
    trust_verify: [],
  };
}

export function syncCh13FromWorld(world: World) {
  intCfg = { ...(world.ch13Deployments.integration_unify ?? initialIntegrationUnify) };
  unbCfg = { ...(world.ch13Deployments.unbundling_dataflow ?? initialUnbundlingDataflow) };
  obsCfg = { ...(world.ch13Deployments.observing_state ?? initialObservingState) };
  e2eCfg = { ...(world.ch13Deployments.e2e_constraints ?? initialE2eConstraints) };
  verCfg = { ...(world.ch13Deployments.trust_verify ?? initialTrustVerify) };
  intRep = simulateIntegrationUnify(intCfg);
  unbRep = simulateUnbundlingDataflow(unbCfg);
  obsRep = simulateObservingState(obsCfg);
  e2eRep = simulateE2eConstraints(e2eCfg);
  verRep = simulateTrustVerify(verCfg);
  auditRep = runPhilosophyAudit(world.ch13Deployments);
}

export function ch13AnchorForTab(tab: Ch13Tab) {
  if (tab === "integration_unify") return "sec_future_integration";
  if (tab === "unbundling_dataflow") return "sec_future_unbundling";
  if (tab === "observing_state") return "sec_future_observing";
  if (tab === "e2e_constraints") return "sec_future_end_to_end";
  if (tab === "trust_verify") return "sec_future_verification";
  return ch13Summary;
}

function pushHist(mission: Ch13MissionId, label: string, summary: string, pass: boolean) {
  ch13History[mission] = [
    { label, summary, pass },
    ...ch13History[mission].filter((item) => item.label !== label),
  ].slice(0, 4);
}

export function runCh13Simulation(tab: Ch13Tab, world: World, zh: boolean) {
  const passLbl = (ok: boolean) => ch1Data.common[ok ? "statusPass" : "statusFail"][zh ? 1 : 0];
  if (tab === "integration_unify") {
    intRep = simulateIntegrationUnify(intCfg);
    const ok = qualifiesIntegrationUnify(intCfg, intRep);
    pushHist(
      tab,
      `${intCfg.mode}${intCfg.sideBySideMigration ? "+dual" : ""}`,
      `${intRep.logicCodebases} cb · Drift ${intRep.causalDrift} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "unbundling_dataflow") {
    unbRep = simulateUnbundlingDataflow(unbCfg);
    const ok = qualifiesUnbundlingDataflow(unbCfg, unbRep);
    pushHist(
      tab,
      `${unbCfg.mode}${unbCfg.localStreamTableJoin ? "+local" : ""}`,
      `P99 ${unbRep.checkoutP99Ms}ms · Iso ${unbRep.faultContained ? "OK" : "NO"} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "observing_state") {
    obsRep = simulateObservingState(obsCfg);
    const ok = qualifiesObservingState(obsCfg, obsRep);
    pushHist(
      tab,
      `${obsCfg.mode}${obsCfg.offlineOffsetSync ? "+off" : ""}`,
      `Stale ${obsRep.staleUiSeconds}s · ReadLog ${obsRep.readProvenanceLogged ? "OK" : "NO"} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "e2e_constraints") {
    e2eRep = simulateE2eConstraints(e2eCfg);
    const ok = qualifiesE2eConstraints(e2eCfg, e2eRep);
    pushHist(
      tab,
      `${e2eCfg.mode}${e2eCfg.compensatingPolicy ? "+comp" : ""}`,
      `Dups ${e2eRep.doubleTransfers} · MultiReg ${e2eRep.multiRegionAvailable ? "OK" : "NO"} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "trust_verify") {
    verRep = simulateTrustVerify(verCfg);
    const ok = qualifiesTrustVerify(verCfg, verRep);
    pushHist(
      tab,
      `${verCfg.mode}${verCfg.e2eAuditAndRestoreTest ? "+aud" : ""}`,
      `Missed ${verRep.undetectedCorruptions} · Merkle ${verRep.merkleTamperEvident ? "OK" : "NO"} · ${passLbl(ok)}`,
      ok,
    );
  } else {
    auditRep = runPhilosophyAudit(world.ch13Deployments);
  }
}

export function handleCh13Pick(group: string, val: string, world: World, zh: boolean) {
  if (group === "uni") intCfg.mode = val as UnifyMode;
  else if (group === "unb") unbCfg.mode = val as UnbundleMode;
  else if (group === "obs") obsCfg.mode = val as ObserveMode;
  else if (group === "e2e") e2eCfg.mode = val as E2eMode;
  else if (group === "ver") verCfg.mode = val as VerifyMode;
  runCh13Simulation(ch13Tab, world, zh);
}

export function handleCh13Input(field: HTMLInputElement, world: World, zh: boolean) {
  if (field.id === "ch13-i-side") intCfg.sideBySideMigration = field.checked;
  if (field.id === "ch13-i-wave") intCfg.schemaEvolutionWave = field.checked;
  if (field.id === "ch13-u-loc") unbCfg.localStreamTableJoin = field.checked;
  if (field.id === "ch13-u-fx") unbCfg.fxServiceBrownout = field.checked;
  if (field.id === "ch13-o-off") obsCfg.offlineOffsetSync = field.checked;
  if (field.id === "ch13-o-stm") obsCfg.mobileDisconnectStorm = field.checked;
  if (field.id === "ch13-e-cmp") e2eCfg.compensatingPolicy = field.checked;
  if (field.id === "ch13-e-flt") e2eCfg.clientRetryAndPartition = field.checked;
  if (field.id === "ch13-v-aud") verCfg.e2eAuditAndRestoreTest = field.checked;
  if (field.id === "ch13-v-rot") verCfg.silentBitRotOrBug = field.checked;
  runCh13Simulation(ch13Tab, world, zh);
}

export function deployCurrentCh13(world: World) {
  if (ch13Tab === "synthesis") return false;
  const payload =
    ch13Tab === "integration_unify"
      ? ({ mission: "integration_unify", config: intCfg } as const)
      : ch13Tab === "unbundling_dataflow"
        ? ({ mission: "unbundling_dataflow", config: unbCfg } as const)
        : ch13Tab === "observing_state"
          ? ({ mission: "observing_state", config: obsCfg } as const)
          : ch13Tab === "e2e_constraints"
            ? ({ mission: "e2e_constraints", config: e2eCfg } as const)
            : ({ mission: "trust_verify", config: verCfg } as const);
  if (!deployCh13(world, payload)) return false;
  auditRep = runPhilosophyAudit(world.ch13Deployments);
  const idx = ch13Missions.indexOf(ch13Tab);
  ch13Tab = idx >= 0 && idx < ch13Missions.length - 1 ? ch13Missions[idx + 1] : "synthesis";
  return true;
}

export function certifyCurrentCh13(world: World) {
  auditRep = runPhilosophyAudit(world.ch13Deployments);
  return completeCh13Synthesis(world);
}

export function dataflowHarborPins(world: World, zh: boolean) {
  const list: Ch13Role[] = ["kappa", "unbundle", "observe", "e2e", "audit"];
  const dep = world.ch13Deployments;
  const statusOf = (r: Ch13Role) => {
    if (r === "kappa") return dep.integration_unify ? "Kappa 1-CB" : "XA / Lambda";
    if (r === "unbundle") return dep.unbundling_dataflow ? "Local join" : "965ms RPC";
    if (r === "observe") return dep.observing_state ? "Push + Log" : "50s poll";
    if (r === "e2e") return dep.e2e_constraints ? "E2E req_id" : "Dup $22";
    return dep.trust_verify ? "Merkle OK" : "Blind DB";
  };
  return list
    .map((r) => {
      const info = ch13Data.harbor.roles[r];
      return btn(
        "ch13role-" + r,
        `<b>${esc(info[zh ? 1 : 0])}</b><span>${esc(statusOf(r))}</span>`,
        `pin role ch13role-${r}` + (ch13Role === r ? " selected" : ""),
      );
    })
    .join("");
}

export function ch13RoleInfoHtml(zh: boolean) {
  const info = ch13Data.harbor.roles[ch13Role];
  return `<div class="primer" id="ch13role"><b>${esc(info[zh ? 1 : 0])}</b><p>${esc(info[zh ? 3 : 2])}</p></div>`;
}

export function renderCh13WorkbenchHtml(ctx: Ch2RenderCtx) {
  const { world, zh, entries, readButton, renderCheckpointGroup, choiceCards, focusWrap, nextStepBanner } = ctx;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const c1 = ch1Data.common;
  const c13 = ch13Data.common;
  const firstMissing = ch13Missions.find((id) => world.ch13Deployments[id] === null);

  const tabsHtml = ([...ch13Missions, "synthesis"] as Ch13Tab[])
    .map((id) => {
      const isDone = id === "synthesis" ? world.ch13SynthesisPassed : world.ch13Deployments[id] !== null;
      const lbl = p(ch13Data.tabs[id]) + (isDone ? " ✓" : "");
      const focusTab = ch13Tab === "synthesis" && id === firstMissing;
      return btn(
        "ch13tab-" + id,
        (focusTab ? "👉 " : "") + esc(lbl),
        (ch13Tab === id ? "active " : "") + (isDone ? "done " : "") + (focusTab ? "next-focus" : ""),
      );
    })
    .join("");

  const anchor = ch13AnchorForTab(ch13Tab);
  const docked13 = isDockedAt(world, 13);

  if (ch13Tab === "synthesis") {
    auditRep = runPhilosophyAudit(world.ch13Deployments);
    const s = ch13Data.missions.synthesis;
    const allDeployed = ch13DeployedCount(world) === 5;
    const passed = auditRep.passed;
    const statusText = !allDeployed ? p(s.needAll) : passed ? p(s.passedMsg) : p(s.failedMsg);
    const synthMsg = world.ch13SynthesisPassed
      ? p(c13.guideSynthDone)
      : !allDeployed || !passed
        ? p(c13.guideSynthNeed)
        : docked13
          ? p(c13.guideSynthReady)
          : p(c13.guideReturn);
    const banner = nextStepBanner(allDeployed && passed ? 3 : 2, allDeployed, passed, world.ch13SynthesisPassed, synthMsg);
    const actionBlock = world.ch13SynthesisPassed
      ? `<p class="feedback">${esc(p(s.certified))}</p>` +
        focusWrap(btn("sail-14", esc(p(ch13Data.harbor.sailTo14)), "primary"), true, p(c1.nextStepTag))
      : passed && !docked13
        ? focusWrap(btn("sail-13", esc(p(c13.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
        : focusWrap(btn("ch13certify", esc(p(s.complete)), "primary", !(passed && docked13)), passed && docked13, p(c1.pointerCertify));
    return `<section class="instrument">
      ${btn("ch13source", esc(p(s.source)) + " ↗", "reference")}
      <h1>${esc(p(s.title))}</h1>
      ${readButton(13, ch13Summary)}
      <div class="wb-tabs">${tabsHtml}</div>
      ${banner}
      <p>${esc(p(s.brief))}</p>
      ${philosophyAuditGrid(auditRep, zh)}
      <div id="controls">${btn("ch13sim", esc(p(s.run)), "")}</div>
    </section><aside>
      <b>${esc(p(c13.workbenchTitle))}</b>
      <p class="callout ${passed ? "is-ok" : "is-wrong"}">${esc(statusText)}</p>
      ${actionBlock}
    </aside>`;
  }

  const m = ch13Tab;
  const cpsOk = ch13MissionCheckpointsComplete(world, m);
  const remainingCps = ch13MissionCheckpoints[m].filter((id) => !world.ch1Checkpoints.includes(id)).length;
  const topicChips = ch13MissionTopics[m]
    .map((tid) => {
      const row = entries.find((e) => e[0] === 13 && e[2] === tid);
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

  if (m === "integration_unify") {
    const txt = ch13Data.missions.integration_unify;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesIntegrationUnify(intCfg, intRep);
    const needTune = cpsOk && !simPassed;
    const fWave = needTune && !intCfg.schemaEvolutionWave;
    const fMode = needTune && !fWave && intCfg.mode !== "kappa_derived_views";
    const fSide = needTune && !fWave && !fMode && !intCfg.sideBySideMigration;
    diagramHtml = integrationUnifyDiagram(intCfg, intRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${intRep.logicCodebases === 1 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.code))}</small><b>${intRep.logicCodebases}</b></div>
      <div class="metric-card ${intRep.causalDrift === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.drift))}</small><b>${intRep.causalDrift}</b></div>
      <div class="metric-card ${intRep.reversibleZeroDowntime ? "ok" : "bad"}"><small>${esc(p(txt.metrics.rev))}</small><b>${esc(p(intRep.reversibleZeroDowntime ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch13pick-uni",
        unifyModes,
        intCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch13-i-side" type="checkbox" ${intCfg.sideBySideMigration ? "checked" : ""}> ${esc(p(txt.controls.side))}</label>`,
        fSide,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch13-i-wave" type="checkbox" ${intCfg.schemaEvolutionWave ? "checked" : ""}> ${esc(p(txt.controls.wave))}</label>`,
        fWave,
        p(c1.pointerTune),
      );
    adviceText = !intCfg.schemaEvolutionWave
      ? p(txt.advice.enableWave)
      : intCfg.mode === "xa_2pc_everywhere"
        ? p(txt.advice.xaBad)
        : intCfg.mode === "dual_lambda_pipelines"
          ? p(txt.advice.lambdaTwo)
          : !intCfg.sideBySideMigration
            ? p(txt.advice.needSide)
            : p(c13.passMission);
  } else if (m === "unbundling_dataflow") {
    const txt = ch13Data.missions.unbundling_dataflow;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesUnbundlingDataflow(unbCfg, unbRep);
    const needTune = cpsOk && !simPassed;
    const fFx = needTune && !unbCfg.fxServiceBrownout;
    const fMode = needTune && !fFx && unbCfg.mode !== "unbundled_dataflow_join";
    const fLoc = needTune && !fFx && !fMode && !unbCfg.localStreamTableJoin;
    diagramHtml = unbundlingDataflowDiagram(unbCfg, unbRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${unbRep.checkoutP99Ms < 30 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.p99))}</small><b>${unbRep.checkoutP99Ms} ms</b></div>
      <div class="metric-card ${unbRep.faultContained ? "ok" : "bad"}"><small>${esc(p(txt.metrics.iso))}</small><b>${esc(p(unbRep.faultContained ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${unbRep.writeSyncDecoupled ? "ok" : "bad"}"><small>${esc(p(txt.metrics.dec))}</small><b>${esc(p(unbRep.writeSyncDecoupled ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch13pick-unb",
        unbundleModes,
        unbCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch13-u-loc" type="checkbox" ${unbCfg.localStreamTableJoin ? "checked" : ""}> ${esc(p(txt.controls.localJoin))}</label>`,
        fLoc,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch13-u-fx" type="checkbox" ${unbCfg.fxServiceBrownout ? "checked" : ""}> ${esc(p(txt.controls.brownout))}</label>`,
        fFx,
        p(c1.pointerTune),
      );
    adviceText = !unbCfg.fxServiceBrownout
      ? p(txt.advice.enableBrownout)
      : unbCfg.mode === "synchronous_rpc_mesh"
        ? p(txt.advice.rpcSlow)
        : unbCfg.mode === "read_only_federation"
          ? p(txt.advice.fedReadsOnly)
          : !unbCfg.localStreamTableJoin
            ? p(txt.advice.needLocalJoin)
            : p(c13.passMission);
  } else if (m === "observing_state") {
    const txt = ch13Data.missions.observing_state;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesObservingState(obsCfg, obsRep);
    const needTune = cpsOk && !simPassed;
    const fStm = needTune && !obsCfg.mobileDisconnectStorm;
    const fMode = needTune && !fStm && obsCfg.mode !== "e2e_push_and_read_events";
    const fOff = needTune && !fStm && !fMode && !obsCfg.offlineOffsetSync;
    diagramHtml = observingStateDiagram(obsCfg, obsRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${obsRep.staleUiSeconds <= 2 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.stale))}</small><b>${obsRep.staleUiSeconds} s</b></div>
      <div class="metric-card ${obsRep.offlineResumeOk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.off))}</small><b>${esc(p(obsRep.offlineResumeOk ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${obsRep.readProvenanceLogged ? "ok" : "bad"}"><small>${esc(p(txt.metrics.prov))}</small><b>${esc(p(obsRep.readProvenanceLogged ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch13pick-obs",
        observeModes,
        obsCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch13-o-off" type="checkbox" ${obsCfg.offlineOffsetSync ? "checked" : ""}> ${esc(p(txt.controls.offset))}</label>`,
        fOff,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch13-o-stm" type="checkbox" ${obsCfg.mobileDisconnectStorm ? "checked" : ""}> ${esc(p(txt.controls.storm))}</label>`,
        fStm,
        p(c1.pointerTune),
      );
    adviceText = !obsCfg.mobileDisconnectStorm
      ? p(txt.advice.enableStorm)
      : obsCfg.mode === "stateless_poll_only"
        ? p(txt.advice.pollStale)
        : obsCfg.mode === "push_without_read_log"
          ? p(txt.advice.needReadLog)
          : !obsCfg.offlineOffsetSync
            ? p(txt.advice.needOffset)
            : p(c13.passMission);
  } else if (m === "e2e_constraints") {
    const txt = ch13Data.missions.e2e_constraints;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesE2eConstraints(e2eCfg, e2eRep);
    const needTune = cpsOk && !simPassed;
    const fFlt = needTune && !e2eCfg.clientRetryAndPartition;
    const fMode = needTune && !fFlt && e2eCfg.mode !== "e2e_req_id_dataflow";
    const fCmp = needTune && !fFlt && !fMode && !e2eCfg.compensatingPolicy;
    diagramHtml = e2eConstraintsDiagram(e2eCfg, e2eRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${e2eRep.doubleTransfers === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.dup))}</small><b>${e2eRep.doubleTransfers}</b></div>
      <div class="metric-card ${e2eRep.integrityPreserved ? "ok" : "bad"}"><small>${esc(p(txt.metrics.integ))}</small><b>${esc(p(e2eRep.integrityPreserved ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${e2eRep.multiRegionAvailable ? "ok" : "bad"}"><small>${esc(p(txt.metrics.avail))}</small><b>${esc(p(e2eRep.multiRegionAvailable ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch13pick-e2e",
        e2eModes,
        e2eCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch13-e-cmp" type="checkbox" ${e2eCfg.compensatingPolicy ? "checked" : ""}> ${esc(p(txt.controls.comp))}</label>`,
        fCmp,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch13-e-flt" type="checkbox" ${e2eCfg.clientRetryAndPartition ? "checked" : ""}> ${esc(p(txt.controls.fault))}</label>`,
        fFlt,
        p(c1.pointerTune),
      );
    adviceText = !e2eCfg.clientRetryAndPartition
      ? p(txt.advice.enableFault)
      : e2eCfg.mode === "tcp_2pc_no_req_id"
        ? p(txt.advice.noReqId)
        : e2eCfg.mode === "blocking_multishard_2pc"
          ? p(txt.advice.twoPcBlocks)
          : !e2eCfg.compensatingPolicy
            ? p(txt.advice.needComp)
            : p(c13.passMission);
  } else {
    const txt = ch13Data.missions.trust_verify;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesTrustVerify(verCfg, verRep);
    const needTune = cpsOk && !simPassed;
    const fRot = needTune && !verCfg.silentBitRotOrBug;
    const fMode = needTune && !fRot && verCfg.mode !== "self_auditing_merkle_log";
    const fAud = needTune && !fRot && !fMode && !verCfg.e2eAuditAndRestoreTest;
    diagramHtml = trustVerifyDiagram(verCfg, verRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${verRep.undetectedCorruptions === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.miss))}</small><b>${verRep.undetectedCorruptions}</b></div>
      <div class="metric-card ${verRep.deterministicAuditOk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.aud))}</small><b>${esc(p(verRep.deterministicAuditOk ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${verRep.merkleTamperEvident ? "ok" : "bad"}"><small>${esc(p(txt.metrics.merk))}</small><b>${esc(p(verRep.merkleTamperEvident ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch13pick-ver",
        verifyModes,
        verCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch13-v-aud" type="checkbox" ${verCfg.e2eAuditAndRestoreTest ? "checked" : ""}> ${esc(p(txt.controls.e2eAud))}</label>`,
        fAud,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch13-v-rot" type="checkbox" ${verCfg.silentBitRotOrBug ? "checked" : ""}> ${esc(p(txt.controls.rot))}</label>`,
        fRot,
        p(c1.pointerTune),
      );
    adviceText = !verCfg.silentBitRotOrBug
      ? p(txt.advice.enableRot)
      : verCfg.mode === "blind_trust_mutable_db"
        ? p(txt.advice.blindBad)
        : verCfg.mode === "manual_spot_checks"
          ? p(txt.advice.manualMiss)
          : !verCfg.e2eAuditAndRestoreTest
            ? p(txt.advice.needE2eAud)
            : p(c13.passMission);
  }

  const canDeploy = simPassed && cpsOk && docked13;
  const isDeployed = world.ch13Deployments[m] !== null;
  const activeStep: 1 | 2 | 3 = !cpsOk ? 1 : !simPassed ? 2 : 3;
  const guideMsg = !cpsOk
    ? p(c1.guideAnswer).replace("{n}", String(remainingCps))
    : !simPassed
      ? p(c1.guideTune)
      : docked13
        ? p(c13.guideDeploy)
        : p(c13.guideReturn);
  const banner = nextStepBanner(activeStep, cpsOk, simPassed, isDeployed, guideMsg);
  const finalAdvice = !cpsOk
    ? p(c1.completeCheckpoints)
    : simPassed && !docked13
      ? p(c13.previewMission)
      : adviceText;
  const histRows = ch13History[m];
  const compareHtml = histRows.length
    ? `<table><thead><tr><th>${esc(p(c1.configCol))}</th><th>${esc(p(c1.statusPass))}</th></tr></thead><tbody>${histRows
        .map(
          (h) =>
            `<tr><td>${esc(h.label)}</td><td class="${h.pass ? "feedback" : "warn"}">${esc(h.summary)}</td></tr>`,
        )
        .join("")}</tbody></table>`
    : esc(p(c1.compareEmpty));
  const submitHtml =
    simPassed && cpsOk && !docked13
      ? focusWrap(btn("sail-13", esc(p(c13.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
      : focusWrap(
          btn("ch13deploy", esc(p(c13.deployMission)), "primary", !canDeploy),
          canDeploy,
          p(c1.pointerDeploy),
        );

  return `<section class="instrument">
    ${btn("ch13source", esc(sourceText) + " ↗", "reference")}
    <h1>${esc(titleText)}</h1>
    ${readButton(13, anchor)}
    <div class="wb-tabs">${tabsHtml}</div>
    ${banner}
    <p>${esc(briefText)}</p>
    <div class="topic-chips"><small class="fine">${esc(p(c1.mappedTopics))}:</small> ${topicChips}</div>
    ${renderCheckpointGroup(
      ch13MissionCheckpoints[m],
      p(c1.checkpointTitle),
      p(cpsOk ? c1.checkpointDone : c1.checkpointTodo),
      !cpsOk,
    )}
    <div class="diagram">${diagramHtml}</div>
    ${metricsHtml}
    <div id="controls">${btn("ch13sim", esc(p(c1.rerunSim)), "")}</div>
    <details open><summary>${esc(targetsText)}</summary><div id="compare">${compareHtml}</div></details>
    <details><summary>${esc(p(c1.modelTitle))}</summary><p class="fine">${esc(assumptionsText)}</p></details>
  </section><aside>
    ${controlsHtml}
    <hr>
    <b>${esc(p(c13.workbenchTitle))}</b>
    <p id="help" class="callout ${simPassed && cpsOk ? "is-ok" : "is-wrong"}"><strong>${
      simPassed && cpsOk ? "✓ " + esc(p(c1.statusPass)) : "✗ " + esc(p(c1.statusFail))
    }</strong> · ${esc(finalAdvice)}</p>
    <div id="submit">${submitHtml}</div>
  </aside>`;
}
