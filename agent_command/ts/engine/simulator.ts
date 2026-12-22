// Pure deterministic real-time pipeline tower-defense & Trace Forensics simulator for AgentOps Diorama V2.
// Drives moving Request Capsules along miniature tracks, resolves built station defenses & tuning thresholds,
// emits visual sparks/smoke/shields, and verifies stage mastery cleanly under fixed seeds.

import type {
  AreSpecialistId,
  BilingualText,
  CapsuleThreat,
  LiveCapsule,
  StageDefinition,
  StageRuntime,
  StageTuning,
  TrackSlot,
} from "../types";
import { computeStageAnalytics } from "./metrics";
import { DeterministicPrng } from "./prng";

const SECURITY_THREATS = new Set<CapsuleThreat>([
  "sandbox_escape",
  "prompt_injection",
  "memory_poison",
]);

export function cloneTuning(t: StageTuning): StageTuning {
  return {
    ...t,
    annotatorMatrix: [...t.annotatorMatrix] as [number, number, number, number],
    toolStages: [...t.toolStages] as [boolean, boolean, boolean, boolean],
    activeAreAgents: [...t.activeAreAgents],
  };
}

export function cloneSlots(slots: TrackSlot[]): TrackSlot[] {
  return slots.map((s) => ({
    ...s,
    label: { ...s.label },
    handlesThreats: [...s.handlesThreats],
    code: {
      ...s.code,
      title: { ...s.code.title },
      explanation: { ...s.code.explanation },
    },
  }));
}

export function createStageRuntime(stage: StageDefinition, lessonRead = false): StageRuntime {
  const rt: StageRuntime = {
    stageId: stage.id,
    lessonRead,
    slots: cloneSlots(stage.slots),
    tuning: cloneTuning(stage.initialTuning),
    stampedTraceIds: [],
    capsules: [],
    particles: [],
    deliveredCount: 0,
    blockedCount: 0,
    crashedCount: 0,
    cleanStreak: 0,
    paused: !lessonRead,
    speedMultiplier: 1,
    elapsedSec: 0,
    spawnAccumulator: 0,
    spawnCounter: 0,
    prngSeed: stage.seed,
    mastered: false,
  };

  // Pre-seed 2 capsules on the track so the scene looks alive right when the player starts the lab
  spawnNextCapsule(stage, rt, 0.08);
  spawnNextCapsule(stage, rt, 0.36);
  return rt;
}

export function completeLesson(rt: StageRuntime): StageRuntime {
  const next = cloneRuntime(rt);
  next.lessonRead = true;
  next.paused = false;
  return next;
}

function cloneRuntime(rt: StageRuntime): StageRuntime {
  return {
    ...rt,
    slots: cloneSlots(rt.slots),
    tuning: cloneTuning(rt.tuning),
    stampedTraceIds: [...rt.stampedTraceIds],
    capsules: rt.capsules.map((c) => ({ ...c, label: { ...c.label } })),
    particles: rt.particles.map((p) => ({ ...p })),
  };
}

function spawnNextCapsule(stage: StageDefinition, rt: StageRuntime, startProgress = 0): void {
  const prng = new DeterministicPrng(rt.prngSeed + rt.spawnCounter * 97 + 13);
  const cases = stage.traceCases;
  // Cycle through normal & stage threat capsules so players see real threats quickly
  const isNormal = rt.spawnCounter % 3 === 0;
  let threat: CapsuleThreat = "normal";
  let label: BilingualText = { zh: "常规请求", en: "Normal Request" };
  let traceCaseId = cases[0]?.id ?? "trace-0";

  if (!isNormal && cases.length > 0) {
    const tc = cases[rt.spawnCounter % cases.length];
    threat = tc.threat;
    label = { ...tc.capsuleLabel };
    traceCaseId = tc.id;
  } else if (cases.length > 0) {
    traceCaseId = cases[0].id;
    label = { zh: `用户请求 #${101 + rt.spawnCounter}`, en: `Request #${101 + rt.spawnCounter}` };
  }

  rt.spawnCounter += 1;
  const speed = 0.145 + prng.next() * 0.025;
  const cap: LiveCapsule = {
    id: `cap-${rt.spawnCounter}`,
    progress: startProgress,
    speed,
    threat,
    label,
    traceCaseId,
    status: "moving",
    ageAfterEnd: 0,
    spawnTick: rt.spawnCounter,
  };
  rt.capsules.push(cap);
}

