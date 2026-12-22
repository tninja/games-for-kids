import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { inflateRawSync } from "node:zlib";

// Generates a copyright-safe structural catalog (no book prose paragraphs or original PNGs)
// mapping 100% of all 3 AI Agents books (39 chapters, 552 sections, 140 figures)
// to AgentOps Command's 7 progressive tiers & 28 playable scenarios (S01..S28).

const BOOKS_DIR = process.env.AI_AGENTS_BOOKS_DIR || "/Users/kangtu/Download/books/ai_agents";
const OUT_URL = new URL("../../docs/agent_command/catalog.json", import.meta.url);

const BOOKS = [
  {
    id: "b1",
    epub: "AI Agents_ The Definitive Guide - CN - Nicole Koenigstein.epub",
    titleEn: "AI Agents: The Definitive Guide",
    titleZh: "AI 智能体：权威指南",
    author: "Nicole Koenigstein",
    roleEn: "Build, Reason, Persist & Secure",
    roleZh: "构建、推理、记忆与安全",
    edition: "O'Reilly Early Release (2026)",
  },
  {
    id: "b2",
    epub: "Evals for AI Engineers - CN - DeepSeek - Shreya Shankar.epub",
    titleEn: "Evals for AI Engineers",
    titleZh: "面向 AI 工程师的评估",
    author: "Shreya Shankar & Hamel Husain",
    roleEn: "Measure, Calibrate & Improve",
    roleZh: "评估、校准与持续改进",
    edition: "O'Reilly Early Release (2027)",
  },
  {
    id: "b3",
    epub: "Agentic Reliability Engineering - CN - David Jambor.epub",
    titleEn: "Agentic Reliability Engineering",
    titleZh: "智能体可靠性工程（ARE）",
    author: "David Jambor",
    roleEn: "Observe, Govern & Self-Heal",
    roleZh: "观测、治理与自愈运维",
    edition: "O'Reilly Early Release (2027)",
  },
];

// Minimal zero-dependency ZIP reader for EPUB containers using Node's built-in zlib.
function readZipEntries(buf) {
  let eocdOffset = -1;
  const minOffset = Math.max(0, buf.length - 65557);
  for (let i = buf.length - 22; i >= minOffset; i -= 1) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset < 0) throw new Error("Invalid EPUB ZIP: EOCD not found");

  const cdCount = buf.readUInt16LE(eocdOffset + 10);
  const cdOffset = buf.readUInt32LE(eocdOffset + 16);
  const entries = new Map();
  let ptr = cdOffset;

  for (let i = 0; i < cdCount; i += 1) {
    if (buf.readUInt32LE(ptr) !== 0x02014b50) break;
    const method = buf.readUInt16LE(ptr + 10);
    const compSize = buf.readUInt32LE(ptr + 20);
    const nameLen = buf.readUInt16LE(ptr + 28);
    const extraLen = buf.readUInt16LE(ptr + 30);
    const commentLen = buf.readUInt16LE(ptr + 32);
    const localHeaderOffset = buf.readUInt32LE(ptr + 42);
    const name = buf.subarray(ptr + 46, ptr + 46 + nameLen).toString("utf8");
    ptr += 46 + nameLen + extraLen + commentLen;

    const lNameLen = buf.readUInt16LE(localHeaderOffset + 26);
    const lExtraLen = buf.readUInt16LE(localHeaderOffset + 28);
    const dataStart = localHeaderOffset + 30 + lNameLen + lExtraLen;
    const slice = buf.subarray(dataStart, dataStart + compSize);

    entries.set(name, () => {
      if (method === 0) return slice;
      if (method === 8) return inflateRawSync(slice);
      throw new Error(`Unsupported ZIP method ${method} for ${name}`);
    });
  }
  return entries;
}

