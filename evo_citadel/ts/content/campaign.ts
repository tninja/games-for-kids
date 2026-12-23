// Civilization II-style Continuous PenultimateWidgets Campaign (CH1..CH9, 2016 -> 2026) + Master Sandbox.
// ONE single living architecture physically grows chapter by chapter: every service, database,
// fitness function, quantum split, Sidecar, ACL & team decision persists across eras!

import { hasSentinel } from "../engine/metrics";
import {
  advanceExpandContract,
  adjustNodeAbstractness,
  cloneTopology,
  pruneEdge,
  purgeNodeAntipattern,
  refactorNodeComplexity,
  splitNodeIntoQuantum,
  toggleNodeFeature,
  toggleSentinel,
  updateDataConfig,
  updateOrgConfig,
  updatePipelineConfig,
  updateSentinelConfig,
  weakenEdgeCoupling,
} from "../engine/simulator";
import type {
  ChapterExpansion,
  CitadelTopology,
  ScenarioDefinition,
  TechId,
  UnlockedTool,
  WonderDefinition,
} from "../types";
import { TECH_TREE } from "./techTree";

export const ALL_TOOLS: UnlockedTool[] = [
  "sentinels_basic",
  "pipeline",
  "metrics_cace",
  "archunit",
  "connascence_edit",
  "quanta_split",
  "data_evolution",
  "guidelines_acl",
  "antipattern_purge",
  "conway_org",
];

export const WONDERS: WonderDefinition[] = [
  {
    id: "w-ch1",
    chapter: 1,
    icon: "🏛",
    name: { zh: "演化守卫拱门", en: "Genesis Guardrail Arch" },
    effect: { zh: "建立第一道自动化循环依赖防线", en: "Established first automated cycle defense" },
    color: 0x3ef2a5,
  },
  {
    id: "w-ch2",
    chapter: 2,
    icon: "🗼",
    name: { zh: "持续观测哨塔", en: "Continual Observatory" },
    effect: { zh: "原子静态检查与生产持续探测协同护航", en: "Unified triggered & continual observability" },
    color: 0x67b8ff,
  },
  {
    id: "w-ch3",
    chapter: 3,
    icon: "🌉",
    name: { zh: "并行流水线高架渠", en: "Fan-Out Pipeline Aqueduct" },
    effect: { zh: "CDC 契约与多版本并存实现零停机发布", en: "Zero-downtime CDC & side-by-side rollouts" },
    color: 0x7ef9ff,
  },
  {
    id: "w-ch4",
    chapter: 4,
    icon: "⚖",
    name: { zh: "主序列平衡尖塔", en: "Main-Sequence Spire" },
    effect: { zh: "以 Ca/Ce、ArchUnit 与保真度撑起日均 60 次部署", en: "Sustained 60 deploys/day with automated governance" },
    color: 0x4be3c1,
  },
  {
    id: "w-ch5",
    chapter: 5,
    icon: "💠",
    name: { zh: "多量子群岛奇观", en: "Quantum Archipelago" },
    effect: { zh: "拆分独立架构量子并建成 Service Mesh + Data Mesh", en: "Independent quanta bridged by Service & Data Mesh" },
    color: 0xa799ff,
  },
  {
    id: "w-ch6",
    chapter: 6,
    icon: "🌊",
    name: { zh: "零停机双轨数据桥", en: "Expand/Contract Bridge" },
    effect: { zh: "零停机拆解初代共享数据库并拥抱多模存储", en: "Zero-downtime DB evolution & polyglot storage" },
    color: 0x46e0ff,
  },
  {
    id: "w-ch7",
    chapter: 7,
    icon: "🛡",
    name: { zh: "防腐层金盾城墙", en: "Golden ACL Bastion" },
    effect: { zh: "用 ACL 与可弃 MVP 架构守住领域核心纯净", en: "Shielded core domain from external churn" },
    color: 0xffd166,
  },
  {
    id: "w-ch8",
    chapter: 8,
    icon: "🔥",
    name: { zh: "架构可逆灯塔", en: "Reversibility Beacon" },
    effect: { zh: "清除商王与商业反模式，落地恰到好处的治理", en: "Purged antipatterns & achieved Just-Enough governance" },
    color: 0xffb347,
  },
  {
    id: "w-ch9",
    chapter: 9,
    icon: "👑",
    name: { zh: "永续演化终极尖塔", en: "Eternal Evolutionary Spire" },
    effect: { zh: "逆康威产品组织 + AI 适应度函数实现十年永续演化", en: "Inverse Conway + AI Fitness Civilization Victory" },
    color: 0xf7e07f,
  },
];

function createYear2016Foundation(): CitadelTopology {
  return {
    nodes: [
      {
        id: "catalog",
        label: { zh: "商品目录服务", en: "Catalog Service" },
        kind: "monolith",
        layer: "mid",
        quantumId: "q1",
        teamId: "squad-q1",
        tier: "domain",
        abstractness: 0.45,
        cyclomaticComplexity: 11,
        hasSidecar: false,
        hasAcl: false,
        hasServiceMesh: false,
        isSacrificial: false,
        antipattern: "none",
        health: 82,
        pos: { x: -0.42, z: -0.15 },
      },
      {
        id: "ratings",
        label: { zh: "星级评分服务", en: "Star Ratings" },
        kind: "service",
        layer: "mid",
        quantumId: "q1",
        teamId: "squad-q1",
        tier: "domain",
        abstractness: 0.42,
        cyclomaticComplexity: 12,
        hasSidecar: false,
        hasAcl: false,
        hasServiceMesh: false,
        isSacrificial: false,
        antipattern: "none",
        crisisTarget: true,
        health: 68,
        pos: { x: 0.42, z: -0.15 },
      },
      {
        id: "primary-db",
        label: { zh: "PenultimateWidgets 主库", en: "Primary Database" },
        kind: "database",
        layer: "root",
        quantumId: "q1",
        teamId: "squad-q1",
        tier: "data",
        abstractness: 0.85,
        cyclomaticComplexity: 6,
        hasSidecar: false,
        hasAcl: false,
        hasServiceMesh: false,
        isSacrificial: false,
        antipattern: "none",
        health: 88,
        pos: { x: 0, z: 0.5 },
      },
    ],
    edges: [
      { id: "e-cat-rat", from: "catalog", to: "ratings", kind: "import", connascence: "type" },
      { id: "e-rat-cat", from: "ratings", to: "catalog", kind: "import", connascence: "type", crisisTarget: true },
      { id: "e-cat-db", from: "catalog", to: "primary-db", kind: "sync_rpc", connascence: "name" },
    ],
    sentinels: [
      { id: "sen-cycle_guard", kind: "cycle_guard", scope: "atomic", cadence: "triggered", invocation: "automated", enabled: false },
    ],
    archUnitRules: [],
    data: {
      expandContractStage: "none",
      hasTwoPhaseCommit: false,
      hasTriggersOrStoredProcs: false,
      referentialIntegrityMode: "native_db",
      dataDuplicationMode: "event_sync",
      storageModel: "relational",
    },
    pipeline: {
      fanOutParallel: true,
      canaryPercent: 25,
      governanceMode: "just_enough_checklist",
      deploymentsPerDay: 4,
      internalVersioning: true,
      removeNeedlessVariability: true,
    },
    org: {
      teamMode: "cross_functional_capabilities",
      teamSize: 6,
      budgetMode: "product_continuous",
      experimentationCulture: true,
      strategicDecision: "evolve",
    },
  };
}

