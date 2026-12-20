import * as THREE from "three";
import { computeDualViewCameraPose } from "./camera3d";
import type { VanHelsingSimulation } from "./game";
import { HunterStrideController, type HunterAnimRig } from "./locomotion3d";
import {
  buildArmoryPortcullis,
  buildBelfryBell,
  buildCandelabra,
  buildCardinalJinette,
  buildConfessionalBooth,
  buildFriarCarl,
  buildGargoyleTarget,
  buildGothicBrazier,
  buildGrappleAnchorVisual,
  buildMrHydeRig,
  buildRooftopGargoyle,
  buildSupplyCrate,
  buildVanHelsingRig,
  buildWeaponRackPedestal,
  type ConfessionalBoothRig,
  type HydeRig
} from "./models3d";
import {
  createBlueprintParchmentTexture,
  createConfessionalLatticeTexture,
  createCrimsonCarpetTexture,
  createGothicEnvTexture,
  createGothicStoneTexture,
  createRoseWindowTexture,
  createStainedLancetTexture,
  createStormSkyDomeTexture,
  createVaticanMarbleTexture,
  createWetSlateTexture
} from "./textures3d";
import type { CameraPose, SimEvent, WeaponId, ZoneId } from "./types";
import { FirstPersonViewmodel3D } from "./viewmodel3d";
import {
  PARIS_BELL_POS,
  PARIS_CRATE_SPAWNS,
  PARIS_GRAPPLE_ANCHORS,
  VATICAN_ALTAR_POS,
  VATICAN_CARL_POS,
  VATICAN_CONFESSION_POS,
  VATICAN_DEPART_POS,
  VATICAN_GARGOYLE_POS,
  WEAPON_RACKS,
  WEAPON_SPECS,
  WORLD_COLLIDERS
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

  // Player & 1P viewmodel
  private heroRig: HunterAnimRig;
  private strideCtrl = new HunterStrideController();
  private viewmodel = new FirstPersonViewmodel3D();

  // Zone groups & animated props
  private parisGroup = new THREE.Group();
  private vaticanGroup = new THREE.Group();
  private skyDome: THREE.Mesh | null = null;
  private hydeRig: HydeRig;
  private bellGroup: THREE.Group;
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

    // Build 3P Van Helsing hero rig
    this.heroRig = buildVanHelsingRig();
    this.scene.add(this.heroRig.root);

    // Build both gothic worlds
    this.hydeRig = buildMrHydeRig();
    this.bellGroup = buildBelfryBell();
    this.gargoyleGroup = buildGargoyleTarget();
    this.buildParisScene();
    this.buildVaticanScene();
    this.scene.add(this.parisGroup, this.vaticanGroup);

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

    const boulderGeom = new THREE.IcosahedronGeometry(0.55, 1);
    const boulderMat = new THREE.MeshStandardMaterial({
      color: 0x8a817c,
      emissive: 0xc2410c,
      emissiveIntensity: 0.5,
      roughness: 0.85
    });
    for (let i = 0; i < 8; i += 1) {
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

    // Rain-slicked Notre-Dame slate rooftop floor (moody wet dark slate, not washed-out grey)
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x3b4d6b,
      map: slateTex,
      roughness: 0.42,
      metalness: 0.22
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
      roughness: 0.78,
      metalness: 0.08
    });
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

  private syncZoneAtmosphere(zone: ZoneId): void {
    if (this.activeZone === zone) return;
    this.activeZone = zone;
    this.parisGroup.visible = zone === "paris_notre_dame";
    this.vaticanGroup.visible = zone === "vatican_sanctuary";

    if (zone === "paris_notre_dame") {
      this.scene.background = new THREE.Color(0x13203b);
      this.scene.fog = new THREE.FogExp2(0x182744, 0.0115);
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
    } else {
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
      } else if (ev.kind === "hit_crit" || ev.kind === "hit_enemy") {
        this.spawnDebrisBurst(x, y, z, 6, 0xfef08a, 0xbae6fd, 5.2);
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
      if (this.renderer && this.webglAvailable) {
        this.renderer.render(this.scene, this.camera);
      }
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
      if (this.renderer && this.webglAvailable) {
        this.renderer.render(this.scene, this.camera);
      }
      return;
    }

    this.cinematicInitialized = false;
    this.camera.position.set(pose.posX, pose.posY, pose.posZ);
    this.camera.lookAt(pose.lookX, pose.lookY, pose.lookZ);
    if (Math.abs(this.camera.fov - pose.fov) > 0.05) {
      this.camera.fov = pose.fov;
      this.camera.updateProjectionMatrix();
    }
    this.camera.updateMatrixWorld();

    // Subtle hero rim light follows Van Helsing so his leather hat & trenchcoat always pop cleanly
    this.heroRimLight.position.set(sim.x + Math.sin(sim.yaw) * 1.8, sim.y + 2.8, sim.z + Math.cos(sim.yaw) * 1.8);

    // Sync 3P Van Helsing hero rig
    this.heroRig.root.visible = pose.heroVisible;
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
      sim.zone === "paris_notre_dame" ? 0.9 : 0.1,
      sim.grappleActive
    );

    // Sync 1P 3D camera-space weapon viewmodel
    this.viewmodel.update(
      sim.activeWeapon,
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
    } else {
      this.updateVaticanVisuals(sim, dt);
    }

    this.updateDynamicVfx(sim, dt);

    if (this.renderer && this.webglAvailable) {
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
      this.hydeRig.eyeMat.color.setHex(
        hyde.stunTimer > 0 ? 0xfacc15 : hyde.enraged ? 0xef4444 : 0xfbbf24
      );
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
      const ready = sim.stage === "vatican_depart" || sim.stage === "phase1_complete";
      this.departPortalMat.opacity = ready ? 0.48 + Math.sin(sim.elapsed * 3.5) * 0.14 : 0.1;
    }
  }

  private updateDynamicVfx(sim: VanHelsingSimulation, dt: number): void {
    let tracerIdx = 0;
    let bladeShown = false;
    for (const tr of sim.tracers) {
      const p = Math.min(1, tr.age / tr.duration);
      if (tr.boomerang) {
        const tri = p <= 0.5 ? p * 2 : (1 - p) * 2;
        this.bladeMesh.position.set(
          tr.startX + (tr.endX - tr.startX) * tri,
          tr.startY + (tr.endY - tr.startY) * tri,
          tr.startZ + (tr.endZ - tr.startZ) * tri
        );
        this.bladeMesh.rotation.z += dt * 32;
        this.bladeMesh.visible = true;
        bladeShown = true;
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
