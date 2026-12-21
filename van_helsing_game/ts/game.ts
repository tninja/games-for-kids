import {
  sampleBoomerangPosition,
  traceBallisticRay,
  type BallisticHit
} from "./ballistics";
import { pickLang, tr, trFmt } from "./i18n";
import {
  CONFESSION_LINES,
  DIALOGUE_SCRIPTS,
  MISSION_LINES,
  NARRATION_BEATS,
  type DialogueScriptId
} from "./narration";
import {
  createInitialBudapestState,
  createInitialBurningWindmillState,
  createInitialCarriageState,
  createInitialMuralState,
  rotateMuralRing,
  stepBudapestBallroom,
  stepBurningWindmill,
  stepCarriageChase,
  type BudapestMirrorState,
  type BurningWindmillState,
  type CarriageChaseState,
  type MuralPuzzleState
} from "./setpieces";
import type {
  ActId,
  ActiveBoomerangBlade,
  AllyState,
  CampaignStage,
  CrossbowBoltKind,
  DialogueLine,
  DifficultyMode,
  EdgeWarnings,
  EndingId,
  EnemyProjectile,
  FloatingPopup,
  FormId,
  GamePhase,
  GrappleAnchor,
  GrappleState,
  HazardRing,
  HitboxZone,
  ImpactBurst,
  LocaleId,
  MouseSensId,
  MusicVolumeId,
  NarrationBeat,
  NarrationId,
  ObjectiveStep,
  ObjectiveWaypoint,
  RelicFlags,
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
  BUDAPEST_EXIT_POS,
  BUDAPEST_MIRROR_POS,
  CARRIAGE_CRATE_SPAWNS,
  CARRIAGE_EXIT_POS,
  CARRIAGE_NITRO_POS,
  CASTLE_COIL_POSITIONS,
  CASTLE_CRATE_SPAWNS,
  CASTLE_MURAL_POS,
  CASTLE_SPIRE_GATE_POS,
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
  PROLOGUE_ESCAPE_POS,
  PROLOGUE_GRAPPLE_ANCHORS,
  SPIRE_ANNA_POS,
  SPIRE_CARL_POS,
  SPIRE_CURE_DURATION,
  SPIRE_CURE_PEDESTAL_POS,
  SPIRE_DRACULA_SPAWN,
  UPGRADE_SPECS,
  VATICAN_ALTAR_POS,
  VATICAN_CARL_POS,
  VATICAN_CONFESSION_POS,
  VATICAN_DEPART_POS,
  VATICAN_GARGOYLE_POS,
  VIEW_BLEND_DURATION,
  VILLAGE_ANNA_POS,
  VILLAGE_CARL_WORKSHOP_POS,
  VILLAGE_COACH_POS,
  VILLAGE_CRATE_SPAWNS,
  VILLAGE_GRAPPLE_ANCHORS,
  VILLAGE_NORTH_GATE_POS,
  WEAPON_ORDER,
  WEAPON_RACKS,
  WEAPON_SPECS,
  WINDMILL_CRATE_SPAWNS,
  WINDMILL_EXIT_POS,
  WINDMILL_MONSTER_POS,
  WINDMILL_SWITCH_1_POS,
  WINDMILL_SWITCH_2_POS,
  WORLD_RELIC_PEDESTALS,
  ZONE_BOUNDS,
  getWalkableElevation,
  resolveCircleWorldCollision
} from "./world";

const SOFT_LOCK_CONE_HIP = 0.26;
const SOFT_LOCK_CONE_ADS = 0.14;
const MOVE_SPEED_HUMAN = 6.2;
const MOVE_SPEED_ADS = 3.9;
const MOVE_SPEED_WOLF = 9.6;

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function normalizeAngle(a: number): number {
  return Math.atan2(Math.sin(a), Math.cos(a));
}

function makeTarget(
  partial: Partial<WorldTarget> & Pick<WorldTarget, "id" | "zone" | "kind" | "x" | "y" | "z" | "radius" | "hp">
): WorldTarget {
  const isBoss =
    partial.kind === "hyde_boss" ||
    partial.kind === "marishka_boss" ||
    partial.kind === "velkan_boss" ||
    partial.kind === "aleera_boss" ||
    partial.kind === "verona_boss" ||
    partial.kind === "dracula_boss";
  const maxStagger = partial.kind === "dracula_boss" ? 300 : isBoss ? 160 : 75;
  return {
    maxHp: partial.hp,
    alive: true,
    visible: true,
    hitFlash: 0,
    stunTimer: 0,
    burnTimer: 0,
    groundedTimer: 0,
    cooldown: 0,
    stateTimer: 1.5,
    orbitAngle: 0,
    baseAltitude: partial.y,
    hydeState: "stalk",
    leapStartX: partial.x,
    leapStartY: partial.y,
    leapStartZ: partial.z,
    leapTargetX: partial.x,
    leapTargetZ: partial.z,
    enraged: false,
    bossPhase: 1,
    aegisActive: false,
    aegisVulnerableTimer: 0,
    stagger: 0,
    maxStagger,
    wingDamage: 0,
    holySealTimer: 0,
    ...partial
  };
}

export class VanHelsingSimulation {
  phase: GamePhase = "title";
  zone: ZoneId = "paris_notre_dame";
  currentAct: ActId = "act0_paris";
  stage: CampaignStage = "reach_belfry";
  completedActs: ActId[] = [];

  // Player transform & motion
  x = 0;
  y = 0;
  vy = 0;
  z = 10.8;
  yaw = 0;
  pitch = 0.08;
  speed = 0;
  walkBob = 0;
  elapsed = 0;

  // V2 Combat depth: difficulty, dodge roll, perfect-dodge slow-mo, hitstop & bolts
  difficulty: DifficultyMode = "hunter_standard";
  crossbowBolt: CrossbowBoltKind = "steel";
  hitstopTimer = 0;
  reflexTimer = 0;
  bloomBoost = 0;
  dodgeTimer = 0;
  dodgeCooldown = 0;
  dodgeDirX = 0;
  dodgeDirZ = -1;
  dodgeStrafeDir = 1;
  activeBlades: ActiveBoomerangBlade[] = [];
  nextBladeEmpowered = false;
  aimHitZone: HitboxZone = "body";

  // V2 Phase 2: Active Companion Synergy Skill [Q], 3 Sacred Relics & Dual Endings
  allySkillCooldown = 0;
  relics: RelicFlags = {
    vaticanTornScroll: false,
    valeriousCrestShard: false,
    blessedRosarium: false
  };
  unlockedEndings: EndingId[] = [];
  lastEnding: EndingId = "canon_bittersweet";

  // V2 Phase 3 & 4: High-Speed Moving Coach Chase, Budapest Mirror Ballroom & Valerious 3-Ring Mural Cipher
  carriageChase: CarriageChaseState = createInitialCarriageState();
  budapestMirror: BudapestMirrorState = createInitialBudapestState();
  muralPuzzle: MuralPuzzleState = createInitialMuralState();
  muralAuraActive = false;
  burningWindmill: BurningWindmillState = createInitialBurningWindmillState();
  private fireBurnCooldown = 0;

  // Dual-view camera & combat states
  form: FormId = "human";
  viewMode: ViewMode = "tps";
  viewBlend = 1; // 0 = 1P FPV, 1 = 3P TPS
  tpsPreset: TpsPreset = "normal";
  adsBlend = 0;
  recoilKick = 0;
  recoilHand = 1; // alternates left/right revolver & werewolf claws
  cameraShake = 0;
  hurtFlash = 0;
  hitMarkerTimer = 0;
  hitMarkerCrit = false;
  hintTimer = 0;

  // Silver Moon Werewolf form state
  werewolfUnlocked = false;
  lunarMedallionUnlocked = false;
  lunarRage = 0; // 0..100
  werewolfTimer = 0;
  werewolfMaxDuration = 18;
  clawComboStep = 0;
  pounceCooldown = 0;
  pounceActiveTimer = 0;
  pounceStartX = 0;
  pounceStartZ = 0;
  pounceEndX = 0;
  pounceEndZ = 0;
  howlCooldown = 0;
  howlPulseTimer = 0;

  // RPG stats & progression
  locale: LocaleId = "en";
  mouseSens: MouseSensId = "med";
  muted = false;
  musicMuted = false;
  musicVolume: MusicVolumeId = "normal";
  voiceEnabled = true;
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

  // Weapon timers & drum ammo
  fireCooldown = 0;
  sunlightCooldown = 0;
  crossbowAmmo = 24;
  crossbowReloadTimer = 0;
  shotsFired = 0;
  shotsHit = 0;

  // Vatican & Campaign interactive flags
  confessed = false;
  missionAccepted = false;
  armoryUnlocked = false;
  carlGreeted = false;
  dummyTested = false;
  armoryFocusWeapon: WeaponId = "gas_crossbow";
  dialogueCameraFocus: "none" | "altar" | "carl" = "none";
  chapterSelectRequested = false;

  // Phase 2 Act-specific interactive flags
  dynamo1On = false;
  dynamo2On = false;
  monsterAwakened = false;
  cureTimer = 0;
  cureChime = 0;

  // Interactive narrative states
  activeNarrationId: NarrationId | null = null;
  private afterNarration: (() => void) | null = null;
  confessionIndex = 0;
  private dialogueQueue: DialogueLine[] = [];
  private dialogueIndex = 0;
  private afterDialogue: (() => void) | null = null;

