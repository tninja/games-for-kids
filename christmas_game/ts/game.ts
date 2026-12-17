import { QUEST_META, STORY_CARDS } from "./story";
import type {
  CollectibleSnowflake,
  CompanionPose,
  DialogueCard,
  FpsInput,
  GamePhase,
  GameSnapshot,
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
  ZoneId
} from "./types";
import {
  AIM_ASSIST_CONE,
  COLLIDERS,
  EYE_HEIGHT,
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
  askSaber: false
};

export const WALK_SPEED = 11.8;
export const STRAFE_SPEED = 9.8;
export const SNOWBALL_SPEED = 29;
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
  bellNextOrder = 1;
  realStarRevealed = false;

  snowflakes: CollectibleSnowflake[] = createInitialSnowflakes();
  targets: InteractiveTarget[] = createInitialTargets();
  snowballs: SnowballProjectile[] = [];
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
    this.bellNextOrder = 1;
    this.realStarRevealed = false;
    this.snowflakes = createInitialSnowflakes();
    this.targets = createInitialTargets();
    this.snowballs = [];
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

  drainSounds(): SoundCue[] {
    if (this.soundQueue.length === 0) return [];
    const copy = this.soundQueue.slice();
    this.soundQueue.length = 0;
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
      askSaber: input.askSaber ?? false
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

    for (const target of this.targets) {
      target.pulseTimer = Math.max(0, target.pulseTimer - dt);
    }

    if (this.phase !== "explore") return;

    if (swapPressed) this.swapHero();
    if (saberPressed) this.askSaberForHint();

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

    this.updateZoneAndDiscovery();
    this.updateAimTarget(fwdX, fwdZ);
    this.updateCompanions(dt, fwdX, fwdZ, rightX, rightZ);
    this.updateSnowflakes();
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

  private resolveCollisions(): void {
    const distFromCenter = Math.hypot(this.x, this.z);
    const maxDist = VILLAGE_RADIUS - PLAYER_RADIUS;
    if (distFromCenter > maxDist && distFromCenter > 0.001) {
      const scale = maxDist / distFromCenter;
      this.x *= scale;
      this.z *= scale;
    }

    // Soft blizzard barrier at Santa's Workshop Gate until 3 ornaments are collected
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
    return "santas_workshop";
  }

  private getObjectiveBanner(): string {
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
        return `Crystal Ice Cavern: John scan Music Runes for Jigglypuff (${done}/3)`;
      }
      if (!this.realStarRevealed) {
        return "Crystal Ice Cavern: John scan the 3 Stars to find the real one!";
      }
      return "Crystal Ice Cavern: Claim the Golden Star of Cheer (E)!";
    }
    if (this.santaGateUnlocked) {
      return "All 3 Village Ornaments Found! Visit Santa's Workshop Gate (North)!";
    }
    return `Ornaments ${this.ornamentsCollected.size}/3 - Follow Saber's pawprints to ${LANDMARK_BY_ID[this.trackedZone].name}`;
  }

  private getContextualHintText(nextZone: ZoneId, fallback: string): string {
    if (this.currentZone === "jingle_square" && this.questAStage === "scan_mounds") {
      return "Switch to John (Star Scout) and press Space/Scan near the 3 snow mounds to uncover Rudolph's bells!";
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
      return "All 3 ornaments are glowing on our tree! Follow my pawprints straight north to Santa's Workshop Gate!";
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
        (target.kind === "star_pedestal" && !target.revealed)
      );
    }
    if (target.activated && target.kind !== "bell") return false;
    return (
      target.kind === "bell" ||
      target.kind === "trap_lever" ||
      target.kind === "frosted_lantern" ||
      target.kind === "peace_table"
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
      if (horizDist < 0.8 || horizDist > 30) continue;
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
    // Check Peace Table in Quest B
    if (this.questBStage === "peace_table") {
      const table = this.targets.find((t) => t.id === "qb_peace_table");
      if (table && Math.hypot(this.x - table.x, this.z - table.z) <= 5.5) {
        this.interactPrompt = "Share Milk & Cheese (E)";
        return;
      }
    }
    // Check Real Star Pedestal in Quest C
    if (this.questCStage === "find_star" && this.realStarRevealed) {
      const realStar = this.targets.find((t) => t.id === "qc_star_real");
      if (realStar && Math.hypot(this.x - realStar.x, this.z - realStar.z) <= 6.2) {
        this.interactPrompt = "Claim Star of Cheer (E)";
        return;
      }
    }
    // Landmark greeting fallback
    if (this.nearbyLandmarkId) {
      const spec = LANDMARK_BY_ID[this.nearbyLandmarkId];
      this.interactPrompt = "Talk to " + spec.greetingSpeaker + " (E)";
      return;
    }
    this.interactPrompt = null;
  }

  private triggerInteract(): void {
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
      }
    }
  }

  private triggerPrimaryAction(fwdX: number, fwdZ: number): void {
    this.toolSwing = 1;
    if (this.activeHero === "john") {
      this.actionCooldown = 0.45;
      this.scanPulse = 1;
      this.pushSound("scan");
      this.runJohnStarlightScan(fwdX, fwdZ);
    } else {
      this.actionCooldown = 0.32;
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
      }
    }

    // For star pedestals, inspect only the single aimed/closest pedestal per scan
    if (this.questCStage === "find_star") {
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
      if (dist > 16) continue;
      const dot = dist > 0.01 ? (dx * fwdX + dz * fwdZ) / dist : 1;
      if (dot < 0.55 && dist > 6.5) continue;

      if (target.kind === "snow_mound" && this.questAStage === "scan_mounds") {
        target.activated = true;
        target.pulseTimer = 2.0;
        this.pushSound("discover");
        this.checkQuestAMoundsComplete();
      } else if (target.kind === "porch_track" && this.questBStage === "scan_porch") {
        target.activated = true;
        target.pulseTimer = 2.0;
        this.pushSound("discover");
        this.checkQuestBTracksComplete();
      } else if (target.kind === "music_rune" && this.questCStage === "scan_runes") {
        target.activated = true;
        target.pulseTimer = 2.0;
        this.pushSound("bell");
        this.checkQuestCRunesComplete();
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
    this.snowballs.push({
      id: this.nextProjectileId++,
      x: this.x + fwdX * 0.7,
      y: EYE_HEIGHT - 0.15,
      z: this.z + fwdZ * 0.7,
      vx: (dirX / len) * SNOWBALL_SPEED,
      vy: (dirY / len) * SNOWBALL_SPEED,
      vz: (dirZ / len) * SNOWBALL_SPEED,
      life: 0,
      maxLife: 1.4
    });
  }

  private updateProjectiles(dt: number): void {
    const alive: SnowballProjectile[] = [];
    for (const ball of this.snowballs) {
      ball.life += dt;
      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;
      ball.z += ball.vz * dt;
      ball.vy -= 4.2 * dt;

      let hit = false;
      for (const target of this.targets) {
        if (!target.visible) continue;
        if (
          target.kind !== "bell" &&
          target.kind !== "trap_lever" &&
          target.kind !== "frosted_lantern" &&
          target.kind !== "peace_table"
        ) {
          continue;
        }
        const dist = Math.hypot(ball.x - target.x, ball.y - target.y, ball.z - target.z);
        if (dist <= target.radius + 0.5) {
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
        if (this.bellNextOrder > 3) {
          this.completeQuest("jingle_bells");
        }
      } else if (!target.activated) {
        // Forgiving retry: reset sequence gently and hint the child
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
      this.dialogue = STORY_CARDS.qb_lever_popped;
      this.pushSound("discover");
      return;
    }

    if (target.kind === "frosted_lantern" && this.questCStage === "melt_lanterns" && !target.activated) {
      target.activated = true;
      this.pushSound("fire_melt");
      this.checkQuestCLanternsComplete();
      return;
    }

    if (target.kind === "peace_table" && this.questBStage === "peace_table" && !target.activated) {
      target.activated = true;
      this.completeQuest("tom_jerry");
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

    if (this.ornamentsCollected.size >= 3 && !this.santaGateUnlocked) {
      this.santaGateUnlocked = true;
      this.dialogue = STORY_CARDS.santa_gate_unlocked;
    }

    this.setTrackedZone(this.pickRecommendedZone());
    this.saveDirty = true;
  }
}
