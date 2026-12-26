import { simulateCloud } from "./ch1";
import { simulateScalability } from "./ch2";
import { simulateRelDoc } from "./ch3";
import { simulateBtree } from "./ch4";
import { simulateFormatsJson } from "./ch5";
import { simulateSecondaryIdx } from "./ch7";
import { simulateSerializable } from "./ch8";
import { simulateUnreliableNet } from "./ch9";
import { simulateLinearizability } from "./ch10";
import { simulateDataflowShuffle } from "./ch11";
import { simulateMessagingLogs } from "./ch12";
import { simulateObservingState } from "./ch13";

type Pair = readonly [string, string];
type Metric = { label: Pair; op: "<=" | ">=" | "="; target: number; unit: string };
type Option = { id: string; label: Pair; run: () => number[] };
export type ChapterScenario = { id: string; title: Pair; brief: Pair; metrics: Metric[]; options: Option[] };
type ChapterChallenge = { tab: string; scenarios: ChapterScenario[] };
type Choice<M> = readonly [M, string, string];
type MetricSpec = readonly [Pair, Metric["op"], number, string?];
const p = (en: string, zh: string): Pair => [en, zh];
const metric = (label: Pair, op: Metric["op"], target: number, unit = ""): Metric => ({ label, op, target, unit });
const b = Number;
function scenario<M extends string>(
  id: string, title: Pair, brief: Pair, metrics: MetricSpec[], choices: readonly Choice<M>[], run: (mode: M) => number[],
): ChapterScenario {
  return { id, title, brief, metrics: metrics.map(m => metric(...m)), options: choices.map(([mode, en, zh]) => ({ id: mode, label: p(en, zh), run: () => run(mode) })) };
}
const cloud = [
  ["self_hosted", "Self-hosted", "自建机房"], ["iaas_vm", "Cloud VM", "云虚拟机"], ["cloud_native", "Elastic cloud", "弹性云服务"],
] as const;
const scaling = [
  ["shared_memory", "Shared memory", "共享内存"], ["shared_disk", "Shared disk", "共享磁盘"], ["shared_nothing", "Shared nothing", "无共享架构"],
] as const;
const rel = [
  ["pure_doc_embed", "Embedded document", "嵌入式文档"], ["pure_norm_shred", "Normalized tables", "规范化表"], ["hybrid_rel_json", "Relational + JSON", "关系表 + JSON"],
] as const;
const tree = [
  ["btree_no_wal", "B-tree without WAL", "无 WAL 的 B 树"], ["lsm_heavy_compaction", "LSM", "LSM 树"], ["btree_wal_cow", "B-tree with WAL/COW", "WAL/COW B 树"],
] as const;
const formats = [
  ["lang_pickle", "Language-native serialization", "语言原生序列化"], ["plain_json_unvalidated", "Text JSON + receiver validation", "文本 JSON + 接收端校验"], ["json_schema_or_bin", "Compact schema-based binary", "紧凑的有模式二进制"],
] as const;
const idx = [
  ["local_scatter_gather", "Local index + scatter", "本地索引 + 广播查询"], ["global_sync_2pc", "Synchronous global index", "同步全局索引"], ["global_async_term", "Asynchronous global index", "异步全局索引"],
] as const;
const tx = [
  ["actual_serial_slow_io", "Serial execution", "串行执行"], ["two_phase_locking", "Two-phase locking", "两阶段锁"], ["ssi_optimistic", "SSI with retry", "SSI + 重试"],
] as const;
const net = [
  ["aggressive_fixed_tcp", "Fixed timeout + app ACK", "固定超时 + 应用确认"], ["circuit_static_only", "Static circuit + app ACK", "静态电路 + 应用确认"], ["adaptive_phi_app_ack", "Adaptive detector + app ACK", "自适应检测 + 应用确认"],
] as const;
const lin = [
  ["async_replica_read", "Async replica read", "异步副本读"], ["dynamo_quorum_lww", "Quorum + LWW", "法定人数 + LWW"], ["consensus_linearizable", "Linearizable consensus", "线性一致共识"],
] as const;
const batch = [
  ["raw_mapreduce_jobs", "MapReduce", "MapReduce"], ["eager_single_pandas", "Single-machine dataframe", "单机 DataFrame"], ["dataflow_sql_df", "Distributed dataflow", "分布式数据流"],
] as const;
const stream = [
  ["direct_udp_webhooks", "Direct best-effort messages", "直接尽力传送"], ["amqp_load_balanced", "AMQP queue", "AMQP 队列"], ["partitioned_log_broker", "Partitioned log", "分区日志"],
] as const;
const observe = [
  ["stateless_poll_only", "Stateless polling", "无状态轮询"], ["push_without_read_log", "Push without read log", "推送但不记录读事件"], ["e2e_push_and_read_events", "Push + read provenance", "推送 + 读取溯源"],
] as const;
const retention = [
  ["aggregate", "Non-identifying aggregates only", "仅保留不可识别的汇总"], ["seven", "7-day raw record TTL", "原始记录保留 7 天"], ["thirty", "30-day raw record TTL", "原始记录保留 30 天"],
] as const;

