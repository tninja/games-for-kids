import * as THREE from "three";
import type { ConstantineFpsSimulation } from "./game";
import { NoirStrideController, type HeroAnimRig } from "./locomotion3d";
import {
  createBeemanBenchMesh,
  createConstantineRig,
  createGothicArchway,
  createMirrorShrineMesh,
  createNpcRig,
  createStreetLamp,
  createTargetMesh,
  createWaterConduitProp,
  createYellowCab
} from "./models3d";
import { RealmAtmosphereController } from "./realm3d";
import {
  createBuildingFacadeTexture,
  createHellGroundTexture,
  createNeonSignTexture,
  createSigilTexture,
  createWetAsphaltTexture
} from "./textures3d";
import type { CameraPreset, RealmId } from "./types";
import {
  ANGELA_ACT1_POS,
  APARTMENT_MIRROR_POS,
  BEEMAN_BENCH_POS,
  CHAS_CAB_POS,
  CHAS_NPC_POS,
  EYE_HEIGHT,
  HELL_BRIDGES,
  LANDMARKS,
  WATER_CONDUITS,
  WORLD_COLLIDERS,
  getForwardVector,
  getRightVector
} from "./world";

export const CAMERA_PRESETS: Record<
  CameraPreset,
  { followDist: number; height: number; shoulderRight: number; fov: number; label: string }
> = {
  close: { followDist: 3.8, height: 2.55, shoulderRight: 0.65, fov: 68, label: "Cam: Close" },
  normal: { followDist: 5.0, height: 3.05, shoulderRight: 0.72, fov: 68, label: "Cam: Normal" },
  wide: { followDist: 7.0, height: 4.15, shoulderRight: 0.6, fov: 68, label: "Cam: Wide" }
};

export const ADS_CAMERA_TARGET = {
  followDist: 2.45,
  height: 2.15,
  shoulderRight: 0.85,
  fov: 54
};

export interface ComputedCameraPose {
  cameraX: number;
  cameraY: number;
  cameraZ: number;
  lookX: number;
  lookY: number;
  lookZ: number;
  fov: number;
  clipClamped: boolean;
  distanceFromHero: number;
}

export interface ScreenProjection {
  x: number;
  y: number;
  inFront: boolean;
  onScreen: boolean;
}

export function resolveAntiClipCamera(
  heroX: number,
  heroZ: number,
  desiredX: number,
  desiredZ: number,
  desiredY: number,
  realm: RealmId
): { x: number; y: number; z: number; clipped: boolean } {
  const steps = 12;
  const margin = 0.45;
  let safeT = 1;
  let clipped = false;

  for (let i = 1; i <= steps; i += 1) {
    const t = i / steps;
    const px = heroX + (desiredX - heroX) * t;
    const pz = heroZ + (desiredZ - heroZ) * t;
    let blocked = false;
    for (const box of WORLD_COLLIDERS) {
      if (box.realmOnly && box.realmOnly !== realm) continue;
      if (desiredY > box.height + 0.5) continue;
      if (
        px >= box.minX - margin &&
        px <= box.maxX + margin &&
        pz >= box.minZ - margin &&
        pz <= box.maxZ + margin
      ) {
        blocked = true;
        break;
      }
    }
    if (blocked) {
      safeT = Math.max(0.24, (i - 1) / steps);
      clipped = true;
      break;
    }
  }

  return {
    x: heroX + (desiredX - heroX) * safeT,
    y: desiredY,
    z: heroZ + (desiredZ - heroZ) * safeT,
    clipped
  };
}

