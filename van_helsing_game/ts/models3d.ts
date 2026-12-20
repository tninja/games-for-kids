import * as THREE from "three";
import { HunterLeg, type HunterAnimRig } from "./locomotion3d";
import type { WeaponId } from "./types";

export function buildVanHelsingRig(): HunterAnimRig {
  const root = new THREE.Group();

  // Slightly lifted charcoal-indigo leather tones so rim/moonlight shows sculptural folds
  const coatMat = new THREE.MeshStandardMaterial({
    color: 0x262b38,
    roughness: 0.56,
    metalness: 0.18
  });
  const mantleMat = new THREE.MeshStandardMaterial({
    color: 0x1e2230,
    roughness: 0.5,
    metalness: 0.24
  });
  const vestMat = new THREE.MeshStandardMaterial({ color: 0x3b2327, roughness: 0.65 });
  const cravatMat = new THREE.MeshStandardMaterial({ color: 0xa61c2e, roughness: 0.55 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xdfb99d, roughness: 0.6 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x271a14, roughness: 0.72 });
  const hatMat = new THREE.MeshStandardMaterial({ color: 0x1b1e28, roughness: 0.62, metalness: 0.16 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x201a18, roughness: 0.44, metalness: 0.26 });
  const silverMat = new THREE.MeshStandardMaterial({
    color: 0xeaf2ff,
    metalness: 0.92,
    roughness: 0.18
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xf0b23a,
    metalness: 0.88,
    roughness: 0.24
  });

  const leftLeg = new HunterLeg(-1, coatMat, bootMat);
  const rightLeg = new HunterLeg(1, coatMat, bootMat);
  root.add(leftLeg, rightLeg);

  const torso = new THREE.Group();
  torso.position.y = 1.2;
  root.add(torso);

  // Sculpted torso, tailored shoulders & iconic 2004 film layered leather shoulder mantle
  const chest = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.38, 6, 12), coatMat);
  const shoulders = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.15, 0.3), mantleMat);
  shoulders.position.set(0, 0.22, 0.01);
  const mantleBack = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.44, 12, 1, true), mantleMat);
  mantleBack.position.set(0, 0.12, 0.03);
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.23, 0.16, 12, 1, true, Math.PI * 0.2, Math.PI * 1.6),
    mantleMat
  );
  collar.position.set(0, 0.34, 0.02);

  const vest = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.4, 0.12), vestMat);
  vest.position.set(0, 0.04, -0.19);
  const cravat = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.16, 0.08), cravatMat);
  cravat.position.set(0, 0.18, -0.22);

  // Belt with gleaming brass buckle + cross-chest leather bandolier carrying silver stakes
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.255, 0.26, 0.075, 14), bootMat);
  belt.position.set(0, -0.12, 0);
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.08, 0.06), brassMat);
  buckle.position.set(0, -0.12, -0.25);
  const backBuckle = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.055, 0.05), silverMat);
  backBuckle.position.set(0, -0.12, 0.25);
  const strap = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.62, 0.32), bootMat);
  strap.rotation.z = 0.52;
  for (let i = -1; i <= 1; i += 1) {
    const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.008, 0.16, 6), silverMat);
    stake.position.set(i * 0.08, 0.06 + i * 0.05, 0.22);
    stake.rotation.z = -0.5;
    torso.add(stake);
  }
  torso.add(chest, shoulders, mantleBack, collar, vest, cravat, belt, buckle, backBuckle, strap);

  // Billowing split leather trenchcoat skirts with subtle silver hem trim
  const flapBackGeom = new THREE.BoxGeometry(0.52, 0.82, 0.06);
  flapBackGeom.translate(0, -0.41, 0);
  const coatBackFlap = new THREE.Mesh(flapBackGeom, coatMat);
  coatBackFlap.position.set(0, -0.13, 0.21);
  const hemTrim = new THREE.Mesh(new THREE.BoxGeometry(0.53, 0.03, 0.07), brassMat);
  hemTrim.position.set(0, -0.78, 0);
  coatBackFlap.add(hemTrim);

  const flapSideGeom = new THREE.BoxGeometry(0.065, 0.76, 0.36);
  flapSideGeom.translate(0, -0.38, 0);
  const coatLeftFlap = new THREE.Mesh(flapSideGeom, coatMat);
  coatLeftFlap.position.set(-0.25, -0.13, 0.02);
  const coatRightFlap = new THREE.Mesh(flapSideGeom, coatMat);
  coatRightFlap.position.set(0.25, -0.13, 0.02);
  torso.add(coatBackFlap, coatLeftFlap, coatRightFlap);

  // Sculpted head + facial features (brows, eyes, nose) + flowing hair + iconic tilted wide-brim hat
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.47, 0);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), skinMat);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.06, 5), skinMat);
  nose.rotation.x = -Math.PI * 0.5;
  nose.position.set(0, -0.005, -0.16);
  const browL = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.014, 0.025), hairMat);
  browL.position.set(-0.052, 0.045, -0.145);
  browL.rotation.z = -0.14;
  const browR = browL.clone();
  browR.position.x = 0.052;
  browR.rotation.z = 0.14;
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0 });
  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.017, 6, 6), eyeMat);
  eyeL.position.set(-0.05, 0.022, -0.148);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.05;
  const hairBack = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.2, 5, 10), hairMat);
  hairBack.position.set(0, -0.05, 0.1);
  const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.4, 0.03, 20), hatMat);
  hatBrim.position.set(0, 0.11, -0.01);
  hatBrim.rotation.x = 0.09;
  hatBrim.rotation.z = -0.05;
  const hatCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.185, 0.21, 14), hatMat);
  hatCrown.position.set(0, 0.22, -0.01);
  hatCrown.rotation.z = -0.05;
  const hatBand = new THREE.Mesh(new THREE.CylinderGeometry(0.186, 0.19, 0.04, 14), silverMat);
  hatBand.position.set(0, 0.145, -0.01);
  hatBand.rotation.z = -0.05;
  headGroup.add(head, nose, browL, browR, eyeL, eyeR, hairBack, hatBrim, hatCrown, hatBand);
  torso.add(headGroup);

  // Arms & 3P weapons
  const buildArm = (side: number): THREE.Group => {
    const arm = new THREE.Group();
    arm.position.set(side * 0.32, 0.22, -0.02);
    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.42, 4, 8), coatMat);
    sleeve.position.y = -0.22;
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.074, 0.08, 8), brassMat);
    cuff.position.y = -0.42;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 8), bootMat);
    hand.position.y = -0.5;
    arm.add(sleeve, cuff, hand);
    return arm;
  };

  const rightArm = buildArm(1);
  const leftArm = buildArm(-1);
  torso.add(rightArm, leftArm);

  const makeSmallRevolver = (): THREE.Group => {
    const g = new THREE.Group();
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.07, 0.36), silverMat);
    b.position.set(0, -0.5, -0.16);
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.09, 8), brassMat);
    cyl.rotation.x = Math.PI * 0.5;
    cyl.position.set(0, -0.5, -0.04);
    g.add(b, cyl);
    return g;
  };

  const revolverRightMesh = makeSmallRevolver();
  const revolverLeftMesh = makeSmallRevolver();
  rightArm.add(revolverRightMesh);
  leftArm.add(revolverLeftMesh);

  const tojoMesh = new THREE.Group();
  const tojoBlade = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.028, 6, 14), silverMat);
  tojoBlade.rotation.x = Math.PI * 0.5;
  tojoBlade.position.set(0, -0.52, -0.2);
  tojoMesh.add(tojoBlade);
  tojoMesh.visible = false;
  rightArm.add(tojoMesh);

  const crossbowMesh = new THREE.Group();
  const cbBody = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.62), bootMat);
  cbBody.position.set(0, -0.48, -0.24);
  const cbBow = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.045, 0.06), silverMat);
  cbBow.position.set(0, -0.46, -0.48);
  const crossbowDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.16, 12), brassMat);
  crossbowDrum.rotation.x = Math.PI * 0.5;
  crossbowDrum.position.set(0, -0.57, -0.3);
  crossbowMesh.add(cbBody, cbBow, crossbowDrum);
  crossbowMesh.visible = false;
  rightArm.add(crossbowMesh);

  const muzzleFlash = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.16, 0),
    new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending
    })
  );
  muzzleFlash.position.set(0, -0.48, -0.56);
  muzzleFlash.visible = false;
  const muzzleLight = new THREE.PointLight(0xfde68a, 0, 10);
  muzzleLight.position.copy(muzzleFlash.position);
  rightArm.add(muzzleFlash, muzzleLight);

  // Soft ground contact shadow disc
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.62, 18),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.52 })
  );
  shadow.rotation.x = -Math.PI * 0.5;
  shadow.position.y = 0.025;
  root.add(shadow);

  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh && obj !== shadow && obj !== muzzleFlash) {
      obj.castShadow = true;
    }
  });

  return {
    root,
    torso,
    headGroup,
    coatLeftFlap,
    coatRightFlap,
    coatBackFlap,
    leftLeg,
    rightLeg,
    rightArm,
    leftArm,
    revolverRightMesh,
    revolverLeftMesh,
    tojoMesh,
    crossbowMesh,
    crossbowDrum,
    muzzleFlash,
    muzzleLight
  };
}

