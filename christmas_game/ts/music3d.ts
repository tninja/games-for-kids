import { Instruments, type Instrument } from "./instruments";
import { ANSWERS, leadVoice } from "./themes";
import type { ChristmasFpsSimulation } from "./game";
import { ALL_PARTS, BASS, CHORDS, SLEIGH, CAROL_BPM, BEAT, FINALE_LENGTH, regionalScore } from "./symphony";

export type SongId =
  | "rudolph"
  | "hippo_song"
  | "jingle_bells"
  | "frosty"
  | "santa_claus"
  | "we_wish"
  | "sonic_dash"
  | "voxel_snow"
  | "sakura_bells"
  | "silent_night";

export interface MusicNote {
  /** MIDI note number, or 0 for rest */
  midi: number;
  /** Duration in beats */
  beats: number;
  /** Optional warm bass root MIDI note */
  bass?: number;
  /** Optional triad chord MIDI notes arpeggiated softly */
  chord?: readonly number[];
}

export interface ChristmasSong {
  id: SongId;
  title: string;
  bpm: number;
  notes: readonly MusicNote[];
}

const C_MAJ = [60, 64, 67] as const;
const F_MAJ = [60, 65, 69] as const;
const G_MAJ = [59, 62, 67] as const;
const G7 = [59, 65, 67] as const;
const D_MIN = [62, 65, 69] as const;
const A_MIN = [60, 64, 69] as const;
const JP_D = [62, 69, 74] as const;
const JP_G = [67, 71, 74] as const;
const JP_A = [64, 69, 73] as const;

