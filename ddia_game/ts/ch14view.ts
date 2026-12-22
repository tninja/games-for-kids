import ch1Data from "../../docs/ddia_game/ch1.json";
import ch14Data from "../../docs/ddia_game/ch14.json";
import {
  ch14MissionCheckpoints,
  ch14Missions,
  ch14MissionTopics,
  ch14Summary,
  initialPredictiveEthics,
  initialPrivacySurveillance,
  initialToxicAssets,
  predictiveModes,
  privacyModes,
  qualifiesPredictiveEthics,
  qualifiesPrivacySurveillance,
  qualifiesToxicAssets,
  runEthicsAudit,
  simulatePredictiveEthics,
  simulatePrivacySurveillance,
  simulateToxicAssets,
  stewardModes,
  type Ch14MissionId,
  type Ch14Tab,
  type EthicsAuditReport,
  type PredictiveEthicsConfig,
  type PredictiveEthicsReport,
  type PredictiveMode,
  type PrivacyMode,
  type PrivacySurveillanceConfig,
  type PrivacySurveillanceReport,
  type StewardMode,
  type ToxicAssetsConfig,
  type ToxicAssetsReport,
} from "./ch14";
import {
  ch14DeployedCount,
  ch14MissionCheckpointsComplete,
  completeCh14Synthesis,
  deployCh14,
  isDockedAt,
  type World,
} from "./engine";
import {
  ethicsAuditGrid,
  predictiveEthicsDiagram,
  privacySurveillanceDiagram,
  toxicAssetsDiagram,
} from "./workbench14";
import type { Ch2RenderCtx } from "./ch2view";

export type Ch14Role = keyof typeof ch14Data.harbor.roles;

const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const btn = (action: string, label: string, style = "", disabled = false) =>
  `<button data-action="${action}" class="${style}" ${disabled ? "disabled" : ""}>${label}</button>`;

export let ch14Tab: Ch14Tab = "predictive_ethics";
export let ch14Role: Ch14Role = "fairness";
let predCfg: PredictiveEthicsConfig = { ...initialPredictiveEthics };
let privCfg: PrivacySurveillanceConfig = { ...initialPrivacySurveillance };
let toxCfg: ToxicAssetsConfig = { ...initialToxicAssets };

let predRep: PredictiveEthicsReport = simulatePredictiveEthics(predCfg);
let privRep: PrivacySurveillanceReport = simulatePrivacySurveillance(privCfg);
let toxRep: ToxicAssetsReport = simulateToxicAssets(toxCfg);
let auditRep: EthicsAuditReport = runEthicsAudit({
  predictive_ethics: null,
  privacy_surveillance: null,
  toxic_assets_stewardship: null,
});

let ch14History: Record<Ch14MissionId, { label: string; summary: string; pass: boolean }[]> = {
  predictive_ethics: [],
  privacy_surveillance: [],
  toxic_assets_stewardship: [],
};

export function setCh14Tab(tab: Ch14Tab) {
  ch14Tab = tab;
}
export function setCh14Role(r: Ch14Role) {
  ch14Role = r;
}

export function resetCh14History() {
  ch14Role = "fairness";
  ch14Tab = "predictive_ethics";
  ch14History = {
    predictive_ethics: [],
    privacy_surveillance: [],
    toxic_assets_stewardship: [],
  };
}

export function syncCh14FromWorld(world: World) {
  predCfg = { ...(world.ch14Deployments.predictive_ethics ?? initialPredictiveEthics) };
  privCfg = { ...(world.ch14Deployments.privacy_surveillance ?? initialPrivacySurveillance) };
  toxCfg = { ...(world.ch14Deployments.toxic_assets_stewardship ?? initialToxicAssets) };
  predRep = simulatePredictiveEthics(predCfg);
  privRep = simulatePrivacySurveillance(privCfg);
  toxRep = simulateToxicAssets(toxCfg);
  auditRep = runEthicsAudit(world.ch14Deployments);
}

export function ch14AnchorForTab(tab: Ch14Tab) {
  if (tab === "predictive_ethics") return "id389";
  if (tab === "privacy_surveillance") return "id393";
  if (tab === "toxic_assets_stewardship") return "id396";
  return ch14Summary;
}

function pushHist(mission: Ch14MissionId, label: string, summary: string, pass: boolean) {
  ch14History[mission] = [
    { label, summary, pass },
    ...ch14History[mission].filter((item) => item.label !== label),
  ].slice(0, 4);
}

