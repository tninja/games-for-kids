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

  const sunlightMesh = new THREE.Group();
  const sunOrb = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.14, 1),
    new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 1.2 })
  );
  sunOrb.position.set(0, -0.5, -0.18);
  sunlightMesh.add(sunOrb);
  sunlightMesh.visible = false;
  rightArm.add(sunlightMesh);

  const stakeMesh = new THREE.Group();
  const sStock = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.68), bootMat);
  sStock.position.set(0, -0.48, -0.26);
  const sSpike = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.72, 6), silverMat);
  sSpike.rotation.x = -Math.PI * 0.5;
  sSpike.position.set(0, -0.45, -0.62);
  stakeMesh.add(sStock, sSpike);
  stakeMesh.visible = false;
  rightArm.add(stakeMesh);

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
    sunlightMesh,
    stakeMesh,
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

  // Massive hunched torso sculpted via LatheGeometry + crooked Victorian top hat!
  const hydeTorsoPts = [
    new THREE.Vector2(0.52, 0.0),
    new THREE.Vector2(0.64, 0.35),
    new THREE.Vector2(0.74, 0.72),
    new THREE.Vector2(0.68, 0.95)
  ];
  const abdomen = new THREE.Mesh(new THREE.LatheGeometry(hydeTorsoPts, 16), vestMat);
  abdomen.position.set(0, 1.08, 0.04);
  const topHatPts = [
    new THREE.Vector2(0.56, 0.0),
    new THREE.Vector2(0.32, 0.04),
    new THREE.Vector2(0.36, 0.52),
    new THREE.Vector2(0.0, 0.54)
  ];
  const hydeHat = new THREE.Mesh(new THREE.LatheGeometry(topHatPts, 16), coatMat);
  hydeHat.position.set(0.08, 3.06, 0.38);
  hydeHat.rotation.set(-0.16, 0, -0.22);
  body.add(hydeHat);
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

// =============================================================================
// Phase 2 Rigs: Silver Moon Werewolf, Allies, Vampire Brides, Monster & Dracula
// =============================================================================

export interface WerewolfRig {
  root: THREE.Group;
  body: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  auraRing: THREE.Mesh;
  howlRing: THREE.Mesh;
  moonLight: THREE.PointLight;
}

