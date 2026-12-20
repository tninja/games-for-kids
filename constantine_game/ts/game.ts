import { tr, trFmt } from "./i18n";
import { getAct1Dialogue } from "./story";
import type {
  Act1Stage,
  ActId,
  CameraPreset,
  CaseStepItem,
  CombatPopup,
  DialogueLine,
  GamePhase,
  ImpactBurst,
  InteractableHint,
  LanguageMode,
  ObjectiveWaypoint,
  ProjectileEntity,
  RealmId,
  RelicId,
  SaveDataV1,
  SimEvent,
  SimInput,
  UpgradeLevels,
  UpgradeTrack,
  WorldTarget
} from "./types";
import {
  ANGELA_ACT1_POS,
  APARTMENT_MIRROR_POS,
  BEEMAN_BENCH_POS,
  CHAS_NPC_POS,
  DEFAULT_YAW,
  EYE_HEIGHT,
  HUB_SPAWN,
  PLAYER_RADIUS,
  UPGRADE_SPECS,
  WATER_CONDUITS,
  getForwardVector,
  getRightVector,
  resolveCircleWorldCollision
} from "./world";

const MOVE_SPEED_WALK = 7.4;
const MOVE_SPEED_ADS = 4.2;
const TRANSITION_DURATION = 1.2;
const ADS_BLEND_SPEED = 6.25; // ~0.16s full blend
const SOFT_LOCK_HIP_RAD = 0.26;
const SOFT_LOCK_ADS_RAD = 0.14;

export class ConstantineFpsSimulation {
  phase: GamePhase = "title";
  realm: RealmId = "la";
  realmBlend = 0; // 0 = Rainy LA, 1 = Fiery Hell
  transitionFrom: RealmId = "la";
  transitionTo: RealmId = "hell";
  transitionTimer = 0;
  entryConduitId = "conduit_act1";

  elapsed = 0;
  x = HUB_SPAWN.x;
  z = HUB_SPAWN.z;
  yaw = DEFAULT_YAW;
  pitch = 0;
  speed = 0;

  cameraPreset: CameraPreset = "normal";
  language: LanguageMode = "en";
  adsActive = false;
  adsBlend = 0;

  currentAct: ActId = "act1";
  completedActs: ActId[] = [];
  act1Stage: Act1Stage = "reach_apartment";
  firstHellDiveSeen = false;

  unlockedRelics: RelicId[] = ["sidearm"];
  activeRelic: RelicId = "sidearm";
  banishUnlocked = false;
  essence = 0;
  upgrades: UpgradeLevels = {
    firepower: 1,
    truesight: 1,
    soul_shield: 1,
    soul_anchor: 1
  };

  soulShield = 100;
  timeSinceDamaged = 10;
  soulAnchor = 22;

  fireCooldown = 0;
  recoilKick = 0;
  scanCooldown = 0;
  scanPulse = 0;
  hintTimer = 0;
  cameraShake = 0;
  lightningFlash = 0;
  private lightningCooldown = 9.5;
  hitMarkerTimer = 0;
  lastHitCrit = false;

  aimTargetId: string | null = null;
  aimTargetDistance = 0;
  nearbyInteractable: InteractableHint | null = null;

  dialogueId: string | null = null;
  dialogueQueue: DialogueLine[] = [];
  dialogueIndex = 0;
  dialogueReturnPhase: GamePhase = "explore";

  toastText = "";
  toastTimer = 0;
  muted = false;
  reducedMotion = false;

  shotsFired = 0;
  shotsHit = 0;
  enemiesBanished = 0;

  targets: WorldTarget[] = [];
  projectiles: ProjectileEntity[] = [];
  floatingPopups: CombatPopup[] = [];
  impactBursts: ImpactBurst[] = [];
  events: SimEvent[] = [];
  private nextProjectileId = 1;
  private nextFxId = 1;

  constructor() {
    this.resetWorldEntities();
  }

  get maxSoulShield(): number {
    return this.upgrades.soul_shield === 3 ? 175 : this.upgrades.soul_shield === 2 ? 135 : 100;
  }

  get shieldRegenDelay(): number {
    return this.upgrades.soul_shield === 3 ? 2.5 : this.upgrades.soul_shield === 2 ? 3.2 : 4.0;
  }

  get shieldRegenRate(): number {
    return this.upgrades.soul_shield === 3 ? 22 : this.upgrades.soul_shield === 2 ? 16 : 12;
  }

  get maxSoulAnchor(): number {
    return this.upgrades.soul_anchor === 3 ? 36 : this.upgrades.soul_anchor === 2 ? 28 : 22;
  }

  get beaconTimeBonus(): number {
    return this.upgrades.soul_anchor === 3 ? 12 : this.upgrades.soul_anchor === 2 ? 10 : 8;
  }

  get truesightRadius(): number {
    return this.upgrades.truesight === 3 ? 22 : this.upgrades.truesight === 2 ? 18 : 14;
  }

  get truesightMarkDuration(): number {
    return this.upgrades.truesight >= 2 ? 8 : 6;
  }

  get softLockConeRad(): number {
    return SOFT_LOCK_HIP_RAD + (SOFT_LOCK_ADS_RAD - SOFT_LOCK_HIP_RAD) * this.adsBlend;
  }

  get sidearmDamage(): number {
    return this.upgrades.firepower === 3 ? 30 : this.upgrades.firepower === 2 ? 22 : 16;
  }

  get shotgunDamage(): number {
    return this.upgrades.firepower === 3 ? 64 : this.upgrades.firepower === 2 ? 50 : 38;
  }

  get activeDialogueLine(): DialogueLine | null {
    if (this.phase !== "dialogue") return null;
    return this.dialogueQueue[this.dialogueIndex] || null;
  }

  get objectiveText(): string {
    const lang = this.language;
    if (this.act1Stage === "reach_apartment") {
      return trFmt(lang, "objReachApt");
    }
    if (this.act1Stage === "scan_anomalies") {
      const done = this.targets.filter((t) => t.kind === "anomaly" && t.destroyed).length;
      return trFmt(lang, "objScanAnomalies", { done });
    }
    if (this.act1Stage === "sever_hell_chains") {
      const done = this.targets.filter((t) => t.kind === "hell_chain" && t.destroyed).length;
      if (this.realm === "la") {
        return trFmt(lang, "objDiveHell");
      }
      return trFmt(lang, "objSeverChains", { done });
    }
    if (this.act1Stage === "banish_possessor") {
      if (this.realm === "hell") {
        return trFmt(lang, "objReturnLa");
      }
      return trFmt(lang, "objBanishShade");
    }
    return trFmt(lang, "objAct1Done");
  }