export interface HydeRig {
  root: THREE.Group;
  body: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  eyeMat: THREE.MeshBasicMaterial;
  auraRing: THREE.Mesh;
  faceLight: THREE.PointLight;
}

export function buildMrHydeRig(): HydeRig {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  // Sculpted gothic alchemical brute palette (clearly legible against stormy Notre-Dame night!)
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0x7b8f74,
    roughness: 0.72,
    metalness: 0.08
  });
  const veinMat = new THREE.MeshStandardMaterial({
    color: 0x84cc16,
    emissive: 0x4d7c0f,
    emissiveIntensity: 0.85,
    roughness: 0.4
  });
  const vestMat = new THREE.MeshStandardMaterial({ color: 0x4c1d24, roughness: 0.82 });
  const coatMat = new THREE.MeshStandardMaterial({ color: 0x222531, roughness: 0.8 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x1a1513, roughness: 0.88 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd99b2c, metalness: 0.85, roughness: 0.28 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });

  // Powerful splayed legs & boots
  const buildLeg = (side: number): THREE.Group => {
    const lg = new THREE.Group();
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 0.58, 6, 10), coatMat);
    thigh.position.set(side * 0.44, 0.88, 0.05);
    thigh.rotation.z = side * 0.08;
    const calf = new THREE.Mesh(new THREE.CapsuleGeometry(0.25, 0.52, 6, 10), coatMat);
    calf.position.set(side * 0.48, 0.36, -0.02);
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 0.62), hairMat);
    boot.position.set(side * 0.48, 0.12, 0.1);
    lg.add(thigh, calf, boot);
    return lg;
  };
  body.add(buildLeg(-1), buildLeg(1));

  // Massive hunched torso + torn Victorian coat tails & strained waistcoat
  const abdomen = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.56, 0.9, 12), vestMat);
  abdomen.position.set(0, 1.52, 0.04);
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.82, 14, 12), skinMat);
  chest.scale.set(1.08, 0.84, 0.78);
  chest.position.set(0, 2.08, 0.08);
  const trapHunch = new THREE.Mesh(new THREE.SphereGeometry(0.76, 12, 10), skinMat);
  trapHunch.scale.set(1.15, 0.75, 0.88);
  trapHunch.position.set(0, 2.52, -0.14);

  // Torn waistcoat brass buttons & glowing alchemical chest veins
  for (let i = 0; i < 3; i += 1) {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), brassMat);
    btn.position.set(0, 1.25 + i * 0.2, 0.65);
    body.add(btn);
  }
  const veinL = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.032, 6, 12, Math.PI * 0.8), veinMat);
  veinL.position.set(-0.24, 2.05, 0.55);
  veinL.rotation.z = 0.6;
  const veinR = veinL.clone();
  veinR.position.x = 0.24;
  veinR.rotation.z = -0.6;
  const coatTailL = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.95, 0.12), coatMat);
  coatTailL.position.set(-0.42, 1.12, -0.48);
  coatTailL.rotation.x = 0.22;
  const coatTailR = coatTailL.clone();
  coatTailR.position.x = 0.42;

  // Monstrous sculpted head, heavy brow ridge, snarling mouth cavity, 4 fangs, wild hair & dorsal spine ridges
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 12), skinMat);
  head.scale.set(0.95, 1.05, 1.04);
  head.position.set(0, 2.66, 0.44);
  const brow = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.17, 0.36), skinMat);
  brow.position.set(0, 2.83, 0.72);
  const mouthCavity = new THREE.Mesh(
    new THREE.BoxGeometry(0.44, 0.15, 0.2),
    new THREE.MeshBasicMaterial({ color: 0x26090c })
  );
  mouthCavity.position.set(0, 2.48, 0.8);
  const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.2, 0.4), skinMat);
  jaw.position.set(0, 2.35, 0.72);
  const fangMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.4 });
  for (const fx of [-0.18, -0.07, 0.07, 0.18]) {
    const fang = new THREE.Mesh(new THREE.ConeGeometry(0.036, Math.abs(fx) > 0.1 ? 0.14 : 0.09, 5), fangMat);
    fang.position.set(fx, 2.46, 0.88);
    body.add(fang);
  }
  const cheekL = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), skinMat);
  cheekL.position.set(-0.28, 2.6, 0.7);
  const cheekR = cheekL.clone();
  cheekR.position.x = 0.28;
  // Knotted dorsal spine ridges along Hyde's hunched back
  for (let s = 0; s < 4; s += 1) {
    const ridge = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.28, 6), veinMat);
    ridge.rotation.x = -0.85;
    ridge.position.set(0, 2.55 - s * 0.28, -0.68 - s * 0.04);
    body.add(ridge);
  }
  const mane = new THREE.Mesh(new THREE.IcosahedronGeometry(0.52, 1), hairMat);
  mane.scale.set(1.14, 0.96, 1.08);
  mane.position.set(0, 2.95, 0.2);

  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 8), eyeMat);
  eyeL.position.set(-0.15, 2.71, 0.84);
  const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 8), eyeMat);
  eyeR.position.set(0.15, 2.71, 0.84);

  body.add(mouthCavity, cheekL, cheekR);

  // Oversized muscular arms & jagged fists
  const makeArm = (side: number): THREE.Group => {
    const g = new THREE.Group();
    g.position.set(side * 1.02, 2.32, 0.08);
    const deltoid = new THREE.Mesh(new THREE.SphereGeometry(0.36, 10, 8), skinMat);
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.25, 0.62, 5, 10), skinMat);
    upper.position.set(side * 0.08, -0.45, 0.05);
    const tornSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.27, 0.32, 10), coatMat);
    tornSleeve.position.set(side * 0.04, -0.22, 0.02);
    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.26, 0.56, 5, 10), skinMat);
    forearm.position.set(side * 0.12, -0.96, 0.22);
    forearm.rotation.x = -0.35;
    const fist = new THREE.Mesh(new THREE.IcosahedronGeometry(0.38, 1), skinMat);
    fist.position.set(side * 0.12, -1.36, 0.34);
    g.add(deltoid, upper, tornSleeve, forearm, fist);
    return g;
  };
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);

  body.add(
    abdomen,
    chest,
    trapHunch,
    veinL,
    veinR,
    coatTailL,
    coatTailR,
    head,
    brow,
    jaw,
    mane,
    eyeL,
    eyeR,
    leftArm,
    rightArm
  );

  // Dedicated dramatic rim/face spotlight on Mr. Hyde so his monstrous face pops out of the storm!
  const faceLight = new THREE.PointLight(0xffaa44, 4.2, 10);
  faceLight.position.set(0, 2.6, 1.75);
  root.add(faceLight);

  const auraRing = new THREE.Mesh(
    new THREE.RingGeometry(1.3, 1.68, 28),
    new THREE.MeshBasicMaterial({
      color: 0xef4444,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.55
    })
  );
  auraRing.rotation.x = -Math.PI * 0.5;
  auraRing.position.y = 0.07;
  root.add(auraRing);

  body.traverse((obj) => {
    if (obj instanceof THREE.Mesh) obj.castShadow = true;
  });

  return { root, body, leftArm, rightArm, eyeMat, auraRing, faceLight };
}

