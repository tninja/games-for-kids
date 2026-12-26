// Regional expeditions are read-only teaching simulations of the player's deployed
// designs. Only workload switches are changed; architectural choices are retained.
import { benchmark, type World } from "./engine";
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
import { simulateToxicAssets } from "./ch14";
import { scenarioPasses } from "./chapter_challenges";
import { relics, treasureScenarios } from "./treasure";
import { foundRelic, relicCount, treasureChapters, treasureProgress } from "./treasure_state";

type Pair = readonly [string,string];
const p = (en:string,zh:string):Pair => [en,zh];
export const expeditionRoutes = [
  {id:0,title:p("Foundations · The lost trade fleet","基础之海 · 失落商队"), chapters:[1,2,3,4],
    brief:p("Supply a trade fleet, scale order processing, reconcile cargo records and protect the ledger from a crash.","保障商队运力、扩展订单处理、核对货物关系并在崩溃中保护账簿。")},
  {id:1,title:p("Islands · The storm passage","群岛之海 · 穿越风暴"),chapters:[5,6,7],
    brief:p("Decode foreign manifests, keep orders fresh and search the archipelago despite retry traffic.","解析异国货单、保持订单新鲜，并应对重试流量完成群岛搜索。")},
  {id:2,title:p("Storm seas · The contested charter","风暴之海 · 争夺船契"),chapters:[8,9,10],
    brief:p("Reserve scarce berths, deliver messages through an unreliable network and prevent double allocation.","预订稀缺泊位、穿越不可靠网络送达消息，并避免船契重复分配。")},
  {id:3,title:p("New world · The forgotten atlas","新世界 · 失落海图"),chapters:[11,12,13,14],
    brief:p("Combine historical charts, replay live observations, deliver them to travelers and protect their personal information.","汇总历史海图、重放实时观测、送达旅人并保护其个人信息。")},
] as const;
export type ExpeditionMode = "charted" | "frontier";
export const routeForChapter = (ch:number) => expeditionRoutes.find(r=>r.chapters.some(c=>c===ch))?.id ?? 0;
export interface ExpeditionMetric { label:Pair; value:number|boolean; target:string; passed:boolean }
export interface ExpeditionStage { chapter:number; workload:Pair; metrics:ExpeditionMetric[]; status:"pass"|"fail"|"missing" }
const max=(label:Pair,value:number,target:number,unit=""):ExpeditionMetric=>({label,value,target:"≤ "+target+unit,passed:value<=target});
const min=(label:Pair,value:number,target:number,unit=""):ExpeditionMetric=>({label,value,target:"≥ "+target+unit,passed:value>=target});
const yes=(label:Pair,value:boolean):ExpeditionMetric=>({label,value,target:"✓",passed:value});
const no=(label:Pair,value:boolean):ExpeditionMetric=>({label,value,target:"✗",passed:!value});
const p99=p("P99 (ms)","P99（ms）");
const stage=(chapter:number,workload:Pair,metrics?:ExpeditionMetric[]):ExpeditionStage=>({chapter,workload,metrics:metrics??[],status:!metrics?"missing":metrics.every(m=>m.passed)?"pass":"fail"});

