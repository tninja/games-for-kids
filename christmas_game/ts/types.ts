export type HeroId = "john" | "luke";

export type HeroHatId = "beanie" | "santa" | "pikachu_ears" | "diamond_helmet" | "penguin_scarf";

export type HeroTrailId = "snow" | "gold_stars" | "rainbow" | "sakura";

export type SaberCostumeId = "collar" | "santa_hat" | "reindeer_antlers" | "hero_cape";

export type SaberTrickId = "wave" | "roll" | "roar_magnet";

export type GamePhase =
  | "title"
  | "prologue"
  | "explore"
  | "sleigh_flight"
  | "sleigh_tour"
  | "train_ride"
  | "boat_ride"
  | "ice_slide"
  | "parade"
  | "grinch_showdown"
  | "tree_finale";

export type SkyTheme = "starlight" | "sunny_day" | "rainbow_blizzard";

export type ZoneId =
  | "plaza"
  | "jingle_square"
  | "cheese_cabin"
  | "ice_cavern"
  | "minecraft_park"
  | "seattle_sonic"
  | "foster_city"
  | "church_cupertino"
  | "john_painting_house"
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
  | "invitation"
  | "welcome_bell"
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

export interface SecretLetter {
  id: string;
  title: string;
  message: string;
  zone: ZoneId;
  x: number;
  z: number;
  found: boolean;
}

export interface SonicRing {
  id: string;
  x: number;
  y: number;
  z: number;
  collected: boolean;
  respawnTimer: number;
}

export interface JumpSpring {
  id: string;
  x: number;
  z: number;
  zone: ZoneId;
  bounceTimer: number;
}

export interface SnowmanBuildPad {
  id: string;
  x: number;
  z: number;
  zone: ZoneId;
  stage: 0 | 1 | 2 | 3;
}

export type GiftSurpriseKind =
  | "candy_boost"
  | "giant_fireworks"
  | "rainbow_snow"
  | "giggle_jingle";

export interface GiftBoxItem {
  id: string;
  x: number;
  z: number;
  angle: number;
  width: number;
  height: number;
  color: number;
  surprise: GiftSurpriseKind;
  opened: boolean;
  openAnim: number;
}

export interface RangeTarget {
  id: string;
  baseX: number;
  baseY: number;
  baseZ: number;
  x: number;
  y: number;
  z: number;
  slideAmp: number;
  slideSpeed: number;
  phase: number;
  radius: number;
  spinTimer: number;
}

export interface GingerbreadMan {
  id: string;
  label: string;
  zone: ZoneId;
  x: number;
  z: number;
  found: boolean;
}

export interface FireworkLauncher {
  id: string;
  label: string;
  x: number;
  z: number;
}

export interface SkyLantern {
  id: number;
  x: number;
  y: number;
  z: number;
  vy: number;
  driftAngle: number;
  life: number;
  maxLife: number;
  color: number;
}

export interface SleighChimney {
  id: string;
  label: string;
  x: number;
  z: number;
}

export interface DroppedGift {
  id: number;
  x: number;
  y: number;
  z: number;
  vy: number;
  color: number;
  life: number;
}

export interface SnowFortBlock {
  id: number;
  x: number;
  y: number;
  z: number;
  color: number;
}

export interface SaberCookie {
  id: string;
  label: string;
  x: number;
  z: number;
  collected: boolean;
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
  kind: "burst" | "shockwave" | "combo_beam" | "heart_bloom" | "snow_dig" | "voxel_snow_burst";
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
  emote?: boolean;
  comboIndex: 0 | 1 | 2 | 3;
  // Optional Player 2 controls (used only when 2P Co-op mode is toggled ON)
  p2Forward?: number;
  p2Strafe?: number;
  p2TurnDelta?: number;
  p2Action?: boolean;
}

export interface DialogueCard {
  speaker: string;
  text: string;
  portrait: string;
  accent: string;
}