export function buildWerewolfRig(silverHero = true): WerewolfRig {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const furMat = new THREE.MeshStandardMaterial({
    color: silverHero ? 0x6c7a94 : 0x3b2f2a,
    roughness: 0.78,
    metalness: silverHero ? 0.22 : 0.08,
    emissive: silverHero ? 0x1e293b : 0x160c0a,
    emissiveIntensity: silverHero ? 0.34 : 0.16
  });
  const maneMat = new THREE.MeshStandardMaterial({
    color: silverHero ? 0x94a3b8 : 0x241b17,
    roughness: 0.85,
    emissive: silverHero ? 0x334155 : 0x0f0806,
    emissiveIntensity: 0.25
  });
  const clawMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    emissive: silverHero ? 0x7dd3fc : 0xfca5a5,
    emissiveIntensity: silverHero ? 0.65 : 0.35,
    metalness: 0.9,
    roughness: 0.14
  });
  const eyeMat = new THREE.MeshBasicMaterial({ color: silverHero ? 0xfbbf24 : 0xef4444 });

  // Powerful digitigrade wolf legs
  const makeLeg = (side: number): THREE.Group => {
    const lg = new THREE.Group();
    lg.position.set(side * 0.34, 1.15, 0.04);
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.5, 5, 10), furMat);
    thigh.position.set(0, -0.25, -0.06);
    thigh.rotation.x = 0.28;
    const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.56, 5, 10), furMat);
    shin.position.set(0, -0.74, 0.08);
    shin.rotation.x = -0.32;
    const paw = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.44), furMat);
    paw.position.set(0, -1.06, -0.08);
    lg.add(thigh, shin, paw);
    return lg;
  };
  const leftLeg = makeLeg(-1);
  const rightLeg = makeLeg(1);

  // Muscular hunched 2.3m lycan torso + torn leather breeches + jagged dorsal silver fur hackles + wolf tail
  const tornBreechesMat = new THREE.MeshStandardMaterial({ color: 0x1e202b, roughness: 0.78 });
  // Sculpted LatheGeometry heroic lupine torso + ExtrudeGeometry jagged dorsal silver mane crest!
  const wolfTorsoPts = [
    new THREE.Vector2(0.3, 0.0),
    new THREE.Vector2(0.38, 0.36),
    new THREE.Vector2(0.58, 0.78),
    new THREE.Vector2(0.46, 1.08)
  ];
  const waist = new THREE.Mesh(new THREE.LatheGeometry(wolfTorsoPts, 14), silverHero ? tornBreechesMat : furMat);
  waist.position.set(0, 1.02, 0.0);
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.56, 14, 12), furMat);
  chest.scale.set(1.18, 0.96, 0.9);
  chest.position.set(0, 1.8, -0.06);
  const crestShape = new THREE.Shape();
  crestShape.moveTo(0, 0);
  crestShape.lineTo(0.28, 0.22);
  crestShape.lineTo(0.1, 0.34);
  crestShape.lineTo(0.34, 0.62);
  crestShape.lineTo(0.08, 0.76);
  crestShape.lineTo(0.26, 1.02);
  crestShape.lineTo(0, 1.12);
  crestShape.closePath();
  const dorsalCrest = new THREE.Mesh(
    new THREE.ExtrudeGeometry(crestShape, { depth: 0.14, bevelEnabled: false }),
    maneMat
  );
  dorsalCrest.rotation.y = Math.PI * 0.5;
  dorsalCrest.position.set(-0.07, 1.28, 0.42);
  body.add(dorsalCrest);
  const mane = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 1), maneMat);
  mane.scale.set(1.18, 0.82, 0.96);
  mane.position.set(0, 2.04, 0.08);
  for (let s = 0; s < 5; s += 1) {
    const hackle = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.34, 5), maneMat);
    hackle.position.set(0, 2.28 - s * 0.24, 0.28 + s * 0.07);
    hackle.rotation.x = 0.85;
    body.add(hackle);
  }
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.82, 7), maneMat);
  tail.rotation.x = 1.15;
  tail.position.set(0, 1.08, 0.56);

  // Snarling wolf head, elongated muzzle, pointed ears, glowing eyes & fangs (facing -Z for 3P hero!)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 2.26, -0.28);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), furMat);
  const snout = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.44, 7), furMat);
  snout.rotation.x = -Math.PI * 0.5;
  snout.position.set(0, -0.04, -0.32);
  const earL = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.32, 5), maneMat);
  earL.position.set(-0.18, 0.28, 0.02);
  earL.rotation.z = 0.24;
  const earR = earL.clone();
  earR.position.x = 0.18;
  earR.rotation.z = -0.24;
  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.048, 6, 6), eyeMat);
  eyeL.position.set(-0.11, 0.05, -0.25);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.11;
  headGroup.add(skull, snout, earL, earR, eyeL, eyeR);

  // Extended clawed werewolf forearms
  const makeArm = (side: number): THREE.Group => {
    const ag = new THREE.Group();
    ag.position.set(side * 0.68, 1.94, -0.08);
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.5, 5, 8), furMat);
    upper.position.set(0, -0.28, -0.06);
    const lower = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.54, 5, 8), maneMat);
    lower.position.set(0, -0.74, -0.26);
    lower.rotation.x = 0.52;
    ag.add(upper, lower);
    for (let i = -1; i <= 1; i += 1) {
      const cl = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.34, 5), clawMat);
      cl.rotation.x = -Math.PI * 0.45;
      cl.position.set(i * 0.08, -0.96, -0.58);
      ag.add(cl);
    }
    return ag;
  };
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);

  body.add(leftLeg, rightLeg, waist, chest, mane, tail, headGroup, leftArm, rightArm);

  const auraRing = new THREE.Mesh(
    new THREE.RingGeometry(0.85, 1.15, 24),
    new THREE.MeshBasicMaterial({
      color: silverHero ? 0x7dd3fc : 0xef4444,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.45
    })
  );
  auraRing.rotation.x = -Math.PI * 0.5;
  auraRing.position.y = 0.05;

  const howlRing = new THREE.Mesh(
    new THREE.RingGeometry(0.9, 1.15, 32),
    new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85
    })
  );
  howlRing.rotation.x = -Math.PI * 0.5;
  howlRing.position.y = 1.1;
  howlRing.visible = false;

  const moonLight = new THREE.PointLight(silverHero ? 0xbae6fd : 0xf87171, silverHero ? 5.5 : 3.5, 11, 1.4);
  moonLight.position.set(0, 2.3, -0.8);

  root.add(auraRing, howlRing, moonLight);
  return { root, body, leftArm, rightArm, leftLeg, rightLeg, auraRing, howlRing, moonLight };
}

