// Run the real published app and its handlers with DOM, canvas and audio stubs.
// These tests verify integration; they do not claim real Safari rendering.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const page = fs.readFileSync(new URL("../docs/pokemon_fight/index.html", import.meta.url), "utf8");
const bundle = fs.readFileSync(new URL("../docs/pokemon_fight/app.js", import.meta.url), "utf8");

async function browser(width = 390, height = 470, storage = new Map(), reducedMotion = false) {
  const nodes = new Map(), all = [], handlers = new Map(), frames = [];
  const draws = new Map(), tones = [], score = [];
  const calls = [], texts = [];
  let now = 0;
  const context = new Proxy({}, {
    get(target, name) {
      if (name in target) return target[name];
      if (name === "createLinearGradient" || name === "createRadialGradient") return () => ({ addColorStop() {} });
      return (...args) => {
        draws.set(name, (draws.get(name) ?? 0) + 1);
        if (calls.length < 20000 && name !== "drawImage") calls.push([name, ...args]);
        if (name === "fillText") texts.push(args);
      };
    },
    set(target, name, value) { target[name] = value; return true; }
  });
  class Element {
    constructor(tag = "div", id = "") {
      this.tag = tag; this.id = id; this.children = []; this.hidden = false;
      this.className = ""; this.dataset = {}; this.attributes = {}; this.handlers = new Map();
      this.style = { setProperty() {} }; this.value = ""; this.checked = false; this.disabled = false;
      this.width = 384; this.height = 256; this.offsetLeft = 0; this.offsetWidth = 270; this.clientWidth = width;
      this.captures = new Set(); this.textContent = "";
      all.push(this); if (id) nodes.set(id, this);
    }
    get classList() {
      const node = this;
      const change = (name, enabled) => {
        const names = new Set(node.className.split(" ").filter(Boolean));
        if (enabled) names.add(name); else names.delete(name);
        node.className = [...names].join(" ");
      };
      return { add: name => change(name, true), remove: name => change(name, false), toggle: (name, enabled) => change(name, enabled) };
    }
    set innerHTML(value) {
      this.html = value;
      for (const match of value.matchAll(/<canvas[^>]*id="([^"]+)"/g)) this.children.push(new Element("canvas", match[1]));
    }
    get innerHTML() { return this.html ?? ""; }
    append(child) { child.offsetLeft = this.children.length * 285; this.children.push(child); }
    replaceChildren(...children) { this.children = children; }
    addEventListener(name, handler) { if (!this.handlers.has(name)) this.handlers.set(name, []); this.handlers.get(name).push(handler); }
    dispatch(name, values = {}) {
      for (const handler of this.handlers.get(name) ?? []) handler({ target: this, preventDefault() {}, ...values });
    }
    click() { assert.equal(this.disabled, false); this.dispatch("click"); }
    setAttribute(name, value) { this.attributes[name] = value; }
    focus() { document.activeElement = this; }
    getContext() { return context; }
    getBoundingClientRect() { return { left: 0, top: 0, width: this.id === "joystick" ? 110 : width, height: this.id === "joystick" ? 110 : height }; }
    setPointerCapture(id) { this.captures.add(id); }
    hasPointerCapture(id) { return this.captures.has(id); }
    releasePointerCapture(id) { this.captures.delete(id); this.dispatch("lostpointercapture", { pointerId: id }); }
    querySelectorAll(selector) {
      if (selector !== "button" && selector !== "button, input") return [];
      if (this.id === "upgrade-panel") return nodes.get("upgrade-choices").children;
      if (this.id === "pause-panel") return ["resume", "pause-sound", "toggle-music", "level-music", "toggle-effects", "level-effects", "toggle-ambience", "level-ambience", "restart", "pause-home"].map(id => nodes.get(id));
      if (this.id === "result-panel") return ["next-stage", "retry", "choose-again"].map(id => nodes.get(id));
      return this.children.filter(child => child.tag === "button");
    }
    querySelector(selector) { return this.querySelectorAll(selector)[0] ?? null; }
  }
  for (const match of page.matchAll(/<([a-z][a-z0-9]*)\b[^>]*\bid="([^"]+)"[^>]*>/g)) {
    const node = new Element(match[1], match[2]);
    node.hidden = /\shidden[\s>]/.test(match[0]);
    node.disabled = /\sdisabled[\s>]/.test(match[0]);
  }
  const document = {
    body: new Element("body"), activeElement: null, hidden: false,
    getElementById: id => nodes.get(id) ?? null,
    createElement: tag => new Element(tag),
    querySelectorAll: selector => selector.startsWith(".") ? all.filter(node => node.className.split(" ").includes(selector.slice(1))) : [],
    addEventListener(name, handler) { handlers.set("document:" + name, handler); }
  };
  const window = {
    devicePixelRatio: 2,
    matchMedia: query => ({ matches: query.includes("reduced-motion") ? reducedMotion : true }),
    addEventListener(name, handler) { handlers.set(name, handler); },
    setTimeout() { return 1; }
  };
  class Image {
    set src(value) { if (value) this.onload?.(); }
  }
  class AudioContext {
    state = "running";
    destination = {};
    get currentTime() { return now / 1000; }
    resume() { return Promise.resolve(); }
    sampleRate = 44100;
    createBuffer(_, size, sampleRate) {
      const data = new Float32Array(size);
      return { sampleRate, getChannelData() { return data; } };
    }
    createBufferSource() {
      return {
        playbackRate: { value: 1 }, loop: false, connect() {}, disconnect() {},
        start(at) {
          if (this.buffer.sampleRate === 44100) tones.push({ type: "noise" });
          else score.push({ at, source: this });
        },
        stop() { this.stopped = true; this.onended?.(); }
      };
    }
    createBiquadFilter() {
      return { frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {}, disconnect() {} };
    }
    createGain() { return { gain: { setTargetAtTime(value) { this.value = value; }, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {}, disconnect() {} }; }
    createOscillator() {
      const record = { type: "", frequency: 0, end: 0 };
      const oscillator = {
        type: "sine", frequency: { setValueAtTime(value) { record.frequency = value; }, exponentialRampToValueAtTime(value) { record.end = value; } },
        connect() {}, disconnect() {}, start() { record.type = this.type; tones.push(record); }, stop() { this.onended?.(); }
      };
      return oscillator;
    }
  }
  const sandbox = {
    module: { exports: {} }, document, window, Image, AudioContext,
    localStorage: { getItem(key) { return storage.get(key) ?? null; }, setItem(key, value) { storage.set(key, value); } },
    ResizeObserver: class { constructor(callback) { this.callback = callback; } observe() { this.callback(); } },
    requestAnimationFrame(callback) { frames.push(callback); }, clearTimeout() {}, console
  };
  vm.runInNewContext(bundle, sandbox);
  const exported = sandbox.module.exports;
  for (let i = 0; i < 20; i++) await Promise.resolve();
  const frame = (count = 1) => {
    for (let i = 0; i < count; i++) { now += 1000 / 60; assert.ok(frames.length); frames.shift()(now); }
  };
  const key = (code, values = {}) => handlers.get("keydown")({ code, key: code, repeat: false, preventDefault() {}, ...values });
  const start = (id, buddy = null) => {
    if (exported.app.game) { nodes.get("pause").click(); nodes.get("pause-home").click(); }
    document.querySelectorAll(".character").find(node => node.dataset.character === id).click();
    nodes.get("companion").checked = !!buddy; nodes.get("companion").dispatch("change");
    if (buddy) { nodes.get("buddy-character").value = buddy; nodes.get("buddy-character").dispatch("change"); }
    nodes.get("start").click();
    if (exported.app.game.phase === "practice") nodes.get("skip-practice").click();
    frame();
    return exported.app.game;
  };
  return { nodes, document, exported, frame, key, start, draws, tones, storage, calls, texts, score, handlers };
}

