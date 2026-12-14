import { STAGE_SEQUENCE } from "./constants";
import { createPrayerLeaf } from "./gratitude";
import {
  collectFoodItem,
  collectLeftoverGroup,
  computeStageResult,
  createLoavesStageState,
  createRunBackStageState,
  createStageState,
  deliverFoodToFamily,
  handleQuizAnswer,
  handleVerseTileTap,
  offerLoavesBasket,
  resolveLoavesThanks,
  stepDavidHarpStage,
  stepLoavesStage,
  stepMusicRoom,
  stepRunBackStage,
  stepVerseBuilderStage
} from "./minigames";
import { getVerseTiles } from "./verses";
import {
  FrameInput,
  GameAction,
  GameConfig,
  GameState,
  SoundEvent,
  StageId,
  VerseId
} from "./types";

export const EMPTY_INPUT: FrameInput = {
  primaryTap: false,
  moveDir: 0,
  pointerXNorm: null,
  lanePick: null,
  harpString: null
};

function nextRng(state: GameState): number {
  state.rngState = (Math.imul(state.rngState, 1664525) + 1013904223) >>> 0;
  return state.rngState / 4294967296;
}

function addUnlockedVerse(state: GameState, verseId: VerseId): void {
  if (state.unlockedVerses.indexOf(verseId) < 0) {
    state.unlockedVerses.push(verseId);
  }
  if (state.savedVerses.indexOf(verseId) < 0) {
    state.savedVerses.push(verseId);
  }
}

function addUnlockedStory(state: GameState, stageId: StageId): void {
  if (state.unlockedStories.indexOf(stageId) < 0) {
    state.unlockedStories.push(stageId);
  }
}

function finishActiveStage(state: GameState): void {
  if (!state.stageState || state.phase === "stage_complete") {
    return;
  }
  const kind = state.stageState.kind;
  const alreadyRecorded = state.results.some(
    (r) => r.stageId === kind && r.playerIndex === state.activePlayerIndex
  );
  const res = computeStageResult(state.stageState, state.ageMode, state.activePlayerIndex);
  if (!alreadyRecorded) {
    state.results.push(res);
    state.totalStars += res.stars;
  }
  const prevBest = state.bestScores[kind];
  state.bestScores[kind] = {
    stars: prevBest ? Math.max(prevBest.stars, res.stars) : res.stars,
    score: prevBest ? Math.max(prevBest.score, res.score) : res.score
  };
  addUnlockedStory(state, kind);
  addUnlockedVerse(state, res.verseUnlocked);
  if (state.stageState.kind === "david_harp") {
    if (state.unlockedSongs.indexOf(state.stageState.songId) < 0) {
      state.unlockedSongs.push(state.stageState.songId);
    }
  } else if (state.stageState.kind === "verse_builder") {
    for (let i = 0; i < state.stageState.verseQueue.length; i++) {
      addUnlockedVerse(state, state.stageState.verseQueue[i]);
    }
  }
  state.phase = "stage_complete";
  state.pendingSounds.push("stage_win");
}

function enterCurrentStage(state: GameState): void {
  const stageId = STAGE_SEQUENCE[state.stageIndex];
  state.stageState = createStageState(stageId, state.ageMode, () => nextRng(state), state.playCount);
  if (stageId === "loaves_and_fish") {
    // Stage 1 begins directly inside its own story_intro subphase
    state.phase = "stage_play";
  } else {
    state.phase = "stage_intro";
  }
}

