import { VanHelsingAudio3D } from "./audio3d";
import {
  VanHelsingSpeech3D,
  formatNarrationSpeech,
  getVanHelsingVoiceProfile
} from "./speech3d";
import {
  MUSIC_TRACKS,
  VanHelsingSoundtrack3D,
  getMusicTrackTitleKey,
  resolveMusicTheme,
  type VanHelsingMusicTheme
} from "./music3d";
import {
  ADS_CAMERA_TARGET,
  CAMERA_PRESETS,
  FPV_FOV_ADS,
  FPV_FOV_HUMAN,
  FPV_FOV_WOLF,
  computeDualViewCameraPose,
  resolveAntiClipCamera
} from "./camera3d";
import { VanHelsingSimulation } from "./game";
import { drawHudOverlay } from "./hud";
import { DYNAMIC_STRINGS, UI_STRINGS, pickLang, tr, trFmt } from "./i18n";
import { CONFESSION_LINES, DIALOGUE_SCRIPTS, MISSION_LINES, NARRATION_BEATS } from "./narration";
import { VanHelsingRenderer3D } from "./renderer3d";
import {
  STORAGE_KEY,
  createDefaultSaveData,
  loadSaveData,
  parseSaveData,
  serializeSaveData,
  writeSaveData
} from "./storage";
import type { ActId, SimInput, WeaponId } from "./types";
import {
  ACT_ORDER,
  CARRIAGE_EXIT_POS,
  CASTLE_COIL_POSITIONS,
  CASTLE_SPIRE_GATE_POS,
  PARIS_BELL_POS,
  PARIS_CRATE_SPAWNS,
  PARIS_GRAPPLE_ANCHORS,
  SPIRE_CURE_PEDESTAL_POS,
  UPGRADE_SPECS,
  VATICAN_ALTAR_POS,
  VATICAN_CARL_POS,
  VATICAN_CONFESSION_POS,
  VATICAN_DEPART_POS,
  VATICAN_GARGOYLE_POS,
  VILLAGE_ANNA_POS,
  VILLAGE_CARL_WORKSHOP_POS,
  VILLAGE_COACH_POS,
  VILLAGE_NORTH_GATE_POS,
  WEAPON_ORDER,
  WEAPON_RACKS,
  WEAPON_SPECS,
  WINDMILL_EXIT_POS,
  WINDMILL_SWITCH_1_POS,
  WINDMILL_SWITCH_2_POS,
  WORLD_COLLIDERS,
  ZONE_BOUNDS
} from "./world";

function el<T extends HTMLElement>(id: string): T | null {
  if (typeof document === "undefined") return null;
  return document.getElementById(id) as T | null;
}

export class VanHelsingApp {
  readonly sim = new VanHelsingSimulation();
  readonly renderer: VanHelsingRenderer3D;
  readonly audio = new VanHelsingAudio3D();
  readonly music = new VanHelsingSoundtrack3D();
  readonly speech = new VanHelsingSpeech3D();

  private sceneCanvas: HTMLCanvasElement | null;
  private hudCanvas: HTMLCanvasElement | null;
  private keys = new Set<string>();
  private mouseFireHeld = false;
  private mouseAdsHeld = false;
  private touchAdsToggled = false;
  private touchFireHeld = false;
  private pulseFire = false;
  private pulseInteract = false;
  private pulseGrapple = false;
  private pulseTransform = false;
  private pulseToggleView = false;
  private pulseCyclePreset = false;
  private pulseHint = false;
  private pulseSwap = false;
  private pendingWeapon: WeaponId | null = null;
  private queuedTurn = 0;
  private queuedPitch = 0;

  // Pointer drag / CS Pointer Lock look state
  private lookPointerId: number | null = null;
  private lookStartX = 0;
  private lookStartY = 0;
  private lookLastX = 0;
  private lookLastY = 0;
  private csMouseMode = true;
  private pointerLocked = false;
  private lastWheelSwitchMs = 0;

  // Touch joystick state
  private joyForward = 0;
  private joyStrafe = 0;

  // Loop & DOM sync cache
  private lastTime = 0;
  private accumulator = 0;
  private lastSyncedSignature = "";
  private isTouchDevice = false;
  private musicBannerTimer = 0;
  private lastBannerTheme: VanHelsingMusicTheme | null = null;
  private lastBannerEnraged = false;
  private chapterSelectOpen = false;
  private lastSpokenKey = "";

  constructor() {
    this.sceneCanvas = el<HTMLCanvasElement>("scene3d");
    this.hudCanvas = el<HTMLCanvasElement>("hud2d");
    this.renderer = new VanHelsingRenderer3D(this.sceneCanvas);

    if (typeof window !== "undefined") {
      this.isTouchDevice = window.matchMedia?.("(pointer: coarse)").matches ?? false;
      this.csMouseMode = !this.isTouchDevice;
      this.sim.reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
      const saved = loadSaveData();
      if (saved) {
        this.sim.locale = saved.locale;
        this.sim.viewMode = saved.viewMode;
        this.sim.viewBlend = saved.viewMode === "tps" ? 1 : 0;
        this.sim.tpsPreset = saved.tpsPreset;
        this.sim.mouseSens = saved.mouseSens;
        this.sim.muted = saved.muted;
        this.sim.musicMuted = saved.musicMuted;
        this.sim.musicVolume = saved.musicVolume;
        this.sim.voiceEnabled = saved.voiceEnabled;
        this.audio.setMuted(saved.muted);
        this.music.setAudioMasterMuted(saved.muted);
        this.music.setMuted(saved.musicMuted);
        this.music.setVolumeScale(this.sim.musicVolumeMultiplier);
        this.speech.setAudioMasterMuted(saved.muted);
        this.speech.setEnabled(saved.voiceEnabled);
        const btnCont = el<HTMLButtonElement>("btnContinue");
        if (btnCont) btnCont.hidden = false;
      }

      this.bindEvents();
      this.handleResize();
      this.syncDom(true);
      this.lastTime = performance.now();
      requestAnimationFrame((t) => this.loop(t));
    }
  }

  private unlockSound(): void {
    this.audio.unlock();
    this.music.unlock();
    this.music.syncSim(this.sim);
  }

  private persist(): void {
    writeSaveData(this.sim.toSaveData());
  }

  private requestCsPointerLock(): void {
    if (this.isTouchDevice || !this.csMouseMode || typeof document === "undefined" || !this.sceneCanvas) {
      return;
    }
    if (document.pointerLockElement === this.sceneCanvas) return;
    if (this.sceneCanvas.requestPointerLock) {
      try {
        const res = this.sceneCanvas.requestPointerLock() as unknown as Promise<void> | undefined;
        if (res && typeof res.catch === "function") {
          res.catch(() => {});
        }
      } catch {
        // Ignore browser rejection when not in trusted gesture
      }
    }
  }

  private releasePointerLock(): void {
    if (typeof document !== "undefined" && document.pointerLockElement) {
      try {
        document.exitPointerLock();
      } catch {
        // Ignore
      }
    }
  }

  private toggleLanguage(): void {
    this.unlockSound();
    this.sim.toggleLocale();
    this.persist();
    this.syncDom(true);
  }

  private toggleVoice(): void {
    this.unlockSound();
    this.sim.voiceEnabled = !this.sim.voiceEnabled;
    this.speech.setEnabled(this.sim.voiceEnabled);
    if (this.sim.voiceEnabled) {
      this.lastSpokenKey = "";
    }
    this.persist();
    this.syncDom(true);
  }

