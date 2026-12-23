// Civilization II-style 20-Node Architecture Tech Tree (T01..T20) across 5 Eras & 9 Chapters.
// Researching any Tech opens its Civilopedia Teach-First discovery card (plain explanation,
// 3 key takeaways, real code/SQL/CI example & interactive book diagram) and unlocks real tools.

import type { SentinelKind, TechId, TechNode, UnlockedTool } from "../types";
import { LESSONS } from "./lessons";

export const TECH_TREE: TechNode[] = [
  // ==================== ERA 1: STARTUP GENESIS (Ch1-Ch2, 2016-2017) ====================
  {
    id: "T01",
    chapter: 1,
    era: 1,
    col: 0,
    name: { zh: "演化护栏与循环检测", en: "Evolutionary Guardrails & Cycle Detection" },
    shortDesc: { zh: "用自动适应度函数防止架构随迭代退化", en: "Prevent architectural erosion with automated cycle checks" },
    costRp: 1,
    prerequisites: [],
    unlocksTools: ["sentinels_basic"],
    unlocksSentinels: ["cycle_guard"],
    lesson: LESSONS.S01,
  },
  {
    id: "T02",
    chapter: 2,
    era: 1,
    col: 1,
    name: { zh: "适应度函数分类与自动化", en: "Fitness Function Taxonomy & Automation" },
    shortDesc: { zh: "区分原子/整体作用域，淘汰拖慢发版的手动检查", en: "Atomic vs Holistic scope; automate manual checks" },
    costRp: 1,
    prerequisites: ["T01"],
    unlocksTools: ["sentinels_basic"],
    unlocksSentinels: ["availability_probe"],
    lesson: LESSONS.S02,
  },
  {
    id: "T03",
    chapter: 2,
    era: 1,
    col: 2,
    name: { zh: "持续探针与系统级多维权衡", en: "Continual Probes & System-Wide Trade-Offs" },
    shortDesc: { zh: "按触发/持续节奏配置检查，显式权衡安全与性能", en: "Match triggered vs continual cadence & balance trade-offs" },
    costRp: 1,
    prerequisites: ["T02"],
    unlocksTools: ["sentinels_basic"],
    unlocksSentinels: ["correlation_tracer", "security_zeroday"],
    lesson: LESSONS.S03,
  },

  // ==================== ERA 2: CI/CD & AUTOMATED GOVERNANCE (Ch3-Ch4, 2018-2019) ====================
  {
    id: "T04",
    chapter: 3,
    era: 2,
    col: 0,
    name: { zh: "并行部署流水线与多版本共存", en: "Parallel Deployment Pipelines & Versioning" },
    shortDesc: { zh: "流水线扇出并行验证 + 新旧版本零停机共存", en: "Fan-out pipeline stages & side-by-side service rollouts" },
    costRp: 1,
    prerequisites: ["T02"],
    unlocksTools: ["pipeline"],
    unlocksSentinels: [],
    lesson: LESSONS.S04,
  },
  {
    id: "T05",
    chapter: 3,
    era: 2,
    col: 1,
    name: { zh: "消费者驱动契约 (CDC)", en: "Consumer-Driven Contracts (CDC)" },
    shortDesc: { zh: "在自动构建中守护 API 一致性，让服务独立演进", en: "Verify API contracts automatically in CI builds" },
    costRp: 1,
    prerequisites: ["T04"],
    unlocksTools: ["pipeline"],
    unlocksSentinels: ["cdc_contract"],
    lesson: LESSONS.S05,
  },
  {
    id: "T06",
    chapter: 4,
    era: 2,
    col: 0,
    name: { zh: "Ca/Ce 主序列距离与圈复杂度治理", en: "Ca/Ce Main Sequence & Complexity Herding" },
    shortDesc: { zh: "用客观指标 D=|A+I-1| 与 DSM 逃离痛苦区与无用区", en: "Use D=|A+I-1|, DSM & CC herding to prevent code rot" },
    costRp: 1,
    prerequisites: ["T04"],
    unlocksTools: ["metrics_cace"],
    unlocksSentinels: ["main_sequence_guard", "cyclomatic_herding"],
    lesson: LESSONS.S06,
  },
  {
    id: "T07",
    chapter: 4,
    era: 2,
    col: 1,
    name: { zh: "ArchUnit 规则、开源合规与 A11y", en: "ArchUnit Rules, OSS Legality & A11y" },
    shortDesc: { zh: "把分层、包依赖、开源许可证与无障碍写成自动测试", en: "Executable layer/package rules plus OSS & A11y checks" },
    costRp: 1,
    prerequisites: ["T06"],
    unlocksTools: ["archunit"],
    unlocksSentinels: ["archunit_layer", "archunit_pkg", "archunit_inherit", "archunit_annot", "oss_legality", "a11y_check"],
    lesson: LESSONS.S07,
  },
  {
    id: "T08",
    chapter: 4,
    era: 2,
    col: 2,
    name: { zh: "金丝雀压测、混沌工程与保真度 (60x/天)", en: "Canary Load, Chaos & Fidelity (60x/Day)" },
    shortDesc: { zh: "靠双跑保真度函数与清单式治理实现边飞边换引擎", en: "Restructure live at 60 deploys/day with Fidelity & Chaos" },
    costRp: 1,
    prerequisites: ["T05", "T07"],
    unlocksTools: ["pipeline"],
    unlocksSentinels: ["canary_load", "chaos_monkey", "fidelity_check"],
    lesson: LESSONS.S09,
  },

  // ==================== ERA 3: QUANTA & EVOLUTIONARY DATA (Ch5-Ch6, 2020-2021) ====================
  {
    id: "T09",
    chapter: 5,
    era: 3,
    col: 0,
    name: { zh: "同生性重构与限界上下文", en: "Connascence Refactoring & Bounded Contexts" },
    shortDesc: { zh: "把跨边界的强动态同生性降级为弱名称同生", en: "Weaken strong cross-context connascence down to Name" },
    costRp: 1,
    prerequisites: ["T06"],
    unlocksTools: ["connascence_edit"],
    unlocksSentinels: [],
    lesson: LESSONS.S10,
  },
  {
    id: "T10",
    chapter: 5,
    era: 3,
    col: 1,
    name: { zh: "架构量子拆分与动态耦合", en: "Architectural Quanta & Dynamic Coupling" },
    shortDesc: { zh: "打破单体与共享库塌缩，让业务域独立部署与扩缩", en: "Split collapsed monoliths into independently deployable quanta" },
    costRp: 1,
    prerequisites: ["T09"],
    unlocksTools: ["quanta_split"],
    unlocksSentinels: [],
    lesson: LESSONS.S11,
  },
  {
    id: "T11",
    chapter: 5,
    era: 3,
    col: 2,
    name: { zh: "Sidecar、Service Mesh 与 Data Mesh", en: "Sidecars, Service Mesh & Data Mesh" },
    shortDesc: { zh: "用正交运维网格与数据产品量子实现低耦合复用", en: "Orthogonal operational & data coupling via meshes" },
    costRp: 1,
    prerequisites: ["T10"],
    unlocksTools: ["quanta_split", "data_evolution"],
    unlocksSentinels: [],
    lesson: LESSONS.S12,
  },
  {
    id: "T12",
    chapter: 6,
    era: 3,
    col: 0,
    name: { zh: "Expand/Contract 零停机迁移与拆 2PC", en: "Expand/Contract Zero-Downtime DB & Zero 2PC" },
    shortDesc: { zh: "三阶段双轨过渡演进表结构，彻底移除分布式锁", en: "3-stage dual-write schema migration without 2PC locks" },
    costRp: 1,
    prerequisites: ["T10"],
    unlocksTools: ["data_evolution"],
    unlocksSentinels: [],
    lesson: LESSONS.S13,
  },
  {
    id: "T13",
    chapter: 6,
    era: 3,
    col: 1,
    name: { zh: "剥离触发器与多模非关系存储", en: "Extracting DB Triggers & Polyglot Storage" },
    shortDesc: { zh: "把数据库原生约束转为事件适应度函数，拥抱多模存储", en: "Shift native DB constraints to events & polyglot persistence" },
    costRp: 1,
    prerequisites: ["T12"],
    unlocksTools: ["data_evolution"],
    unlocksSentinels: [],
    lesson: LESSONS.S14,
  },

  // ==================== ERA 4: GUIDELINES & ANTIPATTERNS (Ch7-Ch8, 2022-2024) ====================
  {
    id: "T14",
    chapter: 7,
    era: 4,
    col: 0,
    name: { zh: "迁移原则、波斯特尔法则与共享库取舍", en: "Migration Principles, Postel's Law & COTS" },
    shortDesc: { zh: "最后责任时刻、适度复制易变代码、消除环境雪花差异", en: "Last Responsible Moment, isolating COTS & removing variability" },
    costRp: 1,
    prerequisites: ["T11", "T13"],
    unlocksTools: ["guidelines_acl"],
    unlocksSentinels: [],
    lesson: LESSONS.S15,
  },
  {
    id: "T15",
    chapter: 7,
    era: 4,
    col: 1,
    name: { zh: "防腐层 (ACL)、可弃架构与内部版本化", en: "ACLs, Sacrificial Architecture & Versioning" },
    shortDesc: { zh: "用 ACL 隔绝重型框架，善用可弃 MVP 验证未知市场", en: "Shield domain from frameworks & use sacrificial MVPs wisely" },
    costRp: 1,
    prerequisites: ["T14"],
    unlocksTools: ["guidelines_acl"],
    unlocksSentinels: [],
    lesson: LESSONS.S16,
  },
  {
    id: "T16",
    chapter: 8,
    era: 4,
    col: 0,
    name: { zh: "技术反模式免疫 (Vendor King / 10% / RDD)", en: "Technical Antipattern Immunity" },
    shortDesc: { zh: "识别并清除商王锁定、低代码最后 10% 陷阱与漏水抽象", en: "Purge Vendor King, Last 10% Trap, Leaky Abstractions & RDD" },
    costRp: 1,
    prerequisites: ["T15"],
    unlocksTools: ["antipattern_purge"],
    unlocksSentinels: [],
    lesson: LESSONS.S17,
  },
  {
    id: "T17",
    chapter: 8,
    era: 4,
    col: 1,
    name: { zh: "“恰到好处”的治理与远离核心库报表", en: "'Just Enough' Governance & Business Pitfalls" },
    shortDesc: { zh: "淘汰人工审批板、剥离核心交易库报表与定制蔓延", en: "Replace manual boards & isolate BI from System of Record" },
    costRp: 1,
    prerequisites: ["T16"],
    unlocksTools: ["antipattern_purge"],
    unlocksSentinels: [],
    lesson: LESSONS.S18,
  },

  // ==================== ERA 5: CONWAY SYMBIOSIS & ENTERPRISE (Ch9, 2026) ====================
  {
    id: "T18",
    chapter: 9,
    era: 5,
    col: 0,
    name: { zh: "逆康威运动与两张披萨团队", en: "Inverse Conway & Two-Pizza Teams" },
    shortDesc: { zh: "用跨职能业务能力小队对齐独立量子，控制沟通链路", en: "Align small cross-functional capability teams to quanta" },
    costRp: 1,
    prerequisites: ["T17"],
    unlocksTools: ["conway_org"],
    unlocksSentinels: [],
    lesson: LESSONS.S19,
  },
  {
    id: "T19",
    chapter: 9,
    era: 5,
    col: 1,
    name: { zh: "CFO 产品制预算与实验媒介函数", en: "CFO Product Budgeting & Experimental Media" },
    shortDesc: { zh: "用假设驱动并发/UDP/安全/保真实验赢得持续产品预算", en: "Prove quantum ROI via objective fitness experiments" },
    costRp: 1,
    prerequisites: ["T18"],
    unlocksTools: ["conway_org"],
    unlocksSentinels: ["concurrency_probe"],
    lesson: LESSONS.S20,
  },
  {
    id: "T20",
    chapter: 9,
    era: 5,
    col: 2,
    name: { zh: "零日防护、AI 生成式适应度与演化边界", en: "Zero-Day Defense, AI Fitness & Why/Why Not" },
    shortDesc: { zh: "企业级 CVE 阻断、AI 生成式测试与理性判断何时不演化", en: "Enterprise CVE gates, AI testing & knowing when NOT to evolve" },
    costRp: 1,
    prerequisites: ["T19"],
    unlocksTools: ["conway_org"],
    unlocksSentinels: ["ai_generative"],
    lesson: LESSONS.S22,
  },
];

