import { drawStickerIcon, drawTileIcon } from "./artwork";
import { AssetStore, IMAGE_ASSET_MANIFEST, sharedAssetStore } from "./assets";
import { JourneyAudio } from "./audio";
import {
  HARP_FULL_SPECS,
  HARP_STRING_SPECS,
  LEAF_COLORS,
  LEAF_COLOR_ORDER,
  MAX_CUSTOM_NOTE_LEN,
  MAX_PRAYERS,
  STAGE_LOGICAL_H,
  STAGE_LOGICAL_W,
  STAGE_SEQUENCE
} from "./constants";
import { EMPTY_INPUT, applyAction, createInitialState, drainSounds, stepGame } from "./game";
import { createPrayerLeaf, getChurchPrompt, getStickerPreset, sanitizeNote } from "./gratitude";
import {
  CHURCH_PROMPTS,
  DAILY_LIFE_SCENARIOS,
  FRIEND_EASTER_LINES,
  JESUS_EASTER_LINES,
  KINDNESS_IDEAS,
  STAGE_TEXT,
  STICKER_PRESETS,
  TREE_EASTER_LINES,
  UI_TEXT,
  formatLocalized,
  formatPrimary,
  formatSecondary,
  getEasterLine
} from "./i18n";
import { syncSceneMusic } from "./music";
import { NarrationController } from "./narration";
import { exportPostcard, renderPostcardCanvas } from "./postcard";
import { renderStageCanvas } from "./renderer";
import { HYMN_SCORES, getHymnScore } from "./songs";
import { JourneySpeech, buildPrayerTreeSegments, detectLangTag } from "./speech";
import {
  SCHEMA_VERSION,
  STORAGE_KEY,
  createDefaultSavedProgress,
  extractSavedProgress,
  loadSavedProgress,
  resetSavedProgress,
  sanitizeLoadedProgress,
  saveProgress
} from "./storage";
import {
  AgeMode,
  FrameInput,
  GameState,
  LangMode,
  LeafColor,
  LocalizedText,
  PlayMode,
  StickerId
} from "./types";
import {
  ADVENTURER_QUIZ_ORDER,
  BUILDER_VERSE_QUEUE,
  QUIZ_QUESTIONS,
  VERSES,
  VERSE_ORDER,
  getVerseById,
  getVerseDecoyTile,
  getVerseTiles
} from "./verses";

// Re-export core API for headless Node tests & debugging
export {
  ADVENTURER_QUIZ_ORDER,
  AssetStore,
  BUILDER_VERSE_QUEUE,
  CHURCH_PROMPTS,
  DAILY_LIFE_SCENARIOS,
  EMPTY_INPUT,
  FRIEND_EASTER_LINES,
  HARP_FULL_SPECS,
  HARP_STRING_SPECS,
  HYMN_SCORES,
  IMAGE_ASSET_MANIFEST,
  JESUS_EASTER_LINES,
  JourneyAudio,
  JourneySpeech,
  KINDNESS_IDEAS,
  LEAF_COLORS,
  LEAF_COLOR_ORDER,
  MAX_CUSTOM_NOTE_LEN,
  MAX_PRAYERS,
  NarrationController,
  QUIZ_QUESTIONS,
  SCHEMA_VERSION,
  STAGE_SEQUENCE,
  STAGE_TEXT,
  STICKER_PRESETS,
  STORAGE_KEY,
  TREE_EASTER_LINES,
  UI_TEXT,
  VERSES,
  VERSE_ORDER,
  applyAction,
  buildPrayerTreeSegments,
  createDefaultSavedProgress,
  createInitialState,
  createPrayerLeaf,
  detectLangTag,
  drainSounds,
  drawStickerIcon,
  drawTileIcon,
  exportPostcard,
  extractSavedProgress,
  formatLocalized,
  formatPrimary,
  formatSecondary,
  getChurchPrompt,
  getEasterLine,
  getHymnScore,
  getStickerPreset,
  getVerseById,
  getVerseDecoyTile,
  getVerseTiles,
  loadSavedProgress,
  renderPostcardCanvas,
  renderStageCanvas,
  resetSavedProgress,
  sanitizeLoadedProgress,
  sanitizeNote,
  saveProgress,
  sharedAssetStore,
  stepGame
};

function makeDualButtonContent(text: LocalizedText, langMode: LangMode): HTMLElement {
  const wrap = document.createElement("span");
  wrap.className = "btn-label";
  const main = document.createElement("span");
  main.className = "btn-main";
  main.textContent = formatPrimary(text, langMode);
  wrap.appendChild(main);
  const sec = formatSecondary(text, langMode);
  if (sec) {
    const sub = document.createElement("span");
    sub.className = "btn-sub";
    sub.textContent = sec;
    wrap.appendChild(sub);
  }
  return wrap;
}

function makeBilingualBlock(
  text: LocalizedText,
  langMode: LangMode,
  primaryClass = "bi-primary",
  secondaryClass = "bi-secondary"
): HTMLElement {
  const box = document.createElement("div");
  box.className = "bi-block";
  const p = document.createElement("div");
  p.className = primaryClass;
  p.textContent = formatPrimary(text, langMode);
  box.appendChild(p);
  const sec = formatSecondary(text, langMode);
  if (sec) {
    const s = document.createElement("div");
    s.className = secondaryClass;
    s.textContent = sec;
    box.appendChild(s);
  }
  return box;
}

export function canvasEventToNorm(
  canvas: HTMLCanvasElement,
  clientX: number,
  clientY: number
): { xNorm: number; yNorm: number } {
  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) {
    return { xNorm: 0.5, yNorm: 0.5 };
  }
  const logicalAspect = STAGE_LOGICAL_W / STAGE_LOGICAL_H;
  const rectAspect = rect.width / rect.height;
  let drawW = rect.width;
  let drawH = rect.height;
  let offsetX = 0;
  let offsetY = 0;
  if (rectAspect > logicalAspect) {
    drawW = rect.height * logicalAspect;
    offsetX = (rect.width - drawW) * 0.5;
  } else if (rectAspect < logicalAspect) {
    drawH = rect.width / logicalAspect;
    offsetY = (rect.height - drawH) * 0.5;
  }
  const xNorm = Math.max(0, Math.min(1, (clientX - rect.left - offsetX) / drawW));
  const yNorm = Math.max(0, Math.min(1, (clientY - rect.top - offsetY) / drawH));
  return { xNorm, yNorm };
}

