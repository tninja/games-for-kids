import type { Book, Labels, Lang, Notes } from "./engine";
import { checks } from "./engine";

export type Copy = [string, string];

export interface StoryCard {
  title: Copy;
  body: Copy;
  diagram?: string;
  code?: string;
  callout?: Copy;
}

export interface Warmup {
  kind: "predict" | "fill";
  prompt: Copy;
  code: string;
  options: string[];
  answer: string;
  rightMsg: Copy;
  wrongMsg: Copy;
}

export interface MiniMission {
  title: Copy;
  prompt: Copy;
  starter: string;
  setup?: string;
  call?: boolean;
  suffix?: string;
  cases: [string, number | string, string][];
  chips: string[];
  hint: Copy;
  solution: string;
}

export interface KidGuide {
  id: string;
  title: Copy;
  story: Copy;
  diagram: string;
  cards: StoryCard[];
  warmups: Warmup[];
  miniMission?: MiniMission;
}

export interface FourStepHint {
  story: Copy;
  steps: Copy;
  skeleton: string;
  skeletonNote: Copy;
  walkthrough: Copy;
  chips: string[];
  guideId?: string;
}

export interface KidsData {
  guides: Record<string, KidGuide>;
  hints: Record<string, FourStepHint>;
}

const DEFAULT_CHIPS: Record<number, string[]> = {
  1: ["(+ _ _)", "(* _ _)", "(if (= _ _) _ _)", "(define (_ x)\n  _)"],
  2: ["(car _)", "(cdr _)", "(cons _ _)", "(list _ _)", "(map _ _)", "(null? _)"],
  3: ["(lambda (x)\n  _)", "(set! _ _)", "(begin\n  _\n  _)", "(cons-stream _ _)"],
  4: ["(list _ _)", "(quote _)", "(let ((x _))\n  _)", "(cond (_ _)\n      (else _))"],
  5: ["(let loop ((n _))\n  _)", "(if (> _ _)\n    _\n    _)", "(list _ _)"],
};

const YEAR_DIAGRAMS: Record<number, string> = {
  1: "spell-machine",
  2: "bead-train",
  3: "piggy-bank",
  4: "logic-floors",
  5: "register-robot",
};

// Resolve the best matching kid-friendly story guide for a section or exercise ID.
export function resolveGuide(data: KidsData, sectionId: string, exerciseKey = ""): KidGuide {
  const candidates: string[] = [];
  if (exerciseKey) {
    const customHint = data.hints[exerciseKey];
    if (customHint?.guideId) candidates.push(customHint.guideId);
    candidates.push("ex:" + exerciseKey);
  }
  const parts = sectionId.split(".");
  for (let len = parts.length; len >= 1; len--) {
    candidates.push(parts.slice(0, len).join("."));
  }
  for (const id of candidates) {
    if (data.guides[id]) return data.guides[id];
  }
  const yearKey = sectionId[0] || "1";
  return data.guides[yearKey] ?? Object.values(data.guides)[0];
}

// Convert a reference solution or starter into a friendly fill-in-the-blank skeleton when no custom skeleton exists.
function fallbackSkeleton(exerciseKey: string): string {
  const check = checks[exerciseKey];
  if (!check) return "; Step 1: Write your idea or mini Scheme experiment here\n";
  const starter = check[0];
  if (starter.includes("_")) return starter;
  if (starter.includes("...")) return starter.replace(/\.\.\./g, "_");
  if (starter.trim() === "0") return "_";
  return starter.replace(/\n  (?:0|1|xs|f|x|#f|'not-found|form|product)\)/g, "\n  _)");
}

// Always return a complete 4-level hint ladder for any exercise (bespoke when authored, smart fallback otherwise).
export function resolveHint(
  data: KidsData,
  exerciseKey: string,
  sectionId: string,
  lessons: Notes,
  exercises: Notes,
  labels: Labels,
): FourStepHint {
  const custom = data.hints[exerciseKey];
  if (custom) return custom;

  const yearNum = Number(exerciseKey[0]) || 1;
  const ex = exercises[exerciseKey];
  const sec = lessons[sectionId] ?? lessons[String(yearNum)];
  const check = checks[exerciseKey];
  const tipLabel = labels["tip" + exerciseKey];

  const storyZh = `这道题的挑战是：${ex[0]}。记住本节口诀：${sec[1]}`;
  const storyEn = `Here is your quest: ${ex[1]}. Remember this chapter's rule: ${sec[2]}`;

  const stepsZh = tipLabel
    ? `拆步思路：${tipLabel[0]}${check?.[1] ? ` 先拿测试里的第一个例子手算一遍：${check[1].split("\n")[0]}` : ""}`
    : check?.[1]
      ? `一步步来：1) 先看下方测试表达式怎么调用你的咒语；2) 拿最简单的输入在心里算一遍目标值；3) 保留函数名和参数，只把函数体填出来。`
      : `一步步来：1) 先用编辑器运行本节示例看看会发生什么；2) 对照题目里的线索一步步推算结果；3) 把你的思路或 Scheme 表达式写下来。`;

  const stepsEn = tipLabel
    ? `Step-by-step clue: ${tipLabel[1]}${check?.[1] ? ` Try tracing the first test by hand: ${check[1].split("\n")[0]}` : ""}`
    : check?.[1]
      ? `Take it step by step: 1) Check how the test calls your spell; 2) Work out the easiest test input by hand; 3) Keep the spell name and parameters, and fill in the body.`
      : `Take it step by step: 1) Run the section example to see how it behaves; 2) Follow the clues one step at a time; 3) Write your answer or Scheme test in the editor.`;

  const skeleton = fallbackSkeleton(exerciseKey);
  const skeletonNote: Copy = check
    ? [
        "点“填入骨架”放进编辑器，再把 _ 换成你算好的表达式！",
        'Tap "Fill skeleton" to put this starter in the editor, then replace each _ with your spell!',
      ]
    : [
        "先在编辑器里写下你的推理步骤，也可以写几行 Scheme 验证自己的想法。",
        "Write your reasoning in the editor — you can also run small Scheme tests to check your idea.",
      ];

  const walkthrough: Copy = [
    `完整思路：${ex[2]}`,
    `How it works: ${ex[3]}`,
  ];

  return {
    story: [storyZh, storyEn],
    steps: [stepsZh, stepsEn],
    skeleton,
    skeletonNote,
    walkthrough,
    chips: DEFAULT_CHIPS[yearNum] ?? DEFAULT_CHIPS[1],
    guideId: resolveGuide(data, sectionId, exerciseKey).id,
  };
}

export function diagramForSection(data: KidsData, sectionId: string, exerciseKey = ""): string {
  const guide = resolveGuide(data, sectionId, exerciseKey);
  return guide?.diagram || YEAR_DIAGRAMS[Number(sectionId[0]) || 1] || "spell-machine";
}

// Helper for checking whether an exercise is inside the kid-friendly main quest path or advanced shelf.
export function defaultBookSection(book: Book, key: string): string {
  return book.find((b) => Object.prototype.hasOwnProperty.call(b.exercises, key))?.id ?? "1";
}

export function isKidsLanguage(_lang: Lang): boolean {
  return true;
}
