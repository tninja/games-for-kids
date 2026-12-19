import * as T from "three";
import { actionPose } from "./animation3d";
import { valleyHeight } from "./winterVillage3d";
import { fade } from "./symphony";
import type { MovementCue } from "./types";
import { LANDMARK_BY_ID, ICE_RINK_RADIUS, ICE_RINK_X, ICE_RINK_Z, getFosterCityBridgeY } from "./world";
import type { ChristmasFpsSimulation } from "./game";

export function onRink(x: number,z: number): boolean {
  return Math.hypot(x-ICE_RINK_X,z-ICE_RINK_Z)<=ICE_RINK_RADIUS;
}

export function bootFloor(x: number,z: number): number {
  if (onRink(x,z)) return 0.15;
  if (Math.hypot(x,z)<13.5) return 0.13;
  return getFosterCityBridgeY(x,z) || valleyHeight(x,z);
}

function surfaceAt(x: number,z: number): MovementCue["surface"] {
  const cave = LANDMARK_BY_ID.ice_cavern, shop = LANDMARK_BY_ID.santas_workshop;
  if (onRink(x,z) || Math.hypot(x-cave.x,z-cave.z)<cave.radius) return "ice";
  if (getFosterCityBridgeY(x,z)>0 || Math.hypot(x-shop.x,z-shop.z)<shop.radius) return "wood";
  return Math.hypot(x,z)<13.5 ? "stone" : "snow";
}

// The hip, knee and ankle rotate independently. The trim, sole and boot all
// belong to the ankle so they stay together during a deep crouch.
export class SnowLeg extends T.Group {
  readonly knee = new T.Group();
  readonly ankle = new T.Group();
  readonly length: number;

  constructor(side: number, partner: boolean, pants: T.Material, leather: T.Material) {
    super();
    this.position.set(side*(partner ? 0.16 : 0.18),partner ? 0.56 : 0.62,0);
    this.length = partner ? 0.23 : 0.26;
    const section = new T.CapsuleGeometry(0.109,this.length-0.047,4,10);
    const thigh = new T.Mesh(section,pants);
    const shin = new T.Mesh(section,pants);
    thigh.position.y = shin.position.y = -this.length/2;
    this.knee.name = "Knee";
    this.ankle.name = "Ankle";
    this.knee.position.y = this.ankle.position.y = -this.length;
    const boot = new T.Mesh(new T.CapsuleGeometry(0.11,0.14,4,8),leather);
    boot.rotation.x = Math.PI/2;
    boot.position.z = 0.05;
    thigh.castShadow = shin.castShadow = boot.castShadow = true;
    this.ankle.add(boot);
    this.knee.add(shin,this.ankle);
    this.add(thigh,this.knee);
  }

  reset(): void {
    this.rotation.set(0,0,0);
    this.knee.rotation.x = 0;
    this.ankle.rotation.set(0,0,0);
  }

  // Two equal links reach a boot target in the player's facing frame.
  place(x: number, down: number, z: number, toe: number, undoLean: T.Quaternion): void {
    const spread = Math.atan2(x,down);
    const pitch = -Math.atan2(z,Math.hypot(x,down));
    const bend = Math.acos(Math.min(1,Math.hypot(x,down,z)/(2*this.length)));
    this.rotation.set(pitch-bend,0,spread,"ZXY");
    this.knee.rotation.x = 2*bend;
    this.ankle.rotation.set(-pitch-bend,0,-spread,"XYZ");
    this.ankle.rotateX(toe);
    this.quaternion.premultiply(undoLean);
  }
}

interface Rig {
  body: T.Group;
  left: SnowLeg;
  right: SnowLeg;
  freeArm: T.Group;
  toolArm: T.Group;
  shadow: T.Mesh<T.BufferGeometry,T.MeshBasicMaterial>;
}

export class WinterStride {
  private last = -1;
  private x = 0;
  private z = 0;
  private speed = 0;
  private along = 0;
  private across = 0;
  private phase = 0;
  private inAir = false;
  private fallSpeed = 0;
  sound?: MovementCue;
  private landedAt = -1;
  private brakedAt = -1;
  private readonly lean = new T.Euler();
  private readonly undo = new T.Quaternion();
  private readonly offset = new T.Vector3();

  constructor(private rig: Rig, private partner: boolean) {}

  reset(): void {
    const {body,left,right} = this.rig;
    body.rotation.set(0,0,0,"YXZ");
    left.reset();
    right.reset();
  }