export const CHRISTMAS_SONGS: readonly ChristmasSong[] = [
  {
    id: "rudolph",
    title: "Rudolph the Red-Nosed Reindeer",
    bpm: 136,
    notes: [
      { midi: 67, beats: 0.5, bass: 48, chord: C_MAJ },
      { midi: 69, beats: 1.0 },
      { midi: 67, beats: 0.5 },
      { midi: 64, beats: 1.0, bass: 55 },
      { midi: 72, beats: 1.0, bass: 48, chord: C_MAJ },
      { midi: 69, beats: 1.0 },
      { midi: 67, beats: 2.0, bass: 55 },
      { midi: 67, beats: 0.5, bass: 48, chord: C_MAJ },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 0.5 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 1.0, bass: 55 },
      { midi: 72, beats: 1.0 },
      { midi: 71, beats: 3.0, bass: 50, chord: G7 },
      { midi: 0, beats: 1.0 },
      { midi: 65, beats: 0.5, bass: 50, chord: G7 },
      { midi: 67, beats: 1.0 },
      { midi: 65, beats: 0.5 },
      { midi: 62, beats: 1.0, bass: 55 },
      { midi: 71, beats: 1.0, bass: 50, chord: G7 },
      { midi: 69, beats: 1.0 },
      { midi: 67, beats: 2.0, bass: 55 },
      { midi: 67, beats: 0.5, bass: 50, chord: G7 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 0.5 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 1.0, bass: 55 },
      { midi: 69, beats: 1.0 },
      { midi: 64, beats: 3.0, bass: 48, chord: C_MAJ },
      { midi: 0, beats: 1.0 },
      { midi: 67, beats: 0.5, bass: 48, chord: C_MAJ },
      { midi: 69, beats: 1.0 },
      { midi: 67, beats: 0.5 },
      { midi: 64, beats: 1.0, bass: 55 },
      { midi: 72, beats: 1.0, bass: 48, chord: C_MAJ },
      { midi: 69, beats: 1.0 },
      { midi: 67, beats: 2.0, bass: 55 },
      { midi: 67, beats: 0.5, bass: 48, chord: C_MAJ },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 0.5 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 1.0, bass: 55 },
      { midi: 72, beats: 1.0 },
      { midi: 71, beats: 3.0, bass: 50, chord: G7 },
      { midi: 0, beats: 1.0 },
      { midi: 65, beats: 0.5, bass: 50, chord: G7 },
      { midi: 67, beats: 1.0 },
      { midi: 65, beats: 0.5 },
      { midi: 62, beats: 1.0, bass: 55 },
      { midi: 71, beats: 1.0, bass: 50, chord: G7 },
      { midi: 69, beats: 1.0 },
      { midi: 67, beats: 2.0, bass: 55 },
      { midi: 67, beats: 0.5, bass: 55, chord: G7 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 0.5 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 1.0, bass: 55 },
      { midi: 74, beats: 1.0 },
      { midi: 72, beats: 3.0, bass: 48, chord: C_MAJ },
      { midi: 0, beats: 1.0 }
    ]
  },
  {
    id: "hippo_song",
    title: "I Want a Hippopotamus for Christmas",
    bpm: 148,
    notes: [
      // Playful bouncy motif: "I want a hip-po-pot-a-mus for Christ-mas"
      { midi: 60, beats: 0.5, bass: 48, chord: C_MAJ },
      { midi: 64, beats: 0.5 },
      { midi: 67, beats: 0.5 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 0.5, bass: 55 },
      { midi: 64, beats: 0.5 },
      { midi: 67, beats: 0.5 },
      { midi: 69, beats: 0.5 },
      { midi: 72, beats: 1.0, bass: 48, chord: C_MAJ },
      { midi: 69, beats: 1.0 },
      { midi: 67, beats: 1.5, bass: 55 },
      { midi: 0, beats: 0.5 },
      // "On-ly a hip-po-pot-a-mus will do!"
      { midi: 65, beats: 0.5, bass: 53, chord: F_MAJ },
      { midi: 69, beats: 0.5 },
      { midi: 65, beats: 0.5 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 0.5, bass: 48, chord: C_MAJ },
      { midi: 64, beats: 0.5 },
      { midi: 60, beats: 0.5 },
      { midi: 64, beats: 0.5 },
      { midi: 62, beats: 1.0, bass: 50, chord: G7 },
      { midi: 67, beats: 2.0, bass: 55 },
      { midi: 0, beats: 1.0 },
      // "No cro-co-diles, no rhi-no-ce-ro-ses"
      { midi: 64, beats: 0.5, bass: 48, chord: C_MAJ },
      { midi: 67, beats: 0.5 },
      { midi: 72, beats: 1.0 },
      { midi: 71, beats: 0.5, bass: 55, chord: G_MAJ },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 1.0 },
      { midi: 65, beats: 0.5, bass: 53, chord: F_MAJ },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 0.5, bass: 48, chord: C_MAJ },
      { midi: 64, beats: 0.5 },
      { midi: 62, beats: 1.0, bass: 50, chord: G7 },
      { midi: 67, beats: 1.0 },
      { midi: 72, beats: 2.5, bass: 48, chord: C_MAJ },
      { midi: 0, beats: 0.5 }
    ]
  },
  {
    id: "jingle_bells",
    title: "Jingle Bells",
    bpm: 146,
    notes: [
      { midi: 64, beats: 1.0, bass: 48, chord: C_MAJ },
      { midi: 64, beats: 1.0 },
      { midi: 64, beats: 2.0, bass: 55 },
      { midi: 64, beats: 1.0, bass: 48, chord: C_MAJ },
      { midi: 64, beats: 1.0 },
      { midi: 64, beats: 2.0, bass: 55 },
      { midi: 64, beats: 1.0, bass: 48, chord: C_MAJ },
      { midi: 67, beats: 1.0 },
      { midi: 60, beats: 1.5, bass: 55 },
      { midi: 62, beats: 0.5 },
      { midi: 64, beats: 3.5, bass: 48, chord: C_MAJ },
      { midi: 0, beats: 0.5 },
      { midi: 65, beats: 1.0, bass: 53, chord: F_MAJ },
      { midi: 65, beats: 1.0 },
      { midi: 65, beats: 1.5, bass: 48 },
      { midi: 65, beats: 0.5 },
      { midi: 65, beats: 1.0, bass: 48, chord: C_MAJ },
      { midi: 64, beats: 1.0 },
      { midi: 64, beats: 1.0, bass: 55 },
      { midi: 64, beats: 0.5 },
      { midi: 64, beats: 0.5 },
      { midi: 67, beats: 1.0, bass: 55, chord: G7 },
      { midi: 67, beats: 1.0 },
      { midi: 65, beats: 1.0, bass: 55 },
      { midi: 62, beats: 1.0 },
      { midi: 60, beats: 3.5, bass: 48, chord: C_MAJ },
      { midi: 0, beats: 0.5 }
    ]
  },
  {
    id: "frosty",
    title: "Frosty the Snowman",
    bpm: 138,
    notes: [
      { midi: 67, beats: 2.0, bass: 48, chord: C_MAJ },
      { midi: 64, beats: 1.5 },
      { midi: 65, beats: 0.5 },
      { midi: 67, beats: 1.0, bass: 55 },
      { midi: 72, beats: 2.0, bass: 48, chord: C_MAJ },
      { midi: 71, beats: 0.5 },
      { midi: 72, beats: 0.5 },
      { midi: 74, beats: 1.0, bass: 53, chord: F_MAJ },
      { midi: 72, beats: 1.0 },
      { midi: 71, beats: 1.0, bass: 55, chord: G_MAJ },
      { midi: 69, beats: 1.0 },
      { midi: 67, beats: 3.0, bass: 48, chord: C_MAJ },
      { midi: 0, beats: 1.0 },
      { midi: 71, beats: 0.5, bass: 53, chord: F_MAJ },
      { midi: 72, beats: 0.5 },
      { midi: 74, beats: 1.0 },
      { midi: 72, beats: 1.0 },
      { midi: 71, beats: 1.0, bass: 48, chord: C_MAJ },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 1.5 },
      { midi: 64, beats: 0.5, bass: 55 },
      { midi: 67, beats: 0.5 },
      { midi: 69, beats: 1.0, bass: 53, chord: F_MAJ },
      { midi: 67, beats: 1.0 },
      { midi: 65, beats: 1.0, bass: 55, chord: G7 },
      { midi: 64, beats: 1.0 },
      { midi: 62, beats: 1.0 },
      { midi: 60, beats: 3.0, bass: 48, chord: C_MAJ },
      { midi: 0, beats: 1.0 }
    ]
  },
  {
    id: "santa_claus",
    title: "Santa Claus Is Comin' to Town",
    bpm: 142,
    notes: [
      { midi: 67, beats: 0.5, bass: 48, chord: C_MAJ },
      { midi: 64, beats: 0.5 },
      { midi: 65, beats: 0.5 },
      { midi: 67, beats: 1.0, bass: 55 },
      { midi: 67, beats: 1.0 },
      { midi: 67, beats: 0.5, bass: 53, chord: F_MAJ },
      { midi: 69, beats: 0.5 },
      { midi: 71, beats: 0.5 },
      { midi: 72, beats: 1.0, bass: 48, chord: C_MAJ },
      { midi: 72, beats: 1.5 },
      { midi: 64, beats: 0.5, bass: 48, chord: C_MAJ },
      { midi: 65, beats: 0.5 },
      { midi: 67, beats: 1.0, bass: 55 },
      { midi: 67, beats: 1.0 },
      { midi: 67, beats: 0.5, bass: 53, chord: F_MAJ },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 0.5 },
      { midi: 65, beats: 1.0, bass: 50, chord: D_MIN },
      { midi: 65, beats: 1.5 },
      { midi: 64, beats: 1.0, bass: 48, chord: C_MAJ },
      { midi: 67, beats: 1.0 },
      { midi: 60, beats: 1.0, bass: 57, chord: A_MIN },
      { midi: 64, beats: 1.0 },
      { midi: 62, beats: 1.0, bass: 50, chord: D_MIN },
      { midi: 65, beats: 1.0, bass: 55, chord: G7 },
      { midi: 59, beats: 1.0 },
      { midi: 60, beats: 3.0, bass: 48, chord: C_MAJ },
      { midi: 0, beats: 1.0 }
    ]
  },
  {
    id: "we_wish",
    title: "We Wish You a Merry Christmas",
    bpm: CAROL_BPM,
    notes: [
      { midi: 62, beats: 1.0, bass: 55, chord: G_MAJ },
      { midi: 67, beats: 1.0, bass: 55 },
      { midi: 67, beats: 0.5 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 0.5 },
      { midi: 66, beats: 0.5 },
      { midi: 64, beats: 1.0, bass: 48, chord: C_MAJ },
      { midi: 64, beats: 1.0 },
      { midi: 64, beats: 1.0, bass: 57, chord: A_MIN },
      { midi: 69, beats: 1.0, bass: 57 },
      { midi: 69, beats: 0.5 },
      { midi: 71, beats: 0.5 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 0.5 },
      { midi: 66, beats: 1.0, bass: 50, chord: D_MIN },
      { midi: 62, beats: 1.0 },
      { midi: 62, beats: 1.0, bass: 59, chord: G_MAJ },
      { midi: 71, beats: 1.0, bass: 59 },
      { midi: 71, beats: 0.5 },
      { midi: 72, beats: 0.5 },
      { midi: 71, beats: 0.5 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 1.0, bass: 52, chord: C_MAJ },
      { midi: 64, beats: 1.0 },
      { midi: 62, beats: 0.5, bass: 48, chord: C_MAJ },
      { midi: 62, beats: 0.5 },
      { midi: 64, beats: 1.0, bass: 50, chord: D_MIN },
      { midi: 69, beats: 1.0 },
      { midi: 66, beats: 1.0, bass: 50, chord: G7 },
      { midi: 67, beats: 2.5, bass: 55, chord: G_MAJ },
      { midi: 0, beats: 0.5 }
    ]
  },
  {
    id: "sonic_dash",
    title: "Seattle Sonic Speed Dash",
    bpm: 162,
    notes: [
      // Bright upbeat Green-Hill-inspired holiday dash melody!
      { midi: 72, beats: 0.5, bass: 48, chord: C_MAJ },
      { midi: 69, beats: 0.5 },
      { midi: 72, beats: 0.5 },
      { midi: 71, beats: 0.5 },
      { midi: 72, beats: 1.0, bass: 55 },
      { midi: 71, beats: 1.0 },
      { midi: 67, beats: 1.5, bass: 48, chord: C_MAJ },
      { midi: 0, beats: 0.5 },
      { midi: 69, beats: 0.5, bass: 53, chord: F_MAJ },
      { midi: 76, beats: 0.5 },
      { midi: 74, beats: 0.5 },
      { midi: 72, beats: 0.5 },
      { midi: 71, beats: 1.0, bass: 55, chord: G_MAJ },
      { midi: 72, beats: 1.0 },
      { midi: 71, beats: 1.0 },
      { midi: 67, beats: 1.0, bass: 48, chord: C_MAJ },
      { midi: 72, beats: 0.5, bass: 48, chord: C_MAJ },
      { midi: 74, beats: 0.5 },
      { midi: 76, beats: 1.0, bass: 55 },
      { midi: 79, beats: 1.0, bass: 48, chord: C_MAJ },
      { midi: 76, beats: 0.5 },
      { midi: 74, beats: 0.5 },
      { midi: 72, beats: 2.0, bass: 48, chord: C_MAJ }
    ]
  },
  {
    id: "voxel_snow",
    title: "Blocky Snowfall (Pixel Chimes)",
    bpm: 112,
    notes: [
      // Peaceful crisp pixel-marimba winter tune for Minecraft Park!
      { midi: 64, beats: 1.5, bass: 48, chord: C_MAJ },
      { midi: 67, beats: 1.5 },
      { midi: 71, beats: 1.0, bass: 55, chord: G_MAJ },
      { midi: 72, beats: 2.0, bass: 57, chord: A_MIN },
      { midi: 69, beats: 1.5, bass: 53, chord: F_MAJ },
      { midi: 67, beats: 1.5 },
      { midi: 64, beats: 2.0, bass: 48, chord: C_MAJ },
      { midi: 0, beats: 1.0 },
      { midi: 62, beats: 1.5, bass: 50, chord: D_MIN },
      { midi: 67, beats: 1.5, bass: 55, chord: G_MAJ },
      { midi: 64, beats: 1.5, bass: 57, chord: A_MIN },
      { midi: 60, beats: 2.5, bass: 48, chord: C_MAJ },
      { midi: 0, beats: 1.0 }
    ]
  },
  {
    id: "sakura_bells",
    title: "Sakura Winter Bells (Japan)",
    bpm: 118,
    notes: [
      // Sparkling Japanese pentatonic koto-and-bell winter melody for Pokemon Japan Sanctuary!
      { midi: 69, beats: 1.0, bass: 50, chord: JP_D },
      { midi: 69, beats: 1.0 },
      { midi: 71, beats: 2.0, bass: 55, chord: JP_G },
      { midi: 69, beats: 1.0, bass: 50, chord: JP_D },
      { midi: 69, beats: 1.0 },
      { midi: 71, beats: 2.0, bass: 55, chord: JP_G },
      { midi: 69, beats: 1.0, bass: 50, chord: JP_D },
      { midi: 71, beats: 1.0 },
      { midi: 74, beats: 1.0, bass: 57, chord: JP_A },
      { midi: 71, beats: 1.0 },
      { midi: 69, beats: 1.0, bass: 50, chord: JP_D },
      { midi: 66, beats: 1.0 },
      { midi: 64, beats: 2.0, bass: 57, chord: JP_A },
      { midi: 62, beats: 1.0, bass: 50, chord: JP_D },
      { midi: 64, beats: 1.0 },
      { midi: 66, beats: 1.0, bass: 55, chord: JP_G },
      { midi: 69, beats: 1.0 },
      { midi: 74, beats: 1.5, bass: 50, chord: JP_D },
      { midi: 76, beats: 0.5 },
      { midi: 74, beats: 1.0, bass: 57, chord: JP_A },
      { midi: 71, beats: 1.0 },
      { midi: 69, beats: 2.5, bass: 50, chord: JP_D },
      { midi: 0, beats: 0.5 }
    ]
  },
  {
    id: "silent_night",
    title: "Silent Night (Church Candlelight)",
    bpm: 96,
    notes: [
      // "Silent night, holy night"
      { midi: 67, beats: 1.5, bass: 48, chord: C_MAJ },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 1.0 },
      { midi: 64, beats: 3.0, bass: 48, chord: C_MAJ },
      { midi: 67, beats: 1.5, bass: 48, chord: C_MAJ },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 1.0 },
      { midi: 64, beats: 3.0, bass: 48, chord: C_MAJ },
      // "All is calm, all is bright"
      { midi: 74, beats: 2.0, bass: 55, chord: G7 },
      { midi: 74, beats: 1.0 },
      { midi: 71, beats: 3.0, bass: 55, chord: G_MAJ },
      { midi: 72, beats: 2.0, bass: 48, chord: C_MAJ },
      { midi: 72, beats: 1.0 },
      { midi: 67, beats: 3.0, bass: 48, chord: C_MAJ },
      // "Round yon Virgin Mother and Child"
      { midi: 69, beats: 2.0, bass: 53, chord: F_MAJ },
      { midi: 69, beats: 1.0 },
      { midi: 72, beats: 1.5, bass: 53, chord: F_MAJ },
      { midi: 71, beats: 0.5 },
      { midi: 69, beats: 1.0 },
      { midi: 67, beats: 1.5, bass: 48, chord: C_MAJ },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 1.0 },
      { midi: 64, beats: 3.0, bass: 48, chord: C_MAJ },
      // "Holy Infant so tender and mild"
      { midi: 69, beats: 2.0, bass: 53, chord: F_MAJ },
      { midi: 69, beats: 1.0 },
      { midi: 72, beats: 1.5, bass: 53, chord: F_MAJ },
      { midi: 71, beats: 0.5 },
      { midi: 69, beats: 1.0 },
      { midi: 67, beats: 1.5, bass: 48, chord: C_MAJ },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 1.0 },
      { midi: 64, beats: 3.0, bass: 48, chord: C_MAJ },
      // "Sleep in heavenly peace"
      { midi: 74, beats: 2.0, bass: 55, chord: G7 },
      { midi: 74, beats: 1.0 },
      { midi: 77, beats: 1.5, bass: 55, chord: G7 },
      { midi: 74, beats: 0.5 },
      { midi: 71, beats: 1.0 },
      { midi: 72, beats: 3.0, bass: 48, chord: C_MAJ },
      { midi: 76, beats: 3.0, bass: 48, chord: C_MAJ },
      // "Sleep in heavenly peace"
      { midi: 72, beats: 1.5, bass: 48, chord: C_MAJ },
      { midi: 67, beats: 0.5 },
      { midi: 64, beats: 1.0 },
      { midi: 67, beats: 1.5, bass: 55, chord: G7 },
      { midi: 65, beats: 0.5 },
      { midi: 62, beats: 1.0 },
      { midi: 60, beats: 3.0, bass: 48, chord: C_MAJ },
      { midi: 0, beats: 1.0 }
    ]
  }
];

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Keep the short mountain theme out of the ten-song jukebox.
const MOUNTAIN: MusicNote[] = [
  { midi: 62, beats: 1, bass: 43 }, { midi: 67, beats: 1, chord: [58, 62, 67] },
  { midi: 67, beats: 1, bass: 43 }, { midi: 65, beats: 0.5 }, { midi: 63, beats: 0.5 },
  { midi: 62, beats: 1, bass: 46 }, { midi: 60, beats: 1, chord: [55, 60, 63] },
  { midi: 62, beats: 1, bass: 50 }, { midi: 0, beats: 1 }
];

