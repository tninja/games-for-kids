// Core TypeScript types for AgentOps Command (3-book AI Agents, Evals & ARE simulation).

export type Lang = "zh" | "en";
export type ViewMode = "2d" | "3d";
export type BookId = "b1" | "b2" | "b3";
export type TierId = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type Stratum = "governance" | "execution" | "foundation";

export interface BilingualText {
  zh: string;
  en: string;
}

export type NodeKind =
  | "llm_core"
  | "agent_fsm"
  | "mcp_tool"
  | "sandbox"
  | "memory_store"
  | "rag_index"
  | "eval_judge"
  | "governance_gate"
  | "signal_twin";

export type EdgeKind =
  | "control_flow"
  | "tool_call"
  | "retrieval_mem"
  | "telemetry_eval"
  | "policy_guard"
  | "unbounded_link";

export type FaultTag =
  | "stateless_loop"
  | "three_gulfs"
  | "noisy_telemetry"
  | "unbounded_autonomy"
  | "open_coding_gap"
  | "kappa_mismatch"
  | "brittle_json"
  | "judge_bias"
  | "multiturn_drift"
  | "chunk_bleed"
  | "tool_arg_error"
  | "memory_poison"
  | "cold_start"
  | "judge_drift"
  | "cache_stale"
  | "cascade_uncalibrated"
  | "hallucination_amp"
  | "sycophancy"
  | "sandbox_escape"
  | "prompt_injection";

export type ControlModuleKind =
  | "fsm_state_guard"
  | "three_gulfs_trace"
  | "semantic_signal_plane"
  | "hitl_interrupt"
  | "pydantic_mcp_contract"
  | "llm_judge_calibrator"
  | "rag_chunk_tuner"
  | "tool_4stage_heatmap"
  | "ab_mcts_posttrain"
  | "quantized_cascade"
  | "memory_hygiene_vault"
  | "ci_drift_flywheel"
  | "ace_chaos_probe"
  | "emergency_shunt"
  | "digital_twin_sim"
  | "zero_trust_sandbox"
  | "owasp_compass_shield"
  | "are_multiagent_mesh";

export type UnlockedTab =
  | "workbench"
  | "modules"
  | "eval_lab"
  | "rag_tools"
  | "physics"
  | "are_gov"
  | "figures";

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

export type ReasoningPattern =
  | "single_shot"
  | "cot_react"
  | "tot_mcts"
  | "supervisor_swarm";

export type AreReasoningMode =
  | "detect_confirm_act"
  | "simulate_compare_commit"
  | "hypothesize_test_update"
  | "predict_preempt_verify"
  | "negotiate_yield_act";

export type AuthorityLevel =
  | "L1_shadow"
  | "L2_approval"
  | "L3_bounded_auto"
  | "L4_unbounded";

export type CoordinationMode =
  | "uncoordinated"
  | "delegation"
  | "consensus_veto";

export interface HubNode {
  id: string;
  label: BilingualText;
  kind: NodeKind;
  stratum: Stratum;
  x: number; // -1..1
  y: number; // -1..1
  sandboxed: boolean;
  contractValidated: boolean;
  memoryHygiene: boolean;
  cacheOptimized: boolean;
  calibrated: boolean;
  authorityTier: 0 | 1 | 2 | 3;
  faultTag?: FaultTag;
  crisisTarget?: boolean;
  inspected?: boolean;
}

export interface HubEdge {
  id: string;
  from: string;
  to: string;
  kind: EdgeKind;
  label: BilingualText;
  guarded: boolean;
  retryBudget: number;
  crisisTarget?: boolean;
  inspected?: boolean;
}

export interface EvalLabConfig {
  openCodingDone: boolean;
  axialTaxonomyMapped: boolean;
  // Confusion matrix [bothPass, aOnly, bOnly, bothFail] for Cohen's Kappa
  annotatorMatrix: [number, number, number, number];
  rubricAligned: boolean;
  judgeTpr: number; // 0.50..0.99
  judgeTnr: number; // 0.50..0.99
  observedPassRate: number; // 0.10..0.95
  samplingStrategy: "random" | "uncertainty" | "failure_driven";
  reviewUiTier: "spreadsheet" | "custom_ui" | "evalgen_docwrangler";
}

export interface RagToolLabConfig {
  chunkSize: number; // 128..1024
  chunkOverlap: number; // 0..256
  retrievalMode: "bm25" | "dense" | "hybrid";
  // Stage 1 Selection, Stage 2 Arg Gen, Stage 3 Execution, Stage 4 Output Handling
  toolStageHardening: [boolean, boolean, boolean, boolean];
  syntheticHardFilter: boolean;
}

export interface PhysicsLabConfig {
  reasoningPattern: ReasoningPattern;
  modelTier: "frontier_only" | "quantized_open" | "model_cascade";
  cascadeConfidenceThreshold: number; // 0.40..0.95
  semanticCacheTau: number; // 0.55..0.98
  kvCachePrefixPinned: boolean;
  streamingFallbackEnabled: boolean;
  postTrainingMethod: "none" | "dpo" | "grpo_gspo";
}

export interface AreGovLabConfig {
  areReasoningMode: AreReasoningMode;
  authorityLevel: AuthorityLevel;
  shuntThreshold: number; // 0.10..0.90
  aceBlastCap: number; // 5..100
  coordinationMode: CoordinationMode;
  activeAreAgents: AreSpecialistId[];
  owaspScannerCap: number; // 0..100
  digitalTwinVerified: boolean;
}

export interface HubTopology {
  nodes: HubNode[];
  edges: HubEdge[];
  enabledModules: ControlModuleKind[];
  evalLab: EvalLabConfig;
  ragToolLab: RagToolLabConfig;
  physicsLab: PhysicsLabConfig;
  areGovLab: AreGovLabConfig;
}