  // Measure actual displacement after collision resolution, including the
  // computer-controlled brother. Ignore warps, pauses and repeated photo draws.
  private sample(time: number, x: number, z: number, yaw: number, ice: boolean, air: boolean,
                 vy: number, slide: boolean, height: number): boolean {
    const dt = time-this.last;
    const dx = x-this.x, dz = z-this.z;
    const distance = Math.hypot(dx,dz);
    if (dt===0 && distance===0) return false;
    const restart = this.last<0 || dt<=0 || dt>0.2 || distance>dt*35+0.25;
    const speed = restart ? 0 : distance/dt;
    const landed = !restart && this.inAir && !air;
    const brake = !slide && !restart && !ice && !air && !this.inAir && this.brakedAt<0 &&
      time-this.landedAt>0.23 && this.speed>9 && speed<1;
    if (restart) this.phase = 0;
    if (restart || air) this.landedAt = this.brakedAt = -1;
    if (landed) this.landedAt = time;
    if (brake) this.brakedAt = time;
    if (ice || speed>3) this.brakedAt = -1;
    const blend = restart ? 1 : 1-Math.exp(-dt*20);
    this.speed += (speed-this.speed)*blend;
    if (this.speed<0.025) this.speed = 0;
    const previous = this.phase;
    if (speed>0.05) {
      this.along = (dx*Math.sin(yaw)+dz*Math.cos(yaw))/distance;
      this.across = (dx*Math.cos(yaw)-dz*Math.sin(yaw))/distance;
      if (!air) this.phase += distance*(ice ? 0.4 : 1.07);
    }
    if (!restart && !air) {
      // Each rising boot touches down where its cosine lift crosses zero.
      const contact = Math.floor(this.phase/Math.PI+0.5);
      const step = contact!==Math.floor(previous/Math.PI+0.5);
      const kind = landed ? "land" : brake ? "brake" :
        slide && speed>0.2 ? "slide" : ice && speed>0.35 ? "skate" :
        !ice && !slide && step && speed>0.25 ? "step" : null;
      if (kind) {
        const foot = kind!=="step" ? "both" : contact%2 ? "left" : "right";
        const side = foot==="both" ? 0 : foot==="left" ? -0.17 : 0.17;
        const force = landed ? this.fallSpeed/14 : brake ? this.speed/16 : speed/(slide ? 13 : 18);
        const strength = Math.min(1,Math.max(0,force));
        this.sound = {
          kind,foot,strength,actor:this.partner ? 1 : 0,
          surface:slide ? "ice" : surfaceAt(x,z),
          position:{x:x+side*Math.cos(yaw),y:(slide ? height : bootFloor(x,z))+0.12,z:z-side*Math.sin(yaw),
            range:14,local:true}
        };
      }
    }
    this.fallSpeed = air ? Math.max(0,-vy) : 0;
    this.last = time;
    this.x = x;
    this.z = z;
    this.inAir = air;
    return landed || brake;
  }