export function computeBackFollowCameraPose(sim: ConstantineFpsSimulation): ComputedCameraPose {
  const preset = CAMERA_PRESETS[sim.cameraPreset];
  const ads = sim.adsBlend;
  const followDist = preset.followDist + (ADS_CAMERA_TARGET.followDist - preset.followDist) * ads;
  const height = preset.height + (ADS_CAMERA_TARGET.height - preset.height) * ads;
  const shoulder = preset.shoulderRight + (ADS_CAMERA_TARGET.shoulderRight - preset.shoulderRight) * ads;
  const fov = preset.fov + (ADS_CAMERA_TARGET.fov - preset.fov) * ads;

  const fwd = getForwardVector(sim.yaw);
  const right = getRightVector(sim.yaw);

  let transitionDip = 0;
  if (sim.phase === "realm_transition") {
    transitionDip = Math.sin((sim.transitionTimer / 1.2) * Math.PI) * 1.1;
  }

  // Subtle noir camera shake on gunfire, thunder, chain shatter, and Hell wind
  const shakeMag = sim.reducedMotion ? 0 : sim.cameraShake * 0.24 + (sim.realm === "hell" ? 0.018 : 0);
  const shakeX = shakeMag > 0 ? Math.sin(sim.elapsed * 54) * shakeMag : 0;
  const shakeY = shakeMag > 0 ? Math.cos(sim.elapsed * 67) * shakeMag * 0.7 : 0;

  const desiredX = sim.x - fwd.x * followDist + right.x * shoulder + shakeX;
  const desiredZ = sim.z - fwd.z * followDist + right.z * shoulder;
  const desiredY = Math.max(1.35, height - transitionDip - Math.sin(sim.pitch) * 1.9 + shakeY);

  const safe = resolveAntiClipCamera(sim.x, sim.z, desiredX, desiredZ, desiredY, sim.realm);
  const lookDist = 14;
  const lookX = sim.x + fwd.x * lookDist + shakeX * 0.5;
  const lookY = EYE_HEIGHT + 0.22 + Math.sin(sim.pitch) * 7.2 - transitionDip * 0.75 + shakeY * 0.5;
  const lookZ = sim.z + fwd.z * lookDist;

  return {
    cameraX: safe.x,
    cameraY: safe.y,
    cameraZ: safe.z,
    lookX,
    lookY,
    lookZ,
    fov,
    clipClamped: safe.clipped,
    distanceFromHero: Math.hypot(safe.x - sim.x, safe.z - sim.z)
  };
}

export class ConstantineRenderer3D {
  webglAvailable = false;
  lastCameraPose: ComputedCameraPose | null = null;

  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private atmosphere: RealmAtmosphereController | null = null;
  private heroRig: HeroAnimRig | null = null;
  private stride = new NoirStrideController();
  private angelaMesh: THREE.Group | null = null;
  private conduitProps: { ring: THREE.Mesh; vortex: THREE.Mesh; catTail: THREE.Mesh }[] = [];
  private targetMeshes = new Map<
    string,
    { group: THREE.Group; core: THREE.Mesh; halo: THREE.Mesh; limbs?: THREE.Group[] }
  >();
  private tracerPool: THREE.Mesh[] = [];
  private orbPool: THREE.Mesh[] = [];
  private impactRingPool: THREE.Mesh[] = [];
  private scanWaveMesh: THREE.Mesh | null = null;
  private wispDots: THREE.Mesh[] = [];
  private readonly projVec = new THREE.Vector3();

