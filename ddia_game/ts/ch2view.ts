import ch1Data from "../../docs/ddia_game/ch1.json";
import ch2Data from "../../docs/ddia_game/ch2.json";
import {
  ch2MissionCheckpoints,
  ch2Missions,
  ch2MissionTopics,
  ch2Summary,
  fanoutCalls,
  initialMaintainability,
  initialPerformance,
  initialReliability,
  initialScalability,
  initialTimelines,
  loadMultipliers,
  maintModes,
  overloadGuards,
  qualifiesMaintainability,
  qualifiesPerformance,
  qualifiesReliability,
  qualifiesScalability,
  qualifiesTimelines,
  redundancyModes,
  runMarketDay,
  scaleModes,
  simulateMaintainability,
  simulatePerformance,
  simulateReliability,
  simulateScalability,
  simulateTimelines,
  timelineModes,
  type Ch2MissionId,
  type Ch2Tab,
  type FanoutCalls,
  type LoadMultiplier,
  type MaintainabilityConfig,
  type MaintainabilityReport,
  type MaintMode,
  type MarketDayReport,
  type OverloadGuard,
  type PerformanceConfig,
  type PerformanceReport,
  type RedundancyMode,
  type ReliabilityConfig,
  type ReliabilityReport,
  type ScalabilityConfig,
  type ScalabilityReport,
  type ScaleMode,
  type TimelineMode,
  type TimelinesConfig,
  type TimelinesReport,
} from "./ch2";
import {
  ch2DeployedCount,
  ch2MissionCheckpointsComplete,
  completeCh2Synthesis,
  deployCh2,
  isDockedAt,
  type World,
} from "./engine";
import {
  maintainabilityDiagram,
  marketDaySummaryGrid,
  performanceDiagram,
  reliabilityDiagram,
  scalabilityDiagram,
  timelinesDiagram,
} from "./workbench2";

export type Ch2Role = keyof typeof ch2Data.harbor.roles;

const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const btn = (action: string, label: string, style = "", disabled = false) =>
  `<button data-action="${action}" class="${style}" ${disabled ? "disabled" : ""}>${label}</button>`;

export let ch2Tab: Ch2Tab = "timelines";
export let ch2Role: Ch2Role = "feed";
let timelinesCfg: TimelinesConfig = { ...initialTimelines };
let performanceCfg: PerformanceConfig = { ...initialPerformance };
let reliabilityCfg: ReliabilityConfig = { ...initialReliability };
let scalabilityCfg: ScalabilityConfig = { ...initialScalability };
let maintainabilityCfg: MaintainabilityConfig = { ...initialMaintainability };

let timelinesRep: TimelinesReport = simulateTimelines(timelinesCfg);
let performanceRep: PerformanceReport = simulatePerformance(performanceCfg);
let reliabilityRep: ReliabilityReport = simulateReliability(reliabilityCfg);
let scalabilityRep: ScalabilityReport = simulateScalability(scalabilityCfg);
let maintainabilityRep: MaintainabilityReport = simulateMaintainability(maintainabilityCfg);
let marketDayRep: MarketDayReport = runMarketDay({
  timelines: null,
  performance: null,
  reliability: null,
  scalability: null,
  maintainability: null,
});

let ch2History: Record<Ch2MissionId, { label: string; summary: string; pass: boolean }[]> = {
  timelines: [],
  performance: [],
  reliability: [],
  scalability: [],
  maintainability: [],
};

export function setCh2Tab(tab: Ch2Tab) {
  ch2Tab = tab;
}
export function setCh2Role(r: Ch2Role) {
  ch2Role = r;
}

export function resetCh2History() {
  ch2Role = "feed";
  ch2Tab = "timelines";
  ch2History = {
    timelines: [],
    performance: [],
    reliability: [],
    scalability: [],
    maintainability: [],
  };
}

