// Pure deterministic simulation engine & topology mutators for EvoCitadel.
// Zero DOM / WebGL dependencies so it runs identically in browser and Node tests.

import type {
  AntipatternKind,
  ArchUnitCheckType,
  BilingualText,
  BudgetMode,
  CitadelNode,
  CitadelTopology,
  ConnascenceKind,
  DataDuplicationMode,
  EdgeKind,
  ExpandContractStage,
  GovernanceMode,
  ReferentialIntegrityMode,
  SaveData,
  ScenarioDefinition,
  ScenarioGoal,
  SentinelCadence,
  SentinelInvocation,
  SentinelKind,
  SentinelScope,
  SimulationFrame,
  SimulationPulse,
  SimulationReport,
  SixDimensions,
  StorageModel,
  StressWave,
  TeamMode,
} from "../types";
import { computeEngineeringMetrics, computeSixDimensions, hasSentinel } from "./metrics";
import { createRng } from "./prng";

export function cloneTopology(topology: CitadelTopology): CitadelTopology {
  return JSON.parse(JSON.stringify(topology)) as CitadelTopology;
}

// ---------- Interactive Topology Mutators (Beat 1 & Beat 2) ----------

export function inspectTarget(
  topology: CitadelTopology,
  targetId: string,
): CitadelTopology {
  const next = cloneTopology(topology);
  for (const n of next.nodes) {
    if (n.id === targetId) n.inspected = true;
  }
  for (const e of next.edges) {
    if (e.id === targetId) e.inspected = true;
  }
  return next;
}

export function allCrisesInspected(topology: CitadelTopology): boolean {
  const nodeTargets = topology.nodes.filter((n) => n.crisisTarget);
  const edgeTargets = topology.edges.filter((e) => e.crisisTarget);
  if (nodeTargets.length === 0 && edgeTargets.length === 0) return true;
  return (
    nodeTargets.every((n) => n.inspected) &&
    edgeTargets.every((e) => e.inspected)
  );
}

export function toggleSentinel(
  topology: CitadelTopology,
  kind: SentinelKind,
  defaults?: {
    scope: SentinelScope;
    cadence: SentinelCadence;
    invocation: SentinelInvocation;
  },
): CitadelTopology {
  const next = cloneTopology(topology);
  const existing = next.sentinels.find((s) => s.kind === kind);
  if (existing) {
    existing.enabled = !existing.enabled;
  } else {
    next.sentinels.push({
      id: `sen-${kind}`,
      kind,
      scope: defaults?.scope || "atomic",
      cadence: defaults?.cadence || "triggered",
      invocation: defaults?.invocation || "automated",
      enabled: true,
    });
  }
  return next;
}

export function updateSentinelConfig(
  topology: CitadelTopology,
  kind: SentinelKind,
  patch: Partial<{
    scope: SentinelScope;
    cadence: SentinelCadence;
    invocation: SentinelInvocation;
  }>,
): CitadelTopology {
  const next = cloneTopology(topology);
  const existing = next.sentinels.find((s) => s.kind === kind);
  if (existing) {
    if (patch.scope) existing.scope = patch.scope;
    if (patch.cadence) existing.cadence = patch.cadence;
    if (patch.invocation) existing.invocation = patch.invocation;
  }
  return next;
}

export function adjustNodeAbstractness(
  topology: CitadelTopology,
  nodeId: string,
  delta: number,
): CitadelTopology {
  const next = cloneTopology(topology);
  const node = next.nodes.find((n) => n.id === nodeId);
  if (node) {
    node.abstractness = Number(
      Math.max(0.05, Math.min(0.95, node.abstractness + delta)).toFixed(2),
    );
  }
  return next;
}

export function refactorNodeComplexity(
  topology: CitadelTopology,
  nodeId: string,
): CitadelTopology {
  const next = cloneTopology(topology);
  const node = next.nodes.find((n) => n.id === nodeId);
  if (node) {
    node.cyclomaticComplexity = Math.max(4, node.cyclomaticComplexity - 8);
  }
  return next;
}

export function toggleNodeFeature(
  topology: CitadelTopology,
  nodeId: string,
  feature: "hasSidecar" | "hasAcl" | "hasServiceMesh" | "isSacrificial",
): CitadelTopology {
  const next = cloneTopology(topology);
  const node = next.nodes.find((n) => n.id === nodeId);
  if (node) {
    node[feature] = !node[feature];
  }
  return next;
}

export function purgeNodeAntipattern(
  topology: CitadelTopology,
  nodeId: string,
): CitadelTopology {
  const next = cloneTopology(topology);
  const node = next.nodes.find((n) => n.id === nodeId);
  if (node && node.antipattern !== "none") {
    const old: AntipatternKind = node.antipattern;
    node.antipattern = "none";
    node.health = Math.min(100, node.health + 18);
    if (old === "vendor_king" || old === "leaky_abstraction") {
      node.hasAcl = true;
    }
    if (old === "rdd_bloat") {
      node.cyclomaticComplexity = Math.max(6, node.cyclomaticComplexity - 10);
    }
    if (old === "reporting_on_sor") {
      // Redirect reporting load away from core DB by enabling async event sync
      next.data.dataDuplicationMode = "event_sync";
    }
  }
  return next;
}