export function createInitialState(config: GameConfig = {}): GameState {
  const skipOpening = Boolean(config.skipOpening);
  const saved = config.savedProgress;
  return {
    phase: skipOpening ? "title" : "opening",
    ageMode: config.ageMode || (saved ? saved.preferences.ageMode : "explorer"),
    langMode: config.langMode || (saved ? saved.preferences.langMode : "dual"),
    playMode: config.playMode || "solo",
    playerCount: config.playMode === "pass_and_play" ? Math.max(2, Math.min(4, config.playerCount ?? 2)) : 1,
    activePlayerIndex: 0,
    stageIndex: 0,
    opening: {
      step: skipOpening ? "done" : "waiting_gesture",
      elapsedSec: 0,
      stepTimerSec: 0
    },
    stageState: null,
    gospelSpread: null,
    musicRoom: {
      songId: "jesus_loves_me",
      mode: "learn",
      playing: false,
      songClockSec: 0,
      stringGlow: [0, 0, 0, 0, 0, 0, 0, 0],
      activeNoteIndex: 0
    },
    thankfulBible: {
      tab: "stories",
      confirmReset: false,
      selectedId: null
    },
    directDestination: false,
    results: [],
    unlockedVerses: [],
    savedVerses: saved ? saved.unlockedVerses.slice() : [],
    unlockedStories: saved ? saved.unlockedStories.slice() : [],
    unlockedSongs: saved && saved.unlockedSongs.length > 0 ? saved.unlockedSongs.slice() : ["jesus_loves_me"],
    gardenDecorations: saved ? saved.gardenDecorations.slice() : [],
    bestScores: saved ? { ...saved.bestScores } : {},
    prayers: [],
    promptIndex: 0,
    totalStars: 0,
    playCount: 0,
    muted: saved ? saved.preferences.muted : false,
    musicVolume: 0.42,
    sfxVolume: 0.72,
    narrationVolume: 0.92,
    autoRead: saved ? saved.preferences.autoRead : false,
    harpMusic: saved ? saved.preferences.harpMusic : true,
    reducedMotion: config.reducedMotion !== undefined ? Boolean(config.reducedMotion) : Boolean(saved?.preferences.reducedMotion),
    elapsedSec: 0,
    rngState: (config.seed ?? 20261125) >>> 0,
    pendingSounds: [],
    easterSource: "none",
    easterLineIndex: 0,
    easterTimer: 0,
    jesusGlowTimer: 0,
    treeRustleTimer: 0,
    friendHopTimer: 0
  };
}

function stepOpening(state: GameState, dt: number): void {
  const op = state.opening;
  op.elapsedSec += dt;
  op.stepTimerSec += dt;
  const speed = state.reducedMotion ? 2.4 : 1.0;

  if (op.step === "dove_landing" && op.stepTimerSec * speed >= 1.6) {
    op.step = "book_opening";
    op.stepTimerSec = 0;
    state.pendingSounds.push("page_turn");
  } else if (op.step === "book_opening" && op.stepTimerSec * speed >= 2.6) {
    op.step = "lake_zoom";
    op.stepTimerSec = 0;
  } else if (op.step === "lake_zoom" && op.stepTimerSec * speed >= 2.0) {
    op.step = "done";
    op.stepTimerSec = 0;
    state.phase = "title";
  }
}

export function stepGame(
  state: GameState,
  dtSec: number,
  input: FrameInput = EMPTY_INPUT
): GameState {
  const dt = Math.max(0, Math.min(0.08, dtSec));
  state.elapsedSec += dt;
  if (state.easterTimer > 0) {
    state.easterTimer = Math.max(0, state.easterTimer - dt);
    if (state.easterTimer === 0) {
      state.easterSource = "none";
    }
  }
  if (state.jesusGlowTimer > 0) {
    state.jesusGlowTimer = Math.max(0, state.jesusGlowTimer - dt);
  }
  if (state.treeRustleTimer > 0) {
    state.treeRustleTimer = Math.max(0, state.treeRustleTimer - dt);
  }
  if (state.friendHopTimer > 0) {
    state.friendHopTimer = Math.max(0, state.friendHopTimer - dt);
  }

  if (state.phase === "opening") {
    stepOpening(state, dt);
    return state;
  }

  if (state.phase === "music_room") {
    stepMusicRoom(state.musicRoom, dt, state.pendingSounds);
    return state;
  }

  if (state.phase !== "stage_play" || !state.stageState) {
    return state;
  }

  let finished = false;
  if (state.stageState.kind === "loaves_and_fish") {
    finished = stepLoavesStage(
      state.stageState,
      state.ageMode,
      dt,
      input,
      () => nextRng(state),
      state.pendingSounds
    );
  } else if (state.stageState.kind === "run_back_to_jesus") {
    finished = stepRunBackStage(
      state.stageState,
      state.ageMode,
      dt,
      input,
      () => nextRng(state),
      state.pendingSounds
    );
  } else if (state.stageState.kind === "david_harp") {
    finished = stepDavidHarpStage(
      state.stageState,
      state.ageMode,
      dt,
      input,
      () => nextRng(state),
      state.pendingSounds
    );
  } else {
    stepVerseBuilderStage(state.stageState, dt);
  }

  if (finished) {
    finishActiveStage(state);
  }
  return state;
}

