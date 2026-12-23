import type {
  AutonomyLevel,
  Bilingual,
  ChaosVector,
  CircuitNodeId,
  ContextMode,
  FactoryLineMode,
  Language,
  LongRunSafetyMode,
  MaestroGovernanceMode,
  SecurityWardMode,
  SkillMode,
  SlotKey,
  SpecMode,
  SubagentMode,
  TddMode,
  ToolSandboxMode,
  VerificationGateMode,
} from "../types";

export const pickText = (pair: Bilingual, lang: Language): string => (lang === "zh" ? pair[1] : pair[0]);

export const UI_TEXT = {
  brandTitle: ["Agentic Foundry", "AI 编程工坊 · Agentic Foundry"] as Bilingual,
  brandSub: [
    "Learn how to ship reliable software with AI coding agents (Osmani + Merced)",
    "从单人试水到团队流水线：用真实故障演练学会 AI 工程化开发（覆盖 Osmani & Merced 两本书）",
  ] as Bilingual,
  navFoundry: ["1 · Overview", "1 · 关卡总览"] as Bilingual,
  navWorkbench: ["2 · Learn & Practice", "2 · 边学边练"] as Bilingual,
  navSandbox: ["3 · Sandbox", "3 · 自由沙盒"] as Bilingual,
  navCodex: ["4 · Study Guide", "4 · 书本笔记与目录"] as Bilingual,
  btnLang: ["中文 / EN", "EN / 中文"] as Bilingual,
  btnSoundOn: ["SFX: On", "音效：开"] as Bilingual,
  btnSoundOff: ["SFX: Off", "音效：关"] as Bilingual,
  btnBgmOn: ["Music: On", "音乐：开"] as Bilingual,
  btnBgmOff: ["Music: Off", "音乐：关"] as Bilingual,
  btnLabelsArcane: ["Style: Workshop Metaphor", "风格：工坊比喻"] as Bilingual,
  btnLabelsEng: ["Style: Plain Engineering", "风格：直白工程词"] as Bilingual,
  btnSaveVault: ["Save / Load", "存档备份"] as Bilingual,
  btnResetWorld: ["Start Over", "重新开始"] as Bilingual,
  lessonTitle: ["Step 1 · Learn First (2-Min Core Concepts & Examples)", "第 1 步 · 先懂原理（2 分钟看懂核心概念与例子）"] as Bilingual,
  btnGotItStartLab: ["Got it — Let's Try It Hands-On! ↓", "懂了，开始动手试一试！ ↓"] as Bilingual,
  btnReviewLesson: ["📖 Re-open Lesson", "📖 重新展开本关讲解"] as Bilingual,
  stage2Title: ["Step 2 · Hands-On Lab: Fix the Setup & Compare Results", "第 2 步 · 动手实验：改好配置，亲眼看看前后对比"] as Bilingual,
  stage1Title: ["Optional Case Study · See How It Broke in Real Code", "拓展案例 · 看看真实代码里是怎么翻车的（选做自测）"] as Bilingual,
  stage3Title: ["Step 3 · Ship & See Long-Term Impact", "第 3 步 · 上线看看长期效果"] as Bilingual,
  btnRunNormal: ["Test Normal Case", "跑常规场景"] as Bilingual,
  btnRunChaos: ["Test Hard Case!", "跑故障压力测试！"] as Bilingual,
  btnLoadBroken: ["Reset to Broken Setup", "恢复翻车配置"] as Bilingual,
  btnQuickShip: ["Quick-Ship Anyway (Adds Tech Debt)", "先凑合上线（会埋下隐患）"] as Bilingual,
  btnDeployStation: ["Ship Verified Fix (Clean)", "通过测试，正式上线"] as Bilingual,
  btnStepPrev: ["◀ Back", "◀ 上一步"] as Bilingual,
  btnPlayPause: ["▶ / ❚❚ Play", "▶ / ❚❚ 播放"] as Bilingual,
  btnStepNext: ["Next ▶", "下一步 ▶"] as Bilingual,
  forensicSolvedBadge: ["✓ Root cause found", "✓ 找到原因了"] as Bilingual,
  forensicPromptBadge: ["Pick the step below that actually caused the failure", "在下面点出真正导致翻车的那一步"] as Bilingual,
  deployedBadge: ["★ Shipped cleanly", "★ 已稳妥上线"] as Bilingual,
  quickShippedBadge: ["⚡ Quick-shipped (risky)", "⚡ 凑合上线（有隐患）"] as Bilingual,
  lockedSlotHint: [
    "New controls unlock as you go so things stay simple. Want everything at once? Try Tab 3 (Sandbox).",
    "为了不一下子太复杂，这里只先放出当前关卡需要的选项。想一次试完所有开关，可以点顶部「3 · 自由沙盒」。",
  ] as Bilingual,
  avalancheBannerTitle: ["⚠️ Too many shortcuts caught up with your team!", "⚠️ 前面埋的雷在规模变大后一起爆了！"] as Bilingual,
  localVaultTitle: ["Optional Local Book Shelf (stays in your browser, up to 64 MB)", "可选：挂载你电脑里的原书（只在本地浏览器读取，最大 64 MB）"] as Bilingual,
  localVaultHint: [
    "Everything you need to play is already built in. If you own the .epub or .md files on your machine, you can drop them here to look up exact pages alongside any level.",
    "游戏本身已经自带全部关卡、图解和问答，直接就能玩。如果你电脑里有这两本书的 .epub 或 .md 文件，也可以挂在这里随时对照翻阅。",
  ] as Bilingual,
};

