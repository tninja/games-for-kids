import * as THREE from "three";
import { HEIGHT, WIDTH, hero, type ArtId } from "../../pokemon_fight/ts/data";
import { MOONLIGHT_RADIUS } from "../../pokemon_fight/ts/woodland";
import type { SpecialCast } from "../../pokemon_fight/ts/specials";
import type { FpsArtwork } from "./artwork";
import type { FpsArenaGame, Shot } from "./game";
import {
  createArenaFloorTexture,
  createCardBackTexture,
  createGlowSpriteTexture,
  createShadowDiscTexture,
  createSkyDomeTexture,
  createStoneBlockTexture
} from "./textures3d";

export const WORLD_SCALE = 0.05;
export const EYE_HEIGHT = 1.68;

export function toWorldX(x: number): number {
  return (x - WIDTH / 2) * WORLD_SCALE;
}

export function toWorldZ(y: number): number {
  return (y - HEIGHT / 2) * WORLD_SCALE;
}

export interface Scene3DStats {
  webglAvailable: boolean;
  enemyBillboards: number;
  shotMeshes: number;
  hazardMeshes: number;
  crystalMeshes: number;
  specialMeshes: number;
  shockwaveMeshes: number;
  activeLights: number;
  hasSkyDome: boolean;
  cameraX: number;
  cameraY: number;
  cameraZ: number;
}

interface EnemyVisual {
  group: THREE.Group;
  card: THREE.Mesh;
  hpFill: THREE.Mesh;
  hpBg: THREE.Mesh;
  aura: THREE.Mesh;
  outerRing?: THREE.Mesh;
  shield?: THREE.Mesh;
  chargeLine?: THREE.Mesh;
  artKey: string;
  baseW: number;
  baseH: number;
  lastX: number;
  lastZ: number;
  accent: string;
}

interface ShotVisual {
  group: THREE.Group;
  core: THREE.Object3D;
  kind: string;
  color: string;
  trailTimer: number;
}

interface HazardVisual {
  group: THREE.Group;
  fill?: THREE.Mesh;
  ring?: THREE.Mesh;
  pillar?: THREE.Mesh;
  kind: "circle" | "line";
}

interface FlameVisual {
  group: THREE.Group;
  tongues: THREE.Mesh[];
}

interface BurstParticle {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  gravity: number;
  spin: number;
  life: number;
  duration: number;
  startScale: number;
}

interface ShockwaveRing {
  mesh: THREE.Mesh;
  life: number;
  duration: number;
  maxRadius: number;
}

interface FlashLight {
  x: number;
  y: number;
  z: number;
  color: number;
  intensity: number;
  life: number;
  duration: number;
}

const ART_NAMES: Record<ArtId, string> = {
  steelix: "Steelix",
  duskull: "Duskull",
  greninja: "Greninja",
  darmanitan: "Darmanitan",
  salamence: "Salamence",
  espathra: "Espathra",
  metagross: "Metagross",
  araquanid: "Araquanid",
  machamp: "Machamp",
  machoke: "Machoke",
  spewpa: "Spewpa",
  appletun: "Appletun"
};

export class FpsRenderer3D {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(72, 16 / 10, 0.12, 220);
  readonly webglAvailable: boolean;
  readonly reducedMotion: boolean;

  private renderer: THREE.WebGLRenderer | null = null;
  private stageGroup = new THREE.Group();
  private dynamicGroup = new THREE.Group();
  private stageSignature = "";

  private glowTex: THREE.CanvasTexture | null = null;
  private shadowTex: THREE.CanvasTexture | null = null;
  private skyDome: THREE.Mesh | null = null;
  private ambientMotes: THREE.Points | null = null;
  private ambientMoteSpeeds: Float32Array = new Float32Array(0);
  private clouds: THREE.Group[] = [];

  private cardTextures = new Map<string, THREE.CanvasTexture>();
  private cardBackTextures = new Map<string, THREE.CanvasTexture>();
  private enemyMap = new Map<number, EnemyVisual>();
  private buddyVisual: EnemyVisual | null = null;
  private shotMap = new Map<number, ShotVisual>();
  private pickupMap = new Map<number, THREE.Group>();
  private goalMap = new Map<number, THREE.Group>();
  private crystalMap = new Map<number, THREE.Group>();
  private lanternMap = new Map<number, { post: THREE.Group; dome: THREE.Mesh; orb: THREE.Mesh }>();
  private fireflyMap = new Map<number, THREE.Group>();
  private flameMap = new Map<number, FlameVisual>();
  private comboMap = new Map<number, THREE.Group>();
  private specialMap = new Map<SpecialCast, THREE.Group>();
  private hazardList: HazardVisual[] = [];
  private particles: BurstParticle[] = [];
  private shockwaves: ShockwaveRing[] = [];
  private evoStarMeshes: THREE.Mesh[] = [];

  // Dynamic pooled point lights for glowing projectiles, explosions, specials, and lanterns
  private pointLights: THREE.PointLight[] = [];
  private flashLights: FlashLight[] = [];
  private bossSeen = false;
  private bossEntranceBeam: THREE.Mesh | null = null;
  private bossEntranceTime = 0;
  private cameraPunch = 0;
  private lastShotsFired = 0;
  private currentFov = 72;

  // Shared lightweight geometries
  private readonly unitPlane = new THREE.PlaneGeometry(1, 1);
  private readonly sphereGeo = new THREE.SphereGeometry(0.42, 14, 12);
  private readonly ringGeo = new THREE.TorusGeometry(0.58, 0.11, 8, 22);
  private readonly starGeo = new THREE.OctahedronGeometry(0.46, 0);
  private readonly shardGeo = new THREE.OctahedronGeometry(0.18, 0);
  private readonly flameConeGeo = new THREE.ConeGeometry(0.32, 1.35, 6);
  private readonly shockTorusGeo = new THREE.TorusGeometry(1, 0.08, 8, 32);

  private ambientLight = new THREE.HemisphereLight(0xd9f2ff, 0x2a4536, 1.0);
  private sunLight = new THREE.DirectionalLight(0xfff4d9, 1.25);

  constructor(
    readonly canvas: HTMLCanvasElement | null,
    readonly art: FpsArtwork,
    headless = false
  ) {
    this.reducedMotion = typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;

    this.glowTex = createGlowSpriteTexture();
    this.shadowTex = createShadowDiscTexture();

    this.scene.add(this.ambientLight);
    this.sunLight.position.set(18, 32, 14);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 4;
    this.sunLight.shadow.camera.far = 90;
    const d = 32;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0012;
    this.scene.add(this.sunLight);

    // 4 pooled dynamic point lights for zero runtime light allocation
    for (let i = 0; i < 4; i++) {
      const light = new THREE.PointLight(0xffffff, 0, 18, 1.6);
      light.visible = false;
      this.scene.add(light);
      this.pointLights.push(light);
    }

    this.scene.add(this.stageGroup);
    this.scene.add(this.dynamicGroup);

    let ok = false;
    if (!headless && canvas && typeof WebGLRenderingContext !== "undefined") {
      try {
        this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.08;
        ok = true;
      } catch {
        this.renderer = null;
        ok = false;
      }
    }
    this.webglAvailable = ok;
    this.resize();
  }

  resize(): void {
    if (!this.canvas) return;
    const width = Math.max(1, this.canvas.clientWidth || this.canvas.width || 960);
    const height = Math.max(1, this.canvas.clientHeight || this.canvas.height || 600);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    if (this.renderer) {
      this.renderer.setSize(width, height, false);
    }
  }

  refreshCardTextures(): void {
    for (const tex of this.cardTextures.values()) tex.dispose();
    this.cardTextures.clear();
    for (const vis of this.enemyMap.values()) vis.artKey = "";
    if (this.buddyVisual) this.buddyVisual.artKey = "";
  }

  private getCardTexture(id: ArtId, role: "hero" | "buddy" | "enemy" | "boss" | "goal", accent: string): THREE.CanvasTexture | null {
    if (typeof document === "undefined") return null;
    const key = `${id}:${role}:${accent}`;
    const existing = this.cardTextures.get(key);
    if (existing) return existing;
    const canvas = this.art.buildCardTextureCanvas(id, role, ART_NAMES[id] ?? id, accent);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    this.cardTextures.set(key, tex);
    return tex;
  }

  private getCardBackTexture(accent: string): THREE.CanvasTexture | null {
    if (typeof document === "undefined") return null;
    const existing = this.cardBackTextures.get(accent);
    if (existing) return existing;
    const tex = createCardBackTexture(accent);
    if (tex) this.cardBackTextures.set(accent, tex);
    return tex;
  }

