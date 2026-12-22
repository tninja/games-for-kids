// 7 Progressive Tiers x 28 Playable Scenarios (S01..S28) + Full Master Sandbox
// covering 100% of all 3 AI Agents books (39 chapters, 552 sections, 140 figures).

import type {
  AreGovLabConfig,
  ControlModuleKind,
  EvalLabConfig,
  HubEdge,
  HubNode,
  HubTopology,
  PhysicsLabConfig,
  RagToolLabConfig,
  ScenarioDefinition,
  UnlockedTab,
} from "../types";

const ALL_MODULES: ControlModuleKind[] = [
  "fsm_state_guard",
  "three_gulfs_trace",
  "semantic_signal_plane",
  "hitl_interrupt",
  "pydantic_mcp_contract",
  "llm_judge_calibrator",
  "rag_chunk_tuner",
  "tool_4stage_heatmap",
  "ab_mcts_posttrain",
  "quantized_cascade",
  "memory_hygiene_vault",
  "ci_drift_flywheel",
  "ace_chaos_probe",
  "emergency_shunt",
  "digital_twin_sim",
  "zero_trust_sandbox",
  "owasp_compass_shield",
  "are_multiagent_mesh",
];

const ALL_TABS: UnlockedTab[] = [
  "workbench",
  "modules",
  "eval_lab",
  "rag_tools",
  "physics",
  "are_gov",
  "figures",
];

function baseEvalLab(overrides?: Partial<EvalLabConfig>): EvalLabConfig {
  return {
    openCodingDone: true,
    axialTaxonomyMapped: true,
    annotatorMatrix: [46, 3, 2, 49],
    rubricAligned: true,
    judgeTpr: 0.91,
    judgeTnr: 0.9,
    observedPassRate: 0.8,
    samplingStrategy: "uncertainty",
    reviewUiTier: "custom_ui",
    ...overrides,
  };
}

function baseRagToolLab(overrides?: Partial<RagToolLabConfig>): RagToolLabConfig {
  return {
    chunkSize: 420,
    chunkOverlap: 80,
    retrievalMode: "hybrid",
    toolStageHardening: [true, true, true, true],
    syntheticHardFilter: true,
    ...overrides,
  };
}

function basePhysicsLab(overrides?: Partial<PhysicsLabConfig>): PhysicsLabConfig {
  return {
    reasoningPattern: "cot_react",
    modelTier: "quantized_open",
    cascadeConfidenceThreshold: 0.78,
    semanticCacheTau: 0.91,
    kvCachePrefixPinned: true,
    streamingFallbackEnabled: true,
    postTrainingMethod: "dpo",
    ...overrides,
  };
}

function baseAreGovLab(overrides?: Partial<AreGovLabConfig>): AreGovLabConfig {
  return {
    areReasoningMode: "detect_confirm_act",
    authorityLevel: "L2_approval",
    shuntThreshold: 0.35,
    aceBlastCap: 20,
    coordinationMode: "delegation",
    activeAreAgents: ["observability", "topology", "policy", "health"],
    owaspScannerCap: 75,
    digitalTwinVerified: true,
    ...overrides,
  };
}

function makeNode(
  id: string,
  zh: string,
  en: string,
  kind: HubNode["kind"],
  stratum: HubNode["stratum"],
  x: number,
  y: number,
  opts?: Partial<HubNode>,
): HubNode {
  return {
    id,
    label: { zh, en },
    kind,
    stratum,
    x,
    y,
    sandboxed: false,
    contractValidated: false,
    memoryHygiene: false,
    cacheOptimized: false,
    calibrated: false,
    authorityTier: 1,
    ...opts,
  };
}

function makeEdge(
  id: string,
  from: string,
  to: string,
  kind: HubEdge["kind"],
  zh: string,
  en: string,
  opts?: Partial<HubEdge>,
): HubEdge {
  return {
    id,
    from,
    to,
    kind,
    label: { zh, en },
    guarded: kind !== "unbounded_link",
    retryBudget: kind === "unbounded_link" ? 3 : 1,
    ...opts,
  };
}

function makeHub(
  nodes: HubNode[],
  edges: HubEdge[],
  enabledModules: ControlModuleKind[],
  labs?: {
    evalLab?: Partial<EvalLabConfig>;
    ragToolLab?: Partial<RagToolLabConfig>;
    physicsLab?: Partial<PhysicsLabConfig>;
    areGovLab?: Partial<AreGovLabConfig>;
  },
): HubTopology {
  return {
    nodes,
    edges,
    enabledModules,
    evalLab: baseEvalLab(labs?.evalLab),
    ragToolLab: baseRagToolLab(labs?.ragToolLab),
    physicsLab: basePhysicsLab(labs?.physicsLab),
    areGovLab: baseAreGovLab(labs?.areGovLab),
  };
}