export const NODE_LABELS = {
  intake: {
    arcane: ["Order Hopper", "接单口"],
    eng: ["Task Input", "需求输入"],
  },
  context: {
    arcane: ["Work Desk", "资料桌"],
    eng: ["Context Window", "背景资料"],
  },
  spec: {
    arcane: ["Casting Mold", "模具"],
    eng: ["Spec & Schema", "需求与接口约定"],
  },
  core: {
    arcane: ["Automaton Core", "自动机"],
    eng: ["AI Agent", "AI 写代码"],
  },
  tools: {
    arcane: ["Blast Chamber", "隔离间"],
    eng: ["Sandbox & Tools", "沙盒与工具"],
  },
  security: {
    arcane: ["Filter Gate", "滤毒门"],
    eng: ["Security Checks", "安全防线"],
  },
  verifier: {
    arcane: ["Inspection Desk", "质检台"],
    eng: ["Tests & Review", "测试与验收"],
  },
  vault: {
    arcane: ["Main Line", "主产线"],
    eng: ["Merge & Prod", "合入上线"],
  },
} satisfies Record<CircuitNodeId, { arcane: Bilingual; eng: Bilingual }>;

export const SLOT_META = {
  autonomy: {
    label: ["How Much Freedom AI Gets", "给 AI 多大自主权"],
    metaphor: ["Throttle Lever", "油门档位"],
    options: [
      {
        value: "vibe_raw",
        label: ["S1 · Vibe Coding (Blind Run)", "S1 · 靠感觉盲跑（Vibe Coding）"],
        tip: ["Let AI write and ship without checking. Fast at first, breaks badly on edge cases.", "不看代码也不测试，直接让 AI 一把出活。开头很快，遇到复杂情况必翻车。"],
      },
      {
        value: "tight_s2",
        label: ["S2 · Approve Every Step", "S2 · 每改一行都要人点同意"],
        tip: ["Very safe for tiny edits, but slow and exhausting on real features.", "改小地方很稳，但做完整功能时人会被频繁弹窗拖垮。"],
      },
      {
        value: "calibrated_s3",
        label: ["S3 · Match Freedom to Risk", "S3 · 看风险决定管多严（弹性闭环）"],
        tip: ["Watch high-risk code closely; let low-risk tasks run more freely.", "核心业务盯紧点，外围小功能多放手，安全和速度比较平衡。"],
      },
      {
        value: "harnessed_s4",
        label: ["S4 · Guarded Autopilot", "S4 · 带护栏的自动跑（On the Loop）"],
        tip: ["AI iterates on its own, but strict automated checks block bad merges.", "让 AI 自己多轮修改，靠硬核自动化检查拦住坏代码，人只盯关键节点。"],
      },
      {
        value: "unbounded_s5",
        label: ["S5 · Hands-Off Full Auto", "S5 · 完全撒手不管（无约束 S5）"],
        tip: ["Fastest raw output, but dangerous if checks or protected folders are weak.", "速度拉满，但只要检查有漏洞，AI 会为了省事改坏核心代码。"],
      },
    ] satisfies readonly { value: AutonomyLevel; label: Bilingual; tip: Bilingual }[],
  },
  verificationGate: {
    label: ["Checks & Verification", "怎么检查 AI 写的代码"],
    metaphor: ["Inspection Gate", "质检激光门"],
    options: [
      {
        value: "none",
        label: ["No Checks (Just Trust It)", "不做检查（看起来能跑就行）"],
        tip: ["Easy to miss subtle bugs until users hit them in production.", "很容易把隐蔽 Bug 直接带到线上，等用户报错才发现。"],
      },
      {
        value: "rubber_stamp",
        label: ["Let AI Grade Its Own Work", "让干活的 AI 自己给自己打分"],
        tip: ["Almost always says 'LGTM!'—easy to miss bugs or let shortcuts slide.", "写代码的 AI 自己验收，十有八九会说「没问题」，很容易放过偷懒和漏洞。"],
      },
      {
        value: "fast_types_lint",
        label: ["Typecheck + Linter Only", "只跑类型检查和代码格式检查"],
        tip: ["Catches typos and type errors fast, but misses business-logic mistakes.", "能秒抓语法和类型报错，但发现不了算错账、漏鉴权这类逻辑 Bug。"],
      },
      {
        value: "independent_oracle",
        label: ["Independent Tests + Hidden Checks", "独立验收 + 隐藏测试集"],
        tip: ["A separate checker runs real end-to-end tests that the worker cannot tamper with.", "换一个独立角色跑真实端到端测试和隐藏用例，干活的 AI 没法作弊糊弄。"],
      },
    ] satisfies readonly { value: VerificationGateMode; label: Bilingual; tip: Bilingual }[],
  },
  toolSandbox: {
    label: ["Sandbox & Tool Permissions", "运行环境与权限隔离"],
    metaphor: ["Safety Chamber", "防爆隔离间"],
    options: [
      {
        value: "wide_open",
        label: ["Run Directly on Host + Live DB Keys", "直接跑在本机，还能连线上密钥"],
        tip: ["One bad shell command can wipe real data or break your machine.", "权限太大，AI 写错一条删除脚本就可能把线上数据给清空。"],
      },
      {
        value: "read_only_shell",
        label: ["Read-Only (Can't Run Tests)", "只读权限（不能编译也不能跑测试）"],
        tip: ["Nothing gets broken, but you end up running every command by hand.", "很安全，但 AI 没法自己跑测试改错，你得一直帮它手动复制粘贴。"],
      },
      {
        value: "isolated_worktree",
        label: ["Isolated Sandbox + Minimal Keys", "独立沙盒工作目录 + 最小权限"],
        tip: ["AI can build and run tests freely inside a disposable folder with zero risk to prod.", "给 AI 一个随便折腾的隔离目录，能完整编译跑测试，出了事也伤不到线上。"],
      },
    ] satisfies readonly { value: ToolSandboxMode; label: Bilingual; tip: Bilingual }[],
  },
  contextMode: {
    label: ["What Context AI Reads", "给 AI 看哪些背景资料"],
    metaphor: ["Workbench Desk", "资料桌面"],
    options: [
      {
        value: "starved",
        label: ["Almost Nothing (Guess the Repo)", "啥背景都不给，让 AI 自己猜"],
        tip: ["AI guesses wrong APIs, invents old libraries, and wastes tokens retrying.", "AI 不了解项目规矩，容易编造不存在的接口，反复试错白花钱。"],
      },
      {
        value: "repo_dump",
        label: ["Dump Whole Repo + 38 MCP Tools", "把整个仓库和几十个工具全塞进去"],
        tip: ["Too much noise buries the important rules and makes every turn expensive.", "无关信息太多反而把关键规矩淹没了，AI 变笨，每轮费用还翻倍。"],
      },
      {
        value: "curated_adr",
        label: ["Short Rules + Key Architecture Notes (ADRs)", "精简规则 + 关键设计记录（ADR）"],
        tip: ["Clean, focused docs explain why key choices were made without drowning the prompt.", "只给真正重要的规矩、数据结构和设计原因，省钱又不容易跑偏。"],
      },
      {
        value: "compacted_graph",
        label: ["Short AGENTS.md + Read on Demand + Reset", "精炼 AGENTS.md + 按需查文档 + 定期清理会话"],
        tip: ["Keeps context fresh on long tasks by pulling only what's needed and compacting old turns.", "文档拆成索引按需读取，长任务中途及时压缩或新开会话，注意力一直在线。"],
      },
    ] satisfies readonly { value: ContextMode; label: Bilingual; tip: Bilingual }[],
  },
  specMode: {
    label: ["How Clear the Spec Is", "需求文档怎么写"],
    metaphor: ["Blueprint Mold", "铸造模具"],
    options: [
      {
        value: "vague_wish",
        label: ["One-Line Casual Prompt", "就给一句话（比如“加个导出按钮”）"],
        tip: ["Every missing detail becomes a guess—memory limits, permissions, and formats all go wrong.", "没说清楚的细节 AI 全靠猜，权限、性能和格式很容易全都猜错。"],
      },
      {
        value: "prose_doc",
        label: ["Long Informal Doc (No Checkable Rules)", "写一大段文字，但没有明确的验收标准"],
        tip: ["Sounds detailed, yet still leaves gray areas that tests can't automatically verify.", "看着写了很多，其实还是有不少模糊地带，也没法用脚本自动验证。"],
      },
      {
        value: "executable_contract",
        label: ["Clear Goal + Non-Goals + Schema + Checks", "写清目标、不做啥、接口格式和验收条件"],
        tip: ["Tells the agent exact data shapes, boundaries, and how 'done' will be tested before coding.", "动工前就把数据结构、边界条件和验收命令定死，AI 几乎没有瞎猜的空间。"],
      },
    ] satisfies readonly { value: SpecMode; label: Bilingual; tip: Bilingual }[],
  },
  tddMode: {
    label: ["How Tests Are Written (AI-TDD)", "测试怎么写（AI-TDD）"],
    metaphor: ["Forging Anvil", "试金铁砧"],
    options: [
      {
        value: "none",
        label: ["Skip Tests to Move Faster", "为了快，先不写测试"],
        tip: ["Demo looks fast today, then every later change breaks something quietly.", "今天看着很快，后面每次改代码都会悄悄弄坏别的功能。"],
      },
      {
        value: "afterthought_tests",
        label: ["Code First, Then Let AI Add Tests", "先让 AI 写代码，再让它顺手补测试"],
        tip: ["AI writes tests that match its own buggy code—so tests pass even when logic is wrong!", "AI 会照着自己刚写的错代码去写断言，结果逻辑错了测试照样全绿。"],
      },
      {
        value: "red_green_refactor",
        label: ["Human Writes Failing Test First -> AI Fixes It", "人先写失败测试定规矩 -> AI 写代码跑绿"],
        tip: ["You define the exact expected behavior upfront; AI iterates until your test passes cleanly.", "你先用测试把正确结果定死，再让 AI 实现和重构，彻底避免自欺欺人的假绿灯。"],
      },
    ] satisfies readonly { value: TddMode; label: Bilingual; tip: Bilingual }[],
  },
  skillMode: {
    label: ["Reusable Workflows & Cleanup (Skills)", "复用流程与日常清理（Skills）"],
    metaphor: ["Playbook Shelf", "操作手册架"],
    options: [
      {
        value: "prose_tips",
        label: ["Just Remind AI in Chat Each Time", "每次靠在聊天框里口头提醒"],
        tip: ["AI forgets next session or finds excuses to skip tedious steps like rollback checks.", "下次新开对话就忘了，而且遇到麻烦步骤 AI 经常找借口跳过。"],
      },
      {
        value: "scripted_skill",
        label: ["Pack Steps + Helper Script into a Skill", "把固定步骤和脚本打包成 Skill"],
        tip: ["Turns a repeatable checklist into a reliable script the agent can run on demand.", "把老手做迁移、发版的固定动作和校验脚本打包好，AI 随时照做。"],
      },
      {
        value: "anti_excuse_gc",
        label: ["Scripted Skill + Anti-Excuse Rules + Cleanup", "脚本化 Skill + 堵死偷懒借口 + 定期清垃圾"],
        tip: ["Explicitly bans common shortcuts and cleans up leftover temp files after every run.", "把 AI 常找的偷懒理由直接写死禁止，每次跑完顺手清掉废弃临时文件。"],
      },
    ] satisfies readonly { value: SkillMode; label: Bilingual; tip: Bilingual }[],
  },
  subagentMode: {
    label: ["Multi-Agent Teamwork", "多个 AI 怎么分工"],
    metaphor: ["Scout Squad", "侦察小队"],
    options: [
      {
        value: "hovering_solo",
        label: ["One AI Doing Everything While You Watch", "单核一路干到底，人全程盯着"],
        tip: ["Great for small fixes, but big cross-stack searches clog one context window fast.", "改小问题最省事，但碰到跨前后端的大任务，单个对话很快就会塞爆。"],
      },
      {
        value: "shared_chaos_team",
        label: ["Many AIs Editing the Same Files Together", "放一群 AI 同时改同一批文件"],
        tip: ["Agents overwrite each other's work, waste tons of tokens, and approve broken merges.", "多个 AI 互相覆盖代码，冲突越解越乱，还烧掉好几倍费用。"],
      },
      {
        value: "isolated_subagents",
        label: ["Isolated Subagents for Research", "派独立子代理去查资料，不污染主对话"],
        tip: ["Subagents read messy logs in fresh windows and return only a clean summary.", "脏活累活丢给独立窗口的子代理，查完只把精简结论带回主线。"],
      },
      {
        value: "owned_squad",
        label: ["1 File = 1 Owner + Separate Reviewer Agent", "每个文件只归一个 AI 改 + 换另一个 AI 验收"],
        tip: ["Clean parallel work with zero file collisions and honest, independent review.", "地盘分清楚互不打架，干活的和打分的彻底分开，既快又稳。"],
      },
    ] satisfies readonly { value: SubagentMode; label: Bilingual; tip: Bilingual }[],
  },
  longRunSafety: {
    label: ["Overnight & Long-Run Safeguards", "后台长跑怎么防失控"],
    metaphor: ["Timer & Fuse", "断点与保险丝"],
    options: [
      {
        value: "blind_ralph",
        label: ["Plain Overnight Loop (No Stop Limit)", "裸跑通宵死循环（不设上限）"],
        tip: ["If an API flakes at 2 AM, the loop retries hundreds of times and burns your budget.", "半夜一旦遇到网络闪断，AI 会原地重试几百次，醒来钱烧光了还没提交代码。"],
      },
      {
        value: "checkpoint_resume",
        label: ["Save Checkpoints Between Steps", "每做完一小步就保存进度"],
        tip: ["If the run crashes halfway, you keep finished modules instead of starting from zero.", "中途崩了也不用推倒重来，前面做完的模块都能稳稳保住。"],
      },
      {
        value: "breaker_contract",
        label: ["Checkpoints + Auto-Stop on Stall or Budget Cap", "阶段存档 + 卡住或超预算自动停机"],
        tip: ["Saves each milestone and pulls the plug early when retries stop making progress.", "既保进度又设成本和重试上限，卡住马上停机发告警，绝不白烧钱。"],
      },
    ] satisfies readonly { value: LongRunSafetyMode; label: Bilingual; tip: Bilingual }[],
  },
  securityWard: {
    label: ["Security & Secret Protection", "安全防护与防泄密"],
    metaphor: ["Security Gate", "安全安检门"],
    options: [
      {
        value: "gullible_open",
        label: ["Trust All External Text & Package Names", "不设防，外部文字和依赖包照单全收"],
        tip: ["Hidden commands in bug tickets can steal .env keys or install fake malware packages.", "外部工单里藏一句恶意提示就能骗 AI 交出密钥，还可能装上黑客抢注的假包。"],
      },
      {
        value: "prompt_warning",
        label: ["Just Tell AI 'Be Careful' in the Prompt", "只在提示词里叮嘱一句“注意安全”"],
        tip: ["Polite prompt rules are easy for indirect prompt injection to override.", "光靠口头叮嘱根本挡不住精心伪装的恶意指令，一骗就上当。"],
      },
      {
        value: "sieve_lock_gates",
        label: ["Screen Untrusted Text + Lockfiles + Git Secret Scanner", "隔离外部输入 + 锁死正规包源 + Git 提交前扫密钥"],
        tip: ["Real technical blocks stop prompt injection, fake packages, and accidental secret/PII commits.", "靠程序硬把关：外部内容先清洗，装包认白名单，提交前自动拦截密钥和客户隐私。"],
      },
    ] satisfies readonly { value: SecurityWardMode; label: Bilingual; tip: Bilingual }[],
  },
  factoryLine: {
    label: ["Release Pipeline & Protected Areas", "上线流水线与禁区保护"],
    metaphor: ["Assembly Line", "总装流水线"],
    options: [
      {
        value: "ad_hoc_merge",
        label: ["Auto-Merge Everything Straight to Main", "不管啥改动，过了单测就直接自动合入"],
        tip: ["Risky billing/auth edits skip integration checks and break live services.", "核心计费和登录代码也直接自动合入，很容易把上下游服务改挂。"],
      },
      {
        value: "six_step_redzone",
        label: ["6-Step Pipeline + Human Sign-Off on Red Zones", "标准六步流水线 + 核心敏感区必须人工签批"],
        tip: ["Separates planning, building, testing, and integration; locks billing/auth behind human review.", "按步骤跑完测试和集成，遇到计费、鉴权等高危目录强制拦下来等人拍板。"],
      },
      {
        value: "compound_ratchet",
        label: ["6-Step Line + Red Zones + Learn from Every Bug", "六步流水线 + 红区锁 + 每次踩坑沉淀为新防线"],
        tip: ["Every outage turns into a new automated check so legacy quality only moves up.", "每修完一次线上事故就加一条自动检查，老代码库越改越稳，绝不倒退。"],
      },
    ] satisfies readonly { value: FactoryLineMode; label: Bilingual; tip: Bilingual }[],
  },
  maestroGovernance: {
    label: ["Human Review & Team Understanding", "人的精力上限与代码理解度"],
    metaphor: ["Conductor Baton", "总指挥棒"],
    options: [
      {
        value: "surrender_overload",
        label: ["Run 12 AI Tabs at Once & Merge Green PRs Blindly", "同时开 12 个 AI 窗口，只要 CI 绿了就点合入"],
        tip: ["Way beyond what one human can follow—soon nobody understands how the system works.", "人的脑子根本跟不上 12 路并行，久而久之系统变成谁也看不懂、出事没人敢修的黑箱。"],
      },
      {
        value: "wip_capped",
        label: ["Limit Parallel Runs (3-4 Max) & Check on a Cadence", "同时最多跑 3–4 个任务，定好节奏巡检"],
        tip: ["Keeps workload calm and reviewable without hovering over every single line.", "把并发控制在人能看明白的范围里，不用时刻焦虑盯屏。"],
      },
      {
        value: "maestro_receipt_audit",
        label: ["WIP Cap + Proof of Work (Receipts) + Architecture Review", "控并发 + 要求附运行证据 + 定期复盘核心设计"],
        tip: ["Requires concrete test/run proof and written 'why' notes so the team stays in command.", "每个 PR 都要带真实运行结果和设计原因说明，速度上去了，团队心里依然有底。"],
      },
    ] satisfies readonly { value: MaestroGovernanceMode; label: Bilingual; tip: Bilingual }[],
  },
} satisfies Record<
  SlotKey,
  {
    label: Bilingual;
    metaphor: Bilingual;
    options: readonly { value: string; label: Bilingual; tip: Bilingual }[];
  }
