// Pure mathematical & engineering analytics engine for AgentOps Command.
// Implements canonical formulas from the 3 source books:
//  - Cohen's Kappa vs misleading Percent Agreement (Evals Ch4)
//  - Rogan-Gladen True Success Rate correction & deterministic Bootstrap 95% CI (Evals Ch5)
//  - RAG Precision@k, Recall@k, MRR & NDCG@k from chunking & retrieval mode (Evals Ch7)
//  - 4-Stage Tool Evaluation & 4x4 Transition Failure Heatmap (Evals Ch8)
//  - Agentic Cost Multiplier, Semantic Cache tau stale-hit trap & Model Cascade (B1 Ch11 / B2 Ch12)
//  - 6-Dimension System Health Metrics & Cross-Mission Debt coupling (B1/B2/B3)

import type {
  ControlModuleKind,
  EvalAnalytics,
  HubMetrics,
  HubTopology,
} from "../types";
import { DeterministicPrng } from "./prng";

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

export function hasModule(topology: HubTopology, mod: ControlModuleKind): boolean {
  return topology.enabledModules.includes(mod);
}

// Computes exact Percent Agreement and Cohen's Kappa from a 2x2 annotator matrix [bothPass, aOnly, bOnly, bothFail].
export function computeCohensKappa(matrix: [number, number, number, number]): {
  percentAgreement: number;
  kappa: number;
} {
  const [a, b, c, d] = matrix;
  const total = a + b + c + d;
  if (total <= 0) {
    return { percentAgreement: 0, kappa: 0 };
  }
  const po = (a + d) / total;
  const pYesA = (a + b) / total;
  const pYesB = (a + c) / total;
  const pNoA = (c + d) / total;
  const pNoB = (b + d) / total;
  const pe = pYesA * pYesB + pNoA * pNoB;
  const kappa = pe >= 0.9999 ? 1 : (po - pe) / (1 - pe);
  return {
    percentAgreement: round2(clamp(po, 0, 1)),
    kappa: round2(clamp(kappa, -1, 1)),
  };
}

// Computes Rogan-Gladen bias-corrected True Success Rate and deterministic Bootstrap 95% CI (Evals Ch5).
export function estimateTrueSuccessRate(
  observedPassRate: number,
  tpr: number,
  tnr: number,
  seed = 202705,
): {
  trueSuccessRate: number;
  ciLow: number;
  ciHigh: number;
} {
  const denom = tpr + tnr - 1;
  const correct = (pObs: number, q1: number, q0: number): number => {
    const d = q1 + q0 - 1;
    if (Math.abs(d) < 0.05) {
      return clamp(pObs, 0, 1);
    }
    return clamp((pObs + q0 - 1) / d, 0, 1);
  };

  const point = correct(observedPassRate, tpr, tnr);

  // Deterministic 160-resample bootstrap across n=200 observed traces and m=120 judge test traces
  const prng = new DeterministicPrng(seed);
  const samples: number[] = [];
  const nObs = 200;
  const nJudge = 120;

  for (let i = 0; i < 160; i += 1) {
    let obsHits = 0;
    for (let j = 0; j < nObs; j += 1) {
      if (prng.next() < observedPassRate) {
        obsHits += 1;
      }
    }
    let tprHits = 0;
    let tnrHits = 0;
    for (let j = 0; j < nJudge; j += 1) {
      if (prng.next() < tpr) {
        tprHits += 1;
      }
      if (prng.next() < tnr) {
        tnrHits += 1;
      }
    }
    const est = correct(obsHits / nObs, tprHits / nJudge, tnrHits / nJudge);
    samples.push(est);
  }

  samples.sort((x, y) => x - y);
  const ciLow = samples[Math.floor(samples.length * 0.025)] ?? point;
  const ciHigh = samples[Math.floor(samples.length * 0.975)] ?? point;

  if (Math.abs(denom) < 0.05) {
    return { trueSuccessRate: round2(point), ciLow: 0, ciHigh: 1 };
  }
  return {
    trueSuccessRate: round2(point),
    ciLow: round2(clamp(ciLow, 0, point)),
    ciHigh: round2(clamp(ciHigh, point, 1)),
  };
}