function buildSculptedBatWing(side: number, wingMat: THREE.Material, sparMat: THREE.Material, scale = 1.0): THREE.Group {
  const wg = new THREE.Group();
  wg.scale.setScalar(scale);
  // Sculpted scalloped gothic bat-wing membrane via ExtrudeGeometry!
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.quadraticCurveTo(side * 0.72, 0.62, side * 1.45, 0.55);
  shape.quadraticCurveTo(side * 1.98, 0.48, side * 2.35, 0.15);
  shape.quadraticCurveTo(side * 1.88, -0.28, side * 1.52, -0.56);
  shape.quadraticCurveTo(side * 1.15, -0.34, side * 0.85, -0.78);
  shape.quadraticCurveTo(side * 0.42, -0.46, 0, -0.68);
  shape.closePath();

  const membrane = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shape, { depth: 0.035, bevelEnabled: false }),
    wingMat
  );
  membrane.position.z = -0.018;
  const upperSpar = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.048, 1.52, 6), sparMat);
  upperSpar.rotation.z = -side * 1.24;
  upperSpar.position.set(side * 0.72, 0.28, 0.01);
  const outerSpar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.032, 1.18, 6), sparMat);
  outerSpar.rotation.z = -side * 1.82;
  outerSpar.position.set(side * 1.85, 0.36, 0.01);
  const clawTip = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.16, 5), sparMat);
  clawTip.position.set(side * 1.45, 0.64, 0.01);
  wg.add(membrane, upperSpar, outerSpar, clawTip);
  return wg;
}

export function buildAnnaValerious(): THREE.Group {
  const g = new THREE.Group();
  const coatMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.48, metalness: 0.16 });
  const corsetMat = new THREE.MeshStandardMaterial({ color: 0x261a24, roughness: 0.56, metalness: 0.2 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xe6c4ac, roughness: 0.55 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x1e1412, roughness: 0.68 });
  const silverMat = new THREE.MeshStandardMaterial({ color: 0xeaf2ff, metalness: 0.92, roughness: 0.16 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.88, roughness: 0.22 });

  // Tailored gothic flared crimson velvet skirt + hourglass corset via LatheGeometry!
  const skirtPts = [
    new THREE.Vector2(0.46, 0.0),
    new THREE.Vector2(0.39, 0.26),
    new THREE.Vector2(0.28, 0.62),
    new THREE.Vector2(0.18, 0.94),
    new THREE.Vector2(0.23, 1.24),
    new THREE.Vector2(0.19, 1.46)
  ];
  const gown = new THREE.Mesh(new THREE.LatheGeometry(skirtPts, 18), coatMat);
  const corset = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.175, 0.48, 14), corsetMat);
  corset.position.y = 1.18;
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.18, 0.18, 12, 1, true, Math.PI * 0.18, Math.PI * 1.64),
    coatMat
  );
  collar.position.y = 1.48;
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.032, 8, 18), goldMat);
  belt.rotation.x = Math.PI * 0.5;
  belt.position.y = 0.95;

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.155, 14, 12), skinMat);
  head.position.y = 1.68;
  const hairCrown = new THREE.Mesh(new THREE.SphereGeometry(0.168, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), hairMat);
  hairCrown.position.set(0, 1.71, 0.02);
  const hairCascades = new THREE.Mesh(new THREE.CapsuleGeometry(0.145, 0.34, 6, 12), hairMat);
  hairCascades.position.set(0, 1.5, 0.11);
  const armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.058, 0.42, 4, 8), coatMat);
  armL.position.set(-0.27, 1.24, -0.02);
  armL.rotation.z = 0.18;
  const armR = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.42, 4, 8), coatMat);
  armR.position.set(0.28, 1.32, -0.18);
  armR.rotation.x = 1.25;
  const bow = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.04, 0.06), silverMat);
  bow.position.set(0.28, 1.35, -0.52);
  const aura = new THREE.PointLight(0xfda4af, 5.2, 10, 1.5);
  aura.position.set(0, 1.9, -0.4);

  g.add(gown, corset, collar, belt, head, hairCrown, hairCascades, armL, armR, bow, aura);
  return g;
}

