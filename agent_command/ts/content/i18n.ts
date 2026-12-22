// Complete canonical EN/ZH book terminology dictionary for AgentOps Command.
// Keeps UI labels directly grounded in Koenigstein, Shankar & Husain, and Jambor's real concepts.

import type {
  AreReasoningMode,
  AreSpecialistId,
  AuthorityLevel,
  BilingualText,
  ControlModuleKind,
  CoordinationMode,
  EdgeKind,
  FaultTag,
  HubMetrics,
  Lang,
  NodeKind,
  ReasoningPattern,
  Stratum,
  TierId,
  UnlockedTab,
} from "../types";

export function t(text: BilingualText, lang: Lang): string {
  return lang === "zh" ? text.zh : text.en;
}

export const TIER_INFO: Record<TierId, { title: BilingualText; badge: BilingualText }> = {
  1: {
    title: { zh: "T1 基础蓝图与语义信号", en: "T1 Foundational Blueprint & Signal Plane" },
    badge: { zh: "入门 · 单机试验台", en: "Starter · Lab Bench" },
  },
  2: {
    title: { zh: "T2 推理编排、误差编码与韧性引擎", en: "T2 Reasoning, Error Analysis & Resilience" },
    badge: { zh: "基础 · 标注显微镜", en: "Core · Trace Microscope" },
  },
  3: {
    title: { zh: "T3 契约工具、RAG 与自动化裁判", en: "T3 Contracts, RAG & Automated Judges" },
    badge: { zh: "进阶 · MCP 与校准台", en: "Intermediate · MCP & Calibrator" },
  },
  4: {
    title: { zh: "T4 模型引擎、记忆拓扑与轨迹深挖", en: "T4 Models, Memory Hygiene & Trace EDA" },
    badge: { zh: "中高 · 推理与记忆库", en: "Upper · Models & Memory" },
  },
  5: {
    title: { zh: "T5 生产部署、变更交付与算力物理", en: "T5 Production Physics, CI/CD & Cost" },
    badge: { zh: "困难 · 生产集群调度", en: "Hard · Production Physics" },
  },
  6: {
    title: { zh: "T6 自主混沌、决策智能与数字孪生", en: "T6 ACE Chaos, Decisions & Digital Twin" },
    badge: { zh: "高阶 · 治理控制面", en: "Advanced · Governed Autonomy" },
  },
  7: {
    title: { zh: "T7 零信任攻防与 ARE 全生态终极 Boss", en: "T7 Zero-Trust Security & ARE Ecosystem Boss" },
    badge: { zh: "精通 · 轨道枢纽全启", en: "Mastery · Full Orbital Command" },
  },
};

export const STRATUM_LABELS: Record<Stratum, BilingualText> = {
  governance: { zh: "顶层 · 治理与评估控制面", en: "Top · Governance & Eval Plane" },
  execution: { zh: "中层 · 智能体推理与沙盒舱", en: "Mid · Agent Execution & Sandbox" },
  foundation: { zh: "底层 · 信号、记忆与算力底座", en: "Base · Signal, Memory & Physics" },
};

export const NODE_KIND_LABELS: Record<NodeKind, BilingualText> = {
  llm_core: { zh: "LLM 模型核", en: "LLM Model Core" },
  agent_fsm: { zh: "智能体状态机", en: "Agent FSM / Orchestrator" },
  mcp_tool: { zh: "MCP 工具节点", en: "MCP Tool Server" },
  sandbox: { zh: "零信任隔离沙盒", en: "Zero-Trust Sandbox" },
  memory_store: { zh: "记忆与缓存仓", en: "Memory & Cache Store" },
  rag_index: { zh: "RAG 检索索引", en: "RAG Retrieval Index" },
  eval_judge: { zh: "评估裁判台", en: "Eval Judge & Reviewer" },
  governance_gate: { zh: "治理与防御闸", en: "Governance & Shield Gate" },
  signal_twin: { zh: "遥测与数字孪生", en: "Signal Plane & Digital Twin" },
};

export const EDGE_KIND_LABELS: Record<EdgeKind, BilingualText> = {
  control_flow: { zh: "状态转移 / 编排流", en: "State Transition / Control Flow" },
  tool_call: { zh: "MCP 工具调用", en: "MCP Tool Invocation" },
  retrieval_mem: { zh: "RAG 检索 / 记忆读写", en: "RAG Retrieval / Memory IO" },
  telemetry_eval: { zh: "Trace 遥测 / 评估流", en: "Trace Telemetry / Eval Stream" },
  policy_guard: { zh: "护栏 / 沙盒 / 否决门", en: "Guardrail / Sandbox / Veto" },
  unbounded_link: { zh: "无约束高危直连", en: "Unbounded Raw Link" },
};

