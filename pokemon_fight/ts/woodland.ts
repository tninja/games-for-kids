import type { Point } from "./data";

export interface FireflySwarm extends Point {
  id: number;
  home: Point;
  following: boolean;
  rest: number;
}

export interface MoonLantern extends Point {
  id: number;
  charge: number;
  light: number;
  tick: number;
}

export const FIREFLY_HOMES: readonly Point[] = [
  { x: 500, y: 425 }, { x: 140, y: 160 }, { x: 860, y: 445 }, { x: 500, y: 145 }
];
export const MOON_LANTERNS: readonly Point[] = [{ x: 135, y: 310 }, { x: 865, y: 310 }];
export const MOONLIGHT_RADIUS = 135;
export const MOONLIGHT_SECONDS = 12;
export const FIREFLY_REST_SECONDS = 22;
