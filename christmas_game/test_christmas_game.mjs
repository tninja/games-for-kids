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
  EmbeddedFoosballController,
  GLB_MODEL_SLOTS,
  HolidayMusic,
  HolidaySpeech,
  LANDMARKS,
  VILLAGE_RADIUS,
  buildCertificateSpec,
  buildKeepsakeSpec,
  captureFramedPhotoPng,
  collectAlbumStickers,
  formatSpokenLine,
  getVoiceProfile,
  loadGlbManifest,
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

  // Verify Pass-and-Play turn prompt asks for Luke when John is in Jingle Bell Square during ring_bells
  assert.equal(sim.activeHero, "john");
  assert.ok(
    sim.getSnapshot().turnPrompt && sim.getSnapshot().turnPrompt.includes("Luke's Turn"),
    "Pass-and-Play prompt should invite Luke to ring the bells"
  );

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

  aimAndShootTarget(sim, "qb_peace_table");
  assert.ok(sim.cheeseServed && !sim.milkServed);
  sim.swapHero();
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
execFileSync(process.execPath, ["christmas_game/ts/build.mjs", "--check"], { stdio: "inherit" });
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
  "christmas_hippo.jpg",
  "puppy_side.jpg",
  "puppy_belly.jpg",
  "john_house_front.jpg",
  "john_house_inside.jpg",
  "john_house_hinge.jpg",
  "luke_penguin.jpg"
]) {
  const info = inspectJpeg(path.join(imgDir, name));
  assert.ok(info.bytes < 350 * 1024);
  assert.ok(info.width > 0 && info.width <= 1024);
  assert.ok(info.height > 0 && info.height <= 1024);
  if (
    name === "christmas_tree.jpg" ||
    name === "saber_closeup.jpg" ||
    name === "puppy_side.jpg" ||
    name === "puppy_belly.jpg" ||
    name === "john_house_front.jpg" ||
    name === "john_house_inside.jpg" ||
    name === "john_house_hinge.jpg" ||
    name === "luke_penguin.jpg"
  ) {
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

  for (let i = 1; i <= 3; ++i) walkAndScanTarget(sim, "a5_cloud_" + i);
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
  sim.drainSounds();
  sim.step(0.02, { comboIndex: 2 });
  assert.equal(sim.grumpyMeter, 33);
  assert.equal(sim.grinchRound, 3);
  assert.equal(sim.activeComboShow, 2, "Combo 2 should launch live 3D Tom & Jerry + Hippo cameo");
  assert.equal(sim.cannonWrapped, true, "Combo 2 should gift-wrap Grinch's snow-cannon");
  const c2Cues = sim.drainSounds();
  assert.ok(c2Cues.some((c) => c.kind === "cartoon_zip"));
  assert.ok(c2Cues.some((c) => c.kind === "hippo_boing"));

  // Act 5 Round 3: Luke pops 4 clouds -> Combo 3 -> Grumpy Meter 0 -> Tree Finale!
  aimAndShootTarget(sim, "a5_cloud_1");
  aimAndShootTarget(sim, "a5_cloud_2");
  aimAndShootTarget(sim, "a5_cloud_3");
  aimAndShootTarget(sim, "a5_cloud_4");
  assert.equal(sim.comboReadyIndex, 0);
  assert.equal(sim.invitationStage, "letter");
  walkAndScanTarget(sim, "a5_invite");
  assert.equal(sim.invitationStage, "bell");
  aimAndShootTarget(sim, "a5_welcome");
  assert.equal(sim.comboReadyIndex, 3, "The invitation and welcome bell ready Combo 3");
  sim.step(0.02, { comboIndex: 3 });

  assert.equal(sim.grumpyMeter, 0);
  assert.equal(sim.phase, "tree_finale", "Combo 3 should trigger the heartwarming Tree Finale");
  assert.equal(sim.ornamentsCollected.size, 4, "All 4 Spirit Ornaments collected");
  assert.equal(sim.finaleUnlocked, true);

  // Keepsake Postcard metadata & custom family note check
  const keepsake = buildKeepsakeSpec(sim.getSnapshot(), "   Love from Mom & Dad!   ");
  assert.equal(keepsake.width, 1080);
  assert.equal(keepsake.height, 1440);
  assert.ok(keepsake.headline.includes("Merry Christmas 2026, John & Luke"));
  assert.ok(keepsake.subtitle.includes("4/4 Spirit Ornaments"));
  assert.equal(keepsake.customNote, "Love from Mom & Dad!");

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
  assert.ok(getVoiceProfile("Santa").pitch < 0.8, "Santa voice should be deep and jolly");
  assert.ok(getVoiceProfile("Sonic").rate > 1.1, "Sonic voice should be fast and energetic");
  assert.ok(getVoiceProfile("Jigglypuff").pitch > 1.3, "Jigglypuff voice should be bright and playful");
  assert.ok(getVoiceProfile("Pikachu").pitch > 1.45, "Pikachu voice should be bright and electric");
  assert.ok(getVoiceProfile("Polar Express").pitch < 0.85, "Polar Express conductor voice should be deep");
  const bilingualLine = formatSpokenLine("Pikachu", "Happy Holidays!", true);
  assert.ok(bilingualLine.includes("Pika-pika!"), "Speech formatter should prepend character catchphrase");
  assert.ok(
    bilingualLine.includes("Sheng Dan Kuai Le!"),
    "Bilingual holiday cheer should append Sheng Dan Kuai Le!"
  );

  const music = new HolidayMusic();
  assert.equal(CHRISTMAS_SONGS.length, 10);
  assert.equal(music.currentSong.id, "rudolph");
  assert.ok(music.currentSong.notes.length > 30, "Rudolph melody should contain full tune");
  music.start();
  music.setBossTempo(true);
  assert.equal(music.tempoScale, 1.12);
  music.setBossTempo(false);
  music.tick();
  assert.equal(music.nextSong().id, "hippo_song");
  assert.equal(music.nextSong().id, "jingle_bells");
  assert.equal(music.nextSong().id, "frosty");
  assert.equal(music.nextSong().id, "santa_claus");
  assert.equal(music.nextSong().id, "we_wish");
  assert.equal(music.nextSong().id, "sonic_dash");
  assert.equal(music.nextSong().id, "voxel_snow");
  assert.equal(music.nextSong().id, "sakura_bells");
  assert.equal(music.nextSong().id, "silent_night");
  music.selectSong("rudolph");
  assert.equal(music.currentSong.id, "rudolph");
  music.stop();

  const sim = new ChristmasFpsSimulation();
  sim.enterVillage();
  sim.step(0.02, { action: true }); // Emits John scan shockwave VFX
  const renderer = new ChristmasRenderer3D(null);
  renderer.resize(1280, 720);
  renderer.render(sim);
  // Walk forward to stamp snow footprints
  for (let i = 0; i < 18; i += 1) {
    sim.step(0.04, { forward: 1 });
    renderer.render(sim);
  }
  const stats = renderer.getStats();
  assert.equal(stats.webglAvailable, false);
  assert.equal(stats.cameraMode, "back_follow");
  assert.equal(stats.cameraPreset, "normal");
  assert.equal(stats.activeHeroVisible, true, "Active 3D hero actor must be visible in back-follow view");
  assert.equal(stats.hasSculptedSaber, true, "Saber must be a sculpted 3D plush model");
  assert.equal(stats.hasAuroraCurtain, true, "Flowing 3D aurora curtain must be present");
  assert.equal(stats.fairytaleDetailCount, 3, "All 3 village cottages must have fairytale eaves, icicles, lights & wreaths");
  assert.equal(stats.minecraftDetailCount, 14, "Minecraft park must have pixel torches, glowing ores, voxel Christmas tree & crafting nook");
  assert.equal(stats.glbPipelineReady, true, "Optional GLTFLoader .glb override pipeline must be ready");
  assert.equal(stats.glbLoadedCount, 0, "Zero .glb overrides should load when manifest.json is empty");
  assert.ok(stats.footprintCount > 0, "Walking in snow should stamp visible snow footprints");
  assert.ok(
    stats.cameraDistanceFromHero > 4.5,
    `Back-follow camera must sit behind hero (got ${stats.cameraDistanceFromHero})`
  );
  assert.ok(stats.cameraZ > sim.z + 4.5, "When facing North, back-follow camera should be south (+Z) of hero");
  assert.equal(stats.hasSkyDome, true);
  assert.equal(stats.landmarkCount, LANDMARKS.length);
  assert.equal(stats.lamppostCount, 12);
  assert.equal(stats.snowmanCount, 6);
  assert.equal(stats.sculptedCharacterCount, 12);
  assert.equal(stats.minecraftMobCount, 6);
  assert.equal(stats.sonicCharacterCount, 4);
  assert.equal(stats.hasSpaceNeedle, true);
  assert.equal(stats.hasSeattleGreatWheel, true);
  assert.equal(stats.hasCoopOverheadBadges, true);
  assert.equal(stats.hasJapanPokemonBackdrop, true, "Pokemon zone must have Winter Japan backdrop (Mt. Fuji, Torii, Pagoda, Sakura)");
  assert.equal(stats.japanLandmarkCount, 10, "Japan backdrop must include Torii gate, Mt. Fuji, Pagoda, 3 Sakura trees & 4 stone lanterns");
  assert.ok(
    LANDMARKS.find((lm) => lm.id === "ice_cavern")?.name.includes("Japan"),
    "Pokemon cavern landmark label should reference Japan"
  );
  assert.ok(stats.activeVfxCount > 0, "Renderer should spawn 3D VFX bursts from simulation events");

  // 8. Brothers' Snow-Pile Confetti Combo: John digs snow pile -> Luke blasts it into confetti!
  {
    const comboSim = new ChristmasFpsSimulation();
    comboSim.enterVillage();
    assert.equal(comboSim.activeHero, "john");
    comboSim.x = 0;
    comboSim.z = 16;
    comboSim.yaw = 0;
    comboSim.step(0.02, { action: true });
    assert.equal(comboSim.dugSnowPiles.length, 1, "John's shovel should create a 3D dug snow pile");
    const pile = comboSim.dugSnowPiles[0];

    // Swap to Luke, step slightly back, and fire Cheer Snowball straight at John's snow pile
    comboSim.swapHero();
    comboSim.x = pile.x;
    comboSim.z = pile.z + 4.5;
    comboSim.yaw = 0;
    comboSim.pitch = -0.22;
    for (let i = 0; i < 15; i += 1) comboSim.step(0.04, {});
    comboSim.drainSounds();
    comboSim.step(0.02, { action: true });
    let boomed = false;
    for (let i = 0; i < 35; i += 1) {
      comboSim.step(0.025, {});
      if (comboSim.drainSounds().some((c) => c.kind === "snow_pile_boom")) boomed = true;
    }
    assert.equal(boomed, true, "Luke blasting John's dug snow pile should trigger snow_pile_boom");
    assert.equal(comboSim.dugSnowPiles.length, 0, "Exploded snow pile should clear after confetti blast");
  }

  // 9. 30-Second Minecraft Challenge -> 10 hits unlocks Golden Diamond Trophy!
  {
    const chSim = new ChristmasFpsSimulation();
    chSim.enterVillage();
    chSim.visitMinecraftPark();
    chSim.startMcChallenge();
    assert.equal(chSim.mcChallengeActive, true);
    assert.equal(chSim.mcTrophyUnlocked, false);

    const steve = chSim.minecraftMobs.find((m) => m.id === "mc_steve");
    for (let hitIdx = 0; hitIdx < 10; hitIdx += 1) {
      for (let i = 0; i < 12; i += 1) chSim.step(0.04, {});
      chSim.x = steve.x;
      chSim.z = steve.z + 5.5;
      chSim.yaw = 0;
      chSim.pitch = 0.05;
      chSim.step(0.01, {});
      chSim.step(0.02, { action: true });
      for (let i = 0; i < 30; i += 1) chSim.step(0.025, {});
    }
    assert.equal(chSim.mcTrophyUnlocked, true, "10 hits in 30s challenge must unlock Golden Diamond Trophy");
    assert.equal(chSim.diamondShovel, true, "Winning MC challenge must upgrade John to Enchanted Diamond Shovel");
    assert.equal(chSim.mcChallengeActive, false);
  }

  // 11. Digging up all 3 Secret Christmas Letters unlocks the 3D Golden Christmas Crown!
  {
    const letterSim = new ChristmasFpsSimulation();
    letterSim.enterVillage();
    assert.equal(letterSim.activeHero, "john");
    assert.equal(letterSim.goldenCrownUnlocked, false);

    for (const letter of letterSim.secretLetters) {
      for (let i = 0; i < 15; i += 1) letterSim.step(0.04, {});
      letterSim.x = letter.x;
      letterSim.z = letter.z + 2.5;
      letterSim.yaw = 0;
      letterSim.step(0.02, { action: true });
      letterSim.step(0.02, {});
      assert.equal(letter.found, true, `John's shovel should uncover ${letter.id}`);
    }
    assert.equal(letterSim.getSnapshot().secretLettersFound, 3);
    assert.equal(letterSim.goldenCrownUnlocked, true, "Finding all 3 secret letters must unlock Golden Crown");

    // Persistence round-trip includes secret letters & crown
    const saved = parseSaveData(serializeSaveData(letterSim.exportSave(false, true)));
    assert.ok(saved && saved.foundLetters.length === 3);
    const restored = new ChristmasFpsSimulation();
    restored.applySave(saved);
    assert.equal(restored.goldenCrownUnlocked, true);
  }

  // 10. Seattle Space Needle & Sonic Plaza: 1-tap visit + 6-Ring Sonic Lap Time Trial + Fireworks!
  {
    const seaSim = new ChristmasFpsSimulation();
    seaSim.enterVillage();
    seaSim.visitSeattleSonic();
    assert.equal(seaSim.currentZone, "seattle_sonic");
    assert.equal(seaSim.sonicRingsCollected, 0);

    seaSim.startSeattleLap();
    assert.equal(seaSim.seattleLapActive, true);
    seaSim.drainSounds();

    let gotRingSound = false;
    let gotFanfare = false;
    for (const ring of seaSim.sonicRings) {
      seaSim.x = ring.x;
      seaSim.z = ring.z;
      seaSim.step(0.05, {});
      for (const c of seaSim.drainSounds()) {
        if (c.kind === "sonic_ring") gotRingSound = true;
        if (c.kind === "finale_fanfare") gotFanfare = true;
      }
    }
    assert.equal(gotRingSound, true, "Collecting Sonic Golden Rings should emit sonic_ring chime");
    assert.equal(gotFanfare, true, "Finishing 6-Ring Seattle Lap should play celebration fanfare");
    assert.equal(seaSim.seattleLapActive, false, "Lap should complete once all 6 rings are collected");
    assert.equal(seaSim.seattleLapRings, 6);
    assert.ok(seaSim.seattleBestLapTime !== null && seaSim.seattleBestLapTime > 0);
    assert.ok(seaSim.seattleFireworksTimer > 4.0, "Blue & gold Space Needle fireworks should launch");
    assert.ok(seaSim.speedBoostTimer > 2.5, "Collecting Golden Ring should grant Sonic Speed Boost");
  }

  // 7. Minecraft Snowball Park: 1-tap visit, both heroes can bonk Creeper & Enderman!
  {
    const mcSim = new ChristmasFpsSimulation();
    mcSim.enterVillage();
    assert.equal(mcSim.minecraftMobs.length, 6);
    assert.ok(LANDMARKS.some((lm) => lm.id === "minecraft_park"), "Minecraft Snowball Park must be an official landmark");

    // 1-tap jump to Minecraft Park faces straight West into the park with Luke ready
    mcSim.visitMinecraftPark();
    assert.equal(mcSim.currentZone, "minecraft_park");
    assert.equal(mcSim.activeHero, "luke");

    // Verify John's Snow Shovel digs up a pile of snow AND flings a snow scoop to bonk Creeper!
    mcSim.swapHero();
    assert.equal(mcSim.activeHero, "john");
    const creeper = mcSim.minecraftMobs.find((m) => m.id === "mc_creeper");
    mcSim.x = creeper.x;
    mcSim.z = creeper.z + 6.0;
    mcSim.yaw = 0;
    mcSim.pitch = 0.06;
    for (let i = 0; i < 12; i += 1) mcSim.step(0.04, {});
    mcSim.x = creeper.x;
    mcSim.z = creeper.z + 6.0;
    mcSim.step(0.01, {});
    assert.equal(mcSim.aimTargetId, "mc_creeper", "John's Snow Shovel should soft-lock onto Minecraft Creeper");
    mcSim.drainSounds();
    mcSim.drainVfx();
    mcSim.step(0.02, { action: true });
    assert.ok(
      mcSim.snowballs.some((b) => b.kind === "shovel_snow"),
      "John's Snow Shovel should fling a shovel_snow pile projectile"
    );
    assert.ok(
      mcSim.drainVfx().some((v) => v.kind === "snow_dig"),
      "John's Snow Shovel should emit a snow_dig mound VFX"
    );
    let gotDig = false;
    let gotBonk = false;
    let gotVoxelSnowBurst = false;
    for (const c of mcSim.drainSounds()) {
      if (c.kind === "shovel_dig") gotDig = true;
    }
    const mcRenderer = new ChristmasRenderer3D(null);
    for (let i = 0; i < 35; i += 1) {
      mcSim.step(0.025, {});
      if (mcSim.drainSounds().some((c) => c.kind === "minecraft_bonk")) gotBonk = true;
      const vfxBatch = mcSim.vfxQueue.slice();
      if (vfxBatch.some((v) => v.kind === "voxel_snow_burst")) gotVoxelSnowBurst = true;
      mcRenderer.render(mcSim);
    }
    assert.equal(gotDig, true, "John digging with Snow Shovel should emit shovel_dig sound");
    assert.equal(gotBonk, true, "Flung snow scoop hitting Creeper should emit minecraft_bonk sound");
    assert.equal(gotVoxelSnowBurst, true, "Hitting a Minecraft mob must emit voxel_snow_burst snowflake VFX");
    assert.ok(
      mcRenderer.getStats().activeVfxCount >= 18,
      "Minecraft hit should spawn active voxel snowflake shower particles in 3D renderer"
    );
    assert.equal(mcSim.minecraftHits, 1);
    assert.ok(creeper.hitTimer > 0, "Hit Creeper should be tumbling/bouncing");
    assert.ok(mcSim.snowballToast && mcSim.snowballToast.includes("Creeper"));

    // Bonk Enderman -> triggers teleport hop
    const ender = mcSim.minecraftMobs.find((m) => m.id === "mc_enderman");
    for (let i = 0; i < 15; i += 1) mcSim.step(0.04, {});
    const beforeX = ender.x;
    const beforeZ = ender.z;
    mcSim.x = ender.x;
    mcSim.z = ender.z + 6.0;
    mcSim.yaw = 0;
    mcSim.step(0.01, {});
    mcSim.step(0.02, { action: true });
    for (let i = 0; i < 35; i += 1) mcSim.step(0.025, {});
    assert.equal(mcSim.minecraftHits, 2);
    assert.ok(
      Math.hypot(ender.x - beforeX, ender.z - beforeZ) > 0.5,
      "Enderman should teleport to a nearby snow spot when hit by a snowball"
    );
  }

  // Cycle camera zoom presets: normal -> wide -> close
  assert.equal(renderer.cycleCameraPreset(), "wide");
  renderer.render(sim);
  assert.ok(renderer.getStats().cameraDistanceFromHero > 7.0, "Wide camera should zoom out");

  assert.equal(renderer.cycleCameraPreset(), "close");
  renderer.render(sim);
  assert.ok(renderer.getStats().cameraDistanceFromHero < 4.5, "Close camera should zoom in");

  // 12. Optional GLTFLoader .glb override pipeline & manifest integrity
  assert.ok(GLB_MODEL_SLOTS.includes("saber") && GLB_MODEL_SLOTS.length >= 15);
  const manifestPath = path.resolve("docs/christmas_game/models/manifest.json");
  assert.ok(fs.existsSync(manifestPath), "docs/christmas_game/models/manifest.json must be built");
  const parsedManifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  assert.deepEqual(parsedManifest, {});
  const headlessManifest = await loadGlbManifest();
  assert.deepEqual(headlessManifest, {});

  // 13. Toggleable 2P Co-op Mode (NOT default!), Sonic Bumper Springs, Build-a-Snowman, Sleigh Tour & Sky Switcher
  {
    const funSim = new ChristmasFpsSimulation();
    funSim.enterVillage();
    const funRenderer = new ChristmasRenderer3D(null);
    funRenderer.render(funSim);

    // Must default to 1P mode!
    assert.equal(funSim.coopMode, false, "1P must remain the default mode on startup");
    assert.equal(funRenderer.skyTheme, "starlight", "Starlight night must remain the default sky theme");
    assert.equal(funRenderer.getStats().jumpSpringCount, 3, "3 Sonic Bumper Springs must exist in 3D");
    assert.equal(funRenderer.getStats().snowmanPadCount, 3, "3 Interactive Snowman Build Pads must exist in 3D");

    // Toggle 2P Co-op ON: P1 John stays put while P2 Luke moves & fires independently!
    assert.equal(funSim.toggleCoopMode(), true);
    assert.equal(funSim.activeHero, "john");
    const johnStartX = funSim.x;
    const lukeStartZ = funSim.brotherPose.z;
    for (let i = 0; i < 12; i += 1) {
      funSim.step(0.04, { p2Forward: 1 });
    }
    assert.equal(funSim.x, johnStartX, "P1 John should not move when only P2 Luke walks");
    assert.ok(funSim.brotherPose.z < lukeStartZ - 2.0, "P2 Luke should move independently in 2P Co-op");

    // P2 Luke fires a real snowball in 2P Co-op!
    funSim.step(0.02, { p2Action: true });
    assert.ok(
      funSim.snowballs.some((b) => b.kind === "snowball"),
      "P2 Luke pressing p2Action in 2P Co-op must fire a Cheer Snowball"
    );
    funRenderer.render(funSim);
    assert.ok(funRenderer.getStats().cameraDistanceFromHero > 7.5, "2P Co-op camera should frame both brothers");
    assert.equal(funSim.toggleCoopMode(), false, "Toggling Co-op off returns cleanly to 1P mode");

    // Sonic Red Bumper Spring jump arc!
    const spring = funSim.jumpSprings[0];
    funSim.x = spring.x;
    funSim.z = spring.z;
    funSim.drainSounds();
    funSim.step(0.04, {});
    assert.ok(funSim.jumpY > 0.4, "Stepping on a Sonic Bumper Spring must launch hero upward");
    assert.equal(funSim.springBounces, 1);
    assert.ok(funSim.drainSounds().some((c) => c.kind === "hippo_boing"));

    // Interactive Build-a-Snowman Pads (build all 3 snowmen layer-by-layer!)
    for (const pad of funSim.snowmanPads) {
      funSim.x = pad.x;
      funSim.z = pad.z + 2.2;
      for (let layer = 1; layer <= 3; layer += 1) {
        funSim.step(0.02, { interact: true });
        funSim.step(0.02, { interact: false });
        assert.equal(pad.stage, layer, `Snowman pad ${pad.id} should advance to stage ${layer}`);
      }
    }
    assert.equal(funSim.getSnapshot().snowmenBuilt, 3, "All 3 interactive snowmen should be built");
    assert.ok(funSim.snowballToast && funSim.snowballToast.includes("MASTER SNOWMAN BUILDER"));

    // Santa's Sleigh Village Tour (start -> orbit -> land cleanly!)
    funSim.startSleighTour();
    assert.equal(funSim.phase, "sleigh_tour");
    for (let i = 0; i < 10; i += 1) {
      funSim.step(0.05, {});
      funRenderer.render(funSim);
    }
    assert.ok(funSim.sleighTourAngle > 0.08, "Sleigh tour should smoothly orbit above village");
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.phase, "explore", "Pressing E during sleigh tour must land cleanly back in village");

    // Dynamic Weather & Day/Night Sky Switcher (starlight -> sunny_day -> rainbow_blizzard -> starlight)
    assert.equal(funRenderer.cycleSkyTheme(), "sunny_day");
    funRenderer.render(funSim);
    assert.equal(funRenderer.getStats().skyTheme, "sunny_day");
    assert.equal(funRenderer.cycleSkyTheme(), "rainbow_blizzard");
    funRenderer.render(funSim);
    assert.equal(funRenderer.getStats().skyTheme, "rainbow_blizzard");
    assert.equal(funRenderer.cycleSkyTheme(), "starlight");
    funRenderer.render(funSim);
    assert.equal(funRenderer.getStats().skyTheme, "starlight");

    // 14. 1-Tap Japan Teleport + Santa-Hat Pikachu & Snowball-Rolling Eevee + Keepsake/Save Integration!
    funSim.visitPokemonJapan();
    assert.equal(funSim.currentZone, "ice_cavern");
    assert.ok(funSim.discoveredZones.has("ice_cavern"));
    // Interact with Pikachu & Eevee in the Japan Sanctuary
    funSim.x = 20.2;
    funSim.z = 27.5;
    funSim.step(0.02, { interact: false });
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.pikachuEeveeMet, true, "Interacting with Pikachu must set pikachuEeveeMet");
    assert.ok(funSim.snowballToast && funSim.snowballToast.includes("PIKA-PIKA"));

    funSim.x = 24.8;
    funSim.z = 23.2;
    funSim.step(0.02, { interact: false });
    funSim.step(0.02, { interact: true });
    assert.ok(funSim.snowballToast && funSim.snowballToast.includes("EEV-EE"));

    const ks = buildKeepsakeSpec(funSim.getSnapshot(), "Happy 2026!");
    assert.ok(ks.highlightsLine.includes("Snowmen 3/3"), "Keepsake must include Snowmen built");
    assert.ok(ks.highlightsLine.includes("Mt. Fuji Japan"), "Keepsake must include Mt. Fuji Japan badge");
    assert.ok(ks.highlightsLine.includes("2P Co-op Badge"), "Keepsake must include 2P Co-op badge");

    // Save/Restore round-trip preserves snowmenBuilt, springBounces, coopPlayed & pikachuEeveeMet
    const rawFunSave = serializeSaveData(funSim.exportSave(false, true));
    const parsedFunSave = parseSaveData(rawFunSave);
    assert.ok(parsedFunSave);
    const restoredFun = new ChristmasFpsSimulation();
    restoredFun.applySave(parsedFunSave);
    assert.equal(restoredFun.getSnapshot().snowmenBuilt, 3);
    assert.equal(restoredFun.coopPlayed, true);
    assert.equal(restoredFun.pikachuEeveeMet, true);
    assert.ok(restoredFun.springBounces >= 1);

    // 15. Back-Follow Anti-Clip Camera + Photo Mode + 8 Interactive Unwrappable Plaza Gift Boxes!
    assert.equal(funRenderer.getStats().giftBoxCount, 8, "8 interactive gift boxes must sit around Plaza Tree");
    // Stand immediately north of center_tree facing North so back-follow camera would hit tree trunk -> anti-clip pulls in!
    funSim.x = 0;
    funSim.z = -5.2;
    funSim.yaw = 0;
    funRenderer.render(funSim);
    assert.equal(
      funRenderer.getStats().cameraClipClamped,
      true,
      "Back-follow camera must clamp forward when blocked by tree/building collider"
    );
    assert.ok(funRenderer.getStats().cameraDistanceFromHero < 4.5);

    // Photo Mode: freezes walking while allowing smooth yaw/pitch framing!
    assert.equal(funSim.togglePhotoMode(), true);
    const frozenZ = funSim.z;
    const beforeYaw = funSim.yaw;
    funSim.step(0.05, { forward: 1, turnDelta: 0.35 });
    funRenderer.render(funSim);
    assert.equal(funSim.z, frozenZ, "Photo Mode must hold hero still while framing");
    assert.ok(Math.abs(funSim.yaw - beforeYaw) > 0.2, "Photo Mode must allow orbiting camera angle");
    assert.equal(captureFramedPhotoPng(null, "Snowflake Village Plaza"), false);
    assert.equal(funSim.togglePhotoMode(), false);

    // Unwrap all 8 Gift Boxes around the Giant Plaza Tree!
    for (const box of funSim.giftBoxes) {
      funSim.x = box.x * 1.35;
      funSim.z = box.z * 1.35;
      funSim.step(0.02, { interact: false });
      funSim.step(0.02, { interact: true });
      assert.equal(box.opened, true, `Gift box ${box.id} should unwrap on interact`);
      funRenderer.render(funSim);
    }
    assert.equal(funSim.getSnapshot().giftsOpened, 8, "All 8 Plaza gift boxes should be opened");
    assert.ok(funSim.rainbowSnowTimer > 0, "Rainbow Snowball gift should activate rainbowSnowTimer");
    const ksGifts = buildKeepsakeSpec(funSim.getSnapshot(), "Merry 2026!");
    assert.ok(ksGifts.highlightsLine.includes("Gifts 8/8"), "Keepsake postcard must display Gifts 8/8");
    const giftSave = parseSaveData(serializeSaveData(funSim.exportSave(false, true)));
    assert.ok(giftSave && giftSave.openedGifts && giftSave.openedGifts.length === 8);

    // 16. Polar Express Mini Train (orbit + whistle wave) & Sliding Snow Target Range (5 bullseyes -> Sharpshooter!)
    assert.equal(funRenderer.getStats().hasPolarExpressTrain, true, "Polar Express train must be built in 3D");
    assert.equal(funRenderer.getStats().rangeTargetCount, 3, "3 sliding bullseye targets must exist in 3D");

    const trainBefore = funSim.trainAngle;
    funSim.step(0.05, {});
    assert.notEqual(funSim.trainAngle, trainBefore, "Polar Express train must continuously orbit Plaza");

    const tPos = funSim.getPolarTrainPos();
    funSim.x = tPos.x;
    funSim.z = tPos.z;
    funSim.drainSounds();
    funSim.step(0.02, { interact: false });
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.trainWaved, true, "Boarding Polar Express must set trainWaved");
    assert.equal(funSim.phase, "train_ride", "Interacting near Polar Express must board the train");
    assert.ok(funSim.drainSounds().some((c) => c.kind === "train_whistle"), "Boarding must blow train_whistle SFX");
    assert.ok(funSim.snowballToast && funSim.snowballToast.includes("CHOO-CHOO"));
    for (let i = 0; i < 6; i += 1) {
      funSim.step(0.05, {});
      funRenderer.render(funSim);
    }
    funSim.step(0.02, { interact: false });
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.phase, "explore", "Pressing E while riding Polar Express must hop off cleanly");

    // Score 5 bullseyes on the sliding Snow Target Range to unlock Sharpshooter Firework Rain!
    if (funSim.activeHero !== "luke") funSim.swapHero();
    for (let shot = 0; shot < 5; shot += 1) {
      for (let i = 0; i < 14; i += 1) funSim.step(0.04, {});
      const rt = funSim.rangeTargets[shot % funSim.rangeTargets.length];
      funSim.x = rt.x - 6.0;
      funSim.z = rt.z;
      funSim.yaw = Math.PI / 2; // Facing East (+X) straight at the sliding range target!
      funSim.pitch = 0.08;
      funSim.step(0.01, {});
      funSim.step(0.02, { action: true });
      for (let i = 0; i < 30; i += 1) {
        funSim.step(0.025, {});
        funRenderer.render(funSim);
      }
    }
    assert.ok(funSim.rangeHits >= 5, `Expected >=5 range hits, got ${funSim.rangeHits}`);
    assert.equal(funSim.sharpshooterUnlocked, true, "5 bullseye hits must unlock Sharpshooter");
    assert.ok(funSim.rangeFireworksTimer > 2.0, "Unlocking Sharpshooter must launch celebratory fireworks");

    const ksFinal = buildKeepsakeSpec(funSim.getSnapshot(), "Best Christmas!", true);
    assert.ok(ksFinal.headline.includes("Sheng Dan Kuai Le!"), "Bilingual keepsake headline should include Mandarin cheer");
    assert.ok(ksFinal.highlightsLine.includes("Sharpshooter"));
    assert.ok(ksFinal.highlightsLine.includes("Polar Express"));

    const saved16 = parseSaveData(serializeSaveData(funSim.exportSave(false, true)));
    assert.ok(saved16 && saved16.sharpshooterUnlocked === true && saved16.trainWaved === true);
    const restored16 = new ChristmasFpsSimulation();
    restored16.applySave(saved16);
    assert.equal(restored16.sharpshooterUnlocked, true);
    assert.equal(restored16.trainWaved, true);

    // 17. Starlight Ice Skating Rink (low-friction glide + sparkles) & 5 Hidden Gingerbread Men -> Rainbow Tree!
    assert.equal(funRenderer.getStats().hasIceSkatingRink, true, "Starlight Ice Skating Rink must exist in 3D");
    assert.equal(funRenderer.getStats().gingerbreadCount, 5, "5 Hidden Golden Gingerbread Men must exist in 3D");

    // Step onto ice rink, accelerate, then release input and verify icy glide momentum!
    funSim.x = -14.5;
    funSim.z = 28.0;
    funSim.yaw = 0;
    for (let i = 0; i < 8; i += 1) {
      funSim.step(0.04, { forward: 1 });
      funRenderer.render(funSim);
    }
    assert.equal(funSim.isSkating, true, "Hero on ice rink must enter skating mode");
    assert.equal(funSim.skatedOnRink, true);
    const zBeforeGlide = funSim.z;
    for (let i = 0; i < 6; i += 1) {
      funSim.step(0.04, { forward: 0 });
    }
    assert.ok(funSim.z < zBeforeGlide - 0.5, "Releasing keys on ice rink must smoothly glide forward");

    // Find all 5 Hidden Golden Gingerbread Men -> unlocks Super Christmas Tree Rainbow Light Show!
    for (const gb of funSim.gingerbreadMen) {
      funSim.x = gb.x;
      funSim.z = gb.z;
      funSim.step(0.04, {});
      assert.equal(gb.found, true, `Gingerbread man ${gb.id} should be found`);
    }
    assert.equal(funSim.getSnapshot().gingerbreadFound, 5);
    assert.equal(funSim.rainbowTreeShow, true, "Finding all 5 gingerbread men must unlock Rainbow Tree Light Show");
    funRenderer.render(funSim);

    const ks17 = buildKeepsakeSpec(funSim.getSnapshot(), "Skate & Shine!", true);
    assert.ok(ks17.highlightsLine.includes("Ice Skater"));
    assert.ok(ks17.highlightsLine.includes("Rainbow Tree"));

    const saved17 = parseSaveData(serializeSaveData(funSim.exportSave(false, true)));
    assert.ok(saved17 && saved17.skatedOnRink === true && saved17.foundGingerbread?.length === 5);
    const restored17 = new ChristmasFpsSimulation();
    restored17.applySave(saved17);
    assert.equal(restored17.skatedOnRink, true);
    assert.equal(restored17.rainbowTreeShow, true);

    // 18. Title Quick-Jump Ice Rink + Interactive 2026 Firework Launchers!
    assert.equal(funRenderer.getStats().fireworkLauncherCount, 2, "2 Firework Launchers must exist in 3D");
    funSim.visitIceRink();
    assert.equal(funSim.phase, "explore");
    assert.ok(Math.hypot(funSim.x - -14.5, funSim.z - 26.5) < 6.0, "visitIceRink should place player by Starlight Ice Rink");

    // Walk up to Plaza Firework Launcher (-4.5, 9.8) and trigger 2026 Firework Show!
    funSim.x = -4.5;
    funSim.z = 11.2;
    funSim.drainSounds();
    funSim.step(0.02, { interact: false });
    assert.ok(funSim.interactPrompt && funSim.interactPrompt.includes("Fireworks"));
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.fireworksLaunched, 1, "Interacting with Firework Launcher must launch a show");
    assert.ok(funSim.manualFireworksTimer > 3.5);
    assert.ok(funSim.drainSounds().some((c) => c.kind === "finale_fanfare"));
    funRenderer.render(funSim);

    // 19. Holiday Hat Wardrobe (4 switchable 3D hats) & Candy Cane Ice Slide (downhill zoom + ski-jump launch!)
    assert.equal(funSim.heroHat, "beanie");
    assert.equal(funSim.cycleHeroHat(), "santa");
    funRenderer.render(funSim);
    assert.equal(funRenderer.getStats().activeHat, "santa");
    assert.equal(funSim.cycleHeroHat(), "pikachu_ears");
    assert.equal(funSim.cycleHeroHat(), "diamond_helmet");
    funRenderer.render(funSim);
    assert.equal(funRenderer.getStats().activeHat, "diamond_helmet");
    assert.equal(funRenderer.getStats().hasCandyCaneSlide, true, "Candy Cane Ice Slide must be built in 3D");

    // Walk to Candy Cane Ice Slide entrance and ride all the way to the golden ski-jump launch!
    funSim.x = -11.5;
    funSim.z = -17.0;
    funSim.step(0.02, { interact: false });
    assert.ok(funSim.interactPrompt && funSim.interactPrompt.includes("Candy Cane Ice Slide"));
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.phase, "ice_slide", "Interacting at slide entrance must start ice_slide ride");
    for (let i = 0; i < 90; i += 1) {
      funSim.step(0.04, {});
      funRenderer.render(funSim);
      if (funSim.phase === "explore") break;
    }
    assert.equal(funSim.phase, "explore", "Ice slide must launch hero smoothly back into explore");
    assert.equal(funSim.slidesRidden, 1);
    assert.ok(funSim.jumpY > 1.0, "Ski-jump launch lip must launch hero high into the air");
    assert.ok(funSim.speedBoostTimer > 3.0);

    const ks19 = buildKeepsakeSpec(funSim.getSnapshot(), "Hat & Slide!", true);
    assert.ok(ks19.highlightsLine.includes("Ice Slide"));

    const saved19 = parseSaveData(serializeSaveData(funSim.exportSave(false, true)));
    assert.ok(saved19 && saved19.heroHat === "diamond_helmet" && saved19.slidesRidden === 1);
    const restored19 = new ChristmasFpsSimulation();
    restored19.applySave(saved19);
    assert.equal(restored19.heroHat, "diamond_helmet");
    assert.equal(restored19.slidesRidden, 1);

    // 20. Foster City, CA Section (Famous Lagoon Lake, Walkable Arched Bridge, Bay Bridge Vista & Harbor Bell!)
    assert.ok(
      LANDMARKS.some((lm) => lm.id === "foster_city" && lm.name.includes("Foster City, CA")),
      "Foster City, CA must be an official landmark"
    );
    assert.equal(funRenderer.getStats().hasFosterCityLagoon, true, "Foster City Lagoon must be built in 3D");
    assert.equal(funRenderer.getStats().hasFosterCityBridge, true, "Foster City Arched Bridge must be built in 3D");

    funSim.visitFosterCity();
    assert.equal(funSim.currentZone, "foster_city");
    assert.ok(funSim.discoveredZones.has("foster_city"));

    // Walk East right up and across the arched Foster City Bridge crest over the lagoon!
    let maxBridgeY = 0;
    for (let i = 0; i < 30; i += 1) {
      funSim.step(0.04, { forward: 1 });
      funRenderer.render(funSim);
      if (funSim.bridgeY > maxBridgeY) maxBridgeY = funSim.bridgeY;
    }
    assert.ok(maxBridgeY > 2.0, `Walking across Foster City Bridge must cross the 2.15m crest (max=${maxBridgeY})`);

    // Ring the golden Harbor Bell on top of the Foster City Bridge!
    funSim.x = 34.0;
    funSim.z = -34.0;
    funSim.drainSounds();
    funSim.step(0.02, { interact: false });
    assert.ok(funSim.interactPrompt && funSim.interactPrompt.includes("Foster City Bridge Bell"));
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.fosterBridgeRung, true, "Ringing Foster City Bridge Bell must set fosterBridgeRung");
    assert.ok(funSim.fosterFireworksTimer > 3.5);
    assert.ok(funSim.drainSounds().some((c) => c.kind === "finale_fanfare"));
    funRenderer.render(funSim);

    const ks20 = buildKeepsakeSpec(funSim.getSnapshot(), "Hello Foster City!", true);
    assert.ok(ks20.highlightsLine.includes("Foster City CA"));
    const saved20 = parseSaveData(serializeSaveData(funSim.exportSave(false, true)));
    assert.ok(saved20 && saved20.fosterBridgeRung === true);
    const restored20 = new ChristmasFpsSimulation();
    restored20.applySave(saved20);
    assert.equal(restored20.fosterBridgeRung, true);

    // 21. Foster City Lagoon Sailboat Ride + Leo J. Ryan Park Gazebo & Waddling Canada Geese!
    assert.equal(funRenderer.getStats().hasLeoRyanPark, true, "Leo J. Ryan Park must be built in 3D");
    assert.equal(funRenderer.getStats().fosterGooseCount, 3, "3 Foster City Canada Geese must exist in 3D");
    assert.equal(funRenderer.getStats().hasSafewayStore, true, "Foster City Safeway store must exist in 3D");
    assert.equal(funRenderer.getStats().hasSoccerPlayground, true, "Foster City Soccer Field must exist in 3D");

    // Sail Foster City Lagoon from the wooden Boat Dock (24.2, -25.5)!
    funSim.x = 24.2;
    funSim.z = -25.5;
    funSim.step(0.02, { interact: false });
    assert.ok(funSim.interactPrompt && funSim.interactPrompt.includes("Sail Foster City Lagoon"));
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.phase, "boat_ride", "Interacting at dock must launch boat_ride");
    assert.equal(funSim.boatRidden, true);
    for (let i = 0; i < 8; i += 1) {
      funSim.step(0.05, {});
      funRenderer.render(funSim);
    }
    funSim.step(0.02, { interact: false });
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.phase, "explore", "Pressing E while sailing must return cleanly to dock");

    // Honk with the friendly Foster City Canada Geese at Leo J. Ryan Park (24.5, -42.5)!
    funSim.x = 24.5;
    funSim.z = -42.5;
    funSim.drainSounds();
    funSim.step(0.02, { interact: false });
    assert.ok(funSim.interactPrompt && funSim.interactPrompt.includes("Geese"));
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.geeseHonked, true);
    assert.ok(funSim.drainSounds().some((c) => c.kind === "goose_honk"), "Honking must emit goose_honk SFX");
    funRenderer.render(funSim);

    // 22. Foster City Soccer Playground: dribble & kick the 3D Soccer Ball into the East Goal!
    funSim.soccerBallX = 33.1; // Near East goal mouth (center 28.5 + 4.6)
    funSim.soccerBallZ = -52.5;
    funSim.x = 32.3;
    funSim.z = -52.5;
    funSim.drainSounds();
    for (let i = 0; i < 12; i += 1) {
      funSim.step(0.04, {});
      funRenderer.render(funSim);
    }
    assert.equal(funSim.soccerGoalsScored, 1, "Kicking soccer ball into Foster City goal must score a goal");
    assert.ok(funSim.drainSounds().some((c) => c.kind === "finale_fanfare"));
    assert.ok(funSim.snowballToast && funSim.snowballToast.includes("GOOOAAAL"));

    const ks22 = buildKeepsakeSpec(funSim.getSnapshot(), "Foster City Fun!", true);
    assert.ok(ks22.highlightsLine.includes("Lagoon Sailor"));
    assert.ok(ks22.highlightsLine.includes("Soccer 1"));

    const saved22 = parseSaveData(serializeSaveData(funSim.exportSave(false, true)));
    assert.ok(saved22 && saved22.boatRidden === true && saved22.geeseHonked === true && saved22.soccerGoalsScored === 1);
    const restored22 = new ChristmasFpsSimulation();
    restored22.applySave(saved22);
    assert.equal(restored22.boatRidden, true);
    assert.equal(restored22.geeseHonked, true);
    assert.equal(restored22.soccerGoalsScored, 1);

    // 23. Safeway Hot Cocoa + Live 3D Soccer Scoreboard & Snowball Power-Kick + Happy Dance Emote (KeyF)!
    assert.equal(
      funRenderer.getStats().hasSoccerScoreboard,
      true,
      "Foster City Soccer Field must have live 3D electronic scoreboard"
    );

    // Walk up to Foster City Safeway entrance (43.9, -21.9) and grab Hot Cocoa!
    funSim.x = 43.9;
    funSim.z = -21.9;
    funSim.speedBoostTimer = 0;
    funSim.drainSounds();
    funSim.step(0.02, { interact: false });
    assert.ok(
      funSim.interactPrompt && funSim.interactPrompt.includes("Safeway Hot Cocoa"),
      `Expected Safeway Hot Cocoa prompt, got ${funSim.interactPrompt}`
    );
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.safewayCocoaBought, true, "Buying Safeway Hot Cocoa must set safewayCocoaBought");
    assert.ok(funSim.cocoaSteamTimer > 7.5, "Safeway Hot Cocoa must start 8s rising steam VFX timer");
    assert.ok(funSim.speedBoostTimer >= 7.5, "Safeway Hot Cocoa must grant 8s Cozy Turbo Speed Boost");
    assert.ok(funSim.drainSounds().some((c) => c.kind === "collect"));
    for (let i = 0; i < 6; i += 1) {
      funSim.step(0.05, {});
      funRenderer.render(funSim);
    }

    const ks23 = buildKeepsakeSpec(funSim.getSnapshot(), "Hot Cocoa & Goals!", true);
    assert.ok(ks23.highlightsLine.includes("Safeway Cocoa"), "Keepsake must highlight Safeway Cocoa");
    const saved23 = parseSaveData(serializeSaveData(funSim.exportSave(false, true)));
    assert.ok(saved23 && saved23.safewayCocoaBought === true);
    const restored23 = new ChristmasFpsSimulation();
    restored23.applySave(saved23);
    assert.equal(restored23.safewayCocoaBought, true);

    // Snowball Power-Kick on the Foster City Soccer Ball into the East Goal!
    const goalsBeforeShot = funSim.soccerGoalsScored;
    const lukeGoalsBefore = funSim.soccerLukeGoals;
    funSim.activeHero = "luke";
    funSim.soccerBallX = 32.0; // 1.7m from East goal mouth (33.7)
    funSim.soccerBallZ = -52.5;
    funSim.soccerBallVx = 0;
    funSim.soccerBallVz = 0;
    funSim.x = 27.5; // Standing 4.5m West of the ball facing straight East (+X -> yaw = PI/2)
    funSim.z = -52.5;
    funSim.yaw = Math.PI / 2;
    funSim.pitch = 0;
    funSim.actionCooldown = 0;
    funSim.step(0.02, { action: false });
    funSim.step(0.02, { action: true });
    for (let i = 0; i < 20; i += 1) {
      funSim.step(0.04, {});
      funRenderer.render(funSim);
    }
    assert.equal(
      funSim.soccerGoalsScored,
      goalsBeforeShot + 1,
      "Luke's snowball power-kick must blast the soccer ball into the goal"
    );
    assert.equal(
      funSim.soccerLukeGoals,
      lukeGoalsBefore + 1,
      "Luke's snowball goal must increment soccerLukeGoals for the live 3D scoreboard"
    );

    // Happy Dance / Spin Emote (KeyF) in Explore AND in Photo Mode!
    funSim.step(0.02, { emote: false });
    funSim.drainSounds();
    funSim.step(0.02, { emote: true });
    assert.ok(funSim.emoteTimer > 2.2, "Pressing F / Dance emote must trigger 2.4s party dance timer");
    assert.ok(funSim.drainSounds().some((c) => c.kind === "bell"));
    funRenderer.render(funSim);

    funSim.emoteTimer = 0;
    funSim.setPhotoMode(true);
    funSim.step(0.02, { emote: false });
    funSim.step(0.02, { emote: true });
    assert.ok(funSim.emoteTimer > 2.2, "Happy Dance emote must also work inside Photo Mode");
    funRenderer.render(funSim);
    funSim.setPhotoMode(false);

    // 24. Home of Christ Cupertino Church Section + Reused Repo 3D Foosball Table!
    assert.ok(
      LANDMARKS.some((lm) => lm.id === "church_cupertino" && lm.name.includes("Home of Christ Cupertino")),
      "Home of Christ Cupertino must be an official landmark"
    );
    assert.equal(
      funRenderer.getStats().hasChurchCupertino,
      true,
      "Home of Christ Cupertino sanctuary must be built in 3D"
    );
    assert.equal(
      funRenderer.getStats().hasChurchFoosballTable,
      true,
      "3D 8-rod Foosball table must be built in Home of Christ Cupertino Fellowship Pavilion"
    );

    // Verify Foosball 3D is natively embedded inside Christmas game (NO iframe, NO menu gate, instant start!)
    const builtHtml = fs.readFileSync(path.resolve("docs", "christmas_game", "index.html"), "utf8");
    assert.ok(builtHtml.includes('id="foosballCanvas"'), "Embedded Foosball must render on native canvas");
    assert.ok(!builtHtml.includes("<iframe"), "Embedded Foosball must NOT use an iframe");
    assert.ok(!builtHtml.includes("../foosball/index.html"), "Embedded Foosball must NOT navigate away");
    assert.ok(!builtHtml.includes('id="fbMenuOverlay"'), "Embedded Foosball should start directly with defaults");

    const embeddedFb = new EmbeddedFoosballController(null, true);
    embeddedFb.open(false);
    assert.equal(embeddedFb.active, true);
    assert.equal(embeddedFb.getUiState().mode, "1p", "Default embedded Foosball mode should be 1P vs AI");
    assert.equal(embeddedFb.getUiState().phase, "serving", "Opening Foosball must immediately start kickoff");
    for (let i = 0; i < 65; i += 1) {
      embeddedFb.stepAndRender(1 / 60);
    }
    const fbStats = embeddedFb.getSceneStats();
    assert.equal(fbStats.rodMeshes, 8, "Reused repo Foosball engine must build all 8 3D rods");
    assert.equal(fbStats.figureMeshes, 22, "Reused repo Foosball engine must build all 22 3D figures");
    assert.equal(embeddedFb.getUiState().phase, "playing", "Embedded Foosball match must enter playing phase");
    assert.equal(embeddedFb.toggleQuickMode(), "2p_pvp", "Quick toggle should switch cleanly to 2P 1v1");
    embeddedFb.close();
    assert.equal(embeddedFb.active, false);

    funSim.visitChurchCupertino();
    assert.equal(funSim.currentZone, "church_cupertino");
    assert.ok(funSim.discoveredZones.has("church_cupertino"));

    // Ring the Christmas Eve Church Chimes at (-37.2, 33.2)!
    funSim.x = -37.2;
    funSim.z = 33.2;
    funSim.drainSounds();
    funSim.step(0.02, { interact: false });
    assert.ok(
      funSim.interactPrompt && funSim.interactPrompt.includes("Church Christmas Chimes"),
      `Expected Church Christmas Chimes prompt, got ${funSim.interactPrompt}`
    );
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.churchChimesRung, true, "Ringing Church Chimes must set churchChimesRung");
    assert.ok(funSim.churchChimesTimer > 3.5);
    assert.ok(funSim.drainSounds().some((c) => c.kind === "finale_fanfare"));
    funRenderer.render(funSim);

    // Walk up to the 3D Foosball Table at (-32.2, 30.8) and launch the reused Foosball 3D game!
    funSim.x = -32.2;
    funSim.z = 30.8;
    funSim.step(0.02, { interact: false });
    assert.ok(
      funSim.interactPrompt && funSim.interactPrompt.includes("Play 3D Foosball"),
      `Expected Play 3D Foosball prompt, got ${funSim.interactPrompt}`
    );
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.foosballOpen, true, "Interacting at Foosball table must open Foosball 3D modal");
    assert.equal(funSim.foosballPlayed, true, "Playing Foosball must mark foosballPlayed");
    const savedPosX = funSim.x;
    funSim.step(0.05, { forward: 1 });
    assert.equal(funSim.x, savedPosX, "3D village avatar movement must pause while Foosball modal is open");
    funRenderer.render(funSim);

    funSim.closeFoosballTable();
    assert.equal(funSim.foosballOpen, false, "Closing Foosball modal must return cleanly to Church");

    const ks24 = buildKeepsakeSpec(funSim.getSnapshot(), "Home of Christ Cupertino!", true);
    assert.ok(ks24.highlightsLine.includes("Home of Christ"), "Keepsake must highlight Home of Christ");
    assert.ok(ks24.highlightsLine.includes("Foosball 3D"), "Keepsake must highlight Foosball 3D");

    const saved24 = parseSaveData(serializeSaveData(funSim.exportSave(false, true)));
    assert.ok(saved24 && saved24.foosballPlayed === true && saved24.churchChimesRung === true);
    const restored24 = new ChristmasFpsSimulation();
    restored24.applySave(saved24);
    assert.equal(restored24.foosballPlayed, true);
    assert.equal(restored24.churchChimesRung, true);

    // 25. Silent Night Hymn + Christmas Eve Candlelight Vigil + Nativity Manger & Star of Bethlehem!
    const silentNight = CHRISTMAS_SONGS.find((s) => s.id === "silent_night");
    assert.ok(silentNight && silentNight.notes.length >= 30, "Silent Night hymn must exist in CHRISTMAS_SONGS");
    const churchMusic = new HolidayMusic();
    churchMusic.selectSong("silent_night");
    assert.equal(churchMusic.currentSong.id, "silent_night");

    assert.equal(
      funRenderer.getStats().hasCandlelightStand,
      true,
      "Christmas Eve Candlelight Stand must be built in 3D"
    );
    assert.equal(
      funRenderer.getStats().hasNativityScene,
      true,
      "Nativity Manger Scene & Star of Bethlehem must be built in 3D"
    );

    // Walk up to the Christmas Eve Candlelight Stand at (-34.2, 38.6) and light all 7 candles!
    funSim.x = -34.2;
    funSim.z = 38.6;
    funSim.drainSounds();
    funSim.step(0.02, { interact: false });
    assert.ok(
      funSim.interactPrompt && funSim.interactPrompt.includes("Light Christmas Eve Candles"),
      `Expected Candlelight prompt, got ${funSim.interactPrompt}`
    );
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.churchCandlesLit, true, "Interacting at Candlelight Stand must ignite all 7 candles");
    assert.ok(funSim.drainSounds().some((c) => c.kind === "lullaby"), "Lighting candles must emit lullaby SFX");
    funRenderer.render(funSim);

    const ks25 = buildKeepsakeSpec(funSim.getSnapshot(), "Silent Night!", true);
    assert.ok(ks25.highlightsLine.includes("Silent Night"), "Keepsake must highlight Silent Night");
    const saved25 = parseSaveData(serializeSaveData(funSim.exportSave(false, true)));
    assert.ok(saved25 && saved25.churchCandlesLit === true);
    const restored25 = new ChristmasFpsSimulation();
    restored25.applySave(saved25);
    assert.equal(restored25.churchCandlesLit, true);

    // 26. Church Foosball Champion Reward + Wish Sky Lanterns (Plaza & Church Courtyard)!
    assert.equal(
      funRenderer.getStats().lanternStandCount,
      2,
      "2 3D Wish Sky Lantern Stands (Plaza & Church) must be built"
    );

    // Trigger Church Foosball Champion victory reward & fireworks!
    funSim.drainSounds();
    funSim.recordFoosballVictory();
    assert.equal(funSim.foosballWon, true, "Foosball win must unlock Church Foosball Champion");
    assert.ok(funSim.foosballWinFireworksTimer > 4.0);
    assert.ok(funSim.drainSounds().some((c) => c.kind === "finale_fanfare"));
    funRenderer.render(funSim);

    // Walk up to the Home of Christ Cupertino Sky Lantern Stand (-38.8, 27.2) and release 5 wish lanterns!
    funSim.x = -38.8;
    funSim.z = 27.2;
    funSim.drainSounds();
    funSim.step(0.02, { interact: false });
    assert.ok(
      funSim.interactPrompt && funSim.interactPrompt.includes("Release Wish Sky Lanterns"),
      `Expected Sky Lantern prompt, got ${funSim.interactPrompt}`
    );
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.lanternsReleased, 5, "Interacting at Lantern Stand must release 5 glowing wish lanterns");
    assert.equal(funSim.skyLanterns.length, 5);
    assert.ok(funSim.drainSounds().some((c) => c.kind === "lullaby"));
    for (let i = 0; i < 15; i += 1) {
      funSim.step(0.05, {});
      funRenderer.render(funSim);
    }
    assert.ok(funSim.skyLanterns[0].y > 2.2, "Released Wish Sky Lanterns must float upward into the night sky");
    assert.equal(funRenderer.getStats().activeSkyLanternCount, 5);

    const ks26 = buildKeepsakeSpec(funSim.getSnapshot(), "Foosball Champ & Lanterns!", true);
    assert.ok(ks26.highlightsLine.includes("Foosball Champ"), "Keepsake must highlight Foosball Champ");
    assert.ok(ks26.highlightsLine.includes("Sky Lanterns"), "Keepsake must highlight Sky Lanterns");

    const saved26 = parseSaveData(serializeSaveData(funSim.exportSave(false, true)));
    assert.ok(saved26 && saved26.foosballWon === true && saved26.lanternsReleased === 5);
    const restored26 = new ChristmasFpsSimulation();
    restored26.applySave(saved26);
    assert.equal(restored26.foosballWon, true);
    assert.equal(restored26.lanternsReleased, 5);

    // 27. Home of Christ Christmas Choir (4 3D Singers) + World Tour 9/9 Landmarks & Map Teleport Modal!
    assert.equal(
      funRenderer.getStats().churchChoirCount,
      4,
      "4 3D Christmas Choir Singers must be built at Home of Christ Cupertino"
    );
    const mapHtml = fs.readFileSync(path.resolve("docs", "christmas_game", "index.html"), "utf8");
    assert.ok(mapHtml.includes('id="mapScreen"'), "Interactive Village Map modal must exist in built HTML");
    assert.ok(mapHtml.includes('id="btnMap"'), "HUD Map button must exist in built HTML");
    assert.ok(mapHtml.includes('id="btnTitleMap"'), "Title Screen Village Map button must exist in built HTML");

    // Walk up to the 4-Singer Home of Christ Christmas Choir (-29.8, 36.4) and sing together!
    funSim.x = -29.8;
    funSim.z = 36.4;
    funSim.drainSounds();
    funSim.step(0.02, { interact: false });
    assert.ok(
      funSim.interactPrompt && funSim.interactPrompt.includes("Church Choir"),
      `Expected Church Choir prompt, got ${funSim.interactPrompt}`
    );
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.churchChoirSung, true, "Interacting with Choir must mark churchChoirSung");
    assert.ok(funSim.churchChoirSingTimer > 4.0);
    assert.ok(funSim.drainSounds().some((c) => c.kind === "lullaby"));
    funRenderer.render(funSim);

    // Visit all 10 explorable village landmarks via Map Teleport (visitZone) -> World Tour Champion 10/10!
    const tourSim = new ChristmasFpsSimulation();
    tourSim.enterVillage();
    assert.equal(tourSim.getSnapshot().villageZonesTotal, 10, "There must be 10 explorable village landmarks");
    assert.equal(tourSim.worldTourCompleted, false);
    for (const zId of [
      "jingle_square",
      "cheese_cabin",
      "ice_cavern",
      "minecraft_park",
      "seattle_sonic",
      "foster_city",
      "church_cupertino",
      "john_painting_house",
      "santas_workshop"
    ]) {
      tourSim.visitZone(zId);
    }
    assert.equal(tourSim.getSnapshot().villageZonesVisited, 10, "All 10/10 landmarks must be stamped");
    assert.equal(tourSim.worldTourCompleted, true, "Visiting all 10 landmarks must complete World Tour");
    assert.ok(tourSim.worldTourFireworksTimer > 5.0, "World Tour completion must launch village fireworks");
    funRenderer.render(tourSim);

    const ks27 = buildKeepsakeSpec(
      { ...tourSim.getSnapshot(), churchChoirSung: true },
      "World Tour & Choir!",
      true
    );
    assert.ok(ks27.highlightsLine.includes("Church Choir"), "Keepsake must highlight Church Choir");
    assert.ok(ks27.highlightsLine.includes("World Tour 10/10"), "Keepsake must highlight World Tour 10/10");

    tourSim.churchChoirSung = true;
    const saved27 = parseSaveData(serializeSaveData(tourSim.exportSave(false, true)));
    assert.ok(saved27 && saved27.churchChoirSung === true && saved27.worldTourCompleted === true);
    const restored27 = new ChristmasFpsSimulation();
    restored27.applySave(saved27);
    assert.equal(restored27.churchChoirSung, true);
    assert.equal(restored27.worldTourCompleted, true);

    // 28. Snowball Party Shower Button (9/9 World Tour Reward) + Mobile Touch / Landscape Polish!
    assert.ok(mapHtml.includes('id="btnParty"'), "Party! celebration button must exist in built HTML");
    const builtCss = fs.readFileSync(path.resolve("docs", "christmas_game", "style.css"), "utf8");
    assert.ok(builtCss.includes("pointer: coarse"), "Mobile touch ergonomic media query must be bundled");
    assert.ok(builtCss.includes("orientation: landscape"), "Mobile landscape compact layout must be bundled");

    tourSim.drainSounds();
    tourSim.triggerPartyShower();
    assert.equal(tourSim.partyCount, 1, "Triggering Party Shower must increment partyCount");
    assert.ok(tourSim.partyShowerTimer > 5.5, "Party Shower must run for 6 seconds");
    assert.ok(tourSim.rainbowSnowTimer >= 8.0, "Party Shower must ignite Rainbow Snowflakes");
    assert.ok(tourSim.emoteTimer >= 2.4, "Party Shower must trigger hero happy dance");
    assert.ok(tourSim.drainSounds().some((c) => c.kind === "finale_fanfare"));
    for (let i = 0; i < 8; i += 1) {
      tourSim.step(0.05, {});
      funRenderer.render(tourSim);
    }

    // 29. Foster City 60s John vs Luke Soccer Match + Printable 2026 Adventure Certificate PNG!
    assert.ok(mapHtml.includes('id="btnAlbumCertificate"'), "Album must include Save Printable Certificate PNG");
    assert.ok(mapHtml.includes('id="btnFinaleCertificate"'), "Finale must include Save Certificate PNG");

    funSim.x = 28.5;
    funSim.z = -56.2;
    funSim.step(0.02, { interact: false });
    assert.ok(
      funSim.interactPrompt && funSim.interactPrompt.includes("60s Soccer Match"),
      `Expected 60s Soccer Match prompt, got ${funSim.interactPrompt}`
    );
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.soccerMatchActive, true, "Interacting at Scoreboard must start 60s Soccer Match");
    assert.ok(funSim.soccerMatchTimer > 59.0);
    assert.ok(funSim.getSnapshot().objectiveBanner.includes("60s Foster City Soccer"));

    // Score 1 goal for John & 1 goal for Luke during the 60s match!
    funSim.activeHero = "john";
    funSim.soccerBallX = 33.1;
    funSim.soccerBallZ = -52.5;
    funSim.x = 32.3;
    funSim.z = -52.5;
    for (let i = 0; i < 10; i += 1) {
      funSim.step(0.04, {});
      funRenderer.render(funSim);
    }
    assert.equal(funSim.soccerMatchJohnGoals, 1);

    funSim.activeHero = "luke";
    funSim.soccerBallX = 33.1;
    funSim.soccerBallZ = -52.5;
    funSim.x = 32.3;
    funSim.z = -52.5;
    for (let i = 0; i < 10; i += 1) {
      funSim.step(0.04, {});
      funRenderer.render(funSim);
    }
    assert.equal(funSim.soccerMatchLukeGoals, 1);

    // Finish the 60s countdown -> records soccerBestMatchGoals & triggers celebration fireworks!
    funSim.soccerMatchTimer = 0.03;
    funSim.drainSounds();
    funSim.step(0.05, {});
    assert.equal(funSim.soccerMatchActive, false, "Soccer match must finish cleanly at 0s");
    assert.equal(funSim.soccerBestMatchGoals, 2, "Best 60s soccer match total goals must be saved");
    assert.ok(funSim.soccerWinFireworksTimer > 4.0);
    assert.ok(funSim.drainSounds().some((c) => c.kind === "finale_fanfare"));
    funRenderer.render(funSim);

    const saved29 = parseSaveData(serializeSaveData(funSim.exportSave(false, true)));
    assert.ok(saved29 && saved29.soccerBestMatchGoals === 2);
    const restored29 = new ChristmasFpsSimulation();
    restored29.applySave(saved29);
    assert.equal(restored29.soccerBestMatchGoals, 2);

    // Printable 2026 Adventure Certificate Spec & Shared 56-Sticker List
    const snap29 = funSim.getSnapshot();
    const stickers29 = collectAlbumStickers(snap29);
    assert.equal(stickers29.length, 56, "Sticker Album & Certificate must track all 56 stickers");
    assert.ok(
      stickers29.some((s) => s.name === "60s Soccer Match Finisher" && s.unlocked),
      "Finishing 60s Soccer Match must unlock its sticker"
    );
    const certSpec = buildCertificateSpec(snap29, "Best Christmas Ever!", true);
    assert.equal(certSpec.width, 1440);
    assert.equal(certSpec.height, 1080);
    assert.ok(certSpec.title.includes("SHENG DAN KUAI LE!"));
    assert.ok(certSpec.summaryLine.includes("Soccer Best 2"));
    assert.equal(certSpec.customNote, "Best Christmas Ever!");

    // 30. Interactive Sleigh Gift Drop Mini-Game (Parachute Presents onto 6 Glowing Rooftop Chimneys!)
    assert.equal(
      funRenderer.getStats().sleighChimneyCount,
      6,
      "6 glowing rooftop chimney targets must exist for Sleigh Gift Drop"
    );
    funSim.startSleighTour();
    assert.equal(funSim.phase, "sleigh_tour");
    funSim.sleighTourAngle = 0.59; // Directly approaching Chimney #1 (angle 0.6)
    funSim.actionCooldown = 0;
    funSim.step(0.02, { action: false });
    funSim.step(0.02, { action: true });
    assert.equal(funSim.droppedGifts.length, 1, "Pressing Space during Sleigh Tour must drop a parachute gift");
    for (let i = 0; i < 40; i += 1) {
      funSim.step(0.04, {});
      funRenderer.render(funSim);
      if (funSim.sleighGiftsDelivered >= 1) break;
    }
    assert.equal(
      funSim.sleighGiftsDelivered,
      1,
      "Parachute gift dropped above glowing chimney must score a delivery"
    );
    assert.equal(funSim.sleighBestGifts, 1);
    funSim.endSleighTour();
    assert.equal(funSim.phase, "explore");

    const ks30 = buildKeepsakeSpec(funSim.getSnapshot(), "Sleigh Drops!", true);
    assert.ok(ks30.highlightsLine.includes("Sleigh Gifts 1"));
    const saved30 = parseSaveData(serializeSaveData(funSim.exportSave(false, true)));
    assert.ok(saved30 && saved30.sleighBestGifts === 1);
    const restored30 = new ChristmasFpsSimulation();
    restored30.applySave(saved30);
    assert.equal(restored30.sleighBestGifts, 1);

    // 31. Rudolph's Reindeer Ranch & Flight Academy + Santa's North Pole Toy Factory & Gift Wrapper!
    const stats31 = funRenderer.getStats();
    assert.equal(stats31.ranchReindeerCount, 3, "3 partner reindeer (Dasher, Dancer, Prancer) must exist in Ranch");
    assert.equal(stats31.workshopElfCount, 3, "3 sculpted Christmas Elves must exist at Santa's Workshop");
    assert.equal(stats31.hasNiceListBoard, true, "Santa's 2026 Nice List board must be built in 3D");
    assert.equal(stats31.hasToyConveyor, true, "Moving 3D Toy Conveyor & Gift Wrapping Machine must be built");

    // Feed Rudolph Carrots at (-30.2, -26.8)!
    funSim.x = -30.2;
    funSim.z = -26.8;
    funSim.drainSounds();
    funSim.step(0.02, { interact: false });
    assert.ok(
      funSim.interactPrompt && funSim.interactPrompt.includes("Feed Rudolph Carrots"),
      `Expected Feed Rudolph Carrots prompt, got ${funSim.interactPrompt}`
    );
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.rudolphFedCarrots, true, "Feeding carrots must mark rudolphFedCarrots");
    assert.ok(funSim.rudolphCarrotCheerTimer > 4.0);
    assert.ok(funSim.drainSounds().some((c) => c.kind === "sleigh_takeoff"));
    funRenderer.render(funSim);

    // Wrap a Toy on Santa's Gift Wrapping Machine at (7.4, -49.6)!
    funSim.x = 7.4;
    funSim.z = -49.6;
    funSim.speedBoostTimer = 0;
    funSim.drainSounds();
    funSim.step(0.02, { interact: false });
    assert.ok(
      funSim.interactPrompt && funSim.interactPrompt.includes("Wrap a Toy for Santa"),
      `Expected Wrap a Toy prompt, got ${funSim.interactPrompt}`
    );
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.toysWrapped, 1, "Wrapping a toy must increment toysWrapped");
    assert.ok(funSim.santaWrapAnimTimer > 2.5);
    assert.ok(funSim.speedBoostTimer >= 5.5, "Wrapping a toy must grant 6s Elf Magic Boost");
    assert.ok(funSim.drainSounds().some((c) => c.kind === "cartoon_zip"));
    funRenderer.render(funSim);

    const ks31 = buildKeepsakeSpec(funSim.getSnapshot(), "Reindeer & Chief Elf!", true);
    assert.ok(ks31.highlightsLine.includes("Reindeer Ranch"), "Keepsake must highlight Reindeer Ranch");
    assert.ok(ks31.highlightsLine.includes("Chief Elf (1)"), "Keepsake must highlight Chief Elf");

    const saved31 = parseSaveData(serializeSaveData(funSim.exportSave(false, true)));
    assert.ok(saved31 && saved31.rudolphFedCarrots === true && saved31.toysWrapped === 1);
    const restored31 = new ChristmasFpsSimulation();
    restored31.applySave(saved31);
    assert.equal(restored31.rudolphFedCarrots, true);
    assert.equal(restored31.toysWrapped, 1);

    // 32. Tom & Jerry Cozy Cheese Cabin Upgrade: 3D Golden Cheese Windmill, Cartoon Catapult & Warm Milk Bar!
    const stats32 = funRenderer.getStats();
    assert.equal(stats32.hasCheeseWindmill, true, "3D Golden Swiss Cheese Windmill must be built");
    assert.equal(stats32.hasCheeseCatapult, true, "3D Cartoon Snowball Catapult must be built");

    // Launch Tom & Jerry's Cartoon Snowball Catapult at (36.2, 5.4)!
    funSim.x = 36.2;
    funSim.z = 5.4;
    funSim.snowballs = [];
    funSim.drainSounds();
    funSim.step(0.02, { interact: false });
    assert.ok(
      funSim.interactPrompt && funSim.interactPrompt.includes("Cartoon Snowball Catapult"),
      `Expected Cartoon Snowball Catapult prompt, got ${funSim.interactPrompt}`
    );
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.cheeseCatapultLaunched, true);
    assert.ok(funSim.cheeseCatapultTimer > 1.4);
    assert.equal(funSim.snowballs.length, 3, "Cartoon Catapult must launch a volley of 3 giant snowballs");
    assert.ok(funSim.drainSounds().some((c) => c.kind === "hippo_boing"));
    funRenderer.render(funSim);

    // Sip Warm Milk & Swiss Cheese at (41.2, 2.6)!
    funSim.x = 41.2;
    funSim.z = 2.6;
    funSim.speedBoostTimer = 0;
    funSim.step(0.02, { interact: false });
    assert.ok(
      funSim.interactPrompt && funSim.interactPrompt.includes("Warm Milk & Cheese"),
      `Expected Warm Milk & Cheese prompt, got ${funSim.interactPrompt}`
    );
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.cabinMilkSipped, true);
    assert.ok(funSim.speedBoostTimer >= 5.5, "Warm Milk & Cheese must grant 6s Cozy Boost");
    funRenderer.render(funSim);

    const ks32 = buildKeepsakeSpec(funSim.getSnapshot(), "Tom & Jerry Fun!", true);
    assert.ok(ks32.highlightsLine.includes("Cheese Windmill"));
    const saved32 = parseSaveData(serializeSaveData(funSim.exportSave(false, true)));
    assert.ok(saved32 && saved32.cheeseCatapultLaunched === true && saved32.cabinMilkSipped === true);
    const restored32 = new ChristmasFpsSimulation();
    restored32.applySave(saved32);
    assert.equal(restored32.cheeseCatapultLaunched, true);
    assert.equal(restored32.cabinMilkSipped, true);

    // 33. Saber Fetch & Petting + 2026 Live Countdown Clock Tower + 4-Style Trail Wardrobe + Snow Fort Sandbox!
    const stats33 = funRenderer.getStats();
    assert.equal(stats33.hasCountdownClockTower, true, "2026 Live Christmas Countdown Clock Tower must be built");
    assert.equal(stats33.hasSnowFortSandbox, true, "Build-Your-Own Snow Fort Sandbox must be built");

    // Cycle 4-style Holiday Trail Wardrobe: snow -> gold_stars -> rainbow -> sakura
    assert.equal(funSim.heroTrail, "snow");
    assert.equal(funSim.cycleHeroTrail(), "gold_stars");
    assert.equal(funSim.cycleHeroTrail(), "rainbow");
    assert.equal(funSim.cycleHeroTrail(), "sakura");
    funSim.x = 0;
    funSim.z = 12.0;
    for (let i = 0; i < 6; i += 1) {
      funSim.step(0.05, { forward: 1 });
      funRenderer.render(funSim);
    }

    // Play Fetch with Saber (KeyB) -> Saber chases Golden Jingle Ball, catches, brings it back, and does 360 flip!
    funSim.x = 0;
    funSim.z = 11.0;
    funSim.yaw = 0;
    funSim.saberPose.x = -1.5;
    funSim.saberPose.z = 10.5;
    funSim.throwSaberFetchBall();
    assert.equal(funSim.saberFetchPhase, "chasing", "Throwing fetch ball must make Saber chase it");
    let sawTrick = false;
    for (let i = 0; i < 160; i += 1) {
      funSim.step(0.04, {});
      funRenderer.render(funSim);
      if (funSim.saberFetchesCompleted >= 1) {
        if (funSim.saberTrickTimer > 0.5) sawTrick = true;
        break;
      }
    }
    assert.equal(funSim.saberFetchesCompleted, 1, "Saber must catch and return the Golden Jingle Ball");
    assert.equal(sawTrick, true, "Saber must perform celebratory 360-degree flip trick on return");

    // Pet Saber!
    funSim.petSaber();
    assert.equal(funSim.saberPetsCount, 1);
    assert.ok(funSim.saberPetTimer > 2.0, "Petting Saber must trigger happy tail-wag timer");
    funRenderer.render(funSim);

    // Snow Fort Sandbox at (-17.5, -9.5): stack 3 snow blocks high & blast one with Luke's snowball!
    funSim.x = -17.5;
    funSim.z = -9.5;
    funSim.yaw = 0; // Facing North (-Z), placing at (-17.5, -11.25)
    funSim.pitch = 0;
    funSim.snowFortBlocks = [];
    funSim.fortBlocksBuilt = 0;
    funSim.step(0.02, { interact: false });
    assert.ok(
      funSim.interactPrompt && funSim.interactPrompt.includes("Build Snow Fort Block"),
      `Expected Snow Fort Block prompt, got ${funSim.interactPrompt}`
    );
    for (let b = 0; b < 3; b += 1) {
      funSim.step(0.02, { interact: true });
      funSim.step(0.02, { interact: false });
    }
    funRenderer.render(funSim);
    assert.equal(funSim.fortBlocksBuilt, 3, "Stacking 3 blocks must count fortBlocksBuilt === 3");
    assert.equal(funRenderer.getStats().snowFortBlockCount, 3, "3D renderer must render all 3 snow fort blocks");
    const maxBlockY = Math.max(...funSim.snowFortBlocks.map((blk) => blk.y));
    assert.ok(maxBlockY >= 2.4, `Expected 3-high stacked snow block y >= 2.4, got ${maxBlockY}`);

    // Luke shoots a snowball straight North at the stacked snow fort wall -> knocks down at least 1 block!
    funSim.activeHero = "luke";
    funSim.x = -17.5;
    funSim.z = -8.5;
    funSim.yaw = 0;
    funSim.pitch = 0;
    funSim.actionCooldown = 0;
    funSim.step(0.02, { action: false });
    funSim.step(0.02, { action: true });
    for (let i = 0; i < 20; i += 1) {
      funSim.step(0.04, {});
      funRenderer.render(funSim);
    }
    assert.ok(
      funSim.snowFortBlocks.length < 3,
      `Expected snowball to knock down a Snow Fort block, still have ${funSim.snowFortBlocks.length}`
    );

    const ks33 = buildKeepsakeSpec(funSim.getSnapshot(), "Saber & Snow Fort!", true);
    assert.ok(ks33.highlightsLine.includes("Saber Fetch 1"), "Keepsake must highlight Saber Fetch");
    assert.ok(ks33.highlightsLine.includes("Snow Fort"), "Keepsake must highlight Snow Fort");

    const saved33 = parseSaveData(serializeSaveData(funSim.exportSave(false, true)));
    assert.ok(
      saved33 &&
        saved33.heroTrail === "sakura" &&
        saved33.saberFetchesCompleted === 1 &&
        saved33.fortBlocksBuilt === 3
    );
    const restored33 = new ChristmasFpsSimulation();
    restored33.applySave(saved33);
    assert.equal(restored33.heroTrail, "sakura");
    assert.equal(restored33.saberFetchesCompleted, 1);
    assert.equal(restored33.fortBlocksBuilt, 3);

    // 34. Saber Deluxe Upgrade: Expressive Rig + Giant Rideable Saber + 4 Costumes + Treats & 3 Tricks!
    const stats34a = funRenderer.getStats();
    assert.equal(stats34a.hasSaberExpressiveRig, true, "Saber must have articulated head, jaw & happy eyes");
    assert.equal(stats34a.saberCostumeCount, 4, "Saber must support all 4 festive wardrobe costumes");

    // Cycle Saber's 4 Festive Costumes
    assert.equal(funSim.saberCostume, "collar");
    assert.equal(funSim.cycleSaberCostume(), "santa_hat");
    assert.equal(funSim.cycleSaberCostume(), "reindeer_antlers");
    assert.equal(funSim.cycleSaberCostume(), "hero_cape");
    funRenderer.render(funSim);

    // Ride Giant Magic Saber (KeyR): scales > 1.8x, sprints faster, and leaps on Space!
    funSim.x = -12.0;
    funSim.z = 12.0;
    funSim.yaw = 0;
    funSim.speedBoostTimer = 0;
    assert.equal(funSim.toggleSaberRide(), true, "toggleSaberRide must mount Giant Magic Saber");
    assert.equal(funSim.saberRidden, true);
    const startRideZ = funSim.z;
    for (let i = 0; i < 16; i += 1) {
      funSim.step(0.05, { forward: 1 });
      funRenderer.render(funSim);
    }
    const rideDist = startRideZ - funSim.z;
    assert.ok(rideDist > 11.5, `Giant Magic Saber ride must sprint at turbo speed, moved ${rideDist}`);
    assert.ok(
      funRenderer.getStats().saberRideScale > 1.8,
      `Giant Saber must scale up above 1.8x, got ${funRenderer.getStats().saberRideScale}`
    );
    funSim.actionCooldown = 0;
    funSim.step(0.02, { action: false });
    funSim.step(0.04, { action: true });
    funSim.step(0.06, {});
    assert.ok(funSim.jumpY > 0.3, `Pressing Space while riding Giant Saber must trigger a leap, jumpY=${funSim.jumpY}`);
    assert.equal(funSim.toggleSaberRide(), false, "toggleSaberRide again must dismount cleanly");
    funRenderer.render(funSim);

    // Feed Saber a Festive Fish Treat!
    funSim.feedSaberTreat();
    assert.equal(funSim.saberTreatsFed, 1);
    assert.ok(funSim.saberTreatTimer > 2.5);
    assert.ok(funSim.saberBubbleText && funSim.saberBubbleText.includes("Fishy"));
    funRenderer.render(funSim);

    // Trigger all 3 Saber Tricks: Sit & Wave, Belly Roll, and Golden Roar Magnet!
    assert.equal(funSim.triggerSaberTrick("wave"), "wave");
    funRenderer.render(funSim);
    assert.equal(funSim.triggerSaberTrick("roll"), "roll");
    funRenderer.render(funSim);

    // Place an uncollected snowflake 6m away from Saber and verify Golden Roar Magnet collects it!
    const testFlake = funSim.snowflakes[0];
    testFlake.collected = false;
    testFlake.revealed = false;
    testFlake.x = funSim.saberPose.x + 6.0;
    testFlake.z = funSim.saberPose.z;
    assert.equal(funSim.triggerSaberTrick("roar_magnet"), "roar_magnet");
    assert.equal(testFlake.collected, true, "Saber Golden Roar Magnet must collect nearby snowflakes");
    assert.equal(funSim.saberTricksPerformed, 3);
    assert.ok(funSim.saberRoarTimer > 1.2);
    funRenderer.render(funSim);

    const ks34 = buildKeepsakeSpec(funSim.getSnapshot(), "Super Saber 2026!", true);
    assert.ok(ks34.highlightsLine.includes("Giant Saber Rider"));
    assert.ok(ks34.highlightsLine.includes("Saber Treats"));
    assert.ok(ks34.highlightsLine.includes("Saber Tricks"));

    const saved34 = parseSaveData(serializeSaveData(funSim.exportSave(false, true)));
    assert.ok(
      saved34 &&
        saved34.saberCostume === "hero_cape" &&
        saved34.saberRidden === true &&
        saved34.saberTreatsFed === 1 &&
        saved34.saberTricksPerformed === 3
    );
    const restored34 = new ChristmasFpsSimulation();
    restored34.applySave(saved34);
    assert.equal(restored34.saberCostume, "hero_cape");
    assert.equal(restored34.saberRidden, true);
    assert.equal(restored34.saberTreatsFed, 1);
    assert.equal(restored34.saberTricksPerformed, 3);

    // 35. 2P Co-op Tandem Giant Saber Ride + 45s Saber Sniff-Out Treasure Hunt!
    funSim.x = -12.0;
    funSim.z = 12.0;
    funSim.yaw = 0;
    funSim.setCoopMode(true);
    assert.equal(funSim.toggleSaberRide(), true, "Mounting Giant Saber in 2P Co-op must activate Tandem Ride");
    assert.equal(funSim.saberTandemRidden, true);
    assert.equal(funSim.getSnapshot().saberTandemRide, true);
    funSim.snowballs = [];
    funSim.p2ActionCooldown = 0;
    funSim.step(0.05, { forward: 1, p2Action: false });
    funSim.step(0.05, { forward: 1, p2Action: true });
    funRenderer.render(funSim);
    assert.equal(funRenderer.getStats().saberTandemActive, true, "3D renderer must report active Tandem Saber Ride");
    const tandemSep = Math.hypot(funSim.brotherPose.x - funSim.x, funSim.brotherPose.z - funSim.z);
    assert.ok(tandemSep < 1.0, `P2 Luke must sit snugly behind P1 John on Giant Saber, sep=${tandemSep}`);
    assert.ok(funSim.snowballs.length >= 1, "P2 Luke must be able to fire Cheer Snowballs from the back of Giant Saber");

    // 45s Saber Sniff-Out Treasure Hunt (5 Golden Cookies + Scent Radar Bubble + Victory Fireworks!)
    funSim.startSaberSniffHunt();
    assert.equal(funSim.saberHuntActive, true);
    assert.equal(funSim.saberHuntTimer, 45.0);
    funRenderer.render(funSim);
    assert.equal(funRenderer.getStats().activeSaberCookieCount, 5, "All 5 3D Golden Star Cookies must appear during Hunt");

    // Stand 4.5m from Cookie #1 and wait for Saber's scent radar bubble -> "SUPER WARM!! Sniff!"
    funSim.x = funSim.saberCookies[0].x + 4.5;
    funSim.z = funSim.saberCookies[0].z;
    for (let i = 0; i < 8; i += 1) {
      funSim.step(0.05, {});
      funRenderer.render(funSim);
    }
    assert.ok(
      funSim.saberBubbleText && funSim.saberBubbleText.includes("SUPER WARM"),
      `Expected SUPER WARM scent bubble near cookie, got ${funSim.saberBubbleText}`
    );

    // Collect all 5 Golden Cookies -> finishes hunt with victory fireworks & best time!
    for (const ck of funSim.saberCookies) {
      funSim.x = ck.x;
      funSim.z = ck.z;
      funSim.step(0.04, {});
      funRenderer.render(funSim);
    }
    assert.equal(funSim.saberHuntActive, false, "Finding all 5 Golden Cookies must finish the Sniff Hunt");
    assert.equal(funSim.saberHuntsWon, 1);
    assert.ok(funSim.saberHuntBestTime !== null && funSim.saberHuntBestTime > 0);
    assert.ok(funSim.saberHuntFireworksTimer > 4.0);
    assert.equal(funRenderer.getStats().activeSaberCookieCount, 0, "All 3D cookies must hide once collected");
    funSim.toggleSaberRide();
    funSim.setCoopMode(false);

    const ks35 = buildKeepsakeSpec(funSim.getSnapshot(), "Tandem Sniff Champs!", true);
    assert.ok(ks35.highlightsLine.includes("Tandem Saber"));
    assert.ok(ks35.highlightsLine.includes("Sniff Hunt "));

    const saved35 = parseSaveData(serializeSaveData(funSim.exportSave(false, true)));
    assert.ok(
      saved35 &&
        saved35.saberTandemRidden === true &&
        saved35.saberHuntsWon === 1 &&
        saved35.saberHuntBestTime === funSim.saberHuntBestTime
    );
    const restored35 = new ChristmasFpsSimulation();
    restored35.applySave(saved35);
    assert.equal(restored35.saberTandemRidden, true);
    assert.equal(restored35.saberHuntsWon, 1);
    assert.equal(restored35.saberHuntBestTime, funSim.saberHuntBestTime);

    // 36. Plaza Christmas Jukebox + 8-Beat Golden Bell Rhythm Mini-Game + 30s Grand Fireworks Parade!
    assert.equal(
      funRenderer.getStats().hasChristmasJukebox,
      true,
      "3D Glowing Christmas Jukebox must be built in Plaza"
    );

    // Walk up to Christmas Jukebox at (-10.5, 10.5) and open it via E!
    funSim.x = -10.5;
    funSim.z = 10.5;
    funSim.step(0.02, { interact: false });
    assert.ok(
      funSim.interactPrompt && funSim.interactPrompt.includes("Christmas Jukebox"),
      `Expected Christmas Jukebox prompt, got ${funSim.interactPrompt}`
    );
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.jukeboxOpen, true, "Interacting at Jukebox must open Jukebox modal");

    // Play 8-Beat Golden Bell Rhythm Beat Challenge -> score 16/16 Perfect + Fireworks!
    funSim.startBellRhythmGame();
    assert.equal(funSim.rhythmActive, true);
    for (let b = 0; b < 8; b += 1) {
      funSim.rhythmCursor = 0.5; // Right in center golden target zone!
      assert.equal(funSim.tapRhythmBell(), "perfect");
      funRenderer.render(funSim);
    }
    assert.equal(funSim.rhythmActive, false, "Rhythm game must finish cleanly after 8 beats");
    assert.equal(funSim.rhythmScore, 16);
    assert.equal(funSim.rhythmBestScore, 16);
    assert.ok(funSim.rhythmFireworksTimer > 4.0);
    funSim.closeJukebox();
    assert.equal(funSim.jukeboxOpen, false);

    // Launch 30s Christmas Eve Grand Fireworks Parade Mode!
    funSim.startChristmasParade();
    assert.equal(funSim.phase, "parade");
    assert.equal(funSim.paradesWatched, 1);
    for (let i = 0; i < 6; i += 1) {
      funSim.step(0.08, {});
      funRenderer.render(funSim);
    }
    assert.equal(funRenderer.getStats().paradeActive, true, "3D renderer must choreograph active Parade mode");
    funSim.setPhotoMode(true);
    assert.equal(funSim.photoMode, true, "Photo Mode must work during Christmas Eve Parade");
    funSim.setPhotoMode(false);
    funSim.endChristmasParade();
    assert.equal(funSim.phase, "explore");

    const ks36 = buildKeepsakeSpec(funSim.getSnapshot(), "Parade & Jukebox!", true);
    assert.ok(ks36.highlightsLine.includes("Bell Rhythm 16"));
    assert.ok(ks36.highlightsLine.includes("Christmas Parade"));

    const saved36 = parseSaveData(serializeSaveData(funSim.exportSave(false, true)));
    assert.ok(saved36 && saved36.rhythmBestScore === 16 && saved36.paradesWatched === 1);
    const restored36 = new ChristmasFpsSimulation();
    restored36.applySave(saved36);
    assert.equal(restored36.rhythmBestScore, 16);
    assert.equal(restored36.paradesWatched, 1);

    // 37. John's After-School 3D Flexi Puppy: Mystery Box Unlock, Belly-Up Wiggle & Dual-Pet Linkages!
    const stats37 = funRenderer.getStats();
    assert.equal(stats37.hasJohnPuppyMysteryBox, true, "John's After-School Mystery Box must be built in Plaza");
    assert.equal(stats37.hasSculptedPuppy, true, "Sculpted 3D Flexi Puppy rig must be built");
    assert.equal(stats37.puppyTailSegmentCount, 4, "Flexi Puppy must have all 4 articulated tail segments");

    // Walk up to John's After-School Mystery Box at (3.8, 10.2) and unlock Puppy via E!
    funSim.x = 3.8;
    funSim.z = 10.2;
    funSim.drainSounds();
    funSim.step(0.02, { interact: false });
    assert.ok(
      funSim.interactPrompt && funSim.interactPrompt.includes("After-School Mystery Box"),
      `Expected After-School Mystery Box prompt, got ${funSim.interactPrompt}`
    );
    funSim.step(0.02, { interact: true });
    assert.equal(funSim.puppyUnlocked, true, "Opening Mystery Box must permanently unlock John's Puppy");
    assert.equal(
      funSim.dialogue?.portrait,
      "img/puppy_belly.jpg",
      "Unlocking Puppy must display real puppy_belly.jpg portrait"
    );
    assert.ok(funSim.drainSounds().some((c) => c.kind === "puppy_yip"), "Puppy must emit puppy_yip sound");
    for (let i = 0; i < 6; i += 1) {
      funSim.step(0.08, {});
      funRenderer.render(funSim);
    }

    // Trigger photo-accurate Belly-Up Wiggle (KeyL / Puppy Wiggle)!
    funSim.drainSounds();
    funSim.wigglePuppy();
    assert.equal(funSim.puppyWiggles, 1);
    assert.ok(funSim.puppyWiggleTimer > 2.5);
    assert.ok(funSim.puppyBubbleText && funSim.puppyBubbleText.includes("Woof-wiggle"));
    assert.ok(funSim.drainSounds().some((c) => c.kind === "puppy_yip"));
    funRenderer.render(funSim);

    // Dual-Pet Linkages: Fetch race with Saber, Giant Saber Ride, Party Dance & Parade!
    funSim.x = 0;
    funSim.z = 11.5;
    funSim.yaw = 0;
    funSim.throwSaberFetchBall();
    assert.ok(funSim.puppyBubbleText && funSim.puppyBubbleText.includes("Race you"));
    for (let i = 0; i < 8; i += 1) {
      funSim.step(0.05, {});
      funRenderer.render(funSim);
    }

    funSim.toggleSaberRide();
    funSim.step(0.05, { forward: 1 });
    funRenderer.render(funSim);
    assert.ok(
      Math.hypot(funSim.puppyPose.x - funSim.x, funSim.puppyPose.z - funSim.z) < 1.3,
      "Puppy must hop onto Giant Saber's front shoulder during Saber Ride"
    );
    funSim.toggleSaberRide();

    funSim.startChristmasParade();
    funSim.step(0.05, {});
    funRenderer.render(funSim);
    funSim.endChristmasParade();

    const ks37 = buildKeepsakeSpec(funSim.getSnapshot(), "John's Puppy & Saber!", true);
    assert.ok(ks37.squadLine.includes("Puppy"), "Keepsake squad line must include Puppy once unlocked");
    assert.ok(ks37.highlightsLine.includes("John's Puppy"), "Keepsake highlights must include John's Puppy");

    const saved37 = parseSaveData(serializeSaveData(funSim.exportSave(false, true)));
    assert.ok(saved37 && saved37.puppyUnlocked === true && saved37.puppyWiggles === 1);
    const restored37 = new ChristmasFpsSimulation();
    restored37.applySave(saved37);
    assert.equal(restored37.puppyUnlocked, true);
    assert.equal(restored37.puppyWiggles, 1);
  }
}

