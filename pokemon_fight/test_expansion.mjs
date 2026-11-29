import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { ArenaGame, HEROES, ART, STAGES, UPGRADES } = require("../docs/pokemon_fight/app.js");
const dt = 1 / 60;
function rival(kind = "shooter") {
  return { id: 900, art: "machoke", kind, x: 500, y: 350, radius: 17, hp: 5000, maxHp: 5000,
    cooldown: 0, hurt: 0, shield: 0, energy: 0, revive: 0, timer: 100, turn: 0, facing: Math.PI / 2 };
}
function advance(game, seconds) { for (let i = 0; i < seconds * 60; i++) game.step(dt); }

test("Metagross and Araquanid reuse enemy card art as two additional player and buddy choices", () => {
  assert.equal(HEROES.length, 8);
  for (const character of ["metagross", "araquanid"]) {
    assert.ok(HEROES.some(hero => hero.id === character));
    assert.ok(ART[character]);
    const game = new ArenaGame({ character, buddy: character, difficulty: "relaxed", seed: 29 });
    assert.equal(game.player.art, character); assert.equal(game.buddy.art, character);
    for (const time of [27.99, 57.99]) {
      game.elapsed = time; game.step(dt);
      assert.equal(game.upgradeChoices.length, 3);
      game.chooseUpgrade(game.upgradeChoices[0].id);
    }
    assert.equal(new Set(game.buddyUpgrades).size, 2);
    assert.ok(game.buddyUpgrades.every(id => UPGRADES.find(item => item.id === id)?.category === "attack"));
  }
  assert.equal(Object.keys(ART).length, 12, "Promoting rivals needs no extra photo downloads");
});

test("Player meteor fists break a front shield while player bubbles slow their target", () => {
  for (const [character, kind] of [["metagross", "meteor"], ["araquanid", "bubble"]]) {
    const game = new ArenaGame({ character, buddy: null, difficulty: "relaxed", seed: 29 });
    game.bossArrived = true; game.player.energy = 0;
    const enemy = rival(character === "metagross" ? "guard" : "shooter");
    game.enemies = [enemy]; game.step(dt);
    assert.ok(game.shots.some(shot => shot.ally && shot.kind === kind));
    advance(game, 0.8);
    assert.ok(enemy.hp < enemy.maxHp);
    if (character === "metagross") assert.ok(enemy.guardBroken > 0 && enemy.maxHp - enemy.hp >= 22);
    else assert.ok(enemy.slow > 0);
    game.player.energy = 100; game.step(dt);
    assert.ok(game.player.shield > 0, "Both new automatic specials protect their user");
  }
});

test("Five new adventures keep the original IDs and add distinct maps, scenery and leaders", () => {
  assert.equal(STAGES.length, 10);
  assert.deepEqual(STAGES.slice(0, 5).map(stage => stage.name), ["Meadow Camp", "Moonlit Woods", "Crystal Quarry", "Ember Ruins", "Sky Temple"]);
  assert.deepEqual(STAGES.slice(5).map(stage => stage.id), [5, 6, 7, 8, 9]);
  assert.equal(new Set(STAGES.map(stage => JSON.stringify(stage.cover))).size, 10);
  assert.equal(new Set(STAGES.map(stage => stage.theme)).size, 10);
  assert.equal(new Set(STAGES.map(stage => stage.boss.style)).size, 10);
  for (const stage of STAGES.slice(5)) {
    const game = new ArenaGame({ character: "metagross", buddy: "araquanid", stage: stage.id, difficulty: "relaxed", seed: 29 });
    assert.equal(game.level.id, stage.id);
    assert.ok(game.walkable(game.player, game.player.radius));
    assert.ok(game.walkable(game.buddy, game.buddy.radius));
  }
});

test("The new projectile leaders emit their own hostile bubbles, gusts and psychic spirals", () => {
  for (const [id, kind] of [[7, "bubble"], [8, "gust"], [9, "psychic"]]) {
    const game = new ArenaGame({ character: "steelix", buddy: null, stage: id, difficulty: "relaxed", seed: 29 });
    game.elapsed = 89.99; game.upgradeRound = 2; game.player.energy = -1000; game.player.cooldown = 1000;
    game.step(dt);
    assert.equal(game.level.id, id);
    game.boss.timer = 0; game.step(dt);
    assert.ok(game.hazards.some(hazard => !hazard.fired && hazard.payload === kind));
    Object.assign(game.player, { x: 900, y: 510 });
    advance(game, 2.15);
    assert.ok(game.shots.some(shot => !shot.ally && shot.kind === kind), kind);
  }
});

test("Friendly Araquanid bubbles can catch a moving rival without manual aiming", () => {
  const game = new ArenaGame({ character: "araquanid", buddy: null, difficulty: "relaxed", seed: 29 });
  game.bossArrived = true; game.player.energy = 0;
  const enemy = rival(); enemy.y = 260;
  game.enemies = [enemy]; game.step(dt); game.player.cooldown = 1000;
  for (let i = 0; i < 90; i++) { enemy.x += 85 * dt; game.step(dt); }
  assert.ok(enemy.hp < enemy.maxHp, "A slow bubble volley must reach a laterally moving rival");
  assert.ok(enemy.slow > 0);
  const hostile = new ArenaGame({ character: "steelix", buddy: null, difficulty: "relaxed", seed: 29 });
  hostile.bossArrived = true;
  const bubble = { id: 901, kind: "bubble", x: 500, y: 200, vx: 100, vy: 0, life: 2,
    damage: 1, ally: false, color: "#72d9ee", radius: 12, splash: 0 };
  hostile.shots = [bubble]; advance(hostile, 0.2);
  assert.equal(bubble.vx, 100); assert.equal(bubble.vy, 0, "Hostile bubbles keep their straight trajectory");
});
