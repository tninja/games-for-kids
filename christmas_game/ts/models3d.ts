import { Pieces } from "./pieces3d";
import * as THREE from "three";
import { createPlushFurTexture, createSmilingFaceTexture } from "./textures3d";

export type SculptedCharacterId =
  | "rudolph"
  | "hippo"
  | "tom"
  | "jerry"
  | "charmander"
  | "jigglypuff"
  | "mewtwo"
  | "pikachu"
  | "eevee"
  | "snow_golem"
  | "santa"
  | "grinch";

export interface SculptedCharacterRig {
  id: SculptedCharacterId;
  group: THREE.Group;
  shadow: THREE.Mesh;
  spinPart?: THREE.Object3D;
  flamePart?: THREE.Object3D;
  noseGlow?: THREE.Sprite;
  deer?: { head: THREE.Group; ears: THREE.Mesh[]; tail: THREE.Mesh; smile: THREE.Mesh };
  armPart?: THREE.Object3D;
  eyeGroup?: THREE.Object3D;
  baseY: number;
}

function brushCoat(...materials: THREE.MeshStandardMaterial[]): void {
  const fibers = createPlushFurTexture(false);
  for (const mat of materials) {
    mat.map = mat.bumpMap = fibers;
    mat.bumpScale = 0.007;
    mat.roughness = 0.87;
    mat.metalness = 0;
  }
}

function cheekFur(head: THREE.Group, saber: boolean): void {
  const locks = new Pieces();
  for (const side of [-1,1]) {
    for (let i=0;i<3;i++) {
      const size = saber ? 1 : 0.74;
      const x = side*(0.37-i*0.017)*size;
      const y = (0.032-i*0.065)*size;
      locks.add(new THREE.ConeGeometry(0.073*size,0.218*size,7),
        i===0 ? (saber ? 0xc28a58 : 0x343b49) : 0xfff6e9, x,y,saber ? 0.26 : 0.19,
        -side*(1.42+i*0.35));
    }
  }
  head.add(locks.mesh("Cheek fur",new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.9})));
}

function makeMat(
  color: number,
  opts: { roughness?: number; metalness?: number; emissive?: number; emissiveIntensity?: number } = {}
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.65,
    metalness: opts.metalness ?? 0.08,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 0
  });
}

function addEyes(
  parent: THREE.Object3D,
  y: number,
  z: number,
  sep: number,
  irisColor: number,
  radius = 0.09
): THREE.Group {
  const eyeGroup = new THREE.Group();
  eyeGroup.position.set(0, y, z);

  const whiteMat = makeMat(0xffffff, { roughness: 0.25 });
  const irisMat = makeMat(irisColor, { emissive: irisColor, emissiveIntensity: 0.25, roughness: 0.2 });
  const pupilMat = makeMat(0x111827, { roughness: 0.15 });

  for (const sx of [-sep, sep]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(radius, 10, 8), whiteMat);
    eye.position.set(sx, 0, 0);
    eyeGroup.add(eye);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.65, 8, 8), irisMat);
    iris.position.set(sx, 0, radius * 0.55);
    eyeGroup.add(iris);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.36, 8, 8), pupilMat);
    pupil.position.set(sx, 0, radius * 0.85);
    eyeGroup.add(pupil);
  }
  parent.add(eyeGroup);
  return eyeGroup;
}

function createNameTag(label: string, accent: string): THREE.Sprite | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "rgba(10, 22, 44, 0.84)";
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(8, 8, 240, 48, 22);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#fff8e1";
  ctx.font = "bold 24px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, 128, 33);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })
  );
  sprite.scale.set(2.1, 0.52, 1);
  return sprite;
}

