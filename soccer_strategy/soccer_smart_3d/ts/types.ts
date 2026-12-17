// Shared types for reading ../soccer_smart/data.js and ../soccer_smart/sim_kernel.js cleanly.

export type Vec2 = [number, number];

export interface SceneActor {
  key: string;
  label: string;
  team: "home" | "away";
  position: Vec2;
  approach: Vec2;
  run_to: Vec2;
  heading: Vec2;
}

export interface SceneChoice {
  key: string;
  label: string;
  action_kind: string;
  target: Vec2;
  ball_end: Vec2;
  ball_via: Vec2 | null;
  aim: Vec2 | null;
  loft: number;
  rating: 0 | 1 | 2;
  outcome: string;
  explanation: string;
  actor_targets: [string, Vec2][];
}

export interface TacticalScene {
  id: string;
  title: string;
  topic?: number;
  stage?: number;
  cue?: string;
  prompt?: string;
  coach_note?: string;
  ball: Vec2;
  ball_from: Vec2;
  ball_state: string;
  reference_line?: number | null;
  offside_line?: number | null;
  actors: SceneActor[];
  choices: SceneChoice[];
}

export interface PlayNode {
  id: string;
  scene: TacticalScene;
  exits: [string, string][];
}

export interface PlayEpisode {
  id: string;
  family: number;
  nodes: PlayNode[];
}

export interface SimPlayer {
  key: string;
  name: string;
  number: number;
  team: "home" | "away";
  role: string;
  trait: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  hx: number;
  hy: number;
  max_speed: number;
}

export interface SimBall {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  owner: string | null;
  last_team: "home" | "away";
  lofted: boolean;
  passer_key: string;
  target_key: string;
  release_y: number;
  offside_keys: string[];
}

export interface SimState {
  players: SimPlayer[];
  ball: SimBall;
  home_score: number;
  away_score: number;
  minute: number;
  beat: number;
  event: string;
  event_note: string;
  offside_on: boolean;
  build_out_active: boolean;
  opponent_style: string;
  set_piece?: string;
}

export interface SimAction {
  kind: "pass" | "dribble" | "shoot" | "shield" | "run_call" | "run_decoy" | "defend";
  tx: number;
  ty: number;
  loft: boolean;
  target_key: string;
}

export interface SimFrame {
  players: [string, number, number, number, number][];
  ball: [number, number, number];
  offside_line: number | null;
  build_out_active: boolean;
  event: string;
}

export interface BeatResult {
  end_state: SimState;
  frames: SimFrame[];
  outcome: string;
  badges: string[];
  feedback: string;
  stars: number;
  radar_delta: Record<string, number>;
}

export interface CupMoment {
  id: string;
  cup_id: string;
  cue: string;
  objective?: string;
  guided?: boolean;
  initial_state: SimState;
  coach_actions: SimAction[];
}

export interface CupMatch {
  id: string;
  title: string;
  rules_mode: string;
  opponent_style: string;
  moments: CupMoment[];
}

export interface CupTier {
  id: string;
  title: string;
  matches: CupMatch[];
}

export interface SectionSpec {
  id: number;
  title: string;
  description: string;
  topics: number[];
}

export interface SoccerSmartData {
  sections: SectionSpec[];
  starter_scenes: TacticalScene[];
  book_scenes: TacticalScene[];
  play_families: string[];
  plays: PlayEpisode[];
  cups: CupTier[];
}

export interface SoccerSmartSimKernel {
  DT: number;
  BEAT_STEPS: number;
  GOAL_LEFT: number;
  GOAL_RIGHT: number;
  BUILD_OUT_Y: number;
  simulateBeat(state: SimState, action: SimAction): BeatResult;
  snapAction(state: SimState, rawX: number, rawY: number, loft: boolean, offballIntent: string): SimAction;
  guidedAnchors(state: SimState): [string, SimAction][];
  offsideLineY(state: SimState): number | null;
  coverShadowTriangle(bx: number, by: number, dx: number, dy: number, length?: number, halfW?: number): Vec2[];
  gkCoverageFan(state: SimState): Vec2[] | null;
  openPockets(state: SimState): Vec2[];
}

// Unified 3D pitch snapshot consumed by Stadium3D, Camera3D, and Radar2D
export interface PitchPlayer3D {
  key: string;
  label: string;
  number: number;
  team: "home" | "away";
  role: string;
  x: number; // 0..100
  y: number; // 0..100
  hx: number;
  hy: number;
  speed: number;
  isYou: boolean;
  hasBall: boolean;
}

export interface RoutePreview3D {
  index: number;
  label: string;
  from: Vec2;
  via: Vec2 | null;
  to: Vec2;
  loft: number;
  color: string;
  highlighted: boolean;
}

export interface ProVisionOverlays3D {
  enabled: boolean;
  offsideY: number | null;
  buildOutY: number | null;
  coverShadows: Vec2[][];
  gkFan: Vec2[] | null;
  pockets: Vec2[];
}

export interface PitchSnapshot3D {
  players: PitchPlayer3D[];
  ball: { x: number; y: number; z: number; owner: string | null };
  proVision: ProVisionOverlays3D;
  routes: RoutePreview3D[];
  aimAction: SimAction | null;
  aimFrom: Vec2 | null;
  highlightActorKey: string | null;
  nightMatch: boolean;
}

export const PITCH_W = 68;
export const PITCH_L = 105;
export const EYE_HEIGHT = 1.62;
export const BALL_Z_SCALE = 0.72;

export function pitchToWorldX(px: number): number {
  return ((px - 50) / 100) * PITCH_W;
}

export function pitchToWorldZ(py: number): number {
  return ((py - 50) / 100) * PITCH_L;
}

export function worldToPitch(wx: number, wz: number): Vec2 {
  const px = Math.max(0, Math.min(100, (wx / PITCH_W) * 100 + 50));
  const py = Math.max(0, Math.min(100, (wz / PITCH_L) * 100 + 50));
  return [px, py];
}

export function normalizeAngle(a: number): number {
  return Math.atan2(Math.sin(a), Math.cos(a));
}
