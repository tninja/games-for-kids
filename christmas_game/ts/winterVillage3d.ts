import * as T from "three";
import { Pieces } from "./pieces3d";

const columns = 112;
const heights = [0,0.052,0.14,0.36,0.72,1];
const rows = heights.length;
const perLayer = columns*(rows-1)*6;

// Two continuous curtains. Stagger the bright lower hems and feather every edge.
export class NorthernLights {
  readonly mesh: T.Mesh<T.BufferGeometry,T.MeshBasicMaterial>;
  private last = -Infinity;
  private storm = false;
  private layers = 0;

  constructor() {
    const geo = new T.BufferGeometry();
    const vertices = (columns+1)*rows*2;
    geo.setAttribute("position",new T.BufferAttribute(new Float32Array(vertices*3),3)
      .setUsage(T.DynamicDrawUsage));
    geo.setAttribute("color",new T.BufferAttribute(new Float32Array(vertices*4),4));
    const indices = [];
    for (let layer=0; layer<2; layer++) {
      for (let x=0; x<columns; x++) {
        for (let y=0; y<rows-1; y++) {
          const a = ((columns+1)*layer+x)*rows+y;
          indices.push(a,a+rows,a+1, a+1,a+rows,a+rows+1);
        }
      }
    }
    geo.setIndex(indices);
    geo.boundingSphere = new T.Sphere(new T.Vector3(),115);
    this.mesh = new T.Mesh(geo,new T.MeshBasicMaterial({
      vertexColors:true,transparent:true,side:T.DoubleSide,blending:T.AdditiveBlending,
      depthWrite:false,fog:false
    }));
    this.mesh.position.set(0,40,-95);
    this.mesh.name = "Northern lights";
    this.update(0,false,false,1);
  }

  update(t: number, storm: boolean, low: boolean, brightness: number): void {
    this.mesh.material.opacity = brightness*(storm ? 0.59 : 0.33)*(1+0.09*Math.sin(t));
    const layers = low ? 1 : 2;
    if (this.layers===layers && storm===this.storm && t>=this.last && t-this.last<(low ? 1/15 : 1/30)) return;
    const geo = this.mesh.geometry;
    geo.setDrawRange(0,perLayer*layers);
    const {position,color} = geo.attributes;
    const tint = new T.Color();
    const recolor = this.storm!==storm || layers!==this.layers;
    for (let layer=0; layer<layers; layer++) {
      for (let x=0; x<=columns; x++) {
        const u = x/columns;
        const a = (u-0.5)*2.04;
        const phase = 12*u+t*0.34+layer*3.6;
        const fold = Math.sin(phase)*6 + Math.cos(phase*2.4-t*1.1)*2.2;
        const distance = 104+fold+layer*14;
        const bottom = -14 + 7*layer + fold*0.61 + Math.sin(21*u-t*0.4)*2.2;
        const veil = (0.66+0.34*Math.sin(x*3.91+Math.sin(x))**2)*Math.sin(Math.PI*u);
        for (let y=0; y<rows; y++) {
          const v = heights[y], i = ((columns+1)*layer+x)*rows+y;
          position.setXYZ(i,Math.sin(a)*distance+v*fold,bottom+v*(23+fold),95-Math.cos(a)*distance);
          if (recolor) {
            tint.setHSL(storm ? 1.34*u+0.23*v+0.1*layer : 0.43+0.32*v+0.12*layer+0.04*Math.cos(u*16),
              0.87,0.62);
            color.setXYZW(i,tint.r,tint.g,tint.b,[0,0.86,1,0.63,0.2,0][y]*veil);
          }
        }
      }
    }
    this.last=t;
    this.storm=storm;
    this.layers=layers;
    position.needsUpdate = true;
    if (recolor) color.needsUpdate = true;
  }
}

export function valleyHeight(x: number,z: number): number {
  const d = Math.hypot(x,z);
  if (Math.hypot(x,z+94)<20) return 0;
  if (d>58 && !(Math.abs(x)<16 && z< -35 && z> -115)) {
    return Math.min(1,(d-58)/36)**2*(7.5+Math.sin(x*0.11)*2.5+Math.cos(z*0.13)*2.5);
  }
  return d>16 ? Math.sin(x*0.08)*Math.cos(z*0.08)*0.22 : 0;
}

function bough(radius: number,height: number): T.ConeGeometry {
  const cone = new T.ConeGeometry(radius,height,16);
  const pos = cone.attributes.position;
  for (let i=0;i<pos.count;i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    if (Math.hypot(x,z)<0.01) continue;
    const angle = Math.atan2(x,z);
    const fringe = Math.cos(angle*8)*0.5+0.5;
    const length = 0.83+0.17*fringe;
    pos.setXYZ(i,x*length,pos.getY(i)-0.13*height*fringe,z*length);
  }
  cone.computeVertexNormals();
  return cone;
}

