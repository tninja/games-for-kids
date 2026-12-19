import * as T from "three";
import { fade } from "./symphony";
import type { ChristmasFpsSimulation } from "./game";

const poses = ["Wave","High five","Hug","Snowball"] as const;

interface Player {
  body: T.Group;
  head: T.Group;
  inside: T.Group;
  outside: T.Group;
}

export function canPose(sim: ChristmasFpsSimulation): boolean {
  return sim.photoMode && !sim.saberRideActive && (sim.phase==="explore" || sim.phase==="grinch_showdown");
}

function turn(body: T.Group, yaw: number, amount: number): void {
  const delta = yaw-body.rotation.y;
  body.rotation.y += Math.atan2(Math.sin(delta),Math.cos(delta))*amount;
}

// Positions are visual only. Both the photo orbit and the finale stage leave
// movement, collisions and the two players' real snowball launchers untouched.
export class BrotherPoses {
  private choice = 0;
  private since = 0;
  readonly ball = new T.Mesh(new T.SphereGeometry(0.115,14,10),
    new T.MeshStandardMaterial({color:0xf7fcff,roughness:0.96}));
  private readonly landing = new T.Vector3();

  constructor(private first: Player, private second: Player, scene: T.Scene) {
    this.ball.name = "Photo snowball";
    this.ball.visible = false;
    scene.add(this.ball);
  }

  get label() { return poses[this.choice]; }

  cycle(sim: ChristmasFpsSimulation): void {
    if (!canPose(sim) || sim.emoteTimer>0) return;
    this.choice = (this.choice+1)%poses.length;
    this.since = sim.elapsed;
  }

  resetArms(): void {
    for (const player of [this.first,this.second]) {
      player.inside.position.z = 0;
      player.inside.rotation.set(0,0,0);
      player.outside.rotation.set(0,0,0);
    }
  }

  update(sim: ChristmasFpsSimulation, beat: number, still: boolean): boolean {
    this.ball.visible = false;
    const photo = canPose(sim);
    if (!photo) this.choice = 0;
    const a = this.first.body, b = this.second.body;
    if (!a.visible || !b.visible || sim.emoteTimer>0 || sim.saberRideActive) return false;

    if (photo) {
      const t = Math.max(0,sim.elapsed-this.since);
      a.rotation.z = b.rotation.z = 0;
      if (this.label==="High five") {
        const clap = still ? 1 : fade(t%3,0,0.48)*(1-fade(t%3,2.42,3));
        this.highFive(clap);
      } else if (this.label==="Hug") {
        this.hug(still ? 1 : fade(t,0,0.58));
      } else if (this.label==="Snowball") {
        this.toss(still ? 0 : t);
      }
    } else if (!still && sim.phase==="tree_finale") {
      const embrace = fade(beat,16,18)*(1-fade(beat,20,22));
      if (embrace>0) this.hug(embrace);
    } else if (!still && sim.phase==="explore" && sim.celebrationTime>0 &&
        !sim.toolSwing && !sim.p2ToolSwing && !sim.jumpY && !sim.p2JumpY && !sim.p2Moving) {
      const distance = a.position.distanceTo(b.position);
      if (distance<0.45 || distance>3.3 || Math.abs(a.position.y-b.position.y)>0.3) return false;
      const t = 1.65-sim.celebrationTime;
      this.highFive(fade(t,0,0.48)*(1-fade(t,0.99,1.65)));
      return true;
    }
    return false;
  }

  // Axis from the first player to the second, regardless of camera yaw.
  private stage(spacing: number, yaw: number, amount: number): void {
    const a = this.first.body, b = this.second.body;
    const dx = b.position.x-a.position.x, dz = b.position.z-a.position.z;
    const angle = Math.atan2(-dz,dx);
    const move = (Math.hypot(dx,dz)-spacing)*amount*0.5;
    const level = (b.position.y-a.position.y)*amount*0.5;
    a.position.x += Math.cos(angle)*move;
    a.position.z -= Math.sin(angle)*move;
    a.position.y += level;
    b.position.x -= Math.cos(angle)*move;
    b.position.z += Math.sin(angle)*move;
    b.position.y -= level;
    turn(a,angle+yaw,amount);
    turn(b,angle-yaw,amount);
  }

  private highFive(amount: number): void {
    this.stage(0.94,1.49,amount);
    for (const p of [this.first,this.second]) {
      const first = p===this.first;
      p.body.rotation.z *= 1-amount;
      p.outside.rotation.z *= 1-amount;
      p.outside.rotation.x = T.MathUtils.lerp(p.outside.rotation.x,first ? -2.08 : -2.29,amount);
      p.inside.rotation.x = T.MathUtils.lerp(p.inside.rotation.x,0.33,amount);
      p.head.rotation.y += (first ? -1 : 1)*0.56*amount;
    }
  }

  private hug(amount: number): void {
    this.stage(0.765,0.11,amount);
    for (const p of [this.first,this.second]) {
      const first = p===this.first;
      const sign = first ? 1 : -1;
      p.inside.position.z = (first ? -0.1 : 0.14)*amount;
      p.inside.rotation.x = T.MathUtils.lerp(p.inside.rotation.x,first ? 1.65 : -1.48,amount);
      p.inside.rotation.z = sign*0.69*amount;
      p.outside.rotation.x = T.MathUtils.lerp(p.outside.rotation.x,-0.68,amount);
      p.outside.rotation.z = T.MathUtils.lerp(p.outside.rotation.z,sign*0.26,amount);
      p.head.rotation.z = T.MathUtils.lerp(p.head.rotation.z,-sign*0.16,amount);
      p.head.rotation.y = -sign*amount*0.18;
    }
  }

  private toss(t: number): void {
    this.stage(1.78,1.08,1);
    const half = 1.56;
    const pass = t%half;
    const forward = t%(2*half)<half;
    const from = forward ? this.first : this.second;
    const to = forward ? this.second : this.first;
    const windup = fade(pass,0.12,0.49);
    const flight = T.MathUtils.clamp((pass-0.49)/0.82,0,1);
    const follow = fade(pass,0.49,0.85);
    const recoil = Math.sin(Math.PI*fade(pass,1.31,half));
    for (const player of [this.first,this.second]) {
      player.inside.rotation.x = -0.46;
      player.outside.rotation.set(-1.55,0,0);
      player.head.rotation.y = (player===this.first ? -1 : 1)*0.26;
      player.head.rotation.x -= 0.26*Math.sin(Math.PI*flight);
    }
    from.outside.rotation.x -= 0.98*windup*(1-follow);
    to.outside.rotation.x += recoil*0.45;
    // Hold the ball just above each mitten. During flight the release point
    // stays fixed even as the throwing arm follows through.
    const hand = (player: Player, target: T.Vector3, angle: number) => {
      const length = player===this.first ? 0.52 : 0.48;
      target.set(0,-length*Math.cos(angle)+0.17,-length*Math.sin(angle));
      player.body.localToWorld(target.add(player.outside.position));
    };
    this.ball.visible = true;
    hand(from,this.ball.position,-1.55-0.98*windup);
    hand(to,this.landing,to.outside.rotation.x);
    this.ball.position.lerp(this.landing,flight);
    this.ball.position.y += 2.9*flight*(1-flight);
  }
}
