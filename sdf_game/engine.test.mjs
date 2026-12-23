import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { runInNewContext } from "node:vm";
import { build } from "esbuild";

const { outputFiles } = await build({
  stdin: {
    contents:
      'export * from "./engine"; export * from "./scheme"; export * from "./prelude"; export * from "./visualizers";',
    resolveDir: "sdf_game/ts",
  },
  format: "esm",
  bundle: true,
  write: false,
});

const mod = await import(
  "data:text/javascript;base64," + Buffer.from(outputFiles[0].contents).toString("base64")
);
const {
  run,
  chapterPrelude,
  freshSave,
  restoreSave,
  isWingOpen,
  isWingCleared,
  isSectionExercisesOpen,
  computeMetrics,
  errorAdviceKey,
  WING_GATES,
  renderCastleMapSvg,
  renderWingVisualizer,
  defaultVizState,
} = mod;

const readDoc = (name) => readFileSync("docs/sdf_game/" + name, "utf8");
const book = JSON.parse(readDoc("book.json"));
const figures = JSON.parse(readDoc("figures.json"));
const lessons = JSON.parse(readDoc("lessons.json"));
const exercises = JSON.parse(readDoc("exercises.json"));
const warmup = JSON.parse(readDoc("warmup.json"));
const labels = JSON.parse(readDoc("labels.json"));

test("full book coverage: 8 chapters, 2 appendices, 42 sections, 14 figures, 100 book exercises (EN+ZH)", () => {
  assert.equal(book.chapters.length, 10);
  assert.equal(book.sections.length, 42);
  assert.equal(Object.keys(figures).length, 14);
  const bookExIds = book.sections.flatMap((s) => Object.keys(s.exercises));
  assert.equal(bookExIds.length, 100);
  const counts = { "2": 14, "3": 22, "4": 25, "5": 26, "6": 5, "7": 8 };
  const expectedIds = Object.entries(counts).flatMap(([ch, n]) =>
    Array.from({ length: n }, (_, i) => `${ch}.${i + 1}`),
  );
  assert.deepEqual(bookExIds, expectedIds);

  for (const sec of book.sections) {
    assert.ok(sec.textEn.length >= 100 && sec.textZh.length >= 50, sec.id);
    const l = lessons[sec.id];
    assert.ok(l && l.titleEn && l.titleZh && l.summaryEn && l.summaryZh && l.demo, sec.id);
    assert.match(l.titleZh, /\p{Script=Han}/u, sec.id);
    assert.ok(l.micro.choices.length === 3 && l.micro.answer >= 0 && l.micro.answer < 3, sec.id);
    const r = run(chapterPrelude(l.wing) + "\n" + l.demo);
    assert.equal(r.error, undefined, sec.id + " demo error: " + r.error);
  }

  for (const id of expectedIds) {
    const spec = exercises[id];
    assert.ok(spec, "Missing exercise spec " + id);
    assert.ok(spec.kind === "auto" || spec.kind === "design", id);
    assert.ok(spec.titleEn && spec.titleZh && spec.storyEn && spec.storyZh, id);
  }
  const autoBookCount = expectedIds.filter((id) => exercises[id].kind === "auto").length;
  const designBookCount = expectedIds.filter((id) => exercises[id].kind === "design").length;
  assert.equal(autoBookCount, 80);
  assert.equal(designBookCount, 20);
  assert.equal(Object.values(exercises).filter((e) => e.kind === "original").length, 5);
  assert.equal(Object.values(exercises).filter((e) => e.kind === "evolution").length, 6);
});