export interface SoundCue {
  position?: { x: number; y: number; z: number; range: number; important?: boolean; local?: boolean;
    track?: "puppy" | "train" | "sleigh" };
  surface?: "ice" | "wood" | "snow";
  theme?: "john" | "luke" | "brothers";
  kind:
    | "step"
    | "swap"
    | "scan"
    | "shovel_dig"
    | "snowball"
    | "bell"
    | "relay_low"
    | "relay_high"
    | "relay_last"
    | "bell_oops"
    | "collect"
    | "saber_hint"
    | "saber_roar"
    | "puppy_yip"
    | "penguin_honk"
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
    | "train_whistle"
    | "goose_honk"
    | "finale_fanfare";
}

// A frame-local contact from an animated foot, separate from story cues.
export interface MovementCue {
  kind: "step" | "land" | "brake" | "skate" | "slide";
  surface: "snow" | "wood" | "ice" | "stone";
  actor: 0 | 1;
  foot: "left" | "right" | "both";
  strength: number;
  position: NonNullable<SoundCue["position"]>;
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
  foundLetters: string[];
  mcTrophyUnlocked: boolean;
  seattleBestLapTime: number | null;
  snowmenBuilt?: number;
  springBounces?: number;
  coopPlayed?: boolean;
  pikachuEeveeMet?: boolean;
  openedGifts?: string[];
  rangeHits?: number;
  sharpshooterUnlocked?: boolean;
  trainWaved?: boolean;
  skatedOnRink?: boolean;
  foundGingerbread?: string[];
  heroHat?: HeroHatId;
  slidesRidden?: number;
  fosterBridgeRung?: boolean;
  boatRidden?: boolean;
  geeseHonked?: boolean;
  soccerGoalsScored?: number;
  soccerBestMatchGoals?: number;
  safewayCocoaBought?: boolean;
  foosballPlayed?: boolean;
  foosballWon?: boolean;
  churchChimesRung?: boolean;
  churchCandlesLit?: boolean;
  churchChoirSung?: boolean;
  lanternsReleased?: number;
  sleighBestGifts?: number;
  rudolphFedCarrots?: boolean;
  toysWrapped?: number;
  cheeseCatapultLaunched?: boolean;
  cabinMilkSipped?: boolean;
  heroTrail?: HeroTrailId;
  saberFetchesCompleted?: number;
  fortBlocksBuilt?: number;
  saberCostume?: SaberCostumeId;
  saberRidden?: boolean;
  saberTandemRidden?: boolean;
  saberTreatsFed?: number;
  saberTricksPerformed?: number;
  saberHuntBestTime?: number | null;
  saberHuntsWon?: number;
  rhythmBestScore?: number;
  paradesWatched?: number;
  puppyUnlocked?: boolean;
  puppyWiggles?: number;
  johnHouseOpened?: boolean;
  johnHouseClockRung?: boolean;
  johnHouseBakeryOpen?: boolean;
  johnHouseBreadBaked?: number;
  johnHouseMailboxChecked?: boolean;
  johnHouseTrashBounced?: boolean;
  johnHouseRoofClimbed?: boolean;
  johnHouseSnowballsThrown?: number;
  penguinZooVisited?: boolean;
  penguinFishFed?: number;
  penguinSlides?: number;
  penguinTargetsHit?: number;
  worldTourCompleted?: boolean;
  santaGateUnlocked: boolean;
  act4Stage: Act4Stage;
  finaleUnlocked: boolean;
  soundMuted: boolean;
  speechEnabled: boolean;
}