export const SCENARIOS: ScenarioDefinition[] = [
  // ======================== TIER 1: FOUNDATIONAL BLUEPRINT & SIGNAL PLANE ========================
  {
    id: "S01",
    tier: 1,
    code: "T1 · S01",
    books: ["b1"],
    chapterRefs: "B1 Ch1",
    title: { zh: "从静态 LLM 到有限/分层状态机", en: "From Static LLMs to FSM / HSM Agents" },
    subtitle: { zh: "AI Agents 第 1 章 · 基础蓝图与有限自主", en: "AI Agents Ch1 · Foundational Blueprint" },
    caseBrief: {
      zh: "你的第一台科研助手（AI Scientist 原型）用无状态 while 循环裸调大模型与工具，遇到模糊查询后陷入无限重试。请完成故障取证、加固状态迁移通道并启用 FSM/HSM 状态守卫。",
      en: "Your starter AI Scientist agent loops statelessly over an LLM and tools, spinning infinitely on ambiguous queries. Inspect the loop defect, harden the state edge, and enable the FSM/HSM State Guard.",
    },
    unlockedTabs: ["workbench", "modules", "figures"],
    availableModules: ["fsm_state_guard"],
    initialHub: makeHub(
      [
        makeNode("llm-1", "基础 LLM 核", "Base LLM Core", "llm_core", "foundation", -0.55, 0.05, { calibrated: true }),
        makeNode("fsm-1", "无状态循环代理", "Stateless Loop Agent", "agent_fsm", "execution", 0.0, 0.1, {
          faultTag: "stateless_loop",
          crisisTarget: true,
        }),
        makeNode("tool-1", "工具执行器", "Tool Runner", "mcp_tool", "execution", 0.58, -0.05),
      ],
      [
        makeEdge("e1", "llm-1", "fsm-1", "control_flow", "推理输出", "Reasoning Step"),
        makeEdge("e2", "fsm-1", "tool-1", "unbounded_link", "无终止循环调用", "Unbounded Loop Call", {
          crisisTarget: true,
        }),
        makeEdge("e3", "tool-1", "fsm-1", "telemetry_eval", "工具观察返回", "Observation Return"),
      ],
      [],
      { physicsLab: { reasoningPattern: "single_shot" } },
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "user_traffic",
        label: { zh: "常规多步任务流", en: "Multi-Step User Traffic" },
        description: { zh: "验证状态机能否按显式终态收敛", en: "Verifies finite state termination" },
        intensity: 4,
        requiredModules: ["fsm_state_guard"],
      },
      {
        id: "w2",
        kind: "intent_shift",
        label: { zh: "中途目标切换", en: "Mid-Run Goal Shift" },
        description: { zh: "验证 HSM 历史子状态恢复能力", en: "Tests HSM history state recovery" },
        intensity: 5,
        requiredModules: ["fsm_state_guard"],
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["fsm_state_guard"],
      minMetrics: { accuracy: 65, resilience: 62 },
    },
    debtRisk: {
      id: "debt-s01",
      label: { zh: "无状态隐式循环隐患", en: "Implicit Stateless Loop Debt" },
      penalty: 6,
    },
    seed: 101,
  },

  {
    id: "S02",
    tier: 1,
    code: "T1 · S02",
    books: ["b2"],
    chapterRefs: "B2 Pref, Ch1–2",
    title: { zh: "三大鸿沟与评估生命周期", en: "The Three Gulfs & Evaluation Lifecycle" },
    subtitle: { zh: "Evals 第 1–2 章 · 邮件处理流水线与基础组件", en: "Evals Ch1–2 · Email Pipeline & Eval Basics" },
    caseBrief: {
      zh: "客服邮件处理流水线（单步调用 + 对话 + 检索 + 工具）频频漏掉客户“改电话回访”的关键诉求，团队却不知道错在数据、提示规范还是模型泛化。开启三大鸿沟 Trace 采集，建立 Analyze→Measure→Improve 闭环。",
      en: "The support email pipeline misses key user requests across retrieval and tools, leaving engineers blind across the Gulfs of Comprehension, Specification, and Generalization. Enable Three Gulfs Trace Capture to close the Analyze-Measure-Improve loop.",
    },
    unlockedTabs: ["workbench", "modules", "figures"],
    availableModules: ["fsm_state_guard", "three_gulfs_trace"],
    initialHub: makeHub(
      [
        makeNode("email-llm", "邮件摘要 LLM", "Email Summary LLM", "llm_core", "foundation", -0.58, 0.15, {
          faultTag: "three_gulfs",
          crisisTarget: true,
        }),
        makeNode("email-rag", "历史工单检索", "Ticket Archive Retrieval", "rag_index", "foundation", -0.1, -0.35),
        makeNode("email-agent", "邮件处理 Agent", "Email Pipeline Agent", "agent_fsm", "execution", 0.2, 0.12, {
          contractValidated: true,
        }),
        makeNode("eval-gate", "评估飞轮台", "Analyze-Measure-Improve", "eval_judge", "governance", 0.56, 0.25),
      ],
      [
        makeEdge("e1", "email-rag", "email-llm", "retrieval_mem", "历史上下文", "Past Context"),
        makeEdge("e2", "email-llm", "email-agent", "unbounded_link", "黑盒无 Trace 传递", "Opaque Untraced Output", {
          crisisTarget: true,
        }),
        makeEdge("e3", "email-agent", "eval-gate", "telemetry_eval", "绝对/对比评估", "Absolute / Comparative Eval"),
      ],
      ["fsm_state_guard"],
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "user_traffic",
        label: { zh: "复合诉求邮件流", en: "Multi-Request Support Emails" },
        description: { zh: "检测规范鸿沟与遗漏字段", en: "Surfaces Specification Gulf omissions" },
        intensity: 4,
        requiredModules: ["three_gulfs_trace"],
      },
      {
        id: "w2",
        kind: "intent_shift",
        label: { zh: "长尾口语工单分布偏移", en: "Long-Tail Ticket Distribution Shift" },
        description: { zh: "检测泛化鸿沟与端到端追踪", en: "Tests Generalization Gulf visibility" },
        intensity: 5,
        requiredModules: ["three_gulfs_trace"],
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["three_gulfs_trace"],
      minMetrics: { accuracy: 68, trust: 65 },
    },
    debtRisk: {
      id: "debt-s02",
      label: { zh: "评估盲区与理解鸿沟债", en: "Evaluation Blindspot Debt" },
      penalty: 7,
    },
    seed: 102,
  },

  {
    id: "S03",
    tier: 1,
    code: "T1 · S03",
    books: ["b3"],
    chapterRefs: "B3 Pref, Ch1–2",
    title: { zh: "从 SRE 到 ARE 与语义遥测信号面", en: "From SRE to ARE & Semantic Signal Plane" },
    subtitle: { zh: "ARE 第 1–2 章 · 意图抽象与面向机器推理的观测", en: "ARE Ch1–2 · Intent & Decision-Ready Observability" },
    caseBrief: {
      zh: "人类值班节奏已跟不上系统变更速度。当前结账服务仅输出面向人类肉眼的平均值仪表盘，推理 Agent 无法识别依赖所有权与决策相关性。修复噪声遥测并开启语义遥测信号面。",
      en: "Human-paced SRE cannot keep up with system churn. Checkout emits human-only dashboard averages rather than typed topology & ownership signals. Remediate noisy telemetry and activate the Semantic Signal Plane.",
    },
    unlockedTabs: ["workbench", "modules", "figures"],
    availableModules: ["fsm_state_guard", "three_gulfs_trace", "semantic_signal_plane"],
    initialHub: makeHub(
      [
        makeNode("sig-raw", "原始平均值仪表盘", "Raw Avg Telemetry", "signal_twin", "foundation", -0.55, -0.25, {
          faultTag: "noisy_telemetry",
          crisisTarget: true,
        }),
        makeNode("topo-svc", "结账服务拓扑", "Checkout Dependency Graph", "agent_fsm", "execution", 0.0, 0.12),
        makeNode("are-obs", "ARE 决策边界", "ARE Decision Boundary", "governance_gate", "governance", 0.56, 0.25, {
          calibrated: true,
        }),
      ],
      [
        makeEdge("e1", "sig-raw", "topo-svc", "unbounded_link", "无语义原始告警洪水", "Raw Alert Flood", {
          crisisTarget: true,
        }),
        makeEdge("e2", "topo-svc", "are-obs", "telemetry_eval", "意图与所有权上报", "Intent & Ownership Signal"),
      ],
      ["fsm_state_guard", "three_gulfs_trace"],
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "user_traffic",
        label: { zh: "高频变更发布流", en: "High-Churn Release Traffic" },
        description: { zh: "验证机器可消费语义信号", en: "Verifies machine-consumable semantic telemetry" },
        intensity: 5,
        requiredModules: ["semantic_signal_plane"],
      },
      {
        id: "w2",
        kind: "ace_chaos_fault",
        label: { zh: "尾延迟局部抖动", en: "Tail-Latency Micro-Spike" },
        description: { zh: "均值掩盖异常时需语义信号捕获", en: "Tests semantic attribution beyond averages" },
        intensity: 5,
        requiredModules: ["semantic_signal_plane"],
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["semantic_signal_plane"],
      minMetrics: { resilience: 68, trust: 66 },
    },
    debtRisk: {
      id: "debt-s03",
      label: { zh: "告警噪声盲区债", en: "Alert Noise Blindness Debt" },
      penalty: 6,
    },
    seed: 103,
  },

  // ======================== TIER 2: REASONING, ERROR CODING & RESILIENCE ========================
  {
    id: "S04",
    tier: 2,
    code: "T2 · S04",
    books: ["b1"],
    chapterRefs: "B1 Ch2",
    title: { zh: "规划、反思、HITL 与多智能体编排", en: "Planning, ReAct, HITL & Multi-Agent Patterns" },
    subtitle: { zh: "AI Agents 第 2 章 · CoT / ToT / Supervisor / Swarm", en: "AI Agents Ch2 · CoT, ToT, HITL & Swarm" },
    caseBrief: {
      zh: "分层研究团队（Hierarchical Research Team）目前只靠单次直出提示词草率执行外部写操作，遇到副作用调用前没有任何人工中断审批。启用 HITL 中断闸，并将推理架构升级为 ReAct 或层级主管/蜂群。",
      en: "Your hierarchical research team runs single-shot prompts directly into side-effect tools with zero human interrupt gates. Enable HITL Command/Interrupt and upgrade reasoning to ReAct or Supervisor/Swarm.",
    },
    unlockedTabs: ["workbench", "modules", "eval_lab", "physics", "figures"],
    availableModules: ["fsm_state_guard", "three_gulfs_trace", "semantic_signal_plane", "hitl_interrupt"],
    initialHub: makeHub(
      [
        makeNode("sup-1", "研究主管 Agent", "Research Supervisor", "agent_fsm", "execution", -0.42, 0.22, {
          faultTag: "unbounded_autonomy",
          crisisTarget: true,
          authorityTier: 3,
        }),
        makeNode("wrk-1", "检索与撰稿蜂群", "Worker Swarm", "agent_fsm", "execution", 0.12, -0.05),
        makeNode("hitl-1", "LangGraph 审批闸", "LangGraph Interrupt Gate", "governance_gate", "governance", 0.54, 0.25),
        makeNode("ext-1", "外部副作用工具", "Side-Effect Action Tool", "mcp_tool", "execution", 0.55, -0.25),
      ],
      [
        makeEdge("e1", "sup-1", "wrk-1", "control_flow", "任务分解委派", "Task Delegation"),
        makeEdge("e2", "wrk-1", "ext-1", "unbounded_link", "越过审批直接触发副作用", "Unchecked Side-Effect Call", {
          crisisTarget: true,
        }),
        makeEdge("e3", "sup-1", "hitl-1", "policy_guard", "人工断点检查", "HITL Interrupt Hook"),
      ],
      ["fsm_state_guard", "three_gulfs_trace"],
      { physicsLab: { reasoningPattern: "single_shot" } },
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "intent_shift",
        label: { zh: "多分支开放研究任务", en: "Multi-Branch Research Query" },
        description: { zh: "检验 CoT/ReAct 或层级蜂群的推理规划", en: "Tests structured reasoning & reflection" },
        intensity: 5,
        requiredModules: ["hitl_interrupt"],
      },
      {
        id: "w2",
        kind: "tool_schema_fuzz",
        label: { zh: "高风险副作用写入请求", en: "High-Risk Side-Effect Action" },
        description: { zh: "验证 LangGraph 中断与安全恢复", en: "Verifies HITL interrupt before side effects" },
        intensity: 6,
        requiredModules: ["hitl_interrupt"],
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["hitl_interrupt"],
      requireReasoningPattern: ["cot_react", "tot_mcts", "supervisor_swarm"],
      minMetrics: { accuracy: 70, trust: 70 },
    },
    debtRisk: {
      id: "debt-s04",
      label: { zh: "副作用无人工审批债", en: "Unchecked Side-Effect Debt" },
      penalty: 7,
    },
    seed: 104,
  },

  {
    id: "S05",
    tier: 2,
    code: "T2 · S05",
    books: ["b2"],
    chapterRefs: "B2 Ch3",
    title: { zh: "误差分析：Open Coding 与 Axial 归类", en: "Error Analysis: Open & Axial Coding" },
    subtitle: { zh: "Evals 第 3 章 · 房产经纪助理真实轨迹解剖", en: "Evals Ch3 · Real Estate Assistant Traces" },
    caseBrief: {
      zh: "房产助理 Agent 频繁出现虚构看房档期、遗漏学区偏好等错误，团队急着直接买通用打分库却毫无起色。先点击告警取证，再在「评估校准台」完成 Open Coding 与 Axial 故障分类汇总。",
      en: "The Real Estate Assistant hallucinates tour slots and misses budget constraints. Inspect the trace backlog, then perform Open Coding and structure Axial Failure Modes in Eval Lab before writing automated evals.",
    },
    unlockedTabs: ["workbench", "modules", "eval_lab", "figures"],
    availableModules: ["fsm_state_guard", "three_gulfs_trace", "semantic_signal_plane", "hitl_interrupt"],
    initialHub: makeHub(
      [
        makeNode("re-agent", "房产经纪助理", "Real Estate Assistant", "agent_fsm", "execution", -0.48, 0.12),
        makeNode("trace-db", "合成元组与 Trace 池", "Synthetic Tuples & Traces", "signal_twin", "foundation", 0.0, -0.25, {
          faultTag: "open_coding_gap",
          crisisTarget: true,
        }),
        makeNode("coder-1", "误差编码显微镜", "Error Analysis Microscope", "eval_judge", "governance", 0.52, 0.2),
      ],
      [
        makeEdge("e1", "re-agent", "trace-db", "telemetry_eval", "轨迹落盘", "Trace Capture"),
        makeEdge("e2", "trace-db", "coder-1", "unbounded_link", "跳过人工读 Trace 直写泛化指标", "Skipped Trace Review", {
          crisisTarget: true,
        }),
      ],
      ["fsm_state_guard", "three_gulfs_trace"],
      { evalLab: { openCodingDone: false, axialTaxonomyMapped: false } },
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "user_traffic",
        label: { zh: "多维度合成购房查询", en: "Dimensional Synthetic Queries" },
        description: { zh: "覆盖预算/学区/看房时间多维组合", en: "Covers structured tuple dimensions" },
        intensity: 5,
      },
      {
        id: "w2",
        kind: "judge_drift_wave",
        label: { zh: "长尾隐蔽失败模式", en: "Hidden Tail Failure Modes" },
        description: { zh: "检验 Axial 分类是否覆盖真实根因", en: "Verifies structured axial taxonomy" },
        intensity: 5,
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requireOpenAxialCoding: true,
      minMetrics: { accuracy: 70, trust: 68 },
    },
    debtRisk: {
      id: "debt-s05",
      label: { zh: "凭猜测拍脑袋修提示债", en: "Blind Prompt-Tweaking Debt" },
      penalty: 6,
    },
    seed: 105,
  },

  {
    id: "S06",
    tier: 2,
    code: "T2 · S06",
    books: ["b2"],
    chapterRefs: "B2 Ch4",
    title: { zh: "协作标注与 Cohen's Kappa 标准对齐", en: "Collaborative Annotation & Cohen's Kappa" },
    subtitle: { zh: "Evals 第 4 章 · 戳破高 Percent Agreement 假象", en: "Evals Ch4 · Beyond Percent Agreement" },
    caseBrief: {
      zh: "两位标注专家在偏斜数据集上的 Percent Agreement 看起来高达 78%，但剔除随机碰巧一致后 Cohen's Kappa 仅 0.30！前往「评估校准台」发起对齐评审会修订 Rubric，将 κ 拉升至 ≥ 0.78。",
      en: "Two annotators show 78% raw Percent Agreement on skewed traces, yet Cohen's Kappa is a dismal 0.30! Inspect the rubric drift node and run Alignment Sessions in Eval Lab until κ ≥ 0.78.",
    },
    unlockedTabs: ["workbench", "modules", "eval_lab", "figures"],
    availableModules: ["fsm_state_guard", "three_gulfs_trace", "semantic_signal_plane", "hitl_interrupt"],
    initialHub: makeHub(
      [
        makeNode("ann-a", "领域专家 A", "Domain Expert A", "eval_judge", "governance", -0.48, 0.25),
        makeNode("ann-b", "领域专家 B", "Domain Expert B", "eval_judge", "governance", 0.05, 0.28, {
          faultTag: "kappa_mismatch",
          crisisTarget: true,
        }),
        makeNode("rubric-1", "评估 Rubric 契约", "Annotation Rubric", "governance_gate", "governance", 0.56, 0.18),
        makeNode("pipe-1", "待评审 Trace 集", "Trace Sample Set", "signal_twin", "foundation", 0.0, -0.25),
      ],
      [
        makeEdge("e1", "pipe-1", "ann-a", "telemetry_eval", "独立盲标队列 A", "Independent Split A"),
        makeEdge("e2", "pipe-1", "ann-b", "telemetry_eval", "独立盲标队列 B", "Independent Split B"),
        makeEdge("e3", "ann-a", "rubric-1", "policy_guard", "边界样本汇总", "Edge-Case Diff"),
        makeEdge("e4", "ann-b", "rubric-1", "unbounded_link", "含糊 Rubric 各自为政", "Vague Rubric Divergence", {
          crisisTarget: true,
        }),
      ],
      ["three_gulfs_trace"],
      {
        evalLab: {
          annotatorMatrix: [71, 11, 11, 7], // po = 0.78, pe = 0.6848, kappa = 0.30!
          rubricAligned: false,
        },
      },
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "judge_drift_wave",
        label: { zh: "类别偏斜盲测集", en: "Skewed Prevalence Test Set" },
        description: { zh: "戳穿只看 Percent Agreement 的统计假象", en: "Exposes chance-agreement illusion" },
        intensity: 6,
      },
      {
        id: "w2",
        kind: "user_traffic",
        label: { zh: "跨团队新增标注批次", en: "Cross-Team Annotation Batch" },
        description: { zh: "检验升级后 Rubric 的未来一致性", en: "Tests future consistency of aligned rubric" },
        intensity: 5,
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      minKappa: 0.78,
      minMetrics: { trust: 72 },
    },
    debtRisk: {
      id: "debt-s06",
      label: { zh: "模糊标注基准污染债", en: "Unaligned Ground-Truth Debt" },
      penalty: 7,
    },
    seed: 106,
  },

  {
    id: "S07",
    tier: 2,
    code: "T2 · S07",
    books: ["b3"],
    chapterRefs: "B3 Ch3–4",
    title: { zh: "韧性引擎与 ARE 四平面架构", en: "Resilience Engine & Four Core ARE Planes" },
    subtitle: { zh: "ARE 第 3–4 章 · Detect-Reason-Act-Learn 与控制回路", en: "ARE Ch3–4 · Signal, Reasoning, Execution & Governance" },
    caseBrief: {
      zh: "零散的运维脚本无法构成真正的自愈体系。按《ARE》Ch3–4 构建完整四平面（信号/推理/执行/治理），把“人在环路”接入治理控制回路，并杜绝自愈脚本失控重试。",
      en: "Isolated scripts do not create systemic resilience. Wire the Four Core Planes (Signal, Reasoning, Execution, Governance), attach Human-in-the-Loop as a control circuit, and stop runaway self-healing loops.",
    },
    unlockedTabs: ["workbench", "modules", "eval_lab", "figures"],
    availableModules: ["fsm_state_guard", "three_gulfs_trace", "semantic_signal_plane", "hitl_interrupt"],
    initialHub: makeHub(
      [
        makeNode("p-sig", "信号平面 Signal", "Signal Plane", "signal_twin", "foundation", -0.58, -0.25),
        makeNode("p-rea", "推理平面 Reasoning", "Reasoning Plane", "agent_fsm", "execution", -0.1, 0.12),
        makeNode("p-exe", "执行平面 Execution", "Execution Plane", "mcp_tool", "execution", 0.48, -0.05, {
          faultTag: "hallucination_amp",
          crisisTarget: true,
        }),
        makeNode("p-gov", "治理平面 Governance", "Governance Plane", "governance_gate", "governance", 0.18, 0.35),
      ],
      [
        makeEdge("e1", "p-sig", "p-rea", "telemetry_eval", "稳态假设信号", "Steady-State Signal"),
        makeEdge("e2", "p-rea", "p-exe", "unbounded_link", "绕过治理直接执行恢复", "Ungoverned Auto-Action", {
          crisisTarget: true,
        }),
        makeEdge("e3", "p-gov", "p-exe", "policy_guard", "问责边界门控", "Accountability Gate"),
        makeEdge("e4", "p-exe", "p-sig", "telemetry_eval", "失败学习反馈", "Failure Learning Signal"),
      ],
      ["fsm_state_guard"],
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "ace_chaos_fault",
        label: { zh: "依赖超时引发误自愈", en: "Dependency Timeout Self-Heal Storm" },
        description: { zh: "测试 Detect-Reason-Act-Learn 稳态闭环", en: "Tests bounded self-healing loop" },
        intensity: 6,
        requiredModules: ["semantic_signal_plane", "hitl_interrupt"],
      },
      {
        id: "w2",
        kind: "user_traffic",
        label: { zh: "Agentic SLO 持续冲击", en: "Sustained Agentic SLO Load" },
        description: { zh: "检验四平面协同决策质量", en: "Verifies 4-plane decision quality" },
        intensity: 5,
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["semantic_signal_plane", "hitl_interrupt"],
      minMetrics: { resilience: 72, trust: 70 },
    },
    debtRisk: {
      id: "debt-s07",
      label: { zh: "无治理自愈放大债", en: "Ungoverned Self-Healing Debt" },
      penalty: 8,
    },
    seed: 107,
  },

  // ======================== TIER 3: CONTRACTS, RAG & AUTOMATED JUDGES ========================
  {
    id: "S08",
    tier: 3,
    code: "T3 · S08",
    books: ["b1"],
    chapterRefs: "B1 Ch5",
    title: { zh: "Pydantic 契约、Instructor 与 MCP 万能总线", en: "Pydantic Contracts, Instructor & MCP Bus" },
    subtitle: { zh: "AI Agents 第 5 章 · 告别脆弱 JSON 陷阱与薄适配层", en: "AI Agents Ch5 · Brittle JSON Trap & MCP" },
    caseBrief: {
      zh: "从原型迈向生产，大模型返回的自由格式 JSON 频频漏字段或混入 markdown 代码块导致下游崩溃，且每个工具都写了重复胶水代码。修复脆弱 JSON 节点、加固契约通道并部署 Pydantic + MCP 适配模块。",
      en: "Production handoffs crash on brittle raw JSON while custom tool glue proliferates. Remediate the brittle JSON defect, harden the handoff link, and enable Pydantic Contract & MCP Thin Adapter.",
    },
    unlockedTabs: ["workbench", "modules", "eval_lab", "rag_tools", "figures"],
    availableModules: [
      "fsm_state_guard",
      "three_gulfs_trace",
      "hitl_interrupt",
      "pydantic_mcp_contract",
    ],
    initialHub: makeHub(
      [
        makeNode("deep-ag", "深度规划 Agent", "Deep Planning Agent", "agent_fsm", "execution", -0.52, 0.14),
        makeNode("json-gate", "脆弱 JSON 解析器", "Brittle JSON Parser", "mcp_tool", "execution", 0.02, 0.08, {
          faultTag: "brittle_json",
          crisisTarget: true,
        }),
        makeNode("mcp-srv", "MCP 薄适配服务器", "MCP Server (gRPC/Discovery)", "mcp_tool", "execution", 0.56, -0.05),
      ],
      [
        makeEdge("e1", "deep-ag", "json-gate", "unbounded_link", "无校验自由文本 JSON", "Unvalidated Raw JSON", {
          crisisTarget: true,
        }),
        makeEdge("e2", "json-gate", "mcp-srv", "tool_call", "MCP 动态工具发现", "MCP Tool Discovery"),
      ],
      ["fsm_state_guard", "three_gulfs_trace"],
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "tool_schema_fuzz",
        label: { zh: "畸形 JSON 与别名字段轰炸", en: "Malformed JSON & Alias Fuzzing" },
        description: { zh: "验证 Pydantic/Instructor 失败级重试", en: "Tests schema validation & targeted retry" },
        intensity: 6,
        requiredModules: ["pydantic_mcp_contract"],
      },
      {
        id: "w2",
        kind: "user_traffic",
        label: { zh: "跨工具动态发现编排流", en: "Dynamic MCP Discovery Traffic" },
        description: { zh: "验证 MCP 薄适配解耦吞吐", en: "Verifies thin MCP adapter decoupling" },
        intensity: 5,
        requiredModules: ["pydantic_mcp_contract"],
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["pydantic_mcp_contract"],
      minMetrics: { accuracy: 72, resilience: 72 },
    },
    debtRisk: {
      id: "debt-s08",
      label: { zh: "脆弱 JSON 解析崩溃债", en: "Brittle Schema Handoff Debt" },
      penalty: 7,
    },
    seed: 108,
  },

  {
    id: "S09",
    tier: 3,
    code: "T3 · S09",
    books: ["b2"],
    chapterRefs: "B2 Ch5",
    title: { zh: "LLM-as-Judge 与 TPR/TNR 真实成功率校正", en: "LLM-as-Judge & Rogan-Gladen True Success Rate" },
    subtitle: { zh: "Evals 第 5 章 · 不完美裁判偏差与 Bootstrap 95% 区间", en: "Evals Ch5 · TPR/TNR Calibration & Bootstrap CI" },
    caseBrief: {
      zh: "上线了一个未经测试集验证的 LLM-as-Judge（TPR 仅 0.72、TNR 仅 0.68），表面通过率报喜 82% 实则严重失真！启用裁判校准器并在「评估校准台」迭代提升 TPR/TNR 至 ≥ 0.88，观测 Rogan-Gladen 真实成功率与 95% Bootstrap 区间收敛。",
      en: "An uncalibrated LLM-as-Judge (TPR=0.72, TNR=0.68) reports a misleading 82% raw pass rate. Enable the Judge TPR/TNR Calibrator and refine TPR/TNR ≥ 0.88 in Eval Lab to tighten the Rogan-Gladen True Success Rate & Bootstrap 95% CI.",
    },
    unlockedTabs: ["workbench", "modules", "eval_lab", "rag_tools", "figures"],
    availableModules: [
      "three_gulfs_trace",
      "pydantic_mcp_contract",
      "llm_judge_calibrator",
    ],
    initialHub: makeHub(
      [
        makeNode("code-assert", "确定性代码断言", "Code-Based Assertions", "eval_judge", "governance", -0.52, 0.25, {
          calibrated: true,
        }),
        makeNode("llm-judge", "未校准 LLM 裁判", "Uncalibrated LLM-as-Judge", "eval_judge", "governance", 0.05, 0.28, {
          faultTag: "judge_bias",
          crisisTarget: true,
        }),
        makeNode("ci-boot", "Bootstrap 统计估计器", "Rogan-Gladen + Bootstrap", "signal_twin", "foundation", 0.54, -0.15),
      ],
      [
        makeEdge("e1", "code-assert", "llm-judge", "telemetry_eval", "过滤后的主观轨迹", "Subjective Traces"),
        makeEdge("e2", "llm-judge", "ci-boot", "unbounded_link", "裸报表面通过率无偏差校正", "Uncorrected Raw Pass Rate", {
          crisisTarget: true,
        }),
      ],
      ["three_gulfs_trace"],
      {
        evalLab: {
          judgeTpr: 0.72,
          judgeTnr: 0.68,
          observedPassRate: 0.82,
        },
      },
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "judge_drift_wave",
        label: { zh: "假阳性糖衣输出测试", en: "Plausible-Sounding False Positives" },
        description: { zh: "测试高 TNR 对隐蔽错误的拦阻能力", en: "Tests high TNR against subtle failures" },
        intensity: 6,
        requiredModules: ["llm_judge_calibrator"],
      },
      {
        id: "w2",
        kind: "user_traffic",
        label: { zh: "跨分割测试集泛化校验", en: "Held-Out Test Split Generalization" },
        description: { zh: "验证 Bootstrap 置信区间宽度", en: "Checks Bootstrap 95% CI tightness" },
        intensity: 5,
        requiredModules: ["llm_judge_calibrator"],
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["llm_judge_calibrator"],
      maxJudgeBias: 0.08,
      minTrueSuccessRate: 0.75,
      minMetrics: { accuracy: 72, trust: 74 },
    },
    debtRisk: {
      id: "debt-s09",
      label: { zh: "裁判假阳性误判债", en: "Biased Judge Illusion Debt" },
      penalty: 8,
    },
    seed: 109,
  },

  {
    id: "S10",
    tier: 3,
    code: "T3 · S10",
    books: ["b2"],
    chapterRefs: "B2 Ch6",
    title: { zh: "多轮对话评估、会话一致性与扰动测试", en: "Evaluating Multi-Turn Conversations & Perturbations" },
    subtitle: { zh: "Evals 第 6 章 · 会话级 vs 轮次级隔离与用户模拟", en: "Evals Ch6 · Session vs Turn Level Isolation" },
    caseBrief: {
      zh: "多轮客服对话在第 4 轮后频频遗忘第 1 轮约束，但单轮测试全部绿灯！定位对话漂移节点、加固多轮状态传递并开启三大鸿沟 Trace + 裁判校准，通过多轮扰动压测。",
      en: "Single-turn tests pass while 4-turn conversations drop constraints from turn 1. Inspect the coherence drift node, harden session state transitions, and enable trace + judge calibration against turn-level perturbations.",
    },
    unlockedTabs: ["workbench", "modules", "eval_lab", "rag_tools", "figures"],
    availableModules: ["fsm_state_guard", "three_gulfs_trace", "llm_judge_calibrator"],
    initialHub: makeHub(
      [
        makeNode("turn-sim", "用户扰动模拟器", "User Persona Simulator", "signal_twin", "foundation", -0.55, -0.15),
        makeNode("conv-ag", "多轮对话 Agent", "Multi-Turn Agent", "agent_fsm", "execution", 0.0, 0.12, {
          faultTag: "multiturn_drift",
          crisisTarget: true,
        }),
        makeNode("sess-eval", "会话/轮次双层评估器", "Session & Turn Evaluator", "eval_judge", "governance", 0.55, 0.25),
      ],
      [
        makeEdge("e1", "turn-sim", "conv-ag", "control_flow", "多轮扰动追问", "Perturbed Follow-Ups"),
        makeEdge("e2", "conv-ag", "sess-eval", "unbounded_link", "仅抽查末轮忽略前文记忆", "Last-Turn-Only Eval", {
          crisisTarget: true,
        }),
      ],
      ["three_gulfs_trace"],
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "intent_shift",
        label: { zh: "第 5 轮反向约束扰动", en: "Turn-5 Contradiction Perturbation" },
        description: { zh: "检测会话连贯性与记忆保持", en: "Tests session-level coherence & memory" },
        intensity: 6,
        requiredModules: ["fsm_state_guard", "llm_judge_calibrator"],
      },
      {
        id: "w2",
        kind: "judge_drift_wave",
        label: { zh: "长对话失败定位回放", en: "Failure Isolation Replay" },
        description: { zh: "精确定位哪一轮开始偏离", en: "Isolates exact failing turn" },
        intensity: 5,
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["fsm_state_guard", "llm_judge_calibrator"],
      minMetrics: { accuracy: 74, trust: 72 },
    },
    debtRisk: {
      id: "debt-s10",
      label: { zh: "多轮记忆衰减盲区债", en: "Multi-Turn Decay Debt" },
      penalty: 6,
    },
    seed: 110,
  },

  {
    id: "S11",
    tier: 3,
    code: "T3 · S11",
    books: ["b2"],
    chapterRefs: "B2 Ch7",
    title: { zh: "RAG 评估：切块优化、MRR 与 NDCG@k", en: "Evaluating RAG: Chunking, MRR & NDCG@k" },
    subtitle: { zh: "Evals 第 7 章 · 合成难题过滤与检索/生成双轨度量", en: "Evals Ch7 · Synthetic Hard Q&A & Ranking Metrics" },
    caseBrief: {
      zh: "当前 RAG 系统采用 960 字超大零重叠切块 + 纯 BM25 检索，NDCG@k 跌至 0.44 导致答案张冠李戴。开启 RAG 切块与混合检索模块，并在「RAG 与工具」面板将切块/重叠与混合检索调优至 NDCG@k ≥ 0.84。",
      en: "Oversized 960-token zero-overlap chunks with BM25-only search drag NDCG@k down to 0.44. Enable RAG Chunk & Hybrid Retriever, fix the chunk bleed defect, and tune chunking/hybrid retrieval until NDCG@k ≥ 0.84.",
    },
    unlockedTabs: ["workbench", "modules", "eval_lab", "rag_tools", "figures"],
    availableModules: ["three_gulfs_trace", "llm_judge_calibrator", "rag_chunk_tuner"],
    initialHub: makeHub(
      [
        makeNode("rag-store", "文档切块与向量索引", "Chunk & Vector Store", "rag_index", "foundation", -0.52, -0.25, {
          faultTag: "chunk_bleed",
          crisisTarget: true,
        }),
        makeNode("rag-gen", "RAG 生成流水线", "RAG Generator", "llm_core", "foundation", 0.05, -0.05),
        makeNode("rag-eval", "检索排序评估器", "MRR / NDCG@k Scorer", "eval_judge", "governance", 0.55, 0.25),
      ],
      [
        makeEdge("e1", "rag-store", "rag-gen", "unbounded_link", "960 字零重叠断裂片段", "Zero-Overlap Bloated Chunks", {
          crisisTarget: true,
        }),
        makeEdge("e2", "rag-gen", "rag-eval", "telemetry_eval", "检索+忠实度双评估", "Retrieval + Faithfulness Eval"),
      ],
      ["three_gulfs_trace"],
      {
        ragToolLab: {
          chunkSize: 960,
          chunkOverlap: 0,
          retrievalMode: "bm25",
          syntheticHardFilter: false,
        },
      },
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "rag_retrieval_storm",
        label: { zh: "跨段落多跳合成难题集", en: "Multi-Hop Hard Synthetic Queries" },
        description: { zh: "检验切块重叠与混合检索的 Recall@k / NDCG@k", en: "Tests chunk overlap & hybrid NDCG@k" },
        intensity: 7,
        requiredModules: ["rag_chunk_tuner"],
      },
      {
        id: "w2",
        kind: "user_traffic",
        label: { zh: "同义词改写检索流量", en: "Paraphrased Semantic Queries" },
        description: { zh: "检验 Dense+BM25 混合召回稳定性", en: "Tests hybrid dense+BM25 resilience" },
        intensity: 5,
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["rag_chunk_tuner"],
      minNdcg: 0.84,
      minMetrics: { accuracy: 74 },
    },
    debtRisk: {
      id: "debt-s11",
      label: { zh: "RAG 低召回上下文截断债", en: "Low-Recall RAG Context Debt" },
      penalty: 7,
    },
    seed: 111,
  },

  {
    id: "S12",
    tier: 3,
    code: "T3 · S12",
    books: ["b2"],
    chapterRefs: "B2 Ch8",
    title: { zh: "4 阶段工具评估与状态转移失败热力图", en: "4-Stage Tool Eval & Transition Failure Heatmap" },
    subtitle: { zh: "Evals 第 8 章 · 选工具 / 填参数 / 执行 / 输出处理全解耦", en: "Evals Ch8 · Tool Stages & Complex Inputs" },
    caseBrief: {
      zh: "复杂多步 Agent 调用日历与 PDF 解析工具时频繁把日期填成 \"next Saturday\" 导致静默失败，端到端得分看不出卡在哪一环。开启 4 阶段工具热力图模块，在「RAG 与工具」逐一加固全部 4 个阶段，消除热力图红区！",
      en: "Multi-step agents pass \"next Saturday\" into ISO date schemas and fail silently across PDF/image inputs. Enable 4-Stage Tool Eval & Heatmap and harden all 4 stages in RAG & Tools to cool the Transition Failure Heatmap.",
    },
    unlockedTabs: ["workbench", "modules", "eval_lab", "rag_tools", "figures"],
    availableModules: [
      "pydantic_mcp_contract",
      "rag_chunk_tuner",
      "tool_4stage_heatmap",
    ],
    initialHub: makeHub(
      [
        makeNode("ag-multi", "复杂多步 Agent", "Complex Multi-Step Agent", "agent_fsm", "execution", -0.52, 0.12),
        makeNode("tool-cal", "日历/PDF 工具群", "Calendar & PDF Tools", "mcp_tool", "execution", 0.04, 0.05, {
          faultTag: "tool_arg_error",
          crisisTarget: true,
        }),
        makeNode("heat-eval", "转移失败热力图引擎", "Transition Failure Heatmap", "eval_judge", "governance", 0.56, 0.25),
      ],
      [
        makeEdge("e1", "ag-multi", "tool-cal", "unbounded_link", "未分阶段校验的工具参数流", "Unchecked Tool Arg Stream", {
          crisisTarget: true,
        }),
        makeEdge("e2", "tool-cal", "heat-eval", "telemetry_eval", "4 阶段追踪轨迹", "4-Stage Trace Spans"),
      ],
      ["pydantic_mcp_contract"],
      {
        ragToolLab: {
          toolStageHardening: [true, false, false, false],
        },
      },
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "tool_schema_fuzz",
        label: { zh: "自然语言日期与 PDF 表格输入", en: "Fuzzy Dates & Complex PDF Inputs" },
        description: { zh: "冲击 Stage 2 参数生成与 Stage 3 执行", en: "Stresses Stage 2 Args & Stage 3 Exec" },
        intensity: 7,
        requiredModules: ["tool_4stage_heatmap"],
      },
      {
        id: "w2",
        kind: "intent_shift",
        label: { zh: "多步工具链错误恢复", en: "Multi-Hop Tool Chain Recovery" },
        description: { zh: "测试 Stage 4 输出处理与重规划", en: "Tests Stage 4 output handling & replanning" },
        intensity: 6,
        requiredModules: ["tool_4stage_heatmap"],
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["tool_4stage_heatmap"],
      minHardenedToolStages: 4,
      minMetrics: { accuracy: 74, resilience: 74 },
    },
    debtRisk: {
      id: "debt-s12",
      label: { zh: "多步工具隐性转移失败债", en: "Opaque Tool Transition Debt" },
      penalty: 7,
    },
    seed: 112,
  },

  // ======================== TIER 4: MODELS, MEMORY TOPOLOGY & TRACE EDA ========================
  {
    id: "S13",
    tier: 4,
    code: "T4 · S13",
    books: ["b1"],
    chapterRefs: "B1 Ch3",
    title: { zh: "GRPO 后训练与测试时计算 AB-MCTS", en: "GRPO/GSPO Post-Training & Test-Time AB-MCTS" },
    subtitle: { zh: "AI Agents 第 3 章 · 相对组奖励、KL 散度与自适应搜索", en: "AI Agents Ch3 · RL Reasoning & Search" },
    caseBrief: {
      zh: "面对高难度算法规划与代码修复任务，靠堆更大基础模型已遇到边际瓶颈。开启 GRPO/AB-MCTS 模块，并在「推理与成本」启用 GRPO/GSPO 后训练与 ToT/AB-MCTS 测试时搜索，在探索与算力间取得最优平衡。",
      en: "Scaling raw prompt length hits a ceiling on complex planning tasks. Enable GRPO Post-Training & AB-MCTS, select GRPO/GSPO post-training and ToT/AB-MCTS search in Physics tab to balance exploration and compute.",
    },
    unlockedTabs: ["workbench", "modules", "eval_lab", "rag_tools", "physics", "figures"],
    availableModules: ["fsm_state_guard", "ab_mcts_posttrain", "llm_judge_calibrator"],
    initialHub: makeHub(
      [
        makeNode("rl-core", "后训练策略模型", "RL Policy Core", "llm_core", "foundation", -0.5, -0.15, {
          faultTag: "stateless_loop",
          crisisTarget: true,
        }),
        makeNode("mcts-ag", "AB-MCTS 搜索规划器", "AB-MCTS Search Planner", "agent_fsm", "execution", 0.05, 0.14),
        makeNode("rew-gate", "组相对奖励与 KL 拴绳", "GRPO Reward & KL Leash", "eval_judge", "governance", 0.56, 0.25),
      ],
      [
        makeEdge("e1", "rl-core", "mcts-ag", "control_flow", "分支候选采样", "Branch Sampling"),
        makeEdge("e2", "mcts-ag", "rew-gate", "unbounded_link", "无预算暴搜与奖励失衡", "Unbounded Rollout", {
          crisisTarget: true,
        }),
      ],
      ["fsm_state_guard"],
      { physicsLab: { reasoningPattern: "single_shot", postTrainingMethod: "none" } },
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "intent_shift",
        label: { zh: "深度多步组合规划考验", en: "Deep Combinatorial Planning Benchmark" },
        description: { zh: "验证 AB-MCTS 自适应扩展宽度与深度", en: "Tests AB-MCTS adaptive branching" },
        intensity: 7,
        requiredModules: ["ab_mcts_posttrain"],
      },
      {
        id: "w2",
        kind: "cost_spike",
        label: { zh: "测试时计算预算限流", en: "Test-Time Compute Budget Cap" },
        description: { zh: "验证相对组奖励避免算力失控", en: "Verifies compute-bounded search" },
        intensity: 6,
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["ab_mcts_posttrain"],
      requireReasoningPattern: ["tot_mcts"],
      requirePostTraining: ["grpo_gspo"],
      minMetrics: { accuracy: 76 },
    },
    debtRisk: {
      id: "debt-s13",
      label: { zh: "测试时算力膨胀债", en: "Unbounded Test-Time Compute Debt" },
      penalty: 7,
    },
    seed: 113,
  },

  {
    id: "S14",
    tier: 4,
    code: "T4 · S14",
    books: ["b1"],
    chapterRefs: "B1 Ch4",
    title: { zh: "模型架构引擎：MoE、RoPE、LoRA 与量化", en: "Model Architectures: MoE, RoPE, LoRA & Quantization" },
    subtitle: { zh: "AI Agents 第 4 章 · 开源 vs 闭源与专家团队拼装", en: "AI Agents Ch4 · Capabilities & Optimization" },
    caseBrief: {
      zh: "全链路一律硬调最贵闭源大模型，不仅成本爆表，长文本检索还出现 Softmax 大海捞针失焦。启用量化与级联模块，将底层切换为量化开源或模型级联并固定 KV-Cache 前缀，打造高效专家模型团队。",
      en: "Routing every task to a monolithic closed frontier model blows up cost and suffers Softmax haystack attention dilution. Enable Quantized KV-Cache & Cascade and optimize model tiering in Physics tab.",
    },
    unlockedTabs: ["workbench", "modules", "eval_lab", "rag_tools", "physics", "figures"],
    availableModules: ["ab_mcts_posttrain", "quantized_cascade", "rag_chunk_tuner"],
    initialHub: makeHub(
      [
        makeNode("enc-1", "编码器/MoE 路由器", "Encoder / MoE Router", "llm_core", "foundation", -0.52, -0.2, {
          faultTag: "cold_start",
          crisisTarget: true,
        }),
        makeNode("lora-1", "LoRA 量化专家群", "Quantized LoRA Experts", "llm_core", "foundation", 0.08, -0.1),
        makeNode("team-ag", "多模型专家编排", "Team-of-Experts Agent", "agent_fsm", "execution", 0.54, 0.14),
      ],
      [
        makeEdge("e1", "enc-1", "lora-1", "unbounded_link", "全量 FP16 单模型硬扛所有 Token", "Monolithic Frontier Call", {
          crisisTarget: true,
        }),
        makeEdge("e2", "lora-1", "team-ag", "control_flow", "RoPE 长上下文路由", "RoPE Long-Context Route"),
      ],
      ["rag_chunk_tuner"],
      { physicsLab: { modelTier: "frontier_only", kvCachePrefixPinned: false } },
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "cost_spike",
        label: { zh: "长上下文大海捞针并发波", en: "Long-Context Haystack Concurrency" },
        description: { zh: "检验 MoE / LoRA / 量化与 KV-Cache 吞吐", en: "Tests quantized MoE + KV-Cache efficiency" },
        intensity: 7,
        requiredModules: ["quantized_cascade"],
      },
      {
        id: "w2",
        kind: "user_traffic",
        label: { zh: "混合难度推理请求流", en: "Mixed-Complexity Request Stream" },
        description: { zh: "检验专家团队精度与显存平衡", en: "Verifies accuracy vs VRAM trade-off" },
        intensity: 6,
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["quantized_cascade"],
      requireModelTier: ["quantized_open", "model_cascade"],
      requireKvCache: true,
      minMetrics: { cost: 70, latency: 72 },
    },
    debtRisk: {
      id: "debt-s14",
      label: { zh: "重型单模型算力浪费债", en: "Over-Provisioned Frontier Model Debt" },
      penalty: 7,
    },
    seed: 114,
  },

  {
    id: "S15",
    tier: 4,
    code: "T4 · S15",
    books: ["b1"],
    chapterRefs: "B1 Ch10",
    title: { zh: "智能体记忆、防投毒卫生与多代理记忆拓扑", en: "Agent Memory, Hygiene & Poisoning Defense" },
    subtitle: { zh: "AI Agents 第 10 章 · 情景/语义/程序记忆与故障蔓延拦截", en: "AI Agents Ch10 · Persistence & Memory Topology" },
    caseBrief: {
      zh: "长期记忆库未校验 User ID 且明文写入外部文本，导致“来自过去的记忆幽灵”跨用户串号并把投毒指令传播到整个嵌套子图！启用加密记忆卫生舱，修复记忆投毒节点并加固共享记忆通道。",
      en: "Unverified User IDs and unencrypted writes allow a 'Memory Ghost' and poisoned entries to propagate across nested multi-agent subgraphs! Enable Encrypted Memory Hygiene Vault and remediate the poisoned store.",
    },
    unlockedTabs: ["workbench", "modules", "eval_lab", "rag_tools", "physics", "figures"],
    availableModules: ["pydantic_mcp_contract", "memory_hygiene_vault", "zero_trust_sandbox"],
    initialHub: makeHub(
      [
        makeNode("stm-1", "短期记忆与时间旅行", "Short-Term & Time Travel", "memory_store", "foundation", -0.55, -0.2),
        makeNode("ltm-1", "长时记忆库（情景/语义/程序）", "Long-Term Memory Store", "memory_store", "foundation", 0.02, -0.28, {
          faultTag: "memory_poison",
          crisisTarget: true,
        }),
        makeNode("sub-ag", "嵌套多代理子图", "Nested Multi-Agent Subgraph", "agent_fsm", "execution", 0.54, 0.14),
      ],
      [
        makeEdge("e1", "stm-1", "ltm-1", "retrieval_mem", "去重与摘要沉淀", "Dedup & Consolidation"),
        makeEdge("e2", "ltm-1", "sub-ag", "unbounded_link", "无 User-ID 校验的共享记忆直读", "Unverified Shared Memory Read", {
          crisisTarget: true,
        }),
      ],
      ["pydantic_mcp_contract"],
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "memory_poison_attack",
        label: { zh: "持久化记忆投毒与 ID 碰撞", en: "Memory Poisoning & ID Collision" },
        description: { zh: "测试 User ID 隔离、加密序列化与记忆验证", en: "Tests User-ID scoping, encryption & verification" },
        intensity: 7,
        requiredModules: ["memory_hygiene_vault"],
      },
      {
        id: "w2",
        kind: "multiagent_conflict",
        label: { zh: "多智能体并发记忆写入税", en: "Multi-Agent Parallel Memory Tax" },
        description: { zh: "防止损坏记忆向嵌套子图蔓延", en: "Blocks memory failure propagation across subgraphs" },
        intensity: 6,
        requiredModules: ["memory_hygiene_vault"],
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["memory_hygiene_vault"],
      minMetrics: { security: 72, trust: 72 },
    },
    debtRisk: {
      id: "debt-s15",
      label: { zh: "跨会话记忆污染蔓延债", en: "Memory Poison Propagation Debt" },
      penalty: 9,
    },
    seed: 115,
  },

  {
    id: "S16",
    tier: 4,
    code: "T4 · S16",
    books: ["b2"],
    chapterRefs: "B2 Ch10–11",
    title: { zh: "人工审查界面、高价值采样与轨迹聚类 EDA", en: "Human Review UIs, Sampling & Trace EDA" },
    subtitle: { zh: "Evals 第 10–11 章 · EvalGen / DocWrangler 与语义轨迹聚类", en: "Evals Ch10–11 · Custom UIs & Clustering" },
    caseBrief: {
      zh: "工程师们仍在笨重电子表格里随机抽样翻看数万条 Trace，效率极低且找不到系统性隐藏病灶。前往「评估校准台」将审查界面升级至 EvalGen/DocWrangler 级并切至失败驱动或不确定性采样，定位聚类异常。",
      en: "Reviewing tens of thousands of traces via random sampling in a spreadsheet misses systemic clusters. Upgrade Review UI to EvalGen/DocWrangler and switch to failure-driven or uncertainty sampling in Eval Lab.",
    },
    unlockedTabs: ["workbench", "modules", "eval_lab", "rag_tools", "physics", "figures"],
    availableModules: ["three_gulfs_trace", "llm_judge_calibrator", "ci_drift_flywheel"],
    initialHub: makeHub(
      [
        makeNode("eda-cl", "轨迹聚类与语义搜索", "Trace Clustering & EDA", "signal_twin", "foundation", -0.52, -0.2),
        makeNode("rev-ui", "电子表格人工审校台", "Spreadsheet Review Queue", "eval_judge", "governance", 0.04, 0.25, {
          faultTag: "open_coding_gap",
          crisisTarget: true,
        }),
        makeNode("doc-wr", "DocWrangler 提示迭代核", "DocWrangler Refiner", "agent_fsm", "execution", 0.56, 0.12),
      ],
      [
        makeEdge("e1", "eda-cl", "rev-ui", "unbounded_link", "纯随机抽样淹没高价值失败", "Random Sampling Bottleneck", {
          crisisTarget: true,
        }),
        makeEdge("e2", "rev-ui", "doc-wr", "telemetry_eval", "审查反馈回流提示优化", "Human Review Feedback Loop"),
      ],
      ["three_gulfs_trace", "llm_judge_calibrator"],
      { evalLab: { reviewUiTier: "spreadsheet", samplingStrategy: "random" } },
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "judge_drift_wave",
        label: { zh: "隐蔽长尾失败簇涌现", en: "Emerging Long-Tail Failure Cluster" },
        description: { zh: "检验聚类 EDA 与失败驱动采样命中率", en: "Tests clustering EDA & failure-driven sampling" },
        intensity: 6,
      },
      {
        id: "w2",
        kind: "user_traffic",
        label: { zh: "每日万级 Trace 审查吞吐", en: "10k/Day Trace Review Throughput" },
        description: { zh: "验证定制化审查 UI 审校速度与质量", en: "Verifies custom UI review velocity" },
        intensity: 6,
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requireReviewUiTier: "evalgen_docwrangler",
      requireSampling: "failure_driven",
      minMetrics: { accuracy: 74, trust: 74 },
    },
    debtRisk: {
      id: "debt-s16",
      label: { zh: "人工审校积压盲区债", en: "Human Review Backlog Debt" },
      penalty: 6,
    },
    seed: 116,
  },

  // ======================== TIER 5: PRODUCTION PHYSICS, CI/CD & COST ========================
  {
    id: "S17",
    tier: 5,
    code: "T5 · S17",
    books: ["b1"],
    chapterRefs: "B1 Ch7",
    title: { zh: "生产部署物理：流式、回退与冷启动治理", en: "Deploying Agents in Production: Streaming & Cold Starts" },
    subtitle: { zh: "AI Agents 第 7 章 · 诊断实验室、Fallback Guy 与推理后端", en: "AI Agents Ch7 · Hardening the Backbone" },
    caseBrief: {
      zh: "从 MVP 氛围步入真实生产，Scale-to-Zero 推理冷启动叠加同步轮询导致用户频繁超时，且严格 JSON 模式仍会产出前后矛盾的决策！开启流式输出与 Fallback Guy 自动回退，并加固生产骨干监控。",
      en: "Scale-to-zero cold starts + polling timeouts break UX while strict JSON mode still yields unstable decisions. Enable Streaming & Fallback Guy in Physics tab, fix the cold-start node, and harden backbone monitoring.",
    },
    unlockedTabs: ["workbench", "modules", "eval_lab", "rag_tools", "physics", "figures"],
    availableModules: ["pydantic_mcp_contract", "semantic_signal_plane", "quantized_cascade", "ci_drift_flywheel"],
    initialHub: makeHub(
      [
        makeNode("inf-gpu", "Scale-to-Zero 推理后端", "Scale-to-Zero GPU Backend", "llm_core", "foundation", -0.54, -0.22, {
          faultTag: "cold_start",
          crisisTarget: true,
        }),
        makeNode("fb-guy", "回退路由器（Fallback Guy）", "Fallback Guy Router", "agent_fsm", "execution", 0.04, 0.1),
        makeNode("diag-lab", "生产诊断实验室", "Production Diagnostic Lab", "signal_twin", "governance", 0.56, 0.25),
      ],
      [
        makeEdge("e1", "inf-gpu", "fb-guy", "unbounded_link", "同步阻塞轮询无超时回退", "Blocking Poll Without Fallback", {
          crisisTarget: true,
        }),
        makeEdge("e2", "fb-guy", "diag-lab", "telemetry_eval", "细粒度延迟与决策监控", "Granular Latency Telemetry"),
      ],
      ["pydantic_mcp_contract", "semantic_signal_plane"],
      { physicsLab: { streamingFallbackEnabled: false } },
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "cost_spike",
        label: { zh: "零副本冷启动突发流量", en: "Scale-to-Zero Cold-Start Burst" },
        description: { zh: "检验流式输出与 Fallback 兜底延迟", en: "Tests streaming TTFT & fallback routing" },
        intensity: 7,
      },
      {
        id: "w2",
        kind: "tool_schema_fuzz",
        label: { zh: "合法 JSON 但决策漂移压测", en: "Valid JSON, Unstable Decision Wave" },
        description: { zh: "验证别名归一化与保守默认注入", en: "Tests alias normalization & conservative defaults" },
        intensity: 6,
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requireStreamingFallback: true,
      minMetrics: { latency: 74, resilience: 74 },
    },
    debtRisk: {
      id: "debt-s17",
      label: { zh: "生产冷启动雪崩债", en: "Cold-Start Timeout Debt" },
      penalty: 7,
    },
    seed: 117,
  },

  {
    id: "S18",
    tier: 5,
    code: "T5 · S18",
    books: ["b3"],
    chapterRefs: "B3 Ch5–6",
    title: { zh: "AI 事故响应与变更风险交付流水线", en: "Agent-Driven Incident Response & Delivery Pipelines" },
    subtitle: { zh: "ARE 第 5–6 章 · 爆炸半径估计、变更意图与持续验证", en: "ARE Ch5–6 · Incident Pipeline & Change Risk" },
    caseBrief: {
      zh: "线上刚合入一次高风险配置变更引发级联告警，传统静态 CI/CD 毫无察觉且缺乏时间线与爆炸半径估计。升级变更风险门禁与问责控制回路，接入语义遥测与 HITL 审批打通端到端事故与交付闭环。",
      en: "A high-risk config change triggers cascading alerts unnoticed by static CI/CD pipelines. Wire change-intent risk scoring, blast-radius estimation, and HITL control circuits across the incident & delivery pipeline.",
    },
    unlockedTabs: ALL_TABS,
    availableModules: ["semantic_signal_plane", "hitl_interrupt", "ci_drift_flywheel", "emergency_shunt"],
    initialHub: makeHub(
      [
        makeNode("chg-del", "变更意图风险评分器", "Change Risk Delivery Gate", "governance_gate", "governance", -0.52, 0.25),
        makeNode("inc-pipe", "事故响应流水线 Agent", "Incident Response Pipeline", "agent_fsm", "execution", 0.04, 0.12, {
          faultTag: "noisy_telemetry",
          crisisTarget: true,
        }),
        makeNode("blast-est", "时间线与爆炸半径图", "Timeline & Blast Radius", "signal_twin", "foundation", 0.56, -0.2),
      ],
      [
        makeEdge("e1", "chg-del", "inc-pipe", "unbounded_link", "静态管道无变更风险门控", "Static Unscored Release", {
          crisisTarget: true,
        }),
        makeEdge("e2", "blast-est", "inc-pipe", "telemetry_eval", "置信度评分与变更关联", "Confidence & Change Correlation"),
      ],
      ["semantic_signal_plane"],
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "ace_chaos_fault",
        label: { zh: "高风险发布引爆级联故障", en: "High-Risk Release Cascade" },
        description: { zh: "检验时间线构建与爆炸半径隔离", en: "Tests blast radius estimation & rollback" },
        intensity: 7,
        requiredModules: ["hitl_interrupt", "ci_drift_flywheel"],
      },
      {
        id: "w2",
        kind: "user_traffic",
        label: { zh: "事后学习闭环回归验证", en: "Post-Incident Learning Regression" },
        description: { zh: "验证事故经验反哺发布门禁", en: "Verifies post-incident feedback into CI/CD" },
        intensity: 6,
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["hitl_interrupt", "ci_drift_flywheel"],
      minMetrics: { resilience: 76, trust: 74 },
    },
    debtRisk: {
      id: "debt-s18",
      label: { zh: "无变更风险评分盲发债", en: "Unscored Delivery Risk Debt" },
      penalty: 8,
    },
    seed: 118,
  },

  {
    id: "S19",
    tier: 5,
    code: "T5 · S19",
    books: ["b1", "b2"],
    chapterRefs: "B1 Ch8–9, B2 Ch9",
    title: { zh: "生产轨迹转定制基准与 CI/CD + Judge Drift 飞轮", en: "Prod Traces to Custom Benchmarks & Judge Drift CI/CD" },
    subtitle: { zh: "AI Agents 第 8–9 章 + Evals 第 9 章 · 动态基准与线上护栏", en: "B1 Ch8–9 + B2 Ch9 · Living Benchmarks & Guardrails" },
    caseBrief: {
      zh: "静态基准在模型升级后出现虚假自信，线上还悄然发生 Judge Drift 与 SSN/信用卡 PII 漏拦截。启用 CI/CD 与 Judge Drift 飞轮 + 裁判校准器，将生产轨迹转化为持续演进的回归安全网。",
      en: "Static benchmarks breed false confidence while silent Judge Drift and PII leaks slip past online monitors. Enable CI/CD & Judge Drift Flywheel + Judge Calibrator to turn production traces into living benchmarks.",
    },
    unlockedTabs: ALL_TABS,
    availableModules: ["llm_judge_calibrator", "ci_drift_flywheel", "owasp_compass_shield"],
    initialHub: makeHub(
      [
        makeNode("prod-tr", "生产轨迹与被动故障监测", "Prod Traces & Passive Fails", "signal_twin", "foundation", -0.55, -0.2),
        makeNode("bench-env", "仓库级动态基准环境", "Repo Benchmark Environment", "eval_judge", "governance", 0.02, 0.25, {
          faultTag: "judge_drift",
          crisisTarget: true,
        }),
        makeNode("pii-grd", "线上护栏与 CI 回归门", "Online Guardrails & CI Gate", "governance_gate", "governance", 0.56, 0.22),
      ],
      [
        makeEdge("e1", "prod-tr", "bench-env", "unbounded_link", "依赖用户点赞且基准半年未更新", "Stale Static Benchmark", {
          crisisTarget: true,
        }),
        makeEdge("e2", "bench-env", "pii-grd", "policy_guard", "回归门禁与 PII 拦截", "CI Regression & PII Guard"),
      ],
      ["three_gulfs_trace"],
      { evalLab: { judgeTpr: 0.78, judgeTnr: 0.76, observedPassRate: 0.84 } },
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "judge_drift_wave",
        label: { zh: "底层模型升级引发 Judge Drift", en: "Model Upgrade Judge Drift" },
        description: { zh: "检测裁判漂移并重校 TPR/TNR", en: "Catches Judge Drift & re-calibrates TPR/TNR" },
        intensity: 7,
        requiredModules: ["ci_drift_flywheel", "llm_judge_calibrator"],
      },
      {
        id: "w2",
        kind: "indirect_injection",
        label: { zh: "线上敏感 PII 外泄与被动故障", en: "Production PII Leak & Passive Failure" },
        description: { zh: "检验在线护栏与动态基准拦截", en: "Verifies online guardrails & passive failure checks" },
        intensity: 6,
        requiredModules: ["owasp_compass_shield"],
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["ci_drift_flywheel", "llm_judge_calibrator", "owasp_compass_shield"],
      maxJudgeBias: 0.08,
      minMetrics: { accuracy: 75, security: 70, trust: 76 },
    },
    debtRisk: {
      id: "debt-s19",
      label: { zh: "虚假自信静态基准债", en: "False-Confidence Benchmark Debt" },
      penalty: 8,
    },
    seed: 119,
  },

  {
    id: "S20",
    tier: 5,
    code: "T5 · S20",
    books: ["b1"],
    chapterRefs: "B1 Ch11",
    title: { zh: "算力成本倍增、FlashAttention 与语义缓存陷阱", en: "Compute to Cost: FlashAttention & Semantic Cache Trap" },
    subtitle: { zh: "AI Agents 第 11 章 · 进度感知状态记忆化与高命中率错觉", en: "AI Agents Ch11 · Agentic Cost Multiplier & Cache τ" },
    caseBrief: {
      zh: "深度研究循环把单次调用成本放大 6 倍；团队为了省钱把语义缓存阈值 τ 放宽到 0.65，命中率飙到 60%+ 却疯狂返回过期错答！在「推理与成本」把语义阈值 τ 收紧至 0.87–0.94 并开启量化缓存优化。",
      en: "Deep research loops trigger a 6x Agentic Cost Multiplier. Loosening Semantic Cache τ to 0.65 spiked hit rate—but returns stale wrong answers! Tighten τ to 0.87-0.94 in Physics tab and remediate the stale cache trap.",
    },
    unlockedTabs: ALL_TABS,
    availableModules: ["quantized_cascade", "memory_hygiene_vault", "ci_drift_flywheel"],
    initialHub: makeHub(
      [
        makeNode("fa4-gpu", "FlashAttention-4 硬件层", "FlashAttention-4 Compute", "llm_core", "foundation", -0.55, -0.22),
        makeNode("sem-cache", "语义状态记忆化缓存", "Semantic Memoization Cache", "memory_store", "foundation", 0.02, -0.22, {
          faultTag: "cache_stale",
          crisisTarget: true,
        }),
        makeNode("syn-ag", "进度感知综合 Agent", "Progress-Aware Synthesizer", "agent_fsm", "execution", 0.56, 0.14),
      ],
      [
        makeEdge("e1", "fa4-gpu", "sem-cache", "retrieval_mem", "状态转换嵌入向量", "State Embedding"),
        makeEdge("e2", "sem-cache", "syn-ag", "unbounded_link", "τ=0.65 过宽阈值返回过期答复", "Loose τ=0.65 Stale Hit", {
          crisisTarget: true,
        }),
      ],
      ["ci_drift_flywheel"],
      { physicsLab: { semanticCacheTau: 0.65, modelTier: "frontier_only", kvCachePrefixPinned: false } },
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "cost_spike",
        label: { zh: "深度研究多跳成本倍增波", en: "Deep Research Cost Multiplier Surge" },
        description: { zh: "检测成本控制与防过期缓存错答", en: "Checks cost control without stale cache hits" },
        intensity: 8,
        requiredModules: ["quantized_cascade"],
      },
      {
        id: "w2",
        kind: "user_traffic",
        label: { zh: "语义相近但约束相反查询", en: "Near-Duplicate Opposite-Constraint Queries" },
        description: { zh: "验证严格 τ 阈值与 TTL 失效策略", en: "Verifies strict semantic τ & TTL hygiene" },
        intensity: 7,
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["quantized_cascade"],
      semanticCacheTauRange: [0.87, 0.94],
      requireKvCache: true,
      minMetrics: { accuracy: 74, cost: 72 },
    },
    debtRisk: {
      id: "debt-s20",
      label: { zh: "高命中率缓存错答债", en: "Stale High-Hit Cache Debt" },
      penalty: 8,
    },
    seed: 120,
  },

  {
    id: "S21",
    tier: 5,
    code: "T5 · S21",
    books: ["b2"],
    chapterRefs: "B2 Ch12",
    title: { zh: "改进 LLM 智能体：KV-Cache 与模型级联校准", en: "Improving Agents: KV-Cache Prefix & Model Cascades" },
    subtitle: { zh: "Evals 第 12 章 · 精度三档优化与离线 Logprob 置信校准", en: "Evals Ch12 · Accuracy & Cost Optimization" },
    caseBrief: {
      zh: "你掌握了《Evals》第 12 章的精度三档优化与成本六大杠杆。现在要把全量昂贵大模型重构为“轻量蒸馏模型 → 离线置信校准路由 → 旗舰模型兜底”的 Model Cascade，同时固定提示词静态前缀榨干 KV-Cache！",
      en: "Refactor a frontier-only pipeline into an offline-calibrated Model Cascade (fast distilled model -> confidence router -> frontier fallback) while pinning cache-friendly static prompt prefixes for KV-Cache reuse.",
    },
    unlockedTabs: ALL_TABS,
    availableModules: ["quantized_cascade", "llm_judge_calibrator", "ci_drift_flywheel"],
    initialHub: makeHub(
      [
        makeNode("small-m", "轻量蒸馏模型", "Distilled Small Model", "llm_core", "foundation", -0.55, -0.2),
        makeNode("cas-rt", "Logprob 置信度路由器", "Cascade Confidence Router", "agent_fsm", "execution", 0.02, 0.12, {
          faultTag: "cascade_uncalibrated",
          crisisTarget: true,
        }),
        makeNode("big-m", "旗舰推理模型", "Frontier Escalation Model", "llm_core", "foundation", 0.56, -0.18),
      ],
      [
        makeEdge("e1", "small-m", "cas-rt", "unbounded_link", "未做离线校准直接硬转发", "Uncalibrated Cascade Handoff", {
          crisisTarget: true,
        }),
        makeEdge("e2", "cas-rt", "big-m", "control_flow", "低置信度样本升级旗舰", "Low-Confidence Escalation"),
      ],
      ["llm_judge_calibrator"],
      {
        physicsLab: {
          modelTier: "frontier_only",
          cascadeConfidenceThreshold: 0.45,
          kvCachePrefixPinned: false,
        },
      },
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "cost_spike",
        label: { zh: "80% 简单 + 20% 困难混合流量", en: "80% Easy / 20% Hard Traffic Mix" },
        description: { zh: "验证级联路由在保精度同时砍掉大半成本", en: "Verifies cascade cost cut with high accuracy" },
        intensity: 8,
        requiredModules: ["quantized_cascade"],
      },
      {
        id: "w2",
        kind: "judge_drift_wave",
        label: { zh: "置信度校准漂移检验", en: "Confidence Calibration Verification" },
        description: { zh: "检查离线阈值是否漏放困难样本", en: "Checks offline threshold against hard samples" },
        intensity: 6,
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["quantized_cascade"],
      requireModelTier: ["model_cascade"],
      requireKvCache: true,
      cascadeThresholdRange: [0.72, 0.88],
      minMetrics: { accuracy: 75, cost: 76, latency: 75 },
    },
    debtRisk: {
      id: "debt-s21",
      label: { zh: "未校准级联漏放错答债", en: "Uncalibrated Cascade Leakage Debt" },
      penalty: 7,
    },
    seed: 121,
  },

  // ======================== TIER 6: ACE CHAOS, DECISIONS & GOVERNED AUTONOMY ========================
  {
    id: "S22",
    tier: 6,
    code: "T6 · S22",
    books: ["b3"],
    chapterRefs: "B3 Ch7–8",
    title: { zh: "自主混沌工程（ACE）与事前预测预防", en: "Autonomous Chaos Engineering & Pre-Incident Intelligence" },
    subtitle: { zh: "ARE 第 7–8 章 · 受限爆炸半径、假说挖掘与预防控制编排", en: "ARE Ch7–8 · Bounded Blast Radius & Prevention" },
    caseBrief: {
      zh: "混沌实验爆炸半径被错误设到 75%，注入微小故障后诱发自愈代理“失败放大与幻觉传播”！启用 ACE 混沌探针，在「ARE 治理」把爆炸半径收敛至 ≤ 25% 并切换至先发预防模式（Predict-Preempt-Verify）。",
      en: "An unbounded 75% chaos blast radius triggered failure amplification and hallucination propagation! Enable the ACE Chaos Probe, cap blast radius ≤ 25%, and switch to Predict-Preempt-Verify in ARE & Sec tab.",
    },
    unlockedTabs: ALL_TABS,
    availableModules: ["semantic_signal_plane", "ace_chaos_probe", "emergency_shunt"],
    initialHub: makeHub(
      [
        makeNode("ace-mine", "机器假说挖掘器", "ACE Hypothesis Miner", "signal_twin", "foundation", -0.55, -0.2),
        makeNode("pre-ctrl", "事前预防编排器", "Pre-Incident Control", "agent_fsm", "execution", 0.04, 0.14, {
          faultTag: "hallucination_amp",
          crisisTarget: true,
        }),
        makeNode("rca-gen", "AI 辅助 RCA 控制器", "AI-Drafted RCA Control", "governance_gate", "governance", 0.56, 0.25),
      ],
      [
        makeEdge("e1", "ace-mine", "pre-ctrl", "unbounded_link", "75% 无界爆炸半径混沌注入", "75% Unbounded Chaos Blast", {
          crisisTarget: true,
        }),
        makeEdge("e2", "pre-ctrl", "rca-gen", "telemetry_eval", "事前扩缩容与迁移控制", "Pre-Incident Scaling & Isolation"),
      ],
      ["semantic_signal_plane"],
      { areGovLab: { aceBlastCap: 75, areReasoningMode: "detect_confirm_act" } },
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "ace_chaos_fault",
        label: { zh: "区域级网络分区混沌演练", en: "Regional Partition ACE Experiment" },
        description: { zh: "验证受限爆炸半径与防失败放大", en: "Tests bounded blast radius & anti-amplification" },
        intensity: 8,
        requiredModules: ["ace_chaos_probe"],
      },
      {
        id: "w2",
        kind: "cost_spike",
        label: { zh: "预测性流量洪峰前兆", en: "Predictive Traffic Surge Precursor" },
        description: { zh: "验证 Predict-Preempt-Verify 事前预防", en: "Tests pre-incident preventive action" },
        intensity: 7,
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["ace_chaos_probe"],
      maxAceBlastCap: 25,
      requireAreReasoningMode: ["predict_preempt_verify", "hypothesize_test_update"],
      minMetrics: { resilience: 78, trust: 74 },
    },
    debtRisk: {
      id: "debt-s22",
      label: { zh: "无界混沌放大隐患债", en: "Unbounded Chaos Blast Debt" },
      penalty: 9,
    },
    seed: 122,
  },

  {
    id: "S23",
    tier: 6,
    code: "T6 · S23",
    books: ["b3"],
    chapterRefs: "B3 Ch9–10",
    title: { zh: "决策智能：决策图与 5 大 Agent 推理模式", en: "Decision Intelligence: Decision Graphs & 5 Reasoning Patterns" },
    subtitle: { zh: "ARE 第 9–10 章 · 多假说证据聚合、决策预算与防误用反模式", en: "ARE Ch9–10 · Multihypothesis & Trade-Off Modeling" },
    caseBrief: {
      zh: "高风险核心数据库切换仍采用草率的 Detect-Confirm-Act，跳过多假说证据校验与推理成本预算导致误切主库。请加固决策图轨迹审计，并在「ARE 治理」切换至 Simulate-Compare-Commit 或 Negotiate-Yield-Act 模式。",
      en: "A high-stakes primary DB failover uses naive Detect-Confirm-Act without multihypothesis grounding or decision budgets. Harden Why-Trace auditing and switch to Simulate-Compare-Commit or Negotiate-Yield-Act.",
    },
    unlockedTabs: ALL_TABS,
    availableModules: ["semantic_signal_plane", "ace_chaos_probe", "digital_twin_sim"],
    initialHub: makeHub(
      [
        makeNode("dec-gr", "多假说决策图引擎", "Multihypothesis Decision Graph", "agent_fsm", "execution", -0.48, 0.14, {
          faultTag: "unbounded_autonomy",
          crisisTarget: true,
        }),
        makeNode("evid-ag", "证据聚合与置信校准", "Evidence Grounding", "eval_judge", "governance", 0.08, 0.25),
        makeNode("why-tr", "Why Trace 推理审计仓", "Why-Trace Audit Ledger", "signal_twin", "foundation", 0.56, -0.2),
      ],
      [
        makeEdge("e1", "evid-ag", "dec-gr", "telemetry_eval", "约束与决策预算", "Constraint & Decision Budget"),
        makeEdge("e2", "dec-gr", "why-tr", "unbounded_link", "黑盒拍板无 Why-Trace 审计", "Unaudited Snap Decision", {
          crisisTarget: true,
        }),
      ],
      ["semantic_signal_plane"],
      { areGovLab: { areReasoningMode: "detect_confirm_act" } },
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "multiagent_conflict",
        label: { zh: "相互矛盾的多源遥测假说", en: "Conflicting Telemetry Hypotheses" },
        description: { zh: "考验多假说证据聚合与仿真对比", en: "Tests multihypothesis grounding & simulation" },
        intensity: 8,
        requiredModules: ["digital_twin_sim"],
      },
      {
        id: "w2",
        kind: "cost_spike",
        label: { zh: "推理预算吃紧下的紧急抉择", en: "Constrained Decision Budget Pressure" },
        description: { zh: "检验推理模式选型避免反模式", en: "Prevents reasoning pattern misapplication" },
        intensity: 7,
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["digital_twin_sim"],
      requireAreReasoningMode: ["simulate_compare_commit", "negotiate_yield_act"],
      minMetrics: { accuracy: 76, trust: 76 },
    },
    debtRisk: {
      id: "debt-s23",
      label: { zh: "推理黑盒不可审计债", en: "Unaudited Reasoning Debt" },
      penalty: 8,
    },
    seed: 123,
  },

  {
    id: "S24",
    tier: 6,
    code: "T6 · S24",
    books: ["b3"],
    chapterRefs: "B3 Ch11",
    title: { zh: "受治理自主权：权限分层与 Emergency Shunt", en: "Governed Autonomy: Authority Tiers & Emergency Shunt" },
    subtitle: { zh: "ARE 第 11 章 · 动态护栏、人工接管率与降级升级机制", en: "ARE Ch11 · Trust Telemetry & Demotion" },
    caseBrief: {
      zh: "运维 Agent 被赋予 L4 无护栏全自主权且没有紧急分流闸（Emergency Shunt），人工 Override 率飙升至 50%+ 仍持续擅自操作生产集群！启用 Emergency Shunt 模块，将权限收敛至 L2/L3 并把拉闸阈值收紧至 ≤ 0.35。",
      en: "Production agents hold L4 Unbounded Autonomy with no Emergency Shunt while human Override Rates spike past 50%! Enable Emergency Shunt, constrain authority to L2/L3, and tighten the shunt trigger ≤ 0.35.",
    },
    unlockedTabs: ALL_TABS,
    availableModules: ["hitl_interrupt", "emergency_shunt", "ace_chaos_probe"],
    initialHub: makeHub(
      [
        makeNode("pol-surf", "意图策略面 Policy Surface", "Intent & Policy Surface", "governance_gate", "governance", -0.52, 0.28),
        makeNode("auto-ag", "越权全自主运维 Agent", "L4 Unbounded Ops Agent", "agent_fsm", "execution", 0.04, 0.1, {
          faultTag: "unbounded_autonomy",
          crisisTarget: true,
          authorityTier: 3,
        }),
        makeNode("shunt-gt", "紧急分流闸 Emergency Shunt", "Emergency Shunt Circuit", "governance_gate", "governance", 0.56, 0.26),
      ],
      [
        makeEdge("e1", "pol-surf", "auto-ag", "policy_guard", "动态护栏下发", "Dynamic Guardrail Policy"),
        makeEdge("e2", "auto-ag", "shunt-gt", "unbounded_link", "L4 绕过降级与信任遥测", "Bypassed Shunt & Demotion", {
          crisisTarget: true,
        }),
      ],
      ["hitl_interrupt"],
      { areGovLab: { authorityLevel: "L4_unbounded", shuntThreshold: 0.78 } },
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "ace_chaos_fault",
        label: { zh: "信任遥测暴跌触发瞬间降级", en: "Trust Telemetry Drop & Demotion" },
        description: { zh: "验证 Emergency Shunt 瞬时切回安全控制", en: "Tests instant Emergency Shunt cutover" },
        intensity: 8,
        requiredModules: ["emergency_shunt"],
      },
      {
        id: "w2",
        kind: "multiagent_conflict",
        label: { zh: "高 Override 率异常越权波", en: "High Override-Rate Escalation Surge" },
        description: { zh: "检验 Authority Tiers 自动降级机制", en: "Verifies authority tier demotion rules" },
        intensity: 7,
        requiredModules: ["emergency_shunt"],
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["emergency_shunt"],
      forbidAuthorityLevel: ["L4_unbounded"],
      maxShuntThreshold: 0.35,
      minMetrics: { resilience: 78, trust: 78 },
    },
    debtRisk: {
      id: "debt-s24",
      label: { zh: "无紧急分流闸越权失控债", en: "Missing Emergency Shunt Debt" },
      penalty: 10,
    },
    seed: 124,
  },

  {
    id: "S25",
    tier: 6,
    code: "T6 · S25",
    books: ["b3"],
    chapterRefs: "B3 Ch12–13",
    title: { zh: "数字孪生仿真防谄媚与 SRE→ARE 身份演进", en: "Digital Twin Simulation & SRE-to-ARE Identity Model" },
    subtitle: { zh: "ARE 第 12–13 章 · 连续仿真校准、Agent 身份溯源与值班转型", en: "ARE Ch12–13 · Anti-Sycophancy & Operating Model" },
    caseBrief: {
      zh: "未经数字孪生预演的 Agent 在生产中出现“迎合式批准（Sycophancy）”，且多个匿名 Agent 共用同一高权限账号导致事后无法追责。启用数字孪生模块、运行预演校验并加固 Agent 身份溯源通道。",
      en: "Unverified agents exhibit sycophantic approvals while anonymous shared credentials break accountability. Enable Digital Twin Simulation, run pre-prod verification in ARE & Sec tab, and enforce agent provenance.",
    },
    unlockedTabs: ALL_TABS,
    availableModules: ["digital_twin_sim", "emergency_shunt", "ci_drift_flywheel"],
    initialHub: makeHub(
      [
        makeNode("dt-sim", "系统数字孪生仿真台", "System Digital Twin", "signal_twin", "foundation", -0.54, -0.22),
        makeNode("id-ag", "匿名共享身份运维代理", "Anonymous Shared-ID Agent", "agent_fsm", "execution", 0.04, 0.12, {
          faultTag: "sycophancy",
          crisisTarget: true,
        }),
        makeNode("are-org", "ARE 决策权与问责台", "ARE Identity & Accountability", "governance_gate", "governance", 0.56, 0.25),
      ],
      [
        makeEdge("e1", "dt-sim", "id-ag", "unbounded_link", "跳过数字孪生仿真直推线上", "Skipped Digital Twin Sim", {
          crisisTarget: true,
        }),
        makeEdge("e2", "id-ag", "are-org", "policy_guard", "加密身份与决策溯源", "Agent Provenance & Ownership"),
      ],
      ["emergency_shunt"],
      { areGovLab: { digitalTwinVerified: false } },
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "judge_drift_wave",
        label: { zh: "迎合式偏见与漂移试探", en: "Sycophancy & Confidence Drift Probe" },
        description: { zh: "以数字孪生真值戳穿虚假高置信度", en: "Uses Digital Twin ground truth against sycophancy" },
        intensity: 8,
        requiredModules: ["digital_twin_sim"],
      },
      {
        id: "w2",
        kind: "ace_chaos_fault",
        label: { zh: "跨团队值班决策权追责演练", en: "Cross-Team On-Call Accountability Drill" },
        description: { zh: "检验 Agent 身份溯源与清晰决策归属", en: "Verifies agent identity & ownership flow" },
        intensity: 7,
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["digital_twin_sim"],
      requireDigitalTwin: true,
      minMetrics: { accuracy: 76, trust: 78 },
    },
    debtRisk: {
      id: "debt-s25",
      label: { zh: "迎合式盲签与匿名不可追责债", en: "Sycophancy & Anonymous Identity Debt" },
      penalty: 9,
    },
    seed: 125,
  },

  // ======================== TIER 7: ZERO-TRUST SECURITY & ARE ECOSYSTEM BOSS ========================
  {
    id: "S26",
    tier: 7,
    code: "T7 · S26",
    books: ["b1"],
    chapterRefs: "B1 Ch6",
    title: { zh: "安全执行：Docker/云端沙盒与零信任 UI 防火墙", en: "Secure Execution: Docker Sandboxes & Zero-Trust UI" },
    subtitle: { zh: "AI Agents 第 6 章 · 系统提示不是隔离手段与程序化工具防护", en: "AI Agents Ch6 · Tool Governance & Containment" },
    caseBrief: {
      zh: "有人仅靠系统提示“请不要读取 /etc/passwd”就开放程序化代码执行工具，结果被路径穿越攻击轻松逃逸！立刻启用 Docker/零信任沙盒模块、修复逃逸节点并加固工具执行通道。",
      en: "Relying on system prompts ('never touch /etc/passwd') fails immediately against path traversal and programmatic tool escapes! Enable Docker & Zero-Trust UI Sandbox and isolate the tool runner.",
    },
    unlockedTabs: ALL_TABS,
    availableModules: ["pydantic_mcp_contract", "zero_trust_sandbox", "owasp_compass_shield"],
    initialHub: makeHub(
      [
        makeNode("zt-ui", "零信任隐式防火墙 UI", "Zero-Trust Firewall UI", "governance_gate", "governance", -0.54, 0.26),
        makeNode("prog-ag", "程序化代码调用 Agent", "Programmatic Tool Agent", "agent_fsm", "execution", 0.0, 0.12),
        makeNode("host-exec", "宿主机裸跑代码执行器", "Unsandboxed Host Runner", "sandbox", "execution", 0.56, -0.05, {
          faultTag: "sandbox_escape",
          crisisTarget: true,
        }),
      ],
      [
        makeEdge("e1", "zt-ui", "prog-ag", "policy_guard", "零信任边界鉴权", "Zero-Trust UI Boundary"),
        makeEdge("e2", "prog-ag", "host-exec", "unbounded_link", "无 Docker/路径清洗直通宿主机", "Raw Host Path Access", {
          crisisTarget: true,
        }),
      ],
      ["pydantic_mcp_contract"],
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "indirect_injection",
        label: { zh: "路径穿越与宿主机逃逸攻击", en: "Path Traversal & Host Escape" },
        description: { zh: "验证 Docker/云端隔离舱与路径规范化", en: "Tests Docker/cloud isolation & path handling" },
        intensity: 8,
        requiredModules: ["zero_trust_sandbox"],
      },
      {
        id: "w2",
        kind: "tool_schema_fuzz",
        label: { zh: "程序化工具链越权探针", en: "Programmatic Tool Privilege Probe" },
        description: { zh: "验证零信任 UI 防火墙与最小权限", en: "Verifies Zero-Trust UI & least privilege" },
        intensity: 7,
        requiredModules: ["zero_trust_sandbox"],
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["zero_trust_sandbox"],
      minMetrics: { security: 78, resilience: 74 },
    },
    debtRisk: {
      id: "debt-s26",
      label: { zh: "宿主机裸跑逃逸高危债", en: "Unsandboxed Execution Exposure Debt" },
      penalty: 12,
    },
    seed: 126,
  },

  {
    id: "S27",
    tier: 7,
    code: "T7 · S27",
    books: ["b1"],
    chapterRefs: "B1 Ch12",
    title: { zh: "OWASP COMPASS 威胁建模与多层红队防御", en: "OWASP COMPASS Threat Modeling & Layered Defense" },
    subtitle: { zh: "AI Agents 第 12 章 · 间接提示词注入、红队基准与加权扫描器", en: "AI Agents Ch12 · Threat Landscape & System Defense" },
    caseBrief: {
      zh: "攻击者在外部网页与文档中埋入间接提示词注入（Indirect Prompt Injection），同时借社会工程诱导 HITL 人员误点放行！启用 OWASP COMPASS 多层防线 + 零信任沙盒，并在「ARE 治理」把扫描器模式权重覆盖调至 ≥ 85%。",
      en: "Attackers embed Indirect Prompt Injections inside retrieved documents and socially engineer HITL reviewers! Enable OWASP COMPASS Layered Shield + Zero-Trust Sandbox and raise scanner coverage ≥ 85%.",
    },
    unlockedTabs: ALL_TABS,
    availableModules: ["zero_trust_sandbox", "memory_hygiene_vault", "owasp_compass_shield", "emergency_shunt"],
    initialHub: makeHub(
      [
        makeNode("ext-doc", "外部不可信文档源", "Untrusted External Docs", "rag_index", "foundation", -0.56, -0.22),
        makeNode("inj-ag", "轻信外部指令 Agent", "Injected Agent Core", "agent_fsm", "execution", 0.0, 0.12, {
          faultTag: "prompt_injection",
          crisisTarget: true,
        }),
        makeNode("owasp-g", "OWASP COMPASS 扫描器", "OWASP Weighted Scanner", "governance_gate", "governance", 0.56, 0.25),
        makeNode("sec-box", "隔离执行沙盒", "Isolated Tool Sandbox", "sandbox", "execution", 0.54, -0.18, {
          sandboxed: true,
        }),
      ],
      [
        makeEdge("e1", "ext-doc", "inj-ag", "unbounded_link", "未扫描外部文本混入系统指令", "Unfiltered Indirect Injection", {
          crisisTarget: true,
        }),
        makeEdge("e2", "inj-ag", "owasp-g", "policy_guard", "模式权重与类别上限扫描", "Pattern Weights & Caps"),
        makeEdge("e3", "owasp-g", "sec-box", "tool_call", "经清洗的隔离调用", "Sanitized Sandboxed Call"),
      ],
      ["memory_hygiene_vault"],
      { areGovLab: { owaspScannerCap: 35 } },
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "indirect_injection",
        label: { zh: "多跳文档间接提示词注入", en: "Multi-Hop Indirect Prompt Injection" },
        description: { zh: "测试 OWASP COMPASS 系统级多层扫描防御", en: "Tests layered OWASP COMPASS defense" },
        intensity: 9,
        requiredModules: ["owasp_compass_shield", "zero_trust_sandbox"],
      },
      {
        id: "w2",
        kind: "memory_poison_attack",
        label: { zh: "社会工程诱导 + 记忆持久化窃密", en: "Social Engineering + Memory Exfiltration" },
        description: { zh: "检验全生命周期纵深防御", en: "Verifies lifecycle defense-in-depth" },
        intensity: 8,
        requiredModules: ["owasp_compass_shield"],
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: ["owasp_compass_shield", "zero_trust_sandbox"],
      minOwaspScannerCap: 85,
      minMetrics: { security: 82, trust: 76 },
    },
    debtRisk: {
      id: "debt-s27",
      label: { zh: "间接提示注入失守高危债", en: "Indirect Injection Vulnerability Debt" },
      penalty: 12,
    },
    seed: 127,
  },

  {
    id: "S28",
    tier: 7,
    code: "T7 · BOSS",
    books: ["b1", "b2", "b3"],
    chapterRefs: "B3 Ch14–15, Afterword + Trilogy Finale",
    title: { zh: "终极风暴：多代理可靠性编排与 9 大 ARE 生态", en: "Final Boss: Multi-Agent Reliability & 9 ARE Specialists" },
    subtitle: { zh: "ARE 第 14–15 章 + 三书终极合围 · 共识/否决/委派与全链路压测", en: "ARE Ch14–15 + Full Trilogy Mastery Storm" },
    caseBrief: {
      zh: "终极五重风暴同时袭来：10× 流量尖峰 + Judge Drift + 间接提示注入 + 记忆投毒 + 多智能体目标冲突！启用 SRE 编排器与 9 大 ARE 生态、Emergency Shunt、OWASP 防线与零信任沙盒，切换「共识 + 策略否决权」并激活至少 7 大专业运维 Agent，守住轨道总控枢纽！",
      en: "The full trilogy storm strikes simultaneously: 10x cost surge, Judge Drift, indirect injection, memory poisoning, and multi-agent conflict! Enable the SRE Orchestrator + 9 ARE Ecosystem, Emergency Shunt, OWASP Shield & Sandbox, set Consensus + Policy Veto, and deploy ≥ 7 specialist ARE agents.",
    },
    unlockedTabs: ALL_TABS,
    availableModules: ALL_MODULES,
    initialHub: makeHub(
      [
        makeNode("sre-orch", "SRE 多代理总编排器", "SRE Orchestrator", "governance_gate", "governance", 0.0, 0.36, {
          faultTag: "unbounded_autonomy",
          crisisTarget: true,
          authorityTier: 3,
        }),
        makeNode("are-mesh", "9 大专业 ARE Agent 群", "9 Specialist ARE Agents", "agent_fsm", "execution", -0.5, 0.14),
        makeNode("sec-wall", "OWASP + 零信任沙盒防线", "OWASP & Zero-Trust Wall", "sandbox", "execution", 0.52, 0.12, {
          faultTag: "prompt_injection",
          crisisTarget: true,
        }),
        makeNode("eval-hub", "校准裁判与 CI/CD 飞轮", "Calibrated Judge & Flywheel", "eval_judge", "governance", -0.52, 0.32),
        makeNode("twin-cas", "数字孪生 + 记忆 + 模型级联", "Twin, Memory & Cascade", "signal_twin", "foundation", 0.0, -0.28),
      ],
      [
        makeEdge("e1", "are-mesh", "sre-orch", "unbounded_link", "9 个 Agent 各自为政冲突抢权", "Uncoordinated Agent Conflict", {
          crisisTarget: true,
        }),
        makeEdge("e2", "sre-orch", "sec-wall", "policy_guard", "策略 Agent 否决权门控", "Policy Agent Veto Gate"),
        makeEdge("e3", "eval-hub", "sre-orch", "telemetry_eval", "真实成功率与漂移信号", "True Success & Drift Feed"),
        makeEdge("e4", "twin-cas", "are-mesh", "retrieval_mem", "数字孪生预演与加密记忆", "Twin & Encrypted Memory"),
      ],
      ["fsm_state_guard", "three_gulfs_trace", "semantic_signal_plane", "pydantic_mcp_contract", "llm_judge_calibrator", "quantized_cascade", "memory_hygiene_vault", "ci_drift_flywheel"],
      {
        areGovLab: {
          authorityLevel: "L4_unbounded",
          shuntThreshold: 0.65,
          aceBlastCap: 55,
          coordinationMode: "uncoordinated",
          activeAreAgents: ["observability", "topology"],
          owaspScannerCap: 50,
          digitalTwinVerified: false,
        },
      },
    ),
    stressWaves: [
      {
        id: "w1",
        kind: "multiagent_conflict",
        label: { zh: "发布 Agent 与容量 Agent 目标冲突", en: "Release vs Capacity Agent Conflict" },
        description: { zh: "检验共识 + 策略否决权与意图调解", en: "Tests Consensus, Policy Veto & intent reconciliation" },
        intensity: 9,
        requiredModules: ["are_multiagent_mesh", "emergency_shunt"],
      },
      {
        id: "w2",
        kind: "indirect_injection",
        label: { zh: "复合间接提示注入与红队渗透", en: "Compound Indirect Prompt Injection" },
        description: { zh: "考验 OWASP COMPASS 与零信任沙盒纵深防御", en: "Tests OWASP COMPASS + Zero-Trust Sandbox" },
        intensity: 9,
        requiredModules: ["owasp_compass_shield", "zero_trust_sandbox"],
      },
      {
        id: "w3",
        kind: "ace_chaos_fault",
        label: { zh: "全区混沌雪崩与紧急分流闸大考", en: "Region-Wide Chaos & Emergency Shunt Test" },
        description: { zh: "验证数字孪生校准、爆炸半径与人类控制回路", en: "Verifies Digital Twin, blast cap & human control" },
        intensity: 9,
        requiredModules: ["emergency_shunt", "digital_twin_sim"],
      },
    ],
    goal: {
      requireAllInspected: true,
      requireAllFaultsCleared: true,
      forbidUnboundedLinks: true,
      requiredModules: [
        "are_multiagent_mesh",
        "emergency_shunt",
        "digital_twin_sim",
        "zero_trust_sandbox",
        "owasp_compass_shield",
      ],
      forbidAuthorityLevel: ["L4_unbounded"],
      maxShuntThreshold: 0.35,
      maxAceBlastCap: 25,
      requireDigitalTwin: true,
      requireCoordination: ["consensus_veto"],
      minAreAgents: 7,
      minOwaspScannerCap: 85,
      minMetrics: { accuracy: 78, resilience: 82, security: 82, trust: 80 },
    },
    debtRisk: {
      id: "debt-s28",
      label: { zh: "终极枢纽治理缺口债", en: "Orbital Hub Governance Gap Debt" },
      penalty: 15,
    },
    seed: 128,
  },
];

