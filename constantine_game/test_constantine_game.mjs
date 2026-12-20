import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const require = createRequire(import.meta.url);
const ConstantineGame = require("../docs/constantine_game/app.js");

const {
  ADS_CAMERA_TARGET,
  BEEMAN_BENCH_POS,
  CAMERA_PRESETS,
  ConstantineFpsSimulation,
  ConstantineRenderer3D,
  WATER_CONDUITS,
  WORLD_RADIUS,
  computeBackFollowCameraPose,
  parseSaveData,
  resolveAntiClipCamera,
  serializeSaveData
} = ConstantineGame;

function aimAt(sim, tx, tz) {
  sim.yaw = Math.atan2(-(tx - sim.x), -(tz - sim.z));
  sim.pitch = 0;
}

function advanceAllDialogue(sim) {
  let guard = 0;
  while (sim.phase === "dialogue" && guard < 20) {
    sim.advanceDialogue();
    guard += 1;
  }
}

// Suite 1: Build sync, ASCII purity, and docs/index.html last-card placement
{
  execFileSync("node", [path.join(__dirname, "ts/build.mjs"), "--check"], { stdio: "pipe" });
  const appJs = fs.readFileSync(path.join(rootDir, "docs/constantine_game/app.js"), "utf8");
  for (let i = 0; i < appJs.length; i += 1) {
    assert.ok(appJs.charCodeAt(i) <= 127, `Non-ASCII byte at offset ${i}`);
  }

  const indexHtml = fs.readFileSync(path.join(rootDir, "docs/index.html"), "utf8");
  const cardMatches = [...indexHtml.matchAll(/<a class="card active" href="([^"]+)">/g)].map(
    (m) => m[1]
  );
  assert.ok(cardMatches.length >= 2, "docs/index.html should list multiple games");
  assert.equal(
    cardMatches[cardMatches.length - 1],
    "constantine_game/index.html",
    "Constantine game card must be at the end of the list in docs/index.html"
  );
  console.log("PASS 1: Build sync, ASCII check, and docs/index.html card ordering");
}

// Suite 2: Movement, wall sliding, LA-only rubble gate, and world perimeter clamp
{
  const sim = new ConstantineFpsSimulation();
  sim.startNewGame();
  sim.enterCityFromPrologue();
  advanceAllDialogue(sim);
  assert.equal(sim.phase, "explore");

  // Facing North (yaw = 0) moves toward -Z
  sim.x = 0;
  sim.z = 8;
  sim.yaw = 0;
  sim.step(0.1, { forward: 1 });
  assert.ok(sim.z < 7.5, "Moving forward at yaw=0 must decrease Z");

  // World perimeter clamp
  sim.x = WORLD_RADIUS + 20;
  sim.z = 0;
  sim.step(0.05, { forward: 1 });
  assert.ok(Math.hypot(sim.x, sim.z) <= WORLD_RADIUS, "Player must clamp inside WORLD_RADIUS");

  // LA-only rubble gate blocks (-51, -26.3) in LA, but opens in Hell
  sim.act1Stage = "scan_anomalies";
  sim.realm = "la";
  sim.x = -51.0;
  sim.z = -24.8;
  sim.yaw = 0;
  for (let i = 0; i < 15; i += 1) sim.step(0.05, { forward: 1 });
  assert.ok(sim.z > -26.0, "LA-only rubble gate must block movement in Rainy LA");

  sim.realm = "hell";
  sim.soulAnchor = 22;
  for (let i = 0; i < 20; i += 1) sim.step(0.05, { forward: 1 });
  assert.ok(sim.z < -27.5, "Hell realm must allow walking through rubble gate onto Hell spirit bridge");
  console.log("PASS 2: Movement, collision sliding, perimeter clamp, and realm-gated rubble");
}

