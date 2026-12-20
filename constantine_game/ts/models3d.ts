import * as THREE from "three";
import { NoirLeg, type HeroAnimRig } from "./locomotion3d";

export function createConstantineRig(): HeroAnimRig {
  const root = new THREE.Group();

  const coatMat = new THREE.MeshStandardMaterial({
    color: 0x11141c,
    roughness: 0.62,
    metalness: 0.14
  });
  const lapelMat = new THREE.MeshStandardMaterial({
    color: 0x1a1f2c,
    roughness: 0.55,
    metalness: 0.18
  });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x0d0f16, roughness: 0.8 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x090a0d, roughness: 0.36, metalness: 0.28 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: 0xe8edf5, roughness: 0.72 });
  const tieMat = new THREE.MeshStandardMaterial({ color: 0x0e1017, roughness: 0.55 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xdab297, roughness: 0.65 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x121010, roughness: 0.75 });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xf7c959,
    roughness: 0.24,
    metalness: 0.9,
    emissive: 0x4f3205
  });
  const silverMat = new THREE.MeshStandardMaterial({
    color: 0xdde7f5,
    roughness: 0.2,
    metalness: 0.92
  });

  const leftLeg = new NoirLeg(-1, pantsMat, bootMat);
  const rightLeg = new NoirLeg(1, pantsMat, bootMat);
  root.add(leftLeg, rightLeg);

  const torso = new THREE.Group();
  torso.position.y = 1.19;

  // Tailored trenchcoat shoulders & chest
  const chest = new THREE.Mesh(new THREE.CapsuleGeometry(0.23, 0.36, 6, 12), coatMat);
  torso.add(chest);

  const shoulders = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.14, 0.28), coatMat);
  shoulders.position.set(0, 0.22, 0.01);
  torso.add(shoulders);

  // Popped noir trenchcoat collar
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.19, 0.22, 0.16, 12, 1, true, Math.PI * 0.22, Math.PI * 1.56),
    lapelMat
  );
  collar.position.set(0, 0.33, 0.03);
  torso.add(collar);

  // Crisp white shirt & dark tie peeking through front
  const shirtFront = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.35, 0.06), shirtMat);
  shirtFront.position.set(0, 0.07, -0.205);
  torso.add(shirtFront);

  const tie = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.3, 0.03), tieMat);
  tie.position.set(0, 0.04, -0.232);
  torso.add(tie);

  // Coat lapels & belt buckle
  const lapelL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 0.05), lapelMat);
  lapelL.position.set(-0.11, 0.08, -0.21);
  lapelL.rotation.z = 0.14;
  const lapelR = lapelL.clone();
  lapelR.position.x = 0.11;
  lapelR.rotation.z = -0.14;
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.245, 0.065, 12), bootMat);
  belt.position.set(0, -0.11, 0);
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.05), brassMat);
  buckle.position.set(0, -0.11, -0.24);
  torso.add(lapelL, lapelR, belt, buckle);

  // Split trenchcoat lower flaps that billow in rain & Hell windstorm
  const flapGeomBack = new THREE.BoxGeometry(0.46, 0.72, 0.05);
  flapGeomBack.translate(0, -0.36, 0);
  const coatBackFlap = new THREE.Mesh(flapGeomBack, coatMat);
  coatBackFlap.position.set(0, -0.13, 0.2);
  torso.add(coatBackFlap);

  const flapGeomSide = new THREE.BoxGeometry(0.06, 0.68, 0.36);
  flapGeomSide.translate(0, -0.34, 0);
  const coatLeftFlap = new THREE.Mesh(flapGeomSide, coatMat);
  coatLeftFlap.position.set(-0.24, -0.13, 0.02);
  const coatRightFlap = new THREE.Mesh(flapGeomSide, coatMat);
  coatRightFlap.position.set(0.24, -0.13, 0.02);
  torso.add(coatLeftFlap, coatRightFlap);

  // Head & dark Keanu-style hair silhouette
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.155, 14, 12), skinMat);
  head.position.set(0, 0.47, 0);
  const hairTop = new THREE.Mesh(
    new THREE.SphereGeometry(0.165, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.62),
    hairMat
  );
  hairTop.position.set(0, 0.5, 0.02);
  const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.1), hairMat);
  hairBack.position.set(0, 0.43, 0.11);
  torso.add(head, hairTop, hairBack);

  // Right arm + weapon mount
  const rightArm = new THREE.Group();
  rightArm.position.set(0.31, 0.21, -0.02);
  const rSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.074, 0.35, 4, 8), coatMat);
  rSleeve.position.y = -0.18;
  rightArm.add(rSleeve);

  const weaponMount = new THREE.Group();
  weaponMount.position.set(0, -0.38, -0.06);
  weaponMount.rotation.x = -Math.PI * 0.5;
  rightArm.add(weaponMount);

  // Blessed Silver Sidearm with glowing gold cross sight
  const sidearmMesh = new THREE.Group();
  const pBarrel = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.08, 0.4), silverMat);
  pBarrel.position.set(0, 0.06, -0.16);
  const pGrip = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.15, 0.09), bootMat);
  pGrip.position.set(0, -0.03, 0.02);
  const pCross = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.024, 0.024), brassMat);
  pCross.position.set(0, 0.11, -0.25);
  sidearmMesh.add(pBarrel, pGrip, pCross);
  weaponMount.add(sidearmMesh);

  // Iconic Golden Cruciform Holy Shotgun (2005 film silhouette!)
  const shotgunMesh = new THREE.Group();
  const sBarrelTop = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.88, 10), brassMat);
  sBarrelTop.rotation.x = Math.PI * 0.5;
  sBarrelTop.position.set(0, 0.085, -0.34);
  const sBarrelBot = sBarrelTop.clone();
  sBarrelBot.position.y = 0.025;
  const sCrossbar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.055, 0.07), brassMat);
  sCrossbar.position.set(0, 0.06, -0.5);
  const sDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.18, 12), brassMat);
  sDrum.rotation.x = Math.PI * 0.5;
  sDrum.position.set(0, 0.04, -0.12);
  const sGrip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.18, 0.12), bootMat);
  sGrip.position.set(0, -0.05, 0.04);
  shotgunMesh.add(sBarrelTop, sBarrelBot, sCrossbar, sDrum, sGrip);
  shotgunMesh.visible = false;
  weaponMount.add(shotgunMesh);

  const muzzleFlash = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.22, 0),
    new THREE.MeshBasicMaterial({ color: 0xffef9e })
  );
  muzzleFlash.position.set(0, 0.06, -0.78);
  muzzleFlash.visible = false;
  const muzzleLight = new THREE.PointLight(0xffcf5c, 0, 14, 1.8);
  muzzleLight.position.set(0, 0.08, -0.85);
  weaponMount.add(muzzleFlash, muzzleLight);

  // Left arm + Gold Brass Lighter casting real warm glow
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.31, 0.21, -0.02);
  const lSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.074, 0.35, 4, 8), coatMat);
  lSleeve.position.y = -0.18;
  const lighter = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.095, 0.042), brassMat);
  lighter.position.set(0, -0.38, -0.05);
  const lighterFlame = new THREE.Mesh(
    new THREE.ConeGeometry(0.036, 0.12, 6),
    new THREE.MeshBasicMaterial({ color: 0xffcf4d })
  );
  lighterFlame.position.set(0, -0.3, -0.05);
  const lighterLight = new THREE.PointLight(0xffb845, 2.8, 12, 1.7);
  lighterLight.position.set(0, -0.28, -0.08);
  leftArm.add(lSleeve, lighter, lighterFlame, lighterLight);

  torso.add(rightArm, leftArm);
  root.add(torso);

  // Wet-street contact shadow
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.55, 16),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.56 })
  );
  shadow.rotation.x = -Math.PI * 0.5;
  shadow.position.y = 0.02;
  root.add(shadow);

  return {
    root,
    torso,
    coatLeftFlap,
    coatRightFlap,
    coatBackFlap,
    leftLeg,
    rightLeg,
    rightArm,
    leftArm,
    sidearmMesh,
    shotgunMesh,
    lighterFlame,
    lighterLight,
    muzzleFlash,
    muzzleLight
  };
}

