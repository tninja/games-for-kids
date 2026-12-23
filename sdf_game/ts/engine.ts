// Core game state, Story Mode vs Marauder's Map progression, grading, and save validation.

export type Lang = 0 | 1; // 0 = zh, 1 = en (default)
export type ReaderMode = 0 | 1 | 2; // 0 = zh, 1 = en, 2 = side-by-side
export type Labels = Record<string, [string, string]>;

export interface BookExercise {
  id: string;
  titleEn: string;
  titleZh: string;
  textEn: string;
  textZh: string;
}

export interface BookSection {
  id: string;
  chapter: string;
  titleEn: string;
  titleZh: string;
  subsections: { id: string; titleEn: string; titleZh: string }[];
  textEn: string;
  textZh: string;
  figures: string[];
  exercises: Record<string, BookExercise>;
}

export interface BookData {
  chapters: { id: string; titleEn: string; titleZh: string }[];
  sections: BookSection[];
}

export interface FigureEntry {
  id: string;
  captionEn: string;
  captionZh: string;
  dataUrl: string;
}

export interface LessonMicro {
  promptEn: string;
  promptZh: string;
  choices: string[];
  answer: number;
  explainEn: string;
  explainZh: string;
}

export interface LessonEntry {
  wing: string;
  titleEn: string;
  titleZh: string;
  summaryEn: string;
  summaryZh: string;
  takeawaysEn: string[];
  takeawaysZh: string[];
  demo: string;
  micro: LessonMicro;
}

export interface ExerciseSpec {
  kind: "auto" | "design" | "original" | "evolution";
  chapter: string;
  section: string;
  difficulty: 1 | 2 | 3;
  titleEn: string;
  titleZh: string;
  storyEn: string;
  storyZh: string;
  starter: string;
  test?: string;
  expected?: string;
  solution?: string;
  hintsEn?: string[];
  hintsZh?: string[];
  rubricEn?: string[];
  rubricZh?: string[];
  discussionEn?: string;
  discussionZh?: string;
}

export interface WarmupLesson {
  id: string;
  titleZh: string;
  titleEn: string;
  introZh: string;
  introEn: string;
  demo: string;
  predictChoices: string[];
  predictAnswer: number;
  predictExplainZh: string;
  predictExplainEn: string;
  promptZh: string;
  promptEn: string;
  starter: string;
  hintZh: string;
  hintEn: string;
  solution: string;
  cases?: [string, number, string][];
  test?: string;
  expected?: string;
}

export interface SaveState {
  version: 1;
  lang: Lang;
  reader: ReaderMode;
  free: boolean;
  tips: boolean;
  music: boolean;
  sfx: boolean;
  volume: number;
  wing: string;
  section: string;
  warmupDone: string[];
  demosRun: string[];
  microsPassed: string[];
  mastered: string[];
  done: string[];
  drafts: Record<string, string>;
  notes: Record<string, string>;
}

export const WING_ORDER = ["1", "2", "3", "4", "5", "6", "7", "8", "A", "B"] as const;

// Wing gate quests required in Story Mode to unlock the next Castle Wing.
export const WING_GATES: Record<string, string[]> = {
  "1": ["G1.1", "G1.3"],
  "2": ["2.1", "2.6", "E2"],
  "3": ["3.1", "3.4", "E3"],
  "4": ["4.1", "4.5", "E4"],
  "5": ["5.2", "5.17", "E5"],
  "6": ["6.1", "6.2", "E6"],
  "7": ["7.1", "7.4", "E7"],
  "8": ["G8.1"],
};

export function freshSave(): SaveState {
  return {
    version: 1,
    lang: 1, // EN default
    reader: 1,
    free: false,
    tips: true,
    music: true,
    sfx: true,
    volume: 0.65,
    wing: "1",
    section: "1.1",
    warmupDone: [],
    demosRun: [],
    microsPassed: [],
    mastered: [],
    done: [],
    drafts: {},
    notes: {},
  };
}

export function isWingCleared(state: SaveState, wingId: string): boolean {
  const gates = WING_GATES[wingId];
  if (!gates || !gates.length) return true;
  return gates.every((id) => state.mastered.includes(id));
}

export function isWingOpen(state: SaveState, wingId: string): boolean {
  if (state.free || wingId === "1" || wingId === "A" || wingId === "B") return true;
  const num = Number(wingId);
  if (!Number.isInteger(num) || num < 2 || num > 8) return true;
  return isWingCleared(state, String(num - 1));
}

