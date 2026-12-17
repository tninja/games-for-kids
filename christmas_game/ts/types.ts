export type HeroId = "john" | "luke";

export type GamePhase = "title" | "prologue" | "explore";

export type ZoneId =
  | "plaza"
  | "jingle_square"
  | "cheese_cabin"
  | "ice_cavern"
  | "santas_workshop"
  | "mt_grinch";

export type QuestId = "jingle_bells" | "tom_jerry" | "pokemon_cavern";

export type OrnamentId = "ornament_bell" | "ornament_ribbon" | "ornament_star";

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
  | "star_pedestal";

export interface InteractiveTarget {
  id: string;
  zone: ZoneId;
  questId: QuestId;
  kind: TargetKind;
  label: string;
  orderIndex?: number;
  isRealStar?: boolean;
  x: number;
  y: number;
  z: number;
  radius: number;
  visible: boolean;
  activated: boolean;
  revealed: boolean;
  pulseTimer: number;
}

export interface SnowballProjectile {
  id: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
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
    | "snowball"
    | "bell"
    | "bell_oops"
    | "collect"
    | "saber_hint"
    | "discover"
    | "lullaby"
    | "quest_complete"
    | "fire_melt";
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
  objectiveBanner: string;
  snowflakesCollected: number;
  snowflakesTotal: number;
  scanPulse: number;
  toolSwing: number;
  saberHintTimer: number;
  aimTargetId: string | null;
  interactPrompt: string | null;
  dialogue: DialogueCard | null;
}
