import { CUE_LEAD, FINALE_LENGTH } from "./symphony";
import { COMBO_LABELS, QUEST_META, STORY_CARDS } from "./story";
import type {
  Act4Stage,
  CollectibleSnowflake,
  CompanionPose,
  DialogueCard,
  DroppedGift,
  DugSnowPile,
  FpsInput,
  GamePhase,
  GameSnapshot,
  GiftBoxItem,
  GingerbreadMan,
  GrinchTossItem,
  HeroHatId,
  HeroId,
  HeroTrailId,
  InteractiveTarget,
  JumpSpring,
  MinecraftMob,
  OrnamentId,
  PawprintNode,
  QuestAStage,
  QuestBStage,
  QuestCStage,
  QuestId,
  RangeTarget,
  SaberCookie,
  SaberCostumeId,
  SaberTrickId,
  SaveData,
  SecretLetter,
  SkyLantern,
  SnowFortBlock,
  SnowballProjectile,
  SnowmanBuildPad,
  SonicRing,
  SoundCue,
  SquadMemberId,
  VfxEvent,
  ZoneId
} from "./types";
import {
  AIM_ASSIST_CONE,
  CABIN_CATAPULT_X,
  CABIN_CATAPULT_Z,
  CABIN_MILK_X,
  CABIN_MILK_Z,
  CHURCH_BELL_X,
  CHURCH_BELL_Z,
  CHURCH_CANDLE_X,
  CHURCH_CANDLE_Z,
  CHURCH_CHOIR_X,
  CHURCH_CHOIR_Z,
  CHURCH_FOOSBALL_X,
  CHURCH_FOOSBALL_Z,
  CHURCH_X,
  CHURCH_Z,
  COLLIDERS,
  EXPLORABLE_VILLAGE_ZONES,
  EYE_HEIGHT,
  FIREWORK_LAUNCHERS,
  FOSTER_CITY_X,
  FOSTER_CITY_Z,
  FOSTER_DOCK_X,
  FOSTER_DOCK_Z,
  FOSTER_PARK_X,
  FOSTER_PARK_Z,
  FOSTER_SAFEWAY_X,
  FOSTER_SAFEWAY_Z,
  FOSTER_SCOREBOARD_X,
  FOSTER_SCOREBOARD_Z,
  FOSTER_SOCCER_X,
  FOSTER_SOCCER_Z,
  GRINCH_ARENA_CENTER_X,
  GRINCH_ARENA_CENTER_Z,
  GRINCH_ARENA_RADIUS,
  ICE_RINK_RADIUS,
  ICE_RINK_X,
  ICE_RINK_Z,
  ICE_SLIDE_BOT_Z,
  ICE_SLIDE_TOP_Y,
  ICE_SLIDE_TOP_Z,
  ICE_SLIDE_X,
  JOHN_HOUSE_BAKERY_X,
  JOHN_HOUSE_BAKERY_Z,
  JOHN_HOUSE_CLOCK_X,
  JOHN_HOUSE_CLOCK_Z,
  JOHN_HOUSE_LADDER_X,
  JOHN_HOUSE_LADDER_Z,
  JOHN_HOUSE_MAILBOX_X,
  JOHN_HOUSE_MAILBOX_Z,
  JOHN_HOUSE_ROOF_Y,
  JOHN_HOUSE_TRASH_X,
  JOHN_HOUSE_TRASH_Z,
  JOHN_HOUSE_X,
  JOHN_HOUSE_Z,
  JUKEBOX_X,
  JUKEBOX_Z,
  LANDMARKS,
  LANDMARK_BY_ID,
  LANTERN_STANDS,
  MAX_PITCH,
  MIN_PITCH,
  PENGUIN_FISH_X,
  PENGUIN_FISH_Z,
  PENGUIN_SLIDE_X,
  PENGUIN_SLIDE_Z,
  PENGUIN_ZOO_TARGETS,
  PENGUIN_ZOO_X,
  PENGUIN_ZOO_Z,
  PLAYER_RADIUS,
  POLAR_TRAIN_RADIUS,
  PUPPY_BOX_X,
  PUPPY_BOX_Z,
  RUDOLPH_CARROT_X,
  RUDOLPH_CARROT_Z,
  SANTA_WRAPPER_X,
  SANTA_WRAPPER_Z,
  SLEIGH_CHIMNEYS,
  SNOW_FORT_RADIUS,
  SNOW_FORT_X,
  SNOW_FORT_Z,
  VILLAGE_RADIUS,
  buildPawprintTrail,
  createInitialGiftBoxes,
  createInitialGingerbreadMen,
  createInitialJumpSprings,
  createInitialMinecraftMobs,
  createInitialRangeTargets,
  createInitialSecretLetters,
  createInitialSnowflakes,
  createInitialSnowmanPads,
  createInitialSonicRings,
  createInitialTargets,
  getFosterCityBridgeY,
  getJohnHouseRoofY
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

export const HERO_HATS: Record<HeroHatId, { label: string; displayName: string }> = {
  beanie: { label: "Hat: Beanie", displayName: "Cozy Winter Beanie" },
  santa: { label: "Hat: Santa", displayName: "Jolly Santa Hat" },
  pikachu_ears: { label: "Hat: Pikachu", displayName: "Pikachu Ears Hood" },
  diamond_helmet: { label: "Hat: Diamond", displayName: "Enchanted Minecraft Diamond Helmet" },
  penguin_scarf: { label: "Hat: Penguin", displayName: "Luke's Pink-Scarf Penguin Earmuffs" }
};

export const HERO_TRAILS: Record<HeroTrailId, { label: string; displayName: string }> = {
  snow: { label: "Trail: Snow", displayName: "Classic Snowy Boots" },
  gold_stars: { label: "Trail: Gold", displayName: "Golden Starlight Trail" },
  rainbow: { label: "Trail: Rainbow", displayName: "Rainbow Snowflake Trail" },
  sakura: { label: "Trail: Sakura", displayName: "Pink Winter Sakura Petals" }
};

export const SABER_COSTUMES: Record<SaberCostumeId, { label: string; displayName: string }> = {
  collar: { label: "Saber: Collar", displayName: "Real-Photo Golden Collar" },
  santa_hat: { label: "Saber: Santa", displayName: "Jolly Saber Santa Hat" },
  reindeer_antlers: { label: "Saber: Antlers", displayName: "Festive Reindeer Antlers" },
  hero_cape: { label: "Saber: Cape", displayName: "Christmas Hero Cape" }
};

export function normalizeAngle(angle: number): number {
  let a = angle;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

export class ChristmasFpsSimulation {
  phase: GamePhase = "title";
  coopMode = false;
  photoMode = false;
  activeHero: HeroId = "john";
  heroHat: HeroHatId = "beanie";
  heroTrail: HeroTrailId = "snow";
  saberFetchPhase: "idle" | "chasing" | "returning" = "idle";
  saberBallX = 0;
  saberBallY = 0;
  saberBallZ = 0;
  saberBallVx = 0;
  saberBallVy = 0;
  saberBallVz = 0;
  saberTrickTimer = 0;
  saberPetTimer = 0;
  saberFetchesCompleted = 0;
  saberPetsCount = 0;
  saberCostume: SaberCostumeId = "collar";
  saberRideActive = false;
  saberRidden = false;
  saberTandemRidden = false;
  saberRideScale = 1.0;
  saberTreatsFed = 0;
  saberTreatTimer = 0;
  saberTricksPerformed = 0;
  saberActiveTrick: SaberTrickId | null = null;
  saberActiveTrickTimer = 0;
  saberTrickCycleIdx = 0;
  saberRoarTimer = 0;
  saberBubbleText: string | null = null;
  saberBubbleTimer = 0;
  saberCookies: SaberCookie[] = [
    { id: "cookie_1", label: "West Plaza Star", x: -13.5, z: 7.5, collected: false },
    { id: "cookie_2", label: "Snow Fort Ginger", x: -17.0, z: -6.5, collected: false },
    { id: "cookie_3", label: "North Candy Arch", x: 0.5, z: -16.0, collected: false },
    { id: "cookie_4", label: "Ice Rink Cocoa", x: 14.5, z: -8.5, collected: false },
    { id: "cookie_5", label: "Clock Tower Gold", x: 12.5, z: 9.5, collected: false }
  ];
  saberHuntActive = false;
  saberHuntTimer = 0;
  saberHuntBestTime: number | null = null;
  saberHuntsWon = 0;
  saberHuntFireworksTimer = 0;
  saberNearestCookieX = -13.5;
  saberNearestCookieZ = 7.5;
  jukeboxOpen = false;
  rhythmActive = false;
  rhythmBeatIndex = 0;
  rhythmTotalBeats = 8;
  rhythmCursor = 0;
  rhythmScore = 0;
  rhythmBestScore = 0;
  rhythmFeedback: string | null = null;
  rhythmFireworksTimer = 0;
  paradeTimer = 0;
  paradeAngle = 0;
  paradesWatched = 0;
  puppyUnlocked = false;
  puppyBoxOpenAnim = 0;
  puppyWiggles = 0;
  puppyWiggleTimer = 0;
  puppyCheerTimer = 0;
  puppyBubbleText: string | null = null;
  puppyBubbleTimer = 0;
  johnHouseOpened = false;
  johnHouseFlapAngle = 0;
  johnHouseClockRung = false;
  johnHouseClockTimer = 0;
  johnHouseBakeryOpen = false;
  johnHouseBreadBaked = 0;
  johnHouseOvenSteamTimer = 0;
  johnHouseMailboxChecked = false;
  johnHouseMailboxTimer = 0;
  johnHouseTrashBounced = false;
  johnHouseTrashTimer = 0;
  johnHouseRoofClimbed = false;
  johnHouseSnowballsThrown = 0;
  johnOnHouseRoof = false;
  penguinZooVisited = false;
  penguinFishFed = 0;
  penguinSlides = 0;
  penguinSlideTimer = 0;
  penguinCheerTimer = 0;
  penguinTargetsHit = 0;
  penguinTargetSpinTimers: number[] = [0, 0, 0];
  penguinBubbleText: string | null = null;
  penguinBubbleTimer = 0;
  snowFortBlocks: SnowFortBlock[] = [];
  fortBlocksBuilt = 0;
  x = 0;
  z = 11.5;
  jumpY = 0;
  bridgeY = 0;
  jumpVy = 0;
  yaw = DEFAULT_YAW;
  pitch = 0.04;
  walkBob = 0;
  elapsed = 0;

  // Player 2 (Luke) state used when 2P Co-op mode is toggled ON
  p2JumpY = 0;
  p2JumpVy = 0;
  p2ToolSwing = 0;
  p2ActionCooldown = 0;
  p2AimTargetId: string | null = null;
  p2Moving = false;
  sleighTourAngle = 0;
  springBounces = 0;
  coopPlayed = false;
  pikachuEeveeMet = false;
  japanBuddyCheerTimer = 0;
  rainbowSnowTimer = 0;
  trainAngle = 0.4;
  trainWaved = false;
  rangeHits = 0;
  sharpshooterUnlocked = false;
  rangeFireworksTimer = 0;
  isSkating = false;
  skatedOnRink = false;
  skateVx = 0;
  skateVz = 0;
  rainbowTreeShow = false;
  fireworksLaunched = 0;
  manualFireworksTimer = 0;
  manualFireworkX = 0;
  manualFireworkZ = 0;
  slidesRidden = 0;
  iceSlideProgress = 0;
  fosterBridgeRung = false;
  fosterFireworksTimer = 0;
  boatAngle = 2.4;
  boatRidden = false;
  geeseHonked = false;
  geeseHonkTimer = 0;
  soccerBallX = FOSTER_SOCCER_X;
  soccerBallZ = FOSTER_SOCCER_Z;
  soccerBallVx = 0;
  soccerBallVz = 0;
  soccerGoalsScored = 0;
  soccerJohnGoals = 0;
  soccerLukeGoals = 0;
  soccerMatchActive = false;
  soccerMatchTimer = 0;
  soccerMatchJohnGoals = 0;
  soccerMatchLukeGoals = 0;
  soccerBestMatchGoals = 0;
  soccerWinFireworksTimer = 0;
  safewayCocoaBought = false;
  cocoaSteamTimer = 0;
  emoteTimer = 0;
  foosballOpen = false;
  foosballPlayed = false;
  foosballWon = false;
  foosballWinFireworksTimer = 0;
  churchChimesRung = false;
  churchChimesTimer = 0;
  churchCandlesLit = false;
  churchChoirSung = false;
  churchChoirSingTimer = 0;
  lanternsReleased = 0;
  skyLanterns: SkyLantern[] = [];
  sleighGiftsDelivered = 0;
  sleighBestGifts = 0;
  droppedGifts: DroppedGift[] = [];
  rudolphFedCarrots = false;
  rudolphCarrotCheerTimer = 0;
  toysWrapped = 0;
  santaWrapAnimTimer = 0;
  cheeseCatapultLaunched = false;
  cheeseCatapultTimer = 0;
  cabinMilkSipped = false;
  worldTourCompleted = false;
  worldTourFireworksTimer = 0;
  partyShowerTimer = 0;
  partyCount = 0;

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
  milkServed = false;
  cheeseServed = false;
  celebrationTime = 0;
  assistLuke = false;

  countDone(kind: InteractiveTarget["kind"]): number {
    let count = 0;
    for (const t of this.targets) if (t.kind === kind && t.activated) count++;
    return count;
  }

  private revealTarget(id: string): void {
    const t = this.targets.find(item => item.id === id);
    if (!t || t.visible) return;
    t.visible = t.revealed = true;
    t.pulseTimer = 2;
    this.pushVfx({ kind: "burst", x: t.x, y: t.y, z: t.z, color: 0xffdc65, scale: 2 });
  }

  get invitationStage(): "clouds" | "letter" | "bell" | "done" {
    if (this.grinchRound !== 3 || this.countDone("grinch_cloud") !== 4) return "clouds";
    if (!this.countDone("invitation")) return "letter";
    return this.countDone("welcome_bell") ? "done" : "bell";
  }
  realStarRevealed = false;
  superLauncher = false;
  finaleUnlocked = false;
  finaleSeconds = -CUE_LEAD;

  get showingKeepsake(): boolean {
    return this.phase === "tree_finale" && this.finaleSeconds >= FINALE_LENGTH;
  }

  replayFinale(): void {
    if (!this.showingKeepsake) return;
    this.finaleSeconds = 0;
  }

  skipFinale(): void {
    if (this.phase === "tree_finale") this.finaleSeconds = FINALE_LENGTH;
  }

  // Sleigh flight & Act 5 Grinch Cheer Showdown state
  sleighFlightProgress = 0;
  grinchRound: 1 | 2 | 3 = 1;
  grumpyMeter = 100;
  comboReadyIndex: 0 | 1 | 2 | 3 = 0;
  activeComboShow: 0 | 1 | 2 | 3 = 0;
  comboShowTimer = 0;
  cannonWrapped = false;
  giggleWiggleTimer = 0;
  grinchTossTimer = 2.4;

  snowflakes: CollectibleSnowflake[] = createInitialSnowflakes();
  secretLetters: SecretLetter[] = createInitialSecretLetters();
  targets: InteractiveTarget[] = createInitialTargets();
  minecraftMobs: MinecraftMob[] = createInitialMinecraftMobs();
  dugSnowPiles: DugSnowPile[] = [];
  sonicRings: SonicRing[] = createInitialSonicRings();
  jumpSprings: JumpSpring[] = createInitialJumpSprings();
  snowmanPads: SnowmanBuildPad[] = createInitialSnowmanPads();
  giftBoxes: GiftBoxItem[] = createInitialGiftBoxes();
  rangeTargets: RangeTarget[] = createInitialRangeTargets();
  gingerbreadMen: GingerbreadMan[] = createInitialGingerbreadMen();
  minecraftHits = 0;
  mcChallengeActive = false;
  mcChallengeTimer = 0;
  mcChallengeHits = 0;
  mcTrophyUnlocked = false;
  diamondShovel = false;
  goldenCrownUnlocked = false;
  sonicRingsCollected = 0;
  speedBoostTimer = 0;
  seattleLapActive = false;
  seattleLapTime = 0;
  seattleLapRings = 0;
  seattleBestLapTime: number | null = null;
  seattleFireworksTimer = 0;
  snowballToast: string | null = null;
  snowballToastTimer = 0;
  snowballs: SnowballProjectile[] = [];
  grinchTosses: GrinchTossItem[] = [];
  pawprints: PawprintNode[] = buildPawprintTrail("jingle_square");

  saberPose: CompanionPose = { x: -2.0, z: 10.2, yaw: 0, bobPhase: 0 };
  puppyPose: CompanionPose = { x: PUPPY_BOX_X, z: PUPPY_BOX_Z, yaw: 0, bobPhase: 0.6 };
  brotherPose: CompanionPose = { x: 2.2, z: 10.6, yaw: 0, bobPhase: 1.2 };

  scanPulse = 0;
  toolSwing = 0;
  actionCooldown = 0;
  saberHintTimer = 0;
  private pawStepTimer = 0;

  aimTargetId: string | null = null;
  nearbyLandmarkId: ZoneId | null = null;
  interactPrompt: string | null = null;
  dialogue: DialogueCard | null = null;
  saveDirty = false;

  private nextProjectileId = 1;
  private soundQueue: SoundCue[] = [];
  private vfxQueue: VfxEvent[] = [];
  private prevAction = false;
  private prevP2Action = false;
  private prevSwap = false;
  private prevInteract = false;
  private prevSaber = false;
  private prevEmote = false;
  private lastSoccerKicker: HeroId = "john";
  private cocoaSteamVfxTimer = 0;
  private partySnowTimer = 0;
  private trailVfxTimer = 0;
  private saberRidePawTimer = 0;
  private saberScentPulseTimer = 0;
  private tourSparkleTimer = 0;
  private skateSparkTimer = 0;
  private slideSprayTimer = 0;
  private boatWakeTimer = 0;

  startPrologue(): void {
    this.phase = "prologue";
    this.dialogue = STORY_CARDS.prologue;
    this.pushSound("saber_roar");
  }

  enterVillage(): void {
    this.phase = "explore";
    this.x = 0;
    this.z = 11.5;
    this.yaw = DEFAULT_YAW;
    this.pitch = 0.04;
    this.currentZone = "plaza";
    if (this.coopMode) this.placeLukeBesideJohn();
    this.setTrackedZone(this.pickRecommendedZone());
    this.dialogue = STORY_CARDS.village_welcome;
    this.saberHintTimer = 6;
    this.pushSound("discover");
  }

  visitMinecraftPark(): void {
    this.phase = "explore";
    this.x = -11.5;
    this.z = 10.0;
    this.yaw = -Math.PI / 2; // Facing straight West into Minecraft Snowball Park!
    this.pitch = 0.04;
    this.currentZone = "minecraft_park";
    this.discoveredZones.add("minecraft_park");
    this.checkWorldTourCompletion();
    if (!this.coopMode && this.activeHero !== "luke") {
      this.activeHero = "luke";
    }
    const spec = LANDMARK_BY_ID.minecraft_park;
    this.dialogue = {
      speaker: spec.greetingSpeaker,
      text: spec.greetingText,
      portrait: spec.portraitImg ?? "img/saber_closeup.jpg",
      accent: spec.beaconHex
    };
    this.pushSound("minecraft_bonk");
  }

  visitSeattleSonic(): void {
    this.phase = "explore";
    this.x = 0;
    this.z = 29.5;
    this.yaw = Math.PI; // Facing straight South toward the Seattle Space Needle & Sonic Plaza!
    this.pitch = 0.06;
    this.currentZone = "seattle_sonic";
    this.discoveredZones.add("seattle_sonic");
    this.checkWorldTourCompletion();
    const spec = LANDMARK_BY_ID.seattle_sonic;
    this.dialogue = {
      speaker: spec.greetingSpeaker,
      text: spec.greetingText,
      portrait: spec.portraitImg ?? "img/saber_side.jpg",
      accent: spec.beaconHex
    };
    this.pushSound("sonic_ring");
  }

  visitPokemonJapan(): void {
    this.phase = "explore";
    // Stand right before the Vermilion Torii Gate looking Southeast toward Mt. Fuji, Pagoda, Pikachu & Eevee!
    this.x = 16.8;
    this.z = 22.3;
    this.jumpY = 0;
    this.jumpVy = 0;
    this.yaw = Math.PI * 0.75;
    this.pitch = 0.05;
    this.currentZone = "ice_cavern";
    this.discoveredZones.add("ice_cavern");
    this.checkWorldTourCompletion();
    const spec = LANDMARK_BY_ID.ice_cavern;
    this.dialogue = {
      speaker: "Pikachu & Charmander",
      text: "Pika-pika! Welcome to snowy Mt. Fuji & Pokemon Japan Sanctuary! Walk through the red Torii gate to meet Eevee, Charmander, Jigglypuff & Mewtwo!",
      portrait: spec.portraitImg ?? "img/saber_side.jpg",
      accent: "#ff9ed2"
    };
    this.japanBuddyCheerTimer = 2.8;
    this.pushSound("bell");
  }

  visitIceRink(): void {
    this.phase = "explore";
    this.johnOnHouseRoof = false;
    this.penguinZooVisited = true;
    this.saveDirty = true;
    this.x = ICE_RINK_X;
    this.z = ICE_RINK_Z - 4.8;
    this.jumpY = 0;
    this.jumpVy = 0;
    this.bridgeY = 0;
    this.yaw = Math.PI; // Facing South right across the gleaming Starlight Ice Rink & Luke's Penguin Zoo!
    this.pitch = 0.04;
    this.currentZone = "plaza";
    this.setPenguinBubble("Noot-noot! Hi Luke!", 3.2);
    this.dialogue = {
      speaker: "Luke's Pink-Scarf Penguin",
      text: "Noot-noot! Welcome to Luke's Penguin Zoo & Starlight Ice Rink! Feed all 7 penguins frosty fish, belly-slide on the ice, or cheer with John's snowballs!",
      portrait: "img/luke_penguin.jpg",
      accent: "#f472b6"
    };
    this.pushSound("penguin_honk");
  }

  visitPenguinZoo(): void {
    this.visitIceRink();
  }

  setPenguinBubble(text: string, duration = 2.8): void {
    this.penguinBubbleText = text;
    this.penguinBubbleTimer = duration;
  }

  feedLukePenguins(): boolean {
    this.penguinZooVisited = true;
    this.penguinCheerTimer = 3.6;
    this.pushSound("penguin_honk");
    this.pushSound("collect");
    this.pushVfx({
      kind: "heart_bloom",
      x: PENGUIN_ZOO_X,
      y: 2.2,
      z: PENGUIN_ZOO_Z,
      color: 0xf472b6,
      scale: 6.5
    });
    if (this.activeHero !== "luke" && !this.coopMode) {
      this.saveDirty = true;
      this.setPenguinBubble("Yum! Swap to Luke!", 2.8);
      this.snowballToast =
        "Fish tossed to the 7 penguins! Swap to Luke (C) for a synchronized Penguin Ice-Spin!";
      this.snowballToastTimer = 3.2;
      return false;
    }
    this.penguinFishFed += 1;
    this.emoteTimer = Math.max(this.emoteTimer, 2.4);
    this.speedBoostTimer = Math.max(this.speedBoostTimer, 6.0);
    this.saveDirty = true;
    this.setPenguinBubble("Noot-noot! Hi Luke!", 3.5);
    this.pushSound("bell");
    this.pushVfx({
      kind: "shockwave",
      x: PENGUIN_ZOO_X,
      y: 0.4,
      z: PENGUIN_ZOO_Z,
      color: 0x2dd4bf,
      scale: 8.5
    });
    this.snowballToast = `NOOT-NOOT! Luke fed all 7 Zoo Penguins (Treat #${this.penguinFishFed})! Synchronized Ice Spin!`;
    this.snowballToastTimer = 3.8;
    return true;
  }

  triggerPenguinBellySlide(): void {
    this.penguinZooVisited = true;
    this.penguinSlides += 1;
    this.penguinSlideTimer = 3.2;
    this.penguinCheerTimer = Math.max(this.penguinCheerTimer, 2.8);
    this.speedBoostTimer = Math.max(this.speedBoostTimer, 4.0);
    this.saveDirty = true;
    this.setPenguinBubble("WHOOSH! Belly-slide!", 3.0);
    this.pushSound("penguin_honk");
    this.pushSound("cartoon_zip");
    this.pushVfx({
      kind: "voxel_snow_burst",
      x: PENGUIN_ZOO_X,
      y: 0.9,
      z: PENGUIN_ZOO_Z,
      color: 0x2dd4bf,
      scale: 4.0
    });
    this.snowballToast = `WHEEE! Penguin Belly-Slide Dash #${this.penguinSlides} across Starlight Ice Rink!`;
    this.snowballToastTimer = 3.2;
  }

  hitPenguinZooTarget(idx: number): void {
    if (idx < 0 || idx >= this.penguinTargetSpinTimers.length) return;
    this.penguinZooVisited = true;
    this.penguinTargetSpinTimers[idx] = 1.6;
    this.penguinTargetsHit += 1;
    this.penguinCheerTimer = Math.max(this.penguinCheerTimer, 3.5);
    this.saveDirty = true;
    this.setPenguinBubble("All 7 Penguins Cheer!", 3.0);
    this.pushSound("penguin_honk");
    this.pushSound("bell");
    const tgt = PENGUIN_ZOO_TARGETS[idx];
    this.pushVfx({ kind: "burst", x: tgt.x, y: tgt.y, z: tgt.z, color: 0xf472b6, scale: 3.8 });
    this.pushVfx({ kind: "shockwave", x: PENGUIN_ZOO_X, y: 0.5, z: PENGUIN_ZOO_Z, color: 0x2dd4bf, scale: 7.5 });
    this.snowballToast = `CHEER POP #${this.penguinTargetsHit}! All 7 Penguins hop & flap for John & Luke!`;
    this.snowballToastTimer = 3.0;
  }

  visitFosterCity(): void {
    this.phase = "explore";
    // Stand right at the scenic west approach of the Foster City Arched Lagoon Bridge facing East!
    this.x = FOSTER_CITY_X - 13.8;
    this.z = FOSTER_CITY_Z;
    this.jumpY = 0;
    this.jumpVy = 0;
    this.bridgeY = getFosterCityBridgeY(this.x, this.z);
    this.yaw = Math.PI / 2;
    this.pitch = 0.04;
    this.currentZone = "foster_city";
    this.discoveredZones.add("foster_city");
    this.checkWorldTourCompletion();
    const spec = LANDMARK_BY_ID.foster_city;
    this.dialogue = {
      speaker: spec.greetingSpeaker,
      text: spec.greetingText,
      portrait: spec.portraitImg ?? "img/saber_side.jpg",
      accent: spec.beaconHex
    };
    this.pushSound("bell");
  }

  visitChurchCupertino(): void {
    this.phase = "explore";
    this.foosballOpen = false;
    this.johnOnHouseRoof = false;
    // Stand in the welcoming northeast courtyard facing Southwest toward the Church Sanctuary & Fellowship Foosball Table!
    this.x = -30.5;
    this.z = 26.8;
    this.jumpY = 0;
    this.jumpVy = 0;
    this.bridgeY = 0;
    this.yaw = -Math.PI * 0.76;
    this.pitch = 0.05;
    this.currentZone = "church_cupertino";
    this.discoveredZones.add("church_cupertino");
    this.checkWorldTourCompletion();
    const spec = LANDMARK_BY_ID.church_cupertino;
    this.dialogue = {
      speaker: spec.greetingSpeaker,
      text: spec.greetingText,
      portrait: spec.portraitImg ?? "img/christmas_tree.jpg",
      accent: spec.beaconHex
    };
    this.pushSound("bell");
  }

  visitJohnPaintingHouse(): void {
    this.phase = "explore";
    this.foosballOpen = false;
    this.jukeboxOpen = false;
    this.johnOnHouseRoof = false;
    this.x = JOHN_HOUSE_X;
    this.z = JOHN_HOUSE_Z + 8.8;
    this.jumpY = 0;
    this.jumpVy = 0;
    this.bridgeY = 0;
    this.yaw = 0; // Facing North straight at John's Painted Pop-Up House #2026!
    this.pitch = 0.06;
    this.currentZone = "john_painting_house";
    this.discoveredZones.add("john_painting_house");
    this.saveDirty = true;
    this.checkWorldTourCompletion();
    const spec = LANDMARK_BY_ID.john_painting_house;
    this.dialogue = {
      speaker: spec.greetingSpeaker,
      text: spec.greetingText,
      portrait: spec.portraitImg ?? "img/john_house_front.jpg",
      accent: spec.beaconHex
    };
    this.pushSound("bell");
  }

  toggleJohnHouseFlap(): boolean {
    this.johnHouseOpened = !this.johnHouseOpened;
    this.discoveredZones.add("john_painting_house");
    this.saveDirty = true;
    this.checkWorldTourCompletion();
    if (this.johnHouseOpened) {
      this.johnHouseClockRung = true;
      this.johnHouseClockTimer = 3.2;
      this.pushSound("discover");
      this.pushSound("bell");
      this.pushVfx({
        kind: "shockwave",
        x: JOHN_HOUSE_X,
        y: 1.2,
        z: JOHN_HOUSE_Z + 2.0,
        color: 0xfb923c,
        scale: 6.5
      });
      this.snowballToast =
        "POP-UP HOUSE OPENED!! Secret sunset alley, snowman & bakery revealed inside John's painting!";
      this.snowballToastTimer = 3.8;
      if (this.puppyUnlocked) this.setPuppyBubble("Ooh! Secret yard!", 2.8);
    } else {
      this.pushSound("swap");
      this.snowballToast = "Closed the front flap of John's Painted Pop-Up House #2026!";
      this.snowballToastTimer = 2.4;
    }
    return this.johnHouseOpened;
  }

  ringJohnHouseClock(): void {
    this.johnHouseClockRung = true;
    this.johnHouseClockTimer = 3.2;
    this.discoveredZones.add("john_painting_house");
    this.saveDirty = true;
    this.pushSound("bell");
    this.pushSound("collect");
    this.pushVfx({
      kind: "heart_bloom",
      x: JOHN_HOUSE_X,
      y: 7.4,
      z: JOHN_HOUSE_Z + 2.6,
      color: 0xffd76a,
      scale: 5.5
    });
    this.snowballToast = "DING-DONG! The red Clock Tower atop John's Painting House chimes joyfully!";
    this.snowballToastTimer = 3.0;
  }

  checkJohnHouseMailbox(): void {
    this.johnHouseMailboxChecked = true;
    this.johnHouseMailboxTimer = 2.2;
    this.discoveredZones.add("john_painting_house");
    this.saveDirty = true;
    this.pushSound("collect");
    this.pushSound("bell");
    this.pushVfx({
      kind: "burst",
      x: JOHN_HOUSE_MAILBOX_X,
      y: 1.4,
      z: JOHN_HOUSE_MAILBOX_Z,
      color: 0xfbbf24,
      scale: 3.0
    });
    this.dialogue = {
      speaker: "Mailbox #2026 Postcard",
      text: "From John's Painted House: Merry Christmas 2026! John can jump on the roof to toss snowballs, and Luke can open the secret bakery to bake warm bread!",
      portrait: "img/john_house_hinge.jpg",
      accent: "#f97316"
    };
  }

  bounceJohnHouseTrash(): void {
    this.johnHouseTrashBounced = true;
    this.johnHouseTrashTimer = 1.6;
    this.discoveredZones.add("john_painting_house");
    this.saveDirty = true;
    this.pushSound("hippo_boing");
    this.pushVfx({
      kind: "voxel_snow_burst",
      x: JOHN_HOUSE_TRASH_X,
      y: 1.2,
      z: JOHN_HOUSE_TRASH_Z,
      color: 0xe2e8f0,
      scale: 3.4
    });
    this.snowballToast = "BOING! Fluffy snow puffs pop out of the gray trash can lid!";
    this.snowballToastTimer = 2.6;
  }

  jumpOnJohnHouseRoof(): boolean {
    if (this.activeHero !== "john" && !this.coopMode) {
      this.snowballToast = "John's Turn! Swap to John (C) to jump onto the rooftop and throw snowballs!";
      this.snowballToastTimer = 3.0;
      return false;
    }
    this.johnOnHouseRoof = true;
    this.johnHouseRoofClimbed = true;
    this.x = JOHN_HOUSE_X - 1.2;
    this.z = JOHN_HOUSE_Z + 0.6;
    this.jumpY = 1.1;
    this.jumpVy = 5.5;
    this.bridgeY = JOHN_HOUSE_ROOF_Y;
    this.yaw = 0;
    this.discoveredZones.add("john_painting_house");
    this.saveDirty = true;
    this.checkWorldTourCompletion();
    this.pushSound("hippo_boing");
    this.pushSound("discover");
    this.pushVfx({
      kind: "shockwave",
      x: this.x,
      y: JOHN_HOUSE_ROOF_Y + 0.3,
      z: this.z,
      color: 0x38bdf8,
      scale: 5.5
    });
    this.snowballToast =
      "WHOA! John jumped onto the roof of his Painted House! Press Space to throw Rooftop Snowballs! (E to hop down)";
    this.snowballToastTimer = 3.8;
    if (this.puppyUnlocked) this.setPuppyBubble("Whoa! So high!", 2.6);
    return true;
  }

  hopOffJohnHouseRoof(): void {
    if (!this.johnOnHouseRoof) return;
    this.johnOnHouseRoof = false;
    this.x = JOHN_HOUSE_LADDER_X - 0.6;
    this.z = JOHN_HOUSE_LADDER_Z + 1.4;
    this.jumpY = 2.4;
    this.jumpVy = 2.0;
    this.bridgeY = 0;
    this.pushSound("hippo_boing");
    this.snowballToast = "John hopped safely down from the Painted House roof!";
    this.snowballToastTimer = 2.2;
  }

  enterAndBakeBreadAtJohnHouse(): boolean {
    this.discoveredZones.add("john_painting_house");
    if (!this.johnHouseOpened) {
      this.johnHouseOpened = true;
    }
    this.johnHouseBakeryOpen = true;
    if (this.activeHero !== "luke" && !this.coopMode) {
      this.saveDirty = true;
      this.pushSound("bell");
      this.snowballToast =
        "Bakery sign flipped to OPEN! Swap to Luke (C) to step inside & bake fresh Holiday Bread!";
      this.snowballToastTimer = 3.2;
      return false;
    }
    this.johnHouseBreadBaked += 1;
    this.johnHouseOvenSteamTimer = 8.0;
    this.cocoaSteamTimer = Math.max(this.cocoaSteamTimer, 8.0);
    this.speedBoostTimer = Math.max(this.speedBoostTimer, 8.0);
    this.saveDirty = true;
    this.checkWorldTourCompletion();
    this.pushSound("collect");
    this.pushSound("bell");
    this.pushSound("quest_complete");
    this.pushVfx({
      kind: "shockwave",
      x: JOHN_HOUSE_BAKERY_X,
      y: 1.1,
      z: JOHN_HOUSE_BAKERY_Z,
      color: 0xffc857,
      scale: 5.5
    });
    this.pushVfx({
      kind: "heart_bloom",
      x: JOHN_HOUSE_BAKERY_X,
      y: 2.8,
      z: JOHN_HOUSE_BAKERY_Z,
      color: 0xffb703,
      scale: 6.0
    });
    this.dialogue = {
      speaker: "Luke's Secret Bakery",
      text: `Warm Golden Holiday Bread #${this.johnHouseBreadBaked} is fresh out of the oven! The "Closed" sign flipped to OPEN — enjoy 8s Cozy Turbo Speed!`,
      portrait: "img/john_house_inside.jpg",
      accent: "#f59e0b"
    };
    this.snowballToast = `YUM! Luke baked Holiday Bread #${this.johnHouseBreadBaked} in John's Secret Bakery! OPEN!`;
    this.snowballToastTimer = 4.0;
    if (this.saberHintTimer >= 0) this.setSaberBubble("Smells delicious!", 2.8);
    return true;
  }

  openFoosballTable(): void {
    if (this.phase !== "explore" && this.phase !== "tree_finale") return;
    this.saberRideActive = false;
    this.foosballOpen = true;
    this.foosballPlayed = true;
    this.photoMode = false;
    this.dialogue = null;
    this.saveDirty = true;
    this.pushSound("collect");
    this.pushSound("bell");
    this.pushVfx({
      kind: "shockwave",
      x: CHURCH_FOOSBALL_X,
      y: 0.9,
      z: CHURCH_FOOSBALL_Z,
      color: 0xffe082,
      scale: 5.0
    });
    this.snowballToast =
      "FELLOWSHIP FOOSBALL 3D! Enjoy the Foosball Table at Home of Christ Cupertino!";
    this.snowballToastTimer = 3.4;
  }

  closeFoosballTable(): void {
    if (!this.foosballOpen) return;
    this.foosballOpen = false;
    this.pushSound("discover");
    this.snowballToast = "Great match at Home of Christ Cupertino Fellowship Foosball!";
    this.snowballToastTimer = 2.6;
  }

  recordFoosballVictory(): void {
    this.foosballPlayed = true;
    this.foosballWon = true;
    this.foosballWinFireworksTimer = 4.6;
    this.saveDirty = true;
    this.pushSound("finale_fanfare");
    this.pushSound("quest_complete");
    this.pushVfx({
      kind: "shockwave",
      x: CHURCH_FOOSBALL_X,
      y: 1.0,
      z: CHURCH_FOOSBALL_Z,
      color: 0xffd76a,
      scale: 7.0
    });
    this.pushVfx({
      kind: "heart_bloom",
      x: CHURCH_FOOSBALL_X,
      y: 12.0,
      z: CHURCH_FOOSBALL_Z,
      color: 0x38bdf8,
      scale: 9.0
    });
    this.snowballToast =
      "FOOSBALL CHAMPION! Trophy Sticker Unlocked & Celebration Fireworks at Home of Christ!";
    this.snowballToastTimer = 4.4;
  }

  releaseSkyLanterns(sx: number, sz: number, label: string): void {
    const colors = [0xffd76a, 0xffb347, 0xff8c69, 0xffe49e, 0xff9ed2];
    for (let i = 0; i < 5; i += 1) {
      const a = (i / 5) * Math.PI * 2 + this.elapsed;
      this.skyLanterns.push({
        id: this.nextProjectileId++,
        x: sx + Math.cos(a) * 1.1,
        y: 1.4 + i * 0.25,
        z: sz + Math.sin(a) * 1.1,
        vy: 1.45 + (i % 3) * 0.28,
        driftAngle: a,
        life: 0,
        maxLife: 18.0,
        color: colors[i % colors.length]
      });
    }
    while (this.skyLanterns.length > 30) {
      this.skyLanterns.shift();
    }
    this.lanternsReleased += 5;
    this.saveDirty = true;
    this.pushSound("lullaby");
    this.pushSound("bell");
    this.pushVfx({ kind: "shockwave", x: sx, y: 1.1, z: sz, color: 0xffd76a, scale: 5.5 });
    this.pushVfx({ kind: "burst", x: sx, y: 2.2, z: sz, color: 0xffc857, scale: 3.6 });
    this.snowballToast = `MAKE A WISH! 5 glowing Christmas Sky Lanterns float up over ${label}!`;
    this.snowballToastTimer = 3.8;
  }

  feedRudolphCarrots(): void {
    this.rudolphFedCarrots = true;
    this.rudolphCarrotCheerTimer = 4.5;
    this.saveDirty = true;
    this.pushSound("collect");
    this.pushSound("bell");
    this.pushSound("sleigh_takeoff");
    this.pushVfx({
      kind: "shockwave",
      x: RUDOLPH_CARROT_X,
      y: 0.9,
      z: RUDOLPH_CARROT_Z,
      color: 0xff4b5c,
      scale: 6.5
    });
    this.pushVfx({
      kind: "heart_bloom",
      x: -28.5,
      y: 3.6,
      z: -31.5,
      color: 0xffd76a,
      scale: 7.5
    });
    this.snowballToast =
      "CRUNCH-YUM! Rudolph's red nose glows super bright as Dasher, Dancer & Prancer leap into the sky!";
    this.snowballToastTimer = 4.2;
  }

  wrapSantaToy(): void {
    this.toysWrapped += 1;
    this.santaWrapAnimTimer = 3.0;
    this.speedBoostTimer = Math.max(this.speedBoostTimer, 6.0);
    this.saveDirty = true;
    this.pushSound("cartoon_zip");
    this.pushSound("collect");
    this.pushSound("bell");
    this.pushVfx({
      kind: "shockwave",
      x: SANTA_WRAPPER_X,
      y: 1.2,
      z: SANTA_WRAPPER_Z,
      color: 0xffd76a,
      scale: 5.5
    });
    this.pushVfx({
      kind: "heart_bloom",
      x: 0,
      y: 3.2,
      z: -46.5,
      color: 0xff4b77,
      scale: 6.5
    });
    this.snowballToast = `ZIP-BOW! Toy #${this.toysWrapped} wrapped & zipped into Santa's Sleigh! 6s Elf Magic Boost!`;
    this.snowballToastTimer = 3.8;
  }

  launchCheeseCatapult(): void {
    this.cheeseCatapultLaunched = true;
    this.cheeseCatapultTimer = 1.6;
    this.saveDirty = true;
    this.pushSound("hippo_boing");
    this.pushSound("cartoon_zip");
    this.pushVfx({
      kind: "shockwave",
      x: CABIN_CATAPULT_X,
      y: 0.9,
      z: CABIN_CATAPULT_Z,
      color: 0xffd76a,
      scale: 6.0
    });
    this.pushVfx({
      kind: "voxel_snow_burst",
      x: CABIN_CATAPULT_X,
      y: 2.2,
      z: CABIN_CATAPULT_Z,
      color: 0xffffff,
      scale: 4.0
    });
    // Launch 3 playful cartoon giant snowballs arching across Tom & Jerry's yard!
    for (let i = -1; i <= 1; i += 1) {
      this.snowballs.push({
        id: this.nextProjectileId++,
        kind: "snowball",
        x: CABIN_CATAPULT_X,
        y: 2.1,
        z: CABIN_CATAPULT_Z,
        vx: -11.0 + i * 2.5,
        vy: 7.5 + Math.abs(i) * 0.8,
        vz: -9.5,
        life: 0,
        maxLife: 1.6,
        superCharged: true
      });
    }
    this.snowballToast =
      "BOING-WHOOSH! Tom & Jerry's Cartoon Snowball Catapult launched a snowy volley!";
    this.snowballToastTimer = 3.6;
  }

  sipCabinWarmMilk(): void {
    this.cabinMilkSipped = true;
    this.cocoaSteamTimer = Math.max(this.cocoaSteamTimer, 6.0);
    this.speedBoostTimer = Math.max(this.speedBoostTimer, 6.0);
    this.saveDirty = true;
    this.pushSound("collect");
    this.pushSound("bell");
    this.pushVfx({
      kind: "shockwave",
      x: CABIN_MILK_X,
      y: 0.8,
      z: CABIN_MILK_Z,
      color: 0xffe49e,
      scale: 4.8
    });
    this.pushVfx({
      kind: "burst",
      x: this.x,
      y: 2.2,
      z: this.z,
      color: 0xfff8dc,
      scale: 3.2
    });
    this.snowballToast =
      "MM-MMM! Warm Holiday Milk & Swiss Cheese with Tom & Jerry! 6s Cozy Boost!";
    this.snowballToastTimer = 3.6;
  }

  ringChurchChimes(): void {
    this.churchChimesRung = true;
    this.churchChimesTimer = 4.2;
    this.saveDirty = true;
    this.soundQueue.push({kind:"bell",position:{x:CHURCH_BELL_X,y:3,z:CHURCH_BELL_Z,range:65}});
    this.pushSound("finale_fanfare");
    this.pushVfx({
      kind: "shockwave",
      x: CHURCH_BELL_X,
      y: 1.0,
      z: CHURCH_BELL_Z,
      color: 0xffe082,
      scale: 6.5
    });
    this.pushVfx({
      kind: "heart_bloom",
      x: CHURCH_X - 3.0,
      y: 15.0,
      z: CHURCH_Z + 3.0,
      color: 0xffd76a,
      scale: 9.0
    });
    this.snowballToast =
      "JOY TO THE WORLD! Christmas Eve chimes ring out over Home of Christ Cupertino!";
    this.snowballToastTimer = 3.8;
  }

  lightChurchCandles(): void {
    this.churchCandlesLit = true;
    this.saveDirty = true;
    this.pushSound("lullaby");
    this.pushSound("bell");
    this.pushVfx({
      kind: "shockwave",
      x: CHURCH_CANDLE_X,
      y: 1.2,
      z: CHURCH_CANDLE_Z,
      color: 0xffe082,
      scale: 5.5
    });
    this.pushVfx({
      kind: "heart_bloom",
      x: CHURCH_CANDLE_X,
      y: 2.2,
      z: CHURCH_CANDLE_Z,
      color: 0xffc857,
      scale: 6.0
    });
    this.snowballToast =
      "SILENT NIGHT! All 7 Christmas Eve Candles glow brightly at Home of Christ Cupertino!";
    this.snowballToastTimer = 4.0;
  }

  singWithChurchChoir(): void {
    this.churchChoirSung = true;
    this.churchChoirSingTimer = 4.4;
    this.saveDirty = true;
    this.pushSound("lullaby");
    this.pushSound("bell");
    this.pushVfx({
      kind: "shockwave",
      x: CHURCH_CHOIR_X,
      y: 1.0,
      z: CHURCH_CHOIR_Z,
      color: 0xffd76a,
      scale: 5.5
    });
    this.pushVfx({
      kind: "heart_bloom",
      x: CHURCH_CHOIR_X,
      y: 2.8,
      z: CHURCH_CHOIR_Z,
      color: 0xff9ed2,
      scale: 6.0
    });
    this.snowballToast =
      "SILENT NIGHT CHOIR! John, Luke & the Home of Christ Christmas Choir harmonize together!";
    this.snowballToastTimer = 4.0;
  }

  visitZone(zoneId: ZoneId): void {
    this.foosballOpen = false;
    this.photoMode = false;
    if (zoneId === "minecraft_park") {
      this.visitMinecraftPark();
      return;
    }
    if (zoneId === "seattle_sonic") {
      this.visitSeattleSonic();
      return;
    }
    if (zoneId === "ice_cavern") {
      this.visitPokemonJapan();
      return;
    }
    if (zoneId === "foster_city") {
      this.visitFosterCity();
      return;
    }
    if (zoneId === "church_cupertino") {
      this.visitChurchCupertino();
      return;
    }
    if (zoneId === "john_painting_house") {
      this.visitJohnPaintingHouse();
      return;
    }

    this.phase = "explore";
    this.jumpY = 0;
    this.jumpVy = 0;
    this.bridgeY = 0;

    if (zoneId === "jingle_square") {
      this.x = -27.0;
      this.z = -16.0;
      this.yaw = -Math.PI * 0.25;
      this.pitch = 0.04;
    } else if (zoneId === "cheese_cabin") {
      this.x = 28.5;
      this.z = -4.0;
      this.yaw = Math.PI / 2;
      this.pitch = 0.04;
    } else if (zoneId === "santas_workshop") {
      this.x = 0;
      this.z = -37.5;
      this.yaw = 0;
      this.pitch = 0.05;
    } else {
      this.x = 0;
      this.z = 11.5;
      this.yaw = DEFAULT_YAW;
      this.pitch = 0.04;
    }

    this.currentZone = zoneId;
    this.discoveredZones.add(zoneId);
    this.saveDirty = true;
    const spec = LANDMARK_BY_ID[zoneId];
    this.dialogue = {
      speaker: spec.greetingSpeaker,
      text: spec.greetingText,
      portrait: spec.portraitImg ?? "img/christmas_tree.jpg",
      accent: spec.beaconHex
    };
    this.pushSound("discover");
    this.checkWorldTourCompletion();
  }

  getVillageZonesVisitedCount(): number {
    let count = 0;
    for (const z of EXPLORABLE_VILLAGE_ZONES) {
      if (this.discoveredZones.has(z)) count += 1;
    }
    return count;
  }

  private checkWorldTourCompletion(): void {
    if (this.worldTourCompleted) return;
    if (this.getVillageZonesVisitedCount() >= EXPLORABLE_VILLAGE_ZONES.length) {
      this.worldTourCompleted = true;
      this.worldTourFireworksTimer = 6.0;
      this.saveDirty = true;
      this.pushSound("finale_fanfare");
      this.pushSound("quest_complete");
      this.pushVfx({ kind: "shockwave", x: this.x, y: 1.0, z: this.z, color: 0xffd76a, scale: 8.5 });
      this.pushVfx({ kind: "heart_bloom", x: this.x, y: 14.0, z: this.z, color: 0xff4b77, scale: 10.0 });
      this.pushVfx({ kind: "heart_bloom", x: 0, y: 16.0, z: 0, color: 0x38bdf8, scale: 10.0 });
      const totalZones = EXPLORABLE_VILLAGE_ZONES.length;
      this.snowballToast =
        `WORLD TOUR CHAMPION! All ${totalZones}/${totalZones} Christmas Landmarks Visited! Village-Wide Grand Fireworks!`;
      this.snowballToastTimer = 5.0;
    }
  }

  startMcChallenge(): void {
    this.mcChallengeActive = true;
    this.mcChallengeTimer = 30.0;
    this.mcChallengeHits = 0;
    this.snowballToast = "30s MINECRAFT SNOWBALL CHALLENGE! Score 10 hits for the Golden Diamond Trophy!";
    this.snowballToastTimer = 3.5;
    this.pushSound("discover");
  }

  startSeattleLap(): void {
    this.seattleLapActive = true;
    this.seattleLapTime = 0;
    this.seattleLapRings = 0;
    this.speedBoostTimer = Math.max(this.speedBoostTimer, 2.0);
    for (const ring of this.sonicRings) {
      ring.collected = false;
      ring.respawnTimer = 0;
    }
    this.snowballToast = "GO! SEATTLE RING LAP! Zoom through all 6 Golden Sonic Rings!";
    this.snowballToastTimer = 3.0;
    this.pushSound("sonic_ring");
  }

  startSoccerMatch(): void {
    this.soccerMatchActive = true;
    this.soccerMatchTimer = 60.0;
    this.soccerMatchJohnGoals = 0;
    this.soccerMatchLukeGoals = 0;
    this.soccerBallX = FOSTER_SOCCER_X;
    this.soccerBallZ = FOSTER_SOCCER_Z;
    this.soccerBallVx = 0;
    this.soccerBallVz = 0;
    this.pushSound("discover");
    this.pushSound("bell");
    this.pushVfx({
      kind: "shockwave",
      x: FOSTER_SOCCER_X,
      y: 0.4,
      z: FOSTER_SOCCER_Z,
      color: 0x4ade80,
      scale: 7.0
    });
    this.snowballToast =
      "60s FOSTER CITY SOCCER MATCH! Dribble or Snowball-Shoot Goals! John vs Luke!";
    this.snowballToastTimer = 3.6;
  }

  returnToPlazaCelebration(): void {
    this.phase = "explore";
    this.x = 0;
    this.z = 11.5;
    this.yaw = DEFAULT_YAW;
    this.pitch = 0.06;
    this.currentZone = "plaza";
    if (this.coopMode) this.placeLukeBesideJohn();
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
    this.finaleSeconds = -CUE_LEAD;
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
    this.milkServed = this.cheeseServed = false;
    this.celebrationTime = 0;
    this.assistLuke = false;
    this.coopMode = false;
    this.p2AimTargetId = null;
    this.realStarRevealed = false;
    this.superLauncher = false;
    this.finaleUnlocked = false;
    this.sleighFlightProgress = 0;
    this.grinchRound = 1;
    this.grumpyMeter = 100;
    this.comboReadyIndex = 0;
    this.activeComboShow = 0;
    this.comboShowTimer = 0;
    this.cannonWrapped = false;
    this.giggleWiggleTimer = 0;
    this.snowflakes = createInitialSnowflakes();
    this.secretLetters = createInitialSecretLetters();
    this.targets = createInitialTargets();
    this.minecraftMobs = createInitialMinecraftMobs();
    this.dugSnowPiles = [];
    this.sonicRings = createInitialSonicRings();
    this.jumpSprings = createInitialJumpSprings();
    this.snowmanPads = createInitialSnowmanPads();
    this.giftBoxes = createInitialGiftBoxes();
    this.rangeTargets = createInitialRangeTargets();
    this.gingerbreadMen = createInitialGingerbreadMen();
    this.photoMode = false;
    this.rainbowSnowTimer = 0;
    this.trainWaved = false;
    this.rangeHits = 0;
    this.sharpshooterUnlocked = false;
    this.rangeFireworksTimer = 0;
    this.isSkating = false;
    this.pawStepTimer = 0;
    this.skatedOnRink = false;
    this.skateVx = 0;
    this.skateVz = 0;
    this.rainbowTreeShow = false;
    this.fireworksLaunched = 0;
    this.manualFireworksTimer = 0;
    this.slidesRidden = 0;
    this.iceSlideProgress = 0;
    this.heroHat = "beanie";
    this.heroTrail = "snow";
    this.saberFetchPhase = "idle";
    this.saberTrickTimer = 0;
    this.saberPetTimer = 0;
    this.saberFetchesCompleted = 0;
    this.saberPetsCount = 0;
    this.saberCostume = "collar";
    this.saberRideActive = false;
    this.saberRidden = false;
    this.saberTandemRidden = false;
    this.saberRideScale = 1.0;
    this.saberTreatsFed = 0;
    this.saberTreatTimer = 0;
    this.saberTricksPerformed = 0;
    this.saberActiveTrick = null;
    this.saberActiveTrickTimer = 0;
    this.saberTrickCycleIdx = 0;
    this.saberRoarTimer = 0;
    this.saberBubbleText = null;
    this.saberBubbleTimer = 0;
    for (const ck of this.saberCookies) ck.collected = false;
    this.saberHuntActive = false;
    this.saberHuntTimer = 0;
    this.saberHuntBestTime = null;
    this.saberHuntsWon = 0;
    this.saberHuntFireworksTimer = 0;
    this.jukeboxOpen = false;
    this.rhythmActive = false;
    this.rhythmBeatIndex = 0;
    this.rhythmCursor = 0;
    this.rhythmScore = 0;
    this.rhythmBestScore = 0;
    this.rhythmFeedback = null;
    this.rhythmFireworksTimer = 0;
    this.paradeTimer = 0;
    this.paradeAngle = 0;
    this.paradesWatched = 0;
    this.puppyUnlocked = false;
    this.puppyBoxOpenAnim = 0;
    this.puppyWiggles = 0;
    this.puppyWiggleTimer = 0;
    this.puppyCheerTimer = 0;
    this.puppyBubbleText = null;
    this.puppyBubbleTimer = 0;
    this.puppyPose = { x: PUPPY_BOX_X, z: PUPPY_BOX_Z, yaw: 0, bobPhase: 0.6 };
    this.johnHouseOpened = false;
    this.johnHouseFlapAngle = 0;
    this.johnHouseClockRung = false;
    this.johnHouseClockTimer = 0;
    this.johnHouseBakeryOpen = false;
    this.johnHouseBreadBaked = 0;
    this.johnHouseOvenSteamTimer = 0;
    this.johnHouseMailboxChecked = false;
    this.johnHouseMailboxTimer = 0;
    this.johnHouseTrashBounced = false;
    this.johnHouseTrashTimer = 0;
    this.johnHouseRoofClimbed = false;
    this.johnHouseSnowballsThrown = 0;
    this.johnOnHouseRoof = false;
    this.penguinZooVisited = false;
    this.penguinFishFed = 0;
    this.penguinSlides = 0;
    this.penguinSlideTimer = 0;
    this.penguinCheerTimer = 0;
    this.penguinTargetsHit = 0;
    this.penguinTargetSpinTimers = [0, 0, 0];
    this.penguinBubbleText = null;
    this.penguinBubbleTimer = 0;
    this.snowFortBlocks = [];
    this.fortBlocksBuilt = 0;
    this.bridgeY = 0;
    this.fosterBridgeRung = false;
    this.fosterFireworksTimer = 0;
    this.boatAngle = 2.4;
    this.boatRidden = false;
    this.geeseHonked = false;
    this.geeseHonkTimer = 0;
    this.soccerBallX = FOSTER_SOCCER_X;
    this.soccerBallZ = FOSTER_SOCCER_Z;
    this.soccerBallVx = 0;
    this.soccerBallVz = 0;
    this.soccerGoalsScored = 0;
    this.soccerJohnGoals = 0;
    this.soccerLukeGoals = 0;
    this.soccerMatchActive = false;
    this.soccerMatchTimer = 0;
    this.soccerMatchJohnGoals = 0;
    this.soccerMatchLukeGoals = 0;
    this.soccerBestMatchGoals = 0;
    this.soccerWinFireworksTimer = 0;
    this.lastSoccerKicker = "john";
    this.safewayCocoaBought = false;
    this.cocoaSteamTimer = 0;
    this.cocoaSteamVfxTimer = 0;
    this.emoteTimer = 0;
    this.foosballOpen = false;
    this.foosballPlayed = false;
    this.foosballWon = false;
    this.foosballWinFireworksTimer = 0;
    this.churchChimesRung = false;
    this.churchChimesTimer = 0;
    this.churchCandlesLit = false;
    this.churchChoirSung = false;
    this.churchChoirSingTimer = 0;
    this.lanternsReleased = 0;
    this.skyLanterns = [];
    this.sleighGiftsDelivered = 0;
    this.sleighBestGifts = 0;
    this.droppedGifts = [];
    this.rudolphFedCarrots = false;
    this.rudolphCarrotCheerTimer = 0;
    this.toysWrapped = 0;
    this.santaWrapAnimTimer = 0;
    this.cheeseCatapultLaunched = false;
    this.cheeseCatapultTimer = 0;
    this.cabinMilkSipped = false;
    this.worldTourCompleted = false;
    this.worldTourFireworksTimer = 0;
    this.partyShowerTimer = 0;
    this.partyCount = 0;
    this.partySnowTimer = 0;
    this.jumpY = 0;
    this.jumpVy = 0;
    this.p2JumpY = 0;
    this.p2JumpVy = 0;
    this.springBounces = 0;
    this.sleighTourAngle = 0;
    this.coopPlayed = false;
    this.pikachuEeveeMet = false;
    this.japanBuddyCheerTimer = 0;
    this.minecraftHits = 0;
    this.mcChallengeActive = false;
    this.mcChallengeTimer = 0;
    this.mcChallengeHits = 0;
    this.mcTrophyUnlocked = false;
    this.diamondShovel = false;
    this.goldenCrownUnlocked = false;
    this.sonicRingsCollected = 0;
    this.speedBoostTimer = 0;
    this.seattleLapActive = false;
    this.seattleLapTime = 0;
    this.seattleLapRings = 0;
    this.seattleBestLapTime = null;
    this.seattleFireworksTimer = 0;
    this.snowballToast = null;
    this.snowballToastTimer = 0;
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
    for (const lId of save.foundLetters) {
      const l = this.secretLetters.find((item) => item.id === lId);
      if (l) l.found = true;
    }
    this.mcTrophyUnlocked = save.mcTrophyUnlocked === true;
    this.diamondShovel = this.mcTrophyUnlocked;
    this.seattleBestLapTime = save.seattleBestLapTime ?? null;
    this.springBounces = save.springBounces ?? 0;
    this.coopPlayed = save.coopPlayed === true;
    this.pikachuEeveeMet = save.pikachuEeveeMet === true;
    const savedSnowmen = Math.min(this.snowmanPads.length, Math.max(0, save.snowmenBuilt ?? 0));
    for (let i = 0; i < savedSnowmen; i += 1) {
      this.snowmanPads[i].stage = 3;
    }
    if (Array.isArray(save.openedGifts)) {
      for (const gId of save.openedGifts) {
        const box = this.giftBoxes.find((g) => g.id === gId);
        if (box) {
          box.opened = true;
          box.openAnim = 1;
        }
      }
    }
    this.rangeHits = save.rangeHits ?? 0;
    this.sharpshooterUnlocked = save.sharpshooterUnlocked === true || this.rangeHits >= 5;
    this.trainWaved = save.trainWaved === true;
    this.skatedOnRink = save.skatedOnRink === true;
    if (Array.isArray(save.foundGingerbread)) {
      for (const gbId of save.foundGingerbread) {
        const gb = this.gingerbreadMen.find((g) => g.id === gbId);
        if (gb) gb.found = true;
      }
    }
    this.rainbowTreeShow = this.gingerbreadMen.every((g) => g.found);
    this.heroHat = save.heroHat ?? "beanie";
    this.heroTrail = save.heroTrail ?? "snow";
    this.saberFetchesCompleted = save.saberFetchesCompleted ?? 0;
    this.fortBlocksBuilt = save.fortBlocksBuilt ?? 0;
    this.saberCostume = save.saberCostume ?? "collar";
    this.saberRidden = save.saberRidden === true;
    this.saberTandemRidden = save.saberTandemRidden === true;
    this.saberTreatsFed = save.saberTreatsFed ?? 0;
    this.saberTricksPerformed = save.saberTricksPerformed ?? 0;
    this.saberHuntBestTime = save.saberHuntBestTime ?? null;
    this.saberHuntsWon = save.saberHuntsWon ?? 0;
    this.rhythmBestScore = save.rhythmBestScore ?? 0;
    this.paradesWatched = save.paradesWatched ?? 0;
    this.puppyUnlocked = save.puppyUnlocked === true;
    this.puppyBoxOpenAnim = this.puppyUnlocked ? 1 : 0;
    this.puppyWiggles = save.puppyWiggles ?? 0;
    this.johnHouseOpened = save.johnHouseOpened === true;
    this.johnHouseFlapAngle = this.johnHouseOpened ? 1 : 0;
    this.johnHouseClockRung = save.johnHouseClockRung === true;
    this.johnHouseBakeryOpen = save.johnHouseBakeryOpen === true;
    this.johnHouseBreadBaked = save.johnHouseBreadBaked ?? 0;
    this.johnHouseMailboxChecked = save.johnHouseMailboxChecked === true;
    this.johnHouseTrashBounced = save.johnHouseTrashBounced === true;
    this.johnHouseRoofClimbed = save.johnHouseRoofClimbed === true;
    this.johnHouseSnowballsThrown = save.johnHouseSnowballsThrown ?? 0;
    this.penguinZooVisited = save.penguinZooVisited === true;
    this.penguinFishFed = save.penguinFishFed ?? 0;
    this.penguinSlides = save.penguinSlides ?? 0;
    this.penguinTargetsHit = save.penguinTargetsHit ?? 0;
    this.slidesRidden = save.slidesRidden ?? 0;
    this.fosterBridgeRung = save.fosterBridgeRung === true;
    this.boatRidden = save.boatRidden === true;
    this.geeseHonked = save.geeseHonked === true;
    this.soccerGoalsScored = save.soccerGoalsScored ?? 0;
    this.soccerBestMatchGoals = save.soccerBestMatchGoals ?? 0;
    this.safewayCocoaBought = save.safewayCocoaBought === true;
    this.foosballPlayed = save.foosballPlayed === true;
    this.foosballWon = save.foosballWon === true;
    this.churchChimesRung = save.churchChimesRung === true;
    this.churchCandlesLit = save.churchCandlesLit === true;
    this.churchChoirSung = save.churchChoirSung === true;
    this.lanternsReleased = save.lanternsReleased ?? 0;
    this.sleighBestGifts = save.sleighBestGifts ?? 0;
    this.rudolphFedCarrots = save.rudolphFedCarrots === true;
    this.toysWrapped = save.toysWrapped ?? 0;
    this.cheeseCatapultLaunched = save.cheeseCatapultLaunched === true;
    this.cabinMilkSipped = save.cabinMilkSipped === true;
    this.worldTourCompleted =
      save.worldTourCompleted === true ||
      this.getVillageZonesVisitedCount() >= EXPLORABLE_VILLAGE_ZONES.length;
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
    this.updateGoldenCrownFlag();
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
      foundLetters: this.secretLetters.filter((l) => l.found).map((l) => l.id),
      mcTrophyUnlocked: this.mcTrophyUnlocked,
      seattleBestLapTime: this.seattleBestLapTime,
      snowmenBuilt: this.snowmanPads.filter((p) => p.stage >= 3).length,
      springBounces: this.springBounces,
      coopPlayed: this.coopPlayed,
      pikachuEeveeMet: this.pikachuEeveeMet,
      openedGifts: this.giftBoxes.filter((g) => g.opened).map((g) => g.id),
      rangeHits: this.rangeHits,
      sharpshooterUnlocked: this.sharpshooterUnlocked,
      trainWaved: this.trainWaved,
      skatedOnRink: this.skatedOnRink,
      foundGingerbread: this.gingerbreadMen.filter((g) => g.found).map((g) => g.id),
      heroHat: this.heroHat,
      heroTrail: this.heroTrail,
      saberFetchesCompleted: this.saberFetchesCompleted,
      fortBlocksBuilt: this.fortBlocksBuilt,
      saberCostume: this.saberCostume,
      saberRidden: this.saberRidden,
      saberTandemRidden: this.saberTandemRidden,
      saberTreatsFed: this.saberTreatsFed,
      saberTricksPerformed: this.saberTricksPerformed,
      saberHuntBestTime: this.saberHuntBestTime,
      saberHuntsWon: this.saberHuntsWon,
      rhythmBestScore: this.rhythmBestScore,
      paradesWatched: this.paradesWatched,
      puppyUnlocked: this.puppyUnlocked,
      puppyWiggles: this.puppyWiggles,
      johnHouseOpened: this.johnHouseOpened,
      johnHouseClockRung: this.johnHouseClockRung,
      johnHouseBakeryOpen: this.johnHouseBakeryOpen,
      johnHouseBreadBaked: this.johnHouseBreadBaked,
      johnHouseMailboxChecked: this.johnHouseMailboxChecked,
      johnHouseTrashBounced: this.johnHouseTrashBounced,
      johnHouseRoofClimbed: this.johnHouseRoofClimbed,
      johnHouseSnowballsThrown: this.johnHouseSnowballsThrown,
      penguinZooVisited: this.penguinZooVisited,
      penguinFishFed: this.penguinFishFed,
      penguinSlides: this.penguinSlides,
      penguinTargetsHit: this.penguinTargetsHit,
      slidesRidden: this.slidesRidden,
      fosterBridgeRung: this.fosterBridgeRung,
      boatRidden: this.boatRidden,
      geeseHonked: this.geeseHonked,
      soccerGoalsScored: this.soccerGoalsScored,
      soccerBestMatchGoals: this.soccerBestMatchGoals,
      safewayCocoaBought: this.safewayCocoaBought,
      foosballPlayed: this.foosballPlayed,
      foosballWon: this.foosballWon,
      churchChimesRung: this.churchChimesRung,
      churchCandlesLit: this.churchCandlesLit,
      churchChoirSung: this.churchChoirSung,
      lanternsReleased: this.lanternsReleased,
      sleighBestGifts: this.sleighBestGifts,
      rudolphFedCarrots: this.rudolphFedCarrots,
      toysWrapped: this.toysWrapped,
      cheeseCatapultLaunched: this.cheeseCatapultLaunched,
      cabinMilkSipped: this.cabinMilkSipped,
      worldTourCompleted: this.worldTourCompleted,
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
    if (this.coopMode) {
      this.snowballToast = "2P Co-op Active! John (WASD+Space) & Luke (Arrows+Enter) are both playing!";
      this.snowballToastTimer = 2.4;
      return;
    }
    this.activeHero = this.activeHero === "john" ? "luke" : "john";
    this.toolSwing = 1;
    this.pushSound("swap");
  }

  setCoopMode(enabled: boolean): void {
    this.coopMode = enabled;
    this.assistLuke = false;
    this.p2AimTargetId = null;
    if (enabled) {
      this.coopPlayed = true;
      this.saveDirty = true;
      this.activeHero = "john";
      this.placeLukeBesideJohn();
      if (this.saberRideActive) {
        this.saberTandemRidden = true;
        this.setSaberBubble("BOTH BROTHERS ON!", 3.2);
        this.snowballToast =
          "TANDEM GIANT SABER RIDE!! John drives & Luke launches Cheer Snowballs from the back!";
        this.snowballToastTimer = 4.0;
      } else {
        this.snowballToast = "2P CO-OP ON! John: WASD+Space | Luke: Arrows+Enter (or 2nd Gamepad)!";
        this.snowballToastTimer = 4.0;
      }
    } else {
      this.snowballToast = "1P Mode ON! Press Tab/C anytime to swap John & Luke!";
      this.snowballToastTimer = 2.6;
    }
    this.pushSound("swap");
  }

  private placeLukeBesideJohn(): void {
    this.brotherPose.x = this.x + Math.cos(this.yaw) * 2.4;
    this.brotherPose.z = this.z + Math.sin(this.yaw) * 2.4;
    this.brotherPose.yaw = this.yaw;
    this.p2JumpY = this.p2JumpVy = 0;
    this.p2AimTargetId = null;
  }

  toggleCoopMode(): boolean {
    this.setCoopMode(!this.coopMode);
    return this.coopMode;
  }

  cycleHeroHat(): HeroHatId {
    const order: HeroHatId[] = ["beanie", "santa", "pikachu_ears", "diamond_helmet", "penguin_scarf"];
    const next = order[(order.indexOf(this.heroHat) + 1) % order.length];
    this.heroHat = next;
    this.saveDirty = true;
    this.pushSound("swap");
    this.pushVfx({ kind: "burst", x: this.x, y: 2.2, z: this.z, color: 0xffd76a, scale: 2.4 });
    this.snowballToast = `Holiday Wardrobe: ${HERO_HATS[next].displayName}!`;
    this.snowballToastTimer = 2.4;
    return next;
  }

  cycleHeroTrail(): HeroTrailId {
    const order: HeroTrailId[] = ["snow", "gold_stars", "rainbow", "sakura"];
    const next = order[(order.indexOf(this.heroTrail) + 1) % order.length];
    this.heroTrail = next;
    this.saveDirty = true;
    this.pushSound("swap");
    this.pushVfx({ kind: "burst", x: this.x, y: 0.5 + this.bridgeY, z: this.z, color: 0xffd76a, scale: 2.4 });
    this.snowballToast = `Holiday Trail: ${HERO_TRAILS[next].displayName}!`;
    this.snowballToastTimer = 2.4;
    return next;
  }

  throwSaberFetchBall(): void {
    if (this.phase !== "explore" && this.phase !== "tree_finale") return;
    if (this.saberRideActive) this.saberRideActive = false;
    const fwdX = Math.sin(this.yaw);
    const fwdZ = -Math.cos(this.yaw);
    this.saberBallX = this.x + fwdX * 1.1;
    this.saberBallY = 1.45 + this.bridgeY;
    this.saberBallZ = this.z + fwdZ * 1.1;
    this.saberBallVx = fwdX * 13.5;
    this.saberBallVy = 5.8;
    this.saberBallVz = fwdZ * 13.5;
    this.saberFetchPhase = "chasing";
    this.saberRoarTimer = 0.7;
    this.setSaberBubble("I'll get it!!", 2.6);
    if (this.puppyUnlocked) {
      this.setPuppyBubble("Race you, Saber!", 2.4);
      this.pushSound("puppy_yip");
    }
    this.pushSound("bell");
    this.pushSound("saber_roar");
    this.pushVfx({
      kind: "burst",
      x: this.saberBallX,
      y: this.saberBallY,
      z: this.saberBallZ,
      color: 0xffd76a,
      scale: 2.5
    });
    this.snowballToast = "GO SABER! Saber sprints to fetch the Golden Jingle Ball!";
    this.snowballToastTimer = 2.8;
  }

  petSaber(): void {
    if (this.phase !== "explore" && this.phase !== "tree_finale") return;
    this.saberPetTimer = 2.4;
    this.saberPetsCount += 1;
    this.setSaberBubble("Purr~ Love you!", 2.8);
    this.pushSound("saber_hint");
    this.pushSound("bell");
    this.pushVfx({
      kind: "heart_bloom",
      x: this.saberPose.x,
      y: 1.5,
      z: this.saberPose.z,
      color: 0xff9ed2,
      scale: 4.5
    });
    this.snowballToast = "PURR-ROAR! Saber loves cozy ear scratches from John & Luke!";
    this.snowballToastTimer = 2.8;
  }

  setSaberBubble(text: string, duration = 3.0): void {
    this.saberBubbleText = text;
    this.saberBubbleTimer = duration;
  }

  cycleSaberCostume(): SaberCostumeId {
    const order: SaberCostumeId[] = ["collar", "santa_hat", "reindeer_antlers", "hero_cape"];
    const next = order[(order.indexOf(this.saberCostume) + 1) % order.length];
    this.saberCostume = next;
    this.saveDirty = true;
    this.setSaberBubble("Looking Festive!", 2.6);
    this.pushSound("swap");
    this.pushSound("bell");
    this.pushVfx({
      kind: "burst",
      x: this.saberPose.x,
      y: 1.35 * this.saberRideScale,
      z: this.saberPose.z,
      color: 0xffd76a,
      scale: 3.0
    });
    this.snowballToast = `Saber Wardrobe: ${SABER_COSTUMES[next].displayName}!`;
    this.snowballToastTimer = 2.6;
    return next;
  }

  toggleSaberRide(): boolean {
    if (this.phase !== "explore" && this.phase !== "tree_finale") return false;
    this.saberRideActive = !this.saberRideActive;
    if (this.saberRideActive) {
      this.saberRidden = true;
      if (this.coopMode) {
        this.saberTandemRidden = true;
      }
      this.saberFetchPhase = "idle";
      this.saberActiveTrick = null;
      this.saberActiveTrickTimer = 0;
      this.saberRoarTimer = 1.25;
      this.saberRidePawTimer = 0.08;
      this.saveDirty = true;
      this.setSaberBubble(this.coopMode ? "BOTH BROTHERS ON!" : "GIANT SABER GO!!", 3.4);
      if (this.puppyUnlocked) {
        this.setPuppyBubble("Yippee! Riding too!", 3.0);
        this.pushSound("puppy_yip");
      }
      this.pushSound("saber_roar");
      this.pushSound("sleigh_takeoff");
      this.pushVfx({
        kind: "shockwave",
        x: this.x,
        y: 0.9 + this.bridgeY,
        z: this.z,
        color: 0xffd76a,
        scale: 7.5
      });
      this.pushVfx({
        kind: "heart_bloom",
        x: this.x,
        y: 2.2 + this.bridgeY,
        z: this.z,
        color: 0xffe49e,
        scale: 5.5
      });
      this.snowballToast = this.coopMode
        ? "TANDEM GIANT SABER RIDE!! John drives & Luke launches Cheer Snowballs from the back! (R to dismount)"
        : "GIANT MAGIC SABER RIDE! Sprint at Turbo Speed & Leap! (Press R anytime to dismount)";
      this.snowballToastTimer = 3.8;
    } else {
      this.setSaberBubble("Awesome Ride!", 2.5);
      this.pushSound("discover");
      this.pushVfx({
        kind: "burst",
        x: this.x,
        y: 1.2 + this.bridgeY,
        z: this.z,
        color: 0xffd76a,
        scale: 3.4
      });
      this.snowballToast = "Hopped off Giant Magic Saber! Plush Saber trots happily beside you!";
      this.snowballToastTimer = 2.6;
    }
    return this.saberRideActive;
  }

  feedSaberTreat(): void {
    if (this.phase !== "explore" && this.phase !== "tree_finale") return;
    this.saberTreatsFed += 1;
    this.saberTreatTimer = 3.0;
    this.saberPetTimer = Math.max(this.saberPetTimer, 2.8);
    this.saveDirty = true;
    this.setSaberBubble("Yum! Fishy Treat!", 3.2);
    this.pushSound("collect");
    this.pushSound("bell");
    this.pushSound("saber_hint");
    this.pushVfx({
      kind: "burst",
      x: this.saberPose.x,
      y: 1.25 * this.saberRideScale,
      z: this.saberPose.z,
      color: 0xffd76a,
      scale: 3.2
    });
    this.pushVfx({
      kind: "heart_bloom",
      x: this.saberPose.x,
      y: 1.8 * this.saberRideScale,
      z: this.saberPose.z,
      color: 0xff9ed2,
      scale: 5.0
    });
    this.snowballToast = `YUM-PURR! Saber munched Festive Fish Treat #${this.saberTreatsFed}!`;
    this.snowballToastTimer = 3.0;
  }

  triggerSaberTrick(trick?: SaberTrickId): SaberTrickId {
    const order: SaberTrickId[] = ["wave", "roll", "roar_magnet"];
    const chosen = trick ?? order[this.saberTrickCycleIdx % order.length];
    this.saberTrickCycleIdx = (order.indexOf(chosen) + 1) % order.length;
    if (this.phase !== "explore" && this.phase !== "tree_finale") return chosen;
    if (this.saberRideActive && chosen !== "roar_magnet") {
      this.saberRideActive = false;
    }
    this.saberActiveTrick = chosen;
    this.saberActiveTrickTimer = 2.6;
    this.saberTricksPerformed += 1;
    this.saveDirty = true;

    if (chosen === "wave") {
      this.saberPetTimer = Math.max(this.saberPetTimer, 2.6);
      this.setSaberBubble("Hi John & Luke!", 3.0);
      this.pushSound("saber_hint");
      this.pushSound("bell");
      this.pushVfx({
        kind: "burst",
        x: this.saberPose.x,
        y: 1.4,
        z: this.saberPose.z,
        color: 0xff9ed2,
        scale: 3.0
      });
      this.snowballToast = "SABER TRICK: Sit & Paw Wave! What a sweet plush saber-toothed cat!";
      this.snowballToastTimer = 3.0;
    } else if (chosen === "roll") {
      this.saberPetTimer = Math.max(this.saberPetTimer, 2.6);
      this.setSaberBubble("Belly Rub Roll!", 3.0);
      this.pushSound("hippo_boing");
      this.pushSound("saber_hint");
      this.pushVfx({
        kind: "voxel_snow_burst",
        x: this.saberPose.x,
        y: 0.7,
        z: this.saberPose.z,
        color: 0xffffff,
        scale: 3.6
      });
      this.snowballToast = "SABER TRICK: Playful Snow Belly Roll! Fluffy white paws in the air!";
      this.snowballToastTimer = 3.0;
    } else {
      // Golden Sparkle Roar Magnet: pulls nearby snowflakes & Sonic rings within 18m!
      this.saberRoarTimer = 1.65;
      this.setSaberBubble("SUPER ROAR-MEOW!!", 3.2);
      this.pushSound("saber_roar");
      this.pushSound("combo_blast");
      this.pushVfx({
        kind: "shockwave",
        x: this.saberPose.x,
        y: 1.0,
        z: this.saberPose.z,
        color: 0xffd76a,
        scale: 12.0
      });
      let pulled = 0;
      for (const sf of this.snowflakes) {
        if (sf.collected) continue;
        if (Math.hypot(sf.x - this.saberPose.x, sf.z - this.saberPose.z) <= 18.0) {
          sf.revealed = true;
          sf.collected = true;
          pulled += 1;
          this.pushVfx({ kind: "burst", x: sf.x, y: sf.y, z: sf.z, color: 0xffe066, scale: 2.6 });
        }
      }
      for (const ring of this.sonicRings) {
        if (ring.collected) continue;
        if (Math.hypot(ring.x - this.saberPose.x, ring.z - this.saberPose.z) <= 18.0) {
          ring.collected = true;
          ring.respawnTimer = 10.0;
          this.sonicRingsCollected += 1;
          this.speedBoostTimer = Math.max(this.speedBoostTimer, 3.5);
          pulled += 1;
          this.pushSound("sonic_ring");
          this.pushVfx({ kind: "burst", x: ring.x, y: ring.y, z: ring.z, color: 0xffd76a, scale: 3.0 });
        }
      }
      if (this.saberHuntActive) {
        for (const ck of this.saberCookies) {
          if (ck.collected) continue;
          if (Math.hypot(ck.x - this.saberPose.x, ck.z - this.saberPose.z) <= 18.0) {
            this.collectSaberCookie(ck);
            pulled += 1;
          }
        }
      }
      this.snowballToast =
        pulled > 0
          ? `GOLDEN SABER ROAR! Magnetically collected ${pulled} nearby holiday treasures!`
          : "GOLDEN SABER ROAR! Sparkly shockwave echoes across Snowflake Village!";
      this.snowballToastTimer = 3.4;
    }
    return chosen;
  }

  startSaberSniffHunt(): void {
    if (this.phase !== "explore" && this.phase !== "tree_finale") return;
    this.phase = "explore";
    for (const ck of this.saberCookies) {
      ck.collected = false;
    }
    this.saberHuntActive = true;
    this.saberHuntTimer = 45.0;
    this.saberScentPulseTimer = 0.25;
    this.saberNearestCookieX = this.saberCookies[0].x;
    this.saberNearestCookieZ = this.saberCookies[0].z;
    this.saberRoarTimer = 0.85;
    this.setSaberBubble("SNIFF HUNT! Find 5 Cookies!", 3.2);
    this.pushSound("discover");
    this.pushSound("saber_roar");
    this.pushVfx({
      kind: "shockwave",
      x: this.saberPose.x,
      y: 0.9,
      z: this.saberPose.z,
      color: 0xffd76a,
      scale: 7.5
    });
    this.snowballToast =
      "45s SABER SNIFF HUNT! Follow Saber's nose & golden scent pulses to find all 5 Golden Cookies!";
    this.snowballToastTimer = 4.2;
  }

  private collectSaberCookie(ck: SaberCookie): void {
    if (ck.collected) return;
    ck.collected = true;
    const found = this.saberCookies.filter((c) => c.collected).length;
    this.pushSound("collect");
    this.pushSound("bell");
    this.pushVfx({ kind: "burst", x: ck.x, y: 1.3, z: ck.z, color: 0xffd76a, scale: 3.6 });
    this.pushVfx({ kind: "shockwave", x: ck.x, y: 0.5, z: ck.z, color: 0xffe49e, scale: 5.0 });

    if (found >= this.saberCookies.length) {
      const elapsedSec = Number(Math.max(0.1, 45.0 - this.saberHuntTimer).toFixed(1));
      this.saberHuntActive = false;
      this.saberHuntsWon += 1;
      if (this.saberHuntBestTime === null || elapsedSec < this.saberHuntBestTime) {
        this.saberHuntBestTime = elapsedSec;
      }
      this.saberHuntFireworksTimer = 5.0;
      this.saberRoarTimer = 1.4;
      this.saveDirty = true;
      this.setSaberBubble("TREASURE CHAMPIONS!!", 4.0);
      this.pushSound("finale_fanfare");
      this.pushSound("quest_complete");
      this.pushSound("saber_roar");
      this.pushVfx({ kind: "heart_bloom", x: this.x, y: 12.0, z: this.z, color: 0xffd76a, scale: 9.5 });
      this.snowballToast = `SABER SNIFF CHAMPIONS!! All 5 Golden Cookies found in ${elapsedSec.toFixed(1)}s!`;
      this.snowballToastTimer = 4.8;
    } else {
      this.setSaberBubble(`YUM! Cookie ${found}/5!`, 2.2);
      this.snowballToast = `SNIFF-CRUNCH! Found ${ck.label} (${found}/${this.saberCookies.length})!`;
      this.snowballToastTimer = 2.6;
    }
  }

  private updateSaberSniffHunt(dt: number): void {
    if (!this.saberHuntActive) return;
    this.saberHuntTimer = Math.max(0, this.saberHuntTimer - dt);

    let nearest: SaberCookie | null = null;
    let bestDist = Infinity;
    for (const ck of this.saberCookies) {
      if (ck.collected) continue;
      const dP1 = Math.hypot(this.x - ck.x, this.z - ck.z);
      const dSaber = Math.hypot(this.saberPose.x - ck.x, this.saberPose.z - ck.z);
      const dPuppy = this.puppyUnlocked ? Math.hypot(this.puppyPose.x - ck.x, this.puppyPose.z - ck.z) : Infinity;
      const dP2 = this.coopMode ? Math.hypot(this.brotherPose.x - ck.x, this.brotherPose.z - ck.z) : Infinity;
      const dMin = Math.min(dP1, dSaber, dPuppy, dP2);
      if (dMin <= 2.75) {
        this.collectSaberCookie(ck);
        if (!this.saberHuntActive) return;
        continue;
      }
      if (dMin < bestDist) {
        bestDist = dMin;
        nearest = ck;
      }
    }

    if (nearest) {
      this.saberNearestCookieX = nearest.x;
      this.saberNearestCookieZ = nearest.z;
      this.saberScentPulseTimer -= dt;
      if (this.saberScentPulseTimer <= 0) {
        this.saberScentPulseTimer = bestDist <= 7.0 ? 0.65 : 1.15;
        const dx = nearest.x - this.saberPose.x;
        const dz = nearest.z - this.saberPose.z;
        const len = Math.hypot(dx, dz) || 1;
        const step = Math.min(len * 0.45, 4.2);
        this.pushVfx({
          kind: "burst",
          x: this.saberPose.x + (dx / len) * step,
          y: 1.25,
          z: this.saberPose.z + (dz / len) * step,
          color: bestDist <= 7.0 ? 0xff4b77 : 0xffd76a,
          scale: 2.2
        });
        if (bestDist <= 7.0) {
          this.setSaberBubble("SUPER WARM!! Sniff!", 1.5);
        } else if (bestDist <= 16.0) {
          this.setSaberBubble("Getting Warmer! Sniff~", 1.5);
        } else {
          this.setSaberBubble("Sniff... Follow Scent!", 1.5);
        }
      }
    }

    if (this.saberHuntTimer <= 0 && this.saberHuntActive) {
      this.saberHuntActive = false;
      const found = this.saberCookies.filter((c) => c.collected).length;
      this.setSaberBubble("Good Try! Sniff Again!", 3.0);
      this.snowballToast = `Time's up! Saber sniffed out ${found}/${this.saberCookies.length} Cookies! Press X to try again!`;
      this.snowballToastTimer = 3.6;
    }
  }

  setPuppyBubble(text: string, duration = 2.8): void {
    this.puppyBubbleText = text;
    this.puppyBubbleTimer = duration;
  }

  unlockJohnPuppy(): void {
    if (this.puppyUnlocked) {
      this.wigglePuppy();
      return;
    }
    this.puppyUnlocked = true;
    this.puppyWiggleTimer = 3.0;
    this.puppyPose.x = PUPPY_BOX_X;
    this.puppyPose.z = PUPPY_BOX_Z;
    this.saveDirty = true;
    this.setPuppyBubble("Hi John!! Woof-wiggle!", 3.8);
    this.setSaberBubble("Yay! New bestie!", 3.2);
    this.pushSound("puppy_yip");
    this.pushSound("quest_complete");
    this.pushSound("bell");
    this.pushVfx({ kind: "shockwave", x: PUPPY_BOX_X, y: 0.9, z: PUPPY_BOX_Z, color: 0x38bdf8, scale: 6.5 });
    this.pushVfx({ kind: "heart_bloom", x: PUPPY_BOX_X, y: 2.2, z: PUPPY_BOX_Z, color: 0xff9ed2, scale: 6.5 });
    this.dialogue = {
      speaker: "John's After-School Puppy",
      text: "Woof-wiggle! Hi John and Luke! I'm John's black-and-white 3D flexi Puppy from after school! Press L or E near me anytime to rub my white belly!",
      portrait: "img/puppy_belly.jpg",
      accent: "#7dd3fc"
    };
    this.snowballToast = "SURPRISE!! John's After-School 3D Flexi Puppy joined Saber & the Squad!";
    this.snowballToastTimer = 4.4;
  }

  wigglePuppy(): void {
    if (this.phase !== "explore" && this.phase !== "tree_finale") return;
    if (!this.puppyUnlocked) {
      this.unlockJohnPuppy();
      return;
    }
    this.puppyWiggleTimer = 2.8;
    this.puppyWiggles += 1;
    this.saveDirty = true;
    this.setPuppyBubble("Woof-wiggle! Belly rubs!", 2.8);
    this.pushSound("puppy_yip");
    this.pushSound("bell");
    this.pushVfx({
      kind: "heart_bloom",
      x: this.puppyPose.x,
      y: 1.35,
      z: this.puppyPose.z,
      color: 0xff9ed2,
      scale: 4.5
    });
    this.pushVfx({
      kind: "burst",
      x: this.puppyPose.x,
      y: 0.9,
      z: this.puppyPose.z,
      color: 0x7dd3fc,
      scale: 2.8
    });
    this.snowballToast = `WOOF-WIGGLE! Puppy rolls belly-up & wags his flexi tail! (Belly Rubs: ${this.puppyWiggles})`;
    this.snowballToastTimer = 3.0;
  }

  openJukebox(): void {
    if (this.phase !== "explore" && this.phase !== "tree_finale") return;
    this.jukeboxOpen = true;
    this.foosballOpen = false;
    this.photoMode = false;
    this.dialogue = null;
    this.pushSound("bell");
    this.pushVfx({ kind: "shockwave", x: JUKEBOX_X, y: 1.0, z: JUKEBOX_Z, color: 0xffd76a, scale: 5.5 });
  }

  closeJukebox(): void {
    this.jukeboxOpen = false;
    this.rhythmActive = false;
  }

  startBellRhythmGame(): void {
    this.jukeboxOpen = true;
    this.rhythmActive = true;
    this.rhythmBeatIndex = 0;
    this.rhythmTotalBeats = 8;
    this.rhythmCursor = 0;
    this.rhythmScore = 0;
    this.rhythmFeedback = "Tap RING BELL when the Golden Star enters the center!";
    this.pushSound("bell");
    this.pushSound("discover");
  }

  tapRhythmBell(): "perfect" | "good" | "miss" {
    if (!this.rhythmActive) {
      this.startBellRhythmGame();
      return "good";
    }
    const dist = Math.abs(this.rhythmCursor - 0.5);
    let result: "perfect" | "good" | "miss" = "miss";
    if (dist <= 0.14) {
      result = "perfect";
      this.rhythmScore += 2;
      this.rhythmFeedback = `PERFECT JINGLE! +2 (Score: ${this.rhythmScore})`;
      this.pushSound("bell");
      this.pushSound("collect");
    } else if (dist <= 0.28) {
      result = "good";
      this.rhythmScore += 1;
      this.rhythmFeedback = `NICE CHIME! +1 (Score: ${this.rhythmScore})`;
      this.pushSound("bell");
    } else {
      result = "miss";
      this.rhythmFeedback = `Keep the Christmas beat! (Score: ${this.rhythmScore})`;
      this.pushSound("bell_oops");
    }
    this.advanceRhythmBeat();
    return result;
  }

  private advanceRhythmBeat(): void {
    this.rhythmBeatIndex += 1;
    this.rhythmCursor = 0;
    if (this.rhythmBeatIndex >= this.rhythmTotalBeats) {
      this.rhythmActive = false;
      if (this.rhythmScore > this.rhythmBestScore) {
        this.rhythmBestScore = this.rhythmScore;
      }
      this.rhythmFireworksTimer = 4.6;
      this.saveDirty = true;
      this.pushSound("finale_fanfare");
      this.pushSound("quest_complete");
      this.pushVfx({ kind: "heart_bloom", x: JUKEBOX_X, y: 12.0, z: JUKEBOX_Z, color: 0xffd76a, scale: 9.0 });
      this.rhythmFeedback = `ENCORE!! Final Score: ${this.rhythmScore}/${this.rhythmTotalBeats * 2} (Best: ${this.rhythmBestScore})!`;
      this.snowballToast = `JUKEBOX RHYTHM STAR!! Scored ${this.rhythmScore} points! Plaza Fireworks!`;
      this.snowballToastTimer = 4.2;
    }
  }

  startChristmasParade(): void {
    if (this.phase !== "explore" && this.phase !== "tree_finale") return;
    this.phase = "parade";
    this.jukeboxOpen = false;
    this.foosballOpen = false;
    this.saberRideActive = false;
    this.paradeTimer = 30.0;
    this.paradeAngle = 0;
    this.paradesWatched += 1;
    this.saveDirty = true;
    this.currentZone = "plaza";
    this.dialogue = null;
    this.setSaberBubble("CHRISTMAS PARADE!!", 4.0);
    this.pushSound("finale_fanfare");
    this.pushSound("sleigh_takeoff");
    this.pushSound("train_whistle");
    this.pushVfx({ kind: "shockwave", x: 0, y: 1.2, z: 0, color: 0xffd76a, scale: 12.0 });
    this.pushVfx({ kind: "heart_bloom", x: 0, y: 16.0, z: 0, color: 0xff4b77, scale: 10.5 });
    this.snowballToast =
      "CHRISTMAS EVE GRAND FIREWORKS PARADE!! Santa, Rudolph, Pokemon, Sonic & Giant Saber march! (E to exit)";
    this.snowballToastTimer = 4.8;
  }

  endChristmasParade(): void {
    if (this.phase !== "parade") return;
    this.phase = "explore";
    this.photoMode = false;
    this.x = 0;
    this.z = 12.5;
    this.jumpY = 0;
    this.jumpVy = 0;
    this.bridgeY = 0;
    this.yaw = DEFAULT_YAW;
    this.pitch = 0.04;
    this.currentZone = "plaza";
    this.pushSound("discover");
    this.snowballToast = "What a magical 2026 Christmas Eve Parade! Back to Snowflake Village Plaza!";
    this.snowballToastTimer = 3.0;
  }

  placeSnowFortBlock(): boolean {
    if (Math.hypot(this.x - SNOW_FORT_X, this.z - SNOW_FORT_Z) > SNOW_FORT_RADIUS + 1.2) {
      return false;
    }
    const fwdX = Math.sin(this.yaw);
    const fwdZ = -Math.cos(this.yaw);
    const rawX = this.x + fwdX * 2.1;
    const rawZ = this.z + fwdZ * 2.1;
    const gx = Math.round(rawX / 1.25) * 1.25;
    const gz = Math.round(rawZ / 1.25) * 1.25;
    if (Math.hypot(gx - SNOW_FORT_X, gz - SNOW_FORT_Z) > SNOW_FORT_RADIUS) {
      return false;
    }
    // Automatically stack up to 3 blocks high at the same grid cell!
    let highestY = -0.5;
    for (const blk of this.snowFortBlocks) {
      if (Math.abs(blk.x - gx) < 0.3 && Math.abs(blk.z - gz) < 0.3 && blk.y > highestY) {
        highestY = blk.y;
      }
    }
    const nextY = highestY + 1.0;
    if (nextY > 2.6) {
      return false;
    }
    const colors = [0xf4f9ff, 0xe0f2fe, 0xdbeafe];
    this.snowFortBlocks.push({
      id: this.nextProjectileId++,
      x: gx,
      y: nextY,
      z: gz,
      color: colors[this.fortBlocksBuilt % colors.length]
    });
    if (this.snowFortBlocks.length > 24) {
      this.snowFortBlocks.shift();
    }
    this.fortBlocksBuilt += 1;
    this.saveDirty = true;
    this.pushSound("collect");
    this.pushVfx({ kind: "voxel_snow_burst", x: gx, y: nextY, z: gz, color: 0xbae6fd, scale: 2.6 });
    this.snowballToast =
      this.fortBlocksBuilt === 3
        ? "SNOW FORT ARCHITECT! 3 Snow Blocks stacked - Luke can blast them with snowballs!"
        : `Stacked Snow Fort Block #${this.fortBlocksBuilt}! (Stack up to 3 high!)`;
    this.snowballToastTimer = 2.6;
    return true;
  }

  triggerEmote(): void {
    if (
      this.phase !== "explore" &&
      this.phase !== "grinch_showdown" &&
      this.phase !== "tree_finale"
    ) {
      return;
    }
    this.emoteTimer = 2.4;
    if (this.puppyUnlocked) {
      this.puppyWiggleTimer = Math.max(this.puppyWiggleTimer, 2.4);
      this.setPuppyBubble("Woof-dance!", 2.4);
      this.pushSound("puppy_yip");
    }
    this.pushSound("bell");
    this.pushSound("saber_roar");
    this.pushVfx({
      kind: "voxel_snow_burst",
      x: this.x,
      y: 1.5 + this.bridgeY + this.jumpY,
      z: this.z,
      color: 0xffd76a,
      scale: 3.4
    });
    this.pushVfx({
      kind: "burst",
      x: this.x,
      y: 2.0 + this.bridgeY + this.jumpY,
      z: this.z,
      color: 0xff9ed2,
      scale: 3.2
    });
    this.snowballToast = "PARTY DANCE! John, Luke & Saber bust a festive Christmas move!";
    this.snowballToastTimer = 2.6;
  }

  triggerPartyShower(): void {
    if (
      this.phase !== "explore" &&
      this.phase !== "grinch_showdown" &&
      this.phase !== "tree_finale"
    ) {
      return;
    }
    this.partyShowerTimer = 6.0;
    this.partySnowTimer = 0.08;
    this.partyCount += 1;
    this.rainbowSnowTimer = Math.max(this.rainbowSnowTimer, 8.0);
    this.emoteTimer = Math.max(this.emoteTimer, 2.4);
    this.pushSound("finale_fanfare");
    this.pushSound("bell");
    this.pushSound("saber_roar");
    this.pushVfx({
      kind: "shockwave",
      x: this.x,
      y: 0.9 + this.bridgeY,
      z: this.z,
      color: 0xffd76a,
      scale: 8.0
    });
    this.pushVfx({
      kind: "heart_bloom",
      x: this.x,
      y: 12.0,
      z: this.z,
      color: 0xff4b77,
      scale: 9.0
    });
    this.pushVfx({
      kind: "voxel_snow_burst",
      x: this.x,
      y: 2.2 + this.bridgeY,
      z: this.z,
      color: 0x38bdf8,
      scale: 4.5
    });
    this.snowballToast =
      "SNOWBALL PARTY SHOWER!! Rainbow Snowflakes, Fireworks & All Friends Cheer!";
    this.snowballToastTimer = 4.2;
  }

  buySafewayHotCocoa(): void {
    this.safewayCocoaBought = true;
    this.cocoaSteamTimer = 8.0;
    this.cocoaSteamVfxTimer = 0.08;
    this.speedBoostTimer = Math.max(this.speedBoostTimer, 8.0);
    this.saveDirty = true;
    this.pushSound("collect");
    this.pushSound("bell");
    this.pushVfx({
      kind: "shockwave",
      x: FOSTER_SAFEWAY_X,
      y: 0.6,
      z: FOSTER_SAFEWAY_Z,
      color: 0xffc857,
      scale: 5.0
    });
    this.pushVfx({
      kind: "burst",
      x: this.x,
      y: 2.2 + this.bridgeY,
      z: this.z,
      color: 0xffd76a,
      scale: 3.4
    });
    this.snowballToast = "YUM! Warm Safeway Hot Cocoa & Gingerbread Cookies! 8s Cozy Turbo Boost!";
    this.snowballToastTimer = 3.8;
  }

  startIceSlide(): void {
    if (this.phase !== "explore" && this.phase !== "tree_finale") return;
    this.saberRideActive = false;
    this.phase = "ice_slide";
    this.photoMode = false;
    this.iceSlideProgress = 0;
    this.slideSprayTimer = 0.08;
    this.x = ICE_SLIDE_X;
    this.z = ICE_SLIDE_TOP_Z;
    this.jumpY = ICE_SLIDE_TOP_Y;
    this.jumpVy = 0;
    this.yaw = Math.PI; // Facing South straight down the glistening Candy Cane Ice Slide!
    this.pitch = -0.16;
    this.dialogue = null;
    this.pushSound("cartoon_zip");
    this.pushVfx({
      kind: "shockwave",
      x: ICE_SLIDE_X,
      y: ICE_SLIDE_TOP_Y,
      z: ICE_SLIDE_TOP_Z,
      color: 0xff4b5c,
      scale: 4.5
    });
    this.snowballToast = "WHEEE! Zooming down the Candy Cane Ice Slide!";
    this.snowballToastTimer = 2.6;
  }

  setPhotoMode(enabled: boolean): void {
    if (
      enabled &&
      this.phase !== "explore" &&
      this.phase !== "grinch_showdown" &&
      this.phase !== "sleigh_tour" &&
      this.phase !== "train_ride" &&
      this.phase !== "boat_ride" &&
      this.phase !== "parade"
    ) {
      return;
    }
    this.photoMode = enabled;
    if (enabled) {
      this.dialogue = null;
      this.pushSound("discover");
    }
  }

  togglePhotoMode(): boolean {
    this.setPhotoMode(!this.photoMode);
    return this.photoMode;
  }

  getPolarTrainPos(): { x: number; z: number } {
    return {
      x: Math.cos(this.trainAngle) * POLAR_TRAIN_RADIUS,
      z: Math.sin(this.trainAngle) * POLAR_TRAIN_RADIUS
    };
  }

  startTrainRide(): void {
    if (this.phase !== "explore" && this.phase !== "tree_finale") return;
    this.saberRideActive = false;
    const trainPos = this.getPolarTrainPos();
    this.trainWaved = true;
    this.saveDirty = true;
    this.phase = "train_ride";
    this.pushSound("train_whistle");
    this.pushVfx({ kind: "burst", x: trainPos.x, y: 2.6, z: trainPos.z, color: 0xffd76a, scale: 3.8 });
    this.pushVfx({ kind: "voxel_snow_burst", x: trainPos.x, y: 2.8, z: trainPos.z, color: 0xffffff, scale: 3.0 });
    this.dialogue = {
      speaker: "Polar Express",
      text: "CHOO-CHOO! All aboard! Enjoy the cozy Polar Express lantern ride around Snowflake Tree - press E anytime to hop off!",
      portrait: "img/christmas_tree.jpg",
      accent: "#ffd76a"
    };
    this.snowballToast = "CHOO-CHOO! Riding the Polar Express around Snowflake Village Plaza!";
    this.snowballToastTimer = 3.2;
  }

  endTrainRide(): void {
    if (this.phase !== "train_ride") return;
    const coachAngle = this.trainAngle - 0.19;
    this.phase = "explore";
    this.photoMode = false;
    this.x = Math.cos(coachAngle) * (POLAR_TRAIN_RADIUS - 2.6);
    this.z = Math.sin(coachAngle) * (POLAR_TRAIN_RADIUS - 2.6);
    this.jumpY = 0;
    this.jumpVy = 0;
    this.currentZone = "plaza";
    this.dialogue = null;
    this.snowballToast = "Hopped off the Polar Express back onto Snowflake Village Plaza!";
    this.snowballToastTimer = 2.6;
    this.pushSound("discover");
  }

  startBoatRide(): void {
    if (this.phase !== "explore" && this.phase !== "tree_finale") return;
    this.saberRideActive = false;
    this.phase = "boat_ride";
    this.boatAngle = 2.35;
    this.boatWakeTimer = 0.12;
    this.boatRidden = true;
    this.saveDirty = true;
    this.currentZone = "foster_city";
    this.discoveredZones.add("foster_city");
    this.pushSound("bell");
    this.pushSound("collect");
    this.pushVfx({ kind: "shockwave", x: FOSTER_DOCK_X, y: 0.4, z: FOSTER_DOCK_Z, color: 0x2dd4bf, scale: 5.5 });
    this.dialogue = {
      speaker: "Saber",
      text: "ROAR-meow! Ahoy! Sailing the Foster City Lagoon right under the famous arched bridge! Press E anytime to return to the dock!",
      portrait: "img/saber_side.jpg",
      accent: "#2dd4bf"
    };
    this.snowballToast = "AHOY! Sailing the Foster City Lagoon Christmas Sailboat!";
    this.snowballToastTimer = 3.2;
  }

  endBoatRide(): void {
    if (this.phase !== "boat_ride") return;
    this.phase = "explore";
    this.photoMode = false;
    this.x = FOSTER_DOCK_X - 1.2;
    this.z = FOSTER_DOCK_Z + 1.2;
    this.jumpY = 0;
    this.jumpVy = 0;
    this.bridgeY = 0;
    this.currentZone = "foster_city";
    this.dialogue = null;
    this.snowballToast = "Docked smoothly back at the Foster City Lagoon pier!";
    this.snowballToastTimer = 2.6;
    this.pushSound("discover");
  }

  startSleighTour(): void {
    if (this.phase !== "explore" && this.phase !== "tree_finale") return;
    this.saberRideActive = false;
    this.phase = "sleigh_tour";
    this.sleighTourAngle = 0;
    this.sleighGiftsDelivered = 0;
    this.droppedGifts = [];
    this.tourSparkleTimer = 0.1;
    this.dialogue = {
      speaker: "Santa",
      text: "Ho ho ho! Press Space (or Drop Gift) to parachute presents onto the 6 glowing golden chimneys below! Press E anytime to land!",
      portrait: "img/rudolph_jingle.jpg",
      accent: "#ffd76a"
    };
    this.pushSound("sleigh_takeoff");
    this.pushVfx({ kind: "shockwave", x: this.x, y: 2.0, z: this.z, color: 0xffd76a, scale: 7 });
  }

  dropSleighGift(): void {
    if (this.phase !== "sleigh_tour" || this.actionCooldown > 0) return;
    this.actionCooldown = 0.45;
    const tourY = 12.8 + Math.sin(this.sleighTourAngle * 2) * 2.4;
    const colors = [0xd92638, 0x2b8a3e, 0x2563eb, 0xe89b1e, 0x9b5de5];
    const color = colors[this.nextProjectileId % colors.length];
    this.droppedGifts.push({
      id: this.nextProjectileId++,
      x: this.x,
      y: tourY - 0.6,
      z: this.z,
      vy: -9.6,
      color,
      life: 0
    });
    this.pushSound("snowball");
    this.pushVfx({ kind: "burst", x: this.x, y: tourY - 0.6, z: this.z, color: 0xffd76a, scale: 2.2 });
  }

  endSleighTour(): void {
    if (this.phase !== "sleigh_tour") return;
    this.phase = "explore";
    this.x = 0;
    this.z = 12.0;
    this.jumpY = 0;
    this.jumpVy = 0;
    this.yaw = DEFAULT_YAW;
    this.pitch = 0.04;
    this.currentZone = "plaza";
    this.dialogue = null;
    this.snowballToast = "Sleigh landed smoothly back at Snowflake Village Plaza!";
    this.snowballToastTimer = 2.8;
    this.pushSound("discover");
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
    this.saberRoarTimer = 1.0;
    this.setSaberBubble("Follow my pawprints!", 3.2);
    this.dialogue = {
      speaker: "Saber",
      text: this.getContextualHintText(nextZone, spec.hintText),
      portrait: "img/saber_closeup.jpg",
      accent: spec.beaconHex
    };
    this.pushSound("saber_roar");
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
    this.activeComboShow = 0;
    this.comboShowTimer = 0;
    this.cannonWrapped = false;
    this.grinchTosses = [];
    this.grinchTossTimer = 2.6;
    this.saberRideActive = false;
    this.saberRideScale = 1;
    if (this.coopMode) this.placeLukeBesideJohn();
    this.setupGrinchRoundTargets(1);
    this.dialogue = STORY_CARDS.act5_intro;
    this.pushSound("discover");
  }

  triggerSquadCombo(index: 1 | 2 | 3): boolean {
    if (this.phase !== "grinch_showdown" || this.comboReadyIndex !== index) return false;

    this.comboReadyIndex = 0;
    this.activeComboShow = index;
    this.comboShowTimer = 3.5;
    if (index !== 3) this.pushSound("combo_blast");

    if (index === 1) {
      this.grumpyMeter = 66;
      this.pushSound("fire_melt");
      this.pushVfx({ kind: "combo_beam", x: 0, y: 3.4, z: -104, color: 0xff8c2b, scale: 8 });
      this.pushVfx({ kind: "shockwave", x: 0, y: 2.5, z: -104, color: 0xff9ed2, scale: 10 });
      this.grinchRound = 2;
      this.setupGrinchRoundTargets(2);
      this.dialogue = STORY_CARDS.act5_round2_start;
    } else if (index === 2) {
      this.grumpyMeter = 33;
      this.cannonWrapped = true;
      this.pushSound("cartoon_zip");
      this.pushSound("hippo_boing");
      this.pushVfx({ kind: "combo_beam", x: 0, y: 3.4, z: -104, color: 0xffa63d, scale: 8 });
      this.pushVfx({ kind: "burst", x: 3.6, y: 2.6, z: -103.5, color: 0xff4b5c, scale: 6 });
      this.grinchRound = 3;
      this.setupGrinchRoundTargets(3);
      this.dialogue = STORY_CARDS.act5_round3_start;
    } else {
      this.grumpyMeter = 0;
      this.ornamentsCollected.add("ornament_crystal");
      this.finaleUnlocked = true;
      this.updateGoldenCrownFlag();
      this.phase = "tree_finale";
      this.activeComboShow = 0;
      this.comboShowTimer = 0;
      this.finaleSeconds = -CUE_LEAD;
      this.snowballs = [];
      this.photoMode = false;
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
    if (this.phase === "tree_finale") {
      this.finaleSeconds = Math.min(FINALE_LENGTH, this.finaleSeconds + Math.max(0, dtRaw));
      return;
    }
    this.celebrationTime = Math.max(0, this.celebrationTime - dt);

    const merged: FpsInput = {
      forward: input.forward ?? 0,
      strafe: input.strafe ?? 0,
      turnDelta: input.turnDelta ?? 0,
      pitchDelta: input.pitchDelta ?? 0,
      action: input.action ?? false,
      swapHero: input.swapHero ?? false,
      interact: input.interact ?? false,
      askSaber: input.askSaber ?? false,
      emote: input.emote ?? false,
      comboIndex: input.comboIndex ?? 0,
      p2Forward: input.p2Forward ?? 0,
      p2Strafe: input.p2Strafe ?? 0,
      p2TurnDelta: input.p2TurnDelta ?? 0,
      p2Action: input.p2Action ?? false
    };

    const swapPressed = merged.swapHero && !this.prevSwap;
    const actionPressed = merged.action && !this.prevAction;
    const p2ActionPressed = Boolean(merged.p2Action) && !this.prevP2Action;
    const interactPressed = merged.interact && !this.prevInteract;
    const saberPressed = merged.askSaber && !this.prevSaber;
    const emotePressed = Boolean(merged.emote) && !this.prevEmote;

    this.prevSwap = merged.swapHero;
    this.prevAction = merged.action;
    this.prevP2Action = Boolean(merged.p2Action);
    this.prevInteract = merged.interact;
    this.prevSaber = merged.askSaber;
    this.prevEmote = Boolean(merged.emote);

    this.scanPulse = Math.max(0, this.scanPulse - dt * 1.45);
    this.toolSwing = Math.max(0, this.toolSwing - dt * 3.2);
    this.actionCooldown = Math.max(0, this.actionCooldown - dt);
    this.p2ToolSwing = Math.max(0, this.p2ToolSwing - dt * 3.2);
    this.p2ActionCooldown = Math.max(0, this.p2ActionCooldown - dt);
    this.saberHintTimer = Math.max(0, this.saberHintTimer - dt);
    this.giggleWiggleTimer = Math.max(0, this.giggleWiggleTimer - dt);
    this.comboShowTimer = Math.max(0, this.comboShowTimer - dt);
    if (this.comboShowTimer <= 0) {
      this.activeComboShow = 0;
    }
    this.snowballToastTimer = Math.max(0, this.snowballToastTimer - dt);
    if (this.snowballToastTimer <= 0) {
      this.snowballToast = null;
    }
    this.speedBoostTimer = Math.max(0, this.speedBoostTimer - dt);
    this.seattleFireworksTimer = Math.max(0, this.seattleFireworksTimer - dt);
    this.japanBuddyCheerTimer = Math.max(0, this.japanBuddyCheerTimer - dt);
    this.rainbowSnowTimer = Math.max(0, this.rainbowSnowTimer - dt);
    this.rangeFireworksTimer = Math.max(0, this.rangeFireworksTimer - dt);
    this.manualFireworksTimer = Math.max(0, this.manualFireworksTimer - dt);
    this.fosterFireworksTimer = Math.max(0, this.fosterFireworksTimer - dt);
    this.geeseHonkTimer = Math.max(0, this.geeseHonkTimer - dt);
    this.churchChimesTimer = Math.max(0, this.churchChimesTimer - dt);
    this.churchChoirSingTimer = Math.max(0, this.churchChoirSingTimer - dt);
    this.foosballWinFireworksTimer = Math.max(0, this.foosballWinFireworksTimer - dt);
    this.worldTourFireworksTimer = Math.max(0, this.worldTourFireworksTimer - dt);
    this.soccerWinFireworksTimer = Math.max(0, this.soccerWinFireworksTimer - dt);
    this.rudolphCarrotCheerTimer = Math.max(0, this.rudolphCarrotCheerTimer - dt);
    this.santaWrapAnimTimer = Math.max(0, this.santaWrapAnimTimer - dt);
    this.cheeseCatapultTimer = Math.max(0, this.cheeseCatapultTimer - dt);
    this.saberTrickTimer = Math.max(0, this.saberTrickTimer - dt);
    this.saberPetTimer = Math.max(0, this.saberPetTimer - dt);
    this.saberTreatTimer = Math.max(0, this.saberTreatTimer - dt);
    this.saberRoarTimer = Math.max(0, this.saberRoarTimer - dt);
    if (this.saberActiveTrickTimer > 0) {
      this.saberActiveTrickTimer = Math.max(0, this.saberActiveTrickTimer - dt);
      if (this.saberActiveTrickTimer <= 0) {
        this.saberActiveTrick = null;
      }
    }
    if (this.saberBubbleTimer > 0) {
      this.saberBubbleTimer = Math.max(0, this.saberBubbleTimer - dt);
      if (this.saberBubbleTimer <= 0) {
        this.saberBubbleText = null;
      }
    }
    this.puppyWiggleTimer = Math.max(0, this.puppyWiggleTimer - dt);
    this.puppyCheerTimer = Math.max(0, this.puppyCheerTimer - dt);
    if (this.puppyUnlocked && this.puppyBoxOpenAnim < 1) {
      this.puppyBoxOpenAnim = Math.min(1, this.puppyBoxOpenAnim + dt * 2.5);
    }
    if (this.puppyBubbleTimer > 0) {
      this.puppyBubbleTimer = Math.max(0, this.puppyBubbleTimer - dt);
      if (this.puppyBubbleTimer <= 0) {
        this.puppyBubbleText = null;
      }
    }
    const targetFlap = this.johnHouseOpened ? 1 : 0;
    this.johnHouseFlapAngle += (targetFlap - this.johnHouseFlapAngle) * Math.min(1, dt * 5.2);
    this.johnHouseClockTimer = Math.max(0, this.johnHouseClockTimer - dt);
    this.johnHouseOvenSteamTimer = Math.max(0, this.johnHouseOvenSteamTimer - dt);
    this.johnHouseMailboxTimer = Math.max(0, this.johnHouseMailboxTimer - dt);
    this.johnHouseTrashTimer = Math.max(0, this.johnHouseTrashTimer - dt);
    this.penguinSlideTimer = Math.max(0, this.penguinSlideTimer - dt);
    this.penguinCheerTimer = Math.max(0, this.penguinCheerTimer - dt);
    for (let i = 0; i < this.penguinTargetSpinTimers.length; i += 1) {
      this.penguinTargetSpinTimers[i] = Math.max(0, this.penguinTargetSpinTimers[i] - dt);
    }
    if (this.penguinBubbleTimer > 0) {
      this.penguinBubbleTimer = Math.max(0, this.penguinBubbleTimer - dt);
      if (this.penguinBubbleTimer <= 0) {
        this.penguinBubbleText = null;
      }
    }
    const targetSaberScale = this.saberRideActive ? 2.15 : 1.0;
    this.saberRideScale += (targetSaberScale - this.saberRideScale) * Math.min(1, dt * 6.5);
    this.saberHuntFireworksTimer = Math.max(0, this.saberHuntFireworksTimer - dt);
    this.rhythmFireworksTimer = Math.max(0, this.rhythmFireworksTimer - dt);
    if (this.rhythmActive) {
      this.rhythmCursor += dt * 0.78;
      if (this.rhythmCursor >= 1.0) {
        this.rhythmFeedback = `Missed a beat! Keep ringing! (Score: ${this.rhythmScore})`;
        this.advanceRhythmBeat();
      }
    }
    this.partyShowerTimer = Math.max(0, this.partyShowerTimer - dt);
    if (this.soccerMatchActive && this.phase === "explore") {
      this.soccerMatchTimer = Math.max(0, this.soccerMatchTimer - dt);
      if (this.soccerMatchTimer <= 0) {
        this.soccerMatchActive = false;
        const totalGoals = this.soccerMatchJohnGoals + this.soccerMatchLukeGoals;
        if (totalGoals > this.soccerBestMatchGoals) {
          this.soccerBestMatchGoals = totalGoals;
        }
        this.soccerWinFireworksTimer = 4.8;
        this.saveDirty = true;
        this.pushSound("finale_fanfare");
        this.pushSound("quest_complete");
        this.pushVfx({
          kind: "heart_bloom",
          x: FOSTER_SOCCER_X,
          y: 12.0,
          z: FOSTER_SOCCER_Z,
          color: 0x4ade80,
          scale: 9.0
        });
        const winner =
          this.soccerMatchJohnGoals > this.soccerMatchLukeGoals
            ? "JOHN WINS!"
            : this.soccerMatchLukeGoals > this.soccerMatchJohnGoals
              ? "LUKE WINS!"
              : "TIE GAME - GREAT TEAMWORK!";
        this.snowballToast =
          `FULL TIME! ${winner} (John ${this.soccerMatchJohnGoals} - Luke ${this.soccerMatchLukeGoals} | Best: ${this.soccerBestMatchGoals})`;
        this.snowballToastTimer = 5.0;
      }
    }
    if (this.partyShowerTimer > 0 && this.phase === "explore") {
      this.partySnowTimer -= dt;
      if (this.partySnowTimer <= 0) {
        this.partySnowTimer = 0.32;
        const pCols = [0xff4b77, 0xffd76a, 0x38bdf8, 0x4ade80, 0xc084fc];
        const col = pCols[Math.floor(this.elapsed * 7) % pCols.length];
        const a = this.elapsed * 3.4;
        this.pushVfx({
          kind: "voxel_snow_burst",
          x: this.x + Math.cos(a) * 3.5,
          y: 4.2 + this.bridgeY,
          z: this.z + Math.sin(a) * 3.5,
          color: col,
          scale: 3.4
        });
      }
    }
    this.cocoaSteamTimer = Math.max(0, this.cocoaSteamTimer - dt);
    if (this.skyLanterns.length > 0) {
      const aliveLanterns: SkyLantern[] = [];
      for (const lan of this.skyLanterns) {
        lan.life += dt;
        lan.y += lan.vy * dt;
        lan.x += Math.sin(this.elapsed * 0.9 + lan.driftAngle) * 0.55 * dt;
        lan.z += Math.cos(this.elapsed * 0.75 + lan.driftAngle) * 0.55 * dt;
        if (lan.life < lan.maxLife) {
          aliveLanterns.push(lan);
        }
      }
      this.skyLanterns = aliveLanterns;
    }
    this.emoteTimer = Math.max(0, this.emoteTimer - dt);
    if (this.cocoaSteamTimer > 0 && (this.phase === "explore" || this.phase === "grinch_showdown")) {
      this.cocoaSteamVfxTimer -= dt;
      if (this.cocoaSteamVfxTimer <= 0) {
        this.cocoaSteamVfxTimer = 0.24;
        this.pushVfx({
          kind: "burst",
          x: this.x,
          y: 2.35 + this.bridgeY + this.jumpY,
          z: this.z,
          color: 0xffe4a0,
          scale: 1.4
        });
      }
    }
    this.trainAngle = normalizeAngle(this.trainAngle + dt * 0.26);
    for (const rt of this.rangeTargets) {
      rt.z = rt.baseZ + Math.sin(this.elapsed * rt.slideSpeed + rt.phase) * rt.slideAmp;
      rt.spinTimer = Math.max(0, rt.spinTimer - dt);
    }
    for (const box of this.giftBoxes) {
      if (box.opened && box.openAnim < 1) {
        box.openAnim = Math.min(1, box.openAnim + dt * 2.6);
      }
    }
    if (this.seattleLapActive && this.phase === "explore") {
      this.seattleLapTime += dt;
    }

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

    if (this.phase === "sleigh_tour") {
      this.sleighTourAngle += dt * 0.24;
      const tourR = 34.0;
      const a = this.sleighTourAngle;
      this.x = Math.sin(a) * tourR;
      this.z = Math.cos(a) * tourR;
      this.yaw = normalizeAngle(Math.atan2(Math.cos(a), Math.sin(a)));
      this.pitch = -0.14;
      this.tourSparkleTimer -= dt;
      if (this.tourSparkleTimer <= 0) {
        this.tourSparkleTimer = 0.22;
        this.pushVfx({
          kind: "burst",
          x: this.x,
          y: 12.8 + Math.sin(a * 2) * 2.4,
          z: this.z,
          color: 0xffd76a,
          scale: 2.0
        });
      }
      if (actionPressed && this.actionCooldown <= 0) {
        this.dropSleighGift();
      }
      if (this.droppedGifts.length > 0) {
        const aliveGifts: DroppedGift[] = [];
        for (const g of this.droppedGifts) {
          g.life += dt;
          g.y += g.vy * dt;
          if (g.y <= 3.6) {
            let hitChimney = null as (typeof SLEIGH_CHIMNEYS)[number] | null;
            for (const chim of SLEIGH_CHIMNEYS) {
              if (Math.hypot(g.x - chim.x, g.z - chim.z) <= 7.2) {
                hitChimney = chim;
                break;
              }
            }
            if (hitChimney) {
              this.sleighGiftsDelivered += 1;
              if (this.sleighGiftsDelivered > this.sleighBestGifts) {
                this.sleighBestGifts = this.sleighGiftsDelivered;
              }
              this.saveDirty = true;
              this.pushSound("bell");
              this.pushSound("collect");
              if (this.sleighGiftsDelivered % 3 === 0) {
                this.pushSound("finale_fanfare");
              }
              this.pushVfx({
                kind: "heart_bloom",
                x: hitChimney.x,
                y: 5.5,
                z: hitChimney.z,
                color: 0xffd76a,
                scale: 8.0
              });
              this.pushVfx({
                kind: "shockwave",
                x: hitChimney.x,
                y: 3.4,
                z: hitChimney.z,
                color: 0x4ade80,
                scale: 6.5
              });
              this.snowballToast = `HO-HO-HO! Gift Delivered to ${hitChimney.label}! (Score: ${this.sleighGiftsDelivered} | Best: ${this.sleighBestGifts})`;
              this.snowballToastTimer = 3.0;
            } else {
              this.pushVfx({ kind: "burst", x: g.x, y: 1.0, z: g.z, color: 0xffffff, scale: 2.5 });
              this.snowballToast =
                "Plop! Soft snow landing - drop right above the glowing golden chimney rings!";
              this.snowballToastTimer = 2.0;
            }
            continue;
          }
          if (g.life < 4.0) aliveGifts.push(g);
        }
        this.droppedGifts = aliveGifts;
      }
      if (interactPressed) {
        this.endSleighTour();
      }
      return;
    }

    if (this.phase === "train_ride") {
      const coachAngle = this.trainAngle - 0.19;
      this.x = Math.cos(coachAngle) * POLAR_TRAIN_RADIUS;
      this.z = Math.sin(coachAngle) * POLAR_TRAIN_RADIUS;
      if (this.photoMode) {
        if (merged.turnDelta !== 0) {
          this.yaw = normalizeAngle(this.yaw + merged.turnDelta);
        }
        if (merged.pitchDelta !== 0) {
          this.pitch = Math.max(MIN_PITCH, Math.min(MAX_PITCH, this.pitch + merged.pitchDelta));
        }
      } else {
        this.yaw = normalizeAngle(Math.atan2(-Math.sin(coachAngle), -Math.cos(coachAngle)));
        this.pitch = 0.04;
      }
      if (interactPressed) {
        this.endTrainRide();
      }
      return;
    }

    if (this.phase === "boat_ride") {
      this.boatAngle = normalizeAngle(this.boatAngle + dt * 0.34);
      const sailR = 8.4;
      const a = this.boatAngle;
      this.x = FOSTER_CITY_X + Math.cos(a) * sailR;
      this.z = FOSTER_CITY_Z + Math.sin(a) * sailR;
      this.bridgeY = 0;
      if (this.photoMode) {
        if (merged.turnDelta !== 0) {
          this.yaw = normalizeAngle(this.yaw + merged.turnDelta);
        }
        if (merged.pitchDelta !== 0) {
          this.pitch = Math.max(MIN_PITCH, Math.min(MAX_PITCH, this.pitch + merged.pitchDelta));
        }
      } else {
        this.yaw = normalizeAngle(Math.atan2(-Math.sin(a), -Math.cos(a)));
        this.pitch = 0.04;
      }
      this.boatWakeTimer -= dt;
      if (this.boatWakeTimer <= 0) {
        this.boatWakeTimer = 0.18;
        this.pushVfx({
          kind: "burst",
          x: this.x,
          y: 0.28,
          z: this.z,
          color: 0x99f6e4,
          scale: 1.5
        });
      }
      if (interactPressed) {
        this.endBoatRide();
      }
      return;
    }

    if (this.phase === "ice_slide") {
      // Smoothly accelerate down the Candy Cane Ice Slide and launch off the golden ski-jump ramp!
      this.iceSlideProgress = Math.min(1, this.iceSlideProgress + dt * (0.34 + this.iceSlideProgress * 0.32));
      const t = this.iceSlideProgress;
      this.x = ICE_SLIDE_X;
      this.z = ICE_SLIDE_TOP_Z + t * (ICE_SLIDE_BOT_Z - ICE_SLIDE_TOP_Z);
      // Graceful curved chute slope curving slightly upward at the final ski-jump lip!
      const baseSlopeY = ICE_SLIDE_TOP_Y * Math.pow(1 - t, 1.35) + 0.85;
      const lipLift = t > 0.85 ? ((t - 0.85) / 0.15) * 0.65 : 0;
      this.jumpY = baseSlopeY + lipLift;
      this.yaw = Math.PI;
      this.pitch = t > 0.82 ? 0.14 : -0.14;

      this.slideSprayTimer -= dt;
      if (this.slideSprayTimer <= 0) {
        this.slideSprayTimer = 0.09;
        this.pushVfx({
          kind: "burst",
          x: this.x,
          y: this.jumpY + 0.2,
          z: this.z - 0.6,
          color: t > 0.5 ? 0x38bdf8 : 0xff4b5c,
          scale: 1.8
        });
      }

      if (this.iceSlideProgress >= 1) {
        this.phase = "explore";
        this.slidesRidden += 1;
        this.saveDirty = true;
        this.z = ICE_SLIDE_BOT_Z + 1.4;
        this.jumpY = 1.65;
        this.jumpVy = 13.4;
        this.speedBoostTimer = Math.max(this.speedBoostTimer, 3.8);
        this.pushSound("hippo_boing");
        this.pushSound("sonic_ring");
        this.pushVfx({ kind: "shockwave", x: this.x, y: 1.6, z: this.z, color: 0xffd76a, scale: 6.5 });
        this.pushVfx({ kind: "heart_bloom", x: this.x, y: 3.5, z: this.z, color: 0x38bdf8, scale: 5.5 });
        this.snowballToast = `WHOOSH! Epic Candy Cane Ice Slide Launch! (Rides: ${this.slidesRidden})`;
        this.snowballToastTimer = 3.2;
      }
      return;
    }

    if (this.phase === "parade") {
      this.paradeTimer = Math.max(0, this.paradeTimer - dt);
      this.paradeAngle = normalizeAngle(this.paradeAngle + dt * 0.44);
      if (merged.turnDelta !== 0) {
        this.yaw = normalizeAngle(this.yaw + merged.turnDelta);
      }
      if (merged.pitchDelta !== 0) {
        this.pitch = Math.max(MIN_PITCH, Math.min(MAX_PITCH, this.pitch + merged.pitchDelta));
      }
      if (interactPressed || this.paradeTimer <= 0) {
        this.endChristmasParade();
      }
      return;
    }

    if (this.phase !== "explore" && this.phase !== "grinch_showdown") return;

    // Pause village movement while John & Luke play the embedded 3D Foosball Table or Christmas Jukebox!
    if (this.foosballOpen || this.jukeboxOpen) return;

    if (emotePressed) {
      this.triggerEmote();
    }

    // In Photo Mode, allow framing camera orbit (turn/pitch) while heroes strike a happy pose!
    if (this.photoMode) {
      if (merged.turnDelta !== 0) {
        this.yaw = normalizeAngle(this.yaw + merged.turnDelta);
      }
      if (merged.pitchDelta !== 0) {
        this.pitch = Math.max(MIN_PITCH, Math.min(MAX_PITCH, this.pitch + merged.pitchDelta));
      }
      return;
    }

    if (swapPressed) this.swapHero();
    if (saberPressed) this.askSaberForHint();
    if (merged.comboIndex !== 0) {
      if (this.triggerSquadCombo(merged.comboIndex) && merged.comboIndex === 3) return;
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
    const onIceRink =
      this.phase === "explore" &&
      Math.hypot(this.x - ICE_RINK_X, this.z - ICE_RINK_Z) <= ICE_RINK_RADIUS;

    if (onIceRink) {
      if (!this.isSkating) {
        this.isSkating = true;
        if (!this.skatedOnRink) {
          this.skatedOnRink = true;
          this.saveDirty = true;
          this.pushSound("bell");
          this.snowballToast = "WHEEE! Gliding on the Starlight Ice Skating Rink!";
          this.snowballToastTimer = 2.6;
        }
      }
      const boost = (this.speedBoostTimer > 0 ? 1.55 : 1.0) * 1.22;
      const clampedFwd = Math.max(-1, Math.min(1, merged.forward));
      const clampedStrafe = Math.max(-1, Math.min(1, merged.strafe));
      const targetVx = fwdX * clampedFwd * WALK_SPEED * boost + rightX * clampedStrafe * STRAFE_SPEED * boost;
      const targetVz = fwdZ * clampedFwd * WALK_SPEED * boost + rightZ * clampedStrafe * STRAFE_SPEED * boost;

      if (moveMag > 0.01) {
        const accel = Math.min(1, dt * 4.2);
        this.skateVx += (targetVx - this.skateVx) * accel;
        this.skateVz += (targetVz - this.skateVz) * accel;
      } else {
        // Low-friction ice glide momentum!
        const glideKeep = Math.max(0, 1 - dt * 1.35);
        this.skateVx *= glideKeep;
        this.skateVz *= glideKeep;
      }

      const glideSpd = Math.hypot(this.skateVx, this.skateVz);
      if (glideSpd > 0.12) {
        this.x += this.skateVx * dt;
        this.z += this.skateVz * dt;
        this.resolveCollisions();
        this.walkBob += dt * 4.5;
        this.skateSparkTimer -= dt;
        if (this.skateSparkTimer <= 0 && glideSpd > 1.8) {
          this.skateSparkTimer = 0.11;
          this.pushVfx({
            kind: "burst",
            x: this.x,
            y: 0.25,
            z: this.z,
            color: 0x7dd3fc,
            scale: 1.35
          });
        }
      }
    } else {
      this.isSkating = false;
      this.skateVx = 0;
      this.skateVz = 0;
      if (moveMag > 0.01) {
        const clampedFwd = Math.max(-1, Math.min(1, merged.forward));
        const clampedStrafe = Math.max(-1, Math.min(1, merged.strafe));
        const rideMul = this.saberRideActive ? 1.75 : 1.0;
        const boost = (this.speedBoostTimer > 0 ? 1.55 : 1.0) * rideMul;
        this.x += (fwdX * clampedFwd * WALK_SPEED * boost + rightX * clampedStrafe * STRAFE_SPEED * boost) * dt;
        this.z += (fwdZ * clampedFwd * WALK_SPEED * boost + rightZ * clampedStrafe * STRAFE_SPEED * boost) * dt;
        this.resolveCollisions();
        this.walkBob += dt * (this.saberRideActive ? 13.5 : 9.5) * Math.min(1, moveMag);
        // Walking contacts come from each boot's actual animation phase.
        // The mounted pair shares one set of paws.
        if (this.saberRideActive && this.jumpY<=0 && this.jumpVy<=0) {
          this.pawStepTimer -= dt;
          if (this.pawStepTimer<=0) {
            this.pawStepTimer = 0.28;
            this.pushSound("step");
          }
        }
        if (this.saberRideActive) {
          this.saberRidePawTimer -= dt;
          if (this.saberRidePawTimer <= 0) {
            this.saberRidePawTimer = 0.14;
            this.pushVfx({
              kind: "burst",
              x: this.x - fwdX * 0.9,
              y: 0.28 + this.bridgeY + this.jumpY,
              z: this.z - fwdZ * 0.9,
              color: 0xffd76a,
              scale: 2.0
            });
          }
        }
      }
    }

    // Personalized Holiday Running / Skating Particle Trail Wardrobe!
    if (this.heroTrail !== "snow" && (moveMag > 0.1 || (this.isSkating && Math.hypot(this.skateVx, this.skateVz) > 1.2))) {
      this.trailVfxTimer -= dt;
      if (this.trailVfxTimer <= 0) {
        this.trailVfxTimer = 0.12;
        const rainbowCols = [0xff4b77, 0xffd76a, 0x38bdf8, 0x4ade80, 0xc084fc];
        const col =
          this.heroTrail === "gold_stars"
            ? 0xffd76a
            : this.heroTrail === "sakura"
              ? 0xff9ed2
              : rainbowCols[Math.floor(this.elapsed * 9) % rainbowCols.length];
        this.pushVfx({
          kind: "burst",
          x: this.x - fwdX * 0.45,
          y: 0.32 + this.bridgeY + this.jumpY,
          z: this.z - fwdZ * 0.45,
          color: col,
          scale: 1.5
        });
      }
    }

    if (this.phase === "explore") {
      if (this.johnOnHouseRoof) {
        const roofY = getJohnHouseRoofY(this.x, this.z, true);
        if (roofY > 0) {
          this.bridgeY = roofY;
        } else {
          this.johnOnHouseRoof = false;
          this.bridgeY = getFosterCityBridgeY(this.x, this.z);
          this.jumpY = Math.max(this.jumpY, 3.2);
          this.jumpVy = 0;
        }
      } else {
        this.bridgeY = getFosterCityBridgeY(this.x, this.z);
      }
      this.updateZoneAndDiscovery();
      this.updateSnowflakes();
      this.updateGingerbreadMen();
      this.updateSaberSniffHunt(dt);
      this.updateDugSnowPiles(dt);
      this.updateSonicRings(dt);
      this.updateJumpSprings(dt);
      this.updateSoccerBall(dt);
      this.updateMinecraftMobs(dt);
      this.updateReturnTosses(dt);
    } else {
      this.updateGrinchShowdownArena(dt);
    }

    // Smooth vertical jump arc physics for P1 (and P2 in 2P Co-op)
    if (this.jumpY > 0 || this.jumpVy > 0) {
      this.jumpY += this.jumpVy * dt;
      this.jumpVy -= 22.0 * dt;
      if (this.jumpY <= 0) {
        this.jumpY = 0;
        this.jumpVy = 0;
      }
    }
    if (this.p2JumpY > 0 || this.p2JumpVy > 0) {
      this.p2JumpY += this.p2JumpVy * dt;
      this.p2JumpVy -= 22.0 * dt;
      if (this.p2JumpY <= 0) {
        this.p2JumpY = 0;
        this.p2JumpVy = 0;
      }
    }

    this.updateAimTarget(fwdX, fwdZ);
    if (this.coopMode) {
      this.stepPlayer2Coop(dt, merged, p2ActionPressed);
    }
    this.updateCompanions(dt, fwdX, fwdZ, rightX, rightZ);
    this.updateProjectiles(dt);
    this.updateInteractPrompt();

    if (actionPressed && this.actionCooldown <= 0) {
      if (this.saberRideActive && this.jumpY <= 0.05) {
        this.jumpVy = 11.4;
        this.saberRoarTimer = Math.max(this.saberRoarTimer, 0.55);
        this.pushSound("hippo_boing");
        this.pushVfx({
          kind: "shockwave",
          x: this.x,
          y: 0.3 + this.bridgeY,
          z: this.z,
          color: 0xffd76a,
          scale: 4.2
        });
      }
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
      coopMode: this.coopMode,
      photoMode: this.photoMode,
      activeHero: this.activeHero,
      heroHat: this.heroHat,
      heroTrail: this.heroTrail,
      saberFetchesCompleted: this.saberFetchesCompleted,
      saberFetchActive: this.saberFetchPhase !== "idle",
      saberCostume: this.saberCostume,
      saberRideActive: this.saberRideActive,
      saberRidden: this.saberRidden,
      saberTandemRide: this.saberRideActive && this.coopMode,
      saberTandemRidden: this.saberTandemRidden,
      saberTreatsFed: this.saberTreatsFed,
      saberTricksPerformed: this.saberTricksPerformed,
      saberActiveTrick: this.saberActiveTrick,
      saberBubbleText: this.saberBubbleText,
      saberHuntActive: this.saberHuntActive,
      saberHuntTimer: this.saberHuntTimer,
      saberHuntCookiesFound: this.saberCookies.filter((c) => c.collected).length,
      saberHuntCookiesTotal: this.saberCookies.length,
      saberHuntBestTime: this.saberHuntBestTime,
      saberHuntsWon: this.saberHuntsWon,
      jukeboxOpen: this.jukeboxOpen,
      rhythmActive: this.rhythmActive,
      rhythmBeatIndex: this.rhythmBeatIndex,
      rhythmTotalBeats: this.rhythmTotalBeats,
      rhythmCursor: this.rhythmCursor,
      rhythmScore: this.rhythmScore,
      rhythmBestScore: this.rhythmBestScore,
      rhythmFeedback: this.rhythmFeedback,
      paradeTimer: this.paradeTimer,
      paradeAngle: this.paradeAngle,
      paradesWatched: this.paradesWatched,
      puppyUnlocked: this.puppyUnlocked,
      puppyWiggles: this.puppyWiggles,
      puppyBubbleText: this.puppyBubbleText,
      johnHouseOpened: this.johnHouseOpened,
      johnHouseClockRung: this.johnHouseClockRung,
      johnHouseBakeryOpen: this.johnHouseBakeryOpen,
      johnHouseBreadBaked: this.johnHouseBreadBaked,
      johnHouseMailboxChecked: this.johnHouseMailboxChecked,
      johnHouseTrashBounced: this.johnHouseTrashBounced,
      johnHouseRoofClimbed: this.johnHouseRoofClimbed,
      johnHouseSnowballsThrown: this.johnHouseSnowballsThrown,
      johnOnHouseRoof: this.johnOnHouseRoof,
      penguinZooVisited: this.penguinZooVisited,
      penguinFishFed: this.penguinFishFed,
      penguinSlides: this.penguinSlides,
      penguinTargetsHit: this.penguinTargetsHit,
      penguinBubbleText: this.penguinBubbleText,
      fortBlocksBuilt: this.fortBlocksBuilt,
      x: this.x,
      z: this.z,
      jumpY: this.jumpY,
      bridgeY: this.bridgeY,
      yaw: this.yaw,
      pitch: this.pitch,
      p2JumpY: this.p2JumpY,
      sleighTourAngle: this.sleighTourAngle,
      snowmenBuilt: this.snowmanPads.filter((p) => p.stage >= 3).length,
      snowmenTotal: this.snowmanPads.length,
      springBounces: this.springBounces,
      coopPlayed: this.coopPlayed,
      pikachuEeveeMet: this.pikachuEeveeMet,
      rainbowSnowTimer: this.rainbowSnowTimer,
      giftsOpened: this.giftBoxes.filter((g) => g.opened).length,
      giftsTotal: this.giftBoxes.length,
      rangeHits: this.rangeHits,
      sharpshooterUnlocked: this.sharpshooterUnlocked,
      trainWaved: this.trainWaved,
      isSkating: this.isSkating,
      skatedOnRink: this.skatedOnRink,
      gingerbreadFound: this.gingerbreadMen.filter((g) => g.found).length,
      gingerbreadTotal: this.gingerbreadMen.length,
      rainbowTreeShow: this.rainbowTreeShow,
      fireworksLaunched: this.fireworksLaunched,
      slidesRidden: this.slidesRidden,
      iceSlideProgress: this.iceSlideProgress,
      fosterBridgeRung: this.fosterBridgeRung,
      boatRidden: this.boatRidden,
      geeseHonked: this.geeseHonked,
      soccerGoalsScored: this.soccerGoalsScored,
      soccerJohnGoals: this.soccerJohnGoals,
      soccerLukeGoals: this.soccerLukeGoals,
      soccerMatchActive: this.soccerMatchActive,
      soccerMatchTimer: this.soccerMatchTimer,
      soccerMatchJohnGoals: this.soccerMatchJohnGoals,
      soccerMatchLukeGoals: this.soccerMatchLukeGoals,
      soccerBestMatchGoals: this.soccerBestMatchGoals,
      safewayCocoaBought: this.safewayCocoaBought,
      cocoaSteamTimer: this.cocoaSteamTimer,
      emoteTimer: this.emoteTimer,
      foosballOpen: this.foosballOpen,
      foosballPlayed: this.foosballPlayed,
      foosballWon: this.foosballWon,
      churchChimesRung: this.churchChimesRung,
      churchCandlesLit: this.churchCandlesLit,
      churchChoirSung: this.churchChoirSung,
      lanternsReleased: this.lanternsReleased,
      sleighGiftsDelivered: this.sleighGiftsDelivered,
      sleighBestGifts: this.sleighBestGifts,
      rudolphFedCarrots: this.rudolphFedCarrots,
      toysWrapped: this.toysWrapped,
      cheeseCatapultLaunched: this.cheeseCatapultLaunched,
      cabinMilkSipped: this.cabinMilkSipped,
      villageZonesVisited: this.getVillageZonesVisitedCount(),
      villageZonesTotal: EXPLORABLE_VILLAGE_ZONES.length,
      worldTourCompleted: this.worldTourCompleted,
      partyShowerTimer: this.partyShowerTimer,
      partyCount: this.partyCount,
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
      activeComboShow: this.activeComboShow,
      comboShowTimer: this.comboShowTimer,
      cannonWrapped: this.cannonWrapped,
      giggleWiggleTimer: this.giggleWiggleTimer,
      finaleUnlocked: this.finaleUnlocked,
      superLauncher: this.superLauncher,
      objectiveBanner: this.getObjectiveBanner(),
      turnPrompt: this.getPassAndPlayTurnPrompt(),
      snowflakesCollected,
      snowflakesTotal: this.snowflakes.length,
      minecraftHits: this.minecraftHits,
      mcChallengeActive: this.mcChallengeActive,
      mcChallengeTimer: this.mcChallengeTimer,
      mcChallengeHits: this.mcChallengeHits,
      mcTrophyUnlocked: this.mcTrophyUnlocked,
      diamondShovel: this.diamondShovel,
      goldenCrownUnlocked: this.goldenCrownUnlocked,
      secretLettersFound: this.secretLetters.filter((l) => l.found).length,
      secretLettersTotal: this.secretLetters.length,
      sonicRingsCollected: this.sonicRingsCollected,
      speedBoostTimer: this.speedBoostTimer,
      seattleLapActive: this.seattleLapActive,
      seattleLapTime: this.seattleLapTime,
      seattleLapRings: this.seattleLapRings,
      seattleBestLapTime: this.seattleBestLapTime,
      seattleFireworksTimer: this.seattleFireworksTimer,
      snowballToast: this.snowballToast,
      scanPulse: this.scanPulse,
      toolSwing: this.toolSwing,
      saberHintTimer: this.saberHintTimer,
      aimTargetId: this.aimTargetId,
      interactPrompt: this.interactPrompt,
      dialogue: this.dialogue
    };
  }

  private updateGoldenCrownFlag(): void {
    const allLetters = this.secretLetters.every((l) => l.found);
    const allOrnaments = this.ornamentsCollected.size >= 4;
    if (allLetters || allOrnaments) {
      this.goldenCrownUnlocked = true;
    }
  }

  private pushSound(kind: SoundCue["kind"], point?: {x:number; y?:number; z:number}, theme?: SoundCue["theme"]): void {
    const cue: SoundCue = { kind };
    if (theme) cue.theme = theme;
    if (kind === "step") cue.surface = this.isSkating || this.currentZone === "ice_cavern" ? "ice" :
      this.bridgeY > 0 || this.currentZone === "santas_workshop" ? "wood" : "snow";
    if (point) {
      const important = kind.startsWith("relay_");
      cue.position = {x:point.x,y:point.y ?? 1.25,z:point.z,range:28,important};
    } else if (kind === "puppy_yip") {
      cue.position = {x:this.puppyPose.x,y:0.8,z:this.puppyPose.z,range:15,track:"puppy"};
    } else if (kind === "train_whistle") {
      cue.position = {...this.getPolarTrainPos(),y:2.5,range:40,track:"train"};
    } else if (kind === "sleigh_takeoff") {
      cue.position = {x:this.x,y:4,z:this.z,range:50,track:"sleigh"};
    } else if (kind === "step" || kind === "shovel_dig" || kind === "snowball") {
      cue.position = {x:this.x,y:this.bridgeY + 0.5,z:this.z,local:true,range:kind==="step" ? 6 : 16};
    }
    this.soundQueue.push(cue);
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
        c.revealed = round !== 1;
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

    if (cloudsDone && this.grinchRound === 3 && this.invitationStage !== "done") {
      if (this.invitationStage === "letter") {
        this.revealTarget("a5_invite");
        this.dialogue = STORY_CARDS.invite_found;
      } else {
        this.revealTarget("a5_welcome");
        this.dialogue = STORY_CARDS.invite_sent;
      }
      return;
    }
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
      this.cheeseServed = this.milkServed = true;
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
      } else if (closest === "minecraft_park") {
        const spec = LANDMARK_BY_ID.minecraft_park;
        this.dialogue = {
          speaker: spec.greetingSpeaker,
          text: spec.greetingText,
          portrait: spec.portraitImg ?? "img/saber_closeup.jpg",
          accent: spec.beaconHex
        };
      } else if (closest === "seattle_sonic") {
        const spec = LANDMARK_BY_ID.seattle_sonic;
        this.dialogue = {
          speaker: spec.greetingSpeaker,
          text: spec.greetingText,
          portrait: spec.portraitImg ?? "img/saber_side.jpg",
          accent: spec.beaconHex
        };
      } else if (closest === "foster_city") {
        const spec = LANDMARK_BY_ID.foster_city;
        this.dialogue = {
          speaker: spec.greetingSpeaker,
          text: spec.greetingText,
          portrait: spec.portraitImg ?? "img/saber_side.jpg",
          accent: spec.beaconHex
        };
      } else if (closest === "church_cupertino") {
        const spec = LANDMARK_BY_ID.church_cupertino;
        this.dialogue = {
          speaker: spec.greetingSpeaker,
          text: spec.greetingText,
          portrait: spec.portraitImg ?? "img/christmas_tree.jpg",
          accent: spec.beaconHex
        };
      } else if (closest === "santas_workshop") {
        this.dialogue = this.santaGateUnlocked
          ? STORY_CARDS.santa_gate_unlocked
          : STORY_CARDS.santa_gate_locked;
      }
      this.pushSound("discover");
      this.checkWorldTourCompletion();
    }
  }

  private pickRecommendedZone(): ZoneId {
    if (!this.completedQuests.has("jingle_bells")) return "jingle_square";
    if (!this.completedQuests.has("tom_jerry")) return "cheese_cabin";
    if (!this.completedQuests.has("pokemon_cavern")) return "ice_cavern";
    if (!this.finaleUnlocked) return "santas_workshop";
    return "plaza";
  }

  private getPassAndPlayTurnPrompt(): string | null {
    if (this.coopMode) return null;
    if (this.phase !== "explore" && this.phase !== "grinch_showdown") return null;
    let needed: HeroId | null = null;

    if (this.phase === "grinch_showdown") {
      if (this.comboReadyIndex !== 0) return null;
      if (this.grinchRound === 1 && this.targets.some(t => t.kind === "grinch_cloud" && t.visible && !t.revealed)) {
        needed = "john";
      } else if (this.invitationStage === "letter") {
        needed = "john";
      } else if (this.grinchRound === 2) {
        const cannon = this.targets.find((t) => t.id === "a5_cannon");
        if (cannon && !cannon.activated) {
          needed = "john";
        } else {
          needed = "luke";
        }
      } else {
        needed = "luke";
      }
    } else if (this.currentZone === "jingle_square" && this.questAStage !== "complete") {
      needed = this.questAStage === "scan_mounds" ? "john" : "luke";
    } else if (this.currentZone === "cheese_cabin" && this.questBStage !== "complete") {
      if (this.questBStage === "scan_porch") needed = "john";
      else if (!this.milkServed) needed = "john";
      else needed = "luke";
    } else if (this.currentZone === "ice_cavern" && this.questCStage !== "complete") {
      if (this.questCStage === "melt_lanterns") needed = "luke";
      else if (this.questCStage === "scan_runes" || (this.questCStage === "find_star" && !this.realStarRevealed)) {
        needed = "john";
      }
    } else if (this.currentZone === "santas_workshop" && this.santaGateUnlocked && !this.finaleUnlocked) {
      if (this.act4Stage === "align_gears") needed = "john";
      else if (this.act4Stage === "pop_latches") needed = "luke";
    }

    if (!needed || needed === this.activeHero) return null;
    return needed === "john"
      ? "John's Turn! Pass to John & Tap Swap (C)"
      : "Luke's Turn! Pass to Luke & Tap Swap (C)";
  }

  private getObjectiveBanner(): string {
    if (this.phase === "sleigh_flight") {
      return "Flying on Santa's Sleigh to Mt. Grinch Peak!";
    }
    if (this.phase === "sleigh_tour") {
      return `SLEIGH GIFT DROP! Press Space over Glowing Chimneys! (Delivered: ${this.sleighGiftsDelivered} | Best: ${this.sleighBestGifts})`;
    }
    if (this.phase === "parade") {
      return `CHRISTMAS EVE GRAND FIREWORKS PARADE!! (${Math.ceil(this.paradeTimer)}s left - Press P for Photo, E to Exit)`;
    }
    if (this.phase === "grinch_showdown") {
      if (this.comboReadyIndex !== 0) {
        return `READY! Tap ${COMBO_LABELS[this.comboReadyIndex]}`;
      }
      if (this.invitationStage === "letter") return "John: dig up the lost invitation!";
      if (this.invitationStage === "bell") return "Luke: ring the welcome bell!";
      if (this.grinchRound === 1) {
        const marked = this.targets.filter(t => t.kind === "grinch_cloud" && t.visible && t.revealed).length;
        if (marked < 3) return "John: mark clouds " + marked + "/3  |  Luke: hit gold clouds!";
      }
      const rem = this.targets.filter((t) => t.kind === "grinch_cloud" && t.visible && !t.activated).length;
      if (this.grinchRound === 2) {
        const cannon = this.targets.find((t) => t.id === "a5_cannon");
        if (cannon && !cannon.activated) {
          return `Round 2: John scan Snow-Cannon & Luke pop ${rem} Grumpy Clouds!`;
        }
      }
      if (this.grinchRound === 1) return "Luke: pop the gold clouds!";
      return `Mt. Grinch Round ${this.grinchRound}/3: Luke pop ${rem} Grumpy Snow-Clouds!`;
    }
    if (this.phase === "tree_finale") {
      return "Merry Christmas 2026! All 4 Spirit Ornaments Saved!";
    }

    if (this.saberHuntActive) {
      const found = this.saberCookies.filter((c) => c.collected).length;
      return `45s SABER SNIFF HUNT: ${found}/${this.saberCookies.length} Golden Cookies (${Math.ceil(this.saberHuntTimer)}s left!)`;
    }

    if (this.soccerMatchActive) {
      return `60s Foster City Soccer: John ${this.soccerMatchJohnGoals} - Luke ${this.soccerMatchLukeGoals} (${Math.ceil(this.soccerMatchTimer)}s left!)`;
    }

    if (this.currentZone === "minecraft_park") {
      if (this.mcChallengeActive) {
        return `30s MC Challenge: ${this.mcChallengeHits}/10 Hits (${Math.ceil(this.mcChallengeTimer)}s left!)`;
      }
      return this.mcTrophyUnlocked
        ? `Minecraft Park Champion! Golden Diamond Trophy Unlocked! (Total Hits: ${this.minecraftHits})`
        : `Minecraft Snowball Park: Press E for 30s Challenge (10 hits = Golden Diamond Trophy!)`;
    }
    if (this.currentZone === "seattle_sonic") {
      if (this.seattleLapActive) {
        return `Seattle Ring Lap: ${this.seattleLapRings}/6 Rings (${this.seattleLapTime.toFixed(1)}s) - Gotta Go Fast!`;
      }
      if (this.seattleBestLapTime !== null) {
        return `Seattle Space Needle Plaza (Best Lap: ${this.seattleBestLapTime.toFixed(1)}s) - Press E to race again!`;
      }
      return this.speedBoostTimer > 0
        ? `SONIC SPEED BOOST! Press E to start the 6-Ring Space Needle Time Trial!`
        : `Seattle Space Needle Plaza: Press E to start the 6-Ring Sonic Time Trial!`;
    }
    if (this.currentZone === "jingle_square" && this.questAStage !== "complete") {
      if (this.questAStage === "scan_mounds") {
        const done = this.countDone("snow_mound");
        return `John: dig ${done}/3` + (done >= this.bellNextOrder ? `  |  Luke: ring Bell ${this.bellNextOrder}!` : "");
      }
      return `Jingle Bell Square: Luke ring Bell ${this.bellNextOrder} of 3!`;
    }
    if (this.currentZone === "cheese_cabin" && this.questBStage !== "complete") {
      if (this.questBStage === "scan_porch") {
        const done = this.targets.filter((t) => t.kind === "porch_track" && t.activated).length;
        return `Cozy Cheese Cabin: John scan Jerry's tracks (${done}/2)`;
      }
      const food = this.milkServed ? "Milk ready" : "John: bring milk to table (E)";
      return food + (this.questBStage === "pop_lever" ? "  |  Luke: hit lever!" :
        this.cheeseServed ? "  |  Cheese ready" : "  |  Luke: hit table for cheese!");
    }
    if (this.currentZone === "ice_cavern" && this.questCStage !== "complete") {
      if (this.questCStage === "melt_lanterns") {
        const done = this.targets.filter((t) => t.kind === "frosted_lantern" && t.activated).length;
        return `Luke: thaw lanterns ${done}/3  |  John: light runes ${this.countDone("music_rune")}/3`;
      }
      if (this.questCStage === "scan_runes") {
        const done = this.targets.filter((t) => t.kind === "music_rune" && t.activated).length;
        return `Crystal Ice Cavern: John scan Music Runes (${done}/3)`;
      }
      if (!this.realStarRevealed) {
        return "Crystal Ice Cavern: John scan the 3 Stars to find the real one!";
      }
      return this.coopMode ? "Luke: light the golden star!" : "Claim the Golden Star of Cheer (E)!";
    }
    if (this.santaGateUnlocked && !this.finaleUnlocked) {
      if (this.act4Stage === "align_gears") {
        const done = this.targets.filter((t) => t.kind === "toy_gear" && t.activated).length;
        return `John: fix gears ${done}/3  |  Luke: free locks ${this.countDone("sleigh_latch")}/4`;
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
    if (this.coopMode || this.phase === "grinch_showdown" ||
        (this.currentZone === "cheese_cabin" && this.questBStage !== "scan_porch" && this.questBStage !== "complete")) {
      return this.getObjectiveBanner();
    }
    if (this.currentZone === "santas_workshop" && this.santaGateUnlocked) {
      if (this.act4Stage === "align_gears") {
        return "John, dig at the three gears. Each one reveals a sleigh lock!";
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

  private canHitWithSnowball(t: InteractiveTarget): boolean {
    if (!t.visible || t.activated) return false;
    switch (t.kind) {
      case "peace_table": return this.questBStage === "peace_table" && !this.cheeseServed;
      case "grinch_cloud": return t.revealed;
      case "star_pedestal": return t.isRealStar === true && t.revealed;
      case "bell":
      case "welcome_bell":
      case "trap_lever":
      case "frosted_lantern":
      case "sleigh_latch": return true;
      default: return false;
    }
  }

  private isTargetActionableForActiveHero(target: InteractiveTarget): boolean {
    if (!target.visible || target.activated) return false;
    if (this.activeHero === "luke") return this.canHitWithSnowball(target);
    return target.kind === "snow_mound" || target.kind === "porch_track" ||
      target.kind === "music_rune" || target.kind === "toy_gear" ||
      target.kind === "invitation" || target.kind === "grinch_cannon" ||
      ((target.kind === "star_pedestal" || target.kind === "grinch_cloud") && !target.revealed);
  }

  private bellPriority(t: InteractiveTarget): number {
    return t.kind === "bell" && t.orderIndex === this.bellNextOrder ? 0.85 : 0;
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
        const score = angle * 10 + horizDist * 0.12 - this.bellPriority(target);
        if (score < bestScore) {
          bestScore = score;
          bestId = target.id;
        }
      }
    }
    // Allow BOTH Luke and John to soft-lock onto roaming Minecraft characters for instant snowball fun!
    if (this.phase === "explore") {
      for (const mob of this.minecraftMobs) {
        const dx = mob.x - this.x;
        const dz = mob.z - this.z;
        const horizDist = Math.hypot(dx, dz);
        if (horizDist < 0.8 || horizDist > 34) continue;
        const dot = (dx * fwdX + dz * fwdZ) / horizDist;
        const angle = Math.acos(Math.max(-1, Math.min(1, dot)));
        if (angle <= AIM_ASSIST_CONE) {
          const score = angle * 10 + horizDist * 0.12 + 0.15;
          if (score < bestScore) {
            bestScore = score;
            bestId = mob.id;
          }
        }
      }
      for (const rt of this.rangeTargets) {
        const dx = rt.x - this.x;
        const dz = rt.z - this.z;
        const horizDist = Math.hypot(dx, dz);
        if (horizDist < 0.8 || horizDist > 34) continue;
        const dot = (dx * fwdX + dz * fwdZ) / horizDist;
        const angle = Math.acos(Math.max(-1, Math.min(1, dot)));
        if (angle <= AIM_ASSIST_CONE) {
          const score = angle * 10 + horizDist * 0.12 + 0.1;
          if (score < bestScore) {
            bestScore = score;
            bestId = rt.id;
          }
        }
      }
      // Allow soft-lock onto Foster City Soccer Ball for super-fun long-range Snowball/Shovel Power-Kicks!
      const sdx = this.soccerBallX - this.x;
      const sdz = this.soccerBallZ - this.z;
      const sDist = Math.hypot(sdx, sdz);
      if (sDist >= 1.0 && sDist <= 26) {
        const sDot = (sdx * fwdX + sdz * fwdZ) / sDist;
        const sAngle = Math.acos(Math.max(-1, Math.min(1, sDot)));
        if (sAngle <= AIM_ASSIST_CONE) {
          const score = sAngle * 10 + sDist * 0.12 + 0.12;
          if (score < bestScore) {
            bestScore = score;
            bestId = "foster_soccer_ball";
          }
        }
      }
    }

    this.aimTargetId = bestId;
  }

  private canServeMilk(): boolean {
    return (this.questBStage === "pop_lever" || this.questBStage === "peace_table") &&
      this.activeHero === "john" && !this.milkServed;
  }

  private updateInteractPrompt(): void {
    if (this.phase !== "explore") {
      this.interactPrompt = null;
      return;
    }

    if (this.canServeMilk()) {
      const table = this.targets.find((t) => t.id === "qb_peace_table");
      if (table && Math.hypot(this.x - table.x, this.z - table.z) <= 5.5) {
        this.interactPrompt = "Serve warm milk (E)";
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
    if (Math.hypot(this.x - FOSTER_CITY_X, this.z - FOSTER_CITY_Z) <= 4.8) {
      this.interactPrompt = "Ring Foster City Bridge Bell! (E)";
      return;
    }
    if (Math.hypot(this.x - FOSTER_DOCK_X, this.z - FOSTER_DOCK_Z) <= 4.6) {
      this.interactPrompt = "Sail Foster City Lagoon! (E)";
      return;
    }
    if (Math.hypot(this.x - FOSTER_PARK_X, this.z - FOSTER_PARK_Z) <= 5.0) {
      this.interactPrompt = "Honk with Foster City Geese! (E)";
      return;
    }
    if (Math.hypot(this.x - FOSTER_SAFEWAY_X, this.z - FOSTER_SAFEWAY_Z) <= 4.8) {
      this.interactPrompt = "Get Safeway Hot Cocoa! (E)";
      return;
    }
    if (
      !this.soccerMatchActive &&
      Math.hypot(this.x - FOSTER_SCOREBOARD_X, this.z - FOSTER_SCOREBOARD_Z) <= 4.2
    ) {
      this.interactPrompt = "Start 60s Soccer Match! (E)";
      return;
    }
    if (Math.hypot(this.x - CHURCH_FOOSBALL_X, this.z - CHURCH_FOOSBALL_Z) <= 3.8) {
      this.interactPrompt = "Play 3D Foosball! (E)";
      return;
    }
    if (Math.hypot(this.x - CHURCH_BELL_X, this.z - CHURCH_BELL_Z) <= 3.6) {
      this.interactPrompt = "Ring Church Christmas Chimes! (E)";
      return;
    }
    if (Math.hypot(this.x - CHURCH_CANDLE_X, this.z - CHURCH_CANDLE_Z) <= 3.4) {
      this.interactPrompt = this.churchCandlesLit
        ? "Re-light Christmas Eve Candles! (E)"
        : "Light Christmas Eve Candles! (E)";
      return;
    }
    if (Math.hypot(this.x - CHURCH_CHOIR_X, this.z - CHURCH_CHOIR_Z) <= 3.5) {
      this.interactPrompt = "Sing with Church Choir! (E)";
      return;
    }
    if (Math.hypot(this.x - RUDOLPH_CARROT_X, this.z - RUDOLPH_CARROT_Z) <= 3.8) {
      this.interactPrompt = "Feed Rudolph Carrots! (E)";
      return;
    }
    if (Math.hypot(this.x - SANTA_WRAPPER_X, this.z - SANTA_WRAPPER_Z) <= 3.8) {
      this.interactPrompt = "Wrap a Toy for Santa! (E)";
      return;
    }
    if (Math.hypot(this.x - CABIN_CATAPULT_X, this.z - CABIN_CATAPULT_Z) <= 3.5) {
      this.interactPrompt = "Launch Cartoon Snowball Catapult! (E)";
      return;
    }
    if (this.johnOnHouseRoof) {
      this.interactPrompt = "Hop Down from Roof (E)";
      return;
    }
    if (Math.hypot(this.x - JOHN_HOUSE_LADDER_X, this.z - JOHN_HOUSE_LADDER_Z) <= 3.6) {
      this.interactPrompt =
        this.activeHero === "john" || this.coopMode
          ? "Jump onto John's House Roof! (E)"
          : "Roof Ladder (Swap to John!)";
      return;
    }
    if (Math.hypot(this.x - JOHN_HOUSE_BAKERY_X, this.z - JOHN_HOUSE_BAKERY_Z) <= 3.8) {
      this.interactPrompt =
        this.activeHero === "luke" || this.coopMode
          ? "Enter & Bake Holiday Bread! (E)"
          : "Open Bakery Sign (Luke Bakes!)";
      return;
    }
    if (Math.hypot(this.x - JOHN_HOUSE_MAILBOX_X, this.z - JOHN_HOUSE_MAILBOX_Z) <= 2.9) {
      this.interactPrompt = "Open Mailbox #2026! (E)";
      return;
    }
    if (Math.hypot(this.x - JOHN_HOUSE_TRASH_X, this.z - JOHN_HOUSE_TRASH_Z) <= 2.9) {
      this.interactPrompt = "Tap Trash Can Surprise! (E)";
      return;
    }
    if (Math.hypot(this.x - JOHN_HOUSE_CLOCK_X, this.z - JOHN_HOUSE_CLOCK_Z) <= 3.4) {
      this.interactPrompt = this.johnHouseOpened
        ? "Close John's House Flap (E)"
        : "Open John's Pop-Up House! (E)";
      return;
    }
    if (Math.hypot(this.x - PENGUIN_FISH_X, this.z - PENGUIN_FISH_Z) <= 3.8) {
      this.interactPrompt =
        this.activeHero === "luke" || this.coopMode
          ? "Feed 7 Zoo Penguins & Spin! (E)"
          : "Toss Fish to Penguins (Luke Spins!)";
      return;
    }
    if (Math.hypot(this.x - PENGUIN_SLIDE_X, this.z - PENGUIN_SLIDE_Z) <= 3.8) {
      this.interactPrompt = "Penguin Belly-Slide Dash! (E)";
      return;
    }
    if (Math.hypot(this.x - CABIN_MILK_X, this.z - CABIN_MILK_Z) <= 3.4) {
      this.interactPrompt = "Sip Warm Milk & Cheese! (E)";
      return;
    }
    if (!this.puppyUnlocked && Math.hypot(this.x - PUPPY_BOX_X, this.z - PUPPY_BOX_Z) <= 3.1) {
      this.interactPrompt = "Open John's After-School Mystery Box! (E)";
      return;
    }
    if (Math.hypot(this.x - JUKEBOX_X, this.z - JUKEBOX_Z) <= 3.8) {
      this.interactPrompt = "Open Christmas Jukebox & Bell Rhythm! (E)";
      return;
    }
    if (Math.hypot(this.x - SNOW_FORT_X, this.z - SNOW_FORT_Z) <= SNOW_FORT_RADIUS) {
      this.interactPrompt = "Build Snow Fort Block! (E)";
      return;
    }
    if (
      Math.hypot(this.x - ICE_SLIDE_X, this.z - ICE_SLIDE_TOP_Z) <= 4.6 ||
      Math.hypot(this.x - ICE_SLIDE_X, this.z - (ICE_SLIDE_BOT_Z + 2.2)) <= 4.2
    ) {
      this.interactPrompt = "Ride Candy Cane Ice Slide! (E)";
      return;
    }
    for (const fw of FIREWORK_LAUNCHERS) {
      if (Math.hypot(this.x - fw.x, this.z - fw.z) <= 3.4) {
        this.interactPrompt = "Launch 2026 Fireworks! (E)";
        return;
      }
    }
    for (const ls of LANTERN_STANDS) {
      if (Math.hypot(this.x - ls.x, this.z - ls.z) <= 3.4) {
        this.interactPrompt = "Release Wish Sky Lanterns! (E)";
        return;
      }
    }
    for (const gb of this.gingerbreadMen) {
      if (!gb.found && Math.hypot(this.x - gb.x, this.z - gb.z) <= 4.4) {
        this.interactPrompt = "Find Golden Gingerbread Man (E)";
        return;
      }
    }
    const trainPos = this.getPolarTrainPos();
    if (Math.hypot(this.x - trainPos.x, this.z - trainPos.z) <= 6.0) {
      this.interactPrompt = "Ride Polar Express (E)";
      return;
    }
    for (const box of this.giftBoxes) {
      if (!box.opened && Math.hypot(this.x - box.x, this.z - box.z) <= 3.9) {
        this.interactPrompt = "Open Christmas Gift (E)";
        return;
      }
    }
    for (const pad of this.snowmanPads) {
      if (pad.stage < 3 && Math.hypot(this.x - pad.x, this.z - pad.z) <= 5.0) {
        this.interactPrompt = `Build Snowman (${pad.stage}/3) (E)`;
        return;
      }
    }
    if (Math.hypot(this.x - 20.2, this.z - 29.5) <= 4.3) {
      this.interactPrompt = "Play with Pikachu (E)";
      return;
    }
    if (Math.hypot(this.x - 24.8, this.z - 25.0) <= 4.3) {
      this.interactPrompt = "Roll Snowball with Eevee (E)";
      return;
    }
    if (this.nearbyLandmarkId === "minecraft_park" && !this.mcChallengeActive) {
      this.interactPrompt = "Start 30s MC Challenge (E)";
      return;
    }
    if (this.nearbyLandmarkId === "seattle_sonic" && !this.seattleLapActive) {
      this.interactPrompt = "Start Sonic 6-Ring Lap (E)";
      return;
    }
    if (this.nearbyLandmarkId) {
      const spec = LANDMARK_BY_ID[this.nearbyLandmarkId];
      this.interactPrompt = "Talk to " + spec.greetingSpeaker + " (E)";
      return;
    }
    if (this.puppyUnlocked && Math.hypot(this.x - this.puppyPose.x, this.z - this.puppyPose.z) <= 3.6) {
      this.interactPrompt = "Rub Puppy's Belly! (E)";
      return;
    }
    if (Math.hypot(this.x - this.saberPose.x, this.z - this.saberPose.z) <= 3.6) {
      this.interactPrompt = "Pet Saber! (E)";
      return;
    }
    this.interactPrompt = null;
  }

  private triggerInteract(): void {
    if (this.phase !== "explore") return;

    if (this.canServeMilk()) {
      const table = this.targets.find((t) => t.id === "qb_peace_table");
      if (table && Math.hypot(this.x - table.x, this.z - table.z) <= 6.5) {
        this.milkServed = true;
        this.checkPlaceSettings(table);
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

    if (Math.hypot(this.x - FOSTER_CITY_X, this.z - FOSTER_CITY_Z) <= 5.2) {
      this.fosterBridgeRung = true;
      this.fosterFireworksTimer = 4.2;
      this.saveDirty = true;
      this.pushSound("bell");
      this.pushSound("finale_fanfare");
      this.pushVfx({
        kind: "shockwave",
        x: FOSTER_CITY_X,
        y: 3.0,
        z: FOSTER_CITY_Z,
        color: 0x2dd4bf,
        scale: 7.0
      });
      this.pushVfx({
        kind: "heart_bloom",
        x: FOSTER_CITY_X,
        y: 15,
        z: FOSTER_CITY_Z - 6,
        color: 0x2dd4bf,
        scale: 9.0
      });
      this.pushVfx({
        kind: "heart_bloom",
        x: FOSTER_CITY_X + 6,
        y: 17,
        z: FOSTER_CITY_Z + 5,
        color: 0xffd76a,
        scale: 8.5
      });
      this.snowballToast =
        "DING-DONG! Foster City Lagoon Sailboats twirl under California Holiday Fireworks!";
      this.snowballToastTimer = 3.8;
      return;
    }
    if (Math.hypot(this.x - FOSTER_DOCK_X, this.z - FOSTER_DOCK_Z) <= 5.0) {
      this.startBoatRide();
      return;
    }
    if (Math.hypot(this.x - FOSTER_PARK_X, this.z - FOSTER_PARK_Z) <= 5.4) {
      this.geeseHonked = true;
      this.geeseHonkTimer = 3.0;
      this.saveDirty = true;
      this.pushSound("goose_honk");
      this.pushVfx({ kind: "burst", x: FOSTER_PARK_X, y: 1.5, z: FOSTER_PARK_Z, color: 0xffd76a, scale: 3.2 });
      this.pushVfx({ kind: "shockwave", x: FOSTER_PARK_X, y: 0.4, z: FOSTER_PARK_Z, color: 0x2dd4bf, scale: 4.5 });
      this.snowballToast =
        "HONK-HONK! The friendly Foster City Canada Geese waddle and cheer at Leo J. Ryan Park!";
      this.snowballToastTimer = 3.2;
      return;
    }
    if (Math.hypot(this.x - FOSTER_SAFEWAY_X, this.z - FOSTER_SAFEWAY_Z) <= 5.2) {
      this.buySafewayHotCocoa();
      return;
    }
    if (
      !this.soccerMatchActive &&
      Math.hypot(this.x - FOSTER_SCOREBOARD_X, this.z - FOSTER_SCOREBOARD_Z) <= 4.6
    ) {
      this.startSoccerMatch();
      return;
    }
    if (Math.hypot(this.x - CHURCH_FOOSBALL_X, this.z - CHURCH_FOOSBALL_Z) <= 4.2) {
      this.openFoosballTable();
      return;
    }
    if (Math.hypot(this.x - CHURCH_BELL_X, this.z - CHURCH_BELL_Z) <= 4.0) {
      this.ringChurchChimes();
      return;
    }
    if (Math.hypot(this.x - CHURCH_CANDLE_X, this.z - CHURCH_CANDLE_Z) <= 3.8) {
      this.lightChurchCandles();
      return;
    }
    if (Math.hypot(this.x - CHURCH_CHOIR_X, this.z - CHURCH_CHOIR_Z) <= 3.9) {
      this.singWithChurchChoir();
      return;
    }
    if (Math.hypot(this.x - RUDOLPH_CARROT_X, this.z - RUDOLPH_CARROT_Z) <= 4.2) {
      this.feedRudolphCarrots();
      return;
    }
    if (Math.hypot(this.x - SANTA_WRAPPER_X, this.z - SANTA_WRAPPER_Z) <= 4.2) {
      this.wrapSantaToy();
      return;
    }
    if (Math.hypot(this.x - CABIN_CATAPULT_X, this.z - CABIN_CATAPULT_Z) <= 3.9) {
      this.launchCheeseCatapult();
      return;
    }
    if (this.johnOnHouseRoof) {
      this.hopOffJohnHouseRoof();
      return;
    }
    if (Math.hypot(this.x - JOHN_HOUSE_LADDER_X, this.z - JOHN_HOUSE_LADDER_Z) <= 4.0) {
      this.jumpOnJohnHouseRoof();
      return;
    }
    if (Math.hypot(this.x - JOHN_HOUSE_BAKERY_X, this.z - JOHN_HOUSE_BAKERY_Z) <= 4.2) {
      this.enterAndBakeBreadAtJohnHouse();
      return;
    }
    if (Math.hypot(this.x - JOHN_HOUSE_MAILBOX_X, this.z - JOHN_HOUSE_MAILBOX_Z) <= 3.2) {
      this.checkJohnHouseMailbox();
      return;
    }
    if (Math.hypot(this.x - JOHN_HOUSE_TRASH_X, this.z - JOHN_HOUSE_TRASH_Z) <= 3.2) {
      this.bounceJohnHouseTrash();
      return;
    }
    if (Math.hypot(this.x - JOHN_HOUSE_CLOCK_X, this.z - JOHN_HOUSE_CLOCK_Z) <= 3.8) {
      this.toggleJohnHouseFlap();
      return;
    }
    if (Math.hypot(this.x - PENGUIN_FISH_X, this.z - PENGUIN_FISH_Z) <= 4.2) {
      this.feedLukePenguins();
      return;
    }
    if (Math.hypot(this.x - PENGUIN_SLIDE_X, this.z - PENGUIN_SLIDE_Z) <= 4.2) {
      this.triggerPenguinBellySlide();
      return;
    }
    if (Math.hypot(this.x - CABIN_MILK_X, this.z - CABIN_MILK_Z) <= 3.8) {
      this.sipCabinWarmMilk();
      return;
    }
    if (!this.puppyUnlocked && Math.hypot(this.x - PUPPY_BOX_X, this.z - PUPPY_BOX_Z) <= 3.3) {
      this.unlockJohnPuppy();
      return;
    }
    if (Math.hypot(this.x - JUKEBOX_X, this.z - JUKEBOX_Z) <= 4.2) {
      this.openJukebox();
      return;
    }
    if (Math.hypot(this.x - SNOW_FORT_X, this.z - SNOW_FORT_Z) <= SNOW_FORT_RADIUS) {
      this.placeSnowFortBlock();
      return;
    }
    if (
      Math.hypot(this.x - ICE_SLIDE_X, this.z - ICE_SLIDE_TOP_Z) <= 5.0 ||
      Math.hypot(this.x - ICE_SLIDE_X, this.z - (ICE_SLIDE_BOT_Z + 2.2)) <= 4.6
    ) {
      this.startIceSlide();
      return;
    }
    for (const fw of FIREWORK_LAUNCHERS) {
      if (Math.hypot(this.x - fw.x, this.z - fw.z) <= 3.6) {
        this.launchFireworkShow(fw.x, fw.z, fw.label);
        return;
      }
    }
    for (const ls of LANTERN_STANDS) {
      if (Math.hypot(this.x - ls.x, this.z - ls.z) <= 3.8) {
        this.releaseSkyLanterns(ls.x, ls.z, ls.label);
        return;
      }
    }
    for (const gb of this.gingerbreadMen) {
      if (!gb.found && Math.hypot(this.x - gb.x, this.z - gb.z) <= 4.8) {
        this.collectGingerbreadMan(gb);
        return;
      }
    }
    const trainPos = this.getPolarTrainPos();
    if (Math.hypot(this.x - trainPos.x, this.z - trainPos.z) <= 6.5) {
      this.startTrainRide();
      return;
    }
    for (const box of this.giftBoxes) {
      if (!box.opened && Math.hypot(this.x - box.x, this.z - box.z) <= 4.3) {
        this.openGiftBox(box);
        return;
      }
    }
    for (const pad of this.snowmanPads) {
      if (pad.stage < 3 && Math.hypot(this.x - pad.x, this.z - pad.z) <= 5.4) {
        this.advanceSnowmanPad(pad);
        return;
      }
    }
    if (Math.hypot(this.x - 20.2, this.z - 29.5) <= 4.8) {
      this.pikachuEeveeMet = true;
      this.saveDirty = true;
      this.japanBuddyCheerTimer = 3.2;
      this.pushSound("sonic_ring");
      this.pushVfx({ kind: "shockwave", x: 20.2, y: 1.0, z: 29.5, color: 0xfacc15, scale: 5.5 });
      this.pushVfx({ kind: "burst", x: 20.2, y: 1.8, z: 29.5, color: 0xffe066, scale: 4.0 });
      this.snowballToast = "PIKA-PIKA! Santa-Hat Pikachu sparks golden holiday lightning under Mt. Fuji!";
      this.snowballToastTimer = 3.2;
      return;
    }
    if (Math.hypot(this.x - 24.8, this.z - 25.0) <= 4.8) {
      this.pikachuEeveeMet = true;
      this.saveDirty = true;
      this.japanBuddyCheerTimer = 3.2;
      this.pushSound("collect");
      this.pushVfx({ kind: "voxel_snow_burst", x: 24.8, y: 1.2, z: 25.0, color: 0xffffff, scale: 3.5 });
      this.snowballToast = "EEV-EE! Eevee happily rolls a giant sparkling snowball beneath the winter sakura!";
      this.snowballToastTimer = 3.2;
      return;
    }

    if (this.nearbyLandmarkId === "minecraft_park" && !this.mcChallengeActive) {
      this.startMcChallenge();
      return;
    }
    if (this.nearbyLandmarkId === "seattle_sonic" && !this.seattleLapActive) {
      this.startSeattleLap();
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
      return;
    }
    if (this.puppyUnlocked && Math.hypot(this.x - this.puppyPose.x, this.z - this.puppyPose.z) <= 4.0) {
      this.wigglePuppy();
      return;
    }
    if (Math.hypot(this.x - this.saberPose.x, this.z - this.saberPose.z) <= 4.0) {
      this.petSaber();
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
    if (this.saberRideActive) {
      this.saberPose.x = this.x;
      this.saberPose.z = this.z;
      this.saberPose.yaw = this.yaw;
      this.saberPose.bobPhase = this.walkBob;
    } else if (this.saberFetchPhase === "chasing") {
      // Simulate thrown Golden Jingle Ball arc until it settles on the snow
      if (this.saberBallY > 0.28 || this.saberBallVy > 0) {
        this.saberBallX += this.saberBallVx * dt;
        this.saberBallZ += this.saberBallVz * dt;
        this.saberBallY += this.saberBallVy * dt;
        this.saberBallVy -= 15.0 * dt;
        if (this.saberBallY <= 0.28) {
          this.saberBallY = 0.28;
          this.saberBallVx = 0;
          this.saberBallVy = 0;
          this.saberBallVz = 0;
        }
      }
      const dx = this.saberBallX - this.saberPose.x;
      const dz = this.saberBallZ - this.saberPose.z;
      const dist = Math.hypot(dx, dz);
      if (dist <= 1.25) {
        this.saberFetchPhase = "returning";
        this.pushSound("collect");
        this.pushSound("saber_hint");
      } else {
        const stepDist = Math.min(dist, 14.5 * dt);
        this.saberPose.x += (dx / dist) * stepDist;
        this.saberPose.z += (dz / dist) * stepDist;
        this.saberPose.yaw = Math.atan2(dx, -dz);
      }
      this.saberPose.bobPhase += dt * 13.0;
    } else if (this.saberFetchPhase === "returning") {
      const dx = this.x - this.saberPose.x;
      const dz = this.z - this.saberPose.z;
      const dist = Math.hypot(dx, dz);
      this.saberBallX = this.saberPose.x;
      this.saberBallY = 0.72;
      this.saberBallZ = this.saberPose.z;
      if (dist <= 2.3) {
        this.saberFetchPhase = "idle";
        this.saberTrickTimer = 1.65;
        this.saberRoarTimer = 0.85;
        this.saberFetchesCompleted += 1;
        this.setSaberBubble("Yay! Flip Trick!", 2.8);
        this.saveDirty = true;
        this.pushSound("quest_complete");
        this.pushSound("saber_roar");
        this.pushVfx({
          kind: "heart_bloom",
          x: this.saberPose.x,
          y: 1.6,
          z: this.saberPose.z,
          color: 0xffd76a,
          scale: 5.5
        });
        this.snowballToast = `GOOD BOY SABER!! Happy Flip Trick! (Fetches: ${this.saberFetchesCompleted})`;
        this.snowballToastTimer = 3.2;
      } else {
        const stepDist = Math.min(dist, 14.0 * dt);
        this.saberPose.x += (dx / dist) * stepDist;
        this.saberPose.z += (dz / dist) * stepDist;
        this.saberPose.yaw = Math.atan2(dx, -dz);
      }
      this.saberPose.bobPhase += dt * 12.5;
    } else {
      this.saberPose.x += (saberTargetX - this.saberPose.x) * lerpRate;
      this.saberPose.z += (saberTargetZ - this.saberPose.z) * lerpRate;
      this.saberPose.yaw = this.yaw;
      this.saberPose.bobPhase += dt * 5.4;
    }

    if (this.puppyUnlocked) {
      if (this.saberRideActive) {
        // Puppy hops right onto Giant Magic Saber's front shoulder to ride with John & Luke!
        this.puppyPose.x = this.x + fwdX * 0.92;
        this.puppyPose.z = this.z + fwdZ * 0.92;
        this.puppyPose.yaw = this.yaw;
        this.puppyPose.bobPhase = this.walkBob * 1.15;
      } else if (this.saberFetchPhase === "chasing") {
        const pdx = this.saberBallX - this.puppyPose.x;
        const pdz = this.saberBallZ - this.puppyPose.z;
        const pdist = Math.hypot(pdx, pdz);
        if (pdist > 1.35) {
          const stepDist = Math.min(pdist, 13.6 * dt);
          this.puppyPose.x += (pdx / pdist) * stepDist;
          this.puppyPose.z += (pdz / pdist) * stepDist;
          this.puppyPose.yaw = Math.atan2(pdx, -pdz);
        }
        this.puppyPose.bobPhase += dt * 13.5;
      } else if (this.saberFetchPhase === "returning") {
        const pdx = this.x + rightX * 1.4 - this.puppyPose.x;
        const pdz = this.z + rightZ * 1.4 - this.puppyPose.z;
        const pdist = Math.hypot(pdx, pdz);
        if (pdist > 1.2) {
          const stepDist = Math.min(pdist, 13.2 * dt);
          this.puppyPose.x += (pdx / pdist) * stepDist;
          this.puppyPose.z += (pdz / pdist) * stepDist;
          this.puppyPose.yaw = Math.atan2(pdx, -pdz);
        }
        this.puppyPose.bobPhase += dt * 12.8;
      } else {
        const puppyTargetX = this.x + fwdX * 2.15 + rightX * 1.85;
        const puppyTargetZ = this.z + fwdZ * 2.15 + rightZ * 1.85;
        this.puppyPose.x += (puppyTargetX - this.puppyPose.x) * lerpRate;
        this.puppyPose.z += (puppyTargetZ - this.puppyPose.z) * lerpRate;
        this.puppyPose.yaw = this.yaw;
        this.puppyPose.bobPhase += dt * 6.2;
      }
    }

    if (!this.coopMode) {
      this.brotherPose.x += (broTargetX - this.brotherPose.x) * lerpRate;
      this.brotherPose.z += (broTargetZ - this.brotherPose.z) * lerpRate;
      this.brotherPose.yaw = this.yaw;
      this.brotherPose.bobPhase += dt * 4.4;
      this.p2Moving = false;
    }
  }

  private stepPlayer2Coop(dt: number, input: FpsInput, p2ActionPressed: boolean): void {
    if (this.saberRideActive) {
      // Tandem Giant Magic Saber Ride: P2 Luke rides behind P1 John and blasts Cheer Snowballs!
      if (!this.saberTandemRidden) {
        this.saberTandemRidden = true;
        this.saveDirty = true;
      }
      const p1FwdX = Math.sin(this.yaw);
      const p1FwdZ = -Math.cos(this.yaw);
      this.brotherPose.x = this.x - p1FwdX * 0.68;
      this.brotherPose.z = this.z - p1FwdZ * 0.68;
      this.brotherPose.yaw = this.yaw;
      this.p2JumpY = this.jumpY;
      this.p2Moving = false;
      this.p2AimTargetId = this.findLukeCoopAimTarget(p1FwdX, p1FwdZ);
      if (p2ActionPressed && this.p2ActionCooldown <= 0) {
        this.p2ToolSwing = 1;
        this.p2ActionCooldown = this.superLauncher ? 0.24 : 0.32;
        this.pushSound("snowball", this.brotherPose);
        this.launchPlayer2Snowball(p1FwdX, p1FwdZ);
      }
      return;
    }

    if (input.p2Forward || input.p2TurnDelta || input.p2Strafe) this.assistLuke = false;
    if (this.assistLuke) {
      const follow = 1 - Math.exp(-dt * 9);
      this.brotherPose.x += (this.x + Math.cos(this.yaw) * 1.55 - this.brotherPose.x) * follow;
      this.brotherPose.z += (this.z + Math.sin(this.yaw) * 1.55 - this.brotherPose.z) * follow;
      this.brotherPose.yaw = this.yaw;
    }
    // Regroup after map jumps instead of leaving Luke behind the camera.
    if (Math.hypot(this.brotherPose.x - this.x, this.brotherPose.z - this.z) > 23) {
      this.placeLukeBesideJohn();
    }
    const p2Turn = input.p2TurnDelta ?? 0;
    if (p2Turn !== 0) {
      this.brotherPose.yaw = normalizeAngle(this.brotherPose.yaw + p2Turn);
    }

    const fwdX = Math.sin(this.brotherPose.yaw);
    const fwdZ = -Math.cos(this.brotherPose.yaw);
    const rightX = Math.cos(this.brotherPose.yaw);
    const rightZ = Math.sin(this.brotherPose.yaw);

    const p2Fwd = Math.max(-1, Math.min(1, input.p2Forward ?? 0));
    const p2Strafe = Math.max(-1, Math.min(1, input.p2Strafe ?? 0));
    const mag = Math.hypot(p2Fwd, p2Strafe);
    this.p2Moving = mag > 0.01;
    if (this.p2Moving) {
      const boost = this.speedBoostTimer > 0 ? 1.55 : 1.0;
      this.brotherPose.x += (fwdX * p2Fwd * WALK_SPEED * boost + rightX * p2Strafe * STRAFE_SPEED * boost) * dt;
      this.brotherPose.z += (fwdZ * p2Fwd * WALK_SPEED * boost + rightZ * p2Strafe * STRAFE_SPEED * boost) * dt;
      this.resolvePlayer2Collisions();
      this.brotherPose.bobPhase += dt * 9.5 * Math.min(1, mag);
    }

    // Keep P2 smoothly within co-op tether distance so both brothers stay visible in the 3D camera
    const sepX = this.brotherPose.x - this.x;
    const sepZ = this.brotherPose.z - this.z;
    const sep = Math.hypot(sepX, sepZ);
    const maxSep = 20.0;
    if (sep > maxSep && sep > 0.01) {
      const s = maxSep / sep;
      this.brotherPose.x = this.x + sepX * s;
      this.brotherPose.z = this.z + sepZ * s;
    }

    // P2 Luke can also collect revealed snowflakes & Sonic rings for the team!
    if (this.phase === "explore") {
      for (const sf of this.snowflakes) {
        if (sf.collected || !sf.revealed) continue;
        if (Math.hypot(this.brotherPose.x - sf.x, this.brotherPose.z - sf.z) <= 2.4) {
          sf.collected = true;
          this.saveDirty = true;
          this.pushSound("collect");
          this.pushVfx({ kind: "burst", x: sf.x, y: sf.y, z: sf.z, color: 0xffe066, scale: 2.2 });
        }
      }
      for (const ring of this.sonicRings) {
        if (ring.collected) continue;
        if (Math.hypot(this.brotherPose.x - ring.x, this.brotherPose.z - ring.z) <= 2.45) {
          ring.collected = true;
          ring.respawnTimer = 10.0;
          this.sonicRingsCollected += 1;
          this.speedBoostTimer = 3.5;
          this.pushSound("sonic_ring");
          this.pushVfx({ kind: "burst", x: ring.x, y: ring.y, z: ring.z, color: 0xffd76a, scale: 3.0 });
        }
      }
    }

    this.p2AimTargetId = this.findLukeCoopAimTarget(fwdX, fwdZ);
    if (p2ActionPressed && this.p2ActionCooldown <= 0) {
      this.p2ToolSwing = 1;
      this.p2ActionCooldown = this.superLauncher ? 0.24 : 0.32;
      this.pushSound("snowball", this.brotherPose);
      this.launchPlayer2Snowball(fwdX, fwdZ);
    }
  }

  private resolvePlayer2Collisions(): void {
    if (this.phase === "grinch_showdown") {
      const dx = this.brotherPose.x - GRINCH_ARENA_CENTER_X;
      const dz = this.brotherPose.z - GRINCH_ARENA_CENTER_Z;
      const dist = Math.hypot(dx, dz);
      const maxR = GRINCH_ARENA_RADIUS - PLAYER_RADIUS;
      if (dist > maxR && dist > 0.001) {
        const s = maxR / dist;
        this.brotherPose.x = GRINCH_ARENA_CENTER_X + dx * s;
        this.brotherPose.z = GRINCH_ARENA_CENTER_Z + dz * s;
      }
      if (this.brotherPose.z < -97.5) this.brotherPose.z = -97.5;
      return;
    }

    const distFromCenter = Math.hypot(this.brotherPose.x, this.brotherPose.z);
    const maxDist = VILLAGE_RADIUS - PLAYER_RADIUS;
    if (distFromCenter > maxDist && distFromCenter > 0.001) {
      const scale = maxDist / distFromCenter;
      this.brotherPose.x *= scale;
      this.brotherPose.z *= scale;
    }
    for (const col of COLLIDERS) {
      const dx = this.brotherPose.x - col.x;
      const dz = this.brotherPose.z - col.z;
      const dist = Math.hypot(dx, dz);
      const minDist = col.radius + PLAYER_RADIUS;
      if (dist < minDist && dist > 0.0001) {
        const push = (minDist - dist) / dist;
        this.brotherPose.x += dx * push;
        this.brotherPose.z += dz * push;
      }
    }
  }

  private findLukeCoopAimTarget(fwdX: number, fwdZ: number): string | null {
    let bestId: string | null = null;
    let bestScore = Infinity;
    const lx = this.brotherPose.x;
    const lz = this.brotherPose.z;

    for (const target of this.targets) {
      if (!this.canHitWithSnowball(target)) continue;
      const dx = target.x - lx;
      const dz = target.z - lz;
      const d = Math.hypot(dx, dz);
      if (d < 0.8 || d > 34) continue;
      const angle = Math.acos(Math.max(-1, Math.min(1, (dx * fwdX + dz * fwdZ) / d)));
      if (angle <= (this.assistLuke ? 0.85 : AIM_ASSIST_CONE)) {
        const priority = this.assistLuke ? 10 : 1;
        const score = angle * 10 + d * 0.12 - this.bellPriority(target) * priority;
        if (score < bestScore) {
          bestScore = score;
          bestId = target.id;
        }
      }
    }
    if (this.phase === "explore") {
      for (const mob of this.minecraftMobs) {
        const dx = mob.x - lx;
        const dz = mob.z - lz;
        const d = Math.hypot(dx, dz);
        if (d < 0.8 || d > 34) continue;
        const angle = Math.acos(Math.max(-1, Math.min(1, (dx * fwdX + dz * fwdZ) / d)));
        if (angle <= AIM_ASSIST_CONE) {
          const score = angle * 10 + d * 0.12 + 0.15;
          if (score < bestScore) {
            bestScore = score;
            bestId = mob.id;
          }
        }
      }
    }
    return bestId;
  }

  private launchPlayer2Snowball(fwdX: number, fwdZ: number): void {
    const lx = this.brotherPose.x;
    const ly = EYE_HEIGHT - 0.15 + this.p2JumpY;
    const lz = this.brotherPose.z;
    let dirX = fwdX;
    let dirY = 0.08;
    let dirZ = fwdZ;

    if (this.p2AimTargetId) {
      const target = this.targets.find((item) => item.id === this.p2AimTargetId && item.visible);
      const mob = !target ? this.minecraftMobs.find((m) => m.id === this.p2AimTargetId) : undefined;
      if (target) {
        const dx = target.x - lx;
        const dy = target.y - ly;
        const dz = target.z - lz;
        const len = Math.hypot(dx, dy, dz);
        if (len > 0.1) {
          dirX = dx / len;
          dirY = dy / len;
          dirZ = dz / len;
        }
      } else if (mob) {
        const dx = mob.x - lx;
        const dy = 1.45 - ly;
        const dz = mob.z - lz;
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
      kind: "snowball",
      x: lx + fwdX * 0.9,
      y: ly,
      z: lz + fwdZ * 0.9,
      vx: (dirX / len) * speed,
      vy: (dirY / len) * speed,
      vz: (dirZ / len) * speed,
      life: 0,
      maxLife: 1.5,
      superCharged: this.superLauncher
    });
  }

  private updateJumpSprings(dt: number): void {
    for (const sp of this.jumpSprings) {
      sp.bounceTimer = Math.max(0, sp.bounceTimer - dt);
      if (this.jumpY < 0.25 && Math.hypot(this.x - sp.x, this.z - sp.z) <= 1.75) {
        this.jumpVy = 12.6;
        this.jumpY = 0.26;
        sp.bounceTimer = 0.7;
        this.springBounces += 1;
        this.speedBoostTimer = Math.max(this.speedBoostTimer, 2.2);
        this.pushSound("hippo_boing");
        this.pushVfx({ kind: "shockwave", x: sp.x, y: 0.4, z: sp.z, color: 0xffd76a, scale: 5.5 });
        this.pushVfx({ kind: "burst", x: sp.x, y: 1.2, z: sp.z, color: 0x38bdf8, scale: 3.5 });
        this.snowballToast = "BOING! Sonic Bumper Spring Mega Jump!";
        this.snowballToastTimer = 2.0;
      }
      if (
        this.coopMode &&
        this.p2JumpY < 0.25 &&
        Math.hypot(this.brotherPose.x - sp.x, this.brotherPose.z - sp.z) <= 1.75
      ) {
        this.p2JumpVy = 12.6;
        this.p2JumpY = 0.26;
        sp.bounceTimer = 0.7;
        this.springBounces += 1;
        this.pushSound("hippo_boing");
        this.pushVfx({ kind: "shockwave", x: sp.x, y: 0.4, z: sp.z, color: 0xff4b5c, scale: 5.5 });
      }
    }
  }

  private advanceSnowmanPad(pad: SnowmanBuildPad): void {
    if (pad.stage >= 3) return;
    pad.stage = (pad.stage + 1) as 1 | 2 | 3;
    this.pushVfx({ kind: "voxel_snow_burst", x: pad.x, y: 0.9 + pad.stage * 0.5, z: pad.z, color: 0xffffff, scale: 3.0 });
    if (pad.stage < 3) {
      this.pushSound("collect");
      this.snowballToast = `Rolled Snowman Layer ${pad.stage}/3! Press E again to add the next part!`;
      this.snowballToastTimer = 2.4;
    } else {
      this.pushSound("quest_complete");
      this.pushVfx({ kind: "heart_bloom", x: pad.x, y: 2.3, z: pad.z, color: 0xffd76a, scale: 5.5 });
      const totalBuilt = this.snowmanPads.filter((p) => p.stage >= 3).length;
      this.snowballToast =
        totalBuilt >= this.snowmanPads.length
          ? "MASTER SNOWMAN BUILDER! All 3 Holiday Snowmen are cheering!"
          : `Hooray! Holiday Snowman Built (${totalBuilt}/${this.snowmanPads.length})!`;
      this.snowballToastTimer = 3.5;
    }
  }

  private openGiftBox(box: GiftBoxItem): void {
    if (box.opened) return;
    box.opened = true;
    box.openAnim = 0.05;
    this.saveDirty = true;

    const openedCount = this.giftBoxes.filter((g) => g.opened).length;
    this.pushVfx({ kind: "shockwave", x: box.x, y: 0.9, z: box.z, color: 0xffd76a, scale: 5.5 });
    this.pushVfx({ kind: "burst", x: box.x, y: 1.4, z: box.z, color: box.color, scale: 4.0 });

    if (box.surprise === "candy_boost") {
      this.speedBoostTimer = Math.max(this.speedBoostTimer, 6.0);
      this.pushSound("sonic_ring");
      this.snowballToast = `GIFT ${openedCount}/${this.giftBoxes.length}: Candy Cane Turbo! 6s Super Speed Boost!`;
    } else if (box.surprise === "giant_fireworks") {
      this.pushSound("finale_fanfare");
      this.pushVfx({ kind: "heart_bloom", x: 0, y: 15, z: 0, color: 0xff4b77, scale: 9.0 });
      this.pushVfx({ kind: "heart_bloom", x: 5, y: 17, z: 3, color: 0xffd76a, scale: 8.5 });
      this.pushVfx({ kind: "heart_bloom", x: -5, y: 16, z: -3, color: 0x38bdf8, scale: 8.5 });
      this.snowballToast = `GIFT ${openedCount}/${this.giftBoxes.length}: GIANT CHRISTMAS TREE FIREWORKS!`;
    } else if (box.surprise === "rainbow_snow") {
      this.rainbowSnowTimer = 12.0;
      this.pushSound("quest_complete");
      this.pushVfx({ kind: "burst", x: box.x, y: 1.8, z: box.z, color: 0xc084fc, scale: 4.5 });
      this.snowballToast = `GIFT ${openedCount}/${this.giftBoxes.length}: RAINBOW SNOWBALL POWER for 12s!`;
    } else {
      this.saberHintTimer = Math.max(this.saberHintTimer, 5.0);
      this.pushSound("bell");
      this.pushSound("saber_roar");
      this.pushVfx({ kind: "voxel_snow_burst", x: box.x, y: 1.4, z: box.z, color: 0xffffff, scale: 4.0 });
      this.snowballToast = `GIFT ${openedCount}/${this.giftBoxes.length}: Jingle Giggle Surprise! Saber dances with joy!`;
    }
    this.snowballToastTimer = 3.6;
  }

  private handleRangeTargetHit(rt: RangeTarget): void {
    rt.spinTimer = 1.05;
    this.rangeHits += 1;
    this.saveDirty = true;
    this.pushSound("bell");
    this.pushSound("collect");
    this.pushVfx({ kind: "burst", x: rt.x, y: rt.y, z: rt.z, color: 0xffd76a, scale: 3.4 });
    this.pushVfx({ kind: "shockwave", x: rt.x, y: rt.y, z: rt.z, color: 0xff4b5c, scale: 4.5 });

    if (this.rangeHits >= 5 && !this.sharpshooterUnlocked) {
      this.sharpshooterUnlocked = true;
      this.rangeFireworksTimer = 4.2;
      this.pushSound("finale_fanfare");
      this.pushVfx({ kind: "heart_bloom", x: rt.x, y: 12, z: rt.z, color: 0xff4b77, scale: 8.5 });
      this.pushVfx({ kind: "heart_bloom", x: rt.x - 3, y: 14, z: rt.z + 3, color: 0xffd76a, scale: 8.0 });
      this.pushVfx({ kind: "heart_bloom", x: rt.x + 2, y: 13, z: rt.z - 3, color: 0x38bdf8, scale: 8.0 });
      this.snowballToast = "SHARPSHOOTER! 5 Bullseyes on the Snow Target Range! Firework Rain!";
      this.snowballToastTimer = 4.5;
    } else {
      this.snowballToast = this.sharpshooterUnlocked
        ? `BULLSEYE! Snow Range Score: ${this.rangeHits}!`
        : `BULLSEYE! Snow Target Range: ${this.rangeHits}/5 for Firework Rain!`;
      this.snowballToastTimer = 2.4;
    }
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

  private updateGingerbreadMen(): void {
    for (const gb of this.gingerbreadMen) {
      if (gb.found) continue;
      const hitP1 = Math.hypot(this.x - gb.x, this.z - gb.z) <= 2.15;
      const hitP2 = this.coopMode && Math.hypot(this.brotherPose.x - gb.x, this.brotherPose.z - gb.z) <= 2.15;
      if (hitP1 || hitP2) {
        this.collectGingerbreadMan(gb);
      }
    }
  }

  private collectGingerbreadMan(gb: GingerbreadMan): void {
    if (gb.found) return;
    gb.found = true;
    this.saveDirty = true;
    const foundCount = this.gingerbreadMen.filter((g) => g.found).length;
    this.pushSound("collect");
    this.pushSound("bell");
    this.pushVfx({ kind: "burst", x: gb.x, y: 1.4, z: gb.z, color: 0xffd76a, scale: 3.6 });
    this.pushVfx({ kind: "shockwave", x: gb.x, y: 0.5, z: gb.z, color: 0xff9ed2, scale: 4.8 });

    if (foundCount >= this.gingerbreadMen.length) {
      this.rainbowTreeShow = true;
      this.pushSound("finale_fanfare");
      this.pushVfx({ kind: "heart_bloom", x: 0, y: 14, z: 0, color: 0xff4b77, scale: 9.5 });
      this.pushVfx({ kind: "heart_bloom", x: 4, y: 16, z: 4, color: 0x38bdf8, scale: 9.0 });
      this.pushVfx({ kind: "heart_bloom", x: -4, y: 15, z: -4, color: 0x4ade80, scale: 9.0 });
      this.snowballToast =
        "ALL 5 GINGERBREAD MEN FOUND! Super Christmas Tree Rainbow Light Show UNLOCKED!";
      this.snowballToastTimer = 5.0;
    } else {
      this.snowballToast = `YUM! Found Golden Gingerbread Man ${foundCount}/${this.gingerbreadMen.length} (${gb.label})!`;
      this.snowballToastTimer = 3.2;
    }
  }

  launchFireworkShow(fx: number, fz: number, label: string): void {
    this.fireworksLaunched += 1;
    this.manualFireworksTimer = 4.2;
    this.manualFireworkX = fx;
    this.manualFireworkZ = fz;
    this.pushSound("sleigh_takeoff");
    this.pushSound("finale_fanfare");
    this.pushVfx({ kind: "shockwave", x: fx, y: 0.9, z: fz, color: 0xffd76a, scale: 5.0 });
    this.pushVfx({ kind: "heart_bloom", x: fx, y: 16, z: fz, color: 0xff4b77, scale: 9.5 });
    this.pushVfx({ kind: "heart_bloom", x: fx + 5, y: 18, z: fz - 4, color: 0x38bdf8, scale: 9.0 });
    this.pushVfx({ kind: "heart_bloom", x: fx - 5, y: 17, z: fz + 4, color: 0xffd76a, scale: 9.0 });
    this.snowballToast = `BOOM! 2026 Christmas Firework Show launched over ${label}!`;
    this.snowballToastTimer = 3.6;
  }

  private updateSoccerBall(dt: number): void {
    // Players (P1 & P2) can dribble and kick the 3D Soccer Ball into either Foster City goal!
    const kickers: [number, number, HeroId][] = [[this.x, this.z, this.activeHero]];
    if (this.coopMode) {
      kickers.push([this.brotherPose.x, this.brotherPose.z, "luke"]);
    }
    for (const [kx, kz, kickerHero] of kickers) {
      const dx = this.soccerBallX - kx;
      const dz = this.soccerBallZ - kz;
      const d = Math.hypot(dx, dz);
      if (d < 1.35 && d > 0.001) {
        this.soccerBallVx = (dx / d) * 11.5;
        this.soccerBallVz = (dz / d) * 11.5;
        this.lastSoccerKicker = kickerHero;
        this.pushSound("hippo_boing");
      }
    }

    this.soccerBallX += this.soccerBallVx * dt;
    this.soccerBallZ += this.soccerBallVz * dt;
    const damp = Math.max(0, 1 - dt * 2.1);
    this.soccerBallVx *= damp;
    this.soccerBallVz *= damp;

    const relX = this.soccerBallX - FOSTER_SOCCER_X;
    const relZ = this.soccerBallZ - FOSTER_SOCCER_Z;

    // Check Goal Scored at West (-5.4) or East (+5.4) white goal mouth (|relZ| <= 1.7)!
    if (Math.abs(relX) >= 5.2 && Math.abs(relZ) <= 1.75) {
      this.soccerGoalsScored += 1;
      if (this.lastSoccerKicker === "luke") {
        this.soccerLukeGoals += 1;
        if (this.soccerMatchActive) this.soccerMatchLukeGoals += 1;
      } else {
        this.soccerJohnGoals += 1;
        if (this.soccerMatchActive) this.soccerMatchJohnGoals += 1;
      }
      this.saveDirty = true;
      this.pushSound("finale_fanfare");
      this.pushSound("bell");
      this.pushVfx({
        kind: "heart_bloom",
        x: this.soccerBallX,
        y: 3.5,
        z: this.soccerBallZ,
        color: 0x4ade80,
        scale: 7.5
      });
      this.pushVfx({
        kind: "shockwave",
        x: this.soccerBallX,
        y: 0.6,
        z: this.soccerBallZ,
        color: 0xffd76a,
        scale: 6.0
      });
      const scorerLabel = this.lastSoccerKicker === "john" ? "JOHN" : "LUKE";
      this.snowballToast =
        `GOOOAAAL!! ${scorerLabel} scores! Foster City Soccer: John ${this.soccerJohnGoals} - Luke ${this.soccerLukeGoals}!`;
      this.snowballToastTimer = 3.5;
      // Reset soccer ball to center kickoff circle!
      this.soccerBallX = FOSTER_SOCCER_X;
      this.soccerBallZ = FOSTER_SOCCER_Z;
      this.soccerBallVx = 0;
      this.soccerBallVz = 0;
      return;
    }

    // Bounce cleanly off field touchlines so the soccer ball never gets lost!
    if (Math.abs(relX) > 5.75) {
      this.soccerBallX = FOSTER_SOCCER_X + Math.sign(relX) * 5.75;
      this.soccerBallVx *= -0.65;
    }
    if (Math.abs(relZ) > 3.7) {
      this.soccerBallZ = FOSTER_SOCCER_Z + Math.sign(relZ) * 3.7;
      this.soccerBallVz *= -0.65;
    }
  }

  private triggerPrimaryAction(fwdX: number, fwdZ: number): void {
    this.toolSwing = 1;
    if (this.activeHero === "john") {
      // John digs up a pile of snow with his Snow Shovel, uncovers hidden clues, AND flings a snow pile!
      this.actionCooldown = 0.44;
      this.scanPulse = 1;
      this.pushSound("shovel_dig");
      const digX = this.x + fwdX * 1.8;
      const digZ = this.z + fwdZ * 1.8;
      this.dugSnowPiles.push({
        id: this.nextProjectileId++,
        x: digX,
        z: digZ,
        life: 0,
        maxLife: 12.0
      });
      if (this.dugSnowPiles.length > 8) {
        this.dugSnowPiles.shift();
      }
      this.pushVfx({
        kind: "snow_dig",
        x: digX,
        y: 0.25,
        z: digZ,
        color: 0xf4f9ff,
        scale: 3.8
      });
      this.runJohnStarlightScan(fwdX, fwdZ);
      // John's shovel dig also builds any nearby interactive Snowman Pad!
      for (const pad of this.snowmanPads) {
        if (pad.stage < 3 && Math.hypot(pad.x - this.x, pad.z - this.z) <= 4.6) {
          this.advanceSnowmanPad(pad);
          break;
        }
      }
      // John's shovel dig also opens any nearby wrapped Gift Box under the Plaza Tree!
      for (const box of this.giftBoxes) {
        if (!box.opened && Math.hypot(box.x - this.x, box.z - this.z) <= 4.0) {
          this.openGiftBox(box);
          break;
        }
      }
      // John's shovel dig also opens John's After-School Mystery Box or cheers Puppy on!
      if (!this.puppyUnlocked && Math.hypot(this.x - PUPPY_BOX_X, this.z - PUPPY_BOX_Z) <= 4.5) {
        this.unlockJohnPuppy();
      } else if (this.puppyUnlocked) {
        this.puppyCheerTimer = 1.6;
        this.setPuppyBubble("Dig! Dig! Woof!", 1.8);
      }
      // John's shovel dig also builds snow blocks inside the Snow Fort Sandbox!
      if (Math.hypot(this.x - SNOW_FORT_X, this.z - SNOW_FORT_Z) <= SNOW_FORT_RADIUS) {
        this.placeSnowFortBlock();
      }
      if (this.johnOnHouseRoof) {
        this.johnHouseSnowballsThrown += 1;
        this.saveDirty = true;
        this.pushSound("snowball");
        this.launchSnowProjectile(fwdX, fwdZ, "snowball");
        this.snowballToast =
          `ROOFTOP SNOWBALL #${this.johnHouseSnowballsThrown}! John blasts snow from his Painted House roof!`;
        this.snowballToastTimer = 2.8;
      } else {
        this.launchSnowProjectile(fwdX, fwdZ, "shovel_snow");
      }
    } else {
      this.actionCooldown = this.superLauncher ? 0.24 : 0.32;
      this.pushSound("snowball");
      this.launchSnowProjectile(fwdX, fwdZ, "snowball");
    }
  }

  private runJohnStarlightScan(fwdX: number, fwdZ: number): void {
    // Check if John dug up one of the 3 hidden 2026 Secret Christmas Letters!
    for (const letter of this.secretLetters) {
      if (letter.found) continue;
      if (Math.hypot(letter.x - this.x, letter.z - this.z) <= 6.2) {
        letter.found = true;
        this.saveDirty = true;
        this.updateGoldenCrownFlag();
        this.pushSound("quest_complete");
        this.pushVfx({ kind: "heart_bloom", x: letter.x, y: 1.5, z: letter.z, color: 0xffd76a, scale: 6 });
        this.dialogue = {
          speaker: letter.title,
          text: letter.message,
          portrait: "img/christmas_tree.jpg",
          accent: "#ffd76a"
        };
        if (this.goldenCrownUnlocked) {
          this.snowballToast = "ALL 3 SECRET LETTERS FOUND! Golden Christmas Crown Unlocked for John & Luke!";
          this.snowballToastTimer = 4.5;
        }
        return;
      }
    }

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

    // Choose just one shovel target per swing, including at the map spawn.
    let chosen: InteractiveTarget | undefined;
    let best = Infinity;
    for (const target of this.targets) {
      if (!this.isTargetActionableForActiveHero(target) || target.kind === "star_pedestal") continue;
      const dx = target.x - this.x;
      const dz = target.z - this.z;
      const dist = Math.hypot(dx, dz);
      const maxRange = target.questId === "act5" ? 30 : 16;
      if (dist > maxRange) continue;
      const dot = dist > 0.01 ? (dx * fwdX + dz * fwdZ) / dist : 1;
      if (dot < 0.55 && dist > 6.5) continue;

      const score = target.id === this.aimTargetId ? -1 : dist + (1 - dot) * 4;
      if (score < best) {
        chosen = target;
        best = score;
      }
    }
    if (chosen) {
      const target = chosen;
      if (target.kind === "grinch_cloud") {
        target.revealed = true;
        target.pulseTimer = 2;
        this.pushSound("discover");
        this.setSaberBubble("Luke, pop the gold cloud!");
      } else if (target.kind === "invitation") {
        target.activated = true;
        this.pushSound("discover");
        this.checkGrinchRoundReady();
      } else if (target.kind === "snow_mound" && this.questAStage === "scan_mounds") {
        target.activated = true;
        target.pulseTimer = 2.0;
        this.pushSound("discover", target, this.countDone("snow_mound") === 1 ? "john" : undefined);
        this.pushVfx({ kind: "burst", x: target.x, y: target.y, z: target.z, color: 0xffd76a, scale: 2.5 });
        this.checkQuestAMoundsComplete();
      } else if (target.kind === "porch_track" && this.questBStage === "scan_porch") {
        target.activated = true;
        target.pulseTimer = 2.0;
        this.pushSound("discover");
        this.pushVfx({ kind: "burst", x: target.x, y: target.y, z: target.z, color: 0xffa63d, scale: 2.5 });
        this.checkQuestBTracksComplete();
      } else if (target.kind === "music_rune" && this.questCStage !== "complete") {
        target.activated = true;
        target.pulseTimer = 2.0;
        this.pushSound("bell",target);
        this.pushVfx({ kind: "burst", x: target.x, y: target.y, z: target.z, color: 0xff9ed2, scale: 2.8 });
        this.checkQuestCRunesComplete();
      } else if (target.kind === "toy_gear" && this.act4Stage === "align_gears") {
        target.activated = true;
        target.pulseTimer = 2.0;
        this.pushSound("bell",target);
        this.pushVfx({ kind: "burst", x: target.x, y: target.y, z: target.z, color: 0xffd76a, scale: 2.8 });
        const gear = this.countDone("toy_gear");
        this.revealTarget("a4_latch_" + gear);
        if (gear === 3) this.revealTarget("a4_latch_4");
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
        text: "Awesome! My Snow Shovel dug up a hidden golden snowflake nearby!",
        portrait: "img/saber_closeup.jpg",
        accent: "#ffd76a"
      };
      this.pushSound("discover");
    }
  }

  private launchSnowProjectile(
    fwdX: number,
    fwdZ: number,
    kind: "snowball" | "shovel_snow"
  ): void {
    let dirX = fwdX * Math.cos(this.pitch);
    let dirY = Math.sin(this.pitch) + (kind === "shovel_snow" ? 0.16 : 0.08);
    let dirZ = fwdZ * Math.cos(this.pitch);

    if (this.aimTargetId) {
      const target =
        kind === "snowball"
          ? this.targets.find((item) => item.id === this.aimTargetId && item.visible)
          : undefined;
      const mob = !target ? this.minecraftMobs.find((m) => m.id === this.aimTargetId) : undefined;
      const rangeT = !target && !mob ? this.rangeTargets.find((r) => r.id === this.aimTargetId) : undefined;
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
      } else if (mob) {
        const dx = mob.x - this.x;
        const dy = 1.45 - (EYE_HEIGHT - 0.15);
        const dz = mob.z - this.z;
        const len = Math.hypot(dx, dy, dz);
        if (len > 0.1) {
          dirX = dx / len;
          dirY = dy / len;
          dirZ = dz / len;
        }
      } else if (rangeT) {
        const dx = rangeT.x - this.x;
        const dy = rangeT.y - (EYE_HEIGHT - 0.15);
        const dz = rangeT.z - this.z;
        const len = Math.hypot(dx, dy, dz);
        if (len > 0.1) {
          dirX = dx / len;
          dirY = dy / len;
          dirZ = dz / len;
        }
      } else if (this.aimTargetId === "foster_soccer_ball") {
        const dx = this.soccerBallX - this.x;
        const dy = 0.55 - (EYE_HEIGHT - 0.15);
        const dz = this.soccerBallZ - this.z;
        const len = Math.hypot(dx, dy, dz);
        if (len > 0.1) {
          dirX = dx / len;
          dirY = dy / len;
          dirZ = dz / len;
        }
      }
    }

    const len = Math.hypot(dirX, dirY, dirZ) || 1;
    const baseSpeed = kind === "shovel_snow" ? SNOWBALL_SPEED * 0.86 : SNOWBALL_SPEED;
    const speed = kind === "snowball" && this.superLauncher ? baseSpeed * 1.18 : baseSpeed;
    this.snowballs.push({
      id: this.nextProjectileId++,
      kind,
      x: this.x + fwdX * 0.9,
      y: this.bridgeY + this.jumpY + (kind === "shovel_snow" ? EYE_HEIGHT - 0.35 : EYE_HEIGHT - 0.15),
      z: this.z + fwdZ * 0.9,
      vx: (dirX / len) * speed,
      vy: (dirY / len) * speed,
      vz: (dirZ / len) * speed,
      life: 0,
      maxLife: 1.5,
      superCharged: kind === "snowball" && this.superLauncher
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
      if (ball.kind === "snowball") {
        for (const target of this.targets) {
          if (!this.canHitWithSnowball(target)) continue;
          const dist = Math.hypot(ball.x - target.x, ball.y - target.y, ball.z - target.z);
          if (dist <= target.radius + 0.55) {
            hit = true;
            this.handleSnowballHit(target);
            break;
          }
        }
      }

      // Brothers' Teamwork Combo: Luke blasts John's freshly dug snow pile into a Confetti Firework!
      if (!hit && this.phase === "explore" && ball.kind === "snowball") {
        for (let i = 0; i < this.dugSnowPiles.length; i += 1) {
          const pile = this.dugSnowPiles[i];
          if (Math.hypot(ball.x - pile.x, ball.z - pile.z) <= 1.55 && ball.y <= 1.8) {
            hit = true;
            this.detonateDugSnowPile(i, ball);
            break;
          }
        }
      }

      // Check playful snow hits on roaming Minecraft characters (both Luke's snowballs & John's flung snow scoops!)
      if (!hit && this.phase === "explore") {
        const hitPad = ball.kind === "shovel_snow" ? 0.85 : 0.5;
        for (const mob of this.minecraftMobs) {
          const distXZ = Math.hypot(ball.x - mob.x, ball.z - mob.z);
          if (distXZ <= mob.radius + hitPad && ball.y >= 0.15 && ball.y <= 3.2) {
            hit = true;
            this.handleMinecraftSnowballHit(mob, ball);
            break;
          }
        }
      }

      // Check playful hits on the 3 sliding Christmas Snow Target Range bullseyes!
      if (!hit && this.phase === "explore") {
        const pad = ball.kind === "shovel_snow" ? 0.75 : 0.5;
        for (const rt of this.rangeTargets) {
          const dist = Math.hypot(ball.x - rt.x, ball.y - rt.y, ball.z - rt.z);
          if (dist <= rt.radius + pad) {
            hit = true;
            this.handleRangeTargetHit(rt);
            break;
          }
        }
      }

      // Snowball / Shovel hits on Luke's Penguin Zoo Floating Cheer Snow-Targets!
      if (!hit && this.phase === "explore") {
        for (let i = 0; i < PENGUIN_ZOO_TARGETS.length; i += 1) {
          const tgt = PENGUIN_ZOO_TARGETS[i];
          if (Math.hypot(ball.x - tgt.x, ball.y - tgt.y, ball.z - tgt.z) <= 1.45) {
            hit = true;
            this.hitPenguinZooTarget(i);
            break;
          }
        }
      }

      // Snowball / Shovel Power-Kick on the Foster City 3D Soccer Ball!
      if (!hit && this.phase === "explore") {
        const dBall = Math.hypot(ball.x - this.soccerBallX, ball.z - this.soccerBallZ);
        if (dBall <= 1.35 && ball.y >= 0.12 && ball.y <= 2.3) {
          hit = true;
          const vLen = Math.hypot(ball.vx, ball.vz) || 1;
          const kickSpeed = ball.superCharged ? 17.5 : 14.8;
          this.soccerBallVx = (ball.vx / vLen) * kickSpeed;
          this.soccerBallVz = (ball.vz / vLen) * kickSpeed;
          this.lastSoccerKicker = ball.kind === "shovel_snow" ? "john" : "luke";
          this.pushSound("hippo_boing");
          this.pushVfx({
            kind: "voxel_snow_burst",
            x: this.soccerBallX,
            y: 0.7,
            z: this.soccerBallZ,
            color: 0x4ade80,
            scale: 3.0
          });
          this.snowballToast =
            ball.kind === "shovel_snow"
              ? "POWER SCOOP! John blasted the Soccer Ball across the field!"
              : "SUPER SHOT! Luke's Snowball power-kicked the Soccer Ball!";
          this.snowballToastTimer = 2.0;
        }
      }

      // Snowball knockdown on custom built Snow Fort Sandbox blocks!
      if (!hit && this.phase === "explore" && ball.kind === "snowball" && this.snowFortBlocks.length > 0) {
        for (let i = 0; i < this.snowFortBlocks.length; i += 1) {
          const blk = this.snowFortBlocks[i];
          if (Math.hypot(ball.x - blk.x, ball.y - blk.y, ball.z - blk.z) <= 1.1) {
            hit = true;
            this.snowFortBlocks.splice(i, 1);
            this.pushSound("minecraft_bonk");
            this.pushVfx({
              kind: "voxel_snow_burst",
              x: blk.x,
              y: blk.y,
              z: blk.z,
              color: 0xffffff,
              scale: 3.4
            });
            this.snowballToast = "BOOM! Snowball blasted a Snow Fort block into snowflakes!";
            this.snowballToastTimer = 2.0;
            break;
          }
        }
      }

      // Splash burst when John's flung snow pile lands on the snow ground!
      if (!hit && ball.kind === "shovel_snow" && ball.y <= 0.25) {
        this.pushVfx({
          kind: "burst",
          x: ball.x,
          y: 0.35,
          z: ball.z,
          color: 0xeef7ff,
          scale: 2.2
        });
        hit = true;
      }

      if (!hit && ball.life < ball.maxLife && ball.y > 0.12) {
        alive.push(ball);
      }
    }
    this.snowballs = alive;
  }

  private updateDugSnowPiles(dt: number): void {
    const alive: DugSnowPile[] = [];
    for (const p of this.dugSnowPiles) {
      p.life += dt;
      if (p.life < p.maxLife) alive.push(p);
    }
    this.dugSnowPiles = alive;
  }

  private detonateDugSnowPile(pileIndex: number, ball: SnowballProjectile): void {
    const [pile] = this.dugSnowPiles.splice(pileIndex, 1);
    if (!pile) return;
    this.pushSound("snow_pile_boom");
    this.pushVfx({ kind: "shockwave", x: pile.x, y: 0.6, z: pile.z, color: 0xffd76a, scale: 8.5 });
    this.pushVfx({ kind: "heart_bloom", x: pile.x, y: 1.5, z: pile.z, color: 0xff4b77, scale: 6.5 });
    this.pushVfx({ kind: "burst", x: pile.x, y: 1.8, z: pile.z, color: 0x52d6ff, scale: 5.0 });

    let bonusMobs = 0;
    for (const mob of this.minecraftMobs) {
      if (Math.hypot(mob.x - pile.x, mob.z - pile.z) <= 6.0) {
        this.handleMinecraftSnowballHit(mob, ball);
        bonusMobs += 1;
      }
    }
    this.snowballToast =
      bonusMobs > 0
        ? `BOOM! John + Luke Snow-Pile Confetti Blast bonked ${bonusMobs} Minecraft mob(s)!`
        : "BOOM! John + Luke Snow-Pile Christmas Confetti Blast!";
    this.snowballToastTimer = 3.0;
  }

  private updateSonicRings(dt: number): void {
    for (const ring of this.sonicRings) {
      if (ring.collected) {
        if (!this.seattleLapActive) {
          ring.respawnTimer -= dt;
          if (ring.respawnTimer <= 0) {
            ring.collected = false;
          }
        }
        continue;
      }
      if (Math.hypot(this.x - ring.x, this.z - ring.z) <= 2.45) {
        ring.collected = true;
        ring.respawnTimer = 10.0;
        this.sonicRingsCollected += 1;
        this.speedBoostTimer = 3.5;
        this.pushSound("sonic_ring");
        this.pushVfx({ kind: "burst", x: ring.x, y: ring.y, z: ring.z, color: 0xffd76a, scale: 3.0 });

        if (this.seattleLapActive) {
          this.seattleLapRings += 1;
          if (this.seattleLapRings >= this.sonicRings.length) {
            this.seattleLapActive = false;
            const lapSec = Number(this.seattleLapTime.toFixed(1));
            if (this.seattleBestLapTime === null || lapSec < this.seattleBestLapTime) {
              this.seattleBestLapTime = lapSec;
            }
            this.seattleFireworksTimer = 4.8;
            this.pushSound("finale_fanfare");
            this.pushVfx({ kind: "heart_bloom", x: 0, y: 24, z: 50.5, color: 0x38bdf8, scale: 10 });
            this.pushVfx({ kind: "heart_bloom", x: -5, y: 26, z: 50.5, color: 0xffd76a, scale: 9 });
            this.snowballToast = `SONIC LAP COMPLETE in ${lapSec.toFixed(1)}s! Sonic, Tails, Knuckles & Amy cheer!`;
            this.snowballToastTimer = 4.5;
            for (const r of this.sonicRings) r.respawnTimer = 4.5;
          } else {
            this.snowballToast = `Ring ${this.seattleLapRings}/6! Keep zooming!`;
            this.snowballToastTimer = 1.8;
          }
        } else {
          this.snowballToast = `SONIC SPEED BOOST! Golden Rings: ${this.sonicRingsCollected}`;
          this.snowballToastTimer = 2.4;
        }
      }
    }
  }

  private updateReturnTosses(dt: number): void {
    if (this.grinchTosses.length === 0) return;
    const alive: GrinchTossItem[] = [];
    for (const item of this.grinchTosses) {
      item.life += dt;
      item.x += item.vx * dt;
      item.y += item.vy * dt;
      item.z += item.vz * dt;
      item.vy -= 4.2 * dt;
      const d = Math.hypot(item.x - this.x, item.z - this.z);
      if (d < 1.15 && Math.abs(item.y - EYE_HEIGHT) < 1.3) {
        this.giggleWiggleTimer = 0.5;
        this.pushSound("grinch_giggle");
        this.snowballToast = "Haha! A Minecraft friend bonked you back with a fluffy snowball!";
        this.snowballToastTimer = 2.0;
        continue;
      }
      if (item.life < 2.6 && item.y > 0.15) {
        alive.push(item);
      }
    }
    this.grinchTosses = alive;
  }

  private updateMinecraftMobs(dt: number): void {
    if (this.mcChallengeActive) {
      this.mcChallengeTimer = Math.max(0, this.mcChallengeTimer - dt);
      if (this.mcChallengeTimer <= 0) {
        this.mcChallengeActive = false;
        this.snowballToast = `Time's up! You scored ${this.mcChallengeHits}/10 hits! Press E in MC Park to try again!`;
        this.snowballToastTimer = 3.5;
      }
    }

    for (const mob of this.minecraftMobs) {
      if (mob.hitTimer > 0) {
        mob.hitTimer = Math.max(0, mob.hitTimer - dt);
        mob.x += mob.knockVx * dt;
        mob.z += mob.knockVz * dt;
        mob.knockVx *= Math.max(0, 1 - dt * 4.5);
        mob.knockVz *= Math.max(0, 1 - dt * 4.5);
        continue;
      }
      // Playful wandering loop around snowy home meadow
      const angle = this.elapsed * mob.speed + mob.phase;
      const targetX = mob.homeX + Math.cos(angle) * mob.patrolRadius;
      const targetZ = mob.homeZ + Math.sin(angle * 0.85) * mob.patrolRadius;
      const dx = targetX - mob.x;
      const dz = targetZ - mob.z;
      const rate = Math.min(1, dt * 2.8);
      mob.x += dx * rate;
      mob.z += dz * rate;
      if (Math.hypot(dx, dz) > 0.05) {
        mob.yaw = Math.atan2(dx, dz);
      }
    }
  }

  private handleMinecraftSnowballHit(mob: MinecraftMob, ball: SnowballProjectile): void {
    mob.hitCount += 1;
    mob.hitTimer = 1.15;
    this.minecraftHits += 1;

    const pushLen = Math.hypot(ball.vx, ball.vz) || 1;
    mob.knockVx = (ball.vx / pushLen) * 8.5;
    mob.knockVz = (ball.vz / pushLen) * 8.5;

    this.pushSound("minecraft_bonk");
    this.pushVfx({
      kind: "voxel_snow_burst",
      x: mob.x,
      y: 1.65,
      z: mob.z,
      color: mob.burstColor,
      scale: 3.4
    });
    this.pushVfx({
      kind: "burst",
      x: mob.x,
      y: 1.5,
      z: mob.z,
      color: mob.burstColor,
      scale: 3.2
    });

    if (mob.id === "mc_creeper") {
      this.pushSound("hippo_boing");
      this.pushVfx({ kind: "shockwave", x: mob.x, y: 1.2, z: mob.z, color: 0xffd76a, scale: 5.5 });
      this.pushVfx({ kind: "burst", x: mob.x, y: 1.8, z: mob.z, color: 0xff4b5c, scale: 3.5 });
    } else if (mob.id === "mc_enderman") {
      this.pushSound("psychic_hum");
      const hopAngle = this.minecraftHits * 2.1;
      mob.x = mob.homeX + Math.cos(hopAngle) * 4.2;
      mob.z = mob.homeZ + Math.sin(hopAngle) * 4.2;
      mob.knockVx = 0;
      mob.knockVz = 0;
      this.pushVfx({ kind: "burst", x: mob.x, y: 1.8, z: mob.z, color: 0xd946ef, scale: 3.8 });
    }

    // Playful return snowball tossed gently toward player every 2nd hit!
    if (this.minecraftHits % 2 === 0) {
      const dx = this.x - mob.x;
      const dz = this.z - mob.z;
      const len = Math.hypot(dx, dz) || 1;
      this.grinchTosses.push({
        id: this.nextProjectileId++,
        kind: "snowball",
        x: mob.x,
        y: 1.8,
        z: mob.z,
        vx: (dx / len) * 9.5,
        vy: 3.4,
        vz: (dz / len) * 9.5,
        life: 0
      });
    }

    // Track 30-second Snowball Challenge progress -> Golden Diamond Block Trophy at 10 hits!
    if (this.mcChallengeActive) {
      this.mcChallengeHits += 1;
      if (this.mcChallengeHits >= 10) {
        this.mcChallengeActive = false;
        this.mcTrophyUnlocked = true;
        this.diamondShovel = true;
        this.saveDirty = true;
        this.pushSound("finale_fanfare");
        this.pushVfx({ kind: "heart_bloom", x: -24, y: 3.0, z: 10, color: 0x38bdf8, scale: 9.0 });
        this.snowballToast =
          "CHAMPION! 10/10 Hits! Steve gifted John the Enchanted DIAMOND SHOVEL & Golden Trophy!";
        this.snowballToastTimer = 4.8;
        return;
      }
      this.snowballToast = `${mob.reactionLine} (Challenge ${this.mcChallengeHits}/10!)`;
      this.snowballToastTimer = 2.6;
      return;
    }

    this.snowballToast = `${mob.reactionLine} (MC Hits: ${this.minecraftHits})`;
    this.snowballToastTimer = 2.6;
  }

  private handleSnowballHit(target: InteractiveTarget): void {
    target.pulseTimer = 2.2;

    if (target.kind === "star_pedestal" && target.isRealStar && this.realStarRevealed) {
      target.activated = true;
      this.completeQuest("pokemon_cavern");
      return;
    }
    if (target.kind === "welcome_bell") {
      target.activated = true;
      this.pushSound("relay_last",target);
      this.checkGrinchRoundReady();
      return;
    }
    if (target.kind === "bell" && this.questAStage !== "complete") {
      if (target.orderIndex === this.bellNextOrder) {
        target.activated = true;
        this.pushSound(this.bellNextOrder === 1 ? "relay_low" : this.bellNextOrder === 2 ? "relay_high" : "relay_last", target,
          this.bellNextOrder === 1 ? "luke" : this.bellNextOrder === 3 ? "brothers" : undefined);
        this.bellNextOrder += 1;
        this.pushVfx({ kind: "burst", x: target.x, y: target.y, z: target.z, color: 0xffe066, scale: 3 });
        if (this.bellNextOrder > 3) this.completeQuest("jingle_bells");
      } else if (!target.activated) {
        const next = this.targets.find(t => t.kind === "bell" && t.orderIndex === this.bellNextOrder);
        if (next) next.pulseTimer = 2;
        this.dialogue = STORY_CARDS.qa_bell_wrong;
        this.pushSound("bell_oops");
      }
      return;
    }

    if (target.kind === "trap_lever" && this.questBStage === "pop_lever" && !target.activated) {
      target.activated = true;
      this.questBStage = "peace_table";
      this.revealTarget("qb_peace_table");
      this.pushVfx({ kind: "burst", x: target.x, y: target.y, z: target.z, color: 0xffa63d, scale: 3 });
      this.dialogue = STORY_CARDS.qb_lever_popped;
      this.pushSound("cartoon_zip");
      return;
    }

    if (target.kind === "frosted_lantern" && this.questCStage === "melt_lanterns" && !target.activated) {
      target.activated = true;
      this.pushSound("fire_melt",target);
      this.pushVfx({ kind: "burst", x: target.x, y: target.y, z: target.z, color: 0xff8c2b, scale: 3 });
      this.revealTarget(target.id.replace("lantern", "rune"));
      this.checkQuestCLanternsComplete();
      return;
    }

    if (target.kind === "peace_table" && this.questBStage === "peace_table" && !target.activated) {
      this.cheeseServed = true;
      this.checkPlaceSettings(target);
      return;
    }

    if (target.kind === "sleigh_latch" && this.santaGateUnlocked && !target.activated) {
      target.activated = true;
      this.pushSound("fire_melt",target);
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

  private checkPlaceSettings(table: InteractiveTarget): void {
    this.pushSound("collect");
    this.pushVfx({ kind: "burst", x: table.x, y: 2, z: table.z, color: 0xffd966, scale: 2 });
    if (this.milkServed && this.cheeseServed) {
      table.activated = true;
      this.completeQuest("tom_jerry");
    } else {
      this.dialogue = !this.milkServed ? STORY_CARDS.cheese_ready :
        this.questBStage === "pop_lever" ? STORY_CARDS.milk_ready : STORY_CARDS.qb_lever_popped;
    }
  }

  private checkQuestAMoundsComplete(): void {
    const number = this.countDone("snow_mound");
    this.revealTarget("qa_bell_" + number);
    this.setSaberBubble("Bell " + number + " found!");
    if (this.puppyUnlocked) this.setPuppyBubble("Luke! Ring " + this.bellNextOrder + "!");
    if (number === 3) {
      this.questAStage = "ring_bells";
      this.dialogue = STORY_CARDS.qa_bells_found;
    }
  }

  private checkQuestBTracksComplete(): void {
    const tracks = this.targets.filter((t) => t.kind === "porch_track");
    if (tracks.every((t) => t.activated)) {
      this.questBStage = "pop_lever";
      this.revealTarget("qb_peace_table");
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
      this.pushSound("psychic_hum");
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
    this.celebrationTime = 1.65;
    this.setSaberBubble("High five, team!", 1.8);
    if (this.puppyUnlocked) this.puppyCheerTimer = 1.8;
    const meta = QUEST_META[questId];
    this.ornamentsCollected.add(meta.ornamentId);
    for (const member of meta.squadUnlocked) {
      this.squadUnlocked.add(member);
    }

    if (questId === "jingle_bells") {
      this.questAStage = "complete";
      this.dialogue = STORY_CARDS.qa_complete;
      this.pushSound("hippo_boing");
    } else if (questId === "tom_jerry") {
      this.questBStage = "complete";
      this.dialogue = STORY_CARDS.qb_complete;
      this.pushSound("cartoon_zip");
    } else if (questId === "pokemon_cavern") {
      this.questCStage = "complete";
      this.dialogue = STORY_CARDS.qc_complete;
      this.pushSound("psychic_hum");
    }

    if (questId !== "jingle_bells") this.pushSound("quest_complete",undefined,"brothers");
    this.pushVfx({ kind: "shockwave", x: this.x, y: 1.0, z: this.z, color: 0xffd76a, scale: 6 });

    if (this.ornamentsCollected.size >= 3 && !this.santaGateUnlocked) {
      this.santaGateUnlocked = true;
      this.act4Stage = "align_gears";
      this.syncAct4WorldFlags();
      this.snowballToast = "All three ornaments! Santa's workshop is open!";
      this.snowballToastTimer = 4;
    }

    this.setTrackedZone(this.pickRecommendedZone());
    this.saveDirty = true;
  }
}
