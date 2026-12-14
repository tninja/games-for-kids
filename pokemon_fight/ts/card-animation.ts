import type { Actor } from "./game";
import { clamp } from "./physics";

interface Pose { x: number; y: number; lean: number; lift: number; time: number; hurt: number; impactTime: number }

// Transform the printed card around its center. Its shadow, status marks and hit circle stay put.
export class CardMotion {
  private poses = new WeakMap<Actor, Pose>();
  apply(ctx: CanvasRenderingContext2D, actor: Actor, time: number, centerY: number): void {
    let pose = this.poses.get(actor);
    if (!pose || time < pose.time) {
      pose = { x: actor.x, y: actor.y, time, lean: 0, lift: 0, hurt: 0, impactTime: -1 };
      this.poses.set(actor, pose);
    }
    const dt = time - pose.time;
    if (dt > 0) {
      const ease = 1 - Math.exp(-dt * 14);
      pose.lean += (clamp((actor.x - pose.x) / (dt * 195), -1, 1) - pose.lean) * ease;
      pose.lift += (clamp((actor.y - pose.y) / (dt * 195), -1, 1) - pose.lift) * ease;
      pose.x = actor.x; pose.y = actor.y; pose.time = time;
    }
    const t = clamp((0.3 - (actor.attackTime ?? 0)) / 0.18, 0, 1);
    const punch = Math.sin(t * Math.PI) * (1.35 - t);
    const angle = actor.aim ?? 0;
    if (actor.hurt > pose.hurt) pose.impactTime = time;
    pose.hurt = actor.hurt;
    const flinch = Math.max(0, 1 - (time - pose.impactTime) / 0.12);
    ctx.translate(actor.x + Math.cos(angle) * punch * 8, centerY + Math.sin(angle) * punch * 6 + pose.lift * 2);
    ctx.rotate(pose.lean * 0.095 + Math.cos(angle) * punch * 0.055 - flinch * 0.04);
    ctx.scale(1 + punch * 0.055, 1 + punch * 0.045 - flinch * 0.035);
    ctx.translate(-actor.x, -centerY);
  }
}

export function foil(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, time: number): void {
  const slide = (time % 3.6) / 1.2;
  if (slide > 1) return;
  ctx.save();
  ctx.translate(x - width * 0.55 + slide * width * 2.1, y);
  ctx.transform(1, 0, -0.45, 1, 0, 0);
  ctx.fillStyle = "#9afffd2e"; ctx.fillRect(0, 0, width * 0.14, height);
  ctx.fillStyle = "#ffffff59"; ctx.fillRect(width * 0.14, 0, width * 0.08, height);
  ctx.fillStyle = "#ffb1f838"; ctx.fillRect(width * 0.22, 0, width * 0.09, height);
  ctx.fillStyle = "#fff3ae4d"; ctx.fillRect(width * 0.36, 0, width * 0.035, height);
  ctx.restore();
}
