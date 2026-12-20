import { pickLang, tr, trFmt } from "./i18n";
import {
  CONFESSION_LINES,
  DIALOGUE_SCRIPTS,
  MISSION_LINES,
  NARRATION_BEATS,
  type DialogueScriptId
} from "./narration";
import type {
  ActId,
  DialogueLine,
  EdgeWarnings,
  EnemyProjectile,
  FloatingPopup,
  FormId,
  GamePhase,
  GrappleAnchor,
  GrappleState,
  HazardRing,
  ImpactBurst,
  LocaleId,
  MouseSensId,
  MusicVolumeId,
  NarrationBeat,
  NarrationId,
  ObjectiveStep,
  ObjectiveWaypoint,
  Phase1Stage,
  SaveDataV1,
  SimEvent,
  SimInput,
  TpsPreset,
  TracerBolt,
  UpgradeLevels,
  UpgradeTrack,
  ViewMode,
  WeaponId,
  WorldTarget,
  ZoneId
} from "./types";
import {
  ADS_BLEND_DURATION,
  EYE_HEIGHT_HUMAN,
  EYE_HEIGHT_WOLF,
  PARIS_BELL_POS,
  PARIS_CRATE_SPAWNS,
  PARIS_GRAPPLE_ANCHORS,
  PARIS_HYDE_ARENA_SPAWN,
  PARIS_HYDE_LEDGE,
  PITCH_MAX,
  PITCH_MIN,
  PLAYER_RADIUS,
  UPGRADE_SPECS,
  VATICAN_ALTAR_POS,
  VATICAN_CARL_POS,
  VATICAN_CONFESSION_POS,
  VATICAN_DEPART_POS,
  VATICAN_GARGOYLE_POS,
  VIEW_BLEND_DURATION,
  WEAPON_ORDER,
  WEAPON_RACKS,
  WEAPON_SPECS,
  ZONE_BOUNDS,
  resolveCircleWorldCollision
} from "./world";

const SOFT_LOCK_CONE_HIP = 0.26;
const SOFT_LOCK_CONE_ADS = 0.14;
const MOVE_SPEED_HUMAN = 6.2;
const MOVE_SPEED_ADS = 3.9;

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function normalizeAngle(a: number): number {
  return Math.atan2(Math.sin(a), Math.cos(a));
}

export class VanHelsingSimulation {
  phase: GamePhase = "title";
  zone: ZoneId = "paris_notre_dame";
  currentAct: ActId = "act0_paris";
  stage: Phase1Stage = "reach_belfry";
  completedActs: ActId[] = [];

  // Player transform & motion
  x = 0;
  y = 0;
  z = 10.8;
  yaw = 0;
  pitch = 0.08;
  speed = 0;
  walkBob = 0;
  elapsed = 0;

  // Dual-view camera & combat states
  form: FormId = "human";
  viewMode: ViewMode = "tps";
  viewBlend = 1; // 0 = 1P FPV, 1 = 3P TPS
  tpsPreset: TpsPreset = "normal";
  adsBlend = 0;
  recoilKick = 0;
  recoilHand = 1; // alternates left/right revolver
  cameraShake = 0;
  hurtFlash = 0;
  hitMarkerTimer = 0;
  hitMarkerCrit = false;
  hintTimer = 0;

  // RPG stats & progression
  locale: LocaleId = "en";
  mouseSens: MouseSensId = "med";
  muted = false;
  musicMuted = false;
  musicVolume: MusicVolumeId = "normal";
  reducedMotion = false;
  ward = 100;
  maxWard = 100;
  outOfCombatTimer = 0;
  essence = 0;
  upgrades: UpgradeLevels = {
    silver_firepower: 1,
    gadget_recharge: 1,
    coat_ward: 1,
    lunar_control: 1
  };
  unlockedWeapons: WeaponId[] = ["revolvers"];
  activeWeapon: WeaponId = "revolvers";
  primarySlot: WeaponId = "revolvers";
  secondarySlot: WeaponId = "revolvers";
  werewolfUnlocked = false;
  lunarMedallionUnlocked = false;

  // Weapon timers & drum ammo
  fireCooldown = 0;
  crossbowAmmo = 24;
  crossbowReloadTimer = 0;
  shotsFired = 0;
  shotsHit = 0;

  // Vatican sanctuary progression flags
  confessed = false;
  missionAccepted = false;
  armoryUnlocked = false;
  carlGreeted = false;
  dummyTested = false;
  armoryFocusWeapon: WeaponId = "gas_crossbow";
  dialogueCameraFocus: "none" | "altar" | "carl" = "none";

  // Interactive narrative states
  activeNarrationId: NarrationId | null = null;
  private afterNarration: (() => void) | null = null;
  confessionIndex = 0;
  private dialogueQueue: DialogueLine[] = [];
  private dialogueIndex = 0;
  private afterDialogue: (() => void) | null = null;

  // Targets, hazards, projectiles, VFX
  targets: WorldTarget[] = [];
  hazardRings: HazardRing[] = [];
  enemyProjectiles: EnemyProjectile[] = [];
  tracers: TracerBolt[] = [];
  impactBursts: ImpactBurst[] = [];
  floatingPopups: FloatingPopup[] = [];
  events: SimEvent[] = [];
  private nextId = 1;

  // Aim, grapple & feedback
  aimTargetId: string | null = null;
  activeGrappleAnchor: GrappleAnchor | null = null;
  grapple: GrappleState = {
    active: false,
    anchorId: null,
    startX: 0,
    startY: 0,
    startZ: 0,
    endX: 0,
    endY: 0,
    endZ: 0,
    hookX: 0,
    hookY: 0,
    hookZ: 0,
    elapsed: 0,
    duration: 0.58,
    cooldown: 0
  };
  bellCooldown = 0;
  toastText = "";
  toastTimer = 0;
  edgeWarnings: EdgeWarnings = { left: 0, right: 0, back: 0, underfoot: 0 };

  get grappleActive(): boolean {
    return this.grapple.active;
  }

  constructor() {
    this.initParisTargets();
  }

  get eyeHeight(): number {
    return this.form === "werewolf" ? EYE_HEIGHT_WOLF : EYE_HEIGHT_HUMAN;
  }

  get softLockConeRad(): number {
    return SOFT_LOCK_CONE_HIP + (SOFT_LOCK_CONE_ADS - SOFT_LOCK_CONE_HIP) * this.adsBlend;
  }

  get crossbowMaxDrum(): number {
    return 24 + (this.upgrades.gadget_recharge - 1) * 6;
  }

  get crossbowReloadDuration(): number {
    if (this.upgrades.gadget_recharge === 3) return 0.75;
    if (this.upgrades.gadget_recharge === 2) return 1.0;
    return 1.3;
  }

  get wardRegenDelay(): number {
    if (this.upgrades.coat_ward === 3) return 2.4;
    if (this.upgrades.coat_ward === 2) return 3.2;
    return 4.0;
  }

  get wardRegenRate(): number {
    if (this.upgrades.coat_ward === 3) return 22;
    if (this.upgrades.coat_ward === 2) return 15;
    return 10;
  }

  get accuracyPercent(): number {
    if (this.shotsFired <= 0) return 100;
    return Math.min(100, Math.round((this.shotsHit / this.shotsFired) * 100));
  }

  get activeNarrationBeat(): NarrationBeat | null {
    if (!this.activeNarrationId) return null;
    return NARRATION_BEATS[this.activeNarrationId];
  }

  get activeConfessionLine(): { speaker: string; text: string; index: number; total: number } | null {
    if (this.phase !== "confession") return null;
    const line = CONFESSION_LINES[this.confessionIndex];
    if (!line) return null;
    return {
      speaker: pickLang(this.locale, line.speaker),
      text: pickLang(this.locale, line.text),
      index: this.confessionIndex,
      total: CONFESSION_LINES.length
    };
  }

  get activeDialogueLine(): { speaker: string; text: string } | null {
    if (this.phase !== "dialogue") return null;
    const line = this.dialogueQueue[this.dialogueIndex];
    if (!line) return null;
    return {
      speaker: pickLang(this.locale, line.speaker),
      text: pickLang(this.locale, line.text)
    };
  }

  getWeaponDamage(weapon: WeaponId): number {
    const spec = WEAPON_SPECS[weapon];
    return spec.damage[this.upgrades.silver_firepower - 1];
  }

  getWeaponDisplayName(weapon: WeaponId): string {
    switch (weapon) {
      case "revolvers":
        return tr(this.locale, "weaponRevolversName");
      case "tojo_blades":
        return tr(this.locale, "weaponTojoName");
      case "gas_crossbow":
        return tr(this.locale, "weaponCrossbowName");
      case "sunlight_bomb":
        return tr(this.locale, "weaponSunlightName");
      case "silver_stake":
        return tr(this.locale, "weaponStakeName");
    }
  }