export class HolidayMusic {
  constructor(readonly instruments = new Instruments()) {}
  enabled = true;
  songIndex = 0;
  tempoScale = 1;
  private ctx: AudioContext | null = null;
  private mix: GainNode | null = null;
  private noteIndex = 0;
  private beats = 0;
  private nextNoteTime = 0;
  private running = false;
  private manual: SongId | null = null;
  private candidate = "";
  private candidateSince = 0;
  private pending: ReturnType<typeof regionalScore> | null = null;
  private parts = ALL_PARTS;
  private mountain = false;
  private mode: "village" | "show" | "card" = "village";
  private showStart = 0;
  private duckUntil = 0;
  private volume = -1;

  get automatic(): boolean { return this.manual === null; }
  get currentSong(): ChristmasSong { return CHRISTMAS_SONGS[this.songIndex]; }

  unlock(sharedCtx?: AudioContext | null): void {
    if (sharedCtx) this.ctx = sharedCtx;
    else if (!this.ctx && typeof window !== "undefined") {
      const AudioCtor = window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      try { if (AudioCtor) this.ctx = new AudioCtor(); } catch { return; }
    }
    if (this.ctx?.state === "suspended") void this.ctx.resume().catch(() => undefined);
  }

  start(): void {
    if (!this.running && this.ctx) this.nextNoteTime = this.ctx.currentTime + 0.05;
    this.running = true;
  }