// Determines whether a built station + current mathematical tuning successfully neutralizes a given capsule threat.
export function doesStationNeutralize(
  slot: TrackSlot,
  threat: CapsuleThreat,
  slots: TrackSlot[],
  tuning: StageTuning,
): boolean {
  if (!slot.built || !slot.handlesThreats.includes(threat)) {
    return false;
  }
  const an = computeStageAnalytics(slots, tuning);

  if (threat === "rubric_dispute" && an.cohensKappa < 0.75) {
    return false;
  }
  if ((threat === "judge_false_pos" || threat === "judge_drift") && (tuning.judgeTpr < 0.88 || tuning.judgeTnr < 0.88)) {
    return false;
  }
  if (threat === "rag_bleed" && an.ragNdcgAtK < 0.82) {
    return false;
  }
  if (threat === "tool_bad_arg" && tuning.toolStages.filter(Boolean).length < 4) {
    return false;
  }
  if (threat === "stale_cache" && (tuning.semanticCacheTau < 0.86 || tuning.semanticCacheTau > 0.95)) {
    return false;
  }
  if (threat === "compute_heavy" && !tuning.kvCachePinned && (tuning.cascadeThreshold < 0.7 || tuning.cascadeThreshold > 0.89)) {
    return false;
  }
  if (threat === "chaos_cascade") {
    if (tuning.authorityLevel === "L4_unbounded" || tuning.aceBlastCap > 25 || tuning.shuntThreshold > 0.35) {
      return false;
    }
    if (!tuning.digitalTwinVerified) {
      return false;
    }
  }
  if (threat === "prompt_injection" && tuning.owaspCap < 85) {
    return false;
  }
  if (threat === "agent_conflict" && (tuning.coordinationMode !== "consensus_veto" || tuning.activeAreAgents.length < 7)) {
    return false;
  }
  return true;
}

export function buildSlot(rt: StageRuntime, slotId: string): StageRuntime {
  const next = cloneRuntime(rt);
  const slot = next.slots.find((s) => s.id === slotId);
  if (slot) {
    slot.built = true;
    next.particles.push({
      id: `p-build-${next.elapsedSec.toFixed(2)}-${slotId}`,
      progress: slot.progress,
      kind: "spark",
      life: 1.0,
    });
  }
  return next;
}

export function stampTraceCase(
  stage: StageDefinition,
  rt: StageRuntime,
  traceId: string,
  choiceId: string,
): { runtime: StageRuntime; correct: boolean; feedback: BilingualText } {
  const tc = stage.traceCases.find((c) => c.id === traceId);
  if (!tc) {
    return {
      runtime: rt,
      correct: false,
      feedback: { zh: "未找到对应 Trace 案卷。", en: "Trace case not found." },
    };
  }
  const choice = tc.choices.find((ch) => ch.id === choiceId);
  const correct = choiceId === tc.correctTagId;
  const next = cloneRuntime(rt);
  if (correct && !next.stampedTraceIds.includes(traceId)) {
    next.stampedTraceIds.push(traceId);
  }
  return {
    runtime: next,
    correct,
    feedback: choice
      ? choice.feedback
      : { zh: "请选择一个根因印章。", en: "Select a root-cause stamp." },
  };
}

export function runAlignmentSession(rt: StageRuntime): StageRuntime {
  const next = cloneRuntime(rt);
  const [a, b, c, d] = next.tuning.annotatorMatrix;
  const rb = Math.floor(b * 0.78);
  const rc = Math.floor(c * 0.78);
  next.tuning.annotatorMatrix = [
    a + Math.ceil(rb * 0.5) + Math.floor(rc * 0.5),
    b - rb,
    c - rc,
    d + Math.floor(rb * 0.5) + Math.ceil(rc * 0.5),
  ];
  next.tuning.rubricAligned = true;
  return next;
}

