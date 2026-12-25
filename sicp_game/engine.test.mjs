import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { build } from "esbuild";

const { outputFiles } = await build({
  stdin: {
    contents:
      'export * from "./engine"; export * from "./scheme"; export * from "./projects"; export * from "./reader"; export * from "./tutorial"; export * from "./helper"; export * from "./diagrams"; export * from "./kids"; export * from "./media"; export * from "./badges";',
    resolveDir: "sicp_game/ts",
  },
  format: "esm",
  bundle: true,
  write: false,
});
const {
  attempt,
  advice,
  nextLantern,
  placement,
  options,
  chineseText,
  projects,
  run,
  sameSchemeSource,
  orderExample,
  quests,
  questUnits,
  checks,
  matches,
  open,
  fresh,
  restore,
  turn,
  start,
  checkBrackets,
  diagnoseFailure,
  renderDiagram,
  resolveGuide,
  resolveHint,
  bgmThemes,
  themeForYear,
  islandTorches,
  wizardRank,
  computeBadges,
  earnedBadgeIds,
  renderBadgeSvg,
} = await import("data:text/javascript;base64," + Buffer.from(outputFiles[0].contents).toString("base64"));
const read = (name) => readFileSync("docs/sicp_game/" + name, "utf8");
const [book, lessons, exercises, solutions, kidsData] = [
  "book",
  "lessons",
  "exercises",
  "solutions",
  "kids",
].map((name) => JSON.parse(read(name + ".json")));

