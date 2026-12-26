import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

// Use the same ES2020 target on Node versions without built-in TypeScript.
const { outputFiles } = await build({
  stdin: {
    contents:
      'export * from "./engine"; export * from "./lesson"; export * from "./ch1"; export * from "./ch2"; export * from "./ch3"; export * from "./ch4"; export * from "./ch5"; export * from "./ch6"; export * from "./ch7"; export * from "./ch8"; export * from "./ch9"; export * from "./ch10"; export * from "./ch11"; export * from "./ch12"; export * from "./ch13"; export * from "./ch14"; export * from "./review"; export * from "./dashboard"; export * from "./exam"; export * from "./lessons"; export * from "./diagrams"; export * from "./references"; export * from "./handbook"; export * from "./animlabs"; export * from "./achievements"; export * from "./audio"; export * from "./harbor_stories"; export * from "./replication_challenges"; export * from "./checkpoints"; export * from "./discovery"; export * from "./chapter_challenges"; export * from "./treasure"; export * from "./treasure_state"; export * from "./expeditions";',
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
  ch3LeafTopics,
  ch3MissionTopics,
  ch3Sidebars,
  ch3Summary,
  topicToCh3Tab,
  initialRelDoc,
  initialLocality,
  initialGraph,
  initialEventSourcing,
  initialDataFrames,
  simulateRelDoc,
  qualifiesRelDoc,
  simulateLocality,
  qualifiesLocality,
  simulateGraph,
  qualifiesGraph,
  simulateEventSourcing,
  qualifiesEventSourcing,
  simulateDataFrames,
  qualifiesDataFrames,
  runRegistryShowcase,
  deployCh3,
  completeCh3Synthesis,
  ch3Capacity,
  ch4LeafTopics,
  ch4MissionTopics,
  ch4Sidebars,
  ch4Summary,
  topicToCh4Tab,
  initialLsm,
  initialBtree,
  initialSecondary,
  initialColumnOlap,
  initialSearchVector,
  simulateLsm,
  qualifiesLsm,
  simulateBtree,
  qualifiesBtree,
  simulateSecondary,
  qualifiesSecondary,
  simulateColumnOlap,
  qualifiesColumnOlap,
  simulateSearchVector,
  qualifiesSearchVector,
  runStorageAudit,
  deployCh4,
  completeCh4Synthesis,
  ch4Capacity,
  ch5LeafTopics,
  ch5MissionTopics,
  ch5Summary,
  topicToCh5Tab,
  initialFormatsJson,
  initialProtobufAvro,
  initialDataflowDb,
  initialServicesRpc,
  initialWorkflowsEvents,
  simulateFormatsJson,
  qualifiesFormatsJson,
  simulateProtobufAvro,
  qualifiesProtobufAvro,
  simulateDataflowDb,
  qualifiesDataflowDb,
  simulateServicesRpc,
  qualifiesServicesRpc,
  simulateWorkflowsEvents,
  qualifiesWorkflowsEvents,
  runCodecAudit,
  deployCh5,
  completeCh5Synthesis,
  ch6ExtraLeafTopics,
  ch6MissionTopics,
  ch6Sidebars,
  ch6Summary,
  topicToCh6Tab,
  initialLeaderOps,
  initialLagGuarantees,
  initialMultiLeader,
  initialLeaderless,
  simulateLeaderOps,
  qualifiesLeaderOps,
  simulateLagGuarantees,
  qualifiesLagGuarantees,
  simulateMultiLeader,
  qualifiesMultiLeader,
  simulateLeaderless,
  qualifiesLeaderless,
  runReplicationAudit,
  deployCh6Extra,
  completeCh6Synthesis,
  ch7LeafTopics,
  ch7MissionTopics,
  ch7Sidebars,
  ch7Summary,
  topicToCh7Tab,
  initialRangeTenant,
  initialHashRebalance,
  initialRouting,
  initialSecondaryIdx,
  qualifiesRangeTenant,
  qualifiesHashRebalance,
  qualifiesRouting,
  qualifiesSecondaryIdx,
  runShardingAudit,
  deployCh7,
  completeCh7Synthesis,
  ch8LeafTopics,
  ch8MissionTopics,
  ch8Sidebars,
  ch8Summary,
  topicToCh8Tab,
  initialAcidReadSnap,
  initialLostUpdate,
  initialWriteSkew,
  initialSerializable,
  initialDistributedTx,
  qualifiesAcidReadSnap,
  qualifiesLostUpdate,
  qualifiesWriteSkew,
  qualifiesSerializable,
  qualifiesDistributedTx,
  runTransactionAudit,
  deployCh8,
  completeCh8Synthesis,
  ch9LeafTopics,
  ch9MissionTopics,
  ch9Sidebars,
  ch9Summary,
  topicToCh9Tab,
  initialUnreliableNet,
  initialClocksPauses,
  initialQuorumFencing,
  initialByzantineModels,
  initialFormalDst,
  qualifiesUnreliableNet,
  qualifiesClocksPauses,
  qualifiesQuorumFencing,
  qualifiesByzantineModels,
  qualifiesFormalDst,
  runFaultAudit,
  deployCh9,
  completeCh9Synthesis,
  ch10LeafTopics,
  ch10MissionTopics,
  ch10Sidebars,
  ch10Summary,
  topicToCh10Tab,
  initialLinearizability,
  initialLogicalClocks,
  initialConsensusFaces,
  initialConsensusPractice,
  initialCoordination,
  qualifiesLinearizability,
  qualifiesLogicalClocks,
  qualifiesConsensusFaces,
  qualifiesConsensusPractice,
  qualifiesCoordination,
  runConsensusAudit,
  deployCh10,
  completeCh10Synthesis,
  ch11LeafTopics,
  ch11MissionTopics,
  ch11Sidebars,
  ch11Summary,
  topicToCh11Tab,
  initialUnixStorage,
  initialOrchestration,
  initialDataflowShuffle,
  initialBatchServing,
  qualifiesUnixStorage,
  qualifiesOrchestration,
  qualifiesDataflowShuffle,
  qualifiesBatchServing,
  runBatchAudit,
  deployCh11,
  completeCh11Synthesis,
  ch12LeafTopics,
  ch12MissionTopics,
  ch12Sidebars,
  ch12Summary,
  topicToCh12Tab,
  initialMessagingLogs,
  initialCdcImmutability,
  initialStreamUsesTime,
  initialStreamJoins,
  initialStreamFaults,
  qualifiesMessagingLogs,
  qualifiesCdcImmutability,
  qualifiesStreamUsesTime,
  qualifiesStreamJoins,
  qualifiesStreamFaults,
  runStreamAudit,
  deployCh12,
  completeCh12Synthesis,
  ch13LeafTopics,
  ch13MissionTopics,
  ch13Sidebars,
  ch13Summary,
  topicToCh13Tab,
  initialIntegrationUnify,
  initialUnbundlingDataflow,
  initialObservingState,
  initialE2eConstraints,
  initialTrustVerify,
  qualifiesIntegrationUnify,
  qualifiesUnbundlingDataflow,
  qualifiesObservingState,
  qualifiesE2eConstraints,
  qualifiesTrustVerify,
  runPhilosophyAudit,
  deployCh13,
  completeCh13Synthesis,
  ch14LeafTopics,
  ch14MissionTopics,
  ch14Summary,
  topicToCh14Tab,
  initialPredictiveEthics,
  initialPrivacySurveillance,
  initialToxicAssets,
  qualifiesPredictiveEthics,
  qualifiesPrivacySurveillance,
  qualifiesToxicAssets,
  runEthicsAudit,
  deployCh14,
  completeCh14Synthesis,
  chapterLearningStats,
  takeTurn,
  isChapterFinished,
  finishedChapters,
  isIslandScouted,
  recordIslandDecision,
  recordReviewAnswer,
  allReviewCards,
  filterReviewCards,
  computeLearningSummary,
  buildMarkdownReport,
  generateExamQuestionIds,
  gradeExam,
  addExamMistakesToNotebook,
  simulateDistributedTx,
  simulateConsensusFaces,
  simulateDataflowShuffle,
  chapterPrimers,
  missionLessons,
  lessonsForChapter,
  lessonKeyForCheckpoint,
  renderMissionLessonHtml,
  renderInlineLessonCardHtml,
  markLessonRead,
  resetReadLessons,
  highlightLessonPoint,
  clearLessonPointHint,
  getLessonPointHint,
  missionDiagrams,
  checkpointPointMap,
  renderMissionDiagramHtml,
  pointIndexForCheckpoint,
  allReferenceConcepts,
  missionReferenceKeys,
  termReferenceKeys,
  referencesForMission,
  referenceForTerm,
  renderMissionReferencesHtml,
  renderTermReferenceLinkHtml,
  setHandbookPart,
  setHandbookChapter,
  setHandbookQuery,
  resetHandbookState,
  buildFullHandbookMarkdown,
  renderHandbookHtml,
  ANIM_LAB_IDS,
  ANIM_LAB_ROUTES,
  isAnimLab,
  getAnimLabState,
  stepAnimLab,
  resetAnimLab,
  setAnimLabMode,
  resetAllAnimLabs,
  renderAnimLabHtml,
  computeAchievements,
  renderAchievementsHtml,
  TRACKS,
  TRACK_AUDIO_URLS,
  getAudioEngine,
  midiToHz,
  audioSceneFor,
  bgmGainFor,
  getBgmLevel,
  cycleBgmLevel,
  setBgmLevel,
  isBgmEnabled,
  isSfxEnabled,
  toggleBgm,
  toggleSfx,
  setAudioScene,
  getAudioScene,
  playSfx,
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
  // Every Chapter 3 leaf topic (19 total), sidebar (2), and summary maps cleanly.
  const ch3Leaves = leaves.filter((row) => row[0] === 3).map((row) => row[2]);
  assert.deepEqual(new Set(ch3Leaves), new Set(ch3LeafTopics));
  assert.equal(ch3Leaves.length, 19);
  for (const id of ch3Leaves) assert.ok(topicToCh3Tab(id));
  for (const sb of ch3Sidebars) assert.ok(topicToCh3Tab(sb));
  assert.equal(topicToCh3Tab(ch3Summary), "synthesis");
  // Every Chapter 4 leaf topic (21 total), sidebar (2), and summary maps cleanly.
  const ch4Leaves = leaves.filter((row) => row[0] === 4).map((row) => row[2]);
  assert.deepEqual(new Set(ch4Leaves), new Set(ch4LeafTopics));
  assert.equal(ch4Leaves.length, 21);
  for (const id of ch4Leaves) assert.ok(topicToCh4Tab(id));
  for (const sb of ch4Sidebars) assert.ok(topicToCh4Tab(sb));
  assert.equal(topicToCh4Tab(ch4Summary), "synthesis");
  // Every Chapter 5 leaf topic (18 total) and summary maps cleanly.
  const ch5Leaves = leaves.filter((row) => row[0] === 5).map((row) => row[2]);
  assert.deepEqual(new Set(ch5Leaves), new Set(ch5LeafTopics));
  assert.equal(ch5Leaves.length, 18);
  for (const id of ch5Leaves) assert.ok(topicToCh5Tab(id));
  assert.equal(topicToCh5Tab(ch5Summary), "synthesis");
  // Every Chapter 6 leaf topic (30 total), sidebar (4), and summary maps cleanly.
  const ch6Leaves = leaves.filter((row) => row[0] === 6).map((row) => row[2]);
  assert.deepEqual(new Set(ch6Leaves), new Set([engine.topic, ...ch6ExtraLeafTopics]));
  assert.equal(ch6Leaves.length, 30);
  for (const id of ch6Leaves) assert.ok(topicToCh6Tab(id));
  for (const sb of ch6Sidebars) assert.ok(topicToCh6Tab(sb));
  assert.equal(topicToCh6Tab(ch6Summary), "synthesis");
  // Every Chapter 7 leaf topic (12 total), sidebar (2), and summary maps cleanly.
  const ch7Leaves = leaves.filter((row) => row[0] === 7).map((row) => row[2]);
  assert.deepEqual(new Set(ch7Leaves), new Set(ch7LeafTopics));
  assert.equal(ch7Leaves.length, 12);
  for (const id of ch7Leaves) assert.ok(topicToCh7Tab(id));
  for (const sb of ch7Sidebars) assert.ok(topicToCh7Tab(sb));
  assert.equal(topicToCh7Tab(ch7Summary), "synthesis");
  // Every Chapter 8 leaf topic (46 total), sidebar (1), and summary maps cleanly.
  const ch8Leaves = leaves.filter((row) => row[0] === 8).map((row) => row[2]);
  assert.deepEqual(new Set(ch8Leaves), new Set(ch8LeafTopics));
  assert.equal(ch8Leaves.length, 46);
  for (const id of ch8Leaves) assert.ok(topicToCh8Tab(id));
  for (const sb of ch8Sidebars) assert.ok(topicToCh8Tab(sb));
  assert.equal(topicToCh8Tab(ch8Summary), "synthesis");
  // Every Chapter 9 leaf topic (27 total), sidebar (4), and summary maps cleanly.
  const ch9Leaves = leaves.filter((row) => row[0] === 9).map((row) => row[2]);
  assert.deepEqual(new Set(ch9Leaves), new Set(ch9LeafTopics));
  assert.equal(ch9Leaves.length, 27);
  for (const id of ch9Leaves) assert.ok(topicToCh9Tab(id));
  for (const sb of ch9Sidebars) assert.ok(topicToCh9Tab(sb));
  assert.equal(topicToCh9Tab(ch9Summary), "synthesis");
  // Every Chapter 10 leaf topic (23 total), sidebar (5), and summary maps cleanly.
  const ch10Leaves = leaves.filter((row) => row[0] === 10).map((row) => row[2]);
  assert.deepEqual(new Set(ch10Leaves), new Set(ch10LeafTopics));
  assert.equal(ch10Leaves.length, 23);
  for (const id of ch10Leaves) assert.ok(topicToCh10Tab(id));
  for (const sb of ch10Sidebars) assert.ok(topicToCh10Tab(sb));
  assert.equal(topicToCh10Tab(ch10Summary), "synthesis");
  // Every Chapter 11 leaf topic (18 total), sidebar (3), and summary maps cleanly.
  const ch11Leaves = leaves.filter((row) => row[0] === 11).map((row) => row[2]);
  assert.deepEqual(new Set(ch11Leaves), new Set(ch11LeafTopics));
  assert.equal(ch11Leaves.length, 18);
  for (const id of ch11Leaves) assert.ok(topicToCh11Tab(id));
  for (const sb of ch11Sidebars) assert.ok(topicToCh11Tab(sb));
  assert.equal(topicToCh11Tab(ch11Summary), "synthesis");
  // Every Chapter 12 leaf topic (38 total), sidebar (2), and summary maps cleanly.
  const ch12Leaves = leaves.filter((row) => row[0] === 12).map((row) => row[2]);
  assert.deepEqual(new Set(ch12Leaves), new Set(ch12LeafTopics));
  assert.equal(ch12Leaves.length, 38);
  for (const id of ch12Leaves) assert.ok(topicToCh12Tab(id));
  for (const sb of ch12Sidebars) assert.ok(topicToCh12Tab(sb));
  assert.equal(topicToCh12Tab(ch12Summary), "synthesis");
  // Every Chapter 13 leaf topic (37 total), sidebar (1), and summary maps cleanly.
  const ch13Leaves = leaves.filter((row) => row[0] === 13).map((row) => row[2]);
  assert.deepEqual(new Set(ch13Leaves), new Set(ch13LeafTopics));
  assert.equal(ch13Leaves.length, 37);
  for (const id of ch13Leaves) assert.ok(topicToCh13Tab(id));
  for (const sb of ch13Sidebars) assert.ok(topicToCh13Tab(sb));
  assert.equal(topicToCh13Tab(ch13Summary), "synthesis");
  // Every Chapter 14 leaf topic (9 total) and summary maps cleanly.
  const ch14Leaves = leaves.filter((row) => row[0] === 14).map((row) => row[2]);
  assert.deepEqual(new Set(ch14Leaves), new Set(ch14LeafTopics));
  assert.equal(ch14Leaves.length, 9);
  for (const id of ch14Leaves) assert.ok(topicToCh14Tab(id));
  assert.equal(topicToCh14Tab(ch14Summary), "synthesis");
  assert.equal(engine.playableLeafTopics.length, 325);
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

test("exploration waits for a witnessed stale read and alternative benchmark, unless the player chooses study first", () => {
  const reveal = engine.shouldRevealReplicationLesson;
  assert.equal(reveal(false, false, false, false), false);
  assert.equal(reveal(true, false, false, false), false);
  assert.equal(reveal(false, true, false, false), false);
  assert.equal(reveal(true, true, false, false), true);
  assert.equal(reveal(false, false, true, false), true);
  assert.equal(reveal(true, false, false, true), true);
});

test("fixed replication scenarios teach different optimal policies and report the actual failed constraints", () => {
  const { replicationScenarios, evaluateReplicationScenario, renderReplicationChallenges } = engine;
  const expected = { small: ["wait"], storm: ["position"], display: ["near"] };
  for (const id of Object.keys(replicationScenarios)) {
    const trials = engine.policies.map(policy => [policy, evaluateReplicationScenario(id, policy)]);
    assert.deepEqual(trials.filter(([, x]) => x.passed).map(([policy]) => policy), expected[id]);
    for (const [policy, result] of trials) {
      assert.deepEqual(result.report, benchmark({ ...replicationScenarios[id].workload, policy }));
      assert.deepEqual(evaluateReplicationScenario(id, policy), result);
    }
  }
  assert.equal(evaluateReplicationScenario("storm", "wait").checks.latency, false);
  assert.equal(evaluateReplicationScenario("small", "primary").checks.leader, false);
  assert.equal(evaluateReplicationScenario("storm", "near").checks.freshness, false);
  const empty = renderReplicationChallenges("small", {}, true, p => p);
  assert.match(empty, /小渔港/);
  assert.doesNotMatch(empty, /<tbody>/);
  const trials = { small: { near: evaluateReplicationScenario("small", "near").report } };
  const reportHtml = renderReplicationChallenges("small", trials, false, p => p);
  assert.match(reportHtml, /<tbody>/);
  assert.match(reportHtml, /182 ✗/);
  assert.doesNotMatch(renderReplicationChallenges("storm", trials, true, p => p), /<tbody>/);
});

test("four-option replication cards render and grade every choice without changing legacy two-option cards", () => {
  const w = freshWorld();
  const ids = engine.ch6Checkpoints;
  for (const id of ids) {
    const card = allReviewCards.find(c => c.id === id);
    assert.deepEqual(engine.checkpointChoices(card.cp), [0, 1, 2, 3]);
    for (const zh of [false, true]) for (const i of engine.checkpointChoices(card.cp)) {
      assert.ok(engine.checkpointOption(card.cp, i, zh));
      assert.ok(engine.checkpointFeedback(card.cp, i, zh));
    }
    const right = engine.allCheckpointAnswers[id];
    const wrong = (right + 1) % 4;
    assert.equal(engine.answerReviewCard(w, id, wrong), false);
    assert.ok(w.missedCheckpoints.includes(id));
    assert.equal(engine.answerReviewCard(w, id, right), true);
    assert.ok(!w.missedCheckpoints.includes(id));
    assert.equal(engine.gradeExam([id], { [id]: right }).correct, 1);
    assert.equal(engine.gradeExam([id], { [id]: wrong }).correct, 0);
  }
  const old = allReviewCards.find(c => c.id === "cp_backend");
  assert.deepEqual(engine.checkpointChoices(old.cp), [0, 1]);
  assert.equal(engine.checkpointOption(old.cp, 1, true), old.cp[5]);
  assert.equal(engine.checkpointFeedback(old.cp, 1, true), old.cp[9]);
  const oldMisses = [...w.missedCheckpoints];
  assert.equal(engine.answerReviewCard(w, old.id, 3), false);
  assert.deepEqual(w.missedCheckpoints, oldMisses);
  engine.resetReviewState(w);
  engine.setReviewChapter(6, w);
  engine.jumpToReviewCard(ids[0]);
  for (const zh of [false, true]) {
    const markup = engine.renderReviewHtml(w, zh, () => "");
    assert.match(markup, new RegExp("revAns-" + ids[0] + "-3"));
  }
  engine.answerReviewCard(w, ids[0], 3);
  assert.match(engine.renderReviewHtml(w, false, () => ""), /Nearest-replica routing in this model/);
  // Find a deterministic part-II exam containing a four-option card.
  let testedExam = false;
  for (let seed = 0; seed < 10; seed++) {
    engine.startMockExam("part2", seed);
    const markup = engine.renderExamHtml(w, false, () => "");
    const found = ids.find(id => markup.includes("examAns-" + id + "-3"));
    if (!found) continue;
    engine.answerExamQuestion(found, 3);
    engine.submitMockExam();
    assert.match(engine.renderExamHtml(w, false, () => ""), /exam-summary/);
    testedExam = true;
    break;
  }
  assert.ok(testedExam, "Seeded exam must exercise a four-option card");
  engine.resetReviewState(w);
  engine.resetExamState();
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

test("Chapter 3 deterministic simulators model relational/doc hybrid, locality, graphs, event sourcing, and ML matrices", () => {
  // M1: Relational vs Document & Normalization (1:N vs M:N + Star Schema)
  const r1N = simulateRelDoc({ mode: "pure_doc_embed", starWarehouse: false, manyToManyLoad: false });
  assert.ok(r1N.readP99 < 30 && r1N.dupDriftErrors === 0);
  assert.equal(qualifiesRelDoc(initialRelDoc), false);
  const rShred = simulateRelDoc({ mode: "pure_norm_shred", starWarehouse: true, manyToManyLoad: true });
  assert.ok(rShred.readP99 >= 60);
  const rGood = { mode: "hybrid_rel_json", starWarehouse: true, manyToManyLoad: true };
  assert.equal(qualifiesRelDoc(rGood), true);
  assert.deepEqual(simulateRelDoc(rGood), simulateRelDoc(rGood));

  // M2: Schema Flexibility & Document Locality
  assert.equal(qualifiesLocality(initialLocality), false);
  const lShred = simulateLocality({ layout: "shred_multi_seek", schemaPolicy: "schema_on_read_lazy", heterogeneousFeeds: true });
  assert.ok(lShred.readSeeks > 2);
  const lGood = { layout: "hybrid_compact_json", schemaPolicy: "schema_on_read_lazy", heterogeneousFeeds: true };
  assert.equal(qualifiesLocality(lGood), true);

  // M3: Graphs & GraphQL
  assert.equal(qualifiesGraph(initialGraph), false);
  const gPre = simulateGraph({ engine: "precomputed_trips", graphqlApi: true, variableHops: true });
  assert.ok(gPre.invalidationCost > 100);
  const gGood = { engine: "property_graph_cypher", graphqlApi: true, variableHops: true };
  assert.equal(qualifiesGraph(gGood), true);

  // M4: Event Sourcing & CQRS
  assert.equal(qualifiesEventSourcing(initialEventSourcing), false);
  const eNonDet = simulateEventSourcing({ pattern: "event_log_nondet", guardSideEffects: true, cryptoShredPii: true });
  assert.ok(eNonDet.replayMatchPct < 100);
  const eGood = { pattern: "es_cqrs_det", guardSideEffects: true, cryptoShredPii: true };
  assert.equal(qualifiesEventSourcing(eGood), true);

  // M5: DataFrames & Sparse Matrices
  assert.equal(qualifiesDataFrames(initialDataFrames), false);
  const dGood = { mode: "df_sparse_matrix", numericEncoding: true, sparseFeatures: true };
  assert.equal(qualifiesDataFrames(dGood), true);

  // Synthesis Registry Showcase
  const deps = {
    relational_doc: rGood,
    locality_schema: lGood,
    graphs: gGood,
    event_sourcing: eGood,
    dataframes: null,
  };
  assert.equal(runRegistryShowcase(deps).passed, false);
  assert.equal(runRegistryShowcase({ ...deps, dataframes: dGood }).passed, true);
});

test("Chapter 4 deterministic simulators model LSM/Bloom, B-Tree/WAL, covering/RAM, column/SIMD, and BM25/HNSW", () => {
  // M1: LSM-Tree & Bloom filter
  assert.equal(qualifiesLsm(initialLsm), false);
  const lNoBloom = simulateLsm({ layout: "sstable_leveled", bloomFilter: false, missingKeyBurst: true });
  assert.ok(lNoBloom.missingReadP99 >= 25);
  const lGood = { layout: "sstable_leveled", bloomFilter: true, missingKeyBurst: true };
  assert.equal(qualifiesLsm(lGood), true);
  assert.deepEqual(simulateLsm(lGood), simulateLsm(lGood));

  // M2: B-Tree vs LSM-Tree + crash safety
  assert.equal(qualifiesBtree(initialBtree), false);
  const bLsm = simulateBtree({ mode: "lsm_heavy_compaction", readHeavyMix: true, crashDrill: true });
  assert.ok(bLsm.writeAmpX < 3 && !bLsm.tailPredictable);
  const bGood = { mode: "btree_wal_cow", readHeavyMix: true, crashDrill: true };
  assert.equal(qualifiesBtree(bGood), true);

  // M3: Secondary / Covering index + In-Memory durability
  assert.equal(qualifiesSecondary(initialSecondary), false);
  const sCluster = simulateSecondary({ mode: "clustered_full_copy", hotDashboardQuery: true, persistWal: true });
  assert.ok(sCluster.writeOverheadX > 2);
  const sGood = { mode: "covering_plus_mem", hotDashboardQuery: true, persistWal: true };
  assert.equal(qualifiesSecondary(sGood), true);

  // M4: Column-Oriented Storage, RLE Compression & Vectorized SIMD
  assert.equal(qualifiesColumnOlap(initialColumnOlap), false);
  const cRow = simulateColumnOlap(initialColumnOlap);
  const cGood = { mode: "cloud_col_sorted_vec", materializedCube: true, wideTableScan: true };
  const cGoodRep = simulateColumnOlap(cGood);
  assert.ok(cRow.scannedGb > 30 && cGoodRep.scannedGb <= 1.5 && cGoodRep.dashboardMs < 25);
  assert.equal(qualifiesColumnOlap(cGood), true);

  // M5: Full-Text BM25 + HNSW Vector ANN + Hybrid Reranking
  assert.equal(qualifiesSearchVector(initialSearchVector), false);
  const vInv = simulateSearchVector({ mode: "inverted_only", semanticQueries: true, rerankHybrid: false });
  assert.ok(vInv.semanticRecallPct < 60);
  const vGood = { mode: "hybrid_bm25_hnsw", semanticQueries: true, rerankHybrid: true };
  assert.equal(qualifiesSearchVector(vGood), true);

  // Synthesis Engine Audit
  const deps = {
    lsm_log: lGood,
    btree_compare: bGood,
    secondary_mem: sGood,
    column_olap: cGood,
    search_vector: null,
  };
  assert.equal(runStorageAudit(deps).passed, false);
  assert.equal(runStorageAudit({ ...deps, search_vector: vGood }).passed, true);
});

test("Chapter 5 & Chapter 6 deterministic simulators validate encoding evolution and full replication pillars", () => {
  // Chapter 5: 5 missions + Codec Audit
  assert.equal(qualifiesFormatsJson(initialFormatsJson), false);
  const fGood = { format: "json_schema_or_bin", stringifyBigInt: true, crossLangFleet: true };
  assert.equal(qualifiesFormatsJson(fGood), true);
  assert.equal(qualifiesProtobufAvro(initialProtobufAvro), false);
  const pGood = { engine: "proto_or_avro_registry", defaultNewFields: true, rollingUpgrade: true };
  assert.equal(qualifiesProtobufAvro(pGood), true);
  assert.equal(qualifiesDataflowDb(initialDataflowDb), false);
  const dGood = { mode: "preserve_unknown_fields", archiveLatestSchema: true, mixedVersionWriters: true };
  assert.equal(qualifiesDataflowDb(dGood), true);
  assert.equal(qualifiesServicesRpc(initialServicesRpc), false);
  const rGood = { mode: "rest_or_grpc_mesh", idempotentRetryTimeout: true, versionedContract: true };
  assert.equal(qualifiesServicesRpc(rGood), true);
  assert.equal(qualifiesWorkflowsEvents(initialWorkflowsEvents), false);
  const wGood = { mode: "durable_wf_and_broker", schemaCheckedTopic: true, workerCrashDrill: true };
  assert.equal(qualifiesWorkflowsEvents(wGood), true);
  assert.equal(
    runCodecAudit({ formats_json: fGood, protobuf_avro: pGood, dataflow_db: dGood, services_rpc: rGood, workflows_events: wGood }).passed,
    true,
  );

  // Chapter 6 extra pillars + Replication Audit
  assert.equal(qualifiesLeaderOps(initialLeaderOps), false);
  const lGood = { syncMode: "semi_sync", logFormat: "logical_row", fenceSplitBrain: true };
  assert.equal(qualifiesLeaderOps(lGood), true);
  assert.equal(qualifiesLagGuarantees(initialLagGuarantees), false);
  const gGood = { policy: "sticky_plus_causal", partitionedCausal: true, lagSkewStress: true };
  assert.equal(qualifiesLagGuarantees(gGood), true);
  assert.equal(qualifiesMultiLeader(initialMultiLeader), false);
  const mGood = { topology: "all_to_all", conflictStrategy: "crdt_auto_merge", offlineEdits: true };
  assert.equal(qualifiesMultiLeader(mGood), true);
  assert.equal(qualifiesLeaderless(initialLeaderless), false);
  const qGood = { quorumMode: "strict_quorum_repair", versionVectors: true, nodeOutageDrill: true };
  assert.equal(qualifiesLeaderless(qGood), true);
  const ch6Deps = { leader_ops: lGood, lag_guarantees: gGood, multi_leader: mGood, leaderless: qGood };
  assert.equal(runReplicationAudit(false, ch6Deps).passed, false);
  assert.equal(runReplicationAudit(true, ch6Deps).passed, true);

  // Chapter 7: 4 Sharding pillars + Cluster Audit
  assert.equal(qualifiesRangeTenant(initialRangeTenant), false);
  const rtGood = { keyMode: "compound_tenant_ts", saltHotKeys: true, celebritySkew: true };
  assert.equal(qualifiesRangeTenant(rtGood), true);
  assert.equal(qualifiesHashRebalance(initialHashRebalance), false);
  const hrGood = { mode: "fixed_shards_or_hash_range", humanApproval: true, scaleCluster: true };
  assert.equal(qualifiesHashRebalance(hrGood), true);
  assert.equal(qualifiesRouting(initialRouting), false);
  const rtgGood = { mode: "coord_router_or_aware", watchMetadata: true, rebalanceInFlight: true };
  assert.equal(qualifiesRouting(rtgGood), true);
  assert.equal(qualifiesSecondaryIdx(initialSecondaryIdx), false);
  const siGood = { mode: "global_async_term", readHeavySecondary: true };
  assert.equal(qualifiesSecondaryIdx(siGood), true);
  assert.equal(
    runShardingAudit({ range_tenant: rtGood, hash_rebalance: hrGood, routing: rtgGood, secondary_idx: siGood }).passed,
    true,
  );

  // Chapter 8: 5 Transactions pillars + Transaction Cove Audit
  assert.equal(qualifiesAcidReadSnap(initialAcidReadSnap), false);
  const a8Good = { mode: "snapshot_mvcc", retryOnAbort: true, liveBackupScan: true };
  assert.equal(qualifiesAcidReadSnap(a8Good), true);
  assert.equal(qualifiesLostUpdate(initialLostUpdate), false);
  const l8Good = { mode: "atomic_or_for_update", casRetryOrDetect: true, concurrentWriters: true };
  assert.equal(qualifiesLostUpdate(l8Good), true);
  assert.equal(qualifiesWriteSkew(initialWriteSkew), false);
  const w8Good = { mode: "for_update_or_serializable", guardPhantoms: true, concurrentClaim: true };
  assert.equal(qualifiesWriteSkew(w8Good), true);
  assert.equal(qualifiesSerializable(initialSerializable), false);
  const s8Good = { mode: "ssi_optimistic", shortTransactions: true, mixedReadWrite: true };
  assert.equal(qualifiesSerializable(s8Good), true);
  assert.equal(qualifiesDistributedTx(initialDistributedTx), false);
  const d8Good = { mode: "outbox_idempotent", idempotencyKey: true, coordinatorCrash: true };
  assert.equal(qualifiesDistributedTx(d8Good), true);
  assert.equal(
    runTransactionAudit({
      acid_read_snap: a8Good,
      lost_update: l8Good,
      write_skew: w8Good,
      serializable: s8Good,
      distributed_tx: d8Good,
    }).passed,
    true,
  );

  // Chapter 9: 5 Fault Strait defenses + Fault Audit
  assert.equal(qualifiesUnreliableNet(initialUnreliableNet), false);
  const n9Good = { mode: "adaptive_phi_app_ack", appIdempotentAck: true, noisyNeighborBurst: true };
  assert.equal(qualifiesUnreliableNet(n9Good), true);
  assert.equal(qualifiesClocksPauses(initialClocksPauses), false);
  const c9Good = { mode: "monotonic_plus_uncertainty", drainBeforeGc: true, ntpSkewAndPause: true };
  assert.equal(qualifiesClocksPauses(c9Good), true);
  assert.equal(qualifiesQuorumFencing(initialQuorumFencing), false);
  const q9Good = { mode: "monotonic_fencing_token", replicaHighBits: true, zombieAndDelayStorm: true };
  assert.equal(qualifiesQuorumFencing(q9Good), true);
  assert.equal(qualifiesByzantineModels(initialByzantineModels), false);
  const b9Good = { mode: "partial_sync_weak_guards", detectLimpingNodes: true, partitionAndSlowNic: true };
  assert.equal(qualifiesByzantineModels(b9Good), true);
  assert.equal(qualifiesFormalDst(initialFormalDst), false);
  const f9Good = { mode: "spec_plus_dst", seedDeterminism: true, rareEdgeFaults: true };
  assert.equal(qualifiesFormalDst(f9Good), true);
  assert.equal(
    runFaultAudit({
      unreliable_networks: n9Good,
      clocks_pauses: c9Good,
      quorum_fencing: q9Good,
      byzantine_models: b9Good,
      formal_dst: f9Good,
    }).passed,
    true,
  );

  // Chapter 10: 5 Consensus Citadel pillars + Consensus Audit
  assert.equal(qualifiesLinearizability(initialLinearizability), false);
  const l10Good = { mode: "consensus_linearizable", quorumReadCheck: true, crossChannelRace: true };
  assert.equal(qualifiesLinearizability(l10Good), true);
  assert.equal(qualifiesLogicalClocks(initialLogicalClocks), false);
  const i10Good = { mode: "oracle_batch_or_truetime", batchPersistReplicate: true, crossDevicePrivacy: true };
  assert.equal(qualifiesLogicalClocks(i10Good), true);
  assert.equal(qualifiesConsensusFaces(initialConsensusFaces), false);
  const f10Good = { mode: "total_order_shared_log", strictMajorityQuorum: true, nodeCrashDrill: true };
  assert.equal(qualifiesConsensusFaces(f10Good), true);
  assert.equal(qualifiesConsensusPractice(initialConsensusPractice), false);
  const p10Good = { mode: "raft_up_to_date_prevote", linearizableQuorumReads: true, leaderFailAndFlakyLink: true };
  assert.equal(qualifiesConsensusPractice(p10Good), true);
  assert.equal(qualifiesCoordination(initialCoordination), false);
  const c10Good = { mode: "zk_metadata_plus_observers", ephemeralWatchFence: true, thousandShardCluster: true };
  assert.equal(qualifiesCoordination(c10Good), true);
  assert.equal(
    runConsensusAudit({
      linearizability_cap: l10Good,
      logical_clocks_ids: i10Good,
      consensus_faces: f10Good,
      consensus_practice: p10Good,
      coordination_services: c10Good,
    }).passed,
    true,
  );

  // Chapter 11: 4 Batch Foundry pillars + Batch Audit
  assert.equal(qualifiesUnixStorage(initialUnixStorage), false);
  const u11Good = { mode: "ext_sort_object_store", immutableTimeTravel: true, exceedsRamDataset: true };
  assert.equal(qualifiesUnixStorage(u11Good), true);
  assert.equal(qualifiesOrchestration(initialOrchestration), false);
  const o11Good = { mode: "dag_heuristic_lineage", cgroupsAndTaskRetry: true, spotPreemptionBurst: true };
  assert.equal(qualifiesOrchestration(o11Good), true);
  assert.equal(qualifiesDataflowShuffle(initialDataflowShuffle), false);
  const d11Good = { mode: "dataflow_sql_df", secondarySortMerge: true, petabyteJoinLoad: true };
  assert.equal(qualifiesDataflowShuffle(d11Good), true);
  assert.equal(qualifiesBatchServing(initialBatchServing), false);
  const s11Good = { mode: "dmz_stream_or_bulk_sst", atomicSwapOrNotify: true, liveTrafficPeak: true };
  assert.equal(qualifiesBatchServing(s11Good), true);
  assert.equal(
    runBatchAudit({
      unix_storage: u11Good,
      orchestration_faults: o11Good,
      dataflow_shuffle: d11Good,
      batch_serving: s11Good,
    }).passed,
    true,
  );

  // Chapter 12: 5 Stream Rapids pillars + Stream Audit
  assert.equal(qualifiesMessagingLogs(initialMessagingLogs), false);
  const m12Good = { mode: "partitioned_log_broker", offsetsAndDlq: true, offlineConsumerReplay: true };
  assert.equal(qualifiesMessagingLogs(m12Good), true);
  assert.equal(qualifiesCdcImmutability(initialCdcImmutability), false);
  const c12Good = { mode: "cdc_outbox_compacted", snapshotAndImmutableViews: true, concurrentUpdates: true };
  assert.equal(qualifiesCdcImmutability(c12Good), true);
  assert.equal(qualifiesStreamUsesTime(initialStreamUsesTime), false);
  const t12Good = { mode: "event_time_ivm_retract", threeTsClockOffset: true, backlogAndOfflineDevices: true };
  assert.equal(qualifiesStreamUsesTime(t12Good), true);
  assert.equal(qualifiesStreamJoins(initialStreamJoins), false);
  const j12Good = { mode: "local_cdc_table_versioned", windowAndScdVersion: true, taxRateMidQuarterChange: true };
  assert.equal(qualifiesStreamJoins(j12Good), true);
  assert.equal(qualifiesStreamFaults(initialStreamFaults), false);
  const f12Good = { mode: "barrier_tx_idempotent_offset", durableStateChangelog: true, workerCrashDuringReplay: true };
  assert.equal(qualifiesStreamFaults(f12Good), true);
  assert.equal(
    runStreamAudit({
      messaging_logs: m12Good,
      cdc_immutability: c12Good,
      stream_uses_time: t12Good,
      stream_joins: j12Good,
      stream_faults: f12Good,
    }).passed,
    true,
  );

  // Chapter 13: 5 Dataflow Delta pillars + Philosophy Audit
  assert.equal(qualifiesIntegrationUnify(initialIntegrationUnify), false);
  const i13Good = { mode: "kappa_derived_views", sideBySideMigration: true, schemaEvolutionWave: true };
  assert.equal(qualifiesIntegrationUnify(i13Good), true);
  assert.equal(qualifiesUnbundlingDataflow(initialUnbundlingDataflow), false);
  const u13Good = { mode: "unbundled_dataflow_join", localStreamTableJoin: true, fxServiceBrownout: true };
  assert.equal(qualifiesUnbundlingDataflow(u13Good), true);
  assert.equal(qualifiesObservingState(initialObservingState), false);
  const o13Good = { mode: "e2e_push_and_read_events", offlineOffsetSync: true, mobileDisconnectStorm: true };
  assert.equal(qualifiesObservingState(o13Good), true);
  assert.equal(qualifiesE2eConstraints(initialE2eConstraints), false);
  const e13Good = { mode: "e2e_req_id_dataflow", compensatingPolicy: true, clientRetryAndPartition: true };
  assert.equal(qualifiesE2eConstraints(e13Good), true);
  assert.equal(qualifiesTrustVerify(initialTrustVerify), false);
  const v13Good = { mode: "self_auditing_merkle_log", e2eAuditAndRestoreTest: true, silentBitRotOrBug: true };
  assert.equal(qualifiesTrustVerify(v13Good), true);
  assert.equal(
    runPhilosophyAudit({
      integration_unify: i13Good,
      unbundling_dataflow: u13Good,
      observing_state: o13Good,
      e2e_constraints: e13Good,
      trust_verify: v13Good,
    }).passed,
    true,
  );

  // Chapter 14: 3 Beacon of Ethics pillars + Ethics Audit
  assert.equal(qualifiesPredictiveEthics(initialPredictiveEthics), false);
  const p14Good = { mode: "accountable_systems_audit", humanAppealAndFeedbackCheck: true, historicalSkewInput: true };
  assert.equal(qualifiesPredictiveEthics(p14Good), true);
  assert.equal(qualifiesPrivacySurveillance(initialPrivacySurveillance), false);
  const s14Good = { mode: "user_controlled_consent", revocableWithoutPenalty: true, networkEffectPressure: true };
  assert.equal(qualifiesPrivacySurveillance(s14Good), true);
  assert.equal(qualifiesToxicAssets(initialToxicAssets), false);
  const t14Good = { mode: "minimize_purge_encrypt", ttlPurgeAndDignityReview: true, breachOrSubpoenaEvent: true };
  assert.equal(qualifiesToxicAssets(t14Good), true);
  assert.equal(
    runEthicsAudit({
      predictive_ethics: p14Good,
      privacy_surveillance: s14Good,
      toxic_assets_stewardship: t14Good,
    }).passed,
    true,
  );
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

  // Chapter 1 requires concept checkpoints before deploying; wrong answers enter mistake notebook
  const aGood = { mode: "lake_stream", cache: true, mlNeed: true };
  assert.equal(deployCh1(world, { mission: "analytics", config: aGood }), false);
  assert.equal(recordCheckpoint(world, "cp_backend", 0), false);
  assert.deepEqual(world.missedCheckpoints, ["cp_backend"]);
  assert.equal(recordCheckpoint(world, "cp_backend", 1), true);
  // Solving in workbench keeps cp_backend in missedCheckpoints until cleared in Review Mode
  assert.deepEqual(world.missedCheckpoints, ["cp_backend"]);
  assert.equal(recordReviewAnswer(world, "cp_backend", 1), true);
  assert.deepEqual(world.missedCheckpoints, []);
  assert.equal(allReviewCards.length, 133);
  assert.equal(filterReviewCards(world, "all", 1).length, 8);
  assert.equal(filterReviewCards(world, "all", 6).length, 11);
  assert.equal(filterReviewCards(world, "all", 7).length, 8);
  assert.equal(filterReviewCards(world, "all", 8).length, 10);
  assert.equal(filterReviewCards(world, "all", 9).length, 10);
  assert.equal(filterReviewCards(world, "all", 10).length, 10);
  assert.equal(filterReviewCards(world, "all", 11).length, 8);
  assert.equal(filterReviewCards(world, "all", 12).length, 10);
  assert.equal(filterReviewCards(world, "all", 13).length, 10);
  assert.equal(filterReviewCards(world, "all", 14).length, 6);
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
  assert.equal(recordCheckpoint(world, "cp_ch6_storm", 3), true);
  assert.equal(world.masteredTopics.length, 12);
  assert.equal(completeCh1Synthesis(world), true);
  assert.equal(ch1Capacity(world), 6);
  assert.equal(isChapterFinished(world, 1), true);
  assert.deepEqual(finishedChapters(world), [1]);

  // Sail from Island 1 to Island 2 (instant 1-turn travel) and complete Chapter 2 (15 leaf topics)
  const turnBeforeCh2 = world.seconds;
  assert.equal(startVoyage(world, 2), true);
  assert.equal(world.seconds, turnBeforeCh2 + 1);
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

  // Sail from Island 2 to Island 3 (1 turn) and complete Chapter 3 (19 leaf topics)
  assert.equal(startVoyage(world, 3), true);
  assert.equal(isDockedAt(world, 3), true);
  assert.equal(
    deployCh3(world, { mission: "relational_doc", config: { mode: "hybrid_rel_json", starWarehouse: true, manyToManyLoad: true } }),
    false,
  );
  for (const [cpId, ans] of Object.entries(engine.ch3CheckpointAnswers)) {
    assert.equal(recordCheckpoint(world, cpId, ans), true);
  }
  assert.equal(
    deployCh3(world, { mission: "relational_doc", config: { mode: "hybrid_rel_json", starWarehouse: true, manyToManyLoad: true } }),
    true,
  );
  assert.equal(
    deployCh3(world, {
      mission: "locality_schema",
      config: { layout: "hybrid_compact_json", schemaPolicy: "schema_on_read_lazy", heterogeneousFeeds: true },
    }),
    true,
  );
  assert.equal(
    deployCh3(world, { mission: "graphs", config: { engine: "property_graph_cypher", graphqlApi: true, variableHops: true } }),
    true,
  );
  assert.equal(
    deployCh3(world, {
      mission: "event_sourcing",
      config: { pattern: "es_cqrs_det", guardSideEffects: true, cryptoShredPii: true },
    }),
    true,
  );
  assert.equal(
    deployCh3(world, { mission: "dataframes", config: { mode: "df_sparse_matrix", numericEncoding: true, sparseFeatures: true } }),
    true,
  );
  assert.equal(completeCh3Synthesis(world), true);
  assert.equal(ch3Capacity(world), 7);
  assert.equal(world.masteredTopics.length, 46);
  assert.deepEqual(finishedChapters(world), [1, 2, 3]);

  // Sail from Island 3 to Island 4 (1 turn) and complete Chapter 4 (21 leaf topics)
  assert.equal(startVoyage(world, 4), true);
  assert.equal(isDockedAt(world, 4), true);
  assert.equal(
    deployCh4(world, { mission: "lsm_log", config: { layout: "sstable_leveled", bloomFilter: true, missingKeyBurst: true } }),
    false,
  );
  for (const [cpId, ans] of Object.entries(engine.ch4CheckpointAnswers)) {
    assert.equal(recordCheckpoint(world, cpId, ans), true);
  }
  assert.equal(
    deployCh4(world, { mission: "lsm_log", config: { layout: "sstable_leveled", bloomFilter: true, missingKeyBurst: true } }),
    true,
  );
  assert.equal(
    deployCh4(world, { mission: "btree_compare", config: { mode: "btree_wal_cow", readHeavyMix: true, crashDrill: true } }),
    true,
  );
  assert.equal(
    deployCh4(world, { mission: "secondary_mem", config: { mode: "covering_plus_mem", hotDashboardQuery: true, persistWal: true } }),
    true,
  );
  assert.equal(
    deployCh4(world, {
      mission: "column_olap",
      config: { mode: "cloud_col_sorted_vec", materializedCube: true, wideTableScan: true },
    }),
    true,
  );
  assert.equal(
    deployCh4(world, { mission: "search_vector", config: { mode: "hybrid_bm25_hnsw", semanticQueries: true, rerankHybrid: true } }),
    true,
  );
  assert.equal(completeCh4Synthesis(world), true);
  assert.equal(ch4Capacity(world), 7);
  assert.equal(world.masteredTopics.length, 67);
  assert.deepEqual(finishedChapters(world), [1, 2, 3, 4]);

  // Sail from Island 4 to Island 5 (1 turn) and complete Chapter 5 (18 leaf topics)
  assert.equal(startVoyage(world, 5), true);
  assert.equal(isDockedAt(world, 5), true);
  assert.equal(
    deployCh5(world, { mission: "formats_json", config: { format: "json_schema_or_bin", stringifyBigInt: true, crossLangFleet: true } }),
    false,
  );
  for (const [cpId, ans] of Object.entries(engine.ch5CheckpointAnswers)) {
    assert.equal(recordCheckpoint(world, cpId, ans), true);
  }
  assert.equal(
    deployCh5(world, { mission: "formats_json", config: { format: "json_schema_or_bin", stringifyBigInt: true, crossLangFleet: true } }),
    true,
  );
  assert.equal(
    deployCh5(world, { mission: "protobuf_avro", config: { engine: "proto_or_avro_registry", defaultNewFields: true, rollingUpgrade: true } }),
    true,
  );
  assert.equal(
    deployCh5(world, { mission: "dataflow_db", config: { mode: "preserve_unknown_fields", archiveLatestSchema: true, mixedVersionWriters: true } }),
    true,
  );
  assert.equal(
    deployCh5(world, { mission: "services_rpc", config: { mode: "rest_or_grpc_mesh", idempotentRetryTimeout: true, versionedContract: true } }),
    true,
  );
  assert.equal(
    deployCh5(world, { mission: "workflows_events", config: { mode: "durable_wf_and_broker", schemaCheckedTopic: true, workerCrashDrill: true } }),
    true,
  );
  assert.equal(completeCh5Synthesis(world), true);
  assert.equal(world.masteredTopics.length, 85);
  assert.deepEqual(finishedChapters(world), [1, 2, 3, 4, 5]);

  // Legacy decisionsSolved persistence stays backward-compatible (all 14 islands are now playable)
  assert.equal(recordIslandDecision(world, 12, 1), false);
  assert.equal(recordIslandDecision(world, 12, 2), true);
  assert.ok(world.decisionsSolved.includes(12));
  assert.equal(isIslandScouted(world, 12), false);

  // Manual turn step updates turn counter deterministically
  const prevTurn = world.seconds;
  takeTurn(world);
  assert.equal(world.seconds, prevTurn + 1);

  // Sail from Island 5 to Island 6 (1 turn) and complete all 5 pillars of Chapter 6 (30 leaf topics)
  assert.equal(startVoyage(world, 6), true);
  assert.equal(isDockedAt(world, 6), true);
  assert.equal(deploy(world, byPosition), false);
  markExplored(world, [engine.topic]);
  world.witnessed = true;
  assert.equal(deploy(world, initial), false);
  assert.equal(deploy(world, byPosition), true);
  for (const [cpId, ans] of Object.entries(engine.ch6ExtraCheckpointAnswers)) {
    assert.equal(recordCheckpoint(world, cpId, ans), true);
  }
  assert.equal(
    deployCh6Extra(world, { mission: "leader_ops", config: { syncMode: "semi_sync", logFormat: "logical_row", fenceSplitBrain: true } }),
    true,
  );
  assert.equal(
    deployCh6Extra(world, { mission: "lag_guarantees", config: { policy: "sticky_plus_causal", partitionedCausal: true, lagSkewStress: true } }),
    true,
  );
  assert.equal(
    deployCh6Extra(world, { mission: "multi_leader", config: { topology: "all_to_all", conflictStrategy: "crdt_auto_merge", offlineEdits: true } }),
    true,
  );
  assert.equal(
    deployCh6Extra(world, { mission: "leaderless", config: { quorumMode: "strict_quorum_repair", versionVectors: true, nodeOutageDrill: true } }),
    true,
  );
  assert.equal(completeCh6Synthesis(world), true);
  assert.equal(world.masteredTopics.length, 115);

  // Sail from Island 6 to Island 7 (1 turn) and complete Chapter 7 (12 leaf topics)
  assert.equal(startVoyage(world, 7), true);
  assert.equal(isDockedAt(world, 7), true);
  for (const [cpId, ans] of Object.entries(engine.ch7CheckpointAnswers)) {
    assert.equal(recordCheckpoint(world, cpId, ans), true);
  }
  assert.equal(
    deployCh7(world, { mission: "range_tenant", config: { keyMode: "compound_tenant_ts", saltHotKeys: true, celebritySkew: true } }),
    true,
  );
  assert.equal(
    deployCh7(world, { mission: "hash_rebalance", config: { mode: "fixed_shards_or_hash_range", humanApproval: true, scaleCluster: true } }),
    true,
  );
  assert.equal(
    deployCh7(world, { mission: "routing", config: { mode: "coord_router_or_aware", watchMetadata: true, rebalanceInFlight: true } }),
    true,
  );
  assert.equal(
    deployCh7(world, { mission: "secondary_idx", config: { mode: "global_async_term", readHeavySecondary: true } }),
    true,
  );
  assert.equal(completeCh7Synthesis(world), true);
  assert.equal(world.masteredTopics.length, 127);
  assert.deepEqual(finishedChapters(world), [1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(chapterLearningStats(world, 7), {
    mastered: 12,
    totalTopics: 12,
    pillarsDone: 4,
    pillarsTotal: 4,
    finished: true,
  });

  // Sail from Island 7 to Island 8 (1 turn) and complete Chapter 8 (46 leaf topics)
  assert.equal(startVoyage(world, 8), true);
  assert.equal(isDockedAt(world, 8), true);
  for (const [cpId, ans] of Object.entries(engine.ch8CheckpointAnswers)) {
    assert.equal(recordCheckpoint(world, cpId, ans), true);
  }
  assert.equal(
    deployCh8(world, { mission: "acid_read_snap", config: { mode: "snapshot_mvcc", retryOnAbort: true, liveBackupScan: true } }),
    true,
  );
  assert.equal(
    deployCh8(world, { mission: "lost_update", config: { mode: "atomic_or_for_update", casRetryOrDetect: true, concurrentWriters: true } }),
    true,
  );
  assert.equal(
    deployCh8(world, { mission: "write_skew", config: { mode: "for_update_or_serializable", guardPhantoms: true, concurrentClaim: true } }),
    true,
  );
  assert.equal(
    deployCh8(world, { mission: "serializable", config: { mode: "ssi_optimistic", shortTransactions: true, mixedReadWrite: true } }),
    true,
  );
  assert.equal(
    deployCh8(world, { mission: "distributed_tx", config: { mode: "outbox_idempotent", idempotencyKey: true, coordinatorCrash: true } }),
    true,
  );
  assert.equal(completeCh8Synthesis(world), true);
  assert.equal(world.masteredTopics.length, 173);
  assert.deepEqual(finishedChapters(world), [1, 2, 3, 4, 5, 6, 7, 8]);
  assert.deepEqual(chapterLearningStats(world, 8), {
    mastered: 46,
    totalTopics: 46,
    pillarsDone: 5,
    pillarsTotal: 5,
    finished: true,
  });

  // Sail from Island 8 to Island 9 (1 turn) and complete Chapter 9 (27 leaf topics)
  assert.equal(startVoyage(world, 9), true);
  assert.equal(isDockedAt(world, 9), true);
  for (const [cpId, ans] of Object.entries(engine.ch9CheckpointAnswers)) {
    assert.equal(recordCheckpoint(world, cpId, ans), true);
  }
  assert.equal(
    deployCh9(world, { mission: "unreliable_networks", config: { mode: "adaptive_phi_app_ack", appIdempotentAck: true, noisyNeighborBurst: true } }),
    true,
  );
  assert.equal(
    deployCh9(world, { mission: "clocks_pauses", config: { mode: "monotonic_plus_uncertainty", drainBeforeGc: true, ntpSkewAndPause: true } }),
    true,
  );
  assert.equal(
    deployCh9(world, { mission: "quorum_fencing", config: { mode: "monotonic_fencing_token", replicaHighBits: true, zombieAndDelayStorm: true } }),
    true,
  );
  assert.equal(
    deployCh9(world, { mission: "byzantine_models", config: { mode: "partial_sync_weak_guards", detectLimpingNodes: true, partitionAndSlowNic: true } }),
    true,
  );
  assert.equal(
    deployCh9(world, { mission: "formal_dst", config: { mode: "spec_plus_dst", seedDeterminism: true, rareEdgeFaults: true } }),
    true,
  );
  assert.equal(completeCh9Synthesis(world), true);
  assert.equal(world.masteredTopics.length, 200);
  assert.deepEqual(chapterLearningStats(world, 9), {
    mastered: 27,
    totalTopics: 27,
    pillarsDone: 5,
    pillarsTotal: 5,
    finished: true,
  });

  // Sail from Island 9 to Island 10 (1 turn) and complete Chapter 10 (23 leaf topics)
  assert.equal(startVoyage(world, 10), true);
  assert.equal(isDockedAt(world, 10), true);
  for (const [cpId, ans] of Object.entries(engine.ch10CheckpointAnswers)) {
    assert.equal(recordCheckpoint(world, cpId, ans), true);
  }
  assert.equal(
    deployCh10(world, { mission: "linearizability_cap", config: { mode: "consensus_linearizable", quorumReadCheck: true, crossChannelRace: true } }),
    true,
  );
  assert.equal(
    deployCh10(world, { mission: "logical_clocks_ids", config: { mode: "oracle_batch_or_truetime", batchPersistReplicate: true, crossDevicePrivacy: true } }),
    true,
  );
  assert.equal(
    deployCh10(world, { mission: "consensus_faces", config: { mode: "total_order_shared_log", strictMajorityQuorum: true, nodeCrashDrill: true } }),
    true,
  );
  assert.equal(
    deployCh10(world, { mission: "consensus_practice", config: { mode: "raft_up_to_date_prevote", linearizableQuorumReads: true, leaderFailAndFlakyLink: true } }),
    true,
  );
  assert.equal(
    deployCh10(world, { mission: "coordination_services", config: { mode: "zk_metadata_plus_observers", ephemeralWatchFence: true, thousandShardCluster: true } }),
    true,
  );
  assert.equal(completeCh10Synthesis(world), true);
  assert.equal(world.masteredTopics.length, 223);
  assert.deepEqual(finishedChapters(world), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  assert.deepEqual(chapterLearningStats(world, 10), {
    mastered: 23,
    totalTopics: 23,
    pillarsDone: 5,
    pillarsTotal: 5,
    finished: true,
  });

  // Sail from Island 10 to Island 11 (1 turn) and complete Chapter 11 (18 leaf topics)
  assert.equal(startVoyage(world, 11), true);
  assert.equal(isDockedAt(world, 11), true);
  for (const [cpId, ans] of Object.entries(engine.ch11CheckpointAnswers)) {
    assert.equal(recordCheckpoint(world, cpId, ans), true);
  }
  assert.equal(
    deployCh11(world, { mission: "unix_storage", config: { mode: "ext_sort_object_store", immutableTimeTravel: true, exceedsRamDataset: true } }),
    true,
  );
  assert.equal(
    deployCh11(world, { mission: "orchestration_faults", config: { mode: "dag_heuristic_lineage", cgroupsAndTaskRetry: true, spotPreemptionBurst: true } }),
    true,
  );
  assert.equal(
    deployCh11(world, { mission: "dataflow_shuffle", config: { mode: "dataflow_sql_df", secondarySortMerge: true, petabyteJoinLoad: true } }),
    true,
  );
  assert.equal(
    deployCh11(world, { mission: "batch_serving", config: { mode: "dmz_stream_or_bulk_sst", atomicSwapOrNotify: true, liveTrafficPeak: true } }),
    true,
  );
  assert.equal(completeCh11Synthesis(world), true);
  assert.equal(world.masteredTopics.length, 241);
  assert.deepEqual(finishedChapters(world), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  assert.deepEqual(chapterLearningStats(world, 11), {
    mastered: 18,
    totalTopics: 18,
    pillarsDone: 4,
    pillarsTotal: 4,
    finished: true,
  });

  // Sail from Island 11 to Island 12 (1 turn) and complete Chapter 12 (38 leaf topics)
  assert.equal(startVoyage(world, 12), true);
  assert.equal(isDockedAt(world, 12), true);
  for (const [cpId, ans] of Object.entries(engine.ch12CheckpointAnswers)) {
    assert.equal(recordCheckpoint(world, cpId, ans), true);
  }
  assert.equal(
    deployCh12(world, { mission: "messaging_logs", config: { mode: "partitioned_log_broker", offsetsAndDlq: true, offlineConsumerReplay: true } }),
    true,
  );
  assert.equal(
    deployCh12(world, { mission: "cdc_immutability", config: { mode: "cdc_outbox_compacted", snapshotAndImmutableViews: true, concurrentUpdates: true } }),
    true,
  );
  assert.equal(
    deployCh12(world, { mission: "stream_uses_time", config: { mode: "event_time_ivm_retract", threeTsClockOffset: true, backlogAndOfflineDevices: true } }),
    true,
  );
  assert.equal(
    deployCh12(world, { mission: "stream_joins", config: { mode: "local_cdc_table_versioned", windowAndScdVersion: true, taxRateMidQuarterChange: true } }),
    true,
  );
  assert.equal(
    deployCh12(world, { mission: "stream_faults", config: { mode: "barrier_tx_idempotent_offset", durableStateChangelog: true, workerCrashDuringReplay: true } }),
    true,
  );
  assert.equal(completeCh12Synthesis(world), true);
  assert.equal(world.masteredTopics.length, 279);
  assert.deepEqual(chapterLearningStats(world, 12), {
    mastered: 38,
    totalTopics: 38,
    pillarsDone: 5,
    pillarsTotal: 5,
    finished: true,
  });

  // Sail from Island 12 to Island 13 (1 turn) and complete Chapter 13 (37 leaf topics)
  assert.equal(startVoyage(world, 13), true);
  assert.equal(isDockedAt(world, 13), true);
  for (const [cpId, ans] of Object.entries(engine.ch13CheckpointAnswers)) {
    assert.equal(recordCheckpoint(world, cpId, ans), true);
  }
  assert.equal(
    deployCh13(world, { mission: "integration_unify", config: { mode: "kappa_derived_views", sideBySideMigration: true, schemaEvolutionWave: true } }),
    true,
  );
  assert.equal(
    deployCh13(world, { mission: "unbundling_dataflow", config: { mode: "unbundled_dataflow_join", localStreamTableJoin: true, fxServiceBrownout: true } }),
    true,
  );
  assert.equal(
    deployCh13(world, { mission: "observing_state", config: { mode: "e2e_push_and_read_events", offlineOffsetSync: true, mobileDisconnectStorm: true } }),
    true,
  );
  assert.equal(
    deployCh13(world, { mission: "e2e_constraints", config: { mode: "e2e_req_id_dataflow", compensatingPolicy: true, clientRetryAndPartition: true } }),
    true,
  );
  assert.equal(
    deployCh13(world, { mission: "trust_verify", config: { mode: "self_auditing_merkle_log", e2eAuditAndRestoreTest: true, silentBitRotOrBug: true } }),
    true,
  );
  assert.equal(completeCh13Synthesis(world), true);
  assert.equal(world.masteredTopics.length, 316);
  assert.deepEqual(chapterLearningStats(world, 13), {
    mastered: 37,
    totalTopics: 37,
    pillarsDone: 5,
    pillarsTotal: 5,
    finished: true,
  });

  // Sail from Island 13 to Island 14 (1 turn) and complete Chapter 14 (9 leaf topics -> 325/325 = 100% of DDIA!)
  assert.equal(startVoyage(world, 14), true);
  assert.equal(isDockedAt(world, 14), true);
  for (const [cpId, ans] of Object.entries(engine.ch14CheckpointAnswers)) {
    assert.equal(recordCheckpoint(world, cpId, ans), true);
  }
  assert.equal(
    deployCh14(world, { mission: "predictive_ethics", config: { mode: "accountable_systems_audit", humanAppealAndFeedbackCheck: true, historicalSkewInput: true } }),
    true,
  );
  assert.equal(
    deployCh14(world, { mission: "privacy_surveillance", config: { mode: "user_controlled_consent", revocableWithoutPenalty: true, networkEffectPressure: true } }),
    true,
  );
  assert.equal(
    deployCh14(world, { mission: "toxic_assets_stewardship", config: { mode: "minimize_purge_encrypt", ttlPurgeAndDignityReview: true, breachOrSubpoenaEvent: true } }),
    true,
  );
  assert.equal(completeCh14Synthesis(world), true);
  assert.equal(world.masteredTopics.length, 325);
  assert.deepEqual(finishedChapters(world), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]);
  assert.deepEqual(chapterLearningStats(world, 14), {
    mastered: 9,
    totalTopics: 9,
    pillarsDone: 3,
    pillarsTotal: 3,
    finished: true,
  });

  // Round-trip v2 save & reject tampered v2 saves
  world.speed = 0;
  const restored = restore(JSON.stringify(world));
  advance(restored, false);
  assert.deepEqual(restored, world);
  // Older v2 save without Chapter 3-6 / decisionsSolved fields backfills cleanly
  const legacyV2 = structuredClone(freshWorld());
  delete legacyV2.ch3Backlog;
  delete legacyV2.ch3Delivered;
  delete legacyV2.ch3Deployments;
  delete legacyV2.ch3SynthesisPassed;
  delete legacyV2.ch4Backlog;
  delete legacyV2.ch4Delivered;
  delete legacyV2.ch4Deployments;
  delete legacyV2.ch4SynthesisPassed;
  delete legacyV2.ch5Deployments;
  delete legacyV2.ch5SynthesisPassed;
  delete legacyV2.ch6Deployments;
  delete legacyV2.ch6SynthesisPassed;
  delete legacyV2.ch7Deployments;
  delete legacyV2.ch7SynthesisPassed;
  delete legacyV2.ch8Deployments;
  delete legacyV2.ch8SynthesisPassed;
  delete legacyV2.ch9Deployments;
  delete legacyV2.ch9SynthesisPassed;
  delete legacyV2.ch10Deployments;
  delete legacyV2.ch10SynthesisPassed;
  delete legacyV2.ch11Deployments;
  delete legacyV2.ch11SynthesisPassed;
  delete legacyV2.ch12Deployments;
  delete legacyV2.ch12SynthesisPassed;
  delete legacyV2.ch13Deployments;
  delete legacyV2.ch13SynthesisPassed;
  delete legacyV2.ch14Deployments;
  delete legacyV2.ch14SynthesisPassed;
  delete legacyV2.decisionsSolved;
  delete legacyV2.missedCheckpoints;
  assert.deepEqual(restore(JSON.stringify(legacyV2)), freshWorld());
  for (const broken of [
    { speed: 999 },
    { masteredTopics: [] },
    { deployment: { ...initial } },
    { voyage: crossing },
    { backlog: -1 },
    { language: "other" },
    { ch1Checkpoints: [] },
    { decisionsSolved: [99] },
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
    ch2 = resource("ch2"),
    ch3 = resource("ch3"),
    ch4 = resource("ch4"),
    ch5 = resource("ch5"),
    ch6 = resource("ch6"),
    ch7 = resource("ch7"),
    ch8 = resource("ch8"),
    ch9 = resource("ch9"),
    ch10 = resource("ch10"),
    ch11 = resource("ch11"),
    ch12 = resource("ch12"),
    ch13 = resource("ch13"),
    ch14 = resource("ch14");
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
    assert.ok(cp.length >= 10 && (cp.length - 2) % 4 === 0, "Checkpoint must have a prompt and matching bilingual choices/feedback: " + id);
    assert.ok(engine.checkpointChoices(cp).includes(engine.checkpointAnswers[id]));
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
    assert.ok(cp.length >= 10 && (cp.length - 2) % 4 === 0, "Invalid bilingual checkpoint: " + id);
    assert.ok(engine.checkpointChoices(cp).includes(engine.allCheckpointAnswers[id]));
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
  for (const [id, cp] of Object.entries(ch3.checkpoints)) {
    assert.ok(cp.length >= 10 && (cp.length - 2) % 4 === 0, "Invalid bilingual checkpoint: " + id);
    assert.ok(engine.checkpointChoices(cp).includes(engine.allCheckpointAnswers[id]));
    cp.forEach((s) => assert.ok(typeof s === "string" && s.trim()));
    assert.ok(id in engine.allCheckpointAnswers, "Missing answer key for Ch3 checkpoint: " + id);
  }
  for (const [k, pair] of Object.entries(ch3.diagrams)) {
    bilingual(pair);
    assert.ok(k);
  }
  for (const m of Object.keys(ch3MissionTopics)) {
    bilingual(ch3.tabs[m]);
    bilingual(ch3.missions[m].title);
    bilingual(ch3.missions[m].brief);
  }
  bilingual(ch3.common.scoutBadge);
  bilingual(ch3.common.scoutHint);
  for (const [id, cp] of Object.entries(ch4.checkpoints)) {
    assert.ok(cp.length >= 10 && (cp.length - 2) % 4 === 0, "Invalid bilingual checkpoint: " + id);
    assert.ok(engine.checkpointChoices(cp).includes(engine.allCheckpointAnswers[id]));
    cp.forEach((s) => assert.ok(typeof s === "string" && s.trim()));
    assert.ok(id in engine.allCheckpointAnswers, "Missing answer key for Ch4 checkpoint: " + id);
  }
  for (const [k, pair] of Object.entries(ch4.diagrams)) {
    bilingual(pair);
    assert.ok(k);
  }
  for (const m of Object.keys(ch4MissionTopics)) {
    bilingual(ch4.tabs[m]);
    bilingual(ch4.missions[m].title);
    bilingual(ch4.missions[m].brief);
  }
  for (const [id, cp] of Object.entries(ch5.checkpoints)) {
    assert.ok(cp.length >= 10 && (cp.length - 2) % 4 === 0, "Invalid bilingual checkpoint: " + id);
    assert.ok(engine.checkpointChoices(cp).includes(engine.allCheckpointAnswers[id]));
    cp.forEach((s) => assert.ok(typeof s === "string" && s.trim()));
    assert.ok(id in engine.allCheckpointAnswers, "Missing answer key for Ch5 checkpoint: " + id);
  }
  for (const [k, pair] of Object.entries(ch5.diagrams)) {
    bilingual(pair);
    assert.ok(k);
  }
  for (const m of Object.keys(ch5MissionTopics)) {
    bilingual(ch5.tabs[m]);
    bilingual(ch5.missions[m].title);
    bilingual(ch5.missions[m].brief);
  }
  for (const [id, cp] of Object.entries(ch6.checkpoints)) {
    assert.ok(cp.length >= 10 && (cp.length - 2) % 4 === 0, "Invalid bilingual checkpoint: " + id);
    assert.ok(engine.checkpointChoices(cp).includes(engine.allCheckpointAnswers[id]));
    cp.forEach((s) => assert.ok(typeof s === "string" && s.trim()));
    assert.ok(id in engine.allCheckpointAnswers, "Missing answer key for Ch6 checkpoint: " + id);
  }
  for (const [k, pair] of Object.entries(ch6.diagrams)) {
    bilingual(pair);
    assert.ok(k);
  }
  for (const m of Object.keys(ch6MissionTopics)) {
    bilingual(ch6.tabs[m]);
    bilingual(ch6.missions[m].title);
    bilingual(ch6.missions[m].brief);
  }
  for (const [id, cp] of Object.entries(ch7.checkpoints)) {
    assert.ok(cp.length >= 10 && (cp.length - 2) % 4 === 0, "Invalid bilingual checkpoint: " + id);
    assert.ok(engine.checkpointChoices(cp).includes(engine.allCheckpointAnswers[id]));
    cp.forEach((s) => assert.ok(typeof s === "string" && s.trim()));
    assert.ok(id in engine.allCheckpointAnswers, "Missing answer key for Ch7 checkpoint: " + id);
  }
  for (const [k, pair] of Object.entries(ch7.diagrams)) {
    bilingual(pair);
    assert.ok(k);
  }
  for (const m of Object.keys(ch7MissionTopics)) {
    bilingual(ch7.tabs[m]);
    bilingual(ch7.missions[m].title);
    bilingual(ch7.missions[m].brief);
  }
  for (const [id, cp] of Object.entries(ch8.checkpoints)) {
    assert.ok(cp.length >= 10 && (cp.length - 2) % 4 === 0, "Invalid bilingual checkpoint: " + id);
    assert.ok(engine.checkpointChoices(cp).includes(engine.allCheckpointAnswers[id]));
    cp.forEach((s) => assert.ok(typeof s === "string" && s.trim()));
    assert.ok(id in engine.allCheckpointAnswers, "Missing answer key for Ch8 checkpoint: " + id);
  }
  for (const [k, pair] of Object.entries(ch8.diagrams)) {
    bilingual(pair);
    assert.ok(k);
  }
  for (const m of Object.keys(ch8MissionTopics)) {
    bilingual(ch8.tabs[m]);
    bilingual(ch8.missions[m].title);
    bilingual(ch8.missions[m].brief);
  }
  for (const [id, cp] of Object.entries(ch9.checkpoints)) {
    assert.ok(cp.length >= 10 && (cp.length - 2) % 4 === 0, "Invalid bilingual checkpoint: " + id);
    assert.ok(engine.checkpointChoices(cp).includes(engine.allCheckpointAnswers[id]));
    cp.forEach((s) => assert.ok(typeof s === "string" && s.trim()));
    assert.ok(id in engine.allCheckpointAnswers, "Missing answer key for Ch9 checkpoint: " + id);
  }
  for (const [k, pair] of Object.entries(ch9.diagrams)) {
    bilingual(pair);
    assert.ok(k);
  }
  for (const m of Object.keys(ch9MissionTopics)) {
    bilingual(ch9.tabs[m]);
    bilingual(ch9.missions[m].title);
    bilingual(ch9.missions[m].brief);
  }
  for (const [id, cp] of Object.entries(ch10.checkpoints)) {
    assert.ok(cp.length >= 10 && (cp.length - 2) % 4 === 0, "Invalid bilingual checkpoint: " + id);
    assert.ok(engine.checkpointChoices(cp).includes(engine.allCheckpointAnswers[id]));
    cp.forEach((s) => assert.ok(typeof s === "string" && s.trim()));
    assert.ok(id in engine.allCheckpointAnswers, "Missing answer key for Ch10 checkpoint: " + id);
  }
  for (const [k, pair] of Object.entries(ch10.diagrams)) {
    bilingual(pair);
    assert.ok(k);
  }
  for (const m of Object.keys(ch10MissionTopics)) {
    bilingual(ch10.tabs[m]);
    bilingual(ch10.missions[m].title);
    bilingual(ch10.missions[m].brief);
  }
  for (const [id, cp] of Object.entries(ch11.checkpoints)) {
    assert.ok(cp.length >= 10 && (cp.length - 2) % 4 === 0, "Invalid bilingual checkpoint: " + id);
    assert.ok(engine.checkpointChoices(cp).includes(engine.allCheckpointAnswers[id]));
    cp.forEach((s) => assert.ok(typeof s === "string" && s.trim()));
    assert.ok(id in engine.allCheckpointAnswers, "Missing answer key for Ch11 checkpoint: " + id);
  }
  for (const [k, pair] of Object.entries(ch11.diagrams)) {
    bilingual(pair);
    assert.ok(k);
  }
  for (const m of Object.keys(ch11MissionTopics)) {
    bilingual(ch11.tabs[m]);
    bilingual(ch11.missions[m].title);
    bilingual(ch11.missions[m].brief);
  }
  for (const [id, cp] of Object.entries(ch12.checkpoints)) {
    assert.ok(cp.length >= 10 && (cp.length - 2) % 4 === 0, "Invalid bilingual checkpoint: " + id);
    assert.ok(engine.checkpointChoices(cp).includes(engine.allCheckpointAnswers[id]));
    cp.forEach((s) => assert.ok(typeof s === "string" && s.trim()));
    assert.ok(id in engine.allCheckpointAnswers, "Missing answer key for Ch12 checkpoint: " + id);
  }
  for (const [k, pair] of Object.entries(ch12.diagrams)) {
    bilingual(pair);
    assert.ok(k);
  }
  for (const m of Object.keys(ch12MissionTopics)) {
    bilingual(ch12.tabs[m]);
    bilingual(ch12.missions[m].title);
    bilingual(ch12.missions[m].brief);
  }
  for (const [id, cp] of Object.entries(ch13.checkpoints)) {
    assert.ok(cp.length >= 10 && (cp.length - 2) % 4 === 0, "Invalid bilingual checkpoint: " + id);
    assert.ok(engine.checkpointChoices(cp).includes(engine.allCheckpointAnswers[id]));
    cp.forEach((s) => assert.ok(typeof s === "string" && s.trim()));
    assert.ok(id in engine.allCheckpointAnswers, "Missing answer key for Ch13 checkpoint: " + id);
  }
  for (const [k, pair] of Object.entries(ch13.diagrams)) {
    bilingual(pair);
    assert.ok(k);
  }
  for (const m of Object.keys(ch13MissionTopics)) {
    bilingual(ch13.tabs[m]);
    bilingual(ch13.missions[m].title);
    bilingual(ch13.missions[m].brief);
  }
  for (const [id, cp] of Object.entries(ch14.checkpoints)) {
    assert.ok(cp.length >= 10 && (cp.length - 2) % 4 === 0, "Invalid bilingual checkpoint: " + id);
    assert.ok(engine.checkpointChoices(cp).includes(engine.allCheckpointAnswers[id]));
    cp.forEach((s) => assert.ok(typeof s === "string" && s.trim()));
    assert.ok(id in engine.allCheckpointAnswers, "Missing answer key for Ch14 checkpoint: " + id);
  }
  for (const [k, pair] of Object.entries(ch14.diagrams)) {
    bilingual(pair);
    assert.ok(k);
  }
  for (const m of Object.keys(ch14MissionTopics)) {
    bilingual(ch14.tabs[m]);
    bilingual(ch14.missions[m].title);
    bilingual(ch14.missions[m].brief);
  }
});

test("book-accuracy regression checks, 14-chapter learning dashboard, and 20-question mock exam", () => {
  // Book-audit regressions:
  // Ch5: plain JSON + stringifyBigInt preserves 64-bit ID precision
  assert.equal(
    simulateFormatsJson({ format: "plain_json_unvalidated", stringifyBigInt: true, crossLangFleet: true }).idPrecisionOk,
    true,
  );
  // Ch8: XA 2PC fails via in-doubt lock blocking, not duplicate side effects
  const xaRep = simulateDistributedTx({ mode: "xa_2pc_cross_system", idempotencyKey: false, coordinatorCrash: true });
  assert.equal(xaRep.duplicateSideEffects, 0);
  assert.equal(xaRep.inDoubtLockedRows, 480);
  // Ch10: dictator and fetch-and-add fail termination/liveness on crash, not safety
  assert.equal(
    simulateConsensusFaces({ mode: "naive_dictator", strictMajorityQuorum: false, nodeCrashDrill: true }).safetyPreserved,
    true,
  );
  assert.equal(
    simulateConsensusFaces({ mode: "fetch_and_add_n3", strictMajorityQuorum: false, nodeCrashDrill: true }).safetyPreserved,
    true,
  );
  // Ch11: raw MapReduce matches 185 min in ch11.json copy
  assert.equal(
    simulateDataflowShuffle({ mode: "raw_mapreduce_jobs", secondarySortMerge: false, petabyteJoinLoad: true }).jobDurationMin,
    185,
  );

  // Dashboard summary & Markdown report
  const w = freshWorld();
  const s0 = computeLearningSummary(w);
  assert.equal(s0.clearedIslands, 0);
  assert.equal(s0.allCleared, false);
  assert.equal(s0.totalTopics, 325);
  assert.equal(s0.totalCards, 133);
  assert.equal(s0.parts.reduce((acc, p) => acc + p.totalTopics, 0), 325);
  assert.equal(s0.nextUnfinished, 1);
  const md = buildMarkdownReport(w, false, { 1: "Trade-Offs in Data Systems Architecture" });
  assert.ok(md.includes("325") && md.includes("Trade-Offs in Data Systems Architecture"));

  // Stratified 20-question cross-chapter mock exam
  const qIds = generateExamQuestionIds("all", 20, 42);
  assert.equal(qIds.length, 20);
  assert.equal(new Set(qIds).size, 20);
  const byPartCounts = [0, 0, 0];
  for (const id of qIds) {
    const ch = allReviewCards.find((c) => c.id === id).chapter;
    if (ch <= 5) byPartCounts[0]++;
    else if (ch <= 10) byPartCounts[1]++;
    else byPartCounts[2]++;
  }
  assert.deepEqual(byPartCounts, [7, 7, 6]);

  // Grading + syncing missed questions into mistake notebook
  const answers = {};
  for (let i = 0; i < qIds.length; i++) {
    const id = qIds[i];
    const right = engine.allCheckpointAnswers[id];
    answers[id] = i < 16 ? right : right === 0 ? 1 : 0;
  }
  const grade = gradeExam(qIds, answers);
  assert.equal(grade.correct, 16);
  assert.equal(grade.pct, 80);
  assert.equal(grade.passed, true);
  assert.equal(grade.missedIds.length, 4);
  assert.equal(addExamMistakesToNotebook(w, grade.missedIds), 4);
  assert.equal(addExamMistakesToNotebook(w, grade.missedIds), 0);
  assert.equal(w.missedCheckpoints.length, 4);

  // Learn-first book briefings cover ALL 14 chapters and ALL 65 missions with full bilingual content
  assert.equal(Object.keys(chapterPrimers).length, 14);
  assert.equal(Object.keys(missionLessons).length, 65);
  for (let ch = 1; ch <= 14; ch++) {
    const overview = chapterPrimers[ch];
    assert.ok(overview && overview.length === 2 && overview[0].trim() && overview[1].trim(), "Missing primer ch" + ch);
    assert.ok(lessonsForChapter(ch).length >= 3, "Expected >=3 lessons for ch" + ch);
  }
  for (const [k, l] of Object.entries(missionLessons)) {
    assert.ok(k in engine.allCheckpointAnswers, "Lesson key must be valid first checkpoint: " + k);
    assert.ok(l.title[0].trim() && l.title[1].trim());
    assert.ok(l.summary[0].trim() && l.summary[1].trim());
    assert.equal(l.points.length, 3);
    l.points.forEach((pt) => assert.ok(pt[0].trim() && pt[1].trim()));
    assert.ok(l.takeaway[0].trim() && l.takeaway[1].trim());
  }
  resetReadLessons();
  const unread = renderMissionLessonHtml("cp_backend", 0, true, true);
  assert.equal(unread.waitingForRead, true);
  assert.ok(unread.html.includes("lessonRead-cp_backend"));
  assert.ok(unread.html.includes("lesson-diagram") && unread.html.includes("<svg"));
  markLessonRead("cp_backend");
  const read = renderMissionLessonHtml("cp_backend", 0, true, true);
  assert.equal(read.waitingForRead, false);
  assert.ok(read.html.includes("lesson-folded"));
  assert.ok(!read.html.includes(" open>"));

  // Visual principle micro-diagrams cover all 65 missions in both EN and ZH
  assert.equal(Object.keys(missionDiagrams).length, 65);
  for (const k of Object.keys(missionLessons)) {
    assert.ok(k in missionDiagrams, "Missing SVG diagram for mission: " + k);
    const svgEn = renderMissionDiagramHtml(k, false);
    const svgZh = renderMissionDiagramHtml(k, true);
    assert.ok(svgEn.includes("<svg") && svgEn.includes("</svg>"), "Invalid EN SVG for " + k);
    assert.ok(svgZh.includes("<svg") && svgZh.includes("</svg>"), "Invalid ZH SVG for " + k);
  }

  // Every mission checkpoint maps cleanly to a valid lesson point index (0..2)
  const nonPrefaceCps = Object.keys(engine.allCheckpointAnswers).filter((id) => !id.startsWith("cp_pref_"));
  assert.equal(Object.keys(checkpointPointMap).length, nonPrefaceCps.length);
  for (const cpId of nonPrefaceCps) {
    assert.ok(cpId in checkpointPointMap, "Missing cpPoints entry for " + cpId);
    const idx = pointIndexForCheckpoint(cpId);
    assert.ok(idx === 0 || idx === 1 || idx === 2, "Out-of-range point idx for " + cpId);
  }

  // Wrong-answer review loop auto-expands folded briefing and highlights matching point
  highlightLessonPoint("cp_backend", 1, "cp_derived");
  assert.deepEqual(getLessonPointHint(), { lessonKey: "cp_backend", pointIdx: 1, cpId: "cp_derived" });
  const reviewing = renderMissionLessonHtml("cp_backend", 0, true, true);
  assert.ok(reviewing.html.includes("lesson-reviewing") && reviewing.html.includes(" open>"));
  assert.ok(reviewing.html.includes('data-point-idx="1" class="lesson-point-hit"'));
  clearLessonPointHint("cp_derived");
  assert.equal(getLessonPointHint(), null);

  // Uncharted Waters II/IV 32-bar polyphonic scores (Sea, Harbor, Storm Strait, Endless Sea) & 3-level volume controls
  assert.equal(Math.round(midiToHz(69)), 440);
  assert.ok(
    TRACKS.sea.steps.length === 192 &&
      TRACKS.harbor.steps.length === 192 &&
      TRACKS.storm.steps.length === 256 &&
      TRACKS.endless.steps.length === 192,
  );
  assert.equal(TRACKS.sea.leadVoice, "flute");
  assert.equal(TRACKS.sea.counterVoice, "oboe");
  assert.equal(TRACKS.harbor.leadVoice, "flute");
  assert.equal(TRACKS.harbor.counterVoice, "oboe");
  assert.equal(TRACKS.harbor.pluckStyle, "nylon");
  assert.equal(TRACKS.storm.leadVoice, "organ");
  assert.equal(TRACKS.endless.leadVoice, "strings");
  assert.equal(TRACKS.endless.pluckStyle, "harp");
  for (const scene of ["sea", "harbor", "isles", "storm", "endless", "orient"]) {
    const audioPath = "docs/ddia_game/" + TRACK_AUDIO_URLS[scene];
    assert.ok(readFileSync(audioPath).length > 100000, "Missing or tiny SoundFont MP3: " + audioPath);
  }
  for (const scene of ["sea", "harbor", "storm", "endless"]) {
    const tr = TRACKS[scene];
    assert.ok(tr.steps.some((s) => s.counter), "Missing counter-melody in " + scene);
    assert.ok(tr.steps.some((s) => s.pad), "Missing warm pad in " + scene);
    if (scene === "harbor") {
      assert.ok(tr.steps.every((s) => !s.perc), "Misty Harbor should stay serene without percussion");
    } else {
      assert.ok(tr.steps.some((s) => s.perc), "Missing nautical percussion in " + scene);
    }
    assert.ok(tr.steps.some((s) => s.grace !== undefined), "Missing grace note in " + scene);
  }
  assert.ok(getAudioEngine() === "synth" || getAudioEngine() === "soundfont");
  assert.equal(audioSceneFor("map", 1), "sea");
  assert.equal(audioSceneFor("map", 6), "isles");
  assert.equal(audioSceneFor("map", 7), "isles");
  assert.equal(audioSceneFor("map", 8), "storm");
  assert.equal(audioSceneFor("lab", 9), "storm");
  assert.equal(audioSceneFor("port", 10), "storm");
  assert.equal(audioSceneFor("map", 11), "endless");
  assert.equal(audioSceneFor("lab", 12), "orient");
  assert.equal(audioSceneFor("port", 14), "orient");
  assert.equal(audioSceneFor("lab", 1), "harbor");
  assert.equal(audioSceneFor("lab", 7), "isles");
  assert.equal(audioSceneFor("book", 12), "harbor");
  assert.equal(getAudioScene(), "sea");
  setAudioScene("storm");
  assert.equal(getAudioScene(), "storm");
  setAudioScene("endless");
  assert.equal(getAudioScene(), "endless");
  setAudioScene("harbor");
  assert.equal(getAudioScene(), "harbor");
  setBgmLevel("normal");
  assert.equal(getBgmLevel(), "normal");
  assert.ok(bgmGainFor("normal") > bgmGainFor("low") && bgmGainFor("low") > bgmGainFor("mute"));
  assert.equal(cycleBgmLevel(), "low");
  assert.equal(isBgmEnabled(), true);
  assert.equal(cycleBgmLevel(), "mute");
  assert.equal(isBgmEnabled(), false);
  assert.equal(cycleBgmLevel(), "normal");
  assert.equal(isBgmEnabled(), true);
  const prevSfx = isSfxEnabled();
  assert.equal(toggleSfx(), !prevSfx);
  assert.equal(toggleSfx(), prevSfx);
  playSfx("fanfare");
});

test("handbook, inline review diagrams, 5 interactive step labs, and 10 nautical achievement medals", () => {
  // 1. All 131 non-preface checkpoints resolve to a registered mission lesson & render inline diagram cards
  const nonPrefaceCps = Object.keys(engine.allCheckpointAnswers).filter((id) => !id.startsWith("cp_pref_"));
  assert.equal(nonPrefaceCps.length, 131);
  for (const cpId of nonPrefaceCps) {
    const lk = lessonKeyForCheckpoint(cpId);
    assert.ok(lk && lk in missionLessons, "Unmapped checkpoint in lessonKeyForCheckpoint: " + cpId);
  }
  const inlineOpen = renderInlineLessonCardHtml("cp_derived", true, true);
  assert.ok(inlineOpen.includes("review-lesson-ref") && inlineOpen.includes(" open>"));
  assert.ok(inlineOpen.includes("<svg") && inlineOpen.includes("lesson-point-hit"));
  const inlineClosed = renderInlineLessonCardHtml("cp_derived", false, false);
  assert.ok(inlineClosed.includes("review-lesson-ref") && !inlineClosed.includes(" open>"));

  // 2. Full Study Handbook renders all 14 chapters / 65 briefings, filters cleanly, and exports Markdown
  const w0 = freshWorld();
  resetHandbookState();
  const hbAll = renderHandbookHtml(w0, true, { 1: "Chapter 1" });
  assert.ok(hbAll.includes("65") && hbAll.includes("<svg") && hbAll.includes("exportHandbook"));
  setHandbookPart("part2");
  const hbP2 = renderHandbookHtml(w0, false, {});
  assert.ok(hbP2.includes("<h3>06.") && !hbP2.includes("<h3>01."));
  setHandbookChapter(9);
  const hbCh9 = renderHandbookHtml(w0, false, {});
  assert.ok(hbCh9.includes("<h3>09.") && !hbCh9.includes("<h3>06."));
  setHandbookPart("all");
  setHandbookQuery("fencing");
  const hbSearch = renderHandbookHtml(w0, false, {});
  assert.ok(hbSearch.includes("<h3>09.") && hbSearch.includes("Fencing"));
  resetHandbookState();
  const mdZh = buildFullHandbookMarkdown(true, { 1: "Chapter 1" });
  const mdEn = buildFullHandbookMarkdown(false, { 1: "Trade-Offs in Data Systems Architecture" });
  assert.ok(mdZh.includes("## 01.") && mdZh.includes("## 14.") && mdEn.includes("## 14."));

  // 3. 10 Interactive Step-by-Step Animated SVG Algorithm Labs (spanning all 3 Parts of DDIA)
  assert.equal(ANIM_LAB_IDS.length, 10);
  assert.equal((hbAll.match(/class="anim-jump-btn"/g) || []).length, 10);
  resetAllAnimLabs();
  for (const id of ANIM_LAB_IDS) {
    assert.ok(isAnimLab(id) && id in missionLessons, "AnimLab must match a mission firstCheckpointId: " + id);
    const route = ANIM_LAB_ROUTES[id];
    assert.ok(route && route.chapter >= 1 && route.chapter <= 14 && route.tab.length > 0);
    assert.deepEqual(getAnimLabState(id), { step: 0, mode: 0 });
    stepAnimLab(id, 1);
    assert.equal(getAnimLabState(id).step, 1);
    setAnimLabMode(id, 1);
    assert.deepEqual(getAnimLabState(id), { step: 0, mode: 1 });
    for (let s = 0; s < 5; s++) {
      const zhHtml = renderAnimLabHtml(id, true);
      const enHtml = renderAnimLabHtml(id, false);
      assert.ok(zhHtml.includes("anim-svg") && zhHtml.includes("<svg") && zhHtml.includes("</svg>"));
      assert.ok(enHtml.includes("anim-svg") && enHtml.includes("<svg") && enHtml.includes("</svg>"));
      stepAnimLab(id, 1);
    }
    assert.equal(getAnimLabState(id).step, 4);
    resetAnimLab(id);
    assert.equal(getAnimLabState(id).step, 0);
  }
  assert.equal(renderAnimLabHtml("not_an_anim_lab", true), "");
  resetAllAnimLabs();

  // 4. 10 Nautical Achievement Medals
  const a0 = computeAchievements(w0);
  assert.equal(a0.totalCount, 10);
  assert.equal(a0.unlockedCount, 0);
  const wPref = freshWorld();
  wPref.ch1Checkpoints.push(...engine.prefaceCheckpoints);
  const aPref = computeAchievements(wPref);
  assert.equal(aPref.unlockedCount, 1);
  assert.equal(aPref.medals.find((m) => m.id === "preface_compass").unlocked, true);

  const wFull = freshWorld();
  wFull.ch1Checkpoints = Object.keys(engine.allCheckpointAnswers);
  wFull.masteredTopics = [...engine.playableLeafTopics];
  wFull.ch1SynthesisPassed = true;
  wFull.ch2SynthesisPassed = true;
  wFull.ch3SynthesisPassed = true;
  wFull.ch4SynthesisPassed = true;
  wFull.ch5SynthesisPassed = true;
  wFull.ch6SynthesisPassed = true;
  wFull.ch7SynthesisPassed = true;
  wFull.ch8SynthesisPassed = true;
  wFull.ch9SynthesisPassed = true;
  wFull.ch10SynthesisPassed = true;
  wFull.ch11SynthesisPassed = true;
  wFull.ch12SynthesisPassed = true;
  wFull.ch13SynthesisPassed = true;
  wFull.ch14SynthesisPassed = true;
  const aFull = computeAchievements(wFull);
  assert.equal(aFull.unlockedCount, 10);
  const medalsHtml = renderAchievementsHtml(wFull, true);
  assert.ok(medalsHtml.includes("medals-grid") && medalsHtml.includes("grand_admiral"));

  // 5. External Wikipedia concept references cover ALL 65 missions and ALL 61 glossary terms
  const { terms } = JSON.parse(readFileSync("docs/ddia_game/catalog.json", "utf8"));
  for (const [ck, c] of Object.entries(allReferenceConcepts)) {
    assert.ok(c.label[0]?.trim() && c.label[1]?.trim(), "Missing bilingual label for concept: " + ck);
    assert.ok(c.en.startsWith("https://en.wikipedia.org/wiki/"), "Invalid EN Wiki URL for " + ck);
    if (c.zh) assert.ok(c.zh.startsWith("https://zh.wikipedia.org/wiki/"), "Invalid ZH Wiki URL for " + ck);
  }
  for (const mk of Object.keys(missionLessons)) {
    const refsEn = referencesForMission(mk, false);
    const refsZh = referencesForMission(mk, true);
    assert.ok(refsEn.length >= 1 && refsZh.length === refsEn.length, "Missing references for mission: " + mk);
    for (const rk of missionReferenceKeys[mk]) {
      assert.ok(rk in allReferenceConcepts, "Unknown concept key " + rk + " in mission " + mk);
    }
  }
  for (const termEn of Object.keys(terms)) {
    assert.ok(termEn in termReferenceKeys, "Missing Wikipedia link mapping for glossary term: " + termEn);
    const refZh = referenceForTerm(termEn, true);
    const refEn = referenceForTerm(termEn, false);
    assert.ok(refZh && refEn && refEn.url.startsWith("https://en.wikipedia.org/wiki/"));
  }
  const lsmRefZh = renderMissionReferencesHtml("cp4_sstable_memtable", true);
  const lsmRefEn = renderMissionReferencesHtml("cp4_sstable_memtable", false);
  assert.ok(lsmRefZh.includes('target="_blank"') && lsmRefZh.includes('rel="noopener noreferrer"') && lsmRefZh.includes("zh.wikipedia.org"));
  assert.ok(lsmRefEn.includes("en.wikipedia.org"));
  assert.ok(renderTermReferenceLinkHtml("CAP theorem", true).includes("zh.wikipedia.org"));
  assert.ok(mdEn.includes("https://en.wikipedia.org/wiki/"));
});

test("interactive harbor guidance stories cover all 13 other chapters (Ch1-5, Ch7-14) with valid roles, SVG routes, choices, and workbench launches", () => {
  const {
    STORY_CHAPTERS,
    HARBOR_STORIES,
    HARBOR_ROLE_COORDS,
    STORY_EXPLORE_TOPICS,
    isStoryChapter,
    startHarborStory,
    exitHarborStory,
    getActiveStoryChapter,
    getHarborStoryState,
    isHarborStoryCompleted,
    resetAllHarborStories,
    setHarborStoryRole,
    prevHarborStoryStop,
    advanceHarborStoryAction,
    answerHarborStoryChoice,
    harborStoryCtaLabel,
    harborStoryReplayLabel,
    renderHarborStoryMarkersHtml,
    renderHarborStoryPanelHtml,
  } = engine;

  assert.deepEqual(STORY_CHAPTERS, [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14]);
  assert.equal(isStoryChapter(6), false);
  assert.equal(isStoryChapter(1), true);
  assert.equal(isStoryChapter(14), true);
  assert.ok(harborStoryReplayLabel(false).length > 3 && harborStoryReplayLabel(true).length > 3);

  const catalog = JSON.parse(readFileSync("docs/ddia_game/catalog.json", "utf8"));
  const catalogIds = new Set(catalog.entries.map((row) => row[2]));

  const validTabsByCh = {
    1: new Set([...engine.missions, "synthesis"]),
    2: new Set([...engine.ch2Missions, "synthesis"]),
    3: new Set([...engine.ch3Missions, "synthesis"]),
    4: new Set([...engine.ch4Missions, "synthesis"]),
    5: new Set([...engine.ch5Missions, "synthesis"]),
    7: new Set([...engine.ch7Missions, "synthesis"]),
    8: new Set([...engine.ch8Missions, "synthesis"]),
    9: new Set([...engine.ch9Missions, "synthesis"]),
    10: new Set([...engine.ch10Missions, "synthesis"]),
    11: new Set([...engine.ch11Missions, "synthesis"]),
    12: new Set([...engine.ch12Missions, "synthesis"]),
    13: new Set([...engine.ch13Missions, "synthesis"]),
    14: new Set([...engine.ch14Missions, "synthesis"]),
  };

  resetAllHarborStories();
  const dummyReadBtn = (ch, anchor) => `<button data-action="read-${ch}/${anchor}">Read</button>`;

  for (const ch of STORY_CHAPTERS) {
    const story = HARBOR_STORIES[ch];
    const chJson = JSON.parse(readFileSync(`docs/ddia_game/ch${ch}.json`, "utf8"));
    const jsonRoles = Object.keys(chJson.harbor.roles);
    const coordRoles = Object.keys(HARBOR_ROLE_COORDS[ch]);

    assert.deepEqual(coordRoles.sort(), [...jsonRoles].sort(), `Role mismatch for Ch.${ch}`);
    assert.equal(story.chapter, ch);
    assert.equal(story.stops.length, 8, `Expected 8 stops in Ch.${ch}`);
    assert.ok(story.ctaLabel[0].trim() && story.ctaLabel[1].trim());
    assert.ok(story.title[0].trim() && story.title[1].trim());
    assert.ok(story.glossaryTitle[0].trim() && story.glossaryBody[1].trim());

    // All explore topics must be real catalog leaf IDs
    assert.ok(STORY_EXPLORE_TOPICS[ch].length >= 1, `Missing explore topics for Ch.${ch}`);
    for (const slug of STORY_EXPLORE_TOPICS[ch]) {
      assert.ok(catalogIds.has(slug), `Unknown catalog topic '${slug}' in Ch.${ch} harbor story`);
    }

    // Validate every stop's roles, routes, choices, and launch tabs
    for (const [idx, stop] of story.stops.entries()) {
      assert.ok(jsonRoles.includes(stop.focusRole), `Invalid focusRole '${stop.focusRole}' in Ch.${ch} stop ${idx}`);
      for (const rKey of jsonRoles) {
        assert.ok(rKey in stop.pinStates, `Missing pinState for '${rKey}' in Ch.${ch} stop ${idx}`);
      }
      for (const rt of stop.routes) {
        assert.ok(jsonRoles.includes(rt.from) && jsonRoles.includes(rt.to), `Invalid route in Ch.${ch} stop ${idx}`);
      }
      if (stop.kind === "launch") {
        assert.ok(stop.launches && stop.launches.length === 3, `Expected 3 launch buttons in Ch.${ch}`);
        for (const l of stop.launches) {
          assert.ok(validTabsByCh[ch].has(l.tab), `Invalid launch tab '${l.tab}' in Ch.${ch}`);
        }
      }
    }

    // Full interactive playthrough of Ch.N from stop 0 -> stop 7
    assert.equal(isHarborStoryCompleted(ch), false);
    assert.ok(!harborStoryCtaLabel(ch, false).includes("✓"));
    startHarborStory(ch);
    assert.equal(getActiveStoryChapter(), ch);
    assert.equal(getHarborStoryState().stage, 0);

    // Inspect another harbor building pin mid-story
    const altRole = jsonRoles.find((r) => r !== story.stops[0].focusRole) ?? jsonRoles[0];
    setHarborStoryRole(altRole);
    assert.equal(getHarborStoryState().role, altRole);

    for (let s = 0; s < story.stops.length; s++) {
      const stop = story.stops[s];
      assert.equal(getHarborStoryState().stage, s);

      // Render both EN and ZH markers + panel HTML cleanly
      const markersEn = renderHarborStoryMarkersHtml(ch, false);
      const markersZh = renderHarborStoryMarkersHtml(ch, true);
      const panelEn = renderHarborStoryPanelHtml(ch, false, dummyReadBtn);
      const panelZh = renderHarborStoryPanelHtml(ch, true, dummyReadBtn);
      assert.ok(markersEn.includes(`<svg class="routes"`) && markersEn.includes(`ch${ch}role-`));
      assert.ok(markersZh.includes(`<svg class="routes"`) && !markersZh.includes("undefined"));
      assert.ok(panelEn.includes(`mission teaching`) && !panelEn.includes("undefined"));
      assert.ok(panelZh.includes(`${s + 1}/${story.stops.length}`) && !panelZh.includes("undefined"));

      if (stop.kind === "action") {
        advanceHarborStoryAction();
        // Verify previous button works from stop 1
        if (s === 0) {
          prevHarborStoryStop();
          assert.equal(getHarborStoryState().stage, 0);
          advanceHarborStoryAction();
        }
      } else if (stop.kind === "predict") {
        const rightChoice = stop.choices.find((c) => c.correct);
        assert.ok(rightChoice, `Missing correct predict choice in Ch.${ch} stop ${s}`);
        const res = answerHarborStoryChoice(rightChoice.id);
        assert.equal(res.outcome, "ok");
        assert.equal(res.advanced, true);
      } else if (stop.kind === "choose" || stop.kind === "transfer") {
        const wrongChoice = stop.choices.find((c) => !c.correct);
        const rightChoice = stop.choices.find((c) => c.correct);
        assert.ok(wrongChoice && rightChoice, `Missing right/wrong choice in Ch.${ch} stop ${s}`);
        // Wrong pick stays on stop with hint
        const badRes = answerHarborStoryChoice(wrongChoice.id);
        assert.equal(badRes.outcome, "wrong");
        assert.equal(badRes.advanced, false);
        assert.equal(getHarborStoryState().stage, s);
        assert.ok(renderHarborStoryPanelHtml(ch, false, dummyReadBtn).includes("choice-wrong"));
        // Right pick advances
        const okRes = answerHarborStoryChoice(rightChoice.id);
        assert.equal(okRes.outcome, "ok");
        assert.equal(okRes.advanced, true);
        if (s === story.stops.length - 2) {
          assert.equal(okRes.completedNow, true);
          assert.ok(okRes.exploreTopics.length >= 1);
        }
      }
    }

    assert.equal(isHarborStoryCompleted(ch), true);
    assert.ok(harborStoryCtaLabel(ch, true).includes("✓"));
    exitHarborStory();
    assert.equal(getActiveStoryChapter(), null);
  }

  resetAllHarborStories();

  // Also verify Preface Isle (Ch. 00) 4-step interactive launch tour
  const {
    PREFACE_TOUR,
    PREFACE_ROLE_COORDS,
    isPrefaceTourActive,
    isPrefaceTourCompleted,
    getPrefaceTourState,
    startPrefaceTour,
    exitPrefaceTour,
    setPrefaceTourRole,
    prevPrefaceTourStop,
    advancePrefaceTourAction,
    answerPrefaceTourChoice,
    prefaceTourCtaLabel,
    renderPrefaceTourMarkersHtml,
    renderPrefaceTourPanelHtml,
  } = engine;

  assert.equal(PREFACE_TOUR.stops.length, 4);
  assert.deepEqual(Object.keys(PREFACE_ROLE_COORDS).sort(), Object.keys(PREFACE_TOUR.roles).sort());
  assert.equal(isPrefaceTourActive(), false);
  assert.equal(isPrefaceTourCompleted(), false);
  assert.ok(!prefaceTourCtaLabel(false).includes("✓"));

  startPrefaceTour();
  assert.equal(isPrefaceTourActive(), true);
  assert.equal(getPrefaceTourState().stage, 0);
  setPrefaceTourRole("lab");
  assert.equal(getPrefaceTourState().role, "lab");

  for (let s = 0; s < PREFACE_TOUR.stops.length; s++) {
    const stop = PREFACE_TOUR.stops[s];
    assert.equal(getPrefaceTourState().stage, s);
    const mEn = renderPrefaceTourMarkersHtml(false);
    const mZh = renderPrefaceTourMarkersHtml(true);
    const pEn = renderPrefaceTourPanelHtml(false, dummyReadBtn);
    const pZh = renderPrefaceTourPanelHtml(true, dummyReadBtn);
    assert.ok(mEn.includes('<svg class="routes"') && mEn.includes("ch0role-chart"));
    assert.ok(mZh.includes('<svg class="routes"') && !mZh.includes("undefined"));
    assert.ok(pEn.includes(`${s + 1}/4`) && !pEn.includes("undefined"));
    assert.ok(pZh.includes(`${s + 1}/4`) && !pZh.includes("undefined"));

    if (stop.kind === "action") {
      advancePrefaceTourAction();
      if (s === 0) {
        prevPrefaceTourStop();
        assert.equal(getPrefaceTourState().stage, 0);
        advancePrefaceTourAction();
      }
    } else if (stop.kind === "choose") {
      const bad = stop.choices.find((c) => !c.correct);
      const good = stop.choices.find((c) => c.correct);
      assert.ok(bad && good);
      assert.equal(answerPrefaceTourChoice(bad.id).advanced, false);
      assert.ok(renderPrefaceTourPanelHtml(false, dummyReadBtn).includes("choice-wrong"));
      const ok = answerPrefaceTourChoice(good.id);
      assert.equal(ok.advanced, true);
      assert.equal(ok.completedNow, true);
    }
  }
  assert.equal(isPrefaceTourCompleted(), true);
  assert.ok(prefaceTourCtaLabel(true).includes("✓"));
  exitPrefaceTour();
  assert.equal(isPrefaceTourActive(), false);
  resetAllHarborStories();
});


test("P0 discovery coverage: all ordinary missions can unlock independently, with explicit study-first and completed progress", () => {
  const cards = engine.allReviewCards;
  const groups = new Map();
  for (const c of cards.filter(c => /^ch\d+go-/.test(c.labAction))) {
    groups.set(c.labAction, [...(groups.get(c.labAction) ?? []), c]);
  }
  const visited = new Set();
  for (const [action, group] of groups) {
    const ids = group.map(c => c.id);
    assert.equal(engine.shouldRevealLesson(ids, [], new Set()), false, action);
    assert.equal(engine.shouldRevealLesson(ids, [], new Set([ids[0]])), true, action);
    assert.equal(engine.shouldRevealLesson(ids, [ids[0]], new Set()), true, action);
    assert.equal(engine.shouldRevealLesson(ids, [], new Set(["other-mission"])), false, action);
    visited.add(group[0].chapter);
  }
  assert.deepEqual([...visited].sort((a,b)=>a-b), Array.from({length:14},(_,i)=>i+1));
  assert.equal(engine.shouldRevealLesson([], [], new Set()), true);
  for (const zh of [true,false]) {
    const markup=engine.discoveryPrompt(zh);
    assert.match(markup,/data-action="discoveryStudy"/);
    assert.match(markup,/data-action="discoveryControls"/);
    assert.doesNotMatch(markup,/cp-opts/);
  }
});

test("P0 chapter challenges: two fixed workloads change viable architecture in all non-RYW chapters", () => {
  const chs=Object.keys(engine.chapterChallenges).map(Number);
  assert.deepEqual(chs, Array.from({length:14},(_,i)=>i+1).filter(ch=>ch!==6));
  for (const ch of chs) {
    const {tab,scenarios}=engine.chapterChallenges[ch];
    assert.ok(engine.allReviewCards.some(c=>c.labAction===`ch${ch}go-${tab}`),`Chapter ${ch} linked to valid mission`);
    assert.equal(scenarios.length,2);
    const winners=scenarios.map(s=>{
      const passed=[];
      for (const o of s.options) {
        const values=o.run();
        assert.equal(values.length,s.metrics.length);
        assert.ok(values.every(Number.isFinite));
        assert.deepEqual(values,o.run(),`Chapter ${ch} deterministic`);
        if(engine.scenarioPasses(s,values)) passed.push(o.id);
      }
      assert.ok(passed.length>0 && passed.length<s.options.length,`Chapter ${ch}/${s.id} offers meaningful decisions; winners: ${passed}`);
      const option=s.options[0];
      for(const zh of [true,false]) {
        const initial=engine.renderChapterChallenges(ch,s.id,{},zh);
        const tested=engine.renderChapterChallenges(ch,s.id,{[`${ch}:${s.id}`]:{[option.id]:option.run()}},zh);
        assert.doesNotMatch(initial,/<tbody>/);
        assert.match(tested,/<tbody><tr>/);
        assert.equal((tested.match(/<tbody>[\s\S]*?<\/tbody>/)?.[0].match(/<tr>/g)??[]).length,1);
      }
      return passed;
    });
    assert.ok(winners[0].every(id=>!winners[1].includes(id)),`Chapter ${ch} must not have a universally winning strategy`);
  }
});

test("P0 four-option contextual checkpoints in every chapter", () => {
  for (let ch=1;ch<=14;ch++) {
    const cards=engine.allReviewCards.filter(c=>c.chapter===ch && engine.checkpointChoices(c.cp).length===4);
    assert.ok(cards.length>=2,`Chapter ${ch} needs at least two four-option questions`);
    for(const c of cards) {
      assert.ok(engine.checkpointChoices(c.cp).includes(engine.allCheckpointAnswers[c.id]));
      for(const zh of [true,false]) {
        const options=engine.checkpointChoices(c.cp).map(i=>engine.checkpointOption(c.cp,i,zh));
        assert.equal(new Set(options).size,4);
        for(const i of engine.checkpointChoices(c.cp)) assert.ok(engine.checkpointFeedback(c.cp,i,zh).trim());
      }
    }
  }
});

test("Treasure expeditions cover every chapter and require evidence, not clicks", () => {
  const world = freshWorld();
  const before = structuredClone(world);
  for (let ch = 1; ch <= 14; ch++) {
    const log = world.treasureLog;
    const scenarios = engine.treasureScenarios(ch);
    assert.equal(scenarios.length, ch === 6 ? 3 : 2);
    assert.equal(engine.testRelic(log,ch,0,0),null);
    assert.equal(engine.discoverClue(log,ch,0),true);
    assert.equal(engine.discoverClue(log,ch,0),false);
    assert.doesNotMatch(engine.renderTreasureRumor(log,ch,true),/relicOpen-/);
    assert.equal(engine.discoverClue(log,ch,1),true);
    assert.match(engine.renderTreasureRumor(log,ch,true),/relicOpen-/);
    assert.equal(engine.foundRelic(log,ch),false);
    for (const [i,s] of scenarios.entries()) {
      const wins=s.options.map(o=>engine.scenarioPasses(s,o.run()));
      const loser=wins.indexOf(false), winner=wins.indexOf(true);
      assert.ok(loser>=0 && winner>=0, `Chapter ${ch} case ${i}`);
      for (const zh of [false,true]) {
        const prior=engine.renderTreasureHunt(log,ch,i,null,null,zh);
        assert.doesNotMatch(prior,/<tbody>/);
        assert.match(prior,/data-action="relicTest" disabled/);
      }
      const fail=engine.testRelic(log,ch,i,loser);
      assert.equal(fail.passed,false);
      assert.equal(engine.treasureProgress(log,ch).solved[i],-1);
      assert.match(engine.renderTreasureHunt(log,ch,i,loser,fail,true),/<tbody>/);
      const pass=engine.testRelic(log,ch,i,winner);
      assert.equal(pass.passed,true);
      assert.deepEqual(pass.values,s.options[winner].run());
      assert.equal(engine.foundRelic(log,ch),i===scenarios.length-1);
    }
  }
  assert.equal(engine.relicCount(world.treasureLog),14);
  assert.deepEqual({...world,treasureLog:{}},before);
  assert.deepEqual(restore(JSON.stringify(world)).treasureLog,world.treasureLog);
  delete before.treasureLog;
  assert.deepEqual(restore(JSON.stringify(before)).treasureLog,{});
  assert.equal(engine.validTreasureLog({15:{clues:3,solved:[0,0]}}),false);
  assert.equal(engine.validTreasureLog({1:{clues:1,solved:[0,-1]}}),false);
  assert.equal(engine.validTreasureLog({6:{clues:3,solved:[0,9,0]}}),false);
});

// Deployment fixtures use the same architectural choices as the original
// chapter tests. Expedition workloads may change but these choices must not.
function expeditionFleet() {
  const w=freshWorld();
  w.ch1Deployments.cloud={hosting:"cloud_native",workload:"spiky",finops:true,outage:true};
  w.ch2Deployments.scalability={arch:"shared_nothing",loadX:10,decoupleQueues:true};
  w.ch3Deployments.relational_doc={mode:"hybrid_rel_json",starWarehouse:true,manyToManyLoad:true};
  w.ch4Deployments.btree_compare={mode:"btree_wal_cow",readHeavyMix:true,crashDrill:true};
  w.ch5Deployments.formats_json={format:"json_schema_or_bin",stringifyBigInt:true,crossLangFleet:true};
  w.deployment={policy:"position",lag:100,second:true,storm:true};
  w.ch7Deployments.secondary_idx={mode:"global_async_term",readHeavySecondary:true};
  w.ch8Deployments.serializable={mode:"ssi_optimistic",shortTransactions:true,mixedReadWrite:true};
  w.ch9Deployments.unreliable_networks={mode:"adaptive_phi_app_ack",appIdempotentAck:true,noisyNeighborBurst:true};
  w.ch10Deployments.linearizability_cap={mode:"consensus_linearizable",quorumReadCheck:true,crossChannelRace:true};
  w.ch11Deployments.dataflow_shuffle={mode:"dataflow_sql_df",secondarySortMerge:true,petabyteJoinLoad:true};
  w.ch12Deployments.messaging_logs={mode:"partitioned_log_broker",offsetsAndDlq:true,offlineConsumerReplay:true};
  w.ch13Deployments.observing_state={mode:"e2e_push_and_read_events",offlineOffsetSync:true,mobileDisconnectStorm:true};
  w.ch14Deployments.toxic_assets_stewardship={mode:"minimize_purge_encrypt",ttlPurgeAndDignityReview:true,breachOrSubpoenaEvent:true};
  return w;
}
test("Four regional routes cover all fourteen deployments, both contracts can be completed",()=>{
  const w=expeditionFleet();
  const before=structuredClone(w);
  let seen=[];
  for(const route of engine.expeditionRoutes) {
    seen.push(...route.chapters);
    for(const mode of ["charted","frontier"]) {
      const r=engine.evaluateExpedition(w,route.id,mode);
      assert.deepEqual(r.map(s=>s.chapter),[...route.chapters]);
      assert.deepEqual(r,engine.evaluateExpedition(w,route.id,mode));
      assert.ok(engine.expeditionCleared(r),JSON.stringify(r.filter(s=>s.status!=="pass")));
      const missing=engine.evaluateExpedition(freshWorld(),route.id,mode);
      assert.ok(missing.every(s=>s.status==="missing"&&s.metrics.length===0));
      assert.equal(engine.expeditionCleared(missing),false);
    }
  }
  assert.deepEqual(seen,Array.from({length:14},(_,i)=>i+1));
  assert.deepEqual(w,before);
  assert.equal(engine.expeditionCleared([]),false);
  assert.equal(engine.recordExpedition(freshWorld(),0,"charted"),false);
  for(const r of engine.expeditionRoutes) for(const mode of ["charted","frontier"]) {
    assert.equal(engine.recordExpedition(w,r.id,mode),true);
    assert.equal(engine.recordExpedition(w,r.id,mode),false);
  }
  assert.equal(w.expeditionStamps.length,8);
  assert.deepEqual({...w,expeditionStamps:[]},before);
  const save=freshWorld();
  save.expeditionStamps=w.expeditionStamps;
  assert.deepEqual(restore(JSON.stringify(save)).expeditionStamps,w.expeditionStamps);
  delete save.expeditionStamps;
  assert.deepEqual(restore(JSON.stringify(save)).expeditionStamps,[]);
  save.expeditionStamps=["4:charted"];
  assert.throws(()=>restore(JSON.stringify(save)));
});
test("Upstream stage affects actual downstream model workload and numeric evidence",()=>{
  const w=expeditionFleet();
  const sample=(route,ch)=>engine.evaluateExpedition(w,route,"charted").find(s=>s.chapter===ch);
  const normal2=sample(0,2);
  w.ch1Deployments.cloud={hosting:"self_hosted",workload:"steady",finops:false,outage:false};
  assert.equal(sample(0,1).status,"fail");
  assert.notDeepEqual(sample(0,2).metrics,normal2.metrics);
  assert.match(sample(0,2).workload[0],/retry load/);
  // Here the deployed read policy is unsafe in the changed situation, so the
  // next search stage receives increased load. Compare the actual simulator.
  w.ch7Deployments.secondary_idx={mode:"local_scatter_gather",readHeavySecondary:false};
  const normal7=sample(1,7);
  w.deployment={policy:"near",lag:30,storm:false,second:true};
  assert.equal(sample(1,6).status,"fail");
  assert.notDeepEqual(sample(1,7).metrics,normal7.metrics);
  w.ch9Deployments.unreliable_networks={mode:"aggressive_fixed_tcp",appIdempotentAck:true,noisyNeighborBurst:false};
  const normal9=sample(2,9);
  w.ch8Deployments.serializable={mode:"two_phase_locking",shortTransactions:false,mixedReadWrite:true};
  assert.equal(sample(2,8).status,"fail");
  assert.notDeepEqual(sample(2,9).metrics,normal9.metrics);
  w.ch12Deployments.messaging_logs={mode:"direct_udp_webhooks",offsetsAndDlq:false,offlineConsumerReplay:false};
  const normal12=sample(3,12);
  w.ch11Deployments.dataflow_shuffle={mode:"eager_single_pandas",secondarySortMerge:false,petabyteJoinLoad:false};
  assert.equal(sample(3,11).status,"fail");
  assert.notDeepEqual(sample(3,12).metrics,normal12.metrics);
});
test("Museum and campaign keep diagnostic comparisons locked until relic recovery",()=>{
  const w=expeditionFleet();
  for(const zh of [true,false]) {
    const m=engine.renderMuseum(w,null,zh);
    assert.equal((m.match(/class="relic-card locked"/g)||[]).length,14);
    const c=engine.renderCampaign(w,0,"charted",0,null,zh);
    assert.doesNotMatch(c,/<tbody>/);
    assert.match(c,/expForecast-pass/);
    assert.match(c,/expNext/);
    assert.doesNotMatch(c,/expedition-stage pass/);
  }
  for(let ch=1;ch<=14;ch++){
    assert.equal(engine.renderRelicDiagnostic(w,ch,true),"");
    engine.discoverClue(w.treasureLog,ch,0);engine.discoverClue(w.treasureLog,ch,1);
    engine.treasureScenarios(ch).forEach((s,i)=>engine.testRelic(w.treasureLog,ch,i,s.options.findIndex(o=>engine.scenarioPasses(s,o.run()))));
    for(const zh of [true,false]){
      const tool=engine.renderRelicDiagnostic(w,ch,zh);
      assert.equal((tool.match(/<tbody>/g)||[]).length,engine.treasureScenarios(ch).length);
      assert.match(tool,/<details>/);
      assert.match(engine.renderMuseum(w,ch,zh),/relic-inspection/);
    }
  }
  for(const zh of [true,false]){
    assert.equal((engine.renderMuseum(w,null,zh).match(/class="relic-card recovered"/g)||[]).length,14);
    const c=engine.renderCampaign(w,0,"charted",1,null,zh,{1:"pass"});
    assert.equal((c.match(/class="expedition-stage pass"/g)||[]).length,1);
    assert.match(c,/expInspect-2/);
    assert.equal((c.match(/<tbody>/g)||[]).length,1);
  }
});
