import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const require = createRequire(import.meta.url);
const VanHelsingGame = require("../docs/van_helsing_game/app.js");

const {
  ACT_ORDER,
  ADS_CAMERA_TARGET,
  BUDAPEST_EXIT_POS,
  BUDAPEST_MIRROR_POS,
  CAMERA_PRESETS,
  CARRIAGE_EXIT_POS,
  CARRIAGE_NITRO_POS,
  CASTLE_COIL_POSITIONS,
  CASTLE_MURAL_POS,
  CASTLE_SPIRE_GATE_POS,
  CONFESSION_LINES,
  DIALOGUE_SCRIPTS,
  DYNAMIC_STRINGS,
  FPV_FOV_ADS,
  FPV_FOV_HUMAN,
  FPV_FOV_WOLF,
  MISSION_LINES,
  MUSIC_TRACKS,
  NARRATION_BEATS,
  PARIS_BELL_POS,
  PARIS_CRATE_SPAWNS,
  PARIS_GRAPPLE_ANCHORS,
  PROLOGUE_ESCAPE_POS,
  PROLOGUE_GRAPPLE_ANCHORS,
  SPEAKER_PORTRAITS,
  SPIRE_CURE_PEDESTAL_POS,
  STORYBOARD_FRAMES,
  UI_STRINGS,
  VATICAN_ALTAR_POS,
  VATICAN_CONFESSION_POS,
  VATICAN_DEPART_POS,
  VATICAN_GARGOYLE_POS,
  VILLAGE_ANNA_POS,
  VILLAGE_COACH_POS,
  VILLAGE_NORTH_GATE_POS,
  VAN_HELSING_MODEL_SLOTS,
  WALKABLE_SURFACES,
  WORLD_RELIC_PEDESTALS,
  WEAPON_RACKS,
  WINDMILL_EXIT_POS,
  WINDMILL_SWITCH_1_POS,
  WINDMILL_SWITCH_2_POS,
  VanHelsingAudio3D,
  VanHelsingModelLoader3D,
  VanHelsingRenderer3D,
  VanHelsingSimulation,
  VanHelsingSoundtrack3D,
  VanHelsingSpeech3D,
  computeDualViewCameraPose,
  computeMirrorReflectionZ,
  formatNarrationSpeech,
  getMusicTrackTitleKey,
  getTargetHitboxes,
  getVanHelsingVoiceProfile,
  getWalkableElevation,
  parseSaveData,
  resolveAntiClipCamera,
  resolveMusicTheme,
  resolveSpeakerPortrait,
  serializeSaveData
} = VanHelsingGame;

function aimAt3D(sim, tx, ty, tz) {
  const dx = tx - sim.x;
  const dz = tz - sim.z;
  const dy = ty - (sim.y + sim.eyeHeight);
  sim.yaw = Math.atan2(-dx, -dz);
  sim.pitch = Math.atan2(dy, Math.hypot(dx, dz));
}

function advanceAllDialogue(sim) {
  let guard = 0;
  while (sim.phase === "dialogue" && guard < 20) {
    sim.advanceDialogue();
    guard += 1;
  }
}

// Suite 1: Build sync and strict ASCII guard across bundle & TS sources
{
  execFileSync("node", [path.join(__dirname, "ts/build.mjs"), "--check"], { stdio: "pipe" });
  const appJs = fs.readFileSync(path.join(rootDir, "docs/van_helsing_game/app.js"), "utf8");
  for (let i = 0; i < appJs.length; i += 1) {
    assert.ok(appJs.charCodeAt(i) <= 127, `Non-ASCII byte in app.js at offset ${i}`);
  }
  const tsDir = path.join(__dirname, "ts");
  for (const file of fs.readdirSync(tsDir)) {
    if (!file.endsWith(".ts")) continue;
    const text = fs.readFileSync(path.join(tsDir, file), "utf8");
    for (let i = 0; i < text.length; i += 1) {
      assert.ok(text.charCodeAt(i) <= 127, `Non-ASCII byte in ${file} at offset ${i}`);
    }
  }
  const indexHtml = fs.readFileSync(path.join(rootDir, "docs/index.html"), "utf8");
  const cardMatches = [...indexHtml.matchAll(/<a class="card active" href="([^"]+)">/g)].map(
    (m) => m[1]
  );
  assert.ok(cardMatches.length >= 2, "docs/index.html should list multiple games");
  assert.equal(
    cardMatches[cardMatches.length - 1],
    "van_helsing_game/index.html",
    "Van Helsing game card must be at the end of docs/index.html"
  );
  console.log("PASS 1: Build sync, strict ASCII compliance, and docs/index.html last-card placement");
}

// Suite 2: Unified Dual-View Camera (1P <-> 3P), presets, ADS, visibility hysteresis & anti-clip
{
  const sim = new VanHelsingSimulation();
  sim.startNewGame();
  sim.advanceNarration();
  assert.equal(sim.phase, "explore");
  assert.equal(sim.viewMode, "tps");
  assert.equal(sim.viewBlend, 1);

  // 3P preset cycling
  assert.equal(sim.tpsPreset, "normal");
  assert.equal(sim.cycleTpsPreset(), "wide");
  assert.equal(sim.cycleTpsPreset(), "close");
  assert.equal(sim.cycleTpsPreset(), "normal");

  const tpsPose = computeDualViewCameraPose(sim);
  assert.equal(tpsPose.heroVisible, true, "3P hero must be visible");
  assert.equal(tpsPose.viewmodelVisible, false, "1P viewmodel must be hidden in pure 3P");
  assert.equal(tpsPose.fov, CAMERA_PRESETS.normal.fov);

  // Seamless toggle to 1P FPV (pokemon_fight_fps heritage) over 0.22s
  sim.step(0.02, { toggleView: true });
  assert.equal(sim.viewMode, "fpv");
  for (let i = 0; i < 8; i += 1) sim.step(0.04, {});
  assert.equal(sim.viewBlend, 0, "viewBlend should reach 0 (pure 1P)");
  const fpvPose = computeDualViewCameraPose(sim);
  assert.equal(fpvPose.heroVisible, false, "3P hero mesh must hide in 1P");
  assert.equal(fpvPose.viewmodelVisible, true, "1P 3D weapon viewmodel must be visible");
  assert.equal(fpvPose.fov, FPV_FOV_HUMAN);

  // Hold ADS in 1P -> FOV narrows to 54 & soft-lock tightens
  const hipCone = sim.softLockConeRad;
  for (let i = 0; i < 8; i += 1) sim.step(0.04, { ads: true });
  assert.equal(sim.adsBlend, 1);
  assert.ok(sim.softLockConeRad < hipCone, "ADS must narrow soft-lock cone");
  const fpvAdsPose = computeDualViewCameraPose(sim);
  assert.equal(fpvAdsPose.fov, FPV_FOV_ADS);

  // Toggle back to 3P while ADS -> pulls camera closer with FOV 54
  sim.toggleViewMode();
  for (let i = 0; i < 8; i += 1) sim.step(0.04, { ads: true });
  assert.equal(sim.viewBlend, 1);
  const tpsAdsPose = computeDualViewCameraPose(sim);
  assert.equal(tpsAdsPose.fov, ADS_CAMERA_TARGET.fov);
  assert.ok(tpsAdsPose.distanceFromHero < tpsPose.distanceFromHero, "3P ADS must pull closer");

  // Anti-clip against Notre-Dame NW pillar (minX=-9.4, maxX=-6.6, minZ=-7.4, maxZ=-4.6)
  const clipped = resolveAntiClipCamera("paris_notre_dame", -5.8, -6.0, -10.5, -6.0, 2.8, false);
  assert.equal(clipped.clipped, true, "Camera backing into Notre-Dame pillar must clamp");
  assert.ok(clipped.x > -7.2, "Clamped camera must stay clear of pillar interior");
  console.log("PASS 2: Dual-view 1P<->3P switch, presets, ADS, visibility hysteresis, and anti-clip");
}

// Suite 3: Vertical pitch clamping, elevated 3D soft-lock (Belfry Bell), and 1P edge warnings
{
  const sim = new VanHelsingSimulation();
  sim.startNewGame();
  sim.advanceNarration();

  // Pitch clamps to [-0.78, +0.92]
  for (let i = 0; i < 10; i += 1) sim.step(0.04, { pitchDelta: 0.4 });
  assert.ok(sim.pitch <= 0.921 && sim.pitch >= 0.91, "Pitch must clamp at +0.92 rad");
  for (let i = 0; i < 15; i += 1) sim.step(0.04, { pitchDelta: -0.4 });
  assert.ok(sim.pitch >= -0.781 && sim.pitch <= -0.77, "Pitch must clamp at -0.78 rad");

  // Aim up at elevated bronze bell (y=7.4) in BOTH 3P and 1P
  sim.x = 0;
  sim.z = -3.5;
  aimAt3D(sim, PARIS_BELL_POS.x, PARIS_BELL_POS.y, PARIS_BELL_POS.z);
  sim.step(0.02, {});
  advanceAllDialogue(sim);
  sim.step(0.02, {});
  assert.equal(sim.aimTargetId, "paris_belfry_bell", "3P vertical pitch should lock onto elevated Belfry Bell");

  sim.reducedMotion = true;
  sim.toggleViewMode();
  sim.step(0.02, {});
  assert.equal(sim.aimTargetId, "paris_belfry_bell", "1P vertical pitch should lock onto elevated Belfry Bell");

  // Edge danger warnings: active hazard ring underfoot + enemy boulder to the right
  sim.hazardRings.push({
    id: 901,
    zone: "paris_notre_dame",
    x: sim.x,
    z: sim.z,
    radius: 3.6,
    elapsed: 0.5,
    duration: 1.2,
    triggered: false
  });
  sim.enemyProjectiles.push({
    id: 902,
    zone: "paris_notre_dame",
    x: sim.x + 5.0,
    y: 1.4,
    z: sim.z,
    vx: -6,
    vy: 0,
    vz: 0,
    life: 1.0,
    damage: 14
  });
  sim.yaw = 0;
  sim.step(0.02, {});
  assert.ok(sim.edgeWarnings.underfoot > 0.4, "Hazard ring underfoot must trigger underfoot edge alert");
  assert.ok(sim.edgeWarnings.right > 0.3, "Boulder to player's right must trigger right edge alert");
  console.log("PASS 3: Vertical pitch clamping, 3D elevated soft-lock, and 1P 4-way edge alerts");
}

// Suite 4: Pre-scene gothic narration & full deterministic Act 0 Paris vs. Mr. Hyde
{
  const sim = new VanHelsingSimulation();
  sim.startNewGame();
  assert.equal(sim.phase, "narration");
  assert.equal(sim.activeNarrationId, "nar_act0_paris");
  assert.ok(sim.activeNarrationBeat.lines.length >= 3);

  sim.advanceNarration();
  assert.equal(sim.phase, "explore");

  // Advance toward belfry -> triggers Paris intro dialogue & engages Mr. Hyde
  sim.x = 0;
  sim.z = 7.2;
  sim.step(0.05, {});
  assert.equal(sim.stage, "defeat_hyde");
  assert.equal(sim.phase, "dialogue");
  advanceAllDialogue(sim);

  // Let Hyde land from belfry leap
  for (let i = 0; i < 20; i += 1) sim.step(0.05, {});
  const hyde = sim.findTarget("paris_mr_hyde");
  assert.ok(hyde && hyde.alive);
  assert.equal(hyde.y, 0, "Mr. Hyde should land on the rooftop arena");

  // Shoot Notre-Dame Bronze Bell overhead -> stuns Mr. Hyde for 3.5s
  sim.x = 0;
  sim.z = -3.0;
  aimAt3D(sim, PARIS_BELL_POS.x, PARIS_BELL_POS.y, PARIS_BELL_POS.z);
  sim.step(0.02, {});
  assert.equal(sim.aimTargetId, "paris_belfry_bell");
  sim.step(0.02, { fire: true });
  assert.equal(hyde.hydeState, "stunned", "Shooting Belfry Bell must stun Mr. Hyde");
  assert.ok(hyde.stunTimer > 3.0);

  // Defeat Mr. Hyde with ADS silver crits
  let sawEnraged = false;
  for (let shot = 0; shot < 20 && hyde.alive; shot += 1) {
    sim.x = hyde.x;
    sim.z = Math.min(14, hyde.z + 7.0);
    aimAt3D(sim, hyde.x, hyde.y + 1.65, hyde.z);
    for (let w = 0; w < 9; w += 1) sim.step(0.04, { ads: true });
    sim.step(0.02, { ads: true, fire: true });
    if (hyde.enraged) sawEnraged = true;
  }
  assert.equal(sawEnraged, true, "Mr. Hyde must enter enraged state below 50% HP");
  assert.equal(hyde.alive, false, "Mr. Hyde must be defeated");
  assert.ok(sim.unlockedWeapons.includes("tojo_blades"), "Defeating Hyde must unlock Tojo Blades");
  assert.ok(sim.essence >= 90, "Defeating Hyde must award Hunter Essence");

  // Finish Hyde defeat dialogue -> enters Vatican Sanctuary with pre-scene narration!
  assert.equal(sim.phase, "dialogue");
  advanceAllDialogue(sim);
  assert.equal(sim.zone, "vatican_sanctuary");
  assert.equal(sim.phase, "narration");
  assert.equal(sim.activeNarrationId, "nar_vatican");
  console.log("PASS 4: Pre-scene narration, Belfry Bell stun, Mr. Hyde enrage & defeat, and Vatican transition");
}