  constructor(canvas?: HTMLCanvasElement | null) {
    if (!canvas || typeof window === "undefined") {
      this.webglAvailable = false;
      return;
    }

    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        powerPreference: "high-performance"
      });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.2;
      this.webglAvailable = true;
    } catch {
      this.renderer = null;
      this.webglAvailable = false;
      return;
    }

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(68, 16 / 9, 0.1, 280);
    this.buildWorld();
  }

  private buildWorld(): void {
    if (!this.scene) return;
    const scene = this.scene;

    // Wet neon-reflecting LA asphalt & scorched Hell lava basalt
    const laGround = new THREE.Mesh(
      new THREE.PlaneGeometry(300, 300),
      new THREE.MeshStandardMaterial({
        map: createWetAsphaltTexture(),
        roughness: 0.22,
        metalness: 0.45
      })
    );
    laGround.rotation.x = -Math.PI * 0.5;
    scene.add(laGround);

    const hellGround = new THREE.Mesh(
      new THREE.PlaneGeometry(300, 300),
      new THREE.MeshStandardMaterial({
        map: createHellGroundTexture(),
        roughness: 0.78,
        metalness: 0.18,
        transparent: true,
        opacity: 0
      })
    );
    hellGround.rotation.x = -Math.PI * 0.5;
    hellGround.position.y = 0.015;
    hellGround.visible = false;
    scene.add(hellGround);

    this.atmosphere = new RealmAtmosphereController(scene, laGround, hellGround);

    // Noir buildings & colliders with realistic windows & cornices
    const facadeCyan = createBuildingFacadeTexture("#5ec4f0", true);
    const facadeAmber = createBuildingFacadeTexture("#f2ba54", false);
    for (const box of WORLD_COLLIDERS) {
      if (box.id === "hub_chas_cab") continue;
      const w = box.maxX - box.minX;
      const d = box.maxZ - box.minZ;
      const cx = (box.minX + box.maxX) * 0.5;
      const cz = (box.minZ + box.maxZ) * 0.5;
      const isRubble = box.realmOnly === "la";
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, box.height, d),
        new THREE.MeshStandardMaterial({
          map: isRubble ? undefined : cx < -20 ? facadeCyan : facadeAmber,
          color: isRubble ? 0x2e3545 : 0xffffff,
          roughness: isRubble ? 0.92 : 0.74
        })
      );
      mesh.position.set(cx, box.height * 0.5, cz);
      scene.add(mesh);
      if (isRubble) {
        this.atmosphere.registerLaOnly(mesh);
      }
    }

    // Gothic wrought-iron archway marking entry to St. Jude Apartment Courtyard
    const archway = createGothicArchway();
    archway.position.set(-34.5, 0, -17.5);
    scene.add(archway);

    // Streetlamps with real pools of warm sodium & cool cyan light lining the route
    const lampSpecs: [number, number, number, number][] = [
      [-10.0, 4.5, 0, 0xffbd59],
      [13.5, -1.5, Math.PI, 0xffbd59],
      [-22.0, -17.0, Math.PI * 0.5, 0x62c6ff],
      [-31.5, -9.8, -Math.PI * 0.5, 0xffbd59],
      [-37.5, -26.0, 0, 0x62c6ff],
      [-51.0, -14.5, Math.PI * 0.25, 0xffbd59]
    ];
    for (const [lx, lz, rot, col] of lampSpecs) {
      const lamp = createStreetLamp(col);
      lamp.position.set(lx, 0, lz);
      lamp.rotation.y = rot;
      scene.add(lamp);
      this.atmosphere.registerLaOnly(lamp);
    }

    // Distant Los Angeles skyline silhouette ring (noir horizon depth)
    const skylineMat = new THREE.MeshStandardMaterial({
      map: facadeAmber,
      color: 0x65748f,
      roughness: 0.9
    });
    for (let i = 0; i < 20; i += 1) {
      const a = (i / 20) * Math.PI * 2;
      const dist = 112 + (i % 3) * 14;
      const h = 28 + (i % 5) * 14;
      const tower = new THREE.Mesh(new THREE.BoxGeometry(14 + (i % 4) * 4, h, 14), skylineMat);
      tower.position.set(Math.cos(a) * dist, h * 0.5, Math.sin(a) * dist);
      scene.add(tower);
      this.atmosphere.registerLaOnly(tower);
    }

    // Hell-only blasted ruins: tilted skeletal skyscrapers & jagged molten spires
    const ruinMat = new THREE.MeshStandardMaterial({
      color: 0x1a0b09,
      emissive: 0x3b0f05,
      roughness: 0.9
    });
    const moltenMat = new THREE.MeshBasicMaterial({ color: 0xff6224 });
    for (let i = 0; i < 16; i += 1) {
      const a = (i / 16) * Math.PI * 2 + 0.15;
      const dist = 62 + (i % 4) * 15;
      const h = 22 + (i % 5) * 11;
      const ruin = new THREE.Group();
      const husk = new THREE.Mesh(new THREE.BoxGeometry(8, h, 8), ruinMat);
      husk.position.y = h * 0.5;
      const crack = new THREE.Mesh(new THREE.BoxGeometry(1.1, h * 0.72, 8.2), moltenMat);
      crack.position.y = h * 0.38;
      ruin.add(husk, crack);
      ruin.position.set(Math.cos(a) * dist, 0, Math.sin(a) * dist);
      ruin.rotation.z = (i % 2 === 0 ? 1 : -1) * (0.14 + (i % 3) * 0.06);
      ruin.rotation.x = 0.08;
      scene.add(ruin);
      this.atmosphere.registerHellOnly(ruin);
    }

    // Hell-only glowing spirit bridges
    const bridgeMat = new THREE.MeshStandardMaterial({
      color: 0xff8a30,
      emissive: 0xa62e08,
      transparent: true,
      opacity: 0.88,
      roughness: 0.3
    });
    for (const b of HELL_BRIDGES) {
      const bridge = new THREE.Mesh(
        new THREE.BoxGeometry(b.maxX - b.minX, 0.24, b.maxZ - b.minZ),
        bridgeMat
      );
      bridge.position.set((b.minX + b.maxX) * 0.5, b.y, (b.minZ + b.maxZ) * 0.5);
      scene.add(bridge);
      this.atmosphere.registerHellOnly(bridge);
    }

    // Neon Landmark Signs & Skyline Beacons
    const subtitles: Record<string, string> = {
      la_hub: "OCCULT CACHE & ALLEY",
      act1_apartment: "ACT 1: EXORCISM CASE",
      act2_midnite: "ACT 2 DISTRICT",
      act3_subway: "ACT 3 DISTRICT",
      act4_cathedral: "ACT 4 DISTRICT",
      act5_hospital: "ACT 5 FINALE"
    };
    for (const lm of LANDMARKS) {
      const signTex = createNeonSignTexture(lm.signText, lm.color, subtitles[lm.id] || "");
      const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(9.2, 2.7),
        new THREE.MeshBasicMaterial({ map: signTex, side: THREE.DoubleSide })
      );
      sign.position.set(lm.x, lm.phase1Active ? 10.2 : 16.5, lm.z - (lm.phase1Active ? 9 : 0));
      scene.add(sign);

      const beacon = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.42, lm.phase1Active ? 24 : 36, 8),
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(lm.color),
          transparent: true,
          opacity: lm.phase1Active ? 0.16 : 0.08,
          depthWrite: false
        })
      );
      beacon.position.set(lm.x, lm.phase1Active ? 12 : 18, lm.z);
      scene.add(beacon);
    }

    // Hub props: Beeman Bench, Chas Cab, Chas NPC
    const bench = createBeemanBenchMesh();
    bench.position.set(BEEMAN_BENCH_POS.x, 0, BEEMAN_BENCH_POS.z);
    scene.add(bench);

    const cab = createYellowCab();
    cab.position.set(CHAS_CAB_POS.x, 0, CHAS_CAB_POS.z);
    cab.rotation.y = 0.25;
    scene.add(cab);
    this.atmosphere.registerLaOnly(cab);

    const chas = createNpcRig("chas");
    chas.position.set(CHAS_NPC_POS.x, 0, CHAS_NPC_POS.z);
    chas.rotation.y = 2.4;
    scene.add(chas);
    this.atmosphere.registerLaOnly(chas);

    // Act 1 Mirror Shrine & Angela NPC
    const mirror = createMirrorShrineMesh();
    mirror.position.set(APARTMENT_MIRROR_POS.x, 0, APARTMENT_MIRROR_POS.z);
    scene.add(mirror);

    this.angelaMesh = createNpcRig("angela");
    this.angelaMesh.position.set(ANGELA_ACT1_POS.x, 0, ANGELA_ACT1_POS.z);
    this.angelaMesh.rotation.y = -Math.PI * 0.5;
    this.angelaMesh.visible = false;
    scene.add(this.angelaMesh);

    // Water Conduits with glowing vortex & watchful black cats
    const sigilTex = createSigilTexture();
    for (const c of WATER_CONDUITS) {
      const prop = createWaterConduitProp(sigilTex);
      prop.group.position.set(c.x, 0, c.z);
      scene.add(prop.group);
      this.conduitProps.push({ ring: prop.ring, vortex: prop.vortex, catTail: prop.catTail });
    }

    // Hero John Constantine
    this.heroRig = createConstantineRig();
    scene.add(this.heroRig.root);

    // Truesight expanding ground wave
    this.scanWaveMesh = new THREE.Mesh(
      new THREE.RingGeometry(0.75, 1.2, 40),
      new THREE.MeshBasicMaterial({
        color: 0xf6c95e,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0,
        depthWrite: false
      })
    );
    this.scanWaveMesh.rotation.x = -Math.PI * 0.5;
    this.scanWaveMesh.position.y = 0.09;
    scene.add(this.scanWaveMesh);

    // Floating golden occult incense wisps leading toward active objective
    for (let i = 0; i < 12; i += 1) {
      const wisp = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.14, 0),
        new THREE.MeshBasicMaterial({
          color: 0xffe28a,
          transparent: true,
          opacity: 0.72
        })
      );
      scene.add(wisp);
      this.wispDots.push(wisp);
    }

    // Pooled sleek golden player tracer streaks
    const tracerGeom = new THREE.CylinderGeometry(0.032, 0.032, 1.0, 6);
    tracerGeom.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 24; i += 1) {
      const streak = new THREE.Mesh(
        tracerGeom,
        new THREE.MeshBasicMaterial({ color: 0xffea94, transparent: true, opacity: 0.92 })
      );
      streak.visible = false;
      scene.add(streak);
      this.tracerPool.push(streak);
    }

    // Pooled crimson-violet enemy shadow orbs
    for (let i = 0; i < 16; i += 1) {
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.26, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xe82e68 })
      );
      orb.visible = false;
      scene.add(orb);
      this.orbPool.push(orb);
    }

    // Pooled expanding impact shockwave rings
    for (let i = 0; i < 18; i += 1) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.65, 1.0, 20),
        new THREE.MeshBasicMaterial({
          color: 0xffe478,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.85,
          depthWrite: false
        })
      );
      ring.visible = false;
      scene.add(ring);
      this.impactRingPool.push(ring);
    }
  }

  resize(width: number, height: number): void {
    const safeW = Math.max(1, width);
    const safeH = Math.max(1, height);
    if (this.camera) {
      this.camera.aspect = safeW / safeH;
      this.camera.updateProjectionMatrix();
    }
    if (this.renderer) {
      this.renderer.setSize(safeW, safeH, false);
    }
  }

  projectWorldToScreen(
    wx: number,
    wy: number,
    wz: number,
    width: number,
    height: number
  ): ScreenProjection | null {
    if (!this.camera) return null;
    this.projVec.set(wx, wy, wz);
    this.projVec.project(this.camera);
    const inFront = this.projVec.z >= -1 && this.projVec.z <= 1;
    const sx = (this.projVec.x * 0.5 + 0.5) * width;
    const sy = (-this.projVec.y * 0.5 + 0.5) * height;
    const onScreen = inFront && sx >= 28 && sx <= width - 28 && sy >= 54 && sy <= height - 54;
    return { x: sx, y: sy, inFront, onScreen };
  }

  render(sim: ConstantineFpsSimulation, dt: number): void {
    const pose = computeBackFollowCameraPose(sim);
    this.lastCameraPose = pose;

    if (!this.webglAvailable || !this.renderer || !this.scene || !this.camera || !this.heroRig) {
      return;
    }

    // Update hero transform, relic, and billowing coat/stride
    this.heroRig.root.position.set(sim.x, 0, sim.z);
    this.heroRig.root.rotation.y = sim.yaw;
    this.heroRig.sidearmMesh.visible = sim.activeRelic === "sidearm";
    this.heroRig.shotgunMesh.visible = sim.activeRelic === "shotgun";
    this.stride.update(
      this.heroRig,
      dt,
      sim.speed,
      sim.adsBlend,
      sim.recoilKick,
      Math.max(sim.scanPulse, sim.hintTimer > 0 ? 0.55 : 0),
      sim.elapsed,
      sim.realmBlend
    );

    // Sync camera
    if (Math.abs(this.camera.fov - pose.fov) > 0.05) {
      this.camera.fov = pose.fov;
      this.camera.updateProjectionMatrix();
    }
    this.camera.position.set(pose.cameraX, pose.cameraY, pose.cameraZ);
    this.camera.lookAt(pose.lookX, pose.lookY, pose.lookZ);
    this.camera.updateMatrixWorld();

    // Sync Dual-Realm atmosphere + lightning
    if (this.atmosphere) {
      this.atmosphere.update(
        this.scene,
        sim.realmBlend,
        sim.x,
        sim.z,
        dt,
        sim.reducedMotion,
        sim.lightningFlash,
        sim.elapsed
      );
    }

    // Animate Water Conduits, vortexes & black cats
    for (const c of this.conduitProps) {
      c.ring.rotation.z = sim.elapsed * 0.85;
      c.vortex.rotation.y = -sim.elapsed * 1.4;
      const vMat = c.vortex.material as THREE.MeshBasicMaterial;
      vMat.color.setHex(sim.realmBlend > 0.5 ? 0xff7b38 : 0x5ed4f6);
      vMat.opacity = 0.14 + Math.sin(sim.elapsed * 3.5) * 0.05;
      c.catTail.rotation.z = Math.sin(sim.elapsed * 2.4) * 0.28;
    }

    // Angela appears in LA after Act 1 completion
    if (this.angelaMesh) {
      this.angelaMesh.visible = sim.act1Stage === "complete" && sim.realmBlend < 0.5;
    }

    // Sync dynamic world targets & animate Spider-Possessor limbs
    for (const t of sim.targets) {
      let entry = this.targetMeshes.get(t.id);
      if (!entry) {
        entry = createTargetMesh(t.kind);
        this.scene.add(entry.group);
        this.targetMeshes.set(t.id, entry);
      }
      const inRealm =
        t.realm === "both" ||
        (t.realm === "la" && sim.realmBlend < 0.55) ||
        (t.realm === "hell" && sim.realmBlend > 0.45);
      entry.group.visible = t.visible && !t.destroyed && inRealm;
      if (!entry.group.visible) continue;

      const bob = Math.sin(sim.elapsed * 3.2 + t.homeX) * 0.15;
      entry.group.position.set(t.x, t.y + bob, t.z);
      if (t.kind === "enemy") {
        // Face Constantine menacingly
        entry.group.rotation.y = Math.atan2(sim.x - t.x, sim.z - t.z);
      }
      entry.core.rotation.y = sim.elapsed * 2.2;
      entry.halo.visible = t.exposedTimer > 0 || sim.aimTargetId === t.id || t.kind !== "enemy";
      entry.halo.rotation.z = sim.elapsed * 2.8;
      if (entry.limbs) {
        for (let i = 0; i < entry.limbs.length; i += 1) {
          entry.limbs[i].rotation.x = Math.sin(sim.elapsed * 6.5 + i * 1.4) * 0.32;
          entry.limbs[i].rotation.z = Math.cos(sim.elapsed * 5.2 + i) * 0.18;
        }
      }
      const scale = t.hitFlash > 0 ? 1.22 : 1.0;
      entry.group.scale.setScalar(scale);
    }

    // Sync player tracer streaks & enemy orbs
    let tIdx = 0;
    let oIdx = 0;
    for (const p of sim.projectiles) {
      if (p.fromPlayer && tIdx < this.tracerPool.length) {
        const streak = this.tracerPool[tIdx++];
        streak.visible = true;
        const speed = Math.max(1, Math.hypot(p.vx, p.vy, p.vz));
        const len = p.relic === "shotgun" ? 2.6 : 4.2;
        streak.position.set(p.x, p.y, p.z);
        streak.lookAt(p.x + p.vx / speed, p.y + p.vy / speed, p.z + p.vz / speed);
        streak.scale.set(p.relic === "shotgun" ? 1.45 : 1.0, 1.0, len);
        const mat = streak.material as THREE.MeshBasicMaterial;
        mat.color.setHex(p.relic === "shotgun" ? 0xffc845 : 0xfff3b0);
        mat.opacity = Math.max(0.15, p.ttl / Math.max(0.05, p.maxTtl));
      } else if (!p.fromPlayer && oIdx < this.orbPool.length) {
        const orb = this.orbPool[oIdx++];
        orb.visible = true;
        orb.position.set(p.x, p.y, p.z);
        orb.scale.setScalar(1.0 + Math.sin(sim.elapsed * 18) * 0.22);
      }
    }
    for (; tIdx < this.tracerPool.length; tIdx += 1) this.tracerPool[tIdx].visible = false;
    for (; oIdx < this.orbPool.length; oIdx += 1) this.orbPool[oIdx].visible = false;

    // Sync expanding impact shockwave rings
    for (let i = 0; i < this.impactRingPool.length; i += 1) {
      const ring = this.impactRingPool[i];
      const burst = sim.impactBursts[i];
      if (!burst) {
        ring.visible = false;
        continue;
      }
      ring.visible = true;
      const frac = 1 - burst.ttl / Math.max(0.01, burst.maxTtl);
      ring.position.set(burst.x, burst.y, burst.z);
      ring.lookAt(pose.cameraX, pose.cameraY, pose.cameraZ);
      ring.scale.setScalar(0.35 + frac * burst.maxRadius);
      const mat = ring.material as THREE.MeshBasicMaterial;
      mat.color.setHex(burst.color);
      mat.opacity = (1 - frac) * 0.9;
    }

    // Truesight expanding ground wave
    if (this.scanWaveMesh) {
      const active = sim.scanPulse > 0.02;
      this.scanWaveMesh.visible = active;
      if (active) {
        const radius = 1 + (1 - sim.scanPulse) * sim.truesightRadius;
        this.scanWaveMesh.position.set(sim.x, 0.09, sim.z);
        this.scanWaveMesh.scale.setScalar(radius);
        (this.scanWaveMesh.material as THREE.MeshBasicMaterial).opacity = sim.scanPulse * 0.78;
      }
    }

    // Floating golden incense wisps guiding the player smoothly toward objective
    const wp = sim.objectiveWaypoint;
    const dx = wp.x - sim.x;
    const dz = wp.z - sim.z;
    const dist = Math.hypot(dx, dz);
    const hintBoost = sim.hintTimer > 0 ? 1.55 : 1.0;
    for (let i = 0; i < this.wispDots.length; i += 1) {
      const wisp = this.wispDots[i];
      if (dist < 4.0) {
        wisp.visible = false;
        continue;
      }
      wisp.visible = true;
      const phase = ((i / this.wispDots.length) + sim.elapsed * 0.24) % 1;
      const maxSpan = Math.min(dist - 1.5, 28);
      const along = 2.0 + phase * maxSpan;
      const wx = sim.x + (dx / dist) * along;
      const wz = sim.z + (dz / dist) * along;
      const wy = 0.65 + Math.sin(phase * Math.PI) * 0.75 + Math.sin(sim.elapsed * 4 + i) * 0.16;
      wisp.position.set(wx, wy, wz);
      wisp.rotation.y = sim.elapsed * 2.5 + i;
      wisp.scale.setScalar((0.75 + Math.sin(phase * Math.PI) * 0.65) * hintBoost);
      (wisp.material as THREE.MeshBasicMaterial).opacity =
        Math.sin(phase * Math.PI) * (sim.hintTimer > 0 ? 0.95 : 0.62);
    }

    this.renderer.render(this.scene, this.camera);
  }
}