// Explicit cross-chapter workload assumptions, not a claim of an integrated
// production simulator: a failed or unverified predecessor causes retries/replay.
export function evaluateExpedition(world:World, routeId:number, mode:ExpeditionMode):ExpeditionStage[] {
  const route=expeditionRoutes[routeId];
  if (!route) return [];
  const frontier=mode==="frontier";
  const stages:ExpeditionStage[]=[];
  for(const ch of route.chapters) {
    const risk=stages[stages.length-1]?.status!=="pass";
    switch(ch) {
      case 1: {
        const c=world.ch1Deployments.cloud;
        const workload=frontier?p("Festival peak + outage","节庆高峰 + 故障"):p("Steady trade","稳定贸易");
        if(!c){stages.push(stage(ch,workload));break;}
        const r=simulateCloud({...c,workload:frontier?"spiky":"steady",outage:frontier});
        stages.push(stage(ch,workload,[max(p("Monthly cost (model k)","月成本（模型千单位）"),r.monthlyCostK,24),max(p99,r.spikeP99,99),max(p("Ops hours","运维工时"),r.opsHours,16),max(p("Quota breaches","配额超限"),r.quotaBreaches,0)]));break;
      }
      case 2: {
        const c=world.ch2Deployments.scalability, surge=frontier||risk;
        const workload=risk?p("Upstream supply unverified: 10× retry load","上游供应未达标或未验证：10 倍重试负载"):frontier?p("10× new demand","10 倍新增需求"):p("Normal 1× demand","正常 1 倍需求");
        if(!c){stages.push(stage(ch,workload));break;}
        const r=simulateScalability({...c,loadX:surge?10:1});
        stages.push(stage(ch,workload,[max(p99,r.p99Ms,99),min(p("Efficiency (%)","效率（%）"),r.linearEfficiencyPct,surge?88:85),max(p("Cost per unit","单位成本"),r.costPerUnit,15)]));break;
      }
      case 3: {
        const c=world.ch3Deployments.relational_doc, complex=frontier||risk;
        const workload=risk?p("Order backlog: reconcile many-to-many records","订单积压：核对多对多记录"):complex?p("Many-to-many cargo","多对多货物关系"):p("Simple manifests","简单货单");
        if(!c){stages.push(stage(ch,workload));break;}
        const r=simulateRelDoc({...c,manyToManyLoad:complex});
        stages.push(stage(ch,workload,[max(p99,r.readP99,59),max(p("Duplicate drift","副本漂移错误"),r.dupDriftErrors,0),max(p("Analytics (ms)","分析耗时（ms）"),r.analyticsSpeedMs,80),...(complex?[yes(p("Healthy relationships","关系正确"),r.m2mHealthy)]:[])]));break;
      }
      case 4: {
        const c=world.ch4Deployments.btree_compare, crash=frontier||risk;
        const workload=risk?p("Unverified manifest stage: recovery drill","货单阶段未验证：恢复演习"):crash?p("Read-heavy crash drill","读密集 + 崩溃演习"):p("Read-heavy port","读密集港口");
        if(!c){stages.push(stage(ch,workload));break;}
        const r=simulateBtree({...c,readHeavyMix:true,crashDrill:crash});
        stages.push(stage(ch,workload,[max(p99,r.readP99Ms,14),max(p("Write amplification","写放大"),r.writeAmpX,4),...(crash?[yes(p("Crash safe","崩溃安全"),r.crashSafe)]:[]),yes(p("Predictable tail","尾延迟可预测"),r.tailPredictable)]));break;
      }
      case 5: {
        const c=world.ch5Deployments.formats_json;
        const workload=p("Cross-language fleet · preserve cargo IDs","跨语言船队 · 保全货物 ID");
        if(!c){stages.push(stage(ch,workload));break;}
        const r=simulateFormatsJson({...c,crossLangFleet:true});
        stages.push(stage(ch,workload,[yes(p("Cross-language safe","跨语言安全"),r.crossLangSafe),yes(p("No unsafe deserialization","反序列化安全"),r.rceSecurityOk),yes(p("ID precision","ID 精度"),r.idPrecisionOk),max(p("Payload (bytes)","载荷（字节）"),r.payloadBytes,80)]));break;
      }
      case 6: {
        const c=world.deployment, storm=frontier||risk;
        const workload=risk?p("Codec stage unverified: storm rerouting","编码阶段未验证：风暴改道"):storm?p("Storm: two replicas, 100 ms lag","风暴：双副本、100ms 延迟"):p("Calm: two replicas, 30 ms lag","平静：双副本、30ms 延迟");
        if(!c){stages.push(stage(ch,workload));break;}
        const r=benchmark({...c,lag:storm?100:30,storm,second:true});
        stages.push(stage(ch,workload,[max(p("Stale replies /1000","旧读 /1000"),r.failures,0),max(p99,r.p99,100),max(p("Leader reads (%)","主节点读（%）"),r.leaderPercent,50)]));break;
      }
      case 7: {
        const c=world.ch7Deployments.secondary_idx, heavy=frontier||risk;
        const workload=risk?p("Unverified order reads: secondary search retries","订单读取未达标或未验证：二级索引重试"):heavy?p("High search demand","搜索高峰"):p("Normal search demand","正常搜索需求");
        if(!c){stages.push(stage(ch,workload));break;}
        const r=simulateSecondaryIdx({...c,readHeavySecondary:heavy});
        stages.push(stage(ch,workload,[max(p("Read P99 (ms)","读 P99（ms）"),r.readP99Ms,heavy?39:99),max(p("Write P99 (ms)","写 P99（ms）"),r.writeP99Ms,39),...(heavy?[max(p("Shards per read","单次读分片数"),r.shardsHitPerRead,1)]:[])]));break;
      }
      case 8: {
        const c=world.ch8Deployments.serializable;
        const workload=p("Competing berth reservations: mixed reads/writes","争抢泊位：混合读写");
        if(!c){stages.push(stage(ch,workload));break;}
        const r=simulateSerializable({...c,mixedReadWrite:true});
        stages.push(stage(ch,workload,[yes(p("Serializable","可串行化"),r.serializableOk),max(p99,r.readP99Ms,49),max(p("Abort rate (%)","中止率（%）"),r.deadlockAbortsPct,5),yes(p("Nonblocking reads","读不阻塞"),r.nonBlockingReads)]));break;
      }
      case 9: {
        const c=world.ch9Deployments.unreliable_networks, burst=frontier||risk;
        const workload=risk?p("Reservations unverified: burst of retries","泊位预订未达标或未验证：重试突发"):burst?p("Noisy-neighbor burst","邻居流量突发"):p("Normal shared network","正常共享网络");
        if(!c){stages.push(stage(ch,workload));break;}
        const r=simulateUnreliableNet({...c,noisyNeighborBurst:burst});
        stages.push(stage(ch,workload,[max(p("False dead nodes","误判失效节点"),r.falseDeadNodes,0),no(p("Unknown outcome risk","结果不明风险"),r.unknownOutcomeRisk),min(p("Link utilization (%)","链路利用率（%）"),r.linkUtilizationPct,70)]));break;
      }
      case 10: {
        const c=world.ch10Deployments.linearizability_cap, race=frontier||risk;
        const workload=risk?p("Unverified messages: competing retried allocations","消息未达标或未验证：重试分配竞争"):race?p("Cross-channel allocation race","跨渠道分配竞争"):p("Normal charter allocation","正常船契分配");
        if(!c){stages.push(stage(ch,workload));break;}
        const r=simulateLinearizability({...c,crossChannelRace:race});
        stages.push(stage(ch,workload,[max(p("Recency violations","新鲜度违规"),r.recencyViolations,0),yes(p("Unique allocation","唯一分配"),r.uniquenessSafe),yes(p("Cross-channel safe","跨渠道安全"),r.crossChannelSafe)]));break;
      }
      case 11: {
        const c=world.ch11Deployments.dataflow_shuffle;
        const workload=frontier?p("Petabyte chart join","PB 级海图连接"):p("Routine chart join","常规海图连接");
        if(!c){stages.push(stage(ch,workload));break;}
        const r=simulateDataflowShuffle({...c,petabyteJoinLoad:frontier});
        stages.push(stage(ch,workload,[max(p("Duration (min)","耗时（分钟）"),r.jobDurationMin,35),yes(p("Reducer memory safe","Reducer 内存安全"),r.reducerRamPerKeyOk),yes(p("Pipelined optimizer","流水线优化"),r.optimizerPipelined)]));break;
      }
      case 12: {
        const c=world.ch12Deployments.messaging_logs, replay=frontier||risk;
        const workload=risk?p("Batch chart unverified: catch-up replay","批处理海图未达标或未验证：追赶重放"):replay?p("Offline consumer replay","离线消费者重放"):p("Online observation stream","在线观测流");
        if(!c){stages.push(stage(ch,workload));break;}
        const r=simulateMessagingLogs({...c,offlineConsumerReplay:replay});
        stages.push(stage(ch,workload,[max(p("Reordered/lost events","乱序或丢失事件"),r.reorderedOrLost,0),yes(p("Replayable partitions","可重放分区"),r.replayablePartitions),yes(p("Consumer isolation","慢消费者隔离"),r.slowConsumerIsolated)]));break;
      }
      case 13: {
        const c=world.ch13Deployments.observing_state, reconnect=frontier||risk;
        const workload=risk?p("Event stream unverified: clients resynchronize","事件流未达标或未验证：客户端重新同步"):reconnect?p("Mobile disconnect storm","移动端断线风暴"):p("Online travelers","在线旅人");
        if(!c){stages.push(stage(ch,workload));break;}
        const r=simulateObservingState({...c,mobileDisconnectStorm:reconnect});
        stages.push(stage(ch,workload,[max(p("Stale UI (s)","界面陈旧（秒）"),r.staleUiSeconds,2),yes(p("Resume offline","离线恢复"),r.offlineResumeOk),yes(p("Read provenance","读事件血缘"),r.readProvenanceLogged)]));break;
      }
      case 14: {
        const c=world.ch14Deployments.toxic_assets_stewardship, incident=frontier||risk;
        const workload=risk?p("Unverified provenance: stewardship incident drill","血缘未达标或未验证：数据治理事故演习"):incident?p("Breach/subpoena drill","泄露或传票演习"):p("Routine stewardship","常规数据治理");
        if(!c){stages.push(stage(ch,workload));break;}
        const r=simulateToxicAssets({...c,breachOrSubpoenaEvent:incident});
        stages.push(stage(ch,workload,[max(p("Exposed personal records (k)","暴露个人记录（千条）"),r.exposedPersonalRecordsK,0),yes(p("Data minimized","数据最小化"),r.dataMinimizedOk),yes(p("Ethics review culture","持续伦理审查"),r.ongoingEthicsCulture)]));break;
      }
    }
  }
  return stages;
}
export const expeditionCleared=(stages:ExpeditionStage[])=>stages.length>0&&stages.every(s=>s.status==="pass");