test("All eight full-energy moves have distinct silhouettes, sound profiles and phone-readable titles", async () => {
  const ui = await browser();
  const shapes = [], sounds = [];
  for (const spec of ui.exported.HEROES) {
    const game = ui.start(spec.id); game.bossArrived = true;
    game.player.energy = 100; game.player.cooldown = 1000;
    game.enemies = [{ ...game.player, id: 777, kind: "dummy", x: 500, y: 390, hp: 5000, maxHp: 5000, timer: 100, turn: 0 }];
    ui.texts.length = 0; ui.tones.length = 0; ui.frame(2);
    assert.ok(game.specialCasts?.length, spec.id);
    const title = ui.texts.find(args => args[0] === spec.special);
    assert.ok(title, spec.id + " needs a visible special-move title");
    assert.ok(title[1] >= 0 && title[1] <= 390 && title[2] >= 0 && title[2] <= 90);
    assert.ok(ui.nodes.get("toast").className.includes("special-active"), "DOM announcements must move away from the canvas portrait banner");
    sounds.push(JSON.stringify(ui.tones));
    ui.calls.length = 0; ui.exported.app.renderer.specialMoves(game);
    shapes.push(JSON.stringify(ui.calls));
  }
  assert.equal(new Set(shapes).size, 8, "The silhouette geometry must differ across all eight heroes");
  assert.equal(new Set(sounds).size, 8, "A shared special jingle does not identify the caster");
});

