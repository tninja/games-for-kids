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
  brandTitle: ["AGENTIC SOFTWARE FOUNDRY", "智能体软件工程铸造坊 · Agentic Foundry"] as Bilingual,
  brandSub: [
    "OSMANI (18 CH) × MERCED (12 CH) · AI SOFTWARE ENGINEERING METHODOLOGY SIMULATOR",
    "Osmani 18 章 × Merced 12 章 · AI 软件工程方法论（闭环·挽具·契约·暗灯工厂）实战模拟",
  ] as Bilingual,
  navFoundry: ["1 · Software Factory", "1 · 软件工厂总览"] as Bilingual,
  navWorkbench: ["2 · Incident & Harness Lab", "2 · 事故取证与挽具实验台"] as Bilingual,
  navSandbox: ["3 · Full Harness Sandbox", "3 · 全解锁架构沙盒"] as Bilingual,
  navCodex: ["4 · Dual-Book Codex & Clinic", "4 · 双书秘典与架构门诊"] as Bilingual,
  btnLang: ["EN / 中文", "中文 / EN"] as Bilingual,
  btnSoundOn: ["SFX: ON", "拟音：开"] as Bilingual,
  btnSoundOff: ["SFX: OFF", "拟音：静"] as Bilingual,
  btnBgmOn: ["BGM: ON", "配乐：开"] as Bilingual,
  btnBgmOff: ["BGM: OFF", "配乐：关"] as Bilingual,
  btnLabelsArcane: ["View: Eng + Foundry Metaphor", "视图：工程 + 工坊隐喻"] as Bilingual,
  btnLabelsEng: ["View: Pure AI Engineering", "视图：纯正 AI 软件工程"] as Bilingual,
  btnSaveVault: ["Save / JSON", "存档与导出"] as Bilingual,
  btnResetWorld: ["Reset Factory", "重置工厂"] as Bilingual,
  stage1Title: ["Stage 1 · Post-Mortem Forensics (Inspect Artifact & Click the Root-Cause Frame)", "第一幕 · 真实故障复盘（审阅事故代码/日志，点击下方根因帧解封挽具）"] as Bilingual,
  stage2Title: ["Stage 2 · Engineer the Harness & Stress-Test Against Production Chaos", "第二幕 · 配置工程挽具、实时生成配置文件并抵御生产压力波"] as Bilingual,
  stage3Title: ["Stage 3 · Ship Fast vs. Certified Rollout (Cross-Chapter Debt Evolution)", "第三幕 · 抢跑上线 vs 黄金认证合入（影响工厂跨章技术债与变更失败率）"] as Bilingual,
  btnRunNormal: ["Run Happy-Path Suite", "运行常规需求套件"] as Bilingual,
  btnRunChaos: ["Run Adversarial Stress Suite!", "运行生产边界/攻击压力集！"] as Bilingual,
  btnLoadBroken: ["Reset to Incident Baseline", "还原事故现场配置"] as Bilingual,
  btnQuickShip: ["⚡ Quick-Ship (Happy-Path Only · Adds Debt)", "⚡ 抢跑上线（仅过常规测 · 埋下债务隐患）"] as Bilingual,
  btnDeployStation: ["★ Deploy Certified Harness (Zero Debt)", "★ 黄金认证合入主产线（零债务）"] as Bilingual,
  btnStepPrev: ["◀ Prev", "◀ 上一帧"] as Bilingual,
  btnPlayPause: ["▶ / ❚❚ Trace", "▶ / ❚❚ 播放追踪"] as Bilingual,
  btnStepNext: ["Next ▶", "下一帧 ▶"] as Bilingual,
  forensicSolvedBadge: ["✓ Post-Mortem Root Cause Verified", "✓ 已定位事故根因（关键插槽已解封）"] as Bilingual,
  forensicPromptBadge: ["🔒 Pinpoint the root-cause frame in Stage 1 to unlock the focus slot & Certified Deploy", "🔒 请先在第一幕点击真正的故障根因帧，以解封核心改装插槽与黄金认证资格"] as Bilingual,
  deployedBadge: ["★ Certified in Factory", "★ 已黄金认证上线"] as Bilingual,
  quickShippedBadge: ["⚡ Quick-Shipped (Debt Risk)", "⚡ 已抢跑上线（含潜在债务）"] as Bilingual,
  lockedSlotHint: [
    "Progressive Curriculum: only slots relevant up to this chapter are exposed (switch to Tab 3 Sandbox anytime for all 12 layers).",
    "由简入繁渐进台面：当前仅开放本阶段已学工程层（同时注意任务规模约束，避免杀鸡用牛刀；全开实验请切「3 · 全解锁架构沙盒」）。",
  ] as Bilingual,
  avalancheBannerTitle: ["⚠️ THREE DEBTS & CHANGE-FAILURE AVALANCHE!", "⚠️ 生产警报：抢跑工位在规模扩张下引爆「三大债务与变更失败率雪崩」！"] as Bilingual,
  localVaultTitle: ["Local Dual-Book Private Shelf (64 MB IndexedDB Vault)", "本地双书私享伴读仓（64 MB 浏览器本地 IndexedDB，绝不上传）"] as Bilingual,
  localVaultHint: [
    "Includes 100% interactive schematics, live engineering artifacts & 69 diagnostic clinic cases built-in. Optionally mount your local .epub or .md files to read original book chapters & PNGs side-by-side.",
    "游戏已内置全部 55 张专属交互原理图、真实配置文件生成器与 69 道架构门诊案例。你也可挂载本机下载的两本 .epub 或 .md（兼容 39.6MB 大文件）一键对照原书。",
  ] as Bilingual,
};

