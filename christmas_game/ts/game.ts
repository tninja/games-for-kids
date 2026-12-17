import { COMBO_LABELS, QUEST_META, STORY_CARDS } from "./story";
import type {
  Act4Stage,
  CollectibleSnowflake,
  CompanionPose,
  DialogueCard,
  FpsInput,
  GamePhase,
  GameSnapshot,
  GrinchTossItem,
  HeroId,
  InteractiveTarget,
  OrnamentId,
  PawprintNode,
  QuestAStage,
  QuestBStage,
  QuestCStage,
  QuestId,
  SaveData,
  SnowballProjectile,
  SoundCue,
  SquadMemberId,
  VfxEvent,
  ZoneId
} from "./types";
import {
  AIM_ASSIST_CONE,
  COLLIDERS,
  EYE_HEIGHT,
  GRINCH_ARENA_CENTER_X,
  GRINCH_ARENA_CENTER_Z,
  GRINCH_ARENA_RADIUS,
  LANDMARKS,
  LANDMARK_BY_ID,
  MAX_PITCH,
  MIN_PITCH,
  PLAYER_RADIUS,
  VILLAGE_RADIUS,
  buildPawprintTrail,
  createInitialSnowflakes,
  createInitialTargets
} from "./world";

export const EMPTY_INPUT: FpsInput = {
  forward: 0,
  strafe: 0,
  turnDelta: 0,
  pitchDelta: 0,
  action: false,
  swapHero: false,
  interact: false,
  askSaber: false,
  comboIndex: 0
};

export const WALK_SPEED = 11.8;
export const STRAFE_SPEED = 9.8;
export const SNOWBALL_SPEED = 30;
export const DEFAULT_YAW = 0;