// Suite 5: Vatican Sanctuary Confession, Cardinal Mission, Secret Armory Loadout, Upgrades & Gargoyle Test
{
  const sim = new VanHelsingSimulation();
  sim.startNewGame();
  sim.advanceNarration();
  // Jump directly into Vatican after Act 0 clear
  sim.completedActs.push("act0_paris");
  sim.unlockedWeapons.push("tojo_blades");
  sim.essence = 90;
  sim.enterVaticanSanctuary(true);
  assert.equal(sim.phase, "narration");
  sim.advanceNarration();
  assert.equal(sim.stage, "vatican_confess");

  // Verify iron armory gate blocks walking south past z=2.8 before mission acceptance
  sim.x = 0;
  sim.z = 1.8;
  sim.yaw = Math.PI; // facing South (+Z)
  for (let i = 0; i < 20; i += 1) sim.step(0.05, { forward: 1 });
  assert.ok(sim.z < 2.6, "Closed Armory Gate must block passage before mission acceptance");

  // Altar requires confession first
  sim.x = VATICAN_ALTAR_POS.x;
  sim.z = VATICAN_ALTAR_POS.z + 1.0;
  sim.step(0.02, { interact: true });
  assert.equal(sim.phase, "explore", "Altar should prompt player to confess first");

  // Step 1: Confess in the Vatican Confessional Booth
  sim.x = VATICAN_CONFESSION_POS.x;
  sim.z = VATICAN_CONFESSION_POS.z;
  sim.step(0.02, { interact: true });
  assert.equal(sim.phase, "confession");
  // Test live EN -> ZH switch mid-confession!
  const enSpeaker = sim.activeConfessionLine.speaker;
  sim.toggleLocale();
  assert.notEqual(sim.activeConfessionLine.speaker, enSpeaker, "Confession dialogue must re-translate live");
  sim.toggleLocale();
  for (let i = 0; i < CONFESSION_LINES.length; i += 1) {
    sim.advanceConfession();
  }
  assert.equal(sim.phase, "explore");
  assert.equal(sim.confessed, true);
  assert.equal(sim.stage, "vatican_mission");

  // Step 2: Accept Transylvania mission from Cardinal Jinette at Sanctuary Altar
  sim.x = VATICAN_ALTAR_POS.x;
  sim.z = VATICAN_ALTAR_POS.z + 1.0;
  sim.step(0.02, { interact: true });
  assert.equal(sim.phase, "dialogue");
  advanceAllDialogue(sim);
  assert.equal(sim.missionAccepted, true);
  assert.equal(sim.armoryUnlocked, true);
  assert.equal(sim.stage, "vatican_armory");

  // Iron Armory Gate is now open! Walk south into Carl's Secret Armory
  sim.x = 0;
  sim.z = 1.8;
  sim.yaw = Math.PI;
  for (let i = 0; i < 30; i += 1) sim.step(0.05, { forward: 1 });
  assert.ok(sim.z > 5.0, "Open Armory Gate must allow descending into Carl's Secret Armory");
  advanceAllDialogue(sim); // Dismiss Carl welcome greeting if triggered

  // Step 3: Interact with Gas Crossbow rack -> open Secret Armory, claim weapon, set loadout & buy upgrades
  const cbRack = WEAPON_RACKS.find((r) => r.weaponId === "gas_crossbow");
  sim.x = cbRack.x - 1.2;
  sim.z = cbRack.z;
  sim.step(0.02, { interact: true });
  assert.equal(sim.phase, "armory");
  assert.equal(sim.armoryFocusWeapon, "gas_crossbow");
  assert.equal(sim.claimGasCrossbow(), true);
  assert.ok(sim.unlockedWeapons.includes("gas_crossbow"));
  assert.equal(sim.activeWeapon, "gas_crossbow");
  assert.equal(sim.stage, "vatican_test_dummy");

  // Configure loadout & test Q swap
  assert.equal(sim.setLoadoutSlot("secondary", "tojo_blades"), true);
  assert.equal(sim.buyUpgrade("silver_firepower"), true);
  assert.equal(sim.upgrades.silver_firepower, 2);
  assert.equal(sim.buyUpgrade("gadget_recharge"), true);
  assert.equal(sim.crossbowMaxDrum, 30, "Gadget Recharge Lv2 must raise drum from 24 to 30");
  sim.closeArmory();
  assert.equal(sim.phase, "explore");

  // Step 4: Test-fire Gas Crossbow & Tojo Blades on Stone Gargoyle target
  sim.x = 0;
  sim.z = 12.0;
  aimAt3D(sim, VATICAN_GARGOYLE_POS.x, VATICAN_GARGOYLE_POS.y, VATICAN_GARGOYLE_POS.z);
  sim.step(0.02, {});
  assert.equal(sim.aimTargetId, "vatican_gargoyle_dummy");
  sim.step(0.02, { fire: true });
  assert.equal(sim.dummyTested, true);
  assert.equal(sim.stage, "vatican_depart");

  // Swap to Tojo Blades and verify boomerang return cleave popup
  sim.swapPrimarySecondary();
  assert.equal(sim.activeWeapon, "tojo_blades");
  sim.fireCooldown = 0;
  sim.step(0.02, { fire: true });
  assert.ok(
    sim.floatingPopups.some((p) => p.text.includes("RETURN CLEAVE")),
    "Tojo Blades should emit boomerang return cleave popup"
  );

  // Step 5: Walk to Transylvania Departure Gate -> plays Act 1 narration -> enters Transylvania Village Hub!
  sim.x = VATICAN_DEPART_POS.x + 1.0;
  sim.z = VATICAN_DEPART_POS.z;
  sim.step(0.02, { interact: true });
  assert.equal(sim.phase, "narration");
  assert.equal(sim.activeNarrationId, "nar_act1_transylvania");
  sim.advanceNarration();
  assert.equal(sim.phase, "explore");
  assert.equal(sim.zone, "transylvania_hub");
  assert.equal(sim.currentAct, "act1_village");

  // Verify Free Roam & Replay Paris transitions
  sim.enterFreeRoamVatican();
  assert.equal(sim.phase, "explore");
  assert.equal(sim.zone, "vatican_sanctuary");
  sim.replayParisHyde();
  assert.equal(sim.zone, "paris_notre_dame");
  assert.equal(sim.phase, "narration");
  console.log("PASS 5: Vatican Confession, Mission Altar, Secret Armory Loadout, Upgrades, Gargoyle & Act 1 Departure");
}

// Suite 6: Complete EN/ZH localization dictionary audit
{
  const hasCjk = (s) => /[\u4e00-\u9fff]/.test(s);
  for (const [k, v] of Object.entries(UI_STRINGS)) {
    assert.ok(v.en.length > 0, `UI_STRINGS.${k}.en empty`);
    assert.ok(v.zh.length > 0 && hasCjk(v.zh), `UI_STRINGS.${k}.zh missing CJK`);
  }
  for (const [k, v] of Object.entries(DYNAMIC_STRINGS)) {
    assert.ok(v.en.length > 0, `DYNAMIC_STRINGS.${k}.en empty`);
    assert.ok(v.zh.length > 0 && hasCjk(v.zh), `DYNAMIC_STRINGS.${k}.zh missing CJK`);
  }
  for (const [id, beat] of Object.entries(NARRATION_BEATS)) {
    assert.ok(beat.stamp.en && hasCjk(beat.stamp.zh), `NARRATION_BEATS.${id}.stamp invalid`);
    assert.ok(beat.title.en && hasCjk(beat.title.zh), `NARRATION_BEATS.${id}.title invalid`);
    for (const line of beat.lines) {
      assert.ok(line.en && hasCjk(line.zh), `NARRATION_BEATS.${id} line missing EN/ZH`);
    }
  }
  for (const line of [...CONFESSION_LINES, ...MISSION_LINES, ...Object.values(DIALOGUE_SCRIPTS).flat()]) {
    assert.ok(line.speaker.en && hasCjk(line.speaker.zh), "Dialogue speaker missing EN/ZH");
    assert.ok(line.text.en && hasCjk(line.text.zh), "Dialogue text missing EN/ZH");
  }
  console.log("PASS 6: Complete EN/ZH localization audit across UI, dynamic HUD, narrations, confession & dialogues");
}

// Suite 7: Save/Load persistence round-trip & headless VanHelsingRenderer3D safety
{
  const sim = new VanHelsingSimulation();
  sim.startNewGame();
  sim.toggleViewMode();
  sim.cycleTpsPreset();
  sim.toggleLocale();
  sim.unlockedWeapons = ["revolvers", "tojo_blades", "gas_crossbow"];
  sim.primarySlot = "gas_crossbow";
  sim.secondarySlot = "tojo_blades";
  sim.activeWeapon = "gas_crossbow";
  sim.essence = 160;
  sim.confessed = true;
  sim.missionAccepted = true;
  sim.upgrades.silver_firepower = 3;

  const parsed = parseSaveData(serializeSaveData(sim.toSaveData()));
  assert.ok(parsed);
  assert.equal(parsed.viewMode, "fpv");
  assert.equal(parsed.tpsPreset, "wide");
  assert.equal(parsed.locale, "zh");
  assert.equal(parsed.primarySlot, "gas_crossbow");
  assert.equal(parsed.secondarySlot, "tojo_blades");
  assert.equal(parsed.confessed, true);
  assert.equal(parsed.missionAccepted, true);
  assert.equal(parsed.upgrades.silver_firepower, 3);
  assert.equal(parseSaveData("{broken"), null);
  assert.equal(parseSaveData(JSON.stringify({ version: 2 })), null);

  // Headless renderer safety across both zones & both views
  const renderer = new VanHelsingRenderer3D(null);
  assert.equal(renderer.webglAvailable, false);
  renderer.resize(1280, 720);
  renderer.render(sim, 0.016);
  assert.ok(renderer.lastCameraPose !== null);
  sim.enterVaticanSanctuary(false);
  renderer.render(sim, 0.016);
  assert.ok(renderer.lastCameraPose !== null);
  console.log("PASS 7: Save/Load persistence round-trip and headless Renderer3D safety");
}

