import ch1Data from "../../docs/ddia_game/ch1.json";
import ch7Data from "../../docs/ddia_game/ch7.json";
import {
  ch7MissionCheckpoints,
  ch7Missions,
  ch7MissionTopics,
  ch7Summary,
  initialHashRebalance,
  initialRangeTenant,
  initialRouting,
  initialSecondaryIdx,
  qualifiesHashRebalance,
  qualifiesRangeTenant,
  qualifiesRouting,
  qualifiesSecondaryIdx,
  rangeKeyModes,
  rebalanceModes,
  routingModes,
  runShardingAudit,
  secIdxModes,
  simulateHashRebalance,
  simulateRangeTenant,
  simulateRouting,
  simulateSecondaryIdx,
  type Ch7MissionId,
  type Ch7Tab,
  type HashRebalanceConfig,
  type HashRebalanceReport,
  type RangeKeyMode,
  type RangeTenantConfig,
  type RangeTenantReport,
  type RebalanceMode,
  type RoutingConfig,
  type RoutingMode,
  type RoutingReport,
  type SecIdxMode,
  type SecondaryIdxConfig,
  type SecondaryIdxReport,
  type ShardingAuditReport,
} from "./ch7";
import {
  ch7DeployedCount,
  ch7MissionCheckpointsComplete,
  completeCh7Synthesis,
  deployCh7,
  isDockedAt,
  type World,
} from "./engine";
import {
  hashRebalanceDiagram,
  rangeTenantDiagram,
  routingDiagram,
  secondaryIdxDiagram,
  shardingAuditGrid,
} from "./workbench7";
import type { Ch2RenderCtx } from "./ch2view";

export type Ch7Role = keyof typeof ch7Data.harbor.roles;

const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const btn = (action: string, label: string, style = "", disabled = false) =>
  `<button data-action="${action}" class="${style}" ${disabled ? "disabled" : ""}>${label}</button>`;

export let ch7Tab: Ch7Tab = "range_tenant";
export let ch7Role: Ch7Role = "range";
let rangeCfg: RangeTenantConfig = { ...initialRangeTenant };
let rebalCfg: HashRebalanceConfig = { ...initialHashRebalance };
let routeCfg: RoutingConfig = { ...initialRouting };
let secCfg: SecondaryIdxConfig = { ...initialSecondaryIdx };

let rangeRep: RangeTenantReport = simulateRangeTenant(rangeCfg);
let rebalRep: HashRebalanceReport = simulateHashRebalance(rebalCfg);
let routeRep: RoutingReport = simulateRouting(routeCfg);
let secRep: SecondaryIdxReport = simulateSecondaryIdx(secCfg);
let auditRep: ShardingAuditReport = runShardingAudit({
  range_tenant: null,
  hash_rebalance: null,
  routing: null,
  secondary_idx: null,
});

let ch7History: Record<Ch7MissionId, { label: string; summary: string; pass: boolean }[]> = {
  range_tenant: [],
  hash_rebalance: [],
  routing: [],
  secondary_idx: [],
};

export function setCh7Tab(tab: Ch7Tab) {
  ch7Tab = tab;
}
export function setCh7Role(r: Ch7Role) {
  ch7Role = r;
}

export function resetCh7History() {
  ch7Role = "range";
  ch7Tab = "range_tenant";
  ch7History = {
    range_tenant: [],
    hash_rebalance: [],
    routing: [],
    secondary_idx: [],
  };
}

export function syncCh7FromWorld(world: World) {
  rangeCfg = { ...(world.ch7Deployments.range_tenant ?? initialRangeTenant) };
  rebalCfg = { ...(world.ch7Deployments.hash_rebalance ?? initialHashRebalance) };
  routeCfg = { ...(world.ch7Deployments.routing ?? initialRouting) };
  secCfg = { ...(world.ch7Deployments.secondary_idx ?? initialSecondaryIdx) };
  rangeRep = simulateRangeTenant(rangeCfg);
  rebalRep = simulateHashRebalance(rebalCfg);
  routeRep = simulateRouting(routeCfg);
  secRep = simulateSecondaryIdx(secCfg);
  auditRep = runShardingAudit(world.ch7Deployments);
}