export function normalizeAngle(angle: number): number {
  let a = angle;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

export class ChristmasFpsSimulation {
  phase: GamePhase = "title";
  activeHero: HeroId = "john";
  x = 0;
  z = 11.5;
  yaw = DEFAULT_YAW;
  pitch = 0.04;
  walkBob = 0;
  elapsed = 0;

  currentZone: ZoneId = "plaza";
  trackedZone: ZoneId = "jingle_square";
  discoveredZones: Set<ZoneId> = new Set<ZoneId>(["plaza"]);
  completedQuests: Set<QuestId> = new Set<QuestId>();
  ornamentsCollected: Set<OrnamentId> = new Set<OrnamentId>();
  squadUnlocked: Set<SquadMemberId> = new Set<SquadMemberId>();
  santaGateUnlocked = false;

  questAStage: QuestAStage = "scan_mounds";
  questBStage: QuestBStage = "scan_porch";
  questCStage: QuestCStage = "melt_lanterns";
  act4Stage: Act4Stage = "locked";

  bellNextOrder = 1;
  realStarRevealed = false;
  superLauncher = false;
  finaleUnlocked = false;

  // Sleigh flight & Act 5 Grinch Cheer Showdown state
  sleighFlightProgress = 0;
  grinchRound: 1 | 2 | 3 = 1;
  grumpyMeter = 100;
  comboReadyIndex: 0 | 1 | 2 | 3 = 0;
  giggleWiggleTimer = 0;
  grinchTossTimer = 2.4;

  snowflakes: CollectibleSnowflake[] = createInitialSnowflakes();
  targets: InteractiveTarget[] = createInitialTargets();
  snowballs: SnowballProjectile[] = [];
  grinchTosses: GrinchTossItem[] = [];
  pawprints: PawprintNode[] = buildPawprintTrail("jingle_square");

  saberPose: CompanionPose = { x: -2.0, z: 10.2, yaw: 0, bobPhase: 0 };
  brotherPose: CompanionPose = { x: 2.2, z: 10.6, yaw: 0, bobPhase: 1.2 };

  scanPulse = 0;
  toolSwing = 0;
  actionCooldown = 0;
  saberHintTimer = 0;
  stepTimer = 0;

  aimTargetId: string | null = null;
  nearbyLandmarkId: ZoneId | null = null;
  interactPrompt: string | null = null;
  dialogue: DialogueCard | null = null;
  saveDirty = false;

  private nextProjectileId = 1;
  private soundQueue: SoundCue[] = [];
  private vfxQueue: VfxEvent[] = [];
  private prevAction = false;
  private prevSwap = false;
  private prevInteract = false;
  private prevSaber = false;

  startPrologue(): void {
    this.phase = "prologue";
    this.dialogue = STORY_CARDS.prologue;
    this.pushSound("discover");
  }

  enterVillage(): void {
    this.phase = "explore";
    this.x = 0;
    this.z = 11.5;
    this.yaw = DEFAULT_YAW;
    this.pitch = 0.04;
    this.setTrackedZone(this.pickRecommendedZone());
    this.dialogue = STORY_CARDS.village_welcome;
    this.saberHintTimer = 6;
    this.pushSound("discover");
  }

  returnToPlazaCelebration(): void {
    this.phase = "explore";
    this.x = 0;
    this.z = 11.5;
    this.yaw = DEFAULT_YAW;
    this.pitch = 0.06;
    this.currentZone = "plaza";
    this.setTrackedZone("plaza");
    this.dialogue = {
      speaker: "Saber",
      text: "Merry Christmas 2026! Explore Snowflake Village freely with all 4 Spirit Ornaments shining on our tree!",
      portrait: "img/christmas_tree.jpg",
      accent: "#ffd76a"
    };
  }

  resetForNewGame(): void {
    this.phase = "title";
    this.activeHero = "john";
    this.x = 0;
    this.z = 11.5;
    this.yaw = DEFAULT_YAW;
    this.pitch = 0.04;
    this.discoveredZones = new Set<ZoneId>(["plaza"]);
    this.completedQuests = new Set<QuestId>();
    this.ornamentsCollected = new Set<OrnamentId>();
    this.squadUnlocked = new Set<SquadMemberId>();
    this.santaGateUnlocked = false;
    this.questAStage = "scan_mounds";
    this.questBStage = "scan_porch";
    this.questCStage = "melt_lanterns";
    this.act4Stage = "locked";
    this.bellNextOrder = 1;
    this.realStarRevealed = false;
    this.superLauncher = false;
    this.finaleUnlocked = false;
    this.sleighFlightProgress = 0;
    this.grinchRound = 1;
    this.grumpyMeter = 100;
    this.comboReadyIndex = 0;
    this.giggleWiggleTimer = 0;
    this.snowflakes = createInitialSnowflakes();
    this.targets = createInitialTargets();
    this.snowballs = [];
    this.grinchTosses = [];
    this.setTrackedZone("jingle_square");
    this.dialogue = null;
  }

  applySave(save: SaveData): void {
    this.resetForNewGame();
    this.activeHero = save.activeHero;
    for (const z of save.discoveredZones) this.discoveredZones.add(z);
    for (const q of save.completedQuests) {
      this.completedQuests.add(q);
      const meta = QUEST_META[q];
      if (meta) {
        this.ornamentsCollected.add(meta.ornamentId);
        for (const m of meta.squadUnlocked) this.squadUnlocked.add(m);
      }
    }
    for (const o of save.ornamentsCollected) this.ornamentsCollected.add(o);
    for (const m of save.squadUnlocked) this.squadUnlocked.add(m);
    for (const sfId of save.collectedSnowflakes) {
      const sf = this.snowflakes.find((s) => s.id === sfId);
      if (sf) {
        sf.revealed = true;
        sf.collected = true;
      }
    }
    this.syncCompletedQuestWorldFlags();
    this.santaGateUnlocked = save.santaGateUnlocked || this.ornamentsCollected.size >= 3;
    if (this.santaGateUnlocked) {
      this.act4Stage = save.act4Stage && save.act4Stage !== "locked" ? save.act4Stage : "align_gears";
      this.syncAct4WorldFlags();
    }
    this.finaleUnlocked = save.finaleUnlocked || this.ornamentsCollected.has("ornament_crystal");
    if (this.finaleUnlocked) {
      this.superLauncher = true;
      this.grumpyMeter = 0;
    }
    this.setTrackedZone(this.pickRecommendedZone());
  }

  exportSave(soundMuted: boolean, speechEnabled: boolean): SaveData {
    return {
      version: 1,
      activeHero: this.activeHero,
      discoveredZones: [...this.discoveredZones],
      completedQuests: [...this.completedQuests],
      ornamentsCollected: [...this.ornamentsCollected],
      squadUnlocked: [...this.squadUnlocked],
      collectedSnowflakes: this.snowflakes.filter((s) => s.collected).map((s) => s.id),
      santaGateUnlocked: this.santaGateUnlocked,
      act4Stage: this.act4Stage,
      finaleUnlocked: this.finaleUnlocked,
      soundMuted,
      speechEnabled
    };
  }

  dismissDialogue(): void {
    this.dialogue = null;
  }

  swapHero(): void {
    this.activeHero = this.activeHero === "john" ? "luke" : "john";
    this.toolSwing = 1;
    this.pushSound("swap");
  }

  setTrackedZone(zone: ZoneId): void {
    this.trackedZone = zone;
    this.pawprints = buildPawprintTrail(zone);
  }

  askSaberForHint(): void {
    if (this.phase === "grinch_showdown") {
      this.dialogue = {
        speaker: "Saber",
        text: this.getObjectiveBanner(),
        portrait: "img/saber_closeup.jpg",
        accent: "#6ce86a"
      };
      this.pushSound("saber_hint");
      return;
    }
    const nextZone = this.pickRecommendedZone();
    this.setTrackedZone(nextZone);
    const spec = LANDMARK_BY_ID[nextZone];
    this.saberHintTimer = 7.5;
    this.dialogue = {
      speaker: "Saber",
      text: this.getContextualHintText(nextZone, spec.hintText),
      portrait: "img/saber_closeup.jpg",
      accent: spec.beaconHex
    };
    this.pushSound("saber_hint");
  }

  startSleighFlight(): void {
    this.phase = "sleigh_flight";
    this.act4Stage = "complete";
    this.sleighFlightProgress = 0;
    this.superLauncher = true;
    this.x = 0;
    this.z = -46;
    this.yaw = 0;
    this.pitch = 0.14;
    this.dialogue = {
      speaker: "Santa",
      text: "Up, up, and away! Rudolph, light the way to Mt. Grinch Peak!",
      portrait: "img/rudolph_jingle.jpg",
      accent: "#ffd76a"
    };
    this.pushSound("sleigh_takeoff");
    this.pushVfx({ kind: "shockwave", x: 0, y: 2.0, z: -46, color: 0xffd76a, scale: 6 });
  }

  startGrinchShowdown(): void {
    this.phase = "grinch_showdown";
    this.currentZone = "mt_grinch";
    this.x = GRINCH_ARENA_CENTER_X;
    this.z = GRINCH_ARENA_CENTER_Z + 8.5;
    this.yaw = 0;
    this.pitch = 0.08;
    this.grinchRound = 1;
    this.grumpyMeter = 100;
    this.comboReadyIndex = 0;
    this.grinchTosses = [];
    this.grinchTossTimer = 2.6;
    this.setupGrinchRoundTargets(1);
    this.dialogue = STORY_CARDS.act5_intro;
    this.pushSound("discover");
  }

  triggerSquadCombo(index: 1 | 2 | 3): boolean {
    if (this.phase !== "grinch_showdown" || this.comboReadyIndex !== index) return false;

    this.comboReadyIndex = 0;
    this.pushSound("combo_blast");

    if (index === 1) {
      this.grumpyMeter = 66;
      this.pushVfx({ kind: "combo_beam", x: 0, y: 3.4, z: -104, color: 0xff8c2b, scale: 8 });
      this.pushVfx({ kind: "shockwave", x: 0, y: 2.5, z: -104, color: 0xff9ed2, scale: 10 });
      this.grinchRound = 2;
      this.setupGrinchRoundTargets(2);
      this.dialogue = STORY_CARDS.act5_round2_start;
    } else if (index === 2) {
      this.grumpyMeter = 33;
      this.pushVfx({ kind: "combo_beam", x: 0, y: 3.4, z: -104, color: 0xffa63d, scale: 8 });
      this.pushVfx({ kind: "burst", x: 0, y: 3.2, z: -104, color: 0xff4b5c, scale: 6 });
      this.grinchRound = 3;
      this.setupGrinchRoundTargets(3);
      this.dialogue = STORY_CARDS.act5_round3_start;
    } else {
      this.grumpyMeter = 0;
      this.ornamentsCollected.add("ornament_crystal");
      this.finaleUnlocked = true;
      this.phase = "tree_finale";
      this.grinchTosses = [];
      this.hideAct5Targets();
      this.dialogue = STORY_CARDS.act5_victory;
      this.pushSound("finale_fanfare");
      this.pushVfx({ kind: "heart_bloom", x: 0, y: 4.5, z: -104, color: 0xff4b77, scale: 12 });
      this.saveDirty = true;
    }
    return true;
  }

  drainSounds(): SoundCue[] {
    if (this.soundQueue.length === 0) return [];
    const copy = this.soundQueue.slice();
    this.soundQueue.length = 0;
    return copy;
  }

  drainVfx(): VfxEvent[] {
    if (this.vfxQueue.length === 0) return [];
    const copy = this.vfxQueue.slice();
    this.vfxQueue.length = 0;
    return copy;
  }

  step(dtRaw: number, input: Partial<FpsInput> = EMPTY_INPUT): void {
    const dt = Math.min(0.05, Math.max(0, dtRaw));
    this.elapsed += dt;

    const merged: FpsInput = {
      forward: input.forward ?? 0,
      strafe: input.strafe ?? 0,
      turnDelta: input.turnDelta ?? 0,
      pitchDelta: input.pitchDelta ?? 0,
      action: input.action ?? false,
      swapHero: input.swapHero ?? false,
      interact: input.interact ?? false,
      askSaber: input.askSaber ?? false,
      comboIndex: input.comboIndex ?? 0
    };

    const swapPressed = merged.swapHero && !this.prevSwap;
    const actionPressed = merged.action && !this.prevAction;
    const interactPressed = merged.interact && !this.prevInteract;
    const saberPressed = merged.askSaber && !this.prevSaber;

    this.prevSwap = merged.swapHero;
    this.prevAction = merged.action;
    this.prevInteract = merged.interact;
    this.prevSaber = merged.askSaber;

    this.scanPulse = Math.max(0, this.scanPulse - dt * 1.45);
    this.toolSwing = Math.max(0, this.toolSwing - dt * 3.2);
    this.actionCooldown = Math.max(0, this.actionCooldown - dt);
    this.saberHintTimer = Math.max(0, this.saberHintTimer - dt);
    this.giggleWiggleTimer = Math.max(0, this.giggleWiggleTimer - dt);

    for (const target of this.targets) {
      target.pulseTimer = Math.max(0, target.pulseTimer - dt);
    }

    if (this.phase === "sleigh_flight") {
      this.sleighFlightProgress = Math.min(1, this.sleighFlightProgress + dt * 0.42);
      const t = this.sleighFlightProgress;
      this.x = Math.sin(t * Math.PI) * 3.5;
      this.z = -46 + t * (-40);
      this.yaw = 0;
      this.pitch = 0.16 - t * 0.08;
      if (this.sleighFlightProgress >= 1) {
        this.startGrinchShowdown();
      }
      return;
    }

    if (this.phase !== "explore" && this.phase !== "grinch_showdown") return;

    if (swapPressed) this.swapHero();
    if (saberPressed) this.askSaberForHint();
    if (merged.comboIndex !== 0) {
      this.triggerSquadCombo(merged.comboIndex);
    }

    if (merged.turnDelta !== 0) {
      this.yaw = normalizeAngle(this.yaw + merged.turnDelta);
    }
    if (merged.pitchDelta !== 0) {
      this.pitch = Math.max(MIN_PITCH, Math.min(MAX_PITCH, this.pitch + merged.pitchDelta));
    }

    const fwdX = Math.sin(this.yaw);
    const fwdZ = -Math.cos(this.yaw);
    const rightX = Math.cos(this.yaw);
    const rightZ = Math.sin(this.yaw);

    const moveMag = Math.hypot(merged.forward, merged.strafe);
    if (moveMag > 0.01) {
      const clampedFwd = Math.max(-1, Math.min(1, merged.forward));
      const clampedStrafe = Math.max(-1, Math.min(1, merged.strafe));
      this.x += (fwdX * clampedFwd * WALK_SPEED + rightX * clampedStrafe * STRAFE_SPEED) * dt;
      this.z += (fwdZ * clampedFwd * WALK_SPEED + rightZ * clampedStrafe * STRAFE_SPEED) * dt;
      this.resolveCollisions();
      this.walkBob += dt * 9.5 * Math.min(1, moveMag);
      this.stepTimer -= dt;
      if (this.stepTimer <= 0) {
        this.stepTimer = 0.42;
        this.pushSound("step");
      }
    }

    if (this.phase === "explore") {
      this.updateZoneAndDiscovery();
      this.updateSnowflakes();
    } else {
      this.updateGrinchShowdownArena(dt);
    }

    this.updateAimTarget(fwdX, fwdZ);
    this.updateCompanions(dt, fwdX, fwdZ, rightX, rightZ);
    this.updateProjectiles(dt);
    this.updateInteractPrompt();

    if (actionPressed && this.actionCooldown <= 0) {
      this.triggerPrimaryAction(fwdX, fwdZ);
    }

    if (interactPressed) {
      this.triggerInteract();
    }
  }

  getSnapshot(): GameSnapshot {
    let snowflakesCollected = 0;
    for (const sf of this.snowflakes) {
      if (sf.collected) snowflakesCollected += 1;
    }
    return {
      phase: this.phase,
      activeHero: this.activeHero,
      x: this.x,
      z: this.z,
      yaw: this.yaw,
      pitch: this.pitch,
      currentZone: this.currentZone,
      trackedZone: this.trackedZone,
      discoveredZones: [...this.discoveredZones],
      completedQuests: [...this.completedQuests],
      ornamentsCollected: [...this.ornamentsCollected],
      squadUnlocked: [...this.squadUnlocked],
      santaGateUnlocked: this.santaGateUnlocked,
      questAStage: this.questAStage,
      questBStage: this.questBStage,
      questCStage: this.questCStage,
      act4Stage: this.act4Stage,
      sleighFlightProgress: this.sleighFlightProgress,
      grinchRound: this.grinchRound,
      grumpyMeter: this.grumpyMeter,
      comboReadyIndex: this.comboReadyIndex,
      giggleWiggleTimer: this.giggleWiggleTimer,
      finaleUnlocked: this.finaleUnlocked,
      superLauncher: this.superLauncher,
      objectiveBanner: this.getObjectiveBanner(),
      snowflakesCollected,
      snowflakesTotal: this.snowflakes.length,
      scanPulse: this.scanPulse,
      toolSwing: this.toolSwing,
      saberHintTimer: this.saberHintTimer,
      aimTargetId: this.aimTargetId,
      interactPrompt: this.interactPrompt,
      dialogue: this.dialogue
    };
  }

  private pushSound(kind: SoundCue["kind"]): void {
    this.soundQueue.push({ kind });
  }

  private pushVfx(ev: VfxEvent): void {
    this.vfxQueue.push(ev);
  }

  private setupGrinchRoundTargets(round: 1 | 2 | 3): void {
    this.hideAct5Targets();
    const cloudCount = round === 3 ? 4 : 3;
    for (let i = 1; i <= cloudCount; i += 1) {
      const c = this.targets.find((t) => t.id === `a5_cloud_${i}`);
      if (c) {
        c.visible = true;
        c.activated = false;
        c.revealed = true;
        c.x = c.baseX ?? c.x;
        c.y = c.baseY ?? c.y;
        c.z = c.baseZ ?? c.z;
      }
    }
    const cannon = this.targets.find((t) => t.id === "a5_cannon");
    if (cannon) {
      cannon.visible = round === 2;
      cannon.activated = false;
      cannon.revealed = round === 2;
    }
  }

  private hideAct5Targets(): void {
    for (const t of this.targets) {
      if (t.questId === "act5") {
        t.visible = false;
        t.activated = false;
      }
    }
  }

  private updateGrinchShowdownArena(dt: number): void {
    // Gently drift grumpy clouds left & right so aiming feels lively yet kid-friendly
    const speed = this.grinchRound === 3 ? 1.55 : 1.05;
    for (const t of this.targets) {
      if (t.kind === "grinch_cloud" && t.visible && !t.activated) {
        const bx = t.baseX ?? t.x;
        const by = t.baseY ?? t.y;
        const phase = t.id.charCodeAt(t.id.length - 1);
        t.x = bx + Math.sin(this.elapsed * speed + phase) * 1.35;
        t.y = by + Math.cos(this.elapsed * 1.9 + phase) * 0.4;
      }
    }

    // Playful harmless snowballs/socks tossed by Grinch
    this.grinchTossTimer -= dt;
    if (this.grinchTossTimer <= 0 && this.comboReadyIndex === 0) {
      this.grinchTossTimer = this.grinchRound === 3 ? 2.1 : 2.9;
      const dx = this.x - 0;
      const dz = this.z - -104;
      const len = Math.hypot(dx, dz) || 1;
      this.grinchTosses.push({
        id: this.nextProjectileId++,
        kind: this.nextProjectileId % 2 === 0 ? "sock" : "snowball",
        x: (Math.sin(this.elapsed * 3) * 2.2),
        y: 3.4,
        z: -103.5,
        vx: (dx / len) * 11.5,
        vy: 3.2,
        vz: (dz / len) * 11.5,
        life: 0
      });
    }

    const alive: GrinchTossItem[] = [];
    for (const item of this.grinchTosses) {
      item.life += dt;
      item.x += item.vx * dt;
      item.y += item.vy * dt;
      item.z += item.vz * dt;
      item.vy -= 4.2 * dt;
      const d = Math.hypot(item.x - this.x, item.z - this.z);
      if (d < 1.15 && Math.abs(item.y - EYE_HEIGHT) < 1.3) {
        // Silly harmless snow-puff wiggle!
        this.giggleWiggleTimer = 0.55;
        this.pushSound("grinch_giggle");
        continue;
      }
      if (item.life < 2.6 && item.y > 0.15) {
        alive.push(item);
      }
    }
    this.grinchTosses = alive;
  }

  private checkGrinchRoundReady(): void {
    const activeClouds = this.targets.filter((t) => t.kind === "grinch_cloud" && t.visible);
    const cloudsDone = activeClouds.length > 0 && activeClouds.every((t) => t.activated);
    const cannon = this.targets.find((t) => t.id === "a5_cannon");
    const cannonDone = this.grinchRound !== 2 || (cannon !== undefined && cannon.activated);

    if (cloudsDone && cannonDone && this.comboReadyIndex === 0) {
      this.comboReadyIndex = this.grinchRound;
      if (this.grinchRound === 1) {
        this.dialogue = STORY_CARDS.act5_combo1_ready;
      } else if (this.grinchRound === 2) {
        this.dialogue = STORY_CARDS.act5_combo2_ready;
      } else {
        this.dialogue = STORY_CARDS.act5_combo3_ready;
      }
      this.pushSound("discover");
    }
  }

  private syncCompletedQuestWorldFlags(): void {
    if (this.completedQuests.has("jingle_bells")) {
      this.questAStage = "complete";
      for (const t of this.targets) {
        if (t.questId === "jingle_bells") {
          t.visible = t.kind === "bell";
          t.activated = true;
          t.revealed = true;
        }
      }
    }
    if (this.completedQuests.has("tom_jerry")) {
      this.questBStage = "complete";
      for (const t of this.targets) {
        if (t.questId === "tom_jerry") {
          t.visible = t.kind === "peace_table";
          t.activated = true;
          t.revealed = true;
        }
      }
    }
    if (this.completedQuests.has("pokemon_cavern")) {
      this.questCStage = "complete";
      this.realStarRevealed = true;
      for (const t of this.targets) {
        if (t.questId === "pokemon_cavern") {
          t.visible = t.kind === "frosted_lantern" || (t.kind === "star_pedestal" && t.isRealStar === true);
          t.activated = true;
          t.revealed = true;
        }
      }
    }
  }

  private syncAct4WorldFlags(): void {
    const gears = this.targets.filter((t) => t.kind === "toy_gear");
    const latches = this.targets.filter((t) => t.kind === "sleigh_latch");
    if (this.act4Stage === "align_gears") {
      for (const g of gears) {
        g.visible = true;
        g.revealed = true;
      }
    } else if (this.act4Stage === "pop_latches") {
      for (const g of gears) {
        g.visible = true;
        g.activated = true;
        g.revealed = true;
      }
      for (const l of latches) {
        l.visible = true;
        l.revealed = true;
      }
    } else if (this.act4Stage === "ready_takeoff" || this.act4Stage === "complete") {
      this.superLauncher = true;
      for (const g of gears) {
        g.visible = true;
        g.activated = true;
      }
      for (const l of latches) {
        l.visible = false;
        l.activated = true;
      }
    }
  }

  private resolveCollisions(): void {
    if (this.phase === "grinch_showdown") {
      const dx = this.x - GRINCH_ARENA_CENTER_X;
      const dz = this.z - GRINCH_ARENA_CENTER_Z;
      const dist = Math.hypot(dx, dz);
      const maxR = GRINCH_ARENA_RADIUS - PLAYER_RADIUS;
      if (dist > maxR && dist > 0.001) {
        const s = maxR / dist;
        this.x = GRINCH_ARENA_CENTER_X + dx * s;
        this.z = GRINCH_ARENA_CENTER_Z + dz * s;
      }
      // Keep player in front of the Grinch's snow fort
      if (this.z < -97.5) this.z = -97.5;
      return;
    }

    const distFromCenter = Math.hypot(this.x, this.z);
    const maxDist = VILLAGE_RADIUS - PLAYER_RADIUS;
    if (distFromCenter > maxDist && distFromCenter > 0.001) {
      const scale = maxDist / distFromCenter;
      this.x *= scale;
      this.z *= scale;
    }

    if (!this.santaGateUnlocked && Math.abs(this.x) < 6.2 && this.z < -40.8 && this.z > -45.5) {
      this.z = -40.8;
    }

    for (const col of COLLIDERS) {
      const dx = this.x - col.x;
      const dz = this.z - col.z;
      const dist = Math.hypot(dx, dz);
      const minDist = col.radius + PLAYER_RADIUS;
      if (dist < minDist) {
        if (dist < 0.0001) {
          this.z += minDist;
        } else {
          const push = (minDist - dist) / dist;
          this.x += dx * push;
          this.z += dz * push;
        }
      }
    }
  }

  private updateZoneAndDiscovery(): void {
    let closest: ZoneId = "plaza";
    let closestDist = Infinity;
    let nearby: ZoneId | null = null;

    for (const lm of LANDMARKS) {
      if (lm.id === "mt_grinch") continue;
      const dist = Math.hypot(this.x - lm.x, this.z - lm.z);
      if (dist < lm.radius && dist < closestDist) {
        closest = lm.id;
        closestDist = dist;
      }
      if (dist < lm.radius * 0.92 && nearby === null) {
        nearby = lm.id;
      }
    }

    this.currentZone = closest;
    this.nearbyLandmarkId = nearby;

    if (!this.discoveredZones.has(closest)) {
      this.discoveredZones.add(closest);
      this.saveDirty = true;
      if (closest === "jingle_square" && this.questAStage !== "complete") {
        this.dialogue = STORY_CARDS.qa_intro;
      } else if (closest === "cheese_cabin" && this.questBStage !== "complete") {
        this.dialogue = STORY_CARDS.qb_intro;
      } else if (closest === "ice_cavern" && this.questCStage !== "complete") {
        this.dialogue = STORY_CARDS.qc_intro;
      } else if (closest === "santas_workshop") {
        this.dialogue = this.santaGateUnlocked
          ? STORY_CARDS.santa_gate_unlocked
          : STORY_CARDS.santa_gate_locked;
      }
      this.pushSound("discover");
    }
  }

  private pickRecommendedZone(): ZoneId {
    if (!this.completedQuests.has("jingle_bells")) return "jingle_square";
    if (!this.completedQuests.has("tom_jerry")) return "cheese_cabin";
    if (!this.completedQuests.has("pokemon_cavern")) return "ice_cavern";
    if (!this.finaleUnlocked) return "santas_workshop";
    return "plaza";
  }

  private getObjectiveBanner(): string {
    if (this.phase === "sleigh_flight") {
      return "Flying on Santa's Sleigh to Mt. Grinch Peak!";
    }
    if (this.phase === "grinch_showdown") {
      if (this.comboReadyIndex !== 0) {
        return `READY! Tap ${COMBO_LABELS[this.comboReadyIndex]}`;
      }
      const rem = this.targets.filter((t) => t.kind === "grinch_cloud" && t.visible && !t.activated).length;
      if (this.grinchRound === 2) {
        const cannon = this.targets.find((t) => t.id === "a5_cannon");
        if (cannon && !cannon.activated) {
          return `Round 2: John scan Snow-Cannon & Luke pop ${rem} Grumpy Clouds!`;
        }
      }
      return `Mt. Grinch Round ${this.grinchRound}/3: Luke pop ${rem} Grumpy Snow-Clouds!`;
    }
    if (this.phase === "tree_finale") {
      return "Merry Christmas 2026! All 4 Spirit Ornaments Saved!";
    }

    if (this.currentZone === "jingle_square" && this.questAStage !== "complete") {
      if (this.questAStage === "scan_mounds") {
        const done = this.targets.filter((t) => t.kind === "snow_mound" && t.activated).length;
        return `Jingle Bell Square: John scan snow mounds (${done}/3)`;
      }
      return `Jingle Bell Square: Luke ring Bell ${this.bellNextOrder} of 3!`;
    }
    if (this.currentZone === "cheese_cabin" && this.questBStage !== "complete") {
      if (this.questBStage === "scan_porch") {
        const done = this.targets.filter((t) => t.kind === "porch_track" && t.activated).length;
        return `Cozy Cheese Cabin: John scan Jerry's tracks (${done}/2)`;
      }
      if (this.questBStage === "pop_lever") {
        return "Cozy Cheese Cabin: Luke pop the Candy-Cane Trap Lever!";
      }
      return "Cozy Cheese Cabin: Share Milk & Cheese at the Peace Table (E)!";
    }
    if (this.currentZone === "ice_cavern" && this.questCStage !== "complete") {
      if (this.questCStage === "melt_lanterns") {
        const done = this.targets.filter((t) => t.kind === "frosted_lantern" && t.activated).length;
        return `Crystal Ice Cavern: Luke thaw Frosted Lanterns (${done}/3)`;
      }
      if (this.questCStage === "scan_runes") {
        const done = this.targets.filter((t) => t.kind === "music_rune" && t.activated).length;
        return `Crystal Ice Cavern: John scan Music Runes (${done}/3)`;
      }
      if (!this.realStarRevealed) {
        return "Crystal Ice Cavern: John scan the 3 Stars to find the real one!";
      }
      return "Crystal Ice Cavern: Claim the Golden Star of Cheer (E)!";
    }
    if (this.santaGateUnlocked && !this.finaleUnlocked) {
      if (this.act4Stage === "align_gears") {
        const done = this.targets.filter((t) => t.kind === "toy_gear" && t.activated).length;
        return `Act 4 Santa's Workshop: John align Toy Gears (${done}/3)`;
      }
      if (this.act4Stage === "pop_latches") {
        const done = this.targets.filter((t) => t.kind === "sleigh_latch" && t.activated).length;
        return `Act 4 Santa's Workshop: Luke pop Sleigh Latches (${done}/4)`;
      }
      if (this.act4Stage === "ready_takeoff") {
        return "Act 4 Ready! Board Santa's Sleigh (E) to fly to Mt. Grinch Peak!";
      }
    }
    if (this.finaleUnlocked) {
      return "Christmas Saved (4/4 Ornaments)! Free Roam or Board Sleigh to Replay Finale!";
    }
    return `Ornaments ${this.ornamentsCollected.size}/4 - Follow Saber's pawprints to ${LANDMARK_BY_ID[this.trackedZone].name}`;
  }

  private getContextualHintText(nextZone: ZoneId, fallback: string): string {
    if (this.currentZone === "santas_workshop" && this.santaGateUnlocked) {
      if (this.act4Stage === "align_gears") {
        return "Switch to John and scan the 3 glowing Toy-Conveyor Gears inside Santa's Workshop!";
      }
      if (this.act4Stage === "pop_latches") {
        return "Switch to Luke and toss Cheer Snowballs at the 4 frosted Sleigh Latches!";
      }
      if (this.act4Stage === "ready_takeoff") {
        return "Walk near Santa's Sleigh and press Interact (E) to fly up to Mt. Grinch Peak!";
      }
    }
    if (this.currentZone === "jingle_square" && this.questAStage === "scan_mounds") {
      return "Switch to John and press Space/Scan near the 3 snow mounds to uncover Rudolph's bells!";
    }
    if (this.currentZone === "jingle_square" && this.questAStage === "ring_bells") {
      return `Switch to Luke and toss Cheer Snowballs at Golden Bell ${this.bellNextOrder} next!`;
    }
    if (this.currentZone === "cheese_cabin" && this.questBStage === "scan_porch") {
      return "Switch to John and scan the glowing porch tracks around Tom and Jerry's cabin!";
    }
    if (this.currentZone === "cheese_cabin" && this.questBStage === "pop_lever") {
      return "Switch to Luke and hit the red Candy-Cane Trap Lever with a Cheer Snowball!";
    }
    if (this.currentZone === "cheese_cabin" && this.questBStage === "peace_table") {
      return "Walk up to the Milk & Cheese Peace Table and tap Interact (E) to make Tom & Jerry friends!";
    }
    if (this.currentZone === "ice_cavern" && this.questCStage === "melt_lanterns") {
      return "Switch to Luke and shoot the 3 Frosted Lanterns so Charmander can thaw the ice wall!";
    }
    if (this.currentZone === "ice_cavern" && this.questCStage === "scan_runes") {
      return "Switch to John and scan the 3 pink Music Runes so Jigglypuff can sing the Snow-Golem to sleep!";
    }
    if (this.currentZone === "ice_cavern" && this.questCStage === "find_star") {
      return this.realStarRevealed
        ? "Walk up to the glowing golden Center Star and press Interact (E) to claim the Star of Cheer!"
        : "Cross Mewtwo's crystal bridge and use John's Lantern to scan the 3 stars ahead!";
    }
    if (nextZone === "santas_workshop") {
      return "All 3 village ornaments are glowing! Follow my pawprints straight north into Santa's Workshop!";
    }
    return fallback;
  }

  private isTargetActionableForActiveHero(target: InteractiveTarget): boolean {
    if (!target.visible) return false;
    if (this.activeHero === "john") {
      if (target.activated) return false;
      return (
        target.kind === "snow_mound" ||
        target.kind === "porch_track" ||
        target.kind === "music_rune" ||
        target.kind === "toy_gear" ||
        target.kind === "grinch_cannon" ||
        (target.kind === "star_pedestal" && !target.revealed)
      );
    }
    if (target.activated && target.kind !== "bell") return false;
    return (
      target.kind === "bell" ||
      target.kind === "trap_lever" ||
      target.kind === "frosted_lantern" ||
      target.kind === "peace_table" ||
      target.kind === "sleigh_latch" ||
      target.kind === "grinch_cloud"
    );
  }

  private updateAimTarget(fwdX: number, fwdZ: number): void {
    let bestId: string | null = null;
    let bestScore = Infinity;

    for (const target of this.targets) {
      if (!this.isTargetActionableForActiveHero(target)) continue;
      const dx = target.x - this.x;
      const dz = target.z - this.z;
      const horizDist = Math.hypot(dx, dz);
      if (horizDist < 0.8 || horizDist > 34) continue;
      const dot = (dx * fwdX + dz * fwdZ) / horizDist;
      const angle = Math.acos(Math.max(-1, Math.min(1, dot)));
      if (angle <= AIM_ASSIST_CONE) {
        const score = angle * 10 + horizDist * 0.12;
        if (score < bestScore) {
          bestScore = score;
          bestId = target.id;
        }
      }
    }
    this.aimTargetId = bestId;
  }

  private updateInteractPrompt(): void {
    if (this.phase !== "explore") {
      this.interactPrompt = null;
      return;
    }

    if (this.questBStage === "peace_table") {
      const table = this.targets.find((t) => t.id === "qb_peace_table");
      if (table && Math.hypot(this.x - table.x, this.z - table.z) <= 5.5) {
        this.interactPrompt = "Share Milk & Cheese (E)";
        return;
      }
    }
    if (this.questCStage === "find_star" && this.realStarRevealed) {
      const realStar = this.targets.find((t) => t.id === "qc_star_real");
      if (realStar && Math.hypot(this.x - realStar.x, this.z - realStar.z) <= 6.2) {
        this.interactPrompt = "Claim Star of Cheer (E)";
        return;
      }
    }
    if (
      (this.act4Stage === "ready_takeoff" || this.finaleUnlocked) &&
      Math.hypot(this.x - 0, this.z - -46.5) <= 9.5
    ) {
      this.interactPrompt = "Board Santa's Sleigh (E)";
      return;
    }
    if (this.nearbyLandmarkId) {
      const spec = LANDMARK_BY_ID[this.nearbyLandmarkId];
      this.interactPrompt = "Talk to " + spec.greetingSpeaker + " (E)";
      return;
    }
    this.interactPrompt = null;
  }

  private triggerInteract(): void {
    if (this.phase !== "explore") return;

    if (this.questBStage === "peace_table") {
      const table = this.targets.find((t) => t.id === "qb_peace_table");
      if (table && Math.hypot(this.x - table.x, this.z - table.z) <= 6.5) {
        table.activated = true;
        this.completeQuest("tom_jerry");
        return;
      }
    }

    if (this.questCStage === "find_star" && this.realStarRevealed) {
      const realStar = this.targets.find((t) => t.id === "qc_star_real");
      if (realStar && Math.hypot(this.x - realStar.x, this.z - realStar.z) <= 7.0) {
        realStar.activated = true;
        this.completeQuest("pokemon_cavern");
        return;
      }
    }

    if (
      (this.act4Stage === "ready_takeoff" || this.finaleUnlocked) &&
      Math.hypot(this.x - 0, this.z - -46.5) <= 10.5
    ) {
      this.startSleighFlight();
      return;
    }

    if (this.nearbyLandmarkId === "santas_workshop") {
      this.dialogue = this.santaGateUnlocked
        ? STORY_CARDS.santa_gate_unlocked
        : STORY_CARDS.santa_gate_locked;
      this.pushSound("discover");
      return;
    }

    if (this.nearbyLandmarkId === "plaza") {
      this.dialogue = this.santaGateUnlocked
        ? STORY_CARDS.santa_gate_unlocked
        : STORY_CARDS.plaza_tree_progress;
      this.pushSound("discover");
      return;
    }

    if (this.nearbyLandmarkId) {
      const spec = LANDMARK_BY_ID[this.nearbyLandmarkId];
      this.dialogue = {
        speaker: spec.greetingSpeaker,
        text: this.getContextualHintText(this.nearbyLandmarkId, spec.greetingText),
        portrait: spec.portraitImg ?? "img/saber_side.jpg",
        accent: spec.beaconHex
      };
      this.pushSound("discover");
    }
  }

  private updateCompanions(
    dt: number,
    fwdX: number,
    fwdZ: number,
    rightX: number,
    rightZ: number
  ): void {
    const saberTargetX = this.x + fwdX * 2.6 - rightX * 1.9;
    const saberTargetZ = this.z + fwdZ * 2.6 - rightZ * 1.9;
    const broTargetX = this.x - fwdX * 1.8 + rightX * 2.1;
    const broTargetZ = this.z - fwdZ * 1.8 + rightZ * 2.1;

    const lerpRate = Math.min(1, dt * 4.2);
    this.saberPose.x += (saberTargetX - this.saberPose.x) * lerpRate;
    this.saberPose.z += (saberTargetZ - this.saberPose.z) * lerpRate;
    this.saberPose.yaw = this.yaw;
    this.saberPose.bobPhase += dt * 5.4;

    this.brotherPose.x += (broTargetX - this.brotherPose.x) * lerpRate;
    this.brotherPose.z += (broTargetZ - this.brotherPose.z) * lerpRate;
    this.brotherPose.yaw = this.yaw;
    this.brotherPose.bobPhase += dt * 4.4;
  }

  private updateSnowflakes(): void {
    for (const sf of this.snowflakes) {
      if (sf.collected || !sf.revealed) continue;
      if (Math.hypot(this.x - sf.x, this.z - sf.z) <= 2.4) {
        sf.collected = true;
        this.saveDirty = true;
        this.pushSound("collect");
        this.pushVfx({ kind: "burst", x: sf.x, y: sf.y, z: sf.z, color: 0xffe066, scale: 2.2 });
      }
    }
  }

  private triggerPrimaryAction(fwdX: number, fwdZ: number): void {
    this.toolSwing = 1;
    if (this.activeHero === "john") {
      this.actionCooldown = 0.44;
      this.scanPulse = 1;
      this.pushSound("scan");
      this.pushVfx({
        kind: "shockwave",
        x: this.x + fwdX * 2.0,
        y: 0.4,
        z: this.z + fwdZ * 2.0,
        color: 0xffe066,
        scale: 5.5
      });
      this.runJohnStarlightScan(fwdX, fwdZ);
    } else {
      this.actionCooldown = this.superLauncher ? 0.24 : 0.32;
      this.pushSound("snowball");
      this.launchLukeSnowball(fwdX, fwdZ);
    }
  }

  private runJohnStarlightScan(fwdX: number, fwdZ: number): void {
    let revealedSnowflake = false;
    for (const sf of this.snowflakes) {
      if (sf.collected || sf.revealed) continue;
      if (Math.hypot(sf.x - this.x, sf.z - this.z) <= 16) {
        sf.revealed = true;
        revealedSnowflake = true;
        this.pushVfx({ kind: "burst", x: sf.x, y: sf.y, z: sf.z, color: 0xffe670, scale: 2.4 });
      }
    }

    // Quest C Star Pedestals: inspect single aimed/nearest unrevealed star
    if (this.phase === "explore" && this.questCStage === "find_star") {
      let chosenStar: InteractiveTarget | null = null;
      if (this.aimTargetId) {
        const aimed = this.targets.find(
          (t) => t.id === this.aimTargetId && t.kind === "star_pedestal" && t.visible && !t.revealed
        );
        if (aimed) chosenStar = aimed;
      }
      if (!chosenStar) {
        let bestDist = 12;
        for (const t of this.targets) {
          if (t.kind !== "star_pedestal" || !t.visible || t.revealed) continue;
          const d = Math.hypot(t.x - this.x, t.z - this.z);
          if (d < bestDist) {
            bestDist = d;
            chosenStar = t;
          }
        }
      }
      if (chosenStar) {
        chosenStar.revealed = true;
        chosenStar.pulseTimer = 2.5;
        this.pushVfx({
          kind: "burst",
          x: chosenStar.x,
          y: chosenStar.y,
          z: chosenStar.z,
          color: chosenStar.isRealStar ? 0xffe066 : 0x52c44d,
          scale: 3
        });
        if (chosenStar.isRealStar) {
          this.realStarRevealed = true;
          this.dialogue = STORY_CARDS.qc_real_star_revealed;
          this.pushSound("discover");
        } else {
          chosenStar.activated = true;
          this.dialogue = STORY_CARDS.qc_decoy_star;
          this.pushSound("bell_oops");
        }
        return;
      }
    }

    for (const target of this.targets) {
      if (!target.visible || target.activated) continue;
      if (target.kind === "star_pedestal") continue;
      const dx = target.x - this.x;
      const dz = target.z - this.z;
      const dist = Math.hypot(dx, dz);
      const maxRange = target.kind === "grinch_cannon" ? 26 : 16;
      if (dist > maxRange) continue;
      const dot = dist > 0.01 ? (dx * fwdX + dz * fwdZ) / dist : 1;
      if (dot < 0.55 && dist > 6.5) continue;

      if (target.kind === "snow_mound" && this.questAStage === "scan_mounds") {
        target.activated = true;
        target.pulseTimer = 2.0;
        this.pushSound("discover");
        this.pushVfx({ kind: "burst", x: target.x, y: target.y, z: target.z, color: 0xffd76a, scale: 2.5 });
        this.checkQuestAMoundsComplete();
      } else if (target.kind === "porch_track" && this.questBStage === "scan_porch") {
        target.activated = true;
        target.pulseTimer = 2.0;
        this.pushSound("discover");
        this.pushVfx({ kind: "burst", x: target.x, y: target.y, z: target.z, color: 0xffa63d, scale: 2.5 });
        this.checkQuestBTracksComplete();
      } else if (target.kind === "music_rune" && this.questCStage === "scan_runes") {
        target.activated = true;
        target.pulseTimer = 2.0;
        this.pushSound("bell");
        this.pushVfx({ kind: "burst", x: target.x, y: target.y, z: target.z, color: 0xff9ed2, scale: 2.8 });
        this.checkQuestCRunesComplete();
      } else if (target.kind === "toy_gear" && this.act4Stage === "align_gears") {
        target.activated = true;
        target.pulseTimer = 2.0;
        this.pushSound("bell");
        this.pushVfx({ kind: "burst", x: target.x, y: target.y, z: target.z, color: 0xffd76a, scale: 2.8 });
        this.checkAct4GearsComplete();
      } else if (target.kind === "grinch_cannon" && this.phase === "grinch_showdown" && this.grinchRound === 2) {
        target.activated = true;
        target.pulseTimer = 2.5;
        this.pushSound("discover");
        this.pushVfx({ kind: "burst", x: target.x, y: target.y, z: target.z, color: 0xffd76a, scale: 4.0 });
        this.checkGrinchRoundReady();
      }
    }

    if (revealedSnowflake && !this.dialogue) {
      this.dialogue = {
        speaker: "John",
        text: "Aha! My Snowflake Lantern revealed a hidden golden snowflake nearby!",
        portrait: "img/saber_closeup.jpg",
        accent: "#ffd76a"
      };
      this.pushSound("discover");
    }
  }

  private launchLukeSnowball(fwdX: number, fwdZ: number): void {
    let dirX = fwdX * Math.cos(this.pitch);
    let dirY = Math.sin(this.pitch) + 0.08;
    let dirZ = fwdZ * Math.cos(this.pitch);

    if (this.aimTargetId) {
      const target = this.targets.find((item) => item.id === this.aimTargetId && item.visible);
      if (target) {
        const dx = target.x - this.x;
        const dy = target.y - (EYE_HEIGHT - 0.15);
        const dz = target.z - this.z;
        const len = Math.hypot(dx, dy, dz);
        if (len > 0.1) {
          dirX = dx / len;
          dirY = dy / len;
          dirZ = dz / len;
        }
      }
    }

    const len = Math.hypot(dirX, dirY, dirZ) || 1;
    const speed = this.superLauncher ? SNOWBALL_SPEED * 1.18 : SNOWBALL_SPEED;
    this.snowballs.push({
      id: this.nextProjectileId++,
      x: this.x + fwdX * 0.7,
      y: EYE_HEIGHT - 0.15,
      z: this.z + fwdZ * 0.7,
      vx: (dirX / len) * speed,
      vy: (dirY / len) * speed,
      vz: (dirZ / len) * speed,
      life: 0,
      maxLife: 1.5,
      superCharged: this.superLauncher
    });
  }

  private updateProjectiles(dt: number): void {
    const alive: SnowballProjectile[] = [];
    for (const ball of this.snowballs) {
      ball.life += dt;
      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;
      ball.z += ball.vz * dt;
      ball.vy -= (ball.superCharged ? 2.6 : 4.2) * dt;

      let hit = false;
      for (const target of this.targets) {
        if (!target.visible) continue;
        if (target.activated && target.kind !== "bell") continue;
        if (
          target.kind !== "bell" &&
          target.kind !== "trap_lever" &&
          target.kind !== "frosted_lantern" &&
          target.kind !== "peace_table" &&
          target.kind !== "sleigh_latch" &&
          target.kind !== "grinch_cloud"
        ) {
          continue;
        }
        const dist = Math.hypot(ball.x - target.x, ball.y - target.y, ball.z - target.z);
        if (dist <= target.radius + 0.55) {
          hit = true;
          this.handleSnowballHit(target);
          break;
        }
      }

      if (!hit && ball.life < ball.maxLife && ball.y > 0.12) {
        alive.push(ball);
      }
    }
    this.snowballs = alive;
  }

  private handleSnowballHit(target: InteractiveTarget): void {
    target.pulseTimer = 2.2;

    if (target.kind === "bell" && this.questAStage === "ring_bells") {
      if (target.orderIndex === this.bellNextOrder) {
        target.activated = true;
        this.bellNextOrder += 1;
        this.pushSound("bell");
        this.pushVfx({ kind: "burst", x: target.x, y: target.y, z: target.z, color: 0xffe066, scale: 3 });
        if (this.bellNextOrder > 3) this.completeQuest("jingle_bells");
      } else if (!target.activated) {
        this.bellNextOrder = 1;
        for (const t of this.targets) {
          if (t.kind === "bell") t.activated = false;
        }
        this.dialogue = STORY_CARDS.qa_bell_wrong;
        this.pushSound("bell_oops");
      }
      return;
    }

    if (target.kind === "trap_lever" && this.questBStage === "pop_lever" && !target.activated) {
      target.activated = true;
      this.questBStage = "peace_table";
      const table = this.targets.find((t) => t.id === "qb_peace_table");
      if (table) {
        table.visible = true;
        table.revealed = true;
      }
      this.pushVfx({ kind: "burst", x: target.x, y: target.y, z: target.z, color: 0xffa63d, scale: 3 });
      this.dialogue = STORY_CARDS.qb_lever_popped;
      this.pushSound("discover");
      return;
    }

    if (target.kind === "frosted_lantern" && this.questCStage === "melt_lanterns" && !target.activated) {
      target.activated = true;
      this.pushSound("fire_melt");
      this.pushVfx({ kind: "burst", x: target.x, y: target.y, z: target.z, color: 0xff8c2b, scale: 3 });
      this.checkQuestCLanternsComplete();
      return;
    }

    if (target.kind === "peace_table" && this.questBStage === "peace_table" && !target.activated) {
      target.activated = true;
      this.completeQuest("tom_jerry");
      return;
    }

    if (target.kind === "sleigh_latch" && this.act4Stage === "pop_latches" && !target.activated) {
      target.activated = true;
      this.pushSound("fire_melt");
      this.pushVfx({ kind: "burst", x: target.x, y: target.y, z: target.z, color: 0x8be2ff, scale: 2.8 });
      this.checkAct4LatchesComplete();
      return;
    }

    if (target.kind === "grinch_cloud" && this.phase === "grinch_showdown" && !target.activated) {
      target.activated = true;
      this.pushSound("bell");
      this.pushVfx({ kind: "burst", x: target.x, y: target.y, z: target.z, color: 0x6ce86a, scale: 3.6 });
      this.checkGrinchRoundReady();
    }
  }

  private checkQuestAMoundsComplete(): void {
    const mounds = this.targets.filter((t) => t.kind === "snow_mound");
    if (mounds.every((m) => m.activated)) {
      this.questAStage = "ring_bells";
      this.bellNextOrder = 1;
      for (const t of this.targets) {
        if (t.kind === "bell") {
          t.visible = true;
          t.revealed = true;
        }
      }
      this.dialogue = STORY_CARDS.qa_bells_found;
    }
  }

  private checkQuestBTracksComplete(): void {
    const tracks = this.targets.filter((t) => t.kind === "porch_track");
    if (tracks.every((t) => t.activated)) {
      this.questBStage = "pop_lever";
      const lever = this.targets.find((t) => t.id === "qb_lever");
      if (lever) {
        lever.visible = true;
        lever.revealed = true;
      }
      this.dialogue = STORY_CARDS.qb_tracks_found;
    }
  }

  private checkQuestCLanternsComplete(): void {
    const lanterns = this.targets.filter((t) => t.kind === "frosted_lantern");
    if (lanterns.every((l) => l.activated)) {
      this.questCStage = "scan_runes";
      for (const t of this.targets) {
        if (t.kind === "music_rune") {
          t.visible = true;
          t.revealed = true;
        }
      }
      this.dialogue = STORY_CARDS.qc_ice_melted;
    }
  }

  private checkQuestCRunesComplete(): void {
    const runes = this.targets.filter((t) => t.kind === "music_rune");
    if (runes.every((r) => r.activated)) {
      this.questCStage = "find_star";
      for (const t of this.targets) {
        if (t.kind === "star_pedestal") {
          t.visible = true;
        }
      }
      this.dialogue = STORY_CARDS.qc_golem_asleep;
      this.pushSound("lullaby");
    }
  }

  private checkAct4GearsComplete(): void {
    const gears = this.targets.filter((t) => t.kind === "toy_gear");
    if (gears.every((g) => g.activated)) {
      this.act4Stage = "pop_latches";
      this.syncAct4WorldFlags();
      this.dialogue = STORY_CARDS.act4_gears_done;
      this.pushSound("discover");
      this.saveDirty = true;
    }
  }

  private checkAct4LatchesComplete(): void {
    const latches = this.targets.filter((t) => t.kind === "sleigh_latch");
    if (latches.every((l) => l.activated)) {
      this.act4Stage = "ready_takeoff";
      this.superLauncher = true;
      this.syncAct4WorldFlags();
      this.dialogue = STORY_CARDS.act4_ready_takeoff;
      this.pushSound("quest_complete");
      this.pushVfx({ kind: "shockwave", x: 0, y: 1.5, z: -46, color: 0xffd76a, scale: 6 });
      this.saveDirty = true;
    }
  }

  private completeQuest(questId: QuestId): void {
    if (this.completedQuests.has(questId)) return;
    this.completedQuests.add(questId);
    const meta = QUEST_META[questId];
    this.ornamentsCollected.add(meta.ornamentId);
    for (const member of meta.squadUnlocked) {
      this.squadUnlocked.add(member);
    }

    if (questId === "jingle_bells") {
      this.questAStage = "complete";
      this.dialogue = STORY_CARDS.qa_complete;
    } else if (questId === "tom_jerry") {
      this.questBStage = "complete";
      this.dialogue = STORY_CARDS.qb_complete;
    } else if (questId === "pokemon_cavern") {
      this.questCStage = "complete";
      this.dialogue = STORY_CARDS.qc_complete;
    }

    this.pushSound("quest_complete");
    this.pushVfx({ kind: "shockwave", x: this.x, y: 1.0, z: this.z, color: 0xffd76a, scale: 6 });

    if (this.ornamentsCollected.size >= 3 && !this.santaGateUnlocked) {
      this.santaGateUnlocked = true;
      this.act4Stage = "align_gears";
      this.syncAct4WorldFlags();
      this.dialogue = STORY_CARDS.santa_gate_unlocked;
    }

    this.setTrackedZone(this.pickRecommendedZone());
    this.saveDirty = true;
  }
}