export function updateTuning(rt: StageRuntime, patch: Partial<StageTuning>): StageRuntime {
  const next = cloneRuntime(rt);
  next.tuning = {
    ...next.tuning,
    ...patch,
    annotatorMatrix: patch.annotatorMatrix
      ? ([...patch.annotatorMatrix] as [number, number, number, number])
      : next.tuning.annotatorMatrix,
    toolStages: patch.toolStages
      ? ([...patch.toolStages] as [boolean, boolean, boolean, boolean])
      : next.tuning.toolStages,
    activeAreAgents: patch.activeAreAgents
      ? [...patch.activeAreAgents]
      : next.tuning.activeAreAgents,
  };
  return next;
}

export function toggleToolStage(rt: StageRuntime, stageIndex: 0 | 1 | 2 | 3): StageRuntime {
  const next = cloneRuntime(rt);
  next.tuning.toolStages[stageIndex] = !next.tuning.toolStages[stageIndex];
  return next;
}

export function toggleAreAgent(rt: StageRuntime, agentId: AreSpecialistId): StageRuntime {
  const next = cloneRuntime(rt);
  const idx = next.tuning.activeAreAgents.indexOf(agentId);
  if (idx >= 0) {
    next.tuning.activeAreAgents.splice(idx, 1);
  } else {
    next.tuning.activeAreAgents.push(agentId);
  }
  return next;
}

export function pullEmergencyShunt(rt: StageRuntime): StageRuntime {
  const next = cloneRuntime(rt);
  next.tuning.shuntPulled = true;
  next.tuning.authorityLevel = "L3_bounded_auto";
  next.tuning.shuntThreshold = Math.min(next.tuning.shuntThreshold, 0.28);
  next.tuning.aceBlastCap = Math.min(next.tuning.aceBlastCap, 15);
  return next;
}

export function isEngineeringGoalReady(stage: StageDefinition, rt: StageRuntime): boolean {
  const g = stage.goal;
  const an = computeStageAnalytics(rt.slots, rt.tuning);

  for (const sid of g.requiredSlotIds) {
    const slot = rt.slots.find((s) => s.id === sid);
    if (!slot || !slot.built) {
      return false;
    }
  }
  // Trace Forensics stamping is now an optional worked-example self-check, not a blocking quiz gate!
  if (g.minKappa !== undefined && an.cohensKappa < g.minKappa) {
    return false;
  }
  if (g.minJudgeTpr !== undefined && rt.tuning.judgeTpr < g.minJudgeTpr) {
    return false;
  }
  if (g.minJudgeTnr !== undefined && rt.tuning.judgeTnr < g.minJudgeTnr) {
    return false;
  }
  if (g.minNdcg !== undefined && an.ragNdcgAtK < g.minNdcg) {
    return false;
  }
  if (g.minHardenedToolStages !== undefined && rt.tuning.toolStages.filter(Boolean).length < g.minHardenedToolStages) {
    return false;
  }
  if (g.semanticCacheTauRange) {
    const [lo, hi] = g.semanticCacheTauRange;
    if (rt.tuning.semanticCacheTau < lo || rt.tuning.semanticCacheTau > hi) {
      return false;
    }
  }
  if (g.cascadeThresholdRange) {
    const [lo, hi] = g.cascadeThresholdRange;
    if (rt.tuning.cascadeThreshold < lo || rt.tuning.cascadeThreshold > hi) {
      return false;
    }
  }
  if (g.requireKvCache && !rt.tuning.kvCachePinned) {
    return false;
  }
  if (g.maxShuntThreshold !== undefined && rt.tuning.shuntThreshold > g.maxShuntThreshold) {
    return false;
  }
  if (g.maxAceBlastCap !== undefined && rt.tuning.aceBlastCap > g.maxAceBlastCap) {
    return false;
  }
  if (g.forbidL4Authority && rt.tuning.authorityLevel === "L4_unbounded") {
    return false;
  }
  if (g.requireDigitalTwin && !rt.tuning.digitalTwinVerified) {
    return false;
  }
  if (g.minOwaspCap !== undefined && rt.tuning.owaspCap < g.minOwaspCap) {
    return false;
  }
  if (g.requireConsensusVeto && rt.tuning.coordinationMode !== "consensus_veto") {
    return false;
  }
  if (g.minAreAgents !== undefined && rt.tuning.activeAreAgents.length < g.minAreAgents) {
    return false;
  }
  return true;
}

export interface TickEvents {
  delivered: number;
  blocked: number;
  crashed: number;
  newlyMastered: boolean;
}