// 38. One swing, one bell. Exercise independent P2 aim and real projectile travel.
{
  const sim = new ChristmasFpsSimulation();
  const renderer = new ChristmasRenderer3D(null);
  const target = id => sim.targets.find(t => t.id === id);
  const wait = (n = 16) => { for (let i = 0; i < n; ++i) sim.step(0.04, {}); };
  const luke = (id, wrong = false) => {
    const t = target(id);
    assert.ok(t.visible && !t.activated, id);
    wait();
    Object.assign(sim.brotherPose, { x: t.x, z: t.z + 6, yaw: 0 });
    sim.step(0.01, {});
    assert.equal(sim.p2AimTargetId, id, "Luke should lock " + id);
    sim.step(0.02, { p2Action: true });
    wait();
    assert.equal(t.activated, !wrong, id);
    assert.equal(sim.activeHero, "john");
    assert.equal(sim.getSnapshot().turnPrompt, null);
  };
  sim.enterVillage();
  sim.setCoopMode(true);
  sim.visitZone("jingle_square");
  wait();
  sim.step(0.02, { action: true });
  assert.equal(sim.countDone("snow_mound"), 1);
  assert.ok(target("qa_bell_1").visible && !target("qa_bell_2").visible);
  wait();
  sim.brotherPose.x = target("qa_bell_1").x;
  sim.brotherPose.z = target("qa_bell_1").z + 6;
  sim.brotherPose.yaw = 0;
  sim.step(0.02, {});
  renderer.render(sim);
  assert.equal(sim.p2AimTargetId, "qa_bell_1");
  assert.ok(renderer.festival.luke.visible);
  luke("qa_bell_1");
  for (const t of sim.targets.filter(t => t.kind === "snow_mound" && !t.activated)) walkAndScanTarget(sim, t.id);
  sim.askSaberForHint();
  assert.doesNotMatch(sim.dialogue.text, /swap|switch/i);
  luke("qa_bell_3", true);
  assert.equal(sim.bellNextOrder, 2);
  assert.ok(target("qa_bell_1").activated);
  luke("qa_bell_2");
  luke("qa_bell_3");
  assert.equal(sim.questAStage, "complete");
  assert.deepEqual(sim.drainSounds().filter(c => c.kind.startsWith("relay_")).map(c => c.kind),
    ["relay_low", "relay_high", "relay_last"]);

  // 39. Milk first, then cheese. Alternate partners at every lantern and gear.
  walkAndScanTarget(sim, "qb_track_1");
  walkAndScanTarget(sim, "qb_track_2");
  sim.step(0.02, { interact: true });
  assert.ok(sim.milkServed && !sim.cheeseServed);
  luke("qb_lever");
  luke("qb_peace_table");
  assert.equal(sim.questBStage, "complete");
  sim.visitZone("ice_cavern");
  for (const n of [2, 3, 1]) {
    luke("qc_lantern_" + n);
    walkAndScanTarget(sim, "qc_rune_" + n);
    renderer.render(sim);
    assert.equal(renderer.psychicBridgeGroup.children.filter(c => c.visible).length, n === 1 ? 4 : n - 1);
  }
  walkAndScanTarget(sim, "qc_star_real");
  sim.step(0.02, { interact: true });
  assert.ok(sim.santaGateUnlocked);
  for (const n of [1, 2, 3]) {
    walkAndScanTarget(sim, "a4_gear_" + n);
    luke("a4_latch_" + n);
  }
  luke("a4_latch_4");
  assert.equal(sim.act4Stage, "ready_takeoff");
  sim.step(0.02, { interact: true });
  wait(70);
  assert.equal(sim.phase, "grinch_showdown");
  assert.equal(sim.p2AimTargetId, null, "Unmarked clouds cannot be locked");
  for (const n of [1, 2, 3]) {
    walkAndScanTarget(sim, "a5_cloud_" + n);
    luke("a5_cloud_" + n);
  }
  sim.step(0.02, { comboIndex: 1 });
  for (const n of [1, 2, 3]) luke("a5_cloud_" + n);
  assert.equal(sim.comboReadyIndex, 0);
  walkAndScanTarget(sim, "a5_cannon");
  sim.step(0.02, { comboIndex: 2 });
  for (const n of [1, 2, 3, 4]) luke("a5_cloud_" + n);
  assert.equal(sim.triggerSquadCombo(3), false);
  walkAndScanTarget(sim, "a5_invite");
  luke("a5_welcome");
  sim.step(0.02, { comboIndex: 3 });
  assert.equal(sim.phase, "tree_finale");
  assert.equal(sim.exportSave(true, false).finaleUnlocked, true);
  assert.equal(sim.showingKeepsake, false);

  // 40. Muted playback, framing in both orientations, skip, replay and reward idempotence.
  const { BEAT, FINALE_LENGTH } = ChristmasGame;
  sim.step(1.1);
  assert.equal(sim.finaleSeconds, 0);
  for (const [width, height] of [[375, 812], [812, 375]]) {
    renderer.resize(width, height);
    for (const beat of [0, 2, 6, 12, 18, 22, 24]) {
      sim.finaleSeconds = beat * BEAT;
      renderer.render(sim);
      renderer.camera.updateMatrixWorld();
      for (const actor of [renderer.activeHeroGroup, renderer.brotherGroup]) {
        assert.ok(actor.visible);
        const face = actor.position.clone();
        face.y += 1.72;
        face.project(renderer.camera);
        assert.ok(Math.abs(face.x) < 0.94 && Math.abs(face.y) < 0.88 && face.z < 1, "Faces must stay on screen");
      }
      if (beat >= 22) {
        const star = renderer.treeStar.position.clone().project(renderer.camera);
        assert.ok(Math.abs(star.x) < 0.9 && Math.abs(star.y) < 0.92);
      }
    }
  }
  sim.step(BEAT + 0.01);
  assert.equal(sim.showingKeepsake, true);
  sim.replayFinale();
  assert.equal(sim.finaleSeconds, 0);
  sim.step(2);
  sim.skipFinale();
  assert.equal(sim.finaleSeconds, FINALE_LENGTH);
  assert.equal(sim.ornamentsCollected.size, 4);
  sim.returnToPlazaCelebration();
  assert.equal(sim.showingKeepsake, false);
  assert.equal(sim.phase, "explore");
  sim.resetForNewGame();
  assert.ok(!sim.coopMode && !sim.milkServed && !sim.cheeseServed);
}