export function splitNodeIntoQuantum(
  topology: CitadelTopology,
  nodeId: string,
): CitadelTopology {
  const next = cloneTopology(topology);
  const node = next.nodes.find((n) => n.id === nodeId);
  if (!node) return next;
  const newQuantumId = `q-${node.id}`;
  node.quantumId = newQuantumId;
  if (node.kind === "monolith") {
    node.kind = "service";
  }
  // Convert tight import/contract_strict/shared_db links touching this node into clean CDC/async boundaries
  for (const e of next.edges) {
    if (e.from === nodeId || e.to === nodeId) {
      if (e.kind === "import" || e.kind === "contract_strict") {
        e.kind = "contract_cdc";
        e.connascence = "name";
      } else if (e.kind === "shared_db" && next.data.expandContractStage === "contract") {
        e.kind = "async_event";
        e.connascence = "name";
      }
    }
  }
  return next;
}

export function reassignNodeTeam(
  topology: CitadelTopology,
  nodeId: string,
  teamId: string,
): CitadelTopology {
  const next = cloneTopology(topology);
  const node = next.nodes.find((n) => n.id === nodeId);
  if (node) {
    node.teamId = teamId;
  }
  return next;
}

export function invertEdgeDirection(
  topology: CitadelTopology,
  edgeId: string,
): CitadelTopology {
  const next = cloneTopology(topology);
  const edge = next.edges.find((e) => e.id === edgeId);
  if (edge) {
    const tmp = edge.from;
    edge.from = edge.to;
    edge.to = tmp;
  }
  return next;
}

export function pruneEdge(
  topology: CitadelTopology,
  edgeId: string,
): CitadelTopology {
  const next = cloneTopology(topology);
  next.edges = next.edges.filter((e) => e.id !== edgeId);
  return next;
}

const CONNASCENCE_LADDER: ConnascenceKind[] = [
  "identity",
  "value",
  "timing",
  "execution",
  "algorithm",
  "position",
  "meaning",
  "type",
  "name",
];

export function weakenEdgeCoupling(
  topology: CitadelTopology,
  edgeId: string,
  targetKind?: EdgeKind,
): CitadelTopology {
  const next = cloneTopology(topology);
  const edge = next.edges.find((e) => e.id === edgeId);
  if (!edge) return next;
  if (targetKind) {
    edge.kind = targetKind;
  } else if (edge.kind === "shared_db") {
    edge.kind = "async_event";
  } else if (edge.kind === "contract_strict" || edge.kind === "import") {
    edge.kind = "contract_cdc";
  } else if (edge.kind === "sync_rpc") {
    edge.kind = "async_event";
  }
  const idx = CONNASCENCE_LADDER.indexOf(edge.connascence);
  if (idx >= 0 && idx < CONNASCENCE_LADDER.length - 1) {
    edge.connascence = CONNASCENCE_LADDER[Math.min(CONNASCENCE_LADDER.length - 1, idx + 2)];
  }
  return next;
}

export function toggleArchUnitRule(
  topology: CitadelTopology,
  ruleId: string,
): CitadelTopology {
  const next = cloneTopology(topology);
  const rule = next.archUnitRules.find((r) => r.id === ruleId);
  if (rule) rule.enabled = !rule.enabled;
  return next;
}

export function addArchUnitRule(
  topology: CitadelTopology,
  checkType: ArchUnitCheckType,
  sourceTier: "ui" | "domain" | "infra" | "data",
  targetTier: "ui" | "domain" | "infra" | "data",
  policy: "forbid" | "require" = "forbid",
): CitadelTopology {
  const next = cloneTopology(topology);
  const id = `au-${checkType}-${sourceTier}-${targetTier}`;
  const existing = next.archUnitRules.find((r) => r.id === id);
  if (existing) {
    existing.enabled = true;
    existing.policy = policy;
  } else {
    next.archUnitRules.push({
      id,
      checkType,
      sourceTier,
      targetTier,
      policy,
      enabled: true,
    });
  }
  return next;
}

export function advanceExpandContract(
  topology: CitadelTopology,
  stage: ExpandContractStage,
): CitadelTopology {
  const next = cloneTopology(topology);
  next.data.expandContractStage = stage;
  if (stage === "contract") {
    // Final contract phase cleanly retires legacy shared_db roots into async data sync
    for (const e of next.edges) {
      if (e.kind === "shared_db") {
        e.kind = "async_event";
        e.connascence = "name";
      }
    }
    if (next.data.dataDuplicationMode === "shared_db") {
      next.data.dataDuplicationMode = "event_sync";
    }
  }
  return next;
}