export interface GameSnapshot {
  phase: GamePhase;
  coopMode: boolean;
  photoMode: boolean;
  activeHero: HeroId;
  heroHat: HeroHatId;
  heroTrail: HeroTrailId;
  saberFetchesCompleted: number;
  saberFetchActive: boolean;
  saberCostume: SaberCostumeId;
  saberRideActive: boolean;
  saberRidden: boolean;
  saberTandemRide: boolean;
  saberTandemRidden: boolean;
  saberTreatsFed: number;
  saberTricksPerformed: number;
  saberActiveTrick: SaberTrickId | null;
  saberBubbleText: string | null;
  saberHuntActive: boolean;
  saberHuntTimer: number;
  saberHuntCookiesFound: number;
  saberHuntCookiesTotal: number;
  saberHuntBestTime: number | null;
  saberHuntsWon: number;
  jukeboxOpen: boolean;
  rhythmActive: boolean;
  rhythmBeatIndex: number;
  rhythmTotalBeats: number;
  rhythmCursor: number;
  rhythmScore: number;
  rhythmBestScore: number;
  rhythmFeedback: string | null;
  paradeTimer: number;
  paradeAngle: number;
  paradesWatched: number;
  puppyUnlocked: boolean;
  puppyWiggles: number;
  puppyBubbleText: string | null;
  johnHouseOpened: boolean;
  johnHouseClockRung: boolean;
  johnHouseBakeryOpen: boolean;
  johnHouseBreadBaked: number;
  johnHouseMailboxChecked: boolean;
  johnHouseTrashBounced: boolean;
  johnHouseRoofClimbed: boolean;
  johnHouseSnowballsThrown: number;
  johnOnHouseRoof: boolean;
  penguinZooVisited: boolean;
  penguinFishFed: number;
  penguinSlides: number;
  penguinTargetsHit: number;
  penguinBubbleText: string | null;
  fortBlocksBuilt: number;
  x: number;
  z: number;
  jumpY: number;
  bridgeY: number;
  yaw: number;
  pitch: number;
  p2JumpY: number;
  sleighTourAngle: number;
  snowmenBuilt: number;
  snowmenTotal: number;
  springBounces: number;
  coopPlayed: boolean;
  pikachuEeveeMet: boolean;
  rainbowSnowTimer: number;
  giftsOpened: number;
  giftsTotal: number;
  rangeHits: number;
  sharpshooterUnlocked: boolean;
  trainWaved: boolean;
  isSkating: boolean;
  skatedOnRink: boolean;
  gingerbreadFound: number;
  gingerbreadTotal: number;
  rainbowTreeShow: boolean;
  fireworksLaunched: number;
  slidesRidden: number;
  iceSlideProgress: number;
  fosterBridgeRung: boolean;
  boatRidden: boolean;
  geeseHonked: boolean;
  soccerGoalsScored: number;
  soccerJohnGoals: number;
  soccerLukeGoals: number;
  soccerMatchActive: boolean;
  soccerMatchTimer: number;
  soccerMatchJohnGoals: number;
  soccerMatchLukeGoals: number;
  soccerBestMatchGoals: number;
  safewayCocoaBought: boolean;
  cocoaSteamTimer: number;
  emoteTimer: number;
  foosballOpen: boolean;
  foosballPlayed: boolean;
  foosballWon: boolean;
  churchChimesRung: boolean;
  churchCandlesLit: boolean;
  churchChoirSung: boolean;
  lanternsReleased: number;
  sleighGiftsDelivered: number;
  sleighBestGifts: number;
  rudolphFedCarrots: boolean;
  toysWrapped: number;
  cheeseCatapultLaunched: boolean;
  cabinMilkSipped: boolean;
  villageZonesVisited: number;
  villageZonesTotal: number;
  worldTourCompleted: boolean;
  partyShowerTimer: number;
  partyCount: number;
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
  diamondShovel: boolean;
  goldenCrownUnlocked: boolean;
  secretLettersFound: number;
  secretLettersTotal: number;
  sonicRingsCollected: number;
  speedBoostTimer: number;
  seattleLapActive: boolean;
  seattleLapTime: number;
  seattleLapRings: number;
  seattleBestLapTime: number | null;
  seattleFireworksTimer: number;
  snowballToast: string | null;
  scanPulse: number;
  toolSwing: number;
  saberHintTimer: number;
  aimTargetId: string | null;
  interactPrompt: string | null;
  dialogue: DialogueCard | null;
}