export function applyAction(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "SET_AGE_MODE":
      state.ageMode = action.ageMode;
      break;
    case "SET_LANG_MODE":
      state.langMode = action.langMode;
      break;
    case "SET_PLAY_MODE":
      state.playMode = action.playMode;
      if (action.playMode === "solo") {
        state.playerCount = 1;
        state.activePlayerIndex = 0;
      } else {
        const count = action.playerCount ?? Math.max(2, state.playerCount);
        state.playerCount = Math.max(2, Math.min(4, count));
      }
      break;
    case "OPEN_BIBLE":
      if (state.phase === "opening" && state.opening.step === "waiting_gesture") {
        state.opening.step = "dove_landing";
        state.opening.stepTimerSec = 0;
        state.pendingSounds.push("dove_wings");
      }
      break;
    case "SKIP_OPENING":
      if (state.phase === "opening") {
        state.opening.step = "done";
        state.phase = "title";
        state.pendingSounds.push("ui_tap");
      }
      break;
    case "REPLAY_OPENING":
      state.phase = "opening";
      state.opening = {
        step: "dove_landing",
        elapsedSec: 0,
        stepTimerSec: 0
      };
      state.pendingSounds.push("dove_wings");
      break;
    case "START_JOURNEY":
      state.stageIndex = 0;
      state.activePlayerIndex = 0;
      state.directDestination = false;
      state.results = [];
      state.unlockedVerses = [];
      state.prayers = [];
      state.totalStars = 0;
      if (state.playMode === "pass_and_play" && state.playerCount > 1) {
        state.stageState = null;
        state.phase = "pass_banner";
      } else {
        enterCurrentStage(state);
      }
      break;
    case "CONFIRM_PASS":
      if (state.phase === "pass_banner") {
        enterCurrentStage(state);
      }
      break;
    case "BEGIN_STAGE":
      if (state.phase === "stage_intro") {
        state.phase = "stage_play";
      }
      break;
    case "LOAVES_ADVANCE_INTRO":
      if (state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish" && state.stageState.subPhase === "story_intro") {
        state.stageState.subPhase = "collect_food";
        state.stageState.subPhaseTimer = 0;
        state.pendingSounds.push("page_turn");
      }
      break;
    case "COLLECT_FOOD_ITEM":
      if (state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish") {
        collectFoodItem(state.stageState, action.itemId, state.pendingSounds);
      }
      break;
    case "OFFER_BASKET":
      if (state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish") {
        offerLoavesBasket(state.stageState, state.pendingSounds);
      }
      break;
    case "PRAY_WITH_JESUS":
      if (state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish") {
        resolveLoavesThanks(state.stageState, true, state.pendingSounds);
      }
      break;
    case "SKIP_PRAYER_LISTEN":
      if (state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish") {
        resolveLoavesThanks(state.stageState, false, state.pendingSounds);
      }
      break;
    case "SELECT_FAMILY":
      if (state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish") {
        state.stageState.selectedFamilyId = action.familyId;
      }
      break;
    case "DELIVER_TO_FAMILY":
      if (state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish") {
        deliverFoodToFamily(state.stageState, state.ageMode, action.familyId, state.pendingSounds);
      }
      break;
    case "COLLECT_LEFTOVER":
      if (state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish") {
        collectLeftoverGroup(state.stageState, action.groupId, state.pendingSounds);
      }
      break;
    case "ADVANCE_LOAVES_REVEAL":
      if (state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish") {
        if (state.stageState.subPhase === "reveal_miracle") {
          state.stageState.subPhase = "reflection";
          state.stageState.subPhaseTimer = 0;
          state.stageState.reflectionSeen = true;
          state.pendingSounds.push("page_turn");
        } else if (state.stageState.subPhase === "reflection") {
          finishActiveStage(state);
        }
      }
      break;
    case "REPLAY_STAGE_1":
      if (state.stageIndex === 0) {
        state.stageState = createLoavesStageState(state.ageMode);
        state.phase = "stage_play";
      }
      break;
    case "RUNBACK_TURN_AROUND":
      if (state.phase === "stage_play" && state.stageState?.kind === "run_back_to_jesus" && state.stageState.subPhase === "turn_decision") {
        state.stageState.hasTurned = true;
        state.stageState.subPhase = "return_walk";
        state.pendingSounds.push("turn_step");
      }
      break;
    case "RUNBACK_WATCH_STORY":
      if (state.phase === "stage_play" && state.stageState?.kind === "run_back_to_jesus" && state.stageState.subPhase === "turn_decision") {
        state.stageState.hasTurned = true;
        state.stageState.watchedOnly = true;
        state.stageState.footprintsStepped = state.stageState.footprintsTotal;
        state.stageState.turnBackProgress = 100;
        state.stageState.subPhase = "bow_scripture";
        state.pendingSounds.push("pray_blessing");
      }
      break;
    case "RUNBACK_STEP_FOOTPRINT":
      if (state.phase === "stage_play" && state.stageState?.kind === "run_back_to_jesus" && state.stageState.subPhase === "return_walk") {
        state.stageState.footprintsStepped = Math.min(state.stageState.footprintsTotal, state.stageState.footprintsStepped + 1);
        state.stageState.turnBackProgress = Math.round((state.stageState.footprintsStepped / state.stageState.footprintsTotal) * 100);
        state.pendingSounds.push("turn_step");
        if (state.stageState.footprintsStepped >= state.stageState.footprintsTotal) {
          state.stageState.subPhase = "bow_scripture";
          state.pendingSounds.push("pray_blessing");
        }
      }
      break;
    case "RUNBACK_FINISH_BOW":
      if (state.phase === "stage_play" && state.stageState?.kind === "run_back_to_jesus" && state.stageState.subPhase === "bow_scripture") {
        finishActiveStage(state);
      }
      break;
    case "REPLAY_STAGE_2":
      if (state.stageIndex === 1) {
        state.stageState = createRunBackStageState(state.ageMode);
        state.phase = "stage_play";
      }
      break;
    case "HARP_BEGIN_TODAY":
      if (state.phase === "stage_play" && state.stageState?.kind === "david_harp" && state.stageState.subPhase === "david_pasture") {
        state.stageState.subPhase = "page_to_today";
        state.pendingSounds.push("page_turn");
      }
      break;
    case "HARP_START_SONG":
      if (state.phase === "stage_play" && state.stageState?.kind === "david_harp") {
        state.stageState.subPhase = "play_song";
      }
      break;
    case "TAP_VERSE_TILE":
      if (state.phase === "stage_play" && state.stageState?.kind === "verse_builder") {
        const done = handleVerseTileTap(
          state.stageState,
          state.ageMode,
          action.tileId,
          () => nextRng(state),
          state.pendingSounds
        );
        if (done) {
          finishActiveStage(state);
        }
      }
      break;
    case "VERSE_ADVANCE_CUE":
      if (state.phase === "stage_play" && state.stageState?.kind === "verse_builder" && state.stageState.subPhase === "listen_reveal") {
        const tiles = getVerseTiles(state.stageState.verseQueue[state.stageState.verseCursor], state.ageMode);
        if (state.stageState.revealedCueCount < tiles.length) {
          state.stageState.revealedCueCount += 1;
          state.pendingSounds.push("tile_place");
        } else {
          state.stageState.subPhase = "tiles";
          state.pendingSounds.push("page_turn");
        }
      }
      break;
    case "ANSWER_QUIZ":
      if (state.phase === "stage_play" && state.stageState?.kind === "verse_builder") {
        const done = handleQuizAnswer(state.stageState, action.choiceIndex, state.pendingSounds);
        if (done) {
          finishActiveStage(state);
        }
      }
      break;
    case "CHOOSE_DAILY_REFLECTION":
      if (state.phase === "stage_play" && state.stageState?.kind === "verse_builder") {
        state.stageState.dailyReflectionChosen = true;
        finishActiveStage(state);
      }
      break;
    case "NEXT_STAGE":
      if (state.phase === "stage_complete") {
        if (state.stageIndex + 1 < STAGE_SEQUENCE.length) {
          state.stageIndex += 1;
          if (state.playMode === "pass_and_play" && state.playerCount > 1) {
            state.activePlayerIndex = (state.activePlayerIndex + 1) % state.playerCount;
            state.stageState = null;
            state.phase = "pass_banner";
          } else {
            enterCurrentStage(state);
          }
        } else {
          state.stageState = null;
          state.gospelSpread = { slideIndex: 0, elapsedSec: 0 };
          state.phase = "gospel_spread";
        }
      }
      break;
    case "GOSPEL_NEXT_SLIDE":
      if (state.phase === "gospel_spread" && state.gospelSpread) {
        if (state.gospelSpread.slideIndex < 2) {
          state.gospelSpread.slideIndex = (state.gospelSpread.slideIndex + 1) as 0 | 1 | 2;
          state.pendingSounds.push("page_turn");
        } else {
          state.phase = "prayer_card";
        }
      }
      break;
    case "GOSPEL_PREV_SLIDE":
      if (state.phase === "gospel_spread" && state.gospelSpread && state.gospelSpread.slideIndex > 0) {
        state.gospelSpread.slideIndex = (state.gospelSpread.slideIndex - 1) as 0 | 1 | 2;
      }
      break;
    case "GOSPEL_COMPLETE":
      if (state.phase === "gospel_spread") {
        state.phase = "prayer_card";
      }
      break;
    case "OPEN_GARDEN_DIRECT":
      state.directDestination = true;
      state.stageState = null;
      state.phase = "prayer_card";
      break;
    case "OPEN_MUSIC_ROOM":
      state.directDestination = true;
      state.stageState = null;
      if (action.songId) {
        state.musicRoom.songId = action.songId;
        state.musicRoom.songClockSec = 0;
        state.musicRoom.activeNoteIndex = 0;
      }
      state.phase = "music_room";
      break;
    case "OPEN_THANKFUL_BIBLE":
      state.directDestination = true;
      state.stageState = null;
      state.thankfulBible.confirmReset = false;
      state.phase = "thankful_bible";
      break;
    case "SET_THANKFUL_BIBLE_TAB":
      state.thankfulBible.tab = action.tab;
      state.thankfulBible.confirmReset = false;
      if (action.selectedId !== undefined) {
        state.thankfulBible.selectedId = action.selectedId;
      }
      break;
    case "REQUEST_PROGRESS_RESET":
      state.thankfulBible.confirmReset = true;
      break;
    case "CANCEL_PROGRESS_RESET":
      state.thankfulBible.confirmReset = false;
      break;
    case "CONFIRM_PROGRESS_RESET":
      state.unlockedStories = [];
      state.savedVerses = [];
      state.unlockedVerses = [];
      state.unlockedSongs = ["jesus_loves_me"];
      state.gardenDecorations = [];
      state.bestScores = {};
      state.results = [];
      state.prayers = [];
      state.totalStars = 0;
      state.thankfulBible.confirmReset = false;
      state.thankfulBible.selectedId = null;
      break;
    case "RETURN_TO_MENU":
      state.directDestination = false;
      state.stageState = null;
      state.musicRoom.playing = false;
      state.thankfulBible.confirmReset = false;
      state.phase = "title";
      break;
    case "SET_MUSIC_ROOM_MODE":
      state.musicRoom.mode = action.mode;
      if (action.songId) {
        state.musicRoom.songId = action.songId;
      }
      state.musicRoom.songClockSec = 0;
      state.musicRoom.activeNoteIndex = 0;
      break;
    case "TOGGLE_MUSIC_ROOM_PLAY":
      state.musicRoom.playing = !state.musicRoom.playing;
      break;
    case "PLUCK_MUSIC_ROOM_STRING":
      if (action.stringIndex >= 0 && action.stringIndex < state.musicRoom.stringGlow.length) {
        state.musicRoom.stringGlow[action.stringIndex] = 0.45;
        state.pendingSounds.push(("harp_" + String(action.stringIndex)) as SoundEvent);
      }
      break;
    case "ADD_PRAYER":
      if (state.phase === "prayer_card") {
        const leaf = createPrayerLeaf(
          state.prayers.length,
          action.stickerId,
          action.leafColor,
          action.customMessage,
          action.authorLabel,
          state.langMode
        );
        if (leaf) {
          state.prayers.push(leaf);
          if (state.gardenDecorations.indexOf(action.stickerId) < 0) {
            state.gardenDecorations.push(action.stickerId);
          }
          state.pendingSounds.push("prayer_hang");
        }
      }
      break;
    case "FINISH_PRAYERS":
      if (state.phase === "prayer_card") {
        state.phase = "journey_finale";
        state.pendingSounds.push("journey_fanfare");
      }
      break;
    case "SHUFFLE_PROMPT":
      state.promptIndex += 1;
      break;
    case "POKE_JESUS":
      state.easterSource = "jesus";
      state.easterLineIndex += 1;
      state.easterTimer = 3.2;
      state.jesusGlowTimer = 2.4;
      state.pendingSounds.push("jesus_chime");
      break;
    case "POKE_TREE":
      state.easterSource = "tree";
      state.easterLineIndex += 1;
      state.easterTimer = 3.0;
      state.treeRustleTimer = 2.2;
      state.pendingSounds.push("tree_rustle");
      break;
    case "POKE_FRIEND":
      state.easterSource = "friend";
      state.easterLineIndex += 1;
      state.easterTimer = 3.0;
      state.friendHopTimer = 2.2;
      state.pendingSounds.push("blessing_token");
      break;
    case "TOGGLE_MUTE":
      state.muted = !state.muted;
      break;
    case "SET_CHANNEL_VOLUME":
      if (action.channel === "music") state.musicVolume = Math.max(0, Math.min(1, action.value));
      else if (action.channel === "sfx") state.sfxVolume = Math.max(0, Math.min(1, action.value));
      else state.narrationVolume = Math.max(0, Math.min(1, action.value));
      break;
    case "TOGGLE_AUTO_READ":
      state.autoRead = !state.autoRead;
      break;
    case "TOGGLE_HARP_MUSIC":
      state.harpMusic = !state.harpMusic;
      break;
    case "TOGGLE_REDUCED_MOTION":
      state.reducedMotion = !state.reducedMotion;
      break;
    case "PLAY_AGAIN":
      state.phase = "title";
      state.directDestination = false;
      state.playCount += 1;
      state.stageIndex = 0;
      state.activePlayerIndex = 0;
      state.stageState = null;
      state.gospelSpread = null;
      state.results = [];
      state.unlockedVerses = [];
      state.prayers = [];
      state.totalStars = 0;
      break;
  }
  return state;
}

export function drainSounds(state: GameState): SoundEvent[] {
  if (state.pendingSounds.length === 0) {
    return [];
  }
  const out = state.pendingSounds.slice();
  state.pendingSounds.length = 0;
  return out;
}
