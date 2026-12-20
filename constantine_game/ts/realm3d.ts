import * as THREE from "three";

const LA_SKY = new THREE.Color(0x070d1a);
const HELL_SKY = new THREE.Color(0x360b06);
const LIGHTNING_SKY = new THREE.Color(0x3a527a);
const LA_FOG = new THREE.Color(0x0b1426);
const HELL_FOG = new THREE.Color(0x521409);
const LA_SUN = new THREE.Color(0x88b5f5);
const HELL_SUN = new THREE.Color(0xff7028);
const LA_AMBIENT = new THREE.Color(0x3d5885);
const HELL_AMBIENT = new THREE.Color(0xb83e1c);

export class RealmAtmosphereController {
  private readonly fog: THREE.FogExp2;
  private readonly hemiLight: THREE.HemisphereLight;
  private readonly dirLight: THREE.DirectionalLight;
  private readonly underGlowLight: THREE.DirectionalLight;
  private readonly rainLines: THREE.LineSegments;
  private readonly hellWindLines: THREE.LineSegments;
  private readonly emberPoints: THREE.Points;
  private readonly laGround: THREE.Mesh;
  private readonly hellGround: THREE.Mesh;
  private readonly laOnlyMeshes: THREE.Object3D[] = [];
  private readonly hellOnlyMeshes: THREE.Object3D[] = [];
  private readonly tmpSky = new THREE.Color();

  constructor(scene: THREE.Scene, laGround: THREE.Mesh, hellGround: THREE.Mesh) {
    this.laGround = laGround;
    this.hellGround = hellGround;

    scene.background = LA_SKY.clone();
    this.fog = new THREE.FogExp2(LA_FOG.getHex(), 0.015);
    scene.fog = this.fog;

    this.hemiLight = new THREE.HemisphereLight(0x587bb0, 0x101522, 0.9);
    scene.add(this.hemiLight);

    this.dirLight = new THREE.DirectionalLight(LA_SUN.getHex(), 1.15);
    this.dirLight.position.set(22, 42, 18);
    scene.add(this.dirLight);

    // Upward volcanic lava glow (active in Fiery Hell)
    this.underGlowLight = new THREE.DirectionalLight(0xff521b, 0);
    this.underGlowLight.position.set(-14, -18, -10);
    scene.add(this.underGlowLight);

    // Slanted noir rain streaks for LA
    this.rainLines = this.createRainStreaks(340);
    // Horizontal storm-blasted ash/fire streaks for 2005 movie Hell windstorm
    this.hellWindLines = this.createHellWindStreaks(280);
    this.hellWindLines.visible = false;
    // Glowing volcanic embers
    this.emberPoints = this.createEmberPoints(320);
    this.emberPoints.visible = false;

    scene.add(this.rainLines, this.hellWindLines, this.emberPoints);
  }

  registerLaOnly(obj: THREE.Object3D): void {
    this.laOnlyMeshes.push(obj);
  }

  registerHellOnly(obj: THREE.Object3D): void {
    obj.visible = false;
    this.hellOnlyMeshes.push(obj);
  }

  private createRainStreaks(count: number): THREE.LineSegments {
    const positions = new Float32Array(count * 6);
    for (let i = 0; i < count; i += 1) {
      const x = ((i * 73) % 72) - 36;
      const y = ((i * 41) % 24) + 1.0;
      const z = ((i * 97) % 72) - 36;
      const idx = i * 6;
      positions[idx] = x;
      positions[idx + 1] = y;
      positions[idx + 2] = z;
      positions[idx + 3] = x - 0.16;
      positions[idx + 4] = y - 1.25;
      positions[idx + 5] = z + 0.08;
    }
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.LineBasicMaterial({
      color: 0x9fd2ff,
      transparent: true,
      opacity: 0.42,
      depthWrite: false
    });
    return new THREE.LineSegments(geom, mat);
  }

  private createHellWindStreaks(count: number): THREE.LineSegments {
    const positions = new Float32Array(count * 6);
    for (let i = 0; i < count; i += 1) {
      const x = ((i * 89) % 78) - 39;
      const y = ((i * 31) % 16) + 0.6;
      const z = ((i * 67) % 78) - 39;
      const idx = i * 6;
      positions[idx] = x;
      positions[idx + 1] = y;
      positions[idx + 2] = z;
      positions[idx + 3] = x + 2.4;
      positions[idx + 4] = y + 0.35;
      positions[idx + 5] = z - 0.4;
    }
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.LineBasicMaterial({
      color: 0xff8c38,
      transparent: true,
      opacity: 0.55,
      depthWrite: false
    });
    return new THREE.LineSegments(geom, mat);
  }