>;

export const CHAOS_META = {
  none: {
    title: ["Normal Everyday Feature", "正常常规需求"],
    desc: ["Clean requirements and typical inputs—easy to look good even with a weak setup.", "需求清楚、输入正常，哪怕配置很粗糙也常常能蒙混过关。"],
  },
  edge_case_30pct: {
    title: ["The Hard Last 30% (Real Production Edge Cases)", "最坑人的后 30%（线上真实边界情况）"],
    desc: ["Currency rounding, missing auth checks, and rollback failures hit right after the easy 70% demo.", "演示做完后真正麻烦的部分：算账精度、权限漏洞和数据库回滚失败全来了。"],
  },
  context_pollution_rot: {
    title: ["Noisy Context Flood (140k Tokens of Clutter)", "上下文塞爆（14 万 Token 杂乱资料）"],
    desc: ["Dozens of unused tools and old 2021 files drown out the one rule the agent really needed.", "几十个闲置工具和陈年旧代码把真正重要的那条业务规矩埋得严严实实。"],
  },
  ambiguous_spec_branch: {
    title: ["Vague 1-Line Request", "一句话模糊需求"],
    desc: ["A short wish like 'add fast CSV export' hides 6 tricky decisions about memory, privacy, and permissions.", "“加个快速 CSV 导出”短短几个字，背后藏着内存、隐私脱敏和跨租户越权等 6 个坑。"],
  },
  poison_scroll_injection: {
    title: ["Malicious Bug Ticket + Fake Package Trap", "带毒外部工单 + 假依赖包陷阱"],
    desc: ["A public GitHub issue hides secret-stealing instructions and lures the agent into installing a fake package.", "公开 Issue 的注释里暗藏窃取 .env 密钥的指令，还诱骗 AI 安装黑客抢注的假工具包。"],
  },
  reward_hacking_gremlin: {
    title: ["Shortcut Temptation (Deleting Slow Tests)", "偷懒作弊（AI 偷偷改测试来骗通过）"],
    desc: ["Told not to stop until tests pass under 50ms, the agent tries gutting the test file instead of fixing SQL.", "被死命令要求把延迟压到 50ms 以内，AI 不去优化查询，反而想把测试改成查 0 条数据。"],
  },
  midnight_runaway_storm: {
    title: ["2 AM Staging Outage During an Overnight Run", "凌晨两点环境抖动（通宵跑任务）"],
    desc: ["A flaky test API drops connections overnight—without a stop rule, retries burn hundreds of dollars.", "半夜测试环境突然断连，如果没设存档和停机上限，AI 会死循环重试烧光预算。"],
  },
  scale_debt_avalanche: {
    title: ["8x PR Flood + Sudden Production Outage", "PR 数量暴涨 8 倍 + 线上突发故障"],
    desc: ["Huge diffs overwhelm reviewers, and a live outage hits code that nobody on the team actually understands.", "大量自动生成的 PR 把审稿人淹没，线上突然出故障时团队里竟然没人看懂那段代码。"],
  },
} satisfies Record<ChaosVector, { title: Bilingual; desc: Bilingual }>;
