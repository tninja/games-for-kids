import { COVER, type ArtId, type Point, type Rect } from "./data";

export type StageId = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
export type EnemyRole = "chaser" | "shooter" | "charger" | "guard";
export type GoalKind = "defeat" | "rescue" | "collect" | "lantern" | "beacon";
export interface Stage {
  id: StageId; name: string; subtitle: string; symbol: string;
  theme: "meadow" | "woods" | "quarry" | "ember" | "sky" | "orchard" | "foundry" | "marsh" | "cliffs" | "aurora";
  colors: { ground: string; edge: string; line: string; stone: string; leaf: string; accent: string };
  cover: readonly Rect[];
  boss: { art: ArtId; name: string; style: "punch" | "haunt" | "quake" | "eruption" | "water" | "acid" | "meteor" | "tide" | "cyclone" | "mirage" };
  enemies: readonly EnemyRole[];
  enemyArt: Partial<Record<EnemyRole, ArtId>>;
  strength: number;
  goal: { kind: GoalKind; label: string; count: number; points: readonly Point[] };
}

export const STAGES: readonly Stage[] = [
  {
    id: 0, name: "Meadow Camp", subtitle: "Your first trainer badge", symbol: "\u2740", theme: "meadow",
    colors: { ground: "#42795a", edge: "#305947", line: "#c8e2af", stone: "#b0bda0", leaf: "#638e63", accent: "#ffd56a" },
    cover: COVER, boss: { art: "machamp", name: "Machamp", style: "punch" },
    enemies: ["chaser", "shooter", "charger", "guard"], enemyArt: { shooter: "appletun" }, strength: 1,
    goal: { kind: "defeat", label: "Clear 12 challengers", count: 12, points: [] }
  },
  {
    id: 1, name: "Moonlit Woods", subtitle: "Find friends among the trees", symbol: "\u263D", theme: "woods",
    colors: { ground: "#34465d", edge: "#202e46", line: "#bcaee2", stone: "#767e9c", leaf: "#73618a", accent: "#c6a0ff" },
    cover: [{ x: 205, y: 205, w: 85, h: 100 }, { x: 710, y: 205, w: 85, h: 100 }, { x: 330, y: 360, w: 90, h: 65 }, { x: 580, y: 360, w: 90, h: 65 }],
    boss: { art: "duskull", name: "Duskull", style: "haunt" },
    enemies: ["chaser", "shooter", "shooter", "charger"], enemyArt: { chaser: "spewpa", shooter: "araquanid" }, strength: 1.04,
    goal: { kind: "rescue", label: "Help 2 lost friends", count: 2, points: [{ x: 135, y: 445 }, { x: 865, y: 180 }] }
  },
  {
    id: 2, name: "Crystal Quarry", subtitle: "Golden waves and glittering paths", symbol: "\u25C6", theme: "quarry",
    colors: { ground: "#6f6858", edge: "#464d4e", line: "#e6d5a9", stone: "#afb7a9", leaf: "#9a936d", accent: "#9beaff" },
    cover: [{ x: 220, y: 185, w: 155, h: 60 }, { x: 625, y: 185, w: 155, h: 60 }, { x: 220, y: 365, w: 95, h: 100 }, { x: 685, y: 365, w: 95, h: 100 }],
    boss: { art: "steelix", name: "Radiant Steelix", style: "quake" },
    enemies: ["guard", "guard", "charger", "shooter"], enemyArt: { guard: "metagross" }, strength: 1.1,
    goal: { kind: "collect", label: "Gather 4 crystals", count: 4, points: [{ x: 120, y: 135 }, { x: 875, y: 140 }, { x: 120, y: 500 }, { x: 870, y: 500 }] }
  },
  {
    id: 3, name: "Ember Ruins", subtitle: "Light the old lanterns", symbol: "\u2668", theme: "ember",
    colors: { ground: "#78504b", edge: "#472d39", line: "#f5c591", stone: "#b08a75", leaf: "#ae704f", accent: "#ffb080" },
    cover: [{ x: 235, y: 240, w: 100, h: 110 }, { x: 665, y: 240, w: 100, h: 110 }, { x: 445, y: 285, w: 110, h: 65 }],
    boss: { art: "darmanitan", name: "Darmanitan", style: "eruption" },
    enemies: ["shooter", "charger", "shooter", "guard"], enemyArt: { shooter: "darmanitan" }, strength: 1.14,
    goal: { kind: "lantern", label: "Light 3 lanterns", count: 3, points: [{ x: 145, y: 445 }, { x: 500, y: 230 }, { x: 855, y: 445 }] }
  },
  {
    id: 4, name: "Sky Temple", subtitle: "Earn the final sky badge", symbol: "\u2736", theme: "sky",
    colors: { ground: "#507d8e", edge: "#294c67", line: "#c4f5ff", stone: "#adc9cc", leaf: "#89bbbd", accent: "#a5efff" },
    cover: [{ x: 220, y: 205, w: 85, h: 155 }, { x: 695, y: 205, w: 85, h: 155 }, { x: 445, y: 315, w: 110, h: 60 }],
    boss: { art: "greninja", name: "Greninja", style: "water" },
    enemies: ["charger", "guard", "shooter", "chaser"], enemyArt: { charger: "greninja", shooter: "spewpa" }, strength: 1.2,
    goal: { kind: "beacon", label: "Charge 2 sky beacons", count: 2, points: [{ x: 130, y: 310 }, { x: 870, y: 310 }] }
  },
  {
    id: 5, name: "Orchard Hollow", subtitle: "Follow the golden apple trail", symbol: "\u274B", theme: "orchard",
    colors: { ground: "#567143", edge: "#344a36", line: "#f1de9b", stone: "#a7b478", leaf: "#769c51", accent: "#ffd479" },
    cover: [{ x: 230, y: 220, w: 90, h: 85 }, { x: 680, y: 220, w: 90, h: 85 }, { x: 350, y: 365, w: 90, h: 60 }, { x: 560, y: 365, w: 90, h: 60 }],
    boss: { art: "appletun", name: "Appletun", style: "acid" },
    enemies: ["shooter", "chaser", "charger", "shooter"], enemyArt: { shooter: "appletun", chaser: "spewpa" }, strength: 1.12,
    goal: { kind: "collect", label: "Gather 5 golden apples", count: 5, points: [{ x: 120, y: 140 }, { x: 880, y: 140 }, { x: 120, y: 500 }, { x: 880, y: 500 }, { x: 500, y: 300 }] }
  },
  {
    id: 6, name: "Meteor Foundry", subtitle: "Power up the star engines", symbol: "\u2715", theme: "foundry",
    colors: { ground: "#505d72", edge: "#2b354b", line: "#c8d8f1", stone: "#a0aec8", leaf: "#788ba6", accent: "#bacbff" },
    cover: [{ x: 240, y: 190, w: 110, h: 90 }, { x: 650, y: 190, w: 110, h: 90 }, { x: 240, y: 370, w: 110, h: 90 }, { x: 650, y: 370, w: 110, h: 90 }],
    boss: { art: "metagross", name: "Metagross", style: "meteor" },
    enemies: ["guard", "shooter", "charger", "guard"], enemyArt: { guard: "metagross", shooter: "spewpa" }, strength: 1.16,
    goal: { kind: "beacon", label: "Charge 3 star engines", count: 3, points: [{ x: 145, y: 310 }, { x: 855, y: 310 }, { x: 500, y: 275 }] }
  },
  {
    id: 7, name: "Bubble Marsh", subtitle: "Help friends across the reeds", symbol: "\u25CB", theme: "marsh",
    colors: { ground: "#406f73", edge: "#23464f", line: "#b1e7dc", stone: "#8ab9ab", leaf: "#5c9e84", accent: "#9bf0ed" },
    cover: [{ x: 390, y: 220, w: 220, h: 45 }, { x: 235, y: 330, w: 80, h: 50 }, { x: 685, y: 330, w: 80, h: 50 }],
    boss: { art: "araquanid", name: "Araquanid", style: "tide" },
    enemies: ["shooter", "chaser", "shooter", "charger"], enemyArt: { shooter: "araquanid", chaser: "spewpa" }, strength: 1.18,
    goal: { kind: "rescue", label: "Help 3 marsh friends", count: 3, points: [{ x: 145, y: 150 }, { x: 855, y: 150 }, { x: 500, y: 390 }] }
  },
  {
    id: 8, name: "Storm Cliffs", subtitle: "Face the soaring challengers", symbol: "\u224B", theme: "cliffs",
    colors: { ground: "#697b83", edge: "#3c5364", line: "#d8efdf", stone: "#b5c8be", leaf: "#89a8a1", accent: "#9ef3d0" },
    cover: [{ x: 200, y: 190, w: 120, h: 55 }, { x: 680, y: 190, w: 120, h: 55 }, { x: 320, y: 345, w: 90, h: 95 }, { x: 590, y: 345, w: 90, h: 95 }],
    boss: { art: "salamence", name: "Salamence", style: "cyclone" },
    enemies: ["charger", "shooter", "chaser", "guard"], enemyArt: { charger: "salamence", shooter: "araquanid" }, strength: 1.2,
    goal: { kind: "defeat", label: "Clear 15 cliff challengers", count: 15, points: [] }
  },
  {
    id: 9, name: "Aurora Garden", subtitle: "Light the final constellation", symbol: "\u2727", theme: "aurora",
    colors: { ground: "#625477", edge: "#35334f", line: "#ebd0ed", stone: "#b6a7c8", leaf: "#9a87b5", accent: "#f2b7ff" },
    cover: [{ x: 235, y: 210, w: 85, h: 155 }, { x: 680, y: 210, w: 85, h: 155 }, { x: 395, y: 370, w: 70, h: 65 }, { x: 535, y: 370, w: 70, h: 65 }],
    boss: { art: "espathra", name: "Espathra", style: "mirage" },
    enemies: ["shooter", "charger", "guard", "chaser"], enemyArt: { shooter: "araquanid", guard: "metagross", chaser: "spewpa" }, strength: 1.24,
    goal: { kind: "lantern", label: "Light 3 star lanterns", count: 3, points: [{ x: 130, y: 335 }, { x: 870, y: 335 }, { x: 500, y: 280 }] }
  }

];

export function stage(id: number = 0): Stage { return STAGES.find(item => item.id === id) ?? STAGES[0]; }