  get objectivePoint(): { x: number; z: number } {
    const wp = this.objectiveWaypoint;
    return { x: wp.x, z: wp.z };
  }

  get objectiveWaypoint(): ObjectiveWaypoint {
    const lang = this.language;
    if (this.act1Stage === "reach_apartment") {
      return {
        x: -44,
        y: 2.8,
        z: -22,
        label: trFmt(lang, "wpCourtyardLabel"),
        actionTag: trFmt(lang, "wpCourtyardTag")
      };
    }
    if (this.act1Stage === "scan_anomalies") {
      const next = this.targets.find((t) => t.kind === "anomaly" && !t.destroyed);
      if (next) {
        return {
          x: next.x,
          y: next.y + 1.1,
          z: next.z,
          label: trFmt(lang, "wpAnomalyLabel"),
          actionTag: trFmt(lang, "wpAnomalyTag")
        };
      }
      return {
        x: -44,
        y: 2.5,
        z: -22,
        label: trFmt(lang, "wpCourtyardLabel"),
        actionTag: trFmt(lang, "wpAnomalyTag")
      };
    }
    if (this.act1Stage === "sever_hell_chains") {
      if (this.realm === "la") {
        return {
          x: -41.5,
          y: 2.0,
          z: -18.5,
          label: trFmt(lang, "wpBasinLabel"),
          actionTag: trFmt(lang, "wpBasinEnterTag")
        };
      }
      const chain = this.targets.find((t) => t.kind === "hell_chain" && !t.destroyed);
      if (chain) {
        return {
          x: chain.x,
          y: chain.y + 1.2,
          z: chain.z,
          label: trFmt(lang, "wpChainLabel"),
          actionTag: trFmt(lang, "wpChainTag")
        };
      }
    }
    if (this.act1Stage === "banish_possessor") {
      if (this.realm === "hell") {
        return {
          x: -41.5,
          y: 2.0,
          z: -18.5,
          label: trFmt(lang, "wpBasinReturnLabel"),
          actionTag: trFmt(lang, "wpBasinReturnTag")
        };
      }
      const shade = this.targets.find((t) => t.id === "act1_possessor");
      if (shade && !shade.destroyed) {
        return {
          x: shade.x,
          y: shade.y + 1.4,
          z: shade.z,
          label: trFmt(lang, "wpShadeLabel"),
          actionTag:
            shade.exposedTimer > 0
              ? trFmt(lang, "wpShadeExposedTag")
              : trFmt(lang, "wpShadeScanTag")
        };
      }
      return {
        x: APARTMENT_MIRROR_POS.x,
        y: 2.6,
        z: APARTMENT_MIRROR_POS.z,
        label: trFmt(lang, "wpMirrorLabel"),
        actionTag: trFmt(lang, "wpMirrorTag")
      };
    }
    return {
      x: BEEMAN_BENCH_POS.x,
      y: 2.0,
      z: BEEMAN_BENCH_POS.z,
      label: trFmt(lang, "wpBenchLabel"),
      actionTag: trFmt(lang, "wpBenchTag")
    };
  }

  get caseSteps(): CaseStepItem[] {
    const lang = this.language;
    const anomaliesDone = this.targets.filter((t) => t.kind === "anomaly" && t.destroyed).length;
    const chainsDone = this.targets.filter((t) => t.kind === "hell_chain" && t.destroyed).length;
    const stageOrder: Act1Stage[] = [
      "reach_apartment",
      "scan_anomalies",
      "sever_hell_chains",
      "banish_possessor",
      "complete"
    ];
    const idx = stageOrder.indexOf(this.act1Stage);
    return [
      {
        id: "step_reach",
        text: trFmt(lang, "step1"),
        status: idx > 0 ? "done" : "active"
      },
      {
        id: "step_scan",
        text: trFmt(lang, "step2", { done: anomaliesDone }),
        status: idx > 1 ? "done" : idx === 1 ? "active" : "pending"
      },
      {
        id: "step_chains",
        text: trFmt(lang, "step3", { done: chainsDone }),
        status: idx > 2 ? "done" : idx === 2 ? "active" : "pending"
      },
      {
        id: "step_banish",
        text: trFmt(lang, "step4"),
        status: idx > 3 ? "done" : idx === 3 ? "active" : "pending"
      }
    ];
  }

  get activeTipText(): string {
    const lang = this.language;
    if (this.nearbyInteractable) {
      if (this.nearbyInteractable.kind === "conduit") {
        return this.realm === "la"
          ? trFmt(lang, "tipConduitToHell")
          : trFmt(lang, "tipConduitToLa");
      }
      if (this.nearbyInteractable.kind === "beeman_bench") {
        return trFmt(lang, "tipBench");
      }
    }

    if (this.act1Stage === "reach_apartment") {
      return trFmt(lang, "tipReachApt");
    }
    if (this.act1Stage === "scan_anomalies") {
      return trFmt(lang, "tipScanAnomalies");
    }
    if (this.act1Stage === "sever_hell_chains") {
      return this.realm === "la" ? trFmt(lang, "tipDiveHell") : trFmt(lang, "tipInHell");
    }
    if (this.act1Stage === "banish_possessor") {
      return this.realm === "hell" ? trFmt(lang, "tipReturnLa") : trFmt(lang, "tipBanishShade");
    }
    return trFmt(lang, "tipFreeRoam");
  }

  setLanguage(lang: LanguageMode): void {
    this.language = lang;
    this.refreshTargetLabels();
    if (this.phase === "dialogue" && this.dialogueId) {
      this.dialogueQueue = getAct1Dialogue(this.dialogueId, this.language);
    }
    this.updateNearbyInteractable();
  }

  toggleLanguage(): LanguageMode {
    const next: LanguageMode = this.language === "en" ? "zh" : "en";
    this.setLanguage(next);
    return next;
  }

