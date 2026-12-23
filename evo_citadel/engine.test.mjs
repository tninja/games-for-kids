import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const dir = fileURLToPath(new URL(".", import.meta.url));
const catalogUrl = new URL("../docs/evo_citadel/catalog.json", import.meta.url);

// Bundle pure TypeScript engine, scenarios, figures, and storage helpers into an ESM module in memory.
async function loadBundle() {
  const res = await build({
    absWorkingDir: dir,
    stdin: {
      contents: `
        export * from "./ts/engine/index";
        export { SCENARIOS, MASTER_SANDBOX, getScenarioById } from "./ts/content/scenarios";
        export { LESSONS, getLessonForScenario } from "./ts/content/lessons";
        export { renderInteractiveFigureSvg } from "./ts/ui/figures";
        export { renderRadarSvg, renderMainSequenceSvg, renderDsmHtml } from "./ts/ui/panels";
        export { serializeSaveJson, parseSaveJson, extractBookExcerpt } from "./ts/reader/storage";
      `,
      resolveDir: dir,
      loader: "ts",
    },
    bundle: true,
    format: "esm",
    target: "es2020",
    write: false,
  });
  const code = res.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code, "utf8").toString("base64")}`;
  return import(dataUrl);
}

const [mod, catalog] = await Promise.all([
  loadBundle(),
  readFile(catalogUrl, "utf8").then((raw) => JSON.parse(raw)),
]);

test("100% book catalog coverage: 9 chapters, 184 sections, 20 case studies, 20 sidebars, 108 figures", () => {
  assert.equal(catalog.counts.parts, 3);
  assert.equal(catalog.counts.chapters, 9);
  assert.equal(catalog.counts.sections, 184);
  assert.equal(catalog.counts.caseStudies, 20);
  assert.equal(catalog.counts.sidebars, 20);
  assert.equal(catalog.counts.figures, 108);
  assert.equal(catalog.chapters.length, 9);
  assert.equal(catalog.sections.length, 184);
  assert.equal(catalog.caseStudies.length, 20);
  assert.equal(catalog.sidebars.length, 20);
  assert.equal(catalog.figures.length, 108);

  const validScenarioIds = new Set(mod.SCENARIOS.map((s) => s.id));
  assert.equal(validScenarioIds.size, 22);

  // Zero dangling scenario references across sections, case studies, sidebars, and figures
  for (const sec of catalog.sections) {
    assert.ok(validScenarioIds.has(sec.scenarioId), `Invalid scenarioId on section ${sec.id}`);
  }
  for (const cs of catalog.caseStudies) {
    assert.ok(validScenarioIds.has(cs.scenarioId), `Invalid scenarioId on case study ${cs.id}`);
  }
  for (const sb of catalog.sidebars) {
    assert.ok(validScenarioIds.has(sb.scenarioId), `Invalid scenarioId on sidebar ${sb.id}`);
  }
  const seenFigs = new Set();
  for (const fig of catalog.figures) {
    assert.ok(validScenarioIds.has(fig.scenarioId), `Invalid scenarioId on figure ${fig.id}`);
    assert.ok(!seenFigs.has(fig.number), `Duplicate figure ${fig.number}`);
    seenFigs.add(fig.number);
    const svgZh = mod.renderInteractiveFigureSvg(fig, "zh");
    const svgEn = mod.renderInteractiveFigureSvg(fig, "en");
    assert.ok(svgZh.includes("<svg") && svgZh.includes("</svg>"), `Missing zh SVG for ${fig.id}`);
    assert.ok(svgEn.includes("<svg") && svgEn.includes("</svg>"), `Missing en SVG for ${fig.id}`);
  }

  // Every scenario must cover real sections and have interactive topology & stress waves (zero quiz fillers)
  for (const scen of mod.SCENARIOS) {
    const mapped = catalog.sections.filter((s) => s.scenarioId === scen.id);
    assert.ok(mapped.length > 0, `Scenario ${scen.id} has no mapped book sections`);
    assert.ok(scen.initialCitadel.nodes.length >= 3, `Scenario ${scen.id} missing topology nodes`);
    assert.ok(scen.initialCitadel.edges.length >= 2, `Scenario ${scen.id} missing topology edges`);
    assert.ok(scen.stressWaves.length >= 2, `Scenario ${scen.id} missing stress waves`);
  }
});

test("Deterministic simulation replay: identical topology and seed yield identical reports", () => {
  const s01 = mod.getScenarioById("S01");
  let topo = mod.cloneTopology(s01.initialCitadel);
  topo = mod.pruneEdge(topo, "e2");
  topo = mod.toggleSentinel(topo, "cycle_guard");

  const r1 = mod.simulateEra(s01, topo, 0);
  const r2 = mod.simulateEra(s01, topo, 0);
  assert.deepEqual(r1, r2);
  assert.equal(r1.passed, true);
  assert.equal(r1.mastery, true);
});

test("Core architecture mechanics: cycles, Ca/Ce Main Sequence, ArchUnit, Quanta, Expand/Contract & Conway's Law", () => {
  // 1. Cycle detection & pruning (S02)
  const s02 = mod.getScenarioById("S02");
  assert.equal(mod.computeEngineeringMetrics(s02.initialCitadel).cycles.length, 1);
  const s02Fixed = mod.pruneEdge(s02.initialCitadel, "e3");
  assert.equal(mod.computeEngineeringMetrics(s02Fixed).cycles.length, 0);

  // 2. Ca/Ce Zone of Pain & Zone of Uselessness -> Main Sequence (S06)
  const s06 = mod.getScenarioById("S06");
  const mBefore = mod.computeEngineeringMetrics(s06.initialCitadel);
  const painNode = mBefore.coupling.find((c) => c.nodeId === "core-eng");
  const uselessNode = mBefore.coupling.find((c) => c.nodeId === "ghost-api");
  assert.equal(painNode.zone, "zone_of_pain");
  assert.equal(uselessNode.zone, "zone_of_uselessness");
  let s06Fixed = mod.pruneEdge(s06.initialCitadel, "e5");
  s06Fixed = mod.adjustNodeAbstractness(s06Fixed, "core-eng", 0.72);
  s06Fixed = mod.adjustNodeAbstractness(s06Fixed, "ghost-api", -0.6);
  const mAfter = mod.computeEngineeringMetrics(s06Fixed);
  assert.ok(mAfter.avgDistance < mBefore.avgDistance);
  assert.equal(mAfter.coupling.find((c) => c.nodeId === "core-eng").zone, "main_sequence");

  // 3. ArchUnit layer & package violation detection (S07)
  const s07 = mod.getScenarioById("S07");
  assert.ok(mod.computeEngineeringMetrics(s07.initialCitadel).archUnitViolations.length >= 2);
  let s07Fixed = mod.pruneEdge(s07.initialCitadel, "e3");
  s07Fixed = mod.pruneEdge(s07Fixed, "e4");
  assert.equal(mod.computeEngineeringMetrics(s07Fixed).archUnitViolations.length, 0);

  // 4. Architectural Quanta collapse & split (S11)
  const s11 = mod.getScenarioById("S11");
  assert.equal(mod.computeEngineeringMetrics(s11.initialCitadel).quantumCount, 1);
  let s11Fixed = mod.advanceExpandContract(s11.initialCitadel, "contract");
  s11Fixed = mod.splitNodeIntoQuantum(s11Fixed, "search-svc");
  s11Fixed = mod.splitNodeIntoQuantum(s11Fixed, "cart-svc");
  assert.ok(mod.computeEngineeringMetrics(s11Fixed).quantumCount >= 3);

  // 5. Expand/Contract zero-downtime DB migration (S13)
  const s13 = mod.getScenarioById("S13");
  const s13Fail = mod.simulateEra(s13, s13.initialCitadel);
  assert.equal(s13Fail.passed, false);
  let s13Fixed = mod.advanceExpandContract(s13.initialCitadel, "expand");
  s13Fixed = mod.advanceExpandContract(s13Fixed, "migrate");
  s13Fixed = mod.advanceExpandContract(s13Fixed, "contract");
  s13Fixed = mod.updateDataConfig(s13Fixed, { hasTwoPhaseCommit: false });
  s13Fixed = mod.toggleSentinel(s13Fixed, "fidelity_check");
  const s13Pass = mod.simulateEra(s13, s13Fixed);
  assert.equal(s13Pass.passed, true);

  // 6. Conway's Law silos vs Inverse Conway cross-functional squads (S19)
  const s19 = mod.getScenarioById("S19");
  const dragBefore = mod.computeEngineeringMetrics(s19.initialCitadel).conwayMisalignment;
  let s19Fixed = mod.updateOrgConfig(s19.initialCitadel, {
    teamMode: "cross_functional_capabilities",
    teamSize: 7,
    budgetMode: "product_continuous",
    experimentationCulture: true,
  });
  const dragAfter = mod.computeEngineeringMetrics(s19Fixed).conwayMisalignment;
  assert.ok(dragAfter < dragBefore, "Inverse Conway must reduce misalignment");
  assert.equal(dragAfter, 0);
});

test("Real multi-dimensional trade-offs and persistent cross-chapter debt + painless refactor", () => {
  const sb = mod.MASTER_SANDBOX;
  const cleanMetrics = mod.computeEngineeringMetrics(sb.initialCitadel);
  const cleanDims = mod.computeSixDimensions(sb.initialCitadel, cleanMetrics);

  // Switching to manual review board genuinely degrades Cycle Time
  const manualTopo = mod.updatePipelineConfig(sb.initialCitadel, {
    governanceMode: "manual_board",
  });
  const manualDims = mod.computeSixDimensions(
    manualTopo,
    mod.computeEngineeringMetrics(manualTopo),
  );
  assert.ok(
    manualDims.cycleTime < cleanDims.cycleTime - 15,
    "Manual governance board must noticeably penalize Cycle Time",
  );

  // Persistent Citadel debt lifecycle
  let save = mod.createInitialSave();
  const syntheticShortcutReport = {
    seed: 1,
    before: cleanDims,
    after: cleanDims,
    beforeMetrics: cleanMetrics,
    afterMetrics: cleanMetrics,
    frames: [{ tick: 1 }],
    interceptedCount: 1,
    corruptionEvents: 0,
    violations: [],
    passed: true,
    mastery: false,
    debtDelta: 6,
    debtReason: { zh: "捷径债", en: "Shortcut debt" },
  };
  save = mod.deployReportToCitadel(save, mod.getScenarioById("S04"), syntheticShortcutReport);
  assert.equal(mod.totalDebtPenalty(save), 6);
  assert.ok(save.completedScenarios.includes("S04"));

  // Painless Citadel Refactor eliminates accrued debt
  save = mod.refactorCitadelDebt(save);
  assert.equal(mod.totalDebtPenalty(save), 0);

  // Save JSON round-trip & local Markdown excerpt parser
  const parsed = mod.parseSaveJson(mod.serializeSaveJson(save));
  assert.deepEqual(parsed.completedScenarios, save.completedScenarios);
  const excerpt = mod.extractBookExcerpt(
    { filename: "book.md", size: 100, mountedAt: "", lines: ["# Heading", "Line [two]{.keep}", "Line three"] },
    1,
    5,
  );
  assert.ok(excerpt.includes("Line two"));
});

// Helper applying authentic player engineering moves to verify EVERY scenario S01..S22 is
// broken initially AND provably solvable to Mastery via interactive player actions.
function engineerScenarioToMastery(scen) {
  let topo = mod.cloneTopology(scen.initialCitadel);

  // 1. Inspect all crisis targets
  for (const n of topo.nodes) topo = mod.inspectTarget(topo, n.id);
  for (const e of topo.edges) topo = mod.inspectTarget(topo, e.id);

  // 2. Purge all antipattern lesions
  for (const n of topo.nodes) {
    if (n.antipattern !== "none") topo = mod.purgeNodeAntipattern(topo, n.id);
  }

  // 3. Complete Expand/Contract & clean legacy DB bottlenecks when present
  if (
    topo.edges.some((e) => e.kind === "shared_db") ||
    topo.data.hasTwoPhaseCommit ||
    topo.data.hasTriggersOrStoredProcs ||
    scen.passGoal.requireExpandContract
  ) {
    topo = mod.advanceExpandContract(topo, "contract");
    topo = mod.updateDataConfig(topo, {
      hasTwoPhaseCommit: false,
      hasTriggersOrStoredProcs: false,
      referentialIntegrityMode: "event_ff",
      dataDuplicationMode: scen.id === "S12" ? "data_mesh" : "event_sync",
      storageModel: scen.id === "S14" ? "polyglot_nonrelational" : topo.data.storageModel,
    });
  }

  // 4. Break cycles & ArchUnit violations
  if (scen.id === "S01") topo = mod.pruneEdge(topo, "e2");
  if (scen.id === "S02") topo = mod.pruneEdge(topo, "e3");
  if (scen.id === "S03") {
    topo = mod.pruneEdge(topo, "e3");
    topo = mod.pruneEdge(topo, "e4");
  }
  if (scen.id === "S06") {
    topo = mod.pruneEdge(topo, "e5");
    topo = mod.adjustNodeAbstractness(topo, "core-eng", 0.72);
    topo = mod.adjustNodeAbstractness(topo, "ghost-api", -0.6);
    topo = mod.refactorNodeComplexity(topo, "core-eng");
    topo = mod.refactorNodeComplexity(topo, "core-eng");
  }
  if (scen.id === "S07") {
    topo = mod.pruneEdge(topo, "e3");
    topo = mod.pruneEdge(topo, "e4");
  }
  if (scen.id === "S22") {
    topo = mod.pruneEdge(topo, "e2");
  }

  // 5. Split quanta, equip Sidecars & ACL where needed
  if ((scen.masteryGoal.minQuanta || 0) >= 3) {
    for (const n of topo.nodes) {
      if (n.layer === "mid") topo = mod.splitNodeIntoQuantum(topo, n.id);
    }
  }
  if (["S12", "S15", "S16", "S17", "S22"].includes(scen.id)) {
    for (const n of topo.nodes) {
      if (n.layer === "mid") {
        if (!n.hasSidecar) topo = mod.toggleNodeFeature(topo, n.id, "hasSidecar");
        if (!n.hasAcl) topo = mod.toggleNodeFeature(topo, n.id, "hasAcl");
      }
    }
  }

  // 6. Weaken tight sync/strict coupling edges to async / CDC
  for (const e of topo.edges) {
    if (e.kind === "sync_rpc" || e.kind === "contract_strict") {
      topo = mod.weakenEdgeCoupling(
        topo,
        e.id,
        e.kind === "sync_rpc" ? "async_event" : "contract_cdc",
      );
      topo = mod.weakenEdgeCoupling(topo, e.id);
    }
  }

  // 7. Automate all manual sentinels and enable recommended + required sentinels
  for (const s of topo.sentinels) {
    if (s.invocation === "manual") {
      topo = mod.updateSentinelConfig(topo, s.kind, { invocation: "automated" });
    }
  }
  const neededSentinels = new Set([
    ...scen.recommendedSentinels,
    ...(scen.masteryGoal.requireSentinels || []),
  ]);
  for (const sk of neededSentinels) {
    if (!mod.hasSentinel(topo, sk)) {
      topo = mod.toggleSentinel(topo, sk, {
        scope: "holistic",
        cadence: "triggered",
        invocation: "automated",
      });
    }
  }

  // 8. Configure pipeline & Inverse Conway organization cleanly
  topo = mod.updatePipelineConfig(topo, {
    fanOutParallel: true,
    canaryPercent: 25,
    governanceMode: "just_enough_checklist",
    internalVersioning: true,
    removeNeedlessVariability: true,
  });
  topo = mod.updateOrgConfig(topo, {
    teamMode: "cross_functional_capabilities",
    teamSize: 7,
    budgetMode: "product_continuous",
    experimentationCulture: true,
    strategicDecision: "evolve",
  });

  return topo;
}

test("All 22 scenarios (S01..S22) fail untouched (real crisis) and achieve Mastery once engineered", () => {
  for (const scen of mod.SCENARIOS) {
    const untouched = mod.simulateEra(scen, scen.initialCitadel, 0);
    assert.equal(
      untouched.passed,
      false,
      `Scenario ${scen.id} unexpectedly passed without player engineering!`,
    );

    const engineered = engineerScenarioToMastery(scen);
    const solved = mod.simulateEra(scen, engineered, 0);
    assert.equal(
      solved.passed,
      true,
      `Scenario ${scen.id} failed to pass after engineering: ${JSON.stringify(solved.violations)} (corrupted=${solved.corruptionEvents})`,
    );
    assert.equal(
      solved.mastery,
      true,
      `Scenario ${scen.id} passed but missed mastery! after=${JSON.stringify(solved.after)} metrics=${JSON.stringify({ q: solved.afterMetrics.quantumCount, d: solved.afterMetrics.avgDistance, cyc: solved.afterMetrics.cycles.length })}`,
    );
  }
});

test("SVG precision visualizers render valid markup for Radar, Main Sequence & DSM", () => {
  const s06 = mod.getScenarioById("S06");
  const metrics = mod.computeEngineeringMetrics(s06.initialCitadel);
  const dims = mod.computeSixDimensions(s06.initialCitadel, metrics);
  const radar = mod.renderRadarSvg(dims, dims, "zh");
  const ms = mod.renderMainSequenceSvg(metrics, "core-eng", "en");
  const dsm = mod.renderDsmHtml(metrics);
  assert.ok(radar.includes("<svg") && radar.includes("polygon"));
  assert.ok(ms.includes("<svg") && ms.includes("core-eng"));
  assert.ok(dsm.includes("dsm-table") && dsm.includes("dsm-cycle"));
});

test("Teach-First lessons & Live Architecture Coach cover all 22 scenarios and hide dead-end original-text UI", async () => {
  const validFigureIds = new Set(catalog.figures.map((f) => f.id));

  for (const scen of mod.SCENARIOS) {
    const lesson = mod.getLessonForScenario(scen.id);
    assert.equal(lesson.scenarioId, scen.id, `Missing dedicated Teach-First lesson for ${scen.id}`);
    assert.ok(lesson.plainExplain.zh.length > 20 && lesson.plainExplain.en.length > 20);
    assert.ok(lesson.keyPoints.length >= 3, `Lesson ${scen.id} needs >= 3 key takeaways`);
    assert.ok(lesson.workedExample.code.length > 20, `Lesson ${scen.id} needs a concrete code/worked example`);
    assert.ok(validFigureIds.has(lesson.figureId), `Lesson ${scen.id} points to invalid figure ${lesson.figureId}`);

    const initialMetrics = mod.computeEngineeringMetrics(scen.initialCitadel);
    const initialGuide = mod.buildCoachGuide(scen, scen.initialCitadel, initialMetrics);
    assert.ok(initialGuide.steps.length >= 1, `Scenario ${scen.id} coach should explain actionable steps`);
    assert.equal(initialGuide.readyToSimulate, false, `Scenario ${scen.id} should not be ready before edits`);
    assert.ok(initialGuide.nextStep && initialGuide.nextStep.action.zh.length > 4 && initialGuide.nextStep.reason.zh.length > 8);

    const solvedTopo = engineerScenarioToMastery(scen);
    const solvedMetrics = mod.computeEngineeringMetrics(solvedTopo);
    const solvedGuide = mod.buildCoachGuide(scen, solvedTopo, solvedMetrics);
    assert.equal(
      solvedGuide.readyToSimulate,
      true,
      `Scenario ${scen.id} coach still reports pending step after mastery: ${JSON.stringify(solvedGuide.nextStep)}`,
    );
  }

  // Contextual node & edge diagnostics explain WHY a component needs refactoring
  const s06 = mod.getScenarioById("S06");
  const m06 = mod.computeEngineeringMetrics(s06.initialCitadel);
  const painTip = mod.diagnoseNodeTip(s06.initialCitadel.nodes[0], s06.initialCitadel, m06);
  assert.ok(painTip.zh.includes("痛苦区") && painTip.en.includes("Zone of Pain"));

  const s01 = mod.getScenarioById("S01");
  const m01 = mod.computeEngineeringMetrics(s01.initialCitadel);
  const cycTip = mod.diagnoseEdgeTip(s01.initialCitadel.edges[1], m01);
  assert.ok(cycTip.zh.includes("循环依赖") && cycTip.en.includes("cycle"));

  // Built bundle must NOT expose dead-end "Original text / Book Reader" buttons
  const appJs = await readFile(new URL("../docs/evo_citadel/app.js", import.meta.url), "utf8");
  assert.equal(appJs.includes("Book Reader (.md)"), false);
  assert.equal(appJs.includes("Book Ref"), false);
  assert.equal(appJs.includes("btn-reader"), false);
});
