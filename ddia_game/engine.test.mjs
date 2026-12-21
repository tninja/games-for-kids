import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

// Use the same ES2020 target on Node versions without built-in TypeScript.
const { outputFiles } = await build({
  stdin: {
    contents: 'export * from "./engine"; export * from "./lesson"; export * from "./ch1"; export * from "./ch2";',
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
const {
  initial,
  trace,
  benchmark,
  qualifies,
  freshWorld,
  advance,
  deploy,
  crossing,
  restore,
  startVoyage,
  isDockedAt,
  markExplored,
  recordCheckpoint,
  deployCh1,
  completeCh1Synthesis,
  ch1LeafTopics,
  missionTopics,
  ch1Sidebar,
  ch1Summary,
  topicToWorkbench,
  initialAnalytics,
  initialCloud,
  initialDistributed,
  initialCompliance,
  simulateAnalytics,
  qualifiesAnalytics,
  simulateCloud,
  qualifiesCloud,
  simulateDistributed,
  qualifiesDistributed,
  inheritedStores,
  simulateCompliance,
  qualifiesCompliance,
  runTradeFair,
  ch1Capacity,
  ch2LeafTopics,
  ch2MissionTopics,
  ch2Sidebars,
  ch2Summary,
  topicToCh2Tab,
  initialTimelines,
  initialPerformance,
  initialReliability,
  initialScalability,
  initialMaintainability,
  simulateTimelines,
  qualifiesTimelines,
  simulatePerformance,
  qualifiesPerformance,
  simulateReliability,
  qualifiesReliability,
  simulateScalability,
  qualifiesScalability,
  simulateMaintainability,
  qualifiesMaintainability,
  runMarketDay,
  deployCh2,
  completeCh2Synthesis,
  ch2Capacity,
  isChapterFinished,
  finishedChapters,
} = engine;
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
  // Every Chapter 1 leaf topic maps cleanly to the Chapter 1 workbench.
  const ch1Leaves = leaves.filter((row) => row[0] === 1).map((row) => row[2]);
  assert.deepEqual(new Set(ch1Leaves), new Set(ch1LeafTopics));
  assert.equal(ch1Leaves.length, 12);
  for (const id of ch1Leaves) assert.ok(topicToWorkbench(id));
  assert.equal(topicToWorkbench(ch1Sidebar), "analytics");
  assert.equal(topicToWorkbench(ch1Summary), "synthesis");
  // Every Chapter 2 leaf topic (15 total), sidebar (4), and summary maps cleanly.
  const ch2Leaves = leaves.filter((row) => row[0] === 2).map((row) => row[2]);
  assert.deepEqual(new Set(ch2Leaves), new Set(ch2LeafTopics));
  assert.equal(ch2Leaves.length, 15);
  for (const id of ch2Leaves) assert.ok(topicToCh2Tab(id));
  for (const sb of ch2Sidebars) assert.ok(topicToCh2Tab(sb));
  assert.equal(topicToCh2Tab(ch2Summary), "synthesis");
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

test("Chapter 1 deterministic simulators model trade-offs, counter-examples, and M1-M3 to M4 lineage", () => {
  // Mission 1: OLTP contention vs Warehouse batch ETL vs Data Lake + Stream
  const aOltp = simulateAnalytics(initialAnalytics);
  const aWh = simulateAnalytics({ mode: "warehouse", cache: false, mlNeed: true });
  const aLake = simulateAnalytics({ mode: "lake_stream", cache: true, mlNeed: true });
  assert.deepEqual(aLake, simulateAnalytics({ mode: "lake_stream", cache: true, mlNeed: true }));
  assert.ok(aOltp.checkoutP99 >= 80);
  assert.equal(qualifiesAnalytics(initialAnalytics, aOltp), false);
  assert.ok(aWh.checkoutP99 < 80 && aWh.reportLagMin === 60 && !aWh.mlReady);
  assert.equal(qualifiesAnalytics({ mode: "warehouse", cache: false, mlNeed: true }, aWh), false);
  assert.equal(qualifiesAnalytics({ mode: "lake_stream", cache: true, mlNeed: true }, aLake), true);

  // Mission 2: Self-hosting is cheaper on steady load; cloud-native + FinOps wins spiky peaks
  const cSteadySelf = simulateCloud({ hosting: "self_hosted", workload: "steady", finops: false, outage: false });
  const cSteadyCloud = simulateCloud({ hosting: "cloud_native", workload: "steady", finops: true, outage: false });
  assert.ok(cSteadySelf.monthlyCostK < cSteadyCloud.monthlyCostK);
  const cSpikyNoGuard = simulateCloud({ hosting: "cloud_native", workload: "spiky", finops: false, outage: false });
  assert.ok(cSpikyNoGuard.quotaBreaches > 0 || cSpikyNoGuard.monthlyCostK > 24);
  const cSpikyGood = { hosting: "cloud_native", workload: "spiky", finops: true, outage: true };
  assert.equal(qualifiesCloud(cSpikyGood), true);
  assert.equal(simulateCloud(cSpikyGood).lockInRisk, "high");

  // Mission 3: Single-node beats microservices for 1 small crew; 5 guilds need isolated microservices + tracing
  const dOneSingle = simulateDistributed({ topology: "single_node", teams: 1, tracing: false, netFault: false });
  const dOneMicro = simulateDistributed({ topology: "isolated_micro", teams: 1, tracing: true, netFault: false });
  assert.ok(dOneSingle.requestP99 < dOneMicro.requestP99 && dOneSingle.teamDelivery > dOneMicro.teamDelivery);
  const dShared = { topology: "shared_db_micro", teams: 5, tracing: true, netFault: false };
  assert.equal(qualifiesDistributed(dShared), false);
  const dNoTrace = { topology: "isolated_micro", teams: 5, tracing: false, netFault: true };
  assert.equal(qualifiesDistributed(dNoTrace), false);
  const dGood = { topology: "isolated_micro", teams: 5, tracing: true, netFault: true };
  assert.equal(qualifiesDistributed(dGood), true);

  // Mission 4: Inherits derived stores from M1-M3 and enforces data minimization + end-to-end erasure
  const deployments = {
    analytics: { mode: "lake_stream", cache: true, mlNeed: true },
    cloud: cSpikyGood,
    distributed: dGood,
    compliance: null,
  };
  const stores = inheritedStores(deployments);
  for (const s of ["primary_ledger", "immutable_wal", "read_cache", "data_warehouse", "data_lake", "ml_model", "cloud_snapshots", "service_logs"]) {
    assert.ok(stores.includes(s), "Missing inherited store: " + s);
  }
  const gPrimary = simulateCompliance(initialCompliance, deployments);
  assert.ok(gPrimary.erasureCoverage < 50);
  const gTomb = simulateCompliance({ collection: "minimal", erasure: "tombstone_compact", retentionDays: 365 }, deployments);
  assert.ok(gTomb.erasureCoverage > gPrimary.erasureCoverage && gTomb.erasureCoverage < 100);
  const gGood = { collection: "minimal", erasure: "crypto_shred", retentionDays: 90 };
  assert.equal(qualifiesCompliance(gGood, deployments), true);

  // Synthesis Trade Fair tests all four deployed subsystems together
  assert.equal(runTradeFair(deployments).passed, false);
  assert.equal(runTradeFair({ ...deployments, compliance: gGood }).passed, true);
});

test("Chapter 2 deterministic simulators model fan-out, tail latency, reliability, 10x scaling, and maintainability", () => {
  // M1: Timelines
  assert.equal(qualifiesTimelines(initialTimelines), false);
  const tPure = simulateTimelines({ mode: "fanout_write", pushOnline: true, celebSpike: true });
  assert.ok(tPure.writeFanoutK > 10000 && tPure.celebDelaySec > 10);
  const tGood = { mode: "hybrid_celeb", pushOnline: true, celebSpike: true };
  assert.equal(qualifiesTimelines(tGood), true);
  assert.deepEqual(simulateTimelines(tGood), simulateTimelines(tGood));

  // M2: Performance, tail amplification & metastable failure
  const pStorm = simulatePerformance(initialPerformance);
  assert.equal(pStorm.recovered, false);
  assert.ok(pStorm.p99Ms > pStorm.meanMs);
  const pGood = { guard: "hedged_backoff", backendCalls: 5, clientMeasure: true, overloadSpike: true };
  assert.equal(qualifiesPerformance(pGood), true);

  // M3: Reliability & fault tolerance
  assert.equal(qualifiesReliability(initialReliability), false);
  const rSingleAz = simulateReliability({ redundancy: "single_az_raid", chaosDrills: true, gradualRollback: true, azOutage: true });
  assert.equal(rSingleAz.spofCount, 1);
  const rGood = { redundancy: "multi_az_roll", chaosDrills: true, gradualRollback: true, azOutage: true };
  assert.equal(qualifiesReliability(rGood), true);

  // M4: Scalability counter-example at 1x vs shared-nothing at 10x
  const s1Mem = simulateScalability({ arch: "shared_memory", loadX: 1, decoupleQueues: false });
  const s1Out = simulateScalability({ arch: "shared_nothing", loadX: 1, decoupleQueues: true });
  assert.ok(s1Mem.costPerUnit < s1Out.costPerUnit && s1Mem.linearEfficiencyPct > s1Out.linearEfficiencyPct);
  const sGood = { arch: "shared_nothing", loadX: 10, decoupleQueues: true };
  assert.equal(qualifiesScalability(sGood), true);

  // M5: Maintainability
  assert.equal(qualifiesMaintainability(initialMaintainability), false);
  const mGood = { style: "clean_modular", observability: true, reversibleDeploy: true };
  assert.equal(qualifiesMaintainability(mGood), true);

  // Synthesis Market Day drill
  const deps = { timelines: tGood, performance: pGood, reliability: rGood, scalability: sGood, maintainability: null };
  assert.equal(runMarketDay(deps).passed, false);
  assert.equal(runMarketDay({ ...deps, maintainability: mGood }).passed, true);
});

test("world time freezes in lab; dual-island sailing, Ch1 & Ch6 deployment, and v1-to-v2 save migration work", () => {
  const world = freshWorld();
  assert.equal(world.version, 2);
  assert.equal(world.location, 1);
  assert.equal(isDockedAt(world, 1), true);

  // Clock freeze in lab
  world.speed = 5;
  const beforeLab = structuredClone(world);
  advance(world, true);
  assert.deepEqual(world, beforeLab);

  // Chapter 1 requires concept checkpoints before deploying
  const aGood = { mode: "lake_stream", cache: true, mlNeed: true };
  assert.equal(deployCh1(world, { mission: "analytics", config: aGood }), false);
  assert.equal(recordCheckpoint(world, "cp_backend", 0), false);
  assert.equal(recordCheckpoint(world, "cp_backend", 1), true);
  assert.equal(recordCheckpoint(world, "cp_derived", 0), true);
  assert.equal(deployCh1(world, { mission: "analytics", config: aGood }), true);
  assert.equal(world.masteredTopics.length, 4);
  assert.equal(ch1Capacity(world), 2);

  // Complete remaining Chapter 1 missions and Trade Fair synthesis
  recordCheckpoint(world, "cp_cloud_when", 0);
  recordCheckpoint(world, "cp_storage_compute", 1);
  assert.equal(
    deployCh1(world, { mission: "cloud", config: { hosting: "cloud_native", workload: "spiky", finops: true, outage: false } }),
    true,
  );
  recordCheckpoint(world, "cp_single_fast", 1);
  recordCheckpoint(world, "cp_hpc_cloud", 0);
  assert.equal(
    deployCh1(world, { mission: "distributed", config: { topology: "isolated_micro", teams: 5, tracing: true, netFault: false } }),
    true,
  );
  recordCheckpoint(world, "cp_erasure_hard", 1);
  recordCheckpoint(world, "cp_minimization", 0);
  assert.equal(
    deployCh1(world, { mission: "compliance", config: { collection: "minimal", erasure: "crypto_shred", retentionDays: 90 } }),
    true,
  );
  // Preface and Chapter 6 interactive checkpoints also validate and persist
  assert.equal(recordCheckpoint(world, "cp_pref_search", 0), false);
  assert.equal(recordCheckpoint(world, "cp_pref_search", 1), true);
  assert.equal(recordCheckpoint(world, "cp_ch6_async", 1), false);
  assert.equal(recordCheckpoint(world, "cp_ch6_async", 0), true);
  assert.equal(recordCheckpoint(world, "cp_ch6_storm", 1), true);
  assert.equal(world.masteredTopics.length, 12);
  assert.equal(completeCh1Synthesis(world), true);
  assert.equal(ch1Capacity(world), 6);
  assert.equal(isChapterFinished(world, 1), true);
  assert.deepEqual(finishedChapters(world), [1]);

  // Sail from Island 1 to Island 2 and complete Chapter 2 (15 leaf topics)
  assert.equal(startVoyage(world, 2), true);
  advance(world, false);
  assert.equal(isDockedAt(world, 2), true);
  assert.equal(deployCh2(world, { mission: "timelines", config: { mode: "hybrid_celeb", pushOnline: true, celebSpike: true } }), false);
  for (const [cpId, ans] of Object.entries(engine.ch2CheckpointAnswers)) {
    assert.equal(recordCheckpoint(world, cpId, ans), true);
  }
  assert.equal(deployCh2(world, { mission: "timelines", config: { mode: "hybrid_celeb", pushOnline: true, celebSpike: true } }), true);
  assert.equal(deployCh2(world, { mission: "performance", config: { guard: "hedged_backoff", backendCalls: 5, clientMeasure: true, overloadSpike: true } }), true);
  assert.equal(deployCh2(world, { mission: "reliability", config: { redundancy: "multi_az_roll", chaosDrills: true, gradualRollback: true, azOutage: true } }), true);
  assert.equal(deployCh2(world, { mission: "scalability", config: { arch: "shared_nothing", loadX: 10, decoupleQueues: true } }), true);
  assert.equal(deployCh2(world, { mission: "maintainability", config: { style: "clean_modular", observability: true, reversibleDeploy: true } }), true);
  assert.equal(completeCh2Synthesis(world), true);
  assert.equal(ch2Capacity(world), 7);
  assert.equal(world.masteredTopics.length, 27);
  assert.deepEqual(finishedChapters(world), [1, 2]);

  // Sail from Island 2 to Island 6 and complete Chapter 6
  assert.equal(startVoyage(world, 6), true);
  assert.equal(deploy(world, byPosition), false);
  advance(world, false);
  assert.equal(isDockedAt(world, 6), true);
  assert.equal(deploy(world, byPosition), false);
  markExplored(world, [engine.topic]);
  world.witnessed = true;
  assert.equal(deploy(world, initial), false);
  assert.equal(deploy(world, byPosition), true);
  assert.equal(world.masteredTopics.length, 28);
  assert.deepEqual(finishedChapters(world), [1, 2, 6]);

  // Round-trip v2 save & reject tampered v2 saves
  world.speed = 0;
  const restored = restore(JSON.stringify(world));
  advance(restored, false);
  assert.deepEqual(restored, world);
  for (const broken of [
    { speed: 999 },
    { masteredTopics: [] },
    { deployment: { ...initial } },
    { voyage: 0 },
    { backlog: -1 },
    { language: "other" },
    { ch1Checkpoints: [] },
  ])
    assert.throws(() => restore(JSON.stringify({ ...world, ...broken })), /Invalid voyage/);

  // Backwards-compatible v1 -> v2 migration
  const v1Save = {
    version: 1,
    language: "en",
    seconds: 42,
    speed: 2,
    voyage: crossing,
    backlog: 4,
    delivered: 30,
    explored: true,
    witnessed: true,
    mastered: true,
    deployment: byPosition,
  };
  const migrated = restore(JSON.stringify(v1Save));
  assert.equal(migrated.version, 2);
  assert.equal(migrated.location, 6);
  assert.equal(migrated.language, "en");
  assert.deepEqual(migrated.masteredTopics, [engine.topic]);
  assert.deepEqual(migrated.deployment, byPosition);
  assert.throws(() => restore(JSON.stringify({ ...v1Save, mastered: false })), /Invalid voyage/);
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

test("each island and Chapter 1 workbench asset has complete bilingual teaching material", () => {
  const resource = (file) => JSON.parse(readFileSync("docs/ddia_game/" + file + ".json", "utf8"));
  const notes = resource("notes"),
    decisions = resource("decisions"),
    labels = resource("labels"),
    ch1 = resource("ch1"),
    ch2 = resource("ch2");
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
  for (const [id, cp] of Object.entries(ch1.checkpoints)) {
    assert.equal(cp.length, 10, "Checkpoint must have 5 EN/ZH pairs: " + id);
    cp.forEach((s) => assert.ok(typeof s === "string" && s.trim()));
    assert.ok(id in engine.checkpointAnswers, "Missing answer key for checkpoint: " + id);
  }
  for (const ch of Object.keys(decisions)) {
    assert.ok(Number(ch) in engine.decisionAnswers, "Missing recommended answer for island decision: " + ch);
  }
  for (const [k, pair] of Object.entries(ch1.diagrams)) {
    bilingual(pair);
    assert.ok(k);
  }
  for (const m of Object.keys(missionTopics)) {
    bilingual(ch1.tabs[m]);
    bilingual(ch1.missions[m].title);
    bilingual(ch1.missions[m].brief);
  }
  bilingual(ch1.preface.title);
  bilingual(ch1.preface.guideTitle);
  for (const [id, cp] of Object.entries(ch2.checkpoints)) {
    assert.equal(cp.length, 10, "Ch2 checkpoint must have 5 EN/ZH pairs: " + id);
    cp.forEach((s) => assert.ok(typeof s === "string" && s.trim()));
    assert.ok(id in engine.allCheckpointAnswers, "Missing answer key for Ch2 checkpoint: " + id);
  }
  for (const [k, pair] of Object.entries(ch2.diagrams)) {
    bilingual(pair);
    assert.ok(k);
  }
  for (const m of Object.keys(ch2MissionTopics)) {
    bilingual(ch2.tabs[m]);
    bilingual(ch2.missions[m].title);
    bilingual(ch2.missions[m].brief);
  }
});
