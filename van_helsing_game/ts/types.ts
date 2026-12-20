export type GamePhase =
  | "title"
  | "narration"
  | "explore"
  | "dialogue"
  | "confession"
  | "armory"
  | "victory_finale";

export type ViewMode = "fpv" | "tps";
export type TpsPreset = "close" | "normal" | "wide";
export type MouseSensId = "low" | "med" | "high";
export type MusicVolumeId = "soft" | "normal" | "loud";
export type FormId = "human" | "werewolf";
export type LocaleId = "en" | "zh";

export type WeaponId =
  | "revolvers"
  | "tojo_blades"
  | "gas_crossbow"
  | "sunlight_bomb"
  | "silver_stake";

export type ZoneId =
  | "paris_notre_dame"
  | "vatican_sanctuary"
  | "transylvania_hub"
  | "windmill_lab"
  | "carriage_crypt"
  | "castle_gallery"
  | "dracula_spire";

export type ActId =
  | "act0_paris"
  | "vatican"
  | "act1_village"
  | "act2_windmill"
  | "act3_carriage"
  | "act4_castle"
  | "act5_spire";

export type CampaignStage =
  | "reach_belfry"
  | "defeat_hyde"
  | "vatican_confess"
  | "vatican_mission"
  | "vatican_armory"
  | "vatican_test_dummy"
  | "vatican_depart"
  | "act1_meet_anna"
  | "act1_defeat_marishka"
  | "act1_depart_windmill"
  | "act2_clear_windmill"
  | "act2_wake_monster"
  | "act2_depart_carriage"
  | "act3_defend_carriage"
  | "act3_velkan_ambush"
  | "act3_depart_castle"
  | "act4_destroy_coils"
  | "act4_defeat_brides"
  | "act4_depart_spire"
  | "act5_dracula_phase1"
  | "act5_dracula_phase2"
  | "act5_cure_race"
  | "campaign_complete";

// Alias kept for backwards compatibility with Phase 1 references
export type Phase1Stage = CampaignStage;

export type NarrationId =
  | "nar_act0_paris"
  | "nar_vatican"
  | "nar_act1_transylvania"
  | "nar_act2_windmill"
  | "nar_act3_carriage"
  | "nar_act4_portal"
  | "nar_act5_spire"
  | "nar_epilogue";

export type UpgradeTrack =
  | "silver_firepower"
  | "gadget_recharge"
  | "coat_ward"
  | "lunar_control";

export interface UpgradeLevels {
  silver_firepower: 1 | 2 | 3;
  gadget_recharge: 1 | 2 | 3;
  coat_ward: 1 | 2 | 3;
  lunar_control: 1 | 2 | 3;
}

export interface LocalizedPair {
  en: string;
  zh: string;
}

export interface NarrationBeat {
  id: NarrationId;
  stamp: LocalizedPair;
  title: LocalizedPair;
  lines: LocalizedPair[];
}

export interface DialogueLine {
  speaker: LocalizedPair;
  text: LocalizedPair;
}

export interface WorldCollider {
  id: string;
  zone: ZoneId;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  height: number;
  armoryGate?: boolean;
}

export interface WeaponSpec {
  id: WeaponId;
  phase1Playable: boolean;
  cadence: number;
  range: number;
  damage: [number, number, number];
  adsCritMult: number;
  drumSize: number;
  reloadTime: number;
  projectileSpeed: number;
  boomerang?: boolean;
  aoeRadius?: [number, number, number];
  piercing?: boolean;
  colorHex: number;
}

export interface WeaponRackSpec {
  weaponId: WeaponId;
  x: number;
  z: number;
  facingYaw: number;
}

export interface UpgradeSpec {
  id: UpgradeTrack;
  costs: [number, number];
}

export type TargetKind =
  | "hyde_boss"
  | "belfry_bell"
  | "gargoyle_dummy"
  | "supply_crate"
  | "marishka_boss"
  | "dwergi"
  | "velkan_boss"
  | "vampire_brood"
  | "lightning_coil"
  | "aleera_boss"
  | "verona_boss"
  | "dracula_boss";

export type HydeState =
  | "perched"
  | "stalk"
  | "leap_telegraph"
  | "leap_air"
  | "boulder_hurl"
  | "enraged_charge"
  | "stunned"
  | "orbit_high"
  | "dive_telegraph"
  | "dive_slash"
  | "grounded"
  | "teleport_cast"
  | "hellbeast_hover";

export interface WorldTarget {
  id: string;
  zone: ZoneId;
  kind: TargetKind;
  x: number;
  y: number;
  z: number;
  radius: number;
  hp: number;
  maxHp: number;
  alive: boolean;
  visible: boolean;
  hitFlash: number;
  stunTimer: number;
  burnTimer: number;
  groundedTimer: number;
  cooldown: number;
  stateTimer: number;
  orbitAngle: number;
  baseAltitude: number;
  hydeState: HydeState;
  leapStartX: number;
  leapStartY: number;
  leapStartZ: number;
  leapTargetX: number;
  leapTargetZ: number;
  enraged: boolean;
  bossPhase: 1 | 2 | 3;
  aegisActive: boolean;
  aegisVulnerableTimer: number;
}

