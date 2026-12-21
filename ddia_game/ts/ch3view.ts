import ch1Data from "../../docs/ddia_game/ch1.json";
import ch3Data from "../../docs/ddia_game/ch3.json";
import {
  ch3MissionCheckpoints,
  ch3Missions,
  ch3MissionTopics,
  ch3Summary,
  graphEngines,
  initialDataFrames,
  initialEventSourcing,
  initialGraph,
  initialLocality,
  initialRelDoc,
  localityModes,
  mlDataModes,
  qualifiesDataFrames,
  qualifiesEventSourcing,
  qualifiesGraph,
  qualifiesLocality,
  qualifiesRelDoc,
  relDocModes,
  runRegistryShowcase,
  schemaPolicies,
  simulateDataFrames,
  simulateEventSourcing,
  simulateGraph,
  simulateLocality,
  simulateRelDoc,
  statePatterns,
  type Ch3MissionId,
  type Ch3Tab,
  type DataFramesConfig,
  type DataFramesReport,
  type EventSourcingConfig,
  type EventSourcingReport,
  type GraphConfig,
  type GraphEngine,
  type GraphReport,
  type LocalityConfig,
  type LocalityMode,
  type LocalityReport,
  type MlDataMode,
  type RegistryShowcaseReport,
  type RelDocConfig,
  type RelDocMode,
  type RelDocReport,
  type SchemaPolicy,
  type StatePattern,
} from "./ch3";
import {
  ch3DeployedCount,
  ch3MissionCheckpointsComplete,
  completeCh3Synthesis,
  deployCh3,
  isDockedAt,
  type World,
} from "./engine";
import {
  dataFramesDiagram,
  eventSourcingDiagram,
  graphDiagram,
  localityDiagram,
  registryShowcaseGrid,
  relDocDiagram,
} from "./workbench3";
import type { Ch2RenderCtx } from "./ch2view";

export type Ch3Role = keyof typeof ch3Data.harbor.roles;

const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const btn = (action: string, label: string, style = "", disabled = false) =>
  `<button data-action="${action}" class="${style}" ${disabled ? "disabled" : ""}>${label}</button>`;

export let ch3Tab: Ch3Tab = "relational_doc";
export let ch3Role: Ch3Role = "rel";
let relDocCfg: RelDocConfig = { ...initialRelDoc };
let localityCfg: LocalityConfig = { ...initialLocality };
let graphCfg: GraphConfig = { ...initialGraph };
let eventCfg: EventSourcingConfig = { ...initialEventSourcing };
let dfCfg: DataFramesConfig = { ...initialDataFrames };

let relDocRep: RelDocReport = simulateRelDoc(relDocCfg);
let localityRep: LocalityReport = simulateLocality(localityCfg);
let graphRep: GraphReport = simulateGraph(graphCfg);
let eventRep: EventSourcingReport = simulateEventSourcing(eventCfg);
let dfRep: DataFramesReport = simulateDataFrames(dfCfg);
let showcaseRep: RegistryShowcaseReport = runRegistryShowcase({
  relational_doc: null,
  locality_schema: null,
  graphs: null,
  event_sourcing: null,
  dataframes: null,
});

let ch3History: Record<Ch3MissionId, { label: string; summary: string; pass: boolean }[]> = {
  relational_doc: [],
  locality_schema: [],
  graphs: [],
  event_sourcing: [],
  dataframes: [],
};

export function setCh3Tab(tab: Ch3Tab) {
  ch3Tab = tab;
}
export function setCh3Role(r: Ch3Role) {
  ch3Role = r;
}

export function resetCh3History() {
  ch3Role = "rel";
  ch3Tab = "relational_doc";
  ch3History = {
    relational_doc: [],
    locality_schema: [],
    graphs: [],
    event_sourcing: [],
    dataframes: [],
  };
}

