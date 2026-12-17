import { StadiumAudio3D } from "./audio3d";
import { FpvCameraController, type CameraMode } from "./camera3d";
import { drawTacticalRadar } from "./radar2d";
import { Stadium3D } from "./stadium3d";
import {
  normalizeAngle,
  pitchToWorldX,
  pitchToWorldZ,
  type BeatResult,
  type CupMatch,
  type CupMoment,
  type PitchPlayer3D,
  type PitchSnapshot3D,
  type PlayEpisode,
  type PlayNode,
  type RoutePreview3D,
  type SceneChoice,
  type SimAction,
  type SimFrame,
  type SimState,
  type SoccerSmartData,
  type SoccerSmartSimKernel,
  type TacticalScene,
  type Vec2
} from "./types";

export { FpvCameraController } from "./camera3d";
export { Stadium3D } from "./stadium3d";
export { StadiumAudio3D } from "./audio3d";
export { pitchToWorldX, pitchToWorldZ, worldToPitch, PITCH_W, PITCH_L, EYE_HEIGHT } from "./types";

export const STORAGE_KEY_3D = "soccer_smart_3d_progress_v1";
export const CUP_STORAGE_KEY_3D = "soccer_smart_3d_cup_v1";
export const BLIND_SCAN_SECONDS = 3.0;

export interface Progress3D {
  completedScenes: string[];
  completedPlays: string[];
  scansCompleted: number;
  proVision: boolean;
  showRadar: boolean;
  nightMatch: boolean;
  blindScanBestScore: number;
  blindScanBestAvgSec: number | null;
}

export interface BlindScanRoundStats {
  onTimeCount: number;
  proScannerCount: number;
  totalDecisionSec: number;
  recordedDecisions: number;
  lastDecisionSec: number | null;
  lastTimedOut: boolean;
  lastProBonus: boolean;
}

export interface CupStore3D {
  matchResults: Record<string, { stars: number; won: boolean }>;
  badges: string[];
  radar: { vision: number; spacing: number; timing: number; defending: number };
}

type ScreenKind = "menu" | "cup_browser" | "cup_play" | "section_play" | "play_browser" | "continuous_play" | "blind_scan";
type ScenePhase = "observe" | "decide" | "animate" | "feedback" | "coach" | "summary";
type MatchPhase = "intro" | "freeze" | "resolve" | "review" | "coach" | "summary";

const ROUTE_COLORS = ["#ffcf6b", "#6ce0f0", "#9feba4"];
const RELEASE_KINDS = new Set(["pass", "shoot", "clear"]);

function clone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj)) as T;
}

function lerp2(a: Vec2, b: Vec2, t: number): Vec2 {
  const f = Math.max(0, Math.min(1, t));
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
}

function shuffleCopy<T>(items: T[]): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function el<T extends HTMLElement>(id: string): T {
  return document.getElementById(id) as T;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function loadProgress3D(): Progress3D {
  const def: Progress3D = {
    completedScenes: [],
    completedPlays: [],
    scansCompleted: 0,
    proVision: true,
    showRadar: true,
    nightMatch: false,
    blindScanBestScore: 0,
    blindScanBestAvgSec: null
  };
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY_3D) ?? "null") as Partial<Progress3D> | null;
    if (!raw || typeof raw !== "object") return def;
    return {
      completedScenes: Array.isArray(raw.completedScenes) ? raw.completedScenes : [],
      completedPlays: Array.isArray(raw.completedPlays) ? raw.completedPlays : [],
      scansCompleted: typeof raw.scansCompleted === "number" ? raw.scansCompleted : 0,
      proVision: typeof raw.proVision === "boolean" ? raw.proVision : true,
      showRadar: typeof raw.showRadar === "boolean" ? raw.showRadar : true,
      nightMatch: Boolean(raw.nightMatch),
      blindScanBestScore: typeof raw.blindScanBestScore === "number" ? raw.blindScanBestScore : 0,
      blindScanBestAvgSec: typeof raw.blindScanBestAvgSec === "number" ? raw.blindScanBestAvgSec : null
    };
  } catch {
    return def;
  }
}

function loadCupStore3D(): CupStore3D {
  const def: CupStore3D = { matchResults: {}, badges: [], radar: { vision: 35, spacing: 35, timing: 35, defending: 35 } };
  try {
    const raw = JSON.parse(localStorage.getItem(CUP_STORAGE_KEY_3D) ?? "null") as Partial<CupStore3D> | null;
    if (!raw || typeof raw !== "object") return def;
    return {
      matchResults: raw.matchResults && typeof raw.matchResults === "object" ? raw.matchResults : {},
      badges: Array.isArray(raw.badges) ? raw.badges : [],
      radar: raw.radar && typeof raw.radar === "object" ? { ...def.radar, ...raw.radar } : def.radar
    };
  } catch {
    return def;
  }
}

// Convert a Match Day Cup SimState into a unified 3D PitchSnapshot
export function simStateToSnapshot(
  state: SimState,
  sim: SoccerSmartSimKernel,
  proVisionEnabled: boolean,
  aimAction: SimAction | null,
  nightMatch: boolean
): PitchSnapshot3D {
  const you = state.players.find(p => p.key === "you");
  const players: PitchPlayer3D[] = state.players.map(p => ({
    key: p.key,
    label: p.name || p.key.toUpperCase(),
    number: p.number || 0,
    team: p.team,
    role: p.role,
    x: p.x,
    y: p.y,
    hx: p.hx,
    hy: p.hy,
    speed: Math.hypot(p.vx || 0, p.vy || 0),
    isYou: p.key === "you",
    hasBall: state.ball.owner === p.key
  }));

  const coverShadows: Vec2[][] = [];
  if (proVisionEnabled) {
    for (const p of state.players) {
      if (p.team === "away" && p.role !== "gk") {
        coverShadows.push(sim.coverShadowTriangle(state.ball.x, state.ball.y, p.x, p.y));
      }
    }
  }

  return {
    players,
    ball: { x: state.ball.x, y: state.ball.y, z: state.ball.z || 0, owner: state.ball.owner },
    proVision: {
      enabled: proVisionEnabled,
      offsideY: proVisionEnabled ? sim.offsideLineY(state) : null,
      buildOutY: proVisionEnabled && state.build_out_active ? sim.BUILD_OUT_Y : null,
      coverShadows,
      gkFan: proVisionEnabled ? sim.gkCoverageFan(state) : null,
      pockets: proVisionEnabled ? sim.openPockets(state) : []
    },
    routes: [],
    aimAction,
    aimFrom: you ? [you.x, you.y] : [state.ball.x, state.ball.y],
    highlightActorKey: aimAction?.target_key || null,
    nightMatch
  };
}

