import { sharedAssetStore } from "../../thankful_jesus/ts/assets";
import { JourneyAudio } from "../../thankful_jesus/ts/audio";
import {
  HARP_FULL_SPECS,
  HARP_STRING_SPECS,
  LEAF_COLOR_ORDER,
  MAX_CUSTOM_NOTE_LEN,
  MAX_PRAYERS
} from "../../thankful_jesus/ts/constants";
import { EMPTY_INPUT, applyAction, createInitialState, drainSounds, stepGame } from "../../thankful_jesus/ts/game";
import { getChurchPrompt } from "../../thankful_jesus/ts/gratitude";
import {
  DAILY_LIFE_SCENARIOS,
  KINDNESS_IDEAS,
  STAGE_TEXT,
  STICKER_PRESETS,
  formatLocalized,
  getEasterLine
} from "../../thankful_jesus/ts/i18n";
import { syncSceneMusic } from "../../thankful_jesus/ts/music";
import { NarrationController } from "../../thankful_jesus/ts/narration";
import { exportPostcard, renderPostcardCanvas } from "../../thankful_jesus/ts/postcard";
import { HYMN_SCORES, getHymnScore } from "../../thankful_jesus/ts/songs";
import { JourneySpeech, buildPrayerTreeSegments } from "../../thankful_jesus/ts/speech";
import type {
  FrameInput,
  GameAction,
  GameState,
  LangMode,
  LeafColor,
  LocalizedText,
  StickerId
} from "../../thankful_jesus/ts/types";
import { QUIZ_QUESTIONS, VERSE_ORDER, getVerseById, getVerseTiles } from "../../thankful_jesus/ts/verses";
import { configure3DAssetPaths } from "./assets3d";
import { ThankfulScene3D, type InteractiveHit } from "./scene3d";
import {
  STORAGE_KEY_3D,
  loadSavedProgress3D,
  resetProgress3D,
  saveProgress3D,
  seedGardenLeavesFromDecorations
} from "./storage3d";

export {
  STORAGE_KEY_3D,
  ThankfulScene3D,
  applyAction,
  configure3DAssetPaths,
  createInitialState,
  loadSavedProgress3D,
  resetProgress3D,
  saveProgress3D,
  seedGardenLeavesFromDecorations,
  stepGame
};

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

const GOSPEL_SLIDES: { title: LocalizedText; body: LocalizedText }[] = [
  {
    title: { en: "Jesus Loves You Deeply", zh: "耶稣深深爱你" },
    body: {
      en: "Jesus gave His life on the cross to show how much God loves you and forgives us.",
      zh: "耶稣在十字架上舍己，显明神有多么爱你、赦免我们。"
    }
  },
  {
    title: { en: "The Empty Tomb!", zh: "空坟墓的喜讯！" },
    body: {
      en: "Three days later, the stone rolled away — Jesus is alive forever!",
      zh: "第三天，石头滚开了——耶稣复活了，永远活着！"
    }
  },
  {
    title: { en: "Always With You", zh: "永远与你同在" },
    body: {
      en: "Jesus walks with us every day. Let us bring Him a thankful heart!",
      zh: "耶稣天天与我们同行。让我们把一颗感恩的心献给祂！"
    }
  }
];

export class ThankfulJesus3DApp {
  readonly state: GameState;
  readonly scene3d: ThankfulScene3D;
  readonly audio = new JourneyAudio();
  readonly speech = new JourneySpeech();
  readonly narration: NarrationController;
  readonly migratedFrom2D: boolean;

  private keys = new Set<string>();
  private pointerXNorm: number | null = null;
  private pendingHarpString: number | null = null;
  private pendingLanePick: 0 | 1 | 2 | null = null;
  private dragPointer: number | null = null;
  private dragLastX = 0;
  private dragMoved = false;
  private lastUiSig = "";
  private lastTime = 0;

  // Prayer card composer selections
  private chosenSticker: StickerId = "jesus_love";
  private chosenLeafColor: LeafColor = "gold";

  constructor(headless = false) {
    configure3DAssetPaths();
    const { progress, migratedFrom2D } = loadSavedProgress3D();
    this.migratedFrom2D = migratedFrom2D;

    const prefersReduced = typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;

    this.state = createInitialState({
      savedProgress: progress,
      reducedMotion: progress.preferences.reducedMotion || prefersReduced
    });
    seedGardenLeavesFromDecorations(this.state);
    this.narration = new NarrationController(this.speech, this.audio);
    this.audio.setMuted(this.state.muted);
    this.narration.setMuted(this.state.muted);

    this.scene3d = new ThankfulScene3D(el<HTMLCanvasElement>("stage-canvas"), headless);

    // Load shared watercolor character/dove/background images from ../thankful_jesus/assets/
    if (!headless && typeof Image !== "undefined") {
      sharedAssetStore.onProgress(() => this.scene3d.refreshSprites());
      void sharedAssetStore.preloadGroup("opening");
      void sharedAssetStore.preloadGroup("menu");
      void sharedAssetStore.preloadGroup("stage1");
    }

    this.bindTopbar();
    this.bindCanvasInteraction();
    this.bindKeyboard();

    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(() => this.scene3d.resize()).observe(el("stage-card"));
    } else {
      window.addEventListener("resize", () => this.scene3d.resize());
    }

    document.addEventListener("visibilitychange", () => {
      this.audio.setHiddenPaused(document.hidden);
    });

