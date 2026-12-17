import { HolidayAudio } from "./audio3d";
import { ChristmasFpsSimulation, DEFAULT_YAW, STRAFE_SPEED, WALK_SPEED } from "./game";
import { drawFpsHudOverlay } from "./hud";
import { buildKeepsakeSpec, exportKeepsakePng, sanitizeKeepsakeNote } from "./keepsake";
import { CHRISTMAS_SONGS, HolidayMusic } from "./music3d";
import { CAMERA_PRESETS, ChristmasRenderer3D } from "./renderer3d";
import { HolidaySpeech } from "./speech";
import {
  STORAGE_KEY,
  clearSavedProgress,
  loadSavedProgress,
  parseSaveData,
  saveProgress,
  serializeSaveData
} from "./storage";
import { COMBO_LABELS, QUEST_META, SQUAD_LABELS, STORY_CARDS } from "./story";
import type { FpsInput } from "./types";
import { AIM_ASSIST_CONE, EYE_HEIGHT, LANDMARK_BY_ID, LANDMARKS, VILLAGE_RADIUS } from "./world";

export {
  AIM_ASSIST_CONE,
  CAMERA_PRESETS,
  CHRISTMAS_SONGS,
  COMBO_LABELS,
  ChristmasFpsSimulation,
  ChristmasRenderer3D,
  DEFAULT_YAW,
  EYE_HEIGHT,
  HolidayAudio,
  HolidayMusic,
  HolidaySpeech,
  LANDMARK_BY_ID,
  LANDMARKS,
  QUEST_META,
  SQUAD_LABELS,
  STORAGE_KEY,
  STORY_CARDS,
  STRAFE_SPEED,
  VILLAGE_RADIUS,
  WALK_SPEED,
  buildKeepsakeSpec,
  exportKeepsakePng,
  parseSaveData,
  sanitizeKeepsakeNote,
  serializeSaveData
};

function el<T extends HTMLElement>(id: string): T | null {
  return document.getElementById(id) as T | null;
}

export class ChristmasFpsApp {
  readonly sim: ChristmasFpsSimulation;
  readonly renderer: ChristmasRenderer3D;
  readonly audio: HolidayAudio;
  readonly music: HolidayMusic;
  readonly speech: HolidaySpeech;

  private glCanvas: HTMLCanvasElement | null;
  private hudCanvas: HTMLCanvasElement | null;
  private keys = new Set<string>();
  private queuedTurn = 0;
  private queuedPitch = 0;
  private pulseAction = false;
  private pulseSwap = false;
  private pulseInteract = false;
  private pulseSaber = false;
  private pulseCombo: 0 | 1 | 2 | 3 = 0;

  private joyActive = false;
  private joyOriginX = 0;
  private joyOriginY = 0;
  private joyForward = 0;
  private joyStrafe = 0;

  private lookPointerId: number | null = null;
  private lookLastX = 0;
  private lookLastY = 0;

  private lastSpokenText = "";
  private lastMusicPhase = "";
  private hasSavedRun = false;
  private lastTime = 0;
  private rafId = 0;

  constructor() {
    this.sim = new ChristmasFpsSimulation();
    this.audio = new HolidayAudio();
    this.music = new HolidayMusic();
    this.speech = new HolidaySpeech();
    this.glCanvas = el<HTMLCanvasElement>("scene3d");
    this.hudCanvas = el<HTMLCanvasElement>("hud2d");
    this.renderer = new ChristmasRenderer3D(this.glCanvas);

    const saved = loadSavedProgress();
    if (saved && (saved.completedQuests.length > 0 || saved.collectedSnowflakes.length > 0)) {
      this.hasSavedRun = true;
      this.audio.muted = saved.soundMuted;
      this.speech.enabled = saved.speechEnabled;
    }

    if (typeof window !== "undefined" && typeof document !== "undefined") {
      this.bindEvents();
      this.handleResize();
      this.syncDom();
      this.lastTime = performance.now();
      this.rafId = requestAnimationFrame(this.loop);
    }
  }

  destroy(): void {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.music.stop();
    this.speech.stop();
  }

  private unlockAudioAndMusic(): void {
    const ctx = this.audio.unlock();
    this.music.unlock(ctx);
    this.music.enabled = !this.audio.muted && this.music.enabled;
    this.music.start();
  }