// Convert a 3-choice TacticalScene (from sections / continuous play) into a unified 3D PitchSnapshot at animation fraction t
export function sceneToSnapshot(
  scene: TacticalScene,
  shuffledChoices: SceneChoice[],
  phase: ScenePhase,
  animFrac: number,
  activeChoice: SceneChoice | null,
  previewIdx: number | null,
  proVisionEnabled: boolean,
  nightMatch: boolean
): PitchSnapshot3D {
  const frac = Math.max(0, Math.min(1, animFrac));
  const actorTargets = new Map<string, Vec2>(activeChoice?.actor_targets ?? []);

  const players: PitchPlayer3D[] = scene.actors.map(a => {
    let pos: Vec2 = a.position;
    let speed = 0;
    if (phase === "observe") {
      pos = lerp2(a.approach, a.position, frac);
      speed = Math.hypot(a.position[0] - a.approach[0], a.position[1] - a.approach[1]) * 0.4;
    } else if ((phase === "animate" || phase === "coach") && activeChoice) {
      const dest: Vec2 = a.key === "you" && !RELEASE_KINDS.has(activeChoice.action_kind)
        ? activeChoice.target
        : (actorTargets.get(a.key) ?? a.run_to);
      pos = lerp2(a.position, dest, frac);
      speed = Math.hypot(dest[0] - a.position[0], dest[1] - a.position[1]) * 0.5;
    } else if (phase === "feedback" && activeChoice) {
      pos = a.key === "you" && !RELEASE_KINDS.has(activeChoice.action_kind)
        ? activeChoice.target
        : (actorTargets.get(a.key) ?? a.run_to);
    }

    const isYou = a.key === "you";
    return {
      key: a.key,
      label: a.label || a.key.toUpperCase(),
      number: isYou ? 8 : 0,
      team: a.team,
      role: a.key.includes("gk") ? "gk" : "mid",
      x: pos[0],
      y: pos[1],
      hx: a.heading[0],
      hy: a.heading[1],
      speed,
      isYou,
      hasBall: isYou && scene.ball_state === "controlled"
    };
  });

  // Ball position & loft arc
  let ballPos: Vec2 = scene.ball;
  let ballZ = 0;
  if (phase === "observe") {
    ballPos = lerp2(scene.ball_from, scene.ball, frac);
  } else if ((phase === "animate" || phase === "coach") && activeChoice) {
    const outFrac = Math.max(0, Math.min(1, (frac - 0.2) / 0.8));
    if (activeChoice.ball_via) {
      ballPos = outFrac < 0.5
        ? lerp2(scene.ball, activeChoice.ball_via, outFrac * 2)
        : lerp2(activeChoice.ball_via, activeChoice.ball_end, (outFrac - 0.5) * 2);
    } else {
      ballPos = lerp2(scene.ball, activeChoice.ball_end, outFrac);
    }
    ballZ = Math.sin(outFrac * Math.PI) * (activeChoice.loft > 0 ? Math.min(8, activeChoice.loft) : 0.4);
  } else if (phase === "feedback" && activeChoice) {
    ballPos = activeChoice.ball_end;
  }

  const routes: RoutePreview3D[] = phase === "decide"
    ? shuffledChoices.map((c, idx) => {
        const you = scene.actors.find(a => a.key === "you");
        const from: Vec2 = RELEASE_KINDS.has(c.action_kind) ? scene.ball : (you?.position ?? scene.ball);
        const to: Vec2 = c.aim ?? (RELEASE_KINDS.has(c.action_kind) ? c.ball_end : c.target);
        return {
          index: idx,
          label: `${idx + 1}. ${c.label}`,
          from,
          via: c.ball_via,
          to,
          loft: c.loft,
          color: ROUTE_COLORS[idx % ROUTE_COLORS.length],
          highlighted: previewIdx === idx
        };
      })
    : [];

  return {
    players,
    ball: { x: ballPos[0], y: ballPos[1], z: ballZ, owner: scene.ball_state === "controlled" ? "you" : null },
    proVision: {
      enabled: proVisionEnabled,
      offsideY: proVisionEnabled ? (scene.offside_line ?? scene.reference_line ?? null) : null,
      buildOutY: null,
      coverShadows: [],
      gkFan: null,
      pockets: []
    },
    routes,
    aimAction: null,
    aimFrom: null,
    highlightActorKey: null,
    nightMatch
  };
}

export class SoccerSmart3DApp {
  readonly data: SoccerSmartData;
  readonly sim: SoccerSmartSimKernel;
  readonly stadium: Stadium3D;
  readonly camCtrl = new FpvCameraController();
  readonly audio = new StadiumAudio3D();

  private progress: Progress3D;
  private cupStore: CupStore3D;
  private reducedMotion: boolean;

  private screen: ScreenKind = "menu";

  // Match Day Cup state
  private activeMatch: CupMatch | null = null;
  private momentIdx = 0;
  private matchPhase: MatchPhase = "intro";
  private matchElapsed = 0;
  private stateStack: SimState[] = [];
  private beatResults: BeatResult[] = [];
  private coachResults: BeatResult[] = [];
  private coachIdx = 0;
  private loft = false;
  private offballIntent: "call" | "decoy" = "call";
  private previewAction: SimAction | null = null;
  private momentStars: number[] = [];
  private homeGoals = 0;
  private awayGoals = 0;

  // 3-Choice Tactical Scenes & Continuous Play state
  private sceneQueue: TacticalScene[] = [];
  private sceneIdx = 0;
  private currentScene: TacticalScene | null = null;
  private shuffledChoices: SceneChoice[] = [];
  private scenePhase: ScenePhase = "observe";
  private sceneElapsed = 0;
  private selectedChoiceIdx: number | null = null;
  private previewChoiceIdx: number | null = null;
  private roundCorrect = 0;
  private roundTotal = 0;
  private retriedCurrent = false;

  // Continuous Play branching state
  private activeEpisode: PlayEpisode | null = null;
  private activeNode: PlayNode | null = null;
  private activeFamilyIdx = 0;
  private episodeQueue: PlayEpisode[] = [];
  private episodeIdx = 0;

  // Pro Blind-Scan Challenge (3.0s scan clock + hidden radar)
  private blindScanTimeLeft = BLIND_SCAN_SECONDS;
  private blindScanTimedOut = false;
  private blindScanTickBucket = 3;
  private blindStats: BlindScanRoundStats = {
    onTimeCount: 0,
    proScannerCount: 0,
    totalDecisionSec: 0,
    recordedDecisions: 0,
    lastDecisionSec: null,
    lastTimedOut: false,
    lastProBonus: false
  };

  // Input & Scan tracking
  private keys = new Set<string>();
  private dragPointer: number | null = null;
  private dragLastX = 0;
  private dragLastY = 0;
  private dragMoved = false;
  private scanAwardedForMoment = false;
  private lastUiSig = "";
  private lastTime = 0;

  constructor(data: SoccerSmartData, sim: SoccerSmartSimKernel, headless = false) {
    this.data = data;
    this.sim = sim;
    this.progress = loadProgress3D();
    this.cupStore = loadCupStore3D();
    this.reducedMotion = typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;

    const canvas = typeof document !== "undefined" ? el<HTMLCanvasElement>("stadium-canvas") : null;
    this.stadium = new Stadium3D(canvas, headless);

    if (!headless && typeof document !== "undefined") {
      this.bindControls();
      this.syncUi(true);
      requestAnimationFrame(t => this.frame(t));
    }
  }

  private saveAll(): void {
    try {
      localStorage.setItem(STORAGE_KEY_3D, JSON.stringify(this.progress));
      localStorage.setItem(CUP_STORAGE_KEY_3D, JSON.stringify(this.cupStore));
    } catch { /* Optional */ }
  }

  // ---- Navigation & Launchers ----

  goMenu(): void {
    this.screen = "menu";
    this.activeMatch = null;
    this.currentScene = null;
    this.camCtrl.toggleMode("fpv");
    this.syncUi(true);
  }

  openCupBrowser(): void {
    this.screen = "cup_browser";
    this.syncUi(true);
  }

  openPlayBrowser(): void {
    this.screen = "play_browser";
    this.syncUi(true);
  }

  startCupMatch(matchId: string): void {
    const allMatches = this.data.cups.flatMap(c => c.matches);
    const match = allMatches.find(m => m.id === matchId) ?? allMatches[0];
    if (!match) return;
    this.activeMatch = match;
    this.momentIdx = 0;
    this.momentStars = [];
    this.homeGoals = 0;
    this.awayGoals = 0;
    this.screen = "cup_play";
    this.loadCupMoment();
  }

  private loadCupMoment(): void {
    if (!this.activeMatch) return;
    const moment = this.activeMatch.moments[this.momentIdx];
    const st = clone(moment.initial_state);
    st.home_score = this.homeGoals;
    st.away_score = this.awayGoals;
    this.stateStack = [st];
    this.beatResults = [];
    this.coachResults = [];
    this.coachIdx = 0;
    this.loft = false;
    this.offballIntent = "call";
    this.previewAction = null;
    this.matchPhase = "intro";
    this.matchElapsed = 0;
    this.scanAwardedForMoment = false;
    this.camCtrl.toggleMode("fpv");
    this.camCtrl.orientForMoment(this.currentSnapshot());
    this.audio.play("whistle");
    this.syncUi(true);
  }

  startSectionRound(sectionId: number): void {
    const sec = this.data.sections.find(s => s.id === sectionId);
    const pool = sec
      ? this.data.starter_scenes.filter(sc => sec.topics.includes(sc.topic ?? -1))
      : this.data.starter_scenes;
    const filtered = pool.length ? pool : this.data.starter_scenes;
    this.sceneQueue = shuffleCopy(filtered).slice(0, 6);
    this.sceneIdx = 0;
    this.roundCorrect = 0;
    this.roundTotal = 0;
    this.screen = "section_play";
    this.loadScene(this.sceneQueue[0]);
  }

