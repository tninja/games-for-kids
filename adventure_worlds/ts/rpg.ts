import type {Option} from "./content.js";
import type {RpgVisuals} from "./art.js";

export const RPG_W = 600;
export const RPG_H = 340;
const HERO_SPEED = 220;
function splitTokens(line: string) {
  return line.split("/").map(piece => { const [zh, py = ""] = piece.split("|"); return {zh, py}; });
}

export interface RpgPoint { x: number; y: number }
export interface RpgWord { zh: string; py: string }
export interface RpgOrb extends RpgPoint, RpgWord { collected: boolean }
export interface RpgZone extends RpgPoint {
  id: number;
  label: string;
  meaning: string;
  outcome: string;
  correct: boolean;
  tried: boolean;
}
export interface RpgTrapFx {
  x: number;
  y: number;
  word: string;
  text: string;
  ttl: number;
  maxTtl: number;
}
export interface RpgState {
  world: string;
  index: number;
  hero: { x: number; y: number; facing: 1 | -1 };
  companion: RpgPoint;
  npc: RpgPoint;
  portal: RpgPoint;
  stardust: RpgOrb[];
  zones: RpgZone[];
  clueUnlocked: boolean;
  shields: number;
  solved: boolean;
  portalOpen: boolean;
  portalCooldown: number;
  target: RpgPoint | null;
  time: number;
  bounceTimer: number;
  trapFx: RpgTrapFx | null;
  popWord: { zh: string; py: string; x: number; y: number; ttl: number } | null;
}

export type RpgNear =
  | { kind: "npc" }
  | { kind: "zone"; zone: RpgZone }
  | { kind: "portal" }
  | null;

export type RpgActionResult =
  | { kind: "clue" }
  | { kind: "locked"; zone: RpgZone }
  | { kind: "correct"; zone: RpgZone }
  | { kind: "wrong"; zone: RpgZone }
  | { kind: "portal" }
  | { kind: "none" };

const STARDUST_SLOTS: RpgPoint[] = [
  {x: 152, y: 82},
  {x: 316, y: 274},
  {x: 328, y: 84}
];

const ZONE_SLOTS: RpgPoint[] = [
  {x: 456, y: 74},
  {x: 468, y: 175},
  {x: 456, y: 276}
];

function dist(a: RpgPoint, b: RpgPoint) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function pickComicWord(outcome: string) {
  if (/splash|wet|water|swim|puddle|mud/i.test(outcome)) return "SPLASH!";
  if (/poof|smoke|sneeze|achoo|cough|cloud|pollen/i.test(outcome)) return "POOF!";
  if (/glue|stick|net|whoosh|zap/i.test(outcome)) return "ZAP!";
  if (/bonk|ding|crack|rumble|bump|wall|trip/i.test(outcome)) return "BONK!";
  return "BOING!";
}