// Suite 3: Back-follow camera presets, ADS shoulder zoom, and anti-clip pull-in
{
  const sim = new ConstantineFpsSimulation();
  sim.startNewGame();
  sim.enterCityFromPrologue();
  advanceAllDialogue(sim);

  assert.equal(sim.cameraPreset, "normal");
  assert.equal(sim.cycleCameraPreset(), "wide");
  assert.equal(sim.cycleCameraPreset(), "close");
  assert.equal(sim.cycleCameraPreset(), "normal");

  const hipPose = computeBackFollowCameraPose(sim);
  assert.equal(hipPose.fov, CAMERA_PRESETS.normal.fov);
  const hipCone = sim.softLockConeRad;

  for (let i = 0; i < 10; i += 1) sim.step(0.04, { ads: true });
  assert.equal(sim.adsBlend, 1, "Holding ADS should reach full blend");
  const adsPose = computeBackFollowCameraPose(sim);
  assert.equal(adsPose.fov, ADS_CAMERA_TARGET.fov, "ADS should tighten FOV to 54");
  assert.ok(adsPose.distanceFromHero < hipPose.distanceFromHero, "ADS must pull camera closer");
  assert.ok(sim.softLockConeRad < hipCone, "ADS must tighten soft lock-on cone");

  // Anti-clip check against Beeman building (minX=-18.5, maxX=-10.5, minZ=-11, maxZ=2)
  const clipped = resolveAntiClipCamera(-9.6, -4.0, -14.5, -4.0, 2.8, "la");
  assert.equal(clipped.clipped, true, "Camera backing into Beeman building must be clip-clamped");
  assert.ok(clipped.x > -11.2, "Clamped camera must stay outside building wall");
  console.log("PASS 3: Back-follow camera presets, ADS shoulder zoom, and anti-clip");
}

// Suite 4: Water-Conduit dual-realm switch, Hell Beacon refill, and friendly Soul Anchor expiry
{
  const sim = new ConstantineFpsSimulation();
  sim.startNewGame();
  sim.enterCityFromPrologue();
  advanceAllDialogue(sim);

  // Far from conduit cannot switch
  assert.equal(sim.beginRealmTransition("conduit_act1"), false);

  const conduit = WATER_CONDUITS.find((c) => c.id === "conduit_act1");
  assert.ok(conduit, "Act 1 Water Conduit must exist");
  sim.x = conduit.x + 1.0;
  sim.z = conduit.z + 0.5;
  sim.step(0.02, { interact: true });
  assert.equal(sim.phase, "realm_transition");

  for (let i = 0; i < 20; i += 1) sim.step(0.08, {});
  advanceAllDialogue(sim);
  assert.equal(sim.phase, "explore");
  assert.equal(sim.realm, "hell");
  assert.equal(sim.realmBlend, 1);

  // Drain anchor slightly, shoot Hell Beacon to verify time refill
  sim.step(5.0, {}); // clamped internally to 0.1s per step, so loop
  for (let i = 0; i < 60; i += 1) sim.step(0.1, {});
  const beforeBeacon = sim.soulAnchor;
  assert.ok(beforeBeacon < 17, "Soul Anchor must drain in Hell");

  const beacon = sim.targets.find((t) => t.id === "act1_hell_beacon");
  sim.x = beacon.x;
  sim.z = beacon.z + 5.0;
  aimAt(sim, beacon.x, beacon.z);
  sim.step(0.02, {});
  assert.equal(sim.aimTargetId, "act1_hell_beacon");
  sim.step(0.02, { fire: true });
  assert.equal(beacon.destroyed, true, "Sidearm shot should shatter 16-HP Hell Beacon");
  assert.ok(sim.soulAnchor > beforeBeacon, "Shattering Hell Beacon must restore Soul Anchor time");

  // Expire Soul Anchor completely -> friendly snap back to LA with -20 Shield
  const shieldBefore = sim.soulShield;
  for (let i = 0; i < 260 && sim.realm === "hell"; i += 1) sim.step(0.1, {});
  assert.equal(sim.realm, "la", "Expired Soul Anchor must safely snap player back to LA");
  assert.ok(sim.soulShield < shieldBefore, "Expiry should deal friendly Soul Shield penalty");
  assert.ok(sim.soulShield > 0, "Expiry must not insta-kill full-shield player");
  console.log("PASS 4: Water-Conduit transition, Hell Beacon refill, and friendly Soul Anchor expiry");
}