  getWeaponDescription(weapon: WeaponId): string {
    switch (weapon) {
      case "revolvers":
        return tr(this.locale, "weaponRevolversDesc");
      case "tojo_blades":
        return tr(this.locale, "weaponTojoDesc");
      case "gas_crossbow":
        return tr(this.locale, "weaponCrossbowDesc");
      case "sunlight_bomb":
        return tr(this.locale, "weaponSunlightDesc");
      case "silver_stake":
        return tr(this.locale, "weaponStakeDesc");
    }
  }

  getUpgradeTitle(track: UpgradeTrack): string {
    switch (track) {
      case "silver_firepower":
        return tr(this.locale, "upgradeFirepowerTitle");
      case "gadget_recharge":
        return tr(this.locale, "upgradeGadgetTitle");
      case "coat_ward":
        return tr(this.locale, "upgradeWardTitle");
      case "lunar_control":
        return tr(this.locale, "upgradeLunarTitle");
    }
  }

  getUpgradeDesc(track: UpgradeTrack): string {
    switch (track) {
      case "silver_firepower":
        return tr(this.locale, "upgradeFirepowerDesc");
      case "gadget_recharge":
        return tr(this.locale, "upgradeGadgetDesc");
      case "coat_ward":
        return tr(this.locale, "upgradeWardDesc");
      case "lunar_control":
        return tr(this.locale, "upgradeLunarDesc");
    }
  }

  getTargetLabel(target: WorldTarget): string {
    switch (target.kind) {
      case "hyde_boss":
        return tr(this.locale, "targetHyde");
      case "belfry_bell":
        return tr(this.locale, "targetBell");
      case "gargoyle_dummy":
        return tr(this.locale, "targetGargoyle");
      case "supply_crate":
        return tr(this.locale, "targetCrate");
    }
  }

  get objectiveText(): string {
    switch (this.stage) {
      case "reach_belfry":
        return trFmt(this.locale, "objReachBelfry");
      case "defeat_hyde":
        return trFmt(this.locale, "objDefeatHyde");
      case "vatican_confess":
        return trFmt(this.locale, "objConfess");
      case "vatican_mission":
        return trFmt(this.locale, "objMission");
      case "vatican_armory":
        return trFmt(this.locale, "objArmory");
      case "vatican_test_dummy":
        return trFmt(this.locale, "objTestDummy");
      case "vatican_depart":
        return trFmt(this.locale, "objDepart");
      case "phase1_complete":
        return trFmt(this.locale, "objPhase1Done");
    }
  }

  get activeTipText(): string {
    switch (this.stage) {
      case "reach_belfry":
        return trFmt(this.locale, "tipParisBelfry");
      case "defeat_hyde":
        return trFmt(this.locale, "tipParisHydeGrapple");
      case "vatican_confess":
        return trFmt(this.locale, "tipVaticanConfess");
      case "vatican_mission":
        return trFmt(this.locale, "tipVaticanMission");
      case "vatican_armory":
        return trFmt(this.locale, "tipVaticanArmory");
      case "vatican_test_dummy":
        return trFmt(this.locale, "tipVaticanTest");
      case "vatican_depart":
      case "phase1_complete":
        return trFmt(this.locale, "tipVaticanDepart");
    }
  }

  get caseSteps(): ObjectiveStep[] {
    const parisDone = this.completedActs.includes("act0_paris");
    const crossbowOwned = this.unlockedWeapons.includes("gas_crossbow");
    const departDone = this.completedActs.includes("vatican");
    const statusFor = (done: boolean, active: boolean): "done" | "active" | "pending" =>
      done ? "done" : active ? "active" : "pending";

    return [
      {
        id: "step1",
        text: trFmt(this.locale, "step1"),
        status: statusFor(parisDone, !parisDone)
      },
      {
        id: "step2",
        text: trFmt(this.locale, "step2"),
        status: statusFor(this.confessed, parisDone && !this.confessed)
      },
      {
        id: "step3",
        text: trFmt(this.locale, "step3"),
        status: statusFor(this.missionAccepted, this.confessed && !this.missionAccepted)
      },
      {
        id: "step4",
        text: trFmt(this.locale, "step4"),
        status: statusFor(crossbowOwned, this.missionAccepted && !crossbowOwned)
      },
      {
        id: "step5",
        text: trFmt(this.locale, "step5"),
        status: statusFor(this.dummyTested, crossbowOwned && !this.dummyTested)
      },
      {
        id: "step6",
        text: trFmt(this.locale, "step6"),
        status: statusFor(departDone, this.dummyTested && !departDone)
      }
    ];
  }

  get objectiveWaypoint(): ObjectiveWaypoint | null {
    if (this.zone === "paris_notre_dame") {
      if (this.stage === "reach_belfry") {
        return {
          x: 0,
          y: 3.4,
          z: -12.5,
          label: trFmt(this.locale, "wpBelfryLabel"),
          tag: trFmt(this.locale, "wpBelfryTag"),
          colorHex: 0xfacc15
        };
      }
      const hyde = this.findTarget("paris_mr_hyde");
      if (hyde && hyde.alive) {
        return {
          x: hyde.x,
          y: hyde.y + 3.2,
          z: hyde.z,
          label: trFmt(this.locale, "wpHydeLabel"),
          tag: trFmt(this.locale, "wpHydeTag"),
          colorHex: 0xef4444
        };
      }
      return null;
    }

    if (this.stage === "vatican_confess") {
      return {
        x: VATICAN_CONFESSION_POS.x,
        y: 2.6,
        z: VATICAN_CONFESSION_POS.z,
        label: trFmt(this.locale, "wpConfessLabel"),
        tag: trFmt(this.locale, "wpConfessTag"),
        colorHex: 0xf59e0b
      };
    }
    if (this.stage === "vatican_mission") {
      return {
        x: VATICAN_ALTAR_POS.x,
        y: 2.7,
        z: VATICAN_ALTAR_POS.z,
        label: trFmt(this.locale, "wpAltarLabel"),
        tag: trFmt(this.locale, "wpAltarTag"),
        colorHex: 0xfacc15
      };
    }
    if (this.stage === "vatican_armory") {
      return {
        x: 8.8,
        y: 2.2,
        z: 7.6,
        label: trFmt(this.locale, "wpArmoryLabel"),
        tag: trFmt(this.locale, "wpArmoryTag"),
        colorHex: 0x38bdf8
      };
    }
    if (this.stage === "vatican_test_dummy") {
      return {
        x: VATICAN_GARGOYLE_POS.x,
        y: 3.1,
        z: VATICAN_GARGOYLE_POS.z,
        label: trFmt(this.locale, "wpGargoyleLabel"),
        tag: trFmt(this.locale, "wpGargoyleTag"),
        colorHex: 0xf59e0b
      };
    }
    if (this.stage === "vatican_depart") {
      return {
        x: VATICAN_DEPART_POS.x,
        y: 2.8,
        z: VATICAN_DEPART_POS.z,
        label: trFmt(this.locale, "wpDepartLabel"),
        tag: trFmt(this.locale, "wpDepartTag"),
        colorHex: 0x22c55e
      };
    }
    return null;
  }

  get interactionPrompt(): string | null {
    if (this.phase !== "explore" || this.zone !== "vatican_sanctuary") return null;

    if (Math.hypot(this.x - VATICAN_CONFESSION_POS.x, this.z - VATICAN_CONFESSION_POS.z) <= 3.3) {
      return trFmt(this.locale, "promptConfess");
    }
    if (Math.hypot(this.x - VATICAN_ALTAR_POS.x, this.z - VATICAN_ALTAR_POS.z) <= 3.8) {
      return this.confessed
        ? trFmt(this.locale, "promptAltar")
        : trFmt(this.locale, "promptAltarNeedConfess");
    }
    if (this.armoryUnlocked) {
      for (const rack of WEAPON_RACKS) {
        if (Math.hypot(this.x - rack.x, this.z - rack.z) <= 3.1) {
          return trFmt(this.locale, "promptArmoryRack", {
            weapon: this.getWeaponDisplayName(rack.weaponId)
          });
        }
      }
      if (Math.hypot(this.x - VATICAN_CARL_POS.x, this.z - VATICAN_CARL_POS.z) <= 3.3) {
        return trFmt(this.locale, "promptCarl");
      }
      if (Math.hypot(this.x - VATICAN_DEPART_POS.x, this.z - VATICAN_DEPART_POS.z) <= 3.5) {
        if (this.stage === "vatican_depart") {
          return trFmt(this.locale, "promptDepart");
        }
        if (this.stage === "phase1_complete") {
          return trFmt(this.locale, "promptReplayParis");
        }
      }
    }
    return null;
  }

