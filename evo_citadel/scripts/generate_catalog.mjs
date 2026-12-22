import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

// Generates a copyright-safe structural index (no book paragraphs or original PNGs)
// mapping 100% of Building Evolutionary Architectures (2nd Ed.) to EvoCitadel's 5 Eras & 22 Scenarios.

const BOOK_PATH =
  process.env.BEA_BOOK_PATH ||
  "/Users/kangtu/Download/books/Building Evolutionary Architectures, 2nd E - Neal Ford.md";

const outUrl = new URL("../../docs/evo_citadel/catalog.json", import.meta.url);

function cleanMd(input) {
  return input
    .replace(/\[([^\]]+)\]\{[^}]+\}/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/\u00a0/g, " ")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

const CHAPTER_ZH = {
  1: "演化软件架构",
  2: "适应度函数",
  3: "工程化增量变更",
  4: "自动化架构治理",
  5: "演化架构拓扑",
  6: "演化式数据",
  7: "构建可演化架构",
  8: "演化架构陷阱与反模式",
  9: "将演化架构付诸实践",
};

const PART_INFO = {
  1: { id: "part-1", en: "Part I: Mechanics", zh: "第一篇：力学机制" },
  2: { id: "part-1", en: "Part I: Mechanics", zh: "第一篇：力学机制" },
  3: { id: "part-1", en: "Part I: Mechanics", zh: "第一篇：力学机制" },
  4: { id: "part-1", en: "Part I: Mechanics", zh: "第一篇：力学机制" },
  5: { id: "part-2", en: "Part II: Structure", zh: "第二篇：结构拓扑" },
  6: { id: "part-2", en: "Part II: Structure", zh: "第二篇：结构拓扑" },
  7: { id: "part-3", en: "Part III: Impact", zh: "第三篇：组织与影响" },
  8: { id: "part-3", en: "Part III: Impact", zh: "第三篇：组织与影响" },
  9: { id: "part-3", en: "Part III: Impact", zh: "第三篇：组织与影响" },
};

// Map any line number inside Ch1..Ch9 to the exact scenario S01..S22.
function scenarioForLine(chapter, line) {
  if (chapter === 1) return "S01";
  if (chapter === 2) {
    if (line < 1672) return "S02";
    if (line < 1869) return "S03"; // Cadence & Case Study Triggered or Continuous?
    if (line < 2085) return "S02"; // Static/Dynamic, Automated/Manual, Intentional/Emergent, Domain, Who/Where
    return "S03"; // Outcomes vs Implementations, System-wide fitness function, Summary
  }
  if (chapter === 3) {
    if (line < 2617) return "S04"; // Incremental change & Deployment pipelines
    return "S05"; // PenultimateWidgets Invoicing, API Consistency, CDC, Summary
  }
  if (chapter === 4) {
    if (line < 3609) return "S06"; // Governance overview & Code-based Ca/Ce/Main Sequence/Imports/CC
    if (line < 4023) return "S07"; // Turnkey tools, OSS legality, A11y, ArchUnit, Linters
    if (line < 4638) return "S08"; // Availability, Canary, What to port, Integration Comm, DevOps
    return "S09"; // Enterprise Architecture, 60x/day restructuring, Fidelity, Checklist, Documenting, Summary
  }
  if (chapter === 5) {
    if (line < 5606) return "S10"; // Connascence & Bounded Context intersection
    if (line < 6404) return "S11"; // Architectural Quanta, Static/Dynamic Coupling, Contracts
    return "S12"; // Microservices case study, Reuse patterns, Sidecars/Service Mesh, Data Mesh, Summary
  }
  if (chapter === 6) {
    if (line < 7988) return "S13"; // Evolutionary DB, Expand/Contract, Shared DB, 2PC, Age/Quality, Routing
    return "S14"; // Native to Fitness Function, RI, Duplication, Triggers/Stored Procs, Rel->Nonrel, Summary
  }
  if (chapter === 7) {
    if (line < 9263) return "S15"; // Principles, Mechanics, Greenfield/Retrofitting/COTS, Migrating, Module Interactions
    return "S16"; // Guidelines (Variability, Reversible, ACL, Sacrificial, External, Lib/Framework, Versioning, Ratings, FFDA, Summary)
  }
  if (chapter === 8) {
    if (line < 10592) return "S17"; // Technical Architecture antipatterns & pitfalls
    return "S18"; // Incremental Change & Business Concerns pitfalls/antipatterns, Summary
  }
  // Chapter 9
  if (line < 11764) return "S19"; // Don't Fight Conway's Law & team topology
  if (line < 12417) return "S20"; // Culture, Experimentation, CFO, Hypothesis-driven, Experimental Media (4 case studies)
  if (line < 12872) return "S21"; // Enterprise FF, Zero-Day, Carving Bounded Contexts, Where to Start, Enterprise at PW
  return "S22"; // Future State (AI FF, Generative Testing), Why / Why Not, Summary
}