// Suite 8: Paris Grapple Zip-Swing (airborne evade + FOV boost) & Destructible Supply Crates + 3D Debris
{
  const sim = new VanHelsingSimulation();
  assert.equal(PARIS_GRAPPLE_ANCHORS.length, 5);
  assert.equal(PARIS_CRATE_SPAWNS.length, 4);

  // Title screen live 3D orbit renders safely in headless mode
  const renderer = new VanHelsingRenderer3D(null);
  renderer.render(sim, 0.016);

  sim.startNewGame();
  sim.advanceNarration();
  sim.x = 0;
  sim.z = 9.0;
  sim.yaw = 0;
  sim.step(0.02, {});
  assert.ok(sim.activeGrappleAnchor !== null, "Player in Paris should detect forward Grapple Anchor");

  // Place an active Hyde leap-slam ring right under the player and grapple out!
  sim.ward = 70;
  sim.hazardRings.push({
    id: 999,
    zone: "paris_notre_dame",
    x: sim.x,
    z: sim.z,
    radius: 3.6,
    elapsed: 0.9,
    duration: 1.2,
    triggered: false
  });
  const basePose = computeDualViewCameraPose(sim);
  sim.step(0.02, { grapple: true });
  assert.equal(sim.grappleActive, true, "Pressing F must launch Grapple Swing");
  assert.ok(
    sim.floatingPopups.some((p) => p.text.includes("GRAPPLE EVADE")),
    "Grappling out of a Hyde slam ring must award GRAPPLE EVADE popup"
  );

  // Mid-air check: y rises > 1.5m & FOV boosts by +9 deg
  for (let i = 0; i < 6; i += 1) sim.step(0.04, {});
  assert.ok(sim.y > 1.5, "Van Helsing must arc through the air during Grapple Swing");
  const airPose = computeDualViewCameraPose(sim);
  assert.ok(airPose.fov > basePose.fov + 5, "Grapple Swing should widen camera FOV for speed feel");

  // Finish landing atop the elevated Paris Notre-Dame 3.1m gallery/dais!
  for (let i = 0; i < 15; i += 1) sim.step(0.04, {});
  assert.equal(sim.grappleActive, false, "Grapple Swing must land cleanly");
  assert.ok(sim.y >= 3.0, "V2 Paris grapple must land Van Helsing on the elevated 3.1m parapet/dais");
  assert.ok(sim.grapple.cooldown > 1.0, "Grapple must enter cooldown after landing");
  sim.y = 0;

  // Shoot destructible Supply Crate -> shatters for +18 Ward, +15 Essence & crate_break debris event
  const crate = sim.findTarget("paris_crate_1");
  assert.ok(crate && crate.alive);
  sim.ward = 60;
  const essenceBefore = sim.essence;
  sim.x = crate.x;
  sim.z = crate.z + 4.0;
  aimAt3D(sim, crate.x, crate.y, crate.z);
  sim.step(0.02, {});
  advanceAllDialogue(sim);
  sim.consumeEvents();
  for (let s = 0; s < 3 && crate.alive; s += 1) {
    aimAt3D(sim, crate.x, crate.y, crate.z);
    sim.fireCooldown = 0;
    sim.step(0.02, { fire: true });
  }
  assert.equal(crate.alive, false, "Supply Crate must shatter after taking 24 damage");
  assert.equal(sim.essence, essenceBefore + 15, "Breaking crate must grant +15 Essence");
  assert.ok(sim.ward >= 78, "Breaking crate must restore +18 Hunter Ward");
  const events = sim.consumeEvents();
  assert.ok(events.some((e) => e.kind === "crate_break"), "Crate break must emit debris SFX/VFX event");
  renderer.handleEvents(events);
  renderer.render(sim, 0.016);
  console.log("PASS 8: Paris Grapple Zip-Swing, airborne evade, destructible Supply Crates & 3D debris events");
}

// Suite 9: Counter-Strike Mouse Aim/Turning, Confessional Camera & Secret Armory 3D Showcase Focus
{
  const sim = new VanHelsingSimulation();
  sim.startNewGame();
  sim.advanceNarration();
  sim.x = 0;
  sim.z = 10.0;
  sim.yaw = 0;
  sim.pitch = 0;

  // Turning right (mouse movementX > 0 -> turnDelta > 0) rotates forward direction toward +X
  sim.step(0.05, { turnDelta: Math.PI * 0.5 });
  const xBefore = sim.x;
  sim.step(0.1, { forward: 1 });
  assert.ok(sim.x > xBefore + 0.3, "Turning mouse right + pressing W must move Van Helsing right (+X) like CS");

  // Turning left (mouse movementX < 0 -> turnDelta < 0) back past North rotates forward toward -X
  sim.yaw = 0;
  sim.step(0.05, { turnDelta: -Math.PI * 0.5 });
  const xBeforeL = sim.x;
  sim.step(0.1, { forward: 1 });
  assert.ok(sim.x < xBeforeL - 0.3, "Turning mouse left + pressing W must move Van Helsing left (-X) like CS");

  // Vatican Confessional & Secret Armory 3D turntable showcase cameras
  const renderer = new VanHelsingRenderer3D(null);
  sim.reducedMotion = true;
  sim.confessed = true;
  sim.missionAccepted = true;
  sim.armoryUnlocked = true;
  sim.enterVaticanSanctuary(false);

  sim.openConfession();
  renderer.render(sim, 0.016);
  assert.ok(Math.abs(renderer.camera.fov - 46) < 1, "Confession Booth camera should zoom to FOV 46");
  assert.ok(renderer.camera.position.x < -4.0, "Confession camera should frame the west Confessional Booth");
  sim.phase = "explore";

  sim.openArmory("gas_crossbow");
  renderer.render(sim, 0.016);
  const cbCamX = renderer.camera.position.x;
  assert.ok(cbCamX > 4.0, "Gas Crossbow rack focus should position 3D camera near east armory rack");
  assert.ok(Math.abs(renderer.camera.fov - 46) < 1, "Armory 3D showcase should zoom to FOV 46");

  sim.setArmoryFocus("tojo_blades");
  renderer.render(sim, 0.016);
  assert.ok(
    renderer.camera.position.x < -4.0,
    "Switching Armory focus to Tojo Blades must glide 3D camera over to west armory rack"
  );

  // Mouse sensitivity preset cycling (low/med/high), multiplier scaling, and persistence
  assert.equal(sim.mouseSens, "med");
  const medMult = sim.mouseSensMultiplier;
  assert.equal(sim.cycleMouseSens(1), "high");
  assert.ok(sim.mouseSensMultiplier > medMult, "High sensitivity must increase turn multiplier");
  assert.equal(sim.cycleMouseSens(1), "low");
  assert.ok(sim.mouseSensMultiplier < medMult, "Low sensitivity must lower turn multiplier");
  const savedSens = parseSaveData(serializeSaveData(sim.toSaveData()));
  assert.equal(savedSens.mouseSens, "low", "Mouse sensitivity must persist in save data");

  // Mouse wheel weapon cycling across unlocked weapons (forward & backward wrap)
  sim.unlockedWeapons = ["revolvers", "tojo_blades", "gas_crossbow"];
  sim.activeWeapon = "revolvers";
  assert.equal(sim.cycleUnlockedWeapon(1), "tojo_blades");
  assert.equal(sim.cycleUnlockedWeapon(1), "gas_crossbow");
  assert.equal(sim.cycleUnlockedWeapon(1), "revolvers");
  assert.equal(sim.cycleUnlockedWeapon(-1), "gas_crossbow");
  console.log("PASS 9: Counter-Strike mouse aim/sens/wheel cycling, Confessional close-up & Armory 3D camera");
}

// Suite 10: Adaptive Gothic Background Music Soundtrack (11 themes, enrage/cure tempo, persistence & headless safety)
{
  const themes = Object.keys(MUSIC_TRACKS);
  assert.equal(themes.length, 11, "Should define all 11 gothic soundtrack themes across Phase 1 & Phase 2");
  for (const name of themes) {
    const trk = MUSIC_TRACKS[name];
    assert.equal(trk.padChords.length, 4, `${name} must have 4-bar chord progression`);
    assert.equal(trk.bass.length, 32, `${name} must have 32 eighth-note bass steps`);
    assert.equal(trk.melody.length, 32, `${name} must have 32 eighth-note melody steps`);
  }

  const sim = new VanHelsingSimulation();
  assert.equal(resolveMusicTheme(sim).theme, "title");
  sim.startNewGame();
  assert.equal(resolveMusicTheme(sim).theme, "title", "Narration should play sweeping title/narration theme");
  sim.advanceNarration();
  assert.equal(resolveMusicTheme(sim).theme, "paris_prowl");

  // Engaging Mr. Hyde switches to high-tempo gothic boss theme & tracks enrage intensity!
  sim.stage = "defeat_hyde";
  const hyde = sim.findTarget("paris_mr_hyde");
  assert.deepEqual(resolveMusicTheme(sim), { theme: "paris_hyde", enraged: false });
  hyde.enraged = true;
  assert.deepEqual(resolveMusicTheme(sim), { theme: "paris_hyde", enraged: true });

  // Vatican Cathedral Nave -> Confessional Booth -> Subterranean Secret Armory -> Phase 2 Themes -> Victory
  sim.enterVaticanSanctuary(false);
  assert.equal(resolveMusicTheme(sim).theme, "vatican_nave");
  sim.openConfession();
  assert.equal(resolveMusicTheme(sim).theme, "confession");
  sim.phase = "explore";
  sim.armoryUnlocked = true;
  sim.z = 9.0;
  assert.equal(resolveMusicTheme(sim).theme, "armory");
  sim.openArmory("gas_crossbow");
  assert.equal(resolveMusicTheme(sim).theme, "armory");
  sim.phase = "explore";

  sim.enterTransylvaniaHub(false);
  assert.equal(resolveMusicTheme(sim).theme, "transylvania_village");
  sim.stage = "act1_defeat_marishka";
  assert.equal(resolveMusicTheme(sim).theme, "vampire_brides");
  sim.enterCastleGallery(false);
  assert.equal(resolveMusicTheme(sim).theme, "castle_dracula");
  sim.enterDraculaSpire(false);
  assert.deepEqual(resolveMusicTheme(sim), { theme: "dracula_werewolf", enraged: false });
  sim.stage = "act5_cure_race";
  assert.deepEqual(resolveMusicTheme(sim), { theme: "dracula_werewolf", enraged: true });
  sim.phase = "victory_finale";
  assert.equal(resolveMusicTheme(sim).theme, "victory");

  // Save/load persists musicMuted & musicVolume, and all movement title keys resolve cleanly
  assert.equal(sim.musicVolume, "normal");
  assert.equal(sim.cycleMusicVolume(), "loud");
  assert.ok(sim.musicVolumeMultiplier > 1.0);
  assert.equal(sim.cycleMusicVolume(), "soft");
  assert.ok(sim.musicVolumeMultiplier < 1.0);
  for (const name of themes) {
    const key = getMusicTrackTitleKey(name, false);
    assert.ok(UI_STRINGS[key] && UI_STRINGS[key].en && UI_STRINGS[key].zh, `Missing movement title ${key}`);
  }
  assert.equal(getMusicTrackTitleKey("paris_hyde", true), "trackParisHydeEnraged");
  assert.equal(getMusicTrackTitleKey("dracula_werewolf", true), "trackDraculaCure");
  sim.musicMuted = true;
  const parsed = parseSaveData(serializeSaveData(sim.toSaveData()));
  assert.equal(parsed.musicMuted, true, "musicMuted must persist in localStorage save data");
  assert.equal(parsed.musicVolume, "soft", "musicVolume must persist in localStorage save data");
  const bgm = new VanHelsingSoundtrack3D();
  bgm.unlock();
  bgm.syncSim(sim);
  bgm.duck();
  bgm.dispose();
  console.log("PASS 10: Adaptive 11-theme gothic soundtrack, BGM volume presets, Now Playing titles & persistence");
}

