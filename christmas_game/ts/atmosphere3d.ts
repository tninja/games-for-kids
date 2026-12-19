import * as T from "three";
import type { ChristmasFpsSimulation } from "./game";
import { fade } from "./symphony";
import type { Quality } from "./quality3d";

export class Atmosphere {
  readonly pines: T.Group[] = [];
  private readonly breaths: T.Sprite[] = [];
  private readonly routes: T.InstancedMesh[] = [];
  private readonly sparks: T.Points;
  private readonly transform = new T.Matrix4();
  private readonly bird = new T.Group();
  private lastWind = -1;
  private lastSpark = -1;

  constructor(scene: T.Scene, glow: T.Texture | null) {
    for (let i=0;i<2;i++) {
      const mist = new T.Sprite(new T.SpriteMaterial({
        map: glow, transparent: true, opacity: 0, depthWrite: false, color: 0xd9efff
      }));
      this.breaths.push(mist);
      scene.add(mist);
    }
    const gem = new T.OctahedronGeometry(0.095);
    const light = new T.MeshBasicMaterial({color: 0x9cffff, depthWrite: false});
    for (let i=0;i<3;i++) {
      const path = new T.InstancedMesh(gem, light, 14);
      path.frustumCulled = false;
      this.routes.push(path);
      scene.add(path);
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position",new T.BufferAttribute(new Float32Array(86*3),3));
    this.sparks = new T.Points(geo,new T.PointsMaterial({
      size: 0.14, color: 0xddefff, map: glow, transparent:true, blending:T.AdditiveBlending, depthWrite:false
    }));
    this.sparks.frustumCulled = false;
    scene.add(this.sparks);
    const wing = new T.ConeGeometry(0.12,0.72,4);
    const plumage = new T.MeshStandardMaterial({color: 0x506899});
    for (const side of [-1,1]) {
      const feather = new T.Mesh(wing,plumage);
      feather.position.x = side*0.32;
      this.bird.add(feather);
    }
    scene.add(this.bird);
  }

  update(sim: ChristmasFpsSimulation, camera: T.Camera, hero: T.Group, sibling: T.Group,
         level: Quality, still: boolean): void {
    const t = sim.elapsed;
    const live = !still && level !== "low";
    if (t-this.lastWind > (level === "high" ? 0.05 : 0.14) || t<this.lastWind) {
      this.lastWind = t;
      this.pines.forEach((pine,i) => {
        pine.rotation.z = live && camera.position.distanceToSquared(pine.position)<2400 ?
          Math.sin(t*1.5+i)*0.021 : 0;
      });
    }
    const pass = t%34;
    this.bird.visible = live && sim.phase==="explore" && pass<10;
    if (this.bird.visible) {
      this.bird.position.set(-23+pass*4.6,8+Math.sin(t),-5+Math.cos(t*0.3)*6);
      this.bird.rotation.y = Math.PI/2;
      this.bird.children.forEach((wing,i) => {
        wing.rotation.z = (i? -1:1)*(Math.PI/2+0.55*Math.sin(t*11));
        wing.position.y = Math.cos(wing.rotation.z)*0.32;
      });
    }
    this.breaths.forEach((mist,i) => {
      const actor = i ? sibling : hero;
      const age = (t+i*1.1)%3.4;
      mist.visible = live && actor.visible && sim.phase==="explore" && age<1.25;
      if (!mist.visible) return;
      mist.position.set(0,1.76+age*0.27,0.39+age*0.34).applyQuaternion(actor.quaternion).add(actor.position);
      mist.material.opacity = Math.sin(age*Math.PI/1.25)*0.36;
      mist.scale.setScalar(0.3+age*0.85);
    });
    this.sparks.visible = live && sim.phase==="explore" && !sim.isSkating;
    if (this.sparks.visible && (t-this.lastSpark >= 1/24 || t < this.lastSpark)) {
      this.lastSpark=t;
      const attr = this.sparks.geometry.getAttribute("position");
      for (let i=0;i<attr.count;i++) {
        const x = Math.floor((i*0.618034%1)*24+sim.x-12) + ((i*43)%79)/79;
        const z = Math.floor((i*0.414214%1)*24+sim.z-12) + ((i*71)%97)/97;
        const facing = Math.cos(x*6.1+z*3.7+t*1.7+camera.rotation.y*2);
        attr.setXYZ(i,x, facing>0.88 && x*x+z*z>196 ? 0.28 : -2,z);
      }
      attr.needsUpdate = true;
    }
    this.routes.forEach((path,i) => {
      path.visible = false;
      if (sim.phase!=="explore" || sim.currentZone!=="ice_cavern") return;
      const from = sim.targets.find(a=>a.id==="qc_lantern_"+(i+1));
      const to = sim.targets.find(a=>a.id==="qc_rune_"+(i+1));
      if (!from?.activated || !to?.visible || to.activated) return;
      path.visible = true;
      for (let j=0;j<path.count;j++) {
        const u = (j+(still ? 0 : t*4%1))/path.count;
        const size = 0.65+fade(u,0,1)*0.8;
        this.transform.makeScale(size,size,size).setPosition(
          from.x+(to.x-from.x)*u+0.12*Math.sin(j*3.8),
          0.21+from.y*(1-fade(u,0,0.28))+to.y*fade(u,0.75,1),
          from.z+(to.z-from.z)*u);
        path.setMatrixAt(j,this.transform);
      }
      path.instanceMatrix.needsUpdate = true;
    });
  }
}
