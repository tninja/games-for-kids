import type { VanHelsingSimulation } from "./game";
import type { UiKey } from "./i18n";

export type VanHelsingMusicTheme =
  | "title"
  | "paris_prowl"
  | "paris_hyde"
  | "vatican_nave"
  | "confession"
  | "armory"
  | "transylvania_village"
  | "vampire_brides"
  | "castle_dracula"
  | "dracula_werewolf"
  | "victory";

interface ThemeSpec {
  bpm: number;
  enrageBpm?: number;
  style: "orchestra" | "organ" | "clockwork";
  volume: number;
  padChords: readonly (readonly number[])[]; // 4 bars
  bass: readonly number[]; // 32 eighth-note steps
  melody: readonly number[]; // 32 eighth-note steps
  arpOffsets: readonly number[];
  percussion: "none" | "light" | "driving" | "clockwork";
  bellBar0?: number; // Optional cathedral bell MIDI note on beat 0
}

const midiHz = (midi: number): number => 440 * 2 ** ((midi - 69) / 12);

// Authentic 2004 Van Helsing gothic D-harmonic-minor / C-Dorian / steampunk clockwork themes
export const MUSIC_TRACKS: Record<VanHelsingMusicTheme, ThemeSpec> = {
  title: {
    bpm: 92,
    style: "orchestra",
    volume: 0.78,
    padChords: [
      [50, 57, 62, 65], // Dm
      [46, 53, 58, 62], // Bb
      [43, 50, 55, 58], // Gm
      [45, 52, 57, 61]  // A7 (harmonic minor leading tone C#)
    ],
    bass: [
      38, 0, 0, 38, 45, 0, 38, 0,  34, 0, 0, 34, 41, 0, 34, 0,
      31, 0, 0, 31, 38, 0, 34, 0,  33, 0, 40, 0, 45, 0, 37, 0
    ],
    melody: [
      62, 0, 65, 69, 0, 70, 69, 0,  65, 0, 62, 58, 0, 62, 65, 0,
      67, 0, 70, 74, 0, 70, 67, 0,  69, 0, 64, 61, 0, 64, 69, 0
    ],
    arpOffsets: [0, 7, 12, 15, 12, 7, 3, 7],
    percussion: "light",
    bellBar0: 62
  },
  paris_prowl: {
    bpm: 112,
    style: "orchestra",
    volume: 0.76,
    padChords: [
      [50, 57, 62, 65], // Dm
      [51, 58, 63, 67], // Eb (gothic Phrygian tension!)
      [50, 57, 62, 65], // Dm
      [45, 52, 57, 61]  // A
    ],
    bass: [
      38, 0, 38, 45, 0, 38, 41, 0,  39, 0, 39, 46, 0, 39, 43, 0,
      38, 0, 38, 45, 0, 38, 41, 0,  33, 0, 37, 40, 45, 0, 40, 37
    ],
    melody: [
      74, 0, 0, 77, 76, 0, 74, 0,  75, 0, 0, 70, 67, 0, 70, 0,
      74, 0, 77, 81, 0, 77, 74, 0,  73, 0, 0, 76, 81, 0, 0, 0
    ],
    arpOffsets: [0, 3, 7, 12, 15, 12, 7, 3],
    percussion: "light",
    bellBar0: 50
  },
  paris_hyde: {
    bpm: 138,
    enrageBpm: 152,
    style: "orchestra",
    volume: 0.88,
    padChords: [
      [50, 57, 62, 65], // Dm
      [46, 53, 58, 62], // Bb
      [48, 55, 60, 64], // C
      [45, 52, 57, 61]  // A7
    ],
    bass: [
      38, 38, 45, 38, 41, 38, 45, 38,  34, 34, 41, 34, 38, 34, 41, 34,
      36, 36, 43, 36, 40, 36, 43, 36,  33, 33, 40, 33, 45, 40, 37, 33
    ],
    melody: [
      74, 0, 74, 77, 81, 0, 77, 74,  70, 0, 70, 74, 77, 0, 74, 70,
      72, 0, 72, 76, 79, 0, 76, 72,  73, 0, 76, 81, 85, 0, 81, 76
    ],
    arpOffsets: [0, 7, 12, 15, 19, 15, 12, 7],
    percussion: "driving",
    bellBar0: 62
  },
  vatican_nave: {
    bpm: 76,
    style: "organ",
    volume: 0.72,
    padChords: [
      [48, 55, 60, 63], // Cm
      [44, 51, 56, 60], // Ab
      [41, 48, 53, 56], // Fm
      [43, 50, 55, 59]  // G
    ],
    bass: [
      36, 0, 0, 0, 43, 0, 0, 0,  32, 0, 0, 0, 39, 0, 0, 0,
      29, 0, 0, 0, 36, 0, 0, 0,  31, 0, 0, 0, 38, 0, 43, 0
    ],
    melody: [
      67, 0, 0, 72, 70, 0, 67, 0,  68, 0, 0, 72, 75, 0, 72, 0,
      68, 0, 65, 68, 72, 0, 68, 0,  67, 0, 0, 71, 74, 0, 67, 0
    ],
    arpOffsets: [0, 7, 12, 15],
    percussion: "none",
    bellBar0: 60
  },
  confession: {
    bpm: 62,
    style: "organ",
    volume: 0.56,
    padChords: [
      [48, 55, 60, 63], // Cm
      [41, 48, 53, 56], // Fm
      [44, 51, 56, 60], // Ab
      [43, 48, 55, 59]  // Gsus -> G
    ],
    bass: [
      36, 0, 0, 0, 0, 0, 0, 0,  29, 0, 0, 0, 0, 0, 0, 0,
      32, 0, 0, 0, 0, 0, 0, 0,  31, 0, 0, 0, 0, 0, 0, 0
    ],
    melody: [
      63, 0, 0, 0, 67, 0, 0, 0,  65, 0, 0, 0, 68, 0, 0, 0,
      67, 0, 0, 0, 63, 0, 0, 0,  62, 0, 0, 0, 59, 0, 0, 0
    ],
    arpOffsets: [0, 7, 12],
    percussion: "none"
  },
  armory: {
    bpm: 116,
    style: "clockwork",
    volume: 0.74,
    padChords: [
      [43, 50, 55, 58], // Gm
      [39, 46, 51, 55], // Eb
      [48, 55, 60, 63], // Cm
      [50, 54, 57, 62]  // D7
    ],
    bass: [
      43, 0, 50, 0, 46, 0, 50, 0,  39, 0, 46, 0, 43, 0, 46, 0,
      48, 0, 55, 0, 51, 0, 55, 0,  50, 0, 54, 0, 57, 0, 50, 0
    ],
    melody: [
      67, 0, 70, 74, 0, 70, 67, 0,  75, 0, 74, 70, 0, 67, 70, 0,
      72, 0, 75, 79, 0, 75, 72, 0,  74, 0, 78, 81, 0, 74, 69, 0
    ],
    arpOffsets: [0, 3, 7, 12, 7, 3, 10, 7],
    percussion: "clockwork"
  },
  transylvania_village: {
    bpm: 96,
    style: "orchestra",
    volume: 0.76,
    padChords: [
      [45, 52, 57, 60], // Am
      [41, 48, 53, 57], // F
      [40, 47, 52, 56], // E (Carpathian Phrygian!)
      [45, 52, 57, 60]  // Am
    ],
    bass: [
      33, 0, 0, 40, 33, 0, 36, 0,  29, 0, 0, 36, 29, 0, 33, 0,
      28, 0, 35, 0, 32, 0, 35, 0,  33, 0, 40, 0, 33, 0, 0, 0
    ],
    melody: [
      69, 0, 72, 76, 0, 77, 76, 0,  72, 0, 69, 65, 0, 69, 72, 0,
      71, 0, 68, 64, 0, 68, 71, 0,  69, 0, 76, 72, 0, 69, 0, 0
    ],
    arpOffsets: [0, 7, 12, 15, 12, 7, 3, 7],
    percussion: "light",
    bellBar0: 57
  },
  vampire_brides: {
    bpm: 142,
    style: "orchestra",
    volume: 0.86,
    padChords: [
      [52, 59, 64, 67], // Em
      [48, 55, 60, 64], // C
      [45, 52, 57, 60], // Am
      [47, 54, 59, 63]  // B7
    ],
    bass: [
      40, 40, 47, 40, 43, 40, 47, 40,  36, 36, 43, 36, 40, 36, 43, 36,
      33, 33, 40, 33, 36, 33, 40, 33,  35, 35, 42, 35, 47, 42, 39, 35
    ],
    melody: [
      76, 0, 79, 83, 0, 79, 76, 74,  72, 0, 76, 79, 0, 76, 72, 71,
      69, 0, 72, 76, 0, 72, 69, 67,  71, 0, 75, 78, 83, 0, 78, 75
    ],
    arpOffsets: [0, 3, 7, 12, 15, 12, 7, 3],
    percussion: "driving"
  },
  castle_dracula: {
    bpm: 108,
    style: "organ",
    volume: 0.82,
    padChords: [
      [45, 52, 57, 60], // Am
      [46, 53, 58, 62], // Bb (Neapolitan gothic dread!)
      [43, 50, 55, 58], // Gm
      [40, 47, 52, 56]  // E7
    ],
    bass: [
      33, 0, 33, 40, 0, 33, 36, 0,  34, 0, 34, 41, 0, 34, 38, 0,
      31, 0, 31, 38, 0, 31, 34, 0,  28, 0, 32, 35, 40, 0, 35, 32
    ],
    melody: [
      69, 0, 0, 72, 76, 0, 72, 0,  70, 0, 0, 74, 77, 0, 74, 0,
      67, 0, 70, 74, 0, 70, 67, 0,  68, 0, 71, 76, 80, 0, 76, 0
    ],
    arpOffsets: [0, 7, 12, 15],
    percussion: "light",
    bellBar0: 57
  },
  dracula_werewolf: {
    bpm: 148,
    enrageBpm: 162,
    style: "orchestra",
    volume: 0.92,
    padChords: [
      [50, 57, 62, 65], // Dm
      [48, 55, 60, 63], // Cm
      [46, 53, 58, 62], // Bb
      [45, 52, 57, 61]  // A7
    ],
    bass: [
      38, 38, 45, 38, 50, 38, 45, 38,  36, 36, 43, 36, 48, 36, 43, 36,
      34, 34, 41, 34, 46, 34, 41, 34,  33, 33, 40, 33, 45, 40, 37, 33
    ],
    melody: [
      74, 77, 81, 0, 86, 0, 81, 77,  75, 79, 84, 0, 79, 0, 75, 72,
      70, 74, 77, 0, 82, 0, 77, 74,  73, 76, 81, 85, 88, 0, 85, 81
    ],
    arpOffsets: [0, 7, 12, 15, 19, 24, 19, 12],
    percussion: "driving",
    bellBar0: 50
  },
  victory: {
    bpm: 108,
    style: "orchestra",
    volume: 0.82,
    padChords: [
      [50, 57, 62, 66], // D major dawn!
      [46, 53, 58, 62], // Bb
      [48, 55, 60, 64], // C
      [50, 57, 62, 66]  // D
    ],
    bass: [
      38, 0, 45, 38, 0, 45, 50, 0,  34, 0, 41, 34, 0, 41, 46, 0,
      36, 0, 43, 36, 0, 43, 48, 0,  38, 0, 45, 0, 50, 0, 38, 0
    ],
    melody: [
      74, 0, 78, 81, 0, 86, 81, 0,  77, 0, 74, 77, 81, 0, 77, 0,
      79, 0, 76, 79, 84, 0, 79, 0,  81, 0, 78, 81, 86, 0, 0, 0
    ],
    arpOffsets: [0, 4, 7, 12, 16, 12, 7, 4],
    percussion: "light",
    bellBar0: 74
  }
};

