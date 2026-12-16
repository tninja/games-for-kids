import * as THREE from "three";
import { LEAF_COLORS } from "../../thankful_jesus/ts/constants";
import type { GameState, PrayerLeaf } from "../../thankful_jesus/ts/types";
import {
  createGalileeWaterTexture,
  createGlowTexture,
  createMeadowTexture,
  createRoadTexture,
  createShadowTexture,
  createStorybookSkyTexture,
  getWatercolorSpriteTexture,
  type SkyMood
} from "./assets3d";

export interface InteractiveHit {
  kind: "open_bible" | "jesus" | "friend" | "tree" | "food" | "family" | "leftover" | "harp_string" | "footprint" | "offer_basket";
  id?: string;
  index?: number;
}

export interface Scene3DTelemetry {
  webglAvailable: boolean;
  activeMode: string;
  cameraX: number;
  cameraY: number;
  cameraZ: number;
  turnOrbitRad: number;
  treeOrbitYaw: number;
  prayerLeafMeshes: number;
  interactiveObjects: number;
  hasSkyDome: boolean;
}

interface FloatingSpark {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  duration: number;
}

const LEAF_HEX: Record<PrayerLeaf["leafColor"], number> = {
  gold: 0xf6c453,
  olive: 0x89b366,
  crimson: 0xd96b52,
  sky: 0x7ac5e0
};

export class ThankfulScene3D {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(48, 16 / 10, 0.1, 180);
  readonly webglAvailable: boolean;

  private renderer: THREE.WebGLRenderer | null = null;
  private raycaster = new THREE.Raycaster();
  private interactiveMeshes: THREE.Object3D[] = [];

  private skyDome: THREE.Mesh | null = null;
  private skyMood: SkyMood | "" = "";
  private waterTex: THREE.CanvasTexture | null = null;
  private roadTex: THREE.CanvasTexture | null = null;
  private meadowTex: THREE.CanvasTexture | null = null;
  private glowTex: THREE.CanvasTexture | null = null;
  private shadowTex: THREE.CanvasTexture | null = null;
  private spriteCache = new Map<string, THREE.CanvasTexture>();

  // Persistent root groups swapped cleanly per active storybook chapter
  private modeRoot = new THREE.Group();
  private fxGroup = new THREE.Group();
  private activeMode = "";

  // Opening pop-up Bible refs
  private bookLeftCover: THREE.Group | null = null;
  private bookRightCover: THREE.Group | null = null;
  private bookPopup: THREE.Group | null = null;
  private openingDove: THREE.Group | null = null;

  // Shared Galilee diorama refs
  private boatMesh: THREE.Group | null = null;
  private jesusStandee: THREE.Group | null = null;
  private boyStandee: THREE.Group | null = null;
  private doveStandee: THREE.Group | null = null;
  private oliveTreeGroup: THREE.Group | null = null;
  private treeLeavesGroup: THREE.Group | null = null;
  private prayerLeafCount = 0;
  private blessingBeam: THREE.Mesh | null = null;

  // Stage 1 (Loaves & Fish) refs
  private loavesDynamicGroup: THREE.Group | null = null;
  private stage1Basket: THREE.Group | null = null;

  // Stage 2 (Run Back to Jesus) refs
  private roadDynamicGroup: THREE.Group | null = null;
  private roadRunner: THREE.Group | null = null;
  private roadJesus: THREE.Group | null = null;
  private turnOrbitRad = 0;

  // Stage 3 (David's Harp) & Music Room refs
  private harpStrings: THREE.Mesh[] = [];
  private harpNotesGroup: THREE.Group | null = null;

  // Stage 4 (Verse Builder) refs
  private verseScrollGroup: THREE.Group | null = null;
  private verseTabletsGroup: THREE.Group | null = null;

  // Gospel Spread refs
  private gospelSlideGroup: THREE.Group | null = null;
  private lastGospelSlide = -1;

  // Ambient dust/fireflies + celebration sparks
  private ambientMotes: THREE.Points | null = null;
  private sparks: FloatingSpark[] = [];

  // Interactive 360-degree Gratitude Olive Tree orbit
  treeOrbitYaw = 0.25;
  private autoTreeSpin = true;

  private hemiLight = new THREE.HemisphereLight(0xfff7e2, 0x6f8754, 1.15);
  private sunLight = new THREE.DirectionalLight(0xfff1cc, 1.35);
  private warmAccentLight = new THREE.PointLight(0xf6c453, 0, 18, 1.5);

  private readonly sparkGeo = new THREE.OctahedronGeometry(0.11, 0);

  constructor(
    readonly canvas: HTMLCanvasElement | null,
    headless = false
  ) {
    this.glowTex = createGlowTexture();
    this.shadowTex = createShadowTexture();
    this.meadowTex = createMeadowTexture();
    this.waterTex = createGalileeWaterTexture();
    this.roadTex = createRoadTexture();

    this.scene.add(this.hemiLight);
    this.sunLight.position.set(12, 22, 14);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 70;
    const d = 20;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.001;
    this.scene.add(this.sunLight);
    this.scene.add(this.warmAccentLight);
    this.scene.add(this.modeRoot);
    this.scene.add(this.fxGroup);

    this.buildAmbientMotes();

    let ok = false;
    if (!headless && canvas && typeof WebGLRenderingContext !== "undefined") {
      try {
        this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.06;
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
    const width = Math.max(1, this.canvas.clientWidth || this.canvas.width || 800);
    const height = Math.max(1, this.canvas.clientHeight || this.canvas.height || 520);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    if (this.renderer) {
      this.renderer.setSize(width, height, false);
    }
  }

  refreshSprites(): void {
    for (const tex of this.spriteCache.values()) tex.dispose();
    this.spriteCache.clear();
    // Force rebuild of current mode so newly loaded watercolor sprites appear immediately
    this.activeMode = "";
  }

  orbitTreeBy(deltaRad: number): void {
    this.autoTreeSpin = false;
    this.treeOrbitYaw += deltaRad;
  }

  spawnCelebrationSparks(x = 0, y = 2.2, z = 0, color = 0xf6c453, count = 14): void {
    for (let i = 0; i < count; i++) {
      if (this.sparks.length >= 90) break;
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const mesh = new THREE.Mesh(this.sparkGeo, mat);
      mesh.position.set(x, y, z);
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 1.6 + Math.random() * 2.4;
      this.fxGroup.add(mesh);
      this.sparks.push({
        mesh,
        vx: Math.cos(a) * spd,
        vy: 1.8 + Math.random() * 2.5,
        vz: Math.sin(a) * spd,
        life: 0.9,
        duration: 0.9
      });
    }
  }

  // Three.js Raycasting from normalized device coordinates (-1..+1) onto interactive 3D storybook objects.
  pickInteractive(ndcX: number, ndcY: number): InteractiveHit | null {
    if (!this.interactiveMeshes.length) return null;
    this.raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), this.camera);
    const hits = this.raycaster.intersectObjects(this.interactiveMeshes, true);
    for (const hit of hits) {
      let cur: THREE.Object3D | null = hit.object;
      while (cur) {
        if (cur.userData && cur.userData.interactive) {
          return cur.userData.interactive as InteractiveHit;
        }
        cur = cur.parent;
      }
    }
    return null;
  }

  private registerInteractive(obj: THREE.Object3D, hit: InteractiveHit): void {
    obj.userData.interactive = hit;
    this.interactiveMeshes.push(obj);
  }