export function buildBelfryBell(): THREE.Group {
  const g = new THREE.Group();
  const bronzeMat = new THREE.MeshStandardMaterial({
    color: 0xd98a2b,
    metalness: 0.86,
    roughness: 0.24,
    emissive: 0x5c2b06,
    emissiveIntensity: 0.32
  });
  const goldBandMat = new THREE.MeshStandardMaterial({
    color: 0xfde047,
    metalness: 0.9,
    roughness: 0.18,
    emissive: 0x854d0e,
    emissiveIntensity: 0.35
  });
  const oakMat = new THREE.MeshStandardMaterial({ color: 0x4d2a16, roughness: 0.85 });

  // Sculpted flared cathedral bell profile
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 1.48, 0.72, 20), bronzeMat);
  skirt.position.y = -0.58;
  const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.94, 0.96, 20), bronzeMat);
  waist.position.y = 0.22;
  const crown = new THREE.Mesh(new THREE.SphereGeometry(0.69, 16, 10), bronzeMat);
  crown.position.y = 0.72;
  const rimBand = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.06, 8, 24), goldBandMat);
  rimBand.rotation.x = Math.PI * 0.5;
  rimBand.position.y = -0.88;
  const midBand = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.045, 8, 22), goldBandMat);
  midBand.rotation.x = Math.PI * 0.5;
  midBand.position.y = -0.15;
  const clapper = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 10, 10),
    new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 0.95 })
  );
  clapper.position.y = -1.04;
  const yoke = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.42, 0.48), oakMat);
  yoke.position.y = 1.45;
  const braceL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.6, 0.28), oakMat);
  braceL.position.set(-1.7, 2.2, 0);
  const braceR = braceL.clone();
  braceR.position.x = 1.7;

  g.add(skirt, waist, crown, rimBand, midBand, clapper, yoke, braceL, braceR);
  return g;
}

