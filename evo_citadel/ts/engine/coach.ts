// Pure live coaching & architectural rationale engine for EvoCitadel.
// Inspects the player's current topology against scenario goals and stress waves,
// producing step-by-step hints ("what to click") + book-grounded explanations ("why it matters")
// plus contextual node/edge diagnostic tips and live action feedback.

import { ANTIPATTERN_LABELS, SENTINEL_LABELS } from "../content/i18n";
import type {
  BilingualText,
  CitadelEdge,
  CitadelNode,
  CitadelTopology,
  EngineeringMetrics,
  ScenarioDefinition,
  SentinelKind,
} from "../types";
import { hasSentinel } from "./metrics";
import { allCrisesInspected } from "./simulator";

export interface CoachFocus {
  tab: "workbench" | "sentinels" | "metrics" | "data_org";
  nodeId?: string;
  edgeId?: string;
  sentinelKind?: SentinelKind;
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

function findCyclicEdge(topology: CitadelTopology, metrics: EngineeringMetrics): CitadelEdge | undefined {
  if (metrics.cycles.length === 0) return undefined;
  const cycSet = new Set(metrics.cycles[0]);
  // Prefer crisis-marked edge inside the cycle so the recommendation matches the story
  const crisisInCycle = topology.edges.find(
    (e) => e.crisisTarget && cycSet.has(e.from) && cycSet.has(e.to) && e.kind !== "async_event",
  );
  if (crisisInCycle) return crisisInCycle;
  return topology.edges.find(
    (e) => cycSet.has(e.from) && cycSet.has(e.to) && e.kind !== "async_event",
  );
}

function findArchUnitViolatingEdge(topology: CitadelTopology): CitadelEdge | undefined {
  const nodeMap = new Map(topology.nodes.map((n) => [n.id, n]));
  for (const rule of topology.archUnitRules) {
    if (!rule.enabled || rule.policy !== "forbid") continue;
    for (const e of topology.edges) {
      if (e.kind === "async_event" || e.kind === "contract_cdc") continue;
      const a = nodeMap.get(e.from);
      const b = nodeMap.get(e.to);
      if (a && b && a.tier === rule.sourceTier && b.tier === rule.targetTier && !a.hasAcl && !b.hasAcl) {
        return e;
      }
    }
  }
  return undefined;
}

function buildInspectionStep(topology: CitadelTopology): CoachStep | null {
  const uninspectedNode = topology.nodes.find((n) => n.crisisTarget && !n.inspected);
  const uninspectedEdge = topology.edges.find((e) => e.crisisTarget && !e.inspected);
  const hasTargets =
    topology.nodes.some((n) => n.crisisTarget) || topology.edges.some((e) => e.crisisTarget);
  if (!hasTargets) return null;

  const done = allCrisesInspected(topology);
  let targetLabelZh = "所有警告项";
  let targetLabelEn = "all alert items";
  let focus: CoachFocus | undefined;
  if (uninspectedNode) {
    targetLabelZh = `警告组件「${uninspectedNode.label.zh}」`;
    targetLabelEn = `flagged component "${uninspectedNode.label.en}"`;
    focus = { tab: "workbench", nodeId: uninspectedNode.id };
  } else if (uninspectedEdge) {
    targetLabelZh = `警告依赖「${uninspectedEdge.from} → ${uninspectedEdge.to}」`;
    targetLabelEn = `flagged dependency "${uninspectedEdge.from} -> ${uninspectedEdge.to}"`;
    focus = { tab: "workbench", edgeId: uninspectedEdge.id };
  }

  return {
    id: "step-inspect",
    done,
    action: {
      zh: done ? "已完成本关架构问题诊断" : `点击 ${targetLabelZh} 完成架构问题诊断`,
      en: done ? "Architecture diagnosis complete" : `Click ${targetLabelEn} to diagnose the issue`,
    },
    reason: {
      zh: "演化架构第一步（Ch7 Step 1）：先识别受变更冲击而退化的架构维度，再针对性地添加保护机制。",
      en: "Evolutionary Mechanics Step 1 (Ch7): identify which architectural dimension is eroding before adding guardrails.",
    },
    focus,
  };
}

function buildStructuralSteps(
  scenario: ScenarioDefinition,
  topology: CitadelTopology,
  metrics: EngineeringMetrics,
): CoachStep[] {
  const steps: CoachStep[] = [];
  const goal = scenario.passGoal;

  // 1. Dependency cycles
  const initialHadCycle = scenario.initialCitadel.edges.length > 0 && (goal.maxCycles === 0 || metrics.cycles.length > 0);
  if (goal.maxCycles === 0 || metrics.cycles.length > 0) {
    const cycEdge = findCyclicEdge(topology, metrics);
    if (initialHadCycle && (metrics.cycles.length > 0 || scenario.id === "S01" || scenario.id === "S02" || scenario.id === "S03" || scenario.id === "S06" || scenario.id === "S22")) {
      steps.push({
        id: "step-cycles",
        done: metrics.cycles.length === 0,
        action: cycEdge
          ? {
              zh: `选中红色循环依赖 ${cycEdge.from} → ${cycEdge.to}，点击【移除违规依赖】`,
              en: `Select red cyclic dependency ${cycEdge.from} -> ${cycEdge.to} and click "Remove Dependency"`,
            }
          : { zh: "已消除所有循环依赖环", en: "All cyclic dependencies eliminated" },
        reason: {
          zh: "原书 Ch2（Fig 2-2/2-3）：循环依赖让多个模块锁死成整体，牵一发而动全身，无法安全增量发布。",
          en: "Ch2 (Fig 2-2/2-3): cyclic dependencies fuse modules together so changes cascade unpredictably.",
        },
        focus: cycEdge ? { tab: "workbench", edgeId: cycEdge.id } : undefined,
      });
    }
  }

  // 2. ArchUnit violations
  if (goal.maxArchUnitViolations === 0 || metrics.archUnitViolations.length > 0) {
    const badEdge = findArchUnitViolatingEdge(topology);
    steps.push({
      id: "step-archunit",
      done: metrics.archUnitViolations.length === 0,
        action: badEdge
        ? {
            zh: `选中越层依赖 ${badEdge.from} → ${badEdge.to}，点击【移除违规依赖】消除 ArchUnit 违规（剩余 ${metrics.archUnitViolations.length} 条）`,
            en: `Select illegal dependency ${badEdge.from} -> ${badEdge.to} and click "Remove Dependency" (${metrics.archUnitViolations.length} left)`,
          }
        : { zh: "所有 ArchUnit 分层与包依赖规则已通过", en: "All ArchUnit structural rules satisfied" },
      reason: {
        zh: "原书 Ch4（ArchUnit）：把分层规范写成自动化规则测试，防止 UI 越级直连数据库或底层污染领域核心。",
        en: "Ch4 (ArchUnit): executable layer & package tests prevent shortcut imports from rotting architectural boundaries.",
      },
      focus: badEdge ? { tab: "workbench", edgeId: badEdge.id } : { tab: "sentinels" },
    });
  }

  // 3. Ca/Ce Main Sequence distance & complexity herding
  if (goal.maxAvgDistance !== undefined) {
    const painNode = metrics.coupling.find((c) => c.zone === "zone_of_pain");
    const uselessNode = metrics.coupling.find((c) => c.zone === "zone_of_uselessness");
    const targetNode = painNode || uselessNode;
    const ok = metrics.avgDistance <= goal.maxAvgDistance;
    let action: BilingualText = {
      zh: `主序列平均距离 D=${metrics.avgDistance} 已达标（≤ ${goal.maxAvgDistance}）`,
      en: `Avg Main Sequence Distance D=${metrics.avgDistance} meets target (<= ${goal.maxAvgDistance})`,
    };
    if (!ok && painNode) {
      action = {
        zh: `选中痛苦区节点「${painNode.nodeId}」(D=${painNode.distance})，连点【抽离接口 A +0.15】并【重构圈复杂度】`,
        en: `Select Zone-of-Pain node "${painNode.nodeId}" (D=${painNode.distance}) -> click "Extract Interface (A +0.15)" & "Herd Complexity"`,
      };
    } else if (!ok && uselessNode) {
      action = {
        zh: `选中无用区节点「${uselessNode.nodeId}」(D=${uselessNode.distance})，连点【落地实现 A -0.15】去掉空壳抽象`,
        en: `Select Zone-of-Uselessness node "${uselessNode.nodeId}" (D=${uselessNode.distance}) -> click "Concrete Impl (A -0.15)"`,
      };
    }
    steps.push({
      id: "step-main-seq",
      done: ok,
      action,
      reason: {
        zh: "原书 Ch4（Fig 4-5/4-6）：高传入耦合却无抽象会掉进“痛苦区”极难改动；无人依赖却过度抽象则是“无用区”。理想组件应靠近主序列线 A + I = 1。",
        en: "Ch4 (Fig 4-5/4-6): concrete heavily depended-on code sits in the Zone of Pain; unused abstractions sit in the Zone of Uselessness. Keep D = |A + I - 1| low.",
      },
      focus: targetNode ? { tab: "workbench", nodeId: targetNode.nodeId } : { tab: "metrics" },
    });
  }

  // 4. Antipattern lesions
  if (goal.maxAntipatterns === 0 || metrics.activeAntipatterns > 0) {
    const lesion = topology.nodes.find((n) => n.antipattern !== "none");
    steps.push({
      id: "step-antipatterns",
      done: metrics.activeAntipatterns === 0,
      action: lesion
        ? {
            zh: `选中存在反模式的组件「${lesion.label.zh}」，点击红色【消除反模式】（剩余 ${metrics.activeAntipatterns} 处）`,
            en: `Select component "${lesion.label.en}" and click "Remove Antipattern" (${metrics.activeAntipatterns} left)`,
          }
        : { zh: "已消除所有架构反模式", en: "All architectural antipatterns removed" },
      reason: {
        zh: lesion
          ? `原书 Ch8：${ANTIPATTERN_LABELS[lesion.antipattern].zh}会锁死演进通道或拖垮核心系统性能，必须主动剥离并用防腐层/事件同步替代。`
          : "原书 Ch8：清除技术与商业反模式可重获架构可逆性与演进自由。",
        en: lesion
          ? `Ch8: ${ANTIPATTERN_LABELS[lesion.antipattern].en} locks evolution or overloads core systems; purge it and isolate boundaries.`
          : "Ch8: removing antipatterns restores reversibility and evolvability.",
      },
      focus: lesion ? { tab: "workbench", nodeId: lesion.id } : undefined,
    });
  }

  return steps;
}

function buildDataQuantaSteps(
  scenario: ScenarioDefinition,
  topology: CitadelTopology,
  metrics: EngineeringMetrics,
): CoachStep[] {
  const steps: CoachStep[] = [];
  const goal = scenario.passGoal;

  // 1. Expand/Contract & shared DB roots
  const hasSharedDb = topology.edges.some((e) => e.kind === "shared_db");
  if (goal.requireExpandContract || goal.requireNoSharedDb || hasSharedDb) {
    const stageOk = !goal.requireExpandContract || topology.data.expandContractStage === goal.requireExpandContract;
    const done = stageOk && !hasSharedDb;
    const sharedEdge = topology.edges.find((e) => e.kind === "shared_db");
    const useDataTab = scenario.unlockedTools.includes("data_evolution");
    let ecAction: BilingualText = {
      zh: "已完成共享数据库解耦 / Expand-Contract 迁移",
      en: "Shared database decoupled via Expand/Contract",
    };
    if (!done && useDataTab) {
      ecAction = {
        zh: "切到【数据 & 组织】标签，依次点击 EXPAND → MIGRATE → CONTRACT 完成零停机迁移（或选 Data Mesh）",
        en: 'Open "Data & Org" tab and step EXPAND -> MIGRATE -> CONTRACT (or pick Data Mesh) to decouple the shared DB',
      };
    } else if (!done) {
      ecAction = {
        zh: `选中共享库连线 ${sharedEdge?.from ?? ""} → ${sharedEdge?.to ?? ""}，点击【改为异步事件】`,
        en: `Select shared_db link ${sharedEdge?.from ?? ""} -> ${sharedEdge?.to ?? ""} and click "Switch to Async Event"`,
      };
    }
    let ecFocus: CoachFocus | undefined;
    if (useDataTab) {
      ecFocus = { tab: "data_org" };
    } else if (sharedEdge) {
      ecFocus = { tab: "workbench", edgeId: sharedEdge.id };
    }
    steps.push({
      id: "step-data-ec",
      done,
      action: ecAction,
      reason: {
        zh: "原书 Ch5–6（Fig 5-9, 6-2/6-3）：共享数据库会把所有连接服务强行锁成 1 个架构量子；Expand/Contract 让新旧表并存过渡，实现零停机拆库！",
        en: "Ch5–6 (Fig 5-9, 6-2/6-3): a shared DB collapses services into 1 quantum; Expand/Contract allows zero-downtime schema migration.",
      },
      focus: ecFocus,
    });
  }

  // 2. 2PC & Triggers / Stored Procs
  if (goal.requireZero2PC || topology.data.hasTwoPhaseCommit) {
    steps.push({
      id: "step-2pc",
      done: !topology.data.hasTwoPhaseCommit,
      action: topology.data.hasTwoPhaseCommit
        ? {
            zh: "在【数据 & 组织】勾选【移除两阶段提交锁（Zero 2PC）】",
            en: 'In "Data & Org", check "Eliminate Two-Phase Commit (2PC)"',
          }
        : { zh: "已移除 2PC 分布式事务锁", en: "Two-Phase Commit (2PC) removed" },
      reason: {
        zh: "原书 Ch6：2PC 跨库锁会制造强时序同步耦合，任一节点抖动即全线阻塞，改用最终一致的事件同步更有韧性。",
        en: "Ch6: distributed 2PC locks couple availability and kill throughput; prefer asynchronous eventual consistency.",
      },
      focus: { tab: "data_org" },
    });
  }

  if (goal.requireNoTriggers || topology.data.hasTriggersOrStoredProcs) {
    steps.push({
      id: "step-triggers",
      done: !topology.data.hasTriggersOrStoredProcs,
      action: topology.data.hasTriggersOrStoredProcs
        ? {
            zh: "在【数据 & 组织】勾选【剥离触发器与存储过程】、【事件驱动参照完整性】与【多模非关系存储】",
            en: 'In "Data & Org", extract triggers/stored procs, enable Event RI FF & Polyglot Nonrelational storage',
          }
        : { zh: "已剥离触发器/存储过程并启用事件完整性", en: "Triggers & stored procs extracted" },
      reason: {
        zh: "原书 Ch6：把隐藏在数据库里的触发器与外键迁移到服务与适应度函数中，系统才能脱离单一关系库演进到多模存储。",
        en: "Ch6: extracting hidden DB triggers & native constraints into services + fitness functions unlocks polyglot persistence.",
      },
      focus: { tab: "data_org" },
    });
  }

  // 3. Architectural Quanta split
  if (goal.minQuanta !== undefined) {
    const ok = metrics.quantumCount >= goal.minQuanta;
    const candidate =
      topology.nodes.find((n) => n.layer === "mid" && n.kind === "monolith") ||
      topology.nodes.find((n) => n.layer === "mid" && n.quantumId === "q1");
    steps.push({
      id: "step-quanta",
      done: ok,
      action: ok
        ? {
            zh: `独立架构量子数已达 ${metrics.quantumCount}（≥ ${goal.minQuanta}）`,
            en: `Architectural Quanta reached ${metrics.quantumCount} (>= ${goal.minQuanta})`,
          }
        : {
            zh: `选中中层服务「${candidate?.label.zh ?? "单体节点"}」，点击【拆分独立架构量子】（当前 ${metrics.quantumCount}/${goal.minQuanta}）`,
            en: `Select "${candidate?.label.en ?? "node"}" and click "Split Independent Quantum" (now ${metrics.quantumCount}/${goal.minQuanta})`,
          },
      reason: {
        zh: "原书 Ch5（Fig 5-2~5-14）：每个独立架构量子可单独部署、独立扩缩与隔离架构特性，是演化速度的核心结构杠杆。",
        en: "Ch5 (Fig 5-2..5-14): independent Architectural Quanta deploy and scale autonomously without cross-system blast radius.",
      },
      focus: candidate ? { tab: "workbench", nodeId: candidate.id } : undefined,
    });
  }

  // 4. Tight sync/strict edges or missing ACL when library_break / vendor_lockin / traffic_10x / connascence applies
  const hasTightEdge = topology.edges.some(
    (e) => e.kind === "sync_rpc" || e.kind === "contract_strict",
  );
  const tightMatters =
    scenario.stressWaves.some(
      (w) =>
        w.kind === "traffic_10x" ||
        w.kind === "rating_v2_rollout" ||
        w.kind === "feature_mutation",
    ) &&
    hasTightEdge &&
    (scenario.id === "S04" ||
      scenario.id === "S05" ||
      scenario.id === "S08" ||
      scenario.id === "S10" ||
      scenario.id === "S12" ||
      scenario.id === "S15" ||
      scenario.id === "S16");

  if (tightMatters) {
    const tightEdge = topology.edges.find(
      (e) => e.kind === "sync_rpc" || e.kind === "contract_strict",
    );
    steps.push({
      id: "step-loosen-edges",
      done: !tightEdge,
      action: tightEdge
        ? {
            zh: `选中紧耦合连线 ${tightEdge.from} → ${tightEdge.to}，点击【改为异步事件】或【改为 CDC 消费者驱动契约】`,
            en: `Select tight link ${tightEdge.from} -> ${tightEdge.to} -> switch to Async Event or CDC Contract`,
          }
        : { zh: "紧耦合调用已转为异步/CDC 契约", en: "Tight links converted to Async / CDC" },
      reason: {
        zh: "原书 Ch3 & Ch5（Fig 5-1, 5-10~5-13）：同步阻塞与严格契约会放大故障传导和同生性成本；宽松 CDC 契约与异步事件显著提升韧性与可演化性。",
        en: "Ch3 & Ch5 (Fig 5-1, 5-10..5-13): sync RPC and strict contracts amplify failures and connascence; CDC & async events isolate change.",
      },
      focus: tightEdge ? { tab: "workbench", edgeId: tightEdge.id } : undefined,
    });
  }

  // 5. ACL protection when library_break / vendor_lockin wave exists
  const needsAclWave = scenario.stressWaves.some(
    (w) => w.kind === "library_break" || w.kind === "vendor_lockin",
  );
  if (needsAclWave && scenario.unlockedTools.includes("guidelines_acl")) {
    const hasAcl = topology.nodes.some((n) => n.hasAcl);
    const aclTarget =
      topology.nodes.find((n) => n.kind === "cots" || n.kind === "legacy") ||
      topology.nodes.find((n) => n.layer === "mid");
    steps.push({
      id: "step-acl",
      done: hasAcl,
      action: hasAcl
        ? { zh: "已为外部依赖添加防腐层（ACL）", en: "Anticorruption Layer (ACL) active" }
        : {
            zh: `选中外部/遗留组件「${aclTarget?.label.zh ?? "外部组件"}」，点击【防腐层 (ACL)】`,
            en: `Select "${aclTarget?.label.en ?? "external component"}" and enable "Anticorruption Layer (ACL)"`,
          },
      reason: {
        zh: "原书 Ch7：重型框架、COTS 与第三方商王的升级不受你控制，防腐层把外部模型翻译在边界之外，守住领域核心纯净。",
        en: "Ch7: Anticorruption Layers insulate core domain logic from breaking upgrades in invasive frameworks, COTS, or vendors.",
      },
      focus: aclTarget ? { tab: "workbench", nodeId: aclTarget.id } : undefined,
    });
  }

  return steps;
}

function buildGovernanceSentinelOrgSteps(
  scenario: ScenarioDefinition,
  topology: CitadelTopology,
): CoachStep[] {
  const steps: CoachStep[] = [];
  const goal = scenario.passGoal;

  // 1. Manual sentinels slowing down Cycle Time
  const manualSen = topology.sentinels.find((s) => s.enabled && s.invocation === "manual");
  if (manualSen) {
    steps.push({
      id: "step-automate-sen",
      done: false,
      action: {
        zh: `在【适应度函数】中找到「${SENTINEL_LABELS[manualSen.kind].name.zh}」，点击黄色【⚠ 手动 (改为自动)】`,
        en: `In "Fitness Functions", switch "${SENTINEL_LABELS[manualSen.kind].name.en}" from Manual to Automated`,
      },
      reason: {
        zh: "原书 Ch2 & Ch8：人工手动检查会严重拖慢发布速度（Cycle Time）并滋生积压；能机器自动跑的门禁务必接入流水线。",
        en: "Ch2 & Ch8: manual checks crush release speed and breed bottlenecks; automate repeatable checks into CI/CD.",
      },
      focus: { tab: "sentinels", sentinelKind: manualSen.kind },
    });
  }

  // 2. Required fitness sentinels
  const requiredSentinels = Array.from(
    new Set([...(goal.requireSentinels || []), ...scenario.recommendedSentinels.slice(0, 2)]),
  );
  const missingSentinels = requiredSentinels.filter((sk) => !hasSentinel(topology, sk));
  if (requiredSentinels.length > 0) {
    const firstMissing = missingSentinels[0];
    let senAction: BilingualText = {
      zh: "本关核心适应度函数已全部启用",
      en: "All key fitness functions enabled",
    };
    let senReason: BilingualText = {
      zh: "原书 Ch2：客观、自动的适应度函数充当架构护栏，确保系统在演进中不偏离核心特性。",
      en: "Ch2: objective automated fitness functions guard critical characteristics as the system evolves.",
    };
    if (firstMissing) {
      const moreZh = missingSentinels.length > 1 ? `（还需 ${missingSentinels.length} 个）` : "";
      const moreEn = missingSentinels.length > 1 ? ` (${missingSentinels.length} needed)` : "";
      senAction = {
        zh: `切换到【适应度函数】标签，点击启用「${SENTINEL_LABELS[firstMissing].name.zh}」${moreZh}`,
        en: `Open "Fitness Functions" tab and enable "${SENTINEL_LABELS[firstMissing].name.en}"${moreEn}`,
      };
      senReason = {
        zh: `为什么需要它：${SENTINEL_LABELS[firstMissing].desc.zh}。`,
        en: `Why: ${SENTINEL_LABELS[firstMissing].desc.en}.`,
      };
    }
    steps.push({
      id: "step-sentinels",
      done: missingSentinels.length === 0,
      action: senAction,
      reason: senReason,
      focus: { tab: "sentinels", sentinelKind: firstMissing },
    });
  }

  // 3. Pipeline fan-out & "Just Enough" governance
  const needsPipelineFix =
    goal.requireGovernanceMode === "just_enough_checklist" ||
    topology.pipeline.governanceMode === "manual_board" ||
    (!topology.pipeline.fanOutParallel &&
      scenario.stressWaves.some((w) => w.kind === "deploy_flood_60x" || w.kind === "rating_v2_rollout" || w.kind === "zero_day_cve"));

  if (needsPipelineFix && scenario.unlockedTools.includes("pipeline")) {
    const ok =
      topology.pipeline.governanceMode === "just_enough_checklist" &&
      topology.pipeline.fanOutParallel;
    steps.push({
      id: "step-pipeline",
      done: ok,
      action: ok
        ? { zh: "已启用并行扇出流水线与“恰到好处”的自动化治理", en: "Parallel Fan-Out & Checklist Governance active" }
        : {
            zh: "在【架构编辑】下方流水线区：勾选【并行扇出流水线】，并将治理模式改为【恰到好处的自动化清单】",
            en: 'In "Architecture" Pipeline section: enable "Parallel Fan-Out" and set Governance to "Just Enough Automated Checklist"',
          },
      reason: {
        zh: "原书 Ch3–4 & Ch8：人工评审委员会会让发布周期暴跌；并行扇出流水线 + 轻量化自动清单能同时兼顾合规与高频交付（如日均 60 次部署）。",
        en: "Ch3–4 & Ch8: manual boards kill release velocity; parallel fan-out + lightweight automated checklists sustain compliance even at 60 deploys/day.",
      },
      focus: { tab: "workbench" },
    });
  }

  // 4. Inverse Conway Organization & CFO Product Budget
  const needsOrg =
    goal.requireCrossFunctional ||
    goal.requireProductBudget ||
    scenario.stressWaves.some((w) => w.kind === "org_growth" || w.kind === "ultimate_storm");

  if (needsOrg && scenario.unlockedTools.includes("conway_org")) {
    const orgOk =
      topology.org.teamMode === "cross_functional_capabilities" &&
      topology.org.teamSize <= 9 &&
      topology.org.budgetMode === "product_continuous";
    steps.push({
      id: "step-conway",
      done: orgOk,
      action: orgOk
        ? { zh: "已完成逆康威跨职能团队、两张披萨规模与产品制预算配置", en: "Inverse Conway teams, Two-Pizza sizing & Product budget aligned" }
        : {
            zh: "切到【数据 & 组织】标签：团队改为【跨职能业务能力团队】、人数调至 ≤ 9 人、CFO 预算改为【持续产品制】并开启实验文化",
            en: 'Open "Data & Org": switch to Cross-Functional Teams, set Team Size <= 9, switch CFO to Continuous Product & enable Experimentation',
          },
      reason: {
        zh: "原书 Ch9（Fig 9-1~9-5）：康威定律指出架构必将镜像组织沟通结构；跨职能两张披萨小队 + 持续产品制预算让团队边界与架构量子同频。",
        en: "Ch9 (Fig 9-1..9-5): Conway's Law mirrors org charts in code; small cross-functional product squads align human communication with independent quanta.",
      },
      focus: { tab: "data_org" },
    });
  }

  return steps;
}

export function buildCoachGuide(
  scenario: ScenarioDefinition,
  topology: CitadelTopology,
  metrics: EngineeringMetrics,
): CoachGuide {
  const steps: CoachStep[] = [];
  const inspectStep = buildInspectionStep(topology);
  if (inspectStep) steps.push(inspectStep);
  steps.push(...buildStructuralSteps(scenario, topology, metrics));
  steps.push(...buildDataQuantaSteps(scenario, topology, metrics));
  steps.push(...buildGovernanceSentinelOrgSteps(scenario, topology));

  const completedCount = steps.filter((s) => s.done).length;
  const nextStep = steps.find((s) => !s.done) || null;
  return {
    completedCount,
    totalCount: steps.length,
    steps,
    nextStep,
    readyToSimulate: nextStep === null,
  };
}

// Live contextual diagnostic tip explaining WHY a selected node needs attention and WHAT to click.
export function diagnoseNodeTip(
  node: CitadelNode,
  topology: CitadelTopology,
  metrics: EngineeringMetrics,
): BilingualText {
  const issuesZh: string[] = [];
  const issuesEn: string[] = [];

  if (node.antipattern !== "none") {
    issuesZh.push(
      `存在「${ANTIPATTERN_LABELS[node.antipattern].zh}」→ 点击下方红色【消除反模式】恢复可演化性。`,
    );
    issuesEn.push(
      `Has ${ANTIPATTERN_LABELS[node.antipattern].en} -> click "Remove Antipattern" below.`,
    );
  }
  const inCycle = metrics.cycles.some((c) => c.includes(node.id));
  if (inCycle) {
    issuesZh.push("正处于红色循环依赖环中 → 点击相连的红色依赖连线并选择【移除违规依赖】打破闭环。");
    issuesEn.push("Trapped in a cyclic dependency -> click a red dependency link and choose 'Remove Dependency'.");
  }
  const m = metrics.coupling.find((c) => c.nodeId === node.id);
  if (m?.zone === "zone_of_pain") {
    issuesZh.push(
      `深陷“痛苦区”（Ca=${m.ca} 被多方依赖，抽象度 A=${m.abstractness} 过低）→ 连点【抽离抽象接口 A +0.15】回到主序列。`,
    );
    issuesEn.push(
      `Zone of Pain (Ca=${m.ca}, low A=${m.abstractness}) -> click "Extract Interface (A +0.15)" to reach Main Sequence.`,
    );
  } else if (m?.zone === "zone_of_uselessness") {
    issuesZh.push(
      `漂浮在“无用区”（抽象度 A=${m.abstractness} 过高且缺少复用）→ 连点【减少过度抽象 A -0.15】回到主序列。`,
    );
    issuesEn.push(
      `Zone of Uselessness (A=${m.abstractness}) -> click "Concrete Impl (A -0.15)" to trim unused abstraction.`,
    );
  }
  if (node.cyclomaticComplexity > 20) {
    issuesZh.push(`圈复杂度 CC=${node.cyclomaticComplexity} 偏高 → 点击【降低圈复杂度 (-8)】降低缺陷风险。`);
    issuesEn.push(`High Cyclomatic Complexity (CC=${node.cyclomaticComplexity}) -> click "Herd Complexity (-8)".`);
  }
  if (
    node.layer === "root" &&
    topology.edges.some((e) => e.kind === "shared_db" && (e.from === node.id || e.to === node.id))
  ) {
    issuesZh.push("共享数据库把多个服务耦合为 1 个架构量子 → 前往【数据 & 组织】按 Expand → Migrate → Contract 零停机迁移。");
    issuesEn.push('Shared database fuses services into 1 quantum -> step Expand -> Migrate -> Contract in "Data & Org".');
  }

  if (issuesZh.length > 0) {
    return {
      zh: `架构诊断：${issuesZh.join(" ")}`,
      en: `Diagnosis: ${issuesEn.join(" ")}`,
    };
  }
  if (node.kind === "monolith") {
    return {
      zh: "提示：单体架构限制了独立部署速度。解锁量子工具后可点击【拆分独立架构量子】将其解耦为独立服务。",
      en: 'Tip: Monolith limits independent deployment. Use "Split Independent Quantum" once unlocked to evolve autonomy.',
    };
  }
  if ((node.kind === "cots" || node.kind === "legacy") && !node.hasAcl) {
    return {
      zh: "提示：外部 COTS / 遗留框架可能突发破坏性变更，建议点击【防腐层 (ACL)】隔离外部依赖。",
      en: 'Tip: External COTS / legacy stacks can break unexpectedly — wrap with "Anticorruption Layer (ACL)".',
    };
  }
  return {
    zh: "状态良好！该组件耦合健康，可按需配置 Sidecar 边车模式或继续检查其他警告项。",
    en: "Healthy component! Optionally add Sidecar/Mesh operational decoupling or inspect remaining alert items.",
  };
}

// Live contextual diagnostic tip explaining WHY a selected edge causes trouble and HOW to fix it.
export function diagnoseEdgeTip(
  edge: CitadelEdge,
  metrics: EngineeringMetrics,
): BilingualText {
  const inCycle =
    edge.kind !== "async_event" &&
    metrics.cycles.some((c) => c.includes(edge.from) && c.includes(edge.to));
  if (inCycle) {
    return {
      zh: "架构诊断：这条红色连线构成了循环依赖环！点击【移除违规依赖】或【改为异步事件】即可立即破环。",
      en: 'Diagnosis: this edge forms a dependency cycle! Click "Remove Dependency" or "Switch to Async Event" to break it.',
    };
  }
  if (edge.kind === "shared_db") {
    return {
      zh: "架构诊断：共享数据库集成属于极强静态耦合，导致多个服务无法独立演进 Schema。点击【改为异步事件】或在【数据 & 组织】完成 Expand/Contract 迁移！",
      en: 'Diagnosis: shared_db creates severe static coupling. Switch to "Async Event" or run Expand -> Migrate -> Contract in "Data & Org"!',
    };
  }
  if (edge.kind === "contract_strict") {
    return {
      zh: "提示：严格僵化契约会让接口微调击穿所有消费方。点击【改为 CDC 消费者驱动契约】保障平滑演进！",
      en: 'Tip: Strict contracts break consumers on minor changes. Click "Switch to CDC Contract" for safe evolution!',
    };
  }
  if (edge.kind === "sync_rpc") {
    return {
      zh: "提示：同步调用会串联延迟与故障（动态量子耦合）。点击【改为异步事件】可显著提升韧性与 10× 流量抗压能力。",
      en: 'Tip: Synchronous RPC chains latency and failures. Click "Switch to Async Event" to boost resiliency & 10x burst survival.',
    };
  }
  return {
    zh: "良性连接！低强度同生性与松散契约允许两端服务按各自节奏独立演化。",
    en: "Healthy loose coupling! Low connascence allows both services to evolve independently.",
  };
}
