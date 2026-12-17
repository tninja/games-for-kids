export type SongId = "rudolph" | "jingle_bells" | "frosty" | "santa_claus" | "we_wish";

export interface MusicNote {
  /** MIDI note number, or 0 for rest */
  midi: number;
  /** Duration in beats */
  beats: number;
  /** Optional gentle warm bass accompaniment MIDI note */
  bass?: number;
}

export interface ChristmasSong {
  id: SongId;
  title: string;
  bpm: number;
  notes: readonly MusicNote[];
}

export const CHRISTMAS_SONGS: readonly ChristmasSong[] = [
  {
    id: "rudolph",
    title: "Rudolph the Red-Nosed Reindeer",
    bpm: 136,
    notes: [
      // "Ru-dolph the red-nosed rein-deer"
      { midi: 67, beats: 0.5, bass: 48 },
      { midi: 69, beats: 1.0 },
      { midi: 67, beats: 0.5 },
      { midi: 64, beats: 1.0, bass: 55 },
      { midi: 72, beats: 1.0, bass: 48 },
      { midi: 69, beats: 1.0 },
      { midi: 67, beats: 2.0, bass: 55 },
      // "Had a ve-ry shi-ny nose"
      { midi: 67, beats: 0.5, bass: 48 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 0.5 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 1.0, bass: 55 },
      { midi: 72, beats: 1.0 },
      { midi: 71, beats: 3.0, bass: 50 },
      { midi: 0, beats: 1.0 },
      // "And if you e-ver saw it"
      { midi: 65, beats: 0.5, bass: 50 },
      { midi: 67, beats: 1.0 },
      { midi: 65, beats: 0.5 },
      { midi: 62, beats: 1.0, bass: 55 },
      { midi: 71, beats: 1.0, bass: 50 },
      { midi: 69, beats: 1.0 },
      { midi: 67, beats: 2.0, bass: 55 },
      // "You would e-ven say it glows"
      { midi: 67, beats: 0.5, bass: 50 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 0.5 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 1.0, bass: 55 },
      { midi: 69, beats: 1.0 },
      { midi: 64, beats: 3.0, bass: 48 },
      { midi: 0, beats: 1.0 },
      // "All of the o-ther rein-deer"
      { midi: 67, beats: 0.5, bass: 48 },
      { midi: 69, beats: 1.0 },
      { midi: 67, beats: 0.5 },
      { midi: 64, beats: 1.0, bass: 55 },
      { midi: 72, beats: 1.0, bass: 48 },
      { midi: 69, beats: 1.0 },
      { midi: 67, beats: 2.0, bass: 55 },
      // "Used to laugh and call him names"
      { midi: 67, beats: 0.5, bass: 48 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 0.5 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 1.0, bass: 55 },
      { midi: 72, beats: 1.0 },
      { midi: 71, beats: 3.0, bass: 50 },
      { midi: 0, beats: 1.0 },
      // "They ne-ver let poor Ru-dolph"
      { midi: 65, beats: 0.5, bass: 50 },
      { midi: 67, beats: 1.0 },
      { midi: 65, beats: 0.5 },
      { midi: 62, beats: 1.0, bass: 55 },
      { midi: 71, beats: 1.0, bass: 50 },
      { midi: 69, beats: 1.0 },
      { midi: 67, beats: 2.0, bass: 55 },
      // "Join in a-ny rein-deer games"
      { midi: 67, beats: 0.5, bass: 55 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 0.5 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 1.0, bass: 55 },
      { midi: 74, beats: 1.0 },
      { midi: 72, beats: 3.0, bass: 48 },
      { midi: 0, beats: 1.0 }
    ]
  },
  {
    id: "jingle_bells",
    title: "Jingle Bells",
    bpm: 146,
    notes: [
      // "Jin-gle bells, jin-gle bells, jin-gle all the way"
      { midi: 64, beats: 1.0, bass: 48 },
      { midi: 64, beats: 1.0 },
      { midi: 64, beats: 2.0, bass: 55 },
      { midi: 64, beats: 1.0, bass: 48 },
      { midi: 64, beats: 1.0 },
      { midi: 64, beats: 2.0, bass: 55 },
      { midi: 64, beats: 1.0, bass: 48 },
      { midi: 67, beats: 1.0 },
      { midi: 60, beats: 1.5, bass: 55 },
      { midi: 62, beats: 0.5 },
      { midi: 64, beats: 3.5, bass: 48 },
      { midi: 0, beats: 0.5 },
      // "Oh what fun it is to ride in a one-horse o-pen sleigh"
      { midi: 65, beats: 1.0, bass: 53 },
      { midi: 65, beats: 1.0 },
      { midi: 65, beats: 1.5, bass: 48 },
      { midi: 65, beats: 0.5 },
      { midi: 65, beats: 1.0, bass: 48 },
      { midi: 64, beats: 1.0 },
      { midi: 64, beats: 1.0, bass: 55 },
      { midi: 64, beats: 0.5 },
      { midi: 64, beats: 0.5 },
      { midi: 64, beats: 1.0, bass: 50 },
      { midi: 62, beats: 1.0 },
      { midi: 62, beats: 1.0, bass: 55 },
      { midi: 64, beats: 1.0 },
      { midi: 62, beats: 2.0, bass: 50 },
      { midi: 67, beats: 2.0, bass: 55 },
      // Repeat final joyous phrase
      { midi: 64, beats: 1.0, bass: 48 },
      { midi: 64, beats: 1.0 },
      { midi: 64, beats: 2.0, bass: 55 },
      { midi: 64, beats: 1.0, bass: 48 },
      { midi: 64, beats: 1.0 },
      { midi: 64, beats: 2.0, bass: 55 },
      { midi: 64, beats: 1.0, bass: 48 },
      { midi: 67, beats: 1.0 },
      { midi: 60, beats: 1.5, bass: 55 },
      { midi: 62, beats: 0.5 },
      { midi: 64, beats: 3.5, bass: 48 },
      { midi: 0, beats: 0.5 },
      { midi: 65, beats: 1.0, bass: 53 },
      { midi: 65, beats: 1.0 },
      { midi: 65, beats: 1.5, bass: 48 },
      { midi: 65, beats: 0.5 },
      { midi: 65, beats: 1.0, bass: 48 },
      { midi: 64, beats: 1.0 },
      { midi: 64, beats: 1.0, bass: 55 },
      { midi: 64, beats: 0.5 },
      { midi: 64, beats: 0.5 },
      { midi: 67, beats: 1.0, bass: 55 },
      { midi: 67, beats: 1.0 },
      { midi: 65, beats: 1.0, bass: 55 },
      { midi: 62, beats: 1.0 },
      { midi: 60, beats: 3.5, bass: 48 },
      { midi: 0, beats: 0.5 }
    ]
  },
  {
    id: "frosty",
    title: "Frosty the Snowman",
    bpm: 138,
    notes: [
      // "Fros-ty the snow-man was a jol-ly hap-py soul"
      { midi: 67, beats: 2.0, bass: 48 },
      { midi: 64, beats: 1.5 },
      { midi: 65, beats: 0.5 },
      { midi: 67, beats: 1.0, bass: 55 },
      { midi: 72, beats: 2.0, bass: 48 },
      { midi: 71, beats: 0.5 },
      { midi: 72, beats: 0.5 },
      { midi: 74, beats: 1.0, bass: 53 },
      { midi: 72, beats: 1.0 },
      { midi: 71, beats: 1.0, bass: 55 },
      { midi: 69, beats: 1.0 },
      { midi: 67, beats: 3.0, bass: 48 },
      { midi: 0, beats: 1.0 },
      // "With a corn-cob pipe and a but-ton nose and two eyes made out of coal"
      { midi: 71, beats: 0.5, bass: 53 },
      { midi: 72, beats: 0.5 },
      { midi: 74, beats: 1.0 },
      { midi: 72, beats: 1.0 },
      { midi: 71, beats: 1.0, bass: 48 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 1.5 },
      { midi: 64, beats: 0.5, bass: 55 },
      { midi: 67, beats: 0.5 },
      { midi: 69, beats: 1.0, bass: 53 },
      { midi: 67, beats: 1.0 },
      { midi: 65, beats: 1.0, bass: 55 },
      { midi: 64, beats: 1.0 },
      { midi: 62, beats: 1.0 },
      { midi: 60, beats: 3.0, bass: 48 },
      { midi: 0, beats: 1.0 }
    ]
  },
  {
    id: "santa_claus",
    title: "Santa Claus Is Comin' to Town",
    bpm: 142,
    notes: [
      // "You bet-ter watch out, you bet-ter not cry"
      { midi: 67, beats: 0.5, bass: 48 },
      { midi: 64, beats: 0.5 },
      { midi: 65, beats: 0.5 },
      { midi: 67, beats: 1.0, bass: 55 },
      { midi: 67, beats: 1.0 },
      { midi: 67, beats: 0.5, bass: 53 },
      { midi: 69, beats: 0.5 },
      { midi: 71, beats: 0.5 },
      { midi: 72, beats: 1.0, bass: 48 },
      { midi: 72, beats: 1.5 },
      // "Bet-ter not pout I'm tel-ling you why"
      { midi: 64, beats: 0.5, bass: 48 },
      { midi: 65, beats: 0.5 },
      { midi: 67, beats: 1.0, bass: 55 },
      { midi: 67, beats: 1.0 },
      { midi: 67, beats: 0.5, bass: 53 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 0.5 },
      { midi: 65, beats: 1.0, bass: 50 },
      { midi: 65, beats: 1.5 },
      // "San-ta Claus is com-in' to town!"
      { midi: 64, beats: 1.0, bass: 48 },
      { midi: 67, beats: 1.0 },
      { midi: 60, beats: 1.0, bass: 57 },
      { midi: 64, beats: 1.0 },
      { midi: 62, beats: 1.0, bass: 50 },
      { midi: 65, beats: 1.0, bass: 55 },
      { midi: 59, beats: 1.0 },
      { midi: 60, beats: 3.0, bass: 48 },
      { midi: 0, beats: 1.0 }
    ]
  },
  {
    id: "we_wish",
    title: "We Wish You a Merry Christmas",
    bpm: 138,
    notes: [
      { midi: 62, beats: 1.0, bass: 55 },
      { midi: 67, beats: 1.0, bass: 55 },
      { midi: 67, beats: 0.5 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 0.5 },
      { midi: 66, beats: 0.5 },
      { midi: 64, beats: 1.0, bass: 48 },
      { midi: 64, beats: 1.0 },
      { midi: 64, beats: 1.0, bass: 57 },
      { midi: 69, beats: 1.0, bass: 57 },
      { midi: 69, beats: 0.5 },
      { midi: 71, beats: 0.5 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 0.5 },
      { midi: 66, beats: 1.0, bass: 50 },
      { midi: 62, beats: 1.0 },
      { midi: 62, beats: 1.0, bass: 59 },
      { midi: 71, beats: 1.0, bass: 59 },
      { midi: 71, beats: 0.5 },
      { midi: 72, beats: 0.5 },
      { midi: 71, beats: 0.5 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 1.0, bass: 52 },
      { midi: 64, beats: 1.0 },
      { midi: 62, beats: 0.5, bass: 48 },
      { midi: 62, beats: 0.5 },
      { midi: 64, beats: 1.0, bass: 50 },
      { midi: 69, beats: 1.0 },
      { midi: 66, beats: 1.0, bass: 50 },
      { midi: 67, beats: 2.5, bass: 55 },
      { midi: 0, beats: 0.5 }
    ]
  }
];

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export class HolidayMusic {
  enabled = true;
  songIndex = 0;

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

  /** Call once per animation frame to schedule upcoming holiday music box notes cleanly. */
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
      const secPerBeat = 60 / song.bpm;
      const dur = note.beats * secPerBeat;

      if (note.midi > 0) {
        this.scheduleBellNote(midiToFreq(note.midi), this.nextNoteTime, dur);
      }
      if (note.bass && note.bass > 0) {
        this.scheduleWarmBass(midiToFreq(note.bass), this.nextNoteTime, Math.min(dur * 2, 0.9));
        this.scheduleSleighTick(this.nextNoteTime);
      }

      this.nextNoteTime += dur;
      this.noteIndex += 1;
      if (this.noteIndex >= song.notes.length) {
        this.noteIndex = 0;
        // Auto-rotate through the Christmas song playlist!
        this.songIndex = (this.songIndex + 1) % CHRISTMAS_SONGS.length;
      }
    }
  }

  private scheduleBellNote(freq: number, startTime: number, duration: number): void {
    if (!this.ctx) return;
    try {
      // Warm celesta / music-box chime: fundamental sine + soft octave shimmer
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
      gain.gain.linearRampToValueAtTime(0.068, startTime + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + rel);

      overGain.gain.setValueAtTime(0.0001, startTime);
      overGain.gain.linearRampToValueAtTime(0.022, startTime + 0.01);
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
      // Ignore Web Audio errors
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
      gain.gain.linearRampToValueAtTime(0.042, startTime + 0.03);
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
      // Delicate high metallic sleigh-bell shimmer
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(3520, startTime);
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.012, startTime + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.075);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + 0.09);
    } catch {
      // Ignore
    }
  }
}