export function buildGothicBrazier(): { group: THREE.Group; flame: THREE.Group; light: THREE.PointLight } {
  const group = new THREE.Group();
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x222630, metalness: 0.8, roughness: 0.4 });
  const emberMat = new THREE.MeshBasicMaterial({ color: 0xff6b1a });

  const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.36, 1.15, 8), ironMat);
  stand.position.y = 0.575;
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.24, 0.42, 12), ironMat);
  bowl.position.y = 1.25;
  const coals = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 6), emberMat);
  coals.scale.y = 0.35;
  coals.position.y = 1.44;

  const flame = new THREE.Group();
  flame.position.y = 1.46;
  const outerMat = new THREE.MeshBasicMaterial({
    color: 0xea580c,
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const midMat = new THREE.MeshBasicMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.84,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const coreMat = new THREE.MeshBasicMaterial({
    color: 0xfef08a,
    transparent: true,
    opacity: 0.92,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  // Layered multi-tongue organic fire cluster instead of a single sharp cone
  for (const [fx, fz, r, h, tilt] of [
    [0, 0, 0.24, 0.68, 0.0],
    [-0.14, 0.08, 0.17, 0.52, 0.16],
    [0.14, -0.07, 0.16, 0.48, -0.18]
  ] as [number, number, number, number, number][]) {
    const t = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), outerMat);
    t.position.set(fx, h * 0.46, fz);
    t.rotation.z = tilt;
    flame.add(t);
  }
  const midFlame = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.54, 7), midMat);
  midFlame.position.y = 0.25;
  const innerFlame = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), coreMat);
  innerFlame.scale.set(1, 1.5, 1);
  innerFlame.position.y = 0.16;
  flame.add(midFlame, innerFlame);

  const light = new THREE.PointLight(0xff9b3d, 9.5, 19, 1.4);
  light.position.y = 2.15;

  group.add(stand, bowl, coals, flame, light);
  return { group, flame, light };
}

