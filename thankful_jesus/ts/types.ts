export type AgeMode = "explorer" | "adventurer";
export type LangMode = "en" | "zh" | "dual";
export type PlayMode = "solo" | "pass_and_play";

export type GamePhase =
  | "opening"
  | "title"
  | "pass_banner"
  | "stage_intro"
  | "stage_play"
  | "stage_complete"
  | "gospel_spread"
  | "prayer_card"
  | "journey_finale"
  | "music_room"
  | "thankful_bible";

export type StageId =
  | "loaves_and_fish"
  | "run_back_to_jesus"
  | "david_harp"
  | "verse_builder";

export type VerseId =
  | "john_6_11"
  | "luke_17_15_16"
  | "psalm_100_4"
  | "psalm_107_1"
  | "thess_5_18";

export type LeafColor = "gold" | "olive" | "crimson" | "sky";

export type StickerId =
  | "jesus_love"
  | "bible"
  | "family"
  | "church"
  | "food"
  | "healing"
  | "creation"
  | "joy";

export type TileIconId =
  | "bread"
  | "fish"
  | "heart"
  | "cross"
  | "sun"
  | "star"
  | "scroll"
  | "hands";

export type SoundEvent =
  | "page_turn"
  | "dove_wings"
  | "ui_tap"
  | "pray_blessing"
  | "good_catch"
  | "blessing_token"
  | "gentle_bump"
  | "turn_step"
  | "tile_place"
  | "tile_hint"
  | "stage_win"
  | "prayer_hang"
  | "journey_fanfare"
  | "jesus_chime"
  | "tree_rustle"
  | "harp_0"
  | "harp_1"
  | "harp_2"
  | "harp_3"
  | "harp_4"
  | "harp_5"
  | "harp_6"
  | "harp_7";

export interface LocalizedText {
  en: string;
  zh: string;
}

export interface StageSpec {
  id: StageId;
  verseId: VerseId;
  explorerTarget: number;
  adventurerTarget: number;
  adventurerTimeSec: number;
}

export interface VerseTileDef {
  id: string;
  icon: TileIconId;
  text: LocalizedText;
}

export interface QuizQuestionDef {
  id: string;
  verseId: VerseId;
  question: LocalizedText;
  choices: LocalizedText[];
  correctIndex: number;
  encouragement: LocalizedText;
}

export interface VerseDef {
  id: VerseId;
  reference: LocalizedText;
  text: LocalizedText;
  explorerTiles: VerseTileDef[];
  adventurerTiles: VerseTileDef[];
  adventurerDecoy?: VerseTileDef;
}

export interface StickerPreset {
  id: StickerId;
  label: LocalizedText;
  caption: LocalizedText;
  accent: string;
}

export interface StageResult {
  stageId: StageId;
  playerIndex: number;
  stars: 1 | 2 | 3;
  score: number;
  tokensCollected: number;
  verseUnlocked: VerseId;
}

export interface PrayerLeaf {
  id: string;
  authorLabel: string;
  stickerId: StickerId;
  message: string;
  leafColor: LeafColor;
  treeSlot: number;
}

export type OpeningStep = "waiting_gesture" | "dove_landing" | "book_opening" | "lake_zoom" | "done";

export interface OpeningState {
  step: OpeningStep;
  elapsedSec: number;
  stepTimerSec: number;
}

export type LoavesSubPhase =
  | "story_intro"
  | "collect_food"
  | "offer_basket"
  | "give_thanks"
  | "share_food"
  | "gather_leftovers"
  | "reveal_miracle"
  | "reflection";

export interface FoodPickupItem {
  id: string;
  kind: "loaf" | "fish";
  variantIndex: number;
  x: number;
  y: number;
  collected: boolean;
  animProgress: number;
}

export interface FamilyTarget {
  id: string;
  variant: "a" | "b" | "c";
  x: number;
  y: number;
  servedCount: number;
  smileTimer: number;
}

export interface LeftoverGroup {
  id: string;
  x: number;
  y: number;
  basketsValue: number;
  collected: boolean;
}

export interface LoavesDropItem {
  id: number;
  x: number;
  y: number;
  vy: number;
  swayPhase: number;
  itemType: "loaf" | "fish" | "blessing" | "gust";
}

export type PopKey =
  | ""
  | "popAmen"
  | "popShared"
  | "popBlessing"
  | "popGrace"
  | "popOops"
  | "popTurnBack"
  | "popThankJesus"
  | "popPraise"
  | "popHarmony"
  | "popDoveHelp"
  | "popWindGust"
  | "popFamilyFed"
  | "popLeftover";