test("Special presentation freezes with pause and honors reduced motion, with the player's banner taking priority", async () => {
  for (const reducedMotion of [false, true]) {
    const ui = await browser(390, 470, new Map(), reducedMotion);
    const game = ui.start("metagross", "araquanid"); game.bossArrived = true;
    for (const actor of [game.player, game.buddy]) { actor.energy = 100; actor.cooldown = 1000; }
    game.enemies = [{ ...game.player, id: 777, kind: "dummy", x: 500, y: 390, hp: 5000, maxHp: 5000, timer: 100, turn: 0 }];
    ui.frame(2); assert.equal(game.specialCasts?.length, 2);
    const casts = game.specialCasts;
    assert.equal(ui.nodes.get("special-status")?.textContent, "", "The existing player live announcement should not be duplicated");
    game.specialCasts = [casts[1]]; ui.frame();
    assert.ok(ui.nodes.get("special-status").textContent.includes("Araquanid: Bubble shelter"));
    game.specialCasts = casts;
    ui.texts.length = 0; ui.exported.app.renderer.draw(game, 3);
    assert.ok(ui.texts.some(args => args[0] === "Meteor guard"));
    assert.ok(!ui.texts.some(args => args[0] === "Bubble shelter"), "Buddy must not replace the player's announcement banner");
    game.pause();
    const trace = () => { ui.calls.length = 0; ui.exported.app.renderer.specialMoves(game); return JSON.stringify(ui.calls); };
    const frozen = trace(); ui.frame(15); assert.equal(trace(), frozen);
    if (reducedMotion) {
      for (const spec of ui.exported.HEROES) {
        const cast = { ...game.specialCasts[0], hero: spec.id };
        game.specialCasts = [cast]; cast.life = cast.duration * 0.8;
        const still = trace(); cast.life = cast.duration * 0.2;
        assert.equal(trace(), still, spec.id + " must keep a static reduced-motion silhouette");
      }
    }
  }
});

test("Second-row tricks and the new hero combos have visible phone guidance and drawing paths", async () => {
  const ui = await browser();
  for (const [stage, name] of [[5, "Berry basket"], [6, "Magnet pad"], [7, "Bubble spring"], [8, "Tailwind vent"], [9, "Aurora mirror"]]) {
    if (ui.exported.app.game) { ui.nodes.get("pause").click(); ui.nodes.get("pause-home").click(); }
    ui.document.querySelectorAll(".stage-card")[stage].click();
    assert.ok(ui.nodes.get("stage-hint").textContent.includes(name));
    const game = ui.start("metagross", "araquanid");
    game.bossArrived = true; game.player.energy = 0;
    Object.assign(game.player, { x: game.tricks[0].x, y: game.tricks[0].y });
    ui.draws.clear(); ui.frame(2);
    assert.ok(ui.nodes.get("trick-status").textContent.includes(name));
    assert.equal(ui.nodes.get("trick-status").hidden, false);
    assert.equal(game.tricksUsed, 1);
    assert.ok(ui.draws.get("fillText") > 0 && ui.draws.get("arc") > 0);
    game.tricks[0].cooldown = 0.01; game.tricks[1].cooldown = 10;
    ui.frame(3);
    assert.ok(ui.nodes.get("trick-status").textContent.includes("step off and return"), "A refilled occupied pad needs an honest reentry hint");
    for (const [actor, skills, name] of [
      [game.player, ["meteor-twins", "meteor-burst"], "Meteor echoes"],
      [game.buddy, ["bubble-fan", "bubble-sticky"], "Bubble web"]
    ]) {
      if (actor === game.player) game.upgradesTaken = skills; else game.buddyUpgrades = skills;
      assert.equal(game.comboForActor(actor)?.name, name);
    }
    ui.frame(); assert.equal(ui.nodes.get("powerup-status").textContent, "Meteor echoes");
    game.phase = "won"; ui.frame();
    assert.ok(ui.nodes.get("result-stats").textContent.includes("1 arena tricks"));
  }
});

