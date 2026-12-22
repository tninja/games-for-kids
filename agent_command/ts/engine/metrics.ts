// Pure mathematical analytics engine for AgentOps Diorama V2.
// Implements canonical equations from all 3 AI Agents books:
//  - Cohen's Kappa vs misleading Percent Agreement (Evals Ch4)
//  - Rogan-Gladen True Success Rate correction & deterministic Bootstrap 95% CI (Evals Ch5)
//  - RAG Precision@k, Recall@k, MRR & NDCG@k from chunk size, overlap & retrieval mode (Evals Ch7)
//  - 4-Stage Tool Evaluation & 4x4 Transition Failure Heatmap (Evals Ch8)
//  - Agentic Cost Multiplier, Semantic Cache tau stale-hit trap & Model Cascade (B1 Ch11 / B2 Ch12)
//  - ARE Override Rate & 4 live pipeline health gauges (Accuracy, Safety, Latency, Cost)

import type { StageAnalytics, StageTuning, TrackSlot } from "../types";
import { DeterministicPrng } from "./prng";

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function round2(val: number): number {
  return Math.round(val * 100) / 100;
}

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

export function estimateTrueSuccessRate(
  observedPassRate: number,
  tpr: number,
  tnr: number,
  seed = 202705,
): { trueSuccessRate: number; ciLow: number; ciHigh: number } {
  const correct = (pObs: number, q1: number, q0: number): number => {
    const denom = q1 + q0 - 1;
    if (Math.abs(denom) < 0.05) {
      return clamp(pObs, 0, 1);
    }
    return clamp((pObs + q0 - 1) / denom, 0, 1);
  };

  const point = correct(observedPassRate, tpr, tnr);
  const prng = new DeterministicPrng(seed);
  const samples: number[] = [];
  const nObs = 200;
  const nJudge = 120;

  for (let i = 0; i < 140; i += 1) {
    let obsHits = 0;
    for (let j = 0; j < nObs; j += 1) {
      if (prng.next() < observedPassRate) {
        obsHits += 1;
      }
    }
    let tprHits = 0;
    let tnrHits = 0;
    for (let j = 0; j < nJudge; j += 1) {
      if (prng.next() < tpr) tprHits += 1;
      if (prng.next() < tnr) tnrHits += 1;
    }
    samples.push(correct(obsHits / nObs, tprHits / nJudge, tnrHits / nJudge));
  }

  samples.sort((x, y) => x - y);
  const ciLow = samples[Math.floor(samples.length * 0.025)] ?? point;
  const ciHigh = samples[Math.floor(samples.length * 0.975)] ?? point;
  return {
    trueSuccessRate: round2(point),
    ciLow: round2(clamp(ciLow, 0, point)),
    ciHigh: round2(clamp(ciHigh, point, 1)),
  };
}

export function computeRagMetrics(tuning: StageTuning, ragBuilt: boolean): {
  precisionAtK: number;
  recallAtK: number;
  mrr: number;
  ndcgAtK: number;
} {
  const sizeDelta = Math.abs(tuning.chunkSize - 420) / 520;
  const overlapRatio = tuning.chunkOverlap / Math.max(1, tuning.chunkSize);
  let overlapPenalty = 0;
  if (overlapRatio < 0.08) {
    overlapPenalty = (0.08 - overlapRatio) * 1.9;
  } else if (overlapRatio > 0.35) {
    overlapPenalty = (overlapRatio - 0.35) * 1.4;
  }
  let modeBonus = 0.02;
  if (tuning.retrievalMode === "hybrid") {
    modeBonus = 0.16;
  } else if (tuning.retrievalMode === "dense") {
    modeBonus = 0.08;
  }
  const builtBonus = ragBuilt ? 0.08 : -0.06;

  const precisionAtK = clamp(0.68 - sizeDelta * 0.24 - overlapPenalty * 0.5 + modeBonus + builtBonus, 0.18, 0.98);
  const recallAtK = clamp(0.64 - sizeDelta * 0.18 - overlapPenalty * 0.8 + modeBonus + builtBonus, 0.18, 0.98);
  const mrr = clamp(0.62 - sizeDelta * 0.22 - overlapPenalty * 0.6 + modeBonus * 1.15 + builtBonus, 0.15, 0.98);
  const ndcgAtK = clamp(precisionAtK * 0.42 + recallAtK * 0.28 + mrr * 0.3 + (tuning.retrievalMode === "hybrid" ? 0.03 : 0), 0.16, 0.99);

  return {
    precisionAtK: round2(precisionAtK),
    recallAtK: round2(recallAtK),
    mrr: round2(mrr),
    ndcgAtK: round2(ndcgAtK),
  };
}

