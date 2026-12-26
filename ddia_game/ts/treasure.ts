import { chapterChallenges, scenarioPasses, type ChapterScenario } from "./chapter_challenges";
import { evaluateReplicationScenario, replicationScenarios, type ReplicationScenarioId } from "./replication_challenges";
import { policies } from "./engine";
import { foundRelic, treasureProgress, type TreasureLog } from "./treasure_state";

type Pair = readonly [string, string];
type Relic = {
  name: Pair;
  site: Pair;
  rumor: Pair;
  clues: readonly [readonly [Pair, Pair], readonly [Pair, Pair]];
  lesson: Pair;
  icon: string;
};
const p = (en: string, zh: string): Pair => [en, zh];
const clue = (name: Pair, observation: Pair) => [name, observation] as const;
export const relics: Record<number, Relic> = {
  1: { name:p("Balance of trade-offs","权衡天平"),site:p("Abandoned customs house","废弃海关"),icon:"⚖",
    rumor:p("Two port masters disagree about the cost of their warehouses. Their ledgers point to a forgotten customs house.","两位港主对仓库成本争执不休，他们的账簿指向一座废弃海关。"),
    clues:[clue(p("Inspect the workshop ledger","查看工坊账簿"),p("Demand stays nearly constant, and the old equipment has spare capacity.","需求几乎恒定，现有设备还有余量。")),clue(p("Inspect festival bookings","查看节庆订货簿"),p("Most capacity sits idle until the evening wave of orders; operators are scarce.","订单只在晚间激增，其余容量闲置，运维人力紧缺。"))],
    lesson:p("Compare total cost and capacity under the workload, not technology prestige.","根据负载比较总成本与容量，而不是按技术名气选型。") },
  2: {name:p("Lens of measurement","度量望远镜"),site:p("Fog-bound observatory","迷雾观测台"),icon:"🔭",
    rumor:p("A watchman says the harbor works at normal load but breaks when the fleet arrives.","守望者说港口平日运行正常，一旦船队抵达便瘫痪。"),
    clues:[clue(p("Read the quiet-day log","查看平日航运日志"),p("One machine handles ordinary demand; communication overhead is not free.","单机可处理日常需求，通信开销并非零。")),clue(p("Count the arriving ships","清点入港船队"),p("Traffic will grow tenfold; queues and tail delays matter.","流量预计增长十倍，排队与尾延迟变得重要。"))],
    lesson:p("Scaling depends on the load parameter, bottleneck and cost.","扩展取决于负载参数、瓶颈与成本。") },
  3: {name:p("Atlas of relationships","关系藏宝图"),site:p("Lost registry","失落登记所"),icon:"🗺",
    rumor:p("Two manifests disagree about a supplier. An old registry may contain the missing link.","两张货单的供应商资料不一致，一座旧登记所可能藏着线索。"),
    clues:[clue(p("Examine self-contained manifests","检查独立货单"),p("Each manifest and its line items are normally read together.","每份货单和明细通常一起读取。")),clue(p("Follow the shared supplier","追踪共享供应商"),p("Many manifests refer to a supplier whose address changes independently.","许多货单引用同一供应商，地址会独立变化。"))],
    lesson:p("Model access patterns and shared mutable relationships deliberately.","根据访问模式及共享可变关系建模。") },
  4: {name:p("Indestructible ledger","不灭账簿"),site:p("Wrecked archive","沉船档案舱"),icon:"📖",
    rumor:p("A wreck carries a ledger whose pages were interrupted halfway through a write.","沉船中有一本账簿，写入时曾突然中断。"),
    clues:[clue(p("Inspect the ingestion logs","检查写入日志"),p("Continuous arrivals make repeated disk writes expensive; crashes must be recoverable.","持续写入使重复磁盘写代价高，崩溃后必须可恢复。")),clue(p("Inspect lookup delays","检查查询延迟"),p("Read-heavy crews notice long delays during compaction, while durability is still essential.","读密集船队发现合并操作造成长延迟，持久性仍不可缺。"))],
    lesson:p("Crash safety is a hard constraint; read tails and write amplification are trade-offs.","崩溃安全是硬约束；读尾延迟和写放大属于权衡。") },
  5: {name:p("Rosetta seal","万语石碑"),site:p("Translation vault","译码密室"),icon:"📜",
    rumor:p("A message crosses nations but its order number changes. An ancient interpreter left two dispatches.","消息跨国传递后订单编号改变，古译码员留下两份信件。"),
    clues:[clue(p("Inspect the legacy message","检查旧式信件"),p("One receiver accepts text JSON only; IDs exceed precise JavaScript integer range.","一个旧接收方只接受文本 JSON，ID 超过 JavaScript 精确整数范围。")),clue(p("Inspect the narrow channel","检查低带宽航线"),p("Another route has a tight byte budget and multiple languages.","另一条航线字节预算紧张，涉及多种语言。"))],
    lesson:p("Preserve meaning and validation across languages; payload and compatibility constraints differ.","跨语言保留语义与校验，载荷及兼容性要求各有不同。") },
  6: {name:p("Compass of consistency","一致性罗盘"),site:p("Silent lighthouse","无声灯塔"),icon:"🧭",
    rumor:p("A confirmed shipment vanishes from a nearby ledger. Three ports remember the order differently.","已确认的订单在近港账簿消失，三个港口记忆不一致。"),
    clues:[clue(p("Inspect the receipt","检查主港回执"),p("The receipt carries a log position newer than the nearest replica's position.","回执的日志位置比近处副本新。")),clue(p("Read the sea chart","查看航线图"),p("The fishing port can wait briefly, the storm port has a slow route, and a display tolerates bounded staleness.","渔港可短暂等待，风暴港有慢航线，展示屏容许有限滞后。"))],
    lesson:p("Choose a read policy by freshness, latency and leader capacity; not every read needs the same guarantee.","按新鲜度、延迟和主节点容量选择读取策略；不是所有读都需要同一保证。") },
  7: {name:p("Star chart of shards","群岛星图"),site:p("Splintered chart room","碎片测绘室"),icon:"✦",
    rumor:p("Merchants complain that colored cargo is hard to locate across sixteen islands.","商人抱怨很难在十六座岛中查找特定颜色的货物。"),
    clues:[clue(p("Inspect the manifests","查看各岛货单"),p("Ingest-heavy crews issue many writes and few searches.","摄取密集船队写入很多，搜索很少。")),clue(p("Inspect the search queue","检查搜索队列"),p("The catalog has many searches across islands; a brief indexing delay is acceptable.","目录有大量跨岛搜索，短暂索引滞后可接受。"))],
    lesson:p("Local scatter/gather and global indexes shift work between reads and writes.","本地广播查询与全局索引在读写间转移代价。") },
  8: {name:p("Key of transactions","事务金钥匙"),site:p("Double-booked vault","双重预订金库"),icon:"🗝",
    rumor:p("A small ledger and a busy booking office both require serializable decisions, but their traffic is different.","小账房和繁忙预订所都要求可串行化决策，但负载不同。"),
    clues:[clue(p("Inspect the old ledger","检查旧账房"),p("Only a few transactions run; delay is tolerable, but the modeled abort budget is zero.","事务较少，可接受延迟，但模拟中止预算为零。")),clue(p("Inspect the reservation desk","检查预订窗口"),p("Short concurrent transactions must keep latency low; bounded retries are acceptable.","短并发事务要求低延迟，允许有限重试。"))],
    lesson:p("Preserve serializability while respecting latency and retry budgets.","保持可串行化，并尊重延迟和重试预算。") },
  9: {name:p("Hourglass of uncertainty","时间沙漏"),site:p("Storm watchtower","风暴瞭望塔"),icon:"⌛",
    rumor:p("The watchtower declares ships lost whenever their acknowledgment is late.","瞭望塔每逢确认延迟便宣告船只失踪。"),
    clues:[clue(p("Inspect the dedicated route","检查专用航线"),p("A legacy route is quiet and cannot run an adaptive detector.","旧式专用航线平静，不支持自适应检测。")),clue(p("Inspect the storm route","检查风暴航线"),p("Shared links have bursty contention; a late ACK does not prove a crash.","共享链路有突发争用，迟到的确认不证明崩溃。"))],
    lesson:p("Timeouts infer failure, not certainty. Preserve idempotency and adjust to network conditions.","超时推测故障而非确定故障；保持幂等并适应网络条件。") },
  10: {name:p("Beacon of agreement","共识信标"),site:p("Disputed fortress","争议要塞"),icon:"⚑",
    rumor:p("Two captains claim the same berth while a public display shows yesterday's tide.","两位船长争抢同一泊位，公众展示屏仍显示昨日潮汐。"),
    clues:[clue(p("Inspect the display","查看信息屏"),p("The display can be stale and must read without a quorum dependency.","展示屏可容忍滞后，读取不依赖法定人数。")),clue(p("Inspect the booking contract","检查预订契约"),p("Acknowledged bookings must be unique and later reads must respect real time.","已确认预订必须唯一，后续读取要尊重真实时间。"))],
    lesson:p("A relaxed display and a strict invariant require different consistency guarantees.","宽松展示和严格业务约束需要不同一致性保证。") },
  11: {name:p("Blueprint of the mill","分流工坊蓝图"),site:p("Flooded mill","水淹工坊"),icon:"⚙",
    rumor:p("The old mill runs out of memory when joining enormous cargo logs.","旧工坊连接巨量货单时耗尽内存。"),
    clues:[clue(p("Inspect a small sample","查看小样本"),p("The sample fits laptop RAM; no compute cluster is available.","小样本可装入笔记本内存，且没有计算集群。")),clue(p("Inspect the historical cargo","检查历史货单"),p("Petabyte-scale joins need bounded per-key memory and a batch deadline.","PB 级连接需要限制每键内存，并满足批处理窗口。"))],
    lesson:p("Use local tools when sufficient; partition and optimize huge dataflows.","单机足够时用单机，海量数据流需要分区和优化。") },
  12: {name:p("Bottle of time","时光之瓶"),site:p("Interrupted signal dock","中断信号码头"),icon:"◴",
    rumor:p("A lighthouse flashes signals while some vessels are offline. Which messages must survive?","灯塔发送信号时有船离线，哪些消息必须保存？"),
    clues:[clue(p("Inspect ephemeral hints","检查临时提示"),p("Live hints tolerate loss; no broker can be operated.","实时提示允许丢失，无法运营消息中间件。")),clue(p("Inspect missing receipts","检查丢失回执"),p("Disconnected consumers need to replay retained records independently.","离线消费者需要独立重放保留的记录。"))],
    lesson:p("Durable replay, offsets and isolation matter only where the use case needs them.","在业务确实需要时采用持久重放、偏移量和隔离。") },
  13: {name:p("Mirror of provenance","数据血缘之镜"),site:p("Echoing archive","回声档案馆"),icon:"◈",
    rumor:p("A customer recalls a different delivery date from the one now on the screen.","客户记得的送达日期和屏幕当前显示不一致。"),
    clues:[clue(p("Inspect the fixed display","检查固定展示屏"),p("It tolerates five seconds of lag and lacks persistent connections.","展示屏可容忍五秒延迟，不支持长连接。")),clue(p("Inspect mobile logs","检查移动端日志"),p("Clients disconnect and require resume plus provenance for a justified audit.","客户端会断线，需要续传与正当审计所需溯源。"))],
    lesson:p("Choose the read/write boundary and retain only justified provenance.","选择读写边界，仅保留正当目的所需的溯源。") },
  14: {name:p("Guardian's lamp","守护者之灯"),site:p("Sanctuary of trust","信任圣所"),icon:"✧",
    rumor:p("A vault holds personal records long after most purposes expire. Can its steward still protect the people?","金库长期保留个人记录，大部分用途早已过期，管理者如何保护民众？"),
    clues:[clue(p("Inspect the statistics request","检查统计需求"),p("Only non-identifying daily counts are needed; raw histories serve no purpose.","只需要不可识别的每日汇总，原始历史无用途。")),clue(p("Inspect the authorized review","检查授权调查"),p("A justified incident review needs seven days of raw records, with purpose limitation and access control.","正当事件调查需要七天原始记录，同时落实用途限制与访问控制。"))],
    lesson:p("Minimize data for the legitimate purpose. Dignity, access control and legal duties are not tradeable rewards.","针对正当用途最小化数据。尊严、访问控制和法律义务不是可交换的奖励。") },
};