export function createNpcRig(role: "chas" | "angela"): THREE.Group {
  const group = new THREE.Group();
  const coatColor = role === "chas" ? 0x26384d : 0x1e2230;
  const coatMat = new THREE.MeshStandardMaterial({ color: coatColor, roughness: 0.68 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xdfb99f, roughness: 0.64 });
  const hairMat = new THREE.MeshStandardMaterial({
    color: role === "chas" ? 0x35251a : 0x16110e,
    roughness: 0.72
  });

  const legs = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.21, 0.8, 10), coatMat);
  legs.position.y = 0.4;
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.21, 0.42, 6, 10), coatMat);
  body.position.y = 1.1;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), skinMat);
  head.position.y = 1.62;
  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.168, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.64),
    hairMat
  );
  hair.position.set(0, 1.66, 0.02);

  group.add(legs, body, head, hair);

  if (role === "angela") {
    const badge = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 0.02, 8),
      new THREE.MeshStandardMaterial({
        color: 0xf6c95e,
        metalness: 0.9,
        roughness: 0.2,
        emissive: 0x6b4704
      })
    );
    badge.rotation.x = Math.PI * 0.5;
    badge.position.set(0.1, 1.16, -0.22);
    group.add(badge);
  }
  return group;
}

export function createYellowCab(): THREE.Group {
  const cab = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xdca722, roughness: 0.35, metalness: 0.3 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x121d2b, roughness: 0.12, metalness: 0.7 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x0f1014, roughness: 0.9 });

  const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.72, 4.2), bodyMat);
  chassis.position.y = 0.58;
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.64, 2.08), glassMat);
  cabin.position.set(0, 1.2, 0.1);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.12, 1.94), bodyMat);
  roof.position.set(0, 1.54, 0.1);
  const taxiLight = new THREE.Mesh(
    new THREE.BoxGeometry(0.58, 0.2, 0.24),
    new THREE.MeshBasicMaterial({ color: 0xffe485 })
  );
  taxiLight.position.set(0, 1.68, 0.1);
  cab.add(chassis, cabin, roof, taxiLight);

  const wheelOffsets: [number, number][] = [
    [-1.02, -1.28],
    [1.02, -1.28],
    [-1.02, 1.28],
    [1.02, 1.28]
  ];
  for (const [wx, wz] of wheelOffsets) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 12), tireMat);
    wheel.rotation.z = Math.PI * 0.5;
    wheel.position.set(wx, 0.34, wz);
    cab.add(wheel);
  }

  for (const hx of [-0.68, 0.68]) {
    const headlight = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xfff5c0 })
    );
    headlight.position.set(hx, 0.65, -2.12);
    cab.add(headlight);

    // Volumetric headlight beam cone in the LA rain
    const beam = new THREE.Mesh(
      new THREE.ConeGeometry(1.3, 6.2, 12, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xffeeb0,
        transparent: true,
        opacity: 0.08,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    beam.rotation.x = Math.PI * 0.5;
    beam.position.set(hx, 0.55, -5.1);
    cab.add(beam);
  }

  return cab;
}

