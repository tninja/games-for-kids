// Three.js Bright Sunlit Isometric Miniature Diorama 3D renderer.
// Warm sunlit ceramic tabletop, oak rim, curved metallic rail tracks, tactile miniature buildings
// with real PCFSoftShadowMap daylight shadows, gliding 3D Request Capsules, and projected speech bubbles.

import * as THREE from "three";
import { STATION_META, t } from "../content/i18n";
import type { DioramaRenderState, TrackShape, TrackSlot } from "../types";
import {
  DAYLIGHT,
  type RendererAdapter,
  type RendererCallbacks,
  sampleTrackPoint,
  threatColorNum,
} from "./adapter";

export function isWebGLAvailable(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

function createCeramicTileTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#fffbf2";
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = "rgba(148, 122, 92, 0.14)";
    ctx.lineWidth = 2;
    for (let i = 0; i <= 256; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 256);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(256, i);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 3);
  return tex;
}

export class DaylightRenderer3D implements RendererAdapter {
  public readonly mode = "3d" as const;
  private container: HTMLElement | null = null;
  private overlay: HTMLDivElement | null = null;
  private callbacks: RendererCallbacks;
  private state: DioramaRenderState | null = null;

  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;

  private trackGroup = new THREE.Group();
  private slotsGroup = new THREE.Group();
  private dynamicGroup = new THREE.Group();
  private pickables: THREE.Object3D[] = [];
  private padRings: THREE.Mesh[] = [];
  private labelTargets: Array<{ el: HTMLDivElement; world: THREE.Vector3 }> = [];

  private builtTrackShape: TrackShape | null = null;
  private lastSlotsKey = "";

  private rafId = 0;
  private elapsed = 0;
  private lastTime = 0;
  private yaw = 0.0;
  private pitch = 0.78;
  private radius = 11.4;
  private dragging = false;
  private moved = false;
  private dragX = 0;
  private dragY = 0;

  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();
  private boundDown: ((e: PointerEvent) => void) | null = null;
  private boundMove: ((e: PointerEvent) => void) | null = null;
  private boundUp: ((e: PointerEvent) => void) | null = null;
  private boundWheel: ((e: WheelEvent) => void) | null = null;

  constructor(callbacks: RendererCallbacks) {
    this.callbacks = callbacks;
  }

  public async mount(container: HTMLElement): Promise<boolean> {
    if (!isWebGLAvailable()) return false;
    this.container = container;
    container.replaceChildren();
    container.style.position = "relative";

    const width = Math.max(320, container.clientWidth);
    const height = Math.max(280, container.clientHeight);

    try {
      const renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      container.appendChild(renderer.domElement);
      renderer.domElement.style.display = "block";
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(DAYLIGHT.bgCream);

      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);
      this.renderer = renderer;
      this.scene = scene;
      this.camera = camera;
      this.updateCamera();

      // Warm morning studio lighting with soft daylight cast shadows
      scene.add(new THREE.HemisphereLight(0xfffdf7, 0xd8c7af, 1.05));
      const sun = new THREE.DirectionalLight(0xfff4e0, 1.35);
      sun.position.set(7, 13, 6);
      sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024);
      sun.shadow.camera.near = 2;
      sun.shadow.camera.far = 32;
      sun.shadow.camera.left = -8.5;
      sun.shadow.camera.right = 8.5;
      sun.shadow.camera.top = 6;
      sun.shadow.camera.bottom = -6;
      sun.shadow.bias = -0.001;
      scene.add(sun);

      this.buildDioramaTable(scene);
      scene.add(this.trackGroup);
      scene.add(this.slotsGroup);
      scene.add(this.dynamicGroup);

      const overlay = document.createElement("div");
      overlay.className = "diorama-overlay-3d";
      container.appendChild(overlay);
      this.overlay = overlay;