test("The published phone UI opens a paused three-choice upgrade, traps focus, and clears held touch input", async () => {
  const ui = await browser();
  const game = ui.start("steelix");
  const joystick = ui.nodes.get("joystick");
  joystick.dispatch("pointerdown", { pointerId: 4, clientX: 95, clientY: 55 });
  ui.frame(2);
  assert.ok(game.player.x > 500);
  game.elapsed = 27.99;
  ui.frame(2);
  assert.equal(game.phase, "upgrade");
  assert.equal(ui.nodes.get("upgrade-panel").hidden, false);
  assert.equal(joystick.hasPointerCapture(4), false);
  const buttons = ui.nodes.get("upgrade-choices").children;
  assert.equal(buttons.length, 3);
  assert.equal(ui.document.activeElement, buttons[0]);
  const snapshot = JSON.stringify(game);
  ui.frame(120);
  assert.equal(JSON.stringify(game), snapshot);
  buttons[2].focus(); ui.key("Tab", { key: "Tab" });
  assert.equal(ui.document.activeElement, buttons[0]);
  ui.key("Digit2");
  assert.equal(game.phase, "playing");
  assert.equal(game.upgradesTaken.length, 1);
  assert.equal(ui.nodes.get("upgrade-panel").hidden, true);
  const x = game.player.x;
  ui.frame(5);
  assert.equal(game.player.x, x, "No stale thumbstick movement after choosing");
  game.elapsed = 57.99;
  ui.frame(2);
  ui.nodes.get("upgrade-choices").children[0].click();
  assert.equal(game.upgradesTaken.length, 2);
  ui.nodes.get("pause").click();
  assert.equal(game.phase, "paused");
  ui.nodes.get("resume").click();
  assert.equal(game.phase, "playing");
});

test("All four published attacks render with their new shapes and distinct synthesized sound profiles", async () => {
  const ui = await browser(440, 300);
  const profiles = [];
  for (const [character, kind] of [["steelix", "metal"], ["duskull", "ghost"], ["greninja", "water"], ["darmanitan", "fire"]]) {
    const game = ui.start(character);
    game.player.energy = 0;
    game.enemies = [{ ...game.player, id: 777, x: 500, y: 365, kind: "shooter", art: "spewpa", hp: 10000, maxHp: 10000, radius: 17, timer: 100, turn: 0 }];
    ui.draws.clear(); ui.tones.length = 0;
    ui.frame(22);
    assert.ok(game.shots.some(shot => shot.kind === kind), character);
    assert.ok(ui.draws.get("drawImage") > 0, "Loaded illustration canvases are painted into the arena");
    assert.ok(ui.tones.length > 0);
    profiles.push(ui.tones.map(tone => tone.type + ":" + tone.frequency + ":" + tone.end).join(","));
    if (kind === "ghost" || kind === "fire") assert.ok(ui.draws.get("bezierCurveTo") > 0);
  }
  assert.equal(new Set(profiles).size, 4);
});

test("All ten adventures are selectable, victory opens the next stage, and badges survive a reload", async () => {
  const ui = await browser();
  const cards = ui.document.querySelectorAll(".stage-card");
  assert.equal(cards.length, 10);
  assert.ok(cards.every(card => !card.disabled));
  cards[1].click();
  const game = ui.start("steelix");
  assert.equal(game.level.id, 1);
  assert.ok(ui.nodes.get("mission-name").textContent.includes("Moonlit Woods"));
  assert.ok(ui.nodes.get("mission-progress").textContent.includes("lost friends"));
  game.goalNodes.forEach(node => { node.done = true; });
  game.phase = "won";
  ui.frame(2);
  assert.equal(ui.nodes.get("next-stage").hidden, false);
  assert.equal(ui.document.activeElement, ui.nodes.get("next-stage"));
  assert.ok(cards[1].innerHTML.includes("Badge + bonus earned"));
  ui.nodes.get("next-stage").click();
  ui.frame();
  assert.equal(ui.exported.app.game.level.id, 2);
  assert.equal(ui.exported.app.game.upgradesTaken.length, 0);
  assert.equal(ui.exported.app.game.buddyUpgrades.length, 0);
  const restored = await browser(390, 470, ui.storage);
  const restoredCards = restored.document.querySelectorAll(".stage-card");
  assert.ok(restoredCards[1].innerHTML.includes("Badge + bonus earned"));
  assert.equal(restoredCards[2].attributes["aria-pressed"], "true");
  assert.equal(restored.nodes.get("badge-count").textContent, "1 / 10 badges");
  restoredCards[9].click();
  const final = restored.start("duskull");
  final.phase = "won"; restored.frame();
  assert.equal(restored.nodes.get("next-stage").hidden, true);
  assert.equal(restored.document.activeElement, restored.nodes.get("retry"));
  restored.key("Tab", { key: "Tab", shiftKey: true });
  assert.equal(restored.document.activeElement, restored.nodes.get("choose-again"), "Focus must skip the hidden next-stage button");
});

test("The phone upgrade dialog reports the buddy's automatic attack upgrade while leaving player selection untouched", async () => {
  const ui = await browser();
  const game = ui.start("steelix", "duskull");
  for (const time of [27.99, 57.99]) {
    game.elapsed = time; ui.frame(2);
    assert.equal(game.phase, "upgrade");
    assert.equal(game.buddyUpgrades.length, game.upgradeRound);
    assert.equal(ui.nodes.get("buddy-upgrade-note").hidden, false);
    assert.ok(ui.nodes.get("buddy-upgrade-note").textContent.includes("automatically learned"));
    assert.equal(ui.nodes.get("upgrade-choices").children.length, 3);
    ui.nodes.get("upgrade-choices").children[0].click();
    ui.frame();
    assert.ok(ui.nodes.get("buddy-status").textContent.includes("Lv " + (game.buddyUpgrades.length + 1)));
  }
  assert.ok(game.buddyUpgrades.every(id => ui.exported.UPGRADES.find(item => item.id === id).category === "attack"));
});