  startMixedRound(): void {
    this.sceneQueue = shuffleCopy(this.data.starter_scenes).slice(0, 6);
    this.sceneIdx = 0;
    this.roundCorrect = 0;
    this.roundTotal = 0;
    this.screen = "section_play";
    this.loadScene(this.sceneQueue[0]);
  }

  // Pro Blind-Scan Challenge: hides the corner radar & starts a 3.0s shoulder-scan countdown per situation!
  startBlindScanChallenge(): void {
    const pool = this.data.starter_scenes.filter(sc => sc.actors.length >= 3);
    const source = pool.length >= 6 ? pool : this.data.starter_scenes;
    this.sceneQueue = shuffleCopy(source).slice(0, 6);
    this.sceneIdx = 0;
    this.roundCorrect = 0;
    this.roundTotal = 0;
    this.blindStats = {
      onTimeCount: 0,
      proScannerCount: 0,
      totalDecisionSec: 0,
      recordedDecisions: 0,
      lastDecisionSec: null,
      lastTimedOut: false,
      lastProBonus: false
    };
    this.screen = "blind_scan";
    this.loadScene(this.sceneQueue[0]);
  }

  blindScanStatus(): { active: boolean; radarHidden: boolean; timeLeft: number; timedOut: boolean; stats: BlindScanRoundStats } {
    const active = this.screen === "blind_scan";
    return {
      active,
      radarHidden: active && (this.scenePhase === "observe" || this.scenePhase === "decide"),
      timeLeft: this.blindScanTimeLeft,
      timedOut: this.blindScanTimedOut,
      stats: { ...this.blindStats }
    };
  }

  startContinuousFamily(familyNum: number): void {
    this.activeFamilyIdx = familyNum;
    const eps = this.data.plays.filter(p => p.family === familyNum);
    this.episodeQueue = shuffleCopy(eps);
    this.episodeIdx = 0;
    this.roundCorrect = 0;
    this.roundTotal = 0;
    this.screen = "continuous_play";
    this.loadEpisode(this.episodeQueue[0]);
  }

  private loadEpisode(ep: PlayEpisode): void {
    this.activeEpisode = ep;
    this.activeNode = ep.nodes[0];
    this.loadScene(this.activeNode.scene);
  }

  private loadScene(scene: TacticalScene): void {
    this.currentScene = scene;
    this.shuffledChoices = shuffleCopy(scene.choices);
    this.scenePhase = "observe";
    this.sceneElapsed = 0;
    this.selectedChoiceIdx = null;
    this.previewChoiceIdx = null;
    this.retriedCurrent = false;
    this.scanAwardedForMoment = false;
    this.blindScanTimeLeft = BLIND_SCAN_SECONDS;
    this.blindScanTimedOut = false;
    this.blindScanTickBucket = Math.ceil(BLIND_SCAN_SECONDS);
    this.camCtrl.toggleMode("fpv");
    this.camCtrl.orientForMoment(this.currentSnapshot());
    this.syncUi(true);
  }

  // ---- Match Day Cup Actions ----

  private hydrateFrame(base: SimState, frame: SimFrame, prevFrame?: SimFrame): SimState {
    const byKey = new Map<string, [number, number, number, number]>();
    for (const [key, x, y, hx, hy] of frame.players) byKey.set(key, [x, y, hx, hy]);
    const prevByKey = new Map<string, [number, number]>();
    if (prevFrame) {
      for (const [key, x, y] of prevFrame.players) prevByKey.set(key, [x, y]);
    }
    return {
      ...base,
      build_out_active: frame.build_out_active,
      event: frame.event,
      players: base.players.map(p => {
        const pose = byKey.get(p.key);
        if (!pose) return p;
        const prev = prevByKey.get(p.key);
        const vx = prev ? (pose[0] - prev[0]) / this.sim.DT : 0;
        const vy = prev ? (pose[1] - prev[1]) / this.sim.DT : 0;
        return { ...p, x: pose[0], y: pose[1], hx: pose[2], hy: pose[3], vx, vy };
      }),
      ball: {
        ...base.ball,
        x: frame.ball[0],
        y: frame.ball[1],
        z: frame.ball[2],
        owner: null
      }
    };
  }

  private currentSimState(): SimState {
    if (this.matchPhase === "resolve" && this.beatResults.length > 0) {
      const base = this.stateStack[this.stateStack.length - 1];
      const frames = this.beatResults[this.beatResults.length - 1].frames;
      const idx = Math.min(frames.length - 1, Math.floor((this.matchElapsed / 1.35) * frames.length));
      const f = frames[idx];
      return f ? this.hydrateFrame(base, f, idx > 0 ? frames[idx - 1] : undefined) : base;
    }
    if (this.matchPhase === "coach" && this.coachResults[this.coachIdx]) {
      const base = this.coachIdx > 0 ? this.coachResults[this.coachIdx - 1].end_state : this.stateStack[0];
      const frames = this.coachResults[this.coachIdx].frames;
      const idx = Math.min(frames.length - 1, Math.floor((this.matchElapsed / 1.35) * frames.length));
      const f = frames[idx];
      return f ? this.hydrateFrame(base, f, idx > 0 ? frames[idx - 1] : undefined) : base;
    }
    return this.stateStack[this.stateStack.length - 1];
  }

  // Compute stereo pan (-0.9..+0.9) for any pitch coordinate relative to the player's current FPV heading
  private stereoPanFor(px: number, py: number): number {
    const snap = this.currentSnapshot();
    const you = snap.players.find(p => p.isYou);
    if (!you) return 0;
    const dx = pitchToWorldX(px) - pitchToWorldX(you.x);
    const dz = pitchToWorldZ(py) - pitchToWorldZ(you.y);
    if (Math.hypot(dx, dz) < 1.2) return 0;
    const rel = normalizeAngle(Math.atan2(dz, dx) - this.camCtrl.effectiveYaw);
    return Math.max(-0.88, Math.min(0.88, Math.sin(rel)));
  }

  commitCupAction(action: SimAction): void {
    if (this.screen !== "cup_play" || this.matchPhase !== "freeze") return;
    const st = this.stateStack[this.stateStack.length - 1];
    const res = this.sim.simulateBeat(st, action);
    this.beatResults.push(res);
    this.previewAction = action;
    this.matchPhase = "resolve";
    this.matchElapsed = 0;
    if (action.kind === "pass" || action.kind === "shoot" || action.kind === "dribble") {
      this.stadium.triggerKick(st.ball.x, st.ball.y, action.loft);
    }
    this.audio.play(action.loft ? "loft" : "kick", this.stereoPanFor(action.tx, action.ty) * 0.45);
    this.syncUi(true);
  }

  rewindCupBeat(): void {
    if (this.screen !== "cup_play" || !this.beatResults.length) return;
    if ((this.matchPhase === "review" || this.stateStack.length > this.beatResults.length) && this.stateStack.length > 1) {
      this.stateStack.pop();
    }
    this.beatResults.pop();
    this.previewAction = null;
    this.matchPhase = "freeze";
    this.matchElapsed = 0;
    this.camCtrl.orientForMoment(this.currentSnapshot());
    this.audio.play("rewind");
    this.syncUi(true);
  }

  startCupCoachDemo(): void {
    if (this.screen !== "cup_play" || !this.activeMatch) return;
    const moment = this.activeMatch.moments[this.momentIdx];
    let st = this.stateStack[0];
    const list: BeatResult[] = [];
    for (const act of moment.coach_actions) {
      const r = this.sim.simulateBeat(st, act);
      list.push(r);
      st = r.end_state;
    }
    if (!list.length) return;
    this.coachResults = list;
    this.coachIdx = 0;
    this.matchPhase = "coach";
    this.matchElapsed = 0;
    this.camCtrl.toggleMode("overhead");
    this.audio.play("whistle");
    this.syncUi(true);
  }

