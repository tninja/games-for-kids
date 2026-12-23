// Canonical domain types for EvoCitadel: Living Architecture.

export type Language = "zh" | "en";
export type ViewMode = "2.5d" | "2d";

export interface BilingualText {
  zh: string;
  en: string;
}

export type NodeKind =
  | "monolith"
  | "service"
  | "ui"
  | "gateway"
  | "database"
  | "data_product"
  | "cots"
  | "legacy"
  | "sacrificial";

export type NodeLayer = "mid" | "root";

export type AntipatternKind =
  | "none"
  | "vendor_king"
  | "last_10_trap"
  | "leaky_abstraction"
  | "rdd_bloat"
  | "reporting_on_sor"
  | "customization_sprawl"
  | "big_ball_of_mud";

export type EdgeKind =
  | "import"
  | "sync_rpc"
  | "async_event"
  | "shared_db"
  | "contract_strict"
  | "contract_cdc"
  | "mesh_link";

export type ConnascenceKind =
  | "name"
  | "type"
  | "meaning"
  | "position"
  | "algorithm"
  | "execution"
  | "timing"
  | "value"
  | "identity";

export type SentinelKind =
  | "cycle_guard"
  | "main_sequence_guard"
  | "cyclomatic_herding"
  | "archunit_pkg"
  | "archunit_layer"
  | "archunit_inherit"
  | "archunit_annot"
  | "oss_legality"
  | "a11y_check"
  | "availability_probe"
  | "canary_load"
  | "chaos_monkey"
  | "correlation_tracer"
  | "cdc_contract"
  | "fidelity_check"
  | "security_zeroday"
  | "concurrency_probe"
  | "ai_generative";

export type SentinelScope = "atomic" | "holistic";
export type SentinelCadence = "triggered" | "continual" | "temporal";
export type SentinelInvocation = "automated" | "manual";

export type ArchUnitCheckType =
  | "package"
  | "class"
  | "inheritance"
  | "annotation"
  | "layer";

export type ExpandContractStage = "none" | "expand" | "migrate" | "contract";
export type GovernanceMode = "none" | "manual_board" | "just_enough_checklist";
export type TeamMode = "functional_silos" | "cross_functional_capabilities";
export type BudgetMode = "project_annual" | "product_continuous";
export type DataDuplicationMode = "shared_db" | "event_sync" | "cached_service" | "data_mesh";
export type ReferentialIntegrityMode = "native_db" | "event_ff";
export type StorageModel = "relational" | "polyglot_nonrelational";

export type StressWaveKind =
  | "feature_mutation"
  | "rating_v2_rollout"
  | "deploy_flood_60x"
  | "traffic_10x"
  | "schema_change"
  | "library_break"
  | "vendor_lockin"
  | "zero_day_cve"
  | "org_growth"
  | "ultimate_storm";

export type UnlockedTool =
  | "sentinels_basic"
  | "pipeline"
  | "metrics_cace"
  | "archunit"
  | "quanta_split"
  | "connascence_edit"
  | "data_evolution"
  | "guidelines_acl"
  | "antipattern_purge"
  | "conway_org";

export interface Vec2 {
  x: number; // Normalized layout coordinate in [-1, 1]
  z: number; // Normalized layout coordinate in [-1, 1]
}

export interface CitadelNode {
  id: string;
  label: BilingualText;
  kind: NodeKind;
  layer: NodeLayer;
  quantumId: string;
  teamId: string;
  tier: "ui" | "domain" | "infra" | "data";
  abstractness: number; // 0.0 to 1.0
  cyclomaticComplexity: number; // e.g., 4 to 38
  hasSidecar: boolean;
  hasAcl: boolean;
  hasServiceMesh: boolean;
  isSacrificial: boolean;
  antipattern: AntipatternKind;
  crisisTarget?: boolean;
  inspected?: boolean;
  health: number; // 0..100
  pos: Vec2;
}

export interface CitadelEdge {
  id: string;
  from: string;
  to: string;
  kind: EdgeKind;
  connascence: ConnascenceKind;
  crisisTarget?: boolean;
  inspected?: boolean;
}

export interface FitnessSentinel {
  id: string;
  kind: SentinelKind;
  scope: SentinelScope;
  cadence: SentinelCadence;
  invocation: SentinelInvocation;
  enabled: boolean;
}

export interface ArchUnitRule {
  id: string;
  checkType: ArchUnitCheckType;
  sourceTier: "ui" | "domain" | "infra" | "data";
  targetTier: "ui" | "domain" | "infra" | "data";
  policy: "forbid" | "require";
  enabled: boolean;
}

export interface DataEvolutionState {
  expandContractStage: ExpandContractStage;
  hasTwoPhaseCommit: boolean;
  hasTriggersOrStoredProcs: boolean;
  referentialIntegrityMode: ReferentialIntegrityMode;
  dataDuplicationMode: DataDuplicationMode;
  storageModel: StorageModel;
}

export interface PipelineConfig {
  fanOutParallel: boolean;
  canaryPercent: number; // 0, 10, 25, 50, 100
  governanceMode: GovernanceMode;
  deploymentsPerDay: number;
  internalVersioning: boolean;
  removeNeedlessVariability: boolean;
}

