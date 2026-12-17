import * as THREE from "three";

export type MinecraftCharId =
  | "mc_steve"
  | "mc_creeper"
  | "mc_enderman"
  | "mc_snow_golem"
  | "mc_zombie"
  | "mc_skeleton";

export interface MinecraftFlashMat {
  mat: THREE.MeshStandardMaterial;
  baseEmissive: number;
  baseIntensity: number;
}

export interface Minecraft3DRig {
  id: MinecraftCharId;
  group: THREE.Group;
  bodyPivot: THREE.Group;
  leftLeg: THREE.Object3D;
  rightLeg: THREE.Object3D;
  leftArm: THREE.Object3D;
  rightArm: THREE.Object3D;
  shadow: THREE.Mesh;
  flashMaterials: MinecraftFlashMat[];
}

function createPixelFaceTexture(
  pixels: string[],
  palette: Record<string, string>
): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 8;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  for (let y = 0; y < size; y += 1) {
    const row = pixels[y] ?? "";
    for (let x = 0; x < size; x += 1) {
      const ch = row[x] ?? ".";
      ctx.fillStyle = palette[ch] ?? "#ffffff";
      ctx.fillRect(x, y, 1, 1);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPixelTag(label: string, accent: string): THREE.Sprite | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 56;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "rgba(12, 24, 48, 0.84)";
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.fillRect(10, 8, 236, 40);
  ctx.strokeRect(10, 8, 236, 40);

  ctx.fillStyle = "#fff8e1";
  ctx.font = "bold 22px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, 128, 29);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })
  );
  sprite.scale.set(2.0, 0.44, 1);
  return sprite;
}

function makeHeadMaterials(
  sideColor: number,
  topColor: number,
  faceTex: THREE.Texture | null
): THREE.Material[] {
  const side = new THREE.MeshStandardMaterial({ color: sideColor, roughness: 0.72 });
  const top = new THREE.MeshStandardMaterial({ color: topColor, roughness: 0.72 });
  const front = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: faceTex,
    roughness: 0.68
  });
  // BoxGeometry face order: +x, -x, +y, -y, +z (front), -z (back)
  return [side, side, top, side, front, side];
}

