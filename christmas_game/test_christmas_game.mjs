import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const ChristmasGame = require("../docs/christmas_game/app.js");
const {
  ChristmasFpsSimulation,
  ChristmasRenderer3D,
  DEFAULT_YAW,
  HolidaySpeech,
  LANDMARKS,
  VILLAGE_RADIUS,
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
  // Stand 6m south of target facing directly at it
  sim.x = t.x;
  sim.z = t.z + 6.0;
  sim.yaw = 0;
  sim.pitch = 0.1;
  for (let i = 0; i < 15; i += 1) sim.step(0.04, {});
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
  assert.equal(sim.questAStage, "ring_bells", "Scanning all 3 mounds should unlock the 3 bells");

  if (testWrongBell) {
    sim.drainSounds();
    aimAndShootTarget(sim, "qa_bell_2");
    const cues = sim.drainSounds();
    assert.ok(cues.some((c) => c.kind === "bell_oops"), "Ringing out of order should emit bell_oops");
    assert.equal(sim.bellNextOrder, 1, "Bell order should reset cleanly for forgiving retry");
  }

  aimAndShootTarget(sim, "qa_bell_1");
  aimAndShootTarget(sim, "qa_bell_2");
  aimAndShootTarget(sim, "qa_bell_3");
  assert.equal(sim.questAStage, "complete");
  assert.ok(sim.completedQuests.has("jingle_bells"));
  assert.ok(sim.ornamentsCollected.has("ornament_bell"));
  assert.ok(sim.squadUnlocked.has("rudolph") && sim.squadUnlocked.has("hippo"));
}

function completeQuestB(sim) {
  assert.equal(sim.questBStage, "scan_porch");
  walkAndScanTarget(sim, "qb_track_1");
  walkAndScanTarget(sim, "qb_track_2");
  assert.equal(sim.questBStage, "pop_lever", "Scanning both tracks should reveal the trap lever");

  aimAndShootTarget(sim, "qb_lever");
  assert.equal(sim.questBStage, "peace_table", "Popping lever should reveal Milk & Cheese Peace Table");

  const table = sim.targets.find((t) => t.id === "qb_peace_table");
  sim.x = table.x;
  sim.z = table.z + 2.5;
  sim.step(0.02, { interact: true });
  sim.step(0.02, {});
  assert.equal(sim.questBStage, "complete");
  assert.ok(sim.completedQuests.has("tom_jerry"));
  assert.ok(sim.ornamentsCollected.has("ornament_ribbon"));
  assert.ok(sim.squadUnlocked.has("tom") && sim.squadUnlocked.has("jerry"));
}

function completeQuestC(sim, testDecoy = false) {
  assert.equal(sim.questCStage, "melt_lanterns");
  aimAndShootTarget(sim, "qc_lantern_1");
  aimAndShootTarget(sim, "qc_lantern_2");
  aimAndShootTarget(sim, "qc_lantern_3");
  assert.equal(sim.questCStage, "scan_runes", "Melting 3 lanterns should open Jigglypuff music runes");

  sim.drainSounds();
  walkAndScanTarget(sim, "qc_rune_1");
  walkAndScanTarget(sim, "qc_rune_2");
  walkAndScanTarget(sim, "qc_rune_3");
  assert.equal(sim.questCStage, "find_star", "Scanning 3 runes should lull Snow-Golem and open Mewtwo's stars");
  assert.ok(sim.drainSounds().some((c) => c.kind === "lullaby"), "Jigglypuff lullaby cue should play");

  if (testDecoy) {
    walkAndScanTarget(sim, "qc_star_decoy_1");
    assert.equal(sim.realStarRevealed, false, "Scanning decoy star should not reveal real star");
    assert.equal(sim.questCStage, "find_star");
  }

  walkAndScanTarget(sim, "qc_star_real");
  assert.equal(sim.realStarRevealed, true, "Scanning real star pedestal should reveal Star of Cheer");

  const star = sim.targets.find((t) => t.id === "qc_star_real");
  sim.x = star.x;
  sim.z = star.z - 2.5;
  sim.step(0.02, { interact: true });
  sim.step(0.02, {});
  assert.equal(sim.questCStage, "complete");
  assert.ok(sim.completedQuests.has("pokemon_cavern"));
  assert.ok(sim.ornamentsCollected.has("ornament_star"));
  assert.ok(
    sim.squadUnlocked.has("charmander") &&
      sim.squadUnlocked.has("jigglypuff") &&
      sim.squadUnlocked.has("mewtwo")
  );
}