  // Allies, targets, hazards, projectiles, VFX
  allies: AllyState[] = [];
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
    return this.grapple.active || this.pounceActiveTimer > 0;
  }

  get dodgeActive(): boolean {
    return this.dodgeTimer > 0;
  }

  get isDodgeInvulnerable(): boolean {
    return this.dodgeTimer > 0.16;
  }

  get reflexStrength(): number {
    return clamp(this.reflexTimer / 0.85, 0, 1);
  }

  get relicCount(): number {
    let n = 0;
    if (this.relics.vaticanTornScroll) n += 1;
    if (this.relics.valeriousCrestShard) n += 1;
    if (this.relics.blessedRosarium) n += 1;
    return n;
  }

  get activeCompanionSkillId(): "anna" | "monster" | "carl" | null {
    const visibleAllies = this.allies.filter((a) => a.zone === this.zone && a.visible);
    if (visibleAllies.some((a) => a.id === "anna")) return "anna";
    if (this.monsterAwakened && visibleAllies.some((a) => a.id === "monster")) return "monster";
    if (visibleAllies.some((a) => a.id === "carl")) return "carl";
    return null;
  }

  get finisherTarget(): WorldTarget | null {
    if (this.phase !== "explore" || this.form === "werewolf") {
      return null;
    }
    let best: WorldTarget | null = null;
    let bestDist = 5.6;
    for (const t of this.targets) {
      if (t.zone !== this.zone || !t.alive || !t.visible) {
        continue;
      }
      if (
        t.kind === "belfry_bell" ||
        t.kind === "supply_crate" ||
        t.kind === "gargoyle_dummy" ||
        t.kind === "lightning_coil"
      ) {
        continue;
      }
      if (t.kind === "dracula_boss" && t.aegisActive) {
        continue;
      }
      const isVulnerable =
        t.stunTimer > 0 || t.groundedTimer > 0 || t.stagger >= t.maxStagger;
      if (!isVulnerable) {
        continue;
      }
      const d = Math.hypot(t.x - this.x, (t.y - this.y) * 0.65, t.z - this.z);
      if (d < bestDist) {
        bestDist = d;
        best = t;
      }
    }
    return best;
  }

  constructor() {
    this.initParisTargets();
  }

  get eyeHeight(): number {
    return this.form === "werewolf" ? EYE_HEIGHT_WOLF : EYE_HEIGHT_HUMAN;
  }

  get softLockConeRad(): number {
    if (this.form === "werewolf") return 0.44;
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

  get sunlightCooldownDuration(): number {
    if (this.upgrades.gadget_recharge === 3) return 1.9;
    if (this.upgrades.gadget_recharge === 2) return 2.5;
    return 3.2;
  }

  get sunlightRadius(): number {
    const arr = WEAPON_SPECS.sunlight_bomb.aoeRadius!;
    return arr[this.upgrades.gadget_recharge - 1];
  }

  get werewolfDurationLimit(): number {
    if (this.upgrades.lunar_control === 3) return 32;
    if (this.upgrades.lunar_control === 2) return 24;
    return 18;
  }

  get lunarChargeMultiplier(): number {
    if (this.upgrades.lunar_control === 3) return 1.5;
    if (this.upgrades.lunar_control === 2) return 1.25;
    return 1.0;
  }

  get pounceCooldownDuration(): number {
    if (this.upgrades.lunar_control === 3) return 1.6;
    if (this.upgrades.lunar_control === 2) return 2.0;
    return 2.4;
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

  get activeBossTarget(): WorldTarget | null {
    for (const t of this.targets) {
      if (t.zone !== this.zone || !t.alive || !t.visible) continue;
      if (
        t.kind === "hyde_boss" ||
        t.kind === "marishka_boss" ||
        t.kind === "velkan_boss" ||
        t.kind === "aleera_boss" ||
        t.kind === "verona_boss" ||
        t.kind === "dracula_boss"
      ) {
        if (t.kind === "hyde_boss" && this.stage !== "defeat_hyde") continue;
        return t;
      }
    }
    return null;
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
    const base = spec.damage[this.upgrades.silver_firepower - 1];
    return this.muralAuraActive ? Math.round(base * 1.25) : base;
  }

  getClawDamage(comboStep: number): number {
    const base = comboStep === 2 ? 78 : comboStep === 1 ? 52 : 42;
    const mult = this.upgrades.silver_firepower === 3 ? 1.55 : this.upgrades.silver_firepower === 2 ? 1.28 : 1.0;
    return Math.round(base * mult);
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
      case "marishka_boss":
        return tr(this.locale, "targetMarishka");
      case "dwergi":
        return tr(this.locale, "targetDwergi");
      case "velkan_boss":
        return tr(this.locale, "targetVelkan");
      case "vampire_brood":
        return tr(this.locale, "targetBrood");
      case "nitro_barrel":
        return tr(this.locale, "targetNitroBarrel");
      case "ballroom_vampire":
        return tr(this.locale, "targetBallroomVampire");
      case "lightning_coil":
        return tr(this.locale, "targetCoil");
      case "aleera_boss":
        return tr(this.locale, "targetAleera");
      case "verona_boss":
        return tr(this.locale, "targetVerona");
      case "dracula_boss":
        return tr(this.locale, target.bossPhase >= 2 ? "targetHellbeast" : "targetDracula");
    }
  }

  get objectiveText(): string {
    switch (this.stage) {
      case "prologue_escape_windmill":
        return trFmt(this.locale, "objPrologueEscape", {
          fire: Math.max(0, this.burningWindmill.fireY).toFixed(1)
        });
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
      case "act1_meet_anna":
        return trFmt(this.locale, "objAct1MeetAnna");
      case "act1_defeat_marishka":
        return trFmt(this.locale, "objAct1Marishka");
      case "act1_depart_windmill":
        return trFmt(this.locale, "objAct1Depart");
      case "act2_clear_windmill":
        return trFmt(this.locale, "objAct2Clear");
      case "act2_wake_monster":
        return trFmt(this.locale, "objAct2Wake");
      case "act2_depart_carriage":
        return trFmt(this.locale, "objAct2Depart");
      case "act3_defend_carriage":
        return trFmt(this.locale, "objAct3Defend");
      case "act3_velkan_ambush":
        return trFmt(this.locale, "objAct3Velkan");
      case "act3_depart_castle":
        return trFmt(this.locale, "objAct3Depart");
      case "act3b_mirror_recon":
        return trFmt(this.locale, "objBudapestRecon", {
          done: this.budapestMirror.vampiresUnmasked
        });
      case "act3b_ballroom_breakout":
        return trFmt(this.locale, "objBudapestBreakout");
      case "act3b_depart_castle":
        return trFmt(this.locale, "objBudapestDepart");
      case "act4_destroy_coils":
        return trFmt(this.locale, "objAct4Coils");
      case "act4_defeat_brides":
        return trFmt(this.locale, "objAct4Brides");
      case "act4_depart_spire":
        return trFmt(this.locale, "objAct4Depart");
      case "act5_dracula_phase1":
        return trFmt(this.locale, "objAct5Phase1");
      case "act5_dracula_phase2":
        return trFmt(this.locale, "objAct5Phase2");
      case "act5_cure_race":
        return trFmt(this.locale, "objAct5Cure");
      case "campaign_complete":
        return trFmt(this.locale, "objCampaignDone");
    }
  }

  get activeTipText(): string {
    if (this.form === "werewolf") return trFmt(this.locale, "tipAct5Wolf");
    switch (this.stage) {
      case "prologue_escape_windmill":
        return trFmt(this.locale, "tipPrologue1887");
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
        return trFmt(this.locale, "tipVaticanDepart");
      case "act1_meet_anna":
      case "act1_defeat_marishka":
      case "act1_depart_windmill":
        return trFmt(this.locale, "tipAct1");
      case "act2_clear_windmill":
      case "act2_wake_monster":
      case "act2_depart_carriage":
        return trFmt(this.locale, "tipAct2");
      case "act3_defend_carriage":
      case "act3_velkan_ambush":
      case "act3_depart_castle":
        return trFmt(this.locale, "tipAct3");
      case "act3b_mirror_recon":
      case "act3b_ballroom_breakout":
      case "act3b_depart_castle":
        return trFmt(this.locale, "tipBudapest");
      case "act4_destroy_coils":
      case "act4_defeat_brides":
      case "act4_depart_spire":
        return trFmt(this.locale, "tipAct4");
      case "act5_dracula_phase1":
      case "act5_dracula_phase2":
        return trFmt(this.locale, "tipAct5Human");
      case "act5_cure_race":
        return trFmt(this.locale, "tipAct5Cure");
      case "campaign_complete":
        return trFmt(this.locale, "tipFreeRoam");
    }
  }

  get caseSteps(): ObjectiveStep[] {
    const done = (act: ActId) => this.completedActs.includes(act);
    const statusFor = (isDone: boolean, active: boolean): "done" | "active" | "pending" =>
      isDone ? "done" : active ? "active" : "pending";

    return [
      { id: "step1", text: trFmt(this.locale, "step1"), status: statusFor(done("act0_paris"), this.currentAct === "act0_paris") },
      { id: "step2", text: trFmt(this.locale, "step2"), status: statusFor(done("vatican"), this.currentAct === "vatican") },
      { id: "step3", text: trFmt(this.locale, "step3"), status: statusFor(done("act1_village"), this.currentAct === "act1_village") },
      { id: "step4", text: trFmt(this.locale, "step4"), status: statusFor(done("act2_windmill"), this.currentAct === "act2_windmill") },
      { id: "step5", text: trFmt(this.locale, "step5"), status: statusFor(done("act3_carriage"), this.currentAct === "act3_carriage") },
      { id: "step6", text: trFmt(this.locale, "step6"), status: statusFor(done("act4_castle"), this.currentAct === "act4_castle") },
      { id: "step7", text: trFmt(this.locale, "step7"), status: statusFor(done("act5_spire"), this.currentAct === "act5_spire") }
    ];
  }

  get objectiveWaypoint(): ObjectiveWaypoint | null {
    if (this.zone === "prologue_1887") {
      return {
        x: PROLOGUE_ESCAPE_POS.x,
        y: PROLOGUE_ESCAPE_POS.y + 1.8,
        z: PROLOGUE_ESCAPE_POS.z,
        label: trFmt(this.locale, "wpPrologueEscapeLabel"),
        tag: trFmt(this.locale, "wpPrologueEscapeTag"),
        colorHex: 0xe2e8f0
      };
    }

    if (this.zone === "paris_notre_dame") {
      if (this.stage === "reach_belfry") {
        return { x: 0, y: 3.4, z: -12.5, label: trFmt(this.locale, "wpBelfryLabel"), tag: trFmt(this.locale, "wpBelfryTag"), colorHex: 0xfacc15 };
      }
      const hyde = this.findTarget("paris_mr_hyde");
      if (hyde && hyde.alive) {
        return { x: hyde.x, y: hyde.y + 3.2, z: hyde.z, label: trFmt(this.locale, "wpHydeLabel"), tag: trFmt(this.locale, "wpHydeTag"), colorHex: 0xef4444 };
      }
      return null;
    }

    if (this.zone === "vatican_sanctuary") {
      if (this.stage === "vatican_confess") return { x: VATICAN_CONFESSION_POS.x, y: 2.6, z: VATICAN_CONFESSION_POS.z, label: trFmt(this.locale, "wpConfessLabel"), tag: trFmt(this.locale, "wpConfessTag"), colorHex: 0xf59e0b };
      if (this.stage === "vatican_mission") return { x: VATICAN_ALTAR_POS.x, y: 2.7, z: VATICAN_ALTAR_POS.z, label: trFmt(this.locale, "wpAltarLabel"), tag: trFmt(this.locale, "wpAltarTag"), colorHex: 0xfacc15 };
      if (this.stage === "vatican_armory") return { x: 8.8, y: 2.2, z: 7.6, label: trFmt(this.locale, "wpArmoryLabel"), tag: trFmt(this.locale, "wpArmoryTag"), colorHex: 0x38bdf8 };
      if (this.stage === "vatican_test_dummy") return { x: VATICAN_GARGOYLE_POS.x, y: 3.1, z: VATICAN_GARGOYLE_POS.z, label: trFmt(this.locale, "wpGargoyleLabel"), tag: trFmt(this.locale, "wpGargoyleTag"), colorHex: 0xf59e0b };
      if (this.stage === "vatican_depart") return { x: VATICAN_DEPART_POS.x, y: 2.8, z: VATICAN_DEPART_POS.z, label: trFmt(this.locale, "wpDepartLabel"), tag: trFmt(this.locale, "wpDepartTag"), colorHex: 0x22c55e };
      return null;
    }

    if (this.zone === "transylvania_hub") {
      if (this.stage === "act1_meet_anna") return { x: VILLAGE_ANNA_POS.x, y: 2.6, z: VILLAGE_ANNA_POS.z, label: trFmt(this.locale, "wpAnnaLabel"), tag: trFmt(this.locale, "wpAnnaTag"), colorHex: 0xf59e0b };
      if (this.stage === "act1_defeat_marishka") {
        const m = this.findTarget("act1_marishka");
        if (m && m.alive) return { x: m.x, y: m.y + 1.8, z: m.z, label: trFmt(this.locale, "wpMarishkaLabel"), tag: trFmt(this.locale, "wpMarishkaTag"), colorHex: 0xef4444 };
      }
      if (this.stage === "act1_depart_windmill") {
        return { x: VILLAGE_NORTH_GATE_POS.x, y: 3.0, z: VILLAGE_NORTH_GATE_POS.z, label: trFmt(this.locale, "wpWindmillGateLabel"), tag: trFmt(this.locale, "wpWindmillGateTag"), colorHex: 0x22c55e };
      }
      return null;
    }

    if (this.zone === "windmill_lab") {
      if (this.stage === "act2_clear_windmill") {
        const enemy = this.targets.find((t) => t.zone === "windmill_lab" && t.kind !== "supply_crate" && t.alive);
        if (enemy) return { x: enemy.x, y: enemy.y + 2.4, z: enemy.z, label: this.getTargetLabel(enemy), tag: trFmt(this.locale, "wpHydeTag"), colorHex: 0xef4444 };
      }
      if (this.stage === "act2_wake_monster") {
        const sw = !this.dynamo1On ? WINDMILL_SWITCH_1_POS : WINDMILL_SWITCH_2_POS;
        return { x: sw.x, y: 2.4, z: sw.z, label: trFmt(this.locale, "wpDynamoLabel"), tag: trFmt(this.locale, "wpDynamoTag"), colorHex: 0x38bdf8 };
      }
      if (this.stage === "act2_depart_carriage") {
        return { x: WINDMILL_EXIT_POS.x, y: 2.8, z: WINDMILL_EXIT_POS.z, label: trFmt(this.locale, "wpCarriageExitLabel"), tag: trFmt(this.locale, "wpCarriageExitTag"), colorHex: 0x22c55e };
      }
      return null;
    }

    if (this.zone === "carriage_crypt") {
      if (this.stage === "act3_defend_carriage" || this.stage === "act3_velkan_ambush") {
        const enemy = this.targets.find((t) => t.zone === "carriage_crypt" && t.kind !== "supply_crate" && t.alive && t.visible);
        if (enemy) return { x: enemy.x, y: enemy.y + 2.0, z: enemy.z, label: this.getTargetLabel(enemy), tag: trFmt(this.locale, "wpMarishkaTag"), colorHex: 0xef4444 };
      }
      if (this.stage === "act3_depart_castle") {
        return { x: CARRIAGE_EXIT_POS.x, y: 2.8, z: CARRIAGE_EXIT_POS.z, label: trFmt(this.locale, "wpPortalGateLabel"), tag: trFmt(this.locale, "wpPortalGateTag"), colorHex: 0x38bdf8 };
      }
      return null;
    }

    if (this.zone === "budapest_ballroom") {
      if (this.stage === "act3b_mirror_recon") {
        return {
          x: BUDAPEST_MIRROR_POS.x,
          y: BUDAPEST_MIRROR_POS.y,
          z: BUDAPEST_MIRROR_POS.z,
          label: trFmt(this.locale, "wpBudapestMirrorLabel"),
          tag: trFmt(this.locale, "wpBudapestMirrorTag"),
          colorHex: 0xf43f5e
        };
      }
      if (this.stage === "act3b_ballroom_breakout") {
        const foe = this.targets.find((t) => t.zone === "budapest_ballroom" && t.alive && t.visible);
        if (foe) {
          return { x: foe.x, y: foe.y + 2.0, z: foe.z, label: this.getTargetLabel(foe), tag: trFmt(this.locale, "wpBudapestMirrorTag"), colorHex: 0xef4444 };
        }
      }
      if (this.stage === "act3b_depart_castle") {
        return {
          x: BUDAPEST_EXIT_POS.x,
          y: 2.8,
          z: BUDAPEST_EXIT_POS.z,
          label: trFmt(this.locale, "wpBudapestExitLabel"),
          tag: trFmt(this.locale, "wpBudapestExitTag"),
          colorHex: 0x38bdf8
        };
      }
      return null;
    }

    if (this.zone === "castle_gallery") {
      if (this.stage === "act4_destroy_coils") {
        const coil = this.targets.find((t) => t.zone === "castle_gallery" && t.kind === "lightning_coil" && t.alive);
        if (coil) return { x: coil.x, y: coil.y + 2.4, z: coil.z, label: trFmt(this.locale, "wpCoilLabel"), tag: trFmt(this.locale, "wpCoilTag"), colorHex: 0x38bdf8 };
      }
      if (this.stage === "act4_defeat_brides") {
        const bride = this.targets.find((t) => t.zone === "castle_gallery" && (t.kind === "aleera_boss" || t.kind === "verona_boss") && t.alive);
        if (bride) return { x: bride.x, y: bride.y + 1.8, z: bride.z, label: this.getTargetLabel(bride), tag: trFmt(this.locale, "wpMarishkaTag"), colorHex: 0xef4444 };
      }
      if (this.stage === "act4_depart_spire") {
        return { x: CASTLE_SPIRE_GATE_POS.x, y: 3.0, z: CASTLE_SPIRE_GATE_POS.z, label: trFmt(this.locale, "wpSpireGateLabel"), tag: trFmt(this.locale, "wpSpireGateTag"), colorHex: 0xf43f5e };
      }
      return null;
    }

    if (this.zone === "dracula_spire") {
      if (this.stage === "act5_cure_race") {
        return { x: SPIRE_CURE_PEDESTAL_POS.x, y: 2.5, z: SPIRE_CURE_PEDESTAL_POS.z, label: trFmt(this.locale, "wpCureLabel"), tag: trFmt(this.locale, "wpCureTag"), colorHex: 0x22c55e };
      }
      const drac = this.findTarget("act5_dracula");
      if (drac && drac.alive) {
        return { x: drac.x, y: drac.y + 3.0, z: drac.z, label: trFmt(this.locale, "wpDraculaLabel"), tag: trFmt(this.locale, "wpDraculaTag"), colorHex: 0xf43f5e };
      }
    }

    return null;
  }

  get interactionPrompt(): string | null {
    if (this.phase !== "explore") return null;

    if (this.finisherTarget) {
      return trFmt(this.locale, "promptFinisher");
    }

    for (const rel of WORLD_RELIC_PEDESTALS) {
      if (
        rel.zone === this.zone &&
        !this.relics[rel.key] &&
        Math.hypot(this.x - rel.x, this.z - rel.z) <= 3.6
      ) {
        return trFmt(this.locale, "promptRelicPickup", {
          relic: this.getRelicDisplayName(rel.key)
        });
      }
    }

    if (this.zone === "prologue_1887") {
      if (
        this.y >= 7.8 &&
        Math.hypot(this.x - PROLOGUE_ESCAPE_POS.x, this.z - PROLOGUE_ESCAPE_POS.z) <= 4.5
      ) {
        return trFmt(this.locale, "promptPrologueEscape");
      }
      return null;
    }

    if (this.zone === "vatican_sanctuary") {
      if (Math.hypot(this.x - VATICAN_CONFESSION_POS.x, this.z - VATICAN_CONFESSION_POS.z) <= 3.3) {
        return trFmt(this.locale, "promptConfess");
      }
      if (Math.hypot(this.x - VATICAN_ALTAR_POS.x, this.z - VATICAN_ALTAR_POS.z) <= 3.8) {
        return this.confessed ? trFmt(this.locale, "promptAltar") : trFmt(this.locale, "promptAltarNeedConfess");
      }
      if (this.armoryUnlocked) {
        for (const rack of WEAPON_RACKS) {
          if (Math.hypot(this.x - rack.x, this.z - rack.z) <= 3.1) {
            return trFmt(this.locale, "promptArmoryRack", { weapon: this.getWeaponDisplayName(rack.weaponId) });
          }
        }
        if (Math.hypot(this.x - VATICAN_CARL_POS.x, this.z - VATICAN_CARL_POS.z) <= 3.3) {
          return trFmt(this.locale, "promptCarl");
        }
        if (Math.hypot(this.x - VATICAN_DEPART_POS.x, this.z - VATICAN_DEPART_POS.z) <= 3.5) {
          if (this.stage === "vatican_depart") return trFmt(this.locale, "promptDepart");
          if (this.completedActs.includes("vatican")) return trFmt(this.locale, "promptReturnTransylvania");
        }
      }
      return null;
    }

    if (this.zone === "transylvania_hub") {
      if (Math.hypot(this.x - VILLAGE_CARL_WORKSHOP_POS.x, this.z - VILLAGE_CARL_WORKSHOP_POS.z) <= 3.6) {
        return trFmt(this.locale, "promptCarlWorkshop");
      }
      if (Math.hypot(this.x - VILLAGE_COACH_POS.x, this.z - VILLAGE_COACH_POS.z) <= 4.0) {
        return trFmt(this.locale, "promptCoachChapters");
      }
      if (Math.hypot(this.x - VILLAGE_NORTH_GATE_POS.x, this.z - VILLAGE_NORTH_GATE_POS.z) <= 4.2) {
        if (this.stage === "act1_depart_windmill") return trFmt(this.locale, "promptNorthWindmill");
        if (this.completedActs.includes("act5_spire")) return trFmt(this.locale, "promptReplayDraculaGate");
      }
      return null;
    }

    if (this.zone === "windmill_lab") {
      if (this.stage === "act2_wake_monster") {
        const done = (this.dynamo1On ? 1 : 0) + (this.dynamo2On ? 1 : 0);
        if (!this.dynamo1On && Math.hypot(this.x - WINDMILL_SWITCH_1_POS.x, this.z - WINDMILL_SWITCH_1_POS.z) <= 3.5) {
          return trFmt(this.locale, "promptDynamo", { done });
        }
        if (!this.dynamo2On && Math.hypot(this.x - WINDMILL_SWITCH_2_POS.x, this.z - WINDMILL_SWITCH_2_POS.z) <= 3.5) {
          return trFmt(this.locale, "promptDynamo", { done });
        }
      }
      if (this.stage === "act2_depart_carriage" && Math.hypot(this.x - WINDMILL_EXIT_POS.x, this.z - WINDMILL_EXIT_POS.z) <= 4.0) {
        return trFmt(this.locale, "promptWindmillExit");
      }
      return null;
    }

    if (this.zone === "carriage_crypt") {
      if (this.stage === "act3_depart_castle" && Math.hypot(this.x - CARRIAGE_EXIT_POS.x, this.z - CARRIAGE_EXIT_POS.z) <= 4.0) {
        return trFmt(this.locale, "promptCarriageExit");
      }
      return null;
    }

    if (this.zone === "budapest_ballroom") {
      if (
        this.stage === "act3b_depart_castle" &&
        Math.hypot(this.x - BUDAPEST_EXIT_POS.x, this.z - BUDAPEST_EXIT_POS.z) <= 4.2
      ) {
        return trFmt(this.locale, "promptBudapestExit");
      }
      return null;
    }

    if (this.zone === "castle_gallery") {
      if (
        !this.muralPuzzle.solved &&
        Math.hypot(this.x - CASTLE_MURAL_POS.x, this.z - CASTLE_MURAL_POS.z) <= 4.2
      ) {
        return trFmt(this.locale, "promptCastleMural");
      }
      if (this.stage === "act4_depart_spire" && Math.hypot(this.x - CASTLE_SPIRE_GATE_POS.x, this.z - CASTLE_SPIRE_GATE_POS.z) <= 4.2) {
        return trFmt(this.locale, "promptCastleSpireGate");
      }
      return null;
    }

    if (this.zone === "dracula_spire" && this.stage === "act5_cure_race") {
      if (Math.hypot(this.x - SPIRE_CURE_PEDESTAL_POS.x, this.z - SPIRE_CURE_PEDESTAL_POS.z) <= 4.0) {
        return trFmt(this.locale, "promptCurePedestal");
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
    this.werewolfMaxDuration = this.werewolfDurationLimit;
  }

  private resetTransientCombatState(): void {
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
    this.pounceActiveTimer = 0;
    this.pounceCooldown = 0;
    this.howlCooldown = 0;
    this.howlPulseTimer = 0;
    this.vy = 0;
    this.hitstopTimer = 0;
    this.reflexTimer = 0;
    this.bloomBoost = 0;
    this.dodgeTimer = 0;
    this.dodgeCooldown = 0;
    this.activeBlades = [];
    this.nextBladeEmpowered = false;
    this.allySkillCooldown = 0;
  }

  private initParisTargets(): void {
    this.allies = [];
    this.targets = [
      makeTarget({
        id: "paris_mr_hyde",
        zone: "paris_notre_dame",
        kind: "hyde_boss",
        x: PARIS_HYDE_LEDGE.x,
        y: PARIS_HYDE_LEDGE.y,
        z: PARIS_HYDE_LEDGE.z,
        radius: 1.45,
        hp: 260,
        stateTimer: 1.4,
        hydeState: "perched"
      }),
      makeTarget({
        id: "paris_belfry_bell",
        zone: "paris_notre_dame",
        kind: "belfry_bell",
        x: PARIS_BELL_POS.x,
        y: PARIS_BELL_POS.y,
        z: PARIS_BELL_POS.z,
        radius: 1.75,
        hp: 9999,
        hydeState: "perched"
      }),
      ...PARIS_CRATE_SPAWNS.map((c) =>
        makeTarget({
          id: c.id,
          zone: "paris_notre_dame",
          kind: "supply_crate",
          x: c.x,
          y: 0.72,
          z: c.z,
          radius: 0.95,
          hp: 24,
          hydeState: "perched"
        })
      )
    ];
  }

  private initVaticanTargets(): void {
    this.allies = [];
    this.targets = [
      makeTarget({
        id: "vatican_gargoyle_dummy",
        zone: "vatican_sanctuary",
        kind: "gargoyle_dummy",
        x: VATICAN_GARGOYLE_POS.x,
        y: VATICAN_GARGOYLE_POS.y,
        z: VATICAN_GARGOYLE_POS.z,
        radius: 1.35,
        hp: 80,
        hydeState: "perched"
      })
    ];
  }

  private initTransylvaniaTargets(includeBoss: boolean): void {
    this.allies = [
      { id: "anna", zone: "transylvania_hub", x: VILLAGE_ANNA_POS.x, y: 0, z: VILLAGE_ANNA_POS.z, yaw: 0, visible: true, fireCooldown: 1.4 },
      { id: "carl", zone: "transylvania_hub", x: VILLAGE_CARL_WORKSHOP_POS.x, y: 0, z: VILLAGE_CARL_WORKSHOP_POS.z, yaw: 0.8, visible: true, fireCooldown: 99 }
    ];
    const crates = VILLAGE_CRATE_SPAWNS.map((c) =>
      makeTarget({
        id: c.id,
        zone: "transylvania_hub",
        kind: "supply_crate",
        x: c.x,
        y: 0.72,
        z: c.z,
        radius: 0.95,
        hp: 24,
        hydeState: "perched"
      })
    );
    this.targets = includeBoss
      ? [
          makeTarget({
            id: "act1_marishka",
            zone: "transylvania_hub",
            kind: "marishka_boss",
            x: 0.0,
            y: 8.6,
            z: -8.0,
            radius: 1.55,
            hp: 320,
            baseAltitude: 8.4,
            orbitAngle: 0.35,
            hydeState: "orbit_high",
            stateTimer: 1.5
          }),
          makeTarget({
            id: "act1_aleera",
            zone: "transylvania_hub",
            kind: "aleera_boss",
            x: -11.0,
            y: 7.4,
            z: -5.0,
            radius: 1.45,
            hp: 240,
            baseAltitude: 7.4,
            orbitAngle: 2.35,
            hydeState: "orbit_high",
            stateTimer: 2.1
          }),
          makeTarget({
            id: "act1_verona",
            zone: "transylvania_hub",
            kind: "verona_boss",
            x: 11.0,
            y: 7.8,
            z: -6.5,
            radius: 1.45,
            hp: 240,
            baseAltitude: 7.8,
            orbitAngle: 4.5,
            hydeState: "orbit_high",
            stateTimer: 2.6
          }),
          ...crates
        ]
      : [...crates];
  }

  private initWindmillTargets(): void {
    this.dynamo1On = false;
    this.dynamo2On = false;
    this.monsterAwakened = false;
    this.allies = [
      { id: "carl", zone: "windmill_lab", x: -4.2, y: 0, z: 14.0, yaw: 0, visible: true, fireCooldown: 99 },
      { id: "monster", zone: "windmill_lab", x: WINDMILL_MONSTER_POS.x, y: 0, z: WINDMILL_MONSTER_POS.z, yaw: 0, visible: true, fireCooldown: 99 }
    ];
    this.targets = [
      makeTarget({ id: "act2_dwergi_1", zone: "windmill_lab", kind: "dwergi", x: -7.5, y: 0, z: 2.0, radius: 0.9, hp: 45, stateTimer: 1.4 }),
      makeTarget({ id: "act2_dwergi_2", zone: "windmill_lab", kind: "dwergi", x: 7.5, y: 0, z: 2.0, radius: 0.9, hp: 45, stateTimer: 1.9 }),
      makeTarget({ id: "act2_dwergi_3", zone: "windmill_lab", kind: "dwergi", x: 0, y: 0, z: -2.0, radius: 0.9, hp: 45, stateTimer: 2.3 }),
      makeTarget({ id: "act2_velkan", zone: "windmill_lab", kind: "velkan_boss", x: 0, y: 0, z: -9.5, radius: 1.4, hp: 340, stateTimer: 1.8 }),
      ...WINDMILL_CRATE_SPAWNS.map((c) =>
        makeTarget({ id: c.id, zone: "windmill_lab", kind: "supply_crate", x: c.x, y: 0.72, z: c.z, radius: 0.95, hp: 24, hydeState: "perched" })
      )
    ];
  }

  private initCarriageTargets(): void {
    this.carriageChase = createInitialCarriageState();
    this.carriageChase.active = true;
    this.allies = [
      { id: "anna", zone: "carriage_crypt", x: -4.2, y: 0, z: 2.8, yaw: 0, visible: true, fireCooldown: 1.6 },
      { id: "carl", zone: "carriage_crypt", x: 4.2, y: 0, z: 2.8, yaw: 0, visible: true, fireCooldown: 99 }
    ];
    this.targets = [
      makeTarget({ id: "act3_brood_1", zone: "carriage_crypt", kind: "vampire_brood", x: -9, y: 3.2, z: -5, radius: 1.0, hp: 28, baseAltitude: 3.2, orbitAngle: 0.4, hydeState: "orbit_high", stateTimer: 1.6 }),
      makeTarget({ id: "act3_brood_2", zone: "carriage_crypt", kind: "vampire_brood", x: 9, y: 3.5, z: -5, radius: 1.0, hp: 28, baseAltitude: 3.5, orbitAngle: 2.0, hydeState: "orbit_high", stateTimer: 2.0 }),
      makeTarget({ id: "act3_brood_3", zone: "carriage_crypt", kind: "vampire_brood", x: -6, y: 2.8, z: -9, radius: 1.0, hp: 28, baseAltitude: 2.8, orbitAngle: 3.7, hydeState: "orbit_high", stateTimer: 2.4 }),
      makeTarget({ id: "act3_brood_4", zone: "carriage_crypt", kind: "vampire_brood", x: 6, y: 3.0, z: -9, radius: 1.0, hp: 28, baseAltitude: 3.0, orbitAngle: 5.1, hydeState: "orbit_high", stateTimer: 2.8 }),
      makeTarget({
        id: "act3_nitro_barrel",
        zone: "carriage_crypt",
        kind: "nitro_barrel",
        x: CARRIAGE_NITRO_POS.x,
        y: CARRIAGE_NITRO_POS.y,
        z: CARRIAGE_NITRO_POS.z,
        radius: 1.35,
        hp: 15,
        alive: true,
        visible: true,
        hydeState: "perched"
      }),
      makeTarget({
        id: "act3_velkan_ambush",
        zone: "carriage_crypt",
        kind: "velkan_boss",
        x: 0,
        y: 0,
        z: -10.5,
        radius: 1.4,
        hp: 260,
        alive: true,
        visible: false,
        stateTimer: 1.4
      }),
      ...CARRIAGE_CRATE_SPAWNS.map((c) =>
        makeTarget({ id: c.id, zone: "carriage_crypt", kind: "supply_crate", x: c.x, y: 0.72, z: c.z, radius: 0.95, hp: 24, hydeState: "perched" })
      )
    ];
  }

  private initBudapestTargets(): void {
    this.budapestMirror = createInitialBudapestState();
    this.budapestMirror.active = true;
    this.allies = [
      { id: "anna", zone: "budapest_ballroom", x: 0, y: 0, z: -8.5, yaw: Math.PI, visible: true, fireCooldown: 99 },
      { id: "carl", zone: "budapest_ballroom", x: 5.5, y: 0, z: 9.5, yaw: 0, visible: true, fireCooldown: 99 }
    ];
    const vampireGuests = this.budapestMirror.guests.filter((g) => g.isVampire);
    this.targets = vampireGuests.map((g) =>
      makeTarget({
        id: g.id,
        zone: "budapest_ballroom",
        kind: "ballroom_vampire",
        x: g.x,
        y: 1.1,
        z: g.z,
        radius: 1.1,
        hp: g.hp,
        stateTimer: 1.8
      })
    );
  }

  private initCastleGalleryTargets(): void {
    this.allies = [
      { id: "anna", zone: "castle_gallery", x: -4.8, y: 0, z: 12.5, yaw: 0, visible: true, fireCooldown: 1.5 },
      { id: "carl", zone: "castle_gallery", x: 4.8, y: 0, z: 12.5, yaw: 0, visible: true, fireCooldown: 99 }
    ];
    this.targets = [
      ...CASTLE_COIL_POSITIONS.map((c) =>
        makeTarget({
          id: c.id,
          zone: "castle_gallery",
          kind: "lightning_coil",
          x: c.x,
          y: c.y,
          z: c.z,
          radius: 1.45,
          hp: 95,
          hydeState: "perched"
        })
      ),
      makeTarget({
        id: "act4_aleera",
        zone: "castle_gallery",
        kind: "aleera_boss",
        x: -10,
        y: 8.2,
        z: -8,
        radius: 1.5,
        hp: 280,
        baseAltitude: 8.2,
        orbitAngle: 0.5,
        hydeState: "orbit_high",
        stateTimer: 1.8
      }),
      makeTarget({
        id: "act4_verona",
        zone: "castle_gallery",
        kind: "verona_boss",
        x: 10,
        y: 9.2,
        z: -10,
        radius: 1.5,
        hp: 280,
        baseAltitude: 9.2,
        orbitAngle: 3.6,
        hydeState: "orbit_high",
        stateTimer: 2.5
      }),
      ...CASTLE_CRATE_SPAWNS.map((c) =>
        makeTarget({ id: c.id, zone: "castle_gallery", kind: "supply_crate", x: c.x, y: 0.72, z: c.z, radius: 0.95, hp: 24, hydeState: "perched" })
      )
    ];
  }

  private initDraculaSpireTargets(): void {
    this.cureTimer = 0;
    this.cureChime = 0;
    this.allies = [
      { id: "anna", zone: "dracula_spire", x: SPIRE_ANNA_POS.x, y: 0, z: SPIRE_ANNA_POS.z, yaw: Math.PI, visible: true, fireCooldown: 2.4 },
      { id: "carl", zone: "dracula_spire", x: SPIRE_CARL_POS.x, y: 0, z: SPIRE_CARL_POS.z, yaw: Math.PI, visible: true, fireCooldown: 99 }
    ];
    this.targets = [
      makeTarget({
        id: "act5_dracula",
        zone: "dracula_spire",
        kind: "dracula_boss",
        x: SPIRE_DRACULA_SPAWN.x,
        y: 0,
        z: SPIRE_DRACULA_SPAWN.z,
        radius: 1.75,
        hp: 780,
        baseAltitude: 0,
        orbitAngle: 0,
        hydeState: "teleport_cast",
        stateTimer: 1.8,
        bossPhase: 1,
        aegisActive: false,
        aegisVulnerableTimer: 0
      })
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
    this.form = "human";
    this.lunarRage = 0;
    this.werewolfTimer = 0;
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
    this.relics = {
      vaticanTornScroll: false,
      valeriousCrestShard: false,
      blessedRosarium: false
    };
    this.lastEnding = "canon_bittersweet";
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
    this.form = "human";
    this.lunarRage = save.werewolfUnlocked ? 100 : 0;
    this.werewolfTimer = 0;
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
    this.voiceEnabled = save.voiceEnabled;
    this.reducedMotion = save.reducedMotion;
    this.confessed = save.confessed;
    this.missionAccepted = save.missionAccepted;
    this.armoryUnlocked = save.missionAccepted;
    this.dummyTested = save.dummyTested;
    this.difficulty = save.difficulty ?? "hunter_standard";
    this.crossbowBolt = save.crossbowBolt ?? "steel";
    if (save.relics) {
      this.relics = { ...save.relics };
    }
    if (save.unlockedEndings) {
      this.unlockedEndings = [...save.unlockedEndings];
    }
    this.recalcStats();
    this.ward = this.maxWard;
    this.crossbowAmmo = this.crossbowMaxDrum;

    switch (save.currentAct) {
      case "act5_spire":
        this.enterDraculaSpire(false);
        break;
      case "act4_castle":
        this.enterCastleGallery(false);
        break;
      case "act3b_budapest":
        this.enterBudapestBallroom(false);
        break;
      case "act3_carriage":
        this.enterCarriageCrypt(false);
        break;
      case "act2_windmill":
        this.enterWindmillLab(false);
        break;
      case "act1_village":
        this.enterTransylvaniaHub(false);
        break;
      case "vatican":
        this.enterVaticanSanctuary(false);
        break;
      default:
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
      voiceEnabled: this.voiceEnabled,
      reducedMotion: this.reducedMotion,
      confessed: this.confessed,
      missionAccepted: this.missionAccepted,
      dummyTested: this.dummyTested,
      difficulty: this.difficulty,
      crossbowBolt: this.crossbowBolt,
      relics: { ...this.relics },
      unlockedEndings: [...this.unlockedEndings]
    };
  }

  private placeAtZoneSpawn(zone: ZoneId): void {
    const b = ZONE_BOUNDS[zone];
    this.zone = zone;
    this.x = b.spawnX;
    this.y = 0;
    this.z = b.spawnZ;
    this.yaw = b.spawnYaw;
    this.pitch = 0.08;
    this.ward = this.maxWard;
    this.form = "human";
    this.werewolfTimer = 0;
    this.resetTransientCombatState();
    this.pushEvent("zone_transition");
  }

  enterParisAct0(showNarration: boolean): void {
    this.currentAct = "act0_paris";
    this.stage = "reach_belfry";
    this.placeAtZoneSpawn("paris_notre_dame");
    this.initParisTargets();
    if (showNarration) {
      this.openNarration("nar_act0_paris", () => {
        this.phase = "explore";
      });
    } else {
      this.phase = "explore";
    }
  }

  enterVaticanSanctuary(showNarration: boolean): void {
    this.currentAct = "vatican";
    this.placeAtZoneSpawn("vatican_sanctuary");
    this.pitch = 0.04;
    this.armoryUnlocked = this.missionAccepted;
    this.initVaticanTargets();
    this.recomputeVaticanStage();
    if (showNarration) {
      this.openNarration("nar_vatican", () => {
        this.phase = "explore";
      });
    } else {
      this.phase = "explore";
    }
  }

  enterTransylvaniaHub(showNarration: boolean): void {
    this.currentAct = "act1_village";
    this.armoryUnlocked = true;
    this.placeAtZoneSpawn("transylvania_hub");
    const act1Done = this.completedActs.includes("act1_village");
    this.initTransylvaniaTargets(!act1Done);
    if (this.completedActs.includes("act5_spire")) {
      this.stage = "campaign_complete";
    } else if (act1Done) {
      this.stage = "act1_depart_windmill";
    } else {
      this.stage = "act1_meet_anna";
    }
    if (showNarration) {
      this.openNarration("nar_act1_transylvania", () => {
        this.phase = "explore";
      });
    } else {
      this.phase = "explore";
    }
  }

  enterWindmillLab(showNarration: boolean): void {
    this.currentAct = "act2_windmill";
    this.placeAtZoneSpawn("windmill_lab");
    this.initWindmillTargets();
    this.stage = "act2_clear_windmill";
    if (showNarration) {
      this.openNarration("nar_act2_windmill", () => {
        this.openScript("windmill_intro");
      });
    } else {
      this.phase = "explore";
    }
  }

  enterCarriageCrypt(showNarration: boolean): void {
    this.currentAct = "act3_carriage";
    this.placeAtZoneSpawn("carriage_crypt");
    this.initCarriageTargets();
    this.stage = "act3_defend_carriage";
    if (showNarration) {
      this.openNarration("nar_act3_carriage", () => {
        this.openScript("carriage_intro");
      });
    } else {
      this.phase = "explore";
    }
  }

  enterBudapestBallroom(showNarration: boolean): void {
    this.currentAct = "act3b_budapest";
    this.placeAtZoneSpawn("budapest_ballroom");
    this.initBudapestTargets();
    this.stage = "act3b_mirror_recon";
    if (showNarration) {
      this.openNarration("nar_budapest_ball", () => {
        this.phase = "explore";
      });
    } else {
      this.phase = "explore";
    }
  }

  enterCastleGallery(showNarration: boolean): void {
    this.currentAct = "act4_castle";
    this.placeAtZoneSpawn("castle_gallery");
    this.muralPuzzle = createInitialMuralState();
    this.initCastleGalleryTargets();
    this.stage = "act4_destroy_coils";
    if (showNarration) {
      this.openNarration("nar_act4_portal", () => {
        this.openScript("castle_portal_intro");
      });
    } else {
      this.phase = "explore";
    }
  }

  enterDraculaSpire(showNarration: boolean): void {
    this.currentAct = "act5_spire";
    this.werewolfUnlocked = true;
    this.placeAtZoneSpawn("dracula_spire");
    this.lunarRage = Math.max(this.lunarRage, 40);
    this.initDraculaSpireTargets();
    this.stage = "act5_dracula_phase1";
    if (showNarration) {
      this.openNarration("nar_act5_spire", () => {
        this.openScript("dracula_intro");
      });
    } else {
      this.phase = "explore";
    }
  }

  private recomputeVaticanStage(): void {
    if (this.completedActs.includes("act5_spire")) {
      this.stage = "campaign_complete";
    } else if (this.completedActs.includes("vatican")) {
      this.stage = "vatican_depart";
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

  replayDraculaFinale(): void {
    this.enterDraculaSpire(true);
  }

  jumpToChapter(act: ActId, showNarration = true): void {
    const ensureWeapon = (w: WeaponId) => {
      if (!this.unlockedWeapons.includes(w)) this.unlockedWeapons.push(w);
    };
    const ensureAct = (a: ActId) => {
      if (!this.completedActs.includes(a)) this.completedActs.push(a);
    };

    ensureWeapon("revolvers");
    if (act === "act0_paris") {
      this.enterParisAct0(showNarration);
      return;
    }

    // Jumping to Vatican or later ensures prior act baseline gear without removing player progress
    ensureAct("act0_paris");
    ensureWeapon("tojo_blades");
    if (this.secondarySlot === "revolvers") this.secondarySlot = "tojo_blades";
    this.essence = Math.max(this.essence, 90);

    if (act === "vatican") {
      this.enterVaticanSanctuary(showNarration);
      return;
    }

    this.confessed = true;
    this.missionAccepted = true;
    this.armoryUnlocked = true;
    this.dummyTested = true;
    ensureAct("vatican");
    ensureWeapon("gas_crossbow");
    this.primarySlot = "gas_crossbow";
    this.activeWeapon = "gas_crossbow";
    this.crossbowAmmo = this.crossbowMaxDrum;
    this.essence = Math.max(this.essence, 150);

    if (act === "act1_village") {
      this.completedActs = this.completedActs.filter((a) => a !== "act1_village");
      this.enterTransylvaniaHub(showNarration);
      return;
    }

    ensureAct("act1_village");
    if (act === "act2_windmill") {
      this.enterWindmillLab(showNarration);
      return;
    }

    ensureAct("act2_windmill");
    ensureWeapon("sunlight_bomb");
    if (act === "act3_carriage") {
      this.enterCarriageCrypt(showNarration);
      return;
    }

    ensureAct("act3_carriage");
    this.werewolfUnlocked = true;
    this.lunarRage = Math.max(this.lunarRage, 60);
    if (act === "act3b_budapest") {
      this.enterBudapestBallroom(showNarration);
      return;
    }

    ensureAct("act3b_budapest");
    if (act === "act4_castle") {
      this.enterCastleGallery(showNarration);
      return;
    }

    ensureAct("act4_castle");
    ensureWeapon("silver_stake");
    this.primarySlot = "silver_stake";
    this.secondarySlot = "gas_crossbow";
    this.activeWeapon = "silver_stake";
    this.lunarRage = 100;
    this.enterDraculaSpire(showNarration);
  }

  enterFreeRoamHub(): void {
    this.enterTransylvaniaHub(false);
    this.stage = "campaign_complete";
    if (this.lunarMedallionUnlocked) {
      this.werewolfUnlocked = true;
      this.lunarRage = 100;
    }
  }

  enterFreeRoamVatican(): void {
    this.zone = "vatican_sanctuary";
    this.currentAct = "vatican";
    this.armoryUnlocked = true;
    this.stage = this.completedActs.includes("act5_spire") ? "campaign_complete" : "vatican_depart";
    this.x = 0;
    this.y = 0;
    this.z = 11.2;
    this.yaw = Math.PI;
    this.pitch = 0.04;
    this.form = "human";
    this.initVaticanTargets();
    this.phase = "explore";
  }

  enterPrologue1887(showNarration: boolean): void {
    this.currentAct = "act0_paris";
    this.placeAtZoneSpawn("prologue_1887");
    this.burningWindmill = createInitialBurningWindmillState();
    this.burningWindmill.active = true;
    this.fireBurnCooldown = 0;
    this.stage = "prologue_escape_windmill";
    this.allies = [
      { id: "monster", zone: "prologue_1887", x: 0, y: 9.0, z: -11.5, yaw: 0, visible: true, fireCooldown: 99 }
    ];
    this.targets = [
      makeTarget({ id: "pro_mob_1", zone: "prologue_1887", kind: "dwergi", x: -9.5, y: 3.0, z: -4.5, radius: 0.9, hp: 35, stateTimer: 1.8 }),
      makeTarget({ id: "pro_mob_2", zone: "prologue_1887", kind: "dwergi", x: 9.5, y: 6.0, z: -3.5, radius: 0.9, hp: 35, stateTimer: 2.2 })
    ];
    if (showNarration) {
      this.openNarration("nar_prologue_1887", () => {
        this.phase = "explore";
      });
    } else {
      this.phase = "explore";
    }
  }

  openPrologue1887(): void {
    this.enterPrologue1887(true);
  }

  openBudapestBallChronicle(onDone?: () => void): void {
    this.openNarration("nar_budapest_ball", () => {
      if (onDone) onDone();
      else this.phase = "explore";
    });
  }

  getRelicDisplayName(key: keyof RelicFlags): string {
    if (key === "valeriousCrestShard") return trFmt(this.locale, "relicCrestName");
    if (key === "blessedRosarium") return trFmt(this.locale, "relicRosariumName");
    return trFmt(this.locale, "relicScrollName");
  }

  claimRelic(key: keyof RelicFlags, fromWorldPedestal = false): boolean {
    if (this.relics[key]) {
      return false;
    }
    this.relics[key] = true;
    if (fromWorldPedestal) {
      this.essence += 35;
      this.bloomBoost = Math.max(this.bloomBoost, 0.85);
      this.spawnImpact(this.x, this.y + 1.5, this.z, 4.5, 0xfacc15);
      this.spawnPopup(
        this.x,
        this.y + 2.5,
        this.z,
        trFmt(this.locale, "popRelicPickup"),
        "#fde047"
      );
    }
    this.pushEvent("relic_found", this.x, this.y + 1.6, this.z);
    this.showToast(
      trFmt(this.locale, "toastRelicFound", {
        count: this.relicCount,
        relic: this.getRelicDisplayName(key)
      })
    );
    return true;
  }

  triggerCompanionSkill(): boolean {
    if (this.phase !== "explore") {
      return false;
    }
    const comp = this.activeCompanionSkillId;
    if (!comp) {
      // Solo zones (Paris / Vatican): gracefully swap primary/secondary loadout
      this.swapPrimarySecondary();
      return true;
    }
    if (this.allySkillCooldown > 0) {
      return false;
    }

    const ally = this.allies.find((a) => a.zone === this.zone && a.id === comp && a.visible);
    const ax = ally ? ally.x : this.x;
    const az = ally ? ally.z : this.z;
    const foes = this.targets.filter(
      (t) =>
        t.zone === this.zone &&
        t.alive &&
        t.visible &&
        t.kind !== "belfry_bell" &&
        t.kind !== "supply_crate" &&
        t.kind !== "gargoyle_dummy"
    );

    if (comp === "anna") {
      const target =
        (this.aimTargetId ? foes.find((f) => f.id === this.aimTargetId) : undefined) ||
        foes.find((f) => f.y > 2.0) ||
        foes[0];
      if (!target) {
        return false;
      }
      this.allySkillCooldown = 11.0;
      this.bloomBoost = Math.max(this.bloomBoost, 0.7);
      this.pushEvent("ally_synergy", target.x, target.y + 1.2, target.z);
      this.tracers.push({
        id: this.nextId++,
        weapon: "ally_bolt",
        startX: ax,
        startY: 1.6,
        startZ: az,
        endX: target.x,
        endY: target.y + 1.0,
        endZ: target.z,
        age: 0,
        duration: 0.34,
        boomerang: false,
        colorHex: 0xfda4af
      });
      this.spawnImpact(target.x, target.y + 1.0, target.z, 3.6, 0xfda4af);
      this.spawnPopup(target.x, target.y + 2.8, target.z, trFmt(this.locale, "popAllySnare"), "#fda4af");
      if (target.kind !== "dracula_boss" || !target.aegisActive) {
        target.groundedTimer = Math.max(target.groundedTimer, 3.4);
        target.y = Math.min(target.y, 1.1);
        this.applyStagger(target, 65);
        this.applyDamageToTarget(target, 42, false);
      }
      return true;
    }

    if (comp === "monster") {
      this.allySkillCooldown = 12.0;
      this.cameraShake = Math.max(this.cameraShake, 0.85);
      this.bloomBoost = Math.max(this.bloomBoost, 0.85);
      this.pushEvent("ally_synergy", ax, 1.2, az);
      this.spawnImpact(ax, 0.5, az, 9.0, 0x38bdf8);
      this.spawnPopup(ax, 2.8, az, trFmt(this.locale, "popAllySlam"), "#38bdf8");
      for (const f of foes) {
        if (Math.hypot(f.x - ax, f.z - az) <= 14.0) {
          f.stunTimer = Math.max(f.stunTimer, 3.0);
          f.hitFlash = 1;
          this.applyStagger(f, 80);
          this.applyDamageToTarget(f, 68, false);
        }
      }
      return true;
    }

    // Friar Carl: Sanctified Nitroglycerin Trap (AoE blast + 6s Holy-Water regeneration seal!)
    const target =
      (this.aimTargetId ? foes.find((f) => f.id === this.aimTargetId) : undefined) || foes[0];
    const tx = target ? target.x : this.x - Math.sin(this.yaw) * 8;
    const ty = target ? target.y + 0.8 : this.y + 0.8;
    const tz = target ? target.z : this.z - Math.cos(this.yaw) * 8;
    this.allySkillCooldown = 11.5;
    this.bloomBoost = Math.max(this.bloomBoost, 0.78);
    this.pushEvent("ally_synergy", tx, ty, tz);
    this.spawnImpact(tx, ty, tz, 6.2, 0xfde047);
    this.spawnPopup(tx, ty + 2.2, tz, trFmt(this.locale, "popAllyTrap"), "#fde047");
    for (const f of foes) {
      if (Math.hypot(f.x - tx, f.z - tz) <= 6.5) {
        f.holySealTimer = 6.0;
        f.burnTimer = Math.max(f.burnTimer, 2.5);
        f.hitFlash = 1;
        this.applyStagger(f, 45);
        if (f.kind !== "dracula_boss" || !f.aegisActive) {
          this.applyDamageToTarget(f, 54, false);
        }
      }
    }
    return true;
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
    if (cb) cb();
    else this.phase = "explore";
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
    if (firstTime) this.essence += 35;
    this.recomputeVaticanStage();
    this.phase = "explore";
    this.showToast(trFmt(this.locale, "toastConfessionDone"));
  }

  openDialogue(
    lines: readonly DialogueLine[],
    onDone?: () => void,
    focus: "none" | "altar" | "carl" = "none"
  ): void {
    this.hitstopTimer = 0;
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

  openMuralPuzzle(): void {
    this.muralPuzzle.active = true;
    this.phase = "ritual_puzzle";
  }

  closeMuralPuzzle(): void {
    this.muralPuzzle.active = false;
    if (this.phase === "ritual_puzzle") {
      this.phase = "explore";
    }
  }

  rotateMuralCipher(ringIdx: 0 | 1 | 2): boolean {
    const solvedNow = rotateMuralRing(this.muralPuzzle, ringIdx);
    this.pushEvent("armory_equip", this.x, this.y + 1.5, this.z);
    if (solvedNow && !this.muralAuraActive) {
      this.muralAuraActive = true;
      this.essence += 55;
      this.bloomBoost = 1.0;
      this.pushEvent("mural_solved", CASTLE_MURAL_POS.x, 2.2, CASTLE_MURAL_POS.z);
      this.spawnImpact(CASTLE_MURAL_POS.x, 2.2, CASTLE_MURAL_POS.z, 6.5, 0x38bdf8);
      this.showToast(trFmt(this.locale, "toastMuralSolved"));
      this.closeMuralPuzzle();
    }
    return solvedNow;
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

  toggleDifficulty(): DifficultyMode {
    this.difficulty =
      this.difficulty === "hunter_standard" ? "story_assist" : "hunter_standard";
    const label = tr(
      this.locale,
      this.difficulty === "hunter_standard" ? "diffStandard" : "diffAssist"
    );
    this.showToast(trFmt(this.locale, "toastModeChanged", { mode: label }));
    return this.difficulty;
  }

  cycleCrossbowBolt(): CrossbowBoltKind {
    const order: readonly CrossbowBoltKind[] = ["steel", "holy_water", "greek_fire"];
    const next = order[(order.indexOf(this.crossbowBolt) + 1) % order.length];
    this.crossbowBolt = next;
    const key =
      next === "holy_water" ? "boltHoly" : next === "greek_fire" ? "boltFire" : "boltSteel";
    this.pushEvent("ammo_switch", this.x, this.y + 1.5, this.z);
    this.showToast(trFmt(this.locale, "toastBoltChanged", { bolt: tr(this.locale, key) }));
    return this.crossbowBolt;
  }

  triggerDodgeRoll(forwardIn = 0, strafeIn = 0): boolean {
    if (
      this.phase !== "explore" ||
      this.grapple.active ||
      this.pounceActiveTimer > 0 ||
      this.dodgeTimer > 0 ||
      this.dodgeCooldown > 0
    ) {
      return false;
    }

    const horizFwdX = -Math.sin(this.yaw);
    const horizFwdZ = -Math.cos(this.yaw);
    const rightX = Math.cos(this.yaw);
    const rightZ = -Math.sin(this.yaw);

    let dx = horizFwdX * forwardIn + rightX * strafeIn;
    let dz = horizFwdZ * forwardIn + rightZ * strafeIn;
    const mag = Math.hypot(dx, dz);
    if (mag < 0.08) {
      // Default tactical sidestep / evasive forward-right roll when standing still
      dx = rightX * 0.72 + horizFwdX * 0.69;
      dz = rightZ * 0.72 + horizFwdZ * 0.69;
      this.dodgeStrafeDir = 1;
    } else {
      dx /= mag;
      dz /= mag;
      this.dodgeStrafeDir = strafeIn < -0.1 ? -1 : 1;
    }

    this.dodgeDirX = dx;
    this.dodgeDirZ = dz;
    this.dodgeTimer = 0.42;
    this.dodgeCooldown = 0.92;
    this.adsBlend = 0;

    // Check Perfect Dodge ("Hunter Reflex") window against imminent slams or incoming bolts
    const nearRing = this.hazardRings.some(
      (r) =>
        !r.triggered &&
        r.elapsed / r.duration >= 0.45 &&
        Math.hypot(this.x - r.x, this.z - r.z) <= r.radius + 1.1
    );
    const nearProjectile = this.enemyProjectiles.some(
      (p) => Math.hypot(p.x - this.x, p.z - this.z) <= 4.4
    );

    if (nearRing || nearProjectile) {
      this.reflexTimer = 0.85;
      this.bloomBoost = Math.max(this.bloomBoost, 0.7);
      this.ward = Math.min(this.maxWard, this.ward + 12);
      this.addLunarRage(14);
      this.pushEvent("perfect_dodge", this.x, this.y + 1.1, this.z);
      this.spawnPopup(
        this.x,
        this.y + 2.3,
        this.z,
        trFmt(this.locale, "popPerfectDodge"),
        "#38bdf8"
      );
    } else {
      this.pushEvent("dodge_roll", this.x, this.y + 1.0, this.z);
    }
    return true;
  }

  trySilverFinisher(): boolean {
    const target = this.finisherTarget;
    if (!target) {
      return false;
    }
    const baseFinisher =
      this.upgrades.silver_firepower === 3
        ? 185
        : this.upgrades.silver_firepower === 2
          ? 145
          : 115;
    target.stagger = 0;
    target.stunTimer = Math.max(0, target.stunTimer - 1.5);
    target.hitFlash = 1;
    this.hitstopTimer = 0.06;
    this.bloomBoost = Math.max(this.bloomBoost, 0.9);
    this.cameraShake = Math.max(this.cameraShake, 0.85);
    this.ward = Math.min(this.maxWard, this.ward + 25);
    this.addLunarRage(24);
    this.shotsFired += 1;
    this.shotsHit += 1;
    this.hitMarkerTimer = 0.28;
    this.hitMarkerCrit = true;

    this.pushEvent("stake_finisher", target.x, target.y + 1.5, target.z);
    this.spawnImpact(target.x, target.y + 1.4, target.z, 4.2, 0xe0f2fe);
    this.spawnPopup(
      target.x,
      target.y + 2.8,
      target.z,
      trFmt(this.locale, "popFinisher", { dmg: baseFinisher }),
      "#fde047"
    );
    this.applyDamageToTarget(target, baseFinisher, false);
    return true;
  }

  private resetCurrentEncounter(): void {
    this.ward = this.maxWard;
    const b = ZONE_BOUNDS[this.zone];
    this.x = b.spawnX;
    this.y = 0;
    this.vy = 0;
    this.z = b.spawnZ;
    this.yaw = b.spawnYaw;
    this.resetTransientCombatState();

    // Reset active boss/encounter wave HP & phase in Hunter Standard mode
    for (const t of this.targets) {
      if (t.zone !== this.zone) {
        continue;
      }
      if (t.kind === "supply_crate" || t.kind === "belfry_bell" || t.kind === "gargoyle_dummy") {
        continue;
      }
      if (t.alive) {
        t.hp = t.maxHp;
        t.stagger = 0;
        t.wingDamage = 0;
        t.stunTimer = 0;
        t.groundedTimer = 0;
        t.enraged = false;
        t.holySealTimer = 0;
        if (t.kind === "dracula_boss") {
          t.bossPhase = 1;
          t.aegisActive = false;
          t.aegisVulnerableTimer = 0;
          this.stage = "act5_dracula_phase1";
        }
      }
    }
    this.pushEvent("encounter_reset", this.x, this.y + 1.2, this.z);
    this.showToast(trFmt(this.locale, "toastEncounterReset"));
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
    if (track === "coat_ward") this.ward = this.maxWard;
    if (track === "gadget_recharge") this.crossbowAmmo = this.crossbowMaxDrum;
    this.pushEvent("upgrade_buy");
    this.showToast(trFmt(this.locale, "toastUpgraded", { name: this.getUpgradeTitle(track), lvl: next }));
    return true;
  }

  toggleViewMode(): ViewMode {
    this.viewMode = this.viewMode === "tps" ? "fpv" : "tps";
    if (this.reducedMotion) this.viewBlend = this.viewMode === "tps" ? 1 : 0;
    this.pushEvent("view_toggle");
    this.showToast(trFmt(this.locale, this.viewMode === "fpv" ? "toastViewFpv" : "toastViewTps"));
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
      this.showToast(trFmt(this.locale, "hintToast", { label: wp.label, dist, tag: wp.tag }));
    }
  }

  showToast(text: string): void {
    this.toastText = text;
    this.toastTimer = 4.0;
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
    this.floatingPopups.push({ id: this.nextId++, x, y, z, text, color, age: 0, duration: 1.1 });
  }

  private spawnImpact(x: number, y: number, z: number, maxRadius: number, colorHex: number): void {
    this.impactBursts.push({ id: this.nextId++, x, y, z, age: 0, duration: 0.36, maxRadius, colorHex });
  }

  private addLunarRage(amount: number): void {
    if (!this.werewolfUnlocked || this.form === "werewolf") return;
    this.lunarRage = clamp(this.lunarRage + amount * this.lunarChargeMultiplier, 0, 100);
  }

  triggerWerewolfTransform(): boolean {
    if (this.phase !== "explore") return false;
    if (!this.werewolfUnlocked && !this.lunarMedallionUnlocked) return false;

    if (this.form === "werewolf") {
      if (this.lunarMedallionUnlocked && this.stage === "campaign_complete") {
        this.form = "human";
        this.werewolfTimer = 0;
        this.showToast(trFmt(this.locale, "toastWerewolfRevert"));
        return true;
      }
      return false;
    }

    if (!this.lunarMedallionUnlocked && this.lunarRage < 100) {
      this.showToast(trFmt(this.locale, "toastLunarNotReady", { pct: Math.floor(this.lunarRage) }));
      return false;
    }

    this.form = "werewolf";
    this.werewolfMaxDuration = this.werewolfDurationLimit;
    this.werewolfTimer = this.werewolfMaxDuration;
    this.lunarRage = this.lunarMedallionUnlocked ? 100 : 0;
    this.adsBlend = 0;
    this.cameraShake = Math.max(this.cameraShake, 0.85);
    this.pushEvent("werewolf_transform", this.x, this.y + 1.5, this.z);
    this.spawnImpact(this.x, this.y + 1.2, this.z, 5.5, 0xe0f2fe);
    this.showToast(trFmt(this.locale, "toastWerewolfTransform"));
    return true;
  }

  triggerBloodMoonHowl(): boolean {
    if (this.phase !== "explore" || this.form !== "werewolf" || this.howlCooldown > 0) return false;
    this.howlCooldown = 5.0;
    this.howlPulseTimer = 0.65;
    this.cameraShake = Math.max(this.cameraShake, 0.9);
    this.pushEvent("werewolf_howl", this.x, this.y + 1.8, this.z);
    this.spawnImpact(this.x, this.y + 1.2, this.z, 14.0, 0x38bdf8);

    let brokeAegis = false;
    for (const t of this.targets) {
      if (t.zone !== this.zone || !t.alive || !t.visible) continue;
      const dist = Math.hypot(t.x - this.x, t.z - this.z);
      if (dist > 15.0) continue;

      if (t.kind === "dracula_boss" && t.aegisActive) {
        t.aegisActive = false;
        t.aegisVulnerableTimer = 6.5;
        t.y = Math.min(t.y, 1.2);
        t.stunTimer = Math.max(t.stunTimer, 1.5);
        t.hitFlash = 1;
        brokeAegis = true;
        this.pushEvent("aegis_shatter", t.x, t.y + 1.8, t.z);
        this.spawnImpact(t.x, t.y + 1.8, t.z, 5.2, 0xfef08a);
        this.spawnPopup(t.x, t.y + 3.6, t.z, trFmt(this.locale, "popAegisBreak"), "#fde047");
      } else if (t.kind !== "belfry_bell" && t.kind !== "supply_crate") {
        t.stunTimer = Math.max(t.stunTimer, 2.2);
        t.hitFlash = 1;
        t.hp = Math.max(1, t.hp - 24);
      }
    }
    if (brokeAegis) {
      this.showToast(trFmt(this.locale, "toastAegisShattered"));
    }
    return true;
  }

  triggerPredatorPounce(): boolean {
    if (this.phase !== "explore" || this.form !== "werewolf" || this.pounceCooldown > 0 || this.pounceActiveTimer > 0) {
      return false;
    }

    const horizFwdX = -Math.sin(this.yaw);
    const horizFwdZ = -Math.cos(this.yaw);
    let destX = this.x + horizFwdX * 10.0;
    let destZ = this.z + horizFwdZ * 10.0;

    // Smart lock-on pounce toward targeted enemy within 13.5m!
    const locked = this.aimTargetId ? this.findTarget(this.aimTargetId) : this.activeBossTarget;
    if (locked && locked.alive && locked.zone === this.zone) {
      const dx = locked.x - this.x;
      const dz = locked.z - this.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 1.8 && dist <= 13.5) {
        const stopDist = Math.max(0.5, dist - 1.8);
        destX = this.x + (dx / dist) * stopDist;
        destZ = this.z + (dz / dist) * stopDist;
      }
    }

    const safeDest = resolveCircleWorldCollision(this.zone, destX, destZ, PLAYER_RADIUS, this.armoryUnlocked);
    this.pounceStartX = this.x;
    this.pounceStartZ = this.z;
    this.pounceEndX = safeDest.x;
    this.pounceEndZ = safeDest.z;
    this.pounceActiveTimer = 0.34;
    this.pounceCooldown = this.pounceCooldownDuration;
    this.recoilKick = 0.95;
    this.cameraShake = Math.max(this.cameraShake, 0.55);
    this.pushEvent("werewolf_pounce", this.x, this.y + 1.5, this.z);
    return true;
  }

  private triggerWerewolfClawCombo(): boolean {
    if (this.fireCooldown > 0) return false;
    this.fireCooldown = 0.32;
    const dmg = this.getClawDamage(this.clawComboStep);
    this.clawComboStep = (this.clawComboStep + 1) % 3;
    this.recoilHand = -this.recoilHand;
    this.recoilKick = 0.9;
    this.cameraShake = Math.max(this.cameraShake, 0.32);
    this.shotsFired += 1;
    this.pushEvent("werewolf_claw", this.x, this.y + 1.5, this.z);

    const horizFwdX = -Math.sin(this.yaw);
    const horizFwdZ = -Math.cos(this.yaw);
    let hitAny = false;

    for (const t of this.targets) {
      if (t.zone !== this.zone || !t.alive || !t.visible) continue;
      if (t.kind === "belfry_bell") continue;
      const dx = t.x - this.x;
      const dz = t.z - this.z;
      const dist = Math.hypot(dx, dz);
      const reach = 4.6 + t.radius;
      if (dist > reach) continue;
      // Generous cone check in front of werewolf (or point-blank)
      const dot = dist > 0.2 ? (dx * horizFwdX + dz * horizFwdZ) / dist : 1;
      if (dist > 2.4 && dot < 0.15) continue;

      hitAny = true;
      this.shotsHit += 1;
      this.applyWerewolfMeleeHit(t, dmg, false);
    }

    if (!hitAny) {
      this.spawnImpact(this.x + horizFwdX * 2.2, this.y + 1.5, this.z + horizFwdZ * 2.2, 1.8, 0xe0f2fe);
    }
    return true;
  }

  private applyWerewolfMeleeHit(target: WorldTarget, dmg: number, isPounce: boolean): void {
    target.hitFlash = 1;
    this.hitMarkerTimer = 0.2;
    this.hitMarkerCrit = isPounce || this.clawComboStep === 0;

    if (target.kind === "dracula_boss" && target.aegisActive) {
      // Even Werewolf claws deal reduced glancing blows until Blood Moon Howl shatters Immortal Aegis!
      const chip = Math.max(12, Math.round(dmg * 0.35));
      target.hp = Math.max(85, target.hp - chip);
      this.pushEvent("aegis_block", target.x, target.y + 1.8, target.z);
      this.spawnPopup(target.x, target.y + 3.2, target.z, `${trFmt(this.locale, "popAegisBlock")} (${chip})`, "#fca5a5");
      this.showToast(trFmt(this.locale, "toastAegisBlocked"));
      return;
    }

    const total = target.kind === "dracula_boss" && target.aegisVulnerableTimer > 0 ? Math.round(dmg * 1.35) : dmg;
    this.pushEvent(isPounce ? "hit_crit" : "hit_enemy", target.x, target.y + 1.5, target.z);
    this.spawnImpact(target.x, target.y + 1.5, target.z, isPounce ? 3.2 : 2.1, isPounce ? 0xfde047 : 0xe0f2fe);
    this.spawnPopup(
      target.x,
      target.y + 2.7,
      target.z,
      trFmt(this.locale, isPounce ? "popPounce" : "popClawCombo", { dmg: total }),
      isPounce ? "#fde047" : "#bae6fd"
    );

    if (target.kind === "supply_crate") {
      this.breakSupplyCrate(target);
      return;
    }

    this.applyDamageToTarget(target, total, true);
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
    if (this.howlPulseTimer > 0) this.howlPulseTimer = Math.max(0, this.howlPulseTimer - dt);
    if (this.bloomBoost > 0) this.bloomBoost = Math.max(0, this.bloomBoost - dt * 2.6);
    if (this.reflexTimer > 0) this.reflexTimer = Math.max(0, this.reflexTimer - dt);
    if (this.dodgeCooldown > 0) this.dodgeCooldown = Math.max(0, this.dodgeCooldown - dt);
    if (this.allySkillCooldown > 0) this.allySkillCooldown = Math.max(0, this.allySkillCooldown - dt);

    let simDt = dt;
    if (this.hitstopTimer > 0) {
      this.hitstopTimer = Math.max(0, this.hitstopTimer - dt);
      simDt = 0;
    } else if (this.reflexTimer > 0) {
      simDt = dt * 0.38;
    }
    this.updateVfxPools(simDt > 0 ? dt : dt * 0.25);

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

    // View, transform & loadout actions
    if (input.toggleView) this.toggleViewMode();
    if (input.cyclePreset) this.cycleTpsPreset();
    if (input.hint) this.triggerHint();
    if (input.transform) this.triggerWerewolfTransform();
    if (this.form === "human") {
      if (input.selectWeapon) this.equipWeapon(input.selectWeapon);
      if (input.swapLoadout) this.swapPrimarySecondary();
      if (input.cycleAmmo) this.cycleCrossbowBolt();
    }
    if (input.dodge) {
      this.triggerDodgeRoll(input.forward ?? 0, input.strafe ?? 0);
    }
    if (input.allySkill) {
      this.triggerCompanionSkill();
    }

    // Look & vertical pitch
    if (input.turnDelta) {
      this.yaw = normalizeAngle(this.yaw - clamp(input.turnDelta, -0.65, 0.65));
    }
    if (input.pitchDelta) {
      this.pitch = clamp(this.pitch + clamp(input.pitchDelta, -0.5, 0.5), PITCH_MIN, PITCH_MAX);
    }

    // Werewolf form duration, passive Ward regen & Blood Moon surge in Act 5
    if (this.pounceCooldown > 0) this.pounceCooldown = Math.max(0, this.pounceCooldown - dt);
    if (this.howlCooldown > 0) this.howlCooldown = Math.max(0, this.howlCooldown - dt);
    if (this.sunlightCooldown > 0) this.sunlightCooldown = Math.max(0, this.sunlightCooldown - dt);

    if (this.form === "werewolf") {
      this.ward = Math.min(this.maxWard, this.ward + 8.0 * dt);
      if (!this.lunarMedallionUnlocked || this.stage !== "campaign_complete") {
        this.werewolfTimer = Math.max(0, this.werewolfTimer - dt);
        if (this.werewolfTimer <= 0) {
          this.form = "human";
          this.showToast(trFmt(this.locale, "toastWerewolfRevert"));
        }
      }
    } else if (this.stage === "act5_dracula_phase2" && this.werewolfUnlocked) {
      // Ambient Blood Moon surge keeps Phase 2 fun and impossible to soft-lock!
      this.addLunarRage(14.0 * dt);
    }

    // Smooth ADS blend (Human only; Right-Click/Shift triggers Predator Pounce in Werewolf form!)
    if (this.form === "werewolf") {
      this.adsBlend = Math.max(0, this.adsBlend - dt / ADS_BLEND_DURATION);
      if (input.ads) {
        this.triggerPredatorPounce();
      }
    } else {
      const adsTarget = input.ads && !this.grapple.active ? 1 : 0;
      const adsStep = dt / ADS_BLEND_DURATION;
      if (this.adsBlend < adsTarget) this.adsBlend = Math.min(1, this.adsBlend + adsStep);
      else if (this.adsBlend > adsTarget) this.adsBlend = Math.max(0, this.adsBlend - adsStep);
    }

    // Grapple cooldown & active aerial motion (Paris Grapple OR Werewolf Predator Pounce!)
    if (this.grapple.cooldown > 0) this.grapple.cooldown = Math.max(0, this.grapple.cooldown - dt);

    if (this.pounceActiveTimer > 0) {
      const total = 0.34;
      this.pounceActiveTimer = Math.max(0, this.pounceActiveTimer - dt);
      const t = clamp(1 - this.pounceActiveTimer / total, 0, 1);
      this.x = this.pounceStartX + (this.pounceEndX - this.pounceStartX) * t;
      this.z = this.pounceStartZ + (this.pounceEndZ - this.pounceStartZ) * t;
      this.y = Math.sin(t * Math.PI) * 2.5;
      this.speed = 22;
      if (this.pounceActiveTimer === 0) {
        this.y = 0;
        this.spawnImpact(this.x, 0.3, this.z, 3.6, 0xe0f2fe);
        const pounceDmg = this.upgrades.silver_firepower === 3 ? 102 : this.upgrades.silver_firepower === 2 ? 82 : 65;
        for (const target of this.targets) {
          if (target.zone !== this.zone || !target.alive || !target.visible) continue;
          if (target.kind === "belfry_bell") continue;
          if (Math.hypot(target.x - this.x, target.z - this.z) <= 4.4 + target.radius) {
            this.shotsFired += 1;
            this.shotsHit += 1;
            this.applyWerewolfMeleeHit(target, pounceDmg, true);
          }
        }
      }
    } else if (this.grapple.active) {
      this.grapple.elapsed += dt;
      const t = clamp(this.grapple.elapsed / this.grapple.duration, 0, 1);
      const ease = t * t * (3 - 2 * t);
      this.x = this.grapple.startX + (this.grapple.endX - this.grapple.startX) * ease;
      this.z = this.grapple.startZ + (this.grapple.endZ - this.grapple.startZ) * ease;
      const baseArcY = this.grapple.startY + (this.grapple.endY - this.grapple.startY) * ease;
      this.y = baseArcY + Math.sin(t * Math.PI) * 3.2;
      this.vy = 0;
      this.speed = 14;
      if (t >= 1) {
        this.grapple.active = false;
        this.y = this.grapple.endY;
        this.vy = 0;
        this.grapple.cooldown = 2.0;
        this.cameraShake = Math.max(this.cameraShake, 0.28);
        this.pushEvent("grapple_land", this.x, this.y + 0.2, this.z);
        this.spawnImpact(this.x, this.y + 0.15, this.z, 2.2, 0x93c5fd);
      }
    } else if (this.dodgeTimer > 0) {
      this.dodgeTimer = Math.max(0, this.dodgeTimer - dt);
      const rollSpeed = 13.8;
      const next = resolveCircleWorldCollision(
        this.zone,
        this.x + this.dodgeDirX * rollSpeed * dt,
        this.z + this.dodgeDirZ * rollSpeed * dt,
        PLAYER_RADIUS,
        this.armoryUnlocked,
        this.y
      );
      this.x = next.x;
      this.z = next.z;
      this.speed = rollSpeed;
      const floorY = getWalkableElevation(this.zone, this.x, this.z, this.y);
      if (this.y > floorY + 0.05) {
        this.vy -= 24 * dt;
        this.y = Math.max(floorY, this.y + this.vy * dt);
        if (this.y === floorY) this.vy = 0;
      } else {
        this.y = floorY;
        this.vy = 0;
      }
    } else {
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
        this.form === "werewolf"
          ? MOVE_SPEED_WOLF
          : MOVE_SPEED_HUMAN + (MOVE_SPEED_ADS - MOVE_SPEED_HUMAN) * this.adsBlend;
      const vx = (horizFwdX * f + rightX * s) * moveSpeed;
      const vz = (horizFwdZ * f + rightZ * s) * moveSpeed;
      this.speed = Math.hypot(vx, vz);

      if (this.speed > 0.05) {
        const next = resolveCircleWorldCollision(
          this.zone,
          this.x + vx * dt,
          this.z + vz * dt,
          PLAYER_RADIUS,
          this.armoryUnlocked,
          this.y
        );
        this.x = next.x;
        this.z = next.z;
        this.walkBob += dt * (4.2 + this.speed * 0.45);
      }

      // Multi-tier walkable surface ramp tracking & real 3D gravity!
      const floorY = getWalkableElevation(this.zone, this.x, this.z, this.y);
      if (this.y > floorY + 0.05) {
        this.vy -= 24 * dt;
        this.y = Math.max(floorY, this.y + this.vy * dt);
        if (this.y === floorY) {
          this.vy = 0;
        }
      } else {
        this.y = floorY;
        this.vy = 0;
      }
    }

    // Cooldowns & reload
    if (this.fireCooldown > 0) this.fireCooldown = Math.max(0, this.fireCooldown - dt);
    if (this.bellCooldown > 0) this.bellCooldown = Math.max(0, this.bellCooldown - dt);
    if (this.crossbowReloadTimer > 0) {
      this.crossbowReloadTimer = Math.max(0, this.crossbowReloadTimer - dt);
      if (this.crossbowReloadTimer === 0) this.crossbowAmmo = this.crossbowMaxDrum;
    }

    // Ward regeneration out of combat
    this.outOfCombatTimer += dt;
    if (this.outOfCombatTimer >= this.wardRegenDelay && this.ward < this.maxWard) {
      this.ward = Math.min(this.maxWard, this.ward + this.wardRegenRate * dt);
    }

    // Solar burn DoT, holy seal & active curved Tojo Boomerang blades
    this.updateTargetStatuses(simDt);
    this.updateBoomerangBlades(dt);

    // Zone-specific encounters, AI, hazards & projectiles (slowed during Hunter Reflex!)
    switch (this.zone) {
      case "prologue_1887":
        this.updatePrologue1887Zone(simDt);
        break;
      case "paris_notre_dame":
        this.updateParisZone(simDt);
        break;
      case "vatican_sanctuary":
        this.updateVaticanZone(simDt);
        break;
      case "transylvania_hub":
        this.updateTransylvaniaZone(simDt);
        break;
      case "windmill_lab":
        this.updateWindmillZone(simDt);
        break;
      case "carriage_crypt":
        this.updateCarriageZone(simDt);
        break;
      case "budapest_ballroom":
        this.updateBudapestZone(simDt);
        break;
      case "castle_gallery":
        this.updateCastleGalleryZone(simDt);
        break;
      case "dracula_spire":
        this.updateDraculaSpireZone(simDt);
        break;
    }

    this.updateAllies(simDt);
    this.updateHazardsAndProjectiles(simDt);

    // Update 3D soft-lock target, grapple anchor candidate & edge danger alerts
    this.updateAimTarget();
    this.updateGrappleAnchor();
    this.updateEdgeWarnings();

    // Dedicated Sunlight Gadget key OR contextual [F] (Werewolf Howl / Paris & Village Grapple / Flash)
    if (input.gadget && this.form === "human" && this.unlockedWeapons.includes("sunlight_bomb")) {
      this.fireSunlightBomb();
    }
    if (input.grapple) {
      if (this.form === "werewolf") {
        this.triggerBloodMoonHowl();
      } else if (
        this.zone === "prologue_1887" ||
        this.zone === "paris_notre_dame" ||
        (this.zone === "transylvania_hub" && this.activeGrappleAnchor !== null)
      ) {
        this.triggerGrapple();
      } else if (this.unlockedWeapons.includes("sunlight_bomb")) {
        this.fireSunlightBomb();
      }
    }
    if (input.interact) {
      this.handleInteract();
    }
    if (input.fire && this.phase === "explore") {
      this.triggerPrimaryFire();
    }
  }

  private updateTargetStatuses(dt: number): void {
    for (const t of this.targets) {
      if (t.zone !== this.zone || !t.alive || !t.visible) continue;
      if (t.holySealTimer > 0) {
        t.holySealTimer = Math.max(0, t.holySealTimer - dt);
      }
      if (t.groundedTimer > 0) {
        t.groundedTimer = Math.max(0, t.groundedTimer - dt);
        t.y = Math.max(0.55, t.y - dt * 8.0);
      }
      if (t.burnTimer > 0) {
        t.burnTimer = Math.max(0, t.burnTimer - dt);
        if (t.kind !== "dracula_boss" || !t.aegisActive) {
          t.hp = Math.max(1, t.hp - 14 * dt);
        }
      }
      if (t.stunTimer <= 0 && t.stagger > 0) {
        t.stagger = Math.max(0, t.stagger - 8 * dt);
      }
    }
  }

  private updateBoomerangBlades(dt: number): void {
    for (let i = this.activeBlades.length - 1; i >= 0; i -= 1) {
      const blade = this.activeBlades[i];
      blade.elapsed += dt;
      const u = clamp(blade.elapsed / blade.duration, 0, 1);
      blade.catchReady = u >= 0.72 && u <= 0.99 && !blade.caught;

      const pos = sampleBoomerangPosition(blade, this.x, this.y, this.z);
      const hitList = pos.returning ? blade.hitReturnIds : blade.hitOutboundIds;

      for (const t of this.targets) {
        if (t.zone !== blade.zone || !t.alive || !t.visible) continue;
        if (hitList.includes(t.id)) continue;
        if (t.kind === "belfry_bell") continue;
        const aimY =
          t.kind === "hyde_boss" || t.kind === "dracula_boss" || t.kind === "velkan_boss"
            ? t.y + 1.5
            : t.y;
        const dist = Math.hypot(pos.x - t.x, (pos.y - aimY) * 0.65, pos.z - t.z);
        if (dist <= t.radius + 1.15) {
          hitList.push(t.id);
          if (t.kind === "dracula_boss" && t.aegisActive) {
            this.pushEvent("aegis_block", t.x, t.y + 1.8, t.z);
            continue;
          }
          const mult = pos.returning ? 0.65 : 1.0;
          const empower = blade.empowered ? 1.45 : 1.0;
          const dmg = Math.round(blade.damage * mult * empower);
          t.hitFlash = 1;
          this.hitMarkerTimer = 0.16;
          this.hitMarkerCrit = pos.returning || blade.empowered;
          this.pushEvent(pos.returning ? "hit_crit" : "hit_enemy", t.x, aimY, t.z);
          this.spawnImpact(t.x, aimY, t.z, 1.9, 0x93c5fd);
          this.spawnPopup(
            t.x,
            t.y + 2.4,
            t.z,
            trFmt(this.locale, "popReturnHit", { dmg }),
            "#93c5fd"
          );
          if (t.kind === "supply_crate") {
            t.hp = Math.max(0, t.hp - dmg);
            if (t.hp <= 0) this.breakSupplyCrate(t);
          } else if (t.kind === "gargoyle_dummy") {
            this.handleGargoyleDummyHit(t, dmg);
          } else {
            this.applyStagger(t, 28 * mult);
            this.applyDamageToTarget(t, dmg, false);
          }
        }
      }

      if (blade.elapsed >= blade.duration || blade.caught) {
        this.activeBlades.splice(i, 1);
      }
    }
  }

  private updateAllies(dt: number): void {
    const anna = this.allies.find((a) => a.id === "anna" && a.zone === this.zone && a.visible);
    if (!anna) return;
    // Let Anna dynamically patrol & circle near the plaza well during Transylvania Village combat!
    if (this.zone === "transylvania_hub" && this.stage === "act1_defeat_marishka") {
      const patrolA = this.elapsed * 0.55;
      const tx = Math.cos(patrolA) * 6.5;
      const tz = Math.sin(patrolA) * 5.2 - 1.5;
      anna.x += (tx - anna.x) * Math.min(1, dt * 1.8);
      anna.z += (tz - anna.z) * Math.min(1, dt * 1.8);
    }
    if (anna.fireCooldown > 0) {
      anna.fireCooldown = Math.max(0, anna.fireCooldown - dt);
      return;
    }
    // Find an active enemy to support Van Helsing against (never steal last-hit on boss!)
    const target = this.targets.find(
      (t) =>
        t.zone === this.zone &&
        t.alive &&
        t.visible &&
        t.hp > 25 &&
        t.kind !== "belfry_bell" &&
        t.kind !== "supply_crate" &&
        t.kind !== "gargoyle_dummy" &&
        !t.aegisActive
    );
    if (!target) return;

    anna.yaw = Math.atan2(anna.x - target.x, anna.z - target.z);
    anna.fireCooldown = 2.6;
    target.hp = Math.max(12, target.hp - 10);
    target.hitFlash = 0.65;
    this.pushEvent("ally_shot", anna.x, 1.5, anna.z);
    this.tracers.push({
      id: this.nextId++,
      weapon: "ally_bolt",
      startX: anna.x,
      startY: 1.5,
      startZ: anna.z,
      endX: target.x,
      endY: target.y + 1.2,
      endZ: target.z,
      age: 0,
      duration: 0.22,
      boomerang: false,
      colorHex: 0xfda4af
    });
  }

  private updateVfxPools(dt: number): void {
    for (let i = this.tracers.length - 1; i >= 0; i -= 1) {
      this.tracers[i].age += dt;
      if (this.tracers[i].age >= this.tracers[i].duration) this.tracers.splice(i, 1);
    }
    for (let i = this.impactBursts.length - 1; i >= 0; i -= 1) {
      this.impactBursts[i].age += dt;
      if (this.impactBursts[i].age >= this.impactBursts[i].duration) this.impactBursts.splice(i, 1);
    }
    for (let i = this.floatingPopups.length - 1; i >= 0; i -= 1) {
      this.floatingPopups[i].age += dt;
      this.floatingPopups[i].y += dt * 1.15;
      if (this.floatingPopups[i].age >= this.floatingPopups[i].duration) this.floatingPopups.splice(i, 1);
    }
    for (const t of this.targets) {
      if (t.hitFlash > 0) t.hitFlash = Math.max(0, t.hitFlash - dt * 5.0);
    }
  }

  private updateHazardsAndProjectiles(dt: number): void {
    for (let i = this.hazardRings.length - 1; i >= 0; i -= 1) {
      const ring = this.hazardRings[i];
      if (!ring) {
        break;
      }
      ring.elapsed += dt;
      if (ring.elapsed >= ring.duration && !ring.triggered) {
        ring.triggered = true;
        this.pushEvent("hyde_slam", ring.x, 0.2, ring.z);
        this.cameraShake = Math.max(this.cameraShake, 0.85);
        this.spawnImpact(ring.x, 0.35, ring.z, ring.radius, 0xef4444);
        for (const t of this.targets) {
          if (t.kind === "supply_crate" && t.alive && Math.hypot(t.x - ring.x, t.z - ring.z) <= ring.radius + 1.0) {
            this.breakSupplyCrate(t);
          }
        }
        if (!this.grappleActive && Math.hypot(this.x - ring.x, this.z - ring.z) <= ring.radius) {
          this.damagePlayer(20);
          if (this.hazardRings.length === 0) {
            return;
          }
        }
      }
      if (ring.elapsed >= ring.duration + 0.22 && i < this.hazardRings.length) {
        this.hazardRings.splice(i, 1);
      }
    }

    for (let i = this.enemyProjectiles.length - 1; i >= 0; i -= 1) {
      const p = this.enemyProjectiles[i];
      if (!p) {
        break;
      }
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      if (!p.colorHex) p.vy -= 5.4 * dt;

      if (Math.hypot(p.x - this.x, p.z - this.z) < 1.1 && Math.abs(p.y - (this.y + 1.2)) < 1.35) {
        this.damagePlayer(p.damage);
        if (this.enemyProjectiles.length === 0) {
          return;
        }
        this.spawnImpact(p.x, p.y, p.z, 1.5, p.colorHex ?? 0xf97316);
        if (i < this.enemyProjectiles.length) {
          this.enemyProjectiles.splice(i, 1);
        }
        continue;
      }
      if (p.life <= 0 || p.y <= 0.1) {
        this.spawnImpact(p.x, 0.2, p.z, 1.2, p.colorHex ?? 0x94a3b8);
        if (i < this.enemyProjectiles.length) {
          this.enemyProjectiles.splice(i, 1);
        }
      }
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

  private updatePrologue1887Zone(dt: number): void {
    if (this.fireBurnCooldown > 0) {
      this.fireBurnCooldown = Math.max(0, this.fireBurnCooldown - dt);
    }
    const tick = stepBurningWindmill(this.burningWindmill, this.y, dt);
    if (tick.spawnBeam) {
      this.pushEvent("fire_surge", this.x, this.y + 4.0, this.z);
      this.hazardRings.push({
        id: this.nextId++,
        zone: "prologue_1887",
        x: this.x,
        z: this.z,
        radius: 3.1,
        elapsed: 0,
        duration: 1.35,
        triggered: false
      });
    }
    if (tick.fireBurn && this.fireBurnCooldown <= 0) {
      this.fireBurnCooldown = 1.25;
      this.damagePlayer(14);
      this.showToast(trFmt(this.locale, "toastFireBurn"));
    }
    for (const t of this.targets) {
      if (t.zone === "prologue_1887" && t.alive && t.kind === "dwergi") {
        if (Math.abs(t.y - this.y) < 1.8) {
          this.updateGroundMinion(t, dt, 3.4, 8, false);
        }
      }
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
      const targetFloor = getWalkableElevation("paris_notre_dame", hyde.leapTargetX, hyde.leapTargetZ, 3.5);
      const baseY = hyde.leapStartY + (targetFloor - hyde.leapStartY) * t;
      hyde.y = baseY + Math.sin(t * Math.PI) * 3.8;
      if (hyde.stateTimer <= 0) {
        hyde.y = targetFloor;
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

    const speed = hyde.enraged ? 4.8 : 3.5;
    if (dist > 2.4) {
      const next = resolveCircleWorldCollision(
        "paris_notre_dame",
        hyde.x + (dx / dist) * speed * dt,
        hyde.z + (dz / dist) * speed * dt,
        1.25,
        false,
        hyde.y
      );
      hyde.x = next.x;
      hyde.z = next.z;
      const hydeFloor = getWalkableElevation("paris_notre_dame", hyde.x, hyde.z, hyde.y);
      hyde.y += (hydeFloor - hyde.y) * Math.min(1, dt * 8);
    } else if (hyde.cooldown <= 0 && Math.abs(hyde.y - this.y) < 2.2) {
      this.damagePlayer(hyde.enraged ? 18 : 14);
      hyde.cooldown = 1.45;
      this.pushEvent("hyde_slam", hyde.x, hyde.y + 1.0, hyde.z);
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
        this.hazardRings.push({ id: this.nextId++, zone: "paris_notre_dame", x: this.x, z: this.z, radius: 3.6, elapsed: 0, duration: 1.2, triggered: false });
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

  private engageVillageBattle(): void {
    if (this.stage !== "act1_meet_anna") return;
    this.stage = "act1_defeat_marishka";
    this.pushEvent("vampire_screech", 0, 9.0, -8.0);
    this.openScript("anna_village_intro");
  }

  private updateTransylvaniaZone(dt: number): void {
    const marishka = this.findTarget("act1_marishka");
    const aleera = this.findTarget("act1_aleera");
    const verona = this.findTarget("act1_verona");

    // Even before dialogue triggers, ALL THREE iconic movie Vampire Brides circle the village sky!
    if (this.stage === "act1_meet_anna") {
      if (marishka && marishka.alive) {
        marishka.orbitAngle += 0.85 * dt;
        marishka.x = Math.cos(marishka.orbitAngle) * 11.5;
        marishka.z = Math.sin(marishka.orbitAngle * 1.5) * 9.0 - 5.0;
        marishka.y = 8.4 + Math.sin(this.elapsed * 2.5) * 1.2;
      }
      if (aleera && aleera.alive) {
        aleera.orbitAngle -= 0.92 * dt;
        aleera.x = Math.cos(aleera.orbitAngle) * 13.0;
        aleera.z = Math.sin(aleera.orbitAngle) * 10.5 - 3.0;
        aleera.y = aleera.baseAltitude + Math.sin(this.elapsed * 2.9 + 1.2) * 1.1;
      }
      if (verona && verona.alive) {
        verona.orbitAngle += 0.78 * dt;
        verona.x = Math.cos(verona.orbitAngle) * 14.2;
        verona.z = Math.sin(verona.orbitAngle) * 11.2 - 4.5;
        verona.y = verona.baseAltitude + Math.sin(this.elapsed * 2.6 + 2.7) * 1.1;
      }
      const nearAnna = Math.hypot(this.x - VILLAGE_ANNA_POS.x, this.z - VILLAGE_ANNA_POS.z) <= 13.5;
      if (!this.grapple.active && (nearAnna || this.z < 11.2)) {
        this.engageVillageBattle();
      }
      return;
    }

    if (this.stage === "act1_defeat_marishka") {
      if (marishka && marishka.alive) {
        const speedMult = marishka.enraged ? 1.32 : 1.0;
        this.updateAerialVampire(marishka, dt, 13.0, 1.05 * speedMult, true);
      }
      if (aleera && aleera.alive) {
        this.updateAerialVampire(aleera, dt, 14.5, -0.95, true);
      }
      if (verona && verona.alive) {
        this.updateAerialVampire(verona, dt, 15.2, 0.88, true);
      }
    }
  }

  private updateAerialVampire(
    v: WorldTarget,
    dt: number,
    orbitRadius: number,
    orbitSpeed: number,
    canCastBloodBolt = false
  ): void {
    if (v.stunTimer > 0 || v.groundedTimer > 0) {
      v.stunTimer = Math.max(0, v.stunTimer - dt);
      v.hydeState = "grounded";
      v.y = Math.max(0.65, v.y - dt * 9.0);
      return;
    }

    v.stateTimer -= dt;
    if (v.hydeState === "dive_slash") {
      const total = 0.68;
      const t = clamp(1 - v.stateTimer / total, 0, 1);
      v.x = v.leapStartX + (v.leapTargetX - v.leapStartX) * t;
      v.z = v.leapStartZ + (v.leapTargetZ - v.leapStartZ) * t;
      v.y = v.leapStartY * (1 - t) + 1.45 * t;
      if (v.stateTimer <= 0) {
        if (!this.grappleActive && Math.hypot(this.x - v.x, this.z - v.z) <= 3.2) {
          this.damagePlayer(v.kind === "vampire_brood" ? 10 : 16);
        }
        v.hydeState = "orbit_high";
        v.stateTimer = v.enraged ? 1.65 : 2.25;
      }
      return;
    }

    if (v.hydeState === "dive_telegraph") {
      if (v.stateTimer <= 0) {
        v.hydeState = "dive_slash";
        v.leapStartX = v.x;
        v.leapStartY = v.y;
        v.leapStartZ = v.z;
        v.stateTimer = 0.68;
        this.pushEvent("vampire_screech", v.x, v.y, v.z);
      }
      return;
    }

    // Dynamic figure-8 swooping aerial flight across the village / arena!
    v.orbitAngle += orbitSpeed * dt;
    const figure8Z = Math.sin(v.orbitAngle * 1.5) * (orbitRadius * 0.85) - 2.5;
    const targetX = Math.cos(v.orbitAngle) * orbitRadius;
    const targetY = v.baseAltitude + Math.sin(this.elapsed * 2.8 + v.orbitAngle) * 1.7;
    v.x += (targetX - v.x) * Math.min(1, dt * 3.4);
    v.z += (figure8Z - v.z) * Math.min(1, dt * 3.4);
    v.y += (targetY - v.y) * Math.min(1, dt * 3.4);

    if (v.stateTimer <= 0) {
      const distPlayer = Math.hypot(this.x - v.x, this.z - v.z);
      if (canCastBloodBolt && distPlayer > 11.5) {
        // Swoop-cast fast crimson blood bolts from the sky so players actively strafe & dodge!
        const bolts = v.enraged ? 2 : 1;
        for (let i = 0; i < bolts; i += 1) {
          const leadX = this.x + (i === 1 ? 1.8 : 0);
          const dx = leadX - v.x;
          const dy = this.y + 1.25 - v.y;
          const dz = this.z - v.z;
          const d = Math.max(1, Math.hypot(dx, dy, dz));
          const spd = v.enraged ? 18.0 : 14.5;
          this.enemyProjectiles.push({
            id: this.nextId++,
            zone: v.zone,
            x: v.x,
            y: v.y,
            z: v.z,
            vx: (dx / d) * spd,
            vy: (dy / d) * spd,
            vz: (dz / d) * spd,
            life: 2.3,
            damage: 13,
            colorHex: 0xf43f5e
          });
        }
        this.pushEvent("vampire_screech", v.x, v.y, v.z);
        v.stateTimer = v.enraged ? 1.55 : 2.1;
      } else {
        v.hydeState = "dive_telegraph";
        v.leapTargetX = this.x;
        v.leapTargetZ = this.z;
        v.stateTimer = 0.52;
        this.hazardRings.push({
          id: this.nextId++,
          zone: v.zone,
          x: this.x,
          z: this.z,
          radius: v.kind === "vampire_brood" ? 2.4 : 3.2,
          elapsed: 0,
          duration: 1.2,
          triggered: false
        });
      }
    }
  }

  private updateWindmillZone(dt: number): void {
    if (this.stage !== "act2_clear_windmill") return;
    let aliveCount = 0;
    for (const t of this.targets) {
      if (t.zone !== "windmill_lab" || !t.alive || t.kind === "supply_crate") continue;
      aliveCount += 1;
      if (t.kind === "dwergi") this.updateGroundMinion(t, dt, 4.1, 10, true);
      else if (t.kind === "velkan_boss") this.updateVelkanWolf(t, dt);
    }
    if (aliveCount === 0) {
      this.stage = "act2_wake_monster";
      this.showToast(trFmt(this.locale, "toastWindmillCleared"));
    }
  }

  private updateGroundMinion(t: WorldTarget, dt: number, spd: number, dmg: number, lobSparkFlask = false): void {
    if (t.stunTimer > 0) {
      t.stunTimer = Math.max(0, t.stunTimer - dt);
      return;
    }
    const dx = this.x - t.x;
    const dz = this.z - t.z;
    const dist = Math.hypot(dx, dz);
    if (dist > 2.2) {
      const next = resolveCircleWorldCollision(t.zone, t.x + (dx / dist) * spd * dt, t.z + (dz / dist) * spd * dt, t.radius, true);
      t.x = next.x;
      t.z = next.z;
    } else if (t.cooldown <= 0) {
      this.damagePlayer(dmg);
      t.cooldown = 1.5;
    }
    if (t.cooldown > 0) t.cooldown = Math.max(0, t.cooldown - dt);

    // Dwergi Tinkers lob glowing amber spark-flasks as they advance!
    if (lobSparkFlask) {
      t.stateTimer -= dt;
      if (t.stateTimer <= 0 && dist > 4.5 && dist < 20) {
        t.stateTimer = 2.9;
        const d = Math.max(1, dist);
        this.enemyProjectiles.push({
          id: this.nextId++,
          zone: t.zone,
          x: t.x,
          y: 1.15,
          z: t.z,
          vx: (dx / d) * 12.5,
          vy: 0.4,
          vz: (dz / d) * 12.5,
          life: 1.9,
          damage: 9,
          colorHex: 0xf59e0b
        });
      }
    }
  }

  private updateVelkanWolf(v: WorldTarget, dt: number): void {
    if (v.stunTimer > 0) {
      v.stunTimer = Math.max(0, v.stunTimer - dt);
      return;
    }
    v.stateTimer -= dt;
    const dx = this.x - v.x;
    const dz = this.z - v.z;
    const dist = Math.hypot(dx, dz);
    const spd = v.groundedTimer > 0 ? 2.6 : 5.4;

    if (dist > 2.3) {
      const zig = Math.sin(this.elapsed * 4.5) * 1.4;
      const nx = (dx / dist) * spd + (-dz / dist) * zig;
      const nz = (dz / dist) * spd + (dx / dist) * zig;
      const next = resolveCircleWorldCollision(v.zone, v.x + nx * dt, v.z + nz * dt, 1.2, true);
      v.x = next.x;
      v.z = next.z;
    } else if (v.cooldown <= 0) {
      this.damagePlayer(15);
      v.cooldown = 1.25;
      this.pushEvent("werewolf_claw", v.x, 1.2, v.z);
    }
    if (v.cooldown > 0) v.cooldown = Math.max(0, v.cooldown - dt);

    if (v.stateTimer <= 0 && dist < 13) {
      v.stateTimer = 3.2;
      this.pushEvent("hyde_roar", v.x, 1.5, v.z);
      this.hazardRings.push({ id: this.nextId++, zone: v.zone, x: this.x, z: this.z, radius: 3.3, elapsed: 0, duration: 1.15, triggered: false });
    }
  }

  private updateCarriageZone(dt: number): void {
    const chaseTick = stepCarriageChase(this.carriageChase, dt);
    if (chaseTick.newlyArmedNitro) {
      this.showToast(trFmt(this.locale, "toastNitroArmed"));
    }

    if (this.stage === "act3_defend_carriage") {
      let broodAlive = 0;
      for (const t of this.targets) {
        if (t.zone !== "carriage_crypt" || t.kind !== "vampire_brood" || !t.alive) continue;
        broodAlive += 1;
        this.updateAerialVampire(t, dt, 10.5, 1.45, true);
      }
      if (broodAlive === 0) {
        this.stage = "act3_velkan_ambush";
        const velkan = this.findTarget("act3_velkan_ambush");
        if (velkan) {
          velkan.visible = true;
          velkan.x = 0;
          velkan.z = -9.5;
        }
        this.pushEvent("hyde_roar", 0, 1.5, -9.5);
        this.showToast(trFmt(this.locale, "toastVelkanArrives"));
      }
      return;
    }
    if (this.stage === "act3_velkan_ambush") {
      const velkan = this.findTarget("act3_velkan_ambush");
      if (velkan && velkan.alive && velkan.visible) {
        this.updateVelkanWolf(velkan, dt);
      }
    }
  }

  private detonateNitroBridge(barrel: WorldTarget): void {
    if (!barrel.alive) return;
    barrel.alive = false;
    barrel.visible = false;
    barrel.hp = 0;
    this.carriageChase.bridgeDetonated = true;
    this.carriageChase.detonationFlash = 1.0;
    this.bloomBoost = 1.0;
    this.cameraShake = 1.0;
    this.essence += 40;
    this.pushEvent("bridge_detonate", barrel.x, barrel.y, barrel.z);
    this.spawnImpact(barrel.x, barrel.y, barrel.z, 12.0, 0xf97316);
    this.spawnPopup(barrel.x, barrel.y + 2.4, barrel.z, trFmt(this.locale, "popNitroBlast"), "#fde047");
    this.showToast(trFmt(this.locale, "toastBridgeDetonated"));

    // Scorch all active Vampire Brood & Velkan across the canyon bridge!
    for (const t of this.targets) {
      if (t.zone !== "carriage_crypt" || !t.alive || !t.visible) continue;
      if (t.kind === "vampire_brood") {
        this.applyDamageToTarget(t, 45, false);
      } else if (t.kind === "velkan_boss") {
        t.burnTimer = 3.5;
        t.stunTimer = Math.max(t.stunTimer, 2.5);
        this.applyDamageToTarget(t, 120, false);
      }
    }
  }

  private updateBudapestZone(dt: number): void {
    stepBudapestBallroom(this.budapestMirror, dt);
    let aliveVampires = 0;
    for (const g of this.budapestMirror.guests) {
      if (!g.isVampire) continue;
      const t = this.findTarget(g.id);
      if (!t || !t.alive) {
        g.alive = false;
        continue;
      }
      aliveVampires += 1;
      if (g.revealed || this.stage === "act3b_ballroom_breakout") {
        this.updateGroundMinion(t, dt, 4.4, 12, true);
        g.x = t.x;
        g.z = t.z;
      } else {
        t.x = g.x;
        t.z = g.z;
      }
    }
    if (aliveVampires === 0 && this.stage !== "act3b_depart_castle") {
      this.stage = "act3b_depart_castle";
      this.budapestMirror.stage = "cleared";
      if (!this.completedActs.includes("act3b_budapest")) {
        this.completedActs.push("act3b_budapest");
      }
      this.essence += 115;
      this.bloomBoost = 0.85;
      this.pushEvent("sunlight_burst", 0, 3.0, 0);
      this.showToast(trFmt(this.locale, "objBudapestDepart"));
    }
  }

  private updateCastleGalleryZone(dt: number): void {
    const aliveCoils = this.targets.filter((t) => t.zone === "castle_gallery" && t.kind === "lightning_coil" && t.alive);
    const brides = this.targets.filter((t) => t.zone === "castle_gallery" && (t.kind === "aleera_boss" || t.kind === "verona_boss") && t.alive);

    for (const b of brides) {
      if (aliveCoils.length > 0 && b.holySealTimer <= 0 && b.hp < b.maxHp) {
        b.hp = Math.min(b.maxHp, b.hp + 12 * dt);
      }
      this.updateAerialVampire(b, dt, b.kind === "aleera_boss" ? 11.5 : 14.0, b.kind === "aleera_boss" ? 0.98 : -0.92, true);
    }

    if (this.stage === "act4_destroy_coils" && aliveCoils.length === 0) {
      this.stage = "act4_defeat_brides";
      this.showToast(trFmt(this.locale, "toastAllCoilsDestroyed"));
    }
  }

  private updateDraculaSpireZone(dt: number): void {
    if (this.stage === "act5_cure_race") {
      this.cureTimer = Math.max(0, this.cureTimer - dt);
      const elapsedCure = SPIRE_CURE_DURATION - this.cureTimer;
      const expectedChime = Math.min(12, Math.floor((elapsedCure / SPIRE_CURE_DURATION) * 12) + 1);
      if (expectedChime > this.cureChime) {
        this.cureChime = expectedChime;
        this.pushEvent("clock_chime", 0, 12, -20);
        this.cameraShake = Math.max(this.cameraShake, 0.35);
      }
      if (this.cureTimer <= 0) {
        // Friendly Midnight Clock rewind (zero permadeath!)
        this.cureTimer = SPIRE_CURE_DURATION;
        this.cureChime = 1;
        this.x = 0;
        this.z = 11.0;
        this.yaw = 0;
        this.pushEvent("ward_reset", this.x, 1.0, this.z);
        this.showToast(trFmt(this.locale, "toastCureMissed"));
      }
      return;
    }

    const drac = this.findTarget("act5_dracula");
    if (!drac || !drac.alive) return;

    if (drac.stunTimer > 0) {
      drac.stunTimer = Math.max(0, drac.stunTimer - dt);
    }

    if (drac.bossPhase === 2) {
      if (drac.aegisVulnerableTimer > 0) {
        drac.aegisVulnerableTimer = Math.max(0, drac.aegisVulnerableTimer - dt);
        if (drac.aegisVulnerableTimer === 0) {
          drac.aegisActive = true;
        }
      }
      // Winged Hellbeast Dracula hovers menacingly above the blood-moon ring (lowers when Aegis shattered!)
      drac.orbitAngle += 0.78 * dt;
      const r = drac.aegisActive ? 11.0 : 5.5;
      const tx = Math.cos(drac.orbitAngle) * r;
      const tz = Math.sin(drac.orbitAngle) * r - 2.0;
      const ty = drac.aegisActive ? 4.8 + Math.sin(this.elapsed * 2.6) * 1.1 : 1.1;
      drac.x += (tx - drac.x) * Math.min(1, dt * 2.4);
      drac.z += (tz - drac.z) * Math.min(1, dt * 2.4);
      drac.y += (ty - drac.y) * Math.min(1, dt * 3.5);
    } else {
      // Phase 1: Aristocratic Count Dracula glides and teleports between columns casting crimson bolts
      drac.orbitAngle += 0.55 * dt;
      const tx = Math.sin(drac.orbitAngle) * 10.5;
      const tz = -8.5 + Math.cos(drac.orbitAngle * 1.3) * 5.0;
      drac.x += (tx - drac.x) * Math.min(1, dt * 2.2);
      drac.z += (tz - drac.z) * Math.min(1, dt * 2.2);
      drac.y = 0;
    }

    drac.stateTimer -= dt;
    if (drac.stateTimer <= 0 && drac.stunTimer <= 0) {
      drac.stateTimer = drac.bossPhase === 2 ? 2.4 : 2.8;
      const dx = this.x - drac.x;
      const dy = this.y + 1.2 - (drac.y + 2.0);
      const dz = this.z - drac.z;
      const d = Math.max(1, Math.hypot(dx, dy, dz));
      const spd = drac.bossPhase === 2 ? 16.5 : 14.0;
      this.enemyProjectiles.push({
        id: this.nextId++,
        zone: "dracula_spire",
        x: drac.x,
        y: drac.y + 2.0,
        z: drac.z,
        vx: (dx / d) * spd,
        vy: (dy / d) * spd,
        vz: (dz / d) * spd,
        life: 2.2,
        damage: drac.bossPhase === 2 ? 18 : 14,
        colorHex: 0xf43f5e
      });
      if (drac.bossPhase === 2) {
        this.hazardRings.push({ id: this.nextId++, zone: "dracula_spire", x: this.x, z: this.z, radius: 3.8, elapsed: 0, duration: 1.3, triggered: false });
      }
      this.pushEvent("vampire_screech", drac.x, drac.y + 2.0, drac.z);
    }
  }

  private damagePlayer(amount: number): void {
    if (this.isDodgeInvulnerable) {
      return;
    }
    const assistScale = this.difficulty === "story_assist" ? 0.72 : 1.0;
    const formScale = this.form === "werewolf" ? 0.72 : 1.0;
    const taken = Math.max(1, Math.round(amount * assistScale * formScale));
    this.ward = Math.max(0, this.ward - taken);
    this.outOfCombatTimer = 0;
    this.hurtFlash = 1;
    this.cameraShake = Math.max(this.cameraShake, 0.7);
    this.pushEvent("player_hit", this.x, this.y, this.z);

    if (this.ward <= 0) {
      if (this.difficulty === "hunter_standard") {
        this.resetCurrentEncounter();
        return;
      }
      this.ward = this.maxWard;
      const b = ZONE_BOUNDS[this.zone];
      this.x = b.spawnX;
      this.y = 0;
      this.vy = 0;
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
    const maxRange = this.form === "werewolf" ? 15 : WEAPON_SPECS[this.activeWeapon].range * 1.25;
    const cone = this.softLockConeRad;

    let bestId: string | null = null;
    let bestScore = Infinity;

    for (const t of this.targets) {
      if (t.zone !== this.zone || !t.visible || !t.alive) continue;
      const aimY = t.kind === "hyde_boss" || t.kind === "dracula_boss" || t.kind === "velkan_boss" ? t.y + 1.65 : t.y;
      const dx = t.x - this.x;
      const dy = aimY - eyeY;
      const dz = t.z - this.z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist < 0.3 || dist > maxRange) continue;

      const dot = clamp((dx * fwdX + dy * fwdY + dz * fwdZ) / dist, -1, 1);
      const angle = Math.acos(dot);
      const angularAllowance = cone + Math.atan2(t.radius * 0.9, dist);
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
    const canGrappleZone =
      this.zone === "prologue_1887" ||
      this.zone === "paris_notre_dame" ||
      this.zone === "transylvania_hub";
    if (!canGrappleZone || this.grapple.active || this.grapple.cooldown > 0 || this.form === "werewolf") {
      this.activeGrappleAnchor = null;
      return;
    }

    let anchors = VILLAGE_GRAPPLE_ANCHORS;
    if (this.zone === "prologue_1887") anchors = PROLOGUE_GRAPPLE_ANCHORS;
    else if (this.zone === "paris_notre_dame") anchors = PARIS_GRAPPLE_ANCHORS;
    const horizFwdX = -Math.sin(this.yaw);
    const horizFwdZ = -Math.cos(this.yaw);
    let best: GrappleAnchor | null = null;
    let bestScore = Infinity;

    for (const a of anchors) {
      const dx = a.landX - this.x;
      const dz = a.landZ - this.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 3.4 || dist > 28) continue;
      const dot = clamp((dx * horizFwdX + dz * horizFwdZ) / dist, -1, 1);
      const angle = Math.acos(dot);
      const score = angle * 3.0 + (dist / 28) * 0.6;
      if (score < bestScore) {
        bestScore = score;
        best = a;
      }
    }
    this.activeGrappleAnchor = best;
  }

  triggerGrapple(): boolean {
    if (this.phase !== "explore") return false;
    if (
      this.zone !== "prologue_1887" &&
      this.zone !== "paris_notre_dame" &&
      this.zone !== "transylvania_hub"
    ) {
      return false;
    }
    if (this.grapple.active || this.grapple.cooldown > 0) return false;
    this.updateGrappleAnchor();
    const anchor = this.activeGrappleAnchor;
    if (!anchor) {
      this.showToast(trFmt(this.locale, "toastGrappleReady"));
      return false;
    }

    const evadedHazard = this.hazardRings.some((r) => Math.hypot(this.x - r.x, this.z - r.z) <= r.radius + 0.8);

    this.grapple = {
      active: true,
      anchorId: anchor.id,
      startX: this.x,
      startY: this.y,
      startZ: this.z,
      endX: anchor.landX,
      endY: anchor.landY ?? 0,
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
      } else if (d < 12) {
        addDir(ring.x, ring.z, 0.7);
      }
    }

    for (const p of this.enemyProjectiles) {
      const d = Math.hypot(p.x - this.x, p.z - this.z);
      if (d < 14) addDir(p.x, p.z, clamp(1 - d / 14, 0.35, 1));
    }

    for (const t of this.targets) {
      if (t.zone !== this.zone || !t.alive || !t.visible) continue;
      if (t.kind === "belfry_bell" || t.kind === "supply_crate" || t.kind === "gargoyle_dummy" || t.kind === "lightning_coil") continue;
      if (t.kind === "hyde_boss" && this.stage !== "defeat_hyde") continue;
      const d = Math.hypot(t.x - this.x, t.z - this.z);
      if (d < 12) addDir(t.x, t.z, clamp(1 - d / 12, 0.25, 0.95));
    }

    this.edgeWarnings = { left, right, back, underfoot };
  }

  private handleInteract(): void {
    if (this.trySilverFinisher()) {
      return;
    }
    for (const rel of WORLD_RELIC_PEDESTALS) {
      if (
        rel.zone === this.zone &&
        !this.relics[rel.key] &&
        Math.hypot(this.x - rel.x, this.z - rel.z) <= 3.6
      ) {
        this.claimRelic(rel.key, true);
        return;
      }
    }
    if (this.zone === "prologue_1887") {
      if (
        this.y >= 7.8 &&
        Math.hypot(this.x - PROLOGUE_ESCAPE_POS.x, this.z - PROLOGUE_ESCAPE_POS.z) <= 4.5
      ) {
        this.burningWindmill.escaped = true;
        this.burningWindmill.active = false;
        this.essence += 40;
        this.showToast(trFmt(this.locale, "toastPrologueEscaped"));
        this.enterParisAct0(true);
      }
      return;
    }
    if (this.zone === "vatican_sanctuary") {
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
            if (firstTime) this.essence += 45;
            this.recomputeVaticanStage();
            this.pushEvent("mission_scroll");
            this.claimRelic("vaticanTornScroll");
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
        if (this.stage === "vatican_depart" || this.completedActs.includes("vatican")) {
          const firstDepart = !this.completedActs.includes("vatican");
          if (firstDepart) this.completedActs.push("vatican");
          this.enterTransylvaniaHub(firstDepart);
        }
      }
      return;
    }

    if (this.zone === "transylvania_hub") {
      if (Math.hypot(this.x - VILLAGE_CARL_WORKSHOP_POS.x, this.z - VILLAGE_CARL_WORKSHOP_POS.z) <= 3.6) {
        this.openArmory();
        return;
      }
      if (Math.hypot(this.x - VILLAGE_COACH_POS.x, this.z - VILLAGE_COACH_POS.z) <= 4.0) {
        this.chapterSelectRequested = true;
        return;
      }
      if (Math.hypot(this.x - VILLAGE_NORTH_GATE_POS.x, this.z - VILLAGE_NORTH_GATE_POS.z) <= 4.2) {
        if (this.stage === "act1_depart_windmill") {
          this.enterWindmillLab(true);
        } else if (this.completedActs.includes("act5_spire")) {
          this.enterDraculaSpire(true);
        }
      }
      return;
    }

    if (this.zone === "windmill_lab") {
      if (this.stage === "act2_wake_monster") {
        let flipped = false;
        if (!this.dynamo1On && Math.hypot(this.x - WINDMILL_SWITCH_1_POS.x, this.z - WINDMILL_SWITCH_1_POS.z) <= 3.5) {
          this.dynamo1On = true;
          flipped = true;
        } else if (!this.dynamo2On && Math.hypot(this.x - WINDMILL_SWITCH_2_POS.x, this.z - WINDMILL_SWITCH_2_POS.z) <= 3.5) {
          this.dynamo2On = true;
          flipped = true;
        }
        if (flipped) {
          const done = (this.dynamo1On ? 1 : 0) + (this.dynamo2On ? 1 : 0);
          this.pushEvent("mission_scroll", this.x, 1.5, this.z);
          this.spawnImpact(WINDMILL_MONSTER_POS.x, 2.0, WINDMILL_MONSTER_POS.z, 4.5, 0x38bdf8);
          if (done >= 2) {
            this.monsterAwakened = true;
            this.stage = "act2_depart_carriage";
            if (!this.completedActs.includes("act2_windmill")) this.completedActs.push("act2_windmill");
            if (!this.unlockedWeapons.includes("sunlight_bomb")) {
              this.unlockedWeapons.push("sunlight_bomb");
            }
            this.essence += 110;
            this.claimRelic("blessedRosarium");
            this.showToast(trFmt(this.locale, "toastSunlightUnlocked"));
            this.openScript("monster_awakened");
          } else {
            this.showToast(trFmt(this.locale, "toastDynamoSwitch", { done }));
          }
          return;
        }
      }
      if (this.stage === "act2_depart_carriage" && Math.hypot(this.x - WINDMILL_EXIT_POS.x, this.z - WINDMILL_EXIT_POS.z) <= 4.0) {
        this.enterCarriageCrypt(true);
      }
      return;
    }

    if (this.zone === "carriage_crypt") {
      if (this.stage === "act3_depart_castle" && Math.hypot(this.x - CARRIAGE_EXIT_POS.x, this.z - CARRIAGE_EXIT_POS.z) <= 4.0) {
        this.enterCastleGallery(true);
      }
      return;
    }

    if (this.zone === "budapest_ballroom") {
      if (
        this.stage === "act3b_depart_castle" &&
        Math.hypot(this.x - BUDAPEST_EXIT_POS.x, this.z - BUDAPEST_EXIT_POS.z) <= 4.2
      ) {
        this.enterCastleGallery(true);
      }
      return;
    }

    if (this.zone === "castle_gallery") {
      if (
        !this.muralPuzzle.solved &&
        Math.hypot(this.x - CASTLE_MURAL_POS.x, this.z - CASTLE_MURAL_POS.z) <= 4.2
      ) {
        this.openMuralPuzzle();
        return;
      }
      if (this.stage === "act4_depart_spire" && Math.hypot(this.x - CASTLE_SPIRE_GATE_POS.x, this.z - CASTLE_SPIRE_GATE_POS.z) <= 4.2) {
        this.enterDraculaSpire(true);
      }
      return;
    }

    if (this.zone === "dracula_spire" && this.stage === "act5_cure_race") {
      if (Math.hypot(this.x - SPIRE_CURE_PEDESTAL_POS.x, this.z - SPIRE_CURE_PEDESTAL_POS.z) <= 4.0) {
        this.completeCureRace();
      }
    }
  }

  private completeCureRace(): void {
    this.form = "human";
    this.werewolfTimer = 0;
    this.cureTimer = 0;
    this.lunarMedallionUnlocked = true;
    this.werewolfUnlocked = true;
    this.lunarRage = 100;
    this.essence += 160;
    if (!this.completedActs.includes("act5_spire")) this.completedActs.push("act5_spire");
    this.stage = "campaign_complete";
    this.pushEvent("cure_injected", SPIRE_CURE_PEDESTAL_POS.x, 1.8, SPIRE_CURE_PEDESTAL_POS.z);
    this.spawnImpact(SPIRE_CURE_PEDESTAL_POS.x, 1.8, SPIRE_CURE_PEDESTAL_POS.z, 7.5, 0x4ade80);
    this.showToast(trFmt(this.locale, "toastCureSuccess"));
    const trueEnding = this.relicCount >= 3;
    const endingId: EndingId = trueEnding ? "sacred_redemption" : "canon_bittersweet";
    this.lastEnding = endingId;
    if (!this.unlockedEndings.includes(endingId)) {
      this.unlockedEndings.push(endingId);
    }
    this.openNarration(trueEnding ? "nar_epilogue_redemption" : "nar_epilogue", () => {
      this.phase = "victory_finale";
    });
  }

  fireSunlightBomb(): boolean {
    if (this.phase !== "explore" || this.form === "werewolf") return false;
    if (!this.unlockedWeapons.includes("sunlight_bomb")) return false;
    if (this.sunlightCooldown > 0) return false;

    this.sunlightCooldown = this.sunlightCooldownDuration;
    this.fireCooldown = Math.max(this.fireCooldown, 0.35);
    this.recoilKick = 0.75;
    this.cameraShake = Math.max(this.cameraShake, 0.48);
    this.shotsFired += 1;
    this.pushEvent("fire_sunlight", this.x, this.y + 1.5, this.z);

    const horizFwdX = -Math.sin(this.yaw);
    const horizFwdZ = -Math.cos(this.yaw);
    const cosP = Math.cos(this.pitch);
    const fwdX = horizFwdX * cosP;
    const fwdY = Math.sin(this.pitch);
    const fwdZ = horizFwdZ * cosP;

    const locked = this.aimTargetId ? this.findTarget(this.aimTargetId) : undefined;
    const cx = locked && locked.alive && locked.zone === this.zone ? locked.x : this.x + fwdX * 14.0;
    const cy = locked && locked.alive && locked.zone === this.zone ? locked.y + 1.0 : Math.max(1.0, this.y + this.eyeHeight + fwdY * 14.0);
    const cz = locked && locked.alive && locked.zone === this.zone ? locked.z : this.z + fwdZ * 14.0;

    const radius = this.sunlightRadius;
    const dmg = this.getWeaponDamage("sunlight_bomb");

    this.tracers.push({
      id: this.nextId++,
      weapon: "sunlight_bomb",
      startX: this.x + horizFwdX * 0.6,
      startY: this.y + this.eyeHeight - 0.15,
      startZ: this.z + horizFwdZ * 0.6,
      endX: cx,
      endY: cy,
      endZ: cz,
      age: 0,
      duration: 0.24,
      boomerang: false,
      colorHex: 0xfef08a
    });

    this.pushEvent("sunlight_burst", cx, cy, cz);
    this.spawnImpact(cx, cy, cz, radius, 0xfef08a);

    let hitAny = false;
    for (const t of this.targets) {
      if (t.zone !== this.zone || !t.alive || !t.visible) continue;
      if (t.kind === "belfry_bell") continue;
      const dist = Math.hypot(t.x - cx, (t.y - cy) * 0.6, t.z - cz);
      if (dist > radius + t.radius) continue;

      hitAny = true;
      t.hitFlash = 1;
      if (t.kind === "dracula_boss" && t.aegisActive) {
        this.pushEvent("aegis_block", t.x, t.y + 1.8, t.z);
        this.spawnPopup(t.x, t.y + 3.0, t.z, trFmt(this.locale, "popAegisBlock"), "#fca5a5");
        this.showToast(trFmt(this.locale, "toastAegisBlocked"));
        continue;
      }

      t.burnTimer = 3.0;
      const isFlyingVampire =
        t.kind === "marishka_boss" ||
        t.kind === "vampire_brood" ||
        t.kind === "aleera_boss" ||
        t.kind === "verona_boss";
      if (isFlyingVampire) {
        t.groundedTimer = 4.0;
        t.stunTimer = Math.max(t.stunTimer, 1.8);
        t.y = Math.min(t.y, 1.0);
        this.spawnPopup(t.x, t.y + 2.4, t.z, trFmt(this.locale, "popSunlightGround"), "#fef08a");
      } else if (t.kind === "velkan_boss") {
        t.groundedTimer = 3.0;
      }

      if (t.kind === "supply_crate") {
        this.breakSupplyCrate(t);
      } else {
        this.addLunarRage(10);
        this.applyDamageToTarget(t, dmg, false);
      }
    }
    if (hitAny) {
      this.shotsHit += 1;
      this.hitMarkerTimer = 0.22;
      this.hitMarkerCrit = true;
    }
    return true;
  }

  triggerPrimaryFire(): boolean {
    if (this.phase !== "explore") return false;
    if (this.form === "werewolf") return this.triggerWerewolfClawCombo();

    const weapon = this.activeWeapon;
    // Timed Boomerang Catch window for Tojo Saw-Blades (resets cooldown + empowers next throw!)
    if (weapon === "tojo_blades") {
      const catchable = this.activeBlades.find((b) => b.catchReady && !b.caught);
      if (catchable) {
        catchable.caught = true;
        this.fireCooldown = 0;
        this.nextBladeEmpowered = true;
        this.hitstopTimer = 0.035;
        this.bloomBoost = Math.max(this.bloomBoost, 0.55);
        this.pushEvent("blade_catch", this.x, this.y + 1.5, this.z);
        this.spawnPopup(
          this.x,
          this.y + 2.2,
          this.z,
          trFmt(this.locale, "popBladeCatch"),
          "#38bdf8"
        );
        return true;
      }
    }

    if (this.fireCooldown > 0) return false;

    if (weapon === "sunlight_bomb") {
      return this.fireSunlightBomb();
    }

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
    let recoilVal = 0.72;
    if (weapon === "gas_crossbow") recoilVal = 0.52;
    else if (weapon === "silver_stake") recoilVal = 0.98;
    else if (weapon === "tojo_blades") recoilVal = 0.85;
    this.recoilKick = recoilVal;
    this.recoilHand = -this.recoilHand;
    const shakeVal = weapon === "silver_stake" ? 0.48 : weapon === "gas_crossbow" ? 0.16 : 0.3;
    this.cameraShake = Math.max(this.cameraShake, shakeVal);
    this.shotsFired += 1;

    if (weapon === "revolvers") this.pushEvent("fire_revolvers", this.x, this.y, this.z);
    else if (weapon === "tojo_blades") this.pushEvent("fire_tojo", this.x, this.y, this.z);
    else if (weapon === "silver_stake") this.pushEvent("fire_stake", this.x, this.y, this.z);
    else this.pushEvent("fire_crossbow", this.x, this.y, this.z);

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

    // Physical curved 3D Boomerang launch for Tojo Saw-Blades
    if (weapon === "tojo_blades") {
      const empowered = this.nextBladeEmpowered;
      this.nextBladeEmpowered = false;
      const apexDist = Math.min(spec.range, 16.5);
      const blade: ActiveBoomerangBlade = {
        id: this.nextId++,
        zone: this.zone,
        startX,
        startY,
        startZ,
        apexX: this.x + fwdX * apexDist,
        apexY: Math.max(0.7, this.y + this.eyeHeight + fwdY * apexDist),
        apexZ: this.z + fwdZ * apexDist,
        sideX: rightX,
        sideZ: rightZ,
        elapsed: 0,
        duration: 0.72,
        damage: this.getWeaponDamage("tojo_blades"),
        empowered,
        catchReady: false,
        caught: false,
        hitOutboundIds: [],
        hitReturnIds: []
      };
      this.activeBlades.push(blade);

      // Immediate close-line ballistic strike for snappy response on nearby targets
      const closeHits = traceBallisticRay({
        zone: this.zone,
        ox: this.x,
        oy: this.y + this.eyeHeight,
        oz: this.z,
        dx: fwdX,
        dy: fwdY,
        dz: fwdZ,
        maxRange: spec.range,
        weapon,
        boltKind: this.crossbowBolt,
        difficulty: this.difficulty,
        adsBlend: this.adsBlend,
        piercing: true,
        targets: this.targets
      });
      if (closeHits.length > 0) {
        this.shotsHit += 1;
        for (const h of closeHits) {
          blade.hitOutboundIds.push(h.target.id);
          this.applyBallisticHit(h, weapon, empowered);
        }
      }
      this.tracers.push({
        id: this.nextId++,
        weapon,
        startX,
        startY,
        startZ,
        endX: blade.apexX,
        endY: blade.apexY,
        endZ: blade.apexZ,
        age: 0,
        duration: 0.62,
        boomerang: true,
        colorHex: empowered ? 0xfde047 : spec.colorHex
      });
      return true;
    }

    // True 3D ballistic ray trace against anatomical hitboxes!
    const hits = traceBallisticRay({
      zone: this.zone,
      ox: this.x,
      oy: this.y + this.eyeHeight,
      oz: this.z,
      dx: fwdX,
      dy: fwdY,
      dz: fwdZ,
      maxRange: spec.range,
      weapon,
      boltKind: this.crossbowBolt,
      difficulty: this.difficulty,
      adsBlend: this.adsBlend,
      piercing: Boolean(spec.piercing),
      targets: this.targets
    });

    let endX = startX + fwdX * spec.range;
    let endY = startY + fwdY * spec.range;
    let endZ = startZ + fwdZ * spec.range;

    if (hits.length > 0) {
      const furthest = hits[hits.length - 1];
      endX = furthest.hitX;
      endY = furthest.hitY;
      endZ = furthest.hitZ;
      this.shotsHit += 1;
      for (const hit of hits) {
        this.applyBallisticHit(hit, weapon, false);
      }
    } else {
      this.pushEvent("wall_ricochet", endX, Math.max(0.2, endY), endZ);
    }

    const boltColor =
      weapon === "gas_crossbow" && this.crossbowBolt === "holy_water"
        ? 0x38bdf8
        : weapon === "gas_crossbow" && this.crossbowBolt === "greek_fire"
          ? 0xf97316
          : spec.colorHex;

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
      duration: weapon === "silver_stake" ? 0.24 : 0.16,
      boomerang: false,
      colorHex: boltColor
    });

    return true;
  }

  private applyStagger(target: WorldTarget, amount: number): void {
    if (
      target.kind === "belfry_bell" ||
      target.kind === "supply_crate" ||
      target.kind === "gargoyle_dummy" ||
      target.kind === "lightning_coil"
    ) {
      return;
    }
    if (target.stunTimer > 0) {
      return;
    }
    target.stagger = Math.min(target.maxStagger, target.stagger + amount);
    if (target.stagger >= target.maxStagger) {
      target.stunTimer = Math.max(target.stunTimer, 3.2);
      target.hydeState = "stunned";
      this.hitstopTimer = Math.max(this.hitstopTimer, 0.045);
      this.bloomBoost = Math.max(this.bloomBoost, 0.6);
      this.pushEvent("target_stagger", target.x, target.y + 1.5, target.z);
      this.spawnPopup(
        target.x,
        target.y + 3.0,
        target.z,
        trFmt(this.locale, "popStaggered"),
        "#fde047"
      );
    }
  }

  private handleGargoyleDummyHit(target: WorldTarget, totalDmg: number): void {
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

  private applyBallisticHit(hit: BallisticHit, weapon: WeaponId, empoweredBlade: boolean): void {
    const target = hit.target;
    const spec = WEAPON_SPECS[weapon];
    const isAdsCrit = this.adsBlend > 0.65;
    const isWeakPoint =
      hit.zone === "head" || hit.zone === "heart" || hit.zone === "wings" || hit.zone === "coil_core";
    target.hitFlash = 1;
    this.hitMarkerTimer = isWeakPoint ? 0.24 : 0.18;
    this.hitMarkerCrit = isAdsCrit || isWeakPoint;

    if (target.kind === "belfry_bell") {
      this.pushEvent("bell_toll", target.x, target.y, target.z);
      this.spawnImpact(target.x, target.y, target.z, 3.8, 0xfacc15);
      this.bloomBoost = Math.max(this.bloomBoost, 0.7);
      if (this.stage === "reach_belfry") this.engageHyde();
      const hyde = this.findTarget("paris_mr_hyde");
      if (hyde && hyde.alive && this.bellCooldown <= 0) {
        this.bellCooldown = 10.0;
        hyde.stunTimer = 3.5;
        hyde.stagger = hyde.maxStagger;
        hyde.hydeState = "stunned";
        hyde.hp = Math.max(1, hyde.hp - 15);
        this.hazardRings = [];
        this.spawnPopup(hyde.x, hyde.y + 3.0, hyde.z, trFmt(this.locale, "popBellStun"), "#facc15");
        this.showToast(trFmt(this.locale, "toastBellStun"));
      }
      return;
    }

    // Hellbeast Dracula Immortal Shadow Aegis blocks ALL human weapons!
    if (target.kind === "dracula_boss" && target.aegisActive) {
      this.pushEvent("aegis_block", target.x, target.y + 1.8, target.z);
      this.spawnImpact(target.x, target.y + 1.8, target.z, 2.2, 0xf43f5e);
      this.spawnPopup(target.x, target.y + 3.0, target.z, trFmt(this.locale, "popAegisBlock"), "#fca5a5");
      this.addLunarRage(12);
      this.showToast(trFmt(this.locale, "toastAegisBlocked"));
      return;
    }

    let dmg = this.getWeaponDamage(weapon);
    if (isAdsCrit) dmg = Math.round(dmg * spec.adsCritMult);
    if (hit.zone === "head" || hit.zone === "heart" || hit.zone === "coil_core") {
      dmg = Math.round(dmg * hit.damageMult);
    } else if (hit.zone === "armor_limb" && weapon !== "tojo_blades") {
      dmg = Math.round(dmg * hit.damageMult);
    }
    dmg = Math.round(dmg * hit.affinityMult);
    if (empoweredBlade) dmg = Math.round(dmg * 1.45);
    if (target.stunTimer > 0) dmg = Math.round(dmg * 1.35);
    if (
      (target.kind === "marishka_boss" ||
        target.kind === "aleera_boss" ||
        target.kind === "verona_boss") &&
      target.hydeState === "dive_slash"
    ) {
      dmg = Math.round(dmg * 1.5);
    }

    const returnBonus = spec.boomerang ? Math.round(dmg * 0.5) : 0;
    const totalDmg = dmg + returnBonus;

    // Crossbow elemental bolt special effects (Holy-Water Seal / Greek-Fire Splash)
    if (weapon === "gas_crossbow") {
      if (this.crossbowBolt === "holy_water") {
        const freshSeal = target.holySealTimer <= 0.1;
        target.holySealTimer = 6.0;
        if (freshSeal) {
          this.spawnPopup(target.x, target.y + 2.8, target.z, trFmt(this.locale, "popHolySeal"), "#38bdf8");
        }
      } else if (this.crossbowBolt === "greek_fire") {
        target.burnTimer = Math.max(target.burnTimer, 2.5);
        this.spawnImpact(hit.hitX, hit.hitY, hit.hitZ, 3.2, 0xf97316);
        for (const other of this.targets) {
          if (other.id === target.id || other.zone !== this.zone || !other.alive || !other.visible) continue;
          if (other.kind === "belfry_bell" || (other.kind === "dracula_boss" && other.aegisActive)) continue;
          if (Math.hypot(other.x - hit.hitX, other.z - hit.hitZ) <= 3.4) {
            other.burnTimer = Math.max(other.burnTimer, 2.0);
            this.applyDamageToTarget(other, Math.round(dmg * 0.55), false);
          }
        }
      }
    }

    // Wing Cripple mechanic for airborne Vampire Brides!
    const isFlyingBride =
      target.kind === "marishka_boss" ||
      target.kind === "aleera_boss" ||
      target.kind === "verona_boss";
    if (isFlyingBride && hit.zone === "wings" && target.groundedTimer <= 0) {
      target.wingDamage += totalDmg;
      if (target.wingDamage >= 65) {
        target.wingDamage = 0;
        target.groundedTimer = 4.5;
        target.stunTimer = Math.max(target.stunTimer, 2.4);
        target.y = Math.min(target.y, 1.0);
        this.hitstopTimer = Math.max(this.hitstopTimer, 0.045);
        this.pushEvent("wing_cripple", target.x, target.y + 1.2, target.z);
        this.spawnPopup(target.x, target.y + 2.8, target.z, trFmt(this.locale, "popWingCripple"), "#38bdf8");
      }
    }

    // Impact audio, hitstop & floating damage popups
    if (hit.zone === "head" || hit.zone === "heart") {
      this.hitstopTimer = Math.max(this.hitstopTimer, 0.038);
      this.bloomBoost = Math.max(this.bloomBoost, 0.55);
      this.pushEvent("headshot_crit", hit.hitX, hit.hitY, hit.hitZ);
    } else {
      this.pushEvent(isAdsCrit ? "hit_crit" : "hit_enemy", hit.hitX, hit.hitY, hit.hitZ);
    }
    this.spawnImpact(hit.hitX, hit.hitY, hit.hitZ, isWeakPoint || isAdsCrit ? 2.2 : 1.35, spec.colorHex);
    this.addLunarRage(weapon === "revolvers" ? 14 : weapon === "silver_stake" ? 18 : 8);

    if (spec.boomerang) {
      this.spawnPopup(target.x, target.y + 2.4, target.z, trFmt(this.locale, "popReturnHit", { dmg: totalDmg }), "#93c5fd");
    } else if (hit.zone === "heart") {
      this.spawnPopup(target.x, target.y + 2.5, target.z, trFmt(this.locale, "popHeartCrit", { dmg: totalDmg }), "#f43f5e");
    } else if (hit.zone === "head") {
      this.spawnPopup(target.x, target.y + 2.6, target.z, trFmt(this.locale, "popHeadshot", { dmg: totalDmg }), "#fde047");
    } else if (hit.zone === "armor_limb" && weapon !== "tojo_blades") {
      this.spawnPopup(target.x, target.y + 2.0, target.z, trFmt(this.locale, "popArmorGlance", { dmg: totalDmg }), "#94a3b8");
    } else if (weapon === "silver_stake") {
      this.spawnPopup(target.x, target.y + 2.4, target.z, trFmt(this.locale, "popStakePierce", { dmg: totalDmg }), "#e0f2fe");
    } else if (isAdsCrit) {
      this.spawnPopup(target.x, target.y + 2.4, target.z, trFmt(this.locale, "popCrit", { dmg: totalDmg }), "#fde047");
    } else {
      this.spawnPopup(target.x, target.y + 2.2, target.z, String(totalDmg), "#f8fafc");
    }

    if (target.kind === "nitro_barrel") {
      this.detonateNitroBridge(target);
      return;
    }

    if (target.kind === "ballroom_vampire") {
      const g = this.budapestMirror.guests.find((cand) => cand.id === target.id);
      if (g && !g.revealed) {
        g.revealed = true;
        this.budapestMirror.vampiresUnmasked += 1;
        this.pushEvent("vampire_unmasked", target.x, target.y + 1.4, target.z);
        this.spawnPopup(target.x, target.y + 2.6, target.z, trFmt(this.locale, "popUnmasked"), "#f43f5e");
        this.showToast(
          trFmt(this.locale, "toastVampireUnmasked", {
            done: this.budapestMirror.vampiresUnmasked
          })
        );
        if (this.budapestMirror.vampiresUnmasked >= this.budapestMirror.vampiresTotal) {
          this.stage = "act3b_ballroom_breakout";
          this.budapestMirror.stage = "breakout";
        }
      }
    }

    if (target.kind === "supply_crate") {
      target.hp = Math.max(0, target.hp - totalDmg);
      if (target.hp <= 0) this.breakSupplyCrate(target);
      return;
    }

    if (target.kind === "gargoyle_dummy") {
      this.handleGargoyleDummyHit(target, totalDmg);
      return;
    }

    const baseStagger =
      weapon === "silver_stake" ? 48 : weapon === "tojo_blades" ? 28 : weapon === "revolvers" ? 20 : 10;
    this.applyStagger(target, baseStagger * hit.staggerMult);
    this.applyDamageToTarget(target, totalDmg, false);
  }

  private applyDamageToTarget(target: WorldTarget, totalDmg: number, isWerewolfHit: boolean): void {
    if (target.kind === "hyde_boss" && this.stage === "reach_belfry") {
      this.engageHyde();
    }
    if (
      (target.kind === "marishka_boss" || target.kind === "aleera_boss" || target.kind === "verona_boss") &&
      this.zone === "transylvania_hub" &&
      this.stage === "act1_meet_anna"
    ) {
      this.engageVillageBattle();
    }

    target.hp = Math.max(0, target.hp - totalDmg);

    // In Act 1 Village, driving Aleera or Verona below 45 HP forces them to shriek & flee back to Castle Dracula (canon to 2004 film!)
    if (
      this.zone === "transylvania_hub" &&
      (target.kind === "aleera_boss" || target.kind === "verona_boss") &&
      target.hp <= 45
    ) {
      target.alive = false;
      target.visible = false;
      target.hp = 0;
      this.essence += 45;
      this.pushEvent("vampire_screech", target.x, target.y, target.z);
      this.spawnImpact(target.x, target.y + 1.2, target.z, 3.8, 0xf43f5e);
      this.showToast(trFmt(this.locale, "toastBrideRetreat", { name: this.getTargetLabel(target) }));
      return;
    }

    // Marishka mid-fight enrage (<55% HP): rallies her sisters & accelerates swoops!
    if (target.kind === "marishka_boss" && !target.enraged && target.hp > 0 && target.hp <= target.maxHp * 0.55) {
      target.enraged = true;
      this.pushEvent("vampire_screech", target.x, target.y, target.z);
      this.spawnImpact(target.x, target.y, target.z, 4.5, 0xf43f5e);
    }

    // Mr. Hyde enrage & defeat
    if (target.kind === "hyde_boss") {
      if (!target.enraged && target.hp > 0 && target.hp <= target.maxHp * 0.5) {
        target.enraged = true;
        this.pushEvent("hyde_roar", target.x, target.y, target.z);
        this.showToast(trFmt(this.locale, "toastHydeEnraged"));
      }
      if (target.hp <= 0) this.onHydeDefeated(target);
      return;
    }

    // Count Dracula 3-phase boss state transitions!
    if (target.kind === "dracula_boss") {
      if (target.bossPhase === 1 && target.hp <= 500) {
        target.bossPhase = 2;
        target.hp = Math.max(500, target.hp);
        target.aegisActive = true;
        target.aegisVulnerableTimer = 0;
        target.y = 4.6;
        target.enraged = true;
        this.stage = "act5_dracula_phase2";
        this.werewolfUnlocked = true;
        this.lunarRage = 100; // Blood Moon surge enables immediate Silver Moon Werewolf transformation!
        this.pushEvent("vampire_screech", target.x, target.y, target.z);
        this.spawnImpact(target.x, target.y, target.z, 6.5, 0xf43f5e);
        this.openScript("dracula_hellbeast_shift");
        return;
      }

      // Only Werewolf attacks can land the lethal finisher on Hellbeast Dracula!
      if (target.bossPhase === 2 && target.hp <= 0) {
        if (!isWerewolfHit) {
          target.hp = 10;
          target.aegisActive = true;
          this.showToast(trFmt(this.locale, "toastAegisBlocked"));
          return;
        }
        target.alive = false;
        target.visible = false;
        target.bossPhase = 3;
        this.hazardRings = [];
        this.enemyProjectiles = [];
        this.stage = "act5_cure_race";
        this.cureTimer = SPIRE_CURE_DURATION;
        this.cureChime = 1;
        this.pushEvent("vampire_dissolve", target.x, target.y + 1.5, target.z);
        this.pushEvent("hyde_defeated", target.x, target.y, target.z);
        this.pushEvent("clock_chime", 0, 12, -20);
        this.spawnImpact(target.x, target.y + 1.5, target.z, 8.5, 0xe0f2fe);
        this.openScript("dracula_cure_race");
      }
      return;
    }

    if (target.hp > 0) return;

    // Enemy / Coil / Mini-Boss defeat handlers + Silver-Ash Vampire Dissolve VFX!
    target.alive = false;
    target.visible = false;
    this.spawnImpact(target.x, target.y + 1.2, target.z, 3.8, 0xfde047);
    if (
      target.kind === "marishka_boss" ||
      target.kind === "aleera_boss" ||
      target.kind === "verona_boss" ||
      target.kind === "vampire_brood" ||
      target.kind === "ballroom_vampire"
    ) {
      this.pushEvent("vampire_dissolve", target.x, target.y + 1.2, target.z);
    }

    if (target.kind === "marishka_boss") {
      this.hazardRings = [];
      this.enemyProjectiles = [];
      // Canon 2004 film beat: when Marishka falls in the village, surviving Aleera & Verona shriek and retreat to Castle Dracula!
      for (const b of this.targets) {
        if (
          b.zone === "transylvania_hub" &&
          (b.kind === "aleera_boss" || b.kind === "verona_boss") &&
          b.alive
        ) {
          b.alive = false;
          b.visible = false;
          this.spawnImpact(b.x, b.y + 1.2, b.z, 3.5, 0xf43f5e);
        }
      }
      this.essence += 110;
      if (!this.completedActs.includes("act1_village")) this.completedActs.push("act1_village");
      this.claimRelic("valeriousCrestShard");
      this.stage = "act1_depart_windmill";
      this.pushEvent("hyde_defeated", target.x, target.y, target.z);
      this.showToast(trFmt(this.locale, "toastMarishkaDefeated"));
      this.openScript("marishka_defeated");
    } else if (target.kind === "dwergi") {
      this.essence += 18;
    } else if (target.kind === "vampire_brood") {
      this.essence += 15;
    } else if (target.kind === "velkan_boss") {
      this.hazardRings = [];
      if (this.zone === "windmill_lab") {
        this.essence += 45;
      } else if (this.zone === "carriage_crypt") {
        this.essence += 115;
        this.werewolfUnlocked = true;
        this.lunarRage = Math.max(this.lunarRage, 55);
        if (!this.completedActs.includes("act3_carriage")) this.completedActs.push("act3_carriage");
        this.stage = "act3_depart_castle";
        this.pushEvent("hyde_defeated", target.x, target.y, target.z);
        this.showToast(trFmt(this.locale, "toastWerewolfUnlocked"));
        this.openScript("werewolf_bite_twist");
      }
    } else if (target.kind === "lightning_coil") {
      this.essence += 25;
      this.pushEvent("coil_shatter", target.x, target.y, target.z);
      const left = this.targets.filter((t) => t.zone === "castle_gallery" && t.kind === "lightning_coil" && t.alive).length;
      if (left > 0) this.showToast(trFmt(this.locale, "toastCoilDestroyed", { left }));
    } else if (target.kind === "aleera_boss" || target.kind === "verona_boss") {
      this.essence += 55;
      const otherAlive = this.targets.some(
        (t) => t.zone === "castle_gallery" && (t.kind === "aleera_boss" || t.kind === "verona_boss") && t.alive
      );
      if (!otherAlive) {
        this.hazardRings = [];
        this.essence += 75;
        if (!this.completedActs.includes("act4_castle")) this.completedActs.push("act4_castle");
        if (!this.unlockedWeapons.includes("silver_stake")) {
          this.unlockedWeapons.push("silver_stake");
          this.primarySlot = "silver_stake";
          this.activeWeapon = "silver_stake";
        }
        this.stage = "act4_depart_spire";
        this.pushEvent("hyde_defeated", target.x, target.y, target.z);
        this.showToast(trFmt(this.locale, "toastStakeUnlocked"));
        this.openScript("brides_defeated");
      }
    }
  }

  private onHydeDefeated(hyde: WorldTarget): void {
    hyde.alive = false;
    hyde.visible = false;
    this.hazardRings = [];
    this.enemyProjectiles = [];
    this.essence += 90;
    if (!this.completedActs.includes("act0_paris")) this.completedActs.push("act0_paris");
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