// 41. Exercise the actual music scheduler against a deterministic Web Audio clock.
{
  const sim = new ChristmasFpsSimulation();
  sim.enterVillage();
  const { regionalScore, BEAT, FINALE_LENGTH } = ChristmasGame;
  assert.equal(regionalScore(sim).parts, 0);
  sim.ornamentsCollected.add("ornament_star");
  assert.equal(regionalScore(sim).parts, 2);
  sim.ornamentsCollected.add("ornament_bell");
  assert.equal(regionalScore(sim).parts, 6);
  sim.ornamentsCollected.add("ornament_ribbon");
  assert.equal(regionalScore(sim).parts, 7);
  const clock = {
    currentTime: 0, state: "running", destination: {}, notes: [],
    createGain() {
      return { connect() {}, gain: {
        setValueAtTime() {}, setTargetAtTime() {}, linearRampToValueAtTime() {},
        exponentialRampToValueAtTime() {}, cancelScheduledValues() {}
      } };
    },
    createOscillator() {
      return { connect() {}, stop() {}, frequency: { setValueAtTime(hz) { this.hz = hz; } },
        start(at) { clock.notes.push({ hz: this.frequency.hz, at }); } };
    }
  };
  const music = new HolidayMusic();
  music.unlock(clock);
  music.start();
  function play(seconds) {
    const n = Math.round(seconds * 50);
    for (let i = 0; i < n; ++i) {
      clock.currentTime += 0.02;
      sim.step(0.02, {});
      music.update(sim);
    }
  }
  play(4);
  assert.equal(music.currentSong.id, "we_wish");
  sim.visitZone("foster_city");
  play(4);
  assert.equal(music.currentSong.id, "jingle_bells");
  music.selectSong("silent_night");
  sim.visitZone("cheese_cabin");
  play(4);
  assert.equal(music.currentSong.id, "silent_night");
  music.followVillage();
  play(4);
  assert.equal(music.currentSong.id, "frosty");
  music.update(sim, true);
  assert.ok(music.volume < 0.4);
  music.selectSong("we_wish");
  play(1);
  sim.phase = "tree_finale";
  const start = clock.currentTime - sim.finaleSeconds;
  clock.notes.length = 0;
  music.update(sim);
  play(1.1 + 10.8);
  assert.ok(!sim.showingKeepsake);
  const opening = clock.notes.slice(0, 6).filter((_, i) => i % 2 === 0);
  assert.deepEqual(opening.map(n => Math.round(n.hz)), [294, 392, 392]);
  assert.ok(Math.abs(opening[2].at - start - BEAT * 2) < 0.0001);
  assert.ok(clock.notes.some(n => Math.abs(n.at - start - BEAT * 22) < 0.0001 && Math.round(n.hz) === 392));
  assert.ok(clock.notes.every(n => n.at < start + FINALE_LENGTH));
  play(0.1);
  assert.ok(sim.showingKeepsake);
  sim.replayFinale();
  music.update(sim);
  assert.equal(sim.finaleSeconds, 0);
  sim.skipFinale();
  music.update(sim);
  assert.equal(music.mode, "card");
  sim.returnToPlazaCelebration();
  play(3);
  assert.ok(!music.automatic);
  assert.equal(music.currentSong.id, "we_wish");
  music.enabled = false;
  clock.notes.length = 0;
  play(1);
  assert.equal(clock.notes.length, 0);
}