export function createStreetLamp(colorHex = 0xffbd59): THREE.Group {
  const lamp = new THREE.Group();
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x1c212c, roughness: 0.5, metalness: 0.7 });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 7.6, 8), poleMat);
  pole.position.y = 3.8;
  const arm = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.09, 0.09), poleMat);
  arm.position.set(0.7, 7.5, 0);
  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 8, 8),
    new THREE.MeshBasicMaterial({ color: colorHex })
  );
  bulb.position.set(1.35, 7.35, 0);

  // Subtle volumetric rain-mist light cone
  const cone = new THREE.Mesh(
    new THREE.ConeGeometry(2.9, 7.2, 14, 1, true),
    new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.075,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  cone.position.set(1.35, 3.7, 0);

  const puddle = new THREE.Mesh(
    new THREE.CircleGeometry(2.3, 16),
    new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.12,
      depthWrite: false
    })
  );
  puddle.rotation.x = -Math.PI * 0.5;
  puddle.position.set(1.35, 0.03, 0);

  const light = new THREE.PointLight(colorHex, 14, 20, 1.6);
  light.position.set(1.35, 6.8, 0);

  lamp.add(pole, arm, bulb, cone, puddle, light);
  return lamp;
}

export function createGothicArchway(): THREE.Group {
  const arch = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x222736, roughness: 0.85 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x11131a, roughness: 0.45, metalness: 0.75 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf6c95e,
    emissive: 0x452b04,
    metalness: 0.8,
    roughness: 0.28
  });

  const pillarL = new THREE.Mesh(new THREE.BoxGeometry(1.1, 6.4, 1.1), stoneMat);
  pillarL.position.set(0, 3.2, -4.4);
  const pillarR = pillarL.clone();
  pillarR.position.z = 4.4;
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.9, 9.8), stoneMat);
  lintel.position.set(0, 6.4, 0);

  const crossVert = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.7, 0.18), goldMat);
  crossVert.position.set(0, 7.6, 0);
  const crossHoriz = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.95), goldMat);
  crossHoriz.position.set(0, 7.9, 0);

  arch.add(pillarL, pillarR, lintel, crossVert, crossHoriz);

  // Decorative wrought-iron spikes along top lintel
  for (let z = -3.6; z <= 3.6; z += 0.9) {
    if (Math.abs(z) < 0.5) continue;
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.55, 4), ironMat);
    spike.position.set(0, 7.1, z);
    arch.add(spike);
  }
  return arch;
}

