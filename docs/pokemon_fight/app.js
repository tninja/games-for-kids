(function(root,factory){if(typeof module==="object"&&module.exports){module.exports=factory();}else{root.PocketArena=factory();}})(typeof self!=="undefined"?self:this,function(){
"use strict";
var __PocketArena = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // pokemon_fight/ts/app.ts
  var app_exports = {};
  __export(app_exports, {
    ART: () => ART,
    ArenaGame: () => ArenaGame,
    COVER: () => COVER,
    DEFAULT_DIFFICULTY: () => DEFAULT_DIFFICULTY,
    DIFFICULTIES: () => DIFFICULTIES,
    HEIGHT: () => HEIGHT,
    HEROES: () => HEROES,
    PocketArenaApp: () => PocketArenaApp,
    RADIUS: () => RADIUS,
    STAGES: () => STAGES,
    UPGRADES: () => UPGRADES,
    WIDTH: () => WIDTH,
    app: () => app,
    arenaView: () => arenaView,
    blocked: () => blocked,
    move: () => move,
    navigate: () => navigate,
    segmentDistance: () => segmentDistance,
    walkable: () => walkable
  });

  // pokemon_fight/ts/data.ts
  var WIDTH = 1e3;
  var HEIGHT = 620;
  var RADIUS = 18;
  var COVER = [
    { x: 270, y: 242, w: 112, h: 62 },
    { x: 618, y: 316, w: 112, h: 62 }
  ];
  var HEROES = [
    { id: "steelix", name: "Radiant Steelix", title: "Sweep the whole crowd", description: "Golden tail waves sweep a fan and push challengers back.", color: "#ffd56a", hp: 10, speed: 188, damage: 20, interval: 0.8, range: 265, attack: "metal", special: "Golden tail sweep" },
    { id: "duskull", name: "Duskull", title: "Let the spirits chase", description: "Tracking ghost flames slip past cover, haunt and slow.", color: "#c6a0ff", hp: 8, speed: 201, damage: 10, interval: 0.65, range: 300, attack: "ghost", special: "Spirit shield" },
    { id: "greninja", name: "Greninja", title: "Line them up", description: "Three quick water stars pierce through a line of targets.", color: "#71dbff", hp: 8, speed: 226, damage: 7, interval: 0.85, range: 320, attack: "water", special: "Water star burst" },
    { id: "darmanitan", name: "Darmanitan", title: "Lead them into the fire", description: "Lob fireballs over cover and leave glowing flame patches.", color: "#ff9c78", hp: 9, speed: 198, damage: 19, interval: 1.1, range: 300, attack: "fire", special: "Firework bloom" },
    { id: "salamence", name: "Salamence", title: "Ride the sky blades", description: "Twin wind blades pierce a line and push challengers away.", color: "#86e7c8", hp: 10, speed: 214, damage: 13, interval: 0.9, range: 340, attack: "gust", special: "Intimidating roar" },
    { id: "espathra", name: "Espathra", title: "Let the spiral shine", description: "Psychic spirals pass through cover, daze and splash nearby targets.", color: "#f2b7ff", hp: 9, speed: 208, damage: 20, interval: 0.9, range: 330, attack: "psychic", special: "Spiral drain" },
    { id: "metagross", name: "Metagross", title: "Crack their shields", description: "Heavy meteor fists break shields and burst through nearby challengers.", color: "#b5c9ff", hp: 12, speed: 180, damage: 28, interval: 1, range: 300, attack: "meteor", special: "Meteor guard" },
    { id: "araquanid", name: "Araquanid", title: "Catch them in bubbles", description: "Gently seeking bubbles slow challengers so you can lead the battle.", color: "#8fe9ed", hp: 10, speed: 200, damage: 8, interval: 0.9, range: 330, attack: "bubble", special: "Bubble shelter" }
  ];
  var ART = {
    steelix: { file: "IMG_0713.jpeg", turn: false, crop: [0.286, 0.262, 0.583, 0.273] },
    duskull: { file: "IMG_0714.jpeg", turn: true, crop: [0.192, 0.187, 0.558, 0.265] },
    greninja: { file: "IMG_0712.jpeg", turn: false, crop: [0.199, 0.215, 0.614, 0.269] },
    darmanitan: { file: "IMG_0718.jpeg", turn: true, crop: [0.206, 0.215, 0.587, 0.273] },
    machamp: { file: "IMG_0717.jpeg", turn: true, crop: [0.16, 0.224, 0.558, 0.265] },
    machoke: { file: "IMG_0719.jpeg", turn: true, crop: [0.158, 0.285, 0.575, 0.258] },
    salamence: { file: "2nd/IMG_0733.jpeg", turn: false, crop: [0.245, 0.335, 0.5, 0.215] },
    espathra: { file: "2nd/IMG_0736.jpeg", turn: false, crop: [0.308, 0.326, 0.42, 0.177] },
    appletun: { file: "2nd/IMG_0732.jpeg", turn: false, crop: [0.262, 0.188, 0.498, 0.207] },
    metagross: { file: "2nd/IMG_0737.jpeg", turn: false, crop: [0.249, 0.287, 0.56, 0.232] },
    araquanid: { file: "2nd/IMG_0738.jpeg", turn: false, crop: [0.32, 0.3, 0.55, 0.25] },
    spewpa: { file: "IMG_0715.jpeg", turn: true, crop: [0.303, 0.309, 0.536, 0.249] }
  };
  var hero = (id) => HEROES.find((item) => item.id === id);
  var ENEMY_ATTACKS = {
    appletun: { kind: "acid", interval: 1.6 },
    metagross: { kind: "meteor", interval: 1.8 },
    araquanid: { kind: "bubble", interval: 1.6 }
  };

  // pokemon_fight/ts/physics.ts
  var clamp = (value, low, high) => Math.max(low, Math.min(high, value));
  var distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  function unit(x, y) {
    const length = Math.hypot(x, y);
    return length > 1e-4 ? { x: x / length, y: y / length } : { x: 0, y: 0 };
  }
  function circleRect(point, radius, rect) {
    return Math.hypot(point.x - clamp(point.x, rect.x, rect.x + rect.w), point.y - clamp(point.y, rect.y, rect.y + rect.h)) < radius;
  }
  function walkable(point, radius, cover = COVER) {
    return point.x >= radius + 24 && point.x <= WIDTH - radius - 24 && point.y >= radius + 24 && point.y <= HEIGHT - radius - 24 && !cover.some((rect) => circleRect(point, radius, rect));
  }
  function move(point, dx, dy, radius, cover = COVER) {
    const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / (radius * 0.5)));
    for (let step = 0; step < steps; step++) {
      const x = clamp(point.x + dx / steps, 24 + radius, WIDTH - 24 - radius);
      const y = clamp(point.y + dy / steps, 24 + radius, HEIGHT - 24 - radius);
      if (walkable({ x, y: point.y }, radius, cover)) point.x = x;
      if (walkable({ x: point.x, y }, radius, cover)) point.y = y;
    }
  }
  function segmentRect(a, b, rect, padding = 0) {
    let near = 0;
    let far = 1;
    for (const axis of ["x", "y"]) {
      const delta = b[axis] - a[axis];
      const min = rect[axis] - padding;
      const max = rect[axis] + (axis === "x" ? rect.w : rect.h) + padding;
      if (Math.abs(delta) < 1e-5) {
        if (a[axis] < min || a[axis] > max) return false;
      } else {
        let first = (min - a[axis]) / delta;
        let second = (max - a[axis]) / delta;
        if (first > second) [first, second] = [second, first];
        near = Math.max(near, first);
        far = Math.min(far, second);
        if (near > far) return false;
      }
    }
    return true;
  }
  var blocked = (a, b, padding = 3, cover = COVER) => cover.some((rect) => segmentRect(a, b, rect, padding));
  function segmentDistance(point, start, end) {
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const t = clamp(((point.x - start.x) * dx + (point.y - start.y) * dy) / (dx * dx + dy * dy || 1), 0, 1);
    return Math.hypot(point.x - start.x - t * dx, point.y - start.y - t * dy);
  }
  function navigate(point, goal, radius, cover = COVER) {
    if (!blocked(point, goal, radius + 2, cover)) return unit(goal.x - point.x, goal.y - point.y);
    const touching = cover.find((rect) => point.x > rect.x - radius - 4 && point.x < rect.x + rect.w + radius + 4 && point.y > rect.y - radius - 4 && point.y < rect.y + rect.h + radius + 4);
    if (touching) {
      const away = unit(point.x - clamp(point.x, touching.x, touching.x + touching.w), point.y - clamp(point.y, touching.y, touching.y + touching.h));
      if (Math.hypot(away.x, away.y) > 0) return away;
    }
    const gap = radius + 12;
    const nodes = [point, ...cover.flatMap((rect) => [
      { x: rect.x - gap, y: rect.y - gap },
      { x: rect.x + rect.w + gap, y: rect.y - gap },
      { x: rect.x - gap, y: rect.y + rect.h + gap },
      { x: rect.x + rect.w + gap, y: rect.y + rect.h + gap }
    ]), goal];
    const costs = nodes.map(() => Infinity);
    const next = nodes.map(() => -1);
    const visited = /* @__PURE__ */ new Set();
    costs[nodes.length - 1] = 0;
    for (let step = 0; step < nodes.length; step++) {
      let best = -1;
      for (let i = 0; i < nodes.length; i++) if (!visited.has(i) && (best < 0 || costs[i] < costs[best])) best = i;
      if (best < 0 || !Number.isFinite(costs[best])) break;
      visited.add(best);
      for (let i = 0; i < nodes.length; i++) {
        if (visited.has(i) || blocked(nodes[i], nodes[best], radius + 2, cover)) continue;
        const cost = costs[best] + distance(nodes[i], nodes[best]);
        if (cost < costs[i]) {
          costs[i] = cost;
          next[i] = best;
        }
      }
    }
    let target = next[0];
    while (target >= 0 && distance(point, nodes[target]) < 3 && next[target] >= 0) target = next[target];
    const destination = target >= 0 ? nodes[target] : goal;
    return unit(destination.x - point.x, destination.y - point.y);
  }

  // pokemon_fight/ts/upgrades.ts
  var UPGRADES = [
    { id: "steel-wide", category: "attack", hero: "steelix", name: "Wide sweep", description: "A wider wave catches more challengers.", symbol: "\u25D4" },
    { id: "steel-double", category: "attack", hero: "steelix", name: "Double tail", description: "A second golden wave follows the first.", symbol: "\u224B" },
    { id: "steel-armor", category: "defense", hero: "steelix", name: "Rock armor", description: "Three extra hearts and a fresh heal.", symbol: "\u2B21" },
    { id: "ghost-twins", category: "attack", hero: "duskull", name: "Twin spirits", description: "Send out an extra tracking ghost flame.", symbol: "\u2637" },
    { id: "ghost-haunt", category: "attack", hero: "duskull", name: "Long haunt", description: "Ghost flames linger and slow for longer.", symbol: "\u25CE" },
    { id: "ghost-guard", category: "defense", hero: "duskull", name: "Cozy shield", description: "Your automatic spirit shield lasts longer.", symbol: "\u2661" },
    { id: "water-fan", category: "attack", hero: "greninja", name: "Three ways", description: "Each water star becomes a three-way fan.", symbol: "\u2733" },
    { id: "water-return", category: "attack", hero: "greninja", name: "Come back", description: "Water stars return for another hit.", symbol: "\u21BA" },
    { id: "water-pierce", category: "attack", hero: "greninja", name: "Star stream", description: "Water stars pierce through more targets.", symbol: "\u2727" },
    { id: "fire-twins", category: "attack", hero: "darmanitan", name: "Double fire", description: "Lob a second fireball beside the first.", symbol: "\u2668" },
    { id: "fire-long", category: "attack", hero: "darmanitan", name: "Lasting glow", description: "Flame patches stay warm for longer.", symbol: "\u2600" },
    { id: "fire-big", category: "attack", hero: "darmanitan", name: "Big bloom", description: "Bigger bursts catch nearby challengers.", symbol: "\u2739" },
    { id: "gust-fan", category: "attack", hero: "salamence", name: "Sky fan", description: "Three wind blades sweep a wider path.", symbol: "\u224B" },
    { id: "gust-pierce", category: "attack", hero: "salamence", name: "Dragon stream", description: "Wind blades pierce four challengers.", symbol: "\u27A4" },
    { id: "gust-guard", category: "defense", hero: "salamence", name: "Wing shelter", description: "Your roar grants a longer protective shield.", symbol: "\u2B21" },
    { id: "psy-wide", category: "attack", hero: "espathra", name: "Spiral bloom", description: "Psychic splashes reach a much wider circle.", symbol: "\u25CE" },
    { id: "psy-twins", category: "attack", hero: "espathra", name: "Twin eyes", description: "A second psychic spiral follows the first.", symbol: "\u2637" },
    { id: "psy-mend", category: "defense", hero: "espathra", name: "Kind eyes", description: "Spiral drain restores one more heart.", symbol: "\u2661" },
    { id: "meteor-twins", category: "attack", hero: "metagross", name: "Double mash", description: "A second meteor fist follows the first.", symbol: "\u2715" },
    { id: "meteor-burst", category: "attack", hero: "metagross", name: "Meteor bloom", description: "Wider bursts keep rival shields broken longer.", symbol: "\u2737" },
    { id: "meteor-armor", category: "defense", hero: "metagross", name: "Heavy armor", description: "Three extra hearts and a fresh heal.", symbol: "\u2B21" },
    { id: "bubble-fan", category: "attack", hero: "araquanid", name: "Bubble parade", description: "Five bubbles spread out across the path.", symbol: "\u25CB" },
    { id: "bubble-sticky", category: "attack", hero: "araquanid", name: "Sticky bubbles", description: "Challengers stay slowed for longer.", symbol: "\u2248" },
    { id: "bubble-guard", category: "defense", hero: "araquanid", name: "Cozy bubbles", description: "Your automatic bubble shelter lasts longer.", symbol: "\u2661" },
    { id: "swift-feet", category: "utility", name: "Happy feet", description: "Move a little faster around the arena.", symbol: "\u2248" },
    { id: "big-heart", category: "defense", name: "Big heart", description: "Three extra hearts and a fresh heal.", symbol: "\u2665" },
    { id: "quick-charge", category: "utility", name: "Star power", description: "Charge your automatic special faster.", symbol: "\u26A1" }
  ];
  var BUDDY_ATTACK_PRIORITY = {
    steelix: ["steel-double", "steel-wide"],
    duskull: ["ghost-twins", "ghost-haunt"],
    greninja: ["water-fan", "water-return", "water-pierce"],
    darmanitan: ["fire-twins", "fire-big", "fire-long"],
    salamence: ["gust-fan", "gust-pierce"],
    espathra: ["psy-twins", "psy-wide"],
    metagross: ["meteor-twins", "meteor-burst"],
    araquanid: ["bubble-fan", "bubble-sticky"]
  };
  var COMBOS = [
    {
      id: "steel-ring",
      hero: "steelix",
      requires: ["steel-wide", "steel-double"],
      name: "Golden ring",
      description: "Two full-circle tail waves sweep around you."
    },
    {
      id: "ghost-orbit",
      hero: "duskull",
      requires: ["ghost-twins", "ghost-haunt"],
      name: "Spirit guardians",
      description: "Three orbiting spirits haunt nearby challengers and catch enemy shots."
    },
    {
      id: "meteor-echo",
      hero: "metagross",
      requires: ["meteor-twins", "meteor-burst"],
      name: "Meteor echoes",
      description: "Meteor hits leave a delayed star burst that cracks nearby shields again."
    },
    {
      id: "bubble-web",
      hero: "araquanid",
      requires: ["bubble-fan", "bubble-sticky"],
      name: "Bubble web",
      description: "Bubble hits leave little webs that keep slowing and tickling nearby challengers."
    }
  ];
  function comboFor(hero2, upgrades) {
    return COMBOS.find((combo) => combo.hero === hero2 && combo.requires.every((id) => upgrades.includes(id)));
  }

  // pokemon_fight/ts/stages.ts
  var STAGES = [
    {
      id: 0,
      name: "Meadow Camp",
      subtitle: "Your first trainer badge",
      symbol: "\u2740",
      theme: "meadow",
      colors: { ground: "#42795a", edge: "#305947", line: "#c8e2af", stone: "#b0bda0", leaf: "#638e63", accent: "#ffd56a" },
      cover: COVER,
      boss: { art: "machamp", name: "Machamp", style: "punch" },
      enemies: ["chaser", "shooter", "charger", "guard"],
      enemyArt: { shooter: "appletun" },
      strength: 1,
      goal: { kind: "defeat", label: "Clear 12 challengers", count: 12, points: [] }
    },
    {
      id: 1,
      name: "Moonlit Woods",
      subtitle: "Find friends among the trees",
      symbol: "\u263D",
      theme: "woods",
      colors: { ground: "#34465d", edge: "#202e46", line: "#bcaee2", stone: "#767e9c", leaf: "#73618a", accent: "#c6a0ff" },
      cover: [{ x: 205, y: 205, w: 85, h: 100 }, { x: 710, y: 205, w: 85, h: 100 }, { x: 330, y: 360, w: 90, h: 65 }, { x: 580, y: 360, w: 90, h: 65 }],
      boss: { art: "duskull", name: "Duskull", style: "haunt" },
      enemies: ["chaser", "shooter", "shooter", "charger"],
      enemyArt: { chaser: "spewpa", shooter: "araquanid" },
      strength: 1.04,
      goal: { kind: "rescue", label: "Help 2 lost friends", count: 2, points: [{ x: 135, y: 445 }, { x: 865, y: 180 }] }
    },
    {
      id: 2,
      name: "Crystal Quarry",
      subtitle: "Golden waves and glittering paths",
      symbol: "\u25C6",
      theme: "quarry",
      colors: { ground: "#6f6858", edge: "#464d4e", line: "#e6d5a9", stone: "#afb7a9", leaf: "#9a936d", accent: "#9beaff" },
      cover: [{ x: 220, y: 185, w: 155, h: 60 }, { x: 625, y: 185, w: 155, h: 60 }, { x: 220, y: 365, w: 95, h: 100 }, { x: 685, y: 365, w: 95, h: 100 }],
      boss: { art: "steelix", name: "Radiant Steelix", style: "quake" },
      enemies: ["guard", "guard", "charger", "shooter"],
      enemyArt: { guard: "metagross" },
      strength: 1.1,
      goal: { kind: "collect", label: "Gather 4 crystals", count: 4, points: [{ x: 120, y: 135 }, { x: 875, y: 140 }, { x: 120, y: 500 }, { x: 870, y: 500 }] }
    },
    {
      id: 3,
      name: "Ember Ruins",
      subtitle: "Light the old lanterns",
      symbol: "\u2668",
      theme: "ember",
      colors: { ground: "#78504b", edge: "#472d39", line: "#f5c591", stone: "#b08a75", leaf: "#ae704f", accent: "#ffb080" },
      cover: [{ x: 235, y: 240, w: 100, h: 110 }, { x: 665, y: 240, w: 100, h: 110 }, { x: 445, y: 285, w: 110, h: 65 }],
      boss: { art: "darmanitan", name: "Darmanitan", style: "eruption" },
      enemies: ["shooter", "charger", "shooter", "guard"],
      enemyArt: { shooter: "darmanitan" },
      strength: 1.14,
      goal: { kind: "lantern", label: "Light 3 lanterns", count: 3, points: [{ x: 145, y: 445 }, { x: 500, y: 230 }, { x: 855, y: 445 }] }
    },
    {
      id: 4,
      name: "Sky Temple",
      subtitle: "Earn the final sky badge",
      symbol: "\u2736",
      theme: "sky",
      colors: { ground: "#507d8e", edge: "#294c67", line: "#c4f5ff", stone: "#adc9cc", leaf: "#89bbbd", accent: "#a5efff" },
      cover: [{ x: 220, y: 205, w: 85, h: 155 }, { x: 695, y: 205, w: 85, h: 155 }, { x: 445, y: 315, w: 110, h: 60 }],
      boss: { art: "greninja", name: "Greninja", style: "water" },
      enemies: ["charger", "guard", "shooter", "chaser"],
      enemyArt: { charger: "greninja", shooter: "spewpa" },
      strength: 1.2,
      goal: { kind: "beacon", label: "Charge 2 sky beacons", count: 2, points: [{ x: 130, y: 310 }, { x: 870, y: 310 }] }
    },
    {
      id: 5,
      name: "Orchard Hollow",
      subtitle: "Follow the golden apple trail",
      symbol: "\u274B",
      theme: "orchard",
      colors: { ground: "#567143", edge: "#344a36", line: "#f1de9b", stone: "#a7b478", leaf: "#769c51", accent: "#ffd479" },
      cover: [{ x: 230, y: 220, w: 90, h: 85 }, { x: 680, y: 220, w: 90, h: 85 }, { x: 350, y: 365, w: 90, h: 60 }, { x: 560, y: 365, w: 90, h: 60 }],
      boss: { art: "appletun", name: "Appletun", style: "acid" },
      enemies: ["shooter", "chaser", "charger", "shooter"],
      enemyArt: { shooter: "appletun", chaser: "spewpa" },
      strength: 1.12,
      goal: { kind: "collect", label: "Gather 5 golden apples", count: 5, points: [{ x: 120, y: 140 }, { x: 880, y: 140 }, { x: 120, y: 500 }, { x: 880, y: 500 }, { x: 500, y: 300 }] }
    },
    {
      id: 6,
      name: "Meteor Foundry",
      subtitle: "Power up the star engines",
      symbol: "\u2715",
      theme: "foundry",
      colors: { ground: "#505d72", edge: "#2b354b", line: "#c8d8f1", stone: "#a0aec8", leaf: "#788ba6", accent: "#bacbff" },
      cover: [{ x: 240, y: 190, w: 110, h: 90 }, { x: 650, y: 190, w: 110, h: 90 }, { x: 240, y: 370, w: 110, h: 90 }, { x: 650, y: 370, w: 110, h: 90 }],
      boss: { art: "metagross", name: "Metagross", style: "meteor" },
      enemies: ["guard", "shooter", "charger", "guard"],
      enemyArt: { guard: "metagross", shooter: "spewpa" },
      strength: 1.16,
      goal: { kind: "beacon", label: "Charge 3 star engines", count: 3, points: [{ x: 145, y: 310 }, { x: 855, y: 310 }, { x: 500, y: 275 }] }
    },
    {
      id: 7,
      name: "Bubble Marsh",
      subtitle: "Help friends across the reeds",
      symbol: "\u25CB",
      theme: "marsh",
      colors: { ground: "#406f73", edge: "#23464f", line: "#b1e7dc", stone: "#8ab9ab", leaf: "#5c9e84", accent: "#9bf0ed" },
      cover: [{ x: 390, y: 220, w: 220, h: 45 }, { x: 235, y: 330, w: 80, h: 50 }, { x: 685, y: 330, w: 80, h: 50 }],
      boss: { art: "araquanid", name: "Araquanid", style: "tide" },
      enemies: ["shooter", "chaser", "shooter", "charger"],
      enemyArt: { shooter: "araquanid", chaser: "spewpa" },
      strength: 1.18,
      goal: { kind: "rescue", label: "Help 3 marsh friends", count: 3, points: [{ x: 145, y: 150 }, { x: 855, y: 150 }, { x: 500, y: 390 }] }
    },
    {
      id: 8,
      name: "Storm Cliffs",
      subtitle: "Face the soaring challengers",
      symbol: "\u224B",
      theme: "cliffs",
      colors: { ground: "#697b83", edge: "#3c5364", line: "#d8efdf", stone: "#b5c8be", leaf: "#89a8a1", accent: "#9ef3d0" },
      cover: [{ x: 200, y: 190, w: 120, h: 55 }, { x: 680, y: 190, w: 120, h: 55 }, { x: 320, y: 345, w: 90, h: 95 }, { x: 590, y: 345, w: 90, h: 95 }],
      boss: { art: "salamence", name: "Salamence", style: "cyclone" },
      enemies: ["charger", "shooter", "chaser", "guard"],
      enemyArt: { charger: "salamence", shooter: "araquanid" },
      strength: 1.2,
      goal: { kind: "defeat", label: "Clear 15 cliff challengers", count: 15, points: [] }
    },
    {
      id: 9,
      name: "Aurora Garden",
      subtitle: "Light the final constellation",
      symbol: "\u2727",
      theme: "aurora",
      colors: { ground: "#625477", edge: "#35334f", line: "#ebd0ed", stone: "#b6a7c8", leaf: "#9a87b5", accent: "#f2b7ff" },
      cover: [{ x: 235, y: 210, w: 85, h: 155 }, { x: 680, y: 210, w: 85, h: 155 }, { x: 395, y: 370, w: 70, h: 65 }, { x: 535, y: 370, w: 70, h: 65 }],
      boss: { art: "espathra", name: "Espathra", style: "mirage" },
      enemies: ["shooter", "charger", "guard", "chaser"],
      enemyArt: { shooter: "araquanid", guard: "metagross", chaser: "spewpa" },
      strength: 1.24,
      goal: { kind: "lantern", label: "Light 3 star lanterns", count: 3, points: [{ x: 130, y: 335 }, { x: 870, y: 335 }, { x: 500, y: 280 }] }
    }
  ];
  function stage(id = 0) {
    return STAGES.find((item) => item.id === id) ?? STAGES[0];
  }

  // pokemon_fight/ts/crystals.ts
  var QUARRY_PILLARS = [
    { x: 500, y: 310 },
    { x: 140, y: 310 },
    { x: 860, y: 310 }
  ];
  var CRYSTAL_POWER_SECONDS = 10;
  var CRYSTAL_BURST_RADIUS = 155;
  var CRYSTAL_POWER_NAMES = {
    steelix: "Golden triple sweep",
    duskull: "Spirit swarm",
    greninja: "Returning star storm",
    darmanitan: "Giant fire blooms",
    salamence: "Sweeping sky blades",
    espathra: "Spiral star bloom",
    metagross: "Falling star volley",
    araquanid: "Bubble parade"
  };

  // pokemon_fight/ts/woodland.ts
  var FIREFLY_HOMES = [
    { x: 500, y: 425 },
    { x: 140, y: 160 },
    { x: 860, y: 445 },
    { x: 500, y: 145 }
  ];
  var MOON_LANTERNS = [{ x: 135, y: 310 }, { x: 865, y: 310 }];
  var MOONLIGHT_RADIUS = 135;
  var MOONLIGHT_SECONDS = 12;
  var FIREFLY_REST_SECONDS = 22;

  // pokemon_fight/ts/difficulty.ts
  var DIFFICULTIES = [
    {
      id: "relaxed",
      name: "Easy",
      description: "Fewer challengers, slow shots, and plenty of time to dodge.",
      enemyLimit: 5,
      spawnInterval: 3.4,
      enemyHp: 1,
      chaserSpeed: 61,
      movement: 1,
      shooterInterval: 3.3,
      projectileSpeed: 125,
      shooterShots: 1,
      chargeWarning: 1.2,
      chargeRest: 3.2,
      bossHp: 1400,
      bossWarning: 1.9,
      bossRest: 3.2,
      bossProjectileSpeed: 1,
      hurtGrace: 1.2,
      supplyInterval: 22,
      healthDropChance: 0.22
    },
    {
      id: "standard",
      name: "Normal",
      description: "A lively battle with more challengers and faster shots. Start here!",
      enemyLimit: 8,
      spawnInterval: 2.2,
      enemyHp: 1,
      chaserSpeed: 86,
      movement: 1,
      shooterInterval: 2.5,
      projectileSpeed: 155,
      shooterShots: 1,
      chargeWarning: 1,
      chargeRest: 3,
      bossHp: 1850,
      bossWarning: 1.5,
      bossRest: 3,
      bossProjectileSpeed: 1,
      hurtGrace: 1.2,
      supplyInterval: 24,
      healthDropChance: 0.2
    },
    {
      id: "hard",
      name: "Hard",
      description: "Busy waves, three-shot fans, and shorter warnings. Keep moving!",
      enemyLimit: 11,
      spawnInterval: 1.6,
      enemyHp: 1.12,
      chaserSpeed: 105,
      movement: 1.12,
      shooterInterval: 2,
      projectileSpeed: 185,
      shooterShots: 3,
      chargeWarning: 0.85,
      chargeRest: 2.6,
      bossHp: 2150,
      bossWarning: 1.2,
      bossRest: 2.2,
      bossProjectileSpeed: 1.3,
      hurtGrace: 0.95,
      supplyInterval: 28,
      healthDropChance: 0.17
    },
    {
      id: "expert",
      name: "Expert",
      description: "The biggest waves, fastest shots, and fierce leaders. For a big challenge!",
      enemyLimit: 14,
      spawnInterval: 1.15,
      enemyHp: 1.25,
      chaserSpeed: 122,
      movement: 1.25,
      shooterInterval: 1.6,
      projectileSpeed: 215,
      shooterShots: 3,
      chargeWarning: 0.7,
      chargeRest: 2.2,
      bossHp: 2450,
      bossWarning: 1,
      bossRest: 1.7,
      bossProjectileSpeed: 1.45,
      hurtGrace: 0.8,
      supplyInterval: 32,
      healthDropChance: 0.14
    }
  ];
  var DEFAULT_DIFFICULTY = "standard";
  var validDifficulty = (id) => DIFFICULTIES.some((item) => item.id === id);
  function difficulty(id) {
    return DIFFICULTIES.find((item) => item.id === id) ?? DIFFICULTIES[1];
  }

  // pokemon_fight/ts/tricks.ts
  var TRICKS = {
    5: {
      kind: "berries",
      name: "Berry basket",
      symbol: "\u2665",
      color: "#ffd479",
      cooldown: 24,
      duration: 0.8,
      range: 150,
      hint: "Walk onto a Berry basket for two hearts and a clean patch away from slime.",
      points: [{ x: 145, y: 350 }, { x: 855, y: 350 }]
    },
    6: {
      kind: "magnet",
      name: "Magnet pad",
      symbol: "\u2229",
      color: "#bacbff",
      cooldown: 20,
      duration: 1,
      range: 200,
      hint: "Walk onto a Magnet pad to gather nearby rivals and crack their shields.",
      points: [{ x: 145, y: 400 }, { x: 855, y: 400 }]
    },
    7: {
      kind: "spring",
      name: "Bubble spring",
      symbol: "\u25CB",
      color: "#9bf0ed",
      cooldown: 22,
      duration: 5,
      range: 140,
      hint: "Walk onto a Bubble spring for a shield and a circle that catches enemy shots. Dodge ground marks!",
      points: [{ x: 145, y: 310 }, { x: 855, y: 310 }]
    },
    8: {
      kind: "vent",
      name: "Tailwind vent",
      symbol: "\u224B",
      color: "#9ef3d0",
      cooldown: 20,
      duration: 6,
      range: 160,
      hint: "Walk onto a Tailwind vent to run faster and blow nearby rivals away.",
      points: [{ x: 145, y: 330 }, { x: 855, y: 330 }]
    },
    9: {
      kind: "mirror",
      name: "Aurora mirror",
      symbol: "\u25C7",
      color: "#f2b7ff",
      cooldown: 24,
      duration: 5,
      range: 140,
      hint: "Walk onto an Aurora mirror to turn enemy shots into friendly spirals. Dodge ground marks!",
      points: [{ x: 145, y: 430 }, { x: 855, y: 430 }]
    }
  };
  function adventureTrick(stage2) {
    return TRICKS[stage2];
  }

  // pokemon_fight/ts/specials.ts
  var SPECIAL_SECONDS = 1.6;
  var SPECIAL_SOUNDS = {
    steelix: { notes: [196, 147, 294, 392], wave: "triangle", spacing: 0.1, duration: 0.22, sweep: 0.5 },
    duskull: { notes: [330, 494, 660, 494, 880], wave: "sine", spacing: 0.1, duration: 0.3, sweep: 1.35 },
    greninja: { notes: [784, 1046, 1318, 1568, 2093], wave: "square", spacing: 0.055, duration: 0.09, sweep: 0.8 },
    darmanitan: { notes: [110, 165, 220, 440, 880], wave: "sawtooth", spacing: 0.08, duration: 0.2, sweep: 0.4 },
    salamence: { notes: [130, 196, 294, 440], wave: "triangle", spacing: 0.12, duration: 0.3, sweep: 1.6 },
    espathra: { notes: [523, 659, 784, 1046, 784, 659], wave: "sine", spacing: 0.075, duration: 0.2, sweep: 1.1 },
    metagross: { notes: [82, 164, 123, 246, 492], wave: "triangle", spacing: 0.09, duration: 0.18, sweep: 0.55 },
    araquanid: { notes: [392, 587, 784, 1175, 1568, 1175], wave: "sine", spacing: 0.08, duration: 0.16, sweep: 1.45 }
  };

  // pokemon_fight/ts/game.ts
  var ArenaGame = class {
    constructor(options) {
      this.enemies = [];
      this.shots = [];
      this.pickups = [];
      this.effects = [];
      this.hazards = [];
      this.flames = [];
      this.upgradeChoices = [];
      this.upgradesTaken = [];
      this.buddyUpgrades = [];
      this.crystals = [];
      this.fireflies = [];
      this.lanterns = [];
      this.tricks = [];
      this.tricksUsed = 0;
      this.comboFields = [];
      this.specialCasts = [];
      this.moonlightsLit = 0;
      this.fireflyIntroduced = false;
      this.objectiveRewarded = false;
      this.upgradeRound = 0;
      this.bossEnraged = false;
      this.events = [];
      this.elapsed = 0;
      this.practiceTime = 0;
      this.traveled = 0;
      this.hits = 0;
      this.defeated = 0;
      this.targetId = null;
      this.bossArrived = false;
      this.rescueUsed = false;
      this.announcement = "Find your feet!";
      this.announcementTime = 4;
      this.spawnTimer = 1;
      this.supplyTimer = 18;
      this.serial = 0;
      this.beforePause = "playing";
      this.targetOwner = /* @__PURE__ */ new Map();
      this.bursts = [];
      this.introducedCharger = false;
      this.introducedGuard = false;
      this.level = stage(options.stage);
      this.obstacles = (options.practice ? COVER : this.level.cover).map((rect) => ({ ...rect }));
      this.challenge = difficulty(options.difficulty);
      this.options = { ...options, difficulty: this.challenge.id, stage: this.level.id };
      this.supplyTimer = this.challenge.supplyInterval - 4;
      this.randomState = options.seed ?? Math.floor(Math.random() * 2147483646) + 1;
      this.player = this.makeActor(options.character, 500, 485);
      this.buddy = options.buddy ? this.makeActor(options.buddy, 575, 485) : null;
      this.goalNodes = this.level.goal.points.map((point, index) => ({ ...point, id: ++this.serial, progress: 0, done: false, art: index % 2 ? "greninja" : "spewpa" }));
      this.phase = options.practice ? "practice" : "playing";
      if (options.practice) this.enemies.push(this.makeEnemy("dummy", 510, 330));
      else {
        this.setupCrystals();
        this.setupWoodland();
        this.setupTricks();
        this.announce(this.level.name + " - your adventure begins!");
      }
    }
    walkable(point, radius) {
      return walkable(point, radius, this.obstacles);
    }
    move(point, dx, dy, radius) {
      move(point, dx, dy, radius, this.obstacles);
    }
    blocked(a, b, padding = 3) {
      return blocked(a, b, padding, this.obstacles);
    }
    navigate(point, goal, radius) {
      return navigate(point, goal, radius, this.obstacles);
    }
    get objectiveProgress() {
      return Math.min(this.level.goal.count, this.level.goal.kind === "defeat" ? this.defeated : this.goalNodes.filter((node) => node.done).length);
    }
    get objectiveComplete() {
      return this.objectiveProgress >= this.level.goal.count;
    }
    get crystalsBroken() {
      return this.crystals.filter((pillar) => pillar.broken).length;
    }
    crystalPrimed(pillar) {
      if (pillar.broken) return false;
      return this.hazards.some((hazard) => !hazard.fired && (hazard.kind === "circle" ? circleRect(hazard, hazard.radius, pillar.rect) : segmentRect(hazard, hazard.end, pillar.rect, hazard.radius))) || this.enemies.some((enemy) => enemy.hp > 0 && (enemy.windup ?? 0) > 0 && enemy.dashDirection && segmentRect(enemy, { x: enemy.x + enemy.dashDirection.x * 229, y: enemy.y + enemy.dashDirection.y * 229 }, pillar.rect, enemy.radius));
    }
    get crystalFocus() {
      const active = this.crystals.filter((pillar) => !pillar.broken);
      const marked = active.find((pillar) => this.crystalPrimed(pillar));
      return marked ?? active.sort((a, b) => distance(this.player, a) - distance(this.player, b))[0];
    }
    setupCrystals() {
      if (this.level.id !== 2) return;
      this.crystals = QUARRY_PILLARS.map((point) => ({
        ...point,
        id: ++this.serial,
        broken: false,
        rect: { x: point.x - 18, y: point.y - 18, w: 36, h: 36 }
      }));
      this.obstacles.push(...this.crystals.map((pillar) => pillar.rect));
    }
    shatterCrystal(pillar) {
      if (pillar.broken || this.terminal()) return;
      pillar.broken = true;
      const index = this.obstacles.indexOf(pillar.rect);
      if (index >= 0) this.obstacles.splice(index, 1);
      this.pickups.push({ x: pillar.x, y: pillar.y, id: ++this.serial, kind: "crystal", life: 25 });
      this.effect(pillar, "#9beaff", CRYSTAL_BURST_RADIUS, "ring");
      this.emit("crystal");
      this.announce("Crystal trick! Grab the glowing power orb!");
      this.shots = this.shots.filter((shot) => shot.ally || distance(shot, pillar) > CRYSTAL_BURST_RADIUS);
      for (const enemy of this.enemies) {
        if (enemy.hp <= 0 || distance(enemy, pillar) > CRYSTAL_BURST_RADIUS + enemy.radius) continue;
        enemy.stun = Math.max(enemy.stun ?? 0, enemy.kind === "boss" ? 1.8 : 3);
        enemy.dash = 0;
        enemy.windup = 0;
        enemy.guardBroken = Math.max(enemy.guardBroken ?? 0, 3);
        enemy.timer = Math.max(enemy.timer, enemy.stun + 1);
        this.hitEnemy(enemy, 45, pillar, true);
        if (this.terminal()) return;
      }
    }
    comboForActor(actor) {
      const upgrades = actor === this.player ? this.upgradesTaken : actor === this.buddy ? this.buddyUpgrades : [];
      return comboFor(actor.art, upgrades);
    }
    spiritPositions(actor) {
      if (actor.hp <= 0 || this.comboForActor(actor)?.id !== "ghost-orbit") return [];
      return [0, 1, 2].map((index) => {
        const angle = this.elapsed * 2.4 + actor.id * 0.2 + index * Math.PI * 2 / 3;
        return { x: actor.x + Math.cos(angle) * 66, y: actor.y + Math.sin(angle) * 66 };
      });
    }
    updateGuardians(dt) {
      for (const actor of [this.player, ...this.buddy ? [this.buddy] : []]) {
        const spirits = this.spiritPositions(actor);
        if (!spirits.length) continue;
        for (const shot of this.shots) {
          if (shot.ally || shot.life <= 0) continue;
          const next = { x: shot.x + shot.vx * dt, y: shot.y + shot.vy * dt };
          const blocker = spirits.find((spirit2) => segmentDistance(spirit2, shot, next) < 16 + shot.radius);
          if (blocker) {
            shot.life = 0;
            this.effect(blocker, "#c6a0ff", 22, "block");
            this.emit("block");
          }
        }
        if ((actor.orbitCooldown ?? 0) > 0) continue;
        actor.orbitCooldown = 0.45;
        const power = actor === this.buddy ? 0.5 : 1;
        for (const enemy of this.enemies) {
          if (enemy.hp <= 0 || !spirits.some((spirit2) => distance(enemy, spirit2) < enemy.radius + 20)) continue;
          enemy.haunt = Math.max(enemy.haunt ?? 0, 2.4);
          enemy.hauntDps = Math.max(enemy.hauntDps ?? 0, 3 * power);
          enemy.hauntSlow = Math.min(enemy.hauntSlow ?? 1, 0.5);
          this.hitEnemy(enemy, 7 * power, actor, true);
          if (this.terminal()) return;
        }
      }
      this.shots = this.shots.filter((shot) => shot.life > 0);
    }
    get woodlandFocus() {
      if (this.fireflies.some((swarm) => swarm.following)) {
        return this.lanterns.filter((lantern) => lantern.light <= 0).sort((a, b) => distance(this.player, a) - distance(this.player, b))[0];
      }
      return this.fireflies.filter((swarm) => swarm.rest <= 0).sort((a, b) => distance(this.player, a) - distance(this.player, b))[0];
    }
    setupWoodland() {
      if (this.level.id !== 1) return;
      this.fireflies = FIREFLY_HOMES.map((home) => ({ ...home, home: { ...home }, id: ++this.serial, following: false, rest: 0 }));
      this.lanterns = MOON_LANTERNS.map((point) => ({ ...point, id: ++this.serial, charge: 0, light: 0, tick: 0 }));
    }
    updateWoodland(dt) {
      for (const lantern of this.lanterns) lantern.light = Math.max(0, lantern.light - dt);
      for (const swarm of this.fireflies) {
        if (swarm.rest > 0) {
          swarm.rest = Math.max(0, swarm.rest - dt);
          continue;
        }
        if (!swarm.following && distance(swarm, this.player) < 72) {
          swarm.following = true;
          this.effect(swarm, "#fff1a8", 35, "heal");
          this.emit("firefly");
          if (!this.fireflyIntroduced) {
            this.fireflyIntroduced = true;
            this.announce("Fireflies follow you! Bring two to a moon lantern.");
          }
        }
        if (!swarm.following) continue;
        const angle = swarm.id * 2.4;
        const goal = { x: this.player.x + Math.cos(angle) * 30, y: this.player.y + Math.sin(angle) * 30 };
        if (distance(swarm, goal) > 12) {
          const direction = this.navigate(swarm, goal, 9);
          const speed = distance(swarm, this.player) > 170 ? 270 : 195;
          this.move(swarm, direction.x * speed * dt, direction.y * speed * dt, 9);
        }
        const lantern = this.lanterns.find((item) => item.light <= 0 && distance(swarm, item) < 58);
        if (!lantern) continue;
        lantern.charge++;
        swarm.following = false;
        swarm.rest = FIREFLY_REST_SECONDS;
        swarm.x = swarm.home.x;
        swarm.y = swarm.home.y;
        this.effect(lantern, "#fff1a8", 50, "heal");
        this.emit("firefly");
        if (lantern.charge === 2) {
          lantern.charge = 0;
          lantern.light = MOONLIGHT_SECONDS;
          lantern.tick = 0;
          this.moonlightsLit++;
          this.effect(lantern, "#c6e9ff", MOONLIGHT_RADIUS, "ring");
          this.emit("moonlight");
          this.announce("Moonlight! Lead challengers into the glow. Keep dodging ground warnings!");
        }
      }
    }
    updateMoonlight(dt) {
      const lit = this.lanterns.filter((lantern) => lantern.light > 0);
      if (!lit.length) return;
      this.shots = this.shots.filter((shot) => shot.ally || !lit.some((lantern) => segmentDistance(
        lantern,
        shot,
        { x: shot.x + shot.vx * dt, y: shot.y + shot.vy * dt }
      ) < MOONLIGHT_RADIUS + shot.radius));
      for (const lantern of lit) {
        lantern.tick -= dt;
        if (lantern.tick > 0) continue;
        lantern.tick += 0.6;
        for (const enemy of this.enemies) {
          if (enemy.hp <= 0 || distance(enemy, lantern) > MOONLIGHT_RADIUS + enemy.radius) continue;
          this.hitEnemy(enemy, 6, lantern, true);
          if (this.terminal()) return;
        }
      }
    }
    get trickSpec() {
      return adventureTrick(this.level.id);
    }
    get trickFocus() {
      return this.tricks.filter((trick) => trick.cooldown <= 0).sort((a, b) => distance(this.player, a) - distance(this.player, b))[0];
    }
    setupTricks() {
      this.tricks = (this.trickSpec?.points ?? []).map((point) => ({
        ...point,
        id: ++this.serial,
        kind: this.trickSpec.kind,
        cooldown: 0,
        active: 0,
        occupied: false
      }));
      this.tricksUsed = 0;
    }
    updateTricks(dt) {
      const spec = this.trickSpec;
      if (!spec) return;
      for (const trick of this.tricks) {
        trick.cooldown = Math.max(0, trick.cooldown - dt);
        trick.active = Math.max(0, trick.active - dt);
        const inside = distance(this.player, trick) < 44;
        const entered = inside && !trick.occupied;
        trick.occupied = inside;
        if (!entered || trick.cooldown > 0) continue;
        this.activateTrick(trick, spec);
        if (this.terminal()) return;
      }
    }
    activateTrick(trick, spec) {
      trick.cooldown = spec.cooldown;
      trick.active = spec.duration;
      this.tricksUsed++;
      this.effect(trick, spec.color, spec.range, "ring");
      this.emit("power");
      this.announce(spec.name + "! " + spec.hint);
      if (trick.kind === "berries" || trick.kind === "spring" || trick.kind === "vent") {
        for (const actor of [this.player, ...this.buddy ? [this.buddy] : []]) {
          if (actor.hp <= 0 || distance(actor, trick) > spec.range) continue;
          if (trick.kind === "berries") {
            actor.hp = Math.min(actor.maxHp, actor.hp + 2);
            actor.energy = Math.min(100, actor.energy + 20);
            this.effect(actor, spec.color, 45, "heal");
          } else if (trick.kind === "spring") {
            actor.shield = Math.max(actor.shield, 3);
            actor.slow = 0;
          } else actor.tailwind = 6;
        }
      }
      if (trick.kind === "berries") this.hazards = this.hazards.filter((hazard) => hazard.payload !== "acid" || distance(hazard, trick) > spec.range + hazard.radius);
      if (trick.kind === "magnet" || trick.kind === "vent") {
        for (const enemy of this.enemies) {
          if (enemy.hp <= 0 || distance(enemy, trick) > spec.range || this.blocked(trick, enemy)) continue;
          const toward = unit(trick.x - enemy.x, trick.y - enemy.y);
          if (enemy.kind !== "boss") {
            const travel = trick.kind === "magnet" ? Math.min(70, Math.max(0, distance(enemy, trick) - 65)) : -80;
            this.move(enemy, toward.x * travel, toward.y * travel, enemy.radius);
          }
          enemy.stun = Math.max(enemy.stun ?? 0, enemy.kind === "boss" ? 0.35 : 1.2);
          enemy.windup = 0;
          enemy.dash = 0;
          if (trick.kind === "magnet") {
            enemy.guardBroken = Math.max(enemy.guardBroken ?? 0, 3);
            this.hitEnemy(enemy, 18, trick, true);
            if (this.terminal()) return;
          }
        }
      }
    }
    protectionImpact(shot, next, shield, radius) {
      const dx = next.x - shot.x, dy = next.y - shot.y;
      const ox = shot.x - shield.x, oy = shot.y - shield.y;
      const a = dx * dx + dy * dy, b = ox * dx + oy * dy;
      const c = ox * ox + oy * oy - radius * radius;
      const fraction = c <= 0 || a === 0 ? 0 : clamp((-b - Math.sqrt(Math.max(0, b * b - a * c))) / a, 0, 1);
      return { x: shot.x + dx * fraction, y: shot.y + dy * fraction };
    }
    updateTrickProtection(dt) {
      const spec = this.trickSpec;
      if (!spec || spec.kind !== "spring" && spec.kind !== "mirror") return;
      const reflected = [];
      for (const shot of this.shots) {
        if (shot.ally || shot.life <= 0) continue;
        const next = { x: shot.x + shot.vx * dt, y: shot.y + shot.vy * dt };
        const shield = this.tricks.find((trick) => trick.active > 0 && segmentDistance(trick, shot, next) < spec.range + shot.radius);
        if (!shield) continue;
        const impact = this.protectionImpact(shot, next, shield, spec.range + shot.radius);
        shot.life = 0;
        this.effect(impact, spec.color, 22, "block");
        this.emit("block");
        if (spec.kind !== "mirror") continue;
        const target = this.enemies.filter((enemy) => enemy.hp > 0).sort((a, b) => distance(shot, a) - distance(shot, b))[0];
        if (!target) continue;
        const heading = unit(target.x - impact.x, target.y - impact.y);
        reflected.push({
          id: ++this.serial,
          kind: "psychic",
          ...impact,
          vx: heading.x * 360,
          vy: heading.y * 360,
          life: 1.6,
          damage: 14,
          ally: true,
          color: spec.color,
          radius: 10,
          splash: 0,
          source: this.player.id,
          target: target.id,
          age: 0,
          hits: []
        });
      }
      this.shots = [...this.shots.filter((shot) => shot.life > 0), ...reflected];
    }
    leaveComboField(shot, enemy) {
      const owner = this.actorById(shot.source);
      if (!owner || owner.hp <= 0) return;
      const kind = this.comboForActor(owner)?.id;
      if (kind !== "meteor-echo" && kind !== "bubble-web") return;
      if (kind === "meteor-echo" ? shot.kind !== "meteor" : shot.kind !== "bubble") return;
      const nearby = this.comboFields.find((field) => field.kind === kind && field.source === owner.id && distance(field, enemy) < 50);
      if (nearby) {
        if (kind === "bubble-web") nearby.life = nearby.duration;
        return;
      }
      const duration = kind === "meteor-echo" ? 0.65 : 3;
      const owned = this.comboFields.filter((field) => field.source === owner.id);
      if (owned.length >= 6) this.comboFields = this.comboFields.filter((field) => field.id !== owned[0].id);
      this.comboFields.push({
        id: ++this.serial,
        x: enemy.x,
        y: enemy.y,
        kind,
        source: owner.id,
        power: owner === this.buddy ? 0.5 : 1,
        radius: 85,
        life: duration,
        duration,
        wait: kind === "meteor-echo" ? 0.45 : 0,
        tick: 0
      });
    }
    updateComboFields(dt) {
      for (const field of this.comboFields) {
        field.life -= dt;
        field.wait -= dt;
        field.tick -= dt;
        if (field.life <= 0 || field.wait > 0) continue;
        const echo = field.kind === "meteor-echo";
        for (const enemy of this.enemies) {
          if (enemy.hp <= 0 || distance(enemy, field) > field.radius + enemy.radius || this.blocked(field, enemy)) continue;
          if (echo) enemy.guardBroken = Math.max(enemy.guardBroken ?? 0, 3);
          else enemy.slow = Math.max(enemy.slow ?? 0, 0.6);
          if (echo || field.tick <= 0) this.hitEnemy(enemy, (echo ? 14 : 3) * field.power, field, echo);
          if (this.terminal()) return;
        }
        if (echo) {
          field.life = 0;
          this.effect(field, "#bacbff", field.radius, "ring");
        } else if (field.tick <= 0) field.tick = 0.6;
      }
      this.comboFields = this.comboFields.filter((field) => field.life > 0);
    }
    random() {
      this.randomState = Math.imul(this.randomState, 1664525) + 1013904223 | 0;
      return (this.randomState >>> 0) / 4294967296;
    }
    makeActor(id, x, y) {
      const spec = hero(id);
      return { id: ++this.serial, art: id, x, y, hp: spec.hp, maxHp: spec.hp, radius: RADIUS, cooldown: 0, hurt: 0, shield: 0, energy: 25, revive: 0, crystalPower: 0 };
    }
    makeEnemy(kind, x, y) {
      const baseHp = kind === "boss" ? this.challenge.bossHp : kind === "guard" ? 42 : kind === "charger" ? 26 : kind === "shooter" ? 24 : kind === "dummy" ? 24 : 20;
      const hp = kind === "dummy" ? baseHp : Math.round(baseHp * this.level.strength * (kind === "boss" ? 1 : this.challenge.enemyHp));
      const art = kind === "boss" ? this.level.boss.art : kind === "dummy" ? "machoke" : this.level.enemyArt[kind] ?? (kind === "shooter" ? "spewpa" : "machoke");
      return {
        id: ++this.serial,
        art,
        kind,
        x,
        y,
        hp,
        maxHp: hp,
        radius: kind === "boss" ? 30 : 17,
        cooldown: 0,
        hurt: 0,
        shield: 0,
        energy: 0,
        revive: 0,
        timer: 1.5,
        turn: 0,
        facing: Math.atan2(this.player.y - y, this.player.x - x)
      };
    }
    emit(event) {
      if (this.events.length < 40) this.events.push(event);
    }
    terminal() {
      return this.phase === "won" || this.phase === "lost";
    }
    announce(text2) {
      this.announcement = text2;
      this.announcementTime = 4;
    }
    effect(point, color, radius = 65, kind = "burst") {
      this.effects.push({ ...point, color, radius, kind, life: 0.65, duration: 0.65 });
      if (this.effects.length > 160) this.effects.shift();
    }
    get boss() {
      return this.enemies.find((enemy) => enemy.kind === "boss" && enemy.hp > 0);
    }
    get featuredSpecial() {
      return [...this.specialCasts].reverse().find((cast) => !cast.companion) ?? this.specialCasts[this.specialCasts.length - 1];
    }
    get stage() {
      if (this.phase === "practice" || this.phase === "paused" && this.beforePause === "practice") return "PRACTICE";
      return this.bossArrived ? this.bossEnraged ? "BOSS: PHASE 2" : "BOSS BATTLE" : this.elapsed < 45 ? "ROUND 1" : "ROUND 2";
    }
    pause() {
      if (this.phase === "practice" || this.phase === "playing") {
        this.beforePause = this.phase;
        this.phase = "paused";
      }
    }
    resume() {
      if (this.phase === "paused") this.phase = this.beforePause;
    }
    finishPractice() {
      if (this.phase !== "practice") return;
      this.phase = "playing";
      this.obstacles.splice(0, this.obstacles.length, ...this.level.cover.map((rect) => ({ ...rect })));
      this.setupCrystals();
      this.setupWoodland();
      this.setupTricks();
      this.comboFields = [];
      this.specialCasts = [];
      this.enemies = [];
      this.shots = [];
      this.effects = [];
      this.pickups = [];
      this.flames = [];
      this.bursts = [];
      this.player.hp = this.player.maxHp;
      this.player.energy = 25;
      this.player.cooldown = 0;
      this.targetId = null;
      this.targetOwner.clear();
      this.player.x = 500;
      this.player.y = 485;
      if (this.buddy) {
        this.buddy.x = 575;
        this.buddy.y = 485;
      }
      this.announce("You have got this! Round 1 begins.");
    }
    step(dt, input = { x: 0, y: 0 }) {
      if (this.phase !== "playing" && this.phase !== "practice") return;
      dt = clamp(dt, 0, 1 / 30);
      const practice = this.phase === "practice";
      if (practice) this.practiceTime += dt;
      else this.elapsed += dt;
      if (!practice && !this.bossArrived && this.upgradeRound < 2 && this.elapsed >= [28, 58][this.upgradeRound]) {
        this.offerUpgrade();
        return;
      }
      this.announcementTime = Math.max(0, this.announcementTime - dt);
      this.effects = this.effects.filter((effect) => (effect.life -= dt) > 0);
      this.specialCasts = this.specialCasts.filter((cast) => (cast.life -= dt) > 0);
      for (const actor of [this.player, ...this.buddy ? [this.buddy] : [], ...this.enemies]) {
        actor.cooldown = Math.max(0, actor.cooldown - dt);
        actor.hurt = Math.max(0, actor.hurt - dt);
        actor.shield = Math.max(0, actor.shield - dt);
        actor.crystalPower = Math.max(0, (actor.crystalPower ?? 0) - dt);
        actor.slow = Math.max(0, (actor.slow ?? 0) - dt);
        actor.orbitCooldown = Math.max(0, (actor.orbitCooldown ?? 0) - dt);
        actor.tailwind = Math.max(0, (actor.tailwind ?? 0) - dt);
        actor.attackTime = Math.max(0, (actor.attackTime ?? 0) - dt);
      }
      const length = Math.hypot(input.x, input.y);
      const direction = length > 1 ? unit(input.x, input.y) : input;
      const old = { x: this.player.x, y: this.player.y };
      const speed = hero(this.options.character).speed * (this.has(this.player, "swift-feet") ? 1.15 : 1) * ((this.player.slow ?? 0) > 0 ? 0.65 : 1) * ((this.player.tailwind ?? 0) > 0 ? 1.3 : 1);
      this.move(this.player, direction.x * speed * dt, direction.y * speed * dt, RADIUS);
      this.traveled += distance(old, this.player);
      if (!practice) {
        this.updateObjective(dt);
        this.updateWoodland(dt);
      }
      if (!practice) this.updateTricks(dt);
      if (this.terminal()) return;
      this.player.energy = Math.min(100, this.player.energy + dt * (this.has(this.player, "quick-charge") ? 8.4 : 6));
      this.updateHaunts(dt);
      if (this.terminal()) return;
      this.attack(this.player, false);
      if (this.terminal()) return;
      this.updateBuddy(dt, practice);
      if (this.terminal()) return;
      if (!practice) {
        this.updateEncounters(dt);
        this.updateEnemies(dt);
        if (this.terminal()) return;
        this.updateHazards(dt);
      }
      if (this.terminal()) return;
      this.updateBursts(dt);
      this.updateMoonlight(dt);
      if (this.terminal()) return;
      this.updateTrickProtection(dt);
      this.updateComboFields(dt);
      if (this.terminal()) return;
      this.updateGuardians(dt);
      if (this.terminal()) return;
      this.updateShots(dt);
      if (this.terminal()) return;
      this.updateFlames(dt);
      if (this.terminal()) return;
      this.collect(dt);
      if (practice && this.traveled > 110 && this.hits > 0) this.finishPractice();
    }
    has(actor, upgrade) {
      return actor === this.player ? this.upgradesTaken.includes(upgrade) : actor === this.buddy && this.buddyUpgrades.includes(upgrade);
    }
    offerUpgrade() {
      const available = UPGRADES.filter((item) => !this.upgradesTaken.includes(item.id));
      const shuffle = (items) => {
        for (let i = items.length - 1; i > 0; i--) {
          const swap = Math.floor(this.random() * (i + 1));
          [items[i], items[swap]] = [items[swap], items[i]];
        }
        return items;
      };
      const signature = shuffle(available.filter((item) => item.hero === this.options.character)).slice(0, 2);
      const utility = shuffle(available.filter((item) => !item.hero)).slice(0, 1);
      this.upgradeChoices = shuffle([...signature, ...utility]);
      this.upgradeRound++;
      this.levelUpBuddy();
      this.phase = "upgrade";
      this.emit("upgrade");
    }
    levelUpBuddy() {
      if (!this.buddy) return;
      const priority = BUDDY_ATTACK_PRIORITY[this.buddy.art];
      const id = priority.find((candidate) => !this.buddyUpgrades.includes(candidate) && UPGRADES.some((item) => item.id === candidate && item.category === "attack"));
      if (!id) return;
      this.lastBuddyUpgrade = UPGRADES.find((item) => item.id === id);
      const before = this.comboForActor(this.buddy);
      this.buddyUpgrades.push(id);
      if (!before && this.comboForActor(this.buddy)) {
        this.effect(this.buddy, hero(this.buddy.art).color, 100, "ring");
        this.emit("combo");
      }
    }
    updateObjective(dt) {
      if (this.level.goal.kind !== "defeat") {
        for (const node of this.goalNodes) {
          if (node.done) continue;
          const hold = this.level.goal.kind === "collect" ? 0 : this.level.goal.kind === "beacon" ? 2 : 1.2;
          if (distance(this.player, node) < (hold ? 56 : 35)) node.progress = hold ? Math.min(1, node.progress + dt / hold) : 1;
          else node.progress = Math.max(0, node.progress - dt * 0.5);
          if (node.progress >= 1) {
            node.done = true;
            this.effect(node, this.level.colors.accent, 60, "heal");
            this.emit("pickup");
          }
        }
      }
      if (!this.objectiveRewarded && this.objectiveComplete) {
        this.objectiveRewarded = true;
        this.player.hp = Math.min(this.player.maxHp, this.player.hp + 2);
        this.player.energy = 100;
        this.announce("Bonus complete! Two hearts and a charged special.");
        this.effect(this.player, "#b8f2d2", 95, "heal");
        this.emit("objective");
      }
    }
    chooseUpgrade(id) {
      if (this.phase !== "upgrade" || !this.upgradeChoices.some((item) => item.id === id)) return false;
      const choice = this.upgradeChoices.find((item) => item.id === id);
      const beforeCombo = this.comboForActor(this.player);
      this.upgradesTaken.push(id);
      if (id === "big-heart" || id === "steel-armor" || id === "meteor-armor") {
        this.player.maxHp += 3;
        this.player.hp = Math.min(this.player.maxHp, this.player.hp + 3);
      }
      this.upgradeChoices = [];
      this.player.shield = Math.max(this.player.shield, 1);
      if (this.buddy) this.buddy.shield = Math.max(this.buddy.shield, 1);
      this.player.energy = Math.min(100, this.player.energy + 20);
      this.phase = "playing";
      const combo = this.comboForActor(this.player);
      if (combo && !beforeCombo) {
        this.effect(this.player, hero(this.options.character).color, 125, "ring");
        this.emit("combo");
        this.announce(combo.name + " combo unlocked! " + combo.description);
      } else this.announce(choice.name + "! Try your new power.");
      return true;
    }
    updateEncounters(dt) {
      if (!this.bossArrived && this.elapsed >= 90) {
        this.bossArrived = true;
        this.enemies = [this.makeEnemy("boss", 500, 148)];
        this.flames = [];
        this.bursts = [];
        this.comboFields = [];
        this.shots = this.shots.filter((shot) => shot.ally);
        this.targetOwner.clear();
        this.targetId = null;
        this.announce(this.level.boss.name + " has arrived! Watch the ground.");
        this.emit("boss");
        this.pickups.push({ x: 500, y: 420, id: ++this.serial, life: 35, kind: "health" });
      }
      if (this.bossArrived) return;
      if (this.elapsed >= 45 && this.elapsed - dt < 45) this.announce("Round 2 - use the stone shelters!");
      this.spawnTimer -= dt;
      this.supplyTimer -= dt;
      if (this.supplyTimer <= 0) {
        this.supplyTimer = this.challenge.supplyInterval;
        this.pickups.push({ id: ++this.serial, x: 470 + this.random() * 60, y: 290 + this.random() * 55, kind: "health", life: 32 });
      }
      const max = this.challenge.enemyLimit;
      if (this.spawnTimer > 0 || this.enemies.length >= max) return;
      this.spawnTimer = this.challenge.spawnInterval;
      const sites = [{ x: 85, y: 100 }, { x: 500, y: 65 }, { x: 915, y: 110 }, { x: 85, y: 510 }, { x: 915, y: 510 }].filter((point2) => distance(point2, this.player) > 220);
      let point = sites[Math.floor(this.random() * sites.length)] ?? { x: 500, y: 65 };
      let kind = "chaser";
      let crystalGuide = false;
      if (this.elapsed >= 15 && !this.introducedCharger && this.level.enemies.includes("charger")) {
        kind = "charger";
        this.introducedCharger = true;
        const pillar = this.crystalFocus;
        if (pillar) {
          const away = unit(pillar.x - this.player.x, pillar.y - this.player.y);
          const candidate = { x: pillar.x + away.x * 140, y: pillar.y + away.y * 140 };
          if (this.walkable(candidate, 17) && distance(candidate, this.player) > 160 && !blocked(candidate, pillar, 18, this.level.cover)) point = candidate;
          crystalGuide = true;
          this.announce("Crystal trick: line up a charge with a tall crystal, then dodge!");
        } else this.announce("Orange stripe? Step aside for a charge!");
      } else if (this.elapsed >= 45 && !this.introducedGuard && this.level.enemies.includes("guard")) {
        kind = "guard";
        this.introducedGuard = true;
        this.announce("A shield! Try a side or a ghost flame.");
      } else if (this.elapsed >= 45) kind = this.level.enemies[Math.floor(this.random() * this.level.enemies.length)];
      else if (this.elapsed >= 15 && this.random() < 0.35) kind = this.level.enemies[0];
      const challenger = this.makeEnemy(kind, point.x, point.y);
      if (crystalGuide) {
        challenger.hp = challenger.maxHp = Math.max(challenger.hp, 120);
        challenger.crystalGuide = true;
      }
      this.enemies.push(challenger);
    }
    attack(actor, companion) {
      if (actor.hp <= 0) return;
      const spec = hero(actor.art);
      const eligible = (enemy) => enemy.hp > 0 && distance(actor, enemy) <= spec.range && (actor.art === "duskull" || actor.art === "darmanitan" || actor.art === "espathra" || !this.blocked(actor, enemy, actor.art === "greninja" ? 9 : actor.art === "metagross" ? 14 : actor.art === "araquanid" ? 13 : actor.art === "salamence" ? 12 : 3));
      let target = this.enemies.find((enemy) => enemy.id === this.targetOwner.get(actor.id) && eligible(enemy));
      if (!target) target = this.enemies.filter(eligible).sort((a, b) => distance(actor, a) - distance(actor, b))[0];
      if (!companion) this.targetId = target?.id ?? null;
      if (!target) {
        this.targetOwner.delete(actor.id);
        return;
      }
      this.targetOwner.set(actor.id, target.id);
      if (actor.energy >= 100) this.special(actor, companion, target);
      if (actor.cooldown > 0 || target.hp <= 0) return;
      const charged = (actor.crystalPower ?? 0) > 0;
      actor.cooldown = spec.interval * (companion ? 1.3 : charged ? 0.78 : 1);
      actor.attackTime = 0.3;
      actor.aim = Math.atan2(target.y - actor.y, target.x - actor.x);
      const power = companion ? 0.5 : charged ? 1.3 : 1;
      const kind = spec.attack;
      this.launch(actor, target, kind, power);
      let extra = kind === "water" ? 2 : this.has(actor, "steel-double") || this.has(actor, "ghost-twins") || this.has(actor, "fire-twins") || this.has(actor, "psy-twins") || this.has(actor, "meteor-twins") ? 1 : 0;
      if (charged && kind === "metal") extra = 2;
      if (charged && kind === "fire") extra = Math.max(1, extra);
      if (charged && kind === "meteor") extra = 2;
      for (let i = 1; i <= extra; i++) this.bursts.push({ actor, target, kind, power, delay: kind === "water" ? i * 0.1 : 0.2 });
      if (!companion) this.emit(kind);
    }
    shotAngles(actor, kind, charged) {
      if (kind === "bubble") return charged || this.has(actor, "bubble-fan") ? [-0.12, -0.06, 0, 0.06, 0.12] : [-0.1, 0, 0.1];
      if (kind === "gust") return charged || this.has(actor, "gust-fan") ? [-0.1, 0, 0.1] : [-0.065, 0.065];
      if (kind === "water" && (charged || this.has(actor, "water-fan"))) return [-0.24, 0, 0.24];
      if (kind === "ghost" && charged) return [-0.45, 0, 0.45];
      return [0];
    }
    launch(actor, target, kind, power) {
      const spec = hero(actor.art);
      const aim = Math.atan2(target.y - actor.y, target.x - actor.x);
      const charged = (actor.crystalPower ?? 0) > 0;
      const angles = this.shotAngles(actor, kind, charged);
      for (const offset of angles) {
        const speed = kind === "bubble" ? 230 : kind === "meteor" ? 390 : kind === "ghost" ? 220 : kind === "water" ? 630 : kind === "gust" || kind === "psychic" ? 480 : 490;
        const angle = aim + offset + (kind === "ghost" ? 0.5 : 0);
        const shot = {
          id: ++this.serial,
          x: actor.x,
          y: actor.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: kind === "ghost" ? 2.4 : spec.range / speed + 0.12,
          damage: spec.damage * power,
          ally: true,
          color: spec.color,
          splash: 0,
          radius: kind === "ghost" ? 11 : 7,
          kind,
          charged,
          source: actor.id,
          target: target.id,
          age: 0,
          from: { x: actor.x, y: actor.y },
          hits: []
        };
        if (kind === "meteor") {
          shot.splash = charged ? 105 : this.has(actor, "meteor-burst") ? 85 : 50;
          shot.radius = 14;
        }
        if (kind === "bubble") shot.radius = 13;
        if (kind === "gust") {
          shot.pierce = this.has(actor, "gust-pierce") ? 4 : 2;
          shot.radius = 12;
        }
        if (kind === "psychic") {
          shot.splash = charged ? 115 : this.has(actor, "psy-wide") ? 100 : 65;
          shot.radius = 12;
        }
        if (kind === "metal") {
          shot.spread = this.comboForActor(actor)?.id === "steel-ring" ? Math.PI : charged ? 1.2 : this.has(actor, "steel-wide") ? 1 : 0.58;
          shot.life = spec.range / speed;
        }
        if (kind === "ghost") shot.haunt = this.has(actor, "ghost-haunt") ? 5 : 3;
        if (kind === "water") {
          shot.pierce = this.has(actor, "water-pierce") ? 5 : 2;
          shot.boomerang = charged || this.has(actor, "water-return");
          shot.returnAt = shot.life;
          if (shot.boomerang) shot.life += 1.2;
        }
        if (kind === "fire") {
          shot.duration = 0.68;
          shot.life = 1;
          shot.to = { x: target.x, y: target.y };
          shot.splash = charged ? 125 : this.has(actor, "fire-big") ? 100 : 72;
        }
        this.shots.push(shot);
      }
    }
    updateBursts(dt) {
      const pending = this.bursts;
      this.bursts = [];
      for (const burst of pending) {
        burst.delay -= dt;
        if (burst.delay > 0) {
          this.bursts.push(burst);
          continue;
        }
        if (burst.actor.hp <= 0) continue;
        const target = burst.target.hp > 0 ? burst.target : this.enemies.find((enemy) => enemy.hp > 0 && distance(burst.actor, enemy) < hero(burst.actor.art).range);
        if (target) this.launch(burst.actor, target, burst.kind, burst.power);
      }
    }
    special(actor, companion, target) {
      const spec = hero(actor.art);
      actor.energy = 0;
      const power = companion ? 0.5 : 1;
      const radius = actor.art === "steelix" ? 290 : actor.art === "darmanitan" ? 95 : actor.art === "duskull" ? 140 : actor.art === "espathra" ? 210 : actor.art === "salamence" ? 300 : 340;
      if (actor.art === "duskull") actor.shield = this.has(actor, "ghost-guard") ? 7 : 4.5;
      if (actor.art === "steelix") actor.shield = 1.2;
      if (actor.art === "metagross") actor.shield = 3;
      if (actor.art === "araquanid") actor.shield = this.has(actor, "bubble-guard") ? 5 : 3;
      if (actor.art === "salamence") actor.shield = this.has(actor, "gust-guard") ? 3.5 : 1.5;
      if (actor.art === "espathra") actor.hp = Math.min(actor.maxHp, actor.hp + (this.has(actor, "psy-mend") ? 3 : 2));
      const center = actor.art === "darmanitan" ? { x: target.x, y: target.y } : actor;
      this.specialCasts.push({
        x: center.x,
        y: center.y,
        hero: spec.id,
        source: actor.id,
        companion,
        origin: { x: actor.x, y: actor.y },
        target: { x: target.x, y: target.y },
        angle: Math.atan2(target.y - actor.y, target.x - actor.x),
        radius,
        life: SPECIAL_SECONDS,
        duration: SPECIAL_SECONDS
      });
      this.specialCasts = this.specialCasts.slice(-6);
      if (actor.art === "greninja") {
        const aim = Math.atan2(target.y - actor.y, target.x - actor.x);
        for (let i = -2; i <= 2; i++) {
          const angle = aim + i * 0.15;
          this.shots.push({
            id: ++this.serial,
            x: actor.x,
            y: actor.y,
            vx: Math.cos(angle) * 560,
            vy: Math.sin(angle) * 560,
            life: 0.72,
            damage: 25 * power,
            color: spec.color,
            ally: true,
            splash: 0,
            radius: 8,
            kind: "water",
            source: actor.id,
            hits: [],
            pierce: this.has(actor, "water-pierce") ? 5 : 2,
            age: 0
          });
        }
      } else for (const enemy of this.enemies.slice()) {
        if (enemy.hp > 0 && distance(center, enemy) <= radius && (actor.art === "espathra" || !this.blocked(center, enemy))) {
          if (actor.art === "steelix") enemy.guardBroken = 3;
          if (actor.art === "metagross") enemy.guardBroken = 4;
          if (actor.art === "araquanid") enemy.slow = Math.max(enemy.slow ?? 0, this.has(actor, "bubble-sticky") ? 3 : 1.8);
          this.hitEnemy(enemy, 44 * power, center, true);
          if (actor.art === "salamence" && enemy.hp > 0) {
            enemy.stun = Math.max(enemy.stun ?? 0, enemy.kind === "boss" ? 0.5 : 1.2);
            const away = unit(enemy.x - actor.x, enemy.y - actor.y);
            this.move(enemy, away.x * 55, away.y * 55, enemy.radius);
          }
        }
      }
      if (actor.art === "darmanitan") this.makeFlame(center, this.has(actor, "fire-big") ? 125 : 95, 3 * power, actor.id);
      this.emit(`special-${spec.id}`);
      if (!companion) this.announce(spec.special + "!");
    }
    updateBuddy(dt, practice) {
      const buddy = this.buddy;
      if (!buddy) return;
      if (buddy.hp <= 0) {
        buddy.revive = distance(this.player, buddy) < 85 ? buddy.revive + dt : 0;
        if (buddy.revive >= 1.5) {
          buddy.hp = Math.ceil(buddy.maxHp / 2);
          buddy.shield = 3;
          buddy.revive = 0;
          this.effect(buddy, "#a4f4d0", 70, "heal");
        }
        return;
      }
      buddy.energy = Math.min(100, buddy.energy + dt * 5);
      let goal = { x: this.player.x + (this.player.x < 500 ? 65 : -65), y: this.player.y + 30 };
      const nearby = this.enemies.filter((enemy) => enemy.hp > 0).sort((a, b) => distance(buddy, a) - distance(buddy, b))[0];
      if (nearby && distance(buddy, nearby) < 260 && distance(buddy, nearby) < 115) {
        const away = unit(buddy.x - nearby.x, buddy.y - nearby.y);
        goal = { x: buddy.x + away.x * 100, y: buddy.y + away.y * 100 };
      }
      for (const hazard of this.hazards) {
        if (hazard.fired) continue;
        if (hazard.kind === "circle" && distance(buddy, hazard) < hazard.radius + 35) {
          const away = unit(buddy.x - hazard.x || 1, buddy.y - hazard.y);
          goal = { x: hazard.x + away.x * (hazard.radius + 65), y: hazard.y + away.y * (hazard.radius + 65) };
        } else if (hazard.kind === "line" && segmentDistance(buddy, hazard, hazard.end) < hazard.radius + 35) {
          const vector = unit(hazard.end.x - hazard.x, hazard.end.y - hazard.y);
          const sign = (buddy.x - hazard.x) * -vector.y + (buddy.y - hazard.y) * vector.x >= 0 ? 1 : -1;
          goal = { x: buddy.x - vector.y * 150 * sign, y: buddy.y + vector.x * 150 * sign };
        }
      }
      if (distance(buddy, goal) > 16) {
        const vector = this.navigate(buddy, goal, RADIUS);
        const speed = 185 * ((buddy.slow ?? 0) > 0 ? 0.65 : 1) * ((buddy.tailwind ?? 0) > 0 ? 1.3 : 1);
        this.move(buddy, vector.x * speed * dt, vector.y * speed * dt, RADIUS);
      }
      if (!practice) this.attack(buddy, true);
    }
    cardEnemyAttack(enemy, target) {
      const attack = ENEMY_ATTACKS[enemy.art];
      if (enemy.kind === "boss" || !attack) return false;
      if (enemy.timer > 0 || distance(enemy, target) > 360) return true;
      const wait = this.challenge.bossWarning;
      enemy.timer = this.challenge.shooterInterval * attack.interval;
      if (attack.kind === "acid") {
        const acid = this.addHazard(target, "circle", 68, wait);
        acid.payload = "acid";
        acid.life = 3.2;
      } else if (attack.kind === "meteor") {
        const aim = Math.atan2(target.y - enemy.y, target.x - enemy.x);
        for (const offset of [-Math.PI / 4, Math.PI / 4]) {
          const direction = { x: Math.cos(aim + offset) * 120, y: Math.sin(aim + offset) * 120 };
          this.addHazard(
            { x: target.x - direction.x, y: target.y - direction.y },
            "line",
            18,
            wait,
            { x: target.x + direction.x, y: target.y + direction.y }
          ).payload = "meteor";
        }
      } else {
        const aim = Math.atan2(target.y - enemy.y, target.x - enemy.x);
        for (const offset of [-0.3, 0, 0.3]) {
          const speed = this.challenge.projectileSpeed * 0.8;
          this.shots.push({
            id: ++this.serial,
            x: enemy.x,
            y: enemy.y,
            vx: Math.cos(aim + offset) * speed,
            vy: Math.sin(aim + offset) * speed,
            life: 5,
            damage: 1,
            ally: false,
            color: "#72d9ee",
            splash: 0,
            radius: 12,
            kind: "bubble"
          });
        }
      }
      return true;
    }
    updateEnemies(dt) {
      for (const enemy of this.enemies) {
        if (enemy.hp <= 0) continue;
        const targets = [this.player, ...this.buddy && this.buddy.hp > 0 ? [this.buddy] : []];
        const target = targets.sort((a, b) => distance(enemy, a) - distance(enemy, b))[0];
        const moonlit = this.lanterns.some((lantern) => lantern.light > 0 && distance(enemy, lantern) < MOONLIGHT_RADIUS + enemy.radius);
        const slow = ((enemy.haunt ?? 0) > 0 ? enemy.hauntSlow ?? 0.68 : 1) * ((enemy.slow ?? 0) > 0 ? enemy.kind === "boss" ? 0.8 : 0.6 : 1) * (moonlit ? enemy.kind === "boss" ? 0.75 : 0.55 : 1);
        enemy.timer -= dt;
        enemy.stun = Math.max(0, (enemy.stun ?? 0) - dt);
        if (enemy.stun > 0) continue;
        const cardAttack = this.cardEnemyAttack(enemy, target);
        if (enemy.kind === "boss") {
          if (!this.bossEnraged && enemy.hp <= enemy.maxHp * 0.5) {
            this.bossEnraged = true;
            this.announce(this.level.boss.name + " phase 2! Watch for new patterns.");
            this.effect(enemy, "#ff9c78", 120, "ring");
            this.emit("boss");
          }
          if (enemy.timer <= 0 && !this.hazards.some((hazard) => !hazard.fired)) {
            const wait = this.challenge.bossWarning + (this.bossEnraged ? 0.2 : 0);
            this.castBossPattern(enemy, wait);
            enemy.timer = wait + (this.challenge.bossRest - (this.bossEnraged ? 0.6 : 0));
          }
          if (!this.hazards.some((hazard) => !hazard.fired) && distance(enemy, this.player) > 205) {
            const direction = this.navigate(enemy, this.player, enemy.radius);
            const speed = (this.level.boss.style === "water" || this.level.boss.style === "tide" || this.level.boss.style === "cyclone" ? 95 : 48) * this.challenge.movement;
            this.move(enemy, direction.x * dt * speed * slow, direction.y * dt * speed * slow, enemy.radius);
          }
        } else if (enemy.kind === "chaser") {
          const direction = this.navigate(enemy, target, enemy.radius);
          const speed = this.challenge.chaserSpeed * slow;
          this.move(enemy, direction.x * dt * speed, direction.y * dt * speed, enemy.radius);
        } else if (enemy.kind === "charger") {
          if ((enemy.windup ?? 0) > 0) {
            enemy.windup = Math.max(0, enemy.windup - dt);
            if (enemy.windup === 0) {
              enemy.dash = 0.52;
              enemy.timer = this.challenge.chargeRest;
            }
          } else if ((enemy.dash ?? 0) > 0) {
            enemy.dash = Math.max(0, enemy.dash - dt);
            const before = { x: enemy.x, y: enemy.y };
            const dx = enemy.dashDirection.x * 440 * slow * dt, dy = enemy.dashDirection.y * 440 * slow * dt;
            this.move(enemy, dx, dy, enemy.radius);
            const pillar = this.crystals.find((item) => !item.broken && circleRect(enemy, enemy.radius + Math.hypot(dx, dy) + 1, item.rect) && segmentRect(before, { x: before.x + dx, y: before.y + dy }, item.rect, enemy.radius));
            if (pillar) {
              this.shatterCrystal(pillar);
              continue;
            }
          } else if (enemy.timer <= 0 && distance(enemy, target) < 310) {
            enemy.dashDirection = unit(target.x - enemy.x, target.y - enemy.y);
            enemy.windup = enemy.crystalGuide ? Math.max(1.6, this.challenge.chargeWarning) : this.challenge.chargeWarning;
            this.emit("charge");
          } else {
            const direction = this.navigate(enemy, target, enemy.radius);
            this.move(enemy, direction.x * 52 * this.challenge.movement * slow * dt, direction.y * 52 * this.challenge.movement * slow * dt, enemy.radius);
          }
        } else if (enemy.kind === "guard") {
          const desired = Math.atan2(target.y - enemy.y, target.x - enemy.x);
          const delta = Math.atan2(Math.sin(desired - (enemy.facing ?? 0)), Math.cos(desired - (enemy.facing ?? 0)));
          enemy.facing = (enemy.facing ?? 0) + clamp(delta, -0.8 * dt, 0.8 * dt);
          if (distance(enemy, target) > 75) {
            const direction = this.navigate(enemy, target, enemy.radius);
            this.move(enemy, direction.x * 48 * this.challenge.movement * slow * dt, direction.y * 48 * this.challenge.movement * slow * dt, enemy.radius);
          }
        } else if (enemy.kind === "shooter" && !cardAttack && enemy.timer <= 0) {
          enemy.timer = this.challenge.shooterInterval;
          const aim = Math.atan2(target.y - enemy.y, target.x - enemy.x);
          for (let i = 0; i < this.challenge.shooterShots; i++) {
            const angle = aim + (i - (this.challenge.shooterShots - 1) / 2) * 0.24;
            this.shots.push({
              id: ++this.serial,
              x: enemy.x,
              y: enemy.y,
              vx: Math.cos(angle) * this.challenge.projectileSpeed,
              vy: Math.sin(angle) * this.challenge.projectileSpeed,
              life: 7,
              damage: 1,
              ally: false,
              color: "#ff937d",
              splash: 0,
              radius: 9
            });
          }
        }
        for (const actor of targets) {
          if (distance(enemy, actor) < enemy.radius + actor.radius + 2) this.hurtActor(actor, enemy.kind === "charger" && (enemy.dash ?? 0) > 0 ? 2 : 1);
        }
      }
    }
    castCardBossPattern(enemy, pattern, wait, end) {
      if (this.level.boss.style === "acid") {
        const pool = this.addHazard(this.player, "circle", 88, wait);
        pool.payload = "acid";
        pool.life = 2.6;
        if (this.bossEnraged) {
          const extra = this.addHazard({ x: clamp(this.player.x + 160, 100, 900), y: clamp(this.player.y - 90, 100, 520) }, "circle", 68, wait + 0.35);
          extra.payload = "acid";
          extra.life = 2.6;
        }
      } else if (this.level.boss.style === "meteor") {
        if (pattern === 1) this.addHazard(enemy, "circle", 150, wait).payload = "meteor";
        else for (const sign of [-1, 1]) this.addHazard(
          { x: this.player.x - 120, y: this.player.y - sign * 120 },
          "line",
          22,
          wait,
          { x: this.player.x + 120, y: this.player.y + sign * 120 }
        ).payload = "meteor";
        if (this.bossEnraged) this.addHazard(this.player, "circle", 65, wait + 0.3);
      } else if (this.level.boss.style === "tide") {
        this.addHazard(pattern === 0 ? enemy : this.player, pattern === 0 ? "line" : "circle", pattern === 0 ? 26 : 82, wait, pattern === 0 ? end : this.player).payload = "bubble";
        if (this.bossEnraged) this.addHazard({ x: clamp(this.player.x - 150, 90, 910), y: this.player.y }, "circle", 65, wait + 0.3).payload = "bubble";
      } else if (this.level.boss.style === "cyclone") {
        this.addHazard(enemy, pattern === 0 ? "line" : "circle", pattern === 0 ? 32 : 160, wait, pattern === 0 ? end : enemy).payload = "gust";
        if (this.bossEnraged) this.addHazard(this.player, "circle", 70, wait + 0.3);
      } else if (this.level.boss.style === "mirage") {
        this.addHazard(this.player, "circle", 72, wait).payload = "psychic";
        if (pattern > 0 || this.bossEnraged) this.addHazard({ x: clamp(this.player.x + (this.player.x < 500 ? 185 : -185), 90, 910), y: clamp(this.player.y - 90, 90, 530) }, "circle", 60, wait + 0.35).payload = "psychic";
      } else return false;
      return true;
    }
    castBossPattern(enemy, wait) {
      const direction = unit(this.player.x - enemy.x, this.player.y - enemy.y);
      const pattern = enemy.turn++ % (this.bossEnraged ? 3 : 2);
      const end = { x: enemy.x + direction.x * 470, y: enemy.y + direction.y * 470 };
      if (this.castCardBossPattern(enemy, pattern, wait, end)) return;
      if (this.level.boss.style === "haunt") {
        this.addHazard(this.player, "circle", 85, wait).payload = "ghost";
        if (this.bossEnraged) this.addHazard({ x: clamp(this.player.x + 150, 100, 900), y: clamp(this.player.y - 90, 100, 520) }, "circle", 65, wait + 0.3).payload = "ghost";
      } else if (this.level.boss.style === "quake") {
        if (pattern === 1) this.addHazard(enemy, "circle", 165, wait);
        else for (const offset of [-90, 90]) this.addHazard({ x: clamp(this.player.x + offset, 70, 930), y: 48 }, "line", 32, wait, { x: clamp(this.player.x + offset, 70, 930), y: 572 });
        if (this.bossEnraged) this.addHazard(this.player, "circle", 70, wait + 0.25);
      } else if (this.level.boss.style === "eruption") {
        this.addHazard(this.player, "circle", 90, wait).payload = "fire";
        if (this.bossEnraged) this.addHazard({ x: clamp(this.player.x - 145, 100, 900), y: clamp(this.player.y + 80, 100, 520) }, "circle", 75, wait + 0.3).payload = "fire";
      } else if (this.level.boss.style === "water") {
        this.addHazard(enemy, "line", 28, wait, end).payload = "water";
        if (this.bossEnraged) this.addHazard(this.player, "circle", 80, wait + 0.25);
      } else if (this.bossEnraged && pattern === 1) {
        this.addHazard(this.player, "circle", 100, wait);
      } else {
        this.addHazard(enemy, pattern === 0 ? "line" : "circle", pattern === 0 ? 38 : 155, wait, end);
        if (this.bossEnraged && pattern === 0) this.addHazard(
          { x: enemy.x + direction.y * 230, y: enemy.y - direction.x * 230 },
          "line",
          30,
          wait,
          { x: enemy.x - direction.y * 230, y: enemy.y + direction.x * 230 }
        );
      }
    }
    addHazard(point, kind, radius, wait, end = point) {
      const hazard = { x: point.x, y: point.y, end: { ...end }, kind, radius, wait, duration: wait, fired: false, life: 0.5 };
      this.hazards.push(hazard);
      return hazard;
    }
    chargeEnd(enemy) {
      const direction = enemy.dashDirection ?? { x: 0, y: 1 };
      let destination = { x: enemy.x, y: enemy.y };
      for (let step = 1; step <= 28; step++) {
        const candidate = { x: enemy.x + direction.x * step * 8, y: enemy.y + direction.y * step * 8 };
        if (!this.walkable(candidate, enemy.radius)) break;
        destination = candidate;
      }
      return destination;
    }
    updateHaunts(dt) {
      for (const enemy of this.enemies) {
        enemy.guardBroken = Math.max(0, (enemy.guardBroken ?? 0) - dt);
        if ((enemy.haunt ?? 0) > 0 && enemy.hp > 0) {
          const damage = Math.min(dt, enemy.haunt) * (enemy.hauntDps ?? 0);
          enemy.haunt = Math.max(0, enemy.haunt - dt);
          this.hitEnemy(enemy, damage, void 0, true);
          if (this.terminal()) return;
        }
      }
    }
    updateHazards(dt) {
      for (const hazard of this.hazards) {
        if (!hazard.fired) {
          hazard.wait -= dt;
          if (hazard.wait <= 0) {
            hazard.fired = true;
            for (const actor of [this.player, ...this.buddy ? [this.buddy] : []]) {
              if (hazard.kind === "circle" ? distance(actor, hazard) < hazard.radius + actor.radius : segmentDistance(actor, hazard, hazard.end) < hazard.radius + actor.radius) this.hurtActor(actor, hazard.payload === "acid" ? 1 : 2);
            }
            if (this.terminal()) return;
            for (const pillar of this.crystals) {
              if (!pillar.broken && (hazard.kind === "circle" ? circleRect(hazard, hazard.radius, pillar.rect) : segmentRect(hazard, hazard.end, pillar.rect, hazard.radius))) this.shatterCrystal(pillar);
              if (this.terminal()) return;
            }
            this.effect(hazard.kind === "circle" ? hazard : hazard.end, "#ff937d", hazard.radius + 30, "ring");
            if (hazard.payload === "fire") this.addHazard(hazard, "circle", hazard.radius * 0.85, 0.8);
            else if (hazard.payload === "ghost" || hazard.payload === "water" || hazard.payload === "bubble" || hazard.payload === "gust" || hazard.payload === "psychic") {
              const direction = Math.atan2(this.player.y - hazard.y, this.player.x - hazard.x);
              const radial = hazard.payload === "gust" && hazard.kind === "circle";
              const count = radial ? 8 : hazard.payload === "ghost" || hazard.payload === "bubble" || hazard.payload === "psychic" ? 3 : 5;
              for (let i = 0; i < count; i++) {
                const angle = radial ? i * Math.PI * 2 / count : direction + (i - (count - 1) / 2) * 0.28;
                const speed = (hazard.payload === "ghost" ? 130 : hazard.payload === "bubble" ? 160 : hazard.payload === "gust" ? 245 : hazard.payload === "psychic" ? 200 : 210) * this.challenge.bossProjectileSpeed;
                this.shots.push({
                  id: ++this.serial,
                  x: hazard.x,
                  y: hazard.y,
                  vx: Math.cos(angle) * speed,
                  vy: Math.sin(angle) * speed,
                  life: hazard.payload === "ghost" ? 3.2 : 2.5,
                  damage: 1,
                  ally: false,
                  color: "#ff94ac",
                  splash: 0,
                  radius: 8,
                  kind: hazard.payload,
                  age: 0
                });
              }
            }
          }
        } else {
          hazard.life -= dt;
          if (hazard.payload === "acid" && hazard.life > 0) {
            for (const actor of [this.player, ...this.buddy ? [this.buddy] : []]) if (distance(actor, hazard) < hazard.radius + actor.radius) this.hurtActor(actor, 1);
            if (this.terminal()) return;
          }
        }
      }
      this.hazards = this.hazards.filter((hazard) => !hazard.fired || hazard.life > 0);
    }
    actorById(id) {
      return this.player.id === id ? this.player : this.buddy && this.buddy.id === id ? this.buddy : void 0;
    }
    beginReturn(shot) {
      shot.returning = true;
      shot.hits = [];
      const actor = this.actorById(shot.source);
      shot.pierce = actor && this.has(actor, "water-pierce") ? 5 : 2;
    }
    homeShot(shot, dt) {
      if (shot.kind !== "ghost" && !(shot.kind === "bubble" && shot.ally)) return;
      const targets = shot.ally ? this.enemies : [this.player, ...this.buddy ? [this.buddy] : []];
      const target = targets.find((actor) => actor.id === shot.target && actor.hp > 0) ?? targets.filter((actor) => actor.hp > 0 && distance(shot, actor) < 500).sort((a, b) => distance(shot, a) - distance(shot, b))[0];
      if (target) {
        shot.target = target.id;
        const aim = unit(target.x - shot.x, target.y - shot.y);
        const turn = Math.min(1, dt * (shot.kind === "bubble" ? 3 : 7));
        const speed = shot.kind === "bubble" ? 230 : shot.ally ? 220 : 130 * this.challenge.bossProjectileSpeed;
        const heading = unit(shot.vx * (1 - turn) + aim.x * speed * turn, shot.vy * (1 - turn) + aim.y * speed * turn);
        shot.vx = heading.x * speed;
        shot.vy = heading.y * speed;
      }
    }
    updateShots(dt) {
      for (const shot of this.shots) {
        const before = { x: shot.x, y: shot.y };
        shot.age = (shot.age ?? 0) + dt;
        shot.life -= dt;
        if (shot.kind === "metal") {
          const origin = shot.from;
          const front = Math.hypot(shot.vx, shot.vy) * shot.age;
          const previous = Math.max(0, front - Math.hypot(shot.vx, shot.vy) * dt);
          const aim = Math.atan2(shot.vy, shot.vx);
          shot.x = origin.x + Math.cos(aim) * front;
          shot.y = origin.y + Math.sin(aim) * front;
          for (const enemy of this.enemies) {
            if (enemy.hp <= 0 || shot.hits.includes(enemy.id)) continue;
            const gap = distance(origin, enemy);
            const angle = Math.atan2(enemy.y - origin.y, enemy.x - origin.x) - aim;
            const spread = (shot.spread ?? 0.58) + Math.asin(Math.min(1, enemy.radius / Math.max(1, gap)));
            if (gap > front + enemy.radius || gap < previous - enemy.radius || Math.cos(angle) < Math.cos(spread) || this.blocked(origin, enemy)) continue;
            shot.hits.push(enemy.id);
            this.hitEnemy(enemy, shot.damage, origin);
            if (enemy.hp > 0 && enemy.kind !== "boss") {
              const push = unit(enemy.x - origin.x, enemy.y - origin.y);
              this.move(enemy, push.x * 32, push.y * 32, enemy.radius);
            }
          }
          continue;
        }
        if (shot.kind === "fire") {
          const progress = Math.min(1, shot.age / shot.duration);
          shot.x = shot.from.x + (shot.to.x - shot.from.x) * progress;
          shot.y = shot.from.y + (shot.to.y - shot.from.y) * progress;
          if (progress >= 1) {
            for (const enemy of this.enemies) {
              if (enemy.hp > 0 && distance(shot, enemy) < shot.splash + enemy.radius && !this.blocked(shot, enemy)) this.hitEnemy(enemy, shot.damage, shot, true);
            }
            this.makeFlame(shot, shot.splash, shot.damage * 0.14, shot.source);
            this.effect(shot, shot.color, shot.splash, "fire");
            shot.life = 0;
          }
          continue;
        }
        this.homeShot(shot, dt);
        if (shot.kind === "water" && shot.boomerang) {
          if (!shot.returning && shot.age >= (shot.returnAt ?? 0.65)) this.beginReturn(shot);
          if (shot.returning) {
            const owner = this.actorById(shot.source);
            if (owner) {
              const heading = unit(owner.x - shot.x, owner.y - shot.y);
              shot.vx = heading.x * 630;
              shot.vy = heading.y * 630;
              if (distance(owner, shot) < 22) {
                shot.life = 0;
                continue;
              }
            }
          }
        }
        shot.x += shot.vx * dt;
        shot.y += shot.vy * dt;
        if (shot.kind !== "ghost" && shot.kind !== "psychic" && this.blocked(before, shot, shot.radius)) {
          shot.life = 0;
          continue;
        }
        if (shot.ally) {
          for (const enemy of this.enemies) {
            if (enemy.hp <= 0 || shot.hits?.includes(enemy.id) || segmentDistance(enemy, before, shot) > enemy.radius + shot.radius) continue;
            const owner = this.actorById(shot.source);
            if (shot.kind === "meteor") enemy.guardBroken = Math.max(enemy.guardBroken ?? 0, owner && this.has(owner, "meteor-burst") ? 3 : 1.5);
            if (shot.kind === "bubble") enemy.slow = Math.max(enemy.slow ?? 0, owner && this.has(owner, "bubble-sticky") ? 3 : 1.8);
            this.leaveComboField(shot, enemy);
            this.hitEnemy(enemy, shot.damage, before, shot.kind === "ghost" || shot.kind === "psychic");
            (shot.hits ?? (shot.hits = [])).push(enemy.id);
            if (shot.kind === "ghost" && enemy.hp > 0) {
              const owner2 = this.actorById(shot.source);
              const stronger = owner2 && this.has(owner2, "ghost-haunt");
              enemy.haunt = Math.max(enemy.haunt ?? 0, shot.haunt ?? 3);
              enemy.hauntDps = Math.max(enemy.hauntDps ?? 0, shot.damage * (stronger ? 0.46 : 0.32));
              enemy.hauntSlow = stronger ? 0.5 : 0.68;
              this.effect(enemy, shot.color, 26, "haunt");
            }
            if (shot.kind === "gust" && enemy.hp > 0 && enemy.kind !== "boss") {
              const away = unit(shot.vx, shot.vy);
              this.move(enemy, away.x * 28, away.y * 28, enemy.radius);
            }
            if (shot.kind === "psychic" && enemy.hp > 0) enemy.stun = Math.max(enemy.stun ?? 0, enemy.kind === "boss" ? 0.08 : 0.3);
            if (shot.splash) {
              for (const other of this.enemies.slice()) {
                if (other !== enemy && other.hp > 0 && distance(other, enemy) < shot.splash && !this.blocked(enemy, other)) this.hitEnemy(other, shot.damage * 0.55, enemy);
              }
              this.effect(enemy, shot.color, shot.splash);
            }
            if (shot.kind === "water" || shot.kind === "gust") {
              shot.pierce = (shot.pierce ?? 2) - 1;
              if (shot.pierce > 0) continue;
              if (shot.boomerang && !shot.returning) {
                this.beginReturn(shot);
                break;
              }
            }
            shot.life = 0;
            break;
          }
        } else {
          for (const actor of [this.player, ...this.buddy ? [this.buddy] : []]) {
            if (actor.hp > 0 && segmentDistance(actor, before, shot) < actor.radius + shot.radius) {
              const hp = actor.hp;
              this.hurtActor(actor, shot.damage);
              if (shot.kind === "bubble" && actor.hp < hp) actor.slow = Math.max(actor.slow ?? 0, 1.3);
              shot.life = 0;
              break;
            }
          }
        }
      }
      this.shots = this.shots.filter((shot) => shot.life > 0 && shot.x > -20 && shot.x < WIDTH + 20 && shot.y > -20 && shot.y < HEIGHT + 20);
      this.enemies = this.enemies.filter((enemy) => enemy.hp > 0);
    }
    makeFlame(point, radius, damage, source) {
      const owner = this.actorById(source);
      const duration = owner && this.has(owner, "fire-long") ? 4.8 : 2.8;
      const nearby = this.flames.find((flame) => flame.source === source && distance(point, flame) < Math.min(radius, flame.radius) * 0.6);
      if (nearby) {
        nearby.life = duration;
        nearby.duration = duration;
        nearby.radius = Math.max(nearby.radius, radius);
        nearby.damage = Math.max(nearby.damage, damage);
        return;
      }
      this.flames.push({ id: ++this.serial, x: point.x, y: point.y, radius, life: duration, duration, tick: 0.4, damage, source });
      if (this.flames.length > 14) this.flames.shift();
    }
    updateFlames(dt) {
      for (const flame of this.flames) {
        flame.life -= dt;
        flame.tick -= dt;
        if (flame.life <= 0 || flame.tick > 0) continue;
        flame.tick += 0.4;
        for (const enemy of this.enemies) {
          if (enemy.hp > 0 && distance(flame, enemy) < flame.radius + enemy.radius && !this.blocked(flame, enemy)) this.hitEnemy(enemy, flame.damage, flame, true);
        }
        if (this.terminal()) return;
      }
      this.flames = this.flames.filter((flame) => flame.life > 0);
      this.enemies = this.enemies.filter((enemy) => enemy.hp > 0);
    }
    hitEnemy(enemy, damage, source, bypassShield = false) {
      if (enemy.hp <= 0) return;
      if (enemy.kind === "guard" && (enemy.guardBroken ?? 0) <= 0 && source && !bypassShield) {
        const toSource = Math.atan2(source.y - enemy.y, source.x - enemy.x);
        if (Math.cos(toSource - (enemy.facing ?? 0)) > 0.25) {
          damage *= 0.2;
          this.effect(enemy, "#b7edff", 32, "block");
          this.emit("block");
        }
      }
      enemy.hp = Math.max(0, enemy.hp - damage);
      if (damage >= 0.5) enemy.hurt = 0.12;
      this.hits++;
      if (enemy.hp > 0) return;
      this.effect(enemy, "#ffe49a", 44);
      if (enemy.kind === "boss") {
        this.phase = "won";
        this.hazards = [];
        this.emit("won");
        return;
      }
      if (enemy.kind === "dummy") return;
      this.defeated++;
      this.pickups.push({ id: ++this.serial, x: enemy.x, y: enemy.y, life: 28, kind: this.random() < this.challenge.healthDropChance ? "health" : "energy" });
    }
    hurtActor(actor, damage) {
      if (actor.hp <= 0 || actor.hurt > 0 || actor.shield > 0 || this.phase !== "playing") return;
      actor.hp = Math.max(0, actor.hp - damage);
      actor.hurt = this.challenge.hurtGrace;
      this.effect(actor, "#ff937d", 42);
      if (actor !== this.player) return;
      this.emit("hurt");
      if (actor.hp > 0) return;
      if (this.buddy && this.buddy.hp > 0 && !this.rescueUsed) {
        this.rescueUsed = true;
        actor.hp = Math.ceil(actor.maxHp * 0.5);
        actor.shield = 4;
        this.announce("Buddy rescue! Back in the battle.");
        this.effect(actor, "#a4f4d0", 100, "heal");
        this.emit("rescue");
      } else {
        this.phase = "lost";
        this.emit("lost");
      }
    }
    collect(dt) {
      for (const pickup of this.pickups) {
        pickup.life -= dt;
        if (pickup.kind === "health" && this.player.hp === this.player.maxHp) continue;
        const gap = distance(pickup, this.player);
        if (gap < 90) {
          const direction = unit(this.player.x - pickup.x, this.player.y - pickup.y);
          pickup.x += direction.x * 180 * dt;
          pickup.y += direction.y * 180 * dt;
        }
        if (distance(pickup, this.player) < 27) {
          if (pickup.kind === "health") {
            this.player.hp = Math.min(this.player.maxHp, this.player.hp + 2);
            this.effect(this.player, "#a4f4d0", 60, "heal");
          } else if (pickup.kind === "crystal") {
            this.player.crystalPower = CRYSTAL_POWER_SECONDS;
            this.player.cooldown = 0;
            this.player.shield = Math.max(this.player.shield, 1);
            this.effect(this.player, hero(this.options.character).color, 105, "ring");
            this.announce(CRYSTAL_POWER_NAMES[this.options.character] + "! Crystal power for 10 seconds!");
            this.emit("power");
          } else this.player.energy = Math.min(100, this.player.energy + 24);
          pickup.life = 0;
          this.emit("pickup");
        }
      }
      const live = this.pickups.filter((pickup) => pickup.life > 0);
      this.pickups = [...live.filter((pickup) => pickup.kind === "crystal"), ...live.filter((pickup) => pickup.kind !== "crystal").slice(-28)];
    }
  };

  // pokemon_fight/ts/artwork.ts
  var Artwork = class {
    constructor() {
      this.pictures = /* @__PURE__ */ new Map();
      this.failed = [];
      this.loaded = 0;
    }
    async load(onProgress) {
      const ids = [...HEROES.map((item) => item.id), ...Object.keys(ART).filter((id) => !HEROES.some((item) => item.id === id))];
      for (const id of ids) {
        try {
          this.pictures.set(id, await this.read(id));
        } catch {
          this.failed.push(id);
        }
        this.loaded++;
        onProgress();
      }
    }
    read(id) {
      return new Promise((resolve, reject) => {
        const image = new Image();
        const timeout = window.setTimeout(() => finish(new Error("Card image timed out")), 18e3);
        const finish = (error, result) => {
          clearTimeout(timeout);
          image.onload = null;
          image.onerror = null;
          image.src = "";
          if (error) reject(error);
          else resolve(result);
        };
        image.onload = () => {
          try {
            const spec = ART[id];
            const upright = document.createElement("canvas");
            upright.width = 1024;
            upright.height = 1365;
            const context = upright.getContext("2d");
            context.translate(512, 682.5);
            if (spec.turn) {
              context.rotate(-Math.PI / 2);
              context.drawImage(image, -682.5, -512, 1365, 1024);
            } else context.drawImage(image, -512, -682.5, 1024, 1365);
            const cropped = document.createElement("canvas");
            cropped.width = 384;
            cropped.height = 256;
            const [x, y, w, h] = spec.crop;
            cropped.getContext("2d").drawImage(upright, x * 1024, y * 1365, w * 1024, h * 1365, 0, 0, 384, 256);
            upright.width = upright.height = 1;
            finish(void 0, cropped);
          } catch (error) {
            finish(error instanceof Error ? error : new Error("Card art unavailable"));
          }
        };
        image.onerror = () => finish(new Error("Card art unavailable"));
        image.src = "assets/" + ART[id].file;
      });
    }
    paint(context, id, x, y, width, height) {
      const picture = this.pictures.get(id);
      if (picture) context.drawImage(picture, x, y, width, height);
      else {
        const spec = HEROES.find((item) => item.id === id);
        context.fillStyle = spec?.color ?? "#c2d7b2";
        context.fillRect(x, y, width, height);
        context.fillStyle = "#182840";
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.font = "bold " + Math.floor(height * 0.34) + "px system-ui";
        context.fillText(id.slice(0, 2).toUpperCase(), x + width / 2, y + height / 2);
      }
    }
  };

  // pokemon_fight/ts/view.ts
  function arenaView(width, height, player, target, closeup) {
    const fit = Math.min(width / WIDTH, height / HEIGHT);
    const scale = closeup ? Math.max(fit, Math.min(0.95, width / 400, height / 260)) : fit;
    const visibleWidth = width / scale;
    const visibleHeight = height / scale;
    const padding = closeup ? 80 : 0;
    let focusX = player.x + (target ? clamp((target.x - player.x) * 0.3, -85, 85) : 0);
    let focusY = player.y + (target ? clamp((target.y - player.y) * 0.3, -85, 85) : 0);
    if (closeup && target) {
      const left = Math.min(player.x, target.x) - 80;
      const right = Math.max(player.x, target.x) + 80;
      const top = Math.min(player.y - 110, target.y - 130);
      const bottom = Math.max(player.y, target.y) + 26;
      if (right - left + 16 <= visibleWidth) focusX = clamp(focusX, right + 8 - visibleWidth / 2, left - 8 + visibleWidth / 2);
      if (bottom - top + 16 <= visibleHeight) focusY = clamp(focusY, bottom + 8 - visibleHeight / 2, top - 8 + visibleHeight / 2);
    }
    return {
      scale,
      width: visibleWidth,
      height: visibleHeight,
      closeup,
      x: visibleWidth >= WIDTH + padding * 2 ? WIDTH / 2 : clamp(focusX, visibleWidth / 2 - padding, WIDTH + padding - visibleWidth / 2),
      y: visibleHeight >= HEIGHT + padding * 2 ? HEIGHT / 2 : clamp(focusY, visibleHeight / 2 - padding, HEIGHT + padding - visibleHeight / 2)
    };
  }

  // pokemon_fight/ts/special-effects.ts
  var TAU = Math.PI * 2;
  function circle(ctx, x, y, radius) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, TAU);
  }
  function star(ctx, x, y, radius, points = 4) {
    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const angle = -Math.PI / 2 + i * Math.PI / points;
      const size = i % 2 ? radius * 0.32 : radius;
      if (i) ctx.lineTo(x + Math.cos(angle) * size, y + Math.sin(angle) * size);
      else ctx.moveTo(x + Math.cos(angle) * size, y + Math.sin(angle) * size);
    }
    ctx.closePath();
  }
  function spirit(ctx, x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y - size);
    ctx.bezierCurveTo(x + size * 1.5, y, x + size, y + size, x, y + size * 0.7);
    ctx.bezierCurveTo(x - size, y + size, x - size, y, x, y - size);
    ctx.fill();
    ctx.stroke();
    ctx.save();
    ctx.fillStyle = "#253044";
    circle(ctx, x - size * 0.25, y, 3);
    ctx.fill();
    circle(ctx, x + size * 0.25, y, 3);
    ctx.fill();
    ctx.restore();
  }
  var SPECIAL_PAINTERS = {
    steelix: ({ ctx, cast, p, radius }) => {
      ctx.rotate(cast.angle + p * TAU);
      ctx.strokeStyle = "#ffeaa0";
      ctx.lineWidth = 13;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.78, -2.8, 1.4);
      ctx.stroke();
      ctx.strokeStyle = "#ffd56a66";
      ctx.lineWidth = 28;
      ctx.beginPath();
      ctx.arc(0, 0, radius, -2.6, 1.2);
      ctx.stroke();
      ctx.strokeStyle = "#fff8db";
      ctx.lineWidth = 2;
      for (let i = 0; i < 18; i++) {
        const angle = i * TAU / 18;
        ctx.save();
        ctx.translate(Math.cos(angle) * radius * 0.78, Math.sin(angle) * radius * 0.78);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(-19, 0);
        ctx.lineTo(0, -13);
        ctx.lineTo(23, 0);
        ctx.lineTo(0, 13);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      star(ctx, radius * 0.78, 0, 38, 6);
      ctx.fill();
    },
    duskull: ({ ctx, p, radius }) => {
      ctx.strokeStyle = "#e7ceff";
      ctx.fillStyle = "#c6a0ff24";
      ctx.beginPath();
      ctx.ellipse(0, -25, 95, 118, 0, 0, TAU);
      ctx.fill();
      ctx.stroke();
      for (let i = 0; i < 9; i++) {
        const angle = i * TAU / 9 + p * TAU * 0.6;
        const x = Math.cos(angle) * radius, y = Math.sin(angle) * radius - 20;
        ctx.strokeStyle = "#c6a0ff55";
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(0, -20, radius, angle - 0.35, angle);
        ctx.stroke();
        ctx.fillStyle = "#d5b7ff";
        ctx.strokeStyle = "#f2e6ff";
        ctx.lineWidth = 2;
        spirit(ctx, x, y, 23);
      }
      ctx.fillStyle = "#fff2dc";
      circle(ctx, 0, -40, 30);
      ctx.fill();
      ctx.fillStyle = "#45375b";
      circle(ctx, -10, -42, 8);
      ctx.fill();
      circle(ctx, 10, -42, 8);
      ctx.fill();
      ctx.fillStyle = "#ff859a";
      circle(ctx, 10, -42, 4);
      ctx.fill();
    },
    greninja: ({ ctx, cast, p, growth }) => {
      ctx.rotate(cast.angle);
      for (let i = -2; i <= 2; i++) {
        ctx.save();
        ctx.rotate(i * 0.15);
        const length = 35 + 365 * growth;
        ctx.fillStyle = "#71dbff28";
        ctx.strokeStyle = "#b7faff";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, -8);
        ctx.lineTo(length, -19);
        ctx.lineTo(length + 34, 0);
        ctx.lineTo(length, 19);
        ctx.lineTo(0, 8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.translate(length, 0);
        ctx.rotate(p * TAU * 2);
        ctx.fillStyle = "#71dbff";
        ctx.strokeStyle = "#f1ffff";
        star(ctx, 0, 0, 34, 4);
        ctx.fill();
        ctx.stroke();
        circle(ctx, 0, 0, 8);
        ctx.stroke();
        ctx.restore();
      }
    },
    darmanitan: ({ ctx, radius, growth }) => {
      ctx.fillStyle = "#ff9c7822";
      ctx.strokeStyle = "#ffcf85";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.4, radius * 0.65, 0, 0, TAU);
      ctx.fill();
      ctx.stroke();
      for (let i = 0; i < 12; i++) {
        const angle = i * TAU / 12;
        const x = Math.cos(angle) * radius * 1.35, y = Math.sin(angle) * radius - 35 * growth;
        ctx.strokeStyle = i % 2 ? "#ffbc61" : "#fff0a6";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(x * 0.35, y * 0.35);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.fillStyle = i % 2 ? "#ff9c78" : "#ffe49a";
        star(ctx, x, y, 15 + i % 3 * 4, 5);
        ctx.fill();
      }
      ctx.fillStyle = "#ff8f4d";
      ctx.strokeStyle = "#ffe6a8";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -radius * 1.7);
      ctx.bezierCurveTo(70, -25, 85, 28, 0, 32);
      ctx.bezierCurveTo(-85, 28, -55, -30, 0, -radius * 1.7);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#fff0ad";
      star(ctx, 0, -30, 38, 5);
      ctx.fill();
    },
    salamence: ({ ctx, cast, p, radius }) => {
      ctx.rotate(cast.angle);
      ctx.strokeStyle = "#caffef";
      ctx.fillStyle = "#86e7c822";
      ctx.lineWidth = 4;
      for (const sign of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(-25, 0);
        ctx.bezierCurveTo(-100, sign * 65, 65, sign * radius, 150, sign * radius * 0.8);
        ctx.lineTo(90, sign * 65);
        ctx.lineTo(130, sign * 35);
        ctx.lineTo(35, sign * 20);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      for (let i = 0; i < 8; i++) {
        const angle = i * TAU / 8 + p;
        ctx.save();
        ctx.rotate(angle);
        ctx.strokeStyle = i % 2 ? "#baffdf" : "#86e7c855";
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(0, 0, radius * (0.7 + i % 2 * 0.2), -0.22, 0.22);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(radius * 0.4, 0);
        ctx.lineTo(radius * 0.7, 0);
        ctx.stroke();
        ctx.restore();
      }
    },
    espathra: ({ ctx, p, radius }) => {
      ctx.rotate(p * TAU * 0.35);
      for (let i = 0; i < 10; i++) {
        const angle = i * TAU / 10;
        ctx.save();
        ctx.rotate(angle);
        ctx.translate(radius * 0.75, 0);
        ctx.fillStyle = "#f2b7ff24";
        ctx.strokeStyle = "#f2b7ff";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(0, 0, 35, 17, 0, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#fff2ff";
        circle(ctx, 0, 0, 11);
        ctx.fill();
        ctx.fillStyle = "#8461a9";
        circle(ctx, 0, 0, 5);
        ctx.fill();
        ctx.restore();
        const inward = radius * (1 - p * 0.8);
        ctx.fillStyle = "#b8f2d2";
        star(ctx, Math.cos(angle) * inward, Math.sin(angle) * inward, 7);
        ctx.fill();
      }
      ctx.strokeStyle = "#f8dcff";
      ctx.lineWidth = 5;
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const angle = i / 60 * Math.PI * 5, r = 7 + i / 60 * radius * 0.5;
        if (i) ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
        else ctx.moveTo(r, 0);
      }
      ctx.stroke();
    },
    metagross: ({ ctx, growth }) => {
      ctx.strokeStyle = "#dfe8ff";
      ctx.fillStyle = "#bacbff20";
      ctx.lineWidth = 4;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = i * TAU / 6 - Math.PI / 2;
        const x = Math.cos(angle) * 100, y = Math.sin(angle) * 100 - 20;
        if (i) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.rotate(Math.PI / 4);
      for (let i = 0; i < 4; i++) {
        ctx.save();
        ctx.rotate(i * Math.PI / 2);
        const reach = 90 + (1 - growth) * 150;
        ctx.fillStyle = "#bacbff";
        ctx.strokeStyle = "#f4f8ff";
        ctx.lineWidth = 3;
        ctx.fillRect(0, -14, reach, 28);
        ctx.strokeRect(0, -14, reach, 28);
        ctx.fillRect(reach - 22, -30, 45, 60);
        ctx.strokeRect(reach - 22, -30, 45, 60);
        ctx.strokeStyle = "#bacbff66";
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(reach + 35, -13);
        ctx.lineTo(reach + 85, -13);
        ctx.moveTo(reach + 35, 13);
        ctx.lineTo(reach + 70, 13);
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = "#fff1a8";
      star(ctx, 0, 0, 36, 4);
      ctx.fill();
    },
    araquanid: ({ ctx, p, growth }) => {
      ctx.strokeStyle = "#c7fff0";
      ctx.fillStyle = "#8fe9ed18";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(0, -25, 125 * growth, 130 * growth, 0, 0, TAU);
      ctx.fill();
      ctx.stroke();
      for (let i = 0; i < 14; i++) {
        const angle = i * TAU / 14 + p * 0.7;
        const r = 65 + i % 3 * 30 + growth * 40;
        const x = Math.cos(angle) * r, y = Math.sin(angle) * r - 20;
        ctx.fillStyle = "#8fe9ed22";
        ctx.strokeStyle = i % 2 ? "#9bf0ed" : "#e8fffd";
        ctx.lineWidth = 2;
        circle(ctx, x, y, 13 + i % 4 * 5);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x - 3, y - 3, 7, Math.PI, Math.PI * 1.6);
        ctx.stroke();
        if (i % 3 === 0) {
          ctx.fillStyle = "#fff1a8";
          star(ctx, x, y, 8);
          ctx.fill();
        }
      }
    }
  };
  function drawSpecialMove(ctx, cast, reducedMotion) {
    const p = reducedMotion ? 0.58 : 1 - cast.life / cast.duration;
    const growth = Math.min(1, p / 0.32);
    const radius = 40 + (cast.radius - 40) * growth;
    const color = hero(cast.hero).color;
    ctx.save();
    ctx.translate(cast.x, cast.y);
    ctx.globalAlpha = Math.min(1, cast.life / 0.4) * (cast.companion ? 0.65 : 0.9);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 3;
    SPECIAL_PAINTERS[cast.hero]({ ctx, cast, p, growth, radius });
    ctx.restore();
  }

  // pokemon_fight/ts/renderer.ts
  function rounded(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + width, y, x + width, y + height, radius);
    ctx.arcTo(x + width, y + height, x, y + height, radius);
    ctx.arcTo(x, y + height, x, y, radius);
    ctx.arcTo(x, y, x + width, y, radius);
    ctx.closePath();
  }
  function circle2(ctx, x, y, radius) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
  }
  function star2(ctx, x, y, radius, points = 4) {
    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const angle = -Math.PI / 2 + i * Math.PI / points;
      const r = i % 2 ? radius * 0.38 : radius;
      if (i === 0) ctx.moveTo(x + Math.cos(angle) * r, y + Math.sin(angle) * r);
      else ctx.lineTo(x + Math.cos(angle) * r, y + Math.sin(angle) * r);
    }
    ctx.closePath();
  }
  var ArenaRenderer = class {
    constructor(canvas, art) {
      this.canvas = canvas;
      this.art = art;
      this.cssWidth = 1e3;
      this.cssHeight = 620;
      this.dpr = 1;
      this.previousTime = 0;
      this.portraitScale = 1;
      this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      this.ctx = canvas.getContext("2d");
    }
    resize() {
      const bounds = this.canvas.getBoundingClientRect();
      this.cssWidth = Math.max(1, bounds.width);
      this.cssHeight = Math.max(1, bounds.height);
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.round(this.cssWidth * this.dpr);
      this.canvas.height = Math.round(this.cssHeight * this.dpr);
      this.camera = void 0;
    }
    draw(game, time) {
      const ctx = this.ctx;
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.clearRect(0, 0, this.cssWidth, this.cssHeight);
      ctx.fillStyle = game.level.colors.edge;
      ctx.fillRect(0, 0, this.cssWidth, this.cssHeight);
      const closeup = window.matchMedia("(pointer: coarse)").matches || this.cssWidth < 700;
      const target = game.enemies.find((enemy) => enemy.id === game.targetId && enemy.hp > 0);
      const view = arenaView(this.cssWidth, this.cssHeight, game.player, target, closeup);
      if (view.closeup && this.camera && !this.reducedMotion) {
        const blend = 1 - Math.exp(-Math.min(0.1, Math.max(0, time - this.previousTime)) * 10);
        view.x = this.camera.x + (view.x - this.camera.x) * blend;
        view.y = this.camera.y + (view.y - this.camera.y) * blend;
      }
      this.previousTime = time;
      this.camera = { x: view.x, y: view.y };
      this.portraitScale = view.closeup ? 1.2 : 1;
      ctx.save();
      ctx.translate(this.cssWidth / 2, this.cssHeight / 2);
      ctx.scale(view.scale, view.scale);
      ctx.translate(-view.x, -view.y);
      this.field(time, game);
      if (game.stage !== "PRACTICE") {
        this.goals(game, time);
        this.crystalPillars(game, time);
        this.moonLanterns(game);
        this.adventureTricks(game);
      }
      this.comboFields(game);
      for (const flame of game.flames) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, flame.life) * 0.8;
        ctx.fillStyle = "#ffab4e32";
        ctx.strokeStyle = "#b8f2d2";
        ctx.lineWidth = 2;
        circle2(ctx, flame.x, flame.y, flame.radius);
        ctx.fill();
        ctx.setLineDash([5, 10]);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#b8f2d2";
        star2(ctx, flame.x, flame.y, 11);
        ctx.fill();
        for (let i = 0; i < 6; i++) {
          const angle = i * Math.PI / 3 + flame.id;
          const radius = flame.radius * (i % 2 ? 0.56 : 0.2);
          this.flame(flame.x + Math.cos(angle) * radius, flame.y + Math.sin(angle) * radius, 9 + (this.reducedMotion ? 0 : Math.sin(time * 8 + i) * 2), "#ffad55");
        }
        ctx.restore();
      }
      this.specialMoves(game);
      for (const enemy of game.enemies) {
        if ((enemy.windup ?? 0) <= 0) continue;
        const end = game.chargeEnd(enemy);
        const angle = Math.atan2(end.y - enemy.y, end.x - enemy.x);
        ctx.save();
        ctx.translate(enemy.x, enemy.y);
        ctx.rotate(angle);
        const length = Math.hypot(end.x - enemy.x, end.y - enemy.y);
        ctx.fillStyle = "#ffad4a33";
        ctx.strokeStyle = "#ffe0a4";
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 6]);
        rounded(ctx, 0, -20, Math.max(12, length), 40, 8);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      for (const hazard of game.hazards) {
        const progress = 1 - Math.max(0, hazard.wait) / hazard.duration;
        ctx.save();
        ctx.fillStyle = hazard.payload === "acid" ? hazard.fired ? "#a9ba4b88" : "#b4ce4d44" : hazard.payload === "meteor" ? "#acb8ff55" : hazard.fired ? "#fff0bd99" : "#ff675e44";
        ctx.strokeStyle = hazard.payload === "acid" ? "#ffb080" : hazard.fired ? "#fff1b4" : "#ffe0c6";
        ctx.lineWidth = hazard.fired ? 6 : 3;
        ctx.setLineDash(hazard.fired ? [] : [11, 7]);
        if (hazard.kind === "circle") {
          circle2(ctx, hazard.x, hazard.y, hazard.radius);
          ctx.fill();
          ctx.stroke();
          ctx.setLineDash([]);
          circle2(ctx, hazard.x, hazard.y, hazard.radius * progress);
          ctx.stroke();
          if (hazard.payload === "acid") {
            ctx.strokeStyle = "#f1f5a4";
            ctx.lineWidth = 2;
            for (let i = 0; i < 3; i++) {
              circle2(ctx, hazard.x - 22 + i * 22, hazard.y + (i % 2 ? 15 : -10), 7 + i * 2);
              ctx.stroke();
            }
          }
        } else {
          const angle = Math.atan2(hazard.end.y - hazard.y, hazard.end.x - hazard.x);
          const length = Math.hypot(hazard.end.x - hazard.x, hazard.end.y - hazard.y);
          ctx.translate(hazard.x, hazard.y);
          ctx.rotate(angle);
          rounded(ctx, 0, -hazard.radius, length, hazard.radius * 2, 10);
          ctx.fill();
          ctx.stroke();
          ctx.globalAlpha = 0.65;
          ctx.fillStyle = "#ffb896";
          ctx.fillRect(0, -hazard.radius + 5, length * progress, 7);
        }
        ctx.restore();
      }
      for (const item of game.pickups) {
        ctx.save();
        ctx.translate(item.x, item.y + (this.reducedMotion ? 0 : Math.sin(time * 3 + item.id) * 3));
        ctx.shadowColor = item.kind === "health" ? "#b3ffce" : "#ffe49a";
        ctx.shadowBlur = 12;
        ctx.fillStyle = item.kind === "health" ? "#c4ffcb" : "#ffe49a";
        if (item.kind === "health") {
          rounded(ctx, -7, -13, 14, 26, 3);
          ctx.fill();
          rounded(ctx, -13, -7, 26, 14, 3);
          ctx.fill();
        } else if (item.kind === "crystal") {
          ctx.strokeStyle = "#9beaff";
          ctx.lineWidth = 4;
          circle2(ctx, 0, 0, 26);
          ctx.stroke();
          ctx.fillStyle = "#9beaff44";
          circle2(ctx, 0, 0, 21);
          ctx.fill();
          ctx.fillStyle = "#fff0a8";
          star2(ctx, 0, 0, 21, 6);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.fillStyle = "#fff9df";
          ctx.font = "bold 16px system-ui";
          ctx.textAlign = "center";
          ctx.fillText("POWER", 0, -35);
        } else {
          star2(ctx, 0, 0, 14);
          ctx.fill();
        }
        ctx.restore();
      }
      if (game.stage === "PRACTICE") {
        ctx.save();
        ctx.strokeStyle = "#fff2b2";
        ctx.lineWidth = 3;
        ctx.setLineDash([9, 7]);
        circle2(ctx, 365, 485, 40);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#ffe49a";
        star2(ctx, 365, 485, 20);
        ctx.fill();
        ctx.restore();
      }
      const actors = [game.player, ...game.buddy ? [game.buddy] : [], ...game.enemies];
      actors.sort((a, b) => a.y - b.y);
      for (const actor of actors) {
        this.actor(actor, actor === game.player ? "player" : actor === game.buddy ? "buddy" : "enemy", time, actor.id === game.targetId, game.comboForActor(actor)?.name);
      }
      this.friendlySpirits(game);
      this.fireflySwarms(game, time);
      for (const shot of game.shots) {
        if (this.cardShot(shot)) continue;
        ctx.save();
        if (shot.kind === "metal") {
          const radius = Math.max(2, Math.hypot(shot.x - shot.from.x, shot.y - shot.from.y));
          const angle = Math.atan2(shot.vy, shot.vx);
          const spread = shot.spread ?? 0.58;
          ctx.translate(shot.from.x, shot.from.y);
          ctx.rotate(angle);
          ctx.strokeStyle = "#ffe6a3";
          ctx.fillStyle = "#ffd56a60";
          ctx.lineWidth = shot.charged ? 8 : 5;
          ctx.shadowColor = "#ffd56a";
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(0, 0, radius, -spread, spread);
          ctx.arc(0, 0, Math.max(1, radius - 24), spread, -spread, true);
          ctx.closePath();
          ctx.fill();
          ctx.beginPath();
          ctx.arc(0, 0, radius, -spread, spread);
          ctx.stroke();
          if (spread >= Math.PI) {
            ctx.fillStyle = "#fff4b5";
            for (let i = 0; i < 8; i++) {
              const angle2 = i * Math.PI / 4;
              star2(ctx, Math.cos(angle2) * radius, Math.sin(angle2) * radius, 7);
              ctx.fill();
            }
          }
          ctx.restore();
          continue;
        }
        if (shot.kind === "fire") {
          const progress = Math.min(1, (shot.age ?? 0) / shot.duration);
          const lift = Math.sin(progress * Math.PI) * 85;
          ctx.strokeStyle = "#b8f2d299";
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 7]);
          circle2(ctx, shot.to.x, shot.to.y, shot.splash * 0.65);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = "#132c3144";
          ctx.beginPath();
          ctx.ellipse(shot.x, shot.y + 2, 13, 6, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowColor = "#ff9c50";
          ctx.shadowBlur = 18;
          this.flame(shot.x, shot.y - lift, shot.charged ? 30 : 19, "#ff934d");
          ctx.restore();
          continue;
        }
        if (shot.kind === "ghost") {
          for (let i = 2; i > 0; i--) {
            ctx.globalAlpha = 0.25 / i;
            circle2(ctx, shot.x - shot.vx * i * 0.065, shot.y - shot.vy * i * 0.065 + Math.sin((shot.age ?? 0) * 14 + i) * 5, 9 - i * 2);
            ctx.fillStyle = shot.ally ? "#c6a0ff" : "#ff9abb";
            ctx.fill();
          }
          ctx.globalAlpha = 1;
          ctx.shadowColor = "#c6a0ff";
          ctx.shadowBlur = 15;
          this.flame(shot.x, shot.y, shot.charged ? 20 : 15, shot.ally ? "#bda0ff" : "#ff8faf");
          ctx.fillStyle = "#273044";
          circle2(ctx, shot.x - 3, shot.y, 1.7);
          ctx.fill();
          circle2(ctx, shot.x + 3, shot.y, 1.7);
          ctx.fill();
          ctx.restore();
          continue;
        }
        if (shot.kind === "water") {
          ctx.strokeStyle = "#71dbff55";
          ctx.lineWidth = 4;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(shot.x - shot.vx * 0.03, shot.y - shot.vy * 0.03);
          ctx.lineTo(shot.x, shot.y);
          ctx.stroke();
          ctx.translate(shot.x, shot.y);
          ctx.rotate((this.reducedMotion ? 0 : time * 15) * (shot.returning ? -1 : 1));
          ctx.fillStyle = shot.ally ? "#75dcff" : "#ff8c9f";
          ctx.strokeStyle = shot.ally ? "#e5ffff" : "#ffe5d6";
          ctx.lineWidth = 2;
          star2(ctx, 0, 0, shot.charged ? 18 : 13);
          ctx.fill();
          ctx.stroke();
          circle2(ctx, 0, 0, 3);
          ctx.stroke();
          ctx.restore();
          continue;
        }
        ctx.lineWidth = shot.radius * 1.3;
        ctx.lineCap = "round";
        ctx.strokeStyle = shot.color + "88";
        ctx.beginPath();
        ctx.moveTo(shot.x - shot.vx * 0.035, shot.y - shot.vy * 0.035);
        ctx.lineTo(shot.x, shot.y);
        ctx.stroke();
        ctx.fillStyle = shot.color;
        ctx.shadowColor = shot.color;
        ctx.shadowBlur = 10;
        circle2(ctx, shot.x, shot.y, shot.radius);
        ctx.fill();
        ctx.strokeStyle = "#fff9df";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }
      for (const effect of game.effects) {
        const progress = 1 - effect.life / effect.duration;
        ctx.save();
        ctx.globalAlpha = (1 - progress) * 0.8;
        ctx.strokeStyle = effect.color;
        ctx.fillStyle = effect.color;
        ctx.lineWidth = effect.kind === "ring" ? 9 * (1 - progress) + 2 : 3;
        if (effect.kind === "fire") {
          for (let i = 0; i < 10; i++) {
            const angle = i * Math.PI / 5;
            this.flame(effect.x + Math.cos(angle) * effect.radius * progress, effect.y + Math.sin(angle) * effect.radius * progress, 16 * (1 - progress) + 3, "#ffac55");
          }
          ctx.restore();
          continue;
        }
        if (effect.kind === "haunt") {
          for (let i = 0; i < 3; i++) {
            const angle = i * Math.PI * 2 / 3 + progress * 3;
            this.flame(effect.x + Math.cos(angle) * effect.radius * progress, effect.y + Math.sin(angle) * effect.radius * progress, 12, "#c6a0ff");
          }
          ctx.restore();
          continue;
        }
        if (effect.kind === "block") {
          ctx.translate(effect.x, effect.y - 22);
          ctx.rotate(-0.2 + progress * 0.3);
          ctx.beginPath();
          ctx.moveTo(-15, -17);
          ctx.lineTo(15, -17);
          ctx.lineTo(15, 4);
          ctx.lineTo(0, 19);
          ctx.lineTo(-15, 4);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
          continue;
        }
        circle2(ctx, effect.x, effect.y, effect.radius * (0.25 + progress * 0.75));
        ctx.stroke();
        if (!this.reducedMotion) {
          for (let i = 0; i < 8; i++) {
            const angle = i * Math.PI / 4 + progress;
            star2(ctx, effect.x + Math.cos(angle) * effect.radius * progress, effect.y + Math.sin(angle) * effect.radius * progress, 7 * (1 - progress));
            ctx.fill();
          }
        }
        ctx.restore();
      }
      if (game.phase === "won") {
        for (let i = 0; i < 30; i++) {
          ctx.fillStyle = ["#ffe49a", "#a4f4d0", "#c6a0ff", "#ff9c78"][i % 4];
          star2(ctx, 40 + i * 33 % 920, 30 + (i * 83 + (this.reducedMotion ? 0 : time * 30)) % 550, 6 + i % 5);
          ctx.fill();
        }
      }
      ctx.restore();
      if (view.closeup) {
        this.indicators(game, view);
        this.goalIndicator(game, view);
      }
      this.specialBanner(game);
    }
    specialMoves(game) {
      for (const cast of game.specialCasts) drawSpecialMove(this.ctx, cast, this.reducedMotion);
    }
    specialBanner(game) {
      const cast = game.featuredSpecial;
      if (!cast) return;
      const ctx = this.ctx, spec = hero(cast.hero);
      const width = Math.min(400, this.cssWidth - 20), height = this.cssHeight < 300 ? 54 : 64;
      const left = (this.cssWidth - width) / 2, top = 10;
      ctx.save();
      ctx.globalAlpha = Math.min(1, cast.life / 0.3);
      ctx.fillStyle = "#18343af2";
      ctx.strokeStyle = spec.color;
      ctx.lineWidth = 2;
      rounded(ctx, left, top, width, height, 12);
      ctx.fill();
      ctx.stroke();
      ctx.save();
      rounded(ctx, left + 7, top + 7, 64, height - 14, 8);
      ctx.clip();
      this.art.paint(ctx, cast.hero, left + 7, top + 7, 64, height - 14);
      ctx.restore();
      ctx.textAlign = "left";
      ctx.fillStyle = spec.color;
      ctx.font = "bold 11px system-ui";
      ctx.fillText((cast.companion ? "BUDDY SPECIAL / " : "SPECIAL / ") + spec.name, left + 82, top + 21, width - 94);
      ctx.fillStyle = "#fff6db";
      ctx.font = "bold " + (width < 330 ? 17 : 20) + "px system-ui";
      ctx.fillText(spec.special, left + 82, top + (height < 60 ? 42 : 47), width - 94);
      ctx.restore();
    }
    flame(x, y, size, color) {
      const ctx = this.ctx;
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.bezierCurveTo(size * 0.25, -size * 0.2, size, -size * 0.1, size * 0.65, size * 0.55);
      ctx.bezierCurveTo(size * 0.3, size, -size * 0.8, size * 0.8, -size * 0.65, size * 0.1);
      ctx.bezierCurveTo(-size * 0.5, -size * 0.4, -size * 0.1, -size * 0.3, 0, -size);
      ctx.fill();
      ctx.fillStyle = "#fff3d1";
      circle2(ctx, 0, size * 0.25, size * 0.3);
      ctx.fill();
      ctx.restore();
    }
    indicators(game, view) {
      const ctx = this.ctx;
      const targets = [
        game.boss,
        game.enemies.find((enemy) => enemy.id === game.targetId),
        game.buddy,
        ...game.enemies.slice().sort((a, b) => Math.hypot(a.x - game.player.x, a.y - game.player.y) - Math.hypot(b.x - game.player.x, b.y - game.player.y))
      ];
      const seen = /* @__PURE__ */ new Set();
      let count = 0;
      for (const target of targets) {
        if (!target || seen.has(target.id) || target.hp <= 0) continue;
        seen.add(target.id);
        const x = this.cssWidth / 2 + (target.x - view.x) * view.scale;
        const y = this.cssHeight / 2 + (target.y - view.y) * view.scale;
        const baseWidth = target === game.boss ? 130 : target === game.buddy ? target.art === "steelix" ? 108 : 92 : 67;
        const portraitHalfWidth = baseWidth * this.portraitScale * view.scale / 2;
        const portraitHeight = (baseWidth * this.portraitScale * 0.66 + 16) * view.scale;
        if (x >= portraitHalfWidth && x <= this.cssWidth - portraitHalfWidth && y - portraitHeight >= 0 && y <= this.cssHeight - 28) continue;
        if (count++ >= 3) break;
        const px = clamp(x, 36, this.cssWidth - 36);
        const py = clamp(y - portraitHeight < 0 ? 32 : y, 32, Math.max(32, this.cssHeight - 35));
        ctx.save();
        rounded(ctx, px - 23, py - 17, 46, 34, 7);
        ctx.clip();
        this.art.paint(ctx, target.art, px - 23, py - 17, 46, 34);
        ctx.restore();
        ctx.save();
        ctx.strokeStyle = target === game.buddy ? "#b8f2d2" : "#ffe49a";
        ctx.lineWidth = 2;
        rounded(ctx, px - 23, py - 17, 46, 34, 7);
        ctx.stroke();
        ctx.translate(px, py);
        ctx.rotate(Math.atan2(y - py, x - px));
        ctx.fillStyle = target === game.buddy ? "#b8f2d2" : "#ffe49a";
        ctx.beginPath();
        ctx.moveTo(31, 0);
        ctx.lineTo(24, -5);
        ctx.lineTo(24, 5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }
    moonLanterns(game) {
      const ctx = this.ctx;
      const focus = game.woodlandFocus;
      for (const lantern of game.lanterns) {
        ctx.save();
        ctx.translate(lantern.x, lantern.y);
        if (lantern.light > 0) {
          ctx.fillStyle = "#c6e9ff24";
          ctx.strokeStyle = "#b8f2d2";
          ctx.lineWidth = 3;
          circle2(ctx, 0, 0, MOONLIGHT_RADIUS);
          ctx.fill();
          ctx.stroke();
          ctx.strokeStyle = "#fff1a8";
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.arc(0, 0, MOONLIGHT_RADIUS + 6, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * lantern.light / MOONLIGHT_SECONDS);
          ctx.stroke();
        }
        ctx.fillStyle = "#233b4a";
        ctx.strokeStyle = lantern.light > 0 ? "#fff1a8" : "#c6a0ff";
        ctx.lineWidth = 3;
        circle2(ctx, 0, 0, 39);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#a99acb";
        rounded(ctx, -8, -35, 16, 41, 4);
        ctx.fill();
        ctx.fillStyle = lantern.light > 0 ? "#fff1a8" : "#7185a5";
        circle2(ctx, 0, -46, 23);
        ctx.fill();
        ctx.fillStyle = "#34465d";
        circle2(ctx, 11, -52, 19);
        ctx.fill();
        for (let i = 0; i < 2; i++) {
          ctx.fillStyle = lantern.light > 0 || i < lantern.charge ? "#fff1a8" : "#617087";
          star2(ctx, -12 + i * 24, 15, 8);
          ctx.fill();
        }
        if (lantern === focus || lantern.light > 0) {
          ctx.fillStyle = "#19313cee";
          rounded(ctx, -90, 47, 180, 27, 8);
          ctx.fill();
          ctx.fillStyle = "#fff1a8";
          ctx.font = "bold 15px system-ui";
          ctx.textAlign = "center";
          ctx.fillText(lantern.light > 0 ? "LEAD THEM HERE" : lantern.charge ? "ONE MORE FIREFLY" : "BRING 2 FIREFLIES", 0, 66);
        }
        ctx.restore();
      }
    }
    fireflySwarms(game, time) {
      const ctx = this.ctx;
      for (const swarm of game.fireflies) {
        if (swarm.rest > 0) continue;
        ctx.save();
        ctx.translate(swarm.x, swarm.y - 12);
        ctx.shadowColor = "#fff1a8";
        ctx.shadowBlur = 9;
        for (let i = 0; i < 5; i++) {
          const angle = i * Math.PI * 0.4 + (this.reducedMotion ? 0 : time * 2);
          ctx.fillStyle = "#fff4ba";
          circle2(ctx, Math.cos(angle) * 14, Math.sin(angle) * 9, 3.5);
          ctx.fill();
        }
        ctx.shadowBlur = 0;
        if (!swarm.following) {
          ctx.strokeStyle = "#fff1a888";
          ctx.lineWidth = 2;
          circle2(ctx, 0, 0, 24);
          ctx.stroke();
        }
        ctx.restore();
      }
    }
    friendlySpirits(game) {
      const ctx = this.ctx;
      for (const actor of [game.player, ...game.buddy ? [game.buddy] : []]) {
        for (const spirit2 of game.spiritPositions(actor)) {
          ctx.save();
          ctx.strokeStyle = "#c6a0ff55";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(actor.x, actor.y);
          ctx.lineTo(spirit2.x, spirit2.y);
          ctx.stroke();
          this.flame(spirit2.x, spirit2.y, 18, "#c6a0ff");
          ctx.fillStyle = "#273044";
          circle2(ctx, spirit2.x - 4, spirit2.y, 2);
          ctx.fill();
          circle2(ctx, spirit2.x + 4, spirit2.y, 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }
    adventureTricks(game) {
      const spec = game.trickSpec;
      if (!spec) return;
      const ctx = this.ctx;
      for (const trick of game.tricks) {
        const ready = trick.cooldown <= 0;
        ctx.save();
        ctx.translate(trick.x, trick.y);
        if (trick.active > 0) {
          ctx.fillStyle = spec.color + "20";
          ctx.strokeStyle = spec.color;
          ctx.lineWidth = 2;
          circle2(ctx, 0, 0, spec.range);
          ctx.fill();
          ctx.stroke();
        }
        ctx.fillStyle = "#19313dee";
        ctx.strokeStyle = ready || trick.active > 0 ? spec.color : "#70858b";
        ctx.lineWidth = ready ? 4 : 2;
        circle2(ctx, 0, 0, 43);
        ctx.fill();
        ctx.stroke();
        if (!ready) {
          ctx.strokeStyle = spec.color;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(0, 0, 48, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - trick.cooldown / spec.cooldown));
          ctx.stroke();
        }
        ctx.globalAlpha = ready || trick.active > 0 ? 1 : 0.55;
        ctx.strokeStyle = spec.color;
        ctx.fillStyle = spec.color;
        ctx.lineWidth = 5;
        if (trick.kind === "berries") {
          rounded(ctx, -24, -5, 48, 27, 6);
          ctx.stroke();
          for (const x of [-13, 0, 13]) {
            circle2(ctx, x, -10 + (x ? 0 : -8), 10);
            ctx.fill();
          }
        } else if (trick.kind === "magnet") {
          ctx.beginPath();
          ctx.arc(0, 0, 21, 0, Math.PI);
          ctx.lineTo(-21, -20);
          ctx.moveTo(21, 0);
          ctx.lineTo(21, -20);
          ctx.stroke();
          ctx.fillStyle = "#fff1a8";
          ctx.fillRect(-25, -25, 9, 10);
          ctx.fillRect(16, -25, 9, 10);
        } else if (trick.kind === "spring") {
          for (const [x, y, r] of [[-15, 9, 10], [14, 4, 12], [0, -17, 14]]) {
            circle2(ctx, x, y, r);
            ctx.stroke();
          }
        } else if (trick.kind === "vent") {
          for (const y of [-14, 0, 14]) {
            ctx.beginPath();
            ctx.moveTo(-25, y);
            ctx.bezierCurveTo(-7, y - 15, 7, y + 15, 25, y);
            ctx.stroke();
          }
        } else {
          ctx.beginPath();
          ctx.moveTo(0, -29);
          ctx.lineTo(25, 0);
          ctx.lineTo(0, 29);
          ctx.lineTo(-25, 0);
          ctx.closePath();
          ctx.stroke();
          star2(ctx, 0, 0, 15);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#19313dee";
        rounded(ctx, -85, 56, 170, 38, 7);
        ctx.fill();
        ctx.fillStyle = spec.color;
        ctx.textAlign = "center";
        ctx.font = "bold 14px system-ui";
        ctx.fillText(spec.name.toUpperCase(), 0, 71);
        ctx.font = "12px system-ui";
        ctx.fillText(ready ? trick.occupied ? "STEP OFF + RETURN" : "WALK HERE" : trick.active > 0 ? "ACTIVE" : Math.ceil(trick.cooldown) + "s TO REFILL", 0, 87);
        ctx.restore();
      }
    }
    comboFields(game) {
      const ctx = this.ctx;
      for (const field of game.comboFields) {
        const echo = field.kind === "meteor-echo";
        ctx.save();
        ctx.translate(field.x, field.y);
        ctx.globalAlpha = Math.min(1, field.life / 0.4);
        ctx.fillStyle = echo ? "#bacbff22" : "#9bf0ed22";
        ctx.strokeStyle = echo ? "#bacbff" : "#9bf0ed";
        ctx.lineWidth = 2;
        circle2(ctx, 0, 0, field.radius);
        ctx.fill();
        ctx.stroke();
        if (echo) {
          star2(ctx, 0, 0, 22 + 30 * (1 - Math.max(0, field.wait) / 0.45), 4);
          ctx.stroke();
        } else {
          for (let i = 0; i < 6; i++) {
            const angle = i * Math.PI / 3;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(angle) * field.radius, Math.sin(angle) * field.radius);
            ctx.stroke();
          }
          circle2(ctx, 0, 0, field.radius / 2);
          ctx.stroke();
          for (const x of [-23, 23]) {
            circle2(ctx, x, -13, 10);
            ctx.stroke();
          }
        }
        ctx.restore();
      }
    }
    cardShot(shot) {
      if (shot.kind !== "gust" && shot.kind !== "psychic" && shot.kind !== "bubble" && shot.kind !== "meteor") return false;
      const ctx = this.ctx;
      ctx.save();
      if (shot.kind === "gust") {
        ctx.translate(shot.x, shot.y);
        ctx.rotate(Math.atan2(shot.vy, shot.vx));
        const size = shot.charged ? 35 : 27;
        ctx.fillStyle = shot.ally ? "#86e7c85c" : "#ff9c7866";
        ctx.strokeStyle = shot.ally ? "#caffef" : "#ffd4bc";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, -size);
        ctx.quadraticCurveTo(size, 0, 0, size);
        ctx.quadraticCurveTo(size * 0.35, 0, 0, -size);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = shot.ally ? "#86e7c899" : "#ff9c7899";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-22, -12);
        ctx.lineTo(-5, -12);
        ctx.moveTo(-28, 0);
        ctx.lineTo(-6, 0);
        ctx.stroke();
      } else if (shot.kind === "meteor") {
        ctx.translate(shot.x, shot.y);
        ctx.rotate(Math.PI / 4 + (this.reducedMotion ? 0 : (shot.age ?? 0) * 5));
        ctx.fillStyle = "#a9c4ff";
        ctx.strokeStyle = "#f2f4ff";
        ctx.lineWidth = 2;
        rounded(ctx, -23, -6, 46, 12, 4);
        ctx.fill();
        ctx.stroke();
        rounded(ctx, -6, -23, 12, 46, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#fff0ad";
        star2(ctx, 0, 0, shot.charged ? 13 : 9);
        ctx.fill();
      } else if (shot.kind === "psychic") {
        ctx.translate(shot.x, shot.y);
        ctx.rotate(this.reducedMotion ? 0 : (shot.age ?? 0) * 8);
        ctx.strokeStyle = shot.ally ? "#f2b7ff" : "#ff8b9f";
        ctx.lineWidth = shot.charged ? 6 : 4;
        ctx.beginPath();
        ctx.moveTo(-19, 0);
        ctx.bezierCurveTo(-19, -25, 24, -25, 24, 0);
        ctx.bezierCurveTo(24, 25, -12, 25, -12, 0);
        ctx.bezierCurveTo(-12, -13, 11, -13, 11, 0);
        ctx.stroke();
        ctx.fillStyle = "#fff2ff";
        star2(ctx, 0, 0, 8);
        ctx.fill();
      } else {
        ctx.fillStyle = shot.ally ? "#9ceadd44" : "#72d9ee44";
        ctx.strokeStyle = shot.ally ? "#c7ffe5" : "#9cecff";
        ctx.lineWidth = 2;
        circle2(ctx, shot.x, shot.y, shot.radius + 3);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = "#fff5ff";
        ctx.beginPath();
        ctx.arc(shot.x - 3, shot.y - 3, 6, Math.PI, Math.PI * 1.6);
        ctx.stroke();
        if (shot.ally) {
          ctx.fillStyle = "#fff1a8";
          star2(ctx, shot.x, shot.y + 2, 5);
          ctx.fill();
        }
      }
      ctx.restore();
      return true;
    }
    crystalPillars(game, time) {
      const ctx = this.ctx;
      const focus = game.crystalFocus;
      for (const pillar of game.crystals) {
        ctx.save();
        ctx.translate(pillar.x, pillar.y);
        if (pillar.broken) {
          ctx.fillStyle = "#9beaff55";
          for (let i = 0; i < 5; i++) {
            const angle = i * Math.PI * 0.4;
            star2(ctx, Math.cos(angle) * 23, Math.sin(angle) * 13, 5);
            ctx.fill();
          }
          ctx.restore();
          continue;
        }
        const selected = pillar === focus;
        const ready = selected && game.crystalPrimed(pillar);
        ctx.fillStyle = "#173d4655";
        ctx.beginPath();
        ctx.ellipse(0, 10, 33, 14, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = ready ? "#b8f2d2" : selected ? "#ffe49a" : "#9beaff";
        ctx.lineWidth = selected ? 4 : 2;
        if (selected && !this.reducedMotion) ctx.globalAlpha = 0.75 + Math.sin(time * 4) * 0.2;
        circle2(ctx, 0, 0, 34);
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#87d9ed";
        ctx.beginPath();
        ctx.moveTo(0, -87);
        ctx.lineTo(26, -25);
        ctx.lineTo(17, 13);
        ctx.lineTo(-17, 13);
        ctx.lineTo(-26, -25);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#d9ffff";
        ctx.beginPath();
        ctx.moveTo(0, -87);
        ctx.lineTo(0, 9);
        ctx.lineTo(-17, 13);
        ctx.lineTo(-26, -25);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#456f99";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-22, -22);
        ctx.lineTo(0, -9);
        ctx.lineTo(23, -24);
        ctx.moveTo(0, -9);
        ctx.lineTo(0, 11);
        ctx.stroke();
        if (selected) {
          ctx.fillStyle = "#ffe49a";
          star2(ctx, 0, -103, 10);
          ctx.fill();
          ctx.fillStyle = "#14323aee";
          rounded(ctx, -76, 37, 152, 28, 9);
          ctx.fill();
          ctx.fillStyle = "#fff0af";
          ctx.font = "bold 16px system-ui";
          ctx.textAlign = "center";
          ctx.fillText(ready ? "STEP ASIDE!" : game.bossArrived ? "LURE THE CRACKS" : "LURE + DODGE", 0, 57);
        }
        ctx.restore();
      }
    }
    goals(game, time) {
      const ctx = this.ctx;
      const kind = game.level.goal.kind;
      for (const node of game.goalNodes) {
        if (node.done && kind === "collect") continue;
        ctx.save();
        ctx.translate(node.x, node.y);
        ctx.strokeStyle = node.done ? "#b8f2d2" : game.level.colors.accent;
        ctx.fillStyle = node.done ? "#b8f2d222" : "#132c3144";
        ctx.lineWidth = 2;
        circle2(ctx, 0, 0, 36);
        ctx.fill();
        ctx.stroke();
        if (kind === "rescue") {
          ctx.save();
          rounded(ctx, -36, -60, 72, 48, 10);
          ctx.clip();
          this.art.paint(ctx, node.art, -36, -60, 72, 48);
          ctx.restore();
          ctx.strokeStyle = "#b8f2d2";
          rounded(ctx, -36, -60, 72, 48, 10);
          ctx.stroke();
          ctx.fillStyle = "#b8f2d2";
          ctx.font = "bold 23px system-ui";
          ctx.textAlign = "center";
          ctx.fillText(node.done ? "\u2713" : "\u2661", 0, -69);
        } else if (kind === "collect" && game.level.theme === "orchard") {
          ctx.fillStyle = "#ffd479";
          circle2(ctx, -7, -13, 13);
          ctx.fill();
          circle2(ctx, 7, -13, 13);
          ctx.fill();
          ctx.strokeStyle = "#69553c";
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(0, -24);
          ctx.lineTo(3, -36);
          ctx.stroke();
          ctx.fillStyle = "#b8e08e";
          ctx.beginPath();
          ctx.ellipse(9, -32, 10, 5, -0.5, 0, Math.PI * 2);
          ctx.fill();
        } else if (kind === "collect") {
          ctx.fillStyle = "#9beaff";
          ctx.strokeStyle = "#e7ffff";
          ctx.beginPath();
          ctx.moveTo(0, -29);
          ctx.lineTo(18, -6);
          ctx.lineTo(0, 12);
          ctx.lineTo(-18, -6);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(0, -29);
          ctx.lineTo(0, 12);
          ctx.stroke();
        } else if (kind === "lantern") {
          ctx.fillStyle = "#d8b98e";
          rounded(ctx, -17, -45, 34, 43, 6);
          ctx.fill();
          ctx.fillStyle = "#442f41";
          rounded(ctx, -12, -38, 24, 31, 3);
          ctx.fill();
          if (node.done) this.flame(0, -23, 15, "#ffd56a");
          else {
            ctx.fillStyle = "#c1b7a2";
            star2(ctx, 0, -23, 9);
            ctx.fill();
          }
        } else {
          ctx.fillStyle = "#cee9e6";
          rounded(ctx, -14, -43, 28, 40, 5);
          ctx.fill();
          ctx.fillStyle = node.done ? "#fff1a6" : "#78b7c8";
          star2(ctx, 0, -49, 21, 5);
          ctx.fill();
          if (node.done) {
            ctx.globalAlpha = 0.18;
            ctx.fillStyle = "#fff1a6";
            ctx.fillRect(-25, -125, 50, 125);
            ctx.globalAlpha = 1;
          }
        }
        if (node.progress > 0 && !node.done) {
          ctx.strokeStyle = "#fff4b0";
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.arc(0, 0, 42, -Math.PI / 2, -Math.PI / 2 + node.progress * Math.PI * 2);
          ctx.stroke();
        } else if (!node.done && !this.reducedMotion) {
          ctx.globalAlpha = 0.3 + Math.sin(time * 3) * 0.12;
          ctx.strokeStyle = game.level.colors.accent;
          circle2(ctx, 0, 0, 43);
          ctx.stroke();
        }
        ctx.restore();
      }
    }
    goalIndicator(game, view) {
      if (game.stage === "PRACTICE") return;
      const orb = game.pickups.filter((item) => item.kind === "crystal").sort((a, b) => Math.hypot(a.x - game.player.x, a.y - game.player.y) - Math.hypot(b.x - game.player.x, b.y - game.player.y))[0];
      const woodland = game.fireflies.some((swarm) => swarm.following) || game.lanterns.some((lantern) => lantern.charge > 0) ? game.woodlandFocus : void 0;
      const target = orb ?? woodland ?? game.goalNodes.filter((node) => !node.done).sort((a, b) => Math.hypot(a.x - game.player.x, a.y - game.player.y) - Math.hypot(b.x - game.player.x, b.y - game.player.y))[0] ?? game.crystalFocus ?? game.woodlandFocus ?? game.trickFocus;
      if (!target) return;
      const x = this.cssWidth / 2 + (target.x - view.x) * view.scale;
      const y = this.cssHeight / 2 + (target.y - view.y) * view.scale;
      if (x >= 35 && x <= this.cssWidth - 35 && y >= 60 && y <= this.cssHeight - 35) return;
      const px = clamp(x, 36, this.cssWidth - 36), py = clamp(y, 60, this.cssHeight - 35);
      const ctx = this.ctx;
      ctx.save();
      ctx.fillStyle = "#193b40";
      ctx.strokeStyle = orb || woodland ? "#ffe49a" : "#b8f2d2";
      ctx.lineWidth = 2;
      circle2(ctx, px, py, 19);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#b8f2d2";
      ctx.font = "bold 24px system-ui";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(orb ? "\u2736" : woodland ? "\u263D" : target === game.trickFocus ? game.trickSpec.symbol : game.level.goal.kind === "rescue" ? "\u2661" : game.level.goal.kind === "collect" ? "\u25C6" : "\u2736", px, py);
      ctx.translate(px, py);
      ctx.rotate(Math.atan2(y - py, x - px));
      ctx.beginPath();
      ctx.moveTo(30, 0);
      ctx.lineTo(23, -5);
      ctx.lineTo(23, 5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    scenery(game, time) {
      const ctx = this.ctx;
      ctx.save();
      if (game.level.theme === "woods") {
        ctx.fillStyle = "#bddbff0a";
        ctx.beginPath();
        ctx.moveTo(380, 25);
        ctx.lineTo(600, 25);
        ctx.lineTo(740, 590);
        ctx.lineTo(200, 590);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#ead8ff";
        for (let i = 0; i < 12; i++) {
          circle2(ctx, 70 + i * 77 % 880, 70 + (i * 113 + (this.reducedMotion ? 0 : time * 6)) % 470, 2);
          ctx.fill();
        }
      } else if (game.level.theme === "orchard") {
        for (const [x, y] of [[75, 75], [925, 75], [75, 550], [925, 550]]) {
          ctx.fillStyle = "#355c3b";
          circle2(ctx, x, y, 26);
          ctx.fill();
          ctx.fillStyle = "#f5b76b";
          circle2(ctx, x - 9, y - 4, 6);
          ctx.fill();
          circle2(ctx, x + 10, y + 9, 6);
          ctx.fill();
        }
      } else if (game.level.theme === "foundry") {
        ctx.strokeStyle = "#b5c9ff44";
        ctx.lineWidth = 6;
        for (const y of [115, 505]) {
          ctx.beginPath();
          ctx.moveTo(80, y);
          ctx.lineTo(920, y);
          ctx.stroke();
        }
        ctx.fillStyle = "#dce7ff";
        for (const x of [75, 925]) {
          star2(ctx, x, 310, 24, 6);
          ctx.fill();
        }
      } else if (game.level.theme === "marsh") {
        ctx.fillStyle = "#8fe9ed16";
        ctx.strokeStyle = "#9bf0ed44";
        ctx.lineWidth = 2;
        for (const [x, y] of [[100, 285], [900, 285], [500, 560]]) {
          ctx.beginPath();
          ctx.ellipse(x, y, 65, 30, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.strokeStyle = "#a1d3a0";
        for (const x of [60, 88, 912, 940]) {
          ctx.beginPath();
          ctx.moveTo(x, 510);
          ctx.lineTo(x + 8, 455);
          ctx.stroke();
        }
      } else if (game.level.theme === "cliffs") {
        ctx.strokeStyle = "#d7fff033";
        ctx.lineWidth = 3;
        for (let i = 0; i < 6; i++) {
          const y = 70 + i * 95, x = 70 + i % 2 * 710;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.quadraticCurveTo(x + 50, y - 20, x + 110, y);
          ctx.stroke();
        }
      } else if (game.level.theme === "aurora") {
        ctx.fillStyle = "#f2b7ff";
        for (let i = 0; i < 14; i++) {
          const x = 55 + i * 137 % 890, y = i % 2 ? 65 : 560;
          star2(ctx, x, y, 5 + i % 3);
          ctx.fill();
        }
        ctx.strokeStyle = "#abd8f233";
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.moveTo(60, 100);
        ctx.bezierCurveTo(320, 40, 640, 140, 940, 75);
        ctx.stroke();
      } else if (game.level.theme === "quarry") {
        ctx.strokeStyle = "#353b3e44";
        ctx.lineWidth = 3;
        for (let i = 0; i < 7; i++) {
          const x = 100 + i * 125, y = 100 + i * 67 % 430;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + 15, y + 20);
          ctx.lineTo(x + 4, y + 38);
          ctx.stroke();
        }
      } else if (game.level.theme === "ember") {
        ctx.strokeStyle = "#ffb17199";
        ctx.lineWidth = 5;
        rounded(ctx, 16, 16, WIDTH - 32, HEIGHT - 32, 30);
        ctx.stroke();
        for (const [x, y] of [[55, 60], [945, 60], [55, 560], [945, 560]]) this.flame(x, y, 18, "#ffc484");
      } else if (game.level.theme === "sky") {
        ctx.fillStyle = "#efffff22";
        for (let i = 0; i < 9; i++) {
          const x = 30 + i * 119 % 940, y = i % 2 ? 27 : 590;
          ctx.beginPath();
          ctx.ellipse(x, y, 55, 21, 0, 0, Math.PI * 2);
          ctx.fill();
          circle2(ctx, x - 20, y - 14, 25);
          ctx.fill();
          circle2(ctx, x + 12, y - 17, 20);
          ctx.fill();
        }
      }
      ctx.restore();
    }
    field(time, game) {
      const ctx = this.ctx;
      const palette = game.level.colors;
      ctx.fillStyle = palette.edge;
      rounded(ctx, 8, 8, WIDTH - 16, HEIGHT - 16, 35);
      ctx.fill();
      ctx.fillStyle = palette.ground;
      rounded(ctx, 22, 22, WIDTH - 44, HEIGHT - 44, 26);
      ctx.fill();
      for (let row = 0; row < 10; row++) for (let col = 0; col < 16; col++) {
        ctx.fillStyle = (row + col) % 2 ? "#ffffff04" : "#102c2408";
        ctx.fillRect(24 + col * 60, 25 + row * 57, 60, 57);
      }
      ctx.strokeStyle = palette.line + "44";
      ctx.lineWidth = 2;
      rounded(ctx, 55, 55, WIDTH - 110, HEIGHT - 110, 24);
      ctx.stroke();
      circle2(ctx, 500, 310, 115);
      ctx.stroke();
      circle2(ctx, 500, 310, 94);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(386, 310);
      ctx.lineTo(614, 310);
      ctx.stroke();
      ctx.fillStyle = palette.ground;
      circle2(ctx, 500, 310, 27);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#d9e7a52b";
      star2(ctx, 500, 310, 15);
      ctx.fill();
      for (const [x, y] of [[65, 38], [920, 36], [62, 570], [930, 572]]) {
        ctx.fillStyle = "#244b3d";
        circle2(ctx, x, y, 28);
        ctx.fill();
        ctx.fillStyle = palette.leaf;
        circle2(ctx, x - 8, y - 8, 19);
        ctx.fill();
        circle2(ctx, x + 11, y - 1, 16);
        ctx.fill();
        ctx.fillStyle = "#ffd479";
        circle2(ctx, x + 3, y - 12, 3);
        ctx.fill();
      }
      for (const rect of game.obstacles) {
        if (game.crystals.some((pillar) => pillar.rect === rect)) continue;
        ctx.fillStyle = "#142c3144";
        rounded(ctx, rect.x + 6, rect.y + 9, rect.w, rect.h, 13);
        ctx.fill();
        ctx.fillStyle = "#78988a";
        rounded(ctx, rect.x, rect.y - 8, rect.w, rect.h + 8, 12);
        ctx.fill();
        ctx.fillStyle = palette.stone;
        rounded(ctx, rect.x + 3, rect.y - 9, rect.w - 6, rect.h - 5, 10);
        ctx.fill();
        ctx.strokeStyle = "#dbe1b2";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = "#8ca586";
        for (let i = 0; i < 3; i++) {
          rounded(ctx, rect.x + 12 + i * 30, rect.y + 3, 25, 22, 5);
          ctx.fill();
        }
        ctx.fillStyle = "#c2db9c";
        circle2(ctx, rect.x + 12, rect.y + rect.h - 3, 9);
        ctx.fill();
        if (game.level.theme === "woods" || game.level.theme === "orchard") {
          ctx.fillStyle = "#243842";
          rounded(ctx, rect.x + rect.w * 0.42, rect.y - 8, rect.w * 0.16, rect.h, 5);
          ctx.fill();
          ctx.fillStyle = palette.leaf;
          circle2(ctx, rect.x + rect.w * 0.32, rect.y + 10, rect.w * 0.38);
          ctx.fill();
          circle2(ctx, rect.x + rect.w * 0.65, rect.y + 2, rect.w * 0.4);
          ctx.fill();
        } else if (game.level.theme === "quarry") {
          for (let i = 0; i < 3; i++) {
            ctx.fillStyle = i % 2 ? "#b4e8e5" : "#7faec0";
            ctx.beginPath();
            ctx.moveTo(rect.x + 15 + i * 22, rect.y + rect.h - 10);
            ctx.lineTo(rect.x + 27 + i * 22, rect.y - 25 - i * 5);
            ctx.lineTo(rect.x + 43 + i * 22, rect.y + rect.h - 10);
            ctx.closePath();
            ctx.fill();
          }
        } else if (game.level.theme === "ember") {
          ctx.fillStyle = "#734b4c";
          rounded(ctx, rect.x + 10, rect.y + 2, rect.w - 20, rect.h - 22, 6);
          ctx.fill();
          ctx.strokeStyle = "#ffc488";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(rect.x + 15, rect.y + 12);
          ctx.lineTo(rect.x + rect.w / 2, rect.y + 26);
          ctx.lineTo(rect.x + rect.w - 15, rect.y + 9);
          ctx.stroke();
        } else if (game.level.theme === "sky" || game.level.theme === "foundry" || game.level.theme === "aurora") {
          ctx.fillStyle = "#d6e9df";
          rounded(ctx, rect.x + 10, rect.y - 25, rect.w - 20, 22, 5);
          ctx.fill();
          ctx.fillStyle = "#71c8e7";
          ctx.fillRect(rect.x + rect.w / 2 - 10, rect.y - 22, 20, 42);
        }
      }
      this.scenery(game, time);
      if (!this.reducedMotion) {
        ctx.fillStyle = "#f2eaaa88";
        for (let i = 0; i < 8; i++) {
          circle2(ctx, (i * 137 + time * 7) % 940 + 30, 50 + i * 79 % 520, 1.6);
          ctx.fill();
        }
      }
    }
    actor(actor, role, time, targeted, combo) {
      const ctx = this.ctx;
      const boss = role === "enemy" && actor.kind === "boss";
      const enemy = role === "enemy" ? actor : void 0;
      const color = role === "enemy" ? enemy?.kind === "guard" ? "#b7edff" : enemy?.kind === "charger" ? "#ffc072" : "#ffb496" : hero(actor.art).color;
      const width = (boss ? 130 : role === "enemy" ? 67 : actor.art === "steelix" ? 108 : 92) * this.portraitScale;
      const height = width * 0.66;
      const bob = this.reducedMotion || actor.hp <= 0 ? 0 : Math.sin(time * 4 + actor.id) * 2;
      ctx.save();
      if (actor.hp <= 0) ctx.globalAlpha = 0.4;
      ctx.fillStyle = "#0d25284d";
      ctx.beginPath();
      ctx.ellipse(actor.x, actor.y + 3, width * 0.41, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = role === "buddy" ? "#e5fbff" : color;
      ctx.lineWidth = role === "enemy" ? 2 : 3;
      if (role === "buddy") ctx.setLineDash([5, 4]);
      circle2(ctx, actor.x, actor.y, actor.radius + 3);
      ctx.stroke();
      ctx.setLineDash([]);
      if (targeted) {
        ctx.strokeStyle = "#fff6b1";
        ctx.lineWidth = 3;
        ctx.setLineDash([9, 5]);
        circle2(ctx, actor.x, actor.y, actor.radius + 10);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      const top = actor.y - height - 16 + bob;
      if ((actor.crystalPower ?? 0) > 0) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 5;
        circle2(ctx, actor.x, actor.y, actor.radius + 13);
        ctx.stroke();
        for (let i = 0; i < 5; i++) {
          const angle = i * Math.PI * 0.4 + (this.reducedMotion ? 0 : time * 2);
          ctx.fillStyle = color;
          star2(ctx, actor.x + Math.cos(angle) * (width * 0.6), top + height / 2 + Math.sin(angle) * height * 0.65, 7);
          ctx.fill();
        }
      }
      if ((enemy?.stun ?? 0) > 0) {
        ctx.fillStyle = "#fff2a8";
        for (let i = 0; i < 3; i++) {
          const angle = i * Math.PI * 2 / 3 + (this.reducedMotion ? 0 : time * 3);
          star2(ctx, actor.x + Math.cos(angle) * 25, top - 17 + Math.sin(angle) * 6, 7);
          ctx.fill();
        }
      }
      ctx.save();
      rounded(ctx, actor.x - width / 2, top, width, height, 12);
      ctx.clip();
      this.art.paint(ctx, actor.art, actor.x - width / 2, top, width, height);
      if (actor.hurt > 0 && Math.floor(actor.hurt * 16) % 2) {
        ctx.fillStyle = "#fff4e66b";
        ctx.fillRect(actor.x - width / 2, top, width, height);
      }
      ctx.restore();
      ctx.strokeStyle = color;
      ctx.lineWidth = role === "player" ? 4 : 2;
      rounded(ctx, actor.x - width / 2, top, width, height, 12);
      ctx.stroke();
      if (enemy?.kind === "guard") {
        ctx.strokeStyle = (enemy.guardBroken ?? 0) > 0 ? "#b7edff55" : "#b7edff";
        ctx.lineWidth = 9;
        if ((enemy.guardBroken ?? 0) > 0) ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.arc(enemy.x, enemy.y, enemy.radius + 14, (enemy.facing ?? 0) - 1.3, (enemy.facing ?? 0) + 1.3);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      if ((enemy?.haunt ?? 0) > 0) {
        ctx.strokeStyle = "#c6a0ff";
        ctx.lineWidth = 3;
        ctx.setLineDash([4, 5]);
        circle2(ctx, actor.x, actor.y, actor.radius + 8);
        ctx.stroke();
        ctx.setLineDash([]);
        this.flame(actor.x + actor.radius + 8, actor.y - 20, 9, "#c6a0ff");
      }
      if ((actor.slow ?? 0) > 0) {
        ctx.strokeStyle = "#9cecff";
        ctx.lineWidth = 3;
        circle2(ctx, actor.x, actor.y, actor.radius + 12);
        ctx.stroke();
        circle2(ctx, actor.x + 23, actor.y - 20, 8);
        ctx.stroke();
      }
      if (actor.shield > 0) {
        ctx.fillStyle = actor.art === "duskull" ? "#c6a0ff28" : "#fff1b425";
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(actor.x, top + height / 2, width * 0.64, height * 0.72, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      if (combo) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        circle2(ctx, actor.x, actor.y, actor.radius + 17);
        ctx.stroke();
        ctx.fillStyle = "#fff1a8";
        star2(ctx, actor.x + width / 2 - 3, top - 6, 8);
        ctx.fill();
      }
      if (role === "player") {
        ctx.fillStyle = "#fff5c3";
        star2(ctx, actor.x, top - 12, 9);
        ctx.fill();
      } else if (role === "buddy") {
        ctx.fillStyle = "#c7f8e0";
        circle2(ctx, actor.x, top - 9, 5);
        ctx.fill();
        if (actor.hp <= 0) {
          ctx.strokeStyle = "#a4f4d0";
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.arc(actor.x, actor.y, 28, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * actor.revive / 1.5);
          ctx.stroke();
        }
      }
      if (!boss && role !== "player" && actor.hp > 0 && actor.hp < actor.maxHp) {
        ctx.fillStyle = "#182c39";
        rounded(ctx, actor.x - 24, top - 10, 48, 5, 2);
        ctx.fill();
        ctx.fillStyle = role === "buddy" ? "#a4f4d0" : "#ffb496";
        rounded(ctx, actor.x - 24, top - 10, 48 * actor.hp / actor.maxHp, 5, 2);
        ctx.fill();
      }
      ctx.restore();
    }
    portrait(canvas, id) {
      const ctx = canvas.getContext("2d");
      this.art.paint(ctx, id, 0, 0, canvas.width, canvas.height);
    }
  };

  // pokemon_fight/ts/audio.ts
  var Sounds = class {
    constructor() {
      this.enabled = true;
      this.context = null;
      this.recent = /* @__PURE__ */ new Map();
    }
    unlock() {
      try {
        this.context ?? (this.context = new AudioContext());
        void this.context.resume().catch(() => void 0);
      } catch {
      }
    }
    play(event) {
      const context = this.context;
      if (!this.enabled || !context || context.state !== "running") return;
      if (context.currentTime - (this.recent.get(event) ?? -10) < (event === "block" ? 0.25 : 0.12)) return;
      this.recent.set(event, context.currentTime);
      const tones = {
        attack: [330],
        hurt: [140, 100],
        pickup: [620, 830],
        special: [440, 660, 880],
        metal: [230, 140],
        ghost: [360, 540],
        water: [920, 1100, 1320],
        fire: [155, 85],
        combo: [523, 784, 1046, 1318],
        firefly: [784, 1046],
        moonlight: [392, 587, 784, 1175],
        meteor: [200, 130, 260],
        bubble: [480, 720, 540],
        gust: [300, 450, 600],
        psychic: [560, 840, 1120],
        crystal: [1046, 784, 1318],
        power: [523, 784, 1046, 1568],
        block: [750],
        charge: [180, 230],
        upgrade: [523, 659, 880],
        objective: [523, 784, 1046],
        boss: [160, 200, 240],
        won: [523, 659, 784, 1046],
        lost: [330, 260, 220],
        rescue: [392, 523, 784]
      };
      const signature = event.startsWith("special-") ? SPECIAL_SOUNDS[event.slice(8)] : void 0;
      const notes = signature?.notes ?? tones[event];
      notes.forEach((frequency, index) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        const attack = ["attack", "metal", "ghost", "water", "fire", "gust", "psychic", "meteor", "bubble"].includes(event);
        const start = context.currentTime + index * (signature?.spacing ?? (event === "water" ? 0.045 : 0.09));
        const duration = signature?.duration ?? (event === "ghost" ? 0.2 : event === "water" ? 0.065 : 0.14);
        oscillator.type = signature?.wave ?? (event === "ghost" || event === "attack" ? "sine" : event === "water" ? "square" : event === "fire" ? "sawtooth" : "triangle");
        oscillator.frequency.setValueAtTime(frequency, start);
        oscillator.frequency.exponentialRampToValueAtTime(frequency * (signature?.sweep ?? (event === "ghost" ? 1.4 : event === "metal" || event === "fire" ? 0.5 : 0.85)), start + duration);
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(attack ? 0.023 : 0.05, start + 8e-3);
        gain.gain.exponentialRampToValueAtTime(1e-3, start + duration);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.onended = () => {
          oscillator.disconnect();
          gain.disconnect();
        };
        oscillator.start(start);
        oscillator.stop(start + duration + 0.02);
      });
    }
  };

  // pokemon_fight/ts/app.ts
  var ADVENTURES_PER_ROW = 5;
  var validHero = (id) => HEROES.some((item) => item.id === id);
  var validStage = (id) => STAGES.some((item) => item.id === id);
  function preferences() {
    const defaults = { character: "steelix", buddy: "duskull", companion: true, difficulty: DEFAULT_DIFFICULTY, difficultyVersion: 2, practiced: false, sound: true, stage: 0, cleared: [], bonuses: [] };
    try {
      const saved = JSON.parse(localStorage.getItem("pocket-arena-v1") ?? "null");
      if (!saved || typeof saved !== "object") return defaults;
      return {
        character: validHero(saved.character) ? saved.character : defaults.character,
        buddy: validHero(saved.buddy) ? saved.buddy : defaults.buddy,
        companion: typeof saved.companion === "boolean" ? saved.companion : true,
        // Earlier versions silently selected Easy. Upgrade that old default once;
        // every choice made with the new menu, including Easy, is remembered.
        difficulty: saved.difficultyVersion === 2 && validDifficulty(saved.difficulty) ? saved.difficulty : DEFAULT_DIFFICULTY,
        difficultyVersion: 2,
        practiced: saved.practiced === true,
        sound: saved.sound !== false,
        stage: validStage(saved.stage) ? saved.stage : 0,
        cleared: Array.isArray(saved.cleared) ? [...new Set(saved.cleared.filter(validStage))] : [],
        bonuses: Array.isArray(saved.bonuses) ? [...new Set(saved.bonuses.filter(validStage))] : []
      };
    } catch {
      return defaults;
    }
  }
  function element(id) {
    return document.getElementById(id);
  }
  function text(id, value) {
    const node = element(id);
    if (node.textContent !== value) node.textContent = value;
  }
  var PocketArenaApp = class {
    constructor() {
      this.game = null;
      this.art = new Artwork();
      this.sound = new Sounds();
      this.prefs = preferences();
      this.keys = /* @__PURE__ */ new Set();
      this.stick = { x: 0, y: 0 };
      this.pointer = null;
      this.lastTime = 0;
      this.accumulator = 0;
      this.lastPhase = null;
      this.lastHp = -1;
      this.progressFinished = false;
      this.renderer = new ArenaRenderer(element("arena"), this.art);
      this.sound.enabled = this.prefs.sound;
      this.makeSelection();
      this.makeStages();
      this.bindControls();
      this.updateSound();
      void this.art.load(() => {
        for (const item of HEROES) this.renderer.portrait(element("portrait-" + item.id), item.id);
        this.progressFinished = this.art.loaded === Object.keys(ART).length;
        text("art-status", this.progressFinished ? this.art.failed.length ? "Some card pictures could not load. Color badges will stand in." : "Your real card pictures. Ready to play." : "Opening your card pictures... " + this.art.loaded + " / " + Object.keys(ART).length);
        this.updateStart();
      });
      if (typeof ResizeObserver !== "undefined") new ResizeObserver(() => this.renderer.resize()).observe(element("arena-wrap"));
      else window.addEventListener("resize", () => this.renderer.resize());
      requestAnimationFrame((time) => this.frame(time));
    }
    save() {
      try {
        localStorage.setItem("pocket-arena-v1", JSON.stringify(this.prefs));
      } catch {
      }
    }
    makeSelection() {
      const list = element("characters");
      for (const item of HEROES) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "character";
        button.dataset.character = item.id;
        button.style.setProperty("--hero-color", item.color);
        button.innerHTML = '<span class="portrait-frame"><canvas id="portrait-' + item.id + '" width="384" height="256" aria-hidden="true"></canvas><span class="selected-mark" aria-hidden="true">&#10003;</span></span><span class="character-name">' + item.name + '</span><span class="character-title">' + item.title + "</span>";
        button.addEventListener("click", () => {
          this.prefs.character = item.id;
          if (this.prefs.buddy === item.id) this.prefs.buddy = HEROES.find((other) => other.id !== item.id).id;
          this.refreshSelection();
          this.save();
        });
        list.append(button);
        this.renderer.portrait(element("portrait-" + item.id), item.id);
      }
      element("companion").checked = this.prefs.companion;
      element("difficulty").value = this.prefs.difficulty;
      text("difficulty-hint", difficulty(this.prefs.difficulty).description);
      this.refreshSelection();
    }
    refreshSelection() {
      const buttons = Array.from(document.querySelectorAll(".character"));
      for (const node of buttons) node.setAttribute("aria-pressed", String(node.dataset.character === this.prefs.character));
      const selected = hero(this.prefs.character);
      element("selection-description").style.setProperty("--hero-color", selected.color);
      text("selection-description", selected.description + " Special: " + selected.special + ".");
      const select = element("buddy-character");
      select.replaceChildren();
      for (const item of HEROES.filter((item2) => item2.id !== this.prefs.character)) {
        const option = document.createElement("option");
        option.value = item.id;
        option.textContent = item.name;
        select.append(option);
      }
      select.value = this.prefs.buddy;
      element("buddy-choice").hidden = !this.prefs.companion;
      if (window.matchMedia("(pointer: coarse), (max-width: 520px)").matches) {
        const chosen = buttons.find((button) => button.dataset.character === this.prefs.character);
        if (chosen) element("characters").scrollLeft = chosen.offsetLeft - (element("characters").clientWidth - chosen.offsetWidth) / 2;
      }
      this.updateStart();
    }
    updateStart() {
      element("start").disabled = !this.progressFinished && !this.art.pictures.has(this.prefs.character) && !this.art.failed.includes(this.prefs.character);
    }
    makeStages() {
      for (let offset = 0; offset < STAGES.length; offset += ADVENTURES_PER_ROW) {
        const row = document.createElement("div");
        row.className = "stage-row";
        row.setAttribute("role", "group");
        row.setAttribute("aria-label", "Adventures " + (offset + 1) + " to " + Math.min(offset + ADVENTURES_PER_ROW, STAGES.length));
        for (const item of STAGES.slice(offset, offset + ADVENTURES_PER_ROW)) {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "stage-card";
          button.dataset.stage = String(item.id);
          button.style.setProperty("--stage-color", item.colors.accent);
          button.addEventListener("click", () => {
            this.prefs.stage = item.id;
            this.refreshStages();
            this.save();
          });
          row.append(button);
        }
        element("stage-list").append(row);
      }
      this.refreshStages();
    }
    refreshStages() {
      for (const button of Array.from(document.querySelectorAll(".stage-card"))) {
        const item = stage(Number(button.dataset.stage));
        button.setAttribute("aria-pressed", String(this.prefs.stage === item.id));
        const done = this.prefs.cleared.includes(item.id);
        const bonus = this.prefs.bonuses.includes(item.id);
        button.innerHTML = '<span class="stage-symbol" aria-hidden="true">' + item.symbol + '</span><span class="stage-number">STAGE ' + (item.id + 1) + "</span><strong>" + item.name + '</strong><span class="stage-card-status">' + (done ? bonus ? "Badge + bonus earned" : "Badge earned" : "Ready to explore") + "</span>";
      }
      const selected = stage(this.prefs.stage);
      const trick = adventureTrick(selected.id);
      text("stage-hint", selected.subtitle + ". Leader: " + selected.boss.name + ". Bonus: " + selected.goal.label + "." + (selected.id === 2 ? " Crystal trick: lure a charge into a tall crystal, then dodge and grab its power orb!" : selected.id === 1 ? " Bring two firefly swarms to a moon lantern. Lead challengers into its glow!" : "") + (trick ? " " + trick.hint : ""));
      text("badge-count", this.prefs.cleared.length + " / " + STAGES.length + " badges");
    }
    bindControls() {
      element("start").addEventListener("click", () => this.start());
      element("retry").addEventListener("click", () => this.start(false));
      element("next-stage").addEventListener("click", () => {
        if (!this.game || this.game.phase !== "won" || this.game.level.id >= STAGES.length - 1) return;
        this.prefs.stage = stage(this.game.level.id + 1).id;
        this.refreshStages();
        this.save();
        this.start(false);
      });
      element("choose-again").addEventListener("click", () => this.home());
      element("pause-home").addEventListener("click", () => this.home());
      element("pause").addEventListener("click", () => this.pause());
      element("resume").addEventListener("click", () => this.resume());
      element("restart").addEventListener("click", () => this.start(false));
      element("skip-practice").addEventListener("click", () => {
        this.game?.finishPractice();
        this.prefs.practiced = true;
        this.save();
        this.clearInput();
      });
      element("practice-again").addEventListener("click", () => {
        this.prefs.practiced = false;
        this.start(true);
      });
      element("sound").addEventListener("click", () => {
        this.sound.enabled = !this.sound.enabled;
        this.prefs.sound = this.sound.enabled;
        this.sound.unlock();
        this.updateSound();
        this.save();
      });
      element("companion").addEventListener("change", () => {
        this.prefs.companion = element("companion").checked;
        this.refreshSelection();
        this.save();
      });
      element("buddy-character").addEventListener("change", () => {
        this.prefs.buddy = element("buddy-character").value;
        this.save();
      });
      element("difficulty").addEventListener("change", () => {
        const id = element("difficulty").value;
        if (!validDifficulty(id)) return;
        this.prefs.difficulty = id;
        text("difficulty-hint", difficulty(id).description);
        this.save();
      });
      window.addEventListener("keydown", (event) => {
        const modal = !element("upgrade-panel").hidden ? element("upgrade-panel") : !element("pause-panel").hidden ? element("pause-panel") : !element("result-panel").hidden ? element("result-panel") : null;
        if (modal && event.key === "Tab") {
          const buttons = Array.from(modal.querySelectorAll("button")).filter((button) => !button.hidden && !button.disabled);
          const index = buttons.indexOf(document.activeElement);
          if (event.shiftKey && index <= 0) {
            event.preventDefault();
            buttons[buttons.length - 1].focus();
          } else if (!event.shiftKey && (index < 0 || index === buttons.length - 1)) {
            event.preventDefault();
            buttons[0].focus();
          }
        }
        if (!this.game) return;
        if (this.game.phase === "upgrade") {
          if (!event.repeat && ["Digit1", "Digit2", "Digit3"].includes(event.code)) {
            event.preventDefault();
            const choice = this.game.upgradeChoices[Number(event.code.slice(-1)) - 1];
            if (choice) this.choosePower(choice.id);
          }
          return;
        }
        const movement = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "KeyW", "KeyA", "KeyS", "KeyD"];
        if (movement.includes(event.code) && (this.game.phase === "playing" || this.game.phase === "practice")) {
          event.preventDefault();
          this.keys.add(event.code);
        }
        if ((event.code === "Escape" || event.code === "KeyP") && !event.repeat) {
          if (this.game.phase === "paused") this.resume();
          else this.pause();
        }
      });
      window.addEventListener("keyup", (event) => this.keys.delete(event.code));
      window.addEventListener("blur", () => this.pause());
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) this.pause();
      });
      const joystick = element("joystick");
      const update = (event) => {
        const bounds = joystick.getBoundingClientRect();
        const radius = bounds.width / 2 - 20;
        let x = (event.clientX - bounds.left - bounds.width / 2) / radius;
        let y = (event.clientY - bounds.top - bounds.height / 2) / radius;
        const magnitude = Math.hypot(x, y);
        if (magnitude > 1) {
          x /= magnitude;
          y /= magnitude;
        }
        this.stick = magnitude < 0.1 ? { x: 0, y: 0 } : { x, y };
        element("stick-knob").style.transform = "translate(" + this.stick.x * radius + "px," + this.stick.y * radius + "px)";
      };
      joystick.addEventListener("pointerdown", (event) => {
        if (!this.game || !["playing", "practice"].includes(this.game.phase) || this.pointer !== null) return;
        event.preventDefault();
        this.pointer = event.pointerId;
        joystick.setPointerCapture(event.pointerId);
        update(event);
        this.sound.unlock();
      });
      joystick.addEventListener("pointermove", (event) => {
        if (event.pointerId === this.pointer) {
          event.preventDefault();
          update(event);
        }
      });
      for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) joystick.addEventListener(name, (event) => {
        if (event.pointerId === this.pointer) this.clearInput();
      });
    }
    updateSound() {
      text("sound", this.sound.enabled ? "Sound on" : "Sound off");
      element("sound").setAttribute("aria-pressed", String(this.sound.enabled));
    }
    clearInput() {
      this.keys.clear();
      this.stick = { x: 0, y: 0 };
      const joystick = element("joystick");
      const previous = this.pointer;
      this.pointer = null;
      if (previous !== null && joystick.hasPointerCapture(previous)) joystick.releasePointerCapture(previous);
      element("stick-knob").style.transform = "translate(0,0)";
    }
    start(practice = !this.prefs.practiced) {
      this.sound.unlock();
      this.save();
      this.clearInput();
      const options = { character: this.prefs.character, buddy: this.prefs.companion ? this.prefs.buddy : null, difficulty: this.prefs.difficulty, stage: this.prefs.stage, practice };
      this.game = new ArenaGame(options);
      document.body.classList.add("in-battle");
      this.lastHp = -1;
      this.lastPhase = null;
      this.accumulator = 0;
      this.lastTime = 0;
      element("selection").hidden = true;
      element("battle").hidden = false;
      element("pause-panel").hidden = true;
      element("result-panel").hidden = true;
      element("upgrade-panel").hidden = true;
      element("health").style.setProperty("--hero-color", hero(this.prefs.character).color);
      text("player-name", hero(this.prefs.character).name);
      this.renderer.resize();
      element("arena").focus({ preventScroll: true });
    }
    home() {
      this.game = null;
      this.clearInput();
      document.body.classList.remove("in-battle");
      element("battle").hidden = true;
      element("selection").hidden = false;
      element("pause-panel").hidden = true;
      element("result-panel").hidden = true;
      element("upgrade-panel").hidden = true;
      this.refreshStages();
      element("start").focus({ preventScroll: true });
    }
    pause() {
      this.clearInput();
      if (!this.game || !["practice", "playing"].includes(this.game.phase)) return;
      this.game.pause();
      element("pause-panel").hidden = false;
      element("resume").focus({ preventScroll: true });
    }
    resume() {
      if (!this.game || this.game.phase !== "paused") return;
      this.game.resume();
      this.clearInput();
      this.lastTime = 0;
      this.accumulator = 0;
      element("pause-panel").hidden = true;
      element("arena").focus({ preventScroll: true });
    }
    input() {
      if (Math.hypot(this.stick.x, this.stick.y) > 0.05) return this.stick;
      return {
        x: Number(this.keys.has("ArrowRight") || this.keys.has("KeyD")) - Number(this.keys.has("ArrowLeft") || this.keys.has("KeyA")),
        y: Number(this.keys.has("ArrowDown") || this.keys.has("KeyS")) - Number(this.keys.has("ArrowUp") || this.keys.has("KeyW"))
      };
    }
    choosePower(id) {
      if (!this.game?.chooseUpgrade(id)) return;
      this.clearInput();
      this.accumulator = 0;
      this.lastTime = 0;
      element("upgrade-panel").hidden = true;
      element("arena").focus({ preventScroll: true });
    }
    showUpgrade() {
      const game = this.game;
      this.clearInput();
      this.accumulator = 0;
      text("upgrade-count", "POWER-UP " + game.upgradeRound + " OF 2");
      element("buddy-upgrade-note").hidden = !game.buddy || !game.lastBuddyUpgrade;
      const buddyCombo = game.buddy ? game.comboForActor(game.buddy) : void 0;
      text("buddy-upgrade-note", game.buddy && game.lastBuddyUpgrade ? hero(game.buddy.art).name + " reached Lv " + (game.buddyUpgrades.length + 1) + " and automatically learned " + game.lastBuddyUpgrade.name + "." + (buddyCombo ? " Combo unlocked: " + buddyCombo.name + "!" : "") : "");
      const choices = element("upgrade-choices");
      choices.replaceChildren();
      game.upgradeChoices.forEach((choice, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "upgrade-choice";
        button.style.setProperty("--hero-color", hero(this.prefs.character).color);
        const combo = COMBOS.find((item) => item.requires.includes(choice.id));
        const other = combo?.requires.find((id) => id !== choice.id);
        const ready = !!other && game.upgradesTaken.includes(other);
        button.classList.toggle("combo-ready", ready);
        const comboHint = combo ? '<span class="combo-preview">' + (ready ? "Unlocks " + combo.name + "!" : "Pair with " + UPGRADES.find((item) => item.id === other).name) + "</span>" : "";
        button.innerHTML = '<span class="upgrade-symbol" aria-hidden="true">' + choice.symbol + "</span><strong>" + choice.name + "</strong><span>" + choice.description + "</span>" + comboHint + "<small>Choose " + (index + 1) + "</small>";
        button.addEventListener("click", () => this.choosePower(choice.id));
        choices.append(button);
      });
      element("upgrade-panel").hidden = false;
      choices.querySelector("button")?.focus({ preventScroll: true });
    }
    frame(time) {
      const delta = this.lastTime === 0 ? 0 : Math.min(0.08, (time - this.lastTime) / 1e3);
      this.lastTime = time;
      if (this.game) {
        this.accumulator += delta;
        while (this.accumulator >= 1 / 60) {
          this.game.step(1 / 60, this.input());
          this.accumulator -= 1 / 60;
        }
        for (const event of this.game.events.splice(0)) this.sound.play(event);
        this.renderer.draw(this.game, time / 1e3);
        this.hud();
      }
      requestAnimationFrame((next) => this.frame(next));
    }
    hud() {
      const game = this.game;
      if (game.phase !== this.lastPhase) {
        if (this.lastPhase === "practice" && game.phase === "playing") {
          this.prefs.practiced = true;
          this.save();
        }
        this.lastPhase = game.phase;
        if (game.phase === "upgrade") this.showUpgrade();
        if (game.phase === "won" || game.phase === "lost") {
          this.clearInput();
          element("result-panel").hidden = false;
          element("result-medal").classList.toggle("victory", game.phase === "won");
          text("result-symbol", game.phase === "won" ? "\u2605" : "\u2665");
          if (game.phase === "won") {
            if (!this.prefs.cleared.includes(game.level.id)) this.prefs.cleared.push(game.level.id);
            if (game.objectiveComplete && !this.prefs.bonuses.includes(game.level.id)) this.prefs.bonuses.push(game.level.id);
            this.save();
            this.refreshStages();
          }
          const next = STAGES[game.level.id + 1];
          element("next-stage").hidden = game.phase !== "won" || !next;
          text("next-stage", next ? "Next: " + next.name : "Adventure complete");
          text("result-title", game.phase === "won" ? this.prefs.cleared.length === STAGES.length ? "All " + STAGES.length + " badges earned!" : game.level.name + " cleared!" : "A good try, trainer!");
          text("result-description", game.phase === "won" ? "You defeated " + game.level.boss.name + " with " + hero(this.prefs.character).name + ". " + (game.objectiveComplete ? "Bonus badge earned, too!" : "Try the bonus mission next time.") : "Every battle is practice. Try moving away from the glowing danger zones.");
          text("result-stats", game.defeated + " challengers cleared  /  " + this.clock(game.elapsed) + " played" + (game.crystals.length ? "  /  " + game.crystalsBroken + " crystal tricks" : "") + (game.lanterns.length ? "  /  " + game.moonlightsLit + " moonlights lit" : "") + (game.tricks.length ? "  /  " + game.tricksUsed + " arena tricks" : ""));
          const playerCombo2 = game.comboForActor(game.player);
          text("result-powerups", game.upgradesTaken.map((id) => UPGRADES.find((item) => item.id === id)?.name ?? "").join(" + ") + (playerCombo2 ? " / Combo: " + playerCombo2.name : ""));
          element("result-powerups").hidden = game.upgradesTaken.length === 0;
          element(game.phase === "won" && next ? "next-stage" : "retry").focus({ preventScroll: true });
        }
      }
      if (this.lastHp !== game.player.hp) {
        this.lastHp = game.player.hp;
        element("hearts").innerHTML = Array.from({ length: game.player.maxHp }, (_, index) => '<span class="' + (index < game.player.hp ? "" : "empty") + '">&#9829;</span>').join("");
        element("health").setAttribute("aria-label", "Health: " + game.player.hp + " of " + game.player.maxHp);
      }
      element("energy").value = game.player.energy;
      text("stage", game.stage + " / " + game.challenge.name);
      text("clock", this.clock(game.elapsed));
      text("buddy-status", game.buddy ? game.buddy.hp > 0 ? "Buddy: " + hero(game.buddy.art).name + " / Lv " + (game.buddyUpgrades.length + 1) : "Stand near your buddy to help!" : "Solo trainer");
      text("mission-name", game.level.id + 1 + ". " + game.level.name);
      text("mission-progress", game.stage === "PRACTICE" ? "Practice first. Your adventure starts next." : (game.objectiveComplete ? "Bonus complete! " : "Bonus: ") + game.level.goal.label + " (" + game.objectiveProgress + "/" + game.level.goal.count + ")");
      element("trick-status").hidden = !game.tricks.length || game.stage === "PRACTICE";
      const trick = game.trickFocus ?? game.tricks.slice().sort((a, b) => a.cooldown - b.cooldown)[0];
      text("trick-status", game.trickSpec && trick ? game.trickSpec.symbol + " " + game.trickSpec.name + ": " + (trick.cooldown <= 0 ? trick.occupied ? "step off and return" : "walk onto its glowing pad" : "ready again in " + Math.ceil(trick.cooldown) + "s") + ((game.player.tailwind ?? 0) > 0 ? " / Tailwind " + Math.ceil(game.player.tailwind) + "s" : "") : "");
      const playerCombo = game.comboForActor(game.player);
      text("powerup-status", (game.player.crystalPower ?? 0) > 0 ? "Crystal power: " + Math.ceil(game.player.crystalPower) + "s" : playerCombo ? playerCombo.name : "Power-ups " + game.upgradesTaken.length + " / 2");
      element("powerup-status").classList.toggle("crystal-power", (game.player.crystalPower ?? 0) > 0);
      element("boss-hud").hidden = !game.bossArrived;
      element("boss-health").value = game.boss ? game.boss.hp / game.boss.maxHp * 100 : 0;
      element("boss-health").setAttribute("aria-label", game.level.boss.name + " health");
      text("boss-name", game.level.boss.name.toUpperCase() + (game.bossEnraged ? " - PHASE 2" : ""));
      const warning = game.hazards.find((hazard) => !hazard.fired);
      text("boss-tip", warning && game.lanterns.some((lantern) => lantern.light > 0) ? "Dodge the ground marks! Moonlight catches shots." : warning && game.crystalFocus ? "Lure the cracks into a tall crystal!" : warning ? warning.kind === "line" ? "Dodge the stripe!" : "Leave the circle!" : "Find an opening!");
      element("practice-tip").hidden = game.stage !== "PRACTICE";
      text("toast", game.announcementTime > 0 ? game.announcement : "");
      element("toast").hidden = game.announcementTime <= 0;
      this.updateSpecialNotice(game);
    }
    updateSpecialNotice(game) {
      const special = game.featuredSpecial;
      element("toast").classList.toggle("special-active", !!special);
      const spec = special ? hero(special.hero) : void 0;
      text("special-status", special?.companion && spec ? "Buddy special! " + spec.name + ": " + spec.special : "");
    }
    clock(seconds) {
      return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
    }
  };
  var app;
  if (typeof document !== "undefined" && document.getElementById("arena")) app = new PocketArenaApp();
  return __toCommonJS(app_exports);
})();

return __PocketArena;
});