export const FAULT_LABELS: Record<FaultTag, BilingualText> = {
  stateless_loop: { zh: "无状态循环失控", en: "Stateless Unbounded Loop" },
  three_gulfs: { zh: "三大鸿沟盲区", en: "Three Gulfs Blindspot" },
  noisy_telemetry: { zh: "人类仪表盘噪声（非语义遥测）", en: "Human-Only Noisy Telemetry" },
  unbounded_autonomy: { zh: "无边界越权自主", en: "Unbounded Autonomy Escalation" },
  open_coding_gap: { zh: "缺少开放/轴向误差编码", en: "Missing Open/Axial Error Coding" },
  kappa_mismatch: { zh: "标注标准漂移（Kappa 偏低）", en: "Annotator Rubric Drift (Low Kappa)" },
  brittle_json: { zh: "脆弱 JSON 解析崩溃", en: "Brittle JSON Parsing Trap" },
  judge_bias: { zh: "LLM 裁判偏差（未校正 TPR/TNR）", en: "Uncalibrated LLM-as-Judge Bias" },
  multiturn_drift: { zh: "多轮对话上下文遗忘漂移", en: "Multi-Turn Coherence Drift" },
  chunk_bleed: { zh: "RAG 切块失当导致上下文断裂", en: "RAG Chunking & Context Bleed" },
  tool_arg_error: { zh: "4 阶段工具参数/执行失败", en: "4-Stage Tool Argument/Exec Failure" },
  memory_poison: { zh: "记忆投毒与跨用户 ID 串号", en: "Memory Poisoning & ID Collision" },
  cold_start: { zh: "推理冷启动与无回退超时", en: "Cold Start & Missing Fallback" },
  judge_drift: { zh: "线上 Judge Drift 与静态基准失效", en: "Online Judge Drift & Static Benchmark" },
  cache_stale: { zh: "语义缓存高命中却返过期错答", en: "Semantic Cache High-Hit Stale Trap" },
  cascade_uncalibrated: { zh: "模型级联未做离线置信度校准", en: "Uncalibrated Model Cascade" },
  hallucination_amp: { zh: "自愈失败放大与幻觉级联", en: "Failure Amplification & Hallucination" },
  sycophancy: { zh: "仿真缺失导致迎合偏差（Sycophancy）", en: "Sycophancy & Unverified Simulation" },
  sandbox_escape: { zh: "路径穿越与无沙盒工具逃逸", en: "Path Traversal & Sandbox Escape" },
  prompt_injection: { zh: "间接提示词注入与工具劫持", en: "Indirect Prompt Injection Hijack" },
};

export const MODULE_INFO: Record<
  ControlModuleKind,
  { label: BilingualText; desc: BilingualText; bookRef: string }