  private makeGlowSprite(color: string | number, scale: number, opacity = 0.85): THREE.Sprite {
    const mat = new THREE.SpriteMaterial({
      color: new THREE.Color(color),
      ...(this.glowTex ? { map: this.glowTex } : {}),
      transparent: true,
      opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(scale, scale, 1);
    return sprite;
  }

  private clearGroup(group: THREE.Group): void {
    while (group.children.length > 0) {
      group.remove(group.children[0]);
    }
  }

  private resetDynamicVisuals(): void {
    this.clearGroup(this.dynamicGroup);
    this.enemyMap.clear();
    this.buddyVisual = null;
    this.shotMap.clear();
    this.pickupMap.clear();
    this.goalMap.clear();
    this.crystalMap.clear();
    this.lanternMap.clear();
    this.fireflyMap.clear();
    this.flameMap.clear();
    this.comboMap.clear();
    this.specialMap.clear();
    this.hazardList = [];
    this.particles = [];
    this.shockwaves = [];
    this.evoStarMeshes = [];
    this.flashLights = [];
    this.bossSeen = false;
    this.bossEntranceBeam = null;
    this.bossEntranceTime = 0;
    this.cameraPunch = 0;
    this.lastShotsFired = 0;
  }

  // World-space origin of the player's right-hand Pokemon card muzzle.
  private muzzleWorldPos(game: FpsArenaGame): { x: number; y: number; z: number; fx: number; fz: number } {
    const fx = Math.cos(game.yaw);
    const fz = Math.sin(game.yaw);
    const rx = -fz;
    const rz = fx;
    return {
      x: this.camera.position.x + fx * 1.15 + rx * 0.54,
      y: this.camera.position.y - 0.34,
      z: this.camera.position.z + fz * 1.15 + rz * 0.54,
      fx,
      fz
    };
  }

  private spawnMuzzleEffect(game: FpsArenaGame): void {
    const m = this.muzzleWorldPos(game);
    const color = hero(game.options.character).color;
    this.addFlashLight(m.x, m.y, m.z, color, 5.2, 0.16);
    if (this.reducedMotion) return;

    // Expanding 3D muzzle energy ring facing forward along player's aim
    const mesh = new THREE.Mesh(
      this.shockTorusGeo,
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(color),
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    mesh.position.set(m.x, m.y, m.z);
    mesh.lookAt(m.x + m.fx * 4, m.y, m.z + m.fz * 4);
    mesh.scale.setScalar(0.14);
    this.dynamicGroup.add(mesh);
    this.shockwaves.push({ mesh, life: 0.18, duration: 0.18, maxRadius: 0.95 });

    // Forward-spraying elemental muzzle sparks
    const col = new THREE.Color(color);
    for (let i = 0; i < 5; i++) {
      if (this.particles.length >= 160) break;
      const pMesh = new THREE.Mesh(
        this.shardGeo,
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      pMesh.position.set(m.x, m.y, m.z);
      const spread = (Math.random() - 0.5) * 2.6;
      const spd = 7 + Math.random() * 5;
      this.dynamicGroup.add(pMesh);
      this.particles.push({
        mesh: pMesh,
        vx: m.fx * spd - m.fz * spread,
        vy: (Math.random() - 0.35) * 2.2,
        vz: m.fz * spd + m.fx * spread,
        gravity: 2.5,
        spin: 12,
        life: 0.18,
        duration: 0.18,
        startScale: 0.42
      });
    }
  }

  private buildStage(game: FpsArenaGame): void {
    this.clearGroup(this.stageGroup);
    this.clouds = [];
    this.skyDome = null;
    this.ambientMotes = null;

    const st = game.level;
    const theme = st.theme;

    // 1. Procedural Sky Dome with sun/moon/stars/sunset gradient
    const skyTex = createSkyDomeTexture(theme);
    const skyMat = new THREE.MeshBasicMaterial({
      color: skyTex ? 0xffffff : new THREE.Color(theme === "woods" ? 0x151e34 : theme === "quarry" ? 0x5c423a : 0x6ec3e8),
      ...(skyTex ? { map: skyTex } : {}),
      side: THREE.BackSide,
      fog: false,
      depthWrite: false
    });
    this.skyDome = new THREE.Mesh(new THREE.SphereGeometry(125, 28, 18), skyMat);
    this.stageGroup.add(this.skyDome);

    const fogHex = theme === "woods" ? 0x16223d : theme === "quarry" ? 0x6e5144 : 0x9cdcf0;
    this.scene.background = new THREE.Color(fogHex);
    this.scene.fog = new THREE.FogExp2(fogHex, theme === "woods" ? 0.015 : theme === "quarry" ? 0.012 : 0.0085);

    if (theme === "woods") {
      this.ambientLight.color.setHex(0x88a8ff);
      this.ambientLight.groundColor.setHex(0x18233a);
      this.ambientLight.intensity = 0.95;
      this.sunLight.color.setHex(0xcbe2ff);
      this.sunLight.intensity = 1.05;
      this.sunLight.position.set(-16, 26, -18);
    } else if (theme === "quarry") {
      this.ambientLight.color.setHex(0xffd7a8);
      this.ambientLight.groundColor.setHex(0x47382e);
      this.ambientLight.intensity = 1.05;
      this.sunLight.color.setHex(0xffc178);
      this.sunLight.intensity = 1.4;
      this.sunLight.position.set(22, 22, -16);
    } else {
      this.ambientLight.color.setHex(0xe8f9ff);
      this.ambientLight.groundColor.setHex(0x366544);
      this.ambientLight.intensity = 1.05;
      this.sunLight.color.setHex(0xfff4cf);
      this.sunLight.intensity = 1.35;
      this.sunLight.position.set(18, 32, 12);
    }

    // 2. Painterly Arena Floor + Outer Terrain
    const arenaW = WIDTH * WORLD_SCALE;
    const arenaH = HEIGHT * WORLD_SCALE;
    const floorTex = createArenaFloorTexture(st);
    const floorMat = new THREE.MeshStandardMaterial({
      color: floorTex ? 0xffffff : new THREE.Color(st.colors.ground),
      ...(floorTex ? { map: floorTex } : {}),
      roughness: 0.88,
      metalness: 0.06
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(arenaW, arenaH), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.stageGroup.add(floor);

    const outer = new THREE.Mesh(
      new THREE.PlaneGeometry(240, 240),
      new THREE.MeshStandardMaterial({ color: new THREE.Color(st.colors.edge), roughness: 0.96 })
    );
    outer.rotation.x = -Math.PI / 2;
    outer.position.y = -0.06;
    outer.receiveShadow = true;
    this.stageGroup.add(outer);

    // 3. Textured Carved Stone Perimeter & Corner Lantern Pillars
    const stoneTex = createStoneBlockTexture(st);
    const stoneMat = new THREE.MeshStandardMaterial({
      color: stoneTex ? 0xffffff : new THREE.Color(st.colors.stone),
      ...(stoneTex ? { map: stoneTex } : {}),
      roughness: 0.78,
      metalness: 0.08
    });
    const trimMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(st.colors.leaf), roughness: 0.72, metalness: 0.1 });
    const accentGlowMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(st.colors.accent),
      emissive: new THREE.Color(st.colors.accent),
      emissiveIntensity: 0.9,
      roughness: 0.25
    });

    const wallH = 1.35;
    const wallThick = 0.75;
    const wallEdges: [number, number, number, number][] = [
      [0, -arenaH / 2 - wallThick / 2, arenaW + wallThick * 2, wallThick],
      [0, arenaH / 2 + wallThick / 2, arenaW + wallThick * 2, wallThick],
      [-arenaW / 2 - wallThick / 2, 0, wallThick, arenaH],
      [arenaW / 2 + wallThick / 2, 0, wallThick, arenaH]
    ];
    for (const [wx, wz, ww, wd] of wallEdges) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(ww, wallH, wd), stoneMat);
      wall.position.set(wx, wallH / 2, wz);
      wall.castShadow = true;
      wall.receiveShadow = true;
      this.stageGroup.add(wall);

      const cap = new THREE.Mesh(new THREE.BoxGeometry(ww + 0.14, 0.18, wd + 0.14), trimMat);
      cap.position.set(wx, wallH + 0.09, wz);
      this.stageGroup.add(cap);
    }

    // Stadium beacon pillars around perimeter (4 corners + 4 midpoints)
    const pillarSpots: [number, number][] = [
      [-arenaW / 2 - 0.5, -arenaH / 2 - 0.5],
      [arenaW / 2 + 0.5, -arenaH / 2 - 0.5],
      [-arenaW / 2 - 0.5, arenaH / 2 + 0.5],
      [arenaW / 2 + 0.5, arenaH / 2 + 0.5],
      [0, -arenaH / 2 - 0.5],
      [0, arenaH / 2 + 0.5],
      [-arenaW / 2 - 0.5, 0],
      [arenaW / 2 + 0.5, 0]
    ];
    for (const [px, pz] of pillarSpots) {
      const post = new THREE.Group();
      const col = new THREE.Mesh(new THREE.BoxGeometry(1.15, 3.2, 1.15), stoneMat);
      col.position.y = 1.6;
      col.castShadow = true;
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), accentGlowMat);
      orb.position.y = 3.75;
      const halo = this.makeGlowSprite(st.colors.accent, 2.6, 0.72);
      halo.position.y = 3.75;
      post.add(col, orb, halo);
      post.position.set(px, 0, pz);
      this.stageGroup.add(post);
    }

    // 4. Sculpted Multi-Tiered Stone Cover Shelters
    const staticCover = game.phase === "practice" ? game.obstacles : st.cover;
    for (const rect of staticCover) {
      const w = rect.w * WORLD_SCALE;
      const d = rect.h * WORLD_SCALE;
      const h = 2.35;
      const cx = toWorldX(rect.x + rect.w / 2);
      const cz = toWorldZ(rect.y + rect.h / 2);

      const shelter = new THREE.Group();
      // Wide stone plinth base
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(w + 0.24, 0.32, d + 0.24), trimMat);
      plinth.position.y = 0.16;
      plinth.receiveShadow = true;
      // Main carved stone wall
      const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), stoneMat);
      body.position.y = h / 2 + 0.15;
      body.castShadow = true;
      body.receiveShadow = true;
      // Glowing carved rune band
      const rune = new THREE.Mesh(new THREE.BoxGeometry(w + 0.05, 0.14, d + 0.05), accentGlowMat);
      rune.position.y = h * 0.55;
      // Cornice cap
      const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.22, 0.26, d + 0.22), trimMat);
      cap.position.y = h + 0.28;
      cap.castShadow = true;

      shelter.add(plinth, body, rune, cap);
      shelter.position.set(cx, 0, cz);
      this.stageGroup.add(shelter);
    }

    // 5. Lush Layered Stage Backdrop Props + Drifting 3D Clouds
    const propCount = 34;
    const trunkMat = new THREE.MeshStandardMaterial({ color: theme === "woods" ? 0x3b2c2d : 0x69482e, roughness: 0.92 });
    const foliageA = new THREE.MeshStandardMaterial({ color: new THREE.Color(st.colors.leaf), roughness: 0.85 });
    const foliageB = new THREE.MeshStandardMaterial({ color: new THREE.Color(st.colors.ground), roughness: 0.85 });
    const rockMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(st.colors.stone), roughness: 0.85 });

    for (let i = 0; i < propCount; i++) {
      const t = (i / propCount) * Math.PI * 2;
      const ringOffset = (i % 3) * 3.8;
      const px = Math.cos(t) * (arenaW / 2 + 4.8 + ringOffset);
      const pz = Math.sin(t) * (arenaH / 2 + 4.6 + ringOffset);

      if (theme === "quarry") {
        const crag = new THREE.Group();
        const spireH = 4.6 + (i % 4) * 2.2;
        const mainSpire = new THREE.Mesh(new THREE.ConeGeometry(2.1 + (i % 2) * 0.6, spireH, 6), rockMat);
        mainSpire.position.y = spireH / 2;
        mainSpire.castShadow = true;
        crag.add(mainSpire);
        const sideSpire = new THREE.Mesh(new THREE.ConeGeometry(1.3, spireH * 0.58, 5), rockMat);
        sideSpire.position.set(1.2, spireH * 0.29, 0.7);
        sideSpire.rotation.z = -0.22;
        crag.add(sideSpire);
        if (i % 2 === 0) {
          const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), accentGlowMat);
          gem.position.set(-0.9, 1.5, 1.1);
          gem.rotation.set(0.3, i, 0.2);
          crag.add(gem);
        }
        crag.position.set(px, 0, pz);
        this.stageGroup.add(crag);
      } else if (theme === "woods") {
        // Multi-tiered tall pine tree
        const pine = new THREE.Group();
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.44, 2.8, 7), trunkMat);
        trunk.position.y = 1.4;
        pine.add(trunk);
        for (let tier = 0; tier < 3; tier++) {
          const r = 2.2 - tier * 0.48;
          const h = 2.9 - tier * 0.35;
          const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 8), tier % 2 ? foliageB : foliageA);
          cone.position.y = 2.6 + tier * 1.65;
          cone.castShadow = true;
          pine.add(cone);
        }
        pine.position.set(px, 0, pz);
        this.stageGroup.add(pine);
      } else {
        // Multi-cluster sunlit meadow tree
        const tree = new THREE.Group();
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.48, 2.5, 7), trunkMat);
        trunk.position.y = 1.25;
        trunk.castShadow = true;
        tree.add(trunk);
        const puffs: [number, number, number, number][] = [
          [0, 3.6, 0, 1.85],
          [-1.1, 3.1, 0.6, 1.25],
          [1.05, 3.2, -0.5, 1.3],
          [0.1, 4.7, 0.2, 1.15]
        ];
        for (let p = 0; p < puffs.length; p++) {
          const [cx, cy, cz, cr] = puffs[p];
          const canopy = new THREE.Mesh(new THREE.DodecahedronGeometry(cr, 1), p % 2 ? foliageB : foliageA);
          canopy.position.set(cx, cy, cz);
          canopy.castShadow = true;
          tree.add(canopy);
        }
        tree.position.set(px, 0, pz);
        this.stageGroup.add(tree);
      }
    }

    // Floating 3D stylized cloud clusters for Meadow Camp
    if (theme === "meadow") {
      const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.78 });
      for (let i = 0; i < 8; i++) {
        const cloud = new THREE.Group();
        for (let k = 0; k < 3; k++) {
          const puff = new THREE.Mesh(new THREE.SphereGeometry(2.2 - k * 0.35, 10, 8), cloudMat);
          puff.position.set((k - 1) * 1.9, k === 1 ? 0.5 : 0, (k % 2) * 0.5);
          puff.scale.set(1.4, 0.62, 0.9);
          cloud.add(puff);
        }
        const angle = (i / 8) * Math.PI * 2;
        cloud.position.set(Math.cos(angle) * 42, 19 + (i % 3) * 3.5, Math.sin(angle) * 36);
        this.stageGroup.add(cloud);
        this.clouds.push(cloud);
      }
    }

    // 6. Floating Atmospheric Motes (pollen / firefly dust / quarry crystal sparkles)
    const moteCount = 72;
    const positions = new Float32Array(moteCount * 3);
    this.ambientMoteSpeeds = new Float32Array(moteCount);
    for (let i = 0; i < moteCount; i++) {
      positions[i * 3] = (((i * 37) % 100) / 100 - 0.5) * (arenaW + 10);
      positions[i * 3 + 1] = 0.8 + ((i * 29) % 100) / 100 * 7.5;
      positions[i * 3 + 2] = (((i * 53) % 100) / 100 - 0.5) * (arenaH + 10);
      this.ambientMoteSpeeds[i] = 0.4 + (i % 5) * 0.22;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const moteColor = theme === "woods" ? 0xb5f0ff : theme === "quarry" ? 0xffe49a : 0xfff8c9;
    const moteMat = new THREE.PointsMaterial({
      color: moteColor,
      size: theme === "woods" ? 0.52 : 0.38,
      ...(this.glowTex ? { map: this.glowTex } : {}),
      transparent: true,
      opacity: theme === "woods" ? 0.85 : 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.ambientMotes = new THREE.Points(moteGeo, moteMat);
    this.stageGroup.add(this.ambientMotes);
  }

  // Real 3D metallic card standee with thickness, Pokeball back, contact shadow, and HP bar
  private createCardStandee(isBoss: boolean, isBuddy: boolean, accent: string): EnemyVisual {
    const group = new THREE.Group();
    const cardW = isBoss ? 2.65 : isBuddy ? 1.48 : 1.54;
    const cardH = isBoss ? 3.45 : isBuddy ? 1.96 : 2.02;
    const thickness = isBoss ? 0.18 : 0.12;

    const edgeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(isBoss ? "#ffd56a" : isBuddy ? "#7ff2c2" : accent),
      metalness: 0.72,
      roughness: 0.25,
      emissive: new THREE.Color(isBoss ? "#a86a18" : "#112233"),
      emissiveIntensity: 0.35
    });
    const backTex = this.getCardBackTexture(isBoss ? "#ffd56a" : isBuddy ? "#7ff2c2" : accent);
    const backMat = new THREE.MeshStandardMaterial({
      color: backTex ? 0xffffff : 0x162d54,
      ...(backTex ? { map: backTex } : {}),
      roughness: 0.45,
      metalness: 0.2
    });
    const frontMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    // BoxGeometry material order: +X, -X, +Y, -Y, +Z (front), -Z (back)
    const card = new THREE.Mesh(
      new THREE.BoxGeometry(cardW, cardH, thickness),
      [edgeMat, edgeMat, edgeMat, edgeMat, frontMat, backMat]
    );
    card.position.y = cardH / 2 + 0.24;
    card.castShadow = true;
    group.add(card);

    // Ground contact shadow disc
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(cardW * 1.25, cardW * 1.25),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        ...(this.shadowTex ? { map: this.shadowTex } : { color: 0x000000 }),
        transparent: true,
        opacity: this.shadowTex ? 0.82 : 0.35,
        depthWrite: false
      })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.025;
    group.add(shadow);

    // Floating HP bar
    const barW = isBoss ? 2.55 : 1.42;
    const hpBg = new THREE.Mesh(
      new THREE.PlaneGeometry(barW, 0.2),
      new THREE.MeshBasicMaterial({ color: 0x0b1622, side: THREE.DoubleSide })
    );
    hpBg.position.y = cardH + 0.56;
    group.add(hpBg);

    const hpFill = new THREE.Mesh(
      new THREE.PlaneGeometry(barW - 0.08, 0.12),
      new THREE.MeshBasicMaterial({ color: isBuddy ? 0x7ff2c2 : isBoss ? 0xffd56a : 0xff6e6e, side: THREE.DoubleSide })
    );
    hpFill.position.set(0, cardH + 0.56, 0.015);
    group.add(hpFill);

    // Glowing ground elemental aura ring
    const aura = new THREE.Mesh(
      new THREE.RingGeometry(cardW * 0.46, cardW * 0.62, 28),
      new THREE.MeshBasicMaterial({
        color: isBuddy ? 0x7ff2c2 : isBoss ? 0xffd56a : 0xff8d7a,
        transparent: true,
        opacity: 0.5,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    aura.rotation.x = -Math.PI / 2;
    aura.position.y = 0.045;
    group.add(aura);

    // Boss gets an extra rotating outer arcane halo ring
    let outerRing: THREE.Mesh | undefined;
    if (isBoss) {
      outerRing = new THREE.Mesh(
        new THREE.RingGeometry(cardW * 0.72, cardW * 0.84, 6),
        new THREE.MeshBasicMaterial({ color: 0xff9b54, transparent: true, opacity: 0.62, side: THREE.DoubleSide, depthWrite: false })
      );
      outerRing.rotation.x = -Math.PI / 2;
      outerRing.position.y = 0.055;
      group.add(outerRing);
    }

    this.dynamicGroup.add(group);
    return { group, card, hpFill, hpBg, aura, outerRing, artKey: "", baseW: cardW, baseH: cardH, lastX: 0, lastZ: 0, accent };
  }

  private ensureCardFace(vis: EnemyVisual, artId: ArtId, role: "buddy" | "enemy" | "boss", accent: string): void {
    const key = `${artId}:${role}:${accent}`;
    if (vis.artKey === key) return;
    vis.artKey = key;
    const tex = this.getCardTexture(artId, role, accent);
    const mats = vis.card.material as THREE.Material[];
    const frontMat = mats[4] as THREE.MeshBasicMaterial;
    if (tex) {
      frontMat.map = tex;
      frontMat.color.setHex(0xffffff);
    } else {
      frontMat.color.set(accent);
    }
    frontMat.needsUpdate = true;
  }

  private addFlashLight(wx: number, wy: number, wz: number, color: string | number, intensity = 5, duration = 0.35): void {
    this.flashLights.push({
      x: wx, y: wy, z: wz,
      color: new THREE.Color(color).getHex(),
      intensity,
      life: duration,
      duration
    });
    if (this.flashLights.length > 8) this.flashLights.shift();
  }

  private spawnShockwave(wx: number, wz: number, color: string | number, maxRadius = 3.2, duration = 0.42, y = 0.14): void {
    if (this.reducedMotion || this.shockwaves.length >= 24) return;
    const mesh = new THREE.Mesh(
      this.shockTorusGeo,
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(color),
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    mesh.rotation.x = Math.PI / 2;
    mesh.position.set(wx, y, wz);
    mesh.scale.setScalar(0.25);
    this.dynamicGroup.add(mesh);
    this.shockwaves.push({ mesh, life: duration, duration, maxRadius });
  }

  private spawnBurst(wx: number, wy: number, wz: number, color: string | number, count = 8, speed = 4.5, gravity = 11): void {
    if (this.reducedMotion) return;
    const col = new THREE.Color(color);
    for (let i = 0; i < count; i++) {
      if (this.particles.length >= 160) break;
      const mat = new THREE.MeshBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const mesh = new THREE.Mesh(this.shardGeo, mat);
      mesh.position.set(wx, wy, wz);
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6;
      const spd = speed * (0.55 + Math.random() * 0.75);
      const startScale = 0.65 + Math.random() * 0.75;
      mesh.scale.setScalar(startScale);
      this.dynamicGroup.add(mesh);
      this.particles.push({
        mesh,
        vx: Math.cos(a) * spd,
        vy: 1.8 + Math.random() * speed * 0.75,
        vz: Math.sin(a) * spd,
        gravity,
        spin: 6 + Math.random() * 8,
        life: 0.48,
        duration: 0.48,
        startScale
      });
    }
  }

  private spawnTrailDot(wx: number, wy: number, wz: number, color: string | number, scale = 0.55): void {
    if (this.reducedMotion || this.particles.length >= 160) return;
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color),
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const mesh = new THREE.Mesh(this.shardGeo, mat);
    mesh.position.set(wx + (Math.random() - 0.5) * 0.12, wy + (Math.random() - 0.5) * 0.12, wz + (Math.random() - 0.5) * 0.12);
    mesh.scale.setScalar(scale);
    this.dynamicGroup.add(mesh);
    this.particles.push({
      mesh,
      vx: (Math.random() - 0.5) * 0.5,
      vy: 0.35 + Math.random() * 0.4,
      vz: (Math.random() - 0.5) * 0.5,
      gravity: 0.2,
      spin: 5,
      life: 0.22,
      duration: 0.22,
      startScale: scale
    });
  }

  private makeShotVisual(shot: Shot): ShotVisual {
    const group = new THREE.Group();
    const col = new THREE.Color(shot.color);
    let core: THREE.Object3D;

    if (shot.kind === "metal") {
      const waveGroup = new THREE.Group();
      const outerArc = new THREE.Mesh(
        new THREE.TorusGeometry(1.15, 0.15, 8, 22, Math.PI * 0.88),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.92 })
      );
      const innerArc = new THREE.Mesh(
        new THREE.TorusGeometry(0.95, 0.08, 6, 18, Math.PI * 0.84),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending })
      );
      waveGroup.add(outerArc, innerArc);
      waveGroup.rotation.x = Math.PI / 2;
      core = waveGroup;
    } else if (shot.kind === "water") {
      const star = new THREE.Group();
      const bladeMat = new THREE.MeshBasicMaterial({ color: col });
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.09, 0.22), bladeMat);
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.09, 1.05), bladeMat);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.14, 10), new THREE.MeshBasicMaterial({ color: 0xe6fbff }));
      star.add(b1, b2, hub);
      core = star;
    } else if (shot.kind === "psychic") {
      const psy = new THREE.Group();
      const r1 = new THREE.Mesh(this.ringGeo, new THREE.MeshBasicMaterial({ color: col }));
      const r2 = new THREE.Mesh(this.ringGeo, new THREE.MeshBasicMaterial({ color: 0xffe4ff }));
      r2.rotation.x = Math.PI / 2;
      r2.scale.setScalar(0.7);
      psy.add(r1, r2);
      core = psy;
    } else if (shot.kind === "gust") {
      const blade = new THREE.Mesh(
        new THREE.TorusGeometry(0.85, 0.11, 8, 16, Math.PI),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending })
      );
      blade.rotation.x = Math.PI / 2;
      core = blade;
    } else if (shot.kind === "bubble") {
      const bub = new THREE.Group();
      const shell = new THREE.Mesh(
        this.sphereGeo,
        new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.45, transparent: true, opacity: 0.65, roughness: 0.08, metalness: 0.2 })
      );
      const glint = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }));
      glint.position.set(0.18, 0.2, 0.16);
      bub.add(shell, glint);
      core = bub;
    } else if (shot.kind === "fire") {
      const fire = new THREE.Group();
      const inner = new THREE.Mesh(new THREE.SphereGeometry(0.38, 12, 10), new THREE.MeshBasicMaterial({ color: 0xfff5b8 }));
      const outer = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.56, 0),
        new THREE.MeshBasicMaterial({ color: 0xff6e38, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending })
      );
      fire.add(inner, outer);
      core = fire;
    } else if (shot.kind === "ghost") {
      const wisp = new THREE.Group();
      const flame = new THREE.Mesh(this.starGeo, new THREE.MeshBasicMaterial({ color: col }));
      const orbit = new THREE.Mesh(this.ringGeo, new THREE.MeshBasicMaterial({ color: 0xf0d6ff, transparent: true, opacity: 0.7 }));
      orbit.scale.setScalar(0.75);
      wisp.add(flame, orbit);
      core = wisp;
    } else if (shot.kind === "meteor") {
      const comet = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.55, 0),
        new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.85, roughness: 0.25, metalness: 0.5 })
      );
      core = comet;
    } else {
      // Bright glowing hostile enemy shot
      const orb = new THREE.Group();
      const center = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff0e6 }));
      const shell = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.78 }));
      orb.add(center, shell);
      core = orb;
    }

    group.add(core);
    // Additive glow halo on every projectile
    const glowScale = shot.kind === "metal" ? 2.4 : shot.ally ? 1.9 : 1.55;
    group.add(this.makeGlowSprite(shot.color, glowScale, shot.ally ? 0.78 : 0.7));

    this.dynamicGroup.add(group);
    return { group, core, kind: shot.kind ?? "pellet", color: shot.color, trailTimer: 0 };
  }

  // Hero-specific 3D full-energy special spectacles
  private makeSpecialVisual(cast: SpecialCast): THREE.Group {
    const group = new THREE.Group();
    const spec = hero(cast.hero);
    const col = new THREE.Color(spec.color);
    const r = Math.max(2.5, cast.radius * WORLD_SCALE);

    // Base expanding shock ring
    const baseRing = new THREE.Mesh(
      new THREE.TorusGeometry(r * 0.55, 0.22, 10, 36),
      new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = 0.45;
    group.add(baseRing);

    if (cast.hero === "steelix") {
      // Coiling multi-tier golden energy rings
      for (let i = 0; i < 3; i++) {
        const coil = new THREE.Mesh(
          new THREE.TorusGeometry(r * (0.35 + i * 0.2), 0.16, 8, 32),
          new THREE.MeshBasicMaterial({ color: i === 1 ? 0xfff2b0 : col, transparent: true, opacity: 0.82, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        coil.rotation.x = Math.PI / 2;
        coil.position.y = 0.6 + i * 0.9;
        group.add(coil);
      }
    } else if (cast.hero === "duskull" || cast.hero === "araquanid") {
      // Protective glowing sanctuary dome + orbiting rings
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(r * 0.5, 22, 14, 0, Math.PI * 2, 0, Math.PI / 2),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.28, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      group.add(dome);
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(r * 0.52, 0.14, 8, 32),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      halo.rotation.x = Math.PI / 2;
      halo.position.y = 1.6;
      group.add(halo);
    } else if (cast.hero === "darmanitan") {
      // Erupting fiery volcanic column + crown flare
      const pillar = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 0.35, r * 0.62, 8.5, 18, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xff7b42, transparent: true, opacity: 0.42, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      pillar.position.y = 4.25;
      group.add(pillar);
      const flare = this.makeGlowSprite("#ffb86c", 7.5, 0.9);
      flare.position.y = 2.6;
      group.add(flare);
    } else if (cast.hero === "salamence") {
      // Spiraling emerald cyclone funnels
      for (let i = 0; i < 4; i++) {
        const wind = new THREE.Mesh(
          new THREE.TorusGeometry(1.4 + i * 1.15, 0.14, 8, 28, Math.PI * 1.45),
          new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        wind.rotation.x = Math.PI / 2;
        wind.position.y = 0.5 + i * 1.15;
        group.add(wind);
      }
    } else if (cast.hero === "espathra") {
      // Hypnotic tilted psychic mandala rings + healing beam
      for (let i = 0; i < 3; i++) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(r * 0.38, 0.12, 8, 32),
          new THREE.MeshBasicMaterial({ color: i === 0 ? 0xffd2ff : col, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        ring.position.y = 2.1;
        ring.rotation.set(i * 0.65, i * 0.9, 0);
        group.add(ring);
      }
    } else if (cast.hero === "metagross") {
      // Orbital meteor star cross beams + shock dome
      const beam1 = new THREE.Mesh(
        new THREE.BoxGeometry(r * 1.2, 5.2, 0.65),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.38, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      const beam2 = beam1.clone();
      beam2.rotation.y = Math.PI / 2;
      beam1.position.y = 2.6;
      beam2.position.y = 2.6;
      group.add(beam1, beam2);
    } else {
      // Greninja giant water-shuriken burst wave
      const star = new THREE.Mesh(
        new THREE.OctahedronGeometry(1.6, 0),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      star.scale.set(2.2, 0.25, 2.2);
      star.position.y = 1.4;
      group.add(star);
    }

    const wx = toWorldX(cast.x);
    const wz = toWorldZ(cast.y);
    group.position.set(wx, 0, wz);
    this.dynamicGroup.add(group);
    this.addFlashLight(wx, 2.5, wz, spec.color, 9, 0.75);
    this.spawnShockwave(wx, wz, spec.color, r * 0.95, 0.6, 0.22);
    this.spawnBurst(wx, 1.8, wz, spec.color, 16, 7.5, 6);
    if (!cast.companion) this.cameraPunch = Math.max(this.cameraPunch, 0.35);
    return group;
  }

  private updateDynamicLights(game: FpsArenaGame, dt: number): void {
    const candidates: { x: number; y: number; z: number; color: number; intensity: number }[] = [];

    // 1. Active flash lights (explosions, specials, boss entrance)
    for (let i = this.flashLights.length - 1; i >= 0; i--) {
      const fl = this.flashLights[i];
      fl.life -= dt;
      if (fl.life <= 0) {
        this.flashLights.splice(i, 1);
        continue;
      }
      candidates.push({
        x: fl.x,
        y: fl.y,
        z: fl.z,
        color: fl.color,
        intensity: fl.intensity * (fl.life / fl.duration)
      });
    }

    // 2. Lit Moon Lanterns
    for (const lantern of game.lanterns) {
      if (lantern.light > 0) {
        candidates.push({ x: toWorldX(lantern.x), y: 2.8, z: toWorldZ(lantern.y), color: 0xaee6ff, intensity: 6.5 });
      }
    }

    // 3. Brightest active player shots / flame zones
    for (const shot of game.shots) {
      if (!shot.ally) continue;
      candidates.push({
        x: toWorldX(shot.x),
        y: 1.5,
        z: toWorldZ(shot.y),
        color: new THREE.Color(shot.color).getHex(),
        intensity: shot.kind === "fire" || shot.kind === "meteor" ? 4.8 : 3.2
      });
      if (candidates.length >= 10) break;
    }

    // 4. Evolution radiant glow near player
    if (game.evolution.active > 0) {
      candidates.unshift({
        x: toWorldX(game.player.x),
        y: 2.6,
        z: toWorldZ(game.player.y),
        color: 0xffe47a,
        intensity: 6.2
      });
    }

    for (let i = 0; i < this.pointLights.length; i++) {
      const light = this.pointLights[i];
      const src = candidates[i];
      if (src) {
        light.visible = true;
        light.color.setHex(src.color);
        light.intensity = src.intensity;
        light.position.set(src.x, src.y, src.z);
      } else {
        light.visible = false;
        light.intensity = 0;
      }
    }
  }

  private syncDynamic(game: FpsArenaGame, dt: number): void {
    const camX = this.camera.position.x;
    const camZ = this.camera.position.z;
    const time = game.phase === "practice" ? game.practiceTime : game.elapsed;

    // Subtle sky/cloud/mote motion
    if (!this.reducedMotion) {
      for (const cloud of this.clouds) {
        cloud.position.x += dt * 0.45;
        if (cloud.position.x > 55) cloud.position.x = -55;
      }
      if (this.ambientMotes) {
        const attr = this.ambientMotes.geometry.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < attr.count; i++) {
          let y = attr.getY(i) + this.ambientMoteSpeeds[i] * dt * 0.55;
          if (y > 8.6) y = 0.8;
          attr.setY(i, y);
        }
        attr.needsUpdate = true;
      }
    }

    // Dramatic Boss Entrance 3D Skybeam + Shockwave
    const boss = game.boss;
    if (boss && !this.bossSeen) {
      this.bossSeen = true;
      this.bossEntranceTime = 1.6;
      this.cameraPunch = 0.6;
      const bx = toWorldX(boss.x);
      const bz = toWorldZ(boss.y);
      this.spawnShockwave(bx, bz, "#ffd56a", 8.5, 0.9, 0.25);
      this.spawnBurst(bx, 2.2, bz, "#ffd56a", 24, 8.5, 6);
      this.addFlashLight(bx, 4, bz, "#ffd56a", 12, 1.2);
      if (!this.bossEntranceBeam) {
        this.bossEntranceBeam = new THREE.Mesh(
          new THREE.CylinderGeometry(1.4, 2.6, 26, 20, 1, true),
          new THREE.MeshBasicMaterial({ color: 0xffd56a, transparent: true, opacity: 0.5, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        this.dynamicGroup.add(this.bossEntranceBeam);
      }
      this.bossEntranceBeam.visible = true;
      this.bossEntranceBeam.position.set(bx, 13, bz);
    } else if (!boss) {
      this.bossSeen = false;
    }
    if (this.bossEntranceBeam && this.bossEntranceTime > 0) {
      this.bossEntranceTime = Math.max(0, this.bossEntranceTime - dt);
      const frac = this.bossEntranceTime / 1.6;
      (this.bossEntranceBeam.material as THREE.MeshBasicMaterial).opacity = frac * 0.55;
      this.bossEntranceBeam.scale.set(0.5 + (1 - frac) * 1.4, 1, 0.5 + (1 - frac) * 1.4);
      if (this.bossEntranceTime <= 0) this.bossEntranceBeam.visible = false;
    }

    // 1. Enemies (3D thick metallic card standees)
    const liveEnemyIds = new Set<number>();
    for (const enemy of game.enemies) {
      if (enemy.hp <= 0) continue;
      liveEnemyIds.add(enemy.id);
      const accent = enemy.kind === "boss" ? "#ffd56a" : enemy.kind === "charger" ? "#ff9f43" : enemy.kind === "guard" ? "#98d4ff" : "#ff8b80";
      let vis = this.enemyMap.get(enemy.id);
      if (!vis) {
        vis = this.createCardStandee(enemy.kind === "boss", false, accent);
        this.enemyMap.set(enemy.id, vis);
      }
      this.ensureCardFace(vis, enemy.art, enemy.kind === "boss" ? "boss" : "enemy", accent);

      const ex = toWorldX(enemy.x);
      const ez = toWorldZ(enemy.y);
      vis.lastX = ex;
      vis.lastZ = ez;
      const bob = this.reducedMotion ? 0 : Math.sin(time * 5.2 + enemy.id) * 0.08;
      vis.group.position.set(ex, bob, ez);

      const billboardYaw = Math.atan2(camX - ex, camZ - ez);
      vis.card.rotation.y = billboardYaw;
      vis.hpBg.rotation.y = billboardYaw;
      vis.hpFill.rotation.y = billboardYaw;

      const hurt = enemy.hurt > 0;
      const frontMat = (vis.card.material as THREE.Material[])[4] as THREE.MeshBasicMaterial;
      frontMat.color.setHex(hurt ? 0xff9b9b : enemy.id === game.aimTargetId ? 0xfff8d6 : 0xffffff);
      const dashLean = (enemy.dash ?? 0) > 0 ? 0.2 : 0;
      vis.card.rotation.x = hurt ? -0.22 : dashLean;
      vis.card.rotation.z = hurt ? 0.14 : (enemy.windup ?? 0) > 0 ? Math.sin(time * 38) * 0.1 : 0;

      const ratio = Math.max(0.01, enemy.hp / Math.max(1, enemy.maxHp));
      vis.hpFill.scale.x = ratio;

      const auraMat = vis.aura.material as THREE.MeshBasicMaterial;
      if (enemy.id === game.aimTargetId) {
        auraMat.color.setHex(0xffe77a);
        auraMat.opacity = 0.88;
        vis.aura.scale.setScalar(1.06 + Math.sin(time * 12) * 0.05);
      } else if ((enemy.haunt ?? 0) > 0) {
        auraMat.color.setHex(0xc6a0ff);
        auraMat.opacity = 0.78;
        vis.aura.scale.setScalar(1.02);
      } else if ((enemy.slow ?? 0) > 0) {
        auraMat.color.setHex(0x7be8ff);
        auraMat.opacity = 0.78;
        vis.aura.scale.setScalar(1.02);
      } else {
        auraMat.color.setHex(enemy.kind === "boss" ? 0xffd56a : 0xff7b73);
        auraMat.opacity = 0.4;
        vis.aura.scale.setScalar(1);
      }

      if (vis.outerRing) {
        vis.outerRing.rotation.z += dt * (game.bossEnraged ? 2.4 : 1.1);
        (vis.outerRing.material as THREE.MeshBasicMaterial).color.setHex(game.bossEnraged ? 0xff5442 : 0xffd56a);
      }

      // Guard 3D front shield arc
      if (enemy.kind === "guard" && (enemy.guardBroken ?? 0) <= 0) {
        if (!vis.shield) {
          vis.shield = new THREE.Mesh(
            new THREE.CylinderGeometry(1.12, 1.12, 1.85, 16, 1, true, -Math.PI * 0.36, Math.PI * 0.72),
            new THREE.MeshBasicMaterial({ color: 0x9be6ff, transparent: true, opacity: 0.45, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
          );
          vis.shield.position.y = 1.15;
          vis.group.add(vis.shield);
        }
        vis.shield.visible = true;
        vis.shield.rotation.y = Math.atan2(Math.cos(enemy.facing ?? 0), Math.sin(enemy.facing ?? 0));
      } else if (vis.shield) {
        vis.shield.visible = false;
      }

      // Charger orange glowing lane beam
      if (enemy.kind === "charger" && (enemy.windup ?? 0) > 0 && enemy.dashDirection) {
        const end = game.chargeEnd(enemy);
        const len = Math.max(0.5, Math.hypot(end.x - enemy.x, end.y - enemy.y) * WORLD_SCALE);
        if (!vis.chargeLine) {
          vis.chargeLine = new THREE.Mesh(
            new THREE.PlaneGeometry(1, 1),
            new THREE.MeshBasicMaterial({ color: 0xff9b3d, transparent: true, opacity: 0.72, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
          );
          vis.chargeLine.rotation.x = -Math.PI / 2;
          vis.chargeLine.position.y = 0.09;
          this.dynamicGroup.add(vis.chargeLine);
        }
        vis.chargeLine.visible = true;
        vis.chargeLine.scale.set(1.2, len, 1);
        vis.chargeLine.position.set(toWorldX((enemy.x + end.x) / 2), 0.09, toWorldZ((enemy.y + end.y) / 2));
        vis.chargeLine.rotation.z = -Math.atan2(enemy.dashDirection.y, enemy.dashDirection.x) + Math.PI / 2;
      } else if (vis.chargeLine) {
        vis.chargeLine.visible = false;
      }
    }
    for (const [id, vis] of this.enemyMap) {
      if (!liveEnemyIds.has(id)) {
        // Dramatic defeat card-shatter explosion!
        this.spawnBurst(vis.lastX, 1.3, vis.lastZ, vis.accent, 14, 5.5, 9);
        this.spawnShockwave(vis.lastX, vis.lastZ, vis.accent, 2.8, 0.38);
        this.addFlashLight(vis.lastX, 1.5, vis.lastZ, vis.accent, 5.5, 0.3);
        this.dynamicGroup.remove(vis.group);
        if (vis.chargeLine) this.dynamicGroup.remove(vis.chargeLine);
        this.enemyMap.delete(id);
      }
    }

    // 2. Buddy 3D card standee
    if (game.buddy) {
      const buddySpec = hero(game.buddy.art as Parameters<typeof hero>[0]);
      if (!this.buddyVisual) this.buddyVisual = this.createCardStandee(false, true, buddySpec.color);
      this.ensureCardFace(this.buddyVisual, game.buddy.art, "buddy", buddySpec.color);
      const bx = toWorldX(game.buddy.x);
      const bz = toWorldZ(game.buddy.y);
      this.buddyVisual.group.visible = true;
      this.buddyVisual.group.position.set(bx, game.buddy.hp > 0 ? Math.sin(time * 4.5) * 0.07 : -0.35, bz);
      const yaw = Math.atan2(camX - bx, camZ - bz);
      this.buddyVisual.card.rotation.y = yaw;
      this.buddyVisual.card.rotation.x = game.buddy.hp > 0 ? 0 : -0.8;
      this.buddyVisual.hpBg.rotation.y = yaw;
      this.buddyVisual.hpFill.rotation.y = yaw;
      this.buddyVisual.hpFill.scale.x = Math.max(0.01, game.buddy.hp / Math.max(1, game.buddy.maxHp));
    } else if (this.buddyVisual) {
      this.buddyVisual.group.visible = false;
    }

    // Trigger 3D muzzle energy ring & forward sparks whenever the player fires
    if (game.shotsFired > this.lastShotsFired) {
      this.spawnMuzzleEffect(game);
    }
    this.lastShotsFired = game.shotsFired;

    // 3. Projectiles + Motion Trails + Right-Hand Muzzle Convergence
    const muzzle = this.muzzleWorldPos(game);
    const liveShotIds = new Set<number>();
    for (const shot of game.shots) {
      liveShotIds.add(shot.id);
      let vis = this.shotMap.get(shot.id);
      if (!vis) {
        vis = this.makeShotVisual(shot);
        this.shotMap.set(shot.id, vis);
      }
      let sy = 1.28;
      if (shot.kind === "fire" && shot.duration) {
        const p = Math.min(1, (shot.age ?? 0) / shot.duration);
        sy = 1.38 * (1 - p) + 3.8 * 4 * p * (1 - p) + 0.3;
      } else if (shot.kind === "metal") {
        sy = 0.8;
        const spreadScale = Math.max(1, (shot.age ?? 0) * Math.hypot(shot.vx, shot.vy) * WORLD_SCALE * 0.45);
        vis.core.scale.set(spreadScale, spreadScale, 1);
        vis.core.rotation.z = -Math.atan2(shot.vy, shot.vx) + Math.PI * 0.08;
      }
      let sx = toWorldX(shot.x);
      let sz = toWorldZ(shot.y);

      // Blend freshly fired player projectiles smoothly from the right-hand card muzzle to crosshair path
      if (shot.ally && shot.source === game.player.id && shot.kind !== "metal" && (shot.age ?? 0) < 0.16) {
        const t = Math.min(1, (shot.age ?? 0) / 0.16);
        const blend = 1 - (1 - t) * (1 - t);
        sx = muzzle.x + (sx - muzzle.x) * blend;
        sy = muzzle.y + (sy - muzzle.y) * blend;
        sz = muzzle.z + (sz - muzzle.z) * blend;
      }

      vis.group.position.set(sx, sy, sz);

      if (shot.kind === "water" || shot.kind === "psychic" || shot.kind === "meteor" || shot.kind === "ghost") {
        vis.core.rotation.y += dt * 13;
        if (shot.kind === "psychic" || shot.kind === "meteor") vis.core.rotation.x += dt * 7;
      } else if (shot.kind === "fire") {
        vis.core.rotation.y += dt * 9;
        vis.core.rotation.z += dt * 6;
      }

      vis.trailTimer -= dt;
      if (vis.trailTimer <= 0 && shot.kind !== "metal") {
        vis.trailTimer = shot.ally ? 0.032 : 0.065;
        this.spawnTrailDot(sx, sy, sz, shot.color, shot.kind === "fire" ? 0.72 : 0.45);
      }
    }
    for (const [id, vis] of this.shotMap) {
      if (!liveShotIds.has(id)) {
        this.dynamicGroup.remove(vis.group);
        this.shotMap.delete(id);
      }
    }

    // 4. Hazards with 3D vertical light pillars + crisp countdown rings
    while (this.hazardList.length < game.hazards.length) {
      const group = new THREE.Group();
      this.dynamicGroup.add(group);
      this.hazardList.push({ group, kind: "circle" });
    }
    for (let i = 0; i < this.hazardList.length; i++) {
      const slot = this.hazardList[i];
      const hazard = game.hazards[i];
      if (!hazard) {
        slot.group.visible = false;
        continue;
      }
      slot.group.visible = true;
      const isAcid = hazard.payload === "acid";
      const colorHex = isAcid ? 0x8eff7a : hazard.payload === "ghost" ? 0xd98aff : hazard.fired ? 0xff4e36 : 0xff9b54;
      const progress = hazard.fired ? 1 : Math.min(1, 1 - hazard.wait / Math.max(0.15, hazard.duration));

      if (hazard.kind === "circle") {
        if (slot.kind !== "circle" || !slot.pillar || !slot.fill || !slot.ring) {
          this.clearGroup(slot.group);
          slot.kind = "circle";
          const fill = new THREE.Mesh(
            new THREE.CircleGeometry(1, 28),
            new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false })
          );
          fill.rotation.x = -Math.PI / 2;
          fill.position.y = 0.055;
          const ring = new THREE.Mesh(
            new THREE.RingGeometry(0.9, 1.02, 32),
            new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false })
          );
          ring.rotation.x = -Math.PI / 2;
          ring.position.y = 0.07;
          const pillar = new THREE.Mesh(
            new THREE.CylinderGeometry(0.95, 1.0, 5.8, 24, 1, true),
            new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.24, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
          );
          pillar.position.y = 2.9;
          slot.group.add(fill, ring, pillar);
          slot.fill = fill;
          slot.ring = ring;
          slot.pillar = pillar;
        }
        const r = Math.max(0.6, hazard.radius * WORLD_SCALE);
        slot.group.position.set(toWorldX(hazard.x), 0, toWorldZ(hazard.y));
        slot.fill.scale.set(r * Math.max(0.15, progress), r * Math.max(0.15, progress), 1);
        slot.ring.scale.set(r, r, 1);
        slot.pillar.scale.set(r, isAcid && hazard.fired ? 0.22 : 1, r);
        (slot.fill.material as THREE.MeshBasicMaterial).color.setHex(colorHex);
        (slot.ring.material as THREE.MeshBasicMaterial).color.setHex(colorHex);
        (slot.pillar.material as THREE.MeshBasicMaterial).color.setHex(colorHex);
        (slot.fill.material as THREE.MeshBasicMaterial).opacity = hazard.fired ? 0.62 : 0.25 + progress * 0.35;
        (slot.pillar.material as THREE.MeshBasicMaterial).opacity = hazard.fired ? 0.5 : 0.14 + progress * 0.3;
      } else {
        if (slot.kind !== "line" || !slot.pillar || !slot.fill) {
          this.clearGroup(slot.group);
          slot.kind = "line";
          const fill = new THREE.Mesh(
            this.unitPlane,
            new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false })
          );
          fill.rotation.x = -Math.PI / 2;
          fill.position.y = 0.07;
          const pillar = new THREE.Mesh(
            new THREE.BoxGeometry(1, 2.5, 1),
            new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false })
          );
          pillar.position.y = 1.25;
          slot.group.add(fill, pillar);
          slot.fill = fill;
          slot.pillar = pillar;
          slot.ring = undefined;
        }
        const dx = hazard.end.x - hazard.x;
        const dy = hazard.end.y - hazard.y;
        const len = Math.max(0.8, Math.hypot(dx, dy) * WORLD_SCALE);
        const width = Math.max(0.8, hazard.radius * 2 * WORLD_SCALE);
        slot.group.position.set(toWorldX((hazard.x + hazard.end.x) / 2), 0, toWorldZ((hazard.y + hazard.end.y) / 2));
        slot.group.rotation.y = -Math.atan2(dy, dx);
        slot.fill.scale.set(len, width, 1);
        slot.pillar.scale.set(len, 1, width);
        (slot.fill.material as THREE.MeshBasicMaterial).color.setHex(colorHex);
        (slot.pillar.material as THREE.MeshBasicMaterial).color.setHex(colorHex);
        (slot.fill.material as THREE.MeshBasicMaterial).opacity = hazard.fired ? 0.7 : 0.26 + progress * 0.4;
        (slot.pillar.material as THREE.MeshBasicMaterial).opacity = hazard.fired ? 0.45 : 0.14 + progress * 0.24;
      }
    }

    // 5. Sculpted Multi-Shard Crystal Quarry Pillars
    const liveCrystals = new Set<number>();
    for (const pillar of game.crystals) {
      if (pillar.broken) continue;
      liveCrystals.add(pillar.id);
      let grp = this.crystalMap.get(pillar.id);
      if (!grp) {
        grp = new THREE.Group();
        const crystalMat = new THREE.MeshStandardMaterial({
          color: 0x9beaff,
          emissive: 0x3ec8e8,
          emissiveIntensity: 0.68,
          roughness: 0.12,
          metalness: 0.28
        });
        const centerShard = new THREE.Mesh(new THREE.ConeGeometry(0.92, 4.6, 6), crystalMat);
        centerShard.position.y = 2.3;
        centerShard.castShadow = true;
        grp.add(centerShard);
        for (let s = 0; s < 3; s++) {
          const a = (s * Math.PI * 2) / 3 + 0.4;
          const side = new THREE.Mesh(new THREE.ConeGeometry(0.52, 2.5, 5), crystalMat);
          side.position.set(Math.cos(a) * 0.72, 1.15, Math.sin(a) * 0.72);
          side.rotation.set(Math.sin(a) * 0.28, a, -Math.cos(a) * 0.28);
          grp.add(side);
        }
        const halo = this.makeGlowSprite("#9beaff", 4.2, 0.72);
        halo.position.y = 2.6;
        const baseRing = new THREE.Mesh(
          new THREE.RingGeometry(1.18, 1.48, 24),
          new THREE.MeshBasicMaterial({ color: 0x9beaff, transparent: true, opacity: 0.78, side: THREE.DoubleSide, depthWrite: false })
        );
        baseRing.rotation.x = -Math.PI / 2;
        baseRing.position.y = 0.05;
        grp.add(halo, baseRing);
        grp.position.set(toWorldX(pillar.x), 0, toWorldZ(pillar.y));
        this.dynamicGroup.add(grp);
        this.crystalMap.set(pillar.id, grp);
      }
      const primed = game.crystalPrimed(pillar);
      grp.scale.setScalar(primed ? 1.09 + Math.sin(time * 18) * 0.05 : 1);
    }
    for (const [id, grp] of this.crystalMap) {
      if (!liveCrystals.has(id)) {
        // Dramatic crystal shatter shockwave!
        this.spawnShockwave(grp.position.x, grp.position.z, "#9beaff", 7.2, 0.55, 0.2);
        this.spawnBurst(grp.position.x, 2.1, grp.position.z, "#9beaff", 20, 7.2, 10);
        this.addFlashLight(grp.position.x, 2.5, grp.position.z, "#9beaff", 10, 0.65);
        this.cameraPunch = Math.max(this.cameraPunch, 0.32);
        this.dynamicGroup.remove(grp);
        this.crystalMap.delete(id);
      }
    }

    // 6. Woodland Lanterns & Glowing Fireflies
    const liveLanterns = new Set<number>();
    for (const lantern of game.lanterns) {
      liveLanterns.add(lantern.id);
      let entry = this.lanternMap.get(lantern.id);
      if (!entry) {
        const post = new THREE.Group();
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 2.7, 8), new THREE.MeshStandardMaterial({ color: 0x5c6d99, roughness: 0.6 }));
        pole.position.y = 1.35;
        pole.castShadow = true;
        const orb = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.45, 1),
          new THREE.MeshBasicMaterial({ color: 0xd8f0ff })
        );
        orb.position.y = 2.9;
        const halo = this.makeGlowSprite("#b8f0ff", 2.8, 0.72);
        halo.position.y = 2.9;
        post.add(pole, orb, halo);
        post.position.set(toWorldX(lantern.x), 0, toWorldZ(lantern.y));

        const dome = new THREE.Mesh(
          new THREE.SphereGeometry(MOONLIGHT_RADIUS * WORLD_SCALE, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2),
          new THREE.MeshBasicMaterial({ color: 0xaee6ff, transparent: true, opacity: 0.24, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        dome.position.set(toWorldX(lantern.x), 0.03, toWorldZ(lantern.y));
        this.dynamicGroup.add(post, dome);
        entry = { post, dome, orb };
        this.lanternMap.set(lantern.id, entry);
      }
      entry.dome.visible = lantern.light > 0;
      entry.orb.rotation.y += dt * (lantern.light > 0 ? 4 : 1);
    }
    for (const [id, entry] of this.lanternMap) {
      if (!liveLanterns.has(id)) {
        this.dynamicGroup.remove(entry.post, entry.dome);
        this.lanternMap.delete(id);
      }
    }

    const liveFireflies = new Set<number>();
    for (const swarm of game.fireflies) {
      if (swarm.rest > 0) continue;
      liveFireflies.add(swarm.id);
      let grp = this.fireflyMap.get(swarm.id);
      if (!grp) {
        grp = new THREE.Group();
        grp.add(new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfff8b5 })));
        grp.add(this.makeGlowSprite("#fff39c", 1.85, 0.88));
        this.dynamicGroup.add(grp);
        this.fireflyMap.set(swarm.id, grp);
      }
      grp.position.set(toWorldX(swarm.x), 1.48 + Math.sin(time * 6.5 + swarm.id) * 0.28, toWorldZ(swarm.y));
    }
    for (const [id, grp] of this.fireflyMap) {
      if (!liveFireflies.has(id)) {
        this.dynamicGroup.remove(grp);
        this.fireflyMap.delete(id);
      }
    }

    // 7. Pickups with additive glow halos
    const livePickups = new Set<number>();
    for (const pickup of game.pickups) {
      livePickups.add(pickup.id);
      let grp = this.pickupMap.get(pickup.id);
      if (!grp) {
        grp = new THREE.Group();
        const hex = pickup.kind === "crystal" ? "#8ef7ff" : pickup.kind === "health" ? "#8ff5ba" : "#ffd76b";
        const gem = new THREE.Mesh(
          pickup.kind === "crystal" ? new THREE.OctahedronGeometry(0.68, 0) : this.starGeo,
          new THREE.MeshBasicMaterial({ color: new THREE.Color(hex) })
        );
        grp.add(gem, this.makeGlowSprite(hex, pickup.kind === "crystal" ? 2.6 : 1.7, 0.8));
        this.dynamicGroup.add(grp);
        this.pickupMap.set(pickup.id, grp);
      }
      grp.position.set(toWorldX(pickup.x), 0.85 + Math.sin(time * 5 + pickup.id) * 0.2, toWorldZ(pickup.y));
      grp.children[0].rotation.y += dt * 3.4;
    }
    for (const [id, grp] of this.pickupMap) {
      if (!livePickups.has(id)) {
        this.dynamicGroup.remove(grp);
        this.pickupMap.delete(id);
      }
    }

    // 8. Bonus Goal Nodes with rising light beams
    const liveGoals = new Set<number>();
    for (const node of game.goalNodes) {
      if (node.done) continue;
      liveGoals.add(node.id);
      let grp = this.goalMap.get(node.id);
      if (!grp) {
        grp = new THREE.Group();
        const beacon = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.74, 0),
          new THREE.MeshBasicMaterial({ color: new THREE.Color(game.level.colors.accent) })
        );
        beacon.position.y = 1.28;
        const beam = new THREE.Mesh(
          new THREE.CylinderGeometry(0.16, 0.62, 7.5, 14, 1, true),
          new THREE.MeshBasicMaterial({ color: new THREE.Color(game.level.colors.accent), transparent: true, opacity: 0.3, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        beam.position.y = 3.75;
        const halo = this.makeGlowSprite(game.level.colors.accent, 2.8, 0.78);
        halo.position.y = 1.3;
        grp.add(beacon, beam, halo);
        grp.position.set(toWorldX(node.x), 0, toWorldZ(node.y));
        this.dynamicGroup.add(grp);
        this.goalMap.set(node.id, grp);
      }
      grp.children[0].rotation.y += dt * 3;
    }
    for (const [id, grp] of this.goalMap) {
      if (!liveGoals.has(id)) {
        this.dynamicGroup.remove(grp);
        this.goalMap.delete(id);
      }
    }

    // 9. Flickering 3D Flame Zones (Darmanitan) & Arcane Combo Fields
    const liveFlames = new Set<number>();
    for (const flame of game.flames) {
      liveFlames.add(flame.id);
      let entry = this.flameMap.get(flame.id);
      if (!entry) {
        const group = new THREE.Group();
        const base = new THREE.Mesh(
          new THREE.CircleGeometry(1, 24),
          new THREE.MeshBasicMaterial({ color: 0xff6e38, transparent: true, opacity: 0.45, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        base.rotation.x = -Math.PI / 2;
        base.position.y = 0.05;
        const mintRim = new THREE.Mesh(
          new THREE.RingGeometry(0.92, 1.02, 28),
          new THREE.MeshBasicMaterial({ color: 0x8ef5c8, transparent: true, opacity: 0.78, side: THREE.DoubleSide, depthWrite: false })
        );
        mintRim.rotation.x = -Math.PI / 2;
        mintRim.position.y = 0.06;
        group.add(base, mintRim);

        const tongues: THREE.Mesh[] = [];
        for (let f = 0; f < 5; f++) {
          const cone = new THREE.Mesh(
            this.flameConeGeo,
            new THREE.MeshBasicMaterial({ color: f % 2 ? 0xffe485 : 0xff7b38, transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending, depthWrite: false })
          );
          const a = (f * Math.PI * 2) / 5;
          const dist = f === 0 ? 0 : 0.48;
          cone.position.set(Math.cos(a) * dist, 0.65, Math.sin(a) * dist);
          group.add(cone);
          tongues.push(cone);
        }
        this.dynamicGroup.add(group);
        entry = { group, tongues };
        this.flameMap.set(flame.id, entry);
      }
      const r = flame.radius * WORLD_SCALE;
      entry.group.position.set(toWorldX(flame.x), 0, toWorldZ(flame.y));
      entry.group.scale.set(r, 1, r);
      for (let f = 0; f < entry.tongues.length; f++) {
        const flicker = 0.75 + Math.sin(time * 16 + f * 1.7 + flame.id) * 0.35;
        entry.tongues[f].scale.set(0.32, flicker, 0.32);
      }
    }
    for (const [id, entry] of this.flameMap) {
      if (!liveFlames.has(id)) {
        this.dynamicGroup.remove(entry.group);
        this.flameMap.delete(id);
      }
    }

    const liveCombos = new Set<number>();
    for (const field of game.comboFields) {
      liveCombos.add(field.id);
      let grp = this.comboMap.get(field.id);
      if (!grp) {
        grp = new THREE.Group();
        const hex = field.kind === "meteor-echo" ? 0xbacbff : 0x8ef5e3;
        const disc = new THREE.Mesh(
          new THREE.CircleGeometry(1, 24),
          new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: 0.36, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        disc.rotation.x = -Math.PI / 2;
        disc.position.y = 0.055;
        const rim = new THREE.Mesh(
          new THREE.RingGeometry(0.88, 1.0, 6),
          new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75, side: THREE.DoubleSide, depthWrite: false })
        );
        rim.rotation.x = -Math.PI / 2;
        rim.position.y = 0.065;
        grp.add(disc, rim);
        this.dynamicGroup.add(grp);
        this.comboMap.set(field.id, grp);
      }
      const r = field.radius * WORLD_SCALE;
      grp.position.set(toWorldX(field.x), 0, toWorldZ(field.y));
      grp.scale.set(r, 1, r);
      grp.children[1].rotation.z += dt * 2.8;
    }
    for (const [id, grp] of this.comboMap) {
      if (!liveCombos.has(id)) {
        this.dynamicGroup.remove(grp);
        this.comboMap.delete(id);
      }
    }

    // 10. Hero-Specific 3D Full-Energy Special Spectacles
    const liveSpecials = new Set<SpecialCast>(game.specialCasts);
    for (const cast of game.specialCasts) {
      let grp = this.specialMap.get(cast);
      if (!grp) {
        grp = this.makeSpecialVisual(cast);
        this.specialMap.set(cast, grp);
      }
      const progress = 1 - Math.max(0, cast.life / Math.max(0.1, cast.duration));
      grp.rotation.y += dt * 4.2;
      const expand = 0.55 + progress * 0.95;
      grp.scale.set(expand, 1 + progress * 0.25, expand);
      const fade = Math.max(0.05, 1 - progress * 0.88);
      for (const child of grp.children) {
        if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshBasicMaterial) {
          child.material.opacity = Math.min(0.9, fade * 0.85);
        }
      }
    }
    for (const [cast, grp] of this.specialMap) {
      if (!liveSpecials.has(cast)) {
        this.dynamicGroup.remove(grp);
        this.specialMap.delete(cast);
      }
    }

    // 11. Evolution Star pickups
    const stars = game.evolution.stars;
    while (this.evoStarMeshes.length < stars.length) {
      const mesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.92, 0),
        new THREE.MeshBasicMaterial({ color: 0xffe875 })
      );
      mesh.add(this.makeGlowSprite("#ffe875", 3.1, 0.9));
      this.dynamicGroup.add(mesh);
      this.evoStarMeshes.push(mesh);
    }
    for (let i = 0; i < this.evoStarMeshes.length; i++) {
      const mesh = this.evoStarMeshes[i];
      const star = stars[i];
      if (!star) { mesh.visible = false; continue; }
      mesh.visible = true;
      mesh.position.set(toWorldX(star.x), 1.4 + Math.sin(time * 6 + i) * 0.25, toWorldZ(star.y));
      mesh.rotation.y += dt * 4.5;
    }

    // 12. Impact Bursts, Shockwaves & Particles
    for (const impact of game.impacts) {
      const wx = toWorldX(impact.x);
      const wz = toWorldZ(impact.y);
      const color = impact.result === "hurt" ? "#ff5a47" : impact.result === "break" ? "#9beaff" : hero(game.options.character).color;
      this.spawnBurst(wx, 1.25, wz, color, impact.result === "defeat" ? 12 : 6, 4.8, 10);
      if (impact.result === "break" || impact.result === "defeat") {
        this.spawnShockwave(wx, wz, color, 2.5, 0.35);
      }
    }

    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.life -= dt;
      if (sw.life <= 0) {
        this.dynamicGroup.remove(sw.mesh);
        this.shockwaves.splice(i, 1);
        continue;
      }
      const p = 1 - sw.life / sw.duration;
      sw.mesh.scale.setScalar(0.3 + p * sw.maxRadius);
      (sw.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.85;
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.dynamicGroup.remove(p.mesh);
        this.particles.splice(i, 1);
        continue;
      }
      p.vy -= p.gravity * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y = Math.max(0.08, p.mesh.position.y + p.vy * dt);
      p.mesh.position.z += p.vz * dt;
      p.mesh.rotation.x += dt * p.spin;
      p.mesh.rotation.y += dt * p.spin * 0.7;
      const frac = p.life / p.duration;
      p.mesh.scale.setScalar(p.startScale * frac);
      (p.mesh.material as THREE.MeshBasicMaterial).opacity = frac;
    }

    this.updateDynamicLights(game, dt);
  }

  draw(game: FpsArenaGame, dt: number): void {
    const safeDt = Math.min(0.05, Math.max(0, dt));
    const sig = `${game.level.id}:${game.phase === "practice" ? "p" : "g"}`;
    if (sig !== this.stageSignature) {
      this.stageSignature = sig;
      this.resetDynamicVisuals();
      this.buildStage(game);
    }

    this.cameraPunch = Math.max(0, this.cameraPunch - safeDt * 1.8);

    // Update first-person camera pose with subtle walk bob, hurt shake, and impact punch
    const camX = toWorldX(game.player.x);
    const camZ = toWorldZ(game.player.y);
    const bob = this.reducedMotion ? 0 : Math.sin(game.walkBob * 2) * 0.048;
    const shake = this.reducedMotion ? 0 : (game.hurtFlash * 0.16 + this.cameraPunch * 0.12);
    const recoilPitch = this.reducedMotion ? 0 : game.recoil * 0.16;
    const lookX = camX + Math.cos(game.yaw) * 10;
    const lookZ = camZ + Math.sin(game.yaw) * 10;

    this.camera.position.set(
      camX + (shake ? (Math.random() - 0.5) * shake : 0),
      EYE_HEIGHT + bob + (shake ? (Math.random() - 0.5) * shake * 0.6 : 0),
      camZ + (shake ? (Math.random() - 0.5) * shake : 0)
    );
    this.camera.lookAt(lookX, EYE_HEIGHT - 0.05 + bob * 0.4 + recoilPitch, lookZ);

    // Dynamic FOV rush on Crystal Power / Super Evolution / firing recoil
    const targetFov = 72
      + (game.evolution.active > 0 ? 4.5 : (game.player.crystalPower ?? 0) > 0 ? 3.0 : 0)
      + (this.reducedMotion ? 0 : game.recoil * 1.4 + this.cameraPunch * 3.2);
    if (Math.abs(targetFov - this.currentFov) > 0.05) {
      this.currentFov += (targetFov - this.currentFov) * Math.min(1, safeDt * 10);
      this.camera.fov = this.currentFov;
      this.camera.updateProjectionMatrix();
    }

    // Keep sky dome centered around camera so horizon feels infinite
    if (this.skyDome) {
      this.skyDome.position.set(camX, 0, camZ);
    }

    this.syncDynamic(game, safeDt);

    if (this.renderer) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  stats(game: FpsArenaGame): Scene3DStats {
    return {
      webglAvailable: this.webglAvailable,
      enemyBillboards: this.enemyMap.size,
      shotMeshes: this.shotMap.size,
      hazardMeshes: game.hazards.length,
      crystalMeshes: this.crystalMap.size,
      specialMeshes: this.specialMap.size,
      shockwaveMeshes: this.shockwaves.length,
      activeLights: this.pointLights.filter(l => l.visible).length,
      hasSkyDome: Boolean(this.skyDome),
      cameraX: this.camera.position.x,
      cameraY: this.camera.position.y,
      cameraZ: this.camera.position.z
    };
  }
}