export function resolveMusicTheme(sim: VanHelsingSimulation): {
  theme: VanHelsingMusicTheme;
  enraged: boolean;
} {
  if (sim.phase === "victory_finale") {
    return { theme: "victory", enraged: false };
  }
  if (sim.phase === "title" || sim.phase === "narration") {
    return { theme: "title", enraged: false };
  }
  if (sim.phase === "confession") {
    return { theme: "confession", enraged: false };
  }
  if (sim.phase === "armory") {
    return { theme: "armory", enraged: false };
  }
  if (sim.zone === "vatican_sanctuary") {
    if (sim.armoryUnlocked && sim.z > 4.2) {
      return { theme: "armory", enraged: false };
    }
    return { theme: "vatican_nave", enraged: false };
  }
  if (sim.zone === "transylvania_hub") {
    if (sim.stage === "act1_defeat_marishka") {
      return { theme: "vampire_brides", enraged: false };
    }
    return { theme: "transylvania_village", enraged: false };
  }
  if (sim.zone === "prologue_1887") {
    return { theme: "paris_hyde", enraged: true };
  }
  if (sim.zone === "windmill_lab" || sim.zone === "carriage_crypt") {
    return { theme: "vampire_brides", enraged: false };
  }
  if (sim.zone === "budapest_ballroom") {
    return {
      theme: sim.stage === "act3b_ballroom_breakout" ? "vampire_brides" : "castle_dracula",
      enraged: false
    };
  }
  if (sim.zone === "castle_gallery") {
    return { theme: sim.stage === "act4_defeat_brides" ? "vampire_brides" : "castle_dracula", enraged: false };
  }
  if (sim.zone === "dracula_spire") {
    return { theme: "dracula_werewolf", enraged: sim.stage === "act5_cure_race" };
  }

  // Paris Notre-Dame
  const hyde = sim.findTarget("paris_mr_hyde");
  if (sim.stage === "defeat_hyde" && hyde && hyde.alive) {
    return { theme: "paris_hyde", enraged: hyde.enraged };
  }
  return { theme: "paris_prowl", enraged: false };
}