  findTarget(id: string): WorldTarget | undefined {
    return this.targets.find((t) => t.id === id);
  }

  private recalcStats(): void {
    this.maxWard = this.upgrades.coat_ward === 3 ? 185 : this.upgrades.coat_ward === 2 ? 140 : 100;
    this.ward = Math.min(this.maxWard, this.ward);
    this.crossbowAmmo = Math.min(this.crossbowMaxDrum, this.crossbowAmmo);
  }

  private initParisTargets(): void {
    this.targets = [
      {
        id: "paris_mr_hyde",
        zone: "paris_notre_dame",
        kind: "hyde_boss",
        x: PARIS_HYDE_LEDGE.x,
        y: PARIS_HYDE_LEDGE.y,
        z: PARIS_HYDE_LEDGE.z,
        radius: 1.45,
        hp: 260,
        maxHp: 260,
        alive: true,
        visible: true,
        hitFlash: 0,
        stunTimer: 0,
        cooldown: 0,
        stateTimer: 1.4,
        hydeState: "perched",
        leapStartX: 0,
        leapStartY: 0,
        leapStartZ: 0,
        leapTargetX: 0,
        leapTargetZ: 0,
        enraged: false
      },
      {
        id: "paris_belfry_bell",
        zone: "paris_notre_dame",
        kind: "belfry_bell",
        x: PARIS_BELL_POS.x,
        y: PARIS_BELL_POS.y,
        z: PARIS_BELL_POS.z,
        radius: 1.75,
        hp: 9999,
        maxHp: 9999,
        alive: true,
        visible: true,
        hitFlash: 0,
        stunTimer: 0,
        cooldown: 0,
        stateTimer: 0,
        hydeState: "perched",
        leapStartX: 0,
        leapStartY: 0,
        leapStartZ: 0,
        leapTargetX: 0,
        leapTargetZ: 0,
        enraged: false
      },
      ...PARIS_CRATE_SPAWNS.map((c) => ({
        id: c.id,
        zone: "paris_notre_dame" as ZoneId,
        kind: "supply_crate" as const,
        x: c.x,
        y: 0.72,
        z: c.z,
        radius: 0.95,
        hp: 24,
        maxHp: 24,
        alive: true,
        visible: true,
        hitFlash: 0,
        stunTimer: 0,
        cooldown: 0,
        stateTimer: 0,
        hydeState: "perched" as const,
        leapStartX: 0,
        leapStartY: 0,
        leapStartZ: 0,
        leapTargetX: 0,
        leapTargetZ: 0,
        enraged: false
      }))
    ];
  }

  private initVaticanTargets(): void {
    this.targets = [
      {
        id: "vatican_gargoyle_dummy",
        zone: "vatican_sanctuary",
        kind: "gargoyle_dummy",
        x: VATICAN_GARGOYLE_POS.x,
        y: VATICAN_GARGOYLE_POS.y,
        z: VATICAN_GARGOYLE_POS.z,
        radius: 1.35,
        hp: 80,
        maxHp: 80,
        alive: true,
        visible: true,
        hitFlash: 0,
        stunTimer: 0,
        cooldown: 0,
        stateTimer: 0,
        hydeState: "perched",
        leapStartX: 0,
        leapStartY: 0,
        leapStartZ: 0,
        leapTargetX: 0,
        leapTargetZ: 0,
        enraged: false
      },
      ...PARIS_CRATE_SPAWNS.map((c) => ({
        id: c.id,
        zone: "paris_notre_dame" as ZoneId,
        kind: "supply_crate" as const,
        x: c.x,
        y: 0.72,
        z: c.z,
        radius: 0.95,
        hp: 24,
        maxHp: 24,
        alive: true,
        visible: true,
        hitFlash: 0,
        stunTimer: 0,
        cooldown: 0,
        stateTimer: 0,
        hydeState: "perched" as const,
        leapStartX: 0,
        leapStartY: 0,
        leapStartZ: 0,
        leapTargetX: 0,
        leapTargetZ: 0,
        enraged: false
      }))
    ];
  }

  startNewGame(): void {
    this.completedActs = [];
    this.unlockedWeapons = ["revolvers"];
    this.activeWeapon = "revolvers";
    this.primarySlot = "revolvers";
    this.secondarySlot = "revolvers";
    this.werewolfUnlocked = false;
    this.lunarMedallionUnlocked = false;
    this.essence = 0;
    this.upgrades = {
      silver_firepower: 1,
      gadget_recharge: 1,
      coat_ward: 1,
      lunar_control: 1
    };
    this.confessed = false;
    this.missionAccepted = false;
    this.armoryUnlocked = false;
    this.carlGreeted = false;
    this.dummyTested = false;
    this.shotsFired = 0;
    this.shotsHit = 0;
    this.recalcStats();
    this.ward = this.maxWard;
    this.crossbowAmmo = this.crossbowMaxDrum;
    this.enterParisAct0(true);
  }

  applySave(save: SaveDataV1): void {
    this.currentAct = save.currentAct;
    this.completedActs = [...save.completedActs];
    this.unlockedWeapons = [...save.unlockedWeapons];
    this.activeWeapon = save.activeWeapon;
    this.primarySlot = save.primarySlot;
    this.secondarySlot = save.secondarySlot;
    this.werewolfUnlocked = save.werewolfUnlocked;
    this.lunarMedallionUnlocked = save.lunarMedallionUnlocked;
    this.essence = save.essence;
    this.upgrades = { ...save.upgrades };
    this.viewMode = save.viewMode;
    this.viewBlend = save.viewMode === "tps" ? 1 : 0;
    this.tpsPreset = save.tpsPreset;
    this.mouseSens = save.mouseSens;
    this.locale = save.locale;
    this.muted = save.muted;
    this.musicMuted = save.musicMuted;
    this.musicVolume = save.musicVolume;
    this.reducedMotion = save.reducedMotion;
    this.confessed = save.confessed;
    this.missionAccepted = save.missionAccepted;
    this.armoryUnlocked = save.missionAccepted;
    this.dummyTested = save.dummyTested;
    this.recalcStats();
    this.ward = this.maxWard;
    this.crossbowAmmo = this.crossbowMaxDrum;

    if (save.currentAct === "vatican" || this.completedActs.includes("act0_paris")) {
      this.enterVaticanSanctuary(false);
    } else {
      this.enterParisAct0(false);
    }
  }

  toSaveData(): SaveDataV1 {
    return {
      version: 1,
      currentAct: this.currentAct,
      completedActs: [...this.completedActs],
      unlockedWeapons: [...this.unlockedWeapons],
      activeWeapon: this.activeWeapon,
      primarySlot: this.primarySlot,
      secondarySlot: this.secondarySlot,
      werewolfUnlocked: this.werewolfUnlocked,
      lunarMedallionUnlocked: this.lunarMedallionUnlocked,
      essence: this.essence,
      upgrades: { ...this.upgrades },
      viewMode: this.viewMode,
      tpsPreset: this.tpsPreset,
      mouseSens: this.mouseSens,
      locale: this.locale,
      muted: this.muted,
      musicMuted: this.musicMuted,
      musicVolume: this.musicVolume,
      reducedMotion: this.reducedMotion,
      confessed: this.confessed,
      missionAccepted: this.missionAccepted,
      dummyTested: this.dummyTested
    };
  }

  enterParisAct0(showNarration: boolean): void {
    this.zone = "paris_notre_dame";
    this.currentAct = "act0_paris";
    this.stage = "reach_belfry";
    const b = ZONE_BOUNDS.paris_notre_dame;
    this.x = b.spawnX;
    this.y = 0;
    this.z = b.spawnZ;
    this.yaw = b.spawnYaw;
    this.pitch = 0.1;
    this.ward = this.maxWard;
    this.hazardRings = [];
    this.enemyProjectiles = [];
    this.tracers = [];
    this.impactBursts = [];
    this.floatingPopups = [];
    this.edgeWarnings = { left: 0, right: 0, back: 0, underfoot: 0 };
    this.bellCooldown = 0;
    this.grapple.active = false;
    this.grapple.cooldown = 0;
    this.activeGrappleAnchor = null;
    this.initParisTargets();
    this.pushEvent("zone_transition");

    if (showNarration) {
      this.openNarration("nar_act0_paris", () => {
        this.phase = "explore";
      });
    } else {
      this.phase = "explore";
    }
  }