  private persistNow(): void {
    saveProgress(this.sim.exportSave(this.audio.muted, this.speech.enabled));
    this.sim.saveDirty = false;
    this.hasSavedRun = true;
  }

  private bindEvents(): void {
    window.addEventListener("resize", () => this.handleResize());

    window.addEventListener("keydown", (ev) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space", "Tab"].includes(ev.code)) {
        ev.preventDefault();
      }
      this.unlockAudioAndMusic();
      this.keys.add(ev.code);

      if (ev.code === "Tab" || ev.code === "KeyC") this.pulseSwap = true;
      if (ev.code === "Space") this.pulseAction = true;
      if (ev.code === "KeyE") this.pulseInteract = true;
      if (ev.code === "KeyH") this.pulseSaber = true;
      if (ev.code === "KeyV") {
        this.renderer.cycleCameraPreset();
        this.syncDom();
      }
      if (ev.code === "Digit1") this.pulseCombo = 1;
      if (ev.code === "Digit2") this.pulseCombo = 2;
      if (ev.code === "Digit3") this.pulseCombo = 3;
      if (ev.code === "Escape") {
        this.sim.dismissDialogue();
        this.speech.stop();
      }
    });

    window.addEventListener("keyup", (ev) => {
      this.keys.delete(ev.code);
    });

    const stage = el<HTMLElement>("stageWrap");
    if (stage) {
      stage.addEventListener("pointerdown", (ev) => {
        if ((ev.target as HTMLElement)?.closest("button, .joystick-pad, .overlay-card, .dialogue-card")) return;
        this.unlockAudioAndMusic();
        this.lookPointerId = ev.pointerId;
        this.lookLastX = ev.clientX;
        this.lookLastY = ev.clientY;
        try {
          stage.setPointerCapture(ev.pointerId);
        } catch {
          // Ignore
        }
      });

      stage.addEventListener("pointermove", (ev) => {
        if (this.lookPointerId !== ev.pointerId) return;
        const dx = ev.clientX - this.lookLastX;
        const dy = ev.clientY - this.lookLastY;
        this.lookLastX = ev.clientX;
        this.lookLastY = ev.clientY;
        this.queuedTurn += dx * 0.0052;
        this.queuedPitch -= dy * 0.0038;
      });

      const endLook = (ev: PointerEvent) => {
        if (this.lookPointerId === ev.pointerId) this.lookPointerId = null;
      };
      stage.addEventListener("pointerup", endLook);
      stage.addEventListener("pointercancel", endLook);
    }

    const joyPad = el<HTMLElement>("joyPad");
    const joyKnob = el<HTMLElement>("joyKnob");
    if (joyPad && joyKnob) {
      let joyPointerId: number | null = null;
      const maxR = 38;

      joyPad.addEventListener("pointerdown", (ev) => {
        ev.stopPropagation();
        this.audio.unlock();
        joyPointerId = ev.pointerId;
        this.joyActive = true;
        const rect = joyPad.getBoundingClientRect();
        this.joyOriginX = rect.left + rect.width / 2;
        this.joyOriginY = rect.top + rect.height / 2;
        try {
          joyPad.setPointerCapture(ev.pointerId);
        } catch {
          // Ignore
        }
      });

      joyPad.addEventListener("pointermove", (ev) => {
        if (!this.joyActive || joyPointerId !== ev.pointerId) return;
        const dx = ev.clientX - this.joyOriginX;
        const dy = ev.clientY - this.joyOriginY;
        const dist = Math.hypot(dx, dy);
        const clamped = Math.min(maxR, dist);
        const angle = Math.atan2(dy, dx);
        const kx = Math.cos(angle) * clamped;
        const ky = Math.sin(angle) * clamped;
        joyKnob.style.transform = `translate(${kx}px, ${ky}px)`;
        this.joyStrafe = kx / maxR;
        this.joyForward = -ky / maxR;
      });

      const resetJoy = (ev: PointerEvent) => {
        if (joyPointerId !== ev.pointerId) return;
        joyPointerId = null;
        this.joyActive = false;
        this.joyForward = 0;
        this.joyStrafe = 0;
        joyKnob.style.transform = "translate(0px, 0px)";
      };
      joyPad.addEventListener("pointerup", resetJoy);
      joyPad.addEventListener("pointercancel", resetJoy);
    }

    el<HTMLButtonElement>("btnContinue")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      const saved = loadSavedProgress();
      if (saved) this.sim.applySave(saved);
      this.sim.enterVillage();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnStart")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      clearSavedProgress();
      this.sim.resetForNewGame();
      this.sim.startPrologue();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnEnterVillage")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      this.sim.enterVillage();
      this.persistNow();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnAction")?.addEventListener("click", () => {
      this.audio.unlock();
      this.pulseAction = true;
    });

    el<HTMLButtonElement>("btnSwap")?.addEventListener("click", () => {
      this.audio.unlock();
      this.pulseSwap = true;
    });

    el<HTMLButtonElement>("btnSaber")?.addEventListener("click", () => {
      this.audio.unlock();
      this.pulseSaber = true;
    });

    el<HTMLButtonElement>("btnInteract")?.addEventListener("click", () => {
      this.audio.unlock();
      this.pulseInteract = true;
    });

    el<HTMLButtonElement>("btnCombo")?.addEventListener("click", () => {
      this.audio.unlock();
      const ready = this.sim.comboReadyIndex;
      if (ready !== 0) this.pulseCombo = ready;
    });

    el<HTMLButtonElement>("btnDialogueNext")?.addEventListener("click", () => {
      this.audio.unlock();
      this.sim.dismissDialogue();
      this.speech.stop();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnMute")?.addEventListener("click", () => {
      this.audio.muted = !this.audio.muted;
      this.audio.syncMute();
      this.music.enabled = !this.audio.muted;
      this.persistNow();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnTurnSwap")?.addEventListener("click", () => {
      this.audio.unlock();
      this.pulseSwap = true;
    });

    el<HTMLButtonElement>("btnSong")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      this.audio.muted = false;
      this.music.enabled = true;
      this.music.nextSong();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnCam")?.addEventListener("click", () => {
      this.audio.unlock();
      this.renderer.cycleCameraPreset();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnMcPark")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      this.sim.visitMinecraftPark();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnSeattle")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      this.sim.visitSeattleSonic();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnVoice")?.addEventListener("click", () => {
      this.speech.enabled = !this.speech.enabled;
      if (!this.speech.enabled) this.speech.stop();
      this.persistNow();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnSaveKeepsake")?.addEventListener("click", () => {
      this.audio.unlock();
      const noteInput = el<HTMLInputElement>("keepsakeNoteInput");
      void exportKeepsakePng(this.sim.getSnapshot(), noteInput?.value ?? "");
    });

    el<HTMLButtonElement>("btnFreeRoam")?.addEventListener("click", () => {
      this.audio.unlock();
      this.sim.returnToPlazaCelebration();
      this.syncDom();
    });
  }

  private handleResize(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.resize(w, h);
    if (this.hudCanvas) {
      this.hudCanvas.width = w;
      this.hudCanvas.height = h;
    }
  }

  private sampleInput(dt: number): FpsInput {
    let forward = this.joyForward;
    let strafe = this.joyStrafe;
    let turnDelta = this.queuedTurn;
    const pitchDelta = this.queuedPitch;
    this.queuedTurn = 0;
    this.queuedPitch = 0;

    if (this.keys.has("KeyW") || this.keys.has("ArrowUp")) forward += 1;
    if (this.keys.has("KeyS") || this.keys.has("ArrowDown")) forward -= 1;
    if (this.keys.has("KeyD")) strafe += 1;
    if (this.keys.has("KeyA")) strafe -= 1;

    const turnRate = 2.05 * dt;
    if (this.keys.has("ArrowLeft") || this.keys.has("KeyQ")) turnDelta -= turnRate;
    if (this.keys.has("ArrowRight") || this.keys.has("KeyR")) turnDelta += turnRate;

    const input: FpsInput = {
      forward: Math.max(-1, Math.min(1, forward)),
      strafe: Math.max(-1, Math.min(1, strafe)),
      turnDelta,
      pitchDelta,
      action: this.pulseAction,
      swapHero: this.pulseSwap,
      interact: this.pulseInteract,
      askSaber: this.pulseSaber,
      comboIndex: this.pulseCombo
    };

    this.pulseAction = false;
    this.pulseSwap = false;
    this.pulseInteract = false;
    this.pulseSaber = false;
    this.pulseCombo = 0;
    return input;
  }

  private loop = (now: number): void => {
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;

    const input = this.sampleInput(dt);
    this.sim.step(dt, input);

    if (this.sim.saveDirty) {
      this.persistNow();
    }

    for (const cue of this.sim.drainSounds()) {
      this.audio.play(cue);
    }

    this.music.setBossTempo(this.sim.phase === "grinch_showdown");
    const phaseKey = this.sim.phase === "tree_finale" ? "tree_finale" : this.sim.currentZone;
    if (phaseKey !== this.lastMusicPhase) {
      if (phaseKey === "tree_finale") {
        this.music.selectSong("we_wish");
      } else if (phaseKey === "jingle_square") {
        this.music.selectSong(this.sim.questAStage === "complete" ? "hippo_song" : "rudolph");
      } else if (phaseKey === "ice_cavern") {
        this.music.selectSong("frosty");
      } else if (phaseKey === "santas_workshop") {
        this.music.selectSong("santa_claus");
      }
      this.lastMusicPhase = phaseKey;
    }
    this.music.tick();

    this.renderer.render(this.sim);
    if (this.hudCanvas) {
      drawFpsHudOverlay(this.hudCanvas, this.sim);
    }
    this.syncDom();

    this.rafId = requestAnimationFrame(this.loop);
  };

  private syncDom(): void {
    const snap = this.sim.getSnapshot();

    const titleScreen = el<HTMLElement>("titleScreen");
    const prologueScreen = el<HTMLElement>("prologueScreen");
    const finaleScreen = el<HTMLElement>("finaleScreen");
    const exploreHud = el<HTMLElement>("exploreHud");

    if (titleScreen) titleScreen.hidden = snap.phase !== "title";
    if (prologueScreen) prologueScreen.hidden = snap.phase !== "prologue";
    if (finaleScreen) finaleScreen.hidden = snap.phase !== "tree_finale";
    if (exploreHud) {
      exploreHud.hidden =
        snap.phase !== "explore" &&
        snap.phase !== "sleigh_flight" &&
        snap.phase !== "grinch_showdown";
    }

    const continueBtn = el<HTMLButtonElement>("btnContinue");
    if (continueBtn) continueBtn.hidden = !this.hasSavedRun;

    const muteBtn = el<HTMLButtonElement>("btnMute");
    if (muteBtn) muteBtn.textContent = this.audio.muted ? "Sound: OFF" : "Sound: ON";

    const songBtn = el<HTMLButtonElement>("btnSong");
    if (songBtn) {
      const songShort: Record<string, string> = {
        rudolph: "Song: Rudolph",
        hippo_song: "Song: Hippo",
        jingle_bells: "Song: Jingle Bells",
        frosty: "Song: Frosty",
        santa_claus: "Song: Santa Claus",
        we_wish: "Song: Merry Xmas"
      };
      const shortTitle = songShort[this.music.currentSong.id] ?? "Song: Christmas";
      if (songBtn.textContent !== shortTitle) songBtn.textContent = shortTitle;
    }

    // Pass-and-Play brother turn prompt banner
    const turnBanner = el<HTMLButtonElement>("btnTurnSwap");
    if (turnBanner) {
      turnBanner.hidden = snap.turnPrompt === null;
      if (snap.turnPrompt && turnBanner.textContent !== snap.turnPrompt) {
        turnBanner.textContent = snap.turnPrompt;
      }
    }

    const camBtn = el<HTMLButtonElement>("btnCam");
    if (camBtn) {
      const camLabel = CAMERA_PRESETS[this.renderer.cameraPreset].label;
      if (camBtn.textContent !== camLabel) camBtn.textContent = camLabel;
    }

    const voiceBtn = el<HTMLButtonElement>("btnVoice");
    if (voiceBtn) voiceBtn.textContent = this.speech.enabled ? "Voice: ON" : "Voice: OFF";

    const zoneSpec = LANDMARK_BY_ID[snap.currentZone];
    const zoneLabel = el<HTMLElement>("zoneLabel");
    if (zoneLabel && zoneLabel.textContent !== zoneSpec.name) {
      zoneLabel.textContent = zoneSpec.name;
    }

    const objectiveEl = el<HTMLElement>("objectiveBanner");
    if (objectiveEl && objectiveEl.textContent !== snap.objectiveBanner) {
      objectiveEl.textContent = snap.objectiveBanner;
    }

    // Grinch Grumpy Meter bar during Act 5 Showdown
    const grinchHud = el<HTMLElement>("grinchMeterWrap");
    if (grinchHud) {
      grinchHud.hidden = snap.phase !== "grinch_showdown";
      const fill = el<HTMLElement>("grinchMeterFill");
      const label = el<HTMLElement>("grinchMeterLabel");
      if (fill) fill.style.width = `${snap.grumpyMeter}%`;
      if (label) label.textContent = `Grinch Grumpy Meter: ${snap.grumpyMeter}% (Round ${snap.grinchRound}/3)`;
    }

    // Squad Combo button during Act 5 Showdown
    const comboBtn = el<HTMLButtonElement>("btnCombo");
    if (comboBtn) {
      comboBtn.hidden = snap.phase !== "grinch_showdown" || snap.comboReadyIndex === 0;
      if (snap.comboReadyIndex !== 0) {
        comboBtn.textContent = COMBO_LABELS[snap.comboReadyIndex];
      }
    }

    const heroBadge = el<HTMLElement>("heroBadge");
    if (heroBadge) {
      const label = snap.activeHero === "john" ? "JOHN - Star Scout" : "LUKE - Buddy Captain";
      if (heroBadge.textContent !== label) heroBadge.textContent = label;
      heroBadge.dataset.hero = snap.activeHero;
    }

    const actionBtn = el<HTMLButtonElement>("btnAction");
    if (actionBtn) {
      const text =
        snap.activeHero === "john"
          ? "Dig & Toss Snow"
          : snap.superLauncher
            ? "Super Snowball!"
            : "Throw Snowball";
      if (actionBtn.textContent !== text) actionBtn.textContent = text;
    }

    const statsEl = el<HTMLElement>("hudStats");
    if (statsEl) {
      const squadStr =
        snap.squadUnlocked.length > 0
          ? snap.squadUnlocked.map((m) => SQUAD_LABELS[m]).join(", ")
          : "Saber";
      const trophyTag = snap.mcTrophyUnlocked ? " [Trophy!]" : "";
      const text =
        `Ornaments ${snap.ornamentsCollected.length}/4` +
        ` | MC ${snap.minecraftHits}${trophyTag}` +
        ` | Rings ${snap.sonicRingsCollected}` +
        ` | Squad: ${squadStr}`;
      if (statsEl.textContent !== text) statsEl.textContent = text;
    }

    const toastEl = el<HTMLElement>("snowballToast");
    if (toastEl) {
      toastEl.hidden = !snap.snowballToast;
      if (snap.snowballToast && toastEl.textContent !== snap.snowballToast) {
        toastEl.textContent = snap.snowballToast;
      }
    }

    const finaleStats = el<HTMLElement>("finaleStats");
    if (finaleStats && snap.phase === "tree_finale") {
      const spec = buildKeepsakeSpec(snap);
      if (finaleStats.textContent !== spec.subtitle) finaleStats.textContent = spec.subtitle;
    }

    const interactBtn = el<HTMLButtonElement>("btnInteract");
    if (interactBtn) {
      interactBtn.hidden = snap.interactPrompt === null;
      if (snap.interactPrompt) interactBtn.textContent = snap.interactPrompt;
    }

    const dlgWrap = el<HTMLElement>("dialogueCard");
    if (dlgWrap) {
      const showDlg =
        Boolean(snap.dialogue) &&
        (snap.phase === "explore" ||
          snap.phase === "sleigh_flight" ||
          snap.phase === "grinch_showdown");
      dlgWrap.hidden = !showDlg;
      if (snap.dialogue && showDlg) {
        const speaker = el<HTMLElement>("dialogueSpeaker");
        const body = el<HTMLElement>("dialogueBody");
        const portrait = el<HTMLImageElement>("dialoguePortrait");
        if (speaker && speaker.textContent !== snap.dialogue.speaker) {
          speaker.textContent = snap.dialogue.speaker;
        }
        if (body && body.textContent !== snap.dialogue.text) {
          body.textContent = snap.dialogue.text;
        }
        if (portrait && portrait.getAttribute("src") !== snap.dialogue.portrait) {
          portrait.setAttribute("src", snap.dialogue.portrait);
        }
        const key = `${snap.dialogue.speaker}:${snap.dialogue.text}`;
        if (key !== this.lastSpokenText) {
          this.lastSpokenText = key;
          this.speech.speak(snap.dialogue.speaker, snap.dialogue.text);
        }
      }
    }
  }
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  window.addEventListener("DOMContentLoaded", () => {
    (window as unknown as { christmasFpsApp?: ChristmasFpsApp }).christmasFpsApp =
      new ChristmasFpsApp();
  });
}