  private refreshTargetLabels(): void {
    const lang = this.language;
    for (const t of this.targets) {
      if (t.kind === "anomaly") t.label = tr(lang, "targetAnomaly");
      else if (t.kind === "hell_chain") t.label = tr(lang, "targetChain");
      else if (t.kind === "hell_beacon") t.label = tr(lang, "targetBeacon");
      else if (t.kind === "enemy") t.label = tr(lang, "targetPossessor");
      else if (t.kind === "training_dummy") t.label = tr(lang, "targetWard");
    }
  }

  triggerHintPulse(): void {
    this.hintTimer = 5.5;
    this.scanPulse = Math.max(this.scanPulse, 0.72);
    this.events.push({ type: "hint_pulse", x: this.x, y: EYE_HEIGHT, z: this.z });
    const wp = this.objectiveWaypoint;
    const dist = Math.round(Math.hypot(wp.x - this.x, wp.z - this.z));
    this.showToast(trFmt(this.language, "hintToast", { label: wp.label, dist, tag: wp.actionTag }));
  }

  private addPopup(x: number, y: number, z: number, text: string, color: string): void {
    this.floatingPopups.push({
      id: this.nextFxId++,
      x,
      y,
      z,
      text,
      color,
      ttl: 1.15,
      maxTtl: 1.15
    });
    if (this.floatingPopups.length > 16) this.floatingPopups.shift();
  }

  private addImpactBurst(x: number, y: number, z: number, color: number, maxRadius = 1.6): void {
    this.impactBursts.push({
      id: this.nextFxId++,
      x,
      y,
      z,
      color,
      ttl: 0.36,
      maxTtl: 0.36,
      maxRadius
    });
    if (this.impactBursts.length > 18) this.impactBursts.shift();
  }

  addCameraShake(amount: number): void {
    if (this.reducedMotion) return;
    this.cameraShake = Math.min(1.0, this.cameraShake + amount);
  }

  resetWorldEntities(): void {
    this.projectiles = [];
    this.floatingPopups = [];
    this.impactBursts = [];
    this.targets = [
      {
        id: "act1_anomaly_1",
        kind: "anomaly",
        label: "Spectral Anomaly",
        realm: "la",
        x: -46.5,
        y: 1.5,
        z: -16.5,
        radius: 1.2,
        hp: 1,
        maxHp: 1,
        visible: true,
        destroyed: false,
        exposedTimer: 0,
        stunTimer: 0,
        hitFlash: 0,
        disguised: true,
        weakPointY: 1.5,
        attackCooldown: 0,
        homeX: -46.5,
        homeZ: -16.5
      },
      {
        id: "act1_anomaly_2",
        kind: "anomaly",
        label: "Spectral Anomaly",
        realm: "la",
        x: -49.5,
        y: 1.5,
        z: -24.5,
        radius: 1.2,
        hp: 1,
        maxHp: 1,
        visible: true,
        destroyed: false,
        exposedTimer: 0,
        stunTimer: 0,
        hitFlash: 0,
        disguised: true,
        weakPointY: 1.5,
        attackCooldown: 0,
        homeX: -49.5,
        homeZ: -24.5
      },
      {
        id: "act1_chain_1",
        kind: "hell_chain",
        label: "Possession Chain",
        realm: "hell",
        x: -51.5,
        y: 2.0,
        z: -31.5,
        radius: 1.15,
        hp: 32,
        maxHp: 32,
        visible: false,
        destroyed: false,
        exposedTimer: 0,
        stunTimer: 0,
        hitFlash: 0,
        disguised: false,
        weakPointY: 2.3,
        attackCooldown: 0,
        homeX: -51.5,
        homeZ: -31.5
      },
      {
        id: "act1_chain_2",
        kind: "hell_chain",
        label: "Possession Chain",
        realm: "hell",
        x: -44.0,
        y: 2.0,
        z: -31.0,
        radius: 1.15,
        hp: 32,
        maxHp: 32,
        visible: false,
        destroyed: false,
        exposedTimer: 0,
        stunTimer: 0,
        hitFlash: 0,
        disguised: false,
        weakPointY: 2.3,
        attackCooldown: 0,
        homeX: -44.0,
        homeZ: -31.0
      },
      {
        id: "act1_hell_beacon",
        kind: "hell_beacon",
        label: "Hell Beacon",
        realm: "hell",
        x: -47.5,
        y: 1.8,
        z: -28.0,
        radius: 1.0,
        hp: 16,
        maxHp: 16,
        visible: true,
        destroyed: false,
        exposedTimer: 0,
        stunTimer: 0,
        hitFlash: 0,
        disguised: false,
        weakPointY: 2.0,
        attackCooldown: 0,
        homeX: -47.5,
        homeZ: -28.0
      },
      {
        id: "act1_possessor",
        kind: "enemy",
        label: "Possessor Shade",
        realm: "la",
        x: -49.5,
        y: 1.75,
        z: -21.5,
        radius: 1.15,
        hp: 65,
        maxHp: 65,
        visible: false,
        destroyed: false,
        exposedTimer: 0,
        stunTimer: 0,
        hitFlash: 0,
        disguised: true,
        weakPointY: 2.15,
        attackCooldown: 1.8,
        homeX: -49.5,
        homeZ: -21.5
      },
      {
        id: "hub_ward_dummy",
        kind: "training_dummy",
        label: "Alley Shadow Ward",
        realm: "both",
        x: -4.5,
        y: 1.6,
        z: -12.0,
        radius: 1.0,
        hp: 60,
        maxHp: 60,
        visible: true,
        destroyed: false,
        exposedTimer: 0,
        stunTimer: 0,
        hitFlash: 0,
        disguised: false,
        weakPointY: 1.95,
        attackCooldown: 0,
        homeX: -4.5,
        homeZ: -12.0
      }
    ];
    this.refreshTargetLabels();
  }

  startNewGame(): void {
    this.phase = "prologue";
    this.realm = "la";
    this.realmBlend = 0;
    this.transitionTimer = 0;
    this.x = HUB_SPAWN.x;
    this.z = HUB_SPAWN.z;
    this.yaw = DEFAULT_YAW;
    this.pitch = 0;
    this.act1Stage = "reach_apartment";
    this.firstHellDiveSeen = false;
    this.currentAct = "act1";
    this.completedActs = [];
    this.unlockedRelics = ["sidearm"];
    this.activeRelic = "sidearm";
    this.banishUnlocked = false;
    this.essence = 0;
    this.upgrades = { firepower: 1, truesight: 1, soul_shield: 1, soul_anchor: 1 };
    this.soulShield = this.maxSoulShield;
    this.soulAnchor = this.maxSoulAnchor;
    this.shotsFired = 0;
    this.shotsHit = 0;
    this.enemiesBanished = 0;
    this.resetWorldEntities();
  }

