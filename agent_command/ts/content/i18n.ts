// Canonical EN/ZH engineering terminology dictionary for AgentOps Diorama V2.
// Bright sunlit miniature diorama visuals paired with book-exact engineering concepts.

import type {
  ActId,
  AreSpecialistId,
  BilingualText,
  Lang,
  StationKind,
} from "../types";

export function t(text: BilingualText, lang: Lang): string {
  return lang === "zh" ? text.zh : text.en;
}

export const ACT_INFO: Record<ActId, { label: BilingualText }> = {
  1: { label: { zh: "第一幕 · 基础产线与信号", en: "Act I · Core Rails & Signals" } },
  2: { label: { zh: "第二幕 · 编排、法医与契约", en: "Act II · Planning, Forensics & MCP" } },
  3: { label: { zh: "第三幕 · 科学评估与 RAG 工具", en: "Act III · Judges, RAG & Tools" } },
  4: { label: { zh: "第四幕 · 模型、记忆与算力物理", en: "Act IV · Models, Memory & Cost" } },
  5: { label: { zh: "第五幕 · 治理拉闸与红队 Boss", en: "Act V · Governed ARE & Boss" } },
};

export const STATION_META: Record<
  StationKind,
  { name: BilingualText; short: BilingualText; colorHex: string; colorNum: number; icon: string }
> = {
  fsm_gate: {
    name: { zh: "FSM/HSM 状态闸门", en: "FSM/HSM State Gate" },
    short: { zh: "状态闸门", en: "FSM Gate" },
    colorHex: "#2563eb",
    colorNum: 0x2563eb,
    icon: "⛩",
  },
  trace_scanner: {
    name: { zh: "三大鸿沟 Trace 龙门架", en: "Three Gulfs Trace Arch" },
    short: { zh: "Trace 架", en: "Trace Arch" },
    colorHex: "#d98218",
    colorNum: 0xd98218,
    icon: "📡",
  },
  signal_tower: {
    name: { zh: "语义遥测 & ARE 信号塔", en: "Semantic Signal & ARE Tower" },
    short: { zh: "语义塔", en: "Signal Tower" },
    colorHex: "#0f766e",
    colorNum: 0x0f766e,
    icon: "🗼",
  },
  hitl_bridge: {
    name: { zh: "LangGraph HITL 人工吊桥", en: "HITL Interrupt Drawbridge" },
    short: { zh: "HITL 桥", en: "HITL Bridge" },
    colorHex: "#2563eb",
    colorNum: 0x2563eb,
    icon: "🌉",
  },
  rubric_desk: {
    name: { zh: "Open/Axial & Kappa 审校台", en: "Error Coding & Kappa Desk" },
    short: { zh: "审校台", en: "Kappa Desk" },
    colorHex: "#7c4dff",
    colorNum: 0x7c4dff,
    icon: "⚖",
  },
  pydantic_booth: {
    name: { zh: "Pydantic 契约 + MCP 检票站", en: "Pydantic + MCP Booth" },
    short: { zh: "契约站", en: "MCP Booth" },
    colorHex: "#169873",
    colorNum: 0x169873,
    icon: "🎫",
  },
  judge_observatory: {
    name: { zh: "LLM-as-Judge 校准天文台", en: "Judge TPR/TNR Observatory" },
    short: { zh: "裁判台", en: "Judge Dome" },
    colorHex: "#7c4dff",
    colorNum: 0x7c4dff,
    icon: "🔭",
  },
  rag_library: {
    name: { zh: "混合 RAG 书架 & 4 阶段工装", en: "Hybrid RAG & 4-Stage Tool Rig" },
    short: { zh: "RAG 书架", en: "RAG Library" },
    colorHex: "#d98218",
    colorNum: 0xd98218,
    icon: "📚",
  },
  grpo_forge: {
    name: { zh: "GRPO / AB-MCTS / LoRA 引擎站", en: "GRPO + AB-MCTS + LoRA Forge" },
    short: { zh: "模型引擎", en: "GRPO Forge" },
    colorHex: "#2563eb",
    colorNum: 0x2563eb,
    icon: "⚙",
  },
  memory_vault: {
    name: { zh: "加密记忆防毒库 & EvalGen 台", en: "Encrypted Memory & EvalGen" },
    short: { zh: "记忆金库", en: "Memory Vault" },
    colorHex: "#0f766e",
    colorNum: 0x0f766e,
    icon: "🔐",
  },
  cascade_switch: {
    name: { zh: "KV-Cache & Model Cascade 道岔", en: "KV-Cache & Cascade Switch" },
    short: { zh: "级联道岔", en: "Cascade Switch" },
    colorHex: "#d98218",
    colorNum: 0xd98218,
    icon: "🔀",
  },
  flywheel_hub: {
    name: { zh: "CI/CD 飞轮 & 变更风险门", en: "CI/CD Flywheel & Risk Gate" },
    short: { zh: "CI/CD 门", en: "Flywheel Gate" },
    colorHex: "#169873",
    colorNum: 0x169873,
    icon: "🔄",
  },
  shunt_lever: {
    name: { zh: "Emergency Shunt 急停拉闸 & 孪生", en: "Emergency Shunt & Digital Twin" },
    short: { zh: "急停拉闸", en: "Shunt Lever" },
    colorHex: "#e25544",
    colorNum: 0xe25544,
    icon: "🚨",
  },
  zero_trust_fort: {
    name: { zh: "Docker 沙盒 + OWASP + 9 ARE 堡垒", en: "Docker + OWASP + 9 ARE Fort" },
    short: { zh: "零信任堡", en: "Zero-Trust Fort" },
    colorHex: "#169873",
    colorNum: 0x169873,
    icon: "🛡",
  },
};