export function createMinecraftCharacter(
  id: MinecraftCharId,
  shadowTex: THREE.Texture | null
): Minecraft3DRig {
  const group = new THREE.Group();
  const bodyPivot = new THREE.Group();
  group.add(bodyPivot);

  const leftLeg = new THREE.Group();
  const rightLeg = new THREE.Group();
  const leftArm = new THREE.Group();
  const rightArm = new THREE.Group();

  let tagLabel = "STEVE";
  let tagColor = "#38bdf8";
  let tagY = 2.65;

  if (id === "mc_steve") {
    tagLabel = "STEVE";
    tagColor = "#38bdf8";
    const faceTex = createPixelFaceTexture(
      [
        "HHHHHHHH",
        "HHHHHHHH",
        "HSSSSSSH",
        "SSSSSSSS",
        "SWEBBEWS",
        "SSSMMSSS",
        "SSBBBBSS",
        "SSSSSSSS"
      ],
      { H: "#4a2e1b", S: "#d9a077", W: "#ffffff", E: "#3b3bb8", B: "#6b3e26", M: "#a86c4c" }
    );
    const shirt = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.7 });
    const pants = new THREE.MeshStandardMaterial({ color: 0x2f43a8, roughness: 0.75 });
    const skin = new THREE.MeshStandardMaterial({ color: 0xd9a077, roughness: 0.7 });

    buildHumanoidVoxel(bodyPivot, leftLeg, rightLeg, leftArm, rightArm, {
      headMats: makeHeadMaterials(0x4a2e1b, 0x4a2e1b, faceTex),
      torsoMat: shirt,
      legMat: pants,
      armMat: shirt,
      handMat: skin,
      heightScale: 1.0
    });
  } else if (id === "mc_creeper") {
    tagLabel = "CREEPER";
    tagColor = "#4ade80";
    tagY = 2.55;
    const faceTex = createPixelFaceTexture(
      [
        "gGgGGgGg",
        "GggGGggG",
        "gBBggBBg",
        "gBBggBBg",
        "gggBBggg",
        "ggBBBBgg",
        "ggBBBBgg",
        "ggBggBgg"
      ],
      { G: "#3fa34d", g: "#57cc59", B: "#111827" }
    );
    const green = new THREE.MeshStandardMaterial({ color: 0x4db853, roughness: 0.75 });
    const darkGreen = new THREE.MeshStandardMaterial({ color: 0x2f7d36, roughness: 0.8 });

    // Classic 4-footed boxy Creeper
    const footGeo = new THREE.BoxGeometry(0.32, 0.56, 0.34);
    leftLeg.position.set(-0.2, 0.56, 0.22);
    const fl = new THREE.Mesh(footGeo, darkGreen);
    fl.position.y = -0.28;
    fl.castShadow = true;
    const bl = new THREE.Mesh(footGeo, darkGreen);
    bl.position.set(0, -0.28, -0.44);
    leftLeg.add(fl, bl);
    bodyPivot.add(leftLeg);

    rightLeg.position.set(0.2, 0.56, 0.22);
    const fr = new THREE.Mesh(footGeo, darkGreen);
    fr.position.y = -0.28;
    fr.castShadow = true;
    const br = new THREE.Mesh(footGeo, darkGreen);
    br.position.set(0, -0.28, -0.44);
    rightLeg.add(fr, br);
    bodyPivot.add(rightLeg);

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.0, 0.44), green);
    torso.position.y = 1.06;
    torso.castShadow = true;
    bodyPivot.add(torso);

    const head = new THREE.Mesh(
      new THREE.BoxGeometry(0.72, 0.72, 0.72),
      makeHeadMaterials(0x4db853, 0x3fa34d, faceTex)
    );
    head.position.y = 1.92;
    head.castShadow = true;
    bodyPivot.add(head);
  } else if (id === "mc_enderman") {
    tagLabel = "ENDERMAN";
    tagColor = "#d946ef";
    tagY = 3.55;
    const faceTex = createPixelFaceTexture(
      [
        "DDDDDDDD",
        "DDDDDDDD",
        "DDDDDDDD",
        "DMMPPMMD",
        "DDDDDDDD",
        "DDDDDDDD",
        "DDDDDDDD",
        "DDDDDDDD"
      ],
      { D: "#16161e", M: "#f0abfc", P: "#c026d3" }
    );
    const dark = new THREE.MeshStandardMaterial({ color: 0x181822, roughness: 0.75 });
    const eyeGlow = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: faceTex,
      emissive: 0xa21caf,
      emissiveIntensity: 0.45
    });

    // Tall lanky blocky Enderman holding a wrapped red Christmas gift block!
    const longLeg = new THREE.BoxGeometry(0.18, 1.4, 0.18);
    leftLeg.position.set(-0.2, 1.4, 0);
    const lM = new THREE.Mesh(longLeg, dark);
    lM.position.y = -0.7;
    lM.castShadow = true;
    leftLeg.add(lM);
    bodyPivot.add(leftLeg);

    rightLeg.position.set(0.2, 1.4, 0);
    const rM = new THREE.Mesh(longLeg, dark);
    rM.position.y = -0.7;
    rM.castShadow = true;
    rightLeg.add(rM);
    bodyPivot.add(rightLeg);

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.92, 0.34), dark);
    torso.position.y = 1.86;
    torso.castShadow = true;
    bodyPivot.add(torso);

    const head = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.7, 0.7),
      [dark, dark, dark, dark, eyeGlow, dark]
    );
    head.position.y = 2.68;
    head.castShadow = true;
    bodyPivot.add(head);

    const longArm = new THREE.BoxGeometry(0.16, 1.35, 0.16);
    leftArm.position.set(-0.44, 2.22, 0.15);
    leftArm.rotation.x = -0.75;
    const la = new THREE.Mesh(longArm, dark);
    la.position.y = -0.62;
    leftArm.add(la);
    bodyPivot.add(leftArm);

    rightArm.position.set(0.44, 2.22, 0.15);
    rightArm.rotation.x = -0.75;
    const ra = new THREE.Mesh(longArm, dark);
    ra.position.y = -0.62;
    rightArm.add(ra);
    bodyPivot.add(rightArm);

    // Held Christmas present block!
    const giftBlock = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.62, 0.62),
      new THREE.MeshStandardMaterial({ color: 0xd92638, roughness: 0.45 })
    );
    giftBlock.position.set(0, 1.65, 0.85);
    const rib = new THREE.Mesh(
      new THREE.BoxGeometry(0.66, 0.66, 0.14),
      new THREE.MeshStandardMaterial({ color: 0xffd76a })
    );
    giftBlock.add(rib);
    bodyPivot.add(giftBlock);
  } else if (id === "mc_snow_golem") {
    tagLabel = "PUMPKIN GOLEM";
    tagColor = "#fb923c";
    tagY = 2.7;
    const faceTex = createPixelFaceTexture(
      [
        "OOOOOOOO",
        "OoOOOOoO",
        "OOBOOOBO",
        "OOBOOOBO",
        "OOOOOOOO",
        "OBBBBBBO",
        "OOBOOBOO",
        "OOOOOOOO"
      ],
      { O: "#ea7a1c", o: "#c85e0a", B: "#291404" }
    );
    const snow = new THREE.MeshStandardMaterial({ color: 0xf4f9ff, roughness: 0.82 });
    const stick = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.9 });

    const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.78, 0.92), snow);
    b1.position.y = 0.39;
    b1.castShadow = true;
    const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.72, 0.76), snow);
    b2.position.y = 1.14;
    b2.castShadow = true;
    const pumpkin = new THREE.Mesh(
      new THREE.BoxGeometry(0.78, 0.78, 0.78),
      makeHeadMaterials(0xea7a1c, 0xc85e0a, faceTex)
    );
    pumpkin.position.y = 1.9;
    pumpkin.castShadow = true;
    bodyPivot.add(b1, b2, pumpkin);

    leftArm.position.set(-0.44, 1.35, 0);
    const la = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.12, 0.12), stick);
    la.position.x = -0.35;
    leftArm.add(la);
    bodyPivot.add(leftArm);

    rightArm.position.set(0.44, 1.35, 0);
    const ra = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.12, 0.12), stick);
    ra.position.x = 0.35;
    rightArm.add(ra);
    bodyPivot.add(rightArm);
  } else if (id === "mc_zombie") {
    tagLabel = "SANTA ZOMBIE";
    tagColor = "#86efac";
    tagY = 2.65;
    const faceTex = createPixelFaceTexture(
      [
        "GGGGGGGG",
        "GGGGGGGG",
        "GGGGGGGG",
        "GBBGGGBB",
        "GGGGGGGG",
        "GGDDDDGG",
        "GGGGGGGG",
        "GGGGGGGG"
      ],
      { G: "#5a9c49", B: "#142412", D: "#386b2c" }
    );
    const shirt = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.72 });
    const pants = new THREE.MeshStandardMaterial({ color: 0x4338ca, roughness: 0.78 });
    const green = new THREE.MeshStandardMaterial({ color: 0x5a9c49, roughness: 0.75 });

    buildHumanoidVoxel(bodyPivot, leftLeg, rightLeg, leftArm, rightArm, {
      headMats: makeHeadMaterials(0x4c873d, 0x4c873d, faceTex),
      torsoMat: shirt,
      legMat: pants,
      armMat: green,
      handMat: green,
      heightScale: 0.92,
      armsOut: true
    });

    // Cute boxy red Santa hat on top of Zombie's square head!
    const brim = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.14, 0.76),
      new THREE.MeshStandardMaterial({ color: 0xffffff })
    );
    brim.position.y = 2.18;
    const hat = new THREE.Mesh(
      new THREE.BoxGeometry(0.54, 0.38, 0.54),
      new THREE.MeshStandardMaterial({ color: 0xd92638 })
    );
    hat.position.y = 2.44;
    bodyPivot.add(brim, hat);
  } else {
    tagLabel = "SKELETON";
    tagColor = "#e2e8f0";
    tagY = 2.65;
    const faceTex = createPixelFaceTexture(
      [
        "WWWWWWWW",
        "WwwwwwwW",
        "WWWWWWWW",
        "WBBWWBBW",
        "WWWGGWWW",
        "WBBBBBBW",
        "WWWWWWWW",
        "WwwwwwwW"
      ],
      { W: "#e5e7eb", w: "#cbd5e1", B: "#1e293b", G: "#94a3b8" }
    );
    const bone = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.7 });
    const scarf = new THREE.MeshStandardMaterial({ color: 0xd92638, roughness: 0.65 });

    buildHumanoidVoxel(bodyPivot, leftLeg, rightLeg, leftArm, rightArm, {
      headMats: makeHeadMaterials(0xdbe2ea, 0xdbe2ea, faceTex),
      torsoMat: bone,
      legMat: bone,
      armMat: bone,
      handMat: bone,
      heightScale: 1.0,
      slim: true
    });
    const neckScarf = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.16, 0.44), scarf);
    neckScarf.position.y = 1.62;
    bodyPivot.add(neckScarf);
  }

  const tag = createPixelTag(tagLabel, tagColor);
  if (tag) {
    tag.position.set(0, tagY, 0);
    group.add(tag);
  }

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.7, 1.7),
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.68,
      depthWrite: false
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.05;

  const seenMats = new Set<THREE.MeshStandardMaterial>();
  const flashMaterials: MinecraftFlashMat[] = [];
  bodyPivot.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (const m of mats) {
      if (m instanceof THREE.MeshStandardMaterial && !seenMats.has(m)) {
        seenMats.add(m);
        flashMaterials.push({
          mat: m,
          baseEmissive: m.emissive.getHex(),
          baseIntensity: m.emissiveIntensity
        });
      }
    }
  });

  return { id, group, bodyPivot, leftLeg, rightLeg, leftArm, rightArm, shadow, flashMaterials };
}