  // Return true once on touchdown or a fast snow stop, for the pooled powder effect.
  update(sim: ChristmasFpsSimulation, staged: boolean, gentle: boolean): boolean {
    this.sound = undefined;
    const {body,left,right,freeArm,toolArm,shadow} = this.rig;
    const slide = !this.partner && sim.phase==="ice_slide";
    const normal = sim.phase==="explore" || sim.phase==="grinch_showdown";
    const point = this.partner ? sim.brotherPose : sim;
    const ice = normal && onRink(point.x,point.z);
    const height = this.partner ? sim.p2JumpY : sim.jumpY;
    const vy = this.partner ? sim.p2JumpVy : sim.jumpVy;
    const air = !slide && height>0;
    const floor = bootFloor(body.position.x,body.position.z);
    shadow.visible = body.visible && !sim.saberRideActive && (normal || sim.phase==="tree_finale" || sim.phase==="parade");
    shadow.position.set(body.position.x,floor+0.014,body.position.z);
    const lift = sim.photoMode ? 0 : height;
    shadow.material.opacity = 0.65/(1+lift*0.85);
    shadow.scale.setScalar(1+Math.min(0.6,lift*0.16));
    if (!slide && (!normal || staged || sim.saberRideActive || sim.photoMode || sim.emoteTimer>0)) {
      this.last = -1;
      return false;
    }

    const t = sim.elapsed;
    const puff = this.sample(t,point.x,point.z,body.rotation.y,ice,air,vy,slide,height);
    const amount = gentle ? 0.42 : 1;
    const moving = fade(this.speed,0.08,5);
    const run = fade(this.speed,3,16);
    const wave = Math.sin(this.phase), swing = Math.cos(this.phase);
    const crouch = gentle ? 0 : 1-fade(t-this.landedAt,0,0.23);
    const brake = gentle ? 0 : 1-fade(t-this.brakedAt,0,0.32);
    const tool = slide ? 0 : this.partner ? (sim.coopMode ? sim.p2ToolSwing : 0) : sim.toolSwing;
    const action = actionPose(tool,!this.partner && sim.activeHero==="john");
    const hip = left.position.y;
    const legLength = 2*left.length;
    const stride = wave*moving*(0.115+0.144*run)*amount;
    let side = stride*this.across*0.49;
    let front = stride*this.along;
    let riseL = Math.max(0,swing)*moving*(0.08+0.145*run)*amount;
    let riseR = Math.max(0,-swing)*moving*(0.08+0.145*run)*amount;
    let compress = 0.13*crouch+0.09*brake;
    let pitch = 0.16*run*this.along-0.18*brake+0.2*crouch;
    let roll = -0.13*this.across*run+wave*moving*0.026;
    let arms = 0.10*moving;
    let sweep = front*2.35;
    let raise = 0;
    let toe = 0;

    if (slide) {
      const lip = fade(sim.iceSlideProgress,0.80,1);
      const tuck = fade(sim.iceSlideProgress,0,0.33)*(1-lip);
      front = (0.06+0.07*tuck)*amount;
      riseL = riseR = side = 0;
      compress = (0.07+0.115*tuck)*(1-lip)*amount;
      pitch = 0.19+0.29*tuck-0.32*lip;
      roll = 0.11*Math.sin(sim.iceSlideProgress*Math.PI*3)*(1-lip);
      arms = 0.91+0.48*lip;
      sweep = 0.2;
      raise = 0.48*tuck-1.64*lip;
    } else if (air) {
      const ascent = fade(vy,-3,8);
      const tuck = fade(height,0,0.9);
      front = (0.11+0.09*ascent)*amount;
      side = 0;
      riseL = (0.05+0.17*ascent)*tuck*amount;
      riseR = (0.065+0.09*(1-ascent))*tuck*amount;
      compress = 0;
      pitch = 0.2-0.32*ascent;
      roll = 0;
      arms = 0.85+0.32*(1-ascent);
      sweep = -0.42;
      raise = -0.65-1.02*ascent;
      toe = 0.27*tuck*amount;
    } else if (ice) {
      side = 0;
      front = 0.17*wave*moving*amount;
      riseL *= 0.46;
      riseR *= 0.46;
      compress += 0.08*moving*amount;
      pitch = 0.26*moving;
      roll = (0.17*wave-0.17*this.across)*moving;
      arms = 1.12*moving;
      sweep = 0.3*wave*moving;
    } else if (brake>0) {
      front = 0.19*brake;
      side = 0;
      riseL = riseR = 0;
      arms = 0.67*brake;
      sweep = 0.33*brake;
    }

    pitch = pitch*amount+action.lean;
    roll *= amount;
    // Pivot the coat about the hips. Cancel that rotation in each hip before
    // solving the knees so the supporting foot stays on the ground.
    this.lean.set(pitch,0,roll,"YXZ");
    this.undo.setFromEuler(this.lean);
    this.offset.set(0,hip,0).applyQuaternion(this.undo).negate();
    this.offset.y += hip;
    this.offset.applyAxisAngle(T.Object3D.DEFAULT_UP,body.rotation.y);
    this.undo.invert();
    // Banking raises one hip and lowers the other by the same amount.
    const bank = right.position.x*Math.sin(roll)*Math.cos(pitch);
    const down = Math.sqrt(legLength**2-front**2-side**2)-compress-Math.abs(bank);
    body.position.y = (slide ? height : floor+height)+0.114+down-hip+action.hop;
    body.position.add(this.offset);
    body.rotation.x = pitch;
    body.rotation.z = roll;
    left.place(side,down-bank-riseL,front,toe+riseL*0.8,this.undo);
    right.place(-side,down+bank-riseR,-front,toe+riseR*0.8,this.undo);
    freeArm.rotation.set((raise+sweep)*amount,0,arms ? -arms*amount : 0);
    const carry = slide ? raise-sweep : 0.52*raise-0.46*sweep;
    toolArm.rotation.set(-0.35+(tool ? action.arm : carry*amount),0,tool ? 0 : arms*amount);
    return puff && !gentle;
  }
}