> = {
  fsm_state_guard: {
    label: { zh: "FSM/HSM 状态守卫", en: "FSM/HSM State Guard" },
    desc: {
      zh: "显式状态迁移与历史子状态约束，防止无状态代理无限循环（书1 Ch1）",
      en: "Explicit finite/hierarchical state transitions & terminal guards (B1 Ch1)",
    },
    bookRef: "B1 Ch1",
  },
  three_gulfs_trace: {
    label: { zh: "三大鸿沟 Trace 采集器", en: "Three Gulfs Trace Capture" },
    desc: {
      zh: "贯穿 Analyze→Measure→Improve 周期，弥合理解/规范/泛化三大鸿沟（书2 Ch1–2）",
      en: "Bridges Comprehension, Specification & Generalization gulfs via traces (B2 Ch1–2)",
    },
    bookRef: "B2 Ch1–2",
  },
  semantic_signal_plane: {
    label: { zh: "语义遥测信号面", en: "Semantic Signal Plane" },
    desc: {
      zh: "面向机器推理的结构化遥测、依赖图与所有权元数据（书3 Ch1–2）",
      en: "Machine-consumable semantic telemetry, topology & ownership graph (B3 Ch1–2)",
    },
    bookRef: "B3 Ch1–2",
  },
  hitl_interrupt: {
    label: { zh: "人在环路中断闸（HITL）", en: "HITL Command & Interrupt" },
    desc: {
      zh: "在副作用动作前触发人工审批中断与断点续跑（书1 Ch2 / 书3 Ch4）",
      en: "Interrupts side-effect actions for human approval & safe resume (B1 Ch2 / B3 Ch4)",
    },
    bookRef: "B1 Ch2",
  },
  pydantic_mcp_contract: {
    label: { zh: "Pydantic 契约 + MCP 薄适配", en: "Pydantic Contract & MCP Adapter" },
    desc: {
      zh: "结构化输出校验、失败级重试与标准 MCP 工具发现（书1 Ch5）",
      en: "Schema validation, failure-level Instructor retries & MCP discovery (B1 Ch5)",
    },
    bookRef: "B1 Ch5",
  },
  llm_judge_calibrator: {
    label: { zh: "LLM-as-Judge TPR/TNR 校准器", en: "Judge TPR/TNR Calibrator" },
    desc: {
      zh: "以 Rogan-Gladen 公式与 Bootstrap 置信区间校正不完美裁判（书2 Ch5）",
      en: "Corrects raw judge pass rate via TPR/TNR & Bootstrap 95% CI (B2 Ch5)",
    },
    bookRef: "B2 Ch5",
  },
  rag_chunk_tuner: {
    label: { zh: "RAG 切块与混合检索器", en: "RAG Chunk & Hybrid Retriever" },
    desc: {
      zh: "协同优化 Chunk Overlap、BM25+Embedding 混合检索与 NDCG@k（书2 Ch7）",
      en: "Tunes chunk overlap, hybrid BM25+dense retrieval & NDCG@k (B2 Ch7)",
    },
    bookRef: "B2 Ch7",
  },
  tool_4stage_heatmap: {
    label: { zh: "4 阶段工具评估与热力图", en: "4-Stage Tool Eval & Heatmap" },
    desc: {
      zh: "分阶段评估选工具/填参数/执行/处理输出，定位转移失败热点（书2 Ch8）",
      en: "Scores Selection, Arguments, Execution & Output + Transition Heatmap (B2 Ch8)",
    },
    bookRef: "B2 Ch8",
  },
  ab_mcts_posttrain: {
    label: { zh: "GRPO 后训练 + AB-MCTS 搜索", en: "GRPO Post-Training & AB-MCTS" },
    desc: {
      zh: "结合相对组奖励与测试时自适应分支搜索，平衡探索与算力（书1 Ch3）",
      en: "Combines group relative RL (GRPO/GSPO) & Test-Time AB-MCTS (B1 Ch3)",
    },
    bookRef: "B1 Ch3",
  },
  quantized_cascade: {
    label: { zh: "量化 + KV-Cache + 模型级联", en: "Quantized KV-Cache & Cascade" },
    desc: {
      zh: "前缀缓存复用、量化轻量模型与高置信度级联路由降本提速（书1 Ch4,11 / 书2 Ch12）",
      en: "Prompt prefix KV-cache, quantized small models & calibrated cascade (B1 Ch4,11 / B2 Ch12)",
    },
    bookRef: "B1 Ch4 / B2 Ch12",
  },
  memory_hygiene_vault: {
    label: { zh: "加密记忆卫生与防毒舱", en: "Encrypted Memory Hygiene Vault" },
    desc: {
      zh: "校验 User ID 隔离、去重加密序列化与 TTL 记忆验证防蔓延（书1 Ch10）",
      en: "Enforces User ID isolation, encrypted serialization, dedup & verification (B1 Ch10)",
    },
    bookRef: "B1 Ch10",
  },
  ci_drift_flywheel: {
    label: { zh: "CI/CD 回归与 Judge Drift 飞轮", en: "CI/CD & Judge Drift Flywheel" },
    desc: {
      zh: "生产轨迹转动态定制基准，持续监测 Judge Drift 与被动故障（书1 Ch8–9 / 书2 Ch9）",
      en: "Turns prod traces into dynamic benchmarks & catches Judge Drift (B1 Ch8–9 / B2 Ch9)",
    },
    bookRef: "B1 Ch8–9 / B2 Ch9",
  },
  ace_chaos_probe: {
    label: { zh: "自主混沌工程（ACE）探针", en: "Autonomous Chaos (ACE) Probe" },
    desc: {
      zh: "将脆弱性转为一等信号，在受限爆炸半径内做假说验证与事前预防（书3 Ch7–8）",
      en: "Mines hypotheses & runs bounded-blast chaos + pre-incident prevention (B3 Ch7–8)",
    },
    bookRef: "B3 Ch7–8",
  },
  emergency_shunt: {
    label: { zh: "动态护栏与紧急分流闸（Shunt）", en: "Dynamic Guardrails & Emergency Shunt" },
    desc: {
      zh: "当越权或 Override 异常飙升时瞬时降级权限并切换安全旁路（书3 Ch11）",
      en: "Instant authority demotion & safe bypass when confidence or trust drops (B3 Ch11)",
    },
    bookRef: "B3 Ch11",
  },
  digital_twin_sim: {
    label: { zh: "数字孪生预演与防谄媚审计", en: "Digital Twin & Anti-Sycophancy" },
    desc: {
      zh: "上线前在数字孪生中回放多场景，校准置信度并拦截迎合偏差（书3 Ch12–13）",
      en: "Pre-production digital twin simulation calibrating confidence & drift (B3 Ch12–13)",
    },
    bookRef: "B3 Ch12–13",
  },
  zero_trust_sandbox: {
    label: { zh: "Docker/云端零信任沙盒", en: "Docker & Zero-Trust UI Sandbox" },
    desc: {
      zh: "系统提示不是防线：强制容器隔离、路径清洗与零信任 UI 防火墙（书1 Ch6）",
      en: "System prompts are not containment: Docker/cloud sandboxes & Zero-Trust UI (B1 Ch6)",
    },
    bookRef: "B1 Ch6",
  },
  owasp_compass_shield: {
    label: { zh: "OWASP COMPASS 多层防线", en: "OWASP COMPASS Layered Shield" },
    desc: {
      zh: "结构化威胁建模、间接提示注入拦截与加权类别上限扫描器（书1 Ch12）",
      en: "Threat modeling, indirect prompt injection defense & weighted scanners (B1 Ch12)",
    },
    bookRef: "B1 Ch12",
  },
  are_multiagent_mesh: {
    label: { zh: "SRE 编排器与 9 大 ARE 生态", en: "SRE Orchestrator & 9 ARE Agents" },
    desc: {
      zh: "多智能体共识/否决/委派协议与 9 大专业运维 Agent 协同治理（书3 Ch14–15）",
      en: "Consensus/Veto/Delegation protocols coordinating 9 specialist ARE agents (B3 Ch14–15)",
    },
    bookRef: "B3 Ch14–15",
  },
};