// Simulates RAG retrieval metrics (Precision@k, Recall@k, MRR, NDCG@k) from chunk size, overlap, and retrieval mode.
export function computeRagMetrics(topology: HubTopology): {
  precisionAtK: number;
  recallAtK: number;
  mrr: number;
  ndcgAtK: number;
} {
  const { chunkSize, chunkOverlap, retrievalMode, syntheticHardFilter } = topology.ragToolLab;
  const hasRagMod = hasModule(topology, "rag_chunk_tuner");

  // Sweet spot around chunkSize 320..560 and overlap 48..128 (~12%-25%)
  const sizeDelta = Math.abs(chunkSize - 420) / 520;
  const overlapRatio = chunkOverlap / Math.max(1, chunkSize);
  const overlapPenalty =
    overlapRatio < 0.08 ? (0.08 - overlapRatio) * 1.9 : overlapRatio > 0.35 ? (overlapRatio - 0.35) * 1.4 : 0;

  const modeBonus = retrievalMode === "hybrid" ? 0.14 : retrievalMode === "dense" ? 0.07 : 0.02;
  const filterBonus = syntheticHardFilter ? 0.05 : 0;
  const modBonus = hasRagMod ? 0.07 : 0;
  const chunkFaultPenalty = topology.nodes.some((n) => n.faultTag === "chunk_bleed") ? 0.14 : 0;

  const precisionAtK = clamp(0.68 - sizeDelta * 0.24 - overlapPenalty * 0.5 + modeBonus + modBonus - chunkFaultPenalty, 0.18, 0.98);
  const recallAtK = clamp(0.64 - sizeDelta * 0.18 - overlapPenalty * 0.8 + modeBonus + filterBonus + modBonus - chunkFaultPenalty, 0.18, 0.98);
  const mrr = clamp(0.62 - sizeDelta * 0.22 - overlapPenalty * 0.6 + modeBonus * 1.15 + filterBonus + modBonus - chunkFaultPenalty, 0.15, 0.98);
  const ndcgAtK = clamp(precisionAtK * 0.42 + recallAtK * 0.28 + mrr * 0.3 + (retrievalMode === "hybrid" ? 0.03 : 0), 0.16, 0.99);

  return {
    precisionAtK: round2(precisionAtK),
    recallAtK: round2(recallAtK),
    mrr: round2(mrr),
    ndcgAtK: round2(ndcgAtK),
  };
}

// Builds the 4x4 Tool-Call Transition Failure Heatmap (Evals Ch8: Selection, Args, Execution, Output).
export function computeTransitionHeatmap(topology: HubTopology): number[][] {
  const [s1, s2, s3, s4] = topology.ragToolLab.toolStageHardening;
  const hasHeatmapMod = hasModule(topology, "tool_4stage_heatmap");
  const hasPydantic = hasModule(topology, "pydantic_mcp_contract");
  const hasSandbox = hasModule(topology, "zero_trust_sandbox");
  const hasArgFault = topology.nodes.some((n) => n.faultTag === "tool_arg_error" || n.faultTag === "brittle_json");

  const stageRisk = [
    s1 ? 0.06 : 0.46,
    s2 ? (hasPydantic ? 0.05 : 0.14) : 0.64 + (hasArgFault ? 0.14 : 0),
    s3 ? (hasSandbox ? 0.05 : 0.13) : 0.52,
    s4 ? 0.06 : 0.44,
  ];
  const damp = hasHeatmapMod ? 0.62 : 1.0;

  const matrix: number[][] = [];
  for (let r = 0; r < 4; r += 1) {
    const row: number[] = [];
    for (let c = 0; c < 4; c += 1) {
      let risk = 0.03;
      if (r === c) {
        risk = stageRisk[r] * damp;
      } else if (c === r + 1) {
        risk = ((stageRisk[r] + stageRisk[c]) * 0.52) * damp;
      } else if (r === 3 && c === 0) {
        // Retry loop back from bad output to re-selection
        risk = ((stageRisk[3] + stageRisk[0]) * 0.38) * damp;
      } else {
        risk = ((stageRisk[r] * 0.25 + stageRisk[c] * 0.2) * damp);
      }
      row.push(round2(clamp(risk, 0.02, 0.96)));
    }
    matrix.push(row);
  }
  return matrix;
}