// Suite 11: Full Transylvania Campaign Walkthrough (Acts 1-4: Marishka, Windmill/Monster/Sunlight, Carriage/Bite, Ice Portal/Coils/Brides/Stake)
{
  assert.equal(ACT_ORDER.length, 8, "Full campaign must span all 8 acts including Budapest Mirror Masquerade");
  const sim = new VanHelsingSimulation();
  const renderer = new VanHelsingRenderer3D(null);
  sim.startNewGame();
  sim.advanceNarration();
  sim.unlockedWeapons = ["revolvers", "tojo_blades", "gas_crossbow"];
  sim.activeWeapon = "gas_crossbow";
  sim.primarySlot = "gas_crossbow";
  sim.secondarySlot = "tojo_blades";
  sim.completedActs = ["act0_paris", "vatican"];

  // --- ACT 1: TRANSYLVANIA VILLAGE & AERIAL MARISHKA ---
  sim.enterTransylvaniaHub(true);
  assert.equal(sim.phase, "narration");
  assert.equal(sim.activeNarrationId, "nar_act1_transylvania");
  sim.advanceNarration();
  assert.equal(sim.stage, "act1_meet_anna");

  // Approach Anna Valerious -> engages aerial Marishka + Anna fires silver cover bolts!
  sim.x = VILLAGE_ANNA_POS.x;
  sim.z = VILLAGE_ANNA_POS.z + 5.0;
  sim.step(0.05, {});
  assert.equal(sim.stage, "act1_defeat_marishka");
  assert.equal(sim.phase, "dialogue");
  advanceAllDialogue(sim);

  const marishka = sim.findTarget("act1_marishka");
  assert.ok(marishka && marishka.alive && marishka.y > 5.0, "Marishka must start orbiting overhead");

  // Pitch up in 3D space to lock onto aerial Marishka and defeat her with Gas Crossbow
  aimAt3D(sim, marishka.x, marishka.y, marishka.z);
  sim.step(0.02, {});
  assert.equal(sim.aimTargetId, "act1_marishka", "Vertical pitch must lock onto aerial Vampire Bride Marishka");
  renderer.render(sim, 0.016);

  for (let i = 0; i < 45 && marishka.alive; i += 1) {
    aimAt3D(sim, marishka.x, marishka.y, marishka.z);
    sim.fireCooldown = 0;
    sim.crossbowAmmo = sim.crossbowMaxDrum;
    sim.crossbowReloadTimer = 0;
    sim.step(0.05, { ads: true, fire: true });
  }
  assert.equal(marishka.alive, false, "Marishka must be defeated");
  assert.equal(sim.stage, "act1_depart_windmill");
  advanceAllDialogue(sim);

  // Take North Gate to Act 2 Frankenstein Windmill
  sim.x = VILLAGE_NORTH_GATE_POS.x;
  sim.z = VILLAGE_NORTH_GATE_POS.z + 1.5;
  sim.step(0.02, { interact: true });
  assert.equal(sim.zone, "windmill_lab");
  assert.equal(sim.phase, "narration");
  assert.equal(sim.activeNarrationId, "nar_act2_windmill");
  sim.advanceNarration();
  advanceAllDialogue(sim);
  renderer.render(sim, 0.016);

  // --- ACT 2: WINDMILL DWERGI, VELKAN, DYNAMO SWITCHES & FRANKENSTEIN'S MONSTER ---
  sim.activeWeapon = "tojo_blades";
  for (let i = 0; i < 40 && sim.stage === "act2_clear_windmill"; i += 1) {
    const foe = sim.targets.find((t) => t.zone === "windmill_lab" && t.kind !== "supply_crate" && t.alive);
    if (!foe) {
      sim.step(0.05, {});
      break;
    }
    sim.x = foe.x;
    sim.z = Math.min(20, foe.z + 6.0);
    aimAt3D(sim, foe.x, foe.y + 1.2, foe.z);
    sim.fireCooldown = 0;
    sim.step(0.04, { fire: true });
  }
  assert.equal(sim.stage, "act2_wake_monster", "Clearing Windmill courtyard must unlock Dynamo Switch stage");

  // Flip both Tesla Dynamo Switches -> wakes Frankenstein's Monster & unlocks Sunlight Flash Bomb!
  sim.x = WINDMILL_SWITCH_1_POS.x;
  sim.z = WINDMILL_SWITCH_1_POS.z + 1.0;
  sim.step(0.02, { interact: true });
  assert.equal(sim.dynamo1On, true);
  sim.x = WINDMILL_SWITCH_2_POS.x;
  sim.z = WINDMILL_SWITCH_2_POS.z + 1.0;
  sim.step(0.02, { interact: true });
  assert.equal(sim.monsterAwakened, true);
  assert.ok(sim.unlockedWeapons.includes("sunlight_bomb"), "Rescuing Monster must unlock Sunlight Flash Bomb");
  assert.equal(sim.stage, "act2_depart_carriage");
  advanceAllDialogue(sim);

  // --- ACT 3: MIDNIGHT CARRIAGE, SUNLIGHT FLASH GROUNDING & WEREWOLF BITE TWIST ---
  sim.x = WINDMILL_EXIT_POS.x;
  sim.z = WINDMILL_EXIT_POS.z - 1.5;
  sim.step(0.02, { interact: true });
  assert.equal(sim.zone, "carriage_crypt");
  assert.equal(sim.activeNarrationId, "nar_act3_carriage");
  sim.advanceNarration();
  advanceAllDialogue(sim);
  renderer.render(sim, 0.016);

  // Toss Sunlight Flash Bomb [F] to blast & ground Vampire Brood
  const brood1 = sim.findTarget("act3_brood_1");
  assert.ok(brood1 && brood1.alive);
  sim.x = brood1.x;
  sim.z = brood1.z + 5.0;
  aimAt3D(sim, brood1.x, brood1.y, brood1.z);
  sim.step(0.02, { grapple: true }); // Quick Sunlight Flash [F]
  assert.equal(brood1.alive, false, "Sunlight Flash Bomb (36 dmg) must instantly vaporize 28 HP Vampire Brood");

  // Finish remaining Brood -> triggers Velkan's final ambush
  for (let i = 0; i < 30 && sim.stage === "act3_defend_carriage"; i += 1) {
    const b = sim.targets.find((t) => t.zone === "carriage_crypt" && t.kind === "vampire_brood" && t.alive);
    if (!b) {
      sim.step(0.05, {});
      break;
    }
    sim.x = b.x;
    sim.z = b.z + 5.0;
    aimAt3D(sim, b.x, b.y, b.z);
    sim.sunlightCooldown = 0;
    sim.step(0.04, { grapple: true });
  }
  assert.equal(sim.stage, "act3_velkan_ambush");

  const velkan3 = sim.findTarget("act3_velkan_ambush");
  assert.ok(velkan3 && velkan3.visible && velkan3.alive);
  for (let i = 0; i < 25 && velkan3.alive; i += 1) {
    sim.x = velkan3.x;
    sim.z = velkan3.z + 6.0;
    aimAt3D(sim, velkan3.x, velkan3.y + 1.5, velkan3.z);
    sim.fireCooldown = 0;
    sim.step(0.04, { ads: true, fire: true });
  }
  assert.equal(sim.werewolfUnlocked, true, "Act 3 werewolf bite twist must unlock Silver Moon Werewolf curse");
  assert.equal(sim.stage, "act3_depart_castle");
  advanceAllDialogue(sim);

  // --- ACT 4: ICE MIRROR PORTAL, 3 LIGHTNING COILS, TWIN BRIDES & SILVER STAKE LAUNCHER ---
  sim.x = CARRIAGE_EXIT_POS.x;
  sim.z = CARRIAGE_EXIT_POS.z + 1.5;
  sim.step(0.02, { interact: true });
  assert.equal(sim.zone, "castle_gallery");
  assert.equal(sim.activeNarrationId, "nar_act4_portal");
  sim.advanceNarration();
  advanceAllDialogue(sim);
  renderer.render(sim, 0.016);

  // Verify Lightning Coils actively heal Aleera while alive
  const aleera = sim.findTarget("act4_aleera");
  aleera.hp = 200;
  sim.step(0.1, {});
  assert.ok(aleera.hp > 200, "Active Lightning Hatchery Coils must regenerate Twin Brides");

  // Smash all 3 Lightning Coils
  for (const c of CASTLE_COIL_POSITIONS) {
    const coil = sim.findTarget(c.id);
    for (let s = 0; s < 10 && coil.alive; s += 1) {
      sim.x = coil.x;
      sim.z = coil.z + 6.0;
      aimAt3D(sim, coil.x, coil.y, coil.z);
      sim.fireCooldown = 0;
      sim.step(0.04, { fire: true });
    }
    assert.equal(coil.alive, false, `Coil ${c.id} must be destroyed`);
  }
  sim.step(0.05, {});
  assert.equal(sim.stage, "act4_defeat_brides");

  // Test Sunlight Flash grounding Aleera from high flight
  sim.x = aleera.x;
  sim.z = aleera.z + 6.0;
  aimAt3D(sim, aleera.x, aleera.y, aleera.z);
  sim.sunlightCooldown = 0;
  sim.step(0.02, { grapple: true });
  assert.ok(aleera.groundedTimer > 3.0, "Sunlight Flash Bomb must ground flying Vampire Brides for 4s");

  // Defeat both Aleera & Verona -> unlocks Silver Stake Heavy Launcher [5]
  for (let i = 0; i < 60 && sim.stage === "act4_defeat_brides"; i += 1) {
    const b = sim.targets.find((t) => t.zone === "castle_gallery" && (t.kind === "aleera_boss" || t.kind === "verona_boss") && t.alive);
    if (!b) break;
    sim.x = b.x;
    sim.z = b.z + 6.0;
    aimAt3D(sim, b.x, b.y, b.z);
    sim.fireCooldown = 0;
    sim.step(0.04, { ads: true, fire: true });
  }
  assert.ok(sim.unlockedWeapons.includes("silver_stake"), "Defeating Twin Brides must unlock Silver Stake Launcher");
  assert.equal(sim.stage, "act4_depart_spire");
  advanceAllDialogue(sim);

  // Ascend Spire Gate into Act 5 Finale
  sim.x = CASTLE_SPIRE_GATE_POS.x;
  sim.z = CASTLE_SPIRE_GATE_POS.z + 1.5;
  sim.step(0.02, { interact: true });
  assert.equal(sim.zone, "dracula_spire");
  assert.equal(sim.activeNarrationId, "nar_act5_spire");
  console.log("PASS 11: Full Transylvania Acts 1-4 walkthrough (Marishka, Windmill/Sunlight, Carriage/Bite, Ice Portal/Coils/Stake)");
}