export function buildFrankensteinMonster(): THREE.Group {
  const g = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: 0x7a8d83, roughness: 0.76 });
  const coatMat = new THREE.MeshStandardMaterial({ color: 0x262936, roughness: 0.82 });
  const coilMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    emissive: 0x38bdf8,
    emissiveIntensity: 1.4,
    roughness: 0.2
  });
  const boltMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.2 });

  const legL = new THREE.Mesh(new THREE.BoxGeometry(0.36, 1.15, 0.36), coatMat);
  legL.position.set(-0.32, 0.58, 0);
  const legR = legL.clone();
  legR.position.x = 0.32;
  const torso = new THREE.Mesh(new THREE.BoxGeometry(1.16, 1.18, 0.62), coatMat);
  torso.position.y = 1.7;
  const chestCore = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.38, 12), coilMat);
  chestCore.rotation.x = Math.PI * 0.5;
  chestCore.position.set(0, 1.85, 0.22);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.52, 0.44), skinMat);
  head.position.y = 2.58;
  const neckBolt = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.72, 8), boltMat);
  neckBolt.rotation.z = Math.PI * 0.5;
  neckBolt.position.y = 2.42;
  const armL = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.05, 0.3), coatMat);
  armL.position.set(-0.76, 1.62, 0);
  const armR = armL.clone();
  armR.position.x = 0.76;
  const glow = new THREE.PointLight(0x38bdf8, 8.5, 14, 1.4);
  glow.position.set(0, 2.2, 0.8);

  g.add(legL, legR, torso, chestCore, head, neckBolt, armL, armR, glow);
  return g;
}

export interface VampireBrideRig {
  root: THREE.Group;
  leftWing: THREE.Group;
  rightWing: THREE.Group;
  body: THREE.Group;
  glowLight: THREE.PointLight;
}

export function buildVampireBrideRig(accentHex: number, scale = 1.0): VampireBrideRig {
  const root = new THREE.Group();
  root.scale.setScalar(scale);
  const body = new THREE.Group();
  root.add(body);

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.45 });
  const gownMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 0.24,
    roughness: 0.55
  });
  const wingMat = new THREE.MeshStandardMaterial({
    color: 0x1e1424,
    emissive: accentHex,
    emissiveIntensity: 0.2,
    side: THREE.DoubleSide,
    roughness: 0.65
  });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });

  // Flowing sculpted LatheGeometry gothic vampire silk gown + pale fangs + sculpted bat wings!
  const gownPts = [
    new THREE.Vector2(0.58, 0.0),
    new THREE.Vector2(0.46, 0.45),
    new THREE.Vector2(0.32, 0.92),
    new THREE.Vector2(0.19, 1.28),
    new THREE.Vector2(0.24, 1.56)
  ];
  const gown = new THREE.Mesh(new THREE.LatheGeometry(gownPts, 16), gownMat);
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.21, 0.42, 6, 10), skinMat);
  torso.position.y = 1.5;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 12, 10), skinMat);
  head.position.y = 1.92;
  const crownHair = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.21, 0.32, 5, 10),
    new THREE.MeshStandardMaterial({ color: 0x160f1a, roughness: 0.7 })
  );
  crownHair.position.set(0, 1.84, -0.09);
  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.042, 6, 6), eyeMat);
  eyeL.position.set(-0.08, 1.95, 0.19);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.08;
  body.add(gown, torso, head, crownHair, eyeL, eyeR);

  const sparMat = new THREE.MeshStandardMaterial({ color: 0x3b1828, roughness: 0.5 });
  const leftWing = buildSculptedBatWing(-1, wingMat, sparMat, 1.0);
  leftWing.position.set(-0.22, 1.62, -0.14);
  const rightWing = buildSculptedBatWing(1, wingMat, sparMat, 1.0);
  rightWing.position.set(0.22, 1.62, -0.14);
  body.add(leftWing, rightWing);

  const glowLight = new THREE.PointLight(accentHex, 6.0, 14, 1.4);
  glowLight.position.set(0, 1.8, 0.6);
  root.add(glowLight);

  return { root, leftWing, rightWing, body, glowLight };
}

export function buildDwergiTinkerRig(): THREE.Group {
  const g = new THREE.Group();
  const robeMat = new THREE.MeshStandardMaterial({ color: 0x3f332c, roughness: 0.82 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.85, roughness: 0.25 });
  const goggleMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc });

  const body = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.05, 9), robeMat);
  body.position.y = 0.52;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 8), robeMat);
  head.position.y = 1.12;
  const gL = new THREE.Mesh(new THREE.SphereGeometry(0.065, 6, 6), goggleMat);
  gL.position.set(-0.09, 1.14, 0.22);
  const gR = gL.clone();
  gR.position.x = 0.09;
  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.42, 0.24), brassMat);
  pack.position.set(0, 0.85, -0.32);
  g.add(body, head, gL, gR, pack);
  return g;
}