  enterCityFromPrologue(): void {
    if (this.phase !== "prologue") return;
    this.phase = "explore";
    this.openDialogueById("hub_intro", "explore");
  }

  applySaveData(save: SaveDataV1): void {
    this.currentAct = save.currentAct;
    this.completedActs = [...save.completedActs];
    this.unlockedRelics = save.unlockedRelics.includes("sidearm")
      ? [...save.unlockedRelics]
      : ["sidearm", ...save.unlockedRelics];
    this.banishUnlocked = save.banishUnlocked;
    this.essence = save.essence;
    this.upgrades = { ...save.upgrades };
    this.activeRelic = this.unlockedRelics.includes(save.activeRelic) ? save.activeRelic : "sidearm";
    this.cameraPreset = save.cameraPreset;
    this.language = save.language || "en";
    this.muted = save.muted;
    this.reducedMotion = save.reducedMotion;
    this.soulShield = this.maxSoulShield;
    this.soulAnchor = this.maxSoulAnchor;
    this.realm = "la";
    this.realmBlend = 0;
    this.x = HUB_SPAWN.x;
    this.z = HUB_SPAWN.z;
    this.yaw = DEFAULT_YAW;
    this.pitch = 0;
    this.resetWorldEntities();

    if (this.completedActs.includes("act1")) {
      this.act1Stage = "complete";
      for (const t of this.targets) {
        if (t.id.startsWith("act1_")) {
          t.destroyed = true;
          t.visible = false;
        }
      }
    } else {
      this.act1Stage = "reach_apartment";
    }
    this.phase = "explore";
  }

  toSaveData(): SaveDataV1 {
    return {
      version: 1,
      currentAct: this.currentAct,
      completedActs: [...this.completedActs],
      unlockedRelics: [...this.unlockedRelics],
      banishUnlocked: this.banishUnlocked,
      essence: this.essence,
      upgrades: { ...this.upgrades },
      activeRelic: this.activeRelic,
      cameraPreset: this.cameraPreset,
      language: this.language,
      muted: this.muted,
      reducedMotion: this.reducedMotion
    };
  }

  replayAct1(): void {
    this.realm = "la";
    this.realmBlend = 0;
    this.x = -33.5;
    this.z = -17.5;
    this.yaw = Math.PI * 0.5;
    this.pitch = 0;
    this.act1Stage = "scan_anomalies";
    this.soulShield = this.maxSoulShield;
    this.soulAnchor = this.maxSoulAnchor;
    this.resetWorldEntities();
    this.phase = "explore";
    this.showToast(trFmt(this.language, "toastAct1Reset"));
  }

  enterFreeRoam(): void {
    this.phase = "explore";
    this.realm = "la";
    this.realmBlend = 0;
    this.showToast(trFmt(this.language, "toastFreeRoam"));
  }

  cycleCameraPreset(): CameraPreset {
    const order: CameraPreset[] = ["close", "normal", "wide"];
    const next = order[(order.indexOf(this.cameraPreset) + 1) % order.length];
    this.cameraPreset = next;
    return next;
  }

  switchRelic(relic: RelicId): boolean {
    if (!this.unlockedRelics.includes(relic)) return false;
    this.activeRelic = relic;
    return true;
  }

  cycleRelic(): RelicId {
    const idx = this.unlockedRelics.indexOf(this.activeRelic);
    const next = this.unlockedRelics[(idx + 1) % this.unlockedRelics.length];
    this.activeRelic = next;
    return next;
  }

  openDialogueById(id: string, returnPhase: GamePhase = "explore"): void {
    const lines = getAct1Dialogue(id, this.language);
    if (!lines.length) return;
    this.dialogueId = id;
    this.openDialogue(lines, returnPhase);
  }

  openDialogue(lines: DialogueLine[], returnPhase: GamePhase = "explore"): void {
    if (!lines.length) return;
    this.dialogueQueue = lines;
    this.dialogueIndex = 0;
    this.dialogueReturnPhase = returnPhase;
    this.phase = "dialogue";
    this.adsActive = false;
    this.events.push({ type: "dialogue_open" });
  }

  advanceDialogue(): void {
    if (this.phase !== "dialogue") return;
    this.dialogueIndex += 1;
    if (this.dialogueIndex >= this.dialogueQueue.length) {
      this.dialogueId = null;
      this.dialogueQueue = [];
      this.dialogueIndex = 0;
      this.phase = this.dialogueReturnPhase;
    }
  }

  openUpgradeBench(): void {
    if (this.phase !== "explore") return;
    this.phase = "upgrade_bench";
    this.adsActive = false;
  }

  closeUpgradeBench(): void {
    if (this.phase === "upgrade_bench") {
      this.phase = "explore";
    }
  }

  getUpgradeCost(track: UpgradeTrack): number | null {
    const level = this.upgrades[track];
    if (level >= 3) return null;
    const spec = UPGRADE_SPECS.find((s) => s.id === track);
    if (!spec) return null;
    return level === 1 ? spec.costs[0] : spec.costs[1];
  }

  buyUpgrade(track: UpgradeTrack): boolean {
    const cost = this.getUpgradeCost(track);
    if (cost === null || this.essence < cost) return false;
    this.essence -= cost;
    const nextLevel = (this.upgrades[track] + 1) as 2 | 3;
    this.upgrades[track] = nextLevel;
    if (track === "soul_shield") {
      this.soulShield = this.maxSoulShield;
    }
    if (track === "soul_anchor") {
      this.soulAnchor = this.maxSoulAnchor;
    }
    this.events.push({ type: "upgrade_bought", label: track });
    const trackNameKey =
      track === "firepower"
        ? "upgradeFirepowerTitle"
        : track === "truesight"
          ? "upgradeTruesightTitle"
          : track === "soul_shield"
            ? "upgradeShieldTitle"
            : "upgradeAnchorTitle";
    this.showToast(
      trFmt(this.language, "toastUpgraded", {
        name: tr(this.language, trackNameKey),
        lvl: nextLevel
      })
    );
    return true;
  }

  showToast(text: string): void {
    this.toastText = text;
    this.toastTimer = 3.2;
  }