// Applies a chapter's real-world business expansion ON TOP of the player's EXISTING living topology,
// preserving all prior refactors, enabled fitness functions, quantum splits, Sidecars & ACLs!
export function applyChapterExpansion(
  liveTopology: CitadelTopology,
  expansion?: ChapterExpansion,
): CitadelTopology {
  const next = cloneTopology(liveTopology);
  if (!expansion) return next;

  // Clear old crisis flags from previous years so only new year's alerts pulse
  for (const n of next.nodes) {
    n.crisisTarget = false;
    n.inspected = true;
  }
  for (const e of next.edges) {
    e.crisisTarget = false;
    e.inspected = true;
  }

  if (expansion.addNodes) {
    for (const node of expansion.addNodes) {
      if (!next.nodes.some((n) => n.id === node.id)) {
        next.nodes.push(JSON.parse(JSON.stringify(node)));
      }
    }
  }
  if (expansion.addEdges) {
    for (const edge of expansion.addEdges) {
      if (!next.edges.some((e) => e.id === edge.id)) {
        next.edges.push(JSON.parse(JSON.stringify(edge)));
      }
    }
  }
  if (expansion.addArchUnitRules) {
    for (const rule of expansion.addArchUnitRules) {
      if (!next.archUnitRules.some((r) => r.id === rule.id)) {
        next.archUnitRules.push(JSON.parse(JSON.stringify(rule)));
      }
    }
  }
  if (expansion.mutateNodes) {
    for (const m of expansion.mutateNodes) {
      const target = next.nodes.find((n) => n.id === m.id);
      if (target) {
        Object.assign(target, m.patch);
      }
    }
  }
  if (expansion.mutateData) {
    Object.assign(next.data, expansion.mutateData);
  }
  if (expansion.mutatePipeline) {
    Object.assign(next.pipeline, expansion.mutatePipeline);
  }
  if (expansion.mutateOrg) {
    Object.assign(next.org, expansion.mutateOrg);
  }

  return next;
}

