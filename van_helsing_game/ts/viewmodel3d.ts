import * as THREE from "three";
import type { WeaponId } from "./types";

export class FirstPersonViewmodel3D {
  readonly root = new THREE.Group();
  private revolversGroup = new THREE.Group();
  private leftRevolver = new THREE.Group();
  private rightRevolver = new THREE.Group();
  private leftCylinder!: THREE.Mesh;
  private rightCylinder!: THREE.Mesh;
  private tojoGroup = new THREE.Group();
  private tojoDisc: THREE.Group;
  private crossbowGroup = new THREE.Group();
  private crossbowDrum: THREE.Group;
  private muzzleFlash: THREE.Mesh;
  private muzzleLight: THREE.PointLight;

  constructor() {
    // Dedicated camera-space rim & fill lights so metallic 1P weapons always gleam vividly
    const keyLight = new THREE.PointLight(0xe0f2fe, 2.4, 3.2);
    keyLight.position.set(0.15, 0.35, -0.1);
    const warmFill = new THREE.PointLight(0xffcf82, 1.35, 3.0);
    warmFill.position.set(-0.35, -0.05, -0.2);
    this.root.add(keyLight, warmFill);

    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xeaf2ff,
      metalness: 0.9,
      roughness: 0.18,
      emissive: 0x1e293b,
      emissiveIntensity: 0.16
    });
    const darkSteelMat = new THREE.MeshStandardMaterial({
      color: 0x2b3444,
      metalness: 0.82,
      roughness: 0.32
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xf0b23a,
      metalness: 0.88,
      roughness: 0.22,
      emissive: 0x452204,
      emissiveIntensity: 0.22
    });
    const walnutMat = new THREE.MeshStandardMaterial({
      color: 0x6b3b1e,
      roughness: 0.62
    });
    const gloveMat = new THREE.MeshStandardMaterial({
      color: 0x1e1d24,
      roughness: 0.72
    });
    const gasGlowMat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.1,
      roughness: 0.18
    });

    // 1. Sculpted Dual Silver Revolvers (1888 engraved octagonal barrels + fluted cylinders + brass guards)
    const buildRevolver = (side: number): { group: THREE.Group; cyl: THREE.Mesh } => {
      const g = new THREE.Group();

      // Gloved wrist & hand
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.054, 0.18, 10), gloveMat);
      cuff.rotation.x = Math.PI * 0.42;
      cuff.position.set(side * 0.015, -0.12, 0.14);
      const hand = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.085, 0.1), gloveMat);
      hand.position.set(0, -0.06, 0.05);

      // Carved walnut grip & brass pommel
      const grip = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.14, 0.075), walnutMat);
      grip.position.set(0, -0.08, 0.055);
      grip.rotation.x = 0.32;
      const pommel = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.022, 0.08), brassMat);
      pommel.position.set(0, -0.145, 0.075);

      // Frame & fluted silver 6-shot cylinder
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.068, 0.15), darkSteelMat);
      frame.position.set(0, 0.008, -0.02);
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.084, 8), silverMat);
      cyl.rotation.x = Math.PI * 0.5;
      cyl.position.set(0, 0.014, -0.025);
      const brassTrim = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.016, 0.12), brassMat);
      brassTrim.position.set(0, 0.046, -0.03);

      // Octagonal gleaming silver barrel + ejector rod + front blade sight
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.31, 8), silverMat);
      barrel.rotation.x = Math.PI * 0.5;
      barrel.position.set(0, 0.028, -0.22);
      const underLug = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.25, 8), darkSteelMat);
      underLug.rotation.x = Math.PI * 0.5;
      underLug.position.set(0, 0.002, -0.19);
      const topRib = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.012, 0.29), brassMat);
      topRib.position.set(0, 0.048, -0.21);
      const frontSight = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.022, 0.018), brassMat);
      frontSight.position.set(0, 0.06, -0.355);
      const hammer = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.032, 0.025), silverMat);
      hammer.position.set(0, 0.052, 0.045);
      hammer.rotation.x = -0.45;
      const guard = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.006, 6, 12), brassMat);
      guard.rotation.y = Math.PI * 0.5;
      guard.position.set(0, -0.035, -0.035);

      g.add(cuff, hand, grip, pommel, frame, cyl, brassTrim, barrel, underLug, topRib, frontSight, hammer, guard);
      return { group: g, cyl };
    };

    const leftBuilt = buildRevolver(-1);
    const rightBuilt = buildRevolver(1);
    this.leftRevolver = leftBuilt.group;
    this.leftCylinder = leftBuilt.cyl;
    this.rightRevolver = rightBuilt.group;
    this.rightCylinder = rightBuilt.cyl;
    this.leftRevolver.position.set(-0.27, -0.21, -0.42);
    this.leftRevolver.rotation.y = -0.07;
    this.rightRevolver.position.set(0.27, -0.21, -0.42);
    this.rightRevolver.rotation.y = 0.07;
    this.revolversGroup.add(this.leftRevolver, this.rightRevolver);

    // 2. Sculpted Tojo Spinning Saw-Blades (steampunk gauntlet + 8-tooth serrated silver disc)
    const gauntlet = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.095, 0.34), gloveMat);
    gauntlet.position.set(0, -0.045, 0.02);
    const railL = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.03, 0.32), brassMat);
    railL.position.set(-0.06, 0.01, -0.04);
    const railR = railL.clone();
    railR.position.x = 0.06;
    const guardArch = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.014, 8, 20, Math.PI), brassMat);
    guardArch.rotation.x = Math.PI * 0.5;
    guardArch.position.set(0, 0.028, -0.1);

    this.tojoDisc = new THREE.Group();
    this.tojoDisc.position.set(0, 0.035, -0.17);
    const discRing = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.018, 6, 16), silverMat);
    discRing.rotation.x = Math.PI * 0.5;
    const discPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.012, 16), darkSteelMat);
    const discHub = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.034, 10), brassMat);
    const rubyCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.024, 0), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    rubyCore.position.y = 0.015;
    this.tojoDisc.add(discRing, discPlate, discHub, rubyCore);
    for (let i = 0; i < 8; i += 1) {
      const a = (i / 8) * Math.PI * 2;
      const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.062, 4), silverMat);
      tooth.position.set(Math.cos(a) * 0.148, 0, Math.sin(a) * 0.148);
      tooth.rotation.z = -Math.PI * 0.5;
      tooth.rotation.y = -a + 0.3;
      this.tojoDisc.add(tooth);
    }
    this.tojoGroup.add(gauntlet, railL, railR, guardArch, this.tojoDisc);
    this.tojoGroup.position.set(0.24, -0.21, -0.44);
    this.tojoGroup.rotation.y = 0.06;

    // 3. Sculpted Automatic Gas-Propelled Crossbow (curved steel limbs, glowing gas cylinder, 24-bolt brass drum!)
    const stock = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.092, 0.5), walnutMat);
    stock.position.set(0, -0.042, -0.03);
    const foreGrip = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.1, 0.09), gloveMat);
    foreGrip.position.set(-0.02, -0.11, -0.18);
    const track = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.028, 0.48), darkSteelMat);
    track.position.set(0, 0.018, -0.14);
    const brassRailL = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.018, 0.44), brassMat);
    brassRailL.position.set(-0.032, 0.028, -0.14);
    const brassRailR = brassRailL.clone();
    brassRailR.position.x = 0.032;

    // Swept dual-stage steel bow prod limbs + brass pulley cams + silver bowstring
    const buildLimb = (side: number): THREE.Group => {
      const lg = new THREE.Group();
      const inner = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.032, 0.038), darkSteelMat);
      inner.position.set(side * 0.09, 0.022, -0.32);
      inner.rotation.y = -side * 0.28;
      const outer = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.024, 0.03), silverMat);
      outer.position.set(side * 0.23, 0.022, -0.25);
      outer.rotation.y = -side * 0.62;
      const cam = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.038, 10), brassMat);
      cam.position.set(side * 0.3, 0.022, -0.2);
      lg.add(inner, outer, cam);
      return lg;
    };
    const bowstring = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.58, 6), silverMat);
    bowstring.rotation.z = Math.PI * 0.5;
    bowstring.position.set(0, 0.028, -0.19);

    // Glowing pressurized gas canister & brass manifold
    const gasTube = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.22, 12), gasGlowMat);
    gasTube.rotation.x = Math.PI * 0.5;
    gasTube.position.set(-0.078, -0.015, -0.14);
    const gasCapF = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.028, 12), brassMat);
    gasCapF.rotation.x = Math.PI * 0.5;
    gasCapF.position.set(-0.078, -0.015, -0.25);
    const gasCapB = gasCapF.clone();
    gasCapB.position.z = -0.03;

    // Sight ring aligned cleanly above track
    const sightRing = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.005, 6, 16), brassMat);
    sightRing.position.set(0, 0.068, -0.34);

    // Rotating 24-bolt brass drum packed with silver arrows
    this.crossbowDrum = new THREE.Group();
    this.crossbowDrum.position.set(0, -0.072, -0.19);
    const drumCore = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.16, 14), brassMat);
    drumCore.rotation.x = Math.PI * 0.5;
    const drumBand = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.076, 0.028, 14), darkSteelMat);
    drumBand.rotation.x = Math.PI * 0.5;
    this.crossbowDrum.add(drumCore, drumBand);
    for (let i = 0; i < 8; i += 1) {
      const a = (i / 8) * Math.PI * 2;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.01, 0.046, 5), silverMat);
      tip.rotation.x = -Math.PI * 0.5;
      tip.position.set(Math.cos(a) * 0.052, Math.sin(a) * 0.052, -0.095);
      this.crossbowDrum.add(tip);
    }

    const activeBolt = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.34, 6), silverMat);
    activeBolt.rotation.x = Math.PI * 0.5;
    activeBolt.position.set(0, 0.038, -0.23);
    const boltHead = new THREE.Mesh(new THREE.ConeGeometry(0.015, 0.044, 4), silverMat);
    boltHead.rotation.x = -Math.PI * 0.5;
    boltHead.position.set(0, 0.038, -0.41);

    this.crossbowGroup.add(
      stock,
      foreGrip,
      track,
      brassRailL,
      brassRailR,
      buildLimb(-1),
      buildLimb(1),
      bowstring,
      gasTube,
      gasCapF,
      gasCapB,
      sightRing,
      this.crossbowDrum,
      activeBolt,
      boltHead
    );
    this.crossbowGroup.position.set(0.22, -0.21, -0.45);
    this.crossbowGroup.rotation.y = 0.05;

    // Additive muzzle star flash + dynamic muzzle flash light
    this.muzzleFlash = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.075, 0),
      new THREE.MeshBasicMaterial({
        color: 0xfef08a,
        transparent: true,
        opacity: 0.94,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    this.muzzleFlash.visible = false;
    this.muzzleLight = new THREE.PointLight(0xfde047, 0, 5);
    this.root.add(
      this.revolversGroup,
      this.tojoGroup,
      this.crossbowGroup,
      this.muzzleFlash,
      this.muzzleLight
    );
  }

  update(
    weapon: WeaponId,
    dt: number,
    walkBob: number,
    speed: number,
    adsBlend: number,
    recoilKick: number,
    recoilHand: number,
    alpha: number,
    visible: boolean,
    reloading: boolean,
    reducedMotion: boolean
  ): void {
    this.root.visible = visible && alpha > 0.02;
    if (!this.root.visible) return;

    this.revolversGroup.visible = weapon === "revolvers";
    this.tojoGroup.visible = weapon === "tojo_blades";
    this.crossbowGroup.visible = weapon === "gas_crossbow";

    const moveFactor = Math.min(1, speed / 5.5) * (1 - adsBlend * 0.65);
    const bobX = reducedMotion ? 0 : Math.cos(walkBob) * 0.015 * moveFactor;
    const bobY = reducedMotion ? 0 : Math.abs(Math.sin(walkBob)) * 0.016 * moveFactor;
    const tuckY = -(1 - alpha) * 0.26 - (reloading ? 0.1 : 0);

    this.root.position.set(bobX, bobY + tuckY, 0);

    if (weapon === "revolvers") {
      const adsIn = adsBlend * 0.11;
      const kickL = recoilHand < 0 ? recoilKick : recoilKick * 0.15;
      const kickR = recoilHand > 0 ? recoilKick : recoilKick * 0.15;
      this.leftRevolver.position.set(-0.27 + adsIn, -0.21 + adsBlend * 0.055 + kickL * 0.032, -0.42 + kickL * 0.065);
      this.leftRevolver.rotation.x = kickL * 0.38;
      this.rightRevolver.position.set(0.27 - adsIn, -0.21 + adsBlend * 0.055 + kickR * 0.032, -0.42 + kickR * 0.065);
      this.rightRevolver.rotation.x = kickR * 0.38;
      if (kickL > 0.25) this.leftCylinder.rotation.y += dt * 16;
      if (kickR > 0.25) this.rightCylinder.rotation.y += dt * 16;
      this.muzzleFlash.position.set(recoilHand > 0 ? 0.27 - adsIn : -0.27 + adsIn, -0.17 + adsBlend * 0.05, -0.78);
    } else if (weapon === "tojo_blades") {
      this.tojoDisc.rotation.y += dt * (recoilKick > 0.15 ? 42 : 11);
      this.tojoGroup.position.set(0.24 - adsBlend * 0.13, -0.21 + adsBlend * 0.06, -0.44 + recoilKick * 0.09);
      this.tojoGroup.rotation.x = recoilKick * 0.26;
      this.muzzleFlash.position.set(0.24 - adsBlend * 0.13, -0.17 + adsBlend * 0.06, -0.74);
    } else {
      this.crossbowDrum.rotation.z += dt * (reloading ? 10 : recoilKick > 0.08 ? 30 : 0.9);
      this.crossbowGroup.position.set(0.22 - adsBlend * 0.16, -0.21 + adsBlend * 0.075, -0.45 + recoilKick * 0.05);
      this.crossbowGroup.rotation.x = recoilKick * 0.14 + (reloading ? -0.35 : 0);
      this.crossbowGroup.rotation.y = 0.05 * (1 - adsBlend);
      this.muzzleFlash.position.set(0.22 - adsBlend * 0.16, -0.15 + adsBlend * 0.075, -0.84);
    }

    const showFlash = recoilKick > 0.34;
    this.muzzleFlash.visible = showFlash;
    this.muzzleLight.intensity = showFlash ? recoilKick * 9 : 0;
    this.muzzleLight.position.copy(this.muzzleFlash.position);
    if (showFlash) {
      this.muzzleFlash.scale.setScalar(0.85 + recoilKick * 0.95);
      this.muzzleFlash.rotation.z += dt * 48;
    }
  }
}
