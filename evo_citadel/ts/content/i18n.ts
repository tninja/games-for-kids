// Complete bilingual (Simplified Chinese & English) UI copy and architecture terminology.

import type {
  AntipatternKind,
  BilingualText,
  ConnascenceKind,
  EdgeKind,
  Language,
  SentinelKind,
  SixDimensions,
} from "../types";

export function t(text: BilingualText, lang: Language): string {
  return lang === "zh" ? text.zh : text.en;
}

export const UI_COPY = {
  appTitle: {
    zh: "演化之城：活体架构生态纪",
    en: "EvoCitadel: Living Architecture",
  },
  appSubtitle: {
    zh: "Building Evolutionary Architectures（第 2 版）2.5D 等距城邦 / 2D 蓝图演进沙盒",
    en: "Building Evolutionary Architectures (2nd Ed.) · 2.5D Isometric / 2D Evolution Sandbox",
  },
  view25d: { zh: "2.5D 等距城邦", en: "2.5D Isometric" },
  view2d: { zh: "2D 架构蓝图", en: "2D Blueprint" },
  switchViewHint: { zh: "切换视图 (V)", en: "Toggle View (V)" },
  langToggle: { zh: "EN / 中文", en: "中文 / EN" },
  techTreeBtn: { zh: "🌳 科技树 (T)", en: "🌳 Tech Tree (T)" },
  chronicleBtn: { zh: "🏛 奇观 & 编年史", en: "🏛 Wonders & Chronicle" },
  catalogBtn: { zh: "全书目录 (100%)", en: "Book Index (100%)" },
  figuresBtn: { zh: "交互图鉴 (108)", en: "Figures (108)" },
  sandboxBtn: { zh: "自由沙盒", en: "Sandbox" },
  saveBtn: { zh: "存档 / 重开", en: "Save / New" },
  hintBtn: { zh: "💡 下一步建议", en: "💡 Hint" },
  guideMeBtn: { zh: "定位这一步 →", en: "Guide Me →" },
  coachTitle: { zh: "演进指引（操作 & 原理）", en: "Evolution Guide (Steps & Why)" },
  coachReady: {
    zh: "✓ 本年重构与科技已就绪！点击下方【推进至下一年 ▶】验收成果并建造架构奇观。",
    en: '✓ Ready for this year! Click "Advance Year ▶" below to verify and build your Era Wonder.',
  },
  audioMusic: { zh: "音景", en: "Ambience" },
  audioSfx: { zh: "拟音", en: "SFX" },
  mute: { zh: "静音", en: "Mute" },
  unmute: { zh: "开启声音", en: "Unmute" },

  beatInspect: { zh: "① 研发科技与原理", en: "1. Research & Learn" },
  beatEngineer: { zh: "② 演进当前系统", en: "2. Evolve System" },
  beatSimulate: { zh: "③ 推进年份与建奇观", en: "3. Advance Year" },

  simulateEraBtn: { zh: "推进至下一年 ▶", en: "Advance Year ▶" },
  resetScenarioBtn: { zh: "重置本年变更", en: "Reset Year" },
  deployCitadelBtn: { zh: "建成奇观并保存 ✓", en: "Build Wonder & Save ✓" },
  nextScenarioBtn: { zh: "进入下一年代（延续架构）→", en: "Enter Next Year (Continue) →" },
  refactorDebtBtn: { zh: "重构清偿技术债", en: "Refactor Technical Debt" },
  startPracticeBtn: { zh: "我懂了，开始演进这一年 →", en: "Got it — Evolve This Year →" },

  tabLearn: { zh: "📖 知识卡", en: "📖 Learn" },
  tabWorkbench: { zh: "架构编辑", en: "Architecture" },
  tabSentinels: { zh: "适应度函数", en: "Fitness Functions" },
  tabMetrics: { zh: "耦合 & DSM", en: "Ca/Ce & DSM" },
  tabDataOrg: { zh: "数据 & 组织", en: "Data & Org" },
  tabFigures: { zh: "本关图解", en: "Level Figures" },

  citadelHealth: { zh: "系统演进态势", en: "System Evolution" },
  campaignProgress: { zh: "关卡进度", en: "Campaign" },
  masteryProgress: { zh: "大师掌握", en: "Mastery" },
  debtLabel: { zh: "架构技术债", en: "Arch Debt" },
  noDebt: { zh: "零技术债", en: "Zero Debt" },

  inspectHintPending: {
    zh: "先花 30 秒看右侧【知识卡】了解本关核心原理与代码示例，再点下方绿色按钮开始动手演练。",
    en: "Read the Learn card on the right first (concept, code example & diagram), then click Start Hands-On Lab.",
  },
  inspectDone: {
    zh: "现在可以在左侧 2D/3D 视图点击组件或连线动手实践，随时可点【💡 给我提示】或回看【📖 知识卡】。",
    en: "Click any component or link on the left to apply what you just learned — or use Hint / Learn anytime.",
  },
  passedBanner: {
    zh: "演化压测通过！点击“部署到演进系统”保存你的架构成果。",
    en: "Evolution test passed! Click Deploy Architecture to persist your changes.",
  },
  masteryBanner: {
    zh: "大师级达成！零捷径满足全部多维适应度目标，并清偿历史技术债。",
    en: "Mastery achieved! All six fitness dimensions preserved with zero shortcuts.",
  },
  failedBanner: {
    zh: "压测发现架构退化！请查看下方未达标项与原因复盘，调整架构后重试。",
    en: "Architectural erosion detected! Review unmet criteria & wave explanations below, then refine and re-test.",
  },
  beforeLabel: { zh: "改造前（基线）", en: "Before (Baseline)" },
  afterLabel: { zh: "演化后（实测）", en: "After (Simulated)" },
  webglFallback: {
    zh: "当前设备不支持 WebGL，已平滑切换至 2D 精绘生态蓝图。",
    en: "WebGL unavailable on this device; gracefully switched to 2D Blueprint view.",
  },
} as const;

