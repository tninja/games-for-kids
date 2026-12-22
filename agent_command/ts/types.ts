// Core TypeScript types for AgentOps Diorama V2:
// Bright sunlit miniature pipeline tower-defense x Trace Forensics x Live Code Patching
// covering 100% of all 3 AI Agents books (39 chapters, 552 sections, 140 figures).

export type Lang = "zh" | "en";
export type ViewMode = "2d" | "3d";
export type BookId = "b1" | "b2" | "b3";
export type ActId = 1 | 2 | 3 | 4 | 5;

export interface BilingualText {
  zh: string;
  en: string;
}

export type StationKind =
  | "fsm_gate"
  | "trace_scanner"
  | "signal_tower"
  | "hitl_bridge"
  | "rubric_desk"
  | "pydantic_booth"
  | "judge_observatory"
  | "rag_library"
  | "grpo_forge"
  | "memory_vault"
  | "cascade_switch"
  | "flywheel_hub"
  | "shunt_lever"
  | "zero_trust_fort";

export type CapsuleThreat =
  | "normal"
  | "loop_trap"
  | "missing_field"
  | "noisy_alert"
  | "side_effect"
  | "rubric_dispute"
  | "brittle_json"
  | "judge_false_pos"
  | "rag_bleed"
  | "tool_bad_arg"
  | "compute_heavy"
  | "memory_poison"
  | "stale_cache"
  | "judge_drift"
  | "chaos_cascade"
  | "sandbox_escape"
  | "prompt_injection"
  | "agent_conflict";

export type TrackShape =
  | "s_curve"
  | "loop_branch"
  | "dual_rail"
  | "orbital_ring"
  | "fortress_hub";

export type TuningKind =
  | "kappa"
  | "judge"
  | "rag_tools"
  | "cache_cascade"
  | "shunt_are";

export type AreSpecialistId =
  | "observability"
  | "topology"
  | "policy"
  | "release"
  | "capacity"
  | "health"
  | "test"
  | "business_impact"
  | "learning";

export interface CodeBlueprint {
  language: "python" | "yaml" | "json";
  filename: string;
  title: BilingualText;
  brokenCode: string;
  patchedCode: string;
  explanation: BilingualText;
}

export interface TrackSlot {
  id: string;
  progress: number; // 0.18..0.84 along the diorama track
  stationKind: StationKind;
  label: BilingualText;
  handlesThreats: CapsuleThreat[];
  built: boolean;
  tuningKind?: TuningKind;
  code: CodeBlueprint;
}

export interface TraceChoice {
  id: string;
  label: BilingualText;
  feedback: BilingualText;
}

export interface TraceCase {
  id: string;
  capsuleLabel: BilingualText;
  threat: CapsuleThreat;
  inputSnippet: string;
  brokenOutputSnippet: string;
  correctTagId: string;
  choices: TraceChoice[];
  bookRef: string;
}

export interface StageTuning {
  annotatorMatrix: [number, number, number, number];
  rubricAligned: boolean;
  judgeTpr: number;
  judgeTnr: number;
  observedPassRate: number;
  chunkSize: number;
  chunkOverlap: number;
  retrievalMode: "bm25" | "dense" | "hybrid";
  toolStages: [boolean, boolean, boolean, boolean];
  semanticCacheTau: number;
  cascadeThreshold: number;
  kvCachePinned: boolean;
  shuntPulled: boolean;
  shuntThreshold: number;
  aceBlastCap: number;
  owaspCap: number;
  authorityLevel: "L1_shadow" | "L2_approval" | "L3_bounded_auto" | "L4_unbounded";
  coordinationMode: "uncoordinated" | "delegation" | "consensus_veto";
  activeAreAgents: AreSpecialistId[];
  digitalTwinVerified: boolean;
}

export interface StageGoal {
  requiredSlotIds: string[];
  requiredTraceIds: string[];
  minKappa?: number;
  minJudgeTpr?: number;
  minJudgeTnr?: number;
  minNdcg?: number;
  minHardenedToolStages?: number;
  semanticCacheTauRange?: [number, number];
  cascadeThresholdRange?: [number, number];
  requireKvCache?: boolean;
  maxShuntThreshold?: number;
  maxAceBlastCap?: number;
  forbidL4Authority?: boolean;
  requireDigitalTwin?: boolean;
  minOwaspCap?: number;
  requireConsensusVeto?: boolean;
  minAreAgents?: number;
  targetCleanDeliveries: number;
}

export interface LessonCard {
  tag: BilingualText;
  title: BilingualText;
  body: BilingualText;
}

export interface LessonTerm {
  term: string;
  plain: BilingualText;
}

