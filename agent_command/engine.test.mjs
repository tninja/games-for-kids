import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const dir = fileURLToPath(new URL(".", import.meta.url));
const catalogUrl = new URL("../docs/agent_command/catalog.json", import.meta.url);

// Bundle pure TypeScript engine, scenarios, figures, panels, and storage helpers into an in-memory ESM module.
async function loadBundle() {
  const res = await build({
    absWorkingDir: dir,
    stdin: {
      contents: `
        export * from "./ts/engine/index";
        export { SCENARIOS, MASTER_SANDBOX, getScenarioById } from "./ts/content/scenarios";
        export { renderInteractiveFigureSvg } from "./ts/ui/figures";
        export {
          renderRadarSvg,
          renderHeatmapSvg,
          renderJudgeGaugeSvg,
          renderKappaMatrixSvg,
          renderRagBarsSvg,
        } from "./ts/ui/panels";
        export { createDefaultSave, serializeSaveJson, parseSaveJson, totalHubDebt } from "./ts/storage/store";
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

test("100% 3-book catalog coverage: 3 books, 39 chapters, 552 sections, 140 interactive figures", () => {
  assert.equal(catalog.counts.books, 3);
  assert.equal(catalog.counts.chapters, 39);
  assert.equal(catalog.counts.sections, 552);
  assert.equal(catalog.counts.figures, 140);
  assert.equal(catalog.books.length, 3);
  assert.equal(catalog.chapters.length, 39);
  assert.equal(catalog.sections.length, 552);
  assert.equal(catalog.figures.length, 140);

  const validScenarioIds = new Set(mod.SCENARIOS.map((s) => s.id));
  assert.equal(validScenarioIds.size, 28);

  // Zero dangling scenario references across chapters, sections, and figures
  for (const ch of catalog.chapters) {
    assert.ok(validScenarioIds.has(ch.scenarioId), `Invalid scenarioId on chapter ${ch.id}`);
  }
  for (const sec of catalog.sections) {
    assert.ok(validScenarioIds.has(sec.scenarioId), `Invalid scenarioId on section ${sec.id}`);
  }
  const seenFigIds = new Set();
  for (const fig of catalog.figures) {
    assert.ok(validScenarioIds.has(fig.scenarioId), `Invalid scenarioId on figure ${fig.id}`);
    assert.ok(!seenFigIds.has(fig.id), `Duplicate figure id ${fig.id}`);
    seenFigIds.add(fig.id);
    const svgZh = mod.renderInteractiveFigureSvg(fig, "zh");
    const svgEn = mod.renderInteractiveFigureSvg(fig, "en");
    assert.ok(svgZh.includes("<svg") && svgZh.includes("</svg>"), `Missing zh SVG for ${fig.id}`);
    assert.ok(svgEn.includes("<svg") && svgEn.includes("</svg>"), `Missing en SVG for ${fig.id}`);
  }

  // Every scenario must cover real sections, real figures, and interactive nodes/edges/stress waves (zero quiz fillers)
  for (const scen of mod.SCENARIOS) {
    const mappedSecs = catalog.sections.filter((s) => s.scenarioId === scen.id);
    const mappedFigs = catalog.figures.filter((f) => f.scenarioId === scen.id);
    assert.ok(mappedSecs.length > 0, `Scenario ${scen.id} has no mapped book sections`);
    assert.ok(mappedFigs.length > 0, `Scenario ${scen.id} has no mapped book figures`);
    assert.ok(scen.initialHub.nodes.length >= 3, `Scenario ${scen.id} missing topology nodes`);
    assert.ok(scen.initialHub.edges.length >= 2, `Scenario ${scen.id} missing topology edges`);
    assert.ok(scen.stressWaves.length >= 2, `Scenario ${scen.id} missing stress waves`);
  }
});

test("Deterministic fixed-seed replay yields identical simulation reports", () => {
  const s01 = mod.getScenarioById("S01");
  let topo = mod.cloneTopology(s01.initialHub);
  topo = mod.remediateNodeFault(topo, "fsm-1");
  topo = mod.hardenEdge(topo, "e2");
  topo = mod.toggleModule(topo, "fsm_state_guard");

  const r1 = mod.simulateMission(s01, topo, 0, 4242);
  const r2 = mod.simulateMission(s01, topo, 0, 4242);
  assert.deepEqual(r1, r2);
  assert.equal(r1.passed, true);
  assert.equal(r1.mastery, true);
});

test("Core book mathematical invariants: Kappa, Rogan-Gladen + Bootstrap CI, RAG NDCG, Tool Heatmap, Cache Tau & ARE Shunt", () => {
  // 1. Cohen's Kappa vs misleading Percent Agreement (Evals Ch4)
  const skewed = mod.computeCohensKappa([71, 11, 11, 7]);
  assert.equal(skewed.percentAgreement, 0.78);
  assert.ok(skewed.kappa < 0.35, `Expected low kappa under skew, got ${skewed.kappa}`);

  const s06 = mod.getScenarioById("S06");
  const s06Aligned = mod.runAlignmentSession(mod.runAlignmentSession(s06.initialHub));
  const alignedKappa = mod.computeEvalAnalytics(s06Aligned).cohensKappa;
  assert.ok(alignedKappa >= 0.78, `Alignment sessions must raise kappa >= 0.78, got ${alignedKappa}`);

  // 2. Rogan-Gladen True Success Rate & deterministic Bootstrap 95% CI (Evals Ch5)
  const estA = mod.estimateTrueSuccessRate(0.82, 0.92, 0.9, 202705);
  const estB = mod.estimateTrueSuccessRate(0.82, 0.92, 0.9, 202705);
  assert.deepEqual(estA, estB);
  assert.ok(estA.ciLow <= estA.trueSuccessRate && estA.trueSuccessRate <= estA.ciHigh);

  // 3. RAG Chunking & Hybrid Retrieval MRR / NDCG@k (Evals Ch7)
  const s11 = mod.getScenarioById("S11");
  const ragBad = mod.computeEvalAnalytics(s11.initialHub).ragNdcgAtK;
  let s11Fixed = mod.remediateNodeFault(s11.initialHub, "rag-store");
  s11Fixed = mod.toggleModule(s11Fixed, "rag_chunk_tuner");
  s11Fixed = mod.updateRagToolLab(s11Fixed, {
    chunkSize: 420,
    chunkOverlap: 80,
    retrievalMode: "hybrid",
    syntheticHardFilter: true,
  });
  const ragGood = mod.computeEvalAnalytics(s11Fixed).ragNdcgAtK;
  assert.ok(ragGood > ragBad + 0.25 && ragGood >= 0.84, `RAG tuning failed: ${ragBad} -> ${ragGood}`);

  // 4. 4-Stage Tool Transition Failure Heatmap cools when all 4 stages hardened (Evals Ch8)
  const s12 = mod.getScenarioById("S12");
  const hotBefore = mod.computeEvalAnalytics(s12.initialHub).transitionHeatmap[1][1];
  let s12Fixed = mod.remediateNodeFault(s12.initialHub, "tool-cal");
  s12Fixed = mod.toggleModule(s12Fixed, "tool_4stage_heatmap");
  s12Fixed = mod.updateRagToolLab(s12Fixed, { toolStageHardening: [true, true, true, true] });
  const hotAfter = mod.computeEvalAnalytics(s12Fixed).transitionHeatmap[1][1];
  assert.ok(hotAfter < hotBefore * 0.25, `Heatmap failed to cool: ${hotBefore} -> ${hotAfter}`);

  // 5. Semantic Cache tau stale-hit trap (AI Agents Ch11)
  const s20 = mod.getScenarioById("S20");
  const looseAn = mod.computeEvalAnalytics(s20.initialHub);
  const tightTopo = mod.updatePhysicsLab(s20.initialHub, { semanticCacheTau: 0.91 });
  const tightAn = mod.computeEvalAnalytics(tightTopo);
  assert.ok(looseAn.cacheHitRate > tightAn.cacheHitRate, "Loose tau yields deceptively higher hit rate");
  assert.ok(looseAn.cacheStaleRate > 0.3 && tightAn.cacheStaleRate < 0.05, "Tight tau eliminates stale wrong hits");

  // 6. ARE Authority Tier & Emergency Shunt override reduction (ARE Ch11)
  const s24 = mod.getScenarioById("S24");
  const ovBefore = mod.computeEvalAnalytics(s24.initialHub).overrideRate;
  let s24Fixed = mod.toggleModule(s24.initialHub, "emergency_shunt");
  s24Fixed = mod.updateAreGovLab(s24Fixed, { authorityLevel: "L3_bounded_auto", shuntThreshold: 0.28 });
  const ovAfter = mod.computeEvalAnalytics(s24Fixed).overrideRate;
  assert.ok(ovAfter < ovBefore * 0.4, `Emergency Shunt must cut override rate: ${ovBefore} -> ${ovAfter}`);
});

test("Cross-mission technical debt lowers hub metrics and painless refactoring restores them", () => {
  const s01 = mod.getScenarioById("S01");
  let fixed = mod.remediateNodeFault(s01.initialHub, "fsm-1");
  fixed = mod.hardenEdge(fixed, "e2");
  fixed = mod.toggleModule(fixed, "fsm_state_guard");

  const cleanMetrics = mod.computeHubMetrics(fixed, 0);
  const indebtedMetrics = mod.computeHubMetrics(fixed, 20);
  assert.ok(indebtedMetrics.resilience < cleanMetrics.resilience);
  assert.ok(indebtedMetrics.security < cleanMetrics.security);

  const save = mod.createDefaultSave();
  save.progress.S01 = { passed: true, mastered: false, bestScore: 72, committedAt: 1, debtAmount: 8 };
  assert.equal(mod.totalHubDebt(save), 8);
  save.progress.S01.debtAmount = 0;
  save.progress.S01.mastered = true;
  assert.equal(mod.totalHubDebt(save), 0);
});

// Helper applying realistic player fixes guided by ScenarioGoal for automated playability proof across S01..S28.
function solveScenarioLikePlayer(scen) {
  let topo = mod.cloneTopology(scen.initialHub);
  const g = scen.goal;

  for (const n of topo.nodes) {
    if (n.crisisTarget) topo = mod.inspectNode(topo, n.id);
    if (n.faultTag) topo = mod.remediateNodeFault(topo, n.id);
  }
  for (const e of topo.edges) {
    if (e.crisisTarget) topo = mod.inspectEdge(topo, e.id);
    if (e.kind === "unbounded_link") topo = mod.hardenEdge(topo, e.id);
  }
  if (g.requiredModules) {
    for (const m of g.requiredModules) {
      if (!mod.hasModule(topo, m)) topo = mod.toggleModule(topo, m);
    }
  }
  if (g.requireOpenAxialCoding) {
    topo = mod.updateEvalLab(topo, { openCodingDone: true, axialTaxonomyMapped: true });
  }
  if (g.minKappa !== undefined) {
    let guard = 0;
    while (mod.computeEvalAnalytics(topo).cohensKappa < g.minKappa && guard < 5) {
      topo = mod.runAlignmentSession(topo);
      guard += 1;
    }
  }
  if (g.maxJudgeBias !== undefined || g.minTrueSuccessRate !== undefined) {
    topo = mod.updateEvalLab(topo, { judgeTpr: 0.94, judgeTnr: 0.93 });
  }
  if (g.requireReviewUiTier) {
    topo = mod.updateEvalLab(topo, { reviewUiTier: g.requireReviewUiTier });
  }
  if (g.requireSampling) {
    topo = mod.updateEvalLab(topo, { samplingStrategy: g.requireSampling });
  }
  if (g.minNdcg !== undefined) {
    topo = mod.updateRagToolLab(topo, {
      chunkSize: 420,
      chunkOverlap: 80,
      retrievalMode: "hybrid",
      syntheticHardFilter: true,
    });
  }
  if (g.minHardenedToolStages !== undefined) {
    topo = mod.updateRagToolLab(topo, { toolStageHardening: [true, true, true, true] });
  }
  if (g.requireReasoningPattern) {
    topo = mod.updatePhysicsLab(topo, { reasoningPattern: g.requireReasoningPattern[0] });
  }
  if (g.requirePostTraining) {
    topo = mod.updatePhysicsLab(topo, { postTrainingMethod: g.requirePostTraining[0] });
  }
  if (g.requireModelTier) {
    topo = mod.updatePhysicsLab(topo, { modelTier: g.requireModelTier[0] });
  }
  if (g.requireKvCache) {
    topo = mod.updatePhysicsLab(topo, { kvCachePrefixPinned: true });
  }
  if (g.requireStreamingFallback) {
    topo = mod.updatePhysicsLab(topo, { streamingFallbackEnabled: true });
  }
  if (g.semanticCacheTauRange) {
    const mid = (g.semanticCacheTauRange[0] + g.semanticCacheTauRange[1]) / 2;
    topo = mod.updatePhysicsLab(topo, { semanticCacheTau: Math.round(mid * 100) / 100 });
  }
  if (g.cascadeThresholdRange) {
    const mid = (g.cascadeThresholdRange[0] + g.cascadeThresholdRange[1]) / 2;
    topo = mod.updatePhysicsLab(topo, { cascadeConfidenceThreshold: Math.round(mid * 100) / 100 });
  }
  if (g.requireAreReasoningMode) {
    topo = mod.updateAreGovLab(topo, { areReasoningMode: g.requireAreReasoningMode[0] });
  }
  if (g.forbidAuthorityLevel) {
    topo = mod.updateAreGovLab(topo, { authorityLevel: "L3_bounded_auto" });
  }
  if (g.maxShuntThreshold !== undefined) {
    topo = mod.updateAreGovLab(topo, { shuntThreshold: Math.min(0.28, g.maxShuntThreshold) });
  }
  if (g.maxAceBlastCap !== undefined) {
    topo = mod.updateAreGovLab(topo, { aceBlastCap: Math.min(15, g.maxAceBlastCap) });
  }
  if (g.requireDigitalTwin) {
    topo = mod.updateAreGovLab(topo, { digitalTwinVerified: true });
  }
  if (g.requireCoordination) {
    topo = mod.updateAreGovLab(topo, { coordinationMode: g.requireCoordination[0] });
  }
  if (g.minAreAgents !== undefined) {
    topo = mod.updateAreGovLab(topo, {
      activeAreAgents: [
        "observability",
        "topology",
        "policy",
        "release",
        "capacity",
        "health",
        "test",
        "business_impact",
        "learning",
      ],
    });
  }
  if (g.minOwaspScannerCap !== undefined) {
    topo = mod.updateAreGovLab(topo, { owaspScannerCap: Math.max(90, g.minOwaspScannerCap) });
  }
  return topo;
}

test("All 28 playable scenarios start broken, provide Live Coach steps, and reach Mastery after engineering fixes", () => {
  for (const scen of mod.SCENARIOS) {
    const initialReport = mod.simulateMission(scen, scen.initialHub, 0);
    assert.equal(initialReport.mastery, false, `${scen.id} should not start mastered`);

    const initialCoach = mod.buildCoachGuide(scen, scen.initialHub);
    assert.ok(initialCoach.totalCount >= 2 && initialCoach.nextStep !== null, `${scen.id} missing actionable coach steps`);

    const solvedTopo = solveScenarioLikePlayer(scen);
    const solvedCoach = mod.buildCoachGuide(scen, solvedTopo);
    assert.equal(solvedCoach.readyToSimulate, true, `${scen.id} coach not ready after fixes: ${solvedCoach.nextStep?.id}`);

    const solvedReport = mod.simulateMission(scen, solvedTopo, 0);
    assert.equal(solvedReport.passed, true, `${scen.id} failed to pass after fixes: ${JSON.stringify(solvedReport.waves.map((w) => w.score))}`);
    assert.equal(solvedReport.mastery, true, `${scen.id} failed to master after fixes: metrics=${JSON.stringify(solvedReport.afterMetrics)}`);
  }

  // Master Sandbox starts healthy and passes all 3 trilogy waves
  const sbReport = mod.simulateMission(mod.MASTER_SANDBOX, mod.MASTER_SANDBOX.initialHub, 0);
  assert.equal(sbReport.passed, true);
  assert.equal(sbReport.mastery, true);
});

test("Save serialization round-trip and precision SVG instruments render valid markup", () => {
  const save = mod.createDefaultSave();
  save.lang = "en";
  save.viewMode = "2d";
  save.progress.S01 = { passed: true, mastered: true, bestScore: 95, committedAt: 12345, debtAmount: 0 };
  const restored = mod.parseSaveJson(mod.serializeSaveJson(save));
  assert.deepEqual(restored, save);

  const s01 = mod.getScenarioById("S01");
  const m = mod.computeHubMetrics(s01.initialHub, 0);
  const an = mod.computeEvalAnalytics(s01.initialHub);
  assert.ok(mod.renderRadarSvg(m, m, "zh").includes("<polygon"));
  assert.ok(mod.renderHeatmapSvg(an.transitionHeatmap, "en").includes("<rect"));
  assert.ok(mod.renderJudgeGaugeSvg(0.8, 0.78, 0.71, 0.85, 0.92, 0.9, "zh").includes("Rogan-Gladen"));
  assert.ok(mod.renderKappaMatrixSvg([46, 3, 2, 49], 0.95, 0.9, "en").includes("Cohen's Kappa"));
  assert.ok(mod.renderRagBarsSvg(0.82, 0.84, 0.81, 0.86, "zh").includes("NDCG@k"));
});