// Suite 12: Act 5 Castle Dracula Spire, Playable Dual-View Silver Moon Werewolf vs. Hellbeast Dracula & 12-Chime Cure Race
{
  const sim = new VanHelsingSimulation();
  const renderer = new VanHelsingRenderer3D(null);
  sim.unlockedWeapons = ["revolvers", "tojo_blades", "gas_crossbow", "sunlight_bomb", "silver_stake"];
  sim.activeWeapon = "silver_stake";
  sim.primarySlot = "silver_stake";
  sim.secondarySlot = "gas_crossbow";
  sim.werewolfUnlocked = true;
  sim.enterDraculaSpire(true);
  assert.equal(sim.phase, "narration");
  sim.advanceNarration();
  advanceAllDialogue(sim);

  const drac = sim.findTarget("act5_dracula");
  assert.ok(drac && drac.alive && drac.bossPhase === 1 && drac.hp === 780);

  // Phase 1: Human Silver Stake Launcher damages Count Dracula down to 500 HP -> Hellbeast Shift!
  for (let i = 0; i < 12 && drac.bossPhase === 1; i += 1) {
    sim.x = drac.x;
    sim.z = drac.z + 8.0;
    aimAt3D(sim, drac.x, drac.y + 1.65, drac.z);
    sim.fireCooldown = 0;
    for (let a = 0; a < 5; a += 1) sim.step(0.04, { ads: true });
    sim.step(0.02, { ads: true, fire: true });
  }
  assert.equal(drac.bossPhase, 2, "Dracula must shift into Winged Hellbeast at 500 HP");
  assert.equal(drac.aegisActive, true, "Hellbeast Dracula must activate Immortal Shadow Aegis");
  assert.equal(sim.stage, "act5_dracula_phase2");
  assert.equal(sim.lunarRage, 100, "Blood Moon surge must charge Lunar Rage to 100%");
  advanceAllDialogue(sim);

  // Verify Human Silver Stake is BLOCKED by Immortal Shadow Aegis!
  const hpBeforeBlocked = drac.hp;
  sim.x = drac.x;
  sim.z = drac.z + 7.0;
  aimAt3D(sim, drac.x, drac.y + 1.65, drac.z);
  sim.fireCooldown = 0;
  sim.consumeEvents();
  sim.step(0.02, { fire: true });
  assert.equal(drac.hp, hpBeforeBlocked, "Human weapons must deal 0 damage while Immortal Shadow Aegis is active");
  assert.ok(sim.consumeEvents().some((e) => e.kind === "aegis_block"));

  // Press [R] -> Transform into Playable Dual-View Silver Moon Werewolf!
  sim.reducedMotion = true;
  sim.step(0.02, { transform: true });
  assert.equal(sim.form, "werewolf", "Pressing R at 100% Lunar Rage must transform into Silver Moon Werewolf");
  assert.equal(sim.eyeHeight, 2.1, "Werewolf eye height must rise to 2.10m");

  // Verify BOTH 3P towering werewolf rig AND 1P giant werewolf claws camera poses & headless rendering!
  const wolf3p = computeDualViewCameraPose(sim);
  assert.equal(wolf3p.heroVisible, true);
  renderer.render(sim, 0.016);
  sim.toggleViewMode();
  const wolf1p = computeDualViewCameraPose(sim);
  assert.equal(wolf1p.fov, FPV_FOV_WOLF, "1P Silver Moon Werewolf FOV must widen to 80 deg");
  assert.equal(wolf1p.viewmodelVisible, true, "1P Silver Moon Werewolf Claws viewmodel must be visible");
  renderer.render(sim, 0.016);

  // Press [F] -> Blood Moon Howl shatters Hellbeast Dracula's Immortal Shadow Aegis!
  sim.x = drac.x;
  sim.z = drac.z + 5.0;
  sim.step(0.02, { grapple: true });
  assert.equal(drac.aegisActive, false, "Blood Moon Howl [F] must shatter Dracula's Immortal Shadow Aegis");
  assert.ok(drac.aegisVulnerableTimer > 5.0);

  // Predator Pounce [Right-Click/Shift] + Silver Claw Combo [Left-Click/Space] finish Hellbeast Dracula!
  aimAt3D(sim, drac.x, drac.y + 1.5, drac.z);
  sim.step(0.02, { ads: true }); // Predator Pounce
  for (let p = 0; p < 12; p += 1) sim.step(0.04, {});
  assert.ok(drac.hp < hpBeforeBlocked, "Predator Pounce must tear into unshielded Hellbeast Dracula");

  for (let i = 0; i < 30 && drac.alive; i += 1) {
    if (drac.aegisActive) {
      sim.howlCooldown = 0;
      sim.x = drac.x;
      sim.z = drac.z + 4.0;
      sim.step(0.02, { grapple: true });
    }
    sim.x = drac.x;
    sim.z = drac.z + 2.5;
    aimAt3D(sim, drac.x, drac.y + 1.5, drac.z);
    sim.fireCooldown = 0;
    sim.step(0.04, { fire: true });
  }
  assert.equal(drac.alive, false, "Silver Moon Werewolf must defeat Hellbeast Dracula");
  assert.equal(sim.stage, "act5_cure_race", "Defeating Dracula must start Phase 3 Midnight 12-Chime Cure Race");
  advanceAllDialogue(sim);

  // Verify friendly retry when Midnight Chime 12 expires (zero permadeath!)
  sim.cureTimer = 0.05;
  sim.step(0.08, {});
  assert.equal(sim.stage, "act5_cure_race");
  assert.ok(sim.cureTimer > 19.0, "Missing Chime 12 must trigger friendly Midnight Clock rewind");

  // Sprint to Cure Serum Pedestal & inject [E] -> Epilogue Narration -> Victory Finale + Lunar Medallion!
  sim.x = SPIRE_CURE_PEDESTAL_POS.x;
  sim.z = SPIRE_CURE_PEDESTAL_POS.z + 1.2;
  sim.step(0.02, { interact: true });
  assert.equal(sim.phase, "narration");
  assert.equal(sim.activeNarrationId, "nar_epilogue");
  assert.equal(sim.lunarMedallionUnlocked, true, "Completing Act 5 must unlock Lunar Medallion");
  assert.equal(sim.form, "human", "Cure Serum must restore Van Helsing to human form");
  sim.advanceNarration();
  assert.equal(sim.phase, "victory_finale");

  // Verify post-game Free Roam Hub + Lunar Medallion free Werewolf toggle!
  sim.enterFreeRoamHub();
  assert.equal(sim.zone, "transylvania_hub");
  assert.equal(sim.phase, "explore");
  assert.equal(sim.triggerWerewolfTransform(), true, "Lunar Medallion must allow free Werewolf transform in Free Roam");
  assert.equal(sim.form, "werewolf");
  assert.equal(sim.triggerWerewolfTransform(), true, "Lunar Medallion must allow toggling back to Human in Free Roam");
  assert.equal(sim.form, "human");

  // Verify Fast-Travel Coach requests Chapter Select & jumpToChapter equips era-ready gear cleanly!
  sim.x = VILLAGE_COACH_POS.x;
  sim.z = VILLAGE_COACH_POS.z;
  sim.step(0.02, { interact: true });
  assert.equal(sim.chapterSelectRequested, true, "Transylvania Fast-Travel Coach must open Chapter Select");

  const jumpSim = new VanHelsingSimulation();
  jumpSim.jumpToChapter("act5_spire", true);
  assert.equal(jumpSim.zone, "dracula_spire");
  assert.equal(jumpSim.phase, "narration");
  assert.equal(jumpSim.activeNarrationId, "nar_act5_spire");
  assert.equal(jumpSim.unlockedWeapons.length, 5, "Jumping to Act 5 must equip all 5 movie weapons");
  assert.equal(jumpSim.werewolfUnlocked, true, "Jumping to Act 5 must unlock Silver Moon Werewolf");
  jumpSim.jumpToChapter("vatican", false);
  assert.equal(jumpSim.zone, "vatican_sanctuary");
  assert.equal(jumpSim.unlockedWeapons.length, 5, "Jumping to earlier chapter must preserve already-unlocked gear");
  console.log("PASS 12: Act 5 Hellbeast Dracula, Dual-View Silver Moon Werewolf, Cure Race & Chapter Select");
}

// Suite 13: Transylvania Village Hub Live Combat (All 3 movie Vampire Brides: Marishka, Aleera & Verona, blood-bolts, dives, Anna patrol, crates & grapples)
{
  const sim = new VanHelsingSimulation();
  sim.jumpToChapter("act1_village", false);
  assert.equal(sim.zone, "transylvania_hub");
  assert.equal(sim.stage, "act1_meet_anna");

  const marishka = sim.findTarget("act1_marishka");
  const aleera = sim.findTarget("act1_aleera");
  const verona = sim.findTarget("act1_verona");
  assert.ok(marishka && marishka.alive, "Marishka must spawn in Village");
  assert.ok(aleera && aleera.alive, "Aleera (2nd Vampire Bride) must spawn in Village");
  assert.ok(verona && verona.alive, "Verona (3rd Vampire Bride) must spawn in Village");

  // Even from spawn before talking to Anna, all 3 Vampire Brides MUST actively circle the sky!
  const mx0 = marishka.x;
  const ax0 = aleera.x;
  const vx0 = verona.x;
  for (let i = 0; i < 12; i += 1) sim.step(0.05, {});
  assert.ok(Math.abs(marishka.x - mx0) > 0.5, "Marishka must actively circle the village sky immediately");
  assert.ok(Math.abs(aleera.x - ax0) > 0.5, "Aleera must actively circle the village sky immediately");
  assert.ok(Math.abs(verona.x - vx0) > 0.5, "Verona must actively circle the village sky immediately");

  // Stepping forward engages all 3 Brides in full village battle!
  sim.z = 10.5;
  sim.step(0.05, {});
  assert.equal(sim.stage, "act1_defeat_marishka");
  advanceAllDialogue(sim);

  // Run combat ticks -> verify Brides actively attack with blood-bolts & dive rings, and Anna patrols!
  const anna = sim.allies.find((a) => a.id === "anna");
  const annaStartX = anna.x;
  let sawAttack = false;
  for (let i = 0; i < 90; i += 1) {
    sim.step(0.05, {});
    if (sim.enemyProjectiles.length > 0 || sim.hazardRings.length > 0) {
      sawAttack = true;
    }
  }
  assert.equal(sawAttack, true, "All 3 Vampire Brides must actively attack with blood-bolts and dive-slash rings");
  assert.ok(Math.abs(anna.x - annaStartX) > 0.4, "Anna Valerious ally must dynamically patrol during village combat");

  // Verify Village Grapple Anchor & Supply Crate work in Transylvania Village Hub!
  sim.x = 0;
  sim.z = 2.0;
  sim.yaw = 0;
  sim.step(0.02, {});
  assert.ok(sim.activeGrappleAnchor !== null, "Village rooftop grapple anchor must be detectable");
  assert.equal(sim.triggerGrapple(), true, "Player can grapple-swing across Transylvania Village rooftops");
  for (let i = 0; i < 20; i += 1) sim.step(0.04, {});
  assert.equal(sim.grappleActive, false);

  const vCrate = sim.findTarget("village_crate_1");
  assert.ok(vCrate && vCrate.alive);
  sim.x = vCrate.x;
  sim.z = vCrate.z + 3.5;
  aimAt3D(sim, vCrate.x, vCrate.y, vCrate.z);
  for (let i = 0; i < 6 && vCrate.alive; i += 1) {
    sim.fireCooldown = 0;
    sim.step(0.02, { fire: true });
  }
  assert.equal(vCrate.alive, false, "Village Supply Crate must be destructible for Ward & Essence");

  // Driving Aleera below 45 HP forces her early retreat to Castle Dracula (+45 Essence), and slaying Marishka scatters Verona!
  const essenceBeforeRetreat = sim.essence;
  aleera.hp = 50;
  sim.x = aleera.x;
  sim.z = aleera.z + 5.0;
  aimAt3D(sim, aleera.x, aleera.y, aleera.z);
  sim.fireCooldown = 0;
  sim.step(0.02, { ads: true, fire: true });
  assert.equal(aleera.alive, false, "Wounding Aleera below 45 HP must force her to retreat toward Castle Dracula");
  assert.ok(sim.essence >= essenceBeforeRetreat + 45);

  marishka.hp = 10;
  sim.x = marishka.x;
  sim.z = marishka.z + 5.0;
  aimAt3D(sim, marishka.x, marishka.y, marishka.z);
  sim.fireCooldown = 0;
  sim.step(0.02, { ads: true, fire: true });
  assert.equal(marishka.alive, false);
  assert.equal(verona.alive, false, "Slaying Marishka must force surviving Verona to flee to Castle Dracula");
  console.log("PASS 13: Transylvania Village Hub 3 Vampire Brides (Marishka, Aleera & Verona), attacks, retreat, Anna patrol, grapples & crates");
}

// Suite 14: Bilingual Gothic Web Speech Narration & Character Voice Synthesis (EN/ZH profiles, persistence & headless safety)
{
  // Distinct character voice profiles across EN and ZH speaker labels
  const annaEn = getVanHelsingVoiceProfile("ANNA VALERIOUS", "en");
  const annaZh = getVanHelsingVoiceProfile("\u5b89\u5a1c\u00b7\u74e6\u52d2\u91cc\u4e4c\u65af", "zh");
  const dracEn = getVanHelsingVoiceProfile("COUNT DRACULA", "en");
  const monsterEn = getVanHelsingVoiceProfile("FRANKENSTEIN'S MONSTER", "en");
  const carlEn = getVanHelsingVoiceProfile("FRIAR CARL", "en");
  const cardinalZh = getVanHelsingVoiceProfile("\u7ea2\u8863\u4e3b\u6559\u5409\u5185\u7279", "zh");
  assert.equal(annaEn.preferFemale, true, "Anna Valerious must prefer female voice");
  assert.equal(annaZh.preferFemale, true, "Chinese Anna speaker label must also resolve to female voice");
  assert.ok(annaEn.pitch > dracEn.pitch, "Anna pitch must be higher than Count Dracula baritone");
  assert.ok(monsterEn.pitch < 0.7 && monsterEn.rate < 0.85, "Frankenstein's Monster must have deep slow voice");
  assert.ok(carlEn.rate > cardinalZh.rate, "Friar Carl must speak faster than solemn Cardinal Jinette");

  // Narration speech formatting in EN and ZH
  const narEn = formatNarrationSpeech(NARRATION_BEATS.nar_act0_paris, "en");
  const narZh = formatNarrationSpeech(NARRATION_BEATS.nar_act0_paris, "zh");
  assert.ok(narEn.includes("Shadow on the Belfry") && narEn.includes("Notre-Dame"));
  assert.ok(/[\u4e00-\u9fff]/.test(narZh) && narZh.length > 40);

  // VanHelsingSpeech3D enable/disable, master mute & headless telemetry safety
  const speech = new VanHelsingSpeech3D();
  assert.equal(speech.enabled, true);
  assert.equal(speech.speakNarration(NARRATION_BEATS.nar_act5_spire, "en"), true);
  assert.equal(speech.lastSpokenLang, "en-US");
  assert.equal(speech.speak("ANNA VALERIOUS", "\u5feb\u6309 R \u952e\u53d8\u8eab\uff01", "zh"), true);
  assert.equal(speech.lastSpokenLang, "zh-CN");
  speech.setEnabled(false);
  assert.equal(speech.speak("COUNT DRACULA", "Test muted", "en"), false, "Disabled speech must not speak");
  speech.setEnabled(true);
  speech.setAudioMasterMuted(true);
  assert.equal(speech.speak("COUNT DRACULA", "Master muted", "en"), false, "Master audio mute must silence speech");
  speech.stop();

  // SaveDataV1 persists voiceEnabled cleanly (and defaults old saves missing voiceEnabled to true)
  const sim = new VanHelsingSimulation();
  sim.voiceEnabled = false;
  const saved = parseSaveData(serializeSaveData(sim.toSaveData()));
  assert.equal(saved.voiceEnabled, false, "voiceEnabled=false must persist");
  const legacyObj = sim.toSaveData();
  delete legacyObj.voiceEnabled;
  const parsedLegacy = parseSaveData(JSON.stringify(legacyObj));
  assert.equal(parsedLegacy.voiceEnabled, true, "Legacy saves without voiceEnabled must default to true");
  console.log("PASS 14: Bilingual EN/ZH Web Speech narrator & character voice profiles, toggles, persistence & headless safety");
}

