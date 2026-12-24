import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const tsDir = fileURLToPath(new URL("ts/", import.meta.url));
const bundled = await build({
  stdin: {
    contents: `
      export * from "./audio/soundscape";
      export * from "./content/artifacts";
      export * from "./content/lessons";
      export * from "./content/tiers";
      export * from "./content/i18n";
      export * from "./engine/simulator";
      export * from "./ui/schematics";
      export { MAX_BOOK_BYTES } from "./storage/reader";
    `,
    resolveDir: tsDir,
  },
  bundle: true,
  format: "esm",
  target: "es2020",
  write: false,
});

const modUrl = `data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].contents).toString("base64")}`;
const engine = await import(modUrl);

const {
  ALL_SLOTS,
  CHAPTER_STUDY_NOTES,
  EXPLORATION_SCORE,
  MASTER_REFERENCE_CONFIG,
  MAX_BOOK_BYTES,
  MISSION_LESSONS,
  MISSIONS,
  TIERS,
  TRIAGE_PRESCRIPTIONS,
  buildLiveHarnessArtifact,
  evaluateFoundryEmpire,
  expectedPrescriptionForChapter,
  formatFigureTabLabel,
  freshWorldState,
  getFigureSliderMeta,
  qualifiesMission,
  renderCircuitSvg,
  renderFigureSchematicSvg,
  restoreWorldState,
  simulateLoop,
} = engine;

const catalog = JSON.parse(readFileSync("docs/agentic_foundry/catalog.json", "utf8"));

test("dual-book catalog covers 100% of Osmani (21 units, 23 figs) and Merced (13 units, 10 walkthroughs, 32 figs, 69 clinic cases)", () => {
  const validMissionIds = new Set(MISSIONS.map((m) => m.id));
  const validRx = new Set(TRIAGE_PRESCRIPTIONS.map((p) => p.id));
  assert.equal(MISSIONS.length, 16);
  assert.equal(TIERS.flatMap((t) => t.missions).length, 16);

  const b1Units = new Set(catalog.book1.map((r) => r[0]));
  assert.equal(b1Units.size, 21);
  assert.equal(catalog.book1.length, 341);
  assert.ok(catalog.book1.every((r) => r[4] && r[5] && validMissionIds.has(r[6])));

  const b2Units = new Set(catalog.book2.map((r) => r[0]));
  assert.equal(b2Units.size, 13);
  assert.equal(catalog.book2.length, 317);
  assert.equal(catalog.book2.filter((r) => r[7] === 1).length, 10);
  assert.ok(catalog.book2.every((r) => r[4] && r[5] && validMissionIds.has(r[6])));

  // All 55 technical figures render bespoke interactive SVGs with explicit xmlns, zero raw .png labels, and live slider response
  assert.equal(catalog.figures.filter((f) => f[1] === 1).length, 23);
  assert.equal(catalog.figures.filter((f) => f[1] === 2).length, 32);
  for (let i = 0; i < catalog.figures.length; i++) {
    const fig = catalog.figures[i];
    assert.ok(validMissionIds.has(fig[6]));
    const meta = getFigureSliderMeta(fig[0], fig[7]);
    const tabZh = formatFigureTabLabel(fig, "zh", i);
    const tabEn = formatFigureTabLabel(fig, "en", i);
    assert.ok(!tabZh.includes(".png") && !tabEn.includes(".png"), `Tab label should not leak filename: ${tabZh}`);

    const svgLow = renderFigureSchematicSvg(fig, "zh", false, meta.min);
    const svgHigh = renderFigureSchematicSvg(fig, "zh", false, meta.max);
    assert.ok(svgLow.includes('xmlns="http://www.w3.org/2000/svg"'));
    assert.ok(svgLow.includes('width="724"') && svgLow.includes('height="256"'));
    assert.ok(!svgLow.includes(".png"), `SVG ${fig[0]} should not leak raw .png filename`);
    assert.notEqual(svgLow, svgHigh, `Slider on ${fig[0]} must visually update the diagram`);
  }

  // All 69 Chapter 12 study topics have both plain-language explanations and valid prescriptions
  assert.equal(catalog.reviewQuestions.length, 69);
  for (const q of catalog.reviewQuestions) {
    assert.ok(q[3] && q[4] && validMissionIds.has(q[5]));
    assert.ok(validRx.has(expectedPrescriptionForChapter(q[1])));
    const studyNote = CHAPTER_STUDY_NOTES[q[0]];
    assert.ok(studyNote && studyNote[0].length > 20 && studyNote[1].length > 12, `Missing study note for ${q[0]}`);
  }
});

