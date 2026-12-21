import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export const VAN_HELSING_MODEL_SLOTS = [
  "van_helsing",
  "silver_werewolf",
  "anna",
  "carl",
  "monster",
  "hyde",
  "marishka",
  "aleera",
  "verona",
  "dracula",
  "stagecoach"
] as const;

export type VanHelsingModelSlot = (typeof VAN_HELSING_MODEL_SLOTS)[number];

export interface GlbModelSlotConfig {
  url: string;
  targetHeight?: number;
  yOffset?: number;
  rotationY?: number;
  idleClip?: string;
  moveClip?: string;
}

export type VanHelsingGlbManifest = Partial<Record<VanHelsingModelSlot, GlbModelSlotConfig>>;

export interface GlbMountTarget {
  container: THREE.Group;
  defaultHeight: number;
}

interface ActiveGlbRig {
  slot: VanHelsingModelSlot;
  mixer: THREE.AnimationMixer | null;
  clips: THREE.AnimationClip[];
  activeAction: THREE.AnimationAction | null;
}

/**
 * V2 Skeletal .glb Model Override & AnimationMixer Manager.
 * Reads assets/models/manifest.json on browser boot; when manifest is empty ({}),
 * falls back seamlessly to the sculpted built-in gothic rigs with zero 404 requests.
 */
export class VanHelsingModelLoader3D {
  readonly loadedSlots: VanHelsingModelSlot[] = [];
  private activeRigs = new Map<VanHelsingModelSlot, ActiveGlbRig>();

  async loadManifest(manifestUrl = "assets/models/manifest.json"): Promise<VanHelsingGlbManifest> {
    if (typeof window === "undefined" || typeof fetch !== "function") {
      return {};
    }
    try {
      const res = await fetch(manifestUrl, { cache: "no-store" });
      if (!res.ok) {
        return {};
      }
      const parsed = (await res.json()) as unknown;
      if (!parsed || typeof parsed !== "object") {
        return {};
      }
      return parsed as VanHelsingGlbManifest;
    } catch {
      return {};
    }
  }

  normalizeModel(
    root: THREE.Object3D,
    targetHeight: number,
    yOffset = 0,
    rotationY = 0
  ): THREE.Group {
    const wrapper = new THREE.Group();
    root.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    root.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(root);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const safeH = Math.max(0.05, size.y);
    const scale = targetHeight / safeH;
    root.scale.multiplyScalar(scale);
    root.position.set(-center.x * scale, -box.min.y * scale + yOffset, -center.z * scale);

    wrapper.rotation.y = rotationY;
    wrapper.add(root);
    return wrapper;
  }

  async applyOverrides(
    manifest: VanHelsingGlbManifest,
    targets: Partial<Record<VanHelsingModelSlot, GlbMountTarget>>
  ): Promise<VanHelsingModelSlot[]> {
    if (typeof window === "undefined") {
      return [];
    }
    const entries = Object.entries(manifest) as [VanHelsingModelSlot, GlbModelSlotConfig | undefined][];
    if (entries.length === 0) {
      return [];
    }
    const loader = new GLTFLoader();
    await Promise.all(
      entries.map(async ([slot, cfg]) => {
        const target = targets[slot];
        if (!cfg || !cfg.url || !target) {
          return;
        }
        try {
          const gltf = await loader.loadAsync(cfg.url);
          const normalized = this.normalizeModel(
            gltf.scene,
            cfg.targetHeight ?? target.defaultHeight,
            cfg.yOffset ?? 0,
            cfg.rotationY ?? 0
          );
          target.container.clear();
          target.container.add(normalized);

          let mixer: THREE.AnimationMixer | null = null;
          let activeAction: THREE.AnimationAction | null = null;
          if (gltf.animations && gltf.animations.length > 0) {
            mixer = new THREE.AnimationMixer(gltf.scene);
            const idleClip =
              (cfg.idleClip
                ? gltf.animations.find((c) => c.name === cfg.idleClip)
                : gltf.animations[0]) ?? gltf.animations[0];
            activeAction = mixer.clipAction(idleClip);
            activeAction.play();
          }
          this.activeRigs.set(slot, {
            slot,
            mixer,
            clips: gltf.animations ?? [],
            activeAction
          });
          this.loadedSlots.push(slot);
        } catch {
          // Retain built-in sculpted gothic rig if optional .glb fails to load
        }
      })
    );
    return [...this.loadedSlots];
  }

  update(dt: number): void {
    for (const rig of this.activeRigs.values()) {
      if (rig.mixer) {
        rig.mixer.update(dt);
      }
    }
  }
}
