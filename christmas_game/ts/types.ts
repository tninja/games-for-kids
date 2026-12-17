export type HeroId = "john" | "luke";

export type GamePhase =
  | "title"
  | "prologue"
  | "explore"
  | "sleigh_flight"
  | "grinch_showdown"
  | "tree_finale";

export type ZoneId =
  | "plaza"
  | "jingle_square"
  | "cheese_cabin"
  | "ice_cavern"
  | "minecraft_park"
  | "seattle_sonic"
  | "santas_workshop"
  | "mt_grinch";

export type QuestId = "jingle_bells" | "tom_jerry" | "pokemon_cavern";

export type OrnamentId =
  | "ornament_bell"
  | "ornament_ribbon"
  | "ornament_star"
  | "ornament_crystal";

export type SquadMemberId =
  | "rudolph"
  | "hippo"
  | "tom"
  | "jerry"
  | "charmander"
  | "jigglypuff"
  | "mewtwo";

export type QuestAStage = "scan_mounds" | "ring_bells" | "complete";
export type QuestBStage = "scan_porch" | "pop_lever" | "peace_table" | "complete";
export type QuestCStage = "melt_lanterns" | "scan_runes" | "find_star" | "complete";
export type Act4Stage = "locked" | "align_gears" | "pop_latches" | "ready_takeoff" | "complete";

export type LandmarkAccent = "gold" | "red" | "amber" | "cyan" | "candy" | "green";

export interface ColliderCircle {
  id: string;
  x: number;
  z: number;
  radius: number;
}

export interface LandmarkSpec {
  id: ZoneId;
  name: string;
  subtitle: string;
  x: number;
  z: number;
  radius: number;
  beaconColor: number;
  beaconHex: string;
  accent: LandmarkAccent;
  hintText: string;
  greetingSpeaker: string;
  greetingText: string;
  portraitImg?: string;
}

export interface CollectibleSnowflake {
  id: string;
  zone: ZoneId;
  x: number;
  z: number;
  y: number;
  collected: boolean;
  revealed: boolean;
  hiddenUntilScan: boolean;
}

export type TargetKind =
  | "snow_mound"
  | "bell"
  | "porch_track"
  | "trap_lever"
  | "peace_table"
  | "frosted_lantern"
  | "music_rune"
  | "star_pedestal"
  | "toy_gear"
  | "sleigh_latch"
  | "grinch_cloud"
  | "grinch_cannon";

export interface InteractiveTarget {
  id: string;
  zone: ZoneId;
  questId: QuestId | "act4" | "act5";
  kind: TargetKind;
  label: string;
  orderIndex?: number;
  isRealStar?: boolean;
  x: number;
  y: number;
  z: number;
  baseX?: number;
  baseY?: number;
  baseZ?: number;
  radius: number;
  visible: boolean;
  activated: boolean;
  revealed: boolean;
  pulseTimer: number;
}

export type MinecraftMobId =
  | "mc_steve"
  | "mc_creeper"
  | "mc_enderman"
  | "mc_snow_golem"
  | "mc_zombie"
  | "mc_skeleton";

export interface MinecraftMob {
  id: MinecraftMobId;
  name: string;
  homeX: number;
  homeZ: number;
  x: number;
  z: number;
  yaw: number;
  patrolRadius: number;
  speed: number;
  phase: number;
  radius: number;
  hitTimer: number;
  knockVx: number;
  knockVz: number;
  hitCount: number;
  burstColor: number;
  reactionLine: string;
}

export interface DugSnowPile {
  id: number;
  x: number;
  z: number;
  life: number;
  maxLife: number;
}

export interface SonicRing {
  id: string;
  x: number;
  y: number;
  z: number;
  collected: boolean;
  respawnTimer: number;
}

export interface SnowballProjectile {
  id: number;
  kind: "snowball" | "shovel_snow";
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  superCharged: boolean;
}

export interface GrinchTossItem {
  id: number;
  kind: "snowball" | "sock";
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
}

export interface VfxEvent {
  kind: "burst" | "shockwave" | "combo_beam" | "heart_bloom" | "snow_dig";
  x: number;
  y: number;
  z: number;
  color: number;
  scale?: number;
}

export interface PawprintNode {
  x: number;
  z: number;
  angle: number;
  zone: ZoneId;
}

export interface FpsInput {
  forward: number;
  strafe: number;
  turnDelta: number;
  pitchDelta: number;
  action: boolean;
  swapHero: boolean;
  interact: boolean;
  askSaber: boolean;
  comboIndex: 0 | 1 | 2 | 3;
}

export interface DialogueCard {
  speaker: string;
  text: string;
  portrait: string;
  accent: string;
}

export interface SoundCue {
  kind:
    | "step"
    | "swap"
    | "scan"
    | "shovel_dig"
    | "snowball"
    | "bell"
    | "bell_oops"
    | "collect"
    | "saber_hint"
    | "saber_roar"
    | "hippo_boing"
    | "cartoon_zip"
    | "psychic_hum"
    | "discover"
    | "lullaby"
    | "quest_complete"
    | "fire_melt"
    | "sleigh_takeoff"
    | "combo_blast"
    | "grinch_giggle"
    | "minecraft_bonk"
    | "snow_pile_boom"
    | "sonic_ring"
    | "finale_fanfare";
}

export interface CompanionPose {
  x: number;
  z: number;
  yaw: number;
  bobPhase: number;
}

export interface SaveData {
  version: 1;
  activeHero: HeroId;
  discoveredZones: ZoneId[];
  completedQuests: QuestId[];
  ornamentsCollected: OrnamentId[];
  squadUnlocked: SquadMemberId[];
  collectedSnowflakes: string[];
  santaGateUnlocked: boolean;
  act4Stage: Act4Stage;
  finaleUnlocked: boolean;
  soundMuted: boolean;
  speechEnabled: boolean;
}

export interface GameSnapshot {
  phase: GamePhase;
  activeHero: HeroId;
  x: number;
  z: number;
  yaw: number;
  pitch: number;
  currentZone: ZoneId;
  trackedZone: ZoneId;
  discoveredZones: ZoneId[];
  completedQuests: QuestId[];
  ornamentsCollected: OrnamentId[];
  squadUnlocked: SquadMemberId[];
  santaGateUnlocked: boolean;
  questAStage: QuestAStage;
  questBStage: QuestBStage;
  questCStage: QuestCStage;
  act4Stage: Act4Stage;
  sleighFlightProgress: number;
  grinchRound: 1 | 2 | 3;
  grumpyMeter: number;
  comboReadyIndex: 0 | 1 | 2 | 3;
  activeComboShow: 0 | 1 | 2 | 3;
  comboShowTimer: number;
  cannonWrapped: boolean;
  giggleWiggleTimer: number;
  finaleUnlocked: boolean;
  superLauncher: boolean;
  objectiveBanner: string;
  turnPrompt: string | null;
  snowflakesCollected: number;
  snowflakesTotal: number;
  minecraftHits: number;
  mcChallengeActive: boolean;
  mcChallengeTimer: number;
  mcChallengeHits: number;
  mcTrophyUnlocked: boolean;
  sonicRingsCollected: number;
  speedBoostTimer: number;
  snowballToast: string | null;
  scanPulse: number;
  toolSwing: number;
  saberHintTimer: number;
  aimTargetId: string | null;
  interactPrompt: string | null;
  dialogue: DialogueCard | null;
}
