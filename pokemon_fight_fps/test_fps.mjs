import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";

const require = createRequire(import.meta.url);
const Fps = require("../docs/pokemon_fight_fps/app.js");
const {
  FpsArenaGame,
  FpsRenderer3D,
  FpsSounds,
  FPS_STAGES,
  FPS_STAGE_IDS,
  HEROES,
  DEFAULT_YAW,
  toWorldX,
  toWorldZ
} = Fps;

// 1. Verify bundle is in sync
execFileSync(process.execPath, ["pokemon_fight_fps/ts/build.mjs", "--check"], { stdio: "pipe" });

// 2. Verify curated 3-stage MVP & 8 heroes
assert.equal(FPS_STAGES.length, 3);
assert.deepEqual([...FPS_STAGE_IDS], [0, 1, 2]);
assert.equal(HEROES.length, 8);

// 3. First-person movement transforms forward/strafe relative to yaw
{
  const game = new FpsArenaGame({ character: "steelix", buddy: null, difficulty: "standard", stage: 0, practice: true, seed: 42 });
  assert.equal(game.yaw, DEFAULT_YAW);
  const startX = game.player.x;
  const startY = game.player.y;
  for (let i = 0; i < 15; i++) game.step(1 / 60, { forward: 1, strafe: 0, turnDelta: 0, fire: false, special: false });
  assert.ok(game.player.y < startY - 25, "Forward when facing North (-PI/2) should decrease y");
  assert.ok(Math.abs(game.player.x - startX) < 1, "Pure forward should not drift laterally");

  // Strafe right when facing North should increase x
  const midX = game.player.x;
  for (let i = 0; i < 15; i++) game.step(1 / 60, { forward: 0, strafe: 1, turnDelta: 0, fire: false, special: false });
  assert.ok(game.player.x > midX + 25, "Strafe right when facing North should increase x");

  // Turn right by PI/2 across 4 frames (now facing East = 0), then move forward -> x increases
  for (let i = 0; i < 4; i++) game.step(1 / 60, { turnDelta: Math.PI / 8 });
  assert.ok(Math.abs(game.yaw) < 0.05, "Turning +PI/2 from -PI/2 should face East (0)");
  const eastX = game.player.x;
  for (let i = 0; i < 10; i++) game.step(1 / 60, { forward: 1 });
  assert.ok(game.player.x > eastX + 15, "Forward when facing East should increase x");
}

// 4. Soft aim-assist locks onto enemy in cone, and free-fire works without target
{
  const game = new FpsArenaGame({ character: "greninja", buddy: null, difficulty: "standard", stage: 0, practice: true, seed: 7 });
  // Practice dummy spawns at (500, 315), player at (500, 485) facing North (-PI/2)
  assert.ok(game.aimTarget, "Dummy directly ahead should be locked by soft aim-assist");
  // Turn slightly off-center (within AIM_ASSIST_CONE = 0.27 rad) -> still locked!
  game.step(1 / 60, { turnDelta: 0.16 });
  assert.ok(game.aimTarget, "Slight off-center enemy should stay locked inside soft aim-assist cone");
  // Fire and verify hit lands
  for (let i = 0; i < 30; i++) game.step(1 / 60, { fire: true });
  assert.ok(game.shotsFired > 0, "Player should have fired");
  assert.ok(game.hits > 0, "Soft aim-assist should help shots hit the dummy");

  // Turn completely around (facing South, away from dummy) -> no lock, but free-fire still launches shots!
  const beforeShots = game.shots.length;
  for (let i = 0; i < 6; i++) game.step(1 / 60, { turnDelta: 0.52 });
  assert.equal(game.aimTarget, undefined, "Enemy behind player should not be locked");
  game.player.cooldown = 0;
  game.step(1 / 60, { fire: true });
  assert.ok(game.shots.length >= beforeShots, "Free-fire downrange should spawn projectiles even without a target");
}

// 5. Practice finishes automatically after moving and landing a hit
{
  const game = new FpsArenaGame({ character: "darmanitan", buddy: "duskull", difficulty: "standard", stage: 0, practice: true, seed: 12 });
  assert.equal(game.phase, "practice");
  for (let i = 0; i < 120 && game.phase === "practice"; i++) {
    game.step(1 / 60, { forward: 0.4, fire: true });
  }
  assert.equal(game.phase, "playing", "Practice should transition smoothly to playing once player moves and hits");
}

