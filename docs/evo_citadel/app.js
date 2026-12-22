"use strict";(()=>{var Hl={version:1,book:{titleEn:"Building Evolutionary Architectures, 2nd Edition",titleZh:"\u6784\u5EFA\u6F14\u5316\u5F0F\u8F6F\u4EF6\u67B6\u6784\uFF08\u7B2C 2 \u7248\uFF09",authors:["Neal Ford","Rebecca Parsons","Patrick Kua","Pramod Sadalage"],publisher:"O'Reilly Media (2022/2023)",penultimateWidgetsMentions:146},counts:{parts:3,chapters:9,sections:184,caseStudies:20,sidebars:20,figures:108,scenarios:22,eras:5},frontmatter:[{id:"fm-foreword-1",titleEn:"Foreword to the First Edition",titleZh:"\u7B2C\u4E00\u7248\u5E8F\u8A00",line:105,scenarioId:"S01"},{id:"fm-foreword-2",titleEn:"Foreword to the Second Edition",titleZh:"\u7B2C\u4E8C\u7248\u5E8F\u8A00",line:179,scenarioId:"S01"},{id:"fm-preface",titleEn:"Preface & PenultimateWidgets",titleZh:"\u524D\u8A00\u4E0E PenultimateWidgets \u793A\u8303\u751F\u6001",line:236,scenarioId:"S01"}],chapters:[{chapter:1,part:{id:"part-1",en:"Part I: Mechanics",zh:"\u7B2C\u4E00\u7BC7\uFF1A\u529B\u5B66\u673A\u5236"},titleEn:"Evolving Software Architecture",titleZh:"\u6F14\u5316\u8F6F\u4EF6\u67B6\u6784",line:560,anchor:"ch01.xhtml"},{chapter:2,part:{id:"part-1",en:"Part I: Mechanics",zh:"\u7B2C\u4E00\u7BC7\uFF1A\u529B\u5B66\u673A\u5236"},titleEn:"Fitness Functions",titleZh:"\u9002\u5E94\u5EA6\u51FD\u6570",line:1321,anchor:"ch02.xhtml"},{chapter:3,part:{id:"part-1",en:"Part I: Mechanics",zh:"\u7B2C\u4E00\u7BC7\uFF1A\u529B\u5B66\u673A\u5236"},titleEn:"Engineering Incremental Change",titleZh:"\u5DE5\u7A0B\u5316\u589E\u91CF\u53D8\u66F4",line:2228,anchor:"ch03.xhtml"},{chapter:4,part:{id:"part-1",en:"Part I: Mechanics",zh:"\u7B2C\u4E00\u7BC7\uFF1A\u529B\u5B66\u673A\u5236"},titleEn:"Automating Architectural Governance",titleZh:"\u81EA\u52A8\u5316\u67B6\u6784\u6CBB\u7406",line:2964,anchor:"ch04.xhtml"},{chapter:5,part:{id:"part-2",en:"Part II: Structure",zh:"\u7B2C\u4E8C\u7BC7\uFF1A\u7ED3\u6784\u62D3\u6251"},titleEn:"Evolutionary Architecture Topologies",titleZh:"\u6F14\u5316\u67B6\u6784\u62D3\u6251",line:5210,anchor:"ch05.xhtml"},{chapter:6,part:{id:"part-2",en:"Part II: Structure",zh:"\u7B2C\u4E8C\u7BC7\uFF1A\u7ED3\u6784\u62D3\u6251"},titleEn:"Evolutionary Data",titleZh:"\u6F14\u5316\u5F0F\u6570\u636E",line:7238,anchor:"ch06.xhtml"},{chapter:7,part:{id:"part-3",en:"Part III: Impact",zh:"\u7B2C\u4E09\u7BC7\uFF1A\u7EC4\u7EC7\u4E0E\u5F71\u54CD"},titleEn:"Building Evolvable Architectures",titleZh:"\u6784\u5EFA\u53EF\u6F14\u5316\u67B6\u6784",line:8331,anchor:"ch07.xhtml"},{chapter:8,part:{id:"part-3",en:"Part III: Impact",zh:"\u7B2C\u4E09\u7BC7\uFF1A\u7EC4\u7EC7\u4E0E\u5F71\u54CD"},titleEn:"Evolutionary Architecture Pitfalls and Antipatterns",titleZh:"\u6F14\u5316\u67B6\u6784\u9677\u9631\u4E0E\u53CD\u6A21\u5F0F",line:10187,anchor:"ch08.xhtml"},{chapter:9,part:{id:"part-3",en:"Part III: Impact",zh:"\u7B2C\u4E09\u7BC7\uFF1A\u7EC4\u7EC7\u4E0E\u5F71\u54CD"},titleEn:"Putting Evolutionary Architecture into Practice",titleZh:"\u5C06\u6F14\u5316\u67B6\u6784\u4ED8\u8BF8\u5B9E\u8DF5",line:11125,anchor:"ch09.xhtml"}],sections:[{id:"sec-1-1",chapter:1,level:1,titleEn:"The Challenges of Evolving Software",titleZh:"\u8F6F\u4EF6\u6F14\u5316\u7684\u6311\u6218",line:580,anchor:"ch01.xhtml_idm45887154475520",scenarioId:"S01",isCaseStudy:!1},{id:"sec-1-2",chapter:1,level:1,titleEn:"Evolutionary Architecture",titleZh:"\u6F14\u5316\u67B6\u6784",line:799,anchor:"ch01.xhtml_idm45887154416144",scenarioId:"S01",isCaseStudy:!1},{id:"sec-1-3",chapter:1,level:2,titleEn:"Guided Change",titleZh:"\u53D7\u5F15\u5BFC\u7684\u53D8\u66F4",line:820,anchor:"ch01.xhtml_idm45887154978432",scenarioId:"S01",isCaseStudy:!1},{id:"sec-1-4",chapter:1,level:2,titleEn:"Incremental Change",titleZh:"\u589E\u91CF\u53D8\u66F4",line:870,anchor:"ch01.xhtml_idm45887158702976",scenarioId:"S01",isCaseStudy:!1},{id:"sec-1-5",chapter:1,level:2,titleEn:"Multiple Architectural Dimensions",titleZh:"\u591A\u7EF4\u67B6\u6784\u7279\u6027",line:916,anchor:"ch01.xhtml_idm45887154509136",scenarioId:"S01",isCaseStudy:!1},{id:"sec-1-6",chapter:1,level:1,titleEn:"How Is Long-Term Planning Possible When Everything Changes All the Time?",titleZh:"\u4E07\u53D8\u4E4B\u4E2D\u5982\u4F55\u505A\u957F\u671F\u89C4\u5212",line:1064,anchor:"ch01.xhtml_idm45887154673712",scenarioId:"S01",isCaseStudy:!1},{id:"sec-1-7",chapter:1,level:1,titleEn:"Once I've Built an Architecture, How Can I Prevent It from Degrading Over Time?",titleZh:"\u5982\u4F55\u9632\u6B62\u67B6\u6784\u968F\u65F6\u95F4\u9000\u5316",line:1143,anchor:"ch01.xhtml_idm45887155058816",scenarioId:"S01",isCaseStudy:!1},{id:"sec-1-8",chapter:1,level:1,titleEn:"Why Evolutionary?",titleZh:"\u4E3A\u4F55\u547D\u540D\u4E3A\u6F14\u5316\u5F0F\uFF1F",line:1183,anchor:"ch01.xhtml_idm45887154467792",scenarioId:"S01",isCaseStudy:!1},{id:"sec-1-9",chapter:1,level:1,titleEn:"Summary",titleZh:"\u672C\u7AE0\u5C0F\u7ED3",line:1274,anchor:"ch01.xhtml_idm45887154507520",scenarioId:"S01",isCaseStudy:!1},{id:"sec-2-1",chapter:2,level:1,titleEn:"What Is a Fitness Function?",titleZh:"\u4EC0\u4E48\u662F\u9002\u5E94\u5EA6\u51FD\u6570\uFF1F",line:1360,anchor:"ch02.xhtml_idm45887155146496",scenarioId:"S02",isCaseStudy:!1},{id:"sec-2-2",chapter:2,level:1,titleEn:"Categories",titleZh:"\u9002\u5E94\u5EA6\u51FD\u6570\u5206\u7C7B",line:1617,anchor:"ch02.xhtml_idm45887154521600",scenarioId:"S02",isCaseStudy:!1},{id:"sec-2-3",chapter:2,level:2,titleEn:"Scope: Atomic Versus Holistic",titleZh:"\u4F5C\u7528\u57DF\uFF1A\u539F\u5B50 vs \u6574\u4F53",line:1624,anchor:"ch02.xhtml_idm45887154441040",scenarioId:"S02",isCaseStudy:!1},{id:"sec-2-4",chapter:2,level:2,titleEn:"Cadence: Triggered Versus Continual Versus Temporal",titleZh:"\u8282\u594F\uFF1A\u89E6\u53D1\u5F0F vs \u6301\u7EED\u5F0F vs \u5B9A\u65F6\u5F0F",line:1672,anchor:"ch02.xhtml_atomic_continual",scenarioId:"S03",isCaseStudy:!1},{id:"sec-2-5",chapter:2,level:2,titleEn:"Case Study: Triggered or Continuous?",titleZh:"\u6848\u4F8B\uFF1A\u89E6\u53D1\u5F0F\u8FD8\u662F\u6301\u7EED\u5F0F\uFF1F",line:1786,anchor:"ch02.xhtml_idm45887154835968",scenarioId:"S03",isCaseStudy:!0},{id:"sec-2-6",chapter:2,level:2,titleEn:"Result: Static Versus Dynamic",titleZh:"\u7ED3\u679C\uFF1A\u9759\u6001 vs \u52A8\u6001",line:1869,anchor:"ch02.xhtml_idm45887154963744",scenarioId:"S02",isCaseStudy:!1},{id:"sec-2-7",chapter:2,level:2,titleEn:"Invocation: Automated Versus Manual",titleZh:"\u8C03\u7528\u65B9\u5F0F\uFF1A\u81EA\u52A8 vs \u624B\u52A8",line:1901,anchor:"ch02.xhtml_idm45887154482656",scenarioId:"S02",isCaseStudy:!1},{id:"sec-2-8",chapter:2,level:2,titleEn:"Proactivity: Intentional Versus Emergent",titleZh:"\u4E3B\u52A8\u6027\uFF1A\u6709\u610F\u8BBE\u8BA1 vs \u6D8C\u73B0\u53D1\u73B0",line:1940,anchor:"ch02.xhtml_idm45887155654704",scenarioId:"S02",isCaseStudy:!1},{id:"sec-2-9",chapter:2,level:2,titleEn:"Coverage: Domain-Specific Fitness Functions?",titleZh:"\u8986\u76D6\u9762\uFF1A\u9886\u57DF\u7279\u5B9A\u9002\u5E94\u5EA6\u51FD\u6570",line:1977,anchor:"ch02.xhtml_idm45887154878192",scenarioId:"S02",isCaseStudy:!1},{id:"sec-2-10",chapter:2,level:1,titleEn:"Who Writes Fitness Functions?",titleZh:"\u8C01\u6765\u7F16\u5199\u9002\u5E94\u5EA6\u51FD\u6570\uFF1F",line:2021,anchor:"ch02.xhtml_idm45887155295936",scenarioId:"S02",isCaseStudy:!1},{id:"sec-2-11",chapter:2,level:1,titleEn:"Where Is My Fitness Function Testing Framework?",titleZh:"\u9002\u5E94\u5EA6\u51FD\u6570\u6D4B\u8BD5\u6846\u67B6\u5728\u54EA\u91CC\uFF1F",line:2056,anchor:"ch02.xhtml_idm45887154549824",scenarioId:"S02",isCaseStudy:!1},{id:"sec-2-12",chapter:2,level:1,titleEn:"Outcomes Versus Implementations",titleZh:"\u7ED3\u679C\u5BFC\u5411 vs \u5177\u4F53\u5B9E\u73B0",line:2085,anchor:"ch02.xhtml_idm45887154455056",scenarioId:"S03",isCaseStudy:!1},{id:"sec-2-13",chapter:2,level:1,titleEn:"Summary",titleZh:"\u672C\u7AE0\u5C0F\u7ED3",line:2205,anchor:"ch02.xhtml_idm45887154652048",scenarioId:"S03",isCaseStudy:!1},{id:"sec-3-1",chapter:3,level:1,titleEn:"Incremental Change",titleZh:"\u589E\u91CF\u53D8\u66F4",line:2264,anchor:"ch03.xhtml_idm45887158904752",scenarioId:"S04",isCaseStudy:!1},{id:"sec-3-2",chapter:3,level:2,titleEn:"Deployment Pipelines",titleZh:"\u90E8\u7F72\u6D41\u6C34\u7EBF",line:2402,anchor:"ch03.xhtml_deployment_pipelines_section",scenarioId:"S04",isCaseStudy:!1},{id:"sec-3-3",chapter:3,level:2,titleEn:"Case Study: Adding Fitness Functions to PenultimateWidgets' Invoicing Service",titleZh:"\u6848\u4F8B\uFF1APenultimateWidgets \u8D26\u5355\u670D\u52A1\u6CBB\u7406",line:2617,anchor:"ch03.xhtml_idm45887155082176",scenarioId:"S05",isCaseStudy:!0},{id:"sec-3-4",chapter:3,level:2,titleEn:"Case Study: Validating API Consistency in an Automated Build",titleZh:"\u6848\u4F8B\uFF1A\u5728\u81EA\u52A8\u6784\u5EFA\u4E2D\u6821\u9A8C API \u4E00\u81F4\u6027",line:2750,anchor:"ch03.xhtml_idm45887154435856",scenarioId:"S05",isCaseStudy:!0},{id:"sec-3-5",chapter:3,level:1,titleEn:"Summary",titleZh:"\u672C\u7AE0\u5C0F\u7ED3",line:2910,anchor:"ch03.xhtml_idm45887154956752",scenarioId:"S05",isCaseStudy:!1},{id:"sec-4-1",chapter:4,level:1,titleEn:"Fitness Functions as Architectural Governance",titleZh:"\u4EE5\u9002\u5E94\u5EA6\u51FD\u6570\u5B9E\u73B0\u67B6\u6784\u6CBB\u7406",line:2985,anchor:"ch04.xhtml_idm45887158456576",scenarioId:"S06",isCaseStudy:!1},{id:"sec-4-2",chapter:4,level:1,titleEn:"Code-Based Fitness Functions",titleZh:"\u57FA\u4E8E\u4EE3\u7801\u7684\u9002\u5E94\u5EA6\u51FD\u6570",line:3108,anchor:"ch04.xhtml_idm45887154820208",scenarioId:"S06",isCaseStudy:!1},{id:"sec-4-3",chapter:4,level:2,titleEn:"Afferent and Efferent Coupling",titleZh:"\u4F20\u5165\u8026\u5408\uFF08Ca\uFF09\u4E0E\u4F20\u51FA\u8026\u5408\uFF08Ce\uFF09",line:3128,anchor:"ch04.xhtml_idm45887155633984",scenarioId:"S06",isCaseStudy:!1},{id:"sec-4-4",chapter:4,level:2,titleEn:"Abstractness, Instability, and Distance from the Main Sequence",titleZh:"\u62BD\u8C61\u5EA6\u3001\u4E0D\u7A33\u5B9A\u6027\u4E0E\u4E3B\u5E8F\u5217\u8DDD\u79BB",line:3226,anchor:"ch04.xhtml_sec-abstractness-instability-and-distance-from-the-main-sequence",scenarioId:"S06",isCaseStudy:!1},{id:"sec-4-5",chapter:4,level:2,titleEn:"Directionality of Imports",titleZh:"\u5BFC\u5165\u4F9D\u8D56\u7684\u65B9\u5411\u6027",line:3402,anchor:"ch04.xhtml_idm45887154670784",scenarioId:"S06",isCaseStudy:!1},{id:"sec-4-6",chapter:4,level:2,titleEn:'Cyclomatic Complexity and "Herding" Governance',titleZh:"\u5708\u590D\u6742\u5EA6\u4E0E\u201C\u8D76\u7F8A\u5F0F\u201D\u6CBB\u7406",line:3459,anchor:"ch04.xhtml_idm45887155516944",scenarioId:"S06",isCaseStudy:!1},{id:"sec-4-7",chapter:4,level:1,titleEn:"Turnkey Tools",titleZh:"\u5F00\u7BB1\u5373\u7528\u6CBB\u7406\u5DE5\u5177",line:3609,anchor:"ch04.xhtml_idm45887155380736",scenarioId:"S07",isCaseStudy:!1},{id:"sec-4-8",chapter:4,level:2,titleEn:"Legality of Open Source Libraries",titleZh:"\u5F00\u6E90\u5E93\u8BB8\u53EF\u8BC1\u5408\u89C4\u6821\u9A8C",line:3620,anchor:"ch04.xhtml_idm45887155377728",scenarioId:"S07",isCaseStudy:!1},{id:"sec-4-9",chapter:4,level:2,titleEn:"A11y and Other Supported Architecture Characteristics",titleZh:"\u65E0\u969C\u788D\uFF08A11y\uFF09\u4E0E\u5176\u4ED6\u67B6\u6784\u7279\u6027",line:3679,anchor:"ch04.xhtml_idm45887155475648",scenarioId:"S07",isCaseStudy:!1},{id:"sec-4-10",chapter:4,level:2,titleEn:"ArchUnit",titleZh:"ArchUnit \u67B6\u6784\u89C4\u5219\u5F15\u64CE",line:3698,anchor:"ch04.xhtml_idm45887155470432",scenarioId:"S07",isCaseStudy:!1},{id:"sec-4-11",chapter:4,level:3,titleEn:"Package dependencies",titleZh:"\u5305\u4F9D\u8D56\u89C4\u5219\u6821\u9A8C",line:3712,anchor:"ch04.xhtml_idm45887158517024",scenarioId:"S07",isCaseStudy:!1},{id:"sec-4-12",chapter:4,level:3,titleEn:"Class dependency checks",titleZh:"\u7C7B\u4F9D\u8D56\u8BBF\u95EE\u6821\u9A8C",line:3787,anchor:"ch04.xhtml_idm45887158516432",scenarioId:"S07",isCaseStudy:!1},{id:"sec-4-13",chapter:4,level:3,titleEn:"Inheritance checks",titleZh:"\u7EE7\u627F\u5C42\u6B21\u6821\u9A8C",line:3827,anchor:"ch04.xhtml_idm45887155756224",scenarioId:"S07",isCaseStudy:!1},{id:"sec-4-14",chapter:4,level:3,titleEn:"Annotation checks",titleZh:"\u6CE8\u89E3\u89C4\u8303\u6821\u9A8C",line:3872,anchor:"ch04.xhtml_idm45887155755984",scenarioId:"S07",isCaseStudy:!1},{id:"sec-4-15",chapter:4,level:3,titleEn:"Layer checks",titleZh:"\u5206\u5C42\u67B6\u6784\u6821\u9A8C",line:3917,anchor:"ch04.xhtml_idm45887156151584",scenarioId:"S07",isCaseStudy:!1},{id:"sec-4-16",chapter:4,level:2,titleEn:"Linters for Code Governance",titleZh:"\u7528\u4E8E\u4EE3\u7801\u6CBB\u7406\u7684 Linter",line:3994,anchor:"ch04.xhtml_idm45887155412784",scenarioId:"S07",isCaseStudy:!1},{id:"sec-4-17",chapter:4,level:2,titleEn:"Case Study: Availability Fitness Function",titleZh:"\u6848\u4F8B\uFF1A\u53EF\u7528\u6027\u9002\u5E94\u5EA6\u51FD\u6570",line:4023,anchor:"ch04.xhtml_idm45887157881200",scenarioId:"S08",isCaseStudy:!0},{id:"sec-4-18",chapter:4,level:2,titleEn:"Case Study: Load-Testing Along with Canary Releases",titleZh:"\u6848\u4F8B\uFF1A\u91D1\u4E1D\u96C0\u53D1\u5E03\u534F\u540C\u8D1F\u8F7D\u538B\u6D4B",line:4071,anchor:"ch04.xhtml_idm45887157871424",scenarioId:"S08",isCaseStudy:!0},{id:"sec-4-19",chapter:4,level:2,titleEn:"Case Study: What to Port?",titleZh:"\u6848\u4F8B\uFF1A\u8BE5\u8FC1\u79FB\u54EA\u4E9B\u529F\u80FD\uFF1F",line:4132,anchor:"ch04.xhtml_idm45887155593888",scenarioId:"S08",isCaseStudy:!0},{id:"sec-4-20",chapter:4,level:2,titleEn:"Fitness Functions You're Already Using",titleZh:"\u4F60\u5DF2\u7ECF\u5728\u4F7F\u7528\u7684\u9002\u5E94\u5EA6\u51FD\u6570",line:4172,anchor:"ch04.xhtml_idm45887155587856",scenarioId:"S08",isCaseStudy:!1},{id:"sec-4-21",chapter:4,level:1,titleEn:"Integration Architecture",titleZh:"\u96C6\u6210\u67B6\u6784\u6CBB\u7406",line:4210,anchor:"ch04.xhtml_idm45887155706944",scenarioId:"S08",isCaseStudy:!1},{id:"sec-4-22",chapter:4,level:2,titleEn:"Communication Governance in Microservices",titleZh:"\u5FAE\u670D\u52A1\u901A\u4FE1\u6CBB\u7406",line:4226,anchor:"ch04.xhtml_sec-ms-comm",scenarioId:"S08",isCaseStudy:!1},{id:"sec-4-23",chapter:4,level:2,titleEn:"Case Study: Choosing How to Implement a Fitness Function",titleZh:"\u6848\u4F8B\uFF1A\u9009\u62E9\u9002\u5E94\u5EA6\u51FD\u6570\u7684\u5B9E\u73B0\u8DEF\u5F84",line:4372,anchor:"ch04.xhtml_idm45887155702784",scenarioId:"S08",isCaseStudy:!0},{id:"sec-4-24",chapter:4,level:1,titleEn:"DevOps",titleZh:"DevOps \u4E0E\u6DF7\u6C8C\u5DE5\u7A0B",line:4490,anchor:"ch04.xhtml_idm45887150817792",scenarioId:"S08",isCaseStudy:!1},{id:"sec-4-25",chapter:4,level:1,titleEn:"Enterprise Architecture",titleZh:"\u4F01\u4E1A\u7EA7\u67B6\u6784\u5E73\u53F0",line:4638,anchor:"ch04.xhtml_idm45887150502688",scenarioId:"S09",isCaseStudy:!1},{id:"sec-4-26",chapter:4,level:2,titleEn:"Case Study: Architectural Restructuring While Deploying 60 Times per Day",titleZh:"\u6848\u4F8B\uFF1A\u65E5\u5747\u90E8\u7F72 60 \u6B21\u540C\u65F6\u91CD\u6784\u67B6\u6784",line:4770,anchor:"ch04.xhtml_ARwhileD60TD",scenarioId:"S09",isCaseStudy:!0},{id:"sec-4-27",chapter:4,level:2,titleEn:"Fidelity Fitness Functions",titleZh:"\u4FDD\u771F\u5EA6\u9002\u5E94\u5EA6\u51FD\u6570",line:4909,anchor:"ch04.xhtml_idm45887150469136",scenarioId:"S09",isCaseStudy:!1},{id:"sec-4-28",chapter:4,level:1,titleEn:"Fitness Functions as a Checklist, Not a Stick",titleZh:"\u9002\u5E94\u5EA6\u51FD\u6570\u662F\u68C0\u67E5\u6E05\u5355\uFF0C\u800C\u975E\u60E9\u7F5A\u5927\u68D2",line:4944,anchor:"ch04.xhtml_idm45887150502096",scenarioId:"S09",isCaseStudy:!1},{id:"sec-4-29",chapter:4,level:1,titleEn:"Documenting Fitness Functions",titleZh:"\u9002\u5E94\u5EA6\u51FD\u6570\u6587\u6863\u5316",line:4981,anchor:"ch04.xhtml_idm45887150175600",scenarioId:"S09",isCaseStudy:!1},{id:"sec-4-30",chapter:4,level:1,titleEn:"Summary",titleZh:"\u672C\u7AE0\u5C0F\u7ED3",line:5143,anchor:"ch04.xhtml_idm45887149952000",scenarioId:"S09",isCaseStudy:!1},{id:"sec-5-1",chapter:5,level:1,titleEn:"Evolvable Architecture Structure",titleZh:"\u53EF\u6F14\u5316\u67B6\u6784\u7684\u7ED3\u6784\u57FA\u7840",line:5231,anchor:"ch05.xhtml_idm45887149941952",scenarioId:"S10",isCaseStudy:!1},{id:"sec-5-2",chapter:5,level:2,titleEn:"Connascence",titleZh:"\u540C\u751F\u6027\uFF08Connascence\uFF09",line:5245,anchor:"ch05.xhtml_idm45887149939376",scenarioId:"S10",isCaseStudy:!1},{id:"sec-5-3",chapter:5,level:3,titleEn:"Static connascence",titleZh:"\u540C\u751F\u6027\uFF08Connascence\uFF09",line:5296,anchor:"ch05.xhtml_idm45887149811888",scenarioId:"S10",isCaseStudy:!1},{id:"sec-5-4",chapter:5,level:3,titleEn:"Dynamic connascence",titleZh:"\u540C\u751F\u6027\uFF08Connascence\uFF09",line:5366,anchor:"ch05.xhtml_sec-dyn-con",scenarioId:"S10",isCaseStudy:!1},{id:"sec-5-5",chapter:5,level:3,titleEn:"Connascence properties",titleZh:"\u540C\u751F\u6027\uFF08Connascence\uFF09",line:5436,anchor:"ch05.xhtml_idm45887149756352",scenarioId:"S10",isCaseStudy:!1},{id:"sec-5-6",chapter:5,level:2,titleEn:"Connascence Intersection with Bounded Context",titleZh:"\u540C\u751F\u6027\uFF08Connascence\uFF09",line:5528,anchor:"ch05.xhtml_idm45887149660208",scenarioId:"S10",isCaseStudy:!1},{id:"sec-5-7",chapter:5,level:1,titleEn:"Architectural Quanta and Granularity",titleZh:"\u67B6\u6784\u91CF\u5B50\u4E0E\u7C92\u5EA6",line:5606,anchor:"ch05.xhtml_idm45887149643872",scenarioId:"S11",isCaseStudy:!1},{id:"sec-5-8",chapter:5,level:2,titleEn:"Independently Deployable",titleZh:"\u72EC\u7ACB\u53EF\u90E8\u7F72\u6027",line:5690,anchor:"ch05.xhtml_independently_deployable_quantum_criteria",scenarioId:"S11",isCaseStudy:!1},{id:"sec-5-9",chapter:5,level:2,titleEn:"High Functional Cohesion",titleZh:"\u9AD8\u529F\u80FD\u5185\u805A",line:5740,anchor:"ch05.xhtml_idm45887149615152",scenarioId:"S11",isCaseStudy:!1},{id:"sec-5-10",chapter:5,level:2,titleEn:"High Static Coupling",titleZh:"\u9AD8\u9759\u6001\u8026\u5408\u8FB9\u754C",line:5770,anchor:"ch05.xhtml_idm45887149608048",scenarioId:"S11",isCaseStudy:!1},{id:"sec-5-11",chapter:5,level:2,titleEn:"Dynamic Quantum Coupling",titleZh:"\u52A8\u6001\u91CF\u5B50\u8026\u5408",line:6011,anchor:"ch05.xhtml_sec-dynamic-coupling",scenarioId:"S11",isCaseStudy:!1},{id:"sec-5-12",chapter:5,level:3,titleEn:"Communication",titleZh:"\u901A\u4FE1\u65B9\u5F0F\uFF08\u540C\u6B65 vs \u5F02\u6B65\uFF09",line:6047,anchor:"ch05.xhtml_idm45887149545040",scenarioId:"S11",isCaseStudy:!1},{id:"sec-5-13",chapter:5,level:3,titleEn:"Consistency",titleZh:"\u4E00\u81F4\u6027\uFF08\u5F3A\u4E00\u81F4 vs \u6700\u7EC8\u4E00\u81F4\uFF09",line:6119,anchor:"ch05.xhtml_idm45887149526144",scenarioId:"S11",isCaseStudy:!1},{id:"sec-5-14",chapter:5,level:3,titleEn:"Coordination",titleZh:"\u534F\u8C03\u6A21\u5F0F\uFF08\u7F16\u6392 vs \u7F16\u821E\uFF09",line:6141,anchor:"ch05.xhtml_idm45887149521376",scenarioId:"S11",isCaseStudy:!1},{id:"sec-5-15",chapter:5,level:1,titleEn:"Contracts",titleZh:"\u5951\u7EA6\u5149\u8C31\u4E0E\u6D88\u8D39\u8005\u9A71\u52A8\u5951\u7EA6",line:6198,anchor:"ch05.xhtml_sec_contracts",scenarioId:"S11",isCaseStudy:!1},{id:"sec-5-16",chapter:5,level:2,titleEn:"Case Study: Microservices as an Evolutionary Architecture",titleZh:"\u6F14\u5316\u67B6\u6784",line:6404,anchor:"ch05.xhtml_microservices_section",scenarioId:"S12",isCaseStudy:!0},{id:"sec-5-17",chapter:5,level:1,titleEn:"Reuse Patterns",titleZh:"\u4EE3\u7801\u4E0E\u80FD\u529B\u590D\u7528\u6A21\u5F0F",line:6687,anchor:"ch05.xhtml_sec_reuse",scenarioId:"S12",isCaseStudy:!1},{id:"sec-5-18",chapter:5,level:2,titleEn:"Effective Reuse = Abstraction + Low Volatility",titleZh:"\u6709\u6548\u590D\u7528 = \u62BD\u8C61 + \u4F4E\u6613\u53D8\u6027",line:6777,anchor:"ch05.xhtml_idm45887149148944",scenarioId:"S12",isCaseStudy:!1},{id:"sec-5-19",chapter:5,level:2,titleEn:"Sidecars and Service Mesh: Orthogonal Operational Coupling",titleZh:"Sidecar \u4E0E\u670D\u52A1\u7F51\u683C\uFF1A\u6B63\u4EA4\u8FD0\u7EF4\u8026\u5408",line:6793,anchor:"ch05.xhtml_idm45887149146320",scenarioId:"S12",isCaseStudy:!1},{id:"sec-5-20",chapter:5,level:2,titleEn:"Data Mesh: Orthogonal Data Coupling",titleZh:"\u6570\u636E\u7F51\u683C\uFF1A\u6B63\u4EA4\u6570\u636E\u8026\u5408",line:6990,anchor:"ch05.xhtml_sec_data_mesh",scenarioId:"S12",isCaseStudy:!1},{id:"sec-5-21",chapter:5,level:3,titleEn:"Definition of Data Mesh",titleZh:"\u6570\u636E\u7F51\u683C\u5B9A\u4E49",line:7012,anchor:"ch05.xhtml_idm45887149100208",scenarioId:"S12",isCaseStudy:!1},{id:"sec-5-22",chapter:5,level:3,titleEn:"Data product quantum",titleZh:"\u6570\u636E\u4EA7\u54C1\u91CF\u5B50",line:7078,anchor:"ch05.xhtml_idm45887149090240",scenarioId:"S12",isCaseStudy:!1},{id:"sec-5-23",chapter:5,level:1,titleEn:"Summary",titleZh:"\u672C\u7AE0\u5C0F\u7ED3",line:7212,anchor:"ch05.xhtml_idm45887149168432",scenarioId:"S12",isCaseStudy:!1},{id:"sec-6-1",chapter:6,level:1,titleEn:"Evolutionary Database Design",titleZh:"\u6F14\u5316\u5F0F\u6570\u636E\u5E93\u8BBE\u8BA1",line:7262,anchor:"ch06.xhtml_idm45887149049952",scenarioId:"S13",isCaseStudy:!1},{id:"sec-6-2",chapter:6,level:2,titleEn:"Evolving Schemas",titleZh:"Schema \u589E\u91CF\u6F14\u5316",line:7278,anchor:"ch06.xhtml_idm45887149046016",scenarioId:"S13",isCaseStudy:!1},{id:"sec-6-3",chapter:6,level:2,titleEn:"Shared Database Integration",titleZh:"\u5171\u4EAB\u6570\u636E\u5E93\u96C6\u6210\u89E3\u8026",line:7419,anchor:"ch06.xhtml_idm45887149045424",scenarioId:"S13",isCaseStudy:!1},{id:"sec-6-4",chapter:6,level:3,titleEn:"Option 1: No integration points, no legacy data",titleZh:"\u65B9\u6848\u4E00\uFF1A\u65E0\u96C6\u6210\u70B9\u3001\u65E0\u9057\u7559\u6570\u636E",line:7501,anchor:"ch06.xhtml_idm45887148844176",scenarioId:"S13",isCaseStudy:!1},{id:"sec-6-5",chapter:6,level:3,titleEn:"Option 2: Legacy data, but no integration points",titleZh:"\u65B9\u6848\u4E8C\uFF1A\u6709\u9057\u7559\u6570\u636E\u3001\u65E0\u96C6\u6210\u70B9",line:7528,anchor:"ch06.xhtml_idm45887148809056",scenarioId:"S13",isCaseStudy:!1},{id:"sec-6-6",chapter:6,level:3,titleEn:"Option 3: Existing data and integration points",titleZh:"\u65B9\u6848\u4E09\uFF1A\u65E2\u6709\u9057\u7559\u6570\u636E\u53C8\u6709\u96C6\u6210\u70B9",line:7558,anchor:"ch06.xhtml_idm45887148699024",scenarioId:"S13",isCaseStudy:!1},{id:"sec-6-7",chapter:6,level:1,titleEn:"Inappropriate Data Entanglement",titleZh:"\u4E0D\u5F53\u7684\u6570\u636E\u7EA0\u7F20",line:7653,anchor:"ch06.xhtml_idm45887148881504",scenarioId:"S13",isCaseStudy:!1},{id:"sec-6-8",chapter:6,level:2,titleEn:"Two-Phase Commit Transactions",titleZh:"\u4E24\u9636\u6BB5\u63D0\u4EA4\uFF082PC\uFF09\u5206\u5E03\u5F0F\u4E8B\u52A1",line:7727,anchor:"ch06.xhtml_sec_transactions",scenarioId:"S13",isCaseStudy:!1},{id:"sec-6-9",chapter:6,level:2,titleEn:"Age and Quality of Data",titleZh:"\u6570\u636E\u65F6\u6548\u4E0E\u8D28\u91CF",line:7818,anchor:"ch06.xhtml_idm45887148409168",scenarioId:"S13",isCaseStudy:!1},{id:"sec-6-10",chapter:6,level:2,titleEn:"Case Study: Evolving PenultimateWidgets' Routing",titleZh:"\u6848\u4F8B\uFF1A\u6F14\u5316 PenultimateWidgets \u8DEF\u7531\u6570\u636E",line:7885,anchor:"ch06.xhtml_idm45887148367264",scenarioId:"S13",isCaseStudy:!0},{id:"sec-6-11",chapter:6,level:1,titleEn:"From Native to Fitness Function",titleZh:"\u4ECE\u6570\u636E\u5E93\u539F\u751F\u7EA6\u675F\u8F6C\u5411\u9002\u5E94\u5EA6\u51FD\u6570",line:7988,anchor:"ch06.xhtml_idm45887148344256",scenarioId:"S14",isCaseStudy:!1},{id:"sec-6-12",chapter:6,level:2,titleEn:"Referential Integrity",titleZh:"\u53C2\u7167\u5B8C\u6574\u6027\u8FC1\u79FB",line:8014,anchor:"ch06.xhtml_idm45887148340368",scenarioId:"S14",isCaseStudy:!1},{id:"sec-6-13",chapter:6,level:2,titleEn:"Data Duplication",titleZh:"\u53D7\u63A7\u6570\u636E\u590D\u5236\u4E0E\u7F13\u5B58",line:8059,anchor:"ch06.xhtml_idm45887148331472",scenarioId:"S14",isCaseStudy:!1},{id:"sec-6-14",chapter:6,level:2,titleEn:"Replacing Triggers and Stored Procedures",titleZh:"\u5265\u79BB\u89E6\u53D1\u5668\u4E0E\u5B58\u50A8\u8FC7\u7A0B",line:8160,anchor:"ch06.xhtml_idm45887148301472",scenarioId:"S14",isCaseStudy:!1},{id:"sec-6-15",chapter:6,level:2,titleEn:"Case Study: Evolving from Relational to Nonrelational",titleZh:"\u6848\u4F8B\uFF1A\u5173\u7CFB\u578B\u8F6C\u5411\u975E\u5173\u7CFB\u578B\u6570\u636E\u5B58\u50A8",line:8230,anchor:"ch06.xhtml_idm45887148284784",scenarioId:"S14",isCaseStudy:!0},{id:"sec-6-16",chapter:6,level:1,titleEn:"Summary",titleZh:"\u672C\u7AE0\u5C0F\u7ED3",line:8294,anchor:"ch06.xhtml_idm45887148272896",scenarioId:"S14",isCaseStudy:!1},{id:"sec-7-1",chapter:7,level:1,titleEn:"Principles of Evolutionary Architecture",titleZh:"\u6F14\u5316\u67B6\u6784",line:8357,anchor:"ch07.xhtml_idm45887148261424",scenarioId:"S15",isCaseStudy:!1},{id:"sec-7-2",chapter:7,level:2,titleEn:"Last Responsible Moment",titleZh:"\u6700\u540E\u8D23\u4EFB\u65F6\u523B",line:8364,anchor:"ch07.xhtml_idm45887148259824",scenarioId:"S15",isCaseStudy:!1},{id:"sec-7-3",chapter:7,level:2,titleEn:"Architect and Develop for Evolvability",titleZh:"\u9762\u5411\u53EF\u6F14\u5316\u6027\u8BBE\u8BA1\u4E0E\u5F00\u53D1",line:8395,anchor:"ch07.xhtml_idm45887148253584",scenarioId:"S15",isCaseStudy:!1},{id:"sec-7-4",chapter:7,level:2,titleEn:"Postel's Law",titleZh:"\u6CE2\u65AF\u7279\u5C14\u6CD5\u5219\uFF08\u5BBD\u8FDB\u4E25\u51FA\uFF09",line:8423,anchor:"ch07.xhtml_idm45887148247904",scenarioId:"S15",isCaseStudy:!1},{id:"sec-7-5",chapter:7,level:2,titleEn:"Architect for Testability",titleZh:"\u9762\u5411\u53EF\u6D4B\u8BD5\u6027\u67B6\u6784",line:8472,anchor:"ch07.xhtml_idm45887148235344",scenarioId:"S15",isCaseStudy:!1},{id:"sec-7-6",chapter:7,level:2,titleEn:"Conway's Law",titleZh:"\u5EB7\u5A01\u5B9A\u5F8B",line:8501,anchor:"ch07.xhtml_idm45887148230384",scenarioId:"S15",isCaseStudy:!1},{id:"sec-7-7",chapter:7,level:1,titleEn:"Mechanics",titleZh:"\u6F14\u5316\u6784\u5EFA\u4E09\u6B65\u529B\u5B66",line:8518,anchor:"ch07.xhtml_idm45887148226336",scenarioId:"S15",isCaseStudy:!1},{id:"sec-7-8",chapter:7,level:2,titleEn:"Step 1: Identify Dimensions Affected by Evolution",titleZh:"\u7B2C\u4E00\u6B65\uFF1A\u8BC6\u522B\u53D7\u6F14\u5316\u5F71\u54CD\u7684\u7EF4\u5EA6",line:8527,anchor:"ch07.xhtml_idm45887148223280",scenarioId:"S15",isCaseStudy:!1},{id:"sec-7-9",chapter:7,level:2,titleEn:"Step 2: Define Fitness Function(s) for Each Dimension",titleZh:"\u7B2C\u4E8C\u6B65\uFF1A\u4E3A\u6BCF\u4E2A\u7EF4\u5EA6\u5B9A\u4E49\u9002\u5E94\u5EA6\u51FD\u6570",line:8552,anchor:"ch07.xhtml_idm45887148217472",scenarioId:"S15",isCaseStudy:!1},{id:"sec-7-10",chapter:7,level:2,titleEn:"Step 3: Use Deployment Pipelines to Automate Fitness Functions",titleZh:"\u90E8\u7F72\u6D41\u6C34\u7EBF",line:8575,anchor:"ch07.xhtml_idm45887148212912",scenarioId:"S15",isCaseStudy:!1},{id:"sec-7-11",chapter:7,level:1,titleEn:"Greenfield Projects",titleZh:"\u7EFF\u5730\u65B0\u5EFA\u9879\u76EE",line:8623,anchor:"ch07.xhtml_idm45887148204272",scenarioId:"S15",isCaseStudy:!1},{id:"sec-7-12",chapter:7,level:1,titleEn:"Retrofitting Existing Architectures",titleZh:"\u6539\u9020\u5B58\u91CF\u67B6\u6784",line:8651,anchor:"ch07.xhtml_idm45887148200704",scenarioId:"S15",isCaseStudy:!1},{id:"sec-7-13",chapter:7,level:2,titleEn:"Appropriate Coupling and Cohesion",titleZh:"\u6070\u5F53\u7684\u8026\u5408\u4E0E\u5185\u805A",line:8668,anchor:"ch07.xhtml_idm45887148194032",scenarioId:"S15",isCaseStudy:!1},{id:"sec-7-14",chapter:7,level:2,titleEn:"COTS Implications",titleZh:"\u5546\u7528\u73B0\u8D27\u8F6F\u4EF6\uFF08COTS\uFF09\u7684\u5F71\u54CD",line:8768,anchor:"ch07.xhtml_idm45887148176672",scenarioId:"S15",isCaseStudy:!1},{id:"sec-7-15",chapter:7,level:1,titleEn:"Migrating Architectures",titleZh:"\u8FC1\u79FB\u67B6\u6784\u8DEF\u5F84",line:8858,anchor:"ch07.xhtml_migrating_architectures_xref",scenarioId:"S15",isCaseStudy:!1},{id:"sec-7-16",chapter:7,level:2,titleEn:"Migration Steps",titleZh:"\u67B6\u6784\u8FC1\u79FB\u6B65\u9AA4",line:8931,anchor:"ch07.xhtml_idm45887148143200",scenarioId:"S15",isCaseStudy:!1},{id:"sec-7-17",chapter:7,level:2,titleEn:"Evolving Module Interactions",titleZh:"\u6F14\u5316\u6A21\u5757\u95F4\u4F9D\u8D56\u4E0E\u5171\u4EAB\u5E93\u62C6\u5206",line:9050,anchor:"ch07.xhtml_idm45887148116160",scenarioId:"S15",isCaseStudy:!1},{id:"sec-7-18",chapter:7,level:1,titleEn:"Guidelines for Building Evolutionary Architectures",titleZh:"\u6F14\u5316\u67B6\u6784",line:9263,anchor:"ch07.xhtml_idm45887148156960",scenarioId:"S16",isCaseStudy:!1},{id:"sec-7-19",chapter:7,level:2,titleEn:"Remove Needless Variability",titleZh:"\u6D88\u9664\u65E0\u8C13\u5DEE\u5F02\u4E0E\u96EA\u82B1\u670D\u52A1\u5668",line:9301,anchor:"ch07.xhtml_idm45887148051392",scenarioId:"S16",isCaseStudy:!1},{id:"sec-7-20",chapter:7,level:2,titleEn:"Make Decisions Reversible",titleZh:"\u8BA9\u5173\u952E\u67B6\u6784\u51B3\u7B56\u53EF\u9006",line:9419,anchor:"ch07.xhtml_idm45887148032688",scenarioId:"S16",isCaseStudy:!1},{id:"sec-7-21",chapter:7,level:2,titleEn:"Prefer Evolvable over Predictable",titleZh:"\u4F18\u5148\u53EF\u6F14\u5316\u800C\u975E\u53EF\u9884\u6D4B",line:9459,anchor:"ch07.xhtml_idm45887148019792",scenarioId:"S16",isCaseStudy:!1},{id:"sec-7-22",chapter:7,level:2,titleEn:"Build Anticorruption Layers",titleZh:"\u6784\u5EFA\u9632\u8150\u5C42\uFF08ACL\uFF09",line:9508,anchor:"ch07.xhtml_idm45887148004768",scenarioId:"S16",isCaseStudy:!1},{id:"sec-7-23",chapter:7,level:2,titleEn:"Build Sacrificial Architectures",titleZh:"\u5584\u7528\u53EF\u5F03\u67B6\u6784\uFF08Sacrificial Architecture\uFF09",line:9642,anchor:"ch07.xhtml_idm45887148004112",scenarioId:"S16",isCaseStudy:!1},{id:"sec-7-24",chapter:7,level:2,titleEn:"Mitigate External Change",titleZh:"\u7F13\u89E3\u5916\u90E8\u751F\u6001\u53D8\u66F4\u51B2\u51FB",line:9750,anchor:"ch07.xhtml_idm45887147946640",scenarioId:"S16",isCaseStudy:!1},{id:"sec-7-25",chapter:7,level:2,titleEn:"Updating Libraries Versus Frameworks",titleZh:"\u5347\u7EA7\u5E93 vs \u5347\u7EA7\u6846\u67B6",line:9868,anchor:"ch07.xhtml_idm45887147921408",scenarioId:"S16",isCaseStudy:!1},{id:"sec-7-26",chapter:7,level:2,titleEn:"Version Services Internally",titleZh:"\u670D\u52A1\u5185\u90E8\u7248\u672C\u5316\u6F14\u8FDB",line:9941,anchor:"ch07.xhtml_service_versioning",scenarioId:"S16",isCaseStudy:!1},{id:"sec-7-27",chapter:7,level:2,titleEn:"Case Study: Evolving PenultimateWidgets' Ratings",titleZh:"\u6848\u4F8B\uFF1A\u6F14\u5316 PenultimateWidgets \u8BC4\u5206\u670D\u52A1",line:9985,anchor:"ch07.xhtml_idm45887147895056",scenarioId:"S16",isCaseStudy:!0},{id:"sec-7-28",chapter:7,level:1,titleEn:"Fitness Function-Driven Architecture",titleZh:"\u9002\u5E94\u5EA6\u51FD\u6570\u9A71\u52A8\u67B6\u6784\uFF08FFDA\uFF09",line:10081,anchor:"ch07.xhtml_idm45887148058288",scenarioId:"S16",isCaseStudy:!1},{id:"sec-7-29",chapter:7,level:1,titleEn:"Summary",titleZh:"\u672C\u7AE0\u5C0F\u7ED3",line:10156,anchor:"ch07.xhtml_idm45887147856976",scenarioId:"S16",isCaseStudy:!1},{id:"sec-8-1",chapter:8,level:1,titleEn:"Technical Architecture",titleZh:"\u6280\u672F\u67B6\u6784\u9677\u9631\u4E0E\u53CD\u6A21\u5F0F",line:10214,anchor:"ch08.xhtml_idm45887147841744",scenarioId:"S17",isCaseStudy:!1},{id:"sec-8-2",chapter:8,level:2,titleEn:"Antipattern: Last 10% Trap and Low Code/No Code",titleZh:"\u53CD\u6A21\u5F0F\uFF1A\u6700\u540E 10% \u9677\u9631\u4E0E\u4F4E\u4EE3\u7801/\u65E0\u4EE3\u7801",line:10221,anchor:"ch08.xhtml_last_10_trap",scenarioId:"S17",isCaseStudy:!1},{id:"sec-8-3",chapter:8,level:2,titleEn:"Case Study: Reuse at PenultimateWidgets",titleZh:"\u6848\u4F8B\uFF1APenultimateWidgets \u8FC7\u5EA6\u590D\u7528\u6559\u8BAD",line:10283,anchor:"ch08.xhtml_idm45887147828208",scenarioId:"S17",isCaseStudy:!0},{id:"sec-8-4",chapter:8,level:2,titleEn:"Antipattern: Vendor King",titleZh:"\u53CD\u6A21\u5F0F\uFF1A\u5546\u738B\uFF08Vendor King\uFF09",line:10352,anchor:"ch08.xhtml_vendor_king",scenarioId:"S17",isCaseStudy:!1},{id:"sec-8-5",chapter:8,level:2,titleEn:"Pitfall: Leaky Abstractions",titleZh:"\u9677\u9631\uFF1A\u6F0F\u6C34\u62BD\u8C61",line:10443,anchor:"ch08.xhtml_idm45887147796208",scenarioId:"S17",isCaseStudy:!1},{id:"sec-8-6",chapter:8,level:2,titleEn:"Pitfall: Resume-Driven Development",titleZh:"\u9677\u9631\uFF1A\u7B80\u5386\u9A71\u52A8\u5F00\u53D1\uFF08RDD\uFF09",line:10558,anchor:"ch08.xhtml_idm45887147795616",scenarioId:"S17",isCaseStudy:!1},{id:"sec-8-7",chapter:8,level:1,titleEn:"Incremental Change",titleZh:"\u589E\u91CF\u53D8\u66F4",line:10592,anchor:"ch08.xhtml_idm45887147762608",scenarioId:"S18",isCaseStudy:!1},{id:"sec-8-8",chapter:8,level:2,titleEn:"Antipattern: Inappropriate Governance",titleZh:"\u53CD\u6A21\u5F0F\uFF1A\u4E0D\u5F53\u6CBB\u7406",line:10611,anchor:"ch08.xhtml_idm45887147756400",scenarioId:"S18",isCaseStudy:!1},{id:"sec-8-9",chapter:8,level:2,titleEn:'Case Study: "Just Enough" Governance at PenultimateWidgets',titleZh:"\u6848\u4F8B\uFF1A\u201C\u6070\u5230\u597D\u5904\u201D\u7684\u6CBB\u7406",line:10750,anchor:"ch08.xhtml_idm45887147729552",scenarioId:"S18",isCaseStudy:!0},{id:"sec-8-10",chapter:8,level:2,titleEn:"Pitfall: Lack of Speed to Release",titleZh:"\u9677\u9631\uFF1A\u53D1\u5E03\u901F\u5EA6\u7F13\u6162",line:10796,anchor:"ch08.xhtml_idm45887147716944",scenarioId:"S18",isCaseStudy:!1},{id:"sec-8-11",chapter:8,level:1,titleEn:"Business Concerns",titleZh:"\u5546\u4E1A\u4E0E\u89C4\u5212\u9677\u9631",line:10910,anchor:"ch08.xhtml_idm45887147716352",scenarioId:"S18",isCaseStudy:!1},{id:"sec-8-12",chapter:8,level:2,titleEn:"Pitfall: Product Customization",titleZh:"\u9677\u9631\uFF1A\u65E0\u8282\u5236\u4EA7\u54C1\u5B9A\u5236\u5316",line:10926,anchor:"ch08.xhtml_sec_customization",scenarioId:"S18",isCaseStudy:!1},{id:"sec-8-13",chapter:8,level:2,titleEn:"Antipattern: Reporting Atop the System of Record",titleZh:"\u53CD\u6A21\u5F0F\uFF1A\u5728\u6838\u5FC3\u8BB0\u5F55\u7CFB\u7EDF\u4E0A\u786C\u505A\u62A5\u8868",line:10979,anchor:"ch08.xhtml_idm45887147673024",scenarioId:"S18",isCaseStudy:!1},{id:"sec-8-14",chapter:8,level:2,titleEn:"Pitfall: Excessively Long Planning Horizons",titleZh:"\u9677\u9631\uFF1A\u8D85\u957F\u50F5\u5316\u89C4\u5212\u5468\u671F",line:11037,anchor:"ch08.xhtml_idm45887147664688",scenarioId:"S18",isCaseStudy:!1},{id:"sec-8-15",chapter:8,level:1,titleEn:"Summary",titleZh:"\u672C\u7AE0\u5C0F\u7ED3",line:11094,anchor:"ch08.xhtml_idm45887147654224",scenarioId:"S18",isCaseStudy:!1},{id:"sec-9-1",chapter:9,level:1,titleEn:"Organizational Factors",titleZh:"\u7EC4\u7EC7\u4E0E\u56E2\u961F\u56E0\u7D20",line:11141,anchor:"ch09.xhtml_idm45887147641840",scenarioId:"S19",isCaseStudy:!1},{id:"sec-9-2",chapter:9,level:2,titleEn:"Don't Fight Conway's Law",titleZh:"\u5EB7\u5A01\u5B9A\u5F8B",line:11155,anchor:"ch09.xhtml_sec_conway",scenarioId:"S19",isCaseStudy:!1},{id:"sec-9-3",chapter:9,level:3,titleEn:"Default to cross-functional teams",titleZh:"\u9ED8\u8BA4\u7EC4\u5EFA\u8DE8\u804C\u80FD\u5C0F\u961F",line:11321,anchor:"ch09.xhtml_idm45887147596528",scenarioId:"S19",isCaseStudy:!1},{id:"sec-9-4",chapter:9,level:3,titleEn:"Organize teams around business capabilities",titleZh:"\u56F4\u7ED5\u4E1A\u52A1\u80FD\u529B\u800C\u975E\u6280\u672F\u5C42\u5212\u961F",line:11512,anchor:"ch09.xhtml_idm45887147563152",scenarioId:"S19",isCaseStudy:!1},{id:"sec-9-5",chapter:9,level:3,titleEn:"Balance cognitive load with business capabilities",titleZh:"\u5E73\u8861\u56E2\u961F\u8BA4\u77E5\u8D1F\u8377\u4E0E\u4E1A\u52A1\u8FB9\u754C",line:11552,anchor:"ch09.xhtml_idm45887147555872",scenarioId:"S19",isCaseStudy:!1},{id:"sec-9-6",chapter:9,level:3,titleEn:"Think product over project",titleZh:"\u4EE5\u4EA7\u54C1\u601D\u7EF4\u66FF\u4EE3\u9879\u76EE\u601D\u7EF4",line:11619,anchor:"ch09.xhtml_idm45887147538656",scenarioId:"S19",isCaseStudy:!1},{id:"sec-9-7",chapter:9,level:3,titleEn:"Avoid excessively large teams",titleZh:"\u907F\u514D\u8FC7\u5EA6\u81A8\u80C0\u7684\u5927\u56E2\u961F",line:11676,anchor:"ch09.xhtml_idm45887147527504",scenarioId:"S19",isCaseStudy:!1},{id:"sec-9-8",chapter:9,level:3,titleEn:"Team coupling characteristics",titleZh:"\u56E2\u961F\u8026\u5408\u7279\u5F81",line:11736,anchor:"ch09.xhtml_idm45887147507648",scenarioId:"S19",isCaseStudy:!1},{id:"sec-9-9",chapter:9,level:2,titleEn:"Culture",titleZh:"\u7EC4\u7EC7\u6587\u5316",line:11764,anchor:"ch09.xhtml_idm45887147500576",scenarioId:"S20",isCaseStudy:!1},{id:"sec-9-10",chapter:9,level:2,titleEn:"Culture of Experimentation",titleZh:"\u9F13\u52B1\u5B9E\u9A8C\u7684\u5DE5\u7A0B\u6587\u5316",line:11858,anchor:"ch09.xhtml_idm45887147499984",scenarioId:"S20",isCaseStudy:!1},{id:"sec-9-11",chapter:9,level:2,titleEn:"CFO and Budgeting",titleZh:"CFO \u89C6\u89D2\u4E0E\u9884\u7B97\u6A21\u5F0F\u8F6C\u578B",line:11964,anchor:"ch09.xhtml_idm45887147463728",scenarioId:"S20",isCaseStudy:!1},{id:"sec-9-12",chapter:9,level:1,titleEn:"The Business Case",titleZh:"\u6F14\u5316\u67B6\u6784\u7684\u5546\u4E1A\u8BBA\u8BC1",line:12037,anchor:"ch09.xhtml_idm45887147427968",scenarioId:"S20",isCaseStudy:!1},{id:"sec-9-13",chapter:9,level:2,titleEn:"Hypothesis- and Data-Driven Development",titleZh:"\u5047\u8BBE\u9A71\u52A8\u4E0E\u6570\u636E\u9A71\u52A8\u5F00\u53D1",line:12061,anchor:"ch09.xhtml_idm45887147422784",scenarioId:"S20",isCaseStudy:!1},{id:"sec-9-14",chapter:9,level:2,titleEn:"Fitness Functions as Experimental Media",titleZh:"\u4F5C\u4E3A\u5B9E\u9A8C\u5A92\u4ECB\u7684\u9002\u5E94\u5EA6\u51FD\u6570",line:12171,anchor:"ch09.xhtml_idm45887147422160",scenarioId:"S20",isCaseStudy:!1},{id:"sec-9-15",chapter:9,level:3,titleEn:"Case study: UDP communications",titleZh:"\u901A\u4FE1\u65B9\u5F0F\uFF08\u540C\u6B65 vs \u5F02\u6B65\uFF09",line:12190,anchor:"ch09.xhtml_idm45887147396896",scenarioId:"S20",isCaseStudy:!0},{id:"sec-9-16",chapter:9,level:3,titleEn:"Case study: Security dependencies",titleZh:"\u6848\u4F8B\uFF1A\u5B89\u5168\u4F9D\u8D56\u6F0F\u6D1E\u626B\u63CF\u5B9E\u9A8C",line:12263,anchor:"ch09.xhtml_idm45887147374432",scenarioId:"S20",isCaseStudy:!0},{id:"sec-9-17",chapter:9,level:3,titleEn:"Case study: Concurrency fitness function",titleZh:"\u6848\u4F8B\uFF1A\u5E76\u53D1\u80FD\u529B\u9A8C\u8BC1\u9002\u5E94\u5EA6\u51FD\u6570",line:12304,anchor:"ch09.xhtml_idm45887147365136",scenarioId:"S20",isCaseStudy:!0},{id:"sec-9-18",chapter:9,level:3,titleEn:"Case study: Fidelity fitness function",titleZh:"\u6848\u4F8B\uFF1A\u4FDD\u771F\u5EA6\u7B49\u4EF7\u54CD\u5E94\u9A8C\u8BC1\u5B9E\u9A8C",line:12370,anchor:"ch09.xhtml_idm45887147347120",scenarioId:"S20",isCaseStudy:!0},{id:"sec-9-19",chapter:9,level:1,titleEn:"Building Enterprise Fitness Functions",titleZh:"\u6784\u5EFA\u4F01\u4E1A\u7EA7\u9002\u5E94\u5EA6\u51FD\u6570",line:12417,anchor:"ch09.xhtml_idm45887147336352",scenarioId:"S21",isCaseStudy:!1},{id:"sec-9-20",chapter:9,level:2,titleEn:"Case Study: Zero-Day Security Vulnerability",titleZh:"\u6848\u4F8B\uFF1A\u4F01\u4E1A\u7EA7\u96F6\u65E5\u5B89\u5168\u6F0F\u6D1E\u5E94\u6025",line:12437,anchor:"ch09.xhtml_idm45887147329824",scenarioId:"S21",isCaseStudy:!0},{id:"sec-9-21",chapter:9,level:2,titleEn:"Carving Out Bounded Contexts Within Existing Integration Architecture",titleZh:"\u96C6\u6210\u67B6\u6784\u6CBB\u7406",line:12508,anchor:"ch09.xhtml_idm45887147317072",scenarioId:"S21",isCaseStudy:!1},{id:"sec-9-22",chapter:9,level:1,titleEn:"Where Do You Start?",titleZh:"\u4ECE\u4F55\u5904\u7740\u624B\u843D\u5730\uFF1F",line:12643,anchor:"ch09.xhtml_idm45887147280688",scenarioId:"S21",isCaseStudy:!1},{id:"sec-9-23",chapter:9,level:2,titleEn:"Low-Hanging Fruit",titleZh:"\u4F4E\u5782\u679C\u5B9E\u5207\u5165",line:12658,anchor:"ch09.xhtml_idm45887147277168",scenarioId:"S21",isCaseStudy:!1},{id:"sec-9-24",chapter:9,level:2,titleEn:"Highest Value First",titleZh:"\u6700\u9AD8\u4EF7\u503C\u4F18\u5148",line:12692,anchor:"ch09.xhtml_idm45887147271936",scenarioId:"S21",isCaseStudy:!1},{id:"sec-9-25",chapter:9,level:2,titleEn:"Testing",titleZh:"\u6D4B\u8BD5\u4F53\u7CFB\u5148\u884C",line:12716,anchor:"ch09.xhtml_idm45887147268608",scenarioId:"S21",isCaseStudy:!1},{id:"sec-9-26",chapter:9,level:2,titleEn:"Infrastructure",titleZh:"\u57FA\u7840\u8BBE\u65BD\u5148\u884C",line:12749,anchor:"ch09.xhtml_idm45887147263056",scenarioId:"S21",isCaseStudy:!1},{id:"sec-9-27",chapter:9,level:2,titleEn:"Case Study: Enterprise Architecture at PenultimateWidgets",titleZh:"\u4F01\u4E1A\u7EA7\u67B6\u6784\u5E73\u53F0",line:12830,anchor:"ch09.xhtml_idm45887147253232",scenarioId:"S21",isCaseStudy:!0},{id:"sec-9-28",chapter:9,level:1,titleEn:"Future State?",titleZh:"\u6F14\u5316\u67B6\u6784\u7684\u672A\u6765\u56FE\u666F",line:12872,anchor:"ch09.xhtml_idm45887147246592",scenarioId:"S22",isCaseStudy:!1},{id:"sec-9-29",chapter:9,level:2,titleEn:"Fitness Functions Using AI",titleZh:"\u57FA\u4E8E AI \u7684\u9002\u5E94\u5EA6\u51FD\u6570",line:12900,anchor:"ch09.xhtml_idm45887147240720",scenarioId:"S22",isCaseStudy:!1},{id:"sec-9-30",chapter:9,level:2,titleEn:"Generative Testing",titleZh:"\u6D4B\u8BD5\u4F53\u7CFB\u5148\u884C",line:12925,anchor:"ch09.xhtml_idm45887147234256",scenarioId:"S22",isCaseStudy:!1},{id:"sec-9-31",chapter:9,level:1,titleEn:"Why (or Why Not)?",titleZh:"\u4E3A\u4F55\u91C7\u7528\uFF08\u6216\u4F55\u65F6\u4E0D\u8BE5\u91C7\u7528\uFF09\uFF1F",line:12953,anchor:"ch09.xhtml_idm45887147228032",scenarioId:"S22",isCaseStudy:!1},{id:"sec-9-32",chapter:9,level:2,titleEn:"Why Should a Company Decide to Build an Evolutionary Architecture?",titleZh:"\u6F14\u5316\u67B6\u6784",line:12961,anchor:"ch09.xhtml_idm45887147226576",scenarioId:"S22",isCaseStudy:!1},{id:"sec-9-33",chapter:9,level:3,titleEn:"Predictable versus evolvable",titleZh:"\u53EF\u9884\u6D4B vs \u53EF\u6F14\u5316",line:12975,anchor:"ch09.xhtml_idm45887147221648",scenarioId:"S22",isCaseStudy:!1},{id:"sec-9-34",chapter:9,level:3,titleEn:"Scale",titleZh:"\u89C4\u6A21\u5316\u6269\u5F20",line:13011,anchor:"ch09.xhtml_idm45887147213520",scenarioId:"S22",isCaseStudy:!1},{id:"sec-9-35",chapter:9,level:3,titleEn:"Advanced business capabilities",titleZh:"\u9AD8\u9636\u4E1A\u52A1\u80FD\u529B",line:13052,anchor:"ch09.xhtml_idm45887147204064",scenarioId:"S22",isCaseStudy:!1},{id:"sec-9-36",chapter:9,level:3,titleEn:"Cycle time as a business metric",titleZh:"\u5C06\u4EA4\u4ED8\u5468\u671F\u4F5C\u4E3A\u6838\u5FC3\u5546\u4E1A\u6307\u6807",line:13075,anchor:"ch09.xhtml_idm45887147200464",scenarioId:"S22",isCaseStudy:!1},{id:"sec-9-37",chapter:9,level:3,titleEn:"Isolating architectural characteristics at the quantum level",titleZh:"\u5728\u91CF\u5B50\u7EA7\u9694\u79BB\u67B6\u6784\u7279\u6027",line:13117,anchor:"ch09.xhtml_idm45887147189360",scenarioId:"S22",isCaseStudy:!1},{id:"sec-9-38",chapter:9,level:3,titleEn:"Adaptation versus evolution",titleZh:"\u6743\u5B9C\u4FEE\u8865\uFF08\u9002\u5E94\uFF09vs \u6839\u672C\u6F14\u5316",line:13142,anchor:"ch09.xhtml_idm45887147186720",scenarioId:"S22",isCaseStudy:!1},{id:"sec-9-39",chapter:9,level:2,titleEn:"Why Would a Company Choose Not to Build an Evolutionary Architecture?",titleZh:"\u6F14\u5316\u67B6\u6784",line:13187,anchor:"ch09.xhtml_idm45887147177552",scenarioId:"S22",isCaseStudy:!1},{id:"sec-9-40",chapter:9,level:3,titleEn:"Can't evolve a Big Ball of Mud",titleZh:"\u5927\u6CE5\u7403\uFF08Big Ball of Mud\uFF09\u65E0\u6CD5\u76F4\u63A5\u6F14\u5316",line:13199,anchor:"ch09.xhtml_idm45887147173152",scenarioId:"S22",isCaseStudy:!1},{id:"sec-9-41",chapter:9,level:3,titleEn:"Other architectural characteristics dominate",titleZh:"\u5176\u4ED6\u67B6\u6784\u7279\u6027\u5360\u636E\u538B\u5012\u6027\u6743\u91CD",line:13225,anchor:"ch09.xhtml_idm45887147167808",scenarioId:"S22",isCaseStudy:!1},{id:"sec-9-42",chapter:9,level:3,titleEn:"Sacrificial architecture",titleZh:"\u6218\u7565\u6027\u53EF\u5F03\u67B6\u6784",line:13254,anchor:"ch09.xhtml_idm45887147162528",scenarioId:"S22",isCaseStudy:!1},{id:"sec-9-43",chapter:9,level:3,titleEn:"Planning on closing the business soon",titleZh:"\u77ED\u671F\u5185\u8BA1\u5212\u5173\u505C\u7684\u4E1A\u52A1",line:13283,anchor:"ch09.xhtml_idm45887147154800",scenarioId:"S22",isCaseStudy:!1},{id:"sec-9-44",chapter:9,level:1,titleEn:"Summary",titleZh:"\u672C\u7AE0\u5C0F\u7ED3",line:13301,anchor:"ch09.xhtml_idm45887147151248",scenarioId:"S22",isCaseStudy:!1}],caseStudies:[{id:"cs-2-1",chapter:2,titleEn:"Case Study: Triggered or Continuous?",titleZh:"\u6848\u4F8B\uFF1A\u89E6\u53D1\u5F0F\u8FD8\u662F\u6301\u7EED\u5F0F\uFF1F",line:1786,anchor:"ch02.xhtml_idm45887154835968",scenarioId:"S03",sectionId:"sec-2-5"},{id:"cs-3-2",chapter:3,titleEn:"Case Study: Adding Fitness Functions to PenultimateWidgets' Invoicing Service",titleZh:"\u6848\u4F8B\uFF1APenultimateWidgets \u8D26\u5355\u670D\u52A1\u6CBB\u7406",line:2617,anchor:"ch03.xhtml_idm45887155082176",scenarioId:"S05",sectionId:"sec-3-3"},{id:"cs-3-3",chapter:3,titleEn:"Case Study: Validating API Consistency in an Automated Build",titleZh:"\u6848\u4F8B\uFF1A\u5728\u81EA\u52A8\u6784\u5EFA\u4E2D\u6821\u9A8C API \u4E00\u81F4\u6027",line:2750,anchor:"ch03.xhtml_idm45887154435856",scenarioId:"S05",sectionId:"sec-3-4"},{id:"cs-4-4",chapter:4,titleEn:"Case Study: Availability Fitness Function",titleZh:"\u6848\u4F8B\uFF1A\u53EF\u7528\u6027\u9002\u5E94\u5EA6\u51FD\u6570",line:4023,anchor:"ch04.xhtml_idm45887157881200",scenarioId:"S08",sectionId:"sec-4-17"},{id:"cs-4-5",chapter:4,titleEn:"Case Study: Load-Testing Along with Canary Releases",titleZh:"\u6848\u4F8B\uFF1A\u91D1\u4E1D\u96C0\u53D1\u5E03\u534F\u540C\u8D1F\u8F7D\u538B\u6D4B",line:4071,anchor:"ch04.xhtml_idm45887157871424",scenarioId:"S08",sectionId:"sec-4-18"},{id:"cs-4-6",chapter:4,titleEn:"Case Study: What to Port?",titleZh:"\u6848\u4F8B\uFF1A\u8BE5\u8FC1\u79FB\u54EA\u4E9B\u529F\u80FD\uFF1F",line:4132,anchor:"ch04.xhtml_idm45887155593888",scenarioId:"S08",sectionId:"sec-4-19"},{id:"cs-4-7",chapter:4,titleEn:"Case Study: Choosing How to Implement a Fitness Function",titleZh:"\u6848\u4F8B\uFF1A\u9009\u62E9\u9002\u5E94\u5EA6\u51FD\u6570\u7684\u5B9E\u73B0\u8DEF\u5F84",line:4372,anchor:"ch04.xhtml_idm45887155702784",scenarioId:"S08",sectionId:"sec-4-23"},{id:"cs-4-8",chapter:4,titleEn:"Case Study: Architectural Restructuring While Deploying 60 Times per Day",titleZh:"\u6848\u4F8B\uFF1A\u65E5\u5747\u90E8\u7F72 60 \u6B21\u540C\u65F6\u91CD\u6784\u67B6\u6784",line:4770,anchor:"ch04.xhtml_ARwhileD60TD",scenarioId:"S09",sectionId:"sec-4-26"},{id:"cs-5-9",chapter:5,titleEn:"Case Study: Microservices as an Evolutionary Architecture",titleZh:"\u6F14\u5316\u67B6\u6784",line:6404,anchor:"ch05.xhtml_microservices_section",scenarioId:"S12",sectionId:"sec-5-16"},{id:"cs-6-10",chapter:6,titleEn:"Case Study: Evolving PenultimateWidgets' Routing",titleZh:"\u6848\u4F8B\uFF1A\u6F14\u5316 PenultimateWidgets \u8DEF\u7531\u6570\u636E",line:7885,anchor:"ch06.xhtml_idm45887148367264",scenarioId:"S13",sectionId:"sec-6-10"},{id:"cs-6-11",chapter:6,titleEn:"Case Study: Evolving from Relational to Nonrelational",titleZh:"\u6848\u4F8B\uFF1A\u5173\u7CFB\u578B\u8F6C\u5411\u975E\u5173\u7CFB\u578B\u6570\u636E\u5B58\u50A8",line:8230,anchor:"ch06.xhtml_idm45887148284784",scenarioId:"S14",sectionId:"sec-6-15"},{id:"cs-7-12",chapter:7,titleEn:"Case Study: Evolving PenultimateWidgets' Ratings",titleZh:"\u6848\u4F8B\uFF1A\u6F14\u5316 PenultimateWidgets \u8BC4\u5206\u670D\u52A1",line:9985,anchor:"ch07.xhtml_idm45887147895056",scenarioId:"S16",sectionId:"sec-7-27"},{id:"cs-8-13",chapter:8,titleEn:"Case Study: Reuse at PenultimateWidgets",titleZh:"\u6848\u4F8B\uFF1APenultimateWidgets \u8FC7\u5EA6\u590D\u7528\u6559\u8BAD",line:10283,anchor:"ch08.xhtml_idm45887147828208",scenarioId:"S17",sectionId:"sec-8-3"},{id:"cs-8-14",chapter:8,titleEn:'Case Study: "Just Enough" Governance at PenultimateWidgets',titleZh:"\u6848\u4F8B\uFF1A\u201C\u6070\u5230\u597D\u5904\u201D\u7684\u6CBB\u7406",line:10750,anchor:"ch08.xhtml_idm45887147729552",scenarioId:"S18",sectionId:"sec-8-9"},{id:"cs-9-15",chapter:9,titleEn:"Case study: UDP communications",titleZh:"\u901A\u4FE1\u65B9\u5F0F\uFF08\u540C\u6B65 vs \u5F02\u6B65\uFF09",line:12190,anchor:"ch09.xhtml_idm45887147396896",scenarioId:"S20",sectionId:"sec-9-15"},{id:"cs-9-16",chapter:9,titleEn:"Case study: Security dependencies",titleZh:"\u6848\u4F8B\uFF1A\u5B89\u5168\u4F9D\u8D56\u6F0F\u6D1E\u626B\u63CF\u5B9E\u9A8C",line:12263,anchor:"ch09.xhtml_idm45887147374432",scenarioId:"S20",sectionId:"sec-9-16"},{id:"cs-9-17",chapter:9,titleEn:"Case study: Concurrency fitness function",titleZh:"\u6848\u4F8B\uFF1A\u5E76\u53D1\u80FD\u529B\u9A8C\u8BC1\u9002\u5E94\u5EA6\u51FD\u6570",line:12304,anchor:"ch09.xhtml_idm45887147365136",scenarioId:"S20",sectionId:"sec-9-17"},{id:"cs-9-18",chapter:9,titleEn:"Case study: Fidelity fitness function",titleZh:"\u6848\u4F8B\uFF1A\u4FDD\u771F\u5EA6\u7B49\u4EF7\u54CD\u5E94\u9A8C\u8BC1\u5B9E\u9A8C",line:12370,anchor:"ch09.xhtml_idm45887147347120",scenarioId:"S20",sectionId:"sec-9-18"},{id:"cs-9-19",chapter:9,titleEn:"Case Study: Zero-Day Security Vulnerability",titleZh:"\u6848\u4F8B\uFF1A\u4F01\u4E1A\u7EA7\u96F6\u65E5\u5B89\u5168\u6F0F\u6D1E\u5E94\u6025",line:12437,anchor:"ch09.xhtml_idm45887147329824",scenarioId:"S21",sectionId:"sec-9-20"},{id:"cs-9-20",chapter:9,titleEn:"Case Study: Enterprise Architecture at PenultimateWidgets",titleZh:"\u4F01\u4E1A\u7EA7\u67B6\u6784\u5E73\u53F0",line:12830,anchor:"ch09.xhtml_idm45887147253232",scenarioId:"S21",sectionId:"sec-9-27"}],sidebars:[{id:"sb-1-1",chapter:1,titleEn:"Why We Didn't Have Microservices in the Year 2000",titleZh:"Why We Didn't Have Microservices in the Year 2000",line:661,anchor:"ch01.xhtml_idm45887158972096",scenarioId:"S01"},{id:"sb-1-2",chapter:1,titleEn:"The Many Names of Architecture Characteristics",titleZh:"The Many Names of Architecture Characteristics",line:721,anchor:"ch01.xhtml_idm45887155717920",scenarioId:"S01"},{id:"sb-1-3",chapter:1,titleEn:"Do Agile Projects Need Architecture?",titleZh:"Do Agile Projects Need Architecture?",line:760,anchor:"ch01.xhtml_idm45887154866640",scenarioId:"S01"},{id:"sb-2-4",chapter:2,titleEn:"Synthetic Transactions",titleZh:"Synthetic Transactions",line:1701,anchor:"ch02.xhtml_idm45887154593744",scenarioId:"S03"},{id:"sb-2-5",chapter:2,titleEn:"PenultimateWidgets and the Enterprise Architecture Spreadsheet",titleZh:"\u4F01\u4E1A\u7EA7\u67B6\u6784\u5E73\u53F0",line:2105,anchor:"ch02.xhtml_idm45887158936800",scenarioId:"S03"},{id:"sb-3-6",chapter:3,titleEn:"Continuous Integration Versus Deployment Pipelines",titleZh:"\u90E8\u7F72\u6D41\u6C34\u7EBF",line:2420,anchor:"ch03.xhtml_idm45887155464352",scenarioId:"S04"},{id:"sb-3-7",chapter:3,titleEn:"QA in Production",titleZh:"QA in Production",line:2576,anchor:"ch03.xhtml_idm45887154586464",scenarioId:"S04"},{id:"sb-4-8",chapter:4,titleEn:"What's a Good Value for Cyclomatic Complexity?",titleZh:"\u5708\u590D\u6742\u5EA6\u4E0E\u201C\u8D76\u7F8A\u5F0F\u201D\u6CBB\u7406",line:3532,anchor:"ch04.xhtml_idm45887158478224",scenarioId:"S06"},{id:"sb-4-9",chapter:4,titleEn:"Chaos Engineering",titleZh:"Chaos Engineering",line:4509,anchor:"ch04.xhtml_sec-chaos",scenarioId:"S08"},{id:"sb-4-10",chapter:4,titleEn:"Frozen Caveman Antipattern",titleZh:"Frozen Caveman Antipattern",line:4705,anchor:"ch04.xhtml_frozen-caveman",scenarioId:"S09"},{id:"sb-5-11",chapter:5,titleEn:"Sapir-Whorf Hypothesis",titleZh:"Sapir-Whorf Hypothesis",line:5274,anchor:"ch05.xhtml_sb_sw",scenarioId:"S10"},{id:"sb-5-12",chapter:5,titleEn:"Orthogonal Coupling",titleZh:"Orthogonal Coupling",line:6951,anchor:"ch05.xhtml_sb-orthogonal-coupling",scenarioId:"S12"},{id:"sb-6-13",chapter:6,titleEn:"Data Teams, Vendors, and Tool Choices",titleZh:"Data Teams, Vendors, and Tool Choices",line:7681,anchor:"ch06.xhtml_idm45887148415184",scenarioId:"S13"},{id:"sb-7-14",chapter:7,titleEn:"Refactoring Versus Restructuring",titleZh:"Refactoring Versus Restructuring",line:8730,anchor:"ch07.xhtml_idm45887148184992",scenarioId:"S15"},{id:"sb-7-15",chapter:7,titleEn:"The Hazards of Snowflakes",titleZh:"The Hazards of Snowflakes",line:9372,anchor:"ch07.xhtml_idm45887148039920",scenarioId:"S16"},{id:"sb-7-16",chapter:7,titleEn:"The 11 Lines of Code That Broke the Internet",titleZh:"The 11 Lines of Code That Broke the Internet",line:9778,anchor:"ch07.xhtml_idm45887147939520",scenarioId:"S16"},{id:"sb-8-17",chapter:8,titleEn:"Forced Decoupling",titleZh:"Forced Decoupling",line:10696,anchor:"ch08.xhtml_idm45887147741920",scenarioId:"S18"},{id:"sb-9-18",chapter:9,titleEn:`Amazon's "Two Pizza" Teams`,titleZh:`Amazon's "Two Pizza" Teams`,line:11429,anchor:"ch09.xhtml_idm45887147574960",scenarioId:"S19"},{id:"sb-9-19",chapter:9,titleEn:"Finding New Resources via Automating DevOps",titleZh:"DevOps \u4E0E\u6DF7\u6C8C\u5DE5\u7A0B",line:11472,anchor:"ch09.xhtml_idm45887147568448",scenarioId:"S19"},{id:"sb-9-20",chapter:9,titleEn:"Infrastructure Always Impacts Architecture",titleZh:"\u57FA\u7840\u8BBE\u65BD\u5148\u884C",line:12776,anchor:"ch09.xhtml_idm45887147258640",scenarioId:"S21"}],figures:[{id:"fig-1-1",chapter:1,number:"1-1",captionEn:'The entire scope of software architecture encompasses requirements plus architecture characteristics: the "-ilities" of software',captionZh:'\u56FE 1-1\uFF5CThe entire scope of software architecture encompasses requirements plus architecture characteristics: the "-ilities" of software',altEn:"bea2 0101",anchor:"ch01.xhtml_fig_arch_overview",line:699,scenarioId:"S01",archetype:"ecosystem-dimensions"},{id:"fig-1-2",chapter:1,number:"1-2",captionEn:"An architecture consists of requirements and other dimensions, each protected by fitness functions",captionZh:"\u56FE 1-2\uFF5CAn architecture consists of requirements and other dimensions, each protected by fitness functions",altEn:"bea2 0102",anchor:"ch01.xhtml_fig_ff_definition",line:1009,scenarioId:"S01",archetype:"sentinel-shield"},{id:"fig-1-3",chapter:1,number:"1-3",captionEn:"The evolution of popular programming languages",captionZh:"\u56FE 1-3\uFF5CThe evolution of popular programming languages",altEn:"bea2 0103",anchor:"ch01.xhtml_programming_language_evolution",line:1085,scenarioId:"S01",archetype:"metric-curve"},{id:"fig-2-1",chapter:2,number:"2-1",captionEn:"Fitness functions encompass a wide variety of tools and techniques",captionZh:"\u56FE 2-1\uFF5CFitness functions encompass a wide variety of tools and techniques",altEn:"fitness functions encompass a wide variety of tools and techniques",anchor:"ch02.xhtml_ch02-ff_scope",line:1401,scenarioId:"S02",archetype:"sentinel-shield"},{id:"fig-2-2",chapter:2,number:"2-2",captionEn:"A cycle exists when components have a cyclic dependency",captionZh:"\u56FE 2-2\uFF5CA cycle exists when components have a cyclic dependency",altEn:"A cycle exists when components have a cyclic dependency.",anchor:"ch02.xhtml_ch02-comp-cycles",line:1451,scenarioId:"S02",archetype:"cycle-graph"},{id:"fig-2-3",chapter:2,number:"2-3",captionEn:"Component cycles represented as packages in Java",captionZh:"\u56FE 2-3\uFF5CComponent cycles represented as packages in Java",altEn:"Component cycles represented as packages in Java.",anchor:"ch02.xhtml_ch02-java-cycles",line:1480,scenarioId:"S02",archetype:"cycle-graph"},{id:"fig-2-4",chapter:2,number:"2-4",captionEn:"Set of orchestrated microservices, where communication should not exist between nonorchestrator services",captionZh:"\u56FE 2-4\uFF5C\u901A\u4FE1\u65B9\u5F0F\uFF08\u540C\u6B65 vs \u5F02\u6B65\uFF09",altEn:"Set of orchestrated microservices, where communication should not exist between nonorchestrator services",anchor:"ch02.xhtml_ch02-cont-vs-triggered-orchestration",line:1802,scenarioId:"S03",archetype:"quantum-topology"},{id:"fig-2-5",chapter:2,number:"2-5",captionEn:"System-wide versus individual fitness functions",captionZh:"\u56FE 2-5\uFF5CSystem-wide versus individual fitness functions",altEn:"bea2 0205",anchor:"ch02.xhtml_fig_system_vs_indiv_ff",line:2166,scenarioId:"S03",archetype:"sentinel-shield"},{id:"fig-3-1",chapter:3,number:"3-1",captionEn:"Initial configuration of PenultimateWidgets' component deployment",captionZh:"\u56FE 3-1\uFF5CInitial configuration of PenultimateWidgets' component deployment",altEn:"bea2 0301",anchor:"ch03.xhtml_fig_widgetco_initial",line:2279,scenarioId:"S04",archetype:"ecosystem-dimensions"},{id:"fig-3-2",chapter:3,number:"3-2",captionEn:"Deploying with an improved star rating service showing the addition of the half-star rating",captionZh:"\u56FE 3-2\uFF5CDeploying with an improved star rating service showing the addition of the half-star rating",altEn:"bea2 0302",anchor:"ch03.xhtml_fig_widgetco_intermediate",line:2308,scenarioId:"S04",archetype:"ecosystem-dimensions"},{id:"fig-3-3",chapter:3,number:"3-3",captionEn:"All services now use the improved star rating service",captionZh:"\u56FE 3-3\uFF5CAll services now use the improved star rating service",altEn:"bea2 0303",anchor:"ch03.xhtml_fig_widgetco_final",line:2328,scenarioId:"S04",archetype:"ecosystem-dimensions"},{id:"fig-3-4",chapter:3,number:"3-4",captionEn:"Deployment pipeline stages",captionZh:"\u56FE 3-4\uFF5CDeployment pipeline stages",altEn:"bea2 0305",anchor:"ch03.xhtml_fig_pipeline_stages",line:2469,scenarioId:"S04",archetype:"pipeline"},{id:"fig-3-5",chapter:3,number:"3-5",captionEn:"A deployment pipeline with fitness functions added as stages",captionZh:"\u56FE 3-5\uFF5CA deployment pipeline with fitness functions added as stages",altEn:"bea2 0306",anchor:"ch03.xhtml_fig_deployment_pipeline_ff",line:2491,scenarioId:"S04",archetype:"pipeline"},{id:"fig-3-6",chapter:3,number:"3-6",captionEn:"Deployment pipeline fan-out to test multiple scenarios",captionZh:"\u56FE 3-6\uFF5CDeployment pipeline fan-out to test multiple scenarios",altEn:"bea2 0307",anchor:"ch03.xhtml_fig_pipeline_fanout",line:2529,scenarioId:"S04",archetype:"pipeline"},{id:"fig-3-7",chapter:3,number:"3-7",captionEn:"PenultimateWidgets' deployment pipeline",captionZh:"\u56FE 3-7\uFF5CPenultimateWidgets' deployment pipeline",altEn:"bea2 0308",anchor:"ch03.xhtml_penwid_pipeline",line:2663,scenarioId:"S05",archetype:"pipeline"},{id:"fig-3-8",chapter:3,number:"3-8",captionEn:"A consistency fitness function as part of a deployment pipeline",captionZh:"\u56FE 3-8\uFF5C\u4E00\u81F4\u6027\uFF08\u5F3A\u4E00\u81F4 vs \u6700\u7EC8\u4E00\u81F4\uFF09",altEn:"Consistency fitness function as part of deployment pipeline",anchor:"ch03.xhtml_ch03-consistency-st01",line:2772,scenarioId:"S05",archetype:"pipeline"},{id:"fig-3-9",chapter:3,number:"3-9",captionEn:"Second stage of consistency verification",captionZh:"\u56FE 3-9\uFF5C\u4E00\u81F4\u6027\uFF08\u5F3A\u4E00\u81F4 vs \u6700\u7EC8\u4E00\u81F4\uFF09",altEn:"Second stage of consistency verification",anchor:"ch03.xhtml_ch03-consistency-st02",line:2820,scenarioId:"S05",archetype:"pipeline"},{id:"fig-3-10",chapter:3,number:"3-10",captionEn:"Third stage of consistency verification, for integration architecture",captionZh:"\u56FE 3-10\uFF5C\u96C6\u6210\u67B6\u6784\u6CBB\u7406",altEn:"Third stage of consistency verification, for integration architecture",anchor:"ch03.xhtml_ch03-consistency-st03",line:2849,scenarioId:"S05",archetype:"pipeline"},{id:"fig-3-11",chapter:3,number:"3-11",captionEn:"Consumer-driven contracts use tests to establish contracts between a provider and consumer(s)",captionZh:"\u56FE 3-11\uFF5C\u5951\u7EA6\u5149\u8C31\u4E0E\u6D88\u8D39\u8005\u9A71\u52A8\u5951\u7EA6",altEn:"bea2 0312",anchor:"ch03.xhtml_fig_cdc",line:2858,scenarioId:"S05",archetype:"pipeline"},{id:"fig-4-1",chapter:4,number:"4-1",captionEn:"Overview of fitness functions",captionZh:"\u56FE 4-1\uFF5COverview of fitness functions",altEn:"Overview of fitness functions",anchor:"ch04.xhtml_ch04-overview",line:3087,scenarioId:"S06",archetype:"sentinel-shield"},{id:"fig-4-2",chapter:4,number:"4-2",captionEn:"Component-level coupling in a Big-Ball-of-Mud architecture",captionZh:"\u56FE 4-2\uFF5CComponent-level coupling in a Big-Ball-of-Mud architecture",altEn:"Component-level coupling in a big ball of mud architecture",anchor:"ch04.xhtml_evar_0403",line:3157,scenarioId:"S06",archetype:"cycle-graph"},{id:"fig-4-3",chapter:4,number:"4-3",captionEn:"JDepend in Eclipse analysis view of coupling relationships",captionZh:"\u56FE 4-3\uFF5CJDepend in Eclipse analysis view of coupling relationships",altEn:"JDepend view of coupling relationships",anchor:"ch04.xhtml_fig-decomposition-patterns-tf-matrix",line:3182,scenarioId:"S06",archetype:"dsm-matrix"},{id:"fig-4-4",chapter:4,number:"4-4",captionEn:"Dependency structure matrix from IntelliJ",captionZh:"\u56FE 4-4\uFF5CDependency structure matrix from IntelliJ",altEn:"Dependency Structure Matrix from IntelliJ",anchor:"ch04.xhtml_ch04-intellij-DSM",line:3213,scenarioId:"S06",archetype:"dsm-matrix"},{id:"fig-4-5",chapter:4,number:"4-5",captionEn:"Normalized distance from the main sequence for a particular component",captionZh:"\u56FE 4-5\uFF5CNormalized distance from the main sequence for a particular component",altEn:"Distance from the Main Sequence illustration",anchor:"ch04.xhtml_ch-measuring-normalized",line:3326,scenarioId:"S06",archetype:"main-sequence"},{id:"fig-4-6",chapter:4,number:"4-6",captionEn:"Zones of uselessness and pain",captionZh:"\u56FE 4-6\uFF5CZones of uselessness and pain",altEn:"Zones of Uselessness and Pain illustrated",anchor:"ch04.xhtml_ch-measuring-zones",line:3349,scenarioId:"S06",archetype:"main-sequence"},{id:"fig-4-7",chapter:4,number:"4-7",captionEn:"NDepend output for distance from the main sequence for the NUnit testing library",captionZh:"\u56FE 4-7\uFF5C\u6D4B\u8BD5\u4F53\u7CFB\u5148\u884C",altEn:"NDepend output for Distance from the Main Sequence for the NUnit testing library",anchor:"ch04.xhtml_ch04-ndepend",line:3365,scenarioId:"S06",archetype:"main-sequence"},{id:"fig-4-8",chapter:4,number:"4-8",captionEn:"Cyclomatic complexity for the decision function",captionZh:"\u56FE 4-8\uFF5C\u5708\u590D\u6742\u5EA6\u4E0E\u201C\u8D76\u7F8A\u5F0F\u201D\u6CBB\u7406",altEn:"Cyclomatic Complexity illustration",anchor:"ch04.xhtml_fig_simplecc",line:3517,scenarioId:"S06",archetype:"metric-curve"},{id:"fig-4-9",chapter:4,number:"4-9",captionEn:"Declarative package dependencies in Java",captionZh:"\u56FE 4-9\uFF5C\u5305\u4F9D\u8D56\u89C4\u5219\u6821\u9A8C",altEn:"Declarative package dependencies in Java",anchor:"ch04.xhtml_ch04-AU-class-dep",line:3721,scenarioId:"S07",archetype:"archunit-layers"},{id:"fig-4-10",chapter:4,number:"4-10",captionEn:"Package dependency governance",captionZh:"\u56FE 4-10\uFF5CPackage dependency governance",altEn:"Package dependency governance",anchor:"ch04.xhtml_ch04-AU-Package_Dependency_Checks2",line:3753,scenarioId:"S07",archetype:"archunit-layers"},{id:"fig-4-11",chapter:4,number:"4-11",captionEn:"Dependency checks allowing and disallowing access",captionZh:"\u56FE 4-11\uFF5CDependency checks allowing and disallowing access",altEn:"Class dependency checks allowing and disallowing",anchor:"ch04.xhtml_ch04-AU-Class_Dependency_Checks",line:3797,scenarioId:"S07",archetype:"module-split"},{id:"fig-4-12",chapter:4,number:"4-12",captionEn:"Governing inheritance dependencies",captionZh:"\u56FE 4-12\uFF5CGoverning inheritance dependencies",altEn:"Governing inheritance dependencies",anchor:"ch04.xhtml_ch04-AU-Inheritance_Checks",line:3845,scenarioId:"S07",archetype:"archunit-layers"},{id:"fig-4-13",chapter:4,number:"4-13",captionEn:"Governing proper annotation use",captionZh:"\u56FE 4-13\uFF5CGoverning proper annotation use",altEn:"Governing proper annotation use",anchor:"ch04.xhtml_ch04-AU-Annotation_Checks",line:3886,scenarioId:"S07",archetype:"archunit-layers"},{id:"fig-4-14",chapter:4,number:"4-14",captionEn:"Using components to define a layered architecture",captionZh:"\u56FE 4-14\uFF5CUsing components to define a layered architecture",altEn:"Using components to define a layered architecture",anchor:"ch04.xhtml_ch04-AU-layer-check",line:3933,scenarioId:"S07",archetype:"archunit-layers"},{id:"fig-4-15",chapter:4,number:"4-15",captionEn:"Availability verification fitness function",captionZh:"\u56FE 4-15\uFF5CAvailability verification fitness function",altEn:"Availabilty verificatino fitness function",anchor:"ch04.xhtml_ch09-ex-ff-availabilty",line:4048,scenarioId:"S08",archetype:"sentinel-shield"},{id:"fig-4-16",chapter:4,number:"4-16",captionEn:"Canary-releasing auto-scaling to provide support and increase confidence",captionZh:"\u56FE 4-16\uFF5CCanary-releasing auto-scaling to provide support and increase confidence",altEn:"Canary Releasing auto-scaling to prove support and increase confidence",anchor:"ch04.xhtml_ch04-ex-ff-canary",line:4100,scenarioId:"S08",archetype:"pipeline"},{id:"fig-4-17",chapter:4,number:"4-17",captionEn:"Governing communication between microservices",captionZh:"\u56FE 4-17\uFF5C\u901A\u4FE1\u65B9\u5F0F\uFF08\u540C\u6B65 vs \u5F02\u6B65\uFF09",altEn:"Governing communication between microservices",anchor:"ch04.xhtml_ch04-cont-vs-triggered-orchestration",line:4281,scenarioId:"S08",archetype:"quantum-topology"},{id:"fig-4-18",chapter:4,number:"4-18",captionEn:"Grading message governance",captionZh:"\u56FE 4-18\uFF5CGrading message governance",altEn:"Grading message governance",anchor:"ch04.xhtml_ch04-grade-setup",line:4387,scenarioId:"S08",archetype:"message-flow"},{id:"fig-4-19",chapter:4,number:"4-19",captionEn:"Counting the number of messages sent and received",captionZh:"\u56FE 4-19\uFF5CCounting the number of messages sent and received",altEn:"Counting the number of messages sent and received",anchor:"ch04.xhtml_ch04-grade-FF2",line:4408,scenarioId:"S08",archetype:"message-flow"},{id:"fig-4-20",chapter:4,number:"4-20",captionEn:"Using correlation IDs to ensure reliability",captionZh:"\u56FE 4-20\uFF5CUsing correlation IDs to ensure reliability",altEn:"Using correlation ids to ensure reliability",anchor:"ch04.xhtml_ch04-grade-FF1",line:4432,scenarioId:"S08",archetype:"message-flow"},{id:"fig-4-21",chapter:4,number:"4-21",captionEn:"Chart showing the reliability of messages in an orchestrated workflow",captionZh:"\u56FE 4-21\uFF5CChart showing the reliability of messages in an orchestrated workflow",altEn:"Chart showing the reliability of messages in an orchestrated workflow",anchor:"ch04.xhtml_ch04-msg-ff-chart",line:4463,scenarioId:"S08",archetype:"message-flow"},{id:"fig-4-22",chapter:4,number:"4-22",captionEn:"Applications as ad hoc compositions of services",captionZh:"\u56FE 4-22\uFF5CApplications as ad hoc compositions of services",altEn:"Applications as ad hoc compositions of services",anchor:"ch04.xhtml_ch09-platform-setup",line:4655,scenarioId:"S09",archetype:"ecosystem-dimensions"},{id:"fig-4-23",chapter:4,number:"4-23",captionEn:"Building platforms to hide implementation details",captionZh:"\u56FE 4-23\uFF5CBuilding platforms to hide implementation details",altEn:"Building platforms to hide implementation details",anchor:"ch04.xhtml_ch09-platform-solution",line:4676,scenarioId:"S09",archetype:"module-split"},{id:"fig-4-24",chapter:4,number:"4-24",captionEn:"Governance workflow with Jupyter notebook",captionZh:"\u56FE 4-24\uFF5CGovernance workflow with Jupyter notebook",altEn:"Governance workflow with Jupyter notebook",anchor:"ch04.xhtml_ch04-jupyter-workflow",line:5089,scenarioId:"S09",archetype:"ecosystem-dimensions"},{id:"fig-4-25",chapter:4,number:"4-25",captionEn:"The output of graph analysis",captionZh:"\u56FE 4-25\uFF5CThe output of graph analysis",altEn:"The output of graph analysis",anchor:"ch04.xhtml_ch04-jupyter-output",line:5112,scenarioId:"S09",archetype:"dsm-matrix"},{id:"fig-4-26",chapter:4,number:"4-26",captionEn:"Fitness functions act as guardrails no matter what the road is made of",captionZh:"\u56FE 4-26\uFF5CFitness functions act as guardrails no matter what the road is made of",altEn:"fitness functions act as guard rails no matter what the road is made from",anchor:"ch04.xhtml_ch04-guardrails",line:5163,scenarioId:"S09",archetype:"sentinel-shield"},{id:"fig-5-1",chapter:5,number:"5-1",captionEn:"The strength of connascence provides a good refactoring guide",captionZh:"\u56FE 5-1\uFF5C\u540C\u751F\u6027\uFF08Connascence\uFF09",altEn:"The strength of connascence provides a good refactoring guide",anchor:"ch05.xhtml_ch-modularity-conn-strength",line:5462,scenarioId:"S10",archetype:"spectrum-scale"},{id:"fig-5-2",chapter:5,number:"5-2",captionEn:"Monolithic architectures always have a quantum of one",captionZh:"\u56FE 5-2\uFF5CMonolithic architectures always have a quantum of one",altEn:"architecture topologies with a quantum of one",anchor:"ch05.xhtml_fig-arch-vs-design-single-quantum-1",line:5795,scenarioId:"S11",archetype:"quantum-topology"},{id:"fig-5-3",chapter:5,number:"5-3",captionEn:"A mediated event-driven architecture has a single architecture quantum",captionZh:"\u56FE 5-3\uFF5CA mediated event-driven architecture has a single architecture quantum",altEn:"user interface and database both represent coupling points in architecture",anchor:"ch05.xhtml_fig-arch-vs-design-mediator-quantum",line:5824,scenarioId:"S11",archetype:"quantum-topology"},{id:"fig-5-4",chapter:5,number:"5-4",captionEn:"Even a distributed architecture such as a broker-style event-driven architecture can be a single quantum",captionZh:"\u56FE 5-4\uFF5CEven a distributed architecture such as a broker-style event-driven architecture can be a single quantum",altEn:"A broker EDA can still be a single architecture quantum because of a common coupling point",anchor:"ch05.xhtml_fig-arch-vs-design-single-quantum-EDA",line:5847,scenarioId:"S11",archetype:"quantum-topology"},{id:"fig-5-5",chapter:5,number:"5-5",captionEn:"An event-driven architecture with two quanta",captionZh:"\u56FE 5-5\uFF5CAn event-driven architecture with two quanta",altEn:"An event-driven architecture with two quanta",anchor:"ch05.xhtml_fig-discerning-multi-quanta-EDA",line:5888,scenarioId:"S11",archetype:"quantum-topology"},{id:"fig-5-6",chapter:5,number:"5-6",captionEn:"Microservices may form their own quanta",captionZh:"\u56FE 5-6\uFF5CMicroservices may form their own quanta",altEn:"microservices are highly decoupled and can therefore form individual quanta",anchor:"ch05.xhtml_fig-discerning-microservice-api-quanta",line:5904,scenarioId:"S11",archetype:"quantum-topology"},{id:"fig-5-7",chapter:5,number:"5-7",captionEn:"A tightly coupled user interface can reduce a microservices architecture quantum to one",captionZh:"\u56FE 5-7\uFF5CA tightly coupled user interface can reduce a microservices architecture quantum to one",altEn:"Tightly coupling a user interface reduces the quantum to one",anchor:"ch05.xhtml_fig-discerning-mono-ui-quantum",line:5928,scenarioId:"S11",archetype:"quantum-topology"},{id:"fig-5-8",chapter:5,number:"5-8",captionEn:"In a micro-frontend architecture, each service + user interface component forms an architecture quantum",captionZh:"\u56FE 5-8\uFF5CIn a micro-frontend architecture, each service + user interface component forms an architecture quantum",altEn:"Micro-frontends allow for services + user interfaces to form a single architecture quantum",anchor:"ch05.xhtml_fig-discerning-microFE-quanta",line:5960,scenarioId:"S11",archetype:"quantum-topology"},{id:"fig-5-9",chapter:5,number:"5-9",captionEn:"A shared database forms a coupling point between two systems, creating a single quantum",captionZh:"\u56FE 5-9\uFF5CA shared database forms a coupling point between two systems, creating a single quantum",altEn:"an integration database coupling two systems",anchor:"ch05.xhtml_fig-discerning-aq-shared-db",line:5989,scenarioId:"S11",archetype:"expand-contract"},{id:"fig-5-10",chapter:5,number:"5-10",captionEn:"A synchronous call waits for a response from the receiver",captionZh:"\u56FE 5-10\uFF5CA synchronous call waits for a response from the receiver",altEn:"synchronous call waits for return from receiver",anchor:"ch05.xhtml_fig-discern-sync-base",line:6060,scenarioId:"S11",archetype:"message-flow"},{id:"fig-5-11",chapter:5,number:"5-11",captionEn:"Asynchronous communication allows parallel processing",captionZh:"\u56FE 5-11\uFF5C\u901A\u4FE1\u65B9\u5F0F\uFF08\u540C\u6B65 vs \u5F02\u6B65\uFF09",altEn:"Asynchronous communication allows parallel behavior",anchor:"ch05.xhtml_fig-discern-async-base",line:6085,scenarioId:"S11",archetype:"message-flow"},{id:"fig-5-12",chapter:5,number:"5-12",captionEn:"The dimensions of dynamic quantum coupling",captionZh:"\u56FE 5-12\uFF5C\u52A8\u6001\u91CF\u5B50\u8026\u5408",altEn:"Dimensions of dynamic quantum coupling",anchor:"ch05.xhtml_fig-discern-aq-dyn-dimensions",line:6165,scenarioId:"S11",archetype:"quantum-topology"},{id:"fig-5-13",chapter:5,number:"5-13",captionEn:"The spectrum of contract types from strict to loose",captionZh:"\u56FE 5-13\uFF5CThe spectrum of contract types from strict to loose",altEn:"spectrum of contract types",anchor:"ch05.xhtml_fig-contracts-spectrum",line:6239,scenarioId:"S11",archetype:"pipeline"},{id:"fig-5-14",chapter:5,number:"5-14",captionEn:"The architectural quantum in microservices encompasses the service and all its dependent parts",captionZh:"\u56FE 5-14\uFF5CThe architectural quantum in microservices encompasses the service and all its dependent parts",altEn:"bea2 0514",anchor:"ch05.xhtml_fig_arch_quanta",line:6428,scenarioId:"S12",archetype:"quantum-topology"},{id:"fig-5-15",chapter:5,number:"5-15",captionEn:"The domain dimension is embedded within technical architecture",captionZh:"\u56FE 5-15\uFF5C\u6280\u672F\u67B6\u6784\u9677\u9631\u4E0E\u53CD\u6A21\u5F0F",altEn:"bea2 0515",anchor:"ch05.xhtml_fig_embeddeddomain",line:6470,scenarioId:"S12",archetype:"ecosystem-dimensions"},{id:"fig-5-16",chapter:5,number:"5-16",captionEn:"Microservices architectures partition across domain lines, embedding the technical architecture",captionZh:"\u56FE 5-16\uFF5C\u6280\u672F\u67B6\u6784\u9677\u9631\u4E0E\u53CD\u6A21\u5F0F",altEn:"bea2 0516",anchor:"ch05.xhtml_fig_msAsDomainPerspective",line:6496,scenarioId:"S12",archetype:"quantum-topology"},{id:"fig-5-17",chapter:5,number:"5-17",captionEn:"The Hexagonal Pattern separated domain logic from technical coupling",captionZh:"\u56FE 5-17\uFF5CThe Hexagonal Pattern separated domain logic from technical coupling",altEn:"hexagonal architecture pattern illustration",anchor:"ch05.xhtml_fig-reuse-patterns-hexagonal",line:6841,scenarioId:"S12",archetype:"mesh-sidecar"},{id:"fig-5-18",chapter:5,number:"5-18",captionEn:"Two microservices that share the same operational capabilities",captionZh:"\u56FE 5-18\uFF5CTwo microservices that share the same operational capabilities",altEn:"two services with similar operational capabilities",anchor:"ch05.xhtml_fig-reuse-patterns-ms-premesh",line:6868,scenarioId:"S12",archetype:"mesh-sidecar"},{id:"fig-5-19",chapter:5,number:"5-19",captionEn:"When each microservice includes a common component, architects can establish links between them for consistent control",captionZh:"\u56FE 5-19\uFF5CWhen each microservice includes a common component, architects can establish links between them for consistent control",altEn:"microservices including a sidecar component and service plane",anchor:"ch05.xhtml_fig-reuse-patterns-sidecar-service-pane",line:6892,scenarioId:"S12",archetype:"quantum-topology"},{id:"fig-5-20",chapter:5,number:"5-20",captionEn:"A service mesh is a set of operational links between services",captionZh:"\u56FE 5-20\uFF5CA service mesh is a set of operational links between services",altEn:"illustration of a service mesh linkage",anchor:"ch05.xhtml_fig-reuse-patterns-servicemesh",line:6929,scenarioId:"S12",archetype:"mesh-sidecar"},{id:"fig-5-21",chapter:5,number:"5-21",captionEn:"Structure of a data product quantum",captionZh:"\u56FE 5-21\uFF5C\u6570\u636E\u4EA7\u54C1\u91CF\u5B50",altEn:"Structure of a Data Product Quantum",anchor:"ch05.xhtml_fig-data-mesh-domain",line:7099,scenarioId:"S12",archetype:"quantum-topology"},{id:"fig-5-22",chapter:5,number:"5-22",captionEn:"The data product quantum acts as a separate but highly coupled adjunct to a service",captionZh:"\u56FE 5-22\uFF5C\u6570\u636E\u4EA7\u54C1\u91CF\u5B50",altEn:"data and operational sidecars",anchor:"ch05.xhtml_fig-data-mesh-data-sidecar",line:7136,scenarioId:"S12",archetype:"quantum-topology"},{id:"fig-6-1",chapter:6,number:"6-1",captionEn:"Using the database as an integration point",captionZh:"\u56FE 6-1\uFF5CUsing the database as an integration point",altEn:"bea2 0601",anchor:"ch06.xhtml_fig_integ_in_database",line:7430,scenarioId:"S13",archetype:"expand-contract"},{id:"fig-6-2",chapter:6,number:"6-2",captionEn:"The Expand/Contract pattern for database refactoring",captionZh:"\u56FE 6-2\uFF5CThe Expand/Contract pattern for database refactoring",altEn:"bea2 0602",anchor:"ch06.xhtml_fig_expand_contract",line:7459,scenarioId:"S13",archetype:"pipeline"},{id:"fig-6-3",chapter:6,number:"6-3",captionEn:"The three states of Expand/Contract refactoring",captionZh:"\u56FE 6-3\uFF5CThe three states of Expand/Contract refactoring",altEn:"bea2 0603",anchor:"ch06.xhtml_fig_expandcontract_states",line:7482,scenarioId:"S13",archetype:"pipeline"},{id:"fig-6-4",chapter:6,number:"6-4",captionEn:"Starting point for new routing implementation",captionZh:"\u56FE 6-4\uFF5CStarting point for new routing implementation",altEn:"bea2 0604",anchor:"ch06.xhtml_fig_widgetco_route_start",line:7907,scenarioId:"S13",archetype:"expand-contract"},{id:"fig-6-5",chapter:6,number:"6-5",captionEn:"The transitional state, where the service supports both versions of routing",captionZh:"\u56FE 6-5\uFF5CThe transitional state, where the service supports both versions of routing",altEn:"bea2 0605",anchor:"ch06.xhtml_fig_widgetco_routes_middle",line:7930,scenarioId:"S13",archetype:"expand-contract"},{id:"fig-6-6",chapter:6,number:"6-6",captionEn:"The ending state of the routing tables",captionZh:"\u56FE 6-6\uFF5CThe ending state of the routing tables",altEn:"bea2 0606",anchor:"ch06.xhtml_fig_widgetco_routes_end",line:7949,scenarioId:"S13",archetype:"expand-contract"},{id:"fig-6-7",chapter:6,number:"6-7",captionEn:"Using event-based data synchronization to handle referential integrity",captionZh:"\u56FE 6-7\uFF5C\u53C2\u7167\u5B8C\u6574\u6027\u8FC1\u79FB",altEn:"Using event-based data synchronization to handle referential integrity",anchor:"ch06.xhtml_ch06-data-sync",line:8037,scenarioId:"S14",archetype:"ecosystem-dimensions"},{id:"fig-6-8",chapter:6,number:"6-8",captionEn:"Managing shared information in a distributed architecture",captionZh:"\u56FE 6-8\uFF5CManaging shared information in a distributed architecture",altEn:"Managing shared information in a distributed architecture",anchor:"ch06.xhtml_ch06-data-dupe1",line:8090,scenarioId:"S14",archetype:"ecosystem-dimensions"},{id:"fig-6-9",chapter:6,number:"6-9",captionEn:"Modeling shared information as a service",captionZh:"\u56FE 6-9\uFF5CModeling shared information as a service",altEn:"Modeling shared information as a service",anchor:"ch06.xhtml_ch06-data-dupe2",line:8102,scenarioId:"S14",archetype:"ecosystem-dimensions"},{id:"fig-6-10",chapter:6,number:"6-10",captionEn:"Using caching for read-only access",captionZh:"\u56FE 6-10\uFF5CUsing caching for read-only access",altEn:"Using caching for read-only access",anchor:"ch06.xhtml_ch06-data-dupe3",line:8123,scenarioId:"S14",archetype:"ecosystem-dimensions"},{id:"fig-6-11",chapter:6,number:"6-11",captionEn:"Extracting database code into services",captionZh:"\u56FE 6-11\uFF5CExtracting database code into services",altEn:"bea2 0611",anchor:"ch06.xhtml_fig_extract-from-database",line:8185,scenarioId:"S14",archetype:"expand-contract"},{id:"fig-6-12",chapter:6,number:"6-12",captionEn:"Building a broader data context to preserve stored procedures",captionZh:"\u56FE 6-12\uFF5CBuilding a broader data context to preserve stored procedures",altEn:"Building a broader data context to preserve store procedures",anchor:"ch06.xhtml_ch06-data-domain",line:8209,scenarioId:"S14",archetype:"ecosystem-dimensions"},{id:"fig-6-13",chapter:6,number:"6-13",captionEn:"PenultimateWidgets' migration from a monolith to a microservices architecture",captionZh:"\u56FE 6-13\uFF5CPenultimateWidgets' migration from a monolith to a microservices architecture",altEn:"PenultimateWidgets migration from a monolith to a microservices architecture",anchor:"ch06.xhtml_ch06-PW-migration",line:8259,scenarioId:"S14",archetype:"quantum-topology"},{id:"fig-7-1",chapter:7,number:"7-1",captionEn:'A monolith architecture as the starting point for migration, a "share everything" architecture',captionZh:'\u56FE 7-1\uFF5CA monolith architecture as the starting point for migration, a "share everything" architecture',altEn:"bea2 0701",anchor:"ch07.xhtml_img_servicebase_start",line:8958,scenarioId:"S15",archetype:"expand-contract"},{id:"fig-7-2",chapter:7,number:"7-2",captionEn:'The service-based, "share as little as possible" end result of the migration',captionZh:'\u56FE 7-2\uFF5CThe service-based, "share as little as possible" end result of the migration',altEn:"bea2 0702",anchor:"ch07.xhtml_fig_servicebase_end",line:8987,scenarioId:"S15",archetype:"ecosystem-dimensions"},{id:"fig-7-3",chapter:7,number:"7-3",captionEn:"Modules with efferent and afferent coupling",captionZh:"\u56FE 7-3\uFF5CModules with efferent and afferent coupling",altEn:"bea2 0703",anchor:"ch07.xhtml_fig_sharedlib",line:9062,scenarioId:"S15",archetype:"module-split"},{id:"fig-7-4",chapter:7,number:"7-4",captionEn:"Modules with a common dependency",captionZh:"\u56FE 7-4\uFF5CModules with a common dependency",altEn:"bea2 0704",anchor:"ch07.xhtml_fig_shared_red",line:9080,scenarioId:"S15",archetype:"module-split"},{id:"fig-7-5",chapter:7,number:"7-5",captionEn:"Splitting the shared dependency",captionZh:"\u56FE 7-5\uFF5CSplitting the shared dependency",altEn:"bea2 0705",anchor:"ch07.xhtml_fig_shared_split",line:9096,scenarioId:"S15",archetype:"module-split"},{id:"fig-7-6",chapter:7,number:"7-6",captionEn:"Three classes with differing cohesion levels",captionZh:"\u56FE 7-6\uFF5CThree classes with differing cohesion levels",altEn:"Three classes with differing cohesion levels",anchor:"ch07.xhtml_ch07-LCOM",line:9120,scenarioId:"S15",archetype:"module-split"},{id:"fig-7-7",chapter:7,number:"7-7",captionEn:"Sharing a dependency via a JAR file",captionZh:"\u56FE 7-7\uFF5CSharing a dependency via a JAR file",altEn:"bea2 0707",anchor:"ch07.xhtml_fig_shared_jar",line:9162,scenarioId:"S15",archetype:"module-split"},{id:"fig-7-8",chapter:7,number:"7-8",captionEn:"Duplicating a shared library to eliminate a coupling point",captionZh:"\u56FE 7-8\uFF5CDuplicating a shared library to eliminate a coupling point",altEn:"bea2 0708",anchor:"ch07.xhtml_fig_shared_duplicate",line:9176,scenarioId:"S15",archetype:"ecosystem-dimensions"},{id:"fig-7-9",chapter:7,number:"7-9",captionEn:"Twitter's famous Fail Whale",captionZh:"\u56FE 7-9\uFF5CTwitter's famous Fail Whale",altEn:"bea2 0709",anchor:"ch07.xhtml_fail_whale",line:9684,scenarioId:"S16",archetype:"metric-curve"},{id:"fig-7-10",chapter:7,number:"7-10",captionEn:"The internals of PenultimateWidgets' StarRating service",captionZh:"\u56FE 7-10\uFF5CThe internals of PenultimateWidgets' StarRating service",altEn:"bea2 0710",anchor:"ch07.xhtml_fig_widgetco_star_interior_before",line:10001,scenarioId:"S16",archetype:"ecosystem-dimensions"},{id:"fig-7-11",chapter:7,number:"7-11",captionEn:"The transitional phase, where StarRating supports both types",captionZh:"\u56FE 7-11\uFF5CThe transitional phase, where StarRating supports both types",altEn:"bea2 0711",anchor:"ch07.xhtml_fig_widgetco_star_interior_transition",line:10024,scenarioId:"S16",archetype:"expand-contract"},{id:"fig-7-12",chapter:7,number:"7-12",captionEn:"The ending state of StarRating, supporting only the new type of rating",captionZh:"\u56FE 7-12\uFF5CThe ending state of StarRating, supporting only the new type of rating",altEn:"bea2 0712",anchor:"ch07.xhtml_fig_widgetco_star_interior_end",line:10054,scenarioId:"S16",archetype:"expand-contract"},{id:"fig-8-1",chapter:8,number:"8-1",captionEn:"A typical technology stack in 2005",captionZh:"\u56FE 8-1\uFF5CA typical technology stack in 2005",altEn:"bea2 0801",anchor:"ch08.xhtml_fig_2005_tech_stack",line:10478,scenarioId:"S17",archetype:"module-split"},{id:"fig-8-2",chapter:8,number:"8-2",captionEn:"A typical software stack from the last decade, with lots of moving parts",captionZh:"\u56FE 8-2\uFF5CA typical software stack from the last decade, with lots of moving parts",altEn:"bea2 0802",anchor:"ch08.xhtml_fig_2016_techstack",line:10494,scenarioId:"S17",archetype:"module-split"},{id:"fig-9-1",chapter:9,number:"9-1",captionEn:"Layered architectures facilitate separating team members by technical capabilities",captionZh:"\u56FE 9-1\uFF5CLayered architectures facilitate separating team members by technical capabilities",altEn:"Layered architectures facilitate separating team members by technical capabilities",anchor:"ch09.xhtml_ch09-teams-layers",line:11228,scenarioId:"S19",archetype:"archunit-layers"},{id:"fig-9-2",chapter:9,number:"9-2",captionEn:"Building microservices yet maintaining layers increases communication overhead",captionZh:"\u56FE 9-2\uFF5C\u901A\u4FE1\u65B9\u5F0F\uFF08\u540C\u6B65 vs \u5F02\u6B65\uFF09",altEn:"Building microservices yet maintaining layers increases communication overhead",anchor:"ch09.xhtml_ch09-teams-ms-layers",line:11247,scenarioId:"S19",archetype:"archunit-layers"},{id:"fig-9-3",chapter:9,number:"9-3",captionEn:"Using the Inverse Conway Maneuver to simplify communication",captionZh:"\u56FE 9-3\uFF5C\u901A\u4FE1\u65B9\u5F0F\uFF08\u540C\u6B65 vs \u5F02\u6B65\uFF09",altEn:"Using the Inverse Conway Maneuver to simplify communication",anchor:"ch09.xhtml_ch09-teams-inverse",line:11307,scenarioId:"S19",archetype:"message-flow"},{id:"fig-9-4",chapter:9,number:"9-4",captionEn:"As the number of people grows, the connections grow rapidly",captionZh:"\u56FE 9-4\uFF5CAs the number of people grows, the connections grow rapidly",altEn:"geometric representation of connection networks",anchor:"ch09.xhtml_fig_link_chart",line:11704,scenarioId:"S19",archetype:"conway-teams"},{id:"fig-9-5",chapter:9,number:"9-5",captionEn:"The relationship between architectural quanta and cost",captionZh:"\u56FE 9-5\uFF5CThe relationship between architectural quanta and cost",altEn:"bea2 0905",anchor:"ch09.xhtml_rebeccas_graph",line:11984,scenarioId:"S20",archetype:"quantum-topology"},{id:"fig-9-6",chapter:9,number:"9-6",captionEn:"Custom monitoring tool for ETL communication",captionZh:"\u56FE 9-6\uFF5C\u901A\u4FE1\u65B9\u5F0F\uFF08\u540C\u6B65 vs \u5F02\u6B65\uFF09",altEn:"Custom monitoring tool for ETL communication",anchor:"ch09.xhtml_ch09-ex-ff-upd-setup",line:12206,scenarioId:"S20",archetype:"message-flow"},{id:"fig-9-7",chapter:9,number:"9-7",captionEn:"Fitness function to test hypothesis",captionZh:"\u56FE 9-7\uFF5CFitness function to test hypothesis",altEn:"fitness function",anchor:"ch09.xhtml_ch09-ex-ff-upd",line:12246,scenarioId:"S20",archetype:"sentinel-shield"},{id:"fig-9-8",chapter:9,number:"9-8",captionEn:"Security scanning during continuous integration",captionZh:"\u56FE 9-8\uFF5CSecurity scanning during continuous integration",altEn:"Security scanning during continuous integration",anchor:"ch09.xhtml_ch09-ex-ff-security",line:12281,scenarioId:"S20",archetype:"sentinel-shield"},{id:"fig-9-9",chapter:9,number:"9-9",captionEn:"Verifying levels of concurrency",captionZh:"\u56FE 9-9\uFF5CVerifying levels of concurrency",altEn:"Verifying levels of concurrency",anchor:"ch09.xhtml_ch09-ex-ff-concurrecy",line:12326,scenarioId:"S20",archetype:"metric-curve"},{id:"fig-9-10",chapter:9,number:"9-10",captionEn:"Fidelity fitness function to ensure equivalent responses",captionZh:"\u56FE 9-10\uFF5CFidelity fitness function to ensure equivalent responses",altEn:"Fidelity fitness function to ensure equivalent responses",anchor:"ch09.xhtml_ch09-ex-ff-fidelity",line:12390,scenarioId:"S20",archetype:"sentinel-shield"},{id:"fig-9-11",chapter:9,number:"9-11",captionEn:"Bounded context identified within existing architecture layers",captionZh:"\u56FE 9-11\uFF5CBounded context identified within existing architecture layers",altEn:"Bounded context identified within existing architecture layers",anchor:"ch09.xhtml_ch09-bounded-contexts-in-layered-arch-domain",line:12523,scenarioId:"S21",archetype:"archunit-layers"},{id:"fig-9-12",chapter:9,number:"9-12",captionEn:"A traditional layered architecture, both components and monolithic database",captionZh:"\u56FE 9-12\uFF5CA traditional layered architecture, both components and monolithic database",altEn:"A traditional layered architecture, both components and monolithic database",anchor:"ch09.xhtml_ch09-bounded-contexts-in-layered-arch-setup",line:12569,scenarioId:"S21",archetype:"archunit-layers"},{id:"fig-9-13",chapter:9,number:"9-13",captionEn:"An embedded bounded context within another architecture",captionZh:"\u56FE 9-13\uFF5CAn embedded bounded context within another architecture",altEn:"An embedded bounded context within another architecture",anchor:"ch09.xhtml_ch09-bounded-contexts-in-layered-arch-domain-0913",line:12589,scenarioId:"S21",archetype:"quantum-topology"},{id:"fig-9-14",chapter:9,number:"9-14",captionEn:"Carving out a bounded context within a layered architecture",captionZh:"\u56FE 9-14\uFF5CCarving out a bounded context within a layered architecture",altEn:"Carving out a bounded context within a layered architecture",anchor:"ch09.xhtml_ch09-bounded-contexts-in-layered-arch-ff",line:12627,scenarioId:"S21",archetype:"archunit-layers"}]};var Aa=class{constructor(){this.ctx=null;this.masterGain=null;this.musicGain=null;this.sfxGain=null;this.ambientTimer=null;this.musicVolume=.35;this.sfxVolume=.65;this.muted=!1;this.healthMood=.72;this.stepIdx=0}configure(e){this.musicVolume=Math.max(0,Math.min(1,e.musicVolume)),this.sfxVolume=Math.max(0,Math.min(1,e.sfxVolume)),this.muted=e.muted,this.applyVolumes()}setHealthMood(e){this.healthMood=Math.max(0,Math.min(1,e))}unlock(){if(!(typeof window>"u")){if(!this.ctx){let e=window,t=e.AudioContext||e.webkitAudioContext;if(!t)return;let i=new t;this.ctx=i,this.masterGain=i.createGain(),this.musicGain=i.createGain(),this.sfxGain=i.createGain(),this.musicGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(i.destination),this.applyVolumes(),this.startAmbience()}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}}applyVolumes(){if(!this.ctx||!this.masterGain||!this.musicGain||!this.sfxGain)return;let e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?1e-4:1,e,.05),this.musicGain.gain.setTargetAtTime(this.musicVolume*.35,e,.08),this.sfxGain.gain.setTargetAtTime(this.sfxVolume*.55,e,.04)}startAmbience(){if(this.ambientTimer!==null||typeof window>"u")return;let e=()=>{if(!this.ctx||!this.musicGain||this.muted||this.ctx.state!=="running")return;let t=[261.63,293.66,329.63,392,440,493.88,523.25,587.33],i=[220,246.94,261.63,329.63,349.23,392,440,493.88],s=this.healthMood>=.55?t:i,a=[0,2,4,6,4,3,5,1],r=s[a[this.stepIdx%a.length]];this.stepIdx+=1;let o=this.ctx.currentTime,c=this.ctx.createOscillator(),l=this.ctx.createOscillator(),h=this.ctx.createBiquadFilter(),d=this.ctx.createGain();c.type="sine",l.type="triangle",c.frequency.setValueAtTime(r,o),l.frequency.setValueAtTime(r*2,o),h.type="lowpass",h.frequency.setValueAtTime(750+this.healthMood*650,o),d.gain.setValueAtTime(1e-4,o),d.gain.linearRampToValueAtTime(.14,o+.06),d.gain.exponentialRampToValueAtTime(8e-4,o+1.9);let u=this.ctx.createGain();if(u.gain.setValueAtTime(.18,o),c.connect(h),l.connect(u),u.connect(h),h.connect(d),d.connect(this.musicGain),c.start(o),l.start(o),c.stop(o+2),l.stop(o+2),this.stepIdx%4===1){let p=this.ctx.createOscillator(),g=this.ctx.createGain(),v=this.ctx.createBiquadFilter();p.type="triangle",p.frequency.setValueAtTime(r*.5,o),v.type="lowpass",v.frequency.setValueAtTime(320,o),g.gain.setValueAtTime(1e-4,o),g.gain.linearRampToValueAtTime(.08,o+.8),g.gain.exponentialRampToValueAtTime(8e-4,o+4.4),p.connect(v),v.connect(g),g.connect(this.musicGain),p.start(o),p.stop(o+4.5)}};this.ambientTimer=window.setInterval(e,1450)}playTone(e,t,i,s,a=0,r){if(!this.ctx||!this.sfxGain||this.muted)return;this.ctx.state==="suspended"&&this.ctx.resume();let o=this.ctx.currentTime+a,c=this.ctx.createOscillator(),l=this.ctx.createBiquadFilter(),h=this.ctx.createGain();c.type=i,c.frequency.setValueAtTime(e,o),r!==void 0&&c.frequency.exponentialRampToValueAtTime(r,o+t),l.type="lowpass",l.frequency.setValueAtTime(2200,o),l.Q.setValueAtTime(1.2,o),h.gain.setValueAtTime(1e-4,o),h.gain.linearRampToValueAtTime(s,o+.018),h.gain.exponentialRampToValueAtTime(8e-4,o+t),c.connect(l),l.connect(h),h.connect(this.sfxGain),c.start(o),c.stop(o+t+.02)}playInspect(){this.unlock(),this.playTone(587.33,.28,"sine",.22,0),this.playTone(880,.34,"triangle",.14,.06)}playEdit(){this.unlock(),this.playTone(440,.16,"sine",.18,0,523.25),this.playTone(659.25,.2,"triangle",.1,.04)}playPrune(){this.unlock(),this.playTone(740,.12,"triangle",.16,0,420),this.playTone(523.25,.22,"sine",.18,.07)}playSentinel(){this.unlock(),this.playTone(392,.32,"sine",.18,0),this.playTone(587.33,.35,"triangle",.14,.06),this.playTone(783.99,.42,"sine",.12,.12)}playDataStep(){this.unlock(),this.playTone(329.63,.22,"sine",.16,0),this.playTone(440,.24,"sine",.15,.07),this.playTone(659.25,.32,"triangle",.13,.14)}playIntercept(){this.unlock(),this.playTone(523.25,.25,"sine",.18,0),this.playTone(783.99,.32,"triangle",.14,.05)}playCorruption(){this.unlock(),this.playTone(174.61,.42,"triangle",.22,0,123.47),this.playTone(146.83,.38,"sine",.18,.08,110)}playVictory(e){this.unlock();let t=e?[392,493.88,587.33,739.99,783.99]:[392,493.88,587.33,783.99];for(let i=0;i<t.length;i+=1)this.playTone(t[i],.46,i%2===0?"sine":"triangle",.18,i*.085)}dispose(){this.ambientTimer!==null&&typeof window<"u"&&(window.clearInterval(this.ambientTimer),this.ambientTimer=null),this.ctx&&(this.ctx.close(),this.ctx=null)}};function fe(n,e){return e==="zh"?n.zh:n.en}var Fe={appTitle:{zh:"\u6F14\u5316\u4E4B\u57CE\uFF1A\u6D3B\u4F53\u67B6\u6784\u751F\u6001\u7EAA",en:"EvoCitadel: Living Architecture"},appSubtitle:{zh:"Building Evolutionary Architectures\uFF08\u7B2C 2 \u7248\uFF09\u5B9A\u5411\u6F14\u5316 2D/3D \u62D3\u6251\u6C99\u76D2",en:"Building Evolutionary Architectures (2nd Ed.) \xB7 2D/3D Guided Evolution Sandbox"},view3d:{zh:"3D \u7ACB\u4F53\u751F\u6001\u57CE",en:"3D Bio-Citadel"},view2d:{zh:"2D \u6218\u672F\u84DD\u56FE",en:"2D Blueprint"},switchViewHint:{zh:"\u5207\u6362\u89C6\u56FE (V)",en:"Toggle View (V)"},langToggle:{zh:"EN / \u4E2D\u6587",en:"\u4E2D\u6587 / EN"},catalogBtn:{zh:"\u5168\u4E66\u76EE\u5F55 (100%)",en:"Book Index (100%)"},figuresBtn:{zh:"\u4EA4\u4E92\u56FE\u9274 (108)",en:"Figures (108)"},sandboxBtn:{zh:"\u5927\u5E08\u6C99\u76D2",en:"Master Sandbox"},saveBtn:{zh:"\u5B58\u6863 / \u5BFC\u51FA",en:"Save / Export"},hintBtn:{zh:"\u{1F4A1} \u7ED9\u6211\u63D0\u793A",en:"\u{1F4A1} Hint"},guideMeBtn:{zh:"\u5B9A\u4F4D\u8FD9\u4E00\u6B65 \u2192",en:"Guide Me \u2192"},coachTitle:{zh:"\u67B6\u6784\u5B66\u4E60\u6307\u5F15\uFF08\u64CD\u4F5C\u6B65\u9AA4 & \u539F\u4E66\u539F\u7406\uFF09",en:"Architecture Coach (Steps & Book Rationale)"},coachReady:{zh:"\u2713 \u5173\u952E\u67B6\u6784\u91CD\u6784\u5DF2\u5C31\u7EEA\uFF01\u70B9\u51FB\u4E0B\u65B9\u3010\u8FD0\u884C\u6F14\u5316\u538B\u6D4B \u25B6\u3011\u9A8C\u8BC1\u7CFB\u7EDF\u80FD\u5426\u62B5\u5FA1\u53D8\u66F4\u538B\u529B\u3002",en:'\u2713 Architecture ready! Click "Run Evolution Test \u25B6" below to verify resilience under stress.'},audioMusic:{zh:"\u97F3\u666F",en:"Ambience"},audioSfx:{zh:"\u62DF\u97F3",en:"SFX"},mute:{zh:"\u9759\u97F3",en:"Mute"},unmute:{zh:"\u5F00\u542F\u58F0\u97F3",en:"Unmute"},beatInspect:{zh:"\u2460 \u8BCA\u65AD\u67B6\u6784\u95EE\u9898",en:"1. Diagnose Issues"},beatEngineer:{zh:"\u2461 \u91CD\u6784\u67B6\u6784\u4E0E\u89C4\u5219",en:"2. Refactor Architecture"},beatSimulate:{zh:"\u2462 \u8FD0\u884C\u6F14\u5316\u538B\u6D4B",en:"3. Run Evolution Test"},simulateEraBtn:{zh:"\u8FD0\u884C\u6F14\u5316\u538B\u6D4B \u25B6",en:"Run Evolution Test \u25B6"},resetScenarioBtn:{zh:"\u91CD\u7F6E\u672C\u5173",en:"Reset Level"},deployCitadelBtn:{zh:"\u90E8\u7F72\u5230\u6F14\u8FDB\u7CFB\u7EDF \u2713",en:"Deploy Architecture \u2713"},nextScenarioBtn:{zh:"\u8FDB\u5165\u4E0B\u4E00\u5173 \u2192",en:"Next Scenario \u2192"},refactorDebtBtn:{zh:"\u91CD\u6784\u6E05\u507F\u6280\u672F\u503A",en:"Refactor Technical Debt"},tabWorkbench:{zh:"\u67B6\u6784\u7F16\u8F91",en:"Architecture"},tabSentinels:{zh:"\u9002\u5E94\u5EA6\u51FD\u6570",en:"Fitness Functions"},tabMetrics:{zh:"\u8026\u5408 & DSM",en:"Ca/Ce & DSM"},tabDataOrg:{zh:"\u6570\u636E & \u7EC4\u7EC7",en:"Data & Org"},tabFigures:{zh:"\u672C\u5173\u56FE\u89E3",en:"Level Figures"},citadelHealth:{zh:"\u7CFB\u7EDF\u6F14\u8FDB\u6001\u52BF",en:"System Evolution"},campaignProgress:{zh:"\u5173\u5361\u8FDB\u5EA6",en:"Campaign"},masteryProgress:{zh:"\u5927\u5E08\u638C\u63E1",en:"Mastery"},debtLabel:{zh:"\u67B6\u6784\u6280\u672F\u503A",en:"Arch Debt"},noDebt:{zh:"\u96F6\u6280\u672F\u503A",en:"Zero Debt"},inspectHintPending:{zh:"\u5728 2D/3D \u89C6\u56FE\u4E2D\u70B9\u51FB\u5E26\u7425\u73C0\u8B66\u544A\u73AF\u7684\u7EC4\u4EF6\u6216\u4F9D\u8D56\u8FDE\u7EBF\uFF0C\u8BCA\u65AD\u5F53\u524D\u67B6\u6784\u9000\u5316\u539F\u56E0\uFF01",en:"Click components or dependency links marked with an amber alert ring to diagnose architectural degradation!"},inspectDone:{zh:"\u67B6\u6784\u8BCA\u65AD\u5B8C\u6210\uFF01\u8BF7\u5728\u53F3\u4FA7\u9762\u677F\u91CD\u6784\u4F9D\u8D56\u3001\u914D\u7F6E\u9002\u5E94\u5EA6\u51FD\u6570\uFF0C\u518D\u70B9\u51FB\u201C\u8FD0\u884C\u6F14\u5316\u538B\u6D4B\u201D\u3002",en:"Diagnosis complete! Refactor dependencies & configure fitness functions on the right, then run the Evolution Test."},passedBanner:{zh:"\u6F14\u5316\u538B\u6D4B\u901A\u8FC7\uFF01\u70B9\u51FB\u201C\u90E8\u7F72\u5230\u6F14\u8FDB\u7CFB\u7EDF\u201D\u4FDD\u5B58\u4F60\u7684\u67B6\u6784\u6210\u679C\u3002",en:"Evolution test passed! Click Deploy Architecture to persist your changes."},masteryBanner:{zh:"\u5927\u5E08\u7EA7\u8FBE\u6210\uFF01\u96F6\u6377\u5F84\u6EE1\u8DB3\u5168\u90E8\u591A\u7EF4\u9002\u5E94\u5EA6\u76EE\u6807\uFF0C\u5E76\u6E05\u507F\u5386\u53F2\u6280\u672F\u503A\u3002",en:"Mastery achieved! All six fitness dimensions preserved with zero shortcuts."},failedBanner:{zh:"\u538B\u6D4B\u53D1\u73B0\u67B6\u6784\u9000\u5316\uFF01\u8BF7\u67E5\u770B\u4E0B\u65B9\u672A\u8FBE\u6807\u9879\u4E0E\u539F\u56E0\u590D\u76D8\uFF0C\u8C03\u6574\u67B6\u6784\u540E\u91CD\u8BD5\u3002",en:"Architectural erosion detected! Review unmet criteria & wave explanations below, then refine and re-test."},beforeLabel:{zh:"\u6539\u9020\u524D\uFF08\u57FA\u7EBF\uFF09",en:"Before (Baseline)"},afterLabel:{zh:"\u6F14\u5316\u540E\uFF08\u5B9E\u6D4B\uFF09",en:"After (Simulated)"},webglFallback:{zh:"\u5F53\u524D\u8BBE\u5907\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u5E73\u6ED1\u5207\u6362\u81F3 2D \u7CBE\u7ED8\u751F\u6001\u84DD\u56FE\u3002",en:"WebGL unavailable on this device; gracefully switched to 2D Blueprint view."}},Wl={evolvability:{zh:"\u53EF\u6F14\u5316\u6027 Evolvability",en:"Evolvability"},cycleTime:{zh:"\u53D1\u5E03\u901F\u5EA6 Cycle Time",en:"Cycle Time"},resiliency:{zh:"\u97E7\u6027\u53EF\u7528 Resiliency",en:"Resiliency"},performance:{zh:"\u6027\u80FD\u541E\u5410 Performance",en:"Performance"},security:{zh:"\u5B89\u5168\u5408\u89C4 Security",en:"Security"},cognitiveBudget:{zh:"\u5FC3\u667A\u9884\u7B97 Org/Budget",en:"Cognitive & Budget"}},ql={1:{zh:"\u7B2C\u4E00\u9636\u6BB5\uFF5C\u6F14\u5316\u67B6\u6784\u4E0E\u9002\u5E94\u5EA6\u51FD\u6570 (Ch1\u20132)",en:"Stage I \xB7 Evolutionary Basics & Fitness Functions (Ch1\u20132)"},2:{zh:"\u7B2C\u4E8C\u9636\u6BB5\uFF5C\u90E8\u7F72\u6D41\u6C34\u7EBF\u4E0E\u81EA\u52A8\u5316\u6CBB\u7406 (Ch3\u20134)",en:"Stage II \xB7 Pipelines & Automated Governance (Ch3\u20134)"},3:{zh:"\u7B2C\u4E09\u9636\u6BB5\uFF5C\u67B6\u6784\u91CF\u5B50\u4E0E\u6F14\u5316\u5F0F\u6570\u636E (Ch5\u20136)",en:"Stage III \xB7 Quanta & Evolutionary Data (Ch5\u20136)"},4:{zh:"\u7B2C\u56DB\u9636\u6BB5\uFF5C\u6F14\u8FDB\u51C6\u5219\u4E0E\u53CD\u6A21\u5F0F (Ch7\u20138)",en:"Stage IV \xB7 Guidelines & Antipatterns (Ch7\u20138)"},5:{zh:"\u7B2C\u4E94\u9636\u6BB5\uFF5C\u5EB7\u5A01\u5B9A\u5F8B\u4E0E\u4F01\u4E1A\u5B9E\u8DF5 (Ch9)",en:"Stage V \xB7 Conway's Law & Enterprise Practice (Ch9)"}},hi={cycle_guard:{name:{zh:"\u5FAA\u73AF\u4F9D\u8D56\u68C0\u6D4B (Cycle Detection)",en:"Cycle Detector (JDepend/ArchUnit)"},desc:{zh:"\u7F16\u8BD1\u671F\u68C0\u6D4B\u7EC4\u4EF6\u5FAA\u73AF\u4F9D\u8D56\u73AF\u5E76\u963B\u65AD\u9000\u5316\u5408\u5E76",en:"Detects cyclic component dependencies on commit"},scope:"atomic",cadence:"triggered"},main_sequence_guard:{name:{zh:"\u4E3B\u5E8F\u5217\u8DDD\u79BB\u68C0\u6D4B (Distance from Main Sequence)",en:"Distance from Main Sequence Check"},desc:{zh:"\u76D1\u63A7\u62BD\u8C61\u5EA6 A \u4E0E\u4E0D\u7A33\u5B9A\u6027 I\uFF0C\u9632\u6B62\u6ED1\u5165\u75DB\u82E6\u533A/\u65E0\u7528\u533A",en:"Monitors A/I distance to avoid Zone of Pain/Uselessness"},scope:"atomic",cadence:"triggered"},cyclomatic_herding:{name:{zh:"\u5708\u590D\u6742\u5EA6\u201C\u8D76\u7F8A\u201D\u6CBB\u7406 (Cyclomatic Herding)",en:"Cyclomatic Complexity Herding"},desc:{zh:"\u4EE5\u9608\u503C\u8FB9\u754C\u6E10\u8FDB\u6536\u62E2\u8FC7\u9AD8\u7684\u51FD\u6570\u5206\u652F\u590D\u6742\u5EA6",en:"Gradually herds high cyclomatic complexity downward"},scope:"atomic",cadence:"triggered"},archunit_pkg:{name:{zh:"ArchUnit \u5305\u4E0E\u7C7B\u4F9D\u8D56\u68C0\u67E5",en:"ArchUnit Package & Class Rules"},desc:{zh:"\u58F0\u660E\u5F0F\u6821\u9A8C\u5305\u4E0E\u7C7B\u8BBF\u95EE\u65B9\u5411\uFF0C\u5B88\u62A4\u6A21\u5757\u8FB9\u754C",en:"Declarative package/class dependency governance"},scope:"atomic",cadence:"triggered"},archunit_layer:{name:{zh:"ArchUnit \u5206\u5C42\u4E0E\u5BFC\u5165\u65B9\u5411\u68C0\u67E5",en:"ArchUnit Layer & Import Direction"},desc:{zh:"\u4E25\u7981\u5E95\u5C42\u57FA\u7840\u8BBE\u65BD\u53CD\u5411\u6C61\u67D3\u9886\u57DF\u4E0E\u754C\u9762\u5C42",en:"Enforces strict unidirectional architectural layers"},scope:"atomic",cadence:"triggered"},archunit_inherit:{name:{zh:"ArchUnit \u7EE7\u627F\u5C42\u6B21\u68C0\u67E5",en:"ArchUnit Inheritance Check"},desc:{zh:"\u7EA6\u675F\u7EE7\u627F\u6DF1\u5EA6\u4E0E\u57FA\u7C7B\u6269\u5C55\u5951\u7EA6",en:"Governs inheritance hierarchies and supertype contracts"},scope:"atomic",cadence:"triggered"},archunit_annot:{name:{zh:"ArchUnit \u6CE8\u89E3\u89C4\u8303\u68C0\u67E5",en:"ArchUnit Annotation Check"},desc:{zh:"\u786E\u4FDD\u53D7\u6CBB\u7406\u7EC4\u4EF6\u5E26\u6709\u89C4\u8303\u4E8B\u52A1/\u5951\u7EA6\u6CE8\u89E3",en:"Verifies required architectural annotations"},scope:"atomic",cadence:"triggered"},oss_legality:{name:{zh:"\u5F00\u6E90\u5E93\u8BB8\u53EF\u8BC1\u5408\u89C4\u68C0\u67E5 (OSS Legality)",en:"OSS License Legality Scanner"},desc:{zh:"\u81EA\u52A8\u8BC6\u522B\u4E0D\u517C\u5BB9\u534F\u8BAE\u7684\u7B2C\u4E09\u65B9\u4F9D\u8D56\u5305",en:"Blocks incompatible open-source licenses in CI"},scope:"atomic",cadence:"triggered"},a11y_check:{name:{zh:"\u65E0\u969C\u788D\u5408\u89C4\u68C0\u67E5 (A11y Fitness Function)",en:"Accessibility (A11y) Fitness Check"},desc:{zh:"\u5728\u6784\u5EFA\u4E2D\u6301\u7EED\u9A8C\u8BC1\u754C\u9762\u65E0\u969C\u788D\u4E0E\u53EF\u7528\u6027\u6807\u51C6",en:"Validates accessibility characteristics automatically"},scope:"atomic",cadence:"triggered"},availability_probe:{name:{zh:"\u53EF\u7528\u6027\u6301\u7EED\u68C0\u6D4B (Availability FF)",en:"Continual Availability Probe"},desc:{zh:"\u901A\u8FC7\u5408\u6210\u4E8B\u52A1\u6301\u7EED\u63A2\u6D4B\u5173\u952E\u94FE\u8DEF\u5B58\u6D3B\u4E0E SLA",en:"Synthetic transactions verifying live availability"},scope:"holistic",cadence:"continual"},canary_load:{name:{zh:"\u91D1\u4E1D\u96C0\u53D1\u5E03\u4E0E\u8D1F\u8F7D\u538B\u6D4B (Canary Load)",en:"Canary Release Load-Tester"},desc:{zh:"\u5BF9\u91D1\u4E1D\u96C0\u5206\u6D41\u5B9E\u4F8B\u81EA\u52A8\u65BD\u538B\u9A8C\u8BC1\u5F39\u6027\u4E0E\u5EF6\u8FDF",en:"Load-tests canary deployments before full rollout"},scope:"holistic",cadence:"triggered"},chaos_monkey:{name:{zh:"\u6DF7\u6C8C\u5DE5\u7A0B\u6545\u969C\u6CE8\u5165 (Chaos Monkey)",en:"Chaos Engineering Monkey"},desc:{zh:"\u751F\u4EA7\u7EA7\u4E3B\u52A8\u6545\u969C\u6CE8\u5165\uFF0C\u8FEB\u4F7F\u7CFB\u7EDF\u4FDD\u6301\u5BB9\u9519\u81EA\u6108",en:"Continual fault injection ensuring system resiliency"},scope:"holistic",cadence:"continual"},correlation_tracer:{name:{zh:"\u5FAE\u670D\u52A1\u901A\u4FE1\u4E0E\u5173\u8054 ID \u6CBB\u7406",en:"Correlation-ID Message Governance"},desc:{zh:"\u8FFD\u8E2A\u8DE8\u670D\u52A1\u6D88\u606F\u8BA1\u6570\u4E0E\u7F16\u6392\u53EF\u9760\u6027\uFF0C\u9632\u4E22\u5305",en:"Tracks cross-service messages & orchestrated reliability"},scope:"holistic",cadence:"continual"},cdc_contract:{name:{zh:"\u6D88\u8D39\u8005\u9A71\u52A8\u5951\u7EA6 (Consumer-Driven Contract)",en:"Consumer-Driven Contract (CDC)"},desc:{zh:"\u5728\u6784\u5EFA\u6D41\u6C34\u7EBF\u9A8C\u8BC1 API \u4E00\u81F4\u6027\uFF0C\u4FDD\u969C\u72EC\u7ACB\u90E8\u7F72",en:"Verifies provider-consumer contracts in automated builds"},scope:"holistic",cadence:"triggered"},fidelity_check:{name:{zh:"\u4FDD\u771F\u5EA6\u9002\u5E94\u5EA6\u51FD\u6570 (Fidelity FF)",en:"Fidelity Fitness Function"},desc:{zh:"\u91CD\u6784\u671F\u95F4\u53CC\u8DD1\u6BD4\u5BF9\u65B0\u65E7\u54CD\u5E94\u7B49\u4EF7\u6027\uFF08\u65E5\u5747 60 \u6B21\u90E8\u7F72\u57FA\u77F3\uFF09",en:"Compares legacy vs refactored responses during live restructuring"},scope:"holistic",cadence:"continual"},security_zeroday:{name:{zh:"\u4F01\u4E1A\u7EA7\u96F6\u65E5\u6F0F\u6D1E\u5B89\u5168\u626B\u63CF (Zero-Day CVE)",en:"Enterprise Security & Zero-Day Scanner"},desc:{zh:"\u6D41\u6C34\u7EBF\u81EA\u52A8\u626B\u63CF CVE \u4E0E\u9AD8\u5371\u4F20\u9012\u4F9D\u8D56\u5E76\u5373\u65F6\u963B\u65AD",en:"Halts vulnerable dependencies across enterprise pipelines"},scope:"holistic",cadence:"continual"},concurrency_probe:{name:{zh:"\u5E76\u53D1\u80FD\u529B\u9002\u5E94\u5EA6\u51FD\u6570 (Concurrency FF)",en:"Concurrency Fitness Function"},desc:{zh:"\u5C06\u9002\u5E94\u5EA6\u51FD\u6570\u4F5C\u4E3A\u5B9E\u9A8C\u5A92\u4ECB\u9A8C\u8BC1\u5E76\u53D1\u4E0E\u541E\u5410\u5047\u8BBE",en:"Tests concurrency & UDP/throughput hypotheses objectively"},scope:"holistic",cadence:"temporal"},ai_generative:{name:{zh:"AI \u4E0E\u751F\u6210\u5F0F\u6D4B\u8BD5\u9002\u5E94\u5EA6\u51FD\u6570 (AI / Generative)",en:"AI & Generative Testing FF"},desc:{zh:"\u8FD0\u7528\u667A\u80FD\u5F02\u5E38\u68C0\u6D4B\u4E0E\u751F\u6210\u5F0F\u5C5E\u6027\u6D4B\u8BD5\u63A2\u7D22\u672A\u77E5\u8FB9\u754C",en:"Uses AI anomaly detection & generative property tests"},scope:"holistic",cadence:"continual"}},$l={import:{zh:"\u76F4\u63A5\u4EE3\u7801\u5BFC\u5165 (Import)",en:"Direct Import"},sync_rpc:{zh:"\u540C\u6B65\u8FDC\u7A0B\u8C03\u7528 (Sync RPC)",en:"Sync RPC"},async_event:{zh:"\u5F02\u6B65\u4E8B\u4EF6\u901A\u4FE1 (Async Event)",en:"Async Event"},shared_db:{zh:"\u5171\u4EAB\u6570\u636E\u5E93\u96C6\u6210 (Shared Database)",en:"Shared Database"},contract_strict:{zh:"\u4E25\u683C\u50F5\u5316\u5951\u7EA6 (Strict Contract)",en:"Strict Contract"},contract_cdc:{zh:"\u6D88\u8D39\u8005\u9A71\u52A8\u5951\u7EA6 (CDC / Loose)",en:"Consumer-Driven Contract"},mesh_link:{zh:"\u670D\u52A1\u7F51\u683C\u901A\u4FE1 (Service Mesh)",en:"Service Mesh Link"}},Zl={name:{zh:"\u540D\u79F0\u540C\u751F (CoN \xB7 \u6700\u5F31)",en:"Name (CoN \xB7 Weakest)"},type:{zh:"\u7C7B\u578B\u540C\u751F (CoT)",en:"Type (CoT)"},meaning:{zh:"\u542B\u4E49\u540C\u751F (CoM)",en:"Meaning (CoM)"},position:{zh:"\u4F4D\u7F6E\u540C\u751F (CoP)",en:"Position (CoP)"},algorithm:{zh:"\u7B97\u6CD5\u540C\u751F (CoA)",en:"Algorithm (CoA)"},execution:{zh:"\u6267\u884C\u987A\u5E8F\u540C\u751F (CoE \xB7 \u52A8\u6001)",en:"Execution (CoE \xB7 Dynamic)"},timing:{zh:"\u65F6\u5E8F\u540C\u751F (CoT \xB7 \u52A8\u6001)",en:"Timing (Dynamic)"},value:{zh:"\u503C\u540C\u751F (CoV \xB7 \u52A8\u6001)",en:"Value (CoV \xB7 Dynamic)"},identity:{zh:"\u8EAB\u4EFD\u540C\u751F (CoI \xB7 \u6700\u5F3A)",en:"Identity (CoI \xB7 Strongest)"}},xn={none:{zh:"\u6B63\u5E38",en:"Healthy"},vendor_king:{zh:"\u4F9B\u5E94\u5546\u9501\u5B9A\u53CD\u6A21\u5F0F (Vendor King)",en:"Vendor King Antipattern"},last_10_trap:{zh:"\u6700\u540E 10% \u9677\u9631 / \u4F4E\u4EE3\u7801\u5C40\u9650 (Last 10% Trap)",en:"Last 10% Trap / Low-Code"},leaky_abstraction:{zh:"\u6F0F\u6C34\u62BD\u8C61 (Leaky Abstraction)",en:"Leaky Abstraction"},rdd_bloat:{zh:"\u7B80\u5386\u9A71\u52A8\u5F00\u53D1 (Resume-Driven Dev)",en:"Resume-Driven Development"},reporting_on_sor:{zh:"\u6838\u5FC3\u8BB0\u5F55\u7CFB\u7EDF\u76F4\u63A5\u505A\u62A5\u8868 (Reporting on SoR)",en:"Reporting Atop System of Record"},customization_sprawl:{zh:"\u65E0\u8282\u5236\u4EA7\u54C1\u5B9A\u5236\u5316 (Product Customization)",en:"Product Customization Sprawl"},big_ball_of_mud:{zh:"\u5927\u6CE5\u7403\u53CD\u6A21\u5F0F (Big Ball of Mud)",en:"Big Ball of Mud"}};var qo=["sentinels_basic"],Xl=["sentinels_basic","pipeline"],Cu=["sentinels_basic","pipeline","metrics_cace"],Ia=["sentinels_basic","pipeline","metrics_cace","archunit"],Yl=[...Ia,"connascence_edit"],Jl=[...Yl,"quanta_split"],Ra=[...Jl,"data_evolution"],$o=[...Ra,"guidelines_acl"],Zo=[...$o,"antipattern_purge"],Cs=[...Zo,"conway_org"];function ut(){return{archUnitRules:[],data:{expandContractStage:"none",hasTwoPhaseCommit:!1,hasTriggersOrStoredProcs:!1,referentialIntegrityMode:"native_db",dataDuplicationMode:"event_sync",storageModel:"relational"},pipeline:{fanOutParallel:!0,canaryPercent:25,governanceMode:"just_enough_checklist",deploymentsPerDay:8,internalVersioning:!0,removeNeedlessVariability:!0},org:{teamMode:"cross_functional_capabilities",teamSize:7,budgetMode:"product_continuous",experimentationCulture:!0,strategicDecision:"evolve"}}}var Di=[{id:"S01",era:1,chapters:[1],title:{zh:"S01 \xB7 \u6F14\u5316\u8F6F\u4EF6\u67B6\u6784\u4E0E\u9632\u6B62\u67B6\u6784\u9000\u5316",en:"S01 \xB7 Evolving Software Architecture & Erosion"},subtitle:{zh:"Ch1\uFF5C\u53D7\u5F15\u5BFC\u7684\u589E\u91CF\u591A\u7EF4\u6F14\u5316",en:"Ch1 \xB7 Guided, Incremental, Multi-Dimensional Change"},briefing:{zh:"PenultimateWidgets \u7684\u521D\u7248\u7CFB\u7EDF\u521A\u4E0A\u7EBF\uFF0C\u968F\u7740\u9700\u6C42\u8FED\u4EE3\uFF0C\u5546\u54C1\u76EE\u5F55\uFF08Catalog\uFF09\u4E0E\u8BC4\u5206\u6A21\u5757\uFF08Ratings\uFF09\u4E4B\u95F4\u6084\u6084\u4EA7\u751F\u4E86\u53CC\u5411\u5FAA\u73AF\u4F9D\u8D56\u3002\u79FB\u9664\u8FDD\u89C4\u4F9D\u8D56\u5E76\u542F\u7528\u7B2C\u4E00\u4E2A\u9002\u5E94\u5EA6\u51FD\u6570\uFF0C\u9632\u6B62\u67B6\u6784\u968F\u65F6\u95F4\u9000\u5316\uFF01",en:"PenultimateWidgets' initial system is live, and rapid changes introduced a cyclic dependency between Catalog and Ratings. Remove the illegal dependency and enable your first fitness function to prevent architectural erosion!"},crisisPrompt:{zh:"\u70B9\u51FB\u8B66\u544A\u8282\u70B9\u300C\u661F\u7EA7\u8BC4\u5206\u6A21\u5757 (Ratings)\u300D\u6216\u53CC\u5411\u4F9D\u8D56\u8FDE\u7EBF\u5B8C\u6210\u67B6\u6784\u8BCA\u65AD\u3002",en:"Click the flagged Star Ratings component or cyclic dependency link to diagnose."},debrief:{zh:"\u6F14\u5316\u67B6\u6784 = \u53D7\u5F15\u5BFC\uFF08Guided\uFF09+ \u589E\u91CF\uFF08Incremental\uFF09+ \u591A\u7EF4\u7279\u6027\uFF08Multiple Dimensions\uFF09\u3002\u9002\u5E94\u5EA6\u51FD\u6570\u50CF\u81EA\u52A8\u5316\u62A4\u680F\uFF0C\u9632\u6B62\u7CFB\u7EDF\u5728\u957F\u671F\u6F14\u8FDB\u4E2D\u53D1\u751F\u67B6\u6784\u9000\u5316\u3002",en:"Evolutionary Architecture = Guided + Incremental + Multiple Dimensions. Fitness functions act as automated guardrails against gradual architectural degradation."},unlockedTools:qo,recommendedSentinels:["cycle_guard"],seed:101,initialCitadel:{...ut(),nodes:[{id:"catalog",label:{zh:"\u5546\u54C1\u76EE\u5F55\u670D\u52A1",en:"Catalog Service"},kind:"monolith",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"domain",abstractness:.45,cyclomaticComplexity:11,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:80,pos:{x:-.45,z:-.1}},{id:"ratings",label:{zh:"\u661F\u7EA7\u8BC4\u5206\u6A21\u5757",en:"Star Ratings"},kind:"service",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"domain",abstractness:.4,cyclomaticComplexity:12,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",crisisTarget:!0,health:64,pos:{x:.45,z:-.1}},{id:"store-db",label:{zh:"\u4E3B\u6570\u636E\u5E93",en:"Primary Database"},kind:"database",layer:"root",quantumId:"q1",teamId:"squad-q1",tier:"data",abstractness:.5,cyclomaticComplexity:6,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:86,pos:{x:0,z:.45}}],edges:[{id:"e1",from:"catalog",to:"ratings",kind:"import",connascence:"type"},{id:"e2",from:"ratings",to:"catalog",kind:"import",connascence:"type",crisisTarget:!0},{id:"e3",from:"catalog",to:"store-db",kind:"sync_rpc",connascence:"name"}],sentinels:[{id:"sen-cycle",kind:"cycle_guard",scope:"atomic",cadence:"triggered",invocation:"automated",enabled:!1}]},stressWaves:[{id:"w1",kind:"feature_mutation",intensity:2,label:{zh:"\u7B2C\u4E00\u6CE2\uFF1A\u534A\u661F\u8BC4\u5206\u9700\u6C42\u53D8\u5F02",en:"Wave 1: Half-Star Rating Mutation"}},{id:"w2",kind:"feature_mutation",intensity:2,label:{zh:"\u7B2C\u4E8C\u6CE2\uFF1A\u8DE8\u5B63\u4E1A\u52A1\u6269\u5C55",en:"Wave 2: Seasonal Ecosystem Expansion"}}],passGoal:{maxCycles:0,requireSentinels:["cycle_guard"],minDimensions:{evolvability:68}},masteryGoal:{maxCycles:0,requireSentinels:["cycle_guard"],minDimensions:{evolvability:76}}},{id:"S02",era:1,chapters:[2],title:{zh:"S02 \xB7 \u9002\u5E94\u5EA6\u51FD\u6570\u5206\u7C7B\u4E0E\u6D88\u9664\u5FAA\u73AF\u4F9D\u8D56",en:"S02 \xB7 Fitness Function Categories & Cycle Elimination"},subtitle:{zh:"Ch2\uFF5C\u539F\u5B50/\u6574\u4F53 \xB7 \u9759\u6001/\u52A8\u6001 \xB7 \u81EA\u52A8/\u624B\u52A8",en:"Ch2 \xB7 Atomic vs Holistic \xB7 Automated vs Manual"},briefing:{zh:"\u7CFB\u7EDF\u65B0\u589E\u4E86\u8BA2\u5355\u3001\u5E93\u5B58\u4E0E\u8BA1\u8D39\u4E09\u4E2A\u7EC4\u4EF6\uFF0C\u5374\u5F62\u6210\u4E09\u8282\u70B9\u5FAA\u73AF\u4F9D\u8D56\uFF0C\u800C\u4E14\u56E2\u961F\u4ECD\u4F9D\u8D56\u624B\u52A8\uFF08Manual\uFF09\u68C0\u67E5\u4E25\u91CD\u62D6\u6162\u4E86\u53D1\u5E03\u901F\u5EA6\u3002\u8FD0\u7528 Ch2 \u9002\u5E94\u5EA6\u51FD\u6570\u5206\u7C7B\uFF1A\u628A\u68C0\u67E5\u6539\u4E3A\u81EA\u52A8\u5316\u89E6\u53D1\uFF0C\u5E76\u79FB\u9664\u5FAA\u73AF\u4F9D\u8D56\uFF01",en:"Orders, Inventory, and Billing formed a 3-node cycle while manual checks slowed Cycle Time. Apply Ch2's fitness function categories: automate checks and remove the cycle!"},crisisPrompt:{zh:"\u70B9\u9009\u300C\u5E93\u5B58\u670D\u52A1 (Inventory)\u300D\u6216\u300C\u8BA1\u8D39 \u2192 \u8BA2\u5355\u300D\u5FAA\u73AF\u4F9D\u8D56\u8FDE\u7EBF\uFF0C\u8BCA\u65AD\u4E09\u8282\u70B9\u73AF\u4E0E\u624B\u52A8\u68C0\u67E5\u74F6\u9888\u3002",en:"Click Inventory Service or the Billing -> Orders link to diagnose the 3-node cycle."},debrief:{zh:"\u9002\u5E94\u5EA6\u51FD\u6570\u6309\u4F5C\u7528\u57DF\uFF08\u539F\u5B50/\u6574\u4F53\uFF09\u3001\u7ED3\u679C\uFF08\u9759\u6001/\u52A8\u6001\uFF09\u3001\u8C03\u7528\uFF08\u81EA\u52A8/\u624B\u52A8\uFF09\u4E0E\u4E3B\u52A8\u6027\uFF08\u6709\u610F/\u6D8C\u73B0\uFF09\u7EC4\u5408\u3002\u5C3D\u53EF\u80FD\u81EA\u52A8\u5316\uFF0C\u628A\u4EBA\u7684\u5224\u65AD\u7559\u7ED9\u771F\u6B63\u590D\u6742\u7684\u6743\u8861\u3002",en:"Fitness functions span Atomic/Holistic, Static/Dynamic, Automated/Manual, and Intentional/Emergent dimensions. Automate relentlessly to preserve release speed."},unlockedTools:qo,recommendedSentinels:["cycle_guard","availability_probe"],seed:102,initialCitadel:{...ut(),nodes:[{id:"orders",label:{zh:"\u8BA2\u5355\u670D\u52A1",en:"Orders Service"},kind:"service",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"domain",abstractness:.45,cyclomaticComplexity:13,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:75,pos:{x:-.55,z:-.25}},{id:"inventory",label:{zh:"\u5E93\u5B58\u670D\u52A1",en:"Inventory Service"},kind:"service",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"domain",abstractness:.4,cyclomaticComplexity:14,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",crisisTarget:!0,health:62,pos:{x:.55,z:-.25}},{id:"billing",label:{zh:"\u8BA1\u8D39\u670D\u52A1",en:"Billing Service"},kind:"service",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"domain",abstractness:.5,cyclomaticComplexity:12,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:68,pos:{x:0,z:.4}}],edges:[{id:"e1",from:"orders",to:"inventory",kind:"import",connascence:"type"},{id:"e2",from:"inventory",to:"billing",kind:"import",connascence:"position"},{id:"e3",from:"billing",to:"orders",kind:"import",connascence:"type",crisisTarget:!0}],sentinels:[{id:"sen-cycle",kind:"cycle_guard",scope:"atomic",cadence:"triggered",invocation:"manual",enabled:!0}]},stressWaves:[{id:"w1",kind:"feature_mutation",intensity:2,label:{zh:"\u7B2C\u4E00\u6CE2\uFF1A\u5E93\u5B58\u63A5\u53E3\u5B57\u6BB5\u6269\u5C55",en:"Wave 1: Inventory Field Expansion"}},{id:"w2",kind:"traffic_10x",intensity:2,label:{zh:"\u7B2C\u4E8C\u6CE2\uFF1A\u4FC3\u9500\u5F39\u6027\u51B2\u51FB",en:"Wave 2: Flash-Sale Elasticity Burst"}}],passGoal:{maxCycles:0,requireSentinels:["cycle_guard","availability_probe"],minDimensions:{evolvability:68,resiliency:66}},masteryGoal:{maxCycles:0,requireSentinels:["cycle_guard","availability_probe"],minDimensions:{evolvability:76,cycleTime:72,resiliency:72}}},{id:"S03",era:1,chapters:[2],title:{zh:"S03 \xB7 \u89E6\u53D1\u5F0F vs \u6301\u7EED\u5F0F\u4E0E\u7CFB\u7EDF\u7EA7\u9002\u5E94\u5EA6\u6743\u8861",en:"S03 \xB7 Triggered vs Continuous & System-Wide Trade-Offs"},subtitle:{zh:"Ch2 \u6848\u4F8B\uFF5CTriggered or Continuous? & \u5B89\u5168/\u6027\u80FD\u535A\u5F08",en:"Ch2 Case Study \xB7 Triggered or Continuous?"},briefing:{zh:"\u3010\u539F\u4E66\u6848\u4F8B\u3011\u7F16\u6392\u5F0F\u5FAE\u670D\u52A1\u7FA4\u7EC4\u4E2D\uFF0C\u4E24\u4E2A\u672C\u4E0D\u5E94\u76F4\u8FDE\u7684\u4E0B\u6E38\u670D\u52A1\u6084\u6084\u7ED5\u8FC7\u7F16\u6392\u5668\u79C1\u4E0B\u901A\u4FE1\uFF08Fig 2-4\uFF09\u3002\u540C\u65F6\u7BA1\u7406\u5C42\u8981\u6C42\u62C9\u6EE1\u5B89\u5168\u3001\u6027\u80FD\u4E0E\u97E7\u6027\u2014\u2014\u4F53\u4F1A\u7CFB\u7EDF\u7EA7\u9002\u5E94\u5EA6\uFF08System-Wide Fitness Function\uFF09\u4E2D\u7684\u771F\u5B9E\u591A\u7EF4\u53D6\u820D\uFF01",en:"[Book Case Study] Two orchestrated microservices secretly bypassed the orchestrator (Fig 2-4). Configure triggered vs continual sentinels and balance conflicting security, performance, and resiliency trade-offs!"},crisisPrompt:{zh:"\u70B9\u51FB\u7ED5\u8FC7\u7F16\u6392\u5668\u7684\u76F4\u8FDE\u4F9D\u8D56\u300CSvc A \u2192 Svc B\u300D\u5B8C\u6210\u67B6\u6784\u8BCA\u65AD\u3002",en:"Click the unauthorized bypass link (Svc A -> Svc B) to diagnose."},debrief:{zh:"\u4E0D\u540C\u67B6\u6784\u7279\u6027\u9700\u8981\u4E0D\u540C\u8282\u594F\uFF1A\u7ED3\u6784\u8FB9\u754C\u7528\u63D0\u4EA4\u89E6\u53D1\u5F0F\uFF08Triggered\uFF09\u62E6\u622A\uFF0C\u751F\u4EA7\u53EF\u7528\u6027\u4E0E\u5B89\u5168\u5A01\u80C1\u7528\u6301\u7EED\u5F0F\uFF08Continual\uFF09\u63A2\u6D4B\uFF1B\u591A\u7EF4\u76EE\u6807\u51B2\u7A81\u65F6\u9760\u7CFB\u7EDF\u7EA7\u9002\u5E94\u5EA6\u663E\u5F0F\u6743\u8861\u3002",en:"Match cadence to risk: triggered checks guard build-time structure, continual probes guard live behavior, and system-wide fitness makes trade-offs explicit."},unlockedTools:qo,recommendedSentinels:["cycle_guard","correlation_tracer","security_zeroday"],seed:103,initialCitadel:{...ut(),nodes:[{id:"orch",label:{zh:"\u4E2D\u67A2\u7F16\u6392\u670D\u52A1",en:"Orchestrator"},kind:"gateway",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"domain",abstractness:.55,cyclomaticComplexity:10,hasSidecar:!0,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:86,pos:{x:0,z:-.5}},{id:"svc-a",label:{zh:"\u4E0B\u6E38\u5FAE\u670D\u52A1 A",en:"Microservice A"},kind:"service",layer:"mid",quantumId:"q2",teamId:"squad-q2",tier:"domain",abstractness:.5,cyclomaticComplexity:11,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:70,pos:{x:-.55,z:.25}},{id:"svc-b",label:{zh:"\u4E0B\u6E38\u5FAE\u670D\u52A1 B",en:"Microservice B"},kind:"service",layer:"mid",quantumId:"q3",teamId:"squad-q3",tier:"domain",abstractness:.5,cyclomaticComplexity:11,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:70,pos:{x:.55,z:.25}}],edges:[{id:"e1",from:"orch",to:"svc-a",kind:"async_event",connascence:"name"},{id:"e2",from:"orch",to:"svc-b",kind:"async_event",connascence:"name"},{id:"e3",from:"svc-a",to:"svc-b",kind:"sync_rpc",connascence:"timing",crisisTarget:!0},{id:"e4",from:"svc-b",to:"svc-a",kind:"sync_rpc",connascence:"timing"}],sentinels:[{id:"sen-cycle",kind:"cycle_guard",scope:"atomic",cadence:"triggered",invocation:"automated",enabled:!1}]},stressWaves:[{id:"w1",kind:"feature_mutation",intensity:2,label:{zh:"\u7B2C\u4E00\u6CE2\uFF1A\u975E\u7F16\u6392\u79C1\u8FDE\u53D8\u5F02",en:"Wave 1: Unorchestrated Cross-Talk"}},{id:"w2",kind:"zero_day_cve",intensity:2,label:{zh:"\u7B2C\u4E8C\u6CE2\uFF1A\u8FD0\u884C\u671F\u6301\u7EED\u5B89\u5168\u63A2\u6D4B",en:"Wave 2: Continual Security Stress"}}],passGoal:{maxCycles:0,requireSentinels:["cycle_guard","correlation_tracer","security_zeroday"],minDimensions:{evolvability:72,security:72}},masteryGoal:{maxCycles:0,requireSentinels:["cycle_guard","correlation_tracer","security_zeroday"],minDimensions:{evolvability:80,security:78,performance:68}}},{id:"S04",era:2,chapters:[3],title:{zh:"S04 \xB7 \u5E76\u884C\u591A\u7248\u672C\u6F14\u8FDB\u4E0E\u6D41\u6C34\u7EBF\u6247\u51FA",en:"S04 \xB7 Side-by-Side Rollout & Pipeline Fan-Out"},subtitle:{zh:"Ch3\uFF5C\u534A\u661F\u8BC4\u5206\u5E76\u5B58\u8FC7\u6E21 + \u90E8\u7F72\u6D41\u6C34\u7EBF\u5E76\u884C\u95E8\u7981",en:"Ch3 \xB7 Half-Star Rating Coexistence & Deployment Pipelines"},briefing:{zh:"PenultimateWidgets \u8981\u628A\u6574\u661F\u8BC4\u5206\u5347\u7EA7\u4E3A\u534A\u661F\u8BC4\u5206\uFF08Fig 3-1~3-6\uFF09\uFF0C\u4F46\u5BA2\u670D\u4E0E\u7269\u6D41\u4ECD\u4F9D\u8D56\u65E7\u7248\uFF01\u5F53\u524D\u6D41\u6C34\u7EBF\u4E32\u884C\u963B\u585E\u4E14\u4EBA\u5DE5\u59D4\u5458\u4F1A\u5361\u6B7B\u53D1\u5E03\u3002\u5F00\u542F\u5E76\u884C\u6247\u51FA\uFF08Fan-Out\uFF09\u3001\u5185\u90E8\u591A\u7248\u672C\u5171\u5B58\u4E0E\u6D88\u8D39\u8005\u5951\u7EA6\uFF0C\u8BA9\u65E7\u670D\u52A1\u81EA\u7136\u529F\u6210\u8EAB\u9000\uFF01",en:"PenultimateWidgets is upgrading integer ratings to half-stars (Fig 3-1..3-6) while consumers still call v1. Enable parallel fan-out, internal versioning, and CDC contracts so v1 retires cleanly!"},crisisPrompt:{zh:"\u70B9\u51FB\u300C\u661F\u7EA7\u8BC4\u5206 v1/v2\u300D\u670D\u52A1\u6216\u4E25\u683C\u5951\u7EA6\u8FDE\u7EBF\uFF0C\u8BCA\u65AD\u53D1\u5E03\u963B\u585E\u3002",en:"Click Star Rating v1/v2 or the strict contract link to diagnose."},debrief:{zh:"\u589E\u91CF\u6F14\u8FDB\u4F9D\u8D56\u4E24\u6839\u652F\u67F1\uFF1A\u5F00\u53D1\u671F\u591A\u7248\u672C\u5E76\u884C\u8DEF\u7531\u8BA9\u6D88\u8D39\u65B9\u6309\u8282\u594F\u8FC1\u79FB\uFF0C\u90E8\u7F72\u6D41\u6C34\u7EBF\u6247\u51FA\u5E76\u884C\u8DD1\u9002\u5E94\u5EA6\u51FD\u6570\u786E\u4FDD\u4E0D\u62D6\u6162\u4EA4\u4ED8\u3002",en:"Incremental change relies on side-by-side service coexistence plus fanned-out deployment pipelines running fitness functions in parallel."},unlockedTools:Xl,recommendedSentinels:["cdc_contract","cycle_guard"],seed:204,initialCitadel:{...ut(),pipeline:{fanOutParallel:!1,canaryPercent:0,governanceMode:"manual_board",deploymentsPerDay:2,internalVersioning:!1,removeNeedlessVariability:!0},nodes:[{id:"catalog-ui",label:{zh:"\u5546\u54C1\u76EE\u5F55\u9875",en:"Catalog Page"},kind:"ui",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"ui",abstractness:.4,cyclomaticComplexity:9,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:78,pos:{x:-.6,z:-.35}},{id:"cs-portal",label:{zh:"\u5BA2\u670D\u7CFB\u7EDF",en:"Customer Service"},kind:"service",layer:"mid",quantumId:"q2",teamId:"squad-q2",tier:"domain",abstractness:.45,cyclomaticComplexity:10,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:76,pos:{x:-.6,z:.35}},{id:"rating-svc",label:{zh:"\u661F\u7EA7\u8BC4\u5206 v1/v2",en:"Star Rating v1/v2"},kind:"service",layer:"mid",quantumId:"q3",teamId:"squad-q3",tier:"domain",abstractness:.5,cyclomaticComplexity:12,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",crisisTarget:!0,health:65,pos:{x:.45,z:0}}],edges:[{id:"e1",from:"catalog-ui",to:"rating-svc",kind:"contract_strict",connascence:"position",crisisTarget:!0},{id:"e2",from:"cs-portal",to:"rating-svc",kind:"contract_strict",connascence:"position"}],sentinels:[{id:"sen-cdc",kind:"cdc_contract",scope:"holistic",cadence:"triggered",invocation:"automated",enabled:!1}]},stressWaves:[{id:"w1",kind:"rating_v2_rollout",intensity:3,label:{zh:"\u7B2C\u4E00\u6CE2\uFF1A\u534A\u661F\u8BC4\u5206 v2 \u5E76\u884C\u7070\u5EA6",en:"Wave 1: Half-Star v2 Parallel Rollout"}},{id:"w2",kind:"rating_v2_rollout",intensity:3,label:{zh:"\u7B2C\u4E8C\u6CE2\uFF1A\u65E7\u7248 v1 \u81EA\u52A8\u9000\u573A\u9A8C\u8BC1",en:"Wave 2: Legacy v1 Graceful Disintegration"}}],passGoal:{requireSentinels:["cdc_contract"],requireGovernanceMode:"just_enough_checklist",minDimensions:{cycleTime:72,evolvability:72}},masteryGoal:{requireSentinels:["cdc_contract"],requireGovernanceMode:"just_enough_checklist",minDimensions:{cycleTime:80,evolvability:80}}},{id:"S05",era:2,chapters:[3],title:{zh:"S05 \xB7 \u8D26\u5355\u670D\u52A1\u6CBB\u7406\u4E0E API \u4E00\u81F4\u6027\u5951\u7EA6",en:"S05 \xB7 Invoicing Service & API Consistency CDC"},subtitle:{zh:"Ch3 \u53CC\u6848\u4F8B\uFF5CPenultimateWidgets Invoicing & API Consistency",en:"Ch3 Case Studies \xB7 Invoicing & Automated API Consistency"},briefing:{zh:"\u3010\u539F\u4E66\u53CC\u6848\u4F8B\u3011PenultimateWidgets \u8D26\u5355\u670D\u52A1\uFF08Invoicing\uFF09\u540C\u65F6\u4F9B\u7ED9\u8D22\u52A1\u3001\u7A0E\u52A1\u4E0E\u7528\u6237\u7AEF\uFF0C\u7F3A\u4E4F\u81EA\u52A8\u6784\u5EFA\u671F API \u4E00\u81F4\u6027\u9A8C\u8BC1\uFF08Fig 3-7~3-11\uFF09\u5BFC\u81F4\u63A5\u53E3\u6F02\u79FB\u3002\u5C06\u50F5\u5316\u5951\u7EA6\u6539\u4E3A\u6D88\u8D39\u8005\u9A71\u52A8\u5951\u7EA6\uFF08CDC\uFF09\u5E76\u63A5\u5165\u81EA\u52A8\u6784\u5EFA\u95E8\u7981\uFF01",en:"[2 Book Case Studies] PenultimateWidgets' Invoicing service serves Finance, Tax & Web without automated API consistency checks (Fig 3-7..3-11). Upgrade strict links to CDC and wire automated pipeline gates!"},crisisPrompt:{zh:"\u70B9\u9009\u201C\u8D26\u5355\u6838\u5FC3\u670D\u52A1 (Invoicing)\u201D\u4E0E\u4EFB\u610F\u4E00\u6761\u50F5\u5316 API \u8FDE\u7EBF\u5B8C\u6210\u53D6\u8BC1\u3002",en:"Click Invoicing Core and a strict API edge to inspect."},debrief:{zh:"\u5728 CI/CD \u6D41\u6C34\u7EBF\u4E2D\u81EA\u52A8\u6821\u9A8C API \u89C4\u8303\u4E0E\u6D88\u8D39\u8005\u9A71\u52A8\u5951\u7EA6\uFF08CDC\uFF09\uFF0C\u4F7F\u63D0\u4F9B\u65B9\u53EF\u4EE5\u81EA\u4FE1\u6F14\u8FDB\u5185\u90E8\u5B9E\u73B0\u800C\u4E0D\u7834\u574F\u4EFB\u4F55\u6D88\u8D39\u65B9\u3002",en:"Automated API consistency and Consumer-Driven Contracts in CI empower providers to evolve fearlessly without breaking consumers."},unlockedTools:Xl,recommendedSentinels:["cdc_contract","cycle_guard","availability_probe"],seed:205,initialCitadel:{...ut(),pipeline:{fanOutParallel:!1,canaryPercent:10,governanceMode:"manual_board",deploymentsPerDay:3,internalVersioning:!1,removeNeedlessVariability:!0},nodes:[{id:"invoicing",label:{zh:"\u8D26\u5355\u6838\u5FC3\u670D\u52A1",en:"Invoicing Service"},kind:"service",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"domain",abstractness:.45,cyclomaticComplexity:15,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",crisisTarget:!0,health:64,pos:{x:0,z:0}},{id:"finance",label:{zh:"\u8D22\u52A1\u7F51\u5173",en:"Finance Consumer"},kind:"service",layer:"mid",quantumId:"q2",teamId:"squad-q2",tier:"domain",abstractness:.5,cyclomaticComplexity:10,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:76,pos:{x:-.6,z:-.35}},{id:"tax",label:{zh:"\u7A0E\u52A1\u7ED3\u7B97",en:"Tax Consumer"},kind:"service",layer:"mid",quantumId:"q3",teamId:"squad-q3",tier:"domain",abstractness:.5,cyclomaticComplexity:9,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:76,pos:{x:.6,z:-.35}},{id:"web-bill",label:{zh:"\u7528\u6237\u8D26\u5355\u95E8\u6237",en:"Customer Billing UI"},kind:"ui",layer:"mid",quantumId:"q4",teamId:"squad-q4",tier:"ui",abstractness:.4,cyclomaticComplexity:8,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:78,pos:{x:0,z:.55}}],edges:[{id:"e1",from:"finance",to:"invoicing",kind:"contract_strict",connascence:"algorithm",crisisTarget:!0},{id:"e2",from:"tax",to:"invoicing",kind:"contract_strict",connascence:"meaning"},{id:"e3",from:"web-bill",to:"invoicing",kind:"sync_rpc",connascence:"position"}],sentinels:[{id:"sen-cdc",kind:"cdc_contract",scope:"holistic",cadence:"triggered",invocation:"automated",enabled:!1}]},stressWaves:[{id:"w1",kind:"rating_v2_rollout",intensity:3,label:{zh:"\u7B2C\u4E00\u6CE2\uFF1A\u8D26\u5355 API \u5B57\u6BB5\u6F14\u8FDB",en:"Wave 1: Invoicing API Schema Rollout"}},{id:"w2",kind:"traffic_10x",intensity:3,label:{zh:"\u7B2C\u4E8C\u6CE2\uFF1A\u6708\u672B\u8D26\u5355\u5E76\u53D1\u9AD8\u5CF0",en:"Wave 2: Month-End Invoicing Peak"}}],passGoal:{requireSentinels:["cdc_contract","availability_probe"],requireGovernanceMode:"just_enough_checklist",minDimensions:{evolvability:74,cycleTime:72}},masteryGoal:{requireSentinels:["cdc_contract","availability_probe"],requireGovernanceMode:"just_enough_checklist",minDimensions:{evolvability:82,cycleTime:78,resiliency:74}}},{id:"S06",era:2,chapters:[4],title:{zh:"S06 \xB7 \u4EE3\u7801\u5EA6\u91CF\uFF1ACa/Ce\u3001\u4E3B\u5E8F\u5217\u8DDD\u79BB\u4E0E\u8D76\u7F8A\u6CBB\u7406",en:"S06 \xB7 Code Metrics: Ca/Ce, Main Sequence & CC Herding"},subtitle:{zh:"Ch4\uFF5C\u4F20\u5165/\u4F20\u51FA\u8026\u5408 \xB7 \u75DB\u82E6\u533A vs \u65E0\u7528\u533A \xB7 \u5708\u590D\u6742\u5EA6",en:"Ch4 \xB7 Afferent/Efferent Coupling, DSM & Cyclomatic Herding"},briefing:{zh:"\u6253\u5F00\u3010\u8026\u5408 & DSM\u3011\u4EEA\u8868\u76D8\uFF01\u6838\u5FC3\u5F15\u64CE\uFF08Core Engine\uFF09\u4F20\u5165\u8026\u5408 Ca \u6781\u9AD8\u5374\u6BEB\u65E0\u62BD\u8C61\uFF08A=0.08\uFF09\uFF0C\u6DF1\u9677\u201C\u75DB\u82E6\u533A\uFF08Zone of Pain\uFF09\u201D\uFF0C\u5708\u590D\u6742\u5EA6\u9AD8\u8FBE 32\uFF1B\u53E6\u4E00\u7EC4\u4EF6 Ghost API \u5219\u6F02\u5728\u201C\u65E0\u7528\u533A\uFF08Zone of Uselessness\uFF09\u201D\u3002\u8C03\u6574\u62BD\u8C61\u5EA6\u3001\u964D\u4F4E\u5708\u590D\u6742\u5EA6\u5E76\u542F\u7528\u5EA6\u91CF\u9002\u5E94\u5EA6\u51FD\u6570\uFF01",en:"Inspect the Ca/Ce & DSM panel! Core Engine sits deep in the Zone of Pain (A=0.08, high Ca, CC=32) while Ghost API floats in the Zone of Uselessness. Balance abstractness, herd complexity down, and enable metric fitness functions!"},crisisPrompt:{zh:"\u70B9\u51FB\u6DF1\u9677\u75DB\u82E6\u533A\u7684\u300C\u6838\u5FC3\u5F15\u64CE (Core Engine)\u300D\u5B8C\u6210\u67B6\u6784\u8BCA\u65AD\u3002",en:"Click Core Engine (Zone of Pain) to inspect its Ca/Ce and complexity."},debrief:{zh:"\u901A\u8FC7\u81EA\u52A8\u5316\u6307\u6807 D = |A + I - 1|\u3001DSM \u77E9\u9635\u4E0E\u5708\u590D\u6742\u5EA6\u201C\u8D76\u7F8A\u5F0F\u201D\u9608\u503C\uFF0C\u56E2\u961F\u80FD\u5728\u4EE3\u7801\u6CE5\u5316\u524D\u5BA2\u89C2\u611F\u77E5\u7ED3\u6784\u504F\u79FB\u3002",en:"Automated D = |A + I - 1|, DSM matrices, and cyclomatic complexity herding give objective early warning before code calcifies."},unlockedTools:Cu,recommendedSentinels:["main_sequence_guard","cyclomatic_herding","cycle_guard"],seed:206,initialCitadel:{...ut(),nodes:[{id:"core-eng",label:{zh:"\u6838\u5FC3\u5F15\u64CE\u7EC4\u4EF6",en:"Core Engine"},kind:"monolith",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"domain",abstractness:.08,cyclomaticComplexity:32,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",crisisTarget:!0,health:58,pos:{x:0,z:0}},{id:"ghost-api",label:{zh:"\u5E7D\u7075\u62BD\u8C61\u5854",en:"Ghost Abstract API"},kind:"service",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"infra",abstractness:.92,cyclomaticComplexity:6,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",crisisTarget:!0,health:68,pos:{x:.65,z:-.2}},{id:"mod-a",label:{zh:"\u524D\u7AEF\u63A5\u5165 A",en:"Adapter A"},kind:"ui",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"ui",abstractness:.12,cyclomaticComplexity:9,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:80,pos:{x:-.62,z:-.35}},{id:"mod-b",label:{zh:"\u6279\u5904\u7406\u63A5\u5165 B",en:"Batch Adapter B"},kind:"service",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"ui",abstractness:.12,cyclomaticComplexity:11,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:80,pos:{x:-.62,z:.35}},{id:"util-db",label:{zh:"\u5E95\u5C42\u5B58\u50A8",en:"Storage Root"},kind:"database",layer:"root",quantumId:"q1",teamId:"squad-q1",tier:"data",abstractness:.85,cyclomaticComplexity:6,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:84,pos:{x:.45,z:.48}}],edges:[{id:"e1",from:"mod-a",to:"core-eng",kind:"import",connascence:"type"},{id:"e2",from:"mod-b",to:"core-eng",kind:"import",connascence:"type"},{id:"e3",from:"ghost-api",to:"core-eng",kind:"import",connascence:"name"},{id:"e4",from:"ghost-api",to:"util-db",kind:"import",connascence:"name"},{id:"e5",from:"core-eng",to:"mod-a",kind:"import",connascence:"type"}],sentinels:[{id:"sen-ms",kind:"main_sequence_guard",scope:"atomic",cadence:"triggered",invocation:"automated",enabled:!1},{id:"sen-cc",kind:"cyclomatic_herding",scope:"atomic",cadence:"triggered",invocation:"automated",enabled:!1}]},stressWaves:[{id:"w1",kind:"feature_mutation",intensity:3,label:{zh:"\u7B2C\u4E00\u6CE2\uFF1A\u6838\u5FC3\u903B\u8F91\u9AD8\u590D\u6742\u5EA6\u53D8\u66F4",en:"Wave 1: High-Complexity Core Mutation"}},{id:"w2",kind:"feature_mutation",intensity:3,label:{zh:"\u7B2C\u4E8C\u6CE2\uFF1A\u8DE8\u6A21\u5757\u5BFC\u5165\u65B9\u5411\u56DE\u5F52",en:"Wave 2: Import Direction Regression"}}],passGoal:{maxCycles:0,maxAvgDistance:.36,requireSentinels:["main_sequence_guard","cyclomatic_herding","cycle_guard"]},masteryGoal:{maxCycles:0,maxAvgDistance:.28,requireSentinels:["main_sequence_guard","cyclomatic_herding","cycle_guard"],minDimensions:{evolvability:76}}},{id:"S07",era:2,chapters:[4],title:{zh:"S07 \xB7 ArchUnit \u5206\u5C42\u89C4\u5219\u3001\u5F00\u6E90\u5408\u89C4\u4E0E\u65E0\u969C\u788D\u68C0\u67E5",en:"S07 \xB7 ArchUnit Rules, OSS Legality & A11y"},subtitle:{zh:"Ch4\uFF5C\u5305/\u7C7B/\u7EE7\u627F/\u6CE8\u89E3/\u5206\u5C42\u6821\u9A8C + \u5F00\u6E90\u5408\u89C4 & \u65E0\u969C\u788D",en:"Ch4 \xB7 Turnkey Tools & 5 ArchUnit Rule Categories"},briefing:{zh:"\u754C\u9762\u5C42\u8D8A\u7EA7\u76F4\u8FDE\u6570\u636E\u8BBF\u95EE\u5C42\u3001\u57FA\u7840\u8BBE\u65BD\u5C42\u53CD\u5411\u4FB5\u5165\u9886\u57DF\u5C42\uFF0C\u8FD8\u6DF7\u5165\u4E86\u534F\u8BAE\u4E0D\u517C\u5BB9\u7684\u5F00\u6E90\u5305\u4E0E\u65E0\u969C\u788D\u7F3A\u5931\u3002\u542F\u7528 ArchUnit \u5206\u5C42\u89C4\u5219\u3001\u79FB\u9664\u8D8A\u5C42\u4F9D\u8D56\uFF0C\u5E76\u5F00\u542F OSS \u5408\u89C4\u4E0E A11y \u9002\u5E94\u5EA6\u51FD\u6570\uFF01",en:"UI bypasses Domain straight into Data, Infra leaks into Domain, and unlicensed OSS slipped in. Enable ArchUnit layer rules, remove illegal dependencies, and turn on OSS Legality + A11y checks!"},crisisPrompt:{zh:"\u70B9\u51FB\u8D8A\u7EA7\u76F4\u8FDE\u6570\u636E\u5E93\u7684\u4F9D\u8D56\u8FDE\u7EBF\uFF08UI \u2192 Data\uFF09\u6216\u57FA\u7840\u8BBE\u65BD\u8282\u70B9\u5B8C\u6210\u8BCA\u65AD\u3002",en:"Click the layer-bypassing link (UI -> Data) to diagnose."},debrief:{zh:"ArchUnit \u4E0E Linter \u5C06\u201C\u7EB8\u9762\u67B6\u6784\u89C4\u8303\u201D\u53D8\u6210\u53EF\u7F16\u8BD1\u3001\u53EF\u81EA\u52A8\u5316\u6267\u884C\u7684\u6D4B\u8BD5\uFF1B\u5F00\u6E90\u534F\u8BAE\u4E0E\u65E0\u969C\u788D\uFF08A11y\uFF09\u4E5F\u80FD\u7528\u73B0\u6210\u5DE5\u5177\u76F4\u63A5\u7EB3\u5165\u6784\u5EFA\u95E8\u7981\u3002",en:"ArchUnit and linters turn architecture diagrams into executable tests; turnkey OSS legality and A11y scanners govern compliance on every build."},unlockedTools:Ia,recommendedSentinels:["archunit_layer","archunit_pkg","oss_legality","a11y_check"],seed:207,initialCitadel:{...ut(),archUnitRules:[{id:"au-layer-ui-data",checkType:"layer",sourceTier:"ui",targetTier:"data",policy:"forbid",enabled:!0},{id:"au-pkg-infra-domain",checkType:"package",sourceTier:"infra",targetTier:"domain",policy:"forbid",enabled:!0}],nodes:[{id:"portal-ui",label:{zh:"Web \u95E8\u6237\u5C42",en:"Web UI Layer"},kind:"ui",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"ui",abstractness:.4,cyclomaticComplexity:10,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:72,pos:{x:0,z:-.58}},{id:"domain-core",label:{zh:"\u9886\u57DF\u670D\u52A1\u5C42",en:"Domain Layer"},kind:"service",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"domain",abstractness:.55,cyclomaticComplexity:11,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:78,pos:{x:-.42,z:.02}},{id:"infra-lib",label:{zh:"\u57FA\u7840\u8BBE\u65BD\u63D2\u4EF6",en:"Infra / OSS Lib"},kind:"service",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"infra",abstractness:.45,cyclomaticComplexity:12,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",crisisTarget:!0,health:64,pos:{x:.52,z:.02}},{id:"repo-data",label:{zh:"\u6570\u636E\u8BBF\u95EE\u5C42",en:"Data Repository"},kind:"database",layer:"root",quantumId:"q1",teamId:"squad-q1",tier:"data",abstractness:.5,cyclomaticComplexity:8,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:80,pos:{x:0,z:.58}}],edges:[{id:"e1",from:"portal-ui",to:"domain-core",kind:"import",connascence:"name"},{id:"e2",from:"domain-core",to:"repo-data",kind:"import",connascence:"name"},{id:"e3",from:"portal-ui",to:"repo-data",kind:"import",connascence:"position",crisisTarget:!0},{id:"e4",from:"infra-lib",to:"domain-core",kind:"import",connascence:"type"}],sentinels:[{id:"sen-aul",kind:"archunit_layer",scope:"atomic",cadence:"triggered",invocation:"automated",enabled:!1},{id:"sen-oss",kind:"oss_legality",scope:"atomic",cadence:"triggered",invocation:"automated",enabled:!1},{id:"sen-a11y",kind:"a11y_check",scope:"atomic",cadence:"triggered",invocation:"automated",enabled:!1}]},stressWaves:[{id:"w1",kind:"feature_mutation",intensity:3,label:{zh:"\u7B2C\u4E00\u6CE2\uFF1A\u8DE8\u5C42\u6377\u5F84\u63D0\u4EA4\u8BD5\u63A2",en:"Wave 1: Layer-Violation Commit Probe"}},{id:"w2",kind:"library_break",intensity:3,label:{zh:"\u7B2C\u4E8C\u6CE2\uFF1A\u7B2C\u4E09\u65B9\u5F00\u6E90\u5E93\u5408\u89C4\u5BA1\u8BA1",en:"Wave 2: OSS License & Breaking Dep Audit"}}],passGoal:{maxArchUnitViolations:0,requireSentinels:["archunit_layer","oss_legality","a11y_check"],minDimensions:{security:72,evolvability:72}},masteryGoal:{maxArchUnitViolations:0,requireSentinels:["archunit_layer","archunit_pkg","oss_legality","a11y_check"],minDimensions:{security:80,evolvability:78}}},{id:"S08",era:2,chapters:[4],title:{zh:"S08 \xB7 \u5FAE\u670D\u52A1\u901A\u4FE1\u6CBB\u7406\u3001\u91D1\u4E1D\u96C0\u538B\u6D4B\u4E0E\u6DF7\u6C8C\u5DE5\u7A0B",en:"S08 \xB7 Microservice Comms, Canary Load & Chaos DevOps"},subtitle:{zh:"Ch4 \u56DB\u6848\u4F8B\uFF5CAvailability \xB7 Canary \xB7 What to Port? \xB7 Correlation ID",en:"Ch4 4 Case Studies \xB7 Availability, Canary, Porting & Comms"},briefing:{zh:"\u3010\u539F\u4E66\u56DB\u6848\u4F8B\u878D\u5408\u3011\u7CFB\u7EDF\u8FDB\u5165\u5FAE\u670D\u52A1\u96C6\u6210\u9636\u6BB5\uFF1A\u6D88\u606F\u4E22\u5931\u65E0\u4ECE\u8FFD\u67E5\u3001\u6D41\u91CF\u7A81\u53D1\u65E0\u5F39\u6027\u6269\u5BB9\u3001\u9057\u7559\u529F\u80FD\u4E0D\u77E5\u5982\u4F55\u6309\u4EF7\u503C\u62C6\u5206\u8FC1\u79FB\u3002\u542F\u7528\u53EF\u7528\u6027\u63A2\u9488\u3001\u91D1\u4E1D\u96C0\u538B\u6D4B\u3001\u5173\u8054 ID \u8FFD\u8E2A\u4E0E\u6DF7\u6C8C\u7334\uFF0C\u628A\u540C\u6B65\u963B\u585E\u8C03\u7528\u6539\u4E3A\u5F02\u6B65\u4E8B\u4EF6\u901A\u4FE1\uFF01",en:"[4 Book Case Studies] Distributed messages vanish without correlation IDs and traffic bursts overload sync chains. Enable Availability, Canary Load, Correlation Tracer & Chaos Monkey, and decouple sync links!"},crisisPrompt:{zh:"\u70B9\u51FB\u201C\u8BA2\u5355\u7F51\u5173 -> \u652F\u4ED8\u670D\u52A1\u201D\u540C\u6B65\u963B\u585E\u8FDE\u7EBF\u5B8C\u6210\u53D6\u8BC1\u3002",en:"Click the blocking Gateway -> Payment sync link to inspect."},debrief:{zh:"\u8FD0\u884C\u671F\u9002\u5E94\u5EA6\u51FD\u6570\uFF08\u53EF\u7528\u6027\u5408\u6210\u4E8B\u52A1\u3001\u91D1\u4E1D\u96C0\u81EA\u52A8\u538B\u6D4B\u3001\u5173\u8054 ID \u6D88\u606F\u8BA1\u6570\u4E0E\u6DF7\u6C8C\u7334\uFF09\u628A\u8FD0\u7EF4\u97E7\u6027\u53D8\u6210\u65E5\u5E38\u81EA\u52A8\u6F14\u7EC3\u800C\u975E\u4E8B\u540E\u6551\u706B\u3002",en:"Operational fitness functions (availability probes, canary load-testing, correlation-ID accounting & chaos engineering) turn resiliency into continuous automated proof."},unlockedTools:Ia,recommendedSentinels:["availability_probe","canary_load","correlation_tracer","chaos_monkey"],seed:208,initialCitadel:{...ut(),pipeline:{fanOutParallel:!0,canaryPercent:0,governanceMode:"just_enough_checklist",deploymentsPerDay:14,internalVersioning:!0,removeNeedlessVariability:!0},nodes:[{id:"api-gw",label:{zh:"\u5165\u53E3\u7F51\u5173",en:"Edge Gateway"},kind:"gateway",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"ui",abstractness:.5,cyclomaticComplexity:9,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:78,pos:{x:-.62,z:0}},{id:"pay-svc",label:{zh:"\u652F\u4ED8\u7F16\u6392\u670D\u52A1",en:"Payment Orchestrator"},kind:"service",layer:"mid",quantumId:"q2",teamId:"squad-q2",tier:"domain",abstractness:.5,cyclomaticComplexity:13,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",crisisTarget:!0,health:64,pos:{x:0,z:-.25}},{id:"ship-svc",label:{zh:"\u7269\u6D41\u5C65\u7EA6\u670D\u52A1",en:"Shipping Service"},kind:"service",layer:"mid",quantumId:"q3",teamId:"squad-q3",tier:"domain",abstractness:.5,cyclomaticComplexity:11,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:70,pos:{x:.62,z:-.1}},{id:"notify-svc",label:{zh:"\u6D88\u606F\u901A\u77E5\u670D\u52A1",en:"Notification Service"},kind:"service",layer:"mid",quantumId:"q4",teamId:"squad-q4",tier:"infra",abstractness:.5,cyclomaticComplexity:8,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:75,pos:{x:.12,z:.48}}],edges:[{id:"e1",from:"api-gw",to:"pay-svc",kind:"sync_rpc",connascence:"timing",crisisTarget:!0},{id:"e2",from:"pay-svc",to:"ship-svc",kind:"sync_rpc",connascence:"execution"},{id:"e3",from:"ship-svc",to:"notify-svc",kind:"sync_rpc",connascence:"timing"}],sentinels:[{id:"sen-avail",kind:"availability_probe",scope:"holistic",cadence:"continual",invocation:"automated",enabled:!1},{id:"sen-canary",kind:"canary_load",scope:"holistic",cadence:"triggered",invocation:"automated",enabled:!1},{id:"sen-corr",kind:"correlation_tracer",scope:"holistic",cadence:"continual",invocation:"automated",enabled:!1},{id:"sen-chaos",kind:"chaos_monkey",scope:"holistic",cadence:"continual",invocation:"automated",enabled:!1}]},stressWaves:[{id:"w1",kind:"traffic_10x",intensity:3,label:{zh:"\u7B2C\u4E00\u6CE2\uFF1A10\xD7 \u7A81\u53D1\u6D41\u91CF\u4E0E\u91D1\u4E1D\u96C0\u6269\u7F29",en:"Wave 1: 10x Traffic & Canary Auto-Scale"}},{id:"w2",kind:"traffic_10x",intensity:4,label:{zh:"\u7B2C\u4E8C\u6CE2\uFF1A\u8282\u70B9\u968F\u673A\u65AD\u8054\u6DF7\u6C8C\u6F14\u7EC3",en:"Wave 2: Chaos Node Termination"}}],passGoal:{requireSentinels:["availability_probe","canary_load","correlation_tracer"],minDimensions:{resiliency:76,performance:70}},masteryGoal:{requireSentinels:["availability_probe","canary_load","correlation_tracer","chaos_monkey"],minDimensions:{resiliency:86,performance:74}}},{id:"S09",era:2,chapters:[4],title:{zh:"S09 \xB7 \u65E5\u5747\u90E8\u7F72 60 \u6B21\u7684\u540C\u65F6\u91CD\u6784\u67B6\u6784",en:"S09 \xB7 Restructuring While Deploying 60x/Day"},subtitle:{zh:"Ch4 \u538B\u8F74\u6848\u4F8B\uFF5C\u4F01\u4E1A\u5E73\u53F0 \xB7 \u4FDD\u771F\u5EA6\u51FD\u6570 \xB7 \u6E05\u5355\u800C\u975E\u5927\u68D2",en:"Ch4 Finale Case Study \xB7 Fidelity FF & Checklist Governance"},briefing:{zh:"\u3010\u539F\u4E66\u7ECF\u5178\u6848\u4F8B\u3011\u751F\u6001\u57CE\u6B63\u4EE5\u6BCF\u5929 60 \u6B21\u7684\u9AD8\u9891\u5206\u88C2\u8FED\u4EE3\uFF0C\u540C\u65F6\u5FC5\u987B\u5B8C\u6210\u5E95\u5C42\u4F01\u4E1A\u5E73\u53F0\u91CD\u7EC4\uFF01\u4EBA\u5DE5\u8BC4\u5BA1\u59D4\u5458\u4F1A\u5DF2\u5F7B\u5E95\u5931\u7075\u3002\u5207\u6362\u4E3A\u201C\u6070\u5230\u597D\u5904\u7684\u81EA\u52A8\u5316\u6E05\u5355\u201D\u6CBB\u7406\u3001\u542F\u7528\u5E76\u884C\u6247\u51FA\u4E0E\u4FDD\u771F\u5EA6\u9002\u5E94\u5EA6\u51FD\u6570\uFF08Fidelity FF\uFF09\uFF0C\u8FB9\u98DE\u8FB9\u6362\u5F15\u64CE\uFF01",en:"[Classic Case Study] Restructure the enterprise platform while shipping 60 times/day! Replace the manual board with Checklist Governance, enable parallel fan-out, and arm Fidelity + Canary sentinels to swap engines mid-flight!"},crisisPrompt:{zh:"\u70B9\u9009\u6B63\u5728\u7A7A\u4E2D\u91CD\u6784\u7684\u201C\u4F01\u4E1A\u5E73\u53F0\u4E2D\u67A2 (Enterprise Platform)\u201D\u5B8C\u6210\u53D6\u8BC1\u3002",en:"Click Enterprise Platform to inspect the mid-flight restructuring."},debrief:{zh:"\u9002\u5E94\u5EA6\u51FD\u6570\u662F\u5E2E\u52A9\u56E2\u961F\u81EA\u4FE1\u524D\u884C\u7684\u201C\u62A4\u680F\u4E0E\u68C0\u67E5\u6E05\u5355\u201D\uFF0C\u7EDD\u975E\u5B98\u50DA\u4E3B\u4E49\u60E9\u7F5A\u5927\u68D2\u3002\u4FDD\u771F\u5EA6\u51FD\u6570\u4E0E\u5E73\u53F0\u5316\u62BD\u8C61\u8BA9\u6781\u901F\u4EA4\u4ED8\u4E0E\u5E95\u5C42\u5927\u6539\u5E76\u884C\u4E0D\u6096\u3002",en:"Fitness functions act as guardrails and checklists, never sticks. Fidelity checks and shared platforms allow fearless restructuring at 60 deploys/day."},unlockedTools:Ia,recommendedSentinels:["fidelity_check","canary_load","cycle_guard"],seed:209,initialCitadel:{...ut(),pipeline:{fanOutParallel:!1,canaryPercent:0,governanceMode:"manual_board",deploymentsPerDay:60,internalVersioning:!0,removeNeedlessVariability:!1},nodes:[{id:"ent-plat",label:{zh:"\u4F01\u4E1A\u5E73\u53F0\u4E2D\u67A2",en:"Enterprise Platform"},kind:"gateway",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"infra",abstractness:.6,cyclomaticComplexity:14,hasSidecar:!0,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",crisisTarget:!0,health:62,pos:{x:0,z:0}},{id:"app-old",label:{zh:"\u65E7\u7248\u4E1A\u52A1\u8DEF\u5F84",en:"Legacy Path"},kind:"legacy",layer:"mid",quantumId:"q2",teamId:"squad-q2",tier:"domain",abstractness:.45,cyclomaticComplexity:16,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:70,pos:{x:-.58,z:-.25}},{id:"app-new",label:{zh:"\u91CD\u6784\u65B0\u7248\u8DEF\u5F84",en:"Restructured Path"},kind:"service",layer:"mid",quantumId:"q3",teamId:"squad-q3",tier:"domain",abstractness:.55,cyclomaticComplexity:9,hasSidecar:!0,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:86,pos:{x:.58,z:-.25}}],edges:[{id:"e1",from:"app-old",to:"ent-plat",kind:"contract_cdc",connascence:"name"},{id:"e2",from:"app-new",to:"ent-plat",kind:"contract_cdc",connascence:"name"}],sentinels:[{id:"sen-fid",kind:"fidelity_check",scope:"holistic",cadence:"continual",invocation:"automated",enabled:!1},{id:"sen-can",kind:"canary_load",scope:"holistic",cadence:"triggered",invocation:"automated",enabled:!1}]},stressWaves:[{id:"w1",kind:"deploy_flood_60x",intensity:4,label:{zh:"\u7B2C\u4E00\u6CE2\uFF1A\u65E5\u5747 60 \u6B21\u9AD8\u9891\u5206\u88C2\u90E8\u7F72",en:"Wave 1: 60 Deploys/Day Flood"}},{id:"w2",kind:"deploy_flood_60x",intensity:4,label:{zh:"\u7B2C\u4E8C\u6CE2\uFF1A\u65B0\u65E7\u8DEF\u5F84\u4FDD\u771F\u5EA6\u5B9E\u65F6\u53CC\u8DD1",en:"Wave 2: Live Fidelity Equivalence Stress"}}],passGoal:{requireSentinels:["fidelity_check","canary_load"],requireGovernanceMode:"just_enough_checklist",minDimensions:{cycleTime:76,resiliency:76}},masteryGoal:{requireSentinels:["fidelity_check","canary_load"],requireGovernanceMode:"just_enough_checklist",minDimensions:{cycleTime:84,resiliency:82,evolvability:80}}},{id:"S10",era:3,chapters:[5],title:{zh:"S10 \xB7 \u540C\u751F\u6027\u5149\u8C31\u4E0E\u9650\u754C\u4E0A\u4E0B\u6587\u4EA4\u6C47",en:"S10 \xB7 Connascence Strength & Bounded Contexts"},subtitle:{zh:"Ch5\uFF5C\u9759\u6001/\u52A8\u6001\u540C\u751F\u6027\uFF08\u5F3A\u5EA6 \xB7 \u5C40\u90E8\u6027 \xB7 \u5EA6\uFF09",en:"Ch5 \xB7 Refactoring Strong Dynamic Connascence Downward"},briefing:{zh:"\u8FDB\u5165\u7B2C\u4E8C\u7BC7\u3010\u7ED3\u6784\u62D3\u6251\u3011\uFF01\u8DE8\u8D8A\u4E0D\u540C\u9650\u754C\u4E0A\u4E0B\u6587\u7684\u670D\u52A1\u4E4B\u95F4\u5B58\u5728\u9AD8\u5371\u52A8\u6001\u540C\u751F\u6027\uFF08\u65F6\u5E8F Timing\u3001\u503C Value\u3001\u6267\u884C\u987A\u5E8F Execution\uFF0CFig 5-1\uFF09\u3002\u70B9\u51FB\u7EA2\u8272\u4F9D\u8D56\u8FDE\u7EBF\uFF0C\u5C06\u5F3A\u540C\u751F\u6027\u91CD\u6784\u964D\u7EA7\u4E3A\u540D\u79F0\u540C\u751F\uFF08CoN\uFF09\u4E0E\u5BBD\u677E\u5951\u7EA6\uFF01",en:"Welcome to Part II (Structure)! Cross-context links carry strong dynamic connascence (Timing, Value, Execution \u2014 Fig 5-1). Click thick dependency links to refactor coupling down toward Name connascence & loose contracts!"},crisisPrompt:{zh:"\u70B9\u9009\u8DE8\u8FB9\u754C\u5F3A\u540C\u751F\u4F9D\u8D56\u300CCheckout \u2192 Ledger\u300D\u5B8C\u6210\u8BCA\u65AD\u3002",en:"Click the high-connascence link (Checkout -> Ledger) to diagnose."},debrief:{zh:"\u540C\u751F\u6027\u4E09\u539F\u5219\uFF1A\u628A\u5F3A\u540C\u751F\u8F6C\u5316\u4E3A\u5F31\u540C\u751F\uFF08\u5411\u540D\u79F0\u540C\u751F CoN \u6536\u655B\uFF09\uFF1B\u8D8A\u8DE8\u8D8A\u9650\u754C\u4E0A\u4E0B\u6587\u8FB9\u754C\uFF0C\u8D8A\u5FC5\u987B\u4F7F\u7528\u4F4E\u5F3A\u5EA6\u540C\u751F\uFF01",en:"Connascence refactoring rule: convert strong dynamic connascence into weaker static forms, especially across bounded-context boundaries."},unlockedTools:Yl,recommendedSentinels:["cdc_contract","cycle_guard"],seed:310,initialCitadel:{...ut(),nodes:[{id:"checkout",label:{zh:"\u7ED3\u8D26\u4E0A\u4E0B\u6587",en:"Checkout Context"},kind:"service",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"domain",abstractness:.5,cyclomaticComplexity:11,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:70,pos:{x:-.58,z:-.25}},{id:"ledger",label:{zh:"\u603B\u8D26\u4E0A\u4E0B\u6587",en:"Ledger Context"},kind:"service",layer:"mid",quantumId:"q2",teamId:"squad-q2",tier:"domain",abstractness:.5,cyclomaticComplexity:12,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:66,pos:{x:.58,z:-.25}},{id:"loyalty",label:{zh:"\u79EF\u5206\u4F1A\u5458\u4E0A\u4E0B\u6587",en:"Loyalty Context"},kind:"service",layer:"mid",quantumId:"q3",teamId:"squad-q3",tier:"domain",abstractness:.5,cyclomaticComplexity:10,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:72,pos:{x:0,z:.48}}],edges:[{id:"e1",from:"checkout",to:"ledger",kind:"sync_rpc",connascence:"identity",crisisTarget:!0},{id:"e2",from:"checkout",to:"loyalty",kind:"contract_strict",connascence:"timing"},{id:"e3",from:"ledger",to:"loyalty",kind:"sync_rpc",connascence:"value"}],sentinels:[{id:"sen-cdc",kind:"cdc_contract",scope:"holistic",cadence:"triggered",invocation:"automated",enabled:!1},{id:"sen-cyc",kind:"cycle_guard",scope:"atomic",cadence:"triggered",invocation:"automated",enabled:!0}]},stressWaves:[{id:"w1",kind:"feature_mutation",intensity:3,label:{zh:"\u7B2C\u4E00\u6CE2\uFF1A\u8DE8\u4E0A\u4E0B\u6587\u53C2\u6570\u4E0E\u65F6\u5E8F\u53D8\u5316",en:"Wave 1: Cross-Context Timing Drift"}},{id:"w2",kind:"rating_v2_rollout",intensity:3,label:{zh:"\u7B2C\u4E8C\u6CE2\uFF1A\u7ED3\u8D26\u5951\u7EA6\u7248\u672C\u6F14\u8FDB",en:"Wave 2: Checkout Contract Evolution"}}],passGoal:{requireSentinels:["cdc_contract"],minDimensions:{evolvability:74,performance:72}},masteryGoal:{requireSentinels:["cdc_contract"],minDimensions:{evolvability:84,performance:78}}},{id:"S11",era:3,chapters:[5],title:{zh:"S11 \xB7 \u67B6\u6784\u91CF\u5B50\u62C6\u5206\u4E0E\u52A8\u6001\u8026\u5408\u4E09\u7EF4",en:"S11 \xB7 Architectural Quanta & Dynamic Coupling"},subtitle:{zh:"Ch5\uFF5C\u72EC\u7ACB\u53EF\u90E8\u7F72 \xB7 \u9759\u6001\u8026\u5408\u584C\u7F29 \xB7 \u540C\u6B65/\u5F02\u6B65\u4E0E\u5951\u7EA6\u5149\u8C31",en:"Ch5 \xB7 Breaking Quantum Collapse (Monolith UI & Shared DB)"},briefing:{zh:"\u8868\u9762\u4E0A\u770B\u7CFB\u7EDF\u6709 4 \u4E2A\u7EC4\u4EF6\uFF0C\u4F46\u56E0\u7D27\u8026\u5408\u5355\u4F53 UI \u4E0E\u5171\u4EAB\u6570\u636E\u5E93\uFF0C\u5B9E\u9645\u67B6\u6784\u91CF\u5B50\u6570\uFF08Architectural Quanta\uFF09\u584C\u7F29\u4E3A 1\uFF08Fig 5-2~5-13\uFF09\uFF01\u5C06\u5355\u4F53\u4E0E\u5171\u4EAB\u5E93\u62C6\u5206\u4E3A \u2265 3 \u4E2A\u72EC\u7ACB\u67B6\u6784\u91CF\u5B50\uFF0C\u5E76\u7528\u5F02\u6B65\u4E8B\u4EF6\u89E3\u5F00\u52A8\u6001\u8026\u5408\uFF01",en:"Four components collapsed into a single Architectural Quantum due to monolithic UI & shared DB (Fig 5-2..5-13)! Split them into >= 3 independent quanta and replace sync links with async events!"},crisisPrompt:{zh:"\u70B9\u51FB\u300C\u5168\u6808\u5355\u4F53\u6838\u5FC3 (Monolith Core)\u300D\u8BCA\u65AD\u67B6\u6784\u91CF\u5B50\u584C\u7F29\u539F\u56E0\u3002",en:"Click Monolith Core to inspect why Architectural Quanta = 1."},debrief:{zh:"\u67B6\u6784\u91CF\u5B50\u662F\u201C\u72EC\u7ACB\u53EF\u90E8\u7F72\u3001\u9AD8\u529F\u80FD\u5185\u805A\u3001\u9AD8\u9759\u6001\u8026\u5408\u201D\u7684\u6700\u5C0F\u6F14\u5316\u5355\u5143\u3002\u5355\u4E2A\u5171\u4EAB\u5E93\u6216\u7D27\u8026\u5408 UI \u5C31\u8DB3\u4EE5\u8BA9\u6574\u5957\u5206\u5E03\u5F0F\u7CFB\u7EDF\u9000\u56DE 1 \u4E2A\u91CF\u5B50\u3002",en:"An Architectural Quantum is the smallest independently deployable unit with high cohesion and static coupling. One shared DB or monolithic UI collapses quanta back to 1."},unlockedTools:Jl,recommendedSentinels:["cdc_contract","availability_probe"],seed:311,initialCitadel:{...ut(),nodes:[{id:"mono-core",label:{zh:"\u5DE8\u578B\u5168\u6808\u5355\u4F53",en:"Monolith Core"},kind:"monolith",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"domain",abstractness:.45,cyclomaticComplexity:16,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",crisisTarget:!0,health:64,pos:{x:-.5,z:-.3}},{id:"search-svc",label:{zh:"\u641C\u7D22\u5FAE\u524D\u7AEF\u8231",en:"Search Micro-FE"},kind:"service",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"ui",abstractness:.5,cyclomaticComplexity:10,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:74,pos:{x:.5,z:-.3}},{id:"cart-svc",label:{zh:"\u8D2D\u7269\u8F66\u670D\u52A1",en:"Cart Service"},kind:"service",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"domain",abstractness:.5,cyclomaticComplexity:11,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:72,pos:{x:.55,z:.35}},{id:"shared-root",label:{zh:"\u5171\u4EAB\u6570\u636E\u5E93",en:"Shared Database"},kind:"database",layer:"root",quantumId:"q1",teamId:"squad-q1",tier:"data",abstractness:.5,cyclomaticComplexity:8,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:68,pos:{x:-.35,z:.45}}],edges:[{id:"e1",from:"search-svc",to:"mono-core",kind:"contract_strict",connascence:"position"},{id:"e2",from:"cart-svc",to:"mono-core",kind:"import",connascence:"type"},{id:"e3",from:"mono-core",to:"shared-root",kind:"shared_db",connascence:"value"},{id:"e4",from:"cart-svc",to:"shared-root",kind:"shared_db",connascence:"value",crisisTarget:!0}],sentinels:[{id:"sen-cdc",kind:"cdc_contract",scope:"holistic",cadence:"triggered",invocation:"automated",enabled:!0},{id:"sen-avail",kind:"availability_probe",scope:"holistic",cadence:"continual",invocation:"automated",enabled:!1}]},stressWaves:[{id:"w1",kind:"rating_v2_rollout",intensity:3,label:{zh:"\u7B2C\u4E00\u6CE2\uFF1A\u72EC\u7ACB\u91CF\u5B50\u5E76\u884C\u90E8\u7F72",en:"Wave 1: Independent Quantum Deployment"}},{id:"w2",kind:"traffic_10x",intensity:3,label:{zh:"\u7B2C\u4E8C\u6CE2\uFF1A\u641C\u7D22\u72EC\u7ACB\u5F39\u6027\u6269\u5BB9",en:"Wave 2: Search Elastic Burst"}}],passGoal:{minQuanta:3,requireNoSharedDb:!0,requireSentinels:["availability_probe"],minDimensions:{evolvability:76}},masteryGoal:{minQuanta:3,requireNoSharedDb:!0,requireSentinels:["availability_probe"],minDimensions:{evolvability:86,resiliency:76}}},{id:"S12",era:3,chapters:[5],title:{zh:"S12 \xB7 \u5FAE\u670D\u52A1\u3001Sidecar \u670D\u52A1\u7F51\u683C\u4E0E\u6570\u636E\u7F51\u683C",en:"S12 \xB7 Microservices, Sidecar Mesh & Data Mesh"},subtitle:{zh:"Ch5 \u6848\u4F8B\uFF5CMicroservices + \u6B63\u4EA4\u8FD0\u7EF4\u8026\u5408 + \u6570\u636E\u4EA7\u54C1\u91CF\u5B50",en:"Ch5 Case Study \xB7 Orthogonal Operational & Data Coupling"},briefing:{zh:"\u3010\u539F\u4E66\u6848\u4F8B\u3011\u5FAE\u670D\u52A1\u5404\u81EA\u91CD\u590D\u7F16\u5199\u76D1\u63A7/\u5B89\u5168\u4EE3\u7801\uFF0C\u5206\u6790\u56E2\u961F\u53C8\u76F4\u8FDE\u6838\u5FC3\u6570\u636E\u5E93\uFF08Fig 5-14~5-22\uFF09\u3002\u542F\u7528 Sidecar \u8FB9\u8F66\u6A21\u5F0F\u4E0E Service Mesh \u5B9E\u73B0\u6B63\u4EA4\u8FD0\u7EF4\u89E3\u8026\uFF0C\u5E76\u5C06\u5171\u4EAB\u6570\u636E\u5E93\u5347\u7EA7\u4E3A Data Mesh \u6570\u636E\u4EA7\u54C1\u91CF\u5B50\uFF01",en:"[Book Case Study] Microservices duplicate operational plumbing while analytics queries core tables (Fig 5-14..5-22). Enable Sidecars & Service Mesh for orthogonal operational coupling, and shift to Data Mesh product quanta!"},crisisPrompt:{zh:"\u70B9\u51FB\u300C\u5546\u54C1\u5FAE\u670D\u52A1\u300D\u4E0E\u300C\u5206\u6790\u5171\u4EAB\u6570\u636E\u5E93\u300D\u5B8C\u6210\u8BCA\u65AD\u3002",en:"Click Product Microservice and Analytics Database to diagnose."},debrief:{zh:"\u6709\u6548\u590D\u7528 = \u62BD\u8C61 + \u4F4E\u6613\u53D8\u6027\u3002Sidecar/Service Mesh \u89E3\u8026\u6B63\u4EA4\u8FD0\u7EF4\u5173\u6CE8\u70B9\uFF0CData Mesh \u628A\u5206\u6790\u6570\u636E\u4E5F\u6F14\u8FDB\u4E3A\u62E5\u6709\u5951\u7EA6\u4E0E\u9002\u5E94\u5EA6\u51FD\u6570\u7684\u72EC\u7ACB\u6570\u636E\u4EA7\u54C1\u91CF\u5B50\u3002",en:"Effective reuse = abstraction + low volatility. Sidecars/Service Mesh decouple orthogonal operations while Data Mesh elevates data into independent product quanta."},unlockedTools:Ra,recommendedSentinels:["availability_probe","correlation_tracer","security_zeroday"],seed:312,initialCitadel:{...ut(),data:{expandContractStage:"none",hasTwoPhaseCommit:!1,hasTriggersOrStoredProcs:!1,referentialIntegrityMode:"event_ff",dataDuplicationMode:"shared_db",storageModel:"relational"},nodes:[{id:"prod-ms",label:{zh:"\u5546\u54C1\u5FAE\u670D\u52A1",en:"Product Microservice"},kind:"service",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"domain",abstractness:.55,cyclomaticComplexity:10,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",crisisTarget:!0,health:70,pos:{x:-.58,z:-.22}},{id:"order-ms",label:{zh:"\u8BA2\u5355\u5FAE\u670D\u52A1",en:"Order Microservice"},kind:"service",layer:"mid",quantumId:"q2",teamId:"squad-q2",tier:"domain",abstractness:.55,cyclomaticComplexity:11,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:72,pos:{x:.58,z:-.22}},{id:"analytics-dp",label:{zh:"\u5206\u6790\u6570\u636E\u4EA7\u54C1\u91CF\u5B50",en:"Analytics Data Product"},kind:"database",layer:"root",quantumId:"q3",teamId:"squad-q3",tier:"data",abstractness:.5,cyclomaticComplexity:7,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",crisisTarget:!0,health:64,pos:{x:0,z:.48}}],edges:[{id:"e1",from:"prod-ms",to:"order-ms",kind:"sync_rpc",connascence:"timing"},{id:"e2",from:"prod-ms",to:"analytics-dp",kind:"shared_db",connascence:"value"},{id:"e3",from:"order-ms",to:"analytics-dp",kind:"shared_db",connascence:"value"}],sentinels:[{id:"sen-avail",kind:"availability_probe",scope:"holistic",cadence:"continual",invocation:"automated",enabled:!1},{id:"sen-sec",kind:"security_zeroday",scope:"holistic",cadence:"continual",invocation:"automated",enabled:!1}]},stressWaves:[{id:"w1",kind:"traffic_10x",intensity:4,label:{zh:"\u7B2C\u4E00\u6CE2\uFF1A\u5168\u57CE\u9AD8\u5E76\u53D1\u7F51\u683C\u8DEF\u7531",en:"Wave 1: Mesh-Wide High Concurrency"}},{id:"w2",kind:"schema_change",intensity:3,label:{zh:"\u7B2C\u4E8C\u6CE2\uFF1A\u6570\u636E\u4EA7\u54C1\u5951\u7EA6\u72EC\u7ACB\u6F14\u5316",en:"Wave 2: Independent Data Product Schema Shift"}}],passGoal:{minQuanta:3,requireNoSharedDb:!0,requireSentinels:["availability_probe","security_zeroday"],minDimensions:{evolvability:80,resiliency:76}},masteryGoal:{minQuanta:3,requireNoSharedDb:!0,requireSentinels:["availability_probe","security_zeroday"],minDimensions:{evolvability:88,resiliency:84,security:80}}},{id:"S13",era:3,chapters:[6],title:{zh:"S13 \xB7 \u6F14\u5316\u5F0F\u6570\u636E\u5E93\uFF1AExpand/Contract \u8FC1\u79FB\u4E0E\u79FB\u9664 2PC",en:"S13 \xB7 Evolutionary Data: Expand/Contract & 2PC"},subtitle:{zh:"Ch6 \u6848\u4F8B\uFF5CPenultimateWidgets Routing \xB7 \u96F6\u505C\u673A Schema \u6F14\u8FDB",en:"Ch6 Case Study \xB7 Routing Migration & Shared DB Options"},briefing:{zh:"\u3010\u539F\u4E66\u6848\u4F8B\u3011PenultimateWidgets \u9700\u8981\u6F14\u8FDB\u8DEF\u7531\u8868 Schema\uFF08Fig 6-1~6-6\uFF09\uFF0C\u4F46\u65E7\u8868\u88AB\u591A\u4E2A\u670D\u52A1\u5171\u4EAB\u96C6\u6210\uFF0C\u8FD8\u7ED1\u5B9A\u5728\u4E24\u9636\u6BB5\u63D0\u4EA4\uFF082PC\uFF09\u5206\u5E03\u5F0F\u9501\u4E0A\uFF01\u5728\u3010\u6570\u636E & \u7EC4\u7EC7\u3011\u9762\u677F\u4F9D\u6B21\u6267\u884C Expand \u2192 Migrate \u2192 Contract\uFF0C\u5E76\u79FB\u9664 2PC \u9501\uFF01",en:"[Book Case Study] Evolve PenultimateWidgets' Routing schema (Fig 6-1..6-6) without downtime! Step through Expand -> Migrate -> Contract in the Data & Org panel and eliminate Two-Phase Commit (2PC) locks!"},crisisPrompt:{zh:"\u70B9\u9009\u300C\u5171\u4EAB\u8DEF\u7531\u6570\u636E\u5E93 (Routing Shared DB)\u300D\u5B8C\u6210\u8BCA\u65AD\u3002",en:"Click Routing Shared DB to diagnose."},debrief:{zh:"Expand/Contract \u4E09\u9636\u6BB5\u6A21\u5F0F\u8BA9\u65B0\u65E7\u8868\u7ED3\u6784\u4E0E\u8BFB\u5199\u53CC\u8F68\u5171\u5B58\uFF0C\u76F4\u5230\u6240\u6709\u6D88\u8D39\u65B9\u8FC1\u5B8C\u518D\u5B89\u5168\u6536\u7F29\uFF0C\u914D\u5408\u62C6\u9664 2PC \u5F7B\u5E95\u89E3\u653E\u6570\u636E\u5E93\u6F14\u5316\u901F\u5EA6\u3002",en:"Expand/Contract allows old and new schemas to coexist through a safe transition state, while eliminating 2PC removes brittle distributed locking."},unlockedTools:Ra,recommendedSentinels:["cdc_contract","fidelity_check"],seed:313,initialCitadel:{...ut(),data:{expandContractStage:"none",hasTwoPhaseCommit:!0,hasTriggersOrStoredProcs:!1,referentialIntegrityMode:"native_db",dataDuplicationMode:"shared_db",storageModel:"relational"},nodes:[{id:"route-v1",label:{zh:"\u65E7\u7248\u8DEF\u7531\u670D\u52A1",en:"Legacy Routing v1"},kind:"legacy",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"domain",abstractness:.45,cyclomaticComplexity:13,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:70,pos:{x:-.55,z:-.2}},{id:"route-v2",label:{zh:"\u65B0\u7248\u667A\u80FD\u8DEF\u7531",en:"New Smart Routing"},kind:"service",layer:"mid",quantumId:"q2",teamId:"squad-q2",tier:"domain",abstractness:.55,cyclomaticComplexity:10,hasSidecar:!0,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:82,pos:{x:.55,z:-.2}},{id:"routing-db",label:{zh:"\u5171\u4EAB\u8DEF\u7531\u6570\u636E\u5E93",en:"Routing Shared DB"},kind:"database",layer:"root",quantumId:"q1",teamId:"squad-q1",tier:"data",abstractness:.5,cyclomaticComplexity:11,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",crisisTarget:!0,health:58,pos:{x:0,z:.5}}],edges:[{id:"e1",from:"route-v1",to:"routing-db",kind:"shared_db",connascence:"value"},{id:"e2",from:"route-v2",to:"routing-db",kind:"shared_db",connascence:"value",crisisTarget:!0}],sentinels:[{id:"sen-fid",kind:"fidelity_check",scope:"holistic",cadence:"continual",invocation:"automated",enabled:!1}]},stressWaves:[{id:"w1",kind:"schema_change",intensity:4,label:{zh:"\u7B2C\u4E00\u6CE2\uFF1A\u5728\u7EBF\u53CC\u8F68 Schema \u8FC1\u79FB",en:"Wave 1: Live Dual-Write Schema Migration"}},{id:"w2",kind:"traffic_10x",intensity:3,label:{zh:"\u7B2C\u4E8C\u6CE2\uFF1A\u65E0 2PC \u9501\u9AD8\u5CF0\u8DEF\u7531",en:"Wave 2: Lock-Free Peak Routing"}}],passGoal:{requireExpandContract:"contract",requireZero2PC:!0,requireNoSharedDb:!0,requireSentinels:["fidelity_check"]},masteryGoal:{requireExpandContract:"contract",requireZero2PC:!0,requireNoSharedDb:!0,requireSentinels:["fidelity_check"],minDimensions:{evolvability:84,performance:78}}},{id:"S14",era:3,chapters:[6],title:{zh:"S14 \xB7 \u5265\u79BB\u5B58\u50A8\u8FC7\u7A0B\u4E0E\u8FC8\u5411\u591A\u6A21\u975E\u5173\u7CFB\u5B58\u50A8",en:"S14 \xB7 From DB Triggers to Fitness Functions & NoSQL"},subtitle:{zh:"Ch6 \u6848\u4F8B\uFF5C\u53C2\u7167\u5B8C\u6574\u6027 \xB7 \u4E8B\u4EF6\u590D\u5236 \xB7 Relational -> Nonrelational",en:"Ch6 Case Study \xB7 Replacing Triggers & Polyglot Persistence"},briefing:{zh:"\u3010\u539F\u4E66\u6848\u4F8B\u3011\u5173\u7CFB\u6570\u636E\u5E93\u4E2D\u85CF\u6709\u5927\u91CF\u89E6\u53D1\u5668\u4E0E\u5B58\u50A8\u8FC7\u7A0B\uFF0C\u4E14\u539F\u751F\u5916\u952E\u9501\u6B7B\u4E86\u53C2\u7167\u5B8C\u6574\u6027\uFF0C\u963B\u788D PenultimateWidgets \u5411\u975E\u5173\u7CFB\u578B\u591A\u6A21\u5B58\u50A8\u6F14\u8FDB\uFF08Fig 6-7~6-13\uFF09\u3002\u5265\u79BB\u89E6\u53D1\u5668/\u5B58\u50A8\u8FC7\u7A0B\u3001\u5C06\u53C2\u7167\u5B8C\u6574\u6027\u8F6C\u4E3A\u4E8B\u4EF6\u9002\u5E94\u5EA6\u51FD\u6570\u5E76\u542F\u7528\u591A\u6A21\u5B58\u50A8\uFF01",en:"[Book Case Study] Triggers, stored procedures & native DB foreign keys block evolving from relational to nonrelational (Fig 6-7..6-13). Extract DB logic, shift integrity to event-driven fitness functions & enable polyglot storage!"},crisisPrompt:{zh:"\u70B9\u51FB\u5305\u542B\u89E6\u53D1\u5668\u4E0E\u5B58\u50A8\u8FC7\u7A0B\u7684\u300C\u9057\u7559\u5173\u7CFB\u6570\u636E\u5E93 (Legacy RDBMS)\u300D\u5B8C\u6210\u8BCA\u65AD\u3002",en:"Click Legacy RDBMS (hidden triggers & stored procs) to diagnose."},debrief:{zh:"\u5C06\u539F\u672C\u4F9D\u8D56\u6570\u636E\u5E93\u539F\u751F\u7279\u6027\u7684\u53C2\u7167\u5B8C\u6574\u6027\u4E0E\u4E1A\u52A1\u903B\u8F91\uFF0C\u8FC1\u79FB\u4E3A\u663E\u5F0F\u4E8B\u4EF6\u540C\u6B65\u4E0E\u9002\u5E94\u5EA6\u51FD\u6570\u6821\u9A8C\uFF0C\u67B6\u6784\u624D\u80FD\u81EA\u7531\u91C7\u7528\u591A\u6A21\u5B58\u50A8\u3002",en:"Moving native DB referential integrity and stored procedures into services + fitness functions unlocks polyglot persistence."},unlockedTools:Ra,recommendedSentinels:["fidelity_check","availability_probe"],seed:314,initialCitadel:{...ut(),data:{expandContractStage:"migrate",hasTwoPhaseCommit:!1,hasTriggersOrStoredProcs:!0,referentialIntegrityMode:"native_db",dataDuplicationMode:"shared_db",storageModel:"relational"},nodes:[{id:"cat-svc",label:{zh:"\u5546\u54C1\u6587\u6863\u670D\u52A1",en:"Catalog Document Svc"},kind:"service",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"domain",abstractness:.55,cyclomaticComplexity:10,hasSidecar:!0,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:78,pos:{x:-.52,z:-.25}},{id:"rec-svc",label:{zh:"\u56FE\u8C31\u63A8\u8350\u670D\u52A1",en:"Graph Recs Service"},kind:"service",layer:"mid",quantumId:"q2",teamId:"squad-q2",tier:"domain",abstractness:.55,cyclomaticComplexity:11,hasSidecar:!0,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:76,pos:{x:.52,z:-.25}},{id:"rdbms-root",label:{zh:"\u9057\u7559\u5173\u7CFB\u5E93\uFF08\u542B\u89E6\u53D1\u5668\uFF09",en:"Legacy RDBMS (Triggers)"},kind:"database",layer:"root",quantumId:"q1",teamId:"squad-q1",tier:"data",abstractness:.5,cyclomaticComplexity:18,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",crisisTarget:!0,health:58,pos:{x:0,z:.48}}],edges:[{id:"e1",from:"cat-svc",to:"rdbms-root",kind:"shared_db",connascence:"algorithm"},{id:"e2",from:"rec-svc",to:"rdbms-root",kind:"shared_db",connascence:"value"}],sentinels:[{id:"sen-fid",kind:"fidelity_check",scope:"holistic",cadence:"continual",invocation:"automated",enabled:!1},{id:"sen-avail",kind:"availability_probe",scope:"holistic",cadence:"continual",invocation:"automated",enabled:!0}]},stressWaves:[{id:"w1",kind:"schema_change",intensity:4,label:{zh:"\u7B2C\u4E00\u6CE2\uFF1A\u89E6\u53D1\u5668\u5265\u79BB\u4E0E\u591A\u6A21\u6570\u636E\u5207\u6362",en:"Wave 1: Trigger Extraction & Polyglot Cutover"}},{id:"w2",kind:"traffic_10x",intensity:4,label:{zh:"\u7B2C\u4E8C\u6CE2\uFF1A\u975E\u5173\u7CFB\u8BFB\u7F13\u5B58 10\xD7 \u541E\u5410",en:"Wave 2: Nonrelational Read Throughput Surge"}}],passGoal:{requireNoTriggers:!0,requireNoSharedDb:!0,requireSentinels:["fidelity_check"],minDimensions:{evolvability:80,performance:78}},masteryGoal:{requireNoTriggers:!0,requireNoSharedDb:!0,requireSentinels:["fidelity_check"],minDimensions:{evolvability:88,performance:84}}},{id:"S15",era:4,chapters:[7],title:{zh:"S15 \xB7 \u4E94\u5927\u6F14\u5316\u539F\u5219\u4E0E\u5355\u4F53\u5411\u670D\u52A1\u8FC1\u79FB",en:"S15 \xB7 5 Principles, COTS & Monolith Migration"},subtitle:{zh:"Ch7\uFF5C\u6700\u540E\u8D23\u4EFB\u65F6\u523B \xB7 \u6CE2\u65AF\u7279\u5C14\u6CD5\u5219 \xB7 \u5171\u4EAB\u4F9D\u8D56\u62C6\u5206 vs \u590D\u5236",en:"Ch7 \xB7 Retrofitting, Migration Steps & Shared Library Coupling"},briefing:{zh:"\u8FDB\u5165\u7B2C\u4E09\u7BC7\u3010\u5B9E\u8DF5\u4E0E\u5F71\u54CD\u3011\uFF01\u7CFB\u7EDF\u540C\u65F6\u9762\u5BF9\u5B58\u91CF\u5355\u4F53\u8FC1\u79FB\u4E0E\u5546\u7528\u73B0\u8D27\u8F6F\u4EF6\uFF08COTS\uFF09\u9650\u5236\uFF08Fig 7-1~7-8\uFF09\u3002\u5C06\u5355\u4F53\u62C6\u51FA\u72EC\u7ACB\u91CF\u5B50\u3001\u6253\u7834\u6613\u53D8\u5171\u4EAB\u5E93\uFF08Shared JAR\uFF09\u8026\u5408\u3001\u4E3A COTS \u6DFB\u52A0\u9632\u8150\u5C42\uFF08ACL\uFF09\uFF0C\u5E76\u6D88\u9664\u73AF\u5883\u96EA\u82B1\u5DEE\u5F02\uFF01",en:"Welcome to Part III! Migrate a share-everything monolith while isolating a rigid COTS package (Fig 7-1..7-8). Split quanta, break shared-library coupling, wrap COTS in an ACL, and remove needless variability!"},crisisPrompt:{zh:"\u70B9\u51FB\u300C\u5546\u7528 COTS \u5957\u4EF6\u300D\u4E0E\u300C\u5171\u4EAB\u6A21\u5757\u4F9D\u8D56\u8FDE\u7EBF\u300D\u5B8C\u6210\u8BCA\u65AD\u3002",en:"Click COTS Package and the shared library link to diagnose."},debrief:{zh:"\u8FC1\u79FB\u5B58\u91CF\u67B6\u6784\u65F6\uFF0C\u9002\u5EA6\u201C\u590D\u5236\u9AD8\u6613\u53D8\u5171\u4EAB\u4EE3\u7801\u201D\u53CD\u800C\u80DC\u8FC7\u201C\u5F3A\u884C\u590D\u7528\u5F62\u6210\u7D27\u8026\u5408\u70B9\u201D\uFF1B\u914D\u5408\u6700\u540E\u8D23\u4EFB\u65F6\u523B\u4E0E\u6CE2\u65AF\u7279\u5C14\u6CD5\u5219\uFF08\u5BBD\u8FDB\u4E25\u51FA\uFF09\uFF0C\u5927\u5E45\u964D\u4F4E\u6F14\u8FDB\u963B\u529B\u3002",en:"Duplicating volatile shared code often beats coupling services via a shared JAR; Last Responsible Moment and Postel's Law preserve evolution options."},unlockedTools:$o,recommendedSentinels:["cycle_guard","archunit_pkg","cdc_contract"],seed:415,initialCitadel:{...ut(),pipeline:{fanOutParallel:!0,canaryPercent:25,governanceMode:"just_enough_checklist",deploymentsPerDay:10,internalVersioning:!0,removeNeedlessVariability:!1},nodes:[{id:"legacy-mono",label:{zh:"\u5B58\u91CF\u6838\u5FC3\u5355\u4F53",en:"Legacy Monolith"},kind:"monolith",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"domain",abstractness:.45,cyclomaticComplexity:18,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:68,pos:{x:-.58,z:-.2}},{id:"shared-jar",label:{zh:"\u6613\u53D8\u5171\u4EAB\u6A21\u5757",en:"Volatile Shared Lib"},kind:"service",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"infra",abstractness:.45,cyclomaticComplexity:14,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:66,pos:{x:0,z:.38}},{id:"cots-erp",label:{zh:"\u5916\u90E8 COTS \u58F3\u4F53",en:"Rigid COTS ERP"},kind:"cots",layer:"mid",quantumId:"q2",teamId:"squad-q2",tier:"infra",abstractness:.5,cyclomaticComplexity:15,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",crisisTarget:!0,health:60,pos:{x:.58,z:-.2}}],edges:[{id:"e1",from:"legacy-mono",to:"shared-jar",kind:"import",connascence:"algorithm",crisisTarget:!0},{id:"e2",from:"cots-erp",to:"shared-jar",kind:"import",connascence:"position"},{id:"e3",from:"legacy-mono",to:"cots-erp",kind:"contract_strict",connascence:"meaning"}],sentinels:[{id:"sen-pkg",kind:"archunit_pkg",scope:"atomic",cadence:"triggered",invocation:"automated",enabled:!1},{id:"sen-cyc",kind:"cycle_guard",scope:"atomic",cadence:"triggered",invocation:"automated",enabled:!0}]},stressWaves:[{id:"w1",kind:"library_break",intensity:3,label:{zh:"\u7B2C\u4E00\u6CE2\uFF1ACOTS \u4E0E\u5171\u4EAB\u4F9D\u8D56\u7834\u574F\u6027\u53D8\u66F4",en:"Wave 1: COTS & Shared Lib Breaking Change"}},{id:"w2",kind:"feature_mutation",intensity:3,label:{zh:"\u7B2C\u4E8C\u6CE2\uFF1A\u62C6\u5206\u540E\u6A21\u5757\u72EC\u7ACB\u6F14\u5316",en:"Wave 2: Post-Migration Independent Evolution"}}],passGoal:{minQuanta:3,requireSentinels:["archunit_pkg"],minDimensions:{evolvability:78,security:70}},masteryGoal:{minQuanta:3,requireSentinels:["archunit_pkg","cdc_contract"],minDimensions:{evolvability:86,cognitiveBudget:78}}},{id:"S16",era:4,chapters:[7],title:{zh:"S16 \xB7 \u9632\u8150\u5C42\u3001\u53EF\u5F03\u67B6\u6784\u4E0E\u8BC4\u5206\u670D\u52A1\u5185\u90E8\u7248\u672C\u5316",en:"S16 \xB7 ACL, Sacrificial Architecture & Internal Versioning"},subtitle:{zh:"Ch7 \u6848\u4F8B\uFF5CEvolving PenultimateWidgets' Ratings & FFDA",en:"Ch7 Case Study \xB7 Ratings Internal Transition & Guidelines"},briefing:{zh:"\u3010\u539F\u4E66\u6848\u4F8B\u3011PenultimateWidgets \u8981\u5728\u4E0D\u5F71\u54CD\u8C03\u7528\u65B9\u7684\u524D\u63D0\u4E0B\u5C06\u661F\u7EA7\u8BC4\u5206\u5185\u90E8\u5347\u7EA7\u4E3A\u591A\u7EF4\u8BC4\u4EF7\uFF08Fig 7-9~7-12\uFF09\uFF0C\u540C\u65F6\u5916\u90E8\u91CD\u578B\u6846\u67B6\u5347\u7EA7\u5A01\u80C1\u6838\u5FC3\u903B\u8F91\uFF0C\u8FD8\u6709\u4E00\u4E2A\u63A2\u7D22\u6027 MVP \u9762\u4E34\u7C7B\u4F3C Twitter Fail Whale \u7684\u6F14\u8FDB\u62D0\u70B9\uFF01\u542F\u7528\u5185\u90E8\u7248\u672C\u5316\u3001\u7528\u9632\u8150\u5C42\uFF08ACL\uFF09\u9694\u79BB\u6846\u67B6\u3001\u5C06 MVP \u6807\u8BB0\u4E3A\u53EF\u5F03\u67B6\u6784\uFF08Sacrificial\uFF09\uFF0C\u4EE5\u9002\u5E94\u5EA6\u51FD\u6570\u9A71\u52A8\u6F14\u8FDB\uFF08FFDA\uFF09\uFF01",en:"[Book Case Study] Internally evolve Ratings (Fig 7-10..7-12) while shielding core logic from framework upgrades and marking the MVP probe as Sacrificial (Twitter Fail Whale, Fig 7-9)!"},crisisPrompt:{zh:"\u70B9\u9009\u300C\u8BC4\u5206\u670D\u52A1 (StarRating)\u300D\u4E0E\u300C\u5916\u90E8\u91CD\u578B\u6846\u67B6\u300D\u5B8C\u6210\u8BCA\u65AD\u3002",en:"Click StarRating and Invasive Framework to diagnose."},debrief:{zh:"\u5E93\u662F\u4F60\u8C03\u7528\u5B83\uFF0C\u6846\u67B6\u662F\u5B83\u8C03\u7528\u4F60\u2014\u2014\u5BF9\u9AD8\u6E17\u900F\u6846\u67B6\u7B51\u8D77\u9632\u8150\u5C42\uFF08ACL\uFF09\uFF0C\u5BF9\u672A\u77E5\u5E02\u573A\u5584\u7528\u53EF\u5F03\u67B6\u6784\uFF0C\u5728\u670D\u52A1\u5185\u90E8\u505A\u65E0\u611F\u7248\u672C\u6F14\u8FDB\u3002",en:"Wrap invasive frameworks behind ACLs, embrace sacrificial architectures for uncertain markets, and version services internally."},unlockedTools:$o,recommendedSentinels:["cdc_contract","oss_legality","fidelity_check"],seed:416,initialCitadel:{...ut(),pipeline:{fanOutParallel:!0,canaryPercent:20,governanceMode:"just_enough_checklist",deploymentsPerDay:16,internalVersioning:!1,removeNeedlessVariability:!0},nodes:[{id:"star-int",label:{zh:"\u8BC4\u5206\u5185\u90E8\u6F14\u8FDB\u5C9B",en:"StarRating Internal"},kind:"service",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"domain",abstractness:.55,cyclomaticComplexity:11,hasSidecar:!0,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",crisisTarget:!0,health:68,pos:{x:-.52,z:-.15}},{id:"heavy-fw",label:{zh:"\u5916\u90E8\u91CD\u578B\u6846\u67B6",en:"Invasive Framework"},kind:"legacy",layer:"mid",quantumId:"q2",teamId:"squad-q2",tier:"infra",abstractness:.5,cyclomaticComplexity:15,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",crisisTarget:!0,health:64,pos:{x:.52,z:-.15}},{id:"mvp-island",label:{zh:"\u65B0\u5E02\u573A MVP \u8BD5\u9A8C\u5C9B",en:"Market Probe MVP"},kind:"sacrificial",layer:"mid",quantumId:"q3",teamId:"squad-q3",tier:"domain",abstractness:.5,cyclomaticComplexity:9,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:74,pos:{x:0,z:.48}}],edges:[{id:"e1",from:"star-int",to:"heavy-fw",kind:"contract_strict",connascence:"algorithm"},{id:"e2",from:"mvp-island",to:"star-int",kind:"contract_cdc",connascence:"name"}],sentinels:[{id:"sen-oss",kind:"oss_legality",scope:"atomic",cadence:"triggered",invocation:"automated",enabled:!1},{id:"sen-cdc",kind:"cdc_contract",scope:"holistic",cadence:"triggered",invocation:"automated",enabled:!1}]},stressWaves:[{id:"w1",kind:"library_break",intensity:4,label:{zh:"\u7B2C\u4E00\u6CE2\uFF1A\u91CD\u578B\u6846\u67B6\u5927\u7248\u672C\u7834\u574F\u6027\u5347\u7EA7",en:"Wave 1: Major Framework Breaking Upgrade"}},{id:"w2",kind:"rating_v2_rollout",intensity:3,label:{zh:"\u7B2C\u4E8C\u6CE2\uFF1A\u8BC4\u5206\u670D\u52A1\u53CC\u6001\u5185\u90E8\u5207\u6362",en:"Wave 2: StarRating Internal Dual-State Shift"}}],passGoal:{requireSentinels:["oss_legality","cdc_contract"],minDimensions:{evolvability:80,security:74}},masteryGoal:{requireSentinels:["oss_legality","cdc_contract","fidelity_check"],minDimensions:{evolvability:88,security:80,resiliency:76}}},{id:"S17",era:4,chapters:[8],title:{zh:"S17 \xB7 \u6280\u672F\u53CD\u6A21\u5F0F\uFF1AVendor King\u3001\u6700\u540E 10% \u9677\u9631\u4E0E RDD",en:"S17 \xB7 Technical Antipatterns: Vendor King & Last 10% Trap"},subtitle:{zh:"Ch8 \u6848\u4F8B\uFF5CReuse at PenultimateWidgets \xB7 \u6F0F\u6C34\u62BD\u8C61 \xB7 RDD",en:"Ch8 Case Study \xB7 Reuse, Vendor King, Leaky Abstractions & RDD"},briefing:{zh:"\u3010\u539F\u4E66\u6848\u4F8B\u3011\u67B6\u6784\u540C\u65F6\u9677\u5165\u56DB\u5927\u6280\u672F\u9677\u9631\uFF1A\u4F4E\u4EE3\u7801\u5E73\u53F0\u7684\u201C\u6700\u540E 10% \u9677\u9631\u201D\u3001\u4F9B\u5E94\u5546\u9501\u5B9A\u7684\u201CVendor King\u201D\u3001\u9690\u85CF\u5E95\u5C42\u590D\u6742\u5EA6\u7684\u201C\u6F0F\u6C34\u62BD\u8C61\u201D\uFF0C\u4EE5\u53CA\u76F2\u76EE\u5806\u780C\u65B0\u6280\u672F\u7684\u201C\u7B80\u5386\u9A71\u52A8\u5F00\u53D1\uFF08RDD\uFF09\u201D\uFF08Fig 8-1~8-2\uFF09\uFF01\u9010\u4E00\u70B9\u51FB\u7EC4\u4EF6\u6D88\u9664\u53CD\u6A21\u5F0F\uFF0C\u5E76\u7528\u9632\u8150\u5C42\u91CD\u65B0\u638C\u63E1\u67B6\u6784\u4E3B\u52A8\u6743\uFF01",en:"[Book Case Study] Four technical antipatterns hit the architecture: Last 10% Low-Code Trap, Vendor King, Leaky Abstractions & Resume-Driven Development (Fig 8-1..8-2). Diagnose and remove each antipattern!"},crisisPrompt:{zh:"\u70B9\u51FB\u5B58\u5728\u6280\u672F\u53CD\u6A21\u5F0F\u7684\u7EC4\u4EF6\uFF08Vendor King / \u4F4E\u4EE3\u7801 / \u6F0F\u6C34\u62BD\u8C61 / RDD\uFF09\u5B8C\u6210\u8BCA\u65AD\u3002",en:"Click the antipattern components (Vendor King / Low-Code / Leaky / RDD) to diagnose."},debrief:{zh:"\u4EFB\u4F55\u5BA3\u79F0\u201C\u96F6\u6210\u672C\u5168\u5305\u201D\u7684 Vendor King \u6216\u4F4E\u4EE3\u7801\u5E73\u53F0\u5F80\u5F80\u5361\u6B7B\u5728\u6700\u5173\u952E\u7684\u6700\u540E 10%\uFF1B\u514B\u5236\u8FC7\u5EA6\u590D\u7528\u4E0E\u7B80\u5386\u9A71\u52A8\u5F00\u53D1\uFF0C\u624D\u80FD\u5B88\u4F4F\u6F14\u8FDB\u81EA\u7531\u3002",en:"Beware Vendor Kings and low-code Last 10% Traps; resist premature reuse and Resume-Driven Development to stay evolvable."},unlockedTools:Zo,recommendedSentinels:["oss_legality","cyclomatic_herding","archunit_pkg"],seed:417,initialCitadel:{...ut(),nodes:[{id:"lowcode-hub",label:{zh:"\u4F4E\u4EE3\u7801\u5E73\u53F0 (Last 10%)",en:"Low-Code Platform"},kind:"cots",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"domain",abstractness:.45,cyclomaticComplexity:16,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"last_10_trap",crisisTarget:!0,health:52,pos:{x:-.6,z:-.3}},{id:"vendor-king",label:{zh:"Vendor King \u5957\u4EF6",en:"Vendor King Suite"},kind:"cots",layer:"mid",quantumId:"q2",teamId:"squad-q2",tier:"infra",abstractness:.5,cyclomaticComplexity:15,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"vendor_king",crisisTarget:!0,health:50,pos:{x:.6,z:-.3}},{id:"leaky-orm",label:{zh:"\u6F0F\u6C34\u62BD\u8C61\u5C01\u88C5\u5C42",en:"Leaky Abstraction Layer"},kind:"service",layer:"mid",quantumId:"q3",teamId:"squad-q3",tier:"infra",abstractness:.5,cyclomaticComplexity:17,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"leaky_abstraction",health:56,pos:{x:-.45,z:.42}},{id:"rdd-tower",label:{zh:"\u7B80\u5386\u9A71\u52A8\u5F00\u53D1 (RDD)",en:"RDD Hype Stack"},kind:"service",layer:"mid",quantumId:"q4",teamId:"squad-q4",tier:"domain",abstractness:.5,cyclomaticComplexity:24,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"rdd_bloat",health:55,pos:{x:.45,z:.42}}],edges:[{id:"e1",from:"lowcode-hub",to:"vendor-king",kind:"contract_strict",connascence:"algorithm"},{id:"e2",from:"rdd-tower",to:"leaky-orm",kind:"sync_rpc",connascence:"meaning"}],sentinels:[{id:"sen-oss",kind:"oss_legality",scope:"atomic",cadence:"triggered",invocation:"automated",enabled:!1}]},stressWaves:[{id:"w1",kind:"vendor_lockin",intensity:4,label:{zh:"\u7B2C\u4E00\u6CE2\uFF1A\u4F9B\u5E94\u5546\u9501\u5B9A\u4E0E\u6700\u540E 10% \u9700\u6C42\u649E\u5899",en:"Wave 1: Vendor Lock-In & Last 10% Wall"}},{id:"w2",kind:"library_break",intensity:3,label:{zh:"\u7B2C\u4E8C\u6CE2\uFF1A\u6F0F\u6C34\u6280\u672F\u6808\u5E95\u5C42\u7684\u7A81\u53D1\u66F4\u65B0",en:"Wave 2: Leaky Stack Bottom-Layer Shift"}}],passGoal:{maxAntipatterns:0,requireSentinels:["oss_legality"],minDimensions:{evolvability:78,cognitiveBudget:74}},masteryGoal:{maxAntipatterns:0,requireSentinels:["oss_legality","cyclomatic_herding"],minDimensions:{evolvability:86,security:78,cognitiveBudget:80}}},{id:"S18",era:4,chapters:[8],title:{zh:"S18 \xB7 \u201C\u6070\u5230\u597D\u5904\u201D\u7684\u6CBB\u7406\u4E0E\u5546\u4E1A\u53CD\u6A21\u5F0F",en:"S18 \xB7 'Just Enough' Governance & Business Pitfalls"},subtitle:{zh:"Ch8 \u6848\u4F8B\uFF5C\u8FC7\u5EA6\u6CBB\u7406 \xB7 \u53D1\u5E03\u7F13\u6162 \xB7 \u6838\u5FC3\u5E93\u62A5\u8868 \xB7 \u4EA7\u54C1\u5B9A\u5236\u8513\u5EF6",en:"Ch8 Case Study \xB7 Just Enough Governance & Reporting on SoR"},briefing:{zh:"\u3010\u539F\u4E66\u6848\u4F8B\u3011\u5B98\u50DA\u67B6\u6784\u59D4\u5458\u4F1A\uFF08Manual Board\uFF09\u628A\u53D1\u5E03\u62D6\u6162\u5230\u6570\u6708\u4E00\u6B21\uFF1B\u5927\u5BA2\u6237\u5B9A\u5236\u5206\u652F\u5931\u63A7\u8513\u5EF6\uFF1BBI \u62A5\u8868\u76F4\u63A5\u8FD0\u884C\u5728\u6838\u5FC3\u8BB0\u5F55\u7CFB\u7EDF\uFF08System of Record\uFF09\u4E0A\u62D6\u57AE\u4EA4\u6613\uFF01\u5207\u6362\u201C\u6070\u5230\u597D\u5904\u201D\u7684\u81EA\u52A8\u5316\u6E05\u5355\u6CBB\u7406\u3001\u5F00\u542F\u5E76\u884C\u6D41\u6C34\u7EBF\uFF0C\u5E76\u6D88\u9664\u4EA7\u54C1\u5B9A\u5236\u8513\u5EF6\u4E0E\u6838\u5FC3\u5E93\u62A5\u8868\u53CD\u6A21\u5F0F\uFF01",en:"[Book Case Study] A manual governance board froze Cycle Time while custom forks and BI reports overloaded the System of Record! Switch to 'Just Enough' automated governance and remove business antipatterns!"},crisisPrompt:{zh:"\u70B9\u51FB\u300C\u6838\u5FC3\u5E93\u62A5\u8868\u6A21\u5757 (BI on SoR)\u300D\u4E0E\u300C\u5927\u5BA2\u6237\u5B9A\u5236\u5206\u652F\u300D\u5B8C\u6210\u8BCA\u65AD\u3002",en:"Click Reporting on SoR and Custom Client Branch to diagnose."},debrief:{zh:"\u6CBB\u7406\u4E0D\u662F\u5C42\u5C42\u7B7E\u5B57\u7684\u7A92\u606F\u786C\u58F3\uFF0C\u800C\u662F\u201C\u6070\u5230\u597D\u5904\u201D\u7684\u81EA\u52A8\u5316\u62A4\u680F\uFF1B\u628A\u62A5\u8868\u901A\u8FC7\u5F02\u6B65\u4E8B\u4EF6\u5265\u79BB\u51FA\u6838\u5FC3\u8BB0\u5F55\u7CFB\u7EDF\uFF0C\u7528\u5C0F\u6B65\u9AD8\u9891\u4EA4\u4ED8\u53D6\u4EE3\u8D85\u957F\u50F5\u5316\u89C4\u5212\u3002",en:"'Just Enough' governance replaces heavy sign-off boards with automated guardrails, isolates reporting from Systems of Record, and replaces multi-year plans with rapid releases."},unlockedTools:Zo,recommendedSentinels:["canary_load","availability_probe","cdc_contract"],seed:418,initialCitadel:{...ut(),pipeline:{fanOutParallel:!1,canaryPercent:0,governanceMode:"manual_board",deploymentsPerDay:1,internalVersioning:!0,removeNeedlessVariability:!1},nodes:[{id:"core-sor",label:{zh:"\u6838\u5FC3\u4EA4\u6613\u8BB0\u5F55\u7CFB\u7EDF",en:"System of Record"},kind:"database",layer:"root",quantumId:"q1",teamId:"squad-q1",tier:"data",abstractness:.5,cyclomaticComplexity:12,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:60,pos:{x:0,z:.48}},{id:"bi-report",label:{zh:"\u6838\u5FC3\u5E93\u786C\u62A5\u8868\u6A21\u5757",en:"BI Reporting on SoR"},kind:"service",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"domain",abstractness:.45,cyclomaticComplexity:14,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"reporting_on_sor",crisisTarget:!0,health:52,pos:{x:-.55,z:-.2}},{id:"custom-fork",label:{zh:"\u5927\u5BA2\u6237\u5B9A\u5236\u5206\u53C9",en:"Custom Client Sprawl"},kind:"service",layer:"mid",quantumId:"q2",teamId:"squad-q2",tier:"domain",abstractness:.45,cyclomaticComplexity:17,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"customization_sprawl",crisisTarget:!0,health:54,pos:{x:.55,z:-.2}}],edges:[{id:"e1",from:"bi-report",to:"core-sor",kind:"shared_db",connascence:"value"},{id:"e2",from:"custom-fork",to:"core-sor",kind:"sync_rpc",connascence:"meaning"}],sentinels:[{id:"sen-can",kind:"canary_load",scope:"holistic",cadence:"triggered",invocation:"automated",enabled:!1},{id:"sen-man",kind:"archunit_layer",scope:"atomic",cadence:"triggered",invocation:"manual",enabled:!0}]},stressWaves:[{id:"w1",kind:"traffic_10x",intensity:4,label:{zh:"\u7B2C\u4E00\u6CE2\uFF1A\u6708\u672B\u62A5\u8868\u649E\u8F66\u4EA4\u6613\u5CF0\u503C",en:"Wave 1: Month-End Reporting Collides with Peak Tx"}},{id:"w2",kind:"deploy_flood_60x",intensity:3,label:{zh:"\u7B2C\u4E8C\u6CE2\uFF1A\u5FEB\u901F\u53D1\u5E03\u54CD\u5E94\u5E02\u573A\u53D8\u5C40",en:"Wave 2: Rapid Market-Response Release Burst"}}],passGoal:{maxAntipatterns:0,requireGovernanceMode:"just_enough_checklist",requireNoSharedDb:!0,requireSentinels:["canary_load"],minDimensions:{cycleTime:78,performance:76}},masteryGoal:{maxAntipatterns:0,requireGovernanceMode:"just_enough_checklist",requireNoSharedDb:!0,requireSentinels:["canary_load","fidelity_check"],minDimensions:{cycleTime:84,performance:82,evolvability:82}}},{id:"S19",era:5,chapters:[9],title:{zh:"S19 \xB7 \u9006\u5EB7\u5A01\u8FD0\u52A8\u4E0E\u8DE8\u804C\u80FD\u56E2\u961F\u62D3\u6251",en:"S19 \xB7 Inverse Conway Maneuver & Team Topology"},subtitle:{zh:"Ch9\uFF5C\u8DE8\u804C\u80FD\u4E1A\u52A1\u56E2\u961F \xB7 \u4E24\u5F20\u62AB\u8428\u89C4\u6A21 \xB7 \u8BA4\u77E5\u8D1F\u8377\u5E73\u8861",en:"Ch9 \xB7 Cross-Functional Teams, Two-Pizza Size & Cognitive Load"},briefing:{zh:"\u8FDB\u5165\u7B2C\u4E94\u9636\u6BB5\u3010\u7EC4\u7EC7\u4E0E\u4F01\u4E1A\u843D\u5730\u3011\uFF01\u6280\u672F\u4E0A\u5DF2\u62C6\u6210 3 \u4E2A\u72EC\u7ACB\u67B6\u6784\u91CF\u5B50\uFF0C\u4F46\u56E2\u961F\u4ECD\u6309\u524D\u7AEF/\u540E\u7AEF/DBA \u804C\u80FD\u5B64\u5C9B\u5212\u5206\uFF08Fig 9-1~9-4\uFF09\uFF0C\u4E14 18 \u4EBA\u5927\u56E2\u961F\u5BFC\u81F4\u6C9F\u901A\u6210\u672C\u5267\u589E\uFF01\u5728\u3010\u6570\u636E & \u7EC4\u7EC7\u3011\u9762\u677F\u5B9E\u65BD\u9006\u5EB7\u5A01\u8FD0\u52A8\uFF1A\u6539\u4E3A\u8DE8\u804C\u80FD\u4E1A\u52A1\u80FD\u529B\u56E2\u961F\u3001\u628A\u4EBA\u6570\u6536\u62E2\u81F3 \u2264 9 \u4EBA\uFF08Two-Pizza\uFF09\u5E76\u542F\u7528\u6301\u7EED\u4EA7\u54C1\u5236\uFF01",en:"Welcome to Stage V! Quanta are split technically, yet Functional Silos (Fig 9-1..9-4) and an 18-person team create massive Conway drag! Apply the Inverse Conway Maneuver: cross-functional capability teams, Two-Pizza sizing (<= 9), and Product funding!"},crisisPrompt:{zh:"\u70B9\u51FB\u8DE8\u804C\u80FD\u5B64\u5C9B\u7684\u300C\u5546\u54C1\u80FD\u529B\u670D\u52A1 (Catalog Capability)\u300D\u5B8C\u6210\u8BCA\u65AD\u3002",en:"Click Catalog Capability (split across functional silos) to diagnose."},debrief:{zh:"\u4E0D\u8981\u4E0E\u5EB7\u5A01\u5B9A\u5F8B\u5BF9\u6297\uFF0C\u800C\u8981\u7528\u9006\u5EB7\u5A01\u8FD0\u52A8\u4E3B\u52A8\u8BBE\u8BA1\u7EC4\u7EC7\u7ED3\u6784\uFF1A\u5C0F\u800C\u5168\u7684\u8DE8\u804C\u80FD\u4EA7\u54C1\u56E2\u961F\u4E0E\u72EC\u7ACB\u67B6\u6784\u91CF\u5B50\u4E00\u4E00\u5BF9\u9F50\uFF0C\u6C9F\u901A\u6210\u672C\u9AA4\u964D\u3001\u6F14\u5316\u901F\u5EA6\u500D\u589E\u3002",en:"Don't fight Conway's Law \u2014 harness the Inverse Conway Maneuver: align small cross-functional product teams to business capability quanta."},unlockedTools:Cs,recommendedSentinels:["cdc_contract","availability_probe"],seed:519,initialCitadel:{...ut(),org:{teamMode:"functional_silos",teamSize:18,budgetMode:"project_annual",experimentationCulture:!1,strategicDecision:"evolve"},nodes:[{id:"cap-catalog",label:{zh:"\u5546\u54C1\u4E1A\u52A1\u80FD\u529B\u91CF\u5B50",en:"Catalog Capability"},kind:"service",layer:"mid",quantumId:"q1",teamId:"silo-ui",tier:"ui",abstractness:.55,cyclomaticComplexity:10,hasSidecar:!0,hasAcl:!1,hasServiceMesh:!0,isSacrificial:!1,antipattern:"none",crisisTarget:!0,health:66,pos:{x:-.58,z:-.25}},{id:"cap-checkout",label:{zh:"\u4EA4\u6613\u4E1A\u52A1\u80FD\u529B\u91CF\u5B50",en:"Checkout Capability"},kind:"service",layer:"mid",quantumId:"q2",teamId:"silo-domain",tier:"domain",abstractness:.55,cyclomaticComplexity:11,hasSidecar:!0,hasAcl:!1,hasServiceMesh:!0,isSacrificial:!1,antipattern:"none",health:68,pos:{x:.58,z:-.25}},{id:"cap-fulfill",label:{zh:"\u5C65\u7EA6\u4E1A\u52A1\u80FD\u529B\u91CF\u5B50",en:"Fulfillment Capability"},kind:"service",layer:"mid",quantumId:"q3",teamId:"silo-data",tier:"domain",abstractness:.55,cyclomaticComplexity:10,hasSidecar:!0,hasAcl:!1,hasServiceMesh:!0,isSacrificial:!1,antipattern:"none",health:70,pos:{x:0,z:.45}}],edges:[{id:"e1",from:"cap-catalog",to:"cap-checkout",kind:"async_event",connascence:"name"},{id:"e2",from:"cap-checkout",to:"cap-fulfill",kind:"async_event",connascence:"name"}],sentinels:[{id:"sen-cdc",kind:"cdc_contract",scope:"holistic",cadence:"triggered",invocation:"automated",enabled:!0},{id:"sen-avail",kind:"availability_probe",scope:"holistic",cadence:"continual",invocation:"automated",enabled:!0}]},stressWaves:[{id:"w1",kind:"org_growth",intensity:4,label:{zh:"\u7B2C\u4E00\u6CE2\uFF1A\u7EC4\u7EC7\u6269\u5F20\u6C9F\u901A\u71B5\u589E\u51B2\u51FB",en:"Wave 1: Org Growth Communication Overhead"}},{id:"w2",kind:"org_growth",intensity:4,label:{zh:"\u7B2C\u4E8C\u6CE2\uFF1A\u8DE8\u90E8\u95E8\u65B0\u80FD\u529B\u534F\u540C\u4EA4\u4ED8",en:"Wave 2: Cross-Capability Delivery Stress"}}],passGoal:{requireCrossFunctional:!0,requireProductBudget:!0,minDimensions:{cognitiveBudget:78,cycleTime:78}},masteryGoal:{requireCrossFunctional:!0,requireProductBudget:!0,minDimensions:{cognitiveBudget:88,cycleTime:86,evolvability:84}}},{id:"S20",era:5,chapters:[9],title:{zh:"S20 \xB7 \u5B9E\u9A8C\u6587\u5316\u3001CFO \u9884\u7B97\u4E0E\u56DB\u5927\u5B9E\u9A8C\u5A92\u4ECB",en:"S20 \xB7 CFO Budgeting & Fitness Functions as Experimental Media"},subtitle:{zh:"Ch9 \u56DB\u6848\u4F8B\uFF5CUDP \xB7 \u5B89\u5168\u4F9D\u8D56 \xB7 \u5E76\u53D1\u9A8C\u8BC1 \xB7 \u4FDD\u771F\u5EA6\u5B9E\u9A8C",en:"Ch9 4 Case Studies \xB7 UDP, Security Deps, Concurrency & Fidelity"},briefing:{zh:"\u3010\u539F\u4E66\u56DB\u6848\u4F8B\u878D\u5408\u3011CFO \u8D28\u7591\u201C\u591A\u5EFA\u51E0\u4E2A\u67B6\u6784\u91CF\u5B50\u4F1A\u4E0D\u4F1A\u70E7\u94B1\u201D\uFF08Fig 9-5\uFF09\uFF1F\u7528\u5047\u8BBE\u4E0E\u6570\u636E\u9A71\u52A8\u5B9E\u9A8C\u4F5C\u7B54\uFF01\u6FC0\u6D3B\u5B9E\u9A8C\u6587\u5316\u3001\u5207\u6362\u4EA7\u54C1\u5236\u6301\u7EED\u4FDD\u80B2\u9884\u7B97\uFF0C\u5E76\u628A\u56DB\u7C7B\u5B9E\u9A8C\u5A92\u4ECB\u9002\u5E94\u5EA6\u51FD\u6570\uFF08\u5E76\u53D1/UDP \u63A2\u9488\u3001\u5B89\u5168\u4F9D\u8D56\u626B\u63CF\u3001\u4FDD\u771F\u5EA6\u7B49\u4EF7\u5BF9\u6BD4\u3001\u5173\u8054\u8FFD\u8E2A\uFF09\u5168\u90E8\u70B9\u4EAE\uFF01",en:"[4 Book Case Studies] Convince the CFO on quantum cost vs agility (Fig 9-5) via hypothesis-driven engineering! Enable Experimentation Culture, Product funding, and all 4 Experimental Media sentinels (UDP/Concurrency, Security, Fidelity, Correlation)!"},crisisPrompt:{zh:"\u70B9\u51FB\u300CETL UDP \u901A\u4FE1\u670D\u52A1\u300D\u6216\u300C\u5E76\u53D1\u5B9E\u9A8C\u670D\u52A1\u300D\u5B8C\u6210\u8BCA\u65AD\u3002",en:"Click ETL UDP Stream or Concurrency Lab to diagnose."},debrief:{zh:"\u9002\u5E94\u5EA6\u51FD\u6570\u4E0D\u4EC5\u662F\u9632\u7EBF\uFF0C\u66F4\u662F\u9A8C\u8BC1\u67B6\u6784\u5047\u8BBE\u7684\u79D1\u5B66\u5B9E\u9A8C\u5A92\u4ECB\uFF1A\u5BA2\u89C2\u6570\u636E\u6BD4\u65E0\u4F11\u6B62\u7684\u4F1A\u8BAE\u4E89\u8BBA\u66F4\u6709\u8BF4\u670D\u529B\uFF0C\u4E5F\u66F4\u80FD\u6253\u52A8 CFO \u652F\u6301\u6301\u7EED\u6F14\u8FDB\u9884\u7B97\u3002",en:"Fitness functions double as scientific experimental media: objective measurements settle architecture debates and build an airtight business case for the CFO."},unlockedTools:Cs,recommendedSentinels:["concurrency_probe","security_zeroday","fidelity_check","correlation_tracer"],seed:520,initialCitadel:{...ut(),org:{teamMode:"cross_functional_capabilities",teamSize:7,budgetMode:"project_annual",experimentationCulture:!1,strategicDecision:"evolve"},nodes:[{id:"etl-udp",label:{zh:"ETL UDP \u901A\u4FE1\u7901",en:"ETL UDP Stream"},kind:"service",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"infra",abstractness:.55,cyclomaticComplexity:11,hasSidecar:!0,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",crisisTarget:!0,health:68,pos:{x:-.55,z:-.2}},{id:"conc-lab",label:{zh:"\u9AD8\u5E76\u53D1\u5B9E\u9A8C\u5C9B",en:"Concurrency Lab"},kind:"service",layer:"mid",quantumId:"q2",teamId:"squad-q2",tier:"domain",abstractness:.55,cyclomaticComplexity:12,hasSidecar:!0,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",crisisTarget:!0,health:70,pos:{x:.55,z:-.2}},{id:"fid-mirror",label:{zh:"\u4FDD\u771F\u5EA6\u955C\u50CF\u6E2F",en:"Fidelity Mirror"},kind:"service",layer:"mid",quantumId:"q3",teamId:"squad-q3",tier:"domain",abstractness:.55,cyclomaticComplexity:9,hasSidecar:!0,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:76,pos:{x:0,z:.48}}],edges:[{id:"e1",from:"etl-udp",to:"conc-lab",kind:"async_event",connascence:"name"},{id:"e2",from:"conc-lab",to:"fid-mirror",kind:"contract_cdc",connascence:"name"}],sentinels:[{id:"sen-conc",kind:"concurrency_probe",scope:"holistic",cadence:"temporal",invocation:"automated",enabled:!1},{id:"sen-sec",kind:"security_zeroday",scope:"holistic",cadence:"continual",invocation:"automated",enabled:!1},{id:"sen-fid",kind:"fidelity_check",scope:"holistic",cadence:"continual",invocation:"automated",enabled:!1},{id:"sen-corr",kind:"correlation_tracer",scope:"holistic",cadence:"continual",invocation:"automated",enabled:!1}]},stressWaves:[{id:"w1",kind:"traffic_10x",intensity:4,label:{zh:"\u7B2C\u4E00\u6CE2\uFF1AUDP \u4E0E\u9AD8\u5E76\u53D1\u5047\u8BBE\u5B9E\u6D4B",en:"Wave 1: UDP & Concurrency Hypothesis Test"}},{id:"w2",kind:"zero_day_cve",intensity:3,label:{zh:"\u7B2C\u4E8C\u6CE2\uFF1A\u6301\u7EED\u96C6\u6210\u5B89\u5168\u4F9D\u8D56\u626B\u63CF",en:"Wave 2: CI Security Dependency Scan"}},{id:"w3",kind:"org_growth",intensity:3,label:{zh:"\u7B2C\u4E09\u6CE2\uFF1ACFO \u4EA7\u54C1\u5236\u6295\u8D44\u56DE\u62A5\u68C0\u9A8C",en:"Wave 3: CFO Product ROI Review"}}],passGoal:{requireProductBudget:!0,requireSentinels:["concurrency_probe","security_zeroday","fidelity_check"],minDimensions:{security:78,performance:76}},masteryGoal:{requireProductBudget:!0,requireSentinels:["concurrency_probe","security_zeroday","fidelity_check","correlation_tracer"],minDimensions:{security:84,performance:80,cognitiveBudget:82}}},{id:"S21",era:5,chapters:[9],title:{zh:"S21 \xB7 \u4F01\u4E1A\u7EA7\u96F6\u65E5\u6F0F\u6D1E\u9632\u62A4\u4E0E\u96D5\u523B\u9650\u754C\u4E0A\u4E0B\u6587",en:"S21 \xB7 Zero-Day Enterprise Defense & Carving Bounded Contexts"},subtitle:{zh:"Ch9 \u53CC\u6848\u4F8B\uFF5CZero-Day Vulnerability & Enterprise at PenultimateWidgets",en:"Ch9 2 Case Studies \xB7 Zero-Day CVE & Carving Contexts"},briefing:{zh:"\u3010\u539F\u4E66\u53CC\u6848\u4F8B\u3011\u5168\u884C\u4E1A\u7A81\u53D1\u96F6\u65E5\u5B89\u5168\u6F0F\u6D1E\uFF08Zero-Day CVE\uFF09\uFF0C\u540C\u65F6 PenultimateWidgets \u7684\u4F20\u7EDF\u5206\u5C42\u96C6\u6210\u67B6\u6784\u4E2D\u5D4C\u5165\u4E86\u4E00\u4E2A\u9AD8\u4EF7\u503C\u9650\u754C\u4E0A\u4E0B\u6587\u5F85\u72EC\u7ACB\u62C6\u5206\uFF08Fig 9-11~9-14\uFF09\uFF01\u542F\u7528\u4F01\u4E1A\u7EA7\u96F6\u65E5\u5B89\u5168\u9002\u5E94\u5EA6\u51FD\u6570\u3001\u96D5\u523B\u51FA\u72EC\u7ACB\u67B6\u6784\u91CF\u5B50\uFF0C\u5E76\u5B8C\u6210 Expand/Contract \u6570\u636E\u5E93\u8FC1\u79FB\uFF01",en:"[2 Book Case Studies] A Zero-Day CVE strikes enterprise-wide while a high-value Bounded Context remains trapped inside layered legacy architecture (Fig 9-11..9-14)! Enable Zero-Day defense, carve out the quantum, and contract legacy DB coupling!"},crisisPrompt:{zh:"\u70B9\u9009\u5D4C\u5165\u5728\u4F20\u7EDF\u5C42\u4E2D\u7684\u300C\u5F85\u62C6\u5206\u9650\u754C\u4E0A\u4E0B\u6587 (Embedded Context)\u300D\u5B8C\u6210\u8BCA\u65AD\u3002",en:"Click Embedded Bounded Context trapped inside legacy layers to diagnose."},debrief:{zh:"\u4F01\u4E1A\u7EA7\u9002\u5E94\u5EA6\u51FD\u6570\u8BA9\u96F6\u65E5\u6F0F\u6D1E\u4ECE\u201C\u4EBA\u5DE5\u6392\u67E5\u6570\u5468\u201D\u7F29\u77ED\u5230\u201C\u6D41\u6C34\u7EBF\u5206\u949F\u7EA7\u5168\u57CE\u963B\u65AD\u201D\uFF1B\u4ECE\u6700\u9AD8\u4EF7\u503C\u6216\u4F4E\u5782\u679C\u5B9E\u5165\u624B\uFF0C\u9010\u6B65\u4ECE\u5B58\u91CF\u5C42\u72B6\u67B6\u6784\u4E2D\u96D5\u523B\u51FA\u72EC\u7ACB\u9650\u754C\u4E0A\u4E0B\u6587\u3002",en:"Enterprise fitness functions cut zero-day response from weeks to minutes; start with high-value or low-hanging bounded contexts to carve autonomy out of legacy layers."},unlockedTools:Cs,recommendedSentinels:["security_zeroday","cdc_contract","fidelity_check"],seed:521,initialCitadel:{...ut(),data:{expandContractStage:"expand",hasTwoPhaseCommit:!1,hasTriggersOrStoredProcs:!1,referentialIntegrityMode:"event_ff",dataDuplicationMode:"shared_db",storageModel:"relational"},nodes:[{id:"legacy-layer",label:{zh:"\u4F20\u7EDF\u96C6\u6210\u5C42",en:"Legacy Integration Layer"},kind:"monolith",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"infra",abstractness:.45,cyclomaticComplexity:16,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:66,pos:{x:-.58,z:-.2}},{id:"carved-bc",label:{zh:"\u5F85\u96D5\u523B\u6838\u5FC3\u57DF",en:"Embedded Bounded Context"},kind:"service",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"domain",abstractness:.55,cyclomaticComplexity:11,hasSidecar:!0,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",crisisTarget:!0,health:64,pos:{x:.55,z:-.2}},{id:"ent-db",label:{zh:"\u4F01\u4E1A\u9057\u7559\u5927\u5E93",en:"Enterprise Monolith DB"},kind:"database",layer:"root",quantumId:"q1",teamId:"squad-q1",tier:"data",abstractness:.5,cyclomaticComplexity:12,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"none",health:68,pos:{x:0,z:.5}}],edges:[{id:"e1",from:"legacy-layer",to:"carved-bc",kind:"import",connascence:"type"},{id:"e2",from:"legacy-layer",to:"ent-db",kind:"shared_db",connascence:"value"},{id:"e3",from:"carved-bc",to:"ent-db",kind:"shared_db",connascence:"value",crisisTarget:!0}],sentinels:[{id:"sen-sec",kind:"security_zeroday",scope:"holistic",cadence:"continual",invocation:"automated",enabled:!1},{id:"sen-cdc",kind:"cdc_contract",scope:"holistic",cadence:"triggered",invocation:"automated",enabled:!0}]},stressWaves:[{id:"w1",kind:"zero_day_cve",intensity:5,label:{zh:"\u7B2C\u4E00\u6CE2\uFF1A\u5168\u57CE\u96F6\u65E5 CVE \u95EA\u7535\u7A81\u88AD",en:"Wave 1: Enterprise Zero-Day CVE Strike"}},{id:"w2",kind:"schema_change",intensity:4,label:{zh:"\u7B2C\u4E8C\u6CE2\uFF1A\u9650\u754C\u4E0A\u4E0B\u6587\u72EC\u7ACB\u6570\u636E\u5E93\u8FC1\u79FB",en:"Wave 2: Carved Context Data Independence"}}],passGoal:{minQuanta:3,requireNoSharedDb:!0,requireSentinels:["security_zeroday"],minDimensions:{security:80,evolvability:80}},masteryGoal:{minQuanta:3,requireNoSharedDb:!0,requireExpandContract:"contract",requireSentinels:["security_zeroday","fidelity_check"],minDimensions:{security:86,evolvability:88}}},{id:"S22",era:5,chapters:[9],title:{zh:"S22 \xB7 \u7EC8\u7AE0\uFF1AAI \u9002\u5E94\u5EA6\u51FD\u6570\u3001\u4E3A\u4F55\u4E0D\u6F14\u5316\u4E0E\u516D\u7EF4\u7EC8\u6781\u538B\u6D4B",en:"S22 \xB7 Finale: AI Fitness Functions, Why/Why Not & 6D Test"},subtitle:{zh:"Ch9 \u7EC8\u7AE0\uFF5CAI \u9002\u5E94\u5EA6\u51FD\u6570 \xB7 \u751F\u6210\u5F0F\u6D4B\u8BD5 \xB7 \u4F55\u65F6\u4E0D\u8BE5\u6F14\u5316",en:"Ch9 Finale \xB7 Future State & Ultimate Six-Dimension Storm"},briefing:{zh:"\u3010\u7EC8\u6781\u7EFC\u5408\u538B\u6D4B\u3011\u540C\u65F6\u9762\u5BF9\u9AD8\u9891\u90E8\u7F72\u300110\xD7 \u6D41\u91CF\u3001\u96F6\u65E5\u6F0F\u6D1E\u3001\u9057\u7559\u5927\u6CE5\u7403\u53CD\u6A21\u5F0F\uFF08Big Ball of Mud\uFF09\u4E0E\u7EC4\u7EC7\u6269\u5F20\uFF01\u6D88\u9664\u5927\u6CE5\u7403\u53CD\u6A21\u5F0F\u3001\u5C06\u7CFB\u7EDF\u62C6\u5206\u4E3A \u2265 3 \u4E2A\u72EC\u7ACB\u67B6\u6784\u91CF\u5B50\u3001\u542F\u7528 AI \u751F\u6210\u5F0F + \u96F6\u65E5\u5B89\u5168\u9002\u5E94\u5EA6\u51FD\u6570\u3001\u843D\u5B9E\u9006\u5EB7\u5A01\u8DE8\u804C\u80FD\u4EA7\u54C1\u56E2\u961F\uFF0C\u5E76\u5728\u7EC4\u7EC7\u9762\u677F\u505A\u51FA\u7406\u6027\u6F14\u5316\u6218\u7565\u5224\u5B9A\uFF01",en:"[Ultimate Trial] Combine 60x deploys, 10x surge, Zero-Day CVE, a Big Ball of Mud & org scale! Remove the Mud antipattern, form >= 3 quanta, enable AI Generative + Zero-Day fitness functions, align Inverse Conway product teams, and pass!"},crisisPrompt:{zh:"\u70B9\u9009\u300C\u9057\u7559\u5927\u6CE5\u7403 (Big Ball of Mud)\u300D\u5F00\u59CB\u7EC8\u7AE0\u67B6\u6784\u8BCA\u65AD\uFF01",en:"Click Big Ball of Mud to begin the finale diagnosis!"},debrief:{zh:"\u606D\u559C\u901A\u5173\u300A\u6F14\u5316\u4E4B\u57CE\u300B\uFF01\u4F60\u4E0D\u4EC5\u638C\u63E1\u4E86\u9002\u5E94\u5EA6\u51FD\u6570\u3001\u67B6\u6784\u91CF\u5B50\u3001\u6F14\u5316\u5F0F\u6570\u636E\u4E0E\u9006\u5EB7\u5A01\u8FD0\u52A8\uFF0C\u66F4\u9886\u609F\u4E86\u7EC8\u6781\u667A\u6167\uFF1A\u6F14\u5316\u67B6\u6784\u4E0D\u662F\u94F6\u5F39\u2014\u2014\u9762\u5BF9\u4E0D\u53EF\u6F14\u5316\u7684\u5927\u6CE5\u7403\u3001\u77ED\u671F\u5173\u505C\u6216\u6218\u7565\u53EF\u5F03 MVP \u65F6\uFF0C\u7406\u6027\u5224\u65AD\u662F\u5426\u6F14\u5316\u540C\u6837\u662F\u9876\u7EA7\u67B6\u6784\u5E08\u7684\u4FEE\u517B\u3002",en:"Congratulations! You mastered Fitness Functions, Quanta, Evolutionary Data & Inverse Conway \u2014 and the final wisdom of knowing WHEN NOT to build an evolutionary architecture (Big Ball of Mud, sacrificial MVPs, sunsetting businesses)."},unlockedTools:Cs,recommendedSentinels:["ai_generative","security_zeroday","fidelity_check","chaos_monkey","cycle_guard"],seed:522,initialCitadel:{...ut(),data:{expandContractStage:"migrate",hasTwoPhaseCommit:!0,hasTriggersOrStoredProcs:!1,referentialIntegrityMode:"event_ff",dataDuplicationMode:"shared_db",storageModel:"relational"},pipeline:{fanOutParallel:!1,canaryPercent:10,governanceMode:"manual_board",deploymentsPerDay:60,internalVersioning:!0,removeNeedlessVariability:!0},org:{teamMode:"functional_silos",teamSize:15,budgetMode:"project_annual",experimentationCulture:!1,strategicDecision:"evolve"},nodes:[{id:"mud-core",label:{zh:"\u9057\u7559\u5927\u6CE5\u7403",en:"Big Ball of Mud"},kind:"monolith",layer:"mid",quantumId:"q1",teamId:"silo-domain",tier:"domain",abstractness:.4,cyclomaticComplexity:26,hasSidecar:!1,hasAcl:!1,hasServiceMesh:!1,isSacrificial:!1,antipattern:"big_ball_of_mud",crisisTarget:!0,health:46,pos:{x:-.55,z:-.25}},{id:"commerce-q",label:{zh:"\u6838\u5FC3\u5546\u4E1A\u91CF\u5B50",en:"Commerce Quantum"},kind:"service",layer:"mid",quantumId:"q2",teamId:"silo-ui",tier:"domain",abstractness:.55,cyclomaticComplexity:11,hasSidecar:!0,hasAcl:!0,hasServiceMesh:!0,isSacrificial:!1,antipattern:"none",health:78,pos:{x:.55,z:-.25}},{id:"ai-mesh-q",label:{zh:"\u667A\u80FD\u6570\u636E\u4EA7\u54C1\u6E2F",en:"AI Data Product Quantum"},kind:"data_product",layer:"root",quantumId:"q3",teamId:"silo-data",tier:"data",abstractness:.55,cyclomaticComplexity:9,hasSidecar:!0,hasAcl:!1,hasServiceMesh:!0,isSacrificial:!1,antipattern:"none",health:80,pos:{x:0,z:.5}}],edges:[{id:"e1",from:"mud-core",to:"commerce-q",kind:"sync_rpc",connascence:"timing"},{id:"e2",from:"commerce-q",to:"mud-core",kind:"import",connascence:"type"},{id:"e3",from:"mud-core",to:"ai-mesh-q",kind:"shared_db",connascence:"value"}],sentinels:[{id:"sen-ai",kind:"ai_generative",scope:"holistic",cadence:"continual",invocation:"automated",enabled:!1},{id:"sen-sec",kind:"security_zeroday",scope:"holistic",cadence:"continual",invocation:"automated",enabled:!1},{id:"sen-fid",kind:"fidelity_check",scope:"holistic",cadence:"continual",invocation:"automated",enabled:!1},{id:"sen-cyc",kind:"cycle_guard",scope:"atomic",cadence:"triggered",invocation:"automated",enabled:!0}]},stressWaves:[{id:"w1",kind:"deploy_flood_60x",intensity:5,label:{zh:"\u98CE\u66B4\u4E00\uFF1A\u65E5\u5747 60 \u6B21\u6301\u7EED\u6F14\u8FDB",en:"Storm 1: 60x/Day Continuous Evolution"}},{id:"w2",kind:"zero_day_cve",intensity:5,label:{zh:"\u98CE\u66B4\u4E8C\uFF1A\u96F6\u65E5\u6F0F\u6D1E\u5168\u57CE\u7A81\u88AD",en:"Storm 2: Enterprise Zero-Day Assault"}},{id:"w3",kind:"org_growth",intensity:5,label:{zh:"\u98CE\u66B4\u4E09\uFF1A\u5343\u4EBA\u7EC4\u7EC7\u5EB7\u5A01\u5B9A\u5F8B\u8003\u9A8C",en:"Storm 3: Scale Conway's Law Test"}},{id:"w4",kind:"ultimate_storm",intensity:5,label:{zh:"\u7EC8\u6781\u98CE\u66B4\uFF1A\u516D\u7EF4\u7CFB\u7EDF\u7EA7\u6C38\u7EED\u6F14\u5316\u8BA4\u8BC1",en:"Ultimate Storm: 6D Evolutionary Certification"}}],passGoal:{maxCycles:0,maxAntipatterns:0,minQuanta:3,requireZero2PC:!0,requireNoSharedDb:!0,requireCrossFunctional:!0,requireProductBudget:!0,requireGovernanceMode:"just_enough_checklist",requireSentinels:["ai_generative","security_zeroday","fidelity_check"]},masteryGoal:{maxCycles:0,maxAntipatterns:0,minQuanta:3,requireZero2PC:!0,requireNoSharedDb:!0,requireCrossFunctional:!0,requireProductBudget:!0,requireGovernanceMode:"just_enough_checklist",requireSentinels:["ai_generative","security_zeroday","fidelity_check"],minDimensions:{evolvability:84,cycleTime:80,resiliency:78,security:82,cognitiveBudget:80}}}],Xo={id:"SANDBOX",era:5,chapters:[1,2,3,4,5,6,7,8,9],title:{zh:"\u5168\u89E3\u9501\u5927\u5E08\u81EA\u7531\u6C99\u76D2",en:"Master Sandbox (All Tools Unlocked)"},subtitle:{zh:"\u81EA\u7531\u7EC4\u5408\u67B6\u6784\u62D3\u6251\u3001\u9002\u5E94\u5EA6\u51FD\u6570\u3001\u6F14\u5316\u5F0F\u6570\u636E\u4E0E\u56E2\u961F\u7EC4\u7EC7\uFF0C\u5373\u65F6\u6D4B\u8BD5\u516D\u7EF4\u6743\u8861",en:"Freely experiment with quanta, fitness functions, evolutionary data & Conway teams"},briefing:{zh:"\u6240\u6709 5 \u4E2A\u65F6\u4EE3\u7684\u5DE5\u7A0B\u5DE5\u5177\u5DF2\u5168\u90E8\u89E3\u9501\uFF01\u4F60\u53EF\u4EE5\u968F\u610F\u5236\u9020\u6216\u62C6\u89E3\u5FAA\u73AF\u4F9D\u8D56\u3001\u628A\u8282\u70B9\u63A8\u5165\u75DB\u82E6\u533A\u518D\u6551\u56DE\u4E3B\u5E8F\u5217\u3001\u5207\u6362\u804C\u80FD\u5B64\u5C9B\u4E0E\u9006\u5EB7\u5A01\u5C0F\u961F\uFF0C\u53CD\u590D\u538B\u6D4B\u89C2\u5BDF\u516D\u7EF4\u9002\u5E94\u5EA6\u96F7\u8FBE\u7684\u771F\u5B9E\u53D8\u5316\u3002",en:"All 5 eras of tools are unlocked! Freely create or fix cycles, push nodes into the Zone of Pain, test Expand/Contract & Conway's Law, and watch the 6D radar respond in real time."},crisisPrompt:{zh:"\u81EA\u7531\u6C99\u76D2\u6A21\u5F0F\uFF1A\u968F\u65F6\u70B9\u51FB\u4EFB\u4F55\u8282\u70B9/\u8FDE\u7EBF\u6539\u9020\u5E76\u8FD0\u884C\u4E16\u4EE3\u538B\u529B\u6D4B\u8BD5\u3002",en:"Master Sandbox: click any node or edge to engineer and simulate freely."},debrief:{zh:"\u81EA\u7531\u6C99\u76D2\u5B9E\u9A8C\u5B8C\u6210\uFF01\u53EF\u7EE7\u7EED\u5FAE\u8C03\u4E0D\u540C\u67B6\u6784\u98CE\u683C\uFF0C\u4F53\u9A8C\u6CA1\u6709\u94F6\u5F39\u7684\u771F\u5B9E\u6743\u8861\u3002",en:"Sandbox run complete! Keep tweaking styles and sentinels to explore real architectural trade-offs."},unlockedTools:Cs,recommendedSentinels:["cycle_guard","main_sequence_guard","cdc_contract","availability_probe","security_zeroday","ai_generative"],seed:999,initialCitadel:{...ut(),archUnitRules:[{id:"au-layer-ui-data",checkType:"layer",sourceTier:"ui",targetTier:"data",policy:"forbid",enabled:!0}],nodes:[{id:"sb-ui",label:{zh:"\u5FAE\u524D\u7AEF\u95E8\u6237",en:"Micro-FE Portal"},kind:"ui",layer:"mid",quantumId:"q1",teamId:"squad-q1",tier:"ui",abstractness:.45,cyclomaticComplexity:9,hasSidecar:!0,hasAcl:!1,hasServiceMesh:!0,isSacrificial:!1,antipattern:"none",health:92,pos:{x:0,z:-.58}},{id:"sb-catalog",label:{zh:"\u5546\u54C1\u670D\u52A1\u91CF\u5B50",en:"Catalog Quantum"},kind:"service",layer:"mid",quantumId:"q2",teamId:"squad-q2",tier:"domain",abstractness:.55,cyclomaticComplexity:10,hasSidecar:!0,hasAcl:!0,hasServiceMesh:!0,isSacrificial:!1,antipattern:"none",health:90,pos:{x:-.62,z:-.05}},{id:"sb-orders",label:{zh:"\u8BA2\u5355\u670D\u52A1\u91CF\u5B50",en:"Orders Quantum"},kind:"service",layer:"mid",quantumId:"q3",teamId:"squad-q3",tier:"domain",abstractness:.55,cyclomaticComplexity:11,hasSidecar:!0,hasAcl:!1,hasServiceMesh:!0,isSacrificial:!1,antipattern:"none",health:90,pos:{x:.62,z:-.05}},{id:"sb-datamesh",label:{zh:"Data Mesh \u6570\u636E\u4EA7\u54C1\u91CF\u5B50",en:"Data Product Quantum"},kind:"data_product",layer:"root",quantumId:"q4",teamId:"squad-q4",tier:"data",abstractness:.5,cyclomaticComplexity:7,hasSidecar:!0,hasAcl:!1,hasServiceMesh:!0,isSacrificial:!1,antipattern:"none",health:94,pos:{x:0,z:.55}}],edges:[{id:"sbe1",from:"sb-ui",to:"sb-catalog",kind:"contract_cdc",connascence:"name"},{id:"sbe2",from:"sb-ui",to:"sb-orders",kind:"contract_cdc",connascence:"name"},{id:"sbe3",from:"sb-orders",to:"sb-catalog",kind:"async_event",connascence:"name"},{id:"sbe4",from:"sb-orders",to:"sb-datamesh",kind:"async_event",connascence:"name"}],sentinels:[{id:"sen-cyc",kind:"cycle_guard",scope:"atomic",cadence:"triggered",invocation:"automated",enabled:!0},{id:"sen-cdc",kind:"cdc_contract",scope:"holistic",cadence:"triggered",invocation:"automated",enabled:!0},{id:"sen-avail",kind:"availability_probe",scope:"holistic",cadence:"continual",invocation:"automated",enabled:!0},{id:"sen-sec",kind:"security_zeroday",scope:"holistic",cadence:"continual",invocation:"automated",enabled:!0},{id:"sen-ai",kind:"ai_generative",scope:"holistic",cadence:"continual",invocation:"automated",enabled:!0}]},stressWaves:[{id:"sw1",kind:"feature_mutation",intensity:3,label:{zh:"\u6C99\u76D2\u6CE2\u4E00\uFF1A\u4E1A\u52A1\u4F9D\u8D56\u53D8\u5F02",en:"Sandbox Wave 1: Feature Mutation"}},{id:"sw2",kind:"traffic_10x",intensity:4,label:{zh:"\u6C99\u76D2\u6CE2\u4E8C\uFF1A10\xD7 \u6D41\u91CF\u5C16\u5CF0",en:"Sandbox Wave 2: 10x Traffic Surge"}},{id:"sw3",kind:"zero_day_cve",intensity:4,label:{zh:"\u6C99\u76D2\u6CE2\u4E09\uFF1A\u96F6\u65E5\u6F0F\u6D1E\u653B\u9632",en:"Sandbox Wave 3: Zero-Day Defense"}}],passGoal:{maxCycles:0},masteryGoal:{maxCycles:0,minQuanta:3}};function Kl(n){return n==="SANDBOX"?Xo:Di.find(e=>e.id===n)||Di[0]}function Ql(n){let e=n>>>0||1,t=()=>{e=e+1831565813>>>0;let i=Math.imul(e^e>>>15,1|e);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return{next:t,range(i,s){return i+t()*(s-i)},pick(i){let s=Math.floor(t()*i.length);return i[Math.min(s,i.length-1)]}}}var ws={name:1,type:2,meaning:3,position:4,algorithm:5,execution:7,timing:8,value:9,identity:10};function _n(n,e=0,t=100){return Math.max(e,Math.min(t,Math.round(n)))}function wu(n){let e=n.nodes.map(h=>h.id),t=new Map;for(let h of e)t.set(h,[]);for(let h of n.edges){if(h.kind==="async_event"||h.kind==="mesh_link")continue;let d=t.get(h.from);d&&t.has(h.to)&&d.push(h.to)}let i=0,s=new Map,a=new Map,r=new Set,o=[],c=[];function l(h){s.set(h,i),a.set(h,i),i+=1,o.push(h),r.add(h);for(let d of t.get(h)||[])s.has(d)?r.has(d)&&a.set(h,Math.min(a.get(h),s.get(d))):(l(d),a.set(h,Math.min(a.get(h),a.get(d))));if(a.get(h)===s.get(h)){let d=[],u="";do u=o.pop(),r.delete(u),d.push(u);while(u!==h);d.length>1?c.push(d.sort()):d.length===1&&(t.get(h)||[]).includes(h)&&c.push(d)}}for(let h of e)s.has(h)||l(h);return c}function Au(n){let e=n.nodes.map(c=>c.id),t=new Map;for(let c=0;c<e.length;c+=1)t.set(e[c],c);let i=e.map(()=>e.map(()=>0)),s=new Map,a=new Map;for(let c of e)s.set(c,0),a.set(c,0);for(let c of n.edges){let l=t.get(c.from),h=t.get(c.to);if(l===void 0||h===void 0)continue;let d=c.kind==="async_event"||c.kind==="contract_cdc"?1:2;i[l][h]+=d,a.set(c.from,(a.get(c.from)||0)+1),s.set(c.to,(s.get(c.to)||0)+1)}let r=n.nodes.map(c=>{let l=s.get(c.id)||0,h=a.get(c.id)||0,d=l+h,u=d===0?.5:h/d,p=Math.max(0,Math.min(1,c.abstractness)),g=Math.abs(p+u-1),v="main_sequence";return p<.35&&u<.35&&g>.35?v="zone_of_pain":p>.65&&u>.65&&g>.35&&(v="zone_of_uselessness"),{nodeId:c.id,ca:l,ce:h,instability:Number(u.toFixed(2)),abstractness:Number(p.toFixed(2)),distance:Number(g.toFixed(2)),zone:v}}),o=r.length===0?0:Number((r.reduce((c,l)=>c+l.distance,0)/r.length).toFixed(2));return{coupling:r,avgDistance:o,dsm:{nodeIds:e,matrix:i}}}function Iu(n){let e=new Map;for(let c of n.nodes)e.set(c.id,c.id);function t(c){let l=c;for(;e.get(l)!==l;)l=e.get(l);return l}function i(c,l){let h=t(c),d=t(l);h!==d&&e.set(h,d)}let s=new Map;for(let c of n.nodes){let l=s.get(c.quantumId)||[];l.push(c.id),s.set(c.quantumId,l)}for(let c of s.values())for(let l=1;l<c.length;l+=1)i(c[0],c[l]);let a=new Map(n.nodes.map(c=>[c.id,c]));for(let c of n.edges){let l=a.get(c.from),h=a.get(c.to);!l||!h||(c.kind==="shared_db"||c.kind==="import"&&!l.hasAcl&&!h.hasAcl||(l.kind==="monolith"||h.kind==="monolith")&&(c.kind==="sync_rpc"||c.kind==="contract_strict"))&&i(l.id,h.id)}let r=new Map;for(let c of n.nodes){let l=t(c.id),h=r.get(l)||[];h.push(c.id),r.set(l,h)}let o=Array.from(r.values()).map(c=>c.sort());return{quantumCount:o.length,quantaGroups:o}}function Ru(n){let e=new Map(n.nodes.map(i=>[i.id,i])),t=0;for(let i of n.edges){let s=e.get(i.from),a=e.get(i.to);if(!s||!a)continue;let r=ws[i.connascence]||2;s.quantumId!==a.quantumId&&(r*=1.65),i.kind==="shared_db"&&(r+=6),i.kind==="contract_strict"&&(r+=3),(i.kind==="async_event"||i.kind==="contract_cdc")&&(r*=.55),i.kind==="mesh_link"&&(r*=.4),(s.hasAcl||a.hasAcl)&&(r*=.72),t+=r}return Math.round(t)}function Pu(n){let e=new Map(n.nodes.map(i=>[i.id,i])),t=[];for(let i of n.archUnitRules)if(i.enabled){if(i.policy==="forbid")for(let s of n.edges){let a=e.get(s.from),r=e.get(s.to);if(!(!a||!r)&&a.tier===i.sourceTier&&r.tier===i.targetTier){if(s.kind==="async_event"||s.kind==="contract_cdc"||a.hasAcl||r.hasAcl)continue;t.push(`[${i.checkType}] ${a.id} (${a.tier}) -> ${r.id} (${r.tier}) violates forbid rule`)}}else if(i.policy==="require"){let s=n.nodes.filter(a=>a.tier===i.sourceTier);for(let a of s)!n.edges.some(o=>{let c=e.get(o.to);return o.from===a.id&&c&&c.tier===i.targetTier})&&i.checkType==="annotation"&&a.abstractness<.35&&t.push(`[${i.checkType}] ${a.id} missing required governed contract to ${i.targetTier}`)}}return t}function Du(n,e){let t=0;if(n.org.teamMode==="functional_silos")t+=28+Math.min(30,e.length*6);else{let i=new Map(n.nodes.map(s=>[s.id,s]));for(let s of e){let a=new Set(s.map(r=>i.get(r)?.teamId||"t1"));a.size>1&&(t+=(a.size-1)*10)}}return n.org.teamSize>9&&(t+=Math.min(35,(n.org.teamSize-9)*3.2)),n.org.budgetMode==="project_annual"&&(t+=14),n.org.experimentationCulture||(t+=8),_n(t,0,100)}function bi(n){let e=wu(n),{coupling:t,avgDistance:i,dsm:s}=Au(n),{quantumCount:a,quantaGroups:r}=Iu(n),o=Ru(n),c=Pu(n),l=Du(n,r),h=n.nodes.reduce((u,p)=>Math.max(u,p.cyclomaticComplexity),0),d=n.nodes.filter(u=>u.antipattern!=="none").length;return{cycles:e,coupling:t,avgDistance:i,maxCyclomatic:h,quantumCount:a,quantaGroups:r,connascenceScore:o,archUnitViolations:c,conwayMisalignment:l,activeAntipatterns:d,dsm:s}}function He(n,e){return n.sentinels.some(t=>t.kind===e&&t.enabled)}function ji(n,e,t=0){let i=n.sentinels.filter(x=>x.enabled),s=i.filter(x=>x.invocation==="manual").length,a=i.filter(x=>x.invocation==="automated").length,r=i.filter(x=>x.cadence==="continual").length,o=n.edges.filter(x=>x.kind==="shared_db").length,c=n.edges.filter(x=>x.kind==="async_event"||x.kind==="contract_cdc").length,l=n.edges.filter(x=>x.kind==="sync_rpc"||x.kind==="contract_strict").length,h=n.nodes.filter(x=>x.hasSidecar||x.hasServiceMesh).length,d=n.nodes.filter(x=>x.hasAcl).length,u=74;u-=e.cycles.length*16,u-=Math.round(e.avgDistance*24),u-=Math.min(28,Math.round(e.connascenceScore*.42)),u-=o*11,u-=e.archUnitViolations.length*7,u-=e.activeAntipatterns*12,u-=Math.round(e.conwayMisalignment*.22),n.data.hasTwoPhaseCommit&&(u-=10),n.data.hasTriggersOrStoredProcs&&(u-=9),n.data.expandContractStage==="contract"?u+=8:n.data.expandContractStage==="migrate"&&(u+=4),n.data.dataDuplicationMode==="data_mesh"?u+=9:n.data.dataDuplicationMode==="event_sync"&&(u+=6),u+=Math.min(18,(e.quantumCount-1)*6),u+=Math.min(12,a*2.5),u+=Math.min(10,d*4),u+=Math.min(8,h*2.5),n.pipeline.internalVersioning&&(u+=5),n.pipeline.removeNeedlessVariability&&(u+=4),u-=t*.4;let p=72;n.pipeline.fanOutParallel&&(p+=11),n.pipeline.governanceMode==="just_enough_checklist"&&(p+=9),n.pipeline.governanceMode==="manual_board"&&(p-=24),p-=s*9,p-=o*8,p-=e.cycles.length*8,p-=Math.round(e.conwayMisalignment*.25),p-=e.activeAntipatterns*7,n.data.hasTwoPhaseCommit&&(p-=8),n.org.budgetMode==="product_continuous"&&(p+=6),n.org.experimentationCulture&&(p+=5),a>5&&!n.pipeline.fanOutParallel&&(p-=(a-5)*3),p-=t*.35;let g=62;He(n,"availability_probe")&&(g+=12),He(n,"canary_load")&&(g+=10),He(n,"chaos_monkey")&&(g+=12),He(n,"correlation_tracer")&&(g+=7),He(n,"fidelity_check")&&(g+=8),He(n,"concurrency_probe")&&(g+=8),He(n,"cdc_contract")&&(g+=6),n.pipeline.canaryPercent>=10&&n.pipeline.canaryPercent<=50&&(g+=7),g+=Math.min(12,c*3.5),g+=Math.min(10,h*2.5),n.data.hasTwoPhaseCommit&&(g-=11),g-=o*7,g-=e.cycles.length*7,g-=e.activeAntipatterns*8,e.maxCyclomatic>20&&!He(n,"cyclomatic_herding")&&(g-=8),g-=t*.3;let v=76;v-=l*4,v+=Math.min(12,c*3),n.data.dataDuplicationMode==="cached_service"&&(v+=9),n.data.storageModel==="polyglot_nonrelational"&&(v+=7),n.data.hasTwoPhaseCommit&&(v-=14),n.nodes.some(x=>x.antipattern==="reporting_on_sor")&&(v-=18),He(n,"canary_load")&&(v+=7),He(n,"concurrency_probe")&&(v+=7),v-=Math.min(10,r*2),h>3&&(v-=(h-3)*1.5),v-=e.cycles.length*5,v-=t*.25;let f=56;He(n,"security_zeroday")&&(f+=22),He(n,"oss_legality")&&(f+=14),He(n,"a11y_check")&&(f+=8),(He(n,"archunit_layer")||He(n,"archunit_pkg"))&&(f+=6),He(n,"ai_generative")&&(f+=8),f+=Math.min(10,h*3),f+=Math.min(8,d*3),n.pipeline.governanceMode==="just_enough_checklist"&&(f+=7),n.pipeline.governanceMode==="manual_board"&&(f+=5),n.nodes.some(x=>x.antipattern==="vendor_king")&&(f-=12),n.nodes.some(x=>x.antipattern==="leaky_abstraction")&&(f-=10),f-=e.archUnitViolations.length*5,f-=t*.25;let m=76;return m-=Math.round(e.conwayMisalignment*.45),n.org.budgetMode==="product_continuous"?m+=10:m-=8,n.org.teamMode==="cross_functional_capabilities"&&(m+=8),n.org.teamSize>9&&(m-=(n.org.teamSize-9)*2.2),e.quantumCount>4&&h<2&&(m-=(e.quantumCount-4)*5),m-=s*6,m-=e.activeAntipatterns*8,n.nodes.some(x=>x.antipattern==="rdd_bloat")&&(m-=14),n.nodes.some(x=>x.antipattern==="customization_sprawl")&&(m-=12),n.pipeline.removeNeedlessVariability&&(m+=7),m-=t*.3,{evolvability:_n(u),cycleTime:_n(p),resiliency:_n(g),performance:_n(v),security:_n(f),cognitiveBudget:_n(m)}}function ft(n){return JSON.parse(JSON.stringify(n))}function As(n,e){let t=ft(n);for(let i of t.nodes)i.id===e&&(i.inspected=!0);for(let i of t.edges)i.id===e&&(i.inspected=!0);return t}function en(n){let e=n.nodes.filter(i=>i.crisisTarget),t=n.edges.filter(i=>i.crisisTarget);return e.length===0&&t.length===0?!0:e.every(i=>i.inspected)&&t.every(i=>i.inspected)}function eh(n,e,t){let i=ft(n),s=i.sentinels.find(a=>a.kind===e);return s?s.enabled=!s.enabled:i.sentinels.push({id:`sen-${e}`,kind:e,scope:t?.scope||"atomic",cadence:t?.cadence||"triggered",invocation:t?.invocation||"automated",enabled:!0}),i}function th(n,e,t){let i=ft(n),s=i.sentinels.find(a=>a.kind===e);return s&&(t.scope&&(s.scope=t.scope),t.cadence&&(s.cadence=t.cadence),t.invocation&&(s.invocation=t.invocation)),i}function Yo(n,e,t){let i=ft(n),s=i.nodes.find(a=>a.id===e);return s&&(s.abstractness=Number(Math.max(.05,Math.min(.95,s.abstractness+t)).toFixed(2))),i}function ih(n,e){let t=ft(n),i=t.nodes.find(s=>s.id===e);return i&&(i.cyclomaticComplexity=Math.max(4,i.cyclomaticComplexity-8)),t}function Is(n,e,t){let i=ft(n),s=i.nodes.find(a=>a.id===e);return s&&(s[t]=!s[t]),i}function nh(n,e){let t=ft(n),i=t.nodes.find(s=>s.id===e);if(i&&i.antipattern!=="none"){let s=i.antipattern;i.antipattern="none",i.health=Math.min(100,i.health+18),(s==="vendor_king"||s==="leaky_abstraction")&&(i.hasAcl=!0),s==="rdd_bloat"&&(i.cyclomaticComplexity=Math.max(6,i.cyclomaticComplexity-10)),s==="reporting_on_sor"&&(t.data.dataDuplicationMode="event_sync")}return t}function sh(n,e){let t=ft(n),i=t.nodes.find(a=>a.id===e);if(!i)return t;let s=`q-${i.id}`;i.quantumId=s,i.kind==="monolith"&&(i.kind="service");for(let a of t.edges)(a.from===e||a.to===e)&&(a.kind==="import"||a.kind==="contract_strict"?(a.kind="contract_cdc",a.connascence="name"):a.kind==="shared_db"&&t.data.expandContractStage==="contract"&&(a.kind="async_event",a.connascence="name"));return t}function ah(n,e,t){let i=ft(n),s=i.nodes.find(a=>a.id===e);return s&&(s.teamId=t),i}function rh(n,e){let t=ft(n),i=t.edges.find(s=>s.id===e);if(i){let s=i.from;i.from=i.to,i.to=s}return t}function oh(n,e){let t=ft(n);return t.edges=t.edges.filter(i=>i.id!==e),t}var Pa=["identity","value","timing","execution","algorithm","position","meaning","type","name"];function Da(n,e,t){let i=ft(n),s=i.edges.find(r=>r.id===e);if(!s)return i;t?s.kind=t:s.kind==="shared_db"?s.kind="async_event":s.kind==="contract_strict"||s.kind==="import"?s.kind="contract_cdc":s.kind==="sync_rpc"&&(s.kind="async_event");let a=Pa.indexOf(s.connascence);return a>=0&&a<Pa.length-1&&(s.connascence=Pa[Math.min(Pa.length-1,a+2)]),i}function ch(n,e){let t=ft(n),i=t.archUnitRules.find(s=>s.id===e);return i&&(i.enabled=!i.enabled),t}function lh(n,e,t,i,s="forbid"){let a=ft(n),r=`au-${e}-${t}-${i}`,o=a.archUnitRules.find(c=>c.id===r);return o?(o.enabled=!0,o.policy=s):a.archUnitRules.push({id:r,checkType:e,sourceTier:t,targetTier:i,policy:s,enabled:!0}),a}function hh(n,e){let t=ft(n);if(t.data.expandContractStage=e,e==="contract"){for(let i of t.edges)i.kind==="shared_db"&&(i.kind="async_event",i.connascence="name");t.data.dataDuplicationMode==="shared_db"&&(t.data.dataDuplicationMode="event_sync")}return t}function kn(n,e){let t=ft(n);if(Object.assign(t.data,e),e.dataDuplicationMode==="data_mesh"){for(let i of t.nodes)i.layer==="root"&&(i.kind="data_product");for(let i of t.edges)i.kind==="shared_db"&&(i.kind="contract_cdc",i.connascence="name")}return t}function Un(n,e){let t=ft(n);return Object.assign(t.pipeline,e),t}function zn(n,e){let t=ft(n);if(Object.assign(t.org,e),e.teamMode==="cross_functional_capabilities")for(let i of t.nodes)i.teamId=`squad-${i.quantumId}`;else if(e.teamMode==="functional_silos")for(let i of t.nodes)i.teamId=`silo-${i.tier}`;return t}function Lu(n,e,t){let i=e.nodes.filter(r=>r.layer==="mid").map(r=>r.id),s=e.nodes.filter(r=>r.layer==="root").map(r=>r.id),a=i.length>0?i.slice(0,2):e.nodes.slice(0,1).map(r=>r.id);switch(n.kind){case"feature_mutation":{let r=t.cycles.length===0&&(He(e,"cycle_guard")||He(e,"archunit_pkg")||He(e,"archunit_layer")),o=He(e,"main_sequence_guard")?.42:.58,c=t.avgDistance<=o&&t.archUnitViolations.length===0,l=r&&c;return{mitigated:l,reason:l?{zh:"\u9002\u5E94\u5EA6\u51FD\u6570\u62E6\u622A\u4E86\u8FDD\u89C4\u4F9D\u8D56\u53D8\u66F4\uFF0C\u6838\u5FC3\u7EC4\u4EF6\u7ED3\u6784\u4FDD\u6301\u5065\u5EB7\u3002",en:"Fitness functions intercepted illegal dependency drift; core architecture stays healthy."}:{zh:"\u7F3A\u5C11\u9002\u5E94\u5EA6\u51FD\u6570\u6216\u5B58\u5728\u5FAA\u73AF/\u9AD8\u8DDD\u79BB\u8026\u5408\uFF0C\u4E1A\u52A1\u8FED\u4EE3\u5F15\u53D1\u67B6\u6784\u9000\u5316\uFF01",en:"Missing fitness functions or cyclic/high-distance coupling caused architectural erosion!"},damageNodes:t.cycles.length>0?t.cycles[0]:a}}case"rating_v2_rollout":{let r=(e.pipeline.fanOutParallel||e.pipeline.internalVersioning||He(e,"cdc_contract"))&&e.pipeline.governanceMode!=="manual_board"&&t.cycles.length===0;return{mitigated:r,reason:r?{zh:"\u591A\u7248\u672C\u5E76\u5B58\u4E0E\u6D88\u8D39\u8005\u9A71\u52A8\u5951\u7EA6\u62A4\u822A\uFF0C\u65B0\u8BC4\u5206\u670D\u52A1\u5E73\u6ED1\u4E0A\u7EBF\u96F6\u505C\u673A\u3002",en:"Side-by-side versioning & CDC contracts rolled out the upgraded service with zero downtime."}:{zh:"\u5951\u7EA6\u65AD\u88C2\u6216\u4EBA\u5DE5\u5BA1\u6279\u963B\u585E\u5BFC\u81F4\u7248\u672C\u5207\u6362\u5F15\u53D1\u6D88\u8D39\u65B9\u8FDE\u73AF\u62A5\u9519\uFF01",en:"Broken contracts or manual governance bottlenecks triggered cascading consumer failures!"},damageNodes:a}}case"deploy_flood_60x":{let r=e.pipeline.fanOutParallel&&e.pipeline.governanceMode==="just_enough_checklist"&&(He(e,"fidelity_check")||He(e,"canary_load"))&&t.cycles.length===0;return{mitigated:r,reason:r?{zh:"\u5E76\u884C\u6D41\u6C34\u7EBF\u3001\u4FDD\u771F\u5EA6\u9002\u5E94\u5EA6\u51FD\u6570\u4E0E\u81EA\u52A8\u5316\u6E05\u5355\u6CBB\u7406\u9876\u4F4F\u65E5\u5747 60 \u6B21\u9AD8\u9891\u90E8\u7F72\u91CD\u6784\uFF01",en:"Parallel pipelines, fidelity checks & checklist governance sustained 60 deploys/day during restructuring!"}:{zh:"\u65E5\u5747 60 \u6B21\u90E8\u7F72\u6D2A\u6D41\u51B2\u57AE\u8106\u5F31\u6D41\u6C34\u7EBF\u2014\u2014\u9700\u8981\u5E76\u884C\u6247\u51FA\u3001\u4FDD\u771F\u5EA6\u51FD\u6570\u4E0E\u8F7B\u91CF\u5316\u81EA\u52A8\u6CBB\u7406\u3002",en:"60x/day deployment flood overwhelmed fragile pipelines \u2014 needs fan-out, fidelity checks & automated governance."},damageNodes:a}}case"traffic_10x":{let r=e.edges.some(c=>c.kind==="async_event"||c.kind==="mesh_link")||e.nodes.some(c=>c.hasSidecar||c.hasServiceMesh),o=(He(e,"availability_probe")||He(e,"canary_load")||He(e,"concurrency_probe")||He(e,"chaos_monkey")||He(e,"fidelity_check")&&!e.data.hasTwoPhaseCommit)&&(r||e.pipeline.canaryPercent>=10)&&!e.nodes.some(c=>c.antipattern==="reporting_on_sor");return{mitigated:o,reason:o?{zh:"\u91D1\u4E1D\u96C0\u5F39\u6027\u6269\u5BB9\u4E0E\u5F02\u6B65\u4E8B\u4EF6 / Service Mesh \u5438\u6536\u4E86 10\xD7 \u6D41\u91CF\u9AD8\u5CF0\uFF01",en:"Canary elasticity & async events / Service Mesh absorbed the 10x traffic surge!"}:{zh:"10\xD7 \u5CF0\u503C\u6D41\u91CF\u51FB\u7A7F\u540C\u6B65\u8C03\u7528\u94FE\u6216\u6838\u5FC3\u5E93\u62A5\u8868\u70ED\u70B9\uFF0C\u670D\u52A1\u51FA\u73B0\u96EA\u5D29\u5EF6\u8FDF\uFF01",en:"10x surge saturated synchronous chains or SoR reporting hotspots, causing cascading latency!"},damageNodes:a}}case"schema_change":{let r=e.edges.every(c=>c.kind!=="shared_db"),o=e.data.expandContractStage==="contract"||r&&!e.data.hasTwoPhaseCommit&&!e.data.hasTriggersOrStoredProcs;return{mitigated:o,reason:o?{zh:"Expand/Contract \u6570\u636E\u5E93\u8FC1\u79FB\u4E0E\u4E8B\u4EF6\u540C\u6B65\u5B8C\u6210\u96F6\u505C\u673A Schema \u6F14\u8FDB\uFF0C\u5171\u4EAB\u5E93\u5DF2\u89E3\u8026\uFF01",en:"Expand/Contract database refactoring & event sync achieved zero-downtime data evolution!"}:{zh:"\u5171\u4EAB\u6570\u636E\u5E93\u30012PC \u5206\u5E03\u5F0F\u9501\u6216\u9057\u7559\u89E6\u53D1\u5668\u5BFC\u81F4 Schema \u53D8\u66F4\u9501\u6B7B\u591A\u4E2A\u670D\u52A1\uFF01",en:"Shared database coupling, 2PC locks, or legacy triggers froze multiple services on schema change!"},damageNodes:s.length>0?s:a}}case"library_break":{let o=(e.nodes.filter(c=>c.hasAcl).length>0||e.pipeline.removeNeedlessVariability)&&(He(e,"oss_legality")||He(e,"security_zeroday")||He(e,"archunit_pkg"))&&t.activeAntipatterns===0;return{mitigated:o,reason:o?{zh:"\u9632\u8150\u5C42\uFF08ACL\uFF09\u4E0E\u5916\u90E8\u4F9D\u8D56\u68C0\u67E5\u9694\u79BB\u4E86\u6846\u67B6\u7834\u574F\u6027\u5347\u7EA7\uFF01",en:"Anticorruption Layers (ACL) and dependency fitness functions isolated the breaking upgrade!"}:{zh:"\u5916\u90E8\u5E93\u4E0E\u6F0F\u6C34\u62BD\u8C61\u76F4\u63A5\u7A7F\u900F\u9886\u57DF\u6838\u5FC3\uFF0C\u5F15\u53D1\u5927\u9762\u79EF\u7F16\u8BD1\u4E0E\u8FD0\u884C\u6545\u969C\uFF01",en:"External breaking changes pierced leaky abstractions directly into core domain services!"},damageNodes:a}}case"vendor_lockin":{let r=t.activeAntipatterns===0&&e.nodes.some(o=>o.hasAcl||o.isSacrificial)&&e.pipeline.governanceMode!=="manual_board";return{mitigated:r,reason:r?{zh:"\u6280\u672F\u53CD\u6A21\u5F0F\u5DF2\u6D88\u9664\uFF0CVendor King \u4F9D\u8D56\u88AB\u9632\u8150\u5C42\u9694\u79BB\uFF0C\u67B6\u6784\u6062\u590D\u53EF\u9006\u9000\u51FA\u80FD\u529B\uFF01",en:"Antipatterns removed; Vendor King isolated behind ACL with reversible exit options!"}:{zh:"\u67B6\u6784\u53CD\u6A21\u5F0F\uFF08Vendor King / \u6700\u540E 10% \u9677\u9631 / \u6F0F\u6C34\u62BD\u8C61\uFF09\u9501\u6B7B\u4E86\u6F14\u8FDB\u8DEF\u7EBF\uFF01",en:"Antipatterns (Vendor King / Last 10% Trap / leaky abstractions) locked evolution!"},damageNodes:e.nodes.filter(o=>o.antipattern!=="none").map(o=>o.id)}}case"zero_day_cve":{let r=He(e,"security_zeroday")&&e.pipeline.fanOutParallel&&t.quantumCount>=2;return{mitigated:r,reason:r?{zh:"\u4F01\u4E1A\u7EA7\u96F6\u65E5\u6F0F\u6D1E\u9002\u5E94\u5EA6\u51FD\u6570\u5728\u6D41\u6C34\u7EBF\u81EA\u52A8\u963B\u65AD\u53D7\u67D3\u4F9D\u8D56\uFF0C\u5404\u91CF\u5B50\u72EC\u7ACB\u5B8C\u6210\u5FEB\u901F\u4FEE\u8865\uFF01",en:"Enterprise zero-day fitness function halted vulnerable builds across all quanta for rapid remediation!"}:{zh:"\u96F6\u65E5\u5B89\u5168\u6F0F\u6D1E\u7A7F\u900F\u65E0\u9632\u5907\u7684\u6784\u5EFA\u6D41\u6C34\u7EBF\uFF0C\u591A\u4E2A\u670D\u52A1\u66B4\u9732\u5728 CVE \u98CE\u9669\u4E0B\uFF01",en:"Zero-day CVE penetrated unprotected pipelines, exposing multiple services!"},damageNodes:a}}case"org_growth":{let r=e.org.teamMode==="cross_functional_capabilities"&&e.org.teamSize<=9&&e.org.budgetMode==="product_continuous"&&t.conwayMisalignment<=25;return{mitigated:r,reason:r?{zh:"\u9006\u5EB7\u5A01\u8DE8\u804C\u80FD\u5C0F\u961F\u3001\u4E24\u5F20\u62AB\u8428\u89C4\u6A21\u4E0E\u4EA7\u54C1\u5236\u4FDD\u80B2\u9884\u7B97\u8BA9\u7EC4\u7EC7\u4E0E\u91CF\u5B50\u62D3\u6251\u5B8C\u7F8E\u540C\u9891\uFF01",en:"Inverse Conway cross-functional squads, Two-Pizza sizing & product funding aligned org with quanta!"}:{zh:"\u804C\u80FD\u5B64\u5C9B\u4E0E\u8FC7\u91CD\u56E2\u961F\u6C9F\u901A\u5F00\u9500\u89E6\u53D1\u5EB7\u5A01\u5B9A\u5F8B\u53CD\u566C\uFF0C\u67B6\u6784\u518D\u6B21\u957F\u51FA\u50F5\u5316\u8DE8\u533A\u8FDE\u7EBF\uFF01",en:"Functional silos & oversized communication graphs triggered Conway's Law coupling backlash!"},damageNodes:a}}case"ultimate_storm":{let r=e.org.strategicDecision==="evolve"||e.org.strategicDecision==="sacrificial"||e.org.strategicDecision==="rewrite_mud",o=t.cycles.length===0&&t.activeAntipatterns===0&&t.quantumCount>=3&&He(e,"security_zeroday")&&He(e,"ai_generative")&&e.org.teamMode==="cross_functional_capabilities"&&e.org.budgetMode==="product_continuous"&&r;return{mitigated:o,reason:o?{zh:"\u516D\u7EF4\u7EC8\u6781\u538B\u6D4B\u901A\u8FC7\uFF01\u4F60\u7684\u67B6\u6784\u51ED\u501F AI \u751F\u6210\u5F0F\u9002\u5E94\u5EA6\u51FD\u6570\u3001\u72EC\u7ACB\u91CF\u5B50\u4E0E\u9006\u5EB7\u5A01\u4EA7\u54C1\u56E2\u961F\u5B9E\u73B0\u6301\u7EED\u6F14\u5316\u3002",en:"Six-dimension Ultimate Test passed! Your architecture thrives via AI fitness functions, independent quanta & Inverse Conway teams."}:{zh:"\u7EC8\u6781\u516D\u7EF4\u538B\u6D4B\u66B4\u9732\u4E86\u77ED\u677F\u2014\u2014\u9700\u540C\u65F6\u6EE1\u8DB3\u96F6\u73AF\u3001\u96F6\u53CD\u6A21\u5F0F\u30013+ \u72EC\u7ACB\u91CF\u5B50\u3001\u5B89\u5168+AI \u9002\u5E94\u5EA6\u51FD\u6570\u3001\u8DE8\u804C\u80FD\u4EA7\u54C1\u56E2\u961F\u4E0E\u6E05\u6670\u6F14\u5316\u6218\u7565\uFF01",en:"Ultimate 6D test exposed gaps \u2014 requires zero cycles/antipatterns, 3+ quanta, security+AI fitness functions, cross-functional product teams & clear strategy!"},damageNodes:a}}}}function jl(n,e,t,i){let s=[];if(n.minDimensions){let a={evolvability:{zh:"\u53EF\u6F14\u5316\u6027",en:"Evolvability"},cycleTime:{zh:"\u53D1\u5E03\u901F\u5EA6",en:"Cycle Time"},resiliency:{zh:"\u97E7\u6027\u53EF\u7528\u6027",en:"Resiliency"},performance:{zh:"\u6027\u80FD\u541E\u5410",en:"Performance"},security:{zh:"\u5B89\u5168\u5408\u89C4",en:"Security"},cognitiveBudget:{zh:"\u5FC3\u667A\u4E0E\u9884\u7B97",en:"Cognitive & Budget"}};for(let r of Object.keys(n.minDimensions)){let o=n.minDimensions[r];o!==void 0&&i[r]<o&&s.push({zh:`${a[r].zh}\u9700 \u2265 ${o}\uFF08\u5F53\u524D ${i[r]}\uFF09`,en:`${a[r].en} must be >= ${o} (now ${i[r]})`})}}if(n.maxCycles!==void 0&&t.cycles.length>n.maxCycles&&s.push({zh:`\u5FAA\u73AF\u4F9D\u8D56\u73AF\u9700 \u2264 ${n.maxCycles}\uFF08\u5F53\u524D ${t.cycles.length}\uFF09`,en:`Dependency cycles must be <= ${n.maxCycles} (now ${t.cycles.length})`}),n.minQuanta!==void 0&&t.quantumCount<n.minQuanta&&s.push({zh:`\u72EC\u7ACB\u67B6\u6784\u91CF\u5B50\u6570\u9700 \u2265 ${n.minQuanta}\uFF08\u5F53\u524D ${t.quantumCount}\uFF09`,en:`Architectural quanta must be >= ${n.minQuanta} (now ${t.quantumCount})`}),n.maxAvgDistance!==void 0&&t.avgDistance>n.maxAvgDistance&&s.push({zh:`\u4E3B\u5E8F\u5217\u5E73\u5747\u8DDD\u79BB D \u9700 \u2264 ${n.maxAvgDistance}\uFF08\u5F53\u524D ${t.avgDistance}\uFF09`,en:`Avg Distance from Main Sequence must be <= ${n.maxAvgDistance} (now ${t.avgDistance})`}),n.maxArchUnitViolations!==void 0&&t.archUnitViolations.length>n.maxArchUnitViolations&&s.push({zh:`ArchUnit \u8FDD\u89C4\u6570\u9700 \u2264 ${n.maxArchUnitViolations}\uFF08\u5F53\u524D ${t.archUnitViolations.length}\uFF09`,en:`ArchUnit violations must be <= ${n.maxArchUnitViolations} (now ${t.archUnitViolations.length})`}),n.maxAntipatterns!==void 0&&t.activeAntipatterns>n.maxAntipatterns&&s.push({zh:`\u6B8B\u7559\u53CD\u6A21\u5F0F\u9700 \u2264 ${n.maxAntipatterns}\uFF08\u5F53\u524D ${t.activeAntipatterns}\uFF09`,en:`Active antipatterns must be <= ${n.maxAntipatterns} (now ${t.activeAntipatterns})`}),n.requireExpandContract&&e.data.expandContractStage!==n.requireExpandContract&&s.push({zh:`Expand/Contract \u6570\u636E\u5E93\u8FC1\u79FB\u9700\u5B8C\u6210\u81F3 ${n.requireExpandContract.toUpperCase()}`,en:`Expand/Contract migration must reach ${n.requireExpandContract.toUpperCase()}`}),n.requireCrossFunctional&&e.org.teamMode!=="cross_functional_capabilities"&&s.push({zh:"\u9700\u5207\u6362\u4E3A\u6309\u4E1A\u52A1\u80FD\u529B\u5212\u5206\u7684\u8DE8\u804C\u80FD\u56E2\u961F\uFF08\u9006\u5EB7\u5A01\u8FD0\u52A8\uFF09",en:"Must adopt Cross-Functional Business Capability teams (Inverse Conway)"}),n.requireProductBudget&&e.org.budgetMode!=="product_continuous"&&s.push({zh:"CFO \u9884\u7B97\u9700\u5207\u6362\u4E3A\u6301\u7EED\u4EA7\u54C1\u5236\u6A21\u5F0F",en:"CFO budget must shift to Continuous Product funding"}),n.requireSentinels)for(let a of n.requireSentinels)He(e,a)||s.push({zh:`\u9700\u542F\u7528\u9002\u5E94\u5EA6\u51FD\u6570\uFF1A${a}`,en:`Required fitness function disabled: ${a}`});return n.requireZero2PC&&e.data.hasTwoPhaseCommit&&s.push({zh:"\u9700\u79FB\u9664\u4E24\u9636\u6BB5\u63D0\u4EA4\uFF082PC\uFF09\u5206\u5E03\u5F0F\u4E8B\u52A1\u9501",en:"Must eliminate Two-Phase Commit (2PC) distributed locks"}),n.requireNoTriggers&&e.data.hasTriggersOrStoredProcs&&s.push({zh:"\u9700\u5265\u79BB\u6570\u636E\u5E93\u89E6\u53D1\u5668\u4E0E\u5B58\u50A8\u8FC7\u7A0B",en:"Must extract database triggers & stored procedures"}),n.requireNoSharedDb&&e.edges.some(a=>a.kind==="shared_db")&&s.push({zh:"\u9700\u5F7B\u5E95\u89E3\u8026\u6240\u6709\u5171\u4EAB\u6570\u636E\u5E93\uFF08shared_db\uFF09\u8FDE\u63A5",en:"Must decouple all shared_db database links"}),n.requireGovernanceMode&&e.pipeline.governanceMode!==n.requireGovernanceMode&&s.push({zh:"\u6CBB\u7406\u6A21\u5F0F\u9700\u8BBE\u4E3A\u201C\u6070\u5230\u597D\u5904\u7684\u81EA\u52A8\u5316\u6E05\u5355\u201D",en:'Governance mode must be set to "Just Enough" Automated Checklist'}),n.requireStrategicDecision&&e.org.strategicDecision!==n.requireStrategicDecision&&s.push({zh:`\u9700\u660E\u786E\u7EC8\u6781\u6F14\u5316\u6218\u7565\u5224\u5B9A\uFF08${n.requireStrategicDecision}\uFF09`,en:`Must select strategic evolution decision (${n.requireStrategicDecision})`}),s}function dh(n,e,t=0){let i=Ql(n.seed),s=bi(n.initialCitadel),a=ji(n.initialCitadel,s,t),r=ft(e),o=bi(r),c=ji(r,o,t),l={};for(let _ of r.nodes)l[_.id]=_.health;let h=[],d=0,u=0,p={...c};for(let _=0;_<n.stressWaves.length;_+=1){let T=n.stressWaves[_],C=Lu(T,r,o),y=[];if(C.mitigated){d+=1;for(let P of r.nodes)l[P.id]=Math.min(100,(l[P.id]||75)+4);for(let P of r.edges.slice(0,6))y.push({fromId:P.from,toId:P.to,kind:P.kind==="async_event"?"data_sync":"intercept"});y.length===0&&r.nodes.length>0&&y.push({fromId:r.nodes[0].id,toId:r.nodes[0].id,kind:"intercept"});let E=Math.min(5,T.intensity+Math.floor(i.next()*2));p.evolvability=Math.min(100,p.evolvability+Math.ceil(E/2)),p.resiliency=Math.min(100,p.resiliency+Math.ceil(E/2))}else{u+=1;let E=10+T.intensity*4,P=C.damageNodes.length>0?C.damageNodes:r.nodes.slice(0,2).map(A=>A.id);for(let A of P)l[A]=Math.max(12,(l[A]||70)-E);for(let A of r.edges.slice(0,6))y.push({fromId:A.from,toId:A.to,kind:P.includes(A.to)||P.includes(A.from)?"corruption":"mutation"});p.evolvability=Math.max(8,p.evolvability-Math.round(E*.45)),p.resiliency=Math.max(8,p.resiliency-Math.round(E*.5)),p.cycleTime=Math.max(8,p.cycleTime-Math.round(E*.35)),(T.kind==="zero_day_cve"||T.kind==="library_break")&&(p.security=Math.max(8,p.security-Math.round(E*.65))),T.kind==="traffic_10x"&&(p.performance=Math.max(8,p.performance-Math.round(E*.6))),T.kind==="org_growth"&&(p.cognitiveBudget=Math.max(8,p.cognitiveBudget-Math.round(E*.55)))}h.push({tick:_+1,waveId:T.id,waveKind:T.kind,summary:C.reason,pulses:y,nodeHealth:{...l},intercepted:d,corrupted:u,dimensions:{...p}})}let g=jl(n.passGoal,r,o,p),v=jl(n.masteryGoal,r,o,p),f=g.length===0&&u===0,m=f&&v.length===0,x=0,M;return f&&!m?(x=4,M={zh:`\u5728 ${n.id} \u4E2D\u91C7\u53D6\u4E86\u6298\u4E2D\u6377\u5F84\uFF08\u672A\u8FBE\u5927\u5E08\u6807\u51C6\uFF09\uFF0C\u5728\u4E3B\u57CE\u7559\u4E0B\u8F7B\u5EA6\u6F14\u5316\u6280\u672F\u503A\u3002`,en:`Shortcut taken in ${n.id} (passed without mastery), adding mild evolutionary debt.`}):m&&t>0&&(x=-6,M={zh:`${n.id} \u4EE5\u5927\u5E08\u6807\u51C6\u5B8C\u6210\u91CD\u6784\uFF0C\u6210\u529F\u6E05\u507F\u5386\u53F2\u6F14\u5316\u503A\uFF01`,en:`Mastery refactor in ${n.id} paid down historical evolutionary debt!`}),{seed:n.seed,before:a,after:p,beforeMetrics:s,afterMetrics:o,frames:h,interceptedCount:d,corruptionEvents:u,violations:g,passed:f,mastery:m,debtDelta:x,debtReason:M}}function Jo(){return{version:1,lang:"zh",viewMode:"3d",musicVolume:.35,sfxVolume:.65,muted:!1,currentScenarioId:"S01",completedScenarios:[],masteredScenarios:[],inspectedFigures:[],inspectedSections:[],persistentDimensions:{evolvability:60,cycleTime:62,resiliency:58,performance:68,security:54,cognitiveBudget:64},debtLedger:[],totalGenerationsSimulated:0}}function Sn(n){return Math.min(30,n.debtLedger.reduce((e,t)=>e+t.severity,0))}function uh(n,e,t){let i=JSON.parse(JSON.stringify(n));i.totalGenerationsSimulated+=t.frames.length,t.passed&&!i.completedScenarios.includes(e.id)&&i.completedScenarios.push(e.id),t.mastery&&!i.masteredScenarios.includes(e.id)&&i.masteredScenarios.push(e.id);let s=(a,r)=>Math.round(a*.45+r*.55);return i.persistentDimensions={evolvability:s(i.persistentDimensions.evolvability,t.after.evolvability),cycleTime:s(i.persistentDimensions.cycleTime,t.after.cycleTime),resiliency:s(i.persistentDimensions.resiliency,t.after.resiliency),performance:s(i.persistentDimensions.performance,t.after.performance),security:s(i.persistentDimensions.security,t.after.security),cognitiveBudget:s(i.persistentDimensions.cognitiveBudget,t.after.cognitiveBudget)},t.debtDelta>0&&t.debtReason?(i.debtLedger=i.debtLedger.filter(a=>a.scenarioId!==e.id),i.debtLedger.push({scenarioId:e.id,severity:t.debtDelta,label:t.debtReason})):t.mastery&&(i.debtLedger=i.debtLedger.filter(a=>a.scenarioId!==e.id),t.debtDelta<0&&i.debtLedger.length>0&&(i.debtLedger[0].severity=Math.max(0,i.debtLedger[0].severity-3),i.debtLedger=i.debtLedger.filter(a=>a.severity>0))),i}function fh(n,e){let t=JSON.parse(JSON.stringify(n));return e?t.debtLedger=t.debtLedger.filter(i=>i.scenarioId!==e):t.debtLedger=[],t.persistentDimensions.evolvability=Math.min(100,t.persistentDimensions.evolvability+8),t.persistentDimensions.cycleTime=Math.min(100,t.persistentDimensions.cycleTime+6),t}function Nu(n,e){if(e.cycles.length===0)return;let t=new Set(e.cycles[0]),i=n.edges.find(s=>s.crisisTarget&&t.has(s.from)&&t.has(s.to)&&s.kind!=="async_event");return i||n.edges.find(s=>t.has(s.from)&&t.has(s.to)&&s.kind!=="async_event")}function Fu(n){let e=new Map(n.nodes.map(t=>[t.id,t]));for(let t of n.archUnitRules)if(!(!t.enabled||t.policy!=="forbid"))for(let i of n.edges){if(i.kind==="async_event"||i.kind==="contract_cdc")continue;let s=e.get(i.from),a=e.get(i.to);if(s&&a&&s.tier===t.sourceTier&&a.tier===t.targetTier&&!s.hasAcl&&!a.hasAcl)return i}}function ku(n){let e=n.nodes.find(c=>c.crisisTarget&&!c.inspected),t=n.edges.find(c=>c.crisisTarget&&!c.inspected);if(!(n.nodes.some(c=>c.crisisTarget)||n.edges.some(c=>c.crisisTarget)))return null;let s=en(n),a="\u6240\u6709\u8B66\u544A\u9879",r="all alert items",o;return e?(a=`\u8B66\u544A\u7EC4\u4EF6\u300C${e.label.zh}\u300D`,r=`flagged component "${e.label.en}"`,o={tab:"workbench",nodeId:e.id}):t&&(a=`\u8B66\u544A\u4F9D\u8D56\u300C${t.from} \u2192 ${t.to}\u300D`,r=`flagged dependency "${t.from} -> ${t.to}"`,o={tab:"workbench",edgeId:t.id}),{id:"step-inspect",done:s,action:{zh:s?"\u5DF2\u5B8C\u6210\u672C\u5173\u67B6\u6784\u95EE\u9898\u8BCA\u65AD":`\u70B9\u51FB ${a} \u5B8C\u6210\u67B6\u6784\u95EE\u9898\u8BCA\u65AD`,en:s?"Architecture diagnosis complete":`Click ${r} to diagnose the issue`},reason:{zh:"\u6F14\u5316\u67B6\u6784\u7B2C\u4E00\u6B65\uFF08Ch7 Step 1\uFF09\uFF1A\u5148\u8BC6\u522B\u53D7\u53D8\u66F4\u51B2\u51FB\u800C\u9000\u5316\u7684\u67B6\u6784\u7EF4\u5EA6\uFF0C\u518D\u9488\u5BF9\u6027\u5730\u6DFB\u52A0\u4FDD\u62A4\u673A\u5236\u3002",en:"Evolutionary Mechanics Step 1 (Ch7): identify which architectural dimension is eroding before adding guardrails."},focus:o}}function Uu(n,e,t){let i=[],s=n.passGoal,a=n.initialCitadel.edges.length>0&&(s.maxCycles===0||t.cycles.length>0);if(s.maxCycles===0||t.cycles.length>0){let r=Nu(e,t);a&&(t.cycles.length>0||n.id==="S01"||n.id==="S02"||n.id==="S03"||n.id==="S06"||n.id==="S22")&&i.push({id:"step-cycles",done:t.cycles.length===0,action:r?{zh:`\u9009\u4E2D\u7EA2\u8272\u5FAA\u73AF\u4F9D\u8D56 ${r.from} \u2192 ${r.to}\uFF0C\u70B9\u51FB\u3010\u79FB\u9664\u8FDD\u89C4\u4F9D\u8D56\u3011`,en:`Select red cyclic dependency ${r.from} -> ${r.to} and click "Remove Dependency"`}:{zh:"\u5DF2\u6D88\u9664\u6240\u6709\u5FAA\u73AF\u4F9D\u8D56\u73AF",en:"All cyclic dependencies eliminated"},reason:{zh:"\u539F\u4E66 Ch2\uFF08Fig 2-2/2-3\uFF09\uFF1A\u5FAA\u73AF\u4F9D\u8D56\u8BA9\u591A\u4E2A\u6A21\u5757\u9501\u6B7B\u6210\u6574\u4F53\uFF0C\u7275\u4E00\u53D1\u800C\u52A8\u5168\u8EAB\uFF0C\u65E0\u6CD5\u5B89\u5168\u589E\u91CF\u53D1\u5E03\u3002",en:"Ch2 (Fig 2-2/2-3): cyclic dependencies fuse modules together so changes cascade unpredictably."},focus:r?{tab:"workbench",edgeId:r.id}:void 0})}if(s.maxArchUnitViolations===0||t.archUnitViolations.length>0){let r=Fu(e);i.push({id:"step-archunit",done:t.archUnitViolations.length===0,action:r?{zh:`\u9009\u4E2D\u8D8A\u5C42\u4F9D\u8D56 ${r.from} \u2192 ${r.to}\uFF0C\u70B9\u51FB\u3010\u79FB\u9664\u8FDD\u89C4\u4F9D\u8D56\u3011\u6D88\u9664 ArchUnit \u8FDD\u89C4\uFF08\u5269\u4F59 ${t.archUnitViolations.length} \u6761\uFF09`,en:`Select illegal dependency ${r.from} -> ${r.to} and click "Remove Dependency" (${t.archUnitViolations.length} left)`}:{zh:"\u6240\u6709 ArchUnit \u5206\u5C42\u4E0E\u5305\u4F9D\u8D56\u89C4\u5219\u5DF2\u901A\u8FC7",en:"All ArchUnit structural rules satisfied"},reason:{zh:"\u539F\u4E66 Ch4\uFF08ArchUnit\uFF09\uFF1A\u628A\u5206\u5C42\u89C4\u8303\u5199\u6210\u81EA\u52A8\u5316\u89C4\u5219\u6D4B\u8BD5\uFF0C\u9632\u6B62 UI \u8D8A\u7EA7\u76F4\u8FDE\u6570\u636E\u5E93\u6216\u5E95\u5C42\u6C61\u67D3\u9886\u57DF\u6838\u5FC3\u3002",en:"Ch4 (ArchUnit): executable layer & package tests prevent shortcut imports from rotting architectural boundaries."},focus:r?{tab:"workbench",edgeId:r.id}:{tab:"sentinels"}})}if(s.maxAvgDistance!==void 0){let r=t.coupling.find(d=>d.zone==="zone_of_pain"),o=t.coupling.find(d=>d.zone==="zone_of_uselessness"),c=r||o,l=t.avgDistance<=s.maxAvgDistance,h={zh:`\u4E3B\u5E8F\u5217\u5E73\u5747\u8DDD\u79BB D=${t.avgDistance} \u5DF2\u8FBE\u6807\uFF08\u2264 ${s.maxAvgDistance}\uFF09`,en:`Avg Main Sequence Distance D=${t.avgDistance} meets target (<= ${s.maxAvgDistance})`};!l&&r?h={zh:`\u9009\u4E2D\u75DB\u82E6\u533A\u8282\u70B9\u300C${r.nodeId}\u300D(D=${r.distance})\uFF0C\u8FDE\u70B9\u3010\u62BD\u79BB\u63A5\u53E3 A +0.15\u3011\u5E76\u3010\u91CD\u6784\u5708\u590D\u6742\u5EA6\u3011`,en:`Select Zone-of-Pain node "${r.nodeId}" (D=${r.distance}) -> click "Extract Interface (A +0.15)" & "Herd Complexity"`}:!l&&o&&(h={zh:`\u9009\u4E2D\u65E0\u7528\u533A\u8282\u70B9\u300C${o.nodeId}\u300D(D=${o.distance})\uFF0C\u8FDE\u70B9\u3010\u843D\u5730\u5B9E\u73B0 A -0.15\u3011\u53BB\u6389\u7A7A\u58F3\u62BD\u8C61`,en:`Select Zone-of-Uselessness node "${o.nodeId}" (D=${o.distance}) -> click "Concrete Impl (A -0.15)"`}),i.push({id:"step-main-seq",done:l,action:h,reason:{zh:"\u539F\u4E66 Ch4\uFF08Fig 4-5/4-6\uFF09\uFF1A\u9AD8\u4F20\u5165\u8026\u5408\u5374\u65E0\u62BD\u8C61\u4F1A\u6389\u8FDB\u201C\u75DB\u82E6\u533A\u201D\u6781\u96BE\u6539\u52A8\uFF1B\u65E0\u4EBA\u4F9D\u8D56\u5374\u8FC7\u5EA6\u62BD\u8C61\u5219\u662F\u201C\u65E0\u7528\u533A\u201D\u3002\u7406\u60F3\u7EC4\u4EF6\u5E94\u9760\u8FD1\u4E3B\u5E8F\u5217\u7EBF A + I = 1\u3002",en:"Ch4 (Fig 4-5/4-6): concrete heavily depended-on code sits in the Zone of Pain; unused abstractions sit in the Zone of Uselessness. Keep D = |A + I - 1| low."},focus:c?{tab:"workbench",nodeId:c.nodeId}:{tab:"metrics"}})}if(s.maxAntipatterns===0||t.activeAntipatterns>0){let r=e.nodes.find(o=>o.antipattern!=="none");i.push({id:"step-antipatterns",done:t.activeAntipatterns===0,action:r?{zh:`\u9009\u4E2D\u5B58\u5728\u53CD\u6A21\u5F0F\u7684\u7EC4\u4EF6\u300C${r.label.zh}\u300D\uFF0C\u70B9\u51FB\u7EA2\u8272\u3010\u6D88\u9664\u53CD\u6A21\u5F0F\u3011\uFF08\u5269\u4F59 ${t.activeAntipatterns} \u5904\uFF09`,en:`Select component "${r.label.en}" and click "Remove Antipattern" (${t.activeAntipatterns} left)`}:{zh:"\u5DF2\u6D88\u9664\u6240\u6709\u67B6\u6784\u53CD\u6A21\u5F0F",en:"All architectural antipatterns removed"},reason:{zh:r?`\u539F\u4E66 Ch8\uFF1A${xn[r.antipattern].zh}\u4F1A\u9501\u6B7B\u6F14\u8FDB\u901A\u9053\u6216\u62D6\u57AE\u6838\u5FC3\u7CFB\u7EDF\u6027\u80FD\uFF0C\u5FC5\u987B\u4E3B\u52A8\u5265\u79BB\u5E76\u7528\u9632\u8150\u5C42/\u4E8B\u4EF6\u540C\u6B65\u66FF\u4EE3\u3002`:"\u539F\u4E66 Ch8\uFF1A\u6E05\u9664\u6280\u672F\u4E0E\u5546\u4E1A\u53CD\u6A21\u5F0F\u53EF\u91CD\u83B7\u67B6\u6784\u53EF\u9006\u6027\u4E0E\u6F14\u8FDB\u81EA\u7531\u3002",en:r?`Ch8: ${xn[r.antipattern].en} locks evolution or overloads core systems; purge it and isolate boundaries.`:"Ch8: removing antipatterns restores reversibility and evolvability."},focus:r?{tab:"workbench",nodeId:r.id}:void 0})}return i}function zu(n,e,t){let i=[],s=n.passGoal,a=e.edges.some(l=>l.kind==="shared_db");if(s.requireExpandContract||s.requireNoSharedDb||a){let h=(!s.requireExpandContract||e.data.expandContractStage===s.requireExpandContract)&&!a,d=e.edges.find(v=>v.kind==="shared_db"),u=n.unlockedTools.includes("data_evolution"),p={zh:"\u5DF2\u5B8C\u6210\u5171\u4EAB\u6570\u636E\u5E93\u89E3\u8026 / Expand-Contract \u8FC1\u79FB",en:"Shared database decoupled via Expand/Contract"};!h&&u?p={zh:"\u5207\u5230\u3010\u6570\u636E & \u7EC4\u7EC7\u3011\u6807\u7B7E\uFF0C\u4F9D\u6B21\u70B9\u51FB EXPAND \u2192 MIGRATE \u2192 CONTRACT \u5B8C\u6210\u96F6\u505C\u673A\u8FC1\u79FB\uFF08\u6216\u9009 Data Mesh\uFF09",en:'Open "Data & Org" tab and step EXPAND -> MIGRATE -> CONTRACT (or pick Data Mesh) to decouple the shared DB'}:h||(p={zh:`\u9009\u4E2D\u5171\u4EAB\u5E93\u8FDE\u7EBF ${d?.from??""} \u2192 ${d?.to??""}\uFF0C\u70B9\u51FB\u3010\u6539\u4E3A\u5F02\u6B65\u4E8B\u4EF6\u3011`,en:`Select shared_db link ${d?.from??""} -> ${d?.to??""} and click "Switch to Async Event"`});let g;u?g={tab:"data_org"}:d&&(g={tab:"workbench",edgeId:d.id}),i.push({id:"step-data-ec",done:h,action:p,reason:{zh:"\u539F\u4E66 Ch5\u20136\uFF08Fig 5-9, 6-2/6-3\uFF09\uFF1A\u5171\u4EAB\u6570\u636E\u5E93\u4F1A\u628A\u6240\u6709\u8FDE\u63A5\u670D\u52A1\u5F3A\u884C\u9501\u6210 1 \u4E2A\u67B6\u6784\u91CF\u5B50\uFF1BExpand/Contract \u8BA9\u65B0\u65E7\u8868\u5E76\u5B58\u8FC7\u6E21\uFF0C\u5B9E\u73B0\u96F6\u505C\u673A\u62C6\u5E93\uFF01",en:"Ch5\u20136 (Fig 5-9, 6-2/6-3): a shared DB collapses services into 1 quantum; Expand/Contract allows zero-downtime schema migration."},focus:g})}if((s.requireZero2PC||e.data.hasTwoPhaseCommit)&&i.push({id:"step-2pc",done:!e.data.hasTwoPhaseCommit,action:e.data.hasTwoPhaseCommit?{zh:"\u5728\u3010\u6570\u636E & \u7EC4\u7EC7\u3011\u52FE\u9009\u3010\u79FB\u9664\u4E24\u9636\u6BB5\u63D0\u4EA4\u9501\uFF08Zero 2PC\uFF09\u3011",en:'In "Data & Org", check "Eliminate Two-Phase Commit (2PC)"'}:{zh:"\u5DF2\u79FB\u9664 2PC \u5206\u5E03\u5F0F\u4E8B\u52A1\u9501",en:"Two-Phase Commit (2PC) removed"},reason:{zh:"\u539F\u4E66 Ch6\uFF1A2PC \u8DE8\u5E93\u9501\u4F1A\u5236\u9020\u5F3A\u65F6\u5E8F\u540C\u6B65\u8026\u5408\uFF0C\u4EFB\u4E00\u8282\u70B9\u6296\u52A8\u5373\u5168\u7EBF\u963B\u585E\uFF0C\u6539\u7528\u6700\u7EC8\u4E00\u81F4\u7684\u4E8B\u4EF6\u540C\u6B65\u66F4\u6709\u97E7\u6027\u3002",en:"Ch6: distributed 2PC locks couple availability and kill throughput; prefer asynchronous eventual consistency."},focus:{tab:"data_org"}}),(s.requireNoTriggers||e.data.hasTriggersOrStoredProcs)&&i.push({id:"step-triggers",done:!e.data.hasTriggersOrStoredProcs,action:e.data.hasTriggersOrStoredProcs?{zh:"\u5728\u3010\u6570\u636E & \u7EC4\u7EC7\u3011\u52FE\u9009\u3010\u5265\u79BB\u89E6\u53D1\u5668\u4E0E\u5B58\u50A8\u8FC7\u7A0B\u3011\u3001\u3010\u4E8B\u4EF6\u9A71\u52A8\u53C2\u7167\u5B8C\u6574\u6027\u3011\u4E0E\u3010\u591A\u6A21\u975E\u5173\u7CFB\u5B58\u50A8\u3011",en:'In "Data & Org", extract triggers/stored procs, enable Event RI FF & Polyglot Nonrelational storage'}:{zh:"\u5DF2\u5265\u79BB\u89E6\u53D1\u5668/\u5B58\u50A8\u8FC7\u7A0B\u5E76\u542F\u7528\u4E8B\u4EF6\u5B8C\u6574\u6027",en:"Triggers & stored procs extracted"},reason:{zh:"\u539F\u4E66 Ch6\uFF1A\u628A\u9690\u85CF\u5728\u6570\u636E\u5E93\u91CC\u7684\u89E6\u53D1\u5668\u4E0E\u5916\u952E\u8FC1\u79FB\u5230\u670D\u52A1\u4E0E\u9002\u5E94\u5EA6\u51FD\u6570\u4E2D\uFF0C\u7CFB\u7EDF\u624D\u80FD\u8131\u79BB\u5355\u4E00\u5173\u7CFB\u5E93\u6F14\u8FDB\u5230\u591A\u6A21\u5B58\u50A8\u3002",en:"Ch6: extracting hidden DB triggers & native constraints into services + fitness functions unlocks polyglot persistence."},focus:{tab:"data_org"}}),s.minQuanta!==void 0){let l=t.quantumCount>=s.minQuanta,h=e.nodes.find(d=>d.layer==="mid"&&d.kind==="monolith")||e.nodes.find(d=>d.layer==="mid"&&d.quantumId==="q1");i.push({id:"step-quanta",done:l,action:l?{zh:`\u72EC\u7ACB\u67B6\u6784\u91CF\u5B50\u6570\u5DF2\u8FBE ${t.quantumCount}\uFF08\u2265 ${s.minQuanta}\uFF09`,en:`Architectural Quanta reached ${t.quantumCount} (>= ${s.minQuanta})`}:{zh:`\u9009\u4E2D\u4E2D\u5C42\u670D\u52A1\u300C${h?.label.zh??"\u5355\u4F53\u8282\u70B9"}\u300D\uFF0C\u70B9\u51FB\u3010\u62C6\u5206\u72EC\u7ACB\u67B6\u6784\u91CF\u5B50\u3011\uFF08\u5F53\u524D ${t.quantumCount}/${s.minQuanta}\uFF09`,en:`Select "${h?.label.en??"node"}" and click "Split Independent Quantum" (now ${t.quantumCount}/${s.minQuanta})`},reason:{zh:"\u539F\u4E66 Ch5\uFF08Fig 5-2~5-14\uFF09\uFF1A\u6BCF\u4E2A\u72EC\u7ACB\u67B6\u6784\u91CF\u5B50\u53EF\u5355\u72EC\u90E8\u7F72\u3001\u72EC\u7ACB\u6269\u7F29\u4E0E\u9694\u79BB\u67B6\u6784\u7279\u6027\uFF0C\u662F\u6F14\u5316\u901F\u5EA6\u7684\u6838\u5FC3\u7ED3\u6784\u6760\u6746\u3002",en:"Ch5 (Fig 5-2..5-14): independent Architectural Quanta deploy and scale autonomously without cross-system blast radius."},focus:h?{tab:"workbench",nodeId:h.id}:void 0})}let r=e.edges.some(l=>l.kind==="sync_rpc"||l.kind==="contract_strict");if(n.stressWaves.some(l=>l.kind==="traffic_10x"||l.kind==="rating_v2_rollout"||l.kind==="feature_mutation")&&r&&(n.id==="S04"||n.id==="S05"||n.id==="S08"||n.id==="S10"||n.id==="S12"||n.id==="S15"||n.id==="S16")){let l=e.edges.find(h=>h.kind==="sync_rpc"||h.kind==="contract_strict");i.push({id:"step-loosen-edges",done:!l,action:l?{zh:`\u9009\u4E2D\u7D27\u8026\u5408\u8FDE\u7EBF ${l.from} \u2192 ${l.to}\uFF0C\u70B9\u51FB\u3010\u6539\u4E3A\u5F02\u6B65\u4E8B\u4EF6\u3011\u6216\u3010\u6539\u4E3A CDC \u6D88\u8D39\u8005\u9A71\u52A8\u5951\u7EA6\u3011`,en:`Select tight link ${l.from} -> ${l.to} -> switch to Async Event or CDC Contract`}:{zh:"\u7D27\u8026\u5408\u8C03\u7528\u5DF2\u8F6C\u4E3A\u5F02\u6B65/CDC \u5951\u7EA6",en:"Tight links converted to Async / CDC"},reason:{zh:"\u539F\u4E66 Ch3 & Ch5\uFF08Fig 5-1, 5-10~5-13\uFF09\uFF1A\u540C\u6B65\u963B\u585E\u4E0E\u4E25\u683C\u5951\u7EA6\u4F1A\u653E\u5927\u6545\u969C\u4F20\u5BFC\u548C\u540C\u751F\u6027\u6210\u672C\uFF1B\u5BBD\u677E CDC \u5951\u7EA6\u4E0E\u5F02\u6B65\u4E8B\u4EF6\u663E\u8457\u63D0\u5347\u97E7\u6027\u4E0E\u53EF\u6F14\u5316\u6027\u3002",en:"Ch3 & Ch5 (Fig 5-1, 5-10..5-13): sync RPC and strict contracts amplify failures and connascence; CDC & async events isolate change."},focus:l?{tab:"workbench",edgeId:l.id}:void 0})}if(n.stressWaves.some(l=>l.kind==="library_break"||l.kind==="vendor_lockin")&&n.unlockedTools.includes("guidelines_acl")){let l=e.nodes.some(d=>d.hasAcl),h=e.nodes.find(d=>d.kind==="cots"||d.kind==="legacy")||e.nodes.find(d=>d.layer==="mid");i.push({id:"step-acl",done:l,action:l?{zh:"\u5DF2\u4E3A\u5916\u90E8\u4F9D\u8D56\u6DFB\u52A0\u9632\u8150\u5C42\uFF08ACL\uFF09",en:"Anticorruption Layer (ACL) active"}:{zh:`\u9009\u4E2D\u5916\u90E8/\u9057\u7559\u7EC4\u4EF6\u300C${h?.label.zh??"\u5916\u90E8\u7EC4\u4EF6"}\u300D\uFF0C\u70B9\u51FB\u3010\u9632\u8150\u5C42 (ACL)\u3011`,en:`Select "${h?.label.en??"external component"}" and enable "Anticorruption Layer (ACL)"`},reason:{zh:"\u539F\u4E66 Ch7\uFF1A\u91CD\u578B\u6846\u67B6\u3001COTS \u4E0E\u7B2C\u4E09\u65B9\u5546\u738B\u7684\u5347\u7EA7\u4E0D\u53D7\u4F60\u63A7\u5236\uFF0C\u9632\u8150\u5C42\u628A\u5916\u90E8\u6A21\u578B\u7FFB\u8BD1\u5728\u8FB9\u754C\u4E4B\u5916\uFF0C\u5B88\u4F4F\u9886\u57DF\u6838\u5FC3\u7EAF\u51C0\u3002",en:"Ch7: Anticorruption Layers insulate core domain logic from breaking upgrades in invasive frameworks, COTS, or vendors."},focus:h?{tab:"workbench",nodeId:h.id}:void 0})}return i}function Ou(n,e){let t=[],i=n.passGoal,s=e.sentinels.find(l=>l.enabled&&l.invocation==="manual");s&&t.push({id:"step-automate-sen",done:!1,action:{zh:`\u5728\u3010\u9002\u5E94\u5EA6\u51FD\u6570\u3011\u4E2D\u627E\u5230\u300C${hi[s.kind].name.zh}\u300D\uFF0C\u70B9\u51FB\u9EC4\u8272\u3010\u26A0 \u624B\u52A8 (\u6539\u4E3A\u81EA\u52A8)\u3011`,en:`In "Fitness Functions", switch "${hi[s.kind].name.en}" from Manual to Automated`},reason:{zh:"\u539F\u4E66 Ch2 & Ch8\uFF1A\u4EBA\u5DE5\u624B\u52A8\u68C0\u67E5\u4F1A\u4E25\u91CD\u62D6\u6162\u53D1\u5E03\u901F\u5EA6\uFF08Cycle Time\uFF09\u5E76\u6ECB\u751F\u79EF\u538B\uFF1B\u80FD\u673A\u5668\u81EA\u52A8\u8DD1\u7684\u95E8\u7981\u52A1\u5FC5\u63A5\u5165\u6D41\u6C34\u7EBF\u3002",en:"Ch2 & Ch8: manual checks crush release speed and breed bottlenecks; automate repeatable checks into CI/CD."},focus:{tab:"sentinels",sentinelKind:s.kind}});let a=Array.from(new Set([...i.requireSentinels||[],...n.recommendedSentinels.slice(0,2)])),r=a.filter(l=>!He(e,l));if(a.length>0){let l=r[0],h={zh:"\u672C\u5173\u6838\u5FC3\u9002\u5E94\u5EA6\u51FD\u6570\u5DF2\u5168\u90E8\u542F\u7528",en:"All key fitness functions enabled"},d={zh:"\u539F\u4E66 Ch2\uFF1A\u5BA2\u89C2\u3001\u81EA\u52A8\u7684\u9002\u5E94\u5EA6\u51FD\u6570\u5145\u5F53\u67B6\u6784\u62A4\u680F\uFF0C\u786E\u4FDD\u7CFB\u7EDF\u5728\u6F14\u8FDB\u4E2D\u4E0D\u504F\u79BB\u6838\u5FC3\u7279\u6027\u3002",en:"Ch2: objective automated fitness functions guard critical characteristics as the system evolves."};if(l){let u=r.length>1?`\uFF08\u8FD8\u9700 ${r.length} \u4E2A\uFF09`:"",p=r.length>1?` (${r.length} needed)`:"";h={zh:`\u5207\u6362\u5230\u3010\u9002\u5E94\u5EA6\u51FD\u6570\u3011\u6807\u7B7E\uFF0C\u70B9\u51FB\u542F\u7528\u300C${hi[l].name.zh}\u300D${u}`,en:`Open "Fitness Functions" tab and enable "${hi[l].name.en}"${p}`},d={zh:`\u4E3A\u4EC0\u4E48\u9700\u8981\u5B83\uFF1A${hi[l].desc.zh}\u3002`,en:`Why: ${hi[l].desc.en}.`}}t.push({id:"step-sentinels",done:r.length===0,action:h,reason:d,focus:{tab:"sentinels",sentinelKind:l}})}if((i.requireGovernanceMode==="just_enough_checklist"||e.pipeline.governanceMode==="manual_board"||!e.pipeline.fanOutParallel&&n.stressWaves.some(l=>l.kind==="deploy_flood_60x"||l.kind==="rating_v2_rollout"||l.kind==="zero_day_cve"))&&n.unlockedTools.includes("pipeline")){let l=e.pipeline.governanceMode==="just_enough_checklist"&&e.pipeline.fanOutParallel;t.push({id:"step-pipeline",done:l,action:l?{zh:"\u5DF2\u542F\u7528\u5E76\u884C\u6247\u51FA\u6D41\u6C34\u7EBF\u4E0E\u201C\u6070\u5230\u597D\u5904\u201D\u7684\u81EA\u52A8\u5316\u6CBB\u7406",en:"Parallel Fan-Out & Checklist Governance active"}:{zh:"\u5728\u3010\u67B6\u6784\u7F16\u8F91\u3011\u4E0B\u65B9\u6D41\u6C34\u7EBF\u533A\uFF1A\u52FE\u9009\u3010\u5E76\u884C\u6247\u51FA\u6D41\u6C34\u7EBF\u3011\uFF0C\u5E76\u5C06\u6CBB\u7406\u6A21\u5F0F\u6539\u4E3A\u3010\u6070\u5230\u597D\u5904\u7684\u81EA\u52A8\u5316\u6E05\u5355\u3011",en:'In "Architecture" Pipeline section: enable "Parallel Fan-Out" and set Governance to "Just Enough Automated Checklist"'},reason:{zh:"\u539F\u4E66 Ch3\u20134 & Ch8\uFF1A\u4EBA\u5DE5\u8BC4\u5BA1\u59D4\u5458\u4F1A\u4F1A\u8BA9\u53D1\u5E03\u5468\u671F\u66B4\u8DCC\uFF1B\u5E76\u884C\u6247\u51FA\u6D41\u6C34\u7EBF + \u8F7B\u91CF\u5316\u81EA\u52A8\u6E05\u5355\u80FD\u540C\u65F6\u517C\u987E\u5408\u89C4\u4E0E\u9AD8\u9891\u4EA4\u4ED8\uFF08\u5982\u65E5\u5747 60 \u6B21\u90E8\u7F72\uFF09\u3002",en:"Ch3\u20134 & Ch8: manual boards kill release velocity; parallel fan-out + lightweight automated checklists sustain compliance even at 60 deploys/day."},focus:{tab:"workbench"}})}if((i.requireCrossFunctional||i.requireProductBudget||n.stressWaves.some(l=>l.kind==="org_growth"||l.kind==="ultimate_storm"))&&n.unlockedTools.includes("conway_org")){let l=e.org.teamMode==="cross_functional_capabilities"&&e.org.teamSize<=9&&e.org.budgetMode==="product_continuous";t.push({id:"step-conway",done:l,action:l?{zh:"\u5DF2\u5B8C\u6210\u9006\u5EB7\u5A01\u8DE8\u804C\u80FD\u56E2\u961F\u3001\u4E24\u5F20\u62AB\u8428\u89C4\u6A21\u4E0E\u4EA7\u54C1\u5236\u9884\u7B97\u914D\u7F6E",en:"Inverse Conway teams, Two-Pizza sizing & Product budget aligned"}:{zh:"\u5207\u5230\u3010\u6570\u636E & \u7EC4\u7EC7\u3011\u6807\u7B7E\uFF1A\u56E2\u961F\u6539\u4E3A\u3010\u8DE8\u804C\u80FD\u4E1A\u52A1\u80FD\u529B\u56E2\u961F\u3011\u3001\u4EBA\u6570\u8C03\u81F3 \u2264 9 \u4EBA\u3001CFO \u9884\u7B97\u6539\u4E3A\u3010\u6301\u7EED\u4EA7\u54C1\u5236\u3011\u5E76\u5F00\u542F\u5B9E\u9A8C\u6587\u5316",en:'Open "Data & Org": switch to Cross-Functional Teams, set Team Size <= 9, switch CFO to Continuous Product & enable Experimentation'},reason:{zh:"\u539F\u4E66 Ch9\uFF08Fig 9-1~9-5\uFF09\uFF1A\u5EB7\u5A01\u5B9A\u5F8B\u6307\u51FA\u67B6\u6784\u5FC5\u5C06\u955C\u50CF\u7EC4\u7EC7\u6C9F\u901A\u7ED3\u6784\uFF1B\u8DE8\u804C\u80FD\u4E24\u5F20\u62AB\u8428\u5C0F\u961F + \u6301\u7EED\u4EA7\u54C1\u5236\u9884\u7B97\u8BA9\u56E2\u961F\u8FB9\u754C\u4E0E\u67B6\u6784\u91CF\u5B50\u540C\u9891\u3002",en:"Ch9 (Fig 9-1..9-5): Conway's Law mirrors org charts in code; small cross-functional product squads align human communication with independent quanta."},focus:{tab:"data_org"}})}return t}function Ko(n,e,t){let i=[],s=ku(e);s&&i.push(s),i.push(...Uu(n,e,t)),i.push(...zu(n,e,t)),i.push(...Ou(n,e));let a=i.filter(o=>o.done).length,r=i.find(o=>!o.done)||null;return{completedCount:a,totalCount:i.length,steps:i,nextStep:r,readyToSimulate:r===null}}function ph(n,e,t){let i=[],s=[];n.antipattern!=="none"&&(i.push(`\u5B58\u5728\u300C${xn[n.antipattern].zh}\u300D\u2192 \u70B9\u51FB\u4E0B\u65B9\u7EA2\u8272\u3010\u6D88\u9664\u53CD\u6A21\u5F0F\u3011\u6062\u590D\u53EF\u6F14\u5316\u6027\u3002`),s.push(`Has ${xn[n.antipattern].en} -> click "Remove Antipattern" below.`)),t.cycles.some(o=>o.includes(n.id))&&(i.push("\u6B63\u5904\u4E8E\u7EA2\u8272\u5FAA\u73AF\u4F9D\u8D56\u73AF\u4E2D \u2192 \u70B9\u51FB\u76F8\u8FDE\u7684\u7EA2\u8272\u4F9D\u8D56\u8FDE\u7EBF\u5E76\u9009\u62E9\u3010\u79FB\u9664\u8FDD\u89C4\u4F9D\u8D56\u3011\u6253\u7834\u95ED\u73AF\u3002"),s.push("Trapped in a cyclic dependency -> click a red dependency link and choose 'Remove Dependency'."));let r=t.coupling.find(o=>o.nodeId===n.id);return r?.zone==="zone_of_pain"?(i.push(`\u6DF1\u9677\u201C\u75DB\u82E6\u533A\u201D\uFF08Ca=${r.ca} \u88AB\u591A\u65B9\u4F9D\u8D56\uFF0C\u62BD\u8C61\u5EA6 A=${r.abstractness} \u8FC7\u4F4E\uFF09\u2192 \u8FDE\u70B9\u3010\u62BD\u79BB\u62BD\u8C61\u63A5\u53E3 A +0.15\u3011\u56DE\u5230\u4E3B\u5E8F\u5217\u3002`),s.push(`Zone of Pain (Ca=${r.ca}, low A=${r.abstractness}) -> click "Extract Interface (A +0.15)" to reach Main Sequence.`)):r?.zone==="zone_of_uselessness"&&(i.push(`\u6F02\u6D6E\u5728\u201C\u65E0\u7528\u533A\u201D\uFF08\u62BD\u8C61\u5EA6 A=${r.abstractness} \u8FC7\u9AD8\u4E14\u7F3A\u5C11\u590D\u7528\uFF09\u2192 \u8FDE\u70B9\u3010\u51CF\u5C11\u8FC7\u5EA6\u62BD\u8C61 A -0.15\u3011\u56DE\u5230\u4E3B\u5E8F\u5217\u3002`),s.push(`Zone of Uselessness (A=${r.abstractness}) -> click "Concrete Impl (A -0.15)" to trim unused abstraction.`)),n.cyclomaticComplexity>20&&(i.push(`\u5708\u590D\u6742\u5EA6 CC=${n.cyclomaticComplexity} \u504F\u9AD8 \u2192 \u70B9\u51FB\u3010\u964D\u4F4E\u5708\u590D\u6742\u5EA6 (-8)\u3011\u964D\u4F4E\u7F3A\u9677\u98CE\u9669\u3002`),s.push(`High Cyclomatic Complexity (CC=${n.cyclomaticComplexity}) -> click "Herd Complexity (-8)".`)),n.layer==="root"&&e.edges.some(o=>o.kind==="shared_db"&&(o.from===n.id||o.to===n.id))&&(i.push("\u5171\u4EAB\u6570\u636E\u5E93\u628A\u591A\u4E2A\u670D\u52A1\u8026\u5408\u4E3A 1 \u4E2A\u67B6\u6784\u91CF\u5B50 \u2192 \u524D\u5F80\u3010\u6570\u636E & \u7EC4\u7EC7\u3011\u6309 Expand \u2192 Migrate \u2192 Contract \u96F6\u505C\u673A\u8FC1\u79FB\u3002"),s.push('Shared database fuses services into 1 quantum -> step Expand -> Migrate -> Contract in "Data & Org".')),i.length>0?{zh:`\u67B6\u6784\u8BCA\u65AD\uFF1A${i.join(" ")}`,en:`Diagnosis: ${s.join(" ")}`}:n.kind==="monolith"?{zh:"\u63D0\u793A\uFF1A\u5355\u4F53\u67B6\u6784\u9650\u5236\u4E86\u72EC\u7ACB\u90E8\u7F72\u901F\u5EA6\u3002\u89E3\u9501\u91CF\u5B50\u5DE5\u5177\u540E\u53EF\u70B9\u51FB\u3010\u62C6\u5206\u72EC\u7ACB\u67B6\u6784\u91CF\u5B50\u3011\u5C06\u5176\u89E3\u8026\u4E3A\u72EC\u7ACB\u670D\u52A1\u3002",en:'Tip: Monolith limits independent deployment. Use "Split Independent Quantum" once unlocked to evolve autonomy.'}:(n.kind==="cots"||n.kind==="legacy")&&!n.hasAcl?{zh:"\u63D0\u793A\uFF1A\u5916\u90E8 COTS / \u9057\u7559\u6846\u67B6\u53EF\u80FD\u7A81\u53D1\u7834\u574F\u6027\u53D8\u66F4\uFF0C\u5EFA\u8BAE\u70B9\u51FB\u3010\u9632\u8150\u5C42 (ACL)\u3011\u9694\u79BB\u5916\u90E8\u4F9D\u8D56\u3002",en:'Tip: External COTS / legacy stacks can break unexpectedly \u2014 wrap with "Anticorruption Layer (ACL)".'}:{zh:"\u72B6\u6001\u826F\u597D\uFF01\u8BE5\u7EC4\u4EF6\u8026\u5408\u5065\u5EB7\uFF0C\u53EF\u6309\u9700\u914D\u7F6E Sidecar \u8FB9\u8F66\u6A21\u5F0F\u6216\u7EE7\u7EED\u68C0\u67E5\u5176\u4ED6\u8B66\u544A\u9879\u3002",en:"Healthy component! Optionally add Sidecar/Mesh operational decoupling or inspect remaining alert items."}}function mh(n,e){return n.kind!=="async_event"&&e.cycles.some(i=>i.includes(n.from)&&i.includes(n.to))?{zh:"\u67B6\u6784\u8BCA\u65AD\uFF1A\u8FD9\u6761\u7EA2\u8272\u8FDE\u7EBF\u6784\u6210\u4E86\u5FAA\u73AF\u4F9D\u8D56\u73AF\uFF01\u70B9\u51FB\u3010\u79FB\u9664\u8FDD\u89C4\u4F9D\u8D56\u3011\u6216\u3010\u6539\u4E3A\u5F02\u6B65\u4E8B\u4EF6\u3011\u5373\u53EF\u7ACB\u5373\u7834\u73AF\u3002",en:'Diagnosis: this edge forms a dependency cycle! Click "Remove Dependency" or "Switch to Async Event" to break it.'}:n.kind==="shared_db"?{zh:"\u67B6\u6784\u8BCA\u65AD\uFF1A\u5171\u4EAB\u6570\u636E\u5E93\u96C6\u6210\u5C5E\u4E8E\u6781\u5F3A\u9759\u6001\u8026\u5408\uFF0C\u5BFC\u81F4\u591A\u4E2A\u670D\u52A1\u65E0\u6CD5\u72EC\u7ACB\u6F14\u8FDB Schema\u3002\u70B9\u51FB\u3010\u6539\u4E3A\u5F02\u6B65\u4E8B\u4EF6\u3011\u6216\u5728\u3010\u6570\u636E & \u7EC4\u7EC7\u3011\u5B8C\u6210 Expand/Contract \u8FC1\u79FB\uFF01",en:'Diagnosis: shared_db creates severe static coupling. Switch to "Async Event" or run Expand -> Migrate -> Contract in "Data & Org"!'}:n.kind==="contract_strict"?{zh:"\u63D0\u793A\uFF1A\u4E25\u683C\u50F5\u5316\u5951\u7EA6\u4F1A\u8BA9\u63A5\u53E3\u5FAE\u8C03\u51FB\u7A7F\u6240\u6709\u6D88\u8D39\u65B9\u3002\u70B9\u51FB\u3010\u6539\u4E3A CDC \u6D88\u8D39\u8005\u9A71\u52A8\u5951\u7EA6\u3011\u4FDD\u969C\u5E73\u6ED1\u6F14\u8FDB\uFF01",en:'Tip: Strict contracts break consumers on minor changes. Click "Switch to CDC Contract" for safe evolution!'}:n.kind==="sync_rpc"?{zh:"\u63D0\u793A\uFF1A\u540C\u6B65\u8C03\u7528\u4F1A\u4E32\u8054\u5EF6\u8FDF\u4E0E\u6545\u969C\uFF08\u52A8\u6001\u91CF\u5B50\u8026\u5408\uFF09\u3002\u70B9\u51FB\u3010\u6539\u4E3A\u5F02\u6B65\u4E8B\u4EF6\u3011\u53EF\u663E\u8457\u63D0\u5347\u97E7\u6027\u4E0E 10\xD7 \u6D41\u91CF\u6297\u538B\u80FD\u529B\u3002",en:'Tip: Synchronous RPC chains latency and failures. Click "Switch to Async Event" to boost resiliency & 10x burst survival.'}:{zh:"\u826F\u6027\u8FDE\u63A5\uFF01\u4F4E\u5F3A\u5EA6\u540C\u751F\u6027\u4E0E\u677E\u6563\u5951\u7EA6\u5141\u8BB8\u4E24\u7AEF\u670D\u52A1\u6309\u5404\u81EA\u8282\u594F\u72EC\u7ACB\u6F14\u5316\u3002",en:"Healthy loose coupling! Low connascence allows both services to evolve independently."}}var Qo="evo_citadel_v1",On="kv",gh="save_data";var Jy=16*1024*1024;function yh(){return typeof indexedDB>"u"?Promise.resolve(null):new Promise(n=>{try{let e=indexedDB.open(Qo,1);e.onupgradeneeded=()=>{let t=e.result;t.objectStoreNames.contains(On)||t.createObjectStore(On)},e.onsuccess=()=>n(e.result),e.onerror=()=>n(null)}catch{n(null)}})}async function Bu(n){let e=await yh();if(!e)try{let t=localStorage.getItem(`${Qo}:${n}`);return t?JSON.parse(t):null}catch{return null}return new Promise(t=>{try{let s=e.transaction(On,"readonly").objectStore(On).get(n);s.onsuccess=()=>t(s.result??null),s.onerror=()=>t(null)}catch{t(null)}})}async function Gu(n,e){let t=await yh();if(!t){try{localStorage.setItem(`${Qo}:${n}`,JSON.stringify(e))}catch{}return}await new Promise(i=>{try{let s=t.transaction(On,"readwrite");s.objectStore(On).put(e,n),s.oncomplete=()=>i(),s.onerror=()=>i()}catch{i()}})}async function vh(){let n=Jo(),e=await Bu(gh);return e?{...n,...e,persistentDimensions:{...n.persistentDimensions,...e.persistentDimensions||{}},completedScenarios:Array.isArray(e.completedScenarios)?e.completedScenarios:[],masteredScenarios:Array.isArray(e.masteredScenarios)?e.masteredScenarios:[],inspectedFigures:Array.isArray(e.inspectedFigures)?e.inspectedFigures:[],inspectedSections:Array.isArray(e.inspectedSections)?e.inspectedSections:[],debtLedger:Array.isArray(e.debtLedger)?e.debtLedger:[]}:n}async function Mi(n){await Gu(gh,n)}function jo(n){return JSON.stringify(n,null,2)}function xh(n){try{let e=JSON.parse(n);if(!e||typeof e!="object")return null;let t=Jo();return{...t,...e,persistentDimensions:{...t.persistentDimensions,...e.persistentDimensions||{}},completedScenarios:Array.isArray(e.completedScenarios)?e.completedScenarios:[],masteredScenarios:Array.isArray(e.masteredScenarios)?e.masteredScenarios:[],inspectedFigures:Array.isArray(e.inspectedFigures)?e.inspectedFigures:[],inspectedSections:Array.isArray(e.inspectedSections)?e.inspectedSections:[],debtLedger:Array.isArray(e.debtLedger)?e.debtLedger:[]}}catch{return null}}var we={deepSea:398881,reefPanel:861751,coralPearl:15784392,coralService:4973505,coralMonolith:14256748,coralGateway:6797567,coralUi:10983935,rootDb:15114565,rootDataMesh:4645119,cotsShell:12754544,legacyStone:9150128,sacrificialSprout:13039245,sentinelEmerald:4125349,sentinelOff:3889257,crisisAmber:16757575,dangerCrimson:16731501,aclGold:16765286,sidecarCyan:8321535,teamColors:[4973505,6797567,16757575,13079274,10416154,16741775]};function La(n){switch(n){case"monolith":return we.coralMonolith;case"service":return we.coralService;case"ui":return we.coralUi;case"gateway":return we.coralGateway;case"database":return we.rootDb;case"data_product":return we.rootDataMesh;case"cots":return we.cotsShell;case"legacy":return we.legacyStone;case"sacrificial":return we.sacrificialSprout}}function Na(n){switch(n){case"async_event":return we.sentinelEmerald;case"contract_cdc":return we.sidecarCyan;case"mesh_link":return 8454107;case"sync_rpc":return we.crisisAmber;case"contract_strict":return 16747586;case"shared_db":return we.dangerCrimson;case"import":return 9812177}}function Fa(n){let e=0;for(let t=0;t<n.length;t+=1)e=e*31+n.charCodeAt(t)>>>0;return we.teamColors[e%we.teamColors.length]}function Gt(n){return`#${n.toString(16).padStart(6,"0")}`}function Vt(n,e){let t=n>>16&255,i=n>>8&255,s=n&255;return`rgba(${t},${i},${s},${e})`}var ka=class{constructor(e){this.mode="2d";this.container=null;this.canvas=null;this.ctx=null;this.state=null;this.plankton=[];this.hits=[];this.hoveredId=null;this.rafId=0;this.elapsed=0;this.lastTime=0;this.width=900;this.height=560;this.boundPointerDown=null;this.boundPointerMove=null;this.callbacks=e}async mount(e){this.container=e,e.replaceChildren();let t=document.createElement("canvas");t.style.width="100%",t.style.height="100%",t.style.display="block",e.appendChild(t);let i=t.getContext("2d");if(!i)return!1;this.canvas=t,this.ctx=i,this.initPlankton(),this.resize(),this.boundPointerDown=a=>{let r=this.pickAt(a);r?r.kind==="node"?this.callbacks.onSelectNode(r.id):this.callbacks.onSelectEdge(r.id):this.callbacks.onClearSelection()},this.boundPointerMove=a=>{let r=this.pickAt(a);this.hoveredId=r?r.id:null,this.canvas&&(this.canvas.style.cursor=r?"pointer":"default")},t.addEventListener("pointerdown",this.boundPointerDown),t.addEventListener("pointermove",this.boundPointerMove),this.lastTime=performance.now();let s=a=>{this.rafId=requestAnimationFrame(s);let r=Math.min(.05,(a-this.lastTime)/1e3);this.lastTime=a,this.elapsed+=r,this.draw()};return this.rafId=requestAnimationFrame(s),!0}initPlankton(){this.plankton=[];for(let e=0;e<46;e+=1)this.plankton.push({x:e*197%1e3/1e3,y:e*353%1e3/1e3,r:1.2+e%4*.7,vx:(e%7-3)*.004||.003,vy:-.005-e%5*.002,alpha:.16+e%5*.07})}update(e){this.state=e}resize(){if(!this.container||!this.canvas||!this.ctx)return;let e=Math.min(window.devicePixelRatio||1,2);this.width=Math.max(320,this.container.clientWidth||900),this.height=Math.max(240,this.container.clientHeight||560),this.canvas.width=Math.round(this.width*e),this.canvas.height=Math.round(this.height*e),this.ctx.setTransform(e,0,0,e,0,0)}toScreen(e){let t=this.width*.5,i=this.height*.56,s=Math.min(this.width*.36,340),a=Math.min(this.height*.31,210);return{x:t+e.x*s,y:i+e.z*a}}pickAt(e){if(!this.canvas)return null;let t=this.canvas.getBoundingClientRect(),i=e.clientX-t.left,s=e.clientY-t.top;for(let a=this.hits.length-1;a>=0;a-=1){let r=this.hits[a];if(Math.hypot(i-r.x,s-r.y)<=r.r)return r}return null}drawPolygon(e,t,i,s,a,r=0,o=1){e.beginPath();for(let c=0;c<a;c+=1){let l=Math.PI*2/a*c+r,h=t+Math.cos(l)*s,d=i+Math.sin(l)*s*o;c===0?e.moveTo(h,d):e.lineTo(h,d)}e.closePath()}draw(){let e=this.ctx,t=this.state;if(!e||!t)return;let i=this.width,s=this.height;this.hits=[];let a=e.createRadialGradient(i*.5,s*.52,24,i*.5,s*.52,Math.max(i,s)*.65);a.addColorStop(0,"#0e3348"),a.addColorStop(.55,"#082030"),a.addColorStop(1,"#04111a"),e.fillStyle=a,e.fillRect(0,0,i,s),e.save(),e.strokeStyle="rgba(82, 184, 212, 0.14)",e.lineWidth=1;let r=i*.5,o=s*.56;for(let v of[.18,.3,.42])e.beginPath(),e.arc(r,o,Math.min(i,s)*v,0,Math.PI*2),e.stroke();e.fillStyle="rgba(142, 216, 232, 0.42)",e.font="600 10px ui-monospace, monospace",e.textAlign="left",e.fillText(t.lang==="zh"?"\u25B2 \u6CBB\u7406\u5C42 \xB7 \u9002\u5E94\u5EA6\u51FD\u6570 (Fitness Functions)":"\u25B2 GOVERNANCE LAYER \xB7 FITNESS FUNCTIONS",16,24),e.fillText(t.lang==="zh"?"\u25BC \u6570\u636E\u5C42 \xB7 \u6F14\u5316\u5F0F\u6570\u636E\u5E93 (Evolutionary Data)":"\u25BC DATA LAYER \xB7 EVOLUTIONARY DATABASE",16,s-14),e.restore();for(let v of this.plankton){v.x=(v.x+v.vx*.08+1)%1,v.y=(v.y+v.vy*.08+1)%1;let f=v.alpha*(.65+.35*Math.sin(this.elapsed*2.2+v.x*14));e.fillStyle=`rgba(126, 249, 255, ${f.toFixed(3)})`,e.beginPath(),e.arc(v.x*i,v.y*s,v.r,0,Math.PI*2),e.fill()}let c=new Map;for(let v of t.topology.nodes)c.set(v.id,v);let l=.5+.5*Math.sin(this.elapsed*4.5);for(let v of t.metrics.quantaGroups){if(v.length<2)continue;let f=0,m=0,x=[];for(let C of v){let y=c.get(C);if(!y)continue;let E=this.toScreen(y.pos);f+=E.x,m+=E.y,x.push(E)}if(x.length===0)continue;let M=f/x.length,_=m/x.length,T=64;for(let C of x)T=Math.max(T,Math.hypot(C.x-M,C.y-_)+48);e.save(),e.fillStyle="rgba(26, 86, 114, 0.14)",e.strokeStyle="rgba(75, 227, 193, 0.28)",e.lineWidth=1.5,e.setLineDash([6,6]),e.beginPath(),e.arc(M,_,T,0,Math.PI*2),e.fill(),e.stroke(),e.restore()}let h=t.topology.sentinels,d=48;e.save(),e.strokeStyle="rgba(62, 242, 165, 0.32)",e.lineWidth=t.topology.pipeline.fanOutParallel?2.5:1.5,e.beginPath(),e.moveTo(i*.16,d+12),e.quadraticCurveTo(i*.5,d-22,i*.84,d+12),e.stroke();let u=Math.max(1,h.length);for(let v=0;v<h.length;v+=1){let f=h[v],m=u===1?.5:v/(u-1),x=i*(.22+m*.56),M=d+Math.pow((m-.5)*2,2)*10,_=f.enabled?we.sentinelEmerald:we.sentinelOff;f.enabled&&(e.fillStyle=Vt(_,.18+l*.1),e.beginPath(),e.arc(x,M,13+l*3,0,Math.PI*2),e.fill()),e.fillStyle=Vt(_,f.enabled?.95:.45),this.drawPolygon(e,x,M,f.enabled?8.5:6.5,4,Math.PI/4),e.fill()}e.restore();let p=new Set;for(let v of t.metrics.cycles)for(let f of v)p.add(f);let g=[];for(let v of t.topology.edges){let f=c.get(v.from),m=c.get(v.to);if(!f||!m)continue;let x=this.toScreen(f.pos),M=this.toScreen(m.pos),_=(x.x+M.x)*.5,T=(x.y+M.y)*.5,C=M.x-x.x,y=M.y-x.y,E=Math.hypot(C,y)||1,P=_-y/E*32,A=T+C/E*32,N=.25*x.x+.5*P+.25*M.x,k=.25*x.y+.5*A+.25*M.y,R=p.has(v.from)&&p.has(v.to)&&v.kind!=="async_event"?we.dangerCrimson:Na(v.kind),V=1.8+Math.min(4.6,(ws[v.connascence]||2)*.42),$=t.selectedEdgeId===v.id;e.save(),e.strokeStyle=Vt(R,$?1:.78),e.lineWidth=$?V+1.5:V,e.shadowColor=Gt(R),e.shadowBlur=$?12:6,v.kind==="async_event"&&e.setLineDash([7,5]),e.beginPath(),e.moveTo(x.x,x.y),e.quadraticCurveTo(P,A,M.x,M.y),e.stroke(),e.restore(),(v.kind==="shared_db"||f.layer==="root"||m.layer==="root")&&(t.topology.data.expandContractStage==="expand"||t.topology.data.expandContractStage==="migrate")&&(e.save(),e.strokeStyle=Vt(we.sentinelEmerald,.72),e.lineWidth=2,e.setLineDash([4,4]),e.beginPath(),e.moveTo(x.x,x.y),e.quadraticCurveTo(_+y/E*28,T-C/E*28,M.x,M.y),e.stroke(),e.restore());let B=.72,j=1-B,W=j*j*x.x+2*j*B*P+B*B*M.x,Q=j*j*x.y+2*j*B*A+B*B*M.y,ee=2*j*(P-x.x)+2*B*(M.x-P),Me=2*j*(A-x.y)+2*B*(M.y-A),Ie=Math.atan2(Me,ee);e.fillStyle=Gt(R),e.beginPath(),e.moveTo(W+Math.cos(Ie)*7,Q+Math.sin(Ie)*7),e.lineTo(W+Math.cos(Ie+2.5)*6,Q+Math.sin(Ie+2.5)*6),e.lineTo(W+Math.cos(Ie-2.5)*6,Q+Math.sin(Ie-2.5)*6),e.closePath(),e.fill();let Z=(this.elapsed*.42+v.id.charCodeAt(v.id.length-1)%7*.14)%1,le=1-Z,xe=le*le*x.x+2*le*Z*P+Z*Z*M.x,Ae=le*le*x.y+2*le*Z*A+Z*Z*M.y;e.fillStyle="#ffffff",e.beginPath(),e.arc(xe,Ae,3.2,0,Math.PI*2),e.fill(),g.push({edge:v,cx:N,cy:k,col:R})}if(t.activeFrame){let v=this.elapsed*1.35%1;for(let f of t.activeFrame.pulses){let m=c.get(f.fromId),x=c.get(f.toId);if(!m||!x)continue;let M=this.toScreen(m.pos),_=this.toScreen(x.pos),T=M.x+(_.x-M.x)*v,C=M.y+(_.y-M.y)*v,y=we.sidecarCyan;f.kind==="corruption"?y=we.dangerCrimson:f.kind==="intercept"&&(y=we.sentinelEmerald),e.fillStyle=Vt(y,.35),e.beginPath(),e.arc(T,C,8+l*4,0,Math.PI*2),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.arc(T,C,3.8,0,Math.PI*2),e.fill()}}for(let v of g){let{edge:f,cx:m,cy:x,col:M}=v,_=t.selectedEdgeId===f.id||this.hoveredId===f.id,T=_?12:9.5;e.fillStyle="rgba(13, 38, 55, 0.94)",e.strokeStyle=f.crisisTarget&&!f.inspected?Gt(we.crisisAmber):Gt(M),e.lineWidth=_?2.8:2,e.beginPath(),e.arc(m,x,T,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=Gt(M),e.beginPath(),e.arc(m,x,3.4,0,Math.PI*2),e.fill(),f.crisisTarget&&!f.inspected&&(e.fillStyle="#ffd166",e.font="800 12px system-ui, sans-serif",e.textAlign="center",e.fillText("!",m,x-14)),this.hits.push({kind:"edge",id:f.id,x:m,y:x,r:15})}for(let v of t.topology.nodes){let f=this.toScreen(v.pos),m=La(v.kind),x=t.selectedNodeId===v.id,M=this.hoveredId===v.id,_=t.activeFrame?.nodeHealth[v.id]??v.health,T=28;v.kind==="monolith"?T=36:v.layer==="root"&&(T=30),v.crisisTarget&&!v.inspected&&(e.strokeStyle=Vt(we.crisisAmber,.9-l*.55),e.lineWidth=2.6,e.beginPath(),e.arc(f.x,f.y,T+12+l*14,0,Math.PI*2),e.stroke()),e.strokeStyle=Vt(Fa(v.teamId),.48),e.lineWidth=1.6,e.beginPath(),e.arc(f.x,f.y,T+11,0,Math.PI*2),e.stroke(),(v.hasSidecar||v.hasServiceMesh)&&(e.strokeStyle=Vt(we.sidecarCyan,.85),e.lineWidth=2.2,e.beginPath(),e.arc(f.x,f.y,T+6,0,Math.PI*2),e.stroke()),v.hasAcl&&(e.strokeStyle=Gt(we.aclGold),e.lineWidth=2.4,this.drawPolygon(e,f.x,f.y,T+9,6,-Math.PI/6),e.stroke()),e.save(),e.shadowColor=Gt(m);let C=8;if(x?C=18:M&&(C=12),e.shadowBlur=C,v.layer==="root")e.fillStyle=Vt(m,.28),e.strokeStyle=x?"#ffffff":Gt(m),e.lineWidth=x?3.2:2.2,this.drawPolygon(e,f.x,f.y,T,6,0,.88),e.fill(),e.stroke(),e.fillStyle=Vt(m,.85),e.beginPath(),e.arc(f.x,f.y,T*.42,0,Math.PI*2),e.fill();else if(v.kind==="monolith")e.fillStyle=Vt(m,.34),e.beginPath(),e.arc(f.x-10,f.y-5,18,0,Math.PI*2),e.arc(f.x+10,f.y-5,18,0,Math.PI*2),e.arc(f.x,f.y+8,21,0,Math.PI*2),e.fill(),e.strokeStyle=x?"#ffffff":Gt(m),e.lineWidth=x?3.2:2.4,e.beginPath(),e.arc(f.x,f.y,T,0,Math.PI*2),e.stroke(),e.fillStyle=Vt(we.coralPearl,.92),e.beginPath(),e.arc(f.x,f.y,11,0,Math.PI*2),e.fill();else if(v.kind==="gateway")e.fillStyle=Vt(m,.3),e.strokeStyle=x?"#ffffff":Gt(m),e.lineWidth=x?3.2:2.2,this.drawPolygon(e,f.x,f.y,T,4,0),e.fill(),e.stroke(),e.fillStyle="#ffffff",e.beginPath(),e.arc(f.x,f.y,8,0,Math.PI*2),e.fill();else{let A=e.createRadialGradient(f.x-6,f.y-6,3,f.x,f.y,T);A.addColorStop(0,Gt(we.coralPearl)),A.addColorStop(.55,Vt(m,.72)),A.addColorStop(1,Vt(m,.22)),e.fillStyle=A,e.strokeStyle=x?"#ffffff":Gt(m),e.lineWidth=x?3.2:2.2,e.beginPath(),e.arc(f.x,f.y,T,0,Math.PI*2),e.fill(),e.stroke()}if(e.restore(),v.antipattern!=="none"){e.strokeStyle=Gt(we.dangerCrimson),e.lineWidth=2.6,e.beginPath(),e.arc(f.x,f.y,T+3,0,Math.PI*2),e.stroke(),e.fillStyle=Gt(we.dangerCrimson);for(let A=0;A<5;A+=1){let N=Math.PI*2*A/5+this.elapsed*.4;e.beginPath(),e.arc(f.x+Math.cos(N)*(T-1),f.y+Math.sin(N)*(T-1),4,0,Math.PI*2),e.fill()}}let y=Math.max(.05,Math.min(1,_/100)),E=48;e.fillStyle="rgba(6, 22, 33, 0.9)",e.fillRect(f.x-E/2,f.y+T+7,E,5);let P=we.dangerCrimson;y>.65?P=we.sentinelEmerald:y>.4&&(P=we.crisisAmber),e.fillStyle=Gt(P),e.fillRect(f.x-E/2,f.y+T+7,E*y,5),e.fillStyle="#8ed8e8",e.font="600 10px ui-monospace, monospace",e.textAlign="center",e.fillText(`${v.quantumId.toUpperCase()} \xB7 ${v.layer==="root"?"DATA":v.tier.toUpperCase()}`,f.x,f.y-T-11),e.fillStyle="#e8f6fa",e.font="600 12px system-ui, -apple-system, sans-serif",e.fillText(fe(v.label,t.lang),f.x,f.y+T+25),this.hits.push({kind:"node",id:v.id,x:f.x,y:f.y,r:T+8})}}dispose(){this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0),this.canvas&&this.boundPointerDown&&this.canvas.removeEventListener("pointerdown",this.boundPointerDown),this.canvas&&this.boundPointerMove&&this.canvas.removeEventListener("pointermove",this.boundPointerMove),this.canvas=null,this.ctx=null,this.container&&this.container.replaceChildren()}};var Jh=0,Fc=1,Kh=2;var la=1,Qh=2,gs=3,pn=0,Zt=1,ei=2,Zi=0,ys=1,ha=2,kc=3,Uc=4,jh=5;var Rn=100,ed=101,td=102,id=103,nd=104,sd=200,ad=201,rd=202,od=203,zc=204,Oc=205,cd=206,ld=207,hd=208,dd=209,ud=210,fd=211,pd=212,md=213,gd=214,or=0,cr=1,lr=2,es=3,hr=4,dr=5,ur=6,fr=7,Bc=0,yd=1,vd=2,Ai=0,Gc=1,Vc=2,Hc=3,da=4,Wc=5,qc=6,$c=7;var Zc=300,Pn=301,vs=302,qr=303,$r=304,Oi=1e3,Ti=1001,pr=1002,wt=1003,xd=1004;var ua=1005;var Ht=1006,Zr=1007;var Xi=1008;var Yt=1009,Xc=1010,Yc=1011,xs=1012,Xr=1013,gi=1014,yi=1015,Dt=1016,Yr=1017,Jr=1018,Dn=1020,Jc=35902,Kc=35899,Qc=1021,jc=1022,vi=1023,Bi=1026,Yi=1027,el=1028,Kr=1029,mn=1030,Qr=1031;var jr=1033,fa=33776,pa=33777,ma=33778,ga=33779,eo=35840,to=35841,io=35842,no=35843,so=36196,ao=37492,ro=37496,oo=37488,co=37489,ya=37490,lo=37491,ho=37808,uo=37809,fo=37810,po=37811,mo=37812,go=37813,yo=37814,vo=37815,xo=37816,_o=37817,So=37818,bo=37819,Mo=37820,Eo=37821,To=36492,Co=36494,wo=36495,Ao=36283,Io=36284,va=36285,Ro=36286;var ks=2300,mr=2301,ar=2302,Tc=2303,Cc=2400,wc=2401,Ac=2402;var _d=3200;var Po=0,Sd=1,Ji="",Qt="srgb",Us="srgb-linear",zs="linear",je="srgb";var rr=7680;var bd=519,Md=512,Ed=513,Td=514,tl=515,Cd=516,wd=517,il=518,nl=519,Ad=35044;var sl="300 es",ri=2e3,ts=2001;function Vu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Hu(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Os(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Id(){let n=Os("canvas");return n.style.display="block",n}var _h={},is=null;function al(...n){let e="THREE."+n.shift();is?is("log",e,...n):console.log(e,...n)}function Rd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function De(...n){n=Rd(n);let e="THREE."+n.shift();if(is)is("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ne(...n){n=Rd(n);let e="THREE."+n.shift();if(is)is("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Cn(...n){let e=n.join(" ");e in _h||(_h[e]=!0,De(...n))}function Pd(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var Dd={[or]:or,[lr]:ur,[hr]:hr,[es]:dr,[cr]:cr,[ur]:lr,[fr]:fr,[dr]:es},Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ec=Math.PI/180,gr=180/Math.PI;function xa(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]).toLowerCase()}function We(n,e,t){return Math.max(e,Math.min(t,n))}function Wu(n,e){return(n%e+e)%e}function tc(n,e,t){return(1-t)*n+t*e}function Ld(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function rl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qu(n,e){if(e.constructor===Float32Array)return n;let t=rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function $u(n,e){if(e.constructor===Float32Array)return n;let t=rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ul=class ul{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ul.prototype.isVector2=!0;var me=ul,wi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=a[r+0],p=a[r+1],g=a[r+2],v=a[r+3];if(d!==v||c!==u||l!==p||h!==g){let f=c*u+l*p+h*g+d*v;f<0&&(u=-u,p=-p,g=-g,v=-v,f=-f);let m=1-o;if(f<.9995){let x=Math.acos(f),M=Math.sin(x);m=Math.sin(m*x)/M,o=Math.sin(o*x)/M,c=c*m+u*o,l=l*m+p*o,h=h*m+g*o,d=d*m+v*o}else{c=c*m+u*o,l=l*m+p*o,h=h*m+g*o,d=d*m+v*o;let x=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=x,l*=x,h*=x,d*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,a,r){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=a[r],u=a[r+1],p=a[r+2],g=a[r+3];return e[t]=o*g+h*d+c*p-l*u,e[t+1]=c*g+h*u+l*d-o*p,e[t+2]=l*g+h*p+o*u-c*d,e[t+3]=h*g-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),d=o(a/2),u=c(i/2),p=c(s/2),g=c(a/2);switch(r){case"XYZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"YZX":this._x=u*h*d+l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d-u*p*g;break;case"XZY":this._x=u*h*d-l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d+u*p*g;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(a-l)*p,this._z=(r-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(a-l)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(r-s)/p,this._x=(a+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+r*o+s*l-a*c,this._y=s*h+r*c+a*o-i*l,this._z=a*h+r*l+i*c-s*o,this._w=r*h-i*o-s*c-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+a*t,this._w=this._w*c+r*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+a*t,this._w=this._w*c+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fl=class fl{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*s-o*i),h=2*(o*t-a*s),d=2*(a*i-r*t);return this.x=t+c*l+r*d-o*h,this.y=i+c*h+o*l-a*d,this.z=s+c*d+a*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,c=t.z;return this.x=s*c-a*o,this.y=a*r-i*c,this.z=i*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ic.copy(this).projectOnVector(e),this.sub(ic)}reflect(e){return this.sub(ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fl.prototype.isVector3=!0;var D=fl,ic=new D,Sh=new wi,pl=class pl{constructor(e,t,i,s,a,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,c,l)}set(e,t,i,s,a,r,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=c,h[6]=i,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],p=i[5],g=i[8],v=s[0],f=s[3],m=s[6],x=s[1],M=s[4],_=s[7],T=s[2],C=s[5],y=s[8];return a[0]=r*v+o*x+c*T,a[3]=r*f+o*M+c*C,a[6]=r*m+o*_+c*y,a[1]=l*v+h*x+d*T,a[4]=l*f+h*M+d*C,a[7]=l*m+h*_+d*y,a[2]=u*v+p*x+g*T,a[5]=u*f+p*M+g*C,a[8]=u*m+p*_+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*o*l-i*a*h+i*o*c+s*a*l-s*r*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*r-o*l,u=o*c-h*a,p=l*a-r*c,g=t*d+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(s*l-h*i)*v,e[2]=(o*i-s*r)*v,e[3]=u*v,e[4]=(h*t-s*c)*v,e[5]=(s*a-o*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(r*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){let c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*r+l*o)+r+e,-s*l,s*c,-s*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return Cn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nc.makeScale(e,t)),this}rotate(e){return Cn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nc.makeRotation(-e)),this}translate(e,t){return Cn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pl.prototype.isMatrix3=!0;var ke=pl,nc=new ke,bh=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mh=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zu(){let n={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===je&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===je&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Us]:{primaries:e,whitePoint:i,transfer:zs,toXYZ:bh,fromXYZ:Mh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:i,transfer:je,toXYZ:bh,fromXYZ:Mh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),n}var Ye=Zu();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function jn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bn,yr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Bn===void 0&&(Bn=Os("canvas")),Bn.width=e.width,Bn.height=e.height;let s=Bn.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Bn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Os("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=zi(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zi(t[i]/255)*255):t[i]=zi(t[i]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xu=0,ns=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=xa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(sc(s[r].image)):a.push(sc(s[r]))}else a=sc(s);i.url=a}return t||(e.images[this.uuid]=i),i}};function sc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var Yu=0,ac=new D,Wt=class n extends Ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ti,s=Ti,a=Ht,r=Xi,o=vi,c=Yt,l=n.DEFAULT_ANISOTROPY,h=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=xa(),this.name="",this.source=new ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ac).x}get height(){return this.source.getSize(ac).y}get depth(){return this.source.getSize(ac).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Oi:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Oi:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Zc;Wt.DEFAULT_ANISOTROPY=1;var ml=class ml{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],g=c[9],v=c[2],f=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+f)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,_=(p+1)/2,T=(m+1)/2,C=(h+u)/4,y=(d+v)/4,E=(g+f)/4;return M>_&&M>T?M<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(M),s=C/i,a=y/i):_>T?_<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(_),i=C/s,a=E/s):T<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(T),i=y/a,s=E/a),this.set(i,s,a,t),this}let x=Math.sqrt((f-g)*(f-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(f-g)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ml.prototype.isVector4=!0;var lt=ml,vr=class extends Ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Wt({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ns(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_t=class extends vr{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Bs=class extends Wt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xr=class extends Wt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Wr=class Wr{constructor(e,t,i,s,a,r,o,c,l,h,d,u,p,g,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,c,l,h,d,u,p,g,v,f)}set(e,t,i,s,a,r,o,c,l,h,d,u,p,g,v,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=a,m[5]=r,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=g,m[11]=v,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wr().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Gn.setFromMatrixColumn(e,0).length(),a=1/Gn.setFromMatrixColumn(e,1).length(),r=1/Gn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let u=r*h,p=r*d,g=o*h,v=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+g*l,t[5]=u-v*l,t[9]=-o*c,t[2]=v-u*l,t[6]=g+p*l,t[10]=r*c}else if(e.order==="YXZ"){let u=c*h,p=c*d,g=l*h,v=l*d;t[0]=u+v*o,t[4]=g*o-p,t[8]=r*l,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=p*o-g,t[6]=v+u*o,t[10]=r*c}else if(e.order==="ZXY"){let u=c*h,p=c*d,g=l*h,v=l*d;t[0]=u-v*o,t[4]=-r*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=r*h,t[9]=v-u*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){let u=r*h,p=r*d,g=o*h,v=o*d;t[0]=c*h,t[4]=g*l-p,t[8]=u*l+v,t[1]=c*d,t[5]=v*l+u,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){let u=r*c,p=r*l,g=o*c,v=o*l;t[0]=c*h,t[4]=v-u*d,t[8]=g*d+p,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+g,t[10]=u-v*d}else if(e.order==="XZY"){let u=r*c,p=r*l,g=o*c,v=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+v,t[5]=r*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ju,e,Ku)}lookAt(e,t,i){let s=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),tn.crossVectors(i,Jt),tn.lengthSq()===0&&(Math.abs(i.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),tn.crossVectors(i,Jt)),tn.normalize(),Ua.crossVectors(Jt,tn),s[0]=tn.x,s[4]=Ua.x,s[8]=Jt.x,s[1]=tn.y,s[5]=Ua.y,s[9]=Jt.y,s[2]=tn.z,s[6]=Ua.z,s[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],p=i[13],g=i[2],v=i[6],f=i[10],m=i[14],x=i[3],M=i[7],_=i[11],T=i[15],C=s[0],y=s[4],E=s[8],P=s[12],A=s[1],N=s[5],k=s[9],H=s[13],R=s[2],V=s[6],$=s[10],B=s[14],j=s[3],W=s[7],Q=s[11],ee=s[15];return a[0]=r*C+o*A+c*R+l*j,a[4]=r*y+o*N+c*V+l*W,a[8]=r*E+o*k+c*$+l*Q,a[12]=r*P+o*H+c*B+l*ee,a[1]=h*C+d*A+u*R+p*j,a[5]=h*y+d*N+u*V+p*W,a[9]=h*E+d*k+u*$+p*Q,a[13]=h*P+d*H+u*B+p*ee,a[2]=g*C+v*A+f*R+m*j,a[6]=g*y+v*N+f*V+m*W,a[10]=g*E+v*k+f*$+m*Q,a[14]=g*P+v*H+f*B+m*ee,a[3]=x*C+M*A+_*R+T*j,a[7]=x*y+M*N+_*V+T*W,a[11]=x*E+M*k+_*$+T*Q,a[15]=x*P+M*H+_*B+T*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],v=e[7],f=e[11],m=e[15],x=c*p-l*u,M=o*p-l*d,_=o*u-c*d,T=r*p-l*h,C=r*u-c*h,y=r*d-o*h;return t*(v*x-f*M+m*_)-i*(g*x-f*T+m*C)+s*(g*M-v*T+m*y)-a*(g*_-v*C+f*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(r*h-o*l)-i*(a*h-o*c)+s*(a*l-r*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],v=e[13],f=e[14],m=e[15],x=t*o-i*r,M=t*c-s*r,_=t*l-a*r,T=i*c-s*o,C=i*l-a*o,y=s*l-a*c,E=h*v-d*g,P=h*f-u*g,A=h*m-p*g,N=d*f-u*v,k=d*m-p*v,H=u*m-p*f,R=x*H-M*k+_*N+T*A-C*P+y*E;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/R;return e[0]=(o*H-c*k+l*N)*V,e[1]=(s*k-i*H-a*N)*V,e[2]=(v*y-f*C+m*T)*V,e[3]=(u*C-d*y-p*T)*V,e[4]=(c*A-r*H-l*P)*V,e[5]=(t*H-s*A+a*P)*V,e[6]=(f*_-g*y-m*M)*V,e[7]=(h*y-u*_+p*M)*V,e[8]=(r*k-o*A+l*E)*V,e[9]=(i*A-t*k-a*E)*V,e[10]=(g*C-v*_+m*x)*V,e[11]=(d*_-h*C-p*x)*V,e[12]=(o*P-r*N-c*E)*V,e[13]=(t*N-i*P+s*E)*V,e[14]=(v*M-g*T-f*x)*V,e[15]=(h*T-d*M+u*x)*V,this}scale(e){let t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,c=e.z,l=a*r,h=a*o;return this.set(l*r+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*r,0,l*c-s*o,h*c+s*r,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,a=t._x,r=t._y,o=t._z,c=t._w,l=a+a,h=r+r,d=o+o,u=a*l,p=a*h,g=a*d,v=r*h,f=r*d,m=o*d,x=c*l,M=c*h,_=c*d,T=i.x,C=i.y,y=i.z;return s[0]=(1-(v+m))*T,s[1]=(p+_)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(p-_)*C,s[5]=(1-(u+m))*C,s[6]=(f+x)*C,s[7]=0,s[8]=(g+M)*y,s[9]=(f-x)*y,s[10]=(1-(u+v))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=Gn.set(s[0],s[1],s[2]).length(),o=Gn.set(s[4],s[5],s[6]).length(),c=Gn.set(s[8],s[9],s[10]).length();a<0&&(r=-r),di.copy(this);let l=1/r,h=1/o,d=1/c;return di.elements[0]*=l,di.elements[1]*=l,di.elements[2]*=l,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=d,di.elements[9]*=d,di.elements[10]*=d,t.setFromRotationMatrix(di),i.x=r,i.y=o,i.z=c,this}makePerspective(e,t,i,s,a,r,o=ri,c=!1){let l=this.elements,h=2*a/(t-e),d=2*a/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),g,v;if(c)g=a/(r-a),v=r*a/(r-a);else if(o===ri)g=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===ts)g=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=ri,c=!1){let l=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s),g,v;if(c)g=1/(r-a),v=r/(r-a);else if(o===ri)g=-2/(r-a),v=-(r+a)/(r-a);else if(o===ts)g=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Wr.prototype.isMatrix4=!0;var st=Wr,Gn=new D,di=new st,Ju=new D(0,0,0),Ku=new D(1,1,1),tn=new D,Ua=new D,Jt=new D,Eh=new st,Th=new wi,Gi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-We(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-We(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Eh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Th.setFromEuler(this),this.setFromQuaternion(Th,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var ss=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qu=0,Ch=new D,Vn=new wi,Li=new st,za=new D,Rs=new D,ju=new D,ef=new wi,wh=new D(1,0,0),Ah=new D(0,1,0),Ih=new D(0,0,1),Rh={type:"added"},tf={type:"removed"},Hn={type:"childadded",child:null},rc={type:"childremoved",child:null},Pt=class n extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=xa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new Gi,i=new wi,s=new D(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new ke}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vn.setFromAxisAngle(e,t),this.quaternion.multiply(Vn),this}rotateOnWorldAxis(e,t){return Vn.setFromAxisAngle(e,t),this.quaternion.premultiply(Vn),this}rotateX(e){return this.rotateOnAxis(wh,e)}rotateY(e){return this.rotateOnAxis(Ah,e)}rotateZ(e){return this.rotateOnAxis(Ih,e)}translateOnAxis(e,t){return Ch.copy(e).applyQuaternion(this.quaternion),this.position.add(Ch.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wh,e)}translateY(e){return this.translateOnAxis(Ah,e)}translateZ(e){return this.translateOnAxis(Ih,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?za.copy(e):za.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Rs,za,this.up):Li.lookAt(za,Rs,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),Vn.setFromRotationMatrix(Li),this.quaternion.premultiply(Vn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rh),Hn.child=e,this.dispatchEvent(Hn),Hn.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tf),rc.child=e,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rh),Hn.child=e,this.dispatchEvent(Hn),Hn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,e,ju),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,ef,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];a(e.shapes,d)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(a(e.animations,c))}}if(t){let o=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),d=r(e.shapes),u=r(e.skeletons),p=r(e.animations),g=r(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Pt.DEFAULT_UP=new D(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mi=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},nf={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,i),m=this._getHandJoint(l,v);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new mi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nn={h:0,s:0,l:0},Oa={h:0,s:0,l:0};function oc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Pe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ye.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ye.workingColorSpace){if(e=Wu(e,1),t=We(t,0,1),i=We(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=oc(r,a,e+1/3),this.g=oc(r,a,e),this.b=oc(r,a,e-1/3)}return Ye.colorSpaceToWorking(this,s),this}setStyle(e,t=Qt){function i(a){a!==void 0&&parseFloat(a)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let i=Nd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return Ye.workingToColorSpace(Ut.copy(this),e),Math.round(We(Ut.r*255,0,255))*65536+Math.round(We(Ut.g*255,0,255))*256+Math.round(We(Ut.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(Ut.copy(this),t);let i=Ut.r,s=Ut.g,a=Ut.b,r=Math.max(i,s,a),o=Math.min(i,s,a),c,l,h=(o+r)/2;if(o===r)c=0,l=0;else{let d=r-o;switch(l=h<=.5?d/(r+o):d/(2-r-o),r){case i:c=(s-a)/d+(s<a?6:0);break;case s:c=(a-i)/d+2;break;case a:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Qt){Ye.workingToColorSpace(Ut.copy(this),e);let t=Ut.r,i=Ut.g,s=Ut.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(nn),this.setHSL(nn.h+e,nn.s+t,nn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(nn),e.getHSL(Oa);let i=tc(nn.h,Oa.h,t),s=tc(nn.s,Oa.s,t),a=tc(nn.l,Oa.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new Pe;Pe.NAMES=Nd;var Gs=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Vs=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ui=new D,Ni=new D,cc=new D,Fi=new D,Wn=new D,qn=new D,Ph=new D,lc=new D,hc=new D,dc=new D,uc=new lt,fc=new lt,pc=new lt,on=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ui.subVectors(e,t),s.cross(ui);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){ui.subVectors(s,t),Ni.subVectors(i,t),cc.subVectors(e,t);let r=ui.dot(ui),o=ui.dot(Ni),c=ui.dot(cc),l=Ni.dot(Ni),h=Ni.dot(cc),d=r*l-o*o;if(d===0)return a.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,g=(r*h-o*c)*u;return a.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,i,s,a,r,o,c){return this.getBarycoord(e,t,i,s,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Fi.x),c.addScaledVector(r,Fi.y),c.addScaledVector(o,Fi.z),c)}static getInterpolatedAttribute(e,t,i,s,a,r){return uc.setScalar(0),fc.setScalar(0),pc.setScalar(0),uc.fromBufferAttribute(e,t),fc.fromBufferAttribute(e,i),pc.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(uc,a.x),r.addScaledVector(fc,a.y),r.addScaledVector(pc,a.z),r}static isFrontFacing(e,t,i,s){return ui.subVectors(i,t),Ni.subVectors(e,t),ui.cross(Ni).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ui.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,a=this.c,r,o;Wn.subVectors(s,i),qn.subVectors(a,i),lc.subVectors(e,i);let c=Wn.dot(lc),l=qn.dot(lc);if(c<=0&&l<=0)return t.copy(i);hc.subVectors(e,s);let h=Wn.dot(hc),d=qn.dot(hc);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return r=c/(c-h),t.copy(i).addScaledVector(Wn,r);dc.subVectors(e,a);let p=Wn.dot(dc),g=qn.dot(dc);if(g>=0&&p<=g)return t.copy(a);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(qn,o);let f=h*g-p*d;if(f<=0&&d-h>=0&&p-g>=0)return Ph.subVectors(a,s),o=(d-h)/(d-h+(p-g)),t.copy(s).addScaledVector(Ph,o);let m=1/(f+v+u);return r=v*m,o=u*m,t.copy(i).addScaledVector(Wn,r).addScaledVector(qn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,fi):fi.fromBufferAttribute(a,r),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ba.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ba.copy(i.boundingBox)),Ba.applyMatrix4(e.matrixWorld),this.union(Ba)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ps),Ga.subVectors(this.max,Ps),$n.subVectors(e.a,Ps),Zn.subVectors(e.b,Ps),Xn.subVectors(e.c,Ps),sn.subVectors(Zn,$n),an.subVectors(Xn,Zn),bn.subVectors($n,Xn);let t=[0,-sn.z,sn.y,0,-an.z,an.y,0,-bn.z,bn.y,sn.z,0,-sn.x,an.z,0,-an.x,bn.z,0,-bn.x,-sn.y,sn.x,0,-an.y,an.x,0,-bn.y,bn.x,0];return!mc(t,$n,Zn,Xn,Ga)||(t=[1,0,0,0,1,0,0,0,1],!mc(t,$n,Zn,Xn,Ga))?!1:(Va.crossVectors(sn,an),t=[Va.x,Va.y,Va.z],mc(t,$n,Zn,Xn,Ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ki=[new D,new D,new D,new D,new D,new D,new D,new D],fi=new D,Ba=new cn,$n=new D,Zn=new D,Xn=new D,sn=new D,an=new D,bn=new D,Ps=new D,Ga=new D,Va=new D,Mn=new D;function mc(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){Mn.fromArray(n,a);let o=s.x*Math.abs(Mn.x)+s.y*Math.abs(Mn.y)+s.z*Math.abs(Mn.z),c=e.dot(Mn),l=t.dot(Mn),h=i.dot(Mn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var gt=new D,Ha=new me,sf=0,oi=class extends Ci{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ad,this.updateRanges=[],this.gpuType=yi,this.version=0,this._normalizationScale=e!==void 0?rl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ha.fromBufferAttribute(this,t),Ha.applyMatrix3(e),this.setXY(t,Ha.x,Ha.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$u(e,this.array)}};var Hs=class extends oi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ws=class extends oi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Je=class extends oi{constructor(e,t,i){super(new Float32Array(e),t,i)}},af=new cn,Ds=new D,gc=new D,wn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):af.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ds.subVectors(e,this.center);let t=Ds.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ds,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ds.copy(e.center).add(gc)),this.expandByPoint(Ds.copy(e.center).sub(gc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rf=0,ai=new st,yc=new Pt,Yn=new D,Kt=new cn,Ls=new cn,Ct=new D,yt=class n extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=xa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vu(e)?Ws:Hs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new ke().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,i){return ai.makeTranslation(e,t,i),this.applyMatrix4(ai),this}scale(e,t,i){return ai.makeScale(e,t,i),this.applyMatrix4(ai),this}lookAt(e){return yc.lookAt(e),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yn).negate(),this.translate(Yn.x,Yn.y,Yn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Je(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let a=t[i];Kt.setFromBufferAttribute(a),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];Ls.setFromBufferAttribute(o),this.morphTargetsRelative?(Ct.addVectors(Kt.min,Ls.min),Kt.expandByPoint(Ct),Ct.addVectors(Kt.max,Ls.max),Kt.expandByPoint(Ct)):(Kt.expandByPoint(Ls.min),Kt.expandByPoint(Ls.max))}Kt.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)Ct.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(Ct));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ct.fromBufferAttribute(o,l),c&&(Yn.fromBufferAttribute(e,l),Ct.add(Yn)),s=Math.max(s,i.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new oi(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new D,c[P]=new D;let h=new D,d=new D,u=new D,p=new me,g=new me,v=new me,f=new D,m=new D;function x(P,A,N){l[P]=l[A]=l[N]=1,h.fromBufferAttribute(i,P),d.fromBufferAttribute(i,A),u.fromBufferAttribute(i,N),p.fromBufferAttribute(a,P),g.fromBufferAttribute(a,A),v.fromBufferAttribute(a,N),d.sub(h),u.sub(h),g.sub(p),v.sub(p);let k=1/(g.x*v.y-v.x*g.y);isFinite(k)&&(f.copy(d).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(k),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(k),o[P].add(f),o[A].add(f),o[N].add(f),c[P].add(m),c[A].add(m),c[N].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,A=M.length;P<A;++P){let N=M[P],k=N.start,H=N.count;for(let R=k,V=k+H;R<V;R+=3)x(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let _=new D,T=new D,C=new D,y=new D;function E(P){C.fromBufferAttribute(s,P),y.copy(C);let A=o[P];_.copy(A),_.sub(C.multiplyScalar(C.dot(A))).normalize(),T.crossVectors(y,A);let k=T.dot(c[P])<0?-1:1;r.setXYZW(P,_.x,_.y,_.z,k)}for(let P=0,A=i.count;P<A;++P)l[P]&&E(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new oi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new D,a=new D,r=new D,o=new D,c=new D,l=new D,h=new D,d=new D;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),v=e.getX(u+1),f=e.getX(u+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,f),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,f),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,g=0;for(let v=0,f=c.length;v<f;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*h;for(let m=0;m<h;m++)u[g++]=l[p++]}return new oi(u,h,d)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],p=e(u,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,c=r.length;o<c;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let a=e.morphAttributes;for(let l in a){let h=[],d=a[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vc=new D,of=new D,cf=new ke,pi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=vc.subVectors(i,t).cross(of.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(vc),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||cf.getNormalMatrix(e),s=this.coplanarPoint(vc).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lf=0,Vi=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=xa(),this.name="",this.type="Material",this.blending=ys,this.side=pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=Oc,this.blendEquation=Rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let c=a[o];delete c.metadata,r.push(c)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new pi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ui=new D,xc=new D,Wa=new D,qa=new D,rs=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){xc.copy(e).add(t).multiplyScalar(.5),Wa.copy(t).sub(e).normalize(),qa.copy(this.origin).sub(xc);let a=e.distanceTo(t)*.5,r=-this.direction.dot(Wa),o=qa.dot(this.direction),c=-qa.dot(Wa),l=qa.lengthSq(),h=Math.abs(1-r*r),d,u,p,g;if(h>0)if(d=r*c-o,u=r*o-c,g=a*h,d>=0)if(u>=-g)if(u<=g){let v=1/h;d*=v,u*=v,p=d*(d+r*u+2*o)+u*(r*d+u+2*c)+l}else u=a,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*c)+l;else u=-a,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-c),a),p=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-a,-c),a),p=u*(u+2*c)+l):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-c),a),p=-d*d+u*(u+2*c)+l);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(xc).addScaledVector(Wa,u),p}intersectSphere(e,t){if(e.radius<0)return null;Ui.subVectors(e.center,this.origin);let i=Ui.dot(this.direction),s=Ui.dot(Ui)-i*i,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,c=i+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,i,s,a){let r=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-r.x,u=e.y-r.y,p=e.z-r.z,g=t.x-r.x,v=t.y-r.y,f=t.z-r.z,m=i.x-r.x,x=i.y-r.y,M=i.z-r.z,_=Math.abs(c),T=Math.abs(l),C=Math.abs(h),y,E,P,A,N,k,H,R,V,$,B,j;if(_>=T&&_>=C?(P=c,k=d,V=g,j=m,c>=0?(y=l,E=h,A=u,N=p,H=v,R=f,$=x,B=M):(y=h,E=l,A=p,N=u,H=f,R=v,$=M,B=x)):T>=C?(P=l,k=u,V=v,j=x,l>=0?(y=h,E=c,A=p,N=d,H=f,R=g,$=M,B=m):(y=c,E=h,A=d,N=p,H=g,R=f,$=m,B=M)):(P=h,k=p,V=f,j=M,h>=0?(y=c,E=l,A=d,N=u,H=g,R=v,$=m,B=x):(y=l,E=c,A=u,N=d,H=v,R=g,$=x,B=m)),P===0)return null;let W=y/P,Q=E/P,ee=1/P,Me=A-W*k,Ie=N-Q*k,Z=H-W*V,le=R-Q*V,xe=$-W*j,Ae=B-Q*j,ye=xe*le-Ae*Z,Oe=Me*Ae-Ie*xe,pt=Z*Ie-le*Me;if(s){if(ye<0||Oe<0||pt<0)return null}else if((ye<0||Oe<0||pt<0)&&(ye>0||Oe>0||pt>0))return null;let Le=ye+Oe+pt;if(Le===0)return null;let et=ee*(ye*k+Oe*V+pt*j);return(Le>0?et<0:et>0)?null:this.at(et/Le,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class extends Vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dh=new st,En=new rs,$a=new wn,Lh=new D,Za=new D,Xa=new D,Ya=new D,_c=new D,Ja=new D,Nh=new D,Ka=new D,qe=class extends Pt{constructor(e=new yt,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){Ja.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let h=o[c],d=a[c];h!==0&&(_c.fromBufferAttribute(d,e),r?Ja.addScaledVector(_c,h):Ja.addScaledVector(_c.sub(t),h))}t.add(Ja)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(a),En.copy(e.ray).recast(e.near),!($a.containsPoint(En.origin)===!1&&(En.intersectSphere($a,Lh)===null||En.origin.distanceToSquared(Lh)>(e.far-e.near)**2))&&(Dh.copy(a).invert(),En.copy(e.ray).applyMatrix4(Dh),!(i.boundingBox!==null&&En.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,En)))}_computeIntersections(e,t,i){let s,a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){let f=u[g],m=r[f.materialIndex],x=Math.max(f.start,p.start),M=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let _=x,T=M;_<T;_+=3){let C=o.getX(_),y=o.getX(_+1),E=o.getX(_+2);s=Qa(this,m,e,i,l,h,d,C,y,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let f=g,m=v;f<m;f+=3){let x=o.getX(f),M=o.getX(f+1),_=o.getX(f+2);s=Qa(this,r,e,i,l,h,d,x,M,_),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){let f=u[g],m=r[f.materialIndex],x=Math.max(f.start,p.start),M=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));for(let _=x,T=M;_<T;_+=3){let C=_,y=_+1,E=_+2;s=Qa(this,m,e,i,l,h,d,C,y,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let f=g,m=v;f<m;f+=3){let x=f,M=f+1,_=f+2;s=Qa(this,r,e,i,l,h,d,x,M,_),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function hf(n,e,t,i,s,a,r,o){let c;if(e.side===Zt?c=i.intersectTriangle(r,a,s,!0,o):c=i.intersectTriangle(s,a,r,e.side===pn,o),c===null)return null;Ka.copy(o),Ka.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ka);return l<t.near||l>t.far?null:{distance:l,point:Ka.clone(),object:n}}function Qa(n,e,t,i,s,a,r,o,c,l){n.getVertexPosition(o,Za),n.getVertexPosition(c,Xa),n.getVertexPosition(l,Ya);let h=hf(n,e,t,i,Za,Xa,Ya,Nh);if(h){let d=new D;on.getBarycoord(Nh,Za,Xa,Ya,d),s&&(h.uv=on.getInterpolatedAttribute(s,o,c,l,d,new me)),a&&(h.uv1=on.getInterpolatedAttribute(a,o,c,l,d,new me)),r&&(h.normal=on.getInterpolatedAttribute(r,o,c,l,d,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new D,materialIndex:0};on.getNormal(Za,Xa,Ya,u.normal),h.face=u,h.barycoord=d}return h}var _r=class extends Wt{constructor(e=null,t=1,i=1,s,a,r,o,c,l=wt,h=wt,d,u){super(null,r,o,c,l,h,s,a,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=new wn,df=new me(.5,.5),ja=new D,ln=class{constructor(e=new pi,t=new pi,i=new pi,s=new pi,a=new pi,r=new pi){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ri,i=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],c=a[2],l=a[3],h=a[4],d=a[5],u=a[6],p=a[7],g=a[8],v=a[9],f=a[10],m=a[11],x=a[12],M=a[13],_=a[14],T=a[15];if(s[0].setComponents(l-r,p-h,m-g,T-x).normalize(),s[1].setComponents(l+r,p+h,m+g,T+x).normalize(),s[2].setComponents(l+o,p+d,m+v,T+M).normalize(),s[3].setComponents(l-o,p-d,m-v,T-M).normalize(),i)s[4].setComponents(c,u,f,_).normalize(),s[5].setComponents(l-c,p-u,m-f,T-_).normalize();else if(s[4].setComponents(l-c,p-u,m-f,T-_).normalize(),t===ri)s[5].setComponents(l+c,p+u,m+f,T+_).normalize();else if(t===ts)s[5].setComponents(c,u,f,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Tn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tn)}intersectsSprite(e){Tn.center.set(0,0,0);let t=df.distanceTo(e.center);return Tn.radius=.7071067811865476+t,Tn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tn)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ja.x=s.normal.x>0?e.max.x:e.min.x,ja.y=s.normal.y>0?e.max.y:e.min.y,ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fh=new st,Sr=class n{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let a=t[s];Fh.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new ln),i[s].setFromProjectionMatrix(Fh,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ln),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var os=class extends Vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},kh=new st,Ic=new rs,er=new wn,tr=new D,qs=class extends Pt{constructor(e=new yt,t=new os){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),er.copy(i.boundingSphere),er.applyMatrix4(s),er.radius+=a,e.ray.intersectsSphere(er)===!1)return;kh.copy(s).invert(),Ic.copy(e.ray).applyMatrix4(kh);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){let u=Math.max(0,r.start),p=Math.min(l.count,r.start+r.count);for(let g=u,v=p;g<v;g++){let f=l.getX(g);tr.fromBufferAttribute(d,f),Uh(tr,f,c,s,e,t,this)}}else{let u=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let g=u,v=p;g<v;g++)tr.fromBufferAttribute(d,g),Uh(tr,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Uh(n,e,t,i,s,a,r){let o=Ic.distanceSqToPoint(n);if(o<t){let c=new D;Ic.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var $s=class extends Wt{constructor(e=[],t=Pn,i,s,a,r,o,c,l,h){super(e,t,i,s,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cs=class extends Wt{constructor(e,t,i,s,a,r,o,c,l){super(e,t,i,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends Wt{constructor(e,t,i=gi,s,a,r,o=wt,c=wt,l,h=Bi,d=1){if(h!==Bi&&h!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,a,r,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zs=class extends Hi{constructor(e,t=gi,i=Pn,s,a,r=wt,o=wt,c,l=Bi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,a,r,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xs=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ls=class n extends yt{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let c=[],l=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,r,a,0),g("z","y","x",1,-1,i,t,-e,r,a,1),g("x","z","y",1,1,e,i,t,s,r,2),g("x","z","y",1,-1,e,i,-t,s,r,3),g("x","y","z",1,-1,e,t,i,s,a,4),g("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(d,2));function g(v,f,m,x,M,_,T,C,y,E,P){let A=_/y,N=T/E,k=_/2,H=T/2,R=C/2,V=y+1,$=E+1,B=0,j=0,W=new D;for(let Q=0;Q<$;Q++){let ee=Q*N-H;for(let Me=0;Me<V;Me++){let Ie=Me*A-k;W[v]=Ie*x,W[f]=ee*M,W[m]=R,l.push(W.x,W.y,W.z),W[v]=0,W[f]=0,W[m]=C>0?1:-1,h.push(W.x,W.y,W.z),d.push(Me/y),d.push(1-Q/E),B+=1}}for(let Q=0;Q<E;Q++)for(let ee=0;ee<y;ee++){let Me=u+ee+V*Q,Ie=u+ee+V*(Q+1),Z=u+(ee+1)+V*(Q+1),le=u+(ee+1)+V*Q;c.push(Me,Ie,le),c.push(Ie,Z,le),j+=6}o.addGroup(p,j,P),p+=j,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ys=class n extends yt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let a=[],r=[],o=[],c=[],l=new D,h=new me;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[u]/e+1)/2,h.y=(r[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(o,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Wi=class n extends yt{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),a=Math.floor(a);let h=[],d=[],u=[],p=[],g=0,v=[],f=i/2,m=0;x(),r===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Je(d,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(p,2));function x(){let _=new D,T=new D,C=0,y=(t-e)/i;for(let E=0;E<=a;E++){let P=[],A=E/a,N=A*(t-e)+e;for(let k=0;k<=s;k++){let H=k/s,R=H*c+o,V=Math.sin(R),$=Math.cos(R);T.x=N*V,T.y=-A*i+f,T.z=N*$,d.push(T.x,T.y,T.z),_.set(V,y,$).normalize(),u.push(_.x,_.y,_.z),p.push(H,1-A),P.push(g++)}v.push(P)}for(let E=0;E<s;E++)for(let P=0;P<a;P++){let A=v[P][E],N=v[P+1][E],k=v[P+1][E+1],H=v[P][E+1];(e>0||P!==0)&&(h.push(A,N,H),C+=3),(t>0||P!==a-1)&&(h.push(N,k,H),C+=3)}l.addGroup(m,C,0),m+=C}function M(_){let T=g,C=new me,y=new D,E=0,P=_===!0?e:t,A=_===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,f*A,0),u.push(0,A,0),p.push(.5,.5),g++;let N=g;for(let k=0;k<=s;k++){let R=k/s*c+o,V=Math.cos(R),$=Math.sin(R);y.x=P*$,y.y=f*A,y.z=P*V,d.push(y.x,y.y,y.z),u.push(0,A,0),C.x=V*.5+.5,C.y=$*.5*A+.5,p.push(C.x,C.y),g++}for(let k=0;k<s;k++){let H=T+k,R=N+k;_===!0?h.push(R,R+1,H):h.push(R+1,R,H),E+=3}l.addGroup(m,E,_===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Js=class n extends Wi{constructor(e=1,t=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hs=class n extends yt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let a=[],r=[];o(s),l(i),h(),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(a.slice(),3)),this.setAttribute("uv",new Je(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let M=new D,_=new D,T=new D;for(let C=0;C<t.length;C+=3)p(t[C+0],M),p(t[C+1],_),p(t[C+2],T),c(M,_,T,x)}function c(x,M,_,T){let C=T+1,y=[];for(let E=0;E<=C;E++){y[E]=[];let P=x.clone().lerp(_,E/C),A=M.clone().lerp(_,E/C),N=C-E;for(let k=0;k<=N;k++)k===0&&E===C?y[E][k]=P:y[E][k]=P.clone().lerp(A,k/N)}for(let E=0;E<C;E++)for(let P=0;P<2*(C-E)-1;P++){let A=Math.floor(P/2);P%2===0?(u(y[E][A+1]),u(y[E+1][A]),u(y[E][A])):(u(y[E][A+1]),u(y[E+1][A+1]),u(y[E+1][A]))}}function l(x){let M=new D;for(let _=0;_<a.length;_+=3)M.x=a[_+0],M.y=a[_+1],M.z=a[_+2],M.normalize().multiplyScalar(x),a[_+0]=M.x,a[_+1]=M.y,a[_+2]=M.z}function h(){let x=new D;for(let M=0;M<a.length;M+=3){x.x=a[M+0],x.y=a[M+1],x.z=a[M+2];let _=f(x)/2/Math.PI+.5,T=m(x)/Math.PI+.5;r.push(_,1-T)}g(),d()}function d(){for(let x=0;x<r.length;x+=6){let M=r[x+0],_=r[x+2],T=r[x+4],C=Math.max(M,_,T),y=Math.min(M,_,T);C>.9&&y<.1&&(M<.2&&(r[x+0]+=1),_<.2&&(r[x+2]+=1),T<.2&&(r[x+4]+=1))}}function u(x){a.push(x.x,x.y,x.z)}function p(x,M){let _=x*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function g(){let x=new D,M=new D,_=new D,T=new D,C=new me,y=new me,E=new me;for(let P=0,A=0;P<a.length;P+=9,A+=6){x.set(a[P+0],a[P+1],a[P+2]),M.set(a[P+3],a[P+4],a[P+5]),_.set(a[P+6],a[P+7],a[P+8]),C.set(r[A+0],r[A+1]),y.set(r[A+2],r[A+3]),E.set(r[A+4],r[A+5]),T.copy(x).add(M).add(_).divideScalar(3);let N=f(T);v(C,A+0,x,N),v(y,A+2,M,N),v(E,A+4,_,N)}}function v(x,M,_,T){T<0&&x.x===1&&(r[M]=x.x-1),_.x===0&&_.z===0&&(r[M]=T/2/Math.PI+.5)}function f(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Ks=class n extends hs{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){De("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),a+=i.distanceTo(s),t.push(a),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,a=i.length,r;t?r=t:r=e*i[a-1];let o=0,c=a-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-r,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===r)return s/(a-1);let h=i[s],u=i[s+1]-h,p=(r-h)/u;return(s+p)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);let r=this.getPoint(s),o=this.getPoint(a),c=t||(r.isVector2?new me:new D);return c.copy(o).sub(r).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,s=[],a=[],r=[],o=new D,c=new st;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new D)}a[0]=new D,r[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(We(s[p-1].dot(s[p]),-1,1));a[p].applyMatrix4(c.makeRotationAxis(o,g))}r[p].crossVectors(s[p],a[p])}if(t===!0){let p=Math.acos(We(a[0].dot(a[e]),-1,1));p/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let g=1;g<=e;g++)a[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),r[g].crossVectors(s[g],a[g])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Qs=class extends ci{constructor(e=0,t=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new me){let i=t,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);let o=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*d+this.aX,l=u*d+p*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},br=class extends Qs{constructor(e,t,i,s,a,r){super(e,t,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};function ol(){let n=0,e=0,t=0,i=0;function s(a,r,o,c){n=a,e=o,t=-3*a+3*r-2*o-c,i=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){s(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,h,d){let u=(r-a)/l-(o-a)/(l+h)+(o-r)/h,p=(o-r)/h-(c-r)/(h+d)+(c-o)/d;u*=h,p*=h,s(r,o,u,p)},calc:function(a){let r=a*a,o=r*a;return n+e*a+t*r+i*o}}}var zh=new D,Oh=new D,Sc=new ol,bc=new ol,Mc=new ol,Mr=class extends ci{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e,o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%a]:(Oh.subVectors(s[0],s[1]).add(s[0]),l=Oh);let d=s[o%a],u=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(zh.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=zh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),f<1e-4&&(f=v),Sc.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,v,f),bc.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,v,f),Mc.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,v,f)}else this.curveType==="catmullrom"&&(Sc.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),bc.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Mc.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return i.set(Sc.calc(c),bc.calc(c),Mc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bh(n,e,t,i,s){let a=(i-e)*.5,r=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+a+r)*c+(-3*t+3*i-2*a-r)*o+a*n+t}function uf(n,e){let t=1-n;return t*t*e}function ff(n,e){return 2*(1-n)*n*e}function pf(n,e){return n*n*e}function Ns(n,e,t,i){return uf(n,e)+ff(n,t)+pf(n,i)}function mf(n,e){let t=1-n;return t*t*t*e}function gf(n,e){let t=1-n;return 3*t*t*n*e}function yf(n,e){return 3*(1-n)*n*n*e}function vf(n,e){return n*n*n*e}function Fs(n,e,t,i,s){return mf(n,e)+gf(n,t)+yf(n,i)+vf(n,s)}var Er=class extends ci{constructor(e=new me,t=new me,i=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new me){let i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Fs(e,s.x,a.x,r.x,o.x),Fs(e,s.y,a.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tr=class extends ci{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Fs(e,s.x,a.x,r.x,o.x),Fs(e,s.y,a.y,r.y,o.y),Fs(e,s.z,a.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cr=class extends ci{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wr=class extends ci{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ar=class extends ci{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){let i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(Ns(e,s.x,a.x,r.x),Ns(e,s.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qi=class extends ci{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(Ns(e,s.x,a.x,r.x),Ns(e,s.y,a.y,r.y),Ns(e,s.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ir=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let i=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return i.set(Bh(o,c.x,l.x,h.x,d.x),Bh(o,c.y,l.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},xf=Object.freeze({__proto__:null,ArcCurve:br,CatmullRomCurve3:Mr,CubicBezierCurve:Er,CubicBezierCurve3:Tr,EllipseCurve:Qs,LineCurve:Cr,LineCurve3:wr,QuadraticBezierCurve:Ar,QuadraticBezierCurve3:qi,SplineCurve:Ir});var js=class n extends hs{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ds=class n extends hs{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ea=class n extends yt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,p=[],g=[],v=[],f=[];for(let m=0;m<h;m++){let x=m*u-r;for(let M=0;M<l;M++){let _=M*d-a;g.push(_,-x,0),v.push(0,0,1),f.push(M/o),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<o;x++){let M=x+l*m,_=x+l*(m+1),T=x+1+l*(m+1),C=x+1+l*m;p.push(M,_,C),p.push(_,T,C)}this.setIndex(p),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(v,3)),this.setAttribute("uv",new Je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},us=class n extends yt{constructor(e=.5,t=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=e,u=(t-e)/s,p=new D,g=new me;for(let v=0;v<=s;v++){for(let f=0;f<=i;f++){let m=a+f/i*r;p.x=d*Math.cos(m),p.y=d*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<s;v++){let f=v*(i+1);for(let m=0;m<i;m++){let x=m+f,M=x,_=x+i+1,T=x+i+2,C=x+1;o.push(M,_,C),o.push(_,T,C)}}this.setIndex(o),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var hn=class n extends yt{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(r+o,Math.PI),l=0,h=[],d=new D,u=new D,p=[],g=[],v=[],f=[];for(let m=0;m<=i;m++){let x=[],M=m/i,_=r+M*o,T=e*Math.cos(_),C=Math.sqrt(e*e-T*T),y=0;m===0&&r===0?y=.5/t:m===i&&c===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let P=E/t,A=s+P*a;d.x=-C*Math.cos(A),d.y=T,d.z=C*Math.sin(A),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),f.push(P+y,1-M),x.push(l++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<t;x++){let M=h[m][x+1],_=h[m][x],T=h[m+1][x],C=h[m+1][x+1];(m!==0||r>0)&&p.push(M,_,C),(m!==i-1||c<Math.PI)&&p.push(_,T,C)}this.setIndex(p),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(v,3)),this.setAttribute("uv",new Je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $i=class n extends yt{constructor(e=1,t=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new D,p=new D,g=new D;for(let v=0;v<=i;v++){let f=r+v/i*o;for(let m=0;m<=s;m++){let x=m/s*a;p.x=(e+t*Math.cos(f))*Math.cos(x),p.y=(e+t*Math.cos(f))*Math.sin(x),p.z=t*Math.sin(f),l.push(p.x,p.y,p.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),g.subVectors(p,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(v/i)}}for(let v=1;v<=i;v++)for(let f=1;f<=s;f++){let m=(s+1)*v+f-1,x=(s+1)*(v-1)+f-1,M=(s+1)*(v-1)+f,_=(s+1)*v+f;c.push(m,x,_),c.push(x,M,_)}this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var An=class n extends yt{constructor(e=new qi(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:a};let r=e.computeFrenetFrames(t,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new D,c=new D,l=new me,h=new D,d=[],u=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Je(d,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(p,2));function v(){for(let M=0;M<t;M++)f(M);f(a===!1?t:0),x(),m()}function f(M){h=e.getPointAt(M/t,h);let _=r.normals[M],T=r.binormals[M];for(let C=0;C<=s;C++){let y=C/s*Math.PI*2,E=Math.sin(y),P=-Math.cos(y);c.x=P*_.x+E*T.x,c.y=P*_.y+E*T.y,c.z=P*_.z+E*T.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,d.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=t;M++)for(let _=1;_<=s;_++){let T=(s+1)*(M-1)+(_-1),C=(s+1)*M+(_-1),y=(s+1)*M+_,E=(s+1)*(M-1)+_;g.push(T,C,E),g.push(C,y,E)}}function x(){for(let M=0;M<=t;M++)for(let _=0;_<=s;_++)l.x=M/t,l.y=_/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new xf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ln(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Gh(s))s.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Gh(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Ot(n){let e={};for(let t=0;t<n.length;t++){let i=Ln(n[t]);for(let s in i)e[s]=i[s]}return e}function Gh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function _f(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function cl(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var Nn={clone:Ln,merge:Ot},Sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends Vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sf,this.fragmentShader=bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ln(e.uniforms),this.uniformsGroups=_f(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[i].value=new me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new lt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ke().fromArray(s.value);break;case"m4":this.uniforms[i].value=new st().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Rr=class extends At{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$t=class extends Vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ta=class extends $t{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return We(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Pr=class extends Vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dr=class extends Vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Jn(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ir(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var dn=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],a=t[i-1];i:{e:{let r;t:{n:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=a,a=t[--i-1],e>=a)break e}r=i,i=0;break t}break i}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lr=class extends dn{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cc,endingEnd:Cc}}intervalChanged_(e,t,i){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],c=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case wc:a=e,o=2*t-i;break;case Ac:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case wc:r=e,c=2*i-t;break;case Ac:r=1,c=i+s[1]-s[0];break;default:r=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),v=g*g,f=v*g,m=-u*f+2*u*v-u*g,x=(1+u)*f+(-1.5-2*u)*v+(-.5+u)*g+1,M=(-1-p)*f+(1.5+p)*v+.5*g,_=p*f-p*v;for(let T=0;T!==o;++T)a[T]=m*r[h+T]+x*r[l+T]+M*r[c+T]+_*r[d+T];return a}},Nr=class extends dn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)a[u]=r[l+u]*d+r[c+u]*h;return a}},Fr=class extends dn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},kr=class extends dn{interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-t)/(s-t),v=1-g;for(let f=0;f!==o;++f)a[f]=r[l+f]*v+r[c+f]*g;return a}let u=o*2,p=e-1;for(let g=0;g!==o;++g){let v=r[l+g],f=r[c+g],m=p*u+g*2,x=d[m],M=d[m+1],_=e*u+g*2,T=h[_],C=h[_+1],y=Ef(i,t,x,T,s);a[g]=Fd(y,v,M,C,f)}return a}};function Fd(n,e,t,i,s){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*s}function Mf(n,e,t,i,s){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(s-i)}function Ef(n,e,t,i,s){let a=(n-e)/(s-e);for(let r=0;r<8;r++){let o=Fd(a,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Mf(a,e,t,i,s);if(Math.abs(c)<1e-10)break;a=Math.max(0,Math.min(1,a-o/c))}return a}var jt=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jn(t,this.TimeBufferType),this.values=Jn(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Jn(e.times,Array),values:Jn(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ir(e.settings)&&(i.settings={inTangents:Jn(e.settings.inTangents,Array),outTangents:Jn(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Fr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new kr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ks:t=this.InterpolantFactoryMethodDiscrete;break;case mr:t=this.InterpolantFactoryMethodLinear;break;case ar:t=this.InterpolantFactoryMethodSmooth;break;case Tc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return De("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ks;case this.InterpolantFactoryMethodLinear:return mr;case this.InterpolantFactoryMethodSmooth:return ar;case this.InterpolantFactoryMethodBezier:return Tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ir(this.settings)&&(Vh(this.settings.inTangents,e),Vh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ir(this.settings)&&(Hh(this.settings.inTangents,e),Hh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Ne("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(r!==null&&r>c){Ne("KeyframeTrack: Out of order keys.",this,o,c,r),e=!1;break}r=c}if(s!==void 0&&Hu(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ne("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ar,a=e.length-1,r=1;for(let o=1;o<a;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){let v=t[d+g];if(v!==t[u+g]||v!==t[p+g]){c=!0;break}}}if(c){if(o!==r){e[r]=e[o];let d=o*i,u=r*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,c=r*i,l=0;l!==i;++l)t[c+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ir(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Hh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}jt.prototype.ValueTypeName="";jt.prototype.TimeBufferType=Float32Array;jt.prototype.ValueBufferType=Float32Array;jt.prototype.DefaultInterpolation=mr;var un=class extends jt{constructor(e,t,i){super(e,t,i)}};un.prototype.ValueTypeName="bool";un.prototype.ValueBufferType=Array;un.prototype.DefaultInterpolation=ks;un.prototype.InterpolantFactoryMethodLinear=void 0;un.prototype.InterpolantFactoryMethodSmooth=void 0;var Ur=class extends jt{constructor(e,t,i,s){super(e,t,i,s)}};Ur.prototype.ValueTypeName="color";var zr=class extends jt{constructor(e,t,i,s){super(e,t,i,s)}};zr.prototype.ValueTypeName="number";var Or=class extends dn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)wi.slerpFlat(a,0,r,l-o,r,l,c);return a}},ia=class extends jt{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Or(this.times,this.values,this.getValueSize(),e)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var fn=class extends jt{constructor(e,t,i){super(e,t,i)}};fn.prototype.ValueTypeName="string";fn.prototype.ValueBufferType=Array;fn.prototype.DefaultInterpolation=ks;fn.prototype.InterpolantFactoryMethodLinear=void 0;fn.prototype.InterpolantFactoryMethodSmooth=void 0;var Br=class extends jt{constructor(e,t,i,s){super(e,t,i,s)}};Br.prototype.ValueTypeName="vector";var Gr=class{constructor(e,t,i){let s=this,a=!1,r=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kd=new Gr,Vr=class{constructor(e){this.manager=e!==void 0?e:kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Vr.DEFAULT_MATERIAL_NAME="__DEFAULT";var fs=class extends Pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},na=class extends fs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ec=new st,Wh=new D,qh=new D,sa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=Yt,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ln,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Wh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wh),qh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ec,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,c=s?s.x/a.x:0,l=s?s.y/a.y:0;e.coordinateSystem===ts||e.reversedDepth?t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nr=new D,sr=new wi,Ei=new D,aa=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nr,sr,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nr,sr,Ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(nr,sr,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nr,sr,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rn=new D,$h=new me,Zh=new me,zt=class extends aa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ec*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){rn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rn.x,rn.y).multiplyScalar(-e/rn.z),rn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rn.x,rn.y).multiplyScalar(-e/rn.z)}getViewSize(e,t){return this.getViewBounds(e,$h,Zh),t.subVectors(Zh,$h)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ec*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,t-=r.offsetY*i/l,s*=r.width/c,i*=r.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Rc=class extends sa{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0}},ra=class extends fs{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Rc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},In=class extends aa{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-e,r=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pc=class extends sa{constructor(){super(new In(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ps=class extends fs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new Pc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Kn=-90,Qn=1,ms=class extends Pt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(Kn,Qn,e,t);s.layers=this.layers,this.add(s);let a=new zt(Kn,Qn,e,t);a.layers=this.layers,this.add(a);let r=new zt(Kn,Qn,e,t);r.layers=this.layers,this.add(r);let o=new zt(Kn,Qn,e,t);o.layers=this.layers,this.add(o);let c=new zt(Kn,Qn,e,t);c.layers=this.layers,this.add(c);let l=new zt(Kn,Qn,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,c]=t;for(let l of t)this.remove(l);if(e===ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ts)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Hr=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},oa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Tf.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Tf(){this._document.hidden===!1&&this.reset()}var ll="\\[\\]\\.:\\/",Cf=new RegExp("["+ll+"]","g"),hl="[^"+ll+"]",wf="[^"+ll.replace("\\.","")+"]",Af=/((?:WC+[\/:])*)/.source.replace("WC",hl),If=/(WCOD+)?/.source.replace("WCOD",wf),Rf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hl),Pf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hl),Df=new RegExp("^"+Af+If+Rf+Pf+"$"),Lf=["material","materials","bones","map"],Dc=class{constructor(e,t,i){let s=i||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},rt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cf,"")}static parseTrackName(e){let t=Df.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);Lf.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[s];if(r===void 0){let l=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=Dc;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nv=new Float32Array(1);var Xh=new st,ca=class{constructor(e,t,i=0,s=1/0){this.ray=new rs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ss,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ne("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xh),this}intersectObject(e,t=!0,i=[]){return Lc(e,this,i,t),i.sort(Yh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,a=e.length;s<a;s++)Lc(e[s],this,i,t);return i.sort(Yh),i}};function Yh(n,e){return n.distance-e.distance}function Lc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let a=n.children;for(let r=0,o=a.length;r<o;r++)Lc(a[r],e,t,!0)}}var gl=class gl{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=s,this}};gl.prototype.isMatrix2=!0;var Nc=gl;function dl(n,e,t,i){let s=Nf(i);switch(t){case Qc:return n*e;case el:return n*e/s.components*s.byteLength;case Kr:return n*e/s.components*s.byteLength;case mn:return n*e*2/s.components*s.byteLength;case Qr:return n*e*2/s.components*s.byteLength;case jc:return n*e*3/s.components*s.byteLength;case vi:return n*e*4/s.components*s.byteLength;case jr:return n*e*4/s.components*s.byteLength;case fa:case pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case to:case no:return Math.max(n,16)*Math.max(e,8)/4;case eo:case io:return Math.max(n,8)*Math.max(e,8)/2;case so:case ao:case oo:case co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ro:case ya:case lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case po:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case mo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case go:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case vo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case xo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case _o:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case So:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case bo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Mo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Eo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case To:case Co:case wo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ao:case Io:return Math.ceil(n/4)*Math.ceil(e/4)*8;case va:case Ro:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nf(n){switch(n){case Yt:case Xc:return{byteLength:1,components:1};case xs:case Yc:case Dt:return{byteLength:2,components:1};case Yr:case Jr:return{byteLength:2,components:4};case gi:case Xr:case yi:return{byteLength:4,components:1};case Jc:case Kc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function su(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function kf(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}var Uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Of=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Wf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,$f=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Jf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Kf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,rp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,op=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,up="gl_FragColor = linearToOutputTexel( gl_FragColor );",fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Ap=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Np=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Fp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,$p=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,am=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Sm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Im=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Pm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Um=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Hm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Wm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,qm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ym=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Km=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,tg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ig=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ng=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ag=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,og=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,dg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ug=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ve={alphahash_fragment:Uf,alphahash_pars_fragment:zf,alphamap_fragment:Of,alphamap_pars_fragment:Bf,alphatest_fragment:Gf,alphatest_pars_fragment:Vf,aomap_fragment:Hf,aomap_pars_fragment:Wf,batching_pars_vertex:qf,batching_vertex:$f,begin_vertex:Zf,beginnormal_vertex:Xf,bsdfs:Yf,iridescence_fragment:Jf,bumpmap_pars_fragment:Kf,clipping_planes_fragment:Qf,clipping_planes_pars_fragment:jf,clipping_planes_pars_vertex:ep,clipping_planes_vertex:tp,color_fragment:ip,color_pars_fragment:np,color_pars_vertex:sp,color_vertex:ap,common:rp,defaultnormal_vertex:op,displacementmap_pars_vertex:cp,displacementmap_vertex:lp,emissivemap_fragment:hp,emissivemap_pars_fragment:dp,colorspace_fragment:up,colorspace_pars_fragment:fp,envmap_fragment:pp,envmap_common_pars_fragment:mp,envmap_pars_fragment:gp,envmap_pars_vertex:yp,envmap_physical_pars_fragment:Ap,envmap_vertex:vp,fog_vertex:xp,fog_pars_vertex:_p,fog_fragment:Sp,fog_pars_fragment:bp,gradientmap_pars_fragment:Mp,lightmap_pars_fragment:Ep,lights_lambert_fragment:Tp,lights_lambert_pars_fragment:Cp,lights_pars_begin:wp,lights_toon_fragment:Ip,lights_toon_pars_fragment:Rp,lights_phong_fragment:Pp,lights_phong_pars_fragment:Dp,lights_physical_fragment:Lp,lights_physical_pars_fragment:Np,lights_fragment_begin:Fp,lights_fragment_maps:kp,lights_fragment_end:Up,lightprobes_pars_fragment:zp,logdepthbuf_fragment:Op,logdepthbuf_pars_fragment:Bp,logdepthbuf_pars_vertex:Gp,logdepthbuf_vertex:Vp,map_fragment:Hp,map_pars_fragment:Wp,map_particle_fragment:qp,map_particle_pars_fragment:$p,metalnessmap_fragment:Zp,metalnessmap_pars_fragment:Xp,morphinstance_vertex:Yp,morphcolor_vertex:Jp,morphnormal_vertex:Kp,morphtarget_pars_vertex:Qp,morphtarget_vertex:jp,normal_fragment_begin:em,normal_fragment_maps:tm,normal_pars_fragment:im,normal_pars_vertex:nm,normal_vertex:sm,normalmap_pars_fragment:am,clearcoat_normal_fragment_begin:rm,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:cm,iridescence_pars_fragment:lm,opaque_fragment:hm,packing:dm,premultiplied_alpha_fragment:um,project_vertex:fm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:ym,shadowmap_pars_fragment:vm,shadowmap_pars_vertex:xm,shadowmap_vertex:_m,shadowmask_pars_fragment:Sm,skinbase_vertex:bm,skinning_pars_vertex:Mm,skinning_vertex:Em,skinnormal_vertex:Tm,specularmap_fragment:Cm,specularmap_pars_fragment:wm,tonemapping_fragment:Am,tonemapping_pars_fragment:Im,transmission_fragment:Rm,transmission_pars_fragment:Pm,uv_pars_fragment:Dm,uv_pars_vertex:Lm,uv_vertex:Nm,worldpos_vertex:Fm,background_vert:km,background_frag:Um,backgroundCube_vert:zm,backgroundCube_frag:Om,cube_vert:Bm,cube_frag:Gm,depth_vert:Vm,depth_frag:Hm,distance_vert:Wm,distance_frag:qm,equirect_vert:$m,equirect_frag:Zm,linedashed_vert:Xm,linedashed_frag:Ym,meshbasic_vert:Jm,meshbasic_frag:Km,meshlambert_vert:Qm,meshlambert_frag:jm,meshmatcap_vert:eg,meshmatcap_frag:tg,meshnormal_vert:ig,meshnormal_frag:ng,meshphong_vert:sg,meshphong_frag:ag,meshphysical_vert:rg,meshphysical_frag:og,meshtoon_vert:cg,meshtoon_frag:lg,points_vert:hg,points_frag:dg,shadow_vert:ug,shadow_frag:fg,sprite_vert:pg,sprite_frag:mg},ge={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Ri={basic:{uniforms:Ot([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Ot([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Ot([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Ot([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Ot([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Ot([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Ot([ge.points,ge.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Ot([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Ot([ge.common,ge.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Ot([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Ot([ge.sprite,ge.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:Ot([ge.common,ge.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:Ot([ge.lights,ge.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Ri.physical={uniforms:Ot([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Do={r:0,b:0,g:0},gg=new st,au=new ke;au.set(-1,0,0,0,1,0,0,0,1);function yg(n,e,t,i,s,a){let r=new Pe(0),o=s===!0?0:1,c,l,h=null,d=0,u=null;function p(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let _=x.backgroundBlurriness>0;M=e.get(M,_)}return M}function g(x){let M=!1,_=p(x);_===null?f(r,o):_&&_.isColor&&(f(_,1),M=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,M){let _=p(M);_&&_.isCubeTexture?(l===void 0&&(l=new qe(new ls(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:Ln(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,C,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(au),l.material.toneMapped=Ye.getTransfer(_.colorSpace)!==je,(h!==_||d!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new qe(new ea(2,2),new At({name:"BackgroundMaterial",uniforms:Ln(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(_.colorSpace)!==je,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function f(x,M){x.getRGB(Do,cl(n)),t.buffers.color.setClear(Do.r,Do.g,Do.b,M,a)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,M=1){r.set(x),o=M,f(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,f(r,o)},render:g,addToRenderList:v,dispose:m}}function vg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),a=s,r=!1;function o(N,k,H,R,V){let $=!1,B=d(N,R,H,k);a!==B&&(a=B,l(a.object)),$=p(N,R,H,V),$&&g(N,R,H,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),($||r)&&(r=!1,_(N,k,H,R),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return n.createVertexArray()}function l(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function d(N,k,H,R){let V=R.wireframe===!0,$=i[k.id];$===void 0&&($={},i[k.id]=$);let B=N.isInstancedMesh===!0?N.id:0,j=$[B];j===void 0&&(j={},$[B]=j);let W=j[H.id];W===void 0&&(W={},j[H.id]=W);let Q=W[V];return Q===void 0&&(Q=u(c()),W[V]=Q),Q}function u(N){let k=[],H=[],R=[];for(let V=0;V<t;V++)k[V]=0,H[V]=0,R[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:H,attributeDivisors:R,object:N,attributes:{},index:null}}function p(N,k,H,R){let V=a.attributes,$=k.attributes,B=0,j=H.getAttributes();for(let W in j)if(j[W].location>=0){let ee=V[W],Me=$[W];if(Me===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(Me=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(Me=N.instanceColor)),ee===void 0||ee.attribute!==Me||Me&&ee.data!==Me.data)return!0;B++}return a.attributesNum!==B||a.index!==R}function g(N,k,H,R){let V={},$=k.attributes,B=0,j=H.getAttributes();for(let W in j)if(j[W].location>=0){let ee=$[W];ee===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(ee=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(ee=N.instanceColor));let Me={};Me.attribute=ee,ee&&ee.data&&(Me.data=ee.data),V[W]=Me,B++}a.attributes=V,a.attributesNum=B,a.index=R}function v(){let N=a.newAttributes;for(let k=0,H=N.length;k<H;k++)N[k]=0}function f(N){m(N,0)}function m(N,k){let H=a.newAttributes,R=a.enabledAttributes,V=a.attributeDivisors;H[N]=1,R[N]===0&&(n.enableVertexAttribArray(N),R[N]=1),V[N]!==k&&(n.vertexAttribDivisor(N,k),V[N]=k)}function x(){let N=a.newAttributes,k=a.enabledAttributes;for(let H=0,R=k.length;H<R;H++)k[H]!==N[H]&&(n.disableVertexAttribArray(H),k[H]=0)}function M(N,k,H,R,V,$,B){B===!0?n.vertexAttribIPointer(N,k,H,V,$):n.vertexAttribPointer(N,k,H,R,V,$)}function _(N,k,H,R){v();let V=R.attributes,$=H.getAttributes(),B=k.defaultAttributeValues;for(let j in $){let W=$[j];if(W.location>=0){let Q=V[j];if(Q===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let ee=Q.normalized,Me=Q.itemSize,Ie=e.get(Q);if(Ie===void 0)continue;let Z=Ie.buffer,le=Ie.type,xe=Ie.bytesPerElement,Ae=le===n.INT||le===n.UNSIGNED_INT||Q.gpuType===Xr;if(Q.isInterleavedBufferAttribute){let ye=Q.data,Oe=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,pt=Q.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Le=0;Le<W.locationSize;Le++)m(W.location+Le,ye.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Le=0;Le<W.locationSize;Le++)f(W.location+Le);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Le=0;Le<W.locationSize;Le++)M(W.location+Le,Me/W.locationSize,le,ee,Oe*xe,(pt+Me/W.locationSize*Le)*xe,Ae)}else{if(Q.isInstancedBufferAttribute){for(let ye=0;ye<W.locationSize;ye++)m(W.location+ye,Q.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ye=0;ye<W.locationSize;ye++)f(W.location+ye);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ye=0;ye<W.locationSize;ye++)M(W.location+ye,Me/W.locationSize,le,ee,Me*xe,Me/W.locationSize*ye*xe,Ae)}}else if(B!==void 0){let ee=B[j];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(W.location,ee);break;case 3:n.vertexAttrib3fv(W.location,ee);break;case 4:n.vertexAttrib4fv(W.location,ee);break;default:n.vertexAttrib1fv(W.location,ee)}}}}x()}function T(){P();for(let N in i){let k=i[N];for(let H in k){let R=k[H];for(let V in R){let $=R[V];for(let B in $)h($[B].object),delete $[B];delete R[V]}}delete i[N]}}function C(N){if(i[N.id]===void 0)return;let k=i[N.id];for(let H in k){let R=k[H];for(let V in R){let $=R[V];for(let B in $)h($[B].object),delete $[B];delete R[V]}}delete i[N.id]}function y(N){for(let k in i){let H=i[k];for(let R in H){let V=H[R];if(V[N.id]===void 0)continue;let $=V[N.id];for(let B in $)h($[B].object),delete $[B];delete V[N.id]}}}function E(N){for(let k in i){let H=i[k],R=N.isInstancedMesh===!0?N.id:0,V=H[R];if(V!==void 0){for(let $ in V){let B=V[$];for(let j in B)h(B[j].object),delete B[j];delete V[$]}delete H[R],Object.keys(H).length===0&&delete i[k]}}}function P(){A(),r=!0,a!==s&&(a=s,l(a.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:C,releaseStatesOfObject:E,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:f,disableUnusedAttributes:x}}function xg(n,e,t){let i;function s(c){i=c}function a(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function r(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let p=0;p<h;p++)u+=l[p];t.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function _g(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(y){return!(y!==vi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let E=y===Dt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Yt&&y!==yi&&!E&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(De("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:_,maxSamples:T,samples:C}}function Sg(n){let e=this,t=null,i=0,s=!1,a=!1,r=new pi,o=new ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,v=d.clipIntersection,f=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||a&&!f)a?h(null):l();else{let x=a?0:i,M=x*4,_=m.clippingState||null;c.value=_,_=h(g,u,M,p);for(let T=0;T!==M;++T)_[T]=t[T];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,p,g){let v=d!==null?d.length:0,f=null;if(v!==0){if(f=c.value,g!==!0||f===null){let m=p+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(f===null||f.length<m)&&(f=new Float32Array(m));for(let M=0,_=p;M!==v;++M,_+=4)r.copy(d[M]).applyMatrix4(x,o),r.normal.toArray(f,_),f[_+3]=r.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}var ba=class extends _t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new $s(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ls(5,5,5),a=new At({name:"CubemapFromEquirect",uniforms:Ln(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:Zi});a.uniforms.tEquirect.value=t;let r=new qe(s,a),o=t.minFilter;return t.minFilter===Xi&&(t.minFilter=Ht),new ms(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}},Ud=256,bg=3,Mg=20,ru=256,ou=16,Eg=3,Tg=new D,Cg=new Pe,No=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ms(1,10,null),this._boxMesh=new qe(new ls(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){let{size:r=256,position:o=Tg}=a,c=this._renderer;this._setSize(r);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(Cg));let f=new ms(i,s,h);return f.position.copy(o),f.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ud,Ld(e))}_fromTexture(e,t){e.mapping===Pn||e.mapping===vs?this._setSize(e.image.length===0?Ud:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=zd(e,!1,!1),i=Math.log2(e)-bg;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Pn||e.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Od()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=wg(),this._integrationMaterial=Ag());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/ou);for(let r=0;r<=i;r++){let o=n.lodToRoughness(r,i);if(r>i-Eg)a.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(ru*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ig());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(a,0,i)}};function zd(n,e,t){return new ba(n,{minFilter:Xi,generateMipmaps:e,type:Dt,colorSpace:Us,depthBuffer:t})}function Ma(n,e,t){return new At({name:n,uniforms:e,vertexShader:Ve.cube_vert,fragmentShader:t,side:Zt,blending:Zi,depthTest:!1,depthWrite:!1})}function wg(){return Ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ru}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ag(){return Ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ou}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ig(){return Ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Od(){return Ma("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Bd(){return Ma("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Rg(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?r(u):a(u)}function a(u){if(u&&u.isTexture){let p=u.mapping;if(p===qr||p===$r)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new ba(g.height);return v.fromEquirectangularTexture(n,u),e.set(u,v),u.addEventListener("dispose",l),o(v.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===qr||p===$r,v=p===Pn||p===vs;if(g||v){let f=t.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new No(n)),f=g?i.fromEquirectangular(u,f):i.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),f.texture;if(f!==void 0)return f.texture;{let x=u.image;return g&&x&&x.height>0||v&&x&&c(x)?(i===null&&(i=new No(n)),f=g?i.fromEquirectangular(u):i.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,p){return p===qr?u.mapping=Pn:p===$r&&(u.mapping=vs),u}function c(u){let p=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&p++;return p===g}function l(u){let p=u.target;p.removeEventListener("dispose",l);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Pg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Cn("WebGLRenderer: "+i+" extension not supported."),s}}}function Dg(n,e,t,i){let s={},a=new WeakMap,r=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],r.unregister(g);let v=a.get(g);v&&(e.remove(v),a.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),r.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let f in v)e.update(v[f],n.ARRAY_BUFFER)}function d(g){let v=g.index,f=g.attributes.position,m=0;if(f===void 0)return;let x=v!==null?v.array.length:f.array.length/3-1,M=f.count>=65535?Ws:Hs,_=new M(Math.ceil(x/3)*6,1),T=_.array;if(v!==null){let y=v.array;m=v.version;for(let E=0,P=0;E<x;E+=3){let A=y[E+0],N=y[E+1],k=y[E+2];T[P++]=A,T[P++]=N,T[P++]=N,T[P++]=k,T[P++]=k,T[P++]=A}}else{m=f.version;for(let y=0,E=0;y<x;y+=3){let P=y+0,A=y+1,N=y+2;T[E++]=P,T[E++]=A,T[E++]=A,T[E++]=N,T[E++]=N,T[E++]=P}}_.version=m;let C=a.get(g);C&&e.remove(C),a.set(g,_)}function u(g){let v=a.get(g);if(v){let f=g.index;f!==null&&v.version<f.version&&d(g)}else d(g);return a.get(g)}function p(){for(let g in s){let v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:u,dispose:p}}function Lg(n,e,t){let i;function s(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function c(d,u){n.drawElements(i,u,a,d*r),t.update(u,i,1)}function l(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,a,d*r,p),t.update(u,i,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,d,0,p);let v=0;for(let f=0;f<p;f++)v+=u[f];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Ng(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:Ne("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Fg(n,e,t){let i=new WeakMap,s=new lt;function a(r,o,c){let l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let P=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let _=o.attributes.position.count*M,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let C=new Float32Array(_*T*4*d),y=new Bs(C,_,T,d);y.type=yi,y.needsUpdate=!0;let E=M*4;for(let A=0;A<d;A++){let N=f[A],k=m[A],H=x[A],R=_*T*4*A;for(let V=0;V<N.count;V++){let $=V*E;p===!0&&(s.fromBufferAttribute(N,V),C[R+$+0]=s.x,C[R+$+1]=s.y,C[R+$+2]=s.z,C[R+$+3]=0),g===!0&&(s.fromBufferAttribute(k,V),C[R+$+4]=s.x,C[R+$+5]=s.y,C[R+$+6]=s.z,C[R+$+7]=0),v===!0&&(s.fromBufferAttribute(H,V),C[R+$+8]=s.x,C[R+$+9]=s.y,C[R+$+10]=s.z,C[R+$+11]=H.itemSize===4?s.w:1)}}u={count:d,texture:y,size:new me(_,T)},i.set(o,u),o.addEventListener("dispose",P)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function kg(n,e,t,i,s){let a=new WeakMap;function r(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(a.get(u)!==h&&(e.update(u),a.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;a.get(p)!==h&&(p.update(),a.set(p,h))}return u}function o(){a=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var Ug={[Gc]:"LINEAR_TONE_MAPPING",[Vc]:"REINHARD_TONE_MAPPING",[Hc]:"CINEON_TONE_MAPPING",[da]:"ACES_FILMIC_TONE_MAPPING",[qc]:"AGX_TONE_MAPPING",[$c]:"NEUTRAL_TONE_MAPPING",[Wc]:"CUSTOM_TONE_MAPPING"};function zg(n,e,t,i,s,a){let r=new _t(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new yt;h.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Je([0,2,0,0,2,0],2));let d=new Rr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new qe(h,d),p=new In(-1,1,1,-1,0,1),g=null,v=null,f=!1,m,x=null,M=[],_=!1;this.setSize=function(T,C){r.setSize(T,C),o!==null&&o.setSize(T,C),c!==null&&c.setSize(T,C);for(let y=0;y<M.length;y++){let E=M[y];E.setSize&&E.setSize(T,C)}},this.setEffects=function(T){M=T,_=M.length>0&&M[0].isRenderPass===!0;let C=r.width,y=r.height;M.length>0&&o===null&&(o=new _t(C,y,{type:Dt,depthBuffer:!1,stencilBuffer:!1}),c=new _t(C,y,{type:Dt,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&M.some(P=>P.needsDepthTexture===!0);E!==(r.depthTexture!==null)&&(E===!0&&l===null&&(l=new Hi(C,y),a===!0&&(l.format=Yi,l.type=Dn)),r.dispose(),r.depthTexture=E?l:null,r.resolveDepthBuffer=E,r.storeMultisampledDepthBuffer=E);for(let P=0;P<M.length;P++){let A=M[P];A.setSize&&A.setSize(C,y),E&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(T,C){if(f||T.toneMapping===Ai&&M.length===0)return!1;if(x=C,C!==null){let y=C.width,E=C.height;(r.width!==y||r.height!==E)&&this.setSize(y,E)}return _===!1&&T.setRenderTarget(r),m=T.toneMapping,T.toneMapping=Ai,!0},this.hasRenderPass=function(){return _},this.end=function(T,C){T.toneMapping=m,f=!0;let y=r,E=o;for(let P=0;P<M.length;P++){let A=M[P];A.enabled!==!1&&(A.render(T,E,y,C),A.needsSwap!==!1&&(y=E,E=E===o?c:o))}if(g!==T.outputColorSpace||v!==T.toneMapping){g=T.outputColorSpace,v=T.toneMapping,d.defines={},Ye.getTransfer(g)===je&&(d.defines.SRGB_TRANSFER="");let P=Ug[v];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(x),T.render(u,p),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var cu=new Wt,lu=new Hi(1,1),hu=new Zs(1),du=new Bs,uu=new xr,fu=new $s,Gd=[],Vd=[],Hd=new Float32Array(16),Wd=new Float32Array(9),qd=new Float32Array(4);function Ss(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,a=Gd[s];if(a===void 0&&(a=new Float32Array(s),Gd[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function St(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ko(n,e){let t=Vd[e];t===void 0&&(t=new Int32Array(e),Vd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Og(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Bg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2fv(this.addr,e),bt(t,e)}}function Gg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;n.uniform3fv(this.addr,e),bt(t,e)}}function Vg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4fv(this.addr,e),bt(t,e)}}function Hg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(St(t,i))return;qd.set(i),n.uniformMatrix2fv(this.addr,!1,qd),bt(t,i)}}function Wg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(St(t,i))return;Wd.set(i),n.uniformMatrix3fv(this.addr,!1,Wd),bt(t,i)}}function qg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(St(t,i))return;Hd.set(i),n.uniformMatrix4fv(this.addr,!1,Hd),bt(t,i)}}function $g(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Zg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2iv(this.addr,e),bt(t,e)}}function Xg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;n.uniform3iv(this.addr,e),bt(t,e)}}function Yg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4iv(this.addr,e),bt(t,e)}}function Jg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Kg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2uiv(this.addr,e),bt(t,e)}}function Qg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;n.uniform3uiv(this.addr,e),bt(t,e)}}function jg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4uiv(this.addr,e),bt(t,e)}}function Uo(n){return n.version===0&&(n.compareFunction=nl,n.needsUpdate=!0),n}function e0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=Uo(lu):a=cu,t.setTexture2D(e||a,s)}function t0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||uu,s)}function i0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Uo(hu):a=fu,t.setTextureCube(e||a,s)}function n0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||du,s)}function s0(n){switch(n){case 5126:return Og;case 35664:return Bg;case 35665:return Gg;case 35666:return Vg;case 35674:return Hg;case 35675:return Wg;case 35676:return qg;case 5124:case 35670:return $g;case 35667:case 35671:return Zg;case 35668:case 35672:return Xg;case 35669:case 35673:return Yg;case 5125:return Jg;case 36294:return Kg;case 36295:return Qg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return n0}}function a0(n,e){n.uniform1fv(this.addr,e)}function r0(n,e){let t=Ss(e,this.size,2);n.uniform2fv(this.addr,t)}function o0(n,e){let t=Ss(e,this.size,3);n.uniform3fv(this.addr,t)}function c0(n,e){let t=Ss(e,this.size,4);n.uniform4fv(this.addr,t)}function l0(n,e){let t=Ss(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function h0(n,e){let t=Ss(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function d0(n,e){let t=Ss(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function u0(n,e){n.uniform1iv(this.addr,e)}function f0(n,e){n.uniform2iv(this.addr,e)}function p0(n,e){n.uniform3iv(this.addr,e)}function m0(n,e){n.uniform4iv(this.addr,e)}function g0(n,e){n.uniform1uiv(this.addr,e)}function y0(n,e){n.uniform2uiv(this.addr,e)}function v0(n,e){n.uniform3uiv(this.addr,e)}function x0(n,e){n.uniform4uiv(this.addr,e)}function _0(n,e,t){let i=this.cache,s=e.length,a=ko(t,s);St(i,a)||(n.uniform1iv(this.addr,a),bt(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=Uo(lu):r=cu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function S0(n,e,t){let i=this.cache,s=e.length,a=ko(t,s);St(i,a)||(n.uniform1iv(this.addr,a),bt(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||uu,a[r])}function b0(n,e,t){let i=this.cache,s=e.length,a=ko(t,s);St(i,a)||(n.uniform1iv(this.addr,a),bt(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Uo(hu):r=fu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function M0(n,e,t){let i=this.cache,s=e.length,a=ko(t,s);St(i,a)||(n.uniform1iv(this.addr,a),bt(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||du,a[r])}function E0(n){switch(n){case 5126:return a0;case 35664:return r0;case 35665:return o0;case 35666:return c0;case 35674:return l0;case 35675:return h0;case 35676:return d0;case 5124:case 35670:return u0;case 35667:case 35671:return f0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return g0;case 36294:return y0;case 36295:return v0;case 36296:return x0;case 35678:case 36198:case 36298:case 36306:case 35682:return _0;case 35679:case 36299:case 36307:return S0;case 35680:case 36300:case 36308:case 36293:return b0;case 36289:case 36303:case 36311:case 36292:return M0}}var xl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=s0(t.type)}},_l=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E0(t.type)}},Sl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],i)}}},yl=/(\w+)(\])?(\[|\.)?/g;function $d(n,e){n.seq.push(e),n.map[e.id]=e}function T0(n,e,t){let i=n.name,s=i.length;for(yl.lastIndex=0;;){let a=yl.exec(i),r=yl.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){$d(t,l===void 0?new xl(o,n,e):new _l(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Sl(o),$d(t,d)),t=d}}}var _s=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),c=e.getUniformLocation(t,o.name);T0(o,c,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){let a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function Zd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var C0=37297,w0=0;function A0(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}var Xd=new ke;function I0(n){Ye._getMatrix(Xd,Ye.workingColorSpace,n);let e=`mat3( ${Xd.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(n)){case zs:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Yd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+A0(n.getShaderSource(e),o)}else return a}function R0(n,e){let t=I0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var P0={[Gc]:"Linear",[Vc]:"Reinhard",[Hc]:"Cineon",[da]:"ACESFilmic",[qc]:"AgX",[$c]:"Neutral",[Wc]:"Custom"};function D0(n,e){let t=P0[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lo=new D;function L0(){Ye.getLuminanceCoefficients(Lo);let n=Lo.x.toFixed(4),e=Lo.y.toFixed(4),t=Lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function F0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function k0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=n.getActiveAttrib(e,s),r=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function Sa(n){return n!==""}function Jd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var U0=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(n){return n.replace(U0,z0)}function z0(n,e){let t=Ve[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bl(t)}var O0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(n){return n.replace(O0,B0)}function B0(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function jd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var G0={[la]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};function V0(n){return G0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H0={[vs]:"ENVMAP_MODE_REFRACTION"};function W0(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":H0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var q0={[Bc]:"ENVMAP_BLENDING_MULTIPLY",[yd]:"ENVMAP_BLENDING_MIX",[vd]:"ENVMAP_BLENDING_ADD"};function $0(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":q0[n.combine]||"ENVMAP_BLENDING_NONE"}function Z0(n,e,t,i){let s=n.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,c=V0(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=W0(t),d=$0(t),u=N0(t),p=F0(a),g=s.createProgram(),v,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Sa).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Sa).join(`
`),f.length>0&&(f+=`
`)):(v=[jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),f=[jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Ai?D0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,R0("linearToOutputTexel",t.outputColorSpace),L0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sa).join(`
`)),r=bl(r),r=Jd(r,t),r=Kd(r,t),o=bl(o),o=Jd(o,t),o=Kd(o,t),r=Qd(r),o=Qd(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",t.glslVersion===sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=m+v+r,M=m+f+o,_=Zd(s,s.VERTEX_SHADER,x),T=Zd(s,s.FRAGMENT_SHADER,M);s.attachShader(g,_),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(A){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(_)||"",H=s.getShaderInfoLog(T)||"",R=N.trim(),V=k.trim(),$=H.trim(),B=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,_,T);else{let W=Yd(s,_,"vertex"),Q=Yd(s,T,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+R+`
`+W+`
`+Q)}else R!==""?De("WebGLProgram: Program Info Log:",R):(V===""||$==="")&&(j=!1);j&&(A.diagnostics={runnable:B,programLog:R,vertexShader:{log:V,prefix:v},fragmentShader:{log:$,prefix:f}})}s.deleteShader(_),s.deleteShader(T),y=new _s(s,g),E=k0(s,g)}let y;this.getUniforms=function(){return y===void 0&&C(this),y};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,C0)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=w0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=T,this}var X0=0,Ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new El(e),t.set(e,i)),i}},El=class{constructor(e){this.id=X0++,this.code=e,this.usedTimes=0}};function Y0(n){return n===mn||n===ya||n===va}function J0(n,e,t,i,s,a){let r=new ss,o=new Ml,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,E,P,A,N,k){let H=A.fog,R=N.geometry,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,$=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,B=e.get(y.envMap||V,$),j=u[y.type],W=i.precision;y.precision!==null&&(W=i.getMaxPrecision(y.precision),W!==y.precision&&De("WebGLProgram.getParameters:",y.precision,"not supported, using",W,"instead."));let Q=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ee=Q!==void 0?Q.length:0,Me=0;R.morphAttributes.position!==void 0&&(Me=1),R.morphAttributes.normal!==void 0&&(Me=2),R.morphAttributes.color!==void 0&&(Me=3);let Ie,Z,le,xe;if(j){let pe=Ri[j];Ie=pe.vertexShader,Z=pe.fragmentShader}else{Ie=y.vertexShader,Z=y.fragmentShader;let pe=o.getVertexShaderStage(y),tt=o.getFragmentShaderStage(y);o.update(y,pe,tt),le=pe.id,xe=tt.id}let Ae=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),Oe=N.isInstancedMesh===!0,pt=N.isBatchedMesh===!0,Le=!!y.map,et=!!y.matcap,it=!!B,$e=it&&B.isPMREMTexture===!0,It=!!y.aoMap,vt=!!y.lightMap,Xt=!!y.bumpMap&&y.wireframe===!1,ht=!!y.normalMap,Si=!!y.displacementMap,Mt=!!y.emissiveMap,ti=!!y.metalnessMap,ii=!!y.roughnessMap,ni=y.anisotropy>0,F=y.clearcoat>0,si=y.diffuseRoughness>0,ot=y.dispersion>0,ct=y.retroreflectivity>0,ue=y.iridescence>0,xt=y.sheen>0,Re=y.transmission>0,Ue=ni&&!!y.anisotropyMap,w=F&&!!y.clearcoatMap,S=F&&!!y.clearcoatNormalMap,z=F&&!!y.clearcoatRoughnessMap,te=si&&!!y.diffuseRoughnessMap,K=ue&&!!y.iridescenceMap,se=ue&&!!y.iridescenceThicknessMap,he=xt&&!!y.sheenColorMap,X=xt&&!!y.sheenRoughnessMap,Y=!!y.specularMap,re=!!y.specularColorMap,I=!!y.specularIntensityMap,J=Re&&!!y.transmissionMap,q=Re&&!!y.thicknessMap,oe=!!y.gradientMap,ne=!!y.alphaMap,ae=y.alphaTest>0,Te=!!y.alphaHash,Ge=!!y.extensions,ie=Ai;y.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(ie=n.toneMapping);let Ce=$e?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Be={shaderID:j,shaderType:y.type,shaderName:y.name,vertexShader:Ie,fragmentShader:Z,defines:y.defines,customVertexShaderID:le,customFragmentShaderID:xe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:W,batching:pt,batchingColor:pt&&N._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&N.instanceColor!==null,instancingMorph:Oe&&N.morphTexture!==null,outputColorSpace:Ae===null?n.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:Ye.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Le,matcap:et,envMap:it,envMapMode:it&&B.mapping,envMapPMREM:$e,envMapMaxLod:$e?Ce.length-1:null,envMapSize:$e?Ce[0].width:null,aoMap:It,lightMap:vt,bumpMap:Xt,normalMap:ht,displacementMap:Si,emissiveMap:Mt,normalMapObjectSpace:ht&&y.normalMapType===Sd,normalMapTangentSpace:ht&&y.normalMapType===Po,packedNormalMap:ht&&y.normalMapType===Po&&Y0(y.normalMap.format),metalnessMap:ti,roughnessMap:ii,anisotropy:ni,anisotropyMap:Ue,clearcoat:F,clearcoatMap:w,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:si,diffuseRoughnessMap:te,dispersion:ot,retroreflection:ct,iridescence:ue,iridescenceMap:K,iridescenceThicknessMap:se,sheen:xt,sheenColorMap:he,sheenRoughnessMap:X,specularMap:Y,specularColorMap:re,specularIntensityMap:I,transmission:Re,transmissionMap:J,thicknessMap:q,gradientMap:oe,opaque:y.transparent===!1&&y.blending===ys&&y.alphaToCoverage===!1,alphaMap:ne,alphaTest:ae,alphaHash:Te,combine:y.combine,mapUv:Le&&p(y.map.channel),aoMapUv:It&&p(y.aoMap.channel),lightMapUv:vt&&p(y.lightMap.channel),bumpMapUv:Xt&&p(y.bumpMap.channel),normalMapUv:ht&&p(y.normalMap.channel),displacementMapUv:Si&&p(y.displacementMap.channel),emissiveMapUv:Mt&&p(y.emissiveMap.channel),metalnessMapUv:ti&&p(y.metalnessMap.channel),roughnessMapUv:ii&&p(y.roughnessMap.channel),anisotropyMapUv:Ue&&p(y.anisotropyMap.channel),clearcoatMapUv:w&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:se&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:he&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:X&&p(y.sheenRoughnessMap.channel),specularMapUv:Y&&p(y.specularMap.channel),specularColorMapUv:re&&p(y.specularColorMap.channel),specularIntensityMapUv:I&&p(y.specularIntensityMap.channel),transmissionMapUv:J&&p(y.transmissionMap.channel),thicknessMapUv:q&&p(y.thicknessMap.channel),alphaMapUv:ne&&p(y.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ht||ni),vertexNormals:!!R.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!R.attributes.uv&&(Le||ne),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||R.attributes.normal===void 0&&ht===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ye,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Me,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:k.filter(pe=>pe.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:Le&&y.map.isVideoTexture===!0&&Ye.getTransfer(y.map.colorSpace)===je,decodeVideoTextureEmissive:Mt&&y.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(y.emissiveMap.colorSpace)===je,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ei,flipSided:y.side===Zt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ge&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&y.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function v(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)E.push(P),E.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(f(E,y),m(E,y),E.push(n.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function f(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapPMREM),y.push(E.envMapMaxLod),y.push(E.envMapSize),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.diffuseRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.numSunLights),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numSunLightShadows),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.numLightProbeGrids),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function m(y,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),y.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),y.push(r.mask)}function x(y){let E=u[y.type],P;if(E){let A=Ri[E];P=Nn.clone(A.uniforms)}else P=y.uniforms;return P}function M(y,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new Z0(n,E,y,s),l.push(P),h.set(E,P)),P}function _(y){if(--y.usedTimes===0){let E=l.indexOf(y);l[E]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function T(y){o.remove(y)}function C(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:M,releaseProgram:_,releaseShaderCache:T,programs:l,dispose:C}}function K0(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,c){n.get(r)[o]=c}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function Q0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function eu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function tu(){let n=[],e=0,t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,v,f,m){let x=n[e];return x===void 0?(x={id:u.id,object:u,geometry:p,material:g,materialVariant:r(u),groupOrder:v,renderOrder:u.renderOrder,z:f,group:m},n[e]=x):(x.id=u.id,x.object=u,x.geometry=p,x.material=g,x.materialVariant=r(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=f,x.group=m),e++,x}function c(u,p,g,v,f,m,x){x.reversedDepth===!0&&(f=-f);let M=o(u,p,g,v,f,m);g.transmission>0?i.push(M):g.transparent===!0?s.push(M):t.push(M)}function l(u,p,g,v,f,m){let x=o(u,p,g,v,f,m);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function h(u,p){t.length>1&&t.sort(u||Q0),i.length>1&&i.sort(p||eu),s.length>1&&s.sort(p||eu)}function d(){for(let u=e,p=n.length;u<p;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:c,unshift:l,finish:d,sort:h}}function j0(){let n=new WeakMap;function e(i,s){let a=n.get(i),r;return a===void 0?(r=new tu,n.set(i,[r])):s>=a.length?(r=new tu,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function ey(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Pe};break;case"SpotLight":t={position:new D,direction:new D,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function ty(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var iy=0;function ny(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function sy(n){let e=new ey,t=ty(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let s=new D,a=new st,r=new st;function o(l){let h=0,d=0,u=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let p=0,g=0,v=0,f=0,m=0,x=0,M=0,_=0,T=0,C=0,y=0,E=0,P=0,A=0;l.sort(ny);for(let k=0,H=l.length;k<H;k++){let R=l[k],V=R.color,$=R.intensity,B=R.distance,j=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===mn?j=R.shadow.map.texture:j=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=V.r*$,d+=V.g*$,u+=V.b*$;else if(R.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(R.sh.coefficients[W],$);A++}else if(R.isSunLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,ee=t.get(R);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[g]=ee,i.sunShadowMap[g]=j;let Me=Q.getViewportCount();for(let Ie=0;Ie<Me;Ie++)i.sunShadowMatrix[v+Ie]=Q.getMatrix(Ie),i.sunShadowCascade[v+Ie]=Q._cascadeData[Ie];v+=Me,g++}i.sun[p]=W,p++}else if(R.isDirectionalLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,ee=t.get(R);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,i.directionalShadow[f]=ee,i.directionalShadowMap[f]=j,i.directionalShadowMatrix[f]=R.shadow.matrix,T++}i.directional[f]=W,f++}else if(R.isSpotLight){let W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(V).multiplyScalar($),W.distance=B,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,i.spot[x]=W;let Q=R.shadow;if(R.map&&(i.spotLightMap[E]=R.map,E++,Q.updateMatrices(R),R.castShadow&&P++),i.spotLightMatrix[x]=Q.matrix,R.castShadow){let ee=t.get(R);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,i.spotShadow[x]=ee,i.spotShadowMap[x]=j,y++}x++}else if(R.isRectAreaLight){let W=e.get(R);W.color.copy(V).multiplyScalar($),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),i.rectArea[M]=W,M++}else if(R.isPointLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let Q=R.shadow,ee=t.get(R);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,ee.shadowCameraNear=Q.camera.near,ee.shadowCameraFar=Q.camera.far,i.pointShadow[m]=ee,i.pointShadowMap[m]=j,i.pointShadowMatrix[m]=R.shadow.matrix,C++}i.point[m]=W,m++}else if(R.isHemisphereLight){let W=e.get(R);W.skyColor.copy(R.color).multiplyScalar($),W.groundColor.copy(R.groundColor).multiplyScalar($),i.hemi[_]=W,_++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let N=i.hash;(N.sunLength!==p||N.directionalLength!==f||N.pointLength!==m||N.spotLength!==x||N.rectAreaLength!==M||N.hemiLength!==_||N.numSunShadows!==g||N.numDirectionalShadows!==T||N.numPointShadows!==C||N.numSpotShadows!==y||N.numSpotMaps!==E||N.numLightProbes!==A)&&(i.sun.length=p,i.directional.length=f,i.spot.length=x,i.rectArea.length=M,i.point.length=m,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+E-P,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=A,N.sunLength=p,N.directionalLength=f,N.pointLength=m,N.spotLength=x,N.rectAreaLength=M,N.hemiLength=_,N.numSunShadows=g,N.numDirectionalShadows=T,N.numPointShadows=C,N.numSpotShadows=y,N.numSpotMaps=E,N.numLightProbes=A,i.version=iy++)}function c(l,h){let d=0,u=0,p=0,g=0,v=0,f=0,m=h.matrixWorldInverse;for(let x=0,M=l.length;x<M;x++){let _=l[x];if(_.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(_.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let T=i.rectArea[v];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),r.identity(),a.copy(_.matrixWorld),a.premultiply(m),r.extractRotation(a),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),v++}else if(_.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let T=i.hemi[f];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),f++}}}return{setup:o,setupView:c,state:i}}function iu(n){let e=new sy(n),t=[],i=[],s=[];function a(d){h.camera=d,t.length=0,i.length=0,s.length=0}function r(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function ay(n){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new iu(n),e.set(s,[o])):a>=r.length?(o=new iu(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,cy=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],ly=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],nu=new st,_a=new D,vl=new D;function hy(n,e,t){let i=new ln,s=new me,a=new me,r=new lt,o=new Pr,c=new Dr,l={},h=t.maxTextureSize,d={[pn]:Zt,[Zt]:pn,[ei]:ei},u=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:ry,fragmentShader:oy}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new yt;g.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new qe(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=la;let m=this.type;this.render=function(C,y,E){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||C.length===0)return;this.type===Qh&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=la);let P=n.getRenderTarget(),A=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Zi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let H=m!==this.type;H&&y.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(V=>V.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,V=C.length;R<V;R++){let $=C[R],B=$.shadow;if(B===void 0){De("WebGLShadowMap:",$,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let j=B.getFrameExtents();s.multiply(j),a.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/j.x),s.x=a.x*j.x,B.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/j.y),s.y=a.y*j.y,B.mapSize.y=a.y));let W=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||H===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===gs){if($.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new _t(s.x,s.y,{format:mn,type:Dt,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),B.map.texture.name=$.name+".shadowMap",B.map.depthTexture=new Hi(s.x,s.y,yi),B.map.depthTexture.name=$.name+".shadowMapDepth",B.map.depthTexture.format=Bi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=wt,B.map.depthTexture.magFilter=wt}else $.isPointLight?(B.map=new ba(s.x),B.map.depthTexture=new Zs(s.x,gi)):(B.map=new _t(s.x,s.y),B.map.depthTexture=new Hi(s.x,s.y,gi)),B.map.depthTexture.name=$.name+".shadowMap",B.map.depthTexture.format=Bi,this.type===la?(B.map.depthTexture.compareFunction=W?il:tl,B.map.depthTexture.minFilter=Ht,B.map.depthTexture.magFilter=Ht):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=wt,B.map.depthTexture.magFilter=wt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();$.isPointLight!==!0&&B.updateMatrices($,E);let ee=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:E.layers;for(let Me=0;Me<Q;Me++){let Ie=B.getCamera(Me);if($.isPointLight){let Z=B.camera,le=B.matrix,xe=$.distance||Z.far;xe!==Z.far&&(Z.far=xe,Z.updateProjectionMatrix()),_a.setFromMatrixPosition($.matrixWorld),Z.position.copy(_a),vl.copy(Z.position),vl.add(cy[Me]),Z.up.copy(ly[Me]),Z.lookAt(vl),Z.updateMatrixWorld(),le.makeTranslation(-_a.x,-_a.y,-_a.z),nu.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(nu,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,Me),n.clear();else{Me===0&&(n.setRenderTarget(B.map),n.clear());let Z=B.getViewport(Me);r.set(a.x*Z.x,a.y*Z.y,a.x*Z.z,a.y*Z.w),k.viewport(r)}i=B.getFrustum(Me),_(y,E,Ie,$,ee,this.type)}B.isPointLightShadow!==!0&&this.type===gs&&x(B,E),B.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(P,A,N)};function x(C,y){let E=e.update(v);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null?C.mapPass=new _t(s.x,s.y,{format:mn,type:Dt}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),u.uniforms.shadow_pass.value=C.map.depthTexture,u.uniforms.resolution.value.set(C.map.width,C.map.height),u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(y,null,E,u,v,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value.set(C.map.width,C.map.height),p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(y,null,E,p,v,null)}function M(C,y,E,P){let A=null,N=E.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(N!==void 0)A=N;else if(A=E.isPointLight===!0?c:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let k=A.uuid,H=y.uuid,R=l[k];R===void 0&&(R={},l[k]=R);let V=R[H];V===void 0&&(V=A.clone(),R[H]=V,y.addEventListener("dispose",T)),A=V}if(A.visible=y.visible,A.wireframe=y.wireframe,P===gs?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:d[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,E.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let k=n.properties.get(A);k.light=E}return A}function _(C,y,E,P,A,N){if(C.visible===!1)return;if(C.layers.test(A)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&N===gs)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,C.matrixWorld);let R=e.update(C),V=C.material;if(Array.isArray(V)){let $=R.groups;for(let B=0,j=$.length;B<j;B++){let W=$[B],Q=V[W.materialIndex];if(Q&&Q.visible){let ee=M(C,Q,P,N);C.onBeforeShadow(n,C,y,E,R,ee,W),n.renderBufferDirect(E,null,R,ee,C,W),C.onAfterShadow(n,C,y,E,R,ee,W)}}}else if(V.visible){let $=M(C,V,P,N);C.onBeforeShadow(n,C,y,E,R,$,null),n.renderBufferDirect(E,null,R,$,C,null),C.onAfterShadow(n,C,y,E,R,$,null)}}let H=C.children;for(let R=0,V=H.length;R<V;R++)_(H[R],y,E,P,A,N)}function T(C){C.target.removeEventListener("dispose",T);for(let E in l){let P=l[E],A=C.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function dy(n,e){function t(){let I=!1,J=new lt,q=null,oe=new lt(0,0,0,0);return{setMask:function(ne){q!==ne&&!I&&(n.colorMask(ne,ne,ne,ne),q=ne)},setLocked:function(ne){I=ne},setClear:function(ne,ae,Te,Ge,ie){ie===!0&&(ne*=Ge,ae*=Ge,Te*=Ge),J.set(ne,ae,Te,Ge),oe.equals(J)===!1&&(n.clearColor(ne,ae,Te,Ge),oe.copy(J))},reset:function(){I=!1,q=null,oe.set(-1,0,0,0)}}}function i(){let I=!1,J=!1,q=null,oe=null,ne=null;return{setReversed:function(ae){if(J!==ae){let Te=e.get("EXT_clip_control");ae?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),J=ae;let Ge=ne;ne=null,this.setClear(Ge)}},getReversed:function(){return J},setTest:function(ae){ae?ye(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(ae){q!==ae&&!I&&(n.depthMask(ae),q=ae)},setFunc:function(ae){if(J&&(ae=Dd[ae]),oe!==ae){switch(ae){case or:n.depthFunc(n.NEVER);break;case cr:n.depthFunc(n.ALWAYS);break;case lr:n.depthFunc(n.LESS);break;case es:n.depthFunc(n.LEQUAL);break;case hr:n.depthFunc(n.EQUAL);break;case dr:n.depthFunc(n.GEQUAL);break;case ur:n.depthFunc(n.GREATER);break;case fr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}oe=ae}},setLocked:function(ae){I=ae},setClear:function(ae){ne!==ae&&(ne=ae,J&&(ae=1-ae),n.clearDepth(ae))},reset:function(){I=!1,q=null,oe=null,ne=null,J=!1}}}function s(){let I=!1,J=null,q=null,oe=null,ne=null,ae=null,Te=null,Ge=null,ie=null;return{setTest:function(Ce){I||(Ce?ye(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(Ce){J!==Ce&&!I&&(n.stencilMask(Ce),J=Ce)},setFunc:function(Ce,Be,pe){(q!==Ce||oe!==Be||ne!==pe)&&(n.stencilFunc(Ce,Be,pe),q=Ce,oe=Be,ne=pe)},setOp:function(Ce,Be,pe){(ae!==Ce||Te!==Be||Ge!==pe)&&(n.stencilOp(Ce,Be,pe),ae=Ce,Te=Be,Ge=pe)},setLocked:function(Ce){I=Ce},setClear:function(Ce){ie!==Ce&&(n.clearStencil(Ce),ie=Ce)},reset:function(){I=!1,J=null,q=null,oe=null,ne=null,ae=null,Te=null,Ge=null,ie=null}}}let a=new t,r=new i,o=new s,c={},l=new WeakMap,h={},d={},u={},p=new WeakMap,g=[],v=null,f=!1,m=null,x=null,M=null,_=null,T=null,C=null,y=null,E=new Pe(0,0,0),P=0,A=!1,N=null,k=null,H=null,R=null,V=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,j=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=j>=2);let Q=null,ee={},Me=n.getParameter(n.SCISSOR_BOX),Ie=n.getParameter(n.VIEWPORT),Z=new lt().fromArray(Me),le=new lt().fromArray(Ie);function xe(I,J,q,oe){let ne=new Uint8Array(4),ae=n.createTexture();n.bindTexture(I,ae),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<q;Te++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,oe,0,n.RGBA,n.UNSIGNED_BYTE,ne):n.texImage2D(J+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ne);return ae}let Ae={};Ae[n.TEXTURE_2D]=xe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ae[n.TEXTURE_CUBE_MAP]=xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[n.TEXTURE_2D_ARRAY]=xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ae[n.TEXTURE_3D]=xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ye(n.DEPTH_TEST),r.setFunc(es),Xt(!1),ht(Fc),ye(n.CULL_FACE),It(Zi);function ye(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Oe(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function pt(I,J){return u[I]!==J?(n.bindFramebuffer(I,J),u[I]=J,I===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=J),I===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=J),!0):!1}function Le(I,J){let q=g,oe=!1;if(I){q=p.get(J),q===void 0&&(q=[],p.set(J,q));let ne=I.textures;if(q.length!==ne.length||q[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,Te=ne.length;ae<Te;ae++)q[ae]=n.COLOR_ATTACHMENT0+ae;q.length=ne.length,oe=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,oe=!0);oe&&n.drawBuffers(q)}function et(I){return v!==I?(n.useProgram(I),v=I,!0):!1}let it={[Rn]:n.FUNC_ADD,[ed]:n.FUNC_SUBTRACT,[td]:n.FUNC_REVERSE_SUBTRACT};it[id]=n.MIN,it[nd]=n.MAX;let $e={[sd]:n.ZERO,[ad]:n.ONE,[rd]:n.SRC_COLOR,[zc]:n.SRC_ALPHA,[ud]:n.SRC_ALPHA_SATURATE,[hd]:n.DST_COLOR,[cd]:n.DST_ALPHA,[od]:n.ONE_MINUS_SRC_COLOR,[Oc]:n.ONE_MINUS_SRC_ALPHA,[dd]:n.ONE_MINUS_DST_COLOR,[ld]:n.ONE_MINUS_DST_ALPHA,[fd]:n.CONSTANT_COLOR,[pd]:n.ONE_MINUS_CONSTANT_COLOR,[md]:n.CONSTANT_ALPHA,[gd]:n.ONE_MINUS_CONSTANT_ALPHA};function It(I,J,q,oe,ne,ae,Te,Ge,ie,Ce){if(I===Zi){f===!0&&(Oe(n.BLEND),f=!1);return}if(f===!1&&(ye(n.BLEND),f=!0),I!==jh){if(I!==m||Ce!==A){if((x!==Rn||T!==Rn)&&(n.blendEquation(n.FUNC_ADD),x=Rn,T=Rn),Ce)switch(I){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ha:n.blendFunc(n.ONE,n.ONE);break;case kc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ne("WebGLState: Invalid blending: ",I);break}else switch(I){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ha:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kc:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uc:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",I);break}M=null,_=null,C=null,y=null,E.set(0,0,0),P=0,m=I,A=Ce}return}ne=ne||J,ae=ae||q,Te=Te||oe,(J!==x||ne!==T)&&(n.blendEquationSeparate(it[J],it[ne]),x=J,T=ne),(q!==M||oe!==_||ae!==C||Te!==y)&&(n.blendFuncSeparate($e[q],$e[oe],$e[ae],$e[Te]),M=q,_=oe,C=ae,y=Te),(Ge.equals(E)===!1||ie!==P)&&(n.blendColor(Ge.r,Ge.g,Ge.b,ie),E.copy(Ge),P=ie),m=I,A=!1}function vt(I,J){I.side===ei?Oe(n.CULL_FACE):ye(n.CULL_FACE);let q=I.side===Zt;J&&(q=!q),Xt(q),I.blending===ys&&I.transparent===!1?It(Zi):It(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);let oe=I.stencilWrite;o.setTest(oe),oe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Mt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(I){N!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),N=I)}function ht(I){I!==Jh?(ye(n.CULL_FACE),I!==k&&(I===Fc?n.cullFace(n.BACK):I===Kh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),k=I}function Si(I){I!==H&&(B&&n.lineWidth(I),H=I)}function Mt(I,J,q){I?(ye(n.POLYGON_OFFSET_FILL),(R!==J||V!==q)&&(R=J,V=q,r.getReversed()&&(J=-J,q=-q),n.polygonOffset(J,q))):Oe(n.POLYGON_OFFSET_FILL)}function ti(I){I?ye(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function ii(I){I===void 0&&(I=n.TEXTURE0+$-1),Q!==I&&(n.activeTexture(I),Q=I)}function ni(I,J,q){q===void 0&&(Q===null?q=n.TEXTURE0+$-1:q=Q);let oe=ee[q];oe===void 0&&(oe={type:void 0,texture:void 0},ee[q]=oe),(oe.type!==I||oe.texture!==J)&&(Q!==q&&(n.activeTexture(q),Q=q),n.bindTexture(I,J||Ae[I]),oe.type=I,oe.texture=J)}function F(){let I=ee[Q];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function si(){try{n.compressedTexImage2D(...arguments)}catch(I){Ne("WebGLState:",I)}}function ot(){try{n.compressedTexImage3D(...arguments)}catch(I){Ne("WebGLState:",I)}}function ct(){try{n.texSubImage2D(...arguments)}catch(I){Ne("WebGLState:",I)}}function ue(){try{n.texSubImage3D(...arguments)}catch(I){Ne("WebGLState:",I)}}function xt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Ne("WebGLState:",I)}}function Re(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Ne("WebGLState:",I)}}function Ue(){try{n.texStorage2D(...arguments)}catch(I){Ne("WebGLState:",I)}}function w(){try{n.texStorage3D(...arguments)}catch(I){Ne("WebGLState:",I)}}function S(){try{n.texImage2D(...arguments)}catch(I){Ne("WebGLState:",I)}}function z(){try{n.texImage3D(...arguments)}catch(I){Ne("WebGLState:",I)}}function te(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function K(I,J){d[I]!==J&&(n.pixelStorei(I,J),d[I]=J)}function se(I){Z.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function he(I){le.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),le.copy(I))}function X(I,J){let q=l.get(J);q===void 0&&(q=new WeakMap,l.set(J,q));let oe=q.get(I);oe===void 0&&(oe=n.getUniformBlockIndex(J,I.name),n.uniformBlockBinding(J,oe,oe),q.set(I,oe))}function Y(I,J,q){let ne=l.get(J).get(I);c[ne]!==q&&(n.bindBufferBase(n.UNIFORM_BUFFER,ne,q),c[ne]=q)}function re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,ee={},u={},c={},p=new WeakMap,g=[],v=null,f=!1,m=null,x=null,M=null,_=null,T=null,C=null,y=null,E=new Pe(0,0,0),P=0,A=!1,N=null,k=null,H=null,R=null,V=null,Z.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ye,disable:Oe,bindFramebuffer:pt,drawBuffers:Le,useProgram:et,setBlending:It,setMaterial:vt,setFlipSided:Xt,setCullFace:ht,setLineWidth:Si,setPolygonOffset:Mt,setScissorTest:ti,activeTexture:ii,bindTexture:ni,unbindTexture:F,compressedTexImage2D:si,compressedTexImage3D:ot,texImage2D:S,texImage3D:z,pixelStorei:K,getParameter:te,updateUBOMapping:X,uniformBlockBinding:Y,texStorage2D:Ue,texStorage3D:w,texSubImage2D:ct,texSubImage3D:ue,compressedTexSubImage2D:xt,compressedTexSubImage3D:Re,scissor:se,viewport:he,reset:re}}function uy(n,e,t,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new me,h=new WeakMap,d=new Set,u,p=new WeakMap,g=new Set,v=new FinalizationRegistry(w=>g.delete(w)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,S){return f?new OffscreenCanvas(w,S):Os("canvas")}function x(w,S,z){let te=1,K=Ue(w);if((K.width>z||K.height>z)&&(te=z/Math.max(K.width,K.height)),te<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let se=Math.floor(te*K.width),he=Math.floor(te*K.height);u===void 0&&(u=m(se,he));let X=S?m(se,he):u;return X.width=se,X.height=he,X.getContext("2d").drawImage(w,0,0,se,he),De("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+se+"x"+he+")."),X}else return"data"in w&&De("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),w;return w}function M(w){return w.generateMipmaps}function _(w){n.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(w,S,z,te,K,se=!1){if(w!==null){if(n[w]!==void 0)return n[w];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let he;te&&(he=e.get("EXT_texture_norm16"),he||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=S;if(S===n.RED&&(z===n.FLOAT&&(X=n.R32F),z===n.HALF_FLOAT&&(X=n.R16F),z===n.UNSIGNED_BYTE&&(X=n.R8),z===n.UNSIGNED_SHORT&&he&&(X=he.R16_EXT),z===n.SHORT&&he&&(X=he.R16_SNORM_EXT)),S===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.R8UI),z===n.UNSIGNED_SHORT&&(X=n.R16UI),z===n.UNSIGNED_INT&&(X=n.R32UI),z===n.BYTE&&(X=n.R8I),z===n.SHORT&&(X=n.R16I),z===n.INT&&(X=n.R32I)),S===n.RG&&(z===n.FLOAT&&(X=n.RG32F),z===n.HALF_FLOAT&&(X=n.RG16F),z===n.UNSIGNED_BYTE&&(X=n.RG8),z===n.UNSIGNED_SHORT&&he&&(X=he.RG16_EXT),z===n.SHORT&&he&&(X=he.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RG8UI),z===n.UNSIGNED_SHORT&&(X=n.RG16UI),z===n.UNSIGNED_INT&&(X=n.RG32UI),z===n.BYTE&&(X=n.RG8I),z===n.SHORT&&(X=n.RG16I),z===n.INT&&(X=n.RG32I)),S===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RGB8UI),z===n.UNSIGNED_SHORT&&(X=n.RGB16UI),z===n.UNSIGNED_INT&&(X=n.RGB32UI),z===n.BYTE&&(X=n.RGB8I),z===n.SHORT&&(X=n.RGB16I),z===n.INT&&(X=n.RGB32I)),S===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),z===n.UNSIGNED_INT&&(X=n.RGBA32UI),z===n.BYTE&&(X=n.RGBA8I),z===n.SHORT&&(X=n.RGBA16I),z===n.INT&&(X=n.RGBA32I)),S===n.RGB&&(z===n.UNSIGNED_SHORT&&he&&(X=he.RGB16_EXT),z===n.SHORT&&he&&(X=he.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),S===n.RGBA){let Y=se?zs:Ye.getTransfer(K);z===n.FLOAT&&(X=n.RGBA32F),z===n.HALF_FLOAT&&(X=n.RGBA16F),z===n.UNSIGNED_BYTE&&(X=Y===je?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&he&&(X=he.RGBA16_EXT),z===n.SHORT&&he&&(X=he.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function y(w,S){let z;return w?S===null||S===gi||S===Dn?z=n.DEPTH24_STENCIL8:S===yi?z=n.DEPTH32F_STENCIL8:S===xs&&(z=n.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===gi||S===Dn?z=n.DEPTH_COMPONENT24:S===yi?z=n.DEPTH_COMPONENT32F:S===xs&&(z=n.DEPTH_COMPONENT16),z}function E(w,S){return M(w)===!0||w.isFramebufferTexture&&w.minFilter!==wt&&w.minFilter!==Ht?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function P(w){let S=new WeakRef(w);i.get(w).__ref=S,g.add(S),v.register(w,S,S)}function A(w){let S=i.get(w).__ref;S!==void 0&&(g.delete(S),v.unregister(S))}function N(w){H(w.target)}function k(w){R(w.target)}function H(w){w.removeEventListener("dispose",N),A(w),$(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&d.delete(w)}function R(w){w.removeEventListener("dispose",k),A(w),j(w)}function V(){for(let w of g){let S=w.deref();S!==void 0&&(S.isRenderTarget===!0?R(S):H(S))}g.clear(),d.clear()}function $(w){let S=i.get(w);if(S.__webglInit===void 0)return;let z=w.source,te=p.get(z);if(te){let K=te[S.__cacheKey];K.usedTimes--,K.usedTimes===0&&B(w),Object.keys(te).length===0&&p.delete(z)}i.remove(w)}function B(w){let S=i.get(w);n.deleteTexture(S.__webglTexture);let z=w.source,te=p.get(z);delete te[S.__cacheKey],r.memory.textures--}function j(w){let S=i.get(w);S.__depthDisposeCallback&&S.__depthDisposeCallback();let z=w.depthTexture;if(z&&z.renderTarget===w&&H(z),w.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let se=0;se<S.__webglFramebuffer[K].length;se++)n.deleteFramebuffer(S.__webglFramebuffer[K][se]);else n.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)n.deleteFramebuffer(S.__webglFramebuffer[K]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let te=w.textures;for(let K=0,se=te.length;K<se;K++){let he=i.get(te[K]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),r.memory.textures--),i.remove(te[K])}i.remove(w)}let W=0;function Q(){W=0}function ee(){return W}function Me(w){W=w}function Ie(){let w=W;return w>=s.maxTextures&&De("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,w}function Z(w){let S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.mipmapsAutoUpdate),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function le(w,S){let z=i.get(w);if(w.isVideoTexture&&xt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){let te=w.image;if(te===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(z,w,S);return}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+S)}function xe(w,S){let z=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){vt(z,w,S);return}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+S)}function Ae(w,S){let z=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){vt(z,w,S);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+S)}function ye(w,S){let z=i.get(w);if(w.version>0&&z.__version!==w.version){Xt(z,w,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+S)}let Oe={[Oi]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[pr]:n.MIRRORED_REPEAT},pt={[wt]:n.NEAREST,[xd]:n.NEAREST_MIPMAP_NEAREST,[ua]:n.NEAREST_MIPMAP_LINEAR,[Ht]:n.LINEAR,[Zr]:n.LINEAR_MIPMAP_NEAREST,[Xi]:n.LINEAR_MIPMAP_LINEAR},Le={[Md]:n.NEVER,[nl]:n.ALWAYS,[Ed]:n.LESS,[tl]:n.LEQUAL,[Td]:n.EQUAL,[il]:n.GEQUAL,[Cd]:n.GREATER,[wd]:n.NOTEQUAL};function et(w,S){if(S.type===yi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Ht||S.magFilter===Zr||S.magFilter===ua||S.magFilter===Xi||S.minFilter===Ht||S.minFilter===Zr||S.minFilter===ua||S.minFilter===Xi)&&De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,Oe[S.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Oe[S.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Oe[S.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,pt[S.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,pt[S.minFilter]),S.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Le[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===wt||S.minFilter!==ua&&S.minFilter!==Xi||S.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function it(w,S){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",N),P(S));let te=S.source,K=p.get(te);K===void 0&&(K={},p.set(te,K));let se=Z(S);if(se!==w.__cacheKey){K[se]===void 0&&(K[se]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,z=!0),K[se].usedTimes++;let he=K[w.__cacheKey];he!==void 0&&(K[w.__cacheKey].usedTimes--,he.usedTimes===0&&B(S)),w.__cacheKey=se,w.__webglTexture=K[se].texture}return z}function $e(w,S,z){return Math.floor(Math.floor(w/z)/S)}function It(w,S,z,te){let se=w.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,z,te,S.data);else{se.sort((I,J)=>I.start-J.start);let he=0;for(let I=1;I<se.length;I++){let J=se[he],q=se[I],oe=J.start+J.count,ne=$e(q.start,S.width,4),ae=$e(J.start,S.width,4);q.start<=oe+1&&ne===ae&&$e(q.start+q.count-1,S.width,4)===ne?J.count=Math.max(J.count,q.start+q.count-J.start):(++he,se[he]=q)}se.length=he+1;let X=t.getParameter(n.UNPACK_ROW_LENGTH),Y=t.getParameter(n.UNPACK_SKIP_PIXELS),re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let I=0,J=se.length;I<J;I++){let q=se[I],oe=Math.floor(q.start/4),ne=Math.ceil(q.count/4),ae=oe%S.width,Te=Math.floor(oe/S.width),Ge=ne,ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(n.TEXTURE_2D,0,ae,Te,Ge,ie,z,te,S.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,X),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(n.UNPACK_SKIP_ROWS,re)}}function vt(w,S,z){let te=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(te=n.TEXTURE_3D);let K=it(w,S),se=S.source;t.bindTexture(te,w.__webglTexture,n.TEXTURE0+z);let he=i.get(se);if(se.version!==he.__version||K===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ie=Ye.getPrimaries(Ye.workingColorSpace),Ce=S.colorSpace===Ji?null:Ye.getPrimaries(S.colorSpace),Be=S.colorSpace===Ji||ie===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let Y=x(S.image,!1,s.maxTextureSize);Y=Re(S,Y);let re=a.convert(S.format,S.colorSpace),I=a.convert(S.type),J=C(S.internalFormat,re,I,S.normalized,S.colorSpace,S.isVideoTexture);et(te,S);let q,oe=S.mipmaps,ne=S.isVideoTexture!==!0,ae=he.__version===void 0||K===!0,Te=se.dataReady,Ge=E(S,Y);if(S.isDepthTexture)J=y(S.format===Yi,S.type),ae&&(ne?t.texStorage2D(n.TEXTURE_2D,1,J,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,J,Y.width,Y.height,0,re,I,null));else if(S.isDataTexture)if(oe.length>0){ne&&ae&&t.texStorage2D(n.TEXTURE_2D,Ge,J,oe[0].width,oe[0].height);for(let ie=0,Ce=oe.length;ie<Ce;ie++)q=oe[ie],ne?Te&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,q.width,q.height,re,I,q.data):t.texImage2D(n.TEXTURE_2D,ie,J,q.width,q.height,0,re,I,q.data);S.generateMipmaps=!1}else ne?(ae&&t.texStorage2D(n.TEXTURE_2D,Ge,J,Y.width,Y.height),Te&&It(S,Y,re,I)):t.texImage2D(n.TEXTURE_2D,0,J,Y.width,Y.height,0,re,I,Y.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ne&&ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ge,J,oe[0].width,oe[0].height,Y.depth);for(let ie=0,Ce=oe.length;ie<Ce;ie++)if(q=oe[ie],S.format!==vi)if(re!==null)if(ne){if(Te)if(S.layerUpdates.size>0){let Be=dl(q.width,q.height,S.format,S.type);for(let pe of S.layerUpdates){let tt=q.data.subarray(pe*Be/q.data.BYTES_PER_ELEMENT,(pe+1)*Be/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,pe,q.width,q.height,1,re,tt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,Y.depth,re,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,J,q.width,q.height,Y.depth,0,q.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,Y.depth,re,I,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,J,q.width,q.height,Y.depth,0,re,I,q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ne&&ae&&t.texStorage2D(n.TEXTURE_2D,Ge,J,oe[0].width,oe[0].height);for(let ie=0,Ce=oe.length;ie<Ce;ie++)q=oe[ie],S.format!==vi?re!==null?ne?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,q.width,q.height,re,q.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,J,q.width,q.height,0,q.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?Te&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,q.width,q.height,re,I,q.data):t.texImage2D(n.TEXTURE_2D,ie,J,q.width,q.height,0,re,I,q.data)}else if(S.isDataArrayTexture)if(ne){if(ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ge,J,Y.width,Y.height,Y.depth),Te)if(S.layerUpdates.size>0){let ie=dl(Y.width,Y.height,S.format,S.type);for(let Ce of S.layerUpdates){let Be=Y.data.subarray(Ce*ie/Y.data.BYTES_PER_ELEMENT,(Ce+1)*ie/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ce,Y.width,Y.height,1,re,I,Be)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,re,I,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,J,Y.width,Y.height,Y.depth,0,re,I,Y.data);else if(S.isData3DTexture)ne?(ae&&t.texStorage3D(n.TEXTURE_3D,Ge,J,Y.width,Y.height,Y.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,re,I,Y.data)):t.texImage3D(n.TEXTURE_3D,0,J,Y.width,Y.height,Y.depth,0,re,I,Y.data);else if(S.isFramebufferTexture){if(ae)if(ne)t.texStorage2D(n.TEXTURE_2D,Ge,J,Y.width,Y.height);else{let ie=Y.width,Ce=Y.height;for(let Be=0;Be<Ge;Be++)t.texImage2D(n.TEXTURE_2D,Be,J,ie,Ce,0,re,I,null),ie>>=1,Ce>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let ie=n.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),Y.parentNode!==ie){ie.appendChild(Y),d.add(S),ie.onpaint=Ce=>{let Be=Ce.changedElements;for(let pe of d)Be.includes(pe.image)&&(pe.needsUpdate=!0)},ie.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Y);else{let Be=n.RGBA,pe=n.RGBA,tt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Be,pe,tt,Y)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(oe.length>0){if(ne&&ae){let ie=Ue(oe[0]);t.texStorage2D(n.TEXTURE_2D,Ge,J,ie.width,ie.height)}for(let ie=0,Ce=oe.length;ie<Ce;ie++)q=oe[ie],ne?Te&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,re,I,q):t.texImage2D(n.TEXTURE_2D,ie,J,re,I,q);S.generateMipmaps=!1}else if(ne){if(ae){let ie=Ue(Y);t.texStorage2D(n.TEXTURE_2D,Ge,J,ie.width,ie.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re,I,Y)}else t.texImage2D(n.TEXTURE_2D,0,J,re,I,Y);M(S)&&S.mipmapsAutoUpdate===!0&&_(te),he.__version=se.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function Xt(w,S,z){if(S.image.length!==6)return;let te=it(w,S),K=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+z);let se=i.get(K);if(K.version!==se.__version||te===!0){t.activeTexture(n.TEXTURE0+z);let he=Ye.getPrimaries(Ye.workingColorSpace),X=S.colorSpace===Ji?null:Ye.getPrimaries(S.colorSpace),Y=S.colorSpace===Ji||he===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let re=S.isCompressedTexture||S.image[0].isCompressedTexture,I=S.image[0]&&S.image[0].isDataTexture,J=[];for(let pe=0;pe<6;pe++)!re&&!I?J[pe]=x(S.image[pe],!0,s.maxCubemapSize):J[pe]=I?S.image[pe].image:S.image[pe],J[pe]=Re(S,J[pe]);let q=J[0],oe=a.convert(S.format,S.colorSpace),ne=a.convert(S.type),ae=C(S.internalFormat,oe,ne,S.normalized,S.colorSpace),Te=S.isVideoTexture!==!0,Ge=se.__version===void 0||te===!0,ie=K.dataReady,Ce=E(S,q);et(n.TEXTURE_CUBE_MAP,S);let Be;if(S.isDepthTexture){if(ae=y(S.format===Yi,S.type),Ge)if(Te)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ae,q.width,q.height);else for(let pe=0;pe<6;pe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ae,q.width,q.height,0,oe,ne,null)}else if(re){Te&&Ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,ae,q.width,q.height);for(let pe=0;pe<6;pe++){Be=J[pe].mipmaps;for(let tt=0;tt<Be.length;tt++){let Et=Be[tt];S.format!==vi?oe!==null?Te?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt,0,0,Et.width,Et.height,oe,Et.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt,ae,Et.width,Et.height,0,Et.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt,0,0,Et.width,Et.height,oe,ne,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt,ae,Et.width,Et.height,0,oe,ne,Et.data)}}}else{if(Be=S.mipmaps,Te&&Ge){Be.length>0&&Ce++;let pe=Ue(J[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,ae,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(I){Te?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,J[pe].width,J[pe].height,oe,ne,J[pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ae,J[pe].width,J[pe].height,0,oe,ne,J[pe].data);for(let tt=0;tt<Be.length;tt++){let Ki=Be[tt].image[pe].image;Te?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt+1,0,0,Ki.width,Ki.height,oe,ne,Ki.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt+1,ae,Ki.width,Ki.height,0,oe,ne,Ki.data)}}else{Te?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,oe,ne,J[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ae,oe,ne,J[pe]);for(let tt=0;tt<Be.length;tt++){let Et=Be[tt];Te?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt+1,0,0,oe,ne,Et.image[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt+1,ae,oe,ne,Et.image[pe])}}}M(S)&&S.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),se.__version=K.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function ht(w,S,z,te,K,se){let he=a.convert(z.format,z.colorSpace),X=a.convert(z.type),Y=C(z.internalFormat,he,X,z.normalized,z.colorSpace),re=i.get(S),I=i.get(z);if(I.__renderTarget=S,!re.__hasExternalTextures){let J=Math.max(1,S.width>>se),q=Math.max(1,S.height>>se);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?t.texImage3D(K,se,Y,J,q,S.depth,0,he,X,null):t.texImage2D(K,se,Y,J,q,0,he,X,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),ue(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,K,I.__webglTexture,0,ct(S)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,K,I.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Si(w,S,z){if(n.bindRenderbuffer(n.RENDERBUFFER,w),S.depthBuffer){let te=S.depthTexture,K=te&&te.isDepthTexture?te.type:null,se=y(S.stencilBuffer,K),he=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ue(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(S),se,S.width,S.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(S),se,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,se,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,w)}else{let te=S.textures;for(let K=0;K<te.length;K++){let se=te[K],he=a.convert(se.format,se.colorSpace),X=a.convert(se.type),Y=C(se.internalFormat,he,X,se.normalized,se.colorSpace);ue(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(S),Y,S.width,S.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(S),Y,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Y,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Mt(w,S,z){let te=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(S.depthTexture);K.__renderTarget=S;let se=te?S.depthTexture.image[0]:S.depthTexture.image;(!K.__webglTexture||se.width!==S.width||se.height!==S.height)&&(se.width=S.width,se.height=S.height,S.depthTexture.needsUpdate=!0),te?ye(S.depthTexture,0):le(S.depthTexture,0);let he=K.__webglTexture,X=ct(S),Y=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,re=S.depthTexture.format===Yi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Bi)ue(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,Y,he,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,re,Y,he,0);else if(S.depthTexture.format===Yi)ue(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,Y,he,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,re,Y,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ti(w){let S=i.get(w),z=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let te=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),te){let K=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,te.removeEventListener("dispose",K)};te.addEventListener("dispose",K),S.__depthDisposeCallback=K}S.__boundDepthTexture=te}if(w.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let te=0;te<6;te++)Mt(S.__webglFramebuffer[te],w,te);else w.texture.mipmaps.length>0?Mt(S.__webglFramebuffer[0],w,0):Mt(S.__webglFramebuffer,w,0);else if(z){S.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[te]),S.__webglDepthbuffer[te]===void 0)S.__webglDepthbuffer[te]=n.createRenderbuffer(),Si(S.__webglDepthbuffer[te],w,!1);else{let K=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=S.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,se)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Si(S.__webglDepthbuffer,w,!1);else{let K=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ii(w,S,z){let te=i.get(w);S!==void 0&&ht(te.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&ti(w)}function ni(w){let S=w.texture,z=i.get(w),te=i.get(S);w.addEventListener("dispose",k),P(w);let K=w.textures,se=w.isWebGLCubeRenderTarget===!0,he=K.length>1;if(he||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=S.version,r.memory.textures++),se){z.__webglFramebuffer=[];for(let X=0;X<6;X++)if(S.mipmaps.length>0){z.__webglFramebuffer[X]=[];for(let Y=0;Y<S.mipmaps.length;Y++)z.__webglFramebuffer[X][Y]=n.createFramebuffer()}else z.__webglFramebuffer[X]=n.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let X=0;X<S.mipmaps.length;X++)z.__webglFramebuffer[X]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(he)for(let X=0,Y=K.length;X<Y;X++){let re=i.get(K[X]);re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture(),r.memory.textures++)}if(w.samples>0&&ue(w)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let X=0;X<K.length;X++){let Y=K[X];z.__webglColorRenderbuffer[X]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[X]);let re=a.convert(Y.format,Y.colorSpace),I=a.convert(Y.type),J=C(Y.internalFormat,re,I,Y.normalized,Y.colorSpace,w.isXRRenderTarget===!0),q=ct(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,J,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,z.__webglColorRenderbuffer[X])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Si(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),et(n.TEXTURE_CUBE_MAP,S);for(let X=0;X<6;X++)if(S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)ht(z.__webglFramebuffer[X][Y],w,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,Y);else ht(z.__webglFramebuffer[X],w,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);M(S)?_(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(he){for(let X=0,Y=K.length;X<Y;X++){let re=K[X],I=i.get(re),J=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,I.__webglTexture),et(J,re),ht(z.__webglFramebuffer,w,re,n.COLOR_ATTACHMENT0+X,J,0),M(re)&&_(J)}t.unbindTexture()}else{let X=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(X=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(X,te.__webglTexture),et(X,S),S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)ht(z.__webglFramebuffer[Y],w,S,n.COLOR_ATTACHMENT0,X,Y);else ht(z.__webglFramebuffer,w,S,n.COLOR_ATTACHMENT0,X,0);M(S)?_(X):S.mipmaps.length>0&&n.texParameteri(X,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&ti(w)}function F(w){let S=w.textures;for(let z=0,te=S.length;z<te;z++){let K=S[z];if(M(K)&&K.mipmapsAutoUpdate===!0){let se=T(w),he=i.get(K).__webglTexture;t.bindTexture(se,he),_(se),t.unbindTexture()}}}let si=[];function ot(w){if(w.samples>0){if(ue(w)===!1){let S=w.textures,z=w.width,te=w.height,K=n.COLOR_BUFFER_BIT,se=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=i.get(w),X=S.length>1;if(X)for(let re=0;re<S.length;re++)t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let re=0;re<S.length;re++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),X){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,he.__webglColorRenderbuffer[re]);let I=i.get(S[re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,z,te,0,0,z,te,K,n.NEAREST),c===!0&&(si.length=0,si.push(n.COLOR_ATTACHMENT0+re),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&si.push(se),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,si))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),X)for(let re=0;re<S.length;re++){t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,he.__webglColorRenderbuffer[re]);let I=i.get(S[re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,I,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&c){let S=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function ct(w){return Math.min(s.maxSamples,w.samples)}function ue(w){let S=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function xt(w){let S=r.render.frame;h.get(w)!==S&&(h.set(w,S),w.update())}function Re(w,S){let z=w.colorSpace,te=w.format,K=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==Us&&z!==Ji&&(Ye.getTransfer(z)===je?(te!==vi||K!==Yt)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",z)),S}function Ue(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=Ie,this.resetTextureUnits=Q,this.getTextureUnits=ee,this.setTextureUnits=Me,this.setTexture2D=le,this.setTexture2DArray=xe,this.setTexture3D=Ae,this.setTextureCube=ye,this.rebindTextures=ii,this.setupRenderTarget=ni,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=ti,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=ue,this.dispose=V}function fy(n,e){function t(i,s=Ji){let a,r=Ye.getTransfer(s);if(i===Yt)return n.UNSIGNED_BYTE;if(i===Yr)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jr)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xc)return n.BYTE;if(i===Yc)return n.SHORT;if(i===xs)return n.UNSIGNED_SHORT;if(i===Xr)return n.INT;if(i===gi)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===Dt)return n.HALF_FLOAT;if(i===Qc)return n.ALPHA;if(i===jc)return n.RGB;if(i===vi)return n.RGBA;if(i===Bi)return n.DEPTH_COMPONENT;if(i===Yi)return n.DEPTH_STENCIL;if(i===el)return n.RED;if(i===Kr)return n.RED_INTEGER;if(i===mn)return n.RG;if(i===Qr)return n.RG_INTEGER;if(i===jr)return n.RGBA_INTEGER;if(i===fa||i===pa||i===ma||i===ga)if(r===je)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===fa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ma)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ga)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===fa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ma)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ga)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eo||i===to||i===io||i===no)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===eo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===to)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===io)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===no)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===so||i===ao||i===ro||i===oo||i===co||i===ya||i===lo)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===so||i===ao)return r===je?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===ro)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===oo)return a.COMPRESSED_R11_EAC;if(i===co)return a.COMPRESSED_SIGNED_R11_EAC;if(i===ya)return a.COMPRESSED_RG11_EAC;if(i===lo)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ho||i===uo||i===fo||i===po||i===mo||i===go||i===yo||i===vo||i===xo||i===_o||i===So||i===bo||i===Mo||i===Eo)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===ho)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uo)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fo)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===po)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mo)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===go)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yo)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vo)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xo)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_o)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===So)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bo)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mo)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Eo)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===To||i===Co||i===wo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===To)return r===je?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Co)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ao||i===Io||i===va||i===Ro)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ao)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Io)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===va)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ro)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Dn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,my=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Xs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new At({vertexShader:py,fragmentShader:my,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new ea(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cl=class extends Ci{constructor(e,t){super();let i=this,s=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,g=null,v=typeof XRWebGLBinding<"u",f=new Tl,m={},x=t.getContextAttributes(),M=null,_=null,T=[],C=[],y=new me,E=null,P=null,A=new zt;A.viewport=new lt;let N=new zt;N.viewport=new lt;let k=[A,N],H=new Hr,R=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let le=T[Z];return le===void 0&&(le=new as,T[Z]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Z){let le=T[Z];return le===void 0&&(le=new as,T[Z]=le),le.getGripSpace()},this.getHand=function(Z){let le=T[Z];return le===void 0&&(le=new as,T[Z]=le),le.getHandSpace()};function $(Z){let le=C.indexOf(Z.inputSource);if(le===-1)return;let xe=T[le];xe!==void 0&&(xe.update(Z.inputSource,Z.frame,l||r),xe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<T.length;Z++){let le=C[Z];le!==null&&(C[Z]=null,T[Z].disconnect(le))}R=null,V=null,f.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(M),p=null,u=null,d=null,s=null,_=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(y.width,y.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",B),s.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ae=null,ye=null;x.depth&&(ye=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=x.stencil?Yi:Bi,Ae=x.stencil?Dn:gi);let Oe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(Oe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new _t(u.textureWidth,u.textureHeight,{format:vi,type:Yt,depthTexture:new Hi(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let xe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new _t(p.framebufferWidth,p.framebufferHeight,{format:vi,type:Yt,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function j(Z){for(let le=0;le<Z.removed.length;le++){let xe=Z.removed[le],Ae=C.indexOf(xe);Ae>=0&&(C[Ae]=null,T[Ae].disconnect(xe))}for(let le=0;le<Z.added.length;le++){let xe=Z.added[le],Ae=C.indexOf(xe);if(Ae===-1){for(let Oe=0;Oe<T.length;Oe++)if(Oe>=C.length){C.push(xe),Ae=Oe;break}else if(C[Oe]===null){C[Oe]=xe,Ae=Oe;break}if(Ae===-1)break}let ye=T[Ae];ye&&ye.connect(xe)}}function W(Z,le){le===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(le.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let le=Z.near,xe=Z.far;f.texture!==null&&(f.depthNear>0&&(le=f.depthNear),f.depthFar>0&&(xe=f.depthFar)),H.near=N.near=A.near=le,H.far=N.far=A.far=xe,(R!==H.near||V!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),R=H.near,V=H.far),H.layers.mask=Z.layers.mask|6,A.layers.mask=H.layers.mask&-5,N.layers.mask=H.layers.mask&-3;let Ae=Z.parent,ye=H.cameras;W(H,Ae);for(let Oe=0;Oe<ye.length;Oe++)W(ye[Oe],Ae);H.projectionMatrix.copy(A.projectionMatrix),H.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,H,Ae)};function Q(Z,le,xe){xe===null?Z.matrix.copy(le.matrixWorld):(Z.matrix.copy(xe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(le.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(le.projectionMatrix),Z.projectionMatrixInverse.copy(le.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=gr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(H)},this.getCameraTexture=function(Z){return m[Z]};let ee=null;function Me(Z,le){if(h=le.getViewerPose(l||r),g=le,h!==null){let xe=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Ae=!1;xe.length!==H.cameras.length&&(H.cameras.length=0,Ae=!0);for(let Le=0;Le<xe.length;Le++){let et=xe[Le],it=null;if(p!==null)it=p.getViewport(et);else{let It=d.getViewSubImage(u,et);it=It.viewport,Le===0&&(e.setRenderTargetTextures(_,It.colorTexture,It.depthStencilTexture),e.setRenderTarget(_))}let $e=k[Le];$e===void 0&&($e=new zt,$e.layers.enable(Le),$e.viewport=new lt,k[Le]=$e),$e.matrix.fromArray(et.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(et.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(it.x,it.y,it.width,it.height),Le===0&&(H.matrix.copy($e.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ae===!0&&H.cameras.push($e)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let Le=d.getDepthInformation(xe[0]);Le&&Le.isValid&&Le.texture&&f.init(Le,s.renderState)}if(ye&&ye.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let Le=0;Le<xe.length;Le++){let et=xe[Le].camera;if(et){let it=m[et];it||(it=new Xs,m[et]=it);let $e=d.getCameraImage(et);it.sourceTexture=$e}}}}for(let xe=0;xe<T.length;xe++){let Ae=C[xe],ye=T[xe];Ae!==null&&ye!==void 0&&ye.update(Ae,le,l||r)}ee&&ee(Z,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),g=null}let Ie=new su;Ie.setAnimationLoop(Me),this.setAnimationLoop=function(Z){ee=Z},this.dispose=function(){}}},gy=new st,pu=new ke;pu.set(-1,0,0,0,1,0,0,0,1);function yy(n,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,cl(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,x,M,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(f,m):m.isMeshLambertMaterial?(a(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(f,m),d(f,m)):m.isMeshPhongMaterial?(a(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(f,m),u(f,m),m.isMeshPhysicalMaterial&&p(f,m,_)):m.isMeshMatcapMaterial?(a(f,m),g(f,m)):m.isMeshDepthMaterial?a(f,m):m.isMeshDistanceMaterial?(a(f,m),v(f,m)):m.isMeshNormalMaterial?a(f,m):m.isLineBasicMaterial?(r(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?c(f,m,x,M):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Zt&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Zt&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let x=e.get(m),M=x.envMap,_=x.envMapRotation;M&&(f.envMap.value=M,f.envMapRotation.value.setFromMatrix4(gy.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(pu),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function r(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,x,M){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*x,f.scale.value=M*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,x){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zt&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function v(f,m){let x=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vy(n,e,t,i){let s={},a={};function r(x,M){let _=M.program;i.uniformBlockBinding(x,_,s[x.id])}function o(x,M){let _=s[x.id];_===void 0&&(g(x),_=c(x),s[x.id]=_,x.addEventListener("dispose",f));let T=M.program;i.updateUBOMapping(x,T);let C=e.render.frame;a[x.id]!==C&&(l(x),a[x.id]=C)}function c(x){let M=n.createBuffer(),_=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,_,T),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function l(x){let M=s[x.id],_=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let C=0,y=_.length;C<y;C++){let E=_[C];if(Array.isArray(E))for(let P=0,A=E.length;P<A;P++)h(E[P],C,P,T);else h(E,C,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,M,_,T){if(u(x,M,_,T)===!0){let C=x.__offset,y=x.value;if(Array.isArray(y)){let E=0;for(let P=0;P<y.length;P++){let A=y[P],N=v(A,!0);d(A,x.__data,E),E+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,C,x.__data)}}function d(x,M,_){typeof x=="number"||typeof x=="boolean"?M[_]=x:x.isMatrix3?(M[_]=x.elements[0],M[_+1]=x.elements[1],M[_+2]=x.elements[2],M[_+3]=0,M[_+4]=x.elements[3],M[_+5]=x.elements[4],M[_+6]=x.elements[5],M[_+7]=0,M[_+8]=x.elements[6],M[_+9]=x.elements[7],M[_+10]=x.elements[8],M[_+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-_),_):x.toArray(M,_)}function u(x,M,_,T){let C=x.value,y=M+"_"+_;if(Array.isArray(C)){T[y]===void 0&&(T[y]=[]);let E=T[y],P=!1;for(let A=0;A<C.length;A++)p(C[A],E,A)===!0&&(P=!0);return P}return p(C,T,y)}function p(x,M,_){if(M[_]===void 0)return typeof x=="number"||typeof x=="boolean"?M[_]=x:ArrayBuffer.isView(x)?M[_]=x.slice():M[_]=x.clone(),!0;{let T=M[_];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return M[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function g(x){let M=x.uniforms,_=0,T=16;for(let y=0,E=M.length;y<E;y++){let P=Array.isArray(M[y])?M[y]:[M[y]];for(let A=0,N=P.length;A<N;A++){let k=P[A],H=Array.isArray(k.value)?k.value:[k.value],R=Array.isArray(M[y])||Array.isArray(k.value),V=_;for(let B=0,j=H.length;B<j;B++){let W=H[B],Q=v(W,R),ee=_%T,Me=ee%Q.boundary,Ie=ee+Me;_+=Me,Ie!==0&&T-Ie<Q.storage&&(_+=T-Ie),B===0&&(V=_),_+=Q.storage}let $=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new $((_-V)/Float32Array.BYTES_PER_ELEMENT),k.__offset=V}}let C=_%T;return C>0&&(_+=T-C),x.__size=_,x.__cache={},this}function v(x,M){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):De("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function f(x){let M=x.target;M.removeEventListener("dispose",f),n.deleteBuffer(s[M.id]),delete s[M.id],delete a[M.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);s={},a={}}return{bind:r,update:o,dispose:m}}var xy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function _y(){return Ii===null&&(Ii=new _r(xy,16,16,mn,Dt),Ii.name="DFG_LUT",Ii.minFilter=Ht,Ii.magFilter=Ht,Ii.wrapS=Ti,Ii.wrapT=Ti,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var Fo=class{constructor(e={}){let{canvas:t=Id(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Yt}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;let v=p,f=new Set([jr,Qr,Kr]),m=new Set([Yt,gi,xs,Dn,Yr,Jr]),x=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},T=null,C=null,y=[],E=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,k=null,H=null,R=null,V=null;this._outputColorSpace=Qt;let $=0,B=0,j=null,W=-1,Q=null,ee=new lt,Me=new lt,Ie=null,Z=new Pe(0),le=0,xe=t.width,Ae=t.height,ye=1,Oe=null,pt=null,Le=new lt(0,0,xe,Ae),et=new lt(0,0,xe,Ae),it=!1,$e=new ln,It=new Sr,vt=!1,Xt=!1,ht=new st,Si=new D,Mt=new lt,ti={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ii=!1;function ni(){return j===null?ye:1}let F=i;function si(b,L){return t.getContext(b,L)}let ot,ct,ue,xt,Re,Ue,w,S,z,te,K,se,he,X,Y,re,I,J,q,oe,ne,ae,Te;try{let b={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",pe,!1),F===null){let L="webgl2";if(F=si(L,b),F===null)throw si(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(b){throw t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Ne("WebGLRenderer: "+b.message),b}function Ge(){ot=new Pg(F),ot.init(),ne=new fy(F,ot),ct=new _g(F,ot,e,ne),ue=new dy(F,ot),ct.reversedDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),H=F.createFramebuffer(),R=F.createFramebuffer(),V=F.createFramebuffer(),xt=new Ng(F),Re=new K0,Ue=new uy(F,ot,ue,Re,ct,ne,xt),w=new Rg(A),S=new kf(F),ae=new vg(F,S),z=new Dg(F,S,xt,ae),te=new kg(F,z,S,ae,xt),J=new Fg(F,ct,Ue),Y=new Sg(Re),K=new J0(A,w,ot,ct,ae,Y),se=new yy(A,Re),he=new j0,X=new ay(ot),I=new yg(A,w,ue,te,g,c),re=new hy(A,te,ct),Te=new vy(F,xt,ct,ue),q=new xg(F,ot,xt),oe=new Lg(F,ot,xt),xt.programs=K.programs,A.capabilities=ct,A.extensions=ot,A.properties=Re,A.renderLists=he,A.shadowMap=re,A.state=ue,A.info=xt}v!==Yt&&(P=new zg(v,t.width,t.height,o,s,a));let ie=new Cl(A,F);this.xr=ie,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=ot.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ot.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(b){b!==void 0&&(ye=b,this.setSize(xe,Ae,!1))},this.getSize=function(b){return b.set(xe,Ae)},this.setSize=function(b,L,G=!0){if(ie.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=b,Ae=L,t.width=Math.floor(b*ye),t.height=Math.floor(L*ye),G===!0&&(t.style.width=b+"px",t.style.height=L+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,b,L)},this.getDrawingBufferSize=function(b){return b.set(xe*ye,Ae*ye).floor()},this.setDrawingBufferSize=function(b,L,G){xe=b,Ae=L,ye=G,t.width=Math.floor(b*G),t.height=Math.floor(L*G),this.setViewport(0,0,b,L)},this.setEffects=function(b){if(v===Yt){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let L=0;L<b.length;L++)if(b[L].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ee)},this.getViewport=function(b){return b.copy(Le)},this.setViewport=function(b,L,G,U){b.isVector4?Le.set(b.x,b.y,b.z,b.w):Le.set(b,L,G,U),ue.viewport(ee.copy(Le).multiplyScalar(ni()).round())},this.getScissor=function(b){return b.copy(et)},this.setScissor=function(b,L,G,U){b.isVector4?et.set(b.x,b.y,b.z,b.w):et.set(b,L,G,U),ue.scissor(Me.copy(et).multiplyScalar(ni()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(b){ue.setScissorTest(it=b)},this.setOpaqueSort=function(b){Oe=b},this.setTransparentSort=function(b){pt=b},this.getClearColor=function(b){return b.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(b=!0,L=!0,G=!0){let U=0;if(b){let O=!1;if(j!==null){let de=j.texture.format;O=f.has(de)}if(O){let de=j.texture.type,_e=m.has(de),ce=I.getClearColor(),ve=I.getClearAlpha(),Ee=ce.r,ze=ce.g,Ze=ce.b;_e?(x[0]=Ee,x[1]=ze,x[2]=Ze,x[3]=ve,F.clearBufferuiv(F.COLOR,0,x)):(M[0]=Ee,M[1]=ze,M[2]=Ze,M[3]=ve,F.clearBufferiv(F.COLOR,0,M))}else U|=F.COLOR_BUFFER_BIT}L&&(U|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(U|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&F.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),k=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),I.dispose(),he.dispose(),X.dispose(),Ue.dispose(),Re.dispose(),w.dispose(),te.dispose(),z.dispose(),ae.dispose(),Te.dispose(),K.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Ll),ie.removeEventListener("sessionend",Nl),gn.stop()};function Ce(b){b.preventDefault(),al("WebGLRenderer: Context Lost."),N=!0}function Be(){al("WebGLRenderer: Context Restored."),N=!1;let b=xt.autoReset,L=re.enabled,G=re.autoUpdate,U=re.needsUpdate,O=re.type;Ge(),xt.autoReset=b,re.enabled=L,re.autoUpdate=G,re.needsUpdate=U,re.type=O}function pe(b){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function tt(b){let L=b.target;L.removeEventListener("dispose",tt),Et(L)}function Et(b){Ki(b),Re.remove(b)}function Ki(b){let L=Re.get(b).programs;L!==void 0&&(L.forEach(function(G){K.releaseProgram(G)}),b.isShaderMaterial&&K.releaseShaderCache(b))}this.renderBufferDirect=function(b,L,G,U,O,de){L===null&&(L=ti);let _e=O.isMesh&&O.matrixWorld.determinantAffine()<0,ce=bu(b,L,G,U,O);ue.setMaterial(U,_e);let ve=G.index,Ee=1;if(U.wireframe===!0){if(ve=z.getWireframeAttribute(G),ve===void 0)return;Ee=2}let ze=G.drawRange,Ze=G.attributes.position,Se=ze.start*Ee,Xe=(ze.start+ze.count)*Ee;de!==null&&(Se=Math.max(Se,de.start*Ee),Xe=Math.min(Xe,(de.start+de.count)*Ee)),ve!==null?(Se=Math.max(Se,0),Xe=Math.min(Xe,ve.count)):Ze!=null&&(Se=Math.max(Se,0),Xe=Math.min(Xe,Ze.count));let mt=Xe-Se;if(mt<0||mt===1/0)return;ae.setup(O,U,ce,G,ve);let at,nt=q;if(ve!==null&&(at=S.get(ve),nt=oe,nt.setIndex(at)),O.isMesh)U.wireframe===!0?(ue.setLineWidth(U.wireframeLinewidth*ni()),nt.setMode(F.LINES)):nt.setMode(F.TRIANGLES);else if(O.isLine){let Nt=U.linewidth;Nt===void 0&&(Nt=1),ue.setLineWidth(Nt*ni()),O.isLineSegments?nt.setMode(F.LINES):O.isLineLoop?nt.setMode(F.LINE_LOOP):nt.setMode(F.LINE_STRIP)}else O.isPoints?nt.setMode(F.POINTS):O.isSprite&&nt.setMode(F.TRIANGLES);if(O.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))nt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Nt=O._multiDrawStarts,be=O._multiDrawCounts,Bt=O._multiDrawCount,Qe=ve?S.get(ve).bytesPerElement:1,yn=Re.get(U).currentProgram.getUniforms();for(let Ft=0;Ft<Bt;Ft++)yn.setValue(F,"_gl_DrawID",Ft),nt.render(Nt[Ft]/Qe,be[Ft])}else if(O.isInstancedMesh)nt.renderInstances(Se,mt,O.count);else if(G.isInstancedBufferGeometry){let Nt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,be=Math.min(G.instanceCount,Nt);nt.renderInstances(Se,mt,be)}else nt.render(Se,mt)};function Dl(b,L,G,U){k!==null&&b.isNodeMaterial&&k.setObject(U,b),vt===!0&&Y.setState(b,G,!1),b.transparent===!0&&b.side===ei&&b.forceSinglePass===!1?(b.side=Zt,b.needsUpdate=!0,Ts(b,L,U),b.side=pn,b.needsUpdate=!0,Ts(b,L,U),b.side=ei):Ts(b,L,U)}this.compile=function(b,L,G=null){G===null&&(G=b),k!==null&&k.renderStart(b,L,G),C=X.get(G),C.init(L),E.push(C),G.traverseVisible(function(O){O.isLight&&O.layers.test(L.layers)&&(C.pushLight(O),O.castShadow&&C.pushShadow(O))}),b!==G&&b.traverseVisible(function(O){O.isLight&&O.layers.test(L.layers)&&(C.pushLight(O),O.castShadow&&C.pushShadow(O))}),C.setupLights(),k!==null&&k.updateLights(C.state.lightsArray),Xt=this.localClippingEnabled,vt=Y.init(this.clippingPlanes,Xt),vt===!0&&Y.setGlobalState(this.clippingPlanes,L),k!==null&&re.render(C.state.shadowsArray,G,L);let U=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let de=O.material;if(de)if(Array.isArray(de))for(let _e=0;_e<de.length;_e++){let ce=de[_e];Dl(ce,G,L,O),U.add(ce)}else Dl(de,G,L,O),U.add(de)}),C=E.pop(),k!==null&&k.renderEnd(),U},this.compileAsync=function(b,L,G=null){let U=this.compile(b,L,G);return new Promise(O=>{function de(){if(U.forEach(function(_e){let ve=Re.get(_e).currentProgram;(ve===void 0||ve.isReady())&&U.delete(_e)}),U.size===0){O(b);return}setTimeout(de,10)}ot.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Ho=null;function _u(b){Ho&&Ho(b)}function Ll(){gn.stop()}function Nl(){gn.start()}let gn=new su;gn.setAnimationLoop(_u),typeof self<"u"&&gn.setContext(self),this.setAnimationLoop=function(b){Ho=b,ie.setAnimationLoop(b),b===null?gn.stop():gn.start()},ie.addEventListener("sessionstart",Ll),ie.addEventListener("sessionend",Nl),this.render=function(b,L){if(L!==void 0&&L.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(b,L);let G=ie.enabled===!0&&ie.isPresenting===!0,U=P!==null&&(j===null||G)&&P.begin(A,j);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(L),L=ie.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,L,j),C=X.get(b,E.length),C.init(L),C.state.textureUnits=Ue.getTextureUnits(),E.push(C),ht.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?It.setFromArrayCamera(L):$e.setFromProjectionMatrix(ht,ri,L.reversedDepth),Xt=this.localClippingEnabled,vt=Y.init(this.clippingPlanes,Xt),T=he.get(b,y.length),T.init(),y.push(T),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let _e=A.xr.getDepthSensingMesh();_e!==null&&Wo(_e,L,-1/0,A.sortObjects)}Wo(b,L,0,A.sortObjects),T.finish(),k!==null&&k.updateLights(C.state.lightsArray),A.sortObjects===!0&&T.sort(Oe,pt),ii=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,ii&&I.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),vt===!0&&Y.beginShadows();let O=C.state.shadowsArray;if(re.render(O,b,L),vt===!0&&Y.endShadows(),(U&&P.hasRenderPass())===!1){let _e=T.opaque,ce=T.transmissive;if(C.setupLights(),L.isArrayCamera){let ve=L.cameras;if(ce.length>0)for(let Ee=0,ze=ve.length;Ee<ze;Ee++){let Ze=ve[Ee];kl(_e,ce,b,Ze)}ii&&I.render(b);for(let Ee=0,ze=ve.length;Ee<ze;Ee++){let Ze=ve[Ee];Fl(T,b,Ze,Ze.viewport)}}else ce.length>0&&kl(_e,ce,b,L),ii&&I.render(b),Fl(T,b,L)}j!==null&&B===0&&(Ue.updateMultisampleRenderTarget(j),Ue.updateRenderTargetMipmap(j)),U&&P.end(A),b.isScene===!0&&b.onAfterRender(A,b,L),ae.resetDefaultState(),W=-1,Q=null,E.pop(),E.length>0?(C=E[E.length-1],Ue.setTextureUnits(C.state.textureUnits),vt===!0&&Y.setGlobalState(A.clippingPlanes,C.state.camera)):C=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,k!==null&&k.renderEnd()};function Wo(b,L,G,U){if(b.visible===!1)return;if(b.layers.test(L.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(L);else if(b.isLight)C.pushLight(b),b.castShadow&&C.pushShadow(b);else if(b.isSprite){let _e=L.isArrayCamera?It:$e;if(!b.frustumCulled||b.intersectsFrustum(_e)){U&&Mt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ht);let ce=te.update(b),ve=b.material;ve.visible&&T.push(b,ce,ve,G,Mt.z,null,L)}}else if(b.isMesh||b.isLine||b.isPoints){let _e=L.isArrayCamera?It:$e;if(!b.frustumCulled||b.intersectsFrustum(_e)){let ce=te.update(b),ve=b.material;if(U&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Mt.copy(b.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Mt.copy(ce.boundingSphere.center)),Mt.applyMatrix4(b.matrixWorld).applyMatrix4(ht)),Array.isArray(ve)){let Ee=ce.groups;for(let ze=0,Ze=Ee.length;ze<Ze;ze++){let Se=Ee[ze],Xe=ve[Se.materialIndex];Xe&&Xe.visible&&T.push(b,ce,Xe,G,Mt.z,Se,L)}}else ve.visible&&T.push(b,ce,ve,G,Mt.z,null,L)}}}let de=b.children;for(let _e=0,ce=de.length;_e<ce;_e++)Wo(de[_e],L,G,U)}function Fl(b,L,G,U){let{opaque:O,transmissive:de,transparent:_e}=b;C.setupLightsView(G),vt===!0&&Y.setGlobalState(A.clippingPlanes,G),U&&ue.viewport(ee.copy(U)),O.length>0&&Ca(O,L,G),de.length>0&&Ca(de,L,G),_e.length>0&&Ca(_e,L,G),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function kl(b,L,G,U){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[U.id]===void 0){let Se=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[U.id]=new _t(1,1,{generateMipmaps:!0,type:Se?Dt:Yt,minFilter:Xi,samples:Math.max(4,ct.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ye.workingColorSpace})}let de=C.state.transmissionRenderTarget[U.id],_e=U.viewport||ee;de.setSize(_e.z*A.transmissionResolutionScale,_e.w*A.transmissionResolutionScale);let ce=A.getRenderTarget(),ve=A.getActiveCubeFace(),Ee=A.getActiveMipmapLevel();A.setRenderTarget(de),A.getClearColor(Z),le=A.getClearAlpha(),le<1&&A.setClearColor(16777215,.5),A.clear(),ii&&I.render(G);let ze=A.toneMapping;A.toneMapping=Ai;let Ze=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),C.setupLightsView(U),vt===!0&&Y.setGlobalState(A.clippingPlanes,U),Ca(b,G,U),Ue.updateMultisampleRenderTarget(de),Ue.updateRenderTargetMipmap(de),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Xe=0,mt=L.length;Xe<mt;Xe++){let at=L[Xe],{object:nt,geometry:Nt,material:be,group:Bt}=at;if(be.side===ei&&nt.layers.test(U.layers)){let Qe=be.side;be.side=Zt,be.needsUpdate=!0,Ul(nt,G,U,Nt,be,Bt),be.side=Qe,be.needsUpdate=!0,Se=!0}}Se===!0&&(Ue.updateMultisampleRenderTarget(de),Ue.updateRenderTargetMipmap(de))}A.setRenderTarget(ce,ve,Ee),A.setClearColor(Z,le),Ze!==void 0&&(U.viewport=Ze),A.toneMapping=ze}function Ca(b,L,G){let U=L.isScene===!0?L.overrideMaterial:null;for(let O=0,de=b.length;O<de;O++){let _e=b[O],{object:ce,geometry:ve,group:Ee}=_e,ze=_e.material;ze.allowOverride===!0&&U!==null&&(ze=U),ce.layers.test(G.layers)&&Ul(ce,L,G,ve,ze,Ee)}}function Ul(b,L,G,U,O,de){k!==null&&O.isNodeMaterial&&k.setObject(b,O),b.onBeforeRender(A,L,G,U,O,de),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(A,L,G,U,b,de),O.transparent===!0&&O.side===ei&&O.forceSinglePass===!1?(O.side=Zt,O.needsUpdate=!0,A.renderBufferDirect(G,L,U,O,b,de),O.side=pn,O.needsUpdate=!0,A.renderBufferDirect(G,L,U,O,b,de),O.side=ei):A.renderBufferDirect(G,L,U,O,b,de),b.onAfterRender(A,L,G,U,O,de)}function zl(b){let L=0;for(let G of b)G.texture!==null&&L++;return L}function Ts(b,L,G){L.isScene!==!0&&(L=ti);let U=Re.get(b),O=C.state.lights,de=C.state.shadowsArray,_e=O.state.version,ce=K.getParameters(b,O.state,de,L,G,C.state.lightProbeGridArray),ve=K.getProgramCacheKey(ce),Ee=U.programs;U.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?L.environment:null,U.fog=L.fog;let ze=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;U.envMap=w.get(b.envMap||U.environment,ze),U.envMapRotation=U.environment!==null&&b.envMap===null?L.environmentRotation:b.envMapRotation,Ee===void 0&&(b.addEventListener("dispose",tt),Ee=new Map,U.programs=Ee,U.programVariants=new Map);let Ze=Ee.get(ve);if(Ze!==void 0){if(U.currentProgram===Ze&&U.lightsStateVersion===_e)return Bl(b,ce),Ze}else ce.uniforms=K.getUniforms(b),k!==null&&b.isNodeMaterial&&k.build(b,G,ce),b.onBeforeCompile(ce,A),Ze=K.acquireProgram(ce,ve),Ee.set(ve,Ze),U.uniforms=ce.uniforms;let Se=U.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Se.clippingPlanes=Y.uniform),Bl(b,ce),U.needsLights=Eu(b),U.lightsStateVersion=_e,U.needsLights&&(Se.ambientLightColor.value=O.state.ambient,Se.lightProbe.value=O.state.probe,Se.sunLights.value=O.state.sun,Se.sunLightShadows.value=O.state.sunShadow,Se.directionalLights.value=O.state.directional,Se.directionalLightShadows.value=O.state.directionalShadow,Se.spotLights.value=O.state.spot,Se.spotLightShadows.value=O.state.spotShadow,Se.rectAreaLights.value=O.state.rectArea,Se.ltc_1.value=O.state.rectAreaLTC1,Se.ltc_2.value=O.state.rectAreaLTC2,Se.pointLights.value=O.state.point,Se.pointLightShadows.value=O.state.pointShadow,Se.hemisphereLights.value=O.state.hemi,Se.sunShadowMatrix.value=O.state.sunShadowMatrix,Se.sunShadowCascade.value=O.state.sunShadowCascade,Se.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Se.spotLightMatrix.value=O.state.spotLightMatrix,Se.spotLightMap.value=O.state.spotLightMap,Se.pointShadowMatrix.value=O.state.pointShadowMatrix),U.numLightProbeGrids=zl(C.state.lightProbeGridArray),U.currentProgram=Ze,U.uniformsList=null,Ze}function Su(b,L,G,U,O){let de=Re.get(b),_e=de.currentProgram.id+","+U+","+O,ce=de.programVariants.get(_e);return ce===void 0?(ce=Ts(b,L,G),de.programVariants.set(_e,ce)):(de.currentProgram=ce,de.uniformsList=null,de.outputColorSpace=U,de.toneMapping=O),ce}function Ol(b){if(b.uniformsList===null){let L=b.currentProgram.getUniforms();b.uniformsList=_s.seqWithValue(L.seq,b.uniforms)}return b.uniformsList}function Bl(b,L){let G=Re.get(b);G.outputColorSpace=L.outputColorSpace,G.batching=L.batching,G.batchingColor=L.batchingColor,G.instancing=L.instancing,G.instancingColor=L.instancingColor,G.instancingMorph=L.instancingMorph,G.skinning=L.skinning,G.morphTargets=L.morphTargets,G.morphNormals=L.morphNormals,G.morphColors=L.morphColors,G.morphTargetsCount=L.morphTargetsCount,G.numClippingPlanes=L.numClippingPlanes,G.numIntersection=L.numClipIntersection,G.vertexAlphas=L.vertexAlphas,G.vertexTangents=L.vertexTangents,G.toneMapping=L.toneMapping}function bu(b,L,G,U,O){L.isScene!==!0&&(L=ti),Ue.resetTextureUnits();let de=L.fog,_e=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?L.environment:null,ce=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ye.workingColorSpace,ve=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,Ee=w.get(U.envMap||_e,ve),ze=U.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ze=!!G.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),Se=!!G.morphAttributes.position,Xe=!!G.morphAttributes.normal,mt=!!G.morphAttributes.color,at=Ai;U.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(at=A.toneMapping);let nt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Nt=nt!==void 0?nt.length:0,be=Re.get(U),Bt=C.state.lights;if(vt===!0&&(Xt===!0||b!==Q)){let dt=b===Q&&U.id===W;Y.setState(U,b,dt)}let Qe=!1,yn=!1;U.version===be.__version?be.needsLights&&be.lightsStateVersion!==Bt.state.version||O.isBatchedMesh&&be.batching===!1||!O.isBatchedMesh&&be.batching===!0||O.isBatchedMesh&&be.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&be.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&be.instancing===!1||!O.isInstancedMesh&&be.instancing===!0||O.isSkinnedMesh&&be.skinning===!1||!O.isSkinnedMesh&&be.skinning===!0||O.isInstancedMesh&&be.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&be.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&be.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&be.instancingMorph===!1&&O.morphTexture!==null||be.envMap!==Ee||U.fog===!0&&be.fog!==de||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==Y.numPlanes||be.numIntersection!==Y.numIntersection)||be.vertexAlphas!==ze||be.vertexTangents!==Ze||be.morphTargets!==Se||be.morphNormals!==Xe||be.morphColors!==mt||be.morphTargetsCount!==Nt||be.numLightProbeGrids!==zl(C.state.lightProbeGridArray)?Qe=!0:(be.outputColorSpace!==ce||be.toneMapping!==at)&&(yn=!0):(Qe=!0,be.__version=U.version);let Ft=be.currentProgram;(Qe===!0||yn===!0)&&(Ft=yn===!0?Su(U,L,O,ce,at):Ts(U,L,O),k&&U.isNodeMaterial&&k.onUpdateProgram(U,Ft,be));let wa=!1,Qi=!1,vn=!1,Ke=Ft.getUniforms(),Rt=be.uniforms;if(ue.useProgram(Ft.program)&&(wa=!0,Qi=!0,vn=!0),U.id!==W&&(W=U.id,Qi=!0),wa||Q!==b){ue.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ke.setValue(F,"projectionMatrix",b.projectionMatrix),Ke.setValue(F,"viewMatrix",b.matrixWorldInverse);let Tt=Ke.map.cameraPosition;Tt!==void 0&&Tt.setValue(F,Si.setFromMatrixPosition(b.matrixWorld)),ct.logarithmicDepthBuffer&&Ke.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&Ke.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),Q!==b&&(Q=b,Qi=!0,vn=!0)}if(be.needsLights&&(Bt.state.sunShadowMap.length>0&&Ke.setValue(F,"sunShadowMap",Bt.state.sunShadowMap,Ue),Bt.state.directionalShadowMap.length>0&&Ke.setValue(F,"directionalShadowMap",Bt.state.directionalShadowMap,Ue),Bt.state.spotShadowMap.length>0&&Ke.setValue(F,"spotShadowMap",Bt.state.spotShadowMap,Ue),Bt.state.pointShadowMap.length>0&&Ke.setValue(F,"pointShadowMap",Bt.state.pointShadowMap,Ue)),O.isSkinnedMesh){Ke.setOptional(F,O,"bindMatrix"),Ke.setOptional(F,O,"bindMatrixInverse");let dt=O.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),Ke.setValue(F,"boneTexture",dt.boneTexture,Ue))}O.isBatchedMesh&&(Ke.setOptional(F,O,"batchingTexture"),Ke.setValue(F,"batchingTexture",O._matricesTexture,Ue),Ke.setOptional(F,O,"batchingIdTexture"),Ke.setValue(F,"batchingIdTexture",O._indirectTexture,Ue),Ke.setOptional(F,O,"batchingColorTexture"),O._colorsTexture!==null&&Ke.setValue(F,"batchingColorTexture",O._colorsTexture,Ue));let li=G.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&J.update(O,G,Ft),(Qi||be.receiveShadow!==O.receiveShadow)&&(be.receiveShadow=O.receiveShadow,Ke.setValue(F,"receiveShadow",O.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&L.environment!==null&&(Rt.envMapIntensity.value=L.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=_y()),Qi){if(Ke.setValue(F,"toneMappingExposure",A.toneMappingExposure),be.needsLights&&Mu(Rt,vn),de&&U.fog===!0&&se.refreshFogUniforms(Rt,de),se.refreshMaterialUniforms(Rt,U,ye,Ae,C.state.transmissionRenderTarget[b.id]),be.needsLights&&be.numLightProbeGrids>0){let dt=_,Tt=0;for(let Pi of C.state.lightProbeGridArray)Pi.texture!==null&&(dt.textures[Tt]=Pi.texture,dt.min[Tt]=Pi.boundingBox.min,dt.max[Tt]=Pi.boundingBox.max,dt.resolution[Tt]=Pi.resolution,Tt++);for(let Pi in dt)dt[Pi].length=Tt;Rt.probesSH.value=dt.textures,Rt.probesMin.value=dt.min,Rt.probesMax.value=dt.max,Rt.probesResolution.value=dt.resolution}_s.upload(F,Ol(be),Rt,Ue)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(_s.upload(F,Ol(be),Rt,Ue),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&Ke.setValue(F,"center",O.center),Ke.setValue(F,"modelViewMatrix",O.modelViewMatrix),Ke.setValue(F,"normalMatrix",O.normalMatrix),Ke.setValue(F,"modelMatrix",O.matrixWorld),U.uniformsGroups!==void 0){let dt=U.uniformsGroups;for(let Tt=0,Pi=dt.length;Tt<Pi;Tt++){let Vl=dt[Tt];Te.update(Vl,Ft),Te.bind(Vl,Ft)}}return Ft}function Mu(b,L){b.ambientLightColor.needsUpdate=L,b.lightProbe.needsUpdate=L,b.sunLights.needsUpdate=L,b.sunLightShadows.needsUpdate=L,b.directionalLights.needsUpdate=L,b.directionalLightShadows.needsUpdate=L,b.pointLights.needsUpdate=L,b.pointLightShadows.needsUpdate=L,b.spotLights.needsUpdate=L,b.spotLightShadows.needsUpdate=L,b.rectAreaLights.needsUpdate=L,b.hemisphereLights.needsUpdate=L}function Eu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(b,L,G){let U=Re.get(b);U.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),Re.get(b.texture).__webglTexture=L,Re.get(b.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:G,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,L){let G=Re.get(b);G.__webglFramebuffer=L,G.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(b,L=0,G=0){j=b,$=L,B=G;let U=null,O=!1,de=!1;if(b){let ce=Re.get(b);if(ce.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(F.FRAMEBUFFER,ce.__webglFramebuffer),ee.copy(b.viewport),Me.copy(b.scissor),Ie=b.scissorTest,ue.viewport(ee),ue.scissor(Me),ue.setScissorTest(Ie),W=-1;return}else if(ce.__webglFramebuffer===void 0)Ue.setupRenderTarget(b);else if(ce.__hasExternalTextures)Ue.rebindTextures(b,Re.get(b.texture).__webglTexture,Re.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ze=b.depthTexture;if(ce.__boundDepthTexture!==ze){if(ze!==null&&Re.has(ze)&&(b.width!==ze.image.width||b.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(b)}}let ve=b.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(de=!0);let Ee=Re.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ee[L])?U=Ee[L][G]:U=Ee[L],O=!0):b.samples>0&&Ue.useMultisampledRTT(b)===!1?U=Re.get(b).__webglMultisampledFramebuffer:Array.isArray(Ee)?U=Ee[G]:U=Ee,ee.copy(b.viewport),Me.copy(b.scissor),Ie=b.scissorTest}else ee.copy(Le).multiplyScalar(ye).floor(),Me.copy(et).multiplyScalar(ye).floor(),Ie=it;if(G!==0&&(U=H),ue.bindFramebuffer(F.FRAMEBUFFER,U)&&ue.drawBuffers(b,U),ue.viewport(ee),ue.scissor(Me),ue.setScissorTest(Ie),O){let ce=Re.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+L,ce.__webglTexture,G)}else if(de){let ce=L;for(let ve=0;ve<b.textures.length;ve++){let Ee=Re.get(b.textures[ve]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ve,Ee.__webglTexture,G,ce)}}else if(b!==null&&G!==0){let ce=Re.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ce.__webglTexture,G)}W=-1};function Gl(b){let L=Re.get(b);return(L.__readFormat!==b.format||L.__readType!==b.type)&&(L.__readFormat=b.format,L.__readType=b.type,L.__formatReadable=ct.textureFormatReadable(b.format),L.__typeReadable=ct.textureTypeReadable(b.type)),L}this.readRenderTargetPixels=function(b,L,G,U,O,de,_e,ce=0){if(!(b&&b.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Re.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_e!==void 0&&(ve=ve[_e],Array.isArray(ve)&&(ve=ve[0])),ve){ue.bindFramebuffer(F.FRAMEBUFFER,ve);try{let Ee=b.textures[ce],ze=Ee.format,Ze=Ee.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ce);let Se=Gl(Ee);if(Se.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=b.width-U&&G>=0&&G<=b.height-O&&F.readPixels(L,G,U,O,ne.convert(ze),ne.convert(Ze),de)}finally{let Ee=j!==null?Re.get(j).__webglFramebuffer:null;ue.bindFramebuffer(F.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(b,L,G,U,O,de,_e,ce=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Re.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_e!==void 0&&(ve=ve[_e],Array.isArray(ve)&&(ve=ve[0])),ve)if(L>=0&&L<=b.width-U&&G>=0&&G<=b.height-O){ue.bindFramebuffer(F.FRAMEBUFFER,ve);let Ee=b.textures[ce],ze=Ee.format,Ze=Ee.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ce);let Se=Gl(Ee);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Xe),F.bufferData(F.PIXEL_PACK_BUFFER,de.byteLength,F.STREAM_READ),F.readPixels(L,G,U,O,ne.convert(ze),ne.convert(Ze),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let mt=j!==null?Re.get(j).__webglFramebuffer:null;ue.bindFramebuffer(F.FRAMEBUFFER,mt);let at=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Pd(F,at,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Xe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,de),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Xe),F.deleteSync(at),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,L=null,G=0){let U=Math.pow(2,-G),O=Math.floor(b.image.width*U),de=Math.floor(b.image.height*U),_e=L!==null?L.x:0,ce=L!==null?L.y:0;Ue.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,G,0,0,_e,ce,O,de),ue.unbindTexture()},this.copyTextureToTexture=function(b,L,G=null,U=null,O=0,de=0){let _e,ce,ve,Ee,ze,Ze,Se,Xe,mt,at=b.isCompressedTexture?b.mipmaps[de]:b.image;if(G!==null)_e=G.max.x-G.min.x,ce=G.max.y-G.min.y,ve=G.isBox3?G.max.z-G.min.z:1,Ee=G.min.x,ze=G.min.y,Ze=G.isBox3?G.min.z:0;else{let Ke=Math.pow(2,-O);_e=Math.floor(at.width*Ke),ce=Math.floor(at.height*Ke),b.isDataArrayTexture?ve=at.depth:b.isData3DTexture?ve=Math.floor(at.depth*Ke):ve=1,Ee=0,ze=0,Ze=0}U!==null?(Se=U.x,Xe=U.y,mt=U.z):(Se=0,Xe=0,mt=0);let nt=ne.convert(L.format),Nt=ne.convert(L.type),be;L.isData3DTexture?(Ue.setTexture3D(L,0),be=F.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ue.setTexture2DArray(L,0),be=F.TEXTURE_2D_ARRAY):(Ue.setTexture2D(L,0),be=F.TEXTURE_2D),ue.activeTexture(F.TEXTURE0),ue.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,L.flipY),ue.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ue.pixelStorei(F.UNPACK_ALIGNMENT,L.unpackAlignment);let Bt=ue.getParameter(F.UNPACK_ROW_LENGTH),Qe=ue.getParameter(F.UNPACK_IMAGE_HEIGHT),yn=ue.getParameter(F.UNPACK_SKIP_PIXELS),Ft=ue.getParameter(F.UNPACK_SKIP_ROWS),wa=ue.getParameter(F.UNPACK_SKIP_IMAGES);ue.pixelStorei(F.UNPACK_ROW_LENGTH,at.width),ue.pixelStorei(F.UNPACK_IMAGE_HEIGHT,at.height),ue.pixelStorei(F.UNPACK_SKIP_PIXELS,Ee),ue.pixelStorei(F.UNPACK_SKIP_ROWS,ze),ue.pixelStorei(F.UNPACK_SKIP_IMAGES,Ze);let Qi=b.isDataArrayTexture||b.isData3DTexture,vn=L.isDataArrayTexture||L.isData3DTexture;if(b.isDepthTexture){let Ke=Re.get(b),Rt=Re.get(L),li=Re.get(Ke.__renderTarget),dt=Re.get(Rt.__renderTarget);ue.bindFramebuffer(F.READ_FRAMEBUFFER,li.__webglFramebuffer),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let Tt=0;Tt<ve;Tt++)Qi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Re.get(b).__webglTexture,O,Ze+Tt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Re.get(L).__webglTexture,de,mt+Tt)),F.blitFramebuffer(Ee,ze,Ee+_e,ze+ce,Se,Xe,Se+_e,Xe+ce,F.DEPTH_BUFFER_BIT,F.NEAREST);ue.bindFramebuffer(F.READ_FRAMEBUFFER,null),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(O!==0||b.isRenderTargetTexture||Re.has(b)){let Ke=Re.get(b),Rt=Re.get(L);ue.bindFramebuffer(F.READ_FRAMEBUFFER,R),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let li=0;li<ve;li++)Qi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ke.__webglTexture,O,Ze+li):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ke.__webglTexture,O),vn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.__webglTexture,de,mt+li):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Rt.__webglTexture,de),O!==0?F.blitFramebuffer(Ee,ze,Ee+_e,ze+ce,Se,Xe,Se+_e,Xe+ce,F.COLOR_BUFFER_BIT,F.NEAREST):vn?F.copyTexSubImage3D(be,de,Se,Xe,mt+li,Ee,ze,_e,ce):F.copyTexSubImage2D(be,de,Se,Xe,Ee,ze,_e,ce);ue.bindFramebuffer(F.READ_FRAMEBUFFER,null),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else vn?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(be,de,Se,Xe,mt,_e,ce,ve,nt,Nt,at.data):L.isCompressedArrayTexture?F.compressedTexSubImage3D(be,de,Se,Xe,mt,_e,ce,ve,nt,at.data):F.texSubImage3D(be,de,Se,Xe,mt,_e,ce,ve,nt,Nt,at):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,de,Se,Xe,_e,ce,nt,Nt,at.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,de,Se,Xe,at.width,at.height,nt,at.data):F.texSubImage2D(F.TEXTURE_2D,de,Se,Xe,_e,ce,nt,Nt,at);ue.pixelStorei(F.UNPACK_ROW_LENGTH,Bt),ue.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Qe),ue.pixelStorei(F.UNPACK_SKIP_PIXELS,yn),ue.pixelStorei(F.UNPACK_SKIP_ROWS,Ft),ue.pixelStorei(F.UNPACK_SKIP_IMAGES,wa),de===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&F.generateMipmap(be),ue.unbindTexture()},this.initRenderTarget=function(b){Re.get(b).__webglFramebuffer===void 0&&Ue.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ue.setTextureCube(b,0):b.isData3DTexture?Ue.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ue.setTexture2DArray(b,0):Ue.setTexture2D(b,0),ue.unbindTexture()},this.resetState=function(){$=0,B=0,j=null,ue.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};var bs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var xi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},by=new In(-1,1,1,-1,0,1),wl=class extends yt{constructor(){super(),this.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Je([0,2,0,0,2,0],2))}},My=new wl,Ms=class{constructor(e){this._mesh=new qe(My,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,by)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var zo=class extends xi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof At?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Nn.clone(e.uniforms),this.material=new At({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ms(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ea=class extends xi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}},Oo=class extends xi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Bo=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new me);this._width=i.width,this._height=i.height,t=new _t(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new zo(bs),this.copyPass.material.blending=Zi,this.timer=new oa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,a=this.passes.length;s<a;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ea!==void 0&&(r instanceof Ea?i=!0:r instanceof Oo&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Go=class extends xi{constructor(e,t,i=null,s=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Pe}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}};var mu={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Es=class n extends xi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new Pe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new _t(a,r,{type:Dt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new _t(a,r,{type:Dt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new _t(a,r,{type:Dt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),a=Math.round(a/2),r=Math.round(r/2)}let o=mu;this.highPassUniforms=Nn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new At({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new me(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Nn.clone(bs.uniforms),this.blendMaterial=new At({uniforms:this.copyUniforms,vertexShader:bs.vertexShader,fragmentShader:bs.fragmentShader,premultipliedAlpha:!0,blending:ha,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Pe,this._oldClearAlpha=1,this._basic=new qt,this._fsQuad=new Ms(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,s),this.renderTargetsVertical[a].setSize(i,s),this.separableBlurMaterials[a].uniforms.invSize.value=new me(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(i*i))/i);let s=[],a=[];for(let r=1;r<e;r+=2){let o=t[r],c=r+1<e?t[r+1]:0,l=o+c;s.push((r*o+(r+1)*c)/l),a.push(l)}return new At({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:a}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new At({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Es.BlurDirectionX=new me(1,0);Es.BlurDirectionY=new me(0,1);function Al(){if(typeof document>"u")return!1;try{let n=document.createElement("canvas");return!!(n.getContext("webgl2",{failIfMajorPerformanceCaveat:!1})||n.getContext("webgl"))}catch{return!1}}function Ey(){let n=document.createElement("canvas");n.width=256,n.height=256;let e=n.getContext("2d");if(e){let i=e.createLinearGradient(0,0,256,256);i.addColorStop(0,"#d7eef4"),i.addColorStop(.5,"#8ec5d6"),i.addColorStop(1,"#4e8da6"),e.fillStyle=i,e.fillRect(0,0,256,256);for(let s=0;s<180;s+=1){let a=s*97%256,r=s*53%256,o=2+s%7;e.fillStyle=s%3===0?"rgba(255,255,255,0.18)":"rgba(8,34,52,0.18)",e.beginPath(),e.arc(a,r,o,0,Math.PI*2),e.fill()}}let t=new cs(n);return t.wrapS=Oi,t.wrapT=Oi,t}function Ty(){let n=document.createElement("canvas");n.width=256,n.height=256;let e=n.getContext("2d");if(e){e.fillStyle="#071e2d",e.fillRect(0,0,256,256),e.strokeStyle="rgba(82, 224, 212, 0.22)",e.lineWidth=2;for(let i=0;i<16;i+=1){let s=i*71%256,a=i*113%256;e.beginPath(),e.arc(s,a,24+i%4*14,0,Math.PI*2),e.stroke()}}let t=new cs(n);return t.wrapS=Oi,t.wrapT=Oi,t.repeat.set(4,4),t}var Vo=class{constructor(e){this.mode="3d";this.container=null;this.labelOverlay=null;this.state=null;this.renderer=null;this.composer=null;this.scene=null;this.camera=null;this.dynamicGroup=new mi;this.packetGroup=new mi;this.planktonPoints=null;this.coralTex=null;this.pickables=[];this.crisisRings=[];this.animatedPackets=[];this.labelTargets=[];this.rafId=0;this.elapsed=0;this.lastTime=0;this.theta=.52;this.phi=1.04;this.radius=9.4;this.dragging=!1;this.dragMoved=!1;this.lastPointer={x:0,y:0};this.raycaster=new ca;this.pointer=new me;this.boundPointerDown=null;this.boundPointerMove=null;this.boundPointerUp=null;this.boundWheel=null;this.callbacks=e}async mount(e){if(!Al())return!1;this.container=e,e.replaceChildren(),e.style.position="relative";let t=Math.max(320,e.clientWidth||900),i=Math.max(240,e.clientHeight||560);try{this.renderer=new Fo({antialias:!0,alpha:!1})}catch{return!1}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t,i),this.renderer.toneMapping=da,this.renderer.toneMappingExposure=1.15,this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.display="block",e.appendChild(this.renderer.domElement),this.labelOverlay=document.createElement("div"),this.labelOverlay.className="citadel-3d-labels",e.appendChild(this.labelOverlay),this.scene=new Vs,this.scene.background=new Pe(we.deepSea),this.scene.fog=new Gs(we.deepSea,.042),this.camera=new zt(44,t/i,.1,60),this.syncCamera();let s=new na(8975103,1058877,.95),a=new ps(14350847,1.35);a.position.set(5,9,6);let r=new ps(4973505,.85);r.position.set(-6,4,-5);let o=new ra(16755021,1.4,14);o.position.set(0,-3.2,0),this.scene.add(s,a,r,o),this.coralTex=Ey();let c=Ty(),l=new Ys(7.2,48),h=new $t({map:c,roughness:.78,metalness:.12,emissive:534072,emissiveIntensity:.45}),d=new qe(l,h);d.rotation.x=-Math.PI/2,d.position.y=-2.35,this.scene.add(d);let u=new qe(new us(.6,5.2,48),new qt({color:1927298,transparent:!0,opacity:.14,side:ei}));u.rotation.x=-Math.PI/2,u.position.y=-.82,this.scene.add(u);let p=140,g=new Float32Array(p*3);for(let x=0;x<p;x+=1)g[x*3]=(x*73%100/100-.5)*14,g[x*3+1]=(x*41%100/100-.4)*7.5,g[x*3+2]=(x*89%100/100-.5)*14;let v=new yt;v.setAttribute("position",new oi(g,3)),this.planktonPoints=new qs(v,new os({color:8321535,size:.08,transparent:!0,opacity:.58})),this.scene.add(this.planktonPoints),this.scene.add(this.dynamicGroup,this.packetGroup),this.composer=new Bo(this.renderer),this.composer.addPass(new Go(this.scene,this.camera));let f=new Es(new me(t,i),.38,.55,.52);this.composer.addPass(f),this.attachInputListeners(this.renderer.domElement),this.state&&this.rebuildScene(),this.lastTime=performance.now();let m=x=>{this.rafId=requestAnimationFrame(m);let M=Math.min(.05,(x-this.lastTime)/1e3);this.lastTime=x,this.elapsed+=M,this.tickAnimations(M),this.composer?.render(),this.syncLabels()};return this.rafId=requestAnimationFrame(m),!0}attachInputListeners(e){this.boundPointerDown=t=>{this.dragging=!0,this.dragMoved=!1,this.lastPointer={x:t.clientX,y:t.clientY}},this.boundPointerMove=t=>{if(!this.dragging)return;let i=t.clientX-this.lastPointer.x,s=t.clientY-this.lastPointer.y;Math.abs(i)+Math.abs(s)>3&&(this.dragMoved=!0),this.lastPointer={x:t.clientX,y:t.clientY},this.theta-=i*.0075,this.phi=Math.max(.32,Math.min(1.42,this.phi-s*.0065)),this.syncCamera()},this.boundPointerUp=t=>{let i=this.dragging&&!this.dragMoved;this.dragging=!1,i&&this.performRaycast(t)},this.boundWheel=t=>{t.preventDefault(),this.radius=Math.max(5.2,Math.min(15.5,this.radius+t.deltaY*.006)),this.syncCamera()},e.addEventListener("pointerdown",this.boundPointerDown),window.addEventListener("pointermove",this.boundPointerMove),window.addEventListener("pointerup",this.boundPointerUp),e.addEventListener("wheel",this.boundWheel,{passive:!1})}syncCamera(){if(!this.camera)return;let e=this.radius*Math.sin(this.phi)*Math.sin(this.theta),t=this.radius*Math.cos(this.phi),i=this.radius*Math.sin(this.phi)*Math.cos(this.theta);this.camera.position.set(e,t+.15,i),this.camera.lookAt(0,.1,0)}performRaycast(e){if(!this.renderer||!this.camera)return;let t=this.renderer.domElement.getBoundingClientRect();this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);let i=this.raycaster.intersectObjects(this.pickables,!0);if(i.length===0){this.callbacks.onClearSelection();return}let s=i[0].object;for(;s;){if(s.userData?.nodeId){this.callbacks.onSelectNode(String(s.userData.nodeId));return}if(s.userData?.edgeId){this.callbacks.onSelectEdge(String(s.userData.edgeId));return}s=s.parent}}nodeWorldPos(e){let t=e.layer==="root"?-1.65:.15;return new D(e.pos.x*3.3,t,e.pos.z*2.75)}update(e){this.state=e,this.scene&&this.rebuildScene()}clearGroup(e){for(;e.children.length>0;){let t=e.children[0];e.remove(t),t.traverse(i=>{i.geometry&&i.geometry.dispose();let s=i.material;if(Array.isArray(s))for(let a of s)a.dispose();else s&&s.dispose()})}}rebuildScene(){if(!this.state||!this.labelOverlay)return;let e=this.state;this.clearGroup(this.dynamicGroup),this.clearGroup(this.packetGroup),this.pickables=[],this.crisisRings=[],this.animatedPackets=[],this.labelTargets=[],this.labelOverlay.replaceChildren();let t=new Map;for(let r of e.topology.nodes)t.set(r.id,r);let i=new Set;for(let r of e.metrics.cycles)for(let o of r)i.add(o);let s=new qe(new $i(3.25,.045,12,64),new $t({color:4125349,emissive:1800794,emissiveIntensity:.7,roughness:.3,metalness:.5}));if(s.rotation.x=Math.PI/2,s.position.y=2.35,this.dynamicGroup.add(s),e.topology.pipeline.fanOutParallel){let r=new qe(new $i(3.55,.025,8,64),new qt({color:we.sidecarCyan,transparent:!0,opacity:.55}));r.rotation.x=Math.PI/2,r.position.y=2.48,this.dynamicGroup.add(r)}let a=Math.max(1,e.topology.sentinels.length);for(let r=0;r<e.topology.sentinels.length;r+=1){let o=e.topology.sentinels[r],c=Math.PI*2*r/a+.3,l=Math.cos(c)*3.25,h=Math.sin(c)*3.25,d=o.enabled?we.sentinelEmerald:we.sentinelOff,u=new qe(new ds(o.enabled?.24:.16,0),new $t({color:d,emissive:d,emissiveIntensity:o.enabled?.85:.12,roughness:.25,metalness:.4}));u.position.set(l,2.35,h),this.dynamicGroup.add(u)}for(let r of e.topology.nodes){let o=this.nodeWorldPos(r),c=La(r.kind),l=e.selectedNodeId===r.id,h=new mi;h.position.copy(o),h.userData={nodeId:r.id};let d=.64;r.kind==="monolith"?d=.88:r.layer==="root"&&(d=.72);let u=new qe(new Wi(d,d*.72,.22,r.layer==="root"?6:16),new $t({map:this.coralTex,color:r.layer==="root"?3877405:1985123,roughness:.68,metalness:.15}));u.position.y=-.15,h.add(u);let p=new qe(new us(d+.08,d+.17,28),new qt({color:Fa(r.teamId),transparent:!0,opacity:.62,side:ei}));p.rotation.x=-Math.PI/2,p.position.y=-.22,h.add(p);let g=new $t({map:this.coralTex,color:c,emissive:c,emissiveIntensity:l?.65:.28,roughness:.36,metalness:.18});if(r.layer==="root"){let M=new qe(new Wi(.18,.38,.72,6),g);M.position.y=.26,h.add(M);for(let _=0;_<3;_+=1){let T=Math.PI*2*_/3,C=new qe(new Js(.16,.48,5),g);C.position.set(Math.cos(T)*.32,.14,Math.sin(T)*.32),C.rotation.z=Math.cos(T)*.25,h.add(C)}}else if(r.kind==="monolith"){let M=new qe(new Ks(.55,1),g);M.position.y=.34,h.add(M);for(let _=0;_<4;_+=1){let T=Math.PI/2*_+.4,C=new qe(new Wi(.14,.2,.64,10),g);C.position.set(Math.cos(T)*.44,.28,Math.sin(T)*.44),h.add(C)}}else if(r.kind==="gateway"){let M=new qe(new ds(.46,0),g);M.position.y=.45,h.add(M)}else{let M=new qe(new Wi(.26,.42,.56,14),g);M.position.y=.24;let _=new qe(new hn(.26,16,12),new $t({color:we.coralPearl,emissive:c,emissiveIntensity:.45,roughness:.22}));_.position.y=.56,h.add(M,_)}if(r.hasSidecar||r.hasServiceMesh){let M=new qe(new hn(d*.92,20,14,0,Math.PI*2,0,Math.PI*.58),new ta({color:we.sidecarCyan,transparent:!0,opacity:.26,roughness:.1,metalness:.1}));M.position.y=.02,h.add(M)}if(r.hasAcl){let M=new qe(new $i(d+.14,.04,8,6),new $t({color:we.aclGold,emissive:we.aclGold,emissiveIntensity:.7}));M.rotation.x=Math.PI/2,M.position.y=.28,h.add(M)}if(r.antipattern!=="none"){let M=new $t({color:we.dangerCrimson,emissive:we.dangerCrimson,emissiveIntensity:.9});for(let _=0;_<5;_+=1){let T=Math.PI*2*_/5,C=new qe(new js(.11,0),M);C.position.set(Math.cos(T)*.52,.42+_%2*.18,Math.sin(T)*.52),h.add(C)}}if(r.crisisTarget&&!r.inspected){let M=new qe(new $i(d+.28,.045,10,32),new qt({color:we.crisisAmber,transparent:!0,opacity:.9}));M.rotation.x=Math.PI/2,M.position.y=.12,h.add(M),this.crisisRings.push(M)}if(l){let M=new qe(new $i(d+.22,.038,10,32),new qt({color:16777215}));M.rotation.x=Math.PI/2,M.position.y=.04,h.add(M)}this.dynamicGroup.add(h),this.pickables.push(h);let v=document.createElement("div");v.className=`citadel-3d-tag${l?" is-selected":""}${r.crisisTarget&&!r.inspected?" is-crisis":""}`;let f=e.activeFrame?.nodeHealth[r.id]??r.health,m=document.createElement("span");m.className="tag-q",m.textContent=r.quantumId.toUpperCase();let x=document.createElement("span");x.className="tag-hp",x.textContent=`${f}%`,v.append(m,document.createTextNode(` ${fe(r.label,e.lang)} `),x),this.labelOverlay.appendChild(v),this.labelTargets.push({el:v,worldPos:new D(o.x,o.y+1.05,o.z)})}for(let r of e.topology.edges){let o=t.get(r.from),c=t.get(r.to);if(!o||!c)continue;let l=this.nodeWorldPos(o).add(new D(0,.22,0)),h=this.nodeWorldPos(c).add(new D(0,.22,0)),d=l.clone().add(h).multiplyScalar(.5);d.y+=o.layer===c.layer?.52:.12;let u=h.clone().sub(l),p=new D(-u.z,0,u.x).normalize().multiplyScalar(.28);d.add(p);let g=new qi(l,d,h),f=i.has(r.from)&&i.has(r.to)&&r.kind!=="async_event"?we.dangerCrimson:Na(r.kind),m=.028+Math.min(.055,(ws[r.connascence]||2)*.005),x=new qe(new An(g,24,m,8,!1),new $t({color:f,emissive:f,emissiveIntensity:e.selectedEdgeId===r.id?.95:.45,transparent:!0,opacity:.88}));x.userData={edgeId:r.id},this.dynamicGroup.add(x),this.pickables.push(x);let M=new qe(new hn(e.selectedEdgeId===r.id?.16:.12,12,10),new $t({color:r.crisisTarget&&!r.inspected?we.crisisAmber:f,emissive:r.crisisTarget&&!r.inspected?we.crisisAmber:f,emissiveIntensity:.85}));if(M.position.copy(g.getPoint(.5)),M.userData={edgeId:r.id},this.dynamicGroup.add(M),this.pickables.push(M),(r.kind==="shared_db"||o.layer==="root"||c.layer==="root")&&(e.topology.data.expandContractStage==="expand"||e.topology.data.expandContractStage==="migrate")){let T=l.clone().add(h).multiplyScalar(.5).sub(p.clone().multiplyScalar(1.4)),C=new qi(l,T,h),y=new qe(new An(C,20,.03,8,!1),new qt({color:we.sentinelEmerald,transparent:!0,opacity:.72}));this.dynamicGroup.add(y)}let _=new qe(new hn(.075,10,8),new qt({color:16777215}));this.packetGroup.add(_),this.animatedPackets.push({mesh:_,curve:g,speed:.35+r.id.charCodeAt(r.id.length-1)%3*.12,offset:r.id.charCodeAt(0)%7*.13})}if(e.activeFrame)for(let r of e.activeFrame.pulses){let o=t.get(r.toId);if(!o)continue;let c=this.nodeWorldPos(o).add(new D(0,.45,0)),l=new D(c.x*.7,2.35,c.z*.7),h=new qi(l,l.clone().lerp(c,.5).add(new D(0,.2,0)),c),d=we.sidecarCyan;r.kind==="corruption"?d=we.dangerCrimson:r.kind==="intercept"&&(d=we.sentinelEmerald);let u=new qe(new An(h,14,.032,6,!1),new qt({color:d,transparent:!0,opacity:.7}));this.dynamicGroup.add(u)}}tickAnimations(e){this.planktonPoints&&(this.planktonPoints.rotation.y+=e*.035);let t=1+.18*Math.sin(this.elapsed*4.2);for(let i of this.crisisRings)i.scale.set(t,t,1);for(let i of this.animatedPackets){let s=(this.elapsed*i.speed+i.offset)%1;i.mesh.position.copy(i.curve.getPoint(s))}}syncLabels(){if(!this.camera||!this.renderer||!this.labelOverlay)return;let e=this.renderer.domElement.clientWidth,t=this.renderer.domElement.clientHeight;for(let i of this.labelTargets){let s=i.worldPos.clone().project(this.camera);if(s.z>1){i.el.style.display="none";continue}let a=(s.x*.5+.5)*e,r=(-s.y*.5+.5)*t;i.el.style.display="block",i.el.style.transform=`translate(${Math.round(a)}px, ${Math.round(r)}px) translate(-50%, -100%)`}}resize(){if(!this.container||!this.renderer||!this.camera||!this.composer)return;let e=Math.max(320,this.container.clientWidth||900),t=Math.max(240,this.container.clientHeight||560);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.composer.setSize(e,t)}dispose(){this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0);let e=this.renderer?.domElement;e&&this.boundPointerDown&&e.removeEventListener("pointerdown",this.boundPointerDown),this.boundPointerMove&&window.removeEventListener("pointermove",this.boundPointerMove),this.boundPointerUp&&window.removeEventListener("pointerup",this.boundPointerUp),e&&this.boundWheel&&e.removeEventListener("wheel",this.boundWheel),this.clearGroup(this.dynamicGroup),this.clearGroup(this.packetGroup),this.coralTex?.dispose(),this.renderer?.dispose(),this.renderer=null,this.composer=null,this.scene=null,this.camera=null,this.container&&this.container.replaceChildren()}};var Cy=new Set(["script","iframe","object","embed","link","meta"]);function Il(n){return n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function gu(n){n.replaceChildren()}function wy(n){let e=[n];for(;e.length>0;){let t=e.pop(),i=Array.from(t.children);for(let s of i){let a=s.tagName.toLowerCase();if(Cy.has(a)){s.remove();continue}for(let r of Array.from(s.attributes)){let o=r.name.toLowerCase(),c=r.value.trim().toLowerCase();(o.startsWith("on")||c.startsWith("javascript:"))&&s.removeAttribute(r.name)}e.push(s)}}}function Fn(n,e){let s=new DOMParser().parseFromString(`<div>${e}</div>`,"text/html").body.firstElementChild;if(!s){n.replaceChildren();return}wy(s);let a=[];for(let r of Array.from(s.childNodes))a.push(document.importNode(r,!0));n.replaceChildren(...a)}function Ay(n){return n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Iy(n,e){let t=e==="zh"?n.captionZh:`Figure ${n.number}. ${n.captionEn}`;return t.length>74?`${t.slice(0,71)}...`:t}function Rl(n,e){let t=n.number,i=n.chapter*31+n.line,s=Ay(Iy(n,e)),a="";switch(n.archetype){case"main-sequence":a=`
        <rect x="34" y="22" width="252" height="128" rx="8" fill="#071d2c" stroke="#2c6b82"/>
        <polygon points="34,150 34,92 126,150" fill="rgba(255,77,109,0.22)"/>
        <polygon points="286,22 286,80 194,22" fill="rgba(255,179,71,0.22)"/>
        <line x1="34" y1="22" x2="286" y2="150" stroke="#3ef2a5" stroke-width="2" stroke-dasharray="5 4"/>
        <circle cx="${70+i%40}" cy="${128-i%20}" r="7" fill="#ff4d6d"/>
        <circle cx="${155+i%30}" cy="${85+i%15}" r="7" fill="#3ef2a5"/>
        <circle cx="244" cy="48" r="6" fill="#ffb347"/>
        <text x="42" y="143" fill="#ff8fa3" font-size="9">${e==="zh"?"\u75DB\u82E6\u533A Zone of Pain":"Zone of Pain"}</text>
        <text x="198" y="36" fill="#ffd166" font-size="9">${e==="zh"?"\u65E0\u7528\u533A Uselessness":"Zone of Uselessness"}</text>
        <text x="128" y="72" fill="#3ef2a5" font-size="9">D = |A + I - 1|</text>`;break;case"dsm-matrix":{let r="";for(let o=0;o<5;o+=1)for(let c=0;c<5;c+=1){let l=o===c,h=!l&&(o+c+i)%5===0,d=!l&&o>c&&(o+c)%2===1,u=l?"#123449":h?"rgba(255,77,109,0.68)":d?"rgba(75,227,193,0.48)":"rgba(20,55,78,0.4)";r+=`<rect x="${92+c*28}" y="${24+o*24}" width="24" height="20" rx="3" fill="${u}" stroke="#24536b"/>`,(h||d)&&(r+=`<text x="${104+c*28}" y="${38+o*24}" text-anchor="middle" fill="#e8f6fa" font-size="10">${h?"\xD7":"\u2022"}</text>`)}a=`
        ${r}
        <text x="26" y="42" fill="#8ed8e8" font-size="9">DSM</text>
        <text x="26" y="60" fill="#ff8fa3" font-size="9">\xD7 ${e==="zh"?"\u5FAA\u73AF":"Cycle"}</text>
        <text x="26" y="76" fill="#4be3c1" font-size="9">\u2022 ${e==="zh"?"\u826F\u6027":"Clean"}</text>`;break}case"cycle-graph":a=`
        <path d="M 95 54 Q 160 22 225 54" fill="none" stroke="#ff4d6d" stroke-width="2.5"/>
        <path d="M 225 54 Q 245 104 160 132" fill="none" stroke="#ff4d6d" stroke-width="2.5"/>
        <path d="M 160 132 Q 75 104 95 54" fill="none" stroke="#ff4d6d" stroke-width="2.5" stroke-dasharray="5 3"/>
        <circle cx="95" cy="54" r="20" fill="#12384e" stroke="#4be3c1" stroke-width="2"/>
        <circle cx="225" cy="54" r="20" fill="#12384e" stroke="#67b8ff" stroke-width="2"/>
        <circle cx="160" cy="132" r="20" fill="#12384e" stroke="#ffb347" stroke-width="2"/>
        <text x="95" y="58" text-anchor="middle" fill="#e8f6fa" font-size="10">A</text>
        <text x="225" y="58" text-anchor="middle" fill="#e8f6fa" font-size="10">B</text>
        <text x="160" y="136" text-anchor="middle" fill="#e8f6fa" font-size="10">C</text>
        <text x="160" y="88" text-anchor="middle" fill="#ff8fa3" font-size="10" font-weight="700">${e==="zh"?"\u5FAA\u73AF\u4F9D\u8D56\u73AF":"Cyclic Coupling"}</text>`;break;case"pipeline":a=`
        <line x1="28" y1="86" x2="292" y2="86" stroke="#3ef2a5" stroke-width="2.4"/>
        <path d="M 110 86 Q 150 42 195 42 L 240 86" fill="none" stroke="#7ef9ff" stroke-width="1.8"/>
        <path d="M 110 86 Q 150 130 195 130 L 240 86" fill="none" stroke="#7ef9ff" stroke-width="1.8"/>
        <rect x="26" y="72" width="52" height="28" rx="6" fill="#12384e" stroke="#67b8ff"/>
        <rect x="148" y="28" width="66" height="26" rx="6" fill="#103d3c" stroke="#3ef2a5"/>
        <rect x="148" y="73" width="66" height="26" rx="6" fill="#103d3c" stroke="#3ef2a5"/>
        <rect x="148" y="116" width="66" height="26" rx="6" fill="#103d3c" stroke="#ffd166"/>
        <rect x="246" y="72" width="48" height="28" rx="6" fill="#15473e" stroke="#3ef2a5"/>
        <text x="52" y="90" text-anchor="middle" fill="#e8f6fa" font-size="9">Commit</text>
        <text x="181" y="45" text-anchor="middle" fill="#3ef2a5" font-size="8.5">Atomic FF</text>
        <text x="181" y="90" text-anchor="middle" fill="#3ef2a5" font-size="8.5">CDC / API</text>
        <text x="181" y="133" text-anchor="middle" fill="#ffd166" font-size="8.5">Canary FF</text>
        <text x="270" y="90" text-anchor="middle" fill="#e8f6fa" font-size="9">Prod</text>`;break;case"archunit-layers":a=`
        <rect x="52" y="24" width="216" height="28" rx="6" fill="#1c2f59" stroke="#a799ff"/>
        <rect x="52" y="68" width="216" height="28" rx="6" fill="#103d47" stroke="#4be3c1"/>
        <rect x="52" y="112" width="216" height="28" rx="6" fill="#332819" stroke="#e6a145"/>
        <line x1="120" y1="52" x2="120" y2="68" stroke="#3ef2a5" stroke-width="2"/>
        <line x1="120" y1="96" x2="120" y2="112" stroke="#3ef2a5" stroke-width="2"/>
        <path d="M 226 112 Q 254 82 226 52" fill="none" stroke="#ff4d6d" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="160" y="42" text-anchor="middle" fill="#e8f6fa" font-size="10">UI / Presentation Layer</text>
        <text x="160" y="86" text-anchor="middle" fill="#e8f6fa" font-size="10">Domain / Business Layer</text>
        <text x="160" y="130" text-anchor="middle" fill="#e8f6fa" font-size="10">Persistence / Infra Layer</text>
        <text x="276" y="85" fill="#ff4d6d" font-size="10" font-weight="700">\u2715</text>`;break;case"spectrum-scale":a=`
        <defs><linearGradient id="sp-${t}" x1="0" x2="1"><stop offset="0%" stop-color="#3ef2a5"/><stop offset="50%" stop-color="#ffb347"/><stop offset="100%" stop-color="#ff4d6d"/></linearGradient></defs>
        <rect x="34" y="70" width="252" height="16" rx="8" fill="url(#sp-${t})"/>
        <text x="34" y="58" fill="#3ef2a5" font-size="10" font-weight="700">${e==="zh"?"\u5F31\u8026\u5408 / \u5BBD\u677E\u5951\u7EA6":"Weak / Loose (CoN \xB7 CDC)"}</text>
        <text x="286" y="58" text-anchor="end" fill="#ff8fa3" font-size="10" font-weight="700">${e==="zh"?"\u5F3A\u8026\u5408 / \u50F5\u5316\u5951\u7EA6":"Strong / Strict (CoI \xB7 Stamp)"}</text>
        <circle cx="72" cy="78" r="6" fill="#061621" stroke="#fff" stroke-width="2"/>
        <circle cx="160" cy="78" r="6" fill="#061621" stroke="#fff" stroke-width="2"/>
        <circle cx="248" cy="78" r="6" fill="#061621" stroke="#fff" stroke-width="2"/>
        <text x="160" y="116" text-anchor="middle" fill="#a8d5e5" font-size="9.5">${e==="zh"?"\u2190 \u91CD\u6784\u65B9\u5411\uFF1A\u628A\u5F3A\u52A8\u6001\u540C\u751F\u964D\u7EA7\u4E3A\u5F31\u9759\u6001\u540C\u751F":"<- Refactoring Guide: Weaken Connascence"}</text>`;break;case"expand-contract":a=`
        <rect x="20" y="34" width="84" height="92" rx="8" fill="#122d3f" stroke="#e6a145"/>
        <rect x="118" y="34" width="84" height="92" rx="8" fill="#103d3c" stroke="#3ef2a5"/>
        <rect x="216" y="34" width="84" height="92" rx="8" fill="#0f3548" stroke="#7ef9ff"/>
        <text x="62" y="54" text-anchor="middle" fill="#ffd166" font-size="9.5" font-weight="700">1. EXPAND</text>
        <text x="160" y="54" text-anchor="middle" fill="#3ef2a5" font-size="9.5" font-weight="700">2. MIGRATE</text>
        <text x="258" y="54" text-anchor="middle" fill="#7ef9ff" font-size="9.5" font-weight="700">3. CONTRACT</text>
        <circle cx="62" cy="92" r="14" fill="rgba(230,161,69,0.4)" stroke="#e6a145"/>
        <circle cx="146" cy="92" r="12" fill="rgba(230,161,69,0.35)" stroke="#e6a145"/>
        <circle cx="174" cy="92" r="12" fill="rgba(62,242,165,0.4)" stroke="#3ef2a5"/>
        <circle cx="258" cy="92" r="15" fill="rgba(126,249,255,0.4)" stroke="#7ef9ff"/>
        <line x1="104" y1="80" x2="118" y2="80" stroke="#8ed8e8" stroke-width="2"/>
        <line x1="202" y1="80" x2="216" y2="80" stroke="#8ed8e8" stroke-width="2"/>`;break;case"mesh-sidecar":a=`
        <polygon points="88,44 122,64 122,104 88,124 54,104 54,64" fill="rgba(75,227,193,0.2)" stroke="#4be3c1" stroke-width="2"/>
        <polygon points="232,44 266,64 266,104 232,124 198,104 198,64" fill="rgba(103,184,255,0.2)" stroke="#67b8ff" stroke-width="2"/>
        <circle cx="88" cy="84" r="44" fill="none" stroke="#7ef9ff" stroke-width="1.8" stroke-dasharray="5 4"/>
        <circle cx="232" cy="84" r="44" fill="none" stroke="#7ef9ff" stroke-width="1.8" stroke-dasharray="5 4"/>
        <line x1="132" y1="84" x2="188" y2="84" stroke="#3ef2a5" stroke-width="2.6"/>
        <text x="88" y="88" text-anchor="middle" fill="#e8f6fa" font-size="9">Domain Q1</text>
        <text x="232" y="88" text-anchor="middle" fill="#e8f6fa" font-size="9">Domain Q2</text>
        <text x="160" y="72" text-anchor="middle" fill="#7ef9ff" font-size="9">Sidecar / Mesh</text>`;break;case"quantum-topology":a=`
        <ellipse cx="92" cy="84" rx="56" ry="44" fill="rgba(75,227,193,0.12)" stroke="#4be3c1" stroke-dasharray="5 4"/>
        <ellipse cx="228" cy="84" rx="56" ry="44" fill="rgba(103,184,255,0.12)" stroke="#67b8ff" stroke-dasharray="5 4"/>
        <circle cx="92" cy="68" r="16" fill="#14445c" stroke="#4be3c1" stroke-width="2"/>
        <rect x="76" y="96" width="32" height="16" rx="4" fill="#3a2a19" stroke="#e6a145"/>
        <circle cx="228" cy="68" r="16" fill="#14445c" stroke="#67b8ff" stroke-width="2"/>
        <rect x="212" y="96" width="32" height="16" rx="4" fill="#123e4f" stroke="#46e0ff"/>
        <path d="M 110 68 Q 160 44 210 68" fill="none" stroke="#3ef2a5" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="92" y="72" text-anchor="middle" fill="#fff" font-size="9">Q1</text>
        <text x="228" y="72" text-anchor="middle" fill="#fff" font-size="9">Q2</text>
        <text x="160" y="45" text-anchor="middle" fill="#3ef2a5" font-size="8.5">Async Contract</text>`;break;case"message-flow":a=`
        <line x1="66" y1="30" x2="66" y2="142" stroke="#67b8ff" stroke-width="2"/>
        <line x1="160" y1="30" x2="160" y2="142" stroke="#4be3c1" stroke-width="2"/>
        <line x1="254" y1="30" x2="254" y2="142" stroke="#a799ff" stroke-width="2"/>
        <line x1="66" y1="54" x2="160" y2="66" stroke="#3ef2a5" stroke-width="2.2"/>
        <line x1="160" y1="80" x2="254" y2="94" stroke="#7ef9ff" stroke-width="2.2"/>
        <line x1="254" y1="112" x2="66" y2="128" stroke="#ffd166" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="66" y="22" text-anchor="middle" fill="#e8f6fa" font-size="9">Producer</text>
        <text x="160" y="22" text-anchor="middle" fill="#e8f6fa" font-size="9">Broker / Trace</text>
        <text x="254" y="22" text-anchor="middle" fill="#e8f6fa" font-size="9">Consumer</text>
        <text x="160" y="148" text-anchor="middle" fill="#8ed8e8" font-size="8.5">Correlation ID \xB7 Async / Sync Flow</text>`;break;case"conway-teams":a=`
        <rect x="28" y="34" width="116" height="96" rx="10" fill="rgba(255,77,109,0.1)" stroke="#ff4d6d" stroke-dasharray="4 3"/>
        <rect x="176" y="34" width="116" height="96" rx="10" fill="rgba(62,242,165,0.12)" stroke="#3ef2a5"/>
        <text x="86" y="52" text-anchor="middle" fill="#ff8fa3" font-size="9" font-weight="700">${e==="zh"?"\u804C\u80FD\u5B64\u5C9B Silos":"Functional Silos"}</text>
        <text x="234" y="52" text-anchor="middle" fill="#3ef2a5" font-size="9" font-weight="700">${e==="zh"?"\u9006\u5EB7\u5A01\u8DE8\u804C\u80FD\u5C0F\u961F":"Inverse Conway Squads"}</text>
        <rect x="42" y="62" width="88" height="16" rx="3" fill="#2d4159"/><rect x="42" y="84" width="88" height="16" rx="3" fill="#2d4159"/><rect x="42" y="106" width="88" height="16" rx="3" fill="#2d4159"/>
        <rect x="190" y="64" width="24" height="54" rx="5" fill="#185a5c" stroke="#4be3c1"/>
        <rect x="222" y="64" width="24" height="54" rx="5" fill="#1b4d6e" stroke="#67b8ff"/>
        <rect x="254" y="64" width="24" height="54" rx="5" fill="#3c3468" stroke="#a799ff"/>`;break;case"metric-curve":a=`
        <line x1="40" y1="138" x2="286" y2="138" stroke="#4f8299" stroke-width="1.6"/>
        <line x1="40" y1="26" x2="40" y2="138" stroke="#4f8299" stroke-width="1.6"/>
        <path d="M 44 128 Q 140 122 276 34" fill="none" stroke="#ff8c42" stroke-width="2.4"/>
        <path d="M 44 44 Q 150 112 276 124" fill="none" stroke="#3ef2a5" stroke-width="2.4"/>
        <circle cx="152" cy="92" r="5" fill="#ffd166"/>
        <text x="274" y="48" text-anchor="end" fill="#ff8c42" font-size="9">${e==="zh"?"\u590D\u6742\u5EA6 / \u6210\u672C":"Cost / Overhead"}</text>
        <text x="274" y="116" text-anchor="end" fill="#3ef2a5" font-size="9">${e==="zh"?"\u6F14\u5316\u6536\u76CA":"Evolvability"}</text>`;break;case"module-split":a=`
        <rect x="30" y="54" width="76" height="56" rx="8" fill="#2c3347" stroke="#d98a6c" stroke-width="2"/>
        <text x="68" y="86" text-anchor="middle" fill="#e8f6fa" font-size="9.5">Shared Core</text>
        <line x1="112" y1="82" x2="148" y2="82" stroke="#3ef2a5" stroke-width="2.5"/>
        <rect x="156" y="28" width="128" height="28" rx="6" fill="#103d47" stroke="#4be3c1"/>
        <rect x="156" y="68" width="128" height="28" rx="6" fill="#153959" stroke="#67b8ff"/>
        <rect x="156" y="108" width="128" height="28" rx="6" fill="#292e54" stroke="#a799ff"/>
        <text x="220" y="46" text-anchor="middle" fill="#e8f6fa" font-size="9">Module A \xB7 Decoupled</text>
        <text x="220" y="86" text-anchor="middle" fill="#e8f6fa" font-size="9">Module B \xB7 Cohesive</text>
        <text x="220" y="126" text-anchor="middle" fill="#e8f6fa" font-size="9">ACL / Isolated Lib</text>`;break;case"sentinel-shield":a=`
        <polygon points="160,24 226,48 214,116 160,144 106,116 94,48" fill="rgba(62,242,165,0.16)" stroke="#3ef2a5" stroke-width="2.4"/>
        <circle cx="160" cy="84" r="24" fill="rgba(126,249,255,0.22)" stroke="#7ef9ff" stroke-width="1.8"/>
        <text x="160" y="82" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">FITNESS</text>
        <text x="160" y="95" text-anchor="middle" fill="#3ef2a5" font-size="8.5">GUARDRAIL</text>`;break;default:a=`
        <polygon points="160,24 230,60 218,128 102,128 90,60" fill="rgba(75,227,193,0.14)" stroke="#4be3c1" stroke-width="2"/>
        <circle cx="160" cy="84" r="22" fill="#12384e" stroke="#ffd166" stroke-width="2"/>
        <text x="160" y="88" text-anchor="middle" fill="#fff" font-size="9.5">Domain</text>
        <text x="160" y="20" text-anchor="middle" fill="#7ef9ff" font-size="8.5">Security</text>
        <text x="256" y="64" text-anchor="middle" fill="#4be3c1" font-size="8.5">Perf</text>
        <text x="234" y="142" text-anchor="middle" fill="#ffd166" font-size="8.5">Data</text>
        <text x="86" y="142" text-anchor="middle" fill="#a799ff" font-size="8.5">Scale</text>
        <text x="64" y="64" text-anchor="middle" fill="#3ef2a5" font-size="8.5">Evo</text>`;break}return`
    <svg viewBox="0 0 320 176" class="evo-figure-svg" role="img" aria-label="${s}">
      <rect x="0" y="0" width="320" height="176" rx="10" fill="#061621"/>
      ${a}
      <rect x="0" y="152" width="320" height="24" fill="rgba(6,22,33,0.88)"/>
      <text x="10" y="168" fill="#bfe9f5" font-size="9.5" font-weight="600">${s}</text>
    </svg>`}var _i=["evolvability","cycleTime","resiliency","performance","security","cognitiveBudget"];function Ta(n,e,t,i,s){let a=-Math.PI/2+Math.PI*2*i/s;return[n+Math.cos(a)*t,e+Math.sin(a)*t]}function yu(n,e,t){let r="";for(let h of[.33,.66,1]){let d=_i.map((u,p)=>Ta(132,110,76*h,p,_i.length).join(",")).join(" ");r+=`<polygon points="${d}" fill="none" stroke="rgba(126,249,255,0.16)" stroke-width="1"/>`}for(let h=0;h<_i.length;h+=1){let[d,u]=Ta(132,110,76,h,_i.length);r+=`<line x1="132" y1="110" x2="${d.toFixed(1)}" y2="${u.toFixed(1)}" stroke="rgba(126,249,255,0.14)"/>`}let o="";e&&(o=`<polygon points="${_i.map((d,u)=>Ta(132,110,e[d]/100*76,u,_i.length).join(",")).join(" ")}" fill="rgba(255,179,71,0.16)" stroke="#ffb347" stroke-width="1.6" stroke-dasharray="4 3"/>`);let c=_i.map((h,d)=>Ta(132,110,n[h]/100*76,d,_i.length).join(",")).join(" "),l="";for(let h=0;h<_i.length;h+=1){let d=_i[h],[u,p]=Ta(132,110,98,h,_i.length),g=fe(Wl[d],t).split(" ")[0],v=n[d],f=e?v-e[d]:0,m=e&&f!==0?` (${f>0?"+":""}${f})`:"";l+=`<text x="${u.toFixed(1)}" y="${(p+3).toFixed(1)}" text-anchor="middle" fill="#cfeef7" font-size="9.5" font-weight="600">${g} ${v}${m}</text>`}return`
    <svg viewBox="0 0 264 222" class="radar-svg">
      ${r}
      ${o}
      <polygon points="${c}" fill="rgba(62,242,165,0.24)" stroke="#3ef2a5" stroke-width="2.2"/>
      ${l}
    </svg>`}function vu(n,e,t){let o="";for(let c of n.coupling){let l=32+c.instability*196,h=16+(1-c.abstractness)*148,d=c.zone==="zone_of_pain"?"#ff4d6d":c.zone==="zone_of_uselessness"?"#ffb347":"#3ef2a5",u=c.nodeId===e;o+=`<g class="ms-dot" data-node="${c.nodeId}" style="cursor:pointer">
      <circle cx="${l.toFixed(1)}" cy="${h.toFixed(1)}" r="${u?7:5}" fill="${d}" stroke="${u?"#fff":"#061621"}" stroke-width="${u?2:1.2}"/>
      <text x="${(l+7).toFixed(1)}" y="${(h+3).toFixed(1)}" fill="#d9f4fb" font-size="8.5">${c.nodeId} (D=${c.distance})</text>
    </g>`}return`
    <svg viewBox="0 0 250 190" class="ms-svg">
      <rect x="32" y="16" width="196" height="148" rx="6" fill="#071d2c" stroke="#285c75"/>
      <polygon points="32,164 32,${16+148*.58} ${32+196*.42},164" fill="rgba(255,77,109,0.22)"/>
      <polygon points="228,16 228,${16+148*.42} ${32+196*.58},16" fill="rgba(255,179,71,0.22)"/>
      <line x1="32" y1="16" x2="228" y2="164" stroke="#3ef2a5" stroke-width="1.8" stroke-dasharray="4 3"/>
      ${o}
      <text x="36" y="159" fill="#ff8fa3" font-size="8.5">${t==="zh"?"\u75DB\u82E6\u533A":"Pain"}</text>
      <text x="224" y="28" text-anchor="end" fill="#ffd166" font-size="8.5">${t==="zh"?"\u65E0\u7528\u533A":"Useless"}</text>
      <text x="${32+196/2}" y="182" text-anchor="middle" fill="#8ed8e8" font-size="9">${t==="zh"?"\u4E0D\u7A33\u5B9A\u6027 I = Ce/(Ca+Ce) \u2192":"Instability I ->"}</text>
      <text x="12" y="${16+148/2}" text-anchor="middle" fill="#8ed8e8" font-size="9" transform="rotate(-90 12 ${16+148/2})">${t==="zh"?"\u62BD\u8C61\u5EA6 A \u2192":"Abstractness A ->"}</text>
    </svg>`}function xu(n){let{nodeIds:e,matrix:t}=n.dsm;if(e.length===0)return"";let i=new Set;for(let r of n.cycles)for(let o of r)i.add(o);let s="<tr><th>DSM</th>";for(let r of e)s+=`<th title="${r}">${r.slice(0,5)}</th>`;s+="</tr>";let a="";for(let r=0;r<e.length;r+=1){a+=`<tr><th title="${e[r]}">${e[r].slice(0,6)}</th>`;for(let o=0;o<e.length;o+=1){let c=t[r][o],l=r===o,h=c>0&&i.has(e[r])&&i.has(e[o]),d=l?"dsm-diag":h?"dsm-cycle":c>0?"dsm-dep":"dsm-zero";a+=`<td class="${d}">${l?"\u2014":c>0?c:""}</td>`}a+="</tr>"}return`<table class="dsm-table"><thead>${s}</thead><tbody>${a}</tbody></table>`}var Lt=Hl,Pl=class{constructor(){this.scenario=Di[0];this.topology=ft(Di[0].initialCitadel);this.selectedNodeId=null;this.selectedEdgeId=null;this.report=null;this.activeFrameIdx=-1;this.activeTab="workbench";this.modal="none";this.catalogFilterChapter=0;this.figureFilterChapter=0;this.highlightedSentinel=null;this.coachExpanded=!0;this.lastActionFeedback=null;this.toastTimer=0;this.audio=new Aa;this.renderer=null;this.playbackTimer=0}async init(){this.save=await vh(),this.audio.configure({musicVolume:this.save.musicVolume,sfxVolume:this.save.sfxVolume,muted:this.save.muted}),this.loadScenario(this.save.currentScenarioId,!1),this.bindGlobalEvents(),this.renderChrome(),await this.mountRenderer(this.save.viewMode),this.syncRenderer(),"serviceWorker"in navigator&&window.location.protocol.startsWith("http")&&navigator.serviceWorker.register("./sw.js").catch(()=>{})}get lang(){return this.save.lang}hasTool(e){return this.scenario.unlockedTools.includes(e)}currentBeat(){return this.report?"simulate":en(this.topology)?"engineer":"inspect"}showToast(e){let t=document.getElementById("evo-toast");t&&(t.textContent=e,t.classList.add("is-visible")),window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{document.getElementById("evo-toast")?.classList.remove("is-visible")},3600)}loadScenario(e,t=!0){this.stopPlayback(),this.scenario=Kl(e),this.topology=ft(this.scenario.initialCitadel),this.selectedNodeId=null,this.selectedEdgeId=null,this.highlightedSentinel=null,this.lastActionFeedback=null,this.report=null,this.activeFrameIdx=-1,this.activeTab="workbench",t&&(this.save.currentScenarioId=this.scenario.id,Mi(this.save)),this.renderChrome(),this.syncRenderer()}async mountRenderer(e){let t=document.getElementById("citadel-viewport");if(!t)return;this.renderer&&(this.renderer.dispose(),this.renderer=null);let i={onSelectNode:a=>this.handleSelectNode(a),onSelectEdge:a=>this.handleSelectEdge(a),onClearSelection:()=>{this.selectedNodeId=null,this.selectedEdgeId=null,this.renderCockpit(),this.syncRenderer()}},s=e;if(s==="3d"&&!Al()&&(s="2d",this.showToast(fe(Fe.webglFallback,this.lang))),s==="3d"){let a=new Vo(i);await a.mount(t)?(this.renderer=a,this.save.viewMode="3d"):(s="2d",this.showToast(fe(Fe.webglFallback,this.lang)))}if(s==="2d"){let a=new ka(i);await a.mount(t),this.renderer=a,this.save.viewMode="2d"}Mi(this.save),this.updateViewButtons(),this.syncRenderer()}async toggleViewMode(){this.audio.playEdit();let e=this.save.viewMode==="3d"?"2d":"3d";await this.mountRenderer(e)}handleSelectNode(e){let t=en(this.topology);this.topology=As(this.topology,e),this.selectedNodeId=e,this.selectedEdgeId=null;let i=en(this.topology);!t&&i?this.audio.playSentinel():this.audio.playInspect(),this.activeTab="workbench",this.renderStatusAndBeats(),this.renderCockpit(),this.syncRenderer()}handleSelectEdge(e){let t=en(this.topology);this.topology=As(this.topology,e),this.selectedEdgeId=e,this.selectedNodeId=null;let i=en(this.topology);!t&&i?this.audio.playSentinel():this.audio.playInspect(),this.activeTab="workbench",this.renderStatusAndBeats(),this.renderCockpit(),this.syncRenderer()}mutateTopology(e,t="edit",i){let s=bi(this.topology),a=ji(this.topology,s,Sn(this.save)),r=bi(e),o=ji(e,r,Sn(this.save)),c=[],l=o.evolvability-a.evolvability,h=o.cycleTime-a.cycleTime,d=o.resiliency-a.resiliency,u=o.performance-a.performance,p=o.security-a.security,g=o.cognitiveBudget-a.cognitiveBudget;l!==0&&c.push(`Evo ${l>0?"+":""}${l}`),h!==0&&c.push(`Cycle ${h>0?"+":""}${h}`),d!==0&&c.push(`Res ${d>0?"+":""}${d}`),u!==0&&c.push(`Perf ${u>0?"+":""}${u}`),p!==0&&c.push(`Sec ${p>0?"+":""}${p}`),g!==0&&c.push(`Org ${g>0?"+":""}${g}`);let v=c.length>0?` [${c.join(" \xB7 ")}]`:"";i&&(this.lastActionFeedback={zh:`${i.zh}${v}`,en:`${i.en}${v}`}),this.topology=e,this.highlightedSentinel=null,this.report=null,this.activeFrameIdx=-1,this.stopPlayback(),t==="prune"?this.audio.playPrune():t==="sentinel"?this.audio.playSentinel():t==="data"?this.audio.playDataStep():this.audio.playEdit(),this.renderStatusAndBeats(),this.renderCockpit(),this.renderDock(),this.syncRenderer()}focusCoachStep(e){if(this.audio.playInspect(),!e){this.showToast(fe(Fe.coachReady,this.lang));return}this.activeTab=e.tab,this.highlightedSentinel=e.sentinelKind||null,e.nodeId?(this.topology=As(this.topology,e.nodeId),this.selectedNodeId=e.nodeId,this.selectedEdgeId=null):e.edgeId&&(this.topology=As(this.topology,e.edgeId),this.selectedEdgeId=e.edgeId,this.selectedNodeId=null),this.renderStatusAndBeats(),this.renderCockpit(),this.syncRenderer()}triggerNextHint(){let e=bi(this.topology),t=Ko(this.scenario,this.topology,e);if(!t.nextStep){this.showToast(fe(Fe.coachReady,this.lang));return}this.coachExpanded=!0,this.focusCoachStep(t.nextStep.focus),this.showToast(`\u{1F4A1} ${fe(t.nextStep.action,this.lang)}`)}runSimulation(){this.stopPlayback();for(let i of this.topology.nodes)i.crisisTarget&&(i.inspected=!0);for(let i of this.topology.edges)i.crisisTarget&&(i.inspected=!0);let e=Sn(this.save);this.report=dh(this.scenario,this.topology,e),this.activeFrameIdx=0;let t=()=>{if(!this.report)return;let i=this.report.frames[this.activeFrameIdx];i&&(i.corrupted>(this.activeFrameIdx>0?this.report.frames[this.activeFrameIdx-1].corrupted:0)?this.audio.playCorruption():this.audio.playIntercept()),this.renderStatusAndBeats(),this.renderCockpit(),this.renderDock(),this.syncRenderer(),this.activeFrameIdx<this.report.frames.length-1?this.playbackTimer=window.setTimeout(()=>{this.activeFrameIdx+=1,t()},950):this.report.passed&&this.audio.playVictory(this.report.mastery)};t()}stopPlayback(){this.playbackTimer&&(window.clearTimeout(this.playbackTimer),this.playbackTimer=0)}deployToCitadel(){if(!(!this.report||!this.report.passed)){this.save=uh(this.save,this.scenario,this.report);for(let e of Lt.sections)e.scenarioId===this.scenario.id&&!this.save.inspectedSections.includes(e.id)&&this.save.inspectedSections.push(e.id);Mi(this.save),this.audio.playVictory(this.report.mastery),this.showToast(this.lang==="zh"?`\u5DF2\u5C06 ${this.scenario.id} \u6F14\u5316\u6210\u679C\u90E8\u7F72\u56DE\u4E3B\u751F\u6001\u57CE\uFF01`:`Deployed ${this.scenario.id} evolution to your persistent Bio-Citadel!`),this.renderChrome()}}goNextScenario(){let e=Di.findIndex(t=>t.id===this.scenario.id);e>=0&&e<Di.length-1?this.loadScenario(Di[e+1].id):this.loadScenario(Xo.id)}syncRenderer(){let e=bi(this.topology),t=Sn(this.save),i=this.report&&this.activeFrameIdx>=0&&this.report.frames[this.activeFrameIdx]||null,s=i?i.dimensions:ji(this.topology,e,t),a=(s.evolvability+s.resiliency)/200;this.audio.setHealthMood(a);let r={topology:this.topology,metrics:e,dimensions:s,selectedNodeId:this.selectedNodeId,selectedEdgeId:this.selectedEdgeId,activeFrame:i,lang:this.lang,beat:this.currentBeat()};this.renderer?.update(r)}bindGlobalEvents(){window.addEventListener("resize",()=>this.renderer?.resize()),window.addEventListener("keydown",e=>{e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement||e.target instanceof HTMLSelectElement||(e.key==="v"||e.key==="V"?this.toggleViewMode():e.key==="Escape"&&this.modal!=="none"&&(this.modal="none",this.renderModal()))})}updateViewButtons(){let e=document.getElementById("btn-toggle-view");e&&(e.textContent=this.save.viewMode==="3d"?`\u2726 ${fe(Fe.view3d,this.lang)} \u2192 2D (V)`:`\u25C8 ${fe(Fe.view2d,this.lang)} \u2192 3D (V)`);let t=document.getElementById("viewport-hint");t&&(t.textContent=this.save.viewMode==="3d"?this.lang==="zh"?"\u62D6\u62FD\u65CB\u8F6C 3D \u4E09\u5C42\u67B6\u6784\u89C6\u56FE\uFF08\u6CBB\u7406 / \u670D\u52A1 / \u6570\u636E\uFF09\xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u70B9\u51FB\u7EC4\u4EF6\u6216\u8FDE\u7EBF\u7F16\u8F91 \xB7 \u6309 V \u5207 2D":"Drag to orbit 3D architecture (Governance / Services / Data) \xB7 Scroll to zoom \xB7 Click nodes/links \xB7 Press V for 2D":this.lang==="zh"?"2D \u67B6\u6784\u62D3\u6251\u89C6\u56FE \xB7 \u70B9\u51FB\u7EC4\u4EF6\u6216\u4F9D\u8D56\u8FDE\u7EBF\u5706\u70B9\u7F16\u8F91 \xB7 \u6309 V \u5207 3D \u7ACB\u4F53\u89C6\u56FE":"2D Architecture Blueprint \xB7 Click components or dependency orbs to edit \xB7 Press V for 3D")}renderChrome(){this.renderTopBar(),this.renderScenarioStrip(),this.renderStatusAndBeats(),this.renderCockpit(),this.renderDock(),this.renderModal(),this.updateViewButtons()}renderTopBar(){let e=document.getElementById("evo-topbar");if(!e)return;let t=this.lang;Fn(e,`
      <div class="brand">
        <div class="brand-mark">\u25C8</div>
        <div>
          <h1>${fe(Fe.appTitle,t)}</h1>
          <div class="brand-sub">${fe(Fe.appSubtitle,t)}</div>
        </div>
      </div>
      <div class="top-actions">
        <button id="btn-toggle-view" class="btn btn-accent">${fe(Fe.switchViewHint,t)}</button>
        <button id="btn-catalog" class="btn">${fe(Fe.catalogBtn,t)}</button>
        <button id="btn-figures" class="btn">${fe(Fe.figuresBtn,t)}</button>
        <button id="btn-sandbox" class="btn${this.scenario.id==="SANDBOX"?" is-active":""}">${fe(Fe.sandboxBtn,t)}</button>
        <button id="btn-save" class="btn">${fe(Fe.saveBtn,t)}</button>
        <button id="btn-lang" class="btn btn-ghost">${fe(Fe.langToggle,t)}</button>
        <div class="audio-box">
          <button id="btn-mute" class="btn btn-mini" title="${fe(Fe.mute,t)}">${this.save.muted?"\u{1F507}":"\u{1F50A}"}</button>
          <label class="vol-lbl">${fe(Fe.audioMusic,t)}
            <input id="rng-music" type="range" min="0" max="100" value="${Math.round(this.save.musicVolume*100)}"/>
          </label>
          <label class="vol-lbl">${fe(Fe.audioSfx,t)}
            <input id="rng-sfx" type="range" min="0" max="100" value="${Math.round(this.save.sfxVolume*100)}"/>
          </label>
        </div>
      </div>`),document.getElementById("btn-toggle-view")?.addEventListener("click",()=>void this.toggleViewMode()),document.getElementById("btn-catalog")?.addEventListener("click",()=>{this.audio.playEdit(),this.modal="catalog",this.renderModal()}),document.getElementById("btn-figures")?.addEventListener("click",()=>{this.audio.playEdit(),this.figureFilterChapter=this.scenario.chapters[0]||1,this.modal="figures",this.renderModal()}),document.getElementById("btn-sandbox")?.addEventListener("click",()=>{this.audio.playSentinel(),this.loadScenario("SANDBOX")}),document.getElementById("btn-save")?.addEventListener("click",()=>{this.audio.playEdit(),this.modal="save",this.renderModal()}),document.getElementById("btn-lang")?.addEventListener("click",()=>{this.save.lang=this.save.lang==="zh"?"en":"zh",Mi(this.save),this.renderChrome(),this.syncRenderer()}),document.getElementById("btn-mute")?.addEventListener("click",()=>{this.save.muted=!this.save.muted,this.audio.configure({musicVolume:this.save.musicVolume,sfxVolume:this.save.sfxVolume,muted:this.save.muted}),Mi(this.save),this.renderTopBar(),this.updateViewButtons()}),document.getElementById("rng-music")?.addEventListener("input",i=>{this.save.musicVolume=Number(i.target.value)/100,this.audio.unlock(),this.audio.configure({musicVolume:this.save.musicVolume,sfxVolume:this.save.sfxVolume,muted:this.save.muted}),Mi(this.save)}),document.getElementById("rng-sfx")?.addEventListener("input",i=>{this.save.sfxVolume=Number(i.target.value)/100,this.audio.unlock(),this.audio.configure({musicVolume:this.save.musicVolume,sfxVolume:this.save.sfxVolume,muted:this.save.muted}),Mi(this.save)})}renderScenarioStrip(){let e=document.getElementById("evo-scenario-strip");if(!e)return;let t=this.lang,i="";for(let s=1;s<=5;s+=1){let a=Di.filter(r=>r.era===s);i+=`<div class="era-group"><span class="era-tag">${fe(ql[s],t)}</span>`;for(let r of a){let o=r.id===this.scenario.id,c=this.save.masteredScenarios.includes(r.id),l=this.save.completedScenarios.includes(r.id),h=c?"\u2605":l?"\u2713":"";i+=`<button class="scen-pill${o?" is-current":""}${l?" is-done":""}${c?" is-master":""}" data-scen="${r.id}" title="${fe(r.title,t)}">${r.id}${h?` ${h}`:""}</button>`}i+="</div>"}Fn(e,i),e.querySelectorAll("[data-scen]").forEach(s=>{s.addEventListener("click",()=>{let a=s.dataset.scen;a&&(this.audio.playEdit(),this.loadScenario(a))})})}renderStatusAndBeats(){let e=document.getElementById("evo-beat-banner");if(!e)return;let t=this.lang,i=this.currentBeat(),s=bi(this.topology),a=Sn(this.save),r=fe(Fe.inspectDone,t),o="tone-info";i==="inspect"?(r=`${fe(this.scenario.crisisPrompt,t)} \u2014 ${fe(Fe.inspectHintPending,t)}`,o="tone-warn"):this.report&&(this.report.mastery?(r=`${fe(Fe.masteryBanner,t)} ${fe(this.scenario.debrief,t)}`,o="tone-ok"):this.report.passed?(r=`${fe(Fe.passedBanner,t)} ${fe(this.scenario.debrief,t)}`,o="tone-ok"):(r=fe(Fe.failedBanner,t),o="tone-err")),Fn(e,`
      <div class="scen-head">
        <div>
          <div class="scen-title">${fe(this.scenario.title,t)} <span class="scen-sub">${fe(this.scenario.subtitle,t)}</span></div>
          <p class="scen-brief">${fe(this.scenario.briefing,t)}</p>
        </div>
        <div class="citadel-stats">
          <span class="stat-chip">${fe(Fe.campaignProgress,t)}: <b>${this.save.completedScenarios.length}/22</b></span>
          <span class="stat-chip">${fe(Fe.masteryProgress,t)}: <b>${this.save.masteredScenarios.length}/22</b></span>
          <span class="stat-chip">Quanta: <b>${s.quantumCount}</b></span>
          <span class="stat-chip${s.cycles.length>0?" is-danger":""}">Cycles: <b>${s.cycles.length}</b></span>
          <span class="stat-chip${a>0?" is-warn":""}">${fe(Fe.debtLabel,t)}: <b>${a>0?`-${a}`:fe(Fe.noDebt,t)}</b></span>
        </div>
      </div>
      <div class="beat-steps">
        <span class="beat-pill${i==="inspect"?" is-active":" is-complete"}">${fe(Fe.beatInspect,t)}</span>
        <span class="beat-pill${i==="engineer"?" is-active":i==="simulate"?" is-complete":""}">${fe(Fe.beatEngineer,t)}</span>
        <span class="beat-pill${i==="simulate"?" is-active":""}">${fe(Fe.beatSimulate,t)}</span>
        <span class="beat-msg ${o}">${r}</span>
      </div>`)}renderCockpit(){let e=document.getElementById("evo-cockpit");if(!e)return;let t=this.lang,i=bi(this.topology),s=Sn(this.save),a=this.report&&this.activeFrameIdx>=0&&this.report.frames[this.activeFrameIdx]||null,r=a?a.dimensions:ji(this.topology,i,s),o=this.report?this.report.before:null,c=this.hasTool("metrics_cace"),l=this.hasTool("data_evolution")||this.hasTool("conway_org"),h=`
      <div class="cockpit-tabs">
        <button class="tab-btn${this.activeTab==="workbench"?" is-active":""}" data-tab="workbench">${fe(Fe.tabWorkbench,t)}</button>
        <button class="tab-btn${this.activeTab==="sentinels"?" is-active":""}" data-tab="sentinels">${fe(Fe.tabSentinels,t)}</button>
        ${c?`<button class="tab-btn${this.activeTab==="metrics"?" is-active":""}" data-tab="metrics">${fe(Fe.tabMetrics,t)}</button>`:""}
        ${l?`<button class="tab-btn${this.activeTab==="data_org"?" is-active":""}" data-tab="data_org">${fe(Fe.tabDataOrg,t)}</button>`:""}
        <button class="tab-btn${this.activeTab==="figures"?" is-active":""}" data-tab="figures">${fe(Fe.tabFigures,t)}</button>
      </div>`,d="";this.activeTab==="workbench"?d=this.renderWorkbenchTab(i):this.activeTab==="sentinels"?d=this.renderSentinelsTab(i):this.activeTab==="metrics"?d=this.renderMetricsTab(i):this.activeTab==="data_org"?d=this.renderDataOrgTab(i):d=this.renderLevelFiguresTab();let u=Ko(this.scenario,this.topology,i),p="";if(this.report){let v=this.report.frames.map((m,x)=>{let M=x>0?this.report.frames[x-1].corrupted:0,_=m.corrupted>M;return`<li class="${_?"wave-bad":"wave-ok"}"><b>${_?"\u{1F4A5}":"\u{1F6E1}"} T${m.tick}:</b> ${fe(m.summary,t)}</li>`}).join(""),f=this.report.violations.length>0?`<div class="violations-box"><strong>${t==="zh"?"\u672A\u8FBE\u6807\u9879\uFF08\u8C03\u6574\u540E\u91CD\u6D4B\uFF09":"Unmet Criteria"}:</strong><ul>${this.report.violations.map(m=>`<li>${fe(m,t)}</li>`).join("")}</ul></div>`:"";p=`<div class="wave-debrief"><strong>${t==="zh"?"\u4E16\u4EE3\u538B\u529B\u6CE2\u56E0\u679C\u590D\u76D8":"Era Wave Cause & Effect"}:</strong><ul>${v}</ul></div>${f}`}let g=`
      <div class="coach-card${u.readyToSimulate?" is-ready":""}">
        <div class="coach-head">
          <span>\u{1F9ED} ${fe(Fe.coachTitle,t)} <b>(${u.completedCount}/${u.totalCount})</b></span>
          <div class="coach-head-acts">
            ${u.nextStep?`<button class="btn btn-mini btn-accent" id="btn-coach-guide">${fe(Fe.guideMeBtn,t)}</button>`:""}
            <button class="btn btn-mini" id="btn-coach-toggle">${this.coachExpanded?"\u25B4":"\u25BE"}</button>
          </div>
        </div>
        ${u.readyToSimulate?`<div class="coach-ready">${fe(Fe.coachReady,t)}</div>`:""}
        ${this.coachExpanded?`<div class="coach-steps">${u.steps.map((v,f)=>`
                  <div class="coach-step${v.done?" is-done":v.id===u.nextStep?.id?" is-next":""}">
                    <div class="coach-step-top">
                      <span><b>${v.done?"\u2713":`${f+1}.`}</b> ${fe(v.action,t)}</span>
                      ${!v.done&&v.focus?`<button class="btn btn-mini" data-coach-idx="${f}">${t==="zh"?"\u5B9A\u4F4D":"Go"}</button>`:""}
                    </div>
                    <div class="coach-reason">\u{1F4A1} ${fe(v.reason,t)}</div>
                  </div>`).join("")}</div>`:""}
        ${this.lastActionFeedback?`<div class="action-receipt">\u26A1 ${fe(this.lastActionFeedback,t)}</div>`:""}
      </div>`;Fn(e,`
      ${g}
      <div class="radar-card">
        <div class="radar-legend">
          <span>${t==="zh"?"\u516D\u7EF4\u7CFB\u7EDF\u9002\u5E94\u5EA6\u96F7\u8FBE":"6D System-Wide Fitness Radar"}</span>
          ${o?`<span class="leg-pair"><i class="dot-before"></i>${fe(Fe.beforeLabel,t)} <i class="dot-after"></i>${fe(Fe.afterLabel,t)}</span>`:""}
        </div>
        ${yu(r,o,t)}
        ${p}
      </div>
      ${h}
      <div class="cockpit-body" id="cockpit-body">${d}</div>`),document.getElementById("btn-coach-toggle")?.addEventListener("click",()=>{this.coachExpanded=!this.coachExpanded,this.renderCockpit()}),document.getElementById("btn-coach-guide")?.addEventListener("click",()=>{this.triggerNextHint()}),e.querySelectorAll("[data-coach-idx]").forEach(v=>{v.addEventListener("click",()=>{let f=Number(v.dataset.coachIdx||0),m=u.steps[f];m&&this.focusCoachStep(m.focus)})}),e.querySelectorAll("[data-tab]").forEach(v=>{v.addEventListener("click",()=>{this.activeTab=v.dataset.tab,this.audio.playEdit(),this.renderCockpit()})}),this.bindCockpitActions()}renderWorkbenchTab(e){let t=this.lang,i="",s=this.topology.nodes.find(o=>o.id===this.selectedNodeId),a=this.topology.edges.find(o=>o.id===this.selectedEdgeId);if(s){let o=e.coupling.find(l=>l.nodeId===s.id),c=ph(s,this.topology,e);i=`
        <div class="inspect-card">
          <h4>${fe(s.label,t)} <span class="badge-mini">${s.quantumId.toUpperCase()} \xB7 ${s.tier.toUpperCase()}</span></h4>
          <div class="diag-tip">\u{1F50E} ${fe(c,t)}</div>
          <div class="kv-grid">
            <span>Ca=${o?.ca??0} / Ce=${o?.ce??0}</span>
            <span>A=${s.abstractness.toFixed(2)} \xB7 I=${(o?.instability??0).toFixed(2)}</span>
            <span>D=${(o?.distance??0).toFixed(2)} (${o?.zone.replace(/_/g," ")})</span>
            <span>CC=${s.cyclomaticComplexity}</span>
          </div>
          ${s.antipattern!=="none"?`<div class="lesion-alert">\u26A0 ${fe(xn[s.antipattern],t)}</div>`:""}
          <div class="action-grid">
            ${this.hasTool("metrics_cace")?`<button class="btn btn-sm" data-act="abs-up">${t==="zh"?"\u62BD\u79BB\u62BD\u8C61\u63A5\u53E3 (A +0.15)":"Extract Interface (A +0.15)"}</button>
                   <button class="btn btn-sm" data-act="abs-dn">${t==="zh"?"\u51CF\u5C11\u8FC7\u5EA6\u62BD\u8C61 (A -0.15)":"Concrete Impl (A -0.15)"}</button>
                   <button class="btn btn-sm" data-act="cc-down">${t==="zh"?"\u964D\u4F4E\u5708\u590D\u6742\u5EA6 (-8)":"Herd Complexity (-8)"}</button>`:""}
            ${this.hasTool("quanta_split")?`<button class="btn btn-sm btn-accent" data-act="split-quantum">${t==="zh"?"\u62C6\u5206\u72EC\u7ACB\u67B6\u6784\u91CF\u5B50":"Split Independent Quantum"}</button>
                   <button class="btn btn-sm" data-act="toggle-sidecar">${s.hasSidecar?"\u2713 ":""}${t==="zh"?"Sidecar \u8FB9\u8F66\u6A21\u5F0F":"Sidecar Pattern"}</button>
                   <button class="btn btn-sm" data-act="toggle-mesh">${s.hasServiceMesh?"\u2713 ":""}${t==="zh"?"Service Mesh \u670D\u52A1\u7F51\u683C":"Service Mesh"}</button>`:""}
            ${this.hasTool("guidelines_acl")?`<button class="btn btn-sm" data-act="toggle-acl">${s.hasAcl?"\u2713 ":""}${t==="zh"?"\u9632\u8150\u5C42 (ACL)":"Anticorruption Layer (ACL)"}</button>
                   <button class="btn btn-sm" data-act="toggle-sac">${s.isSacrificial?"\u2713 ":""}${t==="zh"?"\u53EF\u5F03\u67B6\u6784 (Sacrificial)":"Sacrificial Architecture"}</button>`:""}
            ${this.hasTool("antipattern_purge")&&s.antipattern!=="none"?`<button class="btn btn-sm btn-danger" data-act="purge-anti">${t==="zh"?"\u6D88\u9664\u53CD\u6A21\u5F0F":"Remove Antipattern"}</button>`:""}
            ${this.hasTool("conway_org")?`<button class="btn btn-sm" data-act="align-team">${t==="zh"?"\u5BF9\u9F50\u4E1A\u52A1\u80FD\u529B\u56E2\u961F":"Align Capability Team"}</button>`:""}
          </div>
        </div>`}else if(a){let o=mh(a,e);i=`
        <div class="inspect-card">
          <h4>${a.from} \u2192 ${a.to}</h4>
          <div class="diag-tip">\u{1F50E} ${fe(o,t)}</div>
          <div class="kv-grid">
            <span>${fe($l[a.kind],t)}</span>
            <span>${fe(Zl[a.connascence],t)}</span>
          </div>
          <div class="action-grid">
            <button class="btn btn-sm" data-act="edge-invert">${t==="zh"?"\u53CD\u8F6C\u4F9D\u8D56\u65B9\u5411":"Invert Dependency"}</button>
            <button class="btn btn-sm btn-danger" data-act="edge-prune">${t==="zh"?"\u79FB\u9664\u8FDD\u89C4\u4F9D\u8D56":"Remove Dependency"}</button>
            <button class="btn btn-sm btn-accent" data-act="edge-cdc">${t==="zh"?"\u6539\u4E3A CDC \u6D88\u8D39\u8005\u9A71\u52A8\u5951\u7EA6":"Switch to CDC Contract"}</button>
            <button class="btn btn-sm btn-accent" data-act="edge-async">${t==="zh"?"\u6539\u4E3A\u5F02\u6B65\u4E8B\u4EF6":"Switch to Async Event"}</button>
            ${this.hasTool("connascence_edit")?`<button class="btn btn-sm" data-act="edge-weaken">${t==="zh"?"\u964D\u4F4E\u540C\u751F\u6027\u5F3A\u5EA6":"Weaken Connascence"}</button>`:""}
          </div>
        </div>`}else i=`
        <div class="inspect-card is-empty">
          <p>${t==="zh"?"\u5728\u5DE6\u4FA7 2D/3D \u89C6\u56FE\u70B9\u51FB\u4EFB\u610F\u670D\u52A1\u7EC4\u4EF6\u6216\u4F9D\u8D56\u8FDE\u7EBF\u5706\u70B9\uFF0C\u5373\u53EF\u67E5\u770B\u5176\u8026\u5408\u6307\u6807\u5E76\u6267\u884C\u91CD\u6784\u3002":"Click any component or dependency link orb in the 2D/3D view to inspect coupling and refactor."}</p>
          <div class="quick-list">
            ${this.topology.nodes.map(o=>`<button class="chip-btn${o.crisisTarget&&!o.inspected?" is-crisis":""}" data-pick-node="${o.id}">${fe(o.label,t)}</button>`).join("")}
            ${this.topology.edges.map(o=>`<button class="chip-btn chip-edge${o.crisisTarget&&!o.inspected?" is-crisis":""}" data-pick-edge="${o.id}">${o.from}\u2192${o.to}</button>`).join("")}
          </div>
        </div>`;let r="";if(this.hasTool("pipeline")){let o=this.topology.pipeline;r=`
        <div class="section-box">
          <h4>${t==="zh"?"\u90E8\u7F72\u6D41\u6C34\u7EBF\u4E0E\u6CBB\u7406\u914D\u7F6E":"Deployment Pipeline & Governance"}</h4>
          <label class="toggle-row">
            <input type="checkbox" id="chk-fanout" ${o.fanOutParallel?"checked":""}/>
            <span>${t==="zh"?"\u5E76\u884C\u6247\u51FA\u6D41\u6C34\u7EBF\uFF08Fan-Out Stages\uFF09":"Parallel Fan-Out Pipeline"}</span>
          </label>
          <label class="toggle-row">
            <input type="checkbox" id="chk-intver" ${o.internalVersioning?"checked":""}/>
            <span>${t==="zh"?"\u670D\u52A1\u5185\u90E8\u591A\u7248\u672C\u5171\u5B58\uFF08Internal Versioning\uFF09":"Internal Side-by-Side Versioning"}</span>
          </label>
          <label class="toggle-row">
            <input type="checkbox" id="chk-var" ${o.removeNeedlessVariability?"checked":""}/>
            <span>${t==="zh"?"\u6D88\u9664\u73AF\u5883\u96EA\u82B1\u5DEE\u5F02\uFF08Remove Variability\uFF09":"Remove Needless Variability"}</span>
          </label>
          <div class="field-row">
            <span>${t==="zh"?"\u6CBB\u7406\u6A21\u5F0F":"Governance"}</span>
            <select id="sel-gov">
              <option value="none" ${o.governanceMode==="none"?"selected":""}>${t==="zh"?"\u65E0\u6CBB\u7406":"None"}</option>
              <option value="manual_board" ${o.governanceMode==="manual_board"?"selected":""}>${t==="zh"?"\u4EBA\u5DE5\u8BC4\u5BA1\u59D4\u5458\u4F1A (\u6162)":"Manual Review Board (Slow)"}</option>
              <option value="just_enough_checklist" ${o.governanceMode==="just_enough_checklist"?"selected":""}>${t==="zh"?"\u6070\u5230\u597D\u5904\u7684\u81EA\u52A8\u5316\u6E05\u5355":"Just Enough Automated Checklist"}</option>
            </select>
          </div>
          <div class="field-row">
            <span>${t==="zh"?"\u91D1\u4E1D\u96C0\u7070\u5EA6\u6BD4\u4F8B":"Canary Split"}: <b>${o.canaryPercent}%</b></span>
            <input id="rng-canary" type="range" min="0" max="100" step="10" value="${o.canaryPercent}"/>
          </div>
        </div>`}return`${i}${r}`}renderSentinelsTab(e){let t=this.lang,s=Array.from(new Set([...this.scenario.recommendedSentinels,...this.topology.sentinels.map(r=>r.kind),...this.scenario.id==="SANDBOX"?Object.keys(hi):[]])).map(r=>{let o=hi[r],c=this.topology.sentinels.find(u=>u.kind===r),l=!!c?.enabled,h=c?.invocation==="manual",d=this.highlightedSentinel===r;return`
          <div class="sentinel-row${l?" is-on":""}${d?" is-highlight":""}">
            <div class="sen-info">
              <div class="sen-title">${fe(o.name,t)}</div>
              <div class="sen-desc">${fe(o.desc,t)}</div>
              <div class="sen-meta">
                <span>${o.scope}</span> \xB7 <span>${o.cadence}</span> \xB7
                <button class="link-btn" data-sen-inv="${r}">${h?t==="zh"?"\u26A0 \u624B\u52A8 (\u6539\u4E3A\u81EA\u52A8)":"\u26A0 Manual (Automate)":t==="zh"?"\u81EA\u52A8 Automated":"Automated"}</button>
              </div>
            </div>
            <button class="btn btn-sm${l?" btn-accent":""}" data-sen-toggle="${r}">${l?t==="zh"?"\u5DF2\u542F\u7528":"ON":t==="zh"?"\u542F\u7528":"OFF"}</button>
          </div>`}).join(""),a="";if(this.hasTool("archunit")){let r=this.topology.archUnitRules.map(o=>`
          <div class="au-row">
            <code>[${o.checkType}] ${o.policy.toUpperCase()} ${o.sourceTier} -> ${o.targetTier}</code>
            <button class="btn btn-mini${o.enabled?" btn-accent":""}" data-au-toggle="${o.id}">${o.enabled?"ON":"OFF"}</button>
          </div>`).join("");a=`
        <div class="section-box">
          <h4>ArchUnit ${t==="zh"?"\u67B6\u6784\u6CD5\u5178\u79EF\u6728":"Rule Blocks"} (${t==="zh"?"\u8FDD\u89C4":"Violations"}: <b>${e.archUnitViolations.length}</b>)</h4>
          ${r}
          <div class="au-builder">
            <select id="au-type">
              <option value="layer">layer</option>
              <option value="package">package</option>
              <option value="class">class</option>
              <option value="inheritance">inheritance</option>
              <option value="annotation">annotation</option>
            </select>
            <select id="au-src">
              <option value="ui">ui</option><option value="domain">domain</option><option value="infra">infra</option><option value="data">data</option>
            </select>
            <span>\u219B</span>
            <select id="au-dst">
              <option value="data">data</option><option value="domain">domain</option><option value="ui">ui</option><option value="infra">infra</option>
            </select>
            <button class="btn btn-mini btn-accent" id="btn-au-add">+ ${t==="zh"?"\u6DFB\u52A0\u7981\u6B62\u89C4\u5219":"Add Forbid"}</button>
          </div>
          ${e.archUnitViolations.length>0?`<ul class="au-vios">${e.archUnitViolations.map(o=>`<li>${o}</li>`).join("")}</ul>`:""}
        </div>`}return`<div class="sentinel-list">${s}</div>${a}`}renderMetricsTab(e){let t=this.lang;return`
      <div class="section-box">
        <h4>${t==="zh"?"\u4E3B\u5E8F\u5217\u8DDD\u79BB\u56FE\uFF08Ca / Ce / A / I / D\uFF09":"Distance from Main Sequence (A vs I)"}</h4>
        <div class="kv-grid">
          <span>Avg D = <b>${e.avgDistance}</b></span>
          <span>Max CC = <b>${e.maxCyclomatic}</b></span>
          <span>Connascence = <b>${e.connascenceScore}</b></span>
          <span>Quanta = <b>${e.quantumCount}</b></span>
        </div>
        ${vu(e,this.selectedNodeId,t)}
      </div>
      <div class="section-box">
        <h4>${t==="zh"?"\u4F9D\u8D56\u7ED3\u6784\u77E9\u9635\uFF08DSM\uFF09":"Dependency Structure Matrix (DSM)"}</h4>
        ${xu(e)}
      </div>`}renderDataOrgTab(e){let t=this.lang,i=this.topology.data,s=this.topology.org,a=Math.round(s.teamSize*(s.teamSize-1)/2),r=this.hasTool("data_evolution")?`
      <div class="section-box">
        <h4>${t==="zh"?"\u6F14\u5316\u5F0F\u6570\u636E\u5E93\uFF1AExpand / Contract \u8FC1\u79FB":"Evolutionary Database: Expand / Contract"}</h4>
        <div class="stepper">
          ${["none","expand","migrate","contract"].map(c=>`<button class="btn btn-mini${i.expandContractStage===c?" btn-accent":""}" data-ec-stage="${c}">${c.toUpperCase()}</button>`).join("")}
        </div>
        <label class="toggle-row">
          <input type="checkbox" id="chk-2pc" ${i.hasTwoPhaseCommit?"":"checked"}/>
          <span>${t==="zh"?"\u79FB\u9664\u4E24\u9636\u6BB5\u63D0\u4EA4\u9501\uFF08Zero 2PC\uFF09":"Eliminate Two-Phase Commit (2PC)"}</span>
        </label>
        <label class="toggle-row">
          <input type="checkbox" id="chk-trig" ${i.hasTriggersOrStoredProcs?"":"checked"}/>
          <span>${t==="zh"?"\u5265\u79BB\u6570\u636E\u5E93\u89E6\u53D1\u5668\u4E0E\u5B58\u50A8\u8FC7\u7A0B":"Extract Triggers & Stored Procedures"}</span>
        </label>
        <label class="toggle-row">
          <input type="checkbox" id="chk-ri" ${i.referentialIntegrityMode==="event_ff"?"checked":""}/>
          <span>${t==="zh"?"\u53C2\u7167\u5B8C\u6574\u6027\u6539\u4E3A\u4E8B\u4EF6\u9A71\u52A8\u9002\u5E94\u5EA6\u51FD\u6570":"Event-Driven Referential Integrity FF"}</span>
        </label>
        <label class="toggle-row">
          <input type="checkbox" id="chk-nosql" ${i.storageModel==="polyglot_nonrelational"?"checked":""}/>
          <span>${t==="zh"?"\u542F\u7528\u591A\u6A21 / \u975E\u5173\u7CFB\u578B\u5B58\u50A8":"Polyglot / Nonrelational Storage"}</span>
        </label>
        <div class="field-row">
          <span>${t==="zh"?"\u6570\u636E\u5171\u4EAB\u6A21\u5F0F":"Data Sharing"}</span>
          <select id="sel-datamode">
            <option value="shared_db" ${i.dataDuplicationMode==="shared_db"?"selected":""}>Shared DB (Coupled)</option>
            <option value="event_sync" ${i.dataDuplicationMode==="event_sync"?"selected":""}>Event-Based Sync</option>
            <option value="cached_service" ${i.dataDuplicationMode==="cached_service"?"selected":""}>Cached Read Service</option>
            <option value="data_mesh" ${i.dataDuplicationMode==="data_mesh"?"selected":""}>Data Mesh Product Quanta</option>
          </select>
        </div>
      </div>`:"",o=this.hasTool("conway_org")?`
      <div class="section-box">
        <h4>${t==="zh"?"\u9006\u5EB7\u5A01\u7EC4\u7EC7\u62D3\u6251 & CFO \u9884\u7B97":"Inverse Conway Teams & CFO Budget"}</h4>
        <div class="kv-grid">
          <span>${t==="zh"?"\u5EB7\u5A01\u9519\u4F4D\u5EA6":"Conway Drag"}: <b>${e.conwayMisalignment}</b></span>
          <span>${t==="zh"?"\u6C9F\u901A\u94FE\u8DEF N(N-1)/2":"Comm Links"}: <b>${a}</b></span>
        </div>
        <div class="field-row">
          <span>${t==="zh"?"\u56E2\u961F\u62D3\u6251":"Team Mode"}</span>
          <select id="sel-team">
            <option value="functional_silos" ${s.teamMode==="functional_silos"?"selected":""}>${t==="zh"?"\u6309\u804C\u80FD\u5212\u5206\u56E2\u961F (Functional Silos)":"Functional Silos"}</option>
            <option value="cross_functional_capabilities" ${s.teamMode==="cross_functional_capabilities"?"selected":""}>${t==="zh"?"\u8DE8\u804C\u80FD\u4E1A\u52A1\u80FD\u529B\u56E2\u961F (Inverse Conway)":"Cross-Functional Capability Teams"}</option>
          </select>
        </div>
        <div class="field-row">
          <span>${t==="zh"?"\u5355\u961F\u4EBA\u6570 (\u4E24\u5F20\u62AB\u8428 \u2264 9)":"Team Size (Two-Pizza <= 9)"}: <b>${s.teamSize}</b></span>
          <input id="rng-teamsize" type="range" min="4" max="22" value="${s.teamSize}"/>
        </div>
        <div class="field-row">
          <span>${t==="zh"?"CFO \u9884\u7B97\u6A21\u5F0F":"CFO Budgeting"}</span>
          <select id="sel-budget">
            <option value="project_annual" ${s.budgetMode==="project_annual"?"selected":""}>${t==="zh"?"\u5E74\u5EA6\u9879\u76EE\u5236 (Project)":"Annual Project Funding"}</option>
            <option value="product_continuous" ${s.budgetMode==="product_continuous"?"selected":""}>${t==="zh"?"\u6301\u7EED\u4EA7\u54C1\u5236 (Product)":"Continuous Product Funding"}</option>
          </select>
        </div>
        <label class="toggle-row">
          <input type="checkbox" id="chk-exp" ${s.experimentationCulture?"checked":""}/>
          <span>${t==="zh"?"\u542F\u7528\u5047\u8BBE\u9A71\u52A8\u5B9E\u9A8C\u6587\u5316":"Hypothesis-Driven Experimentation Culture"}</span>
        </label>
        <div class="field-row">
          <span>${t==="zh"?"\u6F14\u5316\u6218\u7565\u88C1\u51B3 (Ch9)":"Evolution Strategy (Ch9)"}</span>
          <select id="sel-strat">
            <option value="evolve" ${s.strategicDecision==="evolve"?"selected":""}>${t==="zh"?"\u6301\u7EED\u5B9A\u5411\u6F14\u5316 (Evolve)":"Build Evolutionary Architecture"}</option>
            <option value="sacrificial" ${s.strategicDecision==="sacrificial"?"selected":""}>${t==="zh"?"\u6218\u7565\u53EF\u5F03\u67B6\u6784 (Sacrificial MVP)":"Sacrificial MVP Architecture"}</option>
            <option value="rewrite_mud" ${s.strategicDecision==="rewrite_mud"?"selected":""}>${t==="zh"?"\u5927\u6CE5\u7403\u5148\u91CD\u6784\u518D\u6F14\u5316":"Break Big Ball of Mud First"}</option>
            <option value="sunset" ${s.strategicDecision==="sunset"?"selected":""}>${t==="zh"?"\u77ED\u671F\u5173\u505C\u4E0D\u6295\u5165\u6F14\u5316":"Sunsetting (Skip Evolvability)"}</option>
          </select>
        </div>
      </div>`:"";return`${r}${o}`}renderLevelFiguresTab(){let e=this.lang,t=Lt.figures.filter(c=>this.scenario.id==="SANDBOX"?c.chapter<=2:c.scenarioId===this.scenario.id),i=Lt.caseStudies.filter(c=>c.scenarioId===this.scenario.id),s=Lt.sidebars.filter(c=>c.scenarioId===this.scenario.id),a=i.length>0?`<div class="section-box"><h4>${e==="zh"?"\u672C\u5173\u6620\u5C04\u539F\u4E66\u6848\u4F8B (Case Studies)":"Mapped Case Studies"}</h4>${i.map(c=>`<div class="ref-row"><span>${e==="zh"?c.titleZh:c.titleEn} <small class="muted">(Ch${c.chapter})</small></span></div>`).join("")}</div>`:"",r=s.length>0?`<div class="section-box"><h4>${e==="zh"?"\u672C\u5173\u6620\u5C04\u539F\u4E66\u4FA7\u680F (Sidebars)":"Mapped Sidebars"}</h4>${s.map(c=>`<div class="ref-row"><span>${e==="zh"?c.titleZh:c.titleEn} <small class="muted">(Ch${c.chapter})</small></span></div>`).join("")}</div>`:"",o=t.map(c=>`
        <div class="fig-card">
          ${Rl(c,e)}
          <div class="fig-foot">
            <span><b>Fig ${c.number}</b> \xB7 ${Il(c.captionEn)}</span>
          </div>
        </div>`).join("");return`${a}${r}<div class="fig-stack">${o||`<p class="muted">${e==="zh"?"\u672C\u5173\u4EE5\u53CD\u6A21\u5F0F\u5B9E\u64CD\u4E3A\u4E3B\uFF0C\u53EF\u70B9\u51FB\u9876\u90E8\u201C\u4EA4\u4E92\u56FE\u9274 (108)\u201D\u67E5\u770B\u5168\u4E66\u56FE\u89E3\u3002":"Open Figures (108) in the header to explore all book diagrams."}</p>`}</div>`}bindCockpitActions(){let e=document.getElementById("cockpit-body");if(!e)return;e.querySelectorAll("[data-pick-node]").forEach(s=>{s.addEventListener("click",()=>this.handleSelectNode(s.dataset.pickNode))}),e.querySelectorAll("[data-pick-edge]").forEach(s=>{s.addEventListener("click",()=>this.handleSelectEdge(s.dataset.pickEdge))}),e.querySelectorAll(".ms-dot").forEach(s=>{s.addEventListener("click",()=>{let a=s.getAttribute("data-node");a&&this.handleSelectNode(a)})});let t=this.selectedNodeId,i=this.selectedEdgeId;e.querySelectorAll("[data-act]").forEach(s=>{s.addEventListener("click",()=>{let a=s.dataset.act;if(t){if(a==="abs-up")this.mutateTopology(Yo(this.topology,t,.15),"edit",{zh:"\u5DF2\u62BD\u79BB\u62BD\u8C61\u63A5\u53E3\uFF08A +0.15\uFF09\uFF1A\u51CF\u5C11\u5177\u4F53\u5B9E\u73B0\u88AB\u76F4\u63A5\u8026\u5408\u7684\u75DB\u82E6\u533A\u98CE\u9669\u3002",en:"Extracted abstract interface (A +0.15): moves heavily depended-on code out of the Zone of Pain."});else if(a==="abs-dn")this.mutateTopology(Yo(this.topology,t,-.15),"edit",{zh:"\u5DF2\u843D\u5730\u5177\u4F53\u5B9E\u73B0\uFF08A -0.15\uFF09\uFF1A\u53BB\u9664\u65E0\u4EBA\u4F9D\u8D56\u7684\u7A7A\u58F3\u62BD\u8C61\uFF0C\u79BB\u5F00\u65E0\u7528\u533A\u3002",en:"Concretized implementation (A -0.15): trims unused abstractions out of the Zone of Uselessness."});else if(a==="cc-down")this.mutateTopology(ih(this.topology,t),"edit",{zh:"\u5DF2\u964D\u4F4E\u5708\u590D\u6742\u5EA6\uFF08CC -8\uFF09\uFF1A\u5206\u652F\u8D8A\u7B80\u5355\uFF0C\u53D8\u66F4\u56DE\u5F52\u4E0E\u7F3A\u9677\u7387\u8D8A\u4F4E\u3002",en:"Herded Cyclomatic Complexity (-8): simpler branches lower defect and regression risk."});else if(a==="split-quantum")this.mutateTopology(sh(this.topology,t),"sentinel",{zh:"\u5DF2\u62C6\u5206\u51FA\u72EC\u7ACB\u67B6\u6784\u91CF\u5B50\uFF1A\u8BE5\u670D\u52A1\u53EF\u72EC\u7ACB\u90E8\u7F72\u4E0E\u6F14\u8FDB\uFF0C\u7F29\u5C0F\u53D8\u66F4\u7206\u70B8\u534A\u5F84\uFF01",en:"Split into an independent Architectural Quantum: deploys & evolves autonomously!"});else if(a==="toggle-sidecar")this.mutateTopology(Is(this.topology,t,"hasSidecar"),"sentinel",{zh:"\u5DF2\u5207\u6362 Sidecar \u8FB9\u8F66\u6A21\u5F0F\uFF1A\u628A\u76D1\u63A7/\u5B89\u5168/\u91CD\u8BD5\u7B49\u6B63\u4EA4\u8FD0\u7EF4\u80FD\u529B\u4ECE\u4E1A\u52A1\u4EE3\u7801\u89E3\u8026\u3002",en:"Toggled Sidecar pattern: decouples orthogonal operational concerns from domain code."});else if(a==="toggle-mesh")this.mutateTopology(Is(this.topology,t,"hasServiceMesh"),"sentinel",{zh:"\u5DF2\u5207\u6362 Service Mesh \u670D\u52A1\u7F51\u683C\uFF1A\u7EDF\u4E00\u6CBB\u7406\u8DE8\u670D\u52A1\u6D41\u91CF\u3001\u52A0\u5BC6\u4E0E\u53EF\u89C2\u6D4B\u6027\u3002",en:"Toggled Service Mesh: governs cross-service operational coupling uniformly."});else if(a==="toggle-acl")this.mutateTopology(Is(this.topology,t,"hasAcl"),"sentinel",{zh:"\u5DF2\u5207\u6362\u9632\u8150\u5C42\uFF08ACL\uFF09\uFF1A\u5916\u90E8\u6846\u67B6\u6216\u4F9B\u5E94\u5546\u53D8\u5316\u4E0D\u4F1A\u76F4\u63A5\u6C61\u67D3\u9886\u57DF\u6838\u5FC3\u3002",en:"Toggled Anticorruption Layer (ACL): shields core domain from external breaking changes."});else if(a==="toggle-sac")this.mutateTopology(Is(this.topology,t,"isSacrificial"),"edit",{zh:"\u5DF2\u6807\u8BB0\u53EF\u5F03\u67B6\u6784\uFF08Sacrificial\uFF09\uFF1A\u660E\u786E\u8BE5 MVP \u7528\u4E8E\u5FEB\u901F\u9A8C\u8BC1\u5E02\u573A\u800C\u975E\u957F\u671F\u80CC\u8D1F\u6F14\u8FDB\u6210\u672C\u3002",en:"Marked Sacrificial Architecture: validates uncertain markets without permanent evolution lock-in."});else if(a==="purge-anti")this.mutateTopology(nh(this.topology,t),"prune",{zh:"\u5DF2\u6D88\u9664\u67B6\u6784\u53CD\u6A21\u5F0F\uFF1A\u89E3\u9664\u4E86 Vendor King / \u4F4E\u4EE3\u7801 / \u62A5\u8868\u8026\u5408 / \u5927\u6CE5\u7403\u5BF9\u6F14\u8FDB\u81EA\u7531\u7684\u9501\u6B7B\uFF01",en:"Removed antipattern: restored architectural reversibility and evolvability!"});else if(a==="align-team"){let r=this.topology.nodes.find(o=>o.id===t);r&&this.mutateTopology(ah(this.topology,t,`squad-${r.quantumId}`),"edit",{zh:"\u5DF2\u5BF9\u9F50\u4E13\u5C5E\u4E1A\u52A1\u80FD\u529B\u56E2\u961F\uFF1A\u987A\u5E94\u9006\u5EB7\u5A01\u8FD0\u52A8\u51CF\u5C11\u8DE8\u90E8\u95E8\u6C9F\u901A\u8026\u5408\u3002",en:"Aligned dedicated capability team: reduces cross-team Conway coupling."})}}i&&(a==="edge-invert"?this.mutateTopology(rh(this.topology,i),"edit",{zh:"\u5DF2\u53CD\u8F6C\u4F9D\u8D56\u65B9\u5411\uFF1A\u901A\u8FC7\u4F9D\u8D56\u5012\u7F6E\u9632\u6B62\u5E95\u5C42\u6216\u5916\u56F4\u6C61\u67D3\u6838\u5FC3\u5C42\u3002",en:"Inverted dependency direction: keeps architectural dependencies pointing cleanly."}):a==="edge-prune"?(this.selectedEdgeId=null,this.mutateTopology(oh(this.topology,i),"prune",{zh:"\u5DF2\u79FB\u9664\u8FDD\u89C4\u4F9D\u8D56\uFF1A\u5F7B\u5E95\u65AD\u5F00\u5FAA\u73AF\u4F9D\u8D56\u6216\u8D8A\u5C42\u8026\u5408\u8DEF\u5F84\uFF01",en:"Removed illegal dependency: broke cyclic or layer-violating coupling!"})):a==="edge-cdc"?this.mutateTopology(Da(this.topology,i,"contract_cdc"),"edit",{zh:"\u5DF2\u6539\u4E3A\u6D88\u8D39\u8005\u9A71\u52A8\u5951\u7EA6\uFF08CDC\uFF09\uFF1A\u6D88\u8D39\u65B9\u5199\u4E0B\u9884\u671F\u6D4B\u8BD5\uFF0C\u63D0\u4F9B\u65B9\u5373\u53EF\u81EA\u4FE1\u72EC\u7ACB\u6F14\u8FDB\u3002",en:"Switched to Consumer-Driven Contract (CDC): providers evolve safely without breaking consumers."}):a==="edge-async"?this.mutateTopology(Da(this.topology,i,"async_event"),"edit",{zh:"\u5DF2\u6539\u4E3A\u5F02\u6B65\u4E8B\u4EF6\u901A\u4FE1\uFF1A\u6D88\u9664\u540C\u6B65\u7B49\u5F85\u94FE\uFF0C\u5927\u5E45\u589E\u5F3A\u9AD8\u5E76\u53D1\u97E7\u6027\u4E0E\u91CF\u5B50\u72EC\u7ACB\u6027\uFF01",en:"Switched to Async Event: eliminates blocking call chains & boosts resiliency!"}):a==="edge-weaken"&&this.mutateTopology(Da(this.topology,i),"edit",{zh:"\u5DF2\u964D\u4F4E\u540C\u751F\u6027\u5F3A\u5EA6\uFF08\u5411\u540D\u79F0\u540C\u751F CoN \u6536\u655B\uFF09\uFF1A\u7F29\u5C0F\u8DE8\u8FB9\u754C\u4FEE\u6539\u7684\u8FDE\u5E26\u5F71\u54CD\u9762\u3002",en:"Weakened connascence toward Name (CoN): shrinks cross-boundary change impact."}))})}),e.querySelector("#chk-fanout")?.addEventListener("change",s=>{this.mutateTopology(Un(this.topology,{fanOutParallel:s.target.checked}),"edit",{zh:"\u5DF2\u5207\u6362\u5E76\u884C\u6247\u51FA\u6D41\u6C34\u7EBF\uFF1A\u9002\u5E94\u5EA6\u51FD\u6570\u5E76\u884C\u6267\u884C\uFF0C\u65E2\u5B88\u8D28\u91CF\u53C8\u4E0D\u62D6\u6162\u53D1\u5E03\u5468\u671F\u3002",en:"Toggled Parallel Fan-Out pipeline: runs fitness checks concurrently to keep Cycle Time fast."})}),e.querySelector("#chk-intver")?.addEventListener("change",s=>{this.mutateTopology(Un(this.topology,{internalVersioning:s.target.checked}),"edit",{zh:"\u5DF2\u5207\u6362\u670D\u52A1\u5185\u90E8\u7248\u672C\u5171\u5B58\uFF1A\u65B0\u65E7\u63A5\u53E3\u5E76\u5B58\u8FC7\u6E21\uFF0C\u6D88\u8D39\u65B9\u65E0\u611F\u5347\u7EA7\u3002",en:"Toggled Internal Versioning: allows side-by-side transition without breaking callers."})}),e.querySelector("#chk-var")?.addEventListener("change",s=>{this.mutateTopology(Un(this.topology,{removeNeedlessVariability:s.target.checked}),"edit",{zh:"\u5DF2\u5207\u6362\u201C\u6D88\u9664\u65E0\u8C13\u73AF\u5883\u5DEE\u5F02\u201D\uFF1A\u6807\u51C6\u5316\u57FA\u7840\u8BBE\u65BD\u675C\u7EDD\u96EA\u82B1\u670D\u52A1\u5668\u98CE\u9669\u3002",en:"Toggled Remove Needless Variability: eliminates fragile snowflake servers."})}),e.querySelector("#sel-gov")?.addEventListener("change",s=>{this.mutateTopology(Un(this.topology,{governanceMode:s.target.value}),"edit",{zh:"\u5DF2\u5207\u6362\u6CBB\u7406\u6A21\u5F0F\uFF1A\u81EA\u52A8\u5316\u6E05\u5355\u65E2\u4FDD\u8BC1\u5408\u89C4\u53C8\u5927\u5E45\u52A0\u901F\u53D1\u5E03\uFF0C\u4EBA\u5DE5\u8BC4\u5BA1\u4F1A\u4E25\u91CD\u62C9\u957F\u5468\u671F\u3002",en:"Updated governance mode: automated checklists preserve velocity while manual boards stall releases."})}),e.querySelector("#rng-canary")?.addEventListener("change",s=>{this.mutateTopology(Un(this.topology,{canaryPercent:Number(s.target.value)}),"edit",{zh:"\u5DF2\u8C03\u6574\u91D1\u4E1D\u96C0\u7070\u5EA6\u6BD4\u4F8B\uFF1A\u5C0F\u6BD4\u4F8B\u771F\u5B9E\u6D41\u91CF\u8BD5\u6C34\u80FD\u63D0\u524D\u62E6\u622A\u751F\u4EA7\u56DE\u5F52\u3002",en:"Adjusted Canary traffic split: small live cohorts catch regressions before full rollout."})}),e.querySelectorAll("[data-sen-toggle]").forEach(s=>{s.addEventListener("click",()=>{let a=s.dataset.senToggle,r=hi[a];this.mutateTopology(eh(this.topology,a,{scope:r.scope,cadence:r.cadence,invocation:"automated"}),"sentinel",{zh:`\u5DF2\u5207\u6362\u9002\u5E94\u5EA6\u51FD\u6570\u300C${r.name.zh}\u300D\uFF1A${r.desc.zh}\u3002`,en:`Toggled fitness function "${r.name.en}": ${r.desc.en}.`})})}),e.querySelectorAll("[data-sen-inv]").forEach(s=>{s.addEventListener("click",()=>{let a=s.dataset.senInv,r=this.topology.sentinels.find(o=>o.kind===a);r&&this.mutateTopology(th(this.topology,a,{invocation:r.invocation==="manual"?"automated":"manual"}),"sentinel",{zh:"\u5DF2\u5C06\u9002\u5E94\u5EA6\u51FD\u6570\u5207\u6362\u4E3A\u81EA\u52A8\u5316\u8C03\u7528\uFF1A\u6D88\u9664\u4EBA\u5DE5\u5BA1\u6279\u74F6\u9888\uFF0C\u7ACB\u523B\u63D0\u5347\u53D1\u5E03\u901F\u5EA6\uFF01",en:"Switched fitness function invocation: automating removes manual Cycle Time bottlenecks!"})})}),e.querySelectorAll("[data-au-toggle]").forEach(s=>{s.addEventListener("click",()=>{this.mutateTopology(ch(this.topology,s.dataset.auToggle),"sentinel")})}),e.querySelector("#btn-au-add")?.addEventListener("click",()=>{let s=e.querySelector("#au-type").value,a=e.querySelector("#au-src").value,r=e.querySelector("#au-dst").value;this.mutateTopology(lh(this.topology,s,a,r,"forbid"),"sentinel",{zh:`\u5DF2\u6DFB\u52A0 ArchUnit \u89C4\u5219\uFF1A\u7981\u6B62 ${a} \u76F4\u63A5\u4F9D\u8D56 ${r}\uFF0C\u81EA\u52A8\u5B88\u62A4\u5206\u5C42\u8FB9\u754C\u3002`,en:`Added ArchUnit rule forbidding ${a} -> ${r} to guard layer integrity.`})}),e.querySelectorAll("[data-ec-stage]").forEach(s=>{s.addEventListener("click",()=>{let a=s.dataset.ecStage;this.mutateTopology(hh(this.topology,a),"data",{zh:`Expand/Contract \u6570\u636E\u5E93\u8FC1\u79FB\u63A8\u8FDB\u81F3 ${a.toUpperCase()}\uFF1AExpand(\u6269\u5C55\u65B0\u7ED3\u6784) -> Migrate(\u53CC\u5199\u8FC1\u79FB) -> Contract(\u6536\u7F29\u65E7\u7ED3\u6784) \u5B9E\u73B0\u96F6\u505C\u673A\u6F14\u8FDB\u3002`,en:`Expand/Contract migration advanced to ${a.toUpperCase()}: zero-downtime schema transition.`})})}),e.querySelector("#chk-2pc")?.addEventListener("change",s=>{this.mutateTopology(kn(this.topology,{hasTwoPhaseCommit:!s.target.checked}),"data",{zh:"\u5DF2\u66F4\u65B0 2PC \u4E8B\u52A1\u8BBE\u7F6E\uFF1A\u79FB\u9664\u8DE8\u5E93\u4E24\u9636\u6BB5\u9501\u53EF\u5927\u5E45\u63D0\u5347\u541E\u5410\u4E0E\u53EF\u7528\u6027\u3002",en:"Updated 2PC setting: eliminating distributed 2PC locks boosts throughput & resiliency."})}),e.querySelector("#chk-trig")?.addEventListener("change",s=>{this.mutateTopology(kn(this.topology,{hasTriggersOrStoredProcs:!s.target.checked}),"data",{zh:"\u5DF2\u66F4\u65B0\u89E6\u53D1\u5668/\u5B58\u50A8\u8FC7\u7A0B\u5265\u79BB\u72B6\u6001\uFF1A\u628A\u9690\u853D\u903B\u8F91\u4ECE\u6570\u636E\u5E93\u79FB\u5230\u53EF\u6D4B\u8BD5\u7684\u670D\u52A1\u4E0E\u9002\u5E94\u5EA6\u51FD\u6570\u3002",en:"Updated DB trigger extraction: moves hidden logic into testable services & fitness functions."})}),e.querySelector("#chk-ri")?.addEventListener("change",s=>{this.mutateTopology(kn(this.topology,{referentialIntegrityMode:s.target.checked?"event_ff":"native_db"}),"data")}),e.querySelector("#chk-nosql")?.addEventListener("change",s=>{this.mutateTopology(kn(this.topology,{storageModel:s.target.checked?"polyglot_nonrelational":"relational"}),"data",{zh:"\u5DF2\u5207\u6362\u591A\u6A21\u975E\u5173\u7CFB\u5B58\u50A8\uFF1A\u4E0D\u540C\u4E1A\u52A1\u91CF\u5B50\u53EF\u9009\u62E9\u6700\u5339\u914D\u81EA\u8EAB\u8BFB\u5199\u6A21\u5F0F\u7684\u6570\u636E\u5E93\u3002",en:"Switched to polyglot nonrelational storage: each quantum picks its optimal data engine."})}),e.querySelector("#sel-datamode")?.addEventListener("change",s=>{this.mutateTopology(kn(this.topology,{dataDuplicationMode:s.target.value}),"data",{zh:"\u5DF2\u5207\u6362\u6570\u636E\u5171\u4EAB\u6A21\u5F0F\uFF1A\u4E8B\u4EF6\u540C\u6B65\u4E0E Data Mesh \u6570\u636E\u4EA7\u54C1\u91CF\u5B50\u80FD\u5F7B\u5E95\u6D88\u9664\u5171\u4EAB\u5E93\u8026\u5408\u3002",en:"Updated data sharing mode: Event Sync & Data Mesh eliminate shared-DB entanglement."})}),e.querySelector("#sel-team")?.addEventListener("change",s=>{this.mutateTopology(zn(this.topology,{teamMode:s.target.value}),"sentinel",{zh:"\u5DF2\u5207\u6362\u7EC4\u7EC7\u62D3\u6251\uFF08\u9006\u5EB7\u5A01\u8FD0\u52A8\uFF09\uFF1A\u8DE8\u804C\u80FD\u4E1A\u52A1\u5C0F\u961F\u4E0E\u72EC\u7ACB\u67B6\u6784\u91CF\u5B50\u5BF9\u9F50\uFF0C\u663E\u8457\u964D\u4F4E\u6C9F\u901A\u8026\u5408\uFF01",en:"Updated team topology (Inverse Conway): cross-functional squads align org boundaries with quanta!"})}),e.querySelector("#rng-teamsize")?.addEventListener("change",s=>{this.mutateTopology(zn(this.topology,{teamSize:Number(s.target.value)}),"edit",{zh:"\u5DF2\u8C03\u6574\u5355\u961F\u89C4\u6A21\uFF1A\u9075\u5FAA\u201C\u4E24\u5F20\u62AB\u8428\uFF08\u22649\u4EBA\uFF09\u201D\u53EF\u628A N(N-1)/2 \u6C9F\u901A\u94FE\u8DEF\u63A7\u5236\u5728\u5408\u7406\u8BA4\u77E5\u8D1F\u8377\u5185\u3002",en:"Adjusted team size: keeping <= 9 (Two-Pizza rule) caps N(N-1)/2 communication overload."})}),e.querySelector("#sel-budget")?.addEventListener("change",s=>{this.mutateTopology(zn(this.topology,{budgetMode:s.target.value}),"edit",{zh:"\u5DF2\u5207\u6362 CFO \u9884\u7B97\u6A21\u5F0F\uFF1A\u6301\u7EED\u4EA7\u54C1\u5236\u652F\u6301\u5C0F\u6B65\u8FED\u4EE3\u4E0E\u91CD\u6784\uFF0C\u800C\u5E74\u5EA6\u9879\u76EE\u5236\u6613\u8BF1\u53D1\u77ED\u671F\u900F\u652F\u3002",en:"Updated CFO funding: Continuous Product budgets sustain evolution vs short-term Project hacks."})}),e.querySelector("#chk-exp")?.addEventListener("change",s=>{this.mutateTopology(zn(this.topology,{experimentationCulture:s.target.checked}))}),e.querySelector("#sel-strat")?.addEventListener("change",s=>{this.mutateTopology(zn(this.topology,{strategicDecision:s.target.value}))})}renderDock(){let e=document.getElementById("evo-dock");if(!e)return;let t=this.lang,i=this.report?`<div class="frame-strip">${this.report.frames.map((s,a)=>`<button class="frame-btn${a===this.activeFrameIdx?" is-active":""}${s.corrupted>(a>0?this.report.frames[a-1].corrupted:0)?" is-bad":" is-ok"}" data-frame="${a}">T${s.tick}: ${fe(s.summary,t).slice(0,34)}...</button>`).join("")}</div>`:`<div class="wave-preview">${this.scenario.stressWaves.map(s=>`<span class="wave-chip">\u26A1 ${fe(s.label,t)}</span>`).join("")}</div>`;Fn(e,`
      <div class="dock-left">${i}</div>
      <div class="dock-actions">
        <button id="btn-hint" class="btn btn-hint">${fe(Fe.hintBtn,t)}</button>
        <button id="btn-reset-lvl" class="btn">${fe(Fe.resetScenarioBtn,t)}</button>
        <button id="btn-simulate" class="btn btn-primary">${fe(Fe.simulateEraBtn,t)}</button>
        ${this.report?.passed?`<button id="btn-deploy" class="btn btn-accent">${fe(Fe.deployCitadelBtn,t)}</button>
               <button id="btn-next" class="btn">${fe(Fe.nextScenarioBtn,t)}</button>`:""}
      </div>`),document.getElementById("btn-hint")?.addEventListener("click",()=>this.triggerNextHint()),document.getElementById("btn-reset-lvl")?.addEventListener("click",()=>{this.audio.playPrune(),this.loadScenario(this.scenario.id,!1)}),document.getElementById("btn-simulate")?.addEventListener("click",()=>this.runSimulation()),document.getElementById("btn-deploy")?.addEventListener("click",()=>this.deployToCitadel()),document.getElementById("btn-next")?.addEventListener("click",()=>this.goNextScenario()),e.querySelectorAll("[data-frame]").forEach(s=>{s.addEventListener("click",()=>{this.stopPlayback(),this.activeFrameIdx=Number(s.dataset.frame||0),this.renderCockpit(),this.renderDock(),this.syncRenderer()})})}renderModal(){let e=document.getElementById("evo-modal");if(!e)return;if(this.modal==="none"){e.classList.remove("is-open"),gu(e);return}let t=this.lang,i="",s="";if(this.modal==="catalog"){i=t==="zh"?`\u5168\u4E66 100% \u53CC\u5411\u8986\u76D6\u76EE\u5F55\uFF08${Lt.counts.chapters} \u7AE0 \xB7 ${Lt.counts.sections} \u5C0F\u8282 \xB7 ${Lt.counts.caseStudies} \u6848\u4F8B \xB7 ${Lt.counts.sidebars} \u4FA7\u680F \xB7 ${Lt.counts.figures} \u63D2\u56FE\uFF09`:`100% Bidirectional Book Index (${Lt.counts.chapters} Ch \xB7 ${Lt.counts.sections} Sections \xB7 ${Lt.counts.caseStudies} Cases \xB7 ${Lt.counts.figures} Figs)`;let a=`<div class="filter-row">
        <button class="btn btn-mini${this.catalogFilterChapter===0?" btn-accent":""}" data-cat-ch="0">${t==="zh"?"\u5168\u90E8 9 \u7AE0":"All 9 Ch"}</button>
        ${Lt.chapters.map(c=>`<button class="btn btn-mini${this.catalogFilterChapter===c.chapter?" btn-accent":""}" data-cat-ch="${c.chapter}">Ch${c.chapter}</button>`).join("")}
      </div>`,o=Lt.sections.filter(c=>this.catalogFilterChapter===0||c.chapter===this.catalogFilterChapter).map(c=>{let l=this.save.completedScenarios.includes(c.scenarioId);return`<div class="cat-row lvl-${c.level}">
            <span>${l?"\u2713":"\u25CB"} <b>Ch${c.chapter}</b> ${t==="zh"?c.titleZh:c.titleEn} <small>(${c.titleEn})</small></span>
            <span class="cat-acts">
              <button class="btn btn-mini btn-accent" data-jump-scen="${c.scenarioId}">${c.scenarioId}</button>
            </span>
          </div>`}).join("");s=`${a}<div class="cat-list">${o}</div>`}else if(this.modal==="figures"){i=t==="zh"?"108 \u5F20\u539F\u521B\u91CD\u7ED8\u751F\u6001\u57CE\u4EA4\u4E92\u56FE\u9274\uFF08\u5168\u4E66 Figure 1-1 ~ 9-14\uFF09":"108 Interactive Redrawn Bio-Citadel Figures (Fig 1-1 to 9-14)";let a=`<div class="filter-row">
        <button class="btn btn-mini${this.figureFilterChapter===0?" btn-accent":""}" data-fig-ch="0">${t==="zh"?"\u5168\u90E8 108 \u56FE":"All 108"}</button>
        ${Lt.chapters.map(o=>`<button class="btn btn-mini${this.figureFilterChapter===o.chapter?" btn-accent":""}" data-fig-ch="${o.chapter}">Ch${o.chapter}</button>`).join("")}
      </div>`,r=Lt.figures.filter(o=>this.figureFilterChapter===0||o.chapter===this.figureFilterChapter);s=`${a}<div class="fig-grid">${r.map(o=>`
          <div class="fig-card">
            ${Rl(o,t)}
            <div class="fig-foot">
              <span><b>Fig ${o.number}</b> \u2192 ${o.scenarioId}</span>
              <button class="btn btn-mini btn-accent" data-jump-scen="${o.scenarioId}">${t==="zh"?"\u76F4\u8FBE\u5173\u5361":"Play"}</button>
            </div>
          </div>`).join("")}</div>`}else this.modal==="save"&&(i=t==="zh"?"\u672C\u5730\u5B58\u6863\u7BA1\u7406\u4E0E\u4E3B\u57CE\u503A\u52A1\u8FD4\u4FEE":"Local Save & Citadel Debt Refactor",s=`
        ${this.save.debtLedger.length>0?`<div class="violations-box"><strong>${t==="zh"?"\u5F53\u524D\u4E3B\u57CE\u6280\u672F\u503A":"Accrued Debt"}:</strong><ul>${this.save.debtLedger.map(r=>`<li>${r.scenarioId} (-${r.severity}): ${fe(r.label,t)}</li>`).join("")}</ul>
              <button class="btn btn-accent" id="btn-refactor-debt">${fe(Fe.refactorDebtBtn,t)}</button></div>`:`<p class="tone-ok">${t==="zh"?"\u2713 \u4E3B\u751F\u6001\u57CE\u5F53\u524D\u4FDD\u6301\u96F6\u6280\u672F\u503A\u5065\u5EB7\u6F14\u5316\uFF01":"\u2713 Persistent Bio-Citadel is currently debt-free!"}</p>`}
        <div class="save-actions">
          <button class="btn btn-accent" id="btn-export-json">${t==="zh"?"\u5BFC\u51FA\u5B58\u6863 JSON":"Export Save JSON"}</button>
          <label class="btn">${t==="zh"?"\u5BFC\u5165\u5B58\u6863 JSON":"Import Save JSON"}
            <input type="file" id="inp-import-json" accept=".json" style="display:none"/>
          </label>
        </div>
        <textarea class="save-json" readonly>${Il(jo(this.save))}</textarea>`);Fn(e,`
      <div class="modal-card">
        <div class="modal-head">
          <h3>${i}</h3>
          <button class="btn btn-mini" id="btn-close-modal">\u2715</button>
        </div>
        <div class="modal-body">${s}</div>
      </div>`),e.classList.add("is-open"),document.getElementById("btn-close-modal")?.addEventListener("click",()=>{this.modal="none",this.renderModal()}),e.querySelectorAll("[data-cat-ch]").forEach(a=>{a.addEventListener("click",()=>{this.catalogFilterChapter=Number(a.dataset.catCh||0),this.renderModal()})}),e.querySelectorAll("[data-fig-ch]").forEach(a=>{a.addEventListener("click",()=>{this.figureFilterChapter=Number(a.dataset.figCh||0),this.renderModal()})}),e.querySelectorAll("[data-jump-scen]").forEach(a=>{a.addEventListener("click",()=>{this.modal="none",this.loadScenario(a.dataset.jumpScen)})}),document.getElementById("btn-refactor-debt")?.addEventListener("click",()=>{this.save=fh(this.save),Mi(this.save),this.audio.playVictory(!0),this.renderChrome()}),document.getElementById("btn-export-json")?.addEventListener("click",()=>{let a=new Blob([jo(this.save)],{type:"application/json"}),r=document.createElement("a");r.href=URL.createObjectURL(a),r.download="evo_citadel_save.json",r.click(),URL.revokeObjectURL(r.href)}),document.getElementById("inp-import-json")?.addEventListener("change",async a=>{let r=a.target.files?.[0];if(!r)return;let o=xh(await r.text());o&&(this.save=o,await Mi(this.save),this.modal="none",this.loadScenario(this.save.currentScenarioId,!1),await this.mountRenderer(this.save.viewMode),this.showToast(this.lang==="zh"?"\u5B58\u6863\u5BFC\u5165\u6210\u529F\uFF01":"Save imported!"))})}},Ry=new Pl;Ry.init();})();
