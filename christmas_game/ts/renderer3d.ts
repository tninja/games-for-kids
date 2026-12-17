import * as THREE from "three";
import { createCharacterBillboardTexture, type CharacterArtId } from "./artwork";
import type { ChristmasFpsSimulation } from "./game";
import {
  createCandyStripeTexture,
  createPawprintTexture,
  createSignTexture,
  createSkyDomeTexture,
  createSnowGroundTexture,
  loadPhotoTexture
} from "./textures3d";
import type { InteractiveTarget, OrnamentId } from "./types";
import { EYE_HEIGHT, LANDMARKS, VILLAGE_RADIUS } from "./world";

export interface Scene3DStats {
  webglAvailable: boolean;
  landmarkCount: number;
  pawprintCount: number;
  snowflakeMeshes: number;
  targetMeshes: number;
  snowballMeshes: number;
  characterBillboards: number;
  hasSkyDome: boolean;
  cameraX: number;
  cameraY: number;
  cameraZ: number;
}

export class ChristmasRenderer3D {
  readonly webglAvailable: boolean;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private hasSkyDome = false;

  private treeLights: THREE.Mesh[] = [];
  private treeStar: THREE.Mesh | null = null;
  private treeOrnaments = new Map<OrnamentId, THREE.Mesh>();

  private saberGroup: THREE.Group;
  private brotherGroup: THREE.Group;
  private brotherScarfMat: THREE.MeshStandardMaterial;
  private pawGroup: THREE.Group;
  private pawMeshes: THREE.Mesh[] = [];
  private pawTex: THREE.Texture | null = null;
  private lastTrackedZone = "";

  // Dynamic quest world props & characters
  private hippoSnowdrift: THREE.Group | null = null;
  private rudolphNoseLight: THREE.PointLight | null = null;
  private iceWallMesh: THREE.Mesh | null = null;
  private psychicBridgeGroup: THREE.Group | null = null;
  private santaBlizzardGate: THREE.Mesh | null = null;

  private charBillboards = new Map<CharacterArtId, THREE.Mesh>();
  private snowflakeMeshes = new Map<string, THREE.Group>();
  private targetMeshes = new Map<
    string,
    { group: THREE.Group; glowMat: THREE.MeshStandardMaterial }
  >();
  private snowballMeshes = new Map<number, THREE.Mesh>();
  private snowParticles: THREE.Points | null = null;
  private chimneyPuffs: THREE.Mesh[] = [];

  constructor(canvas: HTMLCanvasElement | null) {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0c1d3d);
    this.scene.fog = new THREE.FogExp2(0x162f5c, 0.0082);

    this.camera = new THREE.PerspectiveCamera(68, 16 / 9, 0.1, 220);
    this.camera.rotation.order = "YXZ";
    this.camera.position.set(0, EYE_HEIGHT, 11.5);

    this.saberGroup = new THREE.Group();
    this.brotherGroup = new THREE.Group();
    this.brotherScarfMat = new THREE.MeshStandardMaterial({ color: 0xd92b3a, roughness: 0.6 });
    this.pawGroup = new THREE.Group();
    this.scene.add(this.pawGroup);