export function syncCh3FromWorld(world: World) {
  relDocCfg = { ...(world.ch3Deployments.relational_doc ?? initialRelDoc) };
  localityCfg = { ...(world.ch3Deployments.locality_schema ?? initialLocality) };
  graphCfg = { ...(world.ch3Deployments.graphs ?? initialGraph) };
  eventCfg = { ...(world.ch3Deployments.event_sourcing ?? initialEventSourcing) };
  dfCfg = { ...(world.ch3Deployments.dataframes ?? initialDataFrames) };
  relDocRep = simulateRelDoc(relDocCfg);
  localityRep = simulateLocality(localityCfg);
  graphRep = simulateGraph(graphCfg);
  eventRep = simulateEventSourcing(eventCfg);
  dfRep = simulateDataFrames(dfCfg);
  showcaseRep = runRegistryShowcase(world.ch3Deployments);
}

export function ch3AnchorForTab(tab: Ch3Tab) {
  if (tab === "relational_doc") return "sec_datamodels_history";
  if (tab === "locality_schema") return "sec_datamodels_document_summary";
  if (tab === "graphs") return "sec_datamodels_graph";
  if (tab === "event_sourcing") return "sec_datamodels_events";
  if (tab === "dataframes") return "sec_datamodels_dataframes";
  return ch3Summary;
}

function pushHist(m: Ch3MissionId, label: string, summary: string, pass: boolean) {
  ch3History[m] = [{ label, summary, pass }, ...ch3History[m].filter((x) => x.label !== label)].slice(0, 4);
}