// Suite 15: V2 Audio Professionalization (Zero Browser TTS, Zero Oscillator Beeps, Layered .mp3 Assets & Dialogue Purity)
{
  const tsDir = path.join(__dirname, "ts");
  for (const file of fs.readdirSync(tsDir)) {
    if (!file.endsWith(".ts")) continue;
    const text = fs.readFileSync(path.join(tsDir, file), "utf8");
    assert.ok(!text.includes("speechSynthesis"), `Browser OS robotic TTS must not exist in ${file}`);
    assert.ok(!text.includes("SpeechSynthesisUtterance"), `SpeechSynthesisUtterance must not exist in ${file}`);
  }

  const audio = new VanHelsingAudio3D();
  const speech = new VanHelsingSpeech3D();
  const music = new VanHelsingSoundtrack3D();
  assert.equal(audio.usesOscillatorBeeps, false, "V2 audio engine must use layered foley buffers, not oscillator beeps");
  assert.equal(speech.usesBrowserTts, false, "V2 speech engine must disable browser robotic TTS");
  assert.equal(music.usesOrchestralStems, true, "V2 soundtrack must load pre-rendered orchestral .mp3 stems");

  const manifestPath = path.join(rootDir, "docs/van_helsing_game/assets/asset-manifest.json");
  assert.ok(fs.existsSync(manifestPath), "Built docs/van_helsing_game/assets/asset-manifest.json must exist");
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  assert.ok(Object.keys(manifest.sfx).length >= 12, "Must ship >= 12 layered foley SFX .mp3 clips");
  assert.ok(Object.keys(manifest.music).length >= 6, "Must ship >= 6 gothic orchestral .mp3 stems");
  for (const id of Object.keys(manifest.sfx)) {
    const p = path.join(rootDir, `docs/van_helsing_game/assets/audio/sfx/${id}.mp3`);
    assert.ok(fs.existsSync(p) && fs.statSync(p).size > 2000, `SFX asset ${id}.mp3 must be synced and non-empty`);
  }
  for (const id of Object.keys(manifest.music)) {
    const p = path.join(rootDir, `docs/van_helsing_game/assets/audio/music/${id}.mp3`);
    assert.ok(fs.existsSync(p) && fs.statSync(p).size > 50000, `Music stem ${id}.mp3 must be synced and non-empty`);
  }

  // Verify dramatic character dialogue no longer reads like raw keyboard tutorials
  for (const key of ["paris_intro", "anna_village_intro", "monster_awakened", "dracula_hellbeast_shift"]) {
    for (const line of DIALOGUE_SCRIPTS[key]) {
      assert.ok(!/press\s+\[?[VRFS]\]?/i.test(line.text.en), `Dialogue ${key} must not contain raw keybind prompts`);
    }
  }
  console.log("PASS 15: V2 Zero browser TTS, layered foley & orchestral .mp3 assets, and dramatic dialogue purity");
}

// Suite 16: V2 True 3D Ballistics, Anatomical Weak Points, Wing Cripple, Stagger Finisher, Boomerang Catch & Tri-Bolt Crossbow
{
  const sim = new VanHelsingSimulation();
  sim.startNewGame();
  sim.advanceNarration();
  sim.x = 0;
  sim.z = 7.0;
  sim.step(0.05, {});
  advanceAllDialogue(sim);
  for (let i = 0; i < 20; i += 1) sim.step(0.05, {});

  const hyde = sim.findTarget("paris_mr_hyde");
  assert.ok(hyde && hyde.alive);
  const hitboxes = getTargetHitboxes(hyde, sim.x, sim.z);
  assert.ok(hitboxes.some((b) => b.zone === "head"), "Mr. Hyde must expose an anatomical head hitbox");

  // Shooting way off-axis in Hunter Standard mode MUST miss (no naive auto-hit) & emit wall_ricochet
  const hpBeforeMiss = hyde.hp;
  sim.x = hyde.x;
  sim.z = hyde.z + 8.0;
  sim.yaw = 0.65;
  sim.pitch = 0.0;
  sim.consumeEvents();
  sim.step(0.02, { fire: true });
  assert.equal(hyde.hp, hpBeforeMiss, "Off-axis shot in Hunter Standard must miss");
  assert.ok(sim.consumeEvents().some((e) => e.kind === "wall_ricochet"), "Missed shot must emit wall_ricochet");

  // Precise headshot deals amplified weak-point crit, triggers hitstop & fills Stagger
  sim.fireCooldown = 0;
  aimAt3D(sim, hyde.x, hyde.y + 2.38, hyde.z);
  sim.consumeEvents();
  sim.step(0.02, { fire: true });
  assert.ok(hyde.hp < hpBeforeMiss - 25, "Headshot must deal elevated weak-point damage");
  assert.ok(sim.hitstopTimer > 0.02, "Headshot must trigger crisp impact hitstop freeze");
  assert.ok(hyde.stagger > 0, "Headshot must build enemy stagger gauge");
  assert.ok(sim.consumeEvents().some((e) => e.kind === "headshot_crit"), "Headshot must emit headshot_crit");
  sim.hitstopTimer = 0;

  // Staggered boss exposes Silver Heart Finisher [E] restoring +25 Ward!
  hyde.stunTimer = 3.0;
  hyde.stagger = hyde.maxStagger;
  sim.x = hyde.x;
  sim.z = hyde.z + 3.2;
  sim.ward = 60;
  assert.equal(sim.finisherTarget?.id, hyde.id, "Staggered close-range boss must expose Silver Heart Finisher");
  const hpPreFinisher = hyde.hp;
  sim.consumeEvents();
  sim.step(0.02, { interact: true });
  assert.ok(hyde.hp <= hpPreFinisher - 100, "Silver Heart Finisher must deal heavy burst damage");
  assert.ok(sim.ward >= 85, "Silver Heart Finisher must restore +25 Hunter Ward");
  assert.ok(sim.consumeEvents().some((e) => e.kind === "stake_finisher"), "Finisher must emit stake_finisher");
  sim.hitstopTimer = 0;

  // Timed Boomerang Catch resets cooldown & empowers next Tojo throw!
  sim.unlockedWeapons.push("tojo_blades");
  sim.activeWeapon = "tojo_blades";
  sim.yaw = Math.PI * 0.5;
  sim.pitch = 0.05;
  sim.fireCooldown = 0;
  sim.step(0.02, { fire: true });
  assert.equal(sim.activeBlades.length, 1, "Tojo Blades must launch a physical curved boomerang");
  for (let i = 0; i < 14; i += 1) sim.step(0.04, {});
  assert.equal(sim.activeBlades[0]?.catchReady, true, "Returning Tojo Blade must open Perfect Catch window");
  sim.consumeEvents();
  sim.step(0.02, { fire: true });
  assert.equal(sim.nextBladeEmpowered, true, "Perfect Catch must empower the next boomerang throw");
  assert.equal(sim.fireCooldown, 0, "Perfect Catch must reset blade cooldown immediately");
  assert.ok(sim.consumeEvents().some((e) => e.kind === "blade_catch"), "Perfect Catch must emit blade_catch");
  sim.hitstopTimer = 0;

  // Crossbow Tri-Bolt cycling (steel -> holy_water -> greek_fire) + Wing Cripple grounding on Vampire Bride!
  const vSim = new VanHelsingSimulation();
  vSim.jumpToChapter("act4_castle", false);
  advanceAllDialogue(vSim);
  vSim.activeWeapon = "gas_crossbow";
  assert.equal(vSim.crossbowBolt, "steel");
  assert.equal(vSim.cycleCrossbowBolt(), "holy_water");
  const aleera = vSim.findTarget("act4_aleera");
  aleera.hp = 200;
  vSim.x = aleera.x;
  vSim.z = aleera.z + 6.0;
  aimAt3D(vSim, aleera.x, aleera.y, aleera.z);
  vSim.step(0.02, { fire: true });
  assert.ok(aleera.holySealTimer > 5.0, "Holy-Water crossbow bolts must apply 6s regeneration seal");
  const hpAfterSeal = aleera.hp;
  vSim.step(0.1, {});
  assert.equal(aleera.hp, hpAfterSeal, "Holy-Water seal must completely halt Lightning Coil Bride healing");
  assert.equal(vSim.cycleCrossbowBolt(), "greek_fire");
  assert.equal(vSim.cycleCrossbowBolt(), "steel");

  // Wing hits cripple airborne Vampire Brides and ground them
  const wingBox = getTargetHitboxes(aleera, vSim.x, vSim.z).find((b) => b.zone === "wings");
  assert.ok(wingBox, "Airborne Vampire Bride must expose wing weak-point spheres");
  vSim.activeWeapon = "silver_stake";
  vSim.hitstopTimer = 0;
  vSim.fireCooldown = 0;
  aimAt3D(vSim, wingBox.x, wingBox.y, wingBox.z);
  vSim.consumeEvents();
  vSim.step(0.02, { fire: true });
  assert.ok(aleera.groundedTimer >= 4.0, "Heavy wing damage must trigger Wing Cripple grounding");
  assert.ok(vSim.consumeEvents().some((e) => e.kind === "wing_cripple"), "Wing Cripple must emit wing_cripple");
  console.log("PASS 16: V2 True 3D ballistics, headshots, Wing Cripple, Stagger Finisher, Boomerang Catch & Tri-Bolt Crossbow");
}

