import ch1Data from "../../docs/ddia_game/ch1.json";
import ch5Data from "../../docs/ddia_game/ch5.json";
import {
  asyncFlowModes,
  ch5MissionCheckpoints,
  ch5Missions,
  ch5MissionTopics,
  ch5Summary,
  dbEvolutionModes,
  initialDataflowDb,
  initialFormatsJson,
  initialProtobufAvro,
  initialServicesRpc,
  initialWorkflowsEvents,
  qualifiesDataflowDb,
  qualifiesFormatsJson,
  qualifiesProtobufAvro,
  qualifiesServicesRpc,
  qualifiesWorkflowsEvents,
  rpcModes,
  runCodecAudit,
  schemaEngines,
  simulateDataflowDb,
  simulateFormatsJson,
  simulateProtobufAvro,
  simulateServicesRpc,
  simulateWorkflowsEvents,
  wireFormats,
  type AsyncFlowMode,
  type Ch5MissionId,
  type Ch5Tab,
  type CodecAuditReport,
  type DataflowDbConfig,
  type DataflowDbReport,
  type DbEvolutionMode,
  type FormatsJsonConfig,
  type FormatsJsonReport,
  type ProtobufAvroConfig,
  type ProtobufAvroReport,
  type RpcMode,
  type SchemaEngine,
  type ServicesRpcConfig,
  type ServicesRpcReport,
  type WireFormat,
  type WorkflowsEventsConfig,
  type WorkflowsEventsReport,
} from "./ch5";
import {
  ch5DeployedCount,
  ch5MissionCheckpointsComplete,
  completeCh5Synthesis,
  deployCh5,
  isDockedAt,
  type World,
} from "./engine";
import {
  codecAuditGrid,
  dataflowDbDiagram,
  formatsJsonDiagram,
  protobufAvroDiagram,
  servicesRpcDiagram,
  workflowsEventsDiagram,
} from "./workbench5";
import type { Ch2RenderCtx } from "./ch2view";

export type Ch5Role = keyof typeof ch5Data.harbor.roles;

const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const btn = (action: string, label: string, style = "", disabled = false) =>
  `<button data-action="${action}" class="${style}" ${disabled ? "disabled" : ""}>${label}</button>`;

export let ch5Tab: Ch5Tab = "formats_json";
export let ch5Role: Ch5Role = "fmt";
let fmtCfg: FormatsJsonConfig = { ...initialFormatsJson };
let protoCfg: ProtobufAvroConfig = { ...initialProtobufAvro };
let dbCfg: DataflowDbConfig = { ...initialDataflowDb };
let rpcCfg: ServicesRpcConfig = { ...initialServicesRpc };
let wfCfg: WorkflowsEventsConfig = { ...initialWorkflowsEvents };

let fmtRep: FormatsJsonReport = simulateFormatsJson(fmtCfg);
let protoRep: ProtobufAvroReport = simulateProtobufAvro(protoCfg);
let dbRep: DataflowDbReport = simulateDataflowDb(dbCfg);
let rpcRep: ServicesRpcReport = simulateServicesRpc(rpcCfg);
let wfRep: WorkflowsEventsReport = simulateWorkflowsEvents(wfCfg);
let auditRep: CodecAuditReport = runCodecAudit({
  formats_json: null,
  protobuf_avro: null,
  dataflow_db: null,
  services_rpc: null,
  workflows_events: null,
});

let ch5History: Record<Ch5MissionId, { label: string; summary: string; pass: boolean }[]> = {
  formats_json: [],
  protobuf_avro: [],
  dataflow_db: [],
  services_rpc: [],
  workflows_events: [],
};

export function setCh5Tab(tab: Ch5Tab) {
  ch5Tab = tab;
}
export function setCh5Role(r: Ch5Role) {
  ch5Role = r;
}

export function resetCh5History() {
  ch5Role = "fmt";
  ch5Tab = "formats_json";
  ch5History = {
    formats_json: [],
    protobuf_avro: [],
    dataflow_db: [],
    services_rpc: [],
    workflows_events: [],
  };
}