export function updateDataConfig(
  topology: CitadelTopology,
  patch: Partial<{
    hasTwoPhaseCommit: boolean;
    hasTriggersOrStoredProcs: boolean;
    referentialIntegrityMode: ReferentialIntegrityMode;
    dataDuplicationMode: DataDuplicationMode;
    storageModel: StorageModel;
  }>,
): CitadelTopology {
  const next = cloneTopology(topology);
  Object.assign(next.data, patch);
  if (patch.dataDuplicationMode === "data_mesh") {
    for (const n of next.nodes) {
      if (n.layer === "root") {
        n.kind = "data_product";
      }
    }
    for (const e of next.edges) {
      if (e.kind === "shared_db") {
        e.kind = "contract_cdc";
        e.connascence = "name";
      }
    }
  }
  return next;
}

export function updatePipelineConfig(
  topology: CitadelTopology,
  patch: Partial<{
    fanOutParallel: boolean;
    canaryPercent: number;
    governanceMode: GovernanceMode;
    deploymentsPerDay: number;
    internalVersioning: boolean;
    removeNeedlessVariability: boolean;
  }>,
): CitadelTopology {
  const next = cloneTopology(topology);
  Object.assign(next.pipeline, patch);
  return next;
}

export function updateOrgConfig(
  topology: CitadelTopology,
  patch: Partial<{
    teamMode: TeamMode;
    teamSize: number;
    budgetMode: BudgetMode;
    experimentationCulture: boolean;
    strategicDecision: "evolve" | "sacrificial" | "rewrite_mud" | "sunset";
  }>,
): CitadelTopology {
  const next = cloneTopology(topology);
  Object.assign(next.org, patch);
  // Inverse Conway Maneuver: when switching to cross-functional capabilities, align each quantum's teamId
  if (patch.teamMode === "cross_functional_capabilities") {
    for (const n of next.nodes) {
      n.teamId = `squad-${n.quantumId}`;
    }
  } else if (patch.teamMode === "functional_silos") {
    for (const n of next.nodes) {
      n.teamId = `silo-${n.tier}`;
    }
  }
  return next;
}

// ---------- Deterministic Generational Simulation (Beat 3) ----------