export function syncCh2FromWorld(world: World) {
  timelinesCfg = { ...(world.ch2Deployments.timelines ?? initialTimelines) };
  performanceCfg = { ...(world.ch2Deployments.performance ?? initialPerformance) };
  reliabilityCfg = { ...(world.ch2Deployments.reliability ?? initialReliability) };
  scalabilityCfg = { ...(world.ch2Deployments.scalability ?? initialScalability) };
  maintainabilityCfg = { ...(world.ch2Deployments.maintainability ?? initialMaintainability) };
  timelinesRep = simulateTimelines(timelinesCfg);
  performanceRep = simulatePerformance(performanceCfg);
  reliabilityRep = simulateReliability(reliabilityCfg);
  scalabilityRep = simulateScalability(scalabilityCfg);
  maintainabilityRep = simulateMaintainability(maintainabilityCfg);
  marketDayRep = runMarketDay(world.ch2Deployments);
}

export function ch2AnchorForTab(tab: Ch2Tab) {
  if (tab === "timelines") return "sec_introduction_twitter";
  if (tab === "performance") return "sec_introduction_percentiles";
  if (tab === "reliability") return "sec_introduction_reliability";
  if (tab === "scalability") return "sec_introduction_scalability";
  if (tab === "maintainability") return "sec_introduction_maintainability";
  return ch2Summary;
}

function pushHist(m: Ch2MissionId, label: string, summary: string, pass: boolean) {
  ch2History[m] = [{ label, summary, pass }, ...ch2History[m].filter((x) => x.label !== label)].slice(0, 4);
}