  nextCupMoment(): void {
    if (!this.activeMatch || this.matchPhase !== "review") return;
    if (this.beatResults.length) {
      const last = this.beatResults[this.beatResults.length - 1];
      this.homeGoals = last.end_state.home_score;
      this.awayGoals = last.end_state.away_score;
      let best = 1;
      for (const r of this.beatResults) {
        best = Math.max(best, r.stars);
        for (const b of r.badges) if (!this.cupStore.badges.includes(b)) this.cupStore.badges.push(b);
        for (const axis of ["vision", "spacing", "timing", "defending"] as const) {
          this.cupStore.radar[axis] = Math.max(10, Math.min(100, this.cupStore.radar[axis] + (r.radar_delta?.[axis] ?? 0)));
        }
      }
      this.momentStars.push(best);
    }
    if (this.momentIdx + 1 < this.activeMatch.moments.length) {
      this.momentIdx++;
      this.loadCupMoment();
    } else {
      const avg = Math.round(this.momentStars.reduce((a, b) => a + b, 0) / Math.max(1, this.momentStars.length));
      const won = this.homeGoals >= this.awayGoals && (this.homeGoals > this.awayGoals || avg >= 2);
      const prev = this.cupStore.matchResults[this.activeMatch.id];
      this.cupStore.matchResults[this.activeMatch.id] = {
        stars: prev ? Math.max(prev.stars, avg) : avg,
        won: Boolean(prev?.won || won)
      };
      this.saveAll();
      this.matchPhase = "summary";
      this.audio.play("complete");
      this.syncUi(true);
    }
  }

  // ---- 3-Choice Scene & Continuous Play Actions ----

  selectSceneChoice(idx: number): void {
    if ((this.screen !== "section_play" && this.screen !== "continuous_play" && this.screen !== "blind_scan") || this.scenePhase !== "decide") return;
    const choice = this.shuffledChoices[idx];
    if (!choice) return;
    this.selectedChoiceIdx = idx;
    this.previewChoiceIdx = idx;
    this.scenePhase = "animate";
    this.sceneElapsed = 0;
    if (!this.retriedCurrent) {
      this.roundTotal++;
      if (choice.rating === 2) this.roundCorrect++;
      if (this.screen === "blind_scan") {
        const elapsed = Math.max(0.05, BLIND_SCAN_SECONDS - this.blindScanTimeLeft);
        const onTime = !this.blindScanTimedOut;
        const proBonus = onTime && choice.rating === 2 && this.scanAwardedForMoment;
        this.blindStats.recordedDecisions++;
        this.blindStats.totalDecisionSec += elapsed;
        this.blindStats.lastDecisionSec = elapsed;
        this.blindStats.lastTimedOut = this.blindScanTimedOut;
        this.blindStats.lastProBonus = proBonus;
        if (onTime) this.blindStats.onTimeCount++;
        if (proBonus) {
          this.blindStats.proScannerCount++;
          this.cupStore.radar.vision = Math.min(100, this.cupStore.radar.vision + 3);
          this.cupStore.radar.timing = Math.min(100, this.cupStore.radar.timing + 3);
        }
      }
      if (this.currentScene && !this.progress.completedScenes.includes(this.currentScene.id)) {
        this.progress.completedScenes.push(this.currentScene.id);
      }
      this.saveAll();
    }
    if (this.currentScene && (RELEASE_KINDS.has(choice.action_kind) || choice.action_kind === "dribble")) {
      this.stadium.triggerKick(this.currentScene.ball[0], this.currentScene.ball[1], choice.loft > 0);
    }
    this.audio.play(choice.loft > 0 ? "loft" : "kick", this.stereoPanFor(choice.ball_end[0], choice.ball_end[1]) * 0.45);
    this.syncUi(true);
  }

  retryCurrentScene(): void {
    if (!this.currentScene) return;
    this.retriedCurrent = true;
    this.scenePhase = "decide";
    this.sceneElapsed = 0;
    this.selectedChoiceIdx = null;
    this.previewChoiceIdx = null;
    this.camCtrl.toggleMode("fpv");
    this.camCtrl.orientForMoment(this.currentSnapshot());
    this.audio.play("rewind");
    this.syncUi(true);
  }

  startSceneCoachDemo(): void {
    if (!this.currentScene) return;
    this.scenePhase = "coach";
    this.sceneElapsed = 0;
    this.camCtrl.toggleMode("overhead");
    this.audio.play("whistle");
    this.syncUi(true);
  }

  advanceScene(): void {
    if (this.screen === "continuous_play" && this.activeEpisode && this.activeNode && this.selectedChoiceIdx !== null) {
      const chosen = this.shuffledChoices[this.selectedChoiceIdx];
      const exit = this.activeNode.exits.find(([k]) => k === chosen.key);
      if (exit) {
        const nextNode = this.activeEpisode.nodes.find(n => n.id === exit[1]);
        if (nextNode) {
          this.activeNode = nextNode;
          this.loadScene(nextNode.scene);
          return;
        }
      }
      if (!this.progress.completedPlays.includes(this.activeEpisode.id)) {
        this.progress.completedPlays.push(this.activeEpisode.id);
        this.saveAll();
      }
      if (this.episodeIdx + 1 < this.episodeQueue.length) {
        this.episodeIdx++;
        this.loadEpisode(this.episodeQueue[this.episodeIdx]);
      } else {
        this.scenePhase = "summary";
        this.audio.play("complete");
        this.syncUi(true);
      }
      return;
    }

    if (this.sceneIdx + 1 < this.sceneQueue.length) {
      this.sceneIdx++;
      this.loadScene(this.sceneQueue[this.sceneIdx]);
    } else {
      if (this.screen === "blind_scan") {
        const avg = this.blindStats.recordedDecisions > 0
          ? Math.round((this.blindStats.totalDecisionSec / this.blindStats.recordedDecisions) * 100) / 100
          : null;
        if (this.roundCorrect > this.progress.blindScanBestScore) {
          this.progress.blindScanBestScore = this.roundCorrect;
        }
        if (avg !== null && (this.progress.blindScanBestAvgSec === null || avg < this.progress.blindScanBestAvgSec)) {
          this.progress.blindScanBestAvgSec = avg;
        }
        this.saveAll();
      }
      this.scenePhase = "summary";
      this.audio.play("complete");
      this.syncUi(true);
    }
  }

  // ---- Unified 3D Snapshot & Stepping ----

  currentSnapshot(): PitchSnapshot3D {
    if (this.screen === "cup_play" && this.stateStack.length > 0) {
      return simStateToSnapshot(
        this.currentSimState(),
        this.sim,
        this.progress.proVision,
        this.matchPhase === "freeze" ? this.previewAction : null,
        this.progress.nightMatch
      );
    }
    if ((this.screen === "section_play" || this.screen === "continuous_play" || this.screen === "blind_scan") && this.currentScene) {
      const bestChoice = this.shuffledChoices.find(c => c.rating === 2) ?? this.shuffledChoices[0] ?? null;
      const activeChoice = this.scenePhase === "coach"
        ? bestChoice
        : (this.selectedChoiceIdx !== null ? this.shuffledChoices[this.selectedChoiceIdx] : null);
      const dur = this.scenePhase === "observe" ? 0.9 : 1.85;
      const frac = Math.min(1, this.sceneElapsed / dur);
      return sceneToSnapshot(
        this.currentScene,
        this.shuffledChoices,
        this.scenePhase,
        frac,
        activeChoice,
        this.previewChoiceIdx,
        this.progress.proVision,
        this.progress.nightMatch
      );
    }

    // Menu backdrop: showcase Cup 1 Moment 1 live 3D stadium!
    const demoMoment: CupMoment | undefined = this.data.cups[0]?.matches[0]?.moments[0];
    if (demoMoment) {
      return simStateToSnapshot(demoMoment.initial_state, this.sim, false, null, this.progress.nightMatch);
    }
    return {
      players: [],
      ball: { x: 50, y: 50, z: 0, owner: null },
      proVision: { enabled: false, offsideY: null, buildOutY: null, coverShadows: [], gkFan: null, pockets: [] },
      routes: [],
      aimAction: null,
      aimFrom: null,
      highlightActorKey: null,
      nightMatch: this.progress.nightMatch
    };
  }

