export type Language = "zh" | "en";
export type Bilingual = readonly [en: string, zh: string];

export type TierId = 1 | 2 | 3 | 4 | 5;

export type MissionId =
  | "m01"
  | "m02"
  | "m03"
  | "m04"
  | "m05"
  | "m06"
  | "m07"
  | "m08"
  | "m09"
  | "m10"
  | "m11"
  | "m12"
  | "m13"
  | "m14"
  | "m15"
  | "m16";

export type SlotKey =
  | "autonomy"
  | "verificationGate"
  | "toolSandbox"
  | "contextMode"
  | "specMode"
  | "tddMode"
  | "skillMode"
  | "subagentMode"
  | "longRunSafety"
  | "securityWard"
  | "factoryLine"
  | "maestroGovernance";

export type AutonomyLevel = "vibe_raw" | "tight_s2" | "calibrated_s3" | "harnessed_s4" | "unbounded_s5";
export type VerificationGateMode = "none" | "rubber_stamp" | "fast_types_lint" | "independent_oracle";
export type ToolSandboxMode = "wide_open" | "read_only_shell" | "isolated_worktree";
export type ContextMode = "starved" | "repo_dump" | "curated_adr" | "compacted_graph";
export type SpecMode = "vague_wish" | "prose_doc" | "executable_contract";
export type TddMode = "none" | "afterthought_tests" | "red_green_refactor";
export type SkillMode = "prose_tips" | "scripted_skill" | "anti_excuse_gc";
export type SubagentMode = "hovering_solo" | "shared_chaos_team" | "isolated_subagents" | "owned_squad";
export type LongRunSafetyMode = "blind_ralph" | "checkpoint_resume" | "breaker_contract";
export type SecurityWardMode = "gullible_open" | "prompt_warning" | "sieve_lock_gates";
export type FactoryLineMode = "ad_hoc_merge" | "six_step_redzone" | "compound_ratchet";
export type MaestroGovernanceMode = "surrender_overload" | "wip_capped" | "maestro_receipt_audit";

export interface HarnessConfig {
  autonomy: AutonomyLevel;
  verificationGate: VerificationGateMode;
  toolSandbox: ToolSandboxMode;
  contextMode: ContextMode;
  specMode: SpecMode;
  tddMode: TddMode;
  skillMode: SkillMode;
  subagentMode: SubagentMode;
  longRunSafety: LongRunSafetyMode;
  securityWard: SecurityWardMode;
  factoryLine: FactoryLineMode;
  maestroGovernance: MaestroGovernanceMode;
}

export type ChaosVector =
  | "none"
  | "edge_case_30pct"
  | "context_pollution_rot"
  | "ambiguous_spec_branch"
  | "poison_scroll_injection"
  | "reward_hacking_gremlin"
  | "midnight_runaway_storm"
  | "scale_debt_avalanche";

export type CircuitNodeId =
  | "intake"
  | "context"
  | "spec"
  | "core"
  | "tools"
  | "security"
  | "verifier"
  | "vault";

export type FrameSeverity = "ok" | "warn" | "breach";

export interface SimFrame {
  step: number;
  node: CircuitNodeId;
  severity: FrameSeverity;
  title: Bilingual;
  detail: Bilingual;
  completionPct: number;
  tokenBurn: number;
  wipLoad: number;
  gremlinActive: boolean;
  poisonActive: boolean;
}

export interface SimMetrics {
  completionPct: number;
  reliabilityNines: number;
  tokenCost: number;
  maestroWip: number;
  comprehensionSurplus: number;
  breaches: number;
  gremlinsIntercepted: number;
  passed: boolean;
}

export interface SimulationRun {
  frames: SimFrame[];
  metrics: SimMetrics;
  diagnostics: Bilingual[];
  summaryBadge: Bilingual;
}

export interface ForensicStep {
  index: number;
  node: CircuitNodeId;
  severity: FrameSeverity;
  actor: Bilingual;
  action: Bilingual;
  verdictOnPick: Bilingual;
}

export interface PassCriteria {
  minCompletion: number;
  minReliability: number;
  maxTokenCost: number;
  maxWip: number;
  minComprehension: number;
  requireZeroBreaches: boolean;
}

export type TaskScale = "small" | "medium" | "large" | "enterprise";
export type DeploymentTier = "quick" | "certified";

export interface IncidentArtifact {
  filePath: string;
  caption: Bilingual;
  snippet: string;
}

export interface LessonPoint {
  heading: Bilingual;
  body: Bilingual;
}

export interface MissionLesson {
  bridgeFromPrev: Bilingual;
  intro: Bilingual;
  points: readonly LessonPoint[];
  badExampleTitle: Bilingual;
  badExample: string;
  goodExampleTitle: Bilingual;
  goodExample: string;
  watchOut: Bilingual;
  nextTeaser: Bilingual;
}

export interface MissionSpec {
  id: MissionId;
  tier: TierId;
  order: number;
  taskScale: TaskScale;
  focusSlot: SlotKey;
  stageFocusSlots: readonly SlotKey[];
  title: Bilingual;
  subtitle: Bilingual;
  foundryStation: Bilingual;
  storyHook: Bilingual;
  engineeringEssence: Bilingual;
  incidentArtifact: IncidentArtifact;
  unlockedSlots: readonly SlotKey[];
  targetChaos: ChaosVector;
  brokenConfig: HarnessConfig;
  recommendedHint: Bilingual;
  forensicQuestion: Bilingual;
  forensicSteps: readonly ForensicStep[];
  culpritIndex: number;
  criteria: PassCriteria;
  book1Refs: Bilingual;
  book2Refs: Bilingual;
  featuredFigures: readonly string[];
}

export interface TierSpec {
  id: TierId;
  name: Bilingual;
  eraName: Bilingual;
  tagline: Bilingual;
  missions: readonly MissionId[];
}

export type FigureArchetype =
  | "loop"
  | "matrix"
  | "harness"
  | "context"
  | "spec"
  | "squad"
  | "security"
  | "factory"
  | "gate"
  | "ratchet"
  | "debt"
  | "maestro";

export interface CatalogData {
  book1Title: [string, string];
  book2Title: [string, string];
  book1: [string, number, string, string, string, string, MissionId][];
  book2: [string, number, string, string, string, string, MissionId, number][];
  figures: [string, number, string, string, string, string, MissionId, FigureArchetype][];
  reviewQuestions: [string, string, number, string, string, MissionId][];
}

export interface EmpireReport {
  era: TierId;
  deployedCount: number;
  quickShipCount: number;
  throughput: number;
  reliabilityNines: number;
  cfrPercent: number;
  dailyTokenCost: number;
  maestroWipLoad: number;
  comprehensionSurplus: number;
  avalancheActive: boolean;
  weakStations: MissionId[];
  headline: Bilingual;
}

export interface FoundryWorldState {
  version: 1;
  language: Language;
  soundEnabled: boolean;
  bgmEnabled: boolean;
  metaphorLabels: boolean;
  activeMission: MissionId;
  lessonsRead: MissionId[];
  forensicSolved: MissionId[];
  deployments: Partial<Record<MissionId, HarnessConfig>>;
  deploymentModes: Partial<Record<MissionId, DeploymentTier>>;
  exploredBookKeys: string[];
  masteredMissions: MissionId[];
  triageSolved: string[];
  empireTicks: number;
}