export function buildRooftopGargoyle(): THREE.Group {
  const g = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x525d73, roughness: 0.84 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x93c5fd });

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.48, 5, 8), stoneMat);
  torso.position.set(0, 0.55, 0.05);
  torso.rotation.x = 0.48;
  const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.28, 0), stoneMat);
  head.position.set(0, 0.92, 0.38);
  const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.34, 5), stoneMat);
  hornL.position.set(-0.18, 1.18, 0.26);
  hornL.rotation.set(-0.4, 0, 0.35);
  const hornR = hornL.clone();
  hornR.position.x = 0.18;
  hornR.rotation.z = -0.35;
  const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.82, 0.09), stoneMat);
  wingL.position.set(-0.56, 0.96, -0.2);
  wingL.rotation.set(-0.2, -0.35, 0.48);
  const wingR = wingL.clone();
  wingR.position.x = 0.56;
  wingR.rotation.set(-0.2, 0.35, -0.48);
  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 6), eyeMat);
  eyeL.position.set(-0.1, 0.95, 0.62);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.1;

  g.add(torso, head, hornL, hornR, wingL, wingR, eyeL, eyeR);
  return g;
}

export function buildCandelabra(): { group: THREE.Group; light: THREE.PointLight } {
  const group = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.88, roughness: 0.24 });
  const waxMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.6 });
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.36, 0.22, 10), goldMat);
  base.position.y = 0.11;
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.075, 1.75, 10), goldMat);
  stem.position.y = 1.0;
  const crossArm = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.05, 0.05), goldMat);
  crossArm.position.y = 1.85;
  group.add(base, stem, crossArm);

  for (const cx of [-0.36, 0, 0.36]) {
    const h = cx === 0 ? 0.34 : 0.24;
    const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, h, 8), waxMat);
    candle.position.set(cx, 1.88 + h * 0.5, 0);
    const fl = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.13, 6), flameMat);
    fl.position.set(cx, 1.88 + h + 0.07, 0);
    group.add(candle, fl);
  }

  const light = new THREE.PointLight(0xffc970, 8.5, 18, 1.4);
  light.position.y = 2.35;
  group.add(light);
  return { group, light };
}

export interface ConfessionalBoothRig {
  group: THREE.Group;
  doorPivot: THREE.Group;
  curtain: THREE.Mesh;
  priestSilhouette: THREE.Group;
  boothLight: THREE.PointLight;
}

export function buildConfessionalBooth(latticeTex: THREE.CanvasTexture | null): ConfessionalBoothRig {
  const g = new THREE.Group();
  const oakMat = new THREE.MeshStandardMaterial({ color: 0x5c341a, roughness: 0.68 });
  const darkOakMat = new THREE.MeshStandardMaterial({ color: 0x381e0e, roughness: 0.76 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.85, roughness: 0.25 });
  const velvetMat = new THREE.MeshStandardMaterial({ color: 0x8f1626, roughness: 0.85 });
  const silhouetteMat = new THREE.MeshStandardMaterial({
    color: 0x261214,
    emissive: 0x451208,
    emissiveIntensity: 0.45,
    roughness: 0.9
  });

  // Main carved gothic booth body (matches collider 3.1m x 3.4m x 4.0m)
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.9, 3.3, 3.9), oakMat);
  body.position.set(-0.06, 1.65, 0);
  // Pointed gothic gable canopy roof + brass cross finial
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.65, 1.65, 4), darkOakMat);
  roof.rotation.y = Math.PI * 0.25;
  roof.position.y = 4.1;
  const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.56, 0.08), goldMat);
  crossV.position.y = 5.1;
  const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.08, 0.08), goldMat);
  crossH.position.y = 5.2;

  // Decorative carved pilasters on front-east face (+X)
  for (const pz of [-1.85, -0.65, 0.65, 1.85]) {
    const pil = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.35, 0.18), darkOakMat);
    pil.position.set(1.52, 1.68, pz);
    g.add(pil);
  }

  // Hinged Gothic Wood Door that swings open smoothly when Van Helsing approaches or confesses!
  const doorPivot = new THREE.Group();
  doorPivot.position.set(1.52, 0, 1.82);
  const doorPanel = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.55, 1.08), darkOakMat);
  doorPanel.position.set(0, 1.28, -0.54);
  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.12, 1.04), goldMat);
  doorFrame.position.set(0, 2.48, -0.54);
  const handle = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), goldMat);
  handle.position.set(0.09, 1.2, -0.94);
  doorPivot.add(doorPanel, doorFrame, handle);

  // Draped crimson velvet entrance curtain (gently parts & sways)
  const curtain = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.4, 1.05), velvetMat);
  curtain.position.set(1.42, 1.22, 1.26);

  // Recessed illuminated confessional window with translucent golden lattice + Priest silhouette behind it!
  const grilleFrame = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.62, 1.42), goldMat);
  grilleFrame.position.set(1.5, 1.75, -0.05);
  const innerGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.18, 1.38),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b })
  );
  innerGlow.rotation.y = Math.PI * 0.5;
  innerGlow.position.set(1.4, 1.75, -0.05);

  // Swaying Priest / Cardinal Jinette shadow profile framed inside the golden confessional window
  const priestSilhouette = new THREE.Group();
  priestSilhouette.position.set(1.54, 1.32, -0.05);
  const pShoulders = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.56, 0.72), silhouetteMat);
  pShoulders.position.y = 0.25;
  const pHead = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), silhouetteMat);
  pHead.scale.set(0.3, 1.1, 0.98);
  pHead.position.y = 0.7;
  priestSilhouette.add(pShoulders, pHead);

  const grille = new THREE.Mesh(
    new THREE.PlaneGeometry(1.18, 1.38),
    new THREE.MeshBasicMaterial({
      map: latticeTex,
      color: 0xffe9a6,
      transparent: true,
      opacity: 0.62
    })
  );
  grille.rotation.y = Math.PI * 0.5;
  grille.position.set(1.59, 1.75, -0.05);

  // Kneeling bench outside lattice
  const kneeler = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.24, 1.1), velvetMat);
  kneeler.position.set(1.92, 0.12, -0.05);

  const boothLight = new THREE.PointLight(0xffb84d, 9.5, 13, 1.4);
  boothLight.position.set(2.35, 2.45, 0);

  g.add(
    body,
    roof,
    crossV,
    crossH,
    doorPivot,
    curtain,
    grilleFrame,
    innerGlow,
    priestSilhouette,
    grille,
    kneeler,
    boothLight
  );
  return { group: g, doorPivot, curtain, priestSilhouette, boothLight };
}

