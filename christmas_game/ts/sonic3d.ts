import * as THREE from "three";

export type SonicCharId = "sonic" | "tails" | "knuckles" | "amy";

export interface Sonic3DRig {
  id: SonicCharId;
  group: THREE.Group;
  spinPart?: THREE.Object3D;
  armPart?: THREE.Object3D;
  shadow: THREE.Mesh;
}

function makeMat(
  color: number,
  opts: { roughness?: number; metalness?: number; emissive?: number; emissiveIntensity?: number } = {}
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.55,
    metalness: opts.metalness ?? 0.1,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 0
  });
}

function createTag(label: string, accent: string): THREE.Sprite | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 56;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "rgba(10, 22, 48, 0.86)";
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(10, 8, 236, 40, 18);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#fff8e1";
  ctx.font = "bold 22px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, 128, 29);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })
  );
  sprite.scale.set(2.0, 0.45, 1);
  return sprite;
}

function addSonicEyes(parent: THREE.Object3D, y: number, z: number, irisColor: number): void {
  const whiteMat = makeMat(0xffffff, { roughness: 0.2 });
  const irisMat = makeMat(irisColor, { emissive: irisColor, emissiveIntensity: 0.3 });
  const pupilMat = makeMat(0x111827, { roughness: 0.15 });

  for (const sx of [-0.14, 0.14]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), whiteMat);
    eye.scale.set(0.85, 1.35, 0.7);
    eye.position.set(sx, y, z);
    parent.add(eye);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), irisMat);
    iris.scale.set(0.85, 1.25, 0.7);
    iris.position.set(sx, y, z + 0.06);
    parent.add(iris);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), pupilMat);
    pupil.position.set(sx, y, z + 0.1);
    parent.add(pupil);
  }
}

