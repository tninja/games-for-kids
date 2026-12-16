import { COVER, ENEMY_ATTACKS, HEIGHT, HEROES, RADIUS, WIDTH, hero, type HeroId, type HeroSpec, type Point, type Rect } from "../../pokemon_fight/ts/data";
import { blocked, circleRect, clamp, distance, move, navigate, segmentDistance, segmentRect, unit, walkable } from "../../pokemon_fight/ts/physics";
import { BUDDY_ATTACK_PRIORITY, UPGRADES, comboFor, type Combo, type Upgrade } from "../../pokemon_fight/ts/upgrades";
import { STAGES, stage as stageDefinition, type Stage, type StageId } from "../../pokemon_fight/ts/stages";
import { CRYSTAL_BURST_RADIUS, CRYSTAL_POWER_NAMES, CRYSTAL_POWER_SECONDS, QUARRY_PILLARS, type CrystalPillar } from "../../pokemon_fight/ts/crystals";
import { FIREFLY_HOMES, FIREFLY_REST_SECONDS, MOON_LANTERNS, MOONLIGHT_RADIUS, MOONLIGHT_SECONDS, type FireflySwarm, type MoonLantern } from "../../pokemon_fight/ts/woodland";
import { difficulty, type Difficulty } from "../../pokemon_fight/ts/difficulty";
import { Evolution, FORMS } from "../../pokemon_fight/ts/evolution";
import { SPECIAL_SECONDS, type SpecialCast } from "../../pokemon_fight/ts/specials";
import type { Actor, ComboField, Effect, ElementKind, Enemy, FlameZone, GameEvent, GoalNode, Hazard, Impact, Options, Phase, Pickup, Shot, ShotKind } from "../../pokemon_fight/ts/game";

export type { Actor, ComboField, Effect, ElementKind, Enemy, FlameZone, GameEvent, GoalNode, Hazard, Impact, Options, Phase, Pickup, Shot, ShotKind };

// Curated MVP stages: Meadow Camp, Moonlit Woods, and Crystal Quarry.
export const FPS_STAGE_IDS: readonly StageId[] = [0, 1, 2];
export const FPS_STAGES: readonly Stage[] = FPS_STAGE_IDS.map(id => STAGES[id]);

export const AIM_ASSIST_CONE = 0.27; // ~15.5 deg half-angle for kid-friendly soft aim lock
export const AIM_ASSIST_RANGE_MULT = 1.45;
export const DEFAULT_YAW = -Math.PI / 2; // Facing North toward the top of the arena

export interface FpsInput {
  forward: number;   // -1 (back) to +1 (forward)
  strafe: number;    // -1 (left) to +1 (right)
  turnDelta: number; // Radians to rotate yaw (+ turns right, - turns left)
  fire: boolean;     // Manual attack trigger
  special: boolean;  // Optional manual special trigger
}

export interface EdgeWarnings {
  left: number;      // 0..1 intensity for danger to player's left
  right: number;     // 0..1 intensity for danger to player's right
  back: number;      // 0..1 intensity for danger behind player
  underfoot: number; // 0..1 intensity when player stands inside an active/warning ground hazard
}

interface Contact {
  kind?: ShotKind;
  source?: number;
  ongoing?: boolean;
}
const hauntTick: Contact = { kind: "ghost", ongoing: true };

interface Burst {
  actor: Actor;
  delay: number;
  kind: ShotKind;
  target: Enemy | null;
  aim: number;
  power: number;
}

export function normalizeAngle(angle: number): number {
  return Math.atan2(Math.sin(angle), Math.cos(angle));
}

export class FpsArenaGame {
  readonly options: Options;
  readonly level: Stage;
  readonly challenge: Difficulty;
  readonly obstacles: Rect[];
  phase: Phase;
  player: Actor;
  buddy: Actor | null;
  enemies: Enemy[] = [];
  shots: Shot[] = [];
  pickups: Pickup[] = [];
  effects: Effect[] = [];
  hazards: Hazard[] = [];
  flames: FlameZone[] = [];
  upgradeChoices: Upgrade[] = [];
  upgradesTaken: string[] = [];
  buddyUpgrades: string[] = [];
  lastBuddyUpgrade: Upgrade | undefined;
  goalNodes: GoalNode[];
  crystals: CrystalPillar[] = [];
  fireflies: FireflySwarm[] = [];
  lanterns: MoonLantern[] = [];
  comboFields: ComboField[] = [];
  specialCasts: SpecialCast[] = [];
  moonlightsLit = 0;
  private fireflyIntroduced = false;
  objectiveRewarded = false;
  upgradeRound = 0;
  bossEnraged = false;
  events: GameEvent[] = [];
  readonly evolution = new Evolution();
  private starHint = false;
  readonly impacts: Impact[] = [];
  elapsed = 0;
  practiceTime = 0;
  traveled = 0;
  hits = 0;
  shotsFired = 0;
  defeated = 0;
  targetId: number | null = null;
  bossArrived = false;
  rescueUsed = false;
  announcement = "Look around and fire!";
  announcementTime = 4;

  // First-person specific state
  yaw = DEFAULT_YAW;
  recoil = 0;
  walkBob = 0;
  hurtFlash = 0;
  hitMarker = 0;
  aimTargetId: number | null = null;
  aimAssistAngle = DEFAULT_YAW;

  private spawnTimer = 1;
  private supplyTimer = 18;
  private serial = 0;
  private randomState: number;
  private beforePause: "practice" | "playing" = "playing";
  private targetOwner = new Map<number, number>();
  private bursts: Burst[] = [];
  private introducedCharger = false;
  private introducedGuard = false;

  constructor(options: Options) {
    this.level = stageDefinition(options.stage);
    this.obstacles = (options.practice ? COVER : this.level.cover).map(rect => ({ ...rect }));
    this.challenge = difficulty(options.difficulty);
    this.options = { ...options, difficulty: this.challenge.id, stage: this.level.id };
    this.supplyTimer = this.challenge.supplyInterval - 4;
    this.randomState = options.seed ?? Math.floor(Math.random() * 2147483646) + 1;
    this.player = this.makeActor(options.character, 500, 485);
    this.player.aim = this.yaw;
    this.buddy = options.buddy ? this.makeActor(options.buddy, 575, 485) : null;
    this.goalNodes = this.level.goal.points.map((point, index) => ({
      ...point, id: ++this.serial, progress: 0, done: false, art: index % 2 ? "greninja" : "spewpa"
    }));
    this.phase = options.practice ? "practice" : "playing";
    if (options.practice) {
      this.enemies.push(this.makeEnemy("dummy", 500, 315));
      this.announce("Aim at the practice card and fire!");
    } else {
      this.setupCrystals();
      this.setupWoodland();
      this.announce(this.level.name + " - first-person adventure begins!");
    }
    this.refreshAimAssist();
  }

  walkable(point: Point, radius: number): boolean { return walkable(point, radius, this.obstacles); }
  move(point: Point, dx: number, dy: number, radius: number): void { move(point, dx, dy, radius, this.obstacles); }
  blocked(a: Point, b: Point, padding = 3): boolean { return blocked(a, b, padding, this.obstacles); }
  navigate(point: Point, goal: Point, radius: number): Point { return navigate(point, goal, radius, this.obstacles); }

  get objectiveProgress(): number {
    return Math.min(
      this.level.goal.count,
      this.level.goal.kind === "defeat" ? this.defeated : this.goalNodes.filter(node => node.done).length
    );
  }
  get objectiveComplete(): boolean { return this.objectiveProgress >= this.level.goal.count; }
  get crystalsBroken(): number { return this.crystals.filter(pillar => pillar.broken).length; }
  get aimTarget(): Enemy | undefined {
    return this.enemies.find(enemy => enemy.id === this.aimTargetId && enemy.hp > 0);
  }
  get boss(): Enemy | undefined { return this.enemies.find(enemy => enemy.kind === "boss" && enemy.hp > 0); }
  get featuredSpecial(): SpecialCast | undefined {
    return [...this.specialCasts].reverse().find(cast => !cast.companion) ?? this.specialCasts[this.specialCasts.length - 1];
  }
  get stage(): string {
    if (this.phase === "practice" || (this.phase === "paused" && this.beforePause === "practice")) return "PRACTICE";
    return this.bossArrived ? (this.bossEnraged ? "BOSS: PHASE 2" : "BOSS BATTLE") : this.elapsed < 45 ? "ROUND 1" : "ROUND 2";
  }

  crystalPrimed(pillar: CrystalPillar): boolean {
    if (pillar.broken) return false;
    return this.hazards.some(hazard => !hazard.fired && (hazard.kind === "circle" ? circleRect(hazard, hazard.radius, pillar.rect) : segmentRect(hazard, hazard.end, pillar.rect, hazard.radius))) ||
      this.enemies.some(enemy => enemy.hp > 0 && (enemy.windup ?? 0) > 0 && enemy.dashDirection &&
        segmentRect(enemy, { x: enemy.x + enemy.dashDirection.x * 229, y: enemy.y + enemy.dashDirection.y * 229 }, pillar.rect, enemy.radius));
  }
  get crystalFocus(): CrystalPillar | undefined {
    const active = this.crystals.filter(pillar => !pillar.broken);
    const marked = active.find(pillar => this.crystalPrimed(pillar));
    return marked ?? active.sort((a, b) => distance(this.player, a) - distance(this.player, b))[0];
  }

