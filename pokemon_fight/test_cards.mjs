import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { HEROES, ART } = require("../docs/pokemon_fight/app.js");

test("Both designated second-batch cards are playable alongside the original favorites", () => {
  for (const file of ["IMG_0733.jpeg", "IMG_0736.jpeg"]) {
    const entry = Object.entries(ART).find(([, art]) => art.file.endsWith(file));
    assert.ok(entry, file + " must have illustration metadata");
    assert.ok(HEROES.some(hero => hero.id === entry[0]), file + " must be controllable");
  }
  assert.equal(HEROES.length, 8);
  assert.ok(HEROES.some(hero => hero.id === "steelix"));
  assert.ok(HEROES.some(hero => hero.id === "duskull"));
});

const { ArenaGame, UPGRADES, STAGES } = require("../docs/pokemon_fight/app.js");
const dt = 1 / 60;
function artFor(file) {
  const entry = Object.entries(ART).find(([, art]) => art.file.endsWith(file));
  assert.ok(entry, file + " must be registered");
  return entry[0];
}
function target(art, kind = "shooter") {
  return { id: 900, art, kind, x: 500, y: 360, radius: 17, hp: 10000, maxHp: 10000,
    cooldown: 0, hurt: 0, shield: 0, energy: 0, revive: 0, timer: 0, turn: 0, facing: Math.PI / 2 };
}
function advance(game, seconds) { for (let i = 0; i < seconds * 60; i++) game.step(dt); }

test("The two new playable cards fire their own distinct automatic weapons", () => {
  for (const [file, kind] of [["IMG_0733.jpeg", "gust"], ["IMG_0736.jpeg", "psychic"]]) {
    const id = artFor(file);
    const game = new ArenaGame({ character: id, buddy: null, difficulty: "relaxed", seed: 17 });
    game.bossArrived = true; game.player.energy = 0;
    const dummy = target("spewpa"); dummy.timer = 100;
    game.enemies = [dummy]; advance(game, 0.15);
    assert.ok(game.shots.some(shot => shot.ally && shot.kind === kind), id);
    advance(game, 1.5);
    assert.ok(dummy.hp < dummy.maxHp, id + " must damage an enemy without an attack button");
  }
});

test("New buddies automatically learn two independent offensive upgrades", () => {
  for (const file of ["IMG_0733.jpeg", "IMG_0736.jpeg"]) {
    const id = artFor(file);
    const game = new ArenaGame({ character: id, buddy: id, difficulty: "relaxed", seed: 17 });
    for (const time of [27.99, 57.99]) {
      game.elapsed = time; game.step(dt);
      assert.equal(game.phase, "upgrade");
      assert.equal(game.upgradeChoices.length, 3);
      game.chooseUpgrade(game.upgradeChoices[0].id);
    }
    assert.equal(new Set(game.buddyUpgrades).size, 2);
    assert.ok(game.buddyUpgrades.every(upgrade => UPGRADES.find(item => item.id === upgrade)?.category === "attack"));
  }
});

test("The three enemy cards cast acid pools, meteor crosses and slowing bubbles instead of one shared shot", () => {
  const signatures = [];
  for (const [file, kind] of [["IMG_0732.jpeg", "shooter"], ["IMG_0737.jpeg", "guard"], ["IMG_0738.jpeg", "shooter"]]) {
    const game = new ArenaGame({ character: "steelix", buddy: null, difficulty: "relaxed", seed: 17 });
    game.bossArrived = true; game.player.energy = -1000; game.player.cooldown = 1000;
    game.enemies = [target(artFor(file), kind)]; game.step(dt);
    if (file === "IMG_0732.jpeg") assert.ok(game.hazards.some(hazard => hazard.payload === "acid" && !hazard.fired));
    if (file === "IMG_0737.jpeg") assert.equal(game.hazards.filter(hazard => hazard.payload === "meteor" && hazard.kind === "line").length, 2);
    if (file === "IMG_0738.jpeg") assert.ok(game.shots.some(shot => !shot.ally && shot.kind === "bubble"));
    signatures.push(game.hazards.map(item => item.payload).join(",") + "/" + game.shots.map(item => item.kind).join(","));
  }
  assert.equal(new Set(signatures).size, 3);
});

test("New enemies appear in the actual adventure encounter configuration", () => {
  const assigned = STAGES.flatMap(stage => Object.values(stage.enemyArt));
  for (const file of ["IMG_0732.jpeg", "IMG_0737.jpeg", "IMG_0738.jpeg"]) assert.ok(assigned.includes(artFor(file)), file);
});

test("All original and second-batch illustrations are copied byte-for-byte into the playable build", async () => {
  const fs = await import("node:fs/promises");
  assert.equal(Object.keys(ART).length, 12);
  for (const art of Object.values(ART)) {
    const original = await fs.readFile(new URL("./img/" + art.file, import.meta.url));
    const published = await fs.readFile(new URL("../docs/pokemon_fight/assets/" + art.file, import.meta.url));
    assert.ok(original.equals(published), art.file);
  }
});

test("The sky fan upgrade preserves close-range damage while adding its third blade", () => {
  const damage = [];
  for (const upgraded of [false, true]) {
    const game = new ArenaGame({ character: artFor("IMG_0733.jpeg"), buddy: null, difficulty: "relaxed", seed: 17 });
    game.bossArrived = true; game.player.energy = 0;
    if (upgraded) game.upgradesTaken.push("gust-fan");
    const dummy = target("spewpa"); dummy.y = 270; dummy.timer = 100;
    game.enemies = [dummy]; advance(game, 0.7);
    damage.push(dummy.maxHp - dummy.hp);
  }
  assert.ok(damage[0] > 0);
  assert.ok(damage[1] >= damage[0], "A wider attack must not become weaker against the same target: " + damage);
});

test("A bubble hit slows movement briefly, and the slow expires and respects shields", () => {
  for (const shield of [0, 2]) {
    const game = new ArenaGame({ character: "steelix", buddy: null, difficulty: "relaxed", seed: 17 });
    game.bossArrived = true; game.player.shield = shield;
    game.shots = [{ id: 900, kind: "bubble", x: game.player.x, y: game.player.y, vx: 0, vy: 0,
      life: 1, damage: 1, ally: false, color: "#72d9ee", splash: 0, radius: 12 }];
    game.step(dt);
    assert.equal((game.player.slow ?? 0) > 0, shield === 0);
    const x = game.player.x;
    for (let i = 0; i < 12; i++) game.step(dt, { x: 1, y: 0 });
    assert.ok(Math.abs(game.player.x - x - 188 * 0.2 * (shield ? 1 : 0.65)) < 0.1);
    advance(game, 1.5);
    assert.equal(game.player.slow ?? 0, 0);
  }
});

test("Acid pools give a warning before damage, linger, and expire while pause freezes them", () => {
  const game = new ArenaGame({ character: "steelix", buddy: null, difficulty: "relaxed", seed: 17 });
  game.bossArrived = true; game.player.energy = -1000; game.player.cooldown = 1000;
  const caster = target(artFor("IMG_0732.jpeg"));
  game.enemies = [caster]; game.step(dt); caster.timer = 100;
  assert.equal(game.player.hp, game.player.maxHp);
  const pool = game.hazards[0];
  game.pause(); const warning = pool.wait; advance(game, 3);
  assert.equal(pool.wait, warning); game.resume();
  advance(game, 2.1);
  assert.ok(pool.fired && pool.life > 0);
  assert.ok(game.player.hp < game.player.maxHp);
  game.player.x = 850; advance(game, 4);
  assert.equal(game.hazards.length, 0);
});