function escapeXml(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function plainZh(line: string) {
  return splitTokens(line).map(t => t.zh).join("");
}

function plainPy(line: string) {
  return splitTokens(line).filter(t => t.py).map(t => t.py).join(" ");
}

export function extractClueWords(line: string, count = 3): RpgWord[] {
  const seen = new Set<string>();
  const words: RpgWord[] = [];
  for (const t of splitTokens(line)) {
    if (!t.py || !/\p{Script=Han}/u.test(t.zh) || seen.has(t.zh)) continue;
    seen.add(t.zh);
    words.push({zh: t.zh, py: t.py});
  }
  const multi = words.filter(w => w.zh.length >= 2);
  const single = words.filter(w => w.zh.length === 1);
  return [...multi, ...single].slice(0, count);
}

export function createRpgState(
  world: string,
  index: number,
  clueLine: string,
  options: Option[],
  choiceOrder: number[]
): RpgState {
  const words = extractClueWords(clueLine, 3);
  const stardust = words.map((w, i) => ({
    ...STARDUST_SLOTS[i % STARDUST_SLOTS.length],
    zh: w.zh,
    py: w.py,
    collected: false
  }));
  const zones = choiceOrder.map((optIndex, slot) => {
    const [label, meaning, outcome, correct] = options[optIndex];
    const pos = ZONE_SLOTS[slot % ZONE_SLOTS.length];
    return {id: slot, x: pos.x, y: pos.y, label, meaning, outcome, correct, tried: false};
  });
  return {
    world,
    index,
    hero: {x: 86, y: 175, facing: 1},
    companion: {x: 50, y: 192},
    npc: {x: 214, y: 175},
    portal: {x: 562, y: 175},
    stardust,
    zones,
    clueUnlocked: false,
    shields: 3,
    solved: false,
    portalOpen: false,
    portalCooldown: 0,
    target: null,
    time: 0,
    bounceTimer: 0,
    trapFx: null,
    popWord: null
  };
}

export function nearestInteractable(state: RpgState): RpgNear {
  if (state.portalOpen && dist(state.hero, state.portal) < 58) return {kind: "portal"};
  let bestZone: RpgZone | null = null;
  let bestDist = 74;
  for (const z of state.zones) {
    const d = dist(state.hero, z);
    if (d < bestDist) { bestDist = d; bestZone = z; }
  }
  if (bestZone) return {kind: "zone", zone: bestZone};
  if (dist(state.hero, state.npc) < 72) return {kind: "npc"};
  return null;
}

export function stepRpg(
  state: RpgState,
  dt: number,
  input: {dx: number; dy: number}
): { collectedWord: RpgWord | null; near: RpgNear } {
  const step = clamp(dt, 0, 0.08);
  state.time += step;
  if (state.bounceTimer > 0) state.bounceTimer = Math.max(0, state.bounceTimer - step);
  if (state.portalCooldown > 0) state.portalCooldown = Math.max(0, state.portalCooldown - step);
  if (state.trapFx) {
    state.trapFx.ttl -= step;
    if (state.trapFx.ttl <= 0) state.trapFx = null;
  }
  if (state.popWord) {
    state.popWord.ttl -= step;
    state.popWord.y -= 26 * step;
    if (state.popWord.ttl <= 0) state.popWord = null;
  }

  let vx = input.dx;
  let vy = input.dy;
  if (Math.hypot(vx, vy) > 0.05) {
    state.target = null;
  } else if (state.target) {
    const dx = state.target.x - state.hero.x;
    const dy = state.target.y - state.hero.y;
    const d = Math.hypot(dx, dy);
    if (d < 8) {
      state.target = null;
    } else {
      vx = dx / d;
      vy = dy / d;
    }
  }

  const mag = Math.hypot(vx, vy);
  if (mag > 0.01) {
    const scale = mag > 1 ? 1 / mag : 1;
    const mx = vx * scale * HERO_SPEED * step;
    const my = vy * scale * HERO_SPEED * step;
    state.hero.x = clamp(state.hero.x + mx, 38, RPG_W - 38);
    state.hero.y = clamp(state.hero.y + my, 46, RPG_H - 36);
    if (Math.abs(mx) > 0.2) state.hero.facing = mx >= 0 ? 1 : -1;
  }

  const followX = clamp(state.hero.x - state.hero.facing * 38, 28, RPG_W - 28);
  const followY = clamp(state.hero.y + 18, 42, RPG_H - 28);
  const followRate = Math.min(1, step * 6.5);
  state.companion.x += (followX - state.companion.x) * followRate;
  state.companion.y += (followY - state.companion.y) * followRate;

  let collectedWord: RpgWord | null = null;
  for (const orb of state.stardust) {
    if (!orb.collected && dist(state.hero, orb) < 38) {
      orb.collected = true;
      collectedWord = {zh: orb.zh, py: orb.py};
      state.popWord = {zh: orb.zh, py: orb.py, x: orb.x, y: orb.y - 14, ttl: 1.5};
      break;
    }
  }

  return {collectedWord, near: nearestInteractable(state)};
}

function triggerZone(state: RpgState, zone: RpgZone, bounceLocked: boolean): RpgActionResult {
  if (!state.clueUnlocked) {
    if (bounceLocked) {
      state.hero.x = clamp(state.hero.x - 90, 96, RPG_W - 140);
      state.target = null;
      state.bounceTimer = 0.7;
      state.trapFx = {x: zone.x, y: zone.y, word: "LOCKED!", text: "🔒 Fly to the Scout (📜) first to unlock the Chinese clue!", ttl: 3.2, maxTtl: 3.2};
    }
    return {kind: "locked", zone};
  }
  if (state.solved) return {kind: "none"};
  if (zone.correct) {
    state.solved = true;
    state.portalOpen = true;
    state.portalCooldown = 1.2;
    state.bounceTimer = 0;
    state.trapFx = null;
    return {kind: "correct", zone};
  }
  zone.tried = true;
  state.shields = Math.max(0, state.shields - 1);
  state.hero.x = clamp(state.hero.x - 118, 96, RPG_W - 140);
  state.target = null;
  state.bounceTimer = 1.45;
  state.trapFx = {x: zone.x, y: zone.y, word: pickComicWord(zone.outcome), text: zone.outcome, ttl: 4.6, maxTtl: 4.6};
  return {kind: "wrong", zone};
}

export function autoTriggerRpg(state: RpgState): RpgActionResult {
  if (state.portalOpen && state.portalCooldown <= 0 && dist(state.hero, state.portal) < 36) return {kind: "portal"};
  if (!state.clueUnlocked && dist(state.hero, state.npc) < 48) {
    state.clueUnlocked = true;
    return {kind: "clue"};
  }
  if (state.solved || state.bounceTimer > 0.4) return {kind: "none"};
  for (const z of state.zones) {
    if (Math.abs(state.hero.x - z.x) < 54 && Math.abs(state.hero.y - z.y) < 28) {
      return triggerZone(state, z, true);
    }
  }
  return {kind: "none"};
}

export function interactRpg(state: RpgState): RpgActionResult {
  const near = nearestInteractable(state);
  if (!near) return {kind: "none"};
  if (near.kind === "portal") return {kind: "portal"};
  if (near.kind === "npc") {
    state.clueUnlocked = true;
    return {kind: "clue"};
  }
  return triggerZone(state, near.zone, false);
}

function trapBurstSvg(fx: RpgTrapFx, elapsed: number) {
  const p = Math.min(1, elapsed / 0.25);
  const scale = 0.45 + p * 0.65;
  const fade = Math.max(0, 1 - Math.max(0, elapsed - 0.75) / 0.6);
  const rise = elapsed * 26;
  return `<g opacity="${fade.toFixed(2)}" transform="scale(${scale.toFixed(2)})">
    <circle cx="-24" cy="10" r="20" fill="#e9eef5" opacity=".88"/>
    <circle cx="10" cy="-8" r="24" fill="#fff8ea" opacity=".92"/>
    <circle cx="30" cy="12" r="18" fill="#dce5f0" opacity=".85"/>
    <path d="M0-42l8 17 20-9-9 18 20 8-20 7 9 18-20-9-8 17-8-17-20 9 9-18-20-7 20-8-9-18 20 9Z" fill="#ff7b54" stroke="#ffe496" stroke-width="2.5"/>
    <text y="6" text-anchor="middle" fill="#fff9db" font-size="16" font-weight="900" transform="rotate(-8)">${escapeXml(fx.word)}</text>
  </g>
  <text y="${(-26 - rise).toFixed(1)}" text-anchor="middle" fill="#ff9e85" font-size="15" font-weight="900" opacity="${fade.toFixed(2)}">-1 🛡️</text>`;
}

function zoneSvg(z: RpgZone, idx: number, unlocked: boolean, focused: boolean, showPinyin: boolean) {
  const zhText = plainZh(z.label);
  const shortZh = zhText.length > 9 ? zhText.slice(0, 9) + "…" : zhText;
  const pyText = plainPy(z.label);
  const shortPy = pyText.length > 22 ? pyText.slice(0, 22) + "…" : pyText;
  const stroke = !unlocked ? "#6a83ab" : z.tried ? "#d27c68" : focused ? "#ffe69a" : "#80c5aa";
  const fill = !unlocked ? "#1a2842" : z.tried ? "#3b232d" : focused ? "#2d4c68" : "#1c324a";
  const glyph = !unlocked ? "🔒" : z.tried ? "✕" : String(idx + 1);
  const caption = !unlocked
    ? `<text y="4" text-anchor="middle" fill="#a9bddb" font-size="11" font-weight="700">🔒 Read clue first</text>`
    : `<text y="${showPinyin ? -2 : 4}" text-anchor="middle" fill="#fff7e5" font-size="12.5" font-weight="800">${escapeXml(shortZh)}</text>${showPinyin ? `<text y="12" text-anchor="middle" fill="#b9d8fa" font-size="9">${escapeXml(shortPy)}</text>` : ""}`;
  return `<g class="rpg-zone${focused ? " is-near" : ""}" data-zone="${z.id}" transform="translate(${z.x} ${z.y})">
    ${focused ? `<rect x="-78" y="-29" width="156" height="58" rx="14" fill="#ffe69a" opacity=".18"/>` : ""}
    <rect x="-72" y="-24" width="144" height="48" rx="11" fill="${fill}" stroke="${stroke}" stroke-width="${focused ? 3 : 2}"/>
    <circle cx="-55" cy="0" r="11" fill="${stroke}" opacity=".25"/>
    <text x="-55" y="4" text-anchor="middle" fill="#fff7e5" font-size="11" font-weight="900">${glyph}</text>
    <g transform="translate(10 0)">${caption}</g>
  </g>`;
}

export interface RpgCallbacks {
  variant: number;
  showEnglish: boolean;
  showPinyin: boolean;
  onUnlockClue: () => void;
  onSpeakClue: () => void;
  onZoneAction: (zone: RpgZone, result: "correct" | "wrong") => void;
  onLockedAttempt: () => void;
  onSpeak: (line: string) => void;
  onEnterPortal: () => void;
}

export function mountRpgStage(state: RpgState, vis: RpgVisuals, cb: RpgCallbacks) {
  const wrap = document.createElement("section");
  wrap.className = "rpg-stage";

  const hud = document.createElement("div");
  hud.className = "rpg-hud";
  const shieldEl = document.createElement("span");
  shieldEl.className = "rpg-pill";
  const orbEl = document.createElement("span");
  orbEl.className = "rpg-pill";
  const objectiveEl = document.createElement("span");
  objectiveEl.className = "rpg-objective";
  hud.append(shieldEl, orbEl, objectiveEl);

  const arena = document.createElement("div");
  arena.className = "rpg-arena";
  const skyId = "rpg-sky-" + state.world + "-" + state.index + "-" + cb.variant;
  const stars = Array.from({length: 14}, (_, i) =>
    `<circle cx="${(i * 61 + state.index * 23) % 580 + 10}" cy="${(i * 27) % 80 + 10}" r="${i % 3 === 0 ? 2.2 : 1.2}" fill="#fff4d2" opacity=".7"/>`
  ).join("");

  arena.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${RPG_W} ${RPG_H}" class="rpg-svg" role="application" aria-label="Interactive RPG story map">
    <defs>
      <linearGradient id="${skyId}" x2="0" y2="1"><stop stop-color="${vis.palette[0]}"/><stop offset="1" stop-color="${vis.palette[1]}"/></linearGradient>
    </defs>
    <rect width="${RPG_W}" height="${RPG_H}" fill="url(#${skyId})"/>
    ${stars}
    <g transform="translate(0 60)" opacity=".92">${vis.backdrop}</g>
    <rect width="${RPG_W}" height="${RPG_H}" fill="#0c1528" opacity=".24"/>
    <g class="rpg-paths" stroke="#ffe6a3" stroke-opacity=".22" stroke-width="3" stroke-dasharray="7 8" fill="none">
      <path d="M86 175L214 175"/>
      <path d="M214 175Q334 110 456 74M214 175L468 175M214 175Q334 240 456 276"/>
    </g>
    <g class="rpg-waypoint" style="display:none"><circle r="14" fill="none" stroke="#ffe69a" stroke-width="2.5" stroke-dasharray="5 4"/><circle r="4" fill="#ffe69a"/></g>
    <g class="rpg-orbs"></g>
    <g class="rpg-npc" transform="translate(${state.npc.x} ${state.npc.y})">
      <circle class="rpg-npc-halo" r="28" fill="#f7cf72" opacity=".2"/>
      <circle r="20" fill="#203554" stroke="#f7cf72" stroke-width="3"/>
      <text y="6" text-anchor="middle" font-size="18">📜</text>
      <g class="rpg-npc-badge" transform="translate(18 -20)"><circle r="11" fill="#f2cb79"/><text y="4" text-anchor="middle" fill="#182236" font-size="13" font-weight="900">!</text></g>
      <text y="34" text-anchor="middle" fill="#fff2cc" font-size="11" font-weight="800">${escapeXml(vis.npcLabel)} · 中文情报</text>
    </g>
    <g class="rpg-zones"></g>
    <g class="rpg-portal" transform="translate(${state.portal.x} ${state.portal.y})" style="display:none">
      <circle r="30" fill="#ffe69a" opacity=".25"/>
      <circle r="22" fill="#2a5763" stroke="#ffe69a" stroke-width="3.5" stroke-dasharray="8 5"/>
      <text y="5" text-anchor="middle" fill="#fff8d6" font-size="11" font-weight="900">NEXT→</text>
    </g>
    <g class="rpg-companion">${vis.companion}<g class="rpg-comp-shock" transform="translate(0 -26)" style="display:none"><rect x="-15" y="-14" width="30" height="20" rx="8" fill="#ffe69a" stroke="#4a2b3d" stroke-width="2"/><text y="1" text-anchor="middle" fill="#2b1b2d" font-size="13" font-weight="900">?!</text></g></g>
    <g class="rpg-hero"><g class="rpg-hero-flip">${vis.hero}</g><g class="rpg-dizzy" transform="translate(0 -34)" style="display:none"><ellipse rx="24" ry="8" fill="none" stroke="#ffe69a" stroke-width="1.5" stroke-dasharray="4 4" opacity=".75"/><text class="rpg-star-1" x="-22" y="4" text-anchor="middle" fill="#ffe69a" font-size="14">★</text><text class="rpg-star-2" x="22" y="4" text-anchor="middle" fill="#ffbe57" font-size="13">✦</text><text class="rpg-star-3" x="0" y="-6" text-anchor="middle" fill="#fff7d6" font-size="11">★</text></g></g>
    <g class="rpg-trap-fx" style="display:none"></g>
    <g class="rpg-pop" style="display:none"></g>
    <path d="M1 1h${RPG_W - 2}v${RPG_H - 2}H1Z" fill="none" stroke="#f8deb5" stroke-opacity=".45" stroke-width="2"/>
  </svg>`;

  const toast = document.createElement("div");
  toast.className = "rpg-comic-toast";
  toast.style.display = "none";
  arena.append(toast);

  const svg = arena.querySelector<SVGSVGElement>(".rpg-svg")!;
  const heroG = svg.querySelector<SVGGElement>(".rpg-hero")!;
  const heroFlipG = svg.querySelector<SVGGElement>(".rpg-hero-flip")!;
  const dizzyG = svg.querySelector<SVGGElement>(".rpg-dizzy")!;
  const dizzyStars = [
    dizzyG.querySelector<SVGTextElement>(".rpg-star-1")!,
    dizzyG.querySelector<SVGTextElement>(".rpg-star-2")!,
    dizzyG.querySelector<SVGTextElement>(".rpg-star-3")!
  ];
  const compG = svg.querySelector<SVGGElement>(".rpg-companion")!;
  const compShockG = svg.querySelector<SVGGElement>(".rpg-comp-shock")!;
  const trapFxG = svg.querySelector<SVGGElement>(".rpg-trap-fx")!;
  const waypointG = svg.querySelector<SVGGElement>(".rpg-waypoint")!;
  const orbsG = svg.querySelector<SVGGElement>(".rpg-orbs")!;
  const zonesG = svg.querySelector<SVGGElement>(".rpg-zones")!;
  const portalG = svg.querySelector<SVGGElement>(".rpg-portal")!;
  const npcBadgeG = svg.querySelector<SVGGElement>(".rpg-npc-badge")!;
  const popG = svg.querySelector<SVGGElement>(".rpg-pop")!;

  const controls = document.createElement("div");
  controls.className = "rpg-controls";

  const stick = document.createElement("div");
  stick.className = "rpg-stick";
  stick.setAttribute("aria-label", "Move hero joystick");
  const knob = document.createElement("div");
  knob.className = "rpg-knob";
  stick.append(knob);

  const actionDock = document.createElement("div");
  actionDock.className = "rpg-action-dock";
  const targetInfo = document.createElement("div");
  targetInfo.className = "rpg-target-info";
  const listenRow = document.createElement("div");
  listenRow.className = "rpg-listen-row";
  const listenBtns = state.zones.map((z, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "secondary rpg-listen-btn";
    b.textContent = "🔊 Portal " + (i + 1);
    b.onclick = () => cb.onSpeak(z.label);
    return b;
  });
  listenRow.append(...listenBtns);
  actionDock.append(targetInfo, listenRow);
  controls.append(stick, actionDock);

  const tip = document.createElement("p");
  tip.className = "rpg-tip";
  tip.textContent = "Just move! Tap/click anywhere, drag joystick, or use WASD / Arrows — reaching Scout or a portal triggers automatically.";

  wrap.append(hud, arena, controls, tip);

  const keys = new Set<string>();
  let joy = {dx: 0, dy: 0};
  let stickPointer: number | null = null;
  let lastNearKey = "";
  let lastToastKey = "";
  let rafId = 0;
  let lastTs = 0;
  let destroyed = false;

  function renderOrbs() {
    orbsG.innerHTML = state.stardust.map(o => o.collected ? "" :
      `<g class="rpg-orb" transform="translate(${o.x} ${o.y})">
        <circle r="17" fill="#ffe496" opacity=".22"/>
        <circle r="10" fill="#ffcf6b" stroke="#fff7d6" stroke-width="2"/>
        <text y="4" text-anchor="middle" fill="#231c34" font-size="10" font-weight="900">✦</text>
      </g>`
    ).join("");
  }

  function renderZones(near: RpgNear) {
    zonesG.innerHTML = state.zones.map((z, i) =>
      zoneSvg(z, i, state.clueUnlocked, near?.kind === "zone" && near.zone.id === z.id, cb.showPinyin)
    ).join("");
  }

  function updateHudAndDock(near: RpgNear) {
    shieldEl.textContent = "🛡️".repeat(state.shields) + "▫️".repeat(3 - state.shields);
    const got = state.stardust.filter(o => o.collected).length;
    orbEl.textContent = "✦ " + got + "/" + state.stardust.length + " Words";
    objectiveEl.textContent = state.solved
      ? "✨ Portal open! Fly into NEXT→"
      : state.clueUnlocked
        ? "🎯 Fly into the matching Chinese portal!"
        : "📜 Fly to Scout to unlock Chinese clue";

    npcBadgeG.style.display = state.clueUnlocked ? "none" : "";
    portalG.style.display = state.portalOpen ? "" : "none";
    listenRow.style.display = state.clueUnlocked ? "" : "none";

    if (near?.kind === "portal") {
      targetInfo.textContent = "✨ Flying into the next chapter portal!";
    } else if (near?.kind === "npc") {
      targetInfo.textContent = state.clueUnlocked ? "📜 Scout: Read the Chinese clue right below the map!" : "📜 Approaching Scout…";
    } else if (near?.kind === "zone") {
      if (!state.clueUnlocked) {
        targetInfo.textContent = "🔒 Sealed! Fly to the Scout (📜) first to read the Chinese clue.";
      } else {
        const z = near.zone;
        const zh = plainZh(z.label);
        const py = cb.showPinyin ? " (" + plainPy(z.label) + ")" : "";
        const en = cb.showEnglish ? " — " + z.meaning : "";
        targetInfo.textContent = zh + py + en;
      }
    } else {
      targetInfo.textContent = state.clueUnlocked
        ? "Read the Chinese clue below, then fly straight into portal 1, 2, or 3!"
        : "Fly into the glowing Scout (📜) to unlock the Chinese clue.";
    }
  }

  function dispatchResult(res: RpgActionResult) {
    if (res.kind === "none") return;
    if (res.kind === "clue") {
      cb.onUnlockClue();
    } else if (res.kind === "locked") {
      cb.onLockedAttempt();
    } else if (res.kind === "correct") {
      cb.onZoneAction(res.zone, "correct");
    } else if (res.kind === "wrong") {
      cb.onZoneAction(res.zone, "wrong");
    } else if (res.kind === "portal") {
      cb.onEnterPortal();
    }
    const nextNear = nearestInteractable(state);
    renderZones(nextNear);
    updateHudAndDock(nextNear);
  }

  function toSvgPoint(clientX: number, clientY: number): RpgPoint {
    const rect = svg.getBoundingClientRect();
    return {
      x: clamp(((clientX - rect.left) / Math.max(1, rect.width)) * RPG_W, 38, RPG_W - 38),
      y: clamp(((clientY - rect.top) / Math.max(1, rect.height)) * RPG_H, 46, RPG_H - 36)
    };
  }

  svg.addEventListener("pointerdown", e => {
    state.target = toSvgPoint(e.clientX, e.clientY);
  });

  function updateStick(clientX: number, clientY: number) {
    const rect = stick.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width * 0.36;
    const dx = clientX - cx;
    const dy = clientY - cy;
    const d = Math.hypot(dx, dy);
    const clamped = Math.min(d, maxR);
    const angle = Math.atan2(dy, dx);
    const kx = d > 2 ? Math.cos(angle) * clamped : 0;
    const ky = d > 2 ? Math.sin(angle) * clamped : 0;
    knob.style.transform = `translate(${kx.toFixed(1)}px, ${ky.toFixed(1)}px)`;
    joy = d > 4 ? {dx: kx / maxR, dy: ky / maxR} : {dx: 0, dy: 0};
  }

  stick.addEventListener("pointerdown", e => {
    stickPointer = e.pointerId;
    stick.setPointerCapture(e.pointerId);
    updateStick(e.clientX, e.clientY);
  });
  stick.addEventListener("pointermove", e => {
    if (e.pointerId === stickPointer) updateStick(e.clientX, e.clientY);
  });
  const resetStick = (e: PointerEvent) => {
    if (e.pointerId !== stickPointer) return;
    stickPointer = null;
    joy = {dx: 0, dy: 0};
    knob.style.transform = "translate(0px, 0px)";
  };
  stick.addEventListener("pointerup", resetStick);
  stick.addEventListener("pointercancel", resetStick);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.target instanceof HTMLElement && ["INPUT", "SELECT", "TEXTAREA"].includes(e.target.tagName)) return;
    const k = e.key.toLowerCase();
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(k)) {
      keys.add(k);
      if (k.startsWith("arrow")) e.preventDefault();
    } else if (k === " " || k === "enter") {
      if (nearestInteractable(state)?.kind === "npc" && state.clueUnlocked) {
        e.preventDefault();
        cb.onSpeakClue();
      }
    }
  };
  const onKeyUp = (e: KeyboardEvent) => keys.delete(e.key.toLowerCase());
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);

  function frame(ts: number) {
    const dt = lastTs ? (ts - lastTs) / 1000 : 0.016;
    lastTs = ts;
    let dx = joy.dx;
    let dy = joy.dy;
    if (keys.has("arrowleft") || keys.has("a")) dx -= 1;
    if (keys.has("arrowright") || keys.has("d")) dx += 1;
    if (keys.has("arrowup") || keys.has("w")) dy -= 1;
    if (keys.has("arrowdown") || keys.has("s")) dy += 1;

    const {collectedWord, near} = stepRpg(state, dt, {dx, dy});

    const auto = autoTriggerRpg(state);
    if (auto.kind !== "none") {
      dispatchResult(auto);
      if (destroyed) return;
    }

    if (collectedWord) {
      renderOrbs();
      updateHudAndDock(near);
    }

    const nearKey = !near ? "none" : near.kind === "zone" ? "z:" + near.zone.id + ":" + state.clueUnlocked + ":" + state.solved : near.kind + ":" + state.clueUnlocked;
    if (nearKey !== lastNearKey) {
      lastNearKey = nearKey;
      renderZones(near);
      updateHudAndDock(near);
    }

    const bob = Math.sin(state.time * 5.2) * 3.5;
    const dazed = state.bounceTimer > 0;
    const wobble = dazed ? Math.sin(state.time * 34) * 10 * Math.min(1, state.bounceTimer) : 0;
    const tilt = dazed ? Math.sin(state.time * 24) * 22 * Math.min(1, state.bounceTimer) : 0;
    const hop = dazed ? -Math.abs(Math.sin(state.time * 16)) * 18 * Math.min(1, state.bounceTimer) : 0;
    heroG.setAttribute("transform", `translate(${(state.hero.x + wobble).toFixed(1)} ${(state.hero.y + bob + hop).toFixed(1)})`);
    heroFlipG.setAttribute("transform", `rotate(${tilt.toFixed(1)}) scale(${state.hero.facing} 1)`);
    dizzyG.style.display = dazed ? "" : "none";
    if (dazed) {
      const a = state.time * 9;
      dizzyStars.forEach((star, i) => {
        const angle = a + i * 2.1;
        star.setAttribute("x", (Math.cos(angle) * 24).toFixed(1));
        star.setAttribute("y", (Math.sin(angle) * 7).toFixed(1));
      });
    }

    const compJump = dazed ? -Math.abs(Math.sin(state.time * 18)) * 14 : 0;
    compG.setAttribute("transform", `translate(${state.companion.x.toFixed(1)} ${(state.companion.y - bob * 0.8 + compJump).toFixed(1)})`);
    compShockG.style.display = dazed ? "" : "none";
    arena.classList.toggle("is-shaking", state.bounceTimer > 1.0);

    if (state.trapFx) {
      const elapsed = state.trapFx.maxTtl - state.trapFx.ttl;
      const showBurst = elapsed < 1.35;
      trapFxG.style.display = showBurst ? "" : "none";
      if (showBurst) {
        trapFxG.setAttribute("transform", `translate(${state.trapFx.x.toFixed(1)} ${state.trapFx.y.toFixed(1)})`);
        trapFxG.innerHTML = trapBurstSvg(state.trapFx, elapsed);
      }
      const toastKey = state.trapFx.word + ":" + state.trapFx.text;
      if (toastKey !== lastToastKey) {
        lastToastKey = toastKey;
        toast.style.display = "";
        toast.innerHTML = `<span class="comic-tag">💥 ${escapeXml(state.trapFx.word)}</span><span class="comic-text">${escapeXml(state.trapFx.text)}</span><button type="button" class="comic-close" aria-label="Dismiss">✕</button>`;
        const closeBtn = toast.querySelector<HTMLButtonElement>(".comic-close");
        if (closeBtn) closeBtn.onclick = () => { state.trapFx = null; toast.style.display = "none"; lastToastKey = ""; };
      }
    } else {
      trapFxG.style.display = "none";
      if (lastToastKey) { toast.style.display = "none"; lastToastKey = ""; }
    }

    if (state.target) {
      waypointG.style.display = "";
      waypointG.setAttribute("transform", `translate(${state.target.x.toFixed(1)} ${state.target.y.toFixed(1)})`);
    } else {
      waypointG.style.display = "none";
    }

    if (state.popWord) {
      popG.style.display = "";
      popG.setAttribute("transform", `translate(${state.popWord.x.toFixed(1)} ${state.popWord.y.toFixed(1)})`);
      popG.innerHTML = `<rect x="-52" y="-22" width="104" height="32" rx="9" fill="#182742" stroke="#ffe69a" stroke-width="2"/><text y="-7" text-anchor="middle" fill="#ffe69a" font-size="13" font-weight="900">+ ${escapeXml(state.popWord.zh)}</text><text y="6" text-anchor="middle" fill="#b9d8fa" font-size="9.5">${escapeXml(state.popWord.py)}</text>`;
    } else {
      popG.style.display = "none";
    }

    if (!destroyed) rafId = requestAnimationFrame(frame);
  }

  renderOrbs();
  const initialNear = nearestInteractable(state);
  renderZones(initialNear);
  updateHudAndDock(initialNear);
  rafId = requestAnimationFrame(frame);

  return {
    element: wrap,
    destroy() {
      destroyed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    }
  };
}