export function computeEvalAnalytics(topology: HubTopology): EvalAnalytics {
  const { percentAgreement, kappa } = computeCohensKappa(topology.evalLab.annotatorMatrix);
  const judgeEst = estimateTrueSuccessRate(
    topology.evalLab.observedPassRate,
    topology.evalLab.judgeTpr,
    topology.evalLab.judgeTnr,
  );
  const rag = computeRagMetrics(topology);
  const transitionHeatmap = computeTransitionHeatmap(topology);

  // Agentic cost multiplier & semantic cache tau stale trap (B1 Ch11 / B2 Ch12)
  const { reasoningPattern, modelTier, semanticCacheTau, kvCachePrefixPinned, cascadeConfidenceThreshold } =
    topology.physicsLab;
  const patternMult =
    reasoningPattern === "single_shot"
      ? 1.0
      : reasoningPattern === "cot_react"
        ? 2.4
        : reasoningPattern === "tot_mcts"
          ? 4.6
          : 3.4;
  const modelMult =
    modelTier === "frontier_only" ? 1.8 : modelTier === "quantized_open" ? 0.72 : 0.62 + (cascadeConfidenceThreshold - 0.5) * 0.7;
  const kvDiscount = kvCachePrefixPinned ? 0.74 : 1.0;
  const cascadeModDiscount = hasModule(topology, "quantized_cascade") ? 0.82 : 1.0;
  const unboundedRetryTax = topology.edges.filter((e) => e.kind === "unbounded_link" || e.retryBudget > 2).length * 0.35;
  const costMultiplier = round2(clamp(patternMult * modelMult * kvDiscount * cascadeModDiscount + unboundedRetryTax, 0.8, 12.0));

  // Semantic cache: low tau gives deceptively high hit rate AND high stale/wrong hit rate!
  const cacheHitRate = round2(clamp(1.18 - semanticCacheTau * 0.88, 0.08, 0.94));
  const cacheStaleRate = round2(
    semanticCacheTau < 0.85
      ? clamp((0.85 - semanticCacheTau) * 1.9 + 0.08, 0.08, 0.72)
      : clamp((0.97 - semanticCacheTau) * 0.35, 0.01, 0.07),
  );

  // ARE Human override rate (B3 Ch11)
  const { authorityLevel, shuntThreshold } = topology.areGovLab;
  const hasShunt = hasModule(topology, "emergency_shunt");
  const baseOverride =
    authorityLevel === "L4_unbounded"
      ? 0.42
      : authorityLevel === "L3_bounded_auto"
        ? 0.14
        : authorityLevel === "L2_approval"
          ? 0.09
          : 0.04;
  const overrideRate = round2(
    clamp(baseOverride + (hasShunt ? -0.05 : 0.12) + Math.max(0, shuntThreshold - 0.55) * 0.25, 0.02, 0.85),
  );

  const activeFaultCount = topology.nodes.filter((n) => Boolean(n.faultTag)).length;
  const unboundedEdgeCount = topology.edges.filter((e) => e.kind === "unbounded_link").length;
  const uninspectedCrisisCount =
    topology.nodes.filter((n) => n.crisisTarget && !n.inspected).length +
    topology.edges.filter((e) => e.crisisTarget && !e.inspected).length;

  return {
    percentAgreement,
    cohensKappa: kappa,
    trueSuccessRate: judgeEst.trueSuccessRate,
    ciLow: judgeEst.ciLow,
    ciHigh: judgeEst.ciHigh,
    ragPrecisionAtK: rag.precisionAtK,
    ragRecallAtK: rag.recallAtK,
    ragMrr: rag.mrr,
    ragNdcgAtK: rag.ndcgAtK,
    transitionHeatmap,
    costMultiplier,
    cacheHitRate,
    cacheStaleRate,
    overrideRate,
    activeFaultCount,
    unboundedEdgeCount,
    uninspectedCrisisCount,
  };
}