    this.syncUi(true);
    requestAnimationFrame(t => this.frame(t));
  }

  private t(loc: LocalizedText): string {
    return formatLocalized(loc, this.state.langMode);
  }

  dispatch(action: GameAction): void {
    this.audio.unlock();
    const prevPhase = this.state.phase;
    applyAction(this.state, action);
    if (action.type === "START_JOURNEY") {
      seedGardenLeavesFromDecorations(this.state);
    }
    if (action.type === "ADD_PRAYER") {
      this.scene3d.spawnCelebrationSparks(0, 3.2, 0, 0xf6c453, 18);
    }
    if (action.type === "CONFIRM_PROGRESS_RESET") {
      resetProgress3D();
    }
    this.audio.setMuted(this.state.muted);
    this.narration.setMuted(this.state.muted);
    if (prevPhase !== this.state.phase) {
      this.narration.stop();
    }
    saveProgress3D(this.state);
    this.syncUi(true);
  }

  private bindTopbar(): void {
    const langButtons = Array.from(document.querySelectorAll<HTMLButtonElement>(".lang-btn"));
    for (const btn of langButtons) {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.lang as LangMode;
        if (mode) this.dispatch({ type: "SET_LANG_MODE", langMode: mode });
      });
    }
    el("mute-btn").addEventListener("click", () => this.dispatch({ type: "TOGGLE_MUTE" }));
    el("home-btn").addEventListener("click", () => this.dispatch({ type: "RETURN_TO_MENU" }));
    el("listen-btn").addEventListener("click", () => this.speakCurrentScene());
  }

  private speakCurrentScene(): void {
    this.audio.unlock();
    const st = this.state;
    if (st.phase === "prayer_card" || st.phase === "journey_finale") {
      if (st.prayers.length > 0) {
        const segs = buildPrayerTreeSegments(st.prayers, st.langMode);
        this.narration.speakSequence("prayer_tree", segs);
        return;
      }
    }
    const summary = this.currentNarrationText();
    if (summary) {
      this.narration.speakCue({ id: st.phase, speaker: "narrator", text: summary }, st.langMode);
    }
  }

  private currentNarrationText(): LocalizedText | null {
    const st = this.state;
    if (st.phase === "title") {
      return {
        en: "Welcome to Thankful Journey with Jesus in 3D! Pick a mode and begin.",
        zh: "欢迎来到3D与耶稣感恩之旅！选择模式，一起出发吧。"
      };
    }
    if (st.phase === "gospel_spread" && st.gospelSpread) {
      return GOSPEL_SLIDES[st.gospelSpread.slideIndex].body;
    }
    if (st.phase === "stage_play" && st.stageState) {
      if (st.stageState.kind === "loaves_and_fish") {
        return {
          en: "Collect the five loaves and two fish, thank Jesus, and share them with everyone!",
          zh: "收集五个饼和两条鱼，向耶稣献上感恩，再分享给大家吧！"
        };
      }
      if (st.stageState.kind === "run_back_to_jesus") {
        return {
          en: "Collect golden sparkles on the road, then turn around and run back to thank Jesus!",
          zh: "在路上收集金色光点，然后转身跑回耶稣身边向祂道谢！"
        };
      }
      if (st.stageState.kind === "david_harp") {
        return {
          en: "Pluck the glowing golden harp strings to sing praises to God!",
          zh: "拨动发光的金色竖琴弦，向神唱出赞美之歌！"
        };
      }
      if (st.stageState.kind === "verse_builder") {
        const vId = st.stageState.verseQueue[st.stageState.verseCursor] ?? "john_6_11";
        return getVerseById(vId).text;
      }
    }
    return null;
  }

  private handleInteractiveHit(hit: InteractiveHit): void {
    switch (hit.kind) {
      case "open_bible":
        if (this.state.phase === "opening" && this.state.opening.step === "waiting_gesture") {
          this.dispatch({ type: "OPEN_BIBLE" });
        }
        break;
      case "jesus":
        this.dispatch({ type: "POKE_JESUS" });
        this.scene3d.spawnCelebrationSparks(-1.5, 2.5, 0, 0xffe48f, 12);
        break;
      case "friend":
        this.dispatch({ type: "POKE_FRIEND" });
        this.scene3d.spawnCelebrationSparks(1.5, 1.8, 0.8, 0x91ad67, 10);
        break;
      case "tree":
        this.dispatch({ type: "POKE_TREE" });
        this.scene3d.spawnCelebrationSparks(0, 3.2, 0, 0xf6c453, 14);
        break;
      case "food":
        if (hit.id) {
          this.dispatch({ type: "COLLECT_FOOD_ITEM", itemId: hit.id });
          this.scene3d.spawnCelebrationSparks(0, 1.2, 1.4, 0xf6c453, 10);
        }
        break;
      case "offer_basket":
        if (this.state.stageState?.kind === "loaves_and_fish" && this.state.stageState.subPhase === "offer_basket") {
          this.dispatch({ type: "OFFER_BASKET" });
        }
        break;
      case "family":
        if (hit.id) {
          this.dispatch({ type: "DELIVER_TO_FAMILY", familyId: hit.id });
          this.scene3d.spawnCelebrationSparks(0, 1.5, 2.2, 0xf6c453, 12);
        }
        break;
      case "leftover":
        if (hit.id) {
          this.dispatch({ type: "COLLECT_LEFTOVER", groupId: hit.id });
          this.scene3d.spawnCelebrationSparks(0, 1.2, 1.4, 0xf6c453, 14);
        }
        break;
      case "footprint":
        this.dispatch({ type: "RUNBACK_STEP_FOOTPRINT" });
        this.scene3d.spawnCelebrationSparks(0, 1.1, 8, 0xffe47a, 10);
        break;
      case "harp_string":
        if (typeof hit.index === "number") {
          if (this.state.phase === "music_room") {
            this.dispatch({ type: "PLUCK_MUSIC_ROOM_STRING", stringIndex: hit.index });
          } else {
            this.pendingHarpString = hit.index;
          }
          this.scene3d.spawnCelebrationSparks((hit.index - 3) * 0.7, 2.2, 0.2, 0xffe48f, 8);
        }
        break;
    }
  }

  private bindCanvasInteraction(): void {
    const canvas = el<HTMLCanvasElement>("stage-canvas");

    canvas.addEventListener("pointerdown", event => {
      this.audio.unlock();
      this.dragPointer = event.pointerId;
      this.dragLastX = event.clientX;
      this.dragMoved = false;
      canvas.setPointerCapture?.(event.pointerId);

      // Direct horizontal basket glide in Adventurer Stage 1
      if (this.state.stageState?.kind === "loaves_and_fish" && this.state.stageState.subPhase === "share_food" && this.state.ageMode === "adventurer") {
        const rect = canvas.getBoundingClientRect();
        this.pointerXNorm = Math.max(0, Math.min(1, (event.clientX - rect.left) / Math.max(1, rect.width)));
      }
    });

    canvas.addEventListener("pointermove", event => {
      if (event.pointerId !== this.dragPointer) return;
      const dx = event.clientX - this.dragLastX;
      this.dragLastX = event.clientX;
      if (Math.abs(dx) > 3) this.dragMoved = true;

      // Drag 360 degrees around the Gratitude Olive Tree!
      if (this.state.phase === "prayer_card" || this.state.phase === "journey_finale") {
        this.scene3d.orbitTreeBy(-dx * 0.011);
      } else if (this.state.stageState?.kind === "loaves_and_fish" && this.state.stageState.subPhase === "share_food" && this.state.ageMode === "adventurer") {
        const rect = canvas.getBoundingClientRect();
        this.pointerXNorm = Math.max(0, Math.min(1, (event.clientX - rect.left) / Math.max(1, rect.width)));
      }
    });

    const endPointer = (event: PointerEvent): void => {
      if (event.pointerId !== this.dragPointer) return;
      this.dragPointer = null;
      this.pointerXNorm = null;

      // Treat quick tap / click as 3D Raycast pick!
      if (!this.dragMoved) {
        const rect = canvas.getBoundingClientRect();
        const ndcX = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
        const ndcY = -(((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
        const hit = this.scene3d.pickInteractive(ndcX, ndcY);
        if (hit) {
          this.handleInteractiveHit(hit);
          return;
        }
        // Fallback: tap lane left/center/right in Stage 2 road
        if (this.state.stageState?.kind === "run_back_to_jesus" && this.state.stageState.subPhase === "road") {
          const frac = (event.clientX - rect.left) / Math.max(1, rect.width);
          this.pendingLanePick = frac < 0.34 ? 0 : frac > 0.66 ? 2 : 1;
        } else if (this.state.phase === "opening" && this.state.opening.step === "waiting_gesture") {
          this.dispatch({ type: "OPEN_BIBLE" });
        }
      }
    };
    canvas.addEventListener("pointerup", endPointer);
    canvas.addEventListener("pointercancel", () => {
      this.dragPointer = null;
      this.pointerXNorm = null;
    });
  }

  private bindKeyboard(): void {
    window.addEventListener("keydown", event => {
      if (document.activeElement && (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA")) {
        return;
      }
      this.keys.add(event.code);

      // Harp string hotkeys 1..8
      if (/^Digit[1-8]$/.test(event.code)) {
        const idx = Number(event.code.slice(5)) - 1;
        if (this.state.phase === "music_room") {
          this.dispatch({ type: "PLUCK_MUSIC_ROOM_STRING", stringIndex: idx });
        } else if (this.state.stageState?.kind === "david_harp" && this.state.stageState.subPhase === "play_song") {
          this.pendingHarpString = idx;
        }
      }

      // Stage 2 quick lane switch
      if (this.state.stageState?.kind === "run_back_to_jesus" && this.state.stageState.subPhase === "road") {
        if (event.code === "ArrowLeft" || event.code === "KeyA") {
          this.pendingLanePick = Math.max(0, this.state.stageState.lane - 1) as 0 | 1 | 2;
          event.preventDefault();
        } else if (event.code === "ArrowRight" || event.code === "KeyD") {
          this.pendingLanePick = Math.min(2, this.state.stageState.lane + 1) as 0 | 1 | 2;
          event.preventDefault();
        }
      }
    });
    window.addEventListener("keyup", event => this.keys.delete(event.code));
  }

  private buildFrameInput(): FrameInput {
    let moveDir = 0;
    if (this.keys.has("ArrowLeft") || this.keys.has("KeyA")) moveDir -= 1;
    if (this.keys.has("ArrowRight") || this.keys.has("KeyD")) moveDir += 1;

    const input: FrameInput = {
      ...EMPTY_INPUT,
      moveDir,
      pointerXNorm: this.pointerXNorm,
      lanePick: this.pendingLanePick,
      harpString: this.pendingHarpString
    };
    this.pendingLanePick = null;
    this.pendingHarpString = null;
    return input;
  }

  private frame(timeMs: number): void {
    const dt = this.lastTime ? Math.min(0.05, (timeMs - this.lastTime) / 1000) : 0;
    this.lastTime = timeMs;

    const prevPhase = this.state.phase;
    stepGame(this.state, dt, this.buildFrameInput());

    const sounds = drainSounds(this.state);
    for (const s of sounds) {
      this.audio.play(s);
    }
    syncSceneMusic(this.audio, this.state, typeof document === "undefined" ? true : !document.hidden);

    if (prevPhase !== this.state.phase) {
      saveProgress3D(this.state);
    }

    this.scene3d.render(this.state, dt);
    this.syncUi(false);

    requestAnimationFrame(next => this.frame(next));
  }

  private uiSignature(): string {
    const st = this.state;
    const ss = st.stageState;
    const sub = ss
      ? ss.kind === "loaves_and_fish"
        ? `${ss.kind}:${ss.subPhase}:${ss.loavesCollected}:${ss.fishCollected}:${ss.deliveriesCount}:${ss.sharedCount}:${ss.leftoverBaskets}`
        : ss.kind === "run_back_to_jesus"
          ? `${ss.kind}:${ss.subPhase}:${ss.sparklesCollected}:${ss.footprintsStepped}:${ss.lane}`
          : ss.kind === "david_harp"
            ? `${ss.kind}:${ss.subPhase}:${ss.notesPlayed}:${ss.songId}`
            : `${ss.kind}:${ss.subPhase}:${ss.verseCursor}:${ss.revealedCueCount}:${ss.placedTileIds.length}:${ss.quizCursor}:${ss.quizFeedback}`
      : "none";
    return [
      st.phase,
      st.langMode,
      st.ageMode,
      st.playMode,
      st.playerCount,
      st.activePlayerIndex,
      st.muted,
      st.opening.step,
      st.gospelSpread?.slideIndex ?? -1,
      st.prayers.length,
      st.promptIndex,
      st.musicRoom.songId,
      st.musicRoom.mode,
      st.musicRoom.playing,
      st.thankfulBible.tab,
      st.thankfulBible.confirmReset,
      st.easterSource,
      st.easterTimer > 0 ? 1 : 0,
      this.chosenSticker,
      this.chosenLeafColor,
      sub
    ].join("|");
  }

  private syncUi(force: boolean): void {
    // Update topbar states
    for (const btn of Array.from(document.querySelectorAll<HTMLButtonElement>(".lang-btn"))) {
      btn.classList.toggle("active", btn.dataset.lang === this.state.langMode);
    }
    el("mute-btn").textContent = this.state.muted ? "🔇" : "🔊";
    el("home-btn").hidden = this.state.phase === "opening" || this.state.phase === "title";

    // HUD progress meter & floating Easter bubble
    const hudLabel = el("hud-stage");
    const hudMeter = el("hud-meter");
    const st = this.state;
    const ss = st.stageState;
    if (st.phase === "opening") {
      hudLabel.textContent = this.t({ en: "3D Storybook Opening", zh: "3D 立体书开场" });
      hudMeter.textContent = "";
    } else if (st.phase === "title") {
      hudLabel.textContent = this.t({ en: "Sea of Galilee 3D", zh: "3D 加利利海" });
      hudMeter.textContent = `★ ${st.unlockedVerses.length || st.savedVerses.length}/5`;
    } else if (st.phase === "prayer_card" || st.phase === "journey_finale") {
      hudLabel.textContent = this.t({ en: "3D Gratitude Tree · Drag to Spin 360°", zh: "3D 感恩橄榄树 · 拖动旋转360°" });
      hudMeter.textContent = `🍃 ${st.prayers.length}/${MAX_PRAYERS}`;
    } else if (ss?.kind === "loaves_and_fish") {
      hudLabel.textContent = this.t(STAGE_TEXT.loaves_and_fish.title);
      hudMeter.textContent = ss.subPhase === "collect_food"
        ? `🍞 ${ss.loavesCollected}/5 · 🐟 ${ss.fishCollected}/2`
        : ss.subPhase === "share_food"
          ? `💛 ${st.ageMode === "explorer" ? ss.deliveriesCount : ss.sharedCount}/${ss.targetCount}`
          : `🧺 ${ss.leftoverBaskets}/12`;
    } else if (ss?.kind === "run_back_to_jesus") {
      hudLabel.textContent = this.t(STAGE_TEXT.run_back_to_jesus.title);
      hudMeter.textContent = ss.subPhase === "road"
        ? `✨ ${ss.sparklesCollected}/${ss.targetSparkles}`
        : `👣 ${ss.footprintsStepped}/${ss.footprintsTotal}`;
    } else if (ss?.kind === "david_harp") {
      hudLabel.textContent = this.t(STAGE_TEXT.david_harp.title);
      hudMeter.textContent = `🎵 ${ss.notesPlayed}/${ss.targetNotes}`;
    } else if (ss?.kind === "verse_builder") {
      hudLabel.textContent = this.t(STAGE_TEXT.verse_builder.title);
      hudMeter.textContent = `📜 ${ss.versesCompleted}/${ss.verseQueue.length}`;
    } else {
      hudLabel.textContent = this.t({ en: "Thankful Journey 3D", zh: "3D 感恩之旅" });
      hudMeter.textContent = "";
    }

    // Easter egg speech bubble overlay
    const bubble = el("easter-bubble");
    if (st.easterTimer > 0 && st.easterSource !== "none") {
      const line = getEasterLine(st.easterSource, st.easterLineIndex);
      bubble.hidden = !line;
      if (line) bubble.textContent = this.t(line);
    } else {
      bubble.hidden = true;
    }

    const sig = this.uiSignature();
    if (!force && sig === this.lastUiSig) return;
    this.lastUiSig = sig;
    this.renderControlDeck();
  }

  private renderControlDeck(): void {
    const deck = el("control-deck");
    const st = this.state;

    if (st.phase === "opening") {
      deck.innerHTML = st.opening.step === "waiting_gesture"
        ? `<div class="deck-center">
             <h2>${escapeHtml(this.t({ en: "Thankful Journey with Jesus · 3D", zh: "与耶稣的感恩之旅 · 3D立体绘本" }))}</h2>
             <p class="deck-note">${escapeHtml(this.t({ en: "Tap the 3D Bible above or press Open to step inside Galilee.", zh: "点击上方 3D 圣经或按钮，打开加利利立体绘本！" }))}</p>
             <div class="btn-row">
               <button class="btn primary" data-act="OPEN_BIBLE">${escapeHtml(this.t({ en: "Open 3D Storybook", zh: "翻开 3D 立体书" }))}</button>
               <button class="btn secondary" data-act="SKIP_OPENING">${escapeHtml(this.t({ en: "Skip", zh: "跳过" }))}</button>
             </div>
           </div>`
        : `<div class="deck-center">
             <p class="deck-note">${escapeHtml(this.t({ en: "A white dove guides us into the sunlit Sea of Galilee...", zh: "一只白鸽正带领我们飞进阳光洒满的加利利海..." }))}</p>
             <button class="btn secondary" data-act="SKIP_OPENING">${escapeHtml(this.t({ en: "Enter Now", zh: "直接进入" }))}</button>
           </div>`;
    } else if (st.phase === "title") {
      deck.innerHTML = `
        <div class="deck-center">
          <h2>${escapeHtml(this.t({ en: "Choose Your 3D Journey", zh: "开启你的 3D 感恩之旅" }))}</h2>
          <p class="deck-note">${escapeHtml(this.t({
            en: "Tap Jesus, your friend, or the olive tree in the 3D scene for surprises!",
            zh: "点击 3D 画面里的耶稣、小朋友或橄榄树还有小惊喜哦！"
          }))}</p>
          <div class="pill-row">
            <button class="pill ${st.ageMode === "explorer" ? "active" : ""}" data-age="explorer">${escapeHtml(this.t({ en: "Explorer (4–6)", zh: "小小探索家 (4–6岁)" }))}</button>
            <button class="pill ${st.ageMode === "adventurer" ? "active" : ""}" data-age="adventurer">${escapeHtml(this.t({ en: "Adventurer (7–10)", zh: "勇敢冒险家 (7–10岁)" }))}</button>
            <button class="pill ${st.playMode === "solo" ? "active" : ""}" data-play="solo">${escapeHtml(this.t({ en: "Solo", zh: "单人" }))}</button>
            <button class="pill ${st.playMode === "pass_and_play" ? "active" : ""}" data-play="pass_and_play">${escapeHtml(this.t({ en: "Family Pass & Play", zh: "亲子轮流玩" }))}</button>
          </div>
          <div class="btn-row">
            <button class="btn primary" data-act="START_JOURNEY">${escapeHtml(this.t({ en: "Start 3D Journey ✦", zh: "开始 3D 感恩之旅 ✦" }))}</button>
          </div>
          <div class="btn-row small-row">
            <button class="btn secondary" data-act="OPEN_MUSIC_ROOM">🎵 ${escapeHtml(this.t({ en: "3D Harp Room", zh: "3D 竖琴室" }))}</button>
            <button class="btn secondary" data-act="OPEN_GARDEN_DIRECT">🌿 ${escapeHtml(this.t({ en: "3D Prayer Tree", zh: "3D 感恩树" }))}</button>
            <button class="btn secondary" data-act="OPEN_THANKFUL_BIBLE">📖 ${escapeHtml(this.t({ en: "Thankful Bible", zh: "感恩宝盒" }))}</button>
          </div>
        </div>`;
    } else if (st.phase === "pass_banner") {
      const pNum = st.activePlayerIndex + 1;
      deck.innerHTML = `
        <div class="deck-center">
          <h2>${escapeHtml(this.t({ en: `Player ${pNum}'s Turn!`, zh: `轮到第 ${pNum} 位玩家啦！` }))}</h2>
          <p class="deck-note">${escapeHtml(this.t({ en: "Pass the device and tap Ready when you are set.", zh: "把设备递给下一位小伙伴，准备好就点开始吧。" }))}</p>
          <button class="btn primary" data-act="CONFIRM_PASS">${escapeHtml(this.t({ en: "I'm Ready!", zh: "我准备好了！" }))}</button>
        </div>`;
    } else if (st.phase === "stage_intro" && st.stageState) {
      const info = STAGE_TEXT[st.stageState.kind];
      deck.innerHTML = `
        <div class="deck-center">
          <h2>${escapeHtml(this.t(info.title))}</h2>
          <p class="deck-note">${escapeHtml(this.t(info.story))}</p>
          <button class="btn primary" data-act="BEGIN_STAGE">${escapeHtml(this.t({ en: "Play Stage", zh: "进入这一关" }))}</button>
        </div>`;
    } else if (st.phase === "stage_play" && st.stageState) {
      this.renderStageControls(deck, st);
    } else if (st.phase === "stage_complete") {
      const latest = st.results[st.results.length - 1];
      const verse = latest ? getVerseById(latest.verseUnlocked) : getVerseById("john_6_11");
      const stars = "★".repeat(latest?.stars ?? 3);
      deck.innerHTML = `
        <div class="deck-center">
          <div class="stars-display">${stars}</div>
          <h2>${escapeHtml(this.t({ en: "Wonderful! Thank You, Jesus!", zh: "太棒了！谢谢耶稣！" }))}</h2>
          <p class="verse-box"><strong>${escapeHtml(this.t(verse.reference))}</strong><br>${escapeHtml(this.t(verse.text))}</p>
          <button class="btn primary" data-act="NEXT_STAGE">${escapeHtml(this.t({ en: "Next Chapter →", zh: "前往下一章 →" }))}</button>
        </div>`;
    } else if (st.phase === "gospel_spread" && st.gospelSpread) {
      const slide = GOSPEL_SLIDES[st.gospelSpread.slideIndex];
      deck.innerHTML = `
        <div class="deck-center">
          <h2>${escapeHtml(this.t(slide.title))}</h2>
          <p class="deck-note">${escapeHtml(this.t(slide.body))}</p>
          <div class="btn-row">
            ${st.gospelSpread.slideIndex > 0 ? `<button class="btn secondary" data-act="GOSPEL_PREV_SLIDE">${escapeHtml(this.t({ en: "← Back", zh: "← 上一页" }))}</button>` : ""}
            <button class="btn primary" data-act="GOSPEL_NEXT_SLIDE">${escapeHtml(this.t(st.gospelSpread.slideIndex < 2 ? { en: "Next →", zh: "下一页 →" } : { en: "Visit 3D Prayer Tree 🌿", zh: "前往 3D 感恩树 🌿" }))}</button>
          </div>
        </div>`;
    } else if (st.phase === "prayer_card") {
      const prompt = getChurchPrompt(st.promptIndex);
      const stickersHtml = STICKER_PRESETS.map(p =>
        `<button class="pill ${this.chosenSticker === p.id ? "active" : ""}" data-sticker="${p.id}">${escapeHtml(this.t(p.label))}</button>`
      ).join("");
      const colorsHtml = LEAF_COLOR_ORDER.map(c =>
        `<button class="color-dot ${this.chosenLeafColor === c ? "active" : ""} dot-${c}" data-leafcolor="${c}" aria-label="${c}"></button>`
      ).join("");
      deck.innerHTML = `
        <div class="deck-center">
          <h2>${escapeHtml(this.t({ en: "Hang a Leaf on the 3D Olive Tree", zh: "在 3D 橄榄树上挂一片感恩叶" }))}</h2>
          <p class="deck-note">${escapeHtml(this.t(prompt))}</p>
          <div class="pill-row">${stickersHtml}</div>
          <div class="prayer-input-row">
            <input id="prayer-note-input" type="text" maxlength="${MAX_CUSTOM_NOTE_LEN}" placeholder="${escapeHtml(this.t({ en: "Optional thank-you note...", zh: "可选：写一句谢谢耶稣的话..." }))}">
            <div class="color-row">${colorsHtml}</div>
          </div>
          <div class="btn-row">
            <button class="btn primary" id="hang-leaf-btn">🍃 ${escapeHtml(this.t({ en: "Hang Leaf on 3D Tree", zh: "挂上 3D 感恩叶" }))}</button>
            <button class="btn secondary" data-act="FINISH_PRAYERS">${escapeHtml(this.t({ en: "Celebrate Finale ✨", zh: "进入感恩庆典 ✨" }))}</button>
          </div>
        </div>`;
    } else if (st.phase === "journey_finale") {
      deck.innerHTML = `
        <div class="deck-center">
          <h2>${escapeHtml(this.t({ en: "Thank You, Jesus! ✦", zh: "谢谢你，耶稣！✦" }))}</h2>
          <p class="deck-note">${escapeHtml(this.t({
            en: "Drag the 3D Olive Tree above to spin 360° and see all your thankful leaves glow!",
            zh: "拖动上方的 3D 橄榄树可 360° 旋转，欣赏所有发光的感恩叶！"
          }))}</p>
          <div class="btn-row">
            <button class="btn primary" id="save-postcard-btn">🖼️ ${escapeHtml(this.t({ en: "Save Thankful Postcard", zh: "保存感恩明信片" }))}</button>
            <button class="btn secondary" data-act="PLAY_AGAIN">${escapeHtml(this.t({ en: "Play Again", zh: "再玩一次" }))}</button>
          </div>
        </div>`;
    } else if (st.phase === "music_room") {
      const songsHtml = HYMN_SCORES.map(s =>
        `<button class="pill ${st.musicRoom.songId === s.id ? "active" : ""}" data-song="${s.id}">${escapeHtml(this.t(s.title))}</button>`
      ).join("");
      const stringsHtml = HARP_FULL_SPECS.map((sp, i) =>
        `<button class="harp-key" data-harp-room="${i}">${sp.noteLabel}</button>`
      ).join("");
      deck.innerHTML = `
        <div class="deck-center">
          <h2>🎵 ${escapeHtml(this.t({ en: "3D Golden Harp Music Room", zh: "3D 黄金竖琴音乐室" }))}</h2>
          <div class="pill-row">${songsHtml}</div>
          <div class="harp-row">${stringsHtml}</div>
          <div class="btn-row">
            <button class="btn primary" data-act="TOGGLE_MUSIC_ROOM_PLAY">${escapeHtml(this.t(st.musicRoom.playing ? { en: "⏸ Pause Song", zh: "⏸ 暂停伴奏" } : { en: "▶ Play Hymn", zh: "▶ 播放赞美诗" }))}</button>
            <button class="btn secondary" data-act="RETURN_TO_MENU">${escapeHtml(this.t({ en: "Back to Galilee", zh: "返回首页" }))}</button>
          </div>
        </div>`;
    } else if (st.phase === "thankful_bible") {
      const versesHtml = VERSE_ORDER.map(vid => {
        const v = getVerseById(vid);
        const unlocked = st.savedVerses.includes(vid) || st.unlockedVerses.includes(vid);
        return `<div class="bible-item ${unlocked ? "unlocked" : ""}"><strong>${escapeHtml(this.t(v.reference))}</strong><span>${unlocked ? escapeHtml(this.t(v.text)) : "🔒"}</span></div>`;
      }).join("");
      const kindness = KINDNESS_IDEAS[st.promptIndex % KINDNESS_IDEAS.length];
      deck.innerHTML = `
        <div class="deck-center">
          <h2>📖 ${escapeHtml(this.t({ en: "Thankful Bible Collection", zh: "感恩经文宝盒" }))}</h2>
          <div class="bible-list">${versesHtml}</div>
          <p class="deck-note">💛 ${escapeHtml(this.t(kindness))}</p>
          <button class="btn secondary" data-act="RETURN_TO_MENU">${escapeHtml(this.t({ en: "Back to Galilee", zh: "返回首页" }))}</button>
        </div>`;
    }

    this.bindDeckEvents(deck);
  }

  private renderStageControls(deck: HTMLElement, st: GameState): void {
    const ss = st.stageState!;
    if (ss.kind === "loaves_and_fish") {
      if (ss.subPhase === "story_intro") {
        deck.innerHTML = `<div class="deck-center">
          <p class="deck-note">${escapeHtml(this.t(STAGE_TEXT.loaves_and_fish.story))}</p>
          <button class="btn primary" data-act="LOAVES_ADVANCE_INTRO">${escapeHtml(this.t({ en: "Collect 5 Loaves & 2 Fish", zh: "去收集五饼二鱼" }))}</button>
        </div>`;
      } else if (ss.subPhase === "collect_food") {
        const remaining = ss.foodItems.filter(f => !f.collected);
        const quickBtn = remaining[0]
          ? `<button class="btn primary" data-food="${remaining[0].id}">${escapeHtml(this.t({ en: "Pick Up Next Food", zh: "拾取下一份食物" }))}</button>`
          : "";
        deck.innerHTML = `<div class="deck-center">
          <p class="deck-note">${escapeHtml(this.t({ en: "Tap the 3D loaves and fish on the sunlit hill!", zh: "直接点击 3D 山坡上的大麦饼和小鱼！" }))}</p>
          ${quickBtn}
        </div>`;
      } else if (ss.subPhase === "offer_basket") {
        deck.innerHTML = `<div class="deck-center">
          <p class="deck-note">${escapeHtml(this.t({ en: "Bring the basket of 5 loaves and 2 fish to Jesus!", zh: "把装满五饼二鱼的篮子献给耶稣！" }))}</p>
          <button class="btn primary" data-act="OFFER_BASKET">${escapeHtml(this.t({ en: "Give Basket to Jesus", zh: "把篮子递给耶稣" }))}</button>
        </div>`;
      } else if (ss.subPhase === "give_thanks") {
        deck.innerHTML = `<div class="deck-center">
          <p class="deck-note">${escapeHtml(this.t({ en: "Jesus looked up to heaven and gave thanks!", zh: "耶稣望天祝谢，献上感恩！" }))}</p>
          <button class="btn primary" data-act="PRAY_WITH_JESUS">🙏 ${escapeHtml(this.t({ en: "Pray & Give Thanks!", zh: "一起祷告谢恩！" }))}</button>
        </div>`;
      } else if (ss.subPhase === "share_food") {
        if (st.ageMode === "explorer") {
          const btns = ss.families.map((f, i) =>
            `<button class="btn secondary" data-family="${f.id}">${escapeHtml(this.t({ en: `Share with Family ${i + 1} (${f.servedCount})`, zh: `分给第 ${i + 1} 家 (${f.servedCount})` }))}</button>`
          ).join("");
          deck.innerHTML = `<div class="deck-center">
            <p class="deck-note">${escapeHtml(this.t({ en: "Tap a family on the 3D hillside (or buttons below) to share!", zh: "点击 3D 山坡上的家庭或下方按钮分享食物！" }))}</p>
            <div class="btn-row">${btns}</div>
          </div>`;
        } else {
          deck.innerHTML = `<div class="deck-center">
            <p class="deck-note">${escapeHtml(this.t({ en: "Drag across the 3D hillside (or press Left/Right) to catch loaves & fish!", zh: "在 3D 画面左右滑动（或按方向键）移动篮子接住食物！" }))}</p>
          </div>`;
        }
      } else if (ss.subPhase === "gather_leftovers") {
        const nextGrp = ss.leftoverGroups.find(g => !g.collected);
        deck.innerHTML = `<div class="deck-center">
          <p class="deck-note">${escapeHtml(this.t({ en: "Everyone is full! Tap the 3D leftover baskets to gather all 12!", zh: "大家都吃饱啦！点击 3D 零碎篮子收满 12 篮！" }))}</p>
          ${nextGrp ? `<button class="btn primary" data-leftover="${nextGrp.id}">${escapeHtml(this.t({ en: "Gather Leftover Baskets", zh: "收集零碎篮子" }))}</button>` : ""}
        </div>`;
      } else {
        deck.innerHTML = `<div class="deck-center">
          <p class="deck-note">${escapeHtml(this.t({ en: "5 loaves + 2 fish fed everyone with 12 baskets left over!", zh: "五饼二鱼喂饱了所有人，还剩下满满十二篮！" }))}</p>
          <button class="btn primary" data-act="ADVANCE_LOAVES_REVEAL">${escapeHtml(this.t({ en: "Continue ✦", zh: "继续 ✦" }))}</button>
        </div>`;
      }
    } else if (ss.kind === "run_back_to_jesus") {
      if (ss.subPhase === "road") {
        deck.innerHTML = `<div class="deck-center">
          <p class="deck-note">${escapeHtml(this.t({ en: "Switch 3D lanes to collect golden sparkles!", zh: "在 3D 三车道左右切换，收集金色光点！" }))}</p>
          <div class="btn-row">
            <button class="btn secondary" data-lane="0">⬅ ${escapeHtml(this.t({ en: "Left", zh: "左道" }))}</button>
            <button class="btn secondary" data-lane="1">⬆ ${escapeHtml(this.t({ en: "Middle", zh: "中道" }))}</button>
            <button class="btn secondary" data-lane="2">➡ ${escapeHtml(this.t({ en: "Right", zh: "右道" }))}</button>
          </div>
        </div>`;
      } else if (ss.subPhase === "turn_decision") {
        deck.innerHTML = `<div class="deck-center">
          <p class="deck-note">${escapeHtml(this.t({ en: "You are healed! Will you turn around in 3D to thank Jesus?", zh: "你的病已经好了！要不要立刻转身回去谢谢耶稣？" }))}</p>
          <button class="btn primary" data-act="RUNBACK_TURN_AROUND">💛 ${escapeHtml(this.t({ en: "Turn Around 180° to Jesus!", zh: "180° 转身跑回耶稣身边！" }))}</button>
        </div>`;
      } else if (ss.subPhase === "return_walk") {
        deck.innerHTML = `<div class="deck-center">
          <p class="deck-note">${escapeHtml(this.t({ en: "Tap the glowing 3D footprints (or button) to run back to Jesus!", zh: "点击发光的 3D 金色脚印，一步步跑回耶稣面前！" }))}</p>
          <button class="btn primary" data-act="RUNBACK_STEP_FOOTPRINT">👣 ${escapeHtml(this.t({ en: "Step Closer to Jesus!", zh: "向耶稣迈近一步！" }))}</button>
        </div>`;
      } else {
        deck.innerHTML = `<div class="deck-center">
          <p class="deck-note">${escapeHtml(this.t({ en: "He bowed at Jesus' feet and gave thanks with a joyful heart!", zh: "他俯伏在耶稣脚前，满心欢喜地献上感谢！" }))}</p>
          <button class="btn primary" data-act="RUNBACK_FINISH_BOW">${escapeHtml(this.t({ en: "Thank You, Jesus! ✦", zh: "谢谢你，耶稣！✦" }))}</button>
        </div>`;
      }
    } else if (ss.kind === "david_harp") {
      if (ss.subPhase === "david_pasture") {
        deck.innerHTML = `<div class="deck-center">
          <p class="deck-note">${escapeHtml(this.t({ en: "Under the starry sky, David played his harp to thank God!", zh: "在星光璀璨的草场上，大卫弹奏竖琴向神感恩！" }))}</p>
          <button class="btn primary" data-act="HARP_BEGIN_TODAY">${escapeHtml(this.t({ en: "Turn the Page →", zh: "翻开下一页 →" }))}</button>
        </div>`;
      } else if (ss.subPhase === "page_to_today") {
        const song = getHymnScore(ss.songId);
        deck.innerHTML = `<div class="deck-center">
          <p class="deck-note">${escapeHtml(this.t({ en: `Now let's play "${song.title.en}" on the 3D Golden Harp!`, zh: `现在用 3D 黄金竖琴一起弹奏《${song.title.zh}》吧！` }))}</p>
          <button class="btn primary" data-act="HARP_START_SONG">🎵 ${escapeHtml(this.t({ en: "Start Playing!", zh: "开始弹奏！" }))}</button>
        </div>`;
      } else {
        const specs = st.ageMode === "adventurer" ? HARP_FULL_SPECS : HARP_STRING_SPECS;
        const keys = specs.map((sp, i) => `<button class="harp-key" data-harp="${i}">${sp.noteLabel}</button>`).join("");
        deck.innerHTML = `<div class="deck-center">
          <p class="deck-note">${escapeHtml(this.t({ en: "Tap the 3D harp strings directly or press the keys when golden orbs arrive!", zh: "当金色音符落到底部时，直接点 3D 琴弦或下方琴键！" }))}</p>
          <div class="harp-row">${keys}</div>
        </div>`;
      }
    } else if (ss.kind === "verse_builder") {
      const vId = ss.verseQueue[ss.verseCursor] ?? "john_6_11";
      const verse = getVerseById(vId);
      if (ss.subPhase === "listen_reveal") {
        deck.innerHTML = `<div class="deck-center">
          <p class="verse-box"><strong>${escapeHtml(this.t(verse.reference))}</strong><br>${escapeHtml(this.t(verse.text))}</p>
          <button class="btn primary" data-act="VERSE_ADVANCE_CUE">${escapeHtml(this.t({ en: "Reveal & Build Verse →", zh: "记住经文，开始拼图 →" }))}</button>
        </div>`;
      } else if (ss.subPhase === "tiles") {
        const allTiles = getVerseTiles(vId, st.ageMode);
        const decoy = verse.adventurerDecoy;
        const pool = decoy && st.ageMode === "adventurer" ? [...allTiles, decoy] : allTiles;
        const byId = new Map(pool.map(item => [item.id, item]));
        const buttons = ss.shuffledTileIds
          .filter(id => !ss.placedTileIds.includes(id))
          .map(id => {
            const tile = byId.get(id);
            return tile ? `<button class="btn secondary tile-btn" data-tile="${id}">${escapeHtml(this.t(tile.text))}</button>` : "";
          })
          .join("");
        deck.innerHTML = `<div class="deck-center">
          <p class="deck-note"><strong>${escapeHtml(this.t(verse.reference))}</strong> (${ss.placedTileIds.length}/${allTiles.length})</p>
          <div class="btn-row wrap-row">${buttons}</div>
        </div>`;
      } else if (ss.subPhase === "quiz") {
        const qId = ss.quizQueue[ss.quizCursor];
        const q = QUIZ_QUESTIONS[qId] ?? Object.values(QUIZ_QUESTIONS)[0];
        const choices = q.choices.map((c, idx) =>
          `<button class="btn secondary" data-quiz="${idx}">${escapeHtml(this.t(c))}</button>`
        ).join("");
        deck.innerHTML = `<div class="deck-center">
          <p class="deck-note"><strong>${escapeHtml(this.t(q.question))}</strong></p>
          <div class="btn-row wrap-row">${choices}</div>
        </div>`;
      } else {
        const scenario = DAILY_LIFE_SCENARIOS[ss.dailyScenarioIndex % DAILY_LIFE_SCENARIOS.length];
        deck.innerHTML = `<div class="deck-center">
          <p class="deck-note"><strong>${escapeHtml(this.t(scenario.title))}</strong><br>${escapeHtml(this.t(scenario.prompt))}</p>
          <div class="btn-row wrap-row">
            <button class="btn primary" data-act="CHOOSE_DAILY_REFLECTION">${escapeHtml(this.t({ en: "Thank You, Jesus! 💛", zh: "谢谢你，耶稣！💛" }))}</button>
          </div>
        </div>`;
      }
    }
  }

  private bindDeckEvents(deck: HTMLElement): void {
    for (const btn of Array.from(deck.querySelectorAll<HTMLButtonElement>("[data-act]"))) {
      btn.addEventListener("click", () => {
        const type = btn.dataset.act as GameAction["type"];
        this.dispatch({ type } as GameAction);
      });
    }
    for (const btn of Array.from(deck.querySelectorAll<HTMLButtonElement>("[data-age]"))) {
      btn.addEventListener("click", () => this.dispatch({ type: "SET_AGE_MODE", ageMode: btn.dataset.age as "explorer" | "adventurer" }));
    }
    for (const btn of Array.from(deck.querySelectorAll<HTMLButtonElement>("[data-play]"))) {
      btn.addEventListener("click", () => this.dispatch({ type: "SET_PLAY_MODE", playMode: btn.dataset.play as "solo" | "pass_and_play" }));
    }
    for (const btn of Array.from(deck.querySelectorAll<HTMLButtonElement>("[data-food]"))) {
      btn.addEventListener("click", () => this.dispatch({ type: "COLLECT_FOOD_ITEM", itemId: btn.dataset.food! }));
    }
    for (const btn of Array.from(deck.querySelectorAll<HTMLButtonElement>("[data-family]"))) {
      btn.addEventListener("click", () => this.dispatch({ type: "DELIVER_TO_FAMILY", familyId: btn.dataset.family! }));
    }
    for (const btn of Array.from(deck.querySelectorAll<HTMLButtonElement>("[data-leftover]"))) {
      btn.addEventListener("click", () => this.dispatch({ type: "COLLECT_LEFTOVER", groupId: btn.dataset.leftover! }));
    }
    for (const btn of Array.from(deck.querySelectorAll<HTMLButtonElement>("[data-lane]"))) {
      btn.addEventListener("click", () => { this.pendingLanePick = Number(btn.dataset.lane) as 0 | 1 | 2; });
    }
    for (const btn of Array.from(deck.querySelectorAll<HTMLButtonElement>("[data-harp]"))) {
      btn.addEventListener("click", () => { this.pendingHarpString = Number(btn.dataset.harp); });
    }
    for (const btn of Array.from(deck.querySelectorAll<HTMLButtonElement>("[data-harp-room]"))) {
      btn.addEventListener("click", () => this.dispatch({ type: "PLUCK_MUSIC_ROOM_STRING", stringIndex: Number(btn.dataset.harpRoom) }));
    }
    for (const btn of Array.from(deck.querySelectorAll<HTMLButtonElement>("[data-song]"))) {
      btn.addEventListener("click", () => this.dispatch({ type: "OPEN_MUSIC_ROOM", songId: btn.dataset.song! }));
    }
    for (const btn of Array.from(deck.querySelectorAll<HTMLButtonElement>("[data-tile]"))) {
      btn.addEventListener("click", () => this.dispatch({ type: "TAP_VERSE_TILE", tileId: btn.dataset.tile! }));
    }
    for (const btn of Array.from(deck.querySelectorAll<HTMLButtonElement>("[data-quiz]"))) {
      btn.addEventListener("click", () => this.dispatch({ type: "ANSWER_QUIZ", choiceIndex: Number(btn.dataset.quiz) }));
    }
    for (const btn of Array.from(deck.querySelectorAll<HTMLButtonElement>("[data-sticker]"))) {
      btn.addEventListener("click", () => {
        this.chosenSticker = btn.dataset.sticker as StickerId;
        this.syncUi(true);
      });
    }
    for (const btn of Array.from(deck.querySelectorAll<HTMLButtonElement>("[data-leafcolor]"))) {
      btn.addEventListener("click", () => {
        this.chosenLeafColor = btn.dataset.leafcolor as LeafColor;
        this.syncUi(true);
      });
    }

    const hangBtn = deck.querySelector<HTMLButtonElement>("#hang-leaf-btn");
    if (hangBtn) {
      hangBtn.addEventListener("click", () => {
        const input = deck.querySelector<HTMLInputElement>("#prayer-note-input");
        const msg = input?.value ?? "";
        this.dispatch({
          type: "ADD_PRAYER",
          stickerId: this.chosenSticker,
          leafColor: this.chosenLeafColor,
          customMessage: msg,
          authorLabel: this.state.langMode === "zh" ? "感恩小天使" : "Thankful Friend"
        });
      });
    }

    const postcardBtn = deck.querySelector<HTMLButtonElement>("#save-postcard-btn");
    if (postcardBtn) {
      postcardBtn.addEventListener("click", () => {
        const canvas = renderPostcardCanvas(this.state);
        if (canvas) void exportPostcard(canvas);
      });
    }
  }
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  window.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("stage-canvas")) {
      (window as unknown as { thankfulJesus3D?: ThankfulJesus3DApp }).thankfulJesus3D = new ThankfulJesus3DApp();
    }
  });
}
