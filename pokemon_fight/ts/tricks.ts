import type { Point } from "./data";
import type { StageId } from "./stages";

export type TrickKind = "berries" | "magnet" | "spring" | "vent" | "mirror";
export interface AdventureTrick extends Point {
  id: number; kind: TrickKind; cooldown: number; active: number; occupied: boolean;
}
export interface TrickSpec {
  kind: TrickKind; name: string; symbol: string; color: string;
  hint: string; cooldown: number; duration: number; range: number; points: readonly Point[];
}

const TRICKS: Partial<Record<StageId, TrickSpec>> = {
  5: { kind: "berries", name: "Berry basket", symbol: "\u2665", color: "#ffd479", cooldown: 24, duration: 0.8, range: 150,
    hint: "Walk onto a Berry basket for two hearts and a clean patch away from slime.", points: [{ x: 145, y: 350 }, { x: 855, y: 350 }] },
  6: { kind: "magnet", name: "Magnet pad", symbol: "\u2229", color: "#bacbff", cooldown: 20, duration: 1, range: 200,
    hint: "Walk onto a Magnet pad to gather nearby rivals and crack their shields.", points: [{ x: 145, y: 400 }, { x: 855, y: 400 }] },
  7: { kind: "spring", name: "Bubble spring", symbol: "\u25CB", color: "#9bf0ed", cooldown: 22, duration: 5, range: 140,
    hint: "Walk onto a Bubble spring for a shield and a circle that catches enemy shots. Dodge ground marks!", points: [{ x: 145, y: 310 }, { x: 855, y: 310 }] },
  8: { kind: "vent", name: "Tailwind vent", symbol: "\u224B", color: "#9ef3d0", cooldown: 20, duration: 6, range: 160,
    hint: "Walk onto a Tailwind vent to run faster and blow nearby rivals away.", points: [{ x: 145, y: 330 }, { x: 855, y: 330 }] },
  9: { kind: "mirror", name: "Aurora mirror", symbol: "\u25C7", color: "#f2b7ff", cooldown: 24, duration: 5, range: 140,
    hint: "Walk onto an Aurora mirror to turn enemy shots into friendly spirals. Dodge ground marks!", points: [{ x: 145, y: 430 }, { x: 855, y: 430 }] }
};

export function adventureTrick(stage: StageId): TrickSpec | undefined { return TRICKS[stage]; }