export function runCh2Simulation(tab: Ch2Tab, world: World, zh: boolean) {
  const c1 = ch1Data.common;
  const passLbl = (ok: boolean) => (ok ? c1.statusPass[zh ? 1 : 0] : c1.statusFail[zh ? 1 : 0]);
  if (tab === "timelines") {
    timelinesRep = simulateTimelines(timelinesCfg);
    const ok = qualifiesTimelines(timelinesCfg, timelinesRep);
    pushHist(
      tab,
      `${timelinesCfg.mode}${timelinesCfg.pushOnline ? "+push" : "+poll"}${timelinesCfg.celebSpike ? "+celeb" : ""}`,
      `P99 ${timelinesRep.readP99}ms · ${timelinesRep.writeFanoutK}k/s · ${timelinesRep.celebDelaySec}s · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "performance") {
    performanceRep = simulatePerformance(performanceCfg);
    const ok = qualifiesPerformance(performanceCfg, performanceRep);
    pushHist(
      tab,
      `${performanceCfg.guard}/${performanceCfg.backendCalls}x${performanceCfg.clientMeasure ? "+client" : ""}`,
      `Mean ${performanceRep.meanMs}ms · P99 ${performanceRep.p99Ms}ms · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "reliability") {
    reliabilityRep = simulateReliability(reliabilityCfg);
    const ok = qualifiesReliability(reliabilityCfg, reliabilityRep);
    pushHist(
      tab,
      `${reliabilityCfg.redundancy}${reliabilityCfg.chaosDrills ? "+chaos" : ""}${reliabilityCfg.gradualRollback ? "+roll" : ""}`,
      `${reliabilityRep.availabilityPct}% · SPOF ${reliabilityRep.spofCount} · ${reliabilityRep.rollbackMin}m · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "scalability") {
    scalabilityRep = simulateScalability(scalabilityCfg);
    const ok = qualifiesScalability(scalabilityCfg, scalabilityRep);
    pushHist(
      tab,
      `${scalabilityCfg.arch}/${scalabilityCfg.loadX}x${scalabilityCfg.decoupleQueues ? "+decouple" : ""}`,
      `P99 ${scalabilityRep.p99Ms}ms · ${scalabilityRep.linearEfficiencyPct}% · $${scalabilityRep.costPerUnit} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "maintainability") {
    maintainabilityRep = simulateMaintainability(maintainabilityCfg);
    const ok = qualifiesMaintainability(maintainabilityCfg, maintainabilityRep);
    pushHist(
      tab,
      `${maintainabilityCfg.style}${maintainabilityCfg.observability ? "+obs" : ""}${maintainabilityCfg.reversibleDeploy ? "+rev" : ""}`,
      `${maintainabilityRep.onboardingDays}d · ${maintainabilityRep.changeLeadHrs}h · ${maintainabilityRep.incidentDiagnoseMin}m · ${passLbl(ok)}`,
      ok,
    );
  } else {
    marketDayRep = runMarketDay(world.ch2Deployments);
  }
}

export function handleCh2Pick(group: string, val: string, world: World, zh: boolean) {
  if (group === "tmode") timelinesCfg.mode = val as TimelineMode;
  else if (group === "pguard") performanceCfg.guard = val as OverloadGuard;
  else if (group === "rred") reliabilityCfg.redundancy = val as RedundancyMode;
  else if (group === "sarch") scalabilityCfg.arch = val as ScaleMode;
  else if (group === "mstyle") maintainabilityCfg.style = val as MaintMode;
  runCh2Simulation(ch2Tab, world, zh);
}

export function handleCh2Input(field: HTMLInputElement, world: World, zh: boolean) {
  if (field.id === "ch2-t-push") timelinesCfg.pushOnline = field.checked;
  if (field.id === "ch2-t-celeb") timelinesCfg.celebSpike = field.checked;
  if (field.id === "ch2-p-calls") performanceCfg.backendCalls = Number(field.value) as FanoutCalls;
  if (field.id === "ch2-p-client") performanceCfg.clientMeasure = field.checked;
  if (field.id === "ch2-p-spike") performanceCfg.overloadSpike = field.checked;
  if (field.id === "ch2-r-chaos") reliabilityCfg.chaosDrills = field.checked;
  if (field.id === "ch2-r-roll") reliabilityCfg.gradualRollback = field.checked;
  if (field.id === "ch2-r-az") reliabilityCfg.azOutage = field.checked;
  if (field.id === "ch2-s-load") scalabilityCfg.loadX = Number(field.value) as LoadMultiplier;
  if (field.id === "ch2-s-decouple") scalabilityCfg.decoupleQueues = field.checked;
  if (field.id === "ch2-m-obs") maintainabilityCfg.observability = field.checked;
  if (field.id === "ch2-m-rev") maintainabilityCfg.reversibleDeploy = field.checked;
  runCh2Simulation(ch2Tab, world, zh);
}

export function deployCurrentCh2(world: World) {
  if (ch2Tab === "synthesis") return false;
  const payload =
    ch2Tab === "timelines"
      ? ({ mission: "timelines", config: timelinesCfg } as const)
      : ch2Tab === "performance"
        ? ({ mission: "performance", config: performanceCfg } as const)
        : ch2Tab === "reliability"
          ? ({ mission: "reliability", config: reliabilityCfg } as const)
          : ch2Tab === "scalability"
            ? ({ mission: "scalability", config: scalabilityCfg } as const)
            : ({ mission: "maintainability", config: maintainabilityCfg } as const);
  if (!deployCh2(world, payload)) return false;
  marketDayRep = runMarketDay(world.ch2Deployments);
  const idx = ch2Missions.indexOf(ch2Tab);
  ch2Tab = idx >= 0 && idx < ch2Missions.length - 1 ? ch2Missions[idx + 1] : "synthesis";
  return true;
}

export function certifyCurrentCh2(world: World) {
  marketDayRep = runMarketDay(world.ch2Deployments);
  return completeCh2Synthesis(world);
}

export function signalHarborPins(world: World, zh: boolean) {
  const list: Ch2Role[] = ["feed", "slo", "chaos", "scale", "ops"];
  const dep = world.ch2Deployments;
  const statusOf = (r: Ch2Role) => {
    if (r === "feed") return dep.timelines ? dep.timelines.mode : "SQL";
    if (r === "slo") return dep.performance ? dep.performance.guard : "P99?";
    if (r === "chaos") return dep.reliability ? "0 SPOF" : "SPOF";
    if (r === "scale") return dep.scalability ? dep.scalability.arch : "1×";
    return dep.maintainability ? "Modular" : "Mud";
  };
  return list
    .map((r) => {
      const info = ch2Data.harbor.roles[r];
      return btn(
        "ch2role-" + r,
        `<b>${esc(info[zh ? 1 : 0])}</b><span>${esc(statusOf(r))}</span>`,
        `pin role ch2role-${r}` + (ch2Role === r ? " selected" : ""),
      );
    })
    .join("");
}

export function ch2RoleInfoHtml(zh: boolean) {
  const info = ch2Data.harbor.roles[ch2Role];
  return `<div class="primer" id="ch2role"><b>${esc(info[zh ? 1 : 0])}</b><p>${esc(info[zh ? 3 : 2])}</p></div>`;
}

export interface Ch2RenderCtx {
  world: World;
  zh: boolean;
  entries: [number, number, string, string, string][];
  readButton: (n: number, key: string) => string;
  renderCheckpointGroup: (ids: readonly string[], heading: string, subtitle: string, highlightNext: boolean) => string;
  choiceCards: <T extends string>(
    heading: string,
    actionPrefix: string,
    values: readonly T[],
    current: T,
    labelOf: (v: T) => string,
    infoOf: (v: T) => string,
    focus: boolean,
  ) => string;
  focusWrap: (inner: string, focus: boolean, badge: string) => string;
  nextStepBanner: (
    activeStep: 1 | 2 | 3,
    s1Done: boolean,
    s2Done: boolean,
    s3Done: boolean,
    message: string,
  ) => string;
}

export function renderCh2WorkbenchHtml(ctx: Ch2RenderCtx) {
  const { world, zh, entries, readButton, renderCheckpointGroup, choiceCards, focusWrap, nextStepBanner } = ctx;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const c1 = ch1Data.common;
  const c2 = ch2Data.common;
  const firstMissing = ch2Missions.find((id) => world.ch2Deployments[id] === null);

  const tabsHtml = ([...ch2Missions, "synthesis"] as Ch2Tab[])
    .map((id) => {
      const isDone = id === "synthesis" ? world.ch2SynthesisPassed : world.ch2Deployments[id] !== null;
      const lbl = p(ch2Data.tabs[id]) + (isDone ? " ✓" : "");
      const focusTab = ch2Tab === "synthesis" && id === firstMissing;
      return btn(
        "ch2tab-" + id,
        (focusTab ? "👉 " : "") + esc(lbl),
        (ch2Tab === id ? "active " : "") + (isDone ? "done " : "") + (focusTab ? "next-focus" : ""),
      );
    })
    .join("");

  const anchor = ch2AnchorForTab(ch2Tab);
  const docked2 = isDockedAt(world, 2);

  if (ch2Tab === "synthesis") {
    marketDayRep = runMarketDay(world.ch2Deployments);
    const s = ch2Data.missions.synthesis;
    const allDeployed = ch2DeployedCount(world) === 5;
    const passed = marketDayRep.passed;
    const statusText = !allDeployed ? p(s.needAll) : passed ? p(s.passedMsg) : p(s.failedMsg);
    const synthMsg = world.ch2SynthesisPassed
      ? p(c2.guideSynthDone)
      : !allDeployed || !passed
        ? p(c2.guideSynthNeed)
        : docked2
          ? p(c2.guideSynthReady)
          : p(c2.guideReturn);
    const banner = nextStepBanner(
      allDeployed && passed ? 3 : 2,
      allDeployed,
      passed,
      world.ch2SynthesisPassed,
      synthMsg,
    );
    const actionBlock = world.ch2SynthesisPassed
      ? `<p class="feedback">${esc(p(s.certified))}</p>` +
        focusWrap(btn("isle-6", esc(p(ch1Data.harbor.sailTo6)), "primary"), true, p(c1.nextStepTag))
      : passed && !docked2
        ? focusWrap(btn("sail-2", esc(p(c2.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
        : focusWrap(
            btn("ch2certify", esc(p(s.complete)), "primary", !(passed && docked2)),
            passed && docked2,
            p(c1.pointerCertify),
          );
    return `<section class="instrument">
      ${btn("ch2source", esc(p(s.source)) + " ↗", "reference")}
      <h1>${esc(p(s.title))}</h1>
      ${readButton(2, ch2Summary)}
      <div class="wb-tabs">${tabsHtml}</div>
      ${banner}
      <p>${esc(p(s.brief))}</p>
      ${marketDaySummaryGrid(marketDayRep, zh)}
      <div id="controls">${btn("ch2sim", esc(p(s.run)), "")}</div>
    </section><aside>
      <b>${esc(p(c2.workbenchTitle))}</b>
      <p class="callout ${passed ? "is-ok" : "is-wrong"}">${esc(statusText)}</p>
      ${actionBlock}
    </aside>`;
  }

  const m = ch2Tab;
  const cpsOk = ch2MissionCheckpointsComplete(world, m);
  const remainingCps = ch2MissionCheckpoints[m].filter((id) => !world.ch1Checkpoints.includes(id)).length;
  const topicChips = ch2MissionTopics[m]
    .map((tid) => {
      const row = entries.find((e) => e[0] === 2 && e[2] === tid);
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

  if (m === "timelines") {
    const txt = ch2Data.missions.timelines;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesTimelines(timelinesCfg, timelinesRep);
    const needTune = cpsOk && !simPassed;
    const fSpike = needTune && !timelinesCfg.celebSpike;
    const fMode = needTune && !fSpike && timelinesCfg.mode !== "hybrid_celeb";
    const fPush = needTune && !fSpike && !fMode && !timelinesCfg.pushOnline;
    diagramHtml = timelinesDiagram(timelinesCfg, timelinesRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${timelinesRep.readP99 < 80 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.readP99))}</small><b>${timelinesRep.readP99} ms</b></div>
      <div class="metric-card ${timelinesRep.writeFanoutK <= 2000 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.writeFanoutK))}</small><b>${timelinesRep.writeFanoutK}k/s</b></div>
      <div class="metric-card ${timelinesRep.celebDelaySec <= 5 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.celebDelaySec))}</small><b>${timelinesRep.celebDelaySec} s</b></div>
      <div class="metric-card ${timelinesRep.dbLookupsM <= 10 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.dbLookupsM))}</small><b>${timelinesRep.dbLookupsM}M/s</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch2pick-tmode",
        timelineModes,
        timelinesCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch2-t-push" type="checkbox" ${timelinesCfg.pushOnline ? "checked" : ""}> ${esc(p(txt.controls.pushOnline))}</label>`,
        fPush,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch2-t-celeb" type="checkbox" ${timelinesCfg.celebSpike ? "checked" : ""}> ${esc(p(txt.controls.celebSpike))}</label>`,
        fSpike,
        p(c1.pointerTune),
      );
    adviceText = !timelinesCfg.celebSpike
      ? p(txt.advice.enableSpike)
      : timelinesCfg.mode === "pull_join"
        ? p(txt.advice.pullSlow)
        : timelinesCfg.mode === "fanout_write"
          ? p(txt.advice.celebStorm)
          : !timelinesCfg.pushOnline
            ? p(txt.advice.needPush)
            : p(c2.passMission);
  } else if (m === "performance") {
    const txt = ch2Data.missions.performance;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesPerformance(performanceCfg, performanceRep);
    const needTune = cpsOk && !simPassed;
    const fStress = needTune && (!performanceCfg.overloadSpike || performanceCfg.backendCalls !== 5);
    const fGuard = needTune && !fStress && performanceCfg.guard !== "hedged_backoff";
    const fClient = needTune && !fStress && !fGuard && !performanceCfg.clientMeasure;
    diagramHtml = performanceDiagram(performanceCfg, performanceRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card"><small>${esc(p(txt.metrics.meanMs))}</small><b>${performanceRep.meanMs} ms</b></div>
      <div class="metric-card"><small>${esc(p(txt.metrics.p50Ms))}</small><b>${performanceRep.p50Ms} ms</b></div>
      <div class="metric-card ${performanceRep.p99Ms < 200 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.p99Ms))}</small><b>${performanceRep.p99Ms} ms</b></div>
      <div class="metric-card ${performanceRep.recovered ? "ok" : "bad"}"><small>${esc(p(txt.metrics.recovered))}</small><b>${esc(p(performanceRep.recovered ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.guard),
        "ch2pick-pguard",
        overloadGuards,
        performanceCfg.guard,
        (v) => p(txt.controls[`guard_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`guard_${v}_info` as keyof typeof txt.controls]),
        fGuard,
      ) +
      focusWrap(
        `<label>${esc(p(txt.controls.backendCalls))}<select id="ch2-p-calls">${fanoutCalls
          .map(
            (v) =>
              `<option value="${v}" ${performanceCfg.backendCalls === v ? "selected" : ""}>${esc(
                p(txt.controls[`calls_${v}` as keyof typeof txt.controls]),
              )}</option>`,
          )
          .join("")}</select></label>`,
        fStress && performanceCfg.backendCalls !== 5,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch2-p-client" type="checkbox" ${performanceCfg.clientMeasure ? "checked" : ""}> ${esc(p(txt.controls.clientMeasure))}</label>`,
        fClient,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch2-p-spike" type="checkbox" ${performanceCfg.overloadSpike ? "checked" : ""}> ${esc(p(txt.controls.overloadSpike))}</label>`,
        fStress && !performanceCfg.overloadSpike,
        p(c1.pointerTune),
      );
    adviceText =
      !performanceCfg.overloadSpike || performanceCfg.backendCalls !== 5
        ? p(txt.advice.enableStress)
        : !performanceRep.recovered
          ? p(txt.advice.metastable)
          : performanceRep.p99Ms >= 200
            ? p(txt.advice.tailHigh)
            : !performanceCfg.clientMeasure
              ? p(txt.advice.needClient)
              : p(c2.passMission);
  } else if (m === "reliability") {
    const txt = ch2Data.missions.reliability;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesReliability(reliabilityCfg, reliabilityRep);
    const needTune = cpsOk && !simPassed;
    const fAz = needTune && !reliabilityCfg.azOutage;
    const fRed = needTune && !fAz && reliabilityCfg.redundancy !== "multi_az_roll";
    const fRoll = needTune && !fAz && !fRed && !reliabilityCfg.gradualRollback;
    const fChaos = needTune && !fAz && !fRed && !fRoll && !reliabilityCfg.chaosDrills;
    diagramHtml = reliabilityDiagram(reliabilityCfg, reliabilityRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${reliabilityRep.availabilityPct >= 99.5 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.availabilityPct))}</small><b>${reliabilityRep.availabilityPct}%</b></div>
      <div class="metric-card ${reliabilityRep.spofCount === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.spofCount))}</small><b>${reliabilityRep.spofCount}</b></div>
      <div class="metric-card ${reliabilityRep.rollbackMin <= 10 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.rollbackMin))}</small><b>${reliabilityRep.rollbackMin} min</b></div>
      <div class="metric-card ${reliabilityRep.incidentsSurvived >= 95 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.incidentsSurvived))}</small><b>${reliabilityRep.incidentsSurvived}%</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.redundancy),
        "ch2pick-rred",
        redundancyModes,
        reliabilityCfg.redundancy,
        (v) => p(txt.controls[`redundancy_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`redundancy_${v}_info` as keyof typeof txt.controls]),
        fRed,
      ) +
      focusWrap(
        `<label><input id="ch2-r-roll" type="checkbox" ${reliabilityCfg.gradualRollback ? "checked" : ""}> ${esc(p(txt.controls.gradualRollback))}</label>`,
        fRoll,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch2-r-chaos" type="checkbox" ${reliabilityCfg.chaosDrills ? "checked" : ""}> ${esc(p(txt.controls.chaosDrills))}</label>`,
        fChaos,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch2-r-az" type="checkbox" ${reliabilityCfg.azOutage ? "checked" : ""}> ${esc(p(txt.controls.azOutage))}</label>`,
        fAz,
        p(c1.pointerTune),
      );
    adviceText = !reliabilityCfg.azOutage
      ? p(txt.advice.enableOutage)
      : reliabilityRep.spofCount > 0
        ? p(txt.advice.removeSpof)
        : !reliabilityCfg.gradualRollback
          ? p(txt.advice.needRollback)
          : !reliabilityCfg.chaosDrills
            ? p(txt.advice.needChaos)
            : p(c2.passMission);
  } else if (m === "scalability") {
    const txt = ch2Data.missions.scalability;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesScalability(scalabilityCfg, scalabilityRep);
    const needTune = cpsOk && !simPassed;
    const fLoad = needTune && scalabilityCfg.loadX !== 10;
    const fArch = needTune && !fLoad && scalabilityCfg.arch !== "shared_nothing";
    const fDec = needTune && !fLoad && !fArch && !scalabilityCfg.decoupleQueues;
    diagramHtml = scalabilityDiagram(scalabilityCfg, scalabilityRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card"><small>${esc(p(txt.metrics.throughputK))}</small><b>${scalabilityRep.throughputK}k/s</b></div>
      <div class="metric-card ${scalabilityRep.p99Ms < 100 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.p99Ms))}</small><b>${scalabilityRep.p99Ms} ms</b></div>
      <div class="metric-card ${scalabilityRep.linearEfficiencyPct >= 88 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.linearEfficiencyPct))}</small><b>${scalabilityRep.linearEfficiencyPct}%</b></div>
      <div class="metric-card ${scalabilityRep.costPerUnit <= 15 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.costPerUnit))}</small><b>${scalabilityRep.costPerUnit}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.arch),
        "ch2pick-sarch",
        scaleModes,
        scalabilityCfg.arch,
        (v) => p(txt.controls[`arch_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`arch_${v}_info` as keyof typeof txt.controls]),
        fArch,
      ) +
      focusWrap(
        `<label>${esc(p(txt.controls.loadX))}<select id="ch2-s-load">${loadMultipliers
          .map(
            (v) =>
              `<option value="${v}" ${scalabilityCfg.loadX === v ? "selected" : ""}>${esc(
                p(txt.controls[`load_${v}` as keyof typeof txt.controls]),
              )}</option>`,
          )
          .join("")}</select></label>`,
        fLoad,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch2-s-decouple" type="checkbox" ${scalabilityCfg.decoupleQueues ? "checked" : ""}> ${esc(p(txt.controls.decoupleQueues))}</label>`,
        fDec,
        p(c1.pointerTune),
      );
    adviceText =
      scalabilityCfg.loadX !== 10
        ? p(txt.advice.smallLoadCounter)
        : scalabilityCfg.arch !== "shared_nothing"
          ? p(txt.advice.needOut)
          : !scalabilityCfg.decoupleQueues
            ? p(txt.advice.needDecouple)
            : p(c2.passMission);
  } else {
    const txt = ch2Data.missions.maintainability;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesMaintainability(maintainabilityCfg, maintainabilityRep);
    const needTune = cpsOk && !simPassed;
    const fStyle = needTune && maintainabilityCfg.style !== "clean_modular";
    const fObs = needTune && !fStyle && !maintainabilityCfg.observability;
    const fRev = needTune && !fStyle && !fObs && !maintainabilityCfg.reversibleDeploy;
    diagramHtml = maintainabilityDiagram(maintainabilityCfg, maintainabilityRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${maintainabilityRep.onboardingDays <= 10 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.onboardingDays))}</small><b>${maintainabilityRep.onboardingDays} d</b></div>
      <div class="metric-card ${maintainabilityRep.changeLeadHrs <= 10 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.changeLeadHrs))}</small><b>${maintainabilityRep.changeLeadHrs} h</b></div>
      <div class="metric-card ${maintainabilityRep.incidentDiagnoseMin <= 15 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.incidentDiagnoseMin))}</small><b>${maintainabilityRep.incidentDiagnoseMin} min</b></div>
      <div class="metric-card ${maintainabilityRep.rollbackSafe ? "ok" : "bad"}"><small>${esc(p(txt.metrics.rollbackSafe))}</small><b>${esc(p(maintainabilityRep.rollbackSafe ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.style),
        "ch2pick-mstyle",
        maintModes,
        maintainabilityCfg.style,
        (v) => p(txt.controls[`style_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`style_${v}_info` as keyof typeof txt.controls]),
        fStyle,
      ) +
      focusWrap(
        `<label><input id="ch2-m-obs" type="checkbox" ${maintainabilityCfg.observability ? "checked" : ""}> ${esc(p(txt.controls.observability))}</label>`,
        fObs,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch2-m-rev" type="checkbox" ${maintainabilityCfg.reversibleDeploy ? "checked" : ""}> ${esc(p(txt.controls.reversibleDeploy))}</label>`,
        fRev,
        p(c1.pointerTune),
      );
    adviceText =
      maintainabilityCfg.style !== "clean_modular"
        ? p(txt.advice.cleanMud)
        : !maintainabilityCfg.observability
          ? p(txt.advice.needObs)
          : !maintainabilityCfg.reversibleDeploy
            ? p(txt.advice.needRev)
            : p(c2.passMission);
  }

  const canDeploy = simPassed && cpsOk && docked2;
  const isDeployed = world.ch2Deployments[m] !== null;
  const activeStep: 1 | 2 | 3 = !cpsOk ? 1 : !simPassed ? 2 : 3;
  const guideMsg = !cpsOk
    ? p(c1.guideAnswer).replace("{n}", String(remainingCps))
    : !simPassed
      ? p(c1.guideTune)
      : docked2
        ? p(c2.guideDeploy)
        : p(c2.guideReturn);
  const banner = nextStepBanner(activeStep, cpsOk, simPassed, isDeployed, guideMsg);
  const finalAdvice = !cpsOk
    ? p(c1.completeCheckpoints)
    : simPassed && !docked2
      ? p(c2.previewMission)
      : adviceText;
  const histRows = ch2History[m];
  const compareHtml = histRows.length
    ? `<table><thead><tr><th>${esc(p(c1.configCol))}</th><th>${esc(p(c1.statusPass))}</th></tr></thead><tbody>${histRows
        .map(
          (h) =>
            `<tr><td>${esc(h.label)}</td><td class="${h.pass ? "feedback" : "warn"}">${esc(h.summary)}</td></tr>`,
        )
        .join("")}</tbody></table>`
    : esc(p(c1.compareEmpty));
  const submitHtml =
    simPassed && cpsOk && !docked2
      ? focusWrap(btn("sail-2", esc(p(c2.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
      : focusWrap(
          btn("ch2deploy", esc(p(c2.deployMission)), "primary", !canDeploy),
          canDeploy,
          p(c1.pointerDeploy),
        );

  return `<section class="instrument">
    ${btn("ch2source", esc(sourceText) + " ↗", "reference")}
    <h1>${esc(titleText)}</h1>
    ${readButton(2, anchor)}
    <div class="wb-tabs">${tabsHtml}</div>
    ${banner}
    <p>${esc(briefText)}</p>
    <div class="topic-chips"><small class="fine">${esc(p(c1.mappedTopics))}:</small> ${topicChips}</div>
    ${renderCheckpointGroup(
      ch2MissionCheckpoints[m],
      p(c1.checkpointTitle),
      p(cpsOk ? c1.checkpointDone : c1.checkpointTodo),
      !cpsOk,
    )}
    <div class="diagram">${diagramHtml}</div>
    ${metricsHtml}
    <div id="controls">${btn("ch2sim", esc(p(c1.rerunSim)), "")}</div>
    <details open><summary>${esc(targetsText)}</summary><div id="compare">${compareHtml}</div></details>
    <details><summary>${esc(p(c1.modelTitle))}</summary><p class="fine">${esc(assumptionsText)}</p></details>
  </section><aside>
    ${controlsHtml}
    <hr>
    <b>${esc(p(c2.workbenchTitle))}</b>
    <p id="help" class="callout ${simPassed && cpsOk ? "is-ok" : "is-wrong"}"><strong>${
      simPassed && cpsOk ? "✓ " + esc(p(c1.statusPass)) : "✗ " + esc(p(c1.statusFail))
    }</strong> · ${esc(finalAdvice)}</p>
    <div id="submit">${submitHtml}</div>
  </aside>`;
}
