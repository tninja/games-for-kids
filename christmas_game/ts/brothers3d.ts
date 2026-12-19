import * as T from "three";
import { Pieces } from "./pieces3d";
import type { HeroId } from "./types";

const cream = 0xfff2d4;
const gold = 0xffc14b;
const cocoa = 0x412637;
const skin = 0xffd5b8;

function emblem(id: HeroId, size: number): T.BufferGeometry {
  const shape = new T.Shape();
  if (id === "john") {
    for (let i=0;i<10;i++) {
      const angle = i*Math.PI/5, r = size*(i%2 ? 0.47 : 1);
      const x = r*Math.sin(angle), y = r*Math.cos(angle);
      if (i) shape.lineTo(x,y);
      else shape.moveTo(x,y);
    }
  } else {
    shape.moveTo(0,-size*0.92);
    shape.bezierCurveTo(-1.9*size,0.5*size,-0.62*size,1.32*size,0,0.46*size);
    shape.bezierCurveTo(0.62*size,1.32*size,1.9*size,0.5*size,0,-size*0.92);
  }
  shape.closePath();
  return new T.ExtrudeGeometry(shape,{depth:0.012,bevelEnabled:false,curveSegments:7});
}

export function parka(radius: number): T.LatheGeometry {
  // A flared hem over the trousers, fitted sleeves and a rounded shoulder.
  const profile = [[0,-0.34],[0.84,-0.34],[0.97,-0.32],[1,-0.28],[1,-0.2],
    [1,-0.09],[1,0.05],[1,0.18],[0.97,0.26],[0.86,0.34],[0.63,0.4],[0,0.425]];
  const coat = new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r*radius,y)),24);
  const uv = coat.getAttribute("uv");
  const pos = coat.getAttribute("position");
  for (let i=0; i<uv.count; i++) uv.setY(i,(pos.getY(i)+0.34)/0.765);
  return coat;
}

function hair(id: HeroId, mat: T.Material): T.Mesh {
  const pieces = new Pieces();
  const brown = id==="john" ? 0x3e2530 : 0x663520;
  // Nape, rounded sideburns and the locks peeking out below the hat.
  pieces.oval(brown,0,0.018,-0.121,0.304,0.248,0.216);
  for (const side of [-1,1]) {
    pieces.oval(brown,side*0.265,0.047,0.072,0.049,0.113,0.105,side*0.17);
    pieces.oval(brown,side*0.173,-0.111,-0.192,0.095,0.085,0.081);
  }
  pieces.oval(brown,0,-0.119,-0.212,0.184,0.088,0.088);
  if (id==="john") {
    pieces.oval(brown,-0.084,0.152,0.217,0.17,0.054,0.059,0.33)
      .oval(brown,0.146,0.154,0.19,0.103,0.041,0.06,-0.48);
  } else {
    for (let i=-2;i<=2;i++) {
      pieces.oval(brown,i*0.09,0.147+Math.abs(i)*0.004,0.252-i*i*0.017,0.068,0.064,0.044);
    }
  }
  return pieces.mesh(id+" hair",mat);
}

function badge(id: HeroId, mat: T.Material, chest: number): T.Mesh {
  const pieces = new Pieces();
  const fill = id==="john" ? 0x174397 : 0xb42747;
  const thread = id==="john" ? gold : cream;
  // Repeat the front insignia on the backpack for the follow camera.
  pieces.oval(cream,-0.161,0.095,chest-0.024,0.082,0.082,0.019,0,-0.46)
    .oval(fill,-0.164,0.095,chest-0.015,0.069,0.069,0.018,0,-0.46)
    .add(emblem(id,0.055),thread,-0.172,0.095,chest+0.002,0,-0.46)
    .oval(cream,0,-0.072,-0.502,0.126,0.126,0.017)
    .oval(fill,0,-0.072,-0.516,0.111,0.111,0.012)
    .add(emblem(id,0.092),thread,0,-0.072,-0.529,0,Math.PI);
  for (const side of [-1,1]) {
    pieces.oval(id==="john" ? 0x2563eb : 0xd92638,side*(chest-0.005),0.26,0,0.138,0.109,0.127,-side*0.46);
  }
  return pieces.mesh(id+" insignia",mat);
}