export function computeHubMetrics(topology: HubTopology, debtPenalty = 0): HubMetrics {
  const analytics = computeEvalAnalytics(topology);
  const nodeCount = Math.max(1, topology.nodes.length);
  const edgeCount = Math.max(1, topology.edges.length);

  const calibratedRatio = topology.nodes.filter((n) => n.calibrated).length / nodeCount;
  const contractRatio = topology.nodes.filter((n) => n.contractValidated).length / nodeCount;
  const sandboxRatio = topology.nodes.filter((n) => n.sandboxed).length / nodeCount;
  const memoryRatio = topology.nodes.filter((n) => n.memoryHygiene).length / nodeCount;
  const cacheRatio = topology.nodes.filter((n) => n.cacheOptimized).length / nodeCount;
  const guardedEdgeRatio = topology.edges.filter((e) => e.guarded && e.kind !== "unbounded_link").length / edgeCount;

  const hardenedToolCount = topology.ragToolLab.toolStageHardening.filter(Boolean).length;
  const modCount = topology.enabledModules.length;
  const faultDrag = analytics.activeFaultCount * 7.5;
  const unboundedDrag = analytics.unboundedEdgeCount * 9;

  // 1. Accuracy (True Success Rate, RAG NDCG, Open/Axial coding, Post-training & reasoning)
  let accuracy =
    46 +
    analytics.trueSuccessRate * 22 +
    analytics.ragNdcgAtK * 12 +
    calibratedRatio * 10 +
    contractRatio * 8 +
    (topology.evalLab.openCodingDone ? 5 : 0) +
    (topology.evalLab.axialTaxonomyMapped ? 5 : 0) +
    (topology.physicsLab.reasoningPattern !== "single_shot" ? 6 : 0) +
    (topology.physicsLab.postTrainingMethod === "grpo_gspo" ? 7 : topology.physicsLab.postTrainingMethod === "dpo" ? 4 : 0) +
    (hasModule(topology, "ab_mcts_posttrain") ? 5 : 0) +
    (hasModule(topology, "llm_judge_calibrator") ? 4 : 0) -
    analytics.cacheStaleRate * 32 -
    faultDrag -
    debtPenalty * 0.6;

  // 2. Resilience & Agentic SLO
  let resilience =
    44 +
    guardedEdgeRatio * 18 +
    hardenedToolCount * 4.5 +
    (hasModule(topology, "fsm_state_guard") ? 8 : 0) +
    (hasModule(topology, "semantic_signal_plane") ? 6 : 0) +
    (hasModule(topology, "ci_drift_flywheel") ? 7 : 0) +
    (hasModule(topology, "ace_chaos_probe") ? 8 : 0) +
    (hasModule(topology, "emergency_shunt") ? 8 : 0) +
    (hasModule(topology, "are_multiagent_mesh") ? 7 : 0) +
    (topology.physicsLab.streamingFallbackEnabled ? 7 : 0) +
    (topology.areGovLab.coordinationMode === "consensus_veto" ? 8 : topology.areGovLab.coordinationMode === "delegation" ? 4 : -6) +
    Math.min(9, topology.areGovLab.activeAreAgents.length * 1.1) -
    (topology.areGovLab.aceBlastCap > 35 ? (topology.areGovLab.aceBlastCap - 35) * 0.35 : 0) -
    faultDrag -
    unboundedDrag -
    debtPenalty * 0.8;

  // 3. Latency & Throughput
  let latency =
    62 +
    cacheRatio * 14 +
    (topology.physicsLab.kvCachePrefixPinned ? 10 : 0) +
    (topology.physicsLab.streamingFallbackEnabled ? 9 : 0) +
    (topology.physicsLab.modelTier === "model_cascade" ? 11 : topology.physicsLab.modelTier === "quantized_open" ? 8 : -5) +
    (hasModule(topology, "quantized_cascade") ? 6 : 0) +
    (analytics.cacheHitRate * 8) -
    (topology.physicsLab.reasoningPattern === "tot_mcts" && !hasModule(topology, "ab_mcts_posttrain") ? 14 : 0) -
    analytics.unboundedEdgeCount * 5 -
    faultDrag * 0.55 -
    debtPenalty * 0.4;

  // 4. Cost Efficiency
  let cost =
    78 -
    analytics.costMultiplier * 5.2 +
    cacheRatio * 10 +
    (topology.physicsLab.kvCachePrefixPinned ? 9 : 0) +
    (topology.physicsLab.modelTier === "model_cascade" ? 12 : topology.physicsLab.modelTier === "quantized_open" ? 9 : -6) +
    (hasModule(topology, "quantized_cascade") ? 8 : 0) -
    modCount * 0.7 -
    analytics.unboundedEdgeCount * 6 -
    debtPenalty * 0.5;

  // 5. Security & Zero-Trust Containment
  let security =
    38 +
    sandboxRatio * 20 +
    memoryRatio * 14 +
    guardedEdgeRatio * 14 +
    (hasModule(topology, "zero_trust_sandbox") ? 12 : 0) +
    (hasModule(topology, "owasp_compass_shield") ? 12 : 0) +
    (hasModule(topology, "memory_hygiene_vault") ? 10 : 0) +
    (hasModule(topology, "pydantic_mcp_contract") ? 6 : 0) +
    topology.areGovLab.owaspScannerCap * 0.14 -
    unboundedDrag * 1.15 -
    faultDrag * 0.85 -
    debtPenalty * 0.75;

  // 6. Trust, Calibration & Human Control
  let trust =
    42 +
    Math.max(0, analytics.cohensKappa) * 18 +
    calibratedRatio * 10 +
    (hasModule(topology, "three_gulfs_trace") ? 7 : 0) +
    (hasModule(topology, "hitl_interrupt") ? 9 : 0) +
    (hasModule(topology, "llm_judge_calibrator") ? 8 : 0) +
    (hasModule(topology, "emergency_shunt") ? 9 : 0) +
    (hasModule(topology, "digital_twin_sim") ? 8 : 0) +
    (topology.evalLab.rubricAligned ? 6 : 0) +
    (topology.areGovLab.digitalTwinVerified ? 7 : 0) +
    (topology.evalLab.reviewUiTier === "evalgen_docwrangler" ? 7 : topology.evalLab.reviewUiTier === "custom_ui" ? 4 : 0) +
    (topology.areGovLab.authorityLevel === "L4_unbounded" ? -20 : 6) -
    analytics.overrideRate * 24 -
    faultDrag * 0.6 -
    debtPenalty * 0.65;

  accuracy = clamp(Math.round(accuracy), 0, 100);
  resilience = clamp(Math.round(resilience), 0, 100);
  latency = clamp(Math.round(latency), 0, 100);
  cost = clamp(Math.round(cost), 0, 100);
  security = clamp(Math.round(security), 0, 100);
  trust = clamp(Math.round(trust), 0, 100);

  return { accuracy, resilience, latency, cost, security, trust };
}
