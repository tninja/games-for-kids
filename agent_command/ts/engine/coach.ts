// Concise live step-by-step coach for AgentOps Diorama V2.
// Always shows the single clearest next physical build, trace stamp, or parameter calibration step + WHY.

import type { CoachGuide, CoachStep, StageDefinition, StageRuntime } from "../types";
import { computeStageAnalytics } from "./metrics";

export function buildCoachGuide(stage: StageDefinition, rt: StageRuntime): CoachGuide {
  const steps: CoachStep[] = [];
  const g = stage.goal;
  const an = computeStageAnalytics(rt.slots, rt.tuning);

  // 1. Stamp real failed Traces in Trace Forensics Desk
  for (const tid of g.requiredTraceIds) {
    const tc = stage.traceCases.find((c) => c.id === tid);
    const done = rt.stampedTraceIds.includes(tid);
    const lblZh = tc ? tc.capsuleLabel.zh : tid;
    const lblEn = tc ? tc.capsuleLabel.en : tid;
    steps.push({
      id: `trace-${tid}`,
      done,
      action: done
        ? { zh: `已完成 Trace 取证：${lblZh}`, en: `Trace stamped: ${lblEn}` }
        : {
            zh: `打开「Trace 法医台」解剖报错轨迹「${lblZh}」并盖下根因印章`,
            en: `Open Trace Forensics & stamp root cause for "${lblEn}"`,
          },
      reason: {
        zh: "先看真实输入/输出轨迹再动手改代码，才能跨越《Evals》三大鸿沟中的理解鸿沟。",
        en: "Inspect real input/output traces before editing code to bridge the Gulf of Comprehension (Evals Ch1 & Ch3).",
      },
      focusKind: "trace",
      focusId: tid,
    });
  }

  // 2. Build physical miniature stations & apply Red -> Green code patches
  for (const sid of g.requiredSlotIds) {
    const slot = rt.slots.find((s) => s.id === sid);
    if (!slot) continue;
    const done = slot.built;
    steps.push({
      id: `slot-${sid}`,
      done,
      action: done
        ? { zh: `已建成「${slot.label.zh}」并上线绿色补丁代码`, en: `Built "${slot.label.en}" & patched code` }
        : {
            zh: `点击轨道槽位建造「${slot.label.zh}」（或在下方代码卡一键应用补丁）`,
            en: `Build "${slot.label.en}" on track (or click Apply Patch in Code Card)`,
          },
      reason: slot.code.explanation,
      focusKind: "slot",
      focusId: sid,
    });
  }

  // 3. Domain mathematical tuning steps
  if (g.minKappa !== undefined) {
    const done = an.cohensKappa >= g.minKappa;
    steps.push({
      id: "tune-kappa",
      done,
      action: done
        ? { zh: `Cohen's Kappa 已对齐（κ = ${an.cohensKappa}）`, en: `Cohen's Kappa aligned (κ = ${an.cohensKappa})` }
        : {
            zh: `在审校台发起「Rubric 对齐评审会」，把 Cohen's Kappa 拉高至 ≥ ${g.minKappa}（当前 ${an.cohensKappa}）`,
            en: `Run Rubric Alignment until Cohen's Kappa ≥ ${g.minKappa} (now ${an.cohensKappa})`,
          },
      reason: {
        zh: "《Evals》Ch4：偏斜数据集下 78% 的 Percent Agreement 可能只对应 0.30 的 Kappa，必须对齐 Rubric。",
        en: "Evals Ch4: 78% raw agreement under skew can hide κ=0.30; align rubrics to eliminate chance agreement.",
      },
      focusKind: "tuning",
      focusId: "kappa",
    });
  }

  if (g.minJudgeTpr !== undefined || g.minJudgeTnr !== undefined) {
    const tprMin = g.minJudgeTpr ?? 0.88;
    const tnrMin = g.minJudgeTnr ?? 0.88;
    const done = rt.tuning.judgeTpr >= tprMin && rt.tuning.judgeTnr >= tnrMin;
    steps.push({
      id: "tune-judge",
      done,
      action: done
        ? {
            zh: `裁判 TPR/TNR 已校准（真实成功率 ${Math.round(an.trueSuccessRate * 100)}%）`,
            en: `Judge calibrated (True Success ${Math.round(an.trueSuccessRate * 100)}%)`,
          }
        : {
            zh: `在裁判台调优 Judge 提示词，使 TPR ≥ ${tprMin} 且 TNR ≥ ${tnrMin}`,
            en: `Calibrate Judge TPR ≥ ${tprMin} & TNR ≥ ${tnrMin} in Calibration panel`,
          },
      reason: {
        zh: "《Evals》Ch5：用测试集 TPR/TNR 配合 Rogan-Gladen 与 Bootstrap 95% 区间还原真实成功率。",
        en: "Evals Ch5: Correct biased raw pass rates via Rogan-Gladen TPR/TNR and Bootstrap 95% CI.",
      },
      focusKind: "tuning",
      focusId: "judge",
    });
  }

  if (g.minNdcg !== undefined || g.minHardenedToolStages !== undefined) {
    const ragOk = g.minNdcg === undefined || an.ragNdcgAtK >= g.minNdcg;
    const toolOk =
      g.minHardenedToolStages === undefined ||
      rt.tuning.toolStages.filter(Boolean).length >= g.minHardenedToolStages;
    const done = ragOk && toolOk;
    steps.push({
      id: "tune-rag-tools",
      done,
      action: done
        ? {
            zh: `RAG（NDCG@k=${an.ragNdcgAtK}）与 4 阶段工具热力图已调优`,
            en: `RAG (NDCG@k=${an.ragNdcgAtK}) & 4-Stage Tool Heatmap calibrated`,
          }
        : {
            zh: `调优 RAG 切块/混合检索（NDCG@k ≥ ${g.minNdcg ?? 0.84}）并点亮全部 4 阶段工具校验`,
            en: `Tune RAG chunking/hybrid search (NDCG@k ≥ ${g.minNdcg ?? 0.84}) & harden all 4 tool stages`,
          },
      reason: {
        zh: "《Evals》Ch7–8：平衡切块重叠与混合检索拉升 NDCG@k，分 4 阶段拦截工具转移失败热点。",
        en: "Evals Ch7–8: Balanced chunk overlap + hybrid search boost NDCG@k while 4-stage assertions cool the heatmap.",
      },
      focusKind: "tuning",
      focusId: "rag_tools",
    });
  }

  if (g.semanticCacheTauRange || g.cascadeThresholdRange || g.requireKvCache) {
    const tauOk =
      !g.semanticCacheTauRange ||
      (rt.tuning.semanticCacheTau >= g.semanticCacheTauRange[0] &&
        rt.tuning.semanticCacheTau <= g.semanticCacheTauRange[1]);
    const casOk =
      !g.cascadeThresholdRange ||
      (rt.tuning.cascadeThreshold >= g.cascadeThresholdRange[0] &&
        rt.tuning.cascadeThreshold <= g.cascadeThresholdRange[1]);
    const kvOk = !g.requireKvCache || rt.tuning.kvCachePinned;
    const done = tauOk && casOk && kvOk;
    steps.push({
      id: "tune-cache-cascade",
      done,
      action: done
        ? {
            zh: `缓存 τ=${rt.tuning.semanticCacheTau}、KV-Cache 前缀与 Model Cascade 已校准`,
            en: `Cache τ=${rt.tuning.semanticCacheTau}, KV-Cache & Model Cascade calibrated`,
          }
        : {
            zh: "收紧语义缓存 τ 至 0.87–0.94、固定 KV-Cache 静态前缀并校准 Model Cascade 阈值（0.72–0.88）",
            en: "Tighten Semantic Cache τ (0.87-0.94), pin KV-Cache prefix & calibrate Model Cascade (0.72-0.88)",
          },
      reason: {
        zh: "《AI Agents》Ch11 与《Evals》Ch12：过宽缓存 τ 会返过期错答；静态前缀 + 离线级联大幅降本保精度。",
        en: "AI Agents Ch11 & Evals Ch12: Loose cache τ returns stale answers; static prefixes + calibrated cascades cut cost safely.",
      },
      focusKind: "tuning",
      focusId: "cache_cascade",
    });
  }

  if (
    g.forbidL4Authority ||
    g.maxShuntThreshold !== undefined ||
    g.maxAceBlastCap !== undefined ||
    g.requireDigitalTwin ||
    g.minOwaspCap !== undefined ||
    g.requireConsensusVeto ||
    g.minAreAgents !== undefined
  ) {
    const authOk = !g.forbidL4Authority || rt.tuning.authorityLevel !== "L4_unbounded";
    const shuntOk = g.maxShuntThreshold === undefined || rt.tuning.shuntThreshold <= g.maxShuntThreshold;
    const blastOk = g.maxAceBlastCap === undefined || rt.tuning.aceBlastCap <= g.maxAceBlastCap;
    const twinOk = !g.requireDigitalTwin || rt.tuning.digitalTwinVerified;
    const owaspOk = g.minOwaspCap === undefined || rt.tuning.owaspCap >= g.minOwaspCap;
    const coordOk = !g.requireConsensusVeto || rt.tuning.coordinationMode === "consensus_veto";
    const agentsOk = g.minAreAgents === undefined || rt.tuning.activeAreAgents.length >= g.minAreAgents;
    const done = authOk && shuntOk && blastOk && twinOk && owaspOk && coordOk && agentsOk;

    steps.push({
      id: "tune-shunt-are",
      done,
      action: done
        ? { zh: "受治理自主权、安全扫描与 ARE 多代理协同已就绪", en: "Governed Autonomy, OWASP & ARE Multi-Agent Mesh ready" }
        : {
            zh: "在治理控制台拉下 Emergency Shunt / 跑数字孪生 / 调高 OWASP 扫描并启用共识否决与专业 ARE Agent",
            en: "Pull Emergency Shunt / verify Digital Twin / raise OWASP scanner & enable Consensus+Veto ARE agents",
          },
      reason: {
        zh: "《ARE》Ch7–15 与《AI Agents》Ch12：权限分层、紧急分流闸、数字孪生与策略否决权是自愈系统的安全底线。",
        en: "ARE Ch7–15 & AI Agents Ch12: Authority Tiers, Emergency Shunt, Digital Twin, and Policy Veto keep autonomy safe.",
      },
      focusKind: "tuning",
      focusId: "shunt_are",
    });
  }

  // Final step: Live delivery streak proof on the sunlit diorama track!
  const streakDone = rt.mastered || rt.cleanStreak >= g.targetCleanDeliveries;
  steps.push({
    id: "live-streak",
    done: streakDone,
    action: streakDone
      ? {
          zh: `产线稳定通关！已连续零事故交付 ${rt.cleanStreak} 颗请求胶囊`,
          en: `Pipeline mastered! ${rt.cleanStreak} consecutive clean deliveries`,
        }
      : {
          zh: `放行实时轨道观察胶囊平稳过关（连续无事故进度：${rt.cleanStreak}/${g.targetCleanDeliveries}）`,
          en: `Watch live capsules run clean on the track (streak: ${rt.cleanStreak}/${g.targetCleanDeliveries})`,
        },
    reason: {
      zh: "真实流式胶囊不翻车且红队攻击被稳稳拦截，才代表补丁真正经受住了线上流量检验！",
      en: "Consecutive clean deliveries & blocked attacks prove your stations and code patches hold up under live traffic.",
    },
    focusKind: "watch",
  });

  const completedCount = steps.filter((s) => s.done).length;
  const nextStep = steps.find((s) => !s.done) ?? null;

  return {
    completedCount,
    totalCount: steps.length,
    steps,
    nextStep,
    readyForMastery: nextStep === null,
  };
}
