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

function quietStage(stage, character = "steelix", buddy = null) {
  const game = new ArenaGame({ character, buddy, stage, difficulty: "relaxed", seed: 41 });
  game.bossArrived = true;
  for (const actor of [game.player, ...(game.buddy ? [game.buddy] : [])]) {
    actor.cooldown = 1000; actor.energy = -1000;
  }
  return game;
}

test("Every full-energy move records its caster, target and unique sound without spending early", () => {
  for (const spec of HEROES) {
    const game = quietStage(0, spec.id);
    game.player.energy = 100; game.step(dt);
    assert.equal(game.player.energy, 100); assert.equal(game.specialCasts?.length, 0);
    const target = { ...rival("dummy"), x: 500, y: 390 };
    const targetAtCast = { x: target.x, y: target.y };
    game.enemies = [target]; game.events = []; game.step(dt);
    assert.ok(game.player.energy < 1);
    const cast = game.specialCasts[0];
    assert.equal(cast.hero, spec.id); assert.equal(cast.source, game.player.id);
    assert.equal(cast.companion, false); assert.ok(cast.duration >= 1.4);
    assert.deepEqual(cast.target, targetAtCast, "Snapshot before a roar can push the target away");
    assert.equal(cast.x, spec.id === "darmanitan" ? targetAtCast.x : game.player.x);
    assert.equal(cast.y, spec.id === "darmanitan" ? targetAtCast.y : game.player.y);
    assert.ok(game.events.includes("special-" + spec.id));
    game.pause(); const frozen = JSON.stringify(game.specialCasts); advance(game, 3);
    assert.equal(JSON.stringify(game.specialCasts), frozen);
    game.resume(); game.phase = "upgrade"; advance(game, 3);
    assert.equal(JSON.stringify(game.specialCasts), frozen);
    game.phase = "playing"; advance(game, 2);
    assert.equal(game.specialCasts.length, 0);
  }
});

test("Simultaneous player and buddy specials keep independent presentation and reset for a new round", () => {
  const game = quietStage(0, "metagross", "araquanid");
  game.player.energy = 100; game.buddy.energy = 100;
  game.enemies = [{ ...rival("dummy"), x: 500, y: 390 }]; game.step(dt);
  assert.equal(game.specialCasts?.length, 2);
  assert.deepEqual(game.specialCasts.map(cast => cast.companion), [false, true]);
  game.phase = "practice"; game.finishPractice();
  assert.equal(game.specialCasts.length, 0);
});

test("New hero combinations require both owned skills and buddies unlock them automatically", () => {
  for (const [character, skills, combo] of [
    ["metagross", ["meteor-twins", "meteor-burst"], "meteor-echo"],
    ["araquanid", ["bubble-fan", "bubble-sticky"], "bubble-web"]
  ]) {
    const game = quietStage(0, character, character);
    game.upgradesTaken = [skills[0]];
    assert.equal(game.comboForActor(game.player), undefined);
    game.buddyUpgrades = [skills[1]];
    assert.equal(game.comboForActor(game.player), undefined, "Player cannot borrow a buddy skill");
    game.upgradesTaken.push(skills[1]);
    assert.equal(game.comboForActor(game.player)?.id, combo);
    game.buddyUpgrades = []; game.bossArrived = false;
    for (const time of [27.99, 57.99]) {
      game.elapsed = time; game.step(dt);
      game.chooseUpgrade(game.upgradeChoices[0].id);
    }
    assert.equal(game.comboForActor(game.buddy)?.id, combo);
    assert.ok(game.events.includes("combo"));
    const nextRound = quietStage(0, character);
    assert.equal(nextRound.comboForActor(nextRound.player), undefined);
  }
});

test("Meteor echoes strike after a warning and bubble webs keep slowing after the shot is gone", () => {
  for (const [character, skills, kind] of [
    ["metagross", ["meteor-twins", "meteor-burst"], "meteor-echo"],
    ["araquanid", ["bubble-fan", "bubble-sticky"], "bubble-web"]
  ]) {
    const game = quietStage(0, character);
    game.upgradesTaken = skills; game.player.cooldown = 0;
    const enemy = { ...rival("dummy"), x: 500, y: 390 };
    game.enemies = [enemy];
    for (let i = 0; i < 60 && !game.comboFields?.length; i++) game.step(dt);
    assert.ok(game.comboFields?.some(field => field.kind === kind), character);
    const field = game.comboFields[0];
    game.shots = []; game.bursts = []; game.player.cooldown = 1000;
    enemy.x = field.x + 25; enemy.y = field.y; enemy.slow = 0;
    const hp = enemy.hp;
    if (kind === "meteor-echo") {
      advance(game, 0.15); assert.equal(enemy.hp, hp, "Echo must give its delayed tell");
      advance(game, 0.5); assert.ok(enemy.hp < hp); assert.ok(enemy.guardBroken > 0);
    } else {
      advance(game, 0.2); assert.ok(enemy.hp < hp); assert.ok(enemy.slow > 0);
    }
    game.pause(); const frozen = JSON.stringify(game.comboFields); game.step(dt);
    assert.equal(JSON.stringify(game.comboFields), frozen);
    game.resume(); advance(game, 4);
    assert.equal(game.comboFields.length, 0, "Temporary fields expire without more hits");
  }
});