  enterVaticanSanctuary(showNarration: boolean): void {
    this.zone = "vatican_sanctuary";
    this.currentAct = "vatican";
    const b = ZONE_BOUNDS.vatican_sanctuary;
    this.x = b.spawnX;
    this.y = 0;
    this.z = b.spawnZ;
    this.yaw = b.spawnYaw;
    this.pitch = 0.04;
    this.ward = this.maxWard;
    this.hazardRings = [];
    this.enemyProjectiles = [];
    this.tracers = [];
    this.impactBursts = [];
    this.floatingPopups = [];
    this.edgeWarnings = { left: 0, right: 0, back: 0, underfoot: 0 };
    this.grapple.active = false;
    this.grapple.cooldown = 0;
    this.activeGrappleAnchor = null;
    this.armoryUnlocked = this.missionAccepted;
    this.initVaticanTargets();
    this.recomputeVaticanStage();
    this.pushEvent("zone_transition");

    if (showNarration) {
      this.openNarration("nar_vatican", () => {
        this.phase = "explore";
      });
    } else {
      this.phase = "explore";
    }
  }

  private recomputeVaticanStage(): void {
    if (this.completedActs.includes("vatican")) {
      this.stage = "phase1_complete";
    } else if (!this.confessed) {
      this.stage = "vatican_confess";
    } else if (!this.missionAccepted) {
      this.stage = "vatican_mission";
    } else if (!this.unlockedWeapons.includes("gas_crossbow")) {
      this.stage = "vatican_armory";
    } else if (!this.dummyTested) {
      this.stage = "vatican_test_dummy";
    } else {
      this.stage = "vatican_depart";
    }
  }

  replayParisHyde(): void {
    this.enterParisAct0(true);
  }

  enterFreeRoamVatican(): void {
    this.zone = "vatican_sanctuary";
    this.currentAct = "vatican";
    this.armoryUnlocked = true;
    this.stage = "phase1_complete";
    this.x = 0;
    this.y = 0;
    this.z = 11.2;
    this.yaw = Math.PI; // Facing south toward Gargoyle target
    this.pitch = 0.04;
    this.initVaticanTargets();
    this.phase = "explore";
  }

  openNarration(id: NarrationId, onDone: () => void): void {
    this.activeNarrationId = id;
    this.afterNarration = onDone;
    this.phase = "narration";
    this.pushEvent("narration_chime");
  }

  advanceNarration(): void {
    if (this.phase !== "narration") return;
    const cb = this.afterNarration;
    this.activeNarrationId = null;
    this.afterNarration = null;
    if (cb) {
      cb();
    } else {
      this.phase = "explore";
    }
  }

  openConfession(): void {
    this.confessionIndex = 0;
    this.phase = "confession";
    this.pushEvent("confession_chime");
  }

  advanceConfession(): void {
    if (this.phase !== "confession") return;
    if (this.confessionIndex + 1 < CONFESSION_LINES.length) {
      this.confessionIndex += 1;
      this.pushEvent("confession_chime");
      return;
    }
    const firstTime = !this.confessed;
    this.confessed = true;
    if (firstTime) {
      this.essence += 35;
    }
    this.recomputeVaticanStage();
    this.phase = "explore";
    this.showToast(trFmt(this.locale, "toastConfessionDone"));
  }

  openDialogue(
    lines: readonly DialogueLine[],
    onDone?: () => void,
    focus: "none" | "altar" | "carl" = "none"
  ): void {
    this.dialogueQueue = [...lines];
    this.dialogueIndex = 0;
    this.afterDialogue = onDone || null;
    this.dialogueCameraFocus = focus;
    this.phase = "dialogue";
  }

  openScript(
    id: DialogueScriptId,
    onDone?: () => void,
    focus: "none" | "altar" | "carl" = "none"
  ): void {
    this.openDialogue(DIALOGUE_SCRIPTS[id], onDone, focus);
  }

  advanceDialogue(): void {
    if (this.phase !== "dialogue") return;
    if (this.dialogueIndex + 1 < this.dialogueQueue.length) {
      this.dialogueIndex += 1;
      return;
    }
    const cb = this.afterDialogue;
    this.dialogueQueue = [];
    this.dialogueIndex = 0;
    this.afterDialogue = null;
    this.dialogueCameraFocus = "none";
    this.phase = "explore";
    if (cb) cb();
  }

  openArmory(focusWeapon?: WeaponId): void {
    if (focusWeapon) {
      this.armoryFocusWeapon = focusWeapon;
    } else if (!this.unlockedWeapons.includes("gas_crossbow")) {
      this.armoryFocusWeapon = "gas_crossbow";
    } else {
      this.armoryFocusWeapon = this.activeWeapon;
    }
    this.phase = "armory";
  }

  setArmoryFocus(weapon: WeaponId): void {
    this.armoryFocusWeapon = weapon;
  }

  closeArmory(): void {
    if (this.phase === "armory") {
      this.phase = "explore";
    }
  }

  claimGasCrossbow(): boolean {
    if (!this.armoryUnlocked) return false;
    const newlyUnlocked = !this.unlockedWeapons.includes("gas_crossbow");
    if (newlyUnlocked) {
      this.unlockedWeapons.push("gas_crossbow");
      this.essence += 30;
    }
    this.primarySlot = "gas_crossbow";
    if (this.secondarySlot === "gas_crossbow") {
      this.secondarySlot = this.unlockedWeapons.includes("tojo_blades") ? "tojo_blades" : "revolvers";
    }
    this.activeWeapon = "gas_crossbow";
    this.crossbowAmmo = this.crossbowMaxDrum;
    this.crossbowReloadTimer = 0;
    this.recomputeVaticanStage();
    this.pushEvent("armory_equip");
    this.showToast(trFmt(this.locale, "toastCrossbowClaimed"));
    return true;
  }

  equipWeapon(weapon: WeaponId): boolean {
    if (!this.unlockedWeapons.includes(weapon)) return false;
    this.activeWeapon = weapon;
    this.pushEvent("armory_equip");
    return true;
  }

  setLoadoutSlot(slot: "primary" | "secondary", weapon: WeaponId): boolean {
    if (!this.unlockedWeapons.includes(weapon)) return false;
    if (slot === "primary") {
      this.primarySlot = weapon;
      this.activeWeapon = weapon;
    } else {
      this.secondarySlot = weapon;
    }
    this.pushEvent("armory_equip");
    this.showToast(trFmt(this.locale, "toastLoadoutUpdated", { weapon: this.getWeaponDisplayName(weapon) }));
    return true;
  }

  swapPrimarySecondary(): WeaponId {
    if (this.activeWeapon === this.primarySlot && this.secondarySlot !== this.primarySlot) {
      this.activeWeapon = this.secondarySlot;
    } else {
      this.activeWeapon = this.primarySlot;
    }
    this.pushEvent("armory_equip");
    return this.activeWeapon;
  }

  cycleUnlockedWeapon(dir: 1 | -1): WeaponId {
    if (this.unlockedWeapons.length <= 1) return this.activeWeapon;
    const idx = Math.max(0, this.unlockedWeapons.indexOf(this.activeWeapon));
    const nextIdx = (idx + dir + this.unlockedWeapons.length) % this.unlockedWeapons.length;
    const nextWeapon = this.unlockedWeapons[nextIdx];
    if (nextWeapon !== this.activeWeapon) {
      this.activeWeapon = nextWeapon;
      this.pushEvent("armory_equip");
    }
    return this.activeWeapon;
  }

  get mouseSensMultiplier(): number {
    if (this.mouseSens === "low") return 0.65;
    if (this.mouseSens === "high") return 1.55;
    return 1.0;
  }

  cycleMouseSens(dir: 1 | -1 = 1): MouseSensId {
    const order: readonly MouseSensId[] = ["low", "med", "high"];
    const idx = order.indexOf(this.mouseSens);
    const next = order[(idx + dir + order.length) % order.length];
    this.mouseSens = next;
    const labelKey = next === "low" ? "sensLow" : next === "high" ? "sensHigh" : "sensMed";
    this.showToast(trFmt(this.locale, "toastSensChanged", { level: tr(this.locale, labelKey) }));
    return this.mouseSens;
  }

  get musicVolumeMultiplier(): number {
    if (this.musicVolume === "soft") return 0.55;
    if (this.musicVolume === "loud") return 1.35;
    return 1.0;
  }

  cycleMusicVolume(): MusicVolumeId {
    const order: readonly MusicVolumeId[] = ["soft", "normal", "loud"];
    const next = order[(order.indexOf(this.musicVolume) + 1) % order.length];
    this.musicVolume = next;
    return this.musicVolume;
  }

  buyUpgrade(track: UpgradeTrack): boolean {
    const spec = UPGRADE_SPECS.find((s) => s.id === track);
    if (!spec) return false;
    const current = this.upgrades[track];
    if (current >= 3) return false;
    const cost = spec.costs[current - 1];
    if (this.essence < cost) return false;
    this.essence -= cost;
    const next = (current + 1) as 2 | 3;
    this.upgrades[track] = next;
    this.recalcStats();
    if (track === "coat_ward") {
      this.ward = this.maxWard;
    }
    if (track === "gadget_recharge") {
      this.crossbowAmmo = this.crossbowMaxDrum;
    }
    this.pushEvent("upgrade_buy");
    this.showToast(
      trFmt(this.locale, "toastUpgraded", { name: this.getUpgradeTitle(track), lvl: next })
    );
    return true;
  }

