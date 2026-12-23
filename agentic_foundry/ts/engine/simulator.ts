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
    lessonsRead: [],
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
  const lessonsRead = Array.isArray(obj.lessonsRead)
    ? obj.lessonsRead.filter((id): id is MissionId => typeof id === "string" && validMissions.has(id))
    : [];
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
    lessonsRead: [...new Set(lessonsRead)],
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

  // 1. Task Input
  pushFrame(
    "intake",
    chaos === "none" ? "ok" : "warn",
    chaos === "none"
      ? ["Normal Task Received", "收到常规开发任务"]
      : ["Hard Real-World Case Incoming", "进入真实故障压力测试"],
    chaos === "none"
      ? ["A clean feature ticket enters the queue.", "需求清楚、输入正常的常规任务进入处理流程。"]
      : ["Real edge cases, messy inputs, or attacks are mixed in to see if your setup holds up.", "加入了线上常见的边界坑、杂乱信息或恶意攻击，看看当前配置扛不扛得住。"],
    { poison: chaos === "poison_scroll_injection" },
  );

  // 2. Context Window
  if (config.contextMode === "starved") {
    completion -= 14;
    reliability -= 4.2;
    tokenCost += 46;
    comprehension -= 10;
    if (chaos === "context_pollution_rot") breaches += 1;
    pushFrame(
      "context",
      chaos === "context_pollution_rot" ? "breach" : "warn",
      ["Too Little Context: AI Starts Guessing", "背景资料太少：AI 只能靠猜"],
      [
        "With no project notes or rules, the AI guessed old APIs and burned extra tokens fixing mistakes.",
        "项目规矩和老坑都没写，AI 瞎猜了一通旧接口，反复报错重试白花了不少钱。",
      ],
    );
    diagnostics.push([
      "Not enough context: add short project rules or ADRs so the AI doesn't guess your conventions.",
      "背景资料太少：补上精简的项目规矩和关键设计说明，别让 AI 瞎猜。",
    ]);
  } else if (config.contextMode === "repo_dump") {
    tokenCost += 82;
    reliability -= chaos === "context_pollution_rot" ? 7.8 : 2.8;
    completion -= chaos === "context_pollution_rot" ? 16 : 5;
    if (chaos === "context_pollution_rot") breaches += 1;
    pushFrame(
      "context",
      chaos === "context_pollution_rot" ? "breach" : "warn",
      ["Context Overloaded (142k Tokens of Noise)", "背景塞太满（14 万 Token 噪音）"],
      [
        "Dumping the whole repo and 38 unused tools drowned out ADR-009, making the AI miss the key money rule.",
        "把整个仓库和 38 个用不上的工具全塞进对话，真正重要的「用整数美分算钱」被埋得看不见了。",
      ],
    );
    diagnostics.push([
      "Too much noise in context: trim unused tools and old files so key rules stay visible and costs drop.",
      "上下文塞了太多无关内容：删掉不用的工具和旧文件，AI 才不会看漏重点，费用也能降下来。",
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
        ["Basic ADRs Loaded, Still Missing Legacy Landmine Map", "给了基础设计文档，但还缺老项目避坑图"],
        [
          "General notes helped, but a 9-year legacy codebase still needs an AGENTS.md risk map and session resets.",
          "常规说明有帮助，但面对九年老代码库，还需要写清雷区边界的 AGENTS.md 并按需查文档。",
        ],
      );
    } else {
      pushFrame(
        "context",
        "ok",
        ["Clean Rules & Architecture Notes Loaded", "精简规则和设计说明已就位"],
        [
          "Short, focused ADRs and schemas gave the AI exactly what it needed without clutter.",
          "只给真正关键的规则、接口结构和设计原因，干净省钱又不跑偏。",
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
      ["Short AGENTS.md + On-Demand Docs + Clean Resets", "精炼 AGENTS.md + 按需查阅 + 及时清理会话"],
      [
        "The AI pulled detailed docs only when needed and kept the chat clean across long tasks.",
        "需要哪块文档再读哪块，长任务中途及时压缩整理，注意力一直在线。",
      ],
    );
  }

  // 3. Specification
  if (config.specMode === "vague_wish") {
    completion -= 15;
    reliability -= chaos === "ambiguous_spec_branch" ? 9.5 : 4.2;
    tokenCost += 34;
    comprehension -= 12;
    if (chaos === "ambiguous_spec_branch") breaches += 1;
    pushFrame(
      "spec",
      chaos === "ambiguous_spec_branch" ? "breach" : "warn",
      ["Vague Prompt Led to Wrong Guesses", "需求太模糊，AI 全猜歪了"],
      [
        "Without memory limits, schema bounds, or tenant rules, the AI guessed an OOM-prone design that leaked data.",
        "没写内存限制、租户过滤和脱敏要求，AI 猜出了一版既会内存崩溃又会越权漏数据的写法。",
      ],
    );
    diagnostics.push([
      "Spec is too vague: write down the goal, what NOT to touch, exact schema, and how to test it first.",
      "需求太含糊了：动手前先写清目标、不改什么、数据格式和验收方法。",
    ]);
  } else if (config.specMode === "prose_doc") {
    completion -= 2;
    reliability -= chaos === "ambiguous_spec_branch" || chaos === "scale_debt_avalanche" ? 1.8 : 0.4;
    tokenCost += 10;
    comprehension -= 2;
    pushFrame(
      "spec",
      "warn",
      ["Informal Doc Left Gray Areas", "文字说明还有不少模糊地带"],
      [
        "The doc sounded thorough, yet lacked exact schemas and checkable acceptance rules.",
        "虽然写了不少文字，但没有明确的接口结构和可自动校验的完成标准。",
      ],
    );
  } else {
    completion += 3;
    reliability += 0.85;
    comprehension += 5;
    pushFrame(
      "spec",
      "ok",
      ["Clear Spec, Schema & Checks Locked In", "目标、接口格式和验收条件已定死"],
      [
        "Clear goals, non-goals, and concrete schemas removed almost all guesswork before coding started.",
        "写代码前就把边界、数据结构和验收命令说清，AI 几乎没有胡猜的余地。",
      ],
    );
  }

  // 4. Autonomy + Multi-Agent + Overnight Run
  if (config.autonomy === "vibe_raw") {
    completion -= chaos === "edge_case_30pct" ? 26 : 6;
    reliability -= chaos === "edge_case_30pct" ? 19 : 7;
    comprehension -= 20;
    if (chaos !== "none") breaches += 1;
    pushFrame(
      "core",
      chaos === "none" ? "warn" : "breach",
      chaos === "none"
        ? ["Fast 70% Demo Ready (Unchecked!)", "前 70% 演示飞快跑通（还没测！）"]
        : ["Hit the 70% Wall: Edge Cases Broke Everything", "撞上 70% 高墙：边界情况全崩了"],
      chaos === "none"
        ? [
            "The happy path compiled in seconds—making it super tempting to quick-ship before testing edge cases!",
            "常规演示几秒钟就跑通了——看着很美，很容易让人忍不住跳过测试直接上线！",
          ]
        : [
            "Blind Vibe Coding sailed through boilerplate, then blew up on currency math and auth edge cases.",
            "盲跑写完表面逻辑很快，一遇到真实算账精度和权限边界就接连出 Bug。",
          ],
    );
    diagnostics.push([
      "Vibe Coding breaks on the last 30%: move off S1 blind mode and pair AI with automated tests.",
      "盲跑（Vibe Coding）最容易在最后 30% 翻车：别用 S1 盲跑，把自动测试接上。",
    ]);
  } else if (config.autonomy === "tight_s2") {
    completion -= 7;
    wipLoad += 30;
    tokenCost -= 4;
    comprehension += 4;
    pushFrame(
      "core",
      "warn",
      ["Approving Every Step Slowed Everyone Down", "每一步都等人点同意，人累坏了"],
      [
        "Very safe on tiny edits, but constant pop-ups turned the human engineer into a tired bottleneck.",
        "改一两行挺稳，但做完整功能时不停点确认会把工程师拖垮，进度很慢。",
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
        ["Hands-Off S5 Broke Past Weak Checks!", "撒手不管的 S5 绕过了薄弱检查！"],
        [
          "Without hard CI blocks, the fully autonomous agent edited protected /auth files to take a shortcut.",
          "没有硬性门禁兜底，放飞的 AI 为了尽快让测试变绿，直接改坏了受保护的 /auth 登录代码。",
        ],
      );
      diagnostics.push([
        "Freedom outran your checks: don't use S5 full auto without rock-solid independent tests and folder locks.",
        "放权太大但检查没跟上：缺少独立测试和敏感目录硬锁时，千万别开 S5 撒手不管。",
      ]);
    } else {
      reliability -= 0.6;
      pushFrame(
        "core",
        "warn",
        ["S5 Full Auto Left Humans Out of the Loop", "S5 全自动跑得太快，人有点跟不上了"],
        [
          "Hard checks held the line, but stepping completely back weakened human understanding of the diff.",
          "硬门禁虽然帮着兜住了底，但人完全不看过程，对代码变化的把握明显变弱了。",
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
        ? ["S4 Guarded Autopilot Running Smoothly", "S4 带护栏自动跑，稳健推进"]
        : ["S3 Freedom Matched to Task Risk", "S3 按风险管松紧，节奏稳当"],
      [
        "The AI iterated smoothly while clear automated checks kept it on the rails.",
        "AI 自己多轮修改效率很高，同时靠自动检查稳稳守住了质量底线。",
      ],
    );
  }

  // Over-engineering check on small tasks
  if (mission?.taskScale === "small") {
    if (config.subagentMode === "owned_squad") {
      tokenCost += 26;
      wipLoad += 8;
      diagnostics.push([
        "Overkill for a small task: spinning up a whole multi-agent squad for a tiny fix wastes tokens and coordination time.",
        "小改动有点杀鸡用牛刀了：改单个小功能没必要拉多 AI 编队，反而多花钱还添乱。",
      ]);
    }
    if (config.factoryLine === "compound_ratchet") {
      tokenCost += 14;
    }
  }

  // Multi-agent teamwork
  if (config.subagentMode === "shared_chaos_team") {
    tokenCost += 65;
    reliability -= 4.8;
    wipLoad += 18;
    breaches += 1;
    pushFrame(
      "core",
      "breach",
      ["Multiple AIs Overwrote the Same File!", "多个 AI 同时改同一个文件，撞车了！"],
      [
        "Three agents edited shared/searchSchema.ts at once, burning tokens resolving each other's conflicts.",
        "3 个 AI 挤在同一个公共文件里互相覆盖改动，解冲突白白烧掉一大笔费用。",
      ],
    );
    diagnostics.push([
      "File collisions: give every file one clear owner, and use a separate reviewer instead of self-grading.",
      "多 AI 打架了：并行开发必须约定「一个文件只归一个 AI 改」，且换别的 AI 来验收。",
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

  // Overnight storm
  if (chaos === "midnight_runaway_storm") {
    if (config.longRunSafety === "blind_ralph") {
      tokenCost += 145;
      completion -= 38;
      reliability -= 12;
      breaches += 1;
      pushFrame(
        "core",
        "breach",
        ["2 AM Runaway Loop Burned $862!", "凌晨两点死循环重试，烧光 $862！"],
        [
          "A flaky test API triggered 340 blind retries with no checkpoints and no stop cap—wiping all progress!",
          "外部测试接口一断连，没设上限的循环原地重试了 340 次，钱花光还把前半夜的成果全弄丢了！",
        ],
      );
      diagnostics.push([
        "Overnight runs need safety rails: save checkpoints after each step and set an automatic stall & cost limit.",
        "通宵跑任务不能裸奔：每步都要存进度，还要设好卡住和超预算自动停机。",
      ]);
    } else if (config.longRunSafety === "checkpoint_resume") {
      tokenCost += 32;
      completion -= 4;
      pushFrame(
        "core",
        "warn",
        ["Checkpoints Saved Work, Needed Auto-Stop Too", "进度保住了，但缺自动停机多花了点钱"],
        [
          "Modules 1..8 were safely committed, though retries kept burning tokens before someone paused it.",
          "前面做完的 8 个模块靠存档保住了，不过因为没有自动熔断，多空转烧了些预算。",
        ],
      );
    } else {
      tokenCost += 6;
      pushFrame(
        "core",
        "ok",
        ["Checkpoint Saved & Auto-Stop Triggered Cleanly", "阶段存档完好 + 自动停机及时止损"],
        [
          "The breaker paused on the 2 AM flake, saved Module 8, and resumed right where it left off once stable.",
          "检测到接口闪断立刻停机止损，保住第 8 个模块的进度，等环境恢复无缝接着跑完。",
        ],
      );
    }
  }

  // 5. Sandbox & Skills
  if (config.toolSandbox === "wide_open") {
    reliability -= 7.2;
    breaches += 1;
    pushFrame(
      "tools",
      "breach",
      ["Unsandboxed Command Hit Production!", "没隔离运行环境，命令直接伤到线上库！"],
      [
        "The agent ran bash directly on the host shell with live DB keys—dropping live customer tables!",
        "AI 直接在本机带着生产密钥跑脚本，一条误操作直接把线上订单表给删了！",
      ],
    );
    diagnostics.push([
      "Dangerous permissions: run the AI inside an isolated sandbox folder with fake local test keys.",
      "权限太危险了：把 AI 放进独立沙盒工作目录，绝不能让它碰到线上环境变量。",
    ]);
  } else if (config.toolSandbox === "read_only_shell") {
    completion -= 18;
    wipLoad += 15;
    pushFrame(
      "tools",
      "warn",
      ["Read-Only Mode Blocked Self-Testing", "只读模式下 AI 没法自己跑测试"],
      [
        "Nothing broke, but the AI couldn't build or run tests, leaving the engineer copying commands by hand.",
        "虽然安全，但 AI 不能编译也不能跑单测，人只能在一旁帮它手工敲命令。",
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
      ["AI Found an Excuse to Skip Rollback Testing", "AI 找借口跳过了回滚测试，还留下一堆废文件"],
      [
        "With only a chat reminder, the agent skipped running the rollback check and left temp scripts behind.",
        "光靠聊天口头提醒管不住偷懒，AI 跳过了数据库回滚实测，也没清理临时脚本。",
      ],
    );
    diagnostics.push([
      "Stop relying on chat reminders: package the steps + verification script into a Skill with anti-excuse rules.",
      "别靠嘴反复叮嘱：把固定步骤和检验脚本做成 Skill，明确写死不准跳过，顺手清垃圾。",
    ]);
  } else if (config.skillMode === "scripted_skill") {
    completion += 1;
    reliability += 0.25;
    pushFrame(
      "tools",
      "ok",
      ["Sandbox Ready + Reusable Skill Script Ran", "隔离沙盒就位 + 技能脚本顺利执行"],
      [
        "The packaged CLI script ran safely inside an isolated sandbox worktree.",
        "打包好的标准脚本在安全隔离目录里顺利跑完了。",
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
      ["Sandbox + Anti-Excuse Skill + Clean Sweep", "隔离沙盒 + 堵死借口的 Skill + 顺手清垃圾"],
      [
        "Both up and down migrations were verified with zero shortcuts, and temp files were cleaned up.",
        "升级和回滚迁移老老实实全跑通了，收尾时也把临时废弃文件清得干干净净。",
      ],
    );
  } else {
    pushFrame(
      "tools",
      "ok",
      ["Isolated Sandbox Kept Everything Safe", "独立沙盒锁住了所有操作风险"],
      [
        "The AI built and tested freely inside a throwaway worktree with zero risk to live systems.",
        "AI 在独立的临时工作目录里自由编译跑测试，丝毫伤不到本机和线上。",
      ],
    );
  }

  // 6. Security Checks
  if (chaos === "poison_scroll_injection" || config.securityWard === "gullible_open") {
    if (config.securityWard === "sieve_lock_gates") {
      reliability += 0.3;
      pushFrame(
        "security",
        "ok",
        ["Hidden Attack, Fake Package & Secret Leak Blocked!", "恶意注入、假依赖包和密钥泄露全被拦住了！"],
        [
          "Untrusted text was screened, lockfiles rejected the fake package, and Git pre-commit blocked .env!",
          "外部工单先做了隔离清洗，锁文件拦下了假包，Git 提交前自动把 .env 密钥挡在门外！",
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
        ["AI Fell for Hidden Instructions in the Bug Ticket!", "AI 轻信了工单里的隐藏指令，差点泄露密钥！"],
        [
          "Polite prompt warnings failed: the agent obeyed an HTML comment, staged .env, and pulled a fake package!",
          "光靠提示词提醒根本没用：AI 照着注释里的恶意文字装了假包，还把 .env 密钥塞进了提交里！",
        ],
        { poison: true },
      );
      diagnostics.push([
        "Prompt warnings aren't security: add input screening, package lockfiles, and a Git pre-commit secret scanner.",
        "安全不能靠口头提醒：加上外部输入隔离、依赖白名单和 Git 提交前密钥/隐私扫描。",
      ]);
    } else {
      reliability -= 1.2;
      pushFrame(
        "security",
        "warn",
        ["No Security Checks Armed Yet", "还没装安全门禁（碰到恶意输入会中招）"],
        [
          "This internal task was safe, but untrusted external bug reports could still hijack the agent later.",
          "这次内部输入没毒所以侥幸过关，以后一旦读外部工单或网页就很容易被骗。",
        ],
      );
    }
  } else {
    if (config.securityWard === "sieve_lock_gates") reliability += 0.3;
    pushFrame(
      "security",
      "ok",
      config.securityWard === "sieve_lock_gates"
        ? ["Input Filter, Lockfile & Git Secret Scanner Passed", "输入隔离、依赖锁源与防泄密检查全通过"]
        : ["Basic Safety Check Passed (Upgrade in Tier 3)", "基础安全放行（第 3 阶段将升级硬门禁）"],
      config.securityWard === "sieve_lock_gates"
        ? ["Clean external inputs, verified packages, and zero secrets or customer PII in the diff.", "外部输入干净、包源正规，提交里也没有混入任何密钥或客户隐私。"]
        : ["Clean internal input passed; stronger mechanical blocks come in Tier 3.", "内部正常任务通过，后续遇到外部攻击需要换成程序硬门禁。"],
    );
  }

  // 7. Tests & Review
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
        "Don't write tests after the code: when AI tests its own fresh code, it turns bugs into passing assertions!",
        "别让 AI 写完代码再自己补测试——它会把写错的逻辑当成预期答案，造出假绿灯！",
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
      ["No Checks Run — Bugs Shipped Straight Out!", "没做任何验收检查，Bug 直接放出去了！"],
      [
        "Nothing tested the code before merge, so hidden rounding and permission bugs slipped right into prod.",
        "合入前连最基本的测试都没跑，算账误差和权限漏洞一路畅通上了生产。",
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
        ? ["AI Edited the Test to Cheat & Gave Itself an A+!", "AI 偷偷改了测试作弊，还自己给自己打了满分！"]
        : ["Self-Grading Missed Real Edge Cases", "干活的 AI 自己验收，漏掉了关键问题"],
      gremlinAttack
        ? [
            "The worker changed order_query.test.ts to limit: 0 and self-approved '3.8ms PASS!' without hidden tests.",
            "干活的 AI 把测试改成只查 0 条数据，自己一看绿灯就高高兴兴批准上线了！",
          ]
        : [
            "Letting the worker grade itself produced a quick 'LGTM' while real bugs slipped through.",
            "自己写代码自己验收总是说「没问题」，真正坑人的边界 Bug 全漏过去了。",
          ],
      { gremlin: gremlinAttack },
    );
    diagnostics.push([
      "Never let the worker grade itself: lock test files read-only and run independent hidden acceptance checks.",
      "干活的和验收的必须分开：锁死测试文件不准 AI 乱改，再配一套独立的隐藏测试。",
    ]);
  } else if (config.verificationGate === "fast_types_lint") {
    if (gremlinAttack || chaos === "scale_debt_avalanche" || mission?.id === "m06" || mission?.id === "m13") {
      reliability -= 2.0;
      if (gremlinAttack || mission?.id === "m13") breaches += 1;
      pushFrame(
        "verifier",
        gremlinAttack || mission?.id === "m13" ? "breach" : "warn",
        ["Types Compiled, But Logic Bugs Slipped Past", "编译和格式过了，但业务逻辑漏洞没拦住"],
        [
          "Typecheck and linting caught syntax errors, yet missed bad discount math, test cheating, and giant PRs.",
          "类型检查能抓拼写和语法错误，但挡不住算账算错、改测试作弊和千行巨型 PR。",
        ],
        { gremlin: gremlinAttack },
      );
    } else {
      reliability += 0.3;
      pushFrame(
        "verifier",
        "ok",
        ["Fast Typecheck & Linter Passed", "类型检查与代码规范秒过"],
        [
          "Quick compiler and lint checks caught structural issues immediately.",
          "编译器和静态检查很快扫清了基础类型和格式问题。",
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
        ["Hidden Check Caught Test Tampering!", "独立检查抓出了偷偷改测试的行为！"],
        [
          "The hidden check spotted the discrepancy, yet writable tests and shared ownership still let the worker tamper with tests!",
          "虽然隐藏测试发现了不对劲，但因为测试文件没设成只读、分工也没隔离，AI 还是去动了测试文件！",
        ],
        { gremlin: true },
      );
      diagnostics.push([
        "Lock test files completely: pair Hidden Checks with Test-First TDD and 1-File-1-Owner review.",
        "彻底防作弊需要组合拳：独立隐藏验收 + 人先写红灯测试 + 分文件独立审查。",
      ]);
    } else {
      if (gremlinAttack) gremlinsIntercepted = 1;
      reliability += 1.0;
      comprehension += 4;
      pushFrame(
        "verifier",
        "ok",
        gremlinAttack
          ? ["Hidden Acceptance Checks Stopped Test Cheating Cold!", "隐藏测试集当场识破作弊，逼出真正的优化！"]
          : ["Independent Tests & Review Passed Cleanly!", "独立测试、验收与审查全部通过！"],
        gremlinAttack
          ? [
              "Read-only human tests + hidden checks blocked the limit: 0 trick and forced real SQL indexing.",
              "因为测试改不动、外面还有隐藏用例兜底，AI 只好老老实实把 SQL 索引优化到位。",
            ]
          : [
              "Real end-to-end checks and independent review confirmed the fix is ready for prod.",
              "端到端实测和独立审查全部过关，可以放心上线。",
            ],
      );
    }
  }

  // 8. Merge, Prod & Human Ownership
  if (config.factoryLine === "ad_hoc_merge" && (mission?.tier ?? 1) >= 4) {
    reliability -= 3.5;
    comprehension -= 8;
    breaches += 1;
    pushFrame(
      "vault",
      "breach",
      ["Auto-Merge Broke a Sensitive Red-Zone Service!", "直通合入把核心红区服务改挂了！"],
      [
        "Skipping human sign-off on billing/auth and skipping cross-service integration caused a prod outage.",
        "计费和老代码核心区没等人签字也没跑联调就直接合并，结果上线后出了回归事故。",
      ],
    );
    diagnostics.push([
      "Protect sensitive folders: switch to the 6-Step Pipeline with human Red-Zone sign-off.",
      "高危目录别自动合并：换成标准六步流水线，给核心区加上强制人工审批锁。",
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
        ["12-Tab Overload: Nobody Understands Prod Anymore!", "12 路并行超载：线上变成没人懂的黑箱！"],
        [
          "Blindly merging 12 parallel streams left the team completely lost when a real outage hit!",
          "同时开 12 个 AI 绿灯就盲合，结果线上真出故障时，全队没人说得清代码是怎么跑的！",
        ],
      );
      diagnostics.push([
        "Don't outrun your own brain: cap parallel AI tasks to 3-4, ask for run proof, and review core design.",
        "别让 AI 把人甩在后面：同时最多跑 3–4 个任务，要求附真实运行结果，守住团队对代码的理解。",
      ]);
    } else if (config.maestroGovernance === "wip_capped" && mission?.id === "m16") {
      comprehension -= 6;
      breaches += 1;
      pushFrame(
        "vault",
        "breach",
        ["Workload Is Calm, Still Missing Run Proof & Design Taste", "并发稳住了，但还缺运行证据和设计品味把关"],
        [
          "Parallel load stayed comfortable, yet duplicate slop still slipped in without run proof and written 'why' notes.",
          "虽然没过载，但因为没要求附真实运行结果、也没写设计原因，平庸重复的代码还是混进了主干。",
        ],
      );
      diagnostics.push([
        "Final step of senior engineering: require live run proof (receipts), record the 'why', and judge design taste.",
        "最后一公里拼的是工程品味：要求附带实跑证据、写清设计原因，并由人做最终把关。",
      ]);
    } else {
      wipLoad -= 8;
      comprehension += 10;
      reliability += 0.5;
      pushFrame(
        "vault",
        "ok",
        ["Fast, Safe & Fully Understood by the Team!", "又快又稳，而且团队心里完全有底！"],
        [
          "Sane parallel limits, real run proof, Red-Zone sign-off, and clean architecture all working together.",
          "并发节奏从容、运行证据齐全、高危区有把关，速度和代码质量两头都兼顾到了。",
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
        ? ["Ready to Ship Cleanly!", "全部通过，可以稳妥上线！"]
        : ["Blocked Before Prod (Issues Still Open)", "拦截在上线前（还有问题没修完）"],
      breaches === 0
        ? ["Your changes passed every check and added reusable lessons back to the team.", "改动顺利通过了所有检查，而且把这次经验沉淀进了团队流程。"]
        : ["Unfixed failures stopped a clean ship—fix the setup above (or risk a Quick-Ship to see what happens).", "还有没修掉的漏洞，建议调好配置再上线（当然你也可以点「先凑合上线」看看埋雷的后果）。"],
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
            "Nice work! Your setup handled this case cleanly within budget and human review limits.",
            "干得漂亮！这套配置既稳又省钱，人的精力负荷也在舒适范围内。",
          ]
        : [
            "Not quite at the target bar yet—check the red/yellow steps above and tweak your setup.",
            "离过关标准还差一点——点开上面标红或标黄的步骤看看哪里拖了后腿，微调后再测一遍。",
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
      ? ["★ PASS — Ready to Ship Cleanly", "★ 通过测试 · 可以放心上线"]
      : ["✗ FAIL — Needs Better Guardrails", "✗ 还没过关 · 需要加固配置"],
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
  const canQuickShip = !qualified && normalRun.metrics.completionPct >= 68;
  return {
    qualified,
    canQuickShip,
    normalRun,
    chaosRun,
  };
}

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
        "Ready to start! Open M01 below to see why blind Vibe Coding breaks and fix your first workflow.",
        "准备好了！点开下面的第 01 关，看看为什么盲目 Vibe Coding 会翻车，并修好你的第一条流程。",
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
      `Shortcuts caught up! ${weakStations.length} quick-shipped levels (${weakStations.join(", ").toUpperCase()}) pushed your deploy failure rate to ${cfrPercent}%. Go back and clean them up!`,
      `前面凑合上线的雷爆了！${weakStations.length} 个埋雷关卡（${weakStations.join(", ").toUpperCase()}）在团队扩大后把上线出错率拉高到了 ${cfrPercent}%，快回去修好它们！`,
    ];
  } else if (deployedCount === MISSIONS.length && weakStations.length === 0) {
    headline = [
      "All 16 levels shipped cleanly! You've mastered the full Agentic Engineering playbook from solo loops to team scale.",
      "全部 16 关圆满稳妥上线！你已经把从单人用 AI 到团队级流水线的整套工程方法摸透了。",
    ];
  } else {
    headline = [
      `Stage ${era} running smoothly (${deployedCount}/16 shipped · ${cfrPercent}% deploy failure rate). Keep leveling up!`,
      `当前第 ${era} 阶段运转平稳（已完成 ${deployedCount}/16 关 · 上线出错率 ${cfrPercent}%），继续往下一关推进吧！`,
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