function classifyFigureArchetype(caption) {
  const c = caption.toLowerCase();
  if (c.includes("main sequence") || c.includes("uselessness") || c.includes("ndepend")) return "main-sequence";
  if (c.includes("matrix") || c.includes("jdepend") || c.includes("graph analysis")) return "dsm-matrix";
  if (c.includes("cycle") || c.includes("ball-of-mud") || c.includes("big ball")) return "cycle-graph";
  if (c.includes("pipeline") || c.includes("canary") || c.includes("consistency") || c.includes("contract")) return "pipeline";
  if (c.includes("archunit") || c.includes("package") || c.includes("inheritance") || c.includes("annotation") || c.includes("layered") || c.includes("layer")) return "archunit-layers";
  if (c.includes("connascence") || c.includes("spectrum")) return "spectrum-scale";
  if (c.includes("expand/contract") || c.includes("routing") || c.includes("transitional") || c.includes("ending state") || c.includes("starting point") || c.includes("database")) return "expand-contract";
  if (c.includes("mesh") || c.includes("hexagonal") || c.includes("sidecar") || c.includes("operational")) return "mesh-sidecar";
  if (c.includes("quantum") || c.includes("quanta") || c.includes("microservice") || c.includes("micro-frontend") || c.includes("monolith") || c.includes("event-driven") || c.includes("bounded context")) return "quantum-topology";
  if (c.includes("synchronous") || c.includes("asynchronous") || c.includes("communication") || c.includes("correlation") || c.includes("message") || c.includes("orchestrated") || c.includes("etl")) return "message-flow";
  if (c.includes("conway") || c.includes("people") || c.includes("team")) return "conway-teams";
  if (c.includes("cost") || c.includes("cyclomatic") || c.includes("reliability") || c.includes("concurrency") || c.includes("evolution of popular") || c.includes("fail whale")) return "metric-curve";
  if (c.includes("stack") || c.includes("platform") || c.includes("module") || c.includes("dependency") || c.includes("jar") || c.includes("cohesion")) return "module-split";
  if (c.includes("security") || c.includes("availability") || c.includes("fidelity") || c.includes("hypothesis") || c.includes("guardrail") || c.includes("fitness")) return "sentinel-shield";
  return "ecosystem-dimensions";
}