test("All stage scenery, objectives, boss portraits, and hostile spell shapes execute their real drawing paths", async () => {
  const ui = await browser(440, 300);
  for (const stage of ui.exported.STAGES) {
    ui.document.querySelectorAll(".stage-card")[stage.id].click();
    const game = ui.start("steelix");
    ui.draws.clear(); ui.frame(3);
    assert.ok(ui.draws.get("fill") > 0);
    game.upgradeRound = 2; game.elapsed = 89.99;
    game.player.cooldown = 10; game.player.energy = 0;
    ui.frame(3);
    assert.equal(game.boss.art, stage.boss.art);
    assert.ok(ui.nodes.get("boss-name").textContent.includes(stage.boss.name.toUpperCase()));
    game.boss.timer = 0;
    ui.frame(150);
    assert.ok(ui.draws.get("drawImage") > 0);
  }
});


test("Normal is the new default and all four menu choices drive gameplay and survive reloads", async () => {
  const ui = await browser();
  assert.equal(ui.nodes.get("difficulty").value, "standard");
  assert.ok(ui.nodes.get("difficulty-hint").textContent.includes("Start here"));
  const menu = page.match(/<select id="difficulty"[^>]*>([\s\S]*?)<\/select>/)[1];
  assert.equal([...menu.matchAll(/<option /g)].length, 4);
  for (const setting of ui.exported.DIFFICULTIES) {
    assert.ok(menu.includes('value="' + setting.id + '"'));
    ui.nodes.get("difficulty").value = setting.id;
    ui.nodes.get("difficulty").dispatch("change");
    assert.equal(ui.nodes.get("difficulty-hint").textContent, setting.description);
    const game = ui.start("steelix", "duskull");
    assert.equal(game.options.difficulty, setting.id);
    assert.equal(game.challenge.name, setting.name);
    assert.ok(ui.nodes.get("stage").textContent.includes(setting.name));
    const restored = await browser(390, 470, ui.storage);
    assert.equal(restored.nodes.get("difficulty").value, setting.id);
    assert.equal(restored.start("duskull").options.difficulty, setting.id);
  }
});

test("Legacy Easy defaults migrate once without losing badges, and choosing Easy again stays saved", async () => {
  const storage = new Map([["pocket-arena-v1", JSON.stringify({
    character: "duskull", buddy: "steelix", companion: true, difficulty: "relaxed", practiced: true,
    stage: 2, cleared: [0, 1], bonuses: [1], sound: false
  })]]);
  const ui = await browser(390, 470, storage);
  assert.equal(ui.nodes.get("difficulty").value, "standard");
  assert.equal(ui.nodes.get("badge-count").textContent, "2 / 10 badges");
  assert.equal(ui.document.querySelectorAll(".stage-card")[2].attributes["aria-pressed"], "true");
  assert.ok(ui.document.querySelectorAll(".character").find(node => node.dataset.character === "duskull").attributes["aria-pressed"] === "true");
  ui.nodes.get("difficulty").value = "relaxed"; ui.nodes.get("difficulty").dispatch("change");
  const saved = JSON.parse(storage.get("pocket-arena-v1"));
  assert.deepEqual(saved.cleared, [0, 1]); assert.deepEqual(saved.bonuses, [1]);
  assert.equal(saved.sound, false);
  const restored = await browser(390, 470, storage);
  assert.equal(restored.nodes.get("difficulty").value, "relaxed");
  assert.equal(restored.start("duskull").challenge.name, "Easy");
});

test("Invalid saved difficulty falls back to Normal while a valid new choice remains usable", async () => {
  const storage = new Map([["pocket-arena-v1", JSON.stringify({ difficultyVersion: 2, difficulty: "missing-level" })]]);
  const ui = await browser(390, 470, storage);
  assert.equal(ui.nodes.get("difficulty").value, "standard");
  assert.equal(ui.start("steelix").options.difficulty, "standard");
  ui.nodes.get("difficulty").value = "expert"; ui.nodes.get("difficulty").dispatch("change");
  assert.equal(ui.start("steelix").options.difficulty, "expert");
});