export function mountThankfulJesusApp(): void {
  if (typeof document === "undefined") {
    return;
  }
  const canvas = document.getElementById("stage-canvas") as HTMLCanvasElement | null;
  const deck = document.getElementById("control-deck");
  const hudTitle = document.getElementById("hud-title");
  const hudMeter = document.getElementById("hud-meter");
  const hudListenBtn = document.getElementById("hud-listen-btn") as HTMLButtonElement | null;
  const backLink = document.getElementById("back-link");
  const muteBtn = document.getElementById("mute-btn") as HTMLButtonElement | null;
  const langEnBtn = document.getElementById("lang-en-btn") as HTMLButtonElement | null;
  const langZhBtn = document.getElementById("lang-zh-btn") as HTMLButtonElement | null;
  const langDualBtn = document.getElementById("lang-dual-btn") as HTMLButtonElement | null;
  const modal = document.getElementById("postcard-modal");
  const modalImg = document.getElementById("postcard-img") as HTMLImageElement | null;
  const modalStatus = document.getElementById("postcard-status");
  const modalShareBtn = document.getElementById("postcard-share-btn") as HTMLButtonElement | null;
  const modalCloseBtn = document.getElementById("postcard-close-btn") as HTMLButtonElement | null;

  if (!canvas || !deck) {
    return;
  }
  const stageCanvas = canvas;
  const controlDeck = deck;
  const ctx = stageCanvas.getContext("2d");
  if (!ctx) {
    return;
  }
  const stageCtx = ctx;

  const prefersReduced =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const initialSaved = loadSavedProgress();
  const state: GameState = createInitialState({
    playMode: "solo",
    seed: Date.now() & 0xfffffff,
    reducedMotion: prefersReduced || initialSaved.preferences.reducedMotion,
    savedProgress: initialSaved
  });
  let lastSavedJson = JSON.stringify(extractSavedProgress(state));
  const audio = new JourneyAudio();
  const speech = new JourneySpeech();
  const narration = new NarrationController(speech, audio);

  // Preload opening & menu watercolor assets asynchronously; render falls back cleanly until ready
  void sharedAssetStore.preloadGroup("opening").then(() => {
    void sharedAssetStore.preloadGroup("menu");
  });

  let selectedSticker: StickerId = "jesus_love";
  let selectedLeafColor: LeafColor = "gold";
  let draftAuthor = "";
  let draftPrayer = "";
  let cachedPostcardCanvas: HTMLCanvasElement | null = null;
  let lastDeckKey = "";
  let lastSpokenAutoKey = "";

  const keysHeld = new Set<string>();
  let pendingPrimaryTap = false;
  let pendingLanePick: 0 | 1 | 2 | null = null;
  let pendingHarpString: number | null = null;
  let activePointerXNorm: number | null = null;

  function unlockAudio(): void {
    audio.unlock();
  }

  function resizeCanvas(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(STAGE_LOGICAL_W * dpr);
    const targetH = Math.round(STAGE_LOGICAL_H * dpr);
    if (stageCanvas.width !== targetW || stageCanvas.height !== targetH) {
      stageCanvas.width = targetW;
      stageCanvas.height = targetH;
    }
    stageCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function getCurrentSpeechPayload(): LocalizedText | null {
    if (state.phase === "opening") {
      return state.opening.step === "waiting_gesture"
        ? UI_TEXT.openingInvite
        : UI_TEXT.openingNarration;
    }
    if (state.phase === "title") {
      return {
        en: UI_TEXT.gameTitle.en + ". " + UI_TEXT.gameSubtitle.en,
        zh: UI_TEXT.gameTitle.zh + "\u3002" + UI_TEXT.gameSubtitle.zh
      };
    }
    if (state.phase === "stage_intro") {
      const id = STAGE_SEQUENCE[state.stageIndex];
      return {
        en: STAGE_TEXT[id].title.en + ". " + STAGE_TEXT[id].story.en,
        zh: STAGE_TEXT[id].title.zh + "\u3002" + STAGE_TEXT[id].story.zh
      };
    }
    if (state.phase === "stage_play" && state.stageState) {
      if (state.stageState.kind === "loaves_and_fish") {
        const sub = state.stageState.subPhase;
        if (sub === "story_intro") return UI_TEXT.s1IntroNarration;
        if (sub === "collect_food") return UI_TEXT.s1FindHint;
        if (sub === "offer_basket") return UI_TEXT.s1OfferHint;
        if (sub === "give_thanks") return UI_TEXT.s1ThanksNarration;
        if (sub === "share_food") return UI_TEXT.s1SlideHint;
        if (sub === "gather_leftovers") return UI_TEXT.s1GatherHint;
        if (sub === "reveal_miracle") return UI_TEXT.s1RevealNarration;
        const v = getVerseById("john_6_11");
        return {
          en: v.reference.en + ". " + v.text.en + " " + UI_TEXT.s1ShareTodayQ.en,
          zh: v.reference.zh + "\u3002" + v.text.zh + " " + UI_TEXT.s1ShareTodayQ.zh
        };
      }
      if (state.stageState.kind === "run_back_to_jesus") {
        return getVerseById("luke_17_15_16").text;
      }
      if (state.stageState.kind === "david_harp") {
        return getVerseById("psalm_100_4").text;
      }
      if (state.stageState.subPhase === "quiz") {
        const q = QUIZ_QUESTIONS[state.stageState.quizQueue[state.stageState.quizCursor]];
        return q ? q.question : null;
      }
      const vId = state.stageState.verseQueue[state.stageState.verseCursor];
      return getVerseById(vId).text;
    }
    if (state.phase === "stage_complete") {
      const last = state.results[state.results.length - 1];
      if (last) {
        const v = getVerseById(last.verseUnlocked);
        return {
          en: v.reference.en + ". " + v.text.en,
          zh: v.reference.zh + "\u3002" + v.text.zh
        };
      }
    }
    if (state.phase === "journey_finale") {
      const v = getVerseById("thess_5_18");
      return v.text;
    }
    if (state.phase === "gospel_spread") {
      const slide = state.gospelSpread ? state.gospelSpread.slideIndex : 0;
      const slideTexts = [UI_TEXT.gospelSlide1, UI_TEXT.gospelSlide2, UI_TEXT.gospelSlide3];
      return slideTexts[slide] || UI_TEXT.gospelTitle;
    }
    if (state.phase === "thankful_bible") {
      return UI_TEXT.bibleTitle;
    }
    if (state.phase === "prayer_card") {
      return UI_TEXT.prayerHeader;
    }
    return null;
  }

  function speakCurrentScreen(): void {
    unlockAudio();
    if (state.phase === "journey_finale") {
      const segs = buildPrayerTreeSegments(
        state.prayers,
        state.langMode,
        getVerseById("thess_5_18").text
      );
      narration.speakSequence("finale", segs);
      return;
    }
    if (state.phase === "prayer_card" && state.prayers.length > 0) {
      const segs = buildPrayerTreeSegments(state.prayers, state.langMode);
      narration.speakSequence("prayer_tree", segs);
      return;
    }
    const payload = getCurrentSpeechPayload();
    if (payload) {
      narration.speakCue({ id: state.phase, speaker: "narrator", text: payload }, state.langMode);
    }
  }

  function maybeAutoRead(): void {
    if (!state.autoRead || state.muted || !narration.isSupported()) {
      return;
    }
    const subKey =
      state.stageState && state.stageState.kind === "loaves_and_fish"
        ? state.stageState.subPhase
        : state.stageState && state.stageState.kind === "verse_builder"
          ? state.stageState.subPhase + ":" + String(state.stageState.quizCursor)
          : "";
    const key = state.phase + ":" + String(state.stageIndex) + ":" + subKey;
    if (key === lastSpokenAutoKey) {
      return;
    }
    if (
      state.phase === "stage_intro" ||
      state.phase === "stage_complete" ||
      state.phase === "journey_finale" ||
      (state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish")
    ) {
      lastSpokenAutoKey = key;
      const payload = getCurrentSpeechPayload();
      if (payload) {
        narration.speakCue({ id: key, speaker: "narrator", text: payload }, state.langMode);
      }
    }
  }

  function updateTopBar(): void {
    if (typeof document !== "undefined") {
      const isCin =
        state.phase === "opening" ||
        (state.phase === "stage_play" &&
          state.stageState?.kind === "loaves_and_fish" &&
          (state.stageState.subPhase === "story_intro" ||
            state.stageState.subPhase === "give_thanks" ||
            state.stageState.subPhase === "reveal_miracle"));
      document.body.classList.toggle("is-cinematic", Boolean(isCin));
    }
    if (backLink) {
      backLink.textContent = "<- " + formatPrimary(UI_TEXT.backGames, state.langMode);
    }
    if (langEnBtn) {
      langEnBtn.classList.toggle("active", state.langMode === "en");
    }
    if (langZhBtn) {
      langZhBtn.classList.toggle("active", state.langMode === "zh");
    }
    if (langDualBtn) {
      langDualBtn.classList.toggle("active", state.langMode === "dual");
    }
    if (muteBtn) {
      muteBtn.textContent = state.muted
        ? formatPrimary(UI_TEXT.sfxOff, state.langMode)
        : formatPrimary(UI_TEXT.sfxOn, state.langMode);
    }
    if (modalShareBtn) {
      modalShareBtn.textContent = formatPrimary(UI_TEXT.modalShare, state.langMode);
    }
    if (modalCloseBtn) {
      modalCloseBtn.textContent = formatPrimary(UI_TEXT.modalClose, state.langMode);
    }
  }

  function updateHud(): void {
    if (!hudTitle || !hudMeter) {
      return;
    }
    if (hudListenBtn) {
      hudListenBtn.style.display = narration.isSupported() ? "inline-flex" : "none";
      hudListenBtn.textContent = formatPrimary(UI_TEXT.listenBtn, state.langMode);
    }
    if (state.phase === "opening") {
      hudTitle.textContent = formatPrimary(UI_TEXT.gameTitle, state.langMode);
      hudMeter.textContent = formatPrimary(UI_TEXT.openBibleBtn, state.langMode);
      return;
    }
    if (state.phase === "title") {
      hudTitle.textContent = formatPrimary(UI_TEXT.gameTitle, state.langMode);
      hudMeter.textContent = formatPrimary(
        state.ageMode === "explorer" ? UI_TEXT.explorerLabel : UI_TEXT.adventurerLabel,
        state.langMode
      );
      return;
    }
    if (state.phase === "pass_banner") {
      hudTitle.textContent = formatPrimary(UI_TEXT.friendPrefix, state.langMode) + " " + String(state.activePlayerIndex + 1);
      hudMeter.textContent = String(state.stageIndex + 1) + "/" + String(STAGE_SEQUENCE.length);
      return;
    }
    if (state.phase === "music_room") {
      hudTitle.textContent = formatPrimary(UI_TEXT.musicRoomBtn, state.langMode);
      hudMeter.textContent = formatPrimary(getHymnScore(state.musicRoom.songId).title, state.langMode);
      return;
    }
    if (state.phase === "gospel_spread") {
      hudTitle.textContent = formatPrimary(UI_TEXT.gospelTitle, state.langMode);
      hudMeter.textContent = String((state.gospelSpread ? state.gospelSpread.slideIndex : 0) + 1) + " / 3";
      return;
    }
    if (state.phase === "thankful_bible") {
      hudTitle.textContent = formatPrimary(UI_TEXT.bibleTitle, state.langMode);
      hudMeter.textContent = String(state.unlockedStories.length) + " / " + String(STAGE_SEQUENCE.length);
      return;
    }
    if (state.phase === "stage_intro") {
      const stageId = STAGE_SEQUENCE[state.stageIndex];
      hudTitle.textContent =
        String(state.stageIndex + 1) +
        "/" +
        String(STAGE_SEQUENCE.length) +
        " " +
        formatPrimary(STAGE_TEXT[stageId].shortTitle, state.langMode);
      hudMeter.textContent = formatPrimary(
        state.ageMode === "explorer" ? UI_TEXT.explorerLabel : UI_TEXT.adventurerLabel,
        state.langMode
      );
      return;
    }
    if (state.phase === "stage_play" && state.stageState) {
      const stageId = state.stageState.kind;
      hudTitle.textContent = formatPrimary(STAGE_TEXT[stageId].shortTitle, state.langMode);
      if (state.stageState.kind === "loaves_and_fish") {
        const s = state.stageState;
        if (s.subPhase === "collect_food") {
          hudMeter.textContent =
            formatPrimary(UI_TEXT.s1BreadUnit, state.langMode) +
            " " +
            String(s.loavesCollected) +
            "/5 | " +
            formatPrimary(UI_TEXT.s1FishUnit, state.langMode) +
            " " +
            String(s.fishCollected) +
            "/2";
        } else if (s.subPhase === "share_food") {
          const timerStr =
            state.ageMode === "adventurer" ? " | " + String(Math.ceil(s.timeLeftSec)) + "s" : "";
          hudMeter.textContent =
            formatPrimary(UI_TEXT.s1HudUnit, state.langMode) +
            " " +
            String(s.sharedCount) +
            "/" +
            String(s.targetCount) +
            timerStr;
        } else if (s.subPhase === "gather_leftovers" || s.subPhase === "reveal_miracle") {
          hudMeter.textContent =
            formatPrimary(UI_TEXT.s1BasketsUnit, state.langMode) +
            " " +
            String(s.subPhase === "reveal_miracle" ? 12 : s.leftoverBaskets) +
            "/12";
        } else {
          hudMeter.textContent = formatPrimary(STAGE_TEXT.loaves_and_fish.shortTitle, state.langMode);
        }
      } else if (state.stageState.kind === "run_back_to_jesus") {
        const timerStr =
          state.ageMode === "adventurer" && state.stageState.subPhase === "road"
            ? " | " + String(Math.ceil(state.stageState.timeLeftSec)) + "s"
            : "";
        if (state.stageState.subPhase === "road") {
          hudMeter.textContent =
            formatPrimary(UI_TEXT.s2HudRoad, state.langMode) +
            " " +
            String(state.stageState.sparklesCollected) +
            "/" +
            String(state.stageState.targetSparkles) +
            timerStr;
        } else {
          hudMeter.textContent =
            formatPrimary(UI_TEXT.s2HudTurn, state.langMode) +
            " " +
            String(state.stageState.footprintsStepped) +
            "/" +
            String(state.stageState.footprintsTotal);
        }
      } else if (state.stageState.kind === "david_harp") {
        const timerStr =
          state.ageMode === "adventurer"
            ? " | " + String(Math.ceil(state.stageState.timeLeftSec)) + "s"
            : "";
        hudMeter.textContent =
          formatPrimary(UI_TEXT.sHarpHudUnit, state.langMode) +
          " " +
          String(state.stageState.notesPlayed) +
          "/" +
          String(state.stageState.targetNotes) +
          timerStr;
      } else {
        if (state.stageState.subPhase === "quiz") {
          hudMeter.textContent =
            formatPrimary(UI_TEXT.s3QuizKicker, state.langMode) +
            " " +
            String(state.stageState.quizCursor + 1) +
            "/" +
            String(state.stageState.quizQueue.length);
        } else {
          hudMeter.textContent =
            String(state.stageState.verseCursor + 1) +
            "/" +
            String(state.stageState.verseQueue.length);
        }
      }
      return;
    }
    if (state.phase === "stage_complete") {
      const last = state.results[state.results.length - 1];
      hudTitle.textContent = formatPrimary(UI_TEXT.starsEarned, state.langMode);
      hudMeter.textContent = String(last ? last.stars : 3) + " / 3";
      return;
    }
    if (state.phase === "prayer_card") {
      hudTitle.textContent = formatPrimary(UI_TEXT.pcPrayerSection, state.langMode);
      hudMeter.textContent = String(state.prayers.length) + "/" + String(MAX_PRAYERS);
      return;
    }
    hudTitle.textContent = formatPrimary(UI_TEXT.pcTitle, state.langMode);
    hudMeter.textContent =
      formatPrimary(UI_TEXT.starsEarned, state.langMode) +
      ": " +
      String(state.totalStars) +
      "/" +
      String(STAGE_SEQUENCE.length * 3);
  }

  function computeDeckKey(): string {
    let extra = "";
    if (state.phase === "opening") {
      extra = state.opening.step;
    } else if (state.stageState) {
      if (state.stageState.kind === "loaves_and_fish") {
        extra =
          state.stageState.subPhase +
          ":" +
          String(state.stageState.loavesCollected) +
          ":" +
          String(state.stageState.fishCollected) +
          ":" +
          String(state.stageState.basketFoodReady) +
          ":" +
          String(state.stageState.deliveriesCount) +
          ":" +
          String(state.stageState.leftoverBaskets);
      } else if (state.stageState.kind === "run_back_to_jesus") {
        extra = state.stageState.subPhase + ":" + String(state.stageState.footprintsStepped);
      } else if (state.stageState.kind === "david_harp") {
        extra = state.stageState.subPhase;
      } else {
        extra =
          state.stageState.subPhase +
          ":" +
          String(state.stageState.verseCursor) +
          ":" +
          String(state.stageState.revealedCueCount) +
          ":" +
          String(state.stageState.placedTileIds.length) +
          ":" +
          String(state.stageState.wrongShakeTileId || "") +
          ":" +
          String(state.stageState.wrongShakeWasDecoy) +
          ":" +
          String(state.stageState.quizCursor) +
          ":" +
          state.stageState.quizFeedback;
      }
    }
    return [
      state.phase,
      state.langMode,
      state.ageMode,
      state.playMode,
      String(state.playerCount),
      String(state.activePlayerIndex),
      String(state.stageIndex),
      String(state.prayers.length),
      String(state.promptIndex),
      String(state.autoRead),
      String(state.harpMusic),
      String(state.reducedMotion),
      String(state.directDestination),
      String(state.gospelSpread ? state.gospelSpread.slideIndex : -1),
      state.musicRoom.mode,
      state.musicRoom.songId,
      String(state.musicRoom.playing),
      state.thankfulBible.tab,
      String(state.thankfulBible.confirmReset),
      String(state.thankfulBible.selectedId || ""),
      String(state.unlockedStories.length),
      String(state.savedVerses.length),
      String(state.unlockedSongs.length),
      selectedSticker,
      selectedLeafColor,
      extra
    ].join("|");
  }

  function buildDeck(force = false): void {
    const key = computeDeckKey();
    if (!force && key === lastDeckKey) {
      return;
    }
    lastDeckKey = key;
    controlDeck.innerHTML = "";

    const stack = document.createElement("div");
    stack.className = "deck-stack";

    if (state.phase === "opening") {
      const card = document.createElement("div");
      card.className = "story-card";
      card.appendChild(
        makeBilingualBlock(
          state.opening.step === "waiting_gesture" ? UI_TEXT.openingInvite : UI_TEXT.openingNarration,
          state.langMode
        )
      );
      stack.appendChild(card);

      if (state.opening.step === "waiting_gesture") {
        const openBtn = document.createElement("button");
        openBtn.type = "button";
        openBtn.className = "primary-btn giant-btn";
        openBtn.appendChild(makeDualButtonContent(UI_TEXT.openBibleBtn, state.langMode));
        openBtn.addEventListener("click", () => {
          unlockAudio();
          applyAction(state, { type: "OPEN_BIBLE" });
          syncAll(true);
        });
        stack.appendChild(openBtn);
      }

      const skipBtn = document.createElement("button");
      skipBtn.type = "button";
      skipBtn.className = "ghost-btn";
      skipBtn.appendChild(makeDualButtonContent(UI_TEXT.skipOpeningBtn, state.langMode));
      skipBtn.addEventListener("click", () => {
        unlockAudio();
        narration.stop();
        applyAction(state, { type: "SKIP_OPENING" });
        syncAll(true);
      });
      stack.appendChild(skipBtn);
      controlDeck.appendChild(stack);
      return;
    }

    if (state.phase === "title") {
      // Age mode selector
      const ageRow = document.createElement("div");
      ageRow.className = "seg-row";
      const ageModes: { mode: AgeMode; text: LocalizedText }[] = [
        { mode: "explorer", text: UI_TEXT.explorerLabel },
        { mode: "adventurer", text: UI_TEXT.adventurerLabel }
      ];
      for (let i = 0; i < ageModes.length; i++) {
        const item = ageModes[i];
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "seg-btn" + (state.ageMode === item.mode ? " active" : "");
        btn.appendChild(makeDualButtonContent(item.text, state.langMode));
        btn.addEventListener("click", () => {
          unlockAudio();
          applyAction(state, { type: "SET_AGE_MODE", ageMode: item.mode });
          syncAll(true);
        });
        ageRow.appendChild(btn);
      }
      stack.appendChild(ageRow);

      // 1P Solo & 2-4P Pass-and-Play selector
      const playerRow = document.createElement("div");
      playerRow.className = "seg-row";
      const pOpts: { playMode: PlayMode; count: number; text: LocalizedText }[] = [
        { playMode: "solo", count: 1, text: UI_TEXT.soloLabel },
        { playMode: "pass_and_play", count: 2, text: UI_TEXT.pass2Label },
        { playMode: "pass_and_play", count: 3, text: UI_TEXT.pass3Label },
        { playMode: "pass_and_play", count: 4, text: UI_TEXT.pass4Label }
      ];
      for (let i = 0; i < pOpts.length; i++) {
        const opt = pOpts[i];
        const active =
          (opt.playMode === "solo" && state.playMode === "solo") ||
          (opt.playMode === "pass_and_play" && state.playMode === "pass_and_play" && state.playerCount === opt.count);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "seg-btn" + (active ? " active" : "");
        btn.appendChild(makeDualButtonContent(opt.text, state.langMode));
        btn.addEventListener("click", () => {
          unlockAudio();
          applyAction(state, { type: "SET_PLAY_MODE", playMode: opt.playMode, playerCount: opt.count });
          syncAll(true);
        });
        playerRow.appendChild(btn);
      }
      stack.appendChild(playerRow);

      const modeDesc = document.createElement("div");
      modeDesc.className = "mode-desc " + (state.ageMode === "adventurer" ? "adventurer" : "explorer");
      modeDesc.appendChild(
        makeBilingualBlock(
          state.ageMode === "explorer" ? UI_TEXT.explorerDesc : UI_TEXT.adventurerDesc,
          state.langMode
        )
      );
      stack.appendChild(modeDesc);

      const startBtn = document.createElement("button");
      startBtn.type = "button";
      startBtn.className = "primary-btn giant-btn";
      startBtn.appendChild(makeDualButtonContent(UI_TEXT.startJourney, state.langMode));
      startBtn.addEventListener("click", () => {
        unlockAudio();
        void sharedAssetStore.preloadGroup("stage1");
        applyAction(state, { type: "START_JOURNEY" });
        syncAll(true);
        maybeAutoRead();
      });
      stack.appendChild(startBtn);

      // Secondary destinations: Praise Music Room & Garden of Prayer
      const destRow = document.createElement("div");
      destRow.className = "seg-row";
      const musicRoomBtn = document.createElement("button");
      musicRoomBtn.type = "button";
      musicRoomBtn.className = "secondary-btn";
      musicRoomBtn.appendChild(makeDualButtonContent(UI_TEXT.musicRoomBtn, state.langMode));
      musicRoomBtn.addEventListener("click", () => {
        unlockAudio();
        applyAction(state, { type: "OPEN_MUSIC_ROOM" });
        syncAll(true);
      });
      const gardenBtn = document.createElement("button");
      gardenBtn.type = "button";
      gardenBtn.className = "secondary-btn";
      gardenBtn.appendChild(makeDualButtonContent(UI_TEXT.gardenDirectBtn, state.langMode));
      gardenBtn.addEventListener("click", () => {
        unlockAudio();
        draftAuthor = "";
        draftPrayer = "";
        cachedPostcardCanvas = null;
        applyAction(state, { type: "OPEN_GARDEN_DIRECT" });
        syncAll(true);
      });
      destRow.appendChild(musicRoomBtn);
      destRow.appendChild(gardenBtn);
      const bibleBtn = document.createElement("button");
      bibleBtn.type = "button";
      bibleBtn.className = "secondary-btn";
      bibleBtn.appendChild(makeDualButtonContent(UI_TEXT.thankfulBibleBtn, state.langMode));
      bibleBtn.addEventListener("click", () => {
        unlockAudio();
        applyAction(state, { type: "OPEN_THANKFUL_BIBLE" });
        syncAll(true);
      });
      destRow.appendChild(bibleBtn);
      stack.appendChild(destRow);

      // Compact controls row: Auto-read, Reduced Motion, Replay Opening
      const utilRow = document.createElement("div");
      utilRow.className = "seg-row";
      if (narration.isSupported()) {
        const autoBtn = document.createElement("button");
        autoBtn.type = "button";
        autoBtn.className = "ghost-btn";
        autoBtn.appendChild(
          makeDualButtonContent(state.autoRead ? UI_TEXT.autoReadOn : UI_TEXT.autoReadOff, state.langMode)
        );
        autoBtn.addEventListener("click", () => {
          unlockAudio();
          applyAction(state, { type: "TOGGLE_AUTO_READ" });
          syncAll(true);
        });
        utilRow.appendChild(autoBtn);
      }
      const motionBtn = document.createElement("button");
      motionBtn.type = "button";
      motionBtn.className = "ghost-btn";
      motionBtn.appendChild(
        makeDualButtonContent(state.reducedMotion ? UI_TEXT.reducedMotionOn : UI_TEXT.reducedMotionOff, state.langMode)
      );
      motionBtn.addEventListener("click", () => {
        unlockAudio();
        applyAction(state, { type: "TOGGLE_REDUCED_MOTION" });
        syncAll(true);
      });
      utilRow.appendChild(motionBtn);

      const replayOpenBtn = document.createElement("button");
      replayOpenBtn.type = "button";
      replayOpenBtn.className = "ghost-btn";
      replayOpenBtn.appendChild(makeDualButtonContent(UI_TEXT.replayOpeningBtn, state.langMode));
      replayOpenBtn.addEventListener("click", () => {
        unlockAudio();
        applyAction(state, { type: "REPLAY_OPENING" });
        syncAll(true);
      });
      utilRow.appendChild(replayOpenBtn);
      stack.appendChild(utilRow);

      const easterHint = document.createElement("div");
      easterHint.className = "deck-note";
      easterHint.textContent = formatLocalized(UI_TEXT.easterHint, state.langMode, " / ");
      stack.appendChild(easterHint);

      controlDeck.appendChild(stack);
      return;
    }

    if (state.phase === "music_room") {
      const modeRow = document.createElement("div");
      modeRow.className = "seg-row";
      const modes: { id: "learn" | "free_play" | "listen" | "sing_along"; text: LocalizedText }[] = [
        { id: "learn", text: UI_TEXT.musicModeLearn },
        { id: "free_play", text: UI_TEXT.musicModeFree },
        { id: "listen", text: UI_TEXT.musicModeListen },
        { id: "sing_along", text: UI_TEXT.musicModeSing }
      ];
      for (let i = 0; i < modes.length; i++) {
        const m = modes[i];
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "seg-btn" + (state.musicRoom.mode === m.id ? " active" : "");
        btn.appendChild(makeDualButtonContent(m.text, state.langMode));
        btn.addEventListener("click", () => {
          unlockAudio();
          applyAction(state, { type: "SET_MUSIC_ROOM_MODE", mode: m.id });
          syncAll(true);
        });
        modeRow.appendChild(btn);
      }
      stack.appendChild(modeRow);

      const songRow = document.createElement("div");
      songRow.className = "seg-row";
      for (let i = 0; i < HYMN_SCORES.length; i++) {
        const song = HYMN_SCORES[i];
        const sBtn = document.createElement("button");
        sBtn.type = "button";
        sBtn.className = "seg-btn" + (state.musicRoom.songId === song.id ? " active" : "");
        sBtn.textContent = formatPrimary(song.title, state.langMode).split(" ").slice(0, 2).join(" ");
        sBtn.addEventListener("click", () => {
          unlockAudio();
          applyAction(state, { type: "SET_MUSIC_ROOM_MODE", mode: state.musicRoom.mode, songId: song.id });
          syncAll(true);
        });
        songRow.appendChild(sBtn);
      }
      stack.appendChild(songRow);

      const curSong = getHymnScore(state.musicRoom.songId);
      if (state.musicRoom.mode === "sing_along" || state.musicRoom.mode === "listen") {
        const lyricCard = document.createElement("div");
        lyricCard.className = "verse-card";
        lyricCard.appendChild(makeBilingualBlock(curSong.lyricsPublicDomain, state.langMode, "verse-main", "verse-sub"));
        stack.appendChild(lyricCard);
      }

      const harpGrid = document.createElement("div");
      harpGrid.className = "harp-grid eight-keys";
      for (let i = 0; i < HARP_FULL_SPECS.length; i++) {
        const spec = HARP_FULL_SPECS[i];
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "harp-btn";
        btn.style.background = spec.color;
        const noteSpan = document.createElement("span");
        noteSpan.className = "harp-note";
        noteSpan.textContent = spec.noteLabel;
        const keySpan = document.createElement("span");
        keySpan.className = "harp-key";
        keySpan.textContent = spec.keyHint;
        btn.appendChild(noteSpan);
        btn.appendChild(keySpan);
        btn.addEventListener("pointerdown", () => {
          unlockAudio();
          applyAction(state, { type: "PLUCK_MUSIC_ROOM_STRING", stringIndex: spec.index });
          syncAll(false);
        });
        harpGrid.appendChild(btn);
      }
      stack.appendChild(harpGrid);

      const ctrlRow = document.createElement("div");
      ctrlRow.className = "seg-row";
      const playBtn = document.createElement("button");
      playBtn.type = "button";
      playBtn.className = "secondary-btn";
      playBtn.textContent = state.musicRoom.playing ? "Pause" : "Play Song";
      playBtn.addEventListener("click", () => {
        unlockAudio();
        applyAction(state, { type: "TOGGLE_MUSIC_ROOM_PLAY" });
        syncAll(true);
      });
      const backBtn = document.createElement("button");
      backBtn.type = "button";
      backBtn.className = "ghost-btn";
      backBtn.appendChild(makeDualButtonContent(UI_TEXT.backMenuBtn, state.langMode));
      backBtn.addEventListener("click", () => {
        unlockAudio();
        applyAction(state, { type: "RETURN_TO_MENU" });
        syncAll(true);
      });
      ctrlRow.appendChild(playBtn);
      ctrlRow.appendChild(backBtn);
      stack.appendChild(ctrlRow);
      controlDeck.appendChild(stack);
      return;
    }

    if (state.phase === "thankful_bible") {
      const tabRow = document.createElement("div");
      tabRow.className = "seg-row";
      const tabs: { id: "stories" | "verses" | "songs" | "kindness"; label: LocalizedText }[] = [
        { id: "stories", label: UI_TEXT.bibleTabStories },
        { id: "verses", label: UI_TEXT.bibleTabVerses },
        { id: "songs", label: UI_TEXT.bibleTabSongs },
        { id: "kindness", label: UI_TEXT.bibleTabKindness }
      ];
      for (let i = 0; i < tabs.length; i++) {
        const t = tabs[i];
        const tBtn = document.createElement("button");
        tBtn.type = "button";
        tBtn.className = "seg-btn" + (state.thankfulBible.tab === t.id ? " active" : "");
        tBtn.appendChild(makeDualButtonContent(t.label, state.langMode));
        tBtn.addEventListener("click", () => {
          unlockAudio();
          applyAction(state, { type: "SET_THANKFUL_BIBLE_TAB", tab: t.id });
          syncAll(true);
        });
        tabRow.appendChild(tBtn);
      }
      stack.appendChild(tabRow);

      const curTab = state.thankfulBible.tab;
      const unlockedVerses = state.savedVerses.length > 0 ? state.savedVerses : state.unlockedVerses;

      if (curTab === "stories") {
        if (state.unlockedStories.length === 0) {
          const hint = document.createElement("div");
          hint.className = "deck-note";
          hint.textContent = formatLocalized(UI_TEXT.bibleLockedHint, state.langMode, " | ");
          stack.appendChild(hint);
        }
        for (let i = 0; i < STAGE_SEQUENCE.length; i++) {
          const sId = STAGE_SEQUENCE[i];
          const unlocked = state.unlockedStories.indexOf(sId) >= 0;
          const card = document.createElement("div");
          card.className = "verse-card";
          const best = state.bestScores[sId];
          const refEl = document.createElement("div");
          refEl.className = "verse-ref";
          refEl.textContent =
            formatPrimary(STAGE_TEXT[sId].title, state.langMode) +
            (unlocked && best
              ? " (" + formatPrimary(UI_TEXT.bibleBestLabel, state.langMode) + ": " + String(best.stars) + "* / " + String(best.score) + ")"
              : " (" + formatPrimary(UI_TEXT.bibleLockedBadge, state.langMode) + ")");
          card.appendChild(refEl);
          if (unlocked) {
            card.appendChild(makeBilingualBlock(STAGE_TEXT[sId].story, state.langMode, "verse-main", "verse-sub"));
          }
          stack.appendChild(card);
        }
      } else if (curTab === "verses") {
        for (let i = 0; i < VERSE_ORDER.length; i++) {
          const vId = VERSE_ORDER[i];
          const v = getVerseById(vId);
          const unlocked = unlockedVerses.indexOf(vId) >= 0;
          const card = document.createElement("div");
          card.className = "verse-card";
          const refEl = document.createElement("div");
          refEl.className = "verse-ref";
          refEl.textContent =
            formatLocalized(v.reference, state.langMode, " | ") +
            (unlocked ? "" : " (" + formatPrimary(UI_TEXT.bibleLockedBadge, state.langMode) + ")");
          card.appendChild(refEl);
          if (unlocked) {
            card.appendChild(makeBilingualBlock(v.text, state.langMode, "verse-main", "verse-sub"));
            if (narration.isSupported()) {
              const rBtn = document.createElement("button");
              rBtn.type = "button";
              rBtn.className = "ghost-btn";
              rBtn.appendChild(makeDualButtonContent(UI_TEXT.listenBtn, state.langMode));
              rBtn.addEventListener("click", () => {
                unlockAudio();
                narration.speakCue({ id: "bible_verse_" + vId, speaker: "scripture", text: v.text }, state.langMode);
              });
              card.appendChild(rBtn);
            }
          }
          stack.appendChild(card);
        }
      } else if (curTab === "songs") {
        for (let i = 0; i < HYMN_SCORES.length; i++) {
          const song = HYMN_SCORES[i];
          const unlocked = state.unlockedSongs.indexOf(song.id) >= 0;
          const card = document.createElement("div");
          card.className = "verse-card";
          const refEl = document.createElement("div");
          refEl.className = "verse-ref";
          refEl.textContent =
            formatLocalized(song.title, state.langMode, " | ") +
            (unlocked ? " (" + String(song.tempoBpm) + " BPM)" : " (" + formatPrimary(UI_TEXT.bibleLockedBadge, state.langMode) + ")");
          card.appendChild(refEl);
          if (unlocked) {
            card.appendChild(makeBilingualBlock(song.lyricsPublicDomain, state.langMode, "verse-main", "verse-sub"));
            const openSongBtn = document.createElement("button");
            openSongBtn.type = "button";
            openSongBtn.className = "secondary-btn";
            openSongBtn.appendChild(makeDualButtonContent(UI_TEXT.biblePlayInMusicRoom, state.langMode));
            openSongBtn.addEventListener("click", () => {
              unlockAudio();
              applyAction(state, { type: "OPEN_MUSIC_ROOM", songId: song.id });
              syncAll(true);
            });
            card.appendChild(openSongBtn);
          }
          stack.appendChild(card);
        }
      } else {
        for (let i = 0; i < KINDNESS_IDEAS.length; i++) {
          const card = document.createElement("div");
          card.className = "verse-card";
          card.appendChild(makeBilingualBlock(KINDNESS_IDEAS[i], state.langMode, "verse-main", "verse-sub"));
          stack.appendChild(card);
        }
      }

      const privNote = document.createElement("div");
      privNote.className = "deck-note";
      privNote.textContent = formatLocalized(UI_TEXT.biblePrivacyNote, state.langMode, " / ");
      stack.appendChild(privNote);

      if (state.thankfulBible.confirmReset) {
        const warnCard = document.createElement("div");
        warnCard.className = "story-card";
        warnCard.appendChild(makeBilingualBlock(UI_TEXT.bibleResetPrompt, state.langMode));
        stack.appendChild(warnCard);

        const cRow = document.createElement("div");
        cRow.className = "seg-row";
        const confirmBtn = document.createElement("button");
        confirmBtn.type = "button";
        confirmBtn.className = "secondary-btn";
        confirmBtn.appendChild(makeDualButtonContent(UI_TEXT.resetConfirmBtn, state.langMode));
        confirmBtn.addEventListener("click", () => {
          unlockAudio();
          resetSavedProgress();
          draftAuthor = "";
          draftPrayer = "";
          cachedPostcardCanvas = null;
          applyAction(state, { type: "CONFIRM_PROGRESS_RESET" });
          lastSavedJson = JSON.stringify(extractSavedProgress(state));
          syncAll(true);
        });
        const cancelBtn = document.createElement("button");
        cancelBtn.type = "button";
        cancelBtn.className = "ghost-btn";
        cancelBtn.appendChild(makeDualButtonContent(UI_TEXT.resetCancelBtn, state.langMode));
        cancelBtn.addEventListener("click", () => {
          unlockAudio();
          applyAction(state, { type: "CANCEL_PROGRESS_RESET" });
          syncAll(true);
        });
        cRow.appendChild(confirmBtn);
        cRow.appendChild(cancelBtn);
        stack.appendChild(cRow);
      } else {
        const actRow = document.createElement("div");
        actRow.className = "seg-row";
        const resetBtn = document.createElement("button");
        resetBtn.type = "button";
        resetBtn.className = "ghost-btn";
        resetBtn.appendChild(makeDualButtonContent(UI_TEXT.resetProgressBtn, state.langMode));
        resetBtn.addEventListener("click", () => {
          unlockAudio();
          applyAction(state, { type: "REQUEST_PROGRESS_RESET" });
          syncAll(true);
        });
        const backBtn = document.createElement("button");
        backBtn.type = "button";
        backBtn.className = "primary-btn";
        backBtn.appendChild(makeDualButtonContent(UI_TEXT.backMenuBtn, state.langMode));
        backBtn.addEventListener("click", () => {
          unlockAudio();
          narration.stop();
          applyAction(state, { type: "RETURN_TO_MENU" });
          syncAll(true);
        });
        actRow.appendChild(resetBtn);
        actRow.appendChild(backBtn);
        stack.appendChild(actRow);
      }

      controlDeck.appendChild(stack);
      return;
    }

    if (state.phase === "pass_banner") {
      stack.classList.add("center-stack");
      const badge = document.createElement("div");
      badge.className = "pass-badge";
      badge.textContent =
        formatPrimary(UI_TEXT.passTitlePrefix, state.langMode) +
        " " +
        formatPrimary(UI_TEXT.friendPrefix, state.langMode) +
        " " +
        String(state.activePlayerIndex + 1) +
        "!";
      stack.appendChild(badge);

      const readyBtn = document.createElement("button");
      readyBtn.type = "button";
      readyBtn.className = "primary-btn giant-btn";
      readyBtn.appendChild(makeDualButtonContent(UI_TEXT.readyBtn, state.langMode));
      readyBtn.addEventListener("click", () => {
        unlockAudio();
        applyAction(state, { type: "CONFIRM_PASS" });
        syncAll(true);
        maybeAutoRead();
      });
      stack.appendChild(readyBtn);
      controlDeck.appendChild(stack);
      return;
    }

    if (state.phase === "stage_intro") {
      const stageId = STAGE_SEQUENCE[state.stageIndex];
      const card = document.createElement("div");
      card.className = "story-card";
      card.appendChild(makeBilingualBlock(STAGE_TEXT[stageId].story, state.langMode));
      stack.appendChild(card);

      if (narration.isSupported()) {
        const listenBtn = document.createElement("button");
        listenBtn.type = "button";
        listenBtn.className = "secondary-btn";
        listenBtn.appendChild(makeDualButtonContent(UI_TEXT.listenBtn, state.langMode));
        listenBtn.addEventListener("click", () => speakCurrentScreen());
        stack.appendChild(listenBtn);
      }

      const goBtn = document.createElement("button");
      goBtn.type = "button";
      goBtn.className = "primary-btn big-btn";
      goBtn.appendChild(makeDualButtonContent(UI_TEXT.beginStageBtn, state.langMode));
      goBtn.addEventListener("click", () => {
        unlockAudio();
        narration.stop();
        applyAction(state, { type: "BEGIN_STAGE" });
        syncAll(true);
      });
      stack.appendChild(goBtn);
      controlDeck.appendChild(stack);
      return;
    }

    if (state.phase === "stage_play" && state.stageState) {
      if (state.stageState.kind === "loaves_and_fish") {
        const s = state.stageState;
        if (s.subPhase === "story_intro") {
          const card = document.createElement("div");
          card.className = "story-card";
          card.appendChild(makeBilingualBlock(UI_TEXT.s1IntroNarration, state.langMode));
          stack.appendChild(card);

          if (narration.isSupported()) {
            const listenBtn = document.createElement("button");
            listenBtn.type = "button";
            listenBtn.className = "secondary-btn";
            listenBtn.appendChild(makeDualButtonContent(UI_TEXT.listenBtn, state.langMode));
            listenBtn.addEventListener("click", () => speakCurrentScreen());
            stack.appendChild(listenBtn);
          }

          const contBtn = document.createElement("button");
          contBtn.type = "button";
          contBtn.className = "primary-btn big-btn";
          contBtn.appendChild(makeDualButtonContent(UI_TEXT.continueBtn, state.langMode));
          contBtn.addEventListener("click", () => {
            unlockAudio();
            narration.stop();
            applyAction(state, { type: "LOAVES_ADVANCE_INTRO" });
            syncAll(true);
          });
          stack.appendChild(contBtn);
          controlDeck.appendChild(stack);
          return;
        }

        if (s.subPhase === "collect_food") {
          const hint = document.createElement("div");
          hint.className = "story-card";
          hint.appendChild(makeBilingualBlock(UI_TEXT.s1FindHint, state.langMode));
          stack.appendChild(hint);

          const grid = document.createElement("div");
          grid.className = "food-grid";
          for (let i = 0; i < s.foodItems.length; i++) {
            const item = s.foodItems[i];
            const btn = document.createElement("button");
            btn.type = "button";
            btn.disabled = item.collected;
            btn.className = "food-btn" + (item.collected ? " collected" : "");
            const ic = document.createElement("canvas");
            ic.width = 24;
            ic.height = 24;
            const ictx = ic.getContext("2d");
            if (ictx) {
              drawTileIcon(ictx, item.kind === "loaf" ? "bread" : "fish", 12, 12, 20);
            }
            btn.appendChild(ic);
            const lbl = document.createElement("span");
            lbl.textContent =
              item.kind === "loaf"
                ? formatPrimary(UI_TEXT.s1BreadUnit, state.langMode) + " " + String(item.variantIndex + 1)
                : formatPrimary(UI_TEXT.s1FishUnit, state.langMode) + " " + String(item.variantIndex + 1);
            btn.appendChild(lbl);
            btn.addEventListener("click", () => {
              unlockAudio();
              applyAction(state, { type: "COLLECT_FOOD_ITEM", itemId: item.id });
              syncAll(true);
            });
            grid.appendChild(btn);
          }
          stack.appendChild(grid);
          controlDeck.appendChild(stack);
          return;
        }

        if (s.subPhase === "offer_basket") {
          const card = document.createElement("div");
          card.className = "story-card";
          card.appendChild(makeBilingualBlock(UI_TEXT.s1OfferHint, state.langMode));
          stack.appendChild(card);

          const offerBtn = document.createElement("button");
          offerBtn.type = "button";
          offerBtn.className = "primary-btn giant-btn";
          offerBtn.appendChild(makeDualButtonContent(UI_TEXT.s1OfferBtn, state.langMode));
          offerBtn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "OFFER_BASKET" });
            syncAll(true);
          });
          stack.appendChild(offerBtn);
          controlDeck.appendChild(stack);
          return;
        }

        if (s.subPhase === "give_thanks") {
          const card = document.createElement("div");
          card.className = "story-card";
          card.appendChild(makeBilingualBlock(UI_TEXT.s1ThanksNarration, state.langMode));
          stack.appendChild(card);

          const prayerCard = document.createElement("div");
          prayerCard.className = "verse-card";
          prayerCard.appendChild(makeBilingualBlock(UI_TEXT.s1PrayerFood, state.langMode, "verse-main", "verse-sub"));
          stack.appendChild(prayerCard);

          const prayBtn = document.createElement("button");
          prayBtn.type = "button";
          prayBtn.className = "primary-btn big-btn";
          prayBtn.appendChild(makeDualButtonContent(UI_TEXT.s1PrayBtn, state.langMode));
          prayBtn.addEventListener("click", () => {
            unlockAudio();
            narration.speakCue({ id: "prayer_food", speaker: "prayer", text: UI_TEXT.s1PrayerFood }, state.langMode);
            applyAction(state, { type: "PRAY_WITH_JESUS" });
            syncAll(true);
          });
          stack.appendChild(prayBtn);

          const listenSkipBtn = document.createElement("button");
          listenSkipBtn.type = "button";
          listenSkipBtn.className = "secondary-btn";
          listenSkipBtn.appendChild(makeDualButtonContent(UI_TEXT.s1SkipPrayBtn, state.langMode));
          listenSkipBtn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "SKIP_PRAYER_LISTEN" });
            syncAll(true);
          });
          stack.appendChild(listenSkipBtn);
          controlDeck.appendChild(stack);
          return;
        }

        if (s.subPhase === "share_food") {
          const track = document.createElement("div");
          track.className = "slide-track";
          track.appendChild(makeBilingualBlock(UI_TEXT.s1SlideHint, state.langMode));
          const updateTrackPointer = (ev: PointerEvent): void => {
            const rect = track.getBoundingClientRect();
            if (rect.width > 0) {
              activePointerXNorm = Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
            }
          };
          track.addEventListener("pointerdown", (ev) => {
            unlockAudio();
            try { track.setPointerCapture(ev.pointerId); } catch {}
            updateTrackPointer(ev);
          });
          track.addEventListener("pointermove", (ev) => {
            if (ev.buttons > 0 || ev.pointerType === "touch") updateTrackPointer(ev);
          });
          track.addEventListener("pointerup", () => { activePointerXNorm = null; });
          track.addEventListener("pointercancel", () => { activePointerXNorm = null; });
          stack.appendChild(track);

          const famRow = document.createElement("div");
          famRow.className = "seg-row";
          for (let i = 0; i < s.families.length; i++) {
            const fam = s.families[i];
            const fBtn = document.createElement("button");
            fBtn.type = "button";
            fBtn.className = "secondary-btn";
            fBtn.textContent = formatPrimary(UI_TEXT.s1DeliverBtn, state.langMode) + " " + String(i + 1) + " (" + String(fam.servedCount) + ")";
            fBtn.addEventListener("click", () => {
              unlockAudio();
              applyAction(state, { type: "DELIVER_TO_FAMILY", familyId: fam.id });
              syncAll(true);
            });
            famRow.appendChild(fBtn);
          }
          stack.appendChild(famRow);
          controlDeck.appendChild(stack);
          return;
        }

        if (s.subPhase === "gather_leftovers") {
          const card = document.createElement("div");
          card.className = "story-card";
          card.appendChild(makeBilingualBlock(UI_TEXT.s1GatherHint, state.langMode));
          stack.appendChild(card);

          const row = document.createElement("div");
          row.className = "seg-row";
          for (let i = 0; i < s.leftoverGroups.length; i++) {
            const grp = s.leftoverGroups[i];
            const btn = document.createElement("button");
            btn.type = "button";
            btn.disabled = grp.collected;
            btn.className = "primary-btn";
            btn.textContent = grp.collected
              ? "4/4"
              : formatPrimary(UI_TEXT.s1GatherBtn, state.langMode) + " +" + String(grp.basketsValue);
            btn.addEventListener("click", () => {
              unlockAudio();
              applyAction(state, { type: "COLLECT_LEFTOVER", groupId: grp.id });
              syncAll(true);
            });
            row.appendChild(btn);
          }
          stack.appendChild(row);
          controlDeck.appendChild(stack);
          return;
        }

        if (s.subPhase === "reveal_miracle") {
          const card = document.createElement("div");
          card.className = "story-card";
          card.appendChild(makeBilingualBlock(UI_TEXT.s1RevealNarration, state.langMode));
          stack.appendChild(card);

          const contBtn = document.createElement("button");
          contBtn.type = "button";
          contBtn.className = "primary-btn big-btn";
          contBtn.appendChild(makeDualButtonContent(UI_TEXT.continueBtn, state.langMode));
          contBtn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "ADVANCE_LOAVES_REVEAL" });
            syncAll(true);
          });
          stack.appendChild(contBtn);
          controlDeck.appendChild(stack);
          return;
        }

        // reflection
        const john = getVerseById("john_6_11");
        const verseCard = document.createElement("div");
        verseCard.className = "verse-card";
        const ref = document.createElement("div");
        ref.className = "verse-ref";
        ref.textContent = formatLocalized(john.reference, state.langMode, " | ");
        verseCard.appendChild(ref);
        verseCard.appendChild(makeBilingualBlock(john.text, state.langMode, "verse-main", "verse-sub"));
        stack.appendChild(verseCard);

        const qCard = document.createElement("div");
        qCard.className = "prompt-card";
        qCard.appendChild(makeBilingualBlock(UI_TEXT.s1ShareTodayQ, state.langMode));
        stack.appendChild(qCard);

        const btnRow = document.createElement("div");
        btnRow.className = "seg-row";
        const replayBtn = document.createElement("button");
        replayBtn.type = "button";
        replayBtn.className = "ghost-btn";
        replayBtn.appendChild(makeDualButtonContent(UI_TEXT.s1ReplayStageBtn, state.langMode));
        replayBtn.addEventListener("click", () => {
          unlockAudio();
          applyAction(state, { type: "REPLAY_STAGE_1" });
          syncAll(true);
        });
        const finishBtn = document.createElement("button");
        finishBtn.type = "button";
        finishBtn.className = "primary-btn";
        finishBtn.appendChild(makeDualButtonContent(UI_TEXT.nextStageBtn, state.langMode));
        finishBtn.addEventListener("click", () => {
          unlockAudio();
          applyAction(state, { type: "ADVANCE_LOAVES_REVEAL" });
          syncAll(true);
          maybeAutoRead();
        });
        btnRow.appendChild(replayBtn);
        btnRow.appendChild(finishBtn);
        stack.appendChild(btnRow);
        controlDeck.appendChild(stack);
        return;
      }

      if (state.stageState.kind === "run_back_to_jesus") {
        const rb = state.stageState;
        if (rb.subPhase === "turn_decision") {
          const note = document.createElement("div");
          note.className = "story-card";
          note.appendChild(makeBilingualBlock(UI_TEXT.s2TurnPrompt, state.langMode));
          stack.appendChild(note);
          const turnBtn = document.createElement("button");
          turnBtn.type = "button";
          turnBtn.className = "primary-btn giant-btn pulse-btn";
          turnBtn.appendChild(makeDualButtonContent(UI_TEXT.s2TurnBtn, state.langMode));
          turnBtn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "RUNBACK_TURN_AROUND" });
            syncAll(true);
          });
          stack.appendChild(turnBtn);

          const watchBtn = document.createElement("button");
          watchBtn.type = "button";
          watchBtn.className = "ghost-btn";
          watchBtn.appendChild(makeDualButtonContent(UI_TEXT.s2WatchBtn, state.langMode));
          watchBtn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "RUNBACK_WATCH_STORY" });
            syncAll(true);
          });
          stack.appendChild(watchBtn);
        } else if (rb.subPhase === "return_walk") {
          const note = document.createElement("div");
          note.className = "story-card";
          note.appendChild(makeBilingualBlock(UI_TEXT.s2FootprintPrompt, state.langMode));
          stack.appendChild(note);
          const stepBtn = document.createElement("button");
          stepBtn.type = "button";
          stepBtn.className = "primary-btn giant-btn";
          stepBtn.appendChild(makeDualButtonContent(UI_TEXT.s2FootprintBtn, state.langMode));
          stepBtn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "RUNBACK_STEP_FOOTPRINT" });
            syncAll(true);
          });
          stack.appendChild(stepBtn);
        } else if (rb.subPhase === "bow_scripture") {
          const luke = getVerseById("luke_17_15_16");
          const vCard = document.createElement("div");
          vCard.className = "verse-card";
          const refEl = document.createElement("div");
          refEl.className = "verse-ref";
          refEl.textContent = formatLocalized(luke.reference, state.langMode, " | ");
          vCard.appendChild(refEl);
          vCard.appendChild(makeBilingualBlock(luke.text, state.langMode, "verse-main", "verse-sub"));
          stack.appendChild(vCard);

          const note = document.createElement("div");
          note.className = "prompt-card";
          note.appendChild(makeBilingualBlock(UI_TEXT.s2BowPrompt, state.langMode));
          stack.appendChild(note);

          const row = document.createElement("div");
          row.className = "seg-row";
          const replayBtn = document.createElement("button");
          replayBtn.type = "button";
          replayBtn.className = "ghost-btn";
          replayBtn.appendChild(makeDualButtonContent(UI_TEXT.s2ReplayBtn, state.langMode));
          replayBtn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "REPLAY_STAGE_2" });
            syncAll(true);
          });
          const contBtn = document.createElement("button");
          contBtn.type = "button";
          contBtn.className = "primary-btn";
          contBtn.appendChild(makeDualButtonContent(UI_TEXT.continueBtn, state.langMode));
          contBtn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "RUNBACK_FINISH_BOW" });
            syncAll(true);
          });
          row.appendChild(replayBtn);
          row.appendChild(contBtn);
          stack.appendChild(row);
        } else {
          if (rb.healedOnRoad) {
            const healedBanner = document.createElement("div");
            healedBanner.className = "deck-note";
            healedBanner.textContent = formatPrimary(UI_TEXT.s2HealedNote, state.langMode);
            stack.appendChild(healedBanner);
          }
          const laneRow = document.createElement("div");
          laneRow.className = "seg-row";
          const lanes: { idx: 0 | 1 | 2; text: LocalizedText }[] = [
            { idx: 0, text: UI_TEXT.s2LaneLeft },
            { idx: 1, text: UI_TEXT.s2LaneMid },
            { idx: 2, text: UI_TEXT.s2LaneRight }
          ];
          for (let i = 0; i < lanes.length; i++) {
            const ln = lanes[i];
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "primary-btn lane-btn";
            btn.appendChild(makeDualButtonContent(ln.text, state.langMode));
            btn.addEventListener("pointerdown", () => {
              unlockAudio();
              pendingLanePick = ln.idx;
            });
            laneRow.appendChild(btn);
          }
          stack.appendChild(laneRow);
        }
        controlDeck.appendChild(stack);
        return;
      }

      if (state.stageState.kind === "david_harp") {
        const hs = state.stageState;
        if (hs.subPhase === "david_pasture") {
          const card = document.createElement("div");
          card.className = "story-card";
          card.appendChild(makeBilingualBlock(UI_TEXT.s3PastureNote, state.langMode));
          stack.appendChild(card);
          const nextBtn = document.createElement("button");
          nextBtn.type = "button";
          nextBtn.className = "primary-btn big-btn";
          nextBtn.appendChild(makeDualButtonContent(UI_TEXT.s3TurnTodayBtn, state.langMode));
          nextBtn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "HARP_BEGIN_TODAY" });
            syncAll(true);
          });
          stack.appendChild(nextBtn);
          controlDeck.appendChild(stack);
          return;
        }
        if (hs.subPhase === "page_to_today") {
          const ps = getVerseById("psalm_100_4");
          const card = document.createElement("div");
          card.className = "verse-card";
          card.appendChild(makeBilingualBlock(ps.text, state.langMode, "verse-main", "verse-sub"));
          stack.appendChild(card);
          const playBtn = document.createElement("button");
          playBtn.type = "button";
          playBtn.className = "primary-btn big-btn";
          playBtn.appendChild(makeDualButtonContent(UI_TEXT.beginStageBtn, state.langMode));
          playBtn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "HARP_START_SONG" });
            syncAll(true);
          });
          stack.appendChild(playBtn);
          controlDeck.appendChild(stack);
          return;
        }

        const hint = document.createElement("div");
        hint.className = "deck-note";
        hint.textContent = formatLocalized(UI_TEXT.sHarpHint, state.langMode, " / ");
        stack.appendChild(hint);

        const specs = state.ageMode === "explorer" ? HARP_STRING_SPECS : HARP_FULL_SPECS;
        const harpRow = document.createElement("div");
        harpRow.className = "harp-grid" + (specs.length > 4 ? " eight-keys" : "");
        for (let i = 0; i < specs.length; i++) {
          const spec = specs[i];
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "harp-btn";
          btn.dataset.harpString = String(spec.index);
          btn.style.background = spec.color;
          const noteSpan = document.createElement("span");
          noteSpan.className = "harp-note";
          noteSpan.textContent = spec.noteLabel;
          const keySpan = document.createElement("span");
          keySpan.className = "harp-key";
          keySpan.textContent = spec.keyHint;
          btn.appendChild(noteSpan);
          btn.appendChild(keySpan);
          btn.addEventListener("pointerdown", () => {
            unlockAudio();
            pendingHarpString = spec.index;
          });
          harpRow.appendChild(btn);
        }
        stack.appendChild(harpRow);

        const bgBtn = document.createElement("button");
        bgBtn.type = "button";
        bgBtn.className = "ghost-btn";
        bgBtn.appendChild(
          makeDualButtonContent(state.harpMusic ? UI_TEXT.harpMusicOn : UI_TEXT.harpMusicOff, state.langMode)
        );
        bgBtn.addEventListener("click", () => {
          unlockAudio();
          applyAction(state, { type: "TOGGLE_HARP_MUSIC" });
          syncAll(true);
        });
        stack.appendChild(bgBtn);

        controlDeck.appendChild(stack);
        return;
      }

      const vb = state.stageState;
      if (vb.subPhase === "listen_reveal") {
        const verseId = vb.verseQueue[vb.verseCursor];
        const tiles = getVerseTiles(verseId, state.ageMode);
        const prompt = document.createElement("div");
        prompt.className = "story-card";
        prompt.appendChild(makeBilingualBlock(UI_TEXT.s4ListenPrompt, state.langMode));
        stack.appendChild(prompt);

        const curTile = tiles[Math.min(tiles.length - 1, Math.max(0, vb.revealedCueCount - 1))];
        if (curTile) {
          const phraseCard = document.createElement("div");
          phraseCard.className = "verse-card";
          phraseCard.appendChild(makeBilingualBlock(curTile.text, state.langMode, "verse-main", "verse-sub"));
          stack.appendChild(phraseCard);
        }

        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "primary-btn big-btn";
        nextBtn.appendChild(
          makeDualButtonContent(
            vb.revealedCueCount < tiles.length ? UI_TEXT.s4NextCueBtn : UI_TEXT.beginStageBtn,
            state.langMode
          )
        );
        nextBtn.addEventListener("click", () => {
          unlockAudio();
          const nextIdx = Math.min(tiles.length - 1, vb.revealedCueCount);
          if (vb.revealedCueCount < tiles.length && tiles[nextIdx]) {
            narration.speakCue({ id: tiles[nextIdx].id, speaker: "scripture", text: tiles[nextIdx].text }, state.langMode);
          }
          applyAction(state, { type: "VERSE_ADVANCE_CUE" });
          syncAll(true);
        });
        stack.appendChild(nextBtn);
        controlDeck.appendChild(stack);
        return;
      }

      if (vb.subPhase === "daily_life") {
        const sc = DAILY_LIFE_SCENARIOS[vb.dailyScenarioIndex % DAILY_LIFE_SCENARIOS.length];
        const card = document.createElement("div");
        card.className = "story-card";
        const kicker = document.createElement("div");
        kicker.className = "verse-ref";
        kicker.textContent = formatLocalized(UI_TEXT.s4DailyTitle, state.langMode, " | ");
        card.appendChild(kicker);
        card.appendChild(makeBilingualBlock(sc.prompt, state.langMode));
        stack.appendChild(card);

        if (sc.isHardDay) {
          const hardNote = document.createElement("div");
          hardNote.className = "deck-note";
          hardNote.textContent = formatPrimary(UI_TEXT.s4HardDayPrompt, state.langMode);
          stack.appendChild(hardNote);
        }

        const doneBtn = document.createElement("button");
        doneBtn.type = "button";
        doneBtn.className = "primary-btn big-btn";
        doneBtn.appendChild(makeDualButtonContent(UI_TEXT.continueBtn, state.langMode));
        doneBtn.addEventListener("click", () => {
          unlockAudio();
          applyAction(state, { type: "CHOOSE_DAILY_REFLECTION" });
          syncAll(true);
        });
        stack.appendChild(doneBtn);
        controlDeck.appendChild(stack);
        return;
      }

      if (vb.subPhase === "quiz") {
        const qId = vb.quizQueue[vb.quizCursor];
        const q = QUIZ_QUESTIONS[qId];
        if (q) {
          const qCard = document.createElement("div");
          qCard.className = "story-card";
          qCard.appendChild(makeBilingualBlock(q.question, state.langMode));
          stack.appendChild(qCard);

          if (vb.quizFeedback === "retry") {
            const fb = document.createElement("div");
            fb.className = "deck-note retry-note";
            fb.textContent = formatLocalized(UI_TEXT.s3QuizRetry, state.langMode, " / ");
            stack.appendChild(fb);
          }

          for (let i = 0; i < q.choices.length; i++) {
            const choiceIdx = i;
            const cBtn = document.createElement("button");
            cBtn.type = "button";
            cBtn.className = "choice-btn";
            cBtn.appendChild(makeDualButtonContent(q.choices[i], state.langMode));
            cBtn.addEventListener("click", () => {
              unlockAudio();
              if (choiceIdx === q.correctIndex) {
                narration.speakCue({ id: q.id, speaker: "narrator", text: q.encouragement }, state.langMode);
              }
              applyAction(state, { type: "ANSWER_QUIZ", choiceIndex: choiceIdx });
              syncAll(true);
            });
            stack.appendChild(cBtn);
          }
        }
        controlDeck.appendChild(stack);
        return;
      }

      const hint = document.createElement("div");
      hint.className = "deck-note" + (vb.wrongShakeWasDecoy && vb.wrongShakeTimer > 0 ? " retry-note" : "");
      hint.textContent =
        vb.wrongShakeWasDecoy && vb.wrongShakeTimer > 0
          ? formatLocalized(UI_TEXT.s3DecoyHint, state.langMode, " / ")
          : formatPrimary(UI_TEXT.s3Hint, state.langMode);
      stack.appendChild(hint);

      const verseId = vb.verseQueue[vb.verseCursor];
      const allTiles = getVerseTiles(verseId, state.ageMode);
      const decoyDef = getVerseDecoyTile(verseId, state.ageMode);
      const nextExpected = allTiles[vb.placedTileIds.length];

      const tileGrid = document.createElement("div");
      tileGrid.className = "tile-grid";
      for (let i = 0; i < vb.shuffledTileIds.length; i++) {
        const tid = vb.shuffledTileIds[i];
        const def =
          allTiles.find((t) => t.id === tid) ||
          (decoyDef && decoyDef.id === tid ? decoyDef : undefined);
        if (!def) {
          continue;
        }
        const alreadyPlaced = vb.placedTileIds.indexOf(tid) >= 0;
        const isExplorerHint =
          !alreadyPlaced && state.ageMode === "explorer" && nextExpected && nextExpected.id === tid;
        const isShaking = vb.wrongShakeTileId === tid && vb.wrongShakeTimer > 0;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.disabled = alreadyPlaced;
        btn.className =
          "tile-btn" +
          (alreadyPlaced ? " placed" : "") +
          (isExplorerHint ? " hint-glow" : "") +
          (isShaking ? " shake" : "");

        const iconCanvas = document.createElement("canvas");
        iconCanvas.width = 28;
        iconCanvas.height = 28;
        const ictx = iconCanvas.getContext("2d");
        if (ictx) {
          drawTileIcon(ictx, def.icon, 14, 14, 24);
        }
        btn.appendChild(iconCanvas);
        btn.appendChild(makeDualButtonContent(def.text, state.langMode));

        btn.addEventListener("click", () => {
          unlockAudio();
          narration.speakCue({ id: def.id, speaker: "scripture", text: def.text }, state.langMode);
          applyAction(state, { type: "TAP_VERSE_TILE", tileId: def.id });
          syncAll(true);
        });
        tileGrid.appendChild(btn);
      }
      stack.appendChild(tileGrid);
      controlDeck.appendChild(stack);
      return;
    }

    if (state.phase === "stage_complete") {
      const last = state.results[state.results.length - 1];
      const verse = getVerseById(last ? last.verseUnlocked : "john_6_11");

      const verseBox = document.createElement("div");
      verseBox.className = "verse-card";
      const refEl = document.createElement("div");
      refEl.className = "verse-ref";
      refEl.textContent = formatLocalized(verse.reference, state.langMode, " | ");
      verseBox.appendChild(refEl);
      verseBox.appendChild(makeBilingualBlock(verse.text, state.langMode, "verse-main", "verse-sub"));
      stack.appendChild(verseBox);

      if (narration.isSupported()) {
        const readBtn = document.createElement("button");
        readBtn.type = "button";
        readBtn.className = "secondary-btn";
        readBtn.appendChild(makeDualButtonContent(UI_TEXT.listenVerseBtn, state.langMode));
        readBtn.addEventListener("click", () => speakCurrentScreen());
        stack.appendChild(readBtn);
      }

      const hasMore = state.stageIndex + 1 < STAGE_SEQUENCE.length;
      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "primary-btn big-btn";
      nextBtn.appendChild(
        makeDualButtonContent(hasMore ? UI_TEXT.nextStageBtn : UI_TEXT.goPrayerBtn, state.langMode)
      );
      nextBtn.addEventListener("click", () => {
        unlockAudio();
        narration.stop();
        applyAction(state, { type: "NEXT_STAGE" });
        syncAll(true);
        maybeAutoRead();
      });
      stack.appendChild(nextBtn);
      controlDeck.appendChild(stack);
      return;
    }

    if (state.phase === "gospel_spread") {
      const slide = state.gospelSpread ? state.gospelSpread.slideIndex : 0;
      const slideTexts = [UI_TEXT.gospelSlide1, UI_TEXT.gospelSlide2, UI_TEXT.gospelSlide3];
      const card = document.createElement("div");
      card.className = "verse-card";
      const noteEl = document.createElement("div");
      noteEl.className = "verse-ref";
      noteEl.textContent = formatLocalized(UI_TEXT.gospelNote, state.langMode, " | ");
      card.appendChild(noteEl);
      card.appendChild(makeBilingualBlock(slideTexts[slide] || UI_TEXT.gospelSlide1, state.langMode, "verse-main", "verse-sub"));
      stack.appendChild(card);

      if (narration.isSupported()) {
        const readBtn = document.createElement("button");
        readBtn.type = "button";
        readBtn.className = "secondary-btn";
        readBtn.appendChild(makeDualButtonContent(UI_TEXT.listenBtn, state.langMode));
        readBtn.addEventListener("click", () => {
          unlockAudio();
          narration.speakCue(
            { id: "gospel_" + String(slide), speaker: "narrator", text: slideTexts[slide] || UI_TEXT.gospelSlide1 },
            state.langMode
          );
        });
        stack.appendChild(readBtn);
      }

      const navRow = document.createElement("div");
      navRow.className = "seg-row";
      if (slide > 0) {
        const prevBtn = document.createElement("button");
        prevBtn.type = "button";
        prevBtn.className = "ghost-btn";
        prevBtn.textContent = "<-";
        prevBtn.addEventListener("click", () => {
          unlockAudio();
          applyAction(state, { type: "GOSPEL_PREV_SLIDE" });
          syncAll(true);
        });
        navRow.appendChild(prevBtn);
      }
      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "primary-btn";
      nextBtn.appendChild(makeDualButtonContent(UI_TEXT.continueBtn, state.langMode));
      nextBtn.addEventListener("click", () => {
        unlockAudio();
        narration.stop();
        applyAction(state, { type: "GOSPEL_NEXT_SLIDE" });
        syncAll(true);
      });
      navRow.appendChild(nextBtn);
      stack.appendChild(navRow);
      controlDeck.appendChild(stack);
      return;
    }

    if (state.phase === "prayer_card") {
      const head = document.createElement("div");
      head.className = "gratitude-head";
      head.appendChild(makeBilingualBlock(UI_TEXT.prayerHeader, state.langMode));
      stack.appendChild(head);

      const colorRow = document.createElement("div");
      colorRow.className = "color-row";
      for (let i = 0; i < LEAF_COLOR_ORDER.length; i++) {
        const color = LEAF_COLOR_ORDER[i];
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "color-dot" + (selectedLeafColor === color ? " active" : "");
        dot.style.background = LEAF_COLORS[color].fill;
        dot.setAttribute("aria-label", color);
        dot.addEventListener("click", () => {
          selectedLeafColor = color;
          buildDeck(true);
        });
        colorRow.appendChild(dot);
      }
      const nameInput = document.createElement("input");
      nameInput.type = "text";
      nameInput.maxLength = 20;
      nameInput.className = "note-input name-input";
      nameInput.placeholder = formatPrimary(UI_TEXT.prayerNamePh, state.langMode);
      nameInput.value = draftAuthor;
      nameInput.addEventListener("input", () => {
        draftAuthor = nameInput.value;
      });
      colorRow.appendChild(nameInput);
      stack.appendChild(colorRow);

      const stickerGrid = document.createElement("div");
      stickerGrid.className = "sticker-grid";
      for (let i = 0; i < STICKER_PRESETS.length; i++) {
        const st = STICKER_PRESETS[i];
        const sBtn = document.createElement("button");
        sBtn.type = "button";
        sBtn.className = "sticker-btn" + (selectedSticker === st.id ? " active" : "");
        const ic = document.createElement("canvas");
        ic.width = 30;
        ic.height = 30;
        const ictx = ic.getContext("2d");
        if (ictx) {
          drawStickerIcon(ictx, st.id, 15, 15, 26);
        }
        sBtn.appendChild(ic);
        const lbl = document.createElement("span");
        lbl.textContent = formatPrimary(st.label, state.langMode);
        sBtn.appendChild(lbl);
        sBtn.addEventListener("click", () => {
          unlockAudio();
          selectedSticker = st.id;
          narration.speakCue({ id: st.id, speaker: "prayer", text: st.caption }, state.langMode);
          buildDeck(true);
        });
        stickerGrid.appendChild(sBtn);
      }
      stack.appendChild(stickerGrid);

      const noteInput = document.createElement("input");
      noteInput.type = "text";
      noteInput.maxLength = MAX_CUSTOM_NOTE_LEN;
      noteInput.className = "note-input";
      noteInput.placeholder = formatPrimary(UI_TEXT.prayerNotePh, state.langMode);
      noteInput.value = draftPrayer;
      noteInput.addEventListener("input", () => {
        draftPrayer = noteInput.value;
      });
      stack.appendChild(noteInput);

      const actionRow = document.createElement("div");
      actionRow.className = "seg-row";
      const hangBtn = document.createElement("button");
      hangBtn.type = "button";
      hangBtn.className = "secondary-btn";
      hangBtn.disabled = state.prayers.length >= MAX_PRAYERS;
      hangBtn.appendChild(makeDualButtonContent(UI_TEXT.hangPrayerBtn, state.langMode));
      hangBtn.addEventListener("click", () => {
        unlockAudio();
        applyAction(state, {
          type: "ADD_PRAYER",
          stickerId: selectedSticker,
          leafColor: selectedLeafColor,
          customMessage: draftPrayer,
          authorLabel: draftAuthor
        });
        draftPrayer = "";
        draftAuthor = "";
        syncAll(true);
      });

      const doneBtn = document.createElement("button");
      doneBtn.type = "button";
      doneBtn.className = "primary-btn";
      doneBtn.appendChild(
        makeDualButtonContent(
          state.prayers.length > 0 ? UI_TEXT.finishJourneyBtn : UI_TEXT.gardenSkipBtn,
          state.langMode
        )
      );
      doneBtn.addEventListener("click", () => {
        unlockAudio();
        draftAuthor = "";
        draftPrayer = "";
        cachedPostcardCanvas = null;
        if (state.directDestination) {
          narration.stop();
          applyAction(state, { type: "RETURN_TO_MENU" });
        } else {
          applyAction(state, { type: "FINISH_PRAYERS" });
        }
        syncAll(true);
        maybeAutoRead();
      });

      actionRow.appendChild(hangBtn);
      actionRow.appendChild(doneBtn);
      stack.appendChild(actionRow);

      const gardenUtilRow = document.createElement("div");
      gardenUtilRow.className = "seg-row";
      if (narration.isSupported()) {
        const listenSampleBtn = document.createElement("button");
        listenSampleBtn.type = "button";
        listenSampleBtn.className = "ghost-btn";
        listenSampleBtn.appendChild(makeDualButtonContent(UI_TEXT.gardenListenBtn, state.langMode));
        listenSampleBtn.addEventListener("click", () => {
          unlockAudio();
          narration.speakCue({ id: "prayer_close", speaker: "prayer", text: UI_TEXT.gardenSamplePrayer }, state.langMode);
        });
        gardenUtilRow.appendChild(listenSampleBtn);
      }
      if (narration.isSupported() && state.prayers.length > 0) {
        const readTreeBtn = document.createElement("button");
        readTreeBtn.type = "button";
        readTreeBtn.className = "ghost-btn";
        readTreeBtn.appendChild(makeDualButtonContent(UI_TEXT.readTreeBtn, state.langMode));
        readTreeBtn.addEventListener("click", () => {
          unlockAudio();
          const segs = buildPrayerTreeSegments(state.prayers, state.langMode);
          narration.speakSequence("prayer_tree", segs);
        });
        gardenUtilRow.appendChild(readTreeBtn);
      }
      if (state.directDestination) {
        const backBtn = document.createElement("button");
        backBtn.type = "button";
        backBtn.className = "ghost-btn";
        backBtn.appendChild(makeDualButtonContent(UI_TEXT.backMenuBtn, state.langMode));
        backBtn.addEventListener("click", () => {
          unlockAudio();
          narration.stop();
          draftAuthor = "";
          draftPrayer = "";
          cachedPostcardCanvas = null;
          applyAction(state, { type: "RETURN_TO_MENU" });
          syncAll(true);
        });
        gardenUtilRow.appendChild(backBtn);
      }
      if (gardenUtilRow.children.length > 0) {
        stack.appendChild(gardenUtilRow);
      }

      controlDeck.appendChild(stack);
      return;
    }

    // journey_finale
    const promptCard = document.createElement("div");
    promptCard.className = "prompt-card";
    const kicker = document.createElement("div");
    kicker.className = "prompt-kicker";
    kicker.textContent = formatLocalized(UI_TEXT.finaleKicker, state.langMode, " | ");
    promptCard.appendChild(kicker);
    promptCard.appendChild(
      makeBilingualBlock(getChurchPrompt(state.promptIndex), state.langMode, "prompt-text", "prompt-sub")
    );
    stack.appendChild(promptCard);

    if (narration.isSupported()) {
      const readBtn = document.createElement("button");
      readBtn.type = "button";
      readBtn.className = "secondary-btn";
      readBtn.appendChild(makeDualButtonContent(UI_TEXT.listenPrayerBtn, state.langMode));
      readBtn.addEventListener("click", () => speakCurrentScreen());
      stack.appendChild(readBtn);
    }

    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "primary-btn big-btn";
    saveBtn.appendChild(makeDualButtonContent(UI_TEXT.saveCardBtn, state.langMode));
    saveBtn.addEventListener("click", async () => {
      unlockAudio();
      cachedPostcardCanvas = renderPostcardCanvas(state);
      const res = await exportPostcard(cachedPostcardCanvas);
      if (modal && modalImg && modalStatus) {
        modalImg.src = res.dataUrl;
        if (res.method === "share") {
          modalStatus.textContent = formatLocalized(UI_TEXT.modalShared, state.langMode, " / ");
        } else if (res.method === "download") {
          modalStatus.textContent = formatLocalized(UI_TEXT.modalDownloaded, state.langMode, " / ");
        } else {
          modalStatus.textContent = formatLocalized(UI_TEXT.modalTipIos, state.langMode, " / ");
        }
        modal.classList.remove("hidden");
      }
    });
    stack.appendChild(saveBtn);

    const bottomRow = document.createElement("div");
    bottomRow.className = "seg-row";
    const shuffleBtn = document.createElement("button");
    shuffleBtn.type = "button";
    shuffleBtn.className = "ghost-btn";
    shuffleBtn.textContent = formatPrimary(UI_TEXT.newPromptBtn, state.langMode);
    shuffleBtn.addEventListener("click", () => {
      unlockAudio();
      applyAction(state, { type: "SHUFFLE_PROMPT" });
      syncAll(true);
    });

    const replayBtn = document.createElement("button");
    replayBtn.type = "button";
    replayBtn.className = "ghost-btn";
    replayBtn.textContent = formatPrimary(UI_TEXT.playAgainBtn, state.langMode);
    replayBtn.addEventListener("click", () => {
      unlockAudio();
      narration.stop();
      cachedPostcardCanvas = null;
      draftAuthor = "";
      draftPrayer = "";
      applyAction(state, { type: "PLAY_AGAIN" });
      syncAll(true);
    });

    bottomRow.appendChild(shuffleBtn);
    bottomRow.appendChild(replayBtn);
    stack.appendChild(bottomRow);
    controlDeck.appendChild(stack);
  }

  function flushSounds(): void {
    const sounds = drainSounds(state);
    for (let i = 0; i < sounds.length; i++) {
      audio.play(sounds[i]);
    }
  }

  function syncAudioState(): void {
    audio.setMuted(state.muted);
    narration.setMuted(state.muted);
    const visible = typeof document === "undefined" || document.visibilityState !== "hidden";
    syncSceneMusic(audio, state, visible);
  }

  function persistWhitelistedIfChanged(): void {
    const snap = extractSavedProgress(state);
    const json = JSON.stringify(snap);
    if (json !== lastSavedJson) {
      saveProgress(snap);
      lastSavedJson = json;
    }
  }

  function syncAll(forceDeck = false): void {
    persistWhitelistedIfChanged();
    syncAudioState();
    flushSounds();
    updateTopBar();
    updateHud();
    buildDeck(forceDeck);
    renderStageCanvas(stageCtx, state);
  }

  function bindLangBtn(btn: HTMLButtonElement | null, mode: LangMode): void {
    if (!btn) {
      return;
    }
    btn.addEventListener("click", () => {
      unlockAudio();
      narration.stop();
      applyAction(state, { type: "SET_LANG_MODE", langMode: mode });
      syncAll(true);
    });
  }
  bindLangBtn(langEnBtn, "en");
  bindLangBtn(langZhBtn, "zh");
  bindLangBtn(langDualBtn, "dual");

  if (muteBtn) {
    muteBtn.addEventListener("click", () => {
      unlockAudio();
      applyAction(state, { type: "TOGGLE_MUTE" });
      syncAll(true);
    });
  }

  if (hudListenBtn) {
    hudListenBtn.addEventListener("click", () => speakCurrentScreen());
  }

  if (modalCloseBtn && modal) {
    modalCloseBtn.addEventListener("click", () => {
      modal.classList.add("hidden");
    });
  }
  if (modalShareBtn && modalStatus) {
    modalShareBtn.addEventListener("click", async () => {
      if (!cachedPostcardCanvas) {
        cachedPostcardCanvas = renderPostcardCanvas(state);
      }
      const res = await exportPostcard(cachedPostcardCanvas);
      modalStatus.textContent =
        res.method === "share"
          ? formatLocalized(UI_TEXT.modalShared, state.langMode, " / ")
          : formatLocalized(UI_TEXT.modalTipIos, state.langMode, " / ");
    });
  }

  stageCanvas.addEventListener("pointerdown", (ev) => {
    unlockAudio();
    const { xNorm, yNorm } = canvasEventToNorm(stageCanvas, ev.clientX, ev.clientY);

    if (state.phase === "opening" && state.opening.step === "waiting_gesture") {
      applyAction(state, { type: "OPEN_BIBLE" });
      syncAll(true);
      return;
    }

    if (
      state.phase === "title" ||
      state.phase === "prayer_card" ||
      state.phase === "journey_finale"
    ) {
      const jesusCutoff = state.phase === "title" ? 0.44 : 0.35;
      const friendCutoff = state.phase === "title" ? 0.64 : 0.52;
      if (yNorm > 0.24) {
        if (xNorm < jesusCutoff) {
          applyAction(state, { type: "POKE_JESUS" });
        } else if (xNorm < friendCutoff && yNorm > 0.52) {
          applyAction(state, { type: "POKE_FRIEND" });
        } else {
          applyAction(state, { type: "POKE_TREE" });
        }
        const line = getEasterLine(state.easterSource, state.easterLineIndex);
        if (line) {
          narration.speakCue({ id: "easter", speaker: "narrator", text: line }, state.langMode);
        }
        syncAll(false);
      }
      return;
    }

    if (state.phase === "stage_play" && state.stageState) {
      if (state.stageState.kind === "loaves_and_fish") {
        const s = state.stageState;
        if (s.subPhase === "collect_food") {
          for (let i = 0; i < s.foodItems.length; i++) {
            const f = s.foodItems[i];
            if (!f.collected && Math.hypot(f.x - xNorm, f.y - yNorm) < 0.095) {
              applyAction(state, { type: "COLLECT_FOOD_ITEM", itemId: f.id });
              syncAll(true);
              return;
            }
          }
        } else if (s.subPhase === "offer_basket") {
          applyAction(state, { type: "OFFER_BASKET" });
          syncAll(true);
        } else if (s.subPhase === "share_food") {
          if (yNorm > 0.80) {
            for (let i = 0; i < s.families.length; i++) {
              if (Math.abs(s.families[i].x - xNorm) < 0.14) {
                applyAction(state, { type: "DELIVER_TO_FAMILY", familyId: s.families[i].id });
                syncAll(true);
                return;
              }
            }
          }
          try { stageCanvas.setPointerCapture(ev.pointerId); } catch {}
          activePointerXNorm = xNorm;
        } else if (s.subPhase === "gather_leftovers") {
          for (let i = 0; i < s.leftoverGroups.length; i++) {
            const grp = s.leftoverGroups[i];
            if (!grp.collected && Math.hypot(grp.x - xNorm, grp.y - yNorm) < 0.14) {
              applyAction(state, { type: "COLLECT_LEFTOVER", groupId: grp.id });
              syncAll(true);
              return;
            }
          }
        }
      } else if (state.stageState.kind === "run_back_to_jesus") {
        if (state.stageState.subPhase === "turn_decision") {
          applyAction(state, { type: "RUNBACK_TURN_AROUND" });
          syncAll(true);
        } else if (state.stageState.subPhase === "return_walk") {
          applyAction(state, { type: "RUNBACK_STEP_FOOTPRINT" });
          syncAll(true);
        } else if (state.stageState.subPhase === "road") {
          pendingLanePick = xNorm < 0.36 ? 0 : xNorm > 0.64 ? 2 : 1;
        }
      } else if (state.stageState.kind === "david_harp") {
        if (state.stageState.subPhase === "david_pasture") {
          applyAction(state, { type: "HARP_BEGIN_TODAY" });
          syncAll(true);
        } else if (state.stageState.subPhase === "page_to_today") {
          applyAction(state, { type: "HARP_START_SONG" });
          syncAll(true);
        } else {
          const cnt = state.ageMode === "explorer" ? 4 : 8;
          pendingHarpString = Math.min(cnt - 1, Math.max(0, Math.floor(xNorm * cnt)));
        }
      }
    } else if (state.phase === "music_room") {
      const idx = Math.min(7, Math.max(0, Math.floor(xNorm * 8)));
      applyAction(state, { type: "PLUCK_MUSIC_ROOM_STRING", stringIndex: idx });
      syncAll(false);
    }
  });

  stageCanvas.addEventListener("pointermove", (ev) => {
    if (
      (ev.buttons > 0 || ev.pointerType === "touch") &&
      state.phase === "stage_play" &&
      state.stageState?.kind === "loaves_and_fish" &&
      state.stageState.subPhase === "share_food"
    ) {
      activePointerXNorm = canvasEventToNorm(stageCanvas, ev.clientX, ev.clientY).xNorm;
    }
  });
  stageCanvas.addEventListener("pointerup", () => {
    activePointerXNorm = null;
  });
  stageCanvas.addEventListener("pointercancel", () => {
    activePointerXNorm = null;
  });

  window.addEventListener("keydown", (ev) => {
    if (document.activeElement && document.activeElement.tagName === "INPUT") {
      return;
    }
    if (ev.repeat) {
      return;
    }
    if (ev.key === "ArrowLeft" || ev.key === "a" || ev.key === "A") {
      keysHeld.add("ArrowLeft");
      if (
        state.phase === "stage_play" &&
        state.stageState?.kind === "run_back_to_jesus" &&
        state.stageState.subPhase === "road"
      ) {
        pendingLanePick = state.stageState.lane === 2 ? 1 : 0;
      }
    } else if (ev.key === "ArrowRight" || ev.key === "d" || ev.key === "D") {
      keysHeld.add("ArrowRight");
      if (
        state.phase === "stage_play" &&
        state.stageState?.kind === "run_back_to_jesus" &&
        state.stageState.subPhase === "road"
      ) {
        pendingLanePick = state.stageState.lane === 0 ? 1 : 2;
      }
    } else if (ev.key === " " || ev.key === "Enter") {
      if (ev.target instanceof HTMLButtonElement) {
        return;
      }
      ev.preventDefault();
      unlockAudio();
      if (state.phase === "opening" && state.opening.step === "waiting_gesture") {
        applyAction(state, { type: "OPEN_BIBLE" });
        syncAll(true);
        return;
      }
      pendingPrimaryTap = true;
    } else if (ev.key === "l" || ev.key === "L") {
      speakCurrentScreen();
    } else if (ev.key >= "1" && ev.key <= "8") {
      const num = Number(ev.key);
      if (state.phase === "music_room") {
        unlockAudio();
        applyAction(state, { type: "PLUCK_MUSIC_ROOM_STRING", stringIndex: num - 1 });
        syncAll(false);
      } else if (state.phase === "stage_play" && state.stageState?.kind === "david_harp") {
        const maxKeys = state.ageMode === "explorer" ? 4 : 8;
        if (num <= maxKeys) {
          unlockAudio();
          pendingHarpString = num - 1;
        }
      } else if (
        state.phase === "stage_play" &&
        state.stageState?.kind === "loaves_and_fish" &&
        state.stageState.subPhase === "share_food" &&
        num <= 3
      ) {
        pendingLanePick = (num - 1) as 0 | 1 | 2;
      }
    }
  });
  window.addEventListener("keyup", (ev) => {
    if (ev.key === "ArrowLeft" || ev.key === "a" || ev.key === "A") {
      keysHeld.delete("ArrowLeft");
    } else if (ev.key === "ArrowRight" || ev.key === "d" || ev.key === "D") {
      keysHeld.delete("ArrowRight");
    }
  });

  window.addEventListener("resize", () => {
    resizeCanvas();
    renderStageCanvas(stageCtx, state);
  });

  document.addEventListener("visibilitychange", () => {
    syncAudioState();
  });

  resizeCanvas();
  syncAll(true);

  let lastTs = performance.now();
  function tick(now: number): void {
    const dt = Math.min(0.05, Math.max(0, (now - lastTs) / 1000));
    lastTs = now;

    if (typeof document !== "undefined" && document.visibilityState === "hidden") {
      window.requestAnimationFrame(tick);
      return;
    }

    const moveDir =
      (keysHeld.has("ArrowRight") ? 1 : 0) - (keysHeld.has("ArrowLeft") ? 1 : 0);
    const frameInput: FrameInput = {
      primaryTap: pendingPrimaryTap,
      moveDir,
      pointerXNorm: activePointerXNorm,
      lanePick: pendingLanePick,
      harpString: pendingHarpString
    };
    pendingPrimaryTap = false;
    pendingLanePick = null;
    pendingHarpString = null;

    const prevPhase = state.phase;
    const prevSub =
      state.stageState?.kind === "loaves_and_fish" ? state.stageState.subPhase : "";
    stepGame(state, dt, frameInput);
    flushSounds();
    updateHud();
    buildDeck(false);

    if (state.phase === "stage_play" && state.stageState?.kind === "david_harp") {
      const harpButtons = controlDeck.querySelectorAll<HTMLButtonElement>(".harp-btn[data-harp-string]");
      for (let i = 0; i < harpButtons.length; i++) {
        const idx = Number(harpButtons[i].dataset.harpString);
        const shouldGlow =
          state.ageMode === "explorer" &&
          state.stageState.notes.some(
            (n) => n.stringIndex === idx && n.y >= 0.50 && n.y <= 0.96
          );
        harpButtons[i].classList.toggle("guide-glow", shouldGlow);
      }
    }

    const curSub =
      state.stageState?.kind === "loaves_and_fish" ? state.stageState.subPhase : "";
    if (state.phase !== prevPhase || curSub !== prevSub) {
      syncAudioState();
      maybeAutoRead();
    }
    renderStageCanvas(stageCtx, state);
    window.requestAnimationFrame(tick);
  }
  window.requestAnimationFrame(tick);
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => mountThankfulJesusApp());
  } else {
    mountThankfulJesusApp();
  }
}