export function buildCardinalJinette(): THREE.Group {
  const g = new THREE.Group();
  const robeMat = new THREE.MeshStandardMaterial({ color: 0x9f1239, roughness: 0.58 });
  const laceMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.68 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.88, roughness: 0.22 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xe6c8b0, roughness: 0.6 });
  const scrollMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.7 });

  const robe = new THREE.Mesh(new THREE.ConeGeometry(0.56, 1.72, 14), robeMat);
  robe.position.y = 0.86;
  const laceTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.54, 0.38, 14), laceMat);
  laceTrim.position.y = 0.45;
  const shoulders = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.22, 0.36), robeMat);
  shoulders.position.y = 1.62;
  const cape = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.64, 12), robeMat);
  cape.position.y = 1.52;
  const stoleL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.2, 0.05), goldMat);
  stoleL.position.set(-0.14, 1.08, 0.34);
  const stoleR = stoleL.clone();
  stoleR.position.x = 0.14;

  // Raised arms presenting the sealed Transylvania mission scroll
  const armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.44, 4, 8), robeMat);
  armL.position.set(-0.4, 1.44, 0.18);
  armL.rotation.x = -0.85;
  const armR = armL.clone();
  armR.position.x = 0.4;
  const scroll = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.42, 8), scrollMat);
  scroll.rotation.z = Math.PI * 0.5;
  scroll.position.set(0, 1.38, 0.45);
  const seal = new THREE.Mesh(new THREE.SphereGeometry(0.048, 8, 8), robeMat);
  seal.position.set(0, 1.38, 0.49);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 12, 10), skinMat);
  head.position.y = 1.98;
  const silverHairMat = new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.7 });
  const cEyeMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
  const cNose = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.065, 5), skinMat);
  cNose.rotation.x = Math.PI * 0.5;
  cNose.position.set(0, 1.97, 0.185);
  const cEyeL = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), cEyeMat);
  cEyeL.position.set(-0.06, 2.01, 0.168);
  const cEyeR = cEyeL.clone();
  cEyeR.position.x = 0.06;
  const goatee = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.12, 6), silverHairMat);
  goatee.rotation.x = Math.PI;
  goatee.position.set(0, 1.84, 0.15);
  const zucchetto = new THREE.Mesh(
    new THREE.SphereGeometry(0.195, 12, 6, 0, Math.PI * 2, 0, Math.PI * 0.45),
    robeMat
  );
  zucchetto.position.y = 2.01;
  const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.3, 0.045), goldMat);
  crossV.position.set(0, 1.56, 0.38);
  const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.045, 0.045), goldMat);
  crossH.position.set(0, 1.62, 0.38);

  g.add(robe, laceTrim, shoulders, cape, stoleL, stoleR, armL, armR, scroll, seal, head, cNose, cEyeL, cEyeR, goatee, zucchetto, crossV, crossH);
  return g;
}

