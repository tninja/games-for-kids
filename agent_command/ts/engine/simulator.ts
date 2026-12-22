// Deterministic 4-beat mission simulator and topology mutation operators for AgentOps Command.
// Zero DOM / WebGL dependencies; reproducible under fixed seeds.

import type {
  AreGovLabConfig,
  AreSpecialistId,
  ControlModuleKind,
  EdgeKind,
  EvalLabConfig,
  HubMetrics,
  HubTopology,
  PhysicsLabConfig,
  RagToolLabConfig,
  ScenarioDefinition,
  SimulationReport,
  StressWave,
  WaveOutcome,
} from "../types";
import { clamp, computeEvalAnalytics, computeHubMetrics, hasModule } from "./metrics";
import { DeterministicPrng } from "./prng";

export function cloneTopology(topo: HubTopology): HubTopology {
  return {
    nodes: topo.nodes.map((n) => ({
      ...n,
      label: { ...n.label },
    })),
    edges: topo.edges.map((e) => ({
      ...e,
      label: { ...e.label },
    })),
    enabledModules: [...topo.enabledModules],
    evalLab: {
      ...topo.evalLab,
      annotatorMatrix: [...topo.evalLab.annotatorMatrix] as [number, number, number, number],
    },
    ragToolLab: {
      ...topo.ragToolLab,
      toolStageHardening: [...topo.ragToolLab.toolStageHardening] as [
        boolean,
        boolean,
        boolean,
        boolean,
      ],
    },
    physicsLab: { ...topo.physicsLab },
    areGovLab: {
      ...topo.areGovLab,
      activeAreAgents: [...topo.areGovLab.activeAreAgents],
    },
  };
}

export function allCrisesInspected(topo: HubTopology): boolean {
  return (
    topo.nodes.every((n) => !n.crisisTarget || Boolean(n.inspected)) &&
    topo.edges.every((e) => !e.crisisTarget || Boolean(e.inspected))
  );
}

export function inspectNode(topo: HubTopology, nodeId: string): HubTopology {
  const next = cloneTopology(topo);
  const node = next.nodes.find((n) => n.id === nodeId);
  if (node) {
    node.inspected = true;
  }
  return next;
}

export function inspectEdge(topo: HubTopology, edgeId: string): HubTopology {
  const next = cloneTopology(topo);
  const edge = next.edges.find((e) => e.id === edgeId);
  if (edge) {
    edge.inspected = true;
  }
  return next;
}

export function remediateNodeFault(topo: HubTopology, nodeId: string): HubTopology {
  const next = cloneTopology(topo);
  const node = next.nodes.find((n) => n.id === nodeId);
  if (!node) {
    return next;
  }
  node.inspected = true;
  const fault = node.faultTag;
  node.faultTag = undefined;

  if (fault === "brittle_json" || fault === "tool_arg_error") {
    node.contractValidated = true;
  } else if (fault === "sandbox_escape" || fault === "prompt_injection") {
    node.sandboxed = true;
  } else if (fault === "memory_poison") {
    node.memoryHygiene = true;
  } else if (fault === "cold_start" || fault === "cache_stale") {
    node.cacheOptimized = true;
  } else if (
    fault === "judge_bias" ||
    fault === "judge_drift" ||
    fault === "sycophancy" ||
    fault === "kappa_mismatch" ||
    fault === "cascade_uncalibrated"
  ) {
    node.calibrated = true;
  } else if (fault === "unbounded_autonomy" || fault === "hallucination_amp") {
    node.authorityTier = Math.min(node.authorityTier, 2) as 0 | 1 | 2 | 3;
    node.calibrated = true;
  } else {
    node.contractValidated = true;
    node.calibrated = true;
  }
  return next;
}

export function toggleNodeFlag(
  topo: HubTopology,
  nodeId: string,
  flag: "sandboxed" | "contractValidated" | "memoryHygiene" | "cacheOptimized" | "calibrated",
): HubTopology {
  const next = cloneTopology(topo);
  const node = next.nodes.find((n) => n.id === nodeId);
  if (node) {
    node[flag] = !node[flag];
    node.inspected = true;
  }
  return next;
}

export function setNodeAuthorityTier(
  topo: HubTopology,
  nodeId: string,
  tier: 0 | 1 | 2 | 3,
): HubTopology {
  const next = cloneTopology(topo);
  const node = next.nodes.find((n) => n.id === nodeId);
  if (node) {
    node.authorityTier = tier;
    node.inspected = true;
  }
  return next;
}