export const DIMENSION_LABELS: Record<keyof SixDimensions, BilingualText> = {
  evolvability: { zh: "可演化性 Evolvability", en: "Evolvability" },
  cycleTime: { zh: "发布速度 Cycle Time", en: "Cycle Time" },
  resiliency: { zh: "韧性可用 Resiliency", en: "Resiliency" },
  performance: { zh: "性能吞吐 Performance", en: "Performance" },
  security: { zh: "安全合规 Security", en: "Security" },
  cognitiveBudget: { zh: "心智预算 Org/Budget", en: "Cognitive & Budget" },
};

export const ERA_TITLES: Record<number, BilingualText> = {
  1: { zh: "第一阶段｜演化架构与适应度函数 (Ch1–2)", en: "Stage I · Evolutionary Basics & Fitness Functions (Ch1–2)" },
  2: { zh: "第二阶段｜部署流水线与自动化治理 (Ch3–4)", en: "Stage II · Pipelines & Automated Governance (Ch3–4)" },
  3: { zh: "第三阶段｜架构量子与演化式数据 (Ch5–6)", en: "Stage III · Quanta & Evolutionary Data (Ch5–6)" },
  4: { zh: "第四阶段｜演进准则与反模式 (Ch7–8)", en: "Stage IV · Guidelines & Antipatterns (Ch7–8)" },
  5: { zh: "第五阶段｜康威定律与企业实践 (Ch9)", en: "Stage V · Conway's Law & Enterprise Practice (Ch9)" },
};

export const SENTINEL_LABELS: Record<
  SentinelKind,
  { name: BilingualText; desc: BilingualText; scope: "atomic" | "holistic"; cadence: "triggered" | "continual" | "temporal" }