// Each pair fixes a different workload/requirement. Numeric results come from
// the existing chapter models; explicit platform constraints are labeled as
// requirements, not fabricated benchmark measurements.
export const chapterChallenges: Record<number, ChapterChallenge> = {
  1: { tab: "cloud", scenarios: [false, true].map(spiky => scenario(
    spiky ? "burst" : "steady", spiky ? p("Holiday burst", "假日突发流量") : p("Steady workshop", "稳定工坊"),
    spiky ? p("Traffic spikes daily; two operators have little time. Elasticity and budget matter.", "每天流量突增，运维人手有限；弹性与预算都重要。") : p("Stable traffic, existing staff and a strict infrastructure budget.", "流量稳定，有现成运维人员，基础设施预算严格。"),
    spiky ? [[p("Cost", "成本"), "<=", 24, "k/month"], [p("Ops hours", "运维工时"), "<=", 16, "h"]] : [[p("Cost", "成本"), "<=", 18, "k/month"], [p("P99", "P99"), "<=", 100, "ms"]],
    cloud, hosting => { const r = simulateCloud({hosting, workload: spiky ? "spiky" : "steady", finops: true, outage: false}); return spiky ? [r.monthlyCostK,r.opsHours] : [r.monthlyCostK,r.spikeP99]; },
  )) },
  2: { tab: "scalability", scenarios: [false,true].map(big => scenario(
    big ? "growth" : "small", big ? p("Tenfold growth", "十倍增长") : p("One-node workload", "单机负载"),
    big ? p("Demand is 10×. Preserve throughput efficiency and tail latency.", "需求增长十倍，要求吞吐效率与尾延迟。") : p("Demand fits one machine; avoid paying for distribution.", "需求可由单机承载，避免为分布式架构付费。"),
    big ? [[p("Efficiency", "扩展效率"), ">=",88,"%"],[p("P99","P99"),"<=",100,"ms"]] : [[p("Unit cost","单位成本"),"<=",12],[p("P99","P99"),"<=",30,"ms"]],
    scaling, arch => { const r = simulateScalability({arch,loadX: big ? 10 : 1,decoupleQueues:true}); return big ? [r.linearEfficiencyPct,r.p99Ms] : [r.costPerUnit,r.p99Ms]; },
  )) },
  3: { tab: "relational_doc", scenarios: [false,true].map(shared => scenario(
    shared ? "shared" : "tree", shared ? p("Shared suppliers", "共享供应商") : p("Whole order documents", "整单文档"),
    shared ? p("Many orders refer to the same mutable suppliers. Avoid inconsistent copies.", "许多订单引用同一批会变化的供应商，避免副本漂移。") : p("Read self-contained orders with line items, with no shared mutable entities.", "读取自包含订单和明细，不存在共享可变实体。"),
    [[p("Read P99","读 P99"),"<=",shared ? 60 : 25,"ms"],[p("Drift errors","副本漂移"),"=",0]], rel,
    mode => { const r = simulateRelDoc({mode,starWarehouse:false,manyToManyLoad:shared}); return [r.readP99,r.dupDriftErrors]; },
  )) },
  4: { tab: "btree_compare", scenarios: [false,true].map(read => scenario(
    read ? "read" : "write", read ? p("Read-heavy lookup", "读密集查询") : p("Write-heavy ingestion", "写密集摄取"),
    read ? p("Crash recovery is required; tight read tail budget.", "必须能从崩溃恢复，读尾延迟预算严格。") : p("Crash recovery is required; limit write amplification.", "必须能从崩溃恢复，限制写放大。"),
    [[p("Crash safe","崩溃安全"),"=",1], read ? [p("Read P99","读 P99"),"<=",15,"ms"] : [p("Write amplification","写放大"),"<=",2.5,"×"]],tree,
    mode => {const r=simulateBtree({mode,readHeavyMix:read,crashDrill:true});return [b(r.crashSafe),read ? r.readP99Ms : r.writeAmpX];},
  )) },
  5: { tab: "formats_json", scenarios: [false,true].map(compact => scenario(
    compact ? "compact" : "text", compact ? p("Constrained link", "低带宽链路") : p("Text-only integration", "仅支持文本的集成"),
    compact ? p("Cross-language messages must preserve 64-bit IDs; bandwidth is restricted.", "跨语言消息必须保留 64 位 ID 精度，带宽有限。") : p("A legacy receiver only accepts text JSON; validate fields at the receiver. The model measures bytes and ID precision, not the validation implementation.", "旧接收端仅接受文本 JSON；在接收端校验字段。模型计算字节与 ID 精度，不模拟校验实现。"),
    [[p("No native decoding + exact ID","无原生反序列化 + ID 精度"),"=",1],compact ? [p("Payload","载荷"),"<=",80,"B"] : [p("Text JSON supported (requirement)","支持文本 JSON（要求）"),"=",1]],formats,
    format => {const r=simulateFormatsJson({format,stringifyBigInt:true,crossLangFleet:true});return [b(r.crossLangSafe&&r.rceSecurityOk&&r.idPrecisionOk),compact ? r.payloadBytes : b(format==="plain_json_unvalidated")];},
  )) },
  7: { tab: "secondary_idx", scenarios: [false,true].map(read => scenario(
    read ? "search" : "ingest", read ? p("Search-heavy catalog", "搜索密集目录") : p("Write-heavy ingestion", "写密集摄取"),
    read ? p("Search may lag briefly. Bound both read and write latency.", "搜索允许短暂滞后，限制读写延迟。") : p("Secondary queries are infrequent; protect the write path.", "二级查询不频繁，优先保护写路径。"),
    [[p("Read P99","读 P99"),"<=",read?40:100,"ms"],[p("Write P99","写 P99"),"<=",read?40:15,"ms"]],idx,
    mode => {const r=simulateSecondaryIdx({mode,readHeavySecondary:read});return [r.readP99Ms,r.writeP99Ms];},
  )) },
  8: { tab: "serializable", scenarios: [false,true].map(fast => scenario(
    fast ? "short" : "serial", fast ? p("Concurrent short transactions", "并发短事务") : p("Small sequential ledger", "小型顺序账本"),
    fast ? p("Short mixed transactions need serializability with low tail latency; bounded retries are acceptable.", "短小混合事务需要可串行化和低尾延迟，允许有限重试。") : p("A low-throughput ledger can tolerate delay, but its modeled abort budget is zero.", "低吞吐账本可接受延迟，但模型中的中止预算为零。"),
    [[p("Serializable","可串行化"),"=",1],[p("P99","P99"),"<=",fast?50:250,"ms"],[p("Modeled aborts","模拟中止率"),"<=",fast?5:0,"%"]],tx,
    mode=>{const r=simulateSerializable({mode,shortTransactions:fast,mixedReadWrite:fast});return [b(r.serializableOk),r.readP99Ms,r.deadlockAbortsPct];},
  )) },
  9: { tab: "unreliable_networks", scenarios: [false,true].map(noisy => scenario(
    noisy ? "noisy" : "dedicated", noisy ? p("Noisy shared network", "干扰频繁的共享网络") : p("Dedicated legacy network", "旧式专用网络"),
    noisy ? p("Bursty contention; keep links useful without false failure declarations. All candidates use idempotent application ACKs.", "突发争用；提高链路利用率且避免误判。所有方案均使用幂等应用确认。") : p("Stable dedicated links; old platform has no adaptive detector. All candidates use idempotent application ACKs.", "专用链路稳定，旧平台不支持自适应检测。所有方案均使用幂等应用确认。"),
    [[p("False failures","误判故障"),"=",0],[p("Link use","链路利用率"),">=",70,"%"],...(noisy?[]:[[p("Legacy compatible (requirement)","兼容旧平台（要求）"),"=",1] as const])],net,
    mode=>{const r=simulateUnreliableNet({mode,appIdempotentAck:true,noisyNeighborBurst:noisy});return [r.falseDeadNodes,r.linkUtilizationPct,...(noisy?[]:[b(mode!=="adaptive_phi_app_ack")])];},
  )) },
  10: { tab: "linearizability_cap", scenarios: [false,true].map(strict => scenario(
    strict ? "reservation" : "display", strict ? p("Unique reservation", "唯一预订") : p("Informational dashboard", "信息展示板"),
    strict ? p("Concurrent reservations across channels must never double-book or return older values after acknowledged writes.", "跨渠道并发预订不能重复，也不能在写入确认后返回更旧值。") : p("Informational display tolerates stale reads and must read without a quorum dependency. This is not a linearizability claim.", "信息展示容忍旧读，读路径不能依赖法定人数。这不代表线性一致性。"),
    strict ? [[p("Recency violations","新鲜度违反"),"=",0],[p("Uniqueness safe","唯一性安全"),"=",1]] : [[p("Recency violations (tolerated)","新鲜度违反（允许）"),"<=",30],[p("No quorum read (requirement)","读取无需法定人数（要求）"),"=",1]],lin,
    mode=>{const r=simulateLinearizability({mode,quorumReadCheck:true,crossChannelRace:true});return strict?[r.recencyViolations,b(r.uniquenessSafe)]:[r.recencyViolations,b(mode==="async_replica_read")];},
  )) },
  11: { tab: "dataflow_shuffle", scenarios: [false,true].map(big => scenario(
    big ? "pb" : "local", big ? p("Petabyte join", "PB 级连接") : p("Local exploration", "本地探索"),
    big ? p("Join enormous inputs; avoid unbounded per-key memory and meet the batch window.", "连接海量数据，限制每个键的内存并满足批处理窗口。") : p("Data fits RAM; only a laptop is available, no cluster.", "数据可装入内存，只有笔记本，没有集群。"),
    big ? [[p("Duration","耗时"),"<=",35,"min"],[p("Per-key memory OK","每键内存可控"),"=",1]] : [[p("Duration","耗时"),"<=",25,"min"],[p("No cluster (requirement)","无需集群（要求）"),"=",1]],batch,
    mode=>{const r=simulateDataflowShuffle({mode,secondarySortMerge:true,petabyteJoinLoad:big});return [r.jobDurationMin,b(big?r.reducerRamPerKeyOk:mode==="eager_single_pandas")];},
  )) },
  12: { tab: "messaging_logs", scenarios: [false,true].map(replay => scenario(
    replay ? "offline" : "ephemeral", replay ? p("Offline consumers", "离线消费者") : p("Ephemeral sensor hints", "临时传感器提示"),
    replay ? p("Consumers disconnect and must catch up; isolate slow consumers and support partition replay.", "消费者掉线后必须追赶进度，要隔离慢消费者并支持分区重放。") : p("Loss-tolerant live hints have no broker available. Zero observed loss in this healthy run is not a delivery guarantee.", "容忍丢失的实时提示，无消息中间件。健康运行中未观察到丢失不代表交付保证。"),
    replay ? [[p("Lost/reordered","丢失或乱序"),"=",0],[p("Replay + isolation","重放 + 隔离"),"=",1]] : [[p("Observed lost/reordered","观察到的丢失或乱序"),"<=",5],[p("No broker (requirement)","无需中间件（要求）"),"=",1]],stream,
    mode=>{const r=simulateMessagingLogs({mode,offsetsAndDlq:true,offlineConsumerReplay:replay});return replay?[r.reorderedOrLost,b(r.replayablePartitions&&r.slowConsumerIsolated)]:[r.reorderedOrLost,b(mode==="direct_udp_webhooks")];},
  )) },
  13: { tab: "observing_state", scenarios: [false,true].map(mobile => scenario(
    mobile ? "mobile" : "display", mobile ? p("Disconnected mobile clients", "间歇离线的移动端") : p("Fixed status display", "固定状态屏"),
    mobile ? p("Resume after disconnect with read provenance for a justified audit.", "断线后续传，并为有正当目的的审计保留读取溯源。") : p("A simple display tolerates five seconds of lag; no persistent connection support.", "简单展示屏容忍五秒滞后，平台不支持长连接。"),
    [[p("UI delay","界面延迟"),"<=",mobile?2:5,"s"],mobile?[p("Resume + provenance","续传 + 溯源"),"=",1]:[p("No persistent connection (requirement)","无需长连接（要求）"),"=",1]],observe,
    mode=>{const r=simulateObservingState({mode,offlineOffsetSync:true,mobileDisconnectStorm:mobile});return [r.staleUiSeconds,b(mobile?r.offlineResumeOk&&r.readProvenanceLogged:mode==="stateless_poll_only")];},
  )) },
  14: { tab: "toxic_assets_stewardship", scenarios: [false,true].map(investigate => scenario(
    investigate ? "incident" : "aggregate", investigate ? p("Authorized incident review", "获授权的事件调查") : p("Aggregate statistics only", "仅需汇总统计"),
    investigate ? p("A justified incident review needs seven days of raw records. Assume 100 per day and no other copies; all options require purpose limitation, consent where appropriate, and access control.", "正当的事件调查需要七天原始记录。假设每天 100 条且没有其他副本；所有方案都必须限制用途、在适当情况下获得同意并控制访问。") : p("Only non-identifying aggregate counts are needed. Assume 100 raw records per day and no other copies; retaining any raw records is unnecessary.", "只需不可识别的汇总计数。假设每天 100 条且无其他副本，保留任何原始记录均无必要。"),
    [[p("Raw retention days","原始记录保留天数"),">=",investigate?7:0],[p("Raw records retained (upper bound)","保留原始记录数（上界）"),"<=",investigate?700:0]],retention,
    mode=>{const days=mode==="aggregate"?0:mode==="seven"?7:30;return [days,days*100];},
  )) },
};

