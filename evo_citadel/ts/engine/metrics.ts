// Pure engineering metrics calculator for EvoCitadel:
// - Tarjan strongly connected components (cycle detection)
// - Ca / Ce / Instability / Abstractness / Distance from Main Sequence & Zones
// - Dependency Structure Matrix (DSM)
// - Architectural Quanta (static coupling union-find)
// - Connascence strength & locality scoring
// - ArchUnit 5-category structural rule verification
// - Conway's Law team-to-quantum coupling analysis
// - 6-Dimension System-Wide Fitness calculation with real architectural trade-offs

import type {
  CitadelTopology,
  ConnascenceKind,
  EngineeringMetrics,
  NodeCouplingMetric,
  SentinelKind,
  SixDimensions,
} from "../types";

export const CONNASCENCE_WEIGHT: Record<ConnascenceKind, number> = {
  name: 1,
  type: 2,
  meaning: 3,
  position: 4,
  algorithm: 5,
  execution: 7,
  timing: 8,
  value: 9,
  identity: 10,
};

function clamp(v: number, lo = 0, hi = 100): number {
  return Math.max(lo, Math.min(hi, Math.round(v)));
}

export function detectCycles(topology: CitadelTopology): string[][] {
  const ids = topology.nodes.map((n) => n.id);
  const adj = new Map<string, string[]>();
  for (const id of ids) adj.set(id, []);
  for (const edge of topology.edges) {
    if (edge.kind === "async_event" || edge.kind === "mesh_link") continue;
    const list = adj.get(edge.from);
    if (list && adj.has(edge.to)) {
      list.push(edge.to);
    }
  }

  let index = 0;
  const indices = new Map<string, number>();
  const lowlink = new Map<string, number>();
  const onStack = new Set<string>();
  const stack: string[] = [];
  const cycles: string[][] = [];

  function strongConnect(v: string): void {
    indices.set(v, index);
    lowlink.set(v, index);
    index += 1;
    stack.push(v);
    onStack.add(v);

    for (const w of adj.get(v) || []) {
      if (!indices.has(w)) {
        strongConnect(w);
        lowlink.set(v, Math.min(lowlink.get(v)!, lowlink.get(w)!));
      } else if (onStack.has(w)) {
        lowlink.set(v, Math.min(lowlink.get(v)!, indices.get(w)!));
      }
    }

    if (lowlink.get(v) === indices.get(v)) {
      const scc: string[] = [];
      let w = "";
      do {
        w = stack.pop()!;
        onStack.delete(w);
        scc.push(w);
      } while (w !== v);
      if (scc.length > 1) {
        cycles.push(scc.sort());
      } else if (scc.length === 1 && (adj.get(v) || []).includes(v)) {
        cycles.push(scc);
      }
    }
  }

  for (const id of ids) {
    if (!indices.has(id)) {
      strongConnect(id);
    }
  }
  return cycles;
}

export function computeCouplingMetrics(topology: CitadelTopology): {
  coupling: NodeCouplingMetric[];
  avgDistance: number;
  dsm: { nodeIds: string[]; matrix: number[][] };
} {
  const nodeIds = topology.nodes.map((n) => n.id);
  const idxMap = new Map<string, number>();
  for (let i = 0; i < nodeIds.length; i += 1) {
    idxMap.set(nodeIds[i], i);
  }
  const matrix = nodeIds.map(() => nodeIds.map(() => 0));

  const caMap = new Map<string, number>();
  const ceMap = new Map<string, number>();
  for (const id of nodeIds) {
    caMap.set(id, 0);
    ceMap.set(id, 0);
  }

  for (const e of topology.edges) {
    const fi = idxMap.get(e.from);
    const ti = idxMap.get(e.to);
    if (fi === undefined || ti === undefined) continue;
    const weight = e.kind === "async_event" || e.kind === "contract_cdc" ? 1 : 2;
    matrix[fi][ti] += weight;
    ceMap.set(e.from, (ceMap.get(e.from) || 0) + 1);
    caMap.set(e.to, (caMap.get(e.to) || 0) + 1);
  }

  const coupling: NodeCouplingMetric[] = topology.nodes.map((node) => {
    const ca = caMap.get(node.id) || 0;
    const ce = ceMap.get(node.id) || 0;
    const total = ca + ce;
    const instability = total === 0 ? 0.5 : ce / total;
    const abstractness = Math.max(0, Math.min(1, node.abstractness));
    const distance = Math.abs(abstractness + instability - 1);
    let zone: NodeCouplingMetric["zone"] = "main_sequence";
    if (abstractness < 0.35 && instability < 0.35 && distance > 0.35) {
      zone = "zone_of_pain";
    } else if (abstractness > 0.65 && instability > 0.65 && distance > 0.35) {
      zone = "zone_of_uselessness";
    }
    return {
      nodeId: node.id,
      ca,
      ce,
      instability: Number(instability.toFixed(2)),
      abstractness: Number(abstractness.toFixed(2)),
      distance: Number(distance.toFixed(2)),
      zone,
    };
  });

  const avgDistance =
    coupling.length === 0
      ? 0
      : Number(
          (coupling.reduce((sum, m) => sum + m.distance, 0) / coupling.length).toFixed(2),
        );

  return { coupling, avgDistance, dsm: { nodeIds, matrix } };
}