test("Each second-row adventure has reachable optional tricks and a fresh tutorial transition", () => {
  const kinds = new Set();
  for (const stage of STAGES.slice(5)) {
    const game = quietStage(stage.id);
    assert.equal(game.tricks?.length, 2, stage.name);
    for (const trick of game.tricks) {
      kinds.add(trick.kind);
      assert.ok(game.walkable(trick, game.player.radius));
      const point = { x: 500, y: 485 };
      for (let i = 0; i < 1300 && Math.hypot(point.x - trick.x, point.y - trick.y) > 20; i++) {
        const input = game.navigate(point, trick, game.player.radius);
        game.move(point, input.x * 3, input.y * 3, game.player.radius);
      }
      assert.ok(Math.hypot(point.x - trick.x, point.y - trick.y) < 25);
    }
    const tutorial = new ArenaGame({ character: "steelix", buddy: null, stage: stage.id, practice: true, difficulty: "relaxed", seed: 41 });
    assert.equal(tutorial.tricks.length, 0); tutorial.finishPractice();
    assert.equal(tutorial.tricks.length, 2); assert.equal(tutorial.tricksUsed, 0);
    assert.ok(tutorial.tricks.every(trick => trick.cooldown === 0));
    assert.equal(game.objectiveProgress, 0, "Optional tricks must not finish bonus missions");
  }
  assert.equal(kinds.size, 5);
  assert.equal(quietStage(0).tricks.length, 0);
});

test("Berry baskets heal once per visit, clear nearby acid and respect cooldowns and pause", () => {
  const game = quietStage(5, "steelix", "araquanid");
  const trick = game.tricks?.[0]; assert.ok(trick);
  Object.assign(game.player, { x: trick.x, y: trick.y, hp: 4, energy: 0 });
  Object.assign(game.buddy, { x: trick.x + 70, y: trick.y, hp: 3 });
  const pool = { ...trick, kind: "circle", end: trick, radius: 35, wait: 0, duration: 1, fired: true, life: 2, payload: "acid" };
  game.hazards = [pool]; game.step(dt);
  assert.equal(game.player.hp, 6); assert.equal(game.buddy.hp, 5);
  assert.ok(game.player.energy >= 20); assert.equal(game.hazards.length, 0);
  assert.equal(game.tricksUsed, 1); assert.ok(trick.cooldown > 0);
  game.pause(); const clock = trick.cooldown; advance(game, 1); assert.equal(trick.cooldown, clock);
  game.resume(); advance(game, 26); assert.equal(game.tricksUsed, 1, "Camping cannot repeatedly farm baskets");
  game.player.x += 100; game.step(dt); game.player.x = trick.x; game.step(dt);
  assert.equal(game.tricksUsed, 2);
});

test("Foundry magnets pull and break guards while cliff vents boost movement without teleporting", () => {
  const foundry = quietStage(6);
  const magnet = foundry.tricks?.[0]; assert.ok(magnet);
  const enemy = { ...rival("guard"), x: magnet.x, y: magnet.y - 120, shield: 0 };
  assert.ok(foundry.walkable(enemy, enemy.radius), "Place the rival in the open lane");
  foundry.enemies = [enemy]; Object.assign(foundry.player, { x: magnet.x, y: magnet.y }); foundry.step(dt);
  assert.ok(enemy.y > magnet.y - 120); assert.ok(enemy.guardBroken > 0); assert.ok(enemy.stun > 0);
  assert.ok(enemy.hp < enemy.maxHp);
  const cliffs = quietStage(8, "metagross"); const vent = cliffs.tricks[0];
  Object.assign(cliffs.player, { x: vent.x, y: vent.y }); cliffs.step(dt);
  assert.ok(cliffs.player.tailwind > 0); assert.equal(cliffs.player.x, vent.x);
  const x = cliffs.player.x; cliffs.step(dt, { x: 1, y: 0 });
  assert.ok(cliffs.player.x - x > 180 * dt);
  advance(cliffs, 7); assert.equal(cliffs.player.tailwind, 0);
});

