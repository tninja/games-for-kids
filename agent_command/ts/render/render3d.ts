// Three.js Vertical 3-Stratum Orbital Command Station 3D renderer.
// Strata:
//   Y = +2.35 : Governance, Eval & Authority Plane (holographic radar rings, Emergency Shunt gates, Eval Microscope)
//   Y = +0.15 : Agent Execution & Sandbox Deck (sculpted octagonal cores, rotating Zero-Trust shields, MCP conduits)
//   Y = -1.65 : Signal, Memory & Inference Physics Matrix (stacked compute monoliths, RAG prisms, Digital Twin sphere)
// Supports full interactive raycasting on nodes & edges, smooth orbit/zoom, PBR textures, Bloom, and graceful fallback.

import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { t } from "../content/i18n";
import type { HubNode, HubRenderState } from "../types";
import {
  colorForEdgeKind,
  colorForNodeKind,
  PALETTE,
  type RendererAdapter,
  type RendererCallbacks,
  stratumColor,
} from "./adapter";

export function isWebGLAvailable(): boolean {
  if (typeof document === "undefined") {
    return false;
  }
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

function createCircuitTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#0b192e";
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = "rgba(56, 232, 255, 0.28)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 16; i += 1) {
      const x = (i * 47) % 256;
      const y = (i * 73) % 256;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, y);
      ctx.lineTo(256, y);
      ctx.stroke();
      ctx.fillStyle = "rgba(143, 123, 255, 0.35)";
      ctx.fillRect(x - 3, y - 3, 6, 6);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createDeckGridTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#061020";
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = "rgba(56, 232, 255, 0.16)";
    ctx.lineWidth = 1.5;
    for (let i = 0; i <= 256; i += 32) {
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
  tex.repeat.set(4, 4);
  return tex;
}

interface PacketTrack {
  mesh: THREE.Mesh;
  curve: THREE.QuadraticBezierCurve3;
  speed: number;
  offset: number;
}

export class OrbitalRenderer3D implements RendererAdapter {
  public readonly mode = "3d" as const;
  private container: HTMLElement | null = null;
  private labelOverlay: HTMLDivElement | null = null;
  private callbacks: RendererCallbacks;
  private state: HubRenderState | null = null;

  private renderer: THREE.WebGLRenderer | null = null;
  private composer: EffectComposer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;

  private dynamicGroup = new THREE.Group();
  private packetGroup = new THREE.Group();
  private starPoints: THREE.Points | null = null;
  private circuitTex: THREE.CanvasTexture | null = null;
  private orbitalRings: THREE.Mesh[] = [];
  private sandboxShields: THREE.Mesh[] = [];
  private crisisRings: THREE.Mesh[] = [];
  private pickables: THREE.Object3D[] = [];
  private packets: PacketTrack[] = [];
  private labelTargets: Array<{ el: HTMLDivElement; worldPos: THREE.Vector3 }> = [];

  private rafId = 0;
  private elapsed = 0;
  private lastTime = 0;
  private yaw = 0.25;
  private pitch = 0.34;
  private radius = 12.2;
  private dragging = false;
  private moved = false;
  private dragStartX = 0;
  private dragStartY = 0;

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
    if (!isWebGLAvailable()) {
      return false;
    }
    this.container = container;
    container.replaceChildren();
    container.style.position = "relative";

    const width = Math.max(320, container.clientWidth);
    const height = Math.max(300, container.clientHeight);

