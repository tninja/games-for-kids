import { HolidayAudio } from "./audio3d";
import { EmbeddedFoosballController } from "./embeddedFoosball";
import {
  ChristmasFpsSimulation,
  DEFAULT_YAW,
  HERO_HATS,
  HERO_TRAILS,
  SABER_COSTUMES,
  STRAFE_SPEED,
  WALK_SPEED
} from "./game";
import { GLB_MODEL_SLOTS, loadGlbManifest } from "./glbModels";
import { drawFpsHudOverlay } from "./hud";
import {
  buildCertificateSpec,
  buildKeepsakeSpec,
  captureFramedPhotoPng,
  collectAlbumStickers,
  exportCertificatePng,
  exportKeepsakePng,
  sanitizeKeepsakeNote
} from "./keepsake";
import { CHRISTMAS_SONGS, HolidayMusic } from "./music3d";
import { CAMERA_PRESETS, ChristmasRenderer3D, SKY_THEMES } from "./renderer3d";
import { canPose } from "./brotherPoses3d";
import { HolidaySpeech, formatSpokenLine, getVoiceProfile } from "./speech";
import {
  STORAGE_KEY,
  clearSavedProgress,
  loadSavedProgress,
  parseSaveData,
  saveProgress,
  serializeSaveData
} from "./storage";
import { COMBO_LABELS, QUEST_META, SQUAD_LABELS, STORY_CARDS } from "./story";
import type { PlayerSlot } from "../../foosball/ts/types";
import type { FpsInput } from "./types";
import {
  AIM_ASSIST_CONE,
  EXPLORABLE_VILLAGE_ZONES,
  EYE_HEIGHT,
  LANDMARK_BY_ID,
  LANDMARKS,
  VILLAGE_RADIUS
} from "./world";

export { actionPose } from "./animation3d";
export { THEMES, ANSWERS } from "./themes";
export { locate } from "./spatialAudio";
export { BEAT, FINALE_LENGTH, regionalScore } from "./symphony";

export {
  AIM_ASSIST_CONE,
  CAMERA_PRESETS,
  CHRISTMAS_SONGS,
  COMBO_LABELS,
  ChristmasFpsSimulation,
  ChristmasRenderer3D,
  DEFAULT_YAW,
  EYE_HEIGHT,
  EmbeddedFoosballController,
  GLB_MODEL_SLOTS,
  HERO_HATS,
  HERO_TRAILS,
  HolidayAudio,
  HolidayMusic,
  HolidaySpeech,
  LANDMARK_BY_ID,
  LANDMARKS,
  QUEST_META,
  SABER_COSTUMES,
  SKY_THEMES,
  SQUAD_LABELS,
  STORAGE_KEY,
  STORY_CARDS,
  STRAFE_SPEED,
  VILLAGE_RADIUS,
  WALK_SPEED,
  buildCertificateSpec,
  buildKeepsakeSpec,
  captureFramedPhotoPng,
  collectAlbumStickers,
  exportCertificatePng,
  exportKeepsakePng,
  formatSpokenLine,
  getVoiceProfile,
  loadGlbManifest,
  parseSaveData,
  sanitizeKeepsakeNote,
  serializeSaveData
};

function el<T extends HTMLElement>(id: string): T | null {
  return typeof document === "undefined" ? null : document.getElementById(id) as T | null;
}

export class ChristmasFpsApp {
  readonly sim: ChristmasFpsSimulation;
  readonly renderer: ChristmasRenderer3D;
  readonly audio: HolidayAudio;
  readonly music: HolidayMusic;
  readonly speech: HolidaySpeech;

  private glCanvas: HTMLCanvasElement | null;
  private hudCanvas: HTMLCanvasElement | null;
  private foosball: EmbeddedFoosballController | null = null;
  private keys = new Set<string>();
  private queuedTurn = 0;
  private queuedPitch = 0;
  private pulseAction = false;
  private pulseP2Action = false;
  private pulseSwap = false;
  private pulseInteract = false;
  private pulseSaber = false;
  private pulseEmote = false;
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
  private albumOpen = false;
  private mapOpen = false;
  private lastMapRenderKey = "";
  private lastJukeboxSongId = "";
  private foosballWasOpen = false;
  private foosballWinRecordedThisMatch = false;
  private menuExpanded = false;
  private hasSavedRun = false;
  private lastTime = 0;
  private rafId = 0;

  constructor() {
    this.sim = new ChristmasFpsSimulation();
    this.audio = new HolidayAudio();
    this.music = new HolidayMusic(this.audio.instruments);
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
    this.audio.dispose();
    this.renderer.dispose();
    this.speech.stop();
  }