test("every mission provides a Teach-First mini-lesson (3+ concepts + bad/good examples) and March-of-Nines curve", () => {
  assert.deepEqual(MISSIONS[0].unlockedSlots, ["autonomy", "verificationGate"]);
  assert.equal(MISSIONS[14].unlockedSlots.length, ALL_SLOTS.length);
  assert.equal(MISSIONS[15].unlockedSlots.length, ALL_SLOTS.length);

  for (let i = 1; i < MISSIONS.length; i++) {
    assert.ok(MISSIONS[i].unlockedSlots.length >= MISSIONS[i - 1].unlockedSlots.length);
  }

  for (const m of MISSIONS) {
    const lesson = MISSION_LESSONS[m.id];
    assert.ok(lesson, `Missing Teach-First lesson for ${m.id}`);
    assert.ok(lesson.bridgeFromPrev[0].length > 12 && lesson.bridgeFromPrev[1].length > 8);
    assert.ok(lesson.nextTeaser[0].length > 12 && lesson.nextTeaser[1].length > 8);
    assert.ok(lesson.points.length >= 3, `${m.id} lesson needs >= 3 concept points`);
    assert.ok(lesson.badExample.length > 20 && lesson.goodExample.length > 20);
    assert.ok(lesson.watchOut[0].length > 10 && lesson.watchOut[1].length > 10);

    assert.ok(m.stageFocusSlots.length >= 1 && m.stageFocusSlots.length <= 4, `${m.id} should stay focused on 1..4 controls`);
    assert.ok(m.stageFocusSlots.every((s) => m.unlockedSlots.includes(s)));

    assert.ok(m.forensicSteps.length >= 3);
    assert.equal(m.forensicSteps[m.culpritIndex].severity, "breach");
    assert.ok(m.unlockedSlots.includes(m.focusSlot));
    assert.ok(m.incidentArtifact.filePath.length > 0 && m.incidentArtifact.snippet.length > 20);

    const liveBroken = buildLiveHarnessArtifact(m.brokenConfig, m);
    const liveRef = buildLiveHarnessArtifact(MASTER_REFERENCE_CONFIG, m);
    assert.ok(liveBroken.code.length > 10 && liveRef.code.length > 20);
  }

  // Tier 1 solved with only its 2 unlocked slots stays on realistic March-of-Nines curve (< 98.5%),
  // whereas Tier 5 Maestro reaches >= 99.8%.
  const m01 = MISSIONS[0];
  const m01Solved = { ...m01.brokenConfig, autonomy: "harnessed_s4", verificationGate: "independent_oracle" };
  const m01Run = simulateLoop(m01Solved, m01.targetChaos, 5097, m01);
  const m16 = MISSIONS[15];
  const m16Run = simulateLoop(MASTER_REFERENCE_CONFIG, m16.targetChaos, 6552, m16);
  assert.ok(m01Run.metrics.reliabilityNines < 98.5, `Expected realistic Tier 1 nines, got ${m01Run.metrics.reliabilityNines}`);
  assert.ok(m16Run.metrics.reliabilityNines >= 99.8, `Expected Maestro Tier 5 nines, got ${m16Run.metrics.reliabilityNines}`);
});

test("deterministic simulator, player-only slot reachability, and right-sizing over-engineering cost", () => {
  const runA = simulateLoop(MASTER_REFERENCE_CONFIG, "reward_hacking_gremlin", 424242);
  const runB = simulateLoop(MASTER_REFERENCE_CONFIG, "reward_hacking_gremlin", 424242);
  assert.deepEqual(runA, runB);
  assert.ok(renderCircuitSvg(runA.frames, 3, "zh", false).includes("circuit-node"));

  // Over-engineering check: spawning owned_squad on a small single-module task costs more tokens than solo
  const m01 = MISSIONS[0];
  const leanSmall = simulateLoop({ ...m01.brokenConfig, autonomy: "calibrated_s3", verificationGate: "fast_types_lint", subagentMode: "hovering_solo" }, "none", 99, m01);
  const heavySmall = simulateLoop({ ...m01.brokenConfig, autonomy: "calibrated_s3", verificationGate: "fast_types_lint", subagentMode: "owned_squad" }, "none", 99, m01);
  assert.ok(heavySmall.metrics.tokenCost > leanSmall.metrics.tokenCost);

  for (const mission of MISSIONS) {
    assert.equal(qualifiesMission(mission, mission.brokenConfig).qualified, false, `${mission.id} brokenConfig must fail`);

    // Solvable using ONLY mission.stageFocusSlots starting from brokenConfig (no need to tweak old slots!)
    const focusReachable = { ...mission.brokenConfig };
    for (const slot of mission.stageFocusSlots) {
      focusReachable[slot] = MASTER_REFERENCE_CONFIG[slot];
    }
    const evalFocus = qualifiesMission(mission, focusReachable);
    assert.equal(evalFocus.qualified, true, `${mission.id} must pass using ONLY its focused stageFocusSlots`);
  }
});