export function createWaterConduitProp(sigilTexture: THREE.Texture): {
  group: THREE.Group;
  ring: THREE.Mesh;
  vortex: THREE.Mesh;
  catTail: THREE.Mesh;
} {
  const group = new THREE.Group();

  const basin = new THREE.Mesh(
    new THREE.CylinderGeometry(1.35, 1.52, 0.34, 20),
    new THREE.MeshStandardMaterial({ color: 0x242b38, roughness: 0.72 })
  );
  basin.position.y = 0.17;
  group.add(basin);

  const water = new THREE.Mesh(
    new THREE.CircleGeometry(1.16, 20),
    new THREE.MeshStandardMaterial({
      color: 0x45d0ff,
      emissive: 0x195e82,
      roughness: 0.08,
      metalness: 0.88
    })
  );
  water.rotation.x = -Math.PI * 0.5;
  water.position.y = 0.35;
  group.add(water);

  const ring = new THREE.Mesh(
    new THREE.PlaneGeometry(3.6, 3.6),
    new THREE.MeshBasicMaterial({
      map: sigilTexture,
      transparent: true,
      opacity: 0.85,
      depthWrite: false
    })
  );
  ring.rotation.x = -Math.PI * 0.5;
  ring.position.y = 0.04;
  group.add(ring);

  // Rising ethereal water-pillar cue so players immediately recognize Water Conduits
  const vortex = new THREE.Mesh(
    new THREE.CylinderGeometry(0.85, 1.15, 3.6, 14, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0x62d9ff,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  vortex.position.y = 1.95;
  group.add(vortex);

  const basinLight = new THREE.PointLight(0x52c8ff, 8, 12, 1.6);
  basinLight.position.y = 1.1;
  group.add(basinLight);

  // Watchful Black Cat sitting beside the basin (movie ritual icon!)
  const catMat = new THREE.MeshStandardMaterial({ color: 0x090a0e, roughness: 0.82 });
  const cat = new THREE.Group();
  cat.position.set(1.38, 0, 0.45);
  cat.rotation.y = -0.95;
  const catBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.24, 4, 8), catMat);
  catBody.position.y = 0.27;
  const catHead = new THREE.Mesh(new THREE.SphereGeometry(0.125, 10, 8), catMat);
  catHead.position.set(0, 0.5, -0.05);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffd24d });
  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), eyeMat);
  eyeL.position.set(-0.048, 0.52, -0.155);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.048;
  const earL = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.095, 4), catMat);
  earL.position.set(-0.06, 0.62, -0.04);
  const earR = earL.clone();
  earR.position.x = 0.06;
  const catTail = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.026, 0.36, 6), catMat);
  catTail.position.set(0, 0.25, 0.17);
  catTail.rotation.x = 0.72;
  cat.add(catBody, catHead, eyeL, eyeR, earL, earR, catTail);
  group.add(cat);

  return { group, ring, vortex, catTail };
}