export function computeArchitecturalQuanta(topology: CitadelTopology): {
  quantumCount: number;
  quantaGroups: string[][];
} {
  const parent = new Map<string, string>();
  for (const n of topology.nodes) parent.set(n.id, n.id);

  function find(x: string): string {
    let cur = x;
    while (parent.get(cur) !== cur) {
      cur = parent.get(cur)!;
    }
    return cur;
  }

  function union(a: string, b: string): void {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent.set(ra, rb);
  }

  // Nodes explicitly sharing the same quantumId stay in the same quantum
  const byQuantum = new Map<string, string[]>();
  for (const n of topology.nodes) {
    const list = byQuantum.get(n.quantumId) || [];
    list.push(n.id);
    byQuantum.set(n.quantumId, list);
  }
  for (const group of byQuantum.values()) {
    for (let i = 1; i < group.length; i += 1) {
      union(group[0], group[i]);
    }
  }

  // Static coupling collapses separate services into a single architectural quantum (Ch5 Figs 5-2..5-9):
  // - shared_db roots fuse every connected service into one quantum
  // - import edges without ACL fuse modules
  // - monolithic UI tightly coupled via contract_strict/sync_rpc collapses quanta if node kind is monolith
  const nodeMap = new Map(topology.nodes.map((n) => [n.id, n]));
  for (const e of topology.edges) {
    const a = nodeMap.get(e.from);
    const b = nodeMap.get(e.to);
    if (!a || !b) continue;
    if (e.kind === "shared_db") {
      union(a.id, b.id);
    } else if (e.kind === "import" && !a.hasAcl && !b.hasAcl) {
      union(a.id, b.id);
    } else if (
      (a.kind === "monolith" || b.kind === "monolith") &&
      (e.kind === "sync_rpc" || e.kind === "contract_strict")
    ) {
      union(a.id, b.id);
    }
  }

  const buckets = new Map<string, string[]>();
  for (const n of topology.nodes) {
    const root = find(n.id);
    const arr = buckets.get(root) || [];
    arr.push(n.id);
    buckets.set(root, arr);
  }

  const quantaGroups = Array.from(buckets.values()).map((g) => g.sort());
  return { quantumCount: quantaGroups.length, quantaGroups };
}

export function computeConnascenceScore(topology: CitadelTopology): number {
  const nodeMap = new Map(topology.nodes.map((n) => [n.id, n]));
  let score = 0;
  for (const e of topology.edges) {
    const a = nodeMap.get(e.from);
    const b = nodeMap.get(e.to);
    if (!a || !b) continue;
    let base = CONNASCENCE_WEIGHT[e.connascence] || 2;
    const crossQuantum = a.quantumId !== b.quantumId;
    // Crossing bounded-context / quantum boundaries amplifies connascence cost (Ch5 Fig 5-1)
    if (crossQuantum) base *= 1.65;
    if (e.kind === "shared_db") base += 6;
    if (e.kind === "contract_strict") base += 3;
    if (e.kind === "async_event" || e.kind === "contract_cdc") base *= 0.55;
    if (e.kind === "mesh_link") base *= 0.4;
    if (a.hasAcl || b.hasAcl) base *= 0.72;
    score += base;
  }
  return Math.round(score);
}