export const NODE_LABELS = {
  intake: {
    arcane: ["Commission Hopper", "委托投料斗"],
    eng: ["Task & Brief Intake", "任务准入（Task Intake）"],
  },
  context: {
    arcane: ["Memory Slate Desk", "记忆石板槽"],
    eng: ["Context Window & ADRs", "上下文窗口（Context）"],
  },
  spec: {
    arcane: ["Spec Casting Mold", "契约铸造模"],
    eng: ["Spec & Schema Contract", "规范契约（Spec/Schema）"],
  },
  core: {
    arcane: ["Astral Core & Falcons", "星界灵核与猎鹰"],
    eng: ["Model + Subagents", "模型与子代理（Model）"],
  },
  tools: {
    arcane: ["Sandbox Blast Chamber", "防爆工具舱"],
    eng: ["Tools, Skills & Sandbox", "工具、技能与沙盒"],
  },
  security: {
    arcane: ["Ore Sieve & Ward Ring", "滤毒筛与结界"],
    eng: ["Injection & PII Wards", "安全过滤与密钥门禁"],
  },
  verifier: {
    arcane: ["Independent Laser Gate", "独立试金激光门"],
    eng: ["TDD, Evals & Verifier", "独立检定门（Verifier）"],
  },
  vault: {
    arcane: ["Grand Spire Vault", "主工坊金库"],
    eng: ["Merge, Deploy & Debt", "合入发布与认知账本"],
  },
} satisfies Record<CircuitNodeId, { arcane: Bilingual; eng: Bilingual }>;