  private syncSpeech(force = false): void {
    const sim = this.sim;
    if (this.chapterSelectOpen || sim.phase === "title" || sim.phase === "explore" || sim.phase === "armory" || sim.phase === "victory_finale") {
      if (this.lastSpokenKey) {
        this.lastSpokenKey = "";
        this.speech.stop();
      }
      return;
    }

    if (sim.phase === "narration" && sim.activeNarrationBeat) {
      const key = `nar|${sim.activeNarrationBeat.id}|${sim.locale}`;
      if (force || key !== this.lastSpokenKey) {
        this.lastSpokenKey = key;
        this.speech.speakNarration(sim.activeNarrationBeat, sim.locale, () => {
          this.music.duck(3.2, 0.42);
        });
      }
      return;
    }

    if (sim.phase === "confession" && sim.activeConfessionLine) {
      const line = sim.activeConfessionLine;
      const key = `conf|${line.index}|${sim.locale}`;
      if (force || key !== this.lastSpokenKey) {
        this.lastSpokenKey = key;
        this.speech.speak(line.speaker, line.text, sim.locale, () => {
          this.music.duck(2.6, 0.42);
        });
      }
      return;
    }

    if (sim.phase === "dialogue" && sim.activeDialogueLine) {
      const line = sim.activeDialogueLine;
      const key = `dlg|${line.speaker}|${line.text}|${sim.locale}`;
      if (force || key !== this.lastSpokenKey) {
        this.lastSpokenKey = key;
        this.speech.speak(line.speaker, line.text, sim.locale, () => {
          this.music.duck(2.4, 0.45);
        });
      }
    }
  }

  private handleResize(): void {
    if (typeof window === "undefined") return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.resize(w, h);
    if (this.hudCanvas) {
      this.hudCanvas.width = w;
      this.hudCanvas.height = h;
    }
  }