// 1. Verify build bundle, ASCII cleanliness, and docs/index.html launch link
execFileSync(process.execPath, ["christmas_game/ts/build.mjs", "--check"], { stdio: "pipe" });
const appJs = fs.readFileSync("docs/christmas_game/app.js", "utf8");
for (let i = 0; i < appJs.length; i += 1) {
  assert.ok(appJs.charCodeAt(i) <= 127, `Non-ASCII byte in docs/christmas_game/app.js at ${i}`);
}
const indexHtml = fs.readFileSync("docs/index.html", "utf8");
assert.ok(
  indexHtml.includes('href="christmas_game/index.html"'),
  "docs/index.html must include launch card for christmas_game/index.html"
);

// 2. Verify all 5 sanitized images exist, are EXIF/GPS-free, compact, and upright
const imgDir = "docs/christmas_game/img";
for (const name of [
  "christmas_tree.jpg",
  "saber_side.jpg",
  "saber_closeup.jpg",
  "rudolph_jingle.jpg",
  "christmas_hippo.jpg"
]) {
  const info = inspectJpeg(path.join(imgDir, name));
  assert.ok(info.bytes < 350 * 1024, `${name} should be under 350 KB`);
  assert.ok(info.width > 0 && info.width <= 1024);
  assert.ok(info.height > 0 && info.height <= 1024);
  if (name === "christmas_tree.jpg" || name === "saber_closeup.jpg") {
    assert.ok(info.height > info.width, `${name} must be baked upright portrait`);
  }
}

// 3. Movement, yaw, collisions, and Santa blizzard gate lock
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

  // Santa's Workshop blizzard barrier blocks entry at 0 ornaments
  sim.x = 0;
  sim.z = -38;
  sim.yaw = 0;
  for (let i = 0; i < 30; i += 1) sim.step(0.04, { forward: 1 });
  assert.ok(sim.z >= -41.0, `Blizzard gate must block north passage before 3 ornaments (z=${sim.z})`);
}

// 4. Full Milestone 2 playthrough in order A -> B -> C (with forgiving bell retry & decoy test)
{
  const sim = new ChristmasFpsSimulation();
  sim.enterVillage();
  assert.equal(sim.santaGateUnlocked, false);

  completeQuestA(sim, true);
  assert.equal(sim.ornamentsCollected.size, 1);
  assert.equal(sim.santaGateUnlocked, false);

  completeQuestB(sim);
  assert.equal(sim.ornamentsCollected.size, 2);
  assert.equal(sim.santaGateUnlocked, false);

  completeQuestC(sim, true);
  assert.equal(sim.ornamentsCollected.size, 3);
  assert.equal(sim.santaGateUnlocked, true, "Santa's Workshop Gate must unlock at 3 ornaments");
  assert.equal(sim.trackedZone, "santas_workshop");

  // Walk cleanly past Santa's Workshop Gate now that blizzard barrier is open
  sim.x = 0;
  sim.z = -39;
  sim.yaw = 0;
  for (let i = 0; i < 25; i += 1) sim.step(0.04, { forward: 1 });
  assert.ok(sim.z < -42.5, `Unlocked Santa gate should allow entry (z=${sim.z})`);

  // Verify Save/Load serialization round-trip & corrupt JSON safety
  const raw = serializeSaveData(sim.exportSave(true, false));
  const parsed = parseSaveData(raw);
  assert.ok(parsed);
  assert.equal(parsed.completedQuests.length, 3);
  assert.equal(parsed.santaGateUnlocked, true);
  assert.equal(parseSaveData("{broken json"), null);

  const restored = new ChristmasFpsSimulation();
  restored.applySave(parsed);
  assert.equal(restored.completedQuests.size, 3);
  assert.equal(restored.ornamentsCollected.size, 3);
  assert.equal(restored.squadUnlocked.size, 7);
  assert.equal(restored.santaGateUnlocked, true);
}

// 5. Free-order verification: completing in reverse order C -> B -> A also works cleanly!
{
  const sim = new ChristmasFpsSimulation();
  sim.enterVillage();
  completeQuestC(sim, false);
  assert.equal(sim.santaGateUnlocked, false);
  completeQuestB(sim);
  assert.equal(sim.santaGateUnlocked, false);
  completeQuestA(sim, false);
  assert.equal(sim.santaGateUnlocked, true, "Reverse order C -> B -> A must also unlock Santa Gate");
}

// 6. Headless speech no-op & 3D renderer fallback with all 8 character billboards
{
  const speech = new HolidaySpeech();
  speech.speak("Saber", "ROAR-meow!");
  speech.stop();

  const sim = new ChristmasFpsSimulation();
  sim.enterVillage();
  const renderer = new ChristmasRenderer3D(null);
  renderer.resize(800, 600);
  renderer.render(sim);
  const stats = renderer.getStats();
  assert.equal(stats.webglAvailable, false);
  assert.equal(stats.hasSkyDome, true);
  assert.equal(stats.landmarkCount, LANDMARKS.length);
  assert.equal(stats.characterBillboards, 8);
}

console.log("All Christmas 3D FPS Milestone 2 headless tests passed!");
