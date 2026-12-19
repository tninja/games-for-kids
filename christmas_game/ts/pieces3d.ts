import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// Bake the small pieces that move together into one vertex-colored mesh.
// All dimensions are in model space, facing +Z.
export class Pieces {
  private readonly parts: T.BufferGeometry[] = [];

  add(geometry: T.BufferGeometry, hex: number, x: number, y: number, z: number,
      roll = 0, yaw = 0): this {
    const part = geometry.index ? geometry.toNonIndexed() : geometry;
    part.rotateZ(roll).rotateY(yaw).translate(x,y,z);
    const color = new T.Color(hex);
    const colors = new Float32Array(part.getAttribute("position").count*3);
    for (let i=0; i<colors.length; i+=3) color.toArray(colors,i);
    part.setAttribute("color",new T.BufferAttribute(colors,3));
    this.parts.push(part);
    return this;
  }

  oval(hex: number, x: number, y: number, z: number, rx: number, ry: number, rz: number,
       roll = 0, yaw = 0): this {
    return this.add(new T.SphereGeometry(1,12,8).scale(rx,ry,rz),hex,x,y,z,roll,yaw);
  }

  box(hex: number, x: number, y: number, z: number, w: number, h: number, d: number): this {
    return this.add(new T.BoxGeometry(w,h,d),hex,x,y,z);
  }

  mesh(name: string, mat: T.Material): T.Mesh {
    const mesh = new T.Mesh(mergeGeometries(this.parts),mat);
    mesh.name = name;
    return mesh;
  }
}