export function createSculptedCharacter(
  id: SculptedCharacterId,
  glowTex: THREE.Texture | null,
  shadowTex: THREE.Texture | null
): SculptedCharacterRig {
  const group = new THREE.Group();
  let spinPart: THREE.Object3D | undefined;
  let flamePart: THREE.Object3D | undefined;
  let noseGlow: THREE.Sprite | undefined;
  let armPart: THREE.Object3D | undefined;
  let eyeGroup: THREE.Object3D | undefined;
  let deer: SculptedCharacterRig["deer"];
  let tagY = 2.6;
  let tagLabel = "";
  let tagColor = "#ffd76a";
  let shadowR = 0.9;

  switch (id) {
    case "rudolph": {
      tagLabel = "RUDOLPH";
      tagColor = "#ff4b5c";
      tagY = 2.95;
      shadowR = 1.15;
      const fur = makeMat(0x8d5524);
      const belly = makeMat(0xc68642);
      brushCoat(fur,belly);
      const antlerMat = makeMat(0x5c361e);
      const redScarf = makeMat(0xd92638);

      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.43, 0.84, 6, 12), fur);
      body.rotation.x = Math.PI / 2;
      body.position.set(0, 1.15, 0);
      body.castShadow = true;
      group.add(body);

      const markings = new Pieces();
      for (const [lx, lz] of [
        [-0.3, 0.52],
        [0.3, 0.52],
        [-0.3, -0.52],
        [0.3, -0.52]
      ]) {
        const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.65, 4, 8), fur);
        leg.position.set(lx, 0.44, lz);
        leg.castShadow = true;
        group.add(leg);
        markings.oval(0x442b32,lx,0.10,lz+0.03,0.128,0.105,0.16)
          .add(new THREE.CylinderGeometry(0.107,0.11,0.08,10),0xffdfb1,lx,0.212,lz);
      }
      markings.oval(0xf3d0a3,0,1.145,0.766,0.24,0.321,0.108)
        .oval(0xffc338,0,1.534,0.921,0.10,0.092,0.091)
        .oval(0x64372b,0,1.494,1,0.019,0.024,0.01);
      for (const side of [-1,1]) {
        for (let i=0;i<5;i++) {
          const y = 0.12+0.095*(i%2);
          const x = Math.sqrt(0.43**2-y**2);
          markings.oval(0xf9cc95,side*x,1.15+y,-0.35+0.17*i,0.022,0.044,0.049);
        }
      }
      group.add(markings.mesh("Hooves, spots and bell",new THREE.MeshStandardMaterial({vertexColors:true})));

      const neck = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.42, 4, 10), fur);
      neck.position.set(0, 1.72, 0.58);
      neck.rotation.x = 0.25;
      group.add(neck);

      const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.09, 8, 14), redScarf);
      scarf.rotation.x = Math.PI / 2;
      scarf.position.set(0, 1.65, 0.58);
      group.add(scarf);

      const pivot = new THREE.Group();
      pivot.position.set(0,2.08,0.78);
      const features = new THREE.Group();
      features.position.copy(pivot.position).negate();
      pivot.add(features);
      group.add(pivot);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.38, 12, 10), fur);
      head.position.set(0, 2.08, 0.78);
      head.castShadow = true;
      features.add(head);

      const snout = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 8), belly);
      snout.scale.set(0.95, 0.8, 1.25);
      snout.position.set(0, 1.98, 1.12);
      features.add(snout);

      // Famous glowing red nose!
      const nose = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 12, 10),
        makeMat(0xff1f34, { emissive: 0xff1122, emissiveIntensity: 1.8, roughness: 0.15 })
      );
      nose.position.set(0, 2.0, 1.44);
      features.add(nose);

      if (glowTex) {
        const flare = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: glowTex,
            color: 0xff2b3c,
            transparent: true,
            opacity: 0.85,
            blending: THREE.AdditiveBlending,
            depthWrite: false
          })
        );
        flare.scale.set(1.5, 1.5, 1);
        flare.position.set(0, 2.0, 1.5);
        features.add(flare);
        noseGlow = flare;
      }

      eyeGroup = addEyes(features, 2.18, 1.08, 0.16, 0x3b82f6, 0.075);

      // Graceful curved branching antlers built with TubeGeometry
      for (const side of [-1, 1]) {
        const antlerCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(side * 0.16, 2.34, 0.74),
          new THREE.Vector3(side * 0.34, 2.66, 0.7),
          new THREE.Vector3(side * 0.58, 2.94, 0.82)
        ]);
        const main = new THREE.Mesh(new THREE.TubeGeometry(antlerCurve, 10, 0.042, 6, false), antlerMat);
        main.castShadow = true;
        features.add(main);
        const tineCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(side * 0.32, 2.62, 0.72),
          new THREE.Vector3(side * 0.24, 2.86, 0.9)
        ]);
        features.add(new THREE.Mesh(new THREE.TubeGeometry(tineCurve, 6, 0.03, 6, false), antlerMat));
      }

      const soft = new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.88});
      const ears: THREE.Mesh[] = [];
      const fringe = new Pieces();
      for (const side of [-1,1]) {
        const ear = new Pieces().oval(0x9e613c,0,0.13,0,0.105,0.20,0.066)
          .oval(0xffb9a4,0,0.145,0.045,0.066,0.14,0.031).mesh("Deer ear",soft);
        ear.position.set(side*0.30,0.12,-0.035);
        pivot.add(ear);
        ears.push(ear);
        fringe.oval(0xfac99b,side*0.157,0.215,0.275,0.083,0.021,0.026,-side*0.21);
        for (let i=0;i<3;i++) {
          fringe.oval(0xffdfb1,side*(0.25+i*0.03),0.016-(i%2)*0.04,0.29-i*0.032,0.016,0.015,0.016);
        }
      }
      for (let i=-1;i<=1;i++) {
        fringe.oval(0xc88045,0.073*i,0.31,0.175,0.066,0.124,0.074,0.45-i*0.26);
      }
      pivot.add(fringe.mesh("Forelock and freckles",soft));
      const smile = new Pieces();
      for (const side of [-1,1]) {
        smile.add(new THREE.TorusGeometry(0.065,0.014,6,12,Math.PI),0x492a1f,side*0.16,0.085,0.343);
      }
      const pleased = smile.mesh("Happy eyes",soft);
      pivot.add(pleased);
      const tail = new Pieces().oval(0xffedd7,0,0.08,-0.065,0.11,0.19,0.12).mesh("Deer tail",soft);
      tail.position.set(0,1.34,-0.77);
      group.add(tail);
      deer = {head:pivot, ears, tail, smile:pleased};
      break;
    }

    case "hippo": {
      tagLabel = "CHRISTMAS HIPPO";
      tagColor = "#ff6f91";
      tagY = 2.85;
      shadowR = 1.25;
      const skin = makeMat(0x4a2518);
      const suitRed = makeMat(0xd92638);
      const whiteFur = makeMat(0xf8fbff);

      // Jolly plump Santa-suited hippo body
      const belly = new THREE.Mesh(new THREE.SphereGeometry(0.92, 14, 12), suitRed);
      belly.scale.set(1.05, 0.95, 0.95);
      belly.position.set(0, 1.05, 0);
      belly.castShadow = true;
      group.add(belly);

      const trim = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.11, 8, 16), whiteFur);
      trim.rotation.x = Math.PI / 2;
      trim.position.y = 0.56;
      group.add(trim);

      const shirt = new THREE.Mesh(new THREE.SphereGeometry(0.54, 10, 10), whiteFur);
      shirt.position.set(0, 1.05, 0.52);
      group.add(shirt);

      for (const sx of [-0.45, 0.45]) {
        const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.42, 10), skin);
        foot.position.set(sx, 0.22, 0.15);
        group.add(foot);
      }

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 12), skin);
      head.position.set(0, 1.98, 0.22);
      head.castShadow = true;
      group.add(head);

      const snout = new THREE.Mesh(new THREE.SphereGeometry(0.46, 12, 10), skin);
      snout.scale.set(1.15, 0.78, 1.15);
      snout.position.set(0, 1.85, 0.72);
      group.add(snout);

      // Cute wide smile + twin white teeth
      for (const tx of [-0.18, 0.18]) {
        const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, 0.1), whiteFur);
        tooth.position.set(tx, 1.62, 1.08);
        group.add(tooth);
      }
      eyeGroup = addEyes(group, 2.24, 0.64, 0.22, 0xffd76a, 0.085);

      // Little ears
      for (const ex of [-0.44, 0.44]) {
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), skin);
        ear.position.set(ex, 2.42, 0.12);
        group.add(ear);
      }

      // Lollipop held in paw!
      const lolliArm = new THREE.Group();
      lolliArm.position.set(0.88, 1.25, 0.4);
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.75, 6), whiteFur);
      stick.position.y = 0.35;
      lolliArm.add(stick);
      const candy = new THREE.Mesh(
        new THREE.CylinderGeometry(0.26, 0.26, 0.1, 14),
        makeMat(0xff3355, { emissive: 0x8a0f24, emissiveIntensity: 0.4 })
      );
      candy.rotation.x = Math.PI / 2;
      candy.position.y = 0.76;
      lolliArm.add(candy);
      group.add(lolliArm);
      armPart = lolliArm;
      break;
    }

    case "tom": {
      tagLabel = "TOM";
      tagColor = "#60a5fa";
      tagY = 2.65;
      const fur = makeMat(0x6b7f9e);
      const white = makeMat(0xf0f6ff);
      const bowRed = makeMat(0xe03131);

      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.34, 0.62, 6, 12), fur);
      body.position.y = 0.92;
      body.castShadow = true;
      group.add(body);

      const tummy = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), white);
      tummy.scale.set(0.85, 1.25, 0.65);
      tummy.position.set(0, 0.92, 0.24);
      group.add(tummy);

      for (const lx of [-0.18, 0.18]) {
        const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.28, 4, 8), fur);
        leg.position.set(lx, 0.26, 0);
        group.add(leg);
      }

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 12), fur);
      head.position.y = 1.72;
      head.castShadow = true;
      group.add(head);

      const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), white);
      muzzle.scale.set(1.2, 0.85, 0.85);
      muzzle.position.set(0, 1.62, 0.32);
      group.add(muzzle);

      for (const ex of [-0.26, 0.26]) {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.42, 6), fur);
        ear.position.set(ex, 2.15, 0);
        ear.rotation.z = ex > 0 ? -0.25 : 0.25;
        group.add(ear);
      }

      const bow = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, 0.12), bowRed);
      bow.position.set(0, 1.38, 0.34);
      group.add(bow);

      const tomTailCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.62, -0.28),
        new THREE.Vector3(0.08, 0.74, -0.64),
        new THREE.Vector3(-0.06, 1.18, -0.78),
        new THREE.Vector3(0.14, 1.48, -0.62)
      ]);
      const tail = new THREE.Mesh(new THREE.TubeGeometry(tomTailCurve, 14, 0.055, 8, false), fur);
      group.add(tail);

      eyeGroup = addEyes(group, 1.8, 0.35, 0.15, 0xfacc15, 0.085);
      break;
    }

    case "jerry": {
      tagLabel = "JERRY";
      tagColor = "#ffa63d";
      tagY = 2.05;
      shadowR = 0.65;
      const fur = makeMat(0xb56935);
      const belly = makeMat(0xf5d6b3);
      const pink = makeMat(0xf4a9a8);
      const cheeseMat = makeMat(0xffd43b, { emissive: 0xa87600, emissiveIntensity: 0.35 });

      const body = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 10), fur);
      body.scale.set(0.95, 1.2, 0.9);
      body.position.y = 0.56;
      body.castShadow = true;
      group.add(body);

      const tummy = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), belly);
      tummy.position.set(0, 0.56, 0.2);
      group.add(tummy);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), fur);
      head.position.y = 1.12;
      head.castShadow = true;
      group.add(head);

      // Iconic oversized round mouse ears!
      for (const ex of [-0.34, 0.34]) {
        const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.07, 14), fur);
        ear.rotation.x = Math.PI / 2;
        ear.position.set(ex, 1.44, -0.02);
        group.add(ear);
        const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.08, 12), pink);
        inner.rotation.x = Math.PI / 2;
        inner.position.set(ex, 1.44, 0.01);
        group.add(inner);
      }

      // Golden cheese wedge in Jerry's paws
      const cheese = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.42, 3), cheeseMat);
      cheese.rotation.z = Math.PI / 2;
      cheese.position.set(0.24, 0.68, 0.34);
      group.add(cheese);
      armPart = cheese;

      eyeGroup = addEyes(group, 1.18, 0.27, 0.11, 0x3b2416, 0.065);
      break;
    }

    case "charmander": {
      tagLabel = "CHARMANDER";
      tagColor = "#ff7b29";
      tagY = 2.45;
      const orange = makeMat(0xff7722);
      const cream = makeMat(0xffe599);

      const body = new THREE.Mesh(new THREE.SphereGeometry(0.48, 14, 12), orange);
      body.scale.set(0.95, 1.25, 0.95);
      body.position.y = 0.86;
      body.castShadow = true;
      group.add(body);

      const belly = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), cream);
      belly.scale.set(0.85, 1.1, 0.6);
      belly.position.set(0, 0.82, 0.28);
      group.add(belly);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 12), orange);
      head.position.set(0, 1.62, 0.1);
      head.castShadow = true;
      group.add(head);

      const snout = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), orange);
      snout.scale.set(1.1, 0.78, 1.2);
      snout.position.set(0, 1.54, 0.42);
      group.add(snout);

      for (const lx of [-0.24, 0.24]) {
        const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.24, 4, 8), orange);
        leg.position.set(lx, 0.24, 0.05);
        group.add(leg);
      }

      // Smooth sweeping curved orange tail + flickering glowing 3D flame!
      const charTailCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.56, -0.34),
        new THREE.Vector3(0.18, 0.58, -0.72),
        new THREE.Vector3(0.42, 0.78, -0.92),
        new THREE.Vector3(0.46, 0.98, -0.92)
      ]);
      const tail = new THREE.Mesh(new THREE.TubeGeometry(charTailCurve, 12, 0.11, 8, false), orange);
      tail.castShadow = true;
      group.add(tail);

      const flameGroup = new THREE.Group();
      flameGroup.position.set(0.46, 0.96, -0.92);
      const outerFlame = new THREE.Mesh(
        new THREE.ConeGeometry(0.22, 0.58, 8),
        makeMat(0xff3b1f, { emissive: 0xff3b1f, emissiveIntensity: 1.8 })
      );
      const innerFlame = new THREE.Mesh(
        new THREE.ConeGeometry(0.12, 0.36, 8),
        makeMat(0xffea56, { emissive: 0xffea56, emissiveIntensity: 2.0 })
      );
      innerFlame.position.y = -0.05;
      flameGroup.add(outerFlame, innerFlame);
      if (glowTex) {
        const glow = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: glowTex,
            color: 0xff8c2b,
            transparent: true,
            opacity: 0.85,
            blending: THREE.AdditiveBlending,
            depthWrite: false
          })
        );
        glow.scale.set(1.7, 1.7, 1);
        flameGroup.add(glow);
      }
      group.add(flameGroup);
      flamePart = flameGroup;

      eyeGroup = addEyes(group, 1.68, 0.42, 0.15, 0x38bdf8, 0.085);
      break;
    }

    case "jigglypuff": {
      tagLabel = "JIGGLYPUFF";
      tagColor = "#ff9ed2";
      tagY = 2.45;
      const pink = makeMat(0xffb3d9, { roughness: 0.45 });
      const darkEar = makeMat(0x4a1d36);

      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.68, 16, 14), pink);
      puff.position.y = 1.05;
      puff.castShadow = true;
      group.add(puff);

      // Cute forehead curl
      const curl = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.075, 8, 12, Math.PI * 1.4), pink);
      curl.position.set(0, 1.62, 0.46);
      group.add(curl);

      for (const ex of [-0.42, 0.42]) {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.48, 6), pink);
        ear.position.set(ex, 1.68, 0);
        ear.rotation.z = ex > 0 ? -0.45 : 0.45;
        group.add(ear);
        const inner = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.28, 6), darkEar);
        inner.position.set(ex * 0.96, 1.66, 0.08);
        inner.rotation.z = ex > 0 ? -0.45 : 0.45;
        group.add(inner);
      }

      // Signature marker microphone!
      const micGroup = new THREE.Group();
      micGroup.position.set(0.68, 1.05, 0.34);
      const micBody = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.42, 8), makeMat(0x2b8a3e));
      const micTip = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), makeMat(0x1f2937));
      micTip.position.y = 0.24;
      micGroup.add(micBody, micTip);
      group.add(micGroup);
      armPart = micGroup;

      eyeGroup = addEyes(group, 1.15, 0.62, 0.24, 0x2dd4bf, 0.14);
      break;
    }

    case "mewtwo": {
      tagLabel = "MEWTWO";
      tagColor = "#c49bff";
      tagY = 3.25;
      shadowR = 1.1;
      const pale = makeMat(0xe2daf0, { roughness: 0.38 });
      const purple = makeMat(0x8a5cf5, { emissive: 0x4c1d95, emissiveIntensity: 0.55, roughness: 0.25 });

      const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.26, 0.64, 6, 12), pale);
      torso.position.y = 1.48;
      torso.castShadow = true;
      group.add(torso);

      const hips = new THREE.Mesh(new THREE.SphereGeometry(0.44, 12, 10), purple);
      hips.position.y = 0.95;
      group.add(hips);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 12), pale);
      head.scale.set(0.95, 1.12, 1.05);
      head.position.y = 2.22;
      head.castShadow = true;
      group.add(head);

      // Twin psychic horn crests
      for (const hx of [-0.18, 0.18]) {
        const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.36, 8), pale);
        horn.position.set(hx, 2.6, -0.05);
        horn.rotation.z = hx > 0 ? -0.2 : 0.2;
        group.add(horn);
      }

      // Sweeping organic purple psychic tail via TubeGeometry
      const mewTailCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.88, -0.3),
        new THREE.Vector3(0.25, 0.62, -0.82),
        new THREE.Vector3(0.45, 1.15, -1.12),
        new THREE.Vector3(0.15, 1.72, -0.88)
      ]);
      const tail = new THREE.Mesh(new THREE.TubeGeometry(mewTailCurve, 16, 0.11, 8, false), purple);
      group.add(tail);

      // Orbiting psychic energy rings!
      const ringGroup = new THREE.Group();
      ringGroup.position.y = 1.55;
      const ringMat = makeMat(0xc49bff, { emissive: 0x9b5de5, emissiveIntensity: 1.5 });
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.055, 8, 24), ringMat);
      r1.rotation.x = Math.PI / 2.4;
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.045, 8, 24), ringMat);
      r2.rotation.y = Math.PI / 3;
      ringGroup.add(r1, r2);
      group.add(ringGroup);
      spinPart = ringGroup;

      if (glowTex) {
        const aura = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: glowTex,
            color: 0xa855f7,
            transparent: true,
            opacity: 0.55,
            blending: THREE.AdditiveBlending,
            depthWrite: false
          })
        );
        aura.scale.set(3.2, 3.2, 1);
        aura.position.y = 1.65;
        group.add(aura);
      }

      eyeGroup = addEyes(group, 2.26, 0.33, 0.14, 0xa855f7, 0.08);
      break;
    }

    case "pikachu": {
      tagLabel = "PIKACHU";
      tagColor = "#facc15";
      tagY = 2.45;
      shadowR = 0.78;
      const yellow = makeMat(0xfacc15, { emissive: 0x854d0e, emissiveIntensity: 0.16, roughness: 0.45 });
      const cheekRed = makeMat(0xff2b45, { emissive: 0xff1133, emissiveIntensity: 0.85, roughness: 0.25 });
      const earTip = makeMat(0x111827, { roughness: 0.5 });
      const hatRed = makeMat(0xd92638);
      const white = makeMat(0xf8fbff);

      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.4, 0.44, 6, 12), yellow);
      body.position.y = 0.74;
      body.castShadow = true;
      group.add(body);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.4, 14, 12), yellow);
      head.position.set(0, 1.38, 0.04);
      head.castShadow = true;
      group.add(head);

      // Glowing rosy electric cheeks!
      for (const cx of [-0.24, 0.24]) {
        const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), cheekRed);
        cheek.position.set(cx, 1.32, 0.36);
        group.add(cheek);
      }

      // Iconic long black-tipped pointed ears
      for (const side of [-1, 1]) {
        const earGroup = new THREE.Group();
        earGroup.position.set(side * 0.22, 1.72, 0);
        earGroup.rotation.z = -side * 0.48;
        const earBase = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.52, 8), yellow);
        earBase.position.y = 0.22;
        const tip = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.2, 8), earTip);
        tip.position.y = 0.44;
        earGroup.add(earBase, tip);
        group.add(earGroup);
      }

      // Tiny festive Santa Hat perched between Pikachu's ears!
      const brim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.065, 6, 14), white);
      brim.rotation.x = Math.PI / 2;
      brim.position.set(0, 1.74, 0.02);
      const hat = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.46, 10), hatRed);
      hat.position.set(0.05, 1.98, -0.02);
      hat.rotation.z = -0.22;
      const pom = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), white);
      pom.position.set(0.14, 2.2, -0.04);
      group.add(brim, hat, pom);

      // Zig-zag lightning bolt tail via TubeGeometry!
      const boltCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.56, -0.34),
        new THREE.Vector3(0.18, 0.78, -0.58),
        new THREE.Vector3(-0.08, 1.02, -0.78),
        new THREE.Vector3(0.26, 1.38, -1.04)
      ]);
      const tail = new THREE.Mesh(new THREE.TubeGeometry(boltCurve, 10, 0.07, 6, false), yellow);
      tail.castShadow = true;
      group.add(tail);

      // Happy waving paw
      const paw = new THREE.Group();
      paw.position.set(0.4, 0.92, 0.16);
      const pawMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.22, 4, 8), yellow);
      pawMesh.position.y = 0.1;
      paw.add(pawMesh);
      group.add(paw);
      armPart = paw;

      if (glowTex) {
        const spark = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: glowTex,
            color: 0xffe066,
            transparent: true,
            opacity: 0.45,
            blending: THREE.AdditiveBlending,
            depthWrite: false
          })
        );
        spark.scale.set(2.2, 2.2, 1);
        spark.position.set(0, 1.2, 0.1);
        group.add(spark);
        noseGlow = spark;
      }

      eyeGroup = addEyes(group, 1.46, 0.36, 0.15, 0x1e293b, 0.075);
      break;
    }

    case "eevee": {
      tagLabel = "EEVEE";
      tagColor = "#fbbf24";
      tagY = 2.25;
      shadowR = 0.85;
      const fur = makeMat(0xa46b3e, { roughness: 0.78 });
      const cream = makeMat(0xfef3c7, { roughness: 0.82 });
      const earDark = makeMat(0x4b2e19, { roughness: 0.8 });

      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.48, 6, 12), fur);
      body.rotation.x = Math.PI / 2;
      body.position.set(0, 0.56, 0);
      body.castShadow = true;
      group.add(body);

      for (const [lx, lz] of [
        [-0.2, 0.28],
        [0.2, 0.28],
        [-0.2, -0.28],
        [0.2, -0.28]
      ]) {
        const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.24, 4, 8), fur);
        leg.position.set(lx, 0.24, lz);
        group.add(leg);
      }

      // Signature fluffy cream Eevee mane ruff!
      const ruff = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.14, 8, 14), cream);
      ruff.position.set(0, 0.78, 0.34);
      group.add(ruff);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 12), fur);
      head.position.set(0, 1.0, 0.48);
      head.castShadow = true;
      group.add(head);

      // Big expressive upright fox ears
      for (const side of [-1, 1]) {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.52, 6), fur);
        ear.position.set(side * 0.26, 1.44, 0.42);
        ear.rotation.z = -side * 0.42;
        const inner = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.34, 6), earDark);
        inner.position.set(side * 0.26, 1.42, 0.48);
        inner.rotation.z = -side * 0.42;
        group.add(ear, inner);
      }

      // Sweeping fluffy cream-tipped fox tail via TubeGeometry
      const eeveeTailCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.62, -0.42),
        new THREE.Vector3(0, 0.86, -0.78),
        new THREE.Vector3(0, 1.24, -0.92)
      ]);
      const tailMain = new THREE.Mesh(new THREE.TubeGeometry(eeveeTailCurve, 10, 0.13, 8, false), fur);
      const tailTip = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), cream);
      tailTip.position.set(0, 1.26, -0.92);
      group.add(tailMain, tailTip);

      // Cute rolling snowball in front of Eevee's paws!
      const rollBall = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 12, 10),
        makeMat(0xf4f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.25, roughness: 0.72 })
      );
      rollBall.position.set(0, 0.34, 1.05);
      rollBall.castShadow = true;
      group.add(rollBall);
      spinPart = rollBall;

      eyeGroup = addEyes(group, 1.06, 0.76, 0.13, 0x7c2d12, 0.07);
      break;
    }

    case "snow_golem": {
      tagLabel = "SNOW-GOLEM";
      tagColor = "#62e2ff";
      tagY = 3.2;
      shadowR = 1.25;
      const snow = makeMat(0xedf7ff, { roughness: 0.78 });
      const goldKey = makeMat(0xffd43b, { metalness: 0.6, roughness: 0.25, emissive: 0x8a5b00, emissiveIntensity: 0.4 });
      const carrot = makeMat(0xff7b29);

      const base = new THREE.Mesh(new THREE.SphereGeometry(0.88, 14, 12), snow);
      base.position.y = 0.82;
      base.castShadow = true;
      group.add(base);

      const mid = new THREE.Mesh(new THREE.SphereGeometry(0.64, 14, 12), snow);
      mid.position.y = 1.85;
      mid.castShadow = true;
      group.add(mid);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.46, 14, 12), snow);
      head.position.y = 2.66;
      head.castShadow = true;
      group.add(head);

      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.48, 8), carrot);
      nose.rotation.x = Math.PI / 2;
      nose.position.set(0, 2.64, 0.54);
      group.add(nose);

      // Spinning golden wind-up key on top!
      const keyGroup = new THREE.Group();
      keyGroup.position.set(0, 3.28, 0);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.45, 8), goldKey);
      const loopL = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.06, 8, 14), goldKey);
      loopL.position.set(-0.22, 0.22, 0);
      const loopR = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.06, 8, 14), goldKey);
      loopR.position.set(0.22, 0.22, 0);
      keyGroup.add(stem, loopL, loopR);
      group.add(keyGroup);
      spinPart = keyGroup;

      eyeGroup = addEyes(group, 2.74, 0.41, 0.16, 0x38bdf8, 0.085);
      break;
    }

    case "santa": {
      tagLabel = "SANTA CLAUS";
      tagColor = "#ff6f91";
      tagY = 3.1;
      shadowR = 1.15;
      const red = makeMat(0xd92032);
      const white = makeMat(0xf8fbff);
      const beltMat = makeMat(0x1f2937);
      const gold = makeMat(0xffd76a, { metalness: 0.6, roughness: 0.25 });
      const santaFaceTex = createSmilingFaceTexture("#ffd5b8", "#ff8fa3", "#f8fbff");
      const skin = new THREE.MeshStandardMaterial({
        color: santaFaceTex ? 0xffffff : 0xffd5b8,
        map: santaFaceTex,
        roughness: 0.62
      });

      const belly = new THREE.Mesh(new THREE.SphereGeometry(0.84, 14, 12), red);
      belly.scale.set(1.05, 1.12, 1.0);
      belly.position.y = 1.05;
      belly.castShadow = true;
      group.add(belly);

      const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.87, 0.87, 0.2, 16), beltMat);
      belt.position.y = 0.95;
      group.add(belt);

      const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, 0.14), gold);
      buckle.position.set(0, 0.95, 0.84);
      group.add(buckle);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), skin);
      head.position.y = 2.02;
      head.rotation.y = -Math.PI / 2;
      head.castShadow = true;
      group.add(head);

      // Fluffy white Santa beard
      const beard = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.72, 12), white);
      beard.rotation.x = Math.PI;
      beard.position.set(0, 1.66, 0.26);
      group.add(beard);

      // Santa hat
      const brim = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.11, 8, 16), white);
      brim.rotation.x = Math.PI / 2;
      brim.position.y = 2.3;
      group.add(brim);

      const hat = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.76, 12), red);
      hat.position.set(0.06, 2.66, -0.05);
      hat.rotation.z = -0.18;
      group.add(hat);

      const pom = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), white);
      pom.position.set(0.22, 3.04, -0.08);
      group.add(pom);

      // Waving right arm
      const arm = new THREE.Group();
      arm.position.set(0.84, 1.48, 0.1);
      const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.45, 4, 8), red);
      sleeve.position.y = 0.24;
      const mitten = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), white);
      mitten.position.y = 0.58;
      arm.add(sleeve, mitten);
      group.add(arm);
      armPart = arm;

      eyeGroup = addEyes(group, 2.08, 0.37, 0.15, 0x3b82f6, 0.075);
      break;
    }

    case "grinch": {
      tagLabel = "THE GRINCH";
      tagColor = "#6ce86a";
      tagY = 3.65;
      shadowR = 1.25;
      const green = makeMat(0x52c44d, { emissive: 0x164a16, emissiveIntensity: 0.25 });
      const red = makeMat(0xd92032);
      const white = makeMat(0xf8fbff);

      const tummy = new THREE.Mesh(new THREE.SphereGeometry(0.82, 14, 12), green);
      tummy.scale.set(0.95, 1.15, 0.9);
      tummy.position.y = 1.05;
      tummy.castShadow = true;
      group.add(tummy);

      const chest = new THREE.Mesh(new THREE.CapsuleGeometry(0.44, 0.52, 6, 12), green);
      chest.position.y = 1.85;
      group.add(chest);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.46, 14, 12), green);
      head.scale.set(0.95, 1.18, 0.95);
      head.position.y = 2.55;
      head.castShadow = true;
      group.add(head);

      // Tiny Santa hat perched jauntily on Grinch's head
      const brim = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.08, 8, 14), white);
      brim.rotation.x = Math.PI / 2;
      brim.position.set(0, 3.04, 0);
      group.add(brim);

      const hat = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.65, 10), red);
      hat.position.set(0.08, 3.36, 0);
      hat.rotation.z = -0.22;
      group.add(hat);

      const pom = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), white);
      pom.position.set(0.22, 3.68, 0);
      group.add(pom);

      // Mischievous yellow eyes + slanted dark brows
      eyeGroup = addEyes(group, 2.64, 0.41, 0.16, 0xffe033, 0.095);
      const browMat = makeMat(0x163d17);
      for (const sx of [-0.18, 0.18]) {
        const brow = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.08), browMat);
        brow.position.set(sx, 2.8, 0.44);
        brow.rotation.z = sx > 0 ? 0.35 : -0.35;
        group.add(brow);
      }

      // Expressive waving green arms
      const arm = new THREE.Group();
      arm.position.set(0.68, 1.98, 0.12);
      const limb = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.65, 4, 8), green);
      limb.position.y = 0.25;
      arm.add(limb);
      group.add(arm);
      armPart = arm;
      break;
    }
  }

  const tag = createNameTag(tagLabel, tagColor);
  if (tag) {
    tag.position.set(0, tagY, 0);
    group.add(tag);
  }

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(shadowR * 2, shadowR * 2),
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.05;

  return {
    id,
    group,
    shadow,
    spinPart,
    flamePart,
    noseGlow,
    deer,
    armPart,
    eyeGroup,
    baseY: id === "grinch" ? 2.8 : 0
  };
}

