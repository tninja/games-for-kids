import * as THREE from "three";
import type { ChristmasFpsSimulation } from "./game";
import { createMinecraftCharacter, type Minecraft3DRig } from "./minecraft3d";
import {
  createSculptedCharacter,
  createSculptedSaber,
  type Saber3DRig,
  type SculptedCharacterId,
  type SculptedCharacterRig
} from "./models3d";
import { createSonicCharacter, type Sonic3DRig, type SonicCharId } from "./sonic3d";
import {
  createCandyStripeTexture,
  createCobblePlazaTexture,
  createGlowSpriteTexture,
  createPawprintTexture,
  createShadowDiscTexture,
  createSignTexture,
  createSkyDomeTexture,
  createSnowBumpTexture,
  createSnowGroundTexture,
  createSnowflakeParticleTexture,
  createWindowPaneTexture,
  createWoodLogTexture,
  loadPhotoTexture
} from "./textures3d";
import type { InteractiveTarget, OrnamentId, VfxEvent } from "./types";
import { EYE_HEIGHT, LANDMARKS, VILLAGE_RADIUS } from "./world";

export type CameraPreset = "close" | "normal" | "wide";

export const CAMERA_PRESETS: Record<
  CameraPreset,
  { followDist: number; height: number; shoulderRight: number; label: string }
> = {
  close: { followDist: 4.0, height: 2.65, shoulderRight: 0.65, label: "Cam: Close" },
  normal: { followDist: 5.4, height: 3.25, shoulderRight: 0.72, label: "Cam: Normal" },
  wide: { followDist: 7.6, height: 4.55, shoulderRight: 0.6, label: "Cam: Wide" }
};

export interface Scene3DStats {
  webglAvailable: boolean;
  shadowsEnabled: boolean;
  toneMappingFilmic: boolean;
  cameraMode: "back_follow";
  cameraPreset: CameraPreset;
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
  hasSculptedSaber: boolean;
  hasAuroraCurtain: boolean;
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
  readonly shadowsEnabled: boolean;
  readonly toneMappingFilmic: boolean;

  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private hasSkyDome = false;
  private lamppostCount = 0;
  private snowmanCount = 0;

  private glowTex: THREE.Texture | null = null;
  private shadowTex: THREE.Texture | null = null;

  private treeLights: THREE.Mesh[] = [];
  private treeStar: THREE.Group | null = null;
  private treeOrnaments = new Map<OrnamentId, THREE.Mesh>();

  private activeHeroGroup: THREE.Group;
  private heroCoatMat: THREE.MeshStandardMaterial;
  private heroScarfMat: THREE.MeshStandardMaterial;
  private heroLeftLeg: THREE.Group;
  private heroRightLeg: THREE.Group;
  private heroLeftArm: THREE.Group;
  private heroRightArm: THREE.Group;
  private johnShovelTool: THREE.Group;
  private shovelSnowHeap: THREE.Mesh | null = null;
  private lukeLauncherTool: THREE.Group;
  private saberRig: Saber3DRig | null = null;
  private saberGroup: THREE.Group;
  private brotherGroup: THREE.Group;
  private brotherCoatMat: THREE.MeshStandardMaterial;
  private brotherScarfMat: THREE.MeshStandardMaterial;
  cameraPreset: CameraPreset = "normal";
  private lastCameraDistFromHero = 0;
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
  private hasSpaceNeedle = false;
  private auroraMesh: THREE.Mesh | null = null;
  private auroraBaseZ: number[] = [];
  private footprints: FootprintDecal[] = [];
  private lastFootX = 0;
  private lastFootZ = 11.5;
  private footLeftToggle = false;
  private fireworkTimer = 0.4;

  private sculptedCharacters = new Map<SculptedCharacterId, SculptedCharacterRig>();
  private minecraftRigs = new Map<string, Minecraft3DRig>();
  private sonicRigs = new Map<SonicCharId, Sonic3DRig>();
  private sonicRingMeshes = new Map<string, THREE.Mesh>();
  private dugPileMeshes = new Map<number, THREE.Group>();
  private snowflakeMeshes = new Map<string, THREE.Group>();
  private targetMeshes = new Map<
    string,
    { group: THREE.Group; glowMat: THREE.MeshStandardMaterial }
  >();
  private snowballMeshes = new Map<number, THREE.Object3D>();
  private grinchTossMeshes = new Map<number, THREE.Mesh>();
  private snowParticles: THREE.Points | null = null;
  private chimneyPuffs: THREE.Mesh[] = [];

  private burstParticles: BurstParticle[] = [];
  private shockwaves: ShockwaveRing[] = [];
  private lastTime = 0;

  constructor(canvas: HTMLCanvasElement | null) {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x091630);
    this.scene.fog = new THREE.FogExp2(0x132952, 0.0068);

    this.camera = new THREE.PerspectiveCamera(68, 16 / 9, 0.1, 260);
    this.camera.rotation.order = "YXZ";
    this.camera.position.set(0, EYE_HEIGHT, 11.5);