> = {
  cycle_guard: {
    name: { zh: "循环依赖检测 (Cycle Detection)", en: "Cycle Detector (JDepend/ArchUnit)" },
    desc: { zh: "编译期检测组件循环依赖环并阻断退化合并", en: "Detects cyclic component dependencies on commit" },
    scope: "atomic",
    cadence: "triggered",
  },
  main_sequence_guard: {
    name: { zh: "主序列距离检测 (Distance from Main Sequence)", en: "Distance from Main Sequence Check" },
    desc: { zh: "监控抽象度 A 与不稳定性 I，防止滑入痛苦区/无用区", en: "Monitors A/I distance to avoid Zone of Pain/Uselessness" },
    scope: "atomic",
    cadence: "triggered",
  },
  cyclomatic_herding: {
    name: { zh: "圈复杂度“赶羊”治理 (Cyclomatic Herding)", en: "Cyclomatic Complexity Herding" },
    desc: { zh: "以阈值边界渐进收拢过高的函数分支复杂度", en: "Gradually herds high cyclomatic complexity downward" },
    scope: "atomic",
    cadence: "triggered",
  },
  archunit_pkg: {
    name: { zh: "ArchUnit 包与类依赖检查", en: "ArchUnit Package & Class Rules" },
    desc: { zh: "声明式校验包与类访问方向，守护模块边界", en: "Declarative package/class dependency governance" },
    scope: "atomic",
    cadence: "triggered",
  },
  archunit_layer: {
    name: { zh: "ArchUnit 分层与导入方向检查", en: "ArchUnit Layer & Import Direction" },
    desc: { zh: "严禁底层基础设施反向污染领域与界面层", en: "Enforces strict unidirectional architectural layers" },
    scope: "atomic",
    cadence: "triggered",
  },
  archunit_inherit: {
    name: { zh: "ArchUnit 继承层次检查", en: "ArchUnit Inheritance Check" },
    desc: { zh: "约束继承深度与基类扩展契约", en: "Governs inheritance hierarchies and supertype contracts" },
    scope: "atomic",
    cadence: "triggered",
  },
  archunit_annot: {
    name: { zh: "ArchUnit 注解规范检查", en: "ArchUnit Annotation Check" },
    desc: { zh: "确保受治理组件带有规范事务/契约注解", en: "Verifies required architectural annotations" },
    scope: "atomic",
    cadence: "triggered",
  },
  oss_legality: {
    name: { zh: "开源库许可证合规检查 (OSS Legality)", en: "OSS License Legality Scanner" },
    desc: { zh: "自动识别不兼容协议的第三方依赖包", en: "Blocks incompatible open-source licenses in CI" },
    scope: "atomic",
    cadence: "triggered",
  },
  a11y_check: {
    name: { zh: "无障碍合规检查 (A11y Fitness Function)", en: "Accessibility (A11y) Fitness Check" },
    desc: { zh: "在构建中持续验证界面无障碍与可用性标准", en: "Validates accessibility characteristics automatically" },
    scope: "atomic",
    cadence: "triggered",
  },
  availability_probe: {
    name: { zh: "可用性持续检测 (Availability FF)", en: "Continual Availability Probe" },
    desc: { zh: "通过合成事务持续探测关键链路存活与 SLA", en: "Synthetic transactions verifying live availability" },
    scope: "holistic",
    cadence: "continual",
  },
  canary_load: {
    name: { zh: "金丝雀发布与负载压测 (Canary Load)", en: "Canary Release Load-Tester" },
    desc: { zh: "对金丝雀分流实例自动施压验证弹性与延迟", en: "Load-tests canary deployments before full rollout" },
    scope: "holistic",
    cadence: "triggered",
  },
  chaos_monkey: {
    name: { zh: "混沌工程故障注入 (Chaos Monkey)", en: "Chaos Engineering Monkey" },
    desc: { zh: "生产级主动故障注入，迫使系统保持容错自愈", en: "Continual fault injection ensuring system resiliency" },
    scope: "holistic",
    cadence: "continual",
  },
  correlation_tracer: {
    name: { zh: "微服务通信与关联 ID 治理", en: "Correlation-ID Message Governance" },
    desc: { zh: "追踪跨服务消息计数与编排可靠性，防丢包", en: "Tracks cross-service messages & orchestrated reliability" },
    scope: "holistic",
    cadence: "continual",
  },
  cdc_contract: {
    name: { zh: "消费者驱动契约 (Consumer-Driven Contract)", en: "Consumer-Driven Contract (CDC)" },
    desc: { zh: "在构建流水线验证 API 一致性，保障独立部署", en: "Verifies provider-consumer contracts in automated builds" },
    scope: "holistic",
    cadence: "triggered",
  },
  fidelity_check: {
    name: { zh: "保真度适应度函数 (Fidelity FF)", en: "Fidelity Fitness Function" },
    desc: { zh: "重构期间双跑比对新旧响应等价性（日均 60 次部署基石）", en: "Compares legacy vs refactored responses during live restructuring" },
    scope: "holistic",
    cadence: "continual",
  },
  security_zeroday: {
    name: { zh: "企业级零日漏洞安全扫描 (Zero-Day CVE)", en: "Enterprise Security & Zero-Day Scanner" },
    desc: { zh: "流水线自动扫描 CVE 与高危传递依赖并即时阻断", en: "Halts vulnerable dependencies across enterprise pipelines" },
    scope: "holistic",
    cadence: "continual",
  },
  concurrency_probe: {
    name: { zh: "并发能力适应度函数 (Concurrency FF)", en: "Concurrency Fitness Function" },
    desc: { zh: "将适应度函数作为实验媒介验证并发与吞吐假设", en: "Tests concurrency & UDP/throughput hypotheses objectively" },
    scope: "holistic",
    cadence: "temporal",
  },
  ai_generative: {
    name: { zh: "AI 与生成式测试适应度函数 (AI / Generative)", en: "AI & Generative Testing FF" },
    desc: { zh: "运用智能异常检测与生成式属性测试探索未知边界", en: "Uses AI anomaly detection & generative property tests" },
    scope: "holistic",
    cadence: "continual",
  },
};

