import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";

const require = createRequire(import.meta.url);
const data = require("../../docs/soccer_smart/data.json");
const sim = require("../../docs/soccer_smart/sim_kernel.js");
const App3D = require("../../docs/soccer_smart_3d/app.js");

const {
  SoccerSmart3DApp,
  pitchToWorldX,
  pitchToWorldZ,
  worldToPitch
} = App3D;

// 1. Verify build bundle is in sync
execFileSync(process.execPath, ["soccer_strategy/soccer_smart_3d/ts/build.mjs", "--check"], { stdio: "pipe" });

// 2. Verify pitch <-> 3D metric coordinate roundtrip
{
  const wx = pitchToWorldX(25);
  const wz = pitchToWorldZ(70);
  const [px, py] = worldToPitch(wx, wz);
  assert.ok(Math.abs(px - 25) < 0.01 && Math.abs(py - 70) < 0.01, "Pitch <-> world coordinates must roundtrip cleanly");
}

// 3. Full headless Match Day Cup flow: FPV orientation, shoulder-check scanning, Pro Vision, Overhead toggle, pass commit & rewind
{
  const app = new SoccerSmart3DApp(data, sim, true);
  app.startCupMatch(data.cups[0].matches[0].id);

  // Step through intro -> freeze
  for (let i = 0; i < 40; i++) app.step(1 / 30);
  let snap = app.currentSnapshot();
  assert.equal(
    snap.players.length,
    data.cups[0].matches[0].moments[0].initial_state.players.length,
    "Match Day Cup should spawn every player from the authored 7v7/9v9 moment"
  );
  assert.equal(snap.proVision.enabled, true, "Pro Vision should be active by default");
  assert.ok(app.stadium.stats().proVisionMeshes > 0, "Pro Vision should project 3D cover shadows, pockets, and build-out line");
  assert.equal(app.stadium.stats().hasSkyDome, true);

  // Check left & right shoulders -> triggers Scanned! completion
  const yaw0 = app.camCtrl.effectiveYaw;
  app.camCtrl.setShoulderCheck(-1);
  for (let i = 0; i < 20; i++) app.step(1 / 30);
  assert.ok(Math.abs(app.camCtrl.effectiveYaw - yaw0) > 0.6, "Left shoulder check should turn FPV camera strongly left");
  app.camCtrl.setShoulderCheck(1);
  for (let i = 0; i < 25; i++) app.step(1 / 30);
  app.camCtrl.setShoulderCheck(0);
  for (let i = 0; i < 20; i++) app.step(1 / 30);
  assert.equal(app.camCtrl.telemetry().scannedComplete, true, "Scanning left & right should complete Scanned! check");

  // Toggle Coach Overhead and verify camera smoothly ascends above pitch
  app.camCtrl.toggleMode("overhead");
  for (let i = 0; i < 40; i++) app.step(1 / 30);
  assert.ok(app.stadium.camera.position.y > 25, "Coach Overhead mode should elevate 3D camera high above stadium");
  app.camCtrl.toggleMode("fpv");
  for (let i = 0; i < 40; i++) app.step(1 / 30);
  assert.ok(app.stadium.camera.position.y < 3, "Returning to FPV should bring camera back to eye level");

  // Commit a pass action in Match Day Cup -> triggers 3D kicking boot + turf sparks + ball motion trail!
  const anchors = sim.guidedAnchors(data.cups[0].matches[0].moments[0].initial_state);
  assert.ok(anchors.length >= 2);
  app.commitCupAction(anchors[0][1]);
  app.step(1 / 30);
  const kickStats = app.stadium.stats();
  assert.equal(kickStats.hasKickBoot, true, "First-person 3D kicking boot should be mounted on FPV camera");
  assert.ok(kickStats.trailParticles > 0, "Kicking the ball should emit turf sparks and ball motion trails");
  for (let i = 0; i < 60; i++) app.step(1 / 30);

  // Trigger 3D Goal Celebration -> dynamic goal net ripple + 3D confetti cannons!
  app.stadium.triggerGoalCelebration();
  app.step(1 / 30);
  const goalStats = app.stadium.stats();
  assert.ok(goalStats.netRipple > 0.5, "Goal celebration should animate dynamic goal net ripple");
  assert.ok(goalStats.confettiParticles >= 30, "Goal celebration should launch 3D stadium confetti cannons");

  app.rewindCupBeat();
  app.startCupCoachDemo();
  for (let i = 0; i < 15; i++) app.step(1 / 30);
  assert.equal(app.cameraMode(), "overhead", "Coach Demo should switch cleanly to Coach Overhead view");
}

