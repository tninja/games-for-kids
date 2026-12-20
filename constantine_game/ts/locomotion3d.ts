import * as THREE from "three";

export class NoirLeg extends THREE.Group {
  readonly knee = new THREE.Group();
  readonly ankle = new THREE.Group();
  readonly length = 0.39;

  constructor(side: number, pantsMat: THREE.Material, bootMat: THREE.Material) {
    super();
    this.position.set(side * 0.16, 0.79, 0);
    const segGeom = new THREE.CapsuleGeometry(0.086, this.length - 0.08, 4, 8);
    const thigh = new THREE.Mesh(segGeom, pantsMat);
    const shin = new THREE.Mesh(segGeom, pantsMat);
    thigh.position.y = -this.length * 0.5;
    shin.position.y = -this.length * 0.5;

    this.knee.position.y = -this.length;
    this.ankle.position.y = -this.length;

    const boot = new THREE.Mesh(new THREE.CapsuleGeometry(0.086, 0.17, 4, 8), bootMat);
    boot.rotation.x = Math.PI * 0.5;
    boot.position.set(0, 0.02, -0.06);

    this.ankle.add(boot);
    this.knee.add(shin, this.ankle);
    this.add(thigh, this.knee);
  }

  place(forward: number, lift: number): void {
    const hip = this.position.y;
    const down = Math.max(0.24, Math.min(2 * this.length - 0.02, hip - lift));
    const reach = Math.min(2 * this.length - 0.01, Math.hypot(forward, down));
    const pitch = Math.atan2(forward, down);
    const bend = Math.acos(Math.max(-1, Math.min(1, reach / (2 * this.length))));
    this.rotation.set(pitch + bend, 0, 0);
    this.knee.rotation.x = -2 * bend;
    this.ankle.rotation.x = -pitch + bend;
  }
}

export interface HeroAnimRig {
  root: THREE.Group;
  torso: THREE.Group;
  coatLeftFlap: THREE.Mesh;
  coatRightFlap: THREE.Mesh;
  coatBackFlap: THREE.Mesh;
  leftLeg: NoirLeg;
  rightLeg: NoirLeg;
  rightArm: THREE.Group;
  leftArm: THREE.Group;
  sidearmMesh: THREE.Group;
  shotgunMesh: THREE.Group;
  lighterFlame: THREE.Mesh;
  lighterLight: THREE.PointLight;
  muzzleFlash: THREE.Mesh;
  muzzleLight: THREE.PointLight;
}

export class NoirStrideController {
  private phase = 0;

  update(
    rig: HeroAnimRig,
    dt: number,
    speed: number,
    adsBlend: number,
    recoilKick: number,
    scanPulse: number,
    elapsed: number,
    windIntensity: number
  ): void {
    const moving = Math.min(1, speed / 4.2);
    this.phase += speed * dt * 1.48;
    const swing = Math.sin(this.phase) * moving;
    const liftL = Math.max(0, Math.cos(this.phase)) * moving * 0.16;
    const liftR = Math.max(0, -Math.cos(this.phase)) * moving * 0.16;

    rig.leftLeg.place(swing * 0.29, liftL);
    rig.rightLeg.place(-swing * 0.29, liftR);

    // Subtle breathing + stride bob + dramatic ADS shoulder turn
    const breathe = Math.sin(elapsed * 2.3) * 0.014;
    rig.torso.position.y = 1.19 + breathe + Math.abs(Math.sin(this.phase)) * moving * 0.036;
    rig.torso.rotation.x = -0.07 * adsBlend - 0.05 * moving;
    rig.torso.rotation.y = 0.28 * adsBlend;

    // Billowing trenchcoat flaps react to running + Hell windstorm!
    const billow = 0.1 + moving * 0.24 + windIntensity * 0.28;
    const flutter = Math.sin(elapsed * (6.5 + windIntensity * 14)) * (0.04 + windIntensity * 0.11);
    rig.coatBackFlap.rotation.x = billow + flutter;
    rig.coatLeftFlap.rotation.z = -0.06 - windIntensity * 0.12 - flutter * 0.5;
    rig.coatRightFlap.rotation.z = 0.06 + windIntensity * 0.14 + flutter * 0.6;

    // Right arm aims weapon toward -Z with firm ADS tuck & sharp recoil
    rig.rightArm.rotation.x = 1.35 + adsBlend * 0.24 + recoilKick * 0.48;
    rig.rightArm.rotation.y = -0.14 * adsBlend;

    // Left arm holds iconic Gold Lighter (always softly glowing in the dark, flares on Truesight)
    const scanLift = Math.min(1, scanPulse * 1.45);
    rig.leftArm.rotation.x = 0.58 + scanLift * 1.05 - swing * 0.28 * (1 - scanLift);
    rig.lighterFlame.visible = true;
    const flameScale = 0.72 + Math.sin(elapsed * 26) * 0.16 + scanLift * 1.15;
    rig.lighterFlame.scale.setScalar(flameScale);
    rig.lighterLight.intensity = 2.6 + scanLift * 14.0 + Math.sin(elapsed * 19) * 0.45;

    // Dynamic muzzle flash + bright gold point light burst on firing
    const flashing = recoilKick > 0.3;
    rig.muzzleFlash.visible = flashing;
    rig.muzzleLight.intensity = flashing ? recoilKick * 28 : 0;
    if (flashing) {
      rig.muzzleFlash.scale.setScalar(0.85 + recoilKick * 1.25);
      rig.muzzleFlash.rotation.z = elapsed * 58;
    }
  }
}