test("The new card heroes select, save, and draw distinct wind and psychic attack shapes", async () => {
  const ui = await browser();
  assert.equal(ui.document.querySelectorAll(".character").length, 8);
  for (const [character, kind, shape] of [["salamence", "gust", "quadraticCurveTo"], ["espathra", "psychic", "bezierCurveTo"]]) {
    const game = ui.start(character);
    game.player.energy = 0;
    game.enemies = [{ ...game.player, id: 777, x: 500, y: 365, kind: "shooter", art: "spewpa", hp: 10000, maxHp: 10000, radius: 17, timer: 100, turn: 0 }];
    ui.draws.clear(); ui.frame(10);
    assert.ok(game.shots.some(shot => shot.kind === kind));
    assert.ok(ui.draws.get(shape) > 0, character + " needs its own attack silhouette");
    const restored = await browser(390, 470, ui.storage);
    assert.equal(restored.document.querySelectorAll(".character").find(node => node.dataset.character === character).attributes["aria-pressed"], "true");
  }
});


test("Adventures occupy two rows of five and progression crosses into row two without losing old badges", async () => {
  const storage = new Map([["pocket-arena-v1", JSON.stringify({ character: "steelix", buddy: "duskull", practiced: true,
    difficulty: "standard", difficultyVersion: 2, stage: 4, cleared: [0, 1, 2, 3], bonuses: [0, 1] })]]);
  const ui = await browser(390, 470, storage);
  const rows = ui.document.querySelectorAll(".stage-row");
  assert.equal(rows.length, 2);
  assert.deepEqual(rows.map(row => row.children.map(card => Number(card.dataset.stage))), [[0,1,2,3,4],[5,6,7,8,9]]);
  const game = ui.start("metagross", "araquanid");
  assert.equal(game.level.id, 4); game.phase = "won"; ui.frame();
  assert.equal(ui.nodes.get("next-stage").hidden, false);
  ui.nodes.get("next-stage").click(); ui.frame();
  assert.equal(ui.exported.app.game.level.id, 5);
  assert.equal(ui.exported.app.game.player.art, "metagross");
  assert.equal(ui.exported.app.game.buddy.art, "araquanid");
  const restored = await browser(390, 470, storage);
  assert.equal(restored.nodes.get("badge-count").textContent, "5 / 10 badges");
  assert.equal(restored.document.querySelectorAll(".stage-card")[5].attributes["aria-pressed"], "true");
  assert.deepEqual(JSON.parse(storage.get("pocket-arena-v1")).bonuses, [0, 1]);
  restored.document.querySelectorAll(".stage-card")[9].click();
  const final = restored.start("metagross", "araquanid"); final.phase = "won"; restored.frame();
  assert.equal(restored.nodes.get("next-stage").hidden, true);
});

test("The eight new impact sounds layer a unique pitched pair with filtered noise, then throttle repeats", async () => {
  const ui = await browser();
  const { sound } = ui.exported.app;
  const signatures = new Set();
  for (const hero of ui.exported.HEROES) {
    const game = ui.start(hero.id);
    const impact = { x: 500, y: 410, element: hero.attack, result: "hit", companion: false };
    ui.tones.length = 0;
    game.impacts.push(impact, impact);
    ui.frame();
    assert.equal(game.impacts.length, 0);
    assert.equal(ui.tones.length, 3);
    assert.equal(ui.tones[2].type, "noise");
    signatures.add(ui.tones.slice(0, 2).map(note => note.frequency).join(","));
    sound.impacts([impact]);
    assert.equal(ui.tones.length, 3);
    ui.frame(6);
    sound.impacts([impact]);
    assert.equal(ui.tones.length, 6);
  }
  assert.equal(signatures.size, 8);
  ui.nodes.get("sound").click();
  ui.tones.length = 0;
  sound.play("fire");
  sound.impacts([{ result: "break" }, { result: "defeat", element: "fire" }]);
  assert.equal(ui.tones.length, 0);
});

test("Voice limits reserve space for warnings and pause releases scheduled sources", async () => {
  const ui = await browser();
  ui.start("steelix");
  const sound = ui.exported.app.sound;
  let stopped = 0;
  const ctx = sound.context;
  for (const factory of ["createBufferSource", "createOscillator"]) {
    const make = ctx[factory].bind(ctx);
    ctx[factory] = () => {
      const source = make();
      source.stop = when => { if (when === undefined) { stopped++; source.onended(); } };
      return source;
    };
  }
  for (const hero of ui.exported.HEROES) sound.play(hero.attack);
  assert.equal(sound.voices.size, 10);
  sound.play("charge");
  assert.equal(sound.voices.size, 12);
  sound.play("special-espathra");
  assert.equal(sound.voices.size, 16);
  ui.nodes.get("pause").click();
  assert.equal(sound.voices.size, 0);
  assert.equal(stopped, 16);
});