function waveMitigationScore(
  wave: StressWave,
  topology: CitadelTopology,
  metrics: ReturnType<typeof computeEngineeringMetrics>,
): { mitigated: boolean; reason: BilingualText; damageNodes: string[] } {
  const allMid = topology.nodes.filter((n) => n.layer === "mid").map((n) => n.id);
  const rootNodes = topology.nodes.filter((n) => n.layer === "root").map((n) => n.id);
  const fallbackTargets = allMid.length > 0 ? allMid.slice(0, 2) : topology.nodes.slice(0, 1).map((n) => n.id);

  switch (wave.kind) {
    case "feature_mutation": {
      const hasCycleProtection =
        metrics.cycles.length === 0 &&
        (hasSentinel(topology, "cycle_guard") ||
          hasSentinel(topology, "archunit_pkg") ||
          hasSentinel(topology, "archunit_layer"));
      const distanceCap = hasSentinel(topology, "main_sequence_guard") ? 0.42 : 0.58;
      const cleanCoupling = metrics.avgDistance <= distanceCap && metrics.archUnitViolations.length === 0;
      const mitigated = hasCycleProtection && cleanCoupling;
      return {
        mitigated,
        reason: mitigated
          ? {
              zh: "适应度函数拦截了违规依赖变更，核心组件结构保持健康。",
              en: "Fitness functions intercepted illegal dependency drift; core architecture stays healthy.",
            }
          : {
              zh: "缺少适应度函数或存在循环/高距离耦合，业务迭代引发架构退化！",
              en: "Missing fitness functions or cyclic/high-distance coupling caused architectural erosion!",
            },
        damageNodes: metrics.cycles.length > 0 ? metrics.cycles[0] : fallbackTargets,
      };
    }

    case "rating_v2_rollout": {
      const mitigated =
        (topology.pipeline.fanOutParallel || topology.pipeline.internalVersioning || hasSentinel(topology, "cdc_contract")) &&
        topology.pipeline.governanceMode !== "manual_board" &&
        metrics.cycles.length === 0;
      return {
        mitigated,
        reason: mitigated
          ? {
              zh: "多版本并存与消费者驱动契约护航，新评分服务平滑上线零停机。",
              en: "Side-by-side versioning & CDC contracts rolled out the upgraded service with zero downtime.",
            }
          : {
              zh: "契约断裂或人工审批阻塞导致版本切换引发消费方连环报错！",
              en: "Broken contracts or manual governance bottlenecks triggered cascading consumer failures!",
            },
        damageNodes: fallbackTargets,
      };
    }

    case "deploy_flood_60x": {
      const mitigated =
        topology.pipeline.fanOutParallel &&
        topology.pipeline.governanceMode === "just_enough_checklist" &&
        (hasSentinel(topology, "fidelity_check") || hasSentinel(topology, "canary_load")) &&
        metrics.cycles.length === 0;
      return {
        mitigated,
        reason: mitigated
          ? {
              zh: "并行流水线、保真度适应度函数与自动化清单治理顶住日均 60 次高频部署重构！",
              en: "Parallel pipelines, fidelity checks & checklist governance sustained 60 deploys/day during restructuring!",
            }
          : {
              zh: "日均 60 次部署洪流冲垮脆弱流水线——需要并行扇出、保真度函数与轻量化自动治理。",
              en: "60x/day deployment flood overwhelmed fragile pipelines — needs fan-out, fidelity checks & automated governance.",
            },
        damageNodes: fallbackTargets,
      };
    }

    case "traffic_10x": {
      const hasMeshOrAsync =
        topology.edges.some((e) => e.kind === "async_event" || e.kind === "mesh_link") ||
        topology.nodes.some((n) => n.hasSidecar || n.hasServiceMesh);
      const mitigated =
        (hasSentinel(topology, "availability_probe") ||
          hasSentinel(topology, "canary_load") ||
          hasSentinel(topology, "concurrency_probe") ||
          hasSentinel(topology, "chaos_monkey") ||
          (hasSentinel(topology, "fidelity_check") && !topology.data.hasTwoPhaseCommit)) &&
        (hasMeshOrAsync || topology.pipeline.canaryPercent >= 10) &&
        !topology.nodes.some((n) => n.antipattern === "reporting_on_sor");
      return {
        mitigated,
        reason: mitigated
          ? {
              zh: "金丝雀弹性扩容与异步事件 / Service Mesh 吸收了 10× 流量高峰！",
              en: "Canary elasticity & async events / Service Mesh absorbed the 10x traffic surge!",
            }
          : {
              zh: "10× 峰值流量击穿同步调用链或核心库报表热点，服务出现雪崩延迟！",
              en: "10x surge saturated synchronous chains or SoR reporting hotspots, causing cascading latency!",
            },
        damageNodes: fallbackTargets,
      };
    }

    case "schema_change": {
      const noShared = topology.edges.every((e) => e.kind !== "shared_db");
      const migrated =
        topology.data.expandContractStage === "contract" ||
        (noShared && !topology.data.hasTwoPhaseCommit && !topology.data.hasTriggersOrStoredProcs);
      return {
        mitigated: migrated,
        reason: migrated
          ? {
              zh: "Expand/Contract 数据库迁移与事件同步完成零停机 Schema 演进，共享库已解耦！",
              en: "Expand/Contract database refactoring & event sync achieved zero-downtime data evolution!",
            }
          : {
              zh: "共享数据库、2PC 分布式锁或遗留触发器导致 Schema 变更锁死多个服务！",
              en: "Shared database coupling, 2PC locks, or legacy triggers froze multiple services on schema change!",
            },
        damageNodes: rootNodes.length > 0 ? rootNodes : fallbackTargets,
      };
    }

    case "library_break": {
      const aclCount = topology.nodes.filter((n) => n.hasAcl).length;
      const mitigated =
        (aclCount > 0 || topology.pipeline.removeNeedlessVariability) &&
        (hasSentinel(topology, "oss_legality") || hasSentinel(topology, "security_zeroday") || hasSentinel(topology, "archunit_pkg")) &&
        metrics.activeAntipatterns === 0;
      return {
        mitigated,
        reason: mitigated
          ? {
              zh: "防腐层（ACL）与外部依赖检查隔离了框架破坏性升级！",
              en: "Anticorruption Layers (ACL) and dependency fitness functions isolated the breaking upgrade!",
            }
          : {
              zh: "外部库与漏水抽象直接穿透领域核心，引发大面积编译与运行故障！",
              en: "External breaking changes pierced leaky abstractions directly into core domain services!",
            },
        damageNodes: fallbackTargets,
      };
    }

    case "vendor_lockin": {
      const mitigated =
        metrics.activeAntipatterns === 0 &&
        topology.nodes.some((n) => n.hasAcl || n.isSacrificial) &&
        topology.pipeline.governanceMode !== "manual_board";
      return {
        mitigated,
        reason: mitigated
          ? {
              zh: "技术反模式已消除，Vendor King 依赖被防腐层隔离，架构恢复可逆退出能力！",
              en: "Antipatterns removed; Vendor King isolated behind ACL with reversible exit options!",
            }
          : {
              zh: "架构反模式（Vendor King / 最后 10% 陷阱 / 漏水抽象）锁死了演进路线！",
              en: "Antipatterns (Vendor King / Last 10% Trap / leaky abstractions) locked evolution!",
            },
        damageNodes: topology.nodes.filter((n) => n.antipattern !== "none").map((n) => n.id),
      };
    }

    case "zero_day_cve": {
      const mitigated =
        hasSentinel(topology, "security_zeroday") &&
        topology.pipeline.fanOutParallel &&
        metrics.quantumCount >= 2;
      return {
        mitigated,
        reason: mitigated
          ? {
              zh: "企业级零日漏洞适应度函数在流水线自动阻断受染依赖，各量子独立完成快速修补！",
              en: "Enterprise zero-day fitness function halted vulnerable builds across all quanta for rapid remediation!",
            }
          : {
              zh: "零日安全漏洞穿透无防备的构建流水线，多个服务暴露在 CVE 风险下！",
              en: "Zero-day CVE penetrated unprotected pipelines, exposing multiple services!",
            },
        damageNodes: fallbackTargets,
      };
    }

    case "org_growth": {
      const mitigated =
        topology.org.teamMode === "cross_functional_capabilities" &&
        topology.org.teamSize <= 9 &&
        topology.org.budgetMode === "product_continuous" &&
        metrics.conwayMisalignment <= 25;
      return {
        mitigated,
        reason: mitigated
          ? {
              zh: "逆康威跨职能小队、两张披萨规模与产品制保育预算让组织与量子拓扑完美同频！",
              en: "Inverse Conway cross-functional squads, Two-Pizza sizing & product funding aligned org with quanta!",
            }
          : {
              zh: "职能孤岛与过重团队沟通开销触发康威定律反噬，架构再次长出僵化跨区连线！",
              en: "Functional silos & oversized communication graphs triggered Conway's Law coupling backlash!",
            },
        damageNodes: fallbackTargets,
      };
    }

    case "ultimate_storm": {
      const smartBoundary =
        topology.org.strategicDecision === "evolve" ||
        topology.org.strategicDecision === "sacrificial" ||
        topology.org.strategicDecision === "rewrite_mud";
      const mitigated =
        metrics.cycles.length === 0 &&
        metrics.activeAntipatterns === 0 &&
        metrics.quantumCount >= 3 &&
        hasSentinel(topology, "security_zeroday") &&
        hasSentinel(topology, "ai_generative") &&
        topology.org.teamMode === "cross_functional_capabilities" &&
        topology.org.budgetMode === "product_continuous" &&
        smartBoundary;
      return {
        mitigated,
        reason: mitigated
          ? {
              zh: "六维终极压测通过！你的架构凭借 AI 生成式适应度函数、独立量子与逆康威产品团队实现持续演化。",
              en: "Six-dimension Ultimate Test passed! Your architecture thrives via AI fitness functions, independent quanta & Inverse Conway teams.",
            }
          : {
              zh: "终极六维压测暴露了短板——需同时满足零环、零反模式、3+ 独立量子、安全+AI 适应度函数、跨职能产品团队与清晰演化战略！",
              en: "Ultimate 6D test exposed gaps — requires zero cycles/antipatterns, 3+ quanta, security+AI fitness functions, cross-functional product teams & clear strategy!",
            },
        damageNodes: fallbackTargets,
      };
    }
  }
}