export interface DraculaRig {
  root: THREE.Group;
  humanGroup: THREE.Group;
  hellbeastGroup: THREE.Group;
  leftWing: THREE.Group;
  rightWing: THREE.Group;
  aegisSphere: THREE.Mesh;
  bossLight: THREE.PointLight;
}

export function buildDraculaRig(): DraculaRig {
  const root = new THREE.Group();
  const cloakMat = new THREE.MeshStandardMaterial({ color: 0x17141f, roughness: 0.55, metalness: 0.2 });
  const crimsonMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, emissive: 0x450a0a, emissiveIntensity: 0.4, roughness: 0.55 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xd8dee9, roughness: 0.5 });
  const hellMat = new THREE.MeshStandardMaterial({
    color: 0x26121b,
    emissive: 0x5c0c1b,
    emissiveIntensity: 0.55,
    roughness: 0.52,
    metalness: 0.25
  });
  const wingMat = new THREE.MeshStandardMaterial({
    color: 0x1a0b12,
    emissive: 0x7f1d1d,
    emissiveIntensity: 0.35,
    side: THREE.DoubleSide,
    roughness: 0.62
  });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e });

  // Phase 1: Aristocratic Count Dracula (sculpted LatheGeometry velvet cloak & ExtrudeGeometry spiked collar!)
  const humanGroup = new THREE.Group();
  const cloakPts = [
    new THREE.Vector2(0.82, 0.0),
    new THREE.Vector2(0.64, 0.58),
    new THREE.Vector2(0.44, 1.28),
    new THREE.Vector2(0.34, 1.88),
    new THREE.Vector2(0.48, 2.12)
  ];
  const cloak = new THREE.Mesh(new THREE.LatheGeometry(cloakPts, 18), cloakMat);
  const collarShape = new THREE.Shape();
  collarShape.moveTo(-0.46, 0);
  collarShape.lineTo(-0.62, 0.58);
  collarShape.quadraticCurveTo(0, 0.72, 0.62, 0.58);
  collarShape.lineTo(0.46, 0);
  collarShape.closePath();
  const collar = new THREE.Mesh(
    new THREE.ExtrudeGeometry(collarShape, { depth: 0.06, bevelEnabled: false }),
    crimsonMat
  );
  collar.position.set(0, 1.82, -0.26);
  const chest = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.78, 0.36), crimsonMat);
  chest.position.y = 1.52;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.23, 12, 10), skinMat);
  head.position.y = 2.18;
  const hEyeL = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 6), eyeMat);
  hEyeL.position.set(-0.08, 2.2, 0.21);
  const hEyeR = hEyeL.clone();
  hEyeR.position.x = 0.08;
  humanGroup.add(cloak, collar, chest, head, hEyeL, hEyeR);

  // Phase 2: Towering Winged Hellbeast Dracula (sculpted demonic ribs, horned bat skull, fangs & ribbed bat wings!)
  const hellbeastGroup = new THREE.Group();
  hellbeastGroup.visible = false;
  const boneMat = new THREE.MeshStandardMaterial({ color: 0x451a24, roughness: 0.45, metalness: 0.35 });
  const fangMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.3 });

  const hWaist = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.36, 0.9, 10), hellMat);
  hWaist.position.y = 1.15;
  const hChest = new THREE.Mesh(new THREE.IcosahedronGeometry(0.76, 1), hellMat);
  hChest.scale.set(1.18, 1.02, 0.86);
  hChest.position.y = 1.98;
  // Sculpted ribcage ridges & demonic shoulder pauldrons
  for (const ry of [1.55, 1.82, 2.08]) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.055, 6, 14, Math.PI), crimsonMat);
    rib.rotation.x = Math.PI * 0.5;
    rib.position.set(0, ry, 0.14);
    hellbeastGroup.add(rib);
  }
  const hLegL = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.72, 5, 8), hellMat);
  hLegL.position.set(-0.34, 0.55, 0.06);
  hLegL.rotation.x = 0.25;
  const hLegR = hLegL.clone();
  hLegR.position.x = 0.34;
  const hArmL = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.82, 5, 8), hellMat);
  hArmL.position.set(-0.88, 1.88, 0.28);
  hArmL.rotation.set(-0.65, 0, 0.28);
  const hArmR = hArmL.clone();
  hArmR.position.x = 0.88;
  hArmR.rotation.z = -0.28;

  const hHead = new THREE.Mesh(new THREE.IcosahedronGeometry(0.46, 1), hellMat);
  hHead.scale.set(0.92, 1.05, 1.18);
  hHead.position.set(0, 2.86, 0.34);
  const snout = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.44, 6), hellMat);
  snout.rotation.x = Math.PI * 0.5;
  snout.position.set(0, 2.74, 0.72);
  for (const fx of [-0.14, 0.14]) {
    const fang = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.22, 5), fangMat);
    fang.rotation.x = Math.PI;
    fang.position.set(fx, 2.58, 0.74);
    hellbeastGroup.add(fang);
  }
  const earL = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.68, 5), boneMat);
  earL.position.set(-0.36, 3.3, 0.14);
  earL.rotation.set(-0.2, 0, 0.48);
  const earR = earL.clone();
  earR.position.x = 0.36;
  earR.rotation.z = -0.48;
  const bEyeL = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
  bEyeL.position.set(-0.18, 2.94, 0.74);
  const bEyeR = bEyeL.clone();
  bEyeR.position.x = 0.18;
  hellbeastGroup.add(hWaist, hChest, hLegL, hLegR, hArmL, hArmR, hHead, snout, earL, earR, bEyeL, bEyeR);

  // Colossal ExtrudeGeometry scalloped bat wings for Hellbeast Dracula!
  const leftWing = buildSculptedBatWing(-1, wingMat, boneMat, 1.65);
  leftWing.position.set(-0.56, 2.28, -0.18);
  const rightWing = buildSculptedBatWing(1, wingMat, boneMat, 1.65);
  rightWing.position.set(0.56, 2.28, -0.18);
  hellbeastGroup.add(leftWing, rightWing);

  // Shimmering Translucent Crimson Arcane Immortal Shadow Aegis!
  const aegisSphere = new THREE.Mesh(
    new THREE.SphereGeometry(2.65, 24, 18),
    new THREE.MeshBasicMaterial({
      color: 0xf43f5e,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  const aegisRing1 = new THREE.Mesh(
    new THREE.TorusGeometry(2.68, 0.05, 8, 36),
    new THREE.MeshBasicMaterial({ color: 0xfda4af })
  );
  const aegisRing2 = aegisRing1.clone();
  aegisRing2.rotation.x = Math.PI * 0.5;
  aegisSphere.add(aegisRing1, aegisRing2);
  aegisSphere.position.y = 2.0;
  aegisSphere.visible = false;

  const bossLight = new THREE.PointLight(0xf43f5e, 10.0, 22, 1.3);
  bossLight.position.set(0, 2.8, 1.4);

  root.add(humanGroup, hellbeastGroup, aegisSphere, bossLight);
  return { root, humanGroup, hellbeastGroup, leftWing, rightWing, aegisSphere, bossLight };
}

export function buildLightningCoilRig(): { group: THREE.Group; orb: THREE.Mesh; light: THREE.PointLight } {
  const group = new THREE.Group();
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.88, roughness: 0.24 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 1.35,
    roughness: 0.15
  });

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.25, 0.7, 12), brassMat);
  base.position.y = 0.35;
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 3.0, 12), brassMat);
  shaft.position.y = 2.1;
  for (const ry of [1.4, 2.1, 2.8]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.08, 8, 18), brassMat);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.y = ry;
    group.add(ring);
  }
  const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.72, 1), glassMat);
  orb.position.y = 4.05;
  const light = new THREE.PointLight(0x38bdf8, 11.0, 18, 1.3);
  light.position.y = 4.1;
  group.add(base, shaft, orb, light);
  return { group, orb, light };
}