test("Card motion and particles freeze in pause, clear on restart and honor reduced motion", async () => {
  for (const reduced of [false, true]) {
    const ui = await browser(390, 470, new Map(), reduced);
    const game = ui.start("greninja");
    const renderer = ui.exported.app.renderer;
    ui.calls.length = 0;
    game.enemies = [{ ...game.player, id: 777, kind: "dummy", x: 500, y: 380, hp: 500, timer: 100, turn: 0 }];
    ui.key("ArrowRight"); ui.frame(7);
    assert.equal(renderer.particles.count > 0, !reduced);
    assert.equal(ui.calls.some(call => call[0] === "scale" && call[1] > 1), !reduced);
    const trace = () => {
      ui.calls.length = 0;
      ui.frame();
      return JSON.stringify(ui.calls);
    };
    ui.nodes.get("pause").click();
    const frozen = trace();
    ui.frame(7);
    assert.equal(trace(), frozen);
    ui.nodes.get("restart").click();
    ui.frame();
    assert.equal(renderer.particles.count, 0);
  }
});

test("Sustained slow frames reduce rendering costs, stable frames restore detail without changing the game", async () => {
  const ui = await browser();
  const game = ui.start("steelix");
  const { renderer } = ui.exported.app;
  const canvas = ui.nodes.get("arena");
  const before = JSON.stringify(game);
  let time = 1;
  const frames = (n, rate) => {
    for (let i = 0; i < n; i++) renderer.draw(game, time += 1 / rate);
  };
  frames(25, 24);
  assert.equal(canvas.width, 390 * 1.5);
  frames(26, 24);
  assert.equal(canvas.width, 390);
  frames(180, 60);
  assert.equal(canvas.width, 390);
  frames(450, 60);
  assert.equal(canvas.width, 780);
  assert.equal(JSON.stringify(game), before);
});

test("Music follows the match, softens for upgrades and stops after the victory phrase", async () => {
  const ui = await browser();
  ui.frame(2);
  assert.equal(ui.score.length, 0, "Wait for a gesture");
  ui.document.querySelectorAll(".character")[0].click(); ui.frame();
  const sound = ui.exported.app.sound;
  const track = sound.background;
  assert.equal(track.theme, "club");
  const game = ui.start("steelix");
  assert.equal(track.theme, "adventure");
  const normal = track.musicLevel;
  game.elapsed = 27.99; ui.frame(2);
  assert.equal(game.phase, "upgrade");
  assert.ok(track.musicLevel < normal && !track.loop);
  ui.key("Digit1");
  game.elapsed = 45; ui.frame(135);
  assert.ok(track.samples.has("kick") && track.samples.has("tap"));
  game.upgradeRound = 2; game.elapsed = 89.99; ui.frame(2);
  assert.equal(track.theme, "boss");
  assert.ok(track.musicLevel < normal);
  game.boss.hp *= 0.45; ui.frame(70);
  assert.ok(game.bossEnraged && track.samples.has("bell"));
  game.phase = "won"; ui.frame(400);
  assert.equal(track.theme, "victory");
  assert.ok(!track.loop);
  const count = ui.score.length;
  ui.frame(100);
  assert.equal(ui.score.length, count);
});

test("Ten habitats have audible bounded loops, distinct living scenery and no animation when paused", async () => {
  const ui = await browser();
  const signatures = new Set();
  for (const stage of ui.exported.STAGES) {
    ui.document.querySelectorAll(".stage-card")[stage.id].click();
    const game = ui.start("steelix");
    const { sound, renderer } = ui.exported.app;
    const loop = sound.background.loop;
    assert.equal(sound.background.habitat, stage.theme);
    assert.ok(loop.loop);
    const samples = loop.buffer.getChannelData(0);
    let peak = 0;
    for (const sample of samples) peak = Math.max(peak, Math.abs(sample));
    assert.ok(peak > 0.01 && peak < 1, stage.theme);
    assert.equal(Math.abs(samples[0]) + Math.abs(samples.at(-1)), 0);
    const trace = time => {
      ui.calls.length = 0;
      renderer.field(time, game);
      return JSON.stringify(ui.calls);
    };
    const first = trace(0);
    signatures.add(first);
    assert.notEqual(first, trace(1.6));
    ui.nodes.get("pause").click(); ui.frame();
    assert.ok(loop.stopped);
    assert.equal(sound.background.notes.size, 0);
    const elapsed = game.elapsed;
    ui.frame(4); assert.equal(game.elapsed, elapsed);
    ui.nodes.get("resume").click(); ui.frame();
    assert.notEqual(loop, sound.background.loop);
    assert.equal(loop.buffer, sound.background.loop.buffer);
  }
  assert.equal(signatures.size, 10);
});

