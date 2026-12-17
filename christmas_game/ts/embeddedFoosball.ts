import { FoosballApp, type FoosballUiSnapshot, type StartMatchConfig } from "../../foosball/ts/app";
import type { SceneStats } from "../../foosball/ts/scene3d";
import type {
  AiLevel,
  CameraMode,
  ControlMode,
  GameMode,
  PlayerSlot,
  TeamColorTheme
} from "../../foosball/ts/types";

export class EmbeddedFoosballController {
  readonly app: FoosballApp;
  active = false;

  constructor(canvas: HTMLCanvasElement | null, headless = false) {
    this.app = new FoosballApp(canvas ?? { clientWidth: 800, clientHeight: 500 }, {
      headless: headless || !canvas,
      cameraMode: "angled"
    });
  }

  open(preferTwoPlayer = false): void {
    this.active = true;
    this.app.audio.unlock();
    if (this.app.game.phase === "menu" || this.app.game.phase === "gameover") {
      this.app.startMatch({
        mode: preferTwoPlayer ? "2p_pvp" : "1p",
        aiLevel: "rookie",
        targetScore: 5,
        controlMode: "sync"
      });
    }
    this.app.resize();
  }

  toggleQuickMode(): GameMode {
    const next: GameMode = this.app.game.mode === "2p_pvp" ? "1p" : "2p_pvp";
    this.app.startMatch({
      mode: next,
      aiLevel: "rookie",
      targetScore: 5,
      controlMode: "sync"
    });
    return next;
  }

  close(): void {
    this.active = false;
    this.app.setTouchSlide("p1", 0);
    this.app.setTouchSlide("p2", 0);
    this.app.setTouchKick("p1", false);
    this.app.setTouchKick("p2", false);
    this.app.setTouchLift("p1", false);
    this.app.setTouchLift("p2", false);
    // Clear any latched keys while preserving match score/state if desired
    for (const k of [
      "w",
      "s",
      "a",
      "d",
      " ",
      "ArrowUp",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "Enter"
    ]) {
      this.app.handleKeyUp(k);
    }
  }

  startMatch(config: StartMatchConfig = {}): void {
    this.app.startMatch(config);
  }

  setMode(mode: GameMode): void {
    this.app.game.setMode(mode);
  }

  setAiLevel(level: AiLevel): void {
    this.app.game.setAiLevel(level);
  }

  setTargetScore(score: 5 | 7 | 10): void {
    this.app.game.setTargetScore(score);
  }

  returnToMenu(): void {
    this.app.returnToMenu();
  }

  cycleCameraMode(): CameraMode {
    return this.app.cycleCameraMode();
  }

  toggleControlMode(): ControlMode {
    return this.app.toggleControlMode();
  }

  cycleTheme(): TeamColorTheme {
    return this.app.cycleTheme();
  }

  toggleMute(): boolean {
    return this.app.toggleMute();
  }

  handleKeyDown(key: string): void {
    if (!this.active) return;
    this.app.handleKeyDown(key);
  }

  handleKeyUp(key: string): void {
    this.app.handleKeyUp(key);
  }

  setTouchSlide(slot: PlayerSlot, value: number): void {
    if (!this.active) return;
    this.app.setTouchSlide(slot, value);
  }

  setTouchKick(slot: PlayerSlot, held: boolean): void {
    if (!this.active) return;
    this.app.setTouchKick(slot, held);
  }

  setTouchLift(slot: PlayerSlot, held: boolean): void {
    if (!this.active) return;
    this.app.setTouchLift(slot, held);
  }

  resize(): void {
    this.app.resize();
  }

  stepAndRender(dt: number): void {
    if (!this.active) return;
    this.app.tick(dt);
    this.app.render();
  }

  getUiState(): FoosballUiSnapshot {
    return this.app.uiState();
  }

  getSceneStats(): SceneStats {
    return this.app.sceneStats();
  }
}