  drainEvents(): SimEvent[] {
    if (!this.events.length) return [];
    const copy = this.events;
    this.events = [];
    return copy;
  }

  step(dtRaw: number, input: SimInput = {}): void {
    const dt = Math.min(0.1, Math.max(0, dtRaw));
    this.elapsed += dt;

    if (this.toastTimer > 0) this.toastTimer = Math.max(0, this.toastTimer - dt);
    if (this.fireCooldown > 0) this.fireCooldown = Math.max(0, this.fireCooldown - dt);
    if (this.scanCooldown > 0) this.scanCooldown = Math.max(0, this.scanCooldown - dt);
    if (this.scanPulse > 0) this.scanPulse = Math.max(0, this.scanPulse - dt * 1.15);
    if (this.hintTimer > 0) this.hintTimer = Math.max(0, this.hintTimer - dt);
    if (this.cameraShake > 0) this.cameraShake = Math.max(0, this.cameraShake - dt * 2.8);
    if (this.lightningFlash > 0) this.lightningFlash = Math.max(0, this.lightningFlash - dt * 2.6);
    if (this.recoilKick > 0) this.recoilKick = Math.max(0, this.recoilKick - dt * 6.0);
    if (this.hitMarkerTimer > 0) this.hitMarkerTimer = Math.max(0, this.hitMarkerTimer - dt);

    // Update combat popups & impact shockwaves
    for (let i = this.floatingPopups.length - 1; i >= 0; i -= 1) {
      const pop = this.floatingPopups[i];
      pop.ttl -= dt;
      pop.y += dt * 1.15;
      if (pop.ttl <= 0) this.floatingPopups.splice(i, 1);
    }
    for (let i = this.impactBursts.length - 1; i >= 0; i -= 1) {
      this.impactBursts[i].ttl -= dt;
      if (this.impactBursts[i].ttl <= 0) this.impactBursts.splice(i, 1);
    }

    // Periodic dramatic lightning & thunder in Rainy LA
    if (this.phase === "explore" && this.realm === "la") {
      this.lightningCooldown -= dt;
      if (this.lightningCooldown <= 0) {
        this.lightningCooldown = 14 + ((Math.floor(this.elapsed * 7) % 9) * 1.1);
        this.lightningFlash = 1.0;
        this.addCameraShake(0.18);
        this.events.push({ type: "lightning_thunder" });
      }
    }

    if (input.cycleCamera) this.cycleCameraPreset();
    if (input.switchRelic) this.switchRelic(input.switchRelic);

    if (this.phase === "realm_transition") {
      this.stepRealmTransition(dt);
      return;
    }

    if (this.phase !== "explore") {
      this.speed = 0;
      this.adsActive = false;
      this.adsBlend = Math.max(0, this.adsBlend - dt * ADS_BLEND_SPEED);
      return;
    }

    // Look & ADS blend
    if (input.turnDelta) this.yaw += input.turnDelta;
    if (input.pitchDelta) {
      this.pitch = Math.max(-0.34, Math.min(0.46, this.pitch + input.pitchDelta));
    }
    this.adsActive = Boolean(input.ads);
    const adsTarget = this.adsActive ? 1 : 0;
    if (this.adsBlend < adsTarget) {
      this.adsBlend = Math.min(1, this.adsBlend + dt * ADS_BLEND_SPEED);
    } else if (this.adsBlend > adsTarget) {
      this.adsBlend = Math.max(0, this.adsBlend - dt * ADS_BLEND_SPEED);
    }

    // Movement
    const fwdIn = Math.max(-1, Math.min(1, input.forward || 0));
    const strafeIn = Math.max(-1, Math.min(1, input.strafe || 0));
    const mag = Math.hypot(fwdIn, strafeIn);
    const moveSpeed = MOVE_SPEED_WALK + (MOVE_SPEED_ADS - MOVE_SPEED_WALK) * this.adsBlend;
    if (mag > 0.01) {
      const nf = fwdIn / Math.max(1, mag);
      const ns = strafeIn / Math.max(1, mag);
      const fwd = getForwardVector(this.yaw);
      const right = getRightVector(this.yaw);
      const vx = (fwd.x * nf + right.x * ns) * moveSpeed;
      const vz = (fwd.z * nf + right.z * ns) * moveSpeed;
      const next = resolveCircleWorldCollision(
        this.x + vx * dt,
        this.z + vz * dt,
        PLAYER_RADIUS,
        this.realm
      );
      this.speed = Math.hypot(next.x - this.x, next.z - this.z) / Math.max(0.001, dt);
      this.x = next.x;
      this.z = next.z;
    } else {
      this.speed = 0;
    }

    // Soul Shield out-of-combat regen
    this.timeSinceDamaged += dt;
    if (this.timeSinceDamaged >= this.shieldRegenDelay && this.soulShield < this.maxSoulShield) {
      this.soulShield = Math.min(this.maxSoulShield, this.soulShield + this.shieldRegenRate * dt);
    }

    // Hell Soul Anchor countdown
    if (this.realm === "hell") {
      this.soulAnchor = Math.max(0, this.soulAnchor - dt);
      if (this.soulAnchor <= 0) {
        this.handleSoulAnchorExpired();
        return;
      }
    }

    // Update targets, soft aim-assist & interactables
    this.updateTargetsAndAi(dt);
    this.updateProjectiles(dt);
    this.updateAimTarget();
    this.updateNearbyInteractable();

    // Actions
    if (input.scan) this.triggerTruesightScan();
    if (input.hint) this.triggerHintPulse();
    if (input.fire) this.triggerPrimaryFire();
    if (input.interact) this.triggerInteract();

    // Act 1 arrival check (only in Rainy LA when freely exploring)
    if (
      this.phase === "explore" &&
      this.realm === "la" &&
      this.act1Stage === "reach_apartment" &&
      Math.hypot(this.x - -44, this.z - -22) <= 16.5
    ) {
      this.act1Stage = "scan_anomalies";
      this.openDialogueById("apartment_arrived", "explore");
    }
  }