test("Bubble springs stop fast hostile shots and aurora mirrors return them as friendly spirals", () => {
  for (const stage of [7, 9]) {
    const game = quietStage(stage); const trick = game.tricks?.[0]; assert.ok(trick);
    Object.assign(game.player, { x: trick.x, y: trick.y }); game.step(dt);
    assert.ok(trick.active > 0);
    if (stage === 7) assert.ok(game.player.shield > 0);
    const enemy = { ...rival("dummy"), x: 500, y: 310 }; game.enemies = [enemy];
    const shot = { id: 990, x: trick.x - 170, y: trick.y, vx: 12000, vy: 0, life: 1,
      damage: 1, ally: false, color: "#ff94ac", radius: 8, splash: 0, kind: "pellet" };
    const ally = { ...shot, id: 991, ally: true, vx: 0, x: trick.x, y: trick.y - 80 };
    game.shots = [shot, ally]; game.step(dt);
    assert.ok(!game.shots.some(item => item.id === 990)); assert.ok(game.shots.some(item => item.id === 991));
    if (stage === 9) {
      const reflected = game.shots.find(item => item.ally && item.kind === "psychic" && item.source === game.player.id);
      assert.ok(reflected);
      assert.ok(Math.hypot(reflected.x - trick.x, reflected.y - trick.y) <= 150, "Reflection starts at the shield edge, not the pre-crossing shot position");
    }
    game.phase = "won"; const state = JSON.stringify(game); game.step(dt); assert.equal(JSON.stringify(game), state);
  }
});

test("Every hero reports its own direct contact and defeat at the target, without replaying damage ticks", () => {
  for (const spec of HEROES) {
    const game = new ArenaGame({ character: spec.id, buddy: null, difficulty: "standard", seed: 10 });
    game.bossArrived = true;
    const target = rival("dummy");
    game.enemies = [target];
    const initial = { x: target.x, y: target.y };
    for (let i = 0; i < 90 && !game.impacts.length; i++) game.step(dt);
    assert.deepEqual(game.impacts[0], { ...initial, result: "hit", element: spec.attack, companion: false }, spec.id);
    target.hp = 0.001;
    advance(game, 2);
    const defeats = game.impacts.filter(item => item.result === "defeat");
    assert.equal(defeats.length, 1, spec.id);
    assert.equal(defeats[0].element, spec.attack);
  }
  const game = new ArenaGame({ character: "duskull", buddy: null, difficulty: "standard", seed: 3 });
  game.bossArrived = true;
  game.player.cooldown = 100;
  game.enemies = [{ ...rival("dummy"), haunt: 3, hauntDps: 10, hp: 15 }];
  advance(game, 1);
  assert.equal(game.hits, 60);
  assert.equal(game.impacts.length, 0);
  advance(game, 1);
  assert.deepEqual(game.impacts.map(event => [event.element, event.result]), [["ghost", "defeat"]]);
});

test("Blocks, the first guard break, repeat hits and buddy hits have separate feedback", () => {
  for (const character of ["steelix", "metagross"]) {
    const game = new ArenaGame({ character, buddy: null, difficulty: "relaxed", seed: 4 });
    game.bossArrived = true;
    game.enemies = [rival("guard")];
    advance(game, 1.7);
    const results = game.impacts.map(event => event.result);
    if (character === "steelix") assert.ok(results.includes("block") && !results.includes("break"));
    else {
      assert.equal(results.filter(result => result === "break").length, 1);
      assert.ok(results.filter(result => result === "hit").length >= 2);
    }
  }
  const game = new ArenaGame({ character: "steelix", buddy: "greninja", difficulty: "standard", seed: 10 });
  game.bossArrived = true;
  game.player.cooldown = 100;
  game.enemies = [rival("dummy")];
  advance(game, 0.7);
  assert.ok(game.impacts.length > 0 && game.impacts.every(item => item.companion && item.element === "water"));
});

function readyToEvolve(character, buddy = null) {
  const game = new ArenaGame({ character, buddy, difficulty: "standard", seed: 42 });
  for (const time of [27.99, 57.99]) {
    game.elapsed = time;
    game.step(dt);
    game.chooseUpgrade(game.upgradeChoices[0].id);
  }
  assert.equal(game.evolution.energy, 40);
  game.evolution.gain(60);
  if (game.buddy) game.buddy.cooldown = 100; // Isolate the ultimate from buddy knockback.
  game.bossArrived = true;
  game.player.cooldown = 100;
  game.player.energy = 0;
  game.enemies = [rival("dummy")];
  game.step(dt);
  assert.equal(game.evolution.intro, 2);
  return game;
}