// Suite 17: V2 Multi-Tier Paris Verticality (y=3.1m), Dodge Roll i-Frames, Perfect Dodge Slow-Mo & Encounter Reset
{
  assert.ok(WALKABLE_SURFACES.length >= 5, "Paris Notre-Dame must define multi-tier walkable galleries & ramps");
  const rampMidY = getWalkableElevation("paris_notre_dame", -16.5, 10.0, 1.5);
  assert.ok(rampMidY > 1.0 && rampMidY < 2.2, "Paris West Stone Ramp must interpolate elevation smoothly");
  const galleryY = getWalkableElevation("paris_notre_dame", -16.5, 0.0, 3.1);
  assert.equal(galleryY, 3.1, "Paris West Gargoyle Gallery must support y=3.1m elevated combat");

  const sim = new VanHelsingSimulation();
  sim.startNewGame();
  sim.advanceNarration();
  sim.x = 0;
  sim.z = 7.0;
  sim.step(0.05, {});
  advanceAllDialogue(sim);
  for (let i = 0; i < 20; i += 1) sim.step(0.05, {});

  // Perfect Dodge ("Hunter Reflex") inside imminent hazard ring grants i-frames & slow-mo!
  sim.ward = 70;
  sim.hazardRings.push({
    id: 777,
    zone: "paris_notre_dame",
    x: sim.x,
    z: sim.z,
    radius: 3.6,
    elapsed: 1.15,
    duration: 1.2,
    triggered: false
  });
  sim.consumeEvents();
  sim.step(0.02, { dodge: true, strafe: 1 });
  assert.equal(sim.dodgeActive, true, "Dodge input must activate Hunter Dodge Roll");
  assert.equal(sim.isDodgeInvulnerable, true, "Dodge Roll opening window must grant invulnerability frames");
  assert.ok(sim.reflexTimer > 0.7, "Dodging an imminent slam must trigger Hunter Reflex slow-motion");
  assert.ok(sim.consumeEvents().some((e) => e.kind === "perfect_dodge"), "Perfect Dodge must emit perfect_dodge");

  // Trigger slam while invulnerable -> takes ZERO damage!
  const wardBeforeSlam = sim.ward;
  sim.step(0.04, {});
  sim.step(0.04, {});
  assert.equal(sim.ward, wardBeforeSlam, "Dodge Roll i-frames must negate slam damage cleanly");

  // Hunter Standard vs Story Assist defeat checkpoint behavior
  const hyde = sim.findTarget("paris_mr_hyde");
  hyde.hp = 120;
  sim.dodgeTimer = 0;
  sim.ward = 10;
  sim.difficulty = "hunter_standard";
  sim.consumeEvents();
  sim.hazardRings.push({
    id: 778,
    zone: "paris_notre_dame",
    x: sim.x,
    z: sim.z,
    radius: 4.0,
    elapsed: 1.19,
    duration: 1.2,
    triggered: false
  });
  sim.step(0.05, {});
  assert.equal(hyde.hp, hyde.maxHp, "Hunter Standard defeat must reset Boss HP from encounter checkpoint");
  assert.ok(sim.consumeEvents().some((e) => e.kind === "encounter_reset"), "Hunter Standard defeat must emit encounter_reset");

  // Story Assist preserves friendly no-boss-reset recovery
  hyde.hp = 120;
  sim.ward = 10;
  sim.difficulty = "story_assist";
  sim.hazardRings.push({
    id: 779,
    zone: "paris_notre_dame",
    x: sim.x,
    z: sim.z,
    radius: 4.0,
    elapsed: 1.19,
    duration: 1.2,
    triggered: false
  });
  sim.step(0.05, {});
  assert.equal(hyde.hp, 120, "Story Assist defeat must preserve boss damage for casual/young players");

  // Save/load persists difficulty & crossbowBolt
  sim.crossbowBolt = "holy_water";
  const roundtrip = parseSaveData(serializeSaveData(sim.toSaveData()));
  assert.equal(roundtrip.difficulty, "story_assist");
  assert.equal(roundtrip.crossbowBolt, "holy_water");
  console.log("PASS 17: V2 Multi-tier Paris y=3.1m verticality, Dodge Roll i-frames, Hunter Reflex slow-mo & encounter checkpoint reset");
}

// Suite 18: V2 Phase 2 Illustrated Gothic Storyboards (10), Painted Character Bust Portraits (7) & Zero-Tutorial Dialogue Purity
{
  const manifestPath = path.join(rootDir, "docs/van_helsing_game/assets/asset-manifest.json");
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  assert.equal(Object.keys(manifest.storyboards).length, 10, "Must bundle all 10 illustrated gothic storyboard paintings");
  assert.equal(Object.keys(manifest.portraits).length, 7, "Must bundle all 7 painted character bust portraits");

  for (const [id, spec] of Object.entries(STORYBOARD_FRAMES)) {
    assert.ok(NARRATION_BEATS[id], `STORYBOARD_FRAMES.${id} must match a NarrationBeat`);
    const abs = path.join(rootDir, "docs/van_helsing_game", spec.imageUrl);
    assert.ok(fs.existsSync(abs) && fs.statSync(abs).size > 20000, `Storyboard image ${spec.imageUrl} must exist and be non-empty`);
  }
  assert.equal(STORYBOARD_FRAMES.nar_prologue_1887.monochrome, true, "1887 Prologue storyboard must enforce monochrome filter");

  for (const [pid, pspec] of Object.entries(SPEAKER_PORTRAITS)) {
    const abs = path.join(rootDir, "docs/van_helsing_game", pspec.imageUrl);
    assert.ok(fs.existsSync(abs) && fs.statSync(abs).size > 8000, `Portrait ${pid} (${pspec.imageUrl}) must exist and be non-empty`);
  }

  // Bilingual speaker -> portrait resolution
  assert.equal(resolveSpeakerPortrait("ANNA VALERIOUS").id, "anna");
  assert.equal(resolveSpeakerPortrait("\u5b89\u5a1c\u00b7\u74e6\u52d2\u91cc\u4e4c\u65af").id, "anna");
  assert.equal(resolveSpeakerPortrait("FRIAR CARL").id, "carl");
  assert.equal(resolveSpeakerPortrait("CARDINAL JINETTE").id, "jinette");
  assert.equal(resolveSpeakerPortrait("MR. HYDE").id, "hyde");
  assert.equal(resolveSpeakerPortrait("FRANKENSTEIN'S MONSTER").id, "monster");
  assert.equal(resolveSpeakerPortrait("COUNT DRACULA (HELLBEAST)").id, "dracula");
  assert.equal(resolveSpeakerPortrait("GABRIEL VAN HELSING").id, "van_helsing");

  // Strict zero-keybind-prompt guard across ALL dialogue scripts!
  for (const [sid, lines] of Object.entries(DIALOGUE_SCRIPTS)) {
    for (const line of lines) {
      assert.ok(
        !/\[(?:E|F|R|V|Q|X|4|5|4\/F)\]|press\s+\[?[VRFEQ]\]?/i.test(line.text.en),
        `Dialogue ${sid} must stay pure drama with zero raw keybind instructions: ${line.text.en}`
      );
    }
  }
  console.log("PASS 18: V2 Phase 2 10 dark gothic storyboards, 7 character bust portraits & strict zero-keybind dialogue audit");
}

// Suite 19: V2 Phase 2 Active Companion Synergy Skills [Q], 3 Sacred Relics & Dual Endings (Canon vs. Sacred Redemption)
{
  // 1) Solo zone fallback (Paris): pressing Q swaps Primary/Secondary loadout cleanly
  const solo = new VanHelsingSimulation();
  solo.startNewGame();
  solo.advanceNarration();
  solo.unlockedWeapons = ["revolvers", "tojo_blades"];
  solo.primarySlot = "revolvers";
  solo.secondarySlot = "tojo_blades";
  solo.activeWeapon = "revolvers";
  assert.equal(solo.activeCompanionSkillId, null);
  solo.step(0.02, { allySkill: true });
  assert.equal(solo.activeWeapon, "tojo_blades", "Solo Q press must cleanly swap loadout when no ally is present");

  // 2) Anna Valerious [Q] Valerious Silver Snare: grounds airborne Vampire Bride + adds heavy Stagger!
  const vSim = new VanHelsingSimulation();
  vSim.jumpToChapter("act1_village", false);
  vSim.z = 10.5;
  vSim.step(0.05, {});
  advanceAllDialogue(vSim);
  assert.equal(vSim.activeCompanionSkillId, "anna");
  const marishka = vSim.findTarget("act1_marishka");
  vSim.aimTargetId = marishka.id;
  const hp0 = marishka.hp;
  vSim.consumeEvents();
  vSim.step(0.02, { allySkill: true });
  assert.ok(marishka.groundedTimer >= 3.0, "Anna Silver Snare [Q] must yank airborne Vampire Bride to the ground");
  assert.ok(marishka.hp < hp0 && marishka.stagger >= 60, "Anna Silver Snare must deal silver damage & heavy Stagger");
  assert.ok(vSim.allySkillCooldown >= 10.0, "Companion skill must enter cooldown after cast");
  assert.ok(vSim.consumeEvents().some((e) => e.kind === "ally_synergy"));

  // 3) Friar Carl [Q] Sanctified Nitroglycerin Trap + Frankenstein's Monster [Q] Galvanic Chain Slam!
  const wSim = new VanHelsingSimulation();
  wSim.jumpToChapter("act2_windmill", false);
  advanceAllDialogue(wSim);
  assert.equal(wSim.activeCompanionSkillId, "carl", "Pre-awakening Windmill must offer Friar Carl's Alchemy Trap");
  const velk = wSim.findTarget("act2_velkan");
  const vhp = velk.hp;
  wSim.aimTargetId = velk.id;
  wSim.step(0.02, { allySkill: true });
  assert.ok(velk.hp < vhp && velk.holySealTimer >= 5.0, "Carl Alchemy Trap must blast & apply 6s Holy Seal");

  // Once Monster is awakened, Q switches to Frankenstein's Monster Galvanic Slam!
  wSim.monsterAwakened = true;
  wSim.allySkillCooldown = 0;
  assert.equal(wSim.activeCompanionSkillId, "monster");
  velk.x = 0;
  velk.z = -12.0;
  wSim.step(0.02, { allySkill: true });
  assert.ok(velk.stunTimer >= 2.5, "Monster Galvanic Slam must stun nearby enemies");

  // 4) 3 Sacred Relics + Sacred Redemption True Ending!
  const endSim = new VanHelsingSimulation();
  endSim.jumpToChapter("act5_spire", false);
  advanceAllDialogue(endSim);
  assert.equal(endSim.relicCount, 0);
  assert.equal(endSim.claimRelic("vaticanTornScroll"), true);
  assert.equal(endSim.claimRelic("valeriousCrestShard"), true);
  assert.equal(endSim.claimRelic("blessedRosarium"), true);
  assert.equal(endSim.relicCount, 3);

  // Trigger Cure Serum injection with all 3 Relics -> unlocks Sacred Redemption True Ending!
  endSim.stage = "act5_cure_race";
  endSim.cureTimer = 18.0;
  endSim.x = SPIRE_CURE_PEDESTAL_POS.x;
  endSim.z = SPIRE_CURE_PEDESTAL_POS.z + 1.0;
  endSim.step(0.02, { interact: true });
  assert.equal(endSim.lastEnding, "sacred_redemption", "Holding all 3 Sacred Relics must unlock Sacred Redemption True Ending");
  assert.equal(endSim.activeNarrationId, "nar_epilogue_redemption", "True Ending must open nar_epilogue_redemption storyboard");
  assert.ok(endSim.unlockedEndings.includes("sacred_redemption"));

  // Save/load round-trip preserves Relics & Unlocked Endings cleanly
  const saved = parseSaveData(serializeSaveData(endSim.toSaveData()));
  assert.equal(saved.relics.vaticanTornScroll, true);
  assert.equal(saved.relics.valeriousCrestShard, true);
  assert.equal(saved.relics.blessedRosarium, true);
  assert.ok(saved.unlockedEndings.includes("sacred_redemption"));

  // 1887 B&W Prologue opens narration then enters the playable 3-tier Burning Windmill Escape!
  const proSim = new VanHelsingSimulation();
  proSim.openPrologue1887();
  assert.equal(proSim.phase, "narration");
  assert.equal(proSim.activeNarrationId, "nar_prologue_1887");
  proSim.advanceNarration();
  assert.equal(proSim.phase, "explore");
  assert.equal(proSim.zone, "prologue_1887");
  console.log("PASS 19: V2 Phase 2 Active Companion Synergy Skills [Q], 3 Sacred Relics, 1887 B&W Prologue & Dual Endings");
}