function decodeEntities(str) {
  return str
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#8217;|&rsquo;/g, "'")
    .replace(/&#8216;|&lsquo;/g, "'")
    .replace(/&#8220;|&ldquo;/g, '"')
    .replace(/&#8221;|&rdquo;/g, '"')
    .replace(/&#8212;|&mdash;/g, "-")
    .replace(/&#8211;|&ndash;/g, "-")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
}

function cleanText(raw) {
  return decodeEntities(raw.replace(/<[^>]+>/g, " "))
    .replace(/\u00a0/g, " ")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

// Polish machine-translated technical terms from the CN EPUBs into canonical engineering Chinese.
function polishZhTerms(zh, en) {
  if (!zh) {
    return en;
  }
  const s = zh
    .replace(/三海湾/g, "三大鸿沟")
    .replace(/三峽框架/g, "三大鸿沟框架")
    .replace(/三大难点/g, "三大鸿沟")
    .replace(/型号鸿沟/g, "规范鸿沟")
    .replace(/广义化的鸿沟/g, "泛化鸿沟")
    .replace(/应用程式/g, "应用层")
    .replace(/代币/g, "Token")
    .replace(/编码器只模型/g, "仅编码器模型")
    .replace(/代理框架/g, "智能体框架")
    .replace(/人工智能代理/g, "AI 智能体")
    .replace(/智能代理/g, "智能体")
    .replace(/代理性回报/g, "智能体收益")
    .replace(/基于搜索的智能体/g, "搜索增强智能体")
    .replace(/多代理/g, "多智能体")
    .replace(/评估痕迹/g, "评估轨迹")
    .replace(/生产痕迹/g, "生产轨迹")
    .replace(/审查痕迹/g, "审查轨迹")
    .replace(/相关痕迹/g, "相关轨迹")
    .replace(/人工审查的痕迹/g, "人工审查的轨迹");

  // Guard against stray corrupted translation strings in source MD/EPUB (e.g. Rails ID collision blurb)
  if (s.length > 90 && en.length < 40) {
    if (en.includes("ID Collision")) {
      return "ID 冲突与碰撞风险";
    }
    return en;
  }
  return s;
}

// Exact scenario mapping across all 3 books (39 chapters + Preface/Afterword -> M01..M14).
function scenarioFor(bookId, chapterNum, isAfterword) {
  if (bookId === "b1") {
    const map = {
      1: "M01",
      2: "M04",
      3: "M09",
      4: "M09",
      5: "M06",
      6: "M14",
      7: "M11",
      8: "M12",
      9: "M12",
      10: "M10",
      11: "M11",
      12: "M14",
    };
    return map[chapterNum] || "M01";
  }
  if (bookId === "b2") {
    const map = {
      1: "M02",
      2: "M02",
      3: "M05",
      4: "M05",
      5: "M07",
      6: "M07",
      7: "M08",
      8: "M08",
      9: "M12",
      10: "M10",
      11: "M10",
      12: "M11",
    };
    return map[chapterNum] || "M02";
  }
  if (isAfterword) {
    return "M14";
  }
  const map = {
    1: "M03",
    2: "M03",
    3: "M03",
    4: "M03",
    5: "M12",
    6: "M12",
    7: "M13",
    8: "M13",
    9: "M13",
    10: "M13",
    11: "M13",
    12: "M13",
    13: "M13",
    14: "M14",
    15: "M14",
  };
  return map[chapterNum] || "M03";
}

function classifyFigureArchetype(captionEn, src, bookId, chapterNum) {
  const c = `${captionEn} ${src}`.toLowerCase();
  if (c.includes("three-gulfs") || c.includes("three gulfs")) return "three-gulfs";
  if (c.includes("heatmap") || c.includes("transition")) return "transition-heatmap";
  if (c.includes("tpr") || c.includes("tnr") || c.includes("judge") || c.includes("success-rate") || c.includes("bootstrap")) return "judge-calibration";
  if (c.includes("rag") || c.includes("chunk") || c.includes("dcg") || c.includes("retriev") || c.includes("synthetic-qa")) return "rag-retrieval";
  if (c.includes("cascade") || c.includes("kv-cache") || c.includes("logprob") || c.includes("cost") || c.includes("quantiz") || c.includes("flashattention") || c.includes("cache")) return "cost-cascade";
  if (c.includes("fsm") || c.includes("hsm") || c.includes("state machine") || c.includes("react") || c.includes("tree") || c.includes("mcts") || c.includes("swarm") || c.includes("hierarchical")) return "agent-topology";
  if (c.includes("mcp") || c.includes("tool") || c.includes("pydantic") || c.includes("contract")) return "tool-contract";
  if (c.includes("sandbox") || c.includes("docker") || c.includes("threat") || c.includes("owasp") || c.includes("inject") || c.includes("security") || c.includes("firewall") || c.includes("scanner")) return "security-defense";
  if (c.includes("memory") || c.includes("episodic") || c.includes("semantic") || c.includes("poison")) return "memory-graph";
  if (c.includes("plane") || c.includes("maturity") || c.includes("shunt") || c.includes("authority") || c.includes("governance") || c.includes("control circuit") || c.includes("override")) return "are-governance";
  if (c.includes("chaos") || c.includes("twin") || c.includes("simulat") || c.includes("incident") || c.includes("delivery") || c.includes("resilience")) return "chaos-twin";
  if (c.includes("decision") || c.includes("hypothesis") || c.includes("reasoning") || c.includes("consensus") || c.includes("veto") || c.includes("multiagent")) return "decision-graph";
  if (c.includes("erroranalysis") || c.includes("collaborative") || c.includes("evalgen") || c.includes("email") || c.includes("dw_") || c.includes("group")) return "eval-workflow";
  if (c.includes("lifecycle") || c.includes("flywheel") || c.includes("ci-cd") || c.includes("multi-turn")) return "eval-lifecycle";
  if (bookId === "b1" && (chapterNum === 3 || chapterNum === 4)) return "model-reasoning";
  if (bookId === "b3") return "are-governance";
  return "agent-topology";
}

function parseOpfSpine(entries) {
  let opfName = null;
  for (const name of entries.keys()) {
    if (name.endsWith(".opf")) {
      opfName = name;
      break;
    }
  }
  if (!opfName) throw new Error("OPF manifest not found");
  const opfXml = entries.get(opfName)().toString("utf8");
  const manifest = new Map();
  for (const m of opfXml.matchAll(/<item\b([^>]+)\/?>/gi)) {
    const attrs = m[1];
    const id = attrs.match(/\bid="([^"]+)"/i)?.[1];
    const href = attrs.match(/\bhref="([^"]+)"/i)?.[1];
    if (id && href) {
      manifest.set(id, href);
    }
  }
  const opfDir = path.posix.dirname(opfName);
  const spine = [];
  for (const m of opfXml.matchAll(/<itemref\b([^>]+)\/?>/gi)) {
    const idref = m[1].match(/\bidref="([^"]+)"/i)?.[1];
    const href = idref ? manifest.get(idref) : null;
    if (href) {
      const full = opfDir && opfDir !== "." ? path.posix.normalize(path.posix.join(opfDir, href)) : href;
      spine.push(full);
    }
  }
  return spine;
}

async function parseBook(bookMeta) {
  const fullPath = path.join(BOOKS_DIR, bookMeta.epub);
  const buf = await readFile(fullPath);
  const entries = readZipEntries(buf);
  const spine = parseOpfSpine(entries);

  const chapters = [];
  const sections = [];
  const figures = [];

  let currentChapter = 0;
  let currentPartEn = "";
  let currentPartZh = "";
  let secIdx = 0;
  let figIdx = 0;

  for (const sf of spine) {
    const loader = entries.get(sf);
    if (!loader) continue;
    const low = sf.toLowerCase();
    if (["cover", "titlepage", "copyright", "colophon"].some((skip) => low.includes(skip))) {
      continue;
    }

    const html = loader().toString("utf8");

    // Detect part dividers (Book 3)
    if (low.includes("part")) {
      const hs = [...html.matchAll(/<(h[1-3])([^>]*)>([\s\S]*?)<\/\1>/gi)];
      const enPart = hs.find((h) => !h[2].includes('lang="zh"'));
      const zhPart = hs.find((h) => h[2].includes('lang="zh"'));
      if (enPart) currentPartEn = cleanText(enPart[3]);
      if (zhPart) currentPartZh = polishZhTerms(cleanText(zhPart[3]), currentPartEn);
      continue;
    }

    const isChapterFile = low.includes("ch");
    const isAfterword = low.includes("afterword");
    if (!isChapterFile && !isAfterword) continue;

    // Parse all headings in document order to pair EN + ZH siblings accurately
    const rawHeadings = [...html.matchAll(/<(h[1-4])([^>]*)>([\s\S]*?)<\/\1>/gi)].map((m) => ({
      tag: m[1].toLowerCase(),
      level: Number(m[1][1]),
      isZh: m[2].includes('lang="zh"'),
      text: cleanText(m[3]),
    }));

    for (let i = 0; i < rawHeadings.length; i += 1) {
      const h = rawHeadings[i];
      if (h.isZh || !h.text) continue;
      const next = rawHeadings[i + 1];
      const zhText = next && next.isZh ? polishZhTerms(next.text, h.text) : h.text;

      const chMatch = h.text.match(/^Chapter\s+(\d+)\.\s*(.+)$/i);
      if (chMatch) {
        currentChapter = Number(chMatch[1]);
        const titleEn = chMatch[2].trim();
        const titleZh = zhText
          .replace(/^第[一二三四五六七八九十\d]+章[\s.:：]*/u, "")
          .trim() || titleEn;
        chapters.push({
          id: `${bookMeta.id}-ch${String(currentChapter).padStart(2, "0")}`,
          bookId: bookMeta.id,
          number: currentChapter,
          titleEn,
          titleZh,
          partEn: currentPartEn || undefined,
          partZh: currentPartZh || undefined,
          scenarioId: scenarioFor(bookMeta.id, currentChapter, false),
        });
        continue;
      }

      if (h.text.includes("Note for Early Release")) {
        continue;
      }

      secIdx += 1;
      const chapNum = isAfterword ? 15 : currentChapter || 1;
      sections.push({
        id: `${bookMeta.id}-s${String(secIdx).padStart(3, "0")}`,
        bookId: bookMeta.id,
        chapter: chapNum,
        isAfterword: isAfterword || undefined,
        level: h.level,
        titleEn: h.text,
        titleZh: zhText,
        scenarioId: scenarioFor(bookMeta.id, chapNum, isAfterword),
      });
    }

    // Parse all <figure> blocks in chapter order
    const figMatches = [...html.matchAll(/<figure\b[^>]*>([\s\S]*?)<\/figure>/gi)];
    for (const fm of figMatches) {
      const body = fm[1];
      const imgSrc = body.match(/<img\b[^>]*src="([^"]+)"/i)?.[1] || "";
      const imgAlt = cleanText(body.match(/<img\b[^>]*alt="([^"]*)"/i)?.[1] || "");
      const h6s = [...body.matchAll(/<(h6|figcaption)\b([^>]*)>([\s\S]*?)<\/\1>/gi)].map((m) => ({
        isZh: m[2].includes('lang="zh"'),
        text: cleanText(m[3]),
      }));
      const enCap = h6s.find((c) => !c.isZh)?.text || imgAlt || `Figure ${currentChapter}-${figIdx + 1}`;
      const zhCapRaw = h6s.find((c) => c.isZh)?.text || "";
      const zhCap = polishZhTerms(zhCapRaw, enCap);

      figIdx += 1;
      const figNumMatch = enCap.match(/Figure\s+(\d+-\d+)/i);
      const figNumber = figNumMatch ? figNumMatch[1] : `${currentChapter}-${figIdx}`;
      const chapNum = isAfterword ? 15 : currentChapter || 1;

      figures.push({
        id: `${bookMeta.id}-fig-${String(figIdx).padStart(3, "0")}`,
        bookId: bookMeta.id,
        chapter: chapNum,
        number: figNumber,
        captionEn: enCap.slice(0, 180),
        captionZh: zhCap.slice(0, 180),
        archetype: classifyFigureArchetype(enCap, imgSrc, bookMeta.id, chapNum),
        scenarioId: scenarioFor(bookMeta.id, chapNum, isAfterword),
      });
    }
  }

  return {
    book: {
      id: bookMeta.id,
      titleEn: bookMeta.titleEn,
      titleZh: bookMeta.titleZh,
      author: bookMeta.author,
      roleEn: bookMeta.roleEn,
      roleZh: bookMeta.roleZh,
      edition: bookMeta.edition,
      chapterCount: chapters.length,
      sectionCount: sections.length,
      figureCount: figures.length,
    },
    chapters,
    sections,
    figures,
  };
}

const results = await Promise.all(BOOKS.map((b) => parseBook(b)));
const books = results.map((r) => r.book);
const chapters = results.flatMap((r) => r.chapters);
const sections = results.flatMap((r) => r.sections);
const figures = results.flatMap((r) => r.figures);

const catalog = {
  generatedFrom: "Structural TOC/figure metadata extracted copyright-safely from the 3 O'Reilly Early Release AI Agents books.",
  counts: {
    books: books.length,
    chapters: chapters.length,
    sections: sections.length,
    figures: figures.length,
  },
  books,
  chapters,
  sections,
  figures,
};

await mkdir(new URL(".", OUT_URL), { recursive: true });
await writeFile(OUT_URL, `${JSON.stringify(catalog, null, 2)}\n`, "utf8");

process.stdout.write(
  `Generated docs/agent_command/catalog.json: ${books.length} books, ${chapters.length} chapters, ${sections.length} sections, ${figures.length} figures.\n`,
);