  stop(): void {
    this.running = false;
    this.fadeOut();
  }

  setBossTempo(isBoss: boolean): void { this.tempoScale = isBoss ? 1.12 : 1; }

  nextSong(): ChristmasSong {
    this.selectSong(CHRISTMAS_SONGS[(this.songIndex + 1) % CHRISTMAS_SONGS.length].id);
    return this.currentSong;
  }

  selectSong(id: SongId): void {
    this.manual = id;
    this.pending = null;
    this.mountain = false;
    this.change(id, ALL_PARTS, (this.ctx?.currentTime ?? 0) + 0.04);
  }

  followVillage(): void {
    this.manual = null;
    this.candidate = "";
    this.pending = null;
  }

  private fadeOut(at = this.ctx?.currentTime ?? 0): void {
    if (!this.mix) return;
    this.mix.gain.cancelScheduledValues(at);
    this.mix.gain.setTargetAtTime(0, at, 0.035);
    this.mix = null;
  }

  private change(song: SongId, parts: number, start: number): void {
    this.fadeOut(start);
    this.songIndex = CHRISTMAS_SONGS.findIndex(item => item.id === song);
    this.parts = parts;
    this.noteIndex = this.beats = 0;
    this.nextNoteTime = start;
    this.volume = -1;
    this.pending = null;
    this.candidate = "";
  }

