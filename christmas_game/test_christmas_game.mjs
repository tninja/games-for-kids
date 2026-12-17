import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const ChristmasGame = require("../docs/christmas_game/app.js");
const {
  CHRISTMAS_SONGS,
  ChristmasFpsSimulation,
  ChristmasRenderer3D,
  DEFAULT_YAW,
  HolidayMusic,
  HolidaySpeech,
  LANDMARKS,
  VILLAGE_RADIUS,
  buildKeepsakeSpec,
  parseSaveData,
  serializeSaveData
} = ChristmasGame;

function inspectJpeg(filePath) {
  const buf = fs.readFileSync(filePath);
  assert.equal(buf[0], 0xff, "JPEG SOI byte 0");
  assert.equal(buf[1], 0xd8, "JPEG SOI byte 1");

  let offset = 2;
  let width = 0;
  let height = 0;
  while (offset + 4 <= buf.length && buf[offset] === 0xff) {
    const marker = buf[offset + 1];
    if (marker === 0xda) break;
    assert.notEqual(marker, 0xe1, `EXIF APP1 marker must be stripped in ${path.basename(filePath)}`);
    assert.notEqual(marker, 0xe2, `APP2 metadata marker must be stripped in ${path.basename(filePath)}`);
    assert.notEqual(marker, 0xed, `IPTC APP13 marker must be stripped in ${path.basename(filePath)}`);
    const segLen = buf.readUInt16BE(offset + 2);
    if (marker === 0xc0 || marker === 0xc2) {
      height = buf.readUInt16BE(offset + 5);
      width = buf.readUInt16BE(offset + 7);
    }
    offset += 2 + segLen;
  }
  return { width, height, bytes: buf.length };
}

function aimAndShootTarget(sim, targetId) {
  const t = sim.targets.find((item) => item.id === targetId);
  assert.ok(t && t.visible, `Target ${targetId} must be visible before shooting`);
  if (sim.activeHero !== "luke") sim.swapHero();
  sim.x = t.x;
  sim.z = t.z + 6.0;
  sim.yaw = 0;
  sim.pitch = 0.1;
  for (let i = 0; i < 15; i += 1) sim.step(0.04, {});
  // Re-align x/z in case drifting cloud moved while cooling down
  sim.x = t.x;
  sim.z = t.z + 6.0;
  sim.step(0.01, {});
  assert.equal(sim.aimTargetId, targetId, `Soft aim-assist should lock onto ${targetId}`);
  sim.step(0.02, { action: true });
  for (let i = 0; i < 40; i += 1) sim.step(0.025, {});
}

function walkAndScanTarget(sim, targetId) {
  const t = sim.targets.find((item) => item.id === targetId);
  assert.ok(t && t.visible, `Target ${targetId} must be visible before scanning`);
  if (sim.activeHero !== "john") sim.swapHero();
  sim.x = t.x;
  sim.z = t.z + 3.0;
  sim.yaw = 0;
  for (let i = 0; i < 15; i += 1) sim.step(0.04, {});
  sim.step(0.02, { action: true });
  sim.step(0.02, {});
}

function completeQuestA(sim, testWrongBell = false) {
  assert.equal(sim.questAStage, "scan_mounds");
  walkAndScanTarget(sim, "qa_mound_1");
  walkAndScanTarget(sim, "qa_mound_2");
  walkAndScanTarget(sim, "qa_mound_3");
  assert.equal(sim.questAStage, "ring_bells");

  if (testWrongBell) {
    sim.drainSounds();
    aimAndShootTarget(sim, "qa_bell_2");
    assert.ok(sim.drainSounds().some((c) => c.kind === "bell_oops"));
    assert.equal(sim.bellNextOrder, 1);
  }

  aimAndShootTarget(sim, "qa_bell_1");
  aimAndShootTarget(sim, "qa_bell_2");
  aimAndShootTarget(sim, "qa_bell_3");
  assert.equal(sim.questAStage, "complete");
  assert.ok(sim.ornamentsCollected.has("ornament_bell"));
}