export interface LoavesStageState {
  kind: "loaves_and_fish";
  subPhase: LoavesSubPhase;
  subPhaseTimer: number;
  foodItems: FoodPickupItem[];
  loavesCollected: number;
  fishCollected: number;
  inactivityTimer: number;
  offerProgress: number;
  prayedWithJesus: boolean;
  choseQuietThanks: boolean;
  prayGlowTimer: number;
  basketX: number;
  basketFoodReady: number;
  families: FamilyTarget[];
  selectedFamilyId: string | null;
  deliveriesCount: number;
  sharedCount: number;
  targetCount: number;
  blessingsCollected: number;
  streak: number;
  score: number;
  timeLeftSec: number;
  totalTimeSec: number;
  skillTimedOut: boolean;
  wobbleTimer: number;
  doveRescueTimer: number;
  doveRescueX: number;
  spawnTimer: number;
  nextItemId: number;
  items: LoavesDropItem[];
  leftoverGroups: LeftoverGroup[];
  leftoverBaskets: number;
  reflectionSeen: boolean;
  lastPopKey: PopKey;
  lastPopTimer: number;
}

export interface RoadObstacle {
  id: number;
  lane: 0 | 1 | 2;
  y: number;
  itemType: "sparkle" | "cart" | "toy" | "sheep";
}

export interface RunBackStageState {
  kind: "run_back_to_jesus";
  subPhase: "road" | "turn_decision" | "return_walk" | "bow_scripture";
  lane: 0 | 1 | 2;
  sparklesCollected: number;
  targetSparkles: number;
  roadProgress: number;
  healedOnRoad: boolean;
  roadScoreFrozen: boolean;
  hasTurned: boolean;
  watchedOnly: boolean;
  footprintsStepped: number;
  footprintsTotal: number;
  turnBackProgress: number;
  streak: number;
  wobbleTimer: number;
  score: number;
  timeLeftSec: number;
  totalTimeSec: number;
  spawnTimer: number;
  nextItemId: number;
  items: RoadObstacle[];
  lastPopKey: PopKey;
  lastPopTimer: number;
}

export interface VerseBuilderStageState {
  kind: "verse_builder";
  subPhase: "listen_reveal" | "tiles" | "quiz" | "daily_life";
  verseQueue: VerseId[];
  verseCursor: number;
  revealedCueCount: number;
  placedTileIds: string[];
  shuffledTileIds: string[];
  decoyTileId: string | null;
  wrongShakeTileId: string | null;
  wrongShakeWasDecoy: boolean;
  wrongShakeTimer: number;
  mistakes: number;
  versesCompleted: number;
  quizQueue: string[];
  quizCursor: number;
  quizFeedback: "none" | "correct" | "retry";
  quizFeedbackTimer: number;
  dailyScenarioIndex: number;
  dailyReflectionChosen: boolean;
  score: number;
}

export interface HarpNoteItem {
  id: number;
  stringIndex: number;
  onsetBeat: number;
  durationBeats: number;
  y: number;
  golden: boolean;
  hit: boolean;
  missed: boolean;
}

export interface DavidHarpStageState {
  kind: "david_harp";
  subPhase: "david_pasture" | "page_to_today" | "play_song";
  songId: string;
  songClockSec: number;
  tempoBpm: number;
  notesPlayed: number;
  targetNotes: number;
  streak: number;
  score: number;
  timeLeftSec: number;
  totalTimeSec: number;
  spawnTimer: number;
  doubleBeatPending: boolean;
  melodyStep: number;
  missedCounter: number;
  waitingForExplorerNote: boolean;
  doveRescueTimer: number;
  doveRescueX: number;
  nextNoteId: number;
  notes: HarpNoteItem[];
  stringGlow: number[];
  lastPopKey: PopKey;
  lastPopTimer: number;
}

export type ActiveStageState =
  | LoavesStageState
  | RunBackStageState
  | DavidHarpStageState
  | VerseBuilderStageState;

export type MusicRoomMode = "learn" | "free_play" | "listen" | "sing_along";

export interface MusicRoomState {
  songId: string;
  mode: MusicRoomMode;
  playing: boolean;
  songClockSec: number;
  stringGlow: number[];
  activeNoteIndex: number;
}

export type ThankfulBibleTab = "stories" | "verses" | "songs" | "kindness";

export interface SavedProgress {
  schemaVersion: number;
  unlockedStories: StageId[];
  unlockedVerses: VerseId[];
  unlockedSongs: string[];
  gardenDecorations: string[];
  bestScores: Partial<Record<StageId, { stars: number; score: number }>>;
  preferences: {
    ageMode: AgeMode;
    langMode: LangMode;
    muted: boolean;
    autoRead: boolean;
    harpMusic: boolean;
    reducedMotion: boolean;
  };
}

export interface ThankfulBibleState {
  tab: ThankfulBibleTab;
  confirmReset: boolean;
  selectedId: string | null;
}

export interface GospelSpreadState {
  slideIndex: 0 | 1 | 2;
  elapsedSec: number;
}

export interface FrameInput {
  primaryTap: boolean;
  moveDir: number;
  pointerXNorm: number | null;
  lanePick: 0 | 1 | 2 | null;
  harpString: number | null;
}