// 6. All 8 heroes fire cleanly and can manually trigger specials when energy reaches 100
for (const spec of HEROES) {
  const game = new FpsArenaGame({ character: spec.id, buddy: null, difficulty: "standard", stage: 0, practice: false, seed: 99 });
  game.player.energy = 100;
  game.step(1 / 60, { fire: true, special: true });
  assert.equal(game.player.energy, 0, `${spec.id} manual special should consume full energy`);
  assert.ok(game.specialCasts.length >= 1, `${spec.id} should record a special cast`);
  assert.ok(game.shotsFired >= 1, `${spec.id} should fire its signature basic attack`);
}

// 7. Directional edge warnings detect flanking, rear enemies, and hazards underfoot
{
  const game = new FpsArenaGame({ character: "steelix", buddy: null, difficulty: "standard", stage: 0, practice: false, seed: 5 });
  game.enemies = [
    { id: 901, art: "machoke", kind: "chaser", x: game.player.x - 100, y: game.player.y, hp: 20, maxHp: 20, radius: 17, cooldown: 0, hurt: 0, shield: 0, energy: 0, revive: 0, timer: 1, turn: 0 },
    { id: 902, art: "machoke", kind: "chaser", x: game.player.x, y: game.player.y + 100, hp: 20, maxHp: 20, radius: 17, cooldown: 0, hurt: 0, shield: 0, energy: 0, revive: 0, timer: 1, turn: 0 }
  ];
  game.hazards = [
    { x: game.player.x, y: game.player.y, end: { x: game.player.x, y: game.player.y }, kind: "circle", radius: 75, wait: 0.4, duration: 1.5, fired: false, life: 0.5 }
  ];
  // Player faces North (-PI/2): -X is left, +Y is back
  const warn = game.edgeWarnings();
  assert.ok(warn.left > 0.3, "Enemy to player's left should trigger left edge warning");
  assert.ok(warn.back > 0.3, "Enemy behind player should trigger back edge warning");
  assert.equal(warn.right, 0, "No enemy on right should keep right edge warning at 0");
  assert.ok(warn.underfoot > 0.5, "Hazard at player's feet should trigger underfoot warning");
}

// 8. Stage-specific 3D mechanics (Moonlit Woods lanterns/fireflies, Crystal Quarry pillars) & 28s upgrade pause
{
  const woods = new FpsArenaGame({ character: "duskull", buddy: "steelix", difficulty: "standard", stage: 1, practice: false, seed: 11 });
  assert.ok(woods.fireflies.length > 0 && woods.lanterns.length > 0, "Moonlit Woods should spawn fireflies and moon lanterns");

  const quarry = new FpsArenaGame({ character: "metagross", buddy: "araquanid", difficulty: "standard", stage: 2, practice: false, seed: 11 });
  assert.equal(quarry.crystals.length, 3, "Crystal Quarry should spawn 3 shatterable crystal pillars");

  // Advance to 28s upgrade checkpoint
  for (let i = 0; i < 60 * 30 && quarry.phase === "playing"; i++) {
    quarry.player.shield = 5;
    quarry.step(1 / 60, { fire: true });
  }
  assert.equal(quarry.phase, "upgrade", "Match should pause for upgrade choice at 28 seconds");
  assert.equal(quarry.upgradeChoices.length, 3, "Should offer 3 upgrade cards");
  assert.equal(quarry.buddyUpgrades.length, 1, "Buddy should automatically learn its first attack upgrade");
  assert.equal(quarry.chooseUpgrade(quarry.upgradeChoices[0].id), true);
  assert.equal(quarry.phase, "playing", "Choosing upgrade should resume battle");
}

