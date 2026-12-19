import { BrotherPoses, canPose } from "./brotherPoses3d";
import { decorateHouse, forestRidge, NorthernLights, valleyHeight, winterPine } from "./winterVillage3d";
import { BrotherPortrait, parka } from "./brothers3d";
import { VillageLighting, SKY_YAW } from "./villageLighting3d";
import { FestivalBloom } from "./lighting3d";
import { Atmosphere } from "./atmosphere3d";
import { bootFloor, onRink, SnowLeg, WinterStride } from "./locomotion3d";
import { QualityControl, type Preference } from "./quality3d";
import * as THREE from "three";
import { FestivalStage, sealEnvelope } from "./festival3d";
import { BEAT, fade } from "./symphony";
import type { ChristmasFpsSimulation } from "./game";
import {
  applyGlbOverrides,
  loadGlbManifest,
  type GlbModelSlot,
  type GlbSlotTarget
} from "./glbModels";
import { createMinecraftCharacter, type Minecraft3DRig } from "./minecraft3d";
import {
  createSculptedCharacter,
  createSculptedPenguin,
  createSculptedPuppy,
  createSculptedSaber,
  type Penguin3DRig,
  type Puppy3DRig,
  type Saber3DRig,
  type SculptedCharacterId,
  type SculptedCharacterRig
} from "./models3d";
import { createSonicCharacter, type Sonic3DRig, type SonicCharId } from "./sonic3d";
import {
  createBlizzardSkyDomeTexture,
  createCandyStripeTexture,
  createCobblePlazaTexture,
  createGlowSpriteTexture,
  createPawprintTexture,
  createPixelOreTexture,
  createPixelWoodPlankTexture,
  createShadowDiscTexture,
  createSignTexture,
  createSkyDomeTexture,
  createSnowGroundTexture,
  createSnowflakeParticleTexture,
  createSunnySkyDomeTexture,
  createSweaterTexture,
  createWindowPaneTexture,
  createWoodLogTexture,
  loadPhotoTexture
} from "./textures3d";
import { WinterMaterials } from "./materials3d";
import type { HeroHatId, InteractiveTarget, MovementCue, OrnamentId, SkyTheme, VfxEvent } from "./types";
import {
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
  CHURCH_NATIVITY_X,
  CHURCH_NATIVITY_Z,
  CHURCH_X,
  CHURCH_Z,
  COLLIDERS,
  EYE_HEIGHT,
  FIREWORK_LAUNCHERS,
  FOSTER_BRIDGE_HALF_LEN,
  FOSTER_BRIDGE_HALF_WIDTH,
  FOSTER_CITY_X,
  FOSTER_CITY_Z,
  FOSTER_DOCK_X,
  FOSTER_DOCK_Z,
  FOSTER_LAGOON_RADIUS,
  FOSTER_PARK_X,
  FOSTER_PARK_Z,
  FOSTER_SOCCER_X,
  FOSTER_SOCCER_Z,
  ICE_RINK_RADIUS,
  ICE_RINK_X,
  ICE_RINK_Z,
  ICE_SLIDE_BOT_Z,
  ICE_SLIDE_TOP_Y,
  ICE_SLIDE_TOP_Z,
  ICE_SLIDE_X,
  JOHN_HOUSE_ROOF_Y,
  JOHN_HOUSE_X,
  JOHN_HOUSE_Z,
  JUKEBOX_X,
  JUKEBOX_Z,
  LANDMARKS,
  LANTERN_STANDS,
  PENGUIN_EASEL_X,
  PENGUIN_EASEL_Z,
  PENGUIN_FISH_X,
  PENGUIN_FISH_Z,
  PENGUIN_SLIDE_X,
  PENGUIN_SLIDE_Z,
  PENGUIN_ZOO_TARGETS,
  PENGUIN_ZOO_X,
  PENGUIN_ZOO_Z,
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
  getFosterCityBridgeY
} from "./world";

export type CameraPreset = "close" | "normal" | "wide";

export const CAMERA_PRESETS: Record<
  CameraPreset,
  { followDist: number; height: number; shoulderRight: number; label: string }
> = {
  close: { followDist: 4.0, height: 2.65, shoulderRight: 0.65, label: "Cam: Close" },
  normal: { followDist: 5.4, height: 3.25, shoulderRight: 0.72, label: "Cam: Normal" },
  wide: { followDist: 7.6, height: 4.55, shoulderRight: 0.6, label: "Cam: Wide" }
};

export const SKY_THEMES: Record<SkyTheme, { label: string }> = {
  starlight: { label: "Sky: Starlight" },
  sunny_day: { label: "Sky: Sunny Snow" },
  rainbow_blizzard: { label: "Sky: Blizzard" }
};

export interface Scene3DStats {
  webglAvailable: boolean;
  shadowsEnabled: boolean;
  toneMappingFilmic: boolean;
  cameraMode: "back_follow";
  cameraPreset: CameraPreset;
  cameraClipClamped: boolean;
  skyTheme: SkyTheme;
  jumpSpringCount: number;
  snowmanPadCount: number;
  giftBoxCount: number;
  activeHeroVisible: boolean;
  cameraDistanceFromHero: number;
  landmarkCount: number;
  lamppostCount: number;
  snowmanCount: number;
  pawprintCount: number;
  snowflakeMeshes: number;
  targetMeshes: number;
  snowballMeshes: number;
  sculptedCharacterCount: number;
  minecraftMobCount: number;
  sonicCharacterCount: number;
  hasSpaceNeedle: boolean;
  hasSeattleGreatWheel: boolean;
  hasJapanPokemonBackdrop: boolean;
  japanLandmarkCount: number;
  hasPolarExpressTrain: boolean;
  rangeTargetCount: number;
  hasIceSkatingRink: boolean;
  hasCandyCaneSlide: boolean;
  hasFosterCityLagoon: boolean;
  hasFosterCityBridge: boolean;
  hasLeoRyanPark: boolean;
  fosterGooseCount: number;
  hasSafewayStore: boolean;
  hasSoccerPlayground: boolean;
  hasSoccerScoreboard: boolean;
  hasChurchCupertino: boolean;
  hasChurchFoosballTable: boolean;
  hasCandlelightStand: boolean;
  hasNativityScene: boolean;
  churchChoirCount: number;
  ranchReindeerCount: number;
  workshopElfCount: number;
  hasNiceListBoard: boolean;
  hasToyConveyor: boolean;
  hasCheeseWindmill: boolean;
  hasCheeseCatapult: boolean;
  hasCountdownClockTower: boolean;
  hasSnowFortSandbox: boolean;
  hasChristmasJukebox: boolean;
  hasJohnPaintingHouse: boolean;
  johnHouseFlapOpen: boolean;
  johnHouseBakeryOpen: boolean;
  johnHouseGalleryCount: number;
  hasLukePenguinZoo: boolean;
  penguinZooCount: number;
  hasLukePenguinEasel: boolean;
  hasPenguinIgloo: boolean;
  paradeActive: boolean;
  snowFortBlockCount: number;
  activeHat: HeroHatId;
  gingerbreadCount: number;
  fireworkLauncherCount: number;
  lanternStandCount: number;
  activeSkyLanternCount: number;
  sleighChimneyCount: number;
  hasCoopOverheadBadges: boolean;
  hasSculptedSaber: boolean;
  hasSaberExpressiveRig: boolean;
  hasJohnPuppyMysteryBox: boolean;
  hasSculptedPuppy: boolean;
  puppyTailSegmentCount: number;
  saberCostumeCount: number;
  saberRideScale: number;
  saberTandemActive: boolean;
  activeSaberCookieCount: number;
  hasAuroraCurtain: boolean;
  fairytaleDetailCount: number;
  minecraftDetailCount: number;
  glbPipelineReady: boolean;
  glbLoadedCount: number;
  footprintCount: number;
  activeVfxCount: number;
  hasSkyDome: boolean;
  cameraX: number;
  cameraY: number;
  cameraZ: number;
}

interface BurstParticle {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  gravity: number;
  life: number;
  maxLife: number;
}

interface ShockwaveRing {
  mesh: THREE.Mesh;
  life: number;
  maxLife: number;
  maxScale: number;
}

interface FootprintDecal {
  mesh: THREE.Mesh;
  life: number;
  maxLife: number;
}

export class ChristmasRenderer3D {
  readonly webglAvailable: boolean;
  get shadowsEnabled(): boolean { return this.renderer?.shadowMap.enabled ?? false; }
  readonly toneMappingFilmic: boolean;

  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private hasSkyDome = false;
  private skyMesh: THREE.Mesh | null = null;
  private starlightSkyTex: THREE.Texture | null = null;
  private sunnySkyTex: THREE.Texture | null = null;
  private blizzardSkyTex: THREE.Texture | null = null;
  private hemiLight: THREE.HemisphereLight | null = null;
  private readonly village: VillageLighting;
  private readonly moonLight: THREE.DirectionalLight;
  private rimLight: THREE.DirectionalLight | null = null;
  skyTheme: SkyTheme = "starlight";
  private lamppostCount = 0;
  private snowmanCount = 0;

  private glowTex: THREE.Texture | null = null;
  private shadowTex: THREE.Texture | null = null;
  private johnSweaterTex: THREE.Texture | null = null;
  private lukeSweaterTex: THREE.Texture | null = null;
  private snowflakeTex: THREE.Texture | null = null;
  private fairytaleDetailCount = 0;
  private minecraftDetailCount = 0;
  private minecraftTorchFlames: THREE.Mesh[] = [];
  private glbLoadedSlots: GlbModelSlot[] = [];

  private treeLights: THREE.Mesh[] = [];
  private treeStar: THREE.Group | null = null;
  private treeOrnaments = new Map<OrnamentId, THREE.Mesh>();

  private activeHeroGroup: THREE.Group;
  private heroCoatMat: THREE.MeshStandardMaterial;
  private heroScarfMat: THREE.MeshStandardMaterial;
  private heroScarfTail: THREE.Group | null = null;
  private heroLeftLeg: SnowLeg;
  private heroRightLeg: SnowLeg;
  private heroLeftArm: THREE.Group;
  private heroRightArm: THREE.Group;
  private johnShovelTool: THREE.Group;
  private shovelBladeMat: THREE.MeshStandardMaterial | null = null;
  private shovelDiamondHalo: THREE.Sprite | null = null;
  private shovelSnowHeap: THREE.Mesh | null = null;
  private heroCrownGroup: THREE.Group | null = null;
  private heroHats: Partial<Record<HeroHatId, THREE.Group>> = {};
  private brotherHats: Partial<Record<HeroHatId, THREE.Group>> = {};
  private lastActiveHat: HeroHatId = "beanie";
  private p1OverheadBadge: THREE.Sprite | null = null;
  private p2OverheadBadge: THREE.Sprite | null = null;
  private lukeLauncherTool: THREE.Group;
  private saberRig: Saber3DRig | null = null;
  private saberGroup: THREE.Group;
  private puppyRig: Puppy3DRig | null = null;
  private puppyGroup: THREE.Group;
  private puppyBoxGroup: THREE.Group | null = null;
  private puppyBoxLid: THREE.Group | null = null;
  private puppyBoxHalo: THREE.Sprite | null = null;
  private puppyBubbleSprite: THREE.Sprite | null = null;
  private puppyBubbleCanvas: HTMLCanvasElement | null = null;
  private puppyBubbleTex: THREE.CanvasTexture | null = null;
  private lastPuppyBubbleText = "";
  private brotherGroup: THREE.Group;
  private brotherCoatMat: THREE.MeshStandardMaterial;
  private brotherScarfMat: THREE.MeshStandardMaterial;
  private brotherLeftLeg: SnowLeg;
  private brotherRightLeg: SnowLeg;
  private brotherRightArm: THREE.Group;
  private readonly brotherLeftArm = new THREE.Group();
  private heroPortrait!: BrotherPortrait;
  private partnerPortrait!: BrotherPortrait;
  private brotherLauncher: THREE.Group;
  cameraPreset: CameraPreset = "normal";
  private lastCameraDistFromHero = 0;
  private lastCameraClipClamped = false;
  private pawGroup: THREE.Group;
  private pawMeshes: THREE.Mesh[] = [];
  private pawTex: THREE.Texture | null = null;
  private lastTrackedZone = "";

  // Dynamic world props
  private hippoSnowdrift: THREE.Group | null = null;
  private rudolphNoseLight: THREE.PointLight | null = null;
  private iceWallMesh: THREE.Mesh | null = null;
  private psychicBridgeGroup: THREE.Group | null = null;
  private santaBlizzardGate: THREE.Mesh | null = null;
  private santaSleighGroup: THREE.Group | null = null;
  private grinchHeartMesh: THREE.Mesh | null = null;
  private grinchFortCannon: THREE.Group | null = null;
  private wrappedCannonGift: THREE.Group | null = null;
  private friendshipBeam: THREE.Mesh | null = null;
  private mcTrophyGroup: THREE.Group | null = null;
  private spaceNeedleElevator: THREE.Mesh | null = null;
  private seattleGreatWheel: THREE.Group | null = null;
  private seattleGondolas: THREE.Object3D[] = [];
  private hasSpaceNeedle = false;
  private hasSeattleGreatWheel = false;
  private hasJapanPokemonBackdrop = false;
  private japanLandmarkCount = 0;
  private hasPolarExpressTrain = false;
  private hasIceSkatingRink = false;
  private hasCandyCaneSlide = false;
  private hasFosterCityLagoon = false;
  private hasFosterCityBridge = false;
  private hasLeoRyanPark = false;
  private hasSafewayStore = false;
  private hasSoccerPlayground = false;
  private hasSoccerScoreboard = false;
  private hasChurchCupertino = false;
  private hasChurchFoosballTable = false;
  private hasCandlelightStand = false;
  private hasNativityScene = false;
  private churchBellGroup: THREE.Group | null = null;
  private churchFoosballRods: THREE.Group[] = [];
  private churchFoosballBall: THREE.Mesh | null = null;
  private churchCandleFlames: THREE.Mesh[] = [];
  private churchCandleHalos: THREE.Sprite[] = [];
  private churchCandleLight: THREE.PointLight | null = null;
  private churchChoirSingers: { group: THREE.Group; book: THREE.Group; phase: number }[] = [];
  private ranchReindeer: { group: THREE.Group; cx: number; cz: number; rx: number; rz: number; phase: number }[] = [];
  private workshopElves: { group: THREE.Group; arm: THREE.Object3D; phase: number }[] = [];
  private workshopFacadeGears: THREE.Mesh[] = [];
  private conveyorToys: { mesh: THREE.Object3D; offset: number }[] = [];
  private hasNiceListBoard = false;
  private hasToyConveyor = false;
  private hasCheeseWindmill = false;
  private hasCheeseCatapult = false;
  private hasCountdownClockTower = false;
  private hasSnowFortSandbox = false;
  private countdownCanvas: HTMLCanvasElement | null = null;
  private countdownTex: THREE.CanvasTexture | null = null;
  private lastCountdownKey = "";
  private saberFetchBallMesh: THREE.Group | null = null;
  private snowFortMeshes = new Map<number, THREE.Mesh>();
  private cheeseWindmillBlades: THREE.Group | null = null;
  private cheeseCatapultArm: THREE.Group | null = null;
  private bethlehemStarGroup: THREE.Group | null = null;
  private bethlehemBeamMat: THREE.MeshBasicMaterial | null = null;
  private churchFwTimer = 0;
  private foosballFwTimer = 0;
  private worldTourFwTimer = 0;
  private soccerFwTimer = 0;
  private partyFwTimer = 0;
  private lanternStandCount = 0;
  private skyLanternMeshes = new Map<number, THREE.Group>();
  private sleighChimneyBeacons: THREE.Group[] = [];
  private droppedGiftMeshes = new Map<number, THREE.Group>();
  private soccerScoreCanvas: HTMLCanvasElement | null = null;
  private soccerScoreTex: THREE.CanvasTexture | null = null;
  private lastScoreboardKey = "";
  private fosterCityBoats: { group: THREE.Group; radius: number; speed: number; phase: number }[] = [];
  private fosterPlayerBoat: THREE.Group | null = null;
  private fosterCityGeese: { group: THREE.Group; baseX: number; baseZ: number; phase: number }[] = [];
  private fosterSoccerBall: THREE.Group | null = null;
  private fosterFwTimer = 0.2;
  private fireworkLauncherCount = 0;
  private manualFwTimer = 0.2;
  private trainCars: THREE.Group[] = [];
  private trainSteamPuffs: THREE.Mesh[] = [];
  private rangeTargetMeshes = new Map<string, THREE.Group>();
  private gingerbreadMeshes = new Map<string, { group: THREE.Group; arm: THREE.Object3D }>();
  private rangeFwTimer = 0.2;
  private sakuraPetals: THREE.Mesh[] = [];
  private speedTrailTimer = 0;
  private readonly lights = new NorthernLights();
  private ridge!: THREE.Group;
  private footprints: FootprintDecal[] = [];
  private saberBubbleSprite: THREE.Sprite | null = null;
  private saberBubbleCanvas: HTMLCanvasElement | null = null;
  private saberBubbleTex: THREE.CanvasTexture | null = null;
  private lastSaberBubbleText = "";
  private saberTreatFishMesh: THREE.Group | null = null;
  private lastSaberRideScale = 1.0;
  private lastSaberTandemActive = false;
  private saberCookieMeshes = new Map<string, THREE.Group>();
  private saberScentArrow: THREE.Group | null = null;
  private saberHuntFwTimer = 0.2;
  private hasChristmasJukebox = false;
  private hasJohnPaintingHouse = false;
  private johnHouseFlapGroup: THREE.Group | null = null;
  private johnHouseMailboxFlag: THREE.Mesh | null = null;
  private johnHouseTrashLid: THREE.Mesh | null = null;
  private johnHouseClockMinHand: THREE.Object3D | null = null;
  private johnHouseClockHourHand: THREE.Object3D | null = null;
  private johnHouseClockHalo: THREE.Sprite | null = null;
  private johnHouseBakeryCanvas: HTMLCanvasElement | null = null;
  private johnHouseBakeryTex: THREE.CanvasTexture | null = null;
  private johnHouseBakeryWindowMat: THREE.MeshStandardMaterial | null = null;
  private johnHouseLastBakeryOpen: boolean | null = null;
  private johnHouseWindowPets: THREE.Object3D[] = [];
  private johnHouseGalleryCount = 0;
  private hasLukePenguinZoo = false;
  private hasLukePenguinEasel = false;
  private hasPenguinIgloo = false;
  private heroPenguinRig: Penguin3DRig | null = null;
  private zooPenguins: { rig: Penguin3DRig; baseX: number; baseZ: number; radius: number; speed: number; phase: number }[] = [];
  private penguinTargetMeshes: THREE.Group[] = [];
  private penguinBubbleSprite: THREE.Sprite | null = null;
  private penguinBubbleCanvas: HTMLCanvasElement | null = null;
  private penguinBubbleTex: THREE.CanvasTexture | null = null;
  private lastPenguinBubbleText = "";
  private jukeboxVinyl: THREE.Mesh | null = null;
  private jukeboxEqBars: THREE.Mesh[] = [];
  private rhythmFwTimer = 0.2;
  private paradeFwTimer = 0.2;
  private lastParadeActive = false;
  private readonly tracks = Array.from({ length: 4 }, () => ({ x: 0, z: 11.5, left: false }));
  private readonly idlePrints: FootprintDecal[] = [];
  private readonly idleSparks: THREE.Mesh<THREE.OctahedronGeometry, THREE.MeshBasicMaterial>[] = [];
  private readonly sparkShape = new THREE.OctahedronGeometry(0.16, 0);
  private readonly idleRings: THREE.Mesh[] = [];
  private readonly printShape = new THREE.PlaneGeometry(1, 1);
  readonly quality = new QualityControl();
  reducedMotion = typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  private readonly materials = new WinterMaterials();
  private readonly atmosphere: Atmosphere;
  private readonly emitters: THREE.Sprite[] = [];
  private readonly windowGlows: THREE.Sprite[] = [];
  private readonly windowPools: THREE.MeshBasicMaterial[] = [];
  private bloom?: FestivalBloom;
  private allowBloom = false;
  private bloomSamples = 0;
  private caveEntry = -5;
  private nearCave = false;
  private readonly listenerForward = new THREE.Vector3();
  private reducedEffects = false;
  private readonly strides: WinterStride[];
  readonly movementSounds: MovementCue[] = [];
  private readonly festival: FestivalStage;
  readonly poses: BrotherPoses;
  private finaleBurst = false;
  private readonly windows: THREE.MeshBasicMaterial[] = [];
  private readonly cottageWindows: THREE.MeshBasicMaterial[] = [];
  private readonly cottages: THREE.Group[] = [];
  private stagedCottages = false;
  private readonly runnerMaterials: THREE.MeshStandardMaterial[] = [];
  private readonly bulbHalos = new Map<THREE.Mesh, THREE.Sprite>();
  private readonly treeLight = new THREE.PointLight(0xffd27d, 22, 34);
  private lampGlass?: THREE.MeshStandardMaterial;
  private seattleFwTimer = 0.2;

  private sculptedCharacters = new Map<SculptedCharacterId, SculptedCharacterRig>();
  private minecraftRigs = new Map<string, Minecraft3DRig>();
  private sonicRigs = new Map<SonicCharId, Sonic3DRig>();
  private sonicRingMeshes = new Map<string, THREE.Mesh>();
  private secretLetterMeshes = new Map<string, THREE.Group>();
  private jumpSpringMeshes = new Map<string, { group: THREE.Group; topPad: THREE.Object3D }>();
  private snowmanPadMeshes = new Map<
    string,
    { group: THREE.Group; stage1: THREE.Object3D; stage2: THREE.Object3D; stage3: THREE.Object3D }
  >();
  private giftBoxMeshes = new Map<
    string,
    { group: THREE.Group; lid: THREE.Group; halo: THREE.Sprite }
  >();
  private dugPileMeshes = new Map<number, THREE.Group>();
  private snowflakeMeshes = new Map<string, THREE.Group>();
  private targetMeshes = new Map<
    string,
    { group: THREE.Group; glowMat: THREE.MeshStandardMaterial }
  >();
  private snowballMeshes = new Map<number, THREE.Object3D>();
  private grinchTossMeshes = new Map<number, THREE.Mesh>();
  private readonly snowLayers: THREE.Points[] = [];
  private chimneyPuffs: THREE.Mesh[] = [];

  private burstParticles: BurstParticle[] = [];
  private shockwaves: ShockwaveRing[] = [];
  private lastTime = 0;

  constructor(canvas: HTMLCanvasElement | null) {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x101936);
    this.scene.fog = new THREE.FogExp2(0x182f58, 0.0068);

    this.camera = new THREE.PerspectiveCamera(68, 16 / 9, 0.1, 260);
    this.camera.rotation.order = "YXZ";
    this.camera.position.set(0, EYE_HEIGHT, 11.5);

    this.activeHeroGroup = new THREE.Group();
    this.heroCoatMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.62 });
    this.heroScarfMat = new THREE.MeshStandardMaterial({ color: 0xffd76a, roughness: 0.55 });
    const pants = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 });
    const leather = new THREE.MeshStandardMaterial({ color: 0x3b2618, roughness: 0.85 });
    this.heroLeftLeg = new SnowLeg(-1,false,pants,leather);
    this.heroRightLeg = new SnowLeg(1,false,pants,leather);
    this.heroLeftArm = new THREE.Group();
    this.heroRightArm = new THREE.Group();
    this.johnShovelTool = new THREE.Group();
    this.lukeLauncherTool = new THREE.Group();

    this.saberGroup = new THREE.Group();
    this.puppyGroup = new THREE.Group();
    this.brotherGroup = new THREE.Group();
    this.brotherCoatMat = new THREE.MeshStandardMaterial({ color: 0xd92638, roughness: 0.62 });
    this.brotherScarfMat = new THREE.MeshStandardMaterial({ color: 0xffd76a, roughness: 0.55 });
    this.brotherLeftLeg = new SnowLeg(-1,true,pants,leather);
    this.brotherRightLeg = new SnowLeg(1,true,pants,leather);
    this.brotherRightArm = new THREE.Group();
    this.brotherLauncher = new THREE.Group();
    this.pawGroup = new THREE.Group();
    this.scene.add(this.pawGroup);

    let ok = false;
    if (canvas && typeof document !== "undefined") {
      try {
        this.renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: true,
          preserveDrawingBuffer: true,
          powerPreference: "high-performance"
        });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.quality.budget.ratio));
        this.allowBloom = this.renderer.extensions.has("EXT_color_buffer_float");
        if (this.allowBloom) {
          const gl = this.renderer.getContext();
          const sizes: Int32Array = "getInternalformatParameter" in gl
            ? gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES) : new Int32Array();
          this.bloomSamples = Array.from(sizes ?? []).find(n => n > 0 && n <= 2) ?? 0;
        }
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.15;
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFShadowMap;
        ok = true;
      } catch {
        this.renderer = null;
        ok = false;
      }
    }
    this.webglAvailable = ok;
    this.toneMappingFilmic = ok;

    this.glowTex = createGlowSpriteTexture();
    this.shadowTex = createShadowDiscTexture();
    this.snowflakeTex = createSnowflakeParticleTexture();
    this.johnSweaterTex = createSweaterTexture("#2563eb", "#fff8e1");
    this.lukeSweaterTex = createSweaterTexture("#d92638", "#fef3c7");
    if (this.johnSweaterTex) {
      this.heroCoatMat.color.setHex(0xffffff);
      this.heroCoatMat.map = this.johnSweaterTex;
      this.heroCoatMat.needsUpdate = true;
    }
    if (this.lukeSweaterTex) {
      this.brotherCoatMat.color.setHex(0xffffff);
      this.brotherCoatMat.map = this.lukeSweaterTex;
      this.brotherCoatMat.needsUpdate = true;
    }

    this.atmosphere = new Atmosphere(this.scene, this.glowTex);
    this.festival = new FestivalStage(this.scene);
    this.village = new VillageLighting(this.scene);
    this.moonLight = this.village.key;
    this.village.setQuality(this.quality.budget.shadow);
    this.buildEnvironment();
    this.setSkyTheme("starlight");
    this.buildCentralTree();
    this.buildPolarExpressTrain();
    this.buildSnowTargetRange();
    this.buildIceSkatingRink();
    this.buildCandyCaneIceSlide();
    this.buildFireworkLaunchers();
    this.buildSkyLanternStands();
    this.buildSleighChimneys();
    this.buildCountdownClockTower();
    this.buildSnowFortSandbox();
    this.buildChristmasJukebox();
    this.buildPuppyMysteryBox();
    this.buildJohnPaintingHouse();
    this.buildLukePenguinZoo();
    this.buildLamppostsAndSnowmen();
    this.buildJingleBellSquare();
    this.buildCozyCheeseCabin();
    this.buildCrystalIceCavern();
    this.buildMinecraftSection();
    this.buildSeattleSonicSection();
    this.buildFosterCitySection();
    this.buildChurchCupertinoSection();
    this.buildSantasWorkshopAndSleigh();
    this.buildMtGrinchSummitArena();
    this.buildCharacterCast();
    this.buildMinecraftCast();
    this.buildSonicCast();
    this.buildBeacons();
    this.buildCompanions();
    const heroShadow = this.createContactShadow(0.75), partnerShadow = this.createContactShadow(0.65);
    this.scene.add(heroShadow,partnerShadow);
    this.strides = [
      new WinterStride({body:this.activeHeroGroup,left:this.heroLeftLeg,right:this.heroRightLeg,
        freeArm:this.heroLeftArm,toolArm:this.heroRightArm,shadow:heroShadow},false),
      new WinterStride({body:this.brotherGroup,left:this.brotherLeftLeg,right:this.brotherRightLeg,
        freeArm:this.brotherLeftArm,toolArm:this.brotherRightArm,shadow:partnerShadow},true)
    ];
    this.poses = new BrotherPoses(
      {body:this.activeHeroGroup,head:this.heroPortrait.head,inside:this.heroRightArm,outside:this.heroLeftArm},
      {body:this.brotherGroup,head:this.partnerPortrait.head,inside:this.brotherLeftArm,outside:this.brotherRightArm},
      this.scene);
    this.buildFallingSnow();
    this.initGlbOverrides();
  }

  cycleCameraPreset(): CameraPreset {
    const order: CameraPreset[] = ["close", "normal", "wide"];
    const next = order[(order.indexOf(this.cameraPreset) + 1) % order.length];
    this.cameraPreset = next;
    return next;
  }

  cycleSkyTheme(): SkyTheme {
    const order: SkyTheme[] = ["starlight", "sunny_day", "rainbow_blizzard"];
    const next = order[(order.indexOf(this.skyTheme) + 1) % order.length];
    this.setSkyTheme(next);
    return next;
  }

  setSkyTheme(theme: SkyTheme): void {
    this.skyTheme = theme;
    if (this.renderer) this.renderer.toneMappingExposure =
      theme === "sunny_day" ? 0.96 : theme === "rainbow_blizzard" ? 1.08 : 1.16;
    const skyMat = this.skyMesh?.material as THREE.MeshBasicMaterial | undefined;
    if (theme === "sunny_day") {
      this.scene.background = new THREE.Color(0x6bb8ff);
      this.scene.fog = new THREE.FogExp2(0x9bd0ff, 0.0042);
      if (skyMat && this.sunnySkyTex) {
        skyMat.map = this.sunnySkyTex;
        skyMat.needsUpdate = true;
      }
      if (this.hemiLight) {
        this.hemiLight.color.setHex(0xffffff);
        this.hemiLight.groundColor.setHex(0x8aa8c8);
        this.hemiLight.intensity = 1.42;
      }
      this.moonLight.color.setHex(0xfff4cc);
      this.moonLight.intensity = 1.72;
      if (this.rimLight) this.rimLight.intensity = 0.28;
      this.lights.mesh.visible = false;
    } else if (theme === "rainbow_blizzard") {
      this.scene.background = new THREE.Color(0x160f38);
      this.scene.fog = new THREE.FogExp2(0x211d52, 0.0088);
      if (skyMat && this.blizzardSkyTex) {
        skyMat.map = this.blizzardSkyTex;
        skyMat.needsUpdate = true;
      }
      if (this.hemiLight) {
        this.hemiLight.color.setHex(0xc4b5fd);
        this.hemiLight.groundColor.setHex(0x252a5c);
        this.hemiLight.intensity = 1.15;
      }
      this.moonLight.color.setHex(0xffe7c2);
      this.moonLight.intensity = 1.1;
      if (this.rimLight) this.rimLight.intensity = 0.62;
      this.lights.mesh.visible = true;
    } else {
      this.scene.background = new THREE.Color(0x101936);
      this.scene.fog = new THREE.FogExp2(0x182f58, 0.0068);
      if (skyMat && this.starlightSkyTex) {
        skyMat.map = this.starlightSkyTex;
        skyMat.needsUpdate = true;
      }
      if (this.hemiLight) {
        this.hemiLight.color.setHex(0xd9ecff);
        this.hemiLight.groundColor.setHex(0x435985);
        this.hemiLight.intensity = 1.08;
      }
      this.moonLight.color.setHex(0xbad8ff);
      this.moonLight.intensity = 1.25;
      if (this.rimLight) this.rimLight.intensity = 0.42;
      this.lights.mesh.visible = true;
    }
    this.village.setSky(theme);
    this.materials.setSky(skyMat?.map ?? null,theme,SKY_YAW);
    if (this.rimLight) {
      this.rimLight.position.copy(this.moonLight.target.position).sub(this.moonLight.position);
      this.rimLight.position.y = 22;
      this.rimLight.color.setHex(theme==="sunny_day" ? 0xffe3a8 : theme==="starlight" ? 0x7cc4ff : 0xd397ff);
    }
  }

  resize(width: number, height: number): void {
    const safeW = Math.max(1, width);
    const safeH = Math.max(1, height);
    this.camera.aspect = safeW / safeH;
    this.camera.updateProjectionMatrix();
    if (this.renderer) {
      this.renderer.setSize(safeW, safeH, false);
    }
  }

  get listener() {
    const dir = this.camera.getWorldDirection(this.listenerForward);
    return { x: this.camera.position.x, y: this.camera.position.y, z: this.camera.position.z,
      forwardX: dir.x, forwardZ: dir.z };
  }

  setQuality(mode: Preference): void {
    this.quality.select(mode);
    this.applyQuality();
  }

  private applyQuality(): void {
    const { shadow, ratio } = this.quality.budget;
    this.reducedEffects = this.quality.level !== "high";
    if (this.reducedEffects) {
      this.bloom?.dispose();
      this.bloom = undefined;
    }
    this.village.setQuality(shadow);
    if (!this.renderer) return;
    this.renderer.setPixelRatio(Math.min(ratio, typeof window==="undefined" ? 1 : window.devicePixelRatio || 1));
    this.renderer.shadowMap.enabled = shadow>0 && !this.quality.dropShadows;
  }

  recordFrame(seconds: number): void {
    if (this.quality.frame(seconds)) this.applyQuality();
    if (this.renderer) this.renderer.shadowMap.enabled = this.moonLight.castShadow && !this.quality.dropShadows;
  }

  dispose(): void {
    this.bloom?.dispose();
    this.moonLight.shadow.dispose();
    const assets = new Set<THREE.Material | THREE.BufferGeometry | THREE.Texture>();
    this.materials.collect(assets);
    for (const mesh of [...this.idleSparks,...this.idleRings,...this.idlePrints.map(p=>p.mesh)]) {
      assets.add(mesh.geometry);
      if (!Array.isArray(mesh.material)) assets.add(mesh.material);
    }
    for (const map of [this.starlightSkyTex,this.sunnySkyTex,this.blizzardSkyTex,
      this.johnSweaterTex,this.lukeSweaterTex,this.pawTex]) if (map) assets.add(map);
    this.scene.traverse(obj => {
      if (obj instanceof THREE.InstancedMesh) obj.dispose();
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Points || obj instanceof THREE.Sprite) {
        assets.add(obj.geometry);
        for (const mat of Array.isArray(obj.material) ? obj.material : [obj.material]) {
          assets.add(mat);
          for (const val of Object.values(mat)) if (val instanceof THREE.Texture) assets.add(val);
        }
      }
    });
    assets.forEach(asset => asset.dispose());
    this.renderer?.dispose?.();
  }

  render(sim: ChristmasFpsSimulation): void {
    const dt = Math.min(0.05, Math.max(0.001, sim.elapsed - this.lastTime));
    this.lastTime = sim.elapsed;

    // Drain and spawn new 3D VFX bursts / shockwaves / combo beams
    for (const ev of sim.drainVfx()) {
      this.spawnVfx(ev);
    }
    this.updateVfx(dt);

    // Back-follow over-the-shoulder 3D camera + visible active hero actor!
    const fwdX = Math.sin(sim.yaw);
    const fwdZ = -Math.cos(sim.yaw);
    const rightX = Math.cos(sim.yaw);
    const rightZ = Math.sin(sim.yaw);

    const finale = sim.phase === "tree_finale";
    const beat = sim.finaleSeconds / BEAT;
    this.poses.resetArms();
    for (const stride of this.strides) stride.reset();
    if ((finale || !sim.photoMode && this.camera.fov>76) && this.camera.fov !== 68) {
      this.camera.fov = 68;
      this.camera.updateProjectionMatrix();
    }
    const atCave = sim.phase === "explore" && sim.currentZone === "ice_cavern";
    if (atCave && !this.nearCave) this.caveEntry = sim.elapsed;
    this.nearCave = atCave;
    const showHero = sim.phase === "explore" || sim.phase === "grinch_showdown";
    this.activeHeroGroup.visible =
      showHero ||
      sim.phase === "sleigh_flight" ||
      sim.phase === "sleigh_tour" ||
      sim.phase === "train_ride" ||
      sim.phase === "boat_ride" ||
      sim.phase === "ice_slide";

    this.dressBrother(this.heroCoatMat,this.heroScarfMat,sim.activeHero==="john");
    this.dressBrother(this.brotherCoatMat,this.brotherScarfMat,sim.activeHero!=="john");
    this.lastActiveHat = sim.heroHat;
    const hatIds: HeroHatId[] = ["beanie", "santa", "pikachu_ears", "diamond_helmet", "penguin_scarf"];
    for (const hId of hatIds) {
      if (this.heroHats[hId]) this.heroHats[hId]!.visible = hId === sim.heroHat;
      if (this.brotherHats[hId]) this.brotherHats[hId]!.visible = hId === sim.heroHat;
    }

    if (sim.phase === "sleigh_flight") {
      const flightY = 2.0 + Math.sin(sim.sleighFlightProgress * Math.PI) * 14.0;
      // Place hero riding inside Santa's flying sleigh
      this.activeHeroGroup.position.set(sim.x, flightY + 0.35, sim.z - 2.0);
      this.activeHeroGroup.rotation.y = -sim.yaw + Math.PI;
      // Camera follows smoothly behind the flying sleigh
      this.camera.position.set(sim.x + 1.2, flightY + 3.4, sim.z + 5.2 + (this.reducedMotion ? 0 : 4*fade(sim.sleighFlightProgress,0,0.55)));
      this.camera.lookAt(sim.x, flightY + 1.6, sim.z - 12);
      this.lastCameraDistFromHero = Math.hypot(
        this.camera.position.x - this.activeHeroGroup.position.x,
        this.camera.position.z - this.activeHeroGroup.position.z
      );
    } else if (sim.phase === "sleigh_tour") {
      const tourY = 12.8 + Math.sin(sim.sleighTourAngle * 2) * 2.4;
      this.activeHeroGroup.position.set(sim.x, tourY + 0.6, sim.z);
      this.activeHeroGroup.rotation.y = Math.PI - sim.yaw;
      const behindX = sim.x - fwdX * 8.2;
      const behindZ = sim.z - fwdZ * 8.2;
      this.camera.position.set(behindX, tourY + 3.8, behindZ);
      this.camera.lookAt(sim.x * 0.45, 5.2, sim.z * 0.45);
      this.lastCameraDistFromHero = Math.hypot(behindX - sim.x, behindZ - sim.z);
    } else if (sim.phase === "train_ride") {
      const coachAngle = sim.trainAngle - 0.19;
      const cx = Math.cos(coachAngle) * POLAR_TRAIN_RADIUS;
      const cz = Math.sin(coachAngle) * POLAR_TRAIN_RADIUS;
      this.activeHeroGroup.position.set(cx, 0.96, cz);
      this.activeHeroGroup.rotation.y = Math.atan2(-Math.sin(coachAngle), Math.cos(coachAngle));
      this.heroLeftArm.rotation.x = -2.2 + Math.sin(sim.elapsed * 5.0) * 0.28;
      this.heroRightArm.rotation.x = -2.0 + Math.cos(sim.elapsed * 5.0) * 0.28;

      const camAngle = coachAngle - 0.34;
      const camR = POLAR_TRAIN_RADIUS + 2.4;
      const camX = Math.cos(camAngle) * camR;
      const camZ = Math.sin(camAngle) * camR;
      this.camera.position.set(camX, 3.6, camZ);
      this.camera.lookAt(cx * 0.55, 2.5, cz * 0.55);
      this.lastCameraDistFromHero = Math.hypot(camX - cx, camZ - cz);
    } else if (sim.phase === "boat_ride") {
      const sailR = 8.4;
      const a = sim.boatAngle;
      const bx = FOSTER_CITY_X + Math.cos(a) * sailR;
      const bz = FOSTER_CITY_Z + Math.sin(a) * sailR;
      const bob = Math.sin(sim.elapsed * 3.4) * 0.08;
      this.activeHeroGroup.position.set(bx, 0.52 + bob, bz);
      this.activeHeroGroup.rotation.y = Math.atan2(-Math.sin(a), Math.cos(a));
      this.heroLeftArm.rotation.x = -2.1 + Math.sin(sim.elapsed * 4.5) * 0.25;
      this.heroRightArm.rotation.x = -2.0 + Math.cos(sim.elapsed * 4.5) * 0.25;

      const camA = a - 0.55;
      const camX = FOSTER_CITY_X + Math.cos(camA) * (sailR + 2.4);
      const camZ = FOSTER_CITY_Z + Math.sin(camA) * (sailR + 2.4);
      this.camera.position.set(camX, 3.4, camZ);
      this.camera.lookAt(FOSTER_CITY_X + Math.cos(a + 0.35) * 6.0, 2.2, FOSTER_CITY_Z + Math.sin(a + 0.35) * 6.0);
      this.lastCameraDistFromHero = Math.hypot(camX - bx, camZ - bz);
    } else if (sim.phase === "ice_slide") {
      this.activeHeroGroup.position.set(sim.x, sim.jumpY, sim.z);
      this.activeHeroGroup.rotation.y = 0; // Facing South (+Z) down the Candy Cane Ice Slide!
      this.johnShovelTool.visible = this.lukeLauncherTool.visible = false;
      const camX = sim.x + 1.1;
      const camY = sim.jumpY + 2.85;
      const camZ = sim.z - 5.2;
      this.camera.position.set(camX, camY, camZ);
      this.camera.lookAt(sim.x, Math.max(1.2, sim.jumpY - 0.6), sim.z + 9.5);
      this.lastCameraDistFromHero = Math.hypot(camX - sim.x, camZ - sim.z);
    } else if (showHero) {
      // Position active 3D hero at player world coordinates facing forward (+ bridge arch, jump & dance emote!)
      const dancing = sim.emoteTimer > 0;
      const danceElapsed = dancing ? 2.4 - sim.emoteTimer : 0;
      const danceHop = dancing ? Math.abs(Math.sin(danceElapsed * 11.5)) * 0.45 : 0;
      const walkStride = Math.sin(sim.walkBob);
      const rideSeatY = Math.max(0, (sim.saberRideScale - 1.0) * 1.48);
      const tandemFwdShift = sim.saberRideActive && sim.coopMode ? 0.28 : 0;
      const bobY = sim.jumpY > 0.02 ? sim.jumpY : Math.abs(Math.sin(sim.walkBob)) * (sim.saberRideActive ? 0.14 : 0.08);
      this.activeHeroGroup.position.set(
        sim.x + fwdX * tandemFwdShift,
        sim.bridgeY + bobY + danceHop + rideSeatY,
        sim.z + fwdZ * tandemFwdShift
      );
      // Model local +Z faces forward; yaw=0 looks toward -Z, so rotate by PI - yaw
      this.activeHeroGroup.rotation.y = Math.PI - sim.yaw + (dancing ? danceElapsed * Math.PI * 2.5 : 0);
      this.activeHeroGroup.rotation.z = dancing ? Math.sin(danceElapsed * 11.5) * 0.16 : 0;

      // Animate legs, arms, colors, and active 3D handheld tool (happy dance or cheering wave in Photo Mode!)
      if (dancing) {
        this.heroLeftLeg.rotation.x = Math.sin(danceElapsed * 14) * 0.55;
        this.heroRightLeg.rotation.x = -Math.sin(danceElapsed * 14) * 0.55;
        this.heroLeftArm.rotation.x = -2.45 + Math.sin(danceElapsed * 14) * 0.45;
        this.heroRightArm.rotation.x = -2.45 - Math.sin(danceElapsed * 14) * 0.45;
      } else if (sim.photoMode) {
        this.heroLeftLeg.rotation.x = 0;
        this.heroRightLeg.rotation.x = 0;
        this.heroLeftArm.rotation.x = -2.35 + Math.sin(sim.elapsed * 5.2) * 0.25;
        this.heroRightArm.rotation.x = -2.2 + Math.cos(sim.elapsed * 5.2) * 0.25;
      } else if (sim.saberRideActive) {
        this.heroLeftLeg.rotation.x = -0.35;
        this.heroRightLeg.rotation.x = -0.35;
        this.heroLeftArm.rotation.x = -0.65 + Math.sin(sim.walkBob) * 0.12;
        const toolLift = Math.sin(sim.toolSwing * Math.PI) * 0.85;
        this.heroRightArm.rotation.x = -0.55 - toolLift + Math.cos(sim.walkBob) * 0.12;
      } else {
        this.heroRightArm.rotation.x = -0.35;
      }

      const isJohn = sim.activeHero === "john";
      if (this.heroScarfTail) {
        const boostFactor = this.reducedMotion ? 0 : sim.speedBoostTimer > 0 ? 1.85 : 1.0;
        this.heroScarfTail.rotation.x = 0.89 + Math.abs(walkStride) * 0.24 * boostFactor;
        this.heroScarfTail.rotation.z = 0.4 + Math.sin(sim.elapsed * 5.2) * 0.1 * boostFactor;
      }
      this.johnShovelTool.visible = isJohn;
      if (this.shovelBladeMat) {
        if (sim.diamondShovel) {
          this.shovelBladeMat.color.setHex(0x38e8ff);
          this.shovelBladeMat.emissive.setHex(0x0ea5e9);
          this.shovelBladeMat.emissiveIntensity = 1.25;
        } else {
          this.shovelBladeMat.color.setHex(0x3b82f6);
          this.shovelBladeMat.emissive.setHex(0x000000);
          this.shovelBladeMat.emissiveIntensity = 0;
        }
      }
      if (this.shovelDiamondHalo) {
        this.shovelDiamondHalo.visible = sim.diamondShovel;
      }
      if (this.shovelSnowHeap) {
        const heapScale = sim.toolSwing > 0.12 ? 0.8 + Math.sin(sim.toolSwing * Math.PI) * 0.7 : 0.45;
        this.shovelSnowHeap.scale.setScalar(heapScale);
      }
      if (this.heroCrownGroup) {
        this.heroCrownGroup.visible = sim.goldenCrownUnlocked;
        if (this.heroCrownGroup.visible) {
          this.heroCrownGroup.rotation.y = sim.elapsed * 1.4;
        }
      }
      if (this.p1OverheadBadge) {
        this.p1OverheadBadge.visible = sim.coopMode;
      }
      if (this.p2OverheadBadge) {
        this.p2OverheadBadge.visible = sim.coopMode;
      }
      this.lukeLauncherTool.visible = !isJohn;

      // Smooth dynamic FOV widening & 3D blue Sonic speed-trail sparks during Speed Boost or Giant Saber Ride!
      const reveal = this.reducedMotion || !atCave ? 0 : Math.sin(Math.PI*fade(sim.elapsed-this.caveEntry,0,2.4));
      const targetFov = this.reducedMotion ? 68 : reveal > 0 ? 68 + 6*reveal : sim.speedBoostTimer > 0 ? 76 : sim.saberRideActive ? 73 : 68;
      if (Math.abs(this.camera.fov - targetFov) > 0.08) {
        this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 7);
        this.camera.updateProjectionMatrix();
      }
      if (sim.speedBoostTimer > 0) {
        this.speedTrailTimer -= dt;
        if (this.speedTrailTimer <= 0) {
          this.speedTrailTimer = 0.07;
          this.spawnVfx({
            kind: "burst",
            x: sim.x - fwdX * 0.6,
            y: 0.65,
            z: sim.z - fwdZ * 0.6,
            color: 0x38bdf8,
            scale: 1.4
          });
        }
      }

      // Over-the-shoulder back-follow camera (in 2P Co-op, frames BOTH John & Luke together dynamically!)
      const preset = CAMERA_PRESETS[this.cameraPreset];
      const wiggleX =
        !this.reducedMotion && sim.giggleWiggleTimer > 0 ? Math.sin(sim.elapsed * 32) * 0.18 * sim.giggleWiggleTimer : 0;

      if (sim.coopMode) {
        const midX = (sim.x + sim.brotherPose.x) * 0.5;
        const midZ = (sim.z + sim.brotherPose.z) * 0.5;
        const sep = Math.hypot(sim.x - sim.brotherPose.x, sim.z - sim.brotherPose.z);
        const coopDist = preset.followDist + 2.2 + sep * Math.max(0.62, 0.64/this.camera.aspect);
        const coopHeight = preset.height + 1.15 + sep * 0.22 + reveal;
        const desiredX = midX - fwdX * coopDist;
        const desiredZ = midZ - fwdZ * coopDist;
        const safe = this.resolveAntiClipCamera(
          midX,
          midZ,
          desiredX,
          desiredZ,
          Math.max(2.4, coopHeight),
          sim.phase === "explore"
        );
        this.camera.position.set(safe.x + wiggleX, safe.y, safe.z);
        this.camera.lookAt(midX + fwdX * 6.5, EYE_HEIGHT + 0.25, midZ + fwdZ * 6.5);
        this.lastCameraDistFromHero = Math.hypot(safe.x - sim.x, safe.z - sim.z);
      } else {
        const desiredX = sim.x - fwdX * preset.followDist + rightX * preset.shoulderRight;
        const desiredZ = sim.z - fwdZ * preset.followDist + rightZ * preset.shoulderRight;
        const desiredY = Math.max(
          1.55,
          preset.height + reveal + sim.bridgeY + sim.jumpY * 0.45 - Math.sin(sim.pitch) * 2.5
        );
        const safe = this.resolveAntiClipCamera(
          sim.x,
          sim.z,
          desiredX,
          desiredZ,
          desiredY,
          sim.phase === "explore"
        );
        this.camera.position.set(safe.x + wiggleX, safe.y, safe.z);
        const lookX = sim.x + fwdX * 13;
        const lookY = EYE_HEIGHT + 0.35 + sim.bridgeY + sim.jumpY * 0.35 + Math.sin(sim.pitch) * 7.8;
        const lookZ = sim.z + fwdZ * 13;
        this.camera.lookAt(lookX, lookY, lookZ);
        this.lastCameraDistFromHero = Math.hypot(safe.x - sim.x, safe.z - sim.z);
      }
    } else if (sim.phase === "parade") {
      const a = sim.paradeAngle * 0.55 + sim.yaw;
      this.camera.position.set(Math.sin(a) * 18.2, 6.2 + Math.sin(sim.pitch) * 4.0, Math.cos(a) * 18.2);
      this.camera.lookAt(0, 4.0, 0);
      this.lastCameraDistFromHero = 18.2;
      this.activeHeroGroup.visible = true;
      this.activeHeroGroup.position.set(-1.3, Math.abs(Math.sin(sim.elapsed * 7.5)) * 0.24, 6.8);
      this.activeHeroGroup.rotation.y = 0;
      this.heroLeftArm.rotation.x = -2.35 + Math.sin(sim.elapsed * 8) * 0.3;
      this.heroRightArm.rotation.x = -2.35 + Math.cos(sim.elapsed * 8) * 0.3;
    } else if (sim.phase === "tree_finale") {
      // Stage the portrait from the front. Keep the star and both faces in the safe area.
      const rise = this.reducedMotion ? 1 : fade(beat, 5, 12);
      const wide = this.reducedMotion ? 1 : fade(beat, 10, 18);
      const guest = this.reducedMotion ? 0 : fade(beat, 16, 18.5) * (1 - fade(beat, 19, 22));
      const portrait = Math.max(0, 1 / this.camera.aspect - 1);
      const distance = 13.4 + rise * 3.9 + wide * 3.1 + portrait * 4.7;
      this.camera.position.set(1.45 * Math.sin(Math.PI * rise) - guest * 1.6, 2.4 + rise * 3.4, distance);
      this.camera.lookAt(-guest * 1.8, 2.4 + rise * 3.3 - guest * 1.4, 3);
      this.lastCameraDistFromHero = distance;
      this.activeHeroGroup.visible = true;
      this.activeHeroGroup.position.set(-0.95, 0.12 + Math.abs(Math.sin(beat * Math.PI)) * 0.15, 8.45);
      this.activeHeroGroup.rotation.set(0, 0.1, 0);
      this.heroLeftLeg.rotation.x = this.heroRightLeg.rotation.x = 0;
      this.heroLeftArm.rotation.x = -2.45 + Math.cos(beat * 3) * 0.28;
      this.heroRightArm.rotation.x = -2.35 + Math.sin(beat * 3) * 0.28;
      this.johnShovelTool.visible = this.lukeLauncherTool.visible = this.brotherLauncher.visible = false;
      if (this.p1OverheadBadge) this.p1OverheadBadge.visible = false;
      if (this.p2OverheadBadge) this.p2OverheadBadge.visible = false;
    } else {
      // Title / Prologue scenic view of Snowflake Village Plaza
      const a = this.reducedMotion ? 0 : sim.elapsed * 0.12;
      this.camera.position.set(Math.sin(a) * 14.5, 4.5, Math.cos(a) * 14.5);
      this.camera.lookAt(0, 4.2, 0);
      this.lastCameraDistFromHero = 14.5;
    }

    // Progressive Plaza Tree lighting (0->4 ornaments, PLUS Super Rainbow Light Show when all 5 Gingerbread Men found!)
    const ornCount = sim.ornamentsCollected.size;
    const baseEmissive = 0.55 + ornCount * 0.42;
    const rainbowMode = !finale && (sim.rainbowTreeShow || sim.phase === "parade");
    const pulse = 0.5 + 0.5 * Math.cos((finale ? beat : sim.elapsed / BEAT) * Math.PI * 2);
    const lightLevel = finale ? fade(beat, 5, 13) : Math.min(1, ornCount / 3);
    this.treeLight.intensity = 5 + lightLevel * 17 + (ornCount === 4 ? pulse * 4 : 0);
    const lanternPower = finale ? fade(beat,3,8) : Number(ornCount>0);
    if (this.lampGlass) this.lampGlass.emissiveIntensity = 0.42+1.43*lanternPower;
    for (const win of this.windows) win.color.setScalar(ornCount >= 2 ? 1.0 : 0.42);
    if (this.stagedCottages !== finale) {
      this.stagedCottages = finale;
      this.cottages.forEach((house, i) => {
        // Face all four windows toward the camera during their musical cues.
        const angle = (i / 4) * Math.PI * 2 + Math.PI / 4;
        if (finale) house.position.set([-5.2, -2.05, 2.05, 5.2][i], 0.1, Math.abs(i - 1.5) > 1 ? 3.35 : 4.25);
        else house.position.set(Math.cos(angle) * 3.55, 0.1, Math.sin(angle) * 3.55);
        house.rotation.y = finale ? 0 : Math.PI / 2 - angle;
      });
    }
    this.cottageWindows.forEach((mat, i) => {
      const amount = finale ? fade(beat, 12 + i * 1.3, 13 + i * 1.3) : Number(ornCount > i);
      mat.color.setScalar(0.16 + amount * 0.95);
      this.windowGlows[i].material.opacity = 0.05 + amount*0.59;
      this.windowPools[i].opacity = 0.08 + amount*0.5;
    });
    for (let i = 0; i < this.treeLights.length; i += 1) {
      const mat = this.treeLights[i].material as THREE.MeshStandardMaterial;
      const bulb = this.treeLights[i];
      const halo = this.bulbHalos.get(bulb);
      const start = 5 + bulb.position.y * 0.62;
      const lit = finale ? fade(beat, start, start + 0.8) : 1;
      if (halo) halo.material.opacity = 0.52 * lit;
      if (rainbowMode) {
        const hue = (sim.elapsed * 0.38 + i / this.treeLights.length) % 1;
        mat.color.setHSL(hue, 0.95, 0.62);
        mat.emissive.setHSL(hue, 0.98, 0.54);
        mat.emissiveIntensity = 1.65 + Math.sin(sim.elapsed * 6.0 + i * 0.6) * 0.45;
      } else {
        mat.color.setHex([0xff4b5c, 0xffd76a, 0x4fc3ff, 0x56f092, 0xff8a3d][i % 5]);
        mat.emissive.copy(mat.color);
        mat.color.multiplyScalar(0.15 + 0.85 * lit);
        mat.emissiveIntensity = lit * (baseEmissive + (ornCount === 4 ? pulse * 0.7 : Math.sin(sim.elapsed * 3.5 + i * 0.9) * 0.35));
      }
    }
    if (this.treeStar) {
      this.treeStar.rotation.y = finale ? 0 : sim.elapsed * (rainbowMode ? 2.8 : 0.9 + ornCount * 0.45);
      const shine = fade(beat, 21.6, 22.0);
      this.treeStar.scale.setScalar(finale ? 0.001 + shine * (1.02 + 0.28 * (1 - fade(beat, 22, 23))) : 1);
    }
    for (const [id, mesh] of this.treeOrnaments) {
      mesh.visible = sim.ornamentsCollected.has(id);
      if (mesh.visible) mesh.rotation.y = sim.elapsed * 1.6;
    }

    // Dynamic quest states
    if (this.hippoSnowdrift) this.hippoSnowdrift.visible = sim.questAStage !== "complete";
    if (this.rudolphNoseLight) this.rudolphNoseLight.intensity = (sim.questAStage === "complete" ? 28 : 9) + 2.3*Math.sin(sim.elapsed*3);
    if (this.iceWallMesh) this.iceWallMesh.visible = sim.questCStage === "melt_lanterns";
    if (this.psychicBridgeGroup) {
      const runes = sim.countDone("music_rune");
      this.psychicBridgeGroup.visible = runes > 0;
      this.psychicBridgeGroup.children.forEach((stone, i) => {
        stone.visible = i < runes || runes === 3;
        const lift = Math.min(1, dt * 5);
        stone.position.y += ((stone.visible ? 0.32 : -1.2) - stone.position.y) * lift;
      });
      this.psychicBridgeGroup.position.y = Math.sin(sim.elapsed * 2.2) * 0.14;
    }
    if (this.santaBlizzardGate) this.santaBlizzardGate.visible = !sim.santaGateUnlocked;

    // Santa's Sleigh floats gently when ready for takeoff or follows sleigh flight / village tour
    if (this.santaSleighGroup) {
      if (sim.phase === "sleigh_flight") {
        const flightY = 2.0 + Math.sin(sim.sleighFlightProgress * Math.PI) * 14.0;
        this.santaSleighGroup.position.set(sim.x, flightY, sim.z - 2.0);
        this.santaSleighGroup.rotation.y = 0;
      } else if (sim.phase === "sleigh_tour") {
        const tourY = 12.2 + Math.sin(sim.sleighTourAngle * 2) * 2.4;
        this.santaSleighGroup.position.set(sim.x, tourY, sim.z);
        this.santaSleighGroup.rotation.y = -sim.yaw;
      } else if (sim.phase === "parade") {
        const pa = sim.paradeAngle * 1.1;
        const sr = 12.2;
        this.santaSleighGroup.position.set(
          Math.sin(pa) * sr,
          6.2 + Math.sin(sim.elapsed * 3.2) * 0.85,
          Math.cos(pa) * sr
        );
        this.santaSleighGroup.rotation.y = pa + Math.PI / 2;
      } else {
        const hover =
          sim.act4Stage === "ready_takeoff" || sim.finaleUnlocked
            ? 0.25 + Math.sin(sim.elapsed * 3.2) * 0.18
            : 0;
        this.santaSleighGroup.position.set(0, hover, -46.5);
        this.santaSleighGroup.rotation.y = 0;
      }
    }

    // Grinch fort cannon swivel, Combo 2 Gift-Wrap Present, Combo 3 Friendship Beam & Finale Fireworks
    if (this.grinchFortCannon) {
      this.grinchFortCannon.visible = !sim.cannonWrapped;
      this.grinchFortCannon.rotation.y = Math.sin(sim.elapsed * 1.4) * 0.35;
    }
    if (this.wrappedCannonGift) {
      this.wrappedCannonGift.visible = sim.cannonWrapped;
      if (this.wrappedCannonGift.visible) {
        this.wrappedCannonGift.rotation.y = sim.elapsed * 0.8;
      }
    }
    if (this.friendshipBeam) {
      this.friendshipBeam.visible = sim.activeComboShow === 3 && sim.comboShowTimer > 0;
      if (this.friendshipBeam.visible) {
        this.friendshipBeam.rotation.z = sim.elapsed * 3.5;
      }
    }
    if (this.grinchHeartMesh) {
      this.grinchHeartMesh.visible = sim.finaleUnlocked || sim.grumpyMeter === 0;
      if (this.grinchHeartMesh.visible) {
        const pulse = 1.0 + Math.sin(sim.elapsed * 4.5) * 0.15;
        this.grinchHeartMesh.scale.setScalar(pulse);
        this.grinchHeartMesh.rotation.y = sim.elapsed * 1.2;
      }
    }

    if (!finale || beat < 22) this.finaleBurst = false;
    else if (!this.finaleBurst && !sim.showingKeepsake) {
      this.finaleBurst = true;
      this.spawnVfx({ kind: "heart_bloom", x: 0, y: 12.2, z: 0, color: 0xffdb68, scale: 7.5 });
    }

    // Periodic blue-and-gold Space Needle fireworks when finishing the Seattle Sonic 6-Ring Lap!
    if (!finale && sim.seattleFireworksTimer > 0) {
      this.seattleFwTimer -= dt;
      if (this.seattleFwTimer <= 0) {
        this.seattleFwTimer = 0.55;
        const sonicPalette = [0x38bdf8, 0xffd76a, 0xf59e0b, 0xef4444, 0xf472b6];
        const idx = Math.floor(sim.elapsed * 9) % sonicPalette.length;
        const a = sim.elapsed * 2.4;
        this.spawnVfx({
          kind: "heart_bloom",
          x: Math.cos(a) * 8.5,
          y: 22 + (idx % 3) * 3.5,
          z: 50.5 + Math.sin(a) * 8.5,
          color: sonicPalette[idx],
          scale: 8.0
        });
      }
    }

    // Periodic Sharpshooter Firework Rain above the Snow Target Range!
    if (!finale && sim.rangeFireworksTimer > 0) {
      this.rangeFwTimer -= dt;
      if (this.rangeFwTimer <= 0) {
        this.rangeFwTimer = 0.55;
        const palette = [0xff4b5c, 0xffd76a, 0x38bdf8, 0x4ade80, 0xff9ed2];
        const idx = Math.floor(sim.elapsed * 8) % palette.length;
        this.spawnVfx({
          kind: "heart_bloom",
          x: 19.2 + Math.cos(sim.elapsed * 3) * 3.5,
          y: 12.5 + (idx % 3) * 2.5,
          z: -10.0 + Math.sin(sim.elapsed * 3) * 3.5,
          color: palette[idx],
          scale: 7.5
        });
      }
    }

    // Periodic manual 2026 Firework Launcher Show!
    if (!finale && sim.manualFireworksTimer > 0) {
      this.manualFwTimer -= dt;
      if (this.manualFwTimer <= 0) {
        this.manualFwTimer = 0.48;
        const fwCols = [0xff4b77, 0xffd76a, 0x38bdf8, 0x4ade80, 0xc084fc, 0xff9ed2];
        const idx = Math.floor(sim.elapsed * 10) % fwCols.length;
        const a = sim.elapsed * 2.8;
        this.spawnVfx({
          kind: "heart_bloom",
          x: sim.manualFireworkX + Math.cos(a) * 6.5,
          y: 15.0 + (idx % 3) * 3.2,
          z: sim.manualFireworkZ + Math.sin(a) * 6.5,
          color: fwCols[idx],
          scale: 8.5
        });
      }
    }

    // Periodic aqua & gold California waterfront fireworks over Foster City Lagoon!
    if (!finale && sim.fosterFireworksTimer > 0) {
      this.fosterFwTimer -= dt;
      if (this.fosterFwTimer <= 0) {
        this.fosterFwTimer = 0.52;
        const fcCols = [0x2dd4bf, 0xffd76a, 0x38bdf8, 0xff6f91, 0x4ade80];
        const idx = Math.floor(sim.elapsed * 9) % fcCols.length;
        const a = sim.elapsed * 2.6;
        this.spawnVfx({
          kind: "heart_bloom",
          x: FOSTER_CITY_X + Math.cos(a) * 8.0,
          y: 15.5 + (idx % 3) * 3.0,
          z: FOSTER_CITY_Z + Math.sin(a) * 8.0,
          color: fcCols[idx],
          scale: 8.5
        });
      }
    }

    // Periodic golden Christmas Eve starlight fireworks over Home of Christ Cupertino!
    if (!finale && sim.churchChimesTimer > 0) {
      this.churchFwTimer -= dt;
      if (this.churchFwTimer <= 0) {
        this.churchFwTimer = 0.54;
        const chCols = [0xffe082, 0xffd76a, 0xfff8dc, 0x7dd3fc, 0xff9ed2];
        const idx = Math.floor(sim.elapsed * 8) % chCols.length;
        const a = sim.elapsed * 2.3;
        this.spawnVfx({
          kind: "heart_bloom",
          x: CHURCH_X + Math.cos(a) * 6.5,
          y: 16.0 + (idx % 3) * 2.8,
          z: CHURCH_Z + Math.sin(a) * 6.5,
          color: chCols[idx],
          scale: 8.5
        });
      }
    }
    if (!finale && sim.foosballWinFireworksTimer > 0) {
      this.foosballFwTimer -= dt;
      if (this.foosballFwTimer <= 0) {
        this.foosballFwTimer = 0.5;
        const winCols = [0x38bdf8, 0xffd76a, 0x4ade80, 0xff4b77];
        const idx = Math.floor(sim.elapsed * 9) % winCols.length;
        const a = sim.elapsed * 2.9;
        this.spawnVfx({
          kind: "heart_bloom",
          x: CHURCH_FOOSBALL_X + Math.cos(a) * 5.0,
          y: 12.0 + (idx % 3) * 2.5,
          z: CHURCH_FOOSBALL_Z + Math.sin(a) * 5.0,
          color: winCols[idx],
          scale: 8.0
        });
      }
    }
    if (!finale && sim.worldTourFireworksTimer > 0) {
      this.worldTourFwTimer -= dt;
      if (this.worldTourFwTimer <= 0) {
        this.worldTourFwTimer = 0.45;
        const wtCols = [0xff4b77, 0xffd76a, 0x38bdf8, 0x4ade80, 0xc084fc, 0x2dd4bf];
        const idx = Math.floor(sim.elapsed * 10) % wtCols.length;
        const a = sim.elapsed * 3.1;
        this.spawnVfx({
          kind: "heart_bloom",
          x: sim.x + Math.cos(a) * 9.0,
          y: 15.0 + (idx % 3) * 3.2,
          z: sim.z + Math.sin(a) * 9.0,
          color: wtCols[idx],
          scale: 9.0
        });
      }
    }
    if (!finale && sim.partyShowerTimer > 0) {
      this.partyFwTimer -= dt;
      if (this.partyFwTimer <= 0) {
        this.partyFwTimer = 0.42;
        const pCols = [0xff4b77, 0xffd76a, 0x38bdf8, 0x4ade80, 0xc084fc, 0xff9ed2];
        const idx = Math.floor(sim.elapsed * 11) % pCols.length;
        const a = sim.elapsed * 3.6;
        this.spawnVfx({
          kind: "heart_bloom",
          x: sim.x + Math.cos(a) * 7.5,
          y: 13.5 + (idx % 3) * 3.0,
          z: sim.z + Math.sin(a) * 7.5,
          color: pCols[idx],
          scale: 8.5
        });
      }
    }
    if (!finale && sim.soccerWinFireworksTimer > 0) {
      this.soccerFwTimer -= dt;
      if (this.soccerFwTimer <= 0) {
        this.soccerFwTimer = 0.48;
        const sCols = [0x4ade80, 0xffd76a, 0x38bdf8, 0xff4b5c];
        const idx = Math.floor(sim.elapsed * 9) % sCols.length;
        const a = sim.elapsed * 3.0;
        this.spawnVfx({
          kind: "heart_bloom",
          x: FOSTER_SOCCER_X + Math.cos(a) * 6.0,
          y: 12.5 + (idx % 3) * 2.6,
          z: FOSTER_SOCCER_Z + Math.sin(a) * 6.0,
          color: sCols[idx],
          scale: 8.2
        });
      }
    }
    if (!finale && sim.saberHuntFireworksTimer > 0) {
      this.saberHuntFwTimer -= dt;
      if (this.saberHuntFwTimer <= 0) {
        this.saberHuntFwTimer = 0.46;
        const shCols = [0xffd76a, 0xff9ed2, 0x38bdf8, 0x4ade80, 0xff4b77];
        const idx = Math.floor(sim.elapsed * 10) % shCols.length;
        const a = sim.elapsed * 3.2;
        this.spawnVfx({
          kind: "heart_bloom",
          x: sim.x + Math.cos(a) * 6.5,
          y: 13.5 + (idx % 3) * 2.8,
          z: sim.z + Math.sin(a) * 6.5,
          color: shCols[idx],
          scale: 8.5
        });
      }
    }
    if (!finale && sim.rhythmFireworksTimer > 0) {
      this.rhythmFwTimer -= dt;
      if (this.rhythmFwTimer <= 0) {
        this.rhythmFwTimer = 0.48;
        const rCols = [0xffd76a, 0x38bdf8, 0xff4b77, 0x4ade80, 0xc084fc];
        const idx = Math.floor(sim.elapsed * 9) % rCols.length;
        const a = sim.elapsed * 3.0;
        this.spawnVfx({
          kind: "heart_bloom",
          x: JUKEBOX_X + Math.cos(a) * 5.0,
          y: 12.5 + (idx % 3) * 2.5,
          z: JUKEBOX_Z + Math.sin(a) * 5.0,
          color: rCols[idx],
          scale: 8.0
        });
      }
    }
    this.lastParadeActive = sim.phase === "parade";
    if (sim.phase === "parade") {
      this.paradeFwTimer -= dt;
      if (this.paradeFwTimer <= 0) {
        this.paradeFwTimer = 0.42;
        const pCols = [0xff4b77, 0xffd76a, 0x38bdf8, 0x4ade80, 0xc084fc, 0xff9ed2];
        const idx = Math.floor(sim.elapsed * 11) % pCols.length;
        const a = sim.elapsed * 2.5;
        this.spawnVfx({
          kind: "heart_bloom",
          x: Math.cos(a) * 11.5,
          y: 14.5 + (idx % 3) * 3.2,
          z: Math.sin(a) * 11.5,
          color: pCols[idx],
          scale: 9.2
        });
      }
    }
    if (this.jukeboxVinyl) {
      this.jukeboxVinyl.rotation.y = sim.elapsed * (sim.rhythmActive ? 6.5 : 2.2);
    }
    for (let i = 0; i < this.jukeboxEqBars.length; i += 1) {
      const bar = this.jukeboxEqBars[i];
      const beatMul = sim.rhythmActive || sim.phase === "parade" ? 1.55 : 0.9;
      const h = 0.35 + Math.abs(Math.sin(sim.elapsed * (5.2 + i * 1.1) + i)) * 0.95 * beatMul;
      bar.scale.y = h;
    }
    this.syncChurchCupertinoProps(sim);
    this.syncRudolphAndSantaProps(sim);
    this.syncSkyLanterns(sim);
    this.syncSleighGiftDrop(sim);
    this.syncSaberFetchAndFort(sim);
    this.syncJohnPaintingHouse(sim);
    this.syncLukePenguinZoo(sim);
    this.updateCountdownClockTexture();

    // Stamp & fade snowy boot footprints behind walking hero
    this.updateFootprints(sim, dt);

    if (this.lights.mesh.visible) {
      const storm = this.skyTheme === "rainbow_blizzard";
      const bright = ornCount>=3 || sim.questCStage==="find_star";
      this.lights.update(this.reducedMotion ? 0 : sim.elapsed,storm,this.quality.level==="low",
        storm ? 1 : bright ? 1.6 : 0.89);
    }
    this.ridge.visible = this.quality.level!=="low";
    const locks = sim.countDone("sleigh_latch");
    this.runnerMaterials.forEach((mat, i) => {
      mat.emissiveIntensity = locks >= (i + 1) * 2 ? 2.1 : 0.24;
    });

    this.animateCastBillboards(sim);

    // Companions follow smoothly (and join the Plaza Tree circle in Grand Finale or Christmas Eve Parade!)
    const showCompanions =
      sim.phase === "explore" ||
      sim.phase === "grinch_showdown" ||
      sim.phase === "tree_finale" ||
      sim.phase === "parade";
    this.saberGroup.visible = showCompanions;
    this.puppyGroup.visible = showCompanions && sim.puppyUnlocked;
    this.brotherGroup.visible = showCompanions;
    if (this.puppyBoxLid && this.puppyBoxGroup) {
      const t = sim.puppyBoxOpenAnim;
      if (sim.puppyUnlocked) {
        this.puppyBoxLid.position.set(0, 1.05 + Math.sin(t * Math.PI) * 1.15 + t * 0.18, -t * 0.55);
        this.puppyBoxLid.rotation.x = -t * 1.45;
        if (this.puppyBoxHalo) this.puppyBoxHalo.material.opacity = 0.15;
      } else {
        this.puppyBoxLid.position.set(0, 1.05 + Math.abs(Math.sin(sim.elapsed * 4.2)) * 0.08, 0);
        this.puppyBoxLid.rotation.x = Math.sin(sim.elapsed * 5.0) * 0.06;
        if (this.puppyBoxHalo) this.puppyBoxHalo.material.opacity = 0.55 + Math.sin(sim.elapsed * 4.5) * 0.2;
      }
    }
    if (showCompanions) {
      if (sim.phase === "parade") {
        // Giant Magic Saber leads the glowing Parade ring around the Plaza Tree while Luke cheers beside John!
        const sa = sim.paradeAngle + Math.PI * 0.5;
        this.saberGroup.scale.setScalar(1.95);
        this.saberGroup.position.set(
          Math.sin(sa) * 8.6,
          Math.abs(Math.sin(sim.elapsed * 7.2)) * 0.34,
          Math.cos(sa) * 8.6
        );
        this.saberGroup.rotation.y = sa + Math.PI / 2;
        if (sim.puppyUnlocked) {
          const pa = sa - 0.34;
          this.puppyGroup.scale.setScalar(1.3);
          this.puppyGroup.position.set(
            Math.sin(pa) * 8.6,
            Math.abs(Math.sin(sim.elapsed * 8.4 + 0.8)) * 0.34,
            Math.cos(pa) * 8.6
          );
          this.puppyGroup.rotation.y = pa + Math.PI / 2;
        }
        this.brotherGroup.position.set(1.3, Math.abs(Math.sin(sim.elapsed * 7.0 + 1)) * 0.24, 6.8);
        this.brotherGroup.rotation.y = 0;
        this.brotherRightArm.rotation.x = -2.35 + Math.sin(sim.elapsed * 8) * 0.35;
      } else if (sim.phase === "tree_finale") {
        this.saberGroup.scale.setScalar(1);
        this.saberGroup.position.set(-2.25, 0.12 + Math.abs(Math.sin(sim.elapsed * 5.2)) * 0.25, 8.5);
        this.saberGroup.rotation.y = 0;
        if (sim.puppyUnlocked) {
          this.puppyGroup.scale.setScalar(1.1);
          this.puppyGroup.position.set(2.2, 0.12 + Math.abs(Math.sin(sim.elapsed * 6.0 + 0.5)) * 0.25, 8.5);
          this.puppyGroup.rotation.y = 0;
        }
        this.brotherGroup.position.set(0.95, 0.12 + Math.abs(Math.sin(beat * Math.PI)) * 0.15, 8.45);
        this.brotherRightArm.rotation.x = -2.4 + Math.sin(beat * 3) * 0.35;
        this.brotherLeftLeg.rotation.x = this.brotherRightLeg.rotation.x = 0;
        this.brotherGroup.rotation.y = 0;
      } else {
        const compDance = sim.emoteTimer > 0;
        const compDanceElapsed = compDance ? 2.4 - sim.emoteTimer : 0;
        const compHop = compDance ? Math.abs(Math.sin(compDanceElapsed * 11.5)) * 0.38 : 0;
        const compSpin = compDance ? compDanceElapsed * Math.PI * 2.5 : 0;

        const saberBridgeY = getFosterCityBridgeY(sim.saberPose.x, sim.saberPose.z);
        const tricking = sim.saberTrickTimer > 0;
        const petting = sim.saberPetTimer > 0;
        const trickArc = tricking ? Math.sin((sim.saberTrickTimer / 1.65) * Math.PI) * 1.45 : 0;
        const petHop = petting && !sim.saberRideActive && !sim.saberActiveTrick ? Math.abs(Math.sin(sim.elapsed * 11)) * 0.28 : 0;
        const rideJumpY = sim.saberRideActive ? sim.jumpY : 0;
        const hop =
          sim.saberRideActive
            ? Math.abs(Math.sin(sim.saberPose.bobPhase)) * 0.18
            : Math.abs(Math.sin(sim.saberPose.bobPhase)) * (sim.saberHintTimer > 0 ? 0.34 : 0.16);
        this.lastSaberRideScale = sim.saberRideScale;
        this.saberGroup.scale.setScalar(sim.saberRideScale);
        this.saberGroup.position.set(
          sim.saberPose.x,
          saberBridgeY + rideJumpY + hop + compHop + trickArc + petHop,
          sim.saberPose.z
        );
        this.saberGroup.rotation.y =
          Math.PI -
          sim.saberPose.yaw +
          (sim.saberRideActive ? 0 : compSpin) +
          (tricking ? (1.65 - sim.saberTrickTimer) * Math.PI * 3.0 : 0);
        this.saberGroup.rotation.x = 0;

        const broBridgeY = getFosterCityBridgeY(sim.brotherPose.x, sim.brotherPose.z);
        const tandemRiding = sim.saberRideActive && sim.coopMode;
        this.lastSaberTandemActive = tandemRiding;
        const tandemSeatY = tandemRiding ? Math.max(0, (sim.saberRideScale - 1.0) * 1.48) : 0;
        const broY =
          sim.p2JumpY > 0.02
            ? sim.p2JumpY
            : tandemRiding
              ? Math.abs(Math.sin(sim.walkBob)) * 0.14
              : 0.05 + Math.abs(Math.sin(sim.brotherPose.bobPhase)) * 0.08;
        this.brotherGroup.position.set(
          sim.brotherPose.x,
          broBridgeY + broY + tandemSeatY + (tandemRiding ? 0 : compHop),
          sim.brotherPose.z
        );
        this.brotherGroup.rotation.y = Math.PI - sim.brotherPose.yaw + (tandemRiding ? 0 : compSpin);

        this.brotherLeftLeg.rotation.x = tandemRiding
          ? -0.35
          : compDance
            ? Math.sin(compDanceElapsed * 14) * 0.45
            : 0;
        this.brotherRightLeg.rotation.x = tandemRiding
          ? -0.35
          : compDance
            ? -Math.sin(compDanceElapsed * 14) * 0.45
            : 0;
        const p2Lift = Math.sin(sim.p2ToolSwing * Math.PI) * 0.85;
        this.brotherRightArm.rotation.x = compDance
          ? -2.35 + Math.sin(compDanceElapsed * 14) * 0.4
          : -0.35 - p2Lift;
        this.brotherLauncher.visible = sim.coopMode || sim.activeHero === "john";

        if (sim.puppyUnlocked) {
          const puppyBridgeY = getFosterCityBridgeY(sim.puppyPose.x, sim.puppyPose.z);
          const ridingSaber = sim.saberRideActive;
          const rideY = ridingSaber ? Math.max(0, (sim.saberRideScale - 1.0) * 1.48) + 0.35 + sim.jumpY : 0;
          const cheerHop = sim.puppyCheerTimer > 0 ? Math.abs(Math.sin(sim.elapsed * 12)) * 0.35 : 0;
          const pHop = ridingSaber ? Math.abs(Math.sin(sim.walkBob)) * 0.14 : Math.abs(Math.sin(sim.puppyPose.bobPhase)) * 0.16;
          this.puppyGroup.scale.setScalar(1.0);
          this.puppyGroup.position.set(
            sim.puppyPose.x,
            puppyBridgeY + rideY + pHop + cheerHop + (ridingSaber ? 0 : compHop),
            sim.puppyPose.z
          );
          this.puppyGroup.rotation.y = Math.PI - sim.puppyPose.yaw + (ridingSaber ? 0 : compSpin);
        }
      }
      if (this.puppyRig && sim.puppyUnlocked) {
        const pRig = this.puppyRig;
        const wiggling = sim.puppyWiggleTimer > 0 && !sim.saberRideActive;
        const pHappy = wiggling || sim.puppyCheerTimer > 0 || sim.emoteTimer > 0;
        pRig.happyEyesGroup.visible = pHappy;
        pRig.tongue.visible = pHappy;
        pRig.tongue.scale.y = this.reducedMotion ? 1 : 1 + 0.16*Math.sin(sim.elapsed*9);
        pRig.tongue.rotation.x = pHappy && !this.reducedMotion ? -0.2 + 0.13*Math.cos(sim.elapsed*9) : 0;
        pRig.eyeGroup.visible = !pHappy;
        pRig.eyeGroup.scale.y = this.computeBlinkScaleY(sim.elapsed, 1.9);

        // Photo-accurate Belly-Up Wiggle (Puppy1/Puppy2): flips upside-down waving all 4 striped white paws & 4-segment flexi tail!
        if (wiggling) {
          pRig.bodyGroup.position.set(0, 0.72, 0);
          pRig.bodyGroup.rotation.set(0, 0, Math.PI + Math.sin(sim.elapsed * 12.5) * 0.22);
          pRig.headGroup.rotation.set(0.18, Math.sin(sim.elapsed * 8.0) * 0.18, 0);
          for (let i = 0; i < pRig.paws.length; i += 1) {
            pRig.paws[i].rotation.x = -0.82 + Math.sin(sim.elapsed * 17.0 + i * 1.4) * 0.42;
            pRig.paws[i].rotation.z = (i % 2 === 0 ? -1 : 1) * 0.18;
          }
        } else {
          pRig.bodyGroup.position.set(0, 0, 0);
          pRig.bodyGroup.rotation.set(0, 0, 0);
          let pLookYaw = 0;
          if (!sim.saberRideActive) {
            const dx = sim.x - sim.puppyPose.x;
            const dz = sim.z - sim.puppyPose.z;
            if (Math.hypot(dx, dz) > 0.35) {
              const worldLook = Math.atan2(dx, dz);
              const rel = Math.atan2(
                Math.sin(worldLook - this.puppyGroup.rotation.y),
                Math.cos(worldLook - this.puppyGroup.rotation.y)
              );
              pLookYaw = Math.max(-0.58, Math.min(0.58, rel));
            }
          }
          pRig.headGroup.rotation.set(0, pLookYaw, pHappy ? Math.sin(sim.elapsed * 7) * 0.16 : 0.24*Math.pow(Math.max(0,Math.cos(sim.elapsed*1.2)),8));
          for (let i = 0; i < pRig.paws.length; i += 1) {
            const sign = i % 2 === 0 ? 1 : -1;
            pRig.paws[i].rotation.x = Math.sin(sim.puppyPose.bobPhase) * 0.46 * sign;
            pRig.paws[i].rotation.z = 0;
          }
        }

        // Signature progressive-phase articulated 4-segment flexi tail wave!
        const tailSpd = wiggling || pHappy ? 15.5 : 8.5;
        const tailAmp = wiggling ? 0.42 : 0.25;
        for (let s = 0; s < pRig.tailSegments.length; s += 1) {
          pRig.tailSegments[s].rotation.y = Math.sin(sim.elapsed * tailSpd - s * 0.75) * tailAmp;
          pRig.tailSegments[s].rotation.x = wiggling ? Math.cos(sim.elapsed * 10 - s * 0.6) * 0.12 : 0.08;
        }
        for (let e = 0; e < pRig.earGroups.length; e += 1) {
          const side = e === 0 ? -1 : 1;
          pRig.earGroups[e].rotation.z = -side * 0.22 + Math.sin(sim.elapsed * (pHappy ? 13 : 3.2) + e) * 0.12;
        }
        this.updatePuppySpeechBubble(sim.puppyBubbleText);
      }
      if (this.saberRig) {
        const rig = this.saberRig;
        const isHappy =
          sim.saberPetTimer > 0 ||
          sim.saberTreatTimer > 0 ||
          sim.emoteTimer > 0 ||
          sim.saberActiveTrick === "wave" ||
          sim.saberActiveTrick === "roll";
        const isRoaring = sim.saberRoarTimer > 0 || sim.saberActiveTrick === "roar_magnet";

        // Toggle Saber's festive costume pieces + Giant Ride velvet saddle!
        rig.costumeSantaHat.visible = sim.saberCostume === "santa_hat";
        rig.costumeAntlers.visible = sim.saberCostume === "reindeer_antlers";
        rig.costumeCape.visible = sim.saberCostume === "hero_cape";
        rig.saddleGroup.visible = sim.saberRideActive;
        const stretch = !isHappy && !isRoaring && !sim.saberRideActive && !finale &&
          sim.saberFetchPhase === "idle" ? Math.pow(Math.max(0,Math.cos(sim.elapsed*0.55)),20) : 0;
        this.saberGroup.scale.y *= 1 + 0.018*Math.sin(sim.elapsed*2.7) - 0.08*stretch;
        this.saberGroup.scale.z *= 1 + 0.09*stretch;

        // Expressive eyes (happy ^ ^ smile vs glossy amber blinking eyes!)
        rig.happyEyesGroup.visible = isHappy && !isRoaring;
        const purr = this.reducedMotion ? 0 : Math.sin(sim.elapsed*(isHappy ? 10 : 3));
        rig.brows.forEach((brow,i) => {
          brow.rotation.z = Math.PI/2 + (i ? 1 : -1)*(isRoaring ? 0.4 : isHappy ? -0.31 : -0.18);
          brow.position.y = isHappy ? 0.27 + 0.012*purr : 0.25;
        });
        rig.whiskers.forEach((whisker,i) => {
          const lift = isRoaring ? 0.28 : isHappy ? 0.18 + 0.07*purr : 0.024*purr;
          whisker.rotation.z = Math.PI/2 + (i<3 ? -1 : 1)*(0.14 + (i%3-1)*0.15 + lift);
        });
        rig.eyeGroup.visible = !rig.happyEyesGroup.visible;
        rig.eyeGroup.scale.y = this.computeBlinkScaleY(sim.elapsed, 0.7);

        // Articulated head turns smoothly toward John/Luke when standing nearby, tilts happily when petted/fed!
        let desiredHeadYaw = 0;
        if (!sim.saberRideActive && sim.saberFetchPhase === "idle") {
          const toHeroX = sim.x - sim.saberPose.x;
          const toHeroZ = sim.z - sim.saberPose.z;
          if (Math.hypot(toHeroX, toHeroZ) > 0.35) {
            const worldLook = Math.atan2(toHeroX, toHeroZ);
            const rel = Math.atan2(
              Math.sin(worldLook - this.saberGroup.rotation.y),
              Math.cos(worldLook - this.saberGroup.rotation.y)
            );
            desiredHeadYaw = Math.max(-0.62, Math.min(0.62, rel));
          }
        }
        rig.headGroup.rotation.y = desiredHeadYaw;
        rig.headGroup.rotation.z = isHappy ? Math.sin(sim.elapsed * 6.5) * 0.2 : Math.sin(sim.elapsed * 1.9) * 0.05;
        rig.headGroup.rotation.x = isRoaring ? -0.24 : sim.saberActiveTrick === "wave" ? 0.14 : 0;

        // Articulated jaw opens wide + golden roar sparkle glows during Roar!
        rig.jawGroup.rotation.x = isRoaring ? 0.46 + Math.sin(sim.elapsed * 22) * 0.14 : 0.02;
        if (rig.roarGlow) {
          (rig.roarGlow.material as THREE.SpriteMaterial).opacity = isRoaring
            ? 0.75 + Math.sin(sim.elapsed * 18) * 0.2
            : 0;
          const rs = sim.saberActiveTrick === "roar_magnet" ? 2.3 : 1.35;
          rig.roarGlow.scale.set(rs, rs, 1);
        }

        // Cute expressive twitching plush ears
        for (let e = 0; e < rig.earGroups.length; e += 1) {
          const side = e === 0 ? -1 : 1;
          const twitch = isHappy || isRoaring ? Math.sin(sim.elapsed * 14 + e * 1.8) * 0.22 : Math.sin(sim.elapsed * 2.5 + e) * 0.06;
          rig.earGroups[e].rotation.z = side * 0.08 + twitch;
        }

        // Body & paw animations for Fetch Flip, Sit & Wave, Belly Roll, Golden Roar, or Trotting!
        rig.bodyGroup.position.set(0, 0, 0);
        rig.bodyGroup.rotation.set(0, 0, 0);
        for (const p of rig.paws) {
          p.rotation.set(0, 0, 0);
        }

        if (sim.saberTrickTimer > 0) {
          rig.bodyGroup.rotation.x = (1.65 - sim.saberTrickTimer) * Math.PI * 2.4;
        } else if (sim.saberActiveTrick === "wave") {
          rig.bodyGroup.rotation.x = -0.48;
          rig.bodyGroup.position.y = 0.16;
          rig.paws[1].rotation.x = -1.65;
          rig.paws[1].rotation.z = 0.32 + Math.sin(sim.elapsed * 14) * 0.45;
          rig.paws[0].rotation.x = -0.35;
          rig.paws[2].rotation.x = 0.55;
          rig.paws[3].rotation.x = 0.55;
        } else if (sim.saberActiveTrick === "roll") {
          const rollElapsed = 2.6 - sim.saberActiveTrickTimer;
          rig.bodyGroup.position.y = 0.34;
          rig.bodyGroup.rotation.z = rollElapsed * Math.PI * 3.0;
          for (let i = 0; i < rig.paws.length; i += 1) {
            rig.paws[i].rotation.x = -0.65 + Math.sin(sim.elapsed * 18 + i * 1.3) * 0.55;
          }
        } else if (sim.saberActiveTrick === "roar_magnet") {
          rig.bodyGroup.rotation.x = -0.22;
          rig.bodyGroup.position.y = 0.1;
          rig.paws[0].rotation.x = -0.5;
          rig.paws[1].rotation.x = -0.5;
        } else {
          const pawAmp = sim.saberRideActive ? 0.56 : 0.42;
          for (let i = 0; i < rig.paws.length; i += 1) {
            const sign = i % 2 === 0 ? 1 : -1;
            rig.paws[i].rotation.x = Math.sin(sim.saberPose.bobPhase) * pawAmp * sign;
          }
        }

        const tailFreq = isHappy || isRoaring || sim.saberTrickTimer > 0 ? 18.0 : sim.saberRideActive ? 11.5 : 7.5;
        rig.tail.rotation.y = Math.sin(sim.elapsed * tailFreq) * 0.55;

        // Floating 3D Speech Bubble above Saber + Golden Fish Treat pop animation!
        this.updateSaberSpeechBubble(sim.saberBubbleText);
        if (this.saberTreatFishMesh) {
          this.saberTreatFishMesh.visible = sim.saberTreatTimer > 0;
          if (sim.saberTreatTimer > 0) {
            const tPhase = 3.0 - sim.saberTreatTimer;
            this.saberTreatFishMesh.position.set(
              0,
              1.15 + Math.sin(tPhase * 5.0) * 0.26,
              1.25 - Math.min(0.45, tPhase * 0.25)
            );
            this.saberTreatFishMesh.rotation.y = sim.elapsed * 5.5;
          }
        }
      }
    }

    if (this.lastTrackedZone !== sim.trackedZone) {
      this.rebuildPawprints(sim);
      this.lastTrackedZone = sim.trackedZone;
    }
    this.pawGroup.visible = sim.phase === "explore";
    const hintBoost = sim.saberHintTimer > 0 ? 1.0 : 0.55;
    for (let i = 0; i < this.pawMeshes.length; i += 1) {
      const mat = this.pawMeshes[i].material as THREE.MeshBasicMaterial;
      mat.opacity = Math.min(1, hintBoost + Math.sin(sim.elapsed * 4.5 - i * 0.55) * 0.32);
    }

    this.syncSnowflakes(sim);
    this.syncTargets(sim);
    this.festival.update(sim, this.camera);
    this.syncMinecraftMobs(sim);
    this.syncSonicCastAndRings(sim);
    this.syncJumpSprings(sim);
    this.syncSnowmanPads(sim);
    this.syncGiftBoxes(sim);
    this.syncRangeTargets(sim);
    this.syncPolarExpressTrain(sim);
    this.syncFosterCityBoats(sim);
    this.syncGingerbreadMen(sim);
    this.syncSecretLetters(sim);
    this.syncDugSnowPiles(sim);
    this.syncSnowballs(sim);
    this.syncGrinchTosses(sim);
    if (this.mcTrophyGroup) {
      this.mcTrophyGroup.visible = sim.mcTrophyUnlocked;
      if (this.mcTrophyGroup.visible) {
        this.mcTrophyGroup.rotation.y = sim.elapsed * 1.6;
        this.mcTrophyGroup.position.y = 1.6 + Math.sin(sim.elapsed * 3.5) * 0.25;
      }
    }
    if (this.spaceNeedleElevator) {
      this.spaceNeedleElevator.position.y = 11.5 + Math.sin(sim.elapsed * 0.7) * 7.0;
    }
    if (this.seattleGreatWheel) {
      const wheelRot = sim.elapsed * 0.24;
      this.seattleGreatWheel.rotation.z = wheelRot;
      for (const gondola of this.seattleGondolas) {
        gondola.rotation.z = -wheelRot;
      }
    }
    this.animateSnowAndChimney(sim.elapsed, dt);
    if (finale && this.reducedMotion) {
      const glance = fade(beat,16,18)*(1-fade(beat,19,21));
      this.activeHeroGroup.rotation.y = 0.1 + glance*0.78;
      this.brotherGroup.rotation.y = -0.1 - glance*0.78;
    }

    this.poseBrothers(sim,beat);
    const staged = this.poses.update(sim,beat,this.reducedMotion);
    if (staged) {
      this.johnShovelTool.visible = this.lukeLauncherTool.visible = this.brotherLauncher.visible = false;
    }
    this.movementSounds.length = 0;
    this.strides.forEach((stride,i) => {
      const landing = stride.update(sim,staged,this.reducedMotion);
      if (stride.sound && !sim.jukeboxOpen && !sim.foosballOpen) this.movementSounds.push(stride.sound);
      if (!landing || this.reducedEffects) return;
      const {x,z} = i===0 ? sim : sim.brotherPose;
      this.spawnVfx({kind:"snow_dig",x,y:bootFloor(x,z)+0.1,z,color:0xeaf7ff,scale:1.1});
    });
    if (this.skyMesh) this.skyMesh.position.copy(this.camera.position);
    const portrait = canPose(sim) || finale;
    this.village.update(this.camera,this.activeHeroGroup,this.brotherGroup,sim.coopMode || portrait,
      portrait,lanternPower,this.quality.level);
    this.materials.update(this.quality.level, atCave && this.allowBloom);
    this.atmosphere.update(sim, this.camera, this.activeHeroGroup, this.brotherGroup, this.quality.level, this.reducedMotion);
    if (this.renderer) {
      if (this.allowBloom && this.quality.level === "high") {
        try {
          this.bloom ??= new FestivalBloom(this.bloomSamples);
          this.bloom.render(this.renderer, this.scene, this.camera, this.emitters);
        } catch (error) {
          console.warn("Using sprite lights after a post-processing error",error);
          this.allowBloom = false;
          this.bloom?.dispose();
          this.bloom = undefined;
          this.renderer.render(this.scene, this.camera);
        }
      } else this.renderer.render(this.scene, this.camera);
    }
  }

  getStats(): Scene3DStats {
    return {
      webglAvailable: this.webglAvailable,
      shadowsEnabled: this.shadowsEnabled,
      toneMappingFilmic: this.toneMappingFilmic,
      cameraMode: "back_follow",
      cameraPreset: this.cameraPreset,
      cameraClipClamped: this.lastCameraClipClamped,
      skyTheme: this.skyTheme,
      jumpSpringCount: this.jumpSpringMeshes.size,
      snowmanPadCount: this.snowmanPadMeshes.size,
      giftBoxCount: this.giftBoxMeshes.size,
      activeHeroVisible: this.activeHeroGroup.visible,
      cameraDistanceFromHero: this.lastCameraDistFromHero,
      landmarkCount: LANDMARKS.length,
      lamppostCount: this.lamppostCount,
      snowmanCount: this.snowmanCount,
      pawprintCount: this.pawMeshes.length,
      snowflakeMeshes: this.snowflakeMeshes.size,
      targetMeshes: this.targetMeshes.size,
      snowballMeshes: this.snowballMeshes.size,
      sculptedCharacterCount: this.sculptedCharacters.size,
      minecraftMobCount: this.minecraftRigs.size,
      sonicCharacterCount: this.sonicRigs.size,
      hasSpaceNeedle: this.hasSpaceNeedle,
      hasSeattleGreatWheel: this.hasSeattleGreatWheel,
      hasJapanPokemonBackdrop: this.hasJapanPokemonBackdrop,
      japanLandmarkCount: this.japanLandmarkCount,
      hasPolarExpressTrain: this.hasPolarExpressTrain,
      rangeTargetCount: this.rangeTargetMeshes.size,
      hasIceSkatingRink: this.hasIceSkatingRink,
      hasCandyCaneSlide: this.hasCandyCaneSlide,
      hasFosterCityLagoon: this.hasFosterCityLagoon,
      hasFosterCityBridge: this.hasFosterCityBridge,
      hasLeoRyanPark: this.hasLeoRyanPark,
      fosterGooseCount: this.fosterCityGeese.length,
      hasSafewayStore: this.hasSafewayStore,
      hasSoccerPlayground: this.hasSoccerPlayground,
      hasSoccerScoreboard: this.hasSoccerScoreboard,
      hasChurchCupertino: this.hasChurchCupertino,
      hasChurchFoosballTable: this.hasChurchFoosballTable,
      hasCandlelightStand: this.hasCandlelightStand,
      hasNativityScene: this.hasNativityScene,
      churchChoirCount: this.churchChoirSingers.length,
      ranchReindeerCount: this.ranchReindeer.length,
      workshopElfCount: this.workshopElves.length,
      hasNiceListBoard: this.hasNiceListBoard,
      hasToyConveyor: this.hasToyConveyor,
      hasCheeseWindmill: this.hasCheeseWindmill,
      hasCheeseCatapult: this.hasCheeseCatapult,
      hasCountdownClockTower: this.hasCountdownClockTower,
      hasSnowFortSandbox: this.hasSnowFortSandbox,
      hasChristmasJukebox: this.hasChristmasJukebox,
      hasJohnPaintingHouse: this.hasJohnPaintingHouse,
      johnHouseFlapOpen: (this.johnHouseFlapGroup?.rotation.y ?? 0) > 0.35,
      johnHouseBakeryOpen: this.johnHouseLastBakeryOpen === true,
      johnHouseGalleryCount: this.johnHouseGalleryCount,
      hasLukePenguinZoo: this.hasLukePenguinZoo,
      penguinZooCount: (this.heroPenguinRig ? 1 : 0) + this.zooPenguins.length,
      hasLukePenguinEasel: this.hasLukePenguinEasel,
      hasPenguinIgloo: this.hasPenguinIgloo,
      paradeActive: this.lastParadeActive,
      snowFortBlockCount: this.snowFortMeshes.size,
      activeHat: this.lastActiveHat,
      gingerbreadCount: this.gingerbreadMeshes.size,
      fireworkLauncherCount: this.fireworkLauncherCount,
      lanternStandCount: this.lanternStandCount,
      activeSkyLanternCount: this.skyLanternMeshes.size,
      sleighChimneyCount: this.sleighChimneyBeacons.length,
      hasCoopOverheadBadges: true,
      hasSculptedSaber: this.saberRig !== null,
      hasSaberExpressiveRig: Boolean(this.saberRig?.headGroup && this.saberRig?.jawGroup && this.saberRig?.happyEyesGroup),
      hasJohnPuppyMysteryBox: this.puppyBoxGroup !== null,
      hasSculptedPuppy: this.puppyRig !== null,
      puppyTailSegmentCount: this.puppyRig?.tailSegments.length ?? 0,
      saberCostumeCount: 4,
      saberRideScale: this.lastSaberRideScale,
      saberTandemActive: this.lastSaberTandemActive,
      activeSaberCookieCount: [...this.saberCookieMeshes.values()].filter((g) => g.visible).length,
      hasAuroraCurtain: this.lights.mesh.parent === this.scene,
      fairytaleDetailCount: this.fairytaleDetailCount,
      minecraftDetailCount: this.minecraftDetailCount,
      glbPipelineReady: true,
      glbLoadedCount: this.glbLoadedSlots.length,
      footprintCount: this.footprints.length,
      activeVfxCount: this.burstParticles.length + this.shockwaves.length,
      hasSkyDome: this.hasSkyDome,
      cameraX: this.camera.position.x,
      cameraY: this.camera.position.y,
      cameraZ: this.camera.position.z
    };
  }

  private addGlowHalo(
    parent: THREE.Object3D,
    color: number,
    size: number,
    x: number,
    y: number,
    z: number,
    opacity = 0.78
  ): THREE.Sprite {
    const mat = new THREE.SpriteMaterial({
      map: this.glowTex,
      color,
      transparent: true,
      opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(size, size, 1);
    sprite.position.set(x, y, z);
    parent.add(sprite);
    if (size < 5) this.emitters.push(sprite);
    return sprite;
  }

  private createContactShadow(radius: number) {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(radius * 2, radius * 2),
      new THREE.MeshBasicMaterial({
        map: this.shadowTex,
        transparent: true,
        opacity: 0.72,
        depthWrite: false
      })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = 0.04;
    return mesh;
  }

  private buildEnvironment(): void {
    const hemi = new THREE.HemisphereLight(0xd9ecff, 0x435985, 1.08);
    this.scene.add(hemi);
    this.hemiLight = hemi;

    // Subtle cool blue rim fill from opposite side for rich 3D form separation
    const rim = new THREE.DirectionalLight(0x7cc4ff, 0.42);
    rim.position.set(-40, 22, -45);
    this.scene.add(rim);
    this.rimLight = rim;

    this.starlightSkyTex = createSkyDomeTexture();
    this.sunnySkyTex = createSunnySkyDomeTexture();
    this.blizzardSkyTex = createBlizzardSkyDomeTexture();
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(185, 28, 18),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        map: this.starlightSkyTex,
        side: THREE.BackSide,
        fog: false
      })
    );
    sky.rotation.y = SKY_YAW;
    this.scene.add(sky);
    this.skyMesh = sky;
    this.hasSkyDome = true;

    this.scene.add(this.lights.mesh);

    // Undulating snowy valley floor with PBR bump map & shadow receiving
    const snowTex = createSnowGroundTexture();
    const groundGeo = new THREE.PlaneGeometry(250, 260, 52, 52);
    groundGeo.rotateX(-Math.PI / 2);
    const pos = groundGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i += 1) {
      const gx = pos.getX(i);
      const gz = pos.getZ(i);
      pos.setY(i,valleyHeight(gx,gz));
    }
    groundGeo.computeVertexNormals();

    this.materials.snow.map = snowTex;
    const ground = new THREE.Mesh(groundGeo,this.materials.snow);
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Raised snow-dusted cobblestone circle at Snowflake Village Plaza
    this.materials.plaza.map = createCobblePlazaTexture();
    const plaza = new THREE.Mesh(new THREE.CylinderGeometry(13.5,14.2,0.18,36),this.materials.plaza);
    plaza.position.y = 0.04;
    plaza.receiveShadow = true;
    this.scene.add(plaza);

    this.ridge = forestRidge(this.scene);
    const pineModel = winterPine(false);
    for (let i = 0; i < 46; i += 1) {
      const angle = (i / 46) * Math.PI * 2;
      if (Math.abs(Math.sin(angle)) < 0.18 && Math.cos(angle) < 0) continue;
      const r = VILLAGE_RADIUS + 2 + (i % 4) * 3.2;
      const pine = new THREE.Group();
      pine.add(pineModel.clone());
      pine.position.set(Math.sin(angle) * r, 0, Math.cos(angle) * r);
      pine.position.y = valleyHeight(pine.position.x,pine.position.z)-0.1;
      pine.rotation.y = i*0.82;
      pine.scale.setScalar(0.9 + (i % 5) * 0.22);
      this.atmosphere.pines.push(pine);
      this.scene.add(pine);
    }

    this.pawTex = createPawprintTexture();
  }

  private buildCentralTree(): void {
    const group = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.78, 1.1, 2.6, 12),
      new THREE.MeshStandardMaterial({ color: 0x5c361e, roughness: 0.9 })
    );
    trunk.position.y = 1.3;
    trunk.castShadow = true;
    const groundShadow = this.createContactShadow(2.65);
    groundShadow.position.y = 0.15;
    group.add(trunk, groundShadow);

    const foliageMat = new THREE.MeshStandardMaterial({ color: 0x145a30, roughness: 0.76 });
    const layers = [
      { y: 3.3, r: 4.2, h: 3.6 },
      { y: 5.5, r: 3.4, h: 3.2 },
      { y: 7.5, r: 2.6, h: 2.8 },
      { y: 9.3, r: 1.8, h: 2.4 },
      { y: 10.7, r: 1.0, h: 1.8 }
    ];
    for (const l of layers) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(l.r, l.h, 14), foliageMat);
      cone.position.y = l.y;
      cone.castShadow = true;
      cone.receiveShadow = true;
      group.add(cone);
    }

    // Swirling golden beaded garland spiraling up the tree!
    const beadMat = new THREE.MeshStandardMaterial({
      color: 0xffd76a,
      emissive: 0xc28a14,
      emissiveIntensity: 0.6,
      metalness: 0.55,
      roughness: 0.25
    });
    this.materials.reflect(beadMat);
    const beads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.11, 6, 6), beadMat, 64);
    const beadMatrix = new THREE.Matrix4();
    for (let i = 0; i < 64; i += 1) {
      const t = i / 63;
      const y = 2.0 + t * 8.6;
      const r = (1 - t) * 3.7 + 0.55;
      const a = t * Math.PI * 10;
      beads.setMatrixAt(i, beadMatrix.makeTranslation(Math.cos(a) * r, y, Math.sin(a) * r));
    }
    group.add(beads);

    // Multicolor glowing ornaments + soft bokeh glow sprites
    const palette = [0xff4b5c, 0xffd76a, 0x4fc3ff, 0x56f092, 0xff8a3d];
    for (let i = 0; i < 28; i += 1) {
      const l = layers[i % layers.length];
      const angle = (i * 2.39996) % (Math.PI * 2);
      const radius = l.r * 0.78;
      const color = palette[i % palette.length];
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 10, 8),
        new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.85, roughness: 0.2 })
      );
      const bx = Math.cos(angle) * radius;
      const by = l.y - 0.55;
      const bz = Math.sin(angle) * radius;
      bulb.position.set(bx, by, bz);
      group.add(bulb);
      this.treeLights.push(bulb);
      if (i % 2 === 0) {
        this.bulbHalos.set(bulb, this.addGlowHalo(group, color, 1.35, bx, by, bz, 0.52));
      }
    }

    // 4 Giant Spirit Ornaments (light up as each quest & Act 5 finishes)
    const spiritSpecs: [OrnamentId, number, number, number, number][] = [
      ["ornament_bell", 0xff4b5c, -1.9, 5.1, 2.75],
      ["ornament_ribbon", 0xffa63d, 1.9, 5.1, 2.75],
      ["ornament_star", 0x52d6ff, 0, 7.2, 2.35],
      ["ornament_crystal", 0x6ce86a, 0, 9.2, 1.65]
    ];
    for (const [id, color, ox, oy, oz] of spiritSpecs) {
      const mesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.66, 0),
        new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 1.5, roughness: 0.15 })
      );
      mesh.position.set(ox, oy, oz);
      mesh.visible = false;
      this.addGlowHalo(mesh, color, 2.6, 0, 0, 0, 0.7);
      group.add(mesh);
      this.treeOrnaments.set(id, mesh);
    }

    // Sculpted Beveled 5-Point 3D Golden Star Topper via ExtrudeGeometry!
    const starGroup = new THREE.Group();
    starGroup.position.y = 12.15;
    const starMat = new THREE.MeshStandardMaterial({
      color: 0xffe478,
      emissive: 0xffbf24,
      emissiveIntensity: 1.35,
      metalness: 0.48,
      roughness: 0.2
    });
    const starShape = new THREE.Shape();
    for (let i = 0; i < 10; i += 1) {
      const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
      const rad = i % 2 === 0 ? 1.05 : 0.44;
      const sx = Math.cos(a) * rad;
      const sy = Math.sin(a) * rad;
      if (i === 0) starShape.moveTo(sx, sy);
      else starShape.lineTo(sx, sy);
    }
    starShape.closePath();
    const starGeo = new THREE.ExtrudeGeometry(starShape, {
      depth: 0.26,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 2
    });
    starGeo.center();
    const starMesh = new THREE.Mesh(starGeo, starMat);
    starGroup.add(starMesh);
    this.addGlowHalo(starGroup, 0xffe07d, 4.8, 0, 0, 0, 0.8);
    group.add(starGroup);
    this.treeStar = starGroup;

    const warmLight = this.treeLight;
    warmLight.position.set(0, 6.5, 4.5);
    group.add(warmLight);

    // 4 Miniature Snow Village Cottages with glowing window panes (inspired by family photo)
    const winTex = createWindowPaneTexture();
    const timber = createWoodLogTexture("#fce0bc");
    const cottageColors = [0xc93b4b, 0x3b8ea5, 0x2e8540, 0xd48b35];
    for (let i = 0; i < 4; i += 1) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const house = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(1.2, 0.95, 1.05),
        new THREE.MeshStandardMaterial({ color: cottageColors[i], bumpMap: timber, bumpScale: 0.025, roughness: 0.7 })
      );
      body.position.y = 0.48;
      body.castShadow = true;
      house.add(body);
      const winMat = new THREE.MeshBasicMaterial({ map: winTex });
      this.cottageWindows.push(winMat);
      const win = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), winMat);
      win.position.set(0, 0.5, 0.54);
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.53,0.53,0.085),
        new THREE.MeshStandardMaterial({color: 0x612f22, map: timber}));
      frame.position.set(0,0.5,0.55);
      win.position.z = 0.6;
      this.windowGlows.push(this.addGlowHalo(house,0xffc477,1.45,0,0.5,0.65));
      const poolMat = new THREE.MeshBasicMaterial({map:this.glowTex, color:0xffb956,
        transparent:true, blending:THREE.AdditiveBlending, depthWrite:false});
      this.windowPools.push(poolMat);
      const pool = new THREE.Mesh(new THREE.PlaneGeometry(1.5,2.4),poolMat);
      pool.rotation.x = -Math.PI/2;
      pool.position.set(0,0.06,0.86);
      house.add(win,frame,pool,this.createContactShadow(1.32));
      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(0.98, 0.78, 4),
        new THREE.MeshStandardMaterial({ color: 0xf4f8ff, roughness: 0.85 })
      );
      roof.castShadow = roof.receiveShadow = true;
      roof.position.y = 1.28;
      roof.rotation.y = Math.PI / 4;
      house.add(roof);
      house.position.set(Math.cos(a) * 3.55, 0.1, Math.sin(a) * 3.55);
      house.lookAt(Math.cos(a) * 10, 0.1, Math.sin(a) * 10);
      decorateHouse(house,i,winMat);
      this.cottages.push(house);
      group.add(house);
    }

    // Golden family Christmas tree photo shrine facing spawn (+Z)
    const shrine = new THREE.Group();
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(2.75, 3.55, 0.26),
      new THREE.MeshStandardMaterial({ color: 0xe6b84c, metalness: 0.45, roughness: 0.3 })
    );
    frame.position.y = 2.05;
    frame.castShadow = true;
    shrine.add(frame);

    const treePhotoTex = loadPhotoTexture("img/christmas_tree.jpg");
    const photo = new THREE.Mesh(
      new THREE.PlaneGeometry(2.38, 3.16),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: treePhotoTex })
    );
    photo.position.set(0, 2.05, 0.15);
    shrine.add(photo);
    shrine.position.set(0, 0.08, 4.0);
    group.add(shrine);

    this.scene.add(group);
  }

  private buildPolarExpressTrain(): void {
    const trackGroup = new THREE.Group();
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0xdbeafe,
      metalness: 0.78,
      roughness: 0.22
    });
    const tieMat = new THREE.MeshStandardMaterial({ color: 0x5c361e, roughness: 0.88 });

    // Twin concentric steel rails circling Snowflake Village Plaza!
    for (const rOffset of [-0.26, 0.26]) {
      const rail = new THREE.Mesh(
        new THREE.TorusGeometry(POLAR_TRAIN_RADIUS + rOffset, 0.045, 6, 72),
        steelMat
      );
      rail.rotation.x = Math.PI / 2;
      rail.position.y = 0.12;
      trackGroup.add(rail);
    }
    // 52 Wooden railroad ties spaced cleanly around the snowy track
    for (let i = 0; i < 52; i += 1) {
      const a = (i / 52) * Math.PI * 2;
      const tie = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.08, 0.2), tieMat);
      tie.position.set(Math.cos(a) * POLAR_TRAIN_RADIUS, 0.08, Math.sin(a) * POLAR_TRAIN_RADIUS);
      tie.rotation.y = -a;
      trackGroup.add(tie);
    }
    this.scene.add(trackGroup);

    const navyMat = new THREE.MeshStandardMaterial({ color: 0x172554, roughness: 0.38, metalness: 0.35 });
    const redMat = new THREE.MeshStandardMaterial({ color: 0xd92638, roughness: 0.4 });
    const greenMat = new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.45 });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xffd76a,
      metalness: 0.72,
      roughness: 0.22,
      emissive: 0x8a5b00,
      emissiveIntensity: 0.3
    });
    const glowWinMat = new THREE.MeshStandardMaterial({
      color: 0xfff5cc,
      emissive: 0xffc857,
      emissiveIntensity: 1.75
    });
    const snowRoofMat = new THREE.MeshStandardMaterial({ color: 0xf6fbff, roughness: 0.82 });

    // Car 0: Glowing Polar Express Steam Locomotive!
    const engine = new THREE.Group();
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.32, 2.5), redMat);
    chassis.position.y = 0.42;
    chassis.castShadow = true;
    const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 1.55, 14), navyMat);
    boiler.rotation.x = Math.PI / 2;
    boiler.position.set(0, 0.96, 0.35);
    boiler.castShadow = true;
    const brassBand = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.045, 6, 16), brassMat);
    brassBand.position.set(0, 0.96, 0.72);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.22, 1.2, 0.95), redMat);
    cab.position.set(0, 1.15, -0.72);
    cab.castShadow = true;
    const cabWin = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.42, 0.56), glowWinMat);
    cabWin.position.set(0, 1.32, -0.72);
    const cabRoof = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.16, 1.12), snowRoofMat);
    cabRoof.position.set(0, 1.82, -0.72);
    const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.14, 0.78, 10), navyMat);
    stack.position.set(0, 1.62, 0.82);
    const cowcatcher = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.55, 4), brassMat);
    cowcatcher.rotation.x = Math.PI / 2;
    cowcatcher.rotation.y = Math.PI / 4;
    cowcatcher.position.set(0, 0.44, 1.48);
    const headlamp = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), glowWinMat);
    headlamp.position.set(0, 1.02, 1.18);
    this.addGlowHalo(engine, 0xffe066, 3.2, 0, 1.02, 1.35, 0.72);

    for (const [wx, wz] of [
      [-0.6, 0.78],
      [0.6, 0.78],
      [-0.6, -0.68],
      [0.6, -0.68]
    ]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.12, 10), brassMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(wx, 0.32, wz);
      engine.add(wheel);
    }

    // 3 Rising white steam puffs above the locomotive's chimney
    const puffMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75 });
    for (let i = 0; i < 3; i += 1) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.22 + i * 0.08, 8, 6), puffMat);
      puff.position.set(0, 2.2 + i * 0.5, 0.82);
      engine.add(puff);
      this.trainSteamPuffs.push(puff);
    }

    engine.add(chassis, boiler, brassBand, cab, cabWin, cabRoof, stack, cowcatcher, headlamp);
    this.scene.add(engine);
    this.trainCars.push(engine);

    // Cars 1 & 2: Warm Illuminated Holiday Passenger & Gift Coaches!
    for (let c = 0; c < 2; c += 1) {
      const car = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(1.16, 1.05, 2.15),
        c === 0 ? greenMat : redMat
      );
      body.position.y = 0.88;
      body.castShadow = true;
      const winStrip = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.42, 1.65), glowWinMat);
      winStrip.position.y = 1.02;
      const roof = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.18, 2.3), snowRoofMat);
      roof.position.y = 1.48;
      const trim = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.1, 2.2), brassMat);
      trim.position.y = 0.46;
      car.add(body, winStrip, roof, trim);
      this.addGlowHalo(car, 0xffd27d, 2.4, 0, 1.1, 0, 0.35);
      this.scene.add(car);
      this.trainCars.push(car);
    }

    this.hasPolarExpressTrain = true;
  }

  private buildSnowTargetRange(): void {
    const range = new THREE.Group();
    range.position.set(19.2, 0, -10.0);

    const candyTex = createCandyStripeTexture();
    const postMat = new THREE.MeshStandardMaterial({
      color: candyTex ? 0xffffff : 0xd92638,
      map: candyTex,
      roughness: 0.4
    });
    const railMat = new THREE.MeshStandardMaterial({ color: 0x6b3e1d, roughness: 0.82 });

    // Twin candy-striped range support posts & horizontal timber sliding rails
    for (const pz of [-5.8, 5.8]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 4.6, 10), postMat);
      post.position.set(0, 2.3, pz);
      post.castShadow = true;
      range.add(post);
    }
    for (const ry of [1.9, 2.85]) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 11.8), railMat);
      bar.position.set(0.32, ry, 0);
      range.add(bar);
    }

    const signTex = createSignTexture(
      "SNOWBALL TARGET RANGE",
      "Hit 5 Sliding Bullseyes for Fireworks!",
      "#ff4b5c"
    );
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(6.8, 1.85),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: signTex, side: THREE.DoubleSide })
    );
    sign.position.set(0, 5.2, 0);
    sign.rotation.y = -Math.PI / 2;
    range.add(sign);

    const rangeLight = new THREE.PointLight(0xffd27d, 14, 20);
    rangeLight.position.set(-2.5, 4.2, 0);
    range.add(rangeLight);

    this.scene.add(range);
  }

  private buildIceSkatingRink(): void {
    const rink = new THREE.Group();
    rink.position.set(ICE_RINK_X, 0, ICE_RINK_Z);

    // Mirror-glossy icy blue skating pond!
    const iceMat = new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.28,
      roughness: 0.08,
      metalness: 0.42
    });
    this.materials.reflect(iceMat);
    const pond = new THREE.Mesh(
      new THREE.CylinderGeometry(ICE_RINK_RADIUS, ICE_RINK_RADIUS + 0.45, 0.14, 36),
      iceMat
    );
    pond.position.y = 0.08;
    pond.receiveShadow = true;
    rink.add(pond);

    // Decorative glowing snowflake center inlay ring on the ice
    const centerRing = new THREE.Mesh(
      new THREE.RingGeometry(2.2, 2.55, 24),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide
      })
    );
    centerRing.rotation.x = -Math.PI / 2;
    centerRing.position.y = 0.17;
    rink.add(centerRing);

    // Snowbank border encircling the skating pond
    const snowRim = new THREE.Mesh(
      new THREE.TorusGeometry(ICE_RINK_RADIUS + 0.2, 0.34, 8, 36),
      new THREE.MeshStandardMaterial({ color: 0xf6fbff, roughness: 0.85 })
    );
    snowRim.rotation.x = Math.PI / 2;
    snowRim.position.y = 0.2;
    rink.add(snowRim);

    // 4 Festive Light Poles + draped fairy lights around the rink!
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.55, roughness: 0.38 });
    const bulbColors = [0xff4b5c, 0xffd76a, 0x38bdf8, 0x4ade80, 0xff9ed2];
    const poleCoords: [number, number][] = [];
    for (let i = 0; i < 4; i += 1) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const px = Math.cos(a) * (ICE_RINK_RADIUS + 0.5);
      const pz = Math.sin(a) * (ICE_RINK_RADIUS + 0.5);
      poleCoords.push([px, pz]);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 4.4, 8), poleMat);
      pole.position.set(px, 2.2, pz);
      pole.castShadow = true;
      rink.add(pole);
      this.addGlowHalo(rink, 0x7dd3fc, 2.6, px, 4.4, pz, 0.52);
    }
    for (let i = 0; i < 4; i += 1) {
      const [ax, az] = poleCoords[i];
      const [bx, bz] = poleCoords[(i + 1) % 4];
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(ax, 4.2, az),
        new THREE.Vector3((ax + bx) * 0.5, 3.35, (az + bz) * 0.5),
        new THREE.Vector3(bx, 4.2, bz)
      ]);
      const wire = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 12, 0.025, 5, false),
        new THREE.MeshBasicMaterial({ color: 0x1e293b })
      );
      rink.add(wire);
      for (let b = 1; b <= 5; b += 1) {
        const pt = curve.getPoint(b / 6);
        const col = bulbColors[(i * 5 + b) % bulbColors.length];
        const bulb = new THREE.Mesh(
          new THREE.SphereGeometry(0.11, 6, 6),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.5 })
        );
        bulb.position.copy(pt);
        rink.add(bulb);
      }
    }

    const signTex = createSignTexture(
      "STARLIGHT ICE RINK",
      "Glide, Twirl & Sparkle on Ice!",
      "#7dd3fc"
    );
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 1.65),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: signTex, side: THREE.DoubleSide })
    );
    sign.position.set(0, 4.4, -(ICE_RINK_RADIUS + 0.6));
    rink.add(sign);

    const iceGlow = new THREE.PointLight(0x7dd3fc, 16, 24);
    iceGlow.position.set(0, 4.8, 0);
    rink.add(iceGlow);

    this.scene.add(rink);
    this.hasIceSkatingRink = true;
  }

  private buildCandyCaneIceSlide(): void {
    const slide = new THREE.Group();
    const candyTex = createCandyStripeTexture();
    const candyMat = new THREE.MeshStandardMaterial({
      color: candyTex ? 0xffffff : 0xe11d48,
      map: candyTex,
      roughness: 0.35
    });
    const iceTrackMat = new THREE.MeshStandardMaterial({
      color: 0xa5f3fc,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.38,
      roughness: 0.1,
      metalness: 0.32
    });
    const timberMat = new THREE.MeshStandardMaterial({ color: 0x6b3e1d, roughness: 0.85 });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xffd76a,
      emissive: 0xb8860b,
      emissiveIntensity: 0.45,
      metalness: 0.62,
      roughness: 0.22
    });

    // Timber boarding platform at the northern top of the Candy Cane Ice Slide
    for (const px of [-1.45, 1.45]) {
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.26, ICE_SLIDE_TOP_Y + 0.5, 8),
        timberMat
      );
      post.position.set(ICE_SLIDE_X + px, (ICE_SLIDE_TOP_Y + 0.5) * 0.5, ICE_SLIDE_TOP_Z);
      post.castShadow = true;
      slide.add(post);
    }
    const deck = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.34, 2.8), timberMat);
    deck.position.set(ICE_SLIDE_X, ICE_SLIDE_TOP_Y - 0.1, ICE_SLIDE_TOP_Z - 0.6);
    deck.castShadow = true;
    slide.add(deck);

    // Curved glistening downhill ice chute + twin candy-cane safety rails via TubeGeometry!
    const leftPts: THREE.Vector3[] = [];
    const rightPts: THREE.Vector3[] = [];
    const segs = 14;
    for (let i = 0; i <= segs; i += 1) {
      const t = i / segs;
      const z = ICE_SLIDE_TOP_Z + t * (ICE_SLIDE_BOT_Z - ICE_SLIDE_TOP_Z);
      const baseSlopeY = ICE_SLIDE_TOP_Y * Math.pow(1 - t, 1.35) + 0.85;
      const lipLift = t > 0.85 ? ((t - 0.85) / 0.15) * 0.65 : 0;
      const y = baseSlopeY + lipLift;
      leftPts.push(new THREE.Vector3(ICE_SLIDE_X - 1.35, y + 0.32, z));
      rightPts.push(new THREE.Vector3(ICE_SLIDE_X + 1.35, y + 0.32, z));

      if (i < segs) {
        const nt = (i + 1) / segs;
        const nz = ICE_SLIDE_TOP_Z + nt * (ICE_SLIDE_BOT_Z - ICE_SLIDE_TOP_Z);
        const nBaseY = ICE_SLIDE_TOP_Y * Math.pow(1 - nt, 1.35) + 0.85;
        const nLip = nt > 0.85 ? ((nt - 0.85) / 0.15) * 0.65 : 0;
        const ny = nBaseY + nLip;
        const dz = nz - z;
        const dy = ny - y;
        const len = Math.hypot(dz, dy) + 0.12;
        const plank = new THREE.Mesh(
          new THREE.BoxGeometry(2.6, 0.24, len),
          i >= segs - 2 ? goldMat : iceTrackMat
        );
        plank.position.set(ICE_SLIDE_X, (y + ny) * 0.5 - 0.12, (z + nz) * 0.5);
        plank.rotation.x = -Math.atan2(dy, dz);
        plank.receiveShadow = true;
        slide.add(plank);
      }
    }

    const railL = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(leftPts), 24, 0.14, 8, false),
      candyMat
    );
    const railR = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rightPts), 24, 0.14, 8, false),
      candyMat
    );
    slide.add(railL, railR);

    // 4 Glowing Candy-Cane Archways spanning over the slide chute!
    const archBulbColors = [0xff4b5c, 0xffd76a, 0x38bdf8, 0x4ade80];
    for (let aIdx = 0; aIdx < 4; aIdx += 1) {
      const t = 0.16 + aIdx * 0.24;
      const az = ICE_SLIDE_TOP_Z + t * (ICE_SLIDE_BOT_Z - ICE_SLIDE_TOP_Z);
      const ay = ICE_SLIDE_TOP_Y * Math.pow(1 - t, 1.35) + 0.85;
      const arch = new THREE.Mesh(
        new THREE.TorusGeometry(1.55, 0.14, 8, 20, Math.PI),
        candyMat
      );
      arch.position.set(ICE_SLIDE_X, ay + 0.45, az);
      slide.add(arch);
      const col = archBulbColors[aIdx % archBulbColors.length];
      this.addGlowHalo(slide, col, 2.5, ICE_SLIDE_X, ay + 2.0, az, 0.55);
    }

    // Festive Candy Cane Ice Slide Entrance Sign at the bottom launch zone!
    const signTex = createSignTexture(
      "CANDY CANE ICE SLIDE",
      "Press E to Zoom & Jump!",
      "#ff4b5c"
    );
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 1.65),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: signTex, side: THREE.DoubleSide })
    );
    sign.position.set(ICE_SLIDE_X, 4.1, ICE_SLIDE_BOT_Z + 1.0);
    slide.add(sign);

    const slideLight = new THREE.PointLight(0xff6b81, 14, 24);
    slideLight.position.set(ICE_SLIDE_X, 5.5, (ICE_SLIDE_TOP_Z + ICE_SLIDE_BOT_Z) * 0.5);
    slide.add(slideLight);

    this.scene.add(slide);
    this.hasCandyCaneSlide = true;
  }

  private buildFireworkLaunchers(): void {
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xffd76a,
      metalness: 0.65,
      roughness: 0.25,
      emissive: 0x8a5b00,
      emissiveIntensity: 0.35
    });
    const redMat = new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      emissive: 0x9f1239,
      emissiveIntensity: 0.45,
      roughness: 0.35
    });
    const btnMat = new THREE.MeshStandardMaterial({
      color: 0xff3b5c,
      emissive: 0xff1f45,
      emissiveIntensity: 1.4,
      roughness: 0.2
    });

    for (const fw of FIREWORK_LAUNCHERS) {
      const stand = new THREE.Group();
      stand.position.set(fw.x, 0.06, fw.z);

      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.85, 0.68, 8), goldMat);
      base.position.y = 0.34;
      base.castShadow = true;
      stand.add(base);

      // 3 Angled red-and-gold firework mortar tubes!
      for (let i = 0; i < 3; i += 1) {
        const a = (i / 3) * Math.PI * 2;
        const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.95, 10), redMat);
        tube.position.set(Math.cos(a) * 0.34, 0.95, Math.sin(a) * 0.34);
        tube.rotation.z = -Math.cos(a) * 0.22;
        tube.rotation.x = Math.sin(a) * 0.22;
        tube.castShadow = true;
        stand.add(tube);
      }

      // Glowing red launch button cap in center
      const pushBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.22, 14), btnMat);
      pushBtn.position.y = 0.78;
      stand.add(pushBtn);

      this.addGlowHalo(stand, 0xffd76a, 2.8, 0, 1.15, 0, 0.62);
      this.scene.add(stand);
      this.fireworkLauncherCount += 1;
    }
  }

  private syncGingerbreadMen(sim: ChristmasFpsSimulation): void {
    const show = sim.phase === "explore" || sim.phase === "sleigh_tour";
    const cookieMat = new THREE.MeshStandardMaterial({
      color: 0xc27b38,
      emissive: 0x6e3a0a,
      emissiveIntensity: 0.22,
      roughness: 0.65
    });
    const icingMat = new THREE.MeshStandardMaterial({
      color: 0xfffef8,
      emissive: 0xffe4b5,
      emissiveIntensity: 0.35
    });
    const gumRed = new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      emissive: 0x9f1239,
      emissiveIntensity: 0.65
    });
    const gumGreen = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      emissive: 0x15803d,
      emissiveIntensity: 0.65
    });
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1e293b });

    for (const gb of sim.gingerbreadMen) {
      let entry = this.gingerbreadMeshes.get(gb.id);
      if (!entry) {
        const group = new THREE.Group();
        const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.38, 6, 10), cookieMat);
        torso.scale.set(1.0, 1.0, 0.55);
        torso.position.y = 0.78;
        torso.castShadow = true;
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), cookieMat);
        head.scale.set(1.0, 1.0, 0.6);
        head.position.y = 1.32;
        head.castShadow = true;

        // Legs & left arm
        for (const lx of [-0.14, 0.14]) {
          const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.24, 4, 8), cookieMat);
          leg.position.set(lx, 0.26, 0);
          group.add(leg);
        }
        const leftArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.28, 4, 8), cookieMat);
        leftArm.position.set(-0.36, 0.92, 0);
        leftArm.rotation.z = 0.65;

        // Waving right arm!
        const arm = new THREE.Group();
        arm.position.set(0.32, 0.98, 0);
        const rightArmMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.32, 4, 8), cookieMat);
        rightArmMesh.position.y = 0.16;
        arm.add(rightArmMesh);

        // Candy gumdrop buttons + white icing bowtie & eyes
        const btn1 = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 6), gumRed);
        btn1.position.set(0, 0.88, 0.17);
        const btn2 = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 6), gumGreen);
        btn2.position.set(0, 0.68, 0.17);
        const bow = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.1, 0.08), icingMat);
        bow.position.set(0, 1.08, 0.16);
        for (const ex of [-0.09, 0.09]) {
          const eye = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 6), eyeMat);
          eye.position.set(ex, 1.38, 0.16);
          group.add(eye);
        }

        group.add(torso, head, leftArm, arm, btn1, btn2, bow);
        this.addGlowHalo(group, 0xffe066, 2.3, 0, 0.95, 0, 0.52);
        this.scene.add(group);
        entry = { group, arm };
        this.gingerbreadMeshes.set(gb.id, entry);
      }

      entry.group.visible = show && !gb.found;
      if (entry.group.visible) {
        entry.group.position.set(gb.x, Math.abs(Math.sin(sim.elapsed * 4.5 + gb.x)) * 0.22, gb.z);
        entry.group.rotation.y = Math.atan2(sim.x - gb.x, sim.z - gb.z);
        entry.arm.rotation.z = -0.35 + Math.sin(sim.elapsed * 8.5 + gb.z) * 0.45;
      }
    }
  }

  private syncPolarExpressTrain(sim: ChristmasFpsSimulation): void {
    const offsets = [0, -0.19, -0.37];
    for (let i = 0; i < this.trainCars.length; i += 1) {
      const car = this.trainCars[i];
      const a = sim.trainAngle + (offsets[i] ?? 0);
      car.position.set(Math.cos(a) * POLAR_TRAIN_RADIUS, 0.04, Math.sin(a) * POLAR_TRAIN_RADIUS);
      // Local +Z of locomotive faces tangent along increasing angle (+(-sin a, cos a))
      car.rotation.y = Math.atan2(-Math.sin(a), Math.cos(a));
    }
    for (let i = 0; i < this.trainSteamPuffs.length; i += 1) {
      const puff = this.trainSteamPuffs[i];
      const cycle = (sim.elapsed * 0.9 + i * 0.33) % 1;
      puff.position.y = 2.0 + cycle * 2.1;
      puff.position.z = 0.82 - cycle * 0.65;
      puff.scale.setScalar(0.65 + cycle * 1.15);
    }
  }

  private syncRangeTargets(sim: ChristmasFpsSimulation): void {
    const redMat = new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      emissive: 0x881337,
      emissiveIntensity: 0.45,
      roughness: 0.35
    });
    const whiteMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xdbeafe,
      emissiveIntensity: 0.25,
      roughness: 0.35
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xffd76a,
      emissive: 0xffb700,
      emissiveIntensity: 1.15,
      metalness: 0.55
    });

    for (const rt of sim.rangeTargets) {
      let group = this.rangeTargetMeshes.get(rt.id);
      if (!group) {
        group = new THREE.Group();
        const outer = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.92, 0.14, 18), redMat);
        outer.rotation.z = Math.PI / 2;
        outer.castShadow = true;
        const mid = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.18, 18), whiteMat);
        mid.rotation.z = Math.PI / 2;
        const bull = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.22, 16), goldMat);
        bull.rotation.z = Math.PI / 2;
        group.add(outer, mid, bull);
        this.addGlowHalo(group, 0xffd76a, 2.1, -0.15, 0, 0, 0.34);
        this.scene.add(group);
        this.rangeTargetMeshes.set(rt.id, group);
      }
      group.position.set(rt.x, rt.y, rt.z);
      const isLocked = sim.aimTargetId === rt.id;
      group.scale.setScalar(isLocked ? 1.16 : 1.0);
      group.rotation.y = rt.spinTimer > 0 ? rt.spinTimer * Math.PI * 4 : 0;
    }
  }

  private buildLamppostsAndSnowmen(): void {
    const ironMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.4 });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xfff5cc,
      emissive: 0xffc857,
      emissiveIntensity: 1.8
    });
    const bowMat = new THREE.MeshStandardMaterial({ color: 0xd92638, roughness: 0.5 });

    this.lampGlass = glassMat;
    const lampPositions: [number, number][] = [
      [-11, 7],
      [11, 7],
      [-12, -5],
      [12, -5],
      [-21, -13],
      [-27, -18],
      [21, -3],
      [29, -4],
      [16, 18],
      [21, 25],
      [-6.5, -24],
      [6.5, -24]
    ];

    for (const [lx, lz] of lampPositions) {
      const lamp = new THREE.Group();
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 0.6, 8), ironMat);
      base.position.y = 0.3;
      lamp.add(base);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.12, 3.3, 8), ironMat);
      post.position.y = 2.05;
      post.castShadow = true;
      lamp.add(post);
      // Graceful curved wrought-iron swan-neck bracket via TubeGeometry
      const swanCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 3.62, 0),
        new THREE.Vector3(0.08, 4.28, 0),
        new THREE.Vector3(0.55, 4.42, 0),
        new THREE.Vector3(0.76, 4.02, 0)
      ]);
      const swanArm = new THREE.Mesh(new THREE.TubeGeometry(swanCurve, 12, 0.052, 6, false), ironMat);
      lamp.add(swanArm);
      const lantern = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), glassMat);
      lantern.position.set(0.76, 3.74, 0);
      lamp.add(lantern);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.3, 6), ironMat);
      cap.position.set(0.76, 4.08, 0);
      lamp.add(cap);
      const bow = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.06, 6, 10), bowMat);
      bow.position.y = 3.15;
      lamp.add(bow);
      const halo = this.addGlowHalo(lamp, 0xffd27d, 3.5, 0.76, 3.74, 0, 0.65);

      const pool = new THREE.MeshBasicMaterial({ color: 0xffba52, map: this.glowTex, transparent: true,
        blending: THREE.AdditiveBlending, depthWrite: false });
      const poolMesh = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), pool);
      poolMesh.position.set(0.76, 0.16, 0);
      poolMesh.rotation.x = -Math.PI / 2;
      lamp.add(poolMesh);
      lamp.position.set(lx, 0, lz);
      this.scene.add(lamp);
      this.village.register(lantern,halo,pool);
      this.lamppostCount += 1;
    }

    // 6 cheerful 3D snowmen greeting kids along the village paths
    const snowMat = new THREE.MeshStandardMaterial({ color: 0xf7fbff, roughness: 0.8 });
    const hatMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.7 });
    const carrotMat = new THREE.MeshStandardMaterial({ color: 0xff7b29, roughness: 0.5 });

    const snowmenCoords: [number, number, number][] = [
      [-9, 10, 0.4],
      [9.5, 9.5, -0.4],
      [-26, -12, 0.8],
      [27, -10, -0.7],
      [14, 24, -1.2],
      [-8, -33, 0.3]
    ];
    for (const [sx, sz, rot] of snowmenCoords) {
      const sm = new THREE.Group();
      const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.72, 12, 10), snowMat);
      b1.position.y = 0.65;
      b1.castShadow = true;
      sm.add(b1);
      const b2 = new THREE.Mesh(new THREE.SphereGeometry(0.52, 12, 10), snowMat);
      b2.position.y = 1.55;
      b2.castShadow = true;
      sm.add(b2);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), snowMat);
      head.position.y = 2.25;
      sm.add(head);
      const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.09, 6, 12), bowMat);
      scarf.rotation.x = Math.PI / 2;
      scarf.position.y = 1.92;
      sm.add(scarf);
      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.38, 6), carrotMat);
      nose.rotation.x = Math.PI / 2;
      nose.position.set(0, 2.25, 0.42);
      sm.add(nose);
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.08, 12), hatMat);
      brim.position.y = 2.58;
      sm.add(brim);
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.45, 12), hatMat);
      crown.position.y = 2.84;
      sm.add(crown);
      sm.position.set(sx, 0, sz);
      sm.rotation.y = rot;
      this.scene.add(sm);
      this.snowmanCount += 1;
    }
  }

  private buildJingleBellSquare(): void {
    const group = new THREE.Group();
    group.position.set(-34, 0, -22);
    group.rotation.y = Math.PI * 0.25;

    const pillarMat = new THREE.MeshStandardMaterial({ color: 0xc82538, roughness: 0.45 });
    for (const px of [-4.8, 4.8]) {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.58, 6.2, 12), pillarMat);
      pillar.position.set(px, 3.1, 0);
      pillar.castShadow = true;
      group.add(pillar);
    }

    const beam = new THREE.Mesh(
      new THREE.BoxGeometry(10.6, 0.78, 0.85),
      new THREE.MeshStandardMaterial({ color: 0xffd15c, metalness: 0.4, roughness: 0.3 })
    );
    beam.position.set(0, 6.2, 0);
    beam.castShadow = true;
    group.add(beam);

    const rudolphTex = loadPhotoTexture("img/rudolph_jingle.jpg");
    const marquee = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 4.3),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: rudolphTex, side: THREE.DoubleSide })
    );
    marquee.position.set(0, 8.7, 0);
    group.add(marquee);
    this.addGlowHalo(group, 0xff4b5c, 5.2, 0, 8.5, 0.4, 0.45);

    // Textured Hippo Candy Barn
    const barn = new THREE.Group();
    barn.position.set(-7.2, 0, -2.5);
    const greenWood = createWoodLogTexture("#2d7a47");
    const barnBody = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 4.2, 4.8),
      new THREE.MeshStandardMaterial({ color: 0xffffff, map: greenWood, roughness: 0.72 })
    );
    barnBody.position.y = 2.1;
    barnBody.castShadow = true;
    barnBody.receiveShadow = true;
    barn.add(barnBody);

    const barnRoof = new THREE.Mesh(
      new THREE.ConeGeometry(4.5, 2.4, 4),
      new THREE.MeshStandardMaterial({ color: 0xf7fbff, roughness: 0.85 })
    );
    barnRoof.position.y = 5.3;
    barnRoof.rotation.y = Math.PI / 4;
    barnRoof.castShadow = true;
    barn.add(barnRoof);

    const hippoTex = loadPhotoTexture("img/christmas_hippo.jpg");
    const hippoPoster = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 3.4),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: hippoTex })
    );
    hippoPoster.position.set(0, 2.2, 2.45);
    barn.add(hippoPoster);
    this.addFairytaleCottageDetails(barn, {
      width: 5.6,
      height: 4.2,
      depth: 4.8,
      includeDoor: false,
      wreathY: 4.25
    });
    group.add(barn);

    // Snowdrift blocking Hippo's barn
    const drift = new THREE.Group();
    const snowMat = new THREE.MeshStandardMaterial({ color: 0xe6f2ff, roughness: 0.85 });
    for (const [dx, dy, dz, r] of [
      [-6.8, 0.9, 1.2, 1.6],
      [-5.2, 0.7, 1.5, 1.2],
      [-8.3, 0.8, 1.4, 1.3]
    ]) {
      const mound = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), snowMat);
      mound.position.set(dx, dy, dz);
      mound.castShadow = true;
      drift.add(mound);
    }
    group.add(drift);
    this.hippoSnowdrift = drift;

    // 2. Rudolph's Reindeer Ranch & North Pole Flight Academy at world (-28.5, 0, -31.5)!
    const ranch = new THREE.Group();
    ranch.position.set(-28.5, 0, -31.5);
    const fenceMat = new THREE.MeshStandardMaterial({ color: 0x6b4226, roughness: 0.85 });
    const deerFur = new THREE.MeshStandardMaterial({ color: 0x8d5524, roughness: 0.72 });
    const antlerMat = new THREE.MeshStandardMaterial({ color: 0xd4b483, roughness: 0.65 });
    const goldBell = new THREE.MeshStandardMaterial({
      color: 0xffd76a,
      emissive: 0xb8860b,
      emissiveIntensity: 0.55,
      metalness: 0.5
    });
    const scarfColors = [0xd92638, 0x16a34a, 0x2563eb];

    // Wooden fence perimeter (9.2m x 7.2m) with glowing holiday fence lights
    const fenceCorners: [number, number][] = [
      [-4.6, -3.6],
      [0, -3.6],
      [4.6, -3.6],
      [4.6, 0],
      [4.6, 3.6],
      [0, 3.6],
      [-4.6, 3.6],
      [-4.6, 0]
    ];
    for (let i = 0; i < fenceCorners.length; i += 1) {
      const [fx, fz] = fenceCorners[i];
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 1.35, 6), fenceMat);
      post.position.set(fx, 0.68, fz);
      post.castShadow = true;
      ranch.add(post);
      const bulbCol = i % 2 === 0 ? 0xff4b5c : 0xffd76a;
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 6, 6),
        new THREE.MeshStandardMaterial({ color: bulbCol, emissive: bulbCol, emissiveIntensity: 1.5 })
      );
      bulb.position.set(fx, 1.42, fz);
      ranch.add(bulb);
    }
    for (const rz of [-3.6, 3.6]) {
      for (const ry of [0.55, 1.05]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.1, 0.1), fenceMat);
        rail.position.set(0, ry, rz);
        ranch.add(rail);
      }
    }
    for (const rx of [-4.6, 4.6]) {
      for (const ry of [0.55, 1.05]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 7.2), fenceMat);
        rail.position.set(rx, ry, 0);
        ranch.add(rail);
      }
    }

    // 3 Animated Sculpted Partner Reindeer (Dasher, Dancer & Prancer) trotting in the Ranch!
    const deerSpecs: [number, number, number][] = [
      [-1.5, -0.8, 0.2],
      [1.6, 0.5, 2.3],
      [0.2, 1.2, 4.4]
    ];
    for (let i = 0; i < deerSpecs.length; i += 1) {
      const [ox, oz, ph] = deerSpecs[i];
      const deer = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.72, 6, 10), deerFur);
      body.rotation.x = Math.PI / 2;
      body.position.y = 0.92;
      body.castShadow = true;
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.65, 8), deerFur);
      neck.position.set(0, 1.32, 0.44);
      neck.rotation.x = 0.28;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), deerFur);
      head.scale.set(0.85, 0.85, 1.25);
      head.position.set(0, 1.66, 0.62);
      const collar = new THREE.Mesh(
        new THREE.TorusGeometry(0.2, 0.055, 6, 12),
        new THREE.MeshStandardMaterial({ color: scarfColors[i % scarfColors.length], roughness: 0.55 })
      );
      collar.rotation.x = Math.PI / 2;
      collar.position.set(0, 1.28, 0.4);
      const bell = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), goldBell);
      bell.position.set(0, 1.22, 0.6);
      deer.add(body, neck, head, collar, bell);

      for (const side of [-1, 1]) {
        const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.045, 0.55, 6), antlerMat);
        ant.position.set(side * 0.16, 1.98, 0.58);
        ant.rotation.z = -side * 0.38;
        const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.28, 5), antlerMat);
        fork.position.set(side * 0.26, 2.1, 0.64);
        fork.rotation.z = side * 0.25;
        deer.add(ant, fork);
      }
      for (const [lx, lz] of [
        [-0.18, 0.34],
        [0.18, 0.34],
        [-0.18, -0.34],
        [0.18, -0.34]
      ]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.78, 6), deerFur);
        leg.position.set(lx, 0.42, lz);
        deer.add(leg);
      }
      deer.position.set(-28.5 + ox, 0, -31.5 + oz);
      this.scene.add(deer);
      this.ranchReindeer.push({
        group: deer,
        cx: -28.5 + ox * 0.4,
        cz: -31.5 + oz * 0.4,
        rx: 2.1,
        rz: 1.5,
        phase: ph
      });
    }

    // Glowing North Pole Flight Academy Runway Lights & Marquee Sign!
    for (let i = 0; i < 6; i += 1) {
      const t = i / 5;
      const rx = 5.4 - t * 2.2;
      const rz = 4.2 - t * 9.5;
      for (const side of [-1.2, 1.2]) {
        const col = i % 2 === 0 ? 0xff4b5c : 0xffd76a;
        const lamp = new THREE.Mesh(
          new THREE.SphereGeometry(0.18, 8, 6),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.8 })
        );
        lamp.position.set(rx + side, 0.25, rz);
        ranch.add(lamp);
      }
    }
    const ranchSignTex = createSignTexture(
      "RUDOLPH'S FLIGHT ACADEMY",
      "Reindeer Ranch & North Pole Runway!",
      "#ff4b5c"
    );
    const ranchSign = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 1.55),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: ranchSignTex, side: THREE.DoubleSide })
    );
    ranchSign.position.set(0, 3.2, -3.7);
    ranch.add(ranchSign);
    this.scene.add(ranch);

    // 3. Interactive Carrot Trough for Feeding Rudolph at (RUDOLPH_CARROT_X, RUDOLPH_CARROT_Z)!
    const carrotStand = new THREE.Group();
    carrotStand.position.set(RUDOLPH_CARROT_X, 0, RUDOLPH_CARROT_Z);
    const trough = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.72, 0.95), fenceMat);
    trough.position.y = 0.36;
    trough.castShadow = true;
    carrotStand.add(trough);
    const carrotMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.45 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.6 });
    for (let i = 0; i < 6; i += 1) {
      const cx = -0.52 + i * 0.21;
      const carrot = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.48, 7), carrotMat);
      carrot.position.set(cx, 0.85, (i % 2 - 0.5) * 0.22);
      carrot.rotation.z = -0.35 + (i % 3) * 0.3;
      const top = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.18, 5), leafMat);
      top.position.set(cx, 1.12, (i % 2 - 0.5) * 0.22);
      carrotStand.add(carrot, top);
    }
    const carrotSignTex = createSignTexture("CARROTS FOR RUDOLPH", "Press E to Feed!", "#fb923c");
    const carrotSign = new THREE.Mesh(
      new THREE.PlaneGeometry(2.8, 0.85),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: carrotSignTex, side: THREE.DoubleSide })
    );
    carrotSign.position.set(0, 2.05, 0);
    carrotStand.add(carrotSign);
    this.addGlowHalo(carrotStand, 0xfb923c, 2.5, 0, 1.0, 0, 0.42);
    this.scene.add(carrotStand);

    const glow = new THREE.PointLight(0xff3b4c, 12, 26);
    glow.position.set(0, 5.5, 2.5);
    group.add(glow);
    this.rudolphNoseLight = glow;


    this.scene.add(group);
  }

  private buildCozyCheeseCabin(): void {
    const group = new THREE.Group();
    group.position.set(43.5, 0, -4);
    group.rotation.y = -Math.PI * 0.5;

    const woodTex = createWoodLogTexture("#8f582a");
    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 4.6, 5.6),
      new THREE.MeshStandardMaterial({ color: 0xffffff, map: woodTex, bumpMap: woodTex, bumpScale: 0.06, roughness: 0.82 })
    );
    cabin.position.y = 2.3;
    cabin.castShadow = true;
    cabin.receiveShadow = true;
    group.add(cabin);

    // Cozy timber porch floor
    const porch = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 0.35, 2.4),
      new THREE.MeshStandardMaterial({ color: 0x6b3e1d, roughness: 0.85 })
    );
    porch.position.set(0, 0.18, 3.8);
    porch.receiveShadow = true;
    group.add(porch);

    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(5.7, 2.9, 4),
      new THREE.MeshStandardMaterial({ color: 0xf4f9ff, roughness: 0.88 })
    );
    roof.position.y = 5.85;
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    group.add(roof);

    const winTex = createWindowPaneTexture();
    const winMat = new THREE.MeshBasicMaterial({ map: winTex });
    this.windows.push(winMat);
    for (const wx of [-1.75, 1.75]) {
      const win = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.4), winMat);
      win.position.set(wx, 2.5, 2.84);
      group.add(win);
      this.addGlowHalo(group, 0xffc857, 2.6, wx, 2.5, 3.0, 0.42);
    }

    const chimney = new THREE.Mesh(
      new THREE.BoxGeometry(1.0, 2.8, 1.0),
      new THREE.MeshStandardMaterial({ color: 0x9e3b33, roughness: 0.85 })
    );
    chimney.position.set(1.9, 6.2, -0.5);
    chimney.rotation.z = -0.14;
    group.add(chimney);

    const puffMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.72 });
    for (let i = 0; i < 4; i += 1) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.42 + i * 0.12, 8, 8), puffMat);
      puff.position.set(43.5 + 0.5, 7.6 + i * 1.1, -4 - 1.9);
      this.scene.add(puff);
      this.chimneyPuffs.push(puff);
    }

    const signTex = createSignTexture("COZY CHEESE CABIN", "Tom & Jerry's Porch", "#ffa63d");
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(4.6, 1.7),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: signTex, side: THREE.DoubleSide })
    );
    sign.position.set(0, 4.3, 3.05);
    group.add(sign);

    this.addFairytaleCottageDetails(group, {
      width: 6.8,
      height: 4.6,
      depth: 5.6,
      includeDoor: true,
      wreathY: 2.35
    });

    const warm = new THREE.PointLight(0xffb44c, 16, 24);
    warm.position.set(0, 3.6, 5.2);
    group.add(warm);

    this.scene.add(group);

    // 2. Giant Spinning 3D Golden Swiss Cheese Windmill at world (44.2, 0, 5.2)!
    const mill = new THREE.Group();
    mill.position.set(44.2, 0, 5.2);
    mill.rotation.y = -Math.PI * 0.62;

    const cheeseGold = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xca8a04,
      emissiveIntensity: 0.25,
      roughness: 0.52
    });
    const cheeseHoleMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.78 });
    const barnRed = new THREE.MeshStandardMaterial({ color: 0xc82538, roughness: 0.52 });
    const darkWood = new THREE.MeshStandardMaterial({ color: 0x6b3e1d, roughness: 0.8 });

    const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 2.35, 6.2, 16), cheeseGold);
    tower.position.y = 3.1;
    tower.castShadow = true;
    tower.receiveShadow = true;
    mill.add(tower);

    // Cute recessed Swiss cheese craters dotted around the windmill tower
    for (let i = 0; i < 8; i += 1) {
      const a = (i / 8) * Math.PI * 2;
      const hy = 1.6 + (i % 3) * 1.4;
      const r = 2.15 - (hy / 6.2) * 0.45;
      const hole = new THREE.Mesh(new THREE.SphereGeometry(0.32 + (i % 2) * 0.12, 8, 6), cheeseHoleMat);
      hole.position.set(Math.cos(a) * r, hy, Math.sin(a) * r);
      mill.add(hole);
    }

    const millCap = new THREE.Mesh(new THREE.ConeGeometry(2.3, 2.2, 14), barnRed);
    millCap.position.y = 7.2;
    millCap.castShadow = true;
    mill.add(millCap);

    // 4 Giant Spinning Golden Cheese-Wedge Windmill Blades!
    const blades = new THREE.Group();
    blades.position.set(0, 5.3, 1.95);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.45, 10), darkWood);
    hub.rotation.x = Math.PI / 2;
    blades.add(hub);
    for (let i = 0; i < 4; i += 1) {
      const arm = new THREE.Group();
      arm.rotation.z = (i * Math.PI) / 2;
      const spar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.6, 0.14), darkWood);
      spar.position.y = 1.85;
      const sail = new THREE.Mesh(new THREE.BoxGeometry(0.92, 2.65, 0.08), cheeseGold);
      sail.position.set(0.45, 2.15, 0.04);
      arm.add(spar, sail);
      blades.add(arm);
    }
    mill.add(blades);
    this.cheeseWindmillBlades = blades;
    this.addGlowHalo(mill, 0xffd76a, 4.4, 0, 5.4, 2.2, 0.45);
    this.scene.add(mill);
    this.hasCheeseWindmill = true;

    // 3. Tom & Jerry Playful Cartoon Snowball Catapult at (CABIN_CATAPULT_X, CABIN_CATAPULT_Z)!
    const cat = new THREE.Group();
    cat.position.set(CABIN_CATAPULT_X, 0, CABIN_CATAPULT_Z);
    cat.rotation.y = Math.PI * 0.72;

    const frameBase = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.42, 2.1), darkWood);
    frameBase.position.y = 0.46;
    frameBase.castShadow = true;
    cat.add(frameBase);
    for (const [wx, wz] of [
      [-0.82, -0.7],
      [0.82, -0.7],
      [-0.82, 0.7],
      [0.82, 0.7]
    ]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.16, 10), barnRed);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(wx, 0.32, wz);
      cat.add(wheel);
    }
    const armPivot = new THREE.Group();
    armPivot.position.set(0, 0.72, 0.35);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.16, 2.2), darkWood);
    beam.position.set(0, 0.2, -0.85);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.28, 0.32, 10), barnRed);
    cup.position.set(0, 0.42, -1.85);
    const ammoBall = new THREE.Mesh(
      new THREE.SphereGeometry(0.38, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xbae6fd, emissiveIntensity: 0.4 })
    );
    ammoBall.position.set(0, 0.65, -1.85);
    armPivot.add(beam, cup, ammoBall);
    cat.add(armPivot);
    this.cheeseCatapultArm = armPivot;

    const catSignTex = createSignTexture("CARTOON CATAPULT", "Press E to Launch!", "#ff4b5c");
    const catSign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.0, 0.9),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: catSignTex, side: THREE.DoubleSide })
    );
    catSign.position.set(0, 2.35, 0);
    cat.add(catSign);
    this.scene.add(cat);
    this.hasCheeseCatapult = true;

    // 4. Warm Holiday Milk & Swiss Cheese Bar at (CABIN_MILK_X, CABIN_MILK_Z)!
    const milkBar = new THREE.Group();
    milkBar.position.set(CABIN_MILK_X, 0, CABIN_MILK_Z);
    milkBar.rotation.y = -Math.PI * 0.4;
    const counter = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.96, 1.05), darkWood);
    counter.position.y = 0.48;
    counter.castShadow = true;
    const milkWhite = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xfff3c4,
      emissiveIntensity: 0.55
    });
    const pitcher = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.62, 10), milkWhite);
    pitcher.position.set(-0.55, 1.28, 0);
    const mug1 = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.12, 0.26, 8), barnRed);
    mug1.position.set(-0.08, 1.1, 0.18);
    const mug2 = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.12, 0.26, 8), barnRed);
    mug2.position.set(0.24, 1.1, -0.14);
    const cheeseWedge = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.52, 3), cheeseGold);
    cheeseWedge.position.set(0.72, 1.22, 0);
    const milkSignTex = createSignTexture("WARM MILK & CHEESE", "Press E for Cozy Boost!", "#ffe082");
    const milkSign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.0, 0.9),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: milkSignTex, side: THREE.DoubleSide })
    );
    milkSign.position.set(0, 2.35, -0.35);
    milkBar.add(counter, pitcher, mug1, mug2, cheeseWedge, milkSign);
    this.addGlowHalo(milkBar, 0xffe49e, 2.8, 0, 1.4, 0, 0.42);
    this.scene.add(milkBar);
  }

  private buildCrystalIceCavern(): void {
    const group = new THREE.Group();
    group.position.set(26.5, 0, 32);
    group.rotation.y = -Math.PI * 0.75;

    const crystalMat = this.materials.crystal;

    for (const [x, y, z, r, h] of [
      [-4.6, 3.4, 0, 1.35, 7.0],
      [-2.6, 4.7, -0.4, 1.15, 8.4],
      [2.6, 4.7, -0.4, 1.15, 8.4],
      [4.6, 3.4, 0, 1.35, 7.0],
      [0, 6.6, -1.2, 1.6, 4.4]
    ]) {
      const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(r, 0), crystalMat);
      crystal.scale.set(1, h / (r * 2), 1);
      crystal.position.set(x, y, z);
      crystal.castShadow = true;
      group.add(crystal);
      this.addGlowHalo(group,0x72ecff,3.6,x,y,z+r,0.44);
    }

    const iceWall = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 4.4, 0.9),
      new THREE.MeshStandardMaterial({
        color: 0xa5f3ff, map: this.materials.cracks,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.55,
        roughness: 0.15,
        transparent: true,
        opacity: 0.76
      })
    );
    iceWall.position.set(26.0, 2.2, 30.8);
    this.scene.add(iceWall);
    this.iceWallMesh = iceWall;

    const bridge = new THREE.Group();
    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0xc49bff,
      emissive: 0x8a5cf5,
      emissiveIntensity: 1.05,
      roughness: 0.18
    });
    for (let i = 0; i < 4; i += 1) {
      const stone = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.0, 0.3, 8), stoneMat);
      stone.position.set(26.2 + (i % 2 === 0 ? -0.4 : 0.4), 0.32, 35.6 + i * 1.45);
      bridge.add(stone);
    }
    bridge.visible = false;
    this.scene.add(bridge);
    this.psychicBridgeGroup = bridge;

    const signTex = createSignTexture(
      "POKEMON JAPAN SANCTUARY",
      "Mt. Fuji, Torii Gate & Crystal Cavern",
      "#ff9ed2"
    );
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(6.2, 1.9),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: signTex, side: THREE.DoubleSide })
    );
    sign.position.set(0, 7.8, 0.4);
    group.add(sign);

    // --- WINTER JAPAN POKEMON BACKDROP (Mt. Fuji, Torii Gate, 5-Story Pagoda, Sakura Trees & Stone Lanterns) ---
    const vermilionMat = new THREE.MeshStandardMaterial({
      color: 0xdc2626,
      roughness: 0.42,
      metalness: 0.08
    });
    const darkRoofMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65 });
    const snowMat = new THREE.MeshStandardMaterial({ color: 0xf6fbff, roughness: 0.8 });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xffd76a,
      emissive: 0xb8860b,
      emissiveIntensity: 0.4,
      metalness: 0.6,
      roughness: 0.25
    });
    const shojiMat = new THREE.MeshStandardMaterial({
      color: 0xfff5cc,
      emissive: 0xffbe55,
      emissiveIntensity: 1.25
    });

    // 1. Iconic Vermilion Japanese Torii Gate framing the entrance from Plaza!
    const torii = new THREE.Group();
    torii.position.set(0, 0, 7.6);
    for (const px of [-3.3, 3.3]) {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.85, 10), darkRoofMat);
      base.position.set(px, 0.42, 0);
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 6.4, 12), vermilionMat);
      col.position.set(px, 3.6, 0);
      col.castShadow = true;
      torii.add(base, col);
    }
    // Lower tie beam (nuki)
    const nuki = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.46, 0.44), vermilionMat);
    nuki.position.set(0, 5.4, 0);
    nuki.castShadow = true;
    // Upper curved upturned lintel (kasagi) built via TubeGeometry!
    const kasagiCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.8, 7.35, 0),
      new THREE.Vector3(-2.6, 6.95, 0),
      new THREE.Vector3(0, 6.85, 0),
      new THREE.Vector3(2.6, 6.95, 0),
      new THREE.Vector3(4.8, 7.35, 0)
    ]);
    const kasagi = new THREE.Mesh(new THREE.TubeGeometry(kasagiCurve, 18, 0.34, 8, false), darkRoofMat);
    kasagi.castShadow = true;
    const kasagiRed = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.36, 0.56), vermilionMat);
    kasagiRed.position.set(0, 6.55, 0);
    const centerPlaque = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.05, 0.24), darkRoofMat);
    centerPlaque.position.set(0, 6.0, 0);
    const goldTrim = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.72, 0.28), goldMat);
    goldTrim.position.set(0, 6.0, 0);
    torii.add(nuki, kasagi, kasagiRed, centerPlaque, goldTrim);
    group.add(torii);
    this.japanLandmarkCount += 1;

    // 2. Majestic Snow-Capped Mt. Fuji silhouette behind the Pokemon sanctuary (LatheGeometry!)
    const fujiGroup = new THREE.Group();
    fujiGroup.position.set(0, 0, -24.0);
    const fujiLowerProfile = [
      new THREE.Vector2(21.5, 0),
      new THREE.Vector2(15.2, 6.5),
      new THREE.Vector2(10.2, 13.5),
      new THREE.Vector2(6.8, 18.2)
    ];
    const fujiLower = new THREE.Mesh(
      new THREE.LatheGeometry(fujiLowerProfile, 28),
      new THREE.MeshStandardMaterial({ color: 0x2a3f73, roughness: 0.88 })
    );
    const fujiSnowProfile = [
      new THREE.Vector2(6.95, 18.0),
      new THREE.Vector2(4.6, 22.0),
      new THREE.Vector2(2.7, 25.0),
      new THREE.Vector2(2.1, 25.4),
      new THREE.Vector2(0.05, 24.9)
    ];
    const fujiSnow = new THREE.Mesh(
      new THREE.LatheGeometry(fujiSnowProfile, 28),
      new THREE.MeshStandardMaterial({
        color: 0xf8fcff,
        emissive: 0x93c5fd,
        emissiveIntensity: 0.18,
        roughness: 0.72
      })
    );
    fujiGroup.add(fujiLower, fujiSnow);
    this.addGlowHalo(fujiGroup, 0xff9ed2, 26.0, 0, 23.0, -2.0, 0.34);
    group.add(fujiGroup);
    this.japanLandmarkCount += 1;

    // 3. Traditional 5-Story Snowy Japanese Pagoda (Gojunoto) beside the cavern!
    const pagoda = new THREE.Group();
    pagoda.position.set(-10.2, 0, -7.2);
    const baseStone = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 1.1, 5.6),
      new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.88 })
    );
    baseStone.position.y = 0.55;
    pagoda.add(baseStone);
    for (let tier = 0; tier < 5; tier += 1) {
      const w = 4.2 - tier * 0.46;
      const tierY = 1.1 + tier * 2.25;
      const story = new THREE.Mesh(new THREE.BoxGeometry(w, 1.55, w), vermilionMat);
      story.position.y = tierY + 0.78;
      story.castShadow = true;
      pagoda.add(story);

      // Warm glowing shoji windows on front & sides
      const shoji = new THREE.Mesh(new THREE.BoxGeometry(w * 0.52, 0.78, w + 0.08), shojiMat);
      shoji.position.y = tierY + 0.78;
      pagoda.add(shoji);

      // Sweeping dark tiled roof + snow blanket on top
      const roofW = (w + 1.45) * 0.78;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(roofW, 1.1, 4), darkRoofMat);
      roof.position.y = tierY + 1.88;
      roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      pagoda.add(roof);

      const snowRoof = new THREE.Mesh(new THREE.ConeGeometry(roofW * 0.94, 0.55, 4), snowMat);
      snowRoof.position.y = tierY + 2.12;
      snowRoof.rotation.y = Math.PI / 4;
      pagoda.add(snowRoof);
    }
    const sorinSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.16, 3.2, 8), goldMat);
    sorinSpire.position.y = 14.2;
    pagoda.add(sorinSpire);
    this.addGlowHalo(pagoda, 0xffd76a, 4.2, 0, 15.6, 0, 0.52);
    group.add(pagoda);
    this.japanLandmarkCount += 1;

    // 4. Three Snowy Winter Sakura (Cherry Blossom) Trees with glowing pink canopies!
    const barkMat = new THREE.MeshStandardMaterial({ color: 0x4b2e24, roughness: 0.9 });
    const sakuraMat = new THREE.MeshStandardMaterial({
      color: 0xffb7d5,
      emissive: 0xdb2777,
      emissiveIntensity: 0.22,
      roughness: 0.72
    });
    const sakuraDeepMat = new THREE.MeshStandardMaterial({
      color: 0xf472b6,
      emissive: 0x9d174d,
      emissiveIntensity: 0.18,
      roughness: 0.75
    });
    const sakuraCoords: [number, number, number][] = [
      [-8.6, 3.6, 1.05],
      [8.8, 3.0, 1.0],
      [9.4, -6.2, 1.18]
    ];
    for (const [sx, sz, sc] of sakuraCoords) {
      const tree = new THREE.Group();
      tree.position.set(sx, 0, sz);
      tree.scale.setScalar(sc);
      const trunkCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0.25, 1.5, 0.12),
        new THREE.Vector3(-0.18, 3.2, -0.1),
        new THREE.Vector3(0.1, 4.3, 0.08)
      ]);
      const trunk = new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 10, 0.28, 7, false), barkMat);
      trunk.castShadow = true;
      tree.add(trunk);

      for (const [bx, by, bz, br, deep] of [
        [0, 4.7, 0, 1.75, false],
        [-1.35, 4.1, 0.45, 1.25, true],
        [1.35, 4.2, -0.35, 1.3, false],
        [0.3, 5.4, 0.6, 1.15, true],
        [-0.5, 5.2, -0.85, 1.1, false]
      ] as [number, number, number, number, boolean][]) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(br, 10, 8), deep ? sakuraDeepMat : sakuraMat);
        puff.scale.set(1.25, 0.78, 1.2);
        puff.position.set(bx, by, bz);
        puff.castShadow = true;
        tree.add(puff);
      }
      // Delicate snow dusting on crown
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.95, 8, 6), snowMat);
      cap.scale.set(1.3, 0.35, 1.2);
      cap.position.set(0, 5.95, 0);
      tree.add(cap);
      group.add(tree);
      this.japanLandmarkCount += 1;
    }

    // 5. Four Stone Japanese Garden Lanterns (Toro) lining the sanctuary path
    const stoneLanternMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.88 });
    for (const [lx, lz] of [
      [-5.2, 5.4],
      [5.2, 5.4],
      [-6.2, 1.6],
      [6.2, 1.6]
    ]) {
      const toro = new THREE.Group();
      toro.position.set(lx, 0, lz);
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.44, 0.5, 6), stoneLanternMat);
      ped.position.y = 0.25;
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 1.1, 6), stoneLanternMat);
      shaft.position.y = 1.05;
      const fireBox = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.52, 0.5), shojiMat);
      fireBox.position.y = 1.82;
      const lid = new THREE.Mesh(new THREE.ConeGeometry(0.68, 0.45, 6), stoneLanternMat);
      lid.position.y = 2.28;
      toro.add(ped, shaft, fireBox, lid);
      this.addGlowHalo(toro, 0xffcc66, 2.2, 0, 1.82, 0, 0.48);
      group.add(toro);
      this.japanLandmarkCount += 1;
    }

    // 6. Swirling pink winter sakura petals drifting gently across the Pokemon Japan sanctuary!
    const petalGeo = new THREE.PlaneGeometry(0.24, 0.16);
    const petalMat = new THREE.MeshBasicMaterial({
      color: 0xffb7d5,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.88
    });
    for (let i = 0; i < 36; i += 1) {
      const petal = new THREE.Mesh(petalGeo, petalMat);
      petal.position.set(
        ((i * 7) % 20) - 10,
        1.2 + ((i * 5) % 8),
        ((i * 11) % 16) - 8
      );
      group.add(petal);
      this.sakuraPetals.push(petal);
    }

    this.hasJapanPokemonBackdrop = true;

    const iceLight = new THREE.PointLight(0x52d6ff, 16, 26);
    iceLight.position.set(0, 4.5, 2.5);
    group.add(iceLight);

    const sakuraWarmLight = new THREE.PointLight(0xff9ed2, 14, 30);
    sakuraWarmLight.position.set(0, 6.5, 7.5);
    group.add(sakuraWarmLight);

    this.scene.add(group);
  }

  private buildMinecraftSection(): void {
    const park = new THREE.Group();

    const oakMat = new THREE.MeshStandardMaterial({ color: 0x7a5230, roughness: 0.85 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x2f8f3a, roughness: 0.82 });
    const snowBlockMat = new THREE.MeshStandardMaterial({ color: 0xf4f9ff, roughness: 0.8 });
    const grassTopMat = new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.8 });
    const glowstoneMat = new THREE.MeshStandardMaterial({
      color: 0xfff3a8,
      emissive: 0xffc83d,
      emissiveIntensity: 1.4,
      roughness: 0.25
    });
    const tntGiftRed = new THREE.MeshStandardMaterial({ color: 0xd92638, roughness: 0.55 });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xffd76a,
      emissive: 0xb8860b,
      emissiveIntensity: 0.35
    });

    // Blocky Minecraft snow-and-grass voxel ground pad at (-24, 10)
    const pad = new THREE.Mesh(new THREE.BoxGeometry(20, 0.22, 18), snowBlockMat);
    pad.position.set(-24.5, 0.06, 10);
    pad.receiveShadow = true;
    park.add(pad);

    // Decorative green blocky turf edge cubes
    for (let i = -9; i <= 9; i += 3) {
      const turfN = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.36, 1.4), grassTopMat);
      turfN.position.set(-24.5 + i, 0.16, 1.2);
      park.add(turfN);
      const turfS = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.36, 1.4), grassTopMat);
      turfS.position.set(-24.5 + i, 0.16, 18.8);
      park.add(turfS);
    }

    // Iconic Blocky Minecraft Entrance Archway facing East toward Plaza at (-16.5, 10)
    const arch = new THREE.Group();
    arch.position.set(-16.5, 0, 10);
    arch.rotation.y = Math.PI / 2;

    for (const px of [-4.0, 4.0]) {
      for (let by = 0; by < 5; by += 1) {
        const block = new THREE.Mesh(
          new THREE.BoxGeometry(1.15, 1.15, 1.15),
          by === 4 ? glowstoneMat : oakMat
        );
        block.position.set(px, 0.58 + by * 1.15, 0);
        block.castShadow = true;
        arch.add(block);
      }
    }
    for (let bx = -3; bx <= 3; bx += 1) {
      const topBlock = new THREE.Mesh(
        new THREE.BoxGeometry(1.15, 1.15, 1.15),
        bx === 0 ? glowstoneMat : leafMat
      );
      topBlock.position.set(bx * 1.15, 6.3, 0);
      topBlock.castShadow = true;
      arch.add(topBlock);
      const snowCap = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.25, 1.18), snowBlockMat);
      snowCap.position.set(bx * 1.15, 7.0, 0);
      arch.add(snowCap);
    }

    const signTex = createSignTexture(
      "MINECRAFT PARK",
      "Snowball Fight Arena!",
      "#4ade80"
    );
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 2.3),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: signTex, side: THREE.DoubleSide })
    );
    sign.position.set(0, 8.6, 0);
    arch.add(sign);
    this.addGlowHalo(arch, 0x4ade80, 6.0, 0, 7.5, 0, 0.45);
    park.add(arch);

    // 4 Blocky Voxel Minecraft Trees surrounding the park!
    const treeCoords: [number, number][] = [
      [-18, 1.8],
      [-31, 2.2],
      [-18, 18.5],
      [-31, 18.0]
    ];
    for (const [tx, tz] of treeCoords) {
      const vTree = new THREE.Group();
      for (let y = 0; y < 4; y += 1) {
        const log = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.0, 1.0), oakMat);
        log.position.y = 0.5 + y;
        log.castShadow = true;
        vTree.add(log);
      }
      const lowerLeaves = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.6, 3.4), leafMat);
      lowerLeaves.position.y = 4.5;
      lowerLeaves.castShadow = true;
      vTree.add(lowerLeaves);
      const upperLeaves = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.3, 2.2), leafMat);
      upperLeaves.position.y = 5.95;
      upperLeaves.castShadow = true;
      vTree.add(upperLeaves);
      const topSnow = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.28, 2.26), snowBlockMat);
      topSnow.position.y = 6.74;
      vTree.add(topSnow);
      vTree.position.set(tx, 0, tz);
      park.add(vTree);
    }

    // Mini Blocky Voxel Snow Fort & Giant Christmas Gift Cube on the west side (-32, 10)
    const fort = new THREE.Group();
    fort.position.set(-32.0, 0, 10.0);
    const fortWall = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.6, 6.2), snowBlockMat);
    fortWall.position.y = 1.3;
    fortWall.castShadow = true;
    fort.add(fortWall);
    for (const fz of [-2.4, 0, 2.4]) {
      const batt = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.9, 1.2), snowBlockMat);
      batt.position.set(0, 3.0, fz);
      fort.add(batt);
    }
    const bigGift = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.0, 2.0), tntGiftRed);
    bigGift.position.set(0, 3.8, 0);
    bigGift.castShadow = true;
    const rib1 = new THREE.Mesh(new THREE.BoxGeometry(2.08, 2.08, 0.36), goldMat);
    const rib2 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 2.08, 2.08), goldMat);
    bigGift.add(rib1, rib2);
    fort.add(bigGift);
    park.add(fort);

    // 1. Cozy Pixel Crafting Table & Glowing Jack-o'-Lantern beside the Snow Fort
    const plankTex = createPixelWoodPlankTexture();
    const craftMat = new THREE.MeshStandardMaterial({
      color: plankTex ? 0xffffff : 0x9c6f44,
      map: plankTex,
      roughness: 0.8
    });
    const craftTable = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 1.1), craftMat);
    craftTable.position.set(-30.5, 0.58, 14.5);
    craftTable.castShadow = true;
    park.add(craftTable);

    const jackMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      emissive: 0xffa01a,
      emissiveIntensity: 1.1,
      roughness: 0.45
    });
    const jackOLantern = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.95, 0.95), jackMat);
    jackOLantern.position.set(-30.5, 1.6, 14.5);
    park.add(jackOLantern);
    this.addGlowHalo(park, 0xffb74d, 2.4, -30.5, 1.6, 14.5, 0.45);
    this.minecraftDetailCount += 1;

    // 2. Giant Stepped Pixel Voxel Christmas Tree with glowing cubic ornaments & pixel star!
    const vXmas = new THREE.Group();
    vXmas.position.set(-30.5, 0, 4.2);
    for (let ty = 0; ty < 2; ty += 1) {
      const log = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 1.1), oakMat);
      log.position.y = 0.55 + ty * 1.1;
      log.castShadow = true;
      vXmas.add(log);
    }
    const vTreeTiers: [number, number][] = [
      [2.6, 4.4],
      [3.7, 3.4],
      [4.8, 2.4],
      [5.9, 1.4]
    ];
    const ornColors = [0xff4b5c, 0xffd76a, 0x38bdf8, 0xf472b6];
    for (let ti = 0; ti < vTreeTiers.length; ti += 1) {
      const [ty, w] = vTreeTiers[ti];
      const tier = new THREE.Mesh(new THREE.BoxGeometry(w, 1.05, w), leafMat);
      tier.position.y = ty;
      tier.castShadow = true;
      vXmas.add(tier);
      const frosting = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.18, w + 0.08), snowBlockMat);
      frosting.position.y = ty + 0.56;
      vXmas.add(frosting);

      // 4 cubic glowing pixel ornaments on each tier's faces
      const half = w * 0.5 + 0.06;
      const ornSpecs: [number, number][] = [
        [half, 0],
        [-half, 0],
        [0, half],
        [0, -half]
      ];
      for (let oi = 0; oi < ornSpecs.length; oi += 1) {
        const [ox, oz] = ornSpecs[oi];
        const col = ornColors[(ti + oi) % ornColors.length];
        const cubeOrn = new THREE.Mesh(
          new THREE.BoxGeometry(0.32, 0.32, 0.32),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.3 })
        );
        cubeOrn.position.set(ox, ty, oz);
        vXmas.add(cubeOrn);
      }
    }
    // Glowing golden pixel star topper
    const pixelStar = new THREE.Mesh(
      new THREE.BoxGeometry(0.85, 0.85, 0.85),
      new THREE.MeshStandardMaterial({
        color: 0xffe478,
        emissive: 0xffbf24,
        emissiveIntensity: 1.6
      })
    );
    pixelStar.position.y = 7.05;
    pixelStar.rotation.y = Math.PI / 4;
    vXmas.add(pixelStar);
    this.addGlowHalo(vXmas, 0xffe066, 3.6, 0, 7.05, 0, 0.65);
    park.add(vXmas);
    this.minecraftDetailCount += 1;

    // 3. Glowing Pixel Ore Outcrops (Diamond, Emerald, Gold & Redstone Ore blocks!)
    const oreSpecs: [number, number, string, string, number][] = [
      [-19.5, 4.2, "#22d3ee", "#a5f3fc", 0x06b6d4],
      [-28.5, 16.5, "#22c55e", "#bbf7d0", 0x16a34a],
      [-20.0, 16.4, "#facc15", "#fef08a", 0xca8a04],
      [-27.5, 3.4, "#ef4444", "#fca5a5", 0xdc2626]
    ];
    for (const [ox, oz, oreHex, sparkleHex, glowHex] of oreSpecs) {
      const oreTex = createPixelOreTexture(oreHex, sparkleHex);
      const oreMat = new THREE.MeshStandardMaterial({
        color: oreTex ? 0xffffff : glowHex,
        map: oreTex,
        emissive: glowHex,
        emissiveIntensity: 0.42,
        roughness: 0.55
      });
      const mainBlock = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.15, 1.15), oreMat);
      mainBlock.position.set(ox, 0.62, oz);
      mainBlock.castShadow = true;
      const sideBlock = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.82, 0.82), oreMat);
      sideBlock.position.set(ox + 0.85, 0.46, oz + 0.28);
      sideBlock.castShadow = true;
      park.add(mainBlock, sideBlock);
      this.addGlowHalo(park, glowHex, 2.1, ox, 0.9, oz, 0.34);
      this.minecraftDetailCount += 1;
    }

    // 4. 8 Flickering Pixel Minecraft Torches illuminating the arch, fort & walkways!
    const torchStickMat = new THREE.MeshStandardMaterial({ color: 0x6b4226, roughness: 0.88 });
    const torchFlameMat = new THREE.MeshStandardMaterial({
      color: 0xffe066,
      emissive: 0xff8c1a,
      emissiveIntensity: 1.9,
      roughness: 0.2
    });
    const torchCoords: [number, number, number][] = [
      [-15.7, 3.2, 6.0],
      [-15.7, 3.2, 14.0],
      [-30.6, 2.7, 7.2],
      [-30.6, 2.7, 12.8],
      [-21.5, 1.4, 2.2],
      [-26.5, 1.4, 2.2],
      [-21.5, 1.4, 17.8],
      [-26.5, 1.4, 17.8]
    ];
    for (const [tx, ty, tz] of torchCoords) {
      const torch = new THREE.Group();
      torch.position.set(tx, ty, tz);
      const stick = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.85, 0.18), torchStickMat);
      const flame = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.26, 0.24), torchFlameMat);
      flame.position.y = 0.54;
      torch.add(stick, flame);
      this.addGlowHalo(torch, 0xffae34, 1.9, 0, 0.56, 0, 0.58);
      park.add(torch);
      this.minecraftTorchFlames.push(flame);
      this.minecraftDetailCount += 1;
    }

    const parkGlow = new THREE.PointLight(0x4ade80, 18, 30);
    parkGlow.position.set(-22, 6.5, 10);
    park.add(parkGlow);

    // Unlockable 3D Golden Diamond Block Trophy for winning the 30s Snowball Challenge!
    const trophy = new THREE.Group();
    trophy.position.set(-24, 1.6, 10);
    const diamondBlock = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 1.35, 1.35),
      new THREE.MeshStandardMaterial({
        color: 0x38e8ff,
        emissive: 0x0ea5e9,
        emissiveIntensity: 1.1,
        metalness: 0.45,
        roughness: 0.18
      })
    );
    const goldFrame = new THREE.Mesh(
      new THREE.BoxGeometry(1.48, 0.22, 1.48),
      goldMat
    );
    goldFrame.position.y = -0.78;
    const goldCrown = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), goldMat);
    goldCrown.position.y = 1.1;
    trophy.add(diamondBlock, goldFrame, goldCrown);
    this.addGlowHalo(trophy, 0xffe066, 4.4, 0, 0.2, 0, 0.78);
    trophy.visible = false;
    park.add(trophy);
    this.mcTrophyGroup = trophy;

    this.scene.add(park);
  }

  private buildSeattleSonicSection(): void {
    const seattle = new THREE.Group();

    const whiteSteel = new THREE.MeshStandardMaterial({ color: 0xf4f8ff, roughness: 0.35, metalness: 0.3 });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.75,
      roughness: 0.15,
      metalness: 0.45
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xffd76a,
      emissive: 0xd99a00,
      emissiveIntensity: 0.85,
      metalness: 0.65,
      roughness: 0.22
    });
    const cityMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.5, metalness: 0.25 });
    const winTex = createWindowPaneTexture();
    const winMat = new THREE.MeshBasicMaterial({ map: winTex });
    this.windows.push(winMat);

    // Snowy Seattle Plaza cobblestone-and-speed-track circular pad around (0, 46)
    const pad = new THREE.Mesh(
      new THREE.CylinderGeometry(14.5, 15.2, 0.24, 32),
      new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.82 })
    );
    pad.position.set(0, 0.08, 46);
    pad.receiveShadow = true;
    seattle.add(pad);

    // Sonic Blue Speed Track Ring painted around the Space Needle
    const speedRing = new THREE.Mesh(
      new THREE.RingGeometry(8.2, 10.6, 36),
      new THREE.MeshBasicMaterial({ color: 0x2563eb, side: THREE.DoubleSide })
    );
    speedRing.rotation.x = -Math.PI / 2;
    speedRing.position.set(0, 0.22, 46);
    seattle.add(speedRing);

    // Iconic Giant 3D Golden Sonic Ring Entrance Arch at (0, 34.5)
    const archGroup = new THREE.Group();
    archGroup.position.set(0, 0, 34.5);
    const bigRing = new THREE.Mesh(new THREE.TorusGeometry(4.4, 0.42, 12, 32), goldMat);
    bigRing.position.y = 4.5;
    bigRing.castShadow = true;
    archGroup.add(bigRing);
    this.addGlowHalo(archGroup, 0xffd76a, 8.5, 0, 4.5, 0, 0.45);

    const signTex = createSignTexture(
      "SEATTLE - SONIC PLAZA",
      "Space Needle & Golden Speed Rings!",
      "#38bdf8"
    );
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(7.8, 2.3),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: signTex, side: THREE.DoubleSide })
    );
    sign.position.set(0, 9.8, 0);
    archGroup.add(sign);
    seattle.add(archGroup);

    // Iconic Sculpted 3D SEATTLE SPACE NEEDLE towering 29m tall at (0, 50.5)!
    const needle = new THREE.Group();
    needle.position.set(0, 0, 50.5);

    // Central core elevator shaft
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.2, 20.5, 12), whiteSteel);
    core.position.y = 10.25;
    core.castShadow = true;
    needle.add(core);

    // Moving glowing glass elevator car sliding up & down the Space Needle!
    const elevator = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 1.3, 0.9),
      new THREE.MeshStandardMaterial({ color: 0xffe066, emissive: 0xffb700, emissiveIntensity: 1.5 })
    );
    elevator.position.set(0, 11.5, -1.25);
    needle.add(elevator);
    this.spaceNeedleElevator = elevator;

    // 3 iconic curved hourglass tripod Space Needle legs via TubeGeometry!
    for (let i = 0; i < 3; i += 1) {
      const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const legCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(ca * 3.8, 0.0, sa * 3.8),
        new THREE.Vector3(ca * 2.1, 6.2, sa * 2.1),
        new THREE.Vector3(ca * 1.25, 13.4, sa * 1.25),
        new THREE.Vector3(ca * 2.45, 19.8, sa * 2.45)
      ]);
      const leg = new THREE.Mesh(new THREE.TubeGeometry(legCurve, 20, 0.34, 8, false), whiteSteel);
      leg.castShadow = true;
      needle.add(leg);
    }

    // Smooth sculpted Observation Saucer Hull via LatheGeometry + Glowing Cyan Glass Deck
    const saucerProfile = [
      new THREE.Vector2(1.4, 19.4),
      new THREE.Vector2(3.6, 20.1),
      new THREE.Vector2(5.75, 21.05),
      new THREE.Vector2(5.9, 21.35),
      new THREE.Vector2(5.55, 21.35)
    ];
    const saucerBot = new THREE.Mesh(new THREE.LatheGeometry(saucerProfile, 28), whiteSteel);
    saucerBot.castShadow = true;
    needle.add(saucerBot);

    const glassDeck = new THREE.Mesh(new THREE.CylinderGeometry(5.85, 5.65, 1.45, 28), glassMat);
    glassDeck.position.y = 22.05;
    needle.add(glassDeck);

    const roofProfile = [
      new THREE.Vector2(6.15, 22.7),
      new THREE.Vector2(5.5, 23.35),
      new THREE.Vector2(3.1, 23.85),
      new THREE.Vector2(1.3, 24.05),
      new THREE.Vector2(0.36, 24.15)
    ];
    const saucerRoof = new THREE.Mesh(new THREE.LatheGeometry(roofProfile, 28), whiteSteel);
    needle.add(saucerRoof);

    // Festive red/gold/cyan rim lights circling the Space Needle observation deck!
    const rimPalette = [0xff4b5c, 0xffd76a, 0x38bdf8, 0x4ade80];
    for (let i = 0; i < 16; i += 1) {
      const a = (i / 16) * Math.PI * 2;
      const col = rimPalette[i % rimPalette.length];
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.26, 8, 6),
        new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.5 })
      );
      bulb.position.set(Math.cos(a) * 6.0, 22.5, Math.sin(a) * 6.0);
      needle.add(bulb);
    }

    // Tall Needle Spire + Holiday Beacon Star at the peak (29m high!)
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.35, 5.5, 8), whiteSteel);
    spire.position.y = 26.2;
    needle.add(spire);
    this.addGlowHalo(needle, 0x38bdf8, 7.5, 0, 29.0, 0, 0.85);
    const needleLight = new THREE.PointLight(0x38bdf8, 24, 42);
    needleLight.position.set(0, 22, -6);
    needle.add(needleLight);

    seattle.add(needle);
    this.hasSpaceNeedle = true;

    // 4 Snowy Illuminated Seattle Emerald City Skyline Towers behind the Space Needle
    const towerSpecs: [number, number, number, number][] = [
      [-13.5, 55.5, 4.2, 13.5],
      [-7.5, 58.0, 4.0, 17.0],
      [7.5, 58.0, 4.0, 16.0],
      [13.5, 55.5, 4.2, 12.5]
    ];
    for (const [tx, tz, tw, th] of towerSpecs) {
      const tower = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(tw, th, tw), cityMat);
      body.position.y = th / 2;
      body.castShadow = true;
      tower.add(body);
      const snowTop = new THREE.Mesh(
        new THREE.BoxGeometry(tw + 0.16, 0.45, tw + 0.16),
        whiteSteel
      );
      snowTop.position.y = th + 0.2;
      tower.add(snowTop);
      for (let wy = 3; wy < th - 1.5; wy += 3.2) {
        const win = new THREE.Mesh(new THREE.PlaneGeometry(tw * 0.65, 1.5), winMat);
        win.position.set(0, wy, -tw / 2 - 0.05);
        win.rotation.y = Math.PI;
        tower.add(win);
      }
      tower.position.set(tx, 0, tz);
      seattle.add(tower);
    }

    const plazaGlow = new THREE.PointLight(0x38bdf8, 18, 32);
    plazaGlow.position.set(0, 7.0, 42.0);
    seattle.add(plazaGlow);

    // Rotating Illuminated 3D SEATTLE GREAT WHEEL on the waterfront skyline!
    const wheelBase = new THREE.Group();
    wheelBase.position.set(-16.5, 0, 58.0);
    wheelBase.rotation.y = 0.25;

    for (const sx of [-1.4, 1.4]) {
      const strutA = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 12.2, 8), whiteSteel);
      strutA.position.set(sx, 5.6, -1.6);
      strutA.rotation.x = 0.16;
      const strutB = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 12.2, 8), whiteSteel);
      strutB.position.set(sx, 5.6, 1.6);
      strutB.rotation.x = -0.16;
      wheelBase.add(strutA, strutB);
    }

    const wheelSpin = new THREE.Group();
    wheelSpin.position.set(0, 11.4, 0);
    const outerRim = new THREE.Mesh(
      new THREE.TorusGeometry(7.6, 0.24, 10, 36),
      new THREE.MeshStandardMaterial({
        color: 0xe0f2fe,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.9
      })
    );
    const innerRim = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.14, 8, 24), goldMat);
    wheelSpin.add(outerRim, innerRim);

    const gondolaPalette = [0xff4b5c, 0xffd76a, 0x38bdf8, 0x4ade80, 0xf472b6, 0xa855f7];
    for (let i = 0; i < 12; i += 1) {
      const a = (i / 12) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 7.6, 6), whiteSteel);
      spoke.position.set(Math.cos(a) * 3.8, Math.sin(a) * 3.8, 0);
      spoke.rotation.z = a - Math.PI / 2;
      wheelSpin.add(spoke);

      const podPivot = new THREE.Group();
      podPivot.position.set(Math.cos(a) * 7.6, Math.sin(a) * 7.6, 0);
      const pod = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 1.1, 1.0),
        new THREE.MeshStandardMaterial({
          color: gondolaPalette[i % gondolaPalette.length],
          emissive: gondolaPalette[i % gondolaPalette.length],
          emissiveIntensity: 0.7
        })
      );
      pod.position.y = -0.55;
      podPivot.add(pod);
      wheelSpin.add(podPivot);
      this.seattleGondolas.push(podPivot);
    }
    this.addGlowHalo(wheelSpin, 0x38bdf8, 12.0, 0, 0, 0, 0.32);
    wheelBase.add(wheelSpin);
    this.seattleGreatWheel = wheelSpin;
    this.hasSeattleGreatWheel = true;
    seattle.add(wheelBase);

    this.scene.add(seattle);
  }

  private buildFosterCitySection(): void {
    const fc = new THREE.Group();
    fc.position.set(FOSTER_CITY_X, 0, FOSTER_CITY_Z);

    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5a4,
      emissive: 0x0d5d73,
      emissiveIntensity: 0.42,
      roughness: 0.06,
      metalness: 0.52
    });
    const promenadeMat = new THREE.MeshStandardMaterial({ color: 0xe2d5be, roughness: 0.8 });
    const whiteSteel = new THREE.MeshStandardMaterial({ color: 0xf8fbff, roughness: 0.32, metalness: 0.28 });
    const deckWood = new THREE.MeshStandardMaterial({ color: 0x9c6638, roughness: 0.78 });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xffd76a,
      emissive: 0xd99a00,
      emissiveIntensity: 0.75,
      metalness: 0.65,
      roughness: 0.22
    });
    const lampGlow = new THREE.MeshStandardMaterial({
      color: 0xfff5cc,
      emissive: 0xffc857,
      emissiveIntensity: 1.7
    });

    // 1. Famous Foster City Lagoon (sparkling sapphire-aqua California lake!)
    const lagoon = new THREE.Mesh(
      new THREE.CylinderGeometry(FOSTER_LAGOON_RADIUS, FOSTER_LAGOON_RADIUS + 0.45, 0.16, 44),
      waterMat
    );
    lagoon.position.y = 0.06;
    lagoon.receiveShadow = true;
    fc.add(lagoon);

    // Scenic paved waterfront promenade ring around the lagoon
    const promenade = new THREE.Mesh(
      new THREE.TorusGeometry(FOSTER_LAGOON_RADIUS + 0.45, 0.52, 8, 44),
      promenadeMat
    );
    promenade.rotation.x = Math.PI / 2;
    promenade.position.y = 0.14;
    fc.add(promenade);

    // Shimmering water-light reflection ring in center of the lagoon
    const rippleRing = new THREE.Mesh(
      new THREE.RingGeometry(4.8, 5.2, 32),
      new THREE.MeshBasicMaterial({
        color: 0x99f6e4,
        transparent: true,
        opacity: 0.32,
        side: THREE.DoubleSide
      })
    );
    rippleRing.rotation.x = -Math.PI / 2;
    rippleRing.position.y = 0.16;
    fc.add(rippleRing);
    this.hasFosterCityLagoon = true;

    // 2. Iconic Walkable Foster City Arched Lagoon Bridge spanning East-West across the lake!
    const segs = 16;
    const deckW = FOSTER_BRIDGE_HALF_WIDTH * 2;
    for (let i = 0; i < segs; i += 1) {
      const t0 = i / segs;
      const t1 = (i + 1) / segs;
      const x0 = -FOSTER_BRIDGE_HALF_LEN + t0 * FOSTER_BRIDGE_HALF_LEN * 2;
      const x1 = -FOSTER_BRIDGE_HALF_LEN + t1 * FOSTER_BRIDGE_HALF_LEN * 2;
      const y0 = Math.max(0, Math.cos((Math.abs(x0) / FOSTER_BRIDGE_HALF_LEN) * (Math.PI / 2)) * 2.15);
      const y1 = Math.max(0, Math.cos((Math.abs(x1) / FOSTER_BRIDGE_HALF_LEN) * (Math.PI / 2)) * 2.15);
      const dx = x1 - x0;
      const dy = y1 - y0;
      const len = Math.hypot(dx, dy) + 0.08;
      const plank = new THREE.Mesh(new THREE.BoxGeometry(len, 0.24, deckW), deckWood);
      plank.position.set((x0 + x1) * 0.5, (y0 + y1) * 0.5, 0);
      plank.rotation.z = Math.atan2(dy, dx);
      plank.castShadow = true;
      plank.receiveShadow = true;
      fc.add(plank);
    }

    // Twin graceful parabolic white steel bridge arches + vertical suspender cables + handrails!
    for (const sideZ of [-FOSTER_BRIDGE_HALF_WIDTH, FOSTER_BRIDGE_HALF_WIDTH]) {
      const archCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-FOSTER_BRIDGE_HALF_LEN, 0.2, sideZ),
        new THREE.Vector3(-FOSTER_BRIDGE_HALF_LEN * 0.5, 4.5, sideZ),
        new THREE.Vector3(0, 6.2, sideZ),
        new THREE.Vector3(FOSTER_BRIDGE_HALF_LEN * 0.5, 4.5, sideZ),
        new THREE.Vector3(FOSTER_BRIDGE_HALF_LEN, 0.2, sideZ)
      ]);
      const arch = new THREE.Mesh(new THREE.TubeGeometry(archCurve, 28, 0.24, 10, false), whiteSteel);
      arch.castShadow = true;
      fc.add(arch);

      const railCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-FOSTER_BRIDGE_HALF_LEN, 0.95, sideZ),
        new THREE.Vector3(-FOSTER_BRIDGE_HALF_LEN * 0.5, 2.5, sideZ),
        new THREE.Vector3(0, 3.15, sideZ),
        new THREE.Vector3(FOSTER_BRIDGE_HALF_LEN * 0.5, 2.5, sideZ),
        new THREE.Vector3(FOSTER_BRIDGE_HALF_LEN, 0.95, sideZ)
      ]);
      fc.add(new THREE.Mesh(new THREE.TubeGeometry(railCurve, 24, 0.08, 6, false), whiteSteel));

      // Vertical suspension cables linking the high white arch down to the curved bridge deck
      for (let c = 1; c <= 7; c += 1) {
        const u = c / 8;
        const topPt = archCurve.getPoint(u);
        const deckY = Math.max(
          0.1,
          Math.cos((Math.abs(topPt.x) / FOSTER_BRIDGE_HALF_LEN) * (Math.PI / 2)) * 2.15
        );
        const cableH = Math.max(0.2, topPt.y - deckY);
        const cable = new THREE.Mesh(
          new THREE.CylinderGeometry(0.035, 0.035, cableH, 6),
          whiteSteel
        );
        cable.position.set(topPt.x, deckY + cableH * 0.5, sideZ);
        fc.add(cable);
      }

      // Glowing golden waterfront bridge lanterns at the approach piers
      for (const lx of [-FOSTER_BRIDGE_HALF_LEN + 0.4, FOSTER_BRIDGE_HALF_LEN - 0.4]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.4, 8), whiteSteel);
        post.position.set(lx, 1.3, sideZ);
        const orb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), lampGlow);
        orb.position.set(lx, 2.6, sideZ);
        fc.add(post, orb);
        this.addGlowHalo(fc, 0xffd27d, 2.6, lx, 2.6, sideZ, 0.52);
      }
    }

    // Golden Harbor Bell hanging overhead at the arch crest!
    const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, deckW + 0.5), whiteSteel);
    crossBeam.position.set(0, 6.05, 0);
    fc.add(crossBeam);
    const bridgeBellPts = [
      new THREE.Vector2(0.06, 0.45),
      new THREE.Vector2(0.22, 0.38),
      new THREE.Vector2(0.36, 0.0),
      new THREE.Vector2(0.55, -0.42),
      new THREE.Vector2(0.48, -0.45)
    ];
    const bridgeBell = new THREE.Mesh(new THREE.LatheGeometry(bridgeBellPts, 16), goldMat);
    bridgeBell.position.set(0, 5.45, 0);
    fc.add(bridgeBell);
    this.addGlowHalo(fc, 0xffd76a, 3.2, 0, 5.4, 0, 0.6);
    this.hasFosterCityBridge = true;

    // 3. San Mateo-Hayward Bay Bridge Vista rising along the eastern bay skyline!
    const baySpanCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(17.5, 2.2, -16.5),
      new THREE.Vector3(18.5, 6.2, -5.5),
      new THREE.Vector3(18.5, 7.0, 0),
      new THREE.Vector3(18.5, 6.2, 5.5),
      new THREE.Vector3(17.5, 2.2, 16.5)
    ]);
    const baySpan = new THREE.Mesh(new THREE.TubeGeometry(baySpanCurve, 28, 0.55, 8, false), whiteSteel);
    fc.add(baySpan);
    for (const pz of [-9.5, -3.2, 3.2, 9.5]) {
      const pier = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.62, 6.5, 8), whiteSteel);
      pier.position.set(18.2, 3.2, pz);
      fc.add(pier);
      this.addGlowHalo(fc, 0xffd76a, 3.0, 18.2, 7.2, pz, 0.55);
    }

    // 4. Four Holiday-Lit California Palm Trees along the Foster City Lagoon Promenade!
    const palmTrunkMat = new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.88 });
    const palmLeafMat = new THREE.MeshStandardMaterial({ color: 0x228b44, roughness: 0.72 });
    const palmCoords: [number, number][] = [
      [-11.2, -9.8],
      [-11.2, 9.8],
      [11.2, -9.8],
      [11.2, 9.8]
    ];
    for (const [px, pz] of palmCoords) {
      const palm = new THREE.Group();
      palm.position.set(px, 0.1, pz);
      const leanX = px < 0 ? 0.65 : -0.65;
      const trunkCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(leanX * 0.4, 2.4, 0.2),
        new THREE.Vector3(leanX, 5.1, -0.15)
      ]);
      const trunk = new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 10, 0.22, 8, false), palmTrunkMat);
      trunk.castShadow = true;
      palm.add(trunk);

      // Sweeping green California palm fronds!
      for (let f = 0; f < 6; f += 1) {
        const fa = (f / 6) * Math.PI * 2;
        const frondCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(leanX, 5.1, -0.15),
          new THREE.Vector3(leanX + Math.cos(fa) * 1.4, 5.5, -0.15 + Math.sin(fa) * 1.4),
          new THREE.Vector3(leanX + Math.cos(fa) * 2.5, 4.4, -0.15 + Math.sin(fa) * 2.5)
        ]);
        const frond = new THREE.Mesh(new THREE.TubeGeometry(frondCurve, 8, 0.12, 5, false), palmLeafMat);
        palm.add(frond);
      }
      // Twinkling warm golden Christmas lights wrapped around the palm crown!
      this.addGlowHalo(palm, 0xffe066, 3.2, leanX, 5.1, -0.15, 0.55);
      fc.add(palm);
    }

    // 5. Three Glowing Christmas Sailboats cruising gently on the Foster City Lagoon!
    const sailColors = [0xff4b5c, 0xffd76a, 0x38bdf8];
    const boatSpecs: [number, number, number][] = [
      [7.8, 0.34, 0.4],
      [9.4, -0.26, 2.5],
      [6.4, 0.42, 4.4]
    ];
    for (let i = 0; i < boatSpecs.length; i += 1) {
      const [br, bspd, bph] = boatSpecs[i];
      const boat = new THREE.Group();
      const hull = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.36, 1.85), whiteSteel);
      hull.position.y = 0.28;
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 2.0, 6), goldMat);
      mast.position.y = 1.3;
      const sail = new THREE.Mesh(
        new THREE.ConeGeometry(0.75, 1.65, 3),
        new THREE.MeshStandardMaterial({
          color: sailColors[i],
          emissive: sailColors[i],
          emissiveIntensity: 0.42,
          roughness: 0.45
        })
      );
      sail.position.set(0, 1.32, 0.1);
      boat.add(hull, mast, sail);
      this.addGlowHalo(boat, sailColors[i], 2.0, 0, 1.8, 0, 0.45);
      fc.add(boat);
      this.fosterCityBoats.push({ group: boat, radius: br, speed: bspd, phase: bph });
    }

    // Welcome Landmark Sign at West Bridge Approach facing Snowflake Plaza!
    const signTex = createSignTexture(
      "FOSTER CITY, CA",
      "Famous Lagoon Lake & Arched Bridge!",
      "#2dd4bf"
    );
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(6.6, 1.95),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: signTex, side: THREE.DoubleSide })
    );
    sign.position.set(-FOSTER_BRIDGE_HALF_LEN - 0.8, 4.6, 0);
    sign.rotation.y = -Math.PI / 2;
    fc.add(sign);

    const lagoonLight = new THREE.PointLight(0x2dd4bf, 20, 36);
    lagoonLight.position.set(0, 8.5, 0);
    fc.add(lagoonLight);

    // 6. Wooden Foster City Sailboat Dock Pier & Rideable Player Sailboat!
    const dock = new THREE.Group();
    dock.position.set(FOSTER_DOCK_X - FOSTER_CITY_X, 0.18, FOSTER_DOCK_Z - FOSTER_CITY_Z);
    dock.rotation.y = Math.PI * 0.25;
    const dockDeck = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.22, 4.4), deckWood);
    dockDeck.castShadow = true;
    dock.add(dockDeck);
    for (const [px, pz] of [
      [-1.1, -1.8],
      [1.1, -1.8],
      [-1.1, 1.8],
      [1.1, 1.8]
    ]) {
      const piling = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 1.2, 8), deckWood);
      piling.position.set(px, 0.3, pz);
      dock.add(piling);
    }
    const dockSignTex = createSignTexture("BOAT DOCK", "Press E to Sail!", "#2dd4bf");
    const dockSign = new THREE.Mesh(
      new THREE.PlaneGeometry(2.8, 1.0),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: dockSignTex, side: THREE.DoubleSide })
    );
    dockSign.position.set(0, 1.7, -1.8);
    dock.add(dockSign);
    fc.add(dock);

    const playerBoat = new THREE.Group();
    const pHull = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.48, 2.9), whiteSteel);
    pHull.position.y = 0.26;
    const pStripe = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.14, 2.95),
      new THREE.MeshStandardMaterial({ color: 0x0ea5a4, roughness: 0.4 })
    );
    pStripe.position.y = 0.34;
    const pMast = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 2.6, 8), goldMat);
    pMast.position.set(0, 1.65, 0.65);
    const pSail = new THREE.Mesh(
      new THREE.ConeGeometry(0.95, 2.1, 3),
      new THREE.MeshStandardMaterial({ color: 0xffd76a, emissive: 0xd99a00, emissiveIntensity: 0.45 })
    );
    pSail.position.set(0, 1.68, 0.78);
    playerBoat.add(pHull, pStripe, pMast, pSail);
    this.addGlowHalo(playerBoat, 0x2dd4bf, 3.0, 0, 1.6, 0.6, 0.48);
    this.scene.add(playerBoat);
    this.fosterPlayerBoat = playerBoat;

    // 7. Leo J. Ryan Park Holiday Picnic Lawn, White Gazebo & 3 Waddling Canada Geese!
    const park = new THREE.Group();
    park.position.set(FOSTER_PARK_X - FOSTER_CITY_X, 0, FOSTER_PARK_Z - FOSTER_CITY_Z);
    const lawn = new THREE.Mesh(
      new THREE.CylinderGeometry(5.6, 5.9, 0.12, 24),
      new THREE.MeshStandardMaterial({ color: 0x2f8f46, roughness: 0.85 })
    );
    lawn.position.y = 0.06;
    lawn.receiveShadow = true;
    park.add(lawn);

    // Classic White Lakeside Gazebo Pavilion
    const gazebo = new THREE.Group();
    gazebo.position.set(-2.2, 0.12, -1.8);
    const gazFloor = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.5, 0.24, 8), deckWood);
    gazFloor.position.y = 0.12;
    gazebo.add(gazFloor);
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 2.7, 6), whiteSteel);
      col.position.set(Math.cos(a) * 2.0, 1.5, Math.sin(a) * 2.0);
      gazebo.add(col);
    }
    const gazRoof = new THREE.Mesh(new THREE.ConeGeometry(2.85, 1.55, 8), whiteSteel);
    gazRoof.position.y = 3.55;
    gazRoof.castShadow = true;
    gazebo.add(gazRoof);
    this.addGlowHalo(gazebo, 0xffd27d, 3.4, 0, 2.8, 0, 0.55);
    park.add(gazebo);

    // Holiday Picnic Table with red cloth & cocoa mugs
    const table = new THREE.Group();
    table.position.set(2.4, 0.12, -1.4);
    const tableTop = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.14, 1.15),
      new THREE.MeshStandardMaterial({ color: 0xd92638, roughness: 0.6 })
    );
    tableTop.position.y = 0.85;
    const bench1 = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.12, 0.42), deckWood);
    bench1.position.set(0, 0.46, 0.9);
    const bench2 = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.12, 0.42), deckWood);
    bench2.position.set(0, 0.46, -0.9);
    table.add(tableTop, bench1, bench2);
    park.add(table);

    const parkSignTex = createSignTexture("LEO J. RYAN PARK", "Foster City Waterfront", "#4ade80");
    const parkSign = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 1.35),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: parkSignTex, side: THREE.DoubleSide })
    );
    parkSign.position.set(0, 3.0, 3.2);
    park.add(parkSign);
    fc.add(park);
    this.hasLeoRyanPark = true;

    // 3 Sculpted Waddling Foster City Canada Geese!
    const gooseBodyMat = new THREE.MeshStandardMaterial({ color: 0x8b7765, roughness: 0.78 });
    const gooseBlack = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.6 });
    const gooseWhite = new THREE.MeshStandardMaterial({ color: 0xf8fbff, roughness: 0.7 });
    const gooseBeak = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.5 });
    for (const [gx, gz, ph] of [
      [FOSTER_PARK_X - 1.2, FOSTER_PARK_Z + 1.6, 0.2],
      [FOSTER_PARK_X + 0.9, FOSTER_PARK_Z + 2.1, 1.9],
      [FOSTER_PARK_X + 2.2, FOSTER_PARK_Z + 0.8, 3.7]
    ]) {
      const goose = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.36, 6, 10), gooseBodyMat);
      body.rotation.x = Math.PI / 2;
      body.position.set(0, 0.42, 0);
      body.castShadow = true;
      const neckCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.5, 0.26),
        new THREE.Vector3(0, 0.86, 0.38),
        new THREE.Vector3(0, 1.12, 0.34)
      ]);
      const neck = new THREE.Mesh(new THREE.TubeGeometry(neckCurve, 8, 0.07, 6, false), gooseBlack);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), gooseBlack);
      head.position.set(0, 1.15, 0.36);
      const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.08, 0.09), gooseWhite);
      cheek.position.set(0, 1.12, 0.36);
      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.16, 6), gooseBeak);
      beak.rotation.x = Math.PI / 2;
      beak.position.set(0, 1.14, 0.5);
      goose.add(body, neck, head, cheek, beak);
      goose.position.set(gx, 0.08, gz);
      this.scene.add(goose);
      this.fosterCityGeese.push({ group: goose, baseX: gx, baseZ: gz, phase: ph });
    }

    // 8. Iconic Foster City SAFEWAY Store + Cozy Waterfront Townhouse Building!
    const safeway = new THREE.Group();
    safeway.position.set(12.8, 0, 14.5); // World (46.8, 0, -19.5) facing NW toward the Lagoon!
    safeway.rotation.y = -Math.PI * 0.72;

    const stuccoMat = new THREE.MeshStandardMaterial({ color: 0xf5ebd6, roughness: 0.78 });
    const safewayRed = new THREE.MeshStandardMaterial({
      color: 0xdc1e2e,
      emissive: 0x7a0d18,
      emissiveIntensity: 0.25,
      roughness: 0.4
    });
    const glassFrontMat = new THREE.MeshStandardMaterial({
      color: 0xdff6ff,
      emissive: 0xffd27d,
      emissiveIntensity: 0.75,
      roughness: 0.15
    });

    const storeBody = new THREE.Mesh(new THREE.BoxGeometry(10.2, 4.8, 6.2), stuccoMat);
    storeBody.position.y = 2.4;
    storeBody.castShadow = true;
    storeBody.receiveShadow = true;
    const redParapet = new THREE.Mesh(new THREE.BoxGeometry(10.6, 1.15, 6.5), safewayRed);
    redParapet.position.y = 5.35;
    const glassDoors = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.7, 0.2), glassFrontMat);
    glassDoors.position.set(0, 1.45, 3.12);
    const sideWinL = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.0, 0.18), glassFrontMat);
    sideWinL.position.set(-3.4, 1.8, 3.12);
    const sideWinR = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.0, 0.18), glassFrontMat);
    sideWinR.position.set(3.4, 1.8, 3.12);

    const safewaySignTex = createSignTexture("SAFEWAY", "Foster City Holiday Market", "#ff4b5c");
    const safewaySign = new THREE.Mesh(
      new THREE.PlaneGeometry(6.8, 1.75),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: safewaySignTex, side: THREE.DoubleSide })
    );
    safewaySign.position.set(0, 5.45, 3.36);

    // Cute 3D Safeway shopping carts parked by the entrance!
    const cartMetal = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.75, roughness: 0.25 });
    for (const cx of [-2.8, -1.9]) {
      const cart = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.55, 0.9), cartMetal);
      cart.position.set(cx, 0.48, 4.2);
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.08, 0.08), safewayRed);
      handle.position.set(cx, 0.84, 3.78);
      safeway.add(cart, handle);
    }

    safeway.add(storeBody, redParapet, glassDoors, sideWinL, sideWinR, safewaySign);
    this.addGlowHalo(safeway, 0xffd27d, 4.2, 0, 5.2, 3.8, 0.45);
    fc.add(safeway);

    // Adjacent cozy Foster City Waterfront Townhouse / Cafe Building
    const townhouse = new THREE.Group();
    townhouse.position.set(3.2, 0, 16.5);
    townhouse.rotation.y = Math.PI;
    const thBody = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 5.8, 4.6),
      new THREE.MeshStandardMaterial({ color: 0xd9e8f5, roughness: 0.74 })
    );
    thBody.position.y = 2.9;
    thBody.castShadow = true;
    const thRoof = new THREE.Mesh(new THREE.ConeGeometry(4.6, 2.2, 4), safewayRed);
    thRoof.position.y = 6.8;
    thRoof.rotation.y = Math.PI / 4;
    const winTex = createWindowPaneTexture();
    const winMat = new THREE.MeshBasicMaterial({ map: winTex });
    this.windows.push(winMat);
    for (const [wx, wy] of [
      [-1.4, 2.0],
      [1.4, 2.0],
      [-1.4, 4.2],
      [1.4, 4.2]
    ]) {
      const w = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.15), winMat);
      w.position.set(wx, wy, 2.34);
      townhouse.add(w);
    }
    townhouse.add(thBody, thRoof);
    fc.add(townhouse);
    this.hasSafewayStore = true;

    // 9. Foster City Soccer Playground (Turf Field, White Lines, 2 3D Goals & Kickable Soccer Ball!)
    const soccer = new THREE.Group();
    soccer.position.set(FOSTER_SOCCER_X - FOSTER_CITY_X, 0, FOSTER_SOCCER_Z - FOSTER_CITY_Z);

    const turf = new THREE.Mesh(
      new THREE.BoxGeometry(11.8, 0.14, 7.6),
      new THREE.MeshStandardMaterial({ color: 0x229944, roughness: 0.85 })
    );
    turf.position.y = 0.07;
    turf.receiveShadow = true;
    soccer.add(turf);

    // Crisp white painted soccer pitch lines (midfield line, center circle & touchlines)
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const midLine = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 7.2), lineMat);
    midLine.rotation.x = -Math.PI / 2;
    midLine.position.y = 0.16;
    const centerCircle = new THREE.Mesh(new THREE.RingGeometry(1.25, 1.4, 24), lineMat);
    centerCircle.rotation.x = -Math.PI / 2;
    centerCircle.position.y = 0.16;
    soccer.add(midLine, centerCircle);

    // Two 3D White Soccer Goals (West & East ends with translucent goal nets!)
    const netMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide
    });
    for (const side of [-1, 1]) {
      const gx = side * 5.65;
      const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.2, 8), whiteSteel);
      postL.position.set(gx, 1.15, -1.65);
      const postR = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.2, 8), whiteSteel);
      postR.position.set(gx, 1.15, 1.65);
      const crossbar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.4, 8), whiteSteel);
      crossbar.rotation.x = Math.PI / 2;
      crossbar.position.set(gx, 2.25, 0);
      const backNet = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 2.2), netMat);
      backNet.rotation.y = Math.PI / 2;
      backNet.position.set(gx + side * 0.85, 1.15, 0);
      const topNet = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 3.3), netMat);
      topNet.rotation.x = -Math.PI / 2;
      topNet.position.set(gx + side * 0.42, 2.22, 0);
      soccer.add(postL, postR, crossbar, backNet, topNet);
    }

    // Live 3D Electronic LED Soccer Scoreboard on the North Sideline!
    const sbGroup = new THREE.Group();
    sbGroup.position.set(0, 0, -4.35);
    const sbMetal = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.55, roughness: 0.35 });
    const sbGold = new THREE.MeshStandardMaterial({
      color: 0xffd76a,
      emissive: 0x9a6b00,
      emissiveIntensity: 0.35,
      metalness: 0.6,
      roughness: 0.25
    });
    for (const px of [-2.35, 2.35]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 2.8, 8), whiteSteel);
      post.position.set(px, 1.4, 0);
      post.castShadow = true;
      sbGroup.add(post);
    }
    const sbFrame = new THREE.Mesh(new THREE.BoxGeometry(6.4, 2.05, 0.34), sbMetal);
    sbFrame.position.set(0, 3.65, 0);
    sbFrame.castShadow = true;
    const sbTopTrim = new THREE.Mesh(new THREE.BoxGeometry(6.55, 0.14, 0.4), sbGold);
    sbTopTrim.position.set(0, 4.7, 0);
    sbGroup.add(sbFrame, sbTopTrim);

    if (typeof document !== "undefined") {
      const sbCanvas = document.createElement("canvas");
      sbCanvas.width = 512;
      sbCanvas.height = 160;
      const sbTex = new THREE.CanvasTexture(sbCanvas);
      sbTex.colorSpace = THREE.SRGBColorSpace;
      this.soccerScoreCanvas = sbCanvas;
      this.soccerScoreTex = sbTex;
      this.updateSoccerScoreboardTexture(0, 0, 0);
    }
    const sbScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(6.0, 1.75),
      new THREE.MeshBasicMaterial({
        color: this.soccerScoreTex ? 0xffffff : 0x0b1a3d,
        map: this.soccerScoreTex,
        side: THREE.DoubleSide
      })
    );
    sbScreen.position.set(0, 3.65, 0.19);
    sbGroup.add(sbScreen);
    soccer.add(sbGroup);
    this.addGlowHalo(soccer, 0x4ade80, 4.4, 0, 3.65, -4.15, 0.38);
    this.hasSoccerScoreboard = true;
    fc.add(soccer);

    // Sculpted 3D Black-and-White Kickable Soccer Ball!
    const ballGroup = new THREE.Group();
    const ballWhite = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 14, 12),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 })
    );
    ballWhite.castShadow = true;
    const patchMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.5 });
    for (const [px, py, pz] of [
      [0, 0.38, 0],
      [0, -0.38, 0],
      [0.36, 0.12, 0.14],
      [-0.36, 0.12, -0.14],
      [0.14, -0.12, -0.36],
      [-0.14, -0.12, 0.36]
    ]) {
      const patch = new THREE.Mesh(new THREE.SphereGeometry(0.14, 6, 6), patchMat);
      patch.position.set(px, py, pz);
      ballGroup.add(patch);
    }
    ballGroup.add(ballWhite);
    ballGroup.position.set(FOSTER_SOCCER_X, 0.52, FOSTER_SOCCER_Z);
    this.scene.add(ballGroup);
    this.fosterSoccerBall = ballGroup;
    this.hasSoccerPlayground = true;

    this.scene.add(fc);
  }

  private syncFosterCityBoats(sim: ChristmasFpsSimulation): void {
    const cheerMult = sim.fosterFireworksTimer > 0 ? 2.4 : 1.0;
    for (const b of this.fosterCityBoats) {
      const a = sim.elapsed * b.speed * cheerMult + b.phase;
      // Gently steer boats around the north and south lagoon basins clear of the bridge deck!
      const bx = Math.cos(a) * b.radius;
      const bz = Math.sin(a) * b.radius;
      b.group.position.set(bx, 0.14 + Math.sin(sim.elapsed * 3.0 + b.phase) * 0.08, bz);
      b.group.rotation.y = Math.atan2(-Math.sin(a) * b.speed, Math.cos(a) * b.speed);
    }

    // Sync rideable Foster City Holiday Sailboat (parked at dock or gliding under the arched bridge!)
    if (this.fosterPlayerBoat) {
      if (sim.phase === "boat_ride") {
        const sailR = 8.4;
        const a = sim.boatAngle;
        this.fosterPlayerBoat.position.set(
          FOSTER_CITY_X + Math.cos(a) * sailR,
          0.14 + Math.sin(sim.elapsed * 3.4) * 0.08,
          FOSTER_CITY_Z + Math.sin(a) * sailR
        );
        this.fosterPlayerBoat.rotation.y = Math.atan2(-Math.sin(a), Math.cos(a));
      } else {
        this.fosterPlayerBoat.position.set(
          FOSTER_DOCK_X + 2.4,
          0.14 + Math.sin(sim.elapsed * 2.5) * 0.06,
          FOSTER_DOCK_Z - 2.0
        );
        this.fosterPlayerBoat.rotation.y = Math.PI * 0.75;
      }
    }

    // Animate the 3 waddling Foster City Canada Geese!
    const honking = sim.geeseHonkTimer > 0;
    for (const g of this.fosterCityGeese) {
      const waddle = Math.sin(sim.elapsed * (honking ? 10 : 3.5) + g.phase);
      const hop = honking ? Math.abs(Math.sin(sim.elapsed * 9.5 + g.phase)) * 0.42 : 0;
      g.group.position.set(
        g.baseX + Math.sin(sim.elapsed * 0.6 + g.phase) * 1.2,
        0.08 + hop,
        g.baseZ + Math.cos(sim.elapsed * 0.55 + g.phase) * 1.0
      );
      g.group.rotation.z = waddle * 0.14;
      g.group.rotation.y = Math.atan2(sim.x - g.group.position.x, sim.z - g.group.position.z);
    }

    // Sync & roll the 3D Soccer Ball on Foster City Soccer Field + update live 3D LED Scoreboard!
    if (this.fosterSoccerBall) {
      this.fosterSoccerBall.position.set(sim.soccerBallX, 0.52, sim.soccerBallZ);
      const spd = Math.hypot(sim.soccerBallVx, sim.soccerBallVz);
      if (spd > 0.1) {
        this.fosterSoccerBall.rotation.x += sim.soccerBallVz * 0.08;
        this.fosterSoccerBall.rotation.z -= sim.soccerBallVx * 0.08;
      }
    }
    this.updateSoccerScoreboardTexture(
      sim.soccerMatchActive ? sim.soccerMatchJohnGoals : sim.soccerJohnGoals,
      sim.soccerMatchActive ? sim.soccerMatchLukeGoals : sim.soccerLukeGoals,
      sim.soccerGoalsScored,
      sim.soccerMatchActive ? Math.ceil(sim.soccerMatchTimer) : null,
      sim.soccerBestMatchGoals
    );
  }

  private updateSoccerScoreboardTexture(
    johnGoals: number,
    lukeGoals: number,
    totalGoals: number,
    matchSecLeft: number | null = null,
    bestMatch = 0
  ): void {
    const key = `${johnGoals}-${lukeGoals}-${totalGoals}-${matchSecLeft ?? "idle"}-${bestMatch}`;
    if (key === this.lastScoreboardKey) return;
    this.lastScoreboardKey = key;
    if (!this.soccerScoreCanvas || !this.soccerScoreTex) return;
    const ctx = this.soccerScoreCanvas.getContext("2d");
    if (!ctx) return;

    const w = this.soccerScoreCanvas.width;
    const h = this.soccerScoreCanvas.height;
    ctx.fillStyle = "#08142b";
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = matchSecLeft !== null ? "#ffd76a" : "#4ade80";
    ctx.lineWidth = 6;
    ctx.strokeRect(6, 6, w - 12, h - 12);

    ctx.fillStyle = "#ffd76a";
    ctx.font = "bold 24px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(
      matchSecLeft !== null
        ? `60s SOCCER MATCH - TIME LEFT: ${matchSecLeft}s`
        : "FOSTER CITY SOCCER - LIVE SCORE",
      w / 2,
      30
    );

    // Big bright LED score digits for John vs Luke!
    ctx.fillStyle = "#38bdf8";
    ctx.font = "bold 46px monospace";
    ctx.fillText(`JOHN ${johnGoals}`, w * 0.28, 86);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 36px sans-serif";
    ctx.fillText("-", w / 2, 86);

    ctx.fillStyle = "#ff6b6b";
    ctx.font = "bold 46px monospace";
    ctx.fillText(`LUKE ${lukeGoals}`, w * 0.72, 86);

    ctx.fillStyle = "#86efac";
    ctx.font = "bold 19px sans-serif";
    ctx.fillText(
      matchSecLeft !== null
        ? "DRIBBLE OR SNOWBALL POWER-SHOT TO SCORE!"
        : `TOTAL: ${totalGoals} | BEST 60s: ${bestMatch} | PRESS E FOR 60s MATCH!`,
      w / 2,
      134
    );

    this.soccerScoreTex.needsUpdate = true;
  }

  private buildChurchCupertinoSection(): void {
    const churchRoot = new THREE.Group();

    const creamWall = new THREE.MeshStandardMaterial({ color: 0xfbf3e0, roughness: 0.78 });
    const trimWhite = new THREE.MeshStandardMaterial({ color: 0xf8fbff, roughness: 0.55 });
    const roofTile = new THREE.MeshStandardMaterial({ color: 0xa8382c, roughness: 0.68 });
    const oakMat = new THREE.MeshStandardMaterial({ color: 0x6b3f1f, roughness: 0.76 });
    const walnutMat = new THREE.MeshStandardMaterial({ color: 0x4a2812, roughness: 0.62 });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xffe082,
      emissive: 0xffb700,
      emissiveIntensity: 1.25,
      metalness: 0.55,
      roughness: 0.22
    });
    const stainedGlassMat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0xffb84d,
      emissiveIntensity: 1.05,
      roughness: 0.18
    });
    const pineMat = new THREE.MeshStandardMaterial({ color: 0x1b6e3c, roughness: 0.8 });

    // 1. Warm Stone Fellowship Courtyard Pad at Home of Christ Cupertino (-38, 36)
    const cobbleTex = createCobblePlazaTexture();
    const courtyard = new THREE.Mesh(
      new THREE.CylinderGeometry(12.2, 12.8, 0.16, 28),
      new THREE.MeshStandardMaterial({
        color: cobbleTex ? 0xfff5e4 : 0xd6c7b2,
        map: cobbleTex,
        roughness: 0.84
      })
    );
    courtyard.position.set(CHURCH_X, 0.08, CHURCH_Z);
    courtyard.receiveShadow = true;
    churchRoot.add(courtyard);

    // 2. Main Sanctuary Building at (-41.6, 0, 39.6) facing Northeast toward the Plaza!
    const sanctuary = new THREE.Group();
    sanctuary.position.set(-41.6, 0, 39.6);
    sanctuary.rotation.y = Math.PI * 0.75;

    const nave = new THREE.Mesh(new THREE.BoxGeometry(10.0, 5.2, 7.6), creamWall);
    nave.position.y = 2.6;
    nave.castShadow = true;
    nave.receiveShadow = true;
    sanctuary.add(nave);

    // Pitched California terracotta gable roof with snowy ridge cap
    const roofL = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.35, 8.2), roofTile);
    roofL.position.set(-2.7, 6.2, 0);
    roofL.rotation.z = 0.44;
    roofL.castShadow = true;
    const roofR = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.35, 8.2), roofTile);
    roofR.position.set(2.7, 6.2, 0);
    roofR.rotation.z = -0.44;
    roofR.castShadow = true;
    const ridgeSnow = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.28, 8.3), trimWhite);
    ridgeSnow.position.set(0, 7.55, 0);
    sanctuary.add(roofL, roofR, ridgeSnow);

    // Tall White Steeple Bell Tower + Radiant 3D Golden Cross (13.8m high!)
    const tower = new THREE.Mesh(new THREE.BoxGeometry(2.3, 5.2, 2.3), trimWhite);
    tower.position.set(0, 8.2, 2.1);
    tower.castShadow = true;
    const spire = new THREE.Mesh(new THREE.ConeGeometry(1.55, 3.0, 4), roofTile);
    spire.position.set(0, 12.1, 2.1);
    spire.rotation.y = Math.PI / 4;
    const crossVert = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.35, 0.28), goldMat);
    crossVert.position.set(0, 14.4, 2.1);
    const crossHoriz = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.28, 0.28), goldMat);
    crossHoriz.position.set(0, 14.8, 2.1);
    sanctuary.add(tower, spire, crossVert, crossHoriz);
    this.addGlowHalo(sanctuary, 0xffe082, 6.2, 0, 14.6, 2.1, 0.82);

    // Glowing Stained Glass Rose Window & Double Oak Sanctuary Doors
    const roseOuter = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.14, 8, 20), trimWhite);
    roseOuter.position.set(0, 4.05, 3.85);
    const roseGlass = new THREE.Mesh(new THREE.CircleGeometry(1.0, 20), stainedGlassMat);
    roseGlass.position.set(0, 4.05, 3.86);
    sanctuary.add(roseOuter, roseGlass);
    this.addGlowHalo(sanctuary, 0xffd27d, 3.4, 0, 4.05, 4.0, 0.48);

    const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.75, 0.25), trimWhite);
    doorFrame.position.set(0, 1.38, 3.82);
    const doubleDoor = new THREE.Mesh(new THREE.BoxGeometry(2.15, 2.5, 0.28), oakMat);
    doubleDoor.position.set(0, 1.28, 3.86);
    sanctuary.add(doorFrame, doubleDoor);

    // Glowing stained glass side windows along left & right walls
    for (const sx of [-5.04, 5.04]) {
      for (const sz of [-1.8, 1.4]) {
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.2, 1.25), stainedGlassMat);
        win.position.set(sx, 2.7, sz);
        sanctuary.add(win);
      }
    }

    // Twin decorated Christmas Pine Trees flanking the Church Entrance Steps
    for (const px of [-3.6, 3.6]) {
      const pine = new THREE.Group();
      pine.position.set(px, 0, 4.6);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.26, 0.9, 6), oakMat);
      trunk.position.y = 0.45;
      const tier1 = new THREE.Mesh(new THREE.ConeGeometry(1.25, 2.0, 8), pineMat);
      tier1.position.y = 1.65;
      const tier2 = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.6, 8), pineMat);
      tier2.position.y = 2.75;
      const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), goldMat);
      star.position.y = 3.7;
      pine.add(trunk, tier1, tier2, star);
      sanctuary.add(pine);
    }

    // Crisp Welcome Sign: HOME OF CHRIST CUPERTINO!
    const churchSignTex = createSignTexture(
      "HOME OF CHRIST",
      "Cupertino - Fellowship & Christmas Joy",
      "#ffe082"
    );
    const churchSign = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 1.85),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: churchSignTex, side: THREE.DoubleSide })
    );
    churchSign.position.set(0, 6.2, 4.35);
    sanctuary.add(churchSign);

    const warmSanctuaryLight = new THREE.PointLight(0xffd27d, 22, 34);
    warmSanctuaryLight.position.set(0, 6.0, 6.0);
    sanctuary.add(warmSanctuaryLight);
    churchRoot.add(sanctuary);

    // 3. Interactive Golden Christmas Eve Bell Arch at (CHURCH_BELL_X, CHURCH_BELL_Z)
    const bellArch = new THREE.Group();
    bellArch.position.set(CHURCH_BELL_X, 0, CHURCH_BELL_Z);
    bellArch.rotation.y = Math.PI * 0.75;
    for (const bx of [-0.95, 0.95]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 3.0, 8), oakMat);
      post.position.set(bx, 1.5, 0);
      bellArch.add(post);
    }
    const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.22, 0.26), oakMat);
    crossBeam.position.set(0, 3.0, 0);
    bellArch.add(crossBeam);

    const bellPivot = new THREE.Group();
    bellPivot.position.set(0, 2.88, 0);
    const bellBody = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.72, 12), goldMat);
    bellBody.position.y = -0.45;
    const bellClapper = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), trimWhite);
    bellClapper.position.y = -0.82;
    bellPivot.add(bellBody, bellClapper);
    bellArch.add(bellPivot);
    this.addGlowHalo(bellArch, 0xffe082, 2.8, 0, 2.4, 0, 0.45);
    this.churchBellGroup = bellPivot;
    churchRoot.add(bellArch);

    // 4. Fellowship Hall Pavilion & Detailed 3D 8-Rod Foosball Table at (CHURCH_FOOSBALL_X, CHURCH_FOOSBALL_Z)!
    const pavilion = new THREE.Group();
    pavilion.position.set(CHURCH_FOOSBALL_X, 0, CHURCH_FOOSBALL_Z);
    pavilion.rotation.y = Math.PI * 0.25;

    const deck = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.2, 4.2), oakMat);
    deck.position.y = 0.1;
    deck.receiveShadow = true;
    pavilion.add(deck);

    for (const [px, pz] of [
      [-2.4, -1.8],
      [2.4, -1.8],
      [-2.4, 1.8],
      [2.4, 1.8]
    ]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 3.4, 8), trimWhite);
      post.position.set(px, 1.8, pz);
      pavilion.add(post);
    }
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.22, 4.6), roofTile);
    canopy.position.y = 3.55;
    canopy.castShadow = true;
    pavilion.add(canopy);

    const foosSignTex = createSignTexture(
      "FELLOWSHIP FOOSBALL 3D",
      "Press E to Play Table Soccer!",
      "#4ade80"
    );
    const foosSign = new THREE.Mesh(
      new THREE.PlaneGeometry(4.6, 1.25),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: foosSignTex, side: THREE.DoubleSide })
    );
    foosSign.position.set(0, 4.45, 0);
    pavilion.add(foosSign);

    // Sculpted 3D 8-Rod Foosball Table right in the center of the Fellowship Pavilion!
    const table = new THREE.Group();
    table.position.set(0, 0.2, 0);

    // 4 walnut legs
    for (const [lx, lz] of [
      [-1.12, -0.62],
      [1.12, -0.62],
      [-1.12, 0.62],
      [1.12, 0.62]
    ]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.82, 0.14), walnutMat);
      leg.position.set(lx, 0.41, lz);
      leg.castShadow = true;
      table.add(leg);
    }

    // Walnut cabinet walls & bright emerald green soccer playfield
    const cabinetBase = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.28, 1.52), walnutMat);
    cabinetBase.position.y = 0.88;
    cabinetBase.castShadow = true;
    table.add(cabinetBase);

    const pitch = new THREE.Mesh(
      new THREE.BoxGeometry(2.38, 0.06, 1.32),
      new THREE.MeshStandardMaterial({ color: 0x1e8f42, roughness: 0.5 })
    );
    pitch.position.y = 1.03;
    table.add(pitch);

    const whiteLineMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const midLine = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 1.28), whiteLineMat);
    midLine.rotation.x = -Math.PI / 2;
    midLine.position.y = 1.07;
    const centerRing = new THREE.Mesh(new THREE.RingGeometry(0.18, 0.22, 18), whiteLineMat);
    centerRing.rotation.x = -Math.PI / 2;
    centerRing.position.y = 1.07;
    table.add(midLine, centerRing);

    // Side cabinet rails
    for (const sz of [-0.71, 0.71]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.24, 0.1), walnutMat);
      rail.position.set(0, 1.12, sz);
      table.add(rail);
    }
    for (const sx of [-1.25, 1.25]) {
      const endRail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.24, 1.52), walnutMat);
      endRail.position.set(sx, 1.12, 0);
      table.add(endRail);
    }

    // 8 gleaming chrome steel foosball rods + black grips + miniature Blue & Red players!
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.18 });
    const gripMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.7 });
    const blueTeamMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.35 });
    const redTeamMat = new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.35 });
    const rodSpecs: [number, "blue" | "red", number[]][] = [
      [-1.02, "blue", [0]],
      [-0.74, "blue", [-0.32, 0.32]],
      [-0.46, "red", [-0.42, 0, 0.42]],
      [-0.16, "blue", [-0.46, -0.23, 0, 0.23, 0.46]],
      [0.16, "red", [-0.46, -0.23, 0, 0.23, 0.46]],
      [0.46, "blue", [-0.42, 0, 0.42]],
      [0.74, "red", [-0.32, 0.32]],
      [1.02, "red", [0]]
    ];
    for (const [rx, team, manOffsets] of rodSpecs) {
      const rodGroup = new THREE.Group();
      rodGroup.position.set(rx, 1.2, 0);
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 2.05, 8), chromeMat);
      bar.rotation.x = Math.PI / 2;
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.26, 8), gripMat);
      grip.rotation.x = Math.PI / 2;
      grip.position.z = team === "blue" ? 1.02 : -1.02;
      rodGroup.add(bar, grip);

      const teamMat = team === "blue" ? blueTeamMat : redTeamMat;
      for (const mz of manOffsets) {
        const man = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.22, 0.08), teamMat);
        man.position.set(0, -0.04, mz);
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 6), trimWhite);
        head.position.set(0, 0.09, mz);
        rodGroup.add(man, head);
      }
      table.add(rodGroup);
      this.churchFoosballRods.push(rodGroup);
    }

    // Tiny white foosball rolling inside the table!
    const fBall = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xdbeafe, emissiveIntensity: 0.4 })
    );
    fBall.position.set(0, 1.12, 0);
    table.add(fBall);
    this.churchFoosballBall = fBall;

    pavilion.add(table);
    this.addGlowHalo(pavilion, 0xffe082, 3.6, 0, 2.2, 0, 0.42);
    const pavLight = new THREE.PointLight(0xffe082, 14, 18);
    pavLight.position.set(0, 3.1, 0);
    pavilion.add(pavLight);
    churchRoot.add(pavilion);

    // 5. Christmas Eve Candlelight Vigil Stand (7 Interactive Candles!) at (CHURCH_CANDLE_X, CHURCH_CANDLE_Z)
    const candleStand = new THREE.Group();
    candleStand.position.set(CHURCH_CANDLE_X, 0, CHURCH_CANDLE_Z);
    candleStand.rotation.y = Math.PI * 0.75;

    const altarBase = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.96, 0.86), walnutMat);
    altarBase.position.y = 0.48;
    altarBase.castShadow = true;
    const altarCloth = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.14, 0.94), trimWhite);
    altarCloth.position.y = 0.98;
    const frontCrossV = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.48, 0.06), goldMat);
    frontCrossV.position.set(0, 0.52, 0.45);
    const frontCrossH = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.1, 0.06), goldMat);
    frontCrossH.position.set(0, 0.62, 0.45);
    candleStand.add(altarBase, altarCloth, frontCrossV, frontCrossH);

    const waxMat = new THREE.MeshStandardMaterial({ color: 0xfffbeb, roughness: 0.55 });
    const flameMat = new THREE.MeshStandardMaterial({
      color: 0xfff08a,
      emissive: 0xff9f1c,
      emissiveIntensity: 2.2,
      roughness: 0.1
    });
    for (let i = 0; i < 7; i += 1) {
      const cx = (i - 3) * 0.34;
      const isCenter = i === 3;
      const ch = isCenter ? 0.66 : 0.42 + (3 - Math.abs(i - 3)) * 0.06;
      const holder = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.08, 8), goldMat);
      holder.position.set(cx, 1.09, 0);
      const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, ch, 8), waxMat);
      wax.position.set(cx, 1.13 + ch * 0.5, 0);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.18, 6), flameMat);
      flame.position.set(cx, 1.13 + ch + 0.1, 0);
      flame.visible = isCenter;
      const halo = this.addGlowHalo(candleStand, 0xffd27d, isCenter ? 1.4 : 1.05, cx, 1.13 + ch + 0.12, 0, 0.72);
      halo.visible = isCenter;
      candleStand.add(holder, wax, flame);
      this.churchCandleFlames.push(flame);
      this.churchCandleHalos.push(halo);
    }

    const candleSignTex = createSignTexture("CANDLELIGHT VIGIL", "Press E to Light Candles!", "#ffe082");
    const candleSign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 0.95),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: candleSignTex, side: THREE.DoubleSide })
    );
    candleSign.position.set(0, 2.5, -0.3);
    candleStand.add(candleSign);

    const candleLight = new THREE.PointLight(0xffb84d, 6, 16);
    candleLight.position.set(0, 2.1, 0.4);
    candleStand.add(candleLight);
    this.churchCandleLight = candleLight;
    churchRoot.add(candleStand);
    this.hasCandlelightStand = true;

    // 6. Christmas Nativity Manger Scene & Radiant Star of Bethlehem at (CHURCH_NATIVITY_X, CHURCH_NATIVITY_Z)!
    const nativity = new THREE.Group();
    nativity.position.set(CHURCH_NATIVITY_X, 0, CHURCH_NATIVITY_Z);
    nativity.rotation.y = Math.PI * 0.35;

    const hayMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.92 });
    const skinWarm = new THREE.MeshStandardMaterial({ color: 0xf4cfa8, roughness: 0.65 });
    const maryBlue = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.65 });
    const josephBrown = new THREE.MeshStandardMaterial({ color: 0x7c4a21, roughness: 0.78 });
    const lambWool = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.88 });

    // Wooden stable floor & 4 rustic corner posts + back wall + pitched thatched roof
    const stableFloor = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.18, 3.4), oakMat);
    stableFloor.position.y = 0.09;
    stableFloor.receiveShadow = true;
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(4.8, 2.75, 0.22), walnutMat);
    backWall.position.set(0, 1.48, -1.55);
    backWall.castShadow = true;
    nativity.add(stableFloor, backWall);

    for (const [px, pz] of [
      [-2.25, 1.45],
      [2.25, 1.45],
      [-2.25, -1.45],
      [2.25, -1.45]
    ]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 2.9, 7), walnutMat);
      post.position.set(px, 1.5, pz);
      post.castShadow = true;
      nativity.add(post);
    }
    const stableRoofL = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.24, 3.9), oakMat);
    stableRoofL.position.set(-1.35, 3.45, 0);
    stableRoofL.rotation.z = 0.36;
    stableRoofL.castShadow = true;
    const stableRoofR = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.24, 3.9), oakMat);
    stableRoofR.position.set(1.35, 3.45, 0);
    stableRoofR.rotation.z = -0.36;
    stableRoofR.castShadow = true;
    const strawRoof = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.22, 3.95), hayMat);
    strawRoof.position.set(0, 4.02, 0);
    nativity.add(stableRoofL, stableRoofR, strawRoof);

    // Manger Crib with Golden Hay & Baby Jesus wrapped in white swaddling + golden halo!
    const crib = new THREE.Group();
    crib.position.set(0, 0.18, 0.25);
    const trough = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.44, 0.62), oakMat);
    trough.position.y = 0.38;
    const hayBed = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.18, 0.52), hayMat);
    hayBed.position.y = 0.64;
    const babyBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.34, 6, 10), trimWhite);
    babyBody.rotation.z = Math.PI / 2;
    babyBody.position.set(0, 0.78, 0);
    const babyHead = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), skinWarm);
    babyHead.position.set(-0.24, 0.82, 0);
    const babyHalo = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.025, 6, 16), goldMat);
    babyHalo.position.set(-0.24, 0.98, 0);
    babyHalo.rotation.x = Math.PI / 2;
    crib.add(trough, hayBed, babyBody, babyHead, babyHalo);
    this.addGlowHalo(crib, 0xffe082, 2.4, 0, 0.95, 0, 0.65);
    nativity.add(crib);

    // Sculpted Mary (left, serene sapphire cloak & ivory veil)
    const mary = new THREE.Group();
    mary.position.set(-1.15, 0.18, -0.15);
    mary.rotation.y = 0.45;
    const mRobe = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.45, 12), maryBlue);
    mRobe.position.y = 0.72;
    const mHead = new THREE.Mesh(new THREE.SphereGeometry(0.21, 10, 8), skinWarm);
    mHead.position.y = 1.62;
    const mVeil = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.62), trimWhite);
    mVeil.position.set(0, 1.66, -0.04);
    mary.add(mRobe, mHead, mVeil);
    nativity.add(mary);

    // Sculpted Joseph (right, warm brown cloak & wooden shepherd staff)
    const joseph = new THREE.Group();
    joseph.position.set(1.18, 0.18, -0.2);
    joseph.rotation.y = -0.45;
    const jRobe = new THREE.Mesh(new THREE.ConeGeometry(0.44, 1.68, 12), josephBrown);
    jRobe.position.y = 0.84;
    const jHead = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), skinWarm);
    jHead.position.y = 1.84;
    const jStaff = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 2.05, 6), oakMat);
    jStaff.position.set(0.36, 1.05, 0.12);
    joseph.add(jRobe, jHead, jStaff);
    nativity.add(joseph);

    // Two gentle Bethlehem White Lambs + Golden Hay Bales beside the stable!
    for (const [lx, lz, rot] of [
      [-1.75, 1.05, 0.6],
      [1.7, 1.1, -0.7]
    ]) {
      const lamb = new THREE.Group();
      lamb.position.set(lx, 0.18, lz);
      lamb.rotation.y = rot;
      const lBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.34, 6, 8), lambWool);
      lBody.rotation.x = Math.PI / 2;
      lBody.position.y = 0.32;
      const lHead = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), lambWool);
      lHead.position.set(0, 0.44, 0.32);
      lamb.add(lBody, lHead);
      nativity.add(lamb);
    }
    const hayBale = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.55, 0.65), hayMat);
    hayBale.position.set(-2.95, 0.28, 0.2);
    nativity.add(hayBale);

    // Radiant Star of Bethlehem high above the Nativity Stable + Soft Golden Starbeam Shaft!
    const starGroup = new THREE.Group();
    starGroup.position.set(0, 10.6, 0.25);
    const spikeV = new THREE.Mesh(new THREE.OctahedronGeometry(0.5, 0), goldMat);
    spikeV.scale.set(0.55, 2.6, 0.55);
    const spikeH = new THREE.Mesh(new THREE.OctahedronGeometry(0.5, 0), goldMat);
    spikeH.scale.set(2.4, 0.55, 0.55);
    const spikeD = new THREE.Mesh(new THREE.OctahedronGeometry(0.5, 0), goldMat);
    spikeD.scale.set(0.55, 0.55, 2.4);
    starGroup.add(spikeV, spikeH, spikeD);
    this.addGlowHalo(starGroup, 0xfff3a8, 7.2, 0, 0, 0, 0.9);
    nativity.add(starGroup);
    this.bethlehemStarGroup = starGroup;

    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xffe896,
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const starBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 2.4, 9.8, 16, 1, true), beamMat);
    starBeam.position.set(0, 5.5, 0.25);
    nativity.add(starBeam);
    this.bethlehemBeamMat = beamMat;

    const natSignTex = createSignTexture("NATIVITY MANGER", "Star of Bethlehem - Peace on Earth", "#ffe082");
    const natSign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.8, 1.05),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: natSignTex, side: THREE.DoubleSide })
    );
    natSign.position.set(0, 4.75, 1.65);
    nativity.add(natSign);

    const mangerGlow = new THREE.PointLight(0xffd27d, 16, 20);
    mangerGlow.position.set(0, 2.4, 0.6);
    nativity.add(mangerGlow);

    churchRoot.add(nativity);
    this.hasNativityScene = true;

    // 7. 4-Singer Home of Christ Christmas Carol Choir on Wooden Riser at (CHURCH_CHOIR_X, CHURCH_CHOIR_Z)!
    const choirGroup = new THREE.Group();
    choirGroup.position.set(CHURCH_CHOIR_X, 0, CHURCH_CHOIR_Z);
    choirGroup.rotation.y = -Math.PI * 0.72;

    const riser = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.24, 1.55), oakMat);
    riser.position.y = 0.12;
    riser.receiveShadow = true;
    choirGroup.add(riser);

    const robeRed = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.58 });
    const robeGold = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.55 });
    const bookCover = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.55 });
    const pageWhite = new THREE.MeshStandardMaterial({ color: 0xfffdf5, roughness: 0.7 });
    const choirXs = [-1.2, -0.4, 0.4, 1.2];
    for (let i = 0; i < choirXs.length; i += 1) {
      const singer = new THREE.Group();
      singer.position.set(choirXs[i], 0.24, (i % 2) * 0.14);

      const robe = new THREE.Mesh(
        new THREE.ConeGeometry(0.28, 1.12, 10),
        i % 2 === 0 ? robeRed : robeGold
      );
      robe.position.y = 0.56;
      robe.castShadow = true;
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.045, 6, 12), trimWhite);
      collar.rotation.x = Math.PI / 2;
      collar.position.y = 1.06;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), skinWarm);
      head.position.y = 1.28;
      // Cute Santa Hat on each Christmas Choir singer!
      const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.045, 6, 12), trimWhite);
      hatBrim.rotation.x = Math.PI / 2;
      hatBrim.position.y = 1.4;
      const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.36, 8), robeRed);
      hatCone.position.set(0.03, 1.58, -0.02);
      hatCone.rotation.z = -0.18;
      const hatPom = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), trimWhite);
      hatPom.position.set(0.09, 1.76, -0.02);

      // Open Christmas Carol Hymnal held in front
      const book = new THREE.Group();
      book.position.set(0, 0.88, 0.28);
      const cover = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.04), bookCover);
      const pages = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.19, 0.055), pageWhite);
      book.add(cover, pages);
      book.rotation.x = -0.45;

      singer.add(robe, collar, head, hatBrim, hatCone, hatPom, book);
      choirGroup.add(singer);
      this.churchChoirSingers.push({ group: singer, book, phase: i * 1.15 });
    }

    const choirSignTex = createSignTexture("CHRISTMAS CHOIR", "Press E to Sing Carols!", "#ff9ed2");
    const choirSign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 0.96),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: choirSignTex, side: THREE.DoubleSide })
    );
    choirSign.position.set(0, 2.55, -0.45);
    choirGroup.add(choirSign);
    this.addGlowHalo(choirGroup, 0xffd27d, 3.2, 0, 1.6, 0.3, 0.42);
    churchRoot.add(choirGroup);

    this.hasChurchCupertino = true;
    this.hasChurchFoosballTable = true;
    this.scene.add(churchRoot);
  }

  private syncChurchCupertinoProps(sim: ChristmasFpsSimulation): void {
    if (this.churchBellGroup) {
      const ringing = sim.churchChimesTimer > 0;
      const amp = ringing ? 0.55 : 0.08;
      const freq = ringing ? 11.0 : 2.2;
      this.churchBellGroup.rotation.z = Math.sin(sim.elapsed * freq) * amp;
    }
    for (let i = 0; i < this.churchFoosballRods.length; i += 1) {
      const rod = this.churchFoosballRods[i];
      rod.position.z = Math.sin(sim.elapsed * 2.2 + i * 0.9) * 0.1;
      rod.rotation.z = Math.sin(sim.elapsed * 3.8 + i * 1.1) * 0.4;
    }
    if (this.churchFoosballBall) {
      this.churchFoosballBall.position.set(
        Math.sin(sim.elapsed * 2.4) * 0.78,
        1.12,
        Math.cos(sim.elapsed * 3.1) * 0.42
      );
    }
    // Flickering Christmas Eve Candles (center always softly glowing; all 7 ignite when lit!)
    for (let i = 0; i < this.churchCandleFlames.length; i += 1) {
      const lit = sim.churchCandlesLit || i === 3;
      const flame = this.churchCandleFlames[i];
      flame.visible = lit;
      if (lit) {
        const flick = 0.88 + Math.sin(sim.elapsed * 11 + i * 1.9) * 0.16;
        flame.scale.set(flick, 0.92 + Math.cos(sim.elapsed * 14 + i) * 0.2, flick);
      }
      const halo = this.churchCandleHalos[i];
      if (halo) {
        halo.visible = lit;
        if (lit) {
          halo.material.opacity = 0.55 + Math.sin(sim.elapsed * 9 + i * 1.4) * 0.18;
        }
      }
    }
    if (this.churchCandleLight) {
      this.churchCandleLight.intensity = sim.churchCandlesLit
        ? 22 + Math.sin(sim.elapsed * 8) * 3.5
        : 6 + Math.sin(sim.elapsed * 6) * 1.2;
    }
    // Radiant rotating Star of Bethlehem & gentle pulsing golden starbeam above the Manger!
    if (this.bethlehemStarGroup) {
      this.bethlehemStarGroup.rotation.y = sim.elapsed * 0.65;
      const pulse = 1.0 + Math.sin(sim.elapsed * 2.8) * 0.12;
      this.bethlehemStarGroup.scale.setScalar(pulse);
    }
    if (this.bethlehemBeamMat) {
      this.bethlehemBeamMat.opacity =
        (sim.churchCandlesLit ? 0.24 : 0.16) + Math.sin(sim.elapsed * 2.2) * 0.05;
    }
    // Gentle swaying (or cheerful carol bouncing when singing!) for the 4 Home of Christ Choir Singers!
    const choirSinging = sim.churchChoirSingTimer > 0;
    for (const s of this.churchChoirSingers) {
      const sway = Math.sin(sim.elapsed * (choirSinging ? 6.5 : 2.3) + s.phase);
      s.group.rotation.z = sway * (choirSinging ? 0.14 : 0.06);
      s.group.position.y = 0.24 + (choirSinging ? Math.abs(Math.sin(sim.elapsed * 7.5 + s.phase)) * 0.22 : 0);
      s.book.position.y = 0.88 + (choirSinging ? 0.12 + Math.sin(sim.elapsed * 9 + s.phase) * 0.06 : 0);
    }
  }

  private buildSkyLanternStands(): void {
    const wickerMat = new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.85 });
    const paperMat = new THREE.MeshStandardMaterial({
      color: 0xffdf80,
      emissive: 0xffa726,
      emissiveIntensity: 1.2,
      roughness: 0.45
    });
    const signTex = createSignTexture("WISH SKY LANTERNS", "Press E to Release!", "#ffd76a");
    const signMat = new THREE.MeshBasicMaterial({ color: 0xffffff, map: signTex, side: THREE.DoubleSide });

    for (const stand of LANTERN_STANDS) {
      const group = new THREE.Group();
      group.position.set(stand.x, 0, stand.z);

      const basket = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.54, 0.78, 12), wickerMat);
      basket.position.y = 0.42;
      basket.castShadow = true;
      group.add(basket);

      for (const [ox, oy, oz] of [
        [-0.22, 1.0, 0.12],
        [0.24, 1.08, -0.1],
        [0, 1.22, -0.18]
      ]) {
        const preview = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.13, 0.34, 10), paperMat);
        preview.position.set(ox, oy, oz);
        group.add(preview);
      }

      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.2, 6), wickerMat);
      post.position.set(0.75, 1.1, 0);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.72), signMat);
      sign.position.set(0.75, 2.25, 0);
      group.add(post, sign);

      this.addGlowHalo(group, 0xffd76a, 2.8, 0, 1.15, 0, 0.55);
      this.scene.add(group);
      this.lanternStandCount += 1;
    }
  }

  private syncSkyLanterns(sim: ChristmasFpsSimulation): void {
    const activeIds = new Set<number>();
    for (const lan of sim.skyLanterns) {
      activeIds.add(lan.id);
      let group = this.skyLanternMeshes.get(lan.id);
      if (!group) {
        group = new THREE.Group();
        const body = new THREE.Mesh(
          new THREE.CylinderGeometry(0.32, 0.22, 0.58, 10),
          new THREE.MeshStandardMaterial({
            color: lan.color,
            emissive: lan.color,
            emissiveIntensity: 1.45,
            transparent: true,
            opacity: 0.9,
            roughness: 0.4
          })
        );
        const flame = new THREE.Mesh(
          new THREE.SphereGeometry(0.1, 6, 6),
          new THREE.MeshBasicMaterial({ color: 0xfff8dc })
        );
        flame.position.y = -0.16;
        group.add(body, flame);
        this.addGlowHalo(group, lan.color, 2.4, 0, 0, 0, 0.65);
        this.scene.add(group);
        this.skyLanternMeshes.set(lan.id, group);
      }
      group.position.set(lan.x, lan.y, lan.z);
      group.rotation.y = sim.elapsed * 0.6 + lan.driftAngle;
      group.rotation.z = Math.sin(sim.elapsed * 1.8 + lan.driftAngle) * 0.08;
      const rem = lan.maxLife - lan.life;
      const sc = rem < 2.0 ? Math.max(0.1, rem / 2.0) : 1.0;
      group.scale.setScalar(sc);
    }
    for (const [id, group] of this.skyLanternMeshes) {
      if (!activeIds.has(id)) {
        this.scene.remove(group);
        this.skyLanternMeshes.delete(id);
      }
    }
  }

  private buildSleighChimneys(): void {
    const brickMat = new THREE.MeshStandardMaterial({ color: 0x9b2c2c, roughness: 0.78 });
    const snowTrim = new THREE.MeshStandardMaterial({ color: 0xf8fbff, roughness: 0.8 });
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffd76a,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide
    });
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xffd76a,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    });

    for (const chim of SLEIGH_CHIMNEYS) {
      const g = new THREE.Group();
      g.position.set(chim.x, 0, chim.z);

      const stack = new THREE.Mesh(new THREE.BoxGeometry(1.5, 3.2, 1.5), brickMat);
      stack.position.y = 1.6;
      const cap = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.35, 1.8), snowTrim);
      cap.position.y = 3.25;
      const targetRing = new THREE.Mesh(new THREE.RingGeometry(2.8, 3.8, 24), ringMat);
      targetRing.rotation.x = -Math.PI / 2;
      targetRing.position.y = 3.6;
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2.2, 9.0, 14, 1, true), beamMat);
      beam.position.y = 7.8;

      g.add(stack, cap, targetRing, beam);
      this.addGlowHalo(g, 0xffd76a, 4.5, 0, 3.8, 0, 0.7);
      g.visible = false;
      this.scene.add(g);
      this.sleighChimneyBeacons.push(g);
    }
  }

  private syncSleighGiftDrop(sim: ChristmasFpsSimulation): void {
    const show = sim.phase === "sleigh_tour";
    for (let i = 0; i < this.sleighChimneyBeacons.length; i += 1) {
      const b = this.sleighChimneyBeacons[i];
      b.visible = show;
      if (show) {
        const pulse = 1.0 + Math.sin(sim.elapsed * 5.0 + i) * 0.12;
        b.scale.set(pulse, 1, pulse);
      }
    }

    const activeIds = new Set<number>();
    for (const g of sim.droppedGifts) {
      activeIds.add(g.id);
      let mesh = this.droppedGiftMeshes.get(g.id);
      if (!mesh) {
        mesh = new THREE.Group();
        const box = new THREE.Mesh(
          new THREE.BoxGeometry(0.95, 0.95, 0.95),
          new THREE.MeshStandardMaterial({ color: g.color, roughness: 0.4 })
        );
        const ribMat = new THREE.MeshStandardMaterial({
          color: 0xffe066,
          emissive: 0xb8860b,
          emissiveIntensity: 0.45
        });
        const r1 = new THREE.Mesh(new THREE.BoxGeometry(1.02, 1.02, 0.18), ribMat);
        const r2 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.02, 1.02), ribMat);
        // Cute red-and-white Christmas parachute canopy above the falling present!
        const canopy = new THREE.Mesh(
          new THREE.SphereGeometry(1.05, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5),
          new THREE.MeshStandardMaterial({ color: 0xfff5f5, emissive: 0xff4b5c, emissiveIntensity: 0.35 })
        );
        canopy.position.y = 1.35;
        mesh.add(box, r1, r2, canopy);
        this.addGlowHalo(mesh, 0xffd76a, 2.8, 0, 0.4, 0, 0.55);
        this.scene.add(mesh);
        this.droppedGiftMeshes.set(g.id, mesh);
      }
      mesh.position.set(g.x, g.y, g.z);
      mesh.rotation.y = sim.elapsed * 2.5 + g.id;
      mesh.rotation.z = Math.sin(sim.elapsed * 5.5 + g.id) * 0.14;
    }
    for (const [id, mesh] of this.droppedGiftMeshes) {
      if (!activeIds.has(id)) {
        this.scene.remove(mesh);
        this.droppedGiftMeshes.delete(id);
      }
    }
  }

  private buildCountdownClockTower(): void {
    const tower = new THREE.Group();
    tower.position.set(9.6, 0, 5.4);
    tower.rotation.y = -Math.PI * 0.62;

    const timber = new THREE.MeshStandardMaterial({ color: 0x6b3e1d, roughness: 0.78 });
    const redRoof = new THREE.MeshStandardMaterial({ color: 0xc82538, roughness: 0.5 });
    const snowMat = new THREE.MeshStandardMaterial({ color: 0xf8fbff, roughness: 0.8 });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xffd76a,
      emissive: 0xb8860b,
      emissiveIntensity: 0.85,
      metalness: 0.55
    });

    const base = new THREE.Mesh(new THREE.BoxGeometry(2.6, 5.6, 1.8), timber);
    base.position.y = 2.8;
    base.castShadow = true;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.2, 2.2, 4), redRoof);
    roof.position.y = 6.6;
    roof.rotation.y = Math.PI / 4;
    const snowRim = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.24, 2.05), snowMat);
    snowRim.position.y = 5.6;
    const topper = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), goldMat);
    topper.position.y = 8.0;
    tower.add(base, roof, snowRim, topper);
    this.addGlowHalo(tower, 0xffd76a, 3.6, 0, 8.0, 0, 0.7);

    if (typeof document !== "undefined") {
      const c = document.createElement("canvas");
      c.width = 512;
      c.height = 256;
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      this.countdownCanvas = c;
      this.countdownTex = tex;
      this.updateCountdownClockTexture();
    }
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(2.35, 1.35),
      new THREE.MeshBasicMaterial({
        color: this.countdownTex ? 0xffffff : 0x0b1a3d,
        map: this.countdownTex,
        side: THREE.DoubleSide
      })
    );
    screen.position.set(0, 3.6, 0.94);
    tower.add(screen);
    this.scene.add(tower);
    this.hasCountdownClockTower = true;
  }

  private updateCountdownClockTexture(): void {
    if (!this.countdownCanvas || !this.countdownTex) return;
    const now = new Date();
    const target = new Date(2026, 11, 25, 0, 0, 0);
    const diffMs = target.getTime() - now.getTime();
    let mainText = "MERRY CHRISTMAS 2026!!";
    let key = "xmas";
    if (diffMs > 0) {
      const totalMins = Math.floor(diffMs / 60000);
      const days = Math.floor(totalMins / (60 * 24));
      const hours = Math.floor((totalMins % (60 * 24)) / 60);
      const mins = totalMins % 60;
      key = `${days}-${hours}-${mins}`;
      mainText = `${days}D  ${hours}H  ${mins}M`;
    }
    if (key === this.lastCountdownKey) return;
    this.lastCountdownKey = key;

    const ctx = this.countdownCanvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#08142b";
    ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = "#ffd76a";
    ctx.lineWidth = 10;
    ctx.strokeRect(8, 8, 496, 240);

    ctx.fillStyle = "#7dd3fc";
    ctx.font = "bold 26px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("CHRISTMAS 2026 COUNTDOWN", 256, 52);

    ctx.fillStyle = "#ffe585";
    ctx.font = "bold 54px monospace";
    ctx.fillText(mainText, 256, 134);

    ctx.fillStyle = "#86efac";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText("JOHN & LUKE - SNOWFLAKE VILLAGE", 256, 206);

    this.countdownTex.needsUpdate = true;
  }

  private buildSnowFortSandbox(): void {
    const pad = new THREE.Group();
    pad.position.set(SNOW_FORT_X, 0, SNOW_FORT_Z);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(SNOW_FORT_RADIUS - 0.3, SNOW_FORT_RADIUS, 32),
      new THREE.MeshBasicMaterial({
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.08;
    pad.add(ring);

    const postMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.4 });
    for (let i = 0; i < 4; i += 1) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1.5, 6), postMat);
      post.position.set(Math.cos(a) * SNOW_FORT_RADIUS, 0.75, Math.sin(a) * SNOW_FORT_RADIUS);
      pad.add(post);
    }

    const signTex = createSignTexture(
      "SNOW FORT SANDBOX",
      "Dig or Press E to Stack Blocks!",
      "#7dd3fc"
    );
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 1.25),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: signTex, side: THREE.DoubleSide })
    );
    sign.position.set(0, 2.5, -SNOW_FORT_RADIUS);
    pad.add(sign);
    this.scene.add(pad);
    this.hasSnowFortSandbox = true;
  }

  private buildChristmasJukebox(): void {
    const jb = new THREE.Group();
    jb.position.set(JUKEBOX_X, 0, JUKEBOX_Z);
    jb.rotation.y = 0.45;

    const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b241c, roughness: 0.55, metalness: 0.12 });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xffd76a,
      emissive: 0xb8860b,
      emissiveIntensity: 0.72,
      metalness: 0.65,
      roughness: 0.25
    });
    const neonPink = new THREE.MeshStandardMaterial({
      color: 0xff6f91,
      emissive: 0xff4b77,
      emissiveIntensity: 1.35
    });
    const neonCyan = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 1.35
    });

    // Classic arched jukebox cabinet + golden neon arch trim
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.5, 1.35), woodMat);
    base.position.y = 1.25;
    base.castShadow = true;
    const topArch = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 1.35, 18, 1, false, 0, Math.PI), woodMat);
    topArch.rotation.z = Math.PI / 2;
    topArch.rotation.y = Math.PI / 2;
    topArch.position.y = 2.5;
    const neonArch = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.08, 8, 20, Math.PI), neonPink);
    neonArch.position.set(0, 2.5, 0.68);
    const speakerGrille = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.9, 0.14), goldMat);
    speakerGrille.position.set(0, 0.95, 0.68);
    jb.add(base, topArch, neonArch, speakerGrille);

    // Spinning vinyl record on top platter + gleaming brass gramophone horn!
    const vinyl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.54, 0.54, 0.06, 18),
      new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.25, metalness: 0.4 })
    );
    const label = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.075, 12), goldMat);
    vinyl.add(label);
    vinyl.position.set(0, 2.15, 0.62);
    vinyl.rotation.x = Math.PI / 2;
    jb.add(vinyl);
    this.jukeboxVinyl = vinyl;

    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.68, 1.15, 14, 1, true), goldMat);
    horn.position.set(0.15, 3.85, 0.15);
    horn.rotation.x = -Math.PI / 2 - 0.35;
    jb.add(horn);

    // 5 dancing rainbow neon equalizer bars
    const eqColors = [0xff4b77, 0xffd76a, 0x4ade80, 0x38bdf8, 0xc084fc];
    for (let i = 0; i < eqColors.length; i += 1) {
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 0.72, 0.12),
        new THREE.MeshStandardMaterial({ color: eqColors[i], emissive: eqColors[i], emissiveIntensity: 1.3 })
      );
      bar.position.set(-0.6 + i * 0.3, 1.75, 0.72);
      jb.add(bar);
      this.jukeboxEqBars.push(bar);
    }

    const trimL = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.4, 8), neonCyan);
    trimL.position.set(-1.06, 1.25, 0.68);
    const trimR = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.4, 8), neonCyan);
    trimR.position.set(1.06, 1.25, 0.68);
    jb.add(trimL, trimR);
    this.addGlowHalo(jb, 0xffd76a, 4.2, 0, 3.4, 0.4, 0.65);

    const signTex = createSignTexture(
      "CHRISTMAS JUKEBOX",
      "Press E for 10 Songs & Bell Rhythm!",
      "#ffd76a"
    );
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 1.25),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: signTex, side: THREE.DoubleSide })
    );
    sign.position.set(0, 4.95, 0);
    jb.add(sign);

    this.scene.add(jb);
    this.hasChristmasJukebox = true;
  }

  private buildPuppyMysteryBox(): void {
    const group = new THREE.Group();
    group.position.set(PUPPY_BOX_X, 0, PUPPY_BOX_Z);
    group.rotation.y = -0.55;

    const boxBlue = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.42 });
    const ribbonGold = new THREE.MeshStandardMaterial({
      color: 0xffd76a,
      emissive: 0xb8860b,
      emissiveIntensity: 0.55,
      metalness: 0.55,
      roughness: 0.28
    });
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.05, 1.45), boxBlue);
    base.position.y = 0.52;
    base.castShadow = true;
    const ribA = new THREE.Mesh(new THREE.BoxGeometry(1.49, 1.07, 0.18), ribbonGold);
    ribA.position.y = 0.52;
    const ribB = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.07, 1.49), ribbonGold);
    ribB.position.y = 0.52;
    group.add(base, ribA, ribB);

    // Real photo sticker of John's Puppy on the front of the box!
    const photoTex = loadPhotoTexture("img/puppy_side.jpg");
    const sticker = new THREE.Mesh(
      new THREE.PlaneGeometry(0.68, 0.72),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: photoTex })
    );
    sticker.position.set(0, 0.55, 0.75);
    group.add(sticker);

    const lid = new THREE.Group();
    lid.position.set(0, 1.05, 0);
    const lidBox = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.22, 1.56), boxBlue);
    lidBox.position.y = 0.11;
    lidBox.castShadow = true;
    const bow1 = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.065, 8, 14), ribbonGold);
    bow1.position.set(-0.18, 0.34, 0);
    bow1.rotation.y = Math.PI / 4;
    const bow2 = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.065, 8, 14), ribbonGold);
    bow2.position.set(0.18, 0.34, 0);
    bow2.rotation.y = -Math.PI / 4;
    lid.add(lidBox, bow1, bow2);
    group.add(lid);
    this.puppyBoxLid = lid;

    this.puppyBoxHalo = this.addGlowHalo(group, 0x7dd3fc, 3.6, 0, 1.25, 0, 0.65);

    const signTex = createSignTexture(
      "FOR JOHN - AFTER SCHOOL!",
      "Press E or Dig to Meet Puppy!",
      "#7dd3fc"
    );
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.8, 1.1),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: signTex, side: THREE.DoubleSide })
    );
    sign.position.set(0, 2.35, 0);
    group.add(sign);

    this.scene.add(group);
    this.puppyBoxGroup = group;
  }

  private drawJohnHouseBakerySign(open: boolean): void {
    if (this.johnHouseLastBakeryOpen === open) return;
    this.johnHouseLastBakeryOpen = open;
    if (!this.johnHouseBakeryCanvas || !this.johnHouseBakeryTex) return;
    const ctx = this.johnHouseBakeryCanvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = open ? "#15803d" : "#fef08a";
    ctx.fillRect(0, 0, 256, 112);
    ctx.strokeStyle = open ? "#fde047" : "#92400e";
    ctx.lineWidth = 10;
    ctx.strokeRect(6, 6, 244, 100);
    ctx.fillStyle = open ? "#fef9c3" : "#1e293b";
    ctx.font = "bold 54px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(open ? "OPEN!" : "Closed", 128, 58);
    this.johnHouseBakeryTex.needsUpdate = true;
  }

  private buildJohnPaintingHouse(): void {
    const root = new THREE.Group();
    root.position.set(JOHN_HOUSE_X, 0, JOHN_HOUSE_Z);

    const orangeUpper = new THREE.MeshStandardMaterial({ color: 0xe67e22, roughness: 0.72 });
    const brickLower = new THREE.MeshStandardMaterial({ color: 0xa83c1c, roughness: 0.76 });
    const darkBrown = new THREE.MeshStandardMaterial({ color: 0x4e2d18, roughness: 0.82 });
    const innerBrown = new THREE.MeshStandardMaterial({ color: 0x6f4324, roughness: 0.78 });
    const blueGlass = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.25,
      roughness: 0.22
    });
    const royalBlue = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.45 });
    const yellowGlow = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.95
    });
    const tealMat = new THREE.MeshStandardMaterial({ color: 0x38b2ac, roughness: 0.6 });
    const redRoof = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.55 });
    const snowMat = new THREE.MeshStandardMaterial({ color: 0xf4f9ff, roughness: 0.72 });
    const grayStone = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.75 });
    const leafGreen = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.65 });
    const petOrange = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5 });

    // Snowy yard base + gray stone front walkway
    const yard = new THREE.Mesh(new THREE.BoxGeometry(14.5, 0.14, 12.6), snowMat);
    yard.position.set(0, 0.07, 1.4);
    yard.receiveShadow = true;
    root.add(yard);

    const walkway = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.18, 5.2), grayStone);
    walkway.position.set(0, 0.09, 5.2);
    walkway.receiveShadow = true;
    root.add(walkway);

    // Solid side walls, back sunset wall & walkable flat rooftop deck (y = JOHN_HOUSE_ROOF_Y)!
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(9.2, JOHN_HOUSE_ROOF_Y, 0.45), innerBrown);
    backWall.position.set(0, JOHN_HOUSE_ROOF_Y / 2, -2.9);
    backWall.castShadow = true;
    root.add(backWall);

    // Sunset sky gradient backdrop painted right down the middle gap (matching John_house_painting2!)
    if (typeof document !== "undefined") {
      const sc = document.createElement("canvas");
      sc.width = 128;
      sc.height = 256;
      const sctx = sc.getContext("2d");
      if (sctx) {
        const g = sctx.createLinearGradient(0, 0, 0, 256);
        g.addColorStop(0, "#fde047");
        g.addColorStop(0.45, "#fb923c");
        g.addColorStop(0.8, "#9333ea");
        g.addColorStop(1, "#3b2316");
        sctx.fillStyle = g;
        sctx.fillRect(0, 0, 128, 256);
        const sTex = new THREE.CanvasTexture(sc);
        sTex.colorSpace = THREE.SRGBColorSpace;
        const sunsetStrip = new THREE.Mesh(
          new THREE.PlaneGeometry(1.6, JOHN_HOUSE_ROOF_Y - 0.4),
          new THREE.MeshBasicMaterial({ map: sTex })
        );
        sunsetStrip.position.set(-0.5, JOHN_HOUSE_ROOF_Y / 2 + 0.1, -2.62);
        root.add(sunsetStrip);
      }
    }

    for (const sx of [-4.45, 4.45]) {
      const side = new THREE.Mesh(new THREE.BoxGeometry(0.36, JOHN_HOUSE_ROOF_Y, 6.0), darkBrown);
      side.position.set(sx, JOHN_HOUSE_ROOF_Y / 2, 0.1);
      side.castShadow = true;
      root.add(side);
    }

    const roofDeck = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.34, 6.5), snowMat);
    roofDeck.position.set(0, JOHN_HOUSE_ROOF_Y - 0.14, 0.1);
    roofDeck.receiveShadow = true;
    roofDeck.castShadow = true;
    root.add(roofDeck);

    // 1. Secret Inner Courtyard LEFT building: Golden arched window + red snow awning + blue French doors + 3-ball Snowman!
    const archGlow = new THREE.Mesh(new THREE.CircleGeometry(0.95, 16, 0, Math.PI), yellowGlow);
    archGlow.position.set(-2.5, 3.85, -2.6);
    const archRect = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.0), yellowGlow);
    archRect.position.set(-2.5, 3.35, -2.6);
    const archCrossV = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.9, 0.08), royalBlue);
    archCrossV.position.set(-2.5, 3.8, -2.56);
    const archCrossH = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.14, 0.08), royalBlue);
    archCrossH.position.set(-2.5, 3.85, -2.56);
    const redAwning = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.45, 1.0), redRoof);
    redAwning.position.set(-2.5, 2.25, -2.18);
    redAwning.rotation.x = 0.28;
    const awningSnow = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.18, 0.85), snowMat);
    awningSnow.position.set(-2.5, 2.5, -2.15);
    const frenchDoors = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.9, 0.12), blueGlass);
    frenchDoors.position.set(-2.5, 0.98, -2.6);
    root.add(archGlow, archRect, archCrossV, archCrossH, redAwning, awningSnow, frenchDoors);

    // Big jolly 3-ball Snowman matching John_house_painting2!
    const smGroup = new THREE.Group();
    smGroup.position.set(-2.4, 0.14, -0.5);
    const smBot = new THREE.Mesh(new THREE.SphereGeometry(0.82, 12, 10), snowMat);
    smBot.position.y = 0.68;
    const smMid = new THREE.Mesh(new THREE.SphereGeometry(0.58, 12, 10), snowMat);
    smMid.position.y = 1.68;
    const smTop = new THREE.Mesh(new THREE.SphereGeometry(0.4, 12, 10), snowMat);
    smTop.position.y = 2.48;
    const carrot = new THREE.Mesh(
      new THREE.ConeGeometry(0.08, 0.42, 8),
      new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.5 })
    );
    carrot.rotation.x = Math.PI / 2;
    carrot.position.set(0, 2.48, 0.42);
    for (const ex of [-0.12, 0.12]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 6), darkBrown);
      eye.position.set(ex, 2.6, 0.35);
      smGroup.add(eye);
    }
    for (const side of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.0, 6), darkBrown);
      arm.position.set(side * 0.85, 1.85, 0);
      arm.rotation.z = -side * 1.1;
      smGroup.add(arm);
    }
    smGroup.add(smBot, smMid, smTop, carrot);
    root.add(smGroup);

    // 2. Secret Inner Courtyard RIGHT Bakery Shop: Plant window + Red-curtain window + Orange awning + 3D bread + Closed/OPEN sign!
    const plantWin = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.15), yellowGlow);
    plantWin.position.set(1.2, 3.7, -2.6);
    const pottedPlant = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.68, 7), leafGreen);
    pottedPlant.position.set(1.2, 3.45, -2.5);
    const curtainWin = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.15), yellowGlow);
    curtainWin.position.set(2.95, 3.7, -2.6);
    for (const cx of [-0.36, 0.36]) {
      const curtain = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 1.15), redRoof);
      curtain.position.set(2.95 + cx, 3.7, -2.55);
      root.add(curtain);
    }
    const bakeryAwning = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.42, 1.05), orangeUpper);
    bakeryAwning.position.set(2.1, 2.38, -2.15);
    bakeryAwning.rotation.x = 0.28;
    const bakeryWinMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.42,
      roughness: 0.35
    });
    this.johnHouseBakeryWindowMat = bakeryWinMat;
    const bakeryWin = new THREE.Mesh(new THREE.BoxGeometry(2.65, 1.55, 0.14), bakeryWinMat);
    bakeryWin.position.set(2.1, 1.15, -2.58);
    // Cute 3D baked bread loaves sitting in the bakery window!
    const loafMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.72 });
    for (let i = 0; i < 3; i += 1) {
      const loaf = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.26, 4, 8), loafMat);
      loaf.rotation.z = Math.PI / 2;
      loaf.position.set(1.45 + i * 0.55, 0.72, -2.35);
      root.add(loaf);
    }
    if (typeof document !== "undefined") {
      const bc = document.createElement("canvas");
      bc.width = 256;
      bc.height = 112;
      const bTex = new THREE.CanvasTexture(bc);
      bTex.colorSpace = THREE.SRGBColorSpace;
      this.johnHouseBakeryCanvas = bc;
      this.johnHouseBakeryTex = bTex;
      this.drawJohnHouseBakerySign(false);
    }
    const signMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.45, 0.64),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: this.johnHouseBakeryTex, side: THREE.DoubleSide })
    );
    signMesh.position.set(2.1, 1.48, -2.38);
    root.add(plantWin, pottedPlant, curtainWin, bakeryAwning, bakeryWin, signMesh);

    // 3. Hinged Front Facade Flap (pivots open from right edge x=+4.6, z=+3.1 just like John_house_painting3!)
    const flapPivot = new THREE.Group();
    flapPivot.position.set(4.6, 0, 3.1);
    const flap = new THREE.Group();
    flap.position.set(-4.6, 0, 0);
    flapPivot.add(flap);

    const lowerWall = new THREE.Mesh(new THREE.BoxGeometry(9.2, 2.55, 0.34), brickLower);
    lowerWall.position.set(0, 1.28, 0);
    lowerWall.castShadow = true;
    const upperWall = new THREE.Mesh(new THREE.BoxGeometry(9.2, 2.85, 0.34), orangeUpper);
    upperWall.position.set(0, 3.98, 0);
    upperWall.castShadow = true;
    const beltTrim = new THREE.Mesh(new THREE.BoxGeometry(9.45, 0.24, 0.44), darkBrown);
    beltTrim.position.set(0, 2.58, 0);
    flap.add(lowerWall, upperWall, beltTrim);

    // Front Brown Door + Teal Knob + 2 Blue Ground-Floor Windows + Red Overhang Bell
    const frontDoor = new THREE.Mesh(new THREE.BoxGeometry(1.85, 2.25, 0.4), innerBrown);
    frontDoor.position.set(0, 1.15, 0.04);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), tealMat);
    knob.position.set(0.62, 1.08, 0.28);
    const bellBox = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.26), redRoof);
    bellBox.position.set(3.2, 2.38, 0.22);
    flap.add(frontDoor, knob, bellBox);

    for (const wx of [-2.8, 2.8]) {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(2.15, 1.4, 0.4), darkBrown);
      frame.position.set(wx, 1.45, 0.03);
      const pane = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.1, 0.44), blueGlass);
      pane.position.set(wx, 1.45, 0.04);
      flap.add(frame, pane);
    }

    // Center deep royal-blue second-floor bay with 3 glowing yellow oval buttons + red-yellow eye window!
    const centerBay = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.75, 0.44), royalBlue);
    centerBay.position.set(0, 4.1, 0.08);
    const centerWin = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.72, 0.48), blueGlass);
    centerWin.position.set(0, 4.45, 0.1);
    flap.add(centerBay, centerWin);
    for (const bx of [-0.45, 0, 0.45]) {
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), yellowGlow);
      btn.scale.set(1.4, 0.7, 0.6);
      btn.position.set(bx, 3.68, 0.34);
      flap.add(btn);
    }
    const eyeWin = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.36, 0.42), redRoof);
    eyeWin.position.set(0, 2.95, 0.06);
    const eyeOrb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), yellowGlow);
    eyeOrb.position.set(0, 2.95, 0.28);
    flap.add(eyeWin, eyeOrb);

    // Left & Right painted gable dormers with flowerboxes + ANIMATED peeking pets!
    const dormerSpecs: [number, number, THREE.Material][] = [
      [-2.8, 3.9, leafGreen],
      [2.8, 3.9, petOrange]
    ];
    for (const [dx, dy, petMat] of dormerSpecs) {
      const roof = new THREE.Mesh(new THREE.ConeGeometry(1.38, 0.9, 4), blueGlass);
      roof.position.set(dx, dy + 0.9, 0.22);
      roof.rotation.y = Math.PI / 4;
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.44, 0.48), orangeUpper);
      box.position.set(dx, dy - 0.18, 0.24);
      const win = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.68, 0.38), blueGlass);
      win.position.set(dx, dy + 0.32, 0.08);
      const pet = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), petMat);
      pet.position.set(dx, dy + 0.22, 0.26);
      flap.add(roof, box, win, pet);
      this.johnHouseWindowPets.push(pet);
    }

    // 3 Pop-Up Rooftop Turrets (Left teal with orange pet, Center RED Clock Tower, Right teal!)
    const turretXs = [-2.5, 0, 2.5];
    for (let i = 0; i < turretXs.length; i += 1) {
      const tx = turretXs[i];
      const isCenter = i === 1;
      const tBody = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.35, 1.1), isCenter ? redRoof : tealMat);
      tBody.position.set(tx, JOHN_HOUSE_ROOF_Y + 0.68, 0);
      tBody.castShadow = true;
      const tRoof = new THREE.Mesh(new THREE.ConeGeometry(1.05, 0.9, 4), redRoof);
      tRoof.position.set(tx, JOHN_HOUSE_ROOF_Y + 1.75, 0);
      tRoof.rotation.y = Math.PI / 4;
      flap.add(tBody, tRoof);

      if (isCenter) {
        const dial = new THREE.Mesh(
          new THREE.CircleGeometry(0.45, 16),
          new THREE.MeshBasicMaterial({ color: 0xffffff })
        );
        dial.position.set(tx, JOHN_HOUSE_ROOF_Y + 0.85, 0.58);
        const handPivotMin = new THREE.Group();
        handPivotMin.position.set(tx, JOHN_HOUSE_ROOF_Y + 0.85, 0.6);
        const minBar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.36, 0.04), darkBrown);
        minBar.position.y = 0.14;
        handPivotMin.add(minBar);
        const handPivotHour = new THREE.Group();
        handPivotHour.position.set(tx, JOHN_HOUSE_ROOF_Y + 0.85, 0.61);
        const hrBar = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.24, 0.04), darkBrown);
        hrBar.position.y = 0.09;
        handPivotHour.add(hrBar);
        this.johnHouseClockMinHand = handPivotMin;
        this.johnHouseClockHourHand = handPivotHour;
        this.johnHouseClockHalo = this.addGlowHalo(flap, 0xffd76a, 2.8, tx, JOHN_HOUSE_ROOF_Y + 0.95, 0.65, 0.3);
        flap.add(dial, handPivotMin, handPivotHour);
      } else {
        const tw = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.68), blueGlass);
        tw.position.set(tx, JOHN_HOUSE_ROOF_Y + 0.72, 0.58);
        flap.add(tw);
        if (i === 0) {
          const tPet = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), petOrange);
          tPet.position.set(tx, JOHN_HOUSE_ROOF_Y + 0.72, 0.68);
          flap.add(tPet);
          this.johnHouseWindowPets.push(tPet);
        }
      }
    }

    root.add(flapPivot);
    this.johnHouseFlapGroup = flapPivot;

    // 4. Mailbox #2026 (left front yard, matching masked privacy number!) & Ribbed Gray Trash Can (right front yard)
    const mbPost = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.5, 0.2), orangeUpper);
    mbPost.position.set(-3.5, 0.75, 4.6);
    const mbBox = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.55, 0.92), grayStone);
    mbBox.position.set(-3.5, 1.62, 4.6);
    const mbLabelTex = createSignTexture("#2026", "JOHN'S HOUSE", "#fb923c");
    const mbSign = new THREE.Mesh(
      new THREE.PlaneGeometry(0.76, 0.36),
      new THREE.MeshBasicMaterial({ map: mbLabelTex, side: THREE.DoubleSide })
    );
    mbSign.position.set(-3.5, 1.62, 5.08);
    const mbFlag = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 0.24), redRoof);
    mbFlag.position.set(-3.12, 1.72, 4.72);
    this.johnHouseMailboxFlag = mbFlag;
    root.add(mbPost, mbBox, mbSign, mbFlag);

    const canBody = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.46, 1.25, 12), grayStone);
    canBody.position.set(3.6, 0.65, 4.6);
    canBody.castShadow = true;
    const canLid = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.16, 12), grayStone);
    canLid.position.set(3.6, 1.32, 4.6);
    this.johnHouseTrashLid = canLid;
    root.add(canBody, canLid);

    // 5. Left Side Wooden Roof-Climb Ladder so John can jump right up onto the roof!
    for (const lz of [0.35, 1.25]) {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, JOHN_HOUSE_ROOF_Y + 0.4, 8), orangeUpper);
      rail.position.set(-5.05, JOHN_HOUSE_ROOF_Y / 2, lz);
      rail.rotation.z = -0.14;
      root.add(rail);
    }
    for (let r = 0; r < 6; r += 1) {
      const rung = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.96), yellowGlow);
      rung.position.set(-5.05 - (5 - r) * 0.06, 0.75 + r * 0.8, 0.8);
      root.add(rung);
    }
    const ladderSignTex = createSignTexture("ROOF CLIMB", "John Jumps Up (E)!", "#38bdf8");
    const ladderSign = new THREE.Mesh(
      new THREE.PlaneGeometry(2.8, 0.85),
      new THREE.MeshBasicMaterial({ map: ladderSignTex, side: THREE.DoubleSide })
    );
    ladderSign.position.set(-5.6, 2.3, 2.0);
    root.add(ladderSign);

    // 6. 3D Wooden Gallery Easel beside the house displaying all 3 upright sanitized paintings!
    const galleryImgs = ["img/john_house_front.jpg", "img/john_house_inside.jpg", "img/john_house_hinge.jpg"];
    this.johnHouseGalleryCount = 0;
    for (let i = 0; i < galleryImgs.length; i += 1) {
      const tex = loadPhotoTexture(galleryImgs[i]);
      const frame = new THREE.Group();
      frame.position.set(5.9 + i * 1.9, 1.85, 2.2 - i * 0.7);
      frame.rotation.y = -0.35;
      const backing = new THREE.Mesh(new THREE.BoxGeometry(1.55, 2.05, 0.1), darkBrown);
      const art = new THREE.Mesh(
        new THREE.PlaneGeometry(1.36, 1.82),
        new THREE.MeshBasicMaterial({ color: tex ? 0xffffff : 0xfff8dc, map: tex })
      );
      art.position.z = 0.06;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.4, 6), darkBrown);
      leg.position.set(0, -1.25, 0);
      frame.add(backing, art, leg);
      root.add(frame);
      this.johnHouseGalleryCount += 1;
    }

    // Floating Landmark Banner above John's Painting House
    const titleTex = createSignTexture(
      "JOHN'S PAINTING HOUSE #2026",
      "John: Roof Snowballs | Luke: Bake Bread!",
      "#fb923c"
    );
    const titleBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(6.8, 1.5),
      new THREE.MeshBasicMaterial({ map: titleTex, side: THREE.DoubleSide })
    );
    titleBoard.position.set(0, JOHN_HOUSE_ROOF_Y + 3.6, 0.4);
    root.add(titleBoard);

    this.scene.add(root);
    this.hasJohnPaintingHouse = true;
  }

  private syncJohnPaintingHouse(sim: ChristmasFpsSimulation): void {
    if (!this.hasJohnPaintingHouse) return;
    if (this.johnHouseFlapGroup) {
      this.johnHouseFlapGroup.rotation.y = sim.johnHouseFlapAngle * Math.PI * 0.62;
    }
    this.drawJohnHouseBakerySign(sim.johnHouseBakeryOpen);
    if (this.johnHouseBakeryWindowMat) {
      this.johnHouseBakeryWindowMat.emissiveIntensity = sim.johnHouseBakeryOpen
        ? 1.45 + Math.sin(sim.elapsed * 4.5) * 0.2
        : 0.42;
    }
    if (this.johnHouseClockMinHand && this.johnHouseClockHourHand) {
      const spinBoost = sim.johnHouseClockTimer > 0 ? sim.elapsed * 7.5 : sim.elapsed * 0.25;
      this.johnHouseClockMinHand.rotation.z = -spinBoost;
      this.johnHouseClockHourHand.rotation.z = -spinBoost * 0.08;
    }
    if (this.johnHouseClockHalo) {
      this.johnHouseClockHalo.material.opacity = sim.johnHouseClockTimer > 0
        ? 0.85 + Math.sin(sim.elapsed * 12) * 0.15
        : 0.28;
    }
    if (this.johnHouseMailboxFlag) {
      this.johnHouseMailboxFlag.rotation.x = sim.johnHouseMailboxTimer > 0
        ? Math.sin(sim.elapsed * 14) * 0.45
        : sim.johnHouseMailboxChecked ? -0.95 : 0;
    }
    if (this.johnHouseTrashLid) {
      this.johnHouseTrashLid.position.y = sim.johnHouseTrashTimer > 0
        ? 1.32 + Math.abs(Math.sin(sim.elapsed * 16)) * 0.68
        : 1.32;
    }
    for (let i = 0; i < this.johnHouseWindowPets.length; i += 1) {
      const pet = this.johnHouseWindowPets[i];
      pet.rotation.z = Math.sin(sim.elapsed * (3.6 + i * 0.9) + i * 1.4) * 0.18;
      pet.scale.y = 1 + Math.abs(Math.sin(sim.elapsed * (2.8 + i * 0.6) + i)) * 0.14;
    }
  }

  private buildLukePenguinZoo(): void {
    const zoo = new THREE.Group();
    const tealMat = new THREE.MeshStandardMaterial({
      color: 0x14b8a6,
      emissive: 0x0f766e,
      emissiveIntensity: 0.25,
      roughness: 0.45
    });
    const iceMat = new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.22,
      roughness: 0.22,
      metalness: 0.15
    });
    const snowMat = new THREE.MeshStandardMaterial({ color: 0xf4f9ff, roughness: 0.72 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c361d, roughness: 0.8 });
    const pinkMat = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.5 });

    // 1. Archway Sign "LUKE'S PENGUIN ZOO" at the North entrance of Starlight Ice Rink
    for (const px of [-2.8, 2.8]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 4.2, 8), tealMat);
      post.position.set(PENGUIN_ZOO_X + px, 2.1, PENGUIN_SLIDE_Z - 1.0);
      post.castShadow = true;
      zoo.add(post);
    }
    const archTex = createSignTexture(
      "LUKE'S PENGUIN ZOO",
      "7 Penguins | Feed Fish & Belly-Slide!",
      "#f472b6"
    );
    const archBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(6.4, 1.45),
      new THREE.MeshBasicMaterial({ map: archTex, side: THREE.DoubleSide })
    );
    archBoard.position.set(PENGUIN_ZOO_X, 4.15, PENGUIN_SLIDE_Z - 1.0);
    zoo.add(archBoard);

    // Cute icy viewing fence posts ringing the south/east/west edge of the Penguin Zoo
    for (let i = 0; i < 12; i += 1) {
      const a = 0.35 + (i / 11) * (Math.PI * 1.45);
      const fx = PENGUIN_ZOO_X + Math.cos(a) * 8.4;
      const fz = PENGUIN_ZOO_Z + Math.sin(a) * 8.4;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 1.15, 6), i % 2 === 0 ? tealMat : pinkMat);
      post.position.set(fx, 0.58, fz);
      zoo.add(post);
    }

    // 2. Cozy Teal-Lit Mini Snow Igloo Nook overlooking the rink!
    const igloo = new THREE.Group();
    igloo.position.set(PENGUIN_ZOO_X + 8.6, 0, PENGUIN_ZOO_Z + 1.2);
    igloo.rotation.y = -Math.PI / 2;
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(2.3, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.52),
      snowMat
    );
    dome.castShadow = true;
    const tunnel = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.0, 1.5, 10, 1, false, 0, Math.PI), iceMat);
    tunnel.rotation.z = Math.PI / 2;
    tunnel.rotation.y = Math.PI / 2;
    tunnel.position.set(0, 0.02, 2.0);
    this.addGlowHalo(igloo, 0x2dd4bf, 4.0, 0, 1.2, 2.2, 0.48);
    igloo.add(dome, tunnel);
    zoo.add(igloo);
    this.hasPenguinIgloo = true;

    // 3. Teal Ice-Art Gallery Easel showing upright sanitized luke_penguin.jpg!
    const pTex = loadPhotoTexture("img/luke_penguin.jpg");
    const easel = new THREE.Group();
    easel.position.set(PENGUIN_EASEL_X, 2.0, PENGUIN_EASEL_Z);
    easel.rotation.y = 0.65;
    const backing = new THREE.Mesh(new THREE.BoxGeometry(2.15, 2.8, 0.14), tealMat);
    const canvasMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.9, 2.52),
      new THREE.MeshBasicMaterial({ color: pTex ? 0xffffff : 0xbae6fd, map: pTex })
    );
    canvasMesh.position.z = 0.08;
    const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.0, 6), woodMat);
    legL.position.set(-0.7, -1.5, -0.2);
    legL.rotation.x = 0.15;
    const legR = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.0, 6), woodMat);
    legR.position.set(0.7, -1.5, -0.2);
    legR.rotation.x = 0.15;
    easel.add(backing, canvasMesh, legL, legR);
    zoo.add(easel);
    this.hasLukePenguinEasel = true;

    // 4. Interactive Frosty Fish Feeding Bucket (Luke feeds all 7 penguins!)
    const bucket = new THREE.Group();
    bucket.position.set(PENGUIN_FISH_X, 0, PENGUIN_FISH_Z);
    const tub = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.44, 0.72, 10), tealMat);
    tub.position.y = 0.36;
    const fishMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.45 });
    for (let f = 0; f < 3; f += 1) {
      const fish = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.38, 6), fishMat);
      fish.position.set(-0.18 + f * 0.18, 0.85, (f % 2) * 0.12);
      fish.rotation.z = -0.35 + f * 0.35;
      bucket.add(fish);
    }
    const fishSignTex = createSignTexture("FISH BUCKET", "Press E to Feed 7 Penguins!", "#7dd3fc");
    const fishSign = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 0.72),
      new THREE.MeshBasicMaterial({ map: fishSignTex, side: THREE.DoubleSide })
    );
    fishSign.position.set(0, 1.75, 0);
    bucket.add(tub, fishSign);
    zoo.add(bucket);

    // 5. Belly-Slide Ice Launch Ramp pad at North Rink Entry
    const slidePad = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.22, 1.8), pinkMat);
    slidePad.position.set(PENGUIN_SLIDE_X, 0.11, PENGUIN_SLIDE_Z);
    slidePad.rotation.x = 0.12;
    this.addGlowHalo(zoo, 0xf472b6, 2.8, PENGUIN_SLIDE_X, 0.65, PENGUIN_SLIDE_Z, 0.45);
    zoo.add(slidePad);

    // 6. 3 Floating Cheer Snow-Targets around the South rim for John's snowballs!
    this.penguinTargetMeshes = [];
    for (const tgt of PENGUIN_ZOO_TARGETS) {
      const tg = new THREE.Group();
      tg.position.set(tgt.x, tgt.y, tgt.z);
      const disc = new THREE.Mesh(
        new THREE.CylinderGeometry(0.72, 0.72, 0.18, 16),
        new THREE.MeshStandardMaterial({ color: 0xf472b6, emissive: 0xdb2777, emissiveIntensity: 0.45 })
      );
      disc.rotation.x = Math.PI / 2;
      const bull = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.36, 0.22, 12),
        new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x38bdf8, emissiveIntensity: 0.35 })
      );
      bull.rotation.x = Math.PI / 2;
      tg.add(disc, bull);
      zoo.add(tg);
      this.penguinTargetMeshes.push(tg);
    }

    // 7. Luke's STAR Pink-Scarf Penguin (faithful to Luke_penguin.jpeg!)
    const heroPenguin = createSculptedPenguin(this.shadowTex, {
      name: "LUKE'S PENGUIN",
      scale: 1.18,
      scarfColor: 0xf472b6,
      hasLukeCrest: true,
      eyeColor: 0x1d4ed8
    });
    this.heroPenguinRig = heroPenguin;
    if (typeof document !== "undefined") {
      const pc = document.createElement("canvas");
      pc.width = 512;
      pc.height = 144;
      const pTex = new THREE.CanvasTexture(pc);
      pTex.colorSpace = THREE.SRGBColorSpace;
      this.penguinBubbleCanvas = pc;
      this.penguinBubbleTex = pTex;
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: pTex, transparent: true, depthWrite: false })
      );
      sp.scale.set(2.5, 0.7, 1);
      sp.position.set(0, 2.95, 0);
      sp.visible = false;
      heroPenguin.group.add(sp);
      this.penguinBubbleSprite = sp;
    }
    zoo.add(heroPenguin.group);

    // 8. Six MORE Adorable Penguins in Luke's Penguin Zoo (7 Penguins Total!)
    const zooSpecs: [string, number, number | null, number, number, number, number, number][] = [
      ["PIP", 0x14b8a6, 0x38bdf8, 0.88, PENGUIN_ZOO_X - 4.2, PENGUIN_ZOO_Z - 1.5, 1.8, 0.0],
      ["PEBBLE", 0xef4444, 0xdc2626, 0.86, PENGUIN_ZOO_X + 4.4, PENGUIN_ZOO_Z - 2.0, 2.0, 1.1],
      ["SPLASH", 0xfacc15, null, 0.82, PENGUIN_ZOO_X - 3.6, PENGUIN_ZOO_Z + 4.2, 1.6, 2.2],
      ["CHILLY", 0x3b82f6, 0x2563eb, 0.84, PENGUIN_ZOO_X + 3.8, PENGUIN_ZOO_Z + 4.0, 1.7, 3.3],
      ["FLURRY", 0xa855f7, 0x9333ea, 0.85, PENGUIN_ZOO_X + 6.4, PENGUIN_ZOO_Z + 2.8, 1.2, 4.4],
      ["BABY WADDLES", 0xf9a8d4, null, 0.56, PENGUIN_ZOO_X - 1.2, PENGUIN_ZOO_Z + 5.6, 1.3, 5.2]
    ];
    this.zooPenguins = [];
    for (const [name, scarfColor, hatColor, scale, baseX, baseZ, radius, phase] of zooSpecs) {
      const rig = createSculptedPenguin(this.shadowTex, { name, scarfColor, hatColor, scale });
      rig.group.position.set(baseX, 0, baseZ);
      zoo.add(rig.group);
      this.zooPenguins.push({ rig, baseX, baseZ, radius, speed: 0.7 + (phase % 0.5), phase });
    }

    this.scene.add(zoo);
    this.hasLukePenguinZoo = true;
  }

  private updatePenguinSpeechBubble(text: string | null): void {
    if (!this.penguinBubbleSprite || !this.penguinBubbleCanvas || !this.penguinBubbleTex) return;
    if (!text) {
      this.penguinBubbleSprite.visible = false;
      return;
    }
    this.penguinBubbleSprite.visible = true;
    if (text === this.lastPenguinBubbleText) return;
    this.lastPenguinBubbleText = text;
    const ctx = this.penguinBubbleCanvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, 512, 144);
    ctx.fillStyle = "rgba(255, 241, 248, 0.96)";
    ctx.strokeStyle = "#ec4899";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.roundRect(14, 12, 484, 96, 36);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#1e293b";
    ctx.font = "bold 32px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 256, 62);
    this.penguinBubbleTex.needsUpdate = true;
  }

  private syncLukePenguinZoo(sim: ChristmasFpsSimulation): void {
    if (!this.hasLukePenguinZoo || !this.heroPenguinRig) return;
    const cheering = sim.penguinCheerTimer > 0;
    const sliding = sim.penguinSlideTimer > 0;
    const inParade = sim.phase === "parade";

    // Hero Pink-Scarf Penguin glides in a joyful figure-8 on Starlight Ice Rink (or joins Parade!)
    const hp = this.heroPenguinRig;
    if (inParade) {
      const pa = sim.paradeAngle - 0.85;
      hp.group.position.set(
        Math.sin(pa) * 9.2,
        Math.abs(Math.sin(sim.elapsed * 8.0)) * 0.34,
        Math.cos(pa) * 9.2
      );
      hp.group.rotation.y = pa + Math.PI / 2;
      hp.bodyGroup.rotation.x = 0;
    } else {
      const t = sim.elapsed * (sliding ? 2.4 : 0.9);
      const px = PENGUIN_ZOO_X + Math.sin(t) * 4.2;
      const pz = PENGUIN_ZOO_Z + Math.sin(t * 2) * 2.3;
      const hop = cheering ? Math.abs(Math.sin(sim.elapsed * 11)) * 0.55 : Math.abs(Math.sin(sim.elapsed * 5.2)) * 0.08;
      hp.group.position.set(px, sliding ? 0.14 : hop, pz);
      const dx = Math.cos(t) * 4.2;
      const dz = Math.cos(t * 2) * 4.6;
      hp.group.rotation.y = Math.atan2(dx, dz);
      hp.bodyGroup.rotation.x = sliding ? Math.PI * 0.44 : 0;
      hp.bodyGroup.rotation.z = sliding ? Math.sin(sim.elapsed * 12) * 0.16 : Math.sin(sim.elapsed * 5.2) * 0.09;
    }
    hp.happyEyesGroup.visible = cheering || sliding || inParade;
    hp.eyeGroup.visible = !hp.happyEyesGroup.visible;
    hp.scarfTail.rotation.x = 0.25 + (sliding ? 0.8 : Math.abs(Math.sin(sim.elapsed * 7)) * 0.25);
    for (let i = 0; i < hp.flippers.length; i += 1) {
      const side = i === 0 ? -1 : 1;
      hp.flippers[i].rotation.z = side * (0.28 + Math.sin(sim.elapsed * (cheering ? 18 : 7)) * 0.45);
    }
    for (let i = 0; i < hp.feet.length; i += 1) {
      const sign = i === 0 ? 1 : -1;
      hp.feet[i].rotation.x = Math.sin(sim.elapsed * (cheering ? 16 : 6)) * 0.35 * sign;
    }
    this.updatePenguinSpeechBubble(sim.penguinBubbleText);

    // Animate all 6 companion Zoo Penguins waddling, hopping & flapping!
    for (const entry of this.zooPenguins) {
      const a = sim.elapsed * entry.speed + entry.phase;
      const x = entry.baseX + Math.cos(a) * entry.radius;
      const z = entry.baseZ + Math.sin(a * 0.9) * entry.radius;
      const hop = cheering ? Math.abs(Math.sin(sim.elapsed * 10 + entry.phase)) * 0.5 : Math.abs(Math.sin(a * 4)) * 0.08;
      entry.rig.group.position.set(x, hop, z);
      entry.rig.group.rotation.y = Math.atan2(-Math.sin(a), Math.cos(a * 0.9));
      entry.rig.bodyGroup.rotation.z = Math.sin(sim.elapsed * 6.5 + entry.phase) * 0.14;
      entry.rig.happyEyesGroup.visible = cheering;
      entry.rig.eyeGroup.visible = !cheering;
      for (let i = 0; i < entry.rig.flippers.length; i += 1) {
        const side = i === 0 ? -1 : 1;
        entry.rig.flippers[i].rotation.z = side * (0.24 + Math.sin(sim.elapsed * (cheering ? 16 : 6) + entry.phase) * 0.4);
      }
    }

    // Spin floating Cheer Snow-Targets when John hits them!
    for (let i = 0; i < this.penguinTargetMeshes.length; i += 1) {
      const tg = this.penguinTargetMeshes[i];
      const spinT = sim.penguinTargetSpinTimers[i] ?? 0;
      tg.rotation.y = spinT > 0 ? spinT * Math.PI * 5 : Math.sin(sim.elapsed * 1.5 + i) * 0.25;
      tg.position.y = PENGUIN_ZOO_TARGETS[i].y + Math.sin(sim.elapsed * 2.5 + i * 1.3) * 0.18;
    }
  }

  private syncSaberFetchAndFort(sim: ChristmasFpsSimulation): void {
    // 1. Gleaming 3D Golden Jingle Fetch Ball for Saber!
    if (!this.saberFetchBallMesh) {
      const bGroup = new THREE.Group();
      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 12, 10),
        new THREE.MeshStandardMaterial({
          color: 0xffd76a,
          emissive: 0xffb700,
          emissiveIntensity: 1.35,
          metalness: 0.6,
          roughness: 0.2
        })
      );
      const stripe = new THREE.Mesh(
        new THREE.TorusGeometry(0.24, 0.04, 6, 14),
        new THREE.MeshStandardMaterial({ color: 0xd92638, roughness: 0.4 })
      );
      bGroup.add(sphere, stripe);
      this.addGlowHalo(bGroup, 0xffd76a, 1.8, 0, 0, 0, 0.7);
      bGroup.visible = false;
      this.scene.add(bGroup);
      this.saberFetchBallMesh = bGroup;
    }
    const showBall = sim.saberFetchPhase !== "idle";
    this.saberFetchBallMesh.visible = showBall;
    if (showBall) {
      this.saberFetchBallMesh.position.set(sim.saberBallX, sim.saberBallY, sim.saberBallZ);
      this.saberFetchBallMesh.rotation.y = sim.elapsed * 6.0;
      this.saberFetchBallMesh.rotation.x = sim.elapsed * 4.5;
    }

    // 2. Stacked Custom 3D Snow Fort Sandbox Blocks!
    const activeBlockIds = new Set<number>();
    for (const blk of sim.snowFortBlocks) {
      activeBlockIds.add(blk.id);
      let mesh = this.snowFortMeshes.get(blk.id);
      if (!mesh) {
        mesh = new THREE.Mesh(
          new THREE.BoxGeometry(1.16, 0.98, 1.16),
          new THREE.MeshStandardMaterial({
            color: blk.color,
            emissive: 0x7dd3fc,
            emissiveIntensity: 0.16,
            roughness: 0.72
          })
        );
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        this.scene.add(mesh);
        this.snowFortMeshes.set(blk.id, mesh);
      }
      mesh.position.set(blk.x, blk.y, blk.z);
    }
    for (const [id, mesh] of this.snowFortMeshes) {
      if (!activeBlockIds.has(id)) {
        this.scene.remove(mesh);
        this.snowFortMeshes.delete(id);
      }
    }

    // 3. 45s Saber Sniff-Out Treasure Hunt: 5 Spinning 3D Golden Star Cookies + Scent Compass Arrow!
    const cookieGold = new THREE.MeshStandardMaterial({
      color: 0xffc857,
      emissive: 0xd97706,
      emissiveIntensity: 0.72,
      roughness: 0.35
    });
    const icingWhite = new THREE.MeshStandardMaterial({
      color: 0xfffbeb,
      emissive: 0xfef3c7,
      emissiveIntensity: 0.35,
      roughness: 0.4
    });
    const sprinkleRed = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x991b1b, emissiveIntensity: 0.4 });
    const sprinkleGreen = new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x166534, emissiveIntensity: 0.4 });

    for (const ck of sim.saberCookies) {
      let group = this.saberCookieMeshes.get(ck.id);
      if (!group) {
        group = new THREE.Group();
        const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.16, 10), cookieGold);
        disc.rotation.x = Math.PI / 2;
        const icing = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), icingWhite);
        icing.scale.set(1.0, 1.0, 0.34);
        const sp1 = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), sprinkleRed);
        sp1.position.set(0.18, 0.16, 0.12);
        const sp2 = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), sprinkleGreen);
        sp2.position.set(-0.18, -0.14, 0.12);
        const sp3 = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), sprinkleRed);
        sp3.position.set(-0.14, 0.2, 0.12);
        group.add(disc, icing, sp1, sp2, sp3);
        this.addGlowHalo(group, 0xffd76a, 2.8, 0, 0, 0, 0.75);
        this.scene.add(group);
        this.saberCookieMeshes.set(ck.id, group);
      }
      group.visible = sim.phase === "explore" && sim.saberHuntActive && !ck.collected;
      if (group.visible) {
        group.position.set(ck.x, 1.15 + Math.sin(sim.elapsed * 3.8 + ck.x) * 0.26, ck.z);
        group.rotation.y = sim.elapsed * 2.4;
      }
    }

    if (!this.saberScentArrow) {
      const arrow = new THREE.Group();
      const arrowMat = new THREE.MeshStandardMaterial({
        color: 0xffd76a,
        emissive: 0xffb703,
        emissiveIntensity: 1.25,
        roughness: 0.25
      });
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.75, 8), arrowMat);
      shaft.rotation.x = Math.PI / 2;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.45, 8), arrowMat);
      tip.rotation.x = Math.PI / 2;
      tip.position.z = 0.56;
      arrow.add(shaft, tip);
      this.addGlowHalo(arrow, 0xffd76a, 2.2, 0, 0, 0.25, 0.72);
      arrow.visible = false;
      this.scene.add(arrow);
      this.saberScentArrow = arrow;
    }
    this.saberScentArrow.visible = sim.phase === "explore" && sim.saberHuntActive;
    if (this.saberScentArrow.visible) {
      const dx = sim.saberNearestCookieX - sim.saberPose.x;
      const dz = sim.saberNearestCookieZ - sim.saberPose.z;
      const hoverY = (sim.saberRideActive ? 3.55 : 2.15) + Math.sin(sim.elapsed * 6.0) * 0.14;
      this.saberScentArrow.position.set(sim.saberPose.x, hoverY, sim.saberPose.z);
      this.saberScentArrow.rotation.y = Math.atan2(dx, dz);
    }
  }

  private buildSantasWorkshopAndSleigh(): void {
    const workshop = new THREE.Group();
    workshop.position.set(0, 0, -42);

    const candyTex = createCandyStripeTexture();
    const candyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: candyTex, roughness: 0.35 });
    for (const px of [-5.2, 5.2]) {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.72, 6.8, 14), candyMat);
      pillar.position.set(px, 3.4, 0);
      pillar.castShadow = true;
      workshop.add(pillar);
    }

    const archSignTex = createSignTexture("SANTA'S WORKSHOP", "Act 4: Sleigh Launchpad", "#ff6f91");
    const archSign = new THREE.Mesh(
      new THREE.PlaneGeometry(9.6, 2.4),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: archSignTex, side: THREE.DoubleSide })
    );
    archSign.position.set(0, 7.2, 0);
    workshop.add(archSign);

    const gate = new THREE.Mesh(
      new THREE.BoxGeometry(9.2, 5.2, 0.6),
      new THREE.MeshStandardMaterial({
        color: 0xc2ecff,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.45,
        transparent: true,
        opacity: 0.62
      })
    );
    gate.position.set(0, 2.6, 0);
    workshop.add(gate);
    this.santaBlizzardGate = gate;

    const redWood = createWoodLogTexture("#a82032");
    const building = new THREE.Mesh(
      new THREE.BoxGeometry(10.0, 5.6, 6.6),
      new THREE.MeshStandardMaterial({ color: 0xffffff, map: redWood, roughness: 0.7 })
    );
    building.position.set(0, 2.8, -13.0);
    building.castShadow = true;
    workshop.add(building);

    const winTex = createWindowPaneTexture();
    const winMat = new THREE.MeshBasicMaterial({ map: winTex });
    this.windows.push(winMat);
    for (const wx of [-2.8, 0, 2.8]) {
      const win = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), winMat);
      win.position.set(wx, 3.0, -9.66);
      workshop.add(win);
    }

    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(7.8, 3.4, 4),
      new THREE.MeshStandardMaterial({ color: 0xf6faff, roughness: 0.85 })
    );
    roof.position.set(0, 7.2, -13.0);
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    workshop.add(roof);

    const workshopDetailsAnchor = new THREE.Group();
    workshopDetailsAnchor.position.set(0, 0, -13.0);
    this.addFairytaleCottageDetails(workshopDetailsAnchor, {
      width: 10.0,
      height: 5.6,
      depth: 6.6,
      includeDoor: true,
      wreathY: 4.55
    });
    workshop.add(workshopDetailsAnchor);

    const warm = new THREE.PointLight(0xff8fa3, 18, 28);
    warm.position.set(0, 5.4, 2.5);
    workshop.add(warm);
    this.scene.add(workshop);

    // Sculpted 3D Red & Gold Santa Sleigh parked inside the Workshop courtyard!
    const sleigh = new THREE.Group();
    const sleighRed = new THREE.MeshStandardMaterial({ color: 0xd92032, metalness: 0.25, roughness: 0.3 });
    const sleighGold = new THREE.MeshStandardMaterial({
      color: 0xffd15c,
      metalness: 0.65,
      roughness: 0.25,
      emissive: 0x8a5e00,
      emissiveIntensity: 0.35
    });

    // Twin graceful curved golden runners via TubeGeometry + strut supports
    for (const rx of [-1.25, 1.25]) {
      const runnerCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(rx, 0.24, 2.25),
        new THREE.Vector3(rx, 0.22, 0.3),
        new THREE.Vector3(rx, 0.26, -1.7),
        new THREE.Vector3(rx, 0.72, -2.55),
        new THREE.Vector3(rx, 1.28, -2.25),
        new THREE.Vector3(rx, 1.15, -1.85)
      ]);
      const runner = new THREE.Mesh(new THREE.TubeGeometry(runnerCurve, 22, 0.085, 8, false), sleighGold);
      runner.material = sleighGold.clone();
      this.runnerMaterials.push(runner.material);
      runner.castShadow = true;
      sleigh.add(runner);

      for (const sz of [-1.1, 1.1]) {
        const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.62, 6), sleighGold);
        strut.position.set(rx, 0.54, sz);
        sleigh.add(strut);
      }
    }
    const hull = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.1, 3.6), sleighRed);
    hull.position.set(0, 1.0, 0.1);
    hull.castShadow = true;
    sleigh.add(hull);

    // Curved golden side rail trim along sleigh hull
    const trimCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.26, 1.56, -1.65),
      new THREE.Vector3(-1.26, 1.62, 0.2),
      new THREE.Vector3(-1.26, 2.38, 1.82),
      new THREE.Vector3(0, 2.52, 1.88),
      new THREE.Vector3(1.26, 2.38, 1.82),
      new THREE.Vector3(1.26, 1.62, 0.2),
      new THREE.Vector3(1.26, 1.56, -1.65)
    ]);
    sleigh.add(new THREE.Mesh(new THREE.TubeGeometry(trimCurve, 24, 0.075, 8, false), sleighGold));

    const backrest = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.1, 0.32), sleighRed);
    backrest.position.set(0, 1.85, 1.75);
    backrest.rotation.x = 0.2;
    sleigh.add(backrest);

    const giftSack = new THREE.Mesh(
      new THREE.SphereGeometry(0.95, 12, 10),
      new THREE.MeshStandardMaterial({ color: 0x8c3b28, roughness: 0.85 })
    );
    giftSack.position.set(0, 1.8, 0.8);
    sleigh.add(giftSack);
    this.addGlowHalo(sleigh, 0xffd76a, 4.2, 0, 1.6, 0, 0.48);

    sleigh.position.set(0, 0, -46.5);
    this.scene.add(sleigh);
    this.santaSleighGroup = sleigh;

    // 2. Giant Rotating Golden Clockwork Gears on Santa's Toy Factory Front Facade!
    const gearGold = new THREE.MeshStandardMaterial({
      color: 0xffd76a,
      emissive: 0xb8860b,
      emissiveIntensity: 0.55,
      metalness: 0.65,
      roughness: 0.25
    });
    for (const gx of [-3.7, 3.7]) {
      const gear = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.22, 8, 10), gearGold);
      gear.position.set(gx, 4.9, -51.55);
      this.scene.add(gear);
      this.workshopFacadeGears.push(gear);
    }

    // 3. Towering Candy-Striped NORTH POLE Milestone Signpost at (-8.2, 0, -43.5)!
    const poleGroup = new THREE.Group();
    poleGroup.position.set(-8.2, 0, -43.5);
    const poleShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 5.2, 12), candyMat);
    poleShaft.position.y = 2.6;
    poleShaft.castShadow = true;
    const poleOrb = new THREE.Mesh(new THREE.SphereGeometry(0.45, 12, 10), gearGold);
    poleOrb.position.y = 5.45;
    const npSignTex = createSignTexture("NORTH POLE", "0 Miles - Toy Factory!", "#ff4b5c");
    const npSign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 1.05),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: npSignTex, side: THREE.DoubleSide })
    );
    npSign.position.set(0, 4.2, 0.35);
    poleGroup.add(poleShaft, poleOrb, npSign);
    this.addGlowHalo(poleGroup, 0xffd76a, 3.2, 0, 5.45, 0, 0.65);
    this.scene.add(poleGroup);

    // 4. Official Glowing 3D "SANTA'S 2026 NICE LIST" Board at (8.4, 0, -43.5) featuring JOHN & LUKE!
    const niceGroup = new THREE.Group();
    niceGroup.position.set(8.4, 0, -43.5);
    niceGroup.rotation.y = -0.28;
    const frameWood = new THREE.MeshStandardMaterial({ color: 0x6b3f1f, roughness: 0.72 });
    for (const px of [-1.85, 1.85]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 2.2, 8), frameWood);
      post.position.set(px, 1.1, 0);
      niceGroup.add(post);
    }
    const boardBack = new THREE.Mesh(new THREE.BoxGeometry(4.5, 2.85, 0.24), frameWood);
    boardBack.position.set(0, 3.05, 0);
    boardBack.castShadow = true;
    niceGroup.add(boardBack);

    let niceTex: THREE.CanvasTexture | null = null;
    if (typeof document !== "undefined") {
      const nc = document.createElement("canvas");
      nc.width = 512;
      nc.height = 320;
      const nctx = nc.getContext("2d");
      if (nctx) {
        nctx.fillStyle = "#fff9e6";
        nctx.fillRect(0, 0, 512, 320);
        nctx.strokeStyle = "#b91c1c";
        nctx.lineWidth = 14;
        nctx.strokeRect(10, 10, 492, 300);
        nctx.fillStyle = "#b91c1c";
        nctx.font = "bold 30px sans-serif";
        nctx.textAlign = "center";
        nctx.fillText("SANTA'S 2026 NICE LIST", 256, 56);
        nctx.fillStyle = "#166534";
        nctx.font = "bold 34px sans-serif";
        nctx.fillText("#1  JOHN  - EXTRA NICE!", 256, 130);
        nctx.fillStyle = "#1d4ed8";
        nctx.fillText("#2  LUKE  - EXTRA NICE!", 256, 195);
        nctx.fillStyle = "#b45309";
        nctx.font = "bold 26px sans-serif";
        nctx.fillText("#3  SABER - BEST HOLIDAY CAT!", 256, 256);
        niceTex = new THREE.CanvasTexture(nc);
        niceTex.colorSpace = THREE.SRGBColorSpace;
      }
    }
    const niceFace = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 2.58),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: niceTex, side: THREE.DoubleSide })
    );
    niceFace.position.set(0, 3.05, 0.14);
    niceGroup.add(niceFace);
    this.addGlowHalo(niceGroup, 0xffd76a, 4.0, 0, 3.2, 0.3, 0.42);
    this.scene.add(niceGroup);
    this.hasNiceListBoard = true;

    // 5. 3 Busy Sculpted 3D Workshop Elves cheering around Santa's Toy Factory!
    const elfGreen = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.52 });
    const elfRed = new THREE.MeshStandardMaterial({ color: 0xd92638, roughness: 0.48 });
    const elfSkin = new THREE.MeshStandardMaterial({ color: 0xffd5b8, roughness: 0.6 });
    const elfWhite = new THREE.MeshStandardMaterial({ color: 0xf8fbff, roughness: 0.7 });
    const elfCoords: [number, number, number][] = [
      [-6.8, -46.2, 0.4],
      [6.8, -46.2, -0.4],
      [7.8, -51.0, -0.9]
    ];
    for (let i = 0; i < elfCoords.length; i += 1) {
      const [ex, ez, rot] = elfCoords[i];
      const elf = new THREE.Group();
      elf.position.set(ex, 0, ez);
      elf.rotation.y = rot;
      const tunic = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.96, 10), i % 2 === 0 ? elfGreen : elfRed);
      tunic.position.y = 0.56;
      tunic.castShadow = true;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), elfSkin);
      head.position.y = 1.18;
      const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.045, 6, 12), elfWhite);
      hatBrim.rotation.x = Math.PI / 2;
      hatBrim.position.y = 1.32;
      const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.48, 8), i % 2 === 0 ? elfRed : elfGreen);
      hatCone.position.set(0.04, 1.56, 0);
      hatCone.rotation.z = -0.22;
      const hatBell = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), gearGold);
      hatBell.position.set(0.13, 1.8, 0);
      const waveArm = new THREE.Group();
      waveArm.position.set(0.3, 0.92, 0);
      const armMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.28, 4, 6), i % 2 === 0 ? elfGreen : elfRed);
      armMesh.position.y = 0.14;
      waveArm.add(armMesh);
      elf.add(tunic, head, hatBrim, hatCone, hatBell, waveArm);
      this.scene.add(elf);
      this.workshopElves.push({ group: elf, arm: waveArm, phase: i * 1.6 });
    }

    // 6. Live Moving 3D Toy Conveyor Belt & Gift Wrapping Machine at (SANTA_WRAPPER_X, SANTA_WRAPPER_Z)!
    const conv = new THREE.Group();
    conv.position.set(SANTA_WRAPPER_X, 0, SANTA_WRAPPER_Z);
    const beltFrame = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.85, 5.2),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.45, roughness: 0.45 })
    );
    beltFrame.position.y = 0.45;
    beltFrame.castShadow = true;
    const beltTop = new THREE.Mesh(
      new THREE.BoxGeometry(1.22, 0.08, 5.0),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 })
    );
    beltTop.position.y = 0.9;
    conv.add(beltFrame, beltTop);

    // Festive Golden Gift-Wrapping Archway over the Conveyor Belt!
    for (const ax of [-0.76, 0.76]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.9, 0.65), elfRed);
      col.position.set(ax, 1.5, 0);
      conv.add(col);
    }
    const archTop = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.48, 0.78), elfRed);
    archTop.position.set(0, 2.55, 0);
    const archBow = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.09, 8, 14), gearGold);
    archBow.position.set(0, 2.95, 0);
    conv.add(archTop, archBow);

    // 5 Animated Moving Toys & Wrapped Gifts gliding along the belt!
    const toyColors = [0xd92638, 0x38bdf8, 0xffd76a, 0x4ade80, 0xc084fc];
    for (let i = 0; i < 5; i += 1) {
      const parcel = new THREE.Group();
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.56, 0.56),
        new THREE.MeshStandardMaterial({ color: toyColors[i], roughness: 0.38 })
      );
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 0.12), gearGold);
      parcel.add(box, rib);
      parcel.position.set(0, 1.24, -2.2 + i * 1.1);
      conv.add(parcel);
      this.conveyorToys.push({ mesh: parcel, offset: i / 5 });
    }

    const wrapSignTex = createSignTexture("GIFT WRAPPING MACHINE", "Press E to Wrap a Toy!", "#ffd76a");
    const wrapSign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 1.0),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: wrapSignTex, side: THREE.DoubleSide })
    );
    wrapSign.position.set(0, 3.85, 0);
    conv.add(wrapSign);
    this.addGlowHalo(conv, 0xffd76a, 3.4, 0, 2.5, 0, 0.45);
    this.scene.add(conv);
    this.hasToyConveyor = true;
  }

  private syncRudolphAndSantaProps(sim: ChristmasFpsSimulation): void {
    // 1. Trotting & leaping Ranch Reindeer (Dasher, Dancer, Prancer)
    const carrotBoost = sim.rudolphCarrotCheerTimer > 0;
    for (const d of this.ranchReindeer) {
      const a = sim.elapsed * (carrotBoost ? 1.85 : 0.72) + d.phase;
      const nx = d.cx + Math.cos(a) * d.rx;
      const nz = d.cz + Math.sin(a) * d.rz;
      const leap = carrotBoost
        ? 0.45 + Math.abs(Math.sin(sim.elapsed * 7.5 + d.phase)) * 1.55
        : Math.abs(Math.sin(sim.elapsed * 4.5 + d.phase)) * 0.16;
      d.group.position.set(nx, leap, nz);
      d.group.rotation.y = Math.atan2(-Math.sin(a) * d.rx, Math.cos(a) * d.rz);
    }
    if (this.rudolphNoseLight && carrotBoost) {
      this.rudolphNoseLight.intensity = 34 + Math.sin(sim.elapsed * 14) * 8;
    }

    // 2. Rotating Santa's Toy Factory Golden Facade Gears
    for (let i = 0; i < this.workshopFacadeGears.length; i += 1) {
      const dir = i % 2 === 0 ? 1 : -1;
      const spd = sim.santaWrapAnimTimer > 0 ? 3.5 : sim.countDone("toy_gear") > i ? 0.9 : 0;
      this.workshopFacadeGears[i].rotation.z = sim.elapsed * spd * dir;
    }

    // 3. Cheering 3D Workshop Elves
    const wrapping = sim.santaWrapAnimTimer > 0;
    for (const e of this.workshopElves) {
      e.group.position.y = wrapping
        ? Math.abs(Math.sin(sim.elapsed * 10 + e.phase)) * 0.42
        : Math.abs(Math.sin(sim.elapsed * 3.2 + e.phase)) * 0.08;
      e.arm.rotation.z = -0.35 + Math.sin(sim.elapsed * (wrapping ? 13 : 5.0) + e.phase) * 0.55;
    }

    // 4. Moving 3D Toy Conveyor Belt Parcels
    const beltSpeed = wrapping ? 0.55 : sim.countDone("toy_gear") * 0.055;
    for (const t of this.conveyorToys) {
      const cycle = (sim.elapsed * beltSpeed + t.offset) % 1;
      t.mesh.position.z = -2.25 + cycle * 4.5;
      t.mesh.rotation.y = sim.elapsed * 1.4 + t.offset * 6;
    }

    // 5. Spinning 3D Golden Cheese Windmill & Snapping Tom & Jerry Catapult Arm!
    if (this.cheeseWindmillBlades) {
      this.cheeseWindmillBlades.rotation.z = sim.elapsed * 0.95;
    }
    if (this.cheeseCatapultArm) {
      if (sim.cheeseCatapultTimer > 0) {
        const t = sim.cheeseCatapultTimer / 1.6;
        this.cheeseCatapultArm.rotation.x = Math.sin(t * Math.PI) * 1.15;
      } else {
        this.cheeseCatapultArm.rotation.x = 0.08 + Math.sin(sim.elapsed * 2.4) * 0.04;
      }
    }
  }

  private buildMtGrinchSummitArena(): void {
    const arena = new THREE.Group();

    // Sculpted snowy mountain peak backdrop behind the summit arena
    const mountain = new THREE.Mesh(
      new THREE.ConeGeometry(28, 40, 8),
      new THREE.MeshStandardMaterial({ color: 0x263b5c, roughness: 0.9 })
    );
    mountain.position.set(0, 18, -118);
    arena.add(mountain);

    const snowCap = new THREE.Mesh(
      new THREE.ConeGeometry(12, 16, 8),
      new THREE.MeshStandardMaterial({ color: 0xdff5e6, roughness: 0.8 })
    );
    snowCap.position.set(0, 31, -118);
    arena.add(snowCap);

    // Flat circular summit arena platform
    const pad = new THREE.Mesh(
      new THREE.CylinderGeometry(16.5, 18.5, 0.4, 32),
      new THREE.MeshStandardMaterial({ color: 0xe6f4ff, roughness: 0.85 })
    );
    pad.position.set(0, 0.08, -94);
    pad.receiveShadow = true;
    arena.add(pad);

    // Grouch-O-Matic Snow Fort battlements!
    const fortMat = new THREE.MeshStandardMaterial({ color: 0xcbe8dc, roughness: 0.72 });
    const wall = new THREE.Mesh(new THREE.BoxGeometry(11.5, 2.8, 2.0), fortMat);
    wall.position.set(0, 1.4, -104.5);
    wall.castShadow = true;
    arena.add(wall);

    for (const bx of [-4.6, -2.3, 0, 2.3, 4.6]) {
      const merlon = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.0, 2.1), fortMat);
      merlon.position.set(bx, 3.2, -104.5);
      arena.add(merlon);
    }

    // Comical rotating green snow-cannon on the fort
    const cannon = new THREE.Group();
    cannon.position.set(3.6, 2.6, -103.5);
    const barrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.58, 2.6, 12),
      new THREE.MeshStandardMaterial({ color: 0x3fa34d, metalness: 0.3, roughness: 0.4 })
    );
    barrel.rotation.x = Math.PI / 2 - 0.18;
    cannon.add(barrel);
    arena.add(cannon);
    this.grinchFortCannon = cannon;

    // Combo 2 Slapstick Surprise: Giant polka-dot red-and-gold gift-wrapped present covering the snow-cannon!
    const wrapped = new THREE.Group();
    wrapped.position.set(3.6, 2.75, -103.5);
    const giftBox = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 2.1, 2.1),
      new THREE.MeshStandardMaterial({ color: 0xd92638, roughness: 0.4 })
    );
    const ribbonGold = new THREE.MeshStandardMaterial({
      color: 0xffe066,
      emissive: 0xb8860b,
      emissiveIntensity: 0.55,
      metalness: 0.45
    });
    const ribA = new THREE.Mesh(new THREE.BoxGeometry(2.18, 2.18, 0.34), ribbonGold);
    const ribB = new THREE.Mesh(new THREE.BoxGeometry(0.34, 2.18, 2.18), ribbonGold);
    const bow = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.14, 8, 14), ribbonGold);
    bow.position.y = 1.25;
    wrapped.add(giftBox, ribA, ribB, bow);
    wrapped.visible = false;
    arena.add(wrapped);
    this.wrappedCannonGift = wrapped;

    // Combo 3 Golden Starlight Friendship Beam connecting heroes to Mt. Grinch Fort!
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.85, 16, 12, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xffe066,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    beam.rotation.x = Math.PI / 2;
    beam.position.set(0, 3.0, -96.0);
    beam.visible = false;
    arena.add(beam);
    this.friendshipBeam = beam;

    // Giant Glowing Red Heart (3 Sizes Bigger!) that blooms on victory
    const heart = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.85, 1),
      new THREE.MeshStandardMaterial({
        color: 0xff3b6b,
        emissive: 0xff1f5a,
        emissiveIntensity: 1.6,
        roughness: 0.2
      })
    );
    heart.position.set(0, 6.2, -104.0);
    heart.visible = false;
    this.addGlowHalo(heart, 0xff5c8a, 7.5, 0, 0, 0, 0.85);
    arena.add(heart);
    this.grinchHeartMesh = heart;

    const grinchLight = new THREE.PointLight(0x52f25e, 28, 52);
    grinchLight.position.set(0, 10, -102);
    arena.add(grinchLight);

    const peakSignTex = createSignTexture("MT. GRINCH PEAK", "Grouch-O-Matic Snow Fort", "#6ce86a");
    const peakSign = new THREE.Mesh(
      new THREE.PlaneGeometry(9.6, 3.2),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: peakSignTex, side: THREE.DoubleSide })
    );
    peakSign.position.set(0, 8.6, -106.5);
    arena.add(peakSign);

    this.scene.add(arena);
  }

  private buildCharacterCast(): void {
    const specs: [SculptedCharacterId, number, number, number][] = [
      ["rudolph", -32.0, 0, -21.0],
      ["hippo", -38.5, 0, -24.0],
      ["tom", 37.0, 0, -6.0],
      ["jerry", 34.0, 0, -2.0],
      ["charmander", 22.8, 0, 26.2],
      ["jigglypuff", 23.0, 0, 31.8],
      ["pikachu", 20.2, 0, 29.5],
      ["eevee", 24.8, 0, 25.0],
      ["snow_golem", 26.2, 0, 34.4],
      ["mewtwo", 28.8, 0.35, 36.2],
      ["santa", 0, 0, -50.2],
      ["grinch", 0, 2.8, -104.2]
    ];

    for (const [id, x, y, z] of specs) {
      const rig = createSculptedCharacter(id, this.glowTex, this.shadowTex);
      if (id === "rudolph" && rig.noseGlow) this.emitters.push(rig.noseGlow);
      rig.baseY = y;
      rig.group.position.set(x, y, z);
      rig.shadow.position.set(x, 0.05, z);
      this.scene.add(rig.group);
      this.scene.add(rig.shadow);
      this.sculptedCharacters.set(id, rig);
    }
  }

  private buildMinecraftCast(): void {
    const ids = [
      "mc_creeper",
      "mc_steve",
      "mc_enderman",
      "mc_snow_golem",
      "mc_zombie",
      "mc_skeleton"
    ] as const;
    for (const id of ids) {
      const rig = createMinecraftCharacter(id, this.shadowTex);
      this.scene.add(rig.group);
      this.scene.add(rig.shadow);
      this.minecraftRigs.set(id, rig);
    }
  }

  private buildSonicCast(): void {
    const specs: [SonicCharId, number, number, number][] = [
      ["sonic", 0, 0, 41.5],
      ["tails", -5.2, 0.8, 43.0],
      ["knuckles", 5.2, 0, 43.0],
      ["amy", 0, 0, 45.2]
    ];
    for (const [id, x, y, z] of specs) {
      const rig = createSonicCharacter(id, this.shadowTex);
      rig.group.position.set(x, y, z);
      rig.shadow.position.set(x, 0.05, z);
      this.scene.add(rig.group);
      this.scene.add(rig.shadow);
      this.sonicRigs.set(id, rig);
    }
  }

  private syncSonicCastAndRings(sim: ChristmasFpsSimulation): void {
    const inParade = sim.phase === "parade";
    const visible = sim.phase === "explore" || inParade;
    const cheering = sim.seattleFireworksTimer > 0 || sim.partyShowerTimer > 0 || inParade;
    const sonicIds: SonicCharId[] = ["sonic", "tails", "knuckles", "amy"];
    for (const [id, rig] of this.sonicRigs) {
      rig.group.visible = visible;
      rig.shadow.visible = visible;
      if (!visible) continue;

      if (inParade) {
        const idx = sonicIds.indexOf(id);
        const pa = sim.paradeAngle * 1.15 + (idx / sonicIds.length) * Math.PI * 2;
        const pr = 13.8;
        const px = Math.sin(pa) * pr;
        const pz = Math.cos(pa) * pr;
        rig.group.position.set(px, Math.abs(Math.sin(sim.elapsed * 8.5 + idx)) * 0.42 + (id === "tails" ? 0.75 : 0), pz);
        rig.group.rotation.y = pa + Math.PI / 2;
        if (rig.spinPart) rig.spinPart.rotation.z = sim.elapsed * 22.0;
        rig.shadow.position.set(px, 0.05, pz);
        continue;
      }

      const cheerHop = cheering ? Math.abs(Math.sin(sim.elapsed * 9.5)) * 0.95 : 0;

      if (id === "sonic") {
        // Sonic zooms happily around the Space Needle speed track (even faster when cheering!)
        const angle = sim.elapsed * (cheering ? 3.2 : 1.85);
        const sx = Math.cos(angle) * 7.2;
        const sz = 46.5 + Math.sin(angle) * 7.2;
        rig.group.position.set(sx, Math.abs(Math.sin(sim.elapsed * 10)) * 0.28 + cheerHop, sz);
        rig.group.rotation.y = Math.atan2(-Math.sin(angle), Math.cos(angle));
        if (rig.armPart) rig.armPart.rotation.z = -0.35 + Math.sin(sim.elapsed * 9) * 0.35;
      } else if (id === "tails") {
        rig.group.position.set(-5.4, 0.75 + Math.sin(sim.elapsed * 3.5) * 0.35 + cheerHop, 43.2);
        rig.group.rotation.y = Math.atan2(sim.x - -5.4, sim.z - 43.2);
        if (rig.spinPart) rig.spinPart.rotation.z = sim.elapsed * (cheering ? 24.0 : 16.0);
      } else if (id === "knuckles") {
        rig.group.position.set(5.4, Math.abs(Math.sin(sim.elapsed * 3.8)) * 0.16 + cheerHop, 43.2);
        rig.group.rotation.y = Math.atan2(sim.x - 5.4, sim.z - 43.2);
        if (rig.armPart) rig.armPart.rotation.x = Math.sin(sim.elapsed * (cheering ? 10 : 5.0)) * 0.45;
      } else {
        rig.group.position.set(0, Math.abs(Math.sin(sim.elapsed * 4.4)) * 0.2 + cheerHop, 44.0);
        rig.group.rotation.y = Math.atan2(sim.x, sim.z - 44.0);
        if (rig.armPart) rig.armPart.rotation.z = -0.25 + Math.sin(sim.elapsed * (cheering ? 11 : 6.0)) * 0.5;
      }

      rig.shadow.position.set(rig.group.position.x, 0.05, rig.group.position.z);
      if (rig.eyeGroup) {
        const phase = id === "sonic" ? 0.2 : id === "tails" ? 1.1 : id === "knuckles" ? 2.2 : 3.0;
        rig.eyeGroup.scale.y = this.computeBlinkScaleY(sim.elapsed, phase);
      }
    }

    // Spinning collectible Golden Sonic Rings around Seattle Plaza
    for (const ring of sim.sonicRings) {
      let mesh = this.sonicRingMeshes.get(ring.id);
      if (!mesh) {
        mesh = new THREE.Mesh(
          new THREE.TorusGeometry(0.75, 0.14, 10, 22),
          new THREE.MeshStandardMaterial({
            color: 0xffd76a,
            emissive: 0xffb700,
            emissiveIntensity: 1.35,
            metalness: 0.65,
            roughness: 0.2
          })
        );
        this.addGlowHalo(mesh, 0xffe066, 2.5, 0, 0, 0, 0.55);
        this.scene.add(mesh);
        this.sonicRingMeshes.set(ring.id, mesh);
      }
      mesh.visible = visible && !ring.collected;
      if (mesh.visible) {
        mesh.position.set(ring.x, ring.y + Math.sin(sim.elapsed * 3.5 + ring.x) * 0.2, ring.z);
        mesh.rotation.y = sim.elapsed * 3.2;
      }
    }
  }

  private syncSecretLetters(sim: ChristmasFpsSimulation): void {
    const show = sim.phase === "explore";
    for (const letter of sim.secretLetters) {
      let group = this.secretLetterMeshes.get(letter.id);
      if (!group) {
        group = new THREE.Group();
        const env = new THREE.Mesh(
          new THREE.BoxGeometry(0.92, 0.62, 0.14),
          new THREE.MeshStandardMaterial({
            color: 0xfff7e6,
            emissive: 0xffd76a,
            emissiveIntensity: 0.65,
            roughness: 0.35
          })
        );
        const wax = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 8, 8),
          new THREE.MeshStandardMaterial({ color: 0xe11d48, emissive: 0x9f1239, emissiveIntensity: 0.8 })
        );
        wax.position.z = 0.08;
        group.add(env, wax);
        this.addGlowHalo(group, 0xffd76a, 2.3, 0, 0, 0, 0.68);
        this.scene.add(group);
        this.secretLetterMeshes.set(letter.id, group);
      }
      group.visible = show && !letter.found;
      if (group.visible) {
        group.position.set(letter.x, 1.15 + Math.sin(sim.elapsed * 3.0 + letter.x) * 0.24, letter.z);
        group.rotation.y = sim.elapsed * 1.4;
      }
    }
  }

  private syncDugSnowPiles(sim: ChristmasFpsSimulation): void {
    const activeIds = new Set<number>();
    for (const pile of sim.dugSnowPiles) {
      activeIds.add(pile.id);
      let mesh = this.dugPileMeshes.get(pile.id);
      if (!mesh) {
        mesh = new THREE.Group();
        const snowMat = new THREE.MeshStandardMaterial({
          color: 0xf7fbff,
          emissive: 0xbde6ff,
          emissiveIntensity: 0.25,
          roughness: 0.78
        });
        const p1 = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 8), snowMat);
        p1.scale.set(1.3, 0.7, 1.2);
        p1.position.y = 0.26;
        const p2 = new THREE.Mesh(new THREE.SphereGeometry(0.38, 8, 6), snowMat);
        p2.position.set(0.38, 0.18, 0.18);
        const p3 = new THREE.Mesh(new THREE.SphereGeometry(0.34, 8, 6), snowMat);
        p3.position.set(-0.34, 0.16, -0.14);
        const hollow = this.createContactShadow(1.08);
        hollow.position.set(0,0.12,0.35);
        mesh.add(p1, p2, p3,hollow);
        this.scene.add(mesh);
        this.dugPileMeshes.set(pile.id, mesh);
      }
      mesh.visible = sim.phase === "explore";
      mesh.position.set(pile.x, 0.04, pile.z);
      const rem = pile.maxLife - pile.life;
      const scale = rem < 1.5 ? Math.max(0.1, rem / 1.5) : 1.0;
      mesh.scale.setScalar(scale);
    }
    for (const [id, mesh] of this.dugPileMeshes) {
      if (!activeIds.has(id)) {
        this.scene.remove(mesh);
        mesh.traverse(part => {
          if (part instanceof THREE.Mesh) {
            part.geometry.dispose();
            if (part.material instanceof THREE.Material) part.material.dispose();
          }
        });
        this.dugPileMeshes.delete(id);
      }
    }
  }

  private syncMinecraftMobs(sim: ChristmasFpsSimulation): void {
    const visible = sim.phase === "explore";
    for (const mob of sim.minecraftMobs) {
      const rig = this.minecraftRigs.get(mob.id);
      if (!rig) continue;
      rig.group.visible = visible;
      rig.shadow.visible = visible;
      if (!visible) continue;

      rig.shadow.position.set(mob.x, 0.05, mob.z);

      if (mob.hitTimer > 0) {
        // Hilarious knockback bounce + 360-degree dizzy snowball tumble + snowy hit flash!
        const t = mob.hitTimer / 1.15;
        const bounceY = Math.sin(t * Math.PI) * 1.35;
        rig.group.position.set(mob.x, bounceY, mob.z);
        rig.group.rotation.y = mob.yaw + (1 - t) * Math.PI * 4;
        rig.bodyPivot.rotation.z = Math.sin(t * Math.PI) * 0.65;
        rig.leftArm.rotation.x = -2.2;
        rig.rightArm.rotation.x = -2.2;

        const flashAmt = Math.sin(t * Math.PI * 4) > 0 ? 1.1 : 0.45;
        for (const fm of rig.flashMaterials) {
          fm.mat.emissive.setHex(0xd8f4ff);
          fm.mat.emissiveIntensity = flashAmt;
        }
      } else {
        const stride = Math.sin(sim.elapsed * 6.5 * mob.speed + mob.phase);
        const hopY = Math.abs(stride) * 0.1;
        rig.group.position.set(mob.x, hopY, mob.z);
        rig.group.rotation.y = mob.yaw;
        rig.bodyPivot.rotation.z = 0;
        rig.leftLeg.rotation.x = stride * 0.55;
        rig.rightLeg.rotation.x = -stride * 0.55;
        if (mob.id === "mc_zombie") {
          rig.leftArm.rotation.x = -1.25 + stride * 0.15;
          rig.rightArm.rotation.x = -1.25 - stride * 0.15;
        } else if (mob.id !== "mc_enderman") {
          rig.leftArm.rotation.x = -stride * 0.45;
          rig.rightArm.rotation.x = stride * 0.45;
        }
        for (const fm of rig.flashMaterials) {
          fm.mat.emissive.setHex(fm.baseEmissive);
          fm.mat.emissiveIntensity = fm.baseIntensity;
        }
      }
    }
  }

  private animateCastBillboards(sim: ChristmasFpsSimulation): void {
    const heroX = sim.x;
    const heroZ = sim.z;
    const finaleCircle =
      sim.phase === "tree_finale" || (sim.finaleUnlocked && sim.currentZone === "plaza");
    const castOrder: SculptedCharacterId[] = [
      "rudolph",
      "hippo",
      "tom",
      "jerry",
      "charmander",
      "jigglypuff",
      "mewtwo",
      "pikachu",
      "eevee",
      "snow_golem",
      "santa",
      "grinch"
    ];

    for (const [id, rig] of this.sculptedCharacters) {
      const { group, shadow } = rig;
      let faceHero = true;
      if (rig.deer && rig.eyeGroup) {
        const { head, ears, tail, smile } = rig.deer;
        const eating = sim.rudolphCarrotCheerTimer > 0;
        const t = this.reducedMotion ? 0 : sim.elapsed;
        const nod = this.reducedMotion ? 0.16 : 0.45 - 0.30*Math.cos((4.5-sim.rudolphCarrotCheerTimer)*6);
        head.rotation.x = eating ? nod : Math.sin(t*2)*0.035;
        head.rotation.z = eating ? 0.09 : 0.05*Math.sin(t*1.6);
        ears.forEach((ear,i) => {
          ear.rotation.z = (i ? -1 : 1)*((eating ? 0.73 : 1.05) + (t ? 0.09*Math.sin(t*4+i) : 0));
        });
        tail.rotation.z = Math.sin(t*(eating ? 12 : 3))*(eating ? 0.76 : 0.25);
        smile.visible = eating;
        rig.eyeGroup.visible = !eating;
      }

      if (sim.phase === "parade") {
        // Christmas Eve Grand Fireworks Parade: all 12 friends march & dance around the Plaza Tree!
        const idx = castOrder.indexOf(id);
        const angle = sim.paradeAngle + (idx / castOrder.length) * Math.PI * 2;
        const r = 10.6;
        group.position.set(
          Math.sin(angle) * r,
          Math.abs(Math.sin(sim.elapsed * 6.2 + idx)) * 0.42,
          Math.cos(angle) * r
        );
        group.rotation.z = 0;
        group.rotation.y = angle + Math.PI / 2;
        if (rig.spinPart) rig.spinPart.rotation.y = sim.elapsed * 3.0;
        if (rig.armPart) rig.armPart.rotation.z = -0.3 + Math.sin(sim.elapsed * 8 + idx) * 0.45;
        shadow.position.set(group.position.x, 0.05, group.position.z);
        continue;
      }

      if (finaleCircle) {
        // Grand Finale 3D Full-Cast Gathering around the 100%-lit Giant Plaza Tree!
        const idx = castOrder.indexOf(id);
        // Leave a clear sight line to the brothers in the foreground.
        const angle = sim.phase === "tree_finale" ? 0.75 + idx * 4.75 / (castOrder.length - 1) :
          (idx / castOrder.length) * Math.PI * 2 + 0.15;
        const r = 7.4;
        group.position.set(
          Math.sin(angle) * r,
          Math.abs(Math.sin(sim.elapsed * 4.5 + idx)) * 0.34,
          Math.cos(angle) * r
        );
        group.rotation.z = 0;
        group.rotation.y = sim.phase === "tree_finale" ? 0 : angle;
        if (rig.spinPart) rig.spinPart.rotation.y = sim.elapsed * 2.5;
        if (rig.armPart) rig.armPart.rotation.z = -0.3 + Math.sin(sim.elapsed * 6 + idx) * 0.4;
        shadow.position.set(group.position.x, 0.05, group.position.z);
        continue;
      }

      // Live Act 5 Squad Combo 3D Cameo Performances right in front of Mt. Grinch Fort!
      if (sim.phase === "grinch_showdown" && sim.activeComboShow === 1) {
        if (id === "charmander" || id === "jigglypuff" || id === "rudolph") {
          const offsetX = id === "charmander" ? -3.4 : id === "rudolph" ? 3.4 : 0;
          group.position.set(
            offsetX,
            1.2 + Math.abs(Math.sin(sim.elapsed * 7)) * 0.7,
            -99.2
          );
          group.rotation.y = Math.PI;
          if (rig.flamePart) rig.flamePart.scale.set(1.5, 1.8, 1.5);
          shadow.position.set(group.position.x, 0.05, group.position.z);
          continue;
        }
      } else if (sim.phase === "grinch_showdown" && sim.activeComboShow === 2) {
        if (id === "tom" || id === "jerry") {
          const spin = sim.elapsed * 6.5 + (id === "jerry" ? Math.PI : 0);
          group.position.set(3.6 + Math.cos(spin) * 2.1, 1.6, -102.0 + Math.sin(spin) * 2.1);
          group.rotation.y = spin;
          shadow.position.set(group.position.x, 0.05, group.position.z);
          continue;
        }
        if (id === "hippo") {
          group.position.set(-2.6, Math.abs(Math.sin(sim.elapsed * 6)) * 1.4, -99.0);
          group.rotation.y = Math.PI;
          shadow.position.set(group.position.x, 0.05, group.position.z);
          continue;
        }
      } else if (sim.phase === "grinch_showdown" && sim.activeComboShow === 3 && id === "mewtwo") {
        group.position.set(0, 3.8 + Math.sin(sim.elapsed * 4) * 0.4, -99.5);
        group.rotation.y = Math.PI;
        if (rig.spinPart) rig.spinPart.rotation.y = sim.elapsed * 5.0;
        shadow.position.set(group.position.x, 0.05, group.position.z);
        continue;
      }

      if (id === "rudolph") {
        group.position.set(-32.0, Math.abs(Math.sin(sim.elapsed * 3.0)) * 0.14, -21.0);
        if (rig.noseGlow) {
          const lit = sim.questAStage === "complete";
          const s = (lit ? 2.2 : 1.0) + Math.sin(sim.elapsed * 6) * 0.25;
          rig.noseGlow.scale.set(s, s, 1);
          rig.noseGlow.material.opacity = lit ? 0.95 : 0.45;
        }
      } else if (id === "hippo") {
        const bounce = sim.questAStage === "complete" ? 0.42 : 0.14;
        group.position.set(-38.5, Math.abs(Math.sin(sim.elapsed * 4.2)) * bounce, -24.0);
        if (rig.armPart) rig.armPart.rotation.z = Math.sin(sim.elapsed * 4.2) * 0.28;
      } else if (id === "tom" || id === "jerry") {
        if (sim.questBStage === "scan_porch" || sim.questBStage === "pop_lever") {
          const angle = sim.elapsed * 1.9 + (id === "jerry" ? 0.95 : 0);
          const nx = 36.2 + Math.cos(angle) * 3.1;
          const nz = -4.2 + Math.sin(angle) * 3.1;
          group.position.set(nx, Math.abs(Math.sin(sim.elapsed * 8)) * 0.22, nz);
          group.rotation.y = Math.atan2(-Math.sin(angle), Math.cos(angle));
          faceHero = false;
        } else {
          group.position.set(id === "tom" ? 38.2 : 35.4, Math.abs(Math.sin(sim.elapsed * 3)) * 0.08, -3.4);
          if (rig.armPart) rig.armPart.rotation.y = sim.elapsed * 2.2;
        }
      } else if (id === "charmander") {
        group.position.set(22.8, Math.abs(Math.sin(sim.elapsed * 4.0)) * 0.14, 26.2);
        if (rig.flamePart) {
          const f = 0.85 + Math.sin(sim.elapsed * 14) * 0.22;
          rig.flamePart.scale.set(f, f * 1.15, f);
        }
      } else if (id === "jigglypuff") {
        group.position.set(23.0, 0.2 + Math.sin(sim.elapsed * 2.8) * 0.22, 31.8);
        if (rig.armPart) rig.armPart.rotation.z = -0.25 + Math.sin(sim.elapsed * 5.2) * 0.35;
      } else if (id === "mewtwo") {
        group.position.set(28.8, 0.45 + Math.sin(sim.elapsed * 2.4 + 1.0) * 0.28, 36.2);
        if (rig.spinPart) {
          rig.spinPart.rotation.y = sim.elapsed * 1.9;
          rig.spinPart.rotation.z = Math.sin(sim.elapsed * 1.3) * 0.35;
        }
      } else if (id === "pikachu") {
        const cheer = sim.japanBuddyCheerTimer > 0;
        const hopAmp = cheer ? 0.62 : 0.2;
        group.position.set(20.2, Math.abs(Math.sin(sim.elapsed * (cheer ? 9.5 : 5.0))) * hopAmp, 29.5);
        if (rig.armPart) rig.armPart.rotation.z = -0.3 + Math.sin(sim.elapsed * 8.0) * 0.45;
        if (rig.noseGlow) {
          const s = (cheer ? 3.0 : 1.9) + Math.sin(sim.elapsed * 10) * 0.35;
          rig.noseGlow.scale.set(s, s, 1);
          rig.noseGlow.material.opacity = cheer ? 0.85 : 0.42;
        }
      } else if (id === "eevee") {
        const cheer = sim.japanBuddyCheerTimer > 0;
        group.position.set(24.8, Math.abs(Math.sin(sim.elapsed * (cheer ? 8.5 : 4.2))) * (cheer ? 0.45 : 0.14), 25.0);
        if (rig.spinPart) {
          rig.spinPart.rotation.x = sim.elapsed * (cheer ? 7.5 : 3.2);
        }
      } else if (id === "snow_golem") {
        const asleep = sim.questCStage === "find_star" || sim.questCStage === "complete";
        group.position.set(26.2, asleep ? -0.15 : Math.abs(Math.sin(sim.elapsed * 4.2)) * 0.14, 34.4);
        group.rotation.z = asleep ? 0.58 : Math.sin(sim.elapsed * 3) * 0.06;
        if (rig.spinPart && !asleep) {
          rig.spinPart.rotation.y = sim.elapsed * 4.5;
        }
        if (asleep) faceHero = false;
      } else if (id === "santa") {
        group.position.set(0, Math.abs(Math.sin(sim.elapsed * 2.6)) * 0.1, -50.2);
        if (rig.armPart) rig.armPart.rotation.z = -0.4 + Math.sin(sim.elapsed * 5.0) * 0.35;
      } else if (id === "grinch") {
        group.position.set(
          Math.sin(sim.elapsed * 1.4) * (sim.finaleUnlocked ? 0.4 : 2.6),
          2.8 + Math.abs(Math.sin(sim.elapsed * 3.8)) * 0.28,
          -104.2
        );
        if (rig.armPart) rig.armPart.rotation.z = -0.35 + Math.sin(sim.elapsed * 6.0) * 0.4;
      }

      shadow.position.x = group.position.x;
      shadow.position.z = group.position.z;

      // Subtle living idle breathing & natural periodic eye blinking
      const charIdx = castOrder.indexOf(id);
      group.scale.y = 1.0 + Math.sin(sim.elapsed * 2.5 + charIdx * 0.85) * 0.022;
      if (rig.eyeGroup) {
        rig.eyeGroup.scale.y = this.computeBlinkScaleY(sim.elapsed, charIdx * 0.73);
      }

      if (faceHero) {
        const dx = heroX - group.position.x;
        const dz = heroZ - group.position.z;
        group.rotation.y = Math.atan2(dx, dz);
      }
    }
  }

  private buildBeacons(): void {
    for (const lm of LANDMARKS) {
      if (lm.id === "plaza") continue;
      const height = lm.id === "mt_grinch" ? 42 : 22;
      const beam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 1.35, height, 10, 1, true),
        new THREE.MeshBasicMaterial({
          color: lm.beaconColor,
          transparent: true,
          opacity: 0.16,
          depthWrite: false
        })
      );
      beam.position.set(lm.x, height * 0.5, lm.z);
      this.scene.add(beam);
    }
  }

  private dressBrother(coat: THREE.MeshStandardMaterial, scarf: THREE.MeshStandardMaterial, john: boolean): void {
    const sweater = john ? this.johnSweaterTex : this.lukeSweaterTex;
    if (coat.map !== sweater) {
      coat.map = sweater;
      coat.needsUpdate = true;
    }
    coat.color.setHex(sweater ? 0xffffff : john ? 0x2563eb : 0xd92638);
    scarf.color.setHex(john ? 0xffd76a : 0xfef3c7);
  }

  private poseBrothers(sim: ChristmasFpsSimulation, beat: number): void {
    const finale = sim.phase === "tree_finale";
    const posing = canPose(sim);
    const dancing = sim.emoteTimer > 0;
    const waving = posing || finale || sim.phase === "parade";
    const still = this.reducedMotion;
    this.brotherLeftArm.rotation.x = waving || dancing ? -2.27 + 0.21*Math.sin(sim.elapsed*6) :
      sim.saberRideActive ? -0.68 : this.brotherRightLeg.rotation.x*0.72;
    if (posing) {
      // Stage the portrait in camera space. Neither player's world pose is changed.
      const hero = this.activeHeroGroup, buddy = this.brotherGroup;
      const rightX = Math.cos(sim.yaw), rightZ = Math.sin(sim.yaw);
      const midX = sim.coopMode ? (sim.x+sim.brotherPose.x)/2 : sim.x;
      const midZ = sim.coopMode ? (sim.z+sim.brotherPose.z)/2 : sim.z;
      const base = sim.bridgeY + 0.12;
      const dist = Math.max(0.73,0.53/this.camera.aspect)*CAMERA_PRESETS[this.cameraPreset].followDist;
      const safe = this.resolveAntiClipCamera(midX,midZ,midX-rightZ*dist,midZ+rightX*dist,
        base+1.72+Math.sin(sim.pitch)*1.5,sim.phase==="explore");
      this.camera.position.set(safe.x,safe.y,safe.z);
      this.camera.lookAt(midX,base+1.16,midZ);
      this.lastCameraDistFromHero = Math.hypot(safe.x-midX,safe.z-midZ);
      // A nearby wall can shorten the orbit. Widen the lens only enough to
      // keep both faces in frame, then restore the exploration lens on exit.
      const framing = Math.max(2.4,1.8/this.camera.aspect) / Math.max(1,this.lastCameraDistFromHero);
      const portraitFov = Math.min(108, Math.max(68, 2*Math.atan(framing*0.68)*180/Math.PI));
      if (this.camera.fov !== portraitFov) {
        this.camera.fov = portraitFov;
        this.camera.updateProjectionMatrix();
      }
      for (const actor of [hero,buddy]) {
        const side = actor === buddy ? 1 : -1;
        const hop = dancing ? Math.abs(Math.sin(sim.elapsed*10+side))*0.18 : 0;
        actor.position.set(midX+side*0.68*rightX,base+hop,midZ+side*0.68*rightZ);
        actor.rotation.y = Math.atan2(safe.x-actor.position.x,safe.z-actor.position.z);
      }
      if (!dancing) {
        this.brotherLeftLeg.rotation.x = this.brotherRightLeg.rotation.x = 0;
        this.brotherLeftArm.rotation.x = this.heroRightArm.rotation.x = -0.35;
        this.brotherRightArm.rotation.x = this.heroLeftArm.rotation.x = -2.66;
        const wave = still ? 0 : 0.16*Math.sin(sim.elapsed*5);
        this.heroLeftArm.rotation.z = -0.46 + wave;
        this.brotherRightArm.rotation.z = 0.46 + wave;
      }
      this.johnShovelTool.visible = this.lukeLauncherTool.visible = this.brotherLauncher.visible = false;
      if (this.p1OverheadBadge) this.p1OverheadBadge.visible = false;
      if (this.p2OverheadBadge) this.p2OverheadBadge.visible = false;
    }
    for (const primary of [true,false]) {
      const actor = primary ? this.activeHeroGroup : this.brotherGroup;
      if (!actor.visible) continue;
      const id = primary ? sim.activeHero : sim.activeHero==="john" ? "luke" : "john";
      const face = primary ? this.heroPortrait : this.partnerPortrait;
      const action = primary ? sim.toolSwing : sim.coopMode ? sim.p2ToolSwing : 0;
      const aiming = primary ? sim.aimTargetId : sim.p2AimTargetId;
      const speaking = sim.dialogue?.speaker === (id==="john" ? "John" : "Luke");
      const wonder = finale && beat>=5 && beat<16;
      const joyful = waving || dancing || sim.celebrationTime>0;
      const portrait = sim.photoMode || finale;
      const tilt = posing ? -Math.atan2(this.camera.position.y-actor.position.y-face.head.position.y,
        Math.hypot(this.camera.position.x-actor.position.x,this.camera.position.z-actor.position.z)) :
        wonder ? -0.16 :
        action>0 && !joyful ? 0.12*action : speaking && !still ? 0.04*Math.sin(sim.elapsed*9) : 0;
      face.pose({id,time:sim.elapsed,still,portrait,
        expression: wonder ? "wonder" : joyful || speaking ? "cheer" : action>0 || aiming ? "focus" : "smile",
        look: !joyful && !still && !aiming && !action ? 0.11*Math.sin(sim.elapsed*1.37+(primary?0:2)) : 0,
        tilt: THREE.MathUtils.clamp(tilt,-0.29,0.23)});
    }
  }

  private buildCompanions(): void {
    // 1. Sculpted 3D Active Hero Actor (John in Royal Blue / Luke in Festive Red)
    const whiteTrim = new THREE.MeshStandardMaterial({ color: 0xf8fbff, roughness: 0.8 });
    this.activeHeroGroup.add(this.heroLeftLeg,this.heroRightLeg);

    // Parka torso with knitted Nordic snowflake sweater texture + fluffy trim + backpack
    const torso = new THREE.Mesh(parka(0.36), this.heroCoatMat);
    torso.position.y = 1.02;
    torso.castShadow = true;
    this.activeHeroGroup.add(torso);

    const hem = new THREE.Mesh(new THREE.TorusGeometry(0.351, 0.047, 8, 18), whiteTrim);
    hem.rotation.x = Math.PI / 2;
    hem.position.y = 0.75;
    this.activeHeroGroup.add(hem);

    // Warm scarf + trailing tail on back
    const scarfRing = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.09, 8, 16), this.heroScarfMat);
    scarfRing.rotation.x = Math.PI / 2;
    scarfRing.position.y = 1.44;
    this.activeHeroGroup.add(scarfRing);

    const scarfTail = new THREE.Group();
    scarfTail.position.set(0.198,1.44,-0.23);
    const knit = new THREE.Mesh(new THREE.CapsuleGeometry(0.064,0.36,5,10),this.heroScarfMat);
    knit.position.y = -0.2;
    knit.scale.x = 1.18;
    const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.066,0.066,0.034,12),whiteTrim);
    stripe.position.y = -0.337;
    stripe.scale.x = 1.18;
    scarfTail.add(knit,stripe);
    this.heroScarfTail = scarfTail;
    this.activeHeroGroup.add(scarfTail);

    this.heroPortrait = new BrotherPortrait(this.activeHeroGroup,false,
      [this.heroLeftArm,this.heroRightArm],[this.heroLeftLeg.ankle,this.heroRightLeg.ankle]);
    this.heroHats = this.buildHatWardrobe(this.heroCoatMat, whiteTrim, 1.92);
    for (const h of Object.values(this.heroHats)) {
      if (h) this.heroPortrait.wear(h);
    }

    // Unlockable 3D Golden Christmas Hero Crown perched atop the winter beanie!
    const crown = new THREE.Group();
    const crownMat = new THREE.MeshStandardMaterial({
      color: 0xffe066,
      emissive: 0xffb700,
      emissiveIntensity: 1.15,
      metalness: 0.65,
      roughness: 0.22
    });
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.14, 12), crownMat);
    crown.add(band);
    for (let i = 0; i < 5; i += 1) {
      const a = (i / 5) * Math.PI * 2;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.22, 6), crownMat);
      spike.position.set(Math.cos(a) * 0.21, 0.16, Math.sin(a) * 0.21);
      crown.add(spike);
    }
    this.addGlowHalo(crown, 0xffe066, 1.5, 0, 0.15, 0, 0.65);
    crown.position.set(0, 2.46, -0.04);
    crown.visible = false;
    this.heroPortrait.wear(crown);
    this.heroCrownGroup = crown;

    // Left arm & mitten
    const armGeo = new THREE.CapsuleGeometry(0.09, 0.38, 4, 8);
    const mittenGeo = new THREE.SphereGeometry(0.12, 8, 8);
    this.heroLeftArm.position.set(-0.42, 1.32, 0);
    const lArmMesh = new THREE.Mesh(armGeo, this.heroCoatMat);
    lArmMesh.position.y = -0.24;
    const lMitten = new THREE.Mesh(mittenGeo, this.heroScarfMat);
    lMitten.position.y = -0.52;
    this.heroLeftArm.add(lArmMesh, lMitten);
    this.activeHeroGroup.add(this.heroLeftArm);

    // Right arm + 3D Handheld Tools (John's Snowflake Lantern / Luke's Snowball Launcher)
    this.heroRightArm.position.set(0.42, 1.32, 0);
    const rArmMesh = new THREE.Mesh(armGeo, this.heroCoatMat);
    rArmMesh.position.y = -0.24;
    const rMitten = new THREE.Mesh(mittenGeo, this.heroScarfMat);
    rMitten.position.y = -0.52;
    this.heroRightArm.add(rArmMesh, rMitten);

    // John's 3D Snow Shovel (digs up piles of snow & flings snow scoops!)
    const shaftMat = new THREE.MeshStandardMaterial({ color: 0x8a5328, roughness: 0.78 });
    const gripMat = new THREE.MeshStandardMaterial({ color: 0xd92638, roughness: 0.5 });
    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      metalness: 0.48,
      roughness: 0.32
    });
    this.shovelBladeMat = bladeMat;
    const goldEdge = new THREE.MeshStandardMaterial({
      color: 0xffd76a,
      metalness: 0.65,
      roughness: 0.25
    });

    // Long wooden shovel shaft angling forward
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 1.12, 8), shaftMat);
    shaft.rotation.x = Math.PI / 2 + 0.32;
    shaft.position.set(0, -0.05, 0.34);
    shaft.castShadow = true;

    // Red T-handle grip at back
    const tGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.28, 8), gripMat);
    tGrip.rotation.z = Math.PI / 2;
    tGrip.position.set(0, 0.14, -0.18);

    // Wide curved blue-steel snow scoop blade + golden cutting edge
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 0.42), bladeMat);
    blade.position.set(0, -0.26, 0.92);
    blade.rotation.x = 0.22;
    blade.castShadow = true;

    const rimLeft = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.12, 0.42), bladeMat);
    rimLeft.position.set(-0.22, -0.21, 0.92);
    rimLeft.rotation.x = 0.22;
    const rimRight = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.12, 0.42), bladeMat);
    rimRight.position.set(0.22, -0.21, 0.92);
    rimRight.rotation.x = 0.22;
    const cuttingEdge = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.05, 0.07), goldEdge);
    cuttingEdge.position.set(0, -0.31, 1.12);

    // Sparkling mound of freshly scooped snow sitting right on John's shovel blade!
    const snowHeap = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 10, 8),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xbde6ff,
        emissiveIntensity: 0.45,
        roughness: 0.7
      })
    );
    snowHeap.scale.set(1.1, 0.72, 1.0);
    snowHeap.position.set(0, -0.14, 0.92);
    this.shovelSnowHeap = snowHeap;

    this.johnShovelTool.add(shaft, tGrip, blade, rimLeft, rimRight, cuttingEdge, snowHeap);
    const diamondHalo = this.addGlowHalo(this.johnShovelTool, 0x38e8ff, 1.85, 0, -0.22, 0.94, 0.78);
    diamondHalo.visible = false;
    this.shovelDiamondHalo = diamondHalo;
    this.johnShovelTool.position.set(0.03, -0.64, 0.17);
    this.heroRightArm.add(this.johnShovelTool);

    // Luke's 3D Candy-Cane Cheer Snowball Launcher
    const candyTex = createCandyStripeTexture();
    const barrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.13, 0.68, 10),
      new THREE.MeshStandardMaterial({ color: 0xffffff, map: candyTex, roughness: 0.35 })
    );
    barrel.rotation.x = Math.PI / 2;
    const muzzleSnow = new THREE.Mesh(
      new THREE.SphereGeometry(0.15, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x8be2ff, emissiveIntensity: 1.1 })
    );
    muzzleSnow.position.z = 0.38;
    this.lukeLauncherTool.add(barrel, muzzleSnow);
    this.addGlowHalo(this.lukeLauncherTool, 0x8be2ff, 1.4, 0, 0, 0.38, 0.6);
    this.lukeLauncherTool.position.set(0.06, -0.48, 0.34);
    this.lukeLauncherTool.visible = false;
    this.heroRightArm.add(this.lukeLauncherTool);

    this.activeHeroGroup.add(this.heroRightArm);
    const p1Tag = this.createOverheadBadge("P1 JOHN", "#38bdf8");
    if (p1Tag) {
      p1Tag.position.set(0, 2.95, 0);
      p1Tag.visible = false;
      this.activeHeroGroup.add(p1Tag);
      this.p1OverheadBadge = p1Tag;
    }
    this.scene.add(this.activeHeroGroup);

    // 2. Sculpted Expressive 3D Plush Saber-Toothed Cat Companion + Real Photo Medallion + Speech Bubble!
    const saberPhotoTex = loadPhotoTexture("img/saber_closeup.jpg");
    const saberRig = createSculptedSaber(this.glowTex, this.shadowTex, saberPhotoTex);
    this.saberRig = saberRig;
    this.saberGroup.add(saberRig.group);

    // Dynamic 3D comic speech bubble floating above Saber
    if (typeof document !== "undefined") {
      const bc = document.createElement("canvas");
      bc.width = 512;
      bc.height = 144;
      const bTex = new THREE.CanvasTexture(bc);
      bTex.colorSpace = THREE.SRGBColorSpace;
      this.saberBubbleCanvas = bc;
      this.saberBubbleTex = bTex;
      const bSprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: bTex, transparent: true, depthWrite: false })
      );
      bSprite.scale.set(2.8, 0.78, 1);
      bSprite.position.set(0, 2.35, 0.35);
      bSprite.visible = false;
      this.saberGroup.add(bSprite);
      this.saberBubbleSprite = bSprite;
    }

    // 3D Golden Festive Fish Treat that hops in front of Saber when fed!
    const fishGroup = new THREE.Group();
    const fishGold = new THREE.MeshStandardMaterial({
      color: 0xffc857,
      emissive: 0xd97706,
      emissiveIntensity: 0.45,
      roughness: 0.32
    });
    const fishBody = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), fishGold);
    fishBody.scale.set(1.45, 0.82, 0.52);
    const fishTail = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.2, 6), fishGold);
    fishTail.rotation.z = -Math.PI / 2;
    fishTail.position.set(-0.28, 0, 0);
    fishGroup.add(fishBody, fishTail);
    this.addGlowHalo(fishGroup, 0xffe066, 1.1, 0, 0, 0, 0.65);
    fishGroup.visible = false;
    this.saberGroup.add(fishGroup);
    this.saberTreatFishMesh = fishGroup;

    this.scene.add(this.saberGroup);

    // 2b. John's After-School 3D Articulated Flexi Puppy Companion + Speech Bubble!
    const puppyPhotoTex = loadPhotoTexture("img/puppy_belly.jpg");
    const puppyRig = createSculptedPuppy(this.glowTex, this.shadowTex, puppyPhotoTex);
    this.puppyRig = puppyRig;
    this.puppyGroup.add(puppyRig.group);
    if (typeof document !== "undefined") {
      const pc = document.createElement("canvas");
      pc.width = 512;
      pc.height = 144;
      const pTex = new THREE.CanvasTexture(pc);
      pTex.colorSpace = THREE.SRGBColorSpace;
      this.puppyBubbleCanvas = pc;
      this.puppyBubbleTex = pTex;
      const pSprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: pTex, transparent: true, depthWrite: false })
      );
      pSprite.scale.set(2.5, 0.72, 1);
      pSprite.position.set(0, 1.98, 0.25);
      pSprite.visible = false;
      this.puppyGroup.add(pSprite);
      this.puppyBubbleSprite = pSprite;
    }
    this.puppyGroup.visible = false;
    this.scene.add(this.puppyGroup);

    // 3. Brother Companion / Player 2 Luke (animated legs, arm & Candy-Cane Launcher for 2P Co-op!)
    this.brotherGroup.add(this.brotherLeftLeg,this.brotherRightLeg);

    const coat = new THREE.Mesh(parka(0.34), this.brotherCoatMat);
    coat.position.y = 0.96;
    coat.castShadow = true;
    this.brotherGroup.add(coat);
    const rearHem = new THREE.Mesh(new THREE.TorusGeometry(0.331,0.047,8,18),whiteTrim);
    rearHem.rotation.x = Math.PI/2;
    rearHem.position.y = 0.69;
    this.brotherGroup.add(rearHem);

    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.09, 8, 14), this.brotherScarfMat);
    scarf.rotation.x = Math.PI / 2;
    scarf.position.y = 1.38;
    this.brotherGroup.add(scarf);

    this.partnerPortrait = new BrotherPortrait(this.brotherGroup,true,
      [this.brotherLeftArm,this.brotherRightArm],[this.brotherLeftLeg.ankle,this.brotherRightLeg.ankle]);
    this.brotherHats = this.buildHatWardrobe(this.brotherCoatMat, whiteTrim, 1.86);
    for (const h of Object.values(this.brotherHats)) {
      if (h) this.partnerPortrait.wear(h);
    }

    this.brotherLeftArm.position.set(-0.4,1.26,0);
    const leftSleeve = new THREE.Mesh(armGeo,this.brotherCoatMat);
    leftSleeve.position.y = -0.22;
    const leftMitten = new THREE.Mesh(mittenGeo,this.brotherScarfMat);
    leftMitten.position.y = -0.48;
    this.brotherLeftArm.add(leftSleeve,leftMitten);
    this.brotherGroup.add(this.brotherLeftArm);

    // P2 Luke right arm + Candy-Cane Cheer Snowball Launcher
    this.brotherRightArm.position.set(0.4, 1.26, 0);
    const broArmMesh = new THREE.Mesh(armGeo, this.brotherCoatMat);
    broArmMesh.position.y = -0.22;
    const broMitten = new THREE.Mesh(mittenGeo, this.brotherScarfMat);
    broMitten.position.y = -0.48;
    const broBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.12, 0.62, 10),
      new THREE.MeshStandardMaterial({ color: 0xffffff, map: candyTex, roughness: 0.35 })
    );
    broBarrel.rotation.x = Math.PI / 2;
    const broMuzzle = new THREE.Mesh(
      new THREE.SphereGeometry(0.13, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x8be2ff, emissiveIntensity: 1.0 })
    );
    broMuzzle.position.z = 0.34;
    this.brotherLauncher.add(broBarrel, broMuzzle);
    this.brotherLauncher.position.set(0.05, -0.44, 0.32);
    this.brotherRightArm.add(broArmMesh, broMitten, this.brotherLauncher);
    this.brotherGroup.add(this.brotherRightArm);
    const p2Tag = this.createOverheadBadge("P2 LUKE", "#ff6b6b");
    if (p2Tag) {
      p2Tag.position.set(0, 2.82, 0);
      p2Tag.visible = false;
      this.brotherGroup.add(p2Tag);
      this.p2OverheadBadge = p2Tag;
    }

    // Include the moving limbs in the silhouettes, keeping tiny face and
    // clothing details out of the shadow pass.
    for (const part of [lArmMesh,rArmMesh,lMitten,rMitten,
      leftSleeve,broArmMesh,leftMitten,broMitten]) part.castShadow = true;
    torso.receiveShadow = coat.receiveShadow = true;
    this.scene.add(this.brotherGroup);
  }

  private buildFallingSnow(): void {
    for (const [count, size, opacity] of [[250, 0.29, 0.62], [136, 0.42, 0.76], [34, 0.32, 0.52]]) {
      const geo = new THREE.BufferGeometry();
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (i * 73) % 157;
        positions[i * 3 + 1] = ((i * 31) % 29) + 1;
        positions[i * 3 + 2] = (i * 107) % 193;
      }
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const snow = new THREE.Points(geo, new THREE.PointsMaterial({
        color: 0xffffff, map: this.snowflakeTex, size, transparent: true, opacity, depthWrite: false
      }));
      snow.frustumCulled = false;
      this.snowLayers.push(snow);
      this.scene.add(snow);
    }
  }

  private spawnVfx(ev: VfxEvent): void {
    if (
      ev.kind === "shockwave" ||
      ev.kind === "combo_beam" ||
      ev.kind === "heart_bloom" ||
      ev.kind === "snow_dig"
    ) {
      const ring = this.idleRings.pop() ?? new THREE.Mesh(
        new THREE.RingGeometry(0.45, 0.85, 24),
        new THREE.MeshBasicMaterial({
          color: ev.color,
          transparent: true,
          opacity: 0.9,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      (ring.material as THREE.MeshBasicMaterial).color.setHex(ev.color);
      ring.rotation.x = ev.kind === "combo_beam" ? 0 : -Math.PI / 2;
      ring.position.set(ev.x, ev.y, ev.z);
      this.scene.add(ring);
      this.shockwaves.push({
        mesh: ring,
        life: 0,
        maxLife: ev.kind === "heart_bloom" ? 1.4 : 0.75,
        maxScale: ev.scale ?? 6
      });
    }

    if (ev.kind === "voxel_snow_burst") {
      // Shower of blocky white/icy-cyan pixel cubes & fluttering snowflakes when bonking Minecraft mobs!
      const cubeGeo = new THREE.BoxGeometry(0.24, 0.24, 0.24);
      const flakeGeo = new THREE.PlaneGeometry(0.42, 0.42);
      const whiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const icyMat = new THREE.MeshBasicMaterial({ color: 0xbae6fd });
      const flakeMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        map: this.snowflakeTex,
        transparent: true,
        opacity: 0.95,
        side: THREE.DoubleSide,
        depthWrite: false
      });

      const snowCount = 18;
      for (let i = 0; i < snowCount; i += 1) {
        const isFlake = i % 2 === 0;
        const mesh = new THREE.Mesh(
          isFlake ? flakeGeo : cubeGeo,
          isFlake ? flakeMat : i % 3 === 0 ? icyMat : whiteMat
        );
        mesh.position.set(ev.x, ev.y + (i % 3) * 0.22, ev.z);
        const angle = (i / snowCount) * Math.PI * 2 + (i % 3) * 0.25;
        const spd = 2.0 + (i % 5) * 1.05;
        this.scene.add(mesh);
        this.burstParticles.push({
          mesh,
          vx: Math.cos(angle) * spd,
          vy: 2.8 + (i % 4) * 1.15,
          vz: Math.sin(angle) * spd,
          gravity: 3.6,
          life: 0,
          maxLife: 0.95 + (i % 4) * 0.18
        });
      }
      return;
    }

    const count = this.reducedEffects ? 8 : ev.kind === "heart_bloom" ? 28 : ev.kind === "combo_beam" ? 22 : 12;
    for (let i = 0; i < count && this.burstParticles.length < 180; i += 1) {
      const mesh = this.idleSparks.pop() ?? new THREE.Mesh(this.sparkShape, new THREE.MeshBasicMaterial());
      mesh.material.color.setHex(ev.color);
      mesh.scale.setScalar(1);
      mesh.position.set(ev.x, ev.y, ev.z);
      const angle = (i / count) * Math.PI * 2;
      const spd = 3.2 + (i % 4) * 1.6;
      this.scene.add(mesh);
      this.burstParticles.push({
        mesh,
        vx: Math.cos(angle) * spd,
        vy: 2.5 + (i % 3) * 1.9,
        vz: Math.sin(angle) * spd,
        gravity: 7.5,
        life: 0,
        maxLife: 0.65 + (i % 3) * 0.2
      });
    }
  }

  private updateVfx(dt: number): void {
    const aliveP: BurstParticle[] = [];
    for (const p of this.burstParticles) {
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.scene.remove(p.mesh);
        if (p.mesh.geometry === this.sparkShape) {
          this.idleSparks.push(p.mesh as THREE.Mesh<THREE.OctahedronGeometry, THREE.MeshBasicMaterial>);
        }
        continue;
      }
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.vy -= p.gravity * dt;
      p.mesh.rotation.y += dt * 6;
      p.mesh.rotation.x += dt * 3;
      p.mesh.scale.setScalar(Math.max(0.05, 1 - p.life / p.maxLife));
      aliveP.push(p);
    }
    this.burstParticles = aliveP;

    const aliveR: ShockwaveRing[] = [];
    for (const r of this.shockwaves) {
      r.life += dt;
      if (r.life >= r.maxLife) {
        this.scene.remove(r.mesh);
        this.idleRings.push(r.mesh);
        continue;
      }
      const t = r.life / r.maxLife;
      r.mesh.scale.setScalar(0.5 + t * r.maxScale);
      (r.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.85;
      aliveR.push(r);
    }
    this.shockwaves = aliveR;
  }

  private rebuildPawprints(sim: ChristmasFpsSimulation): void {
    while (this.pawGroup.children.length > 0) {
      this.pawGroup.remove(this.pawGroup.children[0]);
    }
    this.pawMeshes = [];

    for (const node of sim.pawprints) {
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(1.45, 1.45),
        new THREE.MeshBasicMaterial({
          color: 0xffe484,
          map: this.pawTex,
          transparent: true,
          opacity: 0.85,
          depthWrite: false
        })
      );
      mesh.rotation.x = -Math.PI / 2;
      mesh.rotation.z = -node.angle;
      mesh.position.set(node.x, 0.12, node.z);
      this.pawGroup.add(mesh);
      this.pawMeshes.push(mesh);
    }
  }

  private syncSnowflakes(sim: ChristmasFpsSimulation): void {
    for (const sf of sim.snowflakes) {
      let mesh = this.snowflakeMeshes.get(sf.id);
      if (!mesh) {
        mesh = new THREE.Group();
        const star = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.52, 0),
          new THREE.MeshStandardMaterial({ color: 0xffe670, emissive: 0xffbf26, emissiveIntensity: 0.95 })
        );
        mesh.add(star);
        this.addGlowHalo(mesh, 0xffe07d, 2.2, 0, 0, 0, 0.6);
        this.scene.add(mesh);
        this.snowflakeMeshes.set(sf.id, mesh);
      }
      mesh.visible = sim.phase === "explore" && sf.revealed && !sf.collected;
      if (mesh.visible) {
        mesh.position.set(sf.x, sf.y + Math.sin(sim.elapsed * 3.2 + sf.x) * 0.22, sf.z);
        mesh.rotation.y = sim.elapsed * 1.8;
      }
    }
  }

  private createTargetMesh(t: InteractiveTarget): {
    group: THREE.Group;
    glowMat: THREE.MeshStandardMaterial;
  } {
    const group = new THREE.Group();
    let color = 0xffd24c;
    let emissive = 0x8a5b00;
    let geo: THREE.BufferGeometry;

    switch (t.kind) {
      case "snow_mound":
        color = 0xebf6ff;
        emissive = 0x6ba6ff;
        geo = new THREE.SphereGeometry(0.95, 12, 10);
        break;
      case "invitation":
        color = 0xfff3ca;
        emissive = 0xdf9e38;
        geo = new THREE.BoxGeometry(2, 1.3, 0.18);
        break;
      case "welcome_bell":
      case "bell": {
        color = 0xffd24c;
        emissive = 0xb87f00;
        // Sculpted flared golden Christmas bell via LatheGeometry!
        const bellPts = [
          new THREE.Vector2(0.08, 0.62),
          new THREE.Vector2(0.24, 0.56),
          new THREE.Vector2(0.36, 0.34),
          new THREE.Vector2(0.48, -0.05),
          new THREE.Vector2(0.68, -0.44),
          new THREE.Vector2(0.8, -0.58),
          new THREE.Vector2(0.72, -0.62)
        ];
        geo = new THREE.LatheGeometry(bellPts, 18);
        break;
      }
      case "porch_track":
        color = 0xffc857;
        emissive = 0xb56d00;
        geo = new THREE.CylinderGeometry(0.7, 0.7, 0.22, 14);
        break;
      case "trap_lever":
        color = 0xff4057;
        emissive = 0x991224;
        geo = new THREE.CylinderGeometry(0.28, 0.28, 1.75, 10);
        break;
      case "peace_table":
        color = 0xffe08a;
        emissive = 0x9e6300;
        geo = new THREE.BoxGeometry(1.9, 1.0, 1.3);
        break;
      case "frosted_lantern":
        color = 0x62e2ff;
        emissive = 0x1680b8;
        geo = new THREE.OctahedronGeometry(0.68, 0);
        break;
      case "music_rune":
        color = 0xff9ed2;
        emissive = 0xa83279;
        geo = new THREE.TorusGeometry(0.62, 0.16, 8, 16);
        break;
      case "star_pedestal":
        color = 0xdbeafe;
        emissive = 0x60a5fa;
        geo = new THREE.OctahedronGeometry(0.74, 0);
        break;
      case "toy_gear":
        color = 0xffd76a;
        emissive = 0xa86b00;
        geo = new THREE.TorusGeometry(0.74, 0.22, 8, 8);
        break;
      case "sleigh_latch":
        color = 0x8be2ff;
        emissive = 0x1b88c9;
        geo = new THREE.OctahedronGeometry(0.58, 0);
        break;
      case "grinch_cloud":
        color = 0x76eb6c;
        emissive = 0x2c8a28;
        geo = new THREE.SphereGeometry(0.82, 10, 8);
        break;
      case "grinch_cannon":
        color = 0xffd76a;
        emissive = 0xb56b00;
        geo = new THREE.TorusGeometry(0.95, 0.18, 8, 16);
        break;
    }

    const glowMat = new THREE.MeshStandardMaterial({
      color,
      emissive,
      emissiveIntensity: 0.65,
      roughness: 0.24,
      metalness: t.kind === "bell" || t.kind === "toy_gear" ? 0.45 : 0.1
    });
    const body = new THREE.Mesh(geo, glowMat);
    group.add(body);
    if (t.kind === "invitation") sealEnvelope(group);
    if (t.kind === "bell" && t.orderIndex) {
      const badge = this.createOverheadBadge("BELL " + t.orderIndex, ["#ff5869", "#ffcf54", "#62edff"][t.orderIndex - 1]);
      if (badge) {
        badge.position.set(0, -1.28, 0);
        group.add(badge);
      }
    }
    if (t.kind === "bell" || t.kind === "welcome_bell") {
      this.materials.reflect(glowMat);
      const clapper = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 8, 8),
        this.materials.gold
      );
      clapper.name = "clapper";
      clapper.position.y = -0.62;
      group.add(clapper);
    } else if (t.kind === "grinch_cloud") {
      // Fluffy multi-puff grumpy green storm cloud silhouette
      for (const [px, py, pz, pr] of [
        [-0.65, -0.1, 0.1, 0.58],
        [0.65, -0.1, -0.1, 0.58],
        [0, 0.35, 0, 0.55]
      ]) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(pr, 8, 8), glowMat);
        puff.position.set(px, py, pz);
        group.add(puff);
      }
    }
    this.addGlowHalo(group, color, 2.2, 0, 0, 0, 0.45);
    group.position.set(t.x, t.y, t.z);
    this.scene.add(group);
    return { group, glowMat };
  }

  private syncTargets(sim: ChristmasFpsSimulation): void {
    for (const t of sim.targets) {
      let entry = this.targetMeshes.get(t.id);
      if (!entry) {
        entry = this.createTargetMesh(t);
        this.targetMeshes.set(t.id, entry);
      }

      const show = t.visible && !(t.kind === "grinch_cloud" && t.activated) &&
        !(t.kind === "star_pedestal" && t.activated && !t.isRealStar && t.pulseTimer <= 0);
      entry.group.visible = show;
      if (!show) continue;

      entry.group.position.set(t.x, t.y, t.z);

      const isLocked = sim.aimTargetId === t.id || (sim.coopMode && sim.p2AimTargetId === t.id);
      const swing = t.pulseTimer > 0 ? Math.sin(sim.elapsed * 18) * 0.25 * Math.min(1, t.pulseTimer) : 0;
      entry.group.rotation.z = swing;
      if (t.kind === "bell" || t.kind === "welcome_bell") {
        const clapper = entry.group.getObjectByName("clapper");
        if (clapper) clapper.position.x = Math.sin(sim.elapsed*22-0.8)*Math.min(1,t.pulseTimer)*0.34;
      }
      if (t.kind !== "peace_table" && t.kind !== "snow_mound" && t.kind !== "invitation") {
        entry.group.rotation.y = sim.elapsed * (t.activated ? 2.6 : 0.85);
      }

      if (t.kind === "bell" && !t.activated && t.orderIndex === sim.bellNextOrder) {
        entry.glowMat.color.setHex(0xfff08a);
        entry.glowMat.emissive.setHex(0xffb700);
        entry.glowMat.emissiveIntensity = 1.35 + Math.sin(sim.elapsed * 7) * 0.35;
      } else if (t.kind === "bell") {
        entry.glowMat.color.setHex([0xff4852, 0xffce44, 0x52dbff][(t.orderIndex ?? 1) - 1]);
        entry.glowMat.emissive.copy(entry.glowMat.color);
        entry.glowMat.emissiveIntensity = t.activated ? 0.75 : 0.15;
      } else if (t.kind === "grinch_cloud") {
        entry.glowMat.color.setHex(t.revealed ? 0xffdc5a : 0x76eb6c);
        entry.glowMat.emissive.setHex(t.revealed ? 0xe68f11 : 0x2c8a28);
      } else if (t.kind === "frosted_lantern" && t.activated) {
        entry.glowMat.color.setHex(0xff922b);
        entry.glowMat.emissive.setHex(0xff5400);
        entry.glowMat.emissiveIntensity = 1.5;
      } else if (t.kind === "star_pedestal" && t.revealed) {
        entry.glowMat.color.setHex(t.isRealStar ? 0xffe066 : 0x52c44d);
        entry.glowMat.emissive.setHex(t.isRealStar ? 0xffb700 : 0x1f6e20);
        entry.glowMat.emissiveIntensity = t.isRealStar ? 1.6 : 0.4;
      } else {
        entry.glowMat.emissiveIntensity = t.activated ? 1.45 : isLocked ? 1.2 : 0.55;
      }

      const fading = t.kind === "star_pedestal" && t.activated && !t.isRealStar;
      entry.group.scale.setScalar(fading ? fade(t.pulseTimer, 0, 1.5) : isLocked ? 1.18 : t.activated ? 1.08 : 1.0);
    }
  }

  private syncSnowballs(sim: ChristmasFpsSimulation): void {
    const activeIds = new Set<number>();
    for (const ball of sim.snowballs) {
      activeIds.add(ball.id);
      let obj = this.snowballMeshes.get(ball.id);
      if (!obj) {
        if (ball.kind === "shovel_snow") {
          // Chunky 3-puff flying pile of snow flung from John's Snow Shovel!
          const clump = new THREE.Group();
          const mat = new THREE.MeshStandardMaterial({
            color: 0xf7fbff,
            emissive: 0x9bdcff,
            emissiveIntensity: 0.75,
            roughness: 0.65
          });
          for (const [ox, oy, oz, r] of [
            [0, 0, 0, 0.34],
            [-0.24, 0.08, 0.08, 0.24],
            [0.24, -0.06, -0.06, 0.22]
          ]) {
            const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), mat);
            puff.position.set(ox, oy, oz);
            clump.add(puff);
          }
          obj = clump;
        } else {
          obj = new THREE.Mesh(
            new THREE.SphereGeometry(ball.superCharged ? 0.36 : 0.28, 10, 8),
            new THREE.MeshStandardMaterial({
              color: ball.superCharged ? 0xfff3a8 : 0xffffff,
              emissive: ball.superCharged ? 0xffbf24 : 0x8be2ff,
              emissiveIntensity: 1.05
            })
          );
        }
        this.scene.add(obj);
        this.snowballMeshes.set(ball.id, obj);
      }
      obj.position.set(ball.x, ball.y, ball.z);
      if (sim.rainbowSnowTimer > 0 && obj instanceof THREE.Mesh) {
        const mat = obj.material as THREE.MeshStandardMaterial;
        mat.color.setHSL((sim.elapsed * 1.4 + ball.id * 0.17) % 1, 0.92, 0.65);
        mat.emissive.setHSL((sim.elapsed * 1.4 + ball.id * 0.17) % 1, 0.95, 0.52);
        mat.emissiveIntensity = 1.4;
      }
      if (ball.kind === "shovel_snow") {
        obj.rotation.x = sim.elapsed * 7;
        obj.rotation.y = sim.elapsed * 5;
      }
    }
    for (const [id, obj] of this.snowballMeshes) {
      if (!activeIds.has(id)) {
        this.scene.remove(obj);
        this.snowballMeshes.delete(id);
      }
    }
  }

  private syncGrinchTosses(sim: ChristmasFpsSimulation): void {
    const activeIds = new Set<number>();
    for (const item of sim.grinchTosses) {
      activeIds.add(item.id);
      let mesh = this.grinchTossMeshes.get(item.id);
      if (!mesh) {
        mesh = new THREE.Mesh(
          item.kind === "sock"
            ? new THREE.CylinderGeometry(0.22, 0.28, 0.65, 8)
            : new THREE.SphereGeometry(0.38, 10, 8),
          new THREE.MeshStandardMaterial({
            color: item.kind === "sock" ? 0xff4b5c : 0x8ff585,
            emissive: item.kind === "sock" ? 0x7a1220 : 0x267822,
            emissiveIntensity: 0.65
          })
        );
        this.scene.add(mesh);
        this.grinchTossMeshes.set(item.id, mesh);
      }
      mesh.position.set(item.x, item.y, item.z);
      mesh.rotation.x = sim.elapsed * 6;
      mesh.rotation.z = sim.elapsed * 4;
    }
    for (const [id, mesh] of this.grinchTossMeshes) {
      if (!activeIds.has(id)) {
        this.scene.remove(mesh);
        this.grinchTossMeshes.delete(id);
      }
    }
  }

  private animateSnowAndChimney(elapsed: number, dt: number): void {
    const storm = this.skyTheme === "rainbow_blizzard";
    const fall = storm ? 6.9 : this.skyTheme === "sunny_day" ? 1.92 : 2.7;
    this.snowLayers.forEach((layer, index) => {
      const count = this.quality.budget.snow[index];
      layer.geometry.setDrawRange(0, count);
      layer.visible = count > 0;
      if (!layer.visible) return;
      const attr = layer.geometry.getAttribute("position") as THREE.BufferAttribute;
      const span = [108, 52, 24][index];
      const minX = this.camera.position.x - span / 2;
      const minZ = this.camera.position.z - span / 2;
      for (let i = 0; i < count; i++) {
        const y = attr.getY(i) - fall * dt * (0.75 + (i % 7) * 0.075);
        const x = attr.getX(i) + Math.sin(elapsed * 1.4 + i) * (storm ? 3.3 : 0.72) * dt;
        const z = attr.getZ(i);
        attr.setXYZ(i, x - span * Math.floor((x - minX) / span), y < 0.4 ? y + 29 : y,
          z - span * Math.floor((z - minZ) / span));
      }
      attr.needsUpdate = true;
    });

    for (let i = 0; i < this.chimneyPuffs.length; i += 1) {
      const puff = this.chimneyPuffs[i];
      const cycle = (elapsed * 0.65 + i * 0.25) % 1;
      puff.position.y = 7.4 + cycle * 4.4;
      puff.position.x = 44 + cycle*(1.2+0.5*Math.sin(elapsed));
      puff.visible = !this.reducedEffects || i%2 === 0;
      puff.scale.setScalar(0.75 + cycle * 0.85);
    }

    for (let i = 0; i < this.minecraftTorchFlames.length; i += 1) {
      const flame = this.minecraftTorchFlames[i];
      const flicker = 0.88 + Math.sin(elapsed * 11 + i * 1.7) * 0.18;
      flame.scale.set(flicker, 0.9 + Math.cos(elapsed * 14 + i) * 0.22, flicker);
    }

    for (let i = 0; i < this.sakuraPetals.length; i += 1) {
      const petal = this.sakuraPetals[i];
      const cycle = (elapsed * 0.22 + i * 0.19) % 1;
      petal.position.y = 8.4 - cycle * 7.6;
      petal.position.x = (((i * 7) % 20) - 10) + Math.sin(elapsed * 1.6 + i) * 1.1;
      petal.rotation.x = elapsed * 2.1 + i;
      petal.rotation.z = elapsed * 1.4 + i * 0.7;
    }
  }

  private syncJumpSprings(sim: ChristmasFpsSimulation): void {
    const show = sim.phase === "explore" || sim.phase === "sleigh_tour";
    for (const sp of sim.jumpSprings) {
      let entry = this.jumpSpringMeshes.get(sp.id);
      if (!entry) {
        const group = new THREE.Group();
        group.position.set(sp.x, 0.06, sp.z);
        const base = new THREE.Mesh(
          new THREE.CylinderGeometry(1.05, 1.18, 0.24, 16),
          new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5, roughness: 0.4 })
        );
        base.position.y = 0.12;
        const coil = new THREE.Mesh(
          new THREE.TorusGeometry(0.55, 0.11, 8, 16),
          new THREE.MeshStandardMaterial({ color: 0xffd76a, metalness: 0.7, roughness: 0.25 })
        );
        coil.rotation.x = Math.PI / 2;
        coil.position.y = 0.38;

        const topPad = new THREE.Group();
        topPad.position.y = 0.56;
        const padDisc = new THREE.Mesh(
          new THREE.CylinderGeometry(1.0, 0.96, 0.24, 18),
          new THREE.MeshStandardMaterial({
            color: 0xe11d48,
            emissive: 0x9f1239,
            emissiveIntensity: 0.5,
            roughness: 0.3
          })
        );
        const starRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.56, 0.09, 6, 16),
          new THREE.MeshStandardMaterial({
            color: 0xffd76a,
            emissive: 0xffb700,
            emissiveIntensity: 0.85
          })
        );
        starRing.rotation.x = Math.PI / 2;
        starRing.position.y = 0.13;
        topPad.add(padDisc, starRing);

        group.add(base, coil, topPad);
        this.addGlowHalo(group, 0xff4b5c, 2.6, 0, 0.65, 0, 0.42);
        this.scene.add(group);
        entry = { group, topPad };
        this.jumpSpringMeshes.set(sp.id, entry);
      }
      entry.group.visible = show;
      const bounceOffset = sp.bounceTimer > 0 ? Math.sin(sp.bounceTimer * 18) * 0.28 : 0;
      entry.topPad.position.y = 0.56 + bounceOffset;
    }
  }

  private syncSnowmanPads(sim: ChristmasFpsSimulation): void {
    const show = sim.phase === "explore" || sim.phase === "sleigh_tour";
    for (const pad of sim.snowmanPads) {
      let entry = this.snowmanPadMeshes.get(pad.id);
      if (!entry) {
        const group = new THREE.Group();
        group.position.set(pad.x, 0.05, pad.z);
        const snowMat = new THREE.MeshStandardMaterial({ color: 0xf7fbff, roughness: 0.78 });
        const scarfMat = new THREE.MeshStandardMaterial({ color: 0xd92638, roughness: 0.5 });
        const hatMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65 });
        const carrotMat = new THREE.MeshStandardMaterial({ color: 0xff7b29, roughness: 0.45 });
        const stickMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.85 });

        const ring = new THREE.Mesh(
          new THREE.RingGeometry(1.15, 1.48, 22),
          new THREE.MeshBasicMaterial({
            color: 0x62e2ff,
            transparent: true,
            opacity: 0.7,
            side: THREE.DoubleSide
          })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = 0.06;
        group.add(ring);

        // Stage 1: Giant rolled snowball base
        const stage1 = new THREE.Mesh(new THREE.SphereGeometry(0.84, 14, 12), snowMat);
        stage1.position.y = 0.76;
        stage1.castShadow = true;

        // Stage 2: Middle torso + festive red scarf + stick arms
        const stage2 = new THREE.Group();
        const mid = new THREE.Mesh(new THREE.SphereGeometry(0.6, 14, 12), snowMat);
        mid.position.y = 1.78;
        mid.castShadow = true;
        const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.1, 8, 14), scarfMat);
        scarf.rotation.x = Math.PI / 2;
        scarf.position.y = 2.22;
        const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.95, 6), stickMat);
        armL.position.set(-0.78, 1.92, 0);
        armL.rotation.z = 1.1;
        const armR = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.95, 6), stickMat);
        armR.position.set(0.78, 1.92, 0);
        armR.rotation.z = -1.1;
        stage2.add(mid, scarf, armL, armR);

        // Stage 3: Smiling head + carrot nose + top hat!
        const stage3 = new THREE.Group();
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 12), snowMat);
        head.position.y = 2.58;
        head.castShadow = true;
        const nose = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.42, 6), carrotMat);
        nose.rotation.x = Math.PI / 2;
        nose.position.set(0, 2.58, 0.48);
        const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.09, 14), hatMat);
        brim.position.y = 2.94;
        const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.35, 0.52, 14), hatMat);
        crown.position.y = 3.22;
        stage3.add(head, nose, brim, crown);

        group.add(stage1, stage2, stage3);
        this.scene.add(group);
        entry = { group, stage1, stage2, stage3 };
        this.snowmanPadMeshes.set(pad.id, entry);
      }

      entry.group.visible = show;
      entry.stage1.visible = pad.stage >= 1;
      entry.stage2.visible = pad.stage >= 2;
      entry.stage3.visible = pad.stage >= 3;
      if (pad.stage >= 3) {
        entry.group.position.y = 0.05 + Math.abs(Math.sin(sim.elapsed * 3.8 + pad.x)) * 0.14;
      } else {
        entry.group.position.y = 0.05;
      }
    }
  }

  private syncGiftBoxes(sim: ChristmasFpsSimulation): void {
    const ribbonMat = this.materials.ribbons;
    for (const box of sim.giftBoxes) {
      let entry = this.giftBoxMeshes.get(box.id);
      if (!entry) {
        const group = new THREE.Group();
        group.position.set(box.x, 0.12, box.z);
        group.rotation.y = box.angle;

        const bodyMat = new THREE.MeshStandardMaterial({ color: box.color, roughness: 0.42 });
        const baseMesh = new THREE.Mesh(new THREE.BoxGeometry(box.width, box.height, box.width), bodyMat);
        baseMesh.position.y = box.height / 2;
        baseMesh.castShadow = true;
        const rib1 = new THREE.Mesh(
          new THREE.BoxGeometry(box.width + 0.04, box.height + 0.02, 0.12),
          ribbonMat
        );
        rib1.position.y = box.height / 2;
        const rib2 = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, box.height + 0.02, box.width + 0.04),
          ribbonMat
        );
        rib2.position.y = box.height / 2;

        // Separate animated gift lid + festive bow!
        const lid = new THREE.Group();
        lid.position.set(0, box.height, 0);
        const lidTop = new THREE.Mesh(
          new THREE.BoxGeometry(box.width + 0.08, 0.14, box.width + 0.08),
          bodyMat
        );
        lidTop.position.y = 0.07;
        lidTop.castShadow = true;
        const bowA = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.045, 6, 12), ribbonMat);
        bowA.position.set(-0.12, 0.24, 0);
        bowA.rotation.y = Math.PI / 4;
        const bowB = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.045, 6, 12), ribbonMat);
        bowB.position.set(0.12, 0.24, 0);
        bowB.rotation.y = -Math.PI / 4;
        lid.add(lidTop, bowA, bowB);

        const halo = this.addGlowHalo(group, 0xffe066, 2.2, 0, box.height + 0.35, 0, 0.36);
        group.add(baseMesh, rib1, rib2, lid, this.createContactShadow(box.width));
        this.scene.add(group);
        entry = { group, lid, halo };
        this.giftBoxMeshes.set(box.id, entry);
      }

      if (box.opened) {
        const t = box.openAnim;
        entry.lid.position.set(0, box.height + Math.sin(t * Math.PI) * 1.35 + t * 0.25, -t * 0.55);
        entry.lid.rotation.x = -t * 1.45;
        entry.lid.rotation.y = t * Math.PI;
        entry.halo.material.opacity = 0.12;
      } else {
        entry.lid.position.set(0, box.height, 0);
        entry.lid.rotation.set(0, 0, 0);
        entry.halo.material.opacity = 0.35 + Math.sin(sim.elapsed * 4 + box.angle) * 0.14;
      }
    }
  }

  private resolveAntiClipCamera(
    originX: number,
    originZ: number,
    desiredX: number,
    desiredZ: number,
    desiredY: number,
    checkVillageBounds: boolean
  ): { x: number; y: number; z: number } {
    const dx = desiredX - originX;
    const dz = desiredZ - originZ;
    let safeT = 1.0;
    let clamped = false;

    const samples = 8;
    for (let i = 2; i <= samples; i += 1) {
      const t = i / samples;
      const sx = originX + dx * t;
      const sz = originZ + dz * t;
      let blocked = false;
      for (const col of COLLIDERS) {
        if (Math.hypot(sx - col.x, sz - col.z) < col.radius + 0.65) {
          blocked = true;
          break;
        }
      }
      if (!blocked && checkVillageBounds && Math.hypot(sx, sz) > VILLAGE_RADIUS + 3.5) {
        blocked = true;
      }
      if (blocked) {
        safeT = Math.max(0.32, (i - 1) / samples);
        clamped = true;
        break;
      }
    }

    this.lastCameraClipClamped = clamped;
    return {
      x: originX + dx * safeT,
      y: clamped ? desiredY + 0.42 : desiredY,
      z: originZ + dz * safeT
    };
  }

  private updateFootprints(sim: ChristmasFpsSimulation, dt: number): void {
    if (sim.phase === "explore" || sim.phase === "grinch_showdown") {
      const actors = [sim, sim.brotherPose, sim.saberPose, sim.puppyPose];
      actors.forEach((pose, i) => {
        if ((i === 3 && !sim.puppyUnlocked) || (i > 0 && this.reducedEffects) ||
            sim.saberRideActive || sim.photoMode) return;
        const previous = this.tracks[i];
        if ((i===0 && sim.jumpY>0) || (i===1 && sim.p2JumpY>0)) {
          previous.x = pose.x;
          previous.z = pose.z;
          return;
        }
        const ice = i<2 && onRink(pose.x,pose.z);
        const dx = pose.x-previous.x, dz = pose.z-previous.z;
        const moved = Math.hypot(dx,dz);
        const heading = ice ? Math.atan2(dx,-dz) : pose.yaw;
        if (moved < (i < 2 ? 1.35 : 1.1)) return;
        previous.x = pose.x;
        previous.z = pose.z;
        previous.left = !previous.left;
        if (moved > 7) return;
        const side = (previous.left ? -1 : 1) * (i < 2 ? 0.22 : 0.13);
        const fp = this.idlePrints.pop() ?? {
          mesh: new THREE.Mesh(this.printShape, new THREE.MeshBasicMaterial({
            color: 0x587eae, transparent: true, depthWrite: false
          })), life: 0, maxLife: 7
        };
        const mat = fp.mesh.material as THREE.MeshBasicMaterial;
        const map = i < 2 ? null : this.pawTex;
        if (mat.map !== map) {
          mat.map = map;
          mat.needsUpdate = true;
        }
        fp.life = 0;
        if (ice) fp.mesh.scale.set(0.044,1.33,1);
        else fp.mesh.scale.set(i < 2 ? 0.28 : i === 2 ? 0.47 : 0.32, i === 3 ? 0.32 : 0.48, 1);
        fp.mesh.rotation.set(-Math.PI / 2, 0, -heading);
        fp.mesh.position.set(pose.x + Math.cos(heading)*side,bootFloor(pose.x,pose.z)+0.018,
          pose.z + Math.sin(heading)*side);
        this.scene.add(fp.mesh);
        this.footprints.push(fp);
        if (this.footprints.length > 44) {
          const oldest = this.footprints.shift()!;
          this.scene.remove(oldest.mesh);
          this.idlePrints.push(oldest);
        }
      });
    }

    const alive: FootprintDecal[] = [];
    for (const fp of this.footprints) {
      fp.life += dt;
      if (fp.life >= fp.maxLife) {
        this.scene.remove(fp.mesh);
        this.idlePrints.push(fp);
        continue;
      }
      (fp.mesh.material as THREE.MeshBasicMaterial).opacity = 0.52 * (1 - fp.life / fp.maxLife);
      alive.push(fp);
    }
    this.footprints = alive;
  }

  private computeBlinkScaleY(elapsed: number, phaseOffset: number): number {
    const cycle = (elapsed + phaseOffset) % 3.8;
    if (cycle < 0.16) {
      return 1.0 - Math.sin((cycle / 0.16) * Math.PI) * 0.88;
    }
    return 1.0;
  }

  private addFairytaleCottageDetails(
    parent: THREE.Group,
    opts: {
      width: number;
      height: number;
      depth: number;
      includeDoor: boolean;
      wreathY: number;
    }
  ): void {
    const { width, height, depth, includeDoor, wreathY } = opts;
    const frontZ = depth / 2;
    const timberMat = new THREE.MeshStandardMaterial({ color: 0x4a2c16, roughness: 0.88 });
    const icicleMat = new THREE.MeshStandardMaterial({
      color: 0xdff6ff,
      emissive: 0x62d4ff,
      emissiveIntensity: 0.35,
      roughness: 0.12,
      transparent: true,
      opacity: 0.82
    });
    const hollyMat = new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.65 });
    const berryMat = new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      emissive: 0x9f1239,
      emissiveIntensity: 0.55
    });
    const goldKnobMat = new THREE.MeshStandardMaterial({
      color: 0xffd76a,
      metalness: 0.65,
      roughness: 0.25
    });

    // 1. Protruding dark-timber 3D eaves beams across front & back rooflines
    for (const ez of [frontZ + 0.12, -(frontZ + 0.12)]) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(width + 0.7, 0.24, 0.28), timberMat);
      beam.position.set(0, height - 0.04, ez);
      beam.castShadow = true;
      parent.add(beam);
    }

    // 2. Translucent hanging 3D crystal icicles along front eaves
    const icicleCount = Math.max(5, Math.floor(width * 1.15));
    for (let i = 0; i < icicleCount; i += 1) {
      const t = i / (icicleCount - 1);
      const ix = -width * 0.48 + t * width * 0.96;
      const len = 0.42 + (i % 3) * 0.22;
      const icicle = new THREE.Mesh(new THREE.ConeGeometry(0.065, len, 5), icicleMat);
      icicle.rotation.x = Math.PI;
      icicle.position.set(ix, height - 0.16 - len * 0.5, frontZ + 0.22);
      parent.add(icicle);
    }

    // 3. Catenary sagging festoon string lights with colorful glowing bulbs
    const halfSpan = width * 0.52;
    const wireCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-halfSpan, height - 0.1, frontZ + 0.28),
      new THREE.Vector3(-halfSpan * 0.48, height - 0.48, frontZ + 0.34),
      new THREE.Vector3(0, height - 0.18, frontZ + 0.28),
      new THREE.Vector3(halfSpan * 0.48, height - 0.48, frontZ + 0.34),
      new THREE.Vector3(halfSpan, height - 0.1, frontZ + 0.28)
    ]);
    const wire = new THREE.Mesh(
      new THREE.TubeGeometry(wireCurve, 22, 0.025, 5, false),
      new THREE.MeshBasicMaterial({ color: 0x1e293b })
    );
    parent.add(wire);

    const bulbPalette = [0xff4b5c, 0xffd76a, 0x38bdf8, 0x4ade80, 0xff9ed2];
    const bulbCount = 9;
    for (let i = 0; i < bulbCount; i += 1) {
      const pt = wireCurve.getPoint(i / (bulbCount - 1));
      const col = bulbPalette[i % bulbPalette.length];
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.09, 6, 6),
        new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.45 })
      );
      bulb.position.set(pt.x, pt.y - 0.08, pt.z);
      parent.add(bulb);
    }

    // 4. Optional 3D wooden front door + snow-dusted doorstep + golden doorknob
    if (includeDoor) {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.38, 0.18), timberMat);
      frame.position.set(0, 1.19, frontZ + 0.06);
      const doorPanel = new THREE.Mesh(
        new THREE.BoxGeometry(1.24, 2.2, 0.22),
        new THREE.MeshStandardMaterial({ color: 0x7c3f1d, roughness: 0.78 })
      );
      doorPanel.position.set(0, 1.12, frontZ + 0.08);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), goldKnobMat);
      knob.position.set(0.42, 1.08, frontZ + 0.22);
      const step = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.26, 0.75), timberMat);
      step.position.set(0, 0.13, frontZ + 0.42);
      parent.add(frame, doorPanel, knob, step);
    }

    // 5. 3D Holly Christmas Wreath with red ribbon bow & berries!
    const wreath = new THREE.Group();
    wreath.position.set(0, wreathY, frontZ + 0.24);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.12, 8, 16), hollyMat);
    wreath.add(ring);
    const bow = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.16, 0.14), berryMat);
    bow.position.set(0, -0.44, 0.06);
    wreath.add(bow);
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2;
      const berry = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), berryMat);
      berry.position.set(Math.cos(a) * 0.44, Math.sin(a) * 0.44, 0.1);
      wreath.add(berry);
    }
    parent.add(wreath);

    this.fairytaleDetailCount += 1;
  }

  private initGlbOverrides(): void {
    const slotTargets: Partial<Record<GlbModelSlot, GlbSlotTarget>> = {};
    if (this.saberRig) {
      slotTargets.saber = { container: this.saberRig.group, defaultHeight: 1.35 };
    }
    if (this.santaSleighGroup) {
      slotTargets.sleigh = { container: this.santaSleighGroup, defaultHeight: 2.4 };
    }

    const charHeights: Partial<Record<GlbModelSlot, number>> = {
      rudolph: 2.9,
      hippo: 2.7,
      santa: 3.0,
      grinch: 3.5,
      charmander: 2.1,
      jigglypuff: 1.9,
      mewtwo: 2.8,
      pikachu: 1.75,
      eevee: 1.55,
      tom: 2.3,
      jerry: 1.6
    };
    for (const [id, rig] of this.sculptedCharacters) {
      if (id === "snow_golem") continue;
      const slot = id as GlbModelSlot;
      slotTargets[slot] = { container: rig.group, defaultHeight: charHeights[slot] ?? 2.3 };
    }
    for (const [id, rig] of this.sonicRigs) {
      slotTargets[id] = { container: rig.group, defaultHeight: 2.2 };
    }

    void loadGlbManifest().then((manifest) =>
      applyGlbOverrides(manifest, slotTargets).then((loaded) => {
        this.glbLoadedSlots = loaded;
      })
    );
  }

  private updateSaberSpeechBubble(text: string | null): void {
    if (!this.saberBubbleSprite || !this.saberBubbleCanvas || !this.saberBubbleTex) return;
    if (!text) {
      this.saberBubbleSprite.visible = false;
      return;
    }
    this.saberBubbleSprite.visible = true;
    if (text === this.lastSaberBubbleText) return;
    this.lastSaberBubbleText = text;

    const ctx = this.saberBubbleCanvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, 512, 144);
    ctx.fillStyle = "rgba(255, 252, 240, 0.96)";
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.roundRect(14, 12, 484, 96, 36);
    ctx.fill();
    ctx.stroke();

    // Cute speech bubble pointer triangle at bottom center
    ctx.beginPath();
    ctx.moveTo(234, 106);
    ctx.lineTo(256, 134);
    ctx.lineTo(278, 106);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#1e293b";
    ctx.font = "bold 34px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 256, 62);
    this.saberBubbleTex.needsUpdate = true;
  }

  private updatePuppySpeechBubble(text: string | null): void {
    if (!this.puppyBubbleSprite || !this.puppyBubbleCanvas || !this.puppyBubbleTex) return;
    if (!text) {
      this.puppyBubbleSprite.visible = false;
      return;
    }
    this.puppyBubbleSprite.visible = true;
    if (text === this.lastPuppyBubbleText) return;
    this.lastPuppyBubbleText = text;

    const ctx = this.puppyBubbleCanvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, 512, 144);
    ctx.fillStyle = "rgba(240, 249, 255, 0.96)";
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.roundRect(14, 12, 484, 96, 36);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(234, 106);
    ctx.lineTo(256, 134);
    ctx.lineTo(278, 106);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 34px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 256, 62);
    this.puppyBubbleTex.needsUpdate = true;
  }

  private createOverheadBadge(label: string, accent: string): THREE.Sprite | null {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 220;
    canvas.height = 56;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "rgba(10, 22, 46, 0.88)";
    ctx.strokeStyle = accent;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(8, 8, 204, 40, 20);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 24px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, 110, 29);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })
    );
    sprite.scale.set(1.85, 0.46, 1);
    return sprite;
  }

  private buildHatWardrobe(
    coatMat: THREE.Material,
    whiteTrim: THREE.Material,
    baseY: number
  ): Record<HeroHatId, THREE.Group> {
    // 1. Default Cozy Winter Beanie
    const beanie = new THREE.Group();
    const brim = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.075, 8, 16), whiteTrim);
    brim.rotation.x = Math.PI / 2;
    brim.position.y = baseY;
    const knit = new THREE.LatheGeometry([
      new THREE.Vector2(0.291,0), new THREE.Vector2(0.314,0.069),
      new THREE.Vector2(0.303,0.137), new THREE.Vector2(0.284,0.209),
      new THREE.Vector2(0.24,0.285), new THREE.Vector2(0.155,0.356),
      new THREE.Vector2(0.048,0.384), new THREE.Vector2(0,0.389)
    ],24);
    const cap = new THREE.Mesh(knit,coatMat);
    cap.position.y = baseY;
    cap.rotation.x = -0.14;
    cap.castShadow = true;
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.115,14,10),whiteTrim);
    pom.position.set(0,baseY+0.444,-0.07);
    beanie.add(brim,cap,pom);

    // 2. Plush Jolly Santa Hat
    const santa = new THREE.Group();
    const santaRed = new THREE.MeshStandardMaterial({ color: 0xd92032, roughness: 0.45 });
    const sBrim = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.095, 8, 16), whiteTrim);
    sBrim.rotation.x = Math.PI / 2;
    sBrim.position.y = baseY;
    const sCone = new THREE.Mesh(new THREE.ConeGeometry(0.31, 0.62, 12), santaRed);
    sCone.position.set(0.08, baseY + 0.28, -0.06);
    sCone.rotation.z = -0.26;
    sCone.castShadow = true;
    const sPom = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), whiteTrim);
    sPom.position.set(0.24, baseY + 0.56, -0.08);
    santa.add(sBrim, sCone, sPom);
    santa.visible = false;

    // 3. Cute Yellow Pikachu Ears Hood!
    const pikachu = new THREE.Group();
    const pikaYellow = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0x854d0e,
      emissiveIntensity: 0.16,
      roughness: 0.45
    });
    const earTip = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.5 });
    const hood = new THREE.Mesh(
      new THREE.SphereGeometry(0.31, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58),
      pikaYellow
    );
    hood.position.y = baseY - 0.08;
    pikachu.add(hood);
    for (const side of [-1, 1]) {
      const ear = new THREE.Group();
      ear.position.set(side * 0.18, baseY + 0.18, 0);
      ear.rotation.z = -side * 0.42;
      const base = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.48, 8), pikaYellow);
      base.position.y = 0.2;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.18, 8), earTip);
      tip.position.y = 0.4;
      ear.add(base, tip);
      pikachu.add(ear);
    }
    pikachu.visible = false;

    // 4. Glowing Minecraft Enchanted Diamond Helmet!
    const diamond = new THREE.Group();
    const diaMat = new THREE.MeshStandardMaterial({
      color: 0x38e8ff,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.85,
      metalness: 0.45,
      roughness: 0.2
    });
    const topBox = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.28, 0.66), diaMat);
    topBox.position.y = baseY + 0.12;
    topBox.castShadow = true;
    const noseBridge = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.2, 0.1), diaMat);
    noseBridge.position.set(0, baseY - 0.04, 0.31);
    const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.28, 0.58), diaMat);
    sideL.position.set(-0.3, baseY - 0.08, -0.02);
    const sideR = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.28, 0.58), diaMat);
    sideR.position.set(0.3, baseY - 0.08, -0.02);
    const backGuard = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.32, 0.1), diaMat);
    backGuard.position.set(0, baseY - 0.08, -0.3);
    diamond.add(topBox, noseBridge, sideL, sideR, backGuard);
    diamond.visible = false;

    // 5. Luke's Pink-Scarf Penguin Earmuffs & Orange-Red Striped Crest!
    const penguin = new THREE.Group();
    const pPink = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.48 });
    const pOrange = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.55 });
    const pRed = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.55 });
    const pGray = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.52 });
    const pBand = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.048, 8, 16, Math.PI), pGray);
    pBand.position.y = baseY;
    penguin.add(pBand);
    for (const side of [-1, 1]) {
      const muff = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), pGray);
      muff.position.set(side * 0.31, baseY - 0.04, 0);
      const pad = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), pPink);
      pad.position.set(side * 0.29, baseY - 0.04, 0.04);
      penguin.add(muff, pad);
    }
    for (let c = -2; c <= 2; c += 1) {
      const tuft = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.055, 0.22, 4, 8),
        Math.abs(c) % 2 === 0 ? pOrange : pRed
      );
      tuft.position.set(c * 0.08, baseY + 0.34, 0);
      tuft.rotation.z = -c * 0.15;
      penguin.add(tuft);
    }
    penguin.visible = false;

    return {
      beanie,
      santa,
      pikachu_ears: pikachu,
      diamond_helmet: diamond,
      penguin_scarf: penguin
    };
  }
}