// 42. Luke's touch assist follows the shared camera until independent controls resume.
{
  const sim = new ChristmasFpsSimulation();
  sim.enterVillage();
  sim.setCoopMode(true);
  sim.assistLuke = true;
  sim.visitZone("jingle_square");
  sim.step(0.04, { action: true });
  for (let i = 0; i < 20; ++i) sim.step(0.04, {});
  assert.equal(sim.p2AimTargetId, "qa_bell_1");
  sim.step(0.04, { p2Action: true });
  for (let i = 0; i < 20; ++i) sim.step(0.04, {});
  assert.equal(sim.bellNextOrder, 2);
  sim.step(0.02, { p2TurnDelta: 0.1 });
  assert.equal(sim.assistLuke, false);
  const html = fs.readFileSync("docs/christmas_game/index.html", "utf8");
  for (const id of ["btnStartCoop", "btnLuke", "btnSkipShow", "btnReplayShow", "btnAutoMusic"]) {
    assert.ok(html.includes('id="' + id + '"') && appJs.includes('"' + id + '"'));
  }
}

// 43. Wire the real UI event handlers to minimal button doubles without creating a WebGL context.
{
  const app = new ChristmasGame.ChristmasFpsApp();
  const buttons = {};
  for (const id of ["btnStartCoop", "btnEnterVillage", "btnLuke", "btnQuality", "btnMotion", "btnSkipShow", "btnReplayShow",
    "btnFreeRoam", "btnAutoMusic", "lightShow", "finaleScreen", "btnSwap", "btnTurnSwap"]) {
    buttons[id] = { addEventListener(name, fn) { this[name] = fn; } };
  }
  globalThis.document = { getElementById: id => buttons[id] ?? null };
  globalThis.window = { addEventListener() {}, matchMedia: () => ({ matches: true }), devicePixelRatio: 2 };
  try {
    app.bindEvents();
    buttons.btnStartCoop.click();
    buttons.btnEnterVillage.click();
    assert.equal(app.sim.phase, "explore");
    assert.ok(app.sim.coopMode && app.sim.assistLuke && buttons.btnSwap.hidden && buttons.btnTurnSwap.hidden);
    assert.equal(buttons.btnLuke.hidden, false);
    for (const expected of ["high","medium","low","auto"]) {
      buttons.btnQuality.click();
      assert.equal(app.renderer.quality.preference,expected);
    }
    const originalMotion = app.renderer.reducedMotion;
    buttons.btnMotion.click();
    assert.equal(app.renderer.reducedMotion,!originalMotion);
    buttons.btnLuke.click();
    assert.ok(app.sampleInput(0.02).p2Action);
    app.music.selectSong("frosty");
    buttons.btnAutoMusic.click();
    assert.ok(app.music.automatic);
    app.sim.phase = "tree_finale";
    app.syncDom();
    assert.ok(!buttons.lightShow.hidden && buttons.finaleScreen.hidden);
    buttons.btnSkipShow.click();
    assert.ok(buttons.lightShow.hidden && !buttons.finaleScreen.hidden);
    buttons.btnReplayShow.click();
    assert.ok(!buttons.lightShow.hidden && buttons.finaleScreen.hidden);
    buttons.btnSkipShow.click();
    buttons.btnFreeRoam.click();
    assert.equal(app.sim.phase, "explore");
    assert.ok(buttons.lightShow.hidden && buttons.finaleScreen.hidden);
    const mock = { shadowMap: { enabled: true }, setPixelRatio(v) { this.ratio = v; } };
    app.renderer.renderer = mock;
    for (let frame = 0; frame < 90; ++frame) app.renderer.recordFrame(0.045);
    assert.ok(!mock.shadowMap.enabled && mock.ratio === 1.25);
  } finally {
    app.destroy();
    delete globalThis.window;
    delete globalThis.document;
  }
}