function zhHintForTitle(title) {
  const map = [
    ["Evolving Software Architecture", "演化软件架构"],
    ["The Challenges of Evolving Software", "软件演化的挑战"],
    ["Evolutionary Architecture", "演化架构"],
    ["Guided Change", "受引导的变更"],
    ["Incremental Change", "增量变更"],
    ["Multiple Architectural Dimensions", "多维架构特性"],
    ["How Is Long-Term Planning Possible", "万变之中如何做长期规划"],
    ["Prevent It from Degrading", "如何防止架构随时间退化"],
    ["Why Evolutionary?", "为何命名为演化式？"],
    ["What Is a Fitness Function?", "什么是适应度函数？"],
    ["Categories", "适应度函数分类"],
    ["Scope: Atomic Versus Holistic", "作用域：原子 vs 整体"],
    ["Cadence: Triggered Versus Continual Versus Temporal", "节奏：触发式 vs 持续式 vs 定时式"],
    ["Case Study: Triggered or Continuous?", "案例：触发式还是持续式？"],
    ["Result: Static Versus Dynamic", "结果：静态 vs 动态"],
    ["Invocation: Automated Versus Manual", "调用方式：自动 vs 手动"],
    ["Proactivity: Intentional Versus Emergent", "主动性：有意设计 vs 涌现发现"],
    ["Coverage: Domain-Specific", "覆盖面：领域特定适应度函数"],
    ["Who Writes Fitness Functions?", "谁来编写适应度函数？"],
    ["Where Is My Fitness Function Testing Framework?", "适应度函数测试框架在哪里？"],
    ["Outcomes Versus Implementations", "结果导向 vs 具体实现"],
    ["Deployment Pipelines", "部署流水线"],
    ["PenultimateWidgets' Invoicing Service", "案例：PenultimateWidgets 账单服务治理"],
    ["Validating API Consistency", "案例：在自动构建中校验 API 一致性"],
    ["Fitness Functions as Architectural Governance", "以适应度函数实现架构治理"],
    ["Code-Based Fitness Functions", "基于代码的适应度函数"],
    ["Afferent and Efferent Coupling", "传入耦合（Ca）与传出耦合（Ce）"],
    ["Abstractness, Instability, and Distance from the Main Sequence", "抽象度、不稳定性与主序列距离"],
    ["Directionality of Imports", "导入依赖的方向性"],
    ["Cyclomatic Complexity", "圈复杂度与“赶羊式”治理"],
    ["Turnkey Tools", "开箱即用治理工具"],
    ["Legality of Open Source Libraries", "开源库许可证合规校验"],
    ["A11y and Other Supported Architecture Characteristics", "无障碍（A11y）与其他架构特性"],
    ["ArchUnit", "ArchUnit 架构规则引擎"],
    ["Package dependencies", "包依赖规则校验"],
    ["Class dependency checks", "类依赖访问校验"],
    ["Inheritance checks", "继承层次校验"],
    ["Annotation checks", "注解规范校验"],
    ["Layer checks", "分层架构校验"],
    ["Linters for Code Governance", "用于代码治理的 Linter"],
    ["Case Study: Availability Fitness Function", "案例：可用性适应度函数"],
    ["Case Study: Load-Testing Along with Canary Releases", "案例：金丝雀发布协同负载压测"],
    ["Case Study: What to Port?", "案例：该迁移哪些功能？"],
    ["Fitness Functions You're Already Using", "你已经在使用的适应度函数"],
    ["Integration Architecture", "集成架构治理"],
    ["Communication Governance in Microservices", "微服务通信治理"],
    ["Case Study: Choosing How to Implement a Fitness Function", "案例：选择适应度函数的实现路径"],
    ["DevOps", "DevOps 与混沌工程"],
    ["Enterprise Architecture", "企业级架构平台"],
    ["Architectural Restructuring While Deploying 60 Times", "案例：日均部署 60 次同时重构架构"],
    ["Fidelity Fitness Functions", "保真度适应度函数"],
    ["Fitness Functions as a Checklist, Not a Stick", "适应度函数是检查清单，而非惩罚大棒"],
    ["Documenting Fitness Functions", "适应度函数文档化"],
    ["Evolvable Architecture Structure", "可演化架构的结构基础"],
    ["Connascence", "同生性（Connascence）"],
    ["Static connascence", "静态同生性"],
    ["Dynamic connascence", "动态同生性"],
    ["Connascence properties", "同生性三属性（强度/局部性/度）"],
    ["Connascence Intersection with Bounded Context", "同生性与限界上下文的交汇"],
    ["Architectural Quanta and Granularity", "架构量子与粒度"],
    ["Independently Deployable", "独立可部署性"],
    ["High Functional Cohesion", "高功能内聚"],
    ["High Static Coupling", "高静态耦合边界"],
    ["Dynamic Quantum Coupling", "动态量子耦合"],
    ["Communication", "通信方式（同步 vs 异步）"],
    ["Consistency", "一致性（强一致 vs 最终一致）"],
    ["Coordination", "协调模式（编排 vs 编舞）"],
    ["Contracts", "契约光谱与消费者驱动契约"],
    ["Case Study: Microservices as an Evolutionary Architecture", "案例：作为演化架构的微服务"],
    ["Reuse Patterns", "代码与能力复用模式"],
    ["Effective Reuse = Abstraction + Low Volatility", "有效复用 = 抽象 + 低易变性"],
    ["Sidecars and Service Mesh", "Sidecar 与服务网格：正交运维耦合"],
    ["Data Mesh: Orthogonal Data Coupling", "数据网格：正交数据耦合"],
    ["Definition of Data Mesh", "数据网格定义"],
    ["Data product quantum", "数据产品量子"],
    ["Evolutionary Database Design", "演化式数据库设计"],
    ["Evolving Schemas", "Schema 增量演化"],
    ["Shared Database Integration", "共享数据库集成解耦"],
    ["Option 1: No integration points", "方案一：无集成点、无遗留数据"],
    ["Option 2: Legacy data", "方案二：有遗留数据、无集成点"],
    ["Option 3: Existing data", "方案三：既有遗留数据又有集成点"],
    ["Inappropriate Data Entanglement", "不当的数据纠缠"],
    ["Two-Phase Commit Transactions", "两阶段提交（2PC）分布式事务"],
    ["Age and Quality of Data", "数据时效与质量"],
    ["Evolving PenultimateWidgets' Routing", "案例：演化 PenultimateWidgets 路由数据"],
    ["From Native to Fitness Function", "从数据库原生约束转向适应度函数"],
    ["Referential Integrity", "参照完整性迁移"],
    ["Data Duplication", "受控数据复制与缓存"],
    ["Replacing Triggers and Stored Procedures", "剥离触发器与存储过程"],
    ["Evolving from Relational to Nonrelational", "案例：关系型转向非关系型数据存储"],
    ["Principles of Evolutionary Architecture", "演化架构五大原则"],
    ["Last Responsible Moment", "最后责任时刻"],
    ["Architect and Develop for Evolvability", "面向可演化性设计与开发"],
    ["Postel's Law", "波斯特尔法则（宽进严出）"],
    ["Architect for Testability", "面向可测试性架构"],
    ["Conway's Law", "康威定律"],
    ["Mechanics", "演化构建三步力学"],
    ["Step 1: Identify Dimensions", "第一步：识别受演化影响的维度"],
    ["Step 2: Define Fitness Function", "第二步：为每个维度定义适应度函数"],
    ["Step 3: Use Deployment Pipelines", "第三步：用部署流水线自动化门禁"],
    ["Greenfield Projects", "绿地新建项目"],
    ["Retrofitting Existing Architectures", "改造存量架构"],
    ["Appropriate Coupling and Cohesion", "恰当的耦合与内聚"],
    ["COTS Implications", "商用现货软件（COTS）的影响"],
    ["Migrating Architectures", "迁移架构路径"],
    ["Migration Steps", "架构迁移步骤"],
    ["Evolving Module Interactions", "演化模块间依赖与共享库拆分"],
    ["Guidelines for Building Evolutionary Architectures", "构建演化架构九大准则"],
    ["Remove Needless Variability", "消除无谓差异与雪花服务器"],
    ["Make Decisions Reversible", "让关键架构决策可逆"],
    ["Prefer Evolvable over Predictable", "优先可演化而非可预测"],
    ["Build Anticorruption Layers", "构建防腐层（ACL）"],
    ["Build Sacrificial Architectures", "善用可弃架构（Sacrificial Architecture）"],
    ["Mitigate External Change", "缓解外部生态变更冲击"],
    ["Updating Libraries Versus Frameworks", "升级库 vs 升级框架"],
    ["Version Services Internally", "服务内部版本化演进"],
    ["Evolving PenultimateWidgets' Ratings", "案例：演化 PenultimateWidgets 评分服务"],
    ["Fitness Function-Driven Architecture", "适应度函数驱动架构（FFDA）"],
    ["Technical Architecture", "技术架构陷阱与反模式"],
    ["Last 10% Trap", "反模式：最后 10% 陷阱与低代码/无代码"],
    ["Reuse at PenultimateWidgets", "案例：PenultimateWidgets 过度复用教训"],
    ["Vendor King", "反模式：商王（Vendor King）"],
    ["Leaky Abstractions", "陷阱：漏水抽象"],
    ["Resume-Driven Development", "陷阱：简历驱动开发（RDD）"],
    ["Inappropriate Governance", "反模式：不当治理"],
    ["\"Just Enough\" Governance", "案例：“恰到好处”的治理"],
    ["Lack of Speed to Release", "陷阱：发布速度缓慢"],
    ["Business Concerns", "商业与规划陷阱"],
    ["Product Customization", "陷阱：无节制产品定制化"],
    ["Reporting Atop the System of Record", "反模式：在核心记录系统上硬做报表"],
    ["Excessively Long Planning Horizons", "陷阱：超长僵化规划周期"],
    ["Organizational Factors", "组织与团队因素"],
    ["Don't Fight Conway's Law", "顺应而非对抗康威定律（逆康威运动）"],
    ["Default to cross-functional teams", "默认组建跨职能小队"],
    ["Organize teams around business capabilities", "围绕业务能力而非技术层划队"],
    ["Balance cognitive load", "平衡团队认知负荷与业务边界"],
    ["Think product over project", "以产品思维替代项目思维"],
    ["Avoid excessively large teams", "避免过度膨胀的大团队"],
    ["Team coupling characteristics", "团队耦合特征"],
    ["Culture of Experimentation", "鼓励实验的工程文化"],
    ["Culture", "组织文化"],
    ["CFO and Budgeting", "CFO 视角与预算模式转型"],
    ["The Business Case", "演化架构的商业论证"],
    ["Hypothesis- and Data-Driven Development", "假设驱动与数据驱动开发"],
    ["Fitness Functions as Experimental Media", "作为实验媒介的适应度函数"],
    ["Case study: UDP communications", "案例：UDP 通信丢包实验"],
    ["Case study: Security dependencies", "案例：安全依赖漏洞扫描实验"],
    ["Case study: Concurrency fitness function", "案例：并发能力验证适应度函数"],
    ["Case study: Fidelity fitness function", "案例：保真度等价响应验证实验"],
    ["Building Enterprise Fitness Functions", "构建企业级适应度函数"],
    ["Zero-Day Security Vulnerability", "案例：企业级零日安全漏洞应急"],
    ["Carving Out Bounded Contexts", "从存量集成架构中雕刻限界上下文"],
    ["Where Do You Start?", "从何处着手落地？"],
    ["Low-Hanging Fruit", "低垂果实切入"],
    ["Highest Value First", "最高价值优先"],
    ["Testing", "测试体系先行"],
    ["Infrastructure", "基础设施先行"],
    ["Enterprise Architecture at PenultimateWidgets", "案例：PenultimateWidgets 企业架构演进"],
    ["Future State?", "演化架构的未来图景"],
    ["Fitness Functions Using AI", "基于 AI 的适应度函数"],
    ["Generative Testing", "生成式测试"],
    ["Why (or Why Not)?", "为何采用（或何时不该采用）？"],
    ["Why Should a Company Decide", "企业为何应构建演化架构"],
    ["Predictable versus evolvable", "可预测 vs 可演化"],
    ["Scale", "规模化扩张"],
    ["Advanced business capabilities", "高阶业务能力"],
    ["Cycle time as a business metric", "将交付周期作为核心商业指标"],
    ["Isolating architectural characteristics", "在量子级隔离架构特性"],
    ["Adaptation versus evolution", "权宜修补（适应）vs 根本演化"],
    ["Why Would a Company Choose Not", "企业为何不应构建演化架构"],
    ["Can't evolve a Big Ball of Mud", "大泥球（Big Ball of Mud）无法直接演化"],
    ["Other architectural characteristics dominate", "其他架构特性占据压倒性权重"],
    ["Sacrificial architecture", "战略性可弃架构"],
    ["Planning on closing the business soon", "短期内计划关停的业务"],
    ["Summary", "本章小结"],
  ];
  for (const [needle, zh] of map) {
    if (title.toLowerCase().includes(needle.toLowerCase())) {
      return zh;
    }
  }
  return title;
}