export type GameAction =
  | { type: "SET_AGE_MODE"; ageMode: AgeMode }
  | { type: "SET_LANG_MODE"; langMode: LangMode }
  | { type: "SET_PLAY_MODE"; playMode: PlayMode; playerCount?: number }
  | { type: "OPEN_BIBLE" }
  | { type: "SKIP_OPENING" }
  | { type: "REPLAY_OPENING" }
  | { type: "START_JOURNEY" }
  | { type: "CONFIRM_PASS" }
  | { type: "BEGIN_STAGE" }
  | { type: "LOAVES_ADVANCE_INTRO" }
  | { type: "COLLECT_FOOD_ITEM"; itemId: string }
  | { type: "OFFER_BASKET" }
  | { type: "PRAY_WITH_JESUS" }
  | { type: "SKIP_PRAYER_LISTEN" }
  | { type: "SELECT_FAMILY"; familyId: string }
  | { type: "DELIVER_TO_FAMILY"; familyId: string }
  | { type: "COLLECT_LEFTOVER"; groupId: string }
  | { type: "ADVANCE_LOAVES_REVEAL" }
  | { type: "REPLAY_STAGE_1" }
  | { type: "RUNBACK_TURN_AROUND" }
  | { type: "RUNBACK_WATCH_STORY" }
  | { type: "RUNBACK_STEP_FOOTPRINT" }
  | { type: "RUNBACK_FINISH_BOW" }
  | { type: "REPLAY_STAGE_2" }
  | { type: "HARP_BEGIN_TODAY" }
  | { type: "HARP_START_SONG" }
  | { type: "TAP_VERSE_TILE"; tileId: string }
  | { type: "VERSE_ADVANCE_CUE" }
  | { type: "ANSWER_QUIZ"; choiceIndex: number }
  | { type: "CHOOSE_DAILY_REFLECTION" }
  | { type: "NEXT_STAGE" }
  | { type: "GOSPEL_NEXT_SLIDE" }
  | { type: "GOSPEL_PREV_SLIDE" }
  | { type: "GOSPEL_COMPLETE" }
  | { type: "OPEN_GARDEN_DIRECT" }
  | { type: "OPEN_MUSIC_ROOM"; songId?: string }
  | { type: "OPEN_THANKFUL_BIBLE" }
  | { type: "SET_THANKFUL_BIBLE_TAB"; tab: ThankfulBibleTab; selectedId?: string | null }
  | { type: "REQUEST_PROGRESS_RESET" }
  | { type: "CANCEL_PROGRESS_RESET" }
  | { type: "CONFIRM_PROGRESS_RESET" }
  | { type: "RETURN_TO_MENU" }
  | { type: "SET_MUSIC_ROOM_MODE"; mode: MusicRoomMode; songId?: string }
  | { type: "TOGGLE_MUSIC_ROOM_PLAY" }
  | { type: "PLUCK_MUSIC_ROOM_STRING"; stringIndex: number }
  | {
      type: "ADD_PRAYER";
      stickerId: StickerId;
      leafColor: LeafColor;
      customMessage: string;
      authorLabel: string;
    }
  | { type: "FINISH_PRAYERS" }
  | { type: "SHUFFLE_PROMPT" }
  | { type: "POKE_JESUS" }
  | { type: "POKE_TREE" }
  | { type: "POKE_FRIEND" }
  | { type: "TOGGLE_MUTE" }
  | { type: "SET_CHANNEL_VOLUME"; channel: "music" | "sfx" | "narration"; value: number }
  | { type: "TOGGLE_AUTO_READ" }
  | { type: "TOGGLE_HARP_MUSIC" }
  | { type: "TOGGLE_REDUCED_MOTION" }
  | { type: "PLAY_AGAIN" };

export interface GameConfig {
  ageMode?: AgeMode;
  langMode?: LangMode;
  playMode?: PlayMode;
  playerCount?: number;
  seed?: number;
  skipOpening?: boolean;
  reducedMotion?: boolean;
  savedProgress?: SavedProgress;
}

export type EasterSource = "none" | "jesus" | "tree" | "friend";

export interface GameState {
  phase: GamePhase;
  ageMode: AgeMode;
  langMode: LangMode;
  playMode: PlayMode;
  playerCount: number;
  activePlayerIndex: number;
  stageIndex: number;
  opening: OpeningState;
  stageState: ActiveStageState | null;
  gospelSpread: GospelSpreadState | null;
  musicRoom: MusicRoomState;
  thankfulBible: ThankfulBibleState;
  directDestination: boolean;
  results: StageResult[];
  unlockedVerses: VerseId[];
  savedVerses: VerseId[];
  unlockedStories: StageId[];
  unlockedSongs: string[];
  gardenDecorations: string[];
  bestScores: Partial<Record<StageId, { stars: number; score: number }>>;
  prayers: PrayerLeaf[];
  promptIndex: number;
  totalStars: number;
  playCount: number;
  muted: boolean;
  musicVolume: number;
  sfxVolume: number;
  narrationVolume: number;
  autoRead: boolean;
  harpMusic: boolean;
  reducedMotion: boolean;
  elapsedSec: number;
  rngState: number;
  pendingSounds: SoundEvent[];
  easterSource: EasterSource;
  easterLineIndex: number;
  easterTimer: number;
  jesusGlowTimer: number;
  treeRustleTimer: number;
  friendHopTimer: number;
}