  private setupCrystals(): void {
    if (this.level.id !== 2) return;
    this.crystals = QUARRY_PILLARS.map(point => ({
      ...point, id: ++this.serial, broken: false,
      rect: { x: point.x - 18, y: point.y - 18, w: 36, h: 36 }
    }));
    this.obstacles.push(...this.crystals.map(pillar => pillar.rect));
  }

  private shatterCrystal(pillar: CrystalPillar): void {
    if (pillar.broken || this.terminal()) return;
    this.evolution.trick(this.elapsed);
    pillar.broken = true;
    const index = this.obstacles.indexOf(pillar.rect);
    if (index >= 0) this.obstacles.splice(index, 1);
    this.pickups.push({ x: pillar.x, y: pillar.y, id: ++this.serial, kind: "crystal", life: 25 });
    this.effect(pillar, "#9beaff", CRYSTAL_BURST_RADIUS, "ring");
    this.emit("crystal");
    this.announce("Crystal trick! Grab the glowing power orb!");
    this.shots = this.shots.filter(shot => shot.ally || distance(shot, pillar) > CRYSTAL_BURST_RADIUS);
    for (const enemy of this.enemies) {
      if (enemy.hp <= 0 || distance(enemy, pillar) > CRYSTAL_BURST_RADIUS + enemy.radius) continue;
      enemy.stun = Math.max(enemy.stun ?? 0, enemy.kind === "boss" ? 1.8 : 3);
      enemy.dash = 0;
      enemy.windup = 0;
      this.breakGuard(enemy, Math.max(enemy.guardBroken ?? 0, 3));
      enemy.timer = Math.max(enemy.timer, enemy.stun + 1);
      this.hitEnemy(enemy, 45, pillar, true, { kind: "psychic" });
      if (this.terminal()) return;
    }
  }

  comboForActor(actor: Actor): Combo | undefined {
    const upgrades = actor === this.player ? this.upgradesTaken : actor === this.buddy ? this.buddyUpgrades : [];
    return comboFor(actor.art as HeroId, upgrades);
  }

  spiritPositions(actor: Actor): Point[] {
    const phantom = actor === this.player && actor.art === "duskull" && this.evolution.active > 0;
    if (actor.hp <= 0 || (!phantom && this.comboForActor(actor)?.id !== "ghost-orbit")) return [];
    const count = phantom ? 5 : 3;
    return Array.from({ length: count }, (_, index) => {
      const angle = this.elapsed * 2.4 + actor.id * 0.2 + (index * Math.PI * 2) / count;
      return { x: actor.x + Math.cos(angle) * 66, y: actor.y + Math.sin(angle) * 66 };
    });
  }

  private updateGuardians(dt: number): void {
    for (const actor of [this.player, ...(this.buddy ? [this.buddy] : [])]) {
      const spirits = this.spiritPositions(actor);
      if (!spirits.length) continue;
      for (const shot of this.shots) {
        if (shot.ally || shot.life <= 0) continue;
        const next = { x: shot.x + shot.vx * dt, y: shot.y + shot.vy * dt };
        const blocker = spirits.find(spirit => segmentDistance(spirit, shot, next) < 16 + shot.radius);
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
        if (enemy.hp <= 0 || !spirits.some(spirit => distance(enemy, spirit) < enemy.radius + 20)) continue;
        enemy.haunt = Math.max(enemy.haunt ?? 0, 2.4);
        enemy.hauntDps = Math.max(enemy.hauntDps ?? 0, 3 * power);
        enemy.hauntSlow = Math.min(enemy.hauntSlow ?? 1, 0.5);
        this.hitEnemy(enemy, 7 * power, actor, true, { kind: "ghost", source: actor.id });
        if (this.terminal()) return;
      }
    }
    this.shots = this.shots.filter(shot => shot.life > 0);
  }

  private setupWoodland(): void {
    if (this.level.id !== 1) return;
    this.fireflies = FIREFLY_HOMES.map(home => ({ ...home, home: { ...home }, id: ++this.serial, following: false, rest: 0 }));
    this.lanterns = MOON_LANTERNS.map(point => ({ ...point, id: ++this.serial, charge: 0, light: 0, tick: 0 }));
  }