export const METRIC_LABELS: Record<keyof HubMetrics, BilingualText> = {
  accuracy: { zh: "真实准确率", en: "True Accuracy" },
  resilience: { zh: "韧性 SLO", en: "Resilience SLO" },
  latency: { zh: "延迟吞吐", en: "Latency / Speed" },
  cost: { zh: "算力能效", en: "Cost Efficiency" },
  security: { zh: "零信任安全", en: "Security" },
  trust: { zh: "信任可控度", en: "Trust & Control" },
};

export const TAB_LABELS: Record<UnlockedTab, BilingualText> = {
  workbench: { zh: "拓扑工作台", en: "Workbench" },
  modules: { zh: "控制模块", en: "Modules" },
  eval_lab: { zh: "评估校准台", en: "Eval Lab" },
  rag_tools: { zh: "RAG 与工具", en: "RAG & Tools" },
  physics: { zh: "推理与成本", en: "Physics" },
  are_gov: { zh: "ARE 治理", en: "ARE & Sec" },
  figures: { zh: "图表与雷达", en: "Diagrams" },
};

export const REASONING_LABELS: Record<ReasoningPattern, BilingualText> = {
  single_shot: { zh: "单次直出（Single-Shot）", en: "Single-Shot Prompt" },
  cot_react: { zh: "思维链 + 行动反思（CoT / ReAct）", en: "CoT + ReAct Reflection" },
  tot_mcts: { zh: "思维树 / 测试时搜索（ToT / AB-MCTS）", en: "ToT / Test-Time AB-MCTS" },
  supervisor_swarm: { zh: "层级主管 + 代理蜂群（Supervisor / Swarm）", en: "Hierarchical Supervisor / Swarm" },
};

export const ARE_REASONING_LABELS: Record<AreReasoningMode, BilingualText> = {
  detect_confirm_act: { zh: "检测 → 确认 → 执行（Detect-Confirm-Act）", en: "Detect, Confirm, Act" },
  simulate_compare_commit: { zh: "仿真 → 对比 → 提交（Simulate-Compare-Commit）", en: "Simulate, Compare, Commit" },
  hypothesize_test_update: { zh: "假说 → 验证 → 更新（Hypothesize-Test-Update）", en: "Hypothesize, Test, Update" },
  predict_preempt_verify: { zh: "预测 → 先发预防 → 校验（Predict-Preempt-Verify）", en: "Predict, Preempt, Verify" },
  negotiate_yield_act: { zh: "协商 → 让渡 → 执行（Negotiate-Yield-Act）", en: "Negotiate, Yield, Act" },
};

