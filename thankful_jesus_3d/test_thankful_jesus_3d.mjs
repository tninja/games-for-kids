import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";

const require = createRequire(import.meta.url);
const App3D = require("../docs/thankful_jesus_3d/app.js");
const {
  ThankfulScene3D,
  STORAGE_KEY_3D,
  applyAction,
  configure3DAssetPaths,
  createInitialState,
  loadSavedProgress3D,
  saveProgress3D,
  seedGardenLeavesFromDecorations,
  stepGame
} = App3D;

// 1. Verify build bundle is in sync
execFileSync(process.execPath, ["thankful_jesus_3d/ts/build.mjs", "--check"], { stdio: "pipe" });

// 2. Verify idempotent asset path prefixing
configure3DAssetPaths("../thankful_jesus/");
configure3DAssetPaths("../thankful_jesus/");

// 3. Independent 3D storage with one-time read-only migration from 2D progress & garden decorations
{
  const mem = new Map();
  const mockStore = {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => mem.set(k, v),
    removeItem: (k) => mem.delete(k)
  };
  mem.set(
    "thankful_jesus_v2_progress",
    JSON.stringify({
      schemaVersion: 2,
      unlockedStories: ["loaves_and_fish"],
      unlockedVerses: ["john_6_11"],
      unlockedSongs: ["jesus_loves_me", "amazing_grace"],
      gardenDecorations: ["jesus_love", "family", "creation"],
      bestScores: { loaves_and_fish: { stars: 3, score: 120 } },
      preferences: { ageMode: "explorer", langMode: "dual", muted: false, autoRead: false, harpMusic: true, reducedMotion: false }
    })
  );

  const loaded = loadSavedProgress3D(mockStore);
  assert.equal(loaded.migratedFrom2D, true, "First 3D load should migrate read-only progress from 2D storage");
  assert.deepEqual(loaded.progress.gardenDecorations, ["jesus_love", "family", "creation"]);

  const state = createInitialState({ savedProgress: loaded.progress, skipOpening: true });
  seedGardenLeavesFromDecorations(state);
  assert.equal(state.prayers.length, 3, "Imported 2D garden decorations should blossom as 3D leaves on the Olive Tree");

  assert.equal(saveProgress3D(state, mockStore), true);
  assert.ok(mem.has(STORAGE_KEY_3D), "Should save under independent 3D storage key");
  const reloaded = loadSavedProgress3D(mockStore);
  assert.equal(reloaded.migratedFrom2D, false, "Subsequent loads should read directly from 3D storage");
}