  toggleViewMode(): ViewMode {
    this.viewMode = this.viewMode === "tps" ? "fpv" : "tps";
    if (this.reducedMotion) {
      this.viewBlend = this.viewMode === "tps" ? 1 : 0;
    }
    this.pushEvent("view_toggle");
    this.showToast(
      trFmt(this.locale, this.viewMode === "fpv" ? "toastViewFpv" : "toastViewTps")
    );
    return this.viewMode;
  }

  cycleTpsPreset(): TpsPreset {
    if (this.tpsPreset === "normal") this.tpsPreset = "wide";
    else if (this.tpsPreset === "wide") this.tpsPreset = "close";
    else this.tpsPreset = "normal";
    return this.tpsPreset;
  }

  toggleLocale(): LocaleId {
    this.locale = this.locale === "en" ? "zh" : "en";
    return this.locale;
  }

  setLocale(loc: LocaleId): LocaleId {
    this.locale = loc;
    return this.locale;
  }

  triggerHint(): void {
    this.hintTimer = 5.0;
    this.pushEvent("hint_pulse");
    const wp = this.objectiveWaypoint;
    if (wp) {
      const dist = Math.max(1, Math.round(Math.hypot(wp.x - this.x, wp.z - this.z)));
      this.showToast(
        trFmt(this.locale, "hintToast", { label: wp.label, dist, tag: wp.tag })
      );
    }
  }

  showToast(text: string): void {
    this.toastText = text;
    this.toastTimer = 3.8;
  }

  consumeEvents(): SimEvent[] {
    if (this.events.length === 0) return [];
    const copy = this.events;
    this.events = [];
    return copy;
  }

  private pushEvent(kind: SimEvent["kind"], x?: number, y?: number, z?: number): void {
    this.events.push({ kind, x, y, z });
  }

  private spawnPopup(x: number, y: number, z: number, text: string, color: string): void {
    this.floatingPopups.push({
      id: this.nextId++,
      x,
      y,
      z,
      text,
      color,
      age: 0,
      duration: 1.05
    });
  }

  private spawnImpact(x: number, y: number, z: number, maxRadius: number, colorHex: number): void {
    this.impactBursts.push({
      id: this.nextId++,
      x,
      y,
      z,
      age: 0,
      duration: 0.34,
      maxRadius,
      colorHex
    });
  }

  step(rawDt: number, input: SimInput = {}): void {
    const dt = clamp(rawDt, 0, 0.1);
    this.elapsed += dt;

    // Decay HUD/VFX timers even outside explore
    if (this.toastTimer > 0) this.toastTimer = Math.max(0, this.toastTimer - dt);
    if (this.hintTimer > 0) this.hintTimer = Math.max(0, this.hintTimer - dt);
    if (this.hitMarkerTimer > 0) this.hitMarkerTimer = Math.max(0, this.hitMarkerTimer - dt);
    if (this.hurtFlash > 0) this.hurtFlash = Math.max(0, this.hurtFlash - dt * 2.4);
    if (this.cameraShake > 0) this.cameraShake = Math.max(0, this.cameraShake - dt * 3.8);
    if (this.recoilKick > 0) this.recoilKick = Math.max(0, this.recoilKick - dt * 6.5);

    this.updateVfxPools(dt);

    // Smooth dual-view blend update
    const targetView = this.viewMode === "tps" ? 1 : 0;
    if (this.reducedMotion) {
      this.viewBlend = targetView;
    } else if (this.viewBlend !== targetView) {
      const rate = dt / VIEW_BLEND_DURATION;
      if (this.viewBlend < targetView) this.viewBlend = Math.min(targetView, this.viewBlend + rate);
      else this.viewBlend = Math.max(targetView, this.viewBlend - rate);
    }

    if (this.phase !== "explore") {
      this.speed = 0;
      this.adsBlend = Math.max(0, this.adsBlend - dt / ADS_BLEND_DURATION);
      return;
    }

    // View & loadout actions
    if (input.toggleView) this.toggleViewMode();
    if (input.cyclePreset) this.cycleTpsPreset();
    if (input.hint) this.triggerHint();
    if (input.selectWeapon) this.equipWeapon(input.selectWeapon);
    if (input.swapLoadout) this.swapPrimarySecondary();

    // Look & vertical pitch
    if (input.turnDelta) {
      this.yaw = normalizeAngle(this.yaw - clamp(input.turnDelta, -0.65, 0.65));
    }
    if (input.pitchDelta) {
      this.pitch = clamp(this.pitch + clamp(input.pitchDelta, -0.5, 0.5), PITCH_MIN, PITCH_MAX);
    }

    // Smooth ADS blend
    const adsTarget = input.ads && !this.grapple.active ? 1 : 0;
    const adsStep = dt / ADS_BLEND_DURATION;
    if (this.adsBlend < adsTarget) this.adsBlend = Math.min(1, this.adsBlend + adsStep);
    else if (this.adsBlend > adsTarget) this.adsBlend = Math.max(0, this.adsBlend - adsStep);

    // Grapple cooldown & active parabolic aerial swing
    if (this.grapple.cooldown > 0) {
      this.grapple.cooldown = Math.max(0, this.grapple.cooldown - dt);
    }

    if (this.grapple.active) {
      this.grapple.elapsed += dt;
      const t = clamp(this.grapple.elapsed / this.grapple.duration, 0, 1);
      const ease = t * t * (3 - 2 * t);
      this.x = this.grapple.startX + (this.grapple.endX - this.grapple.startX) * ease;
      this.z = this.grapple.startZ + (this.grapple.endZ - this.grapple.startZ) * ease;
      this.y = Math.sin(t * Math.PI) * 3.4;
      this.speed = 14;
      if (t >= 1) {
        this.grapple.active = false;
        this.y = 0;
        this.grapple.cooldown = 2.0;
        this.cameraShake = Math.max(this.cameraShake, 0.28);
        this.pushEvent("grapple_land", this.x, 0.2, this.z);
        this.spawnImpact(this.x, 0.15, this.z, 2.2, 0x93c5fd);
      }
    } else {
      // Ground movement relative to yaw
      const fwdIn = clamp(input.forward ?? 0, -1, 1);
      const strafeIn = clamp(input.strafe ?? 0, -1, 1);
      const mag = Math.hypot(fwdIn, strafeIn);
      const moveScale = mag > 1 ? 1 / mag : 1;
      const f = fwdIn * moveScale;
      const s = strafeIn * moveScale;

      const horizFwdX = -Math.sin(this.yaw);
      const horizFwdZ = -Math.cos(this.yaw);
      const rightX = Math.cos(this.yaw);
      const rightZ = -Math.sin(this.yaw);

      const moveSpeed =
        MOVE_SPEED_HUMAN + (MOVE_SPEED_ADS - MOVE_SPEED_HUMAN) * this.adsBlend;
      const vx = (horizFwdX * f + rightX * s) * moveSpeed;
      const vz = (horizFwdZ * f + rightZ * s) * moveSpeed;
      this.speed = Math.hypot(vx, vz);

      if (this.speed > 0.05) {
        const next = resolveCircleWorldCollision(
          this.zone,
          this.x + vx * dt,
          this.z + vz * dt,
          PLAYER_RADIUS,
          this.armoryUnlocked
        );
        this.x = next.x;
        this.z = next.z;
        this.walkBob += dt * (4.2 + this.speed * 0.45);
      }
    }

    // Cooldowns & reload
    if (this.fireCooldown > 0) this.fireCooldown = Math.max(0, this.fireCooldown - dt);
    if (this.bellCooldown > 0) this.bellCooldown = Math.max(0, this.bellCooldown - dt);
    if (this.crossbowReloadTimer > 0) {
      this.crossbowReloadTimer = Math.max(0, this.crossbowReloadTimer - dt);
      if (this.crossbowReloadTimer === 0) {
        this.crossbowAmmo = this.crossbowMaxDrum;
      }
    }

    // Ward regeneration out of combat
    this.outOfCombatTimer += dt;
    if (this.outOfCombatTimer >= this.wardRegenDelay && this.ward < this.maxWard) {
      this.ward = Math.min(this.maxWard, this.ward + this.wardRegenRate * dt);
    }

    // Zone triggers & AI
    if (this.zone === "paris_notre_dame") {
      this.updateParisZone(dt);
    } else {
      this.updateVaticanZone(dt);
    }

    // Update 3D soft-lock target, grapple anchor candidate & edge danger alerts
    this.updateAimTarget();
    this.updateGrappleAnchor();
    this.updateEdgeWarnings();

    // Interactions, grapple & firing
    if (input.grapple) {
      this.triggerGrapple();
    }
    if (input.interact) {
      this.handleInteract();
    }
    if (input.fire && this.phase === "explore") {
      this.triggerPrimaryFire();
    }
  }