export type Expression = "smile" | "focus" | "wonder" | "cheer";
export interface PortraitPose {
  id: HeroId;
  time: number;
  expression: Expression;
  still: boolean;
  portrait: boolean;
  look: number;
  tilt: number;
}

export class BrotherPortrait {
  readonly head = new T.Group();
  private readonly eyes: T.Mesh;
  private readonly brows: T.Mesh;
  private readonly smile: T.Mesh;
  private readonly mouth: T.Mesh;
  private readonly styles: Record<HeroId, { hair: T.Mesh; badge: T.Mesh }>;

  constructor(actor: T.Group, partner: boolean, arms: T.Group[], legs: T.Group[]) {
    const fabric = new T.MeshStandardMaterial({vertexColors:true,roughness:0.79});
    const faceMat = new T.MeshStandardMaterial({vertexColors:true,roughness:0.71});
    const bright = new T.MeshBasicMaterial({vertexColors:true});
    const coatY = partner ? 0.96 : 1.02;
    this.head.name = "Head";
    this.head.position.y = coatY+0.70;
    this.head.rotation.order = "YXZ";
    actor.add(this.head);
    const face = new Pieces();
    face.add(new T.SphereGeometry(1,28,20).scale(0.315,0.306,0.302),skin,0,0,0);
    const eyes = new Pieces(), brows = new Pieces();
    for (const side of [-1,1]) {
      const angle = side*0.37;
      face.oval(skin,side*0.303,-0.035,0.004,0.055,0.071,0.05)
        .oval(0xf49b83,side*0.317,-0.035,0.037,0.028,0.04,0.016)
        .oval(0xff9c91,side*0.176,-0.067,0.242,0.062,0.029,0.012,0,side*0.59);
      eyes.oval(0xfff8ed,side*0.112,0,0.282,0.056,0.064,0.017,0,angle)
        .oval(0x422135,side*0.113,0,0.294,0.044,0.056,0.016,0,angle)
        .oval(0x211a2d,side*0.113,0.008,0.303,0.031,0.039,0.012,0,angle)
        .oval(0xffffff,side*0.113-0.009,0.024,0.315,0.012,0.014,0.006);
      brows.oval(cocoa,side*0.112,0,0.272,0.046,0.012,0.013,-side*0.11,angle);
    }
    face.oval(0xffb48a,0,-0.049,0.3,0.034,0.028,0.03);
    const skull = face.mesh("Rosy cheeks",faceMat);
    skull.castShadow = true;
    this.head.add(skull);
    this.eyes = eyes.mesh("Eyes",bright);
    this.brows = brows.mesh("Brows",faceMat);
    const arc = new T.QuadraticBezierCurve3(
      new T.Vector3(-0.072,0.019,-0.002),new T.Vector3(0,-0.051,0.008),new T.Vector3(0.072,0.019,-0.002)
    );
    this.smile = new Pieces().add(new T.TubeGeometry(arc,12,0.009,6,false),0x863438,0,0,0).mesh("Smile",faceMat);
    this.smile.position.set(0,-0.113,0.286);
    const grin = new T.Shape();
    grin.moveTo(-0.078,0.025);
    grin.quadraticCurveTo(0,0.009,0.078,0.025);
    grin.bezierCurveTo(0.067,-0.065,-0.067,-0.065,-0.078,0.025);
    this.mouth = new Pieces().add(new T.ExtrudeGeometry(grin,{depth:0.011,bevelEnabled:false}),
      0x672038,0,0,0).oval(0xff8791,0,-0.021,0.011,0.038,0.011,0.004).mesh("Open smile",faceMat);
    this.mouth.position.set(0,-0.111,0.287);
    this.head.add(this.eyes,this.brows,this.smile,this.mouth);

    const radius = partner ? 0.34 : 0.36;
    const style = (id: HeroId) => {
      const locks = hair(id,faceMat);
      const patch = badge(id,fabric,radius);
      patch.position.y = coatY;
      this.head.add(locks);
      actor.add(patch);
      return {hair:locks,badge:patch};
    };
    this.styles = { john:style("john"), luke:style("luke") };

    const trim = new Pieces();
    trim.oval(0x1e293b,0,-0.346,0,radius*0.95,0.141,0.26)
      .box(0x572c2c,0,-0.025,radius,0.031,0.52,0.012)
      .box(gold,0,0.18,radius+0.014,0.042,0.068,0.021)
      .box(0x995036,0,0.02,-0.36,0.48,0.54,0.24)
      .box(0xb96939,0,0.151,-0.478,0.49,0.18,0.052)
      .box(0x64332b,0,-0.078,-0.478,0.365,0.27,0.038);
    for (const side of [-1,1]) {
      trim.box(0x6b3830,side*0.177,0.136,-0.51,0.061,0.224,0.024)
        .box(gold,side*0.177,0.089,-0.529,0.077,0.06,0.021)
        .oval(0x602c32,side*0.206,-0.135,radius-0.067,0.095,0.02,0.018,side*0.38,side*0.62);
      const i = side<0 ? 0 : 1;
      const sleeve = new Pieces()
        .add(new T.CylinderGeometry(0.103,0.11,0.084,12),cream,0,partner ? -0.391 : -0.425,0)
        .oval(cream,-side*0.077,partner ? -0.474 : -0.512,0.06,0.052,0.065,0.053);
      arms[i].add(sleeve.mesh("Cuff and thumb",fabric));
      const shoe = new Pieces()
        .add(new T.CylinderGeometry(0.121,0.124,0.069,12),cream,0,0.135,-0.044)
        .oval(0x241827,0,-0.072,0,0.117,0.041,0.19)
        .box(0xeeb779,0,0.067,0.147,0.124,0.022,0.026);
      const sole = shoe.mesh("Fleece boot",fabric);
      sole.position.set(0,partner ? -0.46 : -0.52,0.05);
      legs[i].add(sole);
    }
    for (let i=0;i<9;i++) trim.box(0xffd19b,(i-4)*0.043,0.193,-0.508,0.024,0.009,0.01);
    const winterKit = trim.mesh("Satchel and jacket",fabric);
    winterKit.position.y = coatY;
    winterKit.castShadow = true;
    actor.add(winterKit);
  }