export function getMusicTrackTitleKey(theme: VanHelsingMusicTheme, enraged: boolean): UiKey {
  switch (theme) {
    case "title":
      return "trackTitle";
    case "paris_prowl":
      return "trackParisProwl";
    case "paris_hyde":
      return enraged ? "trackParisHydeEnraged" : "trackParisHyde";
    case "vatican_nave":
      return "trackVaticanNave";
    case "confession":
      return "trackConfession";
    case "armory":
      return "trackArmory";
    case "transylvania_village":
      return "trackVillage";
    case "vampire_brides":
      return "trackBrides";
    case "castle_dracula":
      return "trackCastle";
    case "dracula_werewolf":
      return enraged ? "trackDraculaCure" : "trackDracula";
    case "victory":
      return "trackVictory";
  }
}

type MusicStemId =
  | "title_overture"
  | "paris_prowl"
  | "paris_hyde"
  | "vatican_sanctum"
  | "transylvania_hunt"
  | "dracula_finale";

const THEME_TO_STEM: Record<VanHelsingMusicTheme, MusicStemId> = {
  title: "title_overture",
  paris_prowl: "paris_prowl",
  paris_hyde: "paris_hyde",
  vatican_nave: "vatican_sanctum",
  confession: "vatican_sanctum",
  armory: "vatican_sanctum",
  transylvania_village: "transylvania_hunt",
  vampire_brides: "transylvania_hunt",
  castle_dracula: "dracula_finale",
  dracula_werewolf: "dracula_finale",
  victory: "title_overture"
};

