import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export const GLB_MODEL_SLOTS = [
  "saber",
  "rudolph",
  "hippo",
  "santa",
  "sleigh",
  "grinch",
  "sonic",
  "tails",
  "knuckles",
  "amy",
  "charmander",
  "jigglypuff",
  "mewtwo",
  "pikachu",
  "eevee",
  "tom",
  "jerry"
] as const;

export type GlbModelSlot = (typeof GLB_MODEL_SLOTS)[number];

export interface GlbManifestEntry {
  url: string;
  targetHeight?: number;
  yOffset?: number;
  rotationY?: number;
}

export type GlbManifest = Partial<Record<GlbModelSlot, GlbManifestEntry>>;

export interface GlbSlotTarget {
  container: THREE.Group;
  defaultHeight: number;
}

declare global {
  interface Window {
    CHRISTMAS_GLB_MANIFEST?: GlbManifest;
  }
}

export async function loadGlbManifest(manifestUrl = "models/manifest.json"): Promise<GlbManifest> {
  if (typeof window === "undefined") {
    return {};
  }
  if (window.CHRISTMAS_GLB_MANIFEST && typeof window.CHRISTMAS_GLB_MANIFEST === "object") {
    return window.CHRISTMAS_GLB_MANIFEST;
  }
  if (typeof fetch !== "function") {
    return {};
  }
  try {
    const res = await fetch(manifestUrl, { cache: "no-store" });
    if (!res.ok) return {};
    const parsed = (await res.json()) as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    return parsed as GlbManifest;
  } catch {
    return {};
  }
}

export function normalizeGlbModel(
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

export async function applyGlbOverrides(
  manifest: GlbManifest,
  slotTargets: Partial<Record<GlbModelSlot, GlbSlotTarget>>
): Promise<GlbModelSlot[]> {
  if (typeof window === "undefined") {
    return [];
  }
  const entries = Object.entries(manifest) as [GlbModelSlot, GlbManifestEntry | undefined][];
  if (entries.length === 0) {
    return [];
  }

  const loader = new GLTFLoader();
  const loaded: GlbModelSlot[] = [];

  await Promise.all(
    entries.map(async ([slot, entry]) => {
      if (!entry || !entry.url) return;
      const target = slotTargets[slot];
      if (!target) return;
      try {
        const gltf = await loader.loadAsync(entry.url);
        const normalized = normalizeGlbModel(
          gltf.scene,
          entry.targetHeight ?? target.defaultHeight,
          entry.yOffset ?? 0,
          entry.rotationY ?? 0
        );
        // Hide procedural fallback children except contact shadow / floating name tags
        for (const child of target.container.children) {
          if (child instanceof THREE.Sprite) continue;
          child.visible = false;
        }
        target.container.add(normalized);
        loaded.push(slot);
      } catch {
        // Keep sculpted procedural fallback silently if a .glb asset fails to load
      }
    })
  );

  return loaded;
}