export function createTargetMesh(
  kind: "anomaly" | "hell_chain" | "hell_beacon" | "enemy" | "training_dummy"
): { group: THREE.Group; core: THREE.Mesh; halo: THREE.Mesh; limbs?: THREE.Group[] } {
  const group = new THREE.Group();

  if (kind === "anomaly") {
    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.56, 1),
      new THREE.MeshStandardMaterial({
        color: 0x62d9ff,
        emissive: 0x1e8ec2,
        transparent: true,
        opacity: 0.85
      })
    );
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.05, 8, 22),
      new THREE.MeshBasicMaterial({ color: 0xf6c95e })
    );
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.45, 7.5, 10, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0x62d9ff,
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    shaft.position.y = 3.2;
    group.add(core, halo, shaft);
    return { group, core, halo };
  }

  if (kind === "hell_chain") {
    const linkMat = new THREE.MeshStandardMaterial({
      color: 0xff4526,
      emissive: 0xb31e09,
      roughness: 0.3,
      metalness: 0.65
    });
    for (let i = 0; i < 8; i += 1) {
      const link = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.09, 8, 14), linkMat);
      link.position.y = i * 0.62 - 0.9;
      link.rotation.y = i % 2 === 0 ? 0 : Math.PI * 0.5;
      group.add(link);
    }
    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.52, 0),
      new THREE.MeshBasicMaterial({ color: 0xffb347 })
    );
    core.position.y = 0.4;
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.06, 8, 18),
      new THREE.MeshBasicMaterial({ color: 0xffd166 })
    );
    halo.rotation.x = Math.PI * 0.5;
    const light = new THREE.PointLight(0xff5226, 10, 12, 1.5);
    light.position.y = 0.6;
    group.add(core, halo, light);
    return { group, core, halo };
  }

  if (kind === "hell_beacon") {
    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.62, 0),
      new THREE.MeshStandardMaterial({
        color: 0xffe066,
        emissive: 0xe68419,
        roughness: 0.2,
        metalness: 0.4
      })
    );
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.94, 0.045, 8, 18),
      new THREE.MeshBasicMaterial({ color: 0xfff3b0 })
    );
    const light = new THREE.PointLight(0xffcc52, 9, 12, 1.6);
    group.add(core, halo, light);
    return { group, core, halo };
  }

  if (kind === "training_dummy") {
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.15, 1.5, 8),
      new THREE.MeshStandardMaterial({ color: 0x262b38, roughness: 0.8 })
    );
    post.position.y = -0.8;
    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.55, 1),
      new THREE.MeshStandardMaterial({ color: 0x8e56f0, emissive: 0x3b1678, roughness: 0.3 })
    );
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.84, 0.05, 8, 18),
      new THREE.MeshBasicMaterial({ color: 0xf6c95e })
    );
    group.add(post, core, halo);
    return { group, core, halo };
  }

  // Visceral Movie-Style Shadow Spider-Possessor Demon
  const shadeMat = new THREE.MeshStandardMaterial({
    color: 0x160a1f,
    emissive: 0x14041c,
    roughness: 0.72,
    metalness: 0.2
  });
  const mantle = new THREE.Mesh(new THREE.ConeGeometry(0.74, 1.95, 10, 1, true), shadeMat);
  mantle.position.y = -0.22;

  const ribCage = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.06, 6, 12), shadeMat);
  ribCage.rotation.x = Math.PI * 0.5;
  ribCage.position.y = 0.28;

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), shadeMat);
  head.position.set(0, 0.82, 0);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xff3b52 });
  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 6), eyeMat);
  eyeL.position.set(-0.1, 0.86, 0.22);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.1;

  // Exposed demonic soul core (weak point)
  const core = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.36, 1),
    new THREE.MeshStandardMaterial({
      color: 0xff3b5e,
      emissive: 0xb5183a,
      roughness: 0.18
    })
  );
  core.position.y = 0.36;

  // 4 articulated twitching shadow spider-tendrils
  const limbs: THREE.Group[] = [];
  for (let i = 0; i < 4; i += 1) {
    const side = i < 2 ? -1 : 1;
    const row = i % 2;
    const limb = new THREE.Group();
    limb.position.set(side * 0.32, 0.45 - row * 0.28, 0.05);
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.72, 4, 6), shadeMat);
    upper.position.set(side * 0.36, 0.15, 0);
    upper.rotation.z = side * -1.1;
    const lower = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.88, 6), shadeMat);
    lower.position.set(side * 0.82, -0.28, 0.1);
    lower.rotation.z = side * 0.32;
    limb.add(upper, lower);
    group.add(limb);
    limbs.push(limb);
  }

  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(1.02, 0.065, 8, 22),
    new THREE.MeshBasicMaterial({ color: 0xf6c95e })
  );
  halo.position.y = 0.38;
  halo.visible = false;

  const demonLight = new THREE.PointLight(0xe02854, 9, 12, 1.6);
  demonLight.position.y = 0.5;

  group.add(mantle, ribCage, head, eyeL, eyeR, core, halo, demonLight);
  return { group, core, halo, limbs };
}