    try {
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      container.appendChild(renderer.domElement);
      renderer.domElement.style.display = "block";
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(PALETTE.spaceVoid);
      scene.fog = new THREE.FogExp2(PALETTE.spaceVoid, 0.028);

      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      this.renderer = renderer;
      this.scene = scene;
      this.camera = camera;
      this.updateCamera();

      // Lighting rig
      scene.add(new THREE.AmbientLight(0x88c8ff, 0.65));
      const keyLight = new THREE.DirectionalLight(0xcbeeff, 1.35);
      keyLight.position.set(6, 11, 8);
      scene.add(keyLight);
      const rimLight = new THREE.PointLight(0x38e8ff, 2.2, 24);
      rimLight.position.set(-7, 4, -5);
      scene.add(rimLight);
      const accentLight = new THREE.PointLight(0x8f7bff, 1.6, 22);
      accentLight.position.set(7, -3, 6);
      scene.add(accentLight);

      this.circuitTex = createCircuitTexture();
      this.buildStaticStation(scene);
      scene.add(this.dynamicGroup);
      scene.add(this.packetGroup);

      const composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      const bloom = new UnrealBloomPass(new THREE.Vector2(width, height), 0.42, 0.55, 0.65);
      composer.addPass(bloom);
      this.composer = composer;

      // Crisp HTML label overlay projected from 3D coordinates
      const overlay = document.createElement("div");
      overlay.className = "overlay-labels-3d";
      container.appendChild(overlay);
      this.labelOverlay = overlay;

      this.bindControls(renderer.domElement);
      this.lastTime = performance.now();
      this.startLoop();
      if (this.state) {
        this.rebuildDynamicScene(this.state);
      }
      return true;
    } catch {
      this.dispose();
      return false;
    }
  }

  public update(state: HubRenderState): void {
    this.state = state;
    if (this.scene) {
      this.rebuildDynamicScene(state);
    }
  }

  public resize(): void {
    if (!this.container || !this.renderer || !this.camera || !this.composer) {
      return;
    }
    const width = Math.max(320, this.container.clientWidth);
    const height = Math.max(300, this.container.clientHeight);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.composer.setSize(width, height);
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
    if (this.circuitTex) {
      this.circuitTex.dispose();
      this.circuitTex = null;
    }
    if (this.container) {
      this.container.replaceChildren();
    }
    this.renderer = null;
    this.composer = null;
    this.scene = null;
    this.camera = null;
    this.labelOverlay = null;
    this.container = null;
  }

  private buildStaticStation(scene: THREE.Scene): void {
    this.orbitalRings = [];
    const deckTex = createDeckGridTexture();

    // Base holographic command deck
    const baseDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(6.8, 7.1, 0.16, 48),
      new THREE.MeshStandardMaterial({
        map: deckTex,
        color: 0x163150,
        metalness: 0.65,
        roughness: 0.35,
        transparent: true,
        opacity: 0.85,
      }),
    );
    baseDisc.position.y = -2.35;
    scene.add(baseDisc);

    // Three luminous stratum orbital rings (Top Governance, Mid Execution, Base Foundation)
    const strataY: Array<{ y: number; r: number; col: number }> = [
      { y: 2.35, r: 5.5, col: stratumColor("governance") },
      { y: 0.15, r: 6.1, col: stratumColor("execution") },
      { y: -1.65, r: 6.4, col: stratumColor("foundation") },
    ];
    for (const s of strataY) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(s.r, 0.035, 12, 72),
        new THREE.MeshBasicMaterial({ color: s.col, transparent: true, opacity: 0.42 }),
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = s.y;
      scene.add(ring);
      this.orbitalRings.push(ring);
    }

    // Starfield particles
    const count = 240;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const angle = (i * 2.39996) % (Math.PI * 2);
      const dist = 10 + (i % 15) * 1.4;
      positions[i * 3] = Math.cos(angle) * dist;
      positions[i * 3 + 1] = ((i * 37) % 100) * 0.18 - 8.5;
      positions[i * 3 + 2] = Math.sin(angle) * dist;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0x93d8ff, size: 0.09, transparent: true, opacity: 0.65 });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);
    this.starPoints = stars;
  }

  private nodePosition(node: HubNode): THREE.Vector3 {
    let y = 0.15;
    if (node.stratum === "governance") {
      y = 2.35;
    } else if (node.stratum === "foundation") {
      y = -1.65;
    }
    return new THREE.Vector3(node.x * 5.2, y, node.y * 2.6);
  }

  private rebuildDynamicScene(st: HubRenderState): void {
    this.dynamicGroup.clear();
    this.packetGroup.clear();
    this.pickables = [];
    this.crisisRings = [];
    this.sandboxShields = [];
    this.packets = [];
    this.labelTargets = [];
    if (this.labelOverlay) {
      this.labelOverlay.replaceChildren();
    }

    const posMap = new Map<string, THREE.Vector3>();
    for (const node of st.topology.nodes) {
      const pos = this.nodePosition(node);
      posMap.set(node.id, pos);
      this.addNodeMesh(node, pos, st);
    }

    for (const edge of st.topology.edges) {
      const from = posMap.get(edge.from);
      const to = posMap.get(edge.to);
      if (!from || !to) {
        continue;
      }
      this.addEdgeMesh(edge.id, edge.kind, from, to, Boolean(edge.crisisTarget && !edge.inspected), st);
    }
  }

  private addNodeMesh(node: HubNode, pos: THREE.Vector3, st: HubRenderState): void {
    const col = colorForNodeKind(node.kind);
    const hasFault = Boolean(node.faultTag);
    const selected = st.selectedNodeId === node.id;

    let geo: THREE.BufferGeometry;
    if (node.kind === "governance_gate" || node.kind === "eval_judge") {
      geo = new THREE.OctahedronGeometry(0.56, 0);
    } else if (node.kind === "memory_store" || node.kind === "rag_index") {
      geo = new THREE.CylinderGeometry(0.46, 0.52, 0.82, 8);
    } else if (node.kind === "llm_core") {
      geo = new THREE.BoxGeometry(0.86, 0.72, 0.86);
    } else if (node.kind === "signal_twin") {
      geo = new THREE.IcosahedronGeometry(0.54, 1);
    } else {
      geo = new THREE.CylinderGeometry(0.54, 0.62, 0.52, 8);
    }

    const mat = new THREE.MeshStandardMaterial({
      map: this.circuitTex,
      color: hasFault ? PALETTE.crimsonFault : col,
      emissive: hasFault ? PALETTE.crimsonFault : col,
      emissiveIntensity: selected ? 0.85 : 0.36,
      metalness: 0.58,
      roughness: 0.28,
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(pos);
    mesh.userData = { pickKind: "node", pickId: node.id };
    this.dynamicGroup.add(mesh);
    this.pickables.push(mesh);

    // Pedestal ring
    const baseRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.68, 0.035, 10, 24),
      new THREE.MeshBasicMaterial({ color: selected ? 0xffffff : col, transparent: true, opacity: selected ? 0.95 : 0.5 }),
    );
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.set(pos.x, pos.y - 0.38, pos.z);
    this.dynamicGroup.add(baseRing);

    // Rotating Zero-Trust Sandbox hexagonal shield dome
    if (node.sandboxed) {
      const shield = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.92, 0),
        new THREE.MeshBasicMaterial({
          color: PALETTE.emeraldGov,
          wireframe: true,
          transparent: true,
          opacity: 0.58,
        }),
      );
      shield.position.copy(pos);
      this.dynamicGroup.add(shield);
      this.sandboxShields.push(shield);
    }

    // Pulsing crisis reticle
    if ((node.crisisTarget && !node.inspected) || hasFault) {
      const alertRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.95, 0.05, 10, 32),
        new THREE.MeshBasicMaterial({
          color: hasFault ? PALETTE.crimsonFault : PALETTE.amberWarn,
          transparent: true,
          opacity: 0.9,
        }),
      );
      alertRing.rotation.x = Math.PI / 2;
      alertRing.position.copy(pos);
      this.dynamicGroup.add(alertRing);
      this.crisisRings.push(alertRing);
    }

    // Projected crisp bilingual label
    if (this.labelOverlay) {
      const tag = document.createElement("div");
      tag.className = `label-3d${selected ? " is-selected" : ""}${hasFault ? " is-fault" : ""}`;
      tag.textContent = `${t(node.label, st.lang)} [L${node.authorityTier}]`;
      this.labelOverlay.appendChild(tag);
      this.labelTargets.push({
        el: tag,
        worldPos: new THREE.Vector3(pos.x, pos.y + 0.85, pos.z),
      });
    }
  }

  private addEdgeMesh(
    edgeId: string,
    kind: HubRenderState["topology"]["edges"][number]["kind"],
    from: THREE.Vector3,
    to: THREE.Vector3,
    uninspectedCrisis: boolean,
    st: HubRenderState,
  ): void {
    const col = colorForEdgeKind(kind);
    const selected = st.selectedEdgeId === edgeId;
    const mid = from.clone().add(to).multiplyScalar(0.5);
    mid.y += 0.55;

    const curve = new THREE.QuadraticBezierCurve3(from, mid, to);
    let tubeRadius = 0.042;
    if (selected) {
      tubeRadius = 0.068;
    } else if (kind === "unbounded_link") {
      tubeRadius = 0.058;
    }
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 24, tubeRadius, 8, false),
      new THREE.MeshStandardMaterial({
        color: selected ? 0xffffff : col,
        emissive: col,
        emissiveIntensity: selected ? 0.95 : 0.45,
        roughness: 0.3,
        metalness: 0.4,
      }),
    );
    tube.userData = { pickKind: "edge", pickId: edgeId };
    this.dynamicGroup.add(tube);
    this.pickables.push(tube);

    // Interactive midpoint beacon
    const beaconPos = curve.getPoint(0.5);
    const beacon = new THREE.Mesh(
      new THREE.SphereGeometry(uninspectedCrisis ? 0.22 : 0.14, 12, 12),
      new THREE.MeshBasicMaterial({
        color: uninspectedCrisis ? PALETTE.amberWarn : col,
      }),
    );
    beacon.position.copy(beaconPos);
    beacon.userData = { pickKind: "edge", pickId: edgeId };
    this.dynamicGroup.add(beacon);
    this.pickables.push(beacon);

    // Animated telemetry packet
    const pkt = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xffffff }),
    );
    this.packetGroup.add(pkt);
    this.packets.push({
      mesh: pkt,
      curve,
      speed: st.simulating ? 0.95 : 0.32,
      offset: (edgeId.charCodeAt(edgeId.length - 1) * 0.23) % 1,
    });
  }

  private updateCamera(): void {
    if (!this.camera) {
      return;
    }
    const x = Math.sin(this.yaw) * Math.cos(this.pitch) * this.radius;
    const y = Math.sin(this.pitch) * this.radius + 0.35;
    const z = Math.cos(this.yaw) * Math.cos(this.pitch) * this.radius;
    this.camera.position.set(x, y, z);
    this.camera.lookAt(0, 0.25, 0);
  }

  private bindControls(dom: HTMLCanvasElement): void {
    this.boundDown = (e: PointerEvent) => {
      this.dragging = true;
      this.moved = false;
      this.dragStartX = e.clientX;
      this.dragStartY = e.clientY;
    };
    this.boundMove = (e: PointerEvent) => {
      if (!this.dragging) {
        return;
      }
      const dx = e.clientX - this.dragStartX;
      const dy = e.clientY - this.dragStartY;
      if (Math.hypot(dx, dy) > 4) {
        this.moved = true;
      }
      this.dragStartX = e.clientX;
      this.dragStartY = e.clientY;
      this.yaw -= dx * 0.007;
      this.pitch = Math.max(-0.45, Math.min(1.15, this.pitch + dy * 0.006));
      this.updateCamera();
    };
    this.boundUp = (e: PointerEvent) => {
      if (this.dragging && !this.moved) {
        this.pickAt(e);
      }
      this.dragging = false;
    };
    this.boundWheel = (e: WheelEvent) => {
      e.preventDefault();
      this.radius = Math.max(6.8, Math.min(20, this.radius + e.deltaY * 0.008));
      this.updateCamera();
    };

    dom.addEventListener("pointerdown", this.boundDown);
    window.addEventListener("pointermove", this.boundMove);
    window.addEventListener("pointerup", this.boundUp);
    dom.addEventListener("wheel", this.boundWheel, { passive: false });
  }

  private pickAt(e: PointerEvent): void {
    if (!this.renderer || !this.camera) {
      return;
    }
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
    if (data.pickKind === "node" && data.pickId) {
      this.callbacks.onSelectNode(data.pickId);
    } else if (data.pickKind === "edge" && data.pickId) {
      this.callbacks.onSelectEdge(data.pickId);
    }
  }

  private startLoop(): void {
    const frame = (now: number): void => {
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
      this.lastTime = now;
      this.elapsed += dt;

      if (this.starPoints) {
        this.starPoints.rotation.y += dt * 0.015;
      }
      for (let i = 0; i < this.orbitalRings.length; i += 1) {
        this.orbitalRings[i].rotation.z += dt * (i % 2 === 0 ? 0.06 : -0.05);
      }
      for (const s of this.sandboxShields) {
        s.rotation.y += dt * 0.5;
        s.rotation.x += dt * 0.25;
      }
      for (const r of this.crisisRings) {
        const sc = 1 + Math.sin(this.elapsed * 5.2) * 0.16;
        r.scale.set(sc, sc, 1);
      }
      for (const p of this.packets) {
        const u = (this.elapsed * p.speed + p.offset) % 1;
        p.mesh.position.copy(p.curve.getPoint(u));
      }

      if (this.composer) {
        this.composer.render();
      }
      this.projectLabels();
      this.rafId = requestAnimationFrame(frame);
    };
    this.rafId = requestAnimationFrame(frame);
  }

  private projectLabels(): void {
    if (!this.camera || !this.renderer) {
      return;
    }
    const w = this.renderer.domElement.clientWidth;
    const h = this.renderer.domElement.clientHeight;
    const proj = new THREE.Vector3();
    for (const item of this.labelTargets) {
      proj.copy(item.worldPos).project(this.camera);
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
