import ch1Data from "../../docs/ddia_game/ch1.json";
import ch12Data from "../../docs/ddia_game/ch12.json";
import {
  brokerModes,
  ch12MissionCheckpoints,
  ch12Missions,
  ch12MissionTopics,
  ch12Summary,
  faultModes,
  initialCdcImmutability,
  initialMessagingLogs,
  initialStreamFaults,
  initialStreamJoins,
  initialStreamUsesTime,
  joinModes,
  qualifiesCdcImmutability,
  qualifiesMessagingLogs,
  qualifiesStreamFaults,
  qualifiesStreamJoins,
  qualifiesStreamUsesTime,
  runStreamAudit,
  simulateCdcImmutability,
  simulateMessagingLogs,
  simulateStreamFaults,
  simulateStreamJoins,
  simulateStreamUsesTime,
  syncModes,
  timeModes,
  type BrokerMode,
  type CdcImmutabilityConfig,
  type CdcImmutabilityReport,
  type Ch12MissionId,
  type Ch12Tab,
  type FaultMode,
  type JoinMode,
  type MessagingLogsConfig,
  type MessagingLogsReport,
  type StreamAuditReport,
  type StreamFaultsConfig,
  type StreamFaultsReport,
  type StreamJoinsConfig,
  type StreamJoinsReport,
  type StreamUsesTimeConfig,
  type StreamUsesTimeReport,
  type SyncMode,
  type TimeMode,
} from "./ch12";
import {
  ch12DeployedCount,
  ch12MissionCheckpointsComplete,
  completeCh12Synthesis,
  deployCh12,
  isDockedAt,
  type World,
} from "./engine";
import {
  cdcImmutabilityDiagram,
  messagingLogsDiagram,
  streamAuditGrid,
  streamFaultsDiagram,
  streamJoinsDiagram,
  streamUsesTimeDiagram,
} from "./workbench12";
import type { Ch2RenderCtx } from "./ch2view";

export type Ch12Role = keyof typeof ch12Data.harbor.roles;

const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const btn = (action: string, label: string, style = "", disabled = false) =>
  `<button data-action="${action}" class="${style}" ${disabled ? "disabled" : ""}>${label}</button>`;

export let ch12Tab: Ch12Tab = "messaging_logs";
export let ch12Role: Ch12Role = "logs";
let msgCfg: MessagingLogsConfig = { ...initialMessagingLogs };
let cdcCfg: CdcImmutabilityConfig = { ...initialCdcImmutability };
let timeCfg: StreamUsesTimeConfig = { ...initialStreamUsesTime };
let joinCfg: StreamJoinsConfig = { ...initialStreamJoins };
let faultCfg: StreamFaultsConfig = { ...initialStreamFaults };

let msgRep: MessagingLogsReport = simulateMessagingLogs(msgCfg);
let cdcRep: CdcImmutabilityReport = simulateCdcImmutability(cdcCfg);
let timeRep: StreamUsesTimeReport = simulateStreamUsesTime(timeCfg);
let joinRep: StreamJoinsReport = simulateStreamJoins(joinCfg);
let faultRep: StreamFaultsReport = simulateStreamFaults(faultCfg);
let auditRep: StreamAuditReport = runStreamAudit({
  messaging_logs: null,
  cdc_immutability: null,
  stream_uses_time: null,
  stream_joins: null,
  stream_faults: null,
});

let ch12History: Record<Ch12MissionId, { label: string; summary: string; pass: boolean }[]> = {
  messaging_logs: [],
  cdc_immutability: [],
  stream_uses_time: [],
  stream_joins: [],
  stream_faults: [],
};

export function setCh12Tab(tab: Ch12Tab) {
  ch12Tab = tab;
}
export function setCh12Role(r: Ch12Role) {
  ch12Role = r;
}

export function resetCh12History() {
  ch12Role = "logs";
  ch12Tab = "messaging_logs";
  ch12History = {
    messaging_logs: [],
    cdc_immutability: [],
    stream_uses_time: [],
    stream_joins: [],
    stream_faults: [],
  };
}

