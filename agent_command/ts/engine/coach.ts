// Live step-by-step coaching & canonical book rationale engine for AgentOps Command.
// Inspects topology and scenario goals to always tell the player what to click next,
// provide a one-click Focus target, and explain WHY using real concepts from all 3 books.

import {
  ARE_REASONING_LABELS,
  COORDINATION_LABELS,
  FAULT_LABELS,
  MODULE_INFO,
  REASONING_LABELS,
} from "../content/i18n";
import type {
  BilingualText,
  CoachGuide,
  CoachStep,
  HubEdge,
  HubNode,
  HubTopology,
  ScenarioDefinition,
} from "../types";
import { computeEvalAnalytics, hasModule } from "./metrics";
import { allCrisesInspected } from "./simulator";

export function buildCoachGuide(scenario: ScenarioDefinition, topo: HubTopology): CoachGuide {
  const steps: CoachStep[] = [];
  const analytics = computeEvalAnalytics(topo);
  const g = scenario.goal;

  // Step 1: Beat 1 — Inspect flashing crisis nodes / edges
  const uninspectedNode = topo.nodes.find((n) => n.crisisTarget && !n.inspected);
  const uninspectedEdge = topo.edges.find((e) => e.crisisTarget && !e.inspected);
  const hasCrises = topo.nodes.some((n) => n.crisisTarget) || topo.edges.some((e) => e.crisisTarget);
  if (hasCrises && g.requireAllInspected !== false) {
    const done = allCrisesInspected(topo);
    let targetName: BilingualText = { zh: "全部告警节点与连线", en: "all alert nodes & edges" };
    if (uninspectedNode) {
      targetName = uninspectedNode.label;
    } else if (uninspectedEdge) {
      targetName = uninspectedEdge.label;
    }

    let crisisFocus: CoachStep["focus"] = { tab: "workbench" };
    if (uninspectedNode) {
      crisisFocus = { tab: "workbench", nodeId: uninspectedNode.id };
    } else if (uninspectedEdge) {
      crisisFocus = { tab: "workbench", edgeId: uninspectedEdge.id };
    }

    steps.push({
      id: "inspect-crises",
      done,
      action: done
        ? { zh: "已完成所有告警信号与故障轨迹取证", en: "All crisis signals & traces inspected" }
        : {
            zh: `点击告警对象「${targetName.zh}」完成故障取证`,
            en: `Click flashing target "${targetName.en}" to inspect root cause`,
          },
      reason: {
        zh: "《Evals》Ch3 与《ARE》Ch2 强调：切忌盲改提示词或架构，先看原始 Trace 与语义遥测才能跨越理解鸿沟。",
        en: "Evals Ch3 & ARE Ch2: Always inspect raw traces and semantic telemetry first to bridge the Gulf of Comprehension.",
      },
      focus: crisisFocus,
    });
  }

  // Step 2: Remediate active node faults
  const faultyNode = topo.nodes.find((n) => Boolean(n.faultTag));
  if (g.requireAllFaultsCleared && (faultyNode || scenario.initialHub.nodes.some((n) => n.faultTag))) {
    const done = !faultyNode;
    const faultLabel = faultyNode?.faultTag ? FAULT_LABELS[faultyNode.faultTag] : null;
    const nodeZh = faultyNode ? faultyNode.label.zh : "";
    const nodeEn = faultyNode ? faultyNode.label.en : "";
    steps.push({
      id: "clear-node-faults",
      done,
      action: done
        ? { zh: "已修复节点级工程故障标签", en: "All node-level engineering defects resolved" }
        : {
            zh: `选中「${nodeZh}」并修复「${faultLabel?.zh ?? "故障"}」`,
            en: `Select "${nodeEn}" and remediate "${faultLabel?.en ?? "fault"}"`,
          },
      reason: {
        zh: "未清除的节点故障（脆弱 JSON、记忆投毒、冷启动或路径逃逸）会在流量压测中按步放大。",
        en: "Unresolved node faults (brittle JSON, memory poisoning, cold starts, sandbox escapes) amplify across multi-step loops.",
      },
      focus: faultyNode ? { tab: "workbench", nodeId: faultyNode.id } : { tab: "workbench" },
    });
  }

  // Step 3: Harden unbounded raw links
  const badEdge = topo.edges.find((e) => e.kind === "unbounded_link");
  if (g.forbidUnboundedLinks && (badEdge || scenario.initialHub.edges.some((e) => e.kind === "unbounded_link"))) {
    const done = !badEdge;
    const edgeZh = badEdge ? badEdge.label.zh : "";
    const edgeEn = badEdge ? badEdge.label.en : "";
    steps.push({
      id: "harden-unbounded-edges",
      done,
      action: done
        ? { zh: "所有无约束高危直连已加固为受控通道", en: "All unbounded raw links hardened with guardrails" }
        : {
            zh: `选中红色无约束连线「${edgeZh}」并加固契约/护栏`,
            en: `Select red unbounded edge "${edgeEn}" and harden it`,
          },
      reason: {
        zh: "《AI Agents》Ch5–6 指出：系统提示不能替代契约与沙盒边界，必须为每条工具与状态连线加装校验、重试上限与隔离门。",
        en: "AI Agents Ch5–6: System prompts are not containment; every tool/state link needs schema validation, retry caps, and policy gates.",
      },
      focus: badEdge ? { tab: "workbench", edgeId: badEdge.id } : { tab: "workbench" },
    });
  }

  // Step 4: Required control modules
  if (g.requiredModules) {
    for (const mod of g.requiredModules) {
      const done = hasModule(topo, mod);
      const info = MODULE_INFO[mod];
      steps.push({
        id: `mod-${mod}`,
        done,
        action: done
          ? { zh: `已启用模块：${info.label.zh}`, en: `Enabled module: ${info.label.en}` }
          : { zh: `在控制模块页启用「${info.label.zh}」`, en: `Enable "${info.label.en}" in Modules tab` },
        reason: info.desc,
        focus: { tab: "modules", moduleKind: mod },
      });
    }
  }

  // Step 5: Eval Lab goals (Open/Axial coding, Cohen's Kappa, TPR/TNR judge calibration, Review UI/Sampling)
  if (g.requireOpenAxialCoding) {
    const done = topo.evalLab.openCodingDone && topo.evalLab.axialTaxonomyMapped;
    steps.push({
      id: "eval-open-axial",
      done,
      action: done
        ? { zh: "已完成 Open Coding 与 Axial 故障归类", en: "Completed Open & Axial Error Coding" }
        : {
            zh: "在「评估校准台」执行 Open Coding 并汇总 Axial 故障分类",
            en: "Run Open Coding and map Axial Failure Taxonomy in Eval Lab",
          },
      reason: {
        zh: "《Evals》Ch3：先逐条阅读 Trace 做开放式记录（Open Coding），再聚类为结构化失效模式（Axial Coding），避免凭直觉修 Bug。",
        en: "Evals Ch3: Open Coding reads raw traces inductively; Axial Coding structures recurring failure modes before writing automated evals.",
      },
      focus: { tab: "eval_lab", controlHint: "open-axial" },
    });
  }

  if (g.minKappa !== undefined) {
    const done = analytics.cohensKappa >= g.minKappa;
    steps.push({
      id: "eval-kappa",
      done,
      action: done
        ? { zh: `Cohen's Kappa 已达标（κ = ${analytics.cohensKappa}）`, en: `Cohen's Kappa calibrated (κ = ${analytics.cohensKappa})` }
        : {
            zh: `在「评估校准台」发起对齐会拉高 Cohen's Kappa 至 ≥ ${g.minKappa}（当前 ${analytics.cohensKappa}）`,
            en: `Run Rubric Alignment Session in Eval Lab until Cohen's Kappa ≥ ${g.minKappa} (now ${analytics.cohensKappa})`,
          },
      reason: {
        zh: "《Evals》Ch4：纯 Percent Agreement 会被类别不平衡误导，需用剔除随机一致的 Cohen's Kappa 对齐团队评审标准。",
        en: "Evals Ch4: Percent Agreement is misleading under class skew; Cohen's Kappa measures true inter-annotator alignment above chance.",
      },
      focus: { tab: "eval_lab", controlHint: "kappa" },
    });
  }

  if (g.minTrueSuccessRate !== undefined || g.maxJudgeBias !== undefined) {
    const tprOk = topo.evalLab.judgeTpr >= 0.88 && topo.evalLab.judgeTnr >= 0.88;
    const rateOk = g.minTrueSuccessRate === undefined || analytics.trueSuccessRate >= g.minTrueSuccessRate;
    const done = tprOk && rateOk;
    steps.push({
      id: "eval-judge-cal",
      done,
      action: done
        ? {
            zh: `裁判已校准（TPR=${topo.evalLab.judgeTpr} / TNR=${topo.evalLab.judgeTnr}，真实成功率 ${(analytics.trueSuccessRate * 100).toFixed(0)}%）`,
            en: `Judge calibrated (TPR=${topo.evalLab.judgeTpr} / TNR=${topo.evalLab.judgeTnr}, True Success ${(analytics.trueSuccessRate * 100).toFixed(0)}%)`,
          }
        : {
            zh: "在「评估校准台」迭代优化 LLM-as-Judge 提示词，使 TPR/TNR ≥ 0.88 并校正真实成功率",
            en: "Refine LLM-as-Judge TPR/TNR ≥ 0.88 in Eval Lab to calibrate True Success Rate",
          },
      reason: {
        zh: "《Evals》Ch5：不完美裁判会扭曲表面通过率，需在测试集度量 TPR/TNR 并用 Rogan-Gladen 公式与 Bootstrap 区间还原真实成功率。",
        en: "Evals Ch5: Imperfect judges bias raw pass rates; measure TPR & TNR on a test split and correct via Rogan-Gladen + Bootstrap CI.",
      },
      focus: { tab: "eval_lab", controlHint: "judge" },
    });
  }

  if (g.requireReviewUiTier || g.requireSampling) {
    const order = { spreadsheet: 0, custom_ui: 1, evalgen_docwrangler: 2 };
    const uiOk = !g.requireReviewUiTier || order[topo.evalLab.reviewUiTier] >= order[g.requireReviewUiTier];
    const sampOk = !g.requireSampling || topo.evalLab.samplingStrategy === g.requireSampling;
    const done = uiOk && sampOk;
    steps.push({
      id: "eval-review-ui",
      done,
      action: done
        ? { zh: "人工审查界面与轨迹采样策略已就绪", en: "Human Review UI & Trace Sampling configured" }
        : {
            zh: "在「评估校准台」升级审查界面（EvalGen/DocWrangler）并切换高价值采样策略",
            en: "Upgrade Review UI (EvalGen/DocWrangler) and high-leverage sampling in Eval Lab",
          },
      reason: {
        zh: "《Evals》Ch10–11：定制审查界面与不确定性/失败驱动采样能把人工审核吞吐提升数倍，配合聚类 EDA 快速暴露系统性缺陷。",
        en: "Evals Ch10–11: Purpose-built review UIs and uncertainty/failure-driven sampling accelerate human review and surface clustered defects.",
      },
      focus: { tab: "eval_lab", controlHint: "review-ui" },
    });
  }

  // Step 6: RAG & Tool 4-Stage goals
  if (g.minNdcg !== undefined) {
    const done = analytics.ragNdcgAtK >= g.minNdcg;
    steps.push({
      id: "rag-ndcg",
      done,
      action: done
        ? { zh: `RAG 排序质量达标（NDCG@k = ${analytics.ragNdcgAtK}）`, en: `RAG ranking tuned (NDCG@k = ${analytics.ragNdcgAtK})` }
        : {
            zh: `在「RAG 与工具」调节切块/重叠并启用混合检索，使 NDCG@k ≥ ${g.minNdcg}（当前 ${analytics.ragNdcgAtK}）`,
            en: `Tune chunk size/overlap & hybrid retrieval in RAG & Tools until NDCG@k ≥ ${g.minNdcg} (now ${analytics.ragNdcgAtK})`,
          },
      reason: {
        zh: "《Evals》Ch7：切块过大稀释相关性、过小切断语境，结合 BM25+Embedding 混合检索与合成难题过滤可显著拉高 MRR 与 NDCG@k。",
        en: "Evals Ch7: Balanced chunk overlap + hybrid BM25/dense retrieval + hard synthetic QA filtering maximize MRR and NDCG@k.",
      },
      focus: { tab: "rag_tools", controlHint: "rag" },
    });
  }

  if (g.minHardenedToolStages !== undefined) {
    const count = topo.ragToolLab.toolStageHardening.filter(Boolean).length;
    const done = count >= g.minHardenedToolStages;
    steps.push({
      id: "tool-stages",
      done,
      action: done
        ? { zh: `已完成 ${count}/4 个工具调用阶段加固`, en: `${count}/4 tool-calling stages hardened` }
        : {
            zh: `在「RAG 与工具」加固 4 阶段工具评估（至少 ${g.minHardenedToolStages}/4 阶段），消除热力图红区`,
            en: `Harden at least ${g.minHardenedToolStages}/4 tool-call stages in RAG & Tools to cool the heatmap`,
          },
      reason: {
        zh: "《Evals》Ch8：分别评估选工具、参数生成、安全执行与输出处理 4 个阶段，并用状态转移失败热力图锁定根因热点。",
        en: "Evals Ch8: Evaluating Selection, Argument Gen, Execution, and Output separately pinpoints exact transition-failure hotspots.",
      },
      focus: { tab: "rag_tools", controlHint: "heatmap" },
    });
  }

  // Step 7: Physics / Model / Reasoning / Cache / Cascade goals
  if (g.requireReasoningPattern) {
    const done = g.requireReasoningPattern.includes(topo.physicsLab.reasoningPattern);
    const rec = REASONING_LABELS[g.requireReasoningPattern[0]];
    steps.push({
      id: "physics-reasoning",
      done,
      action: done
        ? { zh: "已切换至目标推理编排范式", en: "Target reasoning architecture selected" }
        : {
            zh: `在「推理与成本」将推理范式切换为「${rec.zh}」`,
            en: `Switch reasoning pattern to "${rec.en}" in Physics tab`,
          },
      reason: {
        zh: "《AI Agents》Ch2–3：复杂多步任务需从单次直出升级为 ReAct 反思、测试时搜索（ToT/AB-MCTS）或层级主管/蜂群协作。",
        en: "AI Agents Ch2–3: Complex tasks require upgrading from single-shot to ReAct reflection, ToT/AB-MCTS search, or Supervisor/Swarm.",
      },
      focus: { tab: "physics", controlHint: "reasoning" },
    });
  }

  if (g.requirePostTraining) {
    const done = (g.requirePostTraining as string[]).includes(topo.physicsLab.postTrainingMethod);
    steps.push({
      id: "physics-posttrain",
      done,
      action: done
        ? { zh: "已启用强化学习后训练策略（GRPO/GSPO）", en: "RL post-training policy active (GRPO/GSPO)" }
        : {
            zh: "在「推理与成本」启用 GRPO/GSPO 组相对强化学习后训练",
            en: "Enable GRPO/GSPO post-training in Physics tab",
          },
      reason: {
        zh: "《AI Agents》Ch3：GRPO/GSPO 通过组内相对优势与序列级奖励，在不依赖昂贵独立价值网络的前提下显著提升推理与工具使用能力。",
        en: "AI Agents Ch3: GRPO/GSPO leverage group-relative scoring & sequence-level rewards to teach agents multi-step reasoning.",
      },
      focus: { tab: "physics", controlHint: "posttrain" },
    });
  }

  if (g.requireModelTier || g.requireKvCache || g.cascadeThresholdRange) {
    const tierOk = !g.requireModelTier || (g.requireModelTier as string[]).includes(topo.physicsLab.modelTier);
    const kvOk = !g.requireKvCache || topo.physicsLab.kvCachePrefixPinned;
    const casOk =
      !g.cascadeThresholdRange ||
      (topo.physicsLab.cascadeConfidenceThreshold >= g.cascadeThresholdRange[0] &&
        topo.physicsLab.cascadeConfidenceThreshold <= g.cascadeThresholdRange[1]);
    const done = tierOk && kvOk && casOk;
    steps.push({
      id: "physics-cascade",
      done,
      action: done
        ? { zh: "模型层级、KV-Cache 前缀与级联校准已达标", en: "Model tier, KV-Cache prefix & cascade calibrated" }
        : {
            zh: "在「推理与成本」配置量化/模型级联（Model Cascade）、固定 KV-Cache 前缀并校准置信阈值",
            en: "Configure Quantized/Model Cascade, pin KV-Cache prefix & calibrate confidence threshold in Physics tab",
          },
      reason: {
        zh: "《AI Agents》Ch4/11 与《Evals》Ch12：静态前缀可大幅提升 KV-Cache 命中，离线校准的 Model Cascade 可在不掉精度的前提下骤降算力成本。",
        en: "AI Agents Ch4/11 & Evals Ch12: Cache-friendly static prefixes and offline-calibrated Model Cascades slash cost while preserving accuracy.",
      },
      focus: { tab: "physics", controlHint: "cascade" },
    });
  }

  if (g.requireStreamingFallback) {
    const done = topo.physicsLab.streamingFallbackEnabled;
    steps.push({
      id: "physics-fallback",
      done,
      action: done
        ? { zh: "流式输出与回退路由（Fallback Guy）已就绪", en: "Streaming & Fallback Guy enabled" }
        : {
            zh: "在「推理与成本」开启流式传输与自动回退模型（Fallback Guy）",
            en: "Enable Streaming & Fallback Guy routing in Physics tab",
          },
      reason: {
        zh: "《AI Agents》Ch7：生产环境必须用流式降低首字延迟，并为冷启动与超时故障准备确定性回退通道。",
        en: "AI Agents Ch7: Production agents need streaming for low TTFT and a deterministic fallback route for cold starts and timeouts.",
      },
      focus: { tab: "physics", controlHint: "fallback" },
    });
  }

  if (g.semanticCacheTauRange) {
    const [lo, hi] = g.semanticCacheTauRange;
    const tau = topo.physicsLab.semanticCacheTau;
    const done = tau >= lo && tau <= hi;
    steps.push({
      id: "physics-cache-tau",
      done,
      action: done
        ? { zh: `语义缓存阈值 τ 已处于安全区间（τ = ${tau}）`, en: `Semantic cache threshold τ in safe band (τ = ${tau})` }
        : {
            zh: `在「推理与成本」将语义缓存阈值 τ 调整至 ${lo}–${hi}（当前 ${tau}，过高命中率会返回过期错答）`,
            en: `Tune Semantic Cache τ to ${lo}-${hi} in Physics tab (now ${tau}; overly loose τ causes stale hits)`,
          },
      reason: {
        zh: "《AI Agents》Ch11 警示：高缓存命中率并不总是好事——语义阈值 τ 过宽会把不同上下文误判为命中，导致错答蔓延。",
        en: "AI Agents Ch11: High cache hit rate is not always good—loose semantic threshold τ returns stale or wrong synthesized responses.",
      },
      focus: { tab: "physics", controlHint: "cache-tau" },
    });
  }

  // Step 8: ARE Governance, Chaos, Digital Twin, Security & 9 Specialist Agents
  if (g.requireAreReasoningMode) {
    const done = g.requireAreReasoningMode.includes(topo.areGovLab.areReasoningMode);
    const rec = ARE_REASONING_LABELS[g.requireAreReasoningMode[0]];
    steps.push({
      id: "are-reasoning",
      done,
      action: done
        ? { zh: "已切换至匹配的 ARE 推理模式", en: "Matched ARE reasoning pattern active" }
        : {
            zh: `在「ARE 治理」切换推理模式为「${rec.zh}」`,
            en: `Switch ARE reasoning pattern to "${rec.en}" in ARE & Sec tab`,
          },
      reason: {
        zh: "《ARE》Ch9–10：不同风险场景对应不同决策图与推理模式，高影响变更应先仿真对比或协商让渡再提交执行。",
        en: "ARE Ch9–10: High-stakes reliability decisions require matching reasoning patterns (Simulate-Compare-Commit, Negotiate-Yield-Act).",
      },
      focus: { tab: "are_gov", controlHint: "are-mode" },
    });
  }

  if (g.forbidAuthorityLevel || g.maxShuntThreshold !== undefined || g.maxAceBlastCap !== undefined) {
    const authOk = !g.forbidAuthorityLevel || !g.forbidAuthorityLevel.includes(topo.areGovLab.authorityLevel);
    const shuntOk = g.maxShuntThreshold === undefined || topo.areGovLab.shuntThreshold <= g.maxShuntThreshold;
    const blastOk = g.maxAceBlastCap === undefined || topo.areGovLab.aceBlastCap <= g.maxAceBlastCap;
    const done = authOk && shuntOk && blastOk;
    steps.push({
      id: "are-authority-shunt",
      done,
      action: done
        ? { zh: "受治理自主权、紧急分流闸与爆炸半径上限已生效", en: "Authority Tier, Emergency Shunt & Blast Cap configured" }
        : {
            zh: "在「ARE 治理」将权限收敛至 L2/L3、收紧 Emergency Shunt 阈值并限制 ACE 爆炸半径",
            en: "Constrain Authority Tier to L2/L3, tighten Emergency Shunt threshold & cap ACE blast radius in ARE & Sec tab",
          },
      reason: {
        zh: "《ARE》Ch7 & Ch11：没有边界的自愈会触发失败放大；必须用权限分层、受限爆炸半径与紧急分流闸守住人类控制回路。",
        en: "ARE Ch7 & Ch11: Unbounded self-healing amplifies failures; Authority Tiers, Blast Caps, and Emergency Shunts protect human control.",
      },
      focus: { tab: "are_gov", controlHint: "authority" },
    });
  }

  if (g.requireDigitalTwin) {
    const done = topo.areGovLab.digitalTwinVerified;
    steps.push({
      id: "are-twin",
      done,
      action: done
        ? { zh: "已完成数字孪生预演与防谄媚校验", en: "Digital Twin pre-prod simulation verified" }
        : {
            zh: "在「ARE 治理」运行数字孪生仿真预演（Digital Twin），校准置信度并拦截迎合偏差",
            en: "Run Digital Twin Simulation in ARE & Sec tab to calibrate confidence & catch sycophancy",
          },
      reason: {
        zh: "《ARE》Ch12：在生产执行前用数字孪生连续仿真多场景，可提前发现模型漂移与盲目附和（Sycophancy）。",
        en: "ARE Ch12: Pre-production Digital Twin simulation catches confidence drift and sycophantic approvals before real outages occur.",
      },
      focus: { tab: "are_gov", controlHint: "twin" },
    });
  }

  if (g.minOwaspScannerCap !== undefined) {
    const done = topo.areGovLab.owaspScannerCap >= g.minOwaspScannerCap;
    steps.push({
      id: "are-owasp",
      done,
      action: done
        ? { zh: `OWASP 扫描防护等级已达标（${topo.areGovLab.owaspScannerCap}%）`, en: `OWASP Scanner cap configured (${topo.areGovLab.owaspScannerCap}%)` }
        : {
            zh: `在「ARE 治理」将 OWASP COMPASS 扫描器覆盖强度提升至 ≥ ${g.minOwaspScannerCap}%`,
            en: `Raise OWASP COMPASS scanner coverage to ≥ ${g.minOwaspScannerCap}% in ARE & Sec tab`,
          },
      reason: {
        zh: "《AI Agents》Ch12：单点规则容易被绕过，需采用模式权重与类别上限的多层系统级防御拦截间接提示注入。",
        en: "AI Agents Ch12: Layered scanners with pattern weights and category caps stop indirect prompt injections before tool execution.",
      },
      focus: { tab: "are_gov", controlHint: "owasp" },
    });
  }

  if (g.requireCoordination || g.minAreAgents !== undefined) {
    const coordOk = !g.requireCoordination || g.requireCoordination.includes(topo.areGovLab.coordinationMode);
    const agentsOk = g.minAreAgents === undefined || topo.areGovLab.activeAreAgents.length >= g.minAreAgents;
    const done = coordOk && agentsOk;
    const recCoord = g.requireCoordination ? COORDINATION_LABELS[g.requireCoordination[0]] : COORDINATION_LABELS.consensus_veto;
    steps.push({
      id: "are-ecosystem",
      done,
      action: done
        ? { zh: "多智能体共识/否决协议与 9 大 ARE 专业 Agent 生态已激活", en: "Multi-agent Consensus/Veto & ARE Specialist Ecosystem active" }
        : {
            zh: `在「ARE 治理」切换协调模式为「${recCoord.zh}」并部署 ≥ ${g.minAreAgents ?? 6} 个专业运维 Agent`,
            en: `Set Coordination to "${recCoord.en}" and activate ≥ ${g.minAreAgents ?? 6} Specialist ARE Agents`,
          },
      reason: {
        zh: "《ARE》Ch14–15：规模化可靠系统依赖 SRE 编排器的共识/否决协议，以及可观测性、拓扑、策略、发布、容量、健康、测试、业务影响与学习 9 大专业 Agent 协同。",
        en: "ARE Ch14–15: Multi-agent reliability relies on SRE Orchestrator consensus/veto protocols coordinating all 9 specialist ARE agents.",
      },
      focus: { tab: "are_gov", controlHint: "ecosystem" },
    });
  }

  const completedCount = steps.filter((s) => s.done).length;
  const nextStep = steps.find((s) => !s.done) ?? null;

  return {
    completedCount,
    totalCount: steps.length,
    steps,
    nextStep,
    readyToSimulate: nextStep === null,
  };
}

