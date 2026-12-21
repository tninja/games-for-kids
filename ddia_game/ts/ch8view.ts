import ch1Data from "../../docs/ddia_game/ch1.json";
import ch8Data from "../../docs/ddia_game/ch8.json";
import {
  ch8MissionCheckpoints,
  ch8Missions,
  ch8MissionTopics,
  ch8Summary,
  distTxModes,
  initialAcidReadSnap,
  initialDistributedTx,
  initialLostUpdate,
  initialSerializable,
  initialWriteSkew,
  isolationBaseModes,
  lostUpdateModes,
  qualifiesAcidReadSnap,
  qualifiesDistributedTx,
  qualifiesLostUpdate,
  qualifiesSerializable,
  qualifiesWriteSkew,
  runTransactionAudit,
  serializableModes,
  simulateAcidReadSnap,
  simulateDistributedTx,
  simulateLostUpdate,
  simulateSerializable,
  simulateWriteSkew,
  writeSkewModes,
  type AcidReadSnapConfig,
  type AcidReadSnapReport,
  type Ch8MissionId,
  type Ch8Tab,
  type DistributedTxConfig,
  type DistributedTxReport,
  type DistTxMode,
  type IsolationBaseMode,
  type LostUpdateConfig,
  type LostUpdateMode,
  type LostUpdateReport,
  type SerializableConfig,
  type SerializableMode,
  type SerializableReport,
  type TransactionAuditReport,
  type WriteSkewConfig,
  type WriteSkewMode,
  type WriteSkewReport,
} from "./ch8";
import {
  ch8DeployedCount,
  ch8MissionCheckpointsComplete,
  completeCh8Synthesis,
  deployCh8,
  isDockedAt,
  type World,
} from "./engine";
import {
  acidReadSnapDiagram,
  distributedTxDiagram,
  lostUpdateDiagram,
  serializableDiagram,
  transactionAuditGrid,
  writeSkewDiagram,
} from "./workbench8";
import type { Ch2RenderCtx } from "./ch2view";

export type Ch8Role = keyof typeof ch8Data.harbor.roles;

const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const btn = (action: string, label: string, style = "", disabled = false) =>
  `<button data-action="${action}" class="${style}" ${disabled ? "disabled" : ""}>${label}</button>`;

export let ch8Tab: Ch8Tab = "acid_read_snap";
export let ch8Role: Ch8Role = "acid";
let acidCfg: AcidReadSnapConfig = { ...initialAcidReadSnap };
let lostCfg: LostUpdateConfig = { ...initialLostUpdate };
let skewCfg: WriteSkewConfig = { ...initialWriteSkew };
let serCfg: SerializableConfig = { ...initialSerializable };
let distCfg: DistributedTxConfig = { ...initialDistributedTx };

let acidRep: AcidReadSnapReport = simulateAcidReadSnap(acidCfg);
let lostRep: LostUpdateReport = simulateLostUpdate(lostCfg);
let skewRep: WriteSkewReport = simulateWriteSkew(skewCfg);
let serRep: SerializableReport = simulateSerializable(serCfg);
let distRep: DistributedTxReport = simulateDistributedTx(distCfg);
let auditRep: TransactionAuditReport = runTransactionAudit({
  acid_read_snap: null,
  lost_update: null,
  write_skew: null,
  serializable: null,
  distributed_tx: null,
});

let ch8History: Record<Ch8MissionId, { label: string; summary: string; pass: boolean }[]> = {
  acid_read_snap: [],
  lost_update: [],
  write_skew: [],
  serializable: [],
  distributed_tx: [],
};

export function setCh8Tab(tab: Ch8Tab) {
  ch8Tab = tab;
}
export function setCh8Role(r: Ch8Role) {
  ch8Role = r;
}

export function resetCh8History() {
  ch8Role = "acid";
  ch8Tab = "acid_read_snap";
  ch8History = {
    acid_read_snap: [],
    lost_update: [],
    write_skew: [],
    serializable: [],
    distributed_tx: [],
  };
}