  private setMix(volume: number, when: number): void {
    if (!this.ctx) return;
    if (!this.mix) {
      this.mix = this.ctx.createGain();
      this.mix.connect(this.ctx.destination);
      this.mix.gain.value = 0;
      this.volume = -1;
    }
    if (this.volume !== volume) {
      this.mix.gain.setTargetAtTime(volume, when, 0.055);
      this.volume = volume;
    }
  }

  duck(seconds: number): void {
    if (this.ctx) this.duckUntil = Math.max(this.duckUntil, this.ctx.currentTime + seconds);
  }

  // The same clock schedules the first note and drives the camera. With no sound
  // the simulation owns the timeline, including skip and replay.
  update(sim: ChristmasFpsSimulation, speaking = false): void {
    const now = this.ctx?.currentTime ?? 0;
    const mode = sim.phase !== "tree_finale" ? "village" : sim.showingKeepsake ? "card" : "show";
    const summit = mode === "village" && sim.phase === "grinch_showdown" && this.automatic;
    const nextMode = mode !== this.mode || summit !== this.mountain;
    this.mountain = summit;
    this.setBossTempo(summit && sim.invitationStage === "clouds");
    if (nextMode) {
      this.mode = mode;
      if (mode === "show") {
        this.showStart = now - sim.finaleSeconds;
        // Fade the old mix during the victory cue, before the first bell.
        this.fadeOut(now);
        this.change("we_wish", ALL_PARTS, this.showStart);
        this.duckUntil = 0;
      } else if (mode === "card") {
        this.change("we_wish", 0, now + 0.35);
      } else {
        const score = regionalScore(sim);
        this.change(this.manual ?? score.song, this.automatic ? score.parts : ALL_PARTS, now + 0.05);
      }
    }
    if (mode === "show") {
      if (this.enabled && this.running && this.ctx?.state === "running") {
        sim.finaleSeconds = Math.min(FINALE_LENGTH, now - this.showStart);
      } else {
        this.showStart = now - sim.finaleSeconds;
        this.nextNoteTime = this.showStart + this.beats * BEAT;
      }
    }
    if (this.automatic && mode === "village" && !summit) {
      const score = regionalScore(sim);
      const key = score.song + "/" + score.parts;
      if (this.candidate !== key) {
        this.candidate = key;
        this.candidateSince = sim.elapsed;
        this.pending = null;
      }
      if (sim.elapsed - this.candidateSince > 0.35 &&
          (score.song !== this.currentSong.id || score.parts !== this.parts)) {
        this.pending = score;
      }
    }
    const quiet = speaking || now < this.duckUntil;
    const level = mode === "card" ? 0.32 : mode === "show" ? 1 : quiet ? 0.28 : 0.83;
    if (this.running && this.ctx) this.setMix(this.enabled ? level : 0, now);
    this.tick();
  }

