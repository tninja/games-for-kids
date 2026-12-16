import { ART, HEROES, hero, type HeroId, type Point } from "../../pokemon_fight/ts/data";
import { FORMS, INTRO_SECONDS } from "../../pokemon_fight/ts/evolution";
import { COMBOS, UPGRADES } from "../../pokemon_fight/ts/upgrades";
import { stage, type StageId } from "../../pokemon_fight/ts/stages";
import { DEFAULT_DIFFICULTY, difficulty, validDifficulty, type DifficultyId } from "../../pokemon_fight/ts/difficulty";
import { FpsArtwork } from "./artwork";
import { defaultMix, FpsSounds, type Mix } from "./audio3d";
import { FPS_STAGES, FpsArenaGame, type FpsInput, type Phase } from "./game";
import { drawRadar, drawViewmodel } from "./radar";
import { FpsRenderer3D } from "./renderer3d";

export { DIFFICULTIES, DEFAULT_DIFFICULTY } from "../../pokemon_fight/ts/difficulty";
export { HEROES, ART, COVER, WIDTH, HEIGHT, RADIUS } from "../../pokemon_fight/ts/data";
export { UPGRADES } from "../../pokemon_fight/ts/upgrades";
export { FPS_STAGES, FPS_STAGE_IDS, FpsArenaGame, AIM_ASSIST_CONE, DEFAULT_YAW } from "./game";
export { FpsRenderer3D, WORLD_SCALE, EYE_HEIGHT, toWorldX, toWorldZ } from "./renderer3d";
export { FpsSounds } from "./audio3d";

interface FpsPreferences {
  character: HeroId;
  buddy: HeroId;
  companion: boolean;
  difficulty: DifficultyId;
  practiced: boolean;
  sound: boolean;
  autoFire: boolean;
  mix: Mix;
  stage: StageId;
  cleared: StageId[];
  bonuses: StageId[];
}

const STORAGE_KEY = "pocket-arena-fps-v1";
const validHero = (id: unknown): id is HeroId => HEROES.some(item => item.id === id);
const validFpsStage = (id: unknown): id is StageId => FPS_STAGES.some(item => item.id === id);

function loadPreferences(): FpsPreferences {
  const coarse = typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia("(pointer: coarse)").matches
    : false;
  const defaults: FpsPreferences = {
    character: "steelix",
    buddy: "duskull",
    companion: true,
    difficulty: DEFAULT_DIFFICULTY,
    practiced: false,
    sound: true,
    autoFire: coarse,
    mix: { ...defaultMix },
    stage: 0,
    cleared: [],
    bonuses: []
  };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null") as Partial<FpsPreferences> | null;
    if (!saved || typeof saved !== "object") return defaults;
    for (const channel of Object.keys(defaultMix) as (keyof Mix)[]) {
      const level = saved.mix?.[channel];
      if (typeof level === "number" && Number.isFinite(level) && level >= 0 && level <= 100) {
        defaults.mix[channel] = Math.round(level);
      }
    }
    return {
      mix: defaults.mix,
      character: validHero(saved.character) ? saved.character : defaults.character,
      buddy: validHero(saved.buddy) ? saved.buddy : defaults.buddy,
      companion: typeof saved.companion === "boolean" ? saved.companion : true,
      difficulty: validDifficulty(saved.difficulty) ? saved.difficulty : DEFAULT_DIFFICULTY,
      practiced: saved.practiced === true,
      sound: saved.sound !== false,
      autoFire: typeof saved.autoFire === "boolean" ? saved.autoFire : coarse,
      stage: validFpsStage(saved.stage) ? saved.stage : 0,
      cleared: Array.isArray(saved.cleared) ? [...new Set(saved.cleared.filter(validFpsStage))] : [],
      bonuses: Array.isArray(saved.bonuses) ? [...new Set(saved.bonuses.filter(validFpsStage))] : []
    };
  } catch {
    return defaults;
  }
}

function element<T extends HTMLElement>(id: string): T {
  return document.getElementById(id) as T;
}

function text(id: string, value: string): void {
  const node = element(id);
  if (node && node.textContent !== value) node.textContent = value;
}

export class PokemonFpsApp {
  game: FpsArenaGame | null = null;
  readonly art = new FpsArtwork();
  readonly renderer: FpsRenderer3D;
  readonly sound = new FpsSounds();

  private prefs = loadPreferences();
  private keys = new Set<string>();
  private stick: Point = { x: 0, y: 0 };
  private stickPointer: number | null = null;
  private lookPointer: number | null = null;
  private lookLastX = 0;
  private pendingTurn = 0;
  private mouseFire = false;
  private touchFire = false;
  private specialQueued = false;
  private pointerLocked = false;
  private strafeSway = 0;
  private turnSway = 0;