test("Super Evolution freezes combat, supports skip, lasts 18 combat seconds and cannot repeat", () => {
  for (const skip of [false, true]) {
    const game = readyToEvolve("steelix");
    const frozen = JSON.stringify([game.player, game.elapsed, game.enemies, game.shots]);
    for (let i = 0; i < 60; i++) game.step(dt, { x: 1, y: 0 });
    assert.equal(JSON.stringify([game.player, game.elapsed, game.enemies, game.shots]), frozen);
    game.pause();
    const remaining = game.evolution.intro;
    advance(game, 3); game.finishEvolution();
    assert.equal(game.evolution.intro, remaining);
    game.resume();
    if (skip) game.finishEvolution();
    else advance(game, 1);
    assert.equal(game.evolution.active, 18);
    game.finishEvolution();
    assert.equal(game.evolution.strikes.length, 3);
    game.pause(); advance(game, 5);
    assert.equal(game.evolution.active, 18);
    game.resume();
    advance(game, 18.1);
    assert.equal(game.evolution.active, 0);
    assert.ok(game.player.shield > 0);
    game.evolution.gain(100);
    advance(game, 1);
    assert.equal(game.evolution.energy, 0);
    assert.equal(game.events.filter(event => event === "ultimate").length, 1);
    assert.equal(new ArenaGame(game.options).evolution.used, false);
  }
});

test("All eight ultimates have real combat effects including control, ally support and returning shots", () => {
  for (const { id } of HEROES) {
    const game = readyToEvolve(id, "steelix");
    const enemy = game.enemies[0];
    game.buddy.cooldown = 100; game.buddy.energy = 0;
    game.player.hp = 2; game.buddy.hp = 2;
    game.finishEvolution();
    const evo = game.evolution;
    game.player.cooldown = 100;
    if (id === "duskull") {
      assert.equal(game.shots.filter(s => s.ultimate && s.kind === "ghost").length, 5);
      assert.equal(game.spiritPositions(game.player).length, 5);
    }
    if (id === "greninja") {
      assert.ok(game.shots.some(s => s.ultimate && s.boomerang));
      advance(game, 0.65);
      assert.ok(game.shots.some(s => s.ultimate && s.returning));
    }
    if (id === "metagross") assert.equal(evo.strikes.length, 5);
    if (id === "darmanitan") assert.equal(evo.strikes.length, 4);
    if (id === "araquanid") assert.ok(game.buddy.shield >= 4);
    advance(game, 0.45);
    if (id === "salamence") assert.ok(enemy.y > 350, "Hurricane pulls a normal rival inward");
    if (id === "steelix") assert.ok(enemy.y < 350 && enemy.guardBroken > 0);
    if (id === "espathra") assert.ok(game.player.hp > 2 && game.buddy.hp > 2);
    if (id === "araquanid") assert.ok(enemy.slow > 0);
    if (id === "darmanitan") assert.ok(game.flames.length > 0);
    if (id === "metagross") assert.ok(enemy.guardBroken > 0);
    advance(game, 3);
    assert.ok(enemy.hp < 5000, id);
    assert.equal(evo.strikes.length, 0);
  }
});

test("Evolution stars are reachable on every stage and cannot be collected from spawn by auto-attacking", () => {
  for (const stage of STAGES) {
    const game = new ArenaGame({ character: "steelix", buddy: null, stage: stage.id, difficulty: "standard", seed: 1 });
    game.elapsed = 10; game.step(dt);
    const star = game.evolution.stars[0];
    assert.ok(star && game.walkable(star, game.player.radius), stage.name);
    assert.ok(!game.blocked(game.player, star, game.player.radius));
    assert.equal(game.evolution.energy, 0);
    Object.assign(game.player, star);
    game.step(dt); game.step(dt);
    assert.equal(game.evolution.energy, 15);
    game.evolution.gain(100);
    advance(game, 0.5);
    assert.equal(game.evolution.energy, 100);
    assert.equal(game.evolution.used, false, "Two upgrade choices are required");
  }
});

test("Super stats respect the stronger crystal modifiers, and never boost a buddy's attacks", () => {
  for (const crystal of [false, true]) {
    const game = readyToEvolve("steelix", "steelix");
    game.finishEvolution();
    game.player.crystalPower = crystal ? 10 : 0;
    game.buddy.cooldown = 0;
    game.step(dt);
    const find = actor => game.shots.find(s => s.source === actor.id);
    assert.equal(find(game.player).damage, crystal ? 26 : 25);
    assert.equal(find(game.buddy).damage, 10);
    assert.equal(game.player.cooldown, 0.8 * (crystal ? 0.78 : 0.85));
  }
});