function completeQuestB(sim) {
  assert.equal(sim.questBStage, "scan_porch");
  walkAndScanTarget(sim, "qb_track_1");
  walkAndScanTarget(sim, "qb_track_2");
  assert.equal(sim.questBStage, "pop_lever");

  aimAndShootTarget(sim, "qb_lever");
  assert.equal(sim.questBStage, "peace_table");

  const table = sim.targets.find((t) => t.id === "qb_peace_table");
  sim.x = table.x;
  sim.z = table.z + 2.5;
  sim.step(0.02, { interact: true });
  sim.step(0.02, {});
  assert.equal(sim.questBStage, "complete");
  assert.ok(sim.ornamentsCollected.has("ornament_ribbon"));
}

function completeQuestC(sim, testDecoy = false) {
  assert.equal(sim.questCStage, "melt_lanterns");
  aimAndShootTarget(sim, "qc_lantern_1");
  aimAndShootTarget(sim, "qc_lantern_2");
  aimAndShootTarget(sim, "qc_lantern_3");
  assert.equal(sim.questCStage, "scan_runes");

  sim.drainSounds();
  walkAndScanTarget(sim, "qc_rune_1");
  walkAndScanTarget(sim, "qc_rune_2");
  walkAndScanTarget(sim, "qc_rune_3");
  assert.equal(sim.questCStage, "find_star");
  assert.ok(sim.drainSounds().some((c) => c.kind === "lullaby"));

  if (testDecoy) {
    walkAndScanTarget(sim, "qc_star_decoy_1");
    assert.equal(sim.realStarRevealed, false);
  }

  walkAndScanTarget(sim, "qc_star_real");
  assert.equal(sim.realStarRevealed, true);

  const star = sim.targets.find((t) => t.id === "qc_star_real");
  sim.x = star.x;
  sim.z = star.z - 2.5;
  sim.step(0.02, { interact: true });
  sim.step(0.02, {});
  assert.equal(sim.questCStage, "complete");
  assert.ok(sim.ornamentsCollected.has("ornament_star"));
}

// 1. Build sync, ASCII check, and docs/index.html launch link
execFileSync(process.execPath, ["christmas_game/ts/build.mjs", "--check"], { stdio: "pipe" });
const appJs = fs.readFileSync("docs/christmas_game/app.js", "utf8");
for (let i = 0; i < appJs.length; i += 1) {
  assert.ok(appJs.charCodeAt(i) <= 127, `Non-ASCII byte in app.js at ${i}`);
}
assert.ok(fs.readFileSync("docs/index.html", "utf8").includes('href="christmas_game/index.html"'));

// 2. Sanitized images EXIF/GPS-free, compact, upright
const imgDir = "docs/christmas_game/img";
for (const name of [
  "christmas_tree.jpg",
  "saber_side.jpg",
  "saber_closeup.jpg",
  "rudolph_jingle.jpg",
  "christmas_hippo.jpg"
]) {
  const info = inspectJpeg(path.join(imgDir, name));
  assert.ok(info.bytes < 350 * 1024);
  assert.ok(info.width > 0 && info.width <= 1024);
  assert.ok(info.height > 0 && info.height <= 1024);
  if (name === "christmas_tree.jpg" || name === "saber_closeup.jpg") {
    assert.ok(info.height > info.width);
  }
}

// 3. Movement, collisions, and Santa blizzard gate lock
{
  const sim = new ChristmasFpsSimulation();
  sim.startPrologue();
  sim.enterVillage();
  assert.equal(sim.yaw, DEFAULT_YAW);

  sim.step(1 / 60, { turnDelta: Math.PI / 2 });
  const startX = sim.x;
  for (let i = 0; i < 20; i += 1) sim.step(1 / 60, { forward: 1 });
  assert.ok(sim.x > startX + 2.5);

  for (let i = 0; i < 400; i += 1) sim.step(0.05, { forward: 1 });
  assert.ok(Math.hypot(sim.x, sim.z) <= VILLAGE_RADIUS);

  sim.x = 0;
  sim.z = -38;
  sim.yaw = 0;
  for (let i = 0; i < 30; i += 1) sim.step(0.04, { forward: 1 });
  assert.ok(sim.z >= -41.0);
}