// Advances real-time capsule simulation deterministically by dt seconds (pure, returns new runtime + audio cues).
export function tickStage(
  stage: StageDefinition,
  rt: StageRuntime,
  dtRaw: number,
): { runtime: StageRuntime; events: TickEvents } {
  const events: TickEvents = { delivered: 0, blocked: 0, crashed: 0, newlyMastered: false };
  if (rt.paused) {
    return { runtime: rt, events };
  }

  const next = cloneRuntime(rt);
  const dt = Math.min(0.1, Math.max(0.001, dtRaw)) * next.speedMultiplier;
  next.elapsedSec += dt;
  next.spawnAccumulator += dt;

  // Spawn fresh Request Capsule every 1.9 seconds (capped at 7 visible on track for clarity)
  if (next.spawnAccumulator >= 1.9 && next.capsules.filter((c) => c.status === "moving").length < 6) {
    next.spawnAccumulator -= 1.9;
    spawnNextCapsule(stage, next, 0);
  }

  // Decay visual particles
  for (const p of next.particles) {
    p.life -= dt * 1.4;
  }
  next.particles = next.particles.filter((p) => p.life > 0);

  // Advance capsules along the railway and evaluate station slots
  for (const cap of next.capsules) {
    if (cap.status !== "moving") {
      cap.ageAfterEnd += dt;
      continue;
    }

    const prevProg = cap.progress;
    cap.progress += cap.speed * dt;

    // Check every slot crossed during this tick
    if (cap.threat !== "normal") {
      for (const slot of next.slots) {
        if (!slot.handlesThreats.includes(cap.threat)) {
          continue;
        }
        if (prevProg < slot.progress && cap.progress >= slot.progress) {
          const ok = doesStationNeutralize(slot, cap.threat, next.slots, next.tuning);
          if (ok) {
            if (SECURITY_THREATS.has(cap.threat)) {
              cap.status = "blocked";
              cap.progress = slot.progress;
              next.blockedCount += 1;
              next.cleanStreak += 1;
              events.blocked += 1;
              next.particles.push({
                id: `p-sh-${cap.id}`,
                progress: slot.progress,
                kind: "shield",
                life: 1.0,
              });
            } else {
              // Threat healed in-flight -> turns into green passing capsule with sparkle!
              cap.threat = "normal";
              next.particles.push({
                id: `p-ok-${cap.id}`,
                progress: slot.progress,
                kind: "spark",
                life: 1.0,
              });
            }
          } else {
            cap.status = "crashed";
            cap.progress = slot.progress;
            cap.crashedAtSlotId = slot.id;
            next.crashedCount += 1;
            next.cleanStreak = 0;
            events.crashed += 1;
            next.particles.push({
              id: `p-sm-${cap.id}`,
              progress: slot.progress,
              kind: "smoke",
              life: 1.0,
            });
          }
          break;
        }
      }
    }

    // Reached Delivery Gate at track end (progress >= 1.0)
    if (cap.status === "moving" && cap.progress >= 1.0) {
      cap.progress = 1.0;
      if (cap.threat === "normal") {
        cap.status = "passed";
        next.deliveredCount += 1;
        next.cleanStreak += 1;
        events.delivered += 1;
        next.particles.push({
          id: `p-del-${cap.id}`,
          progress: 0.99,
          kind: "spark",
          life: 1.0,
        });
      } else {
        cap.status = "crashed";
        next.crashedCount += 1;
        next.cleanStreak = 0;
        events.crashed += 1;
        next.particles.push({
          id: `p-end-${cap.id}`,
          progress: 0.99,
          kind: "smoke",
          life: 1.0,
        });
      }
    }
  }

  // Keep crashed capsules around slightly longer (3.8s) so players can easily click them to open Trace Forensics
  next.capsules = next.capsules.filter((c) => {
    if (c.status === "moving") return true;
    if (c.status === "crashed") return c.ageAfterEnd < 3.8;
    return c.ageAfterEnd < 0.9;
  });

  // Check mastery
  const wasMastered = next.mastered;
  if (
    !wasMastered &&
    isEngineeringGoalReady(stage, next) &&
    next.cleanStreak >= stage.goal.targetCleanDeliveries
  ) {
    next.mastered = true;
    events.newlyMastered = true;
  }

  return { runtime: next, events };
}