  step(dtSec: number): void {
    const dt = Math.min(0.05, Math.max(0, dtSec));

    // Keyboard head-scanning
    const turnSpeed = 2.2;
    if (this.keys.has("ArrowLeft") || this.keys.has("KeyA")) this.camCtrl.turnBy(-turnSpeed * dt);
    if (this.keys.has("ArrowRight") || this.keys.has("KeyD")) this.camCtrl.turnBy(turnSpeed * dt);

    // Advance Match Day Cup timeline
    if (this.screen === "cup_play") {
      if (this.matchPhase === "intro") {
        this.matchElapsed += dt;
        if (this.matchElapsed >= 0.55) {
          this.matchPhase = "freeze";
          this.matchElapsed = 0;
          this.syncUi(true);
        }
      } else if (this.matchPhase === "resolve") {
        this.matchElapsed += dt;
        if (this.matchElapsed >= 1.35) {
          const res = this.beatResults[this.beatResults.length - 1];
          this.stateStack.push(res.end_state);
          this.matchElapsed = 0;
          this.previewAction = null;
          const terms = ["goal", "conceded", "saved", "offside", "out_of_bounds", "corner"];
          const endNow = terms.includes(res.outcome) || this.beatResults.length >= 4 || (res.outcome === "intercepted" && this.beatResults.length >= 2);
          this.matchPhase = endNow ? "review" : "freeze";
          const ballPan = this.stereoPanFor(res.end_state.ball.x, res.end_state.ball.y);
          if (res.outcome === "goal") {
            this.stadium.triggerGoalCelebration();
          }
          this.audio.play(
            res.outcome === "goal" ? "goal" : res.outcome === "saved" ? "save" : res.outcome === "intercepted" || res.outcome === "offside" ? "intercept" : "good",
            ballPan
          );
          if (this.matchPhase === "freeze") {
            this.scanAwardedForMoment = false;
            this.camCtrl.orientForMoment(this.currentSnapshot());
          }
          this.syncUi(true);
        }
      } else if (this.matchPhase === "coach") {
        this.matchElapsed += dt;
        if (this.matchElapsed >= 1.35) {
          if (this.coachIdx + 1 < this.coachResults.length) {
            this.coachIdx++;
            this.matchElapsed = 0;
          } else {
            this.matchPhase = "review";
            this.matchElapsed = 0;
            this.syncUi(true);
          }
        }
      }
    }

    // Advance 3-Choice Scene / Continuous Play / Pro Blind-Scan timeline
    if ((this.screen === "section_play" || this.screen === "continuous_play" || this.screen === "blind_scan") && this.currentScene) {
      if (this.scenePhase === "observe") {
        this.sceneElapsed += dt;
        const obsDur = this.screen === "blind_scan" ? 0.55 : 0.9;
        if (this.sceneElapsed >= obsDur) {
          this.scenePhase = "decide";
          this.sceneElapsed = 0;
          this.blindScanTimeLeft = BLIND_SCAN_SECONDS;
          this.blindScanTimedOut = false;
          this.blindScanTickBucket = Math.ceil(BLIND_SCAN_SECONDS);
          if (this.screen === "blind_scan") this.audio.play("whistle");
          this.syncUi(true);
        }
      } else if (this.scenePhase === "decide" && this.screen === "blind_scan" && !this.blindScanTimedOut) {
        this.blindScanTimeLeft = Math.max(0, this.blindScanTimeLeft - dt);
        const bucket = Math.ceil(this.blindScanTimeLeft);
        if (bucket < this.blindScanTickBucket && bucket > 0) {
          this.blindScanTickBucket = bucket;
          this.audio.play("tick");
        }
        if (this.blindScanTimeLeft <= 0) {
          this.blindScanTimedOut = true;
          this.audio.play("timeout");
          this.syncUi(true);
        }
      } else if (this.scenePhase === "animate") {
        this.sceneElapsed += dt;
        if (this.sceneElapsed >= 1.85) {
          this.scenePhase = "feedback";
          this.sceneElapsed = 0;
          const chosen = this.selectedChoiceIdx !== null ? this.shuffledChoices[this.selectedChoiceIdx] : null;
          this.audio.play(chosen?.rating === 2 ? "good" : "risk");
          this.syncUi(true);
        }
      } else if (this.scenePhase === "coach") {
        this.sceneElapsed += dt;
        if (this.sceneElapsed >= 1.85) {
          this.scenePhase = "feedback";
          this.sceneElapsed = 0;
          this.syncUi(true);
        }
      }
    }

    const snap = this.currentSnapshot();
    const ballTracking =
      (this.screen === "cup_play" && this.matchPhase === "resolve") ||
      ((this.screen === "section_play" || this.screen === "continuous_play" || this.screen === "blind_scan") && this.scenePhase === "animate");

    if (this.screen === "menu" || this.screen === "cup_browser" || this.screen === "play_browser") {
      // Gentle scenic stadium pan on menu screens
      this.camCtrl.turnBy(dt * 0.14);
    }

    this.camCtrl.update(this.stadium.camera, snap, dt, ballTracking, this.reducedMotion);
    this.stadium.render(snap, this.camCtrl.overheadBlend, dt, this.reducedMotion);

    // Award Scan! ✓ chime once per decision moment when player scans the field
    const tel = this.camCtrl.telemetry();
    const inDecision = (this.screen === "cup_play" && this.matchPhase === "freeze") ||
      ((this.screen === "section_play" || this.screen === "continuous_play" || this.screen === "blind_scan") && this.scenePhase === "decide");
    if (inDecision && tel.scannedComplete && !this.scanAwardedForMoment) {
      this.scanAwardedForMoment = true;
      this.progress.scansCompleted++;
      this.audio.play("scan");
      this.saveAll();
    }

    const inPlay = this.screen === "cup_play" || this.screen === "section_play" || this.screen === "continuous_play" || this.screen === "blind_scan";
    this.audio.setMatchAmbience(inPlay);

    if (typeof document !== "undefined") {
      const radarCanvas = el<HTMLCanvasElement>("radar-canvas");
      const hideRadarNow = this.screen === "blind_scan" && (this.scenePhase === "observe" || this.scenePhase === "decide");
      if (radarCanvas && this.progress.showRadar && !hideRadarNow) {
        drawTacticalRadar(radarCanvas, snap, tel.yaw);
      }
      this.updateLiveHud(tel);
    }
  }

  private frame(now: number): void {
    const dt = this.lastTime ? Math.min(0.05, (now - this.lastTime) / 1000) : 0;
    this.lastTime = now;
    this.step(dt);
    requestAnimationFrame(t => this.frame(t));
  }

  // ---- Input Binding ----

