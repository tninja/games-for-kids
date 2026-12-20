export type GamePhase =
  | "title"
  | "prologue"
  | "explore"
  | "dialogue"
  | "realm_transition"
  | "upgrade_bench"
  | "hospital_finale"
  | "victory_finale";

export type RealmId = "la" | "hell" | "merged";
export type LanguageMode = "en" | "zh";
export type CameraPreset = "close" | "normal" | "wide";
export type RelicId = "sidearm" | "shotgun" | "holy_water" | "dragon_breath";
export type ActId = "act1" | "act2" | "act3" | "act4" | "act5";
export type UpgradeTrack = "firepower" | "truesight" | "soul_shield" | "soul_anchor";

export type Act1Stage =
  | "reach_apartment"
  | "scan_anomalies"
  | "sever_hell_chains"
  | "banish_possessor"
  | "complete";

export interface UpgradeLevels {
  firepower: 1 | 2 | 3;
  truesight: 1 | 2 | 3;
  soul_shield: 1 | 2 | 3;
  soul_anchor: 1 | 2 | 3;
}

export interface SaveDataV1 {
  version: 1;
  currentAct: ActId;
  completedActs: ActId[];
  unlockedRelics: RelicId[];
  banishUnlocked: boolean;
  essence: number;
  upgrades: UpgradeLevels;
  activeRelic: RelicId;
  cameraPreset: CameraPreset;
  language: LanguageMode;
  muted: boolean;
  reducedMotion: boolean;
}

export interface DialogueLine {
  speaker: string;
  text: string;
}

export interface AabbCollider {
  id: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  height: number;
  realmOnly?: RealmId;
}

export interface WaterConduit {
  id: string;
  label: string;
  x: number;
  z: number;
  radius: number;
  zoneId: string;
}

export interface LandmarkDef {
  id: string;
  name: string;
  x: number;
  z: number;
  radius: number;
  color: string;
  signText: string;
  phase1Active: boolean;
}

export interface HellBridgeDef {
  id: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  y: number;
}

export interface WorldTarget {
  id: string;
  kind: "anomaly" | "hell_chain" | "hell_beacon" | "enemy" | "training_dummy";
  label: string;
  realm: RealmId | "both";
  x: number;
  y: number;
  z: number;
  radius: number;
  hp: number;
  maxHp: number;
  visible: boolean;
  destroyed: boolean;
  exposedTimer: number;
  stunTimer: number;
  hitFlash: number;
  disguised: boolean;
  weakPointY: number;
  attackCooldown: number;
  homeX: number;
  homeZ: number;
}

export interface ProjectileEntity {
  id: number;
  fromPlayer: boolean;
  relic: RelicId | "enemy_orb";
  startX: number;
  startY: number;
  startZ: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  ttl: number;
  maxTtl: number;
  damage: number;
  hit: boolean;
}

export interface CombatPopup {
  id: number;
  x: number;
  y: number;
  z: number;
  text: string;
  color: string;
  ttl: number;
  maxTtl: number;
}

export interface ImpactBurst {
  id: number;
  x: number;
  y: number;
  z: number;
  color: number;
  ttl: number;
  maxTtl: number;
  maxRadius: number;
}

export interface ObjectiveWaypoint {
  x: number;
  y: number;
  z: number;
  label: string;
  actionTag: string;
}

export interface CaseStepItem {
  id: string;
  text: string;
  status: "done" | "active" | "pending";
}

export interface SimInput {
  forward?: number;
  strafe?: number;
  turnDelta?: number;
  pitchDelta?: number;
  fire?: boolean;
  ads?: boolean;
  scan?: boolean;
  hint?: boolean;
  interact?: boolean;
  switchRelic?: RelicId | null;
  cycleCamera?: boolean;
}

export interface SimEvent {
  type:
    | "fire_sidearm"
    | "fire_shotgun"
    | "truesight_scan"
    | "hint_pulse"
    | "lightning_thunder"
    | "hit_target"
    | "crit_hit"
    | "destroy_chain"
    | "destroy_beacon"
    | "banish_enemy"
    | "realm_shift_start"
    | "realm_shift_done"
    | "anchor_expired"
    | "player_hit"
    | "player_ward_reset"
    | "upgrade_bought"
    | "act1_complete"
    | "dialogue_open";
  x?: number;
  y?: number;
  z?: number;
  label?: string;
}

export interface InteractableHint {
  id: string;
  kind: "conduit" | "beeman_bench" | "chas_npc" | "angela_npc" | "mirror_shrine";
  label: string;
  x: number;
  z: number;
}

export interface UpgradeTrackSpec {
  id: UpgradeTrack;
  title: string;
  description: string;
  costs: readonly [number, number];
}
