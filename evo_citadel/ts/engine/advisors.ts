// Civilization II-style High Council of 4 Advisors (Architect, DevOps, Data, CFO)
// + Tech-Aware Continuity Coach that checks both Tech Tree research and live topology refactors.

import { getTechById } from "../content/techTree";
import type {
  AdvisorMessage,
  CitadelTopology,
  EngineeringMetrics,
  ScenarioDefinition,
  SixDimensions,
  TechId,
} from "../types";
import { buildCoachGuide, type CoachGuide, type CoachStep } from "./coach";
import { hasSentinel } from "./metrics";

export function buildAdvisorCouncil(
  chapter: ScenarioDefinition,
  topology: CitadelTopology,
  metrics: EngineeringMetrics,
  dims: SixDimensions,
  unlockedTechs: readonly TechId[],
): AdvisorMessage[] {
  // 1. Chief Architect Advisor
  let archMood: AdvisorMessage["mood"] = "ok";
  let archText = {
    zh: `结构稳健：${metrics.quantumCount} 个独立量子，零循环依赖，继续保持！`,
    en: `Clean structure: ${metrics.quantumCount} independent quanta and zero cycles!`,
  };
  let archTab: AdvisorMessage["focusTab"] = "workbench";

  if (metrics.cycles.length > 0) {
    archMood = "alert";
    archText = {
      zh: `发现 ${metrics.cycles.length} 个循环依赖环！先剪断红色回边，否则改动会连锁破坏。`,
      en: `${metrics.cycles.length} dependency cycle(s) detected! Remove the red return edge first.`,
    };
  } else if (metrics.activeAntipatterns > 0) {
    archMood = "alert";
    archText = {
      zh: `城内有 ${metrics.activeAntipatterns} 处架构反模式正在锁死演进，点选红点组件消除它们。`,
      en: `${metrics.activeAntipatterns} antipattern(s) are locking evolution — select and remove them.`,
    };
  } else if (metrics.archUnitViolations.length > 0) {
    archMood = "warn";
    archText = {
      zh: `ArchUnit 报 ${metrics.archUnitViolations.length} 条越层违规（如 UI 直连数据库），需移除违规连线。`,
      en: `ArchUnit flagged ${metrics.archUnitViolations.length} layer violation(s) — prune illegal edges.`,
    };
  } else if (chapter.passGoal.maxAvgDistance !== undefined && metrics.avgDistance > chapter.passGoal.maxAvgDistance) {
    archMood = "warn";
    archText = {
      zh: `主序列平均距离 D=${metrics.avgDistance} 偏高，调整痛苦区/无用区组件的抽象度！`,
      en: `Avg Main Sequence Distance D=${metrics.avgDistance} is high — rebalance Zone of Pain/Uselessness!`,
    };
    archTab = "metrics";
  } else if (chapter.passGoal.minQuanta && metrics.quantumCount < chapter.passGoal.minQuanta) {
    archMood = "warn";
    archText = {
      zh: `当前仅 ${metrics.quantumCount} 个架构量子（需 ≥ ${chapter.passGoal.minQuanta}），拆分单体与共享耦合！`,
      en: `Only ${metrics.quantumCount} quanta (need >= ${chapter.passGoal.minQuanta}) — split coupled services!`,
    };
  }

  // 2. DevOps Lead Advisor
  let opsMood: AdvisorMessage["mood"] = "ok";
  let opsText = {
    zh: `流水线与自动适应度函数运转良好，发布速度 ${dims.cycleTime} 分。`,
    en: `Pipelines & automated fitness functions humming smoothly (Cycle Time ${dims.cycleTime}).`,
  };
  let opsTab: AdvisorMessage["focusTab"] = "sentinels";

  const missingReqSentinel = (chapter.passGoal.requireSentinels || []).find(
    (sk) => !hasSentinel(topology, sk),
  );
  if (topology.pipeline.governanceMode === "manual_board") {
    opsMood = "alert";
    opsText = {
      zh: "人工审批委员会把发布速度拖垮了！快去【架构编辑】切回“恰到好处的自动化清单”。",
      en: 'Manual Review Board is crushing release speed! Switch to "Just Enough" Checklist Governance.',
    };
    opsTab = "workbench";
  } else if (!topology.pipeline.fanOutParallel && chapter.chapterNumber >= 3) {
    opsMood = "warn";
    opsText = {
      zh: "部署流水线还在串行排队，勾选【并行扇出流水线】即可立刻提速。",
      en: "Pipeline stages run serially — enable Parallel Fan-Out to boost Cycle Time.",
    };
    opsTab = "workbench";
  } else if (missingReqSentinel) {
    opsMood = "warn";
    opsText = {
      zh: `还缺关键适应度函数（${missingReqSentinel}），去【适应度函数】标签开启保护！`,
      en: `Missing key fitness function (${missingReqSentinel}) — enable it in Fitness Functions!`,
    };
  }

  // 3. Data Architect Advisor
  let dataMood: AdvisorMessage["mood"] = "ok";
  let dataText = {
    zh: "数据层清晰无共享锁，随时支持增量 Schema 演进。",
    en: "Data layer is clean and lock-free, ready for incremental schema evolution.",
  };
  const sharedDbCount = topology.edges.filter((e) => e.kind === "shared_db").length;
  if (sharedDbCount > 0) {
    dataMood = "alert";
    dataText = {
      zh: `发现 ${sharedDbCount} 条共享数据库耦合！用异步事件或 Expand → Migrate → Contract 解耦。`,
      en: `${sharedDbCount} shared_db link(s) detected! Decouple via Async Event or Expand/Contract.`,
    };
  } else if (topology.data.hasTwoPhaseCommit || topology.data.hasTriggersOrStoredProcs) {
    dataMood = "alert";
    dataText = {
      zh: "数据库里还有 2PC 锁或隐蔽触发器，去【数据 & 组织】把它们安全清理掉！",
      en: 'Legacy 2PC locks or SQL triggers remain — clean them up in "Data & Org"!',
    };
  } else if (
    chapter.passGoal.requireExpandContract &&
    topology.data.expandContractStage !== chapter.passGoal.requireExpandContract
  ) {
    dataMood = "warn";
    dataText = {
      zh: "请在【数据 & 组织】把 Expand/Contract 迁移推进到 CONTRACT 完成零停机收尾。",
      en: 'Advance Expand/Contract to CONTRACT in "Data & Org" for zero-downtime completion.',
    };
  }

  // 4. CFO / Strategy Advisor
  let cfoMood: AdvisorMessage["mood"] = "ok";
  let cfoText = {
    zh: `组织高效（${topology.org.teamSize} 人团队），投资回报与演进成本平衡良好。`,
    en: `Lean org (${topology.org.teamSize}-person squads) with healthy evolution ROI.`,
  };
  let cfoTab: AdvisorMessage["focusTab"] = "data_org";

  const missingTech = chapter.requiredTechs.find((tid) => !unlockedTechs.includes(tid));
  if (missingTech) {
    const tech = getTechById(missingTech);
    cfoMood = "warn";
    cfoText = {
      zh: `建议先点开【🌳 科技树】研发「${tech.name.zh}」，学完原理再动手事半功倍！`,
      en: `Open the Tech Tree to research "${tech.name.en}" first and unlock this era's tools!`,
    };
    cfoTab = "tech";
  } else if (topology.org.teamMode === "functional_silos" || topology.org.teamSize > 9) {
    cfoMood = "alert";
    cfoText = {
      zh: `康威错位警告！${topology.org.teamSize} 人职能孤岛沟通成本爆炸，改用 ≤ 9 人跨职能产品团队！`,
      en: `Conway alert! ${topology.org.teamSize}-person silos spike overhead — adopt <= 9 cross-functional product teams!`,
    };
  } else if (topology.org.budgetMode === "project_annual") {
    cfoMood = "warn";
    cfoText = {
      zh: "年度项目制预算不利于长期演进，去【数据 & 组织】说服我切为持续产品制！",
      en: 'Annual Project budgets stifle evolution — switch to Continuous Product funding in "Data & Org"!',
    };
  }

  return [
    { role: "architect", name: { zh: "首席架构师", en: "Architect" }, icon: "🏛", mood: archMood, text: archText, focusTab: archTab },
    { role: "devops", name: { zh: "DevOps", en: "DevOps" }, icon: "⚙", mood: opsMood, text: opsText, focusTab: opsTab },
    { role: "data", name: { zh: "数据专家", en: "Data Lead" }, icon: "🗄", mood: dataMood, text: dataText, focusTab: "data_org" },
    { role: "cfo", name: { zh: "CFO 顾问", en: "CFO" }, icon: "💼", mood: cfoMood, text: cfoText, focusTab: cfoTab },
  ];
}