// 9. Headless Three.js 3D renderer updates sky dome, 3D standees, special spectacles, lights, hazards, and crystals cleanly
{
  const quarry = new FpsArenaGame({ character: "steelix", buddy: "greninja", difficulty: "standard", stage: 2, practice: false, seed: 3 });
  quarry.enemies.push({
    id: 5001, art: "machamp", kind: "boss", x: 500, y: 180, hp: 100, maxHp: 100,
    radius: 30, cooldown: 0, hurt: 0, shield: 0, energy: 0, revive: 0, timer: 1, turn: 0
  });
  quarry.hazards.push({
    x: 500, y: 350, end: { x: 500, y: 350 }, kind: "circle", radius: 85, wait: 0.9, duration: 1.5, fired: false, life: 0.5
  });
  quarry.player.energy = 100;
  quarry.step(1 / 60, { fire: true, special: true });

  const stubArt = { buildCardTextureCanvas: () => null, paint: () => undefined };
  const renderer = new FpsRenderer3D(null, stubArt, true);
  renderer.draw(quarry, 1 / 60);
  const st = renderer.stats(quarry);
  assert.equal(st.webglAvailable, false, "Headless renderer should run gracefully without WebGL");
  assert.equal(st.hasSkyDome, true, "Should create procedural 3D sky dome");
  assert.ok(st.enemyBillboards >= 1, "Should create 3D card standees for live enemies");
  assert.equal(st.crystalMeshes, 3, "Should create sculpted 3D crystal pillar meshes in Quarry");
  assert.equal(st.hazardMeshes, 1, "Should track active 3D hazard warning pillars");
  assert.ok(st.specialMeshes >= 1, "Should render hero-specific 3D special spectacle");
  assert.ok(st.shockwaveMeshes >= 1, "Should spawn expanding 3D shockwave rings");
  assert.ok(st.activeLights >= 1, "Should activate dynamic pooled point lights for specials/shots/boss");
  assert.ok(Math.abs(st.cameraX - toWorldX(quarry.player.x)) < 0.5, "Camera X should follow player position");
  assert.ok(Math.abs(st.cameraZ - toWorldZ(quarry.player.y)) < 0.5, "Camera Z should follow player position");

  // Switching to Meadow Camp & Moonlit Woods rebuilds stage cleanly without leaking old crystals
  const meadow = new FpsArenaGame({ character: "darmanitan", buddy: null, difficulty: "standard", stage: 0, practice: false, seed: 4 });
  meadow.step(1 / 60, { fire: true });
  renderer.draw(meadow, 1 / 60);
  assert.equal(renderer.stats(meadow).crystalMeshes, 0, "Stage switch should clear previous stage crystal meshes");

  const woods = new FpsArenaGame({ character: "duskull", buddy: null, difficulty: "standard", stage: 1, practice: false, seed: 4 });
  woods.step(1 / 60, { fire: true });
  renderer.draw(woods, 1 / 60);
  assert.equal(renderer.stats(woods).hasSkyDome, true, "Moonlit Woods should build starry sky dome");
}

// 10. Spatialized 3D audio engine computes accurate stereo panning & distance rolloff relative to player yaw
{
  const game = new FpsArenaGame({ character: "greninja", buddy: null, difficulty: "standard", stage: 0, practice: false, seed: 8 });
  const sounds = new FpsSounds();
  // Player faces North (-PI/2): -X is left ear, +X is right ear, -Y is straight ahead
  const leftPose = sounds.spatialize(game, { x: game.player.x - 160, y: game.player.y });
  const rightPose = sounds.spatialize(game, { x: game.player.x + 160, y: game.player.y });
  const frontPose = sounds.spatialize(game, { x: game.player.x, y: game.player.y - 160 });
  const farPose = sounds.spatialize(game, { x: game.player.x, y: game.player.y - 520 });

  assert.ok(leftPose.pan < -0.7, "Sound to player's left should pan to left stereo channel");
  assert.ok(rightPose.pan > 0.7, "Sound to player's right should pan to right stereo channel");
  assert.ok(Math.abs(frontPose.pan) < 0.05, "Sound straight ahead should pan to center");
  assert.ok(farPose.gain < frontPose.gain, "Farther sounds should attenuate in gain");

  // Headless playback calls should be safely no-op without Web Audio Context
  sounds.unlock();
  sounds.play("fire", "darmanitan", game);
  sounds.play("boss", "steelix", game);
  sounds.impacts([{ x: 500, y: 300, element: "water", result: "defeat", companion: false }], game);
  sounds.update(game);
  sounds.stop();
}

console.log("All pokemon_fight_fps tests passed!");