export function buildFriarCarl(): THREE.Group {
  const g = new THREE.Group();
  const robeMat = new THREE.MeshStandardMaterial({ color: 0x5c3e28, roughness: 0.78 });
  const darkRobeMat = new THREE.MeshStandardMaterial({ color: 0x3f291a, roughness: 0.84 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: 0xdcc39e, roughness: 0.9 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xe6c4a8, roughness: 0.6 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x4a2f1d, roughness: 0.82 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.85, roughness: 0.25 });

  // Sculpted hooded abbey friar with shoulders, sleeves, monk hair, notebook & glowing lantern
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.44, 0.98, 12), robeMat);
  skirt.position.y = 0.49;
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.42, 6, 10), robeMat);
  torso.position.y = 1.24;
  const shoulders = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 0.3), darkRobeMat);
  shoulders.position.y = 1.46;
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.032, 6, 14), ropeMat);
  belt.rotation.x = Math.PI * 0.5;
  belt.position.y = 0.98;
  const hood = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.085, 6, 12), darkRobeMat);
  hood.rotation.x = Math.PI * 0.5;
  hood.position.y = 1.56;

  // Arms holding glowing brass lantern (left) & gadget ledger (right)
  const armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.44, 4, 8), robeMat);
  armL.position.set(-0.34, 1.32, 0.14);
  armL.rotation.x = -0.68;
  const armR = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.42, 4, 8), robeMat);
  armR.position.set(0.34, 1.28, 0.1);
  armR.rotation.x = -0.45;

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.165, 12, 10), skinMat);
  head.position.y = 1.74;
  // Friar Carl's signature wire-rim brass spectacles & expressive face!
  const specL = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.006, 6, 12), brassMat);
  specL.position.set(-0.052, 1.76, 0.16);
  const specR = specL.clone();
  specR.position.x = 0.052;
  const specBridge = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.008, 0.008), brassMat);
  specBridge.position.set(0, 1.76, 0.165);
  const carlNose = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.055, 5), skinMat);
  carlNose.rotation.x = Math.PI * 0.5;
  carlNose.position.set(0, 1.72, 0.17);
  const hairRing = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.045, 6, 12), hairMat);
  hairRing.rotation.x = Math.PI * 0.5;
  hairRing.position.set(0, 1.79, 0.01);

  const satchel = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.14), brassMat);
  satchel.position.set(0.36, 0.96, 0.14);
  const ledger = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 0.05), darkRobeMat);
  ledger.position.set(0.35, 1.15, 0.32);
  ledger.rotation.x = -0.4;

  const lanternCage = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.26, 8, 1, true), brassMat);
  lanternCage.position.set(-0.38, 1.22, 0.38);
  const lanternCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.075, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xfef08a })
  );
  lanternCore.position.set(-0.38, 1.22, 0.38);
  const lanternLight = new THREE.PointLight(0xffcb66, 8.5, 14, 1.4);
  lanternLight.position.set(-0.38, 1.32, 0.44);

  g.add(skirt, torso, shoulders, belt, hood, armL, armR, head, specL, specR, specBridge, carlNose, hairRing, satchel, ledger, lanternCage, lanternCore, lanternLight);
  return g;
}

export function buildSupplyCrate(): THREE.Group {
  const g = new THREE.Group();
  const oakMat = new THREE.MeshStandardMaterial({ color: 0x6e4221, roughness: 0.78 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.82, roughness: 0.35 });
  const silverEmblemMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.55,
    metalness: 0.9,
    roughness: 0.2
  });

  const box = new THREE.Mesh(new THREE.BoxGeometry(1.26, 1.26, 1.26), oakMat);
  box.position.y = 0.63;
  box.castShadow = true;
  box.receiveShadow = true;
  const bandTop = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.14, 1.32), ironMat);
  bandTop.position.y = 1.16;
  const bandBot = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.14, 1.32), ironMat);
  bandBot.position.y = 0.12;
  const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.62, 1.34), silverEmblemMat);
  crossV.position.y = 0.64;
  const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 1.34), silverEmblemMat);
  crossH.position.y = 0.74;
  const sideCrossV = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.62, 0.14), silverEmblemMat);
  sideCrossV.position.y = 0.64;
  const sideCrossH = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.14, 0.46), silverEmblemMat);
  sideCrossH.position.y = 0.74;

  g.add(box, bandTop, bandBot, crossV, crossH, sideCrossV, sideCrossH);
  return g;
}

export function buildGrappleAnchorVisual(): { group: THREE.Group; ringMat: THREE.MeshBasicMaterial } {
  const group = new THREE.Group();
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.88, roughness: 0.24 });
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 });

  const hook = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.055, 8, 16), brassMat);
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.035, 6, 18), ringMat);
  group.add(hook, halo);
  return { group, ringMat };
}

export function buildArmoryPortcullis(width: number, height: number): THREE.Group {
  const g = new THREE.Group();
  const ironMat = new THREE.MeshStandardMaterial({
    color: 0x2b313e,
    metalness: 0.88,
    roughness: 0.32
  });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd99b2c, metalness: 0.85, roughness: 0.28 });

  const topBeam = new THREE.Mesh(new THREE.BoxGeometry(width, 0.28, 0.26), ironMat);
  topBeam.position.y = height * 0.5 - 0.14;
  const midBeam = new THREE.Mesh(new THREE.BoxGeometry(width, 0.16, 0.18), ironMat);
  const lowBeam = new THREE.Mesh(new THREE.BoxGeometry(width, 0.22, 0.22), ironMat);
  lowBeam.position.y = -height * 0.5 + 0.35;
  g.add(topBeam, midBeam, lowBeam);

  const bars = 9;
  for (let i = 0; i < bars; i += 1) {
    const bx = -width * 0.45 + (i / (bars - 1)) * width * 0.9;
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, height - 0.2, 8), ironMat);
    bar.position.set(bx, 0.05, 0);
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.34, 6), brassMat);
    spike.rotation.x = Math.PI;
    spike.position.set(bx, -height * 0.5 + 0.12, 0);
    g.add(bar, spike);
  }
  return g;
}

