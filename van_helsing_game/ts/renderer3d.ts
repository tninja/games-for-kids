import * as THREE from "three";
import { VanHelsingModelLoader3D } from "./assetLoader3d";
import { sampleBoomerangPosition } from "./ballistics";
import { computeDualViewCameraPose } from "./camera3d";
import type { VanHelsingSimulation } from "./game";
import { VanHelsingPostFx3D } from "./postfx3d";
import { computeMirrorReflectionZ } from "./setpieces";
import { HunterStrideController, type HunterAnimRig } from "./locomotion3d";
import {
  buildAnnaValerious,
  buildArmoryPortcullis,
  buildBelfryBell,
  buildCandelabra,
  buildCardinalJinette,
  buildCarpathianPine,
  buildConfessionalBooth,
  buildCurePedestalRig,
  buildDraculaRig,
  buildDwergiTinkerRig,
  buildFrankensteinMonster,
  buildFriarCarl,
  buildGargoyleTarget,
  buildGothicBrazier,
  buildGothicStreetLamp,
  buildGrappleAnchorVisual,
  buildLightningCoilRig,
  buildMarketStall,
  buildMrHydeRig,
  buildRooftopGargoyle,
  buildSacredRelicPedestal,
  buildStagecoachRig,
  buildSupplyCrate,
  buildVampireBrideRig,
  buildVanHelsingRig,
  buildVillageWell,
  buildWeaponRackPedestal,
  buildWerewolfRig,
  type ConfessionalBoothRig,
  type DraculaRig,
  type HydeRig,
  type SacredRelicRig,
  type VampireBrideRig,
  type WerewolfRig
} from "./models3d";
import {
  createBloodMoonSkyTexture,
  createBlueprintParchmentTexture,
  createClockDialTexture,
  createCobblestoneTexture,
  createConfessionalLatticeTexture,
  createCrimsonCarpetTexture,
  createFrozenMirrorTexture,
  createGothicEnvTexture,
  createGothicStoneNormalTexture,
  createGothicStoneTexture,
  createRoseWindowTexture,
  createStainedLancetTexture,
  createStormSkyDomeTexture,
  createTimberPlasterTexture,
  createVaticanMarbleTexture,
  createWetSlateNormalTexture,
  createWetSlateRoughnessTexture,
  createWetSlateTexture
} from "./textures3d";
import type { CameraPose, SimEvent, WeaponId, ZoneId } from "./types";
import { FirstPersonViewmodel3D } from "./viewmodel3d";
import {
  BUDAPEST_EXIT_POS,
  BUDAPEST_MIRROR_POS,
  CARRIAGE_COACH_POS,
  CARRIAGE_CRATE_SPAWNS,
  CARRIAGE_EXIT_POS,
  CARRIAGE_NITRO_POS,
  CASTLE_COIL_POSITIONS,
  CASTLE_CRATE_SPAWNS,
  CASTLE_MURAL_POS,
  CASTLE_PORTAL_POS,
  CASTLE_SPIRE_GATE_POS,
  PARIS_BELL_POS,
  PARIS_CRATE_SPAWNS,
  PARIS_GRAPPLE_ANCHORS,
  PROLOGUE_ESCAPE_POS,
  PROLOGUE_GRAPPLE_ANCHORS,
  SPIRE_CURE_PEDESTAL_POS,
  VATICAN_ALTAR_POS,
  VATICAN_CARL_POS,
  VATICAN_CONFESSION_POS,
  VATICAN_DEPART_POS,
  VATICAN_GARGOYLE_POS,
  VILLAGE_CARL_WORKSHOP_POS,
  VILLAGE_COACH_POS,
  VILLAGE_CRATE_SPAWNS,
  VILLAGE_GRAPPLE_ANCHORS,
  VILLAGE_NORTH_GATE_POS,
  WEAPON_RACKS,
  WEAPON_SPECS,
  WINDMILL_CRATE_SPAWNS,
  WINDMILL_EXIT_POS,
  WINDMILL_SWITCH_1_POS,
  WINDMILL_SWITCH_2_POS,
  WALKABLE_SURFACES,
  WORLD_COLLIDERS,
  WORLD_RELIC_PEDESTALS
} from "./world";

interface DebrisChunk {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
  life: number;
  duration: number;
}

interface RainRipple {
  mesh: THREE.Mesh;
  age: number;
  duration: number;
}

interface ProjectedPoint {
  x: number;
  y: number;
  visible: boolean;
  inFront: boolean;
}

export class VanHelsingRenderer3D {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(68, 16 / 9, 0.08, 220);
  readonly webglAvailable: boolean;
  lastCameraPose: CameraPose | null = null;

  private renderer: THREE.WebGLRenderer | null = null;
  private parisEnvMap: THREE.Texture | null = null;
  private vaticanEnvMap: THREE.Texture | null = null;
  private width = 1280;
  private height = 720;
  private activeZone: ZoneId | null = null;

  // Multi-layer gothic lighting
  private hemiLight = new THREE.HemisphereLight(0x7aa4e0, 0x24304a, 1.35);
  private dirLight = new THREE.DirectionalLight(0xdbeafe, 1.85);
  private fillLight = new THREE.DirectionalLight(0xffb86b, 0.55);
  private lightningLight = new THREE.DirectionalLight(0xe0f2fe, 0);
  private heroRimLight = new THREE.PointLight(0xd8e9ff, 3.6, 11, 1.5);

  // Player & 1P viewmodel (Human Hunter + Playable Silver Moon Werewolf!)
  private heroRig: HunterAnimRig;
  private wolfHeroRig: WerewolfRig;
  private strideCtrl = new HunterStrideController();
  private viewmodel = new FirstPersonViewmodel3D();

  // Zone groups & animated props
  private parisGroup = new THREE.Group();
  private vaticanGroup = new THREE.Group();
  private transylvaniaGroup = new THREE.Group();
  private windmillGroup = new THREE.Group();
  private prologueGroup = new THREE.Group();
  private prologueFirePlane: THREE.Mesh | null = null;
  private carriageGroup = new THREE.Group();
  private budapestGroup = new THREE.Group();
  private castleGalleryGroup = new THREE.Group();
  private draculaSpireGroup = new THREE.Group();
  private skyDome: THREE.Mesh | null = null;
  private bloodSkyDome: THREE.Mesh | null = null;
  private hydeRig: HydeRig;
  private bellGroup: THREE.Group;

  // Phase 2 animated landmarks, allies & boss rigs
  private windmillBlades: THREE.Group | null = null;
  private dynamoSwitch1Mat: THREE.MeshBasicMaterial | null = null;
  private dynamoSwitch2Mat: THREE.MeshBasicMaterial | null = null;
  private icePortalMesh: THREE.Mesh | null = null;
  private clockHandGroup: THREE.Group | null = null;
  private curePedestal: { group: THREE.Group; vial: THREE.Mesh; beam: THREE.Mesh } | null = null;
  private annaRig: THREE.Group;
  private carlFieldRig: THREE.Group;
  private monsterRig: THREE.Group;
  private marishkaRig: VampireBrideRig;
  private aleeraRig: VampireBrideRig;
  private veronaRig: VampireBrideRig;
  private velkanRig: WerewolfRig;
  private draculaRig: DraculaRig;
  private dwergiRigs: THREE.Group[] = [];
  private broodRigs: VampireBrideRig[] = [];
  private coilVisuals = new Map<string, { group: THREE.Group; orb: THREE.Mesh; light: THREE.PointLight }>();
  private coilTetherLines: THREE.Line[] = [];
  private windmillArcLine: THREE.Line | null = null;
  private bellSwing = 0;
  private rainLines: THREE.LineSegments | null = null;
  private rainVel: Float32Array = new Float32Array(0);
  private braziers: { flame: THREE.Group; light: THREE.PointLight }[] = [];
  private candelabras: { light: THREE.PointLight }[] = [];
  private armoryGears: THREE.Mesh[] = [];
  private armoryGateGroup: THREE.Group | null = null;
  private confessionalRig: ConfessionalBoothRig | null = null;
  private armoryShowcaseLight = new THREE.PointLight(0xffe599, 0, 12, 1.3);
  private cinematicCamPos = new THREE.Vector3();
  private cinematicLookPos = new THREE.Vector3();
  private cinematicInitialized = false;
  private gargoyleGroup: THREE.Group;
  private departPortalMat: THREE.MeshBasicMaterial | null = null;
  private weaponRackVisuals: {
    weaponId: WeaponId;
    showcase: THREE.Group;
    beaconMat: THREE.MeshBasicMaterial;
  }[] = [];

  // Pooled dynamic VFX
  private tracerMeshes: THREE.Mesh[] = [];
  private bladeMesh: THREE.Mesh;
  private boulderMeshes: THREE.Mesh[] = [];
  private hazardRingMeshes: THREE.Mesh[] = [];
  private impactMeshes: THREE.Mesh[] = [];
  private guideWisps: THREE.Mesh[] = [];
  private crateVisuals = new Map<string, THREE.Group>();
  private postFx: VanHelsingPostFx3D;
  readonly modelLoader = new VanHelsingModelLoader3D();
  private carriageCoachMesh: THREE.Group | null = null;
  private carriageScrollProps: THREE.Object3D[] = [];
  private nitroBarrelGroup: THREE.Group | null = null;
  private muralShrineRing: THREE.Mesh | null = null;
  private ballroomGuestMeshes = new Map<string, THREE.Group>();
  private ballroomMirrorMeshes = new Map<string, THREE.Group>();
  private relicVisuals = new Map<string, SacredRelicRig>();
  private grappleVisuals: { id: string; group: THREE.Group; ringMat: THREE.MeshBasicMaterial }[] = [];
  private grappleCable: THREE.Line;
  private lightningBolt: THREE.Line;
  private debrisPool: DebrisChunk[] = [];
  private rainRipples: RainRipple[] = [];