export const ARE_AGENT_LABELS: Record<AreSpecialistId, BilingualText> = {
  observability: { zh: "可观测性 Agent", en: "Observability" },
  topology: { zh: "拓扑 Agent", en: "Topology" },
  policy: { zh: "策略否决 Agent", en: "Policy Veto" },
  release: { zh: "发布 Agent", en: "Release" },
  capacity: { zh: "容量 Agent", en: "Capacity" },
  health: { zh: "健康 SLO Agent", en: "Health SLO" },
  test: { zh: "混沌测试 Agent", en: "Test / ACE" },
  business_impact: { zh: "业务影响 Agent", en: "Biz Impact" },
  learning: { zh: "事后学习 Agent", en: "Learning" },
};

export const UI_LABELS = {
  title: { zh: "智控工坊 · AgentOps Diorama", en: "AgentOps Diorama" },
  sub: {
    zh: "日光微缩产线塔防 × Trace 法医拆弹 × 实时红绿代码教学",
    en: "Daylight Miniature Pipeline TD · Trace Forensics · Live Code Patching",
  },
  buildStation: { zh: "建造站台并应用代码补丁", en: "Build Station & Apply Code Patch" },
  stationBuilt: { zh: "已建成上线（运行绿色生产代码）", en: "Online (Running Patched Production Code)" },
  applyPatch: { zh: "⚡ 应用此补丁到轨道站台", en: "⚡ Apply Patch to Track Slot" },
  traceDesk: { zh: "🔍 Trace 法医审校台", en: "🔍 Trace Forensics Desk" },
  liveCode: { zh: "💻 实时代码蓝图", en: "💻 Live Code Blueprint" },
  coach: { zh: "🧭 实时分步引导", en: "🧭 Live Step Coach" },
  booksBtn: { zh: "📚 三书全目录 (39章·140图)", en: "📚 3-Book Index (39 Ch · 140 Figs)" },
  sandboxBtn: { zh: "自由沙盒", en: "Sandbox" },
  nextStage: { zh: "进入下一大关 →", en: "Next Stage →" },
};