export function buildWeaponRackPedestal(
  weaponId: WeaponId,
  unlocked: boolean,
  playable: boolean
): {
  group: THREE.Group;
  showcase: THREE.Group;
  beaconMat: THREE.MeshBasicMaterial;
} {
  const group = new THREE.Group();
  const marbleMat = new THREE.MeshStandardMaterial({ color: 0x4b423b, roughness: 0.55, metalness: 0.12 });
  const velvetMat = new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.88 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.86, roughness: 0.24 });
  const silverMat = new THREE.MeshStandardMaterial({
    color: playable ? 0xf1f5f9 : 0x60a5fa,
    emissive: playable ? 0x1e293b : 0x2563eb,
    emissiveIntensity: playable ? 0.22 : 0.72,
    metalness: 0.9,
    roughness: 0.18,
    transparent: !playable,
    opacity: playable ? 1 : 0.78
  });

  // Museum-grade tiered pedestal + crimson velvet cushion + brass arch frame
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.22, 1.36), brassMat);
  plinth.position.y = 0.11;
  const column = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.88, 1.12), marbleMat);
  column.position.y = 0.64;
  const trim = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.1, 1.28), brassMat);
  trim.position.y = 1.12;
  const cushion = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.08, 1.06), velvetMat);
  cushion.position.y = 1.2;
  const archFrame = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.035, 8, 18, Math.PI), brassMat);
  archFrame.position.y = 1.75;
  group.add(plinth, column, trim, cushion, archFrame);

  const showcase = new THREE.Group();
  showcase.position.y = 1.66;
  if (weaponId === "revolvers") {
    const r1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.52), silverMat);
    r1.position.set(-0.16, 0, 0);
    const r2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.52), silverMat);
    r2.position.set(0.16, 0, 0);
    showcase.add(r1, r2);
  } else if (weaponId === "tojo_blades") {
    const d = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.04, 8, 16), silverMat);
    d.rotation.x = Math.PI * 0.3;
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.07, 10), brassMat);
    hub.rotation.x = Math.PI * 0.3;
    showcase.add(d, hub);
  } else if (weaponId === "gas_crossbow") {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.86), brassMat);
    const limbs = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.05, 0.08), silverMat);
    limbs.position.z = -0.28;
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.2, 12), brassMat);
    drum.rotation.x = Math.PI * 0.5;
    drum.position.set(0, -0.11, -0.1);
    showcase.add(body, limbs, drum);
  } else if (weaponId === "sunlight_bomb") {
    const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 1), silverMat);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.03, 6, 18), brassMat);
    showcase.add(orb, ring);
  } else {
    const stake = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.92, 8), silverMat);
    stake.rotation.x = Math.PI * 0.5;
    const rails = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.56), brassMat);
    showcase.add(stake, rails);
  }
  group.add(showcase);

  const beaconMat = new THREE.MeshBasicMaterial({
    color: weaponId === "gas_crossbow" ? 0xfacc15 : unlocked ? 0x38bdf8 : 0x6366f1,
    transparent: true,
    opacity: 0.26,
    side: THREE.DoubleSide
  });
  const floorHalo = new THREE.Mesh(new THREE.RingGeometry(0.74, 0.96, 22), beaconMat);
  floorHalo.rotation.x = -Math.PI * 0.5;
  floorHalo.position.y = 0.04;
  group.add(floorHalo);

  return { group, showcase, beaconMat };
}

export function buildGargoyleTarget(): THREE.Group {
  const g = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x687285, roughness: 0.78 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd99b2c, metalness: 0.84, roughness: 0.26 });
  const sigilMat = new THREE.MeshBasicMaterial({ color: 0xfde047, side: THREE.DoubleSide });

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.32, 1.7), stoneMat);
  plinth.position.y = 0.66;
  const trim = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.12, 1.82), brassMat);
  trim.position.y = 1.34;
  const garg = buildRooftopGargoyle();
  garg.scale.setScalar(1.35);
  garg.position.set(0, 1.4, 0);
  garg.rotation.y = Math.PI; // Faces north toward the armory range!

  const bullseye = new THREE.Mesh(new THREE.RingGeometry(0.32, 0.48, 20), sigilMat);
  bullseye.position.set(0, 2.25, -0.58);
  const centerDot = new THREE.Mesh(new THREE.CircleGeometry(0.14, 12), new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide }));
  centerDot.position.set(0, 2.25, -0.59);

  const rangeSpot = new THREE.PointLight(0xffd27d, 9.5, 14, 1.4);
  rangeSpot.position.set(0, 4.2, -2.2);

  g.add(plinth, trim, garg, bullseye, centerDot, rangeSpot);
  return g;
}