export function syncCh5FromWorld(world: World) {
  fmtCfg = { ...(world.ch5Deployments.formats_json ?? initialFormatsJson) };
  protoCfg = { ...(world.ch5Deployments.protobuf_avro ?? initialProtobufAvro) };
  dbCfg = { ...(world.ch5Deployments.dataflow_db ?? initialDataflowDb) };
  rpcCfg = { ...(world.ch5Deployments.services_rpc ?? initialServicesRpc) };
  wfCfg = { ...(world.ch5Deployments.workflows_events ?? initialWorkflowsEvents) };
  fmtRep = simulateFormatsJson(fmtCfg);
  protoRep = simulateProtobufAvro(protoCfg);
  dbRep = simulateDataflowDb(dbCfg);
  rpcRep = simulateServicesRpc(rpcCfg);
  wfRep = simulateWorkflowsEvents(wfCfg);
  auditRep = runCodecAudit(world.ch5Deployments);
}

export function ch5AnchorForTab(tab: Ch5Tab) {
  if (tab === "formats_json") return "sec_encoding_json";
  if (tab === "protobuf_avro") return "sec_encoding_protobuf";
  if (tab === "dataflow_db") return "sec_encoding_dataflow_db";
  if (tab === "services_rpc") return "sec_encoding_dataflow_rpc";
  if (tab === "workflows_events") return "sec_encoding_dataflow_workflows";
  return ch5Summary;
}

function pushHist(m: Ch5MissionId, label: string, summary: string, pass: boolean) {
  ch5History[m] = [{ label, summary, pass }, ...ch5History[m].filter((x) => x.label !== label)].slice(0, 4);
}

