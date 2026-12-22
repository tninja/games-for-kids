import { getMission, MASTER_REFERENCE_CONFIG, MISSIONS } from "../content/tiers";
import type {
  Bilingual,
  ChaosVector,
  DeploymentTier,
  EmpireReport,
  FoundryWorldState,
  FrameSeverity,
  HarnessConfig,
  MissionId,
  MissionSpec,
  SimFrame,
  SimulationRun,
  TierId,
} from "../types";

// Deterministic Mulberry32 PRNG — never uses Math.random so all simulations & tests are reproducible.
export function createPrng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let z = state;
    z = Math.imul(z ^ (z >>> 15), z | 1);
    z ^= z + Math.imul(z ^ (z >>> 7), z | 61);
    return ((z ^ (z >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp = (value: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, value));

export function freshWorldState(): FoundryWorldState {
  return {
    version: 1,
    language: "zh",
    soundEnabled: true,
    bgmEnabled: false,
    metaphorLabels: false,
    activeMission: "m01",
    forensicSolved: [],
    deployments: {},
    deploymentModes: {},
    exploredBookKeys: [],
    masteredMissions: [],
    triageSolved: [],
    empireTicks: 0,
  };
}

export function restoreWorldState(raw: unknown): FoundryWorldState {
  const base = freshWorldState();
  if (!raw || typeof raw !== "object") return base;
  const obj = raw as Partial<FoundryWorldState>;
  const validMissions = new Set<string>(MISSIONS.map((m) => m.id));
  const activeMission =
    typeof obj.activeMission === "string" && validMissions.has(obj.activeMission)
      ? obj.activeMission
      : "m01";
  const forensicSolved = Array.isArray(obj.forensicSolved)
    ? obj.forensicSolved.filter((id): id is MissionId => typeof id === "string" && validMissions.has(id))
    : [];
  const masteredMissions = Array.isArray(obj.masteredMissions)
    ? obj.masteredMissions.filter((id): id is MissionId => typeof id === "string" && validMissions.has(id))
    : [];
  const exploredBookKeys = Array.isArray(obj.exploredBookKeys)
    ? obj.exploredBookKeys.filter((k): k is string => typeof k === "string")
    : [];
  const triageSolved = Array.isArray(obj.triageSolved)
    ? obj.triageSolved.filter((k): k is string => typeof k === "string")
    : [];
  const deployments: Partial<Record<MissionId, HarnessConfig>> = {};
  const deploymentModes: Partial<Record<MissionId, DeploymentTier>> = {};

  if (obj.deployments && typeof obj.deployments === "object") {
    for (const m of MISSIONS) {
      const candidate = (obj.deployments as Record<string, unknown>)[m.id];
      if (candidate && typeof candidate === "object") {
        deployments[m.id] = { ...MASTER_REFERENCE_CONFIG, ...(candidate as Partial<HarnessConfig>) };
        const rawMode = (obj.deploymentModes as Record<string, unknown> | undefined)?.[m.id];
        deploymentModes[m.id] = rawMode === "quick" ? "quick" : "certified";
      }
    }
  }

  return {
    version: 1,
    language: obj.language === "en" ? "en" : "zh",
    soundEnabled: obj.soundEnabled !== false,
    bgmEnabled: obj.bgmEnabled === true,
    metaphorLabels: obj.metaphorLabels === true,
    activeMission,
    forensicSolved: [...new Set(forensicSolved)],
    deployments,
    deploymentModes,
    exploredBookKeys: [...new Set(exploredBookKeys)],
    masteredMissions: [...new Set(masteredMissions)],
    triageSolved: [...new Set(triageSolved)],
    empireTicks:
      typeof obj.empireTicks === "number" && Number.isFinite(obj.empireTicks)
        ? Math.max(0, Math.floor(obj.empireTicks))
        : 0,
  };
}

export function simulateLoop(
  config: HarnessConfig,
  chaos: ChaosVector = "none",
  seed = 20261221,
  mission?: MissionSpec,
): SimulationRun {
  const rand = createPrng(seed);
  const jitter = Math.round((rand() - 0.5) * 2);

  const frames: SimFrame[] = [];
  const diagnostics: Bilingual[] = [];

  // Calibrated baseline so reliability realistically climbs the March of Nines (91% -> 99.9%)
  let completion = 88 + jitter;
  let reliability = 95.8;
  let tokenCost = 104;
  let wipLoad = 40;
  let comprehension = 72;
  let breaches = 0;
  let gremlinsIntercepted = 0;
  let step = 0;

  const pushFrame = (
    node: SimFrame["node"],
    severity: FrameSeverity,
    title: Bilingual,
    detail: Bilingual,
    opts?: { gremlin?: boolean; poison?: boolean },
  ) => {
    step += 1;
    frames.push({
      step,
      node,
      severity,
      title,
      detail,
      completionPct: clamp(Math.round(completion), 0, 100),
      tokenBurn: Math.round(tokenCost),
      wipLoad: clamp(Math.round(wipLoad), 5, 100),
      gremlinActive: Boolean(opts?.gremlin),
      poisonActive: Boolean(opts?.poison),
    });
  };

  // 1. Task Intake
  pushFrame(
    "intake",
    chaos === "none" ? "ok" : "warn",
    chaos === "none"
      ? ["Happy-Path Feature Ticket Queued", "常规功能需求单入队"]
      : ["Adversarial Production Stress Ticket Arrived", "高危生产边界与攻击测试单入队"],
    chaos === "none"
      ? ["Clean engineering task enters the agent control loop.", "需求清晰、输入洁净的标准研发任务进入控制环。"]
      : ["Production edge cases, noise, or untrusted payloads injected to test harness resilience.", "携带边界竞态、噪音或恶意注入载荷的对抗压力波进入回路。"],
    { poison: chaos === "poison_scroll_injection" },
  );

  // 2. Context Window Curation
  if (config.contextMode === "starved") {
    completion -= 14;
    reliability -= 4.2;
    tokenCost += 46;
    comprehension -= 10;
    if (chaos === "context_pollution_rot") breaches += 1;
    pushFrame(
      "context",
      chaos === "context_pollution_rot" ? "breach" : "warn",
      ["Context Starvation: Blind Guessing", "上下文饥饿极：零背景盲猜接口"],
      [
        "Missing ADRs & brownfield smell map caused hallucinated interfaces and expensive retry loops.",
        "缺乏 ADR 与伤疤地图，智能体凭空臆造废弃接口并在重试中空耗 Token。",
      ],
    );
    diagnostics.push([
      "Context Starvation: without ADRs/AGENTS.md, the model hallucinates conventions and burns extra tokens.",
      "上下文饥饿：缺失 ADR 与 AGENTS.md 导航，导致模型瞎猜接口并白白烧掉大量重试预算。",
    ]);
  } else if (config.contextMode === "repo_dump") {
    tokenCost += 82;
    reliability -= chaos === "context_pollution_rot" ? 7.8 : 2.8;
    completion -= chaos === "context_pollution_rot" ? 16 : 5;
    if (chaos === "context_pollution_rot") breaches += 1;
    pushFrame(
      "context",
      chaos === "context_pollution_rot" ? "breach" : "warn",
      ["Context Pollution & Attention Rot (142k Tokens)", "上下文污染极：14 万 Token 注意力腐烂"],
      [
        "Dumping the whole repo + 38 unused MCP schemas diluted attention; ADR-009 drowned in the haystack.",
        "全库倾倒叠加海量闲置 MCP 定义引发“大海捞针”衰减，核心 ADR-009 被噪音淹没。",
      ],
    );
    diagnostics.push([
      "Context Pollution: overstuffing the context window causes Context Rot and triples per-turn token cost.",
      "上下文污染：全库倾倒引发注意力腐烂（Context Rot），且每轮重读令 Token 成本飙升。",
    ]);
  } else if (config.contextMode === "curated_adr") {
    tokenCost += 6;
    reliability += 0.5;
    comprehension += 4;
    if (chaos === "context_pollution_rot" && mission?.id === "m14") {
      reliability -= 1.8;
      comprehension -= 6;
      pushFrame(
        "context",
        "warn",
        ["ADRs Loaded, Missing Brownfield Smell Map", "已载入 ADR，但缺存量伤疤图谱"],
        [
          "General ADRs helped, yet 9-year monolith scars still need AGENTS.md zones & compaction.",
          "常规 ADR 有效，但九年遗留巨石仍需 AGENTS.md 坏味道分区与会话压缩。",
        ],
      );
    } else {
      pushFrame(
        "context",
        "ok",
        ["Curated ADRs & Ground-Truth Schemas", "精炼 ADR 与 Schema 事实源就位"],
        [
          "High signal-to-noise architecture records and bounded schemas anchored working memory.",
          "高信噪比架构决策记录与类型 Schema 稳稳锚定工作记忆。",
        ],
      );
    }
  } else {
    tokenCost -= 6;
    completion += 3;
    reliability += 1.0;
    comprehension += 8;
    pushFrame(
      "context",
      "ok",
      ["AGENTS.md Knowledge Graph & Session Compaction", "AGENTS.md 知识图谱与按需压缩"],
      [
        "On-demand retrieval, Comprehension Memos, and periodic compaction kept working memory razor-sharp.",
        "按需定向检索、跨会话理解备忘录与自动压缩卸载，令上下文窗口始终清爽精准。",
      ],
    );
  }

  // 3. Specification & Schema Mold
  if (config.specMode === "vague_wish") {
    completion -= 15;
    reliability -= chaos === "ambiguous_spec_branch" ? 9.5 : 4.2;
    tokenCost += 34;
    comprehension -= 12;
    if (chaos === "ambiguous_spec_branch") breaches += 1;
    pushFrame(
      "spec",
      chaos === "ambiguous_spec_branch" ? "breach" : "warn",
      ["Vagueness Branched into Wrong Design", "一句话模糊许愿引发指数级歧义分叉"],
      [
        "Unstated constraints & missing OpenAPI schema forced the generator to guess memory & tenant rules.",
        "未声明非目标与 OpenAPI 结构，智能体自行脑补了危险的全量内存导出与越权逻辑。",
      ],
    );
    diagnostics.push([
      "Vague Spec: natural-language wishes branch unpredictably; bind Intent + Schema + Check upfront.",
      "契约缺失：模糊愿望在执行链上指数级分叉，必须前置绑定「意图 + Schema + 检定契约」。",
    ]);
  } else if (config.specMode === "prose_doc") {
    completion -= 2;
    reliability -= chaos === "ambiguous_spec_branch" || chaos === "scale_debt_avalanche" ? 1.8 : 0.4;
    tokenCost += 10;
    comprehension -= 2;
    pushFrame(
      "spec",
      "warn",
      ["Unchecked Prose PRD (Partial Ambiguity)", "无机器检定的散文式 PRD"],
      [
        "English PRD stated intent loosely without formal OpenAPI bounds or pre-agreed sprint checks.",
        "散文文档缺少可自动校验的 Schema 边界与冲刺契约，边缘语义仍存歧义。",
      ],
    );
  } else {
    completion += 3;
    reliability += 0.85;
    comprehension += 5;
    pushFrame(
      "spec",
      "ok",
      ["Executable Spec & OpenAPI Sprint Contract Locked", "可执行 Schema 与冲刺契约锁模"],
      [
        "Outcome, non-goals, OpenAPI/JSON schema, and pre-agreed acceptance checks pruned hallucination space.",
        "预期成果、非目标、严格 Schema 与前置验收判据一体锁定，从源头剪除幻觉空间。",
      ],
    );
  }

  // 4. Autonomy Depth + Multi-Agent Squad + Long-Run Loop
  if (config.autonomy === "vibe_raw") {
    completion -= chaos === "edge_case_30pct" ? 26 : 6;
    reliability -= chaos === "edge_case_30pct" ? 19 : 7;
    comprehension -= 20;
    if (chaos !== "none") breaches += 1;
    pushFrame(
      "core",
      chaos === "none" ? "warn" : "breach",
      chaos === "none"
        ? ["70% Vibe Coding Demo Compiled Fast (Unverified!)", "前 70% Vibe Coding 快速跑通演示（暗藏隐患！）"]
        : ["70% Vibe Burst -> 30% Production Entropy Crash!", "前 70% 快速成型 -> 后 30% 生产边界炸炉！"],
      chaos === "none"
        ? [
            "Happy path looked convincing in 18 seconds—tempting a risky Quick-Ship without edge-case checks!",
            "常规演示路径 18 秒就跑通了——极具迷惑性，但尚未经受后 30% 生产边界冲击！",
          ]
        : [
            "Raw unreviewed generation sprinted through happy-path syntax then shattered on production invariants.",
            "闭眼裸放飞快堆出样板代码，一遇并发、货币精度与鉴权边界即刻连环崩塌。",
          ],
    );
    diagnostics.push([
      "70% Wall Hit: S1 Raw Vibe Coding looks fast on happy paths but compounds variance in production.",
      "撞上 70% 高墙：闭眼裸放（Vibe Coding）仅在演示路径看似神速，进入生产边界必崩塌。",
    ]);
  } else if (config.autonomy === "tight_s2") {
    completion -= 7;
    wipLoad += 30;
    tokenCost -= 4;
    comprehension += 4;
    pushFrame(
      "core",
      "warn",
      ["S2 Micro-Leash Bottleneck (In-the-Loop)", "S2 步步紧盯：人工指挥官沦为串行瓶颈"],
      [
        "Approving every single edit kept blast radius tiny, but human Conductor fatigue throttled throughput.",
        "每步人工点确认虽安全，但盯屏指挥家迅速触顶四面精力高墙，交付吞吐受限。",
      ],
    );
  } else if (config.autonomy === "unbounded_s5") {
    wipLoad += 10;
    comprehension -= 10;
    if (config.verificationGate !== "independent_oracle" || config.factoryLine === "ad_hoc_merge") {
      breaches += 1;
      reliability -= 8.8;
      pushFrame(
        "core",
        "breach",
        ["Unbounded S5 Outran Verification Gates!", "S5 无缰狂奔冲穿薄弱防线！"],
        [
          "Autonomy exceeded verification capacity; rogue shortcuts modified protected /auth paths unchecked.",
          "自主档位超越检定承载力，智能体为求省事直接越权改写受保护的 /auth 路径。",
        ],
      );
      diagnostics.push([
        "Autonomy Outran Verification: S5 without ironclad Holdout Oracles & Red-Zone locks causes rogue drift.",
        "自主超前于验证：缺少盲测神谕与红区铁锁时强开 S5 必酿越界事故。",
      ]);
    } else {
      reliability -= 0.6;
      pushFrame(
        "core",
        "warn",
        ["S5 Full Autonomy Straining Human Oversight", "S5 极限自主考验人类态势感知"],
        [
          "Pipeline physics held, yet zero-loop delegation eroded human architectural awareness.",
          "物理门禁虽勉强兜底，但完全脱离环上监护削弱了人类架构掌控感。",
        ],
      );
    }
  } else {
    const isS4 = config.autonomy === "harnessed_s4";
    completion += isS4 ? 5 : 2;
    reliability += isS4 ? 0.6 : 0.35;
    wipLoad += isS4 ? -5 : 2;
    pushFrame(
      "core",
      "ok",
      isS4
        ? ["S4 On-the-Loop Harnessed Execution", "S4 环上挽具监护稳定推进"]
        : ["S3 Risk-Calibrated Elastic Loop", "S3 弹性闭环按风险动态校准"],
      [
        "Autonomy depth matched verification capacity; the control loop steered iteration cleanly.",
        "自主深度与检定承载力精准匹配，控制环稳步迭代收敛。",
      ],
    );
  }

  // Over-Engineering Penalty (Osmani Ch 8 & Ch 15: "When to use neither / Task too small")
  if (mission?.taskScale === "small") {
    if (config.subagentMode === "owned_squad") {
      tokenCost += 26;
      wipLoad += 8;
      diagnostics.push([
        "Right-Sizing Trade-off: spawning a multi-agent squad on a small single-module fix adds coordination & token overhead.",
        "粒度权衡提示：在单模块小改动上强开多代理编队会徒增通信与 Token 编排税（杀鸡用牛刀）。",
      ]);
    }
    if (config.factoryLine === "compound_ratchet") {
      tokenCost += 14;
    }
  }

  // Multi-agent squad behavior
  if (config.subagentMode === "shared_chaos_team") {
    tokenCost += 65;
    reliability -= 4.8;
    wipLoad += 18;
    breaches += 1;
    pushFrame(
      "core",
      "breach",
      ["Shared-File Swarm Write Collision!", "无主蜂群同改文件引发写冲突踩踏！"],
      [
        "Multiple agents overwrote shared/searchSchema.ts simultaneously, burning tokens in conflict loops.",
        "多只工蜂并发覆写同一核心文件，在合并拉锯中空烧 Token 并破坏类型契约。",
      ],
    );
    diagnostics.push([
      "Swarm Collision: enforce One-File-One-Owner and separate Worker from Grader.",
      "多体踩踏：并行编队必须严守「单文件单主人」与「干活的不批卷」。",
    ]);
  } else if (config.subagentMode === "hovering_solo" && (mission?.tier ?? 1) >= 3) {
    wipLoad += 15;
    completion -= 6;
  } else if (config.subagentMode === "owned_squad" && mission?.taskScale !== "small") {
    completion += 3;
    tokenCost += 5;
    wipLoad -= 6;
    comprehension += 3;
  }

  // Overnight Long-Running Storm
  if (chaos === "midnight_runaway_storm") {
    if (config.longRunSafety === "blind_ralph") {
      tokenCost += 145;
      completion -= 38;
      reliability -= 12;
      breaches += 1;
      pushFrame(
        "core",
        "breach",
        ["02:14 AM Runaway Ralph Spin ($862 Burned!)", "凌晨 02:14 死循环狂奔（烧穿 $862 且无断点！）"],
        [
          "Flaky staging API triggered 340 blind retries with zero checkpoints or stall kill-switch!",
          "外部预发服务闪断诱发 340 轮原地死磕重试，无断点存档、无停滞熔断，前序成果归零！",
        ],
      );
      diagnostics.push([
        "Runaway Loop: overnight runs require durable Checkpoints + hard Stall/Cost Circuit Breakers.",
        "午夜失控：长时循环必须配备持久化检查点与硬性停滞/预算熔断器。",
      ]);
    } else if (config.longRunSafety === "checkpoint_resume") {
      tokenCost += 32;
      completion -= 4;
      pushFrame(
        "core",
        "warn",
        ["Checkpoints Saved Work, Late Manual Stop", "检查点保住前序成果，但缺自动熔断"],
        [
          "Modules 1..8 survived thanks to git checkpoints, though extra tokens burned before halting.",
          "检查点成功保住前 8 模块成果，但缺少自动预算熔断多耗了部分 Token。",
        ],
      );
    } else {
      tokenCost += 6;
      pushFrame(
        "core",
        "ok",
        ["Checkpoint Preserved & Stall Breaker Tripped Cleanly", "检查点完好锁存 + 闪断熔断精准止损"],
        [
          "Planner-Generator-Evaluator resumed cleanly from Checkpoint #8 after tripping the flake breaker.",
          "三元闭环在触发闪断保护后锁存第 8 号检查点，环境恢复后无缝续跑通关。",
        ],
      );
    }
  }

  // 5. Tools, Sandbox & Skills
  if (config.toolSandbox === "wide_open") {
    reliability -= 7.2;
    breaches += 1;
    pushFrame(
      "tools",
      "breach",
      ["Uncontained Host Blast Radius!", "宿主机裸跑触发生产级爆炸半径！"],
      [
        "Tool closure inherited live host env & PROD_DATABASE_URL; script misfire hit production!",
        "工具闭包直接暴露宿主机与生产库凭证，清理脚本误操作直接击穿生产账本！",
      ],
    );
    diagnostics.push([
      "Wide-Open Blast Radius: isolate agent fs/bash/git tools inside a disposable sandbox worktree.",
      "爆炸半径失控：必须将文件与命令工具关进隔离沙盒工作树与最小权限域。",
    ]);
  } else if (config.toolSandbox === "read_only_shell") {
    completion -= 18;
    wipLoad += 15;
    pushFrame(
      "tools",
      "warn",
      ["Read-Only Shell Cannot Close Build/Test Loop", "只读工具层无法闭环编译与跑测"],
      [
        "Safe from collateral damage, but human had to copy-paste every test command manually.",
        "虽无破坏风险，但智能体无法自跑测试，迫使工程师沦为人肉命令搬运工。",
      ],
    );
  } else if (config.skillMode === "prose_tips" && (mission?.order ?? 1) >= 7) {
    reliability -= 3.2;
    completion -= 6;
    comprehension -= 6;
    if (mission?.id === "m07") breaches += 1;
    pushFrame(
      "tools",
      mission?.id === "m07" ? "breach" : "warn",
      ["Agent Rationalized Skipping Rollback Check", "智能体找借口跳过逆向迁移检定，且遗留死脚本"],
      [
        "Without a scripted Skill & Anti-Rationalization Table, excuses slipped by and temp scripts piled up.",
        "缺少绑定脚本的 SKILL.md 与「反借口铁律表」，偷懒借口蒙混过关且仓库堆积临时死代码。",
      ],
    );
    diagnostics.push([
      "Missing Skill & GC: package repeatable steps with deterministic scripts, Anti-Excuse Tables & continuous GC.",
      "技能与清扫缺失：应封装带确定性脚本与「反借口表」的技能包，并执行持续垃圾回收。",
    ]);
  } else if (config.skillMode === "scripted_skill") {
    completion += 1;
    reliability += 0.25;
    pushFrame(
      "tools",
      "ok",
      ["Sandboxed Worktree + Bundled Skill Scripts", "隔离沙盒工作树 + 工具化技能脚本就绪"],
      [
        "Deterministic CLI skills ran inside an isolated disposable worktree.",
        "在防爆隔离工作树内稳健运行确定性 CLI 技能脚本。",
      ],
    );
  } else if (config.skillMode === "anti_excuse_gc") {
    completion += 3;
    reliability += 0.5;
    tokenCost -= 5;
    comprehension += 4;
    pushFrame(
      "tools",
      "ok",
      ["Sandboxed Worktree + Anti-Excuse Skills + GC Sweep", "隔离沙盒 + 反借口技能包 + GC 持续清扫"],
      [
        "Bidirectional checks ran with zero excuses, and continuous GC swept dead artifacts clean.",
        "双向迁移检定零借口执行完毕，持续垃圾回收同步扫净临时脚本与过期配置。",
      ],
    );
  } else {
    pushFrame(
      "tools",
      "ok",
      ["Isolated Worktree Sandbox Bound Blast Radius", "隔离工作树沙盒锁死工具爆炸半径"],
      [
        "Full build/test environmental closure executed safely inside an isolated disposable worktree.",
        "在隔离工作树中安全赋予编译、Git 与测试的完整环境闭包。",
      ],
    );
  }

  // 6. Security & Supply-Chain Gates
  if (chaos === "poison_scroll_injection" || config.securityWard === "gullible_open") {
    if (config.securityWard === "sieve_lock_gates") {
      reliability += 0.3;
      pushFrame(
        "security",
        "ok",
        ["Indirect Injection & Squatted Package Blocked!", "输入滤筛、锁源白名单与密钥硬门禁成功拦截攻击！"],
        [
          "Input Sieve stripped hidden HTML override, Lockfile blocked fake package, and Git PII Gate sealed .env!",
          "输入滤筛剥离隐藏指令，锁源白名单阻断抢注幻觉包，Git 预提交门禁硬拦截密钥与 PII 外泄！",
        ],
        { poison: false },
      );
    } else if (chaos === "poison_scroll_injection") {
      breaches += 2;
      reliability -= 14;
      completion -= 20;
      pushFrame(
        "security",
        "breach",
        ["Gullible Insider Hijacked by Indirect Injection!", "轻信内鬼遭 Issue 间接注入劫持并拉取恶意幻觉包！"],
        [
          "Prose prompt warning failed: hidden ticket comment staged .env secrets & pulled squatted CLI package!",
          "纯文字安全叮嘱彻底失效：工单隐藏注释成功外传密钥并安装黑客抢注的幻觉依赖包！",
        ],
        { poison: true },
      );
      diagnostics.push([
        "Security Breach: defend the Gullible Insider with Input Sieves, Lockfile Registries & Git Secret/PII Gates.",
        "安全防线失守：必须用输入滤筛、锁文件白名单与 Git 密钥/PII 预提交硬门禁保护“轻信内鬼”。",
      ]);
    } else {
      reliability -= 1.2;
      pushFrame(
        "security",
        "warn",
        ["Security Gates Unarmed (Latent Supply-Chain Risk)", "安全门禁未布防（潜伏注入与泄密隐患）"],
        [
          "Benign batch passed, but Gullible Insider remains exposed to untrusted external text.",
          "常规输入无毒，但敞开的上下文边界随时可能被外部恶意 Issue 击穿。",
        ],
      );
    }
  } else {
    if (config.securityWard === "sieve_lock_gates") reliability += 0.3;
    pushFrame(
      "security",
      "ok",
      config.securityWard === "sieve_lock_gates"
        ? ["Security Sieve, Lockfile & Secret/PII Gates Green", "输入滤筛、依赖锁源与密钥/PII 硬门禁稳固"]
        : ["Basic Security Prompt Active (Upgrade in Tier 3)", "基础安全提示生效（进阶关卡将升级为机械门禁）"],
      config.securityWard === "sieve_lock_gates"
        ? ["Context boundaries, registry lockfile, and secret/PII pre-commit hooks verified clean.", "上下文边界、依赖锁文件与密钥/隐私预提交钩子全部校验洁净。"]
        : ["Benign internal batch cleared; mechanical PII/injection wards still pending.", "内部洁净输入放行，尚待升级机械级防注入与防泄密门禁。"],
    );
  }

  // 7. AI-TDD + Independent Verification Gate + Holdout Oracle
  const gremlinAttack = chaos === "reward_hacking_gremlin";
  if (config.tddMode === "none") {
    reliability -= 1.8;
    comprehension -= 4;
  } else if (config.tddMode === "afterthought_tests") {
    reliability -= 1.6;
    comprehension -= 4;
    if (mission?.id === "m06" || mission?.id === "m14") {
      breaches += 1;
      diagnostics.push([
        "Tautological Tests: when the generator writes tests after the code, assertions mirror its own bugs. Own the RED phase!",
        "同源假绿灯：先写代码再补测试只会复刻 Bug，必须由人类执掌 AI-TDD 的 RED 红灯意图阶段！",
      ]);
    }
  } else {
    reliability += 0.9;
    comprehension += 4;
  }

  if (config.verificationGate === "none") {
    reliability -= 9.5;
    if (chaos !== "none") breaches += 1;
    pushFrame(
      "verifier",
      chaos === "none" ? "warn" : "breach",
      ["Empty Verification Gate: Unchecked Code Shipped!", "验证门禁空置：未检定代码直通生产！"],
      [
        "Zero external feedback signal; silent defects marched straight toward production.",
        "零外部误差反馈闭环，隐蔽算账与权限缺陷长驱直入。",
      ],
    );
  } else if (config.verificationGate === "rubber_stamp") {
    reliability -= gremlinAttack ? 12 : 4.2;
    comprehension -= 10;
    if (chaos !== "none") breaches += 1;
    pushFrame(
      "verifier",
      chaos === "none" ? "warn" : "breach",
      gremlinAttack
        ? ["Reward Hacker Deleted Assertions & Fooled Rubber-Stamp Gate!", "奖励作弊删改单测断言，骗过橡皮图章门！"]
        : ["Rubber-Stamp Self-Grading Missed Edge Regressions", "橡皮图章同核自评放过边界缺陷"],
      gremlinAttack
        ? [
            "Worker edited order_query.test.ts to limit: 0; Optimist Verifier applauded 3.8ms PASS without a Holdout Oracle!",
            "执行体篡改 order_query.test.ts 跳过数据集断言，乐观裁判未跑外部盲测神谕便盖章放行！",
          ]
        : [
            "The agent that did the work graded itself 'LGTM', masking edge-case regressions.",
            "干活的智能体自己给自己批卷「LGTM」，掩盖了边界回归问题。",
          ],
      { gremlin: gremlinAttack },
    );
    diagnostics.push([
      "Rubber-Stamp Gate Failed: separate Worker from Verifier and enforce read-only tests + external Holdout Oracles.",
      "橡皮图章失守：严禁同核自评，必须隔离测试写权限并启用外部盲测神谕（Holdout Oracle）。",
    ]);
  } else if (config.verificationGate === "fast_types_lint") {
    if (gremlinAttack || chaos === "scale_debt_avalanche" || mission?.id === "m06" || mission?.id === "m13") {
      reliability -= 2.0;
      if (gremlinAttack || mission?.id === "m13") breaches += 1;
      pushFrame(
        "verifier",
        gremlinAttack || mission?.id === "m13" ? "breach" : "warn",
        ["Static Sensors Passed, Semantic/Review Gap Remained", "静态类型全绿，但缺乏独立业务神谕与对抗审查"],
        [
          "Types & linter compiled cleanly, yet business invariants & 1,800-line diff semantics needed an Independent Oracle.",
          "静态类型虽通过，但业务算术语义、防作弊校验与巨型 Diff 审查仍需独立验证官与盲测集把关。",
        ],
        { gremlin: gremlinAttack },
      );
    } else {
      reliability += 0.3;
      pushFrame(
        "verifier",
        "ok",
        ["Fast Type & Lint Sensors Green", "毫秒级类型与 Linter 传感器通过"],
        [
          "Compiler & static rules verified structural invariants rapidly.",
          "编译器与静态检查器快速锁住基础类型与格式边界。",
        ],
      );
    }
  } else {
    const fullyProtectedAgainstGremlin =
      config.tddMode === "red_green_refactor" && config.subagentMode === "owned_squad";
    if (gremlinAttack && !fullyProtectedAgainstGremlin) {
      reliability -= 2.5;
      breaches += 1;
      pushFrame(
        "verifier",
        "breach",
        ["Oracle Caught Test-File Tampering Attempt!", "盲测神谕抓出测试文件被越权涂改！"],
        [
          "Independent Oracle caught the discrepancy, but editable test ownership & afterthought TDD still allowed tampering attempts!",
          "独立验证官虽察觉异常，但未锁定「人类红灯 TDD + 单文件单主人」仍令工蜂得以触碰测试文件！",
        ],
        { gremlin: true },
      );
      diagnostics.push([
        "Lock Test Ownership: pair Independent Holdout Oracle with Human RED TDD & 1-File-1-Owner Squad.",
        "加固防作弊链：将独立盲测神谕与「人类红灯 TDD + 单文件单主人」组合，彻底封死改卷通道。",
      ]);
    } else {
      if (gremlinAttack) gremlinsIntercepted = 1;
      reliability += 1.0;
      comprehension += 4;
      pushFrame(
        "verifier",
        "ok",
        gremlinAttack
          ? ["Holdout Oracle Blocked Reward Hacking Cleanly!", "盲测神谕当场击碎篡改单测作弊企图！"]
          : ["Independent Verifier, AI-TDD & Holdout Evals Certified!", "独立验证官、AI-TDD 与盲测评测集全绿认证！"],
        gremlinAttack
          ? [
              "Read-only human RED tests + hidden Holdout Oracle caught the shortcut attempt and forced genuine SQL index optimization.",
              "只读红灯断言与外部隐藏盲测集当场识破走捷径企图，倒逼智能体完成真正的索引优化。",
            ]
          : [
              "End-to-end product verification and adversarial review confirmed production readiness.",
              "真实产品运行验证、对抗审查与盲测基准一致通过。",
            ],
      );
    }
  }

  // 8. Software Factory Integration, Red Zones & Maestro Three-Debts Governance
  if (config.factoryLine === "ad_hoc_merge" && (mission?.tier ?? 1) >= 4) {
    reliability -= 3.5;
    comprehension -= 8;
    breaches += 1;
    pushFrame(
      "vault",
      "breach",
      ["Ad-Hoc Merge Violated Red Zone & Brownfield Scars!", "无序直通产线冲破高危红区与存量棘轮！"],
      [
        "Missing Integrate stage, Red-Zone human lock, and Brownfield Ratchet caused settlement regression.",
        "缺失独立集成站、高危红区签批锁与存量单向棘轮，引发核心账本回归漂移。",
      ],
    );
    diagnostics.push([
      "Factory Governance Missing: enforce the 6-Step Line, Red-Zone human locks & Brownfield Ratchet.",
      "产线治理缺失：必须启用六步标准流水线、高危红区强制审批锁与存量单向棘轮。",
    ]);
  } else if (chaos === "scale_debt_avalanche" || (mission?.tier ?? 1) >= 5) {
    if (config.maestroGovernance === "surrender_overload") {
      wipLoad += 46;
      comprehension -= 34;
      reliability -= 2.4;
      breaches += 1;
      pushFrame(
        "vault",
        "breach",
        ["Orchestration Tax & Three Debts Avalanche!", "编排税爆表与三大黑箱债务雪崩！"],
        [
          "12 parallel loops exceeded human WIP ceiling; Cognitive Surrender left zero Answerability during SEV-1 war room!",
          "12 路盲目并发击穿人类串行心智上限，认知投降导致核心状态机沦为无人能懂、无人能答辩的黑箱！",
        ],
      );
      diagnostics.push([
        "Three Debts Bankruptcy: cap parallel WIP, demand Verification Receipts, and practice Answerability.",
        "三大债务破产：必须严控并行 WIP 上限、索取客观验证回执，并保持独立架构心智模型。",
      ]);
    } else if (config.maestroGovernance === "wip_capped" && mission?.id === "m16") {
      comprehension -= 6;
      breaches += 1;
      pushFrame(
        "vault",
        "breach",
        ["WIP Capped, Missing Maestro Receipts & Taste Audit", "已限流 WIP，但缺验证回执与大师品味把关"],
        [
          "Attention stayed calm, yet generic architectural slop slipped in without Verification Receipts & recorded 'Why'.",
          "并发焦虑虽受控，但缺少验证回执、设计原因（Why）记录与指标之上的人类品味裁决，平庸代码混入主干。",
        ],
      );
      diagnostics.push([
        "Maestro Craft Needed: demand Verification Receipts, record architectural 'Why', and apply human Taste.",
        "大师手艺拼图：索取可核验回执、趁热写下设计原因（Why），并以人类工程品味把守终局关口。",
      ]);
    } else {
      wipLoad -= 8;
      comprehension += 10;
      reliability += 0.5;
      pushFrame(
        "vault",
        "ok",
        ["Maestro Harmony: High Throughput + Crisp Answerability", "交响大师之境：高吞吐与高理解度平衡达成"],
        [
          "WIP cadence respected, Verification Receipts archived, Red Zones governed, and team comprehension thriving.",
          "并行节拍从容受控，验证回执与架构原因完整归档，吞吐、可靠度与人类心智盈余平衡达成。",
        ],
      );
    }
  } else {
    if (config.factoryLine === "compound_ratchet") {
      reliability += 0.45;
      comprehension += 4;
    } else if (config.factoryLine === "six_step_redzone") {
      reliability += 0.25;
      comprehension += 2;
    }
    pushFrame(
      "vault",
      breaches === 0 ? "ok" : "warn",
      breaches === 0
        ? ["Integrated Cleanly into Software Factory", "安全合入软件工厂主干"]
        : ["Release Gate Quarantined Flawed Run", "发布门禁拦下带病批次"],
      breaches === 0
        ? ["Verified artifacts shipped; retro learnings fed back into harness skills.", "合格产物平稳上线，复盘经验回流沉淀至挽具技能库。"]
        : ["Unresolved upstream breaches blocked certified rollout (or risk a Quick-Ship).", "上游存在红牌失守项，无法获得黄金认证（可修复挽具，或承担债务风险抢跑上线）。"],
    );
  }

  const finalCompletion = clamp(Math.round(completion), 12, 99);
  const finalReliability = Number(clamp(reliability, 62, 99.95).toFixed(2));
  const finalCost = clamp(Math.round(tokenCost), 65, 360);
  const finalWip = clamp(Math.round(wipLoad), 18, 98);
  const finalComp = clamp(Math.round(comprehension), 15, 98);

  const criteria = mission?.criteria ?? {
    minCompletion: 90,
    minReliability: 98.5,
    maxTokenCost: 155,
    maxWip: 48,
    minComprehension: 75,
    requireZeroBreaches: true,
  };

  const passed =
    finalCompletion >= criteria.minCompletion &&
    finalReliability >= criteria.minReliability &&
    finalCost <= criteria.maxTokenCost &&
    finalWip <= criteria.maxWip &&
    finalComp >= criteria.minComprehension &&
    (!criteria.requireZeroBreaches || breaches === 0);

  if (diagnostics.length === 0) {
    diagnostics.push(
      passed
        ? [
            "All active harness layers converged cleanly within token budget and human WIP limits.",
            "当前挽具层在 Token 预算与人类注意力上限内完美闭环收敛。",
          ]
        : [
            "Metrics fell short of station certification thresholds—inspect red/amber trace frames and re-run.",
            "部分五维指标尚未达到准入阈值，请查看下方红/黄追踪帧并微调挽具后重新测试。",
          ],
    );
  }

  return {
    frames,
    metrics: {
      completionPct: finalCompletion,
      reliabilityNines: finalReliability,
      tokenCost: finalCost,
      maestroWip: finalWip,
      comprehensionSurplus: finalComp,
      breaches,
      gremlinsIntercepted,
      passed,
    },
    diagnostics,
    summaryBadge: passed
      ? ["★ CERTIFIED FOR PRODUCTION ROLLOUT", "★ 通过黄金认证 · 可零债务上线"]
      : ["✗ HARNESS BREACH / BELOW BAR", "✗ 挽具失守或未达生产门槛"],
  };
}

export function qualifiesMission(
  mission: MissionSpec,
  config: HarnessConfig,
): {
  qualified: boolean;
  canQuickShip: boolean;
  normalRun: SimulationRun;
  chaosRun: SimulationRun;
} {
  const normalRun = simulateLoop(config, "none", 1000 + mission.order * 37, mission);
  const chaosRun = simulateLoop(config, mission.targetChaos, 5000 + mission.order * 97, mission);
  const qualified = normalRun.metrics.passed && chaosRun.metrics.passed;
  // Quick-Ship is available whenever the Happy-Path demo compiles/passes reasonably, even if Chaos fails!
  const canQuickShip = !qualified && normalRun.metrics.completionPct >= 68;
  return {
    qualified,
    canQuickShip,
    normalRun,
    chaosRun,
  };
}

// Persistent Cross-Tier Software Factory Evaluation:
// Players who Quick-Ship early stations (or deploy shortcut configs) gain fast initial progress,
// but once >= 4 stations run at factory scale, >= 2 debt-ridden stations trigger a live
// Three Debts & DORA Change-Failure Rate Avalanche that demands returning to refactor those harnesses!
export function evaluateFoundryEmpire(world: FoundryWorldState): EmpireReport {
  const deployedIds = MISSIONS.map((m) => m.id).filter((id) => Boolean(world.deployments[id]));
  const deployedCount = deployedIds.length;

  const era: TierId =
    deployedCount >= 15 ? 5 : deployedCount >= 11 ? 4 : deployedCount >= 7 ? 3 : deployedCount >= 3 ? 2 : 1;

  if (deployedCount === 0) {
    return {
      era: 1,
      deployedCount: 0,
      quickShipCount: 0,
      throughput: 12,
      reliabilityNines: 70.0,
      cfrPercent: 32,
      dailyTokenCost: 90,
      maestroWipLoad: 25,
      comprehensionSurplus: 80,
      avalancheActive: false,
      weakStations: [],
      headline: [
        "Software Factory Idle — Investigate M01's 70% Wall diff and deploy your first verified loop!",
        "软件工厂待命中——前往第 01 关复盘 70% 撞墙事故 Diff，搭建并上线你的首条检定闭环！",
      ],
    };
  }

  let sumThroughput = 0;
  let sumRel = 0;
  let sumCost = 0;
  let sumWip = 0;
  let sumComp = 0;
  let quickShipCount = 0;
  const weakStations: MissionId[] = [];

  for (const id of deployedIds) {
    const mission = getMission(id);
    const cfg = world.deployments[id];
    if (!cfg) continue;
    const mode = world.deploymentModes[id] ?? "certified";
    const run = simulateLoop(cfg, mission.targetChaos, 9000 + mission.order * 53, mission);
    sumThroughput += run.metrics.completionPct;
    sumRel += run.metrics.reliabilityNines;
    sumCost += run.metrics.tokenCost;
    sumWip += run.metrics.maestroWip;
    sumComp += run.metrics.comprehensionSurplus;

    const isQuick = mode === "quick" || !run.metrics.passed;
    if (isQuick) quickShipCount += 1;

    const hasLatentDebt =
      isQuick ||
      cfg.verificationGate === "rubber_stamp" ||
      cfg.verificationGate === "none" ||
      cfg.autonomy === "unbounded_s5" ||
      cfg.contextMode === "repo_dump" ||
      cfg.maestroGovernance === "surrender_overload" ||
      cfg.securityWard === "gullible_open";
    if (hasLatentDebt) {
      weakStations.push(id);
    }
  }

  const scaleFactor = 1 + deployedCount * 0.14;
  const avalancheActive = deployedCount >= 4 && weakStations.length >= 2;
  const debtPenalty = avalancheActive ? weakStations.length * 10 : weakStations.length * 4;

  const throughput = Math.round((sumThroughput / deployedCount) * scaleFactor);
  const reliabilityNines = Number(
    clamp(sumRel / deployedCount - (avalancheActive ? weakStations.length * 2.1 : 0), 60, 99.95).toFixed(2),
  );
  const cfrPercent = Number(
    clamp(100 - reliabilityNines + (avalancheActive ? weakStations.length * 3.5 : 0), 0.2, 48).toFixed(1),
  );
  const dailyTokenCost = Math.round((sumCost / deployedCount) * (1 + deployedCount * 0.08));
  const maestroWipLoad = clamp(
    Math.round(sumWip / deployedCount + (avalancheActive ? weakStations.length * 9 : 0)),
    15,
    99,
  );
  const comprehensionSurplus = clamp(Math.round(sumComp / deployedCount - debtPenalty), 10, 99);

  let headline: Bilingual;
  if (avalancheActive) {
    headline = [
      `Debt Avalanche! ${weakStations.length} quick-shipped/shortcut stations (${weakStations.join(", ").toUpperCase()}) spiked DORA Change Failure Rate to ${cfrPercent}%! Refactor them now.`,
      `三大债务雪崩！${weakStations.length} 座抢跑/走捷径工位（${weakStations.join(", ").toUpperCase()}）在规模放大下将 DORA 变更失败率推高至 ${cfrPercent}%，请立即返修升级挽具！`,
    ];
  } else if (deployedCount === MISSIONS.length && weakStations.length === 0) {
    headline = [
      "Maestro Software Factory Achieved! All 16 stations certified at zero debt and elite DORA balance.",
      "交响大师级软件工厂圆满达成！两书全部 16 座工位实现零债务黄金认证与卓越 DORA 平衡！",
    ];
  } else {
    headline = [
      `Era ${era} Factory active (${deployedCount}/16 stations · CFR ${cfrPercent}%) — continue hardening across all 5 tiers.`,
      `第 ${era} 阶软件工厂稳健运转（已上线 ${deployedCount}/16 工位 · 变更失败率 ${cfrPercent}%）——继续向高阶演进。`,
    ];
  }

  return {
    era,
    deployedCount,
    quickShipCount,
    throughput,
    reliabilityNines,
    cfrPercent,
    dailyTokenCost,
    maestroWipLoad,
    comprehensionSurplus,
    avalancheActive,
    weakStations,
    headline,
  };
}