export function evaluateArchUnitRules(topology: CitadelTopology): string[] {
  const nodeMap = new Map(topology.nodes.map((n) => [n.id, n]));
  const violations: string[] = [];

  for (const rule of topology.archUnitRules) {
    if (!rule.enabled) continue;
    if (rule.policy === "forbid") {
      for (const e of topology.edges) {
        const a = nodeMap.get(e.from);
        const b = nodeMap.get(e.to);
        if (!a || !b) continue;
        if (a.tier === rule.sourceTier && b.tier === rule.targetTier) {
          if (e.kind === "async_event" || e.kind === "contract_cdc") continue;
          if (a.hasAcl || b.hasAcl) continue;
          violations.push(
            `[${rule.checkType}] ${a.id} (${a.tier}) -> ${b.id} (${b.tier}) violates forbid rule`,
          );
        }
      }
    } else if (rule.policy === "require") {
      const matchingSources = topology.nodes.filter((n) => n.tier === rule.sourceTier);
      for (const src of matchingSources) {
        const hasValidTarget = topology.edges.some((e) => {
          const dst = nodeMap.get(e.to);
          return e.from === src.id && dst && dst.tier === rule.targetTier;
        });
        if (!hasValidTarget && rule.checkType === "annotation" && src.abstractness < 0.35) {
          violations.push(
            `[${rule.checkType}] ${src.id} missing required governed contract to ${rule.targetTier}`,
          );
        }
      }
    }
  }
  return violations;
}

export function computeConwayMisalignment(
  topology: CitadelTopology,
  quantaGroups: string[][],
): number {
  let score = 0;
  // Functional silos fight microservices/quanta boundaries (Ch9 Figs 9-1..9-3)
  if (topology.org.teamMode === "functional_silos") {
    score += 28 + Math.min(30, quantaGroups.length * 6);
  } else {
    // Check if nodes in the same quantum are split across many different teams
    const nodeMap = new Map(topology.nodes.map((n) => [n.id, n]));
    for (const q of quantaGroups) {
      const teams = new Set(q.map((id) => nodeMap.get(id)?.teamId || "t1"));
      if (teams.size > 1) score += (teams.size - 1) * 10;
    }
  }
  // Excessive team size spikes communication lines N*(N-1)/2 (Ch9 Fig 9-4 & Two Pizza sidebar)
  if (topology.org.teamSize > 9) {
    score += Math.min(35, (topology.org.teamSize - 9) * 3.2);
  }
  // Project budgeting encourages short-term hacking over continuous evolution (Ch9 CFO section)
  if (topology.org.budgetMode === "project_annual") {
    score += 14;
  }
  if (!topology.org.experimentationCulture) {
    score += 8;
  }
  return clamp(score, 0, 100);
}

export function computeEngineeringMetrics(topology: CitadelTopology): EngineeringMetrics {
  const cycles = detectCycles(topology);
  const { coupling, avgDistance, dsm } = computeCouplingMetrics(topology);
  const { quantumCount, quantaGroups } = computeArchitecturalQuanta(topology);
  const connascenceScore = computeConnascenceScore(topology);
  const archUnitViolations = evaluateArchUnitRules(topology);
  const conwayMisalignment = computeConwayMisalignment(topology, quantaGroups);
  const maxCyclomatic = topology.nodes.reduce(
    (m, n) => Math.max(m, n.cyclomaticComplexity),
    0,
  );
  const activeAntipatterns = topology.nodes.filter((n) => n.antipattern !== "none").length;

  return {
    cycles,
    coupling,
    avgDistance,
    maxCyclomatic,
    quantumCount,
    quantaGroups,
    connascenceScore,
    archUnitViolations,
    conwayMisalignment,
    activeAntipatterns,
    dsm,
  };
}

export function hasSentinel(topology: CitadelTopology, kind: SentinelKind): boolean {
  return topology.sentinels.some((s) => s.kind === kind && s.enabled);
}