export function diagnoseNode(node: HubNode): BilingualText {
  if (node.faultTag) {
    const f = FAULT_LABELS[node.faultTag];
    return {
      zh: `检测到活跃故障「${f.zh}」：建议立即执行节点修复，并确认沙盒隔离/契约校验/记忆卫生/校准状态。`,
      en: `Active defect "${f.en}": Remediate this node now and verify sandbox, schema contract, memory hygiene, and calibration flags.`,
    };
  }
  const strengths: string[] = [];
  if (node.sandboxed) strengths.push("Sandbox");
  if (node.contractValidated) strengths.push("Contract");
  if (node.memoryHygiene) strengths.push("Mem-Hygiene");
  if (node.cacheOptimized) strengths.push("Cache");
  if (node.calibrated) strengths.push("Calibrated");
  return {
    zh: `节点状态健康（已激活：${strengths.length > 0 ? strengths.join(" / ") : "基础运行"}，权限层 L${node.authorityTier}）。可进一步加固或放流压测验证。`,
    en: `Node healthy (active: ${strengths.length > 0 ? strengths.join(" / ") : "Baseline"}, Authority L${node.authorityTier}). Ready for stress simulation.`,
  };
}

export function diagnoseEdge(edge: HubEdge): BilingualText {
  if (edge.kind === "unbounded_link") {
    return {
      zh: "高危无约束直连：缺少 Schema 校验、隔离护栏与重试上限，极易诱发提示注入逃逸或算力死循环，请立即点击「加固连线」。",
      en: "Unbounded raw link: Missing schema checks, policy guards, and retry bounds. Click 'Harden Link' immediately.",
    };
  }
  return {
    zh: `受控通道（${edge.guarded ? "护栏开启" : "护栏关闭"} · 重试上限 ${edge.retryBudget} 次）。可通过降低重试上限抑制智能体成本倍增因子。`,
    en: `Managed conduit (${edge.guarded ? "Guarded" : "Unguarded"} · retry budget ${edge.retryBudget}). Bounded retries curb the Agentic Cost Multiplier.`,
  };
}
