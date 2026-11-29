import type { HeroId, Point, Rect } from "./data";

export interface CrystalPillar extends Point {
  id: number;
  rect: Rect;
  broken: boolean;
}

// Pillars are separate from the four collectible bonus crystals.
// Keep the central lane and both outer routes open around each pillar.
export const QUARRY_PILLARS: readonly Point[] = [
  { x: 500, y: 310 }, { x: 140, y: 310 }, { x: 860, y: 310 }
];
export const CRYSTAL_POWER_SECONDS = 10;
export const CRYSTAL_BURST_RADIUS = 155;
export const CRYSTAL_POWER_NAMES: Record<HeroId, string> = {
  steelix: "Golden triple sweep",
  duskull: "Spirit swarm",
  greninja: "Returning star storm",
  darmanitan: "Giant fire blooms",
  salamence: "Sweeping sky blades",
  espathra: "Spiral star bloom",
  metagross: "Falling star volley",
  araquanid: "Bubble parade"
};