  private bindEvents(): void {
    window.addEventListener("resize", () => this.handleResize());

    document.addEventListener("pointerlockchange", () => {
      this.pointerLocked = Boolean(document.pointerLockElement);
      if (!this.pointerLocked) {
        this.mouseFireHeld = false;
        this.mouseAdsHeld = false;
        this.keys.clear();
      }
      this.syncDom(true);
    });

    // Gold-standard Counter-Strike free mouse aim & direction turning via Pointer Lock mousemove!
    document.addEventListener("mousemove", (ev) => {
      if (!this.pointerLocked || this.sim.phase !== "explore") return;
      const mult = this.sim.mouseSensMultiplier;
      const dx = Math.max(-110, Math.min(110, ev.movementX || 0));
      const dy = Math.max(-110, Math.min(110, ev.movementY || 0));
      this.queuedTurn += dx * 0.0024 * mult;
      this.queuedPitch -= dy * 0.0022 * mult;
    });

    // Counter-Strike style Mouse Wheel weapon switching (debounced for smooth trackpad/wheel feel)
    document.addEventListener("wheel", (ev) => {
      if (this.sim.phase !== "explore") return;
      if (Math.abs(ev.deltaY) < 4) return;
      const now = performance.now();
      if (now - this.lastWheelSwitchMs < 95) return;
      this.lastWheelSwitchMs = now;
      this.sim.cycleUnlockedWeapon(ev.deltaY > 0 ? 1 : -1);
      this.persist();
      this.syncDom(true);
    });

    document.addEventListener("mousedown", (ev) => {
      if (!this.pointerLocked || this.sim.phase !== "explore") return;
      this.unlockSound();
      if (ev.button === 0) {
        this.mouseFireHeld = true;
        this.pulseFire = true;
      } else if (ev.button === 2) {
        this.mouseAdsHeld = true;
      }
    });

    document.addEventListener("mouseup", (ev) => {
      if (ev.button === 0) this.mouseFireHeld = false;
      if (ev.button === 2) this.mouseAdsHeld = false;
    });

    window.addEventListener("keydown", (ev) => {
      this.keys.add(ev.code);
      if (ev.code === "KeyG") {
        this.toggleLanguage();
        return;
      }
      if (ev.code === "KeyT") {
        this.toggleVoice();
        return;
      }
      if (ev.code === "KeyM") {
        this.unlockSound();
        this.sim.musicMuted = !this.sim.musicMuted;
        this.music.setMuted(this.sim.musicMuted);
        if (!this.sim.musicMuted) this.musicBannerTimer = 3.8;
        this.persist();
        this.syncDom(true);
        return;
      }
      if (ev.code === "KeyN") {
        this.unlockSound();
        this.sim.cycleMusicVolume();
        this.music.setVolumeScale(this.sim.musicVolumeMultiplier);
        this.musicBannerTimer = 3.2;
        this.persist();
        this.syncDom(true);
        return;
      }

      if (this.sim.phase === "narration") {
        if (ev.code === "Space" || ev.code === "Enter") {
          ev.preventDefault();
          this.unlockSound();
          this.sim.advanceNarration();
          this.syncDom(true);
        }
        return;
      }

      if (this.sim.phase === "confession") {
        if (ev.code === "Space" || ev.code === "Enter") {
          ev.preventDefault();
          this.unlockSound();
          this.sim.advanceConfession();
          this.persist();
          this.syncDom(true);
        }
        return;
      }

      if (this.sim.phase === "dialogue") {
        if (ev.code === "Space" || ev.code === "Enter") {
          ev.preventDefault();
          this.unlockSound();
          this.sim.advanceDialogue();
          this.persist();
          this.syncDom(true);
        }
        return;
      }

      if (this.chapterSelectOpen) {
        if (ev.code === "Escape") {
          ev.preventDefault();
          this.chapterSelectOpen = false;
          this.syncDom(true);
        }
        return;
      }

      if (this.sim.phase === "armory") {
        if (ev.code === "Escape" || ev.code === "KeyE") {
          ev.preventDefault();
          this.sim.closeArmory();
          this.persist();
          this.syncDom(true);
        }
        return;
      }

      if (this.sim.phase !== "explore") return;

      if (ev.code === "KeyV") {
        this.pulseToggleView = true;
      } else if (ev.code === "KeyC") {
        this.pulseCyclePreset = true;
      } else if (ev.code === "KeyE") {
        this.pulseInteract = true;
      } else if (ev.code === "KeyF") {
        this.pulseGrapple = true;
      } else if (ev.code === "KeyR") {
        this.pulseTransform = true;
      } else if (ev.code === "KeyH") {
        this.pulseHint = true;
      } else if (ev.code === "KeyQ") {
        this.pulseSwap = true;
      } else if (ev.code === "KeyL") {
        this.togglePointerLock();
      } else if (ev.code === "BracketLeft") {
        this.sim.cycleMouseSens(-1);
        this.persist();
        this.syncDom(true);
      } else if (ev.code === "BracketRight") {
        this.sim.cycleMouseSens(1);
        this.persist();
        this.syncDom(true);
      } else if (ev.code === "Digit1") {
        this.pendingWeapon = "revolvers";
      } else if (ev.code === "Digit2") {
        this.pendingWeapon = "tojo_blades";
      } else if (ev.code === "Digit3") {
        this.pendingWeapon = "gas_crossbow";
      } else if (ev.code === "Digit4") {
        this.pendingWeapon = "sunlight_bomb";
      } else if (ev.code === "Digit5") {
        this.pendingWeapon = "silver_stake";
      } else if (ev.code === "Space") {
        ev.preventDefault();
        this.pulseFire = true;
      }
    });

    window.addEventListener("keyup", (ev) => {
      this.keys.delete(ev.code);
    });

    const stage = el<HTMLElement>("stageWrap");
    if (stage) {
      stage.addEventListener("contextmenu", (ev) => ev.preventDefault());

      stage.addEventListener("pointerdown", (ev) => {
        if ((ev.target as HTMLElement)?.closest("button, .overlay-card, .dialogue-card, .touch-joystick-zone, .touch-actions")) {
          return;
        }
        this.unlockSound();
        if (this.sim.phase !== "explore") return;
        if (ev.button === 2) {
          this.mouseAdsHeld = true;
          return;
        }
        // Desktop Counter-Strike Mouse Mode: clicking canvas engages Pointer Lock immediately!
        if (ev.pointerType !== "touch" && this.csMouseMode && !this.pointerLocked) {
          this.requestCsPointerLock();
          this.pulseFire = true;
          return;
        }
        if (this.pointerLocked) {
          this.mouseFireHeld = true;
          this.pulseFire = true;
          return;
        }
        this.lookPointerId = ev.pointerId;
        this.lookStartX = ev.clientX;
        this.lookStartY = ev.clientY;
        this.lookLastX = ev.clientX;
        this.lookLastY = ev.clientY;
        try {
          stage.setPointerCapture(ev.pointerId);
        } catch {
          // Ignore
        }
      });

      stage.addEventListener("pointermove", (ev) => {
        if (this.sim.phase !== "explore" || this.pointerLocked) return;
        if (this.lookPointerId !== ev.pointerId) return;
        const dx = ev.clientX - this.lookLastX;
        const dy = ev.clientY - this.lookLastY;
        this.lookLastX = ev.clientX;
        this.lookLastY = ev.clientY;
        const sens = (ev.pointerType === "touch" ? 0.0056 : 0.0044) * this.sim.mouseSensMultiplier;
        this.queuedTurn += dx * sens;
        this.queuedPitch -= dy * sens * 0.85;
      });

      const endPointer = (ev: PointerEvent) => {
        if (ev.button === 2) {
          this.mouseAdsHeld = false;
        }
        if (this.pointerLocked) {
          this.mouseFireHeld = false;
        }
        if (this.lookPointerId === ev.pointerId) {
          const moved = Math.hypot(ev.clientX - this.lookStartX, ev.clientY - this.lookStartY);
          if (moved < 6 && ev.button === 0 && this.sim.phase === "explore") {
            this.pulseFire = true;
          }
          this.lookPointerId = null;
        }
      };
      stage.addEventListener("pointerup", endPointer);
      stage.addEventListener("pointercancel", endPointer);
    }

    // Touch joystick
    const joyZone = el<HTMLElement>("touchJoystickZone");
    const joyKnob = el<HTMLElement>("touchJoystickKnob");
    if (joyZone && joyKnob) {
      let joyId: number | null = null;
      let ox = 0;
      let oy = 0;
      const maxR = 40;

      joyZone.addEventListener("pointerdown", (ev) => {
        ev.stopPropagation();
        this.unlockSound();
        joyId = ev.pointerId;
        const rect = joyZone.getBoundingClientRect();
        ox = rect.left + rect.width * 0.5;
        oy = rect.top + rect.height * 0.5;
        try {
          joyZone.setPointerCapture(ev.pointerId);
        } catch {
          // Ignore
        }
      });

      joyZone.addEventListener("pointermove", (ev) => {
        if (joyId !== ev.pointerId) return;
        const dx = ev.clientX - ox;
        const dy = ev.clientY - oy;
        const d = Math.hypot(dx, dy);
        const clamped = Math.min(maxR, d);
        const a = Math.atan2(dy, dx);
        joyKnob.style.transform = `translate(${Math.cos(a) * clamped}px, ${Math.sin(a) * clamped}px)`;
        this.joyStrafe = (Math.cos(a) * clamped) / maxR;
        this.joyForward = -(Math.sin(a) * clamped) / maxR;
      });

      const endJoy = (ev: PointerEvent) => {
        if (joyId !== ev.pointerId) return;
        joyId = null;
        this.joyForward = 0;
        this.joyStrafe = 0;
        joyKnob.style.transform = "translate(0px, 0px)";
      };
      joyZone.addEventListener("pointerup", endJoy);
      joyZone.addEventListener("pointercancel", endJoy);
    }

    // Buttons
    el<HTMLButtonElement>("btnStart")?.addEventListener("click", () => {
      this.unlockSound();
      this.sim.startNewGame();
      this.persist();
      this.syncDom(true);
    });

    el<HTMLButtonElement>("btnContinue")?.addEventListener("click", () => {
      this.unlockSound();
      const saved = loadSaveData();
      if (saved) this.sim.applySave(saved);
      else this.sim.startNewGame();
      this.music.setAudioMasterMuted(this.sim.muted);
      this.music.setMuted(this.sim.musicMuted);
      this.speech.setAudioMasterMuted(this.sim.muted);
      this.speech.setEnabled(this.sim.voiceEnabled);
      this.syncDom(true);
    });

    for (const id of [
      "btnTitleLang",
      "btnNarrationLang",
      "btnLang",
      "btnConfessionLang",
      "btnDialogueLang",
      "btnArmoryLang",
      "btnChaptersLang",
      "btnVictoryLang"
    ]) {
      el<HTMLButtonElement>(id)?.addEventListener("click", () => this.toggleLanguage());
    }

    el<HTMLButtonElement>("btnChapterSelect")?.addEventListener("click", () => {
      this.unlockSound();
      this.chapterSelectOpen = true;
      this.syncDom(true);
    });

    el<HTMLButtonElement>("btnHudChapters")?.addEventListener("click", () => {
      this.unlockSound();
      this.releasePointerLock();
      this.chapterSelectOpen = true;
      this.syncDom(true);
    });

    el<HTMLButtonElement>("btnCloseChapters")?.addEventListener("click", () => {
      this.chapterSelectOpen = false;
      this.syncDom(true);
    });

    el<HTMLButtonElement>("btnNarrationContinue")?.addEventListener("click", () => {
      this.unlockSound();
      this.sim.advanceNarration();
      if (this.sim.phase === "explore") this.requestCsPointerLock();
      this.syncDom(true);
    });

    el<HTMLButtonElement>("btnConfessionNext")?.addEventListener("click", () => {
      this.unlockSound();
      this.sim.advanceConfession();
      if (this.sim.phase === "explore") this.requestCsPointerLock();
      this.persist();
      this.syncDom(true);
    });

    el<HTMLButtonElement>("btnDialogueNext")?.addEventListener("click", () => {
      this.unlockSound();
      this.sim.advanceDialogue();
      if (this.sim.phase === "explore") this.requestCsPointerLock();
      this.persist();
      this.syncDom(true);
    });

    el<HTMLButtonElement>("btnCloseArmory")?.addEventListener("click", () => {
      this.sim.closeArmory();
      this.requestCsPointerLock();
      this.persist();
      this.syncDom(true);
    });

    el<HTMLButtonElement>("btnFreeRoamHub")?.addEventListener("click", () => {
      this.unlockSound();
      this.sim.enterFreeRoamHub();
      this.persist();
      this.syncDom(true);
    });

    el<HTMLButtonElement>("btnReplayDracula")?.addEventListener("click", () => {
      this.unlockSound();
      this.sim.replayDraculaFinale();
      this.persist();
      this.syncDom(true);
    });

    el<HTMLButtonElement>("btnFreeRoamVatican")?.addEventListener("click", () => {
      this.sim.enterFreeRoamVatican();
      this.persist();
      this.syncDom(true);
    });

    el<HTMLButtonElement>("btnReplayParis")?.addEventListener("click", () => {
      this.unlockSound();
      this.sim.replayParisHyde();
      this.persist();
      this.syncDom(true);
    });

    el<HTMLButtonElement>("btnViewMode")?.addEventListener("click", () => {
      this.unlockSound();
      this.sim.toggleViewMode();
      this.persist();
      this.syncDom(true);
    });

    el<HTMLButtonElement>("btnCamPreset")?.addEventListener("click", () => {
      this.sim.cycleTpsPreset();
      this.persist();
      this.syncDom(true);
    });

    el<HTMLButtonElement>("btnHint")?.addEventListener("click", () => {
      this.unlockSound();
      this.sim.triggerHint();
      this.syncDom(true);
    });

    el<HTMLButtonElement>("btnPointerLock")?.addEventListener("click", () => {
      this.togglePointerLock();
    });

    el<HTMLButtonElement>("btnMouseSens")?.addEventListener("click", () => {
      this.unlockSound();
      this.sim.cycleMouseSens(1);
      this.persist();
      this.syncDom(true);
    });

    el<HTMLButtonElement>("btnMusicMute")?.addEventListener("click", () => {
      this.unlockSound();
      this.sim.musicMuted = !this.sim.musicMuted;
      this.music.setMuted(this.sim.musicMuted);
      if (!this.sim.musicMuted) this.musicBannerTimer = 3.8;
      this.persist();
      this.syncDom(true);
    });

    el<HTMLButtonElement>("btnMusicVol")?.addEventListener("click", () => {
      this.unlockSound();
      this.sim.cycleMusicVolume();
      this.music.setVolumeScale(this.sim.musicVolumeMultiplier);
      this.musicBannerTimer = 3.2;
      this.persist();
      this.syncDom(true);
    });

    for (const id of [
      "btnVoiceToggle",
      "btnNarrationVoice",
      "btnConfessionVoice",
      "btnDialogueVoice"
    ]) {
      el<HTMLButtonElement>(id)?.addEventListener("click", () => this.toggleVoice());
    }

    el<HTMLButtonElement>("btnNarrationReplay")?.addEventListener("click", () => {
      this.unlockSound();
      if (!this.sim.voiceEnabled) {
        this.sim.voiceEnabled = true;
        this.speech.setEnabled(true);
        this.persist();
      }
      this.syncSpeech(true);
      this.syncDom(true);
    });

    el<HTMLButtonElement>("btnAudioMute")?.addEventListener("click", () => {
      this.unlockSound();
      this.sim.muted = !this.sim.muted;
      this.audio.setMuted(this.sim.muted);
      this.music.setAudioMasterMuted(this.sim.muted);
      this.speech.setAudioMasterMuted(this.sim.muted);
      this.persist();
      this.syncDom(true);
    });

    // Touch thumb actions
    const btnTouchFire = el<HTMLButtonElement>("btnTouchFire");
    btnTouchFire?.addEventListener("pointerdown", (ev) => {
      ev.stopPropagation();
      this.unlockSound();
      this.touchFireHeld = true;
      this.pulseFire = true;
    });
    const endTouchFire = () => {
      this.touchFireHeld = false;
    };
    btnTouchFire?.addEventListener("pointerup", endTouchFire);
    btnTouchFire?.addEventListener("pointercancel", endTouchFire);

    el<HTMLButtonElement>("btnTouchAds")?.addEventListener("click", () => {
      this.touchAdsToggled = !this.touchAdsToggled;
      el<HTMLButtonElement>("btnTouchAds")?.classList.toggle("active", this.touchAdsToggled);
    });
    el<HTMLButtonElement>("btnTouchView")?.addEventListener("click", () => {
      this.unlockSound();
      this.sim.toggleViewMode();
      this.persist();
      this.syncDom(true);
    });
    el<HTMLButtonElement>("btnTouchWeapon")?.addEventListener("click", () => {
      this.unlockSound();
      this.sim.swapPrimarySecondary();
      this.persist();
      this.syncDom(true);
    });
    el<HTMLButtonElement>("btnTouchHint")?.addEventListener("click", () => {
      this.unlockSound();
      this.sim.triggerHint();
      this.syncDom(true);
    });
    el<HTMLButtonElement>("btnTouchInteract")?.addEventListener("click", () => {
      this.unlockSound();
      this.pulseInteract = true;
    });
    el<HTMLButtonElement>("btnTouchGrapple")?.addEventListener("click", () => {
      this.unlockSound();
      this.pulseGrapple = true;
    });
    el<HTMLButtonElement>("btnTouchWolf")?.addEventListener("click", () => {
      this.unlockSound();
      this.pulseTransform = true;
    });
  }