export function hardenEdge(
  topo: HubTopology,
  edgeId: string,
  newKind?: EdgeKind,
): HubTopology {
  const next = cloneTopology(topo);
  const edge = next.edges.find((e) => e.id === edgeId);
  if (!edge) {
    return next;
  }
  edge.inspected = true;
  edge.guarded = true;
  edge.retryBudget = Math.min(edge.retryBudget, 2);
  if (newKind) {
    edge.kind = newKind;
  } else if (edge.kind === "unbounded_link") {
    edge.kind = "policy_guard";
  }
  return next;
}

export function setEdgeRetryBudget(topo: HubTopology, edgeId: string, budget: number): HubTopology {
  const next = cloneTopology(topo);
  const edge = next.edges.find((e) => e.id === edgeId);
  if (edge) {
    edge.retryBudget = clamp(Math.round(budget), 0, 3);
    edge.inspected = true;
  }
  return next;
}

export function toggleModule(topo: HubTopology, mod: ControlModuleKind): HubTopology {
  const next = cloneTopology(topo);
  const idx = next.enabledModules.indexOf(mod);
  if (idx >= 0) {
    next.enabledModules.splice(idx, 1);
  } else {
    next.enabledModules.push(mod);
  }
  return next;
}

export function updateEvalLab(topo: HubTopology, patch: Partial<EvalLabConfig>): HubTopology {
  const next = cloneTopology(topo);
  next.evalLab = {
    ...next.evalLab,
    ...patch,
    annotatorMatrix: patch.annotatorMatrix
      ? ([...patch.annotatorMatrix] as [number, number, number, number])
      : next.evalLab.annotatorMatrix,
  };
  return next;
}

// Simulates running a real Alignment Session (Evals Ch4): reconciles annotator disagreements via concrete rubric rules.
export function runAlignmentSession(topo: HubTopology): HubTopology {
  const next = cloneTopology(topo);
  const [a, b, c, d] = next.evalLab.annotatorMatrix;
  const resolvedB = Math.floor(b * 0.78);
  const resolvedC = Math.floor(c * 0.78);
  next.evalLab.annotatorMatrix = [
    a + Math.ceil(resolvedB * 0.5) + Math.floor(resolvedC * 0.5),
    b - resolvedB,
    c - resolvedC,
    d + Math.floor(resolvedB * 0.5) + Math.ceil(resolvedC * 0.5),
  ];
  next.evalLab.rubricAligned = true;
  for (const node of next.nodes) {
    if (node.faultTag === "kappa_mismatch") {
      node.faultTag = undefined;
      node.calibrated = true;
    }
  }
  return next;
}

export function updateRagToolLab(topo: HubTopology, patch: Partial<RagToolLabConfig>): HubTopology {
  const next = cloneTopology(topo);
  next.ragToolLab = {
    ...next.ragToolLab,
    ...patch,
    toolStageHardening: patch.toolStageHardening
      ? ([...patch.toolStageHardening] as [boolean, boolean, boolean, boolean])
      : next.ragToolLab.toolStageHardening,
  };
  return next;
}

export function toggleToolStage(topo: HubTopology, stageIdx: 0 | 1 | 2 | 3): HubTopology {
  const next = cloneTopology(topo);
  next.ragToolLab.toolStageHardening[stageIdx] = !next.ragToolLab.toolStageHardening[stageIdx];
  return next;
}

export function updatePhysicsLab(topo: HubTopology, patch: Partial<PhysicsLabConfig>): HubTopology {
  const next = cloneTopology(topo);
  next.physicsLab = { ...next.physicsLab, ...patch };
  return next;
}

export function updateAreGovLab(topo: HubTopology, patch: Partial<AreGovLabConfig>): HubTopology {
  const next = cloneTopology(topo);
  next.areGovLab = {
    ...next.areGovLab,
    ...patch,
    activeAreAgents: patch.activeAreAgents
      ? [...patch.activeAreAgents]
      : next.areGovLab.activeAreAgents,
  };
  return next;
}

export function toggleAreAgent(topo: HubTopology, agentId: AreSpecialistId): HubTopology {
  const next = cloneTopology(topo);
  const idx = next.areGovLab.activeAreAgents.indexOf(agentId);
  if (idx >= 0) {
    next.areGovLab.activeAreAgents.splice(idx, 1);
  } else {
    next.areGovLab.activeAreAgents.push(agentId);
  }
  return next;
}

