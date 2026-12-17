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
    bpm: 138,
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

export class HolidayMusic {
  enabled = true;
  songIndex = 0;
  tempoScale = 1.0;

  private ctx: AudioContext | null = null;
  private noteIndex = 0;
  private nextNoteTime = 0;
  private running = false;

  get currentSong(): ChristmasSong {
    return CHRISTMAS_SONGS[this.songIndex % CHRISTMAS_SONGS.length];
  }

  unlock(sharedCtx?: AudioContext | null): void {
    if (sharedCtx) {
      this.ctx = sharedCtx;
    } else if (!this.ctx && typeof window !== "undefined") {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtor) {
        try {
          this.ctx = new AudioCtor();
        } catch {
          this.ctx = null;
        }
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => undefined);
    }
  }

  start(): void {
    this.running = true;
    if (this.ctx) {
      this.nextNoteTime = Math.max(this.ctx.currentTime + 0.05, this.nextNoteTime);
    }
  }

  stop(): void {
    this.running = false;
  }

  setBossTempo(isBoss: boolean): void {
    this.tempoScale = isBoss ? 1.12 : 1.0;
  }

  nextSong(): ChristmasSong {
    this.songIndex = (this.songIndex + 1) % CHRISTMAS_SONGS.length;
    this.noteIndex = 0;
    if (this.ctx) {
      this.nextNoteTime = this.ctx.currentTime + 0.08;
    }
    return this.currentSong;
  }

  selectSong(id: SongId): void {
    const idx = CHRISTMAS_SONGS.findIndex((s) => s.id === id);
    if (idx >= 0 && idx !== this.songIndex) {
      this.songIndex = idx;
      this.noteIndex = 0;
      if (this.ctx) {
        this.nextNoteTime = this.ctx.currentTime + 0.1;
      }
    }
  }

  tick(): void {
    if (!this.running || !this.enabled || !this.ctx) return;
    if (this.ctx.state !== "running") return;

    const now = this.ctx.currentTime;
    if (this.nextNoteTime < now - 0.5) {
      this.nextNoteTime = now + 0.06;
    }

    const lookAhead = 0.28;
    while (this.nextNoteTime < now + lookAhead) {
      const song = this.currentSong;
      const note = song.notes[this.noteIndex];
      const secPerBeat = 60 / (song.bpm * this.tempoScale);
      const dur = note.beats * secPerBeat;

      if (note.midi > 0) {
        this.scheduleBellNote(midiToFreq(note.midi), this.nextNoteTime, dur);
      }
      if (note.chord && note.chord.length > 0) {
        for (let c = 0; c < note.chord.length; c += 1) {
          this.scheduleChordVoice(
            midiToFreq(note.chord[c]),
            this.nextNoteTime + c * 0.032,
            Math.min(dur * 2.2, 0.85)
          );
        }
      }
      if (note.bass && note.bass > 0) {
        this.scheduleWarmBass(midiToFreq(note.bass), this.nextNoteTime, Math.min(dur * 2, 0.9));
        this.scheduleSleighTick(this.nextNoteTime);
      }

      this.nextNoteTime += dur;
      this.noteIndex += 1;
      if (this.noteIndex >= song.notes.length) {
        this.noteIndex = 0;
        this.songIndex = (this.songIndex + 1) % CHRISTMAS_SONGS.length;
      }
    }
  }

  private scheduleBellNote(freq: number, startTime: number, duration: number): void {
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const overGain = this.ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, startTime);
      overtone.type = "sine";
      overtone.frequency.setValueAtTime(freq * 2, startTime);

      const rel = Math.max(0.16, Math.min(duration * 0.95, 0.72));
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.062, startTime + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + rel);

      overGain.gain.setValueAtTime(0.0001, startTime);
      overGain.gain.linearRampToValueAtTime(0.02, startTime + 0.01);
      overGain.gain.exponentialRampToValueAtTime(0.0001, startTime + rel * 0.65);

      osc.connect(gain);
      overtone.connect(overGain);
      gain.connect(this.ctx.destination);
      overGain.connect(this.ctx.destination);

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
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.018, startTime + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.03);
    } catch {
      // Ignore
    }
  }

  private scheduleWarmBass(freq: number, startTime: number, duration: number): void {
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.038, startTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.03);
    } catch {
      // Ignore
    }
  }

  private scheduleSleighTick(startTime: number): void {
    if (!this.ctx) return;
    try {
      for (let i = 0; i < 2; i += 1) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(i === 0 ? 3520 : 4186, startTime + i * 0.018);
        gain.gain.setValueAtTime(0.0001, startTime + i * 0.018);
        gain.gain.linearRampToValueAtTime(0.01, startTime + i * 0.018 + 0.005);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + i * 0.018 + 0.07);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(startTime + i * 0.018);
        osc.stop(startTime + i * 0.018 + 0.085);
      }
    } catch {
      // Ignore
    }
  }
}
