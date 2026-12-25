import { tutorialProgress, type TutorialProgress } from "./tutorial";
export type Book = { id: string; title: string; reading: string; exercises: Record<string, string> }[];
export type Notes = Record<string, [string, string, string, string]>;
export type Lang = 0 | 1;
export type Labels = Record<string, [string, string]>;
// Age-10 friendly main quest path across all 5 years.
// Tougher math/CS book exercises stay available under Advanced Challenges without blocking progress.
export const quests = [
  ["1.1", "1.3", "1.5", "1.17", "1.42"],
  ["2.7", "2.17", "2.21", "2.25", "2.67"],
  ["3.1", "3.2", "3.12", "3.38", "3.53"],
  ["4.27", "4.38", "4.42", "4.65"],
  ["5.2", "5.8", "5.20", "5.41"],
];
export const questUnits: Record<string, number> = {
  "1.1": 1,
  "1.3": 1,
  "1.5": 1,
  "1.17": 2,
  "1.42": 3,
  "2.7": 1,
  "2.17": 2,
  "2.21": 2,
  "2.25": 2,
  "2.67": 3,
  "3.1": 1,
  "3.2": 1,
  "3.12": 3,
  "3.38": 4,
  "3.53": 5,
  "4.27": 2,
  "4.38": 3,
  "4.42": 3,
  "4.65": 4,
  "5.2": 1,
  "5.8": 2,
  "5.20": 3,
  "5.41": 5,
};
export const advancedChallenges = [
  "1.10",
  "1.15",
  "1.16",
  "1.18",
  "1.20",
  "1.37",
  "1.40",
  "1.43",
  "2.4",
  "2.27",
  "2.28",
  "2.34",
  "2.36",
  "2.37",
  "2.75",
  "2.77",
  "3.9",
  "3.17",
  "3.18",
  "3.20",
  "3.39",
  "3.54",
  "3.58",
  "3.71",
  "4.6",
  "4.25",
  "4.29",
  "4.40",
  "4.43",
  "5.14",
  "5.26",
  "5.27",
  "5.35",
];
export const path = quests.flat();
export function category(id: string) {
  if (path.includes(id)) return "main";
  if (advancedChallenges.includes(id)) return "advanced";
  return [
    "2.42",
    "2.52",
    "2.97",
    "3.48",
    "3.80",
    "4.44",
    "4.78",
    "4.79",
    "5.19",
    "5.50",
    "5.51",
    "5.52",
  ].includes(id)
    ? "project"
    : "side";
}
export const orderExample = "(define (p)\n  (p))\n(define (test x y)\n  (if (= x 0)\n      0\n      y))\n(test 0 (p))";
// The prompt names the contract. Grading uses actual Scheme calls, not source matching.
type Check = [string, string, string];
export const checks: Record<string, Check> = {
  "1.1": ["(list ...)", "", "(10 12 8 3 6 19 #f 4 16 6 16)"],
  "1.2": ["(/ ... ...)", "", String(-74 / 300)],
  "1.3": [
    "(define (largest a b c)\n  0)",
    "(list (largest 1 3 2) (largest 3 3 1) (largest -4 -2 -1))",
    "(13 18 5)",
  ],
  "1.5": ["(list '... ...)", "", "(loop 0)"],
  "1.10": ["(list ...)", "", "(1024 65536 65536)"],
  "1.15": ["0", "", "5"],
  "1.16": ["(define (power b n)\n  1)", "(list (power 3 0) (power 2 10) (power 5 3))", "(1 1024 125)"],
  "1.17": ["(define (mul a b)\n  0)", "(list (mul 2 0) (mul 4 9) (mul 7 3))", "(0 36 21)"],
  "1.18": ["(define (mul a b)\n  0)", "(list (mul 0 3) (mul 3 0) (mul 9 8) (mul 3 11))", "(0 0 72 33)"],
  "1.20": ["(list ... ...)", "", "(18 4)"],
  "1.21": ["(list ...)", "", "(199 1999 7)"],
  "1.37": ["0", "", "11"],
  "1.40": ["(define (cubic a b c)\n  (lambda (x)\n    0))", "(list ((cubic 1 2 3) 2) ((cubic 0 0 1) 3))", "(19 28)"],
  "1.41": ["(define (double f)\n  f)", "(((double (double double)) (lambda (x) (+ x 1))) 5)", "21"],
  "1.42": [
    "(define (compose f g)\n  (lambda (x)\n    x))",
    "(list ((compose abs (lambda (x) (- x 5))) 2)\n      ((compose (lambda (x) (* x x)) (lambda (x) (+ x 1))) 6))",
    "(3 49)",
  ],
  "1.43": ["(define (repeated f n)\n  f)", "((repeated (lambda (x) (* x x)) 2) 5)", "625"],
  "2.4": ["(define (cdr-proc z)\n  0)", "(cdr-proc (lambda (select) (select 8 12)))", "12"],
  "2.7": [
    "(define (upper-bound x)\n  0)\n(define (lower-bound x)\n  0)",
    "(list (upper-bound (cons 2 9)) (lower-bound (cons -1 2)))",
    "(9 -1)",
  ],
  "2.17": ["(define (last-pair xs)\n  xs)", "(last-pair '(23 72 149 34))", "(34)"],
  "2.18": [
    "(define (reverse xs)\n  xs)",
    "(list (reverse '(1 4 9 16 25)) (reverse '()) (reverse '(a b)))",
    "((25 16 9 4 1) () (b a))",
  ],
  "2.20": [
    "(define (same-parity x . xs)\n  xs)",
    "(list (same-parity 1 2 3 4 5) (same-parity 2 3 4))",
    "((1 3 5) (2 4))",
  ],
  "2.21": ["(define (square-list xs)\n  xs)", "(square-list '(1 2 3 4))", "(1 4 9 16)"],
  "2.25": ["(list ... ... ...)", "", "(7 7 7)"],
  "2.26": ["(list ... ... ...)", "", "((1 2 3 4 5 6) ((1 2 3) 4 5 6) ((1 2 3) (4 5 6)))"],
  "2.27": ["(define (deep-reverse xs)\n  xs)", "(deep-reverse '((1 2) (3 4)))", "((4 3) (2 1))"],
  "2.28": ["(define (fringe tree)\n  tree)", "(fringe '((1 2) (3 (4))))", "(1 2 3 4)"],
  "2.30": ["(define (square-tree tree)\n  tree)", "(square-tree '(1 (2 (3 4)) 5))", "(1 (4 (9 16)) 25)"],
  "2.31": ["(define (tree-map f tree)\n  tree)", "(tree-map abs '(-1 (2 -3) (-4)))", "(1 (2 3) (4))"],
  "2.34": ["0", "", "79"],
  "2.35": ["(define (count-leaves tree)\n  0)", "(list (count-leaves '((1 2) 3)) (count-leaves '()))", "(3 0)"],
  "2.36": [
    "(define (accumulate-n op init seqs)\n  nil)",
    "(accumulate-n + 0 '((1 2 3) (4 5 6) (7 8 9) (10 11 12)))",
    "(22 26 30)",
  ],
  "2.37": [
    "(define (transpose rows)\n  rows)\n(define (matrix-*-vector m v)\n  v)\n(define (matrix-*-matrix m n)\n  m)",
    "(define a '((1 2) (3 4)))\n(list (transpose a) (matrix-*-vector a '(2 1)) (matrix-*-matrix a a))",
    "(((1 3) (2 4)) (4 10) ((7 10) (15 22)))",
  ],
  "2.55": ["'...", "", "quote"],
  "2.61": [
    "(define (adjoin-set x xs)\n  xs)",
    "(list (adjoin-set 4 '(1 3 5)) (adjoin-set 2 '(1 2 3)))",
    "((1 3 4 5) (1 2 3))",
  ],
  "2.67": ["'(...)", "", "(A D A B B C A)"],
  "2.70": ["(list ... ...)", "", "(84 108)"],
  "2.75": [
    "(define (make-from-mag-ang r a)\n  (lambda (op)\n    0))",
    "(define z (make-from-mag-ang 3 0))\n(list (z 'real-part)\n      (z 'imag-part)\n      (z 'magnitude)\n      ((make-from-mag-ang 2 1) 'angle))",
    "(3 0 3 1)",
  ],
  "2.77": ["(list ... ...)", "", "(5 2)"],
  "3.1": [
    "(define (make-accumulator n)\n  (lambda (x)\n    x))",
    "(define a (make-accumulator 5))\n(define b (make-accumulator 1))\n(list (a 10) (b 2) (a 10))",
    "(15 3 25)",
  ],
  "3.2": [
    "(define (make-monitored f)\n  f)",
    "(define s (make-monitored sqrt))\n(list (s 100) (s 'how-many-calls?))",
    "(10 1)",
  ],
  "3.9": ["(list ... ...)", "", "(1 7)"],
  "3.12": ["'((...) (...))", "", "((b) (b c d))"],
  "3.14": ["(list ... ...)", "", "((a) (d c b a))"],
  "3.17": [
    "(define (count-pairs x)\n  0)",
    "(define x (cons 1 2))\n(define y (cons x x))\n(set-cdr! x y)\n(count-pairs y)",
    "2",
  ],
  "3.18": [
    "(define (cycle? xs)\n  #f)",
    "(define x (list 1 2))\n(set-cdr! (cdr x) x)\n(list (cycle? x) (cycle? '(1 2 1)))",
    "(#t #f)",
  ],
  "3.20": ["0", "", "17"],
  "3.38": ["'(...)", "", "(35 40 45 50)"],
  "3.39": ["'(...)", "", "(11 100 101 121)"],
  "3.53": ["'(...)", "", "(1 2 4 8 16)"],
  "3.54": [
    "(define factorials (cons-stream 1 nil))",
    "(stream-car (stream-cdr (stream-cdr (stream-cdr factorials))))",
    "24",
  ],
  "3.58": ["'((...) (...))", "", "((1 4 2 8 5 7) (3 7 5 0 0 0))"],
  "3.71": ["'(...)", "", "(4104 13832 20683 32832 39312)"],
  "4.6": [
    "(define (expand form)\n  form)",
    "(expand '(let ((x 1) (y 2)) (+ x y)))",
    "((lambda (x y) (+ x y)) 1 2)",
  ],
  "4.25": ["(list '... ...)", "", "(loop 120)"],
  "4.27": ["(list ...)", "", "(1 10 2)"],
  "4.29": ["(list ... ...)", "", "(1 2)"],
  "4.38": ["0", "", "5"],
  "4.40": ["(list ... ...)", "", "(3125 120)"],
  "4.42": ["'(...)", "", "(Kitty Joan Betty Mary Ethel)"],
  "4.43": ["(list '... ...)", "", "(Downing 2)"],
  "4.65": ["0", "", "4"],
  "5.2": [
    "(define (machine n)\n  (let loop ((product 1)\n             (counter 1))\n    product))",
    "(list (machine 1) (machine 4) (machine 6))",
    "(1 24 720)",
  ],
  "5.8": ["0", "", "3"],
  "5.14": ["(define (pushes n)\n  0)", "(map pushes '(1 2 5 9))", "(0 2 8 16)"],
  "5.20": ["0", "", "3"],
  "5.26": ["(define (stats n)\n  (list 0 0))", "(map stats '(1 4 10))", "((10 64) (10 169) (10 379))"],
  "5.27": ["(define (stats n)\n  (list 0 0))", "(map stats '(1 4 10))", "((8 16) (23 112) (53 304))"],
  "5.35": ["'(...)", "", "(define (f x) (+ x (g (+ x 2))))"],
  "5.41": [
    "(define (find-variable name env)\n  'not-found)",
    "(define e '((y z) (a b c d e) (x y)))\n(map (lambda (k) (find-variable k e)) '(c x w))",
    "((1 2) (2 0) not-found)",
  ],
};
export function matches(id: string, value: string) {
  return id === "1.2" ? Math.abs(Number(value) + 74 / 300) < 1e-10 : checks[id]?.[2] === value;
}
export interface Save {
  version: 2;
  tips: boolean;
  tutorial: TutorialProgress;
  lang: Lang;
  reader: Lang | 2;
  free: boolean;
  parentMode: boolean;
  music: boolean;
  sfx: boolean;
  read: string[];
  warmups: string[];
  done: string[];
  mastered: string[];
  cleared: number[];
  wins: number[];
  drafts: Record<string, string>;
  inventory: Record<string, string>;
  topic: string;
  depth: number;
}
export function fresh(): Save {
  return {
    version: 2,
    tips: true,
    tutorial: tutorialProgress(),
    lang: 1,
    reader: 1,
    free: false,
    parentMode: false,
    music: true,
    sfx: true,
    read: [],
    warmups: [],
    done: [],
    mastered: [],
    cleared: [],
    wins: [],
    drafts: {},
    inventory: {},
    topic: "1",
    depth: 0,
  };
}
export function restore(raw: unknown, book: Book): Save {
  if (!raw || typeof raw !== "object") throw Error("Invalid save");
  const s = raw as Save & { completed?: string[] };
  if (![1, 2].includes(s.version)) throw Error("Unsupported save");
  const ids = book.map((b) => b.id),
    keys = book.flatMap((b) => Object.keys(b.exercises));
  function valid<T>(input: unknown, allowed: T[]): T[] {
    if (!Array.isArray(input)) throw Error("Invalid list");
    return [...new Set(input.filter((x) => allowed.includes(x)))];
  }
  function warmups(input: unknown): string[] {
    if (input === undefined) return [];
    if (!Array.isArray(input)) throw Error("Invalid list");
    return [...new Set(input.filter((x): x is string => typeof x === "string" && /^[\w.:-]{1,40}$/.test(x)))];
  }
  function programs(data: unknown) {
    if (!data || typeof data !== "object" || Array.isArray(data)) throw Error("Invalid projects");
    return Object.fromEntries(
      Object.entries(data).filter(
        ([k, v]) => /^[\p{L}\p{N} _.-]{1,80}$/u.test(k) && typeof v === "string" && v.length <= 200000,
      ),
    ) as Record<string, string>;
  }
  const years = [1, 2, 3, 4, 5];
  const done = valid(s.done ?? s.completed, keys);
  return {
    version: 2,
    tips: s.tips !== false,
    tutorial: tutorialProgress(s.tutorial),
    done,
    lang: s.lang === 0 ? 0 : 1,
    reader: s.reader === 2 || s.reader === 0 ? s.reader : 1,
    topic: ids.includes(s.topic) ? s.topic : "1",
    free: s.free === true,
    parentMode: s.parentMode === true,
    depth: [0, 1, 2].includes(s.depth) ? s.depth : 0,
    read: valid(s.read ?? [], ids),
    warmups: warmups(s.warmups),
    mastered: valid(
      s.mastered ?? [],
      done.filter((k) => checks[k]),
    ),
    cleared: valid(s.cleared ?? [], years),
    wins: valid(s.wins ?? [], years),
    drafts: programs(s.drafts ?? {}),
    inventory: programs(s.inventory ?? {}),
    music: s.music !== false,
    sfx: s.sfx !== false,
  };
}
export function yearOpen(s: Save, y: number) {
  return (
    s.free ||
    y === 1 ||
    quests
      .slice(0, y - 1)
      .every((group, i) => s.cleared.includes(i + 1) || group.every((k) => s.mastered.includes(k)))
  );
}
export function open(s: Save, section: string) {
  const y = Number(section[0]),
    unit = Number(section.split(".")[1] || 1);
  return (
    s.free ||
    s.cleared.includes(y) ||
    (yearOpen(s, y) &&
      quests[y - 1].filter((k) => (questUnits[k] ?? 1) < unit).every((k) => s.mastered.includes(k)))
  );
}
export type Battle = { hp: number; foe: number; round: number };
export function start(y: number): Battle {
  return { hp: 24, foe: 18 + y * 4, round: 1 };
}
export function turn(b: Battle, y: number, value: string) {
  const mana = Number(value);
  if (!Number.isInteger(mana) || !value || Math.abs(mana) > 12 || !mana) throw Error("Invalid spell");
  const incoming = b.round % 3 === 0 ? 12 : 3 + y;
  const block = Math.min(incoming, Math.max(0, -mana));
  const damage = Math.max(0, mana) + Math.floor(block / 2);
  const foe = Math.max(0, b.foe - damage);
  const hp = foe === 0 ? b.hp : Math.max(0, b.hp + block - incoming);
  return { hp, foe, round: b.round + 1 };
}

// A conceptual checkpoint gives immediate feedback even for proofs and
// projects. It never grades the player's written submission.
export function options(id: string, notes: Notes) {
  const ids = Object.keys(notes).filter((k) => k[0] === id[0]);
  const index = ids.indexOf(id);
  const nearby = [id, ids[(index + 1) % ids.length], ids[(index + 3) % ids.length]];
  const offset = (Number(id[0]) + index * 7) % 3;
  return nearby.slice(offset).concat(nearby.slice(0, offset));
}