test("extended Scheme runtime supports curried define, TCO, call/cc, amb, hash tables, regex, layering, and propagators", () => {
  assert.equal(run("(define ((add-k k) x) (+ k x)) ((add-k 7) 5)").value, "12");
  assert.equal(run("(let loop ((n 3000) (acc 0)) (if (= n 0) acc (loop (- n 1) (+ acc 1))))").value, "3000");
  assert.equal(run("(+ 10 (call/cc (lambda (k) (+ 1 (k 32)))))").value, "42");
  assert.equal(
    run(
      chapterPrelude("5") +
        "\n(amb-collect (lambda () (let ((a (amb 1 2 3)) (b (amb 1 2 3))) (require (= (+ a b) 4)) (list a b))))",
    ).value,
    "((1 3) (2 2) (3 1))",
  );
  assert.equal(
    run(
      chapterPrelude("7") +
        "\n(reset-scheduler!) (let ((a (make-cell 'a)) (b (make-cell 'b)) (s (make-cell 's))) (c:+ a b s) (add-content a (make-interval 2 4)) (add-content s (make-interval 10 12)) (run-scheduler!) (content b))",
    ).value,
    "(interval 6 10)",
  );
  assert.equal(errorAdviceKey(run("(+ 1 2").error), "errParen");
  assert.equal(errorAdviceKey(run("(+ unknown 1)").error), "errUnbound");
  assert.equal(errorAdviceKey(run("((lambda (x) x) 1 2)").error), "errArity");
  assert.equal(errorAdviceKey(run("(/ 1 0)").error), "errType");
  assert.equal(errorAdviceKey(run("(let loop () (loop))", 200).error), "errLimit");
});

test("all 91 auto-graded solutions pass and starters fail; all 20 design rubrics and 6 warm-ups verify cleanly", () => {
  for (const w of warmup) {
    assert.equal(run(chapterPrelude("1") + "\n" + w.demo).error, undefined, w.id);
    if (w.cases) {
      for (const [v, n, exp] of w.cases) {
        const rs = run(chapterPrelude("1") + `\n(define ${v} ${n})\n` + w.solution);
        assert.equal(rs.error, undefined, w.id);
        assert.equal(rs.value, exp, w.id);
      }
    } else {
      const rs = run(chapterPrelude("1") + "\n" + w.solution + "\n" + w.test);
      assert.equal(rs.error, undefined, w.id);
      assert.equal(rs.value, w.expected, w.id);
    }
  }

  for (const [id, spec] of Object.entries(exercises)) {
    const pre = chapterPrelude(spec.chapter);
    if (spec.kind === "design") {
      assert.equal(run(pre + "\n" + spec.starter).error, undefined, id);
      assert.equal(spec.rubricEn.length, 3, id);
      assert.equal(spec.rubricZh.length, 3, id);
      assert.ok(spec.discussionEn && spec.discussionZh, id);
    } else {
      const res = run(pre + "\n" + spec.solution + "\n" + spec.test);
      assert.equal(res.error, undefined, id + ": " + res.error);
      assert.equal(res.value, spec.expected, id);
      const startRes = run(pre + "\n" + spec.starter + "\n" + spec.test);
      assert.ok(startRes.error || startRes.value !== spec.expected, id + " starter should not pass");
      assert.ok((spec.hintsEn?.length ?? 0) >= 1 && (spec.hintsZh?.length ?? 0) >= 1, id);
    }
  }
});

