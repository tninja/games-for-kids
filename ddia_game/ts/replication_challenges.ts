import { benchmark, policies, type Config, type Policy, type Report } from "./engine";

type Pair = readonly [string, string];
interface Scenario {
  title: Pair;
  brief: Pair;
  workload: Omit<Config, "policy">;
  maxStale: number;
  maxP99: number;
  maxLeader: number;
}

// These are teaching constraints on the existing 1,000-order simulation, not
// production SLO recommendations. Each scenario holds the workload constant.
export const replicationScenarios = {
  small: {
    title: ["Small fishing port", "小渔港"],
    brief: ["One nearby replica, little replication lag, and no capacity for leader reads. Orders must be visible to their writers; a short wait is acceptable.",
      "只有一个近距离副本，复制延迟较低，主节点没有额外读容量。下单者必须读到自己的订单，但可以短暂等待。"],
    workload: { lag: 30, second: false, storm: false },
    maxStale: 0, maxP99: 70, maxLeader: 5,
  },
  storm: {
    title: ["Storm-struck trading port", "风暴贸易港"],
    brief: ["Two replicas, but the nearest route is disrupted. Writers need fresh orders without overloading the leader or paying the storm's tail latency.",
      "有两个副本，但最近航线遭遇风暴。下单者必须读到自己的订单，又不能压垮主节点或承担风暴造成的尾延迟。"],
    workload: { lag: 100, second: true, storm: true },
    maxStale: 0, maxP99: 100, maxLeader: 50,
  },
  display: {
    title: ["Noncritical public display", "非关键展示屏"],
    brief: ["A nearby replica feeds an informational display, not order confirmation. Occasional lag is acceptable under this simulated freshness budget; responsiveness matters most.",
      "近距离副本为信息展示屏提供数据，不用于确认订单。在本模拟的新鲜度预算内允许偶尔滞后，响应速度最重要。"],
    workload: { lag: 20, second: false, storm: false },
    maxStale: 200, maxP99: 20, maxLeader: 5,
  },
} satisfies Record<string, Scenario>;

export type ReplicationScenarioId = keyof typeof replicationScenarios;

export function shouldRevealReplicationLesson(witnessed: boolean, triedAlternative: boolean, studyFirst: boolean, deployed: boolean) {
  return studyFirst || deployed || (witnessed && triedAlternative);
}

export function assessReplicationScenario(id: ReplicationScenarioId, report: Report) {
  const s = replicationScenarios[id];
  const checks = {
    freshness: report.failures <= s.maxStale,
    latency: report.p99 <= s.maxP99,
    leader: report.leaderPercent <= s.maxLeader,
  };
  return { report, checks, passed: Object.values(checks).every(Boolean) };
}

export function evaluateReplicationScenario(id: ReplicationScenarioId, policy: Policy) {
  return assessReplicationScenario(id, benchmark({ ...replicationScenarios[id].workload, policy }));
}

// No save-schema or deployment changes: these independent experiments teach why
// the same read policy can be appropriate or inappropriate in different contexts.
export type ScenarioTrials = Partial<Record<ReplicationScenarioId, Partial<Record<Policy, Report>>>>;

export function renderReplicationChallenges(
  id: ReplicationScenarioId, trials: ScenarioTrials, zh: boolean,
  policyLabel: (p: Policy) => string,
): string {
  const s = replicationScenarios[id];
  const tr = (en: string, cn: string) => zh ? cn : en;
  const pair = (p: Pair) => p[Number(zh)];
  const esc = (x: string) => x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const current = trials[id] ?? {};
  const cell = (value: string, ok: boolean) => `<td class="${ok ? "feedback" : "warn"}">${esc(value)} ${ok ? "✓" : "✗"}</td>`;
  const rows = policies.filter(p => current[p]).map(p => {
    const r = current[p]!;
    const { checks, passed } = assessReplicationScenario(id, r);
    return `<tr><td>${esc(policyLabel(p))}</td>${cell(String(r.failures), checks.freshness)}${cell(r.p99 + " ms", checks.latency)}${cell(r.leaderPercent + "%", checks.leader)}<td>${passed ? "✓" : "✗"}</td></tr>`;
  }).join("");
  return `<div class="primer">
    <h2>${tr("Harbor challenge · Same policies, different goals", "港口挑战 · 同一策略，不同目标")}</h2>
    <p>${tr("Predict which policy fits each harbor, then test it. Compare results under the same fixed workload.", "先预测哪种策略适合这个港口，再验证。在同一固定负载下比较结果。")}</p>
    <div class="wb-tabs" role="group" aria-label="${tr("Harbor scenario", "港口场景")}">${(Object.keys(replicationScenarios) as ReplicationScenarioId[]).map(key => `<button data-action="ch6scenario-${key}" class="${key === id ? "active" : ""}">${esc(pair(replicationScenarios[key].title))}</button>`).join("")}</div>
    <p>${esc(pair(s.brief))}</p>
    <p class="fine">${tr("Fixed workload", "固定负载")} · A: ${s.workload.lag} ms · ${s.workload.second ? "A+B" : "A"}${s.workload.storm ? " · A +300 ms" : ""}</p>
    <p><b>${tr("Targets", "目标")}:</b> ${tr("Stale replies", "旧读")} ≤ ${s.maxStale}/1000 · P99 ≤ ${s.maxP99} ms · ${tr("Leader reads", "主节点读占比")} ≤ ${s.maxLeader}%</p>
    <div class="cp-opts">${policies.map(p => `<button data-action="ch6scenarioTry-${p}">${esc(policyLabel(p))} ${tr("→ Test", "→ 测试")}</button>`).join("")}</div>
    ${rows ? `<div class="replication-results"><table><thead><tr><th>${tr("Policy", "策略")}</th><th>${tr("Stale", "旧读")}</th><th>P99</th><th>${tr("Leader", "主节点")}</th><th>${tr("Fits?", "达标？")}</th></tr></thead><tbody>${rows}</tbody></table></div>` : `<p class="fine">${tr("No results yet. Make a prediction and run a policy.", "尚无结果。先作出预测，再测试策略。")}</p>`}
    <p class="fine">${tr("Illustrative simulation, not a production latency or freshness guarantee. These challenges do not change your deployed architecture.", "教学模拟，不代表生产环境的延迟或新鲜度保证；挑战不会改变已部署的架构。")}</p>
  </div>`;
}
