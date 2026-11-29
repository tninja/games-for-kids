import type { HeroId, Point } from "./data";

export type SpecialSound = `special-${HeroId}`;
export interface SpecialCast extends Point {
  hero: HeroId; source: number; companion: boolean;
  origin: Point; target: Point; angle: number; radius: number; life: number; duration: number;
}
export interface SpecialSoundProfile {
  notes: readonly number[]; wave: OscillatorType; spacing: number; duration: number; sweep: number;
}
export const SPECIAL_SECONDS = 1.6;
export const SPECIAL_SOUNDS: Record<HeroId, SpecialSoundProfile> = {
  steelix: { notes: [196, 147, 294, 392], wave: "triangle", spacing: 0.1, duration: 0.22, sweep: 0.5 },
  duskull: { notes: [330, 494, 660, 494, 880], wave: "sine", spacing: 0.1, duration: 0.3, sweep: 1.35 },
  greninja: { notes: [784, 1046, 1318, 1568, 2093], wave: "square", spacing: 0.055, duration: 0.09, sweep: 0.8 },
  darmanitan: { notes: [110, 165, 220, 440, 880], wave: "sawtooth", spacing: 0.08, duration: 0.2, sweep: 0.4 },
  salamence: { notes: [130, 196, 294, 440], wave: "triangle", spacing: 0.12, duration: 0.3, sweep: 1.6 },
  espathra: { notes: [523, 659, 784, 1046, 784, 659], wave: "sine", spacing: 0.075, duration: 0.2, sweep: 1.1 },
  metagross: { notes: [82, 164, 123, 246, 492], wave: "triangle", spacing: 0.09, duration: 0.18, sweep: 0.55 },
  araquanid: { notes: [392, 587, 784, 1175, 1568, 1175], wave: "sine", spacing: 0.08, duration: 0.16, sweep: 1.45 }
};