  constructor(canvas: HTMLCanvasElement | null) {
    let glOk = false;
    if (canvas && typeof window !== "undefined") {
      try {
        this.renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: true,
          powerPreference: "high-performance"
        });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.28;
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        glOk = true;
      } catch {
        this.renderer = null;
        glOk = false;
      }
    }
    this.webglAvailable = glOk;
    this.postFx = new VanHelsingPostFx3D(this.renderer, this.scene, this.camera);

    // Generate procedural PBR reflection maps so silver, brass, and wet slate gleam vividly
    if (this.renderer && glOk) {
      const pmrem = new THREE.PMREMGenerator(this.renderer);
      const parisTex = createGothicEnvTexture(false);
      const vatTex = createGothicEnvTexture(true);
      if (parisTex) {
        this.parisEnvMap = pmrem.fromEquirectangular(parisTex).texture;
        parisTex.dispose();
      }
      if (vatTex) {
        this.vaticanEnvMap = pmrem.fromEquirectangular(vatTex).texture;
        vatTex.dispose();
      }
      pmrem.dispose();
    }

    // Configure lighting & shadows
    this.dirLight.position.set(16, 26, 18);
    this.dirLight.castShadow = true;
    this.dirLight.shadow.mapSize.set(1024, 1024);
    this.dirLight.shadow.camera.near = 2;
    this.dirLight.shadow.camera.far = 80;
    const sc = 26;
    this.dirLight.shadow.camera.left = -sc;
    this.dirLight.shadow.camera.right = sc;
    this.dirLight.shadow.camera.top = sc;
    this.dirLight.shadow.camera.bottom = -sc;
    this.dirLight.shadow.bias = -0.0005;

    this.fillLight.position.set(-14, 12, -16);
    this.lightningLight.position.set(-14, 34, -20);
    this.scene.add(
      this.hemiLight,
      this.dirLight,
      this.fillLight,
      this.lightningLight,
      this.heroRimLight
    );

    // Mount camera & 1P 3D viewmodel as child of camera
    this.camera.add(this.viewmodel.root);
    this.scene.add(this.camera);

    // Build 3P Van Helsing hero rig + Playable 3P Silver Moon Werewolf rig
    this.heroRig = buildVanHelsingRig();
    this.wolfHeroRig = buildWerewolfRig(true);
    this.wolfHeroRig.root.visible = false;
    this.scene.add(this.heroRig.root, this.wolfHeroRig.root);

    // Build Phase 2 reusable 3D allies & boss rigs
    this.annaRig = buildAnnaValerious();
    this.carlFieldRig = buildFriarCarl();
    this.monsterRig = buildFrankensteinMonster();
    this.annaRig.visible = false;
    this.carlFieldRig.visible = false;
    this.monsterRig.visible = false;

    this.marishkaRig = buildVampireBrideRig(0xbe123c, 1.08);
    this.aleeraRig = buildVampireBrideRig(0xd97706, 1.05);
    this.veronaRig = buildVampireBrideRig(0x7e22ce, 1.08);
    this.velkanRig = buildWerewolfRig(false);
    this.draculaRig = buildDraculaRig();
    this.marishkaRig.root.visible = false;
    this.aleeraRig.root.visible = false;
    this.veronaRig.root.visible = false;
    this.velkanRig.root.visible = false;
    this.draculaRig.root.visible = false;

    this.scene.add(
      this.annaRig,
      this.carlFieldRig,
      this.monsterRig,
      this.marishkaRig.root,
      this.aleeraRig.root,
      this.veronaRig.root,
      this.velkanRig.root,
      this.draculaRig.root
    );

    for (let i = 0; i < 3; i += 1) {
      const dw = buildDwergiTinkerRig();
      dw.visible = false;
      this.dwergiRigs.push(dw);
      this.scene.add(dw);
    }
    for (let i = 0; i < 4; i += 1) {
      const br = buildVampireBrideRig(0x881337, 0.56);
      br.root.visible = false;
      this.broodRigs.push(br);
      this.scene.add(br.root);
    }

    // Build all 7 gothic worlds (Phase 1 + Phase 2!)
    this.hydeRig = buildMrHydeRig();
    this.bellGroup = buildBelfryBell();
    this.gargoyleGroup = buildGargoyleTarget();
    this.buildParisScene();
    this.buildVaticanScene();
    this.buildPhase2Scenes();
    this.buildBudapestBallroomScene();
    this.buildPrologue1887Scene();
    this.buildSacredRelicPedestals();
    this.scene.add(
      this.prologueGroup,
      this.parisGroup,
      this.vaticanGroup,
      this.transylvaniaGroup,
      this.windmillGroup,
      this.carriageGroup,
      this.budapestGroup,
      this.castleGalleryGroup,
      this.draculaSpireGroup
    );

    // Optional skeletal .glb override hook (zero 404s when manifest.json is {})
    void this.initOptionalGlbOverrides();

    // Build dynamic VFX pools
    const tracerGeom = new THREE.CylinderGeometry(0.036, 0.036, 1.6, 6);
    tracerGeom.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 16; i += 1) {
      const m = new THREE.Mesh(
        tracerGeom,
        new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.94 })
      );
      m.visible = false;
      this.tracerMeshes.push(m);
      this.scene.add(m);
    }

    this.bladeMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.36, 0.05, 6, 16),
      new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.95 })
    );
    this.bladeMesh.rotation.x = Math.PI * 0.5;
    this.bladeMesh.visible = false;
    this.scene.add(this.bladeMesh);

    const boulderGeom = new THREE.IcosahedronGeometry(0.48, 1);
    for (let i = 0; i < 8; i += 1) {
      const boulderMat = new THREE.MeshStandardMaterial({
        color: 0x8a817c,
        emissive: 0xc2410c,
        emissiveIntensity: 0.65,
        roughness: 0.65
      });
      const b = new THREE.Mesh(boulderGeom, boulderMat);
      b.visible = false;
      this.boulderMeshes.push(b);
      this.scene.add(b);
    }

    for (let i = 0; i < 6; i += 1) {
      const r = new THREE.Mesh(
        new THREE.RingGeometry(0.84, 1.0, 32),
        new THREE.MeshBasicMaterial({
          color: 0xef4444,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.78
        })
      );
      r.rotation.x = -Math.PI * 0.5;
      r.visible = false;
      this.hazardRingMeshes.push(r);
      this.scene.add(r);
    }

    for (let i = 0; i < 10; i += 1) {
      const imp = new THREE.Mesh(
        new THREE.RingGeometry(0.55, 0.95, 22),
        new THREE.MeshBasicMaterial({
          color: 0xfde047,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.88
        })
      );
      imp.visible = false;
      this.impactMeshes.push(imp);
      this.scene.add(imp);
    }

    // Subtle tiny gold firefly objective wisps (never large opaque shapes)
    for (let i = 0; i < 6; i += 1) {
      const wisp = new THREE.Mesh(
        new THREE.SphereGeometry(0.065, 8, 6),
        new THREE.MeshBasicMaterial({
          color: 0xfde047,
          transparent: true,
          opacity: 0.72,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      wisp.visible = false;
      this.guideWisps.push(wisp);
      this.scene.add(wisp);
    }

    // 3D Silver Grapple Hook Cable
    const cableGeom = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(),
      new THREE.Vector3()
    ]);
    this.grappleCable = new THREE.Line(
      cableGeom,
      new THREE.LineBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.92 })
    );
    this.grappleCable.visible = false;
    this.scene.add(this.grappleCable);

    // Jagged 3D Storm Sky Lightning Bolt behind Notre-Dame towers
    const boltPts = [
      new THREE.Vector3(-8, 46, -42),
      new THREE.Vector3(-4, 36, -41),
      new THREE.Vector3(-9, 28, -42),
      new THREE.Vector3(-3, 19, -40),
      new THREE.Vector3(-6, 9, -41)
    ];
    this.lightningBolt = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(boltPts),
      new THREE.LineBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.95 })
    );
    this.lightningBolt.visible = false;
    this.parisGroup.add(this.lightningBolt);

    // 42-chunk 3D ballistic wood-splinter & stone-debris particle pool
    const chunkGeom = new THREE.BoxGeometry(0.24, 0.14, 0.12);
    for (let i = 0; i < 42; i += 1) {
      const mesh = new THREE.Mesh(
        chunkGeom,
        new THREE.MeshStandardMaterial({ color: 0x7c4a24, roughness: 0.82 })
      );
      mesh.visible = false;
      this.scene.add(mesh);
      this.debrisPool.push({ mesh, vx: 0, vy: 0, vz: 0, rx: 0, ry: 0, life: 0, duration: 1 });
    }
  }

  private buildParisScene(): void {
    const skyTex = createStormSkyDomeTexture();
    const slateTex = createWetSlateTexture();
    const stoneTex = createGothicStoneTexture(false);
    const roseTex = createRoseWindowTexture();
    const lancetTex = createStainedLancetTexture();

    // Rich stormy 1888 Paris Sky Dome with glowing full moon & distant city silhouette
    this.skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(118, 28, 18),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
    );
    this.parisGroup.add(this.skyDome);

    const slateNormal = createWetSlateNormalTexture();
    const slateRough = createWetSlateRoughnessTexture();
    const stoneNormal = createGothicStoneNormalTexture();

    // Rain-slicked Notre-Dame slate rooftop floor with tangent-space normals & wet puddle roughness!
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x3b4d6b,
      map: slateTex,
      normalMap: slateNormal,
      normalScale: new THREE.Vector2(1.15, 1.15),
      roughnessMap: slateRough,
      roughness: 0.68,
      metalness: 0.28
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(46, 38), floorMat);
    floor.rotation.x = -Math.PI * 0.5;
    floor.receiveShadow = true;
    this.parisGroup.add(floor);

    // Central paved cathedral walkway runner guiding eyes toward Mr. Hyde & the Belfry
    const runner = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 30),
      new THREE.MeshStandardMaterial({ color: 0x4b5873, map: stoneTex, roughness: 0.48, metalness: 0.2 })
    );
    runner.rotation.x = -Math.PI * 0.5;
    runner.position.set(0, 0.02, 1.0);
    runner.receiveShadow = true;
    this.parisGroup.add(runner);

    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x717d96,
      map: stoneTex,
      normalMap: stoneNormal,
      normalScale: new THREE.Vector2(0.95, 0.95),
      roughness: 0.78,
      metalness: 0.08
    });

    // Multi-tier Notre-Dame Elevated West/East Gargoyle Galleries & Sloped Stone Ramps (matching WALKABLE_SURFACES!)
    for (const surf of WALKABLE_SURFACES) {
      if (surf.zone !== "paris_notre_dame") continue;
      const sw = surf.maxX - surf.minX;
      const sd = surf.maxZ - surf.minZ;
      const sx = (surf.minX + surf.maxX) * 0.5;
      const sz = (surf.minZ + surf.maxZ) * 0.5;
      if (surf.rampAxis === "flat") {
        const deck = new THREE.Mesh(new THREE.BoxGeometry(sw, surf.startY, sd), stoneMat);
        deck.position.set(sx, surf.startY * 0.5, sz);
        deck.castShadow = true;
        deck.receiveShadow = true;
        this.parisGroup.add(deck);
        const rim = new THREE.Mesh(new THREE.BoxGeometry(sw + 0.2, 0.18, sd + 0.2), floorMat);
        rim.position.set(sx, surf.startY + 0.04, sz);
        rim.receiveShadow = true;
        this.parisGroup.add(rim);
      } else {
        // Stepped gothic stone ramp climbing smoothly from y=0 to y=3.1m
        const steps = 10;
        const stepD = sd / steps;
        for (let k = 0; k < steps; k += 1) {
          const frac = (k + 0.5) / steps;
          const h = Math.max(0.24, surf.startY + (surf.endY - surf.startY) * frac);
          const stepMesh = new THREE.Mesh(new THREE.BoxGeometry(sw, h, stepD + 0.06), stoneMat);
          stepMesh.position.set(sx, h * 0.5, surf.minZ + (k + 0.5) * stepD);
          stepMesh.castShadow = true;
          stepMesh.receiveShadow = true;
          this.parisGroup.add(stepMesh);
        }
      }
    }
    const darkStoneMat = new THREE.MeshStandardMaterial({
      color: 0x4b5468,
      map: stoneTex,
      roughness: 0.82
    });
    const goldTrimMat = new THREE.MeshStandardMaterial({
      color: 0xd9a13b,
      metalness: 0.8,
      roughness: 0.3
    });

    // Cover pillars topped with crouching Gothic Stone Gargoyles + carved stone plinths
    for (const col of WORLD_COLLIDERS) {
      if (col.zone !== "paris_notre_dame") continue;
      const w = col.maxX - col.minX;
      const d = col.maxZ - col.minZ;
      const cx = (col.minX + col.maxX) * 0.5;
      const cz = (col.minZ + col.maxZ) * 0.5;

      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, col.height, d), stoneMat);
      mesh.position.set(cx, col.height * 0.5, cz);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.parisGroup.add(mesh);

      const cornice = new THREE.Mesh(new THREE.BoxGeometry(w + 0.35, 0.28, d + 0.35), darkStoneMat);
      cornice.position.set(cx, col.height + 0.14, cz);
      this.parisGroup.add(cornice);

      if (col.id.includes("pillar")) {
        const garg = buildRooftopGargoyle();
        garg.position.set(cx, col.height + 0.28, cz);
        garg.rotation.y = Math.atan2(-cx, -cz); // Gaze inward toward rooftop center
        this.parisGroup.add(garg);
      }
    }

    // 4 Flickering Wrought-Iron Fire Braziers creating dramatic blue-moon vs. warm-fire cinematic contrast!
    const brazierCoords: [number, number][] = [
      [-4.6, 6.2],
      [4.6, 6.2],
      [-5.2, -5.8],
      [5.2, -5.8]
    ];
    for (const [bx, bz] of brazierCoords) {
      const br = buildGothicBrazier();
      br.group.position.set(bx, 0, bz);
      this.parisGroup.add(br.group);
      this.braziers.push({ flame: br.flame, light: br.light });
    }

    // Grand Notre-Dame North Facade: Twin Gothic Belfry Towers, Spires, Flying Buttresses, Lancet Windows & Rose Window
    const facade = new THREE.Mesh(new THREE.BoxGeometry(44, 24, 3.2), stoneMat);
    facade.position.set(0, 12, -19.2);
    facade.receiveShadow = true;
    this.parisGroup.add(facade);

    // Belfry stone archway framing the swinging bronze bell
    const archPillarL = new THREE.Mesh(new THREE.BoxGeometry(1.5, 10.5, 2.6), darkStoneMat);
    archPillarL.position.set(-4.6, 5.25, -15.5);
    const archPillarR = archPillarL.clone();
    archPillarR.position.x = 4.6;
    const archHeader = new THREE.Mesh(new THREE.BoxGeometry(11.4, 1.3, 2.8), darkStoneMat);
    archHeader.position.set(0, 10.6, -15.5);
    this.parisGroup.add(archPillarL, archPillarR, archHeader);

    // Recessed Rose Window + carved stone archivolt ring + radiant backlight
    const roseRing = new THREE.Mesh(new THREE.TorusGeometry(5.15, 0.45, 10, 32), darkStoneMat);
    roseRing.position.set(0, 14.5, -17.35);
    const roseWindow = new THREE.Mesh(
      new THREE.CircleGeometry(4.9, 32),
      new THREE.MeshBasicMaterial({ map: roseTex, color: 0xfff8dc })
    );
    roseWindow.position.set(0, 14.5, -17.42);
    const roseLight = new THREE.PointLight(0xffb766, 9.0, 26, 1.3);
    roseLight.position.set(0, 13.8, -14.2);
    this.parisGroup.add(roseRing, roseWindow, roseLight);

    // Twin Gothic Belfry Towers + Pointed Spires + Glowing Lancet Windows
    for (const side of [-1, 1]) {
      const tx = side * 14.2;
      const tower = new THREE.Mesh(new THREE.BoxGeometry(8.2, 32, 7.2), stoneMat);
      tower.position.set(tx, 16, -18.6);
      const spire = new THREE.Mesh(new THREE.ConeGeometry(4.8, 12, 4), darkStoneMat);
      spire.rotation.y = Math.PI * 0.25;
      spire.position.set(tx, 38, -18.6);
      const crossTop = new THREE.Mesh(new THREE.BoxGeometry(0.25, 2.4, 0.25), goldTrimMat);
      crossTop.position.set(tx, 44.5, -18.6);

      // Glowing stained-glass lancet windows on each tower face
      const lancet = new THREE.Mesh(
        new THREE.PlaneGeometry(2.6, 6.2),
        new THREE.MeshBasicMaterial({ map: lancetTex, color: 0xffeeb0 })
      );
      lancet.position.set(tx, 13.5, -14.92);

      // Flying buttresses flanking the rooftop edges
      const buttress = new THREE.Mesh(new THREE.BoxGeometry(1.4, 9.5, 4.8), darkStoneMat);
      buttress.position.set(side * 20.5, 4.75, -12.0);
      buttress.rotation.z = side * 0.22;

      this.parisGroup.add(tower, spire, crossTop, lancet, buttress);
    }

    // Ornate carved stone rooftop parapet walls with periodic merlons
    const buildParapet = (len: number, x: number, z: number, rotY: number) => {
      const pg = new THREE.Group();
      pg.position.set(x, 0, z);
      pg.rotation.y = rotY;
      const wall = new THREE.Mesh(new THREE.BoxGeometry(len, 1.35, 0.9), stoneMat);
      wall.position.y = 0.675;
      pg.add(wall);
      const posts = Math.floor(len / 4);
      for (let i = 0; i <= posts; i += 1) {
        const px = -len * 0.5 + (i / posts) * len;
        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.85, 1.1), darkStoneMat);
        cap.position.set(px, 0.925, 0);
        pg.add(cap);
      }
      this.parisGroup.add(pg);
    };
    buildParapet(36, -21.8, 0, Math.PI * 0.5);
    buildParapet(36, 21.8, 0, Math.PI * 0.5);
    buildParapet(44, 0, 17.6, 0);

    // Bronze Belfry Bell + golden spotlight
    this.bellGroup.position.set(PARIS_BELL_POS.x, PARIS_BELL_POS.y, PARIS_BELL_POS.z);
    const bellLight = new THREE.PointLight(0xffcb57, 11.0, 18, 1.3);
    bellLight.position.set(PARIS_BELL_POS.x, PARIS_BELL_POS.y - 1.6, PARIS_BELL_POS.z + 2.0);
    this.parisGroup.add(this.bellGroup, bellLight);

    // Mr. Hyde sculpted boss rig
    this.parisGroup.add(this.hydeRig.root);

    // Destructible Oak-and-Iron Supply Crates on Notre-Dame roof
    for (const c of PARIS_CRATE_SPAWNS) {
      const crate = buildSupplyCrate();
      crate.position.set(c.x, 0, c.z);
      this.parisGroup.add(crate);
      this.crateVisuals.set(c.id, crate);
    }

    // Elevated Silver-Brass Grapple Anchor Hooks atop Gargoyle Pillars & Belfry
    for (const a of PARIS_GRAPPLE_ANCHORS) {
      const vis = buildGrappleAnchorVisual();
      vis.group.position.set(a.x, a.y, a.z);
      this.parisGroup.add(vis.group);
      this.grappleVisuals.push({ id: a.id, group: vis.group, ringMat: vis.ringMat });
    }

    // 24 Dynamic Raindrop Splash Ripples across wet Notre-Dame slate floor
    const rippleGeom = new THREE.RingGeometry(0.16, 0.24, 14);
    for (let i = 0; i < 24; i += 1) {
      const mesh = new THREE.Mesh(
        rippleGeom,
        new THREE.MeshBasicMaterial({
          color: 0xbae6fd,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.45
        })
      );
      mesh.rotation.x = -Math.PI * 0.5;
      mesh.position.set((Math.random() - 0.5) * 34, 0.035, (Math.random() - 0.5) * 28);
      this.parisGroup.add(mesh);
      this.rainRipples.push({ mesh, age: Math.random() * 0.7, duration: 0.55 + Math.random() * 0.35 });
    }

    // Crisp Thin Silver Rain Streaks (LineSegments -- NOT ugly big squares!)
    const streakCount = 260;
    const positions = new Float32Array(streakCount * 6);
    this.rainVel = new Float32Array(streakCount);
    for (let i = 0; i < streakCount; i += 1) {
      const rx = (Math.random() - 0.5) * 44;
      const ry = Math.random() * 19;
      const rz = (Math.random() - 0.5) * 36;
      const len = 0.65 + Math.random() * 0.55;
      positions[i * 6] = rx;
      positions[i * 6 + 1] = ry;
      positions[i * 6 + 2] = rz;
      positions[i * 6 + 3] = rx - 0.12;
      positions[i * 6 + 4] = ry - len;
      positions[i * 6 + 5] = rz + 0.08;
      this.rainVel[i] = 17 + Math.random() * 8;
    }
    const rainGeom = new THREE.BufferGeometry();
    rainGeom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    this.rainLines = new THREE.LineSegments(
      rainGeom,
      new THREE.LineBasicMaterial({ color: 0xb8d8ff, transparent: true, opacity: 0.36 })
    );
    this.parisGroup.add(this.rainLines);
  }

  private buildVaticanScene(): void {
    const marbleTex = createVaticanMarbleTexture();
    const carpetTex = createCrimsonCarpetTexture();
    const stoneTex = createGothicStoneTexture(true);
    const latticeTex = createConfessionalLatticeTexture();
    const roseTex = createRoseWindowTexture();
    const lancetTex = createStainedLancetTexture();
    const blueprintTex = createBlueprintParchmentTexture();

    // Gleaming polished Vatican marble floor
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xcab8a2,
      map: marbleTex,
      roughness: 0.24,
      metalness: 0.22
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(39, 47), floorMat);
    floor.rotation.x = -Math.PI * 0.5;
    floor.receiveShadow = true;
    this.vaticanGroup.add(floor);

    // Ornate gold-bordered crimson carpet runner down the Cathedral Nave
    const carpet = new THREE.Mesh(
      new THREE.PlaneGeometry(4.6, 20.5),
      new THREE.MeshStandardMaterial({ color: 0xba2838, map: carpetTex, roughness: 0.78 })
    );
    carpet.rotation.x = -Math.PI * 0.5;
    carpet.position.set(0, 0.02, -8.5);
    carpet.receiveShadow = true;
    this.vaticanGroup.add(carpet);

    const wallMat = new THREE.MeshStandardMaterial({
      color: 0x8a7562,
      map: stoneTex,
      roughness: 0.74
    });
    const darkStoneMat = new THREE.MeshStandardMaterial({
      color: 0x5c4c3f,
      map: stoneTex,
      roughness: 0.8
    });
    const oakMat = new THREE.MeshStandardMaterial({ color: 0x5c341a, roughness: 0.68 });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xefc04a,
      metalness: 0.86,
      roughness: 0.22
    });
    const marbleStepMat = new THREE.MeshStandardMaterial({ color: 0xd9cbb8, roughness: 0.35 });

    // Cathedral walls & vaulted ceiling
    const northWall = new THREE.Mesh(new THREE.BoxGeometry(39, 13, 1.5), wallMat);
    northWall.position.set(0, 6.5, -22.5);
    const southWall = new THREE.Mesh(new THREE.BoxGeometry(39, 13, 1.5), wallMat);
    southWall.position.set(0, 6.5, 22.8);
    const westWall = new THREE.Mesh(new THREE.BoxGeometry(1.5, 13, 46), wallMat);
    westWall.position.set(-19.0, 6.5, 0);
    const eastWall = new THREE.Mesh(new THREE.BoxGeometry(1.5, 13, 46), wallMat);
    eastWall.position.set(19.0, 6.5, 0);
    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(39, 46), darkStoneMat);
    ceiling.rotation.x = Math.PI * 0.5;
    ceiling.position.y = 12.6;
    this.vaticanGroup.add(northWall, southWall, westWall, eastWall, ceiling);

    // 5 Soaring Gothic Ribbed Ceiling Arches spanning across the Sanctuary & Armory
    for (const az of [-15, -7, 2, 10, 17]) {
      const arch = new THREE.Mesh(new THREE.TorusGeometry(17.5, 0.55, 8, 28, Math.PI), darkStoneMat);
      arch.position.set(0, 5.2, az);
      arch.scale.set(1, 0.42, 1);
      this.vaticanGroup.add(arch);
    }

    // North Sanctuary Rose Window + glowing sunbeam halo
    const naveRoseRing = new THREE.Mesh(new THREE.TorusGeometry(4.0, 0.32, 8, 28), goldMat);
    naveRoseRing.position.set(0, 8.2, -21.62);
    const naveRose = new THREE.Mesh(
      new THREE.CircleGeometry(3.85, 28),
      new THREE.MeshBasicMaterial({ map: roseTex, color: 0xfff6d2 })
    );
    naveRose.position.set(0, 8.2, -21.68);
    this.vaticanGroup.add(naveRoseRing, naveRose);

    // 6 Tall Stained-Glass Lancet Windows along Nave Walls + Volumetric Golden Light Shafts!
    const shaftMat = new THREE.MeshBasicMaterial({
      color: 0xffdf8e,
      transparent: true,
      opacity: 0.11,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    for (const side of [-1, 1]) {
      for (const wz of [-15.0, -9.0, -3.0]) {
        const win = new THREE.Mesh(
          new THREE.PlaneGeometry(2.6, 6.0),
          new THREE.MeshBasicMaterial({ map: lancetTex, color: 0xfff0b8 })
        );
        win.position.set(side * 18.18, 6.2, wz);
        win.rotation.y = side < 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        this.vaticanGroup.add(win);

        // Angled volumetric sunbeam ray streaming onto the cathedral floor
        const shaft = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 12.5), shaftMat);
        shaft.position.set(side * 12.8, 3.8, wz);
        shaft.rotation.z = side * 0.62;
        this.vaticanGroup.add(shaft);
      }
    }

    // Rows of carved oak Cathedral Pews lining the Nave
    for (const side of [-1, 1]) {
      for (const pz of [-5.2, -8.2, -11.2]) {
        if (side < 0 && pz < -6.5) continue; // Keep space clear in front of Confessional Booth!
        const pew = new THREE.Group();
        const seat = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.14, 0.72), oakMat);
        seat.position.y = 0.56;
        const back = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.78, 0.12), oakMat);
        back.position.set(0, 0.96, 0.3);
        const legL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.65, 0.68), oakMat);
        legL.position.set(-2.05, 0.33, 0);
        const legR = legL.clone();
        legR.position.x = 2.05;
        pew.add(seat, back, legL, legR);
        pew.position.set(side * 6.4, 0, pz);
        this.vaticanGroup.add(pew);
      }
    }

    // 6 Tall Gilded Standing Candelabras illuminating the Nave & Altar warmly
    const candCoords: [number, number][] = [
      [-3.4, -3.5],
      [3.4, -3.5],
      [-3.6, -12.5],
      [3.6, -12.5],
      [-4.2, -17.5],
      [4.2, -17.5]
    ];
    for (const [cx, cz] of candCoords) {
      const c = buildCandelabra();
      c.group.position.set(cx, 0, cz);
      this.vaticanGroup.add(c.group);
      this.candelabras.push({ light: c.light });
    }

    // Render structured colliders (columns, dividing wall, wrought-iron portcullis, ornate confessional, raised altar)
    for (const col of WORLD_COLLIDERS) {
      if (col.zone !== "vatican_sanctuary") continue;
      const w = col.maxX - col.minX;
      const d = col.maxZ - col.minZ;
      const cx = (col.minX + col.maxX) * 0.5;
      const cz = (col.minZ + col.maxZ) * 0.5;

      if (col.armoryGate) {
        this.armoryGateGroup = buildArmoryPortcullis(w, col.height);
        this.armoryGateGroup.position.set(cx, col.height * 0.5, cz);
        // Carved stone gothic archway framing the Armory entrance
        const header = new THREE.Mesh(new THREE.BoxGeometry(w + 1.8, 1.2, 2.0), darkStoneMat);
        header.position.set(cx, col.height + 0.6, cz);
        this.vaticanGroup.add(this.armoryGateGroup, header);
        continue;
      }

      if (col.id === "vatican_confession_booth") {
        this.confessionalRig = buildConfessionalBooth(latticeTex);
        this.confessionalRig.group.position.set(cx, 0, cz);
        this.vaticanGroup.add(this.confessionalRig.group);
        continue;
      }

      if (col.id === "vatican_altar_block") {
        // Raised 3-step Marble Sanctuary Dais + Altar Table + White/Gold Cloth + Towering Gilded Crucifix!
        const step1 = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.25, 5.2), marbleStepMat);
        step1.position.set(cx, 0.125, cz - 0.8);
        const step2 = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.25, 4.4), marbleStepMat);
        step2.position.set(cx, 0.375, cz - 1.1);
        const step3 = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.35, 2.4), marbleStepMat);
        step3.position.set(cx, 0.675, cz - 2.0);
        const altarBase = new THREE.Mesh(new THREE.BoxGeometry(w, 0.92, d * 0.68), marbleStepMat);
        altarBase.position.set(cx, 0.84, cz + 0.15);
        const cloth = new THREE.Mesh(
          new THREE.BoxGeometry(w + 0.14, 0.18, d * 0.72),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 })
        );
        cloth.position.set(cx, 1.32, cz + 0.15);
        const goldBand = new THREE.Mesh(new THREE.BoxGeometry(w + 0.18, 0.08, d * 0.74), goldMat);
        goldBand.position.set(cx, 1.22, cz + 0.15);

        // Towering gilded Sanctuary Cross behind Cardinal Jinette
        const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.4, 0.24), goldMat);
        crossV.position.set(cx, 3.7, cz - 2.75);
        const crossH = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.24, 0.24), goldMat);
        crossH.position.set(cx, 4.8, cz - 2.75);

        this.vaticanGroup.add(step1, step2, step3, altarBase, cloth, goldBand, crossV, crossH);
        continue;
      }

      if (col.id.includes("vatican_col")) {
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, col.height, 14), wallMat);
        shaft.position.set(cx, col.height * 0.5, cz);
        const base = new THREE.Mesh(new THREE.BoxGeometry(w, 0.65, d), darkStoneMat);
        base.position.set(cx, 0.325, cz);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.25, 0.6, d + 0.25), goldMat);
        cap.position.set(cx, col.height - 0.3, cz);
        this.vaticanGroup.add(shaft, base, cap);
        continue;
      }

      if (col.id.includes("vatican_rack_")) {
        // Ornate Armory blueprint workbench & shelving backing behind weapon pedestals
        const table = new THREE.Mesh(new THREE.BoxGeometry(w, 1.05, d), oakMat);
        table.position.set(cx, 0.525, cz);
        const bp = new THREE.Mesh(
          new THREE.PlaneGeometry(1.4, 1.4),
          new THREE.MeshBasicMaterial({ map: blueprintTex })
        );
        bp.rotation.x = -Math.PI * 0.5;
        bp.position.set(cx, 1.08, cz);
        this.vaticanGroup.add(table, bp);
        continue;
      }

      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, col.height, d), wallMat);
      mesh.position.set(cx, col.height * 0.5, cz);
      this.vaticanGroup.add(mesh);
    }

    // Cardinal Jinette standing tall on the 3rd marble pulpit step behind the Altar (fully visible!)
    const cardinal = buildCardinalJinette();
    cardinal.position.set(VATICAN_ALTAR_POS.x, 0.85, VATICAN_ALTAR_POS.z - 3.65);
    cardinal.scale.setScalar(1.1);
    const altarLight = new THREE.PointLight(0xffcf70, 11.0, 20, 1.3);
    altarLight.position.set(0, 4.6, -15.5);
    this.vaticanGroup.add(cardinal, altarLight);

    // Friar Carl + glowing steampunk Secret Armory forge & rotating brass gears!
    const carl = buildFriarCarl();
    carl.position.set(VATICAN_CARL_POS.x, 0, VATICAN_CARL_POS.z);
    carl.rotation.y = Math.PI * 0.35;
    this.vaticanGroup.add(carl);

    // Steampunk Armory ambient lanterns & glowing Forge Hearth on south-west wall
    const armoryCeilingLight1 = new THREE.PointLight(0xffd28a, 13.0, 26, 1.3);
    armoryCeilingLight1.position.set(0, 6.2, 10.5);
    const armoryCeilingLight2 = new THREE.PointLight(0x93c5fd, 8.5, 24, 1.3);
    armoryCeilingLight2.position.set(0, 5.8, 17.5);
    this.vaticanGroup.add(armoryCeilingLight1, armoryCeilingLight2);

    // Rotating Steampunk Brass Wall Gears mounted on the Armory walls!
    for (const [gx, gy, gz, rad] of [
      [-18.0, 5.5, 11.0, 1.8],
      [-18.0, 4.0, 13.6, 1.2],
      [18.0, 5.5, 12.0, 1.8],
      [18.0, 3.8, 14.5, 1.15]
    ] as [number, number, number, number][]) {
      const gear = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.16, 8, 12), goldMat);
      gear.position.set(gx, gy, gz);
      gear.rotation.y = Math.PI * 0.5;
      this.vaticanGroup.add(gear);
      this.armoryGears.push(gear);
    }

    // 5 Museum-Grade Illuminated 3D Weapon Rack Pedestals
    for (const rack of WEAPON_RACKS) {
      const spec = WEAPON_SPECS[rack.weaponId];
      const ped = buildWeaponRackPedestal(
        rack.weaponId,
        rack.weaponId === "revolvers",
        spec.phase1Playable
      );
      ped.group.position.set(rack.x, 0, rack.z);
      ped.group.rotation.y = rack.facingYaw;
      this.vaticanGroup.add(ped.group);
      this.weaponRackVisuals.push({
        weaponId: rack.weaponId,
        showcase: ped.showcase,
        beaconMat: ped.beaconMat
      });
    }

    // Sculpted Stone Gargoyle Firing-Range Target + ornate south armory wall banners & sconces
    this.gargoyleGroup.position.set(VATICAN_GARGOYLE_POS.x, 0, VATICAN_GARGOYLE_POS.z);
    this.vaticanGroup.add(this.gargoyleGroup, this.armoryShowcaseLight);

    const bannerMat = new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.82 });
    for (const bx of [-4.2, 4.2]) {
      const banner = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 5.2), bannerMat);
      banner.position.set(bx, 5.4, 21.95);
      banner.rotation.y = Math.PI;
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 8), goldMat);
      rod.rotation.z = Math.PI * 0.5;
      rod.position.set(bx, 8.05, 21.9);
      const emblem = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), goldMat);
      emblem.position.set(bx, 5.6, 21.85);
      this.vaticanGroup.add(banner, rod, emblem);
    }
    const armoryRosette = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.22, 8, 24), goldMat);
    armoryRosette.position.set(0, 6.8, 21.95);
    this.vaticanGroup.add(armoryRosette);

    // Transylvania Departure Gothic Archway
    const archGroup = new THREE.Group();
    archGroup.position.set(VATICAN_DEPART_POS.x, 0, VATICAN_DEPART_POS.z);
    const archL = new THREE.Mesh(new THREE.BoxGeometry(0.68, 4.4, 0.9), darkStoneMat);
    archL.position.set(-1.55, 2.2, 0);
    const archR = archL.clone();
    archR.position.x = 1.55;
    const archTop = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.72, 1.0), goldMat);
    archTop.position.set(0, 4.5, 0);
    this.departPortalMat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide
    });
    const portal = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 4.0), this.departPortalMat);
    portal.position.set(0, 2.05, 0);
    archGroup.add(archL, archR, archTop, portal);
    this.vaticanGroup.add(archGroup);
  }

  private buildArchGate(colorHex: number, x: number, z: number): THREE.Group {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.78 });
    const pL = new THREE.Mesh(new THREE.BoxGeometry(0.85, 4.8, 1.0), stoneMat);
    pL.position.set(-2.0, 2.4, 0);
    const pR = pL.clone();
    pR.position.x = 2.0;
    const top = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.85, 1.1), stoneMat);
    top.position.set(0, 5.0, 0);
    const glow = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 4.4),
      new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.34, side: THREE.DoubleSide })
    );
    glow.position.y = 2.25;
    const light = new THREE.PointLight(colorHex, 7.5, 16, 1.4);
    light.position.set(0, 3.2, 1.4);
    g.add(pL, pR, top, glow, light);
    return g;
  }

  private buildPhase2Scenes(): void {
    const cobbleTex = createCobblestoneTexture();
    const stoneTex = createGothicStoneTexture(false);
    const iceTex = createFrozenMirrorTexture();
    const bloodSkyTex = createBloodMoonSkyTexture();
    const stormSkyTex = createStormSkyDomeTexture();
    const clockDialTex = createClockDialTexture();
    const timberTex = createTimberPlasterTexture();
    const lancetTex = createStainedLancetTexture();

    const darkStoneMat = new THREE.MeshStandardMaterial({ color: 0x4c566a, map: stoneTex, roughness: 0.8 });
    const timberWallMat = new THREE.MeshStandardMaterial({ color: 0xd8cdb8, map: timberTex, roughness: 0.76 });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x22293a, roughness: 0.7 });
    const oakMat = new THREE.MeshStandardMaterial({ color: 0x4b2b16, roughness: 0.8 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.85, roughness: 0.24 });

    // --- ACT 1: RICH 1888 TRANSYLVANIA VILLAGE SQUARE ---
    const villageFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(72, 68),
      new THREE.MeshStandardMaterial({ color: 0x5d6e8c, map: cobbleTex, roughness: 0.62, metalness: 0.16 })
    );
    villageFloor.rotation.x = -Math.PI * 0.5;
    villageFloor.receiveShadow = true;
    // Inlaid gothic plaza compass stone ring circling the central Village Well
    const plazaRing = new THREE.Mesh(
      new THREE.RingGeometry(4.4, 5.1, 32),
      new THREE.MeshStandardMaterial({ color: 0x8b96a8, roughness: 0.68 })
    );
    plazaRing.rotation.x = -Math.PI * 0.5;
    plazaRing.position.y = 0.03;
    const plazaCross1 = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 46),
      new THREE.MeshStandardMaterial({ color: 0x4b5973, map: stoneTex, roughness: 0.65 })
    );
    plazaCross1.rotation.x = -Math.PI * 0.5;
    plazaCross1.position.y = 0.02;
    this.transylvaniaGroup.add(villageFloor, plazaRing, plazaCross1);

    const vSky = new THREE.Mesh(
      new THREE.SphereGeometry(114, 24, 16),
      new THREE.MeshBasicMaterial({ map: stormSkyTex, side: THREE.BackSide, fog: false })
    );
    this.transylvaniaGroup.add(vSky);

    // Sculpted round Gothic Village Well, Half-Timbered Medieval Cottages & Towering NW Bell Tower!
    for (const col of WORLD_COLLIDERS) {
      if (col.zone !== "transylvania_hub") continue;
      const w = col.maxX - col.minX;
      const d = col.maxZ - col.minZ;
      const cx = (col.minX + col.maxX) * 0.5;
      const cz = (col.minZ + col.maxZ) * 0.5;

      if (col.id === "village_well") {
        const well = buildVillageWell();
        well.position.set(cx, 0, cz);
        this.transylvaniaGroup.add(well);
        continue;
      }

      if (col.id === "village_belltower_nw") {
        const tower = new THREE.Mesh(new THREE.BoxGeometry(w, col.height, d), darkStoneMat);
        tower.position.set(cx, col.height * 0.5, cz);
        const spire = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.72, 8.5, 4), roofMat);
        spire.rotation.y = Math.PI * 0.25;
        spire.position.set(cx, col.height + 4.25, cz);
        const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.2, 0.24), goldMat);
        crossV.position.set(cx, col.height + 9.2, cz);
        const crossH = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.24, 0.24), goldMat);
        crossH.position.set(cx, col.height + 9.6, cz);
        const belfryWin = new THREE.Mesh(
          new THREE.PlaneGeometry(2.4, 4.4),
          new THREE.MeshBasicMaterial({ map: lancetTex, color: 0xffebb0 })
        );
        belfryWin.position.set(cx, col.height - 3.6, cz + d * 0.5 + 0.05);
        const belfryBell = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.35, 12), goldMat);
        belfryBell.position.set(cx, col.height - 2.6, cz + d * 0.5 + 0.35);
        this.transylvaniaGroup.add(tower, spire, crossV, crossH, belfryWin, belfryBell);
        continue;
      }

      // Half-timbered Transylvanian medieval house with pitched roof, cornice, chimney & tavern sign
      const body = new THREE.Mesh(new THREE.BoxGeometry(w, col.height, d), timberWallMat);
      body.position.set(cx, col.height * 0.5, cz);
      const cornice = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 0.35, d + 0.6), oakMat);
      cornice.position.set(cx, col.height, cz);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.74, 5.2, 4), roofMat);
      roof.rotation.y = Math.PI * 0.25;
      roof.position.set(cx, col.height + 2.6, cz);
      const chimney = new THREE.Mesh(new THREE.BoxGeometry(1.1, 3.6, 1.1), darkStoneMat);
      chimney.position.set(cx + w * 0.24, col.height + 2.8, cz - d * 0.18);
      this.transylvaniaGroup.add(body, cornice, roof, chimney);

      if (col.id === "village_tavern_w") {
        // Hanging wooden Tavern signboard extending toward the village square
        const arm = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.14, 0.14), oakMat);
        arm.position.set(col.maxX + 0.85, 4.4, cz + 2.5);
        const board = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.9, 0.1), goldMat);
        board.position.set(col.maxX + 1.15, 3.85, cz + 2.5);
        this.transylvaniaGroup.add(arm, board);
      }
    }

    // 6 Wrought-Iron Victorian Gothic Streetlamps bathing the foggy square in warm amber pools!
    for (const [lx, lz, rot] of [
      [-8.5, 11.0, 0],
      [8.5, 11.0, Math.PI],
      [-12.5, -1.5, 0],
      [12.5, -1.5, Math.PI],
      [-8.5, -15.0, 0],
      [8.5, -15.0, Math.PI]
    ] as [number, number, number][]) {
      const lamp = buildGothicStreetLamp();
      lamp.group.position.set(lx, 0, lz);
      lamp.group.rotation.y = rot;
      this.transylvaniaGroup.add(lamp.group);
    }

    // Friar Carl's crimson-awning Field Workshop Stall + Sculpted 4-Wheel Stagecoach + North Trail Gate!
    const carlStall = buildMarketStall();
    carlStall.position.set(VILLAGE_CARL_WORKSHOP_POS.x - 1.4, 0, VILLAGE_CARL_WORKSHOP_POS.z);
    carlStall.rotation.y = Math.PI * 0.5;
    const wsLight = new THREE.PointLight(0xffcb66, 9.5, 16, 1.4);
    wsLight.position.set(VILLAGE_CARL_WORKSHOP_POS.x, 3.0, VILLAGE_CARL_WORKSHOP_POS.z);

    const eastStall = buildMarketStall();
    eastStall.position.set(13.5, 0, 8.5);
    eastStall.rotation.y = -Math.PI * 0.5;

    const stagecoach = buildStagecoachRig();
    stagecoach.position.set(VILLAGE_COACH_POS.x, 0, VILLAGE_COACH_POS.z + 2.4);

    // Perimeter gothic stone village fence & dense Carpathian spruce pines!
    for (const [px, pz, sc] of [
      [-26, 16, 1.2], [-25, 8, 1.0], [-27, -14, 1.35], [-10, -27, 1.3], [10, -27, 1.25],
      [26, 16, 1.15], [25, 8, 1.05], [27, -14, 1.3], [-18, 25, 1.15], [18, 25, 1.2]
    ] as [number, number, number][]) {
      const tree = buildCarpathianPine(sc);
      tree.position.set(px, 0, pz);
      this.transylvaniaGroup.add(tree);
    }
    const wallLowMat = new THREE.MeshStandardMaterial({ color: 0x3b4457, map: stoneTex, roughness: 0.85 });
    const northFenceL = new THREE.Mesh(new THREE.BoxGeometry(24, 1.8, 1.0), wallLowMat);
    northFenceL.position.set(-16, 0.9, -27.5);
    const northFenceR = northFenceL.clone();
    northFenceR.position.x = 16;
    const southFence = new THREE.Mesh(new THREE.BoxGeometry(58, 1.8, 1.0), wallLowMat);
    southFence.position.set(0, 0.9, 27.6);
    this.transylvaniaGroup.add(
      carlStall,
      wsLight,
      eastStall,
      stagecoach,
      northFenceL,
      northFenceR,
      southFence,
      this.buildArchGate(0x22c55e, VILLAGE_NORTH_GATE_POS.x, VILLAGE_NORTH_GATE_POS.z)
    );

    // 4 Destructible Supply Crates & 4 Illuminated Rooftop Grapple Anchors across the Village Square!
    for (const c of VILLAGE_CRATE_SPAWNS) {
      const crate = buildSupplyCrate();
      crate.position.set(c.x, 0, c.z);
      this.transylvaniaGroup.add(crate);
      this.crateVisuals.set(c.id, crate);
    }
    for (const a of VILLAGE_GRAPPLE_ANCHORS) {
      const vis = buildGrappleAnchorVisual();
      vis.group.position.set(a.x, a.y, a.z);
      this.transylvaniaGroup.add(vis.group);
      this.grappleVisuals.push({ id: a.id, group: vis.group, ringMat: vis.ringMat });
    }

    // --- ACT 2: FRANKENSTEIN WINDMILL & TESLA LAB COURTYARD ---
    const wmSky = new THREE.Mesh(
      new THREE.SphereGeometry(114, 24, 16),
      new THREE.MeshBasicMaterial({ map: stormSkyTex, side: THREE.BackSide, fog: false })
    );
    this.windmillGroup.add(wmSky);
    const wmFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(58, 58),
      new THREE.MeshStandardMaterial({ color: 0x4b586e, map: cobbleTex, roughness: 0.68, metalness: 0.16 })
    );
    wmFloor.rotation.x = -Math.PI * 0.5;
    const wmRoad = new THREE.Mesh(
      new THREE.PlaneGeometry(4.8, 42),
      new THREE.MeshStandardMaterial({ color: 0x3b475c, map: stoneTex, roughness: 0.62 })
    );
    wmRoad.rotation.x = -Math.PI * 0.5;
    wmRoad.position.y = 0.02;
    this.windmillGroup.add(wmFloor, wmRoad);

    const cyanGlowMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc });
    for (const col of WORLD_COLLIDERS) {
      if (col.zone !== "windmill_lab") continue;
      const w = col.maxX - col.minX;
      const d = col.maxZ - col.minZ;
      const cx = (col.minX + col.maxX) * 0.5;
      const cz = (col.minZ + col.maxZ) * 0.5;
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, col.height, d), darkStoneMat);
      m.position.set(cx, col.height * 0.5, cz);
      this.windmillGroup.add(m);

      if (col.id.includes("windmill_pillar")) {
        // Sculpted brass Tesla coil insulator caps atop each courtyard pillar!
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.35, 0.45, 10), goldMat);
        cap.position.set(cx, col.height + 0.22, cz);
        const coilRing = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.11, 8, 18), goldMat);
        coilRing.rotation.x = Math.PI * 0.5;
        coilRing.position.set(cx, col.height + 0.9, cz);
        const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 1), cyanGlowMat);
        orb.position.set(cx, col.height + 1.55, cz);
        const pl = new THREE.PointLight(0x38bdf8, 6.5, 15, 1.4);
        pl.position.set(cx, col.height + 1.7, cz);
        this.windmillGroup.add(cap, coilRing, orb, pl);
      } else if (col.id === "windmill_tower") {
        // Illuminated gothic laboratory windows & arched iron door on Frankenstein's Windmill Tower!
        for (const wy of [5.8, 9.6]) {
          const labWin = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 3.2), new THREE.MeshBasicMaterial({ map: lancetTex, color: 0xbaf2ff }));
          labWin.position.set(cx, wy, col.maxZ + 0.06);
          this.windmillGroup.add(labWin);
        }
        const archDoor = new THREE.Mesh(new THREE.BoxGeometry(3.8, 4.4, 0.3), oakMat);
        archDoor.position.set(cx, 2.2, col.maxZ + 0.12);
        this.windmillGroup.add(archDoor);
      }
    }

    // Live crackling cyan Tesla lightning arc connecting courtyard Tesla pylons to the Windmill Tower!
    const arcPts = [
      new THREE.Vector3(-12.6, 7.75, -0.6),
      new THREE.Vector3(-6.4, 10.4, -9.2),
      new THREE.Vector3(0, 14.5, -18.0),
      new THREE.Vector3(6.4, 10.4, -9.2),
      new THREE.Vector3(12.6, 7.75, -0.6)
    ];
    this.windmillArcLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(arcPts),
      new THREE.LineBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.85 })
    );
    this.windmillGroup.add(this.windmillArcLine);

    // Glowing floor power conduits from Dynamo Switches -> Frankenstein's Monster
    for (const sx of [WINDMILL_SWITCH_1_POS.x, WINDMILL_SWITCH_2_POS.x]) {
      const conduit = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 8.8), cyanGlowMat);
      conduit.rotation.x = -Math.PI * 0.5;
      conduit.rotation.z = sx < 0 ? -0.68 : 0.68;
      conduit.position.set(sx * 0.5, 0.04, -13.5);
      this.windmillGroup.add(conduit);
    }

    // Giant Rotating Windmill Blades with latticed canvas sails + glowing lightning rod spire!
    this.windmillBlades = new THREE.Group();
    this.windmillBlades.position.set(0, 11.5, -17.8);
    const bladeMat = new THREE.MeshStandardMaterial({ color: 0x7c4a24, roughness: 0.78 });
    const sailMat = new THREE.MeshStandardMaterial({
      color: 0xd6ccb8,
      roughness: 0.9,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide
    });
    for (let i = 0; i < 4; i += 1) {
      const bladeWrap = new THREE.Group();
      bladeWrap.rotation.z = (i * Math.PI) / 2;
      const spar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 9.2, 0.2), bladeMat);
      spar.position.y = 4.6;
      const sail = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 7.2), sailMat);
      sail.position.set(0.92, 5.2, 0.06);
      bladeWrap.add(spar, sail);
      this.windmillBlades.add(bladeWrap);
    }
    const wmRoof = new THREE.Mesh(new THREE.ConeGeometry(5.2, 5.5, 8), roofMat);
    wmRoof.position.set(0, 17.6, -21.1);
    const wmRod = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 4.5, 8), goldMat);
    wmRod.position.set(0, 21.8, -21.1);
    this.windmillGroup.add(this.windmillBlades, wmRoof, wmRod);

    // 2 Interactive Tesla Dynamo Switches
    this.dynamoSwitch1Mat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    this.dynamoSwitch2Mat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const buildDynamo = (x: number, z: number, mat: THREE.MeshBasicMaterial) => {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.95, 1.4, 10), goldMat);
      ped.position.y = 0.7;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.07, 6, 16), mat);
      ring.position.y = 1.95;
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), mat);
      orb.position.y = 1.95;
      const l = new THREE.PointLight(0x38bdf8, 8.5, 14, 1.4);
      l.position.y = 2.2;
      g.add(ped, ring, orb, l);
      return g;
    };
    for (const [bx, bz] of [[-7.2, 13.5], [7.2, 13.5], [-16.5, -12.0], [16.5, -12.0]] as [number, number][]) {
      const br = buildGothicBrazier();
      br.group.position.set(bx, 0, bz);
      this.windmillGroup.add(br.group);
    }
    for (const [px, pz, sc] of [
      [-23, 18, 1.2], [-24, 4, 1.3], [-22, -16, 1.35], [-13, -23, 1.25],
      [13, -23, 1.25], [22, -16, 1.35], [24, 4, 1.3], [23, 18, 1.2]
    ] as [number, number, number][]) {
      const pine = buildCarpathianPine(sc);
      pine.position.set(px, 0, pz);
      this.windmillGroup.add(pine);
    }
    for (const c of WINDMILL_CRATE_SPAWNS) {
      const crate = buildSupplyCrate();
      crate.position.set(c.x, 0, c.z);
      this.windmillGroup.add(crate);
      this.crateVisuals.set(c.id, crate);
    }
    this.windmillGroup.add(
      buildDynamo(WINDMILL_SWITCH_1_POS.x, WINDMILL_SWITCH_1_POS.z, this.dynamoSwitch1Mat),
      buildDynamo(WINDMILL_SWITCH_2_POS.x, WINDMILL_SWITCH_2_POS.z, this.dynamoSwitch2Mat),
      this.buildArchGate(0x22c55e, WINDMILL_EXIT_POS.x, WINDMILL_EXIT_POS.z)
    );

    // --- ACT 3: MIDNIGHT GORGE BRIDGE & SCULPTED ARMORED VALERIOUS STAGECOACH ---
    const gorgeSky = new THREE.Mesh(
      new THREE.SphereGeometry(114, 24, 16),
      new THREE.MeshBasicMaterial({ map: stormSkyTex, side: THREE.BackSide, fog: false })
    );
    this.carriageGroup.add(gorgeSky);
    const gorgeFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(62, 34),
      new THREE.MeshStandardMaterial({ color: 0x475569, map: cobbleTex, roughness: 0.72, metalness: 0.14 })
    );
    gorgeFloor.rotation.x = -Math.PI * 0.5;
    this.carriageGroup.add(gorgeFloor);

    for (const col of WORLD_COLLIDERS) {
      if (col.zone !== "carriage_crypt") continue;
      const w = col.maxX - col.minX;
      const d = col.maxZ - col.minZ;
      const cx = (col.minX + col.maxX) * 0.5;
      const cz = (col.minZ + col.maxZ) * 0.5;
      if (col.id === "carriage_coach_body") {
        // Sculpted 4-wheel Armored Valerious Stagecoach moving at 18 m/s down the Midnight Gorge!
        const armoredCoach = buildStagecoachRig();
        armoredCoach.scale.set(1.22, 1.15, 1.25);
        armoredCoach.position.set(cx, 0, cz);
        this.carriageCoachMesh = armoredCoach;
        this.carriageGroup.add(armoredCoach);
        continue;
      }
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(w, col.height, d), darkStoneMat);
      pillar.position.set(cx, col.height * 0.5, cz);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.4, d + 0.5), goldMat);
      cap.position.set(cx, col.height + 0.2, cz);
      const garg = buildRooftopGargoyle();
      garg.position.set(cx, col.height + 0.4, cz);
      garg.rotation.y = cx < 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      this.carriageGroup.add(pillar, cap, garg);
    }
    // Gothic stone bridge parapets + 6 Victorian glowing bridge streetlamps + mountain cliff pines!
    for (const sideZ of [-15.8, 15.8]) {
      const parapet = new THREE.Mesh(new THREE.BoxGeometry(60, 1.55, 1.1), wallLowMat);
      parapet.position.set(0, 0.78, sideZ);
      this.carriageGroup.add(parapet);
    }
    for (const [lx, lz, rot] of [
      [-18, -14.2, Math.PI * 0.5], [0, -14.2, Math.PI * 0.5], [18, -14.2, Math.PI * 0.5],
      [-18, 14.2, -Math.PI * 0.5], [18, 14.2, -Math.PI * 0.5]
    ] as [number, number, number][]) {
      const lamp = buildGothicStreetLamp();
      lamp.group.position.set(lx, 0, lz);
      lamp.group.rotation.y = rot;
      this.carriageGroup.add(lamp.group);
    }
    for (const [px, pz, sc] of [
      [-26, -19, 1.5], [-14, -20, 1.4], [14, -20, 1.45], [26, -19, 1.5],
      [-26, 19, 1.45], [26, 19, 1.45], [-29, 0, 1.35], [29, 0, 1.35]
    ] as [number, number, number][]) {
      const tree = buildCarpathianPine(sc);
      tree.position.set(px, 0, pz);
      this.carriageScrollProps.push(tree);
      this.carriageGroup.add(tree);
    }

    // Glowing Nitroglycerin Decoy Barrel on the gorge bridge span!
    const nitroGroup = new THREE.Group();
    nitroGroup.position.set(CARRIAGE_NITRO_POS.x, CARRIAGE_NITRO_POS.y, CARRIAGE_NITRO_POS.z);
    const barrelMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.62, 1.45, 12),
      new THREE.MeshStandardMaterial({
        color: 0xb91c1c,
        emissive: 0xf97316,
        emissiveIntensity: 0.9,
        roughness: 0.4
      })
    );
    const nitroLight = new THREE.PointLight(0xf97316, 10.0, 16, 1.4);
    nitroLight.position.y = 0.8;
    nitroGroup.add(barrelMesh, nitroLight);
    this.nitroBarrelGroup = nitroGroup;
    this.carriageGroup.add(nitroGroup);
    for (const c of CARRIAGE_CRATE_SPAWNS) {
      const crate = buildSupplyCrate();
      crate.position.set(c.x, 0, c.z);
      this.carriageGroup.add(crate);
      this.crateVisuals.set(c.id, crate);
    }
    const coachLight = new THREE.PointLight(0xffb84d, 9.5, 22, 1.3);
    coachLight.position.set(CARRIAGE_COACH_POS.x, 4.4, CARRIAGE_COACH_POS.z + 2.8);
    this.carriageGroup.add(coachLight, this.buildArchGate(0x38bdf8, CARRIAGE_EXIT_POS.x, CARRIAGE_EXIT_POS.z));

    // --- ACT 4: VAULTED ICE MIRROR PORTAL & CASTLE DRACULA GALLERY ---
    const iceSky = new THREE.Mesh(
      new THREE.SphereGeometry(114, 24, 16),
      new THREE.MeshBasicMaterial({ map: stormSkyTex, side: THREE.BackSide, fog: false })
    );
    this.castleGalleryGroup.add(iceSky);
    const iceFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(60, 52),
      new THREE.MeshStandardMaterial({ color: 0x6488b0, map: stoneTex, roughness: 0.24, metalness: 0.36 })
    );
    iceFloor.rotation.x = -Math.PI * 0.5;
    this.castleGalleryGroup.add(iceFloor);

    // 5 Soaring Gothic Ribbed Stone Ceiling Arches + Frost-rimmed side walls & icy lancet windows!
    for (const az of [-18, -9, 0, 9, 18]) {
      const arch = new THREE.Mesh(new THREE.TorusGeometry(27.5, 0.72, 8, 30, Math.PI), darkStoneMat);
      arch.position.set(0, 7.2, az);
      arch.scale.set(1, 0.45, 1);
      this.castleGalleryGroup.add(arch);
    }
    for (const side of [-1, 1]) {
      const sideWall = new THREE.Mesh(new THREE.BoxGeometry(1.4, 13.5, 52), darkStoneMat);
      sideWall.position.set(side * 28.8, 6.75, 0);
      this.castleGalleryGroup.add(sideWall);
      for (const wz of [-14, -4, 6, 14]) {
        const iceWin = new THREE.Mesh(
          new THREE.PlaneGeometry(2.8, 6.4),
          new THREE.MeshBasicMaterial({ map: lancetTex, color: 0xbae6fd })
        );
        iceWin.position.set(side * 27.95, 6.6, wz);
        iceWin.rotation.y = side < 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        this.castleGalleryGroup.add(iceWin);
      }
    }

    const iceCrystalMat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x0284c7,
      emissiveIntensity: 0.72,
      roughness: 0.14,
      metalness: 0.35,
      transparent: true,
      opacity: 0.86
    });
    for (const col of WORLD_COLLIDERS) {
      if (col.zone !== "castle_gallery") continue;
      const w = col.maxX - col.minX;
      const d = col.maxZ - col.minZ;
      const cx = (col.minX + col.maxX) * 0.5;
      const cz = (col.minZ + col.maxZ) * 0.5;
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, col.height, d), darkStoneMat);
      m.position.set(cx, col.height * 0.5, cz);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.45, d + 0.5), goldMat);
      cap.position.set(cx, col.height, cz);
      // Translucent Ice Crystal Cluster clinging to each gothic gallery column!
      const crystal = new THREE.Mesh(new THREE.ConeGeometry(0.95, 3.2, 6), iceCrystalMat);
      crystal.position.set(cx + (cx < 0 ? 1.5 : -1.5), 1.6, cz);
      crystal.rotation.z = cx < 0 ? -0.24 : 0.24;
      this.castleGalleryGroup.add(m, cap, crystal);
    }

    // Ornate Gilded Baroque Oil-Painting Frame housing the Swirling Ice Mirror Portal!
    const portalFrame = new THREE.Mesh(new THREE.BoxGeometry(8.8, 8.6, 0.55), goldMat);
    portalFrame.position.set(CASTLE_PORTAL_POS.x, 4.3, CASTLE_PORTAL_POS.z + 2.05);
    this.icePortalMesh = new THREE.Mesh(
      new THREE.CircleGeometry(3.8, 28),
      new THREE.MeshBasicMaterial({ map: iceTex, side: THREE.DoubleSide })
    );
    this.icePortalMesh.position.set(CASTLE_PORTAL_POS.x, 4.3, CASTLE_PORTAL_POS.z + 1.68);
    const iceLight = new THREE.PointLight(0x38bdf8, 12.0, 26, 1.3);
    iceLight.position.set(CASTLE_PORTAL_POS.x, 4.5, CASTLE_PORTAL_POS.z - 1.5);
    this.castleGalleryGroup.add(
      portalFrame,
      this.icePortalMesh,
      iceLight,
      this.buildArchGate(0xf43f5e, CASTLE_SPIRE_GATE_POS.x, CASTLE_SPIRE_GATE_POS.z)
    );
    for (const c of CASTLE_COIL_POSITIONS) {
      const coil = buildLightningCoilRig();
      coil.group.position.set(c.x, 0, c.z);
      this.castleGalleryGroup.add(coil.group);
      this.coilVisuals.set(c.id, coil);
    }
    // 3 Live Energy Tether Beams connecting active Lightning Coils -> Twin Vampire Brides!
    for (let i = 0; i < 3; i += 1) {
      const geom = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
      const line = new THREE.Line(
        geom,
        new THREE.LineBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.9 })
      );
      line.visible = false;
      this.castleGalleryGroup.add(line);
      this.coilTetherLines.push(line);
    }
    for (const [bx, bz] of [[-12, 13], [12, 13], [-16, -15], [16, -15]] as [number, number][]) {
      const br = buildGothicBrazier();
      br.group.position.set(bx, 0, bz);
      this.castleGalleryGroup.add(br.group);
    }
    for (const c of CASTLE_CRATE_SPAWNS) {
      const crate = buildSupplyCrate();
      crate.position.set(c.x, 0, c.z);
      this.castleGalleryGroup.add(crate);
      this.crateVisuals.set(c.id, crate);
    }

    // --- ACT 5 FINALE: CASTLE DRACULA BLOOD-MOON SPIRE ---
    this.bloodSkyDome = new THREE.Mesh(
      new THREE.SphereGeometry(118, 28, 18),
      new THREE.MeshBasicMaterial({ map: bloodSkyTex, side: THREE.BackSide, fog: false })
    );
    this.draculaSpireGroup.add(this.bloodSkyDome);

    const spireFloor = new THREE.Mesh(
      new THREE.CircleGeometry(26, 40),
      new THREE.MeshStandardMaterial({ color: 0x3b3248, map: stoneTex, roughness: 0.45, metalness: 0.22 })
    );
    spireFloor.rotation.x = -Math.PI * 0.5;
    spireFloor.receiveShadow = true;
    const ritualRing = new THREE.Mesh(
      new THREE.RingGeometry(8.5, 9.2, 40),
      new THREE.MeshBasicMaterial({ color: 0xf43f5e, side: THREE.DoubleSide, transparent: true, opacity: 0.55 })
    );
    ritualRing.rotation.x = -Math.PI * 0.5;
    ritualRing.position.y = 0.04;
    this.draculaSpireGroup.add(spireFloor, ritualRing);

    // Carved gothic crenellated spire parapet battlements ringing the circular tower roof!
    for (let i = 0; i < 24; i += 1) {
      const a = (i / 24) * Math.PI * 2;
      const merlon = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.2, 1.1), darkStoneMat);
      merlon.position.set(Math.cos(a) * 24.8, 1.1, Math.sin(a) * 24.8);
      merlon.rotation.y = -a + Math.PI * 0.5;
      this.draculaSpireGroup.add(merlon);
    }

    for (const col of WORLD_COLLIDERS) {
      if (col.zone !== "dracula_spire") continue;
      const w = col.maxX - col.minX;
      const d = col.maxZ - col.minZ;
      const cx = (col.minX + col.maxX) * 0.5;
      const cz = (col.minZ + col.maxZ) * 0.5;
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, col.height, d), darkStoneMat);
      m.position.set(cx, col.height * 0.5, cz);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.55, 0.45, d + 0.55), goldMat);
      cap.position.set(cx, col.height + 0.22, cz);
      const garg = buildRooftopGargoyle();
      garg.position.set(cx, col.height + 0.45, cz);
      garg.rotation.y = Math.atan2(-cx, -cz);
      this.draculaSpireGroup.add(m, cap, garg);
    }

    // Towering Gothic Stone Clocktower + Roman Numeral Midnight Dial overlooking the Blood-Moon Spire!
    const clockTowerBody = new THREE.Mesh(new THREE.BoxGeometry(11.5, 24.0, 5.2), darkStoneMat);
    clockTowerBody.position.set(0, 12.0, -25.8);
    const clockSpire = new THREE.Mesh(new THREE.ConeGeometry(7.2, 11.0, 4), roofMat);
    clockSpire.rotation.y = Math.PI * 0.25;
    clockSpire.position.set(0, 29.5, -25.8);
    const clockFace = new THREE.Mesh(
      new THREE.CircleGeometry(4.4, 32),
      new THREE.MeshBasicMaterial({ map: clockDialTex, color: 0xfff8dc })
    );
    clockFace.position.set(0, 12.4, -23.08);
    const clockRim = new THREE.Mesh(new THREE.TorusGeometry(4.55, 0.36, 10, 32), goldMat);
    clockRim.position.set(0, 12.4, -23.0);
    const hourHand = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.3, 0.14), new THREE.MeshBasicMaterial({ color: 0x1c120d }));
    hourHand.position.set(0, 13.45, -22.86);
    this.clockHandGroup = new THREE.Group();
    this.clockHandGroup.position.set(0, 12.4, -22.8);
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.24, 3.6, 0.14), new THREE.MeshBasicMaterial({ color: 0x991b1b }));
    hand.position.y = 1.65;
    const handHub = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 8), goldMat);
    this.clockHandGroup.add(hand, handHub);
    const clockLight = new THREE.PointLight(0xf43f5e, 12.0, 34, 1.2);
    clockLight.position.set(0, 11.8, -18.2);
    this.draculaSpireGroup.add(clockTowerBody, clockSpire, clockFace, clockRim, hourHand, this.clockHandGroup, clockLight);

    // Emerald-silver Cure Serum Pedestal at North Spire rim (lights up vividly during Phase 3 Cure Race!)
    this.curePedestal = buildCurePedestalRig();
    this.curePedestal.group.position.set(SPIRE_CURE_PEDESTAL_POS.x, 0, SPIRE_CURE_PEDESTAL_POS.z);
    this.draculaSpireGroup.add(this.curePedestal.group);

    for (const [bx, bz] of [[-8, 12], [8, 12], [-14, -4], [14, -4]] as [number, number][]) {
      const br = buildGothicBrazier();
      br.group.position.set(bx, 0, bz);
      this.draculaSpireGroup.add(br.group);
    }
  }

  private async initOptionalGlbOverrides(): Promise<void> {
    const manifest = await this.modelLoader.loadManifest("assets/models/manifest.json");
    await this.modelLoader.applyOverrides(manifest, {
      van_helsing: { container: this.heroRig.root, defaultHeight: 1.85 },
      silver_werewolf: { container: this.wolfHeroRig.root, defaultHeight: 2.3 },
      anna: { container: this.annaRig, defaultHeight: 1.72 },
      carl: { container: this.carlFieldRig, defaultHeight: 1.75 },
      monster: { container: this.monsterRig, defaultHeight: 2.45 },
      hyde: { container: this.hydeRig.root, defaultHeight: 2.4 },
      marishka: { container: this.marishkaRig.root, defaultHeight: 2.0 },
      aleera: { container: this.aleeraRig.root, defaultHeight: 2.0 },
      verona: { container: this.veronaRig.root, defaultHeight: 2.0 },
      dracula: { container: this.draculaRig.root, defaultHeight: 2.35 }
    });
  }

  private buildBudapestBallroomScene(): void {
    const marbleFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 34),
      new THREE.MeshStandardMaterial({ color: 0x451a24, roughness: 0.22, metalness: 0.28 })
    );
    marbleFloor.rotation.x = -Math.PI * 0.5;
    this.budapestGroup.add(marbleFloor);

    const goldMat = new THREE.MeshStandardMaterial({ color: 0xf0b840, metalness: 0.88, roughness: 0.22 });
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x2f1822, roughness: 0.72 });

    // Grand Gilded Ballroom Columns & Overhead Crystal Chandeliers
    for (const [cx, cz] of [[-13.5, -8.5], [13.5, -8.5], [-13.5, 6.5], [13.5, 6.5]] as [number, number][]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.95, 9.5, 12), wallMat);
      col.position.set(cx, 4.75, cz);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.14, 8, 16), goldMat);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(cx, 8.8, cz);
      this.budapestGroup.add(col, ring);
    }
    for (const cz of [-6.0, 4.0]) {
      const chand = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.12, 8, 20), goldMat);
      chand.rotation.x = Math.PI * 0.5;
      chand.position.set(0, 8.4, cz);
      const light = new THREE.PointLight(0xffd28a, 14.0, 32, 1.2);
      light.position.set(0, 7.6, cz);
      this.budapestGroup.add(chand, light);
    }

    // Colossal Gilded Wall Mirror at North Wall (z = -14.8): glass sheen + gilded frame + deep mirror chamber!
    const mirrorChamber = new THREE.Mesh(
      new THREE.PlaneGeometry(36, 26),
      new THREE.MeshStandardMaterial({ color: 0x261018, roughness: 0.35 })
    );
    mirrorChamber.rotation.x = -Math.PI * 0.5;
    mirrorChamber.position.set(0, 0.01, BUDAPEST_MIRROR_POS.z - 12);
    const mirrorGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 9.2),
      new THREE.MeshStandardMaterial({
        color: 0x93c5fd,
        metalness: 0.72,
        roughness: 0.08,
        transparent: true,
        opacity: 0.24
      })
    );
    mirrorGlass.position.set(0, 4.6, BUDAPEST_MIRROR_POS.z);
    const frameTop = new THREE.Mesh(new THREE.BoxGeometry(25.2, 0.7, 0.5), goldMat);
    frameTop.position.set(0, 9.3, BUDAPEST_MIRROR_POS.z);
    const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.7, 9.6, 0.5), goldMat);
    frameL.position.set(-12.3, 4.6, BUDAPEST_MIRROR_POS.z);
    const frameR = frameL.clone();
    frameR.position.x = 12.3;
    this.budapestGroup.add(mirrorChamber, mirrorGlass, frameTop, frameL, frameR);

    // Build 8 Masquerade Waltzer Rigs + 4 Reflected Human Rigs behind the giant mirror glass!
    const makeBallroomDancer = (gownHex: number, isReflection: boolean): THREE.Group => {
      const g = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({
        color: gownHex,
        roughness: 0.45,
        transparent: isReflection,
        opacity: isReflection ? 0.65 : 1.0
      });
      const skirt = new THREE.Mesh(new THREE.ConeGeometry(0.56, 1.35, 14), mat);
      skirt.position.y = 0.68;
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.16, 0.55, 10), mat);
      torso.position.y = 1.48;
      const head = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 10, 8),
        new THREE.MeshStandardMaterial({ color: 0xebd0bd, roughness: 0.55 })
      );
      head.position.y = 1.92;
      const mask = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.08, 0.1), goldMat);
      mask.position.set(0, 1.94, 0.14);
      g.add(skirt, torso, head, mask);
      return g;
    };

    const guestIds: [string, number, boolean][] = [
      ["ball_guest_human_1", 0x991b1b, true],
      ["ball_guest_vamp_1", 0x4c1d95, false],
      ["ball_guest_human_2", 0x1d4ed8, true],
      ["ball_guest_vamp_2", 0x881337, false],
      ["ball_guest_human_3", 0x065f46, true],
      ["ball_guest_vamp_3", 0x701a75, false],
      ["ball_guest_human_4", 0x92400e, true],
      ["ball_guest_vamp_4", 0x9f1239, false]
    ];
    for (const [gid, hex, castsRefl] of guestIds) {
      const dancer = makeBallroomDancer(hex, false);
      this.ballroomGuestMeshes.set(gid, dancer);
      this.budapestGroup.add(dancer);
      if (castsRefl) {
        const refl = makeBallroomDancer(hex, true);
        this.ballroomMirrorMeshes.set(gid, refl);
        this.budapestGroup.add(refl);
      }
    }

    // Valerious 3-Ring Latin Mural Shrine inside Castle Gallery Entry (x=-6.8, z=17.5)
    const muralPed = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, 1.8, 12), wallMat);
    muralPed.position.set(CASTLE_MURAL_POS.x, 0.9, CASTLE_MURAL_POS.z);
    const muralRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.05, 0.11, 8, 24),
      new THREE.MeshBasicMaterial({ color: 0xfacc15 })
    );
    muralRing.position.set(CASTLE_MURAL_POS.x, 2.5, CASTLE_MURAL_POS.z);
    const muralLight = new THREE.PointLight(0xfacc15, 8.0, 14, 1.4);
    muralLight.position.set(CASTLE_MURAL_POS.x, 2.8, CASTLE_MURAL_POS.z);
    this.muralShrineRing = muralRing;
    this.castleGalleryGroup.add(muralPed, muralRing, muralLight);

    this.budapestGroup.add(this.buildArchGate(0x38bdf8, BUDAPEST_EXIT_POS.x, BUDAPEST_EXIT_POS.z));
    this.budapestGroup.visible = false;
  }

  private buildSacredRelicPedestals(): void {
    const zoneGroups: Partial<Record<ZoneId, THREE.Group>> = {
      vatican_sanctuary: this.vaticanGroup,
      transylvania_hub: this.transylvaniaGroup,
      windmill_lab: this.windmillGroup
    };
    for (const rel of WORLD_RELIC_PEDESTALS) {
      const grp = zoneGroups[rel.zone];
      if (!grp) continue;
      const rig = buildSacredRelicPedestal(rel.key, rel.accentHex);
      rig.group.position.set(rel.x, 0, rel.z);
      grp.add(rig.group);
      this.relicVisuals.set(rel.key, rig);
    }
  }

  private buildPrologue1887Scene(): void {
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.85 });
    const timberMat = new THREE.MeshStandardMaterial({ color: 0x5c3c24, roughness: 0.82 });

    const floor = new THREE.Mesh(new THREE.CircleGeometry(15.5, 24), stoneMat);
    floor.rotation.x = -Math.PI * 0.5;
    this.prologueGroup.add(floor);

    const wall = new THREE.Mesh(
      new THREE.CylinderGeometry(15.2, 15.6, 18, 24, 1, true),
      new THREE.MeshStandardMaterial({ color: 0x374151, side: THREE.BackSide, roughness: 0.9 })
    );
    wall.position.y = 9.0;
    this.prologueGroup.add(wall);

    for (const s of WALKABLE_SURFACES) {
      if (s.zone !== "prologue_1887") continue;
      const w = s.maxX - s.minX;
      const d = s.maxZ - s.minZ;
      const cx = (s.minX + s.maxX) * 0.5;
      const cz = (s.minZ + s.maxZ) * 0.5;
      if (s.rampAxis === "flat") {
        const deck = new THREE.Mesh(new THREE.BoxGeometry(w, 0.35, d), timberMat);
        deck.position.set(cx, s.startY - 0.18, cz);
        this.prologueGroup.add(deck);
      } else {
        const steps = 10;
        for (let k = 0; k < steps; k += 1) {
          const frac = (k + 0.5) / steps;
          const y = s.startY + (s.endY - s.startY) * frac;
          const sm = new THREE.Mesh(
            new THREE.BoxGeometry(
              s.rampAxis === "x" ? w / steps + 0.12 : w,
              0.3,
              s.rampAxis === "z" ? d / steps + 0.12 : d
            ),
            timberMat
          );
          sm.position.set(
            s.rampAxis === "x" ? s.minX + (k + 0.5) * (w / steps) : cx,
            y - 0.15,
            s.rampAxis === "z" ? s.minZ + (k + 0.5) * (d / steps) : cz
          );
          this.prologueGroup.add(sm);
        }
      }
    }

    const firePlane = new THREE.Mesh(
      new THREE.CircleGeometry(14.8, 24),
      new THREE.MeshBasicMaterial({
        color: 0xf97316,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide
      })
    );
    firePlane.rotation.x = -Math.PI * 0.5;
    firePlane.position.y = -1.4;
    this.prologueFirePlane = firePlane;
    this.prologueGroup.add(firePlane);

    const escGate = this.buildArchGate(0xe2e8f0, PROLOGUE_ESCAPE_POS.x, PROLOGUE_ESCAPE_POS.z);
    escGate.position.y = PROLOGUE_ESCAPE_POS.y;
    this.prologueGroup.add(escGate);
    for (const a of PROLOGUE_GRAPPLE_ANCHORS) {
      const gv = buildGrappleAnchorVisual();
      gv.group.position.set(a.x, a.y, a.z);
      this.prologueGroup.add(gv.group);
      this.grappleVisuals.push({ id: a.id, group: gv.group, ringMat: gv.ringMat });
    }
    this.prologueGroup.visible = false;
  }

  private syncZoneAtmosphere(zone: ZoneId): void {
    if (this.activeZone === zone) return;
    this.activeZone = zone;
    this.prologueGroup.visible = zone === "prologue_1887";
    this.parisGroup.visible = zone === "paris_notre_dame";
    this.vaticanGroup.visible = zone === "vatican_sanctuary";
    this.transylvaniaGroup.visible = zone === "transylvania_hub";
    this.windmillGroup.visible = zone === "windmill_lab";
    this.carriageGroup.visible = zone === "carriage_crypt";
    this.budapestGroup.visible = zone === "budapest_ballroom";
    this.castleGalleryGroup.visible = zone === "castle_gallery";
    this.draculaSpireGroup.visible = zone === "dracula_spire";

    if (zone === "budapest_ballroom") {
      this.scene.background = new THREE.Color(0x210d16);
      this.scene.fog = new THREE.FogExp2(0x260f19, 0.011);
      this.scene.environment = this.vaticanEnvMap;
      this.hemiLight.color.setHex(0xffd6a5);
      this.hemiLight.groundColor.setHex(0x3a1822);
      this.hemiLight.intensity = 1.4;
      this.dirLight.color.setHex(0xffe4b5);
      this.dirLight.intensity = 1.65;
      this.fillLight.color.setHex(0xf43f5e);
      this.fillLight.intensity = 0.65;
      this.heroRimLight.color.setHex(0xfde68a);
      this.heroRimLight.intensity = 4.0;
    } else if (zone === "vatican_sanctuary") {
      this.scene.background = new THREE.Color(0x281e17);
      this.scene.fog = new THREE.FogExp2(0x2a1f18, 0.0085);
      this.scene.environment = this.vaticanEnvMap;
      this.hemiLight.color.setHex(0xffe4b8);
      this.hemiLight.groundColor.setHex(0x4c3a2d);
      this.hemiLight.intensity = 1.55;
      this.dirLight.color.setHex(0xffebd0);
      this.dirLight.intensity = 1.35;
      this.fillLight.color.setHex(0x9bc4ff);
      this.fillLight.intensity = 0.45;
      this.heroRimLight.color.setHex(0xffdca0);
      this.heroRimLight.intensity = 3.6;
    } else if (zone === "dracula_spire") {
      this.scene.background = new THREE.Color(0x1f0912);
      this.scene.fog = new THREE.FogExp2(0x290b17, 0.0105);
      this.scene.environment = this.parisEnvMap;
      this.hemiLight.color.setHex(0xff8fa3);
      this.hemiLight.groundColor.setHex(0x2f1826);
      this.hemiLight.intensity = 1.45;
      this.dirLight.color.setHex(0xffc2d1);
      this.dirLight.intensity = 1.8;
      this.fillLight.color.setHex(0x7dd3fc);
      this.fillLight.intensity = 0.7;
      this.heroRimLight.color.setHex(0xbae6fd);
      this.heroRimLight.intensity = 4.6;
    } else if (zone === "castle_gallery") {
      this.scene.background = new THREE.Color(0x0d1b36);
      this.scene.fog = new THREE.FogExp2(0x112447, 0.0105);
      this.scene.environment = this.parisEnvMap;
      this.hemiLight.color.setHex(0x93c5fd);
      this.hemiLight.groundColor.setHex(0x24344d);
      this.hemiLight.intensity = 1.5;
      this.dirLight.color.setHex(0xe0f2fe);
      this.dirLight.intensity = 1.75;
      this.fillLight.color.setHex(0x38bdf8);
      this.fillLight.intensity = 0.8;
      this.heroRimLight.color.setHex(0xe0f2fe);
      this.heroRimLight.intensity = 4.2;
    } else {
      this.scene.background = new THREE.Color(0x13203b);
      this.scene.fog = new THREE.FogExp2(0x182744, 0.011);
      this.scene.environment = this.parisEnvMap;
      this.hemiLight.color.setHex(0x88b4f0);
      this.hemiLight.groundColor.setHex(0x2d3a54);
      this.hemiLight.intensity = 1.45;
      this.dirLight.color.setHex(0xdcecff);
      this.dirLight.intensity = 1.95;
      this.fillLight.color.setHex(0xffb45e);
      this.fillLight.intensity = 0.65;
      this.heroRimLight.color.setHex(0xd0e6ff);
      this.heroRimLight.intensity = 4.2;
    }
  }

  resize(width: number, height: number): void {
    this.width = Math.max(1, Math.floor(width));
    this.height = Math.max(1, Math.floor(height));
    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();
    if (this.renderer) {
      this.renderer.setSize(this.width, this.height, false);
    }
    this.postFx.resize(this.width, this.height);
  }

  projectWorldToScreen(wx: number, wy: number, wz: number): ProjectedPoint {
    const v = new THREE.Vector3(wx, wy, wz);
    v.project(this.camera);
    const inFront = v.z < 1;
    const x = (v.x * 0.5 + 0.5) * this.width;
    const y = (-v.y * 0.5 + 0.5) * this.height;
    const visible = inFront && x >= -40 && x <= this.width + 40 && y >= -40 && y <= this.height + 40;
    return { x, y, visible, inFront };
  }

  handleEvents(events: SimEvent[]): void {
    for (const ev of events) {
      const x = ev.x ?? 0;
      const y = ev.y ?? 1.0;
      const z = ev.z ?? 0;
      if (ev.kind === "crate_break") {
        this.spawnDebrisBurst(x, y, z, 16, 0x7c4a24, 0xd97706, 7.2);
      } else if (ev.kind === "hyde_slam") {
        this.spawnDebrisBurst(x, 0.25, z, 16, 0x64748b, 0x94a3b8, 8.0);
      } else if (ev.kind === "grapple_land") {
        this.spawnDebrisBurst(x, 0.2, z, 8, 0x93c5fd, 0x64748b, 4.6);
      } else if (ev.kind === "headshot_crit" || ev.kind === "stake_finisher" || ev.kind === "target_stagger") {
        this.spawnDebrisBurst(x, y, z, 14, 0xfde047, 0xe0f2fe, 7.6);
      } else if (ev.kind === "hit_crit" || ev.kind === "hit_enemy" || ev.kind === "wing_cripple") {
        this.spawnDebrisBurst(x, y, z, 6, 0xfef08a, 0xbae6fd, 5.2);
      } else if (ev.kind === "coil_shatter" || ev.kind === "aegis_shatter") {
        this.spawnDebrisBurst(x, y, z, 18, 0x38bdf8, 0xfef08a, 8.6);
      } else if (ev.kind === "sunlight_burst") {
        this.spawnDebrisBurst(x, y, z, 14, 0xfef08a, 0xf59e0b, 7.4);
      } else if (ev.kind === "vampire_dissolve" || ev.kind === "hyde_defeated") {
        this.spawnDebrisBurst(x, y, z, 22, 0xe2e8f0, 0xf43f5e, 6.2);
      } else if (ev.kind === "fire_surge") {
        this.spawnDebrisBurst(x, y, z, 12, 0xf97316, 0xfef08a, 5.5);
      }
    }
  }

  private spawnDebrisBurst(
    x: number,
    y: number,
    z: number,
    count: number,
    colorA: number,
    colorB: number,
    speed: number
  ): void {
    let spawned = 0;
    for (const d of this.debrisPool) {
      if (d.life > 0) continue;
      const ang = Math.random() * Math.PI * 2;
      const spd = speed * (0.45 + Math.random() * 0.85);
      d.mesh.position.set(x + (Math.random() - 0.5) * 0.4, y + Math.random() * 0.4, z + (Math.random() - 0.5) * 0.4);
      d.mesh.scale.setScalar(0.75 + Math.random() * 0.8);
      (d.mesh.material as THREE.MeshStandardMaterial).color.setHex(spawned % 2 === 0 ? colorA : colorB);
      d.vx = Math.cos(ang) * spd;
      d.vy = 3.2 + Math.random() * 5.2;
      d.vz = Math.sin(ang) * spd;
      d.rx = (Math.random() - 0.5) * 14;
      d.ry = (Math.random() - 0.5) * 14;
      d.duration = 0.7 + Math.random() * 0.45;
      d.life = d.duration;
      d.mesh.visible = true;
      spawned += 1;
      if (spawned >= count) break;
    }
  }

  render(sim: VanHelsingSimulation, dt: number): void {
    this.syncZoneAtmosphere(sim.zone);

    // Unified dual-view camera pose (or cinematic gothic Title orbit when on Title screen!)
    const pose = computeDualViewCameraPose(sim);
    this.lastCameraPose = pose;

    if (sim.phase === "title" && !sim.reducedMotion) {
      const a = sim.elapsed * 0.14;
      this.camera.position.set(Math.sin(a) * 12.5, 4.6 + Math.sin(a * 1.4) * 0.6, 11.2 + Math.cos(a) * 3.0);
      this.camera.lookAt(0, 5.2, -13.5);
      if (Math.abs(this.camera.fov - 62) > 0.1) {
        this.camera.fov = 62;
        this.camera.updateProjectionMatrix();
      }
      this.camera.updateMatrixWorld();
      this.heroRig.root.visible = false;
      this.viewmodel.root.visible = false;
      this.updateParisVisuals(sim, dt);
      this.updateDynamicVfx(sim, dt);
      this.flushFrame(sim);
      return;
    }

    // Cinematic Vatican Camera Framing for Confession Booth, Altar Briefing, and Secret Armory 3D Weapon Zoom!
    const useCinematic =
      sim.zone === "vatican_sanctuary" &&
      (sim.phase === "confession" ||
        sim.phase === "armory" ||
        (sim.phase === "dialogue" && sim.dialogueCameraFocus !== "none"));

    if (useCinematic) {
      let tx = pose.posX;
      let ty = pose.posY;
      let tz = pose.posZ;
      let lx = pose.lookX;
      let ly = pose.lookY;
      let lz = pose.lookZ;
      let targetFov = 50;

      if (sim.phase === "confession") {
        // Intimate candlelit close-up framing swinging door, crimson curtain, glowing lattice & priest silhouette
        tx = -4.45;
        ty = 1.95;
        tz = -9.55;
        lx = -7.85;
        ly = 1.65;
        lz = -10.0;
        targetFov = 46;
      } else if (sim.phase === "armory") {
        // Museum turntable close-up framed squarely in the open LEFT 40% showcase viewport!
        const rack =
          WEAPON_RACKS.find((r) => r.weaponId === sim.armoryFocusWeapon) || WEAPON_RACKS[2];
        const isEast = rack.x > 0;
        const inwardDir = isEast ? -1 : 1;
        // Facing East (+X), camera-right is +Z; facing West (-X), camera-right is -Z.
        // Shifting lookAt toward camera-right places the 3D pedestal squarely on the LEFT showcase window!
        const rightZ = isEast ? 1 : -1;
        tx = rack.x + inwardDir * 4.15;
        ty = 2.18;
        tz = rack.z + rightZ * 0.6;
        lx = rack.x;
        ly = 1.48;
        lz = rack.z + rightZ * 2.35;
        targetFov = 46;
      } else if (sim.dialogueCameraFocus === "altar") {
        // Frame Cardinal Jinette holding the crimson-sealed mission scroll under the gilded cross & Rose Window
        tx = 0;
        ty = 2.55;
        tz = -12.6;
        lx = 0;
        ly = 2.45;
        lz = -19.2;
        targetFov = 52;
      } else if (sim.dialogueCameraFocus === "carl") {
        tx = VATICAN_CARL_POS.x + 2.8;
        ty = 1.85;
        tz = VATICAN_CARL_POS.z - 2.4;
        lx = VATICAN_CARL_POS.x;
        ly = 1.45;
        lz = VATICAN_CARL_POS.z;
        targetFov = 50;
      }

      if (!this.cinematicInitialized || sim.reducedMotion) {
        this.cinematicCamPos.set(tx, ty, tz);
        this.cinematicLookPos.set(lx, ly, lz);
        this.cinematicInitialized = true;
      } else {
        const blend = Math.min(1, dt * 6.5);
        this.cinematicCamPos.lerp(new THREE.Vector3(tx, ty, tz), blend);
        this.cinematicLookPos.lerp(new THREE.Vector3(lx, ly, lz), blend);
      }

      this.camera.position.copy(this.cinematicCamPos);
      this.camera.lookAt(this.cinematicLookPos);
      if (Math.abs(this.camera.fov - targetFov) > 0.08) {
        this.camera.fov = sim.reducedMotion
          ? targetFov
          : this.camera.fov + (targetFov - this.camera.fov) * Math.min(1, dt * 7);
        this.camera.updateProjectionMatrix();
      }
      this.camera.updateMatrixWorld();
      this.heroRig.root.visible = sim.phase !== "armory" && sim.phase !== "confession";
      this.viewmodel.root.visible = false;
      this.updateVaticanVisuals(sim, dt);
      this.updateDynamicVfx(sim, dt);
      this.flushFrame(sim);
      return;
    }

    this.cinematicInitialized = false;
    this.camera.position.set(pose.posX, pose.posY, pose.posZ);
    this.camera.lookAt(pose.lookX, pose.lookY, pose.lookZ);
    if (pose.rollRad) {
      this.camera.rotateZ(pose.rollRad);
    }
    if (Math.abs(this.camera.fov - pose.fov) > 0.05) {
      this.camera.fov = pose.fov;
      this.camera.updateProjectionMatrix();
    }
    this.camera.updateMatrixWorld();

    // Subtle hero rim light follows Van Helsing so his leather hat & trenchcoat always pop cleanly
    this.heroRimLight.position.set(sim.x + Math.sin(sim.yaw) * 1.8, sim.y + 2.8, sim.z + Math.cos(sim.yaw) * 1.8);

    // Sync 3P Hero Rig (Human Van Helsing OR Towering 2.3m Silver Moon Werewolf!)
    const isWolf = sim.form === "werewolf";
    this.heroRig.root.visible = pose.heroVisible && !isWolf;
    this.wolfHeroRig.root.visible = pose.heroVisible && isWolf;

    if (isWolf) {
      this.wolfHeroRig.root.position.set(sim.x, sim.y, sim.z);
      this.wolfHeroRig.root.rotation.y = sim.yaw;
      const moveAmt = Math.min(1, sim.speed / 7.5);
      const stride = Math.sin(sim.elapsed * 11.5) * moveAmt;
      this.wolfHeroRig.leftLeg.rotation.x = stride * 0.55;
      this.wolfHeroRig.rightLeg.rotation.x = -stride * 0.55;
      const slashL = sim.recoilHand < 0 ? sim.recoilKick : 0;
      const slashR = sim.recoilHand > 0 ? sim.recoilKick : 0;
      this.wolfHeroRig.leftArm.rotation.x = -0.35 - slashL * 1.4 + stride * 0.35;
      this.wolfHeroRig.rightArm.rotation.x = -0.35 - slashR * 1.4 - stride * 0.35;
      this.wolfHeroRig.body.rotation.x = sim.pounceActiveTimer > 0 ? -0.45 : -0.14 * moveAmt;
      this.wolfHeroRig.howlRing.visible = sim.howlPulseTimer > 0;
      if (sim.howlPulseTimer > 0) {
        const p = 1 - sim.howlPulseTimer / 0.65;
        this.wolfHeroRig.howlRing.scale.setScalar(1 + p * 12);
        (this.wolfHeroRig.howlRing.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.85;
      }
    } else {
      this.heroRig.root.position.set(sim.x, sim.y, sim.z);
      this.heroRig.root.rotation.y = sim.yaw;
      this.strideCtrl.update(
        this.heroRig,
        dt,
        sim.speed,
        sim.adsBlend,
        sim.recoilKick,
        sim.pitch,
        sim.activeWeapon,
        sim.elapsed,
        sim.zone === "paris_notre_dame" || sim.zone === "dracula_spire" ? 0.9 : 0.15,
        sim.grappleActive
      );
    }

    // Sync 1P 3D camera-space weapon OR giant Silver Moon Werewolf Claws viewmodel!
    this.viewmodel.update(
      sim.activeWeapon,
      sim.form,
      dt,
      sim.walkBob,
      sim.speed,
      sim.adsBlend,
      sim.recoilKick,
      sim.recoilHand,
      pose.viewmodelAlpha,
      pose.viewmodelVisible && sim.phase === "explore",
      sim.activeWeapon === "gas_crossbow" && sim.crossbowReloadTimer > 0,
      sim.reducedMotion
    );

    if (sim.zone === "paris_notre_dame") {
      this.updateParisVisuals(sim, dt);
    } else if (sim.zone === "vatican_sanctuary") {
      this.updateVaticanVisuals(sim, dt);
    }
    this.modelLoader.update(dt);
    this.updatePhase2Visuals(sim, dt);

    this.updateDynamicVfx(sim, dt);

    this.flushFrame(sim);
  }

  private flushFrame(sim: VanHelsingSimulation): void {
    if (!this.renderer || !this.webglAvailable) {
      return;
    }
    const drewPost = this.postFx.render({
      hurtFlash: sim.hurtFlash,
      reflexStrength: sim.reflexStrength,
      bloomBoost: sim.bloomBoost + (this.lightningLight.intensity > 8 ? 0.45 : 0),
      monochrome: sim.zone === "prologue_1887" ? 1.0 : 0.0,
      elapsed: sim.elapsed,
      reducedMotion: sim.reducedMotion
    });
    if (!drewPost) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  private updateParisVisuals(sim: VanHelsingSimulation, dt: number): void {
    // Keep sky dome centered on camera
    if (this.skyDome) {
      this.skyDome.position.set(this.camera.position.x, 0, this.camera.position.z);
    }

    // Periodic dramatic storm lightning flash + 3D sky lightning bolt!
    const stormCycle = (sim.elapsed * 0.17) % 1;
    const striking = !sim.reducedMotion && stormCycle > 0.965;
    this.lightningLight.intensity = striking ? (1 - stormCycle) * 105 : 0;
    this.lightningBolt.visible = striking;
    if (striking) {
      this.lightningBolt.position.x = Math.sin(Math.floor(sim.elapsed * 0.5) * 3.1) * 11;
    }

    // Dynamic ground raindrop splash ripples across wet Paris slate
    if (!sim.reducedMotion) {
      for (const rip of this.rainRipples) {
        rip.age += dt;
        if (rip.age >= rip.duration) {
          rip.age = 0;
          rip.mesh.position.set((Math.random() - 0.5) * 34, 0.035, (Math.random() - 0.5) * 28);
        }
        const p = rip.age / rip.duration;
        rip.mesh.scale.setScalar(0.45 + p * 2.1);
        (rip.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.42;
      }
    }

    // Sync destructible wooden Supply Crates
    for (const [id, mesh] of this.crateVisuals) {
      const target = sim.findTarget(id);
      if (target && target.alive) {
        mesh.visible = true;
        mesh.rotation.z = target.hitFlash * 0.16;
      } else {
        mesh.visible = false;
      }
    }

    // Animate elevated Grapple Anchor rings (bright gold-cyan pulse on targeted anchor)
    const activeAnchorId = sim.activeGrappleAnchor?.id ?? null;
    for (const gv of this.grappleVisuals) {
      gv.group.lookAt(this.camera.position);
      const isActive = gv.id === activeAnchorId;
      gv.group.scale.setScalar(isActive ? 1.24 + Math.sin(sim.elapsed * 9) * 0.12 : 0.85);
      gv.ringMat.color.setHex(isActive ? 0xfde047 : 0x38bdf8);
      gv.ringMat.opacity = isActive ? 0.95 : 0.45;
    }

    // Flickering gothic rooftop braziers
    for (let i = 0; i < this.braziers.length; i += 1) {
      const br = this.braziers[i];
      const flick = Math.sin(sim.elapsed * (11 + i * 2.3) + i) * 0.14;
      br.flame.scale.set(1 + flick * 0.5, 1 + flick, 1 + flick * 0.5);
      br.light.intensity = 9.5 + flick * 14;
    }

    // Animate crisp thin rain streaks
    if (this.rainLines && !sim.reducedMotion) {
      const pos = this.rainLines.geometry.getAttribute("position") as THREE.BufferAttribute;
      const count = this.rainVel.length;
      for (let i = 0; i < count; i += 1) {
        const dy = this.rainVel[i] * dt;
        let y0 = pos.getY(i * 2) - dy;
        let y1 = pos.getY(i * 2 + 1) - dy;
        if (y0 < 0) {
          const len = y0 - y1;
          y0 = 18.5 + Math.random() * 2;
          y1 = y0 - Math.max(0.55, Math.min(1.2, len));
        }
        pos.setY(i * 2, y0);
        pos.setY(i * 2 + 1, y1);
      }
      pos.needsUpdate = true;
    }

    // Belfry bell ring swing
    const bell = sim.findTarget("paris_belfry_bell");
    if (bell && bell.hitFlash > 0.4) {
      this.bellSwing = 1.0;
    }
    if (this.bellSwing > 0.01) {
      this.bellSwing = Math.max(0, this.bellSwing - dt * 0.55);
      this.bellGroup.rotation.z = Math.sin(sim.elapsed * 11) * 0.42 * this.bellSwing;
    } else {
      this.bellGroup.rotation.z = Math.sin(sim.elapsed * 1.4) * 0.04;
    }

    // Mr. Hyde sculpted boss animation
    const hyde = sim.findTarget("paris_mr_hyde");
    if (hyde && hyde.alive) {
      this.hydeRig.root.visible = true;
      this.hydeRig.root.position.set(hyde.x, hyde.y, hyde.z);
      this.hydeRig.root.rotation.y = Math.atan2(sim.x - hyde.x, sim.z - hyde.z);
      const stunWobble = hyde.stunTimer > 0 ? Math.sin(sim.elapsed * 18) * 0.22 : 0;
      this.hydeRig.body.rotation.z = stunWobble;
      const slamRaise = hyde.hydeState === "leap_telegraph" || hyde.hydeState === "leap_air" ? -2.2 : 0;
      const walkSwing = hyde.hydeState === "stalk" ? Math.sin(sim.elapsed * 6.5) * 0.55 : 0;
      this.hydeRig.leftArm.rotation.x = slamRaise + walkSwing;
      this.hydeRig.rightArm.rotation.x = slamRaise - walkSwing;
      let hydeEyeHex = 0xfbbf24;
      if (hyde.stunTimer > 0) hydeEyeHex = 0xfacc15;
      else if (hyde.enraged) hydeEyeHex = 0xef4444;
      this.hydeRig.eyeMat.color.setHex(hydeEyeHex);
      this.hydeRig.faceLight.color.setHex(hyde.enraged ? 0xff4433 : 0xffaa44);
      this.hydeRig.faceLight.intensity = hyde.enraged ? 6.5 : 4.2;
      this.hydeRig.auraRing.scale.setScalar(hyde.enraged ? 1.25 : 1.0);
    } else {
      this.hydeRig.root.visible = false;
    }
  }

  private updateVaticanVisuals(sim: VanHelsingSimulation, dt: number): void {
    this.lightningLight.intensity = 0;

    // Gentle candle flicker along Vatican Nave
    for (let i = 0; i < this.candelabras.length; i += 1) {
      this.candelabras[i].light.intensity = 8.5 + Math.sin(sim.elapsed * (7.5 + i) + i) * 1.1;
    }

    // Slowly rotate steampunk brass gears in Carl's Secret Armory
    for (let i = 0; i < this.armoryGears.length; i += 1) {
      this.armoryGears[i].rotation.x += dt * (i % 2 === 0 ? 0.55 : -0.82);
    }

    // Smoothly slide wrought-iron Armory Portcullis upward when mission is accepted
    if (this.armoryGateGroup) {
      const targetY = sim.armoryUnlocked ? 6.4 : 2.3;
      this.armoryGateGroup.position.y +=
        (targetY - this.armoryGateGroup.position.y) * Math.min(1, dt * 4.2);
    }

    // Animate Gothic Confessional Booth wood door, velvet curtain & Cardinal silhouette!
    if (this.confessionalRig) {
      const distBooth = Math.hypot(
        sim.x - VATICAN_CONFESSION_POS.x,
        sim.z - VATICAN_CONFESSION_POS.z
      );
      const openFactor = sim.phase === "confession" || distBooth < 4.6 ? 1 : 0;
      const targetDoorY = openFactor ? -1.18 : 0;
      this.confessionalRig.doorPivot.rotation.y +=
        (targetDoorY - this.confessionalRig.doorPivot.rotation.y) * Math.min(1, dt * 5.0);
      this.confessionalRig.curtain.scale.z = 1 - openFactor * 0.42;
      this.confessionalRig.curtain.rotation.z = Math.sin(sim.elapsed * 2.6) * 0.04;
      const talkNod = sim.phase === "confession" ? Math.sin(sim.elapsed * 3.8) * 0.06 : Math.sin(sim.elapsed * 1.4) * 0.02;
      this.confessionalRig.priestSilhouette.position.y = 1.32 + talkNod;
      this.confessionalRig.priestSilhouette.rotation.z = Math.sin(sim.elapsed * 1.9) * 0.05;
      this.confessionalRig.boothLight.intensity =
        (sim.phase === "confession" ? 13.5 : 9.5) + Math.sin(sim.elapsed * 9.2) * 1.1;
    }

    // Rotate weapon rack showcases & spotlight the focused pedestal when inspecting the Armory!
    let focusedRackPos: { x: number; z: number } | null = null;
    for (const rack of this.weaponRackVisuals) {
      const isFocused = sim.phase === "armory" && sim.armoryFocusWeapon === rack.weaponId;
      rack.showcase.rotation.y += dt * (isFocused ? 2.4 : 1.05);
      rack.showcase.position.y = (isFocused ? 1.82 : 1.66) + Math.sin(sim.elapsed * 2.8) * 0.06;
      rack.showcase.scale.setScalar(isFocused ? 1.32 : 1.0);
      const owned = sim.unlockedWeapons.includes(rack.weaponId);
      if (isFocused) {
        const spec = WEAPON_RACKS.find((r) => r.weaponId === rack.weaponId);
        if (spec) focusedRackPos = { x: spec.x, z: spec.z };
        rack.beaconMat.color.setHex(0xfef08a);
        rack.beaconMat.opacity = 0.72 + Math.sin(sim.elapsed * 6) * 0.16;
      } else if (rack.weaponId === "gas_crossbow" && !owned) {
        rack.beaconMat.color.setHex(0xfacc15);
        rack.beaconMat.opacity = 0.5 + Math.sin(sim.elapsed * 5) * 0.18;
      } else if (owned) {
        rack.beaconMat.color.setHex(0x38bdf8);
        rack.beaconMat.opacity = 0.35;
      } else {
        rack.beaconMat.color.setHex(0x818cf8);
        rack.beaconMat.opacity = 0.22;
      }
    }
    if (focusedRackPos) {
      this.armoryShowcaseLight.position.set(focusedRackPos.x, 3.3, focusedRackPos.z);
      this.armoryShowcaseLight.intensity = 15.0;
    } else {
      this.armoryShowcaseLight.intensity = 0;
    }

    const dummy = sim.findTarget("vatican_gargoyle_dummy");
    if (dummy) {
      this.gargoyleGroup.visible = dummy.alive;
      this.gargoyleGroup.rotation.x = dummy.hitFlash * 0.22;
    }

    if (this.departPortalMat) {
      const ready = sim.stage === "vatican_depart" || sim.completedActs.includes("vatican");
      this.departPortalMat.opacity = ready ? 0.48 + Math.sin(sim.elapsed * 3.5) * 0.14 : 0.1;
    }
  }

  private updatePhase2Visuals(sim: VanHelsingSimulation, dt: number): void {
    // Allies (Anna Valerious, Friar Carl in field, Frankenstein's Monster)
    const anna = sim.allies.find((a) => a.id === "anna" && a.zone === sim.zone && a.visible);
    this.annaRig.visible = Boolean(anna);
    if (anna) {
      this.annaRig.position.set(anna.x, anna.y, anna.z);
      this.annaRig.rotation.y = anna.yaw;
    }

    const carl = sim.allies.find((a) => a.id === "carl" && a.zone === sim.zone && a.visible);
    this.carlFieldRig.visible = Boolean(carl);
    if (carl) {
      this.carlFieldRig.position.set(carl.x, carl.y, carl.z);
      this.carlFieldRig.rotation.y = carl.yaw;
    }

    const monster = sim.allies.find((a) => a.id === "monster" && a.zone === sim.zone && a.visible);
    this.monsterRig.visible = Boolean(monster);
    if (monster) {
      this.monsterRig.position.set(monster.x, monster.y + (sim.monsterAwakened ? Math.sin(sim.elapsed * 3) * 0.08 : 0), monster.z);
    }

    // Windmill blades, crackling Tesla lightning arc & Dynamo switch colors
    if (this.windmillBlades && sim.zone === "windmill_lab") {
      this.windmillBlades.rotation.z -= dt * (sim.monsterAwakened ? 1.4 : 0.45);
    }
    if (this.windmillArcLine && sim.zone === "windmill_lab") {
      this.windmillArcLine.visible = sim.monsterAwakened || Math.sin(sim.elapsed * 18) > -0.25;
      (this.windmillArcLine.material as THREE.LineBasicMaterial).color.setHex(
        sim.monsterAwakened ? 0x4ade80 : 0x7dd3fc
      );
    }
    if (this.dynamoSwitch1Mat) this.dynamoSwitch1Mat.color.setHex(sim.dynamo1On ? 0x4ade80 : 0x38bdf8);
    if (this.dynamoSwitch2Mat) this.dynamoSwitch2Mat.color.setHex(sim.dynamo2On ? 0x4ade80 : 0x38bdf8);
    if (this.icePortalMesh && sim.zone === "castle_gallery") {
      this.icePortalMesh.rotation.z += dt * 0.5;
    }
    if (this.muralShrineRing && sim.zone === "castle_gallery") {
      this.muralShrineRing.rotation.z += dt * (sim.muralAuraActive ? 1.8 : 0.45);
      (this.muralShrineRing.material as THREE.MeshBasicMaterial).color.setHex(
        sim.muralAuraActive ? 0x4ade80 : 0xfacc15
      );
    }

    // Animate physical 3D Sacred Relic Pedestals (float, spin & hide beam once claimed!)
    for (const rel of WORLD_RELIC_PEDESTALS) {
      const rig = this.relicVisuals.get(rel.key);
      if (!rig || rel.zone !== sim.zone) continue;
      const unclaimed = !sim.relics[rel.key];
      rig.relicMesh.visible = unclaimed;
      rig.beam.visible = unclaimed;
      rig.ring.visible = unclaimed;
      rig.light.intensity = unclaimed ? 9.5 + Math.sin(sim.elapsed * 4.5) * 2.2 : 0;
      if (unclaimed) {
        rig.relicMesh.rotation.y += dt * 1.4;
        rig.relicMesh.position.y = 2.05 + Math.sin(sim.elapsed * 3.0) * 0.14;
        rig.ring.rotation.z -= dt * 1.8;
      }
    }

    // 1887 Monochrome Burning Windmill rising roaring flames!
    if (sim.zone === "prologue_1887" && this.prologueFirePlane) {
      this.prologueFirePlane.position.y = sim.burningWindmill.fireY;
      this.prologueFirePlane.rotation.z += dt * 0.35;
    }

    // High-speed Midnight Gorge coach motion, scrolling pines & Nitroglycerin Decoy Barrel!
    if (sim.zone === "carriage_crypt") {
      if (this.carriageCoachMesh) {
        this.carriageCoachMesh.position.y = sim.carriageChase.suspensionBob;
      }
      const scrollX = (sim.carriageChase.distanceTraveled * 0.65) % 58;
      for (let i = 0; i < this.carriageScrollProps.length; i += 1) {
        const base = ((i * 15 - scrollX) % 58 + 58) % 58 - 29;
        this.carriageScrollProps[i].position.x = base;
      }
      if (this.nitroBarrelGroup) {
        const nb = sim.findTarget("act3_nitro_barrel");
        this.nitroBarrelGroup.visible = Boolean(nb && nb.alive && nb.visible);
        this.nitroBarrelGroup.rotation.y += dt * 2.2;
      }
    }

    // Live 3D Budapest Masquerade Ballroom: ONLY human dancers cast reflections across the colossal mirror!
    if (sim.zone === "budapest_ballroom") {
      for (const g of sim.budapestMirror.guests) {
        const mesh = this.ballroomGuestMeshes.get(g.id);
        if (mesh) {
          mesh.visible = g.alive;
          mesh.position.set(g.x, 0, g.z);
          mesh.rotation.y = g.orbitAngle + Math.PI * 0.5;
        }
        const mirrorMesh = this.ballroomMirrorMeshes.get(g.id);
        if (mirrorMesh) {
          mirrorMesh.visible = g.alive && g.castsReflection;
          mirrorMesh.position.set(g.x, 0, computeMirrorReflectionZ(g.z, BUDAPEST_MIRROR_POS.z));
          mirrorMesh.rotation.y = -(g.orbitAngle + Math.PI * 0.5);
        }
      }
    }

    // Sync destructible Supply Crates & Grapple Anchors across BOTH Paris & Transylvania Village!
    for (const [id, mesh] of this.crateVisuals) {
      const target = sim.findTarget(id);
      if (target && target.zone === sim.zone && target.alive) {
        mesh.visible = true;
        mesh.rotation.z = target.hitFlash * 0.16;
      } else {
        mesh.visible = false;
      }
    }
    const activeAnchorId = sim.activeGrappleAnchor?.id ?? null;
    for (const gv of this.grappleVisuals) {
      gv.group.lookAt(this.camera.position);
      const isActive = gv.id === activeAnchorId;
      gv.group.scale.setScalar(isActive ? 1.24 + Math.sin(sim.elapsed * 9) * 0.12 : 0.85);
      gv.ringMat.color.setHex(isActive ? 0xfde047 : 0x38bdf8);
      gv.ringMat.opacity = isActive ? 0.95 : 0.48;
    }

    // Sync Vampire Brides (Marishka, Aleera, Verona) across BOTH Act 1 Village & Act 4 Castle Gallery!
    const syncBrideByKind = (kind: "marishka_boss" | "aleera_boss" | "verona_boss", rig: VampireBrideRig) => {
      const t = sim.targets.find((cand) => cand.zone === sim.zone && cand.kind === kind && cand.alive && cand.visible);
      if (t) {
        rig.root.visible = true;
        rig.root.position.set(t.x, t.y, t.z);
        rig.root.rotation.y = Math.atan2(sim.x - t.x, sim.z - t.z);
        const flap = t.groundedTimer > 0 ? 0.12 : Math.sin(sim.elapsed * 11 + t.orbitAngle) * 0.58;
        rig.leftWing.rotation.y = flap;
        rig.rightWing.rotation.y = -flap;
        rig.body.rotation.z = t.hitFlash * 0.28;
      } else {
        rig.root.visible = false;
      }
    };
    syncBrideByKind("marishka_boss", this.marishkaRig);
    syncBrideByKind("aleera_boss", this.aleeraRig);
    syncBrideByKind("verona_boss", this.veronaRig);

    // Sync Dwergi Tinkers
    const dwergis = sim.targets.filter((t) => t.zone === sim.zone && t.kind === "dwergi" && t.alive);
    for (let i = 0; i < this.dwergiRigs.length; i += 1) {
      const d = dwergis[i];
      const rig = this.dwergiRigs[i];
      if (d) {
        rig.visible = true;
        rig.position.set(d.x, d.y + Math.abs(Math.sin(sim.elapsed * 8 + i)) * 0.14, d.z);
        rig.rotation.y = Math.atan2(sim.x - d.x, sim.z - d.z);
      } else {
        rig.visible = false;
      }
    }

    // Sync Vampire Brood Swarms
    const broods = sim.targets.filter((t) => t.zone === sim.zone && t.kind === "vampire_brood" && t.alive);
    for (let i = 0; i < this.broodRigs.length; i += 1) {
      const b = broods[i];
      const rig = this.broodRigs[i];
      if (b) {
        rig.root.visible = true;
        rig.root.position.set(b.x, b.y, b.z);
        rig.root.rotation.y = Math.atan2(sim.x - b.x, sim.z - b.z);
        const flap = Math.sin(sim.elapsed * 16 + i) * 0.72;
        rig.leftWing.rotation.y = flap;
        rig.rightWing.rotation.y = -flap;
      } else {
        rig.root.visible = false;
      }
    }

    // Sync Velkan Werewolf mini-boss (Act 2 & Act 3)
    const velkan = sim.targets.find((t) => t.zone === sim.zone && t.kind === "velkan_boss" && t.alive && t.visible);
    if (velkan) {
      this.velkanRig.root.visible = true;
      this.velkanRig.root.position.set(velkan.x, velkan.y, velkan.z);
      this.velkanRig.root.rotation.y = Math.atan2(velkan.x - sim.x, velkan.z - sim.z);
      const stride = Math.sin(sim.elapsed * 10);
      this.velkanRig.leftLeg.rotation.x = stride * 0.5;
      this.velkanRig.rightLeg.rotation.x = -stride * 0.5;
      this.velkanRig.leftArm.rotation.x = -0.35 + stride * 0.45;
      this.velkanRig.rightArm.rotation.x = -0.35 - stride * 0.45;
    } else {
      this.velkanRig.root.visible = false;
    }

    // Sync Castle Gallery Lightning Hatchery Coils + Live Energy Tethers into Aleera & Verona!
    const castleBrides = sim.targets.filter(
      (t) => t.zone === "castle_gallery" && (t.kind === "aleera_boss" || t.kind === "verona_boss") && t.alive
    );
    let tetherIdx = 0;
    for (const [cid, cv] of this.coilVisuals) {
      const coil = sim.findTarget(cid);
      const alive = Boolean(coil && coil.zone === sim.zone && coil.alive);
      cv.group.visible = alive;
      const line = this.coilTetherLines[tetherIdx++];
      if (alive && coil) {
        cv.orb.rotation.y += dt * 3.0;
        cv.light.intensity = 10 + Math.sin(sim.elapsed * 14) * 3.0;
        if (line && castleBrides.length > 0) {
          const targetBride = castleBrides[tetherIdx % castleBrides.length];
          line.visible = true;
          const posAttr = line.geometry.getAttribute("position") as THREE.BufferAttribute;
          posAttr.setXYZ(0, coil.x, 4.05, coil.z);
          posAttr.setXYZ(1, targetBride.x, targetBride.y + 1.4, targetBride.z);
          posAttr.needsUpdate = true;
        } else if (line) {
          line.visible = false;
        }
      } else if (line) {
        line.visible = false;
      }
    }

    // Sync Act 5 Blood Moon Sky, Midnight Clocktower Hand, Cure Serum Pedestal & Count Dracula / Hellbeast!
    if (this.bloodSkyDome && sim.zone === "dracula_spire") {
      this.bloodSkyDome.position.set(this.camera.position.x, 0, this.camera.position.z);
    }
    if (this.clockHandGroup && sim.zone === "dracula_spire") {
      this.clockHandGroup.rotation.z = -(sim.cureChime / 12) * Math.PI * 2;
    }
    if (this.curePedestal && sim.zone === "dracula_spire") {
      const activeCure = sim.stage === "act5_cure_race";
      this.curePedestal.vial.position.y = 1.95 + Math.sin(sim.elapsed * 3.2) * 0.1;
      this.curePedestal.beam.visible = activeCure;
    }

    const drac = sim.findTarget("act5_dracula");
    if (drac && drac.zone === sim.zone && drac.alive && drac.visible) {
      this.draculaRig.root.visible = true;
      this.draculaRig.root.position.set(drac.x, drac.y, drac.z);
      this.draculaRig.root.rotation.y = Math.atan2(sim.x - drac.x, sim.z - drac.z);
      const isHellbeast = drac.bossPhase >= 2;
      this.draculaRig.humanGroup.visible = !isHellbeast;
      this.draculaRig.hellbeastGroup.visible = isHellbeast;
      this.draculaRig.aegisSphere.visible = drac.aegisActive;
      if (drac.aegisActive) {
        this.draculaRig.aegisSphere.rotation.y += dt * 1.4;
        this.draculaRig.aegisSphere.rotation.x += dt * 0.7;
      }
      if (isHellbeast) {
        const flap = Math.sin(sim.elapsed * 8.5) * 0.52;
        this.draculaRig.leftWing.rotation.y = flap;
        this.draculaRig.rightWing.rotation.y = -flap;
      }
      let dracHex = 0xbe123c;
      if (drac.aegisActive) dracHex = 0xf43f5e;
      else if (isHellbeast) dracHex = 0xfde047;
      this.draculaRig.bossLight.color.setHex(dracHex);
    } else {
      this.draculaRig.root.visible = false;
    }
  }

  private updateDynamicVfx(sim: VanHelsingSimulation, dt: number): void {
    let tracerIdx = 0;
    let bladeShown = false;
    const activeBlade = sim.activeBlades[0];
    if (activeBlade) {
      const bpos = sampleBoomerangPosition(activeBlade, sim.x, sim.y, sim.z);
      this.bladeMesh.position.set(bpos.x, bpos.y, bpos.z);
      this.bladeMesh.rotation.z += dt * 38;
      let bladeHex = 0xbae6fd;
      if (activeBlade.catchReady) bladeHex = 0xfde047;
      else if (activeBlade.empowered) bladeHex = 0xf97316;
      (this.bladeMesh.material as THREE.MeshBasicMaterial).color.setHex(bladeHex);
      this.bladeMesh.visible = true;
      bladeShown = true;
    }
    for (const tr of sim.tracers) {
      const p = Math.min(1, tr.age / tr.duration);
      if (tr.boomerang) {
        if (!bladeShown) {
          const tri = p <= 0.5 ? p * 2 : (1 - p) * 2;
          this.bladeMesh.position.set(
            tr.startX + (tr.endX - tr.startX) * tri,
            tr.startY + (tr.endY - tr.startY) * tri,
            tr.startZ + (tr.endZ - tr.startZ) * tri
          );
          this.bladeMesh.rotation.z += dt * 32;
          this.bladeMesh.visible = true;
          bladeShown = true;
        }
      } else if (tracerIdx < this.tracerMeshes.length) {
        const m = this.tracerMeshes[tracerIdx++];
        m.position.set(
          tr.startX + (tr.endX - tr.startX) * p,
          tr.startY + (tr.endY - tr.startY) * p,
          tr.startZ + (tr.endZ - tr.startZ) * p
        );
        m.lookAt(tr.endX, tr.endY, tr.endZ);
        (m.material as THREE.MeshBasicMaterial).color.setHex(tr.colorHex);
        m.visible = true;
      }
    }
    this.bladeMesh.visible = bladeShown;
    for (let i = tracerIdx; i < this.tracerMeshes.length; i += 1) {
      this.tracerMeshes[i].visible = false;
    }

    for (let i = 0; i < this.boulderMeshes.length; i += 1) {
      const b = sim.enemyProjectiles[i];
      const m = this.boulderMeshes[i];
      if (b) {
        m.visible = true;
        m.position.set(b.x, b.y, b.z);
        m.rotation.x += dt * 6;
        m.rotation.y += dt * 4;
        const mat = m.material as THREE.MeshStandardMaterial;
        if (b.colorHex) {
          mat.color.setHex(b.colorHex);
          mat.emissive.setHex(b.colorHex);
          mat.emissiveIntensity = 1.1;
        } else {
          mat.color.setHex(0x8a817c);
          mat.emissive.setHex(0xc2410c);
          mat.emissiveIntensity = 0.55;
        }
      } else {
        m.visible = false;
      }
    }

    for (let i = 0; i < this.hazardRingMeshes.length; i += 1) {
      const ring = sim.hazardRings[i];
      const m = this.hazardRingMeshes[i];
      if (ring) {
        m.visible = true;
        m.position.set(ring.x, 0.08, ring.z);
        const pulse = 0.75 + Math.min(1, ring.elapsed / ring.duration) * 0.28;
        m.scale.setScalar(ring.radius * pulse);
      } else {
        m.visible = false;
      }
    }

    for (let i = 0; i < this.impactMeshes.length; i += 1) {
      const imp = sim.impactBursts[i];
      const m = this.impactMeshes[i];
      if (imp) {
        const p = Math.min(1, imp.age / imp.duration);
        m.visible = true;
        m.position.set(imp.x, imp.y, imp.z);
        m.lookAt(this.camera.position);
        m.scale.setScalar(0.35 + p * imp.maxRadius);
        const mat = m.material as THREE.MeshBasicMaterial;
        mat.color.setHex(imp.colorHex);
        mat.opacity = (1 - p) * 0.85;
      } else {
        m.visible = false;
      }
    }

    // 3D Silver Grapple Cable stretching taut during aerial Grapple Swing
    if (sim.grapple.active) {
      this.grappleCable.visible = true;
      const posAttr = this.grappleCable.geometry.getAttribute("position") as THREE.BufferAttribute;
      const startX = sim.viewBlend < 0.5 ? this.camera.position.x - Math.cos(sim.yaw) * 0.25 : sim.x - Math.cos(sim.yaw) * 0.34;
      const startY = sim.viewBlend < 0.5 ? this.camera.position.y - 0.22 : sim.y + 1.48;
      const startZ = sim.viewBlend < 0.5 ? this.camera.position.z + Math.sin(sim.yaw) * 0.25 : sim.z + Math.sin(sim.yaw) * 0.34;
      posAttr.setXYZ(0, startX, startY, startZ);
      posAttr.setXYZ(1, sim.grapple.hookX, sim.grapple.hookY, sim.grapple.hookZ);
      posAttr.needsUpdate = true;
    } else {
      this.grappleCable.visible = false;
    }

    // Update 3D ballistic wood splinter & stone debris chunks
    for (const d of this.debrisPool) {
      if (d.life <= 0) continue;
      d.life -= dt;
      if (d.life <= 0) {
        d.mesh.visible = false;
        continue;
      }
      d.vy -= 16.5 * dt;
      d.mesh.position.x += d.vx * dt;
      d.mesh.position.y += d.vy * dt;
      d.mesh.position.z += d.vz * dt;
      if (d.mesh.position.y < 0.08) {
        d.mesh.position.y = 0.08;
        d.vy = -d.vy * 0.42;
        d.vx *= 0.72;
        d.vz *= 0.72;
      }
      d.mesh.rotation.x += d.rx * dt;
      d.mesh.rotation.y += d.ry * dt;
      d.mesh.scale.setScalar(Math.max(0.05, (d.life / d.duration) * 1.1));
    }

    // Subtle delicate golden floor firefly wisps -- NEVER render near camera so 1P view stays 100% clear!
    const wp = sim.objectiveWaypoint;
    const showWisps = Boolean(
      wp && sim.phase === "explore" && (sim.hintTimer > 0 || sim.zone === "vatican_sanctuary")
    );
    for (let i = 0; i < this.guideWisps.length; i += 1) {
      const wisp = this.guideWisps[i];
      if (!showWisps || !wp) {
        wisp.visible = false;
        continue;
      }
      const frac = ((i + 0.5) / this.guideWisps.length + sim.elapsed * 0.14) % 1;
      const wx = sim.x + (wp.x - sim.x) * frac;
      const wy = 0.65 + Math.sin(sim.elapsed * 3.5 + i) * 0.18;
      const wz = sim.z + (wp.z - sim.z) * frac;
      const camDist = Math.hypot(wx - this.camera.position.x, wz - this.camera.position.z);
      if (camDist < 3.6) {
        wisp.visible = false;
        continue;
      }
      wisp.visible = true;
      wisp.position.set(wx, wy, wz);
      const mat = wisp.material as THREE.MeshBasicMaterial;
      mat.color.setHex(wp.colorHex);
      mat.opacity = sim.hintTimer > 0 ? 0.85 : 0.45;
    }
  }
}
