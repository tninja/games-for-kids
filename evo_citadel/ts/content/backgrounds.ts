// Plain-language bilingual background storytelling for every chapter (CH1..CH9 + SANDBOX).
// Clearly explains three essential foundations BEFORE asking the player to make changes:
//   1. Who the Architect is & what architecture means at this stage
//   2. The concrete real-world business & engineering problem this year
//   3. How this connects to long-term Software Evolution across the 10-year arc

import type { BilingualText } from "../types";

export interface ChapterBackground {
  chapterId: string;
  architectRole: BilingualText;
  problemStory: BilingualText;
  evolutionIdea: BilingualText;
}

export const CHAPTER_BACKGROUNDS: Record<string, ChapterBackground> = {
  CH1: {
    chapterId: "CH1",
    architectRole: {
      zh: "你是电商创业公司 PenultimateWidgets 的首席软件架构师。工程师负责把单个功能写出来，而架构师的工作是“画好模块边界、装好自动检查护栏”，确保公司未来十年不断招人、不断加功能时，整套系统不会越改越乱。",
      en: "You are the Chief Software Architect of PenultimateWidgets. Developers build features; your job is designing module boundaries and automated guardrails so the system can keep growing for ten years without collapsing into a mess.",
    },
    problemStory: {
      zh: "2016 年网站刚上线，原本结构很简单：商品目录、星级评分、主数据库。上周为了赶上线促销，开发同学图省事，让「星级评分」反向引用了「商品目录」，形成了双向循环依赖（A 依赖 B，B 又依赖 A）。结果改一个小字段就会互相报错，谁都不敢轻易发版。",
      en: "In 2016 your startup site began cleanly with Catalog, Star Ratings, and a Primary DB. Last week, under deadline pressure, someone made Ratings import Catalog back — creating a cyclic dependency where neither module can change safely alone.",
    },
    evolutionIdea: {
      zh: "“演化式架构”不是一开始就预测未来十年并设计出一座永不改变的建筑，而是让系统能像生命一样一小步一小步持续演进——同时用「适应度函数（自动检查测试）」挡住坏的变化，防止架构悄悄退化。",
      en: "Evolutionary Architecture doesn't try to predict the next ten years up front. Instead, it supports small, safe increments guided by automated Fitness Functions that stop architectural decay before it spreads.",
    },
  },

  CH2: {
    chapterId: "CH2",
    architectRole: {
      zh: "进入第 2 年，你不再只管两三个文件——作为架构师，你需要建立一套“自动体检体系”，决定哪些问题在写代码时立刻拦截，哪些问题必须在线上 24 小时持续监控。",
      en: "In Year 2, your role grows from fixing one cycle to designing an automated health system: deciding what gets checked on every code commit versus what must be monitored nonstop in production.",
    },
    problemStory: {
      zh: "2017 年销量翻倍，公司新招了一组人开发「订单」和「计费」。因为缺乏自动化规范，两个新服务不仅互相形成循环依赖、绕过编排直接私下调用，每次发版前还要靠架构师人工排查，发布越来越慢，促销时还差点宕机。",
      en: "Sales doubled in 2017 and new teams added Orders and Billing. Without automated rules, those services formed a new cycle and talked behind the orchestrator's back — while manual pre-release reviews slowed shipping to a crawl.",
    },
    evolutionIdea: {
      zh: "演化离不开“多维平衡”：只顾着加安全检查可能会拖慢速度，只靠人工审查会卡死迭代。用自动化的「触发式检查 + 持续式探针」组合，才能一边高速增长一边守住稳定性与安全。",
      en: "Real evolution balances multiple dimensions at once. Pairing automated build-time checks with continual runtime probes protects uptime and security without turning architects into manual bottlenecks.",
    },
  },

  CH3: {
    chapterId: "CH3",
    architectRole: {
      zh: "随着团队变多，架构师的核心任务变成“让不同团队能各自独立发版，谁也不耽误谁”。你需要把人工审批流程升级成一条快速、可靠的自动化部署流水线。",
      en: "With multiple teams working at once, your job as architect is enabling independent releases — replacing slow human sign-off meetings with fast, trustworthy automated deployment pipelines.",
    },
    problemStory: {
      zh: "2018 年公司新增了「客户 Web 门户」和「账单发票服务」，都要调用你 2016 年的评分服务和 2017 年的计费服务。现在业务要把整星评分升级为半星评分，但接口签的是僵化死契约，再加上高管设了人工评审委员会，改一个字段要等全公司一起停机发布！",
      en: "In 2018, Web Portal and Invoicing plugged into your 2016 Ratings and 2017 Billing services. Upgrading to half-star ratings broke strict contracts, and a new Manual Review Board froze releases across the whole company.",
    },
    evolutionIdea: {
      zh: "真正可演化的系统靠两件事实现零停机升级：① 让新旧版本并存过渡，用「消费者驱动契约（CDC）」自动保护调用方；② 让部署流水线并行扇出跑检查，既安全又飞快。",
      en: "Incremental evolution rests on two pillars: side-by-side version coexistence guarded by Consumer-Driven Contracts (CDC), and fanned-out pipelines running automated checks in parallel.",
    },
  },

  CH4: {
    chapterId: "CH4",
    architectRole: {
      zh: "到了第 4 年，你已经不可能逐行看代码了。架构师要学会“用客观数据与可执行规则做治理”——把口头规范变成每次提交都会自动运行的指标和 ArchUnit 测试。",
      en: "By Year 4, no architect can review every pull request by hand. You must shift to automated governance — turning verbal guidelines into objective coupling metrics and executable ArchUnit rules.",
    },
    problemStory: {
      zh: "2019 年系统已经每天发布 60 次！回头一看，你 2016 年建的「商品目录」因为三年不断塞逻辑，圈复杂度飙到 32、毫无接口抽象，掉进了极难修改的“痛苦区”；新招的人还写了一个没人用的空壳库，甚至让 Web 页面直接连了数据库！",
      en: "In 2019 your empire ships 60 times a day — but 3 years of feature pressure turned your 2016 Catalog into a brittle, high-complexity Zone of Pain (CC=32), while hurried devs bypassed layers to query the DB directly!",
    },
    evolutionIdea: {
      zh: "高速迭代和保持整洁并不矛盾：用 Ca/Ce 主序列距离发现僵化代码，用 ArchUnit 封死越层捷径，再用「保真度双跑对比 + 金丝雀压测」，就能一边每天发版 60 次一边把底层结构翻新。",
      en: "Speed and structural rigor reinforce each other: Ca/Ce metrics spot calcifying code, ArchUnit blocks layer shortcuts, and Fidelity shadow-checks let you restructure mid-flight at 60 deploys/day.",
    },
  },

  CH5: {
    chapterId: "CH5",
    architectRole: {
      zh: "工具和流水线建好后，架构师要回头审视“系统的物理骨架”：哪些模块其实被悄悄绑成了一块大石头？怎么切分边界才能让不同业务各自独立演进？",
      en: "With pipelines humming, an architect must inspect the system's physical structure: which services are secretly welded together, and how do we carve clean boundaries so domains evolve independently?",
    },
    problemStory: {
      zh: "2020 年公司上线了「数据分析中心」，图省事直接连进了你 2016 年建的主数据库；订单服务也共用了同一张表，跨服务还绑着严格的同步调用。表面上看有 10 个模块，实际上改一张表全公司都得一起发版——架构量子数塌缩成了孤零零的 1 个！",
      en: "In 2020, Analytics and Orders both tapped directly into your 2016 Primary DB while services used tight synchronous calls. You look distributed, yet changing one table forces everyone to redeploy together!",
    },
    evolutionIdea: {
      zh: "架构演化的最小独立单位叫「架构量子（Architectural Quantum）」。削弱跨服务同生性、拆出独立量子，并把公共运维放进 Sidecar/Service Mesh、把分析数据独立成 Data Mesh，系统才真正长出独立演进的骨骼。",
      en: "The smallest independently evolvable unit is an Architectural Quantum. Weakening cross-context connascence, splitting quanta, and decoupling operations/data via Service Mesh & Data Mesh unlocks true autonomy.",
    },
  },

  CH6: {
    chapterId: "CH6",
    architectRole: {
      zh: "代码改坏了可以回滚，但数据库里存着真金白银的订单和用户数据。架构师这一年的重任，是让“最难动的数据库”也能像代码一样零停机小步演进。",
      en: "Bad code can be rolled back in seconds, but databases hold live customer history. This year your job as architect is proving that even a 5-year-old database can evolve incrementally with zero downtime.",
    },
    problemStory: {
      zh: "2021 年新业务「智能路由」需要大幅改动你 2016 年建的那座老主库表结构。一排查才发现里面埋着历史遗留的两阶段提交（2PC）分布式锁和一堆藏在数据库里的 SQL 触发器/存储过程，一改表就会锁死线上交易！",
      en: "In 2021, Smart Routing needs to evolve the very Primary DB you founded in 2016 — uncovering legacy 2PC distributed locks and hidden SQL triggers that freeze live transactions whenever schemas change.",
    },
    evolutionIdea: {
      zh: "演化式数据库的核心是「Expand → Migrate → Contract」三步过渡：先加新字段与旧字段并存，再双写迁移数据，确认无误后再拆旧结构；同时把隐蔽触发器搬回服务代码，拥抱多模非关系存储。",
      en: "Evolutionary Database Design uses Expand -> Migrate -> Contract so old and new schemas safely coexist during migration, while moving hidden triggers into testable services unlocks polyglot storage.",
    },
  },

  CH7: {
    chapterId: "CH7",
    architectRole: {
      zh: "公司发展到第 7 年，架构师不能只盯着自家代码——并购来的第三方商用软件、重型开源框架和探索性新业务都会冲进来，你需要为整个体系制定“保护边界与可逆决策”的准则。",
      en: "By Year 7, your architecture must coexist with outside forces: acquired vendor software, invasive frameworks, and risky new experiments. Your job is setting clear boundaries so decisions stay reversible.",
    },
    problemStory: {
      zh: "2022 年公司并购了一套改不了源码的「商用 COTS ERP」要和账单系统强绑定；同时产品团队想做个前途未卜的「新市场 MVP」，纠结要不要花半年做完美架构。如果直接裸连 COTS，外部一次升级就能把核心系统冲垮。",
      en: "In 2022 an acquisition dropped a rigid COTS ERP onto your map alongside an uncertain Market Probe MVP. Wiring COTS directly into core billing risks breaking upgrades, while over-building an unproven MVP wastes months.",
    },
    evolutionIdea: {
      zh: "演化架构讲究“护住核心、轻装试错”：用「防腐层（ACL）」把外部变化挡在边界之外，对未知市场大胆采用验证完即可替换的「可弃架构（Sacrificial MVP）」，并用内部版本化无感演进老服务。",
      en: "Protect what lasts and keep experiments disposable: wrap external dependencies in Anticorruption Layers (ACL), use Sacrificial Architecture for uncertain MVPs, and version stable services internally.",
    },
  },

  CH8: {
    chapterId: "CH8",
    architectRole: {
      zh: "公司越大，看似省事的“捷径”和官僚惯性就越多。资深架构师最值钱的能力之一，是在全员都被热门概念冲昏头脑时，冷静识别并清除会锁死未来的反模式。",
      en: "As companies succeed, tempting shortcuts and bureaucracy creep in. A senior architect's superpower is spotting antipatterns early — before they silently freeze your ability to evolve.",
    },
    problemStory: {
      zh: "2024 年公司上市后麻烦集中爆发：高管买进一家独大的「Vendor King 低代码套件」卡死在最后 10% 关键定制；BI 报表再次偷偷趴在交易主库上抽血；插件里塞满了漏水抽象；管理层因为怕出事故又恢复了慢吞吞的人工审批委员会！",
      en: "After going public in 2024, four classic traps struck at once: a Vendor King low-code suite hit the Last 10% wall, BI reports overloaded the live DB, leaky abstractions crept in, and a slow Manual Board returned!",
    },
    evolutionIdea: {
      zh: "防止架构僵化不是靠更严厉的人工审批，而是靠“恰到好处的自动化治理”与清除锁死退路的反模式——永远保留把决策撤回、替换供应商和把报表与核心交易隔离的能力。",
      en: "Sustaining evolution isn't about heavier human bureaucracy — it's about 'Just Enough' automated governance and removing lock-in antipatterns so your architecture stays reversible.",
    },
  },

  CH9: {
    chapterId: "CH9",
    architectRole: {
      zh: "十年终章！你现在面对的已经不只是代码和数据库，而是整个公司的组织结构、财务预算和未来战略——顶级架构师懂得把技术结构、团队分工与商业回报拧成一股绳。",
      en: "The 10-year finale! At enterprise scale, architecture is just as much about people, budgeting, and strategy as code — great architects align team boundaries, CFO funding, and technology.",
    },
    problemStory: {
      zh: "2026 年公司已壮大成 14 节点跨国企业，但人一多又退回 18 人“前端/后端/DBA 职能孤岛”，跨组扯皮让效率暴跌；CFO 改回年度项目制预算质疑拆分成本；全球突发零日安全漏洞（Zero-Day CVE）；当年那个空壳库也彻底烂成了大泥球！",
      en: "By 2026 your 3-node startup is a 14-node enterprise — but hiring created 18-person Functional Silos, the CFO reverted to Project funding, a Zero-Day CVE just hit, and legacy Ghost API decayed into a Big Ball of Mud!",
    },
    evolutionIdea: {
      zh: "康威定律告诉我们：先按业务能力组建 ≤ 9 人的跨职能产品小队（逆康威），健康架构才会持久；用客观实验数据赢得 CFO 持续预算，用企业级安全与 AI 生成式适应度函数守护未来——同时清醒地知道何时不该盲目演化。",
      en: "Conway's Law proves org design shapes code: small cross-functional product teams (Inverse Conway), data-driven CFO cases, enterprise security & AI fitness functions sustain evolution — alongside knowing when NOT to evolve.",
    },
  },

  SANDBOX: {
    chapterId: "SANDBOX",
    architectRole: {
      zh: "欢迎来到自由实验台！这里没有通关压力，你可以作为首席架构师任意改造整座 14 节点企业城邦，亲眼观察每一个架构选择如何改变六个维度的指标。",
      en: "Welcome to the Master Sandbox! Experiment freely as Chief Architect on the full 14-node enterprise city and watch how every decision shifts all six fitness dimensions.",
    },
    problemStory: {
      zh: "真实世界里没有“全 100 分的完美架构”。试着故意开启人工审批委员会、制造一个循环依赖或把团队拉到 20 人，看看系统在压力测试里会怎么反应。",
      en: "There is no silver-bullet architecture. Try turning on a Manual Board, adding a cycle, or growing teams to 20 people to see real architectural trade-offs in action.",
    },
    evolutionIdea: {
      zh: "演化架构的核心不是死背术语，而是形成肌肉记忆：明白每一项约束、拆分和组织决策背后换来了什么、付出了什么代价。",
      en: "True mastery isn't memorizing terms — it's building intuition for what each guardrail, split, or team change gains and what it costs.",
    },
  },
};

export function getBackgroundForChapter(chapterId: string): ChapterBackground {
  return CHAPTER_BACKGROUNDS[chapterId] || CHAPTER_BACKGROUNDS.CH1;
}