export function isSectionExercisesOpen(state: SaveState, sectionId: string): boolean {
  if (state.free) return true;
  return state.demosRun.includes(sectionId) && state.microsPassed.includes(sectionId);
}

export function isBookExerciseId(id: string): boolean {
  return /^[2-7]\.\d+$/.test(id);
}

export function errorAdviceKey(errorMsg: string): string {
  const m = errorMsg.toLowerCase();
  if (m.includes("expected )") || m.includes("unexpected token")) return "errParen";
  if (m.includes("unbound")) return "errUnbound";
  if (m.includes("argument") || m.includes("arity")) return "errArity";
  if (m.includes("expected a") || m.includes("division by zero")) return "errType";
  if (m.includes("step limit")) return "errLimit";
  return "errGeneric";
}

export function computeMetrics(
  state: SaveState,
  book: BookData,
  exercises: Record<string, ExerciseSpec>,
) {
  const bookIds = Object.keys(exercises).filter(isBookExerciseId);
  const autoBookIds = bookIds.filter((id) => exercises[id].kind === "auto");
  const originalIds = Object.keys(exercises).filter((id) => exercises[id].kind === "original");
  const wingsCleared = ["1", "2", "3", "4", "5", "6", "7", "8"].filter((w) => isWingCleared(state, w)).length;
  const sectionsRead = book.sections.filter((s) => state.microsPassed.includes(s.id)).length;
  const bookDone = bookIds.filter((id) => state.done.includes(id)).length;
  const autoMastered = autoBookIds.filter((id) => state.mastered.includes(id)).length;
  const originalsDone = originalIds.filter((id) => state.mastered.includes(id)).length;
  return {
    wingsCleared,
    wingsTotal: 8,
    sectionsRead,
    sectionsTotal: book.sections.length,
    bookDone,
    bookTotal: bookIds.length,
    autoMastered,
    autoTotal: autoBookIds.length,
    originalsDone,
    originalsTotal: originalIds.length,
  };
}

function uniqueStrings(raw: unknown, allow?: Set<string>): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of raw) {
    if (typeof item === "string" && !seen.has(item) && (!allow || allow.has(item))) {
      seen.add(item);
      out.push(item);
    }
  }
  return out;
}

function stringRecord(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof v === "string" && v.length <= 60000) out[k] = v;
  }
  return out;
}

export function restoreSave(
  raw: unknown,
  validSections: Set<string>,
  validExercises: Record<string, ExerciseSpec>,
): SaveState {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    throw Error("Save payload must be an object");
  }
  const obj = raw as Record<string, unknown>;
  if (obj.version !== undefined && obj.version !== 1) {
    throw Error("Unsupported save version");
  }
  const base = freshSave();
  const validExSet = new Set(Object.keys(validExercises));
  const autoSet = new Set(
    Object.entries(validExercises)
      .filter(([, spec]) => spec.kind !== "design")
      .map(([id]) => id),
  );
  const lang: Lang = obj.lang === 0 ? 0 : 1;
  const reader: ReaderMode = obj.reader === 0 ? 0 : obj.reader === 2 ? 2 : 1;
  const vol = typeof obj.volume === "number" && obj.volume >= 0 && obj.volume <= 1 ? obj.volume : base.volume;
  const wing = typeof obj.wing === "string" && (WING_ORDER as readonly string[]).includes(obj.wing) ? obj.wing : "1";
  const section = typeof obj.section === "string" && validSections.has(obj.section) ? obj.section : "1.1";
  const mastered = uniqueStrings(obj.mastered, autoSet);
  const doneRaw = uniqueStrings(obj.done, validExSet);
  const done = Array.from(new Set([...doneRaw, ...mastered]));
  return {
    version: 1,
    lang,
    reader,
    free: Boolean(obj.free),
    tips: obj.tips === undefined ? true : Boolean(obj.tips),
    music: obj.music === undefined ? true : Boolean(obj.music),
    sfx: obj.sfx === undefined ? true : Boolean(obj.sfx),
    volume: vol,
    wing,
    section,
    warmupDone: uniqueStrings(obj.warmupDone),
    demosRun: uniqueStrings(obj.demosRun, validSections),
    microsPassed: uniqueStrings(obj.microsPassed, validSections),
    mastered,
    done,
    drafts: stringRecord(obj.drafts),
    notes: stringRecord(obj.notes),
  };
}