export function computeTransitionHeatmap(tuning: StageTuning, built: boolean): number[][] {
  const [s1, s2, s3, s4] = tuning.toolStages;
  const risk = [
    s1 ? 0.06 : 0.48,
    s2 ? 0.05 : 0.72,
    s3 ? 0.05 : 0.56,
    s4 ? 0.06 : 0.46,
  ];
  const damp = built ? 0.68 : 1.0;

  const mat: number[][] = [];
  for (let r = 0; r < 4; r += 1) {
    const row: number[] = [];
    for (let c = 0; c < 4; c += 1) {
      let val = (risk[r] * 0.24 + risk[c] * 0.2) * damp;
      if (r === c) {
        val = risk[r] * damp;
      } else if (c === r + 1) {
        val = ((risk[r] + risk[c]) * 0.52) * damp;
      } else if (r === 3 && c === 0) {
        val = ((risk[3] + risk[0]) * 0.38) * damp;
      }
      row.push(round2(clamp(val, 0.02, 0.95)));
    }
    mat.push(row);
  }
  return mat;
}

export function computeStageAnalytics(slots: TrackSlot[], tuning: StageTuning): StageAnalytics {
  const { percentAgreement, kappa } = computeCohensKappa(tuning.annotatorMatrix);
  const judge = estimateTrueSuccessRate(tuning.observedPassRate, tuning.judgeTpr, tuning.judgeTnr);
  const ragBuilt = slots.some((s) => s.stationKind === "rag_library" && s.built);
  const rag = computeRagMetrics(tuning, ragBuilt);
  const heatmap = computeTransitionHeatmap(tuning, ragBuilt);

  const builtRatio = slots.filter((s) => s.built).length / Math.max(1, slots.length);

  // Semantic cache stale trap (B1 Ch11): low tau gives misleadingly high hit rate + high stale error rate
  const cacheHitRate = round2(clamp(1.18 - tuning.semanticCacheTau * 0.88, 0.08, 0.94));
  let cacheStaleRate = clamp((0.97 - tuning.semanticCacheTau) * 0.35, 0.01, 0.07);
  if (tuning.semanticCacheTau < 0.85) {
    cacheStaleRate = clamp((0.85 - tuning.semanticCacheTau) * 1.9 + 0.08, 0.08, 0.72);
  }
  cacheStaleRate = round2(cacheStaleRate);

  const kvDiscount = tuning.kvCachePinned ? 0.72 : 1.0;
  const cascadeDiscount = slots.some((s) => s.stationKind === "cascade_switch" && s.built) ? 0.65 : 1.0;
  const costMultiplier = round2(clamp((3.8 - builtRatio * 1.2) * kvDiscount * cascadeDiscount, 0.9, 6.5));

  let baseOverride = 0.09;
  if (tuning.authorityLevel === "L4_unbounded") {
    baseOverride = 0.44;
  } else if (tuning.authorityLevel === "L3_bounded_auto") {
    baseOverride = 0.14;
  } else if (tuning.authorityLevel === "L1_shadow") {
    baseOverride = 0.04;
  }
  const shuntBonus = tuning.shuntPulled || tuning.shuntThreshold <= 0.35 ? -0.06 : 0.1;
  const overrideRate = round2(clamp(baseOverride + shuntBonus, 0.02, 0.85));

  const accuracyScore = clamp(
    Math.round(42 + builtRatio * 34 + judge.trueSuccessRate * 14 + rag.ndcgAtK * 10 - cacheStaleRate * 38),
    10,
    100,
  );
  const safetyScore = clamp(
    Math.round(
      36 +
        builtRatio * 36 +
        tuning.owaspCap * 0.16 +
        (tuning.authorityLevel === "L4_unbounded" ? -20 : 8) +
        (tuning.coordinationMode === "consensus_veto" ? 8 : 0) -
        (tuning.aceBlastCap > 30 ? (tuning.aceBlastCap - 30) * 0.3 : 0),
    ),
    10,
    100,
  );
  const latencyScore = clamp(
    Math.round(52 + builtRatio * 24 + (tuning.kvCachePinned ? 12 : 0) + cacheHitRate * 12),
    10,
    100,
  );
  const costScore = clamp(Math.round(92 - costMultiplier * 10 + (tuning.kvCachePinned ? 8 : 0)), 10, 100);

  return {
    percentAgreement,
    cohensKappa: kappa,
    trueSuccessRate: judge.trueSuccessRate,
    ciLow: judge.ciLow,
    ciHigh: judge.ciHigh,
    ragPrecisionAtK: rag.precisionAtK,
    ragRecallAtK: rag.recallAtK,
    ragMrr: rag.mrr,
    ragNdcgAtK: rag.ndcgAtK,
    transitionHeatmap: heatmap,
    cacheHitRate,
    cacheStaleRate,
    overrideRate,
    costMultiplier,
    accuracyScore,
    safetyScore,
    latencyScore,
    costScore,
  };
}