const text = await readFile(BOOK_PATH, "utf8");
const lines = text.split(/\r?\n/);

const chapters = [];
for (let i = 0; i < lines.length; i += 1) {
  const m = lines[i].match(/^# \[Chapter (\d+)\. \]\{\.label\}(.+)$/);
  if (m) {
    const chNum = Number(m[1]);
    chapters.push({
      chapter: chNum,
      part: PART_INFO[chNum],
      titleEn: cleanMd(m[2]),
      titleZh: CHAPTER_ZH[chNum],
      line: i + 1,
      anchor: `ch0${chNum}.xhtml`,
    });
  }
}

const indexLine = lines.findIndex((l) => l.trim() === "# Index") + 1;

const sections = [];
const caseStudies = [];

for (let idx = 0; idx < chapters.length; idx += 1) {
  const ch = chapters[idx];
  const endLine = idx + 1 < chapters.length ? chapters[idx + 1].line : indexLine;
  let seq = 0;
  for (let ln = ch.line + 1; ln < endLine; ln += 1) {
    const raw = lines[ln - 1];
    if (raw.startsWith("# [Part ")) continue;
    const m = raw.match(/^(#{1,4}) (.+)$/);
    if (!m) continue;
    seq += 1;
    const level = m[1].length;
    const titleEn = cleanMd(m[2]);
    let anchor = `ch${ch.chapter}-sec-${seq}`;
    for (let k = Math.max(1, ln - 4); k < ln; k += 1) {
      const am = lines[k - 1].match(/\{#([a-zA-Z0-9_.-]+)/);
      if (am) anchor = am[1];
    }
    const scenarioId = scenarioForLine(ch.chapter, ln);
    const id = `sec-${ch.chapter}-${seq}`;
    const isCaseStudy = /case study/i.test(titleEn);
    const item = {
      id,
      chapter: ch.chapter,
      level,
      titleEn,
      titleZh: zhHintForTitle(titleEn),
      line: ln,
      anchor,
      scenarioId,
      isCaseStudy,
    };
    sections.push(item);
    if (isCaseStudy) {
      caseStudies.push({
        id: `cs-${ch.chapter}-${caseStudies.length + 1}`,
        chapter: ch.chapter,
        titleEn,
        titleZh: zhHintForTitle(titleEn),
        line: ln,
        anchor,
        scenarioId,
        sectionId: id,
      });
    }
  }
}

const sidebars = [];
const sidebarRe = /<aside[^>]*data-type="sidebar"[^>]*>([\s\S]*?)<\/aside>/g;
for (const m of text.matchAll(sidebarRe)) {
  const block = m[1];
  const ln = text.slice(0, m.index).split("\n").length;
  let chNum = 1;
  for (const ch of chapters) {
    if (ln >= ch.line) chNum = ch.chapter;
  }
  const tm = block.match(/^#{1,6}\s+(.+)$/m);
  const titleEn = tm ? cleanMd(tm[1]) : `Sidebar (line ${ln})`;
  const am = block.match(/\{#([a-zA-Z0-9_.-]+)/);
  sidebars.push({
    id: `sb-${chNum}-${sidebars.length + 1}`,
    chapter: chNum,
    titleEn,
    titleZh: zhHintForTitle(titleEn),
    line: ln,
    anchor: am ? am[1] : `sidebar-${ln}`,
    scenarioId: scenarioForLine(chNum, ln),
  });
}

const figures = [];
const figRe = /<figure[^>]*>([\s\S]*?)<\/figure>/g;
for (const m of text.matchAll(figRe)) {
  const block = m[1];
  const ln = text.slice(0, m.index).split("\n").length;
  const fm = block.match(/Figure\s+(\d+)-(\d+)\.\s*<\/span>([\s\S]*?)<\/h6>/);
  if (!fm) continue;
  const chNum = Number(fm[1]);
  const num = `${chNum}-${Number(fm[2])}`;
  const captionEn = cleanMd(fm[3]);
  const altM = block.match(/alt="([^"]*)"/);
  const altEn = altM ? cleanMd(altM[1]) : captionEn;
  const idM = block.match(/id="([^"]+)"/);
  figures.push({
    id: `fig-${num}`,
    chapter: chNum,
    number: num,
    captionEn,
    captionZh: `图 ${num}｜${zhHintForTitle(captionEn)}`,
    altEn,
    anchor: idM ? idM[1] : `fig-${num}`,
    line: ln,
    scenarioId: scenarioForLine(chNum, ln),
    archetype: classifyFigureArchetype(captionEn),
  });
}

const frontmatter = [
  { id: "fm-foreword-1", titleEn: "Foreword to the First Edition", titleZh: "第一版序言", line: 105, scenarioId: "S01" },
  { id: "fm-foreword-2", titleEn: "Foreword to the Second Edition", titleZh: "第二版序言", line: 179, scenarioId: "S01" },
  { id: "fm-preface", titleEn: "Preface & PenultimateWidgets", titleZh: "前言与 PenultimateWidgets 示范生态", line: 236, scenarioId: "S01" },
];

const catalog = {
  version: 1,
  book: {
    titleEn: "Building Evolutionary Architectures, 2nd Edition",
    titleZh: "构建演化式软件架构（第 2 版）",
    authors: ["Neal Ford", "Rebecca Parsons", "Patrick Kua", "Pramod Sadalage"],
    publisher: "O'Reilly Media (2022/2023)",
    penultimateWidgetsMentions: (text.match(/PenultimateWidgets/g) || []).length,
  },
  counts: {
    parts: 3,
    chapters: chapters.length,
    sections: sections.length,
    caseStudies: caseStudies.length,
    sidebars: sidebars.length,
    figures: figures.length,
    scenarios: 22,
    eras: 5,
  },
  frontmatter,
  chapters,
  sections,
  caseStudies,
  sidebars,
  figures,
};

await mkdir(new URL("../../docs/evo_citadel/", import.meta.url), { recursive: true });
await writeFile(outUrl, `${JSON.stringify(catalog, null, 2)}\n`, "utf8");

console.log(
  `Generated ${fileURLToPath(outUrl)}: ${chapters.length} chapters, ${sections.length} sections, ${caseStudies.length} case studies, ${sidebars.length} sidebars, ${figures.length} figures.`,
);