export function syncCh8FromWorld(world: World) {
  acidCfg = { ...(world.ch8Deployments.acid_read_snap ?? initialAcidReadSnap) };
  lostCfg = { ...(world.ch8Deployments.lost_update ?? initialLostUpdate) };
  skewCfg = { ...(world.ch8Deployments.write_skew ?? initialWriteSkew) };
  serCfg = { ...(world.ch8Deployments.serializable ?? initialSerializable) };
  distCfg = { ...(world.ch8Deployments.distributed_tx ?? initialDistributedTx) };
  acidRep = simulateAcidReadSnap(acidCfg);
  lostRep = simulateLostUpdate(lostCfg);
  skewRep = simulateWriteSkew(skewCfg);
  serRep = simulateSerializable(serCfg);
  distRep = simulateDistributedTx(distCfg);
  auditRep = runTransactionAudit(world.ch8Deployments);
}

export function ch8AnchorForTab(tab: Ch8Tab) {
  if (tab === "acid_read_snap") return "sec_transactions_snapshot_isolation";
  if (tab === "lost_update") return "sec_transactions_lost_update";
  if (tab === "write_skew") return "sec_transactions_write_skew";
  if (tab === "serializable") return "sec_transactions_ssi";
  if (tab === "distributed_tx") return "sec_transactions_2pc";
  return ch8Summary;
}

function pushHist(m: Ch8MissionId, label: string, summary: string, pass: boolean) {
  ch8History[m] = [{ label, summary, pass }, ...ch8History[m].filter((x) => x.label !== label)].slice(0, 4);
}