  private updateVfxPools(dt: number): void {
    for (let i = this.tracers.length - 1; i >= 0; i -= 1) {
      this.tracers[i].age += dt;
      if (this.tracers[i].age >= this.tracers[i].duration) {
        this.tracers.splice(i, 1);
      }
    }
    for (let i = this.impactBursts.length - 1; i >= 0; i -= 1) {
      this.impactBursts[i].age += dt;
      if (this.impactBursts[i].age >= this.impactBursts[i].duration) {
        this.impactBursts.splice(i, 1);
      }
    }
    for (let i = this.floatingPopups.length - 1; i >= 0; i -= 1) {
      this.floatingPopups[i].age += dt;
      this.floatingPopups[i].y += dt * 1.15;
      if (this.floatingPopups[i].age >= this.floatingPopups[i].duration) {
        this.floatingPopups.splice(i, 1);
      }
    }
    for (const t of this.targets) {
      if (t.hitFlash > 0) t.hitFlash = Math.max(0, t.hitFlash - dt * 5.0);
    }
  }

  private engageHyde(): void {
    const hyde = this.findTarget("paris_mr_hyde");
    if (!hyde || !hyde.alive) return;
    if (this.stage === "reach_belfry") {
      this.stage = "defeat_hyde";
      hyde.hydeState = "leap_air";
      hyde.leapStartX = hyde.x;
      hyde.leapStartY = hyde.y;
      hyde.leapStartZ = hyde.z;
      hyde.leapTargetX = PARIS_HYDE_ARENA_SPAWN.x;
      hyde.leapTargetZ = PARIS_HYDE_ARENA_SPAWN.z;
      hyde.stateTimer = 0.75;
      this.pushEvent("hyde_roar", hyde.x, hyde.y, hyde.z);
      this.openScript("paris_intro");
    }
  }

  private updateParisZone(dt: number): void {
    if (!this.grapple.active && this.stage === "reach_belfry" && this.z < 7.5) {
      this.engageHyde();
      return;
    }

    const hyde = this.findTarget("paris_mr_hyde");
    if (hyde && hyde.alive && this.stage === "defeat_hyde") {
      this.updateHydeBoss(hyde, dt);
    }

    // Update hazard rings
    for (let i = this.hazardRings.length - 1; i >= 0; i -= 1) {
      const ring = this.hazardRings[i];
      ring.elapsed += dt;
      if (ring.elapsed >= ring.duration && !ring.triggered) {
        ring.triggered = true;
        this.pushEvent("hyde_slam", ring.x, 0.2, ring.z);
        this.cameraShake = Math.max(this.cameraShake, 0.85);
        this.spawnImpact(ring.x, 0.35, ring.z, ring.radius, 0xef4444);
        // Hyde slam also shatters nearby wooden supply crates!
        for (const t of this.targets) {
          if (t.kind === "supply_crate" && t.alive && Math.hypot(t.x - ring.x, t.z - ring.z) <= ring.radius + 1.0) {
            this.breakSupplyCrate(t);
          }
        }
        if (!this.grapple.active && Math.hypot(this.x - ring.x, this.z - ring.z) <= ring.radius) {
          this.damagePlayer(22);
        }
      }
      if (ring.elapsed >= ring.duration + 0.22) {
        this.hazardRings.splice(i, 1);
      }
    }

    // Update Hyde's thrown boulders
    for (let i = this.enemyProjectiles.length - 1; i >= 0; i -= 1) {
      const p = this.enemyProjectiles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      p.vy -= 5.4 * dt;

      if (Math.hypot(p.x - this.x, p.z - this.z) < 1.05 && Math.abs(p.y - 1.2) < 1.3) {
        this.damagePlayer(p.damage);
        this.spawnImpact(p.x, p.y, p.z, 1.4, 0xf97316);
        this.enemyProjectiles.splice(i, 1);
        continue;
      }
      if (p.life <= 0 || p.y <= 0.1) {
        this.spawnImpact(p.x, 0.2, p.z, 1.2, 0x94a3b8);
        this.enemyProjectiles.splice(i, 1);
      }
    }
  }

  private updateHydeBoss(hyde: WorldTarget, dt: number): void {
    if (hyde.stunTimer > 0) {
      hyde.stunTimer = Math.max(0, hyde.stunTimer - dt);
      hyde.hydeState = "stunned";
      hyde.y = Math.max(0, hyde.y - dt * 6.0);
      if (hyde.stunTimer === 0) {
        hyde.hydeState = "stalk";
        hyde.stateTimer = 1.6;
      }
      return;
    }

    hyde.stateTimer -= dt;
    const dx = this.x - hyde.x;
    const dz = this.z - hyde.z;
    const dist = Math.hypot(dx, dz);

    if (hyde.hydeState === "leap_air") {
      const total = 0.75;
      const t = clamp(1 - hyde.stateTimer / total, 0, 1);
      hyde.x = hyde.leapStartX + (hyde.leapTargetX - hyde.leapStartX) * t;
      hyde.z = hyde.leapStartZ + (hyde.leapTargetZ - hyde.leapStartZ) * t;
      const baseY = hyde.leapStartY * (1 - t);
      hyde.y = baseY + Math.sin(t * Math.PI) * 3.8;
      if (hyde.stateTimer <= 0) {
        hyde.y = 0;
        hyde.hydeState = "stalk";
        hyde.stateTimer = hyde.enraged ? 1.8 : 2.5;
      }
      return;
    }

    if (hyde.hydeState === "leap_telegraph") {
      if (hyde.stateTimer <= 0) {
        hyde.hydeState = "leap_air";
        hyde.leapStartX = hyde.x;
        hyde.leapStartY = hyde.y;
        hyde.leapStartZ = hyde.z;
        hyde.stateTimer = 0.75;
        this.pushEvent("hyde_roar", hyde.x, hyde.y, hyde.z);
      }
      return;
    }

    if (hyde.hydeState === "boulder_hurl") {
      if (hyde.stateTimer <= 0) {
        // Throw arcing stone boulder toward player
        const flightTime = clamp(dist / 15.5, 0.55, 1.35);
        this.enemyProjectiles.push({
          id: this.nextId++,
          zone: "paris_notre_dame",
          x: hyde.x,
          y: hyde.y + 2.1,
          z: hyde.z,
          vx: dx / flightTime,
          vy: (1.2 - (hyde.y + 2.1) + 0.5 * 5.4 * flightTime * flightTime) / flightTime,
          vz: dz / flightTime,
          life: flightTime + 0.4,
          damage: hyde.enraged ? 18 : 14
        });
        this.pushEvent("hyde_roar", hyde.x, hyde.y, hyde.z);
        hyde.hydeState = "stalk";
        hyde.stateTimer = hyde.enraged ? 1.7 : 2.6;
      }
      return;
    }

    // Stalk / enraged charge movement
    const speed = hyde.enraged ? 4.8 : 3.5;
    if (dist > 2.4) {
      const next = resolveCircleWorldCollision(
        "paris_notre_dame",
        hyde.x + (dx / dist) * speed * dt,
        hyde.z + (dz / dist) * speed * dt,
        1.25,
        false
      );
      hyde.x = next.x;
      hyde.z = next.z;
    } else if (hyde.cooldown <= 0) {
      this.damagePlayer(hyde.enraged ? 18 : 14);
      hyde.cooldown = 1.45;
      this.pushEvent("hyde_slam", hyde.x, 1.0, hyde.z);
    }
    if (hyde.cooldown > 0) hyde.cooldown = Math.max(0, hyde.cooldown - dt);

    if (hyde.stateTimer <= 0) {
      if (dist > 9.5) {
        hyde.hydeState = "boulder_hurl";
        hyde.stateTimer = 0.55;
      } else {
        hyde.hydeState = "leap_telegraph";
        hyde.leapTargetX = this.x;
        hyde.leapTargetZ = this.z;
        hyde.stateTimer = 0.45;
        this.hazardRings.push({
          id: this.nextId++,
          zone: "paris_notre_dame",
          x: this.x,
          z: this.z,
          radius: 3.6,
          elapsed: 0,
          duration: 1.2,
          triggered: false
        });
      }
    }
  }