  private unlockAudioAndMusic(): void {
    const ctx = this.audio.unlock();
    this.music.unlock(ctx);
    this.music.enabled = !this.audio.muted;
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
      if (this.sim.phase === "tree_finale") {
        if (!this.sim.showingKeepsake && ev.code === "Escape") this.skipShow();
        return;
      }
      if (this.sim.foosballOpen) {
        if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(ev.code)) {
          ev.preventDefault();
        }
        if (ev.code === "Escape") {
          this.sim.closeFoosballTable();
          this.syncDom();
          return;
        }
        this.foosball?.handleKeyDown(ev.key);
        return;
      }
      if (this.sim.jukeboxOpen) {
        if (ev.code === "Space" || ev.code === "Enter") {
          ev.preventDefault();
          this.unlockAudioAndMusic();
          this.sim.tapRhythmBell();
          this.syncDom();
          return;
        }
        if (ev.code === "Escape") {
          this.sim.closeJukebox();
          this.syncDom();
          return;
        }
      }
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space", "Tab"].includes(ev.code)) {
        ev.preventDefault();
      }
      this.unlockAudioAndMusic();
      this.keys.add(ev.code);

      if (ev.code === "Tab" || ev.code === "KeyC") this.pulseSwap = true;
      if (ev.code === "Space") this.pulseAction = true;
      if (this.sim.coopMode && (this.sim.phase === "explore" || this.sim.phase === "grinch_showdown") &&
          (ev.code === "Enter" || ev.code === "ShiftRight")) {
        ev.preventDefault();
        this.pulseP2Action = true;
      }
      if (ev.code === "KeyE") this.pulseInteract = true;
      if (ev.code === "KeyF") this.pulseEmote = true;
      if (ev.code === "KeyB") {
        this.sim.throwSaberFetchBall();
        this.syncDom();
      }
      if (ev.code === "KeyK") {
        this.sim.petSaber();
        this.syncDom();
      }
      if (ev.code === "KeyR" && !ev.repeat && (!this.sim.coopMode || ev.shiftKey)) {
        this.sim.toggleSaberRide();
        this.syncDom();
      }
      if (ev.code === "KeyU") {
        this.sim.cycleSaberCostume();
        this.syncDom();
      }
      if (ev.code === "KeyJ") {
        this.sim.feedSaberTreat();
        this.syncDom();
      }
      if (ev.code === "KeyN") {
        this.sim.triggerSaberTrick();
        this.syncDom();
      }
      if (ev.code === "KeyX") {
        this.sim.startSaberSniffHunt();
        this.syncDom();
      }
      if (ev.code === "KeyL") {
        this.sim.wigglePuppy();
        this.syncDom();
      }
      if (ev.code === "KeyO") {
        if (this.sim.phase === "parade") {
          this.sim.endChristmasParade();
        } else {
          this.sim.startChristmasParade();
        }
        this.syncDom();
      }
      if (ev.code === "KeyH") this.pulseSaber = true;
      if (ev.code === "KeyV") {
        this.renderer.cycleCameraPreset();
        this.syncDom();
      }
      if (ev.code === "KeyM") {
        this.sim.toggleCoopMode();
        this.syncDom();
      }
      if (ev.code === "KeyT") {
        this.renderer.cycleSkyTheme();
        this.syncDom();
      }
      if (ev.code === "KeyP") {
        this.sim.togglePhotoMode();
        this.syncDom();
      }
      if (ev.code === "KeyG" && (this.sim.worldTourCompleted || this.sim.finaleUnlocked)) {
        this.sim.triggerPartyShower();
        this.syncDom();
      }
      if (ev.code === "Digit1") this.pulseCombo = 1;
      if (ev.code === "Digit2") this.pulseCombo = 2;
      if (ev.code === "Digit3") this.pulseCombo = 3;
      if (ev.code === "Escape") {
        if (this.mapOpen) {
          this.mapOpen = false;
        }
        if (this.albumOpen) {
          this.albumOpen = false;
        }
        if (this.sim.photoMode) {
          this.sim.setPhotoMode(false);
        }
        if (this.sim.phase === "parade") {
          this.sim.endChristmasParade();
        }
        if (this.sim.jukeboxOpen) {
          this.sim.closeJukebox();
        }
        this.sim.dismissDialogue();
        this.speech.stop();
        this.syncDom();
      }
    });

    window.addEventListener("keyup", (ev) => {
      this.keys.delete(ev.code);
      if (this.sim.foosballOpen) {
        this.foosball?.handleKeyUp(ev.key);
      }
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

    const startAdventure = (together: boolean) => {
      this.unlockAudioAndMusic();
      clearSavedProgress();
      this.sim.resetForNewGame();
      this.music.followVillage();
      if (together) {
        this.sim.setCoopMode(true);
        this.sim.assistLuke = window.matchMedia?.("(pointer: coarse)").matches ?? false;
      }
      this.sim.startPrologue();
      this.syncDom();
    };
    el<HTMLButtonElement>("btnStart")?.addEventListener("click", () => startAdventure(false));
    el<HTMLButtonElement>("btnStartCoop")?.addEventListener("click", () => startAdventure(true));

    const launchQuickZone = (jumpFn: () => void) => {
      this.unlockAudioAndMusic();
      const saved = loadSavedProgress();
      if (saved) this.sim.applySave(saved);
      jumpFn();
      this.syncDom();
    };
    el<HTMLButtonElement>("btnTitleMap")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      const saved = loadSavedProgress();
      if (saved) this.sim.applySave(saved);
      if (this.sim.phase === "title") {
        this.sim.enterVillage();
      }
      this.mapOpen = true;
      this.syncDom();
    });
    el<HTMLButtonElement>("btnQuickSeattle")?.addEventListener("click", () => {
      launchQuickZone(() => this.sim.visitSeattleSonic());
    });
    el<HTMLButtonElement>("btnQuickFoster")?.addEventListener("click", () => {
      launchQuickZone(() => this.sim.visitFosterCity());
    });
    el<HTMLButtonElement>("btnQuickChurch")?.addEventListener("click", () => {
      launchQuickZone(() => this.sim.visitChurchCupertino());
    });
    el<HTMLButtonElement>("btnQuickJohnHouse")?.addEventListener("click", () => {
      launchQuickZone(() => this.sim.visitJohnPaintingHouse());
    });
    el<HTMLButtonElement>("btnQuickJapan")?.addEventListener("click", () => {
      launchQuickZone(() => this.sim.visitPokemonJapan());
    });
    el<HTMLButtonElement>("btnQuickMc")?.addEventListener("click", () => {
      launchQuickZone(() => this.sim.visitMinecraftPark());
    });
    el<HTMLButtonElement>("btnQuickRink")?.addEventListener("click", () => {
      launchQuickZone(() => this.sim.visitIceRink());
    });
    el<HTMLButtonElement>("btnQuickPenguin")?.addEventListener("click", () => {
      launchQuickZone(() => this.sim.visitPenguinZoo());
    });

    el<HTMLButtonElement>("btnEnterVillage")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      this.sim.enterVillage();
      this.persistNow();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnLuke")?.addEventListener("click", () => {
      this.audio.unlock();
      this.sim.assistLuke = true;
      this.pulseP2Action = true;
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
      this.audio.syncMute();
      this.music.enabled = true;
      this.music.nextSong();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnQuality")?.addEventListener("click", () => {
      const modes = ["auto","high","medium","low"] as const;
      this.renderer.setQuality(modes[(modes.indexOf(this.renderer.quality.preference)+1)%modes.length]);
      this.syncDom();
    });
    el<HTMLButtonElement>("btnMotion")?.addEventListener("click", () => {
      this.renderer.reducedMotion = !this.renderer.reducedMotion;
      this.syncDom();
    });

    el<HTMLButtonElement>("btnCam")?.addEventListener("click", () => {
      this.audio.unlock();
      this.renderer.cycleCameraPreset();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnCoop")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      this.sim.toggleCoopMode();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnDance")?.addEventListener("click", () => {
      this.audio.unlock();
      this.pulseEmote = true;
    });

    el<HTMLButtonElement>("btnFetch")?.addEventListener("click", () => {
      this.audio.unlock();
      this.sim.throwSaberFetchBall();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnRideSaber")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      this.sim.toggleSaberRide();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnSaberGear")?.addEventListener("click", () => {
      this.audio.unlock();
      this.sim.cycleSaberCostume();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnSaberTreat")?.addEventListener("click", () => {
      this.audio.unlock();
      this.sim.feedSaberTreat();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnSaberTrick")?.addEventListener("click", () => {
      this.audio.unlock();
      this.sim.triggerSaberTrick();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnSniffHunt")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      this.sim.startSaberSniffHunt();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnPuppyWiggle")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      this.sim.wigglePuppy();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnHat")?.addEventListener("click", () => {
      this.audio.unlock();
      this.sim.cycleHeroHat();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnTrail")?.addEventListener("click", () => {
      this.audio.unlock();
      this.sim.cycleHeroTrail();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnSky")?.addEventListener("click", () => {
      this.audio.unlock();
      this.renderer.cycleSkyTheme();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnJukebox")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      this.sim.openJukebox();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnJukeboxClose")?.addEventListener("click", () => {
      this.audio.unlock();
      this.sim.closeJukebox();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnRhythmStart")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      this.sim.startBellRhythmGame();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnRhythmTap")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      this.sim.tapRhythmBell();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnJukeboxParade")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      this.sim.startChristmasParade();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnParade")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      if (this.sim.phase === "parade") {
        this.sim.endChristmasParade();
      } else {
        this.sim.startChristmasParade();
      }
      this.syncDom();
    });

    el<HTMLButtonElement>("btnTour")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      if (this.sim.phase === "sleigh_tour") {
        this.sim.endSleighTour();
      } else {
        this.sim.startSleighTour();
      }
      this.syncDom();
    });

    el<HTMLButtonElement>("btnPhoto")?.addEventListener("click", () => {
      this.audio.unlock();
      this.sim.togglePhotoMode();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnExitPhoto")?.addEventListener("click", () => {
      this.audio.unlock();
      this.sim.setPhotoMode(false);
      this.syncDom();
    });

    el<HTMLButtonElement>("btnPose")?.addEventListener("click", () => {
      this.renderer.poses.cycle(this.sim);
      this.syncDom();
    });

    el<HTMLButtonElement>("btnTakePhoto")?.addEventListener("click", () => {
      this.audio.unlock();
      this.renderer.render(this.sim);
      const zoneName = LANDMARK_BY_ID[this.sim.currentZone].name;
      const saved = captureFramedPhotoPng(this.glCanvas, zoneName, this.speech.bilingualCheer);
      this.audio.play({ kind: saved ? "quest_complete" : "collect" });
      const statusEl = el<HTMLElement>("photoStatus");
      if (statusEl) {
        statusEl.textContent = saved
          ? "Saved framed 2026 Christmas Photo PNG! Smile and snap another!"
          : "Photo ready! Open in a browser to download PNG.";
      }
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

    el<HTMLButtonElement>("btnJapan")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      this.sim.visitPokemonJapan();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnFosterCity")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      this.sim.visitFosterCity();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnChurch")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      this.sim.visitChurchCupertino();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnJohnHouse")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      this.sim.visitJohnPaintingHouse();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnPenguinZoo")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      this.sim.visitPenguinZoo();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnFoosballClose")?.addEventListener("click", () => {
      this.audio.unlock();
      this.sim.closeFoosballTable();
      this.syncDom();
    });

    this.bindFoosballEvents();

    el<HTMLButtonElement>("btnMenu")?.addEventListener("click", () => {
      this.audio.unlock();
      this.menuExpanded = !this.menuExpanded;
      const row = el<HTMLElement>("hudToggleRow");
      const btn = el<HTMLButtonElement>("btnMenu");
      if (row) row.classList.toggle("menu-collapsed", !this.menuExpanded);
      if (btn) {
        btn.setAttribute("aria-expanded", String(this.menuExpanded));
        btn.textContent = this.menuExpanded ? "Close Menu" : "Menu";
      }
    });

    el<HTMLButtonElement>("btnAlbum")?.addEventListener("click", () => {
      this.audio.unlock();
      this.albumOpen = !this.albumOpen;
      this.syncDom();
    });

    el<HTMLButtonElement>("btnAlbumClose")?.addEventListener("click", () => {
      this.audio.unlock();
      this.albumOpen = false;
      this.syncDom();
    });

    el<HTMLButtonElement>("btnMap")?.addEventListener("click", () => {
      this.audio.unlock();
      this.mapOpen = !this.mapOpen;
      this.syncDom();
    });

    el<HTMLButtonElement>("btnParty")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      this.sim.triggerPartyShower();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnMapClose")?.addEventListener("click", () => {
      this.audio.unlock();
      this.mapOpen = false;
      this.syncDom();
    });

    el<HTMLButtonElement>("btnMapSong")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      this.audio.muted = false;
      this.audio.syncMute();
      this.music.enabled = true;
      this.music.nextSong();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnMapCheer")?.addEventListener("click", () => {
      this.audio.unlock();
      this.speech.bilingualCheer = !this.speech.bilingualCheer;
      if (this.speech.bilingualCheer) {
        this.speech.speak("Santa", "Merry Christmas to John and Luke!");
      }
      this.syncDom();
    });

    el<HTMLButtonElement>("btnMapVoice")?.addEventListener("click", () => {
      this.speech.enabled = !this.speech.enabled;
      if (!this.speech.enabled) this.speech.stop();
      this.persistNow();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnMapMute")?.addEventListener("click", () => {
      this.audio.muted = !this.audio.muted;
      this.audio.syncMute();
      this.music.enabled = !this.audio.muted;
      this.persistNow();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnVoice")?.addEventListener("click", () => {
      this.speech.enabled = !this.speech.enabled;
      if (!this.speech.enabled) this.speech.stop();
      this.persistNow();
      this.syncDom();
    });

    el<HTMLButtonElement>("btnCheer")?.addEventListener("click", () => {
      this.audio.unlock();
      this.speech.bilingualCheer = !this.speech.bilingualCheer;
      if (this.speech.bilingualCheer) {
        this.speech.speak("Santa", "Merry Christmas to John and Luke!");
      }
      this.syncDom();
    });

    el<HTMLButtonElement>("btnSaveKeepsake")?.addEventListener("click", () => {
      this.audio.unlock();
      const noteInput = el<HTMLInputElement>("keepsakeNoteInput");
      void exportKeepsakePng(
        this.sim.getSnapshot(),
        noteInput?.value ?? "",
        this.speech.bilingualCheer
      );
    });

    const exportCertHandler = () => {
      this.audio.unlock();
      const noteInput = el<HTMLInputElement>("keepsakeNoteInput");
      void exportCertificatePng(
        this.sim.getSnapshot(),
        noteInput?.value ?? "",
        this.speech.bilingualCheer
      );
    };
    el<HTMLButtonElement>("btnAlbumCertificate")?.addEventListener("click", exportCertHandler);
    el<HTMLButtonElement>("btnFinaleCertificate")?.addEventListener("click", exportCertHandler);

    el<HTMLButtonElement>("btnAutoMusic")?.addEventListener("click", () => {
      this.music.followVillage();
      this.syncDom();
    });
    el<HTMLButtonElement>("btnSkipShow")?.addEventListener("click", () => this.skipShow());
    el<HTMLButtonElement>("btnReplayShow")?.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      this.sim.replayFinale();
      this.music.update(this.sim);
      this.syncDom();
    });
    el<HTMLButtonElement>("btnFreeRoam")?.addEventListener("click", () => {
      this.audio.unlock();
      this.sim.returnToPlazaCelebration();
      this.music.update(this.sim);
      this.syncDom();
    });
  }

  private skipShow(): void {
    this.sim.skipFinale();
    this.music.update(this.sim);
    this.syncDom();
  }

  private handleResize(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.resize(w, h);
    if (this.hudCanvas) {
      this.hudCanvas.width = w;
      this.hudCanvas.height = h;
    }
    if (this.foosball && this.sim.foosballOpen) {
      this.foosball.resize();
    }
  }

  private ensureFoosball(): EmbeddedFoosballController {
    if (!this.foosball) {
      const fbCanvas = el<HTMLCanvasElement>("foosballCanvas");
      this.foosball = new EmbeddedFoosballController(fbCanvas, false);
    }
    return this.foosball;
  }

  private bindFoosballEvents(): void {
    el<HTMLButtonElement>("btnFbMode")?.addEventListener("click", () => {
      this.foosballWinRecordedThisMatch = false;
      this.ensureFoosball().toggleQuickMode();
      this.syncFoosballDom();
    });
    el<HTMLButtonElement>("btnFbRematch")?.addEventListener("click", () => {
      this.foosballWinRecordedThisMatch = false;
      this.ensureFoosball().startMatch();
      this.syncFoosballDom();
    });
    el<HTMLButtonElement>("btnFbBackOver")?.addEventListener("click", () => {
      this.sim.closeFoosballTable();
      this.syncDom();
    });
    el<HTMLButtonElement>("btnFbCam")?.addEventListener("click", () => {
      this.ensureFoosball().cycleCameraMode();
      this.syncFoosballDom();
    });
    el<HTMLButtonElement>("btnFbRestart")?.addEventListener("click", () => {
      this.foosballWinRecordedThisMatch = false;
      this.ensureFoosball().startMatch();
      this.syncFoosballDom();
    });

    const bindSlider = (trackId: string, slot: PlayerSlot) => {
      const track = el<HTMLElement>(trackId);
      const knob = track?.querySelector<HTMLElement>(".fb-slider-knob");
      if (!track || !knob) return;
      let activeId: number | null = null;
      const updateFromY = (clientY: number) => {
        const rect = track.getBoundingClientRect();
        const mid = rect.top + rect.height / 2;
        const maxOff = Math.max(1, rect.height / 2 - 18);
        const norm = Math.max(-1, Math.min(1, (clientY - mid) / maxOff));
        knob.style.top = `${50 + norm * 32}%`;
        this.ensureFoosball().setTouchSlide(slot, norm);
      };
      track.addEventListener("pointerdown", (ev) => {
        ev.preventDefault();
        activeId = ev.pointerId;
        try {
          track.setPointerCapture(ev.pointerId);
        } catch {
          // Ignore
        }
        updateFromY(ev.clientY);
      });
      track.addEventListener("pointermove", (ev) => {
        if (activeId !== ev.pointerId) return;
        updateFromY(ev.clientY);
      });
      const reset = (ev: PointerEvent) => {
        if (activeId !== ev.pointerId) return;
        activeId = null;
        knob.style.top = "50%";
        this.ensureFoosball().setTouchSlide(slot, 0);
      };
      track.addEventListener("pointerup", reset);
      track.addEventListener("pointercancel", reset);
    };
    bindSlider("fbSliderP1", "p1");
    bindSlider("fbSliderP2", "p2");

    const bindHoldBtn = (btnId: string, slot: PlayerSlot, kind: "kick" | "lift") => {
      const btn = el<HTMLButtonElement>(btnId);
      if (!btn) return;
      const setVal = (held: boolean) => {
        const fb = this.ensureFoosball();
        if (kind === "kick") fb.setTouchKick(slot, held);
        else fb.setTouchLift(slot, held);
      };
      btn.addEventListener("pointerdown", (ev) => {
        ev.preventDefault();
        setVal(true);
      });
      btn.addEventListener("pointerup", () => setVal(false));
      btn.addEventListener("pointercancel", () => setVal(false));
      btn.addEventListener("pointerleave", () => setVal(false));
    };
    bindHoldBtn("fbKickP1", "p1", "kick");
    bindHoldBtn("fbLiftP1", "p1", "lift");
    bindHoldBtn("fbKickP2", "p2", "kick");
    bindHoldBtn("fbLiftP2", "p2", "lift");
  }

  private syncFoosballDom(): void {
    if (!this.foosball) return;
    const st = this.foosball.getUiState();
    const blueName = el<HTMLElement>("fbBlueName");
    const redName = el<HTMLElement>("fbRedName");
    const blueScore = el<HTMLElement>("fbBlueScore");
    const redScore = el<HTMLElement>("fbRedScore");
    if (blueName) blueName.textContent = st.mode === "2p_coop" ? "JOHN+LUKE" : "JOHN";
    if (redName) redName.textContent = st.mode === "2p_pvp" ? "LUKE" : "AI";
    if (blueScore) blueScore.textContent = String(st.scoreBlue);
    if (redScore) redScore.textContent = String(st.scoreRed);

    const status = el<HTMLElement>("fbStatus");
    if (status) {
      if (st.phase === "menu") {
        status.textContent = "Home of Christ Fellowship Foosball - Choose a mode and kick off!";
      } else if (st.phase === "serving") {
        status.textContent = "Serving the foosball... Get ready!";
      } else if (st.phase === "goal") {
        const scorer = st.lastScorer === "blue" ? "JOHN (BLUE)" : st.mode === "2p_pvp" ? "LUKE (RED)" : "RED";
        status.textContent = `GOOOAAAL!! ${scorer} scores!`;
      } else if (st.phase === "gameover") {
        const win = st.winner === "blue" ? "JOHN (BLUE)" : st.mode === "2p_pvp" ? "LUKE (RED)" : "AI (RED)";
        status.textContent = `${win} WINS THE MATCH! (${st.scoreBlue} - ${st.scoreRed})`;
      } else if (st.mode === "practice") {
        status.textContent = `Practice Shots - Target Hits: ${st.practiceHits} | Streak: ${st.practiceStreak}`;
      } else {
        status.textContent = `First to ${st.targetScore} Goals - Tap Kick or Hold for Power Shot!`;
      }
    }

    const overOv = el<HTMLElement>("fbGameOverOverlay");
    if (overOv) overOv.hidden = st.phase !== "gameover";
    if (st.phase === "gameover") {
      const wt = el<HTMLElement>("fbWinnerTitle");
      const ws = el<HTMLElement>("fbWinnerSub");
      const win = st.winner === "blue" ? "JOHN WINS!" : st.mode === "2p_pvp" ? "LUKE WINS!" : "AI WINS!";
      if (wt) wt.textContent = win;
      if (ws) ws.textContent = `Final Score: ${st.scoreBlue} - ${st.scoreRed}`;
      if (!this.foosballWinRecordedThisMatch && (st.winner === "blue" || st.mode === "2p_pvp")) {
        this.foosballWinRecordedThisMatch = true;
        this.sim.recordFoosballVictory();
      }
    }

    const modeBtn = el<HTMLButtonElement>("btnFbMode");
    if (modeBtn) modeBtn.textContent = st.mode === "2p_pvp" ? "Mode: 2P 1v1" : "Mode: 1P vs AI";
    const camBtn = el<HTMLButtonElement>("btnFbCam");
    if (camBtn) camBtn.textContent = `Cam: ${st.cameraMode.toUpperCase()}`;
    const p2Panel = el<HTMLElement>("fbTouchP2");
    if (p2Panel) p2Panel.hidden = st.mode !== "2p_pvp" && st.mode !== "2p_coop";
  }

  private sampleInput(dt: number): FpsInput {
    let forward = this.joyForward;
    let strafe = this.joyStrafe;
    let turnDelta = this.queuedTurn;
    const pitchDelta = this.queuedPitch;
    this.queuedTurn = 0;
    this.queuedPitch = 0;

    let p2Forward = 0;
    let p2Strafe = 0;
    let p2TurnDelta = 0;
    let p2Action = this.pulseP2Action;
    let gpAction = false;
    let gpInteract = false;
    let gpSwap = false;

    const turnRate = 2.05 * dt;
    if (this.sim.coopMode) {
      // 2P Co-op: P1 John uses WASD + Q/R + Space; P2 Luke uses Arrows + Enter/RightShift!
      if (this.keys.has("KeyW")) forward += 1;
      if (this.keys.has("KeyS")) forward -= 1;
      if (this.keys.has("KeyD")) strafe += 1;
      if (this.keys.has("KeyA")) strafe -= 1;
      if (this.keys.has("KeyQ")) turnDelta -= turnRate;
      if (this.keys.has("KeyR") && !this.keys.has("ShiftLeft") && !this.keys.has("ShiftRight")) turnDelta += turnRate;

      if (this.keys.has("ArrowUp")) p2Forward += 1;
      if (this.keys.has("ArrowDown")) p2Forward -= 1;
      if (this.keys.has("ArrowLeft")) p2TurnDelta -= turnRate;
      if (this.keys.has("ArrowRight")) p2TurnDelta += turnRate;
    } else {
      // Default 1P Mode: WASD or Arrows move, Q/R or Left/Right turn
      if (this.keys.has("KeyW") || this.keys.has("ArrowUp")) forward += 1;
      if (this.keys.has("KeyS") || this.keys.has("ArrowDown")) forward -= 1;
      if (this.keys.has("KeyD")) strafe += 1;
      if (this.keys.has("KeyA")) strafe -= 1;
      if (this.keys.has("ArrowLeft") || this.keys.has("KeyQ")) turnDelta -= turnRate;
      if (this.keys.has("ArrowRight") || this.keys.has("KeyR")) turnDelta += turnRate;
    }

    // Optional Bluetooth / USB Gamepad support (Gamepad 0 -> P1, Gamepad 1 -> P2 in 2P Co-op)
    if (typeof navigator !== "undefined" && typeof navigator.getGamepads === "function") {
      const pads = navigator.getGamepads();
      const pad0 = pads[0];
      if (pad0) {
        const dz = (v: number) => (Math.abs(v) > 0.2 ? v : 0);
        forward += -dz(pad0.axes[1] ?? 0);
        strafe += dz(pad0.axes[0] ?? 0);
        turnDelta += dz(pad0.axes[2] ?? 0) * turnRate * 1.15;
        if (pad0.buttons[0]?.pressed || pad0.buttons[7]?.pressed) gpAction = true;
        if (pad0.buttons[2]?.pressed) gpInteract = true;
        if (pad0.buttons[3]?.pressed) gpSwap = true;
      }
      const pad1 = pads[1];
      if (this.sim.coopMode && pad1) {
        const dz = (v: number) => (Math.abs(v) > 0.2 ? v : 0);
        p2Forward += -dz(pad1.axes[1] ?? 0);
        p2Strafe += dz(pad1.axes[0] ?? 0);
        p2TurnDelta += dz(pad1.axes[2] ?? 0) * turnRate * 1.15;
        if (pad1.buttons[0]?.pressed || pad1.buttons[7]?.pressed) p2Action = true;
      }
    }

    const input: FpsInput = {
      forward: Math.max(-1, Math.min(1, forward)),
      strafe: Math.max(-1, Math.min(1, strafe)),
      turnDelta,
      pitchDelta,
      action: this.pulseAction || gpAction,
      swapHero: this.pulseSwap || gpSwap,
      interact: this.pulseInteract || gpInteract,
      askSaber: this.pulseSaber,
      emote: this.pulseEmote,
      comboIndex: this.pulseCombo,
      p2Forward: Math.max(-1, Math.min(1, p2Forward)),
      p2Strafe: Math.max(-1, Math.min(1, p2Strafe)),
      p2TurnDelta,
      p2Action
    };

    this.pulseAction = false;
    this.pulseP2Action = false;
    this.pulseSwap = false;
    this.pulseInteract = false;
    this.pulseSaber = false;
    this.pulseEmote = false;
    this.pulseCombo = 0;
    return input;
  }

  private loop = (now: number): void => {
    const elapsed = Math.max(0.001, (now - this.lastTime) / 1000);
    this.renderer.recordFrame(elapsed);
    const dt = Math.min(0.05, elapsed);
    this.lastTime = now;

    const input = this.sampleInput(dt);
    const inFinale = this.sim.phase === "tree_finale";
    this.sim.step(inFinale ? elapsed : dt, input);
    if (!inFinale && this.sim.phase === "tree_finale") {
      this.speech.stop();
      this.keys.clear();
      this.albumOpen = this.mapOpen = false;
    }

    if (this.sim.saveDirty) {
      this.persistNow();
    }

    const playingTable = this.sim.foosballOpen && this.foosball;
    if (!playingTable) this.renderer.render(this.sim);
    const budget = this.renderer.quality.budget;
    this.audio.instruments.limit = budget.voices;
    this.audio.update(this.sim,this.renderer.listener,budget.sources,
      playingTable ? [] : this.renderer.movementSounds);
    for (const cue of this.sim.drainSounds()) {
      this.audio.play(cue);
      if (cue.kind.startsWith("relay_") || cue.kind === "quest_complete" || cue.kind === "discover") {
        this.music.duck(cue.kind === "relay_last" ? 2.1 : cue.theme ? 1.45 : 0.72);
      }
    }
    this.music.update(this.sim, window.speechSynthesis?.speaking);
    if (playingTable) {
      playingTable.stepAndRender(dt);
      this.syncFoosballDom();
    } else if (this.hudCanvas) {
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
    if (finaleScreen) finaleScreen.hidden = !this.sim.showingKeepsake;
    const show = el<HTMLElement>("lightShow");
    if (show) show.hidden = snap.phase !== "tree_finale" || this.sim.showingKeepsake;
    if (exploreHud) {
      exploreHud.hidden =
        snap.photoMode ||
        snap.foosballOpen ||
        snap.jukeboxOpen ||
        (snap.phase !== "explore" &&
          snap.phase !== "sleigh_flight" &&
          snap.phase !== "sleigh_tour" &&
          snap.phase !== "train_ride" &&
          snap.phase !== "boat_ride" &&
          snap.phase !== "ice_slide" &&
          snap.phase !== "parade" &&
          snap.phase !== "grinch_showdown");
    }

    const jukeboxScreen = el<HTMLElement>("jukeboxScreen");
    if (jukeboxScreen) {
      jukeboxScreen.hidden = !snap.jukeboxOpen;
      if (snap.jukeboxOpen) {
        this.renderJukeboxContent(snap);
      }
    }

    const foosballScreen = el<HTMLElement>("foosballScreen");
    if (foosballScreen) {
      foosballScreen.hidden = !snap.foosballOpen;
      if (snap.foosballOpen && !this.foosballWasOpen) {
        this.foosballWasOpen = true;
        this.foosballWinRecordedThisMatch = false;
        this.keys.clear();
        this.music.stop();
        const fb = this.ensureFoosball();
        fb.open(snap.coopMode);
        this.syncFoosballDom();
      } else if (!snap.foosballOpen && this.foosballWasOpen) {
        this.foosballWasOpen = false;
        this.foosball?.close();
        if (!this.audio.muted) {
          this.music.enabled = true;
          this.music.start();
        }
      }
    }

    const photoOverlay = el<HTMLElement>("photoOverlay");
    if (photoOverlay) {
      photoOverlay.hidden = !snap.photoMode;
      const pose = el<HTMLButtonElement>("btnPose");
      if (pose && snap.photoMode) {
        pose.hidden = !canPose(this.sim);
        pose.disabled = this.sim.emoteTimer>0;
        const label = "Pose: " + this.renderer.poses.label;
        if (pose.textContent!==label) pose.textContent = label;
      }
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
        we_wish: "Song: Merry Xmas",
        sonic_dash: "Song: Sonic Dash",
        voxel_snow: "Song: Pixel Snow",
        sakura_bells: "Song: Sakura",
        silent_night: "Song: Silent Night"
      };
      const shortTitle = songShort[this.music.currentSong.id] ?? "Song: Christmas";
      if (songBtn.textContent !== shortTitle) songBtn.textContent = shortTitle;
    }

    const albumEl = el<HTMLElement>("albumScreen");
    if (albumEl) {
      albumEl.hidden = !this.albumOpen;
      if (this.albumOpen) {
        this.renderAlbumContent();
      }
    }

    const mapEl = el<HTMLElement>("mapScreen");
    if (mapEl) {
      mapEl.hidden = !this.mapOpen;
      if (this.mapOpen) {
        this.renderMapContent();
      }
    }

    const mapBtn = el<HTMLButtonElement>("btnMap");
    if (mapBtn) {
      const mLabel = `Map (${snap.villageZonesVisited}/${snap.villageZonesTotal})`;
      if (mapBtn.textContent !== mLabel) mapBtn.textContent = mLabel;
    }

    const partyBtn = el<HTMLButtonElement>("btnParty");
    if (partyBtn) {
      partyBtn.hidden = !(snap.worldTourCompleted || snap.finaleUnlocked);
    }

    // Pass-and-Play brother turn prompt banner
    const turnBanner = el<HTMLButtonElement>("btnTurnSwap");
    if (turnBanner) {
      turnBanner.hidden = snap.turnPrompt === null;
      if (snap.turnPrompt && turnBanner.textContent !== snap.turnPrompt) {
        turnBanner.textContent = snap.turnPrompt;
      }
    }

    const quality = el<HTMLButtonElement>("btnQuality");
    const motion = el<HTMLButtonElement>("btnMotion");
    if (quality) {
      const q = this.renderer.quality;
      const label = "Quality: " + (q.preference === "auto" ? "Auto / " : "") + q.level;
      if (quality.textContent !== label) quality.textContent = label;
    }
    const motionLabel = this.renderer.reducedMotion ? "Motion: Gentle" : "Motion: Full";
    if (motion && motion.textContent !== motionLabel) motion.textContent = motionLabel;
    const camBtn = el<HTMLButtonElement>("btnCam");
    if (camBtn) {
      const camLabel = CAMERA_PRESETS[this.renderer.cameraPreset].label;
      if (camBtn.textContent !== camLabel) camBtn.textContent = camLabel;
    }

    const coopBtn = el<HTMLButtonElement>("btnCoop");
    if (coopBtn) {
      const label = snap.coopMode ? "Mode: 2P Co-op" : "Mode: 1P";
      if (coopBtn.textContent !== label) coopBtn.textContent = label;
    }

    const hatBtn = el<HTMLButtonElement>("btnHat");
    if (hatBtn) {
      const label = HERO_HATS[snap.heroHat].label;
      if (hatBtn.textContent !== label) hatBtn.textContent = label;
    }

    const trailBtn = el<HTMLButtonElement>("btnTrail");
    if (trailBtn) {
      const label = HERO_TRAILS[snap.heroTrail].label;
      if (trailBtn.textContent !== label) trailBtn.textContent = label;
    }

    const rideSaberBtn = el<HTMLButtonElement>("btnRideSaber");
    if (rideSaberBtn) {
      const label = snap.saberTandemRide
        ? "Hop Off Tandem (Shift+R)"
        : snap.saberRideActive
          ? "Hop Off Saber (R)"
          : snap.coopMode ? "Ride Saber (Shift+R)" : "Ride Saber (R)";
      if (rideSaberBtn.textContent !== label) rideSaberBtn.textContent = label;
    }

    const sniffBtn = el<HTMLButtonElement>("btnSniffHunt");
    if (sniffBtn) {
      const label = snap.saberHuntActive
        ? `Sniff: ${snap.saberHuntCookiesFound}/${snap.saberHuntCookiesTotal} (${Math.ceil(snap.saberHuntTimer)}s)`
        : "Sniff Hunt (X)";
      if (sniffBtn.textContent !== label) sniffBtn.textContent = label;
    }

    const saberGearBtn = el<HTMLButtonElement>("btnSaberGear");
    if (saberGearBtn) {
      const label = SABER_COSTUMES[snap.saberCostume].label;
      if (saberGearBtn.textContent !== label) saberGearBtn.textContent = label;
    }

    const skyBtn = el<HTMLButtonElement>("btnSky");
    if (skyBtn) {
      const label = SKY_THEMES[this.renderer.skyTheme].label;
      if (skyBtn.textContent !== label) skyBtn.textContent = label;
    }

    const tourBtn = el<HTMLButtonElement>("btnTour");
    if (tourBtn) {
      const label = snap.phase === "sleigh_tour" ? "Land Sleigh" : "Sleigh Tour";
      if (tourBtn.textContent !== label) tourBtn.textContent = label;
    }

    const paradeBtn = el<HTMLButtonElement>("btnParade");
    if (paradeBtn) {
      const label = snap.phase === "parade" ? "Exit Parade (O)" : "Parade (O)";
      if (paradeBtn.textContent !== label) paradeBtn.textContent = label;
    }

    const voiceBtn = el<HTMLButtonElement>("btnVoice");
    if (voiceBtn) voiceBtn.textContent = this.speech.enabled ? "Voice: ON" : "Voice: OFF";

    const cheerBtn = el<HTMLButtonElement>("btnCheer");
    if (cheerBtn) {
      cheerBtn.textContent = this.speech.bilingualCheer ? "Cheer: EN+CN" : "Cheer: EN";
    }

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
      const label = snap.coopMode
        ? (this.sim.assistLuke ? "2P: John digs + Luke throws" : "2P: John (WASD+Space) + Luke (Arrows+Enter)")
        : snap.activeHero === "john"
          ? "JOHN - Star Scout"
          : "LUKE - Buddy Captain";
      if (heroBadge.textContent !== label) heroBadge.textContent = label;
      heroBadge.dataset.hero = snap.activeHero;
    }

    const luke = el<HTMLButtonElement>("btnLuke");
    if (luke) luke.hidden = !snap.coopMode || (snap.phase !== "explore" && snap.phase !== "grinch_showdown");
    const swapBtn = el<HTMLButtonElement>("btnSwap");
    if (swapBtn) {
      swapBtn.hidden =
        snap.coopMode ||
        snap.phase === "sleigh_tour" ||
        snap.phase === "train_ride" ||
        snap.phase === "boat_ride" ||
        snap.phase === "ice_slide";
    }

    const actionBtn = el<HTMLButtonElement>("btnAction");
    if (actionBtn) {
      const text =
        snap.phase === "sleigh_tour"
          ? "Drop Gift! (Space)"
          : snap.activeHero === "john"
            ? snap.diamondShovel
              ? "Diamond Shovel!"
              : "Dig & Toss Snow"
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
        ` | Tour ${snap.villageZonesVisited}/${snap.villageZonesTotal}` +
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
      if (snap.phase === "sleigh_tour") {
        interactBtn.hidden = false;
        interactBtn.textContent = "Land Sleigh (E)";
      } else if (snap.phase === "train_ride") {
        interactBtn.hidden = false;
        interactBtn.textContent = "Hop Off Train (E)";
      } else if (snap.phase === "boat_ride") {
        interactBtn.hidden = false;
        interactBtn.textContent = "Dock Sailboat (E)";
      } else if (snap.phase === "parade") {
        interactBtn.hidden = false;
        interactBtn.textContent = "Exit Parade (E)";
      } else {
        interactBtn.hidden = snap.interactPrompt === null;
        if (snap.interactPrompt) interactBtn.textContent = snap.interactPrompt;
      }
    }

    const dlgWrap = el<HTMLElement>("dialogueCard");
    if (dlgWrap) {
      const showDlg =
        Boolean(snap.dialogue) &&
        (snap.phase === "explore" ||
          snap.phase === "sleigh_flight" ||
          snap.phase === "sleigh_tour" ||
          snap.phase === "train_ride" ||
          snap.phase === "boat_ride" ||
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

  private renderAlbumContent(): void {
    const snap = this.sim.getSnapshot();
    const summaryEl = el<HTMLElement>("albumSummary");
    if (summaryEl) {
      const lapStr =
        snap.seattleBestLapTime !== null ? `${snap.seattleBestLapTime.toFixed(1)}s` : "Not raced yet";
      summaryEl.textContent =
        `Ornaments: ${snap.ornamentsCollected.length}/4 | World Tour: ${snap.villageZonesVisited}/${snap.villageZonesTotal} | Secret Letters: ${snap.secretLettersFound}/${snap.secretLettersTotal}` +
        ` | Snowflakes: ${snap.snowflakesCollected}/${snap.snowflakesTotal}` +
        ` | Snowmen: ${snap.snowmenBuilt}/${snap.snowmenTotal}` +
        ` | Gifts: ${snap.giftsOpened}/${snap.giftsTotal}` +
        ` | Gingerbread: ${snap.gingerbreadFound}/${snap.gingerbreadTotal}` +
        ` | Ice Slides: ${snap.slidesRidden}` +
        ` | Soccer Goals: ${snap.soccerGoalsScored}` +
        ` | Sleigh Gifts Best: ${snap.sleighBestGifts}` +
        ` | Toys Wrapped: ${snap.toysWrapped}` +
        ` | Saber Fetches: ${snap.saberFetchesCompleted}` +
        ` | Saber Treats: ${snap.saberTreatsFed}` +
        ` | Saber Tricks: ${snap.saberTricksPerformed}` +
        ` | Sniff Hunt Wins: ${snap.saberHuntsWon}` +
        ` | Bell Rhythm Best: ${snap.rhythmBestScore}` +
        ` | Parades Watched: ${snap.paradesWatched}` +
        ` | Puppy Belly Rubs: ${snap.puppyWiggles}` +
        ` | Bread Baked: ${snap.johnHouseBreadBaked}` +
        ` | Roof Snowballs: ${snap.johnHouseSnowballsThrown}` +
        ` | Penguin Fish: ${snap.penguinFishFed}` +
        ` | Belly Slides: ${snap.penguinSlides}` +
        ` | Fort Blocks: ${snap.fortBlocksBuilt}` +
        ` | Sky Lanterns: ${snap.lanternsReleased}` +
        ` | Range Bullseyes: ${snap.rangeHits}` +
        ` | Springs: ${snap.springBounces}` +
        ` | MC Trophy: ${snap.mcTrophyUnlocked ? "UNLOCKED" : "Locked"}` +
        ` | Seattle Best Lap: ${lapStr}` +
        ` | Diamond Shovel: ${snap.diamondShovel ? "YES" : "No"}` +
        ` | Golden Crown: ${snap.goldenCrownUnlocked ? "YES" : "No"}`;
    }

    const lettersEl = el<HTMLElement>("albumLetters");
    if (lettersEl) {
      const items = this.sim.secretLetters
        .map((l) =>
          l.found
            ? `<div class="letter-item found"><b>${l.title}:</b> ${l.message}</div>`
            : `<div class="letter-item locked"><b>${l.title}:</b> Hidden in snowy village - dig with John's Snow Shovel!</div>`
        )
        .join("");
      if (lettersEl.innerHTML !== items) lettersEl.innerHTML = items;
    }

    const stickersEl = el<HTMLElement>("albumStickers");
    if (stickersEl) {
      const allStickers = collectAlbumStickers(snap);
      const html = allStickers
        .map(
          ({ name, unlocked }) =>
            `<span class="sticker-chip ${unlocked ? "unlocked" : "locked"}">${unlocked ? "[*] " : "[ ] "}${name}</span>`
        )
        .join("");
      if (stickersEl.innerHTML !== html) stickersEl.innerHTML = html;
    }
  }

  private renderJukeboxContent(snap: ReturnType<ChristmasFpsSimulation["getSnapshot"]>): void {
    const auto = el<HTMLButtonElement>("btnAutoMusic");
    if (auto) {
      if (auto.disabled !== this.music.automatic) auto.disabled = this.music.automatic;
      const text = auto.disabled ? "Following village music" : "Follow village music";
      if (auto.textContent !== text) auto.textContent = text;
    }
    const grid = el<HTMLElement>("jukeboxSongGrid");
    const activeId = this.music.currentSong.id;
    if (grid && activeId !== this.lastJukeboxSongId) {
      this.lastJukeboxSongId = activeId;
      grid.innerHTML = CHRISTMAS_SONGS.map(
        (song) =>
          `<button class="song-chip ${song.id === activeId ? "active" : ""}" data-song="${song.id}" type="button">${song.title}</button>`
      ).join("");
      grid.querySelectorAll<HTMLButtonElement>(".song-chip").forEach((btn) => {
        btn.addEventListener("click", () => {
          const songId = btn.dataset.song as (typeof CHRISTMAS_SONGS)[number]["id"] | undefined;
          if (!songId) return;
          this.unlockAudioAndMusic();
          this.audio.muted = false;
          this.audio.syncMute();
          this.music.enabled = true;
          this.music.selectSong(songId);
          this.lastJukeboxSongId = "";
          this.syncDom();
        });
      });
    }

    const statusEl = el<HTMLElement>("rhythmStatus");
    if (statusEl) {
      const txt = snap.rhythmActive
        ? `Beat ${snap.rhythmBeatIndex + 1}/${snap.rhythmTotalBeats} | Score: ${snap.rhythmScore} | ${snap.rhythmFeedback ?? "Ring in the Gold Zone!"}`
        : snap.rhythmFeedback ??
          `Tap Start Beat & hit RING BELL in the center! (Best Score: ${snap.rhythmBestScore}/16)`;
      if (statusEl.textContent !== txt) statusEl.textContent = txt;
    }

    const cursorEl = el<HTMLElement>("rhythmCursor");
    if (cursorEl) {
      const pct = snap.rhythmActive ? Math.max(4, Math.min(96, snap.rhythmCursor * 100)) : 50;
      cursorEl.style.left = `${pct.toFixed(1)}%`;
    }
  }

  private renderMapContent(): void {
    const snap = this.sim.getSnapshot();
    const tourLabel = el<HTMLElement>("mapTourLabel");
    const tourFill = el<HTMLElement>("mapTourFill");
    if (tourLabel) {
      tourLabel.textContent = snap.worldTourCompleted
        ? `WORLD TOUR CHAMPION! All ${snap.villageZonesTotal}/${snap.villageZonesTotal} Landmarks Visited!`
        : `World Tour Progress: ${snap.villageZonesVisited} / ${snap.villageZonesTotal} Landmarks Visited`;
    }
    if (tourFill) {
      const pct = Math.round((snap.villageZonesVisited / Math.max(1, snap.villageZonesTotal)) * 100);
      tourFill.style.width = `${pct}%`;
    }

    const songShort: Record<string, string> = {
      rudolph: "Song: Rudolph",
      hippo_song: "Song: Hippo",
      jingle_bells: "Song: Jingle Bells",
      frosty: "Song: Frosty",
      santa_claus: "Song: Santa Claus",
      we_wish: "Song: Merry Xmas",
      sonic_dash: "Song: Sonic Dash",
      voxel_snow: "Song: Pixel Snow",
      sakura_bells: "Song: Sakura",
      silent_night: "Song: Silent Night"
    };
    const mSong = el<HTMLButtonElement>("btnMapSong");
    if (mSong) mSong.textContent = songShort[this.music.currentSong.id] ?? "Song: Christmas";
    const mCheer = el<HTMLButtonElement>("btnMapCheer");
    if (mCheer) mCheer.textContent = this.speech.bilingualCheer ? "Cheer: EN+CN" : "Cheer: EN";
    const mVoice = el<HTMLButtonElement>("btnMapVoice");
    if (mVoice) mVoice.textContent = this.speech.enabled ? "Voice: ON" : "Voice: OFF";
    const mMute = el<HTMLButtonElement>("btnMapMute");
    if (mMute) mMute.textContent = this.audio.muted ? "Sound: OFF" : "Sound: ON";

    const grid = el<HTMLElement>("mapZoneGrid");
    if (!grid) return;
    const renderKey = `${snap.discoveredZones.join(",")}|${snap.skatedOnRink}`;
    if (renderKey === this.lastMapRenderKey && grid.childElementCount > 0) return;
    this.lastMapRenderKey = renderKey;
    grid.innerHTML = "";

    for (const zId of EXPLORABLE_VILLAGE_ZONES) {
      const spec = LANDMARK_BY_ID[zId];
      const visited = snap.discoveredZones.includes(zId);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `map-zone-btn${visited ? " visited" : ""}`;
      btn.innerHTML =
        `<span class="map-zone-badge">${visited ? "[Visited]" : "[New!]"}</span>` +
        `<span class="map-zone-title">${spec.name}</span>` +
        `<span class="map-zone-sub">${spec.subtitle}</span>`;
      btn.addEventListener("click", () => {
        this.unlockAudioAndMusic();
        this.sim.visitZone(zId);
        this.mapOpen = false;
        this.persistNow();
        this.syncDom();
      });
      grid.appendChild(btn);
    }

    // Bonus card: Starlight Ice Skating Rink!
    const rinkBtn = document.createElement("button");
    rinkBtn.type = "button";
    rinkBtn.className = `map-zone-btn${snap.skatedOnRink ? " visited" : ""}`;
    rinkBtn.innerHTML =
      `<span class="map-zone-badge">${snap.skatedOnRink ? "[Skated!]" : "[Bonus]"}</span>` +
      `<span class="map-zone-title">Starlight Ice Rink</span>` +
      `<span class="map-zone-sub">Glide & Twirl on Glowing Ice</span>`;
    rinkBtn.addEventListener("click", () => {
      this.unlockAudioAndMusic();
      this.sim.visitIceRink();
      this.mapOpen = false;
      this.syncDom();
    });
    grid.appendChild(rinkBtn);
  }
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  window.addEventListener("DOMContentLoaded", () => {
    (window as unknown as { christmasFpsApp?: ChristmasFpsApp }).christmasFpsApp =
      new ChristmasFpsApp();
  });
}