test("the five book trees are complete, bilingual and executable, including the standalone heading", () => {
  const ids = book.map((b) => b.id);
  assert.deepEqual(
    [1, 2, 3, 4].map((n) => ids.filter((id) => id.split(".").length === n).length),
    [5, 22, 94, 8],
  );
  assert.equal(new Set(ids).size, 129);
  const keys = book.flatMap((b) => Object.keys(b.exercises));
  assert.deepEqual(
    keys,
    [46, 97, 82, 79, 52].flatMap((count, i) =>
      Array.from({ length: count }, (_, j) => i + 1 + "." + (j + 1)),
    ),
  );
  assert.deepEqual(Object.keys(exercises).sort(), [...keys].sort());
  assert.match(book.find((b) => b.id === "2.2.3").exercises["2.37"], /matrices/);
  for (const b of book) {
    if (b.id.includes(".")) assert.ok(ids.includes(b.id.slice(0, b.id.lastIndexOf("."))));
    assert.ok(b.title && b.reading);
    const [title, zh, en, demo] = lessons[b.id];
    assert.ok(title && zh && en && demo, b.id);
    const r = run(demo);
    assert.equal(r.error, undefined, b.id + " " + r.error);
    for (const [key, prompt] of Object.entries(b.exercises)) {
      assert.ok(prompt && exercises[key].length === 4 && exercises[key].every((v) => v.trim()), key);
    }
  }
});
test("teaching snippets preserve readable Scheme line breaks and indentation", () => {
  const tutorial = JSON.parse(read("tutorial.json"));
  assert.equal(lessons["1.2.1"][3],
    "(define (fact n)\n  (if (= n 0)\n      1\n      (* n (fact (- n 1)))))\n(fact 5)");
  assert.equal(lessons["5.1"][3].split("\n").length, 6);
  assert.equal(tutorial[3].demo, "(define (boost x)\n  (+ x 2))\n(boost 5)");
  assert.equal(tutorial[5].solution, "(if (= n 0)\n    7\n    (/ 12 n))");
  assert.equal(checks["2.7"][0],
    "(define (upper-bound x)\n  0)\n(define (lower-bound x)\n  0)");
  assert.match(orderExample, /\(define \(test x y\)\n  \(if \(= x 0\)\n      0\n      y\)\)/);
  assert.match(solutions["3.1"], /\(lambda \(x\)\n    \(set! n .*\)\n    n\)/);

  const snippets = [
    ...Object.values(lessons).map((note) => note[3]),
    ...Object.values(solutions),
    ...Object.values(checks).flatMap(([starter, calls]) => [starter, calls]),
    ...tutorial.flatMap((lesson) => [lesson.demo, lesson.practice, lesson.starter, lesson.solution, lesson.setup ?? ""]),
  ];
  // Function definitions at the start of a line have their bodies on an
  // indented next line, including internal definitions.
  for (const source of snippets) {
    for (const [, indent, rest, nextIndent] of source.matchAll(/^( *)\(define \([^()\n]*\)([^\n]*)\n( *)/gm)) {
      assert.equal(rest, "", source);
      assert.equal(nextIndent, indent + "  ", source);
    }
    // A top-level list starts on its own line (a quote prefix is allowed).
    let depth = 0;
    for (const match of source.matchAll(/"(?:\\.|[^"\\])*"|[()]/g)) {
      if (match[0] === "(") {
        if (depth === 0) {
          const before = source.slice(source.lastIndexOf("\n", match.index - 1) + 1, match.index);
          assert.match(before, /^ *'*$/, source);
        }
        depth++;
      } else if (match[0] === ")") depth--;
    }
  }
});
test("lesson credit accepts whitespace-only changes to the saved example", () => {
  const compact = "(define (fact n) (if (= n 0) 1 (* n (fact (- n 1))))) (fact 5)";
  assert.ok(sameSchemeSource(compact, lessons["1.2.1"][3]));
  assert.ok(sameSchemeSource("  (+ 1 2)  ", "(+\n  1 2)"));
  assert.ok(!sameSchemeSource("(list a b)", "(list ab)"));
  assert.ok(!sameSchemeSource('(display "a b")', '(display "ab")'));
  assert.ok(!sameSchemeSource("; comment\n(+ 1 2)", "; comment (+ 1 2)"));
  assert.ok(!sameSchemeSource(compact.replace("(fact 5)", "(fact 6)"), lessons["1.2.1"][3]));
});
test("age-10 main quests are checked, reachable in sequence, and unlock each next year cleanly", () => {
  const state = fresh();
  for (const [i, group] of quests.entries()) {
    const yearNum = i + 1;
    for (const key of group) {
      const id = book.find((b) => b.exercises[key]).id;
      assert.ok(checks[key] && open(state, id), key);
      const unit = Number(id.split(".")[1] || 1);
      assert.equal(questUnits[key], unit, key);
      state.done.push(key);
      state.mastered.push(key);
    }
    if (yearNum < 5) {
      assert.equal(open(state, String(yearNum + 1) + ".1"), true, "unlock year " + (yearNum + 1));
    }
  }
  const locked = fresh();
  assert.equal(open(locked, "1.1.6"), true);
  assert.equal(open(locked, "1.2.4"), false);
  assert.equal(open(locked, "2.1.1"), false);
  assert.equal(open({ ...fresh(), cleared: [1] }, "2.1.1"), true);
  assert.equal(open({ ...fresh(), free: true }, "5.5.7"), true);
});
test("every checked exercise accepts its reference program, with the displayed test and step budget", () => {
  assert.deepEqual(Object.keys(checks).sort(), Object.keys(solutions).sort());
  for (const [id, [, expression]] of Object.entries(checks)) {
    const result = run(solutions[id] + "\n" + expression);
    assert.equal(result.error, undefined, id + " " + result.error);
    assert.ok(matches(id, result.value), id + " " + result.value);
    assert.ok(!matches(id, "#f"));
  }
});
test("evaluation order, tail calls, delayed streams, mutation and diagnostics", () => {
  const eager = run(orderExample, false, 80);
  assert.equal(eager.error, "Step limit");
  assert.ok(eager.frames.filter((f) => f.startsWith("(p)")).length > 10);
  assert.equal(run(orderExample, true).value, "0");
  assert.equal(run("(let loop ((n 4000)) (if (= n 0) 1 (loop (- n 1))))").value, "1");
  assert.equal(run("(define p (cons 1 2)) (set-cdr! p p) (car (cdr p))").value, "1");
  assert.equal(
    run(
      "(define n 0) (define s (cons-stream 1 (begin (set! n (+ n 1)) n))) (list n (stream-cdr s) (stream-cdr s) n)",
    ).value,
    "(0 1 1 1)",
  );
  assert.match(run("(+ foo 2)").error, /Unbound/);
  assert.ok(run("(+ 2").error);
  assert.equal(run("(if #f (/ 1 0) 3)").value, "3");
});
test("save migration preserves projects while keeping self-reviews separate from verified mastery", () => {
  const save = restore(
    {
      version: 1,
      completed: ["1.5", "1.5", "5.52", "invalid"],
      mastered: ["5.52", "1.5", "3.1"],
      inventory: { spark: "(+ 1 2)" },
      drafts: { "q5.52": "draft" },
    },
    book,
  );
  assert.deepEqual(save.mastered, ["1.5"]);
  assert.deepEqual(save.done, ["1.5", "5.52"]);
  assert.equal(save.drafts["q5.52"], "draft");
  assert.equal(save.inventory.spark, "(+ 1 2)");
  assert.deepEqual(restore(JSON.parse(JSON.stringify(save)), book), save);
  assert.throws(() => restore({ version: 3 }, book));
  assert.throws(() => restore({ version: 2, done: "all" }, book));
});
test("all guardians can be defeated by reflecting a heavy strike, invalid spells cost no turn", () => {
  for (let year = 1; year <= 5; year++) {
    let b = start(year);
    assert.throws(() => turn(b, year, "99"));
    for (const spell of ["12", "12", "-12", "12"]) {
      if (!b.foe) break;
      b = turn(b, year, spell);
    }
    assert.equal(b.foe, 0);
    assert.ok(b.hp > 0);
  }
});
test("offline build caches both programs, the entire library and the scoped start page", async () => {
  let installed, files;
  const handlers = {};
  const self = {
    registration: { scope: "https://example.org/games/sicp_game/" },
    addEventListener: (k, f) => (handlers[k] = f),
    skipWaiting() {},
  };
  const caches = {
    open: async () => ({ addAll: (xs) => (files = xs), match: (x) => (files.includes(x) ? x : null) }),
  };
  runInNewContext(read("sw.js"), { self, caches, URL });
  handlers.install({ waitUntil: (p) => (installed = p) });
  await installed;
  for (const f of [
    "app.js",
    "worker.js",
    "lessons.json",
    "book.json",
    "solutions.json",
    "exercises.json",
    "kit.json",
    "professor.svg",
    "tutorial.json",
    "kids.json",
    "labels.json",
    "academy.svg",
    "zh.json",
  ])
    assert.ok(files.includes(f));
  let response;
  handlers.fetch({ request: { url: self.registration.scope }, respondWith: (p) => (response = p) });
  assert.equal(await response, "index.html");
  handlers.fetch({
    request: { url: "https://other.example/api" },
    respondWith: () => assert.fail("out of scope"),
  });
});

test("the book's evaluator, register machine and compiler run as editable projects", () => {
  const p = projects(book);
  assert.equal(run(p.evaluator).value, "81");
  assert.equal(run(p.machine).value, "7");
  const output = run(p.compiler);
  assert.equal(output.error, undefined);
  assert.match(output.value, /make-compiled-procedure/);
  assert.match(output.value, /apply-primitive-procedure/);
});
test("independent reading preferences and bilingual original text survive a save", () => {
  const state = fresh();
  assert.equal(state.lang, 1);
  assert.equal(state.reader, 1);
  state.reader = 0;
  const restored = restore(state, book);
  assert.equal(restored.lang, 1);
  assert.equal(restored.reader, 0);
  const data = JSON.parse(read("zh.json"));
  for (const [collection, keys] of [
    [data.chapters, Object.keys(lessons)],
    [data.exercises, Object.keys(exercises)],
  ]) {
    assert.deepEqual(Object.keys(collection).sort(), keys.sort());
    for (const text of Object.values(collection)) {
      assert.match(text, /\p{Script=Han}/u);
      for (const [, name] of text.matchAll(/\[\[(.*?)\]\]/g))
        assert.ok(data.figures[name]?.startsWith("/9j/"), name);
    }
  }
  assert.match(
    chineseText(data, "1.5", true, (x) => x),
    /\(define \(test x y\)/,
  );
  assert.match(
    chineseText(data, "1.2", true, (x) => x),
    /<img src="data:image\/jpeg/,
  );
  assert.match(
    chineseText(data, "1.1.1", false, (x) => x),
    /486/,
  );
});
test("every main quest has a localized hint and open tasks have distinct approach checks", () => {
  const labels = JSON.parse(read("labels.json"));
  for (const key of quests.flat()) assert.ok(labels["tip" + key].every((t) => t.length > 10));
  for (const key of Object.keys(exercises)) {
    if (checks[key]) continue;
    const choices = options(key, exercises);
    assert.ok(choices.includes(key));
    for (const lang of [2, 3]) assert.equal(new Set(choices.map((id) => exercises[id][lang])).size, 3, key);
  }
});
const tutorial = JSON.parse(read("tutorial.json"));
const evaluate = async (source) => run(source);
test("each introductory lesson has a unique prediction and practice result, then tests real code on multiple inputs", async () => {
  assert.equal(tutorial.length, 8);
  for (const [i, lesson] of tutorial.entries()) {
    for (const field of ["intro", "why", "explain", "prompt", "hint"]) {
      assert.match(lesson[field][0], /\p{Script=Han}/u);
      assert.match(lesson[field][1], /[A-Za-z]/);
    }
    for (const [stage, choices] of [lesson.predict, lesson.options].entries()) {
      const results = await Promise.all(choices.map((value) => attempt(lesson, stage, value, evaluate)));
      assert.equal(results.filter((result) => result.ok).length, 1, "Lesson " + (i + 1) + ", stage " + stage);
    }
    assert.ok(lesson.cases.length >= 2);
    assert.equal((await attempt(lesson, 2, lesson.solution, evaluate)).ok, true, lesson.solution);
    assert.equal((await attempt(lesson, 2, lesson.starter, evaluate)).ok, false);
  }
});
test("intro guidance distinguishes output, syntax, argument and name mistakes", async () => {
  const check = (source) => attempt(tutorial[0], 2, source, evaluate);
  assert.equal((await check("(3 * n)")).message, "callError");
  assert.equal((await check("(* n 3")).message, "parenError");
  assert.equal((await check("(* count 3)")).message, "definition");
  assert.equal((await check("(* _ 3)")).message, "gapError");
  assert.equal((await check("12")).message, "constantError");
  assert.equal((await check("(+ n n n)")).ok, true);
  assert.equal(advice(run("(define (f x) x) (f)").error), "arityError");
});
test("lantern progress resumes unfinished lessons independently of book grades and supports earlier saves", () => {
  const old = fresh();
  delete old.tutorial;
  const state = restore(old, book);
  assert.deepEqual(state.tutorial.levels, Array(8).fill(0));
  state.tutorial.current = 7;
  state.tutorial.levels.fill(3);
  state.tutorial.levels[3] = 2;
  state.drafts["lantern.3"] = "(define (square x) (* x x))";
  const resumed = restore(JSON.parse(JSON.stringify(state)), book);
  assert.equal(nextLantern(resumed.tutorial), 3);
  assert.equal(resumed.drafts["lantern.3"], state.drafts["lantern.3"]);
  assert.deepEqual(resumed.mastered, []);
  resumed.tutorial.levels.fill(3);
  assert.equal(nextLantern(resumed.tutorial), -1);
  const bad = restore({ ...old, tutorial: { current: 19, levels: [-1, 4, "3"] } }, book);
  assert.deepEqual(bad.tutorial, fresh().tutorial);
  assert.ok(placement.every((i) => tutorial[i]));
});
test("kids.json has complete bilingual story guides, valid SVG diagrams, and 4-step hints for ALL 69 checked exercises", () => {
  const labels = JSON.parse(read("labels.json"));
  assert.ok(Object.keys(kidsData.guides).length >= 22);
  for (const [id, g] of Object.entries(kidsData.guides)) {
    assert.ok(g.cards.length >= 1, id);
    assert.match(renderDiagram(g.diagram, 1), /<svg[\s\S]*<\/svg>/);
    assert.match(renderDiagram(g.diagram, 0), /<svg[\s\S]*<\/svg>/);
    for (const c of g.cards) {
      assert.match(c.title[0], /\p{Script=Han}/u, id);
      assert.match(c.title[1], /[A-Za-z]/, id);
      if (c.diagram) assert.match(renderDiagram(c.diagram, 1), /<svg/);
    }
    for (const w of g.warmups) {
      assert.ok(w.options.includes(w.answer), id + " warmup answer missing");
      assert.equal(new Set(w.options).size, w.options.length, id + " duplicate warmup option");
    }
  }
  // 100% of ALL 69 checked exercises across all 5 years must have bespoke 4-step hints.
  for (const key of Object.keys(checks)) {
    const h = kidsData.hints[key];
    assert.ok(h, "Missing bespoke 4-step hint for " + key);
    for (const field of ["story", "steps", "skeletonNote", "walkthrough"]) {
      assert.match(h[field][0], /\p{Script=Han}/u, key + "." + field);
      assert.match(h[field][1], /[A-Za-z]/, key + "." + field);
    }
    assert.ok(h.skeleton.trim().length > 0, key + ".skeleton");
    assert.ok(Array.isArray(h.chips) && h.chips.length >= 1, key + ".chips");
    if (h.guideId) assert.ok(kidsData.guides[h.guideId], key + " unknown guideId " + h.guideId);
  }
  // Fallback 4-step hints work cleanly even for open exercises outside checks.
  const fallback = resolveHint(kidsData, "1.4", "1.1.6", lessons, exercises, labels);
  assert.ok(fallback.story[1] && fallback.steps[1] && fallback.skeleton && fallback.walkthrough[1]);
  assert.equal(resolveGuide(kidsData, "2.2.1", "2.21").diagram, "bead-train");
  assert.equal(resolveGuide(kidsData, "3.3.1", "3.12").diagram, "pointer-glue");
  assert.equal(resolveGuide(kidsData, "4.2.2", "4.27").diagram, "lazy-sleep");
  assert.equal(resolveGuide(kidsData, "5.5.6", "5.41").diagram, "locker-frames");
});
test("Bracket Doctor, Error Doctor, and parentMode/warmups save migration work accurately", () => {
  assert.equal(checkBrackets("(+ 1 (* 2 3))", 1).ok, true);
  assert.equal(checkBrackets("(+ 1 (* 2 3)", 1).missingClose, 1);
  assert.equal(checkBrackets("(+ 1 2))", 1).extraClose, 1);
  assert.equal(checkBrackets('; ) ignored\n(display "(")', 1).ok, true);

  const unbound = diagnoseFailure({ error: "Unbound name: sqr", source: "(sqr 4)" }, 1);
  assert.match(unbound.title, /sqr/);
  const procErr = diagnoseFailure({ error: "Expected a procedure", source: "(2 + 3)" }, 0);
  assert.match(procErr.title, /动作/);
  const mismatch = diagnoseFailure({ actual: "6", expected: "9", input: "(square 3)" }, 1);
  assert.match(mismatch.body, /6/);
  assert.match(mismatch.body, /9/);

  const freshSave = fresh();
  assert.equal(freshSave.parentMode, false);
  assert.deepEqual(freshSave.warmups, []);
  const migrated = restore({ ...freshSave, parentMode: true, warmups: ["1:0", "2.2.1:1"] }, book);
  assert.equal(migrated.parentMode, true);
  assert.deepEqual(migrated.warmups, ["1:0", "2.2.1:1"]);
});
test("all five chapters have distinct, calm age-10 storybook BGM themes with unique instruments", () => {
  assert.equal(bgmThemes.length, 5);
  const names = new Set();
  const leads = new Set();
  const accs = new Set();
  for (let y = 1; y <= 5; y++) {
    const theme = themeForYear(y);
    assert.equal(theme.year, y);
    assert.ok(theme.bpm >= 76 && theme.bpm <= 90, theme.name);
    assert.match(theme.label[0], /\p{Script=Han}/u, theme.name);
    assert.match(theme.label[1], /[A-Za-z]/, theme.name);
    assert.equal(theme.chords.length, 8, theme.name);
    assert.equal(theme.bass.length, 8, theme.name);
    assert.equal(theme.arpOrder.length, 8, theme.name);
    assert.equal(theme.melody.length, 64, theme.name);
    assert.equal(theme.counter.length, 64, theme.name);
    assert.ok(theme.melody.filter((n) => n === 0).length >= 20, theme.name + " needs calm breathing rests");
    assert.ok(theme.melody.filter((n) => n > 0).length >= 20, theme.name + " needs melodic notes");
    names.add(theme.name);
    leads.add(theme.lead);
    accs.add(theme.accompaniment);
  }
  assert.equal(names.size, 5);
  assert.equal(leads.size, 5);
  assert.equal(accs.size, 5);
  assert.equal(themeForYear(0).year, 1);
  assert.equal(themeForYear(99).year, 5);
});
test("magic badges, island torches, wizard rank progression, and SVG emblems work end-to-end", () => {
  const s = fresh();
  assert.deepEqual(islandTorches(s), [false, false, false, false, false]);
  assert.equal(wizardRank(s).level, 1);
  assert.deepEqual(earnedBadgeIds(s), []);

  // Light first lantern & finish 3 warm-ups & save a spell & win a duel
  s.tutorial.levels[0] = 3;
  s.warmups.push("1:0", "1:1", "2:0");
  s.inventory.spark = "(+ 1 2)";
  s.wins.push(1);
  const mid = earnedBadgeIds(s);
  assert.ok(mid.includes("first-lantern"));
  assert.ok(mid.includes("warmup-hero"));
  assert.ok(mid.includes("spell-inventor"));
  assert.ok(mid.includes("first-duel"));
  assert.ok(wizardRank(s).level >= 2);

  // Master all quests across all 5 years + all 8 lanterns + all 5 duels -> all 12 badges & Grand Wizard
  s.tutorial.levels.fill(3);
  s.mastered = quests.flat();
  s.wins = [1, 2, 3, 4, 5];
  assert.deepEqual(islandTorches(s), [true, true, true, true, true]);
  assert.equal(wizardRank(s).level, 6);
  const all = computeBadges(s);
  assert.equal(all.length, 12);
  assert.equal(all.filter((b) => b.earned).length, 12);
  for (const b of all) {
    assert.match(renderBadgeSvg(b, 1), /<svg[\s\S]*<\/svg>/);
    assert.match(renderBadgeSvg(b, 0), /<svg[\s\S]*<\/svg>/);
  }
});
