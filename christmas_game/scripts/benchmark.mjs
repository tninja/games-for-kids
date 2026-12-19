// CPU proxy only. No DOM, GPU, audio, texture uploads or shader compilation.
// Run from the repo root after building. Pass an optional baseline bundle path.
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { performance } from "node:perf_hooks";
import { Frustum, Matrix4 } from "three";

const require = createRequire(import.meta.url);
const stress = process.argv[2] === "--stress";
const game = require(!stress && process.argv[2] ? resolve(process.argv[2]) : "../../docs/christmas_game/app.js");
// node --expose-gc christmas_game/scripts/benchmark.mjs --stress
if (stress) {
  if (!global.gc) throw new Error("Use --expose-gc for comparable heap readings.");
  const view = new game.ChristmasRenderer3D(null);
  const sim = new game.ChristmasFpsSimulation();
  sim.enterVillage();
  sim.setCoopMode(true);
  const zones = ["plaza", "ice_cavern", "jingle_square", "cheese_cabin", "church_cupertino"];
  for (let i = 0; i < 54000; i++) {
    if (i % 600 === 0) {
      sim.visitZone(zones[i / 600 % 5]);
      view.setQuality(["high", "medium", "low"][i / 600 % 3]);
      view.resize(i % 1200 === 0 ? 375 : 844, i % 1200 === 0 ? 667 : 390);
    }
    sim.step(1 / 60, { turnDelta: 0.002, action: i % 90 === 0, p2Action: i % 65 === 0 });
    sim.drainSounds();
    view.render(sim);
    if (i % 9000 === 8999) {
      global.gc();
      let objects = 0;
      view.scene.traverse(() => objects++);
      console.log({ seconds: (i + 1) / 60, objects, heapMiB: Math.round(process.memoryUsage().heapUsed / 1048576) });
    }
  }
  view.dispose();
}
const cases = stress ? [] : ["plaza", "bells", "finale"];
const samples = 300;
const warmup = 60;
for (const location of cases) {
  const sim = new game.ChristmasFpsSimulation();
  const view = new game.ChristmasRenderer3D(null);
  view.resize(1280, 720);
  sim.enterVillage();
  if (location === "bells") {
    sim.visitZone("jingle_square");
    sim.setCoopMode(true);
  }
  if (location === "finale") {
    sim.phase = "tree_finale";
    sim.finaleUnlocked = true;
    sim.ornamentsCollected = new Set(["ornament_bell", "ornament_ribbon", "ornament_star", "ornament_crystal"]);
  }
  const frustum = new Frustum();
  const matrix = new Matrix4();
  const durations = [];
  let visible = 0;
  let peak = 0;
  const count = o => {
    if (o.isMesh && (!o.frustumCulled || frustum.intersectsObject(o))) visible++;
  };
  for (let i = -warmup; i < samples; i++) {
    const start = performance.now();
    sim.step(1 / 60, {});
    if (location === "finale") sim.finaleSeconds = Math.max(0, i) * 10.87 / samples;
    view.render(sim);
    view.scene.updateMatrixWorld();
    view.camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(matrix.multiplyMatrices(view.camera.projectionMatrix, view.camera.matrixWorldInverse));
    visible = 0;
    view.scene.traverseVisible(count);
    const elapsed = performance.now() - start;
    if (i >= 0) {
      durations.push(elapsed);
      peak = Math.max(peak, visible);
    }
  }
  durations.sort((a, b) => a - b);
  const ms = percentile => durations[Math.floor(percentile * samples)].toFixed(2);
  console.log(location, "CPU median", ms(.5), "ms, p95", ms(.95), "ms, peak meshes in frustum", peak);
}