    let ok = false;
    if (canvas && typeof document !== "undefined") {
      try {
        this.renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: true,
          powerPreference: "high-performance"
        });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        ok = true;
      } catch {
        this.renderer = null;
        ok = false;
      }
    }
    this.webglAvailable = ok;

    this.buildEnvironment();
    this.buildCentralTree();
    this.buildJingleBellSquare();
    this.buildCozyCheeseCabin();
    this.buildCrystalIceCavern();
    this.buildSantasWorkshopAndGrinchPeak();
    this.buildCharacterCast();
    this.buildBeacons();
    this.buildCompanions();
    this.buildFallingSnow();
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

  render(sim: ChristmasFpsSimulation): void {
    const bobOffset = sim.phase === "explore" ? Math.sin(sim.walkBob) * 0.055 : 0;
    this.camera.position.set(sim.x, EYE_HEIGHT + bobOffset, sim.z);
    this.camera.rotation.y = -sim.yaw;
    this.camera.rotation.x = sim.pitch;

    // Progressive Plaza Tree lighting (25% -> 50% -> 75% -> 100%)
    const ornCount = sim.ornamentsCollected.size;
    const baseEmissive = 0.45 + ornCount * 0.45;
    for (let i = 0; i < this.treeLights.length; i += 1) {
      const mat = this.treeLights[i].material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = baseEmissive + Math.sin(sim.elapsed * 3.5 + i * 0.9) * 0.32;
    }
    if (this.treeStar) {
      this.treeStar.rotation.y = sim.elapsed * (0.9 + ornCount * 0.4);
      const starMat = this.treeStar.material as THREE.MeshStandardMaterial;
      starMat.emissiveIntensity = 0.9 + ornCount * 0.35;
    }
    for (const [id, mesh] of this.treeOrnaments) {
      mesh.visible = sim.ornamentsCollected.has(id);
      if (mesh.visible) {
        mesh.rotation.y = sim.elapsed * 1.4;
      }
    }

    // Quest A dynamic visuals: snowdrift clears & Rudolph nose blazes red
    if (this.hippoSnowdrift) {
      this.hippoSnowdrift.visible = sim.questAStage !== "complete";
    }
    if (this.rudolphNoseLight) {
      this.rudolphNoseLight.intensity = sim.questAStage === "complete" ? 28 : 8;
    }

    // Quest C dynamic visuals: ice wall melts, psychic crystal bridge appears
    if (this.iceWallMesh) {
      this.iceWallMesh.visible = sim.questCStage === "melt_lanterns";
    }
    if (this.psychicBridgeGroup) {
      this.psychicBridgeGroup.visible =
        sim.questCStage === "find_star" || sim.questCStage === "complete";
      if (this.psychicBridgeGroup.visible) {
        this.psychicBridgeGroup.position.y = Math.sin(sim.elapsed * 2.2) * 0.14;
      }
    }

    // Santa's Workshop blizzard gate clears once all 3 ornaments return
    if (this.santaBlizzardGate) {
      this.santaBlizzardGate.visible = !sim.santaGateUnlocked;
    }

    // Animate 3D cast billboards
    this.animateCastBillboards(sim);

    // Companions follow player
    const saberY = 1.05 + Math.abs(Math.sin(sim.saberPose.bobPhase)) * 0.18;
    this.saberGroup.position.set(sim.saberPose.x, saberY, sim.saberPose.z);
    this.saberGroup.lookAt(this.camera.position.x, saberY, this.camera.position.z);

    const broY = 0.05 + Math.abs(Math.sin(sim.brotherPose.bobPhase)) * 0.08;
    this.brotherGroup.position.set(sim.brotherPose.x, broY, sim.brotherPose.z);
    this.brotherGroup.rotation.y = -sim.brotherPose.yaw + Math.PI;
    this.brotherScarfMat.color.setHex(sim.activeHero === "john" ? 0xd92b3a : 0x2b6cb0);

    // Pawprint breadcrumbs
    if (this.lastTrackedZone !== sim.trackedZone) {
      this.rebuildPawprints(sim);
      this.lastTrackedZone = sim.trackedZone;
    }
    const hintBoost = sim.saberHintTimer > 0 ? 1.0 : 0.55;
    for (let i = 0; i < this.pawMeshes.length; i += 1) {
      const mat = this.pawMeshes[i].material as THREE.MeshBasicMaterial;
      mat.opacity = Math.min(1, hintBoost + Math.sin(sim.elapsed * 4.5 - i * 0.55) * 0.32);
    }

    this.syncSnowflakes(sim);
    this.syncTargets(sim);
    this.syncSnowballs(sim);
    this.animateSnowAndChimney(sim.elapsed);

    if (this.renderer) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  getStats(): Scene3DStats {
    return {
      webglAvailable: this.webglAvailable,
      landmarkCount: LANDMARKS.length,
      pawprintCount: this.pawMeshes.length,
      snowflakeMeshes: this.snowflakeMeshes.size,
      targetMeshes: this.targetMeshes.size,
      snowballMeshes: this.snowballMeshes.size,
      characterBillboards: this.charBillboards.size,
      hasSkyDome: this.hasSkyDome,
      cameraX: this.camera.position.x,
      cameraY: this.camera.position.y,
      cameraZ: this.camera.position.z
    };
  }

  private buildEnvironment(): void {
    const hemi = new THREE.HemisphereLight(0xd9ecff, 0x3b4d6e, 1.05);
    this.scene.add(hemi);

    const moon = new THREE.DirectionalLight(0xfff4dd, 0.95);
    moon.position.set(28, 45, 22);
    this.scene.add(moon);

    const skyTex = createSkyDomeTexture();
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(150, 24, 16),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: skyTex, side: THREE.BackSide, fog: false })
    );
    this.scene.add(sky);
    this.hasSkyDome = true;

    const snowTex = createSnowGroundTexture();
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(98, 48),
      new THREE.MeshStandardMaterial({ color: 0xf0f7ff, map: snowTex, roughness: 0.92 })
    );
    ground.rotation.x = -Math.PI / 2;
    this.scene.add(ground);

    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.9 });
    const pineMat = new THREE.MeshStandardMaterial({ color: 0x1e5638, roughness: 0.8 });
    const snowCapMat = new THREE.MeshStandardMaterial({ color: 0xf4f9ff, roughness: 0.85 });

    for (let i = 0; i < 42; i += 1) {
      const angle = (i / 42) * Math.PI * 2;
      if (Math.abs(Math.sin(angle)) < 0.16 && Math.cos(angle) < 0) continue;
      const r = VILLAGE_RADIUS + 3 + (i % 4) * 2.8;
      const pine = this.createPineTree(trunkMat, pineMat, snowCapMat);
      pine.position.set(Math.sin(angle) * r, 0, Math.cos(angle) * r);
      pine.scale.setScalar(0.85 + (i % 5) * 0.18);
      this.scene.add(pine);
    }

    this.pawTex = createPawprintTexture();
  }

  private createPineTree(
    trunkMat: THREE.Material,
    pineMat: THREE.Material,
    snowCapMat: THREE.Material
  ): THREE.Group {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 1.8, 7), trunkMat);
    trunk.position.y = 0.9;
    g.add(trunk);
    for (const [y, r, h] of [
      [2.5, 2.1, 2.8],
      [4.3, 1.6, 2.4],
      [5.8, 1.1, 2.0]
    ]) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 8), pineMat);
      cone.position.y = y;
      g.add(cone);
    }
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.7, 1.1, 8), snowCapMat);
    cap.position.y = 6.35;
    g.add(cap);
    return g;
  }

  private buildCentralTree(): void {
    const group = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75, 1.05, 2.6, 10),
      new THREE.MeshStandardMaterial({ color: 0x5c361e, roughness: 0.9 })
    );
    trunk.position.y = 1.3;
    group.add(trunk);

    const foliageMat = new THREE.MeshStandardMaterial({ color: 0x165e33, roughness: 0.78 });
    const layers = [
      { y: 3.4, r: 4.0, h: 3.6 },
      { y: 5.8, r: 3.2, h: 3.2 },
      { y: 8.0, r: 2.4, h: 2.8 },
      { y: 9.8, r: 1.5, h: 2.2 }
    ];
    for (const l of layers) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(l.r, l.h, 12), foliageMat);
      cone.position.y = l.y;
      group.add(cone);
    }

    const palette = [0xff4b5c, 0xffd76a, 0x4fc3ff, 0x56f092, 0xff8a3d];
    for (let i = 0; i < 24; i += 1) {
      const l = layers[i % layers.length];
      const angle = (i * 2.39996) % (Math.PI * 2);
      const radius = l.r * 0.78;
      const color = palette[i % palette.length];
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 10, 8),
        new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.75 })
      );
      bulb.position.set(Math.cos(angle) * radius, l.y - 0.55, Math.sin(angle) * radius);
      group.add(bulb);
      this.treeLights.push(bulb);
    }

    // 3 Giant Spirit Ornaments that light up on the Plaza Tree as each quest finishes!
    const spiritSpecs: [OrnamentId, number, number, number, number][] = [
      ["ornament_bell", 0xff4b5c, -1.9, 5.2, 2.6],
      ["ornament_ribbon", 0xffa63d, 1.9, 5.2, 2.6],
      ["ornament_star", 0x52d6ff, 0, 7.2, 2.3]
    ];
    for (const [id, color, ox, oy, oz] of spiritSpecs) {
      const mesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.68, 0),
        new THREE.MeshStandardMaterial({
          color,
          emissive: color,
          emissiveIntensity: 1.4,
          roughness: 0.2
        })
      );
      mesh.position.set(ox, oy, oz);
      mesh.visible = false;
      group.add(mesh);
      this.treeOrnaments.set(id, mesh);
    }

    const star = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.95, 0),
      new THREE.MeshStandardMaterial({ color: 0xffe066, emissive: 0xffc329, emissiveIntensity: 1.1 })
    );
    star.position.y = 11.4;
    group.add(star);
    this.treeStar = star;

    const warmLight = new THREE.PointLight(0xffd27d, 18, 28);
    warmLight.position.set(0, 6.5, 4);
    group.add(warmLight);

    // 4 miniature festive snow village cottages around the base
    const cottageColors = [0xc93b4b, 0x3b8ea5, 0x2e8540, 0xd48b35];
    for (let i = 0; i < 4; i += 1) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const house = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(1.15, 0.9, 1.0),
        new THREE.MeshStandardMaterial({ color: cottageColors[i], roughness: 0.7 })
      );
      body.position.y = 0.45;
      house.add(body);
      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(0.92, 0.72, 4),
        new THREE.MeshStandardMaterial({ color: 0xf4f8ff, roughness: 0.85 })
      );
      roof.position.y = 1.2;
      roof.rotation.y = Math.PI / 4;
      house.add(roof);
      house.position.set(Math.cos(a) * 3.4, 0, Math.sin(a) * 3.4);
      house.lookAt(0, 0, 0);
      group.add(house);
    }

    // Golden photo shrine facing spawn (+Z) displaying the real family Christmas tree
    const shrine = new THREE.Group();
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(2.7, 3.5, 0.24),
      new THREE.MeshStandardMaterial({ color: 0xe6b84c, metalness: 0.35, roughness: 0.35 })
    );
    frame.position.y = 2.0;
    shrine.add(frame);

    const treePhotoTex = loadPhotoTexture("img/christmas_tree.jpg");
    const photo = new THREE.Mesh(
      new THREE.PlaneGeometry(2.35, 3.12),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: treePhotoTex })
    );
    photo.position.set(0, 2.0, 0.14);
    shrine.add(photo);
    shrine.position.set(0, 0, 3.9);
    group.add(shrine);

    this.scene.add(group);
  }

  private buildJingleBellSquare(): void {
    const group = new THREE.Group();
    group.position.set(-34, 0, -22);
    group.rotation.y = Math.PI * 0.25;

    const pillarMat = new THREE.MeshStandardMaterial({ color: 0xc82538, roughness: 0.55 });
    for (const px of [-4.8, 4.8]) {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 6.2, 10), pillarMat);
      pillar.position.set(px, 3.1, 0);
      group.add(pillar);
    }

    const beam = new THREE.Mesh(
      new THREE.BoxGeometry(10.6, 0.75, 0.8),
      new THREE.MeshStandardMaterial({ color: 0xffd15c, metalness: 0.3, roughness: 0.35 })
    );
    beam.position.set(0, 6.2, 0);
    group.add(beam);

    const rudolphTex = loadPhotoTexture("img/rudolph_jingle.jpg");
    const marquee = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 4.3),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: rudolphTex, side: THREE.DoubleSide })
    );
    marquee.position.set(0, 8.7, 0);
    group.add(marquee);

    // Hippo Candy Barn next door
    const barn = new THREE.Group();
    barn.position.set(-7.2, 0, -2.5);
    const barnBody = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 4.2, 4.8),
      new THREE.MeshStandardMaterial({ color: 0x2d8a4e, roughness: 0.7 })
    );
    barnBody.position.y = 2.1;
    barn.add(barnBody);

    const barnRoof = new THREE.Mesh(
      new THREE.ConeGeometry(4.4, 2.4, 4),
      new THREE.MeshStandardMaterial({ color: 0xf7fbff, roughness: 0.85 })
    );
    barnRoof.position.y = 5.3;
    barnRoof.rotation.y = Math.PI / 4;
    barn.add(barnRoof);

    const hippoTex = loadPhotoTexture("img/christmas_hippo.jpg");
    const hippoPoster = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 3.4),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: hippoTex })
    );
    hippoPoster.position.set(0, 2.2, 2.45);
    barn.add(hippoPoster);
    group.add(barn);

    // Snowdrift blocking Hippo's candy barn (vanishes on Quest A complete!)
    const drift = new THREE.Group();
    const snowMat = new THREE.MeshStandardMaterial({ color: 0xe6f2ff, roughness: 0.85 });
    for (const [dx, dy, dz, r] of [
      [-6.8, 0.9, 1.2, 1.6],
      [-5.2, 0.7, 1.5, 1.2],
      [-8.3, 0.8, 1.4, 1.3]
    ]) {
      const mound = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), snowMat);
      mound.position.set(dx, dy, dz);
      drift.add(mound);
    }
    group.add(drift);
    this.hippoSnowdrift = drift;

    const glow = new THREE.PointLight(0xff3b4c, 12, 24);
    glow.position.set(0, 5.5, 2.5);
    group.add(glow);
    this.rudolphNoseLight = glow;

    this.scene.add(group);
  }

  private buildCozyCheeseCabin(): void {
    const group = new THREE.Group();
    group.position.set(43.5, 0, -4);
    group.rotation.y = -Math.PI * 0.5;

    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 4.6, 5.6),
      new THREE.MeshStandardMaterial({ color: 0x8d5524, roughness: 0.85 })
    );
    cabin.position.y = 2.3;
    group.add(cabin);

    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(5.5, 2.8, 4),
      new THREE.MeshStandardMaterial({ color: 0xf2f7ff, roughness: 0.9 })
    );
    roof.position.y = 5.8;
    roof.rotation.y = Math.PI / 4;
    group.add(roof);

    const winMat = new THREE.MeshStandardMaterial({
      color: 0xffe28a,
      emissive: 0xffb733,
      emissiveIntensity: 1.0
    });
    for (const wx of [-1.7, 1.7]) {
      const win = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3), winMat);
      win.position.set(wx, 2.5, 2.84);
      group.add(win);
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
    sign.position.set(0, 4.3, 3.0);
    group.add(sign);

    const warm = new THREE.PointLight(0xffb44c, 14, 22);
    warm.position.set(0, 3.6, 5.2);
    group.add(warm);

    this.scene.add(group);
  }

  private buildCrystalIceCavern(): void {
    const group = new THREE.Group();
    group.position.set(26.5, 0, 32);
    group.rotation.y = -Math.PI * 0.75;

    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0x62e2ff,
      emissive: 0x1680b8,
      emissiveIntensity: 0.6,
      roughness: 0.15,
      metalness: 0.25,
      transparent: true,
      opacity: 0.86
    });

    for (const [x, y, z, r, h] of [
      [-4.6, 3.4, 0, 1.3, 6.8],
      [-2.6, 4.7, -0.4, 1.1, 8.2],
      [2.6, 4.7, -0.4, 1.1, 8.2],
      [4.6, 3.4, 0, 1.3, 6.8],
      [0, 6.5, -1.2, 1.5, 4.2]
    ]) {
      const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(r, 0), crystalMat);
      crystal.scale.set(1, h / (r * 2), 1);
      crystal.position.set(x, y, z);
      group.add(crystal);
    }

    // Ice wall barrier melted when Charmander lights all 3 frosted lanterns
    const iceWall = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 4.4, 0.9),
      new THREE.MeshStandardMaterial({
        color: 0xa5f3ff,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.55,
        transparent: true,
        opacity: 0.76
      })
    );
    iceWall.position.set(26.0, 2.2, 30.8);
    this.scene.add(iceWall);
    this.iceWallMesh = iceWall;

    // Mewtwo's glowing purple-gold psychic stepping stones leading to the 3 Star Pedestals
    const bridge = new THREE.Group();
    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0xc49bff,
      emissive: 0x8a5cf5,
      emissiveIntensity: 1.0,
      roughness: 0.2
    });
    for (let i = 0; i < 4; i += 1) {
      const stone = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.0, 0.28, 8), stoneMat);
      stone.position.set(26.2 + (i % 2 === 0 ? -0.4 : 0.4), 0.32, 35.6 + i * 1.45);
      bridge.add(stone);
    }
    bridge.visible = false;
    this.scene.add(bridge);
    this.psychicBridgeGroup = bridge;

    const signTex = createSignTexture(
      "CRYSTAL ICE CAVERN",
      "Charmander, Jigglypuff & Mewtwo",
      "#52d6ff"
    );
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(5.0, 1.8),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: signTex, side: THREE.DoubleSide })
    );
    sign.position.set(0, 7.6, 0.4);
    group.add(sign);

    const iceLight = new THREE.PointLight(0x52d6ff, 15, 24);
    iceLight.position.set(0, 4.5, 2.5);
    group.add(iceLight);

    this.scene.add(group);
  }

  private buildSantasWorkshopAndGrinchPeak(): void {
    const workshop = new THREE.Group();
    workshop.position.set(0, 0, -42);

    const candyTex = createCandyStripeTexture();
    const candyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: candyTex, roughness: 0.4 });
    for (const px of [-5.2, 5.2]) {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.72, 6.8, 12), candyMat);
      pillar.position.set(px, 3.4, 0);
      workshop.add(pillar);
    }

    const archSignTex = createSignTexture("SANTA'S WORKSHOP", "North Pole Sleigh Gate", "#ff6f91");
    const archSign = new THREE.Mesh(
      new THREE.PlaneGeometry(9.6, 2.4),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: archSignTex, side: THREE.DoubleSide })
    );
    archSign.position.set(0, 7.2, 0);
    workshop.add(archSign);

    // Translucent frost blizzard barrier (vanishes when 3 village ornaments are collected)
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

    const building = new THREE.Mesh(
      new THREE.BoxGeometry(9.2, 5.4, 6.4),
      new THREE.MeshStandardMaterial({ color: 0xb82032, roughness: 0.65 })
    );
    building.position.set(0, 2.7, -10.0);
    workshop.add(building);

    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(7.2, 3.2, 4),
      new THREE.MeshStandardMaterial({ color: 0xf6faff, roughness: 0.85 })
    );
    roof.position.set(0, 6.9, -10.0);
    roof.rotation.y = Math.PI / 4;
    workshop.add(roof);

    const warm = new THREE.PointLight(0xff8fa3, 15, 26);
    warm.position.set(0, 5.4, 2.5);
    workshop.add(warm);
    this.scene.add(workshop);

    // Distant Mt. Grinch Peak
    const peakGroup = new THREE.Group();
    peakGroup.position.set(0, 0, -78);
    const mountain = new THREE.Mesh(
      new THREE.ConeGeometry(22, 34, 7),
      new THREE.MeshStandardMaterial({ color: 0x2f4363, roughness: 0.9 })
    );
    mountain.position.y = 17;
    peakGroup.add(mountain);

    const snowCap = new THREE.Mesh(
      new THREE.ConeGeometry(9.5, 13, 7),
      new THREE.MeshStandardMaterial({ color: 0xdff5e6, roughness: 0.8 })
    );
    snowCap.position.y = 27.6;
    peakGroup.add(snowCap);

    const grinchLight = new THREE.PointLight(0x52f25e, 32, 55);
    grinchLight.position.set(0, 35, 6);
    peakGroup.add(grinchLight);

    const peakSignTex = createSignTexture("MT. GRINCH PEAK", "Act 5 Finale Summit", "#6ce86a");
    const peakSign = new THREE.Mesh(
      new THREE.PlaneGeometry(11, 3.6),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: peakSignTex, side: THREE.DoubleSide })
    );
    peakSign.position.set(0, 26, 10.5);
    peakGroup.add(peakSign);
    this.scene.add(peakGroup);
  }

  private buildCharacterCast(): void {
    const specs: [CharacterArtId, number, number, number, number][] = [
      ["tom", 37.0, 1.8, -6.0, 2.4],
      ["jerry", 34.0, 1.35, -2.0, 1.8],
      ["charmander", 22.8, 1.65, 26.2, 2.2],
      ["jigglypuff", 23.0, 2.1, 31.8, 2.1],
      ["snow_golem", 26.2, 2.15, 34.4, 2.9],
      ["mewtwo", 28.8, 2.45, 36.2, 3.0],
      ["santa", 0, 2.1, -46.2, 3.0],
      ["grinch", 0, 29.0, -68.0, 4.8]
    ];

    for (const [id, x, y, z, scale] of specs) {
      const tex = createCharacterBillboardTexture(id);
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(scale * 0.85, scale),
        new THREE.MeshBasicMaterial({
          color: 0xffffff,
          map: tex,
          transparent: true,
          side: THREE.DoubleSide
        })
      );
      mesh.position.set(x, y, z);
      this.scene.add(mesh);
      this.charBillboards.set(id, mesh);
    }
  }

  private animateCastBillboards(sim: ChristmasFpsSimulation): void {
    const camX = this.camera.position.x;
    const camZ = this.camera.position.z;

    for (const [id, mesh] of this.charBillboards) {
      if (id === "tom" || id === "jerry") {
        if (sim.questBStage === "scan_porch" || sim.questBStage === "pop_lever") {
          // Playful cartoon chase loop around Cozy Cheese Cabin yard!
          const angle = sim.elapsed * 1.9 + (id === "jerry" ? 0.9 : 0);
          mesh.position.x = 36.2 + Math.cos(angle) * 3.1;
          mesh.position.z = -4.2 + Math.sin(angle) * 3.1;
          mesh.position.y = (id === "jerry" ? 1.25 : 1.7) + Math.abs(Math.sin(sim.elapsed * 7)) * 0.25;
        } else {
          // Friends standing happily beside the Peace Table!
          mesh.position.x = id === "tom" ? 38.2 : 35.4;
          mesh.position.z = -3.4;
          mesh.position.y = (id === "jerry" ? 1.3 : 1.75) + Math.sin(sim.elapsed * 3) * 0.1;
        }
      } else if (id === "snow_golem") {
        // When Jigglypuff sings it to sleep, tilt sideways gently snoring!
        const asleep = sim.questCStage === "find_star" || sim.questCStage === "complete";
        mesh.position.y = asleep ? 1.35 : 2.15 + Math.abs(Math.sin(sim.elapsed * 4.5)) * 0.18;
        mesh.rotation.z = asleep ? 0.55 : Math.sin(sim.elapsed * 3) * 0.08;
      } else if (id === "jigglypuff" || id === "mewtwo") {
        const baseY = id === "mewtwo" ? 2.45 : 2.1;
        mesh.position.y = baseY + Math.sin(sim.elapsed * 2.6 + (id === "mewtwo" ? 1 : 0)) * 0.28;
      } else if (id === "charmander") {
        mesh.position.y = 1.65 + Math.abs(Math.sin(sim.elapsed * 4.2)) * 0.16;
      }

      if (id !== "snow_golem" || (sim.questCStage !== "find_star" && sim.questCStage !== "complete")) {
        mesh.lookAt(camX, mesh.position.y, camZ);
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
          opacity: 0.18,
          depthWrite: false
        })
      );
      beam.position.set(lm.x, height * 0.5, lm.z);
      this.scene.add(beam);
    }
  }

  private buildCompanions(): void {
    const saberTex = loadPhotoTexture("img/saber_side.jpg");
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(1.72, 1.32, 0.1),
      new THREE.MeshStandardMaterial({ color: 0xffd76a, emissive: 0xb87f14, emissiveIntensity: 0.45 })
    );
    this.saberGroup.add(frame);

    const photo = new THREE.Mesh(
      new THREE.PlaneGeometry(1.56, 1.16),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: saberTex, side: THREE.DoubleSide })
    );
    photo.position.z = 0.06;
    this.saberGroup.add(photo);
    this.scene.add(this.saberGroup);

    const coat = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.46, 0.95, 10),
      new THREE.MeshStandardMaterial({ color: 0x26466d, roughness: 0.7 })
    );
    coat.position.y = 0.65;
    this.brotherGroup.add(coat);

    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.09, 8, 14), this.brotherScarfMat);
    scarf.rotation.x = Math.PI / 2;
    scarf.position.y = 1.12;
    this.brotherGroup.add(scarf);

    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 12, 10),
      new THREE.MeshStandardMaterial({ color: 0xffd5b8, roughness: 0.6 })
    );
    head.position.y = 1.42;
    this.brotherGroup.add(head);

    const hat = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.42, 10), this.brotherScarfMat);
    hat.position.y = 1.78;
    this.brotherGroup.add(hat);

    const pom = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0xffffff })
    );
    pom.position.y = 2.0;
    this.brotherGroup.add(pom);

    this.scene.add(this.brotherGroup);
  }

  private buildFallingSnow(): void {
    const count = 260;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = ((i * 73) % 130) - 65;
      positions[i * 3 + 1] = ((i * 29) % 28) + 1;
      positions[i * 3 + 2] = ((i * 107) % 130) - 65;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    this.snowParticles = new THREE.Points(
      geo,
      new THREE.PointsMaterial({ color: 0xffffff, size: 0.36, transparent: true, opacity: 0.85 })
    );
    this.scene.add(this.snowParticles);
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
      mesh.position.set(node.x, 0.06, node.z);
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
          new THREE.MeshStandardMaterial({ color: 0xffe670, emissive: 0xffbf26, emissiveIntensity: 0.9 })
        );
        mesh.add(star);
        const halo = new THREE.Mesh(
          new THREE.TorusGeometry(0.7, 0.06, 8, 18),
          new THREE.MeshBasicMaterial({ color: 0xfff3b0, transparent: true, opacity: 0.7 })
        );
        mesh.add(halo);
        this.scene.add(mesh);
        this.snowflakeMeshes.set(sf.id, mesh);
      }
      mesh.visible = sf.revealed && !sf.collected;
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
        geo = new THREE.SphereGeometry(0.95, 10, 8);
        break;
      case "bell":
        color = 0xffd24c;
        emissive = 0xb87f00;
        geo = new THREE.ConeGeometry(0.72, 1.2, 10);
        break;
      case "porch_track":
        color = 0xffc857;
        emissive = 0xb56d00;
        geo = new THREE.CylinderGeometry(0.7, 0.7, 0.2, 12);
        break;
      case "trap_lever":
        color = 0xff4057;
        emissive = 0x991224;
        geo = new THREE.CylinderGeometry(0.28, 0.28, 1.7, 10);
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
    }

    const glowMat = new THREE.MeshStandardMaterial({
      color,
      emissive,
      emissiveIntensity: 0.65,
      roughness: 0.25
    });
    const body = new THREE.Mesh(geo, glowMat);
    group.add(body);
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

      entry.group.visible = t.visible;
      if (!t.visible) continue;

      const isLocked = sim.aimTargetId === t.id;
      const swing = t.pulseTimer > 0 ? Math.sin(sim.elapsed * 18) * 0.25 * Math.min(1, t.pulseTimer) : 0;
      entry.group.rotation.z = swing;
      if (t.kind !== "peace_table" && t.kind !== "snow_mound") {
        entry.group.rotation.y = sim.elapsed * (t.activated ? 2.4 : 0.8);
      }

      // Highlight next bell in Quest A or revealed real/decoy stars in Quest C
      if (t.kind === "bell" && sim.questAStage === "ring_bells" && t.orderIndex === sim.bellNextOrder) {
        entry.glowMat.color.setHex(0xfff08a);
        entry.glowMat.emissive.setHex(0xffb700);
        entry.glowMat.emissiveIntensity = 1.3 + Math.sin(sim.elapsed * 7) * 0.35;
      } else if (t.kind === "frosted_lantern" && t.activated) {
        entry.glowMat.color.setHex(0xff922b);
        entry.glowMat.emissive.setHex(0xff5400);
        entry.glowMat.emissiveIntensity = 1.5;
      } else if (t.kind === "star_pedestal" && t.revealed) {
        if (t.isRealStar) {
          entry.glowMat.color.setHex(0xffe066);
          entry.glowMat.emissive.setHex(0xffb700);
          entry.glowMat.emissiveIntensity = 1.6;
        } else {
          entry.glowMat.color.setHex(0x52c44d);
          entry.glowMat.emissive.setHex(0x1f6e20);
          entry.glowMat.emissiveIntensity = 0.4;
        }
      } else {
        entry.glowMat.emissiveIntensity = t.activated ? 1.45 : isLocked ? 1.15 : 0.55;
      }

      const scale = isLocked ? 1.18 : t.activated ? 1.08 : 1.0;
      entry.group.scale.setScalar(scale);
    }
  }

  private syncSnowballs(sim: ChristmasFpsSimulation): void {
    const activeIds = new Set<number>();
    for (const ball of sim.snowballs) {
      activeIds.add(ball.id);
      let mesh = this.snowballMeshes.get(ball.id);
      if (!mesh) {
        mesh = new THREE.Mesh(
          new THREE.SphereGeometry(0.28, 10, 8),
          new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x8be2ff, emissiveIntensity: 0.85 })
        );
        this.scene.add(mesh);
        this.snowballMeshes.set(ball.id, mesh);
      }
      mesh.position.set(ball.x, ball.y, ball.z);
    }
    for (const [id, mesh] of this.snowballMeshes) {
      if (!activeIds.has(id)) {
        this.scene.remove(mesh);
        this.snowballMeshes.delete(id);
      }
    }
  }

  private animateSnowAndChimney(elapsed: number): void {
    if (this.snowParticles) {
      const attr = this.snowParticles.geometry.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < attr.count; i += 1) {
        let y = attr.getY(i) - 0.045;
        if (y < 0.4) y = 26;
        const x = attr.getX(i) + Math.sin(elapsed + i) * 0.012;
        attr.setXYZ(i, x, y, attr.getZ(i));
      }
      attr.needsUpdate = true;
    }

    for (let i = 0; i < this.chimneyPuffs.length; i += 1) {
      const puff = this.chimneyPuffs[i];
      const cycle = (elapsed * 0.65 + i * 0.25) % 1;
      puff.position.y = 7.4 + cycle * 4.4;
      puff.scale.setScalar(0.75 + cycle * 0.85);
    }
  }
}
