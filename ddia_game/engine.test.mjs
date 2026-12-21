import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

// Use the same ES2020 target on Node versions without built-in TypeScript.
const { outputFiles } = await build({
  stdin: {
    contents: 'export * from "./engine"; export * from "./lesson";',
    resolveDir: fileURLToPath(new URL("ts/", import.meta.url)),
  },
  bundle: true,
  format: "esm",
  target: "es2020",
  write: false,
});
const engine = await import(
  "data:text/javascript;base64," + Buffer.from(outputFiles[0].contents).toString("base64")
);
const { initial, trace, benchmark, qualifies, freshWorld, advance, deploy, crossing, restore } = engine;
const byPosition = { ...initial, policy: "position" };

test("bilingual index preserves nested and standalone leaves, summaries and sidebars", () => {
  const { entries, terms } = JSON.parse(readFileSync("docs/ddia_game/catalog.json", "utf8"));
  assert.equal(Object.keys(terms).length, 61);
  assert.equal(new Set(entries.map(([n, , key]) => n + "/" + key)).size, entries.length);
  assert.ok(entries.every(([, , id, en, zh]) => id && en && zh));
  const counts = [0, 1, 2, 3, 4].map((level) => entries.filter((row) => row[1] === level).length);
  assert.deepEqual(counts, [14, 63, 153, 237, 31]);
  const topics = entries.filter((row) => row[1] !== 4 && row[3] !== "Summary");
  const leaves = topics.filter((row, i) => (topics[i + 1]?.[1] ?? 0) <= row[1]);
  assert.deepEqual(
    Array.from({ length: 14 }, (_, i) => leaves.filter((row) => row[0] === i + 1).length),
    [12, 15, 19, 21, 18, 30, 12, 46, 27, 23, 18, 38, 37, 9],
  );
  assert.equal(entries.filter((row) => row[3] === "Summary").length, 14);
  assert.deepEqual(
    leaves.filter((row) => row[2] === engine.topic).map((row) => row[0]),
    [6],
  );
});

test("Figure 6-3 reproduces an old snapshot after acknowledgment, even if A catches up in transit", () => {
  const { frames } = trace({ ...initial, lag: 20 });
  const read = frames.find((f) => f.event === "read");
  assert.deepEqual([read.time, read.lsn.C, read.lsn.A], [22, 41, 40]);
  const reply = frames.find((f) => f.event === "stale");
  assert.equal(reply.lsn.A, 41);
  assert.equal(reply.time, 34);
  assert.equal(trace({ ...initial, lag: 20 }, 14).stale, false);
  assert.deepEqual(trace({ ...initial, lag: 20 }).frames, frames);
});

test("position routing chooses A, B or leader from actual replication progress", () => {
  const target = (config, delay) => trace(config, delay).frames.find((f) => f.event === "read").to;
  assert.equal(target(byPosition, 180), "A");
  assert.equal(target(byPosition, 100), "B");
  assert.equal(target(byPosition, 12), "L");
  assert.equal(target({ ...byPosition, second: false }, 100), "L");
  assert.equal(target({ ...byPosition, storm: true }, 180), "B");
  const waiting = { ...initial, policy: "wait" };
  assert.equal(trace({ ...waiting, storm: true }).latency - trace(waiting).latency, 300);
  assert.equal(trace(waiting).stale, false);
});

test("a fixed workload distinguishes safety, tail latency and leader costs", () => {
  const reports = engine.policies.map((policy) => benchmark({ ...initial, policy }));
  assert.deepEqual(reports.map(qualifies), [false, false, false, true]);
  assert.equal(reports[0].failures, 691);
  assert.equal(reports[1].leaderPercent, 100);
  assert.equal(reports[2].p99, 193);
  assert.deepEqual(reports[3], { failures: 0, p99: 84, leaderPercent: 35.2 });
  assert.deepEqual(benchmark(byPosition), reports[3]);
  assert.equal(qualifies(benchmark({ ...byPosition, second: false })), false);
  assert.equal(qualifies(benchmark({ ...initial, policy: "wait", lag: 30 })), true);
});

test("world time freezes in the lab; only a witnessed anomaly and safe deployment repair the dock", () => {
  const world = freshWorld();
  world.voyage = 1;
  world.speed = 5;
  const before = structuredClone(world);
  advance(world, true);
  assert.deepEqual(world, before);
  world.explored = true;
  assert.equal(deploy(world, byPosition), false);
  advance(world, false);
  assert.equal(world.voyage, crossing);
  assert.equal(deploy(world, byPosition), false);
  world.witnessed = true;
  assert.equal(deploy(world, initial), false);
  assert.equal(deploy(world, byPosition), true);
  advance(world, false);
  assert.equal(world.backlog, 2);
  assert.equal(world.mastered, true);
  world.speed = 0;
  const restored = restore(JSON.stringify(world));
  advance(restored, false);
  assert.deepEqual(restored, world);
  for (const broken of [
    { speed: 999 },
    { mastered: false },
    { deployment: { ...initial } },
    { voyage: 0 },
    { backlog: -1 },
    { language: "other" },
  ])
    assert.throws(() => restore(JSON.stringify({ ...world, ...broken })), /Invalid voyage/);
});

test("the guided story separates writes, receipts and reads and tests delayed copies", () => {
  const { stops, canServe } = engine;
  const [send, commit, receipt, read, missed, b, a, storm, rerouted] = stops.map((s) => s.frame);
  assert.deepEqual([send.lsn.L, commit.lsn.L, commit.lsn.C, receipt.lsn.C], [40, 41, 40, 41]);
  assert.deepEqual([read.time, missed.time, b.time, a.time], [22, 34, 84, 164]);
  assert.equal(canServe(read, "A"), false);
  assert.equal(missed.event, "stale");
  assert.equal(canServe(a, "A"), true);
  assert.equal(storm.time, 222);
  assert.equal(canServe(storm, "A"), false);
  assert.equal(canServe(storm, "B"), true);
  assert.deepEqual([rerouted.from, rerouted.event, rerouted.time], ["B", "fresh", 246]);
});

test("each island has bilingual teaching material and its decision has feedback for both routes", () => {
  const resource = (file) => JSON.parse(readFileSync("docs/ddia_game/" + file + ".json", "utf8"));
  const notes = resource("notes"),
    decisions = resource("decisions"),
    labels = resource("labels");
  const { entries } = resource("catalog");
  const bilingual = (pair) => assert.ok(pair?.length === 2 && pair.every((text) => text?.trim()));
  for (const [chapter, level, id, en] of entries) {
    if (level === 0 || (level === 1 && en !== "Summary")) bilingual(notes[id]);
    if (level === 0 && chapter !== 6) {
      const choices = decisions[chapter];
      assert.equal(choices.length, 5);
      choices.forEach(bilingual);
      assert.notDeepEqual(choices[3], choices[4]);
    }
  }
  for (const { text, frame } of engine.stops) {
    bilingual(labels[text]);
    bilingual(labels[engine.explanations[frame.event]]);
  }
});