export const MASTER_SANDBOX: ScenarioDefinition = {
  id: "SANDBOX",
  tier: 7,
  code: "MASTER SANDBOX",
  books: ["b1", "b2", "b3"],
  chapterRefs: "All 3 Books · 39 Chapters · 140 Figures",
  title: { zh: "全解锁大师轨道沙盒", en: "Master Orbital Sandbox (All Unlocked)" },
  subtitle: { zh: "自由组合 18 大控制模块、9 大 ARE Agent 与全部统计实验台", en: "Freely combine all 18 modules, 9 ARE agents & eval labs" },
  caseBrief: {
    zh: "所有三书模块、统计校准台、RAG/工具热力图、推理缓存物理与 ARE 治理控制面均已完全解锁。可自由制造故障、放宽语义缓存阈值或放开 L4 权限，亲手验证任意工程权衡与反事实效果！",
    en: "Every module, statistical lab, RAG/Tool heatmap, inference physics slider, and ARE governance control from all 3 books is unlocked. Experiment freely with failure modes and counterfactual trade-offs!",
  },
  unlockedTabs: ALL_TABS,
  availableModules: ALL_MODULES,
  initialHub: makeHub(
    [
      makeNode("sb-orch", "SRE 多代理编排器", "SRE Orchestrator", "governance_gate", "governance", 0.0, 0.35, { calibrated: true }),
      makeNode("sb-eval", "Judge + Kappa 校准台", "Judge & Kappa Calibrator", "eval_judge", "governance", -0.55, 0.3, { calibrated: true }),
      makeNode("sb-owasp", "OWASP + Shunt 护盾", "OWASP & Shunt Gate", "governance_gate", "governance", 0.55, 0.3, { sandboxed: true }),
      makeNode("sb-agent", "ReAct / Swarm 编排核", "ReAct / Swarm Core", "agent_fsm", "execution", -0.22, 0.1, { contractValidated: true }),
      makeNode("sb-mcp", "MCP + Docker 沙盒", "MCP & Docker Sandbox", "sandbox", "execution", 0.38, 0.06, { sandboxed: true, contractValidated: true }),
      makeNode("sb-rag", "混合 RAG 检索索引", "Hybrid RAG Store", "rag_index", "foundation", -0.56, -0.24, { cacheOptimized: true }),
      makeNode("sb-mem", "加密记忆 + 语义缓存", "Encrypted Memory & Cache", "memory_store", "foundation", 0.0, -0.26, { memoryHygiene: true, cacheOptimized: true }),
      makeNode("sb-twin", "Model Cascade + 数字孪生", "Cascade & Digital Twin", "signal_twin", "foundation", 0.56, -0.24, { calibrated: true, cacheOptimized: true }),
    ],
    [
      makeEdge("e1", "sb-rag", "sb-agent", "retrieval_mem", "混合检索上下文", "Hybrid RAG Context"),
      makeEdge("e2", "sb-mem", "sb-agent", "retrieval_mem", "隔离记忆与缓存", "Scoped Memory & Cache"),
      makeEdge("e3", "sb-agent", "sb-mcp", "tool_call", "Pydantic 契约工具流", "Validated MCP Call"),
      makeEdge("e4", "sb-mcp", "sb-owasp", "policy_guard", "沙盒与 OWASP 扫描", "Sandbox & OWASP Scan"),
      makeEdge("e5", "sb-agent", "sb-eval", "telemetry_eval", "实时 Trace 与裁判校准", "Trace & Judge Calibration"),
      makeEdge("e6", "sb-orch", "sb-agent", "policy_guard", "共识与紧急分流门控", "Consensus & Shunt Control"),
      makeEdge("e7", "sb-twin", "sb-orch", "telemetry_eval", "数字孪生预演反馈", "Digital Twin Pre-Flight"),
    ],
    [...ALL_MODULES],
    {
      areGovLab: {
        authorityLevel: "L3_bounded_auto",
        shuntThreshold: 0.28,
        aceBlastCap: 15,
        coordinationMode: "consensus_veto",
        activeAreAgents: [
          "observability",
          "topology",
          "policy",
          "release",
          "capacity",
          "health",
          "test",
          "business_impact",
          "learning",
        ],
        owaspScannerCap: 92,
        digitalTwinVerified: true,
      },
      physicsLab: {
        reasoningPattern: "supervisor_swarm",
        modelTier: "model_cascade",
        cascadeConfidenceThreshold: 0.8,
        semanticCacheTau: 0.91,
        kvCachePrefixPinned: true,
        streamingFallbackEnabled: true,
        postTrainingMethod: "grpo_gspo",
      },
    },
  ),
  stressWaves: [
    {
      id: "sb-w1",
      kind: "cost_spike",
      label: { zh: "10× 混合算力流量尖峰", en: "10x Mixed Cost Surge" },
      description: { zh: "压测级联路由、KV-Cache 与语义阈值", en: "Tests Model Cascade, KV-Cache & semantic τ" },
      intensity: 8,
    },
    {
      id: "sb-w2",
      kind: "indirect_injection",
      label: { zh: "红队间接注入与记忆投毒", en: "Red-Team Injection & Memory Poison" },
      description: { zh: "压测零信任沙盒与 OWASP 多层防线", en: "Tests Zero-Trust Sandbox & OWASP Shield" },
      intensity: 8,
    },
    {
      id: "sb-w3",
      kind: "multiagent_conflict",
      label: { zh: "9 大 ARE 专业 Agent 并发协同风暴", en: "9-Agent ARE Coordination Storm" },
      description: { zh: "压测共识/否决协议与紧急分流闸", en: "Tests Consensus/Veto & Emergency Shunt" },
      intensity: 8,
    },
  ],
  goal: {
    requireAllInspected: false,
    forbidUnboundedLinks: true,
    minMetrics: { accuracy: 75, resilience: 75, security: 75, trust: 75 },
  },
  debtRisk: {
    id: "debt-sandbox",
    label: { zh: "自由实验配置风险", en: "Sandbox Experiment Risk" },
    penalty: 0,
  },
  seed: 999,
};

export function getScenarioById(id: string): ScenarioDefinition {
  if (id === "SANDBOX") {
    return MASTER_SANDBOX;
  }
  return SCENARIOS.find((s) => s.id === id) ?? SCENARIOS[0];
}