export const EDGE_LABELS: Record<EdgeKind, BilingualText> = {
  import: { zh: "直接代码导入 (Import)", en: "Direct Import" },
  sync_rpc: { zh: "同步远程调用 (Sync RPC)", en: "Sync RPC" },
  async_event: { zh: "异步事件通信 (Async Event)", en: "Async Event" },
  shared_db: { zh: "共享数据库集成 (Shared Database)", en: "Shared Database" },
  contract_strict: { zh: "严格僵化契约 (Strict Contract)", en: "Strict Contract" },
  contract_cdc: { zh: "消费者驱动契约 (CDC / Loose)", en: "Consumer-Driven Contract" },
  mesh_link: { zh: "服务网格通信 (Service Mesh)", en: "Service Mesh Link" },
};

export const CONNASCENCE_LABELS: Record<ConnascenceKind, BilingualText> = {
  name: { zh: "名称同生 (CoN · 最弱)", en: "Name (CoN · Weakest)" },
  type: { zh: "类型同生 (CoT)", en: "Type (CoT)" },
  meaning: { zh: "含义同生 (CoM)", en: "Meaning (CoM)" },
  position: { zh: "位置同生 (CoP)", en: "Position (CoP)" },
  algorithm: { zh: "算法同生 (CoA)", en: "Algorithm (CoA)" },
  execution: { zh: "执行顺序同生 (CoE · 动态)", en: "Execution (CoE · Dynamic)" },
  timing: { zh: "时序同生 (CoT · 动态)", en: "Timing (Dynamic)" },
  value: { zh: "值同生 (CoV · 动态)", en: "Value (CoV · Dynamic)" },
  identity: { zh: "身份同生 (CoI · 最强)", en: "Identity (CoI · Strongest)" },
};

export const ANTIPATTERN_LABELS: Record<AntipatternKind, BilingualText> = {
  none: { zh: "正常", en: "Healthy" },
  vendor_king: { zh: "供应商锁定反模式 (Vendor King)", en: "Vendor King Antipattern" },
  last_10_trap: { zh: "最后 10% 陷阱 / 低代码局限 (Last 10% Trap)", en: "Last 10% Trap / Low-Code" },
  leaky_abstraction: { zh: "漏水抽象 (Leaky Abstraction)", en: "Leaky Abstraction" },
  rdd_bloat: { zh: "简历驱动开发 (Resume-Driven Dev)", en: "Resume-Driven Development" },
  reporting_on_sor: { zh: "核心记录系统直接做报表 (Reporting on SoR)", en: "Reporting Atop System of Record" },
  customization_sprawl: { zh: "无节制产品定制化 (Product Customization)", en: "Product Customization Sprawl" },
  big_ball_of_mud: { zh: "大泥球反模式 (Big Ball of Mud)", en: "Big Ball of Mud" },
};
