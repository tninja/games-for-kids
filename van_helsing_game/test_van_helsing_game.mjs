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
  ADS_CAMERA_TARGET,
  CAMERA_PRESETS,
  CONFESSION_LINES,
  DIALOGUE_SCRIPTS,
  DYNAMIC_STRINGS,
  FPV_FOV_ADS,
  FPV_FOV_HUMAN,
  MISSION_LINES,
  MUSIC_TRACKS,
  NARRATION_BEATS,
  PARIS_BELL_POS,
  PARIS_CRATE_SPAWNS,
  PARIS_GRAPPLE_ANCHORS,
  UI_STRINGS,
  VATICAN_ALTAR_POS,
  VATICAN_CONFESSION_POS,
  VATICAN_DEPART_POS,
  VATICAN_GARGOYLE_POS,
  WEAPON_RACKS,
  VanHelsingRenderer3D,
  VanHelsingSimulation,
  VanHelsingSoundtrack3D,
  computeDualViewCameraPose,
  getMusicTrackTitleKey,
  parseSaveData,
  resolveAntiClipCamera,
  resolveMusicTheme,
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

  // Step 5: Walk to Transylvania Departure Gate -> plays Act 1 preview narration -> Victory Finale
  sim.x = VATICAN_DEPART_POS.x + 1.0;
  sim.z = VATICAN_DEPART_POS.z;
  sim.step(0.02, { interact: true });
  assert.equal(sim.phase, "narration");
  assert.equal(sim.activeNarrationId, "nar_act1_transylvania");
  sim.advanceNarration();
  assert.equal(sim.phase, "victory_finale");

  // Verify Free Roam & Replay Paris transitions
  sim.enterFreeRoamVatican();
  assert.equal(sim.phase, "explore");
  assert.equal(sim.zone, "vatican_sanctuary");
  sim.replayParisHyde();
  assert.equal(sim.zone, "paris_notre_dame");
  assert.equal(sim.phase, "narration");
  console.log("PASS 5: Vatican Confession, Mission Altar, Secret Armory Loadout, Upgrades, Gargoyle & Departure");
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

  // Finish landing
  for (let i = 0; i < 15; i += 1) sim.step(0.04, {});
  assert.equal(sim.grappleActive, false, "Grapple Swing must land cleanly");
  assert.equal(sim.y, 0);
  assert.ok(sim.grapple.cooldown > 1.0, "Grapple must enter cooldown after landing");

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

// Suite 10: Adaptive Gothic Background Music Soundtrack (7 themes, Hyde enrage tempo, persistence & headless safety)
{
  const themes = Object.keys(MUSIC_TRACKS);
  assert.equal(themes.length, 7, "Should define all 7 gothic soundtrack themes");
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

  // Vatican Cathedral Nave -> Confessional Booth -> Subterranean Secret Armory -> Victory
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
  sim.phase = "victory_finale";
  assert.equal(resolveMusicTheme(sim).theme, "victory");

  // Save/load persists musicMuted & musicVolume, and all 8 movement title keys resolve cleanly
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
  sim.musicMuted = true;
  const parsed = parseSaveData(serializeSaveData(sim.toSaveData()));
  assert.equal(parsed.musicMuted, true, "musicMuted must persist in localStorage save data");
  assert.equal(parsed.musicVolume, "soft", "musicVolume must persist in localStorage save data");
  const bgm = new VanHelsingSoundtrack3D();
  bgm.unlock();
  bgm.syncSim(sim);
  bgm.duck();
  bgm.dispose();
  console.log("PASS 10: Adaptive 7-theme gothic soundtrack, BGM volume presets, Now Playing titles & persistence");
}

console.log("All 10 Van Helsing Phase 1 test suites passed!");