  private togglePointerLock(): void {
    if (typeof document === "undefined" || !this.sceneCanvas) return;
    if (this.pointerLocked) {
      this.csMouseMode = false;
      this.releasePointerLock();
    } else if (!this.csMouseMode) {
      this.csMouseMode = true;
      if (this.sim.phase === "explore") this.requestCsPointerLock();
    } else {
      if (this.sim.phase === "explore") this.requestCsPointerLock();
    }
    this.syncDom(true);
  }

  private buildInput(dt: number): SimInput {
    let forward = this.joyForward;
    let strafe = this.joyStrafe;
    if (this.keys.has("KeyW") || this.keys.has("ArrowUp")) forward += 1;
    if (this.keys.has("KeyS") || this.keys.has("ArrowDown")) forward -= 1;
    if (this.keys.has("KeyD")) strafe += 1;
    if (this.keys.has("KeyA")) strafe -= 1;

    let turnDelta = this.queuedTurn;
    this.queuedTurn = 0;
    if (this.keys.has("ArrowLeft")) turnDelta -= 2.3 * dt;
    if (this.keys.has("ArrowRight")) turnDelta += 2.3 * dt;

    const pitchDelta = this.queuedPitch;
    this.queuedPitch = 0;

    const fire =
      this.pulseFire || this.mouseFireHeld || this.touchFireHeld || this.keys.has("Space");
    const ads =
      this.mouseAdsHeld ||
      this.touchAdsToggled ||
      this.keys.has("ShiftLeft") ||
      this.keys.has("ShiftRight");

    const input: SimInput = {
      forward,
      strafe,
      turnDelta,
      pitchDelta,
      fire,
      ads,
      interact: this.pulseInteract,
      grapple: this.pulseGrapple,
      transform: this.pulseTransform,
      toggleView: this.pulseToggleView,
      cyclePreset: this.pulseCyclePreset,
      hint: this.pulseHint,
      selectWeapon: this.pendingWeapon,
      swapLoadout: this.pulseSwap
    };

    this.pulseFire = false;
    this.pulseInteract = false;
    this.pulseGrapple = false;
    this.pulseTransform = false;
    this.pulseToggleView = false;
    this.pulseCyclePreset = false;
    this.pulseHint = false;
    this.pulseSwap = false;
    this.pendingWeapon = null;
    return input;
  }