test("natural Quick-Ship -> Three Debts & DORA CFR Avalanche, security & anti-gaming enforcement", () => {
  const m01 = MISSIONS[0];
  const m01Quick = qualifiesMission(m01, m01.brokenConfig);
  assert.equal(m01Quick.qualified, false);
  assert.equal(m01Quick.canQuickShip, true, "Vibe Coding demo should tempt Quick-Ship while failing chaos!");

  const m10 = MISSIONS.find((m) => m.id === "m10");
  assert.ok(simulateLoop(m10.brokenConfig, "poison_scroll_injection", 2026, m10).metrics.breaches >= 1);
  assert.equal(simulateLoop(MASTER_REFERENCE_CONFIG, "poison_scroll_injection", 2026, m10).metrics.breaches, 0);

  const m12 = MISSIONS.find((m) => m.id === "m12");
  assert.equal(simulateLoop(m12.brokenConfig, "reward_hacking_gremlin", 2026, m12).metrics.gremlinsIntercepted, 0);
  assert.equal(simulateLoop(MASTER_REFERENCE_CONFIG, "reward_hacking_gremlin", 2026, m12).metrics.gremlinsIntercepted, 1);

  // Natural player flow: Quick-Ship 2 stations while scaling to 4 stations triggers Avalanche & high CFR
  const world = freshWorldState();
  for (const m of MISSIONS.slice(0, 4)) {
    const isQuick = m.order <= 2;
    world.deployments[m.id] = isQuick ? { ...m.brokenConfig } : { ...MASTER_REFERENCE_CONFIG };
    world.deploymentModes[m.id] = isQuick ? "quick" : "certified";
  }
  const avalanche = evaluateFoundryEmpire(world);
  assert.equal(avalanche.avalancheActive, true);
  assert.equal(avalanche.quickShipCount, 2);
  assert.ok(avalanche.cfrPercent > 10);

  // Refactoring the 2 quick-shipped stations to Certified resolves the Avalanche and lowers CFR
  for (const m of MISSIONS.slice(0, 2)) {
    world.deployments[m.id] = { ...MASTER_REFERENCE_CONFIG };
    world.deploymentModes[m.id] = "certified";
  }
  const healthy = evaluateFoundryEmpire(world);
  assert.equal(healthy.avalancheActive, false);
  assert.equal(healthy.quickShipCount, 0);
  assert.ok(healthy.cfrPercent < avalanche.cfrPercent);
});

test("64 MB dual-book vault, world restore sanitization, and docs/agentic_foundry build sync", () => {
  assert.equal(MAX_BOOK_BYTES, 64 * 1024 * 1024);
  assert.ok(MAX_BOOK_BYTES > 39571432);

  const restored = restoreWorldState({
    language: "en",
    soundEnabled: false,
    bgmEnabled: true,
    activeMission: "m12",
    forensicSolved: ["m01", "invalid", "m01"],
    triageSolved: ["b2_q_01_1", "b2_q_01_1"],
    deployments: { m01: MASTER_REFERENCE_CONFIG },
    deploymentModes: { m01: "quick" },
  });
  assert.equal(restored.language, "en");
  assert.equal(restored.bgmEnabled, true);
  assert.deepEqual(restored.forensicSolved, ["m01"]);
  assert.deepEqual(restored.triageSolved, ["b2_q_01_1"]);
  assert.equal(restored.deploymentModes.m01, "quick");

  // Verify calm, study-friendly 8-bar F-Lydian / F-Major exploration soundtrack integrity
  assert.equal(EXPLORATION_SCORE.chords.length, 8);
  assert.equal(EXPLORATION_SCORE.bass.length, 64);
  assert.equal(EXPLORATION_SCORE.melody.length, 64);
  assert.ok(EXPLORATION_SCORE.bpm <= 84, "BGM should stay calm and study-friendly");
  assert.ok(EXPLORATION_SCORE.melody.filter((n) => n > 0).length >= 20);

  const checkOut = execFileSync(process.execPath, ["agentic_foundry/build.mjs", "--check"], {
    encoding: "utf8",
  });
  assert.ok(checkOut.includes("in sync"));
});