// Suite 5: Full deterministic Act 1 vertical slice + Beeman Upgrade Bench + Holy Shotgun
{
  const sim = new ConstantineFpsSimulation();
  sim.startNewGame();
  sim.enterCityFromPrologue();
  advanceAllDialogue(sim);

  // Walk into Exorcism Apartment courtyard -> triggers arrival dialogue & scan_anomalies
  sim.x = -42.0;
  sim.z = -20.0;
  sim.step(0.05, {});
  assert.equal(sim.act1Stage, "scan_anomalies");
  advanceAllDialogue(sim);

  // Scan both spectral anomalies with Gold Lighter
  sim.x = -47.5;
  sim.z = -20.5;
  sim.step(0.05, { scan: true });
  assert.equal(sim.act1Stage, "sever_hell_chains", "Scanning both anomalies within 14m must advance to sever_hell_chains");
  advanceAllDialogue(sim);

  // Dive into Hell at Apartment Water Conduit
  const conduit = WATER_CONDUITS.find((c) => c.id === "conduit_act1");
  sim.x = conduit.x + 0.8;
  sim.z = conduit.z + 0.8;
  sim.step(0.02, { interact: true });
  for (let i = 0; i < 20; i += 1) sim.step(0.08, {});
  advanceAllDialogue(sim);
  assert.equal(sim.realm, "hell");

  // Sever both crimson possession chains using ADS weak-point shots
  for (const chainId of ["act1_chain_1", "act1_chain_2"]) {
    const chain = sim.targets.find((t) => t.id === chainId);
    assert.ok(chain && chain.visible, `${chainId} must be visible in Hell`);
    sim.x = chain.x;
    sim.z = chain.z + 5.0;
    aimAt(sim, chain.x, chain.z);
    for (let i = 0; i < 12; i += 1) sim.step(0.04, { ads: true });
    for (let s = 0; s < 4 && !chain.destroyed; s += 1) {
      sim.step(0.02, { ads: true, fire: true });
      for (let w = 0; w < 10; w += 1) sim.step(0.04, { ads: true });
    }
    assert.equal(chain.destroyed, true, `${chainId} should be severed`);
  }
  assert.equal(sim.act1Stage, "banish_possessor");
  advanceAllDialogue(sim);

  // Return to Rainy LA via Water Conduit
  sim.x = conduit.x + 0.8;
  sim.z = conduit.z + 0.8;
  sim.step(0.02, { interact: true });
  for (let i = 0; i < 20; i += 1) sim.step(0.08, {});
  assert.equal(sim.realm, "la");

  // Expose Possessor Shade with Gold Lighter and banish with ADS Silver Sidearm
  const shade = sim.targets.find((t) => t.id === "act1_possessor");
  assert.ok(shade && shade.visible, "Possessor Shade must be visible in LA");
  sim.x = shade.x + 5.0;
  sim.z = shade.z;
  sim.scanCooldown = 0;
  sim.step(0.02, { scan: true });
  assert.ok(shade.exposedTimer > 0, "Truesight scan must expose Possessor Shade");

  for (let s = 0; s < 6 && !shade.destroyed; s += 1) {
    aimAt(sim, shade.x, shade.z);
    for (let i = 0; i < 10; i += 1) sim.step(0.04, { ads: true });
    sim.step(0.02, { ads: true, fire: true });
  }
  assert.equal(shade.destroyed, true, "Possessor Shade must be banished");
  assert.equal(sim.act1Stage, "complete");
  assert.ok(sim.unlockedRelics.includes("shotgun"), "Holy Shotgun must unlock on Act 1 completion");
  assert.equal(sim.activeRelic, "shotgun");
  assert.equal(sim.phase, "dialogue");
  advanceAllDialogue(sim);
  assert.equal(sim.phase, "victory_finale");

  // Free Roam + Beeman Upgrade Bench
  sim.enterFreeRoam();
  assert.equal(sim.phase, "explore");
  sim.x = BEEMAN_BENCH_POS.x + 1.0;
  sim.z = BEEMAN_BENCH_POS.z + 1.0;
  sim.step(0.02, { interact: true });
  assert.equal(sim.phase, "upgrade_bench");
  assert.ok(sim.essence >= 60, "Act 1 rewards should afford an upgrade");
  assert.equal(sim.buyUpgrade("firepower"), true);
  assert.equal(sim.upgrades.firepower, 2);
  assert.equal(sim.shotgunDamage, 50);
  sim.closeUpgradeBench();
  assert.equal(sim.phase, "explore");
  console.log("PASS 5: Full deterministic Act 1 playthrough, Holy Shotgun unlock, and Beeman Upgrades");
}

// Suite 6: Save/Load round-trip, malformed JSON resilience, and headless Renderer3D safety
{
  const sim = new ConstantineFpsSimulation();
  sim.startNewGame();
  sim.essence = 145;
  sim.completedActs = ["act1"];
  sim.unlockedRelics = ["sidearm", "shotgun"];
  sim.activeRelic = "shotgun";
  sim.upgrades.soul_anchor = 2;
  const serialized = serializeSaveData(sim.toSaveData());
  const parsed = parseSaveData(serialized);
  assert.ok(parsed);
  assert.equal(parsed.essence, 145);
  assert.equal(parsed.activeRelic, "shotgun");
  assert.equal(parsed.upgrades.soul_anchor, 2);
  assert.equal(parseSaveData("{not valid json"), null);
  assert.equal(parseSaveData(JSON.stringify({ version: 99 })), null);

  const renderer = new ConstantineRenderer3D(null);
  assert.equal(renderer.webglAvailable, false);
  renderer.resize(1280, 720);
  renderer.render(sim, 0.016);
  assert.ok(renderer.lastCameraPose !== null, "Headless render should still compute camera pose safely");
  console.log("PASS 6: Save persistence and headless Renderer3D safety");
}