// 4. Headless Three.js 3D Storybook Diorama walks through ALL phases cleanly
{
  const scene3d = new ThankfulScene3D(null, true);
  const state = createInitialState({ skipOpening: false, seed: 2026 });

  // Opening Pop-Up Bible
  scene3d.render(state, 1 / 60);
  let tel = scene3d.telemetry();
  assert.equal(tel.webglAvailable, false);
  assert.equal(tel.activeMode, "opening");
  assert.equal(tel.hasSkyDome, true, "Opening should build sunlit storybook sky dome");
  assert.ok(tel.interactiveObjects >= 1, "Closed 3D Bible should be registered for raycasting");

  // Open Bible -> book_opening -> lake_zoom -> title
  applyAction(state, { type: "OPEN_BIBLE" });
  for (let i = 0; i < 400 && state.phase === "opening"; i++) {
    stepGame(state, 1 / 30);
    scene3d.render(state, 1 / 30);
  }
  assert.equal(state.phase, "title", "Opening sequence should smoothly glide into Galilee title diorama");
  scene3d.render(state, 1 / 60);
  assert.equal(scene3d.telemetry().activeMode, "title_galilee");

  // Stage 1: Loaves & Fish 3D hillside + collectible food raycast targets
  applyAction(state, { type: "START_JOURNEY" });
  applyAction(state, { type: "LOAVES_ADVANCE_INTRO" });
  scene3d.render(state, 1 / 60);
  tel = scene3d.telemetry();
  assert.equal(tel.activeMode, "stage1");
  assert.ok(tel.interactiveObjects >= 7, "Stage 1 should expose 3D loaves/fish + Jesus + tree + basket for raycasting");

  // Stage 2: Run Back to Jesus 3D chase road + dramatic 180-degree turnaround!
  state.stageIndex = 1;
  state.stageState = null;
  state.phase = "stage_complete";
  applyAction(state, { type: "NEXT_STAGE" }); // Advances to index 2 if already 1 -> let's set stageIndex = 0 first
  state.stageIndex = 0;
  state.phase = "stage_complete";
  applyAction(state, { type: "NEXT_STAGE" });
  applyAction(state, { type: "BEGIN_STAGE" });
  assert.equal(state.stageState?.kind, "run_back_to_jesus");
  scene3d.render(state, 1 / 30);
  assert.equal(scene3d.telemetry().activeMode, "stage2");
  assert.ok(scene3d.telemetry().turnOrbitRad < 0.2, "Chase camera starts looking forward down the road");

  // Trigger 180-degree turnaround back to Jesus
  state.stageState.subPhase = "turn_decision";
  applyAction(state, { type: "RUNBACK_TURN_AROUND" });
  for (let i = 0; i < 90; i++) scene3d.render(state, 1 / 30);
  assert.ok(scene3d.telemetry().turnOrbitRad > 2.8, "Camera should orbit ~180 degrees (PI rad) to reveal Jesus waiting back down the road");

  // Stage 3: David's 3D Golden Harp (5 strings in explorer, 8 in music room)
  applyAction(state, { type: "OPEN_MUSIC_ROOM" });
  scene3d.render(state, 1 / 60);
  tel = scene3d.telemetry();
  assert.equal(tel.activeMode, "harp_8");
  assert.equal(tel.interactiveObjects, 8, "3D Golden Harp in Music Room should expose all 8 pluckable 3D strings");

  // Stage 4: Verse Builder 3D scroll garden
  state.phase = "stage_complete";
  state.stageIndex = 2;
  applyAction(state, { type: "NEXT_STAGE" });
  applyAction(state, { type: "BEGIN_STAGE" });
  assert.equal(state.stageState?.kind, "verse_builder");
  scene3d.render(state, 1 / 60);
  assert.equal(scene3d.telemetry().activeMode, "stage4");

  // Gospel Spread 3D diorama
  state.phase = "stage_complete";
  state.stageIndex = 3;
  applyAction(state, { type: "NEXT_STAGE" });
  assert.equal(state.phase, "gospel_spread");
  scene3d.render(state, 1 / 60);
  assert.equal(scene3d.telemetry().activeMode, "gospel");
  applyAction(state, { type: "GOSPEL_NEXT_SLIDE" });
  scene3d.render(state, 1 / 60);
  applyAction(state, { type: "GOSPEL_NEXT_SLIDE" });
  scene3d.render(state, 1 / 60);

  // 360-degree Rotatable Gratitude Olive Tree + hanging prayer leaves
  applyAction(state, { type: "GOSPEL_NEXT_SLIDE" });
  assert.equal(state.phase, "prayer_card");
  applyAction(state, { type: "ADD_PRAYER", stickerId: "jesus_love", leafColor: "gold", customMessage: "Thank you Jesus!", authorLabel: "Luke" });
  applyAction(state, { type: "ADD_PRAYER", stickerId: "family", leafColor: "sky", customMessage: "Thank you for family", authorLabel: "John" });
  scene3d.render(state, 1 / 60);
  tel = scene3d.telemetry();
  assert.equal(tel.activeMode, "garden_tree");
  assert.equal(tel.prayerLeafMeshes, 2, "3D Olive Tree should display 2 hanging 3D prayer leaf meshes");

  const yawBefore = tel.treeOrbitYaw;
  scene3d.orbitTreeBy(1.2);
  scene3d.render(state, 1 / 60);
  assert.ok(Math.abs(scene3d.telemetry().treeOrbitYaw - (yawBefore + 1.2)) < 0.05, "Dragging should orbit 360 degrees around the Gratitude Olive Tree");
}

console.log("All thankful_jesus_3d tests passed!");