// 4. Tactical Section (65 scenes) & Continuous Play (24 episodes, 197 nodes) render 3D routes and branch cleanly
{
  const app = new SoccerSmart3DApp(data, sim, true);
  app.startSectionRound(1);
  for (let i = 0; i < 45; i++) app.step(1 / 30); // observe -> decide
  let snap = app.currentSnapshot();
  assert.equal(snap.routes.length, 3, "3-choice tactical scene should render 3 glowing 3D floor routes");
  assert.ok(app.stadium.stats().routeMeshes >= 6, "Each route should expose 3D tube + target beacon for raycasting");

  // Choose route 0 -> animate -> feedback -> retry -> next
  app.selectSceneChoice(0);
  for (let i = 0; i < 75; i++) app.step(1 / 30);
  app.retryCurrentScene();
  app.selectSceneChoice(1);
  for (let i = 0; i < 75; i++) app.step(1 / 30);
  app.advanceScene();
  assert.ok(app.currentSnapshot().players.length >= 2);

  // Continuous Play family 1 (Keeper outlet) branching traversal
  app.startContinuousFamily(1);
  for (let i = 0; i < 45; i++) app.step(1 / 30);
  assert.equal(app.currentSnapshot().routes.length, 3, "Continuous Play root node should render 3 3D routes");
  app.selectSceneChoice(0);
  for (let i = 0; i < 75; i++) app.step(1 / 30);
  app.advanceScene(); // Steps into the chosen branch node!
  for (let i = 0; i < 45; i++) app.step(1 / 30);
  assert.equal(app.currentSnapshot().routes.length, 3, "Branched Continuous Play follow-up node should render 3 fresh 3D routes");
}

// 5. Pro Blind-Scan Challenge: radar suppressed during observe/decide, 3.0s countdown, fast scan bonus & timeout flow
{
  const app = new SoccerSmart3DApp(data, sim, true);
  app.startBlindScanChallenge();
  let st = app.blindScanStatus();
  assert.equal(st.active, true, "Pro Blind-Scan Challenge should be active");
  assert.equal(st.radarHidden, true, "Corner 2D radar must be hidden during observe");
  assert.equal(st.timeLeft, 3.0, "Scan clock should initialize at 3.0 seconds");

  // Step through observe (~1.0s) into decide + perform fast left/right shoulder scan within 3.0s
  for (let i = 0; i < 35; i++) app.step(1 / 30); // now in decide (~0.17s elapsed)
  st = app.blindScanStatus();
  assert.equal(st.radarHidden, true, "Corner 2D radar must stay hidden during decide");
  assert.ok(st.timeLeft < 3.0 && st.timeLeft > 2.2, "3.0s scan clock should count down during decide");

  app.camCtrl.setShoulderCheck(-1);
  for (let i = 0; i < 16; i++) app.step(1 / 30);
  app.camCtrl.setShoulderCheck(1);
  for (let i = 0; i < 20; i++) app.step(1 / 30);
  app.camCtrl.setShoulderCheck(0);
  for (let i = 0; i < 8; i++) app.step(1 / 30);
  assert.equal(app.camCtrl.telemetry().scannedComplete, true, "Fast left/right check should register Scanned! within 3.0s");

  // Pick a choice on time -> animate -> feedback (radar becomes visible again for post-play review)
  app.selectSceneChoice(0);
  st = app.blindScanStatus();
  assert.equal(st.stats.onTimeCount, 1, "Decision before 3.0s should increment onTimeCount");
  assert.equal(st.stats.lastTimedOut, false);
  assert.ok(st.stats.lastDecisionSec !== null && st.stats.lastDecisionSec < 3.0);

  for (let i = 0; i < 75; i++) app.step(1 / 30); // finish animate -> feedback
  st = app.blindScanStatus();
  assert.equal(st.radarHidden, false, "Radar should reappear in feedback for post-play coaching review");

  // Advance to next scene and let 3.0s clock expire -> soft timeout still lets kid decide & learn
  app.advanceScene();
  for (let i = 0; i < 135; i++) app.step(1 / 30); // 1.0s observe + 3.5s decide
  st = app.blindScanStatus();
  assert.equal(st.timedOut, true, "Exceeding 3.0s should mark timedOut");
  assert.equal(st.timeLeft, 0, "Expired scan clock should clamp at 0");

  app.selectSceneChoice(0);
  st = app.blindScanStatus();
  assert.equal(st.stats.lastTimedOut, true, "Late decision should record lastTimedOut");
  assert.equal(st.stats.onTimeCount, 1, "Late decision should not increment onTimeCount");
}

console.log("All soccer_smart_3d tests passed!");
