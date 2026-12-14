import type { ElementKind, Impact, Shot } from "./game";
import type { Point } from "./data";

const styles = {
  metal:   { color: "#ffcc45", count: 12, trail: 0.18, gravity: 240 },
  ghost:   { color: "#cb92ff", count: 8,  trail: 0.35, gravity: -140 },
  water:   { color: "#57dfff", count: 6,  trail: 0.12, gravity: 420 },
  fire:    { color: "#ff873d", count: 16, trail: 0.30, gravity: -210 },
  gust:    { color: "#82ffca", count: 10, trail: 0.22, gravity: -65 },
  psychic: { color: "#f899ff", count: 10, trail: 0.28, gravity: -80 },
  meteor:  { color: "#9dbaff", count: 14, trail: 0.18, gravity: 340 },
  bubble:  { color: "#98fff2", count: 8,  trail: 0.25, gravity: -165 }
};

const budgets = [
  { limit: 60,  dpr: 1,   interval: 0.066, density: 0.38 },
  { limit: 150, dpr: 1.5, interval: 0.035, density: 0.65 },
  { limit: 250, dpr: 2,   interval: 0.022, density: 1 }
];

export class EffectsQuality {
  private level = 2;
  private seconds = 0;
  private frames = 0;
  private fastWindows = 0;
  get budget() { return budgets[this.level]; }

  // Use full active seconds, ignoring page switches and the first frame after a pause.
  sample(delta: number): boolean {
    if (delta <= 0 || delta > 0.25) {
      this.frames = this.seconds = this.fastWindows = 0;
      return false;
    }
    this.frames++;
    this.seconds += delta;
    if (this.seconds < 1) return false;
    const fps = this.frames / this.seconds;
    this.frames = this.seconds = 0;
    this.fastWindows = fps >= 56 ? this.fastWindows + 1 : 0;
    if (fps < 45 && this.level > 0) this.level--;
    else if (this.fastWindows >= 5 && this.level < budgets.length - 1) this.level++;
    else return false;
    this.fastWindows = 0;
    return true;
  }
}

interface Particle extends Point {
  vx: number; vy: number; age: number; life: number; angle: number; size: number;
  kind: ElementKind; color: string; trail: boolean;
}

// Positions are sampled from actual shots, including turns, returns and the fireball arc.
// All decorative randomness stays outside ArenaGame's seeded simulation.
export class BattleParticles {
  private pool: Particle[] = [];
  private count = 0;
  private sampleTime = 0;
  reset(): void { this.count = this.sampleTime = 0; }

  private spawn(kind: ElementKind, x: number, y: number, angle: number, speed: number,
                size: number, life: number, color: string, trail: boolean): void {
    const index = this.count++;
    const p = this.pool[index] ??= { x, y, vx: 0, vy: 0, angle, size, age: 0, life, kind, color, trail };
    p.x = x; p.y = y; p.vx = Math.cos(angle) * speed; p.vy = Math.sin(angle) * speed;
    p.angle = angle; p.age = 0; p.life = life; p.size = size; p.kind = kind; p.color = color; p.trail = trail;
  }