export interface Saber3DRig {
  group: THREE.Group;
  bodyGroup: THREE.Group;
  headGroup: THREE.Group;
  jawGroup: THREE.Group;
  brows: THREE.Mesh[];
  whiskers: THREE.Mesh[];
  earGroups: THREE.Group[];
  tail: THREE.Object3D;
  paws: THREE.Object3D[];
  eyeGroup: THREE.Object3D;
  happyEyesGroup: THREE.Group;
  costumeSantaHat: THREE.Group;
  costumeAntlers: THREE.Group;
  costumeCape: THREE.Group;
  photoMedallion: THREE.Mesh;
  roarGlow: THREE.Sprite | null;
  saddleGroup: THREE.Group;
}

export function createSculptedSaber(
  glowTex: THREE.Texture | null,
  shadowTex: THREE.Texture | null,
  photoTex: THREE.Texture | null = null
): Saber3DRig {
  const group = new THREE.Group();
  const bodyGroup = new THREE.Group();
  group.add(bodyGroup);

  const furTex = createPlushFurTexture();
  const fur = new THREE.MeshStandardMaterial({
    color: furTex ? 0xffffff : 0x9c6e44,
    map: furTex,
    bumpMap: furTex,
    bumpScale: 0.004,
    roughness: 0.84
  });
  const spotMat = makeMat(0x4b2e19, { roughness: 0.82 });
  const cream = makeMat(0xf5efe6, { roughness: 0.85 });
  const pinkNose = makeMat(0xf497a9, { roughness: 0.4 });
  const fangMat = makeMat(0xfffef8, { roughness: 0.3 });
  const goldMat = makeMat(0xffd76a, {
    roughness: 0.28,
    metalness: 0.65,
    emissive: 0xffb703,
    emissiveIntensity: 0.22
  });
  const redVelvet = makeMat(0xd92638, { roughness: 0.55 });
  const whiskerMat = makeMat(0xfff9ee, { roughness: 0.5 });

  // Plush spotted cat torso with rounded CapsuleGeometry silhouette + cozy cream belly
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.38, 0.58, 8, 14), fur);
  body.rotation.x = Math.PI / 2;
  body.position.set(0, 0.62, 0);
  body.castShadow = true;
  bodyGroup.add(body);

  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), cream);
  belly.scale.set(0.95, 0.72, 1.38);
  belly.position.set(0, 0.5, 0.02);
  bodyGroup.add(belly);

  // Cute plush spots along back & sides
  for (const [sx, sy, sz] of [
    [-0.32, 0.74, -0.1],
    [0.32, 0.72, 0.08],
    [-0.28, 0.7, 0.25],
    [0.26, 0.76, -0.22],
    [0, 0.94, -0.05]
  ]) {
    const spot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), spotMat);
    spot.scale.set(1, 0.6, 1.2);
    spot.position.set(sx, sy, sz);
    bodyGroup.add(spot);
  }

  // Fluffy white mane ruff around neck (signature look of John & Luke's real plushie!)
  const ruff = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.12, 8, 14), cream);
  ruff.position.set(0, 0.84, 0.46);
  bodyGroup.add(ruff);

  // Festive Red & Gold Collar + Real Plush Photo Medallion!
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.045, 8, 16), redVelvet);
  collar.position.set(0, 0.84, 0.47);
  bodyGroup.add(collar);

  const medallionRing = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.022, 8, 16), goldMat);
  medallionRing.position.set(0, 0.56, 0.62);
  bodyGroup.add(medallionRing);

  const medallionMat = photoTex
    ? new THREE.MeshStandardMaterial({
        map: photoTex,
        roughness: 0.3,
        metalness: 0.15,
        emissive: 0xffe49e,
        emissiveIntensity: 0.16
      })
    : goldMat;
  const photoMedallion = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.028, 18), medallionMat);
  photoMedallion.rotation.x = Math.PI / 2;
  photoMedallion.position.set(0, 0.56, 0.62);
  bodyGroup.add(photoMedallion);

  // Festive Christmas Hero Cape Costume (toggled on "hero_cape")
  const costumeCape = new THREE.Group();
  const capeMesh = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.05, 0.84), redVelvet);
  capeMesh.position.set(0, 0.95, -0.04);
  capeMesh.rotation.x = -0.14;
  const capeTrim = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.055, 0.11), goldMat);
  capeTrim.position.set(0, 0.89, -0.44);
  const capeClasp = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), goldMat);
  capeClasp.position.set(0, 0.99, 0.36);
  costumeCape.add(capeMesh, capeTrim, capeClasp);
  costumeCape.visible = false;
  bodyGroup.add(costumeCape);

  // Cozy Festive Velvet Saddle (visible only during Giant Magic Saber Ride mode!)
  const saddleGroup = new THREE.Group();
  const saddleBase = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.12, 0.62), redVelvet);
  saddleBase.position.set(0, 1.0, -0.04);
  const saddleTrim = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.06, 0.68), goldMat);
  saddleTrim.position.set(0, 0.97, -0.04);
  const saddlePommel = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), goldMat);
  saddlePommel.position.set(0, 1.12, 0.22);
  saddleGroup.add(saddleBase, saddleTrim, saddlePommel);
  saddleGroup.visible = false;
  bodyGroup.add(saddleGroup);

  // Articulated Head Group pivoted at neck so Saber can turn, tilt & nod expressively!
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.88, 0.48);
  bodyGroup.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 14), fur);
  head.position.set(0, 0.08, 0.2);
  head.castShadow = true;
  headGroup.add(head);

  cheekFur(headGroup,true);
  // Fluffy plush cheek tufts
  for (const cx of [-0.28, 0.28]) {
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), cream);
    cheek.scale.set(1.15, 0.78, 0.85);
    cheek.position.set(cx, -0.02, 0.24);
    headGroup.add(cheek);
  }

  // Cream muzzle + cute pink plush nose
  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.21, 12, 10), cream);
  muzzle.scale.set(1.18, 0.82, 1.0);
  muzzle.position.set(0, -0.02, 0.48);
  headGroup.add(muzzle);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.088, 10, 8), pinkNose);
  nose.scale.set(1.22, 0.85, 0.85);
  nose.position.set(0, 0.04, 0.66);
  headGroup.add(nose);

  // Iconic twin white plush saber-tooth fangs!
  for (const fx of [-0.11, 0.11]) {
    const fang = new THREE.Mesh(new THREE.ConeGeometry(0.056, 0.31, 8), fangMat);
    fang.rotation.x = Math.PI + 0.14;
    fang.position.set(fx, -0.18, 0.56);
    headGroup.add(fang);
  }

  // Articulated lower jaw (opens wide with cute pink tongue during Roar!)
  const jawGroup = new THREE.Group();
  jawGroup.position.set(0, -0.1, 0.42);
  const chin = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), cream);
  chin.scale.set(1.1, 0.65, 1.0);
  chin.position.set(0, -0.04, 0.08);
  const tongue = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), pinkNose);
  tongue.scale.set(1.0, 0.35, 1.25);
  tongue.position.set(0, 0.01, 0.12);
  jawGroup.add(chin, tongue);
  headGroup.add(jawGroup);

  const whiskers: THREE.Mesh[] = [];
  // Cute plush whiskers (3 on each cheek!)
  for (const side of [-1, 1]) {
    for (let w = -1; w <= 1; w += 1) {
      const whisker = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.005, 0.26, 5), whiskerMat);
      whisker.rotation.z = Math.PI / 2 + side * (0.14 + w * 0.15);
      whisker.rotation.y = side * -0.22;
      whisker.position.set(side * 0.28, -0.02 + w * 0.045, 0.52);
      whiskers.push(whisker);
      headGroup.add(whisker);
    }
  }

  const brows: THREE.Mesh[] = [];
  // Expressive plush eyebrows
  for (const side of [-1, 1]) {
    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.11, 4, 6), spotMat);
    brow.rotation.z = Math.PI / 2 - side * 0.18;
    brow.position.set(side * 0.15, 0.25, 0.48);
    brows.push(brow);
    headGroup.add(brow);
  }

  // Articulated round plush ears with cute pink inner pads
  const earGroups: THREE.Group[] = [];
  for (const ex of [-0.24, 0.24]) {
    const earG = new THREE.Group();
    earG.position.set(ex, 0.34, 0.14);
    const earOuter = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), spotMat);
    earOuter.scale.set(1.0, 1.18, 0.62);
    const earInner = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), pinkNose);
    earInner.scale.set(0.9, 1.0, 0.35);
    earInner.position.set(0, -0.01, 0.06);
    earG.add(earOuter, earInner);
    headGroup.add(earG);
    earGroups.push(earG);
  }

  // Glossy amber eyes + Happy smiling ^ ^ eyes toggle!
  const saberEyes = addEyes(headGroup, 0.12, 0.49, 0.15, 0xb45309, 0.088);

  const happyEyesGroup = new THREE.Group();
  happyEyesGroup.position.set(0, 0.12, 0.52);
  const smileMat = makeMat(0x2a180d, { roughness: 0.4 });
  for (const side of [-1, 1]) {
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.019, 6, 12, Math.PI), smileMat);
    arc.position.set(side * 0.15, -0.02, 0);
    happyEyesGroup.add(arc);
  }
  happyEyesGroup.visible = false;
  headGroup.add(happyEyesGroup);

  // Costume 1: Saber's Plush Santa Hat
  const costumeSantaHat = new THREE.Group();
  costumeSantaHat.position.set(0, 0.38, 0.18);
  const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.065, 8, 16), cream);
  hatBrim.rotation.x = Math.PI / 2;
  const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.46, 12), redVelvet);
  hatCone.position.set(0, 0.22, -0.02);
  hatCone.rotation.x = -0.22;
  const hatPom = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), cream);
  hatPom.position.set(0, 0.44, -0.12);
  costumeSantaHat.add(hatBrim, hatCone, hatPom);
  costumeSantaHat.visible = false;
  headGroup.add(costumeSantaHat);

  // Costume 2: Saber's Festive Reindeer Antlers + Glowing Star Headband
  const costumeAntlers = new THREE.Group();
  costumeAntlers.position.set(0, 0.36, 0.16);
  const antlerMat = makeMat(0x8d5524, { roughness: 0.65 });
  const antlerBand = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.032, 6, 16, Math.PI), redVelvet);
  antlerBand.rotation.z = 0;
  costumeAntlers.add(antlerBand);
  for (const side of [-1, 1]) {
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.036, 0.42, 6), antlerMat);
    stem.position.set(side * 0.18, 0.24, 0);
    stem.rotation.z = -side * 0.34;
    const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.026, 0.22, 6), antlerMat);
    fork.position.set(side * 0.28, 0.32, 0.04);
    fork.rotation.z = -side * 0.85;
    const bellOrn = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), goldMat);
    bellOrn.position.set(side * 0.25, 0.42, 0);
    costumeAntlers.add(stem, fork, bellOrn);
  }
  costumeAntlers.visible = false;
  headGroup.add(costumeAntlers);

  // Golden Roar Sparkle Sprite near mouth
  let roarGlow: THREE.Sprite | null = null;
  if (glowTex) {
    roarGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        color: 0xffe07d,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    roarGlow.scale.set(1.4, 1.4, 1);
    roarGlow.position.set(0, -0.06, 0.78);
    headGroup.add(roarGlow);
  }

  // 4 animated plush paws with white socks + cute pink toe-bean paw pads!
  const paws: THREE.Object3D[] = [];
  for (const [px, pz] of [
    [-0.24, 0.38],
    [0.24, 0.38],
    [-0.24, -0.36],
    [0.24, -0.36]
  ]) {
    const pawGroup = new THREE.Group();
    pawGroup.position.set(px, 0.44, pz);
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.18, 4, 8), fur);
    leg.position.y = -0.15;
    leg.castShadow = true;
    const sock = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), cream);
    sock.scale.set(1, 0.72, 1.25);
    sock.position.set(0, -0.34, 0.04);
    const pad = new THREE.Mesh(new THREE.SphereGeometry(0.062, 6, 6), pinkNose);
    pad.scale.set(1.0, 0.35, 1.15);
    pad.position.set(0, -0.4, 0.07);
    pawGroup.add(leg, sock, pad);
    bodyGroup.add(pawGroup);
    paws.push(pawGroup);
  }

  // Graceful curved wagging plush tail via TubeGeometry
  const tail = new THREE.Group();
  tail.position.set(0, 0.72, -0.58);
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0.14, -0.24),
    new THREE.Vector3(0, 0.38, -0.38),
    new THREE.Vector3(0, 0.56, -0.28)
  ]);
  const tailMesh = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 12, 0.068, 8, false), fur);
  tailMesh.castShadow = true;
  const tailTip = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), spotMat);
  tailTip.position.set(0, 0.56, -0.28);
  tail.add(tailMesh, tailTip);
  bodyGroup.add(tail);

  if (glowTex) {
    const aura = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        color: 0xffe07d,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    aura.scale.set(1.9, 1.9, 1);
    aura.position.set(0, 0.75, 0.2);
    bodyGroup.add(aura);
  }

  const tag = createNameTag("SABER", "#ffd76a");
  if (tag) {
    tag.scale.set(1.5, 0.38, 1);
    tag.position.set(0, 1.72, 0.4);
    group.add(tag);
  }

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 1.5),
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.68,
      depthWrite: false
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.04;
  group.add(shadow);

  return {
    group,
    bodyGroup,
    headGroup,
    jawGroup,
    brows,
    whiskers,
    earGroups,
    tail,
    paws,
    eyeGroup: saberEyes,
    happyEyesGroup,
    costumeSantaHat,
    costumeAntlers,
    costumeCape,
    photoMedallion,
    roarGlow,
    saddleGroup
  };
}