export function checkGoal(
  goal: ScenarioGoal,
  topology: CitadelTopology,
  metrics: ReturnType<typeof computeEngineeringMetrics>,
  dims: SixDimensions,
): BilingualText[] {
  const unmet: BilingualText[] = [];
  if (goal.minDimensions) {
    const labels: Record<keyof SixDimensions, BilingualText> = {
      evolvability: { zh: "可演化性", en: "Evolvability" },
      cycleTime: { zh: "发布速度", en: "Cycle Time" },
      resiliency: { zh: "韧性可用性", en: "Resiliency" },
      performance: { zh: "性能吞吐", en: "Performance" },
      security: { zh: "安全合规", en: "Security" },
      cognitiveBudget: { zh: "心智与预算", en: "Cognitive & Budget" },
    };
    for (const key of Object.keys(goal.minDimensions) as Array<keyof SixDimensions>) {
      const req = goal.minDimensions[key];
      if (req !== undefined && dims[key] < req) {
        unmet.push({
          zh: `${labels[key].zh}需 ≥ ${req}（当前 ${dims[key]}）`,
          en: `${labels[key].en} must be >= ${req} (now ${dims[key]})`,
        });
      }
    }
  }
  if (goal.maxCycles !== undefined && metrics.cycles.length > goal.maxCycles) {
    unmet.push({
      zh: `循环依赖环需 ≤ ${goal.maxCycles}（当前 ${metrics.cycles.length}）`,
      en: `Dependency cycles must be <= ${goal.maxCycles} (now ${metrics.cycles.length})`,
    });
  }
  if (goal.minQuanta !== undefined && metrics.quantumCount < goal.minQuanta) {
    unmet.push({
      zh: `独立架构量子数需 ≥ ${goal.minQuanta}（当前 ${metrics.quantumCount}）`,
      en: `Architectural quanta must be >= ${goal.minQuanta} (now ${metrics.quantumCount})`,
    });
  }
  if (goal.maxAvgDistance !== undefined && metrics.avgDistance > goal.maxAvgDistance) {
    unmet.push({
      zh: `主序列平均距离 D 需 ≤ ${goal.maxAvgDistance}（当前 ${metrics.avgDistance}）`,
      en: `Avg Distance from Main Sequence must be <= ${goal.maxAvgDistance} (now ${metrics.avgDistance})`,
    });
  }
  if (
    goal.maxArchUnitViolations !== undefined &&
    metrics.archUnitViolations.length > goal.maxArchUnitViolations
  ) {
    unmet.push({
      zh: `ArchUnit 违规数需 ≤ ${goal.maxArchUnitViolations}（当前 ${metrics.archUnitViolations.length}）`,
      en: `ArchUnit violations must be <= ${goal.maxArchUnitViolations} (now ${metrics.archUnitViolations.length})`,
    });
  }
  if (
    goal.maxAntipatterns !== undefined &&
    metrics.activeAntipatterns > goal.maxAntipatterns
  ) {
    unmet.push({
      zh: `残留反模式需 ≤ ${goal.maxAntipatterns}（当前 ${metrics.activeAntipatterns}）`,
      en: `Active antipatterns must be <= ${goal.maxAntipatterns} (now ${metrics.activeAntipatterns})`,
    });
  }
  if (
    goal.requireExpandContract &&
    topology.data.expandContractStage !== goal.requireExpandContract
  ) {
    unmet.push({
      zh: `Expand/Contract 数据库迁移需完成至 ${goal.requireExpandContract.toUpperCase()}`,
      en: `Expand/Contract migration must reach ${goal.requireExpandContract.toUpperCase()}`,
    });
  }
  if (
    goal.requireCrossFunctional &&
    topology.org.teamMode !== "cross_functional_capabilities"
  ) {
    unmet.push({
      zh: "需切换为按业务能力划分的跨职能团队（逆康威运动）",
      en: "Must adopt Cross-Functional Business Capability teams (Inverse Conway)",
    });
  }
  if (
    goal.requireProductBudget &&
    topology.org.budgetMode !== "product_continuous"
  ) {
    unmet.push({
      zh: "CFO 预算需切换为持续产品制模式",
      en: "CFO budget must shift to Continuous Product funding",
    });
  }
  if (goal.requireSentinels) {
    for (const sk of goal.requireSentinels) {
      if (!hasSentinel(topology, sk)) {
        unmet.push({
          zh: `需启用适应度函数：${sk}`,
          en: `Required fitness function disabled: ${sk}`,
        });
      }
    }
  }
  if (goal.requireZero2PC && topology.data.hasTwoPhaseCommit) {
    unmet.push({
      zh: "需移除两阶段提交（2PC）分布式事务锁",
      en: "Must eliminate Two-Phase Commit (2PC) distributed locks",
    });
  }
  if (goal.requireNoTriggers && topology.data.hasTriggersOrStoredProcs) {
    unmet.push({
      zh: "需剥离数据库触发器与存储过程",
      en: "Must extract database triggers & stored procedures",
    });
  }
  if (
    goal.requireNoSharedDb &&
    topology.edges.some((e) => e.kind === "shared_db")
  ) {
    unmet.push({
      zh: "需彻底解耦所有共享数据库（shared_db）连接",
      en: "Must decouple all shared_db database links",
    });
  }
  if (
    goal.requireGovernanceMode &&
    topology.pipeline.governanceMode !== goal.requireGovernanceMode
  ) {
    unmet.push({
      zh: `治理模式需设为“恰到好处的自动化清单”`,
      en: `Governance mode must be set to "Just Enough" Automated Checklist`,
    });
  }
  if (
    goal.requireStrategicDecision &&
    topology.org.strategicDecision !== goal.requireStrategicDecision
  ) {
    unmet.push({
      zh: `需明确终极演化战略判定（${goal.requireStrategicDecision}）`,
      en: `Must select strategic evolution decision (${goal.requireStrategicDecision})`,
    });
  }
  return unmet;
}