export const CAMPAIGN_CHAPTERS: ScenarioDefinition[] = [
  // ==================== CH1 · 2016: STARTUP GENESIS ====================
  {
    id: "CH1",
    chapterNumber: 1,
    year: 2016,
    era: 1,
    chapters: [1],
    title: { zh: "2016 · Ch1 演化软件架构启航", en: "2016 · Ch1 Evolving Software Architecture" },
    subtitle: { zh: "初创纪元｜受引导 · 增量 · 多维演进", en: "Startup Era · Guided, Incremental, Multi-Dimensional" },
    storyBridge: {
      zh: "【2016 创始元年】PenultimateWidgets 刚刚诞生！你的第一代架构只有商品目录、星级评分和一座主数据库——一切百年演化帝国都从这 3 个节点生长起来。",
      en: "[2016 Founding Year] PenultimateWidgets launches! Your empire begins with just Catalog, Star Ratings, and Primary DB — every future chapter will grow directly on top of this system.",
    },
    briefing: {
      zh: "快速上线冲刺让目录与评分之间长出了双向循环依赖。先在科技树研发「T01 演化护栏与循环检测」，再移除循环依赖并开启自动检测，为帝国建起第一座奇观！",
      en: "A fast feature sprint bred a cyclic dependency between Catalog and Ratings. Research T01 in the Tech Tree, remove the cycle, enable automated Cycle Detection, and build your first Wonder!",
    },
    crisisPrompt: {
      zh: "点击「科技树」研发 T01，然后移除红色循环依赖并启用循环依赖检测。",
      en: "Research T01 in the Tech Tree, remove the red cycle, and enable Cycle Detection.",
    },
    debrief: {
      zh: "2016 年圆满通关！你的第一道自动适应度函数将永久保留在系统里，陪伴帝国走向 2017 年的业务扩张。",
      en: "2016 complete! Your first automated fitness function stays active permanently as the business expands in 2017.",
    },
    unlockedTools: ["sentinels_basic"],
    requiredTechs: ["T01"],
    recommendedSentinels: ["cycle_guard"],
    rewardRp: 2,
    wonder: WONDERS[0],
    initialCitadel: createYear2016Foundation(),
    stressWaves: [
      { id: "w1-1", kind: "feature_mutation", intensity: 2, label: { zh: "2016 业务波：星级评分需求迭代", en: "2016 Wave: Star Ratings Feature Sprint" } },
      { id: "w1-2", kind: "feature_mutation", intensity: 2, label: { zh: "2016 业务波：目录分类扩展", en: "2016 Wave: Catalog Ecosystem Growth" } },
    ],
    passGoal: { maxCycles: 0, requireSentinels: ["cycle_guard"], minDimensions: { evolvability: 68 } },
    masteryGoal: { maxCycles: 0, requireSentinels: ["cycle_guard"], minDimensions: { evolvability: 76 } },
    seed: 2016,
  },

  // ==================== CH2 · 2017: FITNESS FUNCTIONS ====================
  {
    id: "CH2",
    chapterNumber: 2,
    year: 2017,
    era: 1,
    chapters: [2],
    title: { zh: "2017 · Ch2 适应度函数体系与多维权衡", en: "2017 · Ch2 Fitness Functions & System Trade-Offs" },
    subtitle: { zh: "增长纪元｜原子/整体 · 触发/持续 · 案例：Triggered or Continuous?", en: "Growth Era · Categories, Cadence & Multi-Dimensional Trade-Offs" },
    storyBridge: {
      zh: "【衔接 2016 → 2017】你在 2016 年守住了目录与评分！今年公司订单量翻倍，直接在你的老系统旁长出了「订单服务」与「计费服务」——但新团队偷偷引入了三节点环和跨服务私连！",
      en: "[Continuity 2016 -> 2017] Your healthy Catalog & Ratings survived! Doubling revenue added Orders and Billing right onto your live system — bringing a new cycle and unorchestrated cross-talk!",
    },
    briefing: {
      zh: "研发 T02 与 T03 掌握适应度函数分类与触发/持续节奏。剪断新增的循环依赖与绕过编排器的直连，并配齐可用性、关联 ID 与安全持续探针！",
      en: "Research T02 & T03 to master fitness function categories. Break the new cycle between Orders and Billing, and balance Availability, Correlation-ID & Security continual probes!",
    },
    crisisPrompt: {
      zh: "研发 T02/T03，消除订单与计费之间的循环连线，启用持续式适应度函数。",
      en: "Research T02/T03, remove the Orders-Billing cycle, and enable continual fitness functions.",
    },
    debrief: {
      zh: "2017 年稳步增长！你的 5 节点系统已同时拥有编译期静态门禁和生产期持续探针，为明年高频发布打好基础。",
      en: "2017 mastered! Your 5-node system now pairs build-time static checks with live continual probes.",
    },
    unlockedTools: ["sentinels_basic"],
    requiredTechs: ["T02", "T03"],
    recommendedSentinels: ["cycle_guard", "availability_probe", "correlation_tracer", "security_zeroday"],
    rewardRp: 2,
    wonder: WONDERS[1],
    expansion: {
      addNodes: [
        {
          id: "orders",
          label: { zh: "订单服务", en: "Orders Service" },
          kind: "service",
          layer: "mid",
          quantumId: "q2",
          teamId: "squad-q2",
          tier: "domain",
          abstractness: 0.48,
          cyclomaticComplexity: 13,
          hasSidecar: false,
          hasAcl: false,
          hasServiceMesh: false,
          isSacrificial: false,
          antipattern: "none",
          crisisTarget: true,
          health: 70,
          pos: { x: -0.78, z: -0.45 },
        },
        {
          id: "billing",
          label: { zh: "计费服务", en: "Billing Service" },
          kind: "service",
          layer: "mid",
          quantumId: "q3",
          teamId: "squad-q3",
          tier: "domain",
          abstractness: 0.5,
          cyclomaticComplexity: 12,
          hasSidecar: false,
          hasAcl: false,
          hasServiceMesh: false,
          isSacrificial: false,
          antipattern: "none",
          health: 72,
          pos: { x: 0, z: -0.56 },
        },
      ],
      addEdges: [
        { id: "e-ord-cat", from: "orders", to: "catalog", kind: "async_event", connascence: "name" },
        { id: "e-ord-bill", from: "orders", to: "billing", kind: "sync_rpc", connascence: "timing" },
        { id: "e-bill-ord", from: "billing", to: "orders", kind: "sync_rpc", connascence: "timing", crisisTarget: true },
      ],
    },
    initialCitadel: createYear2016Foundation(),
    stressWaves: [
      { id: "w2-1", kind: "feature_mutation", intensity: 2, label: { zh: "2017 业务波：订单与计费私连退化", en: "2017 Wave: Unorchestrated Cross-Talk" } },
      { id: "w2-2", kind: "traffic_10x", intensity: 2, label: { zh: "2017 业务波：促销可用性压测", en: "2017 Wave: Promo Availability Burst" } },
      { id: "w2-3", kind: "zero_day_cve", intensity: 2, label: { zh: "2017 业务波：运行期安全持续探测", en: "2017 Wave: Continual Security Probe" } },
    ],
    passGoal: {
      maxCycles: 0,
      requireSentinels: ["cycle_guard", "availability_probe", "correlation_tracer", "security_zeroday"],
      minDimensions: { evolvability: 72, security: 72 },
    },
    masteryGoal: {
      maxCycles: 0,
      requireSentinels: ["cycle_guard", "availability_probe", "correlation_tracer", "security_zeroday"],
      minDimensions: { evolvability: 80, resiliency: 76, security: 78 },
    },
    seed: 2017,
  },

  // ==================== CH3 · 2018: ENGINEERING INCREMENTAL CHANGE ====================
  {
    id: "CH3",
    chapterNumber: 3,
    year: 2018,
    era: 2,
    chapters: [3],
    title: { zh: "2018 · Ch3 工程化增量变更与部署流水线", en: "2018 · Ch3 Deployment Pipelines & CDC" },
    subtitle: { zh: "流水线纪元｜半星评分并存 · 账单服务 · API 一致性 CDC", en: "CI/CD Era · Half-Star Rollout, Invoicing & API Consistency" },
    storyBridge: {
      zh: "【衔接 2017 → 2018】系统已壮大到 5 个核心服务！今年新增「客户门户 (Web Portal)」与「账单服务 (Invoicing)」接入你 2016 年的评分服务和 2017 年的计费服务——却因为人工审批委员会和僵化 API 契约导致发版彻底卡死！",
      en: "[Continuity 2017 -> 2018] Web Portal and Invoicing now plug directly into your 2016 Ratings and 2017 Billing services — but strict contracts and a new Manual Review Board froze releases!",
    },
    briefing: {
      zh: "研发 T04 与 T05 解锁部署流水线与消费者驱动契约（CDC）。把僵化 API 契约升级为 CDC、开启流水线并行扇出与内部版本共存，用自动化清单替代人工审批板！",
      en: "Research T04 & T05 to unlock Deployment Pipelines & CDC. Convert strict links to CDC, turn on parallel fan-out + internal versioning, and replace the Manual Board with Checklist Governance!",
    },
    crisisPrompt: {
      zh: "研发 T04/T05，将僵化契约改为 CDC、取消人工审批委员会并开启并行扇出流水线。",
      en: "Research T04/T05, convert strict contracts to CDC, enable Fan-Out & Checklist Governance.",
    },
    debrief: {
      zh: "2018 年交付飞跃！并行流水线高架渠落成，你的 7 节点帝国终于可以每天安全、无感地灰度发布新版本。",
      en: "2018 breakthrough! The Fan-Out Pipeline Aqueduct now ships your 7-node system smoothly without breaking callers.",
    },
    unlockedTools: ["sentinels_basic", "pipeline"],
    requiredTechs: ["T04", "T05"],
    recommendedSentinels: ["cdc_contract", "availability_probe"],
    rewardRp: 3,
    wonder: WONDERS[2],
    expansion: {
      addNodes: [
        {
          id: "invoicing",
          label: { zh: "账单发票服务", en: "Invoicing Service" },
          kind: "service",
          layer: "mid",
          quantumId: "q4",
          teamId: "squad-q4",
          tier: "domain",
          abstractness: 0.5,
          cyclomaticComplexity: 13,
          hasSidecar: false,
          hasAcl: false,
          hasServiceMesh: false,
          isSacrificial: false,
          antipattern: "none",
          crisisTarget: true,
          health: 66,
          pos: { x: 0.78, z: -0.45 },
        },
        {
          id: "web-portal",
          label: { zh: "客户 Web 门户", en: "Customer Web Portal" },
          kind: "ui",
          layer: "mid",
          quantumId: "q1",
          teamId: "squad-q1",
          tier: "ui",
          abstractness: 0.14,
          cyclomaticComplexity: 9,
          hasSidecar: false,
          hasAcl: false,
          hasServiceMesh: false,
          isSacrificial: false,
          antipattern: "none",
          health: 78,
          pos: { x: -0.05, z: -0.88 },
        },
      ],
      addEdges: [
        { id: "e-web-rat", from: "web-portal", to: "ratings", kind: "contract_strict", connascence: "position", crisisTarget: true },
        { id: "e-inv-bill", from: "invoicing", to: "billing", kind: "contract_strict", connascence: "algorithm" },
      ],
      mutatePipeline: {
        fanOutParallel: false,
        governanceMode: "manual_board",
        internalVersioning: false,
        deploymentsPerDay: 2,
      },
    },
    initialCitadel: createYear2016Foundation(),
    stressWaves: [
      { id: "w3-1", kind: "rating_v2_rollout", intensity: 3, label: { zh: "2018 业务波：半星评分 v2 并行灰度", en: "2018 Wave: Half-Star v2 Parallel Rollout" } },
      { id: "w3-2", kind: "rating_v2_rollout", intensity: 3, label: { zh: "2018 业务波：账单 API 一致性校验", en: "2018 Wave: Invoicing API Consistency Check" } },
    ],
    passGoal: {
      maxCycles: 0,
      requireSentinels: ["cdc_contract"],
      requireGovernanceMode: "just_enough_checklist",
      minDimensions: { cycleTime: 74, evolvability: 74 },
    },
    masteryGoal: {
      maxCycles: 0,
      requireSentinels: ["cdc_contract", "availability_probe"],
      requireGovernanceMode: "just_enough_checklist",
      minDimensions: { cycleTime: 82, evolvability: 80 },
    },
    seed: 2018,
  },

  // ==================== CH4 · 2019: AUTOMATING ARCHITECTURAL GOVERNANCE ====================
  {
    id: "CH4",
    chapterNumber: 4,
    year: 2019,
    era: 2,
    chapters: [4],
    title: { zh: "2019 · Ch4 自动化架构治理（日均 60 次部署）", en: "2019 · Ch4 Automated Governance at 60x/Day" },
    subtitle: { zh: "治理纪元｜Ca/Ce 主序列 · ArchUnit · 金丝雀/混沌 · 保真度重构", en: "Governance Era · Ca/Ce, ArchUnit, Canary, Chaos & 60x/Day" },
    storyBridge: {
      zh: "【衔接 2018 → 2019】经过三年迭代，你 2016 年建的「商品目录核心 (Catalog)」已堆成高复杂度 concrete 代码掉进“痛苦区”！同时新接入的基础设施插件和门户抄近路直接连了主库，而业务已暴涨到每天部署 60 次！",
      en: "[Continuity 2018 -> 2019] Three years of features pushed your 2016 Catalog core into the Zone of Pain (CC=32)! Meanwhile UI bypassed Domain to touch Primary DB just as deploys hit 60x/day!",
    },
    briefing: {
      zh: "研发 T06/T07/T08 解锁 Ca/Ce 仪表、ArchUnit 规则与保真度函数。把 Catalog 拉回主序列、精简无用抽象 Ghost API、剪断 UI→主库与 Infra→订单 的越层依赖，开启 OSS/A11y/金丝雀/混沌/保真度全套治理！",
      en: "Research T06/T07/T08. Pull Catalog out of the Zone of Pain, trim Ghost API, remove ArchUnit layer violations, and enable OSS, A11y, Canary, Chaos & Fidelity checks for 60x/day deploys!",
    },
    crisisPrompt: {
      zh: "研发 T06–T08，调平 Catalog/Ghost API 主序列距离、移除越层连线并开启治理适应度函数。",
      en: "Research T06–T08, balance Main Sequence distance, remove illegal layer edges & arm governance checks.",
    },
    debrief: {
      zh: "2019 年治理大成！主序列平衡尖塔落成，你的 9 节点架构一边每天部署 60 次，一边把历史复杂度稳稳收拢。",
      en: "2019 governance achieved! Your 9-node system now ships 60 times/day protected by automated metrics & ArchUnit.",
    },
    unlockedTools: ["sentinels_basic", "pipeline", "metrics_cace", "archunit"],
    requiredTechs: ["T06", "T07", "T08"],
    recommendedSentinels: [
      "main_sequence_guard",
      "cyclomatic_herding",
      "archunit_layer",
      "oss_legality",
      "a11y_check",
      "canary_load",
      "chaos_monkey",
      "fidelity_check",
    ],
    rewardRp: 3,
    wonder: WONDERS[3],
    expansion: {
      addNodes: [
        {
          id: "ghost-api",
          label: { zh: "过度抽象空壳库", en: "Unused Abstract API" },
          kind: "service",
          layer: "mid",
          quantumId: "q1",
          teamId: "squad-q1",
          tier: "infra",
          abstractness: 0.92,
          cyclomaticComplexity: 6,
          hasSidecar: false,
          hasAcl: false,
          hasServiceMesh: false,
          isSacrificial: false,
          antipattern: "none",
          crisisTarget: true,
          health: 68,
          pos: { x: 0.88, z: 0.12 },
        },
        {
          id: "infra-plugin",
          label: { zh: "开源基础插件", en: "OSS Infra Plugin" },
          kind: "service",
          layer: "mid",
          quantumId: "q1",
          teamId: "squad-q1",
          tier: "infra",
          abstractness: 0.45,
          cyclomaticComplexity: 12,
          hasSidecar: false,
          hasAcl: false,
          hasServiceMesh: false,
          isSacrificial: false,
          antipattern: "none",
          health: 68,
          pos: { x: -0.88, z: 0.12 },
        },
      ],
      addEdges: [
        { id: "e-ghost-db", from: "ghost-api", to: "primary-db", kind: "import", connascence: "name" },
        { id: "e-web-db-illegal", from: "web-portal", to: "primary-db", kind: "import", connascence: "position", crisisTarget: true },
        { id: "e-infra-ord-illegal", from: "infra-plugin", to: "orders", kind: "import", connascence: "type", crisisTarget: true },
      ],
      addArchUnitRules: [
        { id: "au-layer-ui-data", checkType: "layer", sourceTier: "ui", targetTier: "data", policy: "forbid", enabled: true },
        { id: "au-pkg-infra-domain", checkType: "package", sourceTier: "infra", targetTier: "domain", policy: "forbid", enabled: true },
      ],
      mutateNodes: [
        { id: "catalog", patch: { abstractness: 0.08, cyclomaticComplexity: 32, crisisTarget: true, health: 58 } },
      ],
      mutatePipeline: {
        deploymentsPerDay: 60,
        canaryPercent: 10,
      },
    },
    initialCitadel: createYear2016Foundation(),
    stressWaves: [
      { id: "w4-1", kind: "feature_mutation", intensity: 3, label: { zh: "2019 业务波：跨层捷径与复杂度退化", en: "2019 Wave: Layer-Skip & Complexity Drift" } },
      { id: "w4-2", kind: "deploy_flood_60x", intensity: 4, label: { zh: "2019 业务波：日均 60 次高频部署重构", en: "2019 Wave: 60 Deploys/Day Live Restructuring" } },
      { id: "w4-3", kind: "traffic_10x", intensity: 3, label: { zh: "2019 业务波：10× 流量与混沌故障演练", en: "2019 Wave: 10x Traffic & Chaos Resilience" } },
    ],
    passGoal: {
      maxCycles: 0,
      maxAvgDistance: 0.42,
      maxArchUnitViolations: 0,
      requireSentinels: ["main_sequence_guard", "cyclomatic_herding", "archunit_layer", "oss_legality", "canary_load", "fidelity_check"],
    },
    masteryGoal: {
      maxCycles: 0,
      maxAvgDistance: 0.36,
      maxArchUnitViolations: 0,
      requireSentinels: [
        "main_sequence_guard",
        "cyclomatic_herding",
        "archunit_layer",
        "oss_legality",
        "a11y_check",
        "canary_load",
        "chaos_monkey",
        "fidelity_check",
      ],
      minDimensions: { evolvability: 76, cycleTime: 78, resiliency: 80, security: 78 },
    },
    seed: 2019,
  },

  // ==================== CH5 · 2020: EVOLUTIONARY ARCHITECTURE TOPOLOGIES ====================
  {
    id: "CH5",
    chapterNumber: 5,
    year: 2020,
    era: 3,
    chapters: [5],
    title: { zh: "2020 · Ch5 演化架构拓扑：量子、同生性与网格", en: "2020 · Ch5 Quanta, Connascence & Meshes" },
    subtitle: { zh: "拓扑纪元｜同生性降级 · 独立架构量子 · Sidecar / Service Mesh / Data Mesh", en: "Topology Era · Connascence, Quanta, Service Mesh & Data Mesh" },
    storyBridge: {
      zh: "【衔接 2019 → 2020】你的系统已有 10 个节点，但今年新建的「数据分析中心 (Analytics)」和多个业务服务一起直连你 2016 年的「主库」——整套分布式系统因为共享库和单体静态耦合塌缩成了极少数大量子！",
      en: "[Continuity 2019 -> 2020] Analytics Hub and several services all tapped directly into your 2016 Primary DB — collapsing independent deployability and breeding strong cross-context Connascence!",
    },
    briefing: {
      zh: "研发 T09/T10/T11 解锁同生性重构、架构量子拆分与网格复用。把共享库连线解耦、拆分出 ≥ 4 个独立架构量子、为微服务装上 Sidecar/Service Mesh，并将数据共享升级为 Data Mesh 数据产品量子！",
      en: "Research T09/T10/T11. Decouple shared_db links, split >= 4 independent Architectural Quanta, enable Sidecar/Service Mesh, and elevate Analytics into a Data Mesh product quantum!",
    },
    crisisPrompt: {
      zh: "研发 T09–T11，拆分独立架构量子、降低跨服务同生性并启用 Data Mesh。",
      en: "Research T09–T11, split Architectural Quanta, weaken connascence & enable Data Mesh.",
    },
    debrief: {
      zh: "2020 年结构质变！多量子群岛奇观建成，业务域与数据产品终于拥有各自独立的部署与演化边界。",
      en: "2020 structural metamorphosis! Your Quantum Archipelago now scales domains and data products independently.",
    },
    unlockedTools: ["sentinels_basic", "pipeline", "metrics_cace", "archunit", "connascence_edit", "quanta_split", "data_evolution"],
    requiredTechs: ["T09", "T10", "T11"],
    recommendedSentinels: ["cdc_contract", "availability_probe", "security_zeroday"],
    rewardRp: 2,
    wonder: WONDERS[4],
    expansion: {
      addNodes: [
        {
          id: "analytics-hub",
          label: { zh: "数据分析产品库", en: "Analytics Data Hub" },
          kind: "database",
          layer: "root",
          quantumId: "q5",
          teamId: "squad-q5",
          tier: "data",
          abstractness: 0.75,
          cyclomaticComplexity: 8,
          hasSidecar: false,
          hasAcl: false,
          hasServiceMesh: false,
          isSacrificial: false,
          antipattern: "none",
          crisisTarget: true,
          health: 64,
          pos: { x: -0.52, z: 0.62 },
        },
      ],
      addEdges: [
        { id: "e-ord-db-shared", from: "orders", to: "primary-db", kind: "shared_db", connascence: "value", crisisTarget: true },
        { id: "e-ana-db-shared", from: "analytics-hub", to: "primary-db", kind: "shared_db", connascence: "identity", crisisTarget: true },
        { id: "e-cat-ana-sync", from: "catalog", to: "analytics-hub", kind: "sync_rpc", connascence: "timing" },
      ],
      mutateData: {
        dataDuplicationMode: "shared_db",
      },
    },
    initialCitadel: createYear2016Foundation(),
    stressWaves: [
      { id: "w5-1", kind: "rating_v2_rollout", intensity: 3, label: { zh: "2020 业务波：多量子独立并行发布", en: "2020 Wave: Independent Multi-Quantum Release" } },
      { id: "w5-2", kind: "traffic_10x", intensity: 4, label: { zh: "2020 业务波：高并发网格弹性扩容", en: "2020 Wave: High-Concurrency Mesh Elasticity" } },
    ],
    passGoal: {
      maxCycles: 0,
      minQuanta: 4,
      requireNoSharedDb: true,
      minDimensions: { evolvability: 80, resiliency: 78 },
    },
    masteryGoal: {
      maxCycles: 0,
      minQuanta: 5,
      requireNoSharedDb: true,
      minDimensions: { evolvability: 86, resiliency: 84, performance: 74 },
    },
    seed: 2020,
  },

  // ==================== CH6 · 2021: EVOLUTIONARY DATA ====================
  {
    id: "CH6",
    chapterNumber: 6,
    year: 2021,
    era: 3,
    chapters: [6],
    title: { zh: "2021 · Ch6 演化式数据：零停机拆解初代主库", en: "2021 · Ch6 Evolutionary Data & Expand/Contract" },
    subtitle: { zh: "数据纪元｜Expand/Contract · 路由演进 · 移除 2PC & 触发器 · 多模存储", en: "Data Era · Expand/Contract, Zero 2PC, Triggers -> FF & NoSQL" },
    storyBridge: {
      zh: "【衔接 2020 → 2021】新上线的「智能路由服务 (Routing)」必须改造你从 2016 年一路沿用至今的「主数据库」Schema，却发现里面藏着历史遗留的 2PC 分布式事务锁、SQL 触发器和存储过程！",
      en: "[Continuity 2020 -> 2021] New Smart Routing must evolve the very Primary DB you founded in 2016 — exposing legacy 2PC locks and hidden SQL triggers blocking polyglot persistence!",
    },
    briefing: {
      zh: "研发 T12 与 T13 掌握演化式数据库设计。在【数据 & 组织】中依次推进 EXPAND → MIGRATE → CONTRACT 实现零停机迁移，移除 2PC 与触发器，将参照完整性转为事件适应度函数并启用多模非关系存储！",
      en: "Research T12 & T13. Step EXPAND -> MIGRATE -> CONTRACT in Data & Org, eliminate 2PC & SQL triggers, move referential integrity to event fitness functions, and enable polyglot storage!",
    },
    crisisPrompt: {
      zh: "研发 T12/T13，在【数据 & 组织】完成 Expand → Migrate → Contract、拆除 2PC 与触发器。",
      en: "Research T12/T13, complete Expand -> Migrate -> Contract, and eliminate 2PC & triggers.",
    },
    debrief: {
      zh: "2021 年数据觉醒！服役 5 年的初代主库零停机完成蜕变，多模存储与事件同步让数据层不再拖慢业务演进。",
      en: "2021 milestone! Your 5-year-old Primary DB evolved with zero downtime into decoupled polyglot data.",
    },
    unlockedTools: ["sentinels_basic", "pipeline", "metrics_cace", "archunit", "connascence_edit", "quanta_split", "data_evolution"],
    requiredTechs: ["T12", "T13"],
    recommendedSentinels: ["fidelity_check", "availability_probe"],
    rewardRp: 2,
    wonder: WONDERS[5],
    expansion: {
      addNodes: [
        {
          id: "routing-svc",
          label: { zh: "智能路由服务", en: "Smart Routing Service" },
          kind: "service",
          layer: "mid",
          quantumId: "q6",
          teamId: "squad-q6",
          tier: "domain",
          abstractness: 0.55,
          cyclomaticComplexity: 11,
          hasSidecar: true,
          hasAcl: false,
          hasServiceMesh: true,
          isSacrificial: false,
          antipattern: "none",
          crisisTarget: true,
          health: 70,
          pos: { x: 0.58, z: 0.56 },
        },
      ],
      addEdges: [
        { id: "e-route-db", from: "routing-svc", to: "primary-db", kind: "shared_db", connascence: "value", crisisTarget: true },
      ],
      mutateNodes: [
        { id: "primary-db", patch: { crisisTarget: true, health: 60 } },
      ],
      mutateData: {
        expandContractStage: "none",
        hasTwoPhaseCommit: true,
        hasTriggersOrStoredProcs: true,
        referentialIntegrityMode: "native_db",
        storageModel: "relational",
      },
    },
    initialCitadel: createYear2016Foundation(),
    stressWaves: [
      { id: "w6-1", kind: "schema_change", intensity: 4, label: { zh: "2021 业务波：路由表零停机 Schema 演进", en: "2021 Wave: Live Routing Schema Evolution" } },
      { id: "w6-2", kind: "traffic_10x", intensity: 4, label: { zh: "2021 业务波：无 2PC 锁非关系读峰值", en: "2021 Wave: Lock-Free Polyglot Read Surge" } },
    ],
    passGoal: {
      requireExpandContract: "contract",
      requireZero2PC: true,
      requireNoTriggers: true,
      requireNoSharedDb: true,
      requireSentinels: ["fidelity_check"],
    },
    masteryGoal: {
      requireExpandContract: "contract",
      requireZero2PC: true,
      requireNoTriggers: true,
      requireNoSharedDb: true,
      requireSentinels: ["fidelity_check"],
      minDimensions: { evolvability: 86, performance: 80 },
    },
    seed: 2021,
  },

  // ==================== CH7 · 2022: BUILDING EVOLVABLE ARCHITECTURES ====================
  {
    id: "CH7",
    chapterNumber: 7,
    year: 2022,
    era: 4,
    chapters: [7],
    title: { zh: "2022 · Ch7 构建可演化架构：ACL 与可弃架构", en: "2022 · Ch7 Guidelines: ACL & Sacrificial MVP" },
    subtitle: { zh: "准则纪元｜COTS 隔离 · 防腐层 · Twitter Fail Whale 可弃 MVP · 评分演进", en: "Guidelines Era · COTS, ACL, Sacrificial MVP & Ratings v3" },
    storyBridge: {
      zh: "【衔接 2021 → 2022】PenultimateWidgets 收购了一套改不了源码的「商用 COTS ERP」，又新开了高风险的「新市场探索 MVP」——如何既拥抱外部能力，又不让它污染你苦心经营 6 年的核心架构？",
      en: "[Continuity 2021 -> 2022] An acquisition brought a rigid COTS ERP onto your map alongside a risky Market Probe MVP — protect the 6-year core architecture you built!",
    },
    briefing: {
      zh: "研发 T14 与 T15 掌握演进准则。为外部 COTS 加上防腐层（ACL）、把新市场试验标记为可弃架构（Sacrificial）、把强依赖改为宽松 CDC，并保持环境标准化与内部版本化！",
      en: "Research T14 & T15. Wrap COTS behind an Anticorruption Layer (ACL), mark the MVP as Sacrificial, loosen strict edges to CDC, and keep Variability Removal + Internal Versioning on!",
    },
    crisisPrompt: {
      zh: "研发 T14/T15，为 COTS ERP 添加防腐层（ACL）、标记 MVP 为可弃架构并弱化紧耦合连线。",
      en: "Research T14/T15, wrap COTS ERP with an ACL, mark MVP Sacrificial & loosen strict links.",
    },
    debrief: {
      zh: "2022 年防线固若金汤！防腐层金盾城墙落成，再猛烈的外部框架大版本升级也伤不到你的核心领域。",
      en: "2022 secured! The Golden ACL Bastion isolates external vendor churn from your core domains.",
    },
    unlockedTools: ["sentinels_basic", "pipeline", "metrics_cace", "archunit", "connascence_edit", "quanta_split", "data_evolution", "guidelines_acl"],
    requiredTechs: ["T14", "T15"],
    recommendedSentinels: ["oss_legality", "cdc_contract", "fidelity_check"],
    rewardRp: 2,
    wonder: WONDERS[6],
    expansion: {
      addNodes: [
        {
          id: "cots-erp",
          label: { zh: "收购的商用 COTS ERP", en: "Acquired COTS ERP" },
          kind: "cots",
          layer: "mid",
          quantumId: "q7",
          teamId: "squad-q7",
          tier: "infra",
          abstractness: 0.5,
          cyclomaticComplexity: 15,
          hasSidecar: false,
          hasAcl: false,
          hasServiceMesh: false,
          isSacrificial: false,
          antipattern: "none",
          crisisTarget: true,
          health: 64,
          pos: { x: 0.9, z: -0.78 },
        },
        {
          id: "mvp-probe",
          label: { zh: "新市场探索 MVP", en: "Market Probe MVP" },
          kind: "sacrificial",
          layer: "mid",
          quantumId: "q8",
          teamId: "squad-q8",
          tier: "domain",
          abstractness: 0.5,
          cyclomaticComplexity: 9,
          hasSidecar: false,
          hasAcl: false,
          hasServiceMesh: false,
          isSacrificial: false,
          antipattern: "none",
          crisisTarget: true,
          health: 76,
          pos: { x: -0.84, z: -0.82 },
        },
      ],
      addEdges: [
        { id: "e-inv-cots", from: "invoicing", to: "cots-erp", kind: "contract_strict", connascence: "algorithm", crisisTarget: true },
        { id: "e-mvp-rat", from: "mvp-probe", to: "ratings", kind: "contract_cdc", connascence: "name" },
      ],
      mutatePipeline: {
        removeNeedlessVariability: false,
        internalVersioning: false,
      },
    },
    initialCitadel: createYear2016Foundation(),
    stressWaves: [
      { id: "w7-1", kind: "library_break", intensity: 4, label: { zh: "2022 业务波：COTS 与外部框架破坏性升级", en: "2022 Wave: Breaking COTS & Framework Upgrade" } },
      { id: "w7-2", kind: "rating_v2_rollout", intensity: 4, label: { zh: "2022 业务波：评分服务内部双态演进", en: "2022 Wave: StarRatings Internal Transition" } },
    ],
    passGoal: {
      maxCycles: 0,
      requireSentinels: ["oss_legality", "cdc_contract"],
      minDimensions: { evolvability: 84, security: 78 },
    },
    masteryGoal: {
      maxCycles: 0,
      requireSentinels: ["oss_legality", "cdc_contract", "fidelity_check"],
      minDimensions: { evolvability: 88, security: 82, cognitiveBudget: 76 },
    },
    seed: 2022,
  },

  // ==================== CH8 · 2024: PITFALLS AND ANTIPATTERNS ====================
  {
    id: "CH8",
    chapterNumber: 8,
    year: 2024,
    era: 4,
    chapters: [8],
    title: { zh: "2024 · Ch8 架构陷阱与反模式大清扫", en: "2024 · Ch8 Pitfalls & Antipatterns Reckoning" },
    subtitle: { zh: "排雷纪元｜Vendor King · 最后 10% · 核心库报表 · 恰到好处的治理", en: "Immunity Era · Vendor King, Last 10%, Reporting on SoR & Governance" },
    storyBridge: {
      zh: "【衔接 2022 → 2024】公司上市后诱惑接踵而来：高管买进一家独大的「Vendor King 低代码套件」，分析团队又悄悄把报表连回主库，基础插件滋生了漏水抽象与 RDD 杂技，架构委员会也重新启用了慢吞吞的人工审批！",
      en: "[Continuity 2022 -> 2024] Post-IPO hype struck your 8-year system: a Vendor King suite landed on your map, BI reports re-tapped your DB, leaky RDD crept into plugins, and a Manual Board returned!",
    },
    briefing: {
      zh: "研发 T16 与 T17 获得反模式免疫能力。逐一消除 Vendor King、核心库报表与漏水抽象三个反模式，废除人工审批委员会恢复“恰到好处的自动化清单”治理！",
      en: "Research T16 & T17 to unlock Antipattern Removal. Purge Vendor King, Reporting on SoR & Leaky Abstraction, and restore 'Just Enough' Checklist Governance!",
    },
    crisisPrompt: {
      zh: "研发 T16/T17，点击带红色警报的 3 个反模式组件消除它们，并恢复自动化清单治理。",
      en: "Research T16/T17, remove all 3 antipattern components & restore Checklist Governance.",
    },
    debrief: {
      zh: "2024 年力挽狂澜！架构可逆灯塔点亮，你的系统没有在规模扩张中滑向官僚主义和商王锁定。",
      en: "2024 saved! The Reversibility Beacon proves your empire resists lock-in and bureaucracy.",
    },
    unlockedTools: ["sentinels_basic", "pipeline", "metrics_cace", "archunit", "connascence_edit", "quanta_split", "data_evolution", "guidelines_acl", "antipattern_purge"],
    requiredTechs: ["T16", "T17"],
    recommendedSentinels: ["oss_legality", "canary_load", "cyclomatic_herding"],
    rewardRp: 3,
    wonder: WONDERS[7],
    expansion: {
      addNodes: [
        {
          id: "vendor-suite",
          label: { zh: "Vendor King 低代码套件", en: "Vendor King / Low-Code Hub" },
          kind: "cots",
          layer: "mid",
          quantumId: "q9",
          teamId: "squad-q9",
          tier: "infra",
          abstractness: 0.5,
          cyclomaticComplexity: 18,
          hasSidecar: false,
          hasAcl: false,
          hasServiceMesh: false,
          isSacrificial: false,
          antipattern: "vendor_king",
          crisisTarget: true,
          health: 48,
          pos: { x: 0.48, z: -0.9 },
        },
      ],
      addEdges: [
        { id: "e-vend-ord", from: "vendor-suite", to: "orders", kind: "contract_strict", connascence: "algorithm" },
      ],
      mutateNodes: [
        { id: "analytics-hub", patch: { antipattern: "reporting_on_sor", crisisTarget: true, health: 54 } },
        { id: "infra-plugin", patch: { antipattern: "leaky_abstraction", crisisTarget: true, health: 56 } },
      ],
      mutatePipeline: {
        governanceMode: "manual_board",
        fanOutParallel: false,
      },
    },
    initialCitadel: createYear2016Foundation(),
    stressWaves: [
      { id: "w8-1", kind: "vendor_lockin", intensity: 4, label: { zh: "2024 业务波：Vendor King 涨价与最后 10% 撞墙", en: "2024 Wave: Vendor King Lock-In & Last 10% Wall" } },
      { id: "w8-2", kind: "traffic_10x", intensity: 4, label: { zh: "2024 业务波：月末报表撞车交易峰值", en: "2024 Wave: Month-End BI Collides With Live Tx" } },
      { id: "w8-3", kind: "deploy_flood_60x", intensity: 4, label: { zh: "2024 业务波：市场突变下的极速发版考验", en: "2024 Wave: Rapid Release Speed Trial" } },
    ],
    passGoal: {
      maxAntipatterns: 0,
      requireGovernanceMode: "just_enough_checklist",
      minDimensions: { cycleTime: 78, evolvability: 82 },
    },
    masteryGoal: {
      maxAntipatterns: 0,
      requireGovernanceMode: "just_enough_checklist",
      minDimensions: { cycleTime: 84, evolvability: 88, performance: 78 },
    },
    seed: 2024,
  },

  // ==================== CH9 · 2026: PUTTING EVOLUTIONARY ARCHITECTURE INTO PRACTICE ====================
  {
    id: "CH9",
    chapterNumber: 9,
    year: 2026,
    era: 5,
    chapters: [9],
    title: { zh: "2026 · Ch9 逆康威组织共生与企业终极试炼", en: "2026 · Ch9 Inverse Conway, AI Fitness & Finale" },
    subtitle: { zh: "终极纪元｜逆康威 · CFO 产品预算 · 零日漏洞 · AI 适应度函数 · Why/Why Not", en: "Enterprise Finale · Inverse Conway, CFO, Zero-Day CVE & AI Testing" },
    storyBridge: {
      zh: "【终极衔接 2016 → 2026】十年弹指一挥！你从 3 个节点起步的系统已成长为 14 节点的跨国企业生态——此刻人员暴增导致职能孤岛重现（18 人大团队）、CFO 改回年度项目制、全球突发零日漏洞，遗留空壳库也退化成了大泥球！",
      en: "[10-Year Arc 2016 -> 2026] Your 3-node startup is now a 14-node global enterprise! Rapid hiring fractured teams into 18-person Functional Silos, the CFO reverted to Project funding, a Zero-Day CVE hits, and Ghost API rotted into a Big Ball of Mud!",
    },
    briefing: {
      zh: "研发终极科技 T18/T19/T20。清除大泥球反模式、实施逆康威运动（跨职能团队 + ≤ 9 人两张披萨 + 持续产品制预算 + 实验文化）、点亮并发实验与 AI 生成式适应度函数，迎战六维终极风暴赢取文明胜利！",
      en: "Research final techs T18/T19/T20. Purge the Big Ball of Mud, apply Inverse Conway (cross-functional teams <= 9, Continuous Product budget & Experimentation), arm Concurrency + AI Generative checks, and win Civilization Victory!",
    },
    crisisPrompt: {
      zh: "研发 T18–T20，清除大泥球、完成逆康威团队与 CFO 预算转型，开启 AI 适应度函数迎接终考！",
      en: "Research T18–T20, purge Big Ball of Mud, align Inverse Conway + CFO budget & arm AI Fitness!",
    },
    debrief: {
      zh: "👑 十年演化文明胜利！从 2016 年的 3 个初创节点到 2026 年的永续企业都会，你亲手走完了《Building Evolutionary Architectures》全书 9 章的完整进化史诗！",
      en: "👑 10-Year Evolutionary Civilization Victory! From 3 startup nodes in 2016 to a thriving 14-node enterprise in 2026, you mastered every chapter of Building Evolutionary Architectures!",
    },
    unlockedTools: ALL_TOOLS,
    requiredTechs: ["T18", "T19", "T20"],
    recommendedSentinels: ["concurrency_probe", "security_zeroday", "ai_generative", "fidelity_check"],
    rewardRp: 5,
    wonder: WONDERS[8],
    expansion: {
      mutateNodes: [
        { id: "ghost-api", patch: { antipattern: "big_ball_of_mud", crisisTarget: true, health: 44 } },
      ],
      mutateOrg: {
        teamMode: "functional_silos",
        teamSize: 18,
        budgetMode: "project_annual",
        experimentationCulture: false,
        strategicDecision: "evolve",
      },
    },
    initialCitadel: createYear2016Foundation(),
    stressWaves: [
      { id: "w9-1", kind: "zero_day_cve", intensity: 5, label: { zh: "2026 终考一：全球零日 CVE 闪电突袭", en: "2026 Trial 1: Enterprise Zero-Day CVE Strike" } },
      { id: "w9-2", kind: "org_growth", intensity: 5, label: { zh: "2026 终考二：千人规模康威定律考验", en: "2026 Trial 2: Scale Conway's Law Test" } },
      { id: "w9-3", kind: "traffic_10x", intensity: 5, label: { zh: "2026 终考三：UDP 与高并发假设实验", en: "2026 Trial 3: UDP & Concurrency Hypothesis Test" } },
      { id: "w9-4", kind: "ultimate_storm", intensity: 5, label: { zh: "2026 终极风暴：十年演化架构总验收", en: "2026 Ultimate Storm: 6D Civilization Victory" } },
    ],
    passGoal: {
      maxCycles: 0,
      maxAntipatterns: 0,
      minQuanta: 4,
      requireZero2PC: true,
      requireNoTriggers: true,
      requireNoSharedDb: true,
      requireCrossFunctional: true,
      requireProductBudget: true,
      requireGovernanceMode: "just_enough_checklist",
      requireSentinels: ["concurrency_probe", "security_zeroday", "ai_generative", "fidelity_check"],
    },
    masteryGoal: {
      maxCycles: 0,
      maxAntipatterns: 0,
      minQuanta: 5,
      requireZero2PC: true,
      requireNoTriggers: true,
      requireNoSharedDb: true,
      requireCrossFunctional: true,
      requireProductBudget: true,
      requireGovernanceMode: "just_enough_checklist",
      requireSentinels: ["concurrency_probe", "security_zeroday", "ai_generative", "fidelity_check"],
      minDimensions: { evolvability: 86, cycleTime: 82, resiliency: 82, security: 84, cognitiveBudget: 82 },
    },
    seed: 2026,
  },
];