export interface OrgConfig {
  teamMode: TeamMode;
  teamSize: number; // 4..24
  budgetMode: BudgetMode;
  experimentationCulture: boolean;
  strategicDecision?: "evolve" | "sacrificial" | "rewrite_mud" | "sunset";
}

export interface CitadelTopology {
  nodes: CitadelNode[];
  edges: CitadelEdge[];
  sentinels: FitnessSentinel[];
  archUnitRules: ArchUnitRule[];
  data: DataEvolutionState;
  pipeline: PipelineConfig;
  org: OrgConfig;
}

export interface StressWave {
  id: string;
  kind: StressWaveKind;
  intensity: number; // 1..5
  label: BilingualText;
}

export interface SixDimensions {
  evolvability: number;
  cycleTime: number;
  resiliency: number;
  performance: number;
  security: number;
  cognitiveBudget: number;
}

export interface NodeCouplingMetric {
  nodeId: string;
  ca: number; // Afferent (incoming)
  ce: number; // Efferent (outgoing)
  instability: number; // I = Ce / (Ca + Ce)
  abstractness: number; // A
  distance: number; // D = |A + I - 1|
  zone: "main_sequence" | "zone_of_pain" | "zone_of_uselessness";
}

export interface EngineeringMetrics {
  cycles: string[][];
  coupling: NodeCouplingMetric[];
  avgDistance: number;
  maxCyclomatic: number;
  quantumCount: number;
  quantaGroups: string[][];
  connascenceScore: number; // Higher = worse coupling drag
  archUnitViolations: string[];
  conwayMisalignment: number; // 0..100 (higher = worse)
  activeAntipatterns: number;
  dsm: { nodeIds: string[]; matrix: number[][] };
}

export interface SimulationPulse {
  fromId: string;
  toId: string;
  kind: "mutation" | "intercept" | "corruption" | "deploy" | "data_sync";
}

export interface SimulationFrame {
  tick: number;
  waveId: string;
  waveKind: StressWaveKind;
  summary: BilingualText;
  pulses: SimulationPulse[];
  nodeHealth: Record<string, number>;
  intercepted: number;
  corrupted: number;
  dimensions: SixDimensions;
}

export interface SimulationReport {
  seed: number;
  before: SixDimensions;
  after: SixDimensions;
  beforeMetrics: EngineeringMetrics;
  afterMetrics: EngineeringMetrics;
  frames: SimulationFrame[];
  interceptedCount: number;
  corruptionEvents: number;
  violations: BilingualText[];
  passed: boolean;
  mastery: boolean;
  debtDelta: number; // Positive means technical debt added to persistent Citadel
  debtReason?: BilingualText;
}

export interface ScenarioGoal {
  minDimensions?: Partial<SixDimensions>;
  maxCycles?: number;
  minQuanta?: number;
  maxAvgDistance?: number;
  maxArchUnitViolations?: number;
  maxAntipatterns?: number;
  requireExpandContract?: ExpandContractStage;
  requireCrossFunctional?: boolean;
  requireProductBudget?: boolean;
  requireSentinels?: SentinelKind[];
  requireZero2PC?: boolean;
  requireNoTriggers?: boolean;
  requireNoSharedDb?: boolean;
  requireGovernanceMode?: GovernanceMode;
  requireStrategicDecision?: "evolve" | "sacrificial" | "rewrite_mud" | "sunset";
}

export type TechId =
  | "T01" | "T02" | "T03" | "T04" | "T05"
  | "T06" | "T07" | "T08" | "T09" | "T10"
  | "T11" | "T12" | "T13" | "T14" | "T15"
  | "T16" | "T17" | "T18" | "T19" | "T20";

export interface CivilopediaLesson {
  headline: BilingualText;
  plainExplain: BilingualText;
  keyPoints: BilingualText[];
  workedExample: {
    title: BilingualText;
    code: string;
    caption: BilingualText;
  };
  figureId: string;
}

export interface TechNode {
  id: TechId;
  chapter: number; // 1..9
  era: number; // 1..5
  col: number; // Layout column inside era (0..2)
  name: BilingualText;
  shortDesc: BilingualText;
  costRp: number;
  prerequisites: TechId[];
  unlocksTools: UnlockedTool[];
  unlocksSentinels: SentinelKind[];
  lesson: CivilopediaLesson;
}

export interface WonderDefinition {
  id: string;
  chapter: number;
  icon: string;
  name: BilingualText;
  effect: BilingualText;
  color: number;
}

export type AdvisorRole = "architect" | "devops" | "data" | "cfo";

export interface AdvisorMessage {
  role: AdvisorRole;
  name: BilingualText;
  icon: string;
  mood: "ok" | "warn" | "alert";
  text: BilingualText;
  focusTab?: "workbench" | "sentinels" | "metrics" | "data_org" | "tech";
}

export interface ChronicleEntry {
  chapterId: string;
  year: number;
  title: BilingualText;
  wonderName: BilingualText;
  mastery: boolean;
  quantaCount: number;
  evolvability: number;
}