export type ExpeditionForecast = "pass"|"fail"|"missing";
export function recordExpedition(world:World,route:number,mode:ExpeditionMode):boolean {
  const key=`${route}:${mode}`;
  if (!expeditionCleared(evaluateExpedition(world,route,mode))||world.expeditionStamps.includes(key)) return false;
  world.expeditionStamps.push(key);
  return true;
}
const esc=(s:string)=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const label=(pair:Pair,zh:boolean)=>esc(pair[Number(zh)]);
const tr=(zh:boolean,en:string,cn:string)=>zh?cn:en;
const btn=(action:string,name:string,cls="reference")=>`<button data-action="${action}" class="${cls}">${name}</button>`;
export function renderRelicDiagnostic(world:World,ch:number,zh:boolean):string {
  if(!foundRelic(world.treasureLog,ch)||!relics[ch])return "";
  return `<div class="relic-diagnostic"><h3>${relics[ch].icon} ${label(relics[ch].name,zh)} · ${tr(zh,"Diagnostic tool","诊断工具")}</h3>
  <p>${label(relics[ch].lesson,zh)}</p><p class="fine">${tr(zh,"Compare model outputs and limits from the recovered experiments. This tool informs decisions, not automatic fixes.","对比已寻获实验的模型结果和约束，帮助判断，而不是自动修复。")}</p>
  ${treasureScenarios(ch).map(s=>`<details><summary>${label(s.title,zh)}</summary><div class="relic-table"><table><thead><tr><th>${tr(zh,"Design","方案")}</th>${s.metrics.map(m=>`<th>${label(m.label,zh)}<small>${esc(m.op)} ${m.target}${esc(m.unit)}</small></th>`).join("")}<th>${tr(zh,"Fits","达标")}</th></tr></thead><tbody>${s.options.map(o=>{const values=o.run();return `<tr><td>${label(o.label,zh)}</td>${values.map((v,i)=>`<td>${v}${esc(s.metrics[i].unit)}</td>`).join("")}<td>${scenarioPasses(s,values)?"✓":"✗"}</td></tr>`;}).join("")}</tbody></table></div></details>`).join("")}</div>`;
}