// Applies authentic clean architecture practices to solve a chapter on the live topology.
// Used BOTH for optional direct-chapter jump-in baseline synthesis AND automated continuity tests!
export function applyHealthyEvolutionForChapter(
  chapterNumber: number,
  liveTopology: CitadelTopology,
): CitadelTopology {
  let topo = cloneTopology(liveTopology);

  // Break cycles & illegal ArchUnit edges
  if (chapterNumber === 1) {
    topo = pruneEdge(topo, "e-rat-cat");
  }
  if (chapterNumber === 2) {
    topo = pruneEdge(topo, "e-bill-ord");
    topo = weakenEdgeCoupling(topo, "e-ord-bill", "async_event");
  }
  if (chapterNumber === 3) {
    topo = weakenEdgeCoupling(topo, "e-web-rat", "contract_cdc");
    topo = weakenEdgeCoupling(topo, "e-inv-bill", "contract_cdc");
    topo = updatePipelineConfig(topo, {
      fanOutParallel: true,
      governanceMode: "just_enough_checklist",
      internalVersioning: true,
    });
  }
  if (chapterNumber === 4) {
    topo = pruneEdge(topo, "e-web-db-illegal");
    topo = pruneEdge(topo, "e-infra-ord-illegal");
    topo = adjustNodeAbstractness(topo, "catalog", 0.72);
    topo = adjustNodeAbstractness(topo, "ghost-api", -0.62);
    topo = refactorNodeComplexity(topo, "catalog");
    topo = refactorNodeComplexity(topo, "catalog");
    topo = updatePipelineConfig(topo, { canaryPercent: 25, fanOutParallel: true });
  }
  if (chapterNumber === 5) {
    topo = weakenEdgeCoupling(topo, "e-ord-db-shared", "async_event");
    topo = weakenEdgeCoupling(topo, "e-ana-db-shared", "async_event");
    topo = weakenEdgeCoupling(topo, "e-cat-ana-sync", "async_event");
    topo = splitNodeIntoQuantum(topo, "catalog");
    topo = splitNodeIntoQuantum(topo, "ratings");
    topo = splitNodeIntoQuantum(topo, "orders");
    topo = splitNodeIntoQuantum(topo, "billing");
    for (const n of topo.nodes) {
      if (n.layer === "mid" && !n.hasSidecar) {
        topo = toggleNodeFeature(topo, n.id, "hasSidecar");
      }
      if (n.layer === "mid" && !n.hasServiceMesh) {
        topo = toggleNodeFeature(topo, n.id, "hasServiceMesh");
      }
    }
    topo = updateDataConfig(topo, { dataDuplicationMode: "data_mesh" });
  }
  if (chapterNumber === 6) {
    topo = advanceExpandContract(topo, "expand");
    topo = advanceExpandContract(topo, "migrate");
    topo = advanceExpandContract(topo, "contract");
    topo = updateDataConfig(topo, {
      hasTwoPhaseCommit: false,
      hasTriggersOrStoredProcs: false,
      referentialIntegrityMode: "event_ff",
      storageModel: "polyglot_nonrelational",
      dataDuplicationMode: "data_mesh",
    });
  }
  if (chapterNumber === 7) {
    topo = toggleNodeFeature(topo, "cots-erp", "hasAcl");
    topo = toggleNodeFeature(topo, "mvp-probe", "isSacrificial");
    topo = weakenEdgeCoupling(topo, "e-inv-cots", "contract_cdc");
    topo = updatePipelineConfig(topo, {
      removeNeedlessVariability: true,
      internalVersioning: true,
    });
  }
  if (chapterNumber === 8) {
    for (const n of topo.nodes) {
      if (n.antipattern !== "none") topo = purgeNodeAntipattern(topo, n.id);
    }
    topo = weakenEdgeCoupling(topo, "e-vend-ord", "contract_cdc");
    topo = updatePipelineConfig(topo, {
      governanceMode: "just_enough_checklist",
      fanOutParallel: true,
    });
  }
  if (chapterNumber === 9) {
    for (const n of topo.nodes) {
      if (n.antipattern !== "none") topo = purgeNodeAntipattern(topo, n.id);
    }
    topo = updateOrgConfig(topo, {
      teamMode: "cross_functional_capabilities",
      teamSize: 7,
      budgetMode: "product_continuous",
      experimentationCulture: true,
      strategicDecision: "evolve",
    });
  }

  // Automate any manual sentinels and enable this chapter's recommended fitness functions
  for (const s of topo.sentinels) {
    if (s.invocation === "manual") {
      topo = updateSentinelConfig(topo, s.kind, { invocation: "automated" });
    }
  }
  const chap = CAMPAIGN_CHAPTERS[chapterNumber - 1];
  if (chap) {
    const needed = new Set([
      ...chap.recommendedSentinels,
      ...(chap.masteryGoal.requireSentinels || []),
    ]);
    for (const sk of needed) {
      if (!hasSentinel(topo, sk)) {
        topo = toggleSentinel(topo, sk, {
          scope: "holistic",
          cadence: "triggered",
          invocation: "automated",
        });
      }
    }
  }

  return topo;
}