function getMusicAudioContextCtor(): (new () => AudioContext) | null {
  if (typeof globalThis === "undefined") {
    return null;
  }
  const g = globalThis as typeof globalThis & {
    AudioContext?: new () => AudioContext;
    webkitAudioContext?: new () => AudioContext;
  };
  return g.AudioContext ?? g.webkitAudioContext ?? null;
}

export class VanHelsingSoundtrack3D {
  readonly usesOrchestralStems = true;
  private ctx: AudioContext | null = null;
  private bus: GainNode | null = null;
  private duckGain: GainNode | null = null;
  private dryGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private reverb: ConvolverNode | null = null;
  private rainGain: GainNode | null = null;
  private noiseBuf: AudioBuffer | null = null;

  private stemCache = new Map<MusicStemId, AudioBuffer>();
  private stemLoading = new Set<MusicStemId>();
  private activeStemId: MusicStemId | null = null;
  private activeStemSource: AudioBufferSourceNode | null = null;
  private activeStemGain: GainNode | null = null;

  private activeTheme: VanHelsingMusicTheme = "title";
  private enraged = false;
  private stepIdx = 0;
  private nextStepTime = 0;
  private timerId: ReturnType<typeof setInterval> | null = null;

  muted = false;
  audioMasterMuted = false;
  private volumeScale = 1.0;