// 4. Full 5-Act campaign end-to-end (A -> B -> C -> Act 4 Santa Workshop -> Sleigh -> Act 5 Grinch -> Finale!)
{
  const sim = new ChristmasFpsSimulation();
  sim.enterVillage();
  completeQuestA(sim, true);
  completeQuestB(sim);
  completeQuestC(sim, true);

  assert.equal(sim.santaGateUnlocked, true);
  assert.equal(sim.act4Stage, "align_gears");

  // Act 4 Step 1: John aligns 3 Toy-Conveyor Gears
  walkAndScanTarget(sim, "a4_gear_1");
  walkAndScanTarget(sim, "a4_gear_2");
  walkAndScanTarget(sim, "a4_gear_3");
  assert.equal(sim.act4Stage, "pop_latches", "Aligning 3 Toy Gears should reveal 4 Sleigh Latches");

  // Act 4 Step 2: Luke pops 4 Frosted Sleigh Latches
  aimAndShootTarget(sim, "a4_latch_1");
  aimAndShootTarget(sim, "a4_latch_2");
  aimAndShootTarget(sim, "a4_latch_3");
  aimAndShootTarget(sim, "a4_latch_4");
  assert.equal(sim.act4Stage, "ready_takeoff", "Popping 4 latches should ready Santa's Sleigh");
  assert.equal(sim.superLauncher, true, "Santa should upgrade Luke's Super Cheer Snowball Launcher");

  // Act 4 Step 3: Board Santa's Sleigh (E) -> Sleigh Flight -> Mt. Grinch Showdown
  sim.x = 0;
  sim.z = -44;
  sim.step(0.02, { interact: true });
  assert.equal(sim.phase, "sleigh_flight");

  for (let i = 0; i < 80; i += 1) {
    sim.step(0.05, {});
    if (sim.phase === "grinch_showdown") break;
  }
  assert.equal(sim.phase, "grinch_showdown", "Sleigh flight should deliver team to Mt. Grinch Peak");
  assert.equal(sim.grinchRound, 1);
  assert.equal(sim.grumpyMeter, 100);

  // Act 5 Round 1: pop 3 clouds -> Combo 1 -> Grumpy Meter 66
  aimAndShootTarget(sim, "a5_cloud_1");
  aimAndShootTarget(sim, "a5_cloud_2");
  aimAndShootTarget(sim, "a5_cloud_3");
  assert.equal(sim.comboReadyIndex, 1, "Round 1 clouds cleared should ready Combo 1");
  sim.step(0.02, { comboIndex: 1 });
  assert.equal(sim.grumpyMeter, 66);
  assert.equal(sim.grinchRound, 2);

  // Act 5 Round 2: John scans Sneaky Snow-Cannon + Luke pops 3 clouds -> Combo 2 -> Grumpy Meter 33
  walkAndScanTarget(sim, "a5_cannon");
  aimAndShootTarget(sim, "a5_cloud_1");
  aimAndShootTarget(sim, "a5_cloud_2");
  aimAndShootTarget(sim, "a5_cloud_3");
  assert.equal(sim.comboReadyIndex, 2, "Round 2 clouds + cannon scan should ready Combo 2");
  sim.step(0.02, { comboIndex: 2 });
  assert.equal(sim.grumpyMeter, 33);
  assert.equal(sim.grinchRound, 3);

  // Act 5 Round 3: Luke pops 4 clouds -> Combo 3 -> Grumpy Meter 0 -> Tree Finale!
  aimAndShootTarget(sim, "a5_cloud_1");
  aimAndShootTarget(sim, "a5_cloud_2");
  aimAndShootTarget(sim, "a5_cloud_3");
  aimAndShootTarget(sim, "a5_cloud_4");
  assert.equal(sim.comboReadyIndex, 3, "Round 3 clouds cleared should ready Combo 3");
  sim.step(0.02, { comboIndex: 3 });

  assert.equal(sim.grumpyMeter, 0);
  assert.equal(sim.phase, "tree_finale", "Combo 3 should trigger the heartwarming Tree Finale");
  assert.equal(sim.ornamentsCollected.size, 4, "All 4 Spirit Ornaments collected");
  assert.equal(sim.finaleUnlocked, true);

  // Keepsake Postcard metadata check
  const keepsake = buildKeepsakeSpec(sim.getSnapshot());
  assert.equal(keepsake.width, 1080);
  assert.equal(keepsake.height, 1440);
  assert.ok(keepsake.headline.includes("Merry Christmas 2026, John & Luke"));
  assert.ok(keepsake.subtitle.includes("4/4 Spirit Ornaments"));

  // Save/Load round-trip check
  const raw = serializeSaveData(sim.exportSave(false, true));
  const parsed = parseSaveData(raw);
  assert.ok(parsed);
  assert.equal(parsed.finaleUnlocked, true);
  assert.equal(parsed.ornamentsCollected.length, 4);
  assert.equal(parseSaveData("not-json"), null);

  const restored = new ChristmasFpsSimulation();
  restored.applySave(parsed);
  assert.equal(restored.finaleUnlocked, true);
  assert.equal(restored.ornamentsCollected.size, 4);
}