  private stepRealmTransition(dt: number): void {
    this.transitionTimer += dt;
    const progress = Math.min(1, this.transitionTimer / TRANSITION_DURATION);
    const startVal = this.transitionFrom === "hell" ? 1 : 0;
    const endVal = this.transitionTo === "hell" ? 1 : 0;
    this.realmBlend = startVal + (endVal - startVal) * progress;

    if (progress >= 1) {
      this.realm = this.transitionTo;
      this.realmBlend = endVal;
      this.phase = "explore";
      this.events.push({ type: "realm_shift_done", label: this.realm });
      if (this.realm === "hell") {
        this.soulAnchor = this.maxSoulAnchor;
        if (!this.firstHellDiveSeen) {
          this.firstHellDiveSeen = true;
          this.openDialogueById("first_hell_dive", "explore");
        } else {
          this.showToast(trFmt(this.language, "toastInHell"));
        }
      } else {
        this.soulAnchor = this.maxSoulAnchor;
        this.showToast(trFmt(this.language, "toastBackLa"));
      }
    }
  }

  beginRealmTransition(conduitId: string): boolean {
    const conduit = WATER_CONDUITS.find((c) => c.id === conduitId);
    if (!conduit) return false;
    if (Math.hypot(this.x - conduit.x, this.z - conduit.z) > conduit.radius + 0.5) {
      return false;
    }
    this.entryConduitId = conduit.id;
    this.transitionFrom = this.realm;
    this.transitionTo = this.realm === "la" ? "hell" : "la";
    this.transitionTimer = 0;
    this.phase = "realm_transition";
    this.adsActive = false;
    this.addCameraShake(0.42);
    this.addImpactBurst(conduit.x, 0.5, conduit.z, this.transitionTo === "hell" ? 0xff5a24 : 0x5ed4f6, 3.8);
    this.events.push({
      type: "realm_shift_start",
      x: conduit.x,
      y: 0.4,
      z: conduit.z,
      label: this.transitionTo
    });
    return true;
  }

  private handleSoulAnchorExpired(): void {
    const conduit = WATER_CONDUITS.find((c) => c.id === this.entryConduitId) || WATER_CONDUITS[0];
    this.realm = "la";
    this.realmBlend = 0;
    this.x = conduit.x + 1.4;
    this.z = conduit.z + 1.4;
    this.soulAnchor = this.maxSoulAnchor;
    this.applyPlayerDamage(20);
    this.events.push({ type: "anchor_expired", x: this.x, y: EYE_HEIGHT, z: this.z });
    this.showToast(trFmt(this.language, "toastAnchorExpired"));
  }

  triggerTruesightScan(): boolean {
    if (this.scanCooldown > 0) return false;
    this.scanCooldown = 2.5;
    this.scanPulse = 1.0;
    this.events.push({ type: "truesight_scan", x: this.x, y: EYE_HEIGHT, z: this.z });

    const radius = this.truesightRadius;
    let anomaliesScanned = 0;
    let enemiesExposed = 0;

    for (const t of this.targets) {
      if (t.destroyed || !t.visible) continue;
      if (t.realm !== "both" && t.realm !== this.realm) continue;
      const dist = Math.hypot(t.x - this.x, t.z - this.z);
      if (dist > radius) continue;

      if (t.kind === "anomaly" && this.act1Stage === "scan_anomalies") {
        t.destroyed = true;
        t.visible = false;
        this.essence += 15;
        anomaliesScanned += 1;
        this.addImpactBurst(t.x, t.y, t.z, 0x62d9ff, 2.4);
        this.addPopup(t.x, t.y + 0.8, t.z, trFmt(this.language, "popAnomaly"), "#7be8ff");
      } else if (t.kind === "enemy" || t.kind === "training_dummy") {
        t.exposedTimer = this.truesightMarkDuration;
        t.disguised = false;
        if (this.upgrades.truesight === 3) {
          t.stunTimer = 1.2;
        }
        enemiesExposed += 1;
        this.addImpactBurst(t.x, t.y, t.z, 0xf6c95e, 2.2);
        this.addPopup(t.x, t.y + 1.1, t.z, trFmt(this.language, "popExposed"), "#ffe07d");
      }
    }

    if (anomaliesScanned > 0) {
      const remaining = this.targets.filter((t) => t.kind === "anomaly" && !t.destroyed).length;
      if (remaining === 0) {
        this.act1Stage = "sever_hell_chains";
        for (const c of this.targets) {
          if (c.kind === "hell_chain") c.visible = true;
        }
        this.openDialogueById("anomalies_cleared", "explore");
      } else {
        this.showToast(trFmt(this.language, "toastAnomalyLeft", { left: remaining }));
      }
    } else if (enemiesExposed > 0) {
      this.showToast(trFmt(this.language, "toastExposed"));
    } else {
      this.showToast(trFmt(this.language, "toastLighterPulse"));
    }

    return true;
  }

  triggerPrimaryFire(): boolean {
    if (this.fireCooldown > 0) return false;

    const isShotgun = this.activeRelic === "shotgun";
    this.fireCooldown = isShotgun ? 0.85 : 0.3;
    this.recoilKick = isShotgun ? 1.0 : 0.48;
    this.addCameraShake(isShotgun ? 0.46 : 0.16);
    this.shotsFired += 1;

    const fwd = getForwardVector(this.yaw);
    const right = getRightVector(this.yaw);
    const spawnX = this.x + fwd.x * 0.95 + right.x * 0.28;
    const spawnY = EYE_HEIGHT - 0.16;
    const spawnZ = this.z + fwd.z * 0.95 + right.z * 0.28;

    this.events.push({
      type: isShotgun ? "fire_shotgun" : "fire_sidearm",
      x: spawnX,
      y: spawnY,
      z: spawnZ
    });

    const maxRange = isShotgun ? 13.5 : 30.0;
    const baseDmg = isShotgun ? this.shotgunDamage : this.sidearmDamage;

    // Resolve deterministic hit on soft-locked target within range first so tracer lands accurately
    const locked = this.aimTargetId
      ? this.targets.find((t) => t.id === this.aimTargetId && !t.destroyed && t.visible)
      : null;

    // Spawn sleek golden tracer bolts
    const pelletOffsets = isShotgun ? [-0.14, -0.07, 0, 0.07, 0.14] : [0];
    const boltTtl = isShotgun ? 0.22 : 0.28;
    for (const spread of pelletOffsets) {
      const a = this.yaw + spread;
      const pf = getForwardVector(a);
      let vx = pf.x * (isShotgun ? 48 : 68);
      let vy = Math.sin(this.pitch) * 24;
      let vz = pf.z * (isShotgun ? 48 : 68);
      if (locked && this.aimTargetDistance <= maxRange && spread === 0) {
        const d = Math.max(0.5, this.aimTargetDistance);
        vx = ((locked.x - spawnX) / d) * 68;
        vy = ((locked.y - spawnY) / d) * 68;
        vz = ((locked.z - spawnZ) / d) * 68;
      }
      this.projectiles.push({
        id: this.nextProjectileId++,
        fromPlayer: true,
        relic: this.activeRelic,
        startX: spawnX,
        startY: spawnY,
        startZ: spawnZ,
        x: spawnX,
        y: spawnY,
        z: spawnZ,
        vx,
        vy,
        vz,
        ttl: boltTtl,
        maxTtl: boltTtl,
        damage: 0,
        hit: false
      });
    }

    if (locked && this.aimTargetDistance <= maxRange) {
      let dmg = baseDmg;
      let crit = false;
      if (locked.exposedTimer > 0) {
        dmg *= 1.4;
      }
      if (!isShotgun && this.adsBlend >= 0.65) {
        dmg *= 1.6;
        crit = true;
      }
      this.applyTargetDamage(locked, Math.round(dmg), crit, isShotgun);
    }

    return true;
  }