const replicationLabels: Record<string,Pair> = {near:p("Nearby replica","就近副本"),primary:p("Leader","主节点"),wait:p("Wait to catch up","等待追平"),position:p("Route by LSN","按 LSN 选路")};
export function treasureScenarios(chapter: number): ChapterScenario[] {
  if (chapter !== 6) return chapterChallenges[chapter]?.scenarios ?? [];
  return (Object.keys(replicationScenarios) as ReplicationScenarioId[]).map(id => {
    const s = replicationScenarios[id];
    return {id,title:s.title,brief:s.brief,metrics:[
      {label:p("Stale replies","旧读"),op:"<=",target:s.maxStale,unit:"/1000"},
      {label:p("P99","P99"),op:"<=",target:s.maxP99,unit:"ms"},
      {label:p("Leader reads","主节点读"),op:"<=",target:s.maxLeader,unit:"%"},
    ],options:policies.map(policy => ({id:policy,label:replicationLabels[policy],run:()=>{
      const {report:r} = evaluateReplicationScenario(id,policy);
      return [r.failures,r.p99,r.leaderPercent];
    }}))};
  });
}

export interface TreasureTrial { chapter: number; scenario: number; option: number; values: number[]; passed: boolean }
export function testRelic(log: TreasureLog, chapter: number, scenario: number, option: number): TreasureTrial | null {
  const p = treasureProgress(log,chapter);
  const s = treasureScenarios(chapter)[scenario];
  const o = s?.options[option];
  if (p.clues!==3 || !s || !o || p.solved.length!==treasureScenarios(chapter).length) return null;
  const values=o.run();
  const passed=scenarioPasses(s,values);
  if (passed) {
    const solved=[...p.solved]; solved[scenario]=option;
    log[chapter]={...p,solved};
  }
  return {chapter,scenario,option,values,passed};
}
const esc=(s:string)=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const label=(p:Pair,zh:boolean)=>esc(p[Number(zh)]);
const tr=(zh:boolean,en:string,cn:string)=>zh?cn:en;
export function renderTreasureRumor(log: TreasureLog, ch: number, zh: boolean): string {
  const r=relics[ch]; if(!r) return "";
  const progress=treasureProgress(log,ch);
  const found=foundRelic(log,ch);
  return `<section class="primer treasure-rumor" id="treasure-rumor">
    <h2>${tr(zh,"Rumor from the harbor","港口传闻")} · ${ch}</h2>
    <p>${label(r.rumor,zh)}</p>
    <div class="treasure-clues">${r.clues.map(([name,observation],i)=>`<div class="treasure-clue">
      <button data-action="relicClue-${ch}-${i}" ${progress.clues&(1<<i)?"disabled":""}>${progress.clues&(1<<i)?"✓ ":"? "}${label(name,zh)}</button>
      ${progress.clues&(1<<i)?`<p>${label(observation,zh)}</p>`:""}</div>`).join("")}</div>
    ${progress.clues===3?`<p class="feedback">${tr(zh,"Both clues reveal the site on the chart:","两条线索已揭示地图上的遗迹：")} <strong>${label(r.site,zh)}</strong></p><button class="primary" data-action="relicOpen-${ch}">${found?tr(zh,"Revisit relic","重访宝物"):tr(zh,"Explore the ruins","探索遗迹")}</button>`:`<p class="fine">${tr(zh,"Investigate both sources to uncover the hidden site. Optional; the book and labs remain open.","调查两处线索以发现隐藏地点。可选支线，不限制读书和实验。")}</p>`}
    ${found?`<p class="treasure-reward">${r.icon} ${label(r.name,zh)} ✓</p>`:""}
  </section>`;
}