export interface WorkedExample {
  title: BilingualText;
  whatHappened: BilingualText;
  whyItBroke: BilingualText;
  howToFix: BilingualText;
}

export interface StageLesson {
  stageId: string;
  headline: BilingualText;
  readTimeSec: number;
  cards: LessonCard[];
  keyTerms: LessonTerm[];
  workedExample: WorkedExample;
  takeaway: BilingualText;
}

export interface StageDefinition {
  id: string;
  act: ActId;
  code: string;
  books: BookId[];
  chapterRefs: string;
  title: BilingualText;
  subtitle: BilingualText;
  brief: BilingualText;
  trackShape: TrackShape;
  slots: TrackSlot[];
  traceCases: TraceCase[];
  initialTuning: StageTuning;
  goal: StageGoal;
  seed: number;
}

export type CapsuleStatus = "moving" | "passed" | "crashed" | "blocked";

export interface LiveCapsule {
  id: string;
  progress: number; // 0..1
  speed: number;
  threat: CapsuleThreat;
  label: BilingualText;
  traceCaseId: string;
  status: CapsuleStatus;
  crashedAtSlotId?: string;
  ageAfterEnd: number; // seconds after reaching end/crash for fade-out
  spawnTick: number;
}

export interface LiveParticle {
  id: string;
  progress: number;
  kind: "spark" | "smoke" | "shield";
  life: number; // 0..1
}

export interface StageRuntime {
  stageId: string;
  lessonRead: boolean;
  slots: TrackSlot[];
  tuning: StageTuning;
  stampedTraceIds: string[];
  capsules: LiveCapsule[];
  particles: LiveParticle[];
  deliveredCount: number;
  blockedCount: number;
  crashedCount: number;
  cleanStreak: number;
  paused: boolean;
  speedMultiplier: 1 | 2;
  elapsedSec: number;
  spawnAccumulator: number;
  spawnCounter: number;
  prngSeed: number;
  mastered: boolean;
}

export interface StageAnalytics {
  percentAgreement: number;
  cohensKappa: number;
  trueSuccessRate: number;
  ciLow: number;
  ciHigh: number;
  ragPrecisionAtK: number;
  ragRecallAtK: number;
  ragMrr: number;
  ragNdcgAtK: number;
  transitionHeatmap: number[][];
  cacheHitRate: number;
  cacheStaleRate: number;
  overrideRate: number;
  costMultiplier: number;
  accuracyScore: number;
  safetyScore: number;
  latencyScore: number;
  costScore: number;
}

export interface CoachStep {
  id: string;
  done: boolean;
  action: BilingualText;
  reason: BilingualText;
  focusKind: "lesson" | "slot" | "trace" | "tuning" | "watch";
  focusId?: string;
}

export interface CoachGuide {
  completedCount: number;
  totalCount: number;
  steps: CoachStep[];
  nextStep: CoachStep | null;
  readyForMastery: boolean;
}

export interface CatalogBook {
  id: BookId;
  titleEn: string;
  titleZh: string;
  author: string;
  roleEn: string;
  roleZh: string;
  edition: string;
  chapterCount: number;
  sectionCount: number;
  figureCount: number;
}

export interface CatalogChapter {
  id: string;
  bookId: BookId;
  number: number;
  titleEn: string;
  titleZh: string;
  partEn?: string;
  partZh?: string;
  scenarioId: string;
}

export interface CatalogSection {
  id: string;
  bookId: BookId;
  chapter: number;
  isAfterword?: boolean;
  level: number;
  titleEn: string;
  titleZh: string;
  scenarioId: string;
}

export interface CatalogFigure {
  id: string;
  bookId: BookId;
  chapter: number;
  number: string;
  captionEn: string;
  captionZh: string;
  archetype: string;
  scenarioId: string;
}

export interface CatalogData {
  generatedFrom: string;
  counts: {
    books: number;
    chapters: number;
    sections: number;
    figures: number;
  };
  books: CatalogBook[];
  chapters: CatalogChapter[];
  sections: CatalogSection[];
  figures: CatalogFigure[];
}

export interface StageProgress {
  mastered: boolean;
  bestStreak: number;
  completedAt: number;
}

export interface SaveState {
  version: number;
  lang: Lang;
  viewMode: ViewMode;
  activeStageId: string;
  musicVolume: number;
  sfxVolume: number;
  muted: boolean;
  learnedStages: string[];
  progress: Record<string, StageProgress>;
}

export interface DioramaRenderState {
  lang: Lang;
  stage: StageDefinition;
  runtime: StageRuntime;
  analytics: StageAnalytics;
  selectedSlotId: string | null;
  selectedCapsuleId: string | null;
}
