import * as THREE from "three";
import type { WeaponId } from "./types";

export class HunterLeg extends THREE.Group {
  readonly knee = new THREE.Group();
  readonly ankle = new THREE.Group();
  readonly length = 0.4;

  constructor(side: number, pantsMat: THREE.Material, bootMat: THREE.Material) {
    super();
    this.position.set(side * 0.16, 0.8, 0);
    const segGeom = new THREE.CapsuleGeometry(0.085, this.length - 0.08, 4, 8);
    const thigh = new THREE.Mesh(segGeom, pantsMat);
    const shin = new THREE.Mesh(segGeom, bootMat);
    thigh.position.y = -this.length * 0.5;
    shin.position.y = -this.length * 0.5;

    this.knee.position.y = -this.length;
    this.ankle.position.y = -this.length;

    const boot = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.18, 4, 8), bootMat);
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

export interface HunterAnimRig {
  root: THREE.Group;
  torso: THREE.Group;
  headGroup: THREE.Group;
  coatLeftFlap: THREE.Mesh;
  coatRightFlap: THREE.Mesh;
  coatBackFlap: THREE.Mesh;
  leftLeg: HunterLeg;
  rightLeg: HunterLeg;
  rightArm: THREE.Group;
  leftArm: THREE.Group;
  revolverRightMesh: THREE.Group;
  revolverLeftMesh: THREE.Group;
  tojoMesh: THREE.Group;
  crossbowMesh: THREE.Group;
  sunlightMesh: THREE.Group;
  stakeMesh: THREE.Group;
  crossbowDrum: THREE.Mesh;
  muzzleFlash: THREE.Mesh;
  muzzleLight: THREE.PointLight;
}

export class HunterStrideController {
  private phase = 0;

  update(
    rig: HunterAnimRig,
    dt: number,
    speed: number,
    adsBlend: number,
    recoilKick: number,
    pitch: number,
    weapon: WeaponId,
    elapsed: number,
    stormWind: number,
    grappleActive = false
  ): void {
    const moving = Math.min(1, speed / 5.2);
    this.phase += speed * dt * 1.45;
    const swing = grappleActive ? 0.55 : Math.sin(this.phase) * moving;
    const liftL = grappleActive ? 0.28 : Math.max(0, Math.cos(this.phase)) * moving * 0.16;
    const liftR = grappleActive ? 0.14 : Math.max(0, -Math.cos(this.phase)) * moving * 0.16;

    rig.leftLeg.place(swing * 0.3, liftL);
    rig.rightLeg.place(-swing * 0.3, liftR);

    const breathe = Math.sin(elapsed * 2.2) * 0.014;
    rig.torso.position.y = 1.2 + breathe + Math.abs(Math.sin(this.phase)) * moving * 0.036;
    rig.torso.rotation.x = grappleActive ? -0.26 : -0.06 * adsBlend - 0.05 * moving;
    rig.torso.rotation.y = 0.24 * adsBlend;

    // Head & wide-brim hat follow vertical pitch subtly
    rig.headGroup.rotation.x = pitch * 0.48;

    // Dramatic billowing gothic leather coat flaps (extra dramatic sweep during Grapple Swing!)
    const billow = (grappleActive ? 0.68 : 0.12) + moving * 0.26 + stormWind * 0.3;
    const flutter = Math.sin(elapsed * (6.2 + stormWind * 12)) * (0.04 + stormWind * 0.11);
    rig.coatBackFlap.rotation.x = billow + flutter;
    rig.coatLeftFlap.rotation.z = -0.06 - stormWind * 0.12 - (grappleActive ? 0.22 : 0) - flutter * 0.5;
    rig.coatRightFlap.rotation.z = 0.06 + stormWind * 0.14 + (grappleActive ? 0.22 : 0) + flutter * 0.6;

    // Weapon visibility on 3P Van Helsing rig
    rig.revolverRightMesh.visible = weapon === "revolvers";
    rig.revolverLeftMesh.visible = weapon === "revolvers";
    rig.tojoMesh.visible = weapon === "tojo_blades";
    rig.crossbowMesh.visible = weapon === "gas_crossbow";
    rig.sunlightMesh.visible = weapon === "sunlight_bomb";
    rig.stakeMesh.visible = weapon === "silver_stake";

    // Right arm aims along pitch with ADS tuck and recoil
    rig.rightArm.rotation.x = 1.38 + pitch * 0.65 + adsBlend * 0.18 + recoilKick * 0.42;
    rig.rightArm.rotation.y = -0.14 * adsBlend;

    // Left arm fires Grapple Hook cable during aerial zip, or dual-wields / steadies crossbow / stake
    if (grappleActive) {
      rig.leftArm.rotation.x = 2.05;
      rig.leftArm.rotation.y = 0.08;
    } else if (weapon === "revolvers") {
      rig.leftArm.rotation.x = 1.34 + pitch * 0.6 + adsBlend * 0.18 + recoilKick * 0.25;
      rig.leftArm.rotation.y = 0.12 * adsBlend;
    } else if (weapon === "gas_crossbow" || weapon === "silver_stake") {
      rig.leftArm.rotation.x = 1.18 + pitch * 0.52;
      rig.leftArm.rotation.y = 0.35;
      if (weapon === "gas_crossbow") {
        rig.crossbowDrum.rotation.z += dt * (recoilKick > 0.1 ? 18 : 1.2);
      }
    } else {
      rig.leftArm.rotation.x = 0.45 - swing * 0.35;
      rig.leftArm.rotation.y = 0;
    }

    const flashing = recoilKick > 0.32;
    rig.muzzleFlash.visible = flashing;
    rig.muzzleLight.intensity = flashing ? recoilKick * 24 : 0;
    if (flashing) {
      rig.muzzleFlash.scale.setScalar(0.8 + recoilKick * 1.15);
      rig.muzzleFlash.rotation.z = elapsed * 54;
    }
  }
}