  private setSkyMood(mood: SkyMood): void {
    if (this.skyMood === mood && this.skyDome) return;
    this.skyMood = mood;
    if (this.skyDome) {
      this.scene.remove(this.skyDome);
    }
    const tex = createStorybookSkyTexture(mood);
    const bgHex = mood === "twilight" ? 0x3b3869 : mood === "sunset" ? 0xf2c68f : 0xc5e6f2;
    this.scene.background = new THREE.Color(bgHex);
    this.scene.fog = new THREE.FogExp2(bgHex, mood === "twilight" ? 0.015 : 0.01);

    const mat = new THREE.MeshBasicMaterial({
      color: tex ? 0xffffff : bgHex,
      ...(tex ? { map: tex } : {}),
      side: THREE.BackSide,
      fog: false,
      depthWrite: false
    });
    this.skyDome = new THREE.Mesh(new THREE.SphereGeometry(95, 24, 16), mat);
    this.scene.add(this.skyDome);

    if (mood === "twilight") {
      this.hemiLight.color.setHex(0xb9c5ff);
      this.hemiLight.groundColor.setHex(0x373c59);
      this.hemiLight.intensity = 0.95;
      this.sunLight.color.setHex(0xffe5b8);
      this.sunLight.intensity = 0.9;
    } else if (mood === "sunset") {
      this.hemiLight.color.setHex(0xffe8c2);
      this.hemiLight.groundColor.setHex(0x6d7548);
      this.hemiLight.intensity = 1.1;
      this.sunLight.color.setHex(0xffcb80);
      this.sunLight.intensity = 1.35;
    } else {
      this.hemiLight.color.setHex(0xfff9ea);
      this.hemiLight.groundColor.setHex(0x6d8c52);
      this.hemiLight.intensity = 1.2;
      this.sunLight.color.setHex(0xfff2cf);
      this.sunLight.intensity = 1.35;
    }
  }

  private buildAmbientMotes(): void {
    const count = 48;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (((i * 43) % 100) / 100 - 0.5) * 24;
      pos[i * 3 + 1] = 0.6 + ((i * 29) % 100) / 100 * 6.5;
      pos[i * 3 + 2] = (((i * 61) % 100) / 100 - 0.5) * 20;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xffe89e,
      size: 0.34,
      ...(this.glowTex ? { map: this.glowTex } : {}),
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.ambientMotes = new THREE.Points(geo, mat);
    this.scene.add(this.ambientMotes);
  }

  private makeGlowSprite(color: number, scale: number, opacity = 0.75): THREE.Sprite {
    const mat = new THREE.SpriteMaterial({
      color,
      ...(this.glowTex ? { map: this.glowTex } : {}),
      transparent: true,
      opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const sp = new THREE.Sprite(mat);
    sp.scale.set(scale, scale, 1);
    return sp;
  }

  // Paper-craft cutout standee using existing watercolor character/animal illustrations
  private makePaperCraftStandee(
    spriteId: string,
    label: string,
    fallbackColor: string,
    width: number,
    height: number,
    addHalo = false
  ): THREE.Group {
    const grp = new THREE.Group();
    const tex = getWatercolorSpriteTexture(spriteId, this.spriteCache, label, fallbackColor);

    // Subtle warm paper-craft wooden standee pedestal
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(width * 0.38, width * 0.44, 0.14, 16),
      new THREE.MeshStandardMaterial({ color: 0xe6cfa8, roughness: 0.75 })
    );
    base.position.y = 0.07;
    base.receiveShadow = true;
    grp.add(base);

    // Soft ground contact shadow
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(width * 1.1, width * 1.1),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        ...(this.shadowTex ? { map: this.shadowTex } : { color: 0x3b2c1e }),
        transparent: true,
        opacity: this.shadowTex ? 0.78 : 0.3,
        depthWrite: false
      })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.02;
    grp.add(shadow);

    // Watercolor paper cutout plane (double-sided with clean alpha cutoff)
    const mat = new THREE.MeshBasicMaterial({
      color: tex ? 0xffffff : new THREE.Color(fallbackColor),
      ...(tex ? { map: tex } : {}),
      transparent: true,
      alphaTest: 0.12,
      side: THREE.DoubleSide
    });
    const card = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
    card.position.y = height / 2 + 0.12;
    grp.add(card);

    if (addHalo) {
      const halo = this.makeGlowSprite(0xffe69c, width * 1.55, 0.62);
      halo.position.set(0, height * 0.76, -0.14);
      grp.add(halo);
    }