  get currentTheme(): VanHelsingMusicTheme {
    return this.activeTheme;
  }

  get isEnragedTheme(): boolean {
    return this.enraged;
  }

  unlock(): void {
    if (typeof window === "undefined") {
      return;
    }
    if (!this.ctx) {
      const AudioCtor = getMusicAudioContextCtor();
      if (!AudioCtor) {
        return;
      }
      try {
        this.ctx = new AudioCtor();
        const comp = this.ctx.createDynamicsCompressor();
        comp.threshold.value = -16;
        comp.ratio.value = 3.5;
        comp.connect(this.ctx.destination);

        this.bus = this.ctx.createGain();
        this.bus.gain.value = this.effectiveGain();
        this.duckGain = this.ctx.createGain();
        this.duckGain.gain.value = 1.0;

        this.dryGain = this.ctx.createGain();
        this.dryGain.gain.value = 0.72;
        this.wetGain = this.ctx.createGain();
        this.wetGain.gain.value = 0.42;

        // Synthetic 2.3-second gothic cathedral stereo hall reverb impulse
        this.reverb = this.ctx.createConvolver();
        this.reverb.buffer = this.buildHallImpulse(this.ctx, 2.3);

        this.dryGain.connect(this.duckGain);
        this.wetGain.connect(this.reverb);
        this.reverb.connect(this.duckGain);
        this.duckGain.connect(this.bus);
        this.bus.connect(comp);

        this.noiseBuf = this.buildNoiseBuffer(this.ctx, 1.5);
        this.startRainBed();

        this.nextStepTime = this.ctx.currentTime + 0.08;
        this.timerId = setInterval(() => this.scheduler(), 45);
        void this.ensureStemLoaded(THEME_TO_STEM[this.activeTheme]);
      } catch {
        this.ctx = null;
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  private async ensureStemLoaded(stemId: MusicStemId): Promise<void> {
    if (!this.ctx || this.stemCache.has(stemId) || this.stemLoading.has(stemId)) {
      return;
    }
    this.stemLoading.add(stemId);
    try {
      const res = await fetch(`assets/audio/music/${stemId}.mp3`);
      if (!res.ok) {
        return;
      }
      const decoded = await this.ctx.decodeAudioData(await res.arrayBuffer());
      this.stemCache.set(stemId, decoded);
      if (THEME_TO_STEM[this.activeTheme] === stemId) {
        this.crossfadeToStem(stemId);
      }
    } catch {
      // Keeps fallback scheduler active if offline/non-HTTP
    } finally {
      this.stemLoading.delete(stemId);
    }
  }

  private crossfadeToStem(stemId: MusicStemId): void {
    if (!this.ctx || !this.duckGain) {
      return;
    }
    const buf = this.stemCache.get(stemId);
    if (!buf) {
      void this.ensureStemLoaded(stemId);
      return;
    }
    if (this.activeStemId === stemId && this.activeStemSource) {
      const rate = this.enraged ? 1.07 : 1.0;
      this.activeStemSource.playbackRate.setTargetAtTime(rate, this.ctx.currentTime, 0.25);
      return;
    }

    const now = this.ctx.currentTime;
    if (this.activeStemSource && this.activeStemGain) {
      const prevSrc = this.activeStemSource;
      const prevGain = this.activeStemGain;
      prevGain.gain.cancelScheduledValues(now);
      prevGain.gain.setValueAtTime(prevGain.gain.value, now);
      prevGain.gain.linearRampToValueAtTime(0.0001, now + 0.95);
      setTimeout(() => {
        try {
          prevSrc.stop();
        } catch {
          // Ignore stopped source
        }
      }, 1050);
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    src.playbackRate.value = this.enraged ? 1.07 : 1.0;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(1.15, now + 0.95);
    src.connect(g);
    g.connect(this.duckGain);
    src.start(now);

    this.activeStemId = stemId;
    this.activeStemSource = src;
    this.activeStemGain = g;
  }

  dispose(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.activeStemSource) {
      try {
        this.activeStemSource.stop();
      } catch {
        // Ignore stopped source
      }
      this.activeStemSource = null;
    }
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    this.syncGain();
  }

  setAudioMasterMuted(muted: boolean): void {
    this.audioMasterMuted = muted;
    this.syncGain();
  }

  setVolumeScale(scale: number): void {
    this.volumeScale = Math.max(0.1, Math.min(2.0, scale));
    this.syncGain();
  }

  syncSim(sim: VanHelsingSimulation): boolean {
    const resolved = resolveMusicTheme(sim);
    const themeChanged = resolved.theme !== this.activeTheme;
    const changed = themeChanged || resolved.enraged !== this.enraged;
    this.activeTheme = resolved.theme;
    this.enraged = resolved.enraged;
    this.volumeScale = sim.musicVolumeMultiplier;
    if (changed) {
      if (themeChanged) {
        this.stepIdx = 0;
      }
      this.syncGain();
      this.crossfadeToStem(THEME_TO_STEM[this.activeTheme]);
    }
    // Gentle rain ambience bed only on stormy Paris rooftop
    if (this.rainGain && this.ctx) {
      const wantRain =
        sim.zone === "paris_notre_dame" && (sim.phase === "explore" || sim.phase === "title");
      this.rainGain.gain.setTargetAtTime(wantRain ? 0.065 : 0.0, this.ctx.currentTime, 0.35);
    }
    return changed;
  }

  duck(durationSec = 0.75, depth = 0.58): void {
    if (!this.duckGain || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.duckGain.gain.cancelScheduledValues(now);
    this.duckGain.gain.setTargetAtTime(depth, now, 0.03);
    this.duckGain.gain.setTargetAtTime(1.0, now + durationSec, 0.25);
  }

  private effectiveGain(): number {
    if (this.muted || this.audioMasterMuted) return 0;
    return 0.28 * MUSIC_TRACKS[this.activeTheme].volume * this.volumeScale;
  }

  private syncGain(): void {
    if (!this.bus || !this.ctx) return;
    this.bus.gain.setTargetAtTime(this.effectiveGain(), this.ctx.currentTime, 0.12);
  }

  private buildHallImpulse(ctx: AudioContext, seconds: number): AudioBuffer {
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch += 1) {
      const data = buf.getChannelData(ch);
      for (let i = 0; i < len; i += 1) {
        const decay = Math.pow(1 - i / len, 2.7);
        data[i] = (Math.random() * 2 - 1) * decay * 0.45;
      }
    }
    return buf;
  }

  private buildNoiseBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  private startRainBed(): void {
    if (!this.ctx || !this.noiseBuf || !this.bus) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    const lp = this.ctx.createBiquadFilter();
    lp.type = "bandpass";
    lp.frequency.value = 1150;
    lp.Q.value = 0.65;
    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0.05;
    src.connect(lp);
    lp.connect(this.rainGain);
    this.rainGain.connect(this.bus);
    src.start();
  }

  private scheduler(): void {
    if (!this.ctx || this.ctx.state !== "running" || this.muted || this.audioMasterMuted) {
      return;
    }
    if (this.activeStemSource) {
      return;
    }
    const track = MUSIC_TRACKS[this.activeTheme];
    const bpm = this.enraged && track.enrageBpm ? track.enrageBpm : track.bpm;
    const stepSec = 60 / bpm / 2; // eighth note
    const horizon = this.ctx.currentTime + 0.16;

    if (this.nextStepTime < this.ctx.currentTime - 0.35) {
      this.nextStepTime = this.ctx.currentTime + 0.04;
    }

    while (this.nextStepTime < horizon) {
      this.triggerStep(track, this.stepIdx, this.nextStepTime, stepSec);
      this.nextStepTime += stepSec;
      this.stepIdx = (this.stepIdx + 1) % 32;
    }
  }

  private route(node: AudioNode, panVal: number, wetMix: number): void {
    if (!this.ctx || !this.dryGain || !this.wetGain) return;
    const panner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    const target = panner || node;
    if (panner) {
      panner.pan.value = panVal;
      node.connect(panner);
    }
    target.connect(this.dryGain);
    if (wetMix > 0) {
      const w = this.ctx.createGain();
      w.gain.value = wetMix;
      target.connect(w);
      w.connect(this.wetGain);
    }
  }

  private playVoice(
    freq: number,
    time: number,
    dur: number,
    wave: OscillatorType,
    gainPeak: number,
    cutoff: number,
    attack: number,
    pan: number,
    wet: number,
    detuneCents = 0
  ): void {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, time);
    if (detuneCents) osc.detune.setValueAtTime(detuneCents, time);

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(cutoff, time);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(gainPeak, time + Math.min(attack, dur * 0.4));
    g.gain.exponentialRampToValueAtTime(0.0006, time + dur);

    osc.connect(filter);
    filter.connect(g);
    this.route(g, pan, wet);

    osc.start(time);
    osc.stop(time + dur + 0.04);
  }

  private triggerStep(track: ThemeSpec, step: number, time: number, stepSec: number): void {
    const bar = Math.floor(step / 8);
    const chord = track.padChords[bar % track.padChords.length];

    // 1. Sustained gothic pad / cathedral pipe organ chords on downbeat of each bar
    if (step % 8 === 0) {
      const barDur = stepSec * 8.15;
      for (let i = 0; i < chord.length; i += 1) {
        const hz = midiHz(chord[i]);
        const pan = ((i / Math.max(1, chord.length - 1)) - 0.5) * 0.7;
        if (track.style === "organ") {
          // Pipe organ rank: fundamental triangle + soft upper octave flute harmonic
          this.playVoice(hz, time, barDur, "triangle", 0.085, 1350, 0.14, pan, 0.88);
          this.playVoice(hz * 2, time, barDur, "sine", 0.032, 2200, 0.18, -pan, 0.95);
        } else {
          // Warm dark gothic string/choir swell
          this.playVoice(hz, time, barDur, "sawtooth", 0.048, 860, 0.24, pan, 0.78, i % 2 === 0 ? -5 : 5);
        }
      }
      // Deep cathedral bell accent on bar 0
      if (step === 0 && track.bellBar0) {
        const bHz = midiHz(track.bellBar0);
        this.playVoice(bHz, time, stepSec * 6.5, "sine", 0.095, 2800, 0.012, -0.25, 0.95);
        this.playVoice(bHz * 2.01, time, stepSec * 4.2, "triangle", 0.035, 3400, 0.012, 0.25, 0.95);
      }
    }

    // 2. Low cello / contrabass / organ pedal line
    const bassMidi = track.bass[step];
    if (bassMidi > 0) {
      const hz = midiHz(bassMidi);
      const isClock = track.style === "clockwork";
      let dur = stepSec * 1.1;
      let cutoff = 540;
      if (isClock) {
        dur = stepSec * 0.65;
        cutoff = 680;
      } else if (track.style === "organ") {
        dur = stepSec * 3.4;
        cutoff = 420;
      }
      const wave: OscillatorType = track.style === "organ" ? "triangle" : "sawtooth";
      this.playVoice(hz, time, dur, wave, isClock ? 0.14 : 0.15, cutoff, 0.018, 0, 0.35);
    }

    // 3. Gothic brass / choir / clockwork lead melody
    const melMidi = track.melody[step];
    if (melMidi > 0) {
      const hz = midiHz(melMidi);
      if (track.style === "organ") {
        this.playVoice(hz, time, stepSec * 2.6, "triangle", 0.09, 1750, 0.08, 0.12, 0.9);
      } else if (track.style === "clockwork") {
        this.playVoice(hz, time, stepSec * 0.82, "triangle", 0.11, 2100, 0.01, 0.22, 0.52);
      } else {
        // Dramatic dual-detuned gothic brass horn lead
        const dur = stepSec * (track.percussion === "driving" ? 1.55 : 2.1);
        this.playVoice(hz, time, dur, "sawtooth", 0.085, 1650, 0.04, -0.08, 0.68, -6);
        this.playVoice(hz, time, dur, "sawtooth", 0.075, 1550, 0.045, 0.1, 0.68, 6);
      }
    }

    // 4. Harpsichord / steampunk string ostinato arpeggio
    if (track.style !== "organ" && (track.percussion === "driving" || step % 2 === 0)) {
      const off = track.arpOffsets[step % track.arpOffsets.length];
      const arpHz = midiHz(chord[0] + off);
      this.playVoice(arpHz, time, stepSec * 0.72, "triangle", 0.055, 2200, 0.008, 0.38, 0.55);
    }

    // 5. Timpani, gothic snare & steampunk clockwork percussion
    if (track.percussion === "driving") {
      if (step % 4 === 0 || (this.enraged && step % 4 === 3)) {
        this.playTimpani(time, step % 8 === 0 ? 73.4 : 55.0, 0.22);
      }
      if (step % 4 === 2) {
        this.playSnareClick(time, 0.12, 1800);
      }
    } else if (track.percussion === "light") {
      if (step % 8 === 0) {
        this.playTimpani(time, 65.4, 0.16);
      }
    } else if (track.percussion === "clockwork") {
      this.playSnareClick(time, step % 2 === 0 ? 0.065 : 0.032, step % 4 === 0 ? 2900 : 4100);
    }
  }

  private playTimpani(time: number, freq: number, gainPeak: number): void {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq * 1.45, time);
    osc.frequency.exponentialRampToValueAtTime(freq, time + 0.18);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gainPeak, time);
    g.gain.exponentialRampToValueAtTime(0.0008, time + 0.34);
    osc.connect(g);
    this.route(g, -0.15, 0.55);
    osc.start(time);
    osc.stop(time + 0.36);
  }

  private playSnareClick(time: number, gainPeak: number, filterHz: number): void {
    if (!this.ctx || !this.noiseBuf) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(filterHz, time);
    bp.Q.value = 1.6;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gainPeak, time);
    g.gain.exponentialRampToValueAtTime(0.0008, time + 0.085);
    src.connect(bp);
    bp.connect(g);
    this.route(g, 0.18, 0.32);
    src.start(time);
    src.stop(time + 0.095);
  }
}