export function createMirrorShrineMesh(): THREE.Group {
  const group = new THREE.Group();
  const frameMat = new THREE.MeshStandardMaterial({
    color: 0xd9a841,
    metalness: 0.88,
    roughness: 0.24,
    emissive: 0x3b2404
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x99e0ff,
    emissive: 0x26658f,
    metalness: 0.96,
    roughness: 0.06
  });

  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.32, 4.1, 2.6), frameMat);
  frame.position.y = 2.15;
  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.36, 3.5, 2.05), glassMat);
  glass.position.y = 2.15;
  const light = new THREE.PointLight(0x74d4ff, 12, 14, 1.5);
  light.position.set(1.2, 2.4, 0);
  group.add(frame, glass, light);
  return group;
}

export function createBeemanBenchMesh(): THREE.Group {
  const group = new THREE.Group();
  const tableMat = new THREE.MeshStandardMaterial({ color: 0x352417, roughness: 0.78 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf6c95e,
    emissive: 0x7a4e08,
    metalness: 0.78,
    roughness: 0.26
  });

  const top = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 1.15), tableMat);
  top.position.y = 0.96;
  const base = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.92, 0.92), tableMat);
  base.position.y = 0.46;
  const relicCase = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.24, 0.48), goldMat);
  relicCase.position.set(-0.4, 1.16, 0);
  const lantern = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.16, 0.36, 8),
    new THREE.MeshBasicMaterial({ color: 0xffe48f })
  );
  lantern.position.set(0.7, 1.22, 0);
  const benchLight = new THREE.PointLight(0xffc95e, 10, 12, 1.6);
  benchLight.position.set(0.4, 2.0, 0.4);

  group.add(top, base, relicCase, lantern, benchLight);
  return group;
}