  tick(): void {
    if (!this.running || !this.ctx || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;
    if (!this.mix) this.setMix(this.enabled ? 0.83 : 0, now);
    if (this.mode !== "show" && this.nextNoteTime < now - 0.5) this.nextNoteTime = now + 0.06;
    while (this.nextNoteTime < now + 0.28) {
      if (this.pending && (this.noteIndex === 0 || this.beats % 4 === 0)) {
        const {song, parts} = this.pending;
        if (this.currentSong.id !== song) {
          const volume = this.volume;
          this.change(song, parts, this.nextNoteTime);
          this.setMix(volume, this.nextNoteTime);
        } else {
          this.parts = parts;
          this.pending = null;
        }
      }
      const song = this.currentSong;
      const notes = this.mountain ? MOUNTAIN : song.notes;
      if (this.noteIndex >= notes.length) break;
      const note = notes[this.noteIndex];
      const duration = note.beats * (this.mountain ? 0.5 : 60 / song.bpm) / this.tempoScale;
      const at = this.nextNoteTime;
      const parts = this.mode !== "show" ? this.parts : this.beats < 6 ? 0 : this.beats < 12 ? CHORDS : ALL_PARTS;
      if (this.enabled && at >= now - 0.08) {
        if (this.mode === "show") {
          for (const phrase of ANSWERS) {
            phrase.notes.forEach((pitch,i) => {
              const beat = phrase.beat + i*0.5;
              if (beat >= this.beats && beat < this.beats + note.beats) {
                this.answer(phrase.voice, pitch, at+(beat-this.beats)*BEAT);
              }
            });
          }
        }
        if (note.midi > 0) this.scheduleBellNote(midiToFreq(note.midi), at, duration);
        if (parts & CHORDS) note.chord?.forEach((pitch, i) => {
          this.scheduleChordVoice(midiToFreq(pitch), at + i * 0.032, Math.min(duration * 2.2, 0.85));
        });
        if (note.bass && (parts & BASS)) this.scheduleWarmBass(midiToFreq(note.bass), at, Math.min(duration * 2, 0.9));
        if (note.bass && (parts & SLEIGH)) this.scheduleSleighTick(at);
      }
      this.beats += note.beats;
      this.nextNoteTime = this.mode === "show" ? this.showStart + this.beats * BEAT : at + duration;
      this.noteIndex++;
      if (this.noteIndex === notes.length && this.mode !== "show") this.noteIndex = this.beats = 0;
    }
  }

  private answer(voice: Instrument, pitch: number, at: number): void {
    if (!this.ctx || !this.mix) return;
    const freq = midiToFreq(pitch);
    if (this.instruments.play(this.ctx,this.mix,voice,freq,at,0.29,0.024)) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = voice === "horn" ? "triangle" : "sine";
    osc.frequency.setValueAtTime(freq,at);
    gain.gain.setValueAtTime(0.0001,at);
    gain.gain.linearRampToValueAtTime(0.012,at+0.028);
    gain.gain.exponentialRampToValueAtTime(0.0001,at+0.27);
    osc.connect(gain);
    gain.connect(this.mix);
    osc.start(at);
    osc.stop(at+0.28);
  }

  private scheduleBellNote(freq: number, startTime: number, duration: number): void {
    if (!this.ctx) return;
    try {
      const opening = this.mode === "show" && this.noteIndex < 3;
      const voice = opening ? (this.noteIndex === 2 ? "celesta" : "glock") :
        leadVoice(this.currentSong.id,this.mountain);
      if (voice && this.instruments.play(this.ctx,this.mix!,voice,freq,startTime,
        Math.min(1.12,duration*1.36),voice === "glock" ? 0.17 : 0.085)) return;
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const overGain = this.ctx.createGain();

      osc.type = opening ? "sine" : this.currentSong.id === "voxel_snow" ? "square" : "triangle";
      osc.frequency.setValueAtTime(freq, startTime);
      overtone.type = "sine";
      overtone.frequency.setValueAtTime(freq * (opening && this.noteIndex === 2 ? 3 : 2), startTime);

      const rel = Math.max(0.16, Math.min(duration * 0.95, this.mode === "show" ? 1.1 : 0.72));
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.062, startTime + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + rel);

      overGain.gain.setValueAtTime(0.0001, startTime);
      overGain.gain.linearRampToValueAtTime(0.02, startTime + 0.01);
      overGain.gain.exponentialRampToValueAtTime(0.0001, startTime + rel * 0.65);

      osc.connect(gain);
      overtone.connect(overGain);
      gain.connect(this.mix!);
      overGain.connect(this.mix!);

      osc.start(startTime);
      overtone.start(startTime);
      osc.stop(startTime + rel + 0.03);
      overtone.stop(startTime + rel + 0.03);
    } catch {
      // Ignore
    }
  }