  private updateVaticanZone(dt: number): void {
    if (this.armoryUnlocked && !this.carlGreeted && this.z > 6.2) {
      this.carlGreeted = true;
      this.openScript("carl_welcome", undefined, "carl");
    }

    const dummy = this.findTarget("vatican_gargoyle_dummy");
    if (dummy && !dummy.alive) {
      dummy.stateTimer -= dt;
      if (dummy.stateTimer <= 0) {
        dummy.alive = true;
        dummy.hp = dummy.maxHp;
      }
    }
  }

  private damagePlayer(amount: number): void {
    this.ward = Math.max(0, this.ward - amount);
    this.outOfCombatTimer = 0;
    this.hurtFlash = 1;
    this.cameraShake = Math.max(this.cameraShake, 0.7);
    this.pushEvent("player_hit", this.x, this.y, this.z);

    if (this.ward <= 0) {
      // Friendly Holy Ward reset (never permadeath)
      this.ward = this.maxWard;
      const b = ZONE_BOUNDS[this.zone];
      this.x = b.spawnX;
      this.z = b.spawnZ;
      this.hazardRings = [];
      this.enemyProjectiles = [];
      this.pushEvent("ward_reset", this.x, this.y, this.z);
      this.showToast(trFmt(this.locale, "toastWardReset"));
    }
  }

  private updateAimTarget(): void {
    const horizFwdX = -Math.sin(this.yaw);
    const horizFwdZ = -Math.cos(this.yaw);
    const cosP = Math.cos(this.pitch);
    const fwdX = horizFwdX * cosP;
    const fwdY = Math.sin(this.pitch);
    const fwdZ = horizFwdZ * cosP;

    const eyeY = this.y + this.eyeHeight;
    const spec = WEAPON_SPECS[this.activeWeapon];
    const maxRange = spec.range * 1.25;
    const cone = this.softLockConeRad;

    let bestId: string | null = null;
    let bestScore = Infinity;

    for (const t of this.targets) {
      if (t.zone !== this.zone || !t.visible || !t.alive) continue;
      const aimY = t.kind === "hyde_boss" ? t.y + 1.65 : t.y;
      const dx = t.x - this.x;
      const dy = aimY - eyeY;
      const dz = t.z - this.z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist < 0.3 || dist > maxRange) continue;

      const dot = clamp((dx * fwdX + dy * fwdY + dz * fwdZ) / dist, -1, 1);
      const angle = Math.acos(dot);
      const angularAllowance = cone + Math.atan2(t.radius * 0.85, dist);
      if (angle > angularAllowance) continue;

      const score = angle * 2.4 + (dist / maxRange) * 0.45;
      if (score < bestScore) {
        bestScore = score;
        bestId = t.id;
      }
    }