export function simulateEra(
  scenario: ScenarioDefinition,
  editedTopology: CitadelTopology,
  debtPenalty = 0,
): SimulationReport {
  const rng = createRng(scenario.seed);
  const beforeMetrics = computeEngineeringMetrics(scenario.initialCitadel);
  const before = computeSixDimensions(scenario.initialCitadel, beforeMetrics, debtPenalty);

  const working = cloneTopology(editedTopology);
  const afterMetrics = computeEngineeringMetrics(working);
  const baseAfter = computeSixDimensions(working, afterMetrics, debtPenalty);

  const nodeHealth: Record<string, number> = {};
  for (const n of working.nodes) {
    nodeHealth[n.id] = n.health;
  }

  const frames: SimulationFrame[] = [];
  let interceptedCount = 0;
  let corruptionEvents = 0;
  const liveDims: SixDimensions = { ...baseAfter };

  for (let waveIdx = 0; waveIdx < scenario.stressWaves.length; waveIdx += 1) {
    const wave = scenario.stressWaves[waveIdx];
    const outcome = waveMitigationScore(wave, working, afterMetrics);
    const pulses: SimulationPulse[] = [];

    if (outcome.mitigated) {
      interceptedCount += 1;
      for (const node of working.nodes) {
        nodeHealth[node.id] = Math.min(100, (nodeHealth[node.id] || 75) + 4);
      }
      for (const e of working.edges.slice(0, 6)) {
        pulses.push({
          fromId: e.from,
          toId: e.to,
          kind: e.kind === "async_event" ? "data_sync" : "intercept",
        });
      }
      if (pulses.length === 0 && working.nodes.length > 0) {
        pulses.push({
          fromId: working.nodes[0].id,
          toId: working.nodes[0].id,
          kind: "intercept",
        });
      }
      // Small deterministic reward for surviving high-intensity waves
      const bonus = Math.min(5, wave.intensity + Math.floor(rng.next() * 2));
      liveDims.evolvability = Math.min(100, liveDims.evolvability + Math.ceil(bonus / 2));
      liveDims.resiliency = Math.min(100, liveDims.resiliency + Math.ceil(bonus / 2));
    } else {
      corruptionEvents += 1;
      const dmg = 10 + wave.intensity * 4;
      const affected =
        outcome.damageNodes.length > 0
          ? outcome.damageNodes
          : working.nodes.slice(0, 2).map((n) => n.id);
      for (const nid of affected) {
        nodeHealth[nid] = Math.max(12, (nodeHealth[nid] || 70) - dmg);
      }
      for (const e of working.edges.slice(0, 6)) {
        pulses.push({
          fromId: e.from,
          toId: e.to,
          kind: affected.includes(e.to) || affected.includes(e.from) ? "corruption" : "mutation",
        });
      }
      liveDims.evolvability = Math.max(8, liveDims.evolvability - Math.round(dmg * 0.45));
      liveDims.resiliency = Math.max(8, liveDims.resiliency - Math.round(dmg * 0.5));
      liveDims.cycleTime = Math.max(8, liveDims.cycleTime - Math.round(dmg * 0.35));
      if (wave.kind === "zero_day_cve" || wave.kind === "library_break") {
        liveDims.security = Math.max(8, liveDims.security - Math.round(dmg * 0.65));
      }
      if (wave.kind === "traffic_10x") {
        liveDims.performance = Math.max(8, liveDims.performance - Math.round(dmg * 0.6));
      }
      if (wave.kind === "org_growth") {
        liveDims.cognitiveBudget = Math.max(8, liveDims.cognitiveBudget - Math.round(dmg * 0.55));
      }
    }

    frames.push({
      tick: waveIdx + 1,
      waveId: wave.id,
      waveKind: wave.kind,
      summary: outcome.reason,
      pulses,
      nodeHealth: { ...nodeHealth },
      intercepted: interceptedCount,
      corrupted: corruptionEvents,
      dimensions: { ...liveDims },
    });
  }

  const passViolations = checkGoal(scenario.passGoal, working, afterMetrics, liveDims);
  const masteryViolations = checkGoal(scenario.masteryGoal, working, afterMetrics, liveDims);

  // Must survive at least half the waves (and zero corruption for mastery)
  const passed = passViolations.length === 0 && corruptionEvents === 0;
  const mastery = passed && masteryViolations.length === 0;

  // Cross-chapter persistent debt: shortcuts (passing without mastery or leaving shared DB / antipatterns)
  let debtDelta = 0;
  let debtReason: BilingualText | undefined;
  if (passed && !mastery) {
    debtDelta = 4;
    debtReason = {
      zh: `在 ${scenario.id} 中采取了折中捷径（未达大师标准），在主城留下轻度演化技术债。`,
      en: `Shortcut taken in ${scenario.id} (passed without mastery), adding mild evolutionary debt.`,
    };
  } else if (mastery && debtPenalty > 0) {
    debtDelta = -6; // Refactoring cleanly pays down historical debt!
    debtReason = {
      zh: `${scenario.id} 以大师标准完成重构，成功清偿历史演化债！`,
      en: `Mastery refactor in ${scenario.id} paid down historical evolutionary debt!`,
    };
  }

  return {
    seed: scenario.seed,
    before,
    after: liveDims,
    beforeMetrics,
    afterMetrics,
    frames,
    interceptedCount,
    corruptionEvents,
    violations: passViolations,
    passed,
    mastery,
    debtDelta,
    debtReason,
  };
}