  private updateWoodland(dt: number): void {
    for (const lantern of this.lanterns) lantern.light = Math.max(0, lantern.light - dt);
    for (const swarm of this.fireflies) {
      if (swarm.rest > 0) { swarm.rest = Math.max(0, swarm.rest - dt); continue; }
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
      const lantern = this.lanterns.find(item => item.light <= 0 && distance(swarm, item) < 58);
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
        this.evolution.trick(this.elapsed);
        this.moonlightsLit++;
        this.effect(lantern, "#c6e9ff", MOONLIGHT_RADIUS, "ring");
        this.emit("moonlight");
        this.announce("Moonlight! Lead challengers into the glow.");
      }
    }
  }

  private updateMoonlight(dt: number): void {
    const lit = this.lanterns.filter(lantern => lantern.light > 0);
    if (!lit.length) return;
    this.shots = this.shots.filter(shot => shot.ally || !lit.some(lantern =>
      segmentDistance(lantern, shot, { x: shot.x + shot.vx * dt, y: shot.y + shot.vy * dt }) < MOONLIGHT_RADIUS + shot.radius));
    for (const lantern of lit) {
      lantern.tick -= dt;
      if (lantern.tick > 0) continue;
      lantern.tick += 0.6;
      for (const enemy of this.enemies) {
        if (enemy.hp <= 0 || distance(enemy, lantern) > MOONLIGHT_RADIUS + enemy.radius) continue;
        this.hitEnemy(enemy, 6, lantern, true, { kind: "psychic", ongoing: true });
        if (this.terminal()) return;
      }
    }
  }

  private leaveComboField(shot: Shot, enemy: Enemy): void {
    const owner = this.actorById(shot.source);
    if (!owner || owner.hp <= 0) return;
    const kind = this.comboForActor(owner)?.id;
    if (kind !== "meteor-echo" && kind !== "bubble-web") return;
    if (kind === "meteor-echo" ? shot.kind !== "meteor" : shot.kind !== "bubble") return;
    const nearby = this.comboFields.find(field => field.kind === kind && field.source === owner.id && distance(field, enemy) < 50);
    if (nearby) { if (kind === "bubble-web") nearby.life = nearby.duration; return; }
    const duration = kind === "meteor-echo" ? 0.65 : 3;
    const owned = this.comboFields.filter(field => field.source === owner.id);
    if (owned.length >= 6) this.comboFields = this.comboFields.filter(field => field.id !== owned[0].id);
    this.comboFields.push({
      id: ++this.serial, x: enemy.x, y: enemy.y, kind, source: owner.id, power: owner === this.buddy ? 0.5 : 1,
      radius: 85, life: duration, duration, wait: kind === "meteor-echo" ? 0.45 : 0, tick: 0
    });
  }

  private updateComboFields(dt: number): void {
    for (const field of this.comboFields) {
      field.life -= dt;
      field.wait -= dt;
      field.tick -= dt;
      if (field.life <= 0 || field.wait > 0) continue;
      const echo = field.kind === "meteor-echo";
      for (const enemy of this.enemies) {
        if (enemy.hp <= 0 || distance(enemy, field) > field.radius + enemy.radius || this.blocked(field, enemy)) continue;
        if (echo) this.breakGuard(enemy, Math.max(enemy.guardBroken ?? 0, 3));
        else enemy.slow = Math.max(enemy.slow ?? 0, 0.6);
        if (echo || field.tick <= 0) {
          this.hitEnemy(enemy, (echo ? 14 : 3) * field.power, field, echo, {
            kind: echo ? "meteor" : "bubble", source: field.source, ongoing: !echo
          });
        }
        if (this.terminal()) return;
      }
      if (echo) { field.life = 0; this.effect(field, "#bacbff", field.radius, "ring"); }
      else if (field.tick <= 0) field.tick = 0.6;
    }
    this.comboFields = this.comboFields.filter(field => field.life > 0);
  }

  private random(): number {
    this.randomState = (Math.imul(this.randomState, 1664525) + 1013904223) | 0;
    return (this.randomState >>> 0) / 4294967296;
  }

  private makeActor(id: HeroId, x: number, y: number): Actor {
    const spec = hero(id);
    return { id: ++this.serial, art: id, x, y, hp: spec.hp, maxHp: spec.hp, radius: RADIUS, cooldown: 0, hurt: 0, shield: 0, energy: 25, revive: 0, crystalPower: 0 };
  }

  private makeEnemy(kind: Enemy["kind"], x: number, y: number): Enemy {
    const baseHp = kind === "boss" ? this.challenge.bossHp : kind === "guard" ? 42 : kind === "charger" ? 26 : kind === "shooter" ? 24 : kind === "dummy" ? 24 : 20;
    const hp = kind === "dummy" ? baseHp : Math.round(baseHp * this.level.strength * (kind === "boss" ? 1 : this.challenge.enemyHp));
    const art = kind === "boss" ? this.level.boss.art : kind === "dummy" ? "machoke" : this.level.enemyArt[kind] ?? (kind === "shooter" ? "spewpa" : "machoke");
    return {
      id: ++this.serial, art, kind, x, y, hp, maxHp: hp, radius: kind === "boss" ? 30 : 17,
      cooldown: 0, hurt: 0, shield: 0, energy: 0, revive: 0, timer: 1.5, turn: 0,
      facing: Math.atan2(this.player.y - y, this.player.x - x)
    };
  }

  private emit(event: GameEvent): void { if (this.events.length < 40) this.events.push(event); }
  private terminal(): boolean { return this.phase === "won" || this.phase === "lost"; }
  private announce(text: string): void { this.announcement = text; this.announcementTime = 4; }
  private effect(point: Point, color: string, radius = 65, kind: Effect["kind"] = "burst"): void {
    this.effects.push({ ...point, color, radius, kind, life: 0.65, duration: 0.65 });
    if (this.effects.length > 160) this.effects.shift();
  }

  pause(): void {
    if (this.phase === "practice" || this.phase === "playing") {
      this.beforePause = this.phase;
      this.phase = "paused";
    }
  }
  resume(): void { if (this.phase === "paused") this.phase = this.beforePause; }

  finishPractice(): void {
    if (this.phase !== "practice") return;
    this.phase = "playing";
    this.obstacles.splice(0, this.obstacles.length, ...this.level.cover.map(rect => ({ ...rect })));
    this.setupCrystals();
    this.setupWoodland();
    this.comboFields = [];
    this.specialCasts = [];
    this.impacts.length = 0;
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
    this.aimTargetId = null;
    this.targetOwner.clear();
    this.player.x = 500;
    this.player.y = 485;
    this.yaw = DEFAULT_YAW;
    this.player.aim = this.yaw;
    if (this.buddy) { this.buddy.x = 575; this.buddy.y = 485; }
    this.announce("Nice aim! Round 1 begins.");
  }

  // Compute soft aim-assist target inside the player's forward crosshair cone.
  refreshAimAssist(): void {
    const spec = hero(this.options.character);
    const maxRange = spec.range * AIM_ASSIST_RANGE_MULT;
    const ignoresCover = this.options.character === "duskull" || this.options.character === "darmanitan" || this.options.character === "espathra";
    let best: Enemy | null = null;
    let bestScore = Infinity;

    for (const enemy of this.enemies) {
      if (enemy.hp <= 0) continue;
      const dist = distance(this.player, enemy);
      if (dist > maxRange) continue;
      const bearing = Math.atan2(enemy.y - this.player.y, enemy.x - this.player.x);
      const delta = Math.abs(normalizeAngle(bearing - this.yaw));
      const angularRadius = Math.atan2(enemy.radius + 14, Math.max(20, dist));
      if (delta > AIM_ASSIST_CONE + angularRadius) continue;
      if (!ignoresCover && this.blocked(this.player, enemy, 5)) continue;
      const score = delta * 2.2 + (dist / maxRange) * 0.45;
      if (score < bestScore) {
        bestScore = score;
        best = enemy;
      }
    }

    this.aimTargetId = best?.id ?? null;
    this.targetId = this.aimTargetId;
    this.aimAssistAngle = best ? Math.atan2(best.y - this.player.y, best.x - this.player.x) : this.yaw;
  }

  // Directional danger readout for first-person HUD edge warning arcs.
  edgeWarnings(): EdgeWarnings {
    let left = 0;
    let right = 0;
    let back = 0;
    let underfoot = 0;

    const addBearing = (angle: number, strength: number): void => {
      const rel = normalizeAngle(angle - this.yaw);
      if (Math.abs(rel) < 0.65) return; // Already clearly inside forward FOV
      if (Math.abs(rel) >= 2.15) back = Math.max(back, strength);
      else if (rel < 0) left = Math.max(left, strength);
      else right = Math.max(right, strength);
    };

    for (const enemy of this.enemies) {
      if (enemy.hp <= 0 || enemy.kind === "dummy") continue;
      const d = distance(this.player, enemy);
      const charging = enemy.kind === "charger" && ((enemy.windup ?? 0) > 0 || (enemy.dash ?? 0) > 0);
      const radius = charging ? 340 : 210;
      if (d < radius) {
        const strength = clamp(1 - d / radius, 0.2, 1) * (charging ? 1 : 0.85);
        addBearing(Math.atan2(enemy.y - this.player.y, enemy.x - this.player.x), strength);
      }
    }

    for (const shot of this.shots) {
      if (shot.ally) continue;
      const d = distance(this.player, shot);
      if (d < 175) {
        addBearing(Math.atan2(shot.y - this.player.y, shot.x - this.player.x), clamp(1 - d / 175, 0.25, 0.95));
      }
    }

    for (const hazard of this.hazards) {
      const inside = hazard.kind === "circle"
        ? distance(this.player, hazard) < hazard.radius + this.player.radius + 12
        : segmentDistance(this.player, hazard, hazard.end) < hazard.radius + this.player.radius + 12;
      if (inside) {
        const urgency = hazard.fired ? 0.9 : clamp(1 - hazard.wait / Math.max(0.2, hazard.duration), 0.35, 1);
        underfoot = Math.max(underfoot, urgency);
      }
    }

    return { left, right, back, underfoot };
  }

  step(dt: number, input: Partial<FpsInput> = {}): void {
    if (this.phase !== "playing" && this.phase !== "practice") return;
    dt = clamp(dt, 0, 1 / 30);

    const turnDelta = clamp(input.turnDelta ?? 0, -0.6, 0.6);
    if (turnDelta !== 0) {
      this.yaw = normalizeAngle(this.yaw + turnDelta);
    }
    this.player.aim = this.yaw;

    if (this.evolution.intro > 0) {
      if (this.evolution.intro <= dt + 1e-8) this.finishEvolution();
      else this.evolution.intro -= dt;
      return;
    }

    const practice = this.phase === "practice";
    if (practice) this.practiceTime += dt;
    else this.elapsed += dt;

    if (!practice && !this.bossArrived && this.upgradeRound < 2 && this.elapsed >= [28, 58][this.upgradeRound]) {
      this.offerUpgrade();
      return;
    }

    this.announcementTime = Math.max(0, this.announcementTime - dt);
    this.recoil = Math.max(0, this.recoil - dt * 5.2);
    this.hurtFlash = Math.max(0, this.hurtFlash - dt * 2.8);
    this.hitMarker = Math.max(0, this.hitMarker - dt * 4.5);

    this.effects = this.effects.filter(effect => (effect.life -= dt) > 0);
    this.specialCasts = this.specialCasts.filter(cast => (cast.life -= dt) > 0);
    for (const actor of [this.player, ...(this.buddy ? [this.buddy] : []), ...this.enemies]) {
      actor.cooldown = Math.max(0, actor.cooldown - dt);
      actor.hurt = Math.max(0, actor.hurt - dt);
      actor.shield = Math.max(0, actor.shield - dt);
      actor.crystalPower = Math.max(0, (actor.crystalPower ?? 0) - dt);
      actor.slow = Math.max(0, (actor.slow ?? 0) - dt);
      actor.orbitCooldown = Math.max(0, (actor.orbitCooldown ?? 0) - dt);
      actor.tailwind = Math.max(0, (actor.tailwind ?? 0) - dt);
      actor.attackTime = Math.max(0, (actor.attackTime ?? 0) - dt);
    }

    // Transform first-person forward/strafe input into arena (dx, dy)
    const rawForward = clamp(input.forward ?? 0, -1, 1);
    const rawStrafe = clamp(input.strafe ?? 0, -1, 1);
    const mag = Math.hypot(rawForward, rawStrafe);
    const forward = mag > 1 ? rawForward / mag : rawForward;
    const strafe = mag > 1 ? rawStrafe / mag : rawStrafe;

    const dirX = forward * Math.cos(this.yaw) - strafe * Math.sin(this.yaw);
    const dirY = forward * Math.sin(this.yaw) + strafe * Math.cos(this.yaw);
    const old = { x: this.player.x, y: this.player.y };
    const speed = hero(this.options.character).speed
      * (this.evolution.active > 0 ? 1.1 : 1)
      * (this.has(this.player, "swift-feet") ? 1.15 : 1)
      * ((this.player.slow ?? 0) > 0 ? 0.65 : 1)
      * ((this.player.tailwind ?? 0) > 0 ? 1.3 : 1);
    this.move(this.player, dirX * speed * dt, dirY * speed * dt, RADIUS);
    const moved = distance(old, this.player);
    this.traveled += moved;
    if (moved > 0.2) this.walkBob += moved * 0.085;

    if (!practice) {
      this.updateObjective(dt);
      this.updateWoodland(dt);
      if (!this.terminal()) this.updateEvolution(dt);
    }
    if (this.terminal()) return;

    this.player.energy = Math.min(100, this.player.energy + dt * (this.has(this.player, "quick-charge") ? 8.4 : 6));
    this.updateHaunts(dt);
    if (this.terminal()) return;

    this.refreshAimAssist();
    this.playerAttack(Boolean(input.fire), Boolean(input.special));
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
    this.updateComboFields(dt);
    if (this.terminal()) return;
    this.updateGuardians(dt);
    if (this.terminal()) return;
    this.updateShots(dt);
    if (this.terminal()) return;
    this.updateFlames(dt);
    if (this.terminal()) return;
    this.collect(dt);
    this.refreshAimAssist();

    if (!practice && !this.terminal()) this.chargeEvolution();
    if (practice && this.traveled > 85 && this.hits > 0) this.finishPractice();
  }

  private playerAttack(firePressed: boolean, specialPressed: boolean): void {
    const actor = this.player;
    if (actor.hp <= 0) return;
    const spec = hero(this.options.character);
    const locked = this.aimTarget ?? null;

    // Special: fires manually on request when ready, or automatically when an enemy is locked/nearby.
    if (actor.energy >= 100) {
      const nearby = locked ?? this.enemies.find(enemy => enemy.hp > 0 && distance(actor, enemy) <= spec.range * 0.9);
      if (specialPressed || nearby) {
        this.special(actor, false, nearby ?? null, nearby ? Math.atan2(nearby.y - actor.y, nearby.x - actor.x) : this.yaw);
        if (this.terminal()) return;
      }
    }

    if (!firePressed || actor.cooldown > 0) return;
    const charged = (actor.crystalPower ?? 0) > 0;
    const evolved = this.evolution.active > 0;
    actor.cooldown = spec.interval * (charged ? 0.78 : evolved ? 0.85 : 1);
    actor.attackTime = 0.28;
    const aim = locked ? Math.atan2(locked.y - actor.y, locked.x - actor.x) : this.yaw;
    actor.aim = aim;
    this.recoil = 1;
    this.shotsFired++;

    const power = charged ? 1.3 : evolved ? 1.25 : 1;
    const kind: ShotKind = spec.attack;
    this.launch(actor, locked, aim, kind, power);

    let extra = kind === "water" ? 2
      : this.has(actor, "steel-double") || this.has(actor, "ghost-twins") || this.has(actor, "fire-twins") || this.has(actor, "psy-twins") || this.has(actor, "meteor-twins") ? 1 : 0;
    if (charged && kind === "metal") extra = 2;
    if (charged && kind === "fire") extra = Math.max(1, extra);
    if (charged && kind === "meteor") extra = 2;
    for (let i = 1; i <= extra; i++) {
      this.bursts.push({ actor, target: locked, aim, kind, power, delay: kind === "water" ? i * 0.1 : 0.2 });
    }
    this.emit(kind);
  }

  private evolutionTargets(): Enemy[] {
    const spec = hero(this.options.character);
    return this.enemies.filter(enemy => this.inRange(this.player, spec, enemy))
      .sort((a, b) => distance(this.player, a) - distance(this.player, b));
  }

  private chargeEvolution(): void {
    const evo = this.evolution;
    if (evo.used) return;
    if (evo.collect(this.elapsed, this.player, this.bossArrived && this.challenge.id === "relaxed",
      point => this.walkable(point, RADIUS) && !this.blocked(this.player, point, RADIUS))) {
      this.effect(this.player, "#fff29e", 42, "heal");
      this.emit("pickup");
    }
    if (this.elapsed >= 10 && !this.starHint && evo.energy < 100) {
      this.starHint = true;
      this.announce("Walk to rainbow stars for Super Evolution!");
    }
    if (evo.energy >= 100 && this.upgradesTaken.length === 2 && this.evolutionTargets().length) {
      evo.start();
      this.emit("evolve");
    }
  }

  finishEvolution(): void {
    const evo = this.evolution;
    if (this.phase !== "playing" || evo.intro <= 0) return;
    const player = this.player;
    const id = this.options.character;
    const targets = this.evolutionTargets();
    evo.unleash(id, player, targets.length ? targets : [player]);
    player.shield = Math.max(player.shield, 1);
    player.cooldown = 0;
    if (id === "araquanid" && this.buddy && this.buddy.hp > 0) this.buddy.shield = Math.max(this.buddy.shield, 4);
    if ((id === "duskull" || id === "greninja") && targets.length) {
      const water = id === "greninja";
      for (let i = 0; i < (water ? 1 : 5); i++) {
        const target = targets[i % targets.length];
        const aim = Math.atan2(target.y - player.y, target.x - player.x) + (water ? 0 : (i - 2) * 0.39);
        const speed = water ? 630 : 220;
        this.shots.push({
          x: player.x, y: player.y, id: ++this.serial, source: player.id, target: target.id,
          kind: water ? "water" : "ghost", ultimate: true, ally: true, damage: water ? 66 : 21,
          vx: speed * Math.cos(aim), vy: speed * Math.sin(aim), life: water ? 1.9 : 3, age: 0,
          radius: water ? 22 : 14, splash: 0, hits: [], color: hero(id).color,
          boomerang: water, returnAt: 0.59, pierce: 8
        });
      }
    }
    this.announce(FORMS[id].move + "!");
    this.emit("ultimate");
  }

  private updateEvolution(dt: number): void {
    const evo = this.evolution;
    if (evo.active <= 0) return;
    evo.active = Math.max(0, evo.active - dt);
    if (!evo.active) this.player.shield = Math.max(this.player.shield, 1);
    if (!evo.strikes.length) return;
    const id = this.options.character;
    const spec = hero(id);
    for (const strike of evo.strikes) {
      strike.wait -= dt;
      if (strike.wait > 0) continue;
      const final = strike === evo.strikes[evo.strikes.length - 1];
      this.effect(strike, spec.color, strike.radius, id === "darmanitan" ? "fire" : "ring");
      if (id === "darmanitan") this.makeFlame(strike, strike.radius, 4, this.player.id);
      if (id === "espathra") {
        for (const ally of [this.player, this.buddy]) {
          if (ally && ally.hp > 0) ally.hp = Math.min(ally.maxHp, ally.hp + 1);
        }
      }
      for (const enemy of this.enemies) {
        if (enemy.hp <= 0 || distance(enemy, strike) > strike.radius + enemy.radius || (id !== "espathra" && this.blocked(strike, enemy))) continue;
        const boss = enemy.kind === "boss";
        if (id === "steelix" || id === "metagross") this.breakGuard(enemy, Math.max(enemy.guardBroken ?? 0, 3));
        if (id === "espathra" || id === "salamence") enemy.stun = Math.max(enemy.stun ?? 0, boss ? 0.08 : 0.35);
        if (id === "araquanid") enemy.slow = Math.max(enemy.slow ?? 0, boss ? 0.35 : 1.4);
        this.hitEnemy(enemy, strike.damage, strike, true, { kind: spec.attack, source: this.player.id });
        if (this.terminal()) return;
        if (!boss && enemy.hp > 0 && (id === "steelix" || id === "salamence")) {
          const away = unit(enemy.x - strike.x, enemy.y - strike.y);
          const pull = clamp(distance(enemy, strike) - 65, 0, 46);
          const force = id === "steelix" ? 24 : final ? 100 : -pull;
          this.move(enemy, away.x * force, away.y * force, enemy.radius);
        }
      }
    }
    evo.strikes = evo.strikes.filter(strike => strike.wait > 0);
  }

  private has(actor: Actor, upgrade: string): boolean {
    return actor === this.player ? this.upgradesTaken.includes(upgrade) : actor === this.buddy && this.buddyUpgrades.includes(upgrade);
  }

  private offerUpgrade(): void {
    const available = UPGRADES.filter(item => !this.upgradesTaken.includes(item.id));
    const shuffle = (items: Upgrade[]): Upgrade[] => {
      for (let i = items.length - 1; i > 0; i--) {
        const swap = Math.floor(this.random() * (i + 1));
        [items[i], items[swap]] = [items[swap], items[i]];
      }
      return items;
    };
    const signature = shuffle(available.filter(item => item.hero === this.options.character)).slice(0, 2);
    const utility = shuffle(available.filter(item => !item.hero)).slice(0, 1);
    this.upgradeChoices = shuffle([...signature, ...utility]);
    this.upgradeRound++;
    this.levelUpBuddy();
    this.phase = "upgrade";
    this.emit("upgrade");
  }

  private levelUpBuddy(): void {
    if (!this.buddy) return;
    const priority = BUDDY_ATTACK_PRIORITY[this.buddy.art as HeroId];
    const id = priority.find(candidate => !this.buddyUpgrades.includes(candidate) && UPGRADES.some(item => item.id === candidate && item.category === "attack"));
    if (!id) return;
    this.lastBuddyUpgrade = UPGRADES.find(item => item.id === id);
    const before = this.comboForActor(this.buddy);
    this.buddyUpgrades.push(id);
    if (!before && this.comboForActor(this.buddy)) {
      this.effect(this.buddy, hero(this.buddy.art as HeroId).color, 100, "ring");
      this.emit("combo");
    }
  }

  private updateObjective(dt: number): void {
    if (this.level.goal.kind !== "defeat") {
      for (const node of this.goalNodes) {
        if (node.done) continue;
        const hold = this.level.goal.kind === "collect" ? 0 : this.level.goal.kind === "beacon" ? 2 : 1.2;
        if (distance(this.player, node) < (hold ? 56 : 38)) node.progress = hold ? Math.min(1, node.progress + dt / hold) : 1;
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
      this.evolution.gain(25);
      this.player.hp = Math.min(this.player.maxHp, this.player.hp + 2);
      this.player.energy = 100;
      this.announce("Bonus complete! Two hearts and a charged special.");
      this.effect(this.player, "#b8f2d2", 95, "heal");
      this.emit("objective");
    }
  }

  chooseUpgrade(id: string): boolean {
    if (this.phase !== "upgrade" || !this.upgradeChoices.some(item => item.id === id)) return false;
    const choice = this.upgradeChoices.find(item => item.id === id)!;
    const beforeCombo = this.comboForActor(this.player);
    this.upgradesTaken.push(id);
    this.evolution.gain(20);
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
    } else {
      this.announce(choice.name + "! Try your new power.");
    }
    return true;
  }

  private updateEncounters(dt: number): void {
    if (!this.bossArrived && this.elapsed >= 90) {
      this.bossArrived = true;
      this.enemies = [this.makeEnemy("boss", 500, 148)];
      this.flames = [];
      this.bursts = [];
      this.comboFields = [];
      this.shots = this.shots.filter(shot => shot.ally);
      this.targetOwner.clear();
      this.targetId = null;
      this.aimTargetId = null;
      this.announce(this.level.boss.name + " has arrived! Watch the glowing warnings.");
      this.emit("boss");
      this.pickups.push({ x: 500, y: 420, id: ++this.serial, life: 35, kind: "health" });
    }
    if (this.bossArrived) return;
    if (this.elapsed >= 45 && this.elapsed - dt < 45) this.announce("Round 2 - use stone cover and watch your radar!");
    this.spawnTimer -= dt;
    this.supplyTimer -= dt;
    if (this.supplyTimer <= 0) {
      this.supplyTimer = this.challenge.supplyInterval;
      this.pickups.push({ id: ++this.serial, x: 470 + this.random() * 60, y: 290 + this.random() * 55, kind: "health", life: 32 });
    }
    const max = this.challenge.enemyLimit;
    if (this.spawnTimer > 0 || this.enemies.length >= max) return;
    this.spawnTimer = this.challenge.spawnInterval;
    const sites = [{ x: 85, y: 100 }, { x: 500, y: 65 }, { x: 915, y: 110 }, { x: 85, y: 510 }, { x: 915, y: 510 }]
      .filter(point => distance(point, this.player) > 220);
    let point = sites[Math.floor(this.random() * sites.length)] ?? { x: 500, y: 65 };
    let kind: Enemy["kind"] = "chaser";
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
        this.announce("Crystal trick: lure a charger into a tall crystal pillar!");
      } else {
        this.announce("Orange stripe? Strafe aside for a charger!");
      }
    } else if (this.elapsed >= 45 && !this.introducedGuard && this.level.enemies.includes("guard")) {
      kind = "guard";
      this.introducedGuard = true;
      this.announce("A shielded guard! Circle around its side or break it.");
    } else if (this.elapsed >= 45) {
      kind = this.level.enemies[Math.floor(this.random() * this.level.enemies.length)];
    } else if (this.elapsed >= 15 && this.random() < 0.35) {
      kind = this.level.enemies[0];
    }
    const challenger = this.makeEnemy(kind, point.x, point.y);
    if (crystalGuide) {
      challenger.hp = challenger.maxHp = Math.max(challenger.hp, 120);
      challenger.crystalGuide = true;
    }
    this.enemies.push(challenger);
  }

  private inRange(actor: Actor, spec: HeroSpec, enemy: Enemy): boolean {
    return enemy.hp > 0 && distance(actor, enemy) <= spec.range &&
      (actor.art === "duskull" || actor.art === "darmanitan" || actor.art === "espathra" ||
        !this.blocked(actor, enemy, actor.art === "greninja" ? 9 : actor.art === "metagross" ? 14 : actor.art === "araquanid" ? 13 : actor.art === "salamence" ? 12 : 3));
  }

  private buddyAttack(actor: Actor): void {
    if (actor.hp <= 0) return;
    const spec = hero(actor.art as HeroId);
    const eligible = (enemy: Enemy): boolean => this.inRange(actor, spec, enemy);
    let target = this.enemies.find(enemy => enemy.id === this.targetOwner.get(actor.id) && eligible(enemy));
    if (!target) target = this.enemies.filter(eligible).sort((a, b) => distance(actor, a) - distance(actor, b))[0];
    if (!target) { this.targetOwner.delete(actor.id); return; }
    this.targetOwner.set(actor.id, target.id);
    const aim = Math.atan2(target.y - actor.y, target.x - actor.x);
    if (actor.energy >= 100) this.special(actor, true, target, aim);
    if (actor.cooldown > 0 || target.hp <= 0) return;
    const charged = (actor.crystalPower ?? 0) > 0;
    actor.cooldown = spec.interval * 1.3;
    actor.attackTime = 0.3;
    actor.aim = aim;
    const power = 0.5;
    const kind: ShotKind = spec.attack;
    this.launch(actor, target, aim, kind, power);
    let extra = kind === "water" ? 2
      : this.has(actor, "steel-double") || this.has(actor, "ghost-twins") || this.has(actor, "fire-twins") || this.has(actor, "psy-twins") || this.has(actor, "meteor-twins") ? 1 : 0;
    if (charged && kind === "metal") extra = 2;
    if (charged && kind === "fire") extra = Math.max(1, extra);
    if (charged && kind === "meteor") extra = 2;
    for (let i = 1; i <= extra; i++) {
      this.bursts.push({ actor, target, aim, kind, power, delay: kind === "water" ? i * 0.1 : 0.2 });
    }
  }

  private shotAngles(actor: Actor, kind: ShotKind, charged: boolean): number[] {
    if (kind === "bubble") return charged || this.has(actor, "bubble-fan") ? [-0.12, -0.06, 0, 0.06, 0.12] : [-0.1, 0, 0.1];
    if (kind === "gust") return charged || this.has(actor, "gust-fan") ? [-0.1, 0, 0.1] : [-0.065, 0.065];
    if (kind === "water" && (charged || this.has(actor, "water-fan"))) return [-0.24, 0, 0.24];
    if (kind === "ghost" && charged) return [-0.45, 0, 0.45];
    return [0];
  }

  private launch(actor: Actor, target: Enemy | null, aim: number, kind: ShotKind, power: number): void {
    const spec = hero(actor.art as HeroId);
    const charged = (actor.crystalPower ?? 0) > 0;
    const angles = this.shotAngles(actor, kind, charged);
    const rangeBoost = actor === this.player ? 1.25 : 1;

    for (const offset of angles) {
      const speed = kind === "bubble" ? 245 : kind === "meteor" ? 410 : kind === "ghost" ? 235 : kind === "water" ? 650 : kind === "gust" || kind === "psychic" ? 500 : 510;
      const angle = aim + offset + (kind === "ghost" ? 0.35 : 0);
      const shot: Shot = {
        id: ++this.serial, x: actor.x, y: actor.y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        life: kind === "ghost" ? 2.5 : (spec.range * rangeBoost) / speed + 0.14,
        damage: spec.damage * power, ally: true, color: spec.color,
        splash: 0, radius: kind === "ghost" ? 11 : 8, kind, charged, source: actor.id,
        target: target?.id, age: 0, from: { x: actor.x, y: actor.y }, hits: []
      };
      if (kind === "meteor") { shot.splash = charged ? 105 : this.has(actor, "meteor-burst") ? 85 : 50; shot.radius = 14; }
      if (kind === "bubble") shot.radius = 13;
      if (kind === "gust") { shot.pierce = this.has(actor, "gust-pierce") ? 4 : 2; shot.radius = 12; }
      if (kind === "psychic") { shot.splash = charged ? 115 : this.has(actor, "psy-wide") ? 100 : 65; shot.radius = 12; }
      if (kind === "metal") {
        shot.spread = this.comboForActor(actor)?.id === "steel-ring" ? Math.PI : charged ? 1.2 : this.has(actor, "steel-wide") ? 1 : 0.62;
        shot.life = (spec.range * rangeBoost) / speed;
      }
      if (kind === "ghost") shot.haunt = this.has(actor, "ghost-haunt") ? 5 : 3;
      if (kind === "water") {
        shot.pierce = this.has(actor, "water-pierce") ? 5 : 2;
        shot.boomerang = charged || this.has(actor, "water-return");
        shot.returnAt = shot.life;
        if (shot.boomerang) shot.life += 1.2;
      }
      if (kind === "fire") {
        shot.duration = 0.64;
        shot.life = 1;
        const lobPoint = target
          ? { x: target.x, y: target.y }
          : { x: clamp(actor.x + Math.cos(aim) * 235, 36, WIDTH - 36), y: clamp(actor.y + Math.sin(aim) * 235, 36, HEIGHT - 36) };
        shot.to = lobPoint;
        shot.splash = charged ? 125 : this.has(actor, "fire-big") ? 100 : 72;
      }
      this.shots.push(shot);
    }
  }

  private updateBursts(dt: number): void {
    const pending = this.bursts;
    this.bursts = [];
    for (const burst of pending) {
      burst.delay -= dt;
      if (burst.delay > 0) { this.bursts.push(burst); continue; }
      if (burst.actor.hp <= 0) continue;
      const target = burst.target && burst.target.hp > 0 ? burst.target : null;
      const aim = target ? Math.atan2(target.y - burst.actor.y, target.x - burst.actor.x) : (burst.actor === this.player ? this.yaw : burst.aim);
      this.launch(burst.actor, target, aim, burst.kind, burst.power);
    }
  }

  private special(actor: Actor, companion: boolean, target: Enemy | null, aim: number): void {
    const spec = hero(actor.art as HeroId);
    actor.energy = 0;
    const power = companion ? 0.5 : 1;
    const radius = actor.art === "steelix" ? 290 : actor.art === "darmanitan" ? 95 : actor.art === "duskull" ? 140 : actor.art === "espathra" ? 210 : actor.art === "salamence" ? 300 : 340;
    if (actor.art === "duskull") actor.shield = this.has(actor, "ghost-guard") ? 7 : 4.5;
    if (actor.art === "steelix") actor.shield = 1.2;
    if (actor.art === "metagross") actor.shield = 3;
    if (actor.art === "araquanid") actor.shield = this.has(actor, "bubble-guard") ? 5 : 3;
    if (actor.art === "salamence") actor.shield = this.has(actor, "gust-guard") ? 3.5 : 1.5;
    if (actor.art === "espathra") actor.hp = Math.min(actor.maxHp, actor.hp + (this.has(actor, "psy-mend") ? 3 : 2));
    const forwardSpot = { x: clamp(actor.x + Math.cos(aim) * 200, 40, WIDTH - 40), y: clamp(actor.y + Math.sin(aim) * 200, 40, HEIGHT - 40) };
    const targetPoint = target ? { x: target.x, y: target.y } : forwardSpot;
    const center = actor.art === "darmanitan" ? targetPoint : actor;
    this.specialCasts.push({
      x: center.x, y: center.y, hero: spec.id, source: actor.id, companion,
      origin: { x: actor.x, y: actor.y }, target: targetPoint, angle: aim,
      radius, life: SPECIAL_SECONDS, duration: SPECIAL_SECONDS
    });
    this.specialCasts = this.specialCasts.slice(-6);
    if (!companion) this.recoil = 1;

    if (actor.art === "greninja") {
      for (let i = -2; i <= 2; i++) {
        const angle = aim + i * 0.15;
        this.shots.push({
          id: ++this.serial, x: actor.x, y: actor.y, vx: Math.cos(angle) * 580, vy: Math.sin(angle) * 580,
          life: 0.78, damage: 25 * power, color: spec.color, ally: true, splash: 0, radius: 8,
          kind: "water", source: actor.id, hits: [], pierce: this.has(actor, "water-pierce") ? 5 : 2, age: 0
        });
      }
    } else {
      for (const enemy of this.enemies.slice()) {
        if (enemy.hp > 0 && distance(center, enemy) <= radius && (actor.art === "espathra" || !this.blocked(center, enemy))) {
          if (actor.art === "steelix") this.breakGuard(enemy, 3);
          if (actor.art === "metagross") this.breakGuard(enemy, 4);
          if (actor.art === "araquanid") enemy.slow = Math.max(enemy.slow ?? 0, this.has(actor, "bubble-sticky") ? 3 : 1.8);
          this.hitEnemy(enemy, 44 * power, center, true, { kind: spec.attack, source: actor.id });
          if (actor.art === "salamence" && enemy.hp > 0) {
            enemy.stun = Math.max(enemy.stun ?? 0, enemy.kind === "boss" ? 0.5 : 1.2);
            const away = unit(enemy.x - actor.x, enemy.y - actor.y);
            this.move(enemy, away.x * 55, away.y * 55, enemy.radius);
          }
        }
      }
    }
    if (actor.art === "darmanitan") this.makeFlame(center, this.has(actor, "fire-big") ? 125 : 95, 3 * power, actor.id);
    this.emit(`special-${spec.id}`);
    if (!companion) this.announce(spec.special + "!");
  }

  private updateBuddy(dt: number, practice: boolean): void {
    const buddy = this.buddy;
    if (!buddy) return;
    if (buddy.hp <= 0) {
      buddy.revive = distance(this.player, buddy) < 85 ? buddy.revive + dt : 0;
      if (buddy.revive >= 1.5) {
        this.evolution.gain(15);
        buddy.hp = Math.ceil(buddy.maxHp / 2);
        buddy.shield = 3;
        buddy.revive = 0;
        this.effect(buddy, "#a4f4d0", 70, "heal");
      }
      return;
    }
    buddy.energy = Math.min(100, buddy.energy + dt * 5);
    let goal: Point = { x: this.player.x + (this.player.x < 500 ? 65 : -65), y: this.player.y + 30 };
    const nearby = this.enemies.filter(enemy => enemy.hp > 0).sort((a, b) => distance(buddy, a) - distance(buddy, b))[0];
    if (nearby && distance(buddy, nearby) < 115) {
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
    if (!practice) this.buddyAttack(buddy);
  }

  private cardEnemyAttack(enemy: Enemy, target: Actor): boolean {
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
        this.addHazard({ x: target.x - direction.x, y: target.y - direction.y }, "line", 18, wait,
          { x: target.x + direction.x, y: target.y + direction.y }).payload = "meteor";
      }
    } else {
      const aim = Math.atan2(target.y - enemy.y, target.x - enemy.x);
      for (const offset of [-0.3, 0, 0.3]) {
        const speed = this.challenge.projectileSpeed * 0.8;
        this.shots.push({
          id: ++this.serial, x: enemy.x, y: enemy.y, vx: Math.cos(aim + offset) * speed, vy: Math.sin(aim + offset) * speed,
          life: 5, damage: 1, ally: false, color: "#72d9ee", splash: 0, radius: 12, kind: "bubble"
        });
      }
    }
    return true;
  }

  private updateEnemies(dt: number): void {
    for (const enemy of this.enemies) {
      if (enemy.hp <= 0) continue;
      const targets = [this.player, ...(this.buddy && this.buddy.hp > 0 ? [this.buddy] : [])];
      const target = targets.sort((a, b) => distance(enemy, a) - distance(enemy, b))[0];
      const moonlit = this.lanterns.some(lantern => lantern.light > 0 && distance(enemy, lantern) < MOONLIGHT_RADIUS + enemy.radius);
      const slow = ((enemy.haunt ?? 0) > 0 ? enemy.hauntSlow ?? 0.68 : 1)
        * ((enemy.slow ?? 0) > 0 ? (enemy.kind === "boss" ? 0.8 : 0.6) : 1)
        * (moonlit ? (enemy.kind === "boss" ? 0.75 : 0.55) : 1);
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
        if (enemy.timer <= 0 && !this.hazards.some(hazard => !hazard.fired)) {
          const wait = this.challenge.bossWarning + (this.bossEnraged ? 0.2 : 0);
          this.castBossPattern(enemy, wait);
          enemy.timer = wait + (this.challenge.bossRest - (this.bossEnraged ? 0.6 : 0));
        }
        if (!this.hazards.some(hazard => !hazard.fired) && distance(enemy, this.player) > 205) {
          const direction = this.navigate(enemy, this.player, enemy.radius);
          const speed = 48 * this.challenge.movement;
          this.move(enemy, direction.x * dt * speed * slow, direction.y * dt * speed * slow, enemy.radius);
        }
      } else if (enemy.kind === "chaser") {
        const direction = this.navigate(enemy, target, enemy.radius);
        const speed = this.challenge.chaserSpeed * slow;
        this.move(enemy, direction.x * dt * speed, direction.y * dt * speed, enemy.radius);
      } else if (enemy.kind === "charger") {
        if ((enemy.windup ?? 0) > 0) {
          enemy.windup = Math.max(0, enemy.windup! - dt);
          if (enemy.windup === 0) { enemy.dash = 0.52; enemy.timer = this.challenge.chargeRest; }
        } else if ((enemy.dash ?? 0) > 0) {
          enemy.dash = Math.max(0, enemy.dash! - dt);
          const before = { x: enemy.x, y: enemy.y };
          const dx = enemy.dashDirection!.x * 440 * slow * dt;
          const dy = enemy.dashDirection!.y * 440 * slow * dt;
          this.move(enemy, dx, dy, enemy.radius);
          const pillar = this.crystals.find(item => !item.broken && circleRect(enemy, enemy.radius + Math.hypot(dx, dy) + 1, item.rect) &&
            segmentRect(before, { x: before.x + dx, y: before.y + dy }, item.rect, enemy.radius));
          if (pillar) { this.shatterCrystal(pillar); continue; }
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
            id: ++this.serial, x: enemy.x, y: enemy.y,
            vx: Math.cos(angle) * this.challenge.projectileSpeed, vy: Math.sin(angle) * this.challenge.projectileSpeed,
            life: 7, damage: 1, ally: false, color: "#ff937d", splash: 0, radius: 9
          });
        }
      }
      for (const actor of targets) {
        if (distance(enemy, actor) < enemy.radius + actor.radius + 2) {
          this.hurtActor(actor, enemy.kind === "charger" && (enemy.dash ?? 0) > 0 ? 2 : 1);
        }
      }
    }
  }

  private castBossPattern(enemy: Enemy, wait: number): void {
    const direction = unit(this.player.x - enemy.x, this.player.y - enemy.y);
    const pattern = enemy.turn++ % (this.bossEnraged ? 3 : 2);
    const end = { x: enemy.x + direction.x * 470, y: enemy.y + direction.y * 470 };
    if (this.level.boss.style === "haunt") {
      this.addHazard(this.player, "circle", 85, wait).payload = "ghost";
      if (this.bossEnraged) this.addHazard({ x: clamp(this.player.x + 150, 100, 900), y: clamp(this.player.y - 90, 100, 520) }, "circle", 65, wait + 0.3).payload = "ghost";
    } else if (this.level.boss.style === "quake") {
      if (pattern === 1) this.addHazard(enemy, "circle", 165, wait);
      else {
        for (const offset of [-90, 90]) {
          this.addHazard({ x: clamp(this.player.x + offset, 70, 930), y: 48 }, "line", 32, wait, { x: clamp(this.player.x + offset, 70, 930), y: 572 });
        }
      }
      if (this.bossEnraged) this.addHazard(this.player, "circle", 70, wait + 0.25);
    } else if (this.bossEnraged && pattern === 1) {
      this.addHazard(this.player, "circle", 100, wait);
    } else {
      this.addHazard(enemy, pattern === 0 ? "line" : "circle", pattern === 0 ? 38 : 155, wait, end);
      if (this.bossEnraged && pattern === 0) {
        this.addHazard({ x: enemy.x + direction.y * 230, y: enemy.y - direction.x * 230 }, "line", 30, wait,
          { x: enemy.x - direction.y * 230, y: enemy.y + direction.x * 230 });
      }
    }
  }

  private addHazard(point: Point, kind: Hazard["kind"], radius: number, wait: number, end: Point = point): Hazard {
    const hazard: Hazard = { x: point.x, y: point.y, end: { ...end }, kind, radius, wait, duration: wait, fired: false, life: 0.5 };
    this.hazards.push(hazard);
    return hazard;
  }

  chargeEnd(enemy: Enemy): Point {
    const direction = enemy.dashDirection ?? { x: 0, y: 1 };
    let destination: Point = { x: enemy.x, y: enemy.y };
    for (let step = 1; step <= 28; step++) {
      const candidate = { x: enemy.x + direction.x * step * 8, y: enemy.y + direction.y * step * 8 };
      if (!this.walkable(candidate, enemy.radius)) break;
      destination = candidate;
    }
    return destination;
  }

  private updateHaunts(dt: number): void {
    for (const enemy of this.enemies) {
      enemy.guardBroken = Math.max(0, (enemy.guardBroken ?? 0) - dt);
      if ((enemy.haunt ?? 0) > 0 && enemy.hp > 0) {
        const damage = Math.min(dt, enemy.haunt!) * (enemy.hauntDps ?? 0);
        enemy.haunt = Math.max(0, enemy.haunt! - dt);
        this.hitEnemy(enemy, damage, undefined, true, hauntTick);
        if (this.terminal()) return;
      }
    }
  }

  private updateHazards(dt: number): void {
    for (const hazard of this.hazards) {
      if (!hazard.fired) {
        hazard.wait -= dt;
        if (hazard.wait <= 0) {
          hazard.fired = true;
          for (const actor of [this.player, ...(this.buddy ? [this.buddy] : [])]) {
            if (hazard.kind === "circle" ? distance(actor, hazard) < hazard.radius + actor.radius : segmentDistance(actor, hazard, hazard.end) < hazard.radius + actor.radius) {
              this.hurtActor(actor, hazard.payload === "acid" ? 1 : 2);
            }
          }
          if (this.terminal()) return;
          for (const pillar of this.crystals) {
            if (!pillar.broken && (hazard.kind === "circle" ? circleRect(hazard, hazard.radius, pillar.rect) : segmentRect(hazard, hazard.end, pillar.rect, hazard.radius))) {
              this.shatterCrystal(pillar);
            }
            if (this.terminal()) return;
          }
          this.effect(hazard.kind === "circle" ? hazard : hazard.end, "#ff937d", hazard.radius + 30, "ring");
          if (hazard.payload === "ghost") {
            const direction = Math.atan2(this.player.y - hazard.y, this.player.x - hazard.x);
            for (let i = 0; i < 3; i++) {
              const angle = direction + (i - 1) * 0.28;
              const speed = 130 * this.challenge.bossProjectileSpeed;
              this.shots.push({
                id: ++this.serial, x: hazard.x, y: hazard.y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
                life: 3.2, damage: 1, ally: false, color: "#ff94ac", splash: 0, radius: 8, kind: "ghost", age: 0
              });
            }
          }
        }
      } else {
        hazard.life -= dt;
        if (hazard.payload === "acid" && hazard.life > 0) {
          for (const actor of [this.player, ...(this.buddy ? [this.buddy] : [])]) {
            if (distance(actor, hazard) < hazard.radius + actor.radius) this.hurtActor(actor, 1);
          }
          if (this.terminal()) return;
        }
      }
    }
    this.hazards = this.hazards.filter(hazard => !hazard.fired || hazard.life > 0);
  }

  private actorById(id: number | undefined): Actor | undefined {
    return this.player.id === id ? this.player : this.buddy && this.buddy.id === id ? this.buddy : undefined;
  }

  private beginReturn(shot: Shot): void {
    shot.returning = true;
    shot.hits = [];
    const actor = this.actorById(shot.source);
    shot.pierce = shot.ultimate ? 8 : actor && this.has(actor, "water-pierce") ? 5 : 2;
  }

  private homeShot(shot: Shot, dt: number): void {
    if (shot.kind !== "ghost" && !(shot.kind === "bubble" && shot.ally)) return;
    const targets = shot.ally ? this.enemies : [this.player, ...(this.buddy ? [this.buddy] : [])];
    const target = targets.find(actor => actor.id === shot.target && actor.hp > 0) ??
      targets.filter(actor => actor.hp > 0 && distance(shot, actor) < 420).sort((a, b) => distance(shot, a) - distance(shot, b))[0];
    if (target) {
      shot.target = target.id;
      const aim = unit(target.x - shot.x, target.y - shot.y);
      const turn = Math.min(1, dt * (shot.kind === "bubble" ? 3 : 7));
      const speed = shot.kind === "bubble" ? 245 : shot.ally ? 235 : 130 * this.challenge.bossProjectileSpeed;
      const heading = unit(shot.vx * (1 - turn) + aim.x * speed * turn, shot.vy * (1 - turn) + aim.y * speed * turn);
      shot.vx = heading.x * speed;
      shot.vy = heading.y * speed;
    }
  }

  private updateShots(dt: number): void {
    for (const shot of this.shots) {
      const before = { x: shot.x, y: shot.y };
      shot.age = (shot.age ?? 0) + dt;
      shot.life -= dt;
      if (shot.kind === "metal") {
        const origin = shot.from!;
        const front = Math.hypot(shot.vx, shot.vy) * shot.age;
        const previous = Math.max(0, front - Math.hypot(shot.vx, shot.vy) * dt);
        const aim = Math.atan2(shot.vy, shot.vx);
        shot.x = origin.x + Math.cos(aim) * front;
        shot.y = origin.y + Math.sin(aim) * front;
        for (const enemy of this.enemies) {
          if (enemy.hp <= 0 || shot.hits!.includes(enemy.id)) continue;
          const gap = distance(origin, enemy);
          const angle = Math.atan2(enemy.y - origin.y, enemy.x - origin.x) - aim;
          const spread = (shot.spread ?? 0.62) + Math.asin(Math.min(1, enemy.radius / Math.max(1, gap)));
          if (gap > front + enemy.radius || gap < previous - enemy.radius || Math.cos(angle) < Math.cos(spread) || this.blocked(origin, enemy)) continue;
          shot.hits!.push(enemy.id);
          this.hitEnemy(enemy, shot.damage, origin, false, shot);
          if (enemy.hp > 0 && enemy.kind !== "boss") {
            const push = unit(enemy.x - origin.x, enemy.y - origin.y);
            this.move(enemy, push.x * 32, push.y * 32, enemy.radius);
          }
        }
        continue;
      }
      if (shot.kind === "fire") {
        const progress = Math.min(1, shot.age / shot.duration!);
        shot.x = shot.from!.x + (shot.to!.x - shot.from!.x) * progress;
        shot.y = shot.from!.y + (shot.to!.y - shot.from!.y) * progress;
        if (progress >= 1) {
          for (const enemy of this.enemies) {
            if (enemy.hp > 0 && distance(shot, enemy) < shot.splash + enemy.radius && !this.blocked(shot, enemy)) {
              this.hitEnemy(enemy, shot.damage, shot, true, shot);
            }
          }
          this.makeFlame(shot, shot.splash, shot.damage * 0.14, shot.source!);
          this.effect(shot, shot.color, shot.splash, "fire");
          shot.life = 0;
        }
        continue;
      }
      this.homeShot(shot, dt);
      if (shot.kind === "water" && shot.boomerang) {
        const edge = shot.ultimate && (shot.x + shot.vx * dt < 0 || shot.x + shot.vx * dt > WIDTH ||
          shot.y + shot.vy * dt < 0 || shot.y + shot.vy * dt > HEIGHT);
        if (!shot.returning && (edge || shot.age >= (shot.returnAt ?? 0.65))) this.beginReturn(shot);
        if (shot.returning) {
          const owner = this.actorById(shot.source);
          if (owner) {
            const heading = unit(owner.x - shot.x, owner.y - shot.y);
            shot.vx = heading.x * 650;
            shot.vy = heading.y * 650;
            if (distance(owner, shot) < 22) { shot.life = 0; continue; }
          }
        }
      }
      shot.x += shot.vx * dt;
      shot.y += shot.vy * dt;
      if (shot.kind !== "ghost" && shot.kind !== "psychic" && this.blocked(before, shot, shot.radius)) { shot.life = 0; continue; }
      if (shot.ally) {
        for (const enemy of this.enemies) {
          if (enemy.hp <= 0 || shot.hits?.includes(enemy.id) || segmentDistance(enemy, before, shot) > enemy.radius + shot.radius + 4) continue;
          const owner = this.actorById(shot.source);
          if (shot.kind === "meteor") this.breakGuard(enemy, Math.max(enemy.guardBroken ?? 0, owner && this.has(owner, "meteor-burst") ? 3 : 1.5));
          if (shot.kind === "bubble") enemy.slow = Math.max(enemy.slow ?? 0, owner && this.has(owner, "bubble-sticky") ? 3 : 1.8);
          this.leaveComboField(shot, enemy);
          this.hitEnemy(enemy, shot.damage, before, shot.kind === "ghost" || shot.kind === "psychic", shot);
          (shot.hits ??= []).push(enemy.id);
          if (shot.kind === "ghost" && enemy.hp > 0) {
            const stronger = owner && this.has(owner, "ghost-haunt");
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
              if (other !== enemy && other.hp > 0 && distance(other, enemy) < shot.splash && !this.blocked(enemy, other)) {
                this.hitEnemy(other, shot.damage * 0.55, enemy, false, shot);
              }
            }
            this.effect(enemy, shot.color, shot.splash);
          }
          if (shot.kind === "water" || shot.kind === "gust") {
            shot.pierce = (shot.pierce ?? 2) - 1;
            if (shot.pierce > 0) continue;
            if (shot.boomerang && !shot.returning) { this.beginReturn(shot); break; }
          }
          shot.life = 0;
          break;
        }
      } else {
        for (const actor of [this.player, ...(this.buddy ? [this.buddy] : [])]) {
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
    this.shots = this.shots.filter(shot => shot.life > 0 && shot.x > -20 && shot.x < WIDTH + 20 && shot.y > -20 && shot.y < HEIGHT + 20);
    this.enemies = this.enemies.filter(enemy => enemy.hp > 0);
  }

  private makeFlame(point: Point, radius: number, damage: number, source: number): void {
    const owner = this.actorById(source);
    const duration = owner && this.has(owner, "fire-long") ? 4.8 : 2.8;
    const nearby = this.flames.find(flame => flame.source === source && distance(point, flame) < Math.min(radius, flame.radius) * 0.6);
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

  private updateFlames(dt: number): void {
    for (const flame of this.flames) {
      flame.life -= dt;
      flame.tick -= dt;
      if (flame.life <= 0 || flame.tick > 0) continue;
      flame.tick += 0.4;
      for (const enemy of this.enemies) {
        if (enemy.hp > 0 && distance(flame, enemy) < flame.radius + enemy.radius && !this.blocked(flame, enemy)) {
          this.hitEnemy(enemy, flame.damage, flame, true, { kind: "fire", source: flame.source, ongoing: true });
        }
      }
      if (this.terminal()) return;
    }
    this.flames = this.flames.filter(flame => flame.life > 0);
    this.enemies = this.enemies.filter(enemy => enemy.hp > 0);
  }

  private impact(point: Point, result: Impact["result"], element: ElementKind, companion = false): void {
    if (this.impacts.length < 64) this.impacts.push({ x: point.x, y: point.y, element, result, companion });
  }

  private breakGuard(enemy: Enemy, seconds: number): void {
    if (enemy.kind === "guard" && !enemy.guardBroken) {
      this.impact(enemy, "break", "meteor");
      this.effect(enemy, "#b7edff", 34, "shatter");
    }
    enemy.guardBroken = seconds;
  }

  private hitEnemy(enemy: Enemy, damage: number, source: Point | undefined, bypassShield: boolean, contact: Contact): void {
    if (enemy.hp <= 0) return;
    let blockedHit = false;
    if (enemy.kind === "guard" && (enemy.guardBroken ?? 0) <= 0 && source && !bypassShield) {
      const toSource = Math.atan2(source.y - enemy.y, source.x - enemy.x);
      if (Math.cos(toSource - (enemy.facing ?? 0)) > 0.25) {
        blockedHit = true;
        damage *= 0.2;
        this.effect(enemy, "#b7edff", 32, "block");
        this.emit("block");
      }
    }
    enemy.hp = Math.max(0, enemy.hp - damage);
    if (damage >= 0.5) enemy.hurt = 0.14;
    this.hits++;
    if (!this.buddy || contact.source !== this.buddy.id) this.hitMarker = 1;
    if (!contact.ongoing || enemy.hp <= 0) {
      const result = enemy.hp <= 0 ? "defeat" : blockedHit ? "block" : "hit";
      const element = contact.kind && contact.kind !== "pellet" ? contact.kind : "metal";
      this.impact(enemy, result, element, !!this.buddy && contact.source === this.buddy.id);
    }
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

  private hurtActor(actor: Actor, damage: number): void {
    if (actor.hp <= 0 || actor.hurt > 0 || actor.shield > 0 || this.phase !== "playing") return;
    actor.hp = Math.max(0, actor.hp - damage);
    actor.hurt = this.challenge.hurtGrace;
    this.effect(actor, "#ff937d", 42);
    if (actor !== this.player) return;
    this.hurtFlash = 1;
    this.impact(actor, "hurt", "fire");
    this.emit("hurt");
    if (actor.hp > 0) return;
    if (this.buddy && this.buddy.hp > 0 && !this.rescueUsed) {
      this.rescueUsed = true;
      this.evolution.gain(15);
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

  private collect(dt: number): void {
    for (const pickup of this.pickups) {
      pickup.life -= dt;
      if (pickup.kind === "health" && this.player.hp === this.player.maxHp) continue;
      const gap = distance(pickup, this.player);
      if (gap < 95) {
        const direction = unit(this.player.x - pickup.x, this.player.y - pickup.y);
        pickup.x += direction.x * 190 * dt;
        pickup.y += direction.y * 190 * dt;
      }
      if (distance(pickup, this.player) < 28) {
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
        } else {
          this.player.energy = Math.min(100, this.player.energy + 24);
        }
        pickup.life = 0;
        this.emit("pickup");
      }
    }
    const live = this.pickups.filter(pickup => pickup.life > 0);
    this.pickups = [...live.filter(pickup => pickup.kind === "crystal"), ...live.filter(pickup => pickup.kind !== "crystal").slice(-28)];
  }
}

export { HEROES, COVER, WIDTH, HEIGHT, RADIUS };
export { walkable };