export interface Puppy3DRig {
  group: THREE.Group;
  bodyGroup: THREE.Group;
  headGroup: THREE.Group;
  earGroups: THREE.Group[];
  tailSegments: THREE.Group[];
  tongue: THREE.Mesh;
  paws: THREE.Object3D[];
  eyeGroup: THREE.Object3D;
  happyEyesGroup: THREE.Group;
  photoMedallion: THREE.Mesh;
}

export function createSculptedPuppy(
  glowTex: THREE.Texture | null,
  shadowTex: THREE.Texture | null,
  photoTex: THREE.Texture | null = null
): Puppy3DRig {
  const group = new THREE.Group();
  const bodyGroup = new THREE.Group();
  group.add(bodyGroup);

  // Faithful 3D-printed articulated flexi tuxedo look from John's after-school Puppy1/Puppy2 photos!
  const blackCoat = makeMat(0x1f242d, { roughness: 0.56, metalness: 0.08 });
  const whiteCoat = makeMat(0xf7f9fc, { roughness: 0.62 });
  brushCoat(blackCoat,whiteCoat);
  const goldMat = makeMat(0xffd76a, {
    roughness: 0.28,
    metalness: 0.65,
    emissive: 0xffb703,
    emissiveIntensity: 0.22
  });
  const collarBlue = makeMat(0x2563eb, { roughness: 0.45 });
  const noseMat = makeMat(0x111827, { roughness: 0.25 });

  // 2-segment articulated flexi torso (front chest + rounded white belly + black hip block)
  const frontTorso = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 12), blackCoat);
  frontTorso.scale.set(1.06, 0.92, 1.15);
  frontTorso.position.set(0, 0.46, 0.14);
  frontTorso.castShadow = true;
  bodyGroup.add(frontTorso);

  const hipTorso = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 10), blackCoat);
  hipTorso.scale.set(1.05, 0.9, 1.05);
  hipTorso.position.set(0, 0.45, -0.2);
  hipTorso.castShadow = true;
  bodyGroup.add(hipTorso);

  // Iconic plump white belly & chest (front-and-center when Puppy flips belly-up!)
  const whiteBelly = new THREE.Mesh(new THREE.SphereGeometry(0.26, 14, 10), whiteCoat);
  whiteBelly.scale.set(0.98, 0.68, 1.38);
  whiteBelly.position.set(0, 0.34, 0.02);
  bodyGroup.add(whiteBelly);

  // Festive Blue & Gold Collar + Real-Photo Medallion from John's Puppy!
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.036, 8, 16), collarBlue);
  collar.position.set(0, 0.59, 0.35);
  bodyGroup.add(collar);

  const medRing = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.018, 8, 14), goldMat);
  medRing.position.set(0, 0.39, 0.46);
  bodyGroup.add(medRing);

  const medMat = photoTex
    ? new THREE.MeshStandardMaterial({
        map: photoTex,
        roughness: 0.3,
        metalness: 0.15,
        emissive: 0xbae6fd,
        emissiveIntensity: 0.16
      })
    : goldMat;
  const photoMedallion = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.024, 16), medMat);
  photoMedallion.rotation.x = Math.PI / 2;
  photoMedallion.position.set(0, 0.39, 0.46);
  bodyGroup.add(photoMedallion);

  // Articulated Head Group with black mask, white cheeks/muzzle, white forehead blaze & yellow-green eyes!
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.66, 0.38);
  bodyGroup.add(headGroup);

  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 14), blackCoat);
  cranium.scale.set(1.06, 0.96, 1.0);
  cranium.position.set(0, 0.06, 0.12);
  cranium.castShadow = true;
  headGroup.add(cranium);

  // White lower face / puffy muzzle cheeks + white triangle blaze between the eyes
  const lowerFace = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), whiteCoat);
  lowerFace.scale.set(1.22, 0.72, 0.92);
  lowerFace.position.set(0, -0.04, 0.21);
  headGroup.add(lowerFace);

  const blaze = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.2, 6), whiteCoat);
  blaze.position.set(0, 0.1, 0.35);
  blaze.rotation.x = -0.18;
  headGroup.add(blaze);

  // Tiny black nose + cute happy ":3" upturned smile arcs
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 6), noseMat);
  nose.scale.set(1.25, 0.85, 0.8);
  nose.position.set(0, -0.02, 0.41);
  headGroup.add(nose);

  for (const side of [-1, 1]) {
    const smileArc = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.011, 6, 10, Math.PI), noseMat);
    smileArc.rotation.z = Math.PI;
    smileArc.position.set(side * 0.044, -0.055, 0.39);
    headGroup.add(smileArc);
  }

  cheekFur(headGroup,false);
  const tongue = new Pieces().oval(0xf8768b,0,-0.03,0,0.045,0.059,0.026)
    .oval(0xc84c65,0,-0.021,0.024,0.004,0.023,0.003).mesh("Tongue",
      new THREE.MeshStandardMaterial({vertexColors:true}));
  tongue.position.set(0,-0.082,0.397);
  headGroup.add(tongue);

  // Pointed black ears with crisp white inner ears (matching Puppy1/Puppy2!)
  const earGroups: THREE.Group[] = [];
  for (const side of [-1, 1]) {
    const earG = new THREE.Group();
    earG.position.set(side * 0.18, 0.27, 0.08);
    earG.rotation.z = -side * 0.22;
    const outer = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.26, 8), blackCoat);
    outer.position.y = 0.08;
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.068, 0.17, 6), whiteCoat);
    inner.position.set(0, 0.06, 0.045);
    earG.add(outer, inner);
    headGroup.add(earG);
    earGroups.push(earG);
  }

  // Signature bright yellow-green eyes + happy ^ ^ smile eyes toggle!
  const puppyEyes = addEyes(headGroup, 0.06, 0.33, 0.115, 0xcce022, 0.072);

  const happyEyesGroup = new THREE.Group();
  happyEyesGroup.position.set(0, 0.06, 0.405);
  const eyeShine = makeMat(0xffe6b4);
  for (const side of [-1, 1]) {
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.058, 0.012, 6, 12, Math.PI), eyeShine);
    arc.position.set(side * 0.115, -0.01, 0);
    happyEyesGroup.add(arc);
  }
  happyEyesGroup.visible = false;
  headGroup.add(happyEyesGroup);

  // 4 animated black legs + plump white paws with twin black claw stripes!
  const paws: THREE.Object3D[] = [];
  for (const [px, pz] of [
    [-0.2, 0.24],
    [0.2, 0.24],
    [-0.2, -0.22],
    [0.2, -0.22]
  ]) {
    const pawGroup = new THREE.Group();
    pawGroup.position.set(px, 0.33, pz);
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.078, 0.14, 4, 8), blackCoat);
    leg.position.y = -0.11;
    leg.castShadow = true;
    const sock = new THREE.Mesh(new THREE.SphereGeometry(0.098, 10, 8), whiteCoat);
    sock.scale.set(1.0, 0.78, 1.2);
    sock.position.set(0, -0.25, 0.03);
    pawGroup.add(leg, sock);
    // Signature twin black stripes across each white paw!
    for (const sx of [-0.032, 0.032]) {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.055, 0.095), noseMat);
      stripe.position.set(sx, -0.24, 0.085);
      pawGroup.add(stripe);
    }
    bodyGroup.add(pawGroup);
    paws.push(pawGroup);
  }

  // Signature 4-Segment Articulated 3D-Printed Flexi Tail (3 scalloped black joints + puffy white tip)!
  const tailSegments: THREE.Group[] = [];
  let tailParent: THREE.Object3D = bodyGroup;
  for (let s = 0; s < 4; s += 1) {
    const seg = new THREE.Group();
    if (s === 0) {
      seg.position.set(0, 0.45, -0.44);
    } else {
      seg.position.set(0, 0.03, -0.19);
    }
    const isWhiteTip = s === 3;
    const radius = isWhiteTip ? 0.135 : 0.165 - s * 0.012;
    const lobe = new THREE.Mesh(
      isWhiteTip ? new THREE.SphereGeometry(radius, 12, 10) : new THREE.ConeGeometry(radius, 0.2, 10),
      isWhiteTip ? whiteCoat : blackCoat
    );
    if (!isWhiteTip) {
      lobe.rotation.x = Math.PI / 2;
      lobe.scale.set(1.18, 1.0, 0.9);
    } else {
      lobe.scale.set(1.05, 0.92, 1.25);
    }
    lobe.position.set(0, 0.02, -0.09);
    lobe.castShadow = true;
    seg.add(lobe);
    tailParent.add(seg);
    tailSegments.push(seg);
    tailParent = seg;
  }

  if (glowTex) {
    const aura = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0.38,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    aura.scale.set(1.5, 1.5, 1);
    aura.position.set(0, 0.55, 0.1);
    bodyGroup.add(aura);
  }

  const tag = createNameTag("PUPPY", "#7dd3fc");
  if (tag) {
    tag.scale.set(1.35, 0.34, 1);
    tag.position.set(0, 1.38, 0.28);
    group.add(tag);
  }

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.2, 1.2),
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.65,
      depthWrite: false
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.04;
  group.add(shadow);

  return {
    group,
    bodyGroup,
    headGroup,
    earGroups,
    tailSegments,
    tongue,
    paws,
    eyeGroup: puppyEyes,
    happyEyesGroup,
    photoMedallion
  };
}