  private bindControls(): void {
    const canvas = el<HTMLCanvasElement>("stadium-canvas");

    const toNdc = (clientX: number, clientY: number): [number, number] => {
      const r = canvas.getBoundingClientRect();
      return [
        ((clientX - r.left) / Math.max(1, r.width)) * 2 - 1,
        -(((clientY - r.top) / Math.max(1, r.height)) * 2 - 1)
      ];
    };

    canvas.addEventListener("pointerdown", e => {
      this.dragPointer = e.pointerId;
      this.dragLastX = e.clientX;
      this.dragLastY = e.clientY;
      this.dragMoved = false;
      canvas.setPointerCapture?.(e.pointerId);
    });

    canvas.addEventListener("pointermove", e => {
      if (e.pointerId === this.dragPointer) {
        const dx = e.clientX - this.dragLastX;
        const dy = e.clientY - this.dragLastY;
        this.dragLastX = e.clientX;
        this.dragLastY = e.clientY;
        if (Math.abs(dx) > 2.5 || Math.abs(dy) > 2.5) this.dragMoved = true;
        if (this.camCtrl.mode === "fpv") {
          this.camCtrl.turnBy(dx * 0.0052, -dy * 0.0025);
        }
        return;
      }

      // Live 3D Raycast hover preview on desktop!
      const [nx, ny] = toNdc(e.clientX, e.clientY);
      const hit = this.stadium.raycastPitch(nx, ny);
      if (!hit) return;

      if (this.screen === "cup_play" && this.matchPhase === "freeze") {
        const st = this.stateStack[this.stateStack.length - 1];
        this.previewAction = this.sim.snapAction(st, hit.pitchPos[0], hit.pitchPos[1], this.loft, this.offballIntent);
      } else if ((this.screen === "section_play" || this.screen === "continuous_play" || this.screen === "blind_scan") && this.scenePhase === "decide") {
        if (hit.routeIndex !== null && hit.routeIndex !== this.previewChoiceIdx) {
          this.previewChoiceIdx = hit.routeIndex;
          this.syncUi(true);
        }
      }
    });

    canvas.addEventListener("pointerup", e => {
      if (e.pointerId !== this.dragPointer) return;
      this.dragPointer = null;
      if (this.dragMoved) return;

      const [nx, ny] = toNdc(e.clientX, e.clientY);
      const hit = this.stadium.raycastPitch(nx, ny);
      if (!hit) return;

      if (this.screen === "cup_play" && this.matchPhase === "freeze") {
        const st = this.stateStack[this.stateStack.length - 1];
        const act = this.sim.snapAction(st, hit.pitchPos[0], hit.pitchPos[1], this.loft, this.offballIntent);
        this.commitCupAction(act);
      } else if ((this.screen === "section_play" || this.screen === "continuous_play" || this.screen === "blind_scan") && this.scenePhase === "decide") {
        if (hit.routeIndex !== null) {
          this.selectSceneChoice(hit.routeIndex);
        }
      }
    });

    // Keyboard shortcuts
    window.addEventListener("keydown", e => {
      this.keys.add(e.code);
      if (e.code === "KeyQ") this.camCtrl.setShoulderCheck(-1);
      if (e.code === "KeyE") this.camCtrl.setShoulderCheck(1);
      if (e.code === "KeyO") {
        this.camCtrl.toggleMode();
        this.audio.play("click");
        this.syncUi(true);
      }
      if (e.code === "KeyV") {
        this.progress.proVision = !this.progress.proVision;
        this.saveAll();
        this.syncUi(true);
      }
      if (e.code === "KeyL" && this.screen === "cup_play") {
        this.loft = !this.loft;
        this.syncUi(true);
      }
      if (e.code === "KeyZ" && this.screen === "cup_play") this.rewindCupBeat();
      if (e.code === "KeyC") {
        if (this.screen === "cup_play") this.startCupCoachDemo();
        else if (this.screen === "section_play" || this.screen === "continuous_play" || this.screen === "blind_scan") this.startSceneCoachDemo();
      }
      if (e.code === "KeyR" && (this.screen === "section_play" || this.screen === "continuous_play" || this.screen === "blind_scan")) {
        this.retryCurrentScene();
      }
      if (e.code === "KeyN") {
        if (this.screen === "cup_play" && this.matchPhase === "review") this.nextCupMoment();
        else if ((this.screen === "section_play" || this.screen === "continuous_play" || this.screen === "blind_scan") && this.scenePhase === "feedback") this.advanceScene();
      }
      if (e.code === "Escape") this.goMenu();
      if (["Digit1", "Digit2", "Digit3"].includes(e.code)) {
        const idx = Number(e.code.slice(5)) - 1;
        if ((this.screen === "section_play" || this.screen === "continuous_play" || this.screen === "blind_scan") && this.scenePhase === "decide") {
          this.selectSceneChoice(idx);
        }
      }
    });
    window.addEventListener("keyup", e => {
      this.keys.delete(e.code);
      if (e.code === "KeyQ" || e.code === "KeyE") this.camCtrl.setShoulderCheck(0);
    });

    // Topbar toggles
    el("btn-cam-mode").addEventListener("click", () => {
      this.camCtrl.toggleMode();
      this.audio.play("click");
      this.syncUi(true);
    });
    el("btn-provision").addEventListener("click", () => {
      this.progress.proVision = !this.progress.proVision;
      this.saveAll();
      this.syncUi(true);
    });
    el("btn-radar").addEventListener("click", () => {
      this.progress.showRadar = !this.progress.showRadar;
      this.saveAll();
      this.syncUi(true);
    });
    el("btn-night").addEventListener("click", () => {
      this.progress.nightMatch = !this.progress.nightMatch;
      this.saveAll();
      this.syncUi(true);
    });
    el("btn-sound").addEventListener("click", () => {
      this.audio.toggle();
      this.syncUi(true);
    });
    el("btn-menu").addEventListener("click", () => this.goMenu());

    // Shoulder-check HUD buttons (touch & desktop!)
    const leftScan = el("btn-scan-left");
    const rightScan = el("btn-scan-right");
    leftScan.addEventListener("pointerdown", () => this.camCtrl.setShoulderCheck(-1));
    leftScan.addEventListener("pointerup", () => this.camCtrl.setShoulderCheck(0));
    leftScan.addEventListener("pointerleave", () => this.camCtrl.setShoulderCheck(0));
    rightScan.addEventListener("pointerdown", () => this.camCtrl.setShoulderCheck(1));
    rightScan.addEventListener("pointerup", () => this.camCtrl.setShoulderCheck(0));
    rightScan.addEventListener("pointerleave", () => this.camCtrl.setShoulderCheck(0));

    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(() => this.stadium.resize()).observe(el("viewport-wrap"));
    } else {
      window.addEventListener("resize", () => this.stadium.resize());
    }
  }

  private updateLiveHud(tel: ReturnType<FpvCameraController["telemetry"]>): void {
    const inPlay = this.screen === "cup_play" || this.screen === "section_play" || this.screen === "continuous_play" || this.screen === "blind_scan";
    const blindRadarOff = this.screen === "blind_scan" && (this.scenePhase === "observe" || this.scenePhase === "decide");
    el("radar-canvas").hidden = !this.progress.showRadar || !inPlay || blindRadarOff;
    el("scan-bar").hidden = !inPlay || this.camCtrl.mode === "overhead";

    // Pro Blind-Scan 3.0s Countdown HUD Bar
    const timerWrap = el("blind-timer");
    if (timerWrap) {
      const showTimer = this.screen === "blind_scan" && this.scenePhase === "decide";
      timerWrap.hidden = !showTimer;
      if (showTimer) {
        const frac = Math.max(0, Math.min(1, this.blindScanTimeLeft / BLIND_SCAN_SECONDS));
        timerWrap.classList.toggle("urgent", this.blindScanTimeLeft <= 1.0 && !this.blindScanTimedOut);
        timerWrap.classList.toggle("expired", this.blindScanTimedOut);
        el("blind-timer-text").textContent = this.blindScanTimedOut
          ? "TIME UP — PRESS ARRIVED!"
          : `PRO BLIND SCAN · NO RADAR · ${this.blindScanTimeLeft.toFixed(1)}s`;
        el("blind-timer-fill").style.width = `${(frac * 100).toFixed(1)}%`;
      }
    }

    const badge = el("scan-badge");
    badge.classList.toggle("done", this.scanAwardedForMoment || tel.scannedComplete);
    badge.textContent = this.scanAwardedForMoment || tel.scannedComplete
      ? "Scanned! ✓"
      : "Scan Left / Right (Q / E)";

    const leftHint = el("blind-left");
    const rightHint = el("blind-right");
    leftHint.hidden = !inPlay || this.camCtrl.mode === "overhead" || tel.leftBlindCount === 0;
    rightHint.hidden = !inPlay || this.camCtrl.mode === "overhead" || tel.rightBlindCount === 0;
    leftHint.textContent = `← Check Left (${tel.leftBlindCount})`;
    rightHint.textContent = `Check Right (${tel.rightBlindCount}) →`;

    const aimPill = el("aim-pill");
    if (this.screen === "cup_play" && this.matchPhase === "freeze" && this.previewAction) {
      aimPill.hidden = false;
      const lbl = this.previewAction.kind.toUpperCase() + (this.previewAction.loft ? " (LOFT)" : "") +
        (this.previewAction.target_key ? " → " + this.previewAction.target_key.toUpperCase() : "");
      aimPill.textContent = lbl;
    } else {
      aimPill.hidden = true;
    }
  }

  private syncUi(force: boolean): void {
    if (typeof document === "undefined") return;
    el("btn-cam-mode").textContent = this.camCtrl.mode === "fpv" ? "View: First-Person (O)" : "View: Coach Overhead (O)";
    el("btn-provision").classList.toggle("active", this.progress.proVision);
    el("btn-radar").classList.toggle("active", this.progress.showRadar);
    el("btn-night").textContent = this.progress.nightMatch ? "Night Lights" : "Day Match";
    el("btn-sound").textContent = this.audio.enabled ? "Sound: ON" : "Sound: OFF";
    el("btn-menu").hidden = this.screen === "menu";

    const sig = [
      this.screen, this.matchPhase, this.momentIdx, this.loft, this.offballIntent,
      this.scenePhase, this.sceneIdx, this.selectedChoiceIdx, this.previewChoiceIdx,
      this.activeNode?.id ?? "", this.camCtrl.mode, this.progress.proVision
    ].join("|");
    if (!force && sig === this.lastUiSig) return;
    this.lastUiSig = sig;
    this.renderPanel();
  }

  private renderPanel(): void {
    const panel = el("coach-panel");

    if (this.screen === "menu") {
      const r = this.cupStore.radar;
      panel.innerHTML = `
        <div class="panel-header">
          <span class="badge">3D FIRST-PERSON SCANNING LAB</span>
          <h2>Step Into YOU's Boots</h2>
          <p>Turn your head to scan the pitch (Drag, Arrows, or Q/E Shoulder-Check), spot passing lanes in 3D, and switch to Coach Overhead (O) anytime.</p>
        </div>
        <div class="menu-grid">
          <button class="menu-card featured" data-nav="cup"><strong>🏆 Match Day Cup (3D Freeze-Frame)</strong><span>6 matches · 18 moments · Direct 3D pass, loft, dribble &amp; shoot</span></button>
          <button class="menu-card pro-scan-card" data-nav="blind_scan"><strong>🎯 Pro Blind-Scan Challenge (3.0s)</strong><span>No radar · 3-second shoulder scan clock · Best ${this.progress.blindScanBestScore}/6${this.progress.blindScanBestAvgSec !== null ? ` · Avg ${this.progress.blindScanBestAvgSec.toFixed(2)}s` : ""}</span></button>
          <button class="menu-card" data-nav="continuous"><strong>⚡ Continuous Play (24 Episodes)</strong><span>8 match task families · 197 branching 3D decisions</span></button>
          <button class="menu-card" data-sec="1"><strong>1 · Read &amp; Receive</strong><span>First touch, shielding, turning under pressure</span></button>
          <button class="menu-card" data-sec="2"><strong>2 · Pass, Carry &amp; Support</strong><span>Find open lanes, combine &amp; keep possession</span></button>
          <button class="menu-card" data-sec="3"><strong>3 · Find Attacking Space</strong><span>Through-balls, overlaps &amp; finishing angles</span></button>
          <button class="menu-card" data-sec="4"><strong>4 · Defend &amp; Recover</strong><span>Goal-side cover, pressing &amp; stopping crosses</span></button>
          <button class="menu-card" data-nav="mixed"><strong>🎲 Mixed Tactical Round</strong><span>6 shuffled 3D situations across all 4 topics</span></button>
        </div>
        <div class="iq-strip">
          <span>Vision <b>${r.vision}</b></span>
          <span>Spacing <b>${r.spacing}</b></span>
          <span>Timing <b>${r.timing}</b></span>
          <span>Defending <b>${r.defending}</b></span>
          <span>Scans <b>${this.progress.scansCompleted}</b></span>
        </div>`;
    } else if (this.screen === "cup_browser") {
      const cards = this.data.cups.flatMap(cup =>
        cup.matches.map(m => {
          const rec = this.cupStore.matchResults[m.id];
          const stars = rec ? "★".repeat(rec.stars) : "☆☆☆";
          return `<button class="menu-card" data-match="${m.id}"><strong>${escapeHtml(m.title)}</strong><span>${escapeHtml(cup.title)} · ${m.rules_mode.toUpperCase()} · ${stars}</span></button>`;
        })
      ).join("");
      panel.innerHTML = `
        <div class="panel-header">
          <span class="badge">MATCH DAY CUP · 7v7 &amp; 9v9</span>
          <h2>Choose a 3D Match</h2>
          <p>Tap teammates in 3D to pass to feet, tap space ahead for through-balls, or tap the goal corners to shoot!</p>
        </div>
        <div class="menu-grid">${cards}</div>`;
    } else if (this.screen === "play_browser") {
      const fams = this.data.play_families.map((name, i) =>
        `<button class="menu-card" data-family="${i + 1}"><strong>${i + 1} · ${escapeHtml(name)}</strong><span>3 branching match episodes in 3D FPV</span></button>`
      ).join("");
      panel.innerHTML = `
        <div class="panel-header">
          <span class="badge">CONTINUOUS PLAY · 197 NODES</span>
          <h2>Choose a Match Task Family</h2>
          <p>Every choice shapes the next 3D picture on the field.</p>
        </div>
        <div class="menu-grid">${fams}</div>`;
    } else if (this.screen === "cup_play" && this.activeMatch) {
      const moment = this.activeMatch.moments[this.momentIdx];
      const st = this.stateStack[this.stateStack.length - 1];
      const lastRes = this.beatResults[this.beatResults.length - 1];

      if (this.matchPhase === "summary") {
        const avg = Math.round(this.momentStars.reduce((a, b) => a + b, 0) / Math.max(1, this.momentStars.length));
        panel.innerHTML = `
          <div class="panel-header">
            <span class="badge">FULL TIME · ${this.homeGoals} - ${this.awayGoals}</span>
            <h2>${escapeHtml(this.activeMatch.title)} Complete! ${"★".repeat(avg)}</h2>
            <p>Great 3D scanning and decision making. Your Soccer IQ radar has been updated!</p>
          </div>
          <div class="action-row">
            <button class="btn primary" data-nav="cup">Back to Match Day Cup</button>
            <button class="btn secondary" data-nav="menu">Main Menu</button>
          </div>`;
      } else if (this.matchPhase === "review" && lastRes) {
        panel.innerHTML = `
          <div class="panel-header">
            <span class="badge">${lastRes.outcome.toUpperCase()} · ${"★".repeat(lastRes.stars)}</span>
            <h2>${escapeHtml(lastRes.feedback)}</h2>
            <p>${lastRes.badges.length ? "Badges: " + escapeHtml(lastRes.badges.join(" · ")) : "Toggle Coach Overhead (O) or run Coach Demo (C) to compare angles."}</p>
          </div>
          <div class="action-row">
            <button class="btn primary" data-cup-act="next">Next Moment (N) →</button>
            <button class="btn secondary" data-cup-act="coach">Coach Demo (C)</button>
            <button class="btn secondary" data-cup-act="rewind">Rewind Beat (Z)</button>
          </div>`;
      } else {
        const anchors = this.sim.guidedAnchors(st);
        const anchorBtns = anchors.map(([label], i) =>
          `<button class="btn choice" data-anchor="${i}">${escapeHtml(label)}</button>`
        ).join("");
        panel.innerHTML = `
          <div class="panel-header">
            <span class="badge">${escapeHtml(this.activeMatch.title)} · Moment ${this.momentIdx + 1}/${this.activeMatch.moments.length} · Score ${st.home_score}-${st.away_score}</span>
            <h2>${escapeHtml(moment.cue)}</h2>
            <p>Click directly on the 3D pitch, teammates, or goal corners — or use quick actions below.</p>
          </div>
          <div class="action-row">${anchorBtns}</div>
          <div class="tactical-row">
            <button class="pill ${this.loft ? "active" : ""}" data-cup-act="loft">Loft Chip (L): ${this.loft ? "ON" : "OFF"}</button>
            <button class="pill" data-cup-act="offball">Off-Ball (D): ${this.offballIntent.toUpperCase()}</button>
            <button class="pill" data-cup-act="rewind" ${this.beatResults.length ? "" : "disabled"}>Rewind (Z)</button>
            <button class="pill" data-cup-act="coach">Coach Demo (C)</button>
          </div>`;
      }
    } else if ((this.screen === "section_play" || this.screen === "continuous_play" || this.screen === "blind_scan") && this.currentScene) {
      if (this.scenePhase === "summary") {
        if (this.screen === "blind_scan") {
          const avg = this.blindStats.recordedDecisions > 0
            ? (this.blindStats.totalDecisionSec / this.blindStats.recordedDecisions).toFixed(2)
            : "0.00";
          const rank = this.blindStats.proScannerCount >= 5
            ? "ACADEMY CAPTAIN ★★★"
            : this.blindStats.proScannerCount >= 3
              ? "PRO SCANNER ★★"
              : "RISING SCANNER ★";
          panel.innerHTML = `
            <div class="panel-header">
              <span class="badge">PRO BLIND-SCAN COMPLETE · ${rank}</span>
              <h2>Best Choices: ${this.roundCorrect}/${this.roundTotal} · On-Time (&lt;3s): ${this.blindStats.onTimeCount}/${this.roundTotal}</h2>
              <p>Pro Scan Bonuses (Scanned + Best Choice in 3s): <b>${this.blindStats.proScannerCount}</b> · Average Speed: <b>${avg}s</b> · Record: <b>${this.progress.blindScanBestScore}/6</b></p>
            </div>
            <div class="action-row">
              <button class="btn primary" data-nav="blind_scan">Run Pro Blind-Scan Again</button>
              <button class="btn secondary" data-nav="menu">Main Menu</button>
            </div>`;
        } else {
          panel.innerHTML = `
            <div class="panel-header">
              <span class="badge">ROUND COMPLETE</span>
              <h2>Score: ${this.roundCorrect} / ${this.roundTotal} First-Try Best Choices</h2>
              <p>Total 3D field scans completed: ${this.progress.scansCompleted}. Keep checking your shoulders before the ball arrives!</p>
            </div>
            <div class="action-row">
              <button class="btn primary" data-nav="menu">Main Menu</button>
              <button class="btn secondary" data-nav="cup">Try Match Day Cup</button>
            </div>`;
        }
      } else if (this.scenePhase === "feedback" && this.selectedChoiceIdx !== null) {
        const chosen = this.shuffledChoices[this.selectedChoiceIdx];
        const tag = chosen.rating === 2 ? "GREAT DECISION! ★★★" : chosen.rating === 1 ? "PLAYABLE OPTION ★★" : "RISKY CHOICE ★";
        const scanNote = this.screen === "blind_scan"
          ? (this.blindStats.lastProBonus
              ? ` · ⚡ PRO SCAN BONUS (${this.blindStats.lastDecisionSec?.toFixed(2)}s)!`
              : this.blindStats.lastTimedOut
                ? " · ⏱ Late Scan (Press arrived after 3.0s)"
                : ` · ⏱ Decided in ${this.blindStats.lastDecisionSec?.toFixed(2)}s`)
          : "";
        panel.innerHTML = `
          <div class="panel-header">
            <span class="badge">${tag}${scanNote}</span>
            <h2>${escapeHtml(chosen.outcome)}</h2>
            <p>${escapeHtml(chosen.explanation)}</p>
          </div>
          <div class="action-row">
            <button class="btn primary" data-scene-act="next">Next (N) →</button>
            <button class="btn secondary" data-scene-act="coach">Coach Demo (C)</button>
            <button class="btn secondary" data-scene-act="retry">Try Another Choice (R)</button>
          </div>`;
      } else {
        const choiceBtns = this.shuffledChoices.map((c, idx) =>
          `<button class="btn choice ${this.previewChoiceIdx === idx ? "highlighted" : ""}" data-choice="${idx}" style="border-left: 5px solid ${ROUTE_COLORS[idx % ROUTE_COLORS.length]}"><strong>${idx + 1}</strong> ${escapeHtml(c.label)}</button>`
        ).join("");
        const subtitle = this.screen === "blind_scan"
          ? `🎯 PRO BLIND-SCAN · NO RADAR · ${this.sceneIdx + 1} / ${this.sceneQueue.length}`
          : this.screen === "continuous_play"
            ? `${this.data.play_families[this.activeFamilyIdx - 1] ?? "Continuous Play"} · Episode ${this.episodeIdx + 1}/${this.episodeQueue.length}`
            : `Situation ${this.sceneIdx + 1} / ${this.sceneQueue.length}`;
        panel.innerHTML = `
          <div class="panel-header">
            <span class="badge">${escapeHtml(subtitle)}</span>
            <h2>${escapeHtml(this.currentScene.title)}</h2>
            <p>${escapeHtml(this.currentScene.cue ?? this.currentScene.prompt ?? this.currentScene.coach_note ?? "Scan the 3D field and choose the best option.")}</p>
          </div>
          <div class="choices-col">${choiceBtns}</div>`;
      }
    }

    this.bindPanelEvents(panel);
  }

  private bindPanelEvents(panel: HTMLElement): void {
    for (const btn of Array.from(panel.querySelectorAll<HTMLButtonElement>("[data-nav]"))) {
      btn.addEventListener("click", () => {
        this.audio.play("click");
        const nav = btn.dataset.nav;
        if (nav === "cup") this.openCupBrowser();
        else if (nav === "blind_scan") this.startBlindScanChallenge();
        else if (nav === "continuous") this.openPlayBrowser();
        else if (nav === "mixed") this.startMixedRound();
        else this.goMenu();
      });
    }
    for (const btn of Array.from(panel.querySelectorAll<HTMLButtonElement>("[data-sec]"))) {
      btn.addEventListener("click", () => {
        this.audio.play("click");
        this.startSectionRound(Number(btn.dataset.sec));
      });
    }
    for (const btn of Array.from(panel.querySelectorAll<HTMLButtonElement>("[data-match]"))) {
      btn.addEventListener("click", () => this.startCupMatch(btn.dataset.match!));
    }
    for (const btn of Array.from(panel.querySelectorAll<HTMLButtonElement>("[data-family]"))) {
      btn.addEventListener("click", () => this.startContinuousFamily(Number(btn.dataset.family)));
    }
    for (const btn of Array.from(panel.querySelectorAll<HTMLButtonElement>("[data-anchor]"))) {
      btn.addEventListener("click", () => {
        const st = this.stateStack[this.stateStack.length - 1];
        const anchors = this.sim.guidedAnchors(st);
        const picked = anchors[Number(btn.dataset.anchor)];
        if (picked) this.commitCupAction({ ...picked[1], loft: this.loft });
      });
    }
    for (const btn of Array.from(panel.querySelectorAll<HTMLButtonElement>("[data-cup-act]"))) {
      btn.addEventListener("click", () => {
        const act = btn.dataset.cupAct;
        if (act === "loft") { this.loft = !this.loft; this.syncUi(true); }
        else if (act === "offball") { this.offballIntent = this.offballIntent === "call" ? "decoy" : "call"; this.syncUi(true); }
        else if (act === "rewind") this.rewindCupBeat();
        else if (act === "coach") this.startCupCoachDemo();
        else if (act === "next") this.nextCupMoment();
      });
    }
    for (const btn of Array.from(panel.querySelectorAll<HTMLButtonElement>("[data-choice]"))) {
      const idx = Number(btn.dataset.choice);
      btn.addEventListener("mouseenter", () => {
        this.previewChoiceIdx = idx;
      });
      btn.addEventListener("click", () => this.selectSceneChoice(idx));
    }
    for (const btn of Array.from(panel.querySelectorAll<HTMLButtonElement>("[data-scene-act]"))) {
      btn.addEventListener("click", () => {
        const act = btn.dataset.sceneAct;
        if (act === "next") this.advanceScene();
        else if (act === "coach") this.startSceneCoachDemo();
        else if (act === "retry") this.retryCurrentScene();
      });
    }
  }

  cameraMode(): CameraMode {
    return this.camCtrl.mode;
  }
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  window.addEventListener("DOMContentLoaded", () => {
    const w = window as unknown as {
      SOCCER_SMART_DATA?: SoccerSmartData;
      SoccerSmartSim?: SoccerSmartSimKernel;
      soccerSmart3D?: SoccerSmart3DApp;
    };
    if (document.getElementById("stadium-canvas") && w.SOCCER_SMART_DATA && w.SoccerSmartSim) {
      w.soccerSmart3D = new SoccerSmart3DApp(w.SOCCER_SMART_DATA, w.SoccerSmartSim);
    }
  });
}
