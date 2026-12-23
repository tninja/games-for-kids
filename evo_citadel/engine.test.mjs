import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const dir = fileURLToPath(new URL(".", import.meta.url));
const catalogUrl = new URL("../docs/evo_citadel/catalog.json", import.meta.url);

// Bundle pure TypeScript engine, continuous Civ-II campaign, tech tree, figures, and storage helpers in memory.
async function loadBundle() {
  const res = await build({
    absWorkingDir: dir,
    stdin: {
      contents: `
        export * from "./ts/engine/index";
        export {
          CAMPAIGN_CHAPTERS,
          MASTER_SANDBOX,
          WONDERS,
          getChapterById,
          applyChapterExpansion,
          applyHealthyEvolutionForChapter,
          synthesizeBaselineForChapter,
        } from "./ts/content/campaign";
        export {
          TECH_TREE,
          getTechById,
          getTechsForChapter,
          canResearchTech,
          deriveUnlockedTools,
        } from "./ts/content/techTree";
        export { CHAPTER_BACKGROUNDS, getBackgroundForChapter } from "./ts/content/backgrounds";
        export { renderInteractiveFigureSvg } from "./ts/ui/figures";
        export { renderRadarSvg, renderMainSequenceSvg, renderDsmHtml } from "./ts/ui/panels";
        export { serializeSaveJson, parseSaveJson } from "./ts/reader/storage";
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

test("100% book catalog coverage: 9 chapters, 184 sections, 20 case studies, 20 sidebars, 108 figures mapped to CH1..CH9 & T01..T20", () => {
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

  const validChapterIds = new Set(mod.CAMPAIGN_CHAPTERS.map((c) => c.id));
  const validTechIds = new Set(mod.TECH_TREE.map((t) => t.id));
  assert.equal(validChapterIds.size, 9);
  assert.equal(validTechIds.size, 20);

  for (const sec of catalog.sections) {
    assert.ok(validChapterIds.has(sec.scenarioId), `Invalid scenarioId on section ${sec.id}`);
    assert.ok(validTechIds.has(sec.techId), `Invalid techId on section ${sec.id}`);
  }
  for (const cs of catalog.caseStudies) {
    assert.ok(validChapterIds.has(cs.scenarioId), `Invalid scenarioId on case study ${cs.id}`);
    assert.ok(validTechIds.has(cs.techId), `Invalid techId on case study ${cs.id}`);
  }
  for (const sb of catalog.sidebars) {
    assert.ok(validChapterIds.has(sb.scenarioId), `Invalid scenarioId on sidebar ${sb.id}`);
  }
  const seenFigs = new Set();
  for (const fig of catalog.figures) {
    assert.ok(validChapterIds.has(fig.scenarioId), `Invalid scenarioId on figure ${fig.id}`);
    assert.ok(!seenFigs.has(fig.number), `Duplicate figure ${fig.number}`);
    seenFigs.add(fig.number);
    const svgZh = mod.renderInteractiveFigureSvg(fig, "zh");
    const svgEn = mod.renderInteractiveFigureSvg(fig, "en");
    assert.ok(svgZh.includes("<svg") && svgZh.includes("</svg>"), `Missing zh SVG for ${fig.id}`);
    assert.ok(svgEn.includes("<svg") && svgEn.includes("</svg>"), `Missing en SVG for ${fig.id}`);
  }
});

test("10-Year Civilization II Continuous Evolution (2016 CH1 -> 2026 CH9) on ONE persistent living architecture", () => {
  let save = mod.createInitialSave();
  let liveTopo = mod.cloneTopology(mod.CAMPAIGN_CHAPTERS[0].initialCitadel);
  assert.equal(liveTopo.nodes.length, 3);
  assert.equal(save.currentYear, 2016);
  assert.equal(save.researchPoints, 2);

  for (let i = 0; i < mod.CAMPAIGN_CHAPTERS.length; i += 1) {
    const ch = mod.CAMPAIGN_CHAPTERS[i];
    if (i > 0) {
      // Expand DIRECTLY on top of the player's actual previous-year living architecture!
      liveTopo = mod.applyChapterExpansion(liveTopo, ch.expansion);
    }

    // Verify founding 2016 nodes physically survive across all 10 years!
    assert.ok(liveTopo.nodes.some((n) => n.id === "catalog"), `2016 catalog missing in ${ch.id}`);
    assert.ok(liveTopo.nodes.some((n) => n.id === "ratings"), `2016 ratings missing in ${ch.id}`);
    assert.ok(liveTopo.nodes.some((n) => n.id === "primary-db"), `2016 primary-db missing in ${ch.id}`);

    // Verify Ch1's automated cycle_guard persisted into every subsequent year!
    if (i > 0) {
      assert.equal(
        mod.hasSentinel(liveTopo, "cycle_guard"),
        true,
        `Ch1 cycle_guard failed to persist into ${ch.id}`,
      );
    }

    // Verify ignoring this year's new organic pressure FAILS the year!
    const evalScen = { ...ch, initialCitadel: liveTopo };
    const ignored = mod.simulateEra(evalScen, liveTopo, 0);
    assert.equal(
      ignored.passed,
      false,
      `Chapter ${ch.id} unexpectedly passed without evolving the system!`,
    );

    // Research all required Techs for this chapter using earned Research Points (zero RP starvation!)
    for (const tid of ch.requiredTechs) {
      const check = mod.canResearchTech(tid, save.unlockedTechs, save.researchPoints);
      assert.equal(
        check.ok,
        true,
        `Cannot research ${tid} in ${ch.id}: reason=${check.reason} rp=${save.researchPoints}`,
      );
      const tech = mod.getTechById(tid);
      save.researchPoints -= tech.costRp;
      save.unlockedTechs.push(tid);
    }

    // Engineer the live persistent empire and verify Mastery!
    liveTopo = mod.applyHealthyEvolutionForChapter(ch.chapterNumber, liveTopo);
    const solved = mod.simulateEra(evalScen, liveTopo, 0);
    assert.equal(
      solved.passed,
      true,
      `Chapter ${ch.id} failed after evolution: violations=${JSON.stringify(solved.violations)} corrupted=${solved.corruptionEvents}`,
    );
    assert.equal(
      solved.mastery,
      true,
      `Chapter ${ch.id} passed but missed mastery! after=${JSON.stringify(solved.after)} metrics=${JSON.stringify({ q: solved.afterMetrics.quantumCount, d: solved.afterMetrics.avgDistance, cyc: solved.afterMetrics.cycles.length, au: solved.afterMetrics.archUnitViolations.length })}`,
    );

    // Commit Wonder, RP & Chronicle to persistent save
    save = mod.deployReportToCitadel(save, ch, solved, liveTopo);
    assert.ok(save.builtWonders.includes(ch.wonder.id), `Wonder ${ch.wonder.id} not built for ${ch.id}`);
  }

  // Final 2026 Empire Civilization Victory invariants!
  assert.equal(liveTopo.nodes.length, 14);
  assert.equal(save.unlockedTechs.length, 20);
  assert.equal(save.builtWonders.length, 9);
  assert.equal(save.chronicle.length, 9);
  assert.equal(save.completedScenarios.length, 9);
  assert.equal(save.masteredScenarios.length, 9);
});

test("Direct Chapter Jump-In synthesizes authentic cumulative baselines for all 9 chapters", () => {
  for (let chNum = 1; chNum <= 9; chNum += 1) {
    const ch = mod.CAMPAIGN_CHAPTERS[chNum - 1];
    const base = mod.synthesizeBaselineForChapter(chNum);
    assert.equal(base.builtWonders.length, chNum - 1);
    const untouched = mod.simulateEra({ ...ch, initialCitadel: base.topology }, base.topology, 0);
    assert.equal(untouched.passed, false, `Synthesized jump-in ${ch.id} should present live challenge`);

    const fixed = mod.applyHealthyEvolutionForChapter(chNum, base.topology);
    const solved = mod.simulateEra({ ...ch, initialCitadel: base.topology }, fixed, 0);
    assert.equal(solved.passed, true, `Synthesized jump-in ${ch.id} failed to solve`);
  }
});

test("20-Node Tech Tree DAG integrity & Civilopedia Teach-First lesson completeness", () => {
  const validFigureIds = new Set(catalog.figures.map((f) => f.id));
  const seen = new Set();

  for (const tech of mod.TECH_TREE) {
    assert.ok(!seen.has(tech.id), `Duplicate tech ${tech.id}`);
    seen.add(tech.id);
    for (const pre of tech.prerequisites) {
      assert.ok(seen.has(pre), `Tech ${tech.id} prerequisite ${pre} must appear earlier in DAG`);
    }
    assert.ok(tech.lesson.plainExplain.zh.length > 20 && tech.lesson.plainExplain.en.length > 20);
    assert.ok(tech.lesson.keyPoints.length >= 3, `Tech ${tech.id} needs >= 3 takeaways`);
    assert.ok(tech.lesson.workedExample.code.length > 20, `Tech ${tech.id} needs concrete code example`);
    assert.ok(validFigureIds.has(tech.lesson.figureId), `Tech ${tech.id} invalid figureId ${tech.lesson.figureId}`);
  }

  // Every chapter CH1..CH9 and SANDBOX must provide rich Architect/Problem/Evolution background context
  for (const id of [...mod.CAMPAIGN_CHAPTERS.map((c) => c.id), "SANDBOX"]) {
    const bg = mod.getBackgroundForChapter(id);
    assert.equal(bg.chapterId, id, `Missing dedicated background story for ${id}`);
    assert.ok(bg.architectRole.zh.length > 25 && bg.architectRole.en.length > 25);
    assert.ok(bg.problemStory.zh.length > 25 && bg.problemStory.en.length > 25);
    assert.ok(bg.evolutionIdea.zh.length > 25 && bg.evolutionIdea.en.length > 25);
  }
});

test("Deterministic replay, real multi-dimensional trade-offs, debt refactor & v1->v2 save migration", () => {
  const ch1 = mod.CAMPAIGN_CHAPTERS[0];
  const fixed1 = mod.applyHealthyEvolutionForChapter(1, ch1.initialCitadel);
  const r1 = mod.simulateEra(ch1, fixed1, 0);
  const r2 = mod.simulateEra(ch1, fixed1, 0);
  assert.deepEqual(r1, r2);

  // Manual Governance Board genuinely hurts Cycle Time
  const sb = mod.MASTER_SANDBOX;
  const cleanDims = mod.computeSixDimensions(
    sb.initialCitadel,
    mod.computeEngineeringMetrics(sb.initialCitadel),
  );
  const manualTopo = mod.updatePipelineConfig(sb.initialCitadel, { governanceMode: "manual_board" });
  const manualDims = mod.computeSixDimensions(
    manualTopo,
    mod.computeEngineeringMetrics(manualTopo),
  );
  assert.ok(manualDims.cycleTime < cleanDims.cycleTime - 15);

  // Legacy v1 save & legacy "3d" viewMode migrate cleanly to v2 / "2.5d"
  const migrated = mod.parseSaveJson(
    JSON.stringify({ version: 1, lang: "en", viewMode: "3d", currentScenarioId: "S06" }),
  );
  assert.equal(migrated.version, 2);
  assert.equal(migrated.lang, "en");
  assert.equal(migrated.viewMode, "2.5d");
  assert.equal(migrated.currentScenarioId, "CH1");

  const migrated2d = mod.parseSaveJson(
    JSON.stringify({ version: 2, lang: "zh", viewMode: "2d", currentScenarioId: "CH3" }),
  );
  assert.equal(migrated2d.viewMode, "2d");

  // Save JSON round-trip & debt refactor
  let save = mod.createInitialSave();
  save.debtLedger.push({ scenarioId: "CH3", severity: 5, label: { zh: "债", en: "Debt" } });
  assert.equal(mod.totalDebtPenalty(save), 5);
  save = mod.refactorCitadelDebt(save);
  assert.equal(mod.totalDebtPenalty(save), 0);
  const rt = mod.parseSaveJson(mod.serializeSaveJson(save));
  assert.equal(rt.currentYear, 2016);
});

test("4-Advisor High Council, Tech-Aware Coach, SVG visualizers & zero dead-end original-text UI", async () => {
  const ch4 = mod.CAMPAIGN_CHAPTERS[3];
  const base4 = mod.synthesizeBaselineForChapter(4);
  const m4 = mod.computeEngineeringMetrics(base4.topology);
  const d4 = mod.computeSixDimensions(base4.topology, m4);

  // Advisors detect live issues on Ch4 (Zone of Pain + ArchUnit + missing techs)
  const advisors = mod.buildAdvisorCouncil(ch4, base4.topology, m4, d4, base4.unlockedTechs);
  assert.equal(advisors.length, 4);
  assert.notEqual(advisors[0].mood, "ok"); // Architect flags ArchUnit / Zone of Pain
  assert.equal(advisors[3].focusTab, "tech"); // CFO points player to research Ch4 techs

  const coachBefore = mod.buildChapterCoach(ch4, base4.topology, m4, base4.unlockedTechs);
  assert.equal(coachBefore.readyToSimulate, false);
  assert.ok(coachBefore.missingTechIds.includes("T06"));

  const fixed4 = mod.applyHealthyEvolutionForChapter(4, base4.topology);
  const coachAfter = mod.buildChapterCoach(
    ch4,
    fixed4,
    mod.computeEngineeringMetrics(fixed4),
    [...base4.unlockedTechs, "T06", "T07", "T08"],
  );
  assert.equal(coachAfter.readyToSimulate, true);

  // Precision SVG visualizers
  const radar = mod.renderRadarSvg(d4, d4, "zh");
  const ms = mod.renderMainSequenceSvg(m4, "catalog", "en");
  const dsm = mod.renderDsmHtml(m4);
  assert.ok(radar.includes("<svg") && radar.includes("polygon"));
  assert.ok(ms.includes("<svg") && ms.includes("catalog"));
  assert.ok(dsm.includes("dsm-table"));

  // Built bundle must NOT expose dead-end "Original text / Book Reader" buttons
  const appJs = await readFile(new URL("../docs/evo_citadel/app.js", import.meta.url), "utf8");
  assert.equal(appJs.includes("Book Reader (.md)"), false);
  assert.equal(appJs.includes("Book Ref"), false);
  assert.equal(appJs.includes("btn-reader"), false);
});