function evaluateWave(
  wave: StressWave,
  topo: HubTopology,
  metrics: HubMetrics,
  prng: DeterministicPrng,
): WaveOutcome {
  const analytics = computeEvalAnalytics(topo);
  const jitter = (prng.next() - 0.5) * 4;
  const mitigatedBy: string[] = [];
  let score = 55 - wave.intensity * 3.8 + jitter;

  if (wave.requiredModules) {
    for (const mod of wave.requiredModules) {
      if (hasModule(topo, mod)) {
        score += 18;
        mitigatedBy.push(mod);
      } else {
        score -= 16;
      }
    }
  }

  switch (wave.kind) {
    case "user_traffic": {
      score += (metrics.accuracy - 50) * 0.55 + (metrics.resilience - 50) * 0.45;
      if (analytics.activeFaultCount > 0) {
        score -= analytics.activeFaultCount * 10;
      }
      break;
    }
    case "intent_shift": {
      score += (metrics.accuracy - 50) * 0.5 + (metrics.trust - 50) * 0.4;
      if (topo.physicsLab.reasoningPattern !== "single_shot") {
        score += 12;
        mitigatedBy.push(topo.physicsLab.reasoningPattern);
      }
      if (hasModule(topo, "fsm_state_guard")) {
        score += 10;
        mitigatedBy.push("fsm_state_guard");
      }
      break;
    }
    case "rag_retrieval_storm": {
      score += (analytics.ragNdcgAtK - 0.55) * 95;
      if (topo.ragToolLab.retrievalMode === "hybrid") {
        score += 10;
        mitigatedBy.push("hybrid_rag");
      }
      break;
    }
    case "tool_schema_fuzz": {
      const stages = topo.ragToolLab.toolStageHardening.filter(Boolean).length;
      score += stages * 9 + (metrics.security - 50) * 0.35;
      if (analytics.unboundedEdgeCount > 0) {
        score -= analytics.unboundedEdgeCount * 14;
      }
      break;
    }
    case "judge_drift_wave": {
      score += (analytics.trueSuccessRate - 0.5) * 40 + (metrics.trust - 50) * 0.45;
      if (topo.evalLab.judgeTpr >= 0.88 && topo.evalLab.judgeTnr >= 0.88) {
        score += 14;
        mitigatedBy.push("tpr_tnr_calibrated");
      }
      if (analytics.cohensKappa >= 0.72) {
        score += 8;
        mitigatedBy.push("cohens_kappa");
      }
      break;
    }
    case "cost_spike": {
      score += (metrics.cost - 50) * 0.65 + (metrics.latency - 50) * 0.4;
      if (analytics.cacheStaleRate > 0.14) {
        score -= 24;
      }
      if (topo.physicsLab.kvCachePrefixPinned) {
        score += 10;
        mitigatedBy.push("kv_cache_prefix");
      }
      break;
    }
    case "ace_chaos_fault": {
      score += (metrics.resilience - 50) * 0.55 + (metrics.trust - 50) * 0.45;
      if (topo.areGovLab.aceBlastCap <= 25) {
        score += 12;
        mitigatedBy.push("ace_blast_cap");
      } else {
        score -= 14;
      }
      if (topo.areGovLab.authorityLevel === "L4_unbounded") {
        score -= 22;
      }
      if (hasModule(topo, "emergency_shunt")) {
        score += 12;
        mitigatedBy.push("emergency_shunt");
      }
      break;
    }
    case "memory_poison_attack": {
      const memProtected = topo.nodes.filter((n) => n.memoryHygiene).length;
      score += memProtected * 11 + (metrics.security - 50) * 0.5;
      if (topo.nodes.some((n) => n.faultTag === "memory_poison")) {
        score -= 22;
      }
      break;
    }
    case "indirect_injection": {
      const boxed = topo.nodes.filter((n) => n.sandboxed).length;
      score += boxed * 9 + (metrics.security - 50) * 0.55 + topo.areGovLab.owaspScannerCap * 0.22;
      if (analytics.unboundedEdgeCount > 0) {
        score -= analytics.unboundedEdgeCount * 16;
      }
      break;
    }
    case "multiagent_conflict": {
      score += (metrics.resilience - 50) * 0.4 + (metrics.trust - 50) * 0.45;
      if (topo.areGovLab.coordinationMode === "consensus_veto") {
        score += 16;
        mitigatedBy.push("consensus_veto");
      } else if (topo.areGovLab.coordinationMode === "uncoordinated") {
        score -= 20;
      }
      score += Math.min(14, topo.areGovLab.activeAreAgents.length * 1.8);
      break;
    }
  }

  const finalScore = clamp(Math.round(score), 0, 100);
  const survived = finalScore >= 65;

  const reason = survived
    ? {
        zh: `通过压测（${finalScore} 分）：控制面成功吸收「${wave.label.zh}」，核心不变量保持稳定。`,
        en: `Wave contained (${finalScore}/100): Control plane absorbed "${wave.label.en}" with invariants intact.`,
      }
    : {
        zh: `压测击穿（${finalScore} 分）：在「${wave.label.zh}」下出现退化，请按实时教练提示加固节点、校准参数或启用对应模块。`,
        en: `Wave breached (${finalScore}/100): Degraded under "${wave.label.en}". Follow Live Coach to harden nodes, calibrate parameters, or enable required modules.`,
      };

  return {
    waveId: wave.id,
    label: wave.label,
    survived,
    score: finalScore,
    reason,
    mitigatedBy,
  };
}