// Suite 20: V2 Phase 3+4 Set-Pieces (High-Speed Stagecoach Roof + Nitro Bridge, Budapest Mirror Ballroom & Valerious 3-Ring Mural Cipher)
{
  // 1) Act 3 High-Speed Moving Coach Chase + Roof Verticality (y=3.1m) + Nitroglycerin Bridge Detonation!
  const cSim = new VanHelsingSimulation();
  cSim.jumpToChapter("act3_carriage", false);
  advanceAllDialogue(cSim);
  assert.equal(cSim.carriageChase.active, true, "Act 3 coach chase must actively scroll at 18 m/s");
  assert.equal(getWalkableElevation("carriage_crypt", 0, 0, 3.1), 3.1, "Stagecoach roof deck must support y=3.1m elevation");
  for (let i = 0; i < 40; i += 1) cSim.step(0.05, {});
  assert.ok(cSim.carriageChase.distanceTraveled > 30, "Stagecoach must travel down the canyon bridge");
  assert.equal(cSim.carriageChase.nitroArmed, true, "Decoy Nitroglycerin barrel must arm at bridge span");

  const nitro = cSim.findTarget("act3_nitro_barrel");
  assert.ok(nitro && nitro.alive);
  cSim.x = CARRIAGE_NITRO_POS.x - 5.0;
  cSim.z = CARRIAGE_NITRO_POS.z;
  aimAt3D(cSim, nitro.x, nitro.y, nitro.z);
  cSim.fireCooldown = 0;
  cSim.consumeEvents();
  cSim.step(0.02, { fire: true });
  assert.equal(cSim.carriageChase.bridgeDetonated, true, "Shooting Nitroglycerin barrel must detonate gorge bridge");
  assert.ok(cSim.consumeEvents().some((e) => e.kind === "bridge_detonate"));

  // 2) Act 3-B Budapest Masquerade Mirror Ballroom: ONLY humans cast mirror reflections; 4 Vampires cast ZERO reflection!
  const bSim = new VanHelsingSimulation();
  bSim.jumpToChapter("act3b_budapest", true);
  assert.equal(bSim.phase, "narration");
  assert.equal(bSim.activeNarrationId, "nar_budapest_ball");
  bSim.advanceNarration();
  assert.equal(bSim.zone, "budapest_ballroom");
  assert.equal(bSim.stage, "act3b_mirror_recon");

  const humans = bSim.budapestMirror.guests.filter((g) => !g.isVampire);
  const vamps = bSim.budapestMirror.guests.filter((g) => g.isVampire);
  assert.equal(humans.length, 4);
  assert.equal(vamps.length, 4);
  assert.ok(humans.every((g) => g.castsReflection === true), "All 4 human guests must cast mirror reflections");
  assert.ok(vamps.every((g) => g.castsReflection === false), "All 4 Vampire Courtiers must cast ZERO reflection in the mirror");
  assert.ok(computeMirrorReflectionZ(-5.0, BUDAPEST_MIRROR_POS.z) < BUDAPEST_MIRROR_POS.z, "Mirror reflection must project behind the glass");

  // Unmask & defeat all 4 reflectionless Vampire Courtiers -> opens south Canal Exit into Act 4 Castle Gallery!
  const renderer = new VanHelsingRenderer3D(null);
  renderer.render(bSim, 0.016);
  for (const v of vamps) {
    const t = bSim.findTarget(v.id);
    for (let s = 0; s < 15 && t && t.alive; s += 1) {
      bSim.x = t.x;
      bSim.z = Math.min(13.5, t.z + 4.5);
      aimAt3D(bSim, t.x, t.y + 0.5, t.z);
      bSim.fireCooldown = 0;
      bSim.step(0.04, { ads: true, fire: true });
    }
  }
  bSim.step(0.05, {});
  assert.equal(bSim.stage, "act3b_depart_castle", "Clearing all 4 reflectionless vampires must open the canal exit");
  bSim.x = BUDAPEST_EXIT_POS.x;
  bSim.z = BUDAPEST_EXIT_POS.z - 1.0;
  bSim.step(0.02, { interact: true });
  assert.equal(bSim.zone, "castle_gallery", "Budapest Canal Exit must transition into Act 4 Castle Gallery");

  // 3) Valerious 3-Ring Latin Mural Cipher inside Castle Gallery -> grants +25% Silver Aura weapon damage!
  bSim.advanceNarration();
  advanceAllDialogue(bSim);
  const dmgBefore = bSim.getWeaponDamage("revolvers");
  bSim.x = CASTLE_MURAL_POS.x;
  bSim.z = CASTLE_MURAL_POS.z;
  bSim.step(0.02, { interact: true });
  assert.equal(bSim.phase, "ritual_puzzle", "Interacting with Valerious Mural must open 3-ring Latin cipher");
  // Align all 3 rings to 0
  while (bSim.muralPuzzle.rings[0] !== 0) bSim.rotateMuralCipher(0);
  while (bSim.muralPuzzle.rings[1] !== 0) bSim.rotateMuralCipher(1);
  while (bSim.muralPuzzle.rings[2] !== 0) bSim.rotateMuralCipher(2);
  assert.equal(bSim.muralPuzzle.solved, true, "Aligning all 3 Latin rings must solve Valerious Mural cipher");
  assert.equal(bSim.muralAuraActive, true, "Solving Mural must activate +25% Silver Aura");
  assert.ok(bSim.getWeaponDamage("revolvers") > dmgBefore, "Mural Silver Aura must boost weapon damage by +25%");
  assert.equal(bSim.phase, "explore");
  console.log("PASS 20: V2 Set-Pieces (High-Speed Stagecoach + Nitro Bridge, Budapest Mirror Ballroom & Valerious 3-Ring Mural Cipher)");
}

// Suite 21: V2 Skeletal .glb Model Loader Pipeline (11 Slots) & 11 Synced Gothic Narration Audio Cues
{
  assert.equal(VAN_HELSING_MODEL_SLOTS.length, 11, "Must support all 11 skeletal .glb model override slots");
  const modelManifestPath = path.join(rootDir, "docs/van_helsing_game/assets/models/manifest.json");
  assert.ok(fs.existsSync(modelManifestPath), "Synced models/manifest.json must exist in docs/van_helsing_game/assets/models/");
  const loader = new VanHelsingModelLoader3D();
  loader.update(0.016); // Headless AnimationMixer update safety

  const assetManifest = JSON.parse(
    fs.readFileSync(path.join(rootDir, "docs/van_helsing_game/assets/asset-manifest.json"), "utf8")
  );
  assert.equal(Object.keys(assetManifest.voice).length, 11, "Must bundle all 11 offline gothic cathedral narration audio cues");
  for (const id of Object.keys(NARRATION_BEATS)) {
    const p = path.join(rootDir, `docs/van_helsing_game/assets/audio/voice/${id}.mp3`);
    assert.ok(fs.existsSync(p) && fs.statSync(p).size > 20000, `Narration audio cue ${id}.mp3 must be synced and >20KB`);
  }
  console.log("PASS 21: V2 11-slot skeletal .glb model pipeline & 11 synced offline gothic narration audio cues");
}

// Suite 22: Playable 1887 Monochrome Burning Windmill Escape (3-Tier Spiral y=9m), Silver-Ash Vampire Dissolve & docs/index.html V2 Card
{
  const sim = new VanHelsingSimulation();
  const renderer = new VanHelsingRenderer3D(null);
  sim.openPrologue1887();
  assert.equal(sim.activeNarrationId, "nar_prologue_1887");
  sim.advanceNarration();
  assert.equal(sim.zone, "prologue_1887");
  assert.equal(sim.stage, "prologue_escape_windmill");
  assert.equal(sim.burningWindmill.active, true);
  assert.equal(PROLOGUE_GRAPPLE_ANCHORS.length, 3);

  // Verify 3 ascending spiral deck heights (y=3.0m -> 6.0m -> 9.0m) & rising fire floor
  assert.equal(getWalkableElevation("prologue_1887", -9.5, -6.0, 3.0), 3.0, "Tier 1 deck must be at y=3.0m");
  assert.equal(getWalkableElevation("prologue_1887", 9.5, -4.0, 6.0), 6.0, "Tier 2 deck must be at y=6.0m");
  assert.equal(getWalkableElevation("prologue_1887", 0, -9.5, 9.0), 9.0, "Tier 3 rooftop escape deck must be at y=9.0m");

  const fireStart = sim.burningWindmill.fireY;
  for (let i = 0; i < 65; i += 1) sim.step(0.05, {});
  assert.ok(sim.burningWindmill.fireY > fireStart + 1.0, "Burning Windmill fire floor must continuously rise");
  renderer.render(sim, 0.016);

  // Reach Tier 3 Rooftop Escape Beacon (y=9.0m) & interact [E] -> transitions seamlessly into Chapter I Paris Notre-Dame!
  sim.x = PROLOGUE_ESCAPE_POS.x;
  sim.y = PROLOGUE_ESCAPE_POS.y;
  sim.z = PROLOGUE_ESCAPE_POS.z;
  sim.step(0.02, { interact: true });
  assert.equal(sim.burningWindmill.escaped, true, "Escaping burning windmill rooftop must mark prologue escaped");
  assert.equal(sim.zone, "paris_notre_dame", "Escaping 1887 Burning Windmill must transition to Chapter I Paris Notre-Dame");
  assert.equal(sim.activeNarrationId, "nar_act0_paris");

  // Verify Silver-Ash Vampire Dissolve event emits on vampire defeat
  const vSim = new VanHelsingSimulation();
  vSim.jumpToChapter("act3_carriage", false);
  advanceAllDialogue(vSim);
  const b1 = vSim.findTarget("act3_brood_1");
  vSim.x = b1.x;
  vSim.z = b1.z + 5.0;
  aimAt3D(vSim, b1.x, b1.y, b1.z);
  vSim.activeWeapon = "silver_stake";
  vSim.unlockedWeapons.push("silver_stake");
  vSim.consumeEvents();
  vSim.step(0.02, { fire: true });
  assert.ok(vSim.consumeEvents().some((e) => e.kind === "vampire_dissolve"), "Slaying a vampire must emit vampire_dissolve Silver-Ash event");

  // Verify docs/index.html launch card showcases V2 Overhaul features
  const docsIdx = fs.readFileSync(path.join(rootDir, "docs/index.html"), "utf8");
  assert.ok(docsIdx.includes("V2 OVERHAUL") && /Budapest\s+Mirror\s+Ballroom/.test(docsIdx), "docs/index.html must showcase V2 Overhaul highlights");
  console.log("PASS 22: Playable 1887 B&W Burning Windmill 3-tier escape, Silver-Ash dissolve VFX & docs/index.html V2 card");
}

// Suite 23: Physical 3D Collectible Sacred Relic Pedestals (Vatican, Transylvania, Windmill) + Bonus Essence + True Ending Unlock
{
  assert.equal(WORLD_RELIC_PEDESTALS.length, 3, "Must place all 3 physical 3D Sacred Relic pedestals in the world");
  const sim = new VanHelsingSimulation();
  const renderer = new VanHelsingRenderer3D(null);

  // 1) Claim Torn Valerious Scroll physically from Vatican Archive Pedestal
  sim.enterVaticanSanctuary(false);
  const pScroll = WORLD_RELIC_PEDESTALS.find((r) => r.key === "vaticanTornScroll");
  sim.x = pScroll.x;
  sim.z = pScroll.z + 1.0;
  assert.ok(sim.interactionPrompt && sim.interactionPrompt.includes("+35 Essence"), "Approaching 3D relic pedestal must show pickup prompt");
  const e0 = sim.essence;
  sim.step(0.02, { interact: true });
  assert.equal(sim.relics.vaticanTornScroll, true, "Interacting with Vatican 3D pedestal must claim Torn Scroll");
  assert.equal(sim.essence, e0 + 35, "Physical 3D relic discovery must award +35 bonus Essence");
  renderer.render(sim, 0.016);

  // 2) Claim Valerious Crest Shard physically in Transylvania Village
  sim.enterTransylvaniaHub(false);
  const pCrest = WORLD_RELIC_PEDESTALS.find((r) => r.key === "valeriousCrestShard");
  sim.x = pCrest.x;
  sim.z = pCrest.z + 1.0;
  sim.step(0.02, { interact: true });
  assert.equal(sim.relics.valeriousCrestShard, true);
  renderer.render(sim, 0.016);

  // 3) Claim Blessed Rosarium physically in Frankenstein Windmill Lab
  sim.enterWindmillLab(false);
  const pRos = WORLD_RELIC_PEDESTALS.find((r) => r.key === "blessedRosarium");
  sim.x = pRos.x;
  sim.z = pRos.z + 1.0;
  sim.step(0.02, { interact: true });
  assert.equal(sim.relics.blessedRosarium, true);
  assert.equal(sim.relicCount, 3, "Exploring all 3 physical 3D pedestals must reach 3/3 Sacred Relics for True Ending");
  renderer.render(sim, 0.016);
  console.log("PASS 23: Physical 3D collectible Sacred Relic pedestals (Vatican, Village, Windmill), radar & +35 Essence");
}

console.log("All 23 Van Helsing Complete V2 Overhaul test suites passed!");