// 5. Free-order check: reverse order C -> B -> A unlocks Act 4 cleanly
{
  const sim = new ChristmasFpsSimulation();
  sim.enterVillage();
  completeQuestC(sim, false);
  completeQuestB(sim);
  completeQuestA(sim, false);
  assert.equal(sim.santaGateUnlocked, true);
  assert.equal(sim.act4Stage, "align_gears");
}

// 6. Upgraded 3D back-follow camera, visible hero actor, VFX, Christmas music, and Speech no-op
{
  const speech = new HolidaySpeech();
  speech.speak("Saber", "ROAR-meow!");
  speech.stop();

  const music = new HolidayMusic();
  assert.equal(CHRISTMAS_SONGS.length, 5);
  assert.equal(music.currentSong.id, "rudolph");
  assert.ok(music.currentSong.notes.length > 30, "Rudolph melody should contain full tune");
  music.start();
  music.tick();
  assert.equal(music.nextSong().id, "jingle_bells");
  assert.equal(music.nextSong().id, "frosty");
  assert.equal(music.nextSong().id, "santa_claus");
  assert.equal(music.nextSong().id, "we_wish");
  music.selectSong("rudolph");
  assert.equal(music.currentSong.id, "rudolph");
  music.stop();

  const sim = new ChristmasFpsSimulation();
  sim.enterVillage();
  sim.step(0.02, { action: true }); // Emits John scan shockwave VFX
  const renderer = new ChristmasRenderer3D(null);
  renderer.resize(1280, 720);
  renderer.render(sim);
  const stats = renderer.getStats();
  assert.equal(stats.webglAvailable, false);
  assert.equal(stats.cameraMode, "back_follow");
  assert.equal(stats.cameraPreset, "normal");
  assert.equal(stats.activeHeroVisible, true, "Active 3D hero actor must be visible in back-follow view");
  assert.ok(
    stats.cameraDistanceFromHero > 4.5,
    `Back-follow camera must sit behind hero (got ${stats.cameraDistanceFromHero})`
  );
  assert.ok(stats.cameraZ > sim.z + 4.5, "When facing North, back-follow camera should be south (+Z) of hero");
  assert.equal(stats.hasSkyDome, true);
  assert.equal(stats.landmarkCount, LANDMARKS.length);
  assert.equal(stats.lamppostCount, 12);
  assert.equal(stats.snowmanCount, 6);
  assert.equal(stats.sculptedCharacterCount, 10);
  assert.ok(stats.activeVfxCount > 0, "Renderer should spawn 3D VFX bursts from simulation events");

  // Cycle camera zoom presets: normal -> wide -> close
  assert.equal(renderer.cycleCameraPreset(), "wide");
  renderer.render(sim);
  assert.ok(renderer.getStats().cameraDistanceFromHero > 7.0, "Wide camera should zoom out");

  assert.equal(renderer.cycleCameraPreset(), "close");
  renderer.render(sim);
  assert.ok(renderer.getStats().cameraDistanceFromHero < 4.5, "Close camera should zoom in");
}

console.log("All Christmas 3D FPS Milestone 3 (Full 5-Act + 3D Upgrade) headless tests passed!");