    this.aimTargetId = bestId;
  }

  private updateGrappleAnchor(): void {
    if (this.zone !== "paris_notre_dame" || this.grapple.active || this.grapple.cooldown > 0) {
      this.activeGrappleAnchor = null;
      return;
    }

    const horizFwdX = -Math.sin(this.yaw);
    const horizFwdZ = -Math.cos(this.yaw);
    let best: GrappleAnchor | null = null;
    let bestScore = Infinity;

    for (const a of PARIS_GRAPPLE_ANCHORS) {
      const dx = a.landX - this.x;
      const dz = a.landZ - this.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 3.4 || dist > 26) continue;
      const dot = clamp((dx * horizFwdX + dz * horizFwdZ) / dist, -1, 1);
      const angle = Math.acos(dot);
      // Favor anchors in front of player, but keep fallback anchors available when evading
      const score = angle * 3.0 + (dist / 26) * 0.6;
      if (score < bestScore) {
        bestScore = score;
        best = a;
      }
    }
    this.activeGrappleAnchor = best;
  }

  triggerGrapple(): boolean {
    if (this.phase !== "explore" || this.zone !== "paris_notre_dame") return false;
    if (this.grapple.active || this.grapple.cooldown > 0) return false;
    this.updateGrappleAnchor();
    const anchor = this.activeGrappleAnchor;
    if (!anchor) {
      this.showToast(trFmt(this.locale, "toastGrappleReady"));
      return false;
    }

    const evadedHazard = this.hazardRings.some(
      (r) => Math.hypot(this.x - r.x, this.z - r.z) <= r.radius + 0.8
    );

    this.grapple = {
      active: true,
      anchorId: anchor.id,
      startX: this.x,
      startY: this.y,
      startZ: this.z,
      endX: anchor.landX,
      endY: 0,
      endZ: anchor.landZ,
      hookX: anchor.x,
      hookY: anchor.y,
      hookZ: anchor.z,
      elapsed: 0,
      duration: 0.56,
      cooldown: 0
    };
    this.pushEvent("grapple_launch", anchor.x, anchor.y, anchor.z);
    if (evadedHazard) {
      this.ward = Math.min(this.maxWard, this.ward + 8);
      this.spawnPopup(this.x, this.y + 2.3, this.z, trFmt(this.locale, "popGrappleEvade"), "#38bdf8");
    }
    return true;
  }

  private breakSupplyCrate(crate: WorldTarget): void {
    if (!crate.alive) return;
    crate.alive = false;
    crate.visible = false;
    crate.hp = 0;
    this.essence += 15;
    this.ward = Math.min(this.maxWard, this.ward + 18);
    this.pushEvent("crate_break", crate.x, crate.y, crate.z);
    this.spawnImpact(crate.x, crate.y, crate.z, 2.5, 0xf59e0b);
    this.spawnPopup(crate.x, crate.y + 1.4, crate.z, trFmt(this.locale, "popCrateBreak"), "#4ade80");
    this.showToast(trFmt(this.locale, "toastCrateBreak"));
  }

  private updateEdgeWarnings(): void {
    let left = 0;
    let right = 0;
    let back = 0;
    let underfoot = 0;

    if (this.zone === "paris_notre_dame") {
      const horizFwdX = -Math.sin(this.yaw);
      const horizFwdZ = -Math.cos(this.yaw);
      const rightX = Math.cos(this.yaw);
      const rightZ = -Math.sin(this.yaw);

      const addDir = (tx: number, tz: number, weight: number) => {
        const dx = tx - this.x;
        const dz = tz - this.z;
        const d = Math.hypot(dx, dz);
        if (d < 0.01) return;
        const fDot = (dx * horizFwdX + dz * horizFwdZ) / d;
        const rDot = (dx * rightX + dz * rightZ) / d;
        if (fDot < -0.35) back = Math.max(back, weight);
        else if (rDot < -0.3) left = Math.max(left, weight);
        else if (rDot > 0.3) right = Math.max(right, weight);
      };

      for (const ring of this.hazardRings) {
        const d = Math.hypot(this.x - ring.x, this.z - ring.z);
        if (d <= ring.radius + 0.6) {
          underfoot = Math.max(underfoot, clamp(0.45 + (ring.elapsed / ring.duration) * 0.55, 0, 1));
        } else if (d < 10) {
          addDir(ring.x, ring.z, 0.7);
        }
      }

      for (const p of this.enemyProjectiles) {
        const d = Math.hypot(p.x - this.x, p.z - this.z);
        if (d < 14) {
          addDir(p.x, p.z, clamp(1 - d / 14, 0.35, 1));
        }
      }

      const hyde = this.findTarget("paris_mr_hyde");
      if (hyde && hyde.alive && this.stage === "defeat_hyde") {
        const d = Math.hypot(hyde.x - this.x, hyde.z - this.z);
        if (d < 12) {
          addDir(hyde.x, hyde.z, clamp(1 - d / 12, 0.25, 0.95));
        }
      }
    }

    this.edgeWarnings = { left, right, back, underfoot };
  }

  private handleInteract(): void {
    if (this.zone !== "vatican_sanctuary") return;

    if (Math.hypot(this.x - VATICAN_CONFESSION_POS.x, this.z - VATICAN_CONFESSION_POS.z) <= 3.3) {
      this.openConfession();
      return;
    }

    if (Math.hypot(this.x - VATICAN_ALTAR_POS.x, this.z - VATICAN_ALTAR_POS.z) <= 3.8) {
      if (!this.confessed) {
        this.showToast(trFmt(this.locale, "promptAltarNeedConfess"));
        return;
      }
      this.openDialogue(
        MISSION_LINES,
        () => {
          const firstTime = !this.missionAccepted;
          this.missionAccepted = true;
          this.armoryUnlocked = true;
          if (firstTime) {
            this.essence += 45;
          }
          this.recomputeVaticanStage();
          this.pushEvent("mission_scroll");
          this.showToast(trFmt(this.locale, "toastMissionAccepted"));
        },
        "altar"
      );
      return;
    }

    if (!this.armoryUnlocked) return;

    for (const rack of WEAPON_RACKS) {
      if (Math.hypot(this.x - rack.x, this.z - rack.z) <= 3.1) {
        this.openArmory(rack.weaponId);
        return;
      }
    }

    if (Math.hypot(this.x - VATICAN_CARL_POS.x, this.z - VATICAN_CARL_POS.z) <= 3.3) {
      this.openArmory();
      return;
    }

    if (Math.hypot(this.x - VATICAN_DEPART_POS.x, this.z - VATICAN_DEPART_POS.z) <= 3.5) {
      if (this.stage === "vatican_depart") {
        if (!this.completedActs.includes("vatican")) {
          this.completedActs.push("vatican");
        }
        this.stage = "phase1_complete";
        this.openNarration("nar_act1_transylvania", () => {
          this.phase = "victory_finale";
        });
      } else if (this.stage === "phase1_complete") {
        this.replayParisHyde();
      }
    }
  }

  triggerPrimaryFire(): boolean {
    if (this.phase !== "explore" || this.fireCooldown > 0) return false;
    const weapon = this.activeWeapon;
    const spec = WEAPON_SPECS[weapon];

    if (weapon === "gas_crossbow") {
      if (this.crossbowReloadTimer > 0) return false;
      if (this.crossbowAmmo <= 0) {
        this.crossbowReloadTimer = this.crossbowReloadDuration;
        this.pushEvent("reload_crossbow");
        return false;
      }
      this.crossbowAmmo -= 1;
      if (this.crossbowAmmo === 0) {
        this.crossbowReloadTimer = this.crossbowReloadDuration;
        this.pushEvent("reload_crossbow");
      }
    }

    this.fireCooldown = spec.cadence;
    this.recoilKick = weapon === "gas_crossbow" ? 0.52 : weapon === "tojo_blades" ? 0.85 : 0.72;
    this.recoilHand = -this.recoilHand;
    this.cameraShake = Math.max(this.cameraShake, weapon === "gas_crossbow" ? 0.16 : 0.28);
    this.shotsFired += 1;

    if (weapon === "revolvers") this.pushEvent("fire_revolvers", this.x, this.y, this.z);
    else if (weapon === "tojo_blades") this.pushEvent("fire_tojo", this.x, this.y, this.z);
    else this.pushEvent("fire_crossbow", this.x, this.y, this.z);

    // Compute ray start & end
    const horizFwdX = -Math.sin(this.yaw);
    const horizFwdZ = -Math.cos(this.yaw);
    const rightX = Math.cos(this.yaw);
    const rightZ = -Math.sin(this.yaw);
    const cosP = Math.cos(this.pitch);
    const fwdX = horizFwdX * cosP;
    const fwdY = Math.sin(this.pitch);
    const fwdZ = horizFwdZ * cosP;

    const sideSign = weapon === "revolvers" ? this.recoilHand * 0.28 : 0.34;
    const startX = this.x + horizFwdX * 0.8 + rightX * sideSign;
    const startY = this.y + this.eyeHeight - 0.22;
    const startZ = this.z + horizFwdZ * 0.8 + rightZ * sideSign;

    const target = this.aimTargetId ? this.findTarget(this.aimTargetId) : undefined;
    let endX = startX + fwdX * spec.range;
    let endY = startY + fwdY * spec.range;
    let endZ = startZ + fwdZ * spec.range;

    if (target && target.alive && target.zone === this.zone) {
      endX = target.x;
      endY = target.kind === "hyde_boss" ? target.y + 1.65 : target.y;
      endZ = target.z;
      this.shotsHit += 1;
      this.applyHitToTarget(target, weapon);
    }

    this.tracers.push({
      id: this.nextId++,
      weapon,
      startX,
      startY,
      startZ,
      endX,
      endY,
      endZ,
      age: 0,
      duration: spec.boomerang ? 0.58 : 0.16,
      boomerang: Boolean(spec.boomerang),
      colorHex: spec.colorHex
    });

    return true;
  }

  private applyHitToTarget(target: WorldTarget, weapon: WeaponId): void {
    const spec = WEAPON_SPECS[weapon];
    const isAdsCrit = this.adsBlend > 0.65;
    target.hitFlash = 1;
    this.hitMarkerTimer = 0.18;
    this.hitMarkerCrit = isAdsCrit;

    if (target.kind === "belfry_bell") {
      this.pushEvent("bell_toll", target.x, target.y, target.z);
      this.spawnImpact(target.x, target.y, target.z, 3.8, 0xfacc15);
      if (this.stage === "reach_belfry") {
        this.engageHyde();
      }
      const hyde = this.findTarget("paris_mr_hyde");
      if (hyde && hyde.alive && this.bellCooldown <= 0) {
        this.bellCooldown = 10.0;
        hyde.stunTimer = 3.5;
        hyde.hydeState = "stunned";
        hyde.hp = Math.max(1, hyde.hp - 15);
        this.hazardRings = [];
        this.spawnPopup(hyde.x, hyde.y + 3.0, hyde.z, trFmt(this.locale, "popBellStun"), "#facc15");
        this.showToast(trFmt(this.locale, "toastBellStun"));
      }
      return;
    }

    let dmg = this.getWeaponDamage(weapon);
    if (isAdsCrit) dmg = Math.round(dmg * spec.adsCritMult);
    if (target.kind === "hyde_boss" && target.stunTimer > 0) {
      dmg = Math.round(dmg * 1.4);
    }

    // Boomerang Tojo blades deal an extra 50% return cleave hit!
    const returnBonus = spec.boomerang ? Math.round(dmg * 0.5) : 0;
    const totalDmg = dmg + returnBonus;

    this.pushEvent(isAdsCrit ? "hit_crit" : "hit_enemy", target.x, target.y + 1.2, target.z);
    this.spawnImpact(target.x, target.kind === "hyde_boss" ? target.y + 1.6 : target.y, target.z, isAdsCrit ? 2.1 : 1.35, spec.colorHex);

    if (spec.boomerang) {
      this.spawnPopup(
        target.x,
        target.y + 2.4,
        target.z,
        trFmt(this.locale, "popReturnHit", { dmg: totalDmg }),
        "#93c5fd"
      );
    } else if (isAdsCrit) {
      this.spawnPopup(
        target.x,
        target.y + 2.4,
        target.z,
        trFmt(this.locale, "popCrit", { dmg: totalDmg }),
        "#fde047"
      );
    } else {
      this.spawnPopup(target.x, target.y + 2.2, target.z, String(totalDmg), "#f8fafc");
    }

    if (target.kind === "hyde_boss") {
      if (this.stage === "reach_belfry") {
        this.engageHyde();
      }
      target.hp = Math.max(0, target.hp - totalDmg);
      if (!target.enraged && target.hp > 0 && target.hp <= target.maxHp * 0.5) {
        target.enraged = true;
        this.pushEvent("hyde_roar", target.x, target.y, target.z);
        this.showToast(trFmt(this.locale, "toastHydeEnraged"));
      }
      if (target.hp <= 0) {
        this.onHydeDefeated(target);
      }
      return;
    }

    if (target.kind === "supply_crate") {
      target.hp = Math.max(0, target.hp - totalDmg);
      if (target.hp <= 0) {
        this.breakSupplyCrate(target);
      }
      return;
    }

    if (target.kind === "gargoyle_dummy") {
      target.hp = Math.max(0, target.hp - totalDmg);
      if (!this.dummyTested && this.unlockedWeapons.includes("gas_crossbow")) {
        this.dummyTested = true;
        this.essence += 30;
        this.recomputeVaticanStage();
        this.spawnPopup(target.x, target.y + 2.8, target.z, trFmt(this.locale, "popGargoyle"), "#4ade80");
        this.showToast(trFmt(this.locale, "toastDummyTested"));
      }
      if (target.hp <= 0) {
        target.alive = false;
        target.stateTimer = 2.0;
        this.spawnImpact(target.x, target.y, target.z, 3.0, 0xfde68a);
      }
    }
  }

  private onHydeDefeated(hyde: WorldTarget): void {
    hyde.alive = false;
    hyde.visible = false;
    this.hazardRings = [];
    this.enemyProjectiles = [];
    this.essence += 90;
    if (!this.completedActs.includes("act0_paris")) {
      this.completedActs.push("act0_paris");
    }
    if (!this.unlockedWeapons.includes("tojo_blades")) {
      this.unlockedWeapons.push("tojo_blades");
      this.secondarySlot = "tojo_blades";
    }
    this.pushEvent("hyde_defeated", hyde.x, hyde.y, hyde.z);
    this.showToast(trFmt(this.locale, "toastHydeDefeated"));
    this.openScript("hyde_defeated", () => {
      this.enterVaticanSanctuary(true);
    });
  }

  getAllWeaponIds(): readonly WeaponId[] {
    return WEAPON_ORDER;
  }
}