// 44. Weather presets preserve distinct night, daylight and storm lighting.
{
  const sim = new ChristmasFpsSimulation();
  const view = new ChristmasRenderer3D(null);
  sim.enterVillage();
  const colors = new Set();
  for (const sky of ["sunny_day","rainbow_blizzard","starlight"]) {
    view.setSkyTheme(sky);
    colors.add(view.moonLight.color.getHex());
  }
  assert.equal(colors.size,3);
  assert.equal(view.moonLight.color.getHex(),0xbad8ff);

  // 45. Per-window glow follows the score. Aiming icons are excluded from bloom.
  sim.phase = "tree_finale";
  sim.finaleSeconds = 14*ChristmasGame.BEAT;
  view.render(sim);
  assert.ok(view.windowGlows[0].material.opacity > view.windowGlows[3].material.opacity);
  assert.ok(view.windowPools[0].opacity > view.windowPools[3].opacity);
  assert.ok(view.windowGlows.every(w=>view.emitters.includes(w)));
  assert.ok(!view.emitters.includes(view.festival.john));

  // 46. Automatic quality drops progressively, ignores pauses and honors overrides.
  const frames = (n,seconds) => { for (let i=0;i<n;i++) view.recordFrame(seconds); };
  frames(300,1);
  assert.equal(view.quality.level,"high");
  frames(45,0.045);
  assert.equal(view.quality.level,"medium");
  frames(75,0.045);
  assert.equal(view.quality.level,"low");
  frames(900,0.016);
  assert.equal(view.quality.level,"medium");
  view.setQuality("high");
  frames(150,0.05);
  assert.equal(view.quality.level,"high");

  // 47. Reflective materials share one sky. Only near-camera high ice transmits.
  view.materials.update("high",true);
  assert.ok(view.materials.crystal.transmission>0);
  assert.equal(view.materials.gold.envMap,view.materials.crystal.envMap);
  view.materials.update("medium",true);
  assert.equal(view.materials.crystal.transmission,0);
  view.materials.update("low",false);
  assert.equal(view.materials.gold.envMap,null);

  // 48. Only thawed, unfinished runes have an active trail.
  sim.phase = "explore";
  sim.visitZone("ice_cavern");
  const lantern = sim.targets.find(t=>t.id==="qc_lantern_2");
  sim.handleSnowballHit(lantern);
  view.render(sim);
  assert.deepEqual(view.atmosphere.routes.map(p=>p.visible),[false,true,false]);
  sim.targets.find(t=>t.id==="qc_rune_2").activated=true;
  view.render(sim);
  assert.ok(view.atmosphere.routes.every(p=>!p.visible));

  // 49. Dynamic meshes reuse the shared metal and release reflection resources.
  const bell = view.targetMeshes.get("qa_bell_1").group;
  assert.equal(bell.getObjectByName("clapper").material,view.materials.gold);
  let released = 0;
  view.materials.sky.addEventListener("dispose",()=>released++);

  // 50. Dig and throw return to rest with distinct follow-through.
  const { actionPose } = ChristmasGame;
  assert.equal(actionPose(0,true).lean,0);
  assert.ok(actionPose(0.74,true).lean>0);
  assert.ok(actionPose(0.74,false).lean<0);
  assert.ok(actionPose(0.4,false).hop>0);

  // 51. Both actions animate independently without stepping the game.
  sim.setCoopMode(true);
  sim.toolSwing=0.74;
  sim.p2ToolSwing=0.4;
  view.render(sim);
  assert.ok(view.activeHeroGroup.rotation.x>0 && view.brotherGroup.rotation.x>0);
  assert.equal(sim.p2ToolSwing,0.4);
  assert.equal(sim.toolSwing,0.74);

  // 52. Gentle motion holds the finale camera and keeps both brothers on screen.
  sim.phase = "tree_finale";
  view.reducedMotion=true;
  view.resize(375,667);
  sim.finaleSeconds=0;
  view.render(sim);
  const start = view.camera.position.clone();
  sim.finaleSeconds=18*ChristmasGame.BEAT;
  view.render(sim);
  assert.ok(start.distanceTo(view.camera.position)<1e-6);
  view.camera.updateMatrixWorld();
  for (const actor of [view.activeHeroGroup,view.brotherGroup]) {
    const face=actor.position.clone();
    face.y+=1.72;
    face.project(view.camera);
    assert.ok(Math.abs(face.x)<1 && Math.abs(face.y)<1);
  }
  view.dispose();
  assert.equal(released,1);
}