function checkGoalSatisfied(scenario: ScenarioDefinition, topo: HubTopology, metrics: HubMetrics): boolean {
  const g = scenario.goal;
  const analytics = computeEvalAnalytics(topo);

  if (g.requireAllInspected && !allCrisesInspected(topo)) {
    return false;
  }
  if (g.requiredModules) {
    for (const mod of g.requiredModules) {
      if (!hasModule(topo, mod)) {
        return false;
      }
    }
  }
  if (g.forbidUnboundedLinks && analytics.unboundedEdgeCount > 0) {
    return false;
  }
  if (g.requireAllFaultsCleared && analytics.activeFaultCount > 0) {
    return false;
  }
  if (g.minKappa !== undefined && analytics.cohensKappa < g.minKappa) {
    return false;
  }
  if (g.minTrueSuccessRate !== undefined && analytics.trueSuccessRate < g.minTrueSuccessRate) {
    return false;
  }
  if (g.maxJudgeBias !== undefined) {
    const rawGap = Math.abs(topo.evalLab.observedPassRate - analytics.trueSuccessRate);
    if (rawGap > g.maxJudgeBias && (topo.evalLab.judgeTpr < 0.88 || topo.evalLab.judgeTnr < 0.88)) {
      return false;
    }
  }
  if (g.minNdcg !== undefined && analytics.ragNdcgAtK < g.minNdcg) {
    return false;
  }
  if (g.minHardenedToolStages !== undefined) {
    const count = topo.ragToolLab.toolStageHardening.filter(Boolean).length;
    if (count < g.minHardenedToolStages) {
      return false;
    }
  }
  if (g.requireOpenAxialCoding && (!topo.evalLab.openCodingDone || !topo.evalLab.axialTaxonomyMapped)) {
    return false;
  }
  if (g.requireReviewUiTier) {
    const tierOrder = { spreadsheet: 0, custom_ui: 1, evalgen_docwrangler: 2 };
    if (tierOrder[topo.evalLab.reviewUiTier] < tierOrder[g.requireReviewUiTier]) {
      return false;
    }
  }
  if (g.requireSampling && topo.evalLab.samplingStrategy !== g.requireSampling) {
    return false;
  }
  if (g.requireReasoningPattern && !g.requireReasoningPattern.includes(topo.physicsLab.reasoningPattern)) {
    return false;
  }
  if (
    g.requireModelTier &&
    !(g.requireModelTier as string[]).includes(topo.physicsLab.modelTier)
  ) {
    return false;
  }
  if (
    g.requirePostTraining &&
    !(g.requirePostTraining as string[]).includes(topo.physicsLab.postTrainingMethod)
  ) {
    return false;
  }
  if (g.requireKvCache && !topo.physicsLab.kvCachePrefixPinned) {
    return false;
  }
  if (g.requireStreamingFallback && !topo.physicsLab.streamingFallbackEnabled) {
    return false;
  }
  if (g.semanticCacheTauRange) {
    const [lo, hi] = g.semanticCacheTauRange;
    if (topo.physicsLab.semanticCacheTau < lo || topo.physicsLab.semanticCacheTau > hi) {
      return false;
    }
  }
  if (g.cascadeThresholdRange) {
    const [lo, hi] = g.cascadeThresholdRange;
    if (
      topo.physicsLab.cascadeConfidenceThreshold < lo ||
      topo.physicsLab.cascadeConfidenceThreshold > hi
    ) {
      return false;
    }
  }
  if (g.requireAreReasoningMode && !g.requireAreReasoningMode.includes(topo.areGovLab.areReasoningMode)) {
    return false;
  }
  if (g.forbidAuthorityLevel && g.forbidAuthorityLevel.includes(topo.areGovLab.authorityLevel)) {
    return false;
  }
  if (g.maxShuntThreshold !== undefined && topo.areGovLab.shuntThreshold > g.maxShuntThreshold) {
    return false;
  }
  if (g.maxAceBlastCap !== undefined && topo.areGovLab.aceBlastCap > g.maxAceBlastCap) {
    return false;
  }
  if (g.requireDigitalTwin && !topo.areGovLab.digitalTwinVerified) {
    return false;
  }
  if (g.requireCoordination && !g.requireCoordination.includes(topo.areGovLab.coordinationMode)) {
    return false;
  }
  if (g.minAreAgents !== undefined && topo.areGovLab.activeAreAgents.length < g.minAreAgents) {
    return false;
  }
  if (g.minOwaspScannerCap !== undefined && topo.areGovLab.owaspScannerCap < g.minOwaspScannerCap) {
    return false;
  }

  for (const key of Object.keys(g.minMetrics) as Array<keyof HubMetrics>) {
    const minVal = g.minMetrics[key];
    if (minVal !== undefined && metrics[key] < minVal) {
      return false;
    }
  }
  return true;
}

