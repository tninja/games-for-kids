import { type HeroId, type Point } from "./data";
import { distance } from "./physics";

export const INTRO_SECONDS = 2;
export const SUPER_SECONDS = 18;
export const FORMS = {
  steelix:    { name: "Golden Titan", move: "Titan Earthquake", note: 196 },
  duskull:    { name: "Ghost King", move: "Phantom Army", note: 330 },
  greninja:   { name: "Water Master", move: "Ocean Shuriken", note: 587 },
  darmanitan: { name: "Volcano King", move: "Volcanic Festival", note: 147 },
  salamence:  { name: "Storm Dragon", move: "Dragon Hurricane", note: 247 },
  espathra:   { name: "Psychic Queen", move: "Cosmic Pulse", note: 494 },
  metagross:  { name: "Meteor Titan", move: "Meteor Rain", note: 165 },
  araquanid:  { name: "Bubble Emperor", move: "Bubble Kingdom", note: 392 }
};

export interface Strike extends Point {
  radius: number; wait: number; delay: number; damage: number;
}
export class Evolution {
  energy = 0;
  intro = 0;
  active = 0;
  used = false;
  stars: Point[] = [];
  strikes: Strike[] = [];
  private nextStar = 10;
  private direction = 0;
  private lastTrick = -10;
  private easyStar = false;

  gain(amount: number): void {
    if (!this.used) this.energy = Math.min(100, this.energy + amount);
  }
  trick(time: number): void {
    if (time - this.lastTrick < 8) return;
    this.lastTrick = time;
    this.gain(10);
  }

  // Stars cannot be vacuumed up by standing still. Put them within a short,
  // unobstructed walk and keep stale offscreen stars from filling the arena.
  collect(time: number, origin: Point, easyBoss: boolean, reachable: (p: Point) => boolean): boolean {
    if (this.used || this.energy === 100) { this.stars.length = 0; return false; }
    const bonus = easyBoss && !this.easyStar;
    if (time >= this.nextStar || bonus) {
      if (bonus) this.easyStar = true;
      else this.nextStar = time + 13;
      for (let i = 0; i < 16; i++) {
        const angle = (this.direction + i) * Math.PI / 8;
        const radius = bonus ? 80 : 124;
        const spot = { x: origin.x + Math.cos(angle) * radius, y: origin.y + Math.sin(angle) * radius };
        if (!reachable(spot) || this.stars.some(star => distance(spot, star) < 68)) continue;
        this.stars.push(spot);
        if (this.stars.length > 3) this.stars.shift();
        this.direction += 7;
        break;
      }
    }
    const index = this.stars.findIndex(star => distance(origin, star) < 37);
    if (index < 0) return false;
    this.stars.splice(index, 1);
    this.gain(15);
    return true;
  }

  start(): void {
    this.used = true; this.energy = 0; this.intro = INTRO_SECONDS;
    this.stars.length = 0;
  }

  // One cast may have several separately timed hits. Snapshot only coordinates.
  unleash(id: HeroId, player: Point, targets: Point[]): void {
    this.intro = 0; this.active = SUPER_SECONDS;
    const add = (point: Point, radius: number, delay: number, damage: number): void => {
      this.strikes.push({ x: point.x, y: point.y, radius, wait: delay, delay, damage });
    };
    switch (id) {
      case "steelix":
        for (let i = 0; i < 3; i++) add(player, 190 + i * 70, 0.12 + i * 0.36, 38);
        break;
      case "espathra":
        for (let i = 0; i < 3; i++) add(player, 330, 0.1 + i * 0.48, 32);
        break;
      case "salamence":
        for (let i = 0; i < 6; i++) add(player, 370, 0.1 + i * 0.38, 17);
        break;
      case "darmanitan":
      case "metagross":
        for (let i = 0; i < (id === "metagross" ? 5 : 4); i++) {
          add(targets[i % targets.length], id === "metagross" ? 96 : 105, 0.32 + i * 0.27, id === "metagross" ? 27 : 26);
        }
        break;
      case "araquanid":
        for (let i = 0; i < 5; i++) add(player, 350, 0.1 + i * 0.8, 20);
        break;
      // Phantom Army and Ocean Shuriken use actual moving projectiles.
      case "duskull": case "greninja": break;
    }
  }
}