export function renderTreasureHunt(log: TreasureLog, ch: number, selectedCase: number, selection: number | null, trial: TreasureTrial | null, zh: boolean): string {
  const r=relics[ch], progress=treasureProgress(log,ch);
  if(!r || progress.clues!==3) return "";
  const scenarios=treasureScenarios(ch);
  const index=scenarios[selectedCase]?selectedCase:0;
  const s=scenarios[index];
  const won=foundRelic(log,ch);
  const actual=trial?.chapter===ch&&trial.scenario===index?trial:null;
  const result=actual?`<div class="callout ${actual.passed?"is-ok":"is-wrong"}" aria-live="polite"><strong>${actual.passed?tr(zh,"Evidence verified","证据通过"):tr(zh,"The design misses a constraint","方案未满足约束")}</strong>
    <table><thead><tr><th>${tr(zh,"Metric","指标")}</th><th>${tr(zh,"Observed","实测")}</th><th>${tr(zh,"Target","目标")}</th></tr></thead><tbody>${s.metrics.map((m,i)=>`<tr><td>${label(m.label,zh)}</td><td>${actual.values[i]}${esc(m.unit)}</td><td>${esc(m.op)} ${m.target}${esc(m.unit)} ${(m.op==="="?actual.values[i]===m.target:m.op==="<="?actual.values[i]<=m.target:actual.values[i]>=m.target)?"✓":"✗"}</td></tr>`).join("")}</tbody></table></div>`:"";
  return `<section class="mission treasure-hunt" id="treasure-hunt">
    <small class="tag">${tr(zh,"Hidden expedition","隐藏探险")} · ${ch}</small><h1>${label(r.site,zh)}</h1>
    <p>${tr(zh,"Use the clues and choose a design you predict will fit. Run the experiment to verify it; find a fitting design for every different workload.","依据线索选择预计能达标的设计，再运行实验验证。不同负载都要找到适合的设计。")}</p>
    <details><summary>${tr(zh,"Collected clues","已收集线索")}</summary>${r.clues.map(([n,o])=>`<p><b>${label(n,zh)}</b> — ${label(o,zh)}</p>`).join("")}</details>
    <div class="wb-tabs" role="group" aria-label="${tr(zh,"Expedition cases","探险场景")}">${scenarios.map((c,i)=>`<button data-action="relicCase-${i}" class="${i===index?"active":""}">${progress.solved[i]>=0?"✓ ":""}${label(c.title,zh)}</button>`).join("")}</div>
    <p>${label(s.brief,zh)}</p>
    <p><b>${tr(zh,"Required","达标要求")}:</b> ${s.metrics.map(m=>`${label(m.label,zh)} ${esc(m.op)} ${m.target}${esc(m.unit)}`).join(" · ")}</p>
    <div class="cp-opts">${s.options.map((o,i)=>`<button data-action="relicPick-${i}" aria-pressed="${selection===i}" class="${selection===i?"active":""}">${label(o.label,zh)}</button>`).join("")}</div>
    <button class="primary" data-action="relicTest" ${selection===null?"disabled":""}>${tr(zh,"Test my prediction","验证我的预测")}</button>
    ${result}
    ${progress.solved[index]>=0?`<p class="feedback">${tr(zh,"Verified design","已验证方案")}: ${label(s.options[progress.solved[index]].label,zh)}</p>`:""}
    ${won?`<div class="treasure-reward" role="status"><span class="treasure-icon">${r.icon}</span><h2>${tr(zh,"Relic recovered","宝物已寻获")} · ${label(r.name,zh)}</h2><p>${label(r.lesson,zh)}</p></div>`:`<p>${tr(zh,"Cases verified","已验证场景")} ${progress.solved.filter(n=>n>=0).length}/${scenarios.length}</p>`}
    <p class="fine">${tr(zh,"Illustrative models; no deployment, mastery, money or time is changed by this expedition.","教学模型；探险不改变部署、知识掌握、资源或回合。")}</p>
    <button data-action="relicClose" class="reference">${tr(zh,"Return to island","返回岛屿")}</button>
    <button data-action="relicLab-${ch}" class="reference">${tr(zh,"Open related lab","进入相关实验场")}</button>
  </section>`;
}