// A deterministic audio graph records sample scheduling, positions and gains.
function makeAudioClock() {
  const param = () => ({
    value:0, setValueAtTime(v){this.value=v;}, setTargetAtTime(v){this.value=v;},
    linearRampToValueAtTime(){}, exponentialRampToValueAtTime(){}, cancelScheduledValues(){}
  });
  const node = () => ({connect(dest){this.out=dest;},disconnect(){this.out=null;}});
  const starts = [];
  const clock = {
    currentTime:0,state:"running",sampleRate:44100,destination:{},
    createGain(){return {...node(),gain:param()};},
    createStereoPanner(){return {...node(),pan:param()};},
    createDelay(){return {...node(),delayTime:param()};},
    createBiquadFilter(){return {...node(),frequency:param()};},
    createBuffer(_,size,rate){
      const data=new Float32Array(size);
      return {duration:size/rate,getChannelData(){return data;}};
    },
    createBufferSource(){return {...node(),playbackRate:param(),
      start(at){starts.push({at,rate:this.playbackRate.value,buffer:this.buffer,source:this});}, stop(){}};},
    createOscillator(){return {...node(),frequency:param(),start(at){starts.push({at,osc:true});},stop(){}};}
  };
  return {clock,starts};
}

{
  const { HolidayAudio, THEMES, BEAT, FINALE_LENGTH, locate } = ChristmasGame;
  const {clock,starts} = makeAudioClock();
  const dir="docs/christmas_game/audio/";
  globalThis.window={AudioContext: function(){return clock;}};
  const audio = new HolidayAudio();
  const music = new HolidayMusic(audio.instruments);
  const sim = new ChristmasFpsSimulation();
  sim.enterVillage();
  const ear={x:0,y:1,z:0,forwardX:0,forwardZ:-1};
  try {
    audio.unlock();
    music.unlock(clock);
    // 53. Missing and malformed data both use oscillator fallback.
    const bank=audio.instruments;
    assert.equal(bank.play(clock,{},'horn',220,0,1,0.1),false);
    window.villageInstruments={horn:{data:"invalid"}};
    assert.equal(bank.play(clock,{},'horn',220,0,1,0.1),false);
    bank.clear();
    require("../docs/christmas_game/audio/bank.js");
    const samples=window.villageInstruments;
    assert.equal(Object.keys(samples).length,7);

    // 54. Decode every deployed PCM region and verify its tuning and loop bounds.
    for(const [name,entry] of Object.entries(samples)) {
      const bytes=fs.readFileSync(dir+name+".wav");
      assert.equal(bytes.toString("base64"),entry.data);
      assert.equal(bytes.readUInt32LE(24),entry.rate);
      assert.ok(entry.loopStart<entry.loopEnd && entry.loopEnd<=(bytes.length-44)/2);
      assert.ok(bank.play(clock,{},name,entry.hz,0,0.5,0.1));
      const note=starts.at(-1);
      assert.ok(note.buffer.getChannelData(0).some(x=>Math.abs(x)>0.05));
      if(name!=="sleigh") assert.equal(note.rate,1);
    }
    // 55. Preserve a fixed polyphony ceiling. Expired voices free their slots.
    bank.limit=7;
    const before=starts.length;
    bank.play(clock,{},"horn",330,0,1,0.1);
    assert.equal(starts.length,before);
    clock.currentTime=2;
    bank.play(clock,{},"horn",330,2,1,0.1);
    assert.equal(starts.length,before+1);
    bank.limit=32;

    // 56. Turning reverses stereo position. Distant feedback remains accessible.
    const source={x:4,y:1,z:0,range:12};
    assert.ok(locate(ear,source).pan>0);
    assert.ok(locate({...ear,forwardZ:1},source).pan<0);
    assert.equal(locate(ear,{...source,x:13}).gain,0);
    assert.ok(locate(ear,{...source,x:13,important:true}).gain>0);

    // 57. The train follows its world position and uses a shared reflection bus.
    audio.update(sim,ear,6);
    sim.trainAngle=0;
    audio.play({kind:"train_whistle",position:{...source,range:40,track:"train"}});
    const train=audio.stage.voices.at(-1);
    assert.ok(train.pan.pan.value>0);
    sim.trainAngle=Math.PI;
    audio.update(sim,ear,6);
    assert.ok(train.pan.pan.value<0);
    sim.visitZone("ice_cavern");
    audio.update(sim,ear,6);
    assert.equal(train.volume.out,null);
    assert.equal(audio.stage.reflections.length,4);
    assert.ok(audio.stage.wet.gain.value>0.5);

    // 58. Mute applies to existing world sounds and future cues.
    audio.muted=true;
    audio.syncMute();
    assert.equal(audio.stage.master.gain.value,0);
    const count=starts.length;
    audio.play({kind:"relay_low"});
    assert.equal(starts.length,count);
    audio.muted=false;
    audio.syncMute();

    // 59. The first mound and bell introduce two different character phrases.
    sim.visitZone("jingle_square");
    sim.drainSounds();
    walkAndScanTarget(sim,"qa_mound_1");
    assert.ok(sim.drainSounds().some(c=>c.theme==="john"));
    sim.handleSnowballHit(sim.targets.find(t=>t.id==="qa_bell_1"));
    const cue=sim.drainSounds().find(c=>c.theme==="luke");
    assert.ok(cue.position.important);
    audio.play(cue);
    assert.deepEqual(THEMES.brothers.slice(0,3),[62,67,67]);

    // 60. Sampled finale starts on the same three notes as the fallback score.
    starts.length=0;
    clock.currentTime=6;
    sim.phase="tree_finale";
    sim.finaleSeconds=0;
    music.start();
    for(let i=0;i<=543;i++) {
      clock.currentTime=6+i*0.02;
      music.update(sim);
    }
    const hz=starts.slice(0,3).map((n,i)=>Math.round(n.rate*samples[i===2?"celesta":"glock"].hz));
    assert.deepEqual(hz,[294,392,392]);
    assert.ok(starts.every(n=>!n.osc && n.at<6+FINALE_LENGTH));
    assert.ok(starts.some(n=>Math.abs(n.at-6-22*BEAT)<1e-6));
    for(const a of ChristmasGame.ANSWERS) {
      assert.ok(starts.some(n=>n.buffer===bank.cache.get(a.voice) && Math.abs(n.at-6-a.beat*BEAT)<1e-6));
    }

    // 61. Skip silences the playing mix. Replay starts with a new mix.
    const oldMix=music.mix;
    sim.skipFinale();
    music.update(sim);
    assert.equal(oldMix.gain.value,0);
    assert.equal(music.mode,"card");
    sim.replayFinale();
    music.update(sim);
    assert.notEqual(music.mix,oldMix);
    assert.equal(music.mode,"show");
  } finally {
    audio.dispose();
    delete globalThis.window;
  }
}

// 62. Each tier bounds the active snow vertex count.
{
  const view=new ChristmasRenderer3D(null);
  const sim=new ChristmasFpsSimulation();
  for (const [level,total] of [["high",420],["medium",280],["low",140]]) {
    view.setQuality(level);
    view.render(sim);
    assert.equal(view.snowLayers.reduce((sum,l)=>sum+l.geometry.drawRange.count,0),total);
  }
  view.dispose();
}

// 63. Keep both the offline transport and editable samples within budget.
{
  const bytes=dir=>fs.readdirSync(dir,{withFileTypes:true}).reduce((sum,f)=>{
    const name=path.join(dir,f.name);
    return sum+(f.isDirectory()?bytes(name):fs.statSync(name).size);
  },0);
  assert.ok(bytes("docs/christmas_game/audio")<=1.5*1024**2);
  assert.ok(bytes("docs/christmas_game")<=5*1024**2);
  assert.match(fs.readFileSync("docs/christmas_game/index.html","utf8"),/audio\/bank\.js/);
}

// 64. Audiovisual preferences do not change the gameplay save schema.
{
  const sim=new ChristmasFpsSimulation();
  sim.enterVillage();
  sim.ornamentsCollected.add("ornament_bell");
  const old=sim.exportSave(true,false);
  const saved=parseSaveData(serializeSaveData(old));
  assert.equal(saved.version,1);
  assert.equal(saved.soundMuted,true);
  const restored=new ChristmasFpsSimulation();
  restored.applySave(saved);
  assert.deepEqual(restored.exportSave(true,false).ornamentsCollected,old.ornamentsCollected);
}

// 65. Both complete outfits and hairstyles follow the child through a solo swap.
{
  const sim = new ChristmasFpsSimulation();
  const view = new ChristmasRenderer3D(null);
  sim.enterVillage();
  sim.dismissDialogue();
  const hero = view.activeHeroGroup;
  const partner = view.brotherGroup;
  const checkIdentity = (actor, id) => {
    for (const role of ["john", "luke"]) {
      for (const part of ["hair", "insignia"]) {
        assert.equal(actor.getObjectByName(role+" "+part).visible, id === role);
      }
    }
    for (const part of ["Cuff and thumb", "Fleece boot"]) {
      assert.equal(actor.getObjectsByProperty("name", part).length, 2);
    }
  };
  view.render(sim);
  checkIdentity(hero,"john");
  checkIdentity(partner,"luke");
  sim.swapHero();
  view.render(sim);
  checkIdentity(hero,"luke");
  checkIdentity(partner,"john");
  assert.equal(view.heroCoatMat.color.getHex(),0xd92638);
  assert.equal(view.brotherCoatMat.color.getHex(),0x2563eb);
  sim.setCoopMode(true);
  view.render(sim);
  checkIdentity(hero,"john");

  // 66. Blinks are staggered. Actions, dialogue, celebrations and the star cue
  // use different face poses. Nothing blinks during a photo or gentle motion.
  const eyes = hero.getObjectByName("Eyes");
  const otherEyes = partner.getObjectByName("Eyes");
  const mouth = hero.getObjectByName("Open smile");
  sim.toolSwing = 0;
  sim.elapsed = 4.15 - 0.32 + 0.0725;
  view.render(sim);
  assert.ok(eyes.scale.y < 0.1 && otherEyes.scale.y > 0.7);
  view.reducedMotion = true;
  view.render(sim);
  assert.ok(eyes.scale.y > 0.7);
  view.reducedMotion = false;
  sim.elapsed = 5;
  sim.toolSwing = 0.45;
  view.render(sim);
  assert.ok(eyes.scale.y < 0.9 && !mouth.visible);
  sim.toolSwing = 0;
  sim.dialogue = { speaker:"John", text:"Milk is ready!" };
  view.render(sim);
  assert.ok(mouth.visible && !partner.getObjectByName("Open smile").visible);
  sim.dismissDialogue();
  sim.celebrationTime = 1.2;
  view.render(sim);
  assert.ok(mouth.visible && partner.getObjectByName("Open smile").visible);
  sim.celebrationTime = 0;
  sim.phase = "tree_finale";
  sim.finaleSeconds = 8*ChristmasGame.BEAT;
  view.render(sim);
  assert.ok(mouth.visible && eyes.scale.y > 1 && view.heroPortrait.head.rotation.x < 0);
  sim.phase = "explore";

  // 67. Cast through the visible meshes, not just the projected head centers.
  // An eyebrow, hat rim or raised mitten must never hide an eye in the portrait.
  const { Raycaster, Vector3 } = await import("three");
  sim.setPhotoMode(true);
  const worldPose = [sim.x,sim.z,sim.brotherPose.x,sim.brotherPose.z];
  for (const hat of ["beanie","santa","pikachu_ears","diamond_helmet"]) {
    sim.heroHat = hat;
    for (const [w,h] of [[375,667],[844,390],[1280,800]]) {
      view.resize(w,h);
      view.render(sim);
      view.camera.updateMatrixWorld();
      view.scene.updateMatrixWorld();
      const solids = [];
      for (const actor of [hero,partner]) {
        actor.traverseVisible(obj => { if (obj.isMesh && !obj.material.transparent) solids.push(obj); });
      }
      for (const actor of [hero,partner]) {
        const head = actor.getObjectByName("Head");
        for (const side of [-1,1]) {
          const eye = head.localToWorld(new Vector3(side*0.113,0,0.30));
          const ndc = eye.clone().project(view.camera);
          assert.ok(Math.abs(ndc.x)<0.9 && Math.abs(ndc.y)<0.8 && Math.abs(ndc.z)<1);
          const ray = new Raycaster();
          ray.setFromCamera(ndc,view.camera);
          assert.equal(ray.intersectObjects(solids,false)[0]?.object,head.getObjectByName("Eyes"),
            hat+" must leave the eye visible at "+w+"x"+h);
        }
      }
    }
  }
  assert.deepEqual([sim.x,sim.z,sim.brotherPose.x,sim.brotherPose.z],worldPose);

  // 68. Photo orbit and zoom preserve the pose, then restore gameplay tools.
  assert.ok(!view.johnShovelTool.visible && !view.brotherLauncher.visible);
  const last = view.camera.position.clone();
  sim.step(0.016,{turnDelta:0.47});
  view.render(sim);
  assert.ok(last.distanceTo(view.camera.position)>0.2);
  const normal = view.getStats().cameraDistanceFromHero;
  view.cycleCameraPreset();
  view.render(sim);
  assert.ok(view.getStats().cameraDistanceFromHero>normal);
  sim.setPhotoMode(false);
  view.render(sim);
  assert.ok(view.johnShovelTool.visible && view.brotherLauncher.visible);
  assert.equal(view.heroLeftArm.rotation.z,0);
  assert.equal(view.brotherRightArm.rotation.z,0);
  view.dispose();
}

