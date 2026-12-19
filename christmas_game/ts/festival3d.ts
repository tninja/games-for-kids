import * as THREE from "three";
import type { ChristmasFpsSimulation } from "./game";
import { BEAT, fade } from "./symphony";

function block(parent: THREE.Object3D, color: number, x: number, y: number, z: number,
               width: number, height: number, depth: number): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth),
    new THREE.MeshStandardMaterial({ color }));
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

export function sealEnvelope(parent: THREE.Group): void {
  for (const side of [-1, 1]) {
    block(parent, 0xbd813c, side * 0.47, 0.23, 0.102, 1.1, 0.055, 0.03).rotation.z = side * 0.58;
  }
  const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.07, 12),
    new THREE.MeshStandardMaterial({ color: 0xdf2640 }));
  wax.rotation.x = Math.PI / 2;
  wax.position.set(0, -0.05, 0.13);
  parent.add(wax);
}

// Distinct silhouettes remain readable against snow and for players who cannot distinguish colors.
function makeMarker(star: boolean): THREE.Group {
  const marker = new THREE.Group();
  const material = new THREE.MeshBasicMaterial({ color: star ? 0xff4958 : 0x38bfff,
    depthTest: false, depthWrite: false, transparent: true, side: THREE.DoubleSide });
  const shape = new THREE.Shape();
  const points = star ? 5 : 6;
  for (let i = 0; i < points * 2; ++i) {
    const a = Math.PI / 2 + Math.PI * i / points;
    const r = i % 2 === 0 ? 0.54 : star ? 0.26 : 0.14;
    if (!i) shape.moveTo(0, r);
    else shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  shape.closePath();
  const icon = new THREE.Mesh(new THREE.ShapeGeometry(shape), material);
  icon.renderOrder = 102;
  const rim = new THREE.Mesh(new THREE.CircleGeometry(0.61, 24),
    new THREE.MeshBasicMaterial({ color: 0x10274c, transparent: true, opacity: 0.9, depthTest: false, depthWrite: false }));
  rim.renderOrder = 101;
  marker.add(icon, rim);
  return marker;
}

export class FestivalStage {
  private readonly john = makeMarker(false);
  private readonly luke = makeMarker(true);
  private readonly chair = new THREE.Group();
  private readonly letter = new THREE.Group();
  private readonly meal = new THREE.Group();
  private readonly milk = new THREE.Group();
  private readonly cheese: THREE.Mesh;
  private readonly bells = new THREE.Group();
  private readonly ribbon = new THREE.Group();
  private readonly trail = new THREE.Group();

  constructor(scene: THREE.Scene) {
    scene.add(this.john, this.luke, this.chair, this.meal, this.bells, this.ribbon, this.trail);
    for (const x of [-0.48, 0.48]) {
      for (const z of [-0.43, 0.43]) block(this.chair, 0x794326, x, 0.46, z, 0.13, 0.92, 0.13);
    }
    block(this.chair, 0xd13946, 0, 0.92, 0, 1.28, 0.2, 1.2);
    block(this.chair, 0x924223, 0, 1.55, -0.52, 1.25, 1.2, 0.14);
    block(this.chair, 0xffce60, 0, 2.15, -0.52, 1.38, 0.12, 0.18);
    block(this.letter, 0xfff3ca, 0, 0, 0, 2, 1.3, 0.18);
    sealEnvelope(this.letter);
    this.letter.scale.setScalar(0.54);
    this.letter.position.set(0, 1.45, -0.23);
    this.chair.add(this.letter);

    this.meal.position.set(36.8, 1.85, -3.5);
    this.meal.add(this.milk);
    block(this.milk, 0xfbf8e9, -0.42, 0.36, 0, 0.44, 0.7, 0.44);
    block(this.milk, 0x58bbff, -0.42, 0.77, 0, 0.46, 0.16, 0.46);
    this.cheese = block(this.meal, 0xffbd23, 0.45, 0.21, 0, 0.58, 0.41, 0.54);
    block(this.meal, 0xba3c35, 1.35, 0.46, -0.85, 0.8, 0.09, 2.18).rotation.x = 0.48;

    for (let i = 0; i < 3; ++i) {
      const bell = new THREE.Group();
      const metal = new THREE.MeshStandardMaterial({ color: [0xff4852, 0xffce44, 0x52dbff][i],
        emissive: 0xffab38, emissiveIntensity: 0.6, metalness: 0.28 });
      bell.add(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.35, 0.53, 14), metal));
      const lip = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.055, 6, 16), metal);
      lip.rotation.x = Math.PI / 2;
      lip.position.y = -0.26;
      bell.add(lip);
      const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), metal);
      clapper.name = "clapper";
      clapper.position.y = -0.39;
      bell.add(clapper);
      bell.position.set((i - 1) * 1.05, i === 1 ? 4 : 3.65, 6);
      this.bells.add(bell);
    }
    const spark = new THREE.SphereGeometry(0.085, 6, 5);
    const gold = new THREE.MeshBasicMaterial({ color: 0xffe778 });
    for (let i = 0; i < 22; ++i) {
      this.ribbon.add(new THREE.Mesh(spark, gold));
      this.trail.add(new THREE.Mesh(spark, gold));
    }
  }

  update(sim: ChristmasFpsSimulation, camera: THREE.PerspectiveCamera): void {
    const finale = sim.phase === "tree_finale";
    const b = sim.finaleSeconds / BEAT;
    const play = sim.phase === "explore" || sim.phase === "grinch_showdown";
    for (const marker of [this.john, this.luke]) {
      const id = marker === this.john ? (sim.activeHero === "john" ? sim.aimTargetId : null) :
        sim.coopMode ? sim.p2AimTargetId : sim.activeHero === "luke" ? sim.aimTargetId : null;
      const target = id && sim.targets.find(t => t.id === id && t.visible && !t.activated);
      marker.visible = !!target && play && !sim.photoMode;
      if (!target || !marker.visible) continue;
      marker.position.set(target.x, target.y + 1.38 + Math.sin(sim.elapsed * 4) * 0.08, target.z);
      marker.scale.setScalar(Math.max(0.65, camera.position.distanceTo(marker.position) * 0.049));
      marker.quaternion.copy(camera.quaternion);
    }
    this.meal.visible = !finale && sim.questBStage !== "scan_porch";
    this.milk.visible = sim.milkServed;
    this.cheese.visible = sim.cheeseServed;
    if (this.cheese.visible) {
      const table = sim.targets.find(t => t.kind === "peace_table");
      const slide = fade(table?.pulseTimer ?? 0, 1.45, 2.2);
      this.cheese.position.set(0.45 + 0.9 * slide, 0.21 + 0.94 * slide, -1.65 * slide);
    }
    this.chair.visible = sim.questBStage === "complete" || finale;
    this.letter.visible = !sim.finaleUnlocked && sim.phase !== "grinch_showdown";
    if (finale) {
      this.chair.position.set(-3.55, 0, 6.5);
      this.chair.rotation.y = 0.35;
    } else {
      this.chair.position.set(36.8, 0, -1.55);
      this.chair.rotation.y = -1.9;
    }
    this.bells.visible = finale;
    if (finale) {
      this.bells.children.forEach((bell, i) => {
        const age = b - i;
        bell.visible = age >= 0;
        const clapper = bell.getObjectByName("clapper");
        if (clapper) clapper.position.x = Math.sin(age*8.5)*0.19*(1-fade(age,0,1.8));
        bell.rotation.z = Math.sin(age * 6) * 0.45 * (1 - fade(age, 0, 2));
        bell.scale.setScalar((0.85 + 0.4 * (1 - fade(age, 0, 1))) * (1 - fade(b, 5, 7)));
      });
    }
    // A trail connects the next bell to the puppy (or Saber if the box is still closed).
    this.trail.visible = false;
    if (sim.currentZone === "jingle_square" && sim.questAStage !== "complete" && play) {
      const t = sim.targets.find(item => item.visible && item.kind === "bell" && item.orderIndex === sim.bellNextOrder);
      if (t) {
        const pet = sim.puppyUnlocked ? sim.puppyPose : sim.saberPose;
        this.trail.visible = true;
        this.trail.children.forEach((dot, i) => {
          const u = (i / 22 + sim.elapsed * 0.42) % 1;
          dot.position.set(pet.x + (t.x - pet.x) * u, 0.65 + u * (t.y - 0.65) + Math.sin(u * Math.PI), pet.z + (t.z - pet.z) * u);
        });
      }
    }
    this.ribbon.visible = sim.celebrationTime > 0 && sim.phase === "explore";
    if (this.ribbon.visible) {
      const u = 1 - sim.celebrationTime / 1.65;
      this.ribbon.children.forEach((dot, i) => {
        const a = 2 * Math.PI * i / 22;
        const flight = fade(u, 0.46 + i * 0.008, 1);
        const heartX = Math.pow(Math.sin(a), 3);
        const heartY = (13 * Math.cos(a) - 5 * Math.cos(2*a) - 2 * Math.cos(3*a) - Math.cos(4*a)) / 16;
        dot.position.set((sim.x + heartX) * (1 - flight), 3 + heartY + 4 * flight + 6 * Math.sin(Math.PI * flight), sim.z * (1 - flight));
      });
    }
  }
}