  wear(item: T.Group): void {
    // The wardrobe is built in actor coordinates. Pivot it with the skull.
    item.position.y -= this.head.position.y;
    this.head.add(item);
  }

  pose({id,time,expression,still,portrait,look,tilt}: PortraitPose): void {
    const john = id==="john";
    this.styles.john.hair.visible = this.styles.john.badge.visible = john;
    this.styles.luke.hair.visible = this.styles.luke.badge.visible = !john;
    const phase = (time+(john ? 0.32 : 1.81))%(john ? 4.15 : 3.65);
    const blink = still || portrait || phase>0.145 ? 1 : 1-0.93*Math.sin(phase*Math.PI/0.145);
    const focus = expression==="focus", wonder = expression==="wonder";
    this.eyes.scale.y = blink*(focus ? 0.79 : wonder ? 1.13 : 1);
    this.brows.position.y = focus ? 0.061 : wonder ? 0.096 : 0.08;
    this.smile.visible = expression==="smile" || focus || (portrait && john && !wonder);
    this.smile.scale.set(focus ? 0.66 : 1,focus ? 0.37 : 1,1);
    this.mouth.visible = !this.smile.visible;
    this.mouth.scale.x = wonder ? 0.5 : 1;
    this.head.rotation.set(tilt,look,still ? 0 : (john ? -1 : 1)*(portrait ? 0.08 : 0.027*Math.sin(time*1.6)),"YXZ");
  }
}