  private lastTime = 0;
  private accumulator = 0;
  private lastPhase: Phase | null = null;
  private lastHp = -1;
  private progressFinished = false;
  private focusLost = false;
  private previousLevels = { ...defaultMix };

  constructor(headless = false) {
    this.renderer = new FpsRenderer3D(element<HTMLCanvasElement>("arena"), this.art, headless);
    this.sound.enabled = this.prefs.sound;
    this.sound.mix = this.prefs.mix;
    this.makeSelection();
    this.makeStages();
    this.bindControls();
    this.updateSound();
    this.updateAutoFireButton();

    void this.art.load(() => {
      for (const item of HEROES) this.drawPortrait(element<HTMLCanvasElement>("portrait-" + item.id), item.id);
      this.renderer.refreshCardTextures();
      this.progressFinished = this.art.loaded === Object.keys(ART).length;
      text(
        "art-status",
        this.progressFinished
          ? this.art.failed.length
            ? "Some card pictures could not load. Color badges will stand in."
            : "Your real card pictures are ready for 3D battle."
          : "Opening your card pictures... " + this.art.loaded + " / " + Object.keys(ART).length
      );
      this.updateStart();
    });

    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(() => this.renderer.resize()).observe(element("arena-wrap"));
    } else {
      window.addEventListener("resize", () => this.renderer.resize());
    }
    requestAnimationFrame(time => this.frame(time));
  }

  private drawPortrait(canvas: HTMLCanvasElement, id: HeroId): void {
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    this.art.paint(ctx, id, 0, 0, canvas.width, canvas.height);
  }

  private save(): void {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.prefs)); }
    catch { /* Saving is optional. */ }
  }

  private releasePointerLock(): void {
    try {
      if (document.pointerLockElement) document.exitPointerLock();
    } catch { /* Pointer Lock exit is optional. */ }
  }

  private updateAutoFireButton(): void {
    const btn = element<HTMLButtonElement>("touch-autofire");
    if (!btn) return;
    btn.setAttribute("aria-pressed", String(this.prefs.autoFire));
    btn.textContent = this.prefs.autoFire ? "Auto-Fire: ON" : "Auto-Fire: OFF";
  }

  private makeSelection(): void {
    const list = element("characters");
    for (const item of HEROES) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "character";
      button.dataset.character = item.id;
      button.style.setProperty("--hero-color", item.color);
      button.innerHTML =
        '<span class="portrait-frame"><canvas id="portrait-' + item.id + '" width="384" height="256" aria-hidden="true"></canvas>' +
        '<span class="selected-mark" aria-hidden="true">&#10003;</span></span>' +
        '<span class="character-name">' + item.name + '</span>' +
        '<span class="character-title">' + item.title + "</span>";
      button.addEventListener("click", () => {
        this.sound.unlock();
        this.prefs.character = item.id;
        if (this.prefs.buddy === item.id) this.prefs.buddy = HEROES.find(other => other.id !== item.id)!.id;
        this.refreshSelection();
        this.save();
      });
      list.append(button);
      this.drawPortrait(element<HTMLCanvasElement>("portrait-" + item.id), item.id);
    }
    element<HTMLInputElement>("companion").checked = this.prefs.companion;
    element<HTMLSelectElement>("difficulty").value = this.prefs.difficulty;
    text("difficulty-hint", difficulty(this.prefs.difficulty).description);
    this.refreshSelection();
  }

  private refreshSelection(): void {
    const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>(".character"));
    for (const node of buttons) node.setAttribute("aria-pressed", String(node.dataset.character === this.prefs.character));
    const chosen = hero(this.prefs.character);
    text("selection-description", chosen.name + ": " + chosen.description + " Special: " + chosen.special + ".");
    const select = element<HTMLSelectElement>("buddy-character");
    const others = HEROES.filter(item => item.id !== this.prefs.character);
    if (!others.some(item => item.id === this.prefs.buddy)) this.prefs.buddy = others[0].id;
    select.innerHTML = "";
    for (const item of others) {
      const option = document.createElement("option");
      option.value = item.id;
      option.textContent = item.name;
      select.append(option);
    }
    select.value = this.prefs.buddy;
    element("buddy-choice").hidden = !this.prefs.companion;
    this.updateStart();
  }

  private makeStages(): void {
    const list = element("stage-list");
    list.innerHTML = "";
    for (const item of FPS_STAGES) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "stage-card";
      button.dataset.stage = String(item.id);
      button.style.setProperty("--stage-accent", item.colors.accent);
      button.innerHTML =
        '<span class="stage-top"><span class="stage-number">STAGE ' + (item.id + 1) + '</span><span class="stage-badge" aria-hidden="true">' + item.symbol + "</span></span>" +
        "<strong>" + item.name + "</strong><small>Leader: " + item.boss.name + "</small>" +
        '<span class="stage-goal">' + item.goal.label + "</span>";
      button.addEventListener("click", () => {
        this.sound.unlock();
        this.prefs.stage = item.id;
        this.refreshStages();
        this.save();
      });
      list.append(button);
    }
    this.refreshStages();
  }

  private refreshStages(): void {
    for (const button of Array.from(document.querySelectorAll<HTMLButtonElement>(".stage-card"))) {
      const id = Number(button.dataset.stage) as StageId;
      button.setAttribute("aria-pressed", String(id === this.prefs.stage));
      button.classList.toggle("cleared", this.prefs.cleared.includes(id));
      button.classList.toggle("bonus-cleared", this.prefs.bonuses.includes(id));
    }
    const chosen = stage(this.prefs.stage);
    const cleared = this.prefs.cleared.includes(chosen.id) ? " Badge earned!" : "";
    const bonus = this.prefs.bonuses.includes(chosen.id) ? " Bonus star earned!" : "";
    text("badge-count", this.prefs.cleared.length + " / " + FPS_STAGES.length + " badges");
    text("stage-hint", chosen.name + ": " + chosen.subtitle + ". Bonus: " + chosen.goal.label + "." + cleared + bonus);
  }

  private updateStart(): void {
    const start = element<HTMLButtonElement>("start");
    start.disabled = !this.progressFinished && this.art.loaded === 0;
  }

  private bindControls(): void {
    element("start").addEventListener("click", () => this.startGame(!this.prefs.practiced));
    element("practice-again").addEventListener("click", () => this.startGame(true));
    element("skip-practice").addEventListener("click", () => this.game?.finishPractice());
    element("skip-evolution").addEventListener("click", () => this.game?.finishEvolution());
    element("pause").addEventListener("click", () => this.togglePause());
    element("resume").addEventListener("click", () => this.togglePause(false));
    element("restart").addEventListener("click", () => this.startGame(false));
    element("retry").addEventListener("click", () => this.startGame(false));
    element("next-stage").addEventListener("click", () => {
      const idx = FPS_STAGES.findIndex(item => item.id === this.prefs.stage);
      const next = FPS_STAGES[(idx + 1) % FPS_STAGES.length];
      this.prefs.stage = next.id;
      this.refreshStages();
      this.save();
      this.startGame(false);
    });
    element("pause-home").addEventListener("click", () => this.showHome());
    element("choose-again").addEventListener("click", () => this.showHome());
    element("sound").addEventListener("click", () => this.toggleSound());
    element("pause-sound").addEventListener("click", () => this.toggleSound());
    for (const channel of Object.keys(defaultMix) as (keyof Mix)[]) {
      element("toggle-" + channel).addEventListener("click", () => this.toggleChannel(channel));
      element<HTMLInputElement>("level-" + channel).addEventListener("input", event => {
        this.setChannel(channel, Number((event.target as HTMLInputElement).value));
      });
    }
    element<HTMLInputElement>("companion").addEventListener("change", event => {
      this.prefs.companion = (event.target as HTMLInputElement).checked;
      this.refreshSelection();
      this.save();
    });
    element<HTMLSelectElement>("buddy-character").addEventListener("change", event => {
      this.prefs.buddy = (event.target as HTMLSelectElement).value as HeroId;
      this.save();
    });
    element<HTMLSelectElement>("difficulty").addEventListener("change", event => {
      const value = (event.target as HTMLSelectElement).value;
      this.prefs.difficulty = validDifficulty(value) ? value : DEFAULT_DIFFICULTY;
      text("difficulty-hint", difficulty(this.prefs.difficulty).description);
      this.save();
    });

    // Keyboard input
    const handledKeys = new Set([
      "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
      "KeyW", "KeyA", "KeyS", "KeyD", "KeyQ", "KeyE", "Space"
    ]);
    window.addEventListener("keydown", event => {
      if (event.code === "Escape") {
        if (this.game && (this.game.phase === "playing" || this.game.phase === "practice") && !this.pointerLocked) {
          this.togglePause(true);
        }
        return;
      }
      if (this.game?.phase === "upgrade" && ["1", "2", "3"].includes(event.key)) {
        const choice = this.game.upgradeChoices[Number(event.key) - 1];
        if (choice) { this.chooseUpgrade(choice.id); event.preventDefault(); }
        return;
      }
      if (event.code === "KeyP" && this.game && (this.game.phase === "playing" || this.game.phase === "practice" || this.game.phase === "paused")) {
        this.togglePause();
        return;
      }
      if (event.code === "KeyE" && this.game && (this.game.phase === "playing" || this.game.phase === "practice")) {
        this.specialQueued = true;
      }
      if (handledKeys.has(event.code)) {
        if (this.game && (this.game.phase === "playing" || this.game.phase === "practice")) event.preventDefault();
        this.sound.unlock();
        this.keys.add(event.code);
      }
    });
    window.addEventListener("keyup", event => this.keys.delete(event.code));
    window.addEventListener("blur", () => {
      this.keys.clear();
      this.mouseFire = false;
      this.touchFire = false;
      this.stick = { x: 0, y: 0 };
      this.focusLost = true;
      this.sound.stop(false);
      if (this.game && (this.game.phase === "playing" || this.game.phase === "practice")) this.togglePause(true);
    });
    window.addEventListener("focus", () => { this.focusLost = false; });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        this.keys.clear();
        this.mouseFire = false;
        this.sound.stop(false);
        if (this.game && (this.game.phase === "playing" || this.game.phase === "practice")) this.togglePause(true);
      }
    });

    // Pointer Lock & Mouse aiming/firing on 3D canvas
    const canvas = element<HTMLCanvasElement>("arena");
    document.addEventListener("pointerlockchange", () => {
      this.pointerLocked = document.pointerLockElement === canvas;
      text(
        "lock-hint",
        this.pointerLocked
          ? "Mouse aim active (Esc to unlock)"
          : "Click arena for mouse aim · or WASD + Arrows + Space"
      );
    });

    canvas.addEventListener("contextmenu", event => event.preventDefault());
    canvas.addEventListener("pointerdown", event => {
      if (!this.game || (this.game.phase !== "playing" && this.game.phase !== "practice")) return;
      this.sound.unlock();
      if (event.pointerType === "mouse") {
        if (event.button === 2) {
          this.specialQueued = true;
          return;
        }
        this.mouseFire = true;
        if (!this.pointerLocked && typeof canvas.requestPointerLock === "function") {
          try { canvas.requestPointerLock(); } catch { /* Fallback drag/keyboard remains active. */ }
        }
        this.lookPointer = event.pointerId;
        this.lookLastX = event.clientX;
      } else {
        // Touch drag on viewport turns camera smoothly
        this.lookPointer = event.pointerId;
        this.lookLastX = event.clientX;
        canvas.setPointerCapture?.(event.pointerId);
      }
    });

    window.addEventListener("mousemove", event => {
      if (!this.game || (this.game.phase !== "playing" && this.game.phase !== "practice")) return;
      if (this.pointerLocked) {
        this.pendingTurn += event.movementX * 0.0026;
      }
    });

    canvas.addEventListener("pointermove", event => {
      if (event.pointerId !== this.lookPointer || this.pointerLocked) return;
      const dx = event.clientX - this.lookLastX;
      this.lookLastX = event.clientX;
      const sens = event.pointerType === "touch" ? 0.0062 : 0.0042;
      this.pendingTurn += dx * sens;
    });

    const endLook = (event: PointerEvent): void => {
      if (event.pointerType === "mouse") this.mouseFire = false;
      if (event.pointerId === this.lookPointer) this.lookPointer = null;
    };
    canvas.addEventListener("pointerup", endLook);
    canvas.addEventListener("pointercancel", endLook);
    window.addEventListener("mouseup", () => { this.mouseFire = false; });

    // Touch controls: Left Joystick + Fire + Auto-fire + Special
    const stick = element("joystick");
    const knob = element("stick-knob");
    const updateStick = (clientX: number, clientY: number): void => {
      const box = stick.getBoundingClientRect();
      const dx = clientX - (box.left + box.width / 2);
      const dy = clientY - (box.top + box.height / 2);
      const max = box.width * 0.36;
      const len = Math.hypot(dx, dy);
      const limited = Math.min(max, len);
      const x = len ? (dx / len) * (limited / max) : 0;
      const y = len ? (dy / len) * (limited / max) : 0;
      this.stick = { x, y };
      knob.style.transform = "translate(" + (x * max).toFixed(1) + "px," + (y * max).toFixed(1) + "px)";
    };
    const resetStick = (): void => {
      this.stickPointer = null;
      this.stick = { x: 0, y: 0 };
      knob.style.transform = "translate(0px,0px)";
    };
    stick.addEventListener("pointerdown", event => {
      this.sound.unlock();
      this.stickPointer = event.pointerId;
      stick.setPointerCapture?.(event.pointerId);
      updateStick(event.clientX, event.clientY);
      event.preventDefault();
    });
    stick.addEventListener("pointermove", event => {
      if (event.pointerId === this.stickPointer) updateStick(event.clientX, event.clientY);
    });
    stick.addEventListener("pointerup", event => { if (event.pointerId === this.stickPointer) resetStick(); });
    stick.addEventListener("pointercancel", resetStick);

    const fireBtn = element("touch-fire");
    fireBtn.addEventListener("pointerdown", event => {
      this.sound.unlock();
      this.touchFire = true;
      fireBtn.classList.add("active");
      event.preventDefault();
    });
    const endTouchFire = (): void => {
      this.touchFire = false;
      fireBtn.classList.remove("active");
    };
    fireBtn.addEventListener("pointerup", endTouchFire);
    fireBtn.addEventListener("pointercancel", endTouchFire);
    fireBtn.addEventListener("pointerleave", endTouchFire);

    element("touch-special").addEventListener("click", () => {
      this.sound.unlock();
      this.specialQueued = true;
    });
    element("touch-autofire").addEventListener("click", () => {
      this.sound.unlock();
      this.prefs.autoFire = !this.prefs.autoFire;
      this.updateAutoFireButton();
      this.save();
    });
  }

  private toggleSound(): void {
    this.prefs.sound = !this.prefs.sound;
    this.sound.enabled = this.prefs.sound;
    if (this.prefs.sound) this.sound.unlock();
    else this.sound.stop();
    this.updateSound();
    this.save();
  }

  private setChannel(channel: keyof Mix, level: number): void {
    level = Math.max(0, Math.min(100, Math.round(level)));
    this.prefs.mix[channel] = level;
    if (level > 0) this.previousLevels[channel] = level;
    this.sound.mix = this.prefs.mix;
    this.sound.unlock();
    if (!level && channel === "effects") this.sound.stopEffects();
    this.updateSound();
    this.save();
  }

  private toggleChannel(channel: keyof Mix): void {
    const level = this.prefs.mix[channel];
    this.setChannel(channel, level > 0 ? 0 : this.previousLevels[channel] || defaultMix[channel]);
  }

  private updateSound(): void {
    for (const id of ["sound", "pause-sound"]) {
      const node = element(id);
      if (!node) continue;
      node.textContent = this.prefs.sound ? "Sound on" : "Sound off";
      node.setAttribute("aria-pressed", String(this.prefs.sound));
    }
    for (const channel of Object.keys(defaultMix) as (keyof Mix)[]) {
      const level = this.prefs.mix[channel];
      const toggle = element<HTMLButtonElement>("toggle-" + channel);
      const slider = element<HTMLInputElement>("level-" + channel);
      toggle.setAttribute("aria-pressed", String(level > 0));
      toggle.disabled = !this.prefs.sound;
      slider.value = String(level);
      slider.disabled = !this.prefs.sound;
      text("value-" + channel, this.prefs.sound && level > 0 ? level + "%" : "Off");
    }
  }

  private showMixer(slotId: string): void {
    const slot = element(slotId);
    const mix = element("mix");
    if (slot && mix && mix.parentElement !== slot) slot.append(mix);
  }

  startGame(practice: boolean): void {
    this.sound.unlock();
    this.sound.stopEffects();
    this.game = new FpsArenaGame({
      character: this.prefs.character,
      buddy: this.prefs.companion ? this.prefs.buddy : null,
      difficulty: this.prefs.difficulty,
      stage: this.prefs.stage,
      practice
    });
    this.lastPhase = null;
    this.lastHp = -1;
    this.accumulator = 0;
    this.pendingTurn = 0;
    this.mouseFire = false;
    this.touchFire = false;
    this.specialQueued = false;
    this.keys.clear();

    element("selection").hidden = true;
    element("battle").hidden = false;
    element("pause-panel").hidden = true;
    element("upgrade-panel").hidden = true;
    element("result-panel").hidden = true;
    this.renderer.resize();
    this.syncHud();
  }

  private showHome(): void {
    this.releasePointerLock();
    this.game = null;
    this.lastPhase = null;
    this.sound.stopEffects();
    this.showMixer("menu-mix");
    element("selection").hidden = false;
    element("battle").hidden = true;
    element("pause-panel").hidden = true;
    element("upgrade-panel").hidden = true;
    element("result-panel").hidden = true;
    this.refreshSelection();
    this.refreshStages();
  }

  private togglePause(force?: boolean): void {
    if (!this.game) return;
    const pause = force ?? this.game.phase !== "paused";
    if (pause) {
      this.game.pause();
      this.releasePointerLock();
      this.sound.stop(false);
    } else {
      this.game.resume();
    }
    this.syncHud();
  }

  private chooseUpgrade(id: string): void {
    if (!this.game?.chooseUpgrade(id)) return;
    this.sound.play("pickup");
    this.syncHud();
  }

  private readInput(dt: number): FpsInput {
    let forward = -this.stick.y;
    let strafe = this.stick.x;
    if (this.keys.has("KeyW") || this.keys.has("ArrowUp")) forward += 1;
    if (this.keys.has("KeyS") || this.keys.has("ArrowDown")) forward -= 1;
    if (this.keys.has("KeyD")) strafe += 1;
    if (this.keys.has("KeyA")) strafe -= 1;

    let turnDelta = this.pendingTurn;
    this.pendingTurn = 0;
    const keyTurnSpeed = 2.45;
    if (this.keys.has("ArrowLeft") || this.keys.has("KeyQ")) turnDelta -= keyTurnSpeed * dt;
    if (this.keys.has("ArrowRight")) turnDelta += keyTurnSpeed * dt;

    const manualFire = this.mouseFire || this.touchFire || this.keys.has("Space");
    const autoFireNow = this.prefs.autoFire && Boolean(this.game?.aimTarget);
    const special = this.specialQueued;
    this.specialQueued = false;

    return {
      forward: Math.max(-1, Math.min(1, forward)),
      strafe: Math.max(-1, Math.min(1, strafe)),
      turnDelta,
      fire: manualFire || autoFireNow,
      special
    };
  }

  private frame(time: number): void {
    const dt = this.lastTime ? Math.min(0.05, (time - this.lastTime) / 1000) : 0;
    this.lastTime = time;

    if (this.game) {
      const wasPractice = this.game.phase === "practice";
      this.accumulator += dt;
      while (this.accumulator >= 1 / 60) {
        const input = this.readInput(1 / 60);
        this.strafeSway += (input.strafe - this.strafeSway) * 0.18;
        this.turnSway += (Math.max(-1, Math.min(1, input.turnDelta * 9)) - this.turnSway) * 0.22;
        this.game.step(1 / 60, input);
        this.accumulator -= 1 / 60;
      }
      if (wasPractice && this.game.phase === "playing" && !this.prefs.practiced) {
        this.prefs.practiced = true;
        this.save();
      }
      while (this.game.events.length) this.sound.play(this.game.events.shift()!, this.game.options.character, this.game);
      this.sound.impacts(this.game.impacts, this.game);
      this.renderer.draw(this.game, dt);
      this.game.impacts.length = 0;

      // Render heading-up radar and first-person hero card viewmodel
      drawRadar(element<HTMLCanvasElement>("radar"), this.game);
      drawViewmodel(element<HTMLCanvasElement>("viewmodel"), this.game, this.art, this.renderer.reducedMotion, this.strafeSway, this.turnSway);
      this.syncHud();
    }

    if (!this.focusLost) this.sound.update(this.game);
    requestAnimationFrame(next => this.frame(next));
  }

  private syncHud(): void {
    const game = this.game;
    if (!game) return;
    const spec = hero(game.options.character);
    text("player-name", spec.name);
    const total = Math.floor(game.elapsed);
    text("clock", Math.floor(total / 60) + ":" + String(total % 60).padStart(2, "0"));
    text("stage", game.stage + " · " + game.challenge.name.toUpperCase());

    if (this.lastHp !== game.player.hp * 100 + game.player.maxHp) {
      this.lastHp = game.player.hp * 100 + game.player.maxHp;
      const hearts = element("hearts");
      hearts.innerHTML = "";
      for (let i = 0; i < game.player.maxHp; i++) {
        const span = document.createElement("span");
        span.className = i < game.player.hp ? "heart full" : "heart";
        hearts.append(span);
      }
      element("health").setAttribute("aria-label", spec.name + " health: " + game.player.hp + " of " + game.player.maxHp + " hearts");
    }

    element<HTMLProgressElement>("energy").value = Math.round(game.player.energy);
    const specialBtn = element<HTMLButtonElement>("touch-special");
    const specialReady = game.player.energy >= 100;
    specialBtn.classList.toggle("ready", specialReady);
    specialBtn.disabled = !specialReady;

    const buddy = game.buddy;
    const buddyUpgrade = game.buddyUpgrades.length ? " · Powers " + game.buddyUpgrades.length + "/2" : "";
    text("buddy-status", buddy ? (buddy.hp > 0 ? hero(buddy.art as HeroId).name + " helping" + buddyUpgrade : "Stand near buddy to help!") : "Solo trainer");
    text("powerup-status", "Power-ups " + game.upgradesTaken.length + " / 2");

    // Evolution bar readout
    const evoStatus = element("evolution-status");
    const evo = game.evolution;
    const evoForm = FORMS[game.options.character];
    if (game.phase !== "practice" && (evo.intro > 0 || evo.active > 0 || evo.energy > 0 || evo.used)) {
      evoStatus.hidden = false;
      evoStatus.textContent = evo.intro > 0
        ? evoForm.name + "!"
        : evo.active > 0
          ? evoForm.name + " " + Math.ceil(evo.active) + "s"
          : evo.used
            ? evoForm.name + " unleashed"
            : evo.energy >= 100
              ? "Evolution ready (needs 2 power-ups)"
              : "Evolution " + Math.round(evo.energy) + "%";
    } else {
      evoStatus.hidden = true;
    }

    // Mission HUD
    text("mission-name", (game.level.id + 1) + ". " + game.level.name);
    text(
      "mission-progress",
      game.objectiveComplete
        ? "Bonus complete! " + game.level.goal.label
        : "Bonus: " + game.level.goal.label + " (" + game.objectiveProgress + "/" + game.level.goal.count + ")"
    );

    const trickStatus = element("trick-status");
    if (game.phase !== "practice" && game.level.id === 2) {
      trickStatus.hidden = false;
      trickStatus.textContent = (game.player.crystalPower ?? 0) > 0
        ? "Crystal Power " + Math.ceil(game.player.crystalPower!) + "s"
        : "Crystal tricks " + game.crystalsBroken + " / " + game.crystals.length;
    } else if (game.phase !== "practice" && game.level.id === 1) {
      trickStatus.hidden = false;
      const lit = game.lanterns.reduce((best, l) => Math.max(best, l.light), 0);
      trickStatus.textContent = lit > 0 ? "Moonlight " + Math.ceil(lit) + "s" : "Moonlights lit: " + game.moonlightsLit;
    } else {
      trickStatus.hidden = true;
    }

    // Boss bar
    const boss = game.boss;
    element("boss-hud").hidden = !boss;
    if (boss) {
      text("boss-name", game.level.boss.name.toUpperCase());
      text("boss-tip", game.bossEnraged ? "Phase 2 - watch the glowing pillars!" : "Strafe around warnings and aim steady!");
      element<HTMLProgressElement>("boss-health").value = Math.round((boss.hp / boss.maxHp) * 100);
    }

    // Crosshair aim-assist lock, hit-marker & target bar
    const locked = game.aimTarget;
    const crosshair = element("crosshair");
    crosshair.classList.toggle("locked", Boolean(locked));
    crosshair.classList.toggle("firing", game.recoil > 0.35);
    element("hit-marker").style.opacity = game.hitMarker > 0.05 ? String(game.hitMarker) : "0";

    const targetBar = element("target-bar");
    if (locked) {
      targetBar.hidden = false;
      text("target-name", locked.kind === "boss" ? game.level.boss.name : locked.art.toUpperCase());
      element<HTMLProgressElement>("target-hp").value = Math.round((locked.hp / Math.max(1, locked.maxHp)) * 100);
    } else {
      targetBar.hidden = true;
    }

    // Directional edge danger warnings & hurt vignette
    const warnings = game.edgeWarnings();
    element("warn-left").style.opacity = warnings.left.toFixed(2);
    element("warn-right").style.opacity = warnings.right.toFixed(2);
    element("warn-back").style.opacity = warnings.back.toFixed(2);
    element("warn-underfoot").style.opacity = warnings.underfoot.toFixed(2);
    element("hurt-vignette").style.opacity = (game.hurtFlash * 0.72).toFixed(2);

    // Status aura vignette (Evolution > Crystal Power > Shield)
    const statusVig = element("status-vignette");
    if (statusVig) {
      statusVig.classList.toggle("evolution", game.evolution.active > 0);
      statusVig.classList.toggle("crystal", game.evolution.active <= 0 && (game.player.crystalPower ?? 0) > 0);
      statusVig.classList.toggle("shield", game.evolution.active <= 0 && (game.player.crystalPower ?? 0) <= 0 && game.player.shield > 0);
    }

    // Special Move Banner
    const specialBanner = element("special-banner");
    const specialCast = game.featuredSpecial;
    if (specialBanner) {
      specialBanner.hidden = !specialCast;
      if (specialCast) {
        const casterSpec = hero(specialCast.hero);
        specialBanner.style.setProperty("--banner-accent", casterSpec.color);
        text("special-hero", (specialCast.companion ? "BUDDY · " : "") + casterSpec.name.toUpperCase());
        text("special-move", casterSpec.special.toUpperCase() + "!");
      }
    }

    // Toast & evolution skip
    const toast = element("toast");
    toast.textContent = game.announcement;
    toast.classList.toggle("visible", game.announcementTime > 0);
    element("practice-tip").hidden = game.phase !== "practice";
    element("skip-evolution").hidden = !(game.phase === "playing" && game.evolution.intro > 0 && game.evolution.intro <= INTRO_SECONDS - 0.5);

    // Phase-change overlay transitions (auto-release pointer lock on modal overlays!)
    if (this.lastPhase === game.phase) return;
    this.lastPhase = game.phase;
    if (game.phase === "upgrade" || game.phase === "paused" || game.phase === "won" || game.phase === "lost") {
      this.releasePointerLock();
    }

    element("pause-panel").hidden = game.phase !== "paused";
    if (game.phase === "paused") this.showMixer("pause-mix");
    element("upgrade-panel").hidden = game.phase !== "upgrade";
    if (game.phase === "upgrade") this.showUpgrades(game);

    const finished = game.phase === "won" || game.phase === "lost";
    element("result-panel").hidden = !finished;
    if (finished) this.showResult(game);
  }

  private showUpgrades(game: FpsArenaGame): void {
    text("upgrade-count", "POWER-UP " + game.upgradeRound + " OF 2");
    const buddyNote = element("buddy-upgrade-note");
    if (game.buddy && game.lastBuddyUpgrade) {
      const buddyName = hero(game.buddy.art as HeroId).name;
      const buddyCombo = game.comboForActor(game.buddy);
      buddyNote.hidden = false;
      buddyNote.textContent = buddyCombo
        ? buddyName + " learned " + game.lastBuddyUpgrade.name + " and unlocked " + buddyCombo.name + "!"
        : buddyName + " learned " + game.lastBuddyUpgrade.name + "!";
    } else {
      buddyNote.hidden = true;
    }

    const container = element("upgrade-choices");
    container.innerHTML = "";
    game.upgradeChoices.forEach((item, index) => {
      const combo = COMBOS.find(pair => pair.hero === game.options.character && pair.requires.includes(item.id));
      const partner = combo?.requires.find(id => id !== item.id);
      const completes = Boolean(partner && game.upgradesTaken.includes(partner));
      const card = document.createElement("button");
      card.type = "button";
      card.className = "upgrade-card" + (completes ? " combo-ready" : "");
      card.dataset.upgrade = item.id;
      card.innerHTML =
        '<span class="upgrade-key">' + (index + 1) + "</span>" +
        '<span class="upgrade-tag">' + (completes ? "UNLOCKS COMBO" : item.category) + "</span>" +
        "<strong>" + item.name + "</strong><span>" + item.description + "</span>" +
        (combo ? '<span class="upgrade-combo">' + (completes ? "Unlocks " + combo.name : "Combo: " + combo.name) + "</span>" : "");
      card.addEventListener("click", () => this.chooseUpgrade(item.id));
      container.append(card);
    });
  }

  private showResult(game: FpsArenaGame): void {
    const won = game.phase === "won";
    if (won) {
      if (!this.prefs.cleared.includes(game.level.id)) this.prefs.cleared.push(game.level.id);
      if (game.objectiveComplete && !this.prefs.bonuses.includes(game.level.id)) this.prefs.bonuses.push(game.level.id);
      this.save();
    }
    element("result-medal").classList.toggle("won", won);
    text("result-symbol", won ? game.level.symbol : "\u21BB");
    text("result-title", won ? game.level.name + " badge earned!" : "Great aim! Ready for another round?");
    text(
      "result-description",
      won
        ? "You defeated " + game.level.boss.name + " in first-person 3D with " + hero(game.options.character).name + "!"
        : "Your Pokemon are rested and ready to jump back in."
    );
    const total = Math.floor(game.elapsed);
    const clock = Math.floor(total / 60) + ":" + String(total % 60).padStart(2, "0");
    text(
      "result-stats",
      "Time " + clock + " · Defeated " + game.defeated + " · Shots " + game.shotsFired + " · Bonus " + game.objectiveProgress + "/" + game.level.goal.count
    );
    const names = game.upgradesTaken.map(id => UPGRADES.find(item => item.id === id)?.name ?? id);
    text("result-powerups", names.length ? "Power-ups: " + names.join(" · ") : "");
    const nextButton = element("next-stage");
    const idx = FPS_STAGES.findIndex(item => item.id === game.level.id);
    const hasNext = won && idx >= 0 && idx < FPS_STAGES.length - 1;
    nextButton.hidden = !hasNext;
    if (hasNext) nextButton.textContent = "Next: " + FPS_STAGES[idx + 1].name;
  }
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  window.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("arena")) {
      (window as unknown as { pocketArenaFps?: PokemonFpsApp }).pocketArenaFps = new PokemonFpsApp();
    }
  });
}