// 69. Each companion responds to its own interaction and returns to idle.
{
  const sim = new ChristmasFpsSimulation();
  const view = new ChristmasRenderer3D(null);
  sim.enterVillage();
  sim.puppyUnlocked = true;
  view.render(sim);
  const puppy = view.puppyRig, saber = view.saberRig;
  const deer = view.sculptedCharacters.get("rudolph");
  assert.ok(!puppy.tongue.visible && !deer.deer.smile.visible && deer.eyeGroup.visible);
  assert.ok([puppy,saber].every(rig=>rig.headGroup.getObjectByName("Cheek fur")));
  const brow = saber.brows[0].rotation.z;
  const whisker = saber.whiskers[0].rotation.z;
  const ear = deer.deer.ears[0].rotation.z;
  sim.puppyCheerTimer = 1;
  sim.saberPetTimer = 1;
  sim.rudolphCarrotCheerTimer = 4;
  sim.elapsed = 0.5;
  view.render(sim);
  assert.ok(puppy.tongue.visible && puppy.happyEyesGroup.visible);
  assert.ok(saber.brows[0].rotation.z!==brow && saber.whiskers[0].rotation.z!==whisker);
  assert.ok(deer.deer.head.rotation.x>0.6 && deer.deer.ears[0].rotation.z!==ear);
  assert.ok(deer.deer.smile.visible && !deer.eyeGroup.visible);
  sim.saberRoarTimer = 1;
  view.render(sim);
  assert.ok(saber.brows[0].rotation.z<brow && saber.eyeGroup.visible);
  sim.puppyCheerTimer = sim.rudolphCarrotCheerTimer = sim.saberPetTimer = sim.saberRoarTimer = 0;
  view.render(sim);
  assert.ok(!puppy.tongue.visible && !deer.deer.smile.visible && deer.eyeGroup.visible);
  assert.equal(saber.brows[0].rotation.z,brow);

  // 70. Curtain edges fade away. Gentle motion freezes the folds and weather still changes.
  const lights = view.lights.mesh;
  const {position,color} = lights.geometry.attributes;
  assert.equal(color.itemSize,4);
  const middle = position.count/4-3;
  assert.equal(color.getW(middle),0);
  assert.ok(color.getW(middle+2)>0.5);
  assert.equal(color.getW(middle+5),0);
  const height = position.getY(middle);
  sim.elapsed += 1;
  view.render(sim);
  assert.notEqual(position.getY(middle),height);
  view.reducedMotion = true;
  view.render(sim);
  const frozen = position.getY(middle);
  const green = color.getY(middle+2);
  sim.elapsed += 1;
  view.setSkyTheme("rainbow_blizzard");
  view.render(sim);
  assert.notEqual(color.getY(middle+2),green);
  assert.equal(position.getY(middle),frozen);
  view.setSkyTheme("sunny_day");
  assert.ok(!lights.visible);
  view.setSkyTheme("starlight");
  view.render(sim);
  assert.ok(lights.visible);
  assert.equal(color.getY(middle+2),green);

  // 71. Low quality drops the distant ridge and second curtain. Keep the arena route clear.
  const highCount = lights.geometry.drawRange.count;
  const { Matrix4 } = await import("three");
  const m = new Matrix4();
  let treeCount = 0;
  for (const batch of view.ridge.children) {
    for (let i=0;i<batch.count;i++) {
      batch.getMatrixAt(i,m);
      const [x,y,z] = m.elements.slice(12,15);
      assert.ok(Number.isFinite(y) && Math.hypot(x,z)>VILLAGE_RADIUS);
      assert.ok(z>=0 || Math.abs(x)>=21);
      treeCount++;
    }
  }
  assert.ok(treeCount>=80);
  assert.ok(view.atmosphere.pines.every(tree=>tree.children.length===1));
  assert.ok(view.cottages.every((c,i)=>c.getObjectByName("Snowy eaves and shutters") &&
    c.children.filter(child=>child.material===view.cottageWindows[i]).length===3));
  view.setQuality("low");
  view.render(sim);
  assert.ok(!view.ridge.visible);
  assert.equal(lights.geometry.drawRange.count,highCount/2);
  view.setQuality("high");
  view.render(sim);
  assert.ok(view.ridge.visible);
  assert.equal(lights.geometry.drawRange.count,highCount);
  view.dispose();
}

// 72. Both mittens touch at the same point in the gesture at every camera azimuth.
{
  const { Vector3 } = await import("three");
  const sim = new ChristmasFpsSimulation();
  const view = new ChristmasRenderer3D(null);
  sim.enterVillage();
  sim.setCoopMode(true);
  sim.setPhotoMode(true);
  const a = view.activeHeroGroup, b = view.brotherGroup;
  const players = () => [sim.x,sim.z,sim.brotherPose.x,sim.brotherPose.z,sim.snowballs.length];
  const before = players();
  const gap = () => {
    const mitten = arm => arm.children.find(c=>c.geometry?.type==="SphereGeometry")
      .getWorldPosition(new Vector3());
    return mitten(view.heroLeftArm).distanceTo(mitten(view.brotherRightArm));
  };
  view.poses.cycle(sim);
  assert.equal(view.poses.label,"High five");
  sim.elapsed += 0.8;
  for (const yaw of [-2.4,0,1.2,2.74]) {
    sim.yaw = yaw;
    view.render(sim);
    assert.ok(gap()>0.18 && gap()<0.23,"Mitten separation "+gap());
  }

  // 73. A hug closes the gap, then the finale returns to the star on beat 22.
  view.poses.cycle(sim);
  assert.equal(view.poses.label,"Hug");
  sim.elapsed += 1;
  view.render(sim);
  assert.ok(a.position.distanceTo(b.position)<0.8);
  assert.ok(view.heroRightArm.position.z<0 && view.brotherLeftArm.position.z>0);
  sim.setPhotoMode(false);
  sim.phase = "tree_finale";
  sim.finaleSeconds = ChristmasGame.BEAT*19;
  view.render(sim);
  assert.ok(a.position.distanceTo(b.position)<0.8);
  sim.finaleSeconds = ChristmasGame.BEAT*22;
  view.render(sim);
  assert.equal(a.position.distanceTo(b.position),1.9);
  assert.equal(view.brotherLeftArm.position.z,0);

  // 74. A single reusable ball travels both directions, fits the portrait and never enters gameplay.
  sim.phase = "explore";
  sim.setPhotoMode(true);
  sim.yaw = 0;
  for (let i=0;i<3;i++) view.poses.cycle(sim);
  assert.equal(view.poses.label,"Snowball");
  const start = sim.elapsed;
  const ball = view.poses.ball;
  const at = t => {
    sim.elapsed = start+t;
    view.render(sim);
    view.camera.updateMatrixWorld();
    const ndc = ball.position.clone().project(view.camera);
    assert.ok(ball.visible && Math.abs(ndc.x)<1 && Math.abs(ndc.y)<1);
    return ball.position.clone();
  };
  for (const [w,h] of [[375,667],[1280,720],[844,390]]) {
    view.resize(w,h);
    const left = at(0), peak = at(0.9), right = at(1.56);
    assert.ok(peak.y>left.y+0.6 && peak.x>left.x && peak.x<right.x);
    assert.ok(at(3.12).distanceTo(left)<1e-6);
    for (let i=0;i<60;i++) at(i*3.12/60);
  }
  assert.deepEqual(players(),before);

  // 75. Dance temporarily overrides the pose, gentle motion holds it, exit restores tools.
  sim.emoteTimer = 1;
  view.poses.cycle(sim);
  view.render(sim);
  assert.equal(view.poses.label,"Snowball");
  assert.ok(!ball.visible);
  sim.emoteTimer = 0;
  view.reducedMotion = true;
  assert.ok(at(0).distanceTo(at(0.9))<1e-6);
  sim.setPhotoMode(false);
  view.render(sim);
  assert.ok(view.johnShovelTool.visible && view.brotherLauncher.visible && !ball.visible);
  assert.equal(view.poses.label,"Wave");
  assert.deepEqual(players(),before);

  // 76. A quest clap never pulls a distant partner across the map or interrupts a tool swing.
  view.reducedMotion = false;
  sim.celebrationTime = 1;
  sim.brotherPose.z = sim.z;
  sim.brotherPose.x = sim.x+8;
  view.render(sim);
  assert.ok(a.position.distanceTo(b.position)>=8 && view.johnShovelTool.visible);
  sim.brotherPose.x = sim.x+2;
  view.render(sim);
  assert.ok(gap()<0.23 && !view.johnShovelTool.visible);
  assert.equal(sim.brotherPose.x,sim.x+2);
  sim.toolSwing = 0.4;
  view.render(sim);
  assert.ok(a.position.distanceTo(b.position)>=2 && view.johnShovelTool.visible);
  view.dispose();
}

// 77. Sun and moon follow the painted discs even far from the village center.
{
  const sim = new ChristmasFpsSimulation();
  const view = new ChristmasRenderer3D(null);
  sim.enterVillage();
  const key = view.moonLight;
  const { shadow } = key;
  const direction = () => key.position.clone().sub(key.target.position).normalize();
  for (const [sky,u,v] of [["sunny_day",380/512,74/256],["starlight",240/1024,128/512]]) {
    view.setSkyTheme(sky);
    sim.x = 31;
    sim.z = -27;
    view.render(sim);
    assert.ok(view.skyMesh.position.equals(view.camera.position));
    const light = key.position.clone().set(-Math.cos(2*Math.PI*u)*Math.sin(Math.PI*v),
      Math.cos(Math.PI*v),Math.sin(2*Math.PI*u)*Math.sin(Math.PI*v));
    assert.ok(light.applyQuaternion(view.skyMesh.quaternion).distanceTo(direction())<1e-6);
  }

  // 78. Both players stay in the moving light frustum. A sub-texel movement leaves the grid fixed.
  sim.setCoopMode(true);
  for (const [x,z] of [[0,0],[-32,-21],[40,8],[0,-96]]) {
    sim.x = x;
    sim.z = z;
    sim.brotherPose.x = x+5;
    sim.brotherPose.z = z-2;
    view.render(sim);
    view.scene.updateMatrixWorld(true);
    shadow.updateMatrices(key);
    assert.ok(Math.abs(key.target.position.x-x-2.5)<0.05 && Math.abs(key.target.position.z-z+1)<0.05);
    for (const actor of [view.activeHeroGroup,view.brotherGroup]) {
      const ndc = actor.position.clone().project(shadow.camera);
      assert.ok(Math.max(Math.abs(ndc.x),Math.abs(ndc.y),Math.abs(ndc.z))<0.9);
    }
    const texel = (shadow.camera.right-shadow.camera.left)/shadow.mapSize.x;
    for (const axis of [view.village.across,view.village.up]) {
      const coord = key.target.position.dot(axis)/texel;
      assert.ok(Math.abs(coord-Math.round(coord))<1e-6);
    }
  }
  const target = key.target.position.clone();
  sim.x += 0.00001;
  view.render(sim);
  assert.ok(target.distanceTo(key.target.position)<0.00001);
  for (const limb of [view.heroLeftArm,view.heroRightArm,view.brotherLeftArm,view.brotherRightLeg]) {
    assert.ok(limb.children.some(child=>child.castShadow));
  }

  // 79. Twelve lanterns share two lights. Power, weather and photo fill change their output.
  sim.setCoopMode(false);
  const { lamps, local } = view.village;
  assert.equal(lamps.length,12);
  assert.equal(local.length,2);
  sim.x = -20.24;
  sim.z = -13;
  view.render(sim);
  assert.ok(local[0].position.distanceTo(lamps[0].position)<1e-6);
  const dim = local[0].intensity;
  sim.ornamentsCollected.add("ornament_bell");
  view.render(sim);
  const lit = local[0].intensity;
  assert.ok(lit>dim && dim>0);
  view.setSkyTheme("sunny_day");
  view.render(sim);
  assert.ok(local[0].intensity<lit);
  view.setSkyTheme("starlight");
  sim.setPhotoMode(true);
  view.render(sim);
  const fill = local[1].position.clone();
  assert.ok(local[1].intensity>0 && local[1].color.getHex()===0xffdfb8);
  sim.yaw += 0.7;
  view.render(sim);
  assert.ok(fill.distanceTo(local[1].position)>0.5);
  sim.setPhotoMode(false);
  view.render(sim);
  assert.equal(local[1].color.getHex(),0xffb55c);

  // 80. Snow has separate height and roughness channels with a cheaper fallback at each tier.
  const {snow,plaza} = view.materials;
  const grain = snow.bumpMap;
  assert.ok(grain && grain===snow.roughnessMap && grain.generateMipmaps);
  assert.ok(snow.envMap && snow.envMap===plaza.envMap);
  const bytes = grain.image.data;
  let crystals = 0;
  for (let i=0;i<bytes.length;i+=4) if (bytes[i+1]<90) crystals++;
  assert.ok(crystals>900 && crystals<2100);
  const night = snow.envMapIntensity;
  view.setSkyTheme("sunny_day");
  assert.ok(snow.envMapIntensity<night);
  view.setQuality("medium");
  view.render(sim);
  assert.equal(shadow.mapSize.x,1024);
  assert.ok(key.castShadow && snow.bumpMap===null && snow.roughnessMap===grain);
  view.setQuality("low");
  view.render(sim);
  assert.ok(!key.castShadow && !snow.roughnessMap && !snow.envMap && !plaza.envMap);
  assert.ok(local.every(l=>!l.visible) && lamps.every(l=>l.pool.opacity>0));
  view.setQuality("high");
  view.render(sim);
  assert.ok(key.castShadow && shadow.mapSize.x===2048 && local.every(l=>l.visible));
  assert.ok(snow.envMap && snow.bumpMap===grain);
  let releases = 0;
  grain.addEventListener("dispose",()=>releases++);
  view.dispose();
  assert.equal(releases,1);
}

// 81. After a brief slowdown, shadows recover without waiting for a full quality upgrade.
{
  const view = new ChristmasRenderer3D(null);
  view.renderer = { shadowMap:{ enabled:true }, setPixelRatio(){} };
  const frames = (count,seconds) => { for (let i=0;i<count;i++) view.recordFrame(seconds); };
  frames(90,0.045);
  assert.ok(view.quality.level==="medium" && !view.shadowsEnabled);
  frames(12,0.016);
  assert.ok(!view.shadowsEnabled);
  frames(34,0.016);
  assert.ok(view.quality.level==="medium" && view.shadowsEnabled);
  view.setQuality("low");
  frames(120,0.016);
  assert.ok(!view.shadowsEnabled);
  view.dispose();
}

// 82. A distance-based stride keeps the support boot planted at different frame rates.
{
  const { Vector3 } = await import("three");
  const sim = new ChristmasFpsSimulation();
  const view = new ChristmasRenderer3D(null);
  sim.enterVillage();
  sim.setCoopMode(true);
  sim.yaw = Math.PI;
  const left = view.heroLeftLeg, right = view.heroRightLeg;
  const ankle = leg => leg.ankle.getWorldPosition(new Vector3());
  const run = frames => {
    sim.elapsed = 0;
    sim.x = sim.z = 0;
    sim.brotherPose.x = 2;
    sim.brotherPose.z = 0;
    view.render(sim);
    for (let i=1;i<=frames;i++) {
      sim.elapsed = i*0.2/frames;
      sim.z = sim.elapsed*11.8;
      view.render(sim);
      const heel = Math.min(ankle(left).y,ankle(right).y);
      assert.ok(Math.abs(heel-0.244)<1e-5,"Support foot height "+heel);
    }
    return ankle(right);
  };
  const low = run(6);
  assert.ok(view.activeHeroGroup.rotation.x>0.08);
  assert.ok(right.knee.rotation.x>0.6 && right.ankle.getObjectByName("Fleece boot"));
  assert.equal(view.brotherLeftLeg.knee.rotation.x,0);
  assert.ok(ankle(left).z>ankle(right).z && view.heroLeftArm.rotation.x>0);
  // A new renderer normally starts with a new session. Restart this one in place.
  const high = run(12);
  assert.ok(low.distanceTo(high)<1e-5);

  // 83. A fast snow stop kicks up powder once and settles, including on repeated draws.
  const before = view.shockwaves.length;
  sim.elapsed += 1/60;
  view.render(sim);
  assert.ok(view.activeHeroGroup.rotation.x<0);
  assert.equal(view.shockwaves.length,before+1);
  view.render(sim);
  for (let i=0;i<28;i++) {
    sim.elapsed += 1/60;
    view.render(sim);
  }
  assert.equal(view.shockwaves.length,before+1);
  assert.ok(Math.abs(left.knee.rotation.x)<1e-6 && Math.abs(right.knee.rotation.x)<1e-6);
  assert.ok(ankle(left).distanceTo(ankle(right))<0.37);
  sim.x = 31;
  sim.elapsed += 0.016;
  view.render(sim);
  assert.equal(view.activeHeroGroup.rotation.x,0);
  view.dispose();
}