export interface ChapterExpansion {
  addNodes?: CitadelNode[];
  addEdges?: CitadelEdge[];
  addArchUnitRules?: ArchUnitRule[];
  mutateNodes?: Array<{
    id: string;
    patch: Partial<
      Pick<
        CitadelNode,
        "abstractness" | "cyclomaticComplexity" | "antipattern" | "crisisTarget" | "health" | "teamId" | "kind"
      >
    >;
  }>;
  mutateData?: Partial<DataEvolutionState>;
  mutatePipeline?: Partial<PipelineConfig>;
  mutateOrg?: Partial<OrgConfig>;
}

export interface ScenarioDefinition {
  id: string; // CH1..CH9 or SANDBOX
  chapterNumber: number; // 1..9 (0 for SANDBOX)
  year: number; // 2016..2026
  era: number; // 1..5
  chapters: number[];
  title: BilingualText;
  subtitle: BilingualText;
  storyBridge: BilingualText; // Explicit narrative continuity link from the previous year!
  briefing: BilingualText;
  crisisPrompt: BilingualText;
  debrief: BilingualText;
  unlockedTools: UnlockedTool[];
  requiredTechs: TechId[];
  recommendedSentinels: SentinelKind[];
  rewardRp: number;
  wonder: WonderDefinition;
  expansion?: ChapterExpansion;
  initialCitadel: CitadelTopology;
  stressWaves: StressWave[];
  passGoal: ScenarioGoal;
  masteryGoal: ScenarioGoal;
  seed: number;
}

export interface CitadelDebtEntry {
  scenarioId: string;
  severity: number;
  label: BilingualText;
}

export interface SaveData {
  version: number;
  lang: Language;
  viewMode: ViewMode;
  musicVolume: number;
  sfxVolume: number;
  muted: boolean;
  currentScenarioId: string;
  currentYear: number;
  researchPoints: number;
  unlockedTechs: TechId[];
  builtWonders: string[];
  empireTopology: CitadelTopology | null;
  empireChapterReached: number; // Highest chapter whose expansion was merged into empireTopology
  chronicle: ChronicleEntry[];
  completedScenarios: string[];
  masteredScenarios: string[];
  inspectedFigures: string[];
  inspectedSections: string[];
  persistentDimensions: SixDimensions;
  debtLedger: CitadelDebtEntry[];
  totalGenerationsSimulated: number;
}

export interface CatalogChapter {
  chapter: number;
  part: { id: string; en: string; zh: string };
  titleEn: string;
  titleZh: string;
  line: number;
  anchor: string;
}

export interface CatalogSection {
  id: string;
  chapter: number;
  level: number;
  titleEn: string;
  titleZh: string;
  line: number;
  anchor: string;
  scenarioId: string;
  techId?: string;
  isCaseStudy: boolean;
}

export interface CatalogCaseStudy {
  id: string;
  chapter: number;
  titleEn: string;
  titleZh: string;
  line: number;
  anchor: string;
  scenarioId: string;
  techId?: string;
  sectionId: string;
}

export interface CatalogSidebar {
  id: string;
  chapter: number;
  titleEn: string;
  titleZh: string;
  line: number;
  anchor: string;
  scenarioId: string;
  techId?: string;
}

export type FigureArchetype =
  | "main-sequence"
  | "dsm-matrix"
  | "cycle-graph"
  | "pipeline"
  | "archunit-layers"
  | "spectrum-scale"
  | "expand-contract"
  | "mesh-sidecar"
  | "quantum-topology"
  | "message-flow"
  | "conway-teams"
  | "metric-curve"
  | "module-split"
  | "sentinel-shield"
  | "ecosystem-dimensions";

export interface CatalogFigure {
  id: string;
  chapter: number;
  number: string;
  captionEn: string;
  captionZh: string;
  altEn: string;
  anchor: string;
  line: number;
  scenarioId: string;
  techId?: string;
  archetype: FigureArchetype;
}

export interface BookCatalog {
  version: number;
  book: {
    titleEn: string;
    titleZh: string;
    authors: string[];
    publisher: string;
    penultimateWidgetsMentions: number;
  };
  counts: {
    parts: number;
    chapters: number;
    sections: number;
    caseStudies: number;
    sidebars: number;
    figures: number;
    scenarios: number;
    techs?: number;
    eras: number;
  };
  frontmatter: Array<{
    id: string;
    titleEn: string;
    titleZh: string;
    line: number;
    scenarioId: string;
  }>;
  chapters: CatalogChapter[];
  sections: CatalogSection[];
  caseStudies: CatalogCaseStudy[];
  sidebars: CatalogSidebar[];
  figures: CatalogFigure[];
}

export interface CitadelRenderState {
  topology: CitadelTopology;
  metrics: EngineeringMetrics;
  dimensions: SixDimensions;
  selectedNodeId: string | null;
  selectedEdgeId: string | null;
  activeFrame: SimulationFrame | null;
  lang: Language;
  beat: "inspect" | "engineer" | "simulate";
  era: number; // 1..5 drives visual era metamorphosis
  year: number;
  builtWonders: WonderDefinition[];
}