test("Story Mode teach-before-exercise gating, Wing unlocks, Free Study toggle, and save round-trip", () => {
  const s = freshSave();
  assert.equal(s.lang, 1); // EN default
  assert.equal(isWingOpen(s, "1"), true);
  assert.equal(isWingOpen(s, "2"), false);
  assert.equal(isWingOpen(s, "A"), true);
  assert.equal(isWingOpen(s, "B"), true);
  assert.equal(isSectionExercisesOpen(s, "2.1"), false);

  s.demosRun.push("2.1");
  assert.equal(isSectionExercisesOpen(s, "2.1"), false);
  s.microsPassed.push("2.1");
  assert.equal(isSectionExercisesOpen(s, "2.1"), true);

  // Completing Wing 1 gates unlocks Wing 2
  assert.equal(isWingCleared(s, "1"), false);
  s.mastered.push(...WING_GATES["1"]);
  assert.equal(isWingCleared(s, "1"), true);
  assert.equal(isWingOpen(s, "2"), true);
  assert.equal(isWingOpen(s, "3"), false);

  // Free Study unlocks everything without mutating mastery
  const freeState = { ...freshSave(), free: true };
  assert.equal(isWingOpen(freeState, "8"), true);
  assert.equal(isSectionExercisesOpen(freeState, "7.5"), true);

  // Save validation & round-trip keeps book exercises vs originals distinct
  s.done.push("2.10", "G1.1", "invalid-id");
  s.mastered.push("2.10"); // design exercise cannot be marked auto-mastered
  const validSecs = new Set(book.sections.map((x) => x.id));
  const restored = restoreSave(JSON.parse(JSON.stringify(s)), validSecs, exercises);
  assert.ok(!restored.mastered.includes("2.10"));
  assert.ok(restored.done.includes("2.10"));
  assert.ok(!restored.done.includes("invalid-id"));
  const m = computeMetrics(restored, book, exercises);
  assert.equal(m.bookTotal, 100);
  assert.equal(m.autoTotal, 80);
  assert.equal(m.originalsTotal, 5);
  assert.equal(m.originalsDone, 2);
  assert.throws(() => restoreSave({ version: 99 }, validSecs, exercises));
});

test("castle map and all 8 wing visualizers render valid SVG", () => {
  const s = freshSave();
  const titles = Object.fromEntries(
    ["1", "2", "3", "4", "5", "6", "7", "8", "A", "B"].map((w) => [w, labels[`wing${w}Name`][1]]),
  );
  const mapSvg = renderCastleMapSvg(s, titles);
  assert.match(mapSvg, /<svg viewBox="0 0 900 470"/);
  assert.match(mapSvg, /data-wing="7"/);

  const viz = defaultVizState();
  for (const w of ["1", "2", "3", "4", "5", "6", "7", "8"]) {
    const html = renderWingVisualizer(w, viz, 1);
    assert.match(html, /<svg viewBox=/, "Wing " + w);
  }
  viz.propB = [9, 11];
  assert.match(renderWingVisualizer("7", viz, 1), /CONTRADICTION/);
});

test("offline service worker caches all core assets and handles scoped root fetch", async () => {
  let installed;
  let cachedFiles = [];
  const handlers = {};
  const self = {
    registration: { scope: "https://example.org/games/sdf_game/" },
    addEventListener: (k, f) => (handlers[k] = f),
    skipWaiting() {},
  };
  const caches = {
    open: async () => ({
      addAll: (xs) => (cachedFiles = xs),
      match: (x) => (cachedFiles.includes(x) ? x : null),
    }),
  };
  runInNewContext(readDoc("sw.js"), { self, caches, URL });
  handlers.install({ waitUntil: (p) => (installed = p) });
  await installed;
  for (const req of [
    "index.html",
    "style.css",
    "app.js",
    "worker.js",
    "book.json",
    "figures.json",
    "lessons.json",
    "exercises.json",
    "warmup.json",
    "labels.json",
    "credits.txt",
  ]) {
    assert.ok(cachedFiles.includes(req), "Missing SW asset: " + req);
  }
  let res;
  handlers.fetch({ request: { url: self.registration.scope }, respondWith: (p) => (res = p) });
  assert.equal(await res, "index.html");
});

test("code files contain English only (no CJK characters in source code)", () => {
  const codeFiles = [
    "sdf_game/build.mjs",
    "sdf_game/sw.js",
    "sdf_game/engine.test.mjs",
    "sdf_game/import-book.py",
    "docs/sdf_game/index.html",
    "docs/sdf_game/style.css",
    ...readdirSync("sdf_game/ts").map((f) => join("sdf_game/ts", f)),
  ];
  for (const file of codeFiles) {
    const content = readFileSync(file, "utf8");
    assert.doesNotMatch(content, /\p{Script=Han}/u, "Found Han character in code file: " + file);
  }
});