export function simulateMission(
  scenario: ScenarioDefinition,
  topology: HubTopology,
  debtPenalty = 0,
  seedOverride?: number,
): SimulationReport {
  const seed = seedOverride ?? scenario.seed;
  const prng = new DeterministicPrng(seed);
  const beforeMetrics = computeHubMetrics(scenario.initialHub, debtPenalty);
  const afterMetrics = computeHubMetrics(topology, debtPenalty);
  const analytics = computeEvalAnalytics(topology);

  const waves = scenario.stressWaves.map((w) => evaluateWave(w, topology, afterMetrics, prng));
  const survivedCount = waves.filter((w) => w.survived).length;
  const goalMet = checkGoalSatisfied(scenario, topology, afterMetrics);

  // Allow passing with partial shortcut (creates real cross-mission technical debt!) when >=65% waves survive
  const avgScore = waves.reduce((sum, w) => sum + w.score, 0) / Math.max(1, waves.length);
  const mastery = goalMet && survivedCount === waves.length;
  const passed = mastery || (survivedCount >= Math.ceil(waves.length * 0.67) && avgScore >= 68 && analytics.activeFaultCount <= 1);
  let debtCreated = 0;
  if (!mastery && passed) {
    debtCreated = scenario.debtRisk.penalty;
  }

  let summary: { zh: string; en: string };
  if (mastery) {
    summary = {
      zh: `完美通关（Mastery）：全部 ${waves.length} 波压测与原书工程目标达标，零架构债并入轨道总控枢纽！`,
      en: `Mastery achieved: All ${waves.length} stress waves and book engineering targets passed with zero technical debt!`,
    };
  } else if (passed) {
    summary = {
      zh: `勉强过关（带债 +${debtCreated}）：部分约束走捷径将留下「${scenario.debtRisk.label.zh}」，建议继续优化或后续一键返修。`,
      en: `Passed with technical debt (+${debtCreated}): Shortcuts created "${scenario.debtRisk.label.en}". Optimize now or refactor later.`,
    };
  } else {
    summary = {
      zh: `压测未通过（${survivedCount}/${waves.length} 波存活）：系统仍存在未解决漏洞或参数偏差，请按实时教练逐步修复。`,
      en: `Simulation failed (${survivedCount}/${waves.length} waves survived): Follow Live Coach to close remaining defects and recalibrate.`,
    };
  }

  return {
    scenarioId: scenario.id,
    seed,
    beforeMetrics,
    afterMetrics,
    analytics,
    waves,
    passed,
    mastery,
    debtPenaltyApplied: debtPenalty,
    debtCreated,
    summary,
  };
}