export function computeSixDimensions(
  topology: CitadelTopology,
  metrics: EngineeringMetrics,
  debtPenalty = 0,
): SixDimensions {
  const enabledSentinels = topology.sentinels.filter((s) => s.enabled);
  const manualSentinels = enabledSentinels.filter((s) => s.invocation === "manual").length;
  const automatedSentinels = enabledSentinels.filter((s) => s.invocation === "automated").length;
  const continualSentinels = enabledSentinels.filter((s) => s.cadence === "continual").length;

  const sharedDbEdges = topology.edges.filter((e) => e.kind === "shared_db").length;
  const asyncEdges = topology.edges.filter(
    (e) => e.kind === "async_event" || e.kind === "contract_cdc",
  ).length;
  const syncEdges = topology.edges.filter(
    (e) => e.kind === "sync_rpc" || e.kind === "contract_strict",
  ).length;
  const sidecarNodes = topology.nodes.filter((n) => n.hasSidecar || n.hasServiceMesh).length;
  const aclNodes = topology.nodes.filter((n) => n.hasAcl).length;

  // 1. Evolvability
  let evolvability = 74;
  evolvability -= metrics.cycles.length * 16;
  evolvability -= Math.round(metrics.avgDistance * 24);
  evolvability -= Math.min(28, Math.round(metrics.connascenceScore * 0.42));
  evolvability -= sharedDbEdges * 11;
  evolvability -= metrics.archUnitViolations.length * 7;
  evolvability -= metrics.activeAntipatterns * 12;
  evolvability -= Math.round(metrics.conwayMisalignment * 0.22);
  if (topology.data.hasTwoPhaseCommit) evolvability -= 10;
  if (topology.data.hasTriggersOrStoredProcs) evolvability -= 9;
  if (topology.data.expandContractStage === "contract") evolvability += 8;
  else if (topology.data.expandContractStage === "migrate") evolvability += 4;
  if (topology.data.dataDuplicationMode === "data_mesh") evolvability += 9;
  else if (topology.data.dataDuplicationMode === "event_sync") evolvability += 6;
  evolvability += Math.min(18, (metrics.quantumCount - 1) * 6);
  evolvability += Math.min(12, automatedSentinels * 2.5);
  evolvability += Math.min(10, aclNodes * 4);
  evolvability += Math.min(8, sidecarNodes * 2.5);
  if (topology.pipeline.internalVersioning) evolvability += 5;
  if (topology.pipeline.removeNeedlessVariability) evolvability += 4;
  evolvability -= debtPenalty * 0.4;

  // 2. Cycle Time (Speed to Release) — genuine trade-off with manual governance & coupling!
  let cycleTime = 72;
  if (topology.pipeline.fanOutParallel) cycleTime += 11;
  if (topology.pipeline.governanceMode === "just_enough_checklist") cycleTime += 9;
  if (topology.pipeline.governanceMode === "manual_board") cycleTime -= 24;
  cycleTime -= manualSentinels * 9;
  cycleTime -= sharedDbEdges * 8;
  cycleTime -= metrics.cycles.length * 8;
  cycleTime -= Math.round(metrics.conwayMisalignment * 0.25);
  cycleTime -= metrics.activeAntipatterns * 7;
  if (topology.data.hasTwoPhaseCommit) cycleTime -= 8;
  if (topology.org.budgetMode === "product_continuous") cycleTime += 6;
  if (topology.org.experimentationCulture) cycleTime += 5;
  // Too many heavy sentinels slightly slow pipelines unless fan-out parallel is enabled
  if (automatedSentinels > 5 && !topology.pipeline.fanOutParallel) {
    cycleTime -= (automatedSentinels - 5) * 3;
  }
  cycleTime -= debtPenalty * 0.35;

  // 3. Resiliency & Availability
  let resiliency = 62;
  if (hasSentinel(topology, "availability_probe")) resiliency += 12;
  if (hasSentinel(topology, "canary_load")) resiliency += 10;
  if (hasSentinel(topology, "chaos_monkey")) resiliency += 12;
  if (hasSentinel(topology, "correlation_tracer")) resiliency += 7;
  if (hasSentinel(topology, "fidelity_check")) resiliency += 8;
  if (hasSentinel(topology, "concurrency_probe")) resiliency += 8;
  if (hasSentinel(topology, "cdc_contract")) resiliency += 6;
  if (topology.pipeline.canaryPercent >= 10 && topology.pipeline.canaryPercent <= 50) {
    resiliency += 7;
  }
  resiliency += Math.min(12, asyncEdges * 3.5);
  resiliency += Math.min(10, sidecarNodes * 2.5);
  if (topology.data.hasTwoPhaseCommit) resiliency -= 11;
  resiliency -= sharedDbEdges * 7;
  resiliency -= metrics.cycles.length * 7;
  resiliency -= metrics.activeAntipatterns * 8;
  if (metrics.maxCyclomatic > 20 && !hasSentinel(topology, "cyclomatic_herding")) {
    resiliency -= 8;
  }
  resiliency -= debtPenalty * 0.3;

  // 4. Performance — genuine trade-off with sync chains, excessive mesh/encryption overhead, & reporting on SoR
  let performance = 76;
  performance -= syncEdges * 4;
  performance += Math.min(12, asyncEdges * 3);
  if (topology.data.dataDuplicationMode === "cached_service") performance += 9;
  if (topology.data.storageModel === "polyglot_nonrelational") performance += 7;
  if (topology.data.hasTwoPhaseCommit) performance -= 14;
  if (topology.nodes.some((n) => n.antipattern === "reporting_on_sor")) performance -= 18;
  if (hasSentinel(topology, "canary_load")) performance += 7;
  if (hasSentinel(topology, "concurrency_probe")) performance += 7;
  // Real trade-off: heavy security + continuous monitoring + sidecar hops cost slight latency
  performance -= Math.min(10, continualSentinels * 2);
  if (sidecarNodes > 3) performance -= (sidecarNodes - 3) * 1.5;
  performance -= metrics.cycles.length * 5;
  performance -= debtPenalty * 0.25;

  // 5. Security & Legality
  let security = 56;
  if (hasSentinel(topology, "security_zeroday")) security += 22;
  if (hasSentinel(topology, "oss_legality")) security += 14;
  if (hasSentinel(topology, "a11y_check")) security += 8;
  if (hasSentinel(topology, "archunit_layer") || hasSentinel(topology, "archunit_pkg")) {
    security += 6;
  }
  if (hasSentinel(topology, "ai_generative")) security += 8;
  security += Math.min(10, sidecarNodes * 3);
  security += Math.min(8, aclNodes * 3);
  if (topology.pipeline.governanceMode === "just_enough_checklist") security += 7;
  if (topology.pipeline.governanceMode === "manual_board") security += 5;
  if (topology.nodes.some((n) => n.antipattern === "vendor_king")) security -= 12;
  if (topology.nodes.some((n) => n.antipattern === "leaky_abstraction")) security -= 10;
  security -= metrics.archUnitViolations.length * 5;
  security -= debtPenalty * 0.25;

  // 6. Cognitive Load & Budget — genuine trade-off with over-fragmented quanta & team size!
  let cognitiveBudget = 76;
  cognitiveBudget -= Math.round(metrics.conwayMisalignment * 0.45);
  if (topology.org.budgetMode === "product_continuous") cognitiveBudget += 10;
  else cognitiveBudget -= 8;
  if (topology.org.teamMode === "cross_functional_capabilities") cognitiveBudget += 8;
  if (topology.org.teamSize > 9) cognitiveBudget -= (topology.org.teamSize - 9) * 2.2;
  // Ch9 Fig 9-5: Too many quanta without platform/sidecars drives up operational cost
  if (metrics.quantumCount > 4 && sidecarNodes < 2) {
    cognitiveBudget -= (metrics.quantumCount - 4) * 5;
  }
  cognitiveBudget -= manualSentinels * 6;
  cognitiveBudget -= metrics.activeAntipatterns * 8;
  if (topology.nodes.some((n) => n.antipattern === "rdd_bloat")) cognitiveBudget -= 14;
  if (topology.nodes.some((n) => n.antipattern === "customization_sprawl")) cognitiveBudget -= 12;
  if (topology.pipeline.removeNeedlessVariability) cognitiveBudget += 7;
  cognitiveBudget -= debtPenalty * 0.3;

  return {
    evolvability: clamp(evolvability),
    cycleTime: clamp(cycleTime),
    resiliency: clamp(resiliency),
    performance: clamp(performance),
    security: clamp(security),
    cognitiveBudget: clamp(cognitiveBudget),
  };
}