export function renderMuseum(world:World,inspect:number|null,zh:boolean):string {
  return `<section class="guide"><h1>${tr(zh,"Relic museum","知识宝物收藏馆")} · ${relicCount(world.treasureLog)}/14</h1><p>${tr(zh,"Recover the ruins' relics to unlock comparative diagnostics for every chapter.","探访遗迹，收集宝物，解锁每章的对比诊断工具。")}</p>
  <div class="relic-grid">${treasureChapters.map(ch=>{const r=relics[ch],found=foundRelic(world.treasureLog,ch),progress=treasureProgress(world.treasureLog,ch);return `<article class="relic-card ${found?"recovered":"locked"}"><span class="treasure-icon">${found?r.icon:"◇"}</span><strong>${ch}. ${found?label(r.name,zh):tr(zh,"Undiscovered relic","未寻获宝物")}</strong><small>${found?tr(zh,"Diagnostic unlocked","诊断工具已解锁"):`${tr(zh,"Clues","线索")} ${Number(!!(progress.clues&1))+Number(!!(progress.clues&2))}/2 · ${tr(zh,"Cases","场景")} ${progress.solved.filter(i=>i>=0).length}/${progress.solved.length}`}</small>${found?btn(`relicInspect-${ch}`,tr(zh,"Use diagnostic","使用诊断工具"),inspect===ch?"active":"reference"):btn(`relicMap-${ch}`,tr(zh,"Investigate","调查线索"))}${found?btn(`relicLab-${ch}`,tr(zh,"Open lab","打开实验场")):""}</article>`;}).join("")}</div>
  ${inspect!==null?`<div id="relic-inspection">${renderRelicDiagnostic(world,inspect,zh)}</div>`:""}</section>`;
}
export function renderCampaign(world:World,routeId:number,mode:ExpeditionMode,shown:number,inspect:number|null,zh:boolean,forecasts:Partial<Record<number,ExpeditionForecast>>={}):string {
  const route=expeditionRoutes[routeId]??expeditionRoutes[0];
  const stages=evaluateExpedition(world,route.id,mode);
  const revealed=stages.slice(0,shown);
  const complete=revealed.length===stages.length;
  const next=stages[shown];
  const forecastCount=revealed.filter(s=>forecasts[s.chapter]!==undefined).length;
  const correctForecasts=revealed.filter(s=>forecasts[s.chapter]===s.status).length;
  return `<section class="guide"><h1>${tr(zh,"Regional expeditions","海域综合探险")}</h1>
  <p>${tr(zh,"Sail with the designs you deployed. Choose a contract, anticipate the risks, and reveal the results one leg at a time.","以已部署的架构出航。选择航线契约，预判风险，逐段揭晓实际结果。")}</p>
  <div class="expedition-routes">${expeditionRoutes.map(r=>btn(`expRoute-${r.id}`,label(r.title,zh)+` · ${world.expeditionStamps.filter(s=>s.startsWith(r.id+":")).length}/2 🏆`,r.id===route.id?"active":"")).join("")}</div><h2>${label(route.title,zh)}</h2><p>${label(route.brief,zh)}</p>
  <div class="wb-tabs">${btn("expMode-charted",tr(zh,"Charted waters","已知航道"),mode==="charted"?"active":"")}${btn("expMode-frontier",tr(zh,"Frontier expedition","险境探险"),mode==="frontier"?"active":"")}</div>
  <p class="fine">${tr(zh,"The frontier explicitly raises workload and incident pressure. On either contract, an unverified or failed stage can activate retry/recovery load at the next stage. These are stated educational assumptions, not a production system integration.","险境探险提升负载和事故压力；两种航道中，前一段失败或未验证会触发下一段的重试/恢复负载。这是明确的教学假设，而非真实生产系统的集成模拟。")}</p>
  <div class="expedition-track">${stages.map((s,i)=>`<span class="${i<shown?s.status:"pending"}">${i<shown?(s.status==="pass"?"✓":s.status==="fail"?"✗":"?"):"⚓"} ${tr(zh,"Ch","第")} ${s.chapter}${zh?"章":""}</span>`).join("<b>→</b>")}</div>
  ${!complete?`<div class="primer"><h3>${tr(zh,"Next leg","下一段")} · ${tr(zh,"Chapter","第")} ${next.chapter}${zh?"章":""}</h3><p>${label(next.workload,zh)}</p>
  <p>${tr(zh,"Forecast (optional): will your deployed design meet this leg's targets?","航海预判（可选）：你的部署方案能否达标？")}</p><div class="wb-tabs">${(["pass","fail","missing"] as const).map((f,i)=>btn("expForecast-"+f,[tr(zh,"Pass","达标"),tr(zh,"Miss a target","不达标"),tr(zh,"Not deployed","未部署")][i],forecasts[next.chapter]===f?"active":"reference")).join("")}</div>
  ${foundRelic(world.treasureLog,next.chapter)?btn("expInspect-"+next.chapter,tr(zh,"Consult recovered diagnostic","查阅宝物诊断")):""}
  ${inspect===next.chapter?renderRelicDiagnostic(world,next.chapter,zh):""}
  ${btn("expNext",shown?tr(zh,"Reveal next leg","驶向下一段"):tr(zh,"Set sail","启航"),"primary")}</div>`:""}
  ${forecastCount?`<p class="fine" role="status">${tr(zh,"Correct forecasts","正确预判")} ${correctForecasts}/${forecastCount}</p>`:""}
  ${revealed.map(s=>`<article class="expedition-stage ${s.status}"><h3>${tr(zh,"Chapter","第")} ${s.chapter}${zh?"章":""} · ${foundRelic(world.treasureLog,s.chapter)?label(relics[s.chapter].name,zh):tr(zh,"Deployment test","部署测试")} — ${s.status==="pass"?tr(zh,"✓ Passed","✓ 达标"):s.status==="fail"?tr(zh,"✗ Needs repair","✗ 待改进"):tr(zh,"? Missing deployment","? 尚未部署")}</h3><p>${label(s.workload,zh)}</p>
    ${forecasts[s.chapter]?`<p class="fine">${forecasts[s.chapter]===s.status?tr(zh,"✓ Forecast confirmed","✓ 预判正确"):tr(zh,"Forecast differed; compare the evidence below.","预判与实际不同，请对照下方数据。")}</p>`:""}
    ${s.metrics.length?`<div class="relic-table"><table><thead><tr><th>${tr(zh,"Metric","指标")}</th><th>${tr(zh,"Observed","实测")}</th><th>${tr(zh,"Target","要求")}</th></tr></thead><tbody>${s.metrics.map(m=>`<tr><td>${label(m.label,zh)}</td><td>${typeof m.value==="boolean"?(m.value?"✓":"✗"):m.value}</td><td>${esc(m.target)} ${m.passed?"✓":"✗"}</td></tr>`).join("")}</tbody></table></div>`:`<p>${tr(zh,"Deploy the corresponding design in the workbench first.","请先在相关实验场部署方案。")}</p>`}
    ${btn(`relicLab-${s.chapter}`,tr(zh,"Inspect / revise design","检查 / 改进架构"))}${foundRelic(world.treasureLog,s.chapter)?btn(`expInspect-${s.chapter}`,tr(zh,"Use recovered diagnostic","使用已解锁诊断")):btn(`relicMap-${s.chapter}`,tr(zh,"Discover relic","寻找宝物"))}
    ${inspect===s.chapter?renderRelicDiagnostic(world,s.chapter,zh):""}</article>`).join("")}
  ${complete?`<div role="status" class="treasure-reward"><h2>${expeditionCleared(revealed)?tr(zh,"🏆 Expedition completed · stamp recorded","🏆 航线挑战成功 · 获得航海印章"):tr(zh,"Log the lessons and try again","记录航行教训，再试一次")}</h2><p>${revealed.filter(s=>s.status==="pass").length}/${stages.length} ${tr(zh,"legs passed","航段达标")}</p></div>`:""}
  ${shown?btn("expRestart",tr(zh,"Restart expedition","重新出航")):""}<p class="fine">${tr(zh,"Stamps record past completed contracts. No mastery, time, money or deployments are changed. Sail again after revising a design.","印章记录曾经成功的航线契约。探险不改变掌握进度、时间、资源及部署；改进架构后可重新出航。")}</p></section>`;
}