export function winterPine(distant: boolean): T.Mesh {
  const pieces = new Pieces().add(new T.CylinderGeometry(0.26,0.45,2.6,7),0x603828,0,0.68,0);
  const tiers = [[2.5,2.35,2.7],[4.05,1.9,2.4],[5.4,1.4,2.1],[6.5,0.9,1.65]];
  tiers.forEach(([y,r,h],i) => {
    const branch = distant ? (w:number,l:number) => new T.ConeGeometry(w,l,7) : bough;
    pieces.add(branch(r,h),i%2 ? 0x246252 : 0x174f45,0,y,0,0,i*0.4);
    pieces.add(branch(r*0.91,h*0.81),distant ? 0xbad6ec : 0xf4f9ff,0,y+h*0.15,0,0,i*0.4);
  });
  if (!distant) {
    pieces.oval(0xe2edfa,0,0.05,0,1.74,0.54,1.42);
    pieces.oval(0xf3f9ff,0.96,0.12,0.35,1.02,0.38,0.87);
  }
  const tree = pieces.mesh("Frosted pine",new T.MeshStandardMaterial({vertexColors:true,roughness:0.88}));
  tree.castShadow = tree.receiveShadow = !distant;
  return tree;
}

export function forestRidge(scene: T.Scene): T.Group {
  const prototype = winterPine(true);
  const ridge = new T.Group();
  const dummy = new T.Object3D();
  for (let sector=0;sector<8;sector++) {
    const batch = new T.InstancedMesh(prototype.geometry,prototype.material,12);
    let count = 0;
    for (let j=0;j<12;j++) {
      const i = sector*12+j;
      const angle = (i+0.23*Math.sin(i*41))*Math.PI/48;
      const radius = 86+7*Math.cos(i*37);
      const x = Math.sin(angle)*radius, z = Math.cos(angle)*radius;
      if (Math.abs(x)<21 && z<0) continue;
      dummy.position.set(x,valleyHeight(x,z)-0.36,z);
      dummy.scale.setScalar(0.78+0.66*Math.sin(i*7)**2);
      dummy.rotation.y = i*0.47;
      dummy.updateMatrix();
      batch.setMatrixAt(count++,dummy.matrix);
    }
    batch.count = count;
    ridge.add(batch);
  }
  scene.add(ridge);
  return ridge;
}

export function decorateHouse(house: T.Group,index: number,window: T.MeshBasicMaterial): void {
  const trim = new Pieces(), snow = 0xf7fbff, wood = 0x653424;
  const side = index%2 ? 1 : -1;
  trim.box(wood,0,0.89,0,1.42,0.105,1.42)
    .box(0xad4939,0.37*side,1.29,-0.23,0.22,0.59,0.23)
    .box(wood,0.37*side,1.57,-0.23,0.28,0.085,0.29)
    .oval(snow,0.37*side,1.63,-0.23,0.18,0.062,0.18)
    .box(wood,0,0.25,0.585,0.63,0.065,0.15)
    .oval(snow,0,0.29,0.62,0.31,0.038,0.071);
  for (const sign of [-1,1]) {
    trim.box(wood,0.565*sign,0.46,0.51,0.088,0.89,0.092)
      .box(0x235347,0.369*sign,0.51,0.544,0.17,0.46,0.043)
      .oval(snow,0.54*sign,0.02,0.39,0.37,0.17,0.4);
    for (let i=0;i<3;i++) trim.box(0x398262,0.369*sign,0.38+i*0.125,0.57,0.145,0.06,0.025);
    for (const z of [-0.25,0.25]) trim.box(wood,0.592*sign,0.5,z,0.045,0.37,0.33);
  }
  for (let i=0;i<9;i++) {
    const x = (i-4)*0.155;
    trim.oval(snow,x,0.951,0.654,0.142,0.07+0.022*Math.sin(i*5+index),0.096);
    if (i%2===0) trim.add(new T.ConeGeometry(0.025,0.095+0.06*Math.cos(i+index),6),
      0xc6ebff,x,0.809,0.696,Math.PI);
  }
  house.add(trim.mesh("Snowy eaves and shutters",new T.MeshStandardMaterial({vertexColors:true})));
  // The side panes use the same material as the front, following the musical cue.
  const panes = new T.BoxGeometry(1.24,0.28,0.248);
  for (const z of [-0.25,0.25]) {
    const pane = new T.Mesh(panes,window);
    pane.position.set(0,0.5,z);
    house.add(pane);
  }
}