test("Mixer levels survive reload, independent mutes, pause and focus changes", async () => {
  const ui = await browser();
  ui.start("greninja");
  const sound = ui.exported.app.sound;
  const slider = ui.nodes.get("level-music");
  slider.value = "31"; slider.dispatch("input"); ui.frame();
  assert.equal(sound.background.musicLevel, 0.31);
  ui.nodes.get("toggle-music").click(); ui.frame();
  assert.equal(sound.background.notes.size, 0);
  assert.ok(sound.background.loop);
  ui.nodes.get("toggle-music").click(); ui.frame();
  assert.equal(slider.value, "31");
  ui.nodes.get("toggle-ambience").click(); ui.frame();
  assert.ok(!sound.background.loop);
  ui.nodes.get("toggle-effects").click(); ui.tones.length = 0; sound.play("charge");
  assert.equal(ui.tones.length, 0);
  ui.nodes.get("pause").click(); ui.nodes.get("pause-sound").click();
  ui.nodes.get("resume").click(); ui.frame();
  assert.equal(sound.enabled, false);
  const restored = await browser(390, 470, ui.storage);
  assert.deepEqual({ ...restored.exported.app.sound.mix }, { music: 31, effects: 0, ambience: 0 });
  assert.equal(restored.exported.app.sound.enabled, false);
  ui.nodes.get("sound").click(); ui.frame();
  assert.ok(sound.background.notes.size > 0);
  ui.handlers.get("blur")(); ui.frame();
  assert.equal(sound.background.notes.size, 0);
  assert.equal(ui.exported.app.game.phase, "paused");
});

test("All eight card reveals show their own name and move, support touch skip and restore the arena", async () => {
  const ui = await browser();
  const names = new Set(), moves = new Set();
  for (const { id } of ui.exported.HEROES) {
    const game = ui.start(id);
    game.upgradesTaken = ["swift-feet", "big-heart"]; game.upgradeRound = 2;
    game.evolution.gain(100);
    game.enemies = [{ ...game.player, kind: "dummy", id: 777, y: 365, hp: 5000, timer: 100, turn: 0 }];
    ui.texts.length = 0;
    ui.frame(45);
    assert.ok(game.evolution.intro > 0);
    assert.equal(ui.nodes.get("skip-evolution").hidden, false);
    const banner = ui.texts.findIndex(args => args[0] === "S U P E R   E V O L U T I O N");
    assert.ok(banner >= 0);
    names.add(ui.texts[banner + 1][0]); moves.add(ui.texts[banner + 2][0]);
    ui.nodes.get("skip-evolution").click(); ui.frame();
    assert.ok(game.evolution.active > 17);
    assert.equal(ui.nodes.get("skip-evolution").hidden, true);
    assert.match(ui.nodes.get("evolution-status").textContent, /Super 18s/);
    ui.frame(4);
  }
  assert.equal(names.size, 8);
  assert.equal(moves.size, 8);
});

test("Reduced motion gives a short static reveal, and local hit lights expire on simulation time", async () => {
  const ui = await browser(390, 360, new Map(), true);
  const game = ui.start("greninja");
  game.upgradesTaken = ["swift-feet", "big-heart"]; game.upgradeRound = 2;
  game.evolution.gain(100);
  game.enemies = [{ ...game.player, id: 778, kind: "dummy", y: 365, hp: 5000, timer: 100, turn: 0 }];
  ui.frame(5); assert.ok(game.evolution.intro > 0);
  ui.frame(36); assert.ok(game.evolution.active > 17);
  game.shots = []; game.enemies = []; game.bossArrived = true;
  game.impacts.push({ element: "water", result: "hit", companion: false, x: 220, y: 210 });
  ui.frame();
  const light = ui.exported.app.renderer.lighting;
  assert.ok(light.flares.length > 0);
  ui.nodes.get("pause").click(); ui.frame(30);
  assert.ok(light.flares.length > 0);
  ui.nodes.get("resume").click(); ui.frame(25);
  assert.equal(light.flares.length, 0);
});

test("A full Super meter behind cover invites movement before the reveal", async () => {
  const ui = await browser();
  const game = ui.start("steelix");
  game.upgradesTaken = ["swift-feet", "big-heart"]; game.upgradeRound = 2;
  game.evolution.gain(100); game.announcementTime = 0;
  Object.assign(game.player, { x: 200, y: 270 });
  game.enemies = [{ ...game.player, id: 778, kind: "dummy", x: 425, hp: 5000, timer: 100, turn: 0 }];
  ui.frame(3);
  assert.equal(game.evolution.used, false);
  assert.match(ui.nodes.get("toast").textContent, /Move close/);
  Object.assign(game.player, { x: 425, y: 390 });
  ui.frame(2);
  assert.ok(game.evolution.intro > 0);
  assert.equal(ui.nodes.get("toast").hidden, true);
});