export type ChapterTrials = Record<string, Record<string, number[]>>;
export function scenarioPasses(s: ChapterScenario, values: readonly number[]): boolean {
  return values.length === s.metrics.length && s.metrics.every((m,i) => metricPasses(m,values[i]));
}
function metricPasses(m: Metric, v: number): boolean {
  return m.op === "=" ? v === m.target : m.op === "<=" ? v <= m.target : v >= m.target;
}
const esc = (x: string) => x.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
export function renderChapterChallenges(chapter: number, id: string | undefined, trials: ChapterTrials, zh: boolean): string {
  const challenges=chapterChallenges[chapter];
  if (!challenges) return "";
  const s=challenges.scenarios.find(x=>x.id===id)??challenges.scenarios[0];
  const pair=(x:Pair)=>esc(x[Number(zh)]);
  const tr=(en:string,cn:string)=>zh?cn:en;
  const current=trials[`${chapter}:${s.id}`]??{};
  const rows=s.options.filter(o=>current[o.id]).map(o=>{
    const v=current[o.id];
    return `<tr><td>${pair(o.label)}</td>${s.metrics.map((m,i)=>`<td>${v[i]}${m.unit} ${metricPasses(m,v[i])?"✓":"✗"}</td>`).join("")}<td>${scenarioPasses(s,v)?"✓":"✗"}</td></tr>`;
  }).join("");
  return `<div class="primer" id="chapter-challenges">
    <h2>${tr("Harbor challenge · Different goals, different designs","港口挑战 · 不同目标，不同架构")}</h2>
    <p>${tr("Predict which design meets the targets, then test and compare. Switch the workload and see whether your choice changes.","先预测哪种设计达标，再测试比较。切换场景，看看你的选择是否改变。")}</p>
    <div class="wb-tabs" role="group" aria-label="${tr("Scenario","场景")}">${challenges.scenarios.map(x=>`<button data-action="chapterScenario-${x.id}" class="${x.id===s.id?"active":""}">${pair(x.title)}</button>`).join("")}</div>
    <p>${pair(s.brief)}</p>
    <p><b>${tr("Targets","目标")}:</b> ${s.metrics.map(m=>`${pair(m.label)} ${esc(m.op)} ${m.target}${m.unit}`).join(" · ")}</p>
    <div class="cp-opts">${s.options.map(o=>`<button data-action="chapterTrial-${o.id}">${pair(o.label)} · ${tr("Test","测试")}</button>`).join("")}</div>
    ${rows?`<div class="replication-results"><table><thead><tr><th>${tr("Design","设计")}</th>${s.metrics.map(m=>`<th>${pair(m.label)}</th>`).join("")}<th>${tr("Fits?","达标？")}</th></tr></thead><tbody>${rows}</tbody></table></div>`:`<p class="fine">${tr("No results yet. Make a prediction, then test.","尚无结果，先预测，再测试。")}</p>`}
    <p class="fine">${tr("Illustrative model and explicit scenario requirements, not production guarantees. These trials do not change your deployment.","教学模型与明确的场景要求，不是生产环境保证；实验不改变已部署的架构。")}</p>
  </div>`;
}