    this.activeHeroGroup = new THREE.Group();
    this.heroCoatMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.62 });
    this.heroScarfMat = new THREE.MeshStandardMaterial({ color: 0xffd76a, roughness: 0.55 });
    this.heroLeftLeg = new THREE.Group();
    this.heroRightLeg = new THREE.Group();
    this.heroLeftArm = new THREE.Group();
    this.heroRightArm = new THREE.Group();
    this.johnShovelTool = new THREE.Group();
    this.lukeLauncherTool = new THREE.Group();

    this.saberGroup = new THREE.Group();
    this.brotherGroup = new THREE.Group();
    this.brotherCoatMat = new THREE.MeshStandardMaterial({ color: 0xd92638, roughness: 0.62 });
    this.brotherScarfMat = new THREE.MeshStandardMaterial({ color: 0xffd76a, roughness: 0.55 });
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
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.15;
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        ok = true;
      } catch {
        this.renderer = null;
        ok = false;
      }
    }
    this.webglAvailable = ok;
    this.shadowsEnabled = ok;
    this.toneMappingFilmic = ok;

    this.glowTex = createGlowSpriteTexture();
    this.shadowTex = createShadowDiscTexture();

    this.buildEnvironment();
    this.buildCentralTree();
    this.buildLamppostsAndSnowmen();
    this.buildJingleBellSquare();
    this.buildCozyCheeseCabin();
    this.buildCrystalIceCavern();
    this.buildMinecraftSection();
    this.buildSeattleSonicSection();
    this.buildSantasWorkshopAndSleigh();
    this.buildMtGrinchSummitArena();
    this.buildCharacterCast();
    this.buildMinecraftCast();
    this.buildSonicCast();
    this.buildBeacons();
    this.buildCompanions();
    this.buildFallingSnow();
  }

  cycleCameraPreset(): CameraPreset {
    const order: CameraPreset[] = ["close", "normal", "wide"];
    const next = order[(order.indexOf(this.cameraPreset) + 1) % order.length];
    this.cameraPreset = next;
    return next;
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

    const showHero = sim.phase === "explore" || sim.phase === "grinch_showdown";
    this.activeHeroGroup.visible = showHero || sim.phase === "sleigh_flight";

    if (sim.phase === "sleigh_flight") {
      const flightY = 2.0 + Math.sin(sim.sleighFlightProgress * Math.PI) * 14.0;
      // Place hero riding inside Santa's flying sleigh
      this.activeHeroGroup.position.set(sim.x, flightY + 0.35, sim.z - 2.0);
      this.activeHeroGroup.rotation.y = -sim.yaw + Math.PI;
      // Camera follows smoothly behind the flying sleigh
      this.camera.position.set(sim.x + 1.2, flightY + 3.4, sim.z + 5.2);
      this.camera.lookAt(sim.x, flightY + 1.6, sim.z - 12);
      this.lastCameraDistFromHero = Math.hypot(
        this.camera.position.x - this.activeHeroGroup.position.x,
        this.camera.position.z - this.activeHeroGroup.position.z
      );
    } else if (showHero) {
      // Position active 3D hero at player world coordinates facing forward
      const walkStride = Math.sin(sim.walkBob);
      const bobY = Math.abs(Math.sin(sim.walkBob)) * 0.08;
      this.activeHeroGroup.position.set(sim.x, bobY, sim.z);
      // Model local +Z faces forward; yaw=0 looks toward -Z, so rotate by PI - yaw
      this.activeHeroGroup.rotation.y = Math.PI - sim.yaw;

      // Animate legs, arms, colors, and active 3D handheld tool
      this.heroLeftLeg.rotation.x = walkStride * 0.45;
      this.heroRightLeg.rotation.x = -walkStride * 0.45;
      this.heroLeftArm.rotation.x = -walkStride * 0.35;
      const toolLift = Math.sin(sim.toolSwing * Math.PI) * 0.85;
      this.heroRightArm.rotation.x = -0.35 - toolLift + walkStride * 0.15;

      const isJohn = sim.activeHero === "john";
      this.heroCoatMat.color.setHex(isJohn ? 0x2563eb : 0xd92638);
      this.heroScarfMat.color.setHex(isJohn ? 0xffd76a : 0xfef3c7);
      this.johnShovelTool.visible = isJohn;
      if (this.shovelSnowHeap) {
        const heapScale = sim.toolSwing > 0.12 ? 0.8 + Math.sin(sim.toolSwing * Math.PI) * 0.7 : 0.45;
        this.shovelSnowHeap.scale.setScalar(heapScale);
      }
      this.lukeLauncherTool.visible = !isJohn;

      // Over-the-shoulder back-follow camera behind and slightly right of hero (Close / Normal / Wide)
      const preset = CAMERA_PRESETS[this.cameraPreset];
      const camX = sim.x - fwdX * preset.followDist + rightX * preset.shoulderRight;
      const camZ = sim.z - fwdZ * preset.followDist + rightZ * preset.shoulderRight;
      const camY = Math.max(1.55, preset.height - Math.sin(sim.pitch) * 2.5);
      const wiggleX =
        sim.giggleWiggleTimer > 0 ? Math.sin(sim.elapsed * 32) * 0.18 * sim.giggleWiggleTimer : 0;

      this.camera.position.set(camX + wiggleX, camY, camZ);
      const lookX = sim.x + fwdX * 13;
      const lookY = EYE_HEIGHT + 0.35 + Math.sin(sim.pitch) * 7.8;
      const lookZ = sim.z + fwdZ * 13;
      this.camera.lookAt(lookX, lookY, lookZ);
      this.lastCameraDistFromHero = Math.hypot(camX - sim.x, camZ - sim.z);
    } else if (sim.phase === "tree_finale") {
      const a = sim.elapsed * 0.25;
      this.camera.position.set(Math.sin(a) * 13.5, 4.2, Math.cos(a) * 13.5);
      this.camera.lookAt(0, 4.4, 0);
      this.lastCameraDistFromHero = 13.5;
    } else {
      // Title / Prologue scenic view of Snowflake Village Plaza
      const a = sim.elapsed * 0.12;
      this.camera.position.set(Math.sin(a) * 14.5, 4.5, Math.cos(a) * 14.5);
      this.camera.lookAt(0, 4.2, 0);
      this.lastCameraDistFromHero = 14.5;
    }

    // Progressive Plaza Tree lighting (0->4 ornaments)
    const ornCount = sim.ornamentsCollected.size;
    const baseEmissive = 0.55 + ornCount * 0.42;
    for (let i = 0; i < this.treeLights.length; i += 1) {
      const mat = this.treeLights[i].material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = baseEmissive + Math.sin(sim.elapsed * 3.5 + i * 0.9) * 0.35;
    }
    if (this.treeStar) {
      this.treeStar.rotation.y = sim.elapsed * (0.9 + ornCount * 0.45);
    }
    for (const [id, mesh] of this.treeOrnaments) {
      mesh.visible = sim.ornamentsCollected.has(id);
      if (mesh.visible) mesh.rotation.y = sim.elapsed * 1.6;
    }

    // Dynamic quest states
    if (this.hippoSnowdrift) this.hippoSnowdrift.visible = sim.questAStage !== "complete";
    if (this.rudolphNoseLight) this.rudolphNoseLight.intensity = sim.questAStage === "complete" ? 28 : 9;
    if (this.iceWallMesh) this.iceWallMesh.visible = sim.questCStage === "melt_lanterns";
    if (this.psychicBridgeGroup) {
      this.psychicBridgeGroup.visible =
        sim.questCStage === "find_star" || sim.questCStage === "complete";
      if (this.psychicBridgeGroup.visible) {
        this.psychicBridgeGroup.position.y = Math.sin(sim.elapsed * 2.2) * 0.14;
      }
    }
    if (this.santaBlizzardGate) this.santaBlizzardGate.visible = !sim.santaGateUnlocked;

    // Santa's Sleigh floats gently when ready for takeoff or follows sleigh flight
    if (this.santaSleighGroup) {
      if (sim.phase === "sleigh_flight") {
        const flightY = 2.0 + Math.sin(sim.sleighFlightProgress * Math.PI) * 14.0;
        this.santaSleighGroup.position.set(sim.x, flightY, sim.z - 2.0);
      } else {
        const hover =
          sim.act4Stage === "ready_takeoff" || sim.finaleUnlocked
            ? 0.25 + Math.sin(sim.elapsed * 3.2) * 0.18
            : 0;
        this.santaSleighGroup.position.set(0, hover, -46.5);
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

    // Periodic 3D Christmas sky fireworks during Grand Finale!
    if (sim.phase === "tree_finale") {
      this.fireworkTimer -= dt;
      if (this.fireworkTimer <= 0) {
        this.fireworkTimer = 0.95;
        const fwPalette = [0xff4b5c, 0xffd76a, 0x52d6ff, 0x6ce86a, 0xff9ed2, 0xc49bff];
        const idx = Math.floor(sim.elapsed * 7) % fwPalette.length;
        const angle = sim.elapsed * 1.7;
        this.spawnVfx({
          kind: "heart_bloom",
          x: Math.cos(angle) * 11,
          y: 14 + (idx % 3) * 3.5,
          z: Math.sin(angle) * 11,
          color: fwPalette[idx],
          scale: 7.5
        });
      }
    }

    // Stamp & fade snowy boot footprints behind walking hero
    this.updateFootprints(sim, dt);

    // Gently undulate the 3D Northern Lights Aurora curtain
    this.animateAurora(sim.elapsed);

    this.animateCastBillboards(sim);

    // Companions follow smoothly (and join the Plaza Tree circle in Grand Finale!)
    const showCompanions =
      sim.phase === "explore" || sim.phase === "grinch_showdown" || sim.phase === "tree_finale";
    this.saberGroup.visible = showCompanions;
    this.brotherGroup.visible = showCompanions;
    if (showCompanions) {
      if (sim.phase === "tree_finale") {
        this.saberGroup.position.set(-2.2, Math.abs(Math.sin(sim.elapsed * 5.2)) * 0.25, 6.2);
        this.saberGroup.rotation.y = 0;
        this.brotherGroup.position.set(2.2, Math.abs(Math.sin(sim.elapsed * 4.5)) * 0.18, 6.2);
        this.brotherGroup.rotation.y = 0;
      } else {
        const hop = Math.abs(Math.sin(sim.saberPose.bobPhase)) * (sim.saberHintTimer > 0 ? 0.34 : 0.16);
        this.saberGroup.position.set(sim.saberPose.x, hop, sim.saberPose.z);
        this.saberGroup.rotation.y = Math.PI - sim.saberPose.yaw;

        const broY = 0.05 + Math.abs(Math.sin(sim.brotherPose.bobPhase)) * 0.08;
        this.brotherGroup.position.set(sim.brotherPose.x, broY, sim.brotherPose.z);
        this.brotherGroup.rotation.y = Math.PI - sim.brotherPose.yaw;
      }
      if (this.saberRig) {
        this.saberRig.tail.rotation.y = Math.sin(sim.elapsed * 7.5) * 0.45;
        for (let i = 0; i < this.saberRig.paws.length; i += 1) {
          const sign = i % 2 === 0 ? 1 : -1;
          this.saberRig.paws[i].rotation.x = Math.sin(sim.saberPose.bobPhase) * 0.42 * sign;
        }
      }
      this.brotherCoatMat.color.setHex(sim.activeHero === "john" ? 0xd92638 : 0x2563eb);
      this.brotherScarfMat.color.setHex(sim.activeHero === "john" ? 0xfef3c7 : 0xffd76a);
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
    this.syncMinecraftMobs(sim);
    this.syncSonicCastAndRings(sim);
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
    this.animateSnowAndChimney(sim.elapsed);

    if (this.renderer) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  getStats(): Scene3DStats {
    return {
      webglAvailable: this.webglAvailable,
      shadowsEnabled: this.shadowsEnabled,
      toneMappingFilmic: this.toneMappingFilmic,
      cameraMode: "back_follow",
      cameraPreset: this.cameraPreset,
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
      hasSculptedSaber: this.saberRig !== null,
      hasAuroraCurtain: this.auroraMesh !== null,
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
    return sprite;
  }

  private createContactShadow(radius: number): THREE.Mesh {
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
    const hemi = new THREE.HemisphereLight(0xd9ecff, 0x2b3e63, 1.08);
    this.scene.add(hemi);

    const moon = new THREE.DirectionalLight(0xfff1d6, 1.25);
    moon.position.set(36, 54, 28);
    moon.castShadow = true;
    moon.shadow.mapSize.width = 2048;
    moon.shadow.mapSize.height = 2048;
    moon.shadow.camera.near = 10;
    moon.shadow.camera.far = 180;
    moon.shadow.camera.left = -78;
    moon.shadow.camera.right = 78;
    moon.shadow.camera.top = 78;
    moon.shadow.camera.bottom = -115;
    moon.shadow.bias = -0.0006;
    this.scene.add(moon);

    // Subtle cool blue rim fill from opposite side for rich 3D form separation
    const rim = new THREE.DirectionalLight(0x7cc4ff, 0.42);
    rim.position.set(-40, 22, -45);
    this.scene.add(rim);

    const skyTex = createSkyDomeTexture();
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(185, 28, 18),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: skyTex, side: THREE.BackSide, fog: false })
    );
    this.scene.add(sky);
    this.hasSkyDome = true;

    // Flowing 3D Northern Lights Aurora Curtain arcing high across the northern night sky
    const auroraGeo = new THREE.PlaneGeometry(140, 22, 28, 4);
    const aPos = auroraGeo.attributes.position as THREE.BufferAttribute;
    this.auroraBaseZ = [];
    for (let i = 0; i < aPos.count; i += 1) {
      const ax = aPos.getX(i);
      const curveZ = -Math.cos((ax / 70) * (Math.PI * 0.45)) * 18;
      aPos.setZ(i, curveZ);
      this.auroraBaseZ.push(curveZ);
    }
    auroraGeo.computeVertexNormals();
    const auroraMat = new THREE.MeshBasicMaterial({
      color: 0x52f2c8,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false
    });
    const aurora = new THREE.Mesh(auroraGeo, auroraMat);
    aurora.position.set(0, 44, -95);
    this.scene.add(aurora);
    this.auroraMesh = aurora;

    // Undulating snowy valley floor with PBR bump map & shadow receiving
    const snowTex = createSnowGroundTexture();
    const snowBump = createSnowBumpTexture();
    const groundGeo = new THREE.PlaneGeometry(250, 260, 52, 52);
    groundGeo.rotateX(-Math.PI / 2);
    const pos = groundGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i += 1) {
      const gx = pos.getX(i);
      const gz = pos.getZ(i);
      const dist = Math.hypot(gx, gz);
      const inArena = Math.hypot(gx, gz + 94) < 20;
      let h = 0;
      if (!inArena && dist > 58 && !(Math.abs(gx) < 16 && gz < -35 && gz > -115)) {
        // Gentle sculpted perimeter snow hills framing the village bowl
        const rimFactor = Math.min(1, (dist - 58) / 36);
        h = rimFactor * rimFactor * (7.5 + Math.sin(gx * 0.11) * 2.5 + Math.cos(gz * 0.13) * 2.5);
      } else if (!inArena && dist > 16) {
        h = (Math.sin(gx * 0.08) * Math.cos(gz * 0.08)) * 0.22;
      }
      pos.setY(i, h);
    }
    groundGeo.computeVertexNormals();

    const ground = new THREE.Mesh(
      groundGeo,
      new THREE.MeshStandardMaterial({
        color: 0xf0f7ff,
        map: snowTex,
        bumpMap: snowBump,
        bumpScale: 0.18,
        roughness: 0.88,
        metalness: 0.04
      })
    );
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Raised snow-dusted cobblestone circle at Snowflake Village Plaza
    const cobbleTex = createCobblePlazaTexture();
    const plaza = new THREE.Mesh(
      new THREE.CylinderGeometry(13.5, 14.2, 0.18, 36),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: cobbleTex,
        roughness: 0.85
      })
    );
    plaza.position.y = 0.04;
    plaza.receiveShadow = true;
    this.scene.add(plaza);

    // Snow-dusted pine forest ring around village valley
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.9 });
    const pineMat = new THREE.MeshStandardMaterial({ color: 0x1b5435, roughness: 0.82 });
    const snowCapMat = new THREE.MeshStandardMaterial({ color: 0xf4f9ff, roughness: 0.85 });

    for (let i = 0; i < 46; i += 1) {
      const angle = (i / 46) * Math.PI * 2;
      if (Math.abs(Math.sin(angle)) < 0.18 && Math.cos(angle) < 0) continue;
      const r = VILLAGE_RADIUS + 2 + (i % 4) * 3.2;
      const pine = this.createPineTree(trunkMat, pineMat, snowCapMat);
      pine.position.set(Math.sin(angle) * r, 0, Math.cos(angle) * r);
      pine.scale.setScalar(0.9 + (i % 5) * 0.22);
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
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.48, 1.9, 8), trunkMat);
    trunk.position.y = 0.95;
    trunk.castShadow = true;
    g.add(trunk);
    for (const [y, r, h] of [
      [2.6, 2.2, 2.9],
      [4.4, 1.7, 2.5],
      [5.9, 1.15, 2.1]
    ]) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 9), pineMat);
      cone.position.y = y;
      cone.castShadow = true;
      cone.receiveShadow = true;
      g.add(cone);
    }
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.15, 9), snowCapMat);
    cap.position.y = 6.45;
    g.add(cap);
    return g;
  }

  private buildCentralTree(): void {
    const group = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.78, 1.1, 2.6, 12),
      new THREE.MeshStandardMaterial({ color: 0x5c361e, roughness: 0.9 })
    );
    trunk.position.y = 1.3;
    trunk.castShadow = true;
    group.add(trunk);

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
    for (let i = 0; i < 64; i += 1) {
      const t = i / 63;
      const y = 2.0 + t * 8.6;
      const r = (1 - t) * 3.7 + 0.55;
      const a = t * Math.PI * 10;
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 6), beadMat);
      bead.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      group.add(bead);
    }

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
        this.addGlowHalo(group, color, 1.35, bx, by, bz, 0.52);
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

    // Sculpted 3D Golden Star Topper with radiant halo
    const starGroup = new THREE.Group();
    starGroup.position.y = 12.1;
    const starMat = new THREE.MeshStandardMaterial({
      color: 0xffe478,
      emissive: 0xffbf24,
      emissiveIntensity: 1.35,
      metalness: 0.4,
      roughness: 0.2
    });
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.85, 0), starMat);
    starGroup.add(core);
    const cross = new THREE.Mesh(new THREE.OctahedronGeometry(0.85, 0), starMat);
    cross.rotation.z = Math.PI / 4;
    cross.scale.set(0.6, 1.35, 0.6);
    starGroup.add(cross);
    this.addGlowHalo(starGroup, 0xffe07d, 4.6, 0, 0, 0, 0.78);
    group.add(starGroup);
    this.treeStar = starGroup;

    const warmLight = new THREE.PointLight(0xffd27d, 22, 34);
    warmLight.position.set(0, 6.5, 4.5);
    group.add(warmLight);

    // 8 Wrapped 3D Christmas Gift Boxes piled around the tree base
    const giftColors = [0xd92638, 0x2b8a3e, 0x2b6cb0, 0xe89b1e, 0x9b5de5, 0xff5c8a];
    const ribbonMat = new THREE.MeshStandardMaterial({ color: 0xffe066, metalness: 0.35, roughness: 0.3 });
    for (let i = 0; i < 8; i += 1) {
      const a = (i / 8) * Math.PI * 2 + 0.2;
      const dist = 2.15 + (i % 2) * 0.55;
      const gw = 0.65 + (i % 3) * 0.18;
      const gh = 0.55 + (i % 2) * 0.28;
      const gift = new THREE.Group();
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(gw, gh, gw),
        new THREE.MeshStandardMaterial({ color: giftColors[i % giftColors.length], roughness: 0.45 })
      );
      box.position.y = gh / 2;
      box.castShadow = true;
      gift.add(box);
      const rib1 = new THREE.Mesh(new THREE.BoxGeometry(gw + 0.04, gh + 0.04, 0.12), ribbonMat);
      rib1.position.y = gh / 2;
      gift.add(rib1);
      const rib2 = new THREE.Mesh(new THREE.BoxGeometry(0.12, gh + 0.04, gw + 0.04), ribbonMat);
      rib2.position.y = gh / 2;
      gift.add(rib2);
      gift.position.set(Math.cos(a) * dist, 0.1, Math.sin(a) * dist);
      gift.rotation.y = a;
      group.add(gift);
    }

    // 4 Miniature Snow Village Cottages with glowing window panes (inspired by family photo)
    const winTex = createWindowPaneTexture();
    const winMat = new THREE.MeshBasicMaterial({ map: winTex });
    const cottageColors = [0xc93b4b, 0x3b8ea5, 0x2e8540, 0xd48b35];
    for (let i = 0; i < 4; i += 1) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const house = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(1.2, 0.95, 1.05),
        new THREE.MeshStandardMaterial({ color: cottageColors[i], roughness: 0.7 })
      );
      body.position.y = 0.48;
      body.castShadow = true;
      house.add(body);
      const win = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), winMat);
      win.position.set(0, 0.5, 0.54);
      house.add(win);
      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(0.98, 0.78, 4),
        new THREE.MeshStandardMaterial({ color: 0xf4f8ff, roughness: 0.85 })
      );
      roof.position.y = 1.28;
      roof.rotation.y = Math.PI / 4;
      house.add(roof);
      house.position.set(Math.cos(a) * 3.55, 0.1, Math.sin(a) * 3.55);
      house.lookAt(Math.cos(a) * 10, 0.1, Math.sin(a) * 10);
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

  private buildLamppostsAndSnowmen(): void {
    const ironMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.4 });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xfff5cc,
      emissive: 0xffc857,
      emissiveIntensity: 1.8
    });
    const bowMat = new THREE.MeshStandardMaterial({ color: 0xd92638, roughness: 0.5 });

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
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 3.5, 8), ironMat);
      post.position.y = 2.1;
      post.castShadow = true;
      lamp.add(post);
      const lantern = new THREE.Mesh(new THREE.OctahedronGeometry(0.34, 0), glassMat);
      lantern.position.y = 4.0;
      lamp.add(lantern);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.32, 6), ironMat);
      cap.position.y = 4.35;
      lamp.add(cap);
      const bow = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.06, 6, 10), bowMat);
      bow.position.y = 3.2;
      lamp.add(bow);
      this.addGlowHalo(lamp, 0xffd27d, 3.4, 0, 4.0, 0, 0.65);

      lamp.position.set(lx, 0, lz);
      this.scene.add(lamp);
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
      new THREE.MeshStandardMaterial({ color: 0xffffff, map: woodTex, roughness: 0.82 })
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

    const warm = new THREE.PointLight(0xffb44c, 16, 24);
    warm.position.set(0, 3.6, 5.2);
    group.add(warm);

    this.scene.add(group);
  }

  private buildCrystalIceCavern(): void {
    const group = new THREE.Group();
    group.position.set(26.5, 0, 32);
    group.rotation.y = -Math.PI * 0.75;

    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0x6ce8ff,
      emissive: 0x127ab8,
      emissiveIntensity: 0.65,
      roughness: 0.12,
      metalness: 0.35,
      transparent: true,
      opacity: 0.88
    });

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
    }

    const iceWall = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 4.4, 0.9),
      new THREE.MeshStandardMaterial({
        color: 0xa5f3ff,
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

    const signTex = createSignTexture("CRYSTAL ICE CAVERN", "Charmander, Jigglypuff & Mewtwo", "#52d6ff");
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(5.0, 1.8),
      new THREE.MeshBasicMaterial({ color: 0xffffff, map: signTex, side: THREE.DoubleSide })
    );
    sign.position.set(0, 7.6, 0.4);
    group.add(sign);

    const iceLight = new THREE.PointLight(0x52d6ff, 16, 26);
    iceLight.position.set(0, 4.5, 2.5);
    group.add(iceLight);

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

    // 3 iconic angled tripod Space Needle legs!
    for (let i = 0; i < 3; i += 1) {
      const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const legLower = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.52, 13.5, 8), whiteSteel);
      legLower.position.set(Math.cos(a) * 2.2, 6.2, Math.sin(a) * 2.2);
      legLower.rotation.z = Math.cos(a) * 0.19;
      legLower.rotation.x = -Math.sin(a) * 0.19;
      legLower.castShadow = true;
      needle.add(legLower);

      const legUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.28, 9.0, 8), whiteSteel);
      legUpper.position.set(Math.cos(a) * 2.1, 16.0, Math.sin(a) * 2.1);
      legUpper.rotation.z = -Math.cos(a) * 0.24;
      legUpper.rotation.x = Math.sin(a) * 0.24;
      needle.add(legUpper);
    }

    // Observation Saucer Deck + Glowing Cyan Glass Windows + Holiday Rim Lights
    const saucerBot = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 2.4, 1.6, 24), whiteSteel);
    saucerBot.position.y = 20.4;
    saucerBot.castShadow = true;
    needle.add(saucerBot);

    const glassDeck = new THREE.Mesh(new THREE.CylinderGeometry(5.85, 5.6, 1.5, 24), glassMat);
    glassDeck.position.y = 21.8;
    needle.add(glassDeck);

    const saucerRoof = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 6.1, 1.4, 24), whiteSteel);
    saucerRoof.position.y = 23.1;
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

    this.scene.add(seattle);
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

    // Twin golden runners
    for (const rx of [-1.25, 1.25]) {
      const runner = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 4.4), sleighGold);
      runner.position.set(rx, 0.25, 0);
      runner.castShadow = true;
      sleigh.add(runner);
      const curl = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.08, 8, 12, Math.PI), sleighGold);
      curl.rotation.y = Math.PI / 2;
      curl.position.set(rx, 0.7, -2.1);
      sleigh.add(curl);
    }
    const hull = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.1, 3.6), sleighRed);
    hull.position.set(0, 1.0, 0.1);
    hull.castShadow = true;
    sleigh.add(hull);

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
      ["snow_golem", 26.2, 0, 34.4],
      ["mewtwo", 28.8, 0.35, 36.2],
      ["santa", 0, 0, -50.2],
      ["grinch", 0, 2.8, -104.2]
    ];

    for (const [id, x, y, z] of specs) {
      const rig = createSculptedCharacter(id, this.glowTex, this.shadowTex);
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
    const visible = sim.phase === "explore";
    for (const [id, rig] of this.sonicRigs) {
      rig.group.visible = visible;
      rig.shadow.visible = visible;
      if (!visible) continue;

      if (id === "sonic") {
        // Sonic zooms happily around the Space Needle speed track!
        const angle = sim.elapsed * 1.85;
        const sx = Math.cos(angle) * 7.2;
        const sz = 46.5 + Math.sin(angle) * 7.2;
        rig.group.position.set(sx, Math.abs(Math.sin(sim.elapsed * 10)) * 0.28, sz);
        rig.group.rotation.y = Math.atan2(-Math.sin(angle), Math.cos(angle));
        if (rig.armPart) rig.armPart.rotation.z = -0.35 + Math.sin(sim.elapsed * 9) * 0.35;
      } else if (id === "tails") {
        // Tails hovers playfully with twin spinning tails!
        rig.group.position.set(-5.4, 0.75 + Math.sin(sim.elapsed * 3.5) * 0.35, 43.2);
        rig.group.rotation.y = Math.atan2(sim.x - -5.4, sim.z - 43.2);
        if (rig.spinPart) rig.spinPart.rotation.z = sim.elapsed * 16.0;
      } else if (id === "knuckles") {
        rig.group.position.set(5.4, Math.abs(Math.sin(sim.elapsed * 3.8)) * 0.16, 43.2);
        rig.group.rotation.y = Math.atan2(sim.x - 5.4, sim.z - 43.2);
        if (rig.armPart) rig.armPart.rotation.x = Math.sin(sim.elapsed * 5.0) * 0.35;
      } else {
        // Amy Rose cheering & waving her Piko Piko Hammer!
        rig.group.position.set(0, Math.abs(Math.sin(sim.elapsed * 4.4)) * 0.2, 44.0);
        rig.group.rotation.y = Math.atan2(sim.x, sim.z - 44.0);
        if (rig.armPart) rig.armPart.rotation.z = -0.25 + Math.sin(sim.elapsed * 6.0) * 0.45;
      }

      rig.shadow.position.set(rig.group.position.x, 0.05, rig.group.position.z);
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
        mesh.add(p1, p2, p3);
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
        // Hilarious knockback bounce + 360-degree dizzy snowball tumble!
        const t = mob.hitTimer / 1.15;
        const bounceY = Math.sin(t * Math.PI) * 1.35;
        rig.group.position.set(mob.x, bounceY, mob.z);
        rig.group.rotation.y = mob.yaw + (1 - t) * Math.PI * 4;
        rig.bodyPivot.rotation.z = Math.sin(t * Math.PI) * 0.65;
        rig.leftArm.rotation.x = -2.2;
        rig.rightArm.rotation.x = -2.2;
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
      "snow_golem",
      "santa",
      "grinch"
    ];

    for (const [id, rig] of this.sculptedCharacters) {
      const { group, shadow } = rig;
      let faceHero = true;

      if (finaleCircle) {
        // Grand Finale 3D Full-Cast Gathering around the 100%-lit Giant Plaza Tree!
        const idx = castOrder.indexOf(id);
        const angle = (idx / castOrder.length) * Math.PI * 2 + 0.15;
        const r = 7.4;
        group.position.set(
          Math.sin(angle) * r,
          Math.abs(Math.sin(sim.elapsed * 4.5 + idx)) * 0.34,
          Math.cos(angle) * r
        );
        group.rotation.z = 0;
        group.rotation.y = angle;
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

  private buildCompanions(): void {
    // 1. Sculpted 3D Active Hero Actor (John in Royal Blue / Luke in Festive Red)
    const whiteTrim = new THREE.MeshStandardMaterial({ color: 0xf8fbff, roughness: 0.8 });
    const bootMat = new THREE.MeshStandardMaterial({ color: 0x3b2618, roughness: 0.85 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xffd5b8, roughness: 0.6 });
    const packMat = new THREE.MeshStandardMaterial({ color: 0x8a5328, roughness: 0.78 });

    // Animated legs with snow boots
    const legGeo = new THREE.CylinderGeometry(0.11, 0.1, 0.56, 8);
    const bootGeo = new THREE.BoxGeometry(0.22, 0.18, 0.34);

    this.heroLeftLeg.position.set(-0.18, 0.62, 0);
    const lLegMesh = new THREE.Mesh(legGeo, pantsMat);
    lLegMesh.position.y = -0.26;
    lLegMesh.castShadow = true;
    const lBoot = new THREE.Mesh(bootGeo, bootMat);
    lBoot.position.set(0, -0.52, 0.05);
    this.heroLeftLeg.add(lLegMesh, lBoot);
    this.activeHeroGroup.add(this.heroLeftLeg);

    this.heroRightLeg.position.set(0.18, 0.62, 0);
    const rLegMesh = new THREE.Mesh(legGeo, pantsMat);
    rLegMesh.position.y = -0.26;
    rLegMesh.castShadow = true;
    const rBoot = new THREE.Mesh(bootGeo, bootMat);
    rBoot.position.set(0, -0.52, 0.05);
    this.heroRightLeg.add(rLegMesh, rBoot);
    this.activeHeroGroup.add(this.heroRightLeg);

    // Parka torso + fluffy white trim + cozy backpack (looks awesome from behind!)
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.44, 0.86, 12), this.heroCoatMat);
    torso.position.y = 1.02;
    torso.castShadow = true;
    this.activeHeroGroup.add(torso);

    const hem = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.075, 8, 16), whiteTrim);
    hem.rotation.x = Math.PI / 2;
    hem.position.y = 0.62;
    this.activeHeroGroup.add(hem);

    const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.54, 0.24), packMat);
    backpack.position.set(0, 1.06, -0.36);
    backpack.castShadow = true;
    this.activeHeroGroup.add(backpack);

    const packBuckle = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.1, 0.06),
      new THREE.MeshStandardMaterial({ color: 0xffd76a, metalness: 0.5, roughness: 0.3 })
    );
    packBuckle.position.set(0, 1.12, -0.49);
    this.activeHeroGroup.add(packBuckle);

    // Warm scarf + trailing tail on back
    const scarfRing = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.09, 8, 16), this.heroScarfMat);
    scarfRing.rotation.x = Math.PI / 2;
    scarfRing.position.y = 1.44;
    this.activeHeroGroup.add(scarfRing);

    const scarfTail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.44, 0.08), this.heroScarfMat);
    scarfTail.position.set(0.14, 1.24, -0.48);
    scarfTail.rotation.z = -0.18;
    this.activeHeroGroup.add(scarfTail);

    // Head + knit winter beanie + fluffy pom-pom
    const heroHead = new THREE.Mesh(new THREE.SphereGeometry(0.29, 14, 12), skinMat);
    heroHead.position.y = 1.72;
    heroHead.castShadow = true;
    this.activeHeroGroup.add(heroHead);

    const beanieBrim = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.075, 8, 16), whiteTrim);
    beanieBrim.rotation.x = Math.PI / 2;
    beanieBrim.position.y = 1.88;
    this.activeHeroGroup.add(beanieBrim);

    const beanieTop = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.46, 12), this.heroCoatMat);
    beanieTop.position.set(0, 2.12, -0.04);
    beanieTop.rotation.x = -0.14;
    beanieTop.castShadow = true;
    this.activeHeroGroup.add(beanieTop);

    const heroPom = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), whiteTrim);
    heroPom.position.set(0, 2.36, -0.09);
    this.activeHeroGroup.add(heroPom);

    // Left arm & mitten
    const armGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.56, 8);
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
    const goldEdge = new THREE.MeshStandardMaterial({
      color: 0xffd76a,
      metalness: 0.65,
      roughness: 0.25
    });

    // Long wooden shovel shaft angling forward
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 1.12, 8), shaftMat);
    shaft.rotation.x = Math.PI / 2 - 0.32;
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
    this.johnShovelTool.position.set(0.06, -0.42, 0.12);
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
    this.activeHeroGroup.add(this.createContactShadow(0.75));
    this.scene.add(this.activeHeroGroup);

    // 2. Sculpted 3D Plush Saber-Toothed Cat Companion!
    const saberRig = createSculptedSaber(this.glowTex, this.shadowTex);
    this.saberRig = saberRig;
    this.saberGroup.add(saberRig.group);
    this.scene.add(this.saberGroup);

    // 3. Inactive Brother Companion (matching sculpted style!)
    const coat = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.42, 0.92, 10), this.brotherCoatMat);
    coat.position.y = 0.68;
    coat.castShadow = true;
    this.brotherGroup.add(coat);

    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.09, 8, 14), this.brotherScarfMat);
    scarf.rotation.x = Math.PI / 2;
    scarf.position.y = 1.16;
    this.brotherGroup.add(scarf);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), skinMat);
    head.position.y = 1.46;
    this.brotherGroup.add(head);

    const hat = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.42, 10), this.brotherCoatMat);
    hat.position.y = 1.82;
    this.brotherGroup.add(hat);

    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), whiteTrim);
    pom.position.y = 2.04;
    this.brotherGroup.add(pom);
    this.brotherGroup.add(this.createContactShadow(0.65));

    this.scene.add(this.brotherGroup);
  }

  private buildFallingSnow(): void {
    const count = 420;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = ((i * 73) % 150) - 75;
      positions[i * 3 + 1] = ((i * 29) % 30) + 1;
      positions[i * 3 + 2] = ((i * 107) % 190) - 125;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const flakeTex = createSnowflakeParticleTexture();
    this.snowParticles = new THREE.Points(
      geo,
      new THREE.PointsMaterial({
        color: 0xffffff,
        map: flakeTex,
        size: 0.55,
        transparent: true,
        opacity: 0.88,
        depthWrite: false
      })
    );
    this.scene.add(this.snowParticles);
  }

  private spawnVfx(ev: VfxEvent): void {
    if (
      ev.kind === "shockwave" ||
      ev.kind === "combo_beam" ||
      ev.kind === "heart_bloom" ||
      ev.kind === "snow_dig"
    ) {
      const ring = new THREE.Mesh(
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

    const count = ev.kind === "heart_bloom" ? 28 : ev.kind === "combo_beam" ? 22 : 12;
    const mat = new THREE.MeshBasicMaterial({ color: ev.color });
    const geo = new THREE.OctahedronGeometry(ev.kind === "combo_beam" ? 0.24 : 0.16, 0);
    for (let i = 0; i < count; i += 1) {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(ev.x, ev.y, ev.z);
      const angle = (i / count) * Math.PI * 2;
      const spd = 3.2 + (i % 4) * 1.6;
      this.scene.add(mesh);
      this.burstParticles.push({
        mesh,
        vx: Math.cos(angle) * spd,
        vy: 2.5 + (i % 3) * 1.9,
        vz: Math.sin(angle) * spd,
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
        continue;
      }
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.vy -= 7.5 * dt;
      p.mesh.rotation.y += dt * 6;
      p.mesh.scale.setScalar(Math.max(0.05, 1 - p.life / p.maxLife));
      aliveP.push(p);
    }
    this.burstParticles = aliveP;

    const aliveR: ShockwaveRing[] = [];
    for (const r of this.shockwaves) {
      r.life += dt;
      if (r.life >= r.maxLife) {
        this.scene.remove(r.mesh);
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
      case "bell":
        color = 0xffd24c;
        emissive = 0xb87f00;
        geo = new THREE.ConeGeometry(0.72, 1.2, 12);
        break;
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
    if (t.kind === "bell") {
      const clapper = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 8, 8),
        new THREE.MeshStandardMaterial({ color: 0xffef99, metalness: 0.5 })
      );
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

      const show = t.visible && !(t.kind === "grinch_cloud" && t.activated);
      entry.group.visible = show;
      if (!show) continue;

      entry.group.position.set(t.x, t.y, t.z);

      const isLocked = sim.aimTargetId === t.id;
      const swing = t.pulseTimer > 0 ? Math.sin(sim.elapsed * 18) * 0.25 * Math.min(1, t.pulseTimer) : 0;
      entry.group.rotation.z = swing;
      if (t.kind !== "peace_table" && t.kind !== "snow_mound") {
        entry.group.rotation.y = sim.elapsed * (t.activated ? 2.6 : 0.85);
      }

      if (t.kind === "bell" && sim.questAStage === "ring_bells" && t.orderIndex === sim.bellNextOrder) {
        entry.glowMat.color.setHex(0xfff08a);
        entry.glowMat.emissive.setHex(0xffb700);
        entry.glowMat.emissiveIntensity = 1.35 + Math.sin(sim.elapsed * 7) * 0.35;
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

      entry.group.scale.setScalar(isLocked ? 1.18 : t.activated ? 1.08 : 1.0);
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

  private animateSnowAndChimney(elapsed: number): void {
    if (this.snowParticles) {
      const attr = this.snowParticles.geometry.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < attr.count; i += 1) {
        let y = attr.getY(i) - 0.045;
        if (y < 0.4) y = 28;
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

  private animateAurora(elapsed: number): void {
    if (!this.auroraMesh) return;
    const pos = this.auroraMesh.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i += 1) {
      const x = pos.getX(i);
      const wave = Math.sin(x * 0.06 + elapsed * 0.7) * 4.5 + Math.cos(x * 0.11 - elapsed * 0.45) * 2.2;
      pos.setZ(i, (this.auroraBaseZ[i] ?? 0) + wave);
    }
    pos.needsUpdate = true;
    const mat = this.auroraMesh.material as THREE.MeshBasicMaterial;
    mat.opacity = 0.18 + Math.sin(elapsed * 0.9) * 0.07;
  }

  private updateFootprints(sim: ChristmasFpsSimulation, dt: number): void {
    if (sim.phase === "explore" || sim.phase === "grinch_showdown") {
      const moved = Math.hypot(sim.x - this.lastFootX, sim.z - this.lastFootZ);
      if (moved >= 1.35) {
        this.lastFootX = sim.x;
        this.lastFootZ = sim.z;
        this.footLeftToggle = !this.footLeftToggle;
        const rightX = Math.cos(sim.yaw);
        const rightZ = Math.sin(sim.yaw);
        const side = this.footLeftToggle ? -0.22 : 0.22;
        const mesh = new THREE.Mesh(
          new THREE.PlaneGeometry(0.28, 0.48),
          new THREE.MeshBasicMaterial({
            color: 0x9bb8db,
            transparent: true,
            opacity: 0.52,
            depthWrite: false
          })
        );
        mesh.rotation.x = -Math.PI / 2;
        mesh.rotation.z = -sim.yaw;
        mesh.position.set(sim.x + rightX * side, 0.14, sim.z + rightZ * side);
        this.scene.add(mesh);
        this.footprints.push({ mesh, life: 0, maxLife: 11 });
        if (this.footprints.length > 28) {
          const old = this.footprints.shift();
          if (old) this.scene.remove(old.mesh);
        }
      }
    }

    const alive: FootprintDecal[] = [];
    for (const fp of this.footprints) {
      fp.life += dt;
      if (fp.life >= fp.maxLife) {
        this.scene.remove(fp.mesh);
        continue;
      }
      (fp.mesh.material as THREE.MeshBasicMaterial).opacity = 0.52 * (1 - fp.life / fp.maxLife);
      alive.push(fp);
    }
    this.footprints = alive;
  }
}