  private createEmberPoints(count: number): THREE.Points {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = ((i * 61) % 76) - 38;
      positions[i * 3 + 1] = ((i * 37) % 18) + 0.3;
      positions[i * 3 + 2] = ((i * 101) % 76) - 38;
    }
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xffb347,
      size: 0.24,
      transparent: true,
      opacity: 0.85,
      depthWrite: false
    });
    return new THREE.Points(geom, mat);
  }

  update(
    scene: THREE.Scene,
    realmBlend: number,
    centerX: number,
    centerZ: number,
    dt: number,
    reducedMotion: boolean,
    lightningFlash: number,
    elapsed: number
  ): void {
    const b = Math.max(0, Math.min(1, realmBlend));
    const bolt = Math.max(0, Math.min(1, lightningFlash)) * (1 - b);
    const hellPulse = b > 0.05 ? Math.sin(elapsed * 4.5) * 0.12 * b : 0;

    this.tmpSky.copy(LA_SKY).lerp(HELL_SKY, b);
    if (bolt > 0.01) this.tmpSky.lerp(LIGHTNING_SKY, bolt * 0.72);
    if (scene.background instanceof THREE.Color) {
      scene.background.copy(this.tmpSky);
    }

    this.fog.color.copy(LA_FOG).lerp(HELL_FOG, b);
    if (bolt > 0.01) this.fog.color.lerp(LIGHTNING_SKY, bolt * 0.55);
    this.fog.density = 0.0145 + b * 0.013 + hellPulse * 0.004;

    this.dirLight.color.copy(LA_SUN).lerp(HELL_SUN, b);
    this.dirLight.intensity = 1.1 + b * 0.5 + bolt * 2.4;
    this.hemiLight.color.copy(LA_AMBIENT).lerp(HELL_AMBIENT, b);
    this.hemiLight.intensity = 0.9 + bolt * 1.1;
    this.underGlowLight.intensity = b * (1.25 + hellPulse * 2.2);

    this.laGround.visible = b < 0.99;
    this.hellGround.visible = b > 0.01;
    (this.hellGround.material as THREE.MeshStandardMaterial).opacity = b;

    const showHell = b >= 0.5;
    for (const o of this.laOnlyMeshes) o.visible = !showHell;
    for (const o of this.hellOnlyMeshes) o.visible = showHell;

    // Rain streaks in LA vs horizontal fire-wind storm in Hell
    this.rainLines.position.set(centerX, 0, centerZ);
    this.hellWindLines.position.set(centerX, 0, centerZ);
    this.emberPoints.position.set(centerX, 0, centerZ);

    this.rainLines.visible = b < 0.85;
    this.hellWindLines.visible = b > 0.15;
    this.emberPoints.visible = b > 0.15;

    (this.rainLines.material as THREE.LineBasicMaterial).opacity = (1 - b) * (0.42 + bolt * 0.35);
    (this.hellWindLines.material as THREE.LineBasicMaterial).opacity = b * 0.62;
    (this.emberPoints.material as THREE.PointsMaterial).opacity = b * 0.88;

    if (!reducedMotion) {
      this.animateRain(dt);
      this.animateHellStorm(dt);
    }
  }

  private animateRain(dt: number): void {
    if (!this.rainLines.visible) return;
    const attr = this.rainLines.geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const dy = -26 * dt;
    const dx = -3.4 * dt;
    for (let i = 0; i < arr.length; i += 6) {
      let x = arr[i] + dx;
      let y = arr[i + 1] + dy;
      if (y < 0.4) {
        y = 24.5;
        x = ((x + 36 + 17) % 72) - 36;
      }
      arr[i] = x;
      arr[i + 1] = y;
      arr[i + 3] = x - 0.16;
      arr[i + 4] = y - 1.25;
    }
    attr.needsUpdate = true;
  }

  private animateHellStorm(dt: number): void {
    if (!this.hellWindLines.visible) return;
    const wAttr = this.hellWindLines.geometry.getAttribute("position") as THREE.BufferAttribute;
    const wArr = wAttr.array as Float32Array;
    const wx = 34 * dt;
    const wy = 4.5 * dt;
    for (let i = 0; i < wArr.length; i += 6) {
      let x = wArr[i] + wx;
      let y = wArr[i + 1] + wy;
      if (x > 39) x = -39;
      if (y > 17) y = 0.5;
      wArr[i] = x;
      wArr[i + 1] = y;
      wArr[i + 3] = x + 2.5;
      wArr[i + 4] = y + 0.35;
    }
    wAttr.needsUpdate = true;

    const eAttr = this.emberPoints.geometry.getAttribute("position") as THREE.BufferAttribute;
    const eArr = eAttr.array as Float32Array;
    for (let i = 0; i < eArr.length; i += 3) {
      let x = eArr[i] + 15 * dt;
      let y = eArr[i + 1] + 4.8 * dt;
      if (x > 38) x = -38;
      if (y > 18.5) y = 0.3;
      eArr[i] = x;
      eArr[i + 1] = y;
    }
    eAttr.needsUpdate = true;
  }
}
