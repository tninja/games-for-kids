import type { Result } from "./scheme";

type Copy = [string, string];
export interface Lesson {
  intro: Copy;
  diagram?: string;
  demo: string;
  predict: string[];
  why: Copy;
  practice: string;
  options: string[];
  goal: string;
  explain: Copy;
  prompt: Copy;
  starter: string;
  skeleton?: string;
  hint: Copy;
  steps?: Copy;
  walkthrough?: Copy;
  chips?: string[];
  solution: string;
  setup?: string;
  suffix?: string;
  call?: boolean;
  cases: [string, number, number][];
}
export interface TutorialProgress {
  current: number;
  levels: number[];
}
export const placement = [0, 3, 5];
export function tutorialProgress(raw?: TutorialProgress): TutorialProgress {
  const current = raw?.current;
  return {
    current:
      typeof current === "number" && Number.isInteger(current) && current >= 0 && current < 8 ? current : 0,
    levels: Array.from({ length: 8 }, (_, i) => {
      const level = raw?.levels?.[i];
      return typeof level === "number" && Number.isInteger(level) && level >= 0 && level <= 3 ? level : 0;
    }),
  };
}
export function nextLantern(progress: TutorialProgress) {
  const i = progress.current;
  for (let n = 1; n <= 8; n++) {
    const next = (i + n) % 8;
    if (progress.levels[next] < 3) return next;
  }
  return -1;
}
export function advice(error: string) {
  if (error === "Unbound name: _") return "gapError";
  if (error.startsWith("Unbound name:")) return "definition";
  if (error.includes("argument")) return "arityError";
  if (error === "Division by zero") return "zeroError";
  if (error === "Expected a procedure") return "callError";
  if (error === "Expected a number") return "typeError";
  if (error === "Missing expression") return "emptyError";
  if (error.includes("Unexpected token") || error === "Expected )") return "parenError";
  if (error === "Step limit" || error.includes("stack")) return "limit";
  return "syntax";
}
export interface Attempt {
  ok: boolean;
  actual: string;
  message: string;
  input?: string;
  expected?: string;
}
type Evaluate = (source: string) => Promise<Result>;

// Run the exact expression shown to the learner. Each independent input
// gets a fresh interpreter so accidental changes to a binding cannot leak.
export async function attempt(
  lesson: Lesson,
  stage: number,
  answer: string,
  evaluate: Evaluate,
): Promise<Attempt> {
  if (stage < 2) {
    const prediction = stage === 0;
    const r = await evaluate(prediction ? lesson.demo : lesson.practice.replace("_", answer));
    const ok = !r.error && r.value === (prediction ? answer : lesson.goal);
    return { ok, actual: r.error ?? r.value, message: prediction ? "why" : ok ? "correct" : "explain" };
  }
  if (!answer.trim()) return { ok: false, actual: "", message: "emptyError" };
  let last = "";
  for (const [i, [name, n, goal]] of lesson.cases.entries()) {
    const input = lesson.call ? "(" + name + " " + n + ")" : name + " = " + n;
    const program = [
      lesson.setup,
      lesson.call ? "" : "(define " + name + " " + n + ")",
      answer,
      lesson.call ? input : lesson.suffix,
    ]
      .filter(Boolean)
      .join("\n");
    const r = await evaluate(program);
    last = r.value;
    if (r.error || last !== String(goal)) {
      return {
        ok: false,
        actual: r.error ?? last,
        message: r.error ? advice(r.error) : i ? "constantError" : "needValue",
        input,
        expected: String(goal),
      };
    }
  }
  return { ok: true, actual: last, message: "crystal" };
}
