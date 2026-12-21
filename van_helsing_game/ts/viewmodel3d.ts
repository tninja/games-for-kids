import * as THREE from "three";
import type { FormId, WeaponId } from "./types";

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
  private sunlightGroup = new THREE.Group();
  private sunlightOrb!: THREE.Mesh;
  private stakeGroup = new THREE.Group();
  private stakeBolt!: THREE.Mesh;
  private werewolfClawsGroup = new THREE.Group();
  private leftWolfArm = new THREE.Group();
  private rightWolfArm = new THREE.Group();
  private muzzleFlash: THREE.Mesh;
  private muzzleLight: THREE.PointLight;

  constructor() {
    // Dedicated camera-space rim & fill lights so metallic 1P weapons & silver claws always gleam vividly
    const keyLight = new THREE.PointLight(0xe0f2fe, 2.5, 3.4);
    keyLight.position.set(0.15, 0.35, -0.1);
    const warmFill = new THREE.PointLight(0xffcf82, 1.4, 3.0);
    warmFill.position.set(-0.35, -0.05, -0.2);
    this.root.add(keyLight, warmFill);

    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xeaf2ff,
      metalness: 0.9,
      roughness: 0.18,
      emissive: 0x1e293b,
      emissiveIntensity: 0.18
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
    const solarMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.35,
      roughness: 0.15,
      metalness: 0.2
    });
    const wolfFurMat = new THREE.MeshStandardMaterial({
      color: 0x525d73,
      roughness: 0.82,
      metalness: 0.15,
      emissive: 0x1e293b,
      emissiveIntensity: 0.28
    });
    const wolfClawMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      emissive: 0x7dd3fc,
      emissiveIntensity: 0.52,
      metalness: 0.92,
      roughness: 0.14
    });

    // 1. Sculpted Dual Silver Revolvers
    const buildRevolver = (side: number): { group: THREE.Group; cyl: THREE.Mesh } => {
      const g = new THREE.Group();
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.054, 0.18, 10), gloveMat);
      cuff.rotation.x = Math.PI * 0.42;
      cuff.position.set(side * 0.015, -0.12, 0.14);
      const hand = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.085, 0.1), gloveMat);
      hand.position.set(0, -0.06, 0.05);
      const grip = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.14, 0.075), walnutMat);
      grip.position.set(0, -0.08, 0.055);
      grip.rotation.x = 0.32;
      const pommel = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.022, 0.08), brassMat);
      pommel.position.set(0, -0.145, 0.075);
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.068, 0.15), darkSteelMat);
      frame.position.set(0, 0.008, -0.02);
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.084, 8), silverMat);
      cyl.rotation.x = Math.PI * 0.5;
      cyl.position.set(0, 0.014, -0.025);
      const brassTrim = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.016, 0.12), brassMat);
      brassTrim.position.set(0, 0.046, -0.03);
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

    // 2. Sculpted Tojo Spinning Saw-Blades
    const gauntlet = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.095, 0.34), gloveMat);
    gauntlet.position.set(0, -0.045, 0.02);
    const railL = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.03, 0.32), brassMat);
    railL.position.set(-0.06, 0.01, -0.04);
    const railR = railL.clone();
    railR.position.x = 0.06;
    const guardArch = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.014, 8, 20, Math.PI), brassMat);
    guardArch.rotation.x = Math.PI * 0.5;
    guardArch.position.set(0, 0.028, -0.1);

    // Sculpted 12-tooth ExtrudeGeometry serrated silver Tojo Saw-Blade!
    this.tojoDisc = new THREE.Group();
    this.tojoDisc.position.set(0, 0.035, -0.17);
    const sawShape = new THREE.Shape();
    const teeth = 12;
    for (let i = 0; i < teeth; i += 1) {
      const a0 = (i / teeth) * Math.PI * 2;
      const a1 = ((i + 0.45) / teeth) * Math.PI * 2;
      const a2 = ((i + 0.72) / teeth) * Math.PI * 2;
      const x0 = Math.cos(a0) * 0.115;
      const y0 = Math.sin(a0) * 0.115;
      if (i === 0) sawShape.moveTo(x0, y0);
      else sawShape.lineTo(x0, y0);
      sawShape.lineTo(Math.cos(a1) * 0.165, Math.sin(a1) * 0.165);
      sawShape.lineTo(Math.cos(a2) * 0.125, Math.sin(a2) * 0.125);
    }
    sawShape.closePath();
    const sawMesh = new THREE.Mesh(
      new THREE.ExtrudeGeometry(sawShape, { depth: 0.012, bevelEnabled: false }),
      silverMat
    );
    sawMesh.rotation.x = Math.PI * 0.5;
    sawMesh.position.y = 0.006;
    const discHub = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.034, 12), brassMat);
    const rubyCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.025, 0),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    rubyCore.position.y = 0.018;
    this.tojoDisc.add(sawMesh, discHub, rubyCore);
    this.tojoGroup.add(gauntlet, railL, railR, guardArch, this.tojoDisc);
    this.tojoGroup.position.set(0.24, -0.21, -0.44);
    this.tojoGroup.rotation.y = 0.06;

    // 3. Sculpted Automatic Gas-Propelled Crossbow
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
    const gasTube = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.22, 12), gasGlowMat);
    gasTube.rotation.x = Math.PI * 0.5;
    gasTube.position.set(-0.078, -0.015, -0.14);
    const gasCapF = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.028, 12), brassMat);
    gasCapF.rotation.x = Math.PI * 0.5;
    gasCapF.position.set(-0.078, -0.015, -0.25);
    const gasCapB = gasCapF.clone();
    gasCapB.position.z = -0.03;
    const sightRing = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.005, 6, 16), brassMat);
    sightRing.position.set(0, 0.068, -0.34);
    const gaugeRim = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.014, 14), brassMat);
    gaugeRim.rotation.z = Math.PI * 0.5;
    gaugeRim.position.set(0.056, 0.026, -0.09);
    const gaugeFace = new THREE.Mesh(
      new THREE.CircleGeometry(0.021, 14),
      new THREE.MeshBasicMaterial({ color: 0xfef3c7 })
    );
    gaugeFace.rotation.y = Math.PI * 0.5;
    gaugeFace.position.set(0.064, 0.026, -0.09);
    this.crossbowGroup.add(gaugeRim, gaugeFace);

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

    // 4. Sunlight Flash Bomb / Holy Water Phial (faceted golden crystal flask + brass filigree cage)
    const phialHand = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.09, 0.14), gloveMat);
    phialHand.position.set(0, -0.09, 0.05);
    this.sunlightOrb = new THREE.Mesh(new THREE.OctahedronGeometry(0.095, 1), solarMat);
    this.sunlightOrb.position.set(0, 0.035, -0.06);
    const cageRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.102, 0.009, 6, 18), brassMat);
    cageRing1.position.copy(this.sunlightOrb.position);
    const cageRing2 = cageRing1.clone();
    cageRing2.rotation.y = Math.PI * 0.5;
    const stopper = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, 0.055, 8), brassMat);
    stopper.position.set(0, 0.145, -0.06);
    this.sunlightGroup.add(phialHand, this.sunlightOrb, cageRing1, cageRing2, stopper);
    this.sunlightGroup.position.set(-0.22, -0.19, -0.42);

    // 5. Silver Stake Heavy Launcher (mahogany stock, twin brass rails, glowing inscribed silver stake)
    const stakeStock = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.52), walnutMat);
    stakeStock.position.set(0, -0.045, 0.02);
    const sRailL = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.036, 0.56), brassMat);
    sRailL.position.set(-0.055, 0.03, -0.2);
    const sRailR = sRailL.clone();
    sRailR.position.x = 0.055;
    const breechCollar = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.014, 8, 16), brassMat);
    breechCollar.position.set(0, 0.03, -0.38);
    this.stakeBolt = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.62, 8), wolfClawMat);
    this.stakeBolt.rotation.x = -Math.PI * 0.5;
    this.stakeBolt.position.set(0, 0.03, -0.34);
    this.stakeGroup.add(stakeStock, sRailL, sRailR, breechCollar, this.stakeBolt);
    this.stakeGroup.position.set(0.24, -0.21, -0.46);

    // 6. Silver Moon Werewolf Claws (muscular dark-silver furred forearms + spiked cuffs + fierce curved silver talons!)
    const darkFurMat = new THREE.MeshStandardMaterial({
      color: 0x2b3344,
      roughness: 0.88,
      metalness: 0.12
    });
    const buildWolfClawArm = (side: number): THREE.Group => {
      const g = new THREE.Group();
      const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.082, 0.34, 6, 10), darkFurMat);
      forearm.rotation.x = Math.PI * 0.44;
      forearm.position.set(side * 0.05, -0.14, 0.08);
      // Jagged silver fur hackles along the muscular forearm
      for (let t = 0; t < 4; t += 1) {
        const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.044, 0.14, 5), wolfFurMat);
        tuft.position.set(side * (0.075 - t * 0.012), -0.09 + t * 0.02, 0.08 - t * 0.065);
        tuft.rotation.z = -side * 0.72;
        tuft.rotation.x = 0.25;
        g.add(tuft);
      }
      const paw = new THREE.Mesh(new THREE.IcosahedronGeometry(0.086, 1), darkFurMat);
      paw.scale.set(1.18, 0.65, 1.32);
      paw.position.set(0, -0.04, -0.11);
      g.add(forearm, paw);

      // 4 Long fierce curved razor-silver werewolf claws angled dynamically inward!
      for (let i = -1; i <= 2; i += 1) {
        const finger = new THREE.Mesh(new THREE.CapsuleGeometry(0.017, 0.065, 4, 6), wolfFurMat);
        finger.rotation.x = Math.PI * 0.48;
        finger.position.set((i - 0.5) * 0.046, -0.025, -0.185);
        // Sculpted curved ExtrudeGeometry razor-silver wolf talon!
        const talonShape = new THREE.Shape();
        talonShape.moveTo(0, 0);
        talonShape.quadraticCurveTo(0.032, 0.12, 0.0, 0.25);
        talonShape.quadraticCurveTo(-0.018, 0.13, -0.018, 0);
        talonShape.closePath();
        const claw = new THREE.Mesh(
          new THREE.ExtrudeGeometry(talonShape, { depth: 0.014, bevelEnabled: false }),
          wolfClawMat
        );
        claw.rotation.x = -Math.PI * 0.54;
        claw.rotation.y = Math.PI * 0.5;
        claw.rotation.z = -side * 0.12 - (i - 0.5) * 0.09;
        claw.position.set((i - 0.5) * 0.052, 0.01, -0.21);
        g.add(finger, claw);
      }
      return g;
    };
    this.leftWolfArm = buildWolfClawArm(-1);
    this.rightWolfArm = buildWolfClawArm(1);
    this.leftWolfArm.position.set(-0.32, -0.2, -0.38);
    this.leftWolfArm.rotation.set(0.12, -0.2, -0.22);
    this.rightWolfArm.position.set(0.32, -0.2, -0.38);
    this.rightWolfArm.rotation.set(0.12, 0.2, 0.22);
    this.werewolfClawsGroup.add(this.leftWolfArm, this.rightWolfArm);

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
      this.sunlightGroup,
      this.stakeGroup,
      this.werewolfClawsGroup,
      this.muzzleFlash,
      this.muzzleLight
    );
  }

  update(
    weapon: WeaponId,
    form: FormId,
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

    const isWolf = form === "werewolf";
    this.werewolfClawsGroup.visible = isWolf;
    this.revolversGroup.visible = !isWolf && weapon === "revolvers";
    this.tojoGroup.visible = !isWolf && weapon === "tojo_blades";
    this.crossbowGroup.visible = !isWolf && weapon === "gas_crossbow";
    this.sunlightGroup.visible = !isWolf && weapon === "sunlight_bomb";
    this.stakeGroup.visible = !isWolf && weapon === "silver_stake";

    const moveFactor = Math.min(1, speed / 5.5) * (1 - adsBlend * 0.65);
    const bobX = reducedMotion ? 0 : Math.cos(walkBob) * 0.016 * moveFactor;
    const bobY = reducedMotion ? 0 : Math.abs(Math.sin(walkBob)) * 0.018 * moveFactor;
    const tuckY = -(1 - alpha) * 0.26 - (!isWolf && reloading ? 0.1 : 0);

    this.root.position.set(bobX, bobY + tuckY, 0);

    if (isWolf) {
      // Dramatic alternating diagonal Silver Moon Werewolf claw slashes!
      const slashL = recoilHand < 0 ? recoilKick : recoilKick * 0.18;
      const slashR = recoilHand > 0 ? recoilKick : recoilKick * 0.18;
      this.leftWolfArm.position.set(-0.34 + slashL * 0.28, -0.22 + slashL * 0.14, -0.4 - slashL * 0.18);
      this.leftWolfArm.rotation.set(slashL * 0.45, -slashL * 0.55, -slashL * 0.5);
      this.rightWolfArm.position.set(0.34 - slashR * 0.28, -0.22 + slashR * 0.14, -0.4 - slashR * 0.18);
      this.rightWolfArm.rotation.set(slashR * 0.45, slashR * 0.55, slashR * 0.5);
      this.muzzleFlash.visible = false;
      this.muzzleLight.intensity = recoilKick > 0.25 ? recoilKick * 5 : 0;
      this.muzzleLight.color.setHex(0x7dd3fc);
      return;
    }

    this.muzzleLight.color.setHex(0xfde047);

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
    } else if (weapon === "sunlight_bomb") {
      this.sunlightOrb.rotation.y += dt * 2.2;
      this.sunlightGroup.position.set(-0.2 + adsBlend * 0.12, -0.19 + recoilKick * 0.12, -0.42 - recoilKick * 0.16);
      this.sunlightGroup.rotation.x = -recoilKick * 0.65;
      this.muzzleFlash.position.set(-0.2 + adsBlend * 0.12, -0.14, -0.58);
    } else if (weapon === "silver_stake") {
      this.stakeGroup.position.set(0.24 - adsBlend * 0.18, -0.21 + adsBlend * 0.07, -0.46 + recoilKick * 0.12);
      this.stakeGroup.rotation.x = recoilKick * 0.24;
      this.stakeBolt.position.z = -0.34 + recoilKick * 0.16;
      this.muzzleFlash.position.set(0.24 - adsBlend * 0.18, -0.16 + adsBlend * 0.07, -0.88);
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