export function runCh3Simulation(tab: Ch3Tab, world: World, zh: boolean) {
  const c1 = ch1Data.common;
  const passLbl = (ok: boolean) => (ok ? c1.statusPass[zh ? 1 : 0] : c1.statusFail[zh ? 1 : 0]);
  if (tab === "relational_doc") {
    relDocRep = simulateRelDoc(relDocCfg);
    const ok = qualifiesRelDoc(relDocCfg, relDocRep);
    pushHist(
      tab,
      `${relDocCfg.mode}${relDocCfg.starWarehouse ? "+star" : ""}`,
      `P99 ${relDocRep.readP99}ms · Drift ${relDocRep.dupDriftErrors} · BI ${relDocRep.analyticsSpeedMs}ms · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "locality_schema") {
    localityRep = simulateLocality(localityCfg);
    const ok = qualifiesLocality(localityCfg, localityRep);
    pushHist(
      tab,
      `${localityCfg.layout}/${localityCfg.schemaPolicy}`,
      `${localityRep.readSeeks} seeks · ${localityRep.writeAmpPct}% · ${localityRep.migrationDowntimeMin}m · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "graphs") {
    graphRep = simulateGraph(graphCfg);
    const ok = qualifiesGraph(graphCfg, graphRep);
    pushHist(
      tab,
      `${graphCfg.engine}${graphCfg.graphqlApi ? "+GraphQL" : ""}`,
      `${graphRep.hopQueryMs}ms · Cost ${graphRep.invalidationCost} · ${graphRep.uiPayloadKb}KB · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "event_sourcing") {
    eventRep = simulateEventSourcing(eventCfg);
    const ok = qualifiesEventSourcing(eventCfg, eventRep);
    pushHist(
      tab,
      `${eventCfg.pattern}${eventCfg.guardSideEffects ? "+guard" : ""}${eventCfg.cryptoShredPii ? "+shred" : ""}`,
      `Replay ${eventRep.replayMatchPct}% · Dup ${eventRep.duplicateEmails} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "dataframes") {
    dfRep = simulateDataFrames(dfCfg);
    const ok = qualifiesDataFrames(dfCfg, dfRep);
    pushHist(
      tab,
      `${dfCfg.mode}${dfCfg.numericEncoding ? "+num" : ""}`,
      `${dfRep.trainPrepSec}s · ${dfRep.memoryMb}MB · ${passLbl(ok)}`,
      ok,
    );
  } else {
    showcaseRep = runRegistryShowcase(world.ch3Deployments);
  }
}

export function handleCh3Pick(group: string, val: string, world: World, zh: boolean) {
  if (group === "rmode") relDocCfg.mode = val as RelDocMode;
  else if (group === "llay") localityCfg.layout = val as LocalityMode;
  else if (group === "lsch") localityCfg.schemaPolicy = val as SchemaPolicy;
  else if (group === "geng") graphCfg.engine = val as GraphEngine;
  else if (group === "epat") eventCfg.pattern = val as StatePattern;
  else if (group === "dmode") dfCfg.mode = val as MlDataMode;
  runCh3Simulation(ch3Tab, world, zh);
}

export function handleCh3Input(field: HTMLInputElement, world: World, zh: boolean) {
  if (field.id === "ch3-r-star") relDocCfg.starWarehouse = field.checked;
  if (field.id === "ch3-r-m2m") relDocCfg.manyToManyLoad = field.checked;
  if (field.id === "ch3-l-het") localityCfg.heterogeneousFeeds = field.checked;
  if (field.id === "ch3-g-gql") graphCfg.graphqlApi = field.checked;
  if (field.id === "ch3-g-var") graphCfg.variableHops = field.checked;
  if (field.id === "ch3-e-guard") eventCfg.guardSideEffects = field.checked;
  if (field.id === "ch3-e-shred") eventCfg.cryptoShredPii = field.checked;
  if (field.id === "ch3-d-num") dfCfg.numericEncoding = field.checked;
  if (field.id === "ch3-d-sparse") dfCfg.sparseFeatures = field.checked;
  runCh3Simulation(ch3Tab, world, zh);
}

export function deployCurrentCh3(world: World) {
  if (ch3Tab === "synthesis") return false;
  const payload =
    ch3Tab === "relational_doc"
      ? ({ mission: "relational_doc", config: relDocCfg } as const)
      : ch3Tab === "locality_schema"
        ? ({ mission: "locality_schema", config: localityCfg } as const)
        : ch3Tab === "graphs"
          ? ({ mission: "graphs", config: graphCfg } as const)
          : ch3Tab === "event_sourcing"
            ? ({ mission: "event_sourcing", config: eventCfg } as const)
            : ({ mission: "dataframes", config: dfCfg } as const);
  if (!deployCh3(world, payload)) return false;
  showcaseRep = runRegistryShowcase(world.ch3Deployments);
  const idx = ch3Missions.indexOf(ch3Tab);
  ch3Tab = idx >= 0 && idx < ch3Missions.length - 1 ? ch3Missions[idx + 1] : "synthesis";
  return true;
}

export function certifyCurrentCh3(world: World) {
  showcaseRep = runRegistryShowcase(world.ch3Deployments);
  return completeCh3Synthesis(world);
}

export function schemaHarborPins(world: World, zh: boolean) {
  const list: Ch3Role[] = ["rel", "loc", "graph", "es", "ml"];
  const dep = world.ch3Deployments;
  const statusOf = (r: Ch3Role) => {
    if (r === "rel") return dep.relational_doc ? "Hybrid+Star" : "Doc";
    if (r === "loc") return dep.locality_schema ? "1-Seek" : "Blob";
    if (r === "graph") return dep.graphs ? "Cypher+GQL" : "SQL";
    if (r === "es") return dep.event_sourcing ? "CQRS OK" : "CRUD";
    return dep.dataframes ? "Sparse" : "Wide";
  };
  return list
    .map((r) => {
      const info = ch3Data.harbor.roles[r];
      return btn(
        "ch3role-" + r,
        `<b>${esc(info[zh ? 1 : 0])}</b><span>${esc(statusOf(r))}</span>`,
        `pin role ch3role-${r}` + (ch3Role === r ? " selected" : ""),
      );
    })
    .join("");
}

export function ch3RoleInfoHtml(zh: boolean) {
  const info = ch3Data.harbor.roles[ch3Role];
  return `<div class="primer" id="ch3role"><b>${esc(info[zh ? 1 : 0])}</b><p>${esc(info[zh ? 3 : 2])}</p></div>`;
}

export function renderCh3WorkbenchHtml(ctx: Ch2RenderCtx) {
  const { world, zh, entries, readButton, renderCheckpointGroup, choiceCards, focusWrap, nextStepBanner } = ctx;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const c1 = ch1Data.common;
  const c3 = ch3Data.common;
  const firstMissing = ch3Missions.find((id) => world.ch3Deployments[id] === null);

  const tabsHtml = ([...ch3Missions, "synthesis"] as Ch3Tab[])
    .map((id) => {
      const isDone = id === "synthesis" ? world.ch3SynthesisPassed : world.ch3Deployments[id] !== null;
      const lbl = p(ch3Data.tabs[id]) + (isDone ? " ✓" : "");
      const focusTab = ch3Tab === "synthesis" && id === firstMissing;
      return btn(
        "ch3tab-" + id,
        (focusTab ? "👉 " : "") + esc(lbl),
        (ch3Tab === id ? "active " : "") + (isDone ? "done " : "") + (focusTab ? "next-focus" : ""),
      );
    })
    .join("");

  const anchor = ch3AnchorForTab(ch3Tab);
  const docked3 = isDockedAt(world, 3);

  if (ch3Tab === "synthesis") {
    showcaseRep = runRegistryShowcase(world.ch3Deployments);
    const s = ch3Data.missions.synthesis;
    const allDeployed = ch3DeployedCount(world) === 5;
    const passed = showcaseRep.passed;
    const statusText = !allDeployed ? p(s.needAll) : passed ? p(s.passedMsg) : p(s.failedMsg);
    const synthMsg = world.ch3SynthesisPassed
      ? p(c3.guideSynthDone)
      : !allDeployed || !passed
        ? p(c3.guideSynthNeed)
        : docked3
          ? p(c3.guideSynthReady)
          : p(c3.guideReturn);
    const banner = nextStepBanner(
      allDeployed && passed ? 3 : 2,
      allDeployed,
      passed,
      world.ch3SynthesisPassed,
      synthMsg,
    );
    const actionBlock = world.ch3SynthesisPassed
      ? `<p class="feedback">${esc(p(s.certified))}</p>` +
        focusWrap(btn("isle-6", esc(p(ch1Data.harbor.sailTo6)), "primary"), true, p(c1.nextStepTag))
      : passed && !docked3
        ? focusWrap(btn("sail-3", esc(p(c3.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
        : focusWrap(
            btn("ch3certify", esc(p(s.complete)), "primary", !(passed && docked3)),
            passed && docked3,
            p(c1.pointerCertify),
          );
    return `<section class="instrument">
      ${btn("ch3source", esc(p(s.source)) + " ↗", "reference")}
      <h1>${esc(p(s.title))}</h1>
      ${readButton(3, ch3Summary)}
      <div class="wb-tabs">${tabsHtml}</div>
      ${banner}
      <p>${esc(p(s.brief))}</p>
      ${registryShowcaseGrid(showcaseRep, zh)}
      <div id="controls">${btn("ch3sim", esc(p(s.run)), "")}</div>
    </section><aside>
      <b>${esc(p(c3.workbenchTitle))}</b>
      <p class="callout ${passed ? "is-ok" : "is-wrong"}">${esc(statusText)}</p>
      ${actionBlock}
    </aside>`;
  }

  const m = ch3Tab;
  const cpsOk = ch3MissionCheckpointsComplete(world, m);
  const remainingCps = ch3MissionCheckpoints[m].filter((id) => !world.ch1Checkpoints.includes(id)).length;
  const topicChips = ch3MissionTopics[m]
    .map((tid) => {
      const row = entries.find((e) => e[0] === 3 && e[2] === tid);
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

  if (m === "relational_doc") {
    const txt = ch3Data.missions.relational_doc;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesRelDoc(relDocCfg, relDocRep);
    const needTune = cpsOk && !simPassed;
    const fM2m = needTune && !relDocCfg.manyToManyLoad;
    const fMode = needTune && !fM2m && relDocCfg.mode !== "hybrid_rel_json";
    const fStar = needTune && !fM2m && !fMode && !relDocCfg.starWarehouse;
    diagramHtml = relDocDiagram(relDocCfg, relDocRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${relDocRep.readP99 < 60 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.readP99))}</small><b>${relDocRep.readP99} ms</b></div>
      <div class="metric-card ${relDocRep.dupDriftErrors === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.dupDriftErrors))}</small><b>${relDocRep.dupDriftErrors}</b></div>
      <div class="metric-card ${relDocRep.analyticsSpeedMs <= 80 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.analyticsSpeedMs))}</small><b>${relDocRep.analyticsSpeedMs} ms</b></div>
      <div class="metric-card ${relDocRep.m2mHealthy ? "ok" : "bad"}"><small>${esc(p(txt.metrics.m2mHealthy))}</small><b>${esc(p(relDocRep.m2mHealthy ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch3pick-rmode",
        relDocModes,
        relDocCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch3-r-star" type="checkbox" ${relDocCfg.starWarehouse ? "checked" : ""}> ${esc(p(txt.controls.starWarehouse))}</label>`,
        fStar,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch3-r-m2m" type="checkbox" ${relDocCfg.manyToManyLoad ? "checked" : ""}> ${esc(p(txt.controls.manyToManyLoad))}</label>`,
        fM2m,
        p(c1.pointerTune),
      );
    adviceText = !relDocCfg.manyToManyLoad
      ? p(txt.advice.enableM2m)
      : relDocRep.dupDriftErrors > 0
        ? p(txt.advice.driftBad)
        : relDocRep.readP99 >= 60
          ? p(txt.advice.shredSlow)
          : !relDocCfg.starWarehouse
            ? p(txt.advice.needStar)
            : p(c3.passMission);
  } else if (m === "locality_schema") {
    const txt = ch3Data.missions.locality_schema;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesLocality(localityCfg, localityRep);
    const needTune = cpsOk && !simPassed;
    const fHet = needTune && !localityCfg.heterogeneousFeeds;
    const fLay = needTune && !fHet && localityCfg.layout !== "hybrid_compact_json";
    const fSch = needTune && !fHet && !fLay && localityCfg.schemaPolicy !== "schema_on_read_lazy";
    diagramHtml = localityDiagram(localityCfg, localityRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${localityRep.readSeeks <= 2 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.readSeeks))}</small><b>${localityRep.readSeeks}</b></div>
      <div class="metric-card ${localityRep.writeAmpPct <= 150 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.writeAmpPct))}</small><b>${localityRep.writeAmpPct}%</b></div>
      <div class="metric-card ${localityRep.migrationDowntimeMin === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.migrationDowntimeMin))}</small><b>${localityRep.migrationDowntimeMin} min</b></div>
      <div class="metric-card ${localityRep.heteroReady ? "ok" : "bad"}"><small>${esc(p(txt.metrics.heteroReady))}</small><b>${esc(p(localityRep.heteroReady ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.layout),
        "ch3pick-llay",
        localityModes,
        localityCfg.layout,
        (v) => p(txt.controls[`layout_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`layout_${v}_info` as keyof typeof txt.controls]),
        fLay,
      ) +
      choiceCards(
        p(txt.controls.schemaPolicy),
        "ch3pick-lsch",
        schemaPolicies,
        localityCfg.schemaPolicy,
        (v) => p(txt.controls[`schema_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`schema_${v}_info` as keyof typeof txt.controls]),
        fSch,
      ) +
      focusWrap(
        `<label><input id="ch3-l-het" type="checkbox" ${localityCfg.heterogeneousFeeds ? "checked" : ""}> ${esc(p(txt.controls.heterogeneousFeeds))}</label>`,
        fHet,
        p(c1.pointerTune),
      );
    adviceText = !localityCfg.heterogeneousFeeds
      ? p(txt.advice.enableHetero)
      : localityRep.writeAmpPct > 150
        ? p(txt.advice.hugeWrite)
        : localityRep.readSeeks > 2
          ? p(txt.advice.tooManySeeks)
          : localityRep.migrationDowntimeMin > 0
            ? p(txt.advice.rigidDown)
            : p(c3.passMission);
  } else if (m === "graphs") {
    const txt = ch3Data.missions.graphs;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesGraph(graphCfg, graphRep);
    const needTune = cpsOk && !simPassed;
    const fVar = needTune && !graphCfg.variableHops;
    const fEng = needTune && !fVar && graphCfg.engine !== "property_graph_cypher";
    const fGql = needTune && !fVar && !fEng && !graphCfg.graphqlApi;
    diagramHtml = graphDiagram(graphCfg, graphRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${graphRep.hopQueryMs < 80 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.hopQueryMs))}</small><b>${graphRep.hopQueryMs} ms</b></div>
      <div class="metric-card ${graphRep.invalidationCost <= 10 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.invalidationCost))}</small><b>${graphRep.invalidationCost}</b></div>
      <div class="metric-card ${graphRep.uiPayloadKb <= 25 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.uiPayloadKb))}</small><b>${graphRep.uiPayloadKb} KB</b></div>
      <div class="metric-card ${graphRep.supportsVarHops ? "ok" : "bad"}"><small>${esc(p(txt.metrics.supportsVarHops))}</small><b>${esc(p(graphRep.supportsVarHops ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.engine),
        "ch3pick-geng",
        graphEngines,
        graphCfg.engine,
        (v) => p(txt.controls[`engine_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`engine_${v}_info` as keyof typeof txt.controls]),
        fEng,
      ) +
      focusWrap(
        `<label><input id="ch3-g-gql" type="checkbox" ${graphCfg.graphqlApi ? "checked" : ""}> ${esc(p(txt.controls.graphqlApi))}</label>`,
        fGql,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch3-g-var" type="checkbox" ${graphCfg.variableHops ? "checked" : ""}> ${esc(p(txt.controls.variableHops))}</label>`,
        fVar,
        p(c1.pointerTune),
      );
    adviceText = !graphCfg.variableHops
      ? p(txt.advice.enableHops)
      : graphCfg.engine !== "property_graph_cypher"
        ? p(txt.advice.needGraph)
        : !graphCfg.graphqlApi
          ? p(txt.advice.needGraphql)
          : p(c3.passMission);
  } else if (m === "event_sourcing") {
    const txt = ch3Data.missions.event_sourcing;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesEventSourcing(eventCfg, eventRep);
    const needTune = cpsOk && !simPassed;
    const fPat = needTune && eventCfg.pattern !== "es_cqrs_det";
    const fGuard = needTune && !fPat && !eventCfg.guardSideEffects;
    const fShred = needTune && !fPat && !fGuard && !eventCfg.cryptoShredPii;
    diagramHtml = eventSourcingDiagram(eventCfg, eventRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${eventRep.replayMatchPct === 100 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.replayMatchPct))}</small><b>${eventRep.replayMatchPct}%</b></div>
      <div class="metric-card ${eventRep.duplicateEmails === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.duplicateEmails))}</small><b>${eventRep.duplicateEmails}</b></div>
      <div class="metric-card ${eventRep.auditComplete ? "ok" : "bad"}"><small>${esc(p(txt.metrics.auditComplete))}</small><b>${esc(p(eventRep.auditComplete ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${eventRep.gdprReady ? "ok" : "bad"}"><small>${esc(p(txt.metrics.gdprReady))}</small><b>${esc(p(eventRep.gdprReady ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.pattern),
        "ch3pick-epat",
        statePatterns,
        eventCfg.pattern,
        (v) => p(txt.controls[`pattern_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`pattern_${v}_info` as keyof typeof txt.controls]),
        fPat,
      ) +
      focusWrap(
        `<label><input id="ch3-e-guard" type="checkbox" ${eventCfg.guardSideEffects ? "checked" : ""}> ${esc(p(txt.controls.guardSideEffects))}</label>`,
        fGuard,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch3-e-shred" type="checkbox" ${eventCfg.cryptoShredPii ? "checked" : ""}> ${esc(p(txt.controls.cryptoShredPii))}</label>`,
        fShred,
        p(c1.pointerTune),
      );
    adviceText =
      eventCfg.pattern !== "es_cqrs_det"
        ? p(txt.advice.needDet)
        : !eventCfg.guardSideEffects
          ? p(txt.advice.needGuard)
          : !eventCfg.cryptoShredPii
            ? p(txt.advice.needShred)
            : p(c3.passMission);
  } else {
    const txt = ch3Data.missions.dataframes;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesDataFrames(dfCfg, dfRep);
    const needTune = cpsOk && !simPassed;
    const fSp = needTune && !dfCfg.sparseFeatures;
    const fMode = needTune && !fSp && dfCfg.mode !== "df_sparse_matrix";
    const fNum = needTune && !fSp && !fMode && !dfCfg.numericEncoding;
    diagramHtml = dataFramesDiagram(dfCfg, dfRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${dfRep.trainPrepSec <= 20 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.trainPrepSec))}</small><b>${dfRep.trainPrepSec} s</b></div>
      <div class="metric-card ${dfRep.memoryMb <= 500 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.memoryMb))}</small><b>${dfRep.memoryMb} MB</b></div>
      <div class="metric-card ${dfRep.columnLimitOk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.columnLimitOk))}</small><b>${esc(p(dfRep.columnLimitOk ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${dfRep.mlVectorReady ? "ok" : "bad"}"><small>${esc(p(txt.metrics.mlVectorReady))}</small><b>${esc(p(dfRep.mlVectorReady ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch3pick-dmode",
        mlDataModes,
        dfCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch3-d-num" type="checkbox" ${dfCfg.numericEncoding ? "checked" : ""}> ${esc(p(txt.controls.numericEncoding))}</label>`,
        fNum,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch3-d-sparse" type="checkbox" ${dfCfg.sparseFeatures ? "checked" : ""}> ${esc(p(txt.controls.sparseFeatures))}</label>`,
        fSp,
        p(c1.pointerTune),
      );
    adviceText = !dfCfg.sparseFeatures
      ? p(txt.advice.enableSparse)
      : dfCfg.mode !== "df_sparse_matrix"
        ? p(txt.advice.needSparse)
        : !dfCfg.numericEncoding
          ? p(txt.advice.needEncode)
          : p(c3.passMission);
  }

  const canDeploy = simPassed && cpsOk && docked3;
  const isDeployed = world.ch3Deployments[m] !== null;
  const activeStep: 1 | 2 | 3 = !cpsOk ? 1 : !simPassed ? 2 : 3;
  const guideMsg = !cpsOk
    ? p(c1.guideAnswer).replace("{n}", String(remainingCps))
    : !simPassed
      ? p(c1.guideTune)
      : docked3
        ? p(c3.guideDeploy)
        : p(c3.guideReturn);
  const banner = nextStepBanner(activeStep, cpsOk, simPassed, isDeployed, guideMsg);
  const finalAdvice = !cpsOk
    ? p(c1.completeCheckpoints)
    : simPassed && !docked3
      ? p(c3.previewMission)
      : adviceText;
  const histRows = ch3History[m];
  const compareHtml = histRows.length
    ? `<table><thead><tr><th>${esc(p(c1.configCol))}</th><th>${esc(p(c1.statusPass))}</th></tr></thead><tbody>${histRows
        .map(
          (h) =>
            `<tr><td>${esc(h.label)}</td><td class="${h.pass ? "feedback" : "warn"}">${esc(h.summary)}</td></tr>`,
        )
        .join("")}</tbody></table>`
    : esc(p(c1.compareEmpty));
  const submitHtml =
    simPassed && cpsOk && !docked3
      ? focusWrap(btn("sail-3", esc(p(c3.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
      : focusWrap(
          btn("ch3deploy", esc(p(c3.deployMission)), "primary", !canDeploy),
          canDeploy,
          p(c1.pointerDeploy),
        );

  return `<section class="instrument">
    ${btn("ch3source", esc(sourceText) + " ↗", "reference")}
    <h1>${esc(titleText)}</h1>
    ${readButton(3, anchor)}
    <div class="wb-tabs">${tabsHtml}</div>
    ${banner}
    <p>${esc(briefText)}</p>
    <div class="topic-chips"><small class="fine">${esc(p(c1.mappedTopics))}:</small> ${topicChips}</div>
    ${renderCheckpointGroup(
      ch3MissionCheckpoints[m],
      p(c1.checkpointTitle),
      p(cpsOk ? c1.checkpointDone : c1.checkpointTodo),
      !cpsOk,
    )}
    <div class="diagram">${diagramHtml}</div>
    ${metricsHtml}
    <div id="controls">${btn("ch3sim", esc(p(c1.rerunSim)), "")}</div>
    <details open><summary>${esc(targetsText)}</summary><div id="compare">${compareHtml}</div></details>
    <details><summary>${esc(p(c1.modelTitle))}</summary><p class="fine">${esc(assumptionsText)}</p></details>
  </section><aside>
    ${controlsHtml}
    <hr>
    <b>${esc(p(c3.workbenchTitle))}</b>
    <p id="help" class="callout ${simPassed && cpsOk ? "is-ok" : "is-wrong"}"><strong>${
      simPassed && cpsOk ? "✓ " + esc(p(c1.statusPass)) : "✗ " + esc(p(c1.statusFail))
    }</strong> · ${esc(finalAdvice)}</p>
    <div id="submit">${submitHtml}</div>
  </aside>`;
}