  private applyTargetDamage(
    target: WorldTarget,
    damage: number,
    crit: boolean,
    knockback: boolean
  ): void {
    this.shotsHit += 1;
    this.hitMarkerTimer = 0.22;
    this.lastHitCrit = crit;
    target.hp = Math.max(0, target.hp - damage);
    target.hitFlash = 0.2;

    if (knockback && target.kind === "enemy") {
      const dx = target.x - this.x;
      const dz = target.z - this.z;
      const d = Math.max(0.01, Math.hypot(dx, dz));
      const pushed = resolveCircleWorldCollision(
        target.x + (dx / d) * 1.4,
        target.z + (dz / d) * 1.4,
        target.radius,
        this.realm
      );
      target.x = pushed.x;
      target.z = pushed.z;
    }

    this.events.push({
      type: crit ? "crit_hit" : "hit_target",
      x: target.x,
      y: target.y,
      z: target.z,
      label: target.id
    });
    this.addImpactBurst(target.x, target.y, target.z, crit ? 0xffe478 : 0xffaa44, crit ? 2.1 : 1.3);
    this.addPopup(
      target.x,
      target.y + 0.9,
      target.z,
      crit ? trFmt(this.language, "popCrit", { dmg: damage }) : `${damage}`,
      crit ? "#ffe478" : "#ffffff"
    );

    if (target.hp > 0) return;

    if (target.kind === "training_dummy") {
      target.hp = target.maxHp;
      this.addImpactBurst(target.x, target.y, target.z, 0xf6c95e, 2.8);
      this.addPopup(target.x, target.y + 1.2, target.z, trFmt(this.language, "popWard"), "#ffe69a");
      this.showToast(trFmt(this.language, "toastWardReset"));
      return;
    }

    target.destroyed = true;
    target.visible = false;

    if (target.kind === "hell_beacon") {
      const bonus = this.beaconTimeBonus;
      this.soulAnchor = Math.min(this.maxSoulAnchor, this.soulAnchor + bonus);
      this.essence += 15;
      this.addCameraShake(0.32);
      this.addImpactBurst(target.x, target.y, target.z, 0xffe066, 3.2);
      this.addPopup(target.x, target.y + 1.1, target.z, trFmt(this.language, "popAnchor", { bonus }), "#ffe066");
      this.events.push({ type: "destroy_beacon", x: target.x, y: target.y, z: target.z });
      this.showToast(trFmt(this.language, "toastBeaconBroken", { bonus }));
      return;
    }

    if (target.kind === "hell_chain") {
      this.essence += 20;
      this.addCameraShake(0.5);
      this.addImpactBurst(target.x, target.y, target.z, 0xff5a24, 3.4);
      this.addPopup(target.x, target.y + 1.2, target.z, trFmt(this.language, "popChain"), "#ff8e53");
      this.events.push({ type: "destroy_chain", x: target.x, y: target.y, z: target.z });
      const remaining = this.targets.filter((t) => t.kind === "hell_chain" && !t.destroyed).length;
      if (remaining === 0 && this.act1Stage === "sever_hell_chains") {
        this.act1Stage = "banish_possessor";
        const shade = this.targets.find((t) => t.id === "act1_possessor");
        if (shade) {
          shade.visible = true;
          shade.destroyed = false;
          shade.hp = shade.maxHp;
        }
        this.openDialogueById("chains_severed", "explore");
      } else {
        this.showToast(trFmt(this.language, "toastChainLeft", { left: remaining }));
      }
      return;
    }

    if (target.kind === "enemy") {
      this.enemiesBanished += 1;
      this.essence += 75;
      this.addCameraShake(0.65);
      this.addImpactBurst(target.x, target.y, target.z, 0xffe680, 4.4);
      this.addPopup(target.x, target.y + 1.3, target.z, trFmt(this.language, "popBanished"), "#ffe69a");
      this.events.push({ type: "banish_enemy", x: target.x, y: target.y, z: target.z });
      if (target.id === "act1_possessor") {
        this.completeAct1();
      }
    }
  }

  private completeAct1(): void {
    this.act1Stage = "complete";
    if (!this.completedActs.includes("act1")) {
      this.completedActs.push("act1");
    }
    if (!this.unlockedRelics.includes("shotgun")) {
      this.unlockedRelics.push("shotgun");
    }
    this.activeRelic = "shotgun";
    this.currentAct = "act2";
    this.events.push({ type: "act1_complete" });
    this.openDialogueById("act1_victory", "victory_finale");
  }

  triggerInteract(): boolean {
    this.updateNearbyInteractable();
    const hint = this.nearbyInteractable;
    if (!hint) return false;

    if (hint.kind === "conduit") {
      return this.beginRealmTransition(hint.id);
    }
    if (hint.kind === "beeman_bench") {
      this.openUpgradeBench();
      return true;
    }
    if (hint.kind === "chas_npc") {
      this.openDialogueById("chas_chat", "explore");
      return true;
    }
    if (hint.kind === "angela_npc") {
      this.openDialogueById("angela_chat", "explore");
      return true;
    }
    return false;
  }