  private loop(now: number): void {
    const rawDt = Math.min(0.08, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;
    this.accumulator += rawDt;

    const fixedStep = 1 / 60;
    let steps = 0;
    let prevPhase = this.sim.phase;
    let prevStage = this.sim.stage;
    while (this.accumulator >= fixedStep && steps < 4) {
      this.sim.step(fixedStep, this.chapterSelectOpen ? {} : this.buildInput(fixedStep));
      this.accumulator -= fixedStep;
      steps += 1;
    }

    if (this.sim.chapterSelectRequested) {
      this.sim.chapterSelectRequested = false;
      this.releasePointerLock();
      this.chapterSelectOpen = true;
    }

    if ((this.sim.phase !== "explore" || this.chapterSelectOpen) && this.pointerLocked) {
      this.releasePointerLock();
    }
    if (this.sim.phase !== prevPhase || this.sim.stage !== prevStage) {
      this.persist();
    }

    this.audio.syncZone(this.sim.zone);
    this.music.syncSim(this.sim);
    const resolvedTheme = resolveMusicTheme(this.sim);
    if (
      resolvedTheme.theme !== this.lastBannerTheme ||
      resolvedTheme.enraged !== this.lastBannerEnraged
    ) {
      this.lastBannerTheme = resolvedTheme.theme;
      this.lastBannerEnraged = resolvedTheme.enraged;
      if (this.sim.phase !== "title") {
        this.musicBannerTimer = 4.4;
      }
    }
    if (this.musicBannerTimer > 0) {
      this.musicBannerTimer = Math.max(0, this.musicBannerTimer - rawDt);
    }
    const events = this.sim.consumeEvents();
    this.audio.handleEvents(events);
    this.renderer.handleEvents(events);
    if (
      events.some(
        (e) =>
          e.kind === "bell_toll" ||
          e.kind === "hyde_slam" ||
          e.kind === "hyde_defeated" ||
          e.kind === "werewolf_transform" ||
          e.kind === "werewolf_howl" ||
          e.kind === "aegis_shatter" ||
          e.kind === "clock_chime" ||
          e.kind === "cure_injected"
      )
    ) {
      this.music.duck(0.8, 0.52);
    }

    this.renderer.render(this.sim, rawDt);
    if (this.hudCanvas) {
      drawHudOverlay(this.hudCanvas, this.sim, this.renderer);
    }
    this.syncDom(false);

    requestAnimationFrame((t) => this.loop(t));
  }

  private weaponIconSvg(wid: WeaponId): string {
    switch (wid) {
      case "revolvers":
        return '<svg viewBox="0 0 40 28" width="34" height="24"><rect x="6" y="8" width="22" height="5" rx="1" fill="#e2e8f0"/><rect x="10" y="13" width="8" height="6" rx="1" fill="#f59e0b"/><path d="M8 14 L4 24 L10 24 L13 15 Z" fill="#8b5a2b"/></svg>';
      case "tojo_blades":
        return '<svg viewBox="0 0 40 28" width="34" height="24"><circle cx="20" cy="14" r="9" fill="none" stroke="#bae6fd" stroke-width="3"/><circle cx="20" cy="14" r="3.5" fill="#f59e0b"/><path d="M20 2 L22 6 L18 6 Z M20 26 L22 22 L18 22 Z M8 14 L12 12 L12 16 Z M32 14 L28 12 L28 16 Z" fill="#e2e8f0"/></svg>';
      case "gas_crossbow":
        return '<svg viewBox="0 0 40 28" width="34" height="24"><path d="M26 3 Q33 14 26 25" fill="none" stroke="#e2e8f0" stroke-width="2.6"/><rect x="6" y="12" width="28" height="4" rx="1" fill="#b45309"/><circle cx="19" cy="18" r="4.5" fill="#facc15"/><rect x="11" y="8" width="10" height="3.2" rx="1" fill="#38bdf8"/></svg>';
      case "sunlight_bomb":
        return '<svg viewBox="0 0 40 28" width="34" height="24"><circle cx="20" cy="15" r="8" fill="#fde047" opacity="0.85"/><circle cx="20" cy="15" r="4" fill="#ffffff"/><rect x="17" y="4" width="6" height="4" fill="#d97706"/></svg>';
      case "silver_stake":
        return '<svg viewBox="0 0 40 28" width="34" height="24"><polygon points="6,14 34,10 38,14 34,18" fill="#e2e8f0"/><rect x="8" y="11" width="12" height="6" rx="1" fill="#b45309"/></svg>';
    }
  }

  private renderChapterModal(): void {
    const sim = this.sim;
    const loc = sim.locale;
    const grid = el<HTMLElement>("chapterGrid");
    if (!grid) return;

    const entries: { act: ActId; titleKey: Parameters<typeof tr>[1]; descKey: Parameters<typeof tr>[1] }[] = [
      { act: "act0_paris", titleKey: "chapAct0Title", descKey: "chapAct0Desc" },
      { act: "vatican", titleKey: "chapVaticanTitle", descKey: "chapVaticanDesc" },
      { act: "act1_village", titleKey: "chapAct1Title", descKey: "chapAct1Desc" },
      { act: "act2_windmill", titleKey: "chapAct2Title", descKey: "chapAct2Desc" },
      { act: "act3_carriage", titleKey: "chapAct3Title", descKey: "chapAct3Desc" },
      { act: "act4_castle", titleKey: "chapAct4Title", descKey: "chapAct4Desc" },
      { act: "act5_spire", titleKey: "chapAct5Title", descKey: "chapAct5Desc" }
    ];

    grid.innerHTML = "";
    for (const entry of entries) {
      const isCurrent = sim.phase !== "title" && sim.currentAct === entry.act;
      const isDone = sim.completedActs.includes(entry.act);
      const card = document.createElement("div");
      card.className = `chapter-item${isCurrent ? " current" : ""}${entry.act === "act5_spire" ? " finale" : ""}`;

      const badge = isCurrent
        ? `<span class="rack-badge gold">${tr(loc, "chapterBadgeCurrent")}</span>`
        : isDone
          ? `<span class="rack-badge">${tr(loc, "chapterBadgeDone")}</span>`
          : "";

      card.innerHTML = `
        <div class="rack-head">
          <span class="rack-name">${tr(loc, entry.titleKey)}</span>
          ${badge}
        </div>
        <p class="rack-desc">${tr(loc, entry.descKey)}</p>
      `;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = entry.act === "act5_spire" ? "rack-btn gold" : "rack-btn";
      btn.textContent = tr(loc, "chapterPlayBtn");
      btn.addEventListener("click", () => {
        this.unlockSound();
        this.chapterSelectOpen = false;
        sim.jumpToChapter(entry.act, true);
        this.persist();
        this.syncDom(true);
      });
      card.appendChild(btn);
      grid.appendChild(card);
    }
  }

  private renderArmoryModal(): void {
    const sim = this.sim;
    const loc = sim.locale;
    const wGrid = el<HTMLElement>("armoryWeaponsGrid");
    const uGrid = el<HTMLElement>("armoryUpgradesGrid");
    if (!wGrid || !uGrid) return;

    const primVal = el<HTMLElement>("armoryPrimaryVal");
    const secVal = el<HTMLElement>("armorySecondaryVal");
    if (primVal) primVal.textContent = sim.getWeaponDisplayName(sim.primarySlot);
    if (secVal) secVal.textContent = sim.getWeaponDisplayName(sim.secondarySlot);

    wGrid.innerHTML = "";
    for (const wid of WEAPON_ORDER) {
      const spec = WEAPON_SPECS[wid];
      const unlocked = sim.unlockedWeapons.includes(wid);
      const isFocused = sim.armoryFocusWeapon === wid;
      const isActive = sim.activeWeapon === wid;

      const card = document.createElement("div");
      card.className = `rack-card${isFocused ? " focused" : ""}${!unlocked && wid !== "gas_crossbow" ? " blueprint" : ""}`;
      card.style.cursor = "pointer";
      card.addEventListener("click", (ev) => {
        if ((ev.target as HTMLElement)?.closest("button")) return;
        sim.setArmoryFocus(wid);
        this.syncDom(true);
      });

      const badgeText = isActive
        ? tr(loc, "badgeEquipped")
        : unlocked
          ? `DMG ${sim.getWeaponDamage(wid)}`
          : wid === "gas_crossbow"
            ? tr(loc, "badgeLocked")
            : tr(loc, "badgeBlueprint");
      const badgeClass = isActive || (wid === "gas_crossbow" && !unlocked) ? "rack-badge gold" : "rack-badge";

      const dmgVal = sim.getWeaponDamage(wid);
      const dmgPct = Math.min(100, Math.round((dmgVal / 108) * 100));
      const ratePct = Math.min(100, Math.round((1 / Math.max(0.13, spec.cadence)) * 13));
      const rangePct = Math.min(100, Math.round((spec.range / 44) * 100));

      card.innerHTML = `
        <div class="rack-icon-row">
          <div class="weapon-emblem">${this.weaponIconSvg(wid)}</div>
          <div style="flex:1;min-width:0;">
            <div class="rack-head">
              <span class="rack-name">${sim.getWeaponDisplayName(wid)}</span>
              <span class="${badgeClass}">${badgeText}</span>
            </div>
          </div>
        </div>
        <p class="rack-desc">${sim.getWeaponDescription(wid)}</p>
        <div class="weapon-stats">
          <div class="w-stat">
            <div class="w-stat-label"><span>${tr(loc, "statDmg")}</span><span>${dmgVal}</span></div>
            <div class="w-stat-bar"><div class="w-stat-fill" style="width:${dmgPct}%"></div></div>
          </div>
          <div class="w-stat">
            <div class="w-stat-label"><span>${tr(loc, "statRate")}</span><span>${(1 / spec.cadence).toFixed(1)}/s</span></div>
            <div class="w-stat-bar"><div class="w-stat-fill cyan" style="width:${ratePct}%"></div></div>
          </div>
          <div class="w-stat">
            <div class="w-stat-label"><span>${tr(loc, "statRange")}</span><span>${spec.range}m</span></div>
            <div class="w-stat-bar"><div class="w-stat-fill cyan" style="width:${rangePct}%"></div></div>
          </div>
        </div>
      `;

      const actions = document.createElement("div");
      actions.className = "rack-actions";

      if (wid === "gas_crossbow" && !unlocked && sim.armoryUnlocked) {
        const claimBtn = document.createElement("button");
        claimBtn.type = "button";
        claimBtn.className = "rack-btn gold";
        claimBtn.textContent = tr(loc, "btnClaimWeapon");
        claimBtn.addEventListener("click", () => {
          this.unlockSound();
          sim.setArmoryFocus(wid);
          sim.claimGasCrossbow();
          this.persist();
          this.syncDom(true);
        });
        actions.appendChild(claimBtn);
      } else if (unlocked && spec.phase1Playable) {
        const eqBtn = document.createElement("button");
        eqBtn.type = "button";
        eqBtn.className = isActive ? "rack-btn gold" : "rack-btn";
        eqBtn.textContent = tr(loc, "btnEquipNow");
        eqBtn.disabled = isActive;
        eqBtn.addEventListener("click", () => {
          sim.setArmoryFocus(wid);
          sim.equipWeapon(wid);
          this.persist();
          this.syncDom(true);
        });

        const pBtn = document.createElement("button");
        pBtn.type = "button";
        pBtn.className = "rack-btn";
        pBtn.textContent = tr(loc, "btnSetPrimary");
        pBtn.disabled = sim.primarySlot === wid;
        pBtn.addEventListener("click", () => {
          sim.setArmoryFocus(wid);
          sim.setLoadoutSlot("primary", wid);
          this.persist();
          this.syncDom(true);
        });

        const sBtn = document.createElement("button");
        sBtn.type = "button";
        sBtn.className = "rack-btn";
        sBtn.textContent = tr(loc, "btnSetSecondary");
        sBtn.disabled = sim.secondarySlot === wid;
        sBtn.addEventListener("click", () => {
          sim.setArmoryFocus(wid);
          sim.setLoadoutSlot("secondary", wid);
          this.persist();
          this.syncDom(true);
        });

        actions.append(eqBtn, pBtn, sBtn);
      } else {
        const inspectBtn = document.createElement("button");
        inspectBtn.type = "button";
        inspectBtn.className = isFocused ? "rack-btn gold" : "rack-btn";
        inspectBtn.textContent = tr(loc, "btnInspect3D");
        inspectBtn.addEventListener("click", () => {
          sim.setArmoryFocus(wid);
          this.syncDom(true);
        });
        actions.appendChild(inspectBtn);
      }
      card.appendChild(actions);
      wGrid.appendChild(card);
    }

    uGrid.innerHTML = "";
    for (const spec of UPGRADE_SPECS) {
      const lvl = sim.upgrades[spec.id];
      const maxed = lvl >= 3;
      const cost = maxed ? 0 : spec.costs[lvl - 1];
      const item = document.createElement("div");
      item.className = "upgrade-item";
      item.innerHTML = `
        <div class="rack-head">
          <span class="rack-name">${sim.getUpgradeTitle(spec.id)}</span>
          <span class="rack-badge gold">Lv ${lvl} / 3</span>
        </div>
        <p class="rack-desc">${sim.getUpgradeDesc(spec.id)}</p>
      `;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = maxed ? "rack-btn" : "rack-btn gold";
      btn.disabled = maxed || sim.essence < cost;
      btn.textContent = maxed
        ? tr(loc, "upgradeMax")
        : `${tr(loc, "upgradeToPrefix")}${lvl + 1} (${cost})`;
      btn.addEventListener("click", () => {
        this.unlockSound();
        if (sim.buyUpgrade(spec.id)) {
          this.persist();
          this.syncDom(true);
        }
      });
      item.appendChild(btn);
      uGrid.appendChild(item);
    }
  }

  private syncDom(force: boolean): void {
    const sim = this.sim;
    const loc = sim.locale;
    const prompt = sim.interactionPrompt || "";
    const sig = [
      sim.phase,
      sim.zone,
      sim.stage,
      sim.form,
      Math.round(sim.lunarRage),
      Math.ceil(sim.werewolfTimer),
      sim.werewolfUnlocked ? 1 : 0,
      sim.lunarMedallionUnlocked ? 1 : 0,
      loc,
      sim.viewMode,
      sim.tpsPreset,
      sim.activeWeapon,
      sim.primarySlot,
      sim.secondarySlot,
      sim.essence,
      Math.round(sim.ward),
      sim.maxWard,
      sim.crossbowAmmo,
      sim.crossbowReloadTimer > 0 ? 1 : 0,
      sim.activeNarrationId || "",
      sim.confessionIndex,
      sim.activeDialogueLine?.text || "",
      prompt,
      sim.toastTimer > 0 ? sim.toastText : "",
      sim.muted ? 1 : 0,
      sim.musicMuted ? 1 : 0,
      sim.musicVolume,
      sim.voiceEnabled ? 1 : 0,
      this.musicBannerTimer > 0 ? this.lastBannerTheme + (this.lastBannerEnraged ? "!" : "") : "",
      this.chapterSelectOpen ? 1 : 0,
      this.csMouseMode ? 1 : 0,
      this.pointerLocked ? 1 : 0,
      sim.mouseSens,
      sim.armoryFocusWeapon,
      sim.upgrades.silver_firepower,
      sim.upgrades.gadget_recharge,
      sim.upgrades.coat_ward,
      sim.upgrades.lunar_control
    ].join("|");

    if (!force && sig === this.lastSyncedSignature) return;
    this.lastSyncedSignature = sig;

    const setText = (id: string, text: string) => {
      const node = el<HTMLElement>(id);
      if (node) node.textContent = text;
    };

    // Language button labels
    const langLabel = tr(loc, "langSwitchBtn");
    for (const id of [
      "btnTitleLang",
      "btnNarrationLang",
      "btnLang",
      "btnConfessionLang",
      "btnDialogueLang",
      "btnArmoryLang",
      "btnChaptersLang",
      "btnVictoryLang"
    ]) {
      setText(id, langLabel);
    }

    // Screen visibility
    const show = (id: string, visible: boolean) => {
      const node = el<HTMLElement>(id);
      if (node) node.hidden = !visible;
    };

    show("titleScreen", sim.phase === "title" && !this.chapterSelectOpen);
    show("narrationScreen", sim.phase === "narration" && !this.chapterSelectOpen);
    show("hud2d", sim.phase === "explore" && !this.chapterSelectOpen);
    show("topHud", (sim.phase === "explore" || sim.phase === "dialogue" || sim.phase === "confession") && !this.chapterSelectOpen);
    show("confessionOverlay", sim.phase === "confession" && !this.chapterSelectOpen);
    show("dialogueOverlay", sim.phase === "dialogue" && !this.chapterSelectOpen);
    show("armoryScreen", sim.phase === "armory" && !this.chapterSelectOpen);
    show("chapterScreen", this.chapterSelectOpen);
    show("victoryScreen", sim.phase === "victory_finale" && !this.chapterSelectOpen);
    show("touchLayer", this.isTouchDevice && sim.phase === "explore" && !this.chapterSelectOpen);

    // Title copy
    setText("titlePill", tr(loc, "titlePill"));
    setText("titleSubtitle", tr(loc, "titleSubtitle"));
    setText("titleHeading", tr(loc, "titleHeading"));
    setText("titleLead", tr(loc, "titleLead"));
    setText("titleControlsDesktop", tr(loc, "titleControlsDesktop"));
    setText("titleControlsTouch", tr(loc, "titleControlsTouch"));
    setText("btnContinue", tr(loc, "btnContinue"));
    setText("btnStart", tr(loc, "btnStart"));
    setText("btnChapterSelect", tr(loc, "btnChapters"));
    setText("btnHudChapters", tr(loc, "btnHudChapters"));

    if (this.chapterSelectOpen) {
      setText("chapterPill", tr(loc, "chapterPill"));
      setText("chapterHeading", tr(loc, "chapterHeading"));
      setText("chapterLead", tr(loc, "chapterLead"));
      setText("btnCloseChapters", tr(loc, "btnCloseChapters"));
      this.renderChapterModal();
    }

    // Narration screen
    const beat = sim.activeNarrationBeat;
    if (beat) {
      setText("narrationStamp", pickLang(loc, beat.stamp));
      setText("narrationTitle", pickLang(loc, beat.title));
      setText("narrationSkipHint", tr(loc, "narrationSkipHint"));
      setText("btnNarrationContinue", tr(loc, "narrationContinue"));
      const linesEl = el<HTMLElement>("narrationLines");
      if (linesEl) {
        linesEl.innerHTML = beat.lines
          .map((l) => `<p class="narration-line">${pickLang(loc, l)}</p>`)
          .join("");
      }
    }

    // HUD bars & badges
    setText("wardLabel", tr(loc, "statWard"));
    setText("wardText", `${Math.ceil(sim.ward)}/${sim.maxWard}`);
    const wardFill = el<HTMLElement>("wardBarFill");
    if (wardFill) wardFill.style.width = `${Math.max(0, Math.min(100, (sim.ward / sim.maxWard) * 100))}%`;

    const showDrum = sim.form === "human" && sim.activeWeapon === "gas_crossbow";
    show("drumRow", showDrum);
    if (showDrum) {
      setText("drumLabel", tr(loc, "statDrum"));
      setText("drumText", `${sim.crossbowAmmo}/${sim.crossbowMaxDrum}`);
      const drumFill = el<HTMLElement>("drumBarFill");
      if (drumFill) {
        drumFill.style.width = `${(sim.crossbowAmmo / Math.max(1, sim.crossbowMaxDrum)) * 100}%`;
      }
    }

    const showLunar = sim.werewolfUnlocked || sim.lunarMedallionUnlocked;
    show("lunarRow", showLunar);
    if (showLunar) {
      const isWolf = sim.form === "werewolf";
      setText("lunarLabel", tr(loc, isWolf ? "statWerewolfTime" : "statLunar"));
      const lunarFill = el<HTMLElement>("lunarBarFill");
      if (isWolf) {
        const pct = sim.lunarMedallionUnlocked && sim.stage === "campaign_complete"
          ? 100
          : (sim.werewolfTimer / Math.max(1, sim.werewolfMaxDuration)) * 100;
        setText(
          "lunarText",
          sim.lunarMedallionUnlocked && sim.stage === "campaign_complete" ? "INF" : `${sim.werewolfTimer.toFixed(0)}s`
        );
        if (lunarFill) {
          lunarFill.className = "bar-fill lunar-fill wolf-active";
          lunarFill.style.width = `${Math.max(0, Math.min(100, pct))}%`;
        }
      } else {
        const ready = sim.lunarMedallionUnlocked || sim.lunarRage >= 100;
        setText("lunarText", ready ? tr(loc, "lunarReadyTag") : `${Math.floor(sim.lunarRage)}%`);
        if (lunarFill) {
          lunarFill.className = "bar-fill lunar-fill";
          lunarFill.style.width = `${ready ? 100 : Math.max(0, Math.min(100, sim.lunarRage))}%`;
        }
      }
    }

    const zoneBadge = el<HTMLElement>("zoneBadge");
    if (zoneBadge) {
      const zoneMeta: Record<string, { key: Parameters<typeof tr>[1]; cls: string }> = {
        paris_notre_dame: { key: "zoneParis", cls: "zone-paris" },
        vatican_sanctuary: { key: "zoneVatican", cls: "zone-vatican" },
        transylvania_hub: { key: "zoneTransylvania", cls: "zone-transylvania" },
        windmill_lab: { key: "zoneWindmill", cls: "zone-transylvania" },
        carriage_crypt: { key: "zoneCarriage", cls: "zone-paris" },
        castle_gallery: { key: "zoneCastle", cls: "zone-castle" },
        dracula_spire: { key: "zoneSpire", cls: "zone-spire" }
      };
      const zm = zoneMeta[sim.zone] || zoneMeta.paris_notre_dame;
      zoneBadge.textContent = tr(loc, zm.key);
      zoneBadge.className = `badge-pill ${zm.cls}`;
    }
    setText("essenceBadge", `${tr(loc, "essenceLabel")}: ${sim.essence}`);
    if (sim.form === "werewolf") {
      setText("weaponBadge", `WOLF: ${tr(loc, "weaponWerewolfName")}`);
    } else {
      const weaponIdx = WEAPON_ORDER.indexOf(sim.activeWeapon) + 1;
      setText("weaponBadge", `${weaponIdx}: ${sim.getWeaponDisplayName(sim.activeWeapon)}`);
    }
    setText("objectiveBanner", sim.objectiveText);

    const stepsEl = el<HTMLElement>("caseStepsList");
    if (stepsEl) {
      stepsEl.innerHTML = sim.caseSteps
        .map((s) => `<div class="case-step ${s.status}">${s.status === "done" ? "[x] " : s.status === "active" ? "> " : "  "}${s.text}</div>`)
        .join("");
    }

    setText("btnViewMode", tr(loc, sim.viewMode === "fpv" ? "viewFpv" : "viewTps"));
    const camKey = sim.tpsPreset === "close" ? "camClose" : sim.tpsPreset === "wide" ? "camWide" : "camNormal";
    setText("btnCamPreset", tr(loc, camKey));
    show("btnCamPreset", sim.viewMode === "tps");
    setText("btnHint", tr(loc, "btnHint"));
    setText(
      "btnPointerLock",
      tr(loc, this.pointerLocked ? "mouseLocked" : this.csMouseMode ? "mouseCsAim" : "mouseDrag")
    );
    const sensKey =
      sim.mouseSens === "low" ? "sensLow" : sim.mouseSens === "high" ? "sensHigh" : "sensMed";
    setText("btnMouseSens", tr(loc, sensKey));
    setText("btnMusicMute", tr(loc, sim.musicMuted ? "musicOff" : "musicOn"));
    const bgmVolKey =
      sim.musicVolume === "soft"
        ? "bgmVolSoft"
        : sim.musicVolume === "loud"
          ? "bgmVolLoud"
          : "bgmVolNormal";
    setText("btnMusicVol", tr(loc, bgmVolKey));
    const voiceLabel = tr(loc, sim.voiceEnabled ? "voiceOn" : "voiceOff");
    for (const vid of ["btnVoiceToggle", "btnNarrationVoice", "btnConfessionVoice", "btnDialogueVoice"]) {
      setText(vid, voiceLabel);
    }
    setText("btnNarrationReplay", tr(loc, "btnReplayVoice"));
    setText("btnAudioMute", tr(loc, sim.muted ? "audioOff" : "audioOn"));

    // Atmospheric Gothic "Now Playing" Movement Ribbon
    const ribbon = el<HTMLElement>("musicNowPlaying");
    if (ribbon) {
      const showRibbon =
        this.musicBannerTimer > 0 &&
        !sim.muted &&
        !sim.musicMuted &&
        sim.phase !== "title" &&
        this.lastBannerTheme !== null;
      ribbon.hidden = !showRibbon;
      if (showRibbon && this.lastBannerTheme) {
        const titleKey = getMusicTrackTitleKey(this.lastBannerTheme, this.lastBannerEnraged);
        ribbon.textContent = `[~] ${tr(loc, "nowPlayingPrefix")}: ${tr(loc, titleKey)}`;
      }
    }

    // Counter-Strike mouse look status hint pill (desktop only)
    const csHint = el<HTMLElement>("csAimHint");
    if (csHint) {
      const showCs = !this.isTouchDevice && sim.phase === "explore" && this.csMouseMode;
      csHint.hidden = !showCs;
      csHint.className = `cs-aim-hint${this.pointerLocked ? " locked" : ""}`;
      csHint.textContent = tr(loc, this.pointerLocked ? "csLockedBadge" : "csLockPrompt");
    }

    // Context prompt, tip bar, toast
    const promptEl = el<HTMLElement>("interactPrompt");
    if (promptEl) {
      promptEl.hidden = !prompt;
      promptEl.textContent = prompt;
    }
    const touchInteract = el<HTMLButtonElement>("btnTouchInteract");
    if (touchInteract) {
      touchInteract.hidden = !prompt;
      touchInteract.textContent = tr(loc, "touchUse");
    }
    const touchGrapple = el<HTMLButtonElement>("btnTouchGrapple");
    if (touchGrapple) {
      if (sim.form === "werewolf") {
        touchGrapple.hidden = false;
        touchGrapple.textContent = tr(loc, "touchHowl");
      } else if ((sim.zone === "paris_notre_dame" || sim.zone === "transylvania_hub") && sim.activeGrappleAnchor) {
        touchGrapple.hidden = false;
        touchGrapple.textContent = tr(loc, "touchGrapple");
      } else if (sim.unlockedWeapons.includes("sunlight_bomb")) {
        touchGrapple.hidden = false;
        touchGrapple.textContent = tr(loc, "touchFlash");
      } else {
        touchGrapple.hidden = true;
      }
    }
    const touchWolf = el<HTMLButtonElement>("btnTouchWolf");
    if (touchWolf) {
      const wolfReady =
        (sim.werewolfUnlocked && sim.lunarRage >= 100) ||
        sim.lunarMedallionUnlocked ||
        sim.form === "werewolf";
      touchWolf.hidden = !wolfReady;
      touchWolf.textContent = tr(loc, "touchWolf");
    }
    setText("btnTouchHint", tr(loc, "touchHint"));
    setText("btnTouchView", tr(loc, "touchView"));
    setText("btnTouchWeapon", tr(loc, "touchWeapon"));
    setText("btnTouchAds", tr(loc, sim.form === "werewolf" ? "touchPounce" : "touchAds"));
    setText("btnTouchFire", tr(loc, sim.form === "werewolf" ? "touchClaw" : "touchFire"));

    const tipEl = el<HTMLElement>("tipBar");
    if (tipEl) {
      tipEl.hidden = sim.phase !== "explore";
      tipEl.textContent = sim.activeTipText;
    }
    const toastEl = el<HTMLElement>("toastBanner");
    if (toastEl) {
      toastEl.hidden = sim.toastTimer <= 0 || !sim.toastText;
      toastEl.textContent = sim.toastText;
    }

    // Confession modal
    const conf = sim.activeConfessionLine;
    if (conf) {
      setText("confessionPill", tr(loc, "confessionPill"));
      setText("confessionSpeaker", conf.speaker);
      setText("confessionText", conf.text);
      setText("confessionProgress", `${conf.index + 1} / ${conf.total}`);
      setText(
        "btnConfessionNext",
        tr(loc, conf.index + 1 >= conf.total ? "confessionFinish" : "confessionNext")
      );
    }

    // Dialogue modal
    const dlg = sim.activeDialogueLine;
    if (dlg) {
      setText("dialogueSpeaker", dlg.speaker);
      setText("dialogueText", dlg.text);
      setText("dialogueHint", tr(loc, "dialogueHint"));
      setText("btnDialogueNext", tr(loc, "dialogueNext"));
    }

    // Secret Armory modal
    if (sim.phase === "armory") {
      setText("armoryPill", tr(loc, "armoryPill"));
      setText("armoryHeading", tr(loc, "armoryHeading"));
      setText("armoryLead", tr(loc, "armoryLead"));
      setText("armoryEssenceHeader", `${tr(loc, "armoryEssencePrefix")}: ${sim.essence}`);
      setText("armoryPrimaryLabel", tr(loc, "armoryPrimaryLabel"));
      setText("armorySecondaryLabel", tr(loc, "armorySecondaryLabel"));
      setText("armoryWeaponsHeader", tr(loc, "armoryWeaponsHeader"));
      setText("armoryUpgradesHeader", tr(loc, "armoryUpgradesHeader"));
      setText("btnCloseArmory", tr(loc, "btnCloseArmory"));
      this.renderArmoryModal();
    }

    // Victory screen
    if (sim.phase === "victory_finale") {
      setText("victoryPill", tr(loc, "victoryPill"));
      setText("victoryHeading", tr(loc, "victoryHeading"));
      setText("victoryLead", tr(loc, "victoryLead"));
      setText(
        "victoryStats",
        trFmt(loc, "victoryStatsFmt", { essence: sim.essence, acc: sim.accuracyPercent })
      );
      setText("btnFreeRoamHub", tr(loc, "btnFreeRoamHub"));
      setText("btnReplayDracula", tr(loc, "btnReplayDracula"));
      setText("btnFreeRoamVatican", tr(loc, "btnFreeRoamVatican"));
      setText("btnReplayParis", tr(loc, "btnReplayParis"));
    }

    this.syncSpeech(false);
  }
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  window.addEventListener("DOMContentLoaded", () => {
    (window as unknown as { __vanHelsingApp?: VanHelsingApp }).__vanHelsingApp = new VanHelsingApp();
  });
}

// UMD exports for browser inspection & headless Node tests
export {
  ACT_ORDER,
  ADS_CAMERA_TARGET,
  CAMERA_PRESETS,
  CARRIAGE_EXIT_POS,
  CASTLE_COIL_POSITIONS,
  CASTLE_SPIRE_GATE_POS,
  CONFESSION_LINES,
  DIALOGUE_SCRIPTS,
  DYNAMIC_STRINGS,
  FPV_FOV_ADS,
  FPV_FOV_HUMAN,
  FPV_FOV_WOLF,
  MISSION_LINES,
  MUSIC_TRACKS,
  NARRATION_BEATS,
  PARIS_BELL_POS,
  PARIS_CRATE_SPAWNS,
  PARIS_GRAPPLE_ANCHORS,
  SPIRE_CURE_PEDESTAL_POS,
  STORAGE_KEY,
  UI_STRINGS,
  UPGRADE_SPECS,
  VATICAN_ALTAR_POS,
  VATICAN_CARL_POS,
  VATICAN_CONFESSION_POS,
  VATICAN_DEPART_POS,
  VATICAN_GARGOYLE_POS,
  VILLAGE_ANNA_POS,
  VILLAGE_CARL_WORKSHOP_POS,
  VILLAGE_COACH_POS,
  VILLAGE_NORTH_GATE_POS,
  WEAPON_ORDER,
  WEAPON_RACKS,
  WEAPON_SPECS,
  WINDMILL_EXIT_POS,
  WINDMILL_SWITCH_1_POS,
  WINDMILL_SWITCH_2_POS,
  WORLD_COLLIDERS,
  ZONE_BOUNDS,
  VanHelsingAudio3D,
  VanHelsingRenderer3D,
  VanHelsingSimulation,
  VanHelsingSoundtrack3D,
  VanHelsingSpeech3D,
  computeDualViewCameraPose,
  createDefaultSaveData,
  formatNarrationSpeech,
  getMusicTrackTitleKey,
  getVanHelsingVoiceProfile,
  parseSaveData,
  resolveAntiClipCamera,
  resolveMusicTheme,
  serializeSaveData
};