export function getTechById(id: TechId): TechNode {
  return TECH_TREE.find((t) => t.id === id) || TECH_TREE[0];
}

export function getTechsForChapter(chapter: number): TechNode[] {
  return TECH_TREE.filter((t) => t.chapter === chapter);
}

export function canResearchTech(
  techId: TechId,
  unlocked: readonly TechId[],
  rp: number,
): { ok: boolean; reason?: "already_unlocked" | "missing_prereq" | "not_enough_rp" } {
  if (unlocked.includes(techId)) return { ok: false, reason: "already_unlocked" };
  const node = getTechById(techId);
  for (const pre of node.prerequisites) {
    if (!unlocked.includes(pre)) return { ok: false, reason: "missing_prereq" };
  }
  if (rp < node.costRp) return { ok: false, reason: "not_enough_rp" };
  return { ok: true };
}

export function deriveUnlockedTools(unlocked: readonly TechId[]): UnlockedTool[] {
  const set = new Set<UnlockedTool>();
  for (const tid of unlocked) {
    const node = getTechById(tid);
    for (const tool of node.unlocksTools) set.add(tool);
  }
  return Array.from(set);
}

export function deriveUnlockedSentinels(unlocked: readonly TechId[]): SentinelKind[] {
  const set = new Set<SentinelKind>();
  for (const tid of unlocked) {
    const node = getTechById(tid);
    for (const sk of node.unlocksSentinels) set.add(sk);
  }
  return Array.from(set);
}