  private applyPlayerDamage(amount: number): void {
    this.soulShield = Math.max(0, this.soulShield - amount);
    this.timeSinceDamaged = 0;
    this.addCameraShake(0.45);
    this.events.push({ type: "player_hit", x: this.x, y: EYE_HEIGHT, z: this.z });

    if (this.soulShield <= 0) {
      // Friendly checkpoint recovery: zero permadeath
      this.soulShield = this.maxSoulShield;
      this.realm = "la";
      this.realmBlend = 0;
      this.soulAnchor = this.maxSoulAnchor;
      this.x = -34.0;
      this.z = -18.0;
      this.events.push({ type: "player_ward_reset", x: this.x, y: EYE_HEIGHT, z: this.z });
      this.showToast(trFmt(this.language, "toastProtectiveWard"));
    }
  }

  private updateTargetsAndAi(dt: number): void {
    for (const t of this.targets) {
      if (t.exposedTimer > 0) t.exposedTimer = Math.max(0, t.exposedTimer - dt);
      if (t.stunTimer > 0) t.stunTimer = Math.max(0, t.stunTimer - dt);
      if (t.hitFlash > 0) t.hitFlash = Math.max(0, t.hitFlash - dt);

      if (t.destroyed || !t.visible || t.kind !== "enemy") continue;
      if (t.realm !== "both" && t.realm !== this.realm) continue;
      if (t.stunTimer > 0) continue;

      const dx = this.x - t.x;
      const dz = this.z - t.z;
      const dist = Math.hypot(dx, dz);

      // Float orbit around courtyard
      const orbitAngle = this.elapsed * 0.9;
      const targetX = t.homeX + Math.cos(orbitAngle) * 2.6;
      const targetZ = t.homeZ + Math.sin(orbitAngle) * 2.2;
      t.x += (targetX - t.x) * Math.min(1, dt * 1.8);
      t.z += (targetZ - t.z) * Math.min(1, dt * 1.8);

      t.attackCooldown -= dt;
      if (t.attackCooldown <= 0 && dist < 24 && dist > 1.5) {
        t.attackCooldown = 2.6;
        const speed = 11.5;
        this.projectiles.push({
          id: this.nextProjectileId++,
          fromPlayer: false,
          relic: "enemy_orb",
          startX: t.x,
          startY: t.y,
          startZ: t.z,
          x: t.x,
          y: t.y,
          z: t.z,
          vx: (dx / dist) * speed,
          vy: 0,
          vz: (dz / dist) * speed,
          ttl: 2.6,
          maxTtl: 2.6,
          damage: 14,
          hit: false
        });
      }
    }
  }

  private updateProjectiles(dt: number): void {
    const alive: ProjectileEntity[] = [];
    for (const p of this.projectiles) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      p.ttl -= dt;
      if (p.ttl <= 0 || p.hit) continue;

      if (!p.fromPlayer) {
        const distToPlayer = Math.hypot(p.x - this.x, p.z - this.z);
        if (distToPlayer <= PLAYER_RADIUS + 0.45) {
          p.hit = true;
          this.applyPlayerDamage(p.damage);
          continue;
        }
      }
      alive.push(p);
    }
    this.projectiles = alive;
  }

  private updateAimTarget(): void {
    const fwd = getForwardVector(this.yaw);
    const cone = this.softLockConeRad;
    let bestId: string | null = null;
    let bestScore = Infinity;
    let bestDist = 0;

    for (const t of this.targets) {
      if (t.destroyed || !t.visible) continue;
      if (t.kind === "anomaly") continue; // Anomalies are scanned with Gold Lighter
      if (t.realm !== "both" && t.realm !== this.realm) continue;
      const dx = t.x - this.x;
      const dz = t.z - this.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 0.4 || dist > 30) continue;

      const dot = (dx * fwd.x + dz * fwd.z) / dist;
      const angle = Math.acos(Math.max(-1, Math.min(1, dot)));
      if (angle <= cone) {
        const score = angle * 12 + dist * 0.15;
        if (score < bestScore) {
          bestScore = score;
          bestId = t.id;
          bestDist = dist;
        }
      }
    }

    this.aimTargetId = bestId;
    this.aimTargetDistance = bestDist;
  }

  private updateNearbyInteractable(): void {
    let best: InteractableHint | null = null;
    let bestDist = Infinity;

    for (const c of WATER_CONDUITS) {
      const d = Math.hypot(this.x - c.x, this.z - c.z);
      if (d <= c.radius && d < bestDist) {
        bestDist = d;
        const conduitName = tr(this.language, c.id === "conduit_hub" ? "conduitHub" : "conduitAct1");
        best = {
          id: c.id,
          kind: "conduit",
          label: trFmt(
            this.language,
            this.realm === "la" ? "promptConduitToHell" : "promptConduitToLa",
            { name: conduitName }
          ),
          x: c.x,
          z: c.z
        };
      }
    }

    if (this.realm === "la") {
      const dBench = Math.hypot(this.x - BEEMAN_BENCH_POS.x, this.z - BEEMAN_BENCH_POS.z);
      if (dBench <= 3.1 && dBench < bestDist) {
        bestDist = dBench;
        best = {
          id: "beeman_bench",
          kind: "beeman_bench",
          label: trFmt(this.language, "promptBench"),
          x: BEEMAN_BENCH_POS.x,
          z: BEEMAN_BENCH_POS.z
        };
      }

      const dChas = Math.hypot(this.x - CHAS_NPC_POS.x, this.z - CHAS_NPC_POS.z);
      if (dChas <= 3.0 && dChas < bestDist) {
        bestDist = dChas;
        best = {
          id: "chas_npc",
          kind: "chas_npc",
          label: trFmt(this.language, "promptChas"),
          x: CHAS_NPC_POS.x,
          z: CHAS_NPC_POS.z
        };
      }

      if (this.act1Stage === "complete") {
        const dAngela = Math.hypot(this.x - ANGELA_ACT1_POS.x, this.z - ANGELA_ACT1_POS.z);
        if (dAngela <= 3.2 && dAngela < bestDist) {
          bestDist = dAngela;
          best = {
            id: "angela_npc",
            kind: "angela_npc",
            label: trFmt(this.language, "promptAngela"),
            x: ANGELA_ACT1_POS.x,
            z: ANGELA_ACT1_POS.z
          };
        }
      }
    }

    this.nearbyInteractable = best;
  }
}