function buildHumanoidVoxel(
  parent: THREE.Group,
  leftLeg: THREE.Group,
  rightLeg: THREE.Group,
  leftArm: THREE.Group,
  rightArm: THREE.Group,
  opts: {
    headMats: THREE.Material[];
    torsoMat: THREE.Material;
    legMat: THREE.Material;
    armMat: THREE.Material;
    handMat: THREE.Material;
    heightScale: number;
    slim?: boolean;
    armsOut?: boolean;
  }
): void {
  const s = opts.heightScale;
  const limbW = opts.slim ? 0.16 : 0.28;
  const legGeo = new THREE.BoxGeometry(limbW, 0.76 * s, limbW);

  leftLeg.position.set(-0.18, 0.76 * s, 0);
  const ll = new THREE.Mesh(legGeo, opts.legMat);
  ll.position.y = -0.38 * s;
  ll.castShadow = true;
  leftLeg.add(ll);
  parent.add(leftLeg);

  rightLeg.position.set(0.18, 0.76 * s, 0);
  const rl = new THREE.Mesh(legGeo, opts.legMat);
  rl.position.y = -0.38 * s;
  rl.castShadow = true;
  rightLeg.add(rl);
  parent.add(rightLeg);

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.84 * s, 0.36), opts.torsoMat);
  torso.position.y = 1.18 * s;
  torso.castShadow = true;
  parent.add(torso);

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.68, 0.68), opts.headMats);
  head.position.y = 1.94 * s;
  head.castShadow = true;
  parent.add(head);

  const armGeo = new THREE.BoxGeometry(limbW, 0.74 * s, limbW);
  leftArm.position.set(-0.48, 1.54 * s, 0);
  const la = new THREE.Mesh(armGeo, opts.armMat);
  la.position.y = -0.34 * s;
  la.castShadow = true;
  leftArm.add(la);
  if (opts.armsOut) leftArm.rotation.x = -1.25;
  parent.add(leftArm);

  rightArm.position.set(0.48, 1.54 * s, 0);
  const ra = new THREE.Mesh(armGeo, opts.armMat);
  ra.position.y = -0.34 * s;
  ra.castShadow = true;
  rightArm.add(ra);
  if (opts.armsOut) rightArm.rotation.x = -1.25;
  parent.add(rightArm);
}