// 84. Either brother can tuck, extend and land while his ground shadow stays down.
{
  const sim = new ChristmasFpsSimulation();
  const view = new ChristmasRenderer3D(null);
  sim.enterVillage();
  sim.setCoopMode(true);
  sim.x = sim.z = 0;
  sim.brotherPose.x = 2;
  sim.brotherPose.z = 0;
  view.render(sim);
  for (const partner of [false,true]) {
    const leg = partner ? view.brotherLeftLeg : view.heroLeftLeg;
    const other = partner ? view.heroLeftLeg : view.brotherLeftLeg;
    const body = partner ? view.brotherGroup : view.activeHeroGroup;
    const shadow = view.strides[Number(partner)].rig.shadow;
    const jump = (height,velocity) => {
      sim[partner ? "p2JumpY" : "jumpY"] = height;
      sim[partner ? "p2JumpVy" : "jumpVy"] = velocity;
      sim.elapsed += 0.04;
      view.render(sim);
    };
    const opacity = shadow.material.opacity;
    const ground = shadow.position.y;
    jump(2,9);
    const tuck = leg.knee.rotation.x;
    assert.ok(tuck>1 && other.knee.rotation.x===0 && body.rotation.x<0);
    assert.ok(shadow.material.opacity<opacity && shadow.position.y===ground);
    jump(1.3,-7);
    assert.ok(leg.knee.rotation.x<tuck && body.rotation.x>0);
    const count = view.shockwaves.length;
    jump(0,0);
    assert.ok(leg.knee.rotation.x>1 && shadow.material.opacity===opacity);
    assert.equal(view.shockwaves.length,count+1);
    for (let i=0;i<7;i++) jump(0,0);
    assert.equal(leg.knee.rotation.x,0);
  }

  // 85. Gliding leaves a narrow skate mark. Gentle motion reduces banking and arm lift.
  sim.x = -14.5;
  sim.z = 23;
  sim.yaw = Math.PI;
  sim.elapsed += 0.02;
  view.render(sim);
  for (let i=0;i<10;i++) {
    sim.step(0.025,{forward:1});
    view.render(sim);
  }
  assert.ok(sim.isSkating && view.footprints.some(fp=>fp.mesh.scale.x<0.05));
  const speed = sim.skateVz;
  sim.step(0.025,{});
  view.render(sim);
  assert.ok(sim.skateVz>0 && sim.skateVz<speed);
  const lift = Math.abs(view.heroLeftArm.rotation.z);
  assert.ok(lift>0.85);
  view.reducedMotion = true;
  view.render(sim);
  assert.ok(Math.abs(view.heroLeftArm.rotation.z)<lift/2);
  view.reducedMotion = false;

  // 86. Crouch on the chute, extend at the lip and use the actual launch physics.
  sim.startIceSlide();
  const advance = progress => {
    for (let n=0;n<125 && sim.iceSlideProgress<progress;n++) {
      sim.step(0.02,{});
      view.render(sim);
    }
  };
  advance(0.55);
  assert.ok(view.heroLeftLeg.knee.rotation.x>1.4 && view.activeHeroGroup.rotation.x>0.4);
  assert.ok(!view.johnShovelTool.visible && !view.lukeLauncherTool.visible);
  advance(0.97);
  assert.ok(view.activeHeroGroup.rotation.x<0 && view.heroLeftLeg.knee.rotation.x<0.6);
  advance(1);
  assert.ok(sim.phase==="explore" && sim.jumpVy>12 && sim.jumpY>1.5);
  assert.ok(view.johnShovelTool.visible && view.heroLeftLeg.knee.rotation.x>1);

  // 87. Staged poses and tandem riding clear the entire running rig.
  sim.setPhotoMode(true);
  view.render(sim);
  for (const leg of [view.heroLeftLeg,view.heroRightLeg,view.brotherLeftLeg,view.brotherRightLeg]) {
    assert.equal(leg.knee.rotation.x,0);
    assert.equal(leg.ankle.rotation.x,0);
  }
  sim.setPhotoMode(false);
  sim.saberRideActive = true;
  view.render(sim);
  assert.equal(view.heroLeftLeg.rotation.x,-0.35);
  assert.ok(view.strides.every(s=>!s.rig.shadow.visible));
  view.dispose();
}

// 88. Each boot makes one contact per stride, independent of redraws and frame rate.
{
  const sim = new ChristmasFpsSimulation();
  const view = new ChristmasRenderer3D(null);
  sim.enterVillage();
  sim.setCoopMode(true);
  sim.yaw = sim.brotherPose.yaw = Math.PI;
  const advance = (dt,dz=0,other=0) => {
    sim.elapsed += dt;
    sim.z += dz;
    sim.brotherPose.z += other;
    view.render(sim);
    return view.movementSounds.slice();
  };
  for (const hz of [30,60]) {
    sim.elapsed = 0;
    sim.x = -1;
    sim.brotherPose.x = 1;
    sim.z = sim.brotherPose.z = -27;
    assert.deepEqual(advance(0),[]);
    const feet = [[],[]];
    for (let i=0;i<hz;i++) {
      for (const cue of advance(1/hz,12/hz,8/hz)) {
        assert.equal(cue.surface,"snow");
        assert.equal(cue.kind,"step");
        feet[cue.actor].push(cue.foot);
        const lift = Math.cos(view.strides[cue.actor].phase);
        assert.ok(cue.foot==="left" ? lift<=0 : lift>=0);
      }
      assert.deepEqual(advance(0),[]);
    }
    assert.deepEqual(feet,[["left","right","left","right"],["left","right","left"]]);
    assert.deepEqual(advance(1/hz).map(c=>c.kind),["brake"]);
    assert.deepEqual(advance(1/hz),[]);
  }

  // 89. Warps are silent. Each player samples the ground under their own boots.
  sim.z = 0;
  sim.brotherPose.z = -50;
  assert.deepEqual(advance(0.02),[]);
  const contacts = [];
  for (let i=0;i<10;i++) contacts.push(...advance(0.02,0.2,0.2));
  assert.deepEqual(contacts.map(c=>[c.actor,c.surface]),[[0,"stone"],[1,"wood"]]);
  sim.brotherPose.x = 26;
  sim.brotherPose.z = 32;
  view.reducedMotion = true;
  advance(0.02);
  sim.p2JumpY = 1;
  sim.p2JumpVy = -12;
  assert.deepEqual(advance(0.02),[]);
  sim.p2JumpY = sim.p2JumpVy = 0;
  const landing = advance(0.02);
  assert.deepEqual(landing.map(c=>[c.actor,c.kind,c.surface]),[[1,"land","ice"]]);
  assert.ok(landing[0].strength>0.8);
  assert.deepEqual(advance(0),[]);

  // 90. Rink momentum and the slide produce a glide until takeoff, then one landing.
  sim.x = -14.5;
  sim.z = 23;
  advance(0.02);
  const tick = input => {
    sim.step(0.025,input);
    view.render(sim);
    return view.movementSounds.find(c=>c.actor===0);
  };
  for (let i=0;i<10;i++) tick({forward:1});
  assert.equal(tick({})?.kind,"skate");
  sim.startIceSlide();
  const slide = [];
  let air = 0, lands = 0;
  for (let i=0;i<175;i++) {
    const cue = tick({});
    if (sim.phase==="ice_slide") {
      if (cue) {
        assert.equal(cue.kind,"slide");
        slide.push(cue.strength);
      }
    } else if (sim.jumpY>0) {
      air++;
      assert.equal(cue,undefined);
    } else if (cue) {
      assert.equal(cue.kind,"land");
      lands++;
    }
  }
  assert.ok(slide.length>20 && Math.max(...slide)>Math.min(...slide) && air>10);
  assert.equal(lands,1);
  for (let i=0;i<20;i++) tick({forward:1});
  assert.ok(!sim.drainSounds().some(c=>c.kind==="step"));
  view.dispose();
}

// 91. Two positional channels share cached, distinct floor samples.
{
  const {clock,starts} = makeAudioClock();
  globalThis.window = {AudioContext:function(){return clock;}};
  const audio = new ChristmasGame.HolidayAudio();
  const sim = new ChristmasFpsSimulation();
  sim.enterVillage();
  sim.visitZone("ice_cavern");
  const ear = {x:0,y:1,z:0,forwardX:0,forwardZ:-1};
  const left = {actor:0,kind:"step",foot:"left",surface:"snow",strength:0.7,
    position:{x:-3,y:0,z:0,local:true,range:14}};
  const right = {...left,actor:1,position:{...left.position,x:3}};
  const play = (...cues) => audio.update(sim,ear,2,cues);
  try {
    audio.unlock();
    starts.length = 0;
    play(left,right);
    const [a,b] = audio.stage.voices;
    assert.ok(a.pan.pan.value<0 && b.pan.pan.value>0);
    assert.equal(starts[0].buffer,starts[1].buffer);
    assert.notEqual(starts[0].rate,starts[1].rate);
    for (const surface of ["wood","stone","ice"]) play({...left,surface});
    const samples = starts.slice(1).map(s=>s.buffer.getChannelData(0));
    for (const data of samples) {
      assert.ok(data.every(Number.isFinite) && data.some(v=>Math.abs(v)>0.8));
      for (const other of samples) if (data!==other) assert.notDeepEqual(data,other);
    }
    assert.equal(audio.movement.cache.size,4);
    assert.equal(audio.stage.voices.length,2);

    // 92. Overlapping ice samples track speed, end in midair and obey mute.
    starts.length = 0;
    const skate = {...left,kind:"skate",surface:"ice",foot:"both"};
    for (let i=0;i<60;i++) {
      clock.currentTime = i/60;
      play({...skate,strength:0.2+i/75});
    }
    assert.ok(starts.length>=7 && starts.length<=10);
    assert.ok(starts.every(s=>!s.source.loop && s.buffer.duration===0.24));
    const last = starts.at(-1);
    assert.ok(last.rate>starts[0].rate && last.source.out.gain.value>starts[0].source.out.gain.value);
    play();
    assert.equal(last.source.out.gain.value,0);
    const count = starts.length;
    audio.muted = true;
    audio.syncMute();
    play(skate);
    audio.muted = false;
    audio.syncMute();
    for (const key of ["photoMode","jukeboxOpen","foosballOpen"]) {
      sim[key] = true;
      play(left);
      sim[key] = false;
    }
    assert.equal(starts.length,count);
    play(skate,right);
    assert.equal(starts.length,count+2);

    // 93. Story cues can reclaim both channels and expire normally.
    const story = {...left.position,important:true};
    audio.stage.route(story);
    audio.stage.route(story);
    play(left,right);
    assert.equal(starts.length,count+2);
    assert.ok(audio.stage.voices.every(v=>v.source.important));
    clock.currentTime += 3;
    play();
    assert.equal(audio.stage.voices.length,0);
  } finally {
    audio.dispose();
    delete globalThis.window;
  }
  assert.equal(audio.movement.cache.size,0);
}

// 94. John's Painting House #2026: hinged pop-up flap, clock chime, mailbox/trash eggs, John rooftop snowballs & Luke bakery bread!
{
  const sim = new ChristmasFpsSimulation();
  const renderer = new ChristmasRenderer3D(null);
  sim.enterVillage();
  sim.visitJohnPaintingHouse();
  assert.equal(sim.currentZone, "john_painting_house");
  assert.ok(sim.discoveredZones.has("john_painting_house"));

  renderer.render(sim);
  const stats = renderer.getStats();
  assert.equal(stats.hasJohnPaintingHouse, true, "John's Painting House 3D diorama must be built");
  assert.equal(stats.johnHouseGalleryCount, 3, "All 3 sanitized painting frames must be mounted in the gallery");
  assert.equal(stats.johnHouseFlapOpen, false, "Hinged front facade must start closed");

  // Open the hinged front facade & chime the red rooftop clock tower via E at the front door!
  sim.x = 20.0;
  sim.z = 16.4;
  sim.step(0.02, { interact: false });
  assert.ok(sim.interactPrompt && sim.interactPrompt.includes("Open John's Pop-Up House"));
  sim.step(0.02, { interact: true });
  assert.equal(sim.johnHouseOpened, true);
  assert.equal(sim.johnHouseClockRung, true);
  for (let i = 0; i < 20; i += 1) {
    sim.step(0.05, {});
    renderer.render(sim);
  }
  assert.equal(renderer.getStats().johnHouseFlapOpen, true, "Front wall flap must swing wide open");

  // Mailbox #2026 postcard & ribbed gray trash can bounce!
  sim.x = 16.5;
  sim.z = 17.6;
  sim.step(0.02, { interact: false });
  assert.ok(sim.interactPrompt && sim.interactPrompt.includes("#2026"));
  sim.step(0.02, { interact: true });
  assert.equal(sim.johnHouseMailboxChecked, true);
  assert.ok(sim.dialogue && sim.dialogue.speaker.includes("2026"));

  sim.x = 23.6;
  sim.z = 17.6;
  sim.step(0.02, { interact: false });
  sim.step(0.02, { interact: true });
  assert.equal(sim.johnHouseTrashBounced, true);

  // John jumps onto the rooftop and throws a crisp rooftop snowball!
  sim.activeHero = "john";
  sim.x = 14.5;
  sim.z = 13.8;
  sim.step(0.02, { interact: false });
  assert.ok(sim.interactPrompt && sim.interactPrompt.includes("Jump onto John's House Roof"));
  sim.step(0.02, { interact: true });
  assert.equal(sim.johnOnHouseRoof, true);
  assert.equal(sim.johnHouseRoofClimbed, true);
  assert.ok(sim.bridgeY > 5.0, "John must stand elevated on the rooftop deck");
  sim.snowballs = [];
  sim.actionCooldown = 0;
  sim.step(0.02, { action: false });
  sim.step(0.02, { action: true });
  assert.equal(sim.johnHouseSnowballsThrown, 1, "John must throw rooftop snowball from top of house");
  assert.ok(sim.snowballs.length === 1 && sim.snowballs[0].y > 5.5, "Rooftop snowball must launch from elevated height");
  sim.hopOffJohnHouseRoof();
  assert.equal(sim.johnOnHouseRoof, false);

  // Luke enters the secret bakery, flips Closed -> OPEN, and bakes warm Holiday Bread!
  sim.activeHero = "john";
  sim.x = 22.1;
  sim.z = 12.2;
  sim.step(0.02, { interact: false });
  sim.step(0.02, { interact: true });
  assert.equal(sim.johnHouseBakeryOpen, true, "Bakery sign should flip OPEN");
  assert.equal(sim.johnHouseBreadBaked, 0, "Baking bread requires Luke (or 2P Co-op)");

  sim.swapHero();
  assert.equal(sim.activeHero, "luke");
  sim.speedBoostTimer = 0;
  sim.step(0.02, { interact: false });
  assert.ok(sim.interactPrompt && sim.interactPrompt.includes("Bake Holiday Bread"));
  sim.step(0.02, { interact: true });
  assert.equal(sim.johnHouseBreadBaked, 1, "Luke must bake warm Holiday Bread inside John's house");
  assert.ok(sim.speedBoostTimer >= 7.5, "Fresh baked bread must grant cozy speed boost");
  renderer.render(sim);
  assert.equal(renderer.getStats().johnHouseBakeryOpen, true, "3D bakery sign must flip to OPEN");

  const ks94 = buildKeepsakeSpec(sim.getSnapshot(), "John's Painted House!", true);
  assert.ok(ks94.highlightsLine.includes("John's House"));
  assert.ok(ks94.highlightsLine.includes("Baked Bread (1)"));
  assert.ok(ks94.highlightsLine.includes("Roof Snowballs (1)"));

  const saved94 = parseSaveData(serializeSaveData(sim.exportSave(false, true)));
  assert.ok(
    saved94 &&
      saved94.johnHouseOpened === true &&
      saved94.johnHouseBreadBaked === 1 &&
      saved94.johnHouseSnowballsThrown === 1 &&
      saved94.johnHouseRoofClimbed === true
  );
  const restored94 = new ChristmasFpsSimulation();
  restored94.applySave(saved94);
  assert.equal(restored94.johnHouseOpened, true);
  assert.equal(restored94.johnHouseBreadBaked, 1);
  assert.equal(restored94.johnHouseSnowballsThrown, 1);
  assert.equal(restored94.johnHouseRoofClimbed, true);
}

// Suite 95: Luke's Pink-Scarf Penguin Painting, 7-Penguin Zoo, Belly-Slide Dash, Fish Feed Spin, Snow-Targets & Parade Cameo
{
  const sim = new ChristmasFpsSimulation();
  const renderer = new ChristmasRenderer3D(null);
  sim.enterVillage();
  renderer.render(sim);

  const stats95 = renderer.getStats();
  assert.equal(stats95.hasLukePenguinZoo, true, "Luke's Penguin Zoo must be built in 3D");
  assert.equal(stats95.penguinZooCount, 7, "Penguin Zoo must include 7 sculpted penguins (Luke's star + 6 buddies)");
  assert.equal(stats95.hasLukePenguinEasel, true, "Teal art gallery easel displaying luke_penguin.jpg must exist");
  assert.equal(stats95.hasPenguinIgloo, true, "Mini teal-lit snow igloo nook must exist inside the zoo");

  // Wardrobe cycle must include "penguin_scarf"
  const seenHats = new Set([sim.heroHat]);
  for (let i = 0; i < 6; i += 1) {
    sim.cycleHeroHat();
    seenHats.add(sim.heroHat);
  }
  assert.equal(seenHats.has("penguin_scarf"), true, "Hero hat cycle must include penguin_scarf");

  // Visit Penguin Zoo & verify dialogue/sound/flag
  sim.drainSounds();
  sim.visitPenguinZoo();
  assert.equal(sim.penguinZooVisited, true);
  assert.ok(sim.drainSounds().some((s) => s.kind === "penguin_honk"), "Visiting zoo must emit penguin_honk");
  assert.ok(sim.dialogue && sim.dialogue.portrait === "img/luke_penguin.jpg");
  sim.dialogue = null;

  // Belly-slide dash boosts speed & increments count
  sim.triggerPenguinBellySlide();
  assert.equal(sim.penguinSlides, 1);
  assert.ok(sim.penguinSlideTimer > 2.5);
  assert.ok(sim.speedBoostTimer >= 3.5);
  assert.ok(sim.drainSounds().some((s) => s.kind === "penguin_honk"));

  // Fish feeding: John tosses fish & invites Luke; Luke completes synchronized spin feed
  sim.activeHero = "john";
  sim.drainSounds();
  assert.equal(sim.feedLukePenguins(), false, "John should prompt swapping to Luke for the synchronized spin");
  assert.equal(sim.penguinFishFed, 0);
  assert.ok(sim.drainSounds().some((s) => s.kind === "penguin_honk"));

  sim.swapHero();
  assert.equal(sim.activeHero, "luke");
  sim.drainSounds();
  assert.equal(sim.feedLukePenguins(), true, "Luke must feed all 7 zoo penguins and spin");
  assert.equal(sim.penguinFishFed, 1);
  assert.ok(sim.penguinCheerTimer > 3.0);
  assert.ok(sim.drainSounds().some((s) => s.kind === "penguin_honk"));

  // Snowball hit on first floating Penguin Zoo cheer snow-target (pz_target_1 at -18.5, 2.3, 32.5)
  sim.snowballs = [
    {
      x: -18.5,
      y: 2.3,
      z: 32.5,
      vx: 0,
      vy: 0,
      vz: 0,
      age: 0,
      owner: "john",
      kind: "snowball"
    }
  ];
  sim.step(0.02, {});
  assert.equal(sim.penguinTargetsHit, 1, "Snowball hitting pz_target_1 must increment penguinTargetsHit");
  assert.ok(sim.penguinTargetSpinTimers[0] > 1.0);

  // Grand Parade cameo renders cleanly
  sim.startChristmasParade();
  assert.equal(sim.phase, "parade");
  renderer.render(sim);
  assert.equal(renderer.getStats().paradeActive, true);
  sim.endChristmasParade();

  // Keepsake highlights & stickers
  const snap95 = sim.getSnapshot();
  const ks95 = buildKeepsakeSpec(snap95, "Luke's Penguin Zoo!", true);
  assert.ok(ks95.highlightsLine.includes("Penguin Zoo (7)"));
  assert.ok(ks95.highlightsLine.includes("Belly Slides (1)"));
  const stickers95 = collectAlbumStickers(snap95);
  assert.ok(stickers95.some((s) => s.name === "Luke's Pink-Scarf Penguin" && s.unlocked));
  assert.ok(stickers95.some((s) => s.name === "Penguin Zoo Keeper (7 Penguins)" && s.unlocked));

  // Save/restore persistence
  const saved95 = parseSaveData(serializeSaveData(sim.exportSave(false, true)));
  assert.ok(
    saved95 &&
      saved95.penguinZooVisited === true &&
      saved95.penguinFishFed === 1 &&
      saved95.penguinSlides === 1 &&
      saved95.penguinTargetsHit === 1
  );
  const restored95 = new ChristmasFpsSimulation();
  restored95.applySave(saved95);
  assert.equal(restored95.penguinZooVisited, true);
  assert.equal(restored95.penguinFishFed, 1);
  assert.equal(restored95.penguinSlides, 1);
  assert.equal(restored95.penguinTargetsHit, 1);
}

console.log("All Christmas Symphony tests passed (Milestones 1-30, suites 1-95).");