export function buildCurePedestalRig(): { group: THREE.Group; vial: THREE.Mesh; beam: THREE.Mesh } {
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.72 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.88, roughness: 0.22 });
  const serumMat = new THREE.MeshStandardMaterial({
    color: 0x4ade80,
    emissive: 0x22c55e,
    emissiveIntensity: 1.5,
    roughness: 0.15
  });

  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.25, 1.25, 14), stoneMat);
  plinth.position.y = 0.625;
  const tray = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.12, 14), goldMat);
  tray.position.y = 1.3;
  const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.78, 10), serumMat);
  vial.position.y = 1.95;
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.9, 14.0, 12, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0x4ade80,
      transparent: true,
      opacity: 0.26,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  beam.position.y = 7.0;
  const light = new THREE.PointLight(0x4ade80, 12.0, 20, 1.3);
  light.position.y = 2.6;
  group.add(plinth, tray, vial, beam, light);
  return { group, vial, beam };
}

export function buildVillageWell(): THREE.Group {
  const g = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.8 });
  const oakMat = new THREE.MeshStandardMaterial({ color: 0x5c341a, roughness: 0.78 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x2a3142, roughness: 0.72 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.85, roughness: 0.35 });
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x1e3a5f,
    emissive: 0x0c4a6e,
    emissiveIntensity: 0.45,
    roughness: 0.12,
    metalness: 0.65
  });

  // Circular carved masonry well base + rim + shimmering moonlit water
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.82, 1.15, 16), stoneMat);
  ring.position.y = 0.575;
  const lip = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.18, 8, 18), stoneMat);
  lip.rotation.x = Math.PI * 0.5;
  lip.position.y = 1.15;
  const water = new THREE.Mesh(new THREE.CircleGeometry(1.48, 16), waterMat);
  water.rotation.x = -Math.PI * 0.5;
  water.position.y = 0.96;

  // Timber A-frame supports, pitched shingle roof, iron crank & suspended bucket
  const postL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.3, 0.18), oakMat);
  postL.position.set(-1.35, 2.1, 0);
  const postR = postL.clone();
  postR.position.x = 1.35;
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.8, 8), ironMat);
  axle.rotation.z = Math.PI * 0.5;
  axle.position.y = 2.25;
  const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.9, 6), oakMat);
  rope.position.y = 1.78;
  const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.2, 0.38, 10), oakMat);
  bucket.position.y = 1.32;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.35, 1.45, 4), roofMat);
  roof.rotation.y = Math.PI * 0.25;
  roof.position.y = 3.72;

  g.add(ring, lip, water, postL, postR, axle, rope, bucket, roof);
  return g;
}