// Synthesizes an authentic cumulative PenultimateWidgets empire up to `targetChapter`
// if the player chooses to jump straight to a later chapter without playing earlier years!
export function synthesizeBaselineForChapter(targetChapter: number): {
  topology: CitadelTopology;
  unlockedTechs: TechId[];
  builtWonders: string[];
} {
  let topo = createYear2016Foundation();
  const unlockedTechs: TechId[] = [];
  const builtWonders: string[] = [];

  for (let ch = 1; ch < targetChapter; ch += 1) {
    const def = CAMPAIGN_CHAPTERS[ch - 1];
    if (ch > 1) {
      topo = applyChapterExpansion(topo, def.expansion);
    }
    topo = applyHealthyEvolutionForChapter(ch, topo);
    for (const t of TECH_TREE) {
      if (t.chapter === ch && !unlockedTechs.includes(t.id)) {
        unlockedTechs.push(t.id);
      }
    }
    builtWonders.push(def.wonder.id);
  }

  if (targetChapter > 1) {
    const targetDef = CAMPAIGN_CHAPTERS[targetChapter - 1];
    topo = applyChapterExpansion(topo, targetDef.expansion);
  }

  return { topology: topo, unlockedTechs, builtWonders };
}

export const MASTER_SANDBOX: ScenarioDefinition = {
  id: "SANDBOX",
  chapterNumber: 0,
  year: 2026,
  era: 5,
  chapters: [1, 2, 3, 4, 5, 6, 7, 8, 9],
  title: { zh: "全解锁自由沙盒（完整企业架构）", en: "Master Sandbox (Full Unlocked Empire)" },
  subtitle: { zh: "自由实验任意架构拓扑、适应度函数、演化式数据与康威组织", en: "Freely experiment with quanta, fitness functions, data & Conway teams" },
  storyBridge: {
    zh: "所有 20 项科技与 9 座奇观均已就绪，你可以随时在自由沙盒里验证任何架构权衡。",
    en: "All 20 technologies unlocked — experiment freely with any trade-off from the book.",
  },
  briefing: {
    zh: "试着切换人工审批委员会、制造循环依赖、调整团队人数，实时观察六维适应度雷达的变化。",
    en: "Toggle Manual Governance, create cycles, or resize teams to observe real-time 6D trade-offs.",
  },
  crisisPrompt: {
    zh: "自由沙盒模式：点击任意组件/连线改造并随时运行演化压测。",
    en: "Sandbox Mode: edit any component/link and run evolution stress tests freely.",
  },
  debrief: {
    zh: "沙盒压测完成！欢迎继续对比不同架构组合的长期代价。",
    en: "Sandbox test complete! Keep comparing trade-offs across architectural styles.",
  },
  unlockedTools: ALL_TOOLS,
  requiredTechs: [],
  recommendedSentinels: ["cycle_guard", "main_sequence_guard", "cdc_contract", "availability_probe", "security_zeroday", "ai_generative"],
  rewardRp: 0,
  wonder: WONDERS[8],
  initialCitadel: applyHealthyEvolutionForChapter(
    9,
    synthesizeBaselineForChapter(9).topology,
  ),
  stressWaves: [
    { id: "sw1", kind: "feature_mutation", intensity: 3, label: { zh: "沙盒波一：业务依赖变异", en: "Sandbox Wave 1: Feature Mutation" } },
    { id: "sw2", kind: "traffic_10x", intensity: 4, label: { zh: "沙盒波二：10× 流量尖峰", en: "Sandbox Wave 2: 10x Traffic Surge" } },
    { id: "sw3", kind: "zero_day_cve", intensity: 4, label: { zh: "沙盒波三：零日漏洞攻防", en: "Sandbox Wave 3: Zero-Day Defense" } },
  ],
  passGoal: { maxCycles: 0 },
  masteryGoal: { maxCycles: 0, minQuanta: 4 },
  seed: 2099,
};

export function getChapterById(id: string): ScenarioDefinition {
  if (id === "SANDBOX") return MASTER_SANDBOX;
  return CAMPAIGN_CHAPTERS.find((c) => c.id === id) || CAMPAIGN_CHAPTERS[0];
}