export function createSonicCharacter(
  id: SonicCharId,
  shadowTex: THREE.Texture | null
): Sonic3DRig {
  const group = new THREE.Group();
  let spinPart: THREE.Object3D | undefined;
  let armPart: THREE.Object3D | undefined;

  const white = makeMat(0xffffff, { roughness: 0.4 });
  const peach = makeMat(0xffd2a6, { roughness: 0.6 });
  const redShoe = makeMat(0xe02432, { roughness: 0.4 });
  const goldBuckle = makeMat(0xffd76a, { metalness: 0.6, roughness: 0.25 });

  let tagLabel = "SONIC";
  let tagColor = "#38bdf8";

  if (id === "sonic") {
    tagLabel = "SONIC";
    tagColor = "#38bdf8";
    const blue = makeMat(0x1d4ed8, { emissive: 0x0b2575, emissiveIntensity: 0.22 });

    buildBaseBody(group, blue, peach, redShoe, white, goldBuckle);

    // Swept-back iconic cobalt-blue Sonic quills!
    for (const [qx, qy, qz, rx, rz] of [
      [0, 1.85, -0.45, -0.7, 0],
      [0, 1.58, -0.52, -1.05, 0],
      [-0.24, 1.72, -0.4, -0.8, 0.35],
      [0.24, 1.72, -0.4, -0.8, -0.35]
    ]) {
      const quill = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.68, 8), blue);
      quill.position.set(qx, qy, qz);
      quill.rotation.set(rx, 0, rz);
      quill.castShadow = true;
      group.add(quill);
    }

    // Pointed blue ears
    for (const ex of [-0.26, 0.26]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.3, 6), blue);
      ear.position.set(ex, 2.08, 0.05);
      ear.rotation.z = ex > 0 ? -0.35 : 0.35;
      group.add(ear);
    }

    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), makeMat(0x111827));
    nose.position.set(0, 1.66, 0.48);
    group.add(nose);
    addSonicEyes(group, 1.76, 0.38, 0x22c55e);

    // Waving gloved hand
    const arm = new THREE.Group();
    arm.position.set(0.45, 1.25, 0.05);
    const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.45, 8), peach);
    limb.position.y = 0.2;
    const glove = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), white);
    glove.position.y = 0.46;
    arm.add(limb, glove);
    group.add(arm);
    armPart = arm;
  } else if (id === "tails") {
    tagLabel = "TAILS";
    tagColor = "#f59e0b";
    const orange = makeMat(0xf59e0b, { emissive: 0x78350f, emissiveIntensity: 0.18 });

    buildBaseBody(group, orange, white, redShoe, white, goldBuckle, 0.92);

    // Big fox ears with white inner triangles
    for (const ex of [-0.28, 0.28]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.44, 6), orange);
      ear.position.set(ex, 2.04, 0.02);
      ear.rotation.z = ex > 0 ? -0.3 : 0.3;
      group.add(ear);
    }

    // Twin spinning fox tails!
    const twinTails = new THREE.Group();
    twinTails.position.set(0, 0.95, -0.45);
    for (const side of [-1, 1]) {
      const tGroup = new THREE.Group();
      tGroup.rotation.z = side * 0.45;
      const tailMain = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.85, 8), orange);
      tailMain.rotation.x = -Math.PI / 2;
      tailMain.position.set(side * 0.24, 0, -0.36);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.32, 8), white);
      tip.rotation.x = -Math.PI / 2;
      tip.position.set(side * 0.24, 0, -0.78);
      tGroup.add(tailMain, tip);
      twinTails.add(tGroup);
    }
    group.add(twinTails);
    spinPart = twinTails;

    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), makeMat(0x111827));
    nose.position.set(0, 1.56, 0.44);
    group.add(nose);
    addSonicEyes(group, 1.66, 0.36, 0x38bdf8);
  } else if (id === "knuckles") {
    tagLabel = "KNUCKLES";
    tagColor = "#ef4444";
    const crimson = makeMat(0xdc2626, { emissive: 0x7f1d1d, emissiveIntensity: 0.2 });
    const greenShoe = makeMat(0x16a34a, { roughness: 0.45 });

    buildBaseBody(group, crimson, crimson, greenShoe, white, goldBuckle, 1.04);

    // White crescent chest mark
    const crescent = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.045, 6, 12, Math.PI), white);
    crescent.rotation.z = Math.PI;
    crescent.position.set(0, 1.24, 0.34);
    group.add(crescent);

    // Swept dreadlock quills
    for (const [qx, qz, rz] of [
      [-0.36, -0.1, 0.22],
      [0.36, -0.1, -0.22],
      [-0.24, -0.36, 0.15],
      [0.24, -0.36, -0.15]
    ]) {
      const dread = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.09, 0.65, 8), crimson);
      dread.position.set(qx, 1.58, qz);
      dread.rotation.z = rz;
      group.add(dread);
    }

    // Giant white spiked boxing gloves!
    const fistArm = new THREE.Group();
    fistArm.position.set(0.52, 1.2, 0.18);
    const glove = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), white);
    const spike1 = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 6), white);
    spike1.rotation.x = Math.PI / 2;
    spike1.position.set(-0.07, 0.04, 0.22);
    const spike2 = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 6), white);
    spike2.rotation.x = Math.PI / 2;
    spike2.position.set(0.07, 0.04, 0.22);
    fistArm.add(glove, spike1, spike2);
    group.add(fistArm);
    armPart = fistArm;

    const leftFist = new THREE.Mesh(new THREE.SphereGeometry(0.21, 10, 8), white);
    leftFist.position.set(-0.5, 1.12, 0.18);
    group.add(leftFist);

    addSonicEyes(group, 1.82, 0.38, 0xa855f7);
  } else {
    tagLabel = "AMY ROSE";
    tagColor = "#f472b6";
    const pink = makeMat(0xf472b6, { emissive: 0x831843, emissiveIntensity: 0.18 });
    const dressRed = makeMat(0xe11d48, { roughness: 0.45 });

    buildBaseBody(group, pink, dressRed, dressRed, white, goldBuckle, 0.96);

    // Festive flared red dress skirt with white hem
    const skirt = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.65, 12), dressRed);
    skirt.position.y = 0.86;
    skirt.castShadow = true;
    group.add(skirt);
    const hem = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.06, 6, 14), white);
    hem.rotation.x = Math.PI / 2;
    hem.position.y = 0.56;
    group.add(hem);

    // Red headband on Amy's head
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.055, 6, 16, Math.PI), dressRed);
    band.position.set(0, 1.82, 0.06);
    group.add(band);

    // Iconic Piko Piko Hammer!
    const hammerArm = new THREE.Group();
    hammerArm.position.set(0.5, 1.25, 0.14);
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.95, 8), goldBuckle);
    handle.position.y = 0.35;
    const headRed = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.65, 12), dressRed);
    headRed.rotation.z = Math.PI / 2;
    headRed.position.y = 0.86;
    const capL = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.1, 12), goldBuckle);
    capL.rotation.z = Math.PI / 2;
    capL.position.set(-0.32, 0.86, 0);
    const capR = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.1, 12), goldBuckle);
    capR.rotation.z = Math.PI / 2;
    capR.position.set(0.32, 0.86, 0);
    hammerArm.add(handle, headRed, capL, capR);
    group.add(hammerArm);
    armPart = hammerArm;

    addSonicEyes(group, 1.72, 0.37, 0x22c55e);
  }

  const tag = createTag(tagLabel, tagColor);
  if (tag) {
    tag.position.set(0, 2.55, 0);
    group.add(tag);
  }

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.7, 1.7),
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.7,
      depthWrite: false
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.05;

  return { id, group, spinPart, armPart, shadow };
}

function buildBaseBody(
  group: THREE.Group,
  primary: THREE.Material,
  belly: THREE.Material,
  shoeMat: THREE.Material,
  white: THREE.Material,
  gold: THREE.Material,
  scale = 1.0
): void {
  for (const lx of [-0.16, 0.16]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.56 * scale, 8), primary);
    leg.position.set(lx, 0.42 * scale, 0);
    leg.castShadow = true;
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 0.44), shoeMat);
    shoe.position.set(lx, 0.12, 0.08);
    shoe.castShadow = true;
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.08, 0.14), white);
    stripe.position.set(lx, 0.14, 0.1);
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), gold);
    buckle.position.set(lx + (lx > 0 ? 0.12 : -0.12), 0.14, 0.1);
    group.add(leg, shoe, stripe, buckle);
  }

  const torso = new THREE.Mesh(new THREE.SphereGeometry(0.36 * scale, 12, 10), primary);
  torso.scale.set(0.92, 1.22, 0.85);
  torso.position.y = 1.05 * scale;
  torso.castShadow = true;
  group.add(torso);

  const tummy = new THREE.Mesh(new THREE.SphereGeometry(0.26 * scale, 10, 8), belly);
  tummy.scale.set(0.85, 1.05, 0.65);
  tummy.position.set(0, 1.02 * scale, 0.22 * scale);
  group.add(tummy);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.4 * scale, 14, 12), primary);
  head.position.y = 1.72 * scale;
  head.castShadow = true;
  group.add(head);

  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.22 * scale, 10, 8), makeMat(0xffd2a6));
  muzzle.scale.set(1.25, 0.72, 0.85);
  muzzle.position.set(0, 1.6 * scale, 0.3 * scale);
  group.add(muzzle);
}