export function syncCh12FromWorld(world: World) {
  msgCfg = { ...(world.ch12Deployments.messaging_logs ?? initialMessagingLogs) };
  cdcCfg = { ...(world.ch12Deployments.cdc_immutability ?? initialCdcImmutability) };
  timeCfg = { ...(world.ch12Deployments.stream_uses_time ?? initialStreamUsesTime) };
  joinCfg = { ...(world.ch12Deployments.stream_joins ?? initialStreamJoins) };
  faultCfg = { ...(world.ch12Deployments.stream_faults ?? initialStreamFaults) };
  msgRep = simulateMessagingLogs(msgCfg);
  cdcRep = simulateCdcImmutability(cdcCfg);
  timeRep = simulateStreamUsesTime(timeCfg);
  joinRep = simulateStreamJoins(joinCfg);
  faultRep = simulateStreamFaults(faultCfg);
  auditRep = runStreamAudit(world.ch12Deployments);
}

export function ch12AnchorForTab(tab: Ch12Tab) {
  if (tab === "messaging_logs") return "sec_stream_log";
  if (tab === "cdc_immutability") return "sec_stream_cdc";
  if (tab === "stream_uses_time") return "sec_stream_time";
  if (tab === "stream_joins") return "sec_stream_joins";
  if (tab === "stream_faults") return "sec_stream_fault_tolerance";
  return ch12Summary;
}

function pushHist(mission: Ch12MissionId, label: string, summary: string, pass: boolean) {
  ch12History[mission] = [
    { label, summary, pass },
    ...ch12History[mission].filter((item) => item.label !== label),
  ].slice(0, 4);
}