export function runCh8Simulation(tab: Ch8Tab, world: World, zh: boolean) {
  const c1 = ch1Data.common;
  const passLbl = (ok: boolean) => (ok ? c1.statusPass[zh ? 1 : 0] : c1.statusFail[zh ? 1 : 0]);
  if (tab === "acid_read_snap") {
    acidRep = simulateAcidReadSnap(acidCfg);
    const ok = qualifiesAcidReadSnap(acidCfg, acidRep);
    pushHist(
      tab,
      `${acidCfg.mode}${acidCfg.retryOnAbort ? "+retry" : ""}`,
      `Dirty ${acidRep.dirtyAnomalies} · Skew ${acidRep.readSkewErrors} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "lost_update") {
    lostRep = simulateLostUpdate(lostCfg);
    const ok = qualifiesLostUpdate(lostCfg, lostRep);
    pushHist(
      tab,
      `${lostCfg.mode}${lostCfg.casRetryOrDetect ? "+CAS" : ""}`,
      `Lost ${lostRep.lostIncrements} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "write_skew") {
    skewRep = simulateWriteSkew(skewCfg);
    const ok = qualifiesWriteSkew(skewCfg, skewRep);
    pushHist(
      tab,
      `${skewCfg.mode}${skewCfg.guardPhantoms ? "+phantom" : ""}`,
      `Skew ${skewRep.invariantViolations} · Ph ${skewRep.phantomBreaches} · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "serializable") {
    serRep = simulateSerializable(serCfg);
    const ok = qualifiesSerializable(serCfg, serRep);
    pushHist(
      tab,
      `${serCfg.mode}${serCfg.shortTransactions ? "+short" : ""}`,
      `P99 ${serRep.readP99Ms}ms · Ab ${serRep.deadlockAbortsPct}% · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "distributed_tx") {
    distRep = simulateDistributedTx(distCfg);
    const ok = qualifiesDistributedTx(distCfg, distRep);
    pushHist(
      tab,
      `${distCfg.mode}${distCfg.idempotencyKey ? "+idem" : ""}`,
      `Lock ${distRep.inDoubtLockedRows} · Dup ${distRep.duplicateSideEffects} · ${passLbl(ok)}`,
      ok,
    );
  } else {
    auditRep = runTransactionAudit(world.ch8Deployments);
  }
}

export function handleCh8Pick(group: string, val: string, world: World, zh: boolean) {
  if (group === "iso") acidCfg.mode = val as IsolationBaseMode;
  else if (group === "lu") lostCfg.mode = val as LostUpdateMode;
  else if (group === "ws") skewCfg.mode = val as WriteSkewMode;
  else if (group === "ser") serCfg.mode = val as SerializableMode;
  else if (group === "dist") distCfg.mode = val as DistTxMode;
  runCh8Simulation(ch8Tab, world, zh);
}

export function handleCh8Input(field: HTMLInputElement, world: World, zh: boolean) {
  if (field.id === "ch8-a-retry") acidCfg.retryOnAbort = field.checked;
  if (field.id === "ch8-a-back") acidCfg.liveBackupScan = field.checked;
  if (field.id === "ch8-l-cas") lostCfg.casRetryOrDetect = field.checked;
  if (field.id === "ch8-l-conc") lostCfg.concurrentWriters = field.checked;
  if (field.id === "ch8-w-ph") skewCfg.guardPhantoms = field.checked;
  if (field.id === "ch8-w-claim") skewCfg.concurrentClaim = field.checked;
  if (field.id === "ch8-s-short") serCfg.shortTransactions = field.checked;
  if (field.id === "ch8-s-mix") serCfg.mixedReadWrite = field.checked;
  if (field.id === "ch8-d-idem") distCfg.idempotencyKey = field.checked;
  if (field.id === "ch8-d-crash") distCfg.coordinatorCrash = field.checked;
  runCh8Simulation(ch8Tab, world, zh);
}

export function deployCurrentCh8(world: World) {
  if (ch8Tab === "synthesis") return false;
  const payload =
    ch8Tab === "acid_read_snap"
      ? ({ mission: "acid_read_snap", config: acidCfg } as const)
      : ch8Tab === "lost_update"
        ? ({ mission: "lost_update", config: lostCfg } as const)
        : ch8Tab === "write_skew"
          ? ({ mission: "write_skew", config: skewCfg } as const)
          : ch8Tab === "serializable"
            ? ({ mission: "serializable", config: serCfg } as const)
            : ({ mission: "distributed_tx", config: distCfg } as const);
  if (!deployCh8(world, payload)) return false;
  auditRep = runTransactionAudit(world.ch8Deployments);
  const idx = ch8Missions.indexOf(ch8Tab);
  ch8Tab = idx >= 0 && idx < ch8Missions.length - 1 ? ch8Missions[idx + 1] : "synthesis";
  return true;
}

export function certifyCurrentCh8(world: World) {
  auditRep = runTransactionAudit(world.ch8Deployments);
  return completeCh8Synthesis(world);
}

export function isolationHarborPins(world: World, zh: boolean) {
  const list: Ch8Role[] = ["acid", "lost", "skew", "ssi", "dist"];
  const dep = world.ch8Deployments;
  const statusOf = (r: Ch8Role) => {
    if (r === "acid") return dep.acid_read_snap ? "MVCC OK" : "Dirty";
    if (r === "lost") return dep.lost_update ? "Atomic" : "RMW race";
    if (r === "skew") return dep.write_skew ? "No skew" : "0 pilots";
    if (r === "ssi") return dep.serializable ? "SSI OK" : "2PL wait";
    return dep.distributed_tx ? "Outbox" : "XA lock";
  };
  return list
    .map((r) => {
      const info = ch8Data.harbor.roles[r];
      return btn(
        "ch8role-" + r,
        `<b>${esc(info[zh ? 1 : 0])}</b><span>${esc(statusOf(r))}</span>`,
        `pin role ch8role-${r}` + (ch8Role === r ? " selected" : ""),
      );
    })
    .join("");
}

export function ch8RoleInfoHtml(zh: boolean) {
  const info = ch8Data.harbor.roles[ch8Role];
  return `<div class="primer" id="ch8role"><b>${esc(info[zh ? 1 : 0])}</b><p>${esc(info[zh ? 3 : 2])}</p></div>`;
}

export function renderCh8WorkbenchHtml(ctx: Ch2RenderCtx) {
  const { world, zh, entries, readButton, renderCheckpointGroup, choiceCards, focusWrap, nextStepBanner } = ctx;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const c1 = ch1Data.common;
  const c8 = ch8Data.common;
  const firstMissing = ch8Missions.find((id) => world.ch8Deployments[id] === null);

  const tabsHtml = ([...ch8Missions, "synthesis"] as Ch8Tab[])
    .map((id) => {
      const isDone = id === "synthesis" ? world.ch8SynthesisPassed : world.ch8Deployments[id] !== null;
      const lbl = p(ch8Data.tabs[id]) + (isDone ? " ✓" : "");
      const focusTab = ch8Tab === "synthesis" && id === firstMissing;
      return btn(
        "ch8tab-" + id,
        (focusTab ? "👉 " : "") + esc(lbl),
        (ch8Tab === id ? "active " : "") + (isDone ? "done " : "") + (focusTab ? "next-focus" : ""),
      );
    })
    .join("");

  const anchor = ch8AnchorForTab(ch8Tab);
  const docked8 = isDockedAt(world, 8);

  if (ch8Tab === "synthesis") {
    auditRep = runTransactionAudit(world.ch8Deployments);
    const s = ch8Data.missions.synthesis;
    const allDeployed = ch8DeployedCount(world) === 5;
    const passed = auditRep.passed;
    const statusText = !allDeployed ? p(s.needAll) : passed ? p(s.passedMsg) : p(s.failedMsg);
    const synthMsg = world.ch8SynthesisPassed
      ? p(c8.guideSynthDone)
      : !allDeployed || !passed
        ? p(c8.guideSynthNeed)
        : docked8
          ? p(c8.guideSynthReady)
          : p(c8.guideReturn);
    const banner = nextStepBanner(
      allDeployed && passed ? 3 : 2,
      allDeployed,
      passed,
      world.ch8SynthesisPassed,
      synthMsg,
    );
    const actionBlock = world.ch8SynthesisPassed
      ? `<p class="feedback">${esc(p(s.certified))}</p>` +
        focusWrap(btn("review", esc(p(c1.nextStepTag)), "primary"), false, "")
      : passed && !docked8
        ? focusWrap(btn("sail-8", esc(p(c8.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
        : focusWrap(
            btn("ch8certify", esc(p(s.complete)), "primary", !(passed && docked8)),
            passed && docked8,
            p(c1.pointerCertify),
          );
    return `<section class="instrument">
      ${btn("ch8source", esc(p(s.source)) + " ↗", "reference")}
      <h1>${esc(p(s.title))}</h1>
      ${readButton(8, ch8Summary)}
      <div class="wb-tabs">${tabsHtml}</div>
      ${banner}
      <p>${esc(p(s.brief))}</p>
      ${transactionAuditGrid(auditRep, zh)}
      <div id="controls">${btn("ch8sim", esc(p(s.run)), "")}</div>
    </section><aside>
      <b>${esc(p(c8.workbenchTitle))}</b>
      <p class="callout ${passed ? "is-ok" : "is-wrong"}">${esc(statusText)}</p>
      ${actionBlock}
    </aside>`;
  }

  const m = ch8Tab;
  const cpsOk = ch8MissionCheckpointsComplete(world, m);
  const remainingCps = ch8MissionCheckpoints[m].filter((id) => !world.ch1Checkpoints.includes(id)).length;
  const topicChips = ch8MissionTopics[m]
    .map((tid) => {
      const row = entries.find((e) => e[0] === 8 && e[2] === tid);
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

  if (m === "acid_read_snap") {
    const txt = ch8Data.missions.acid_read_snap;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesAcidReadSnap(acidCfg, acidRep);
    const needTune = cpsOk && !simPassed;
    const fBack = needTune && !acidCfg.liveBackupScan;
    const fMode = needTune && !fBack && acidCfg.mode !== "snapshot_mvcc";
    const fRet = needTune && !fBack && !fMode && !acidCfg.retryOnAbort;
    diagramHtml = acidReadSnapDiagram(acidCfg, acidRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${acidRep.dirtyAnomalies === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.dirtyAnomalies))}</small><b>${acidRep.dirtyAnomalies}</b></div>
      <div class="metric-card ${acidRep.readSkewErrors === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.readSkewErrors))}</small><b>${acidRep.readSkewErrors}</b></div>
      <div class="metric-card ${!acidRep.readerBlocksWriter ? "ok" : "bad"}"><small>${esc(p(txt.metrics.readerBlocksWriter))}</small><b>${esc(p(acidRep.readerBlocksWriter ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${acidRep.safeAbortHandling ? "ok" : "bad"}"><small>${esc(p(txt.metrics.safeAbortHandling))}</small><b>${esc(p(acidRep.safeAbortHandling ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch8pick-iso",
        isolationBaseModes,
        acidCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch8-a-retry" type="checkbox" ${acidCfg.retryOnAbort ? "checked" : ""}> ${esc(p(txt.controls.retryOnAbort))}</label>`,
        fRet,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch8-a-back" type="checkbox" ${acidCfg.liveBackupScan ? "checked" : ""}> ${esc(p(txt.controls.liveBackupScan))}</label>`,
        fBack,
        p(c1.pointerTune),
      );
    adviceText = !acidCfg.liveBackupScan
      ? p(txt.advice.enableBackup)
      : acidRep.dirtyAnomalies > 0
        ? p(txt.advice.dirtyBad)
        : acidRep.readSkewErrors > 0
          ? p(txt.advice.skewBad)
          : !acidCfg.retryOnAbort
            ? p(txt.advice.needRetry)
            : p(c8.passMission);
  } else if (m === "lost_update") {
    const txt = ch8Data.missions.lost_update;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesLostUpdate(lostCfg, lostRep);
    const needTune = cpsOk && !simPassed;
    const fConc = needTune && !lostCfg.concurrentWriters;
    const fMode = needTune && !fConc && lostCfg.mode !== "atomic_or_for_update";
    const fCas = needTune && !fConc && !fMode && !lostCfg.casRetryOrDetect;
    diagramHtml = lostUpdateDiagram(lostCfg, lostRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${lostRep.lostIncrements === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.lostIncrements))}</small><b>${lostRep.lostIncrements}</b></div>
      <div class="metric-card ${lostRep.finalBalanceMatch ? "ok" : "bad"}"><small>${esc(p(txt.metrics.finalBalanceMatch))}</small><b>${esc(p(lostRep.finalBalanceMatch ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${lostRep.writeP99Ms < 40 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.writeP99Ms))}</small><b>${lostRep.writeP99Ms} ms</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch8pick-lu",
        lostUpdateModes,
        lostCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch8-l-cas" type="checkbox" ${lostCfg.casRetryOrDetect ? "checked" : ""}> ${esc(p(txt.controls.casRetryOrDetect))}</label>`,
        fCas,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch8-l-conc" type="checkbox" ${lostCfg.concurrentWriters ? "checked" : ""}> ${esc(p(txt.controls.concurrentWriters))}</label>`,
        fConc,
        p(c1.pointerTune),
      );
    adviceText = !lostCfg.concurrentWriters
      ? p(txt.advice.enableConc)
      : lostCfg.mode === "naive_rmw"
        ? p(txt.advice.naiveBad)
        : !lostCfg.casRetryOrDetect
          ? p(txt.advice.needCas)
          : p(c8.passMission);
  } else if (m === "write_skew") {
    const txt = ch8Data.missions.write_skew;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesWriteSkew(skewCfg, skewRep);
    const needTune = cpsOk && !simPassed;
    const fCl = needTune && !skewCfg.concurrentClaim;
    const fMode = needTune && !fCl && skewCfg.mode !== "for_update_or_serializable";
    const fPh = needTune && !fCl && !fMode && !skewCfg.guardPhantoms;
    diagramHtml = writeSkewDiagram(skewCfg, skewRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${skewRep.invariantViolations === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.invariantViolations))}</small><b>${skewRep.invariantViolations}</b></div>
      <div class="metric-card ${skewRep.phantomBreaches === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.phantomBreaches))}</small><b>${skewRep.phantomBreaches}</b></div>
      <div class="metric-card ${skewRep.minPilotsKept ? "ok" : "bad"}"><small>${esc(p(txt.metrics.minPilotsKept))}</small><b>${esc(p(skewRep.minPilotsKept ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch8pick-ws",
        writeSkewModes,
        skewCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch8-w-ph" type="checkbox" ${skewCfg.guardPhantoms ? "checked" : ""}> ${esc(p(txt.controls.guardPhantoms))}</label>`,
        fPh,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch8-w-claim" type="checkbox" ${skewCfg.concurrentClaim ? "checked" : ""}> ${esc(p(txt.controls.concurrentClaim))}</label>`,
        fCl,
        p(c1.pointerTune),
      );
    adviceText = !skewCfg.concurrentClaim
      ? p(txt.advice.enableClaim)
      : skewCfg.mode === "snapshot_only"
        ? p(txt.advice.siFails)
        : !skewCfg.guardPhantoms
          ? p(txt.advice.phantomLeft)
          : p(c8.passMission);
  } else if (m === "serializable") {
    const txt = ch8Data.missions.serializable;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesSerializable(serCfg, serRep);
    const needTune = cpsOk && !simPassed;
    const fMix = needTune && !serCfg.mixedReadWrite;
    const fMode = needTune && !fMix && serCfg.mode !== "ssi_optimistic";
    const fSh = needTune && !fMix && !fMode && !serCfg.shortTransactions;
    diagramHtml = serializableDiagram(serCfg, serRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${serRep.serializableOk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.serializableOk))}</small><b>${esc(p(serRep.serializableOk ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${serRep.readP99Ms < 50 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.readP99Ms))}</small><b>${serRep.readP99Ms} ms</b></div>
      <div class="metric-card ${serRep.deadlockAbortsPct <= 5 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.deadlockAbortsPct))}</small><b>${serRep.deadlockAbortsPct}%</b></div>
      <div class="metric-card ${serRep.nonBlockingReads ? "ok" : "bad"}"><small>${esc(p(txt.metrics.nonBlockingReads))}</small><b>${esc(p(serRep.nonBlockingReads ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch8pick-ser",
        serializableModes,
        serCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch8-s-short" type="checkbox" ${serCfg.shortTransactions ? "checked" : ""}> ${esc(p(txt.controls.shortTransactions))}</label>`,
        fSh,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch8-s-mix" type="checkbox" ${serCfg.mixedReadWrite ? "checked" : ""}> ${esc(p(txt.controls.mixedReadWrite))}</label>`,
        fMix,
        p(c1.pointerTune),
      );
    adviceText = !serCfg.mixedReadWrite
      ? p(txt.advice.enableMix)
      : serCfg.mode === "actual_serial_slow_io"
        ? p(txt.advice.serialSlow)
        : serCfg.mode === "two_phase_locking"
          ? p(txt.advice.twoPlBlocks)
          : !serCfg.shortTransactions
            ? p(txt.advice.shortenTx)
            : p(c8.passMission);
  } else {
    const txt = ch8Data.missions.distributed_tx;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesDistributedTx(distCfg, distRep);
    const needTune = cpsOk && !simPassed;
    const fCr = needTune && !distCfg.coordinatorCrash;
    const fMode = needTune && !fCr && distCfg.mode !== "outbox_idempotent";
    const fId = needTune && !fCr && !fMode && !distCfg.idempotencyKey;
    diagramHtml = distributedTxDiagram(distCfg, distRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${distRep.inDoubtLockedRows === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.inDoubtLockedRows))}</small><b>${distRep.inDoubtLockedRows}</b></div>
      <div class="metric-card ${distRep.duplicateSideEffects === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.duplicateSideEffects))}</small><b>${distRep.duplicateSideEffects}</b></div>
      <div class="metric-card ${!distRep.partialInconsistency ? "ok" : "bad"}"><small>${esc(p(txt.metrics.partialInconsistency))}</small><b>${esc(p(distRep.partialInconsistency ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${distRep.exactlyOnceEffect ? "ok" : "bad"}"><small>${esc(p(txt.metrics.exactlyOnceEffect))}</small><b>${esc(p(distRep.exactlyOnceEffect ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch8pick-dist",
        distTxModes,
        distCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch8-d-idem" type="checkbox" ${distCfg.idempotencyKey ? "checked" : ""}> ${esc(p(txt.controls.idempotencyKey))}</label>`,
        fId,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch8-d-crash" type="checkbox" ${distCfg.coordinatorCrash ? "checked" : ""}> ${esc(p(txt.controls.coordinatorCrash))}</label>`,
        fCr,
        p(c1.pointerTune),
      );
    adviceText = !distCfg.coordinatorCrash
      ? p(txt.advice.enableCrash)
      : distCfg.mode === "uncoordinated_dual_write"
        ? p(txt.advice.dualBad)
        : distCfg.mode === "xa_2pc_cross_system"
          ? p(txt.advice.xaStuck)
          : !distCfg.idempotencyKey
            ? p(txt.advice.needIdem)
            : p(c8.passMission);
  }

  const canDeploy = simPassed && cpsOk && docked8;
  const isDeployed = world.ch8Deployments[m] !== null;
  const activeStep: 1 | 2 | 3 = !cpsOk ? 1 : !simPassed ? 2 : 3;
  const guideMsg = !cpsOk
    ? p(c1.guideAnswer).replace("{n}", String(remainingCps))
    : !simPassed
      ? p(c1.guideTune)
      : docked8
        ? p(c8.guideDeploy)
        : p(c8.guideReturn);
  const banner = nextStepBanner(activeStep, cpsOk, simPassed, isDeployed, guideMsg);
  const finalAdvice = !cpsOk
    ? p(c1.completeCheckpoints)
    : simPassed && !docked8
      ? p(c8.previewMission)
      : adviceText;
  const histRows = ch8History[m];
  const compareHtml = histRows.length
    ? `<table><thead><tr><th>${esc(p(c1.configCol))}</th><th>${esc(p(c1.statusPass))}</th></tr></thead><tbody>${histRows
        .map(
          (h) =>
            `<tr><td>${esc(h.label)}</td><td class="${h.pass ? "feedback" : "warn"}">${esc(h.summary)}</td></tr>`,
        )
        .join("")}</tbody></table>`
    : esc(p(c1.compareEmpty));
  const submitHtml =
    simPassed && cpsOk && !docked8
      ? focusWrap(btn("sail-8", esc(p(c8.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
      : focusWrap(
          btn("ch8deploy", esc(p(c8.deployMission)), "primary", !canDeploy),
          canDeploy,
          p(c1.pointerDeploy),
        );

  return `<section class="instrument">
    ${btn("ch8source", esc(sourceText) + " ↗", "reference")}
    <h1>${esc(titleText)}</h1>
    ${readButton(8, anchor)}
    <div class="wb-tabs">${tabsHtml}</div>
    ${banner}
    <p>${esc(briefText)}</p>
    <div class="topic-chips"><small class="fine">${esc(p(c1.mappedTopics))}:</small> ${topicChips}</div>
    ${renderCheckpointGroup(
      ch8MissionCheckpoints[m],
      p(c1.checkpointTitle),
      p(cpsOk ? c1.checkpointDone : c1.checkpointTodo),
      !cpsOk,
    )}
    <div class="diagram">${diagramHtml}</div>
    ${metricsHtml}
    <div id="controls">${btn("ch8sim", esc(p(c1.rerunSim)), "")}</div>
    <details open><summary>${esc(targetsText)}</summary><div id="compare">${compareHtml}</div></details>
    <details><summary>${esc(p(c1.modelTitle))}</summary><p class="fine">${esc(assumptionsText)}</p></details>
  </section><aside>
    ${controlsHtml}
    <hr>
    <b>${esc(p(c8.workbenchTitle))}</b>
    <p id="help" class="callout ${simPassed && cpsOk ? "is-ok" : "is-wrong"}"><strong>${
      simPassed && cpsOk ? "✓ " + esc(p(c1.statusPass)) : "✗ " + esc(p(c1.statusFail))
    }</strong> · ${esc(finalAdvice)}</p>
    <div id="submit">${submitHtml}</div>
  </aside>`;
}