// Suite 7: Movie guidance system (caseSteps, contextual tips, H hint pulse, popups & shake)
{
  const sim = new ConstantineFpsSimulation();
  sim.startNewGame();
  sim.enterCityFromPrologue();
  advanceAllDialogue(sim);

  assert.equal(sim.caseSteps.length, 4);
  assert.equal(sim.caseSteps[0].status, "active");
  assert.ok(sim.activeTipText.includes("TIP:"), "Active tip bar should always guide the player");
  assert.equal(sim.objectiveWaypoint.label, "ST. JUDE COURTYARD");

  sim.step(0.02, { hint: true });
  assert.ok(sim.hintTimer > 4.0, "Pressing H should activate Constantine hint pulse");
  assert.ok(sim.toastText.includes("CONSTANTINE:"), "Hint should surface actionable noir guidance");

  // Firing at Alley Shadow Ward should spawn combat popup, impact shockwave & camera shake
  const ward = sim.targets.find((t) => t.id === "hub_ward_dummy");
  sim.x = ward.x;
  sim.z = ward.z + 5.0;
  aimAt(sim, ward.x, ward.z);
  for (let i = 0; i < 10; i += 1) sim.step(0.04, { ads: true });
  sim.step(0.02, { ads: true, fire: true });
  assert.ok(sim.cameraShake > 0, "Firing should trigger camera shake");
  assert.ok(sim.floatingPopups.length > 0, "Hitting target should spawn 3D floating damage popup");
  assert.ok(sim.impactBursts.length > 0, "Hitting target should spawn expanding impact shockwave");
  assert.ok(sim.floatingPopups[0].text.includes("CRIT"), "ADS shot should label CRIT popup");
  console.log("PASS 7: Case steps, contextual tips, H hint pulse, combat popups, and camera shake");
}

// Suite 8: Bilingual EN/ZH in-game language switching, live dialogue re-translation, persistence & ASCII source guard
{
  const sim = new ConstantineFpsSimulation();
  sim.startNewGame();
  sim.enterCityFromPrologue();
  assert.equal(sim.language, "en");
  assert.equal(sim.phase, "dialogue");
  const enSpeaker = sim.activeDialogueLine.speaker;
  assert.equal(enSpeaker, "CHAS KRAMER");

  // Toggle to Chinese mid-dialogue -> active dialogue must switch immediately!
  assert.equal(sim.toggleLanguage(), "zh");
  assert.notEqual(sim.activeDialogueLine.speaker, enSpeaker, "Active dialogue must re-translate immediately");
  assert.ok(sim.activeDialogueLine.text.length > 4);

  advanceAllDialogue(sim);
  assert.ok(sim.objectiveText.includes("\u5723\u88d8\u5fb7"), "Objective banner should be Chinese in zh mode");
  assert.ok(sim.activeTipText.includes("\u63d0\u793a"), "Tactical tip bar should be Chinese in zh mode");
  assert.ok(sim.caseSteps[0].text.includes("\u5ead\u9662"), "Case steps should be Chinese in zh mode");
  assert.ok(sim.objectiveWaypoint.label.includes("\u5723\u88d8\u5fb7"), "3D waypoint should be Chinese in zh mode");

  sim.step(0.02, { hint: true });
  assert.ok(sim.toastText.includes("\u5eb7\u65af\u5766\u4e01"), "Hint toast should be Chinese in zh mode");

  // Save/load round-trip preserves language
  const parsed = parseSaveData(serializeSaveData(sim.toSaveData()));
  assert.ok(parsed);
  assert.equal(parsed.language, "zh", "Saved data must persist selected language");

  // Toggle back to English cleanly
  assert.equal(sim.toggleLanguage(), "en");
  assert.ok(sim.activeTipText.includes("TIP:"), "Switching back to EN must restore English tips");

  // Verify every TypeScript source file in constantine_game/ts/ stays strictly ASCII
  const tsDir = path.join(__dirname, "ts");
  for (const file of fs.readdirSync(tsDir)) {
    if (!file.endsWith(".ts")) continue;
    const text = fs.readFileSync(path.join(tsDir, file), "utf8");
    for (let i = 0; i < text.length; i += 1) {
      assert.ok(text.charCodeAt(i) <= 127, `Non-ASCII byte in ${file} at offset ${i}`);
    }
  }
  console.log("PASS 8: Bilingual EN/ZH in-game switch, live dialogue translation, save persistence, and ASCII source guard");
}

console.log("All 8 Constantine Phase 1 test suites passed!");
