// Teach-First bilingual concept lessons for all 22 scenarios (S01..S22) + Master Sandbox.
// Written in plain, conversational human prose with concrete worked examples & code snippets
// so players genuinely learn each concept from Building Evolutionary Architectures (2nd Ed.)
// BEFORE being asked to refactor anything.

import type { BilingualText } from "../types";

export interface ScenarioLesson {
  scenarioId: string;
  headline: BilingualText;
  plainExplain: BilingualText;
  keyPoints: BilingualText[];
  workedExample: {
    title: BilingualText;
    code: string;
    caption: BilingualText;
  };
  figureId: string;
}

export const LESSONS: Record<string, ScenarioLesson> = {
  S01: {
    scenarioId: "S01",
    headline: {
      zh: "为什么好架构过两年也会变烂？— 认识演化架构",
      en: "Why Good Architectures Still Decay — What Is Evolutionary Architecture?",
    },
    plainExplain: {
      zh: "需求、框架和团队一直在变，所以“一次性设计完、永远不动”的软件架构根本不存在。演化架构不是放任代码随便改，而是用自动化检查做护栏，让系统能一小步一小步安全演进。",
      en: "Requirements, libraries, and teams never stand still, so designing an architecture once and freezing it never works. Evolutionary architecture lets a system change in small, safe increments protected by automated guardrails.",
    },
    keyPoints: [
      {
        zh: "三个核心词：受引导（Guided，靠规则约束方向）+ 增量（Incremental，小步上线）+ 多维（Multiple Dimensions，不只看功能，还要兼顾性能、安全、耦合度）。",
        en: "Three pillars: Guided (protected by checks) + Incremental (small releases) + Multiple Dimensions (balancing code, data, security, and performance).",
      },
      {
        zh: "最常见的退化起点是“循环依赖”：A 依赖 B，B 又反过来依赖 A，改一处就会连带破坏另一处。",
        en: "Cyclic dependencies are the classic first crack: A depends on B and B depends on A, so neither can evolve safely alone.",
      },
      {
        zh: "适应度函数（Fitness Function）就像是“架构层的单元测试”——每次提交代码自动检查架构有没有走样。",
        en: "A Fitness Function is like a unit test for architecture — it automatically verifies structural health on every commit.",
      },
    ],
    workedExample: {
      title: {
        zh: "代码例子：用 ArchUnit 拦截循环依赖",
        en: "Code Example: Catching Cyclic Dependencies Automatically",
      },
      code: `// Automated fitness function run in CI on every commit
slices()
  .matching("com.penultimate.(*)..")
  .should()
  .beFreeOfCycles();
// Fails build immediately if Ratings imports Catalog while Catalog imports Ratings`,
      caption: {
        zh: "先打破现有依赖环，再把检查写进 CI，以后就没人能悄悄把环写回来。",
        en: "Break the cycle once, then lock the door with an automated CI check.",
      },
    },
    figureId: "fig-1-2",
  },

  S02: {
    scenarioId: "S02",
    headline: {
      zh: "适应度函数怎么分类？为什么尽量不要靠人工查",
      en: "How Fitness Functions Are Categorized — And Why Manual Checks Hurt",
    },
    plainExplain: {
      zh: "适应度函数不是某一个特定工具，而是一类思路：凡是能客观评估架构特性的测试、监控或脚本都算。如果把检查做成“发版前靠人肉过一遍”，发版会越拖越慢，大家很快就会绕过它。",
      en: "A fitness function isn't a single framework — any automated test, metric, or monitor that objectively checks an architecture trait counts. Relying on manual sign-offs slows releases to a crawl until teams work around them.",
    },
    keyPoints: [
      {
        zh: "作用域：原子级（Atomic）测单个模块（如包循环依赖）；整体级（Holistic）测跨服务协作（如线上可用性、端到端延迟）。",
        en: "Scope: Atomic checks verify one module (e.g., package cycles); Holistic checks verify cross-service behavior (e.g., live availability).",
      },
      {
        zh: "调用方式：尽量自动化（Automated）跑在流水线里；手动（Manual）只留给极少数无法自动化的合规评审。",
        en: "Invocation: keep checks Automated in CI/CD; reserve Manual reviews only for rare legal or human judgments.",
      },
      {
        zh: "既要有静态结构检查，也要有运行期动态探针，才能同时守住代码整洁和线上稳定。",
        en: "Pair build-time static checks with runtime probes to protect both structure and live uptime.",
      },
    ],
    workedExample: {
      title: {
        zh: "常见组合对照：原子自动 + 整体持续",
        en: "Example Pairing: Atomic Build Check + Holistic Runtime Probe",
      },
      code: `# 1. Atomic / Triggered / Automated (runs on every PR)
npm run check:cycles        # fails if Orders -> Inventory -> Billing -> Orders

# 2. Holistic / Continual / Automated (runs every 30s in prod)
syntheticProbe("/checkout", { maxLatencyMs: 250, minUptime: 0.999 })`,
      caption: {
        zh: "把手动评审切换为自动检查，立刻既防退化又不拖慢发布节奏。",
        en: "Automating manual checks protects quality without sacrificing Cycle Time.",
      },
    },
    figureId: "fig-2-1",
  },

  S03: {
    scenarioId: "S03",
    headline: {
      zh: "触发式 vs 持续式，以及架构里的“多维权衡”",
      en: "Triggered vs Continual Cadence — And Multi-Dimensional Trade-Offs",
    },
    plainExplain: {
      zh: "不是所有检查都要每秒跑一次，也不是所有特性都能同时拉到 100 分。比如加强加密和安全扫描会提升安全性，但可能略微增加一点延迟——架构师的工作就是把这些权衡摆到明面上。",
      en: "Not every check belongs on the same schedule, and you can't maximize every trait at once. Stronger encryption and security scans raise Security while costing a bit of Performance — system-wide fitness makes that trade-off explicit.",
    },
    keyPoints: [
      {
        zh: "触发式（Triggered）：代码提交或构建时运行，适合管代码依赖和契约。",
        en: "Triggered: runs on commits or builds — ideal for dependencies and contracts.",
      },
      {
        zh: "持续式（Continual）：在生产环境一直运行，适合盯可用性、消息丢失和安全漏洞。",
        en: "Continual: runs nonstop in production — ideal for uptime, tracing, and security.",
      },
      {
        zh: "原书案例（Fig 2-4）：编排式微服务里，两个子服务偷偷跳过编排器直接互调，破坏了整体流程可控性。",
        en: "Book Case Study (Fig 2-4): in orchestrated microservices, worker services bypassing the orchestrator quietly break workflow governance.",
      },
    ],
    workedExample: {
      title: {
        zh: "原书案例：禁止子服务绕过编排器私连",
        en: "Book Case Study: Blocking Unorchestrated Cross-Talk",
      },
      code: `// Triggered check: workers may only talk to the orchestrator
noClasses().that().resideInAPackage("..workerA..")
  .should().dependOnClassesThat().resideInAPackage("..workerB..");

// Continual check: trace every message with a correlation ID + scan CVEs
assert(trace.lostMessages === 0 && cveScanner.criticalCount === 0);`,
      caption: {
        zh: "动手试试：拆掉子服务 A 和 B 之间的直连，并配齐触发式与持续式适应度函数。",
        en: "Try it: remove the direct link between A and B, then balance triggered & continual checks.",
      },
    },
    figureId: "fig-2-4",
  },

  S04: {
    scenarioId: "S04",
    headline: {
      zh: "不停机升级服务：多版本并存 + 并行部署流水线",
      en: "Zero-Downtime Rollouts: Side-by-Side Versions & Pipeline Fan-Out",
    },
    plainExplain: {
      zh: "想把整星评分改成半星评分，但好几个下游团队还没来得及改代码，怎么办？硬切一定炸线上。正确做法是让新旧版本同时跑一段时间，再用并行部署流水线快速验证每次小改动。",
      en: "Need to upgrade integer star ratings to half-stars while other teams still call v1? A big-bang cutover breaks callers. Instead, run v1 and v2 side by side and fan out your pipeline so checks run in parallel.",
    },
    keyPoints: [
      {
        zh: "并行共存（Side-by-Side）：同时部署 v1 和 v2，让各消费方按自己的节奏迁到 v2，等 v1 流量归零后再下线。",
        en: "Side-by-Side Coexistence: run v1 and v2 together; retire v1 automatically once all consumers migrate.",
      },
      {
        zh: "流水线扇出（Fan-Out）：把单元测试、契约检查、安全扫描并行跑，而不是一个等一个排长队。",
        en: "Pipeline Fan-Out: run fitness functions in parallel stages so safety never slows down delivery.",
      },
      {
        zh: "别用人工审批委员会卡发布——用自动化检查清单代替签字流程。",
        en: "Replace slow manual approval boards with automated checklist governance.",
      },
    ],
    workedExample: {
      title: {
        zh: "并行扇出流水线示例",
        en: "Example: Parallel Fan-Out Deployment Pipeline",
      },
      code: `stages:
  - build
  - parallel_fitness_checks:   # Fan-out saves release time!
      - cycle_check
      - consumer_driven_contracts
      - canary_smoke_test
  - deploy_v2_alongside_v1     # Consumers migrate without downtime`,
      caption: {
        zh: "把严格僵化契约改为 CDC 契约、打开并行扇出并切换自动清单治理，看看发布速度怎么起飞。",
        en: "Switch strict contracts to CDC, enable fan-out, and adopt checklist governance.",
      },
    },
    figureId: "fig-3-6",
  },

  S05: {
    scenarioId: "S05",
    headline: {
      zh: "接口天天改怎么不坑调用方？— 消费者驱动契约（CDC）",
      en: "Evolving APIs Without Breaking Callers — Consumer-Driven Contracts",
    },
    plainExplain: {
      zh: "在 PenultimateWidgets 的账单服务里，财务、税务和用户页面都在调用同一个接口。如果只靠口头约定，账单团队改个字段名就会让财务月底对账崩溃。消费者驱动契约（CDC）把“我依赖你哪些字段”写成自动测试交给提供方。",
      en: "Finance, Tax, and Web UI all call PenultimateWidgets' Invoicing API. Without automated contract tests, renaming one field breaks downstream billing. With Consumer-Driven Contracts (CDC), each caller publishes executable expectations to the provider's CI build.",
    },
    keyPoints: [
      {
        zh: "谁消费、谁写契约测试：消费方只断言自己真正用到的字段，不绑死整个对象结构。",
        en: "Consumers define contracts covering only the fields they actually use, leaving providers free to add or refactor the rest.",
      },
      {
        zh: "提供方每次构建自动跑全部消费方的契约测试：全绿就能放心发版，变红立刻知道会影响谁。",
        en: "The provider runs every consumer contract on every build — green means safe to ship independently.",
      },
      {
        zh: "API 一致性适应度函数（Fig 3-8~3-10）还能自动校验路径、状态码和错误格式是否统一。",
        en: "API consistency fitness functions also enforce uniform naming, status codes, and response conventions in CI.",
      },
    ],
    workedExample: {
      title: {
        zh: "消费者驱动契约（CDC）示例",
        en: "Example: Consumer-Driven Contract Test",
      },
      code: `// Published by Finance consumer, run inside Invoicing service CI
contract("Finance -> Invoicing API", {
  request: { method: "GET", path: "/invoices/1042" },
  expectBodyContains: {
    invoiceId: "string",
    totalCents: "integer",   // Provider may add extra fields safely!
    currency: "USD"
  }
});`,
      caption: {
        zh: "记住思路：把僵化契约与同步紧连改成 CDC / 异步，并启用 CDC 与可用性适应度函数。",
        en: "Convert strict links to CDC/async and turn on CDC + Availability checks.",
      },
    },
    figureId: "fig-3-11",
  },

  S06: {
    scenarioId: "S06",
    headline: {
      zh: "用三个数字看穿代码耦合：Ca、Ce 与主序列距离",
      en: "Measuring Coupling Objectively: Ca, Ce & Distance from the Main Sequence",
    },
    plainExplain: {
      zh: "觉得代码“有点乱”太主观，原书第 4 章介绍了几个能直接算出来的客观指标。核心直觉很简单：被很多人依赖的核心模块，应该多靠接口/抽象对外暴露；反过来，没人依赖的模块就别写一堆空壳抽象。",
      en: "Saying code 'feels messy' is subjective. Chapter 4 uses objective metrics: heavily depended-on core modules should expose clean abstractions, while modules nobody depends on shouldn't waste layers of abstract interfaces.",
    },
    keyPoints: [
      {
        zh: "传入耦合 Ca = 有多少别人依赖我；传出耦合 Ce = 我依赖了多少别人；不稳定性 I = Ce / (Ca + Ce)（0 表示极稳定，1 表示易变动）。",
        en: "Afferent Ca = who depends on me; Efferent Ce = who I depend on; Instability I = Ce / (Ca + Ce).",
      },
      {
        zh: "主序列距离 D = |A + I - 1|（A 是抽象度）：D 越接近 0 越健康。低 A + 低 I 会掉进“痛苦区（极难改）”；高 A + 高 I 会漂在“无用区（空壳设计）”。",
        en: "Distance D = |A + I - 1| (A = Abstractness): closer to 0 is healthier. Low A + Low I = Zone of Pain; High A + High I = Zone of Uselessness.",
      },
      {
        zh: "圈复杂度“赶羊式治理”：不要求一夜清零，只要设一个自动阈值，每次改动都把最复杂的函数往下赶一点。",
        en: "Cyclomatic Complexity 'Herding': set an automated ceiling and gradually lower it over time.",
      },
    ],
    workedExample: {
      title: {
        zh: "手算一眼看懂 Core Engine 为什么在痛苦区",
        en: "Worked Calculation: Why Core Engine Is in the Zone of Pain",
      },
      code: `Core Engine:  Ca = 3, Ce = 0  =>  I = 0 / 3 = 0.00  (very stable, many callers)
              Abstractness A = 0.08  (almost all concrete code!)
              Distance D = |0.08 + 0.00 - 1| = 0.92  --> ZONE OF PAIN!

Fix: Extract interfaces until A ≈ 0.80 => D = |0.80 + 0.00 - 1| = 0.20 (Healthy!)`,
      caption: {
        zh: "一会儿在实践里：先断掉循环边，再给 Core Engine 提抽象度、降圈复杂度，给 Ghost API 降抽象度！",
        en: "In practice: break the cycle, raise A & lower CC on Core Engine, and trim A on Ghost API.",
      },
    },
    figureId: "fig-4-6",
  },

  S07: {
    scenarioId: "S07",
    headline: {
      zh: "把架构图变成自动测试：ArchUnit、开源合规与无障碍",
      en: "Turning Architecture Rules Into Tests: ArchUnit, OSS Legality & A11y",
    },
    plainExplain: {
      zh: "墙上画的分层架构图从来挡不住赶工期的“抄近路”——比如界面层直接连数据库。ArchUnit 让你用几行代码把分层、包、类、继承、注解规则写成自动测试，谁抄近路构建就立刻报错。",
      en: "Architecture diagrams on a wiki never stop deadline shortcuts like UI calling Data directly. ArchUnit turns layer, package, class, inheritance, and annotation rules into executable unit tests that fail the build on violations.",
    },
    keyPoints: [
      {
        zh: "ArchUnit 五类常用检查：包依赖（Package）、类访问（Class）、继承关系（Inheritance）、注解规范（Annotation）与分层隔离（Layer）。",
        en: "5 ArchUnit checks: Package dependencies, Class access, Inheritance, Annotations, and Layered Architecture.",
      },
      {
        zh: "开箱即用工具（Turnkey Tools）：开源协议合规（OSS Legality，防止引入传染性协议导致法务风险）和无障碍（A11y）都可以直接插进 CI。",
        en: "Turnkey tools: automate Open-Source License scanning (OSS Legality) and Accessibility (A11y) right inside CI.",
      },
      {
        zh: "规范越早自动检查，团队越不用在 Code Review 里反复扯皮。",
        en: "Automating rules ends repetitive Code Review arguments about boundaries.",
      },
    ],
    workedExample: {
      title: {
        zh: "ArchUnit 分层检查真实代码",
        en: "Real ArchUnit Layered Architecture Rule",
      },
      code: `layeredArchitecture()
  .layer("UI").definedBy("..web..")
  .layer("Domain").definedBy("..domain..")
  .layer("Data").definedBy("..repo..")
  .whereLayer("UI").mayNotAccessAnyLayerExcept("Domain")
  .whereLayer("Data").mayOnlyBeAccessedByLayers("Domain");`,
      caption: {
        zh: "动手试试：移除 UI → Data 与 Infra → Domain 的越层依赖，再开启 ArchUnit、OSS 与 A11y 检查。",
        en: "Practice: remove the illegal layer-skipping edges and turn on ArchUnit, OSS & A11y checks.",
      },
    },
    figureId: "fig-4-14",
  },

  S08: {
    scenarioId: "S08",
    headline: {
      zh: "上线后怎么保证稳？— 金丝雀压测、关联 ID 与混沌工程",
      en: "Runtime Resiliency: Canary Load-Testing, Correlation IDs & Chaos",
    },
    plainExplain: {
      zh: "微服务拆开之后，代码静态检查再漂亮，线上依然可能丢消息、雪崩超时或单个节点宕机。这一节讲四类运维级适应度函数：持续可用性探测、金丝雀自动压测、关联 ID 消息追踪和混沌猴主动演练。",
      en: "In distributed microservices, clean code isn't enough — messages drop, sync chains stall, and nodes die. Four operational fitness functions keep live systems resilient: availability probes, canary load tests, correlation-ID tracing, and Chaos Engineering.",
    },
    keyPoints: [
      {
        zh: "金丝雀压测（Canary Load-Testing）：先放小比例流量进新版，同时自动压测确认延迟和自动扩缩容达标，再全量放开。",
        en: "Canary Load-Testing: route a slice of traffic to the new release and load-test auto-scaling before full rollout.",
      },
      {
        zh: "关联 ID（Correlation ID）：给每条业务流程贴上唯一追踪号，自动统计发出与收到的消息数，防止异步链路悄悄丢单。",
        en: "Correlation IDs track every message across hops so missing events are caught automatically.",
      },
      {
        zh: "同步调用链（Sync RPC）在 10× 流量下很容易串联超时；改成异步事件 + 混沌演练能大幅提升抗压韧性。",
        en: "Synchronous RPC chains amplify latency under 10x spikes; async events + Chaos Monkey harden fault tolerance.",
      },
    ],
    workedExample: {
      title: {
        zh: "关联 ID 消息可靠性检查示例",
        en: "Example: Correlation-ID Message Accounting Check",
      },
      code: `// Every request carries X-Correlation-ID across Gateway -> Payment -> Shipping
const sent = metrics.count("order.dispatched", { correlationId });
const acked = metrics.count("shipping.confirmed", { correlationId });
assert(acked === sent, "Message loss detected in orchestrated workflow!");`,
      caption: {
        zh: "动手试试：把同步链改为异步事件、调高金丝雀灰度比例，并开启四个运行期适应度函数。",
        en: "Practice: switch sync links to async events, set canary %, and arm the runtime fitness functions.",
      },
    },
    figureId: "fig-4-20",
  },

  S09: {
    scenarioId: "S09",
    headline: {
      zh: "每天发布 60 次还能大重构？— 保真度函数与清单式治理",
      en: "Restructuring at 60 Deploys/Day — Fidelity Checks & Checklist Governance",
    },
    plainExplain: {
      zh: "很多人觉得“重构就得停发新功能两周”。原书第 4 章分享了一个真实案例：团队一边每天部署 60 次，一边把底层架构整个换掉。秘诀是两件事：用保真度适应度函数实时对比新旧输出，并把治理做成帮助开发者的检查清单而不是卡人的大棒。",
      en: "Teams often think big refactoring requires a feature freeze. Chapter 4's famous case study restructured an entire architecture while deploying 60 times a day — using Fidelity Fitness Functions to compare old vs new outputs live and treating governance as a helpful checklist, not a stick.",
    },
    keyPoints: [
      {
        zh: "保真度适应度函数（Fidelity FF）：把同一份真实请求同时发给旧逻辑和新逻辑，自动比对结果是否一致，直到零差异再切流量。",
        en: "Fidelity Fitness Function: shadow-run legacy and new paths on the same inputs and verify identical responses before switching.",
      },
      {
        zh: "清单而非大棒（Checklist, Not a Stick）：人工审批委员会跟不上高频发布，轻量自动化清单能既快又稳。",
        en: "Checklist, Not a Stick: automated guardrails empower fast teams instead of policing them with manual gates.",
      },
      {
        zh: "企业平台抽象（Platform）把底层运维细节藏起来，让业务团队安心迭代。",
        en: "Shared platforms hide plumbing so product teams move fast safely.",
      },
    ],
    workedExample: {
      title: {
        zh: "保真度适应度函数（双跑比对）示例",
        en: "Example: Fidelity Fitness Function (Shadow Comparison)",
      },
      code: `async function handleRequest(req) {
  const legacyRes = await legacyPath(req);
  const newRes = await restructuredPath(req);   // shadow run in parallel
  if (!deepEqual(legacyRes.body, newRes.body)) {
    alertFidelityMismatch(req.id, legacyRes, newRes);
  }
  return legacyRes; // Flip to newRes once mismatch rate hits 0%
}`,
      caption: {
        zh: "动手试试：取消人工委员会改用自动清单、打开并行扇出，并开启保真度与金丝雀压测！",
        en: "Practice: switch from Manual Board to Checklist Governance, enable fan-out & Fidelity + Canary checks!",
      },
    },
    figureId: "fig-4-26",
  },

  S10: {
    scenarioId: "S10",
    headline: {
      zh: "同生性（Connascence）：一把衡量耦合轻重的标尺",
      en: "Connascence: A Clear Scale for Measuring How Tight Coupling Really Is",
    },
    plainExplain: {
      zh: "如果改了模块 A，模块 B 也必须跟着改才能保持正确，它们之间就存在“同生性（Connascence）”。耦合有轻有重：靠字段名对接（名称同生）最温和，而靠“必须按顺序调、时间不能差毫秒、共享内存值”（动态同生）最脆弱。",
      en: "Two components have Connascence when changing one forces a change in the other to stay correct. Static Name coupling is mild, while Dynamic coupling (Execution order, Timing, Shared Value/Identity) is brittle and expensive.",
    },
    keyPoints: [
      {
        zh: "强度阶梯（由弱到强）：名称(CoN) < 类型 < 含义 < 位置 < 算法 < 执行顺序 < 时序 < 值 < 身份(CoI)。",
        en: "Strength ladder (weak -> strong): Name < Type < Meaning < Position < Algorithm < Execution < Timing < Value < Identity.",
      },
      {
        zh: "局部性原则（Locality）：同一个模块内部允许稍强的同生性；一旦跨越限界上下文（Bounded Context）或服务边界，必须降级为最弱的名称同生！",
        en: "Locality rule: stronger connascence is okay inside one cohesive module, but across bounded contexts always refactor down to weak Name connascence.",
      },
      {
        zh: "重构方向：把“按参数位置/共享状态/严格时序”改成“具名字段 + 异步事件/CDC 契约”。",
        en: "Refactoring guide: replace positional/timing/shared-state coupling with named DTOs and loose CDC/async contracts.",
      },
    ],
    workedExample: {
      title: {
        zh: "一眼看懂：位置同生（强）→ 名称同生（弱）",
        en: "Before & After: Position Connascence -> Name Connascence",
      },
      code: `// Strong (Position + Timing): caller must remember exact arg order & call sync
charge(1042, 4990, "USD", true);

// Weak (Name + Async): self-describing event payload, order-independent
emit("OrderPaid", { orderId: 1042, amountCents: 4990, currency: "USD" });`,
      caption: {
        zh: "动手试试：点击跨上下文的粗连线，把它改成异步事件/CDC 并降低同生性强度！",
        en: "Practice: click the strong cross-context links to downgrade connascence & switch to async/CDC.",
      },
    },
    figureId: "fig-5-1",
  },

  S11: {
    scenarioId: "S11",
    headline: {
      zh: "什么是“架构量子（Architectural Quantum）”？",
      en: "What Is an Architectural Quantum — And Why Distributed Systems Collapse to 1",
    },
    plainExplain: {
      zh: "很多人把代码拆成了 10 个微服务，结果改一个小功能还是得 10 个服务一起停机发版——原因就是它们其实只有 1 个“架构量子”。只要共用一个数据库或紧耦合前端，系统就仍然是一个整体。",
      en: "Many teams split code into 10 microservices yet still have to deploy all 10 together — because they still only have 1 Architectural Quantum. One shared database or tightly coupled UI collapses independence back to a monolith.",
    },
    keyPoints: [
      {
        zh: "架构量子定义：具有独立可部署性、高功能内聚、高静态耦合边界的最小演化单元。",
        en: "An Architectural Quantum is an independently deployable artifact with high functional cohesion and high static coupling.",
      },
      {
        zh: "静态耦合杀手：共享数据库（Fig 5-9）、单体 UI（Fig 5-7）与易变共享库都会把多个服务合并成 1 个量子。",
        en: "Static coupling traps: shared databases (Fig 5-9) and monolithic UIs (Fig 5-7) fuse separate services into one quantum.",
      },
      {
        zh: "动态量子耦合三维（Fig 5-12）：通信（同步 vs 异步）、一致性（强一致 vs 最终一致）、协调（编排 vs 编舞）。",
        en: "Dynamic quantum coupling has 3 dimensions (Fig 5-12): Communication, Consistency, and Coordination.",
      },
    ],
    workedExample: {
      title: {
        zh: "为什么 4 个组件却只有 1 个量子？",
        en: "Why 4 Components Can Still Equal Just 1 Quantum",
      },
      code: `Before: [Search] --strict--> [Monolith] --shared_db--> [SharedDB] <--shared_db-- [Cart]
        => Connected static graph = 1 Quantum (must coordinate every release!)

After:  [Search Q1]  ~~CDC~~>  [Core Q2]  ~~Async~~>  [Cart Q3] (independent DB/events)
        => 3 Quanta (each team deploys & scales on its own schedule!)`,
      caption: {
        zh: "动手试试：拆掉共享数据库连接，并把服务拆分为 ≥ 3 个独立架构量子！",
        en: "Practice: decouple the shared database links and split components into >= 3 independent quanta!",
      },
    },
    figureId: "fig-5-9",
  },

  S12: {
    scenarioId: "S12",
    headline: {
      zh: "什么时候该复用？认识 Sidecar、Service Mesh 与 Data Mesh",
      en: "Smart Reuse: Sidecars, Service Mesh & Data Mesh Product Quanta",
    },
    plainExplain: {
      zh: "盲目复用业务代码反而会造出强耦合。原书给出一条黄金公式：有效复用 = 抽象 + 低易变性。监控、鉴权、加密这类几乎不变的运维能力适合用 Sidecar / Service Mesh 统一复用；分析数据则适合用 Data Mesh 独立成“数据产品量子”。",
      en: "Blindly reusing fast-changing business code breeds coupling. The book's formula: Effective Reuse = Abstraction + Low Volatility. Stable operational plumbing belongs in Sidecars & Service Mesh; analytical data belongs in independent Data Mesh product quanta.",
    },
    keyPoints: [
      {
        zh: "正交运维耦合：把日志、熔断、mTLS 加密放进 Sidecar 边车代理，再由 Service Mesh 统一连网，业务代码保持干净。",
        en: "Orthogonal operational coupling: move telemetry, retries, and mTLS into Sidecars managed by a Service Mesh.",
      },
      {
        zh: "正交数据耦合（Data Mesh）：别让报表/分析团队直接查业务核心表！把分析数据封装成有独立契约与所有权的“数据产品量子”。",
        en: "Orthogonal data coupling (Data Mesh): stop letting analytics query operational tables directly — expose versioned Data Product Quanta.",
      },
      {
        zh: "越容易变化的业务逻辑，越应该隔离在独立量子内而不是塞进公共库。",
        en: "Keep volatile domain logic isolated inside its own quantum rather than a shared library.",
      },
    ],
    workedExample: {
      title: {
        zh: "Data Product Quantum 契约结构（Fig 5-21）",
        en: "Data Product Quantum Output Port Example (Fig 5-21)",
      },
      code: `dataProduct: "order-analytics-v2"
ownerTeam: "Checkout Domain Squad"
outputPort: "kafka://events.orders.completed"
fitnessFunctions:
  - freshnessMinutes <= 5
  - schemaCompatibility: BACKWARD_COMPATIBLE`,
      caption: {
        zh: "动手试试：给微服务开启 Sidecar/Mesh，并在【数据 & 组织】中将共享库切换为 Data Mesh！",
        en: "Practice: enable Sidecar/Mesh on services and switch data sharing to Data Mesh in Data & Org!",
      },
    },
    figureId: "fig-5-21",
  },

  S13: {
    scenarioId: "S13",
    headline: {
      zh: "零停机改数据库表结构：Expand → Migrate → Contract",
      en: "Zero-Downtime Schema Evolution: Expand -> Migrate -> Contract",
    },
    plainExplain: {
      zh: "代码可以随时发版，但数据库里有真实存量数据，直接改列名或拆表会让旧代码立刻崩溃。演化式数据库用“三步过渡法（Expand/Contract）”让新旧结构同时生效一段时间，等所有服务都切完再删旧列。",
      en: "Code is easy to redeploy, but databases hold live state — renaming a column breaks running services instantly. Expand/Contract evolves schemas safely in 3 steps so old and new versions coexist until migration completes.",
    },
    keyPoints: [
      {
        zh: "① Expand（扩展）：只新增新表/新列，绝不删改旧结构；新旧结构并存。",
        en: "1. Expand: add the new table/column alongside the old one — zero breakage.",
      },
      {
        zh: "② Migrate（迁移）：开启双写与历史数据回填，让新旧路由服务都跑通，同时用保真度检查校验数据一致。",
        en: "2. Migrate: dual-write & backfill data while old and new services coexist; verify fidelity.",
      },
      {
        zh: "③ Contract（收缩）：确认所有调用方已迁完后，安全下线旧表/旧列；同时移除脆弱的两阶段提交（2PC）分布式锁！",
        en: "3. Contract: drop legacy columns/shared DB links once callers finish migrating, and eliminate brittle 2PC locks!",
      },
    ],
    workedExample: {
      title: {
        zh: "PenultimateWidgets 路由表 Expand/Contract 三步 SQL",
        en: "3-Step SQL: Expand / Migrate / Contract",
      },
      code: `-- 1. EXPAND: add new column while keeping legacy column alive
ALTER TABLE routes ADD COLUMN route_v2_json TEXT;

-- 2. MIGRATE: app writes both route_v1 & route_v2_json; backfill old rows
UPDATE routes SET route_v2_json = to_v2(route_v1) WHERE route_v2_json IS NULL;

-- 3. CONTRACT: once all services read route_v2_json, safely remove old column
ALTER TABLE routes DROP COLUMN route_v1;`,
      caption: {
        zh: "动手试试：在【数据 & 组织】依次点击 EXPAND → MIGRATE → CONTRACT，移除 2PC 并开启保真度检查。",
        en: "Practice: step EXPAND -> MIGRATE -> CONTRACT in Data & Org, remove 2PC & enable Fidelity FF.",
      },
    },
    figureId: "fig-6-2",
  },

  S14: {
    scenarioId: "S14",
    headline: {
      zh: "把藏在数据库里的逻辑搬出来：剥离触发器与迈向多模存储",
      en: "From Native DB Constraints to Fitness Functions & Polyglot Storage",
    },
    plainExplain: {
      zh: "许多老系统把业务规则偷偷藏在数据库触发器、存储过程和跨模块外键里。这让代码看不出全貌，也让你永远无法把商品目录迁到文档库或把推荐迁到图数据库。把这些约束搬到服务层 + 事件适应度函数里，数据存储才能自由演化。",
      en: "Legacy systems hide business logic inside DB triggers, stored procedures, and cross-domain foreign keys. Moving those rules into services and event-driven fitness functions frees each domain to choose the best database (document, graph, key-value).",
    },
    keyPoints: [
      {
        zh: "剥离触发器与存储过程：让业务逻辑回到可版本控制、可单元测试的服务代码中。",
        en: "Extract triggers & stored procedures into testable, versioned service code.",
      },
      {
        zh: "参照完整性转向事件适应度函数：跨服务不再用数据库硬外键，而是靠异步事件同步 + 定时完整性校验检查孤儿数据。",
        en: "Replace cross-service foreign keys with event synchronization + periodic referential-integrity fitness checks.",
      },
      {
        zh: "多模存储（Polyglot Persistence）：商品用文档库、推荐用图库，不再拿一个关系库硬扛所有场景。",
        en: "Polyglot Persistence lets each service pick relational, document, or graph storage based on its access pattern.",
      },
    ],
    workedExample: {
      title: {
        zh: "用事件 + 适应度函数替代隐蔽数据库触发器",
        en: "Replacing a Hidden SQL Trigger with Explicit Events + Fitness Check",
      },
      code: `// Instead of a hidden SQL TRIGGER mutating another service's table:
onEvent("CatalogItemDeleted", async ({ itemId }) => {
  await graphRecsStore.removeNode(itemId);
});

// Temporal fitness function catches any rare orphan references:
assert(await countOrphanRecommendations() === 0);`,
      caption: {
        zh: "动手试试：在【数据 & 组织】剥离触发器、启用事件参照完整性、切换多模存储并完成 Contract！",
        en: "Practice: extract triggers, enable Event RI + Polyglot storage & finish Contract in Data & Org!",
      },
    },
    figureId: "fig-6-7",
  },

  S15: {
    scenarioId: "S15",
    headline: {
      zh: "拆单体与迁移原则：有时候“适度复制”比“强行复用”更好",
      en: "Migration Principles: Why Duplicating Volatile Code Can Beat Sharing a JAR",
    },
    plainExplain: {
      zh: "改造老单体时，大家最爱把两处相似代码抽成一个公共 JAR/包。但如果这个公共包天天变，它反而成了把所有服务重新绑死的耦合点！同时遇到改不了源码的商用软件（COTS），要用防腐层把它包起来。",
      en: "When splitting a monolith, teams instinctively extract shared helpers into a common library. If that library changes frequently, it re-couples every service! And when stuck with rigid Commercial Off-The-Shelf (COTS) software, isolate it behind an Anticorruption Layer.",
    },
    keyPoints: [
      {
        zh: "演化五大原则：最后责任时刻（Last Responsible Moment）、面向演化设计、波斯特尔法则（宽进严出）、面向可测试性、尊重康威定律。",
        en: "5 Principles: Last Responsible Moment, Design for Evolvability, Postel's Law, Testability, and Conway's Law.",
      },
      {
        zh: "拆共享依赖（Fig 7-7/7-8）：高易变的共享代码宁可每个服务各复制一份，也不要强行共享造成连带发布。",
        en: "Shared dependency trade-off (Fig 7-7/7-8): duplicating small volatile helpers avoids coupling deployment cycles.",
      },
      {
        zh: "消除无谓差异（Remove Needless Variability）：统一构建与环境配置，别养“只能手工伺候的雪花服务器”。",
        en: "Remove Needless Variability: standardize environments to avoid fragile snowflake servers.",
      },
    ],
    workedExample: {
      title: {
        zh: "波斯特尔法则（Postel's Law）+ 隔离 COTS",
        en: "Postel's Law + Wrapping a Rigid COTS System",
      },
      code: `// Postel's Law: be liberal in what you accept, conservative in what you send
// Wrap COTS behind an Anticorruption Layer so ERP upgrades never leak into core domain
class ErpOrderAdapter implements DomainOrderPort {
  translate(cotsXml) { return { orderId: cotsXml.ID, total: Number(cotsXml.AMT) }; }
}`,
      caption: {
        zh: "动手试试：拆出独立量子、给 COTS 加上防腐层（ACL）、开启消除环境差异与包依赖检查！",
        en: "Practice: split quanta, add an ACL to COTS, remove variability & enable package rules!",
      },
    },
    figureId: "fig-7-8",
  },

  S16: {
    scenarioId: "S16",
    headline: {
      zh: "保护演进自由的三件法宝：防腐层、可弃架构与内部版本化",
      en: "3 Practical Guidelines: ACLs, Sacrificial Architectures & Internal Versioning",
    },
    plainExplain: {
      zh: "“库是你调用它，框架是它调用你。”重型框架一旦大版本升级，往往把你的业务代码冲得七零八落。另外，探索未知市场时别一上来就建百年大厦——故意做一套验证完就扔的“可弃架构”（就像早期 Twitter），反而更聪明。",
      en: "You call a library, but a framework calls you — so major framework upgrades can shatter your core domain. And when testing an unproven market, intentionally building a disposable 'Sacrificial Architecture' (like early Twitter) beats over-engineering.",
    },
    keyPoints: [
      {
        zh: "防腐层（Anticorruption Layer）：在核心领域与外部重型框架之间加一层薄薄的翻译适配器，框架换代只改适配器。",
        en: "Anticorruption Layer (ACL): translate external framework types at the boundary so upgrades stay localized.",
      },
      {
        zh: "可弃架构（Sacrificial Architecture，Fig 7-9）：为了快速验证市场而特意设计成将来会被推倒重写的 MVP。",
        en: "Sacrificial Architecture (Fig 7-9): an MVP deliberately built to prove market fit and then be replaced cleanly.",
      },
      {
        zh: "服务内部版本化（Fig 7-10~7-12）：PenultimateWidgets 评分服务先在内部同时兼容旧星级与新点赞，平滑完成过渡。",
        en: "Internal Versioning (Fig 7-10..7-12): handle old and new formats inside the service during transition.",
      },
    ],
    workedExample: {
      title: {
        zh: "评分服务内部双态演进（Fig 7-11）",
        en: "Internal Dual-State Transition in StarRating (Fig 7-11)",
      },
      code: `function recordRating(payload) {
  if (payload.type === "stars") return saveLegacyStars(payload.value);
  return saveMultiDimRating(payload.dimensions); // Both coexist inside one service!
}`,
      caption: {
        zh: "动手试试：开启内部版本化、给外部重型框架加防腐层、标记 MVP 为可弃架构，并启用契约与合规检查。",
        en: "Practice: enable Internal Versioning, add ACL to the framework, mark MVP Sacrificial & turn on checks.",
      },
    },
    figureId: "fig-7-11",
  },

  S17: {
    scenarioId: "S17",
    headline: {
      zh: "避开四大技术反模式：Vendor King、最后 10%、漏水抽象与 RDD",
      en: "4 Technical Antipatterns: Vendor King, Last 10% Trap, Leaky Abstractions & RDD",
    },
    plainExplain: {
      zh: "很多团队不是输在写不出代码，而是踩中了看似省事的“捷径陷阱”：前 90% 用低代码拖拉拽爽翻天，最后 10% 核心业务死活实现不了；或者把全公司绑死在一家供应商（Vendor King）身上失去议价和演化能力。",
      en: "Many architectures stall because of tempting shortcuts: low-code tools breeze through the first 90% then hit a brick wall on the last 10%, or a single Vendor King locks you in with no exit door.",
    },
    keyPoints: [
      {
        zh: "最后 10% 陷阱（Last 10% Trap）：低代码/无代码做标准表单很快，但关键差异化需求往往无法定制，最终被迫推倒重写。",
        en: "Last 10% Trap: low-code tools speed up generic screens but block the critical last 10% of custom business value.",
      },
      {
        zh: "Vendor King（供应商锁定）与漏水抽象（Leaky Abstraction）：把商业套件当成核心架构中枢，底层一旦涨价或变动就会穿透全栈。",
        en: "Vendor King & Leaky Abstractions: letting a vendor dictate core architecture destroys reversibility.",
      },
      {
        zh: "简历驱动开发（Resume-Driven Development, RDD）：不是业务需要，而是为了给简历镀金引入一堆复杂新技术，徒增认知负荷。",
        en: "Resume-Driven Development (RDD): adding hype tech to pad resumes bloats complexity with zero business gain.",
      },
    ],
    workedExample: {
      title: {
        zh: "反模式自检清单（Ch8）",
        en: "Chapter 8 Technical Antipattern Checklist",
      },
      code: `1. Last 10% Trap      -> Keep core differentiating logic in real, testable code
2. Vendor King        -> Isolate vendor tools behind an Anticorruption Layer (ACL)
3. Leaky Abstraction  -> Don't hide volatile lower layers under brittle magic wrappers
4. Resume-Driven Dev  -> Adopt new tech only when an objective fitness metric improves`,
      caption: {
        zh: "动手试试：点击四个染有反模式的组件逐一消除，加上防腐层并开启依赖合规检查！",
        en: "Practice: click all 4 antipattern components to remove them, add ACLs & enable OSS/CC checks!",
      },
    },
    figureId: "fig-8-2",
  },

  S18: {
    scenarioId: "S18",
    headline: {
      zh: "治理过头也是灾难：学会“恰到好处”的治理与远离核心库报表",
      en: "'Just Enough' Governance — And Why Reporting Never Belongs on Core DBs",
    },
    plainExplain: {
      zh: "有些大公司为了“不出事故”，建了层层签字的架构委员会，结果发一次版要等两个月——等上线时市场早变了。还有些团队图省事，让 BI 报表直接查线上交易主库，一到月底出报表就把用户下单拖垮。",
      en: "Heavy Change Advisory Boards try to prevent bugs by requiring weeks of sign-offs — killing release velocity. Equally harmful is running heavy BI reports directly against the live System of Record database.",
    },
    keyPoints: [
      {
        zh: "“恰到好处”的治理（Just Enough Governance）：能自动化的规则全放进流水线清单，人工审批降到最低，守住发布速度（Cycle Time）。",
        en: "'Just Enough' Governance: automate standard guardrails as lightweight CI checklists to keep Cycle Time fast.",
      },
      {
        zh: "绝不在核心记录系统上直接跑报表（Reporting Atop System of Record）：通过异步事件把数据同步到独立读库或数据产品再做报表。",
        en: "Never run BI atop the System of Record — replicate asynchronously to a dedicated reporting store.",
      },
      {
        zh: "警惕无节制的大客户定制分支与动辄三五年的僵化规划周期——用高频小步演进取代拍脑袋长远规划。",
        en: "Avoid per-client custom forks and rigid multi-year plans; evolve via fast, validated increments.",
      },
    ],
    workedExample: {
      title: {
        zh: "把报表从核心交易库剥离的正确架构",
        en: "Decoupling Reporting from the System of Record",
      },
      code: `// BAD: heavy SELECT GROUP BY joins lock live checkout rows
[BI Reporting] --shared_db--> [Live Checkout System of Record]

// GOOD: async events feed an isolated read-optimized analytics store
[Checkout Service] --async_event--> [Read Replica / Data Product] <-- [BI Reporting]`,
      caption: {
        zh: "动手试试：取消人工评审板、把手动规则改自动、消除两个商业反模式并拆掉共享库！",
        en: "Practice: switch to Checklist Governance, automate the manual rule, remove both antipatterns & decouple DB!",
      },
    },
    figureId: "fig-4-26",
  },

  S19: {
    scenarioId: "S19",
    headline: {
      zh: "康威定律与逆康威运动：组织怎么分，系统就长什么样",
      en: "Conway's Law & The Inverse Conway Maneuver",
    },
    plainExplain: {
      zh: "康威定律说：软件架构最终一定会变成公司沟通结构的镜像。如果你把工程师按“前端组、后端组、DBA 组”分开坐，就算嘴上说做微服务，最后也会因为天天跨组提工单而长出强耦合架构！",
      en: "Conway's Law observes that software mirrors your organization's communication structure. If you organize into separate UI, Backend, and DBA silos, even a 'microservices' system will grow rigid cross-team coupling.",
    },
    keyPoints: [
      {
        zh: "逆康威运动（Inverse Conway Maneuver，Fig 9-3）：先按业务能力组建跨职能小团队（含前端+后端+数据+测试），让健康组织自然长出独立架构量子。",
        en: "Inverse Conway Maneuver (Fig 9-3): design cross-functional business-capability teams first so independent quanta emerge naturally.",
      },
      {
        zh: "两张披萨团队（Two-Pizza Teams，≤ 9 人，Fig 9-4）：沟通链路是 N×(N-1)/2，18 人团队有 153 条沟通线，7 人小队只有 21 条！",
        en: "Two-Pizza size (<= 9 people, Fig 9-4): communication links scale as N*(N-1)/2 — 153 links for 18 people vs just 21 for 7!",
      },
      {
        zh: "产品思维替代项目思维：项目做完就解散没人管技术债；产品团队长期负责一个业务能力的持续演进。",
        en: "Product over Project: permanent product teams care about long-term evolvability instead of throwing code over the wall.",
      },
    ],
    workedExample: {
      title: {
        zh: "算一笔账：团队人数与沟通链路爆炸（Fig 9-4）",
        en: "The Math of Team Communication Overhead (Fig 9-4)",
      },
      code: `Communication channels = N * (N - 1) / 2
  18-person silo team  =>  18 * 17 / 2 = 153 channels  (high cognitive load!)
   7-person squad      =>   7 *  6 / 2 =  21 channels  (fast, focused ownership!)`,
      caption: {
        zh: "动手试试：去【数据 & 组织】切换为跨职能业务能力团队、人数调到 ≤ 9、预算改持续产品制！",
        en: "Practice: in Data & Org, adopt Cross-Functional Teams, shrink size <= 9 & switch to Product funding!",
      },
    },
    figureId: "fig-9-3",
  },

  S20: {
    scenarioId: "S20",
    headline: {
      zh: "怎样说服 CFO？把适应度函数当成科学实验工具",
      en: "Winning Over the CFO: Fitness Functions as Experimental Media",
    },
    plainExplain: {
      zh: "CFO 最关心成本：“拆这么多独立量子是不是在烧钱？”（Fig 9-5）。与其在会议室里空口争论，不如把适应度函数当成科学实验——用客观数据验证 UDP 吞吐、并发极限、安全依赖和重构保真度，用交付周期缩短带来的商业回报说话。",
      en: "CFOs rightly ask whether more architectural quanta raise infrastructure cost (Fig 9-5). Instead of debating opinions, use fitness functions as scientific experiments to prove throughput, security, and faster Cycle Time with hard numbers.",
    },
    keyPoints: [
      {
        zh: "项目预算 vs 产品预算：年度项目制逼着大家在截止日前拼命凑合；持续产品制允许团队边交付边小步演化。",
        en: "Project vs Product budgeting: continuous product funding rewards sustainable evolution over end-of-year hacks.",
      },
      {
        zh: "假设驱动开发（Hypothesis-Driven Development）：把每个架构设想写成可测指标（例如“UDP 方案丢包 < 0.01% 且吞吐翻倍”）。",
        en: "Hypothesis-Driven Development turns architectural debates into measurable experiments.",
      },
      {
        zh: "原书四大实验案例：UDP 通信监控、CI 安全依赖扫描、并发压力验证、等价响应保真度验证。",
        en: "4 Book Experiment Case Studies: UDP monitoring, CI security scanning, concurrency probing & fidelity checks.",
      },
    ],
    workedExample: {
      title: {
        zh: "把架构争论写成客观实验（Fig 9-7 & 9-9）",
        en: "Turning an Architecture Debate Into a Fitness Experiment",
      },
      code: `// Hypothesis: Async UDP pipeline handles 10,000 events/s with < 0.01% loss
const result = await runConcurrencyExperiment({ rps: 10_000, durationSec: 60 });
assert(result.packetLossRate < 0.0001 && result.p99Ms < 50);`,
      caption: {
        zh: "动手试试：开启实验文化与持续产品制预算，并点亮四个实验媒介适应度函数！",
        en: "Practice: enable Experimentation Culture + Continuous Product funding, and turn on all 4 experimental checks!",
      },
    },
    figureId: "fig-9-5",
  },

  S21: {
    scenarioId: "S21",
    headline: {
      zh: "企业级落地：分钟级阻断零日漏洞 + 从老架构雕刻限界上下文",
      en: "Enterprise Practice: Zero-Day CVE Gates & Carving Out Bounded Contexts",
    },
    plainExplain: {
      zh: "大企业落地演化架构不需要一夜推翻重来。原书第 9 章给出两条最见效的切入路：一是用全企业级适应度函数应对突发零日安全漏洞（Zero-Day CVE）；二是从庞大老系统里挑出价值最高或最容易拆的一块限界上下文，逐步“雕刻”独立。",
      en: "Enterprises don't need a risky big-bang rewrite. Chapter 9 highlights two high-leverage moves: deploy enterprise-wide fitness gates to halt Zero-Day CVEs in minutes, and gradually carve high-value Bounded Contexts out of legacy layers.",
    },
    keyPoints: [
      {
        zh: "零日漏洞案例（Zero-Day CVE）：把漏洞扫描写进所有流水线共享的适应度函数，新爆发高危 CVE 时几分钟内全公司自动拦截受感染构建。",
        en: "Zero-Day Case Study: shared enterprise pipeline fitness gates block vulnerable transitive dependencies company-wide in minutes.",
      },
      {
        zh: "雕刻限界上下文（Fig 9-11~9-14）：先在老层状架构里划清一个核心业务域边界，再拆分独立量子并用 Expand/Contract 解耦它的数据库。",
        en: "Carving Bounded Contexts (Fig 9-11..9-14): isolate one high-value domain inside legacy layers, then extract its quantum and database.",
      },
      {
        zh: "从哪里起步？优先选“低垂果实”或“最高商业价值”模块，先把测试与自动化基础设施搭起来。",
        en: "Where to start: pick low-hanging fruit or highest business value first, backed by automated testing and CI.",
      },
    ],
    workedExample: {
      title: {
        zh: "企业级零日漏洞适应度门禁示例",
        en: "Example: Enterprise-Wide Zero-Day Fitness Gate",
      },
      code: `// Shared CI template inherited by every team across PenultimateWidgets
step("Enterprise Zero-Day Security Fitness Check") {
  sh("dependency-check --failOnCVSS 8 --blocklist cve-2026-zeroday.json")
}`,
      caption: {
        zh: "动手试试：开启零日漏洞扫描、把嵌入的核心域拆成独立量子，并把数据库收缩至 CONTRACT！",
        en: "Practice: enable Zero-Day CVE scanner, split the embedded context into its own quantum & Contract the DB!",
      },
    },
    figureId: "fig-9-14",
  },

  S22: {
    scenarioId: "S22",
    headline: {
      zh: "终章智慧：AI 适应度函数，以及“什么时候不该做演化架构”",
      en: "Final Wisdom: AI Fitness Functions — And When NOT to Build Evolutionary Architecture",
    },
    plainExplain: {
      zh: "学完前 21 关，最后一层高阶修养是保持理性：演化架构不是万能银弹！如果眼前是一个毫无边界的“大泥球（Big Ball of Mud）”、准备用完就扔的验证性 MVP、或者一年后就要关停的业务，盲目强推演化架构反而是浪费钱。",
      en: "The highest mark of an architect is knowing when NOT to use a pattern. Evolutionary architecture is not a silver bullet — you can't evolve an untangled Big Ball of Mud directly, nor should you invest in evolvability for a throwaway MVP or sunsetting product.",
    },
    keyPoints: [
      {
        zh: "未来方向：AI 适应度函数（基于异常检测持续发现隐性退化）与生成式测试（Generative Testing 自动构造极端边界输入）。",
        en: "Future state: AI-powered anomaly fitness functions and Generative Testing exploring unforeseen edge cases.",
      },
      {
        zh: "何时值得投入演化架构：追求规模扩张、缩短交付周期（Cycle Time）、在量子级隔离不同架构特性。",
        en: "When to invest: scaling businesses where Cycle Time is a competitive metric and different domains need distinct traits.",
      },
      {
        zh: "何时不该直接演化：① 不可演化的大泥球（须先拆或重写）；② 单一极端特性压倒一切；③ 战略性可弃架构；④ 短期计划关停的业务。",
        en: "When NOT to evolve: (1) Big Ball of Mud (break/rewrite first), (2) one extreme trait dominates all others, (3) sacrificial MVP, (4) closing soon.",
      },
    ],
    workedExample: {
      title: {
        zh: "架构师终极决策树（Why / Why Not）",
        en: "Architect's Why / Why Not Decision Tree",
      },
      code: `if (closingBusinessSoon || shortLivedMvp) -> Use Sacrificial Architecture
else if (isBigBallOfMud)                  -> Break/Purge Mud FIRST, then evolve
else                                      -> Build Quanta + Automated + AI Fitness Functions!`,
      caption: {
        zh: "终极综合演练：消除大泥球反模式、断环、拆出 3+ 量子、移除 2PC/共享库、配齐 AI+安全适应度函数并切换逆康威产品团队！",
        en: "Final challenge: purge Big Ball of Mud, break cycles, form 3+ quanta, finish DB & Inverse Conway, and arm AI + Security checks!",
      },
    },
    figureId: "fig-9-10",
  },

  SANDBOX: {
    scenarioId: "SANDBOX",
    headline: {
      zh: "全解锁自由实验台：亲手验证没有银弹的架构权衡",
      en: "Master Sandbox: Experiment Freely With Real Architectural Trade-Offs",
    },
    plainExplain: {
      zh: "这里没有固定题目或通关限制。你可以任意制造循环依赖、切回人工审批委员会看看发布速度掉多少、把团队调成 20 人看沟通成本怎么飙升，亲眼验证书里每条规律背后的因果关系。",
      en: "No fixed puzzle here. Deliberately add a cycle, turn on a Manual Review Board to watch Cycle Time plummet, or drag team size to 20 to see Conway drag spike — verify every rule from the book firsthand.",
    },
    keyPoints: [
      {
        zh: "试着把治理模式从“自动化清单”改成“人工评审委员会”，观察六维雷达上发布速度的变化。",
        en: "Toggle Governance to Manual Review Board and watch Cycle Time drop on the 6D radar.",
      },
      {
        zh: "试着把跨职能团队改回职能孤岛，观察康威错位度与心智预算指标的变化。",
        en: "Switch teams back to Functional Silos and watch Conway Misalignment spike.",
      },
      {
        zh: "所有 5 个阶段的工具和 18 个适应度函数均已解锁，按 V 随时切换 3D / 2D 视图。",
        en: "All tools and all 18 fitness functions are unlocked; press V anytime to switch 3D / 2D.",
      },
    ],
    workedExample: {
      title: {
        zh: "推荐自由实验",
        en: "Suggested Experiments",
      },
      code: `Experiment A: Enable Manual Board -> Observe Cycle Time penalty (-24)
Experiment B: Set Team Size = 20  -> Observe Comm Links jump to 190
Experiment C: Prune / Split nodes -> Watch Architectural Quanta recompute live`,
      caption: {
        zh: "随时点击开始自由实验，或者切回任意关卡继续学习。",
        en: "Click below to experiment freely, or pick any scenario above to learn step by step.",
      },
    },
    figureId: "fig-2-5",
  },
};

export function getLessonForScenario(scenarioId: string): ScenarioLesson {
  return LESSONS[scenarioId] || LESSONS.S01;
}
