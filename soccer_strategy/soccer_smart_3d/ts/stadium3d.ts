import * as THREE from "three";
import {
  BALL_Z_SCALE,
  PITCH_L,
  PITCH_W,
  pitchToWorldX,
  pitchToWorldZ,
  worldToPitch,
  type PitchPlayer3D,
  type PitchSnapshot3D,
  type Vec2
} from "./types";

export interface PitchRaycastResult {
  pitchPos: Vec2;
  actorKey: string | null;
  routeIndex: number | null;
  hitGoal: boolean;
}

export interface Stadium3DStats {
  webglAvailable: boolean;
  playerMeshes: number;
  routeMeshes: number;
  proVisionMeshes: number;
  trailParticles: number;
  confettiParticles: number;
  hasSkyDome: boolean;
  hasKickBoot: boolean;
  netRipple: number;
  nightMatch: boolean;
  ballX: number;
  ballY: number;
  ballZ: number;
}

interface PlayerRig {
  group: THREE.Group;
  body: THREE.Group;
  leftLeg: THREE.Mesh;
  rightLeg: THREE.Mesh;
  leftArm: THREE.Mesh;
  rightArm: THREE.Mesh;
  ring: THREE.Mesh;
  labelSprite: THREE.Sprite;
  labelKey: string;
  stride: number;
  team: "home" | "away";
  role: string;
  number: number;
}

interface TrailSpark {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  gravity: number;
  spinX: number;
  spinY: number;
  life: number;
  duration: number;
  isConfetti: boolean;
}

function createPitchTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1536;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const w = canvas.width;
  const h = canvas.height;

  // Mowed two-tone stadium grass stripes with subtle radial stadium vignette
  const stripes = 16;
  const sh = h / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? "#2f8f50" : "#267d44";
    ctx.fillRect(0, i * sh, w, sh + 1);
  }
  const vig = ctx.createRadialGradient(w / 2, h / 2, 180, w / 2, h / 2, 920);
  vig.addColorStop(0, "rgba(255,255,255,0.06)");
  vig.addColorStop(1, "rgba(0,25,12,0.16)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);

  // Subtle turf grain
  for (let i = 0; i < 800; i++) {
    const gx = (i * 173 + 29) % w;
    const gy = (i * 197 + 41) % h;
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.045)" : "rgba(0,0,0,0.055)";
    ctx.fillRect(gx, gy, 3, 11);
  }

  // Crisp white FIFA pitch markings
  ctx.strokeStyle = "rgba(248, 253, 250, 0.94)";
  ctx.fillStyle = "rgba(248, 253, 250, 0.94)";
  ctx.lineWidth = 7;

  const pad = 16;
  const pw = w - pad * 2;
  const ph = h - pad * 2;
  ctx.strokeRect(pad, pad, pw, ph);

  ctx.beginPath();
  ctx.moveTo(pad, h / 2);
  ctx.lineTo(w - pad, h / 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(w / 2, h / 2, pw * 0.135, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(w / 2, h / 2, 10, 0, Math.PI * 2);
  ctx.fill();

  const boxW = pw * 0.58;
  const boxH = ph * 0.155;
  const sixW = pw * 0.27;
  const sixH = ph * 0.055;

  ctx.strokeRect((w - boxW) / 2, pad, boxW, boxH);
  ctx.strokeRect((w - sixW) / 2, pad, sixW, sixH);
  ctx.beginPath();
  ctx.arc(w / 2, pad + ph * 0.105, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(w / 2, pad + ph * 0.105, pw * 0.12, 0.22 * Math.PI, 0.78 * Math.PI);
  ctx.stroke();

  ctx.strokeRect((w - boxW) / 2, h - pad - boxH, boxW, boxH);
  ctx.strokeRect((w - sixW) / 2, h - pad - sixH, sixW, sixH);
  ctx.beginPath();
  ctx.arc(w / 2, h - pad - ph * 0.105, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(w / 2, h - pad - ph * 0.105, pw * 0.12, 1.22 * Math.PI, 1.78 * Math.PI);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createSkyTexture(night: boolean): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const g = ctx.createLinearGradient(0, 0, 0, 512);
  if (night) {
    g.addColorStop(0, "#071020");
    g.addColorStop(0.42, "#132340");
    g.addColorStop(0.74, "#243b60");
    g.addColorStop(1, "#101e2c");
  } else {
    g.addColorStop(0, "#1d6fc2");
    g.addColorStop(0.4, "#5cb4ea");
    g.addColorStop(0.72, "#c6eaf8");
    g.addColorStop(0.88, "#f7e8c8");
    g.addColorStop(1, "#447254");
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1024, 512);

  if (night) {
    for (let i = 0; i < 190; i++) {
      ctx.fillStyle = i % 5 === 0 ? "rgba(180,220,255,0.85)" : "rgba(255,250,235,0.75)";
      ctx.beginPath();
      ctx.arc((i * 193 + 31) % 1024, (i * 79 + 11) % 245, i % 6 === 0 ? 1.9 : 1, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    const sunG = ctx.createRadialGradient(780, 140, 12, 780, 140, 140);
    sunG.addColorStop(0, "rgba(255,254,235,1)");
    sunG.addColorStop(0.3, "rgba(255,240,180,0.68)");
    sunG.addColorStop(1, "rgba(255,240,180,0)");
    ctx.fillStyle = sunG;
    ctx.beginPath();
    ctx.arc(780, 140, 140, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
    for (let i = 0; i < 12; i++) {
      const cx = (i * 97 + 45) % 1024;
      const cy = 145 + (i % 4) * 26;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 58 + (i % 3) * 16, 15, 0, 0, Math.PI * 2);
      ctx.ellipse(cx - 24, cy + 5, 32, 11, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBallTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = "#fafcfd";
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = "#16202b";
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 6; c++) {
      const x = c * 44 + (r % 2) * 22;
      const y = 20 + r * 44;
      ctx.beginPath();
      ctx.arc(x, y, 12, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createJerseyTexture(hexColor: string, num: number): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = hexColor;
  ctx.fillRect(0, 0, 128, 128);
  // Crisp collar & vertical athletic stripe
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.fillRect(48, 0, 32, 128);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 128, 14);
  if (num > 0) {
    ctx.font = "900 58px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "rgba(12, 24, 36, 0.7)";
    ctx.lineWidth = 6;
    ctx.strokeText(String(num), 64, 72);
    ctx.fillText(String(num), 64, 72);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLedBoardTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#10283a";
  ctx.fillRect(0, 0, 512, 64);
  ctx.fillStyle = "#9feba4";
  ctx.fillRect(0, 0, 512, 6);
  ctx.fillRect(0, 58, 512, 6);
  ctx.fillStyle = "#ffcf6b";
  ctx.font = "900 26px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("SOCCER SMART 3D   ✦   SCAN & PLAY   ✦", 256, 33);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set(5, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createNameplateTexture(text: string, team: "home" | "away", role: string, highlighted: boolean): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 72;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const bg = highlighted
    ? "rgba(255, 207, 107, 0.96)"
    : role === "gk"
      ? "rgba(235, 185, 52, 0.92)"
      : team === "home"
        ? "rgba(26, 98, 168, 0.92)"
        : "rgba(182, 56, 48, 0.92)";
  const ink = highlighted || role === "gk" ? "#11202c" : "#ffffff";

  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect?.(8, 10, 240, 52, 22);
  if (!ctx.roundRect) ctx.rect(8, 10, 240, 52);
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = highlighted ? "#ffffff" : "rgba(255,255,255,0.72)";
  ctx.stroke();

  ctx.fillStyle = ink;
  ctx.font = "900 28px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text.slice(0, 12), 128, 37);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class Stadium3D {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(74, 16 / 10, 0.15, 280);
  readonly webglAvailable: boolean;

  private renderer: THREE.WebGLRenderer | null = null;
  private raycaster = new THREE.Raycaster();
  private pitchCollider: THREE.Mesh;
  private northGoalCollider: THREE.Mesh;
  private northGoalNetMesh: THREE.Mesh | null = null;
  private northGoalNetBaseZ: Float32Array | null = null;

  private skyDome: THREE.Mesh | null = null;
  private nightMatch = false;
  private floodlightCones: THREE.Mesh[] = [];
  private crowdRows: THREE.Group[] = [];
  private ledTex: THREE.CanvasTexture | null = null;

  private hemiLight = new THREE.HemisphereLight(0xeef8ff, 0x265c36, 1.15);
  private sunLight = new THREE.DirectionalLight(0xfff6dd, 1.4);
  private goalFlashLight = new THREE.PointLight(0xffcf6b, 0, 35, 1.4);

  private playersGroup = new THREE.Group();
  private proVisionGroup = new THREE.Group();
  private routesGroup = new THREE.Group();
  private aimGroup = new THREE.Group();
  private fxGroup = new THREE.Group();

  // First-person 3D soccer cleat mounted in camera space for tactile kick follow-through!
  private kickBootGroup: THREE.Group;
  private kickAnim = 0; // 0 = idle, >0..1 = active kicking arc

  private playerRigs = new Map<string, PlayerRig>();
  private nameplateCache = new Map<string, THREE.CanvasTexture>();
  private jerseyCache = new Map<string, THREE.CanvasTexture>();
  private routeHitObjects: THREE.Object3D[] = [];
  private sparks: TrailSpark[] = [];

  private ballMesh: THREE.Mesh;
  private ballShadow: THREE.Mesh;
  private lastBallPos = new THREE.Vector3();
  private trailTimer = 0;

  private aimRing: THREE.Mesh;
  private aimLine: THREE.Line;

  // Goal net ripple & celebration timers
  private netRipple = 0;
  private crowdCheerTimer = 0;

  private readonly trailGeo = new THREE.SphereGeometry(0.14, 8, 6);
  private readonly confettiGeo = new THREE.PlaneGeometry(0.32, 0.16);
  private readonly turfGeo = new THREE.BoxGeometry(0.12, 0.08, 0.12);

  constructor(
    readonly canvas: HTMLCanvasElement | null,
    headless = false
  ) {
    this.scene.add(this.hemiLight);
    this.sunLight.position.set(28, 48, 22);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 5;
    this.sunLight.shadow.camera.far = 140;
    const d = 58;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.001;
    this.scene.add(this.sunLight);
    this.goalFlashLight.position.set(0, 4.5, -PITCH_L / 2 + 2);
    this.scene.add(this.goalFlashLight);

    // Mount camera in scene so first-person 3D kicking boot moves cleanly with FPV view
    this.kickBootGroup = this.buildFirstPersonBoot();
    this.camera.add(this.kickBootGroup);
    this.scene.add(this.camera);

    // Pitch plane + raycast collider
    const pitchTex = createPitchTexture();
    this.pitchCollider = new THREE.Mesh(
      new THREE.PlaneGeometry(PITCH_W, PITCH_L),
      new THREE.MeshStandardMaterial({
        color: pitchTex ? 0xffffff : 0x2d844b,
        ...(pitchTex ? { map: pitchTex } : {}),
        roughness: 0.88
      })
    );
    this.pitchCollider.rotation.x = -Math.PI / 2;
    this.pitchCollider.receiveShadow = true;
    this.scene.add(this.pitchCollider);

    const apron = new THREE.Mesh(
      new THREE.PlaneGeometry(190, 220),
      new THREE.MeshStandardMaterial({ color: 0x1c5933, roughness: 0.95 })
    );
    apron.rotation.x = -Math.PI / 2;
    apron.position.y = -0.06;
    this.scene.add(apron);

    this.northGoalCollider = this.buildGoal(-PITCH_L / 2, 1, true);
    this.buildGoal(PITCH_L / 2, -1, false);
    this.buildStadiumSurroundings();
    this.setSky(false);

    // Soccer ball & aerial ground shadow
    const ballTex = createBallTexture();
    this.ballMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 16, 12),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        ...(ballTex ? { map: ballTex } : {}),
        roughness: 0.42
      })
    );
    this.ballMesh.castShadow = true;
    this.scene.add(this.ballMesh);

    this.ballShadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.4, 16),
      new THREE.MeshBasicMaterial({ color: 0x091a10, transparent: true, opacity: 0.5, depthWrite: false })
    );
    this.ballShadow.rotation.x = -Math.PI / 2;
    this.ballShadow.position.y = 0.03;
    this.scene.add(this.ballShadow);

    // Interactive Match Day Cup aim reticle & trajectory arc
    this.aimRing = new THREE.Mesh(
      new THREE.RingGeometry(0.95, 1.38, 28),
      new THREE.MeshBasicMaterial({ color: 0xffcf6b, transparent: true, opacity: 0.92, side: THREE.DoubleSide, depthWrite: false })
    );
    this.aimRing.rotation.x = -Math.PI / 2;
    this.aimRing.position.y = 0.08;
    this.aimRing.visible = false;
    this.aimGroup.add(this.aimRing);

    this.aimLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 0.2, -1)]),
      new THREE.LineBasicMaterial({ color: 0xffcf6b, transparent: true, opacity: 0.92 })
    );
    this.aimLine.visible = false;
    this.aimGroup.add(this.aimLine);

    this.scene.add(this.proVisionGroup, this.routesGroup, this.aimGroup, this.playersGroup, this.fxGroup);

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

  private buildFirstPersonBoot(): THREE.Group {
    const grp = new THREE.Group();
    const sockMat = new THREE.MeshStandardMaterial({ color: 0x2684e5, roughness: 0.7 });
    const cleatMat = new THREE.MeshStandardMaterial({ color: 0xffcf6b, roughness: 0.35, metalness: 0.25 });
    const stripeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, 0.42, 10), sockMat);
    shin.position.set(0, 0.16, 0.08);
    shin.rotation.x = -0.35;

    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.11, 0.34), cleatMat);
    shoe.position.set(0, -0.02, -0.04);

    const toe = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), cleatMat);
    toe.scale.set(1, 0.65, 1.15);
    toe.position.set(0, -0.02, -0.2);

    const accent = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.03, 0.18), stripeMat);
    accent.position.set(0, 0.01, -0.03);

    grp.add(shin, shoe, toe, accent);
    grp.position.set(0.32, -0.82, -0.68);
    grp.visible = false;
    return grp;
  }

  // Trigger 3D first-person kicking foot swing + turf grass/dust spray!
  triggerKick(ballPitchX: number, ballPitchY: number, lofted = false): void {
    this.kickAnim = 0.001;
    const wx = pitchToWorldX(ballPitchX);
    const wz = pitchToWorldZ(ballPitchY);
    const count = lofted ? 12 : 8;
    for (let i = 0; i < count; i++) {
      if (this.sparks.length >= 160) break;
      const isGrass = i % 2 === 0;
      const mat = new THREE.MeshBasicMaterial({
        color: isGrass ? 0x69d17b : 0xffe4a0,
        transparent: true,
        opacity: 0.9
      });
      const mesh = new THREE.Mesh(this.turfGeo, mat);
      mesh.position.set(wx, 0.12, wz);
      const a = Math.random() * Math.PI * 2;
      const spd = 2.2 + Math.random() * 3.8;
      this.fxGroup.add(mesh);
      this.sparks.push({
        mesh,
        vx: Math.cos(a) * spd,
        vy: (lofted ? 4.2 : 2.4) + Math.random() * 2.5,
        vz: Math.sin(a) * spd,
        gravity: 11,
        spinX: 8,
        spinY: 6,
        life: 0.55,
        duration: 0.55,
        isConfetti: false
      });
    }
  }

  // Trigger dramatic 3D goal net ripple, golden stadium flash, and twin confetti cannons!
  triggerGoalCelebration(): void {
    this.netRipple = 1.0;
    this.crowdCheerTimer = 2.8;
    const palette = [0xffcf6b, 0x9feba4, 0x6ce0f0, 0xffffff, 0xf98f79];
    const zGoal = -PITCH_L / 2 + 0.5;
    for (const cannonX of [-7.8, 0, 7.8]) {
      for (let i = 0; i < 20; i++) {
        if (this.sparks.length >= 180) break;
        const col = palette[(i + Math.abs(Math.round(cannonX))) % palette.length];
        const mesh = new THREE.Mesh(
          this.confettiGeo,
          new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, transparent: true, opacity: 1 })
        );
        mesh.position.set(cannonX + (Math.random() - 0.5) * 1.6, 1.4, zGoal);
        const a = Math.random() * Math.PI * 2;
        const spd = 2.5 + Math.random() * 5.2;
        this.fxGroup.add(mesh);
        this.sparks.push({
          mesh,
          vx: Math.cos(a) * spd,
          vy: 7.5 + Math.random() * 6.5,
          vz: Math.sin(a) * spd * 0.8 + 2.2,
          gravity: 5.5,
          spinX: 6 + Math.random() * 8,
          spinY: 5 + Math.random() * 7,
          life: 2.2,
          duration: 2.2,
          isConfetti: true
        });
      }
    }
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

  private setSky(night: boolean): void {
    if (this.skyDome && this.nightMatch === night) return;
    this.nightMatch = night;
    if (this.skyDome) this.scene.remove(this.skyDome);
    const tex = createSkyTexture(night);
    const bgHex = night ? 0x0d192b : 0x88caf0;
    this.scene.background = new THREE.Color(bgHex);
    this.scene.fog = new THREE.FogExp2(bgHex, night ? 0.0042 : 0.0026);

    this.skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(190, 24, 16),
      new THREE.MeshBasicMaterial({
        color: tex ? 0xffffff : bgHex,
        ...(tex ? { map: tex } : {}),
        side: THREE.BackSide,
        fog: false,
        depthWrite: false
      })
    );
    this.scene.add(this.skyDome);

    for (const cone of this.floodlightCones) {
      cone.visible = night;
    }

    if (night) {
      this.hemiLight.color.setHex(0xc6ddff);
      this.hemiLight.groundColor.setHex(0x163822);
      this.hemiLight.intensity = 0.95;
      this.sunLight.color.setHex(0xe8f3ff);
      this.sunLight.intensity = 1.5;
    } else {
      this.hemiLight.color.setHex(0xf4fcff);
      this.hemiLight.groundColor.setHex(0x28613a);
      this.hemiLight.intensity = 1.18;
      this.sunLight.color.setHex(0xfff5da);
      this.sunLight.intensity = 1.4;
    }
  }

  private buildGoal(zPos: number, dirSign: 1 | -1, trackDynamicNet: boolean): THREE.Mesh {
    const goalW = (22 / 100) * PITCH_W;
    const goalH = 3.2;
    const depth = 2.7;
    const postMat = new THREE.MeshStandardMaterial({ color: 0xf8fbff, roughness: 0.25, metalness: 0.2 });
    const netMat = new THREE.MeshBasicMaterial({ color: 0xf2f9ff, transparent: true, opacity: 0.34, wireframe: true });

    const grp = new THREE.Group();
    const leftPost = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, goalH, 10), postMat);
    leftPost.position.set(-goalW / 2, goalH / 2, 0);
    const rightPost = leftPost.clone();
    rightPost.position.x = goalW / 2;
    const crossbar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, goalW + 0.22, 10), postMat);
    crossbar.rotation.z = Math.PI / 2;
    crossbar.position.set(0, goalH, 0);

    const netBackGeo = new THREE.PlaneGeometry(goalW, goalH, 16, 6);
    const netBack = new THREE.Mesh(netBackGeo, netMat);
    netBack.position.set(0, goalH / 2, -dirSign * depth);

    const netRoof = new THREE.Mesh(new THREE.PlaneGeometry(goalW, depth, 14, 3), netMat);
    netRoof.rotation.x = Math.PI / 2;
    netRoof.position.set(0, goalH, -dirSign * depth / 2);

    const netSideGeo = new THREE.PlaneGeometry(depth, goalH, 4, 6);
    const netLeft = new THREE.Mesh(netSideGeo, netMat);
    netLeft.rotation.y = Math.PI / 2;
    netLeft.position.set(-goalW / 2, goalH / 2, -dirSign * depth / 2);
    const netRight = netLeft.clone();
    netRight.position.x = goalW / 2;

    if (trackDynamicNet) {
      this.northGoalNetMesh = netBack;
      const posAttr = netBackGeo.getAttribute("position") as THREE.BufferAttribute;
      this.northGoalNetBaseZ = new Float32Array(posAttr.count);
      for (let i = 0; i < posAttr.count; i++) this.northGoalNetBaseZ[i] = posAttr.getZ(i);
    }

    grp.add(leftPost, rightPost, crossbar, netBack, netRoof, netLeft, netRight);
    grp.position.set(0, 0, zPos);
    this.scene.add(grp);

    const collider = new THREE.Mesh(
      new THREE.PlaneGeometry(goalW, goalH),
      new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide })
    );
    collider.position.set(0, goalH / 2, zPos);
    this.scene.add(collider);
    return collider;
  }

  private buildStadiumSurroundings(): void {
    this.ledTex = createLedBoardTexture();
    const boardMat = new THREE.MeshBasicMaterial({
      color: this.ledTex ? 0xffffff : 0x1a3548,
      ...(this.ledTex ? { map: this.ledTex } : {})
    });
    const standMat = new THREE.MeshStandardMaterial({ color: 0x263f52, roughness: 0.85 });
    const crowdColors = [0xffcf6b, 0x54b2ff, 0x9feba4, 0xf98f79, 0xffffff];

    for (const side of [-1, 1]) {
      const board = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.15, PITCH_L + 8), boardMat);
      board.position.set(side * (PITCH_W / 2 + 4.2), 0.58, 0);
      this.scene.add(board);

      for (let tier = 0; tier < 3; tier++) {
        const stand = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.6, PITCH_L + 4), standMat);
        stand.position.set(side * (PITCH_W / 2 + 8.5 + tier * 3.1), 0.8 + tier * 1.6, 0);
        this.scene.add(stand);

        // Stylized cheering stadium spectators along each tier!
        const rowGroup = new THREE.Group();
        const fanGeo = new THREE.BoxGeometry(0.65, 0.95, 0.65);
        for (let f = -14; f <= 14; f++) {
          if ((f + tier) % 3 === 0) continue;
          const fan = new THREE.Mesh(fanGeo, new THREE.MeshBasicMaterial({ color: crowdColors[Math.abs(f * 3 + tier) % crowdColors.length] }));
          fan.position.set(side * (PITCH_W / 2 + 8.1 + tier * 3.1), 2.0 + tier * 1.6, f * 3.4);
          rowGroup.add(fan);
        }
        this.scene.add(rowGroup);
        this.crowdRows.push(rowGroup);
      }
    }

    for (const end of [-1, 1]) {
      for (let tier = 0; tier < 2; tier++) {
        const endStand = new THREE.Mesh(new THREE.BoxGeometry(PITCH_W + 6, 1.8, 3.4), standMat);
        endStand.position.set(0, 0.9 + tier * 1.8, end * (PITCH_L / 2 + 9.5 + tier * 3.4));
        this.scene.add(endStand);
      }
    }

    // 4 Corner Flags + 4 Floodlight Towers with Volumetric Night Cones
    const poleMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
    const flagMat = new THREE.MeshBasicMaterial({ color: 0xffcf6b, side: THREE.DoubleSide });
    const towerMat = new THREE.MeshStandardMaterial({ color: 0x5c7282, metalness: 0.4, roughness: 0.6 });
    const lampMat = new THREE.MeshBasicMaterial({ color: 0xfff8dc });
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0xdff2ff,
      transparent: true,
      opacity: 0.085,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.6, 6), poleMat);
        pole.position.set(sx * (PITCH_W / 2), 0.8, sz * (PITCH_L / 2));
        const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.36), flagMat);
        flag.position.set(sx * (PITCH_W / 2) + 0.28, 1.4, sz * (PITCH_L / 2));
        this.scene.add(pole, flag);

        const tx = sx * (PITCH_W / 2 + 12);
        const tz = sz * (PITCH_L / 2 + 10);
        const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.55, 26, 8), towerMat);
        tower.position.set(tx, 13, tz);
        const lamp = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.6, 0.8), lampMat);
        lamp.position.set(tx, 26.2, tz);
        lamp.lookAt(0, 0, 0);
        this.scene.add(tower, lamp);

        // Volumetric floodlight cone (visible during Night Match)
        const cone = new THREE.Mesh(new THREE.ConeGeometry(14, 38, 16, 1, true), coneMat);
        cone.position.set(tx * 0.68, 14, tz * 0.68);
        cone.lookAt(0, 0, 0);
        cone.rotateX(-Math.PI / 2);
        cone.visible = false;
        this.scene.add(cone);
        this.floodlightCones.push(cone);
      }
    }
  }

  private getJerseyMaterial(hexStr: string, num: number): THREE.MeshStandardMaterial {
    const key = `${hexStr}:${num}`;
    let tex = this.jerseyCache.get(key);
    if (!tex) {
      const created = createJerseyTexture(hexStr, num);
      if (created) {
        this.jerseyCache.set(key, created);
        tex = created;
      }
    }
    return new THREE.MeshStandardMaterial({
      color: tex ? 0xffffff : new THREE.Color(hexStr),
      ...(tex ? { map: tex } : {}),
      roughness: 0.6
    });
  }

  private createPlayerRig(p: PitchPlayer3D): PlayerRig {
    const group = new THREE.Group();
    const body = new THREE.Group();

    const jerseyHex = p.role === "gk"
      ? (p.team === "home" ? "#f5d142" : "#9b59b6")
      : (p.team === "home" ? "#2684e5" : "#e35446");
    const shortHex = p.team === "home" ? 0x16365e : 0x2c1b1f;
    const jerseyMat = this.getJerseyMaterial(jerseyHex, p.number);
    const sleeveMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(jerseyHex), roughness: 0.62 });
    const shortMat = new THREE.MeshStandardMaterial({ color: shortHex, roughness: 0.72 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xf1c29b, roughness: 0.75 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: 0x18222d, roughness: 0.5 });

    const legGeo = new THREE.CapsuleGeometry(0.11, 0.55, 5, 8);
    const leftLeg = new THREE.Mesh(legGeo, shoeMat);
    leftLeg.position.set(-0.14, 0.42, 0);
    leftLeg.castShadow = true;
    const rightLeg = new THREE.Mesh(legGeo, shoeMat);
    rightLeg.position.set(0.14, 0.42, 0);
    rightLeg.castShadow = true;

    const shorts = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.28, 0.3), shortMat);
    shorts.position.y = 0.82;
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.62, 0.32), jerseyMat);
    torso.position.y = 1.24;
    torso.castShadow = true;

    const armGeo = new THREE.CapsuleGeometry(0.085, 0.44, 5, 6);
    const leftArm = new THREE.Mesh(armGeo, sleeveMat);
    leftArm.position.set(-0.37, 1.2, 0);
    const rightArm = new THREE.Mesh(armGeo, sleeveMat);
    rightArm.position.set(0.37, 1.2, 0);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), skinMat);
    head.position.y = 1.78;
    head.castShadow = true;
    const hair = new THREE.Mesh(
      new THREE.SphereGeometry(0.23, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.56),
      new THREE.MeshStandardMaterial({ color: p.team === "home" ? 0x2b2019 : 0x3b2a1e, roughness: 0.9 })
    );
    hair.position.y = 1.81;
    const visor = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.06, 0.06),
      new THREE.MeshBasicMaterial({ color: 0x18222c })
    );
    visor.position.set(0, 1.79, 0.2);

    body.add(leftLeg, rightLeg, shorts, torso, leftArm, rightArm, head, hair, visor);
    group.add(body);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.56, 0.78, 22),
      new THREE.MeshBasicMaterial({
        color: p.isYou ? 0xffcf6b : p.team === "home" ? 0x9feba4 : 0xf98f79,
        transparent: true,
        opacity: 0.74,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.05;
    group.add(ring);

    const labelSprite = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthTest: false }));
    labelSprite.position.set(0, 2.55, 0);
    labelSprite.scale.set(2.4, 0.68, 1);
    group.add(labelSprite);

    group.userData.actorKey = p.key;
    this.playersGroup.add(group);
    return {
      group, body, leftLeg, rightLeg, leftArm, rightArm, ring, labelSprite,
      labelKey: "", stride: 0, team: p.team, role: p.role, number: p.number
    };
  }

  private ensureNameplate(rig: PlayerRig, p: PitchPlayer3D, highlighted: boolean): void {
    const text = p.number ? `${p.label} #${p.number}` : p.label;
    const key = `${text}:${p.team}:${p.role}:${highlighted ? 1 : 0}`;
    if (rig.labelKey === key) return;
    rig.labelKey = key;
    let tex = this.nameplateCache.get(key);
    if (!tex) {
      const created = createNameplateTexture(text, p.team, p.role, highlighted);
      if (created) {
        this.nameplateCache.set(key, created);
        tex = created;
      }
    }
    if (tex) {
      const mat = rig.labelSprite.material as THREE.SpriteMaterial;
      mat.map = tex;
      mat.needsUpdate = true;
    }
  }

  private clearGroup(g: THREE.Group): void {
    while (g.children.length > 0) g.remove(g.children[0]);
  }

  private buildGroundTriangle(pts: Vec2[], colorHex: number, opacity: number, yPos: number): THREE.Mesh | null {
    if (pts.length < 3) return null;
    const geo = new THREE.BufferGeometry();
    const verts = new Float32Array([
      pitchToWorldX(pts[0][0]), yPos, pitchToWorldZ(pts[0][1]),
      pitchToWorldX(pts[1][0]), yPos, pitchToWorldZ(pts[1][1]),
      pitchToWorldX(pts[2][0]), yPos, pitchToWorldZ(pts[2][1])
    ]);
    geo.setAttribute("position", new THREE.BufferAttribute(verts, 3));
    return new THREE.Mesh(
      geo,
      new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false })
    );
  }

  private syncProVision(snapshot: PitchSnapshot3D): void {
    this.clearGroup(this.proVisionGroup);
    const pv = snapshot.proVision;
    if (!pv.enabled) return;

    for (const tri of pv.coverShadows) {
      const m = this.buildGroundTriangle(tri, 0xf98f79, 0.28, 0.06);
      if (m) this.proVisionGroup.add(m);
    }
    if (pv.gkFan) {
      const fan = this.buildGroundTriangle(pv.gkFan, 0xffcf6b, 0.28, 0.065);
      if (fan) this.proVisionGroup.add(fan);
    }
    for (const [px, py] of pv.pockets) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(1.4, 2.0, 24),
        new THREE.MeshBasicMaterial({ color: 0x9feba4, transparent: true, opacity: 0.65, side: THREE.DoubleSide, depthWrite: false })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(pitchToWorldX(px), 0.07, pitchToWorldZ(py));
      this.proVisionGroup.add(ring);
    }
    if (pv.offsideY !== null) {
      const laser = new THREE.Mesh(
        new THREE.BoxGeometry(PITCH_W, 0.12, 0.22),
        new THREE.MeshBasicMaterial({ color: 0xff6b6b, transparent: true, opacity: 0.82 })
      );
      laser.position.set(0, 0.14, pitchToWorldZ(pv.offsideY));
      this.proVisionGroup.add(laser);
    }
    if (pv.buildOutY !== null) {
      const line = new THREE.Mesh(
        new THREE.BoxGeometry(PITCH_W, 0.08, 0.24),
        new THREE.MeshBasicMaterial({ color: 0x6ce0f0, transparent: true, opacity: 0.62 })
      );
      line.position.set(0, 0.1, pitchToWorldZ(pv.buildOutY));
      this.proVisionGroup.add(line);
    }
  }

  private syncRoutes(snapshot: PitchSnapshot3D): void {
    this.clearGroup(this.routesGroup);
    this.routeHitObjects = [];

    for (const route of snapshot.routes) {
      const pts: THREE.Vector3[] = [];
      const steps = 16;
      const sx = pitchToWorldX(route.from[0]);
      const sz = pitchToWorldZ(route.from[1]);
      const ex = pitchToWorldX(route.to[0]);
      const ez = pitchToWorldZ(route.to[1]);
      const mx = route.via ? pitchToWorldX(route.via[0]) : (sx + ex) / 2;
      const mz = route.via ? pitchToWorldZ(route.via[1]) : (sz + ez) / 2;
      const peakH = route.loft > 0 ? Math.min(7, 1.4 + route.loft * 0.45) : 0.26;

      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const it = 1 - t;
        const x = it * it * sx + 2 * it * t * mx + t * t * ex;
        const z = it * it * sz + 2 * it * t * mz + t * t * ez;
        const y = 0.18 + Math.sin(t * Math.PI) * peakH;
        pts.push(new THREE.Vector3(x, y, z));
      }

      const curve = new THREE.CatmullRomCurve3(pts);
      const col = new THREE.Color(route.color);
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 20, route.highlighted ? 0.24 : 0.15, 7, false),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: route.highlighted ? 0.95 : 0.72 })
      );
      tube.userData.routeIndex = route.index;
      this.routesGroup.add(tube);
      this.routeHitObjects.push(tube);

      const beacon = new THREE.Mesh(
        new THREE.CylinderGeometry(route.highlighted ? 1.15 : 0.85, route.highlighted ? 1.35 : 1.0, 0.22, 20),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: route.highlighted ? 0.9 : 0.65 })
      );
      beacon.position.set(ex, 0.12, ez);
      beacon.userData.routeIndex = route.index;
      this.routesGroup.add(beacon);
      this.routeHitObjects.push(beacon);
    }
  }

  private syncAimPreview(snapshot: PitchSnapshot3D): void {
    const act = snapshot.aimAction;
    const from = snapshot.aimFrom;
    if (!act || !from) {
      this.aimRing.visible = false;
      this.aimLine.visible = false;
      return;
    }

    const sx = pitchToWorldX(from[0]);
    const sz = pitchToWorldZ(from[1]);
    const tx = pitchToWorldX(act.tx);
    const tz = pitchToWorldZ(act.ty);
    const colHex = act.kind === "shoot" ? 0xff7b6b : act.kind === "pass" ? 0x9feba4 : act.kind === "dribble" ? 0x6ce0f0 : 0xffcf6b;

    this.aimRing.visible = true;
    this.aimRing.position.set(tx, act.kind === "shoot" ? 1.35 : 0.09, tz);
    this.aimRing.rotation.x = act.kind === "shoot" ? 0 : -Math.PI / 2;
    (this.aimRing.material as THREE.MeshBasicMaterial).color.setHex(colHex);

    const pts: THREE.Vector3[] = [];
    const peak = act.loft ? 5.6 : act.kind === "shoot" ? 1.8 : 0.45;
    for (let i = 0; i <= 18; i++) {
      const t = i / 18;
      pts.push(new THREE.Vector3(
        sx + (tx - sx) * t,
        0.24 + Math.sin(t * Math.PI) * peak + (act.kind === "shoot" ? t * 1.1 : 0),
        sz + (tz - sz) * t
      ));
    }
    this.aimLine.geometry.setFromPoints(pts);
    (this.aimLine.material as THREE.LineBasicMaterial).color.setHex(colHex);
    this.aimLine.visible = true;
  }

  raycastPitch(ndcX: number, ndcY: number): PitchRaycastResult | null {
    this.raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), this.camera);

    if (this.routeHitObjects.length > 0) {
      const rHits = this.raycaster.intersectObjects(this.routeHitObjects, true);
      if (rHits.length > 0) {
        const idx = rHits[0].object.userData.routeIndex as number;
        const p = rHits[0].point;
        return { pitchPos: worldToPitch(p.x, p.z), actorKey: null, routeIndex: idx, hitGoal: false };
      }
    }

    const pHits = this.raycaster.intersectObjects(this.playersGroup.children, true);
    for (const h of pHits) {
      let cur: THREE.Object3D | null = h.object;
      while (cur && !cur.userData.actorKey) cur = cur.parent;
      if (cur && cur.userData.actorKey && cur.visible) {
        return {
          pitchPos: worldToPitch(cur.position.x, cur.position.z),
          actorKey: cur.userData.actorKey as string,
          routeIndex: null,
          hitGoal: false
        };
      }
    }

    const gHits = this.raycaster.intersectObject(this.northGoalCollider, false);
    if (gHits.length > 0) {
      const [px] = worldToPitch(gHits[0].point.x, -PITCH_L / 2);
      return { pitchPos: [px, 1.0], actorKey: null, routeIndex: null, hitGoal: true };
    }

    const groundHits = this.raycaster.intersectObject(this.pitchCollider, false);
    if (groundHits.length > 0) {
      const pt = groundHits[0].point;
      return { pitchPos: worldToPitch(pt.x, pt.z), actorKey: null, routeIndex: null, hitGoal: false };
    }
    return null;
  }

  render(snapshot: PitchSnapshot3D, overheadBlend: number, dtSec: number, reducedMotion: boolean): void {
    const dt = Math.min(0.05, Math.max(0, dtSec));
    this.setSky(snapshot.nightMatch);

    // Subtle scrolling LED boards & cheering stadium fans on goals!
    if (this.ledTex && !reducedMotion) {
      this.ledTex.offset.x = (this.ledTex.offset.x + dt * 0.12) % 1;
    }
    if (this.crowdCheerTimer > 0) {
      this.crowdCheerTimer = Math.max(0, this.crowdCheerTimer - dt);
      const jump = reducedMotion ? 0 : Math.abs(Math.sin(this.crowdCheerTimer * 14)) * 0.45;
      for (const row of this.crowdRows) row.position.y = jump;
    } else {
      for (const row of this.crowdRows) row.position.y = 0;
    }

    // Animate 3D First-Person Kicking Boot swing!
    if (this.kickAnim > 0) {
      this.kickAnim += dt * 3.8;
      if (this.kickAnim >= 1) {
        this.kickAnim = 0;
        this.kickBootGroup.visible = false;
      } else {
        this.kickBootGroup.visible = overheadBlend < 0.35;
        const swing = Math.sin(this.kickAnim * Math.PI);
        this.kickBootGroup.position.set(0.28 - swing * 0.1, -0.78 + swing * 0.34, -0.64 - swing * 0.52);
        this.kickBootGroup.rotation.x = swing * 0.92;
      }
    } else {
      this.kickBootGroup.visible = false;
    }

    // Animate dynamic Goal Net Ripple on GOAL!
    if (this.netRipple > 0 && this.northGoalNetMesh && this.northGoalNetBaseZ) {
      this.netRipple = Math.max(0, this.netRipple - dt * 0.72);
      const posAttr = this.northGoalNetMesh.geometry.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < posAttr.count; i++) {
        const x = posAttr.getX(i);
        const y = posAttr.getY(i);
        const wave = Math.sin(x * 0.9 + this.netRipple * 20) * Math.cos(y * 1.1) * this.netRipple * 0.65;
        posAttr.setZ(i, this.northGoalNetBaseZ[i] - Math.abs(wave));
      }
      posAttr.needsUpdate = true;
      this.goalFlashLight.intensity = this.netRipple * 10;
    } else {
      this.goalFlashLight.intensity = 0;
    }

    // 1. Sync 3D players with body orientation, jersey numbers & running stride
    const liveKeys = new Set<string>();
    for (const p of snapshot.players) {
      liveKeys.add(p.key);
      let rig = this.playerRigs.get(p.key);
      if (!rig || rig.team !== p.team || rig.role !== p.role || rig.number !== p.number) {
        if (rig) this.playersGroup.remove(rig.group);
        rig = this.createPlayerRig(p);
        this.playerRigs.set(p.key, rig);
      }

      rig.group.visible = !p.isYou || overheadBlend > 0.22;
      const wx = pitchToWorldX(p.x);
      const wz = pitchToWorldZ(p.y);
      rig.group.position.set(wx, 0, wz);

      if (Math.hypot(p.hx, p.hy) > 0.01) {
        rig.body.rotation.y = Math.atan2(p.hx, p.hy);
      }

      if (!reducedMotion && p.speed > 0.4) {
        rig.stride += dt * Math.min(14, p.speed * 0.9);
        const swing = Math.sin(rig.stride) * 0.55;
        rig.leftLeg.rotation.x = swing;
        rig.rightLeg.rotation.x = -swing;
        rig.leftArm.rotation.x = -swing * 0.7;
        rig.rightArm.rotation.x = swing * 0.7;
      } else {
        rig.leftLeg.rotation.x = 0;
        rig.rightLeg.rotation.x = 0;
        rig.leftArm.rotation.x = 0;
        rig.rightArm.rotation.x = 0;
      }

      const highlighted = snapshot.highlightActorKey === p.key || snapshot.aimAction?.target_key === p.key;
      (rig.ring.material as THREE.MeshBasicMaterial).color.setHex(
        highlighted ? 0xffcf6b : p.isYou ? 0xffcf6b : p.team === "home" ? 0x9feba4 : 0xf98f79
      );
      rig.ring.scale.setScalar(highlighted ? 1.32 : 1.0);
      this.ensureNameplate(rig, p, highlighted);
    }

    for (const [key, rig] of this.playerRigs) {
      if (!liveKeys.has(key)) {
        this.playersGroup.remove(rig.group);
        this.playerRigs.delete(key);
      }
    }

    // 2. Sync 3D Ball + Aerial Shadow + Glowing Motion Trail!
    const bx = pitchToWorldX(snapshot.ball.x);
    const bz = pitchToWorldZ(snapshot.ball.y);
    const by = 0.28 + Math.max(0, snapshot.ball.z) * BALL_Z_SCALE;
    const ballSpeed = Math.hypot(bx - this.lastBallPos.x, by - this.lastBallPos.y, bz - this.lastBallPos.z) / Math.max(0.008, dt);
    this.lastBallPos.set(bx, by, bz);

    this.ballMesh.position.set(bx, by, bz);
    if (!reducedMotion) {
      this.ballMesh.rotation.x += dt * (2.5 + ballSpeed * 0.4);
      this.ballMesh.rotation.z += dt * (1.8 + ballSpeed * 0.25);
    }
    this.ballShadow.position.set(bx, 0.035, bz);
    const shadowScale = Math.max(0.42, 1 - snapshot.ball.z * 0.06);
    this.ballShadow.scale.setScalar(shadowScale);

    // Emit glowing trail spheres behind fast passes, lofted chips, and shots!
    this.trailTimer -= dt;
    if (!reducedMotion && ballSpeed > 4.5 && this.trailTimer <= 0 && this.sparks.length < 180) {
      this.trailTimer = 0.028;
      const trailMesh = new THREE.Mesh(
        this.trailGeo,
        new THREE.MeshBasicMaterial({
          color: snapshot.ball.z > 0.9 ? 0x6ce0f0 : 0xffcf6b,
          transparent: true,
          opacity: 0.78,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      trailMesh.position.set(bx, by, bz);
      this.fxGroup.add(trailMesh);
      this.sparks.push({
        mesh: trailMesh,
        vx: 0, vy: 0.2, vz: 0,
        gravity: 0,
        spinX: 0, spinY: 0,
        life: 0.34,
        duration: 0.34,
        isConfetti: false
      });
    }

    // 3. Update Sparks, Ball Trails & Goal Confetti
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.life -= dt;
      if (s.life <= 0) {
        this.fxGroup.remove(s.mesh);
        this.sparks.splice(i, 1);
        continue;
      }
      s.vy -= s.gravity * dt;
      s.mesh.position.x += s.vx * dt;
      s.mesh.position.y = Math.max(0.05, s.mesh.position.y + s.vy * dt);
      s.mesh.position.z += s.vz * dt;
      s.mesh.rotation.x += s.spinX * dt;
      s.mesh.rotation.y += s.spinY * dt;
      const frac = s.life / s.duration;
      if (!s.isConfetti) s.mesh.scale.setScalar(frac);
      (s.mesh.material as THREE.MeshBasicMaterial).opacity = frac;
    }

    this.syncProVision(snapshot);
    this.syncRoutes(snapshot);
    this.syncAimPreview(snapshot);

    if (this.skyDome) this.skyDome.position.copy(this.camera.position);

    if (this.renderer) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  stats(): Stadium3DStats {
    const confettiCount = this.sparks.filter(s => s.isConfetti).length;
    return {
      webglAvailable: this.webglAvailable,
      playerMeshes: this.playerRigs.size,
      routeMeshes: this.routeHitObjects.length,
      proVisionMeshes: this.proVisionGroup.children.length,
      trailParticles: this.sparks.length - confettiCount,
      confettiParticles: confettiCount,
      hasSkyDome: Boolean(this.skyDome),
      hasKickBoot: Boolean(this.kickBootGroup),
      netRipple: this.netRipple,
      nightMatch: this.nightMatch,
      ballX: this.ballMesh.position.x,
      ballY: this.ballMesh.position.y,
      ballZ: this.ballMesh.position.z
    };
  }
}