export function buildGothicStreetLamp(): { group: THREE.Group; light: THREE.PointLight } {
  const group = new THREE.Group();
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x1e2430, metalness: 0.86, roughness: 0.34 });
  const glowMat = new THREE.MeshBasicMaterial({ color: 0xffe49e });

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.34, 0.65, 8), ironMat);
  base.position.y = 0.325;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.1, 4.4, 8), ironMat);
  pole.position.y = 2.55;
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.08, 0.08), ironMat);
  arm.position.set(0.36, 4.72, 0);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.32, 6), ironMat);
  cap.position.set(0.72, 4.62, 0);
  const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.15, 0.46, 6), glowMat);
  lantern.position.set(0.72, 4.24, 0);

  const light = new THREE.PointLight(0xffb84d, 10.5, 18, 1.4);
  light.position.set(0.72, 4.15, 0);
  group.add(base, pole, arm, cap, lantern, light);
  return { group, light };
}

export function buildStagecoachRig(): THREE.Group {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x2a1816, roughness: 0.55, metalness: 0.25 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xd99b2c, metalness: 0.86, roughness: 0.26 });
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x5c341a, roughness: 0.78 });
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });

  const cabin = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.05, 2.2), bodyMat);
  cabin.position.y = 1.95;
  const roof = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.24, 2.35), bodyMat);
  roof.position.y = 3.08;
  const rack = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.32, 1.85), trimMat);
  rack.position.y = 3.32;
  const box = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.85, 1.8), bodyMat);
  box.position.set(-2.5, 1.85, 0);
  const winF = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.9), lampMat);
  winF.position.set(0, 2.15, -1.12);
  winF.rotation.y = Math.PI;
  const winB = winF.clone();
  winB.position.z = 1.12;
  winB.rotation.y = 0;

  for (const [wx, wz, r] of [
    [-1.7, -1.18, 0.76],
    [-1.7, 1.18, 0.76],
    [1.6, -1.18, 0.94],
    [1.6, 1.18, 0.94]
  ] as [number, number, number][]) {
    const tire = new THREE.Mesh(new THREE.TorusGeometry(r, 0.09, 8, 18), wheelMat);
    tire.position.set(wx, r, wz);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.22, 8), trimMat);
    hub.rotation.x = Math.PI * 0.5;
    hub.position.set(wx, r, wz);
    g.add(tire, hub);
  }
  const lampL = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), lampMat);
  lampL.position.set(-2.3, 2.7, -0.95);
  const lampR = lampL.clone();
  lampR.position.z = 0.95;
  const light = new THREE.PointLight(0xffcb66, 9.5, 18, 1.4);
  light.position.set(0, 3.2, -1.8);

  g.add(cabin, roof, rack, box, winF, winB, lampL, lampR, light);
  return g;
}

