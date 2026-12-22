import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const dir = fileURLToPath(new URL(".", import.meta.url));
const catalogUrl = new URL("../docs/agent_command/catalog.json", import.meta.url);

// Bundle pure V2 TypeScript engine, 14 bespoke stages, daylight figures, panels, and storage into an ESM module.
async function loadBundle() {
  const res = await build({
    absWorkingDir: dir,
    stdin: {
      contents: `
        export * from "./ts/engine/index";
        export { STAGES, MASTER_SANDBOX, getStageById } from "./ts/content/scenarios";
        export { STAGE_LESSONS, getLessonForStage } from "./ts/content/lessons";
        export { renderInteractiveFigureSvg } from "./ts/ui/figures";
        export {
          renderHeatmapSvg,
          renderJudgeGaugeSvg,
          renderKappaMatrixSvg,
          renderRagBarsSvg,
        } from "./ts/ui/panels";
        export { createDefaultSave, serializeSaveJson, parseSaveJson } from "./ts/storage/store";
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

test("100% 3-book catalog coverage: 3 books, 39 chapters, 552 sections, 140 figures mapped to 14 stages with live code examples", () => {
  assert.equal(catalog.counts.books, 3);
  assert.equal(catalog.counts.chapters, 39);
  assert.equal(catalog.counts.sections, 552);
  assert.equal(catalog.counts.figures, 140);

  const validStageIds = new Set(mod.STAGES.map((s) => s.id));
  assert.equal(validStageIds.size, 14);

  for (const ch of catalog.chapters) {
    assert.ok(validStageIds.has(ch.scenarioId), `Invalid stageId on chapter ${ch.id}`);
  }
  for (const sec of catalog.sections) {
    assert.ok(validStageIds.has(sec.scenarioId), `Invalid stageId on section ${sec.id}`);
  }
  for (const fig of catalog.figures) {
    assert.ok(validStageIds.has(fig.scenarioId), `Invalid stageId on figure ${fig.id}`);
    const zh = mod.renderInteractiveFigureSvg(fig, "zh");
    const en = mod.renderInteractiveFigureSvg(fig, "en");
    assert.ok(zh.includes("<svg") && zh.includes("</svg>"), `Bad zh SVG ${fig.id}`);
    assert.ok(en.includes("<svg") && en.includes("</svg>"), `Bad en SVG ${fig.id}`);
  }

  // Every stage M01..M14 must carry real sections, figures, live Red->Green code examples, and a Teach-First Lesson
  for (const st of mod.STAGES) {
    assert.ok(catalog.sections.some((s) => s.scenarioId === st.id), `${st.id} missing sections`);
    assert.ok(catalog.figures.some((f) => f.scenarioId === st.id), `${st.id} missing figures`);
    assert.ok(st.slots.length >= 1, `${st.id} missing track slots`);
    assert.ok(st.traceCases.length >= 1, `${st.id} missing trace forensics cases`);
    const lesson = mod.getLessonForStage(st.id);
    assert.equal(lesson.stageId, st.id, `${st.id} missing dedicated Teach-First lesson`);
    assert.ok(lesson.cards.length >= 3, `${st.id} lesson needs >=3 teaching cards`);
    assert.ok(lesson.keyTerms.length >= 3, `${st.id} lesson needs >=3 key terms`);
    assert.ok(lesson.takeaway.zh.length > 10 && lesson.takeaway.en.length > 10);
    for (const slot of st.slots) {
      assert.ok(slot.code.brokenCode.length > 30, `${st.id}/${slot.id} missing broken code example`);
      assert.ok(slot.code.patchedCode.length > 30, `${st.id}/${slot.id} missing patched code example`);
      assert.notEqual(slot.code.brokenCode, slot.code.patchedCode);
    }
  }
});

test("Teach-First flow pauses new stages until lesson is read, and deterministic simulation replay stays reproducible", () => {
  const m01 = mod.getStageById("M01");
  const fresh = mod.createStageRuntime(m01, false);
  assert.equal(fresh.lessonRead, false);
  assert.equal(fresh.paused, true);
  // While paused for reading the lesson, ticking does not crash capsules prematurely
  const stillPaused = mod.tickStage(m01, fresh, 0.5).runtime;
  assert.equal(stillPaused.crashedCount, 0);

  const runSim = () => {
    let rt = mod.completeLesson(mod.createStageRuntime(m01, false));
    assert.equal(rt.paused, false);
    for (let i = 0; i < 80; i += 1) {
      rt = mod.tickStage(m01, rt, 0.1).runtime;
    }
    return rt;
  };
  const r1 = runSim();
  const r2 = runSim();
  assert.deepEqual(r1, r2);
  assert.ok(r1.crashedCount >= 1, "Unbuilt M01 must crash real threat capsules after lesson starts lab");
});

test("Core mathematical invariants: Cohen's Kappa, Rogan-Gladen Bootstrap CI, RAG NDCG, 4-Stage Heatmap, Cache Tau & Shunt", () => {
  // 1. Cohen's Kappa vs misleading Percent Agreement (Evals Ch4)
  const skew = mod.computeCohensKappa([71, 11, 11, 7]);
  assert.equal(skew.percentAgreement, 0.78);
  assert.ok(skew.kappa < 0.35);

  const m05 = mod.getStageById("M05");
  let rt05 = mod.createStageRuntime(m05);
  rt05 = mod.runAlignmentSession(mod.runAlignmentSession(rt05));
  assert.ok(mod.computeStageAnalytics(rt05.slots, rt05.tuning).cohensKappa >= 0.78);

  // 2. Rogan-Gladen + deterministic Bootstrap 95% CI (Evals Ch5)
  const e1 = mod.estimateTrueSuccessRate(0.82, 0.92, 0.91, 202705);
  const e2 = mod.estimateTrueSuccessRate(0.82, 0.92, 0.91, 202705);
  assert.deepEqual(e1, e2);
  assert.ok(e1.ciLow <= e1.trueSuccessRate && e1.trueSuccessRate <= e1.ciHigh);

  // 3. RAG NDCG@k + 4-Stage Tool Heatmap (Evals Ch7-8)
  const m08 = mod.getStageById("M08");
  let rt08 = mod.createStageRuntime(m08);
  const badAn = mod.computeStageAnalytics(rt08.slots, rt08.tuning);
  rt08 = mod.buildSlot(rt08, "m08-rag");
  rt08 = mod.updateTuning(rt08, {
    chunkSize: 420,
    chunkOverlap: 80,
    retrievalMode: "hybrid",
    toolStages: [true, true, true, true],
  });
  const goodAn = mod.computeStageAnalytics(rt08.slots, rt08.tuning);
  assert.ok(goodAn.ragNdcgAtK >= 0.84 && goodAn.ragNdcgAtK > badAn.ragNdcgAtK + 0.25);
  assert.ok(goodAn.transitionHeatmap[1][1] < badAn.transitionHeatmap[1][1] * 0.25);

  // 4. Semantic Cache tau stale trap (AI Agents Ch11)
  const m11 = mod.getStageById("M11");
  let rt11 = mod.createStageRuntime(m11);
  const loose = mod.computeStageAnalytics(rt11.slots, rt11.tuning);
  rt11 = mod.updateTuning(rt11, { semanticCacheTau: 0.91 });
  const tight = mod.computeStageAnalytics(rt11.slots, rt11.tuning);
  assert.ok(loose.cacheHitRate > tight.cacheHitRate);
  assert.ok(loose.cacheStaleRate > 0.3 && tight.cacheStaleRate < 0.05);

  // 5. ARE Emergency Shunt reduces override rate (ARE Ch11)
  const m13 = mod.getStageById("M13");
  let rt13 = mod.createStageRuntime(m13);
  const beforeOv = mod.computeStageAnalytics(rt13.slots, rt13.tuning).overrideRate;
  rt13 = mod.pullEmergencyShunt(rt13);
  const afterOv = mod.computeStageAnalytics(rt13.slots, rt13.tuning).overrideRate;
  assert.ok(afterOv < beforeOv * 0.45);
});

function solveStageAndRun(stage) {
  // Complete Teach-First lesson, then apply hands-on builds & calibration (NO mandatory quiz gate required!)
  let rt = mod.completeLesson(mod.createStageRuntime(stage, false));
  const g = stage.goal;

  for (const sid of g.requiredSlotIds) {
    rt = mod.buildSlot(rt, sid);
  }
  if (g.minKappa !== undefined) {
    for (let i = 0; i < 4 && mod.computeStageAnalytics(rt.slots, rt.tuning).cohensKappa < g.minKappa; i += 1) {
      rt = mod.runAlignmentSession(rt);
    }
  }
  if (g.minJudgeTpr !== undefined || g.minJudgeTnr !== undefined) {
    rt = mod.updateTuning(rt, { judgeTpr: 0.93, judgeTnr: 0.92 });
  }
  if (g.minNdcg !== undefined || g.minHardenedToolStages !== undefined) {
    rt = mod.updateTuning(rt, {
      chunkSize: 420,
      chunkOverlap: 80,
      retrievalMode: "hybrid",
      toolStages: [true, true, true, true],
    });
  }
  if (g.semanticCacheTauRange || g.cascadeThresholdRange || g.requireKvCache) {
    rt = mod.updateTuning(rt, {
      semanticCacheTau: 0.91,
      cascadeThreshold: 0.8,
      kvCachePinned: true,
    });
  }
  if (g.forbidL4Authority || g.maxShuntThreshold !== undefined || g.maxAceBlastCap !== undefined) {
    rt = mod.pullEmergencyShunt(rt);
  }
  if (g.requireDigitalTwin) {
    rt = mod.updateTuning(rt, { digitalTwinVerified: true });
  }
  if (g.minOwaspCap !== undefined) {
    rt = mod.updateTuning(rt, { owaspCap: 92 });
  }
  if (g.requireConsensusVeto || g.minAreAgents !== undefined) {
    rt = mod.updateTuning(rt, {
      coordinationMode: "consensus_veto",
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

  // Advance live railway traffic for 26 simulated seconds at 0.1s ticks
  for (let i = 0; i < 260 && !rt.mastered; i += 1) {
    rt = mod.tickStage(stage, rt, 0.1).runtime;
  }
  return rt;
}

test("All 14 bespoke stages crash live capsules initially and reach live Mastery once taught, patched & calibrated without quiz gates", () => {
  for (const st of mod.STAGES) {
    // 1. Unpatched track after lesson MUST crash real threat capsules
    let rawRt = mod.completeLesson(mod.createStageRuntime(st, false));
    const coachBefore = mod.buildCoachGuide(st, rawRt);
    assert.ok(coachBefore.nextStep !== null, `${st.id} missing coach guidance`);
    for (let i = 0; i < 120; i += 1) {
      rawRt = mod.tickStage(st, rawRt, 0.1).runtime;
    }
    assert.ok(rawRt.crashedCount >= 1, `${st.id} unpatched track should experience real capsule crashes`);
    assert.equal(rawRt.mastered, false, `${st.id} should not master unpatched`);

    // 2. Patched & calibrated track runs live capsules cleanly to Mastery (without forced quiz stamping)
    const solved = solveStageAndRun(st);
    assert.equal(solved.mastered, true, `${st.id} failed to master after patches (streak=${solved.cleanStreak}, crashes=${solved.crashedCount})`);
  }
});

test("Save serialization round-trip and daylight SVG scientific panels render valid markup", () => {
  const save = mod.createDefaultSave();
  save.lang = "en";
  save.viewMode = "2d";
  save.learnedStages = ["M01", "M02"];
  save.progress.M01 = { mastered: true, bestStreak: 7, completedAt: 12345 };
  assert.deepEqual(mod.parseSaveJson(mod.serializeSaveJson(save)), save);

  const m08 = mod.getStageById("M08");
  const rt = mod.createStageRuntime(m08);
  const an = mod.computeStageAnalytics(rt.slots, rt.tuning);
  assert.ok(mod.renderHeatmapSvg(an.transitionHeatmap, "zh").includes("<rect"));
  assert.ok(mod.renderJudgeGaugeSvg(0.82, 0.78, 0.71, 0.85, 0.92, 0.91, "en").includes("Rogan-Gladen"));
  assert.ok(mod.renderKappaMatrixSvg([46, 3, 2, 49], 0.95, 0.9, "zh").includes("Cohen's Kappa"));
  assert.ok(mod.renderRagBarsSvg(0.82, 0.84, 0.81, 0.86, "en").includes("NDCG@k"));
});