export interface ChapterCoachGuide extends CoachGuide {
  missingTechIds: TechId[];
}

export function buildChapterCoach(
  chapter: ScenarioDefinition,
  topology: CitadelTopology,
  metrics: EngineeringMetrics,
  unlockedTechs: readonly TechId[],
): ChapterCoachGuide {
  const missingTechIds = chapter.requiredTechs.filter((tid) => !unlockedTechs.includes(tid));
  const base = buildCoachGuide(chapter, topology, metrics);
  const steps: CoachStep[] = [];

  if (missingTechIds.length > 0) {
    const nextTech = getTechById(missingTechIds[0]);
    steps.push({
      id: `tech-${nextTech.id}`,
      done: false,
      action: {
        zh: `点开【🌳 科技树】研发「${nextTech.id} ${nextTech.name.zh}」（学习原理并解锁工具）`,
        en: `Open the Tech Tree and research "${nextTech.id} ${nextTech.name.en}" (learn concept & unlock tools)`,
      },
      reason: {
        zh: nextTech.shortDesc.zh,
        en: nextTech.shortDesc.en,
      },
    });
  }

  steps.push(...base.steps);
  const completedCount = steps.filter((s) => s.done).length;
  const nextStep = steps.find((s) => !s.done) || null;
  return {
    completedCount,
    totalCount: steps.length,
    steps,
    nextStep,
    readyToSimulate: nextStep === null,
    missingTechIds,
  };
}