export function buildMarketStall(): THREE.Group {
  const g = new THREE.Group();
  const oakMat = new THREE.MeshStandardMaterial({ color: 0x5c341a, roughness: 0.8 });
  const awningMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.82 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.85, roughness: 0.26 });

  const counter = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.05, 1.5), oakMat);
  counter.position.y = 0.525;
  for (const px of [-1.8, 1.8]) {
    for (const pz of [-0.65, 0.65]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.9, 0.16), oakMat);
      post.position.set(px, 1.45, pz);
      g.add(post);
    }
  }
  const awning = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.14, 2.2), awningMat);
  awning.position.set(0, 2.95, 0.1);
  awning.rotation.x = 0.22;
  const trim = new THREE.Mesh(new THREE.BoxGeometry(4.24, 0.14, 0.14), goldMat);
  trim.position.set(0, 2.7, 1.15);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.95, 12), oakMat);
  barrel.position.set(2.35, 0.475, 0.2);
  g.add(counter, awning, trim, barrel);
  return g;
}

export function buildCarpathianPine(scale = 1.0): THREE.Group {
  const g = new THREE.Group();
  g.scale.setScalar(scale);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3b2618, roughness: 0.9 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x162d2a, roughness: 0.86 });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.36, 2.2, 7), trunkMat);
  trunk.position.y = 1.1;
  const c1 = new THREE.Mesh(new THREE.ConeGeometry(2.1, 3.8, 8), leafMat);
  c1.position.y = 3.4;
  const c2 = new THREE.Mesh(new THREE.ConeGeometry(1.65, 3.3, 8), leafMat);
  c2.position.y = 5.4;
  const c3 = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.6, 8), leafMat);
  c3.position.y = 7.1;
  g.add(trunk, c1, c2, c3);
  return g;
}

export interface SacredRelicRig {
  group: THREE.Group;
  relicMesh: THREE.Group;
  beam: THREE.Mesh;
  ring: THREE.Mesh;
  light: THREE.PointLight;
}

/**
 * Sculpted Gothic Stone Pedestal + Levitating Golden Sacred Relic + Vertical Sanctuary Light Beam!
 */
export function buildSacredRelicPedestal(
  kind: "vaticanTornScroll" | "valeriousCrestShard" | "blessedRosarium",
  accentHex: number
): SacredRelicRig {
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.78 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    emissive: 0x92400e,
    emissiveIntensity: 0.35,
    metalness: 0.88,
    roughness: 0.22
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 1.25,
    roughness: 0.18,
    metalness: 0.5
  });

  // Fluted gothic plinth via LatheGeometry
  const plinthPts = [
    new THREE.Vector2(0.76, 0.0),
    new THREE.Vector2(0.68, 0.18),
    new THREE.Vector2(0.46, 0.34),
    new THREE.Vector2(0.42, 1.18),
    new THREE.Vector2(0.66, 1.34),
    new THREE.Vector2(0.72, 1.46)
  ];
  const plinth = new THREE.Mesh(new THREE.LatheGeometry(plinthPts, 14), stoneMat);
  const trim = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.045, 8, 20), goldMat);
  trim.rotation.x = Math.PI * 0.5;
  trim.position.y = 1.42;

  const relicMesh = new THREE.Group();
  relicMesh.position.y = 2.05;
  if (kind === "vaticanTornScroll") {
    const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.62, 12), glowMat);
    roll.rotation.z = Math.PI * 0.36;
    const seal = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), goldMat);
    seal.position.set(0, 0, 0.15);
    relicMesh.add(roll, seal);
  } else if (kind === "valeriousCrestShard") {
    const shield = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), glowMat);
    shield.scale.set(0.85, 1.25, 0.35);
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.032, 6, 18), goldMat);
    relicMesh.add(shield, halo);
  } else {
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.56, 0.08), glowMat);
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.1, 0.08), glowMat);
    crossH.position.y = 0.1;
    const beads = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.03, 6, 18), goldMat);
    relicMesh.add(crossV, crossH, beads);
  }

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.58, 0.03, 6, 24),
    new THREE.MeshBasicMaterial({ color: accentHex, transparent: true, opacity: 0.78 })
  );
  ring.rotation.x = Math.PI * 0.5;
  ring.position.y = 2.02;

  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.52, 7.5, 14, 1, true),
    new THREE.MeshBasicMaterial({
      color: accentHex,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  beam.position.y = 4.6;

  const light = new THREE.PointLight(accentHex, 9.5, 15, 1.4);
  light.position.y = 2.3;

  group.add(plinth, trim, relicMesh, ring, beam, light);
  return { group, relicMesh, beam, ring, light };
}