      this.bindControls(renderer.domElement);
      this.lastTime = performance.now();
      this.startLoop();
      if (this.state) this.syncScene(this.state);
      return true;
    } catch {
      this.dispose();
      return false;
    }
  }

  public update(state: DioramaRenderState): void {
    this.state = state;
    if (this.scene) {
      this.syncScene(state);
    }
  }

  public resize(): void {
    if (!this.container || !this.renderer || !this.camera) return;
    const width = Math.max(320, this.container.clientWidth);
    const height = Math.max(280, this.container.clientHeight);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  public dispose(): void {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    if (this.renderer) {
      const dom = this.renderer.domElement;
      if (this.boundDown) dom.removeEventListener("pointerdown", this.boundDown);
      if (this.boundMove) window.removeEventListener("pointermove", this.boundMove);
      if (this.boundUp) window.removeEventListener("pointerup", this.boundUp);
      if (this.boundWheel) dom.removeEventListener("wheel", this.boundWheel);
      this.renderer.dispose();
    }
    if (this.container) this.container.replaceChildren();
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.overlay = null;
    this.container = null;
  }

  private toWorld(pt: { x: number; z: number }, y = 0): THREE.Vector3 {
    return new THREE.Vector3(pt.x * 5.8, y, pt.z * 5.0);
  }

  private buildDioramaTable(scene: THREE.Scene): void {
    const tileTex = createCeramicTileTexture();
    // Main sculpted ceramic architectural table
    const table = new THREE.Mesh(
      new THREE.BoxGeometry(13.0, 0.5, 7.2),
      new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.72, metalness: 0.04 }),
    );
    table.position.y = -0.25;
    table.receiveShadow = true;
    scene.add(table);

    // Warm oak rim trim
    const rim = new THREE.Mesh(
      new THREE.BoxGeometry(13.5, 0.36, 7.7),
      new THREE.MeshStandardMaterial({ color: DAYLIGHT.woodRim, roughness: 0.65 }),
    );
    rim.position.y = -0.35;
    rim.receiveShadow = true;
    scene.add(rim);

    // Decorative miniature sage trees in table corners for warm architectural diorama charm
    const corners: Array<[number, number]> = [
      [-5.6, -2.8],
      [-5.2, 2.7],
      [5.6, -2.7],
      [5.4, 2.8],
    ];
    for (const [cx, cz] of corners) {
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.1, 0.36, 8),
        new THREE.MeshStandardMaterial({ color: 0x9c7450, roughness: 0.8 }),
      );
      trunk.position.set(cx, 0.18, cz);
      trunk.castShadow = true;
      scene.add(trunk);

      const foliage = new THREE.Mesh(
        new THREE.ConeGeometry(0.36, 0.88, 7),
        new THREE.MeshStandardMaterial({ color: 0x4ca97c, roughness: 0.7 }),
      );
      foliage.position.set(cx, 0.72, cz);
      foliage.castShadow = true;
      scene.add(foliage);
    }
  }

  private rebuildTrack(shape: TrackShape): void {
    this.trackGroup.clear();
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 48; i += 1) {
      pts.push(this.toWorld(sampleTrackPoint(shape, i / 48), 0.06));
    }
    const curve = new THREE.CatmullRomCurve3(pts);

    // Recessed sandstone roadbed ribbon
    const bed = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 64, 0.34, 8, false),
      new THREE.MeshStandardMaterial({ color: DAYLIGHT.railBed, roughness: 0.85 }),
    );
    bed.scale.y = 0.22;
    bed.receiveShadow = true;
    this.trackGroup.add(bed);

    // Steel center monorail
    const rail = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 64, 0.07, 8, false),
      new THREE.MeshStandardMaterial({ color: DAYLIGHT.railSteel, metalness: 0.55, roughness: 0.3 }),
    );
    rail.position.y = 0.07;
    rail.castShadow = true;
    this.trackGroup.add(rail);

    // Intake & Delivery Miniature Portals
    const startP = pts[0];
    const endP = pts[pts.length - 1];
    this.addMiniPortal(startP, DAYLIGHT.cobalt);
    this.addMiniPortal(endP, DAYLIGHT.emerald);
  }

  private addMiniPortal(pos: THREE.Vector3, color: number): void {
    const arch = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.9, 1.15),
      new THREE.MeshStandardMaterial({ color, roughness: 0.38, metalness: 0.12 }),
    );
    arch.position.set(pos.x, 0.45, pos.z);
    arch.castShadow = true;
    arch.receiveShadow = true;
    this.trackGroup.add(arch);

    const roof = new THREE.Mesh(
      new THREE.BoxGeometry(0.88, 0.16, 1.28),
      new THREE.MeshStandardMaterial({ color: 0xfffaf0, roughness: 0.5 }),
    );
    roof.position.set(pos.x, 0.96, pos.z);
    roof.castShadow = true;
    this.trackGroup.add(roof);
  }

  private rebuildSlots(st: DioramaRenderState): void {
    this.slotsGroup.clear();
    this.padRings = [];
    this.pickables = [];

    for (const slot of st.runtime.slots) {
      const pos = this.toWorld(sampleTrackPoint(st.stage.trackShape, slot.progress), 0);
      const selected = st.selectedSlotId === slot.id;
      this.addSlotDiorama(slot, pos, selected);
    }
  }

  private addSlotDiorama(slot: TrackSlot, pos: THREE.Vector3, selected: boolean): void {
    const meta = STATION_META[slot.stationKind];
    if (!slot.built) {
      // Sunlit amber construction pad
      const pad = new THREE.Mesh(
        new THREE.CylinderGeometry(0.76, 0.82, 0.12, 24),
        new THREE.MeshStandardMaterial({ color: 0xfef0c7, roughness: 0.7 }),
      );
      pad.position.set(pos.x, 0.06, pos.z);
      pad.receiveShadow = true;
      pad.userData = { pickKind: "slot", pickId: slot.id };
      this.slotsGroup.add(pad);
      this.pickables.push(pad);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.74, 0.06, 10, 28),
        new THREE.MeshStandardMaterial({ color: selected ? DAYLIGHT.inkDark : DAYLIGHT.amber, roughness: 0.4 }),
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.set(pos.x, 0.16, pos.z);
      ring.userData = { pickKind: "slot", pickId: slot.id };
      this.slotsGroup.add(ring);
      this.padRings.push(ring);
      this.pickables.push(ring);
      return;
    }

    // Built sculptural miniature station building straddling the track!
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(0.84, 0.92, 0.18, 8),
      new THREE.MeshStandardMaterial({ color: 0xfffaf0, roughness: 0.55 }),
    );
    base.position.set(pos.x, 0.09, pos.z);
    base.receiveShadow = true;
    base.userData = { pickKind: "slot", pickId: slot.id };
    this.slotsGroup.add(base);
    this.pickables.push(base);

    // Side pillars + overhead bridge roof so capsules roll right THROUGH the station!
    const bodyMat = new THREE.MeshStandardMaterial({
      color: meta.colorNum,
      roughness: 0.35,
      metalness: 0.15,
    });
    for (const side of [-0.62, 0.62]) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.15, 0.32), bodyMat);
      pillar.position.set(pos.x, 0.65, pos.z + side);
      pillar.castShadow = true;
      pillar.userData = { pickKind: "slot", pickId: slot.id };
      this.slotsGroup.add(pillar);
      this.pickables.push(pillar);
    }

    const roof = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.28, 1.65), bodyMat);
    roof.position.set(pos.x, 1.32, pos.z);
    roof.castShadow = true;
    roof.userData = { pickKind: "slot", pickId: slot.id };
    this.slotsGroup.add(roof);
    this.pickables.push(roof);

    // Signature architectural topper (Dome / Beacon / Red Shunt Lever / Shield Spire)
    let topperGeo: THREE.BufferGeometry = new THREE.OctahedronGeometry(0.28, 0);
    if (slot.stationKind === "judge_observatory" || slot.stationKind === "memory_vault") {
      topperGeo = new THREE.SphereGeometry(0.32, 16, 12);
    } else if (slot.stationKind === "shunt_lever") {
      topperGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.72, 10);
    }
    const topper = new THREE.Mesh(
      topperGeo,
      new THREE.MeshStandardMaterial({
        color: selected ? 0x111827 : 0xfffaf0,
        roughness: 0.3,
        metalness: 0.25,
      }),
    );
    topper.position.set(pos.x, 1.72, pos.z);
    topper.castShadow = true;
    topper.userData = { pickKind: "slot", pickId: slot.id };
    this.slotsGroup.add(topper);
    this.pickables.push(topper);
  }

  private syncScene(st: DioramaRenderState): void {
    if (this.builtTrackShape !== st.stage.trackShape) {
      this.builtTrackShape = st.stage.trackShape;
      this.rebuildTrack(st.stage.trackShape);
    }

    const slotsKey = `${st.stage.id}|${st.selectedSlotId}|${st.runtime.slots.map((s) => `${s.id}:${s.built ? 1 : 0}`).join(",")}`;
    if (slotsKey !== this.lastSlotsKey) {
      this.lastSlotsKey = slotsKey;
      this.rebuildSlots(st);
    }

    // Update dynamic capsules, particles & crisp HTML labels
    this.dynamicGroup.clear();
    this.labelTargets = [];
    if (this.overlay) this.overlay.replaceChildren();

    // Remove previous capsule pickables while keeping slot pickables
    this.pickables = this.pickables.filter((o) => (o.userData as { pickKind?: string }).pickKind === "slot");

    // Slot labels
    for (const slot of st.runtime.slots) {
      const pos = this.toWorld(sampleTrackPoint(st.stage.trackShape, slot.progress), slot.built ? 2.15 : 0.75);
      if (this.overlay) {
        const el = document.createElement("div");
        el.className = `diorama-tag ${slot.built ? "is-built" : "is-pad"}`;
        el.textContent = slot.built ? `✓ ${t(slot.label, st.lang)}` : `+ ${t(slot.label, st.lang)}`;
        this.overlay.appendChild(el);
        this.labelTargets.push({ el, world: pos });
      }
    }

    // Live moving & crashed Request Capsules
    for (const cap of st.runtime.capsules) {
      const pos = this.toWorld(sampleTrackPoint(st.stage.trackShape, cap.progress), 0.36);
      const bob = cap.status === "moving" ? Math.sin(this.elapsed * 9 + cap.spawnTick) * 0.06 : 0;
      pos.y += bob;
      const col = cap.status === "crashed" ? DAYLIGHT.coral : threatColorNum(cap.threat);

      const mesh = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.2, 0.32, 8, 14),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.3, metalness: 0.12 }),
      );
      mesh.rotation.z = Math.PI / 2;
      mesh.position.copy(pos);
      mesh.castShadow = true;
      mesh.userData = { pickKind: "capsule", pickId: cap.id };
      this.dynamicGroup.add(mesh);
      this.pickables.push(mesh);

      if (cap.threat !== "normal" || cap.status === "crashed") {
        if (this.overlay) {
          const el = document.createElement("div");
          el.className = `diorama-bubble ${cap.status === "crashed" ? "is-crash" : ""}`;
          el.textContent =
            cap.status === "crashed"
              ? `🔍 ${t(cap.label, st.lang)}`
              : t(cap.label, st.lang);
          this.overlay.appendChild(el);
          this.labelTargets.push({ el, world: new THREE.Vector3(pos.x, pos.y + 0.65, pos.z) });
        }
      }
    }

    // Particle rings / smoke puffs
    for (const p of st.runtime.particles) {
      const pos = this.toWorld(sampleTrackPoint(st.stage.trackShape, p.progress), 0.5 + (1 - p.life) * 0.9);
      let pCol = DAYLIGHT.emerald;
      if (p.kind === "smoke") pCol = DAYLIGHT.smoke;
      else if (p.kind === "shield") pCol = DAYLIGHT.cobalt;
      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.18 + (1 - p.life) * 0.25, 10, 10),
        new THREE.MeshBasicMaterial({ color: pCol, transparent: true, opacity: p.life * 0.75 }),
      );
      sphere.position.copy(pos);
      this.dynamicGroup.add(sphere);
    }
  }

  private updateCamera(): void {
    if (!this.camera) return;
    const x = Math.sin(this.yaw) * Math.cos(this.pitch) * this.radius;
    const y = Math.sin(this.pitch) * this.radius;
    const z = Math.cos(this.yaw) * Math.cos(this.pitch) * this.radius;
    this.camera.position.set(x, y, z);
    this.camera.lookAt(0, 0.2, 0);
  }

  private bindControls(dom: HTMLCanvasElement): void {
    this.boundDown = (e: PointerEvent) => {
      this.dragging = true;
      this.moved = false;
      this.dragX = e.clientX;
      this.dragY = e.clientY;
    };
    this.boundMove = (e: PointerEvent) => {
      if (!this.dragging) return;
      const dx = e.clientX - this.dragX;
      const dy = e.clientY - this.dragY;
      if (Math.hypot(dx, dy) > 4) this.moved = true;
      this.dragX = e.clientX;
      this.dragY = e.clientY;
      this.yaw = Math.max(-0.95, Math.min(0.95, this.yaw - dx * 0.006));
      this.pitch = Math.max(0.38, Math.min(1.22, this.pitch + dy * 0.005));
      this.updateCamera();
    };
    this.boundUp = (e: PointerEvent) => {
      if (this.dragging && !this.moved) this.pickAt(e);
      this.dragging = false;
    };
    this.boundWheel = (e: WheelEvent) => {
      e.preventDefault();
      this.radius = Math.max(7.2, Math.min(17, this.radius + e.deltaY * 0.008));
      this.updateCamera();
    };
    dom.addEventListener("pointerdown", this.boundDown);
    window.addEventListener("pointermove", this.boundMove);
    window.addEventListener("pointerup", this.boundUp);
    dom.addEventListener("wheel", this.boundWheel, { passive: false });
  }

  private pickAt(e: PointerEvent): void {
    if (!this.renderer || !this.camera) return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.pickables, false);
    if (hits.length === 0) {
      this.callbacks.onClearSelection();
      return;
    }
    const data = hits[0].object.userData as { pickKind?: string; pickId?: string };
    if (data.pickKind === "capsule" && data.pickId) {
      this.callbacks.onSelectCapsule(data.pickId);
    } else if (data.pickKind === "slot" && data.pickId) {
      this.callbacks.onSelectSlot(data.pickId);
    }
  }

  private startLoop(): void {
    const frame = (now: number): void => {
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
      this.lastTime = now;
      this.elapsed += dt;

      for (const ring of this.padRings) {
        const sc = 1 + Math.sin(this.elapsed * 4.5) * 0.09;
        ring.scale.set(sc, sc, 1);
      }

      if (this.renderer && this.scene && this.camera) {
        this.renderer.render(this.scene, this.camera);
        this.projectLabels();
      }
      this.rafId = requestAnimationFrame(frame);
    };
    this.rafId = requestAnimationFrame(frame);
  }

  private projectLabels(): void {
    if (!this.camera || !this.renderer) return;
    const w = this.renderer.domElement.clientWidth;
    const h = this.renderer.domElement.clientHeight;
    const proj = new THREE.Vector3();
    for (const item of this.labelTargets) {
      proj.copy(item.world).project(this.camera);
      if (proj.z > 1) {
        item.el.style.display = "none";
      } else {
        item.el.style.display = "block";
        const x = (proj.x * 0.5 + 0.5) * w;
        const y = (-proj.y * 0.5 + 0.5) * h;
        item.el.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
      }
    }
  }
}