  private scheduleChordVoice(freq: number, startTime: number, duration: number): void {
    if (!this.ctx) return;
    try {
      const voice = this.mode === "show" && this.beats >= 18 ? "choir" :
        this.currentSong.id === "frosty" || this.currentSong.id === "santa_claus" ? "pizz" : "strings";
      if (this.instruments.play(this.ctx,this.mix!,voice,freq,startTime,duration,voice === "choir" ? 0.038 : 0.027)) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const strings = this.mode === "show" || (this.currentSong.id === "we_wish" && !!(this.parts & BASS));
      osc.type = strings || this.currentSong.id === "frosty" ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.018, startTime + (strings ? 0.13 : 0.025));
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
      osc.connect(gain);
      gain.connect(this.mix!);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.03);
    } catch {
      // Ignore
    }
  }

  private scheduleWarmBass(freq: number, startTime: number, duration: number): void {
    if (!this.ctx) return;
    try {
      if (this.instruments.play(this.ctx,this.mix!,this.mode==="show" || this.mountain ? "horn" : "strings",
        freq,startTime,duration,0.048)) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.038, startTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
      osc.connect(gain);
      gain.connect(this.mix!);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.03);
    } catch {
      // Ignore
    }
  }

  private scheduleSleighTick(startTime: number): void {
    if (!this.ctx) return;
    try {
      if (this.instruments.play(this.ctx,this.mix!,"sleigh",1,startTime,0.21,0.039)) return;
      for (let i = 0; i < 2; i += 1) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(i === 0 ? 3520 : 4186, startTime + i * 0.018);
        gain.gain.setValueAtTime(0.0001, startTime + i * 0.018);
        gain.gain.linearRampToValueAtTime(0.01, startTime + i * 0.018 + 0.005);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + i * 0.018 + 0.07);
        osc.connect(gain);
        gain.connect(this.mix!);
        osc.start(startTime + i * 0.018);
        osc.stop(startTime + i * 0.018 + 0.085);
      }
    } catch {
      // Ignore
    }
  }
}