export function runCh12Simulation(tab: Ch12Tab, world: World, zh: boolean) {
  const passLbl = (ok: boolean) => ch1Data.common[ok ? "statusPass" : "statusFail"][zh ? 1 : 0];
  if (tab === "messaging_logs") {
    msgRep = simulateMessagingLogs(msgCfg);
    const ok = qualifiesMessagingLogs(msgCfg, msgRep);
    pushHist(
      tab,
      `${msgCfg.mode}${msgCfg.offsetsAndDlq ? "+dlq" : ""}`,
      `Lost/Reord ${msgRep.reorderedOrLost} · Replay ${msgRep.replayablePartitions ? "OK" : "NO"} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "cdc_immutability") {
    cdcRep = simulateCdcImmutability(cdcCfg);
    const ok = qualifiesCdcImmutability(cdcCfg, cdcRep);
    pushHist(
      tab,
      `${cdcCfg.mode}${cdcCfg.snapshotAndImmutableViews ? "+snap" : ""}`,
      `Drift ${cdcRep.divergentKeys} · Outbox ${cdcRep.schemaDecoupledOutbox ? "OK" : "NO"} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "stream_uses_time") {
    timeRep = simulateStreamUsesTime(timeCfg);
    const ok = qualifiesStreamUsesTime(timeCfg, timeRep);
    pushHist(
      tab,
      `${timeCfg.mode}${timeCfg.threeTsClockOffset ? "+3ts" : ""}`,
      `Spike ${timeRep.phantomSpikePct}% · IVM ${timeRep.ivmDeltaUpdate ? "OK" : "NO"} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "stream_joins") {
    joinRep = simulateStreamJoins(joinCfg);
    const ok = qualifiesStreamJoins(joinCfg, joinRep);
    pushHist(
      tab,
      `${joinCfg.mode}${joinCfg.windowAndScdVersion ? "+scd" : ""}`,
      `${joinRep.joinThroughputKps}k/s · SCD ${joinRep.deterministicTaxReplay ? "OK" : "NO"} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "stream_faults") {
    faultRep = simulateStreamFaults(faultCfg);
    const ok = qualifiesStreamFaults(faultCfg, faultRep);
    pushHist(
      tab,
      `${faultCfg.mode}${faultCfg.durableStateChangelog ? "+log" : ""}`,
      `Dups ${faultRep.duplicateSideEffects} · State ${faultRep.stateRebuiltCleanly ? "OK" : "NO"} · ${passLbl(ok)}`,
      ok,
    );
  } else {
    auditRep = runStreamAudit(world.ch12Deployments);
  }
}

export function handleCh12Pick(group: string, val: string, world: World, zh: boolean) {
  if (group === "brk") msgCfg.mode = val as BrokerMode;
  else if (group === "cdc") cdcCfg.mode = val as SyncMode;
  else if (group === "tim") timeCfg.mode = val as TimeMode;
  else if (group === "joi") joinCfg.mode = val as JoinMode;
  else if (group === "flt") faultCfg.mode = val as FaultMode;
  runCh12Simulation(ch12Tab, world, zh);
}

export function handleCh12Input(field: HTMLInputElement, world: World, zh: boolean) {
  if (field.id === "ch12-m-dlq") msgCfg.offsetsAndDlq = field.checked;
  if (field.id === "ch12-m-off") msgCfg.offlineConsumerReplay = field.checked;
  if (field.id === "ch12-c-snap") cdcCfg.snapshotAndImmutableViews = field.checked;
  if (field.id === "ch12-c-race") cdcCfg.concurrentUpdates = field.checked;
  if (field.id === "ch12-t-3ts") timeCfg.threeTsClockOffset = field.checked;
  if (field.id === "ch12-t-lag") timeCfg.backlogAndOfflineDevices = field.checked;
  if (field.id === "ch12-j-scd") joinCfg.windowAndScdVersion = field.checked;
  if (field.id === "ch12-j-tax") joinCfg.taxRateMidQuarterChange = field.checked;
  if (field.id === "ch12-f-log") faultCfg.durableStateChangelog = field.checked;
  if (field.id === "ch12-f-crash") faultCfg.workerCrashDuringReplay = field.checked;
  runCh12Simulation(ch12Tab, world, zh);
}

export function deployCurrentCh12(world: World) {
  if (ch12Tab === "synthesis") return false;
  const payload =
    ch12Tab === "messaging_logs"
      ? ({ mission: "messaging_logs", config: msgCfg } as const)
      : ch12Tab === "cdc_immutability"
        ? ({ mission: "cdc_immutability", config: cdcCfg } as const)
        : ch12Tab === "stream_uses_time"
          ? ({ mission: "stream_uses_time", config: timeCfg } as const)
          : ch12Tab === "stream_joins"
            ? ({ mission: "stream_joins", config: joinCfg } as const)
            : ({ mission: "stream_faults", config: faultCfg } as const);
  if (!deployCh12(world, payload)) return false;
  auditRep = runStreamAudit(world.ch12Deployments);
  const idx = ch12Missions.indexOf(ch12Tab);
  ch12Tab = idx >= 0 && idx < ch12Missions.length - 1 ? ch12Missions[idx + 1] : "synthesis";
  return true;
}

export function certifyCurrentCh12(world: World) {
  auditRep = runStreamAudit(world.ch12Deployments);
  return completeCh12Synthesis(world);
}

export function streamHarborPins(world: World, zh: boolean) {
  const list: Ch12Role[] = ["logs", "cdc", "time", "joins", "faults"];
  const dep = world.ch12Deployments;
  const statusOf = (r: Ch12Role) => {
    if (r === "logs") return dep.messaging_logs ? "Kafka + DLQ" : "UDP drop";
    if (r === "cdc") return dep.cdc_immutability ? "CDC Outbox" : "Dual write";
    if (r === "time") return dep.stream_uses_time ? "Event + IVM" : "Fake spike";
    if (r === "joins") return dep.stream_joins ? "Local SCD" : "3k/s RPC";
    return dep.stream_faults ? "Offset fence" : "Dup writes";
  };
  return list
    .map((r) => {
      const info = ch12Data.harbor.roles[r];
      return btn(
        "ch12role-" + r,
        `<b>${esc(info[zh ? 1 : 0])}</b><span>${esc(statusOf(r))}</span>`,
        `pin role ch12role-${r}` + (ch12Role === r ? " selected" : ""),
      );
    })
    .join("");
}

export function ch12RoleInfoHtml(zh: boolean) {
  const info = ch12Data.harbor.roles[ch12Role];
  return `<div class="primer" id="ch12role"><b>${esc(info[zh ? 1 : 0])}</b><p>${esc(info[zh ? 3 : 2])}</p></div>`;
}

export function renderCh12WorkbenchHtml(ctx: Ch2RenderCtx) {
  const { world, zh, entries, readButton, renderCheckpointGroup, choiceCards, focusWrap, nextStepBanner } = ctx;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const c1 = ch1Data.common;
  const c12 = ch12Data.common;
  const firstMissing = ch12Missions.find((id) => world.ch12Deployments[id] === null);

  const tabsHtml = ([...ch12Missions, "synthesis"] as Ch12Tab[])
    .map((id) => {
      const isDone = id === "synthesis" ? world.ch12SynthesisPassed : world.ch12Deployments[id] !== null;
      const lbl = p(ch12Data.tabs[id]) + (isDone ? " ✓" : "");
      const focusTab = ch12Tab === "synthesis" && id === firstMissing;
      return btn(
        "ch12tab-" + id,
        (focusTab ? "👉 " : "") + esc(lbl),
        (ch12Tab === id ? "active " : "") + (isDone ? "done " : "") + (focusTab ? "next-focus" : ""),
      );
    })
    .join("");

  const anchor = ch12AnchorForTab(ch12Tab);
  const docked12 = isDockedAt(world, 12);

  if (ch12Tab === "synthesis") {
    auditRep = runStreamAudit(world.ch12Deployments);
    const s = ch12Data.missions.synthesis;
    const allDeployed = ch12DeployedCount(world) === 5;
    const passed = auditRep.passed;
    const statusText = !allDeployed ? p(s.needAll) : passed ? p(s.passedMsg) : p(s.failedMsg);
    const synthMsg = world.ch12SynthesisPassed
      ? p(c12.guideSynthDone)
      : !allDeployed || !passed
        ? p(c12.guideSynthNeed)
        : docked12
          ? p(c12.guideSynthReady)
          : p(c12.guideReturn);
    const banner = nextStepBanner(allDeployed && passed ? 3 : 2, allDeployed, passed, world.ch12SynthesisPassed, synthMsg);
    const actionBlock = world.ch12SynthesisPassed
      ? `<p class="feedback">${esc(p(s.certified))}</p>` +
        focusWrap(btn("sail-13", esc(p(ch12Data.harbor.sailTo13)), "primary"), true, p(c1.nextStepTag))
      : passed && !docked12
        ? focusWrap(btn("sail-12", esc(p(c12.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
        : focusWrap(btn("ch12certify", esc(p(s.complete)), "primary", !(passed && docked12)), passed && docked12, p(c1.pointerCertify));
    return `<section class="instrument">
      ${btn("ch12source", esc(p(s.source)) + " ↗", "reference")}
      <h1>${esc(p(s.title))}</h1>
      ${readButton(12, ch12Summary)}
      <div class="wb-tabs">${tabsHtml}</div>
      ${banner}
      <p>${esc(p(s.brief))}</p>
      ${streamAuditGrid(auditRep, zh)}
      <div id="controls">${btn("ch12sim", esc(p(s.run)), "")}</div>
    </section><aside>
      <b>${esc(p(c12.workbenchTitle))}</b>
      <p class="callout ${passed ? "is-ok" : "is-wrong"}">${esc(statusText)}</p>
      ${actionBlock}
    </aside>`;
  }

  const m = ch12Tab;
  const cpsOk = ch12MissionCheckpointsComplete(world, m);
  const remainingCps = ch12MissionCheckpoints[m].filter((id) => !world.ch1Checkpoints.includes(id)).length;
  const topicChips = ch12MissionTopics[m]
    .map((tid) => {
      const row = entries.find((e) => e[0] === 12 && e[2] === tid);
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

  if (m === "messaging_logs") {
    const txt = ch12Data.missions.messaging_logs;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesMessagingLogs(msgCfg, msgRep);
    const needTune = cpsOk && !simPassed;
    const fOff = needTune && !msgCfg.offlineConsumerReplay;
    const fMode = needTune && !fOff && msgCfg.mode !== "partitioned_log_broker";
    const fDlq = needTune && !fOff && !fMode && !msgCfg.offsetsAndDlq;
    diagramHtml = messagingLogsDiagram(msgCfg, msgRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${msgRep.reorderedOrLost === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.lost))}</small><b>${msgRep.reorderedOrLost}</b></div>
      <div class="metric-card ${msgRep.replayablePartitions ? "ok" : "bad"}"><small>${esc(p(txt.metrics.replay))}</small><b>${esc(p(msgRep.replayablePartitions ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${msgRep.slowConsumerIsolated ? "ok" : "bad"}"><small>${esc(p(txt.metrics.iso))}</small><b>${esc(p(msgRep.slowConsumerIsolated ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch12pick-brk",
        brokerModes,
        msgCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch12-m-dlq" type="checkbox" ${msgCfg.offsetsAndDlq ? "checked" : ""}> ${esc(p(txt.controls.dlq))}</label>`,
        fDlq,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch12-m-off" type="checkbox" ${msgCfg.offlineConsumerReplay ? "checked" : ""}> ${esc(p(txt.controls.offline))}</label>`,
        fOff,
        p(c1.pointerTune),
      );
    adviceText = !msgCfg.offlineConsumerReplay
      ? p(txt.advice.enableOffline)
      : msgCfg.mode === "direct_udp_webhooks"
        ? p(txt.advice.directLoss)
        : msgCfg.mode === "amqp_load_balanced"
          ? p(txt.advice.amqpReorder)
          : !msgCfg.offsetsAndDlq
            ? p(txt.advice.needDlq)
            : p(c12.passMission);
  } else if (m === "cdc_immutability") {
    const txt = ch12Data.missions.cdc_immutability;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesCdcImmutability(cdcCfg, cdcRep);
    const needTune = cpsOk && !simPassed;
    const fRace = needTune && !cdcCfg.concurrentUpdates;
    const fMode = needTune && !fRace && cdcCfg.mode !== "cdc_outbox_compacted";
    const fSnap = needTune && !fRace && !fMode && !cdcCfg.snapshotAndImmutableViews;
    diagramHtml = cdcImmutabilityDiagram(cdcCfg, cdcRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${cdcRep.divergentKeys === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.div))}</small><b>${cdcRep.divergentKeys}</b></div>
      <div class="metric-card ${cdcRep.schemaDecoupledOutbox ? "ok" : "bad"}"><small>${esc(p(txt.metrics.outbox))}</small><b>${esc(p(cdcRep.schemaDecoupledOutbox ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${cdcRep.fullHistoryReplayOk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.views))}</small><b>${esc(p(cdcRep.fullHistoryReplayOk ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch12pick-cdc",
        syncModes,
        cdcCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch12-c-snap" type="checkbox" ${cdcCfg.snapshotAndImmutableViews ? "checked" : ""}> ${esc(p(txt.controls.snap))}</label>`,
        fSnap,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch12-c-race" type="checkbox" ${cdcCfg.concurrentUpdates ? "checked" : ""}> ${esc(p(txt.controls.race))}</label>`,
        fRace,
        p(c1.pointerTune),
      );
    adviceText = !cdcCfg.concurrentUpdates
      ? p(txt.advice.enableRace)
      : cdcCfg.mode === "app_dual_writes"
        ? p(txt.advice.dualBad)
        : cdcCfg.mode === "polling_no_snapshot"
          ? p(txt.advice.pollMiss)
          : !cdcCfg.snapshotAndImmutableViews
            ? p(txt.advice.needSnap)
            : p(c12.passMission);
  } else if (m === "stream_uses_time") {
    const txt = ch12Data.missions.stream_uses_time;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesStreamUsesTime(timeCfg, timeRep);
    const needTune = cpsOk && !simPassed;
    const fLag = needTune && !timeCfg.backlogAndOfflineDevices;
    const fMode = needTune && !fLag && timeCfg.mode !== "event_time_ivm_retract";
    const f3ts = needTune && !fLag && !fMode && !timeCfg.threeTsClockOffset;
    diagramHtml = streamUsesTimeDiagram(timeCfg, timeRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${timeRep.phantomSpikePct === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.spike))}</small><b>${timeRep.phantomSpikePct}%</b></div>
      <div class="metric-card ${timeRep.ivmDeltaUpdate ? "ok" : "bad"}"><small>${esc(p(txt.metrics.ivm))}</small><b>${esc(p(timeRep.ivmDeltaUpdate ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${timeRep.stragglerAccurate ? "ok" : "bad"}"><small>${esc(p(txt.metrics.strag))}</small><b>${esc(p(timeRep.stragglerAccurate ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch12pick-tim",
        timeModes,
        timeCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch12-t-3ts" type="checkbox" ${timeCfg.threeTsClockOffset ? "checked" : ""}> ${esc(p(txt.controls.threeTs))}</label>`,
        f3ts,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch12-t-lag" type="checkbox" ${timeCfg.backlogAndOfflineDevices ? "checked" : ""}> ${esc(p(txt.controls.backlog))}</label>`,
        fLag,
        p(c1.pointerTune),
      );
    adviceText = !timeCfg.backlogAndOfflineDevices
      ? p(txt.advice.enableBacklog)
      : timeCfg.mode === "processing_time_full_refresh"
        ? p(txt.advice.procSpike)
        : timeCfg.mode === "event_time_drop_stragglers"
          ? p(txt.advice.dropLoss)
          : !timeCfg.threeTsClockOffset
            ? p(txt.advice.needThreeTs)
            : p(c12.passMission);
  } else if (m === "stream_joins") {
    const txt = ch12Data.missions.stream_joins;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesStreamJoins(joinCfg, joinRep);
    const needTune = cpsOk && !simPassed;
    const fTax = needTune && !joinCfg.taxRateMidQuarterChange;
    const fMode = needTune && !fTax && joinCfg.mode !== "local_cdc_table_versioned";
    const fScd = needTune && !fTax && !fMode && !joinCfg.windowAndScdVersion;
    diagramHtml = streamJoinsDiagram(joinCfg, joinRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${joinRep.joinThroughputKps >= 80 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.tput))}</small><b>${joinRep.joinThroughputKps}k/s</b></div>
      <div class="metric-card ${joinRep.localStateEnriched ? "ok" : "bad"}"><small>${esc(p(txt.metrics.local))}</small><b>${esc(p(joinRep.localStateEnriched ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${joinRep.deterministicTaxReplay ? "ok" : "bad"}"><small>${esc(p(txt.metrics.det))}</small><b>${esc(p(joinRep.deterministicTaxReplay ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch12pick-joi",
        joinModes,
        joinCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch12-j-scd" type="checkbox" ${joinCfg.windowAndScdVersion ? "checked" : ""}> ${esc(p(txt.controls.scd))}</label>`,
        fScd,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch12-j-tax" type="checkbox" ${joinCfg.taxRateMidQuarterChange ? "checked" : ""}> ${esc(p(txt.controls.tax))}</label>`,
        fTax,
        p(c1.pointerTune),
      );
    adviceText = !joinCfg.taxRateMidQuarterChange
      ? p(txt.advice.enableTax)
      : joinCfg.mode === "remote_rpc_enrichment"
        ? p(txt.advice.rpcSlow)
        : joinCfg.mode === "latest_table_overwrite"
          ? p(txt.advice.overwriteWrong)
          : !joinCfg.windowAndScdVersion
            ? p(txt.advice.needScd)
            : p(c12.passMission);
  } else {
    const txt = ch12Data.missions.stream_faults;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesStreamFaults(faultCfg, faultRep);
    const needTune = cpsOk && !simPassed;
    const fCr = needTune && !faultCfg.workerCrashDuringReplay;
    const fMode = needTune && !fCr && faultCfg.mode !== "barrier_tx_idempotent_offset";
    const fLog = needTune && !fCr && !fMode && !faultCfg.durableStateChangelog;
    diagramHtml = streamFaultsDiagram(faultCfg, faultRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${faultRep.duplicateSideEffects === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.dup))}</small><b>${faultRep.duplicateSideEffects}</b></div>
      <div class="metric-card ${faultRep.stateRebuiltCleanly ? "ok" : "bad"}"><small>${esc(p(txt.metrics.state))}</small><b>${esc(p(faultRep.stateRebuiltCleanly ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${faultRep.effectivelyOnceOk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.eonce))}</small><b>${esc(p(faultRep.effectivelyOnceOk ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch12pick-flt",
        faultModes,
        faultCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch12-f-log" type="checkbox" ${faultCfg.durableStateChangelog ? "checked" : ""}> ${esc(p(txt.controls.changelog))}</label>`,
        fLog,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch12-f-crash" type="checkbox" ${faultCfg.workerCrashDuringReplay ? "checked" : ""}> ${esc(p(txt.controls.crash))}</label>`,
        fCr,
        p(c1.pointerTune),
      );
    adviceText = !faultCfg.workerCrashDuringReplay
      ? p(txt.advice.enableCrash)
      : faultCfg.mode === "at_least_once_raw_sink"
        ? p(txt.advice.rawDup)
        : faultCfg.mode === "checkpoint_only_external"
          ? p(txt.advice.chkOnly)
          : !faultCfg.durableStateChangelog
            ? p(txt.advice.needChangelog)
            : p(c12.passMission);
  }

  const canDeploy = simPassed && cpsOk && docked12;
  const isDeployed = world.ch12Deployments[m] !== null;
  const activeStep: 1 | 2 | 3 = !cpsOk ? 1 : !simPassed ? 2 : 3;
  const guideMsg = !cpsOk
    ? p(c1.guideAnswer).replace("{n}", String(remainingCps))
    : !simPassed
      ? p(c1.guideTune)
      : docked12
        ? p(c12.guideDeploy)
        : p(c12.guideReturn);
  const banner = nextStepBanner(activeStep, cpsOk, simPassed, isDeployed, guideMsg);
  const finalAdvice = !cpsOk
    ? p(c1.completeCheckpoints)
    : simPassed && !docked12
      ? p(c12.previewMission)
      : adviceText;
  const histRows = ch12History[m];
  const compareHtml = histRows.length
    ? `<table><thead><tr><th>${esc(p(c1.configCol))}</th><th>${esc(p(c1.statusPass))}</th></tr></thead><tbody>${histRows
        .map(
          (h) =>
            `<tr><td>${esc(h.label)}</td><td class="${h.pass ? "feedback" : "warn"}">${esc(h.summary)}</td></tr>`,
        )
        .join("")}</tbody></table>`
    : esc(p(c1.compareEmpty));
  const submitHtml =
    simPassed && cpsOk && !docked12
      ? focusWrap(btn("sail-12", esc(p(c12.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
      : focusWrap(
          btn("ch12deploy", esc(p(c12.deployMission)), "primary", !canDeploy),
          canDeploy,
          p(c1.pointerDeploy),
        );

  return `<section class="instrument">
    ${btn("ch12source", esc(sourceText) + " ↗", "reference")}
    <h1>${esc(titleText)}</h1>
    ${readButton(12, anchor)}
    <div class="wb-tabs">${tabsHtml}</div>
    ${banner}
    <p>${esc(briefText)}</p>
    <div class="topic-chips"><small class="fine">${esc(p(c1.mappedTopics))}:</small> ${topicChips}</div>
    ${renderCheckpointGroup(
      ch12MissionCheckpoints[m],
      p(c1.checkpointTitle),
      p(cpsOk ? c1.checkpointDone : c1.checkpointTodo),
      !cpsOk,
    )}
    <div class="diagram">${diagramHtml}</div>
    ${metricsHtml}
    <div id="controls">${btn("ch12sim", esc(p(c1.rerunSim)), "")}</div>
    <details open><summary>${esc(targetsText)}</summary><div id="compare">${compareHtml}</div></details>
    <details><summary>${esc(p(c1.modelTitle))}</summary><p class="fine">${esc(assumptionsText)}</p></details>
  </section><aside>
    ${controlsHtml}
    <hr>
    <b>${esc(p(c12.workbenchTitle))}</b>
    <p id="help" class="callout ${simPassed && cpsOk ? "is-ok" : "is-wrong"}"><strong>${
      simPassed && cpsOk ? "✓ " + esc(p(c1.statusPass)) : "✗ " + esc(p(c1.statusFail))
    }</strong> · ${esc(finalAdvice)}</p>
    <div id="submit">${submitHtml}</div>
  </aside>`;
}