    return grp;
  }

  private makeOliveTree3D(): { tree: THREE.Group; leavesHost: THREE.Group } {
    const tree = new THREE.Group();
    const barkMat = new THREE.MeshStandardMaterial({ color: 0x7b563a, roughness: 0.92 });
    const leafMatA = new THREE.MeshStandardMaterial({ color: 0x78965b, roughness: 0.82 });
    const leafMatB = new THREE.MeshStandardMaterial({ color: 0x91ad67, roughness: 0.82 });

    // Sculpted gnarled olive trunk + spreading main limbs
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.58, 2.7, 9), barkMat);
    trunk.position.y = 1.35;
    trunk.castShadow = true;
    tree.add(trunk);

    const branchAngles = [0.2, 2.3, 4.4];
    for (let i = 0; i < branchAngles.length; i++) {
      const a = branchAngles[i];
      const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.28, 1.85, 7), barkMat);
      limb.position.set(Math.cos(a) * 0.62, 2.55, Math.sin(a) * 0.62);
      limb.rotation.set(Math.sin(a) * 0.45, 0, -Math.cos(a) * 0.45);
      limb.castShadow = true;
      tree.add(limb);
    }

    // Lush layered storybook foliage clusters
    const puffs: [number, number, number, number][] = [
      [0, 3.85, 0, 1.85],
      [-1.35, 3.3, 0.55, 1.35],
      [1.35, 3.4, -0.45, 1.35],
      [0.35, 3.35, 1.25, 1.25],
      [-0.4, 3.45, -1.25, 1.25],
      [0.1, 4.95, 0.1, 1.2]
    ];
    for (let i = 0; i < puffs.length; i++) {
      const [px, py, pz, pr] = puffs[i];
      const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(pr, 1), i % 2 === 0 ? leafMatA : leafMatB);
      puff.position.set(px, py, pz);
      puff.scale.set(1.12, 0.86, 1.12);
      puff.castShadow = true;
      tree.add(puff);
    }

    const leavesHost = new THREE.Group();
    tree.add(leavesHost);
    return { tree, leavesHost };
  }

  private syncPrayerLeavesOnTree(prayers: PrayerLeaf[], timeSec: number, reducedMotion: boolean): void {
    if (!this.treeLeavesGroup) return;
    if (this.prayerLeafCount !== prayers.length) {
      this.clearGroup(this.treeLeavesGroup);
      this.prayerLeafCount = prayers.length;
      for (let i = 0; i < prayers.length; i++) {
        const leaf = prayers[i];
        const angle = (i * 2.39996) + 0.3; // Golden angle distribution around full 360-degree canopy
        const tierY = 2.85 + (i % 4) * 0.55;
        const radius = 1.65 + ((i % 3) * 0.25);

        const holder = new THREE.Group();
        const hex = LEAF_HEX[leaf.leafColor] ?? 0xf6c453;
        const leafMesh = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.28, 0),
          new THREE.MeshStandardMaterial({
            color: hex,
            emissive: hex,
            emissiveIntensity: 0.35,
            roughness: 0.32
          })
        );
        leafMesh.scale.set(0.65, 1.35, 0.25);
        holder.add(leafMesh);
        holder.add(this.makeGlowSprite(hex, 0.85, 0.55));
        holder.position.set(Math.cos(angle) * radius, tierY, Math.sin(angle) * radius);
        holder.lookAt(Math.cos(angle) * (radius + 3), tierY, Math.sin(angle) * (radius + 3));
        holder.userData.phase = i * 0.8;
        this.treeLeavesGroup.add(holder);
      }
    }

    if (!reducedMotion) {
      for (const child of this.treeLeavesGroup.children) {
        const ph = (child.userData.phase as number) ?? 0;
        child.rotation.z = Math.sin(timeSec * 2.4 + ph) * 0.14;
      }
    }
  }

  private makeLoaf3D(variant = 0): THREE.Group {
    const g = new THREE.Group();
    const crustMat = new THREE.MeshStandardMaterial({ color: variant % 2 === 0 ? 0xd9964e : 0xc9833d, roughness: 0.78 });
    const loaf = new THREE.Mesh(new THREE.SphereGeometry(0.46, 12, 10), crustMat);
    loaf.scale.set(1.35, 0.62, 0.85);
    loaf.position.y = 0.28;
    loaf.castShadow = true;
    g.add(loaf);
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.58, 0.72, 20),
      new THREE.MeshBasicMaterial({ color: 0xf6c453, transparent: true, opacity: 0.7, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.04;
    g.add(ring);
    return g;
  }

  private makeFish3D(): THREE.Group {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0x6ea9c4, metalness: 0.25, roughness: 0.35 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), mat);
    body.scale.set(1.55, 0.65, 0.45);
    body.position.y = 0.32;
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.38, 4), mat);
    tail.rotation.z = -Math.PI / 2;
    tail.position.set(-0.56, 0.32, 0);
    g.add(body, tail);
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.58, 0.72, 20),
      new THREE.MeshBasicMaterial({ color: 0x8fd6eb, transparent: true, opacity: 0.75, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.04;
    g.add(ring);
    return g;
  }

  private makeBasket3D(fillCount = 0): THREE.Group {
    const g = new THREE.Group();
    const weaveMat = new THREE.MeshStandardMaterial({ color: 0xb98249, roughness: 0.86 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0x936233, roughness: 0.8 });
    const tub = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.56, 0.66, 14), weaveMat);
    tub.position.y = 0.34;
    tub.castShadow = true;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.08, 8, 20), rimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.66;
    g.add(tub, rim);

    const visibleItems = Math.min(7, fillCount);
    for (let i = 0; i < visibleItems; i++) {
      const a = (i / Math.max(1, visibleItems)) * Math.PI * 2;
      const crumb = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 8, 8),
        new THREE.MeshStandardMaterial({ color: i >= 5 ? 0x6ea9c4 : 0xd9964e, roughness: 0.7 })
      );
      crumb.scale.set(1.25, 0.72, 0.9);
      crumb.position.set(Math.cos(a) * 0.28, 0.68 + (i % 2) * 0.14, Math.sin(a) * 0.28);
      g.add(crumb);
    }
    return g;
  }

  private makeSheep3D(): THREE.Group {
    const g = new THREE.Group();
    const woolMat = new THREE.MeshStandardMaterial({ color: 0xfffaf0, roughness: 0.92 });
    const faceMat = new THREE.MeshStandardMaterial({ color: 0x4b3b32, roughness: 0.85 });
    const body = new THREE.Mesh(new THREE.DodecahedronGeometry(0.58, 1), woolMat);
    body.scale.set(1.15, 0.9, 1.35);
    body.position.y = 0.65;
    body.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), faceMat);
    head.position.set(0, 0.78, 0.68);
    g.add(body, head);
    for (const [lx, lz] of [[-0.24, 0.35], [0.24, 0.35], [-0.24, -0.35], [0.24, -0.35]]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.45, 6), faceMat);
      leg.position.set(lx, 0.22, lz);
      g.add(leg);
    }
    return g;
  }

  private clearGroup(g: THREE.Group): void {
    while (g.children.length > 0) g.remove(g.children[0]);
  }

  // ---- Mode Builders ----

  private buildOpeningBook(): void {
    this.setSkyMood("morning");
    const table = new THREE.Mesh(
      new THREE.BoxGeometry(24, 0.6, 16),
      new THREE.MeshStandardMaterial({ color: 0x9c6e46, roughness: 0.78 })
    );
    table.position.set(0, -0.3, 0);
    table.receiveShadow = true;
    this.modeRoot.add(table);

    // 3D Leather-Bound Storybook Bible with hinged covers
    const bookBase = new THREE.Group();
    const leatherMat = new THREE.MeshStandardMaterial({ color: 0x6f3926, roughness: 0.65 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xf6c453, metalness: 0.55, roughness: 0.3 });
    const pageMat = new THREE.MeshStandardMaterial({ color: 0xfff8e6, roughness: 0.85 });

    const spine = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.24, 4.4), leatherMat);
    spine.position.y = 0.12;
    bookBase.add(spine);

    this.bookLeftCover = new THREE.Group();
    this.bookLeftCover.position.set(-0.22, 0.15, 0);
    const leftBoard = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.16, 4.4), leatherMat);
    leftBoard.position.set(-1.55, 0, 0);
    const leftPage = new THREE.Mesh(new THREE.BoxGeometry(2.88, 0.2, 4.1), pageMat);
    leftPage.position.set(-1.46, 0.14, 0);
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 1.5), goldMat);
    crossV.position.set(-1.55, -0.1, 0);
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.08, 0.22), goldMat);
    crossH.position.set(-1.55, -0.1, -0.25);
    this.bookLeftCover.add(leftBoard, leftPage, crossV, crossH);
    bookBase.add(this.bookLeftCover);

    this.bookRightCover = new THREE.Group();
    this.bookRightCover.position.set(0.22, 0.15, 0);
    const rightBoard = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.16, 4.4), leatherMat);
    rightBoard.position.set(1.55, 0, 0);
    const rightPage = new THREE.Mesh(new THREE.BoxGeometry(2.88, 0.2, 4.1), pageMat);
    rightPage.position.set(1.46, 0.14, 0);
    this.bookRightCover.add(rightBoard, rightPage);
    bookBase.add(this.bookRightCover);

    // Pop-up miniature Galilee island rising from the open pages!
    this.bookPopup = new THREE.Group();
    this.bookPopup.position.set(0, 0.35, 0);
    const miniLake = new THREE.Mesh(
      new THREE.CylinderGeometry(2.1, 2.2, 0.12, 24),
      new THREE.MeshStandardMaterial({ color: 0x7bc2d9, roughness: 0.25, metalness: 0.15 })
    );
    const miniHill = new THREE.Mesh(
      new THREE.SphereGeometry(1.4, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: 0x89ab5e, roughness: 0.85 })
    );
    miniHill.position.set(0.65, 0.05, -0.35);
    miniHill.scale.set(1.15, 0.7, 0.95);
    const { tree: miniTree } = this.makeOliveTree3D();
    miniTree.scale.setScalar(0.38);
    miniTree.position.set(0.9, 0.65, -0.3);
    const popGlow = this.makeGlowSprite(0xf6c453, 3.8, 0.75);
    popGlow.position.set(0, 1.6, 0);
    this.bookPopup.add(miniLake, miniHill, miniTree, popGlow);
    this.bookPopup.scale.set(0.01, 0.01, 0.01);
    bookBase.add(this.bookPopup);

    this.registerInteractive(bookBase, { kind: "open_bible" });
    this.modeRoot.add(bookBase);

    this.openingDove = this.makePaperCraftStandee("dove_glide", "Dove", "#fff9ee", 1.8, 1.8, true);
    this.openingDove.position.set(-4.5, 4.2, -1.5);
    this.modeRoot.add(this.openingDove);
  }

  private buildGalileeBase(includeOliveTree = true, mood: SkyMood = "morning"): void {
    this.setSkyMood(mood);

    // Shimmering Sea of Galilee extending toward horizon
    const lake = new THREE.Mesh(
      new THREE.PlaneGeometry(90, 56),
      new THREE.MeshStandardMaterial({
        color: this.waterTex ? 0xffffff : 0x7ac0d6,
        ...(this.waterTex ? { map: this.waterTex } : {}),
        roughness: 0.26,
        metalness: 0.15
      })
    );
    lake.rotation.x = -Math.PI / 2;
    lake.position.set(0, -0.18, -22);
    this.modeRoot.add(lake);

    // Distant Galilean hills across the sea
    const hillMat = new THREE.MeshStandardMaterial({ color: 0xa7b78c, roughness: 0.92 });
    for (let i = -3; i <= 3; i++) {
      const ridge = new THREE.Mesh(new THREE.ConeGeometry(9 + (Math.abs(i) % 2) * 3, 6.5 + (i % 2) * 1.5, 7), hillMat);
      ridge.position.set(i * 11, 2.2, -40 - Math.abs(i) * 2);
      ridge.scale.set(1.6, 0.8, 0.8);
      this.modeRoot.add(ridge);
    }

    // Bobbing wooden Galilean fishing boat
    this.boatMesh = new THREE.Group();
    const hull = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.55, 1.15),
      new THREE.MeshStandardMaterial({ color: 0x8f5b34, roughness: 0.84 })
    );
    const mast = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.08, 2.4, 6),
      new THREE.MeshStandardMaterial({ color: 0x6e4425 })
    );
    mast.position.y = 1.25;
    const sail = new THREE.Mesh(
      new THREE.ConeGeometry(1.05, 1.9, 3),
      new THREE.MeshStandardMaterial({ color: 0xfff5e0, roughness: 0.9 })
    );
    sail.position.set(0.28, 1.45, 0);
    sail.scale.set(0.8, 1, 0.14);
    this.boatMesh.add(hull, mast, sail);
    this.boatMesh.position.set(-5.8, 0.05, -10.5);
    this.modeRoot.add(this.boatMesh);

    // Sunlit grassy olive hillside foreground
    const meadow = new THREE.Mesh(
      new THREE.CylinderGeometry(16, 17, 1.2, 36),
      new THREE.MeshStandardMaterial({
        color: this.meadowTex ? 0xffffff : 0x8fae62,
        ...(this.meadowTex ? { map: this.meadowTex } : {}),
        roughness: 0.9
      })
    );
    meadow.position.set(0, -0.6, 4.5);
    meadow.receiveShadow = true;
    this.modeRoot.add(meadow);

    if (includeOliveTree) {
      const { tree, leavesHost } = this.makeOliveTree3D();
      this.oliveTreeGroup = tree;
      this.treeLeavesGroup = leavesHost;
      this.prayerLeafCount = -1;
      tree.position.set(5.4, 0, -1.8);
      this.registerInteractive(tree, { kind: "tree" });
      this.modeRoot.add(tree);
    }

    // Vertical golden blessing sunbeam (activated on prayer / blessing moments)
    this.blessingBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(1.1, 2.4, 16, 20, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xffe48f,
        transparent: true,
        opacity: 0.34,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    this.blessingBeam.position.set(0, 8, -0.5);
    this.blessingBeam.visible = false;
    this.modeRoot.add(this.blessingBeam);
  }

  private buildTitleGalilee(): void {
    this.buildGalileeBase(true, "morning");
    this.jesusStandee = this.makePaperCraftStandee("jesus_smile", "Jesus", "#f6c453", 2.6, 3.6, true);
    this.jesusStandee.position.set(-1.8, 0, -0.8);
    this.registerInteractive(this.jesusStandee, { kind: "jesus" });
    this.modeRoot.add(this.jesusStandee);

    this.boyStandee = this.makePaperCraftStandee("boy_idle", "Friend", "#78965b", 2.0, 2.8, false);
    this.boyStandee.position.set(1.5, 0, 1.2);
    this.registerInteractive(this.boyStandee, { kind: "friend" });
    this.modeRoot.add(this.boyStandee);

    this.doveStandee = this.makePaperCraftStandee("dove_glide", "Dove", "#fff9ee", 1.5, 1.5, true);
    this.doveStandee.position.set(-0.2, 3.6, -1.2);
    this.modeRoot.add(this.doveStandee);
  }

  private buildStage1Loaves(): void {
    this.buildGalileeBase(true, "morning");
    this.jesusStandee = this.makePaperCraftStandee("jesus_smile", "Jesus", "#f6c453", 2.5, 3.5, true);
    this.jesusStandee.position.set(0, 0, -3.2);
    this.registerInteractive(this.jesusStandee, { kind: "jesus" });
    this.modeRoot.add(this.jesusStandee);

    this.boyStandee = this.makePaperCraftStandee("boy_idle", "Boy", "#78965b", 1.9, 2.7, false);
    this.boyStandee.position.set(-3.4, 0, 0.8);
    this.modeRoot.add(this.boyStandee);

    this.stage1Basket = this.makeBasket3D(0);
    this.stage1Basket.position.set(0, 0, 1.6);
    this.registerInteractive(this.stage1Basket, { kind: "offer_basket" });
    this.modeRoot.add(this.stage1Basket);

    this.loavesDynamicGroup = new THREE.Group();
    this.modeRoot.add(this.loavesDynamicGroup);
  }

  private buildStage2Road(): void {
    this.setSkyMood("sunset");
    this.turnOrbitRad = 0;

    // Surrounding warm Galilean plains
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(120, 160),
      new THREE.MeshStandardMaterial({
        color: this.meadowTex ? 0xffffff : 0x91ad67,
        ...(this.meadowTex ? { map: this.meadowTex } : {}),
        roughness: 0.92
      })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.04;
    ground.receiveShadow = true;
    this.modeRoot.add(ground);

    // 3-lane limestone village road
    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(9.6, 120),
      new THREE.MeshStandardMaterial({
        color: this.roadTex ? 0xffffff : 0xe5cca2,
        ...(this.roadTex ? { map: this.roadTex } : {}),
        roughness: 0.88
      })
    );
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0.01, -20);
    road.receiveShadow = true;
    this.modeRoot.add(road);

    // Lining limestone cottages & olive trees along both sides of the road
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xf5e5cb, roughness: 0.86 });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0xbd674a, roughness: 0.82 });
    for (let i = -3; i <= 10; i++) {
      const z = 14 - i * 8.5;
      for (const side of [-1, 1]) {
        if ((i + (side > 0 ? 1 : 0)) % 2 === 0) {
          const { tree } = this.makeOliveTree3D();
          tree.scale.setScalar(0.78);
          tree.position.set(side * 7.6, 0, z);
          this.modeRoot.add(tree);
        } else {
          const house = new THREE.Group();
          const box = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.8, 3.2), wallMat);
          box.position.y = 1.4;
          box.castShadow = true;
          const roof = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.4, 3.5), roofMat);
          roof.position.y = 2.95;
          house.add(box, roof);
          house.position.set(side * 8.8, 0, z);
          this.modeRoot.add(house);
        }
      }
    }

    // Boy runner in center foreground
    this.roadRunner = this.makePaperCraftStandee("boy_idle", "Traveler", "#78965b", 1.85, 2.6, false);
    this.roadRunner.position.set(0, 0, 2.2);
    this.modeRoot.add(this.roadRunner);

    // Jesus waiting behind down the road (+Z) — revealed dramatically during the 180-degree turnaround!
    this.roadJesus = this.makePaperCraftStandee("jesus_smile", "Jesus", "#f6c453", 2.7, 3.8, true);
    this.roadJesus.position.set(0, 0, 15.5);
    this.roadJesus.rotation.y = Math.PI;
    this.modeRoot.add(this.roadJesus);

    this.roadDynamicGroup = new THREE.Group();
    this.modeRoot.add(this.roadDynamicGroup);
  }

  private buildStage3Harp(stringCount: number): void {
    this.setSkyMood("twilight");

    // Starlit pasture hillside with resting sheep
    const hill = new THREE.Mesh(
      new THREE.CylinderGeometry(20, 22, 1.5, 32),
      new THREE.MeshStandardMaterial({ color: 0x4b6344, roughness: 0.92 })
    );
    hill.position.set(0, -0.75, 0);
    hill.receiveShadow = true;
    this.modeRoot.add(hill);

    for (const [sx, sz] of [[-5.2, -4.5], [5.4, -3.8], [-3.2, -6.5]]) {
      const sh = this.makeSheep3D();
      sh.position.set(sx, 0, sz);
      sh.rotation.y = sx * 0.4;
      this.modeRoot.add(sh);
    }

    // Sculpted 3D Golden Harp Frame
    const harpGroup = new THREE.Group();
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xf6c453, metalness: 0.58, roughness: 0.28, emissive: 0x5c3c08, emissiveIntensity: 0.25 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0xa66938, roughness: 0.55 });

    const baseBar = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.45, 0.75), woodMat);
    baseBar.position.y = 0.45;
    const leftPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 5.4, 10), goldMat);
    leftPillar.position.set(-3.4, 3.1, 0);
    const rightPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 4.4, 10), goldMat);
    rightPillar.position.set(3.4, 2.6, 0);
    const topArch = new THREE.Mesh(new THREE.BoxGeometry(7.3, 0.36, 0.45), goldMat);
    topArch.position.set(0, 5.3, 0);
    topArch.rotation.z = -0.14;
    harpGroup.add(baseBar, leftPillar, rightPillar, topArch);

    this.harpStrings = [];
    const span = 5.6;
    for (let i = 0; i < stringCount; i++) {
      const t = stringCount > 1 ? i / (stringCount - 1) : 0.5;
      const x = -span / 2 + t * span;
      const strH = 4.9 - t * 0.8;
      const mat = new THREE.MeshStandardMaterial({
        color: 0xffeaa8,
        emissive: 0xf6c453,
        emissiveIntensity: 0.3,
        metalness: 0.65,
        roughness: 0.2
      });
      const str = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, strH, 8), mat);
      str.position.set(x, 0.6 + strH / 2, 0);
      this.registerInteractive(str, { kind: "harp_string", index: i });
      harpGroup.add(str);
      this.harpStrings.push(str);
    }

    // Glowing strike bar near bottom of strings
    const strikeBar = new THREE.Mesh(
      new THREE.BoxGeometry(6.2, 0.14, 0.28),
      new THREE.MeshBasicMaterial({ color: 0xffe48f, transparent: true, opacity: 0.78 })
    );
    strikeBar.position.set(0, 1.35, 0.06);
    harpGroup.add(strikeBar);

    this.modeRoot.add(harpGroup);
    this.harpNotesGroup = new THREE.Group();
    this.modeRoot.add(this.harpNotesGroup);
  }

  private buildStage4VerseGarden(): void {
    this.buildGalileeBase(true, "garden");

    // Illuminated 3D golden scripture scroll pedestal in center
    this.verseScrollGroup = new THREE.Group();
    const parchment = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 2.4, 0.16),
      new THREE.MeshStandardMaterial({ color: 0xfff8e3, roughness: 0.8 })
    );
    parchment.position.y = 2.4;
    const rollerMat = new THREE.MeshStandardMaterial({ color: 0xd9a13b, metalness: 0.45, roughness: 0.35 });
    const leftRoller = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 2.85, 12), rollerMat);
    leftRoller.position.set(-2.65, 2.4, 0);
    const rightRoller = leftRoller.clone();
    rightRoller.position.x = 2.65;
    this.verseScrollGroup.add(parchment, leftRoller, rightRoller, this.makeGlowSprite(0xf6c453, 5.5, 0.45));
    this.verseScrollGroup.position.set(0, 0.2, -1.2);
    this.modeRoot.add(this.verseScrollGroup);

    this.verseTabletsGroup = new THREE.Group();
    this.modeRoot.add(this.verseTabletsGroup);
  }

  private buildGospelStage(): void {
    this.buildGalileeBase(false, "sunset");
    this.gospelSlideGroup = new THREE.Group();
    this.modeRoot.add(this.gospelSlideGroup);
    this.lastGospelSlide = -1;
  }

  private buildGardenTreeStage(): void {
    this.buildGalileeBase(false, "garden");
    const { tree, leavesHost } = this.makeOliveTree3D();
    this.oliveTreeGroup = tree;
    this.treeLeavesGroup = leavesHost;
    this.prayerLeafCount = -1;
    tree.position.set(0, 0, 0);
    tree.scale.setScalar(1.25);
    this.registerInteractive(tree, { kind: "tree" });
    this.modeRoot.add(tree);

    this.jesusStandee = this.makePaperCraftStandee("jesus_smile", "Jesus", "#f6c453", 2.3, 3.2, true);
    this.jesusStandee.position.set(-3.4, 0, 1.4);
    this.registerInteractive(this.jesusStandee, { kind: "jesus" });
    this.modeRoot.add(this.jesusStandee);
  }

  private resolveMode(state: GameState): string {
    if (state.phase === "opening") return "opening";
    if (state.phase === "gospel_spread") return "gospel";
    if (state.phase === "prayer_card" || state.phase === "journey_finale") return "garden_tree";
    if (state.phase === "music_room") return "harp_8";
    if (state.phase === "stage_play" || state.phase === "stage_intro") {
      const k = state.stageState?.kind;
      if (k === "loaves_and_fish") return "stage1";
      if (k === "run_back_to_jesus") return "stage2";
      if (k === "david_harp") return state.ageMode === "adventurer" ? "harp_8" : "harp_5";
      if (k === "verse_builder") return "stage4";
    }
    return "title_galilee";
  }

  private rebuildForMode(mode: string): void {
    this.clearGroup(this.modeRoot);
    this.interactiveMeshes = [];
    this.bookLeftCover = null;
    this.bookRightCover = null;
    this.bookPopup = null;
    this.openingDove = null;
    this.boatMesh = null;
    this.jesusStandee = null;
    this.boyStandee = null;
    this.doveStandee = null;
    this.oliveTreeGroup = null;
    this.treeLeavesGroup = null;
    this.blessingBeam = null;
    this.loavesDynamicGroup = null;
    this.stage1Basket = null;
    this.roadDynamicGroup = null;
    this.roadRunner = null;
    this.roadJesus = null;
    this.harpStrings = [];
    this.harpNotesGroup = null;
    this.verseScrollGroup = null;
    this.verseTabletsGroup = null;
    this.gospelSlideGroup = null;

    if (mode === "opening") this.buildOpeningBook();
    else if (mode === "stage1") this.buildStage1Loaves();
    else if (mode === "stage2") this.buildStage2Road();
    else if (mode === "harp_5") this.buildStage3Harp(5);
    else if (mode === "harp_8") this.buildStage3Harp(8);
    else if (mode === "stage4") this.buildStage4VerseGarden();
    else if (mode === "gospel") this.buildGospelStage();
    else if (mode === "garden_tree") this.buildGardenTreeStage();
    else this.buildTitleGalilee();
  }

  render(state: GameState, dtSec: number): void {
    const dt = Math.min(0.05, Math.max(0, dtSec));
    const t = state.reducedMotion ? 0 : state.elapsedSec;
    const mode = this.resolveMode(state);

    if (mode !== this.activeMode) {
      this.activeMode = mode;
      this.rebuildForMode(mode);
    }

    // Gentle scrolling water shimmer & bobbing Galilean boat
    if (this.waterTex && !state.reducedMotion) {
      this.waterTex.offset.x = (t * 0.025) % 1;
      this.waterTex.offset.y = Math.sin(t * 0.4) * 0.04;
    }
    if (this.boatMesh) {
      this.boatMesh.position.x = -5.5 + Math.sin(t * 0.35) * 1.4;
      this.boatMesh.rotation.z = Math.sin(t * 1.4) * 0.06;
    }

    // Animate ambient golden dust motes
    if (this.ambientMotes && !state.reducedMotion) {
      this.ambientMotes.rotation.y = t * 0.03;
    }

    // Animate celebration sparks
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.life -= dt;
      if (s.life <= 0) {
        this.fxGroup.remove(s.mesh);
        this.sparks.splice(i, 1);
        continue;
      }
      s.vy -= 3.6 * dt;
      s.mesh.position.x += s.vx * dt;
      s.mesh.position.y += s.vy * dt;
      s.mesh.position.z += s.vz * dt;
      s.mesh.rotation.y += dt * 5;
      const f = s.life / s.duration;
      s.mesh.scale.setScalar(f);
      (s.mesh.material as THREE.MeshBasicMaterial).opacity = f;
    }

    // Per-mode 3D animation & camera choreography
    if (mode === "opening") {
      this.updateOpening(state, t);
    } else if (mode === "stage1") {
      this.updateStage1(state, t);
    } else if (mode === "stage2") {
      this.updateStage2(state, dt, t);
    } else if (mode === "harp_5" || mode === "harp_8") {
      this.updateHarp(state, t);
    } else if (mode === "stage4") {
      this.updateStage4(state, t);
    } else if (mode === "gospel") {
      this.updateGospel(state, t);
    } else if (mode === "garden_tree") {
      this.updateGardenTree(state, dt, t);
    } else {
      this.updateTitleGalilee(state, t);
    }

    // Keep sky dome centered on camera
    if (this.skyDome) this.skyDome.position.copy(this.camera.position);

    if (this.renderer) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  private updateOpening(state: GameState, t: number): void {
    const op = state.opening;
    let openFrac = 0;
    let zoomFrac = 0;
    if (op.step === "book_opening") openFrac = Math.min(1, op.stepTimerSec / 2.2);
    else if (op.step === "lake_zoom" || op.step === "done") {
      openFrac = 1;
      zoomFrac = Math.min(1, op.stepTimerSec / 1.8);
    }

    if (this.bookLeftCover && this.bookRightCover) {
      this.bookLeftCover.rotation.z = openFrac * 0.08;
      this.bookRightCover.rotation.z = -openFrac * 0.08;
      // Cover swings open from closed stack (when openFrac=0 right cover folds over left)
      const fold = 1 - openFrac;
      this.bookRightCover.rotation.z = fold * Math.PI * 0.96;
    }
    if (this.bookPopup) {
      const s = Math.max(0.01, openFrac);
      this.bookPopup.scale.set(s, s, s);
      this.bookPopup.rotation.y = t * 0.22;
    }
    if (this.openingDove) {
      if (op.step === "waiting_gesture") {
        this.openingDove.position.set(-2.4, 2.2 + Math.sin(t * 2.5) * 0.25, -0.4);
      } else if (op.step === "dove_landing") {
        const p = Math.min(1, op.stepTimerSec / 1.5);
        this.openingDove.position.set(-2.4 * (1 - p), 2.2 - p * 1.65, -0.4 * (1 - p));
      } else {
        this.openingDove.position.set(1.8 * openFrac, 2.1 + Math.sin(t * 3) * 0.2, -1.2);
      }
      this.openingDove.lookAt(this.camera.position);
    }

    const camY = 5.4 - zoomFrac * 3.1;
    const camZ = 8.4 - zoomFrac * 5.2;
    this.camera.position.set(Math.sin(t * 0.35) * 0.4 * (1 - zoomFrac), camY, camZ);
    this.camera.lookAt(0, 0.7 + openFrac * 0.6, 0);
    this.warmAccentLight.position.set(0, 2.5, 0);
    this.warmAccentLight.intensity = 1.5 + openFrac * 3.5;
  }

  private updateTitleGalilee(state: GameState, t: number): void {
    this.camera.position.set(Math.sin(t * 0.25) * 0.9, 4.3, 10.6);
    this.camera.lookAt(0.4, 1.8, -1.2);
    if (this.jesusStandee) {
      this.jesusStandee.position.y = state.jesusGlowTimer > 0 ? Math.sin(t * 8) * 0.16 : Math.sin(t * 1.8) * 0.04;
      this.jesusStandee.lookAt(this.camera.position.x, this.jesusStandee.position.y, this.camera.position.z);
    }
    if (this.boyStandee) {
      this.boyStandee.position.y = state.friendHopTimer > 0 ? Math.abs(Math.sin(t * 14)) * 0.55 : Math.sin(t * 2.2 + 1) * 0.04;
      this.boyStandee.lookAt(this.camera.position.x, this.boyStandee.position.y, this.camera.position.z);
    }
    if (this.doveStandee) {
      this.doveStandee.position.set(Math.sin(t * 0.7) * 2.8, 3.8 + Math.sin(t * 2.5) * 0.28, -1.4);
      this.doveStandee.lookAt(this.camera.position);
    }
    if (this.oliveTreeGroup) {
      this.oliveTreeGroup.rotation.z = state.treeRustleTimer > 0 ? Math.sin(t * 24) * 0.06 : Math.sin(t * 0.9) * 0.015;
    }
    if (this.blessingBeam) {
      this.blessingBeam.visible = state.jesusGlowTimer > 0;
    }
    this.syncPrayerLeavesOnTree(state.prayers, t, state.reducedMotion);
    this.warmAccentLight.position.set(-1.8, 2.8, -0.5);
    this.warmAccentLight.intensity = state.jesusGlowTimer > 0 ? 5.5 : 1.2;
  }

  private updateStage1(state: GameState, t: number): void {
    const st = state.stageState;
    if (!st || st.kind !== "loaves_and_fish") return;

    this.camera.position.set(0, 6.2, 10.8);
    this.camera.lookAt(0, 1.1, 0.2);

    if (this.jesusStandee) this.jesusStandee.lookAt(this.camera.position.x, 0, this.camera.position.z);
    if (this.boyStandee) this.boyStandee.lookAt(this.camera.position.x, 0, this.camera.position.z);

    if (this.blessingBeam) {
      this.blessingBeam.visible = st.subPhase === "give_thanks" || st.prayGlowTimer > 0 || st.subPhase === "reveal_miracle";
      this.blessingBeam.position.set(0, 8, -2.5);
    }
    this.warmAccentLight.position.set(0, 3.2, -1.5);
    this.warmAccentLight.intensity = this.blessingBeam?.visible ? 6.5 : 1.5;

    // Update basket position based on subphase
    if (this.stage1Basket) {
      const bx = st.subPhase === "share_food" && state.ageMode === "adventurer"
        ? (st.basketX - 0.5) * 9.5
        : 0;
      const bz = st.subPhase === "offer_basket" || st.subPhase === "give_thanks" ? -1.1 : 2.9;
      this.stage1Basket.position.set(bx, 0, bz);
    }

    // Rebuild lightweight dynamic food/family/leftover props cleanly
    if (this.loavesDynamicGroup) {
      this.clearGroup(this.loavesDynamicGroup);
      // Keep base interactive objects (Jesus, Olive Tree, Basket) and add current stage1 clickables
      this.interactiveMeshes = this.interactiveMeshes.filter(obj => {
        const k = obj.userData?.interactive?.kind;
        return k === "jesus" || k === "tree" || k === "offer_basket";
      });

      if (st.subPhase === "collect_food") {
        for (const item of st.foodItems) {
          if (item.collected) continue;
          const mesh = item.kind === "loaf" ? this.makeLoaf3D(item.variantIndex) : this.makeFish3D();
          const wx = (item.x - 0.5) * 9.2;
          const wz = (item.y - 0.65) * 8.5;
          mesh.position.set(wx, 0.08 + Math.sin(t * 3.5 + item.variantIndex) * 0.09, wz);
          mesh.rotation.y = t * 0.8 + item.variantIndex;
          this.registerInteractive(mesh, { kind: "food", id: item.id });
          this.loavesDynamicGroup.add(mesh);
        }
      } else if (st.subPhase === "share_food") {
        if (state.ageMode === "explorer") {
          for (const fam of st.families) {
            const grp = new THREE.Group();
            const mat = new THREE.Mesh(
              new THREE.CylinderGeometry(1.15, 1.2, 0.08, 16),
              new THREE.MeshStandardMaterial({ color: fam.variant === "a" ? 0xd98a5b : fam.variant === "b" ? 0x6ea9c4 : 0x91ad67, roughness: 0.85 })
            );
            grp.add(mat);
            for (let k = -1; k <= 1; k++) {
              const person = new THREE.Mesh(
                new THREE.CapsuleGeometry(0.24, 0.55, 6, 8),
                new THREE.MeshStandardMaterial({ color: k === 0 ? 0xf6c453 : 0xbd674a, roughness: 0.75 })
              );
              person.position.set(k * 0.48, 0.55 + (fam.smileTimer > 0 ? Math.abs(Math.sin(t * 14)) * 0.25 : 0), 0);
              grp.add(person);
            }
            if (fam.servedCount > 0) {
              const b = this.makeBasket3D(fam.servedCount);
              b.scale.setScalar(0.58);
              b.position.set(0, 0.08, 0.65);
              grp.add(b);
            }
            grp.position.set((fam.x - 0.5) * 9.8, 0, 2.2);
            this.registerInteractive(grp, { kind: "family", id: fam.id });
            this.loavesDynamicGroup.add(grp);
          }
        } else {
          // Adventurer falling loaves/fish/blessings in 3D space
          for (const drop of st.items) {
            const mesh = drop.itemType === "fish"
              ? this.makeFish3D()
              : drop.itemType === "blessing"
                ? new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), new THREE.MeshBasicMaterial({ color: 0xffe47a }))
                : this.makeLoaf3D(drop.id);
            mesh.position.set((drop.x - 0.5) * 9.5, Math.max(0.4, (1 - drop.y) * 6.5), 2.9);
            mesh.rotation.y = t * 2.5 + drop.id;
            this.loavesDynamicGroup.add(mesh);
          }
        }
      } else if (st.subPhase === "gather_leftovers" || st.subPhase === "reveal_miracle" || st.subPhase === "reflection") {
        if (st.subPhase === "gather_leftovers") {
          for (const grpItem of st.leftoverGroups) {
            if (grpItem.collected) continue;
            const cluster = new THREE.Group();
            for (let b = 0; b < 4; b++) {
              const basket = this.makeBasket3D(4);
              basket.scale.setScalar(0.55);
              basket.position.set(((b % 2) - 0.5) * 0.9, 0, (Math.floor(b / 2) - 0.5) * 0.9);
              cluster.add(basket);
            }
            cluster.position.set((grpItem.x - 0.5) * 9.2, 0, 1.6);
            this.registerInteractive(cluster, { kind: "leftover", id: grpItem.id });
            this.loavesDynamicGroup.add(cluster);
          }
        } else {
          // 12 overflowing baskets arranged in a joyful golden semicircle!
          for (let i = 0; i < 12; i++) {
            const a = Math.PI * 0.12 + (i / 11) * Math.PI * 0.76;
            const basket = this.makeBasket3D(6);
            basket.scale.setScalar(0.58);
            basket.position.set(Math.cos(a) * 4.5, 0, Math.sin(a) * 3.8 - 0.6);
            this.loavesDynamicGroup.add(basket);
          }
        }
      }
    }
    this.syncPrayerLeavesOnTree(state.prayers, t, state.reducedMotion);
  }

  private updateStage2(state: GameState, dt: number, t: number): void {
    const st = state.stageState;
    if (!st || st.kind !== "run_back_to_jesus") return;

    const laneX = (lane: number): number => (lane - 1) * 2.75;
    const isTurningBack = st.subPhase === "return_walk" || st.subPhase === "bow_scripture";
    const targetOrbit = isTurningBack ? Math.PI : st.subPhase === "turn_decision" ? Math.PI * 0.42 : 0;
    this.turnOrbitRad += (targetOrbit - this.turnOrbitRad) * Math.min(1, dt * (state.reducedMotion ? 12 : 3.4));

    if (this.roadTex && st.subPhase === "road" && !state.reducedMotion) {
      this.roadTex.offset.y = (t * 2.2) % 1;
    }

    // Runner position: glides between lanes during road, walks back toward Jesus (+Z) during return_walk!
    const returnFrac = st.footprintsTotal > 0 ? st.footprintsStepped / st.footprintsTotal : 0;
    const runnerX = st.subPhase === "road" ? laneX(st.lane) : 0;
    const runnerZ = isTurningBack ? 2.2 + returnFrac * 10.6 : 2.2;

    if (this.roadRunner) {
      const hop = st.subPhase === "road" && !state.reducedMotion ? Math.abs(Math.sin(t * 10)) * 0.2 : 0;
      this.roadRunner.position.set(runnerX, hop, runnerZ);
      this.roadRunner.rotation.y = this.turnOrbitRad;
    }

    // Dramatic 3D chase camera that orbits 180 degrees around the boy to reveal Jesus waiting warmly!
    const camDist = 6.8;
    const camX = runnerX * 0.55 + Math.sin(this.turnOrbitRad) * camDist;
    const camZ = runnerZ + Math.cos(this.turnOrbitRad) * camDist;
    this.camera.position.set(camX, 3.65, camZ);
    const lookZ = runnerZ - Math.cos(this.turnOrbitRad) * 9.5;
    const lookX = runnerX * 0.35 - Math.sin(this.turnOrbitRad) * 2.5;
    this.camera.lookAt(lookX, 1.35, lookZ);

    this.warmAccentLight.position.set(0, 3.2, 15.0);
    this.warmAccentLight.intensity = isTurningBack ? 5.5 : 1.0;

    if (this.roadDynamicGroup) {
      this.clearGroup(this.roadDynamicGroup);
      this.interactiveMeshes = [];

      if (st.subPhase === "road") {
        for (const item of st.items) {
          // Map logical y (0 top horizon .. 1 bottom player) to 3D Z (-32 .. +4)
          const wz = -32 + item.y * 36;
          const wx = laneX(item.lane);
          let mesh: THREE.Object3D;
          if (item.itemType === "sparkle") {
            const g = new THREE.Group();
            const star = new THREE.Mesh(
              new THREE.OctahedronGeometry(0.55, 0),
              new THREE.MeshBasicMaterial({ color: 0xf6c453 })
            );
            star.position.y = 1.0;
            star.rotation.y = t * 4 + item.id;
            g.add(star, this.makeGlowSprite(0xffe69c, 2.2, 0.8));
            mesh = g;
          } else if (item.itemType === "sheep") {
            mesh = this.makeSheep3D();
          } else if (item.itemType === "cart") {
            const cart = new THREE.Group();
            const body = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.1, 1.9), new THREE.MeshStandardMaterial({ color: 0x9b683e, roughness: 0.85 }));
            body.position.y = 0.85;
            body.castShadow = true;
            cart.add(body);
            mesh = cart;
          } else {
            mesh = new THREE.Mesh(
              new THREE.DodecahedronGeometry(0.58, 0),
              new THREE.MeshStandardMaterial({ color: 0xbd674a, roughness: 0.7 })
            );
            mesh.position.y = 0.58;
          }
          mesh.position.x = wx;
          mesh.position.z = wz;
          this.roadDynamicGroup.add(mesh);
        }
      } else if (st.subPhase === "return_walk" || st.subPhase === "turn_decision") {
        // Glowing 3D golden footprints leading straight back to Jesus!
        for (let i = 0; i < st.footprintsTotal; i++) {
          const done = i < st.footprintsStepped;
          const next = i === st.footprintsStepped;
          const fp = new THREE.Mesh(
            new THREE.CylinderGeometry(0.45, 0.48, 0.08, 16),
            new THREE.MeshBasicMaterial({
              color: done ? 0x89b366 : next ? 0xffe47a : 0xf6c453,
              transparent: true,
              opacity: done ? 0.55 : next ? 0.96 : 0.72
            })
          );
          const fz = 3.6 + (i / Math.max(1, st.footprintsTotal - 1)) * 9.6;
          fp.position.set(i % 2 === 0 ? -0.35 : 0.35, 0.06, fz);
          if (next) {
            fp.scale.setScalar(1.15 + Math.sin(t * 7) * 0.12);
            this.registerInteractive(fp, { kind: "footprint", index: i });
          }
          this.roadDynamicGroup.add(fp);
        }
      }
    }
  }

  private updateHarp(state: GameState, t: number): void {
    this.camera.position.set(Math.sin(t * 0.25) * 0.35, 3.2, 8.6);
    this.camera.lookAt(0, 2.75, 0);

    const glows = state.phase === "music_room"
      ? state.musicRoom.stringGlow
      : state.stageState?.kind === "david_harp"
        ? state.stageState.stringGlow
        : [];

    for (let i = 0; i < this.harpStrings.length; i++) {
      const str = this.harpStrings[i];
      const glow = glows[i] ?? 0;
      const mat = str.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.28 + glow * 2.2;
      str.scale.set(1 + glow * 1.4, 1, 1 + glow * 1.4);
    }

    if (this.harpNotesGroup) {
      this.clearGroup(this.harpNotesGroup);
      if (state.stageState?.kind === "david_harp" && state.stageState.subPhase === "play_song") {
        const count = this.harpStrings.length;
        const span = 5.6;
        for (const note of state.stageState.notes) {
          if (note.hit || note.missed) continue;
          const x = count > 1 ? -span / 2 + (note.stringIndex / (count - 1)) * span : 0;
          const y = 5.0 - note.y * 3.85;
          const orb = new THREE.Group();
          const sphere = new THREE.Mesh(
            new THREE.SphereGeometry(note.golden ? 0.34 : 0.26, 12, 10),
            new THREE.MeshBasicMaterial({ color: note.golden ? 0xffe47a : 0xfff5d6 })
          );
          orb.add(sphere, this.makeGlowSprite(note.golden ? 0xf6c453 : 0x9ce2f5, note.golden ? 1.5 : 1.15, 0.85));
          orb.position.set(x, y, 0.16);
          this.harpNotesGroup.add(orb);
        }
      }
    }
    this.warmAccentLight.position.set(0, 3.2, 2.5);
    this.warmAccentLight.intensity = 2.6;
  }

  private updateStage4(state: GameState, t: number): void {
    this.camera.position.set(Math.sin(t * 0.22) * 0.6, 3.4, 8.8);
    this.camera.lookAt(0, 2.2, -1.2);
    if (this.verseScrollGroup) {
      this.verseScrollGroup.position.y = 0.2 + Math.sin(t * 1.8) * 0.1;
    }
    if (this.verseTabletsGroup && state.stageState?.kind === "verse_builder") {
      this.clearGroup(this.verseTabletsGroup);
      const placed = state.stageState.placedTileIds.length;
      for (let i = 0; i < placed; i++) {
        const gem = new THREE.Mesh(
          new THREE.BoxGeometry(0.68, 0.42, 0.14),
          new THREE.MeshStandardMaterial({ color: 0xf6c453, emissive: 0x8c5b10, emissiveIntensity: 0.4, roughness: 0.3 })
        );
        const col = i % 5;
        const row = Math.floor(i / 5);
        gem.position.set(-1.6 + col * 0.8, 2.85 - row * 0.65, -1.0);
        this.verseTabletsGroup.add(gem);
      }
    }
    this.syncPrayerLeavesOnTree(state.prayers, t, state.reducedMotion);
    this.warmAccentLight.position.set(0, 3.2, 0.5);
    this.warmAccentLight.intensity = 2.2;
  }

  private updateGospel(state: GameState, t: number): void {
    const slide = state.gospelSpread?.slideIndex ?? 0;
    this.camera.position.set(Math.sin(t * 0.25) * 0.8, 3.8, 9.6);
    this.camera.lookAt(0, 2.1, -1.0);

    if (this.gospelSlideGroup && this.lastGospelSlide !== slide) {
      this.lastGospelSlide = slide;
      this.clearGroup(this.gospelSlideGroup);
      if (slide === 0) {
        // Warm wooden cross bathed in golden sunset light
        const woodMat = new THREE.MeshStandardMaterial({ color: 0x7a4a2a, roughness: 0.8 });
        const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.55, 5.2, 0.45), woodMat);
        vBar.position.y = 2.6;
        const hBar = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.5, 0.45), woodMat);
        hBar.position.y = 3.7;
        const glow = this.makeGlowSprite(0xffe08a, 7.5, 0.72);
        glow.position.set(0, 3.6, -0.5);
        this.gospelSlideGroup.add(vBar, hBar, glow);
      } else if (slide === 1) {
        // Empty garden tomb with rolled stone and radiant dawn light
        const rockMat = new THREE.MeshStandardMaterial({ color: 0xb0a392, roughness: 0.9 });
        const hill = new THREE.Mesh(new THREE.SphereGeometry(3.2, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), rockMat);
        hill.position.set(0, 0, -2.5);
        const stone = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 0.55, 18), rockMat);
        stone.rotation.x = Math.PI / 2;
        stone.position.set(2.3, 1.25, -0.2);
        const dawn = this.makeGlowSprite(0xfff4c2, 6.8, 0.88);
        dawn.position.set(0, 1.6, -0.2);
        this.gospelSlideGroup.add(hill, stone, dawn);
      } else {
        // Risen Jesus in radiant sunlit garden with hovering dove
        const j = this.makePaperCraftStandee("jesus_smile", "Jesus", "#f6c453", 2.9, 4.0, true);
        const d = this.makePaperCraftStandee("dove_glide", "Dove", "#fff9ee", 1.5, 1.5, true);
        d.position.set(2.1, 3.8, -0.4);
        this.gospelSlideGroup.add(j, d);
      }
    }
    this.warmAccentLight.position.set(0, 3.5, 0);
    this.warmAccentLight.intensity = 4.2;
  }

  private updateGardenTree(state: GameState, dt: number, t: number): void {
    // 360-degree rotatable 3D Gratitude Olive Tree!
    if (this.autoTreeSpin && !state.reducedMotion) {
      this.treeOrbitYaw += dt * 0.22;
    }
    const radius = 9.4;
    this.camera.position.set(
      Math.sin(this.treeOrbitYaw) * radius,
      3.8,
      Math.cos(this.treeOrbitYaw) * radius
    );
    this.camera.lookAt(0, 2.7, 0);

    if (this.jesusStandee) {
      this.jesusStandee.lookAt(this.camera.position.x, 0, this.camera.position.z);
    }
    if (this.oliveTreeGroup) {
      this.oliveTreeGroup.rotation.z = state.treeRustleTimer > 0 ? Math.sin(t * 20) * 0.05 : 0;
    }
    if (this.blessingBeam) {
      this.blessingBeam.visible = state.treeRustleTimer > 0 || state.phase === "journey_finale";
      this.blessingBeam.position.set(0, 8, 0);
    }
    this.syncPrayerLeavesOnTree(state.prayers, t, state.reducedMotion);
    this.warmAccentLight.position.set(0, 4.5, 0);
    this.warmAccentLight.intensity = 3.2;
  }

  telemetry(): Scene3DTelemetry {
    return {
      webglAvailable: this.webglAvailable,
      activeMode: this.activeMode,
      cameraX: this.camera.position.x,
      cameraY: this.camera.position.y,
      cameraZ: this.camera.position.z,
      turnOrbitRad: this.turnOrbitRad,
      treeOrbitYaw: this.treeOrbitYaw,
      prayerLeafMeshes: this.treeLeavesGroup ? this.treeLeavesGroup.children.length : 0,
      interactiveObjects: this.interactiveMeshes.length,
      hasSkyDome: Boolean(this.skyDome)
    };
  }
}

export { LEAF_COLORS };