  update(dt: number, shots: readonly Shot[], impacts: readonly Impact[], budget: EffectsQuality["budget"]): void {
    this.count = Math.min(this.count, budget.limit);
    for (let i = this.count - 1; i >= 0; i--) {
      const p = this.pool[i];
      p.age += dt;
      if (p.age >= p.life) {
        this.pool[i] = this.pool[--this.count]; this.pool[this.count] = p;
        continue;
      }
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (!p.trail) p.vy += styles[p.kind].gravity * dt;
    }
    for (const hit of impacts) {
      const kind = hit.result === "block" ? "meteor" : hit.element;
      const style = styles[kind];
      const big = hit.result === "defeat" || hit.result === "break";
      const amount = Math.ceil(style.count * budget.density * (big ? 1.6 : hit.companion ? 0.6 : 1));
      for (let i = 0; i < amount && this.count < budget.limit; i++) {
        const angle = (i + Math.random()) * Math.PI * 2 / amount;
        const speed = (65 + Math.random() * 115) * (big ? 1.35 : 1);
        this.spawn(kind, hit.x, hit.y - (big ? 26 : 10), angle, speed, 3 + Math.random() * (big ? 7 : 4),
          (big ? 0.44 : 0.22) + Math.random() * 0.12, i % 3 ? style.color : "#fffce6", false);
      }
    }
    this.sampleTime += dt;
    if (this.sampleTime < budget.interval) return;
    this.sampleTime %= budget.interval;
    for (const shot of shots) {
      if (this.count >= budget.limit * 0.7) break; // Reserve space for hits.
      const kind = shot.kind;
      if (!shot.ally || !kind || kind === "pellet") continue;
      let { x, y } = shot;
      const angle = Math.atan2(shot.vy, shot.vx);
      if (kind === "fire") y -= Math.sin(Math.PI * (shot.age ?? 0) / (shot.duration ?? 0.68)) * 85;
      if (kind === "metal" && shot.from) {
        const r = Math.hypot(x - shot.from.x, y - shot.from.y);
        const a = angle + (Math.random() * 2 - 1) * (shot.spread ?? 0.58);
        x = shot.from.x + Math.cos(a) * r; y = shot.from.y + Math.sin(a) * r;
      }
      this.spawn(kind, x, y, angle, 0, kind === "ghost" || kind === "fire" ? 9 : 5,
        styles[kind].trail, shot.returning ? "#e2fff7" : styles[kind].color, true);
    }
  }

  draw(ctx: CanvasRenderingContext2D): void {
    for (let i = 0; i < this.count; i++) {
      const p = this.pool[i], fade = 1 - p.age / p.life, r = p.size * (0.35 + fade * 0.65);
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle);
      ctx.globalAlpha = fade * (p.trail ? 0.52 : 1);
      ctx.strokeStyle = ctx.fillStyle = p.color; ctx.lineWidth = 1.6;
      ctx.beginPath();
      switch (p.kind) {
        case "metal":
          ctx.moveTo(-2 * r, 0); ctx.lineTo(0, -r * 0.35); ctx.lineTo(r, 0); ctx.lineTo(0, r * 0.35);
          ctx.fill(); break;
        case "ghost":
          ctx.globalAlpha *= 0.7;
          ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#f4e7ff"; ctx.fillRect(0, -r / 3, r / 2, r / 2); break;
        case "water":
          ctx.ellipse(0, 0, r * 1.35, r * 0.55, 0, 0, Math.PI * 2); ctx.fill(); break;
        case "fire":
          ctx.moveTo(-r * 1.6, 0); ctx.quadraticCurveTo(r, -r * 1.5, r, 0);
          ctx.quadraticCurveTo(r, r * 1.5, -r * 1.6, 0); ctx.fill();
          ctx.fillStyle = "#ffe177"; ctx.fillRect(0, -r / 4, r / 2, r / 2); break;
        case "gust":
          ctx.moveTo(-r * 2, r); ctx.quadraticCurveTo(r, -r, 2 * r, 0); ctx.stroke(); break;
        case "psychic":
          ctx.rotate(p.age * 5);
          for (let j = 0; j < 4; j++) { ctx.lineTo(r, 0); ctx.lineTo(r * 0.24, r * 0.24); ctx.rotate(Math.PI / 2); }
          ctx.fill(); break;
        case "meteor":
          ctx.rotate(p.age * 7); ctx.fillRect(-r, -r * 0.6, r * 1.8, r * 1.2);
          ctx.strokeStyle = "#e6eeff"; ctx.strokeRect(-r, -r * 0.6, r * 1.8, r * 1.2); break;
        case "bubble":
          ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = "#fff"; ctx.fillRect(-r / 2, -r / 2, r / 3, r / 3); break;
      }
      ctx.restore();
    }
  }
}