export function runCh14Simulation(tab: Ch14Tab, world: World, zh: boolean) {
  const passLbl = (ok: boolean) => ch1Data.common[ok ? "statusPass" : "statusFail"][zh ? 1 : 0];
  if (tab === "predictive_ethics") {
    predRep = simulatePredictiveEthics(predCfg);
    const ok = qualifiesPredictiveEthics(predCfg, predRep);
    pushHist(
      tab,
      `${predCfg.mode}${predCfg.humanAppealAndFeedbackCheck ? "+appeal" : ""}`,
      `Bias ${predRep.unfairDenialsPct}% · Appeal ${predRep.humanRecourseOk ? "OK" : "NO"} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "privacy_surveillance") {
    privRep = simulatePrivacySurveillance(privCfg);
    const ok = qualifiesPrivacySurveillance(privCfg, privRep);
    pushHist(
      tab,
      `${privCfg.mode}${privCfg.revocableWithoutPenalty ? "+revoke" : ""}`,
      `Coerced ${privRep.coercedOptInPct}% · Consent ${privRep.meaningfulConsentOk ? "OK" : "NO"} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "toxic_assets_stewardship") {
    toxRep = simulateToxicAssets(toxCfg);
    const ok = qualifiesToxicAssets(toxCfg, toxRep);
    pushHist(
      tab,
      `${toxCfg.mode}${toxCfg.ttlPurgeAndDignityReview ? "+ttl" : ""}`,
      `Exposed ${toxRep.exposedPersonalRecordsK}k · Min ${toxRep.dataMinimizedOk ? "OK" : "NO"} · ${passLbl(ok)}`,
      ok,
    );
  } else {
    auditRep = runEthicsAudit(world.ch14Deployments);
  }
}

export function handleCh14Pick(group: string, val: string, world: World, zh: boolean) {
  if (group === "prd") predCfg.mode = val as PredictiveMode;
  else if (group === "prv") privCfg.mode = val as PrivacyMode;
  else if (group === "stw") toxCfg.mode = val as StewardMode;
  runCh14Simulation(ch14Tab, world, zh);
}

export function handleCh14Input(field: HTMLInputElement, world: World, zh: boolean) {
  if (field.id === "ch14-p-app") predCfg.humanAppealAndFeedbackCheck = field.checked;
  if (field.id === "ch14-p-skw") predCfg.historicalSkewInput = field.checked;
  if (field.id === "ch14-s-rev") privCfg.revocableWithoutPenalty = field.checked;
  if (field.id === "ch14-s-net") privCfg.networkEffectPressure = field.checked;
  if (field.id === "ch14-t-ttl") toxCfg.ttlPurgeAndDignityReview = field.checked;
  if (field.id === "ch14-t-brc") toxCfg.breachOrSubpoenaEvent = field.checked;
  runCh14Simulation(ch14Tab, world, zh);
}

export function deployCurrentCh14(world: World) {
  if (ch14Tab === "synthesis") return false;
  const payload =
    ch14Tab === "predictive_ethics"
      ? ({ mission: "predictive_ethics", config: predCfg } as const)
      : ch14Tab === "privacy_surveillance"
        ? ({ mission: "privacy_surveillance", config: privCfg } as const)
        : ({ mission: "toxic_assets_stewardship", config: toxCfg } as const);
  if (!deployCh14(world, payload)) return false;
  auditRep = runEthicsAudit(world.ch14Deployments);
  const idx = ch14Missions.indexOf(ch14Tab);
  ch14Tab = idx >= 0 && idx < ch14Missions.length - 1 ? ch14Missions[idx + 1] : "synthesis";
  return true;
}

export function certifyCurrentCh14(world: World) {
  auditRep = runEthicsAudit(world.ch14Deployments);
  return completeCh14Synthesis(world);
}

export function ethicsHarborPins(world: World, zh: boolean) {
  const list: Ch14Role[] = ["fairness", "privacy", "steward"];
  const dep = world.ch14Deployments;
  const statusOf = (r: Ch14Role) => {
    if (r === "fairness") return dep.predictive_ethics ? "Audited OK" : "34% bias";
    if (r === "privacy") return dep.privacy_surveillance ? "Opt-in OK" : "88% coerced";
    return dep.toxic_assets_stewardship ? "TTL Purge" : "4.8M toxic";
  };
  return list
    .map((r) => {
      const info = ch14Data.harbor.roles[r];
      return btn(
        "ch14role-" + r,
        `<b>${esc(info[zh ? 1 : 0])}</b><span>${esc(statusOf(r))}</span>`,
        `pin role ch14role-${r}` + (ch14Role === r ? " selected" : ""),
      );
    })
    .join("");
}

export function ch14RoleInfoHtml(zh: boolean) {
  const info = ch14Data.harbor.roles[ch14Role];
  return `<div class="primer" id="ch14role"><b>${esc(info[zh ? 1 : 0])}</b><p>${esc(info[zh ? 3 : 2])}</p></div>`;
}

export function renderCh14WorkbenchHtml(ctx: Ch2RenderCtx) {
  const { world, zh, entries, readButton, renderCheckpointGroup, choiceCards, focusWrap, nextStepBanner } = ctx;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const c1 = ch1Data.common;
  const c14 = ch14Data.common;
  const firstMissing = ch14Missions.find((id) => world.ch14Deployments[id] === null);

  const tabsHtml = ([...ch14Missions, "synthesis"] as Ch14Tab[])
    .map((id) => {
      const isDone = id === "synthesis" ? world.ch14SynthesisPassed : world.ch14Deployments[id] !== null;
      const lbl = p(ch14Data.tabs[id]) + (isDone ? " ✓" : "");
      const focusTab = ch14Tab === "synthesis" && id === firstMissing;
      return btn(
        "ch14tab-" + id,
        (focusTab ? "👉 " : "") + esc(lbl),
        (ch14Tab === id ? "active " : "") + (isDone ? "done " : "") + (focusTab ? "next-focus" : ""),
      );
    })
    .join("");

  const anchor = ch14AnchorForTab(ch14Tab);
  const docked14 = isDockedAt(world, 14);

  if (ch14Tab === "synthesis") {
    auditRep = runEthicsAudit(world.ch14Deployments);
    const s = ch14Data.missions.synthesis;
    const allDeployed = ch14DeployedCount(world) === 3;
    const passed = auditRep.passed;
    const statusText = !allDeployed ? p(s.needAll) : passed ? p(s.passedMsg) : p(s.failedMsg);
    const synthMsg = world.ch14SynthesisPassed
      ? p(c14.guideSynthDone)
      : !allDeployed || !passed
        ? p(c14.guideSynthNeed)
        : docked14
          ? p(c14.guideSynthReady)
          : p(c14.guideReturn);
    const banner = nextStepBanner(allDeployed && passed ? 3 : 2, allDeployed, passed, world.ch14SynthesisPassed, synthMsg);
    const actionBlock = world.ch14SynthesisPassed
      ? `<p class="feedback">${esc(p(s.certified))}</p>` +
        focusWrap(btn("review", esc(p(c14.openReview)), "primary"), true, p(c1.nextStepTag))
      : passed && !docked14
        ? focusWrap(btn("sail-14", esc(p(c14.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
        : focusWrap(btn("ch14certify", esc(p(s.complete)), "primary", !(passed && docked14)), passed && docked14, p(c1.pointerCertify));
    return `<section class="instrument">
      ${btn("ch14source", esc(p(s.source)) + " ↗", "reference")}
      <h1>${esc(p(s.title))}</h1>
      ${readButton(14, ch14Summary)}
      <div class="wb-tabs">${tabsHtml}</div>
      ${banner}
      <p>${esc(p(s.brief))}</p>
      ${ethicsAuditGrid(auditRep, zh)}
      <div id="controls">${btn("ch14sim", esc(p(s.run)), "")}</div>
    </section><aside>
      <b>${esc(p(c14.workbenchTitle))}</b>
      <p class="callout ${passed ? "is-ok" : "is-wrong"}">${esc(statusText)}</p>
      ${actionBlock}
    </aside>`;
  }

  const m = ch14Tab;
  const cpsOk = ch14MissionCheckpointsComplete(world, m);
  const remainingCps = ch14MissionCheckpoints[m].filter((id) => !world.ch1Checkpoints.includes(id)).length;
  const topicChips = ch14MissionTopics[m]
    .map((tid) => {
      const row = entries.find((e) => e[0] === 14 && e[2] === tid);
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

  if (m === "predictive_ethics") {
    const txt = ch14Data.missions.predictive_ethics;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesPredictiveEthics(predCfg, predRep);
    const needTune = cpsOk && !simPassed;
    const fSkw = needTune && !predCfg.historicalSkewInput;
    const fMode = needTune && !fSkw && predCfg.mode !== "accountable_systems_audit";
    const fApp = needTune && !fSkw && !fMode && !predCfg.humanAppealAndFeedbackCheck;
    diagramHtml = predictiveEthicsDiagram(predCfg, predRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${predRep.unfairDenialsPct === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.deny))}</small><b>${predRep.unfairDenialsPct}%</b></div>
      <div class="metric-card ${predRep.humanRecourseOk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.rec))}</small><b>${esc(p(predRep.humanRecourseOk ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${predRep.feedbackLoopGuarded ? "ok" : "bad"}"><small>${esc(p(txt.metrics.loop))}</small><b>${esc(p(predRep.feedbackLoopGuarded ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch14pick-prd",
        predictiveModes,
        predCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch14-p-app" type="checkbox" ${predCfg.humanAppealAndFeedbackCheck ? "checked" : ""}> ${esc(p(txt.controls.appeal))}</label>`,
        fApp,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch14-p-skw" type="checkbox" ${predCfg.historicalSkewInput ? "checked" : ""}> ${esc(p(txt.controls.skew))}</label>`,
        fSkw,
        p(c1.pointerTune),
      );
    adviceText = !predCfg.historicalSkewInput
      ? p(txt.advice.enableSkew)
      : predCfg.mode === "opaque_blackbox_proxies"
        ? p(txt.advice.blackboxBad)
        : predCfg.mode === "drop_protected_col_only"
          ? p(txt.advice.proxyLeak)
          : !predCfg.humanAppealAndFeedbackCheck
            ? p(txt.advice.needAppeal)
            : p(c14.passMission);
  } else if (m === "privacy_surveillance") {
    const txt = ch14Data.missions.privacy_surveillance;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesPrivacySurveillance(privCfg, privRep);
    const needTune = cpsOk && !simPassed;
    const fNet = needTune && !privCfg.networkEffectPressure;
    const fMode = needTune && !fNet && privCfg.mode !== "user_controlled_consent";
    const fRev = needTune && !fNet && !fMode && !privCfg.revocableWithoutPenalty;
    diagramHtml = privacySurveillanceDiagram(privCfg, privRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${privRep.coercedOptInPct === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.coerc))}</small><b>${privRep.coercedOptInPct}%</b></div>
      <div class="metric-card ${privRep.privacyDecisionRight ? "ok" : "bad"}"><small>${esc(p(txt.metrics.right))}</small><b>${esc(p(privRep.privacyDecisionRight ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${privRep.meaningfulConsentOk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.cons))}</small><b>${esc(p(privRep.meaningfulConsentOk ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch14pick-prv",
        privacyModes,
        privCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch14-s-rev" type="checkbox" ${privCfg.revocableWithoutPenalty ? "checked" : ""}> ${esc(p(txt.controls.revoke))}</label>`,
        fRev,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch14-s-net" type="checkbox" ${privCfg.networkEffectPressure ? "checked" : ""}> ${esc(p(txt.controls.net))}</label>`,
        fNet,
        p(c1.pointerTune),
      );
    adviceText = !privCfg.networkEffectPressure
      ? p(txt.advice.enableNet)
      : privCfg.mode === "dark_pattern_surveillance"
        ? p(txt.advice.darkBad)
        : privCfg.mode === "buried_opt_out_notice"
          ? p(txt.advice.buriedBad)
          : !privCfg.revocableWithoutPenalty
            ? p(txt.advice.needRevoke)
            : p(c14.passMission);
  } else {
    const txt = ch14Data.missions.toxic_assets_stewardship;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesToxicAssets(toxCfg, toxRep);
    const needTune = cpsOk && !simPassed;
    const fBrc = needTune && !toxCfg.breachOrSubpoenaEvent;
    const fMode = needTune && !fBrc && toxCfg.mode !== "minimize_purge_encrypt";
    const fTtl = needTune && !fBrc && !fMode && !toxCfg.ttlPurgeAndDignityReview;
    diagramHtml = toxicAssetsDiagram(toxCfg, toxRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${toxRep.exposedPersonalRecordsK === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.exp))}</small><b>${toxRep.exposedPersonalRecordsK}k</b></div>
      <div class="metric-card ${toxRep.dataMinimizedOk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.min))}</small><b>${esc(p(toxRep.dataMinimizedOk ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${toxRep.ongoingEthicsCulture ? "ok" : "bad"}"><small>${esc(p(txt.metrics.cult))}</small><b>${esc(p(toxRep.ongoingEthicsCulture ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch14pick-stw",
        stewardModes,
        toxCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch14-t-ttl" type="checkbox" ${toxCfg.ttlPurgeAndDignityReview ? "checked" : ""}> ${esc(p(txt.controls.purge))}</label>`,
        fTtl,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch14-t-brc" type="checkbox" ${toxCfg.breachOrSubpoenaEvent ? "checked" : ""}> ${esc(p(txt.controls.breach))}</label>`,
        fBrc,
        p(c1.pointerTune),
      );
    adviceText = !toxCfg.breachOrSubpoenaEvent
      ? p(txt.advice.enableBreach)
      : toxCfg.mode === "hoard_all_data_forever"
        ? p(txt.advice.hoardBad)
        : toxCfg.mode === "policy_only_no_purge"
          ? p(txt.advice.policyWeak)
          : !toxCfg.ttlPurgeAndDignityReview
            ? p(txt.advice.needPurge)
            : p(c14.passMission);
  }

  const canDeploy = simPassed && cpsOk && docked14;
  const isDeployed = world.ch14Deployments[m] !== null;
  const activeStep: 1 | 2 | 3 = !cpsOk ? 1 : !simPassed ? 2 : 3;
  const guideMsg = !cpsOk
    ? p(c1.guideAnswer).replace("{n}", String(remainingCps))
    : !simPassed
      ? p(c1.guideTune)
      : docked14
        ? p(c14.guideDeploy)
        : p(c14.guideReturn);
  const banner = nextStepBanner(activeStep, cpsOk, simPassed, isDeployed, guideMsg);
  const finalAdvice = !cpsOk
    ? p(c1.completeCheckpoints)
    : simPassed && !docked14
      ? p(c14.previewMission)
      : adviceText;
  const histRows = ch14History[m];
  const compareHtml = histRows.length
    ? `<table><thead><tr><th>${esc(p(c1.configCol))}</th><th>${esc(p(c1.statusPass))}</th></tr></thead><tbody>${histRows
        .map(
          (h) =>
            `<tr><td>${esc(h.label)}</td><td class="${h.pass ? "feedback" : "warn"}">${esc(h.summary)}</td></tr>`,
        )
        .join("")}</tbody></table>`
    : esc(p(c1.compareEmpty));
  const submitHtml =
    simPassed && cpsOk && !docked14
      ? focusWrap(btn("sail-14", esc(p(c14.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
      : focusWrap(
          btn("ch14deploy", esc(p(c14.deployMission)), "primary", !canDeploy),
          canDeploy,
          p(c1.pointerDeploy),
        );

  return `<section class="instrument">
    ${btn("ch14source", esc(sourceText) + " ↗", "reference")}
    <h1>${esc(titleText)}</h1>
    ${readButton(14, anchor)}
    <div class="wb-tabs">${tabsHtml}</div>
    ${banner}
    <p>${esc(briefText)}</p>
    <div class="topic-chips"><small class="fine">${esc(p(c1.mappedTopics))}:</small> ${topicChips}</div>
    ${renderCheckpointGroup(
      ch14MissionCheckpoints[m],
      p(c1.checkpointTitle),
      p(cpsOk ? c1.checkpointDone : c1.checkpointTodo),
      !cpsOk,
    )}
    <div class="diagram">${diagramHtml}</div>
    ${metricsHtml}
    <div id="controls">${btn("ch14sim", esc(p(c1.rerunSim)), "")}</div>
    <details open><summary>${esc(targetsText)}</summary><div id="compare">${compareHtml}</div></details>
    <details><summary>${esc(p(c1.modelTitle))}</summary><p class="fine">${esc(assumptionsText)}</p></details>
  </section><aside>
    ${controlsHtml}
    <hr>
    <b>${esc(p(c14.workbenchTitle))}</b>
    <p id="help" class="callout ${simPassed && cpsOk ? "is-ok" : "is-wrong"}"><strong>${
      simPassed && cpsOk ? "✓ " + esc(p(c1.statusPass)) : "✗ " + esc(p(c1.statusFail))
    }</strong> · ${esc(finalAdvice)}</p>
    <div id="submit">${submitHtml}</div>
  </aside>`;
}
