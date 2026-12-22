// Three.js Vertical 3-Tier Bioluminescent 3D Bio-Citadel renderer.
// Strata:
//   Y = +2.35 : Sky Governance Ring (crystalline Fitness Sentinel towers + pipeline aqueduct)
//   Y = +0.15 : Middle Reef Floating Quanta Districts (sculpted coral citadels, Sidecars, ACL shields, Conway team halos)
//   Y = -1.65 : Subterranean Root Layer (shared DB tangled roots, Expand/Contract dual roots, Data Mesh pools)
// Supports full interactive raycasting on both nodes & edges, smooth orbit/zoom, PBR procedural textures, Bloom, and graceful WebGL fallback.

import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { t } from "../content/i18n";
import { CONNASCENCE_WEIGHT } from "../engine/metrics";
import type { CitadelNode, CitadelRenderState } from "../types";
import {
  colorForEdgeKind,
  colorForNodeKind,
  PALETTE,
  type RendererAdapter,
  type RendererCallbacks,
  teamColor,
} from "./adapter";

export function isWebGLAvailable(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

function createCoralTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 256, 256);
    grad.addColorStop(0, "#d7eef4");
    grad.addColorStop(0.5, "#8ec5d6");
    grad.addColorStop(1, "#4e8da6");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    // Organic porous reef striations
    for (let i = 0; i < 180; i += 1) {
      const x = (i * 97) % 256;
      const y = (i * 53) % 256;
      const r = 2 + (i % 7);
      ctx.fillStyle = i % 3 === 0 ? "rgba(255,255,255,0.18)" : "rgba(8,34,52,0.18)";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createFloorCausticsTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#071e2d";
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = "rgba(82, 224, 212, 0.22)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 16; i += 1) {
      const cx = (i * 71) % 256;
      const cy = (i * 113) % 256;
      ctx.beginPath();
      ctx.arc(cx, cy, 24 + (i % 4) * 14, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

export class BioCitadelRenderer3D implements RendererAdapter {
  public readonly mode = "3d" as const;
  private container: HTMLElement | null = null;
  private labelOverlay: HTMLDivElement | null = null;
  private callbacks: RendererCallbacks;
  private state: CitadelRenderState | null = null;

  private renderer: THREE.WebGLRenderer | null = null;
  private composer: EffectComposer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;

  private dynamicGroup = new THREE.Group();
  private packetGroup = new THREE.Group();
  private planktonPoints: THREE.Points | null = null;
  private coralTex: THREE.CanvasTexture | null = null;

  private pickables: THREE.Object3D[] = [];
  private crisisRings: THREE.Mesh[] = [];
  private animatedPackets: Array<{
    mesh: THREE.Mesh;
    curve: THREE.QuadraticBezierCurve3;
    speed: number;
    offset: number;
  }> = [];
  private labelTargets: Array<{ el: HTMLDivElement; worldPos: THREE.Vector3 }> = [];

  private rafId = 0;
  private elapsed = 0;
  private lastTime = 0;

  // Spherical orbit camera state
  private theta = 0.52;
  private phi = 1.04;
  private radius = 9.4;
  private dragging = false;
  private dragMoved = false;
  private lastPointer = { x: 0, y: 0 };

  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();

  private boundPointerDown: ((e: PointerEvent) => void) | null = null;
  private boundPointerMove: ((e: PointerEvent) => void) | null = null;
  private boundPointerUp: ((e: PointerEvent) => void) | null = null;
  private boundWheel: ((e: WheelEvent) => void) | null = null;

  constructor(callbacks: RendererCallbacks) {
    this.callbacks = callbacks;
  }

  public async mount(container: HTMLElement): Promise<boolean> {
    if (!isWebGLAvailable()) return false;
    this.container = container;
    container.replaceChildren();
    container.style.position = "relative";

    const w = Math.max(320, container.clientWidth || 900);
    const h = Math.max(240, container.clientHeight || 560);

    try {
      this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    } catch {
      return false;
    }

    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
    this.renderer.domElement.style.display = "block";
    container.appendChild(this.renderer.domElement);

    // Crisp screen-projected HTML label overlay
    this.labelOverlay = document.createElement("div");
    this.labelOverlay.className = "citadel-3d-labels";
    container.appendChild(this.labelOverlay);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(PALETTE.deepSea);
    this.scene.fog = new THREE.FogExp2(PALETTE.deepSea, 0.042);

    this.camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 60);
    this.syncCamera();

    // Reef 3-point lighting + subterranean amber uplight
    const hemi = new THREE.HemisphereLight(0x88f2ff, 0x10283d, 0.95);
    const keyLight = new THREE.DirectionalLight(0xdaf9ff, 1.35);
    keyLight.position.set(5, 9, 6);
    const rimLight = new THREE.DirectionalLight(0x4be3c1, 0.85);
    rimLight.position.set(-6, 4, -5);
    const rootLight = new THREE.PointLight(0xffa94d, 1.4, 14);
    rootLight.position.set(0, -3.2, 0);
    this.scene.add(hemi, keyLight, rimLight, rootLight);

    this.coralTex = createCoralTexture();
    const floorTex = createFloorCausticsTexture();

    // Subterranean reef basin floor (Y = -2.35)
    const floorGeo = new THREE.CircleGeometry(7.2, 48);
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.78,
      metalness: 0.12,
      emissive: 0x082638,
      emissiveIntensity: 0.45,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.35;
    this.scene.add(floor);

    // Subtle translucent stratum plane separating mid reef & subterranean roots
    const waterPlane = new THREE.Mesh(
      new THREE.RingGeometry(0.6, 5.2, 48),
      new THREE.MeshBasicMaterial({
        color: 0x1d6882,
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
      }),
    );
    waterPlane.rotation.x = -Math.PI / 2;
    waterPlane.position.y = -0.82;
    this.scene.add(waterPlane);

    // Drifting bioluminescent plankton field
    const pCount = 140;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i += 1) {
      pPos[i * 3] = (((i * 73) % 100) / 100 - 0.5) * 14;
      pPos[i * 3 + 1] = (((i * 41) % 100) / 100 - 0.4) * 7.5;
      pPos[i * 3 + 2] = (((i * 89) % 100) / 100 - 0.5) * 14;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    this.planktonPoints = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        color: 0x7ef9ff,
        size: 0.08,
        transparent: true,
        opacity: 0.58,
      }),
    );
    this.scene.add(this.planktonPoints);

    this.scene.add(this.dynamicGroup, this.packetGroup);

    // Post-processing subtle bioluminescent bloom
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    const bloom = new UnrealBloomPass(new THREE.Vector2(w, h), 0.38, 0.55, 0.52);
    this.composer.addPass(bloom);

    this.attachInputListeners(this.renderer.domElement);

    if (this.state) {
      this.rebuildScene();
    }

    this.lastTime = performance.now();
    const animate = (now: number): void => {
      this.rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;
      this.elapsed += dt;
      this.tickAnimations(dt);
      this.composer?.render();
      this.syncLabels();
    };
    this.rafId = requestAnimationFrame(animate);
    return true;
  }

  private attachInputListeners(dom: HTMLElement): void {
    this.boundPointerDown = (e: PointerEvent) => {
      this.dragging = true;
      this.dragMoved = false;
      this.lastPointer = { x: e.clientX, y: e.clientY };
    };
    this.boundPointerMove = (e: PointerEvent) => {
      if (!this.dragging) return;
      const dx = e.clientX - this.lastPointer.x;
      const dy = e.clientY - this.lastPointer.y;
      if (Math.abs(dx) + Math.abs(dy) > 3) this.dragMoved = true;
      this.lastPointer = { x: e.clientX, y: e.clientY };
      this.theta -= dx * 0.0075;
      this.phi = Math.max(0.32, Math.min(1.42, this.phi - dy * 0.0065));
      this.syncCamera();
    };
    this.boundPointerUp = (e: PointerEvent) => {
      const wasClick = this.dragging && !this.dragMoved;
      this.dragging = false;
      if (wasClick) {
        this.performRaycast(e);
      }
    };
    this.boundWheel = (e: WheelEvent) => {
      e.preventDefault();
      this.radius = Math.max(5.2, Math.min(15.5, this.radius + e.deltaY * 0.006));
      this.syncCamera();
    };

    dom.addEventListener("pointerdown", this.boundPointerDown);
    window.addEventListener("pointermove", this.boundPointerMove);
    window.addEventListener("pointerup", this.boundPointerUp);
    dom.addEventListener("wheel", this.boundWheel, { passive: false });
  }

  private syncCamera(): void {
    if (!this.camera) return;
    const x = this.radius * Math.sin(this.phi) * Math.sin(this.theta);
    const y = this.radius * Math.cos(this.phi);
    const z = this.radius * Math.sin(this.phi) * Math.cos(this.theta);
    this.camera.position.set(x, y + 0.15, z);
    this.camera.lookAt(0, 0.1, 0);
  }

  private performRaycast(e: PointerEvent): void {
    if (!this.renderer || !this.camera) return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.pickables, true);
    if (hits.length === 0) {
      this.callbacks.onClearSelection();
      return;
    }
    let cur: THREE.Object3D | null = hits[0].object;
    while (cur) {
      if (cur.userData?.nodeId) {
        this.callbacks.onSelectNode(String(cur.userData.nodeId));
        return;
      }
      if (cur.userData?.edgeId) {
        this.callbacks.onSelectEdge(String(cur.userData.edgeId));
        return;
      }
      cur = cur.parent;
    }
  }

  private nodeWorldPos(node: CitadelNode): THREE.Vector3 {
    const y = node.layer === "root" ? -1.65 : 0.15;
    return new THREE.Vector3(node.pos.x * 3.3, y, node.pos.z * 2.75);
  }

  public update(state: CitadelRenderState): void {
    this.state = state;
    if (this.scene) {
      this.rebuildScene();
    }
  }

  private clearGroup(group: THREE.Group): void {
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
      child.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) {
          (obj as THREE.Mesh).geometry.dispose();
        }
        const mat = (obj as THREE.Mesh).material;
        if (Array.isArray(mat)) {
          for (const m of mat) m.dispose();
        } else if (mat) {
          mat.dispose();
        }
      });
    }
  }

  private rebuildScene(): void {
    if (!this.state || !this.labelOverlay) return;
    const state = this.state;

    this.clearGroup(this.dynamicGroup);
    this.clearGroup(this.packetGroup);
    this.pickables = [];
    this.crisisRings = [];
    this.animatedPackets = [];
    this.labelTargets = [];
    this.labelOverlay.replaceChildren();

    const nodeMap = new Map<string, CitadelNode>();
    for (const n of state.topology.nodes) nodeMap.set(n.id, n);

    const cycleNodes = new Set<string>();
    for (const cyc of state.metrics.cycles) {
      for (const id of cyc) cycleNodes.add(id);
    }

    // ---------- TIER 1: SKY GOVERNANCE RING (Y = +2.35) ----------
    const skyRing = new THREE.Mesh(
      new THREE.TorusGeometry(3.25, 0.045, 12, 64),
      new THREE.MeshStandardMaterial({
        color: 0x3ef2a5,
        emissive: 0x1b7a5a,
        emissiveIntensity: 0.7,
        roughness: 0.3,
        metalness: 0.5,
      }),
    );
    skyRing.rotation.x = Math.PI / 2;
    skyRing.position.y = 2.35;
    this.dynamicGroup.add(skyRing);

    // Parallel fan-out pipeline arc when enabled
    if (state.topology.pipeline.fanOutParallel) {
      const fanRing = new THREE.Mesh(
        new THREE.TorusGeometry(3.55, 0.025, 8, 64),
        new THREE.MeshBasicMaterial({ color: PALETTE.sidecarCyan, transparent: true, opacity: 0.55 }),
      );
      fanRing.rotation.x = Math.PI / 2;
      fanRing.position.y = 2.48;
      this.dynamicGroup.add(fanRing);
    }

    const sCount = Math.max(1, state.topology.sentinels.length);
    for (let i = 0; i < state.topology.sentinels.length; i += 1) {
      const s = state.topology.sentinels[i];
      const ang = (Math.PI * 2 * i) / sCount + 0.3;
      const sx = Math.cos(ang) * 3.25;
      const sz = Math.sin(ang) * 3.25;
      const col = s.enabled ? PALETTE.sentinelEmerald : PALETTE.sentinelOff;
      const spire = new THREE.Mesh(
        new THREE.OctahedronGeometry(s.enabled ? 0.24 : 0.16, 0),
        new THREE.MeshStandardMaterial({
          color: col,
          emissive: col,
          emissiveIntensity: s.enabled ? 0.85 : 0.12,
          roughness: 0.25,
          metalness: 0.4,
        }),
      );
      spire.position.set(sx, 2.35, sz);
      this.dynamicGroup.add(spire);
    }

    // ---------- TIER 2 & TIER 3: SCULPTED CORAL NODES & ROOT BASINS ----------
    for (const node of state.topology.nodes) {
      const pos = this.nodeWorldPos(node);
      const col = colorForNodeKind(node.kind);
      const selected = state.selectedNodeId === node.id;

      const group = new THREE.Group();
      group.position.copy(pos);
      group.userData = { nodeId: node.id };

      // Terraced floating reef base platform
      let baseRadius = 0.64;
      if (node.kind === "monolith") baseRadius = 0.88;
      else if (node.layer === "root") baseRadius = 0.72;
      const platform = new THREE.Mesh(
        new THREE.CylinderGeometry(baseRadius, baseRadius * 0.72, 0.22, node.layer === "root" ? 6 : 16),
        new THREE.MeshStandardMaterial({
          map: this.coralTex,
          color: node.layer === "root" ? 0x3b2a1d : 0x1e4a63,
          roughness: 0.68,
          metalness: 0.15,
        }),
      );
      platform.position.y = -0.15;
      group.add(platform);

      // Team Guild Conway Ring around platform
      const tRing = new THREE.Mesh(
        new THREE.RingGeometry(baseRadius + 0.08, baseRadius + 0.17, 28),
        new THREE.MeshBasicMaterial({
          color: teamColor(node.teamId),
          transparent: true,
          opacity: 0.62,
          side: THREE.DoubleSide,
        }),
      );
      tRing.rotation.x = -Math.PI / 2;
      tRing.position.y = -0.22;
      group.add(tRing);

      const coreMat = new THREE.MeshStandardMaterial({
        map: this.coralTex,
        color: col,
        emissive: col,
        emissiveIntensity: selected ? 0.65 : 0.28,
        roughness: 0.36,
        metalness: 0.18,
      });

      // Distinct architectural silhouettes by NodeKind (never crude flat boxes)
      if (node.layer === "root") {
        // Subterranean root crystal cluster
        const mainCrystal = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.38, 0.72, 6), coreMat);
        mainCrystal.position.y = 0.26;
        group.add(mainCrystal);
        for (let k = 0; k < 3; k += 1) {
          const ang = (Math.PI * 2 * k) / 3;
          const shard = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.48, 5), coreMat);
          shard.position.set(Math.cos(ang) * 0.32, 0.14, Math.sin(ang) * 0.32);
          shard.rotation.z = Math.cos(ang) * 0.25;
          group.add(shard);
        }
      } else if (node.kind === "monolith") {
        // Heavy multi-dome coral fortress
        const dome = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55, 1), coreMat);
        dome.position.y = 0.34;
        group.add(dome);
        for (let k = 0; k < 4; k += 1) {
          const ang = (Math.PI / 2) * k + 0.4;
          const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.64, 10), coreMat);
          turret.position.set(Math.cos(ang) * 0.44, 0.28, Math.sin(ang) * 0.44);
          group.add(turret);
        }
      } else if (node.kind === "gateway") {
        // Illuminated prism spire
        const spire = new THREE.Mesh(new THREE.OctahedronGeometry(0.46, 0), coreMat);
        spire.position.y = 0.45;
        group.add(spire);
      } else {
        // Sculpted tiered reef tower (pearl dome + glowing crown)
        const body = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.42, 0.56, 14), coreMat);
        body.position.y = 0.24;
        const crown = new THREE.Mesh(
          new THREE.SphereGeometry(0.26, 16, 12),
          new THREE.MeshStandardMaterial({
            color: PALETTE.coralPearl,
            emissive: col,
            emissiveIntensity: 0.45,
            roughness: 0.22,
          }),
        );
        crown.position.y = 0.56;
        group.add(body, crown);
      }

      // Translucent Sidecar / Service Mesh glass dome
      if (node.hasSidecar || node.hasServiceMesh) {
        const glass = new THREE.Mesh(
          new THREE.SphereGeometry(baseRadius * 0.92, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.58),
          new THREE.MeshPhysicalMaterial({
            color: PALETTE.sidecarCyan,
            transparent: true,
            opacity: 0.26,
            roughness: 0.1,
            metalness: 0.1,
          }),
        );
        glass.position.y = 0.02;
        group.add(glass);
      }

      // Golden hexagonal ACL barrier ring
      if (node.hasAcl) {
        const aclRing = new THREE.Mesh(
          new THREE.TorusGeometry(baseRadius + 0.14, 0.04, 8, 6),
          new THREE.MeshStandardMaterial({
            color: PALETTE.aclGold,
            emissive: PALETTE.aclGold,
            emissiveIntensity: 0.7,
          }),
        );
        aclRing.rotation.x = Math.PI / 2;
        aclRing.position.y = 0.28;
        group.add(aclRing);
      }

      // Crimson antipattern spore nodes
      if (node.antipattern !== "none") {
        const sporeMat = new THREE.MeshStandardMaterial({
          color: PALETTE.dangerCrimson,
          emissive: PALETTE.dangerCrimson,
          emissiveIntensity: 0.9,
        });
        for (let k = 0; k < 5; k += 1) {
          const ang = (Math.PI * 2 * k) / 5;
          const spore = new THREE.Mesh(new THREE.IcosahedronGeometry(0.11, 0), sporeMat);
          spore.position.set(Math.cos(ang) * 0.52, 0.42 + (k % 2) * 0.18, Math.sin(ang) * 0.52);
          group.add(spore);
        }
      }

      // Pulsing amber crisis inspection ring
      if (node.crisisTarget && !node.inspected) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(baseRadius + 0.28, 0.045, 10, 32),
          new THREE.MeshBasicMaterial({ color: PALETTE.crisisAmber, transparent: true, opacity: 0.9 }),
        );
        ring.rotation.x = Math.PI / 2;
        ring.position.y = 0.12;
        group.add(ring);
        this.crisisRings.push(ring);
      }

      // Selection halo
      if (selected) {
        const selRing = new THREE.Mesh(
          new THREE.TorusGeometry(baseRadius + 0.22, 0.038, 10, 32),
          new THREE.MeshBasicMaterial({ color: 0xffffff }),
        );
        selRing.rotation.x = Math.PI / 2;
        selRing.position.y = 0.04;
        group.add(selRing);
      }

      this.dynamicGroup.add(group);
      this.pickables.push(group);

      // Floating HTML bilingual label synced via projection
      const lbl = document.createElement("div");
      lbl.className = `citadel-3d-tag${selected ? " is-selected" : ""}${node.crisisTarget && !node.inspected ? " is-crisis" : ""}`;
      const liveHealth = state.activeFrame?.nodeHealth[node.id] ?? node.health;
      const qSpan = document.createElement("span");
      qSpan.className = "tag-q";
      qSpan.textContent = node.quantumId.toUpperCase();
      const hpSpan = document.createElement("span");
      hpSpan.className = "tag-hp";
      hpSpan.textContent = `${liveHealth}%`;
      lbl.append(qSpan, document.createTextNode(` ${t(node.label, state.lang)} `), hpSpan);
      this.labelOverlay.appendChild(lbl);
      this.labelTargets.push({
        el: lbl,
        worldPos: new THREE.Vector3(pos.x, pos.y + 1.05, pos.z),
      });
    }

    // ---------- HYPHAE BRIDGES & SUBTERRANEAN ROOT TENDRILS ----------
    for (const edge of state.topology.edges) {
      const a = nodeMap.get(edge.from);
      const b = nodeMap.get(edge.to);
      if (!a || !b) continue;
      const pa = this.nodeWorldPos(a).add(new THREE.Vector3(0, 0.22, 0));
      const pb = this.nodeWorldPos(b).add(new THREE.Vector3(0, 0.22, 0));
      const mid = pa.clone().add(pb).multiplyScalar(0.5);
      mid.y += a.layer === b.layer ? 0.52 : 0.12;
      // Offset slightly horizontally so bidirectional edges separate cleanly
      const dir = pb.clone().sub(pa);
      const perp = new THREE.Vector3(-dir.z, 0, dir.x).normalize().multiplyScalar(0.28);
      mid.add(perp);

      const curve = new THREE.QuadraticBezierCurve3(pa, mid, pb);
      const inCycle = cycleNodes.has(edge.from) && cycleNodes.has(edge.to) && edge.kind !== "async_event";
      const col = inCycle ? PALETTE.dangerCrimson : colorForEdgeKind(edge.kind);
      const tubeRadius = 0.028 + Math.min(0.055, (CONNASCENCE_WEIGHT[edge.connascence] || 2) * 0.005);

      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 24, tubeRadius, 8, false),
        new THREE.MeshStandardMaterial({
          color: col,
          emissive: col,
          emissiveIntensity: state.selectedEdgeId === edge.id ? 0.95 : 0.45,
          transparent: true,
          opacity: 0.88,
        }),
      );
      tube.userData = { edgeId: edge.id };
      this.dynamicGroup.add(tube);
      this.pickables.push(tube);

      // Clickable midpoint orb for effortless edge picking in 3D
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(state.selectedEdgeId === edge.id ? 0.16 : 0.12, 12, 10),
        new THREE.MeshStandardMaterial({
          color: edge.crisisTarget && !edge.inspected ? PALETTE.crisisAmber : col,
          emissive: edge.crisisTarget && !edge.inspected ? PALETTE.crisisAmber : col,
          emissiveIntensity: 0.85,
        }),
      );
      orb.position.copy(curve.getPoint(0.5));
      orb.userData = { edgeId: edge.id };
      this.dynamicGroup.add(orb);
      this.pickables.push(orb);

      // Expand/Contract secondary emerald dual-root bridge
      if (
        (edge.kind === "shared_db" || a.layer === "root" || b.layer === "root") &&
        (state.topology.data.expandContractStage === "expand" ||
          state.topology.data.expandContractStage === "migrate")
      ) {
        const mid2 = pa.clone().add(pb).multiplyScalar(0.5).sub(perp.clone().multiplyScalar(1.4));
        const curve2 = new THREE.QuadraticBezierCurve3(pa, mid2, pb);
        const dualTube = new THREE.Mesh(
          new THREE.TubeGeometry(curve2, 20, 0.03, 8, false),
          new THREE.MeshBasicMaterial({ color: PALETTE.sentinelEmerald, transparent: true, opacity: 0.72 }),
        );
        this.dynamicGroup.add(dualTube);
      }

      // Animated pulse orb riding along the hypha
      const packet = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 10, 8),
        new THREE.MeshBasicMaterial({ color: 0xffffff }),
      );
      this.packetGroup.add(packet);
      this.animatedPackets.push({
        mesh: packet,
        curve,
        speed: 0.35 + (edge.id.charCodeAt(edge.id.length - 1) % 3) * 0.12,
        offset: (edge.id.charCodeAt(0) % 7) * 0.13,
      });
    }

    // Active simulation frame sky-to-node interceptor beams
    if (state.activeFrame) {
      for (const pulse of state.activeFrame.pulses) {
        const target = nodeMap.get(pulse.toId);
        if (!target) continue;
        const tp = this.nodeWorldPos(target).add(new THREE.Vector3(0, 0.45, 0));
        const skyStart = new THREE.Vector3(tp.x * 0.7, 2.35, tp.z * 0.7);
        const beamCurve = new THREE.QuadraticBezierCurve3(
          skyStart,
          skyStart.clone().lerp(tp, 0.5).add(new THREE.Vector3(0, 0.2, 0)),
          tp,
        );
        let beamCol = PALETTE.sidecarCyan;
        if (pulse.kind === "corruption") beamCol = PALETTE.dangerCrimson;
        else if (pulse.kind === "intercept") beamCol = PALETTE.sentinelEmerald;
        const beam = new THREE.Mesh(
          new THREE.TubeGeometry(beamCurve, 14, 0.032, 6, false),
          new THREE.MeshBasicMaterial({ color: beamCol, transparent: true, opacity: 0.7 }),
        );
        this.dynamicGroup.add(beam);
      }
    }
  }

  private tickAnimations(dt: number): void {
    if (this.planktonPoints) {
      this.planktonPoints.rotation.y += dt * 0.035;
    }
    const wave = 1 + 0.18 * Math.sin(this.elapsed * 4.2);
    for (const ring of this.crisisRings) {
      ring.scale.set(wave, wave, 1);
    }
    for (const p of this.animatedPackets) {
      const u = (this.elapsed * p.speed + p.offset) % 1;
      p.mesh.position.copy(p.curve.getPoint(u));
    }
  }

  private syncLabels(): void {
    if (!this.camera || !this.renderer || !this.labelOverlay) return;
    const w = this.renderer.domElement.clientWidth;
    const h = this.renderer.domElement.clientHeight;
    for (const item of this.labelTargets) {
      const proj = item.worldPos.clone().project(this.camera);
      if (proj.z > 1) {
        item.el.style.display = "none";
        continue;
      }
      const x = (proj.x * 0.5 + 0.5) * w;
      const y = (-proj.y * 0.5 + 0.5) * h;
      item.el.style.display = "block";
      item.el.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px) translate(-50%, -100%)`;
    }
  }

  public resize(): void {
    if (!this.container || !this.renderer || !this.camera || !this.composer) return;
    const w = Math.max(320, this.container.clientWidth || 900);
    const h = Math.max(240, this.container.clientHeight || 560);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.composer.setSize(w, h);
  }

  public dispose(): void {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    const dom = this.renderer?.domElement;
    if (dom && this.boundPointerDown) dom.removeEventListener("pointerdown", this.boundPointerDown);
    if (this.boundPointerMove) window.removeEventListener("pointermove", this.boundPointerMove);
    if (this.boundPointerUp) window.removeEventListener("pointerup", this.boundPointerUp);
    if (dom && this.boundWheel) dom.removeEventListener("wheel", this.boundWheel);

    this.clearGroup(this.dynamicGroup);
    this.clearGroup(this.packetGroup);
    this.coralTex?.dispose();
    this.renderer?.dispose();
    this.renderer = null;
    this.composer = null;
    this.scene = null;
    this.camera = null;
    if (this.container) {
      this.container.replaceChildren();
    }
  }
}