export interface Penguin3DRig {
  group: THREE.Group;
  bodyGroup: THREE.Group;
  flippers: THREE.Group[];
  feet: THREE.Group[];
  scarfTail: THREE.Object3D;
  eyeGroup: THREE.Object3D;
  happyEyesGroup: THREE.Group;
}

export interface PenguinStyle {
  name?: string;
  scale?: number;
  scarfColor?: number;
  hasLukeCrest?: boolean;
  hatColor?: number | null;
  eyeColor?: number;
}

export function createSculptedPenguin(
  shadowTex: THREE.Texture | null,
  style: PenguinStyle = {}
): Penguin3DRig {
  const scale = style.scale ?? 1.0;
  const scarfHex = style.scarfColor ?? 0xf472b6;
  const isHero = style.hasLukeCrest === true;

  const group = new THREE.Group();
  const bodyGroup = new THREE.Group();
  group.add(bodyGroup);

  const blackMat = makeMat(0x141923, { roughness: 0.52, metalness: 0.06 });
  const whiteMat = makeMat(0xf8fbff, { roughness: 0.65 });
  const beakYellow = makeMat(0xfacc15, { roughness: 0.35 });
  const footGreenRim = makeMat(0x0d9488, { roughness: 0.45 });
  const scarfMat = makeMat(scarfHex, { roughness: 0.62 });
  const crestOrange = makeMat(0xf97316, { roughness: 0.65 });
  const crestRed = makeMat(0xdc2626, { roughness: 0.65 });
  const earmuffGray = makeMat(0x64748b, { roughness: 0.55 });

  // Plump rounded penguin body + crisp white belly oval (matching Luke_penguin.jpeg!)
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.46, 0.56, 10, 16), blackMat);
  body.position.set(0, 0.86, 0);
  body.castShadow = true;
  bodyGroup.add(body);

  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 12), whiteMat);
  belly.scale.set(0.9, 1.18, 0.68);
  belly.position.set(0, 0.84, 0.24);
  bodyGroup.add(belly);

  // Cute round head facing +Z with bright blue eyes (matching Luke's painting!) + yellow triangle beak
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 12), blackMat);
  head.position.set(0, 1.48, 0.02);
  head.castShadow = true;
  bodyGroup.add(head);

  const facePatch = new THREE.Mesh(new THREE.SphereGeometry(0.31, 12, 10), whiteMat);
  facePatch.scale.set(0.94, 0.88, 0.65);
  facePatch.position.set(0, 1.46, 0.19);
  bodyGroup.add(facePatch);

  const eyeColor = style.eyeColor ?? (isHero ? 0x1d4ed8 : 0x0f172a);
  const eyeGroup = addEyes(bodyGroup, 1.52, 0.36, 0.14, eyeColor, isHero ? 0.078 : 0.062);

  const happyEyesGroup = new THREE.Group();
  happyEyesGroup.position.set(0, 1.52, 0.39);
  const smileMat = makeMat(0x111827, { roughness: 0.4 });
  for (const side of [-1, 1]) {
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.015, 6, 12, Math.PI), smileMat);
    arc.position.set(side * 0.14, -0.01, 0);
    happyEyesGroup.add(arc);
  }
  happyEyesGroup.visible = false;
  bodyGroup.add(happyEyesGroup);

  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.3, 4), beakYellow);
  beak.rotation.x = Math.PI / 2;
  beak.rotation.y = Math.PI / 4;
  beak.position.set(0, 1.38, 0.44);
  bodyGroup.add(beak);

  // Cozy neck scarf + fluttering dangling tail!
  const scarfRing = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.095, 8, 18), scarfMat);
  scarfRing.rotation.x = Math.PI / 2;
  scarfRing.position.set(0, 1.18, 0.04);
  bodyGroup.add(scarfRing);

  const scarfTail = new THREE.Group();
  scarfTail.position.set(0.22, 1.16, 0.36);
  const tailStrip = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.48, 0.06), scarfMat);
  tailStrip.position.set(0, -0.22, 0.02);
  scarfTail.add(tailStrip);
  bodyGroup.add(scarfTail);

  // Signature Luke Painting top crest (orange-red striped fluffy tuft + gray-pink earmuff band!)
  if (isHero) {
    for (let c = -2; c <= 2; c += 1) {
      const tuft = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.065, 0.24, 4, 8),
        Math.abs(c) % 2 === 0 ? crestOrange : crestRed
      );
      tuft.position.set(c * 0.085, 1.92, 0.02);
      tuft.rotation.z = -c * 0.14;
      bodyGroup.add(tuft);
    }
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.045, 6, 16, Math.PI), earmuffGray);
    band.position.set(0, 1.56, 0);
    bodyGroup.add(band);
    for (const side of [-1, 1]) {
      const muff = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), earmuffGray);
      muff.position.set(side * 0.38, 1.52, 0);
      const muffPad = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), scarfMat);
      muffPad.position.set(side * 0.36, 1.52, 0.05);
      bodyGroup.add(muff, muffPad);
    }
  } else if (style.hatColor !== undefined && style.hatColor !== null) {
    const hatMat = makeMat(style.hatColor, { roughness: 0.55 });
    const brim = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.055, 6, 14), whiteMat);
    brim.rotation.x = Math.PI / 2;
    brim.position.set(0, 1.72, 0);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.42, 10), hatMat);
    cone.position.set(0, 1.92, 0);
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.075, 6, 6), whiteMat);
    pom.position.set(0, 2.13, 0);
    bodyGroup.add(brim, cone, pom);
  }

  // Animated flapping black flippers
  const flippers: THREE.Group[] = [];
  for (const side of [-1, 1]) {
    const fg = new THREE.Group();
    fg.position.set(side * 0.44, 1.04, 0.04);
    const wing = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.46, 4, 8), blackMat);
    wing.scale.set(0.62, 1.0, 1.15);
    wing.position.set(side * 0.06, -0.22, 0);
    wing.rotation.z = side * 0.25;
    wing.castShadow = true;
    fg.add(wing);
    bodyGroup.add(fg);
    flippers.push(fg);
  }

  // Signature 3-toed yellow webbed feet with teal-green rim!
  const feet: THREE.Group[] = [];
  for (const side of [-1, 1]) {
    const footG = new THREE.Group();
    footG.position.set(side * 0.2, 0.14, 0.12);
    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.1, 0.34), footGreenRim);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.11, 0.3), beakYellow);
    pad.position.y = 0.015;
    footG.add(sole, pad);
    for (const tx of [-0.08, 0, 0.08]) {
      const toe = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.14, 6), beakYellow);
      toe.rotation.x = Math.PI / 2;
      toe.position.set(tx, 0.02, 0.2);
      footG.add(toe);
    }
    bodyGroup.add(footG);
    feet.push(footG);
  }

  if (style.name) {
    const tag = createNameTag(style.name, isHero ? "#f472b6" : "#7dd3fc");
    if (tag) {
      tag.scale.set(isHero ? 1.6 : 1.25, isHero ? 0.38 : 0.3, 1);
      tag.position.set(0, isHero ? 2.48 : 2.35, 0);
      group.add(tag);
    }
  }

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.15, 1.15),
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.62,
      depthWrite: false
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.04;
  group.add(shadow);

  group.scale.setScalar(scale);
  return { group, bodyGroup, flippers, feet, scarfTail, eyeGroup, happyEyesGroup };
}