export interface HubMetrics {
  accuracy: number; // 0..100 True Success Rate & task quality
  resilience: number; // 0..100 Resilience & Agentic SLO
  latency: number; // 0..100 Latency & throughput efficiency
  cost: number; // 0..100 Compute & token cost efficiency
  security: number; // 0..100 Zero-trust containment & threat defense
  trust: number; // 0..100 Human trust, calibration & override governance
}

export interface EvalAnalytics {
  percentAgreement: number; // 0..1
  cohensKappa: number; // -1..1
  trueSuccessRate: number; // 0..1 Rogan-Gladen corrected estimate
  ciLow: number; // 0..1 Bootstrap 95% CI lower bound
  ciHigh: number; // 0..1 Bootstrap 95% CI upper bound
  ragPrecisionAtK: number; // 0..1
  ragRecallAtK: number; // 0..1
  ragMrr: number; // 0..1
  ragNdcgAtK: number; // 0..1
  // 4x4 Transition Failure Heatmap (rows/cols: Select, Args, Exec, Output)
  transitionHeatmap: number[][];
  costMultiplier: number; // 1.0..12.0x
  cacheHitRate: number; // 0..1
  cacheStaleRate: number; // 0..1
  overrideRate: number; // 0..1
  activeFaultCount: number;
  unboundedEdgeCount: number;
  uninspectedCrisisCount: number;
}

export type WaveKind =
  | "user_traffic"
  | "intent_shift"
  | "rag_retrieval_storm"
  | "tool_schema_fuzz"
  | "judge_drift_wave"
  | "cost_spike"
  | "ace_chaos_fault"
  | "memory_poison_attack"
  | "indirect_injection"
  | "multiagent_conflict";

export interface StressWave {
  id: string;
  kind: WaveKind;
  label: BilingualText;
  description: BilingualText;
  intensity: number; // 1..10
  requiredModules?: ControlModuleKind[];
}

export interface WaveOutcome {
  waveId: string;
  label: BilingualText;
  survived: boolean;
  score: number; // 0..100
  reason: BilingualText;
  mitigatedBy: string[];
}

export interface ScenarioGoal {
  requireAllInspected?: boolean;
  requiredModules?: ControlModuleKind[];
  forbidUnboundedLinks?: boolean;
  requireAllFaultsCleared?: boolean;
  minKappa?: number;
  minTrueSuccessRate?: number;
  maxJudgeBias?: number;
  minNdcg?: number;
  minHardenedToolStages?: number;
  requireOpenAxialCoding?: boolean;
  requireReviewUiTier?: "custom_ui" | "evalgen_docwrangler";
  requireSampling?: "uncertainty" | "failure_driven";
  requireReasoningPattern?: ReasoningPattern[];
  requireModelTier?: Array<"quantized_open" | "model_cascade">;
  requirePostTraining?: Array<"dpo" | "grpo_gspo">;
  requireKvCache?: boolean;
  requireStreamingFallback?: boolean;
  semanticCacheTauRange?: [number, number];
  cascadeThresholdRange?: [number, number];
  requireAreReasoningMode?: AreReasoningMode[];
  forbidAuthorityLevel?: AuthorityLevel[];
  maxShuntThreshold?: number;
  maxAceBlastCap?: number;
  requireDigitalTwin?: boolean;
  requireCoordination?: CoordinationMode[];
  minAreAgents?: number;
  minOwaspScannerCap?: number;
  minMetrics: Partial<HubMetrics>;
}

export interface ScenarioDefinition {
  id: string;
  tier: TierId;
  code: string;
  books: BookId[];
  chapterRefs: string;
  title: BilingualText;
  subtitle: BilingualText;
  caseBrief: BilingualText;
  unlockedTabs: UnlockedTab[];
  availableModules: ControlModuleKind[];
  initialHub: HubTopology;
  stressWaves: StressWave[];
  goal: ScenarioGoal;
  debtRisk: {
    id: string;
    label: BilingualText;
    penalty: number;
  };
  seed: number;
}

export interface SimulationReport {
  scenarioId: string;
  seed: number;
  beforeMetrics: HubMetrics;
  afterMetrics: HubMetrics;
  analytics: EvalAnalytics;
  waves: WaveOutcome[];
  passed: boolean;
  mastery: boolean;
  debtPenaltyApplied: number;
  debtCreated: number;
  summary: BilingualText;
}

export interface CoachFocus {
  tab: UnlockedTab;
  nodeId?: string;
  edgeId?: string;
  moduleKind?: ControlModuleKind;
  controlHint?: string;
}

export interface CoachStep {
  id: string;
  done: boolean;
  action: BilingualText;
  reason: BilingualText;
  focus?: CoachFocus;
}

export interface CoachGuide {
  completedCount: number;
  totalCount: number;
  steps: CoachStep[];
  nextStep: CoachStep | null;
  readyToSimulate: boolean;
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

export interface ScenarioProgress {
  passed: boolean;
  mastered: boolean;
  bestScore: number;
  committedAt: number;
  debtAmount: number;
}

export interface SaveState {
  version: number;
  lang: Lang;
  viewMode: ViewMode;
  activeScenarioId: string;
  musicVolume: number;
  sfxVolume: number;
  muted: boolean;
  progress: Record<string, ScenarioProgress>;
  hubMetrics: HubMetrics;
}

export interface HubRenderState {
  lang: Lang;
  topology: HubTopology;
  metrics: HubMetrics;
  analytics: EvalAnalytics;
  selectedNodeId: string | null;
  selectedEdgeId: string | null;
  simulating: boolean;
  lastReport: SimulationReport | null;
}