export function ch7AnchorForTab(tab: Ch7Tab) {
  if (tab === "range_tenant") return "sec_sharding_key_range";
  if (tab === "hash_rebalance") return "sec_sharding_hash";
  if (tab === "routing") return "sec_sharding_routing";
  if (tab === "secondary_idx") return "sec_sharding_secondary_indexes";
  return ch7Summary;
}

function pushHist(m: Ch7MissionId, label: string, summary: string, pass: boolean) {
  ch7History[m] = [{ label, summary, pass }, ...ch7History[m].filter((x) => x.label !== label)].slice(0, 4);
}

export function runCh7Simulation(tab: Ch7Tab, world: World, zh: boolean) {
  const c1 = ch1Data.common;
  const passLbl = (ok: boolean) => (ok ? c1.statusPass[zh ? 1 : 0] : c1.statusFail[zh ? 1 : 0]);
  if (tab === "range_tenant") {
    rangeRep = simulateRangeTenant(rangeCfg);
    const ok = qualifiesRangeTenant(rangeCfg, rangeRep);
    pushHist(
      tab,
      `${rangeCfg.keyMode}${rangeCfg.saltHotKeys ? "+salt" : ""}`,
      `Hot ${rangeRep.hottestShardPct}% · ${rangeRep.writeP99Ms}ms · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "hash_rebalance") {
    rebalRep = simulateHashRebalance(rebalCfg);
    const ok = qualifiesHashRebalance(rebalCfg, rebalRep);
    pushHist(
      tab,
      `${rebalCfg.mode}${rebalCfg.humanApproval ? "+approve" : ""}`,
      `Moved ${rebalRep.keysMovedPct}% · ${rebalRep.rebalanceMinutes}m · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "routing") {
    routeRep = simulateRouting(routeCfg);
    const ok = qualifiesRouting(routeCfg, routeRep);
    pushHist(
      tab,
      `${routeCfg.mode}${routeCfg.watchMetadata ? "+watch" : ""}`,
      `Err ${routeRep.misroutedPct}% · ${routeRep.lookupP99Ms}ms · ${passLbl(ok)}`,
      ok,
    );
  } else if (tab === "secondary_idx") {
    secRep = simulateSecondaryIdx(secCfg);
    const ok = qualifiesSecondaryIdx(secCfg, secRep);
    pushHist(
      tab,
      secCfg.mode,
      `R ${secRep.readP99Ms}ms · W ${secRep.writeP99Ms}ms · ${passLbl(ok)}`,
      ok,
    );
  } else {
    auditRep = runShardingAudit(world.ch7Deployments);
  }
}

export function handleCh7Pick(group: string, val: string, world: World, zh: boolean) {
  if (group === "rkey") rangeCfg.keyMode = val as RangeKeyMode;
  else if (group === "reb") rebalCfg.mode = val as RebalanceMode;
  else if (group === "rt") routeCfg.mode = val as RoutingMode;
  else if (group === "sidx") secCfg.mode = val as SecIdxMode;
  runCh7Simulation(ch7Tab, world, zh);
}

export function handleCh7Input(field: HTMLInputElement, world: World, zh: boolean) {
  if (field.id === "ch7-r-salt") rangeCfg.saltHotKeys = field.checked;
  if (field.id === "ch7-r-skew") rangeCfg.celebritySkew = field.checked;
  if (field.id === "ch7-h-appr") rebalCfg.humanApproval = field.checked;
  if (field.id === "ch7-h-scale") rebalCfg.scaleCluster = field.checked;
  if (field.id === "ch7-t-watch") routeCfg.watchMetadata = field.checked;
  if (field.id === "ch7-t-rebal") routeCfg.rebalanceInFlight = field.checked;
  if (field.id === "ch7-s-read") secCfg.readHeavySecondary = field.checked;
  runCh7Simulation(ch7Tab, world, zh);
}

export function deployCurrentCh7(world: World) {
  if (ch7Tab === "synthesis") return false;
  const payload =
    ch7Tab === "range_tenant"
      ? ({ mission: "range_tenant", config: rangeCfg } as const)
      : ch7Tab === "hash_rebalance"
        ? ({ mission: "hash_rebalance", config: rebalCfg } as const)
        : ch7Tab === "routing"
          ? ({ mission: "routing", config: routeCfg } as const)
          : ({ mission: "secondary_idx", config: secCfg } as const);
  if (!deployCh7(world, payload)) return false;
  auditRep = runShardingAudit(world.ch7Deployments);
  const idx = ch7Missions.indexOf(ch7Tab);
  ch7Tab = idx >= 0 && idx < ch7Missions.length - 1 ? ch7Missions[idx + 1] : "synthesis";
  return true;
}

export function certifyCurrentCh7(world: World) {
  auditRep = runShardingAudit(world.ch7Deployments);
  return completeCh7Synthesis(world);
}

export function shardHarborPins(world: World, zh: boolean) {
  const list: Ch7Role[] = ["range", "rebal", "route", "idx"];
  const dep = world.ch7Deployments;
  const statusOf = (r: Ch7Role) => {
    if (r === "range") return dep.range_tenant ? "Salted OK" : "Hotspot";
    if (r === "rebal") return dep.hash_rebalance ? "9% move" : "mod N";
    if (r === "route") return dep.routing ? "ZK Watch" : "Static";
    return dep.secondary_idx ? "Global GSI" : "Scatter";
  };
  return list
    .map((r) => {
      const info = ch7Data.harbor.roles[r];
      return btn(
        "ch7role-" + r,
        `<b>${esc(info[zh ? 1 : 0])}</b><span>${esc(statusOf(r))}</span>`,
        `pin role ch7role-${r}` + (ch7Role === r ? " selected" : ""),
      );
    })
    .join("");
}

export function ch7RoleInfoHtml(zh: boolean) {
  const info = ch7Data.harbor.roles[ch7Role];
  return `<div class="primer" id="ch7role"><b>${esc(info[zh ? 1 : 0])}</b><p>${esc(info[zh ? 3 : 2])}</p></div>`;
}

export function renderCh7WorkbenchHtml(ctx: Ch2RenderCtx) {
  const { world, zh, entries, readButton, renderCheckpointGroup, choiceCards, focusWrap, nextStepBanner } = ctx;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const c1 = ch1Data.common;
  const c7 = ch7Data.common;
  const firstMissing = ch7Missions.find((id) => world.ch7Deployments[id] === null);

  const tabsHtml = ([...ch7Missions, "synthesis"] as Ch7Tab[])
    .map((id) => {
      const isDone = id === "synthesis" ? world.ch7SynthesisPassed : world.ch7Deployments[id] !== null;
      const lbl = p(ch7Data.tabs[id]) + (isDone ? " ✓" : "");
      const focusTab = ch7Tab === "synthesis" && id === firstMissing;
      return btn(
        "ch7tab-" + id,
        (focusTab ? "👉 " : "") + esc(lbl),
        (ch7Tab === id ? "active " : "") + (isDone ? "done " : "") + (focusTab ? "next-focus" : ""),
      );
    })
    .join("");

  const anchor = ch7AnchorForTab(ch7Tab);
  const docked7 = isDockedAt(world, 7);

  if (ch7Tab === "synthesis") {
    auditRep = runShardingAudit(world.ch7Deployments);
    const s = ch7Data.missions.synthesis;
    const allDeployed = ch7DeployedCount(world) === 4;
    const passed = auditRep.passed;
    const statusText = !allDeployed ? p(s.needAll) : passed ? p(s.passedMsg) : p(s.failedMsg);
    const synthMsg = world.ch7SynthesisPassed
      ? p(c7.guideSynthDone)
      : !allDeployed || !passed
        ? p(c7.guideSynthNeed)
        : docked7
          ? p(c7.guideSynthReady)
          : p(c7.guideReturn);
    const banner = nextStepBanner(
      allDeployed && passed ? 3 : 2,
      allDeployed,
      passed,
      world.ch7SynthesisPassed,
      synthMsg,
    );
    const actionBlock = world.ch7SynthesisPassed
      ? `<p class="feedback">${esc(p(s.certified))}</p>` +
        focusWrap(btn("review", esc(p(c1.nextStepTag)), "primary"), false, "")
      : passed && !docked7
        ? focusWrap(btn("sail-7", esc(p(c7.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
        : focusWrap(
            btn("ch7certify", esc(p(s.complete)), "primary", !(passed && docked7)),
            passed && docked7,
            p(c1.pointerCertify),
          );
    return `<section class="instrument">
      ${btn("ch7source", esc(p(s.source)) + " ↗", "reference")}
      <h1>${esc(p(s.title))}</h1>
      ${readButton(7, ch7Summary)}
      <div class="wb-tabs">${tabsHtml}</div>
      ${banner}
      <p>${esc(p(s.brief))}</p>
      ${shardingAuditGrid(auditRep, zh)}
      <div id="controls">${btn("ch7sim", esc(p(s.run)), "")}</div>
    </section><aside>
      <b>${esc(p(c7.workbenchTitle))}</b>
      <p class="callout ${passed ? "is-ok" : "is-wrong"}">${esc(statusText)}</p>
      ${actionBlock}
    </aside>`;
  }

  const m = ch7Tab;
  const cpsOk = ch7MissionCheckpointsComplete(world, m);
  const remainingCps = ch7MissionCheckpoints[m].filter((id) => !world.ch1Checkpoints.includes(id)).length;
  const topicChips = ch7MissionTopics[m]
    .map((tid) => {
      const row = entries.find((e) => e[0] === 7 && e[2] === tid);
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

  if (m === "range_tenant") {
    const txt = ch7Data.missions.range_tenant;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesRangeTenant(rangeCfg, rangeRep);
    const needTune = cpsOk && !simPassed;
    const fSkew = needTune && !rangeCfg.celebritySkew;
    const fKey = needTune && !fSkew && rangeCfg.keyMode !== "compound_tenant_ts";
    const fSalt = needTune && !fSkew && !fKey && !rangeCfg.saltHotKeys;
    diagramHtml = rangeTenantDiagram(rangeCfg, rangeRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${rangeRep.hottestShardPct <= 25 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.hottestShardPct))}</small><b>${rangeRep.hottestShardPct}%</b></div>
      <div class="metric-card ${rangeRep.rangeScanOk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.rangeScanOk))}</small><b>${esc(p(rangeRep.rangeScanOk ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${rangeRep.writeP99Ms < 60 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.writeP99Ms))}</small><b>${rangeRep.writeP99Ms} ms</b></div>
      <div class="metric-card ${rangeRep.skewTamed ? "ok" : "bad"}"><small>${esc(p(txt.metrics.skewTamed))}</small><b>${esc(p(rangeRep.skewTamed ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.keyMode),
        "ch7pick-rkey",
        rangeKeyModes,
        rangeCfg.keyMode,
        (v) => p(txt.controls[`key_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`key_${v}_info` as keyof typeof txt.controls]),
        fKey,
      ) +
      focusWrap(
        `<label><input id="ch7-r-salt" type="checkbox" ${rangeCfg.saltHotKeys ? "checked" : ""}> ${esc(p(txt.controls.saltHotKeys))}</label>`,
        fSalt,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch7-r-skew" type="checkbox" ${rangeCfg.celebritySkew ? "checked" : ""}> ${esc(p(txt.controls.celebritySkew))}</label>`,
        fSkew,
        p(c1.pointerTune),
      );
    adviceText = !rangeCfg.celebritySkew
      ? p(txt.advice.enableSkew)
      : rangeCfg.keyMode === "timestamp_only"
        ? p(txt.advice.tsHot)
        : rangeCfg.keyMode === "pure_random_hash"
          ? p(txt.advice.hashNoRange)
          : !rangeCfg.saltHotKeys
            ? p(txt.advice.needSalt)
            : p(c7.passMission);
  } else if (m === "hash_rebalance") {
    const txt = ch7Data.missions.hash_rebalance;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesHashRebalance(rebalCfg, rebalRep);
    const needTune = cpsOk && !simPassed;
    const fScale = needTune && !rebalCfg.scaleCluster;
    const fMode = needTune && !fScale && rebalCfg.mode !== "fixed_shards_or_hash_range";
    const fAppr = needTune && !fScale && !fMode && !rebalCfg.humanApproval;
    diagramHtml = hashRebalanceDiagram(rebalCfg, rebalRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${rebalRep.keysMovedPct <= 15 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.keysMovedPct))}</small><b>${rebalRep.keysMovedPct}%</b></div>
      <div class="metric-card ${!rebalRep.cascadeRisk ? "ok" : "bad"}"><small>${esc(p(txt.metrics.cascadeRisk))}</small><b>${esc(p(rebalRep.cascadeRisk ? c1.yes : c1.no))}</b></div>
      <div class="metric-card ${rebalRep.rebalanceMinutes <= 30 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.rebalanceMinutes))}</small><b>${rebalRep.rebalanceMinutes} min</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch7pick-reb",
        rebalanceModes,
        rebalCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch7-h-appr" type="checkbox" ${rebalCfg.humanApproval ? "checked" : ""}> ${esc(p(txt.controls.humanApproval))}</label>`,
        fAppr,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch7-h-scale" type="checkbox" ${rebalCfg.scaleCluster ? "checked" : ""}> ${esc(p(txt.controls.scaleCluster))}</label>`,
        fScale,
        p(c1.pointerTune),
      );
    adviceText = !rebalCfg.scaleCluster
      ? p(txt.advice.enableScale)
      : rebalCfg.mode === "hash_mod_n"
        ? p(txt.advice.modNBad)
        : !rebalCfg.humanApproval
          ? p(txt.advice.needApproval)
          : p(c7.passMission);
  } else if (m === "routing") {
    const txt = ch7Data.missions.routing;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesRouting(routeCfg, routeRep);
    const needTune = cpsOk && !simPassed;
    const fReb = needTune && !routeCfg.rebalanceInFlight;
    const fMode = needTune && !fReb && routeCfg.mode !== "coord_router_or_aware";
    const fWatch = needTune && !fReb && !fMode && !routeCfg.watchMetadata;
    diagramHtml = routingDiagram(routeCfg, routeRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${routeRep.misroutedPct === 0 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.misroutedPct))}</small><b>${routeRep.misroutedPct}%</b></div>
      <div class="metric-card ${routeRep.routingHops <= 2 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.routingHops))}</small><b>${routeRep.routingHops}</b></div>
      <div class="metric-card ${routeRep.lookupP99Ms < 40 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.lookupP99Ms))}</small><b>${routeRep.lookupP99Ms} ms</b></div>
      <div class="metric-card ${routeRep.liveRebalanceSafe ? "ok" : "bad"}"><small>${esc(p(txt.metrics.liveRebalanceSafe))}</small><b>${esc(p(routeRep.liveRebalanceSafe ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch7pick-rt",
        routingModes,
        routeCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch7-t-watch" type="checkbox" ${routeCfg.watchMetadata ? "checked" : ""}> ${esc(p(txt.controls.watchMetadata))}</label>`,
        fWatch,
        p(c1.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch7-t-rebal" type="checkbox" ${routeCfg.rebalanceInFlight ? "checked" : ""}> ${esc(p(txt.controls.rebalanceInFlight))}</label>`,
        fReb,
        p(c1.pointerTune),
      );
    adviceText = !routeCfg.rebalanceInFlight
      ? p(txt.advice.enableRebal)
      : routeCfg.mode === "static_host_list"
        ? p(txt.advice.staticBad)
        : routeCfg.mode === "broadcast_all_shards"
          ? p(txt.advice.broadcastBad)
          : !routeCfg.watchMetadata
            ? p(txt.advice.needWatch)
            : p(c7.passMission);
  } else {
    const txt = ch7Data.missions.secondary_idx;
    titleText = p(txt.title);
    sourceText = p(txt.source);
    briefText = p(txt.brief);
    targetsText = p(txt.targets);
    assumptionsText = p(txt.assumptions);
    simPassed = qualifiesSecondaryIdx(secCfg, secRep);
    const needTune = cpsOk && !simPassed;
    const fRead = needTune && !secCfg.readHeavySecondary;
    const fMode = needTune && !fRead && secCfg.mode !== "global_async_term";
    diagramHtml = secondaryIdxDiagram(secCfg, secRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${secRep.shardsHitPerRead === 1 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.shardsHitPerRead))}</small><b>${secRep.shardsHitPerRead}</b></div>
      <div class="metric-card ${secRep.readP99Ms < 40 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.readP99Ms))}</small><b>${secRep.readP99Ms} ms</b></div>
      <div class="metric-card ${secRep.writeP99Ms < 40 ? "ok" : "bad"}"><small>${esc(p(txt.metrics.writeP99Ms))}</small><b>${secRep.writeP99Ms} ms</b></div>
      <div class="metric-card ${secRep.scalesReads ? "ok" : "bad"}"><small>${esc(p(txt.metrics.scalesReads))}</small><b>${esc(p(secRep.scalesReads ? c1.yes : c1.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        p(txt.controls.mode),
        "ch7pick-sidx",
        secIdxModes,
        secCfg.mode,
        (v) => p(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => p(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        fMode,
      ) +
      focusWrap(
        `<label><input id="ch7-s-read" type="checkbox" ${secCfg.readHeavySecondary ? "checked" : ""}> ${esc(p(txt.controls.readHeavySecondary))}</label>`,
        fRead,
        p(c1.pointerTune),
      );
    adviceText = !secCfg.readHeavySecondary
      ? p(txt.advice.enableRead)
      : secCfg.mode === "local_scatter_gather"
        ? p(txt.advice.localSlow)
        : secCfg.mode === "global_sync_2pc"
          ? p(txt.advice.syncWriteSlow)
          : p(c7.passMission);
  }

  const canDeploy = simPassed && cpsOk && docked7;
  const isDeployed = world.ch7Deployments[m] !== null;
  const activeStep: 1 | 2 | 3 = !cpsOk ? 1 : !simPassed ? 2 : 3;
  const guideMsg = !cpsOk
    ? p(c1.guideAnswer).replace("{n}", String(remainingCps))
    : !simPassed
      ? p(c1.guideTune)
      : docked7
        ? p(c7.guideDeploy)
        : p(c7.guideReturn);
  const banner = nextStepBanner(activeStep, cpsOk, simPassed, isDeployed, guideMsg);
  const finalAdvice = !cpsOk
    ? p(c1.completeCheckpoints)
    : simPassed && !docked7
      ? p(c7.previewMission)
      : adviceText;
  const histRows = ch7History[m];
  const compareHtml = histRows.length
    ? `<table><thead><tr><th>${esc(p(c1.configCol))}</th><th>${esc(p(c1.statusPass))}</th></tr></thead><tbody>${histRows
        .map(
          (h) =>
            `<tr><td>${esc(h.label)}</td><td class="${h.pass ? "feedback" : "warn"}">${esc(h.summary)}</td></tr>`,
        )
        .join("")}</tbody></table>`
    : esc(p(c1.compareEmpty));
  const submitHtml =
    simPassed && cpsOk && !docked7
      ? focusWrap(btn("sail-7", esc(p(c7.returnToDeploy)), "primary"), true, p(c1.pointerDeploy))
      : focusWrap(
          btn("ch7deploy", esc(p(c7.deployMission)), "primary", !canDeploy),
          canDeploy,
          p(c1.pointerDeploy),
        );

  return `<section class="instrument">
    ${btn("ch7source", esc(sourceText) + " ↗", "reference")}
    <h1>${esc(titleText)}</h1>
    ${readButton(7, anchor)}
    <div class="wb-tabs">${tabsHtml}</div>
    ${banner}
    <p>${esc(briefText)}</p>
    <div class="topic-chips"><small class="fine">${esc(p(c1.mappedTopics))}:</small> ${topicChips}</div>
    ${renderCheckpointGroup(
      ch7MissionCheckpoints[m],
      p(c1.checkpointTitle),
      p(cpsOk ? c1.checkpointDone : c1.checkpointTodo),
      !cpsOk,
    )}
    <div class="diagram">${diagramHtml}</div>
    ${metricsHtml}
    <div id="controls">${btn("ch7sim", esc(p(c1.rerunSim)), "")}</div>
    <details open><summary>${esc(targetsText)}</summary><div id="compare">${compareHtml}</div></details>
    <details><summary>${esc(p(c1.modelTitle))}</summary><p class="fine">${esc(assumptionsText)}</p></details>
  </section><aside>
    ${controlsHtml}
    <hr>
    <b>${esc(p(c7.workbenchTitle))}</b>
    <p id="help" class="callout ${simPassed && cpsOk ? "is-ok" : "is-wrong"}"><strong>${
      simPassed && cpsOk ? "✓ " + esc(p(c1.statusPass)) : "✗ " + esc(p(c1.statusFail))
    }</strong> · ${esc(finalAdvice)}</p>
    <div id="submit">${submitHtml}</div>
  </aside>`;
}