export const AUTHORITY_LABELS: Record<AuthorityLevel, BilingualText> = {
  L1_shadow: { zh: "L1 影子观察（仅建议）", en: "L1 Shadow Advisory" },
  L2_approval: { zh: "L2 审批执行（HITL 门控）", en: "L2 Human Approval Gate" },
  L3_bounded_auto: { zh: "L3 受限自主（带 Emergency Shunt）", en: "L3 Bounded Autonomy + Shunt" },
  L4_unbounded: { zh: "L4 无护栏全自主（高危）", en: "L4 Unbounded Autonomy (Risk)" },
};

export const COORDINATION_LABELS: Record<CoordinationMode, BilingualText> = {
  uncoordinated: { zh: "无协调各自行动（冲突高发）", en: "Uncoordinated (Conflicting)" },
  delegation: { zh: "层级委派（Delegation）", en: "Delegation" },
  consensus_veto: { zh: "共识 + 策略否决权（Consensus & Veto）", en: "Consensus + Policy Veto" },
};

export const ARE_AGENT_LABELS: Record<AreSpecialistId, { name: BilingualText; role: BilingualText }> = {
  observability: {
    name: { zh: "可观测性 Agent", en: "Observability Agent" },
    role: { zh: "将原始遥测提炼为语义决策信号", en: "Turns raw telemetry into semantic signals" },
  },
  topology: {
    name: { zh: "拓扑 Agent", en: "Topology Agent" },
    role: { zh: "维护依赖图、爆炸半径与所有权", en: "Maintains dependency graph & blast radius" },
  },
  policy: {
    name: { zh: "策略 Agent", en: "Policy Agent" },
    role: { zh: "执掌动态护栏与高危动作否决权", en: "Enforces guardrails & holds veto authority" },
  },
  release: {
    name: { zh: "发布 Agent", en: "Release Agent" },
    role: { zh: "变更意图评分、金丝雀校验与回滚", en: "Scores change risk & gates delivery" },
  },
  capacity: {
    name: { zh: "容量 Agent", en: "Capacity Agent" },
    role: { zh: "预测负载尖峰并执行弹性伸缩", en: "Anticipates demand & scales safely" },
  },
  health: {
    name: { zh: "健康 Agent", en: "Health Agent" },
    role: { zh: "跟踪 Agentic SLO 与稳态漂移", en: "Tracks Agentic SLOs & steady state" },
  },
  test: {
    name: { zh: "测试 Agent", en: "Test Agent" },
    role: { zh: "执行 ACE 混沌假说与数字孪生验证", en: "Runs ACE chaos & digital twin suites" },
  },
  business_impact: {
    name: { zh: "业务影响 Agent", en: "Business Impact Agent" },
    role: { zh: "量化故障营收损失与处置优先级", en: "Quantifies revenue impact & priority" },
  },
  learning: {
    name: { zh: "学习 Agent", en: "Learning Agent" },
    role: { zh: "沉淀事后 RCA 与持续改进飞轮", en: "Captures post-incident RCA learning loops" },
  },
};

export const UI_TEXT = {
  appTitle: { zh: "智控枢机 · AgentOps Command", en: "AgentOps Command" },
  appSub: {
    zh: "AI Agents 构建 · 科学评估 Evals · 智能体可靠性工程 ARE",
    en: "Build AI Agents · Evals for AI Engineers · Agentic Reliability Engineering",
  },
  view2d: { zh: "2D 蓝图", en: "2D Blueprint" },
  view3d: { zh: "3D 轨道舱", en: "3D Orbital" },
  indexBtn: { zh: "三书目录 (39章·140图)", en: "3-Book Index (39 Ch · 140 Figs)" },
  sandboxBtn: { zh: "自由沙盒", en: "Master Sandbox" },
  simulateBtn: { zh: "放流压测与混沌波 (R)", en: "Run Traffic & Chaos Waves (R)" },
  commitBtn: { zh: "并入轨道总控枢纽", en: "Commit to Orbital Hub" },
  resetBtn: { zh: "重置本关", en: "Reset Mission" },
  coachTitle: { zh: "实时分步教练", en: "Live Step Coach" },
  focusBtn: { zh: "定位", en: "Focus" },
  debtWarning: { zh: "跨关架构债", en: "Cross-Mission Debt" },
  refactorBtn: { zh: "一键返修清债", en: "Refactor Debt" },
  beat1: { zh: "① 信号与轨迹取证", en: "1. Inspect Trace / Signal" },
  beat2: { zh: "② 架构评估与治理布线", en: "2. Wire & Calibrate" },
  beat3: { zh: "③ 混沌与红队压测", en: "3. Stress & Red-Team" },
  beat4: { zh: "④ 并入主枢纽演化", en: "4. Commit & Evolve" },
};