export function runCh5Simulation(tab: Ch5Tab, world: World, zh: boolean) {
  const c1 = ch1Data.common;
  const passLbl = (ok: boolean) => (ok ? c1.statusPass[zh ? 1 : 0] : c1.statusFail[zh ? 1 : 0]);
  if (tab === "formats_json") {
    fmtRep = simulateFormatsJson(fmtCfg);
    const ok = qualifiesFormatsJson(fmtCfg, fmtRep);
    pushHist(
      tab,
      `${fmtCfg.format}${fmtCfg.stringifyBigInt ? "+int64" : ""}`,
      `${fmtRep.payloadBytes}B · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "protobuf_avro") {
    protoRep = simulateProtobufAvro(protoCfg);
    const ok = qualifiesProtobufAvro(protoCfg, protoRep);
    pushHist(
      tab,
      `${protoCfg.engine}${protoCfg.defaultNewFields ? "+def" : ""}`,
      `${protoRep.payloadBytes}B · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "dataflow_db") {
    dbRep = simulateDataflowDb(dbCfg);
    const ok = qualifiesDataflowDb(dbCfg, dbRep);
    pushHist(
      tab,
      `${dbCfg.mode}${dbCfg.archiveLatestSchema ? "+arch" : ""}`,
      `Lost ${dbRep.lostFieldsCount} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "services_rpc") {
    rpcRep = simulateServicesRpc(rpcCfg);
    const ok = qualifiesServicesRpc(rpcCfg, rpcRep);
    pushHist(
      tab,
      `${rpcCfg.mode}${rpcCfg.idempotentRetryTimeout ? "+idem" : ""}`,
      `P99 ${rpcRep.rpcP99Ms}ms · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "workflows_events") {
    wfRep = simulateWorkflowsEvents(wfCfg);
    const ok = qualifiesWorkflowsEvents(wfCfg, wfRep);
    pushHist(
      tab,
      `${wfCfg.mode}${wfCfg.schemaCheckedTopic ? "+schema" : ""}`,
      `Resume ${wfRep.resumedStepsPct}% · ${passLbl(ok)}`,
      ok,
    );
  } else {
    auditRep = runCodecAudit(world.ch5Deployments);
  }
}

export function handleCh5Pick(group: string, val: string, world: World, zh: boolean) {
  if (group === "fmt") fmtCfg.format = val as WireFormat;
  else if (group === "eng") protoCfg.engine = val as SchemaEngine;
  else if (group === "dbm") dbCfg.mode = val as DbEvolutionMode;
  else if (group === "rpcm") rpcCfg.mode = val as RpcMode;
  else if (group === "wfm") wfCfg.mode = val as AsyncFlowMode;
  runCh5Simulation(ch5Tab, world, zh);
}

export function handleCh5Input(field: HTMLInputElement, world: World, zh: boolean) {
  if (field.id === "ch5-f-big") fmtCfg.stringifyBigInt = field.checked;
  if (field.id === "ch5-f-poly") fmtCfg.crossLangFleet = field.checked;
  if (field.id === "ch5-p-def") protoCfg.defaultNewFields = field.checked;
  if (field.id === "ch5-p-roll") protoCfg.rollingUpgrade = field.checked;
  if (field.id === "ch5-d-arch") dbCfg.archiveLatestSchema = field.checked;
  if (field.id === "ch5-d-mix") dbCfg.mixedVersionWriters = field.checked;
  if (field.id === "ch5-r-idem") rpcCfg.idempotentRetryTimeout = field.checked;
  if (field.id === "ch5-r-ver") rpcCfg.versionedContract = field.checked;
  if (field.id === "ch5-w-sch") wfCfg.schemaCheckedTopic = field.checked;
  if (field.id === "ch5-w-crash") wfCfg.workerCrashDrill = field.checked;
  runCh5Simulation(ch5Tab, world, zh);
}

export function deployCurrentCh5(world: World) {
  if (ch5Tab === "synthesis") return false;
  const payload =
    ch5Tab === "formats_json"
      ? ({ mission: "formats_json", config: fmtCfg } as const)
      : ch5Tab === "protobuf_avro"
        ? ({ mission: "protobuf_avro", config: protoCfg } as const)
        : ch5Tab === "dataflow_db"
          ? ({ mission: "dataflow_db", config: dbCfg } as const)
          : ch5Tab === "services_rpc"
            ? ({ mission: "services_rpc", config: rpcCfg } as const)
            : ({ mission: "workflows_events", config: wfCfg } as const);
  if (!deployCh5(world, payload)) return false;
  auditRep = runCodecAudit(world.ch5Deployments);
  const idx = ch5Missions.indexOf(ch5Tab);
  ch5Tab = idx >= 0 && idx < ch5Missions.length - 1 ? ch5Missions[idx + 1] : "synthesis";
  return true;
}

export function certifyCurrentCh5(world: World) {
  auditRep = runCodecAudit(world.ch5Deployments);
  return completeCh5Synthesis(world);
}

export function codecHarborPins(world: World, zh: boolean) {
  const list: Ch5Role[] = ["fmt", "proto", "db", "rpc", "wf"];
  const dep = world.ch5Deployments;
  const statusOf = (r: Ch5Role) => {
    if (r === "fmt") return dep.formats_json ? "Compact+64" : "Pickle";
    if (r === "proto") return dep.protobuf_avro ? "Registry" : "Tag bug";
    if (r === "db") return dep.dataflow_db ? "Preserved" : "Clobber";
    if (r === "rpc") return dep.services_rpc ? "gRPC Mesh" : "Naive";
    return dep.workflows_events ? "Durable" : "Sync";
  };
  return list
    .map((r) => {
      const info = ch5Data.harbor.roles[r];
      return btn(
        "ch5role-" + r,
        `<b>${esc(info[zh ? 1 : 0])}</b><span>${esc(statusOf(r))}</span>`,
        `pin role ch5role-${r}` + (ch5Role === r ? " selected" : ""),
      );
    })
    .join("");
}

export function ch5RoleInfoHtml(zh: boolean) {
  const info = ch5Data.harbor.roles[ch5Role];
  return `<div class="primer" id="ch5role"><b>${esc(info[zh ? 1 : 0])}</b><p>${esc(info[zh ? 3 : 2])}</p></div>`;
}

export function renderCh5WorkbenchHtml(ctx: Ch2RenderCtx) {
  const { world, zh, entries, readButton, renderCheckpointGroup, choiceCards, focusWrap, nextStepBanner } = ctx;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const c1 = ch1Data.common;
  const c5 = ch5Data.common;
  const firstMissing = ch5Missions.find((id) => world.ch5Deployments[id] === null);

  const tabsHtml = ([...ch5Missions, "synthesis"] as Ch5Tab[])
    .map((id) => {
      const isDone = id === "synthesis" ? world.ch5SynthesisPassed : world.ch5Deployments[id] !== null;
      const lbl = p(ch5Data.tabs[id]) + (isDone ? " ✓" : "");
      const focusTab = ch5Tab === "synthesis" && id === firstMissing;
      return btn(
        "ch5tab-" + id,
        (focusTab ? "👉 " : "") + esc(lbl),
        (ch5Tab === id ? "active " : "") + (isDone ? "done " : "") + (focusTab ? "next-focus" : ""),
      );
    })
    .join("");

  const anchor = ch5AnchorForTab(ch5Tab);
  const docked5 = isDockedAt(world, 5);

  if (ch5Tab === "synthesis") {
    auditRep = runCodecAudit(world.ch5Deployments);
    const s = ch5Data.missions.synthesis;
    const allDeployed = ch5DeployedCount(world) === 5;
    const passed = auditRep.passed;
    const statusText = !allDeployed ? p(s.needAll) : passed ? p(s.passedMsg) : p(s.failedMsg);
    const synthMsg = world.ch5SynthesisPassed
      ? p(c5.guideSynthDone)
      : !allDeployed || !passed
        ? p(c5.guideSynthNeed)
        : docked5
          ? p(c5.guideSynthReady)
          : p(c5.guideReturn);
    const banner = nextStepBanner(
      allDeployed && passed ? 3 : 2,
      allDeployed,
      passed,
      world.ch5SynthesisPassed,
      synthMsg,
    );
    const actionBlock = world.ch5SynthesisPassed
      ? `<p class="feedback">${esc(p(s.certified))}</p>` +
        focusWrap(btn("isle-6", esc(p(ch1Data.harbor.sailTo6)), "primary"), true, p(c1.nextStepTag))
      : passed && !docked5
        ? focusWrap(btn("sail-5", esc(p(c5.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
        : focusWrap(
            btn("ch5certify", esc(p(s.complete)), "primary", !(passed && docked5)),
            passed && docked5,
            p(c1.pointerCertify),
          );
    return `<section class="instrument">
      ${btn("ch5source", esc(p(s.source)) + " ↗", "reference")}
      <h1>${esc(p(s.title))}</h1>
      ${readButton(5, ch5Summary)}
      <div class="wb-tabs">${tabsHtml}</div>
      ${banner}
      <p>${esc(p(s.brief))}</p>
      ${codecAuditGrid(auditRep, zh)}
      <div id="controls">${btn("ch5sim", esc(p(s.run)), "")}</div>
    </section><aside>
      <b>${esc(p(c5.workbenchTitle))}</b>
      <p class="callout ${passed ? "is-ok" : "is-wrong"}">${esc(statusText)}</p>
      ${actionBlock}
    </aside>`;
  }

  const m = ch5Tab;
  const cpsOk = ch5MissionCheckpointsComplete(world, m);
  const remainingCps = ch5MissionCheckpoints[m].filter((id) => !world.ch1Checkpoints.includes(id)).length;
  const topicChips = ch5MissionTopics[m]
    .map((tid) => {
      const row = entries.find((e) => e[0] === 5 && e[2] === tid);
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

  if (m === "formats_json") {
    const txt = ch5Data.missions.formats_json;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesFormatsJson(fmtCfg, fmtRep);
    const needTune = cpsOk && !simPassed;
    const fPoly = needTune && !fmtCfg.crossLangFleet;
    const fFmt = needTune && !fPoly && fmtCfg.format !== "json_schema_or_bin";
    const fBig = needTune && !fPoly && !fFmt && !fmtCfg.stringifyBigInt;
    diagramHtml = formatsJsonDiagram(fmtCfg, fmtRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${fmtRep.crossLangSafe ? "ok" : "bad"}"><small>${esc(p(txt.metrics.crossLangSafe))}</small><b>${esc(p(fmtRep.crossLangSafe ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${fmtRep.rceSecurityOk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.rceSecurityOk))}</small><b>${esc(p(fmtRep.rceSecurityOk ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${fmtRep.idPrecisionOk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.idPrecisionOk))}</small><b>${esc(p(fmtRep.idPrecisionOk ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${fmtRep.payloadBytes <= 80 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.payloadBytes))}</small><b>${fmtRep.payloadBytes} B</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.format),
        "ch5pick-fmt",
        wireFormats,
        fmtCfg.format,
        (v) => p(txt.controls[`fmt_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`fmt_${v}_info` as keyof typeof txt.controls]),
        fFmt,
      ) +
      focusWrap(
        `<label><input id="ch5-f-big" type="checkbox" ${fmtCfg.stringifyBigInt ? "checked" : ""}> ${esc(p(txt.controls.stringifyBigInt))}</label>`,
        fBig,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch5-f-poly" type="checkbox" ${fmtCfg.crossLangFleet ? "checked" : ""}> ${esc(p(txt.controls.crossLangFleet))}</label>`,
        fPoly,
        p(c1.pointerTune),
      );
    adviceText = !fmtCfg.crossLangFleet
      ? p(txt.advice.enablePoly)
      : fmtCfg.format === "lang_pickle"
        ? p(txt.advice.noPickle)
        : fmtCfg.format === "plain_json_unvalidated"
          ? p(txt.advice.jsonTooBig)
          : !fmtCfg.stringifyBigInt
            ? p(txt.advice.needBigInt)
            : p(c5.passMission);
  } else if (m === "protobuf_avro") {
    const txt = ch5Data.missions.protobuf_avro;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesProtobufAvro(protoCfg, protoRep);
    const needTune = cpsOk && !simPassed;
    const fRoll = needTune && !protoCfg.rollingUpgrade;
    const fEng = needTune && !fRoll && protoCfg.engine !== "proto_or_avro_registry";
    const fDef = needTune && !fRoll && !fEng && !protoCfg.defaultNewFields;
    diagramHtml = protobufAvroDiagram(protoCfg, protoRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${protoRep.backwardCompatOk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.backwardCompatOk))}</small><b>${esc(p(protoRep.backwardCompatOk ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${protoRep.forwardCompatOk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.forwardCompatOk))}</small><b>${esc(p(protoRep.forwardCompatOk ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${protoRep.schemaResolved ? "ok" : "bad"}"><small>${esc(p(txt.metrics.schemaResolved))}</small><b>${esc(p(protoRep.schemaResolved ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${protoRep.payloadBytes <= 40 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.payloadBytes))}</small><b>${protoRep.payloadBytes} B</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.engine),
        "ch5pick-eng",
        schemaEngines,
        protoCfg.engine,
        (v) => p(txt.controls[`eng_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`eng_${v}_info` as keyof typeof txt.controls]),
        fEng,
      ) +
      focusWrap(
        `<label><input id="ch5-p-def" type="checkbox" ${protoCfg.defaultNewFields ? "checked" : ""}> ${esc(p(txt.controls.defaultNewFields))}</label>`,
        fDef,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch5-p-roll" type="checkbox" ${protoCfg.rollingUpgrade ? "checked" : ""}> ${esc(p(txt.controls.rollingUpgrade))}</label>`,
        fRoll,
        p(c1.pointerTune),
      );
    adviceText = !protoCfg.rollingUpgrade
      ? p(txt.advice.enableRoll)
      : protoCfg.engine === "reuse_field_tag"
        ? p(txt.advice.tagConflict)
        : protoCfg.engine === "avro_no_registry"
          ? p(txt.advice.missingWriter)
          : !protoCfg.defaultNewFields
            ? p(txt.advice.needDefault)
            : p(c5.passMission);
  } else if (m === "dataflow_db") {
    const txt = ch5Data.missions.dataflow_db;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesDataflowDb(dbCfg, dbRep);
    const needTune = cpsOk && !simPassed;
    const fMix = needTune && !dbCfg.mixedVersionWriters;
    const fMode = needTune && !fMix && dbCfg.mode !== "preserve_unknown_fields";
    const fArch = needTune && !fMix && !fMode && !dbCfg.archiveLatestSchema;
    diagramHtml = dataflowDbDiagram(dbCfg, dbRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${dbRep.lostFieldsCount === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.lostFieldsCount))}</small><b>${dbRep.lostFieldsCount}</b></div>
      <div class="metric-card ${dbRep.archiveReadable ? "ok" : "bad"}"><small>${esc(p(txt.metrics.archiveReadable))}</small><b>${esc(p(dbRep.archiveReadable ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${dbRep.zeroDowntimeRewrite ? "ok" : "bad"}"><small>${esc(p(txt.metrics.zeroDowntimeRewrite))}</small><b>${esc(p(dbRep.zeroDowntimeRewrite ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch5pick-dbm",
        dbEvolutionModes,
        dbCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch5-d-arch" type="checkbox" ${dbCfg.archiveLatestSchema ? "checked" : ""}> ${esc(p(txt.controls.archiveLatestSchema))}</label>`,
        fArch,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch5-d-mix" type="checkbox" ${dbCfg.mixedVersionWriters ? "checked" : ""}> ${esc(p(txt.controls.mixedVersionWriters))}</label>`,
        fMix,
        p(c1.pointerTune),
      );
    adviceText = !dbCfg.mixedVersionWriters
      ? p(txt.advice.enableMixed)
      : dbRep.lostFieldsCount > 0
        ? p(txt.advice.droppedFields)
        : !dbCfg.archiveLatestSchema
          ? p(txt.advice.needArchive)
          : p(c5.passMission);
  } else if (m === "services_rpc") {
    const txt = ch5Data.missions.services_rpc;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesServicesRpc(rpcCfg, rpcRep);
    const needTune = cpsOk && !simPassed;
    const fMode = needTune && rpcCfg.mode !== "rest_or_grpc_mesh";
    const fIdem = needTune && !fMode && !rpcCfg.idempotentRetryTimeout;
    const fVer = needTune && !fMode && !fIdem && !rpcCfg.versionedContract;
    diagramHtml = servicesRpcDiagram(rpcCfg, rpcRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${rpcRep.partialFailureSafe ? "ok" : "bad"}"><small>${esc(p(txt.metrics.partialFailureSafe))}</small><b>${esc(p(rpcRep.partialFailureSafe ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${rpcRep.discoveryMeshOk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.discoveryMeshOk))}</small><b>${esc(p(rpcRep.discoveryMeshOk ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${rpcRep.apiEvolutionSafe ? "ok" : "bad"}"><small>${esc(p(txt.metrics.apiEvolutionSafe))}</small><b>${esc(p(rpcRep.apiEvolutionSafe ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${rpcRep.rpcP99Ms < 60 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.rpcP99Ms))}</small><b>${rpcRep.rpcP99Ms} ms</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch5pick-rpcm",
        rpcModes,
        rpcCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch5-r-idem" type="checkbox" ${rpcCfg.idempotentRetryTimeout ? "checked" : ""}> ${esc(p(txt.controls.idempotentRetryTimeout))}</label>`,
        fIdem,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch5-r-ver" type="checkbox" ${rpcCfg.versionedContract ? "checked" : ""}> ${esc(p(txt.controls.versionedContract))}</label>`,
        fVer,
        p(c1.pointerTune),
      );
    adviceText =
      rpcCfg.mode !== "rest_or_grpc_mesh"
        ? p(txt.advice.naiveBad)
        : !rpcCfg.idempotentRetryTimeout
          ? p(txt.advice.needIdem)
          : !rpcCfg.versionedContract
            ? p(txt.advice.needVer)
            : p(c5.passMission);
  } else {
    const txt = ch5Data.missions.workflows_events;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesWorkflowsEvents(wfCfg, wfRep);
    const needTune = cpsOk && !simPassed;
    const fCrash = needTune && !wfCfg.workerCrashDrill;
    const fMode = needTune && !fCrash && wfCfg.mode !== "durable_wf_and_broker";
    const fSch = needTune && !fCrash && !fMode && !wfCfg.schemaCheckedTopic;
    diagramHtml = workflowsEventsDiagram(wfCfg, wfRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${wfRep.resumedStepsPct === 100 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.resumedStepsPct))}</small><b>${wfRep.resumedStepsPct}%</b></div>
      <div class="metric-card ${wfRep.brokerDecoupled ? "ok" : "bad"}"><small>${esc(p(txt.metrics.brokerDecoupled))}</small><b>${esc(p(wfRep.brokerDecoupled ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${wfRep.schemaSafeEvents ? "ok" : "bad"}"><small>${esc(p(txt.metrics.schemaSafeEvents))}</small><b>${esc(p(wfRep.schemaSafeEvents ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch5pick-wfm",
        asyncFlowModes,
        wfCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch5-w-sch" type="checkbox" ${wfCfg.schemaCheckedTopic ? "checked" : ""}> ${esc(p(txt.controls.schemaCheckedTopic))}</label>`,
        fSch,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch5-w-crash" type="checkbox" ${wfCfg.workerCrashDrill ? "checked" : ""}> ${esc(p(txt.controls.workerCrashDrill))}</label>`,
        fCrash,
        p(c1.pointerTune),
      );
    adviceText = !wfCfg.workerCrashDrill
      ? p(txt.advice.enableDrill)
      : wfCfg.mode !== "durable_wf_and_broker"
        ? p(txt.advice.needDurable)
        : !wfCfg.schemaCheckedTopic
          ? p(txt.advice.needSchema)
          : p(c5.passMission);
  }

  const canDeploy = simPassed && cpsOk && docked5;
  const isDeployed = world.ch5Deployments[m] !== null;
  const activeStep: 1 | 2 | 3 = !cpsOk ? 1 : !simPassed ? 2 : 3;
  const guideMsg = !cpsOk
    ? p(c1.guideAnswer).replace("{n}", String(remainingCps))
    : !simPassed
      ? p(c1.guideTune)
      : docked5
        ? p(c5.guideDeploy)
        : p(c5.guideReturn);
  const banner = nextStepBanner(activeStep, cpsOk, simPassed, isDeployed, guideMsg);
  const finalAdvice = !cpsOk
    ? p(c1.completeCheckpoints)
    : simPassed && !docked5
      ? p(c5.previewMission)
      : adviceText;
  const histRows = ch5History[m];
  const compareHtml = histRows.length
    ? `<table><thead><tr><th>${esc(p(c1.configCol))}</th><th>${esc(p(c1.statusPass))}</th></tr></thead><tbody>${histRows
        .map(
          (h) =>
            `<tr><td>${esc(h.label)}</td><td class="${h.pass ? "feedback" : "warn"}">${esc(h.summary)}</td></tr>`,
        )
        .join("")}</tbody></table>`
    : esc(p(c1.compareEmpty));
  const submitHtml =
    simPassed && cpsOk && !docked5
      ? focusWrap(btn("sail-5", esc(p(c5.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
      : focusWrap(
          btn("ch5deploy", esc(p(c5.deployMission)), "primary", !canDeploy),
          canDeploy,
          p(c1.pointerDeploy),
        );

  return `<section class="instrument">
    ${btn("ch5source", esc(sourceText) + " ↗", "reference")}
    <h1>${esc(titleText)}</h1>
    ${readButton(5, anchor)}
    <div class="wb-tabs">${tabsHtml}</div>
    ${banner}
    <p>${esc(briefText)}</p>
    <div class="topic-chips"><small class="fine">${esc(p(c1.mappedTopics))}:</small> ${topicChips}</div>
    ${renderCheckpointGroup(
      ch5MissionCheckpoints[m],
      p(c1.checkpointTitle),
      p(cpsOk ? c1.checkpointDone : c1.checkpointTodo),
      !cpsOk,
    )}
    <div class="diagram">${diagramHtml}</div>
    ${metricsHtml}
    <div id="controls">${btn("ch5sim", esc(p(c1.rerunSim)), "")}</div>
    <details open><summary>${esc(targetsText)}</summary><div id="compare">${compareHtml}</div></details>
    <details><summary>${esc(p(c1.modelTitle))}</summary><p class="fine">${esc(assumptionsText)}</p></details>
  </section><aside>
    ${controlsHtml}
    <hr>
    <b>${esc(p(c5.workbenchTitle))}</b>
    <p id="help" class="callout ${simPassed && cpsOk ? "is-ok" : "is-wrong"}"><strong>${
      simPassed && cpsOk ? "✓ " + esc(p(c1.statusPass)) : "✗ " + esc(p(c1.statusFail))
    }</strong> · ${esc(finalAdvice)}</p>
    <div id="submit">${submitHtml}</div>
  </aside>`;
}