export function createInitialSave(): SaveData {
  return {
    version: 2,
    lang: "zh",
    viewMode: "2.5d",
    musicVolume: 0.35,
    sfxVolume: 0.65,
    muted: false,
    currentScenarioId: "CH1",
    currentYear: 2016,
    researchPoints: 2,
    unlockedTechs: [],
    builtWonders: [],
    empireTopology: null,
    empireChapterReached: 1,
    chronicle: [],
    completedScenarios: [],
    masteredScenarios: [],
    inspectedFigures: [],
    inspectedSections: [],
    persistentDimensions: {
      evolvability: 64,
      cycleTime: 66,
      resiliency: 60,
      performance: 70,
      security: 56,
      cognitiveBudget: 68,
    },
    debtLedger: [],
    totalGenerationsSimulated: 0,
  };
}

export function totalDebtPenalty(save: SaveData): number {
  return Math.min(
    30,
    save.debtLedger.reduce((sum, entry) => sum + entry.severity, 0),
  );
}

export function deployReportToCitadel(
  save: SaveData,
  scenario: ScenarioDefinition,
  report: SimulationReport,
  liveTopology?: CitadelTopology,
): SaveData {
  const next: SaveData = JSON.parse(JSON.stringify(save)) as SaveData;
  next.totalGenerationsSimulated += report.frames.length;

  const firstClear = report.passed && !next.completedScenarios.includes(scenario.id);
  if (firstClear) {
    next.completedScenarios.push(scenario.id);
    if (scenario.chapterNumber > 0) {
      next.researchPoints += scenario.rewardRp;
    }
  }
  if (report.mastery && !next.masteredScenarios.includes(scenario.id)) {
    next.masteredScenarios.push(scenario.id);
  }

  // Persist the player's actual living empire architecture & build the era's Wonder!
  if (scenario.chapterNumber > 0 && liveTopology) {
    next.empireTopology = cloneTopology(liveTopology);
    next.empireChapterReached = Math.max(next.empireChapterReached, scenario.chapterNumber);
    next.currentYear = Math.max(next.currentYear, scenario.year);
  }
  if (report.passed && scenario.chapterNumber > 0 && !next.builtWonders.includes(scenario.wonder.id)) {
    next.builtWonders.push(scenario.wonder.id);
  }
  if (report.passed && scenario.chapterNumber > 0) {
    next.chronicle = next.chronicle.filter((c) => c.chapterId !== scenario.id);
    next.chronicle.push({
      chapterId: scenario.id,
      year: scenario.year,
      title: scenario.title,
      wonderName: scenario.wonder.name,
      mastery: report.mastery,
      quantaCount: report.afterMetrics.quantumCount,
      evolvability: report.after.evolvability,
    });
    next.chronicle.sort((a, b) => a.year - b.year);
  }

  // Blend persistent Citadel dimensions smoothly with the newly deployed era
  const blend = (prev: number, cur: number) => Math.round(prev * 0.45 + cur * 0.55);
  next.persistentDimensions = {
    evolvability: blend(next.persistentDimensions.evolvability, report.after.evolvability),
    cycleTime: blend(next.persistentDimensions.cycleTime, report.after.cycleTime),
    resiliency: blend(next.persistentDimensions.resiliency, report.after.resiliency),
    performance: blend(next.persistentDimensions.performance, report.after.performance),
    security: blend(next.persistentDimensions.security, report.after.security),
    cognitiveBudget: blend(next.persistentDimensions.cognitiveBudget, report.after.cognitiveBudget),
  };

  if (report.debtDelta > 0 && report.debtReason) {
    next.debtLedger = next.debtLedger.filter((d) => d.scenarioId !== scenario.id);
    next.debtLedger.push({
      scenarioId: scenario.id,
      severity: report.debtDelta,
      label: report.debtReason,
    });
  } else if (report.mastery) {
    next.debtLedger = next.debtLedger.filter((d) => d.scenarioId !== scenario.id);
    if (report.debtDelta < 0 && next.debtLedger.length > 0) {
      next.debtLedger[0].severity = Math.max(0, next.debtLedger[0].severity - 3);
      next.debtLedger = next.debtLedger.filter((d) => d.severity > 0);
    }
  }
  return next;
}

// Painless Citadel Refactor action: eliminates accrued debt entries when player returns to clean up
export function refactorCitadelDebt(save: SaveData, scenarioId?: string): SaveData {
  const next: SaveData = JSON.parse(JSON.stringify(save)) as SaveData;
  if (scenarioId) {
    next.debtLedger = next.debtLedger.filter((d) => d.scenarioId !== scenarioId);
  } else {
    next.debtLedger = [];
  }
  next.persistentDimensions.evolvability = Math.min(100, next.persistentDimensions.evolvability + 8);
  next.persistentDimensions.cycleTime = Math.min(100, next.persistentDimensions.cycleTime + 6);
  return next;
}

// Helper for finding a clean node by id
export function findNode(topology: CitadelTopology, id: string | null): CitadelNode | undefined {
  if (!id) return undefined;
  return topology.nodes.find((n) => n.id === id);
}