export interface AllyState {
  id: "anna" | "carl" | "monster";
  zone: ZoneId;
  x: number;
  y: number;
  z: number;
  yaw: number;
  visible: boolean;
  fireCooldown: number;
}

export interface HazardRing {
  id: number;
  zone: ZoneId;
  x: number;
  z: number;
  radius: number;
  elapsed: number;
  duration: number;
  triggered: boolean;
}

export interface EnemyProjectile {
  id: number;
  zone: ZoneId;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  damage: number;
  colorHex?: number;
}

export interface TracerBolt {
  id: number;
  weapon: WeaponId | "ally_bolt";
  startX: number;
  startY: number;
  startZ: number;
  endX: number;
  endY: number;
  endZ: number;
  age: number;
  duration: number;
  boomerang: boolean;
  colorHex: number;
}

export interface ImpactBurst {
  id: number;
  x: number;
  y: number;
  z: number;
  age: number;
  duration: number;
  maxRadius: number;
  colorHex: number;
}

export interface FloatingPopup {
  id: number;
  x: number;
  y: number;
  z: number;
  text: string;
  color: string;
  age: number;
  duration: number;
}

export interface EdgeWarnings {
  left: number;
  right: number;
  back: number;
  underfoot: number;
}

export interface ObjectiveStep {
  id: string;
  text: string;
  status: "done" | "active" | "pending";
}

export interface ObjectiveWaypoint {
  x: number;
  y: number;
  z: number;
  label: string;
  tag: string;
  colorHex: number;
}

export interface CameraPose {
  posX: number;
  posY: number;
  posZ: number;
  lookX: number;
  lookY: number;
  lookZ: number;
  fov: number;
  viewBlend: number;
  heroVisible: boolean;
  viewmodelVisible: boolean;
  viewmodelAlpha: number;
  distanceFromHero: number;
  clipped: boolean;
}

export interface GrappleAnchor {
  id: string;
  zone: ZoneId;
  x: number;
  y: number;
  z: number;
  landX: number;
  landZ: number;
}

export interface GrappleState {
  active: boolean;
  anchorId: string | null;
  startX: number;
  startY: number;
  startZ: number;
  endX: number;
  endY: number;
  endZ: number;
  hookX: number;
  hookY: number;
  hookZ: number;
  elapsed: number;
  duration: number;
  cooldown: number;
}

export interface SimInput {
  forward?: number;
  strafe?: number;
  turnDelta?: number;
  pitchDelta?: number;
  fire?: boolean;
  ads?: boolean;
  interact?: boolean;
  grapple?: boolean;
  transform?: boolean;
  toggleView?: boolean;
  cyclePreset?: boolean;
  hint?: boolean;
  selectWeapon?: WeaponId | null;
  swapLoadout?: boolean;
}

export type SimEventKind =
  | "fire_revolvers"
  | "fire_tojo"
  | "fire_crossbow"
  | "fire_sunlight"
  | "sunlight_burst"
  | "fire_stake"
  | "reload_crossbow"
  | "ally_shot"
  | "werewolf_transform"
  | "werewolf_claw"
  | "werewolf_pounce"
  | "werewolf_howl"
  | "aegis_block"
  | "aegis_shatter"
  | "vampire_screech"
  | "coil_shatter"
  | "clock_chime"
  | "cure_injected"
  | "hit_enemy"
  | "hit_crit"
  | "crate_break"
  | "grapple_launch"
  | "grapple_land"
  | "thunder_crack"
  | "bell_toll"
  | "hyde_roar"
  | "hyde_slam"
  | "hyde_defeated"
  | "player_hit"
  | "ward_reset"
  | "view_toggle"
  | "narration_chime"
  | "confession_chime"
  | "mission_scroll"
  | "armory_equip"
  | "upgrade_buy"
  | "hint_pulse"
  | "zone_transition";

export interface SimEvent {
  kind: SimEventKind;
  x?: number;
  y?: number;
  z?: number;
}

export interface SaveDataV1 {
  version: 1;
  currentAct: ActId;
  completedActs: ActId[];
  unlockedWeapons: WeaponId[];
  activeWeapon: WeaponId;
  primarySlot: WeaponId;
  secondarySlot: WeaponId;
  werewolfUnlocked: boolean;
  lunarMedallionUnlocked: boolean;
  essence: number;
  upgrades: UpgradeLevels;
  viewMode: ViewMode;
  tpsPreset: TpsPreset;
  mouseSens: MouseSensId;
  locale: LocaleId;
  muted: boolean;
  musicMuted: boolean;
  musicVolume: MusicVolumeId;
  voiceEnabled: boolean;
  reducedMotion: boolean;
  confessed: boolean;
  missionAccepted: boolean;
  dummyTested: boolean;
}