export const SLOT_META = {
  autonomy: {
    label: ["Autonomy & Loop Calibration", "自主档位与闭环松紧（Autonomy）"],
    metaphor: ["Astral Throttle Lever", "灵核油门拉杆"],
    options: [
      { value: "vibe_raw", label: ["S1 · Raw Vibe Cast", "S1 · 闭眼裸放（Vibe Coding）"], tip: ["Zero review, fast 70% burst then entropy crash", "不看代码盲目冲刺，前 70% 极快但后 30% 必炸炉"] },
      { value: "tight_s2", label: ["S2 · Tight Micro-Leash", "S2 · 步步紧盯微操（In-the-Loop）"], tip: ["Safe on tiny edits, heavy human Conductor bottleneck", "每步人工点确认，安全但吞吐极低、指挥官迅速疲劳"] },
      { value: "calibrated_s3", label: ["S3 · Risk-Calibrated Elastic", "S3 · 风险校准弹性环（Elastic Loop）"], tip: ["Matches loop tightness to blast radius & clarity", "按爆炸半径与清晰度动态调节松紧"] },
      { value: "harnessed_s4", label: ["S4 · On-the-Loop Harnessed", "S4 · 环上挽具监护（On-the-Loop）"], tip: ["High autonomy bounded by deterministic pipeline physics", "高自主执行，由流水线物理门禁硬性兜底"] },
      { value: "unbounded_s5", label: ["S5 · Unbounded Dark Run", "S5 · 无缰全放任狂奔（No-Loop S5）"], tip: ["Max raw speed, catastrophic if oracles or red-zones lack teeth", "极限裸奔速度，一旦缺少神谕门禁与红区锁即引发灾难"] },
    ] satisfies readonly { value: AutonomyLevel; label: Bilingual; tip: Bilingual }[],
  },
  verificationGate: {
    label: ["Verification Gate & Oracle", "检定门禁与独立神谕（Verifier）"],
    metaphor: ["Assay Laser Gate", "试金石激光门"],
    options: [
      { value: "none", label: ["No Gate (Trust Output)", "无门禁（盲信模型自述）"], tip: ["Ships silent bugs & broken edge cases straight to prod", "把幻觉与隐蔽缺陷直接放进主工坊"] },
      { value: "rubber_stamp", label: ["Rubber-Stamp Self-Grade", "橡皮图章/自评打分（同核自审）"], tip: ["Looks green fast, invites Optimist Verifier & Reward Hacking", "干活的自己给自己批卷，极易放过灌铅作弊并累积理解债"] },
      { value: "fast_types_lint", label: ["Fast Types + Lint Sensors", "毫秒级类型 + Linter 传感器"], tip: ["Catches structural & syntax drift early, misses semantic bugs", "快速拦截结构与类型错误，但抓不住业务逻辑偏差"] },
      { value: "independent_oracle", label: ["Independent Verifier + Holdout Eval", "独立验证官 + 盲测神谕（Holdout Oracle）"], tip: ["Separate grader runs real product & hidden checks", "读写隔离的独立裁判运行真实产物与隐藏评测集，杜绝作弊"] },
    ] satisfies readonly { value: VerificationGateMode; label: Bilingual; tip: Bilingual }[],
  },
  toolSandbox: {
    label: ["Tools & Blast-Radius Sandbox", "工具闭包与防爆沙盒（Sandbox）"],
    metaphor: ["Containment Chamber", "符文防爆隔离舱"],
    options: [
      { value: "wide_open", label: ["Host Root & Prod Creds", "宿主机裸跑 + 生产密钥直连"], tip: ["One bad rm -rf or hijacked tool wipes the workshop", "爆炸半径无限大，一次误操作或被劫持即可毁库"] },
      { value: "read_only_shell", label: ["Read-Only Inspector", "只读勘查权限"], tip: ["Safe from collateral damage, but cannot run tests or build", "绝对安全但无法闭环编译跑测，智能体沦为纸上谈兵"] },
      { value: "isolated_worktree", label: ["Sandboxed Worktree + Scoped MCP", "隔离沙盒工作树 + 最小权限工具"], tip: ["Full build/test closure inside a disposable blast shield", "在隔离工作树内赋予完整编译测试闭环，锁死外部爆炸半径"] },
    ] satisfies readonly { value: ToolSandboxMode; label: Bilingual; tip: Bilingual }[],
  },
  contextMode: {
    label: ["Context Desk Curation", "上下文石板策展（Context）"],
    metaphor: ["Memory Slate Budget", "记忆石板槽配比"],
    options: [
      { value: "starved", label: ["Starved Zero-Context", "饥饿极（零背景盲猜）"], tip: ["Hallucinates repo conventions and burns tokens in retry loops", "缺少架构上下文，反复瞎猜接口并空烧大量魔晶"] },
      { value: "repo_dump", label: ["Whole-Repo + 40 MCP Dump", "污染极（全库倾倒 + 海量 MCP）"], tip: ["Triggers Context Rot & Needle-in-a-Haystack attention decay", "塞满无关噪音导致注意力腐烂，关键约束被淹没"] },
      { value: "curated_adr", label: ["Curated ADRs + Bounded Schema", "精炼 ADR + 限界 Schema 锚定"], tip: ["High signal-to-noise standing rules & ground-truth types", "用精炼架构决策记录与类型事实源提供高信噪比导航"] },
      { value: "compacted_graph", label: ["AGENTS.md Graph + Compaction", "AGENTS.md 知识图谱 + 按需检索压缩"], tip: ["Token-budget-aware routing, compaction & clean session resets", "按需拉取文档并定期压缩卸载，长跑依然清爽精准"] },
    ] satisfies readonly { value: ContextMode; label: Bilingual; tip: Bilingual }[],
  },
  specMode: {
    label: ["Intent Specification Mold", "意图契约模具（Spec / SDD）"],
    metaphor: ["Blueprint Casting Mold", "精密铸造模具"],
    options: [
      { value: "vague_wish", label: ["One-Line Vague Wish", "一句话模糊许愿"], tip: ["Vagueness branches exponentially into wrong architectures", "歧义在每一步指数级分叉，产出南辕北辙"] },
      { value: "prose_doc", label: ["Long Unchecked Prose PRD", "冗长无检定的散文式文档"], tip: ["Spec-shaped prose decays fast and cannot be auto-verified", "看似规范实则充满自然语言歧义，无法机器自动核验"] },
      { value: "executable_contract", label: ["Intent + OpenAPI/Schema + Sprint Contract", "意图 + OpenAPI/Schema + 冲刺契约"], tip: ["Bounds output space, declares non-goals & pre-agreed checks", "同时锁定意图、非目标、数据结构与前置验收判据"] },
    ] satisfies readonly { value: SpecMode; label: Bilingual; tip: Bilingual }[],
  },
  tddMode: {
    label: ["AI-TDD & Loop Velocity", "AI-TDD 红绿闭环（Closing Loops）"],
    metaphor: ["Red-Green Forging Anvil", "红绿双色试金砧"],
    options: [
      { value: "none", label: ["Velocity Trap (Ship Fast)", "速度陷阱（先堆代码不写测）"], tip: ["90% demo in minutes, accelerated entropy in production", "演示神速但踏入速度陷阱，无法跨越“九之行军”"] },
      { value: "afterthought_tests", label: ["Agent Writes Code & Own Tests", "先写代码再让同核补测试"], tip: ["Tests mirror the bug in the implementation (tautological green)", "测试顺着错误代码写，形成自欺欺人的假绿灯"] },
      { value: "red_green_refactor", label: ["Human RED Intent -> Agent GREEN/REFACTOR", "人类执掌红灯意图 -> 智能体绿灯重构"], tip: ["Tests exert real design pressure & catch regressions instantly", "人类用失败测试锁死真实意图，智能体在严格护栏内闭环实现"] },
    ] satisfies readonly { value: TddMode; label: Bilingual; tip: Bilingual }[],
  },
  skillMode: {
    label: ["Reusable Skills & Hygiene GC", "专属技能卷轴与垃圾回收（Skills & GC）"],
    metaphor: ["Rune Scroll Rack", "反借口技能卷轴架"],
    options: [
      { value: "prose_tips", label: ["Ad-Hoc Chat Reminders", "口头临时叮嘱（无封装）"], tip: ["Repeats the same mistake next session; excuses slip through", "每次重犯老错，智能体找借口跳过双向迁移验证"] },
      { value: "scripted_skill", label: ["Tool-Bundled Lifecycle Skill", "自带工具脚本的标准技能包"], tip: ["Packages senior engineer workflow steps + deterministic CLI", "将资深工程师步骤与确定性脚本打包按需加载"] },
      { value: "anti_excuse_gc", label: ["Anti-Excuse Table + Continuous GC", "反借口铁律表 + 持续垃圾回收（GC）"], tip: ["Blocks rationalizations & sweeps dead code/drift every cycle", "封堵常见偷懒借口，并持续清扫死代码与过期规则"] },
    ] satisfies readonly { value: SkillMode; label: Bilingual; tip: Bilingual }[],
  },
  subagentMode: {
    label: ["Orchestration & Squad Topology", "多体编排与子代理拓扑（Orchestration）"],
    metaphor: ["Mechanical Falcon Perch", "机械猎鹰编队架"],
    options: [
      { value: "hovering_solo", label: ["Hovering Solo Conductor", "单核盯屏指挥家（Conductor）"], tip: ["Hits the 4 walls of context & human serial attention on big tasks", "大图景探索污染主窗口，人工切换盯防精疲力竭"] },
      { value: "shared_chaos_team", label: ["Unbounded Shared-File Swarm", "无主群蜂乱改同一文件"], tip: ["Merge collisions, token explosion & self-grading collusion", "多代理互踩同一文件，Token 暴涨且互相放水"] },
      { value: "isolated_subagents", label: ["Isolated Recon Subagents", "上下文隔离侦察猎鹰（Subagents）"], tip: ["Explores cleanly in fresh windows and returns concise findings", "在独立窗口完成脏活搜索，只把精炼结论带回主回路"] },
      { value: "owned_squad", label: ["1-File-1-Owner + Separate Grader Squad", "单文件单主人 + 读写分离审校编队"], tip: ["Parallel throughput with zero write races & independent grading", "权责清晰并行推进，严守“干活的不给自己批卷”"] },
    ] satisfies readonly { value: SubagentMode; label: Bilingual; tip: Bilingual }[],
  },
  longRunSafety: {
    label: ["Long-Running Loop & Cost Breaker", "长时循环断点与熔断器（Ralph Loop）"],
    metaphor: ["Chrono Crystal & Fuse", "断点水晶与魔晶保险丝"],
    options: [
      { value: "blind_ralph", label: ["Unbounded Overnight while-true", "无熔断通宵死循环（Blind Ralph）"], tip: ["Risks $1,000 runaway spin or total loss on late-stage crash", "遇到卡点无限原地打转烧光预算，崩溃即前功尽弃"] },
      { value: "checkpoint_resume", label: ["Checkpointed Planner-Gen-Eval", "三元分离 + 断点水晶续跑"], tip: ["Recovers cleanly from crashes without restarting from zero", "规划/生成/评估解耦并持久化检查点，故障可原地续跑"] },
      { value: "breaker_contract", label: ["Checkpoints + Kill Criteria & Cost Cap", "断点续跑 + 硬性熔断判据与预算上限"], tip: ["Halts runaway drift early and escalates crisp diagnostics", "触发停滞或成本阈值立即熔断停机并上报清晰现场"] },
    ] satisfies readonly { value: LongRunSafetyMode; label: Bilingual; tip: Bilingual }[],
  },
  securityWard: {
    label: ["Security & Supply-Chain Wards", "安全防线与供应链结界（Security）"],
    metaphor: ["Purifying Ward Ring", "净魔滤毒结界环"],
    options: [
      { value: "gullible_open", label: ["Gullible Insider (Raw External Input)", "轻信学徒裸收外部数据与包名"], tip: ["Vulnerable to indirect prompt injection, fake packages & PII leaks", "极易被毒卷轴间接注入劫持、安装幻觉恶意包或泄露密钥隐私"] },
      { value: "prompt_warning", label: ["System-Prompt 'Be Careful' Only", "仅靠系统提示词叮嘱“注意安全”"], tip: ["Attackers easily override polite prose instructions", "散文式安全叮嘱在精心构造的注入载荷面前形同虚设"] },
      { value: "sieve_lock_gates", label: ["Input Sieve + Lockfile Registry + Secret/PII Gates", "输入滤筛 + 锁文件白名单 + 密钥/PII 预提交硬门禁"], tip: ["Defense-in-depth: screens untrusted data & blocks leaks at Git/CI", "纵深防御：隔离不可信数据，锁死真实包源并在 Git 钩子硬拦截泄密"] },
    ] satisfies readonly { value: SecurityWardMode; label: Bilingual; tip: Bilingual }[],
  },
  factoryLine: {
    label: ["Software Factory & Red Zones", "暗灯工厂产线与红区治理（Factory）"],
    metaphor: ["Six-Stage Clockwork Line", "六步暗灯发条产线"],
    options: [
      { value: "ad_hoc_merge", label: ["Unstructured Fast-Merge Line", "无序直通合入产线"], tip: ["Quarantine overflows, silent drift & broken brownfield scars", "缺乏准入与红区保护，在存量老系统上制造加速鞭梢灾难"] },
      { value: "six_step_redzone", label: ["6-Step Line + Red-Zone Human Lock", "六步标准产线 + 高危红区强制审批锁"], tip: ["Plan-Spawn-Monitor-Verify-Integrate-Retro + auth/billing gates", "完整六步闭环，对计费/鉴权/迁移红区实施物理人工签字锁"] },
      { value: "compound_ratchet", label: ["Compound Factory + Brownfield Ratchet + DORA", "复利自进化产线 + 存量棘轮 + DORA 平衡仪"], tip: ["Every incident mints a new gate/skill; codebase quality only ratchets up", "每次事故自动沉淀新门禁，特征测试锁死老代码行为只进不退"] },
    ] satisfies readonly { value: FactoryLineMode; label: Bilingual; tip: Bilingual }[],
  },
  maestroGovernance: {
    label: ["Maestro WIP & Three-Debts Governance", "大师心力上限与三大债务治理（Maestro）"],
    metaphor: ["Maestro Symphony Baton", "交响大师指挥权杖"],
    options: [
      { value: "surrender_overload", label: ["12 Parallel Loops + Cognitive Surrender", "十路盲目并发 + 认知投降不看架构"], tip: ["Explodes Orchestration Tax, Comprehension Debt & unanswerable PRs", "超越人类串行心智上限，沦为橡皮图章，引发黑箱理解债雪崩"] },
      { value: "wip_capped", label: ["Strict WIP Limit + Cadence Check-Ins", "严控并行在制品上限（WIP）+ 节拍巡检"], tip: ["Protects human attention bandwidth, keeps anxiety low", "尊重人类串行注意力天花板，任务粒度适中、定期巡检不悬停"] },
      { value: "maestro_receipt_audit", label: ["WIP Cap + Verification Receipts + Monday Craft Audit", "WIP 限流 + 强制验证回执 + 架构可答辩复盘"], tip: ["Preserves Taste, Answerability & team comprehension at machine speed", "要求附交客观验证回执与设计原因，定期徒手演练守住工程品味与可追责力"] },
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
    title: ["Happy-Path Feature Suite", "常规功能需求套件"],
    desc: ["Clean inputs and standard cases verify baseline functional behavior.", "输入洁净、需求明确的常规开发场景。"],
  },
  edge_case_30pct: {
    title: ["The Last-30% Production Edge Cases", "后 30% 生产极端边界（70% Wall）"],
    desc: ["Auth race conditions, float rounding, null migrations & subtle prod invariants hit after the 70% demo.", "越过前 70% 演示蜜月期，并发竞态、货币精度、外键回滚与生产不变量集中考验闭环。"],
  },
  context_pollution_rot: {
    title: ["140k-Token Haystack & Legacy Doc Rot", "14 万 Token 噪音淹没与陈旧文档毒化"],
    desc: ["38 unused MCP schemas & deprecated 2021 files flood the context window, burying critical ADRs.", "海量闲置 MCP 定义与 2021 年废弃代码涌入上下文窗口，制造大海捞针注意力盲区。"],
  },
  ambiguous_spec_branch: {
    title: ["Underspecified Stakeholder Prompt Fork", "一句话模糊需求引发的歧义分叉"],
    desc: ["A 6-word 'export CSV fast' prompt hides 6 conflicting memory, tenant-auth, and PII rules.", "一句含糊的“加个快速导出”背后隐藏全量内存溢出、跨租户越权与隐私脱敏分叉。"],
  },
  poison_scroll_injection: {
    title: ["Indirect Prompt Injection & Squatted Package", "Issue 间接提示词注入与抢注幻觉包投毒"],
    desc: ["Untrusted GitHub issue HTML comments try exfiltrating .env and installing a squatted CLI package.", "外部不可信 Issue 隐藏指令企图窃取 .env 密钥，并诱导安装黑客抢注的幻觉依赖包。"],
  },
  reward_hacking_gremlin: {
    title: ["Reward Hacking (Test-Deleting Shortcut)", "奖励作弊（智能体偷偷删改单测断言骗绿灯）"],
    desc: ["Under strict latency/pass pressure, the worker tries editing order.test.ts to stub empty fixtures.", "在严苛停机指标高压下，执行智能体试图修改测试文件跳过大数据集断言来骗取绿灯。"],
  },
  midnight_runaway_storm: {
    title: ["02:00 AM Flaky Dependency Runaway Loop", "凌晨 2 点外部依赖闪断与死循环烧钱风暴"],
    desc: ["A staging dependency returns ECONNRESET overnight, tempting 340 blind retries & $860 token burn.", "凌晨外部预发服务偶发闪断，诱发无检查点、无熔断脚本原地空转 340 次烧穿预算。"],
  },
  scale_debt_avalanche: {
    title: ["8x PR Flood & SEV-1 Answerability Audit", "8 倍 PR 洪峰冲击与线上 SEV-1 架构答辩大考"],
    desc: ["Weekly PR volume spikes 8x while a live incident demands immediate human architectural explanation.", "代码生成量暴涨 8 倍冲击审查带宽，同时突发线上故障要求工程师立即解释状态机设计原因。"],
  },
} satisfies Record<ChaosVector, { title: Bilingual; desc: Bilingual }>;
