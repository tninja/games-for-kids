// Procedural Web Audio soundtrack & nautical SFX inspired by Koei's
// Uncharted Waters II (Yoko Kanno) & Uncharted Waters IV:
// - Karplus-Strong physically modeled plucked strings (nylon guitar, harpsichord, harp)
// - Stereo Algorithmic Hall Convolution Reverb (ConvolverNode) + Stereo Panning
// - Mediterranean Musette Accordion, Breath Baroque Flute, Oboe Counter-Melody,
//   Baroque Pipe Organ, French-Horn/String Ensemble, Warm String Pads & Nautical Percussion
// - Four 32-bar multi-voice scores with grace notes, phrasing dynamics & humanization

export type AudioScene = "sea" | "harbor" | "isles" | "storm" | "endless" | "orient";
export type AudioEngineKind = "soundfont" | "synth";
export type BgmLevel = "normal" | "low" | "mute";

export const TRACK_AUDIO_URLS: Record<AudioScene, string> = {
  sea: "audio/sea.mp3",
  harbor: "audio/harbor.mp3",
  isles: "audio/isles.mp3",
  storm: "audio/storm.mp3",
  endless: "audio/endless.mp3",
  orient: "audio/orient.mp3",
};

const TRACK_LOOP_SEC: Record<AudioScene, number> = {
  sea: 46.464,
  harbor: 72.96,
  isles: 66.048,
  storm: 56.832,
  endless: 51.456,
  orient: 75.52,
};
export type PluckStyle = "nylon" | "harpsi" | "harp";
export type LeadVoice = "flute" | "accordion" | "organ" | "strings";
export type CounterVoice = "oboe" | "flute" | "strings";
export type PercHit = "bodhran" | "tamb" | "timpani";
export type SfxKind =
  | "click"
  | "sail"
  | "arrive"
  | "lesson"
  | "correct"
  | "wrong"
  | "deploy"
  | "fanfare";

interface AudioPrefs {
  bgmLevel: BgmLevel;
  sfx: boolean;
}

const STORAGE_KEY = "sea_of_data_audio_v1";

const BGM_GAIN: Record<BgmLevel, number> = {
  normal: 0.28,
  low: 0.12,
  mute: 0,
};

export function bgmGainFor(level: BgmLevel): number {
  return BGM_GAIN[level];
}

export function audioSceneFor(view: string, chapter: number): AudioScene {
  if (view === "map") {
    if (chapter >= 6 && chapter <= 7) return "isles";
    if (chapter >= 8 && chapter <= 10) return "storm";
    if (chapter >= 11 && chapter <= 14) return "endless";
    return "sea";
  }
  if (view === "port" || view === "lab") {
    if (chapter >= 6 && chapter <= 7) return "isles";
    if (chapter >= 8 && chapter <= 10) return "storm";
    if (chapter >= 11 && chapter <= 14) return "orient";
    return "harbor";
  }
  return "harbor";
}

function loadPrefs(): AudioPrefs {
  try {
    if (typeof localStorage !== "undefined") {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        let bgmLevel: BgmLevel = "normal";
        if (parsed.bgmLevel === "normal" || parsed.bgmLevel === "low" || parsed.bgmLevel === "mute") {
          bgmLevel = parsed.bgmLevel;
        } else if (typeof parsed.bgm === "boolean") {
          bgmLevel = parsed.bgm ? "normal" : "mute";
        }
        return {
          bgmLevel,
          sfx: typeof parsed.sfx === "boolean" ? parsed.sfx : true,
        };
      }
    }
  } catch {
    // Ignore storage errors in restricted environments.
  }
  return { bgmLevel: "normal", sfx: true };
}

function savePrefs(p: AudioPrefs) {
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    }
  } catch {
    // Ignore storage errors.
  }
}

// Convert MIDI note number to Hz (A4 = 69 = 440 Hz).
export function midiToHz(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Note constants for readable Baroque/Mediterranean scores.
const N = {
  D2: 38, Eb2: 39, E2: 40, F2: 41, Fs2: 42, G2: 43, Ab2: 44, A2: 45, Bb2: 46, B2: 47,
  C3: 48, Cs3: 49, D3: 50, Eb3: 51, E3: 52, F3: 53, Fs3: 54, G3: 55, Gs3: 56, Ab3: 56, A3: 57, Bb3: 58, B3: 59,
  C4: 60, Cs4: 61, D4: 62, Eb4: 63, E4: 64, F4: 65, Fs4: 66, G4: 67, Gs4: 68, Ab4: 68, A4: 69, Bb4: 70, B4: 71,
  C5: 72, Cs5: 73, D5: 74, Eb5: 75, E5: 76, F5: 77, Fs5: 78, G5: 79, Gs5: 80, Ab5: 80, A5: 81, Bb5: 82, B5: 83,
  C6: 84, D6: 86, Eb6: 87, E6: 88, Fs6: 90, G6: 91,
} as const;

export interface TrackStep {
  lead?: readonly [number, number]; // [midi, durationSteps]
  grace?: number; // quick ornament grace note before lead
  counter?: readonly [number, number]; // [midi, durationSteps] harmony / counter-melody
  harp?: number; // plucked string midi
  bass?: readonly [number, number]; // [midi, durationSteps]
  pad?: readonly [readonly number[], number]; // [chordMidis, durationSteps]
  perc?: readonly [PercHit, number?]; // [kind, optional midi pitch for timpani]
  dyn: number; // musical phrasing velocity multiplier (0.7..1.18)
}

export interface TrackDef {
  id: AudioScene;
  stepSec: number;
  stepsPerBar: number;
  steps: readonly TrackStep[];
  surf: boolean;
  surfLevel: number;
  pluckStyle: PluckStyle;
  leadVoice: LeadVoice;
  counterVoice: CounterVoice;
}

interface BarSpec {
  arp: readonly number[];
  bass: readonly (readonly [number, number] | null)[];
  lead: readonly (readonly [number, number] | null)[];
  grace?: Readonly<Record<number, number>>;
  counter?: readonly (readonly [number, number] | null)[];
  pad?: readonly number[];
  perc?: readonly (readonly [PercHit, number?] | null)[];
  dyn?: number;
}

// Compute natural metrical accent curve inside each bar (6/8, 3/4, or 4/4).
function meterAccent(stepInBar: number, barLen: number): number {
  if (barLen === 6) {
    // Lilting 6/8 sea-shanty / 3/4 waltz pulse: Strong - light - light - Medium - light - light
    return [1.08, 0.78, 0.84, 0.98, 0.8, 0.86][stepInBar] ?? 0.9;
  }
  // 4/4 pulse: Strong - light - Medium - light - Sub-strong - light - Medium - light
  return [1.08, 0.78, 0.92, 0.82, 1.0, 0.8, 0.9, 0.84][stepInBar] ?? 0.9;
}

function buildTrack(
  id: AudioScene,
  stepSec: number,
  surf: boolean,
  pluckStyle: PluckStyle,
  leadVoice: LeadVoice,
  counterVoice: CounterVoice,
  surfLevel: number,
  bars: readonly BarSpec[],
): TrackDef {
  const steps: TrackStep[] = [];
  const stepsPerBar = bars[0]?.arp.length ?? 8;
  for (const bar of bars) {
    const len = bar.arp.length;
    const barDyn = bar.dyn ?? 1;
    for (let i = 0; i < len; i++) {
      const s: TrackStep = {
        harp: bar.arp[i],
        dyn: Number((barDyn * meterAccent(i, len)).toFixed(3)),
      };
      if (bar.bass[i]) s.bass = bar.bass[i]!;
      if (bar.lead[i]) s.lead = bar.lead[i]!;
      if (bar.grace && bar.grace[i] !== undefined) s.grace = bar.grace[i];
      if (bar.counter?.[i]) s.counter = bar.counter[i]!;
      if (i === 0 && bar.pad) s.pad = [bar.pad, len];
      if (bar.perc?.[i]) s.perc = bar.perc[i]!;
      steps.push(s);
    }
  }
  return { id, stepSec, stepsPerBar, steps, surf, surfLevel, pluckStyle, leadVoice, counterVoice };
}

// Helper for 6/8 & 4/4 recurring nautical percussion patterns
const SEA_PERC_LIGHT: readonly (readonly [PercHit, number?] | null)[] = [
  ["bodhran"], null, null, ["bodhran"], null, null,
];
const SEA_PERC_FULL: readonly (readonly [PercHit, number?] | null)[] = [
  ["bodhran"], null, ["tamb"], ["bodhran"], null, ["tamb"],
];
const HARBOR_PERC_LIGHT: readonly (readonly [PercHit, number?] | null)[] = [
  null, null, ["tamb"], null, ["bodhran"], null, ["tamb"], null,
];
const HARBOR_PERC_FULL: readonly (readonly [PercHit, number?] | null)[] = [
  ["bodhran"], null, ["tamb"], null, ["bodhran"], null, ["tamb"], ["tamb"],
];
const stormPerc = (rootMidi: number, intense = false): readonly (readonly [PercHit, number?] | null)[] =>
  intense
    ? [["timpani", rootMidi], null, ["tamb"], null, ["timpani", rootMidi], null, ["timpani", rootMidi], ["tamb"]]
    : [["timpani", rootMidi], null, null, null, ["bodhran"], null, null, null];
const endlessPerc = (rootMidi: number): readonly (readonly [PercHit, number?] | null)[] => [
  ["timpani", rootMidi], null, null, null, null, null,
];

// ============================================================================
// Track 1: "Trade Winds of Lisbon" (32 bars, 6/8, G Major / E Dorian)
// Authentic Uncharted Waters II / IV Atlantic sailing theme:
// - Bars 1-8: Airy Celtic/Baroque flute solo + harpsichord + gentle ship sway
// - Bars 9-16: Full sails! Oboe 3rd/6th harmony + warm string pad + bodhran/tambourine
// - Bars 17-24: E Dorian Celtic Atlantic bridge (Em -> A major bright Dorian lift!)
// - Bars 25-32: Triumphant full-ensemble return resolving cleanly to G Major
// ============================================================================
const SEA_A_BARS: readonly BarSpec[] = [
  { // 1: G
    arp: [N.G3, N.D4, N.B3, N.G4, N.B3, N.D4],
    bass: [[N.G2, 3], null, null, [N.D3, 3], null, null],
    lead: [[N.D5, 2], null, [N.B4, 1], [N.D5, 2], null, [N.G5, 1]],
    grace: { 0: N.C5 },
    perc: SEA_PERC_LIGHT,
    dyn: 0.92,
  },
  { // 2: D/F#
    arp: [N.Fs3, N.D4, N.A3, N.Fs4, N.A3, N.D4],
    bass: [[N.Fs2, 3], null, null, [N.D3, 3], null, null],
    lead: [[N.Fs5, 2], null, [N.E5, 1], [N.D5, 2], null, [N.A4, 1]],
    grace: { 0: N.G5 },
    perc: SEA_PERC_LIGHT,
    dyn: 0.94,
  },
  { // 3: Em
    arp: [N.E3, N.B3, N.G3, N.E4, N.G3, N.B3],
    bass: [[N.E2, 3], null, null, [N.B2, 3], null, null],
    lead: [[N.B4, 2], null, [N.E5, 1], [N.D5, 1], [N.B4, 1], [N.G4, 1]],
    perc: SEA_PERC_LIGHT,
    dyn: 0.95,
  },
  { // 4: Bm
    arp: [N.B2, N.Fs3, N.D4, N.Fs4, N.D4, N.Fs3],
    bass: [[N.B2, 3], null, null, [N.Fs3, 3], null, null],
    lead: [[N.Fs4, 3], null, null, [N.B4, 2], null, [N.D5, 1]],
    perc: SEA_PERC_LIGHT,
    dyn: 0.9,
  },
  { // 5: C
    arp: [N.C3, N.G3, N.E4, N.G4, N.E4, N.G3],
    bass: [[N.C3, 3], null, null, [N.G2, 3], null, null],
    lead: [[N.E5, 2], null, [N.G5, 1], [N.Fs5, 1], [N.E5, 1], [N.C5, 1]],
    grace: { 0: N.D5 },
    perc: SEA_PERC_LIGHT,
    dyn: 0.98,
  },
  { // 6: G/B
    arp: [N.B2, N.G3, N.D4, N.G4, N.D4, N.G3],
    bass: [[N.B2, 3], null, null, [N.G2, 3], null, null],
    lead: [[N.D5, 2], null, [N.B4, 1], [N.G4, 2], null, [N.B4, 1]],
    perc: SEA_PERC_LIGHT,
    dyn: 0.94,
  },
  { // 7: Am7
    arp: [N.A2, N.E3, N.C4, N.G4, N.C4, N.E3],
    bass: [[N.A2, 3], null, null, [N.E3, 3], null, null],
    lead: [[N.C5, 2], null, [N.B4, 1], [N.A4, 2], null, [N.C5, 1]],
    perc: SEA_PERC_LIGHT,
    dyn: 0.95,
  },
  { // 8: D7 (half cadence)
    arp: [N.D3, N.A3, N.Fs4, N.C4, N.A3, N.Fs3],
    bass: [[N.D3, 3], null, null, [N.A2, 3], null, null],
    lead: [[N.D5, 3], null, null, [N.A4, 2], null, [N.B4, 1]],
    perc: SEA_PERC_LIGHT,
    dyn: 0.92,
  },
];

const SEA_A2_COUNTERS: readonly (readonly (readonly [number, number] | null)[])[] = [
  [[N.B4, 2], null, [N.G4, 1], [N.B4, 2], null, [N.D5, 1]],
  [[N.D5, 2], null, [N.C5, 1], [N.A4, 2], null, [N.Fs4, 1]],
  [[N.G4, 2], null, [N.B4, 1], [N.B4, 1], [N.G4, 1], [N.E4, 1]],
  [[N.D4, 3], null, null, [N.Fs4, 2], null, [N.B4, 1]],
  [[N.C5, 2], null, [N.E5, 1], [N.D5, 1], [N.C5, 1], [N.G4, 1]],
  [[N.B4, 2], null, [N.G4, 1], [N.D4, 2], null, [N.G4, 1]],
  [[N.A4, 2], null, [N.G4, 1], [N.E4, 2], null, [N.A4, 1]],
  [[N.Fs4, 3], null, null, [N.Fs4, 2], null, [N.A4, 1]],
];

const SEA_A2_PADS: readonly (readonly number[])[] = [
  [N.G3, N.B3, N.D4],
  [N.Fs3, N.A3, N.D4],
  [N.E3, N.G3, N.B3],
  [N.B3, N.D4, N.Fs4],
  [N.C4, N.E4, N.G4],
  [N.B3, N.D4, N.G4],
  [N.A3, N.C4, N.E4],
  [N.D4, N.Fs4, N.A4],
];

const SEA_TRACK = buildTrack("sea", 0.248, true, "harpsi", "flute", "oboe", 0.036, [
  ...SEA_A_BARS,
  // Bars 9-16: Full sails A' with Oboe 3rds/6ths, string pad & full shanty percussion
  ...SEA_A_BARS.map((bar, idx) => ({
    ...bar,
    counter: SEA_A2_COUNTERS[idx],
    pad: SEA_A2_PADS[idx],
    perc: SEA_PERC_FULL,
    dyn: (bar.dyn ?? 1) * 1.09,
  })),
  // Bars 17-24: Section B — E Dorian Celtic Atlantic Adventure (Em -> A major lift!)
  { // 17: Em
    arp: [N.E3, N.B3, N.G4, N.E4, N.B3, N.G3],
    bass: [[N.E2, 3], null, null, [N.B2, 3], null, null],
    lead: [[N.E5, 2], null, [N.G5, 1], [N.Fs5, 2], null, [N.E5, 1]],
    grace: { 0: N.D5 },
    counter: [[N.B4, 3], null, null, [N.B4, 3], null, null],
    pad: [N.E3, N.G3, N.B3],
    perc: SEA_PERC_FULL,
    dyn: 1.06,
  },
  { // 18: A major (iconic Dorian bright IV chord!)
    arp: [N.A2, N.E3, N.Cs4, N.A4, N.E4, N.Cs4],
    bass: [[N.A2, 3], null, null, [N.E3, 3], null, null],
    lead: [[N.E5, 2], null, [N.Cs5, 1], [N.A4, 2], null, [N.Cs5, 1]],
    counter: [[N.Cs5, 2], null, [N.A4, 1], [N.E4, 3], null, null],
    pad: [N.A3, N.Cs4, N.E4],
    perc: SEA_PERC_FULL,
    dyn: 1.08,
  },
  { // 19: Em
    arp: [N.E3, N.B3, N.G4, N.E4, N.B3, N.G3],
    bass: [[N.E2, 3], null, null, [N.B2, 3], null, null],
    lead: [[N.G5, 2], null, [N.Fs5, 1], [N.E5, 2], null, [N.B4, 1]],
    grace: { 0: N.A5 },
    counter: [[N.B4, 2], null, [N.D5, 1], [N.B4, 3], null, null],
    pad: [N.E3, N.G3, N.B3],
    perc: SEA_PERC_FULL,
    dyn: 1.1,
  },
  { // 20: D
    arp: [N.D3, N.A3, N.Fs4, N.D4, N.A3, N.Fs3],
    bass: [[N.D3, 3], null, null, [N.A2, 3], null, null],
    lead: [[N.D5, 3], null, null, [N.Fs5, 2], null, [N.E5, 1]],
    counter: [[N.A4, 3], null, null, [N.D5, 2], null, [N.C5, 1]],
    pad: [N.D4, N.Fs4, N.A4],
    perc: SEA_PERC_FULL,
    dyn: 1.05,
  },
  { // 21: C
    arp: [N.C3, N.G3, N.E4, N.G4, N.E4, N.G3],
    bass: [[N.C3, 3], null, null, [N.G2, 3], null, null],
    lead: [[N.E5, 2], null, [N.G5, 1], [N.A5, 2], null, [N.G5, 1]],
    counter: [[N.C5, 2], null, [N.E5, 1], [N.E5, 2], null, [N.D5, 1]],
    pad: [N.C4, N.E4, N.G4],
    perc: SEA_PERC_FULL,
    dyn: 1.1,
  },
  { // 22: G
    arp: [N.G3, N.D4, N.B3, N.G4, N.D4, N.B3],
    bass: [[N.G2, 3], null, null, [N.D3, 3], null, null],
    lead: [[N.G5, 2], null, [N.D5, 1], [N.B4, 2], null, [N.D5, 1]],
    counter: [[N.D5, 2], null, [N.B4, 1], [N.G4, 2], null, [N.B4, 1]],
    pad: [N.G3, N.B3, N.D4],
    perc: SEA_PERC_FULL,
    dyn: 1.06,
  },
  { // 23: Am
    arp: [N.A2, N.E3, N.C4, N.E4, N.C4, N.E3],
    bass: [[N.A2, 3], null, null, [N.E3, 3], null, null],
    lead: [[N.C5, 2], null, [N.E5, 1], [N.D5, 1], [N.C5, 1], [N.B4, 1]],
    counter: [[N.A4, 3], null, null, [N.A4, 2], null, [N.G4, 1]],
    pad: [N.A3, N.C4, N.E4],
    perc: SEA_PERC_FULL,
    dyn: 1.04,
  },
  { // 24: B7 (dramatic Baroque turnaround into Em)
    arp: [N.B2, N.Fs3, N.Eb4, N.A4, N.Fs4, N.Eb4],
    bass: [[N.B2, 3], null, null, [N.Fs2, 3], null, null],
    lead: [[N.B4, 3], null, null, [N.Eb5, 2], null, [N.Fs5, 1]],
    counter: [[N.Fs4, 3], null, null, [N.B4, 3], null, null],
    pad: [N.B3, N.Eb4, N.Fs4],
    perc: SEA_PERC_FULL,
    dyn: 1.08,
  },
  // Bars 25-32: Section C — Triumphant Return to G Major
  { // 25: Em
    arp: [N.E3, N.B3, N.G4, N.E4, N.B3, N.G3],
    bass: [[N.E2, 3], null, null, [N.B2, 3], null, null],
    lead: [[N.G5, 2], null, [N.Fs5, 1], [N.E5, 2], null, [N.B4, 1]],
    grace: { 0: N.A5 },
    counter: [[N.E5, 2], null, [N.D5, 1], [N.B4, 2], null, [N.G4, 1]],
    pad: [N.E3, N.G3, N.B3],
    perc: SEA_PERC_FULL,
    dyn: 1.12,
  },
  { // 26: C
    arp: [N.C3, N.G3, N.E4, N.G4, N.E4, N.G3],
    bass: [[N.C3, 3], null, null, [N.G2, 3], null, null],
    lead: [[N.E5, 2], null, [N.D5, 1], [N.C5, 2], null, [N.E5, 1]],
    counter: [[N.C5, 2], null, [N.B4, 1], [N.G4, 2], null, [N.C5, 1]],
    pad: [N.C4, N.E4, N.G4],
    perc: SEA_PERC_FULL,
    dyn: 1.1,
  },
  { // 27: D
    arp: [N.D3, N.A3, N.Fs4, N.A4, N.Fs4, N.A3],
    bass: [[N.D3, 3], null, null, [N.A2, 3], null, null],
    lead: [[N.Fs5, 2], null, [N.G5, 1], [N.A5, 2], null, [N.Fs5, 1]],
    counter: [[N.D5, 2], null, [N.E5, 1], [N.Fs5, 2], null, [N.D5, 1]],
    pad: [N.D4, N.Fs4, N.A4],
    perc: SEA_PERC_FULL,
    dyn: 1.14,
  },
  { // 28: G
    arp: [N.G3, N.D4, N.B3, N.G4, N.D4, N.B3],
    bass: [[N.G2, 3], null, null, [N.D3, 3], null, null],
    lead: [[N.G5, 3], null, null, [N.D5, 2], null, [N.B4, 1]],
    counter: [[N.B4, 3], null, null, [N.B4, 2], null, [N.G4, 1]],
    pad: [N.G3, N.B3, N.D4],
    perc: SEA_PERC_FULL,
    dyn: 1.1,
  },
  { // 29: C
    arp: [N.C3, N.G3, N.E4, N.G4, N.E4, N.G3],
    bass: [[N.C3, 3], null, null, [N.G2, 3], null, null],
    lead: [[N.E5, 2], null, [N.G5, 1], [N.E5, 2], null, [N.C5, 1]],
    counter: [[N.C5, 2], null, [N.E5, 1], [N.C5, 2], null, [N.G4, 1]],
    pad: [N.C4, N.E4, N.G4],
    perc: SEA_PERC_FULL,
    dyn: 1.08,
  },
  { // 30: Am
    arp: [N.A2, N.E3, N.C4, N.E4, N.C4, N.E3],
    bass: [[N.A2, 3], null, null, [N.E3, 3], null, null],
    lead: [[N.A4, 2], null, [N.C5, 1], [N.E5, 2], null, [N.C5, 1]],
    counter: [[N.E4, 2], null, [N.A4, 1], [N.C5, 2], null, [N.A4, 1]],
    pad: [N.A3, N.C4, N.E4],
    perc: SEA_PERC_FULL,
    dyn: 1.04,
  },
  { // 31: D
    arp: [N.D3, N.A3, N.Fs4, N.A4, N.Fs4, N.A3],
    bass: [[N.D3, 3], null, null, [N.A2, 3], null, null],
    lead: [[N.D5, 2], null, [N.Fs5, 1], [N.A5, 2], null, [N.G5, 1]],
    counter: [[N.A4, 2], null, [N.D5, 1], [N.Fs5, 2], null, [N.E5, 1]],
    pad: [N.D4, N.Fs4, N.A4],
    perc: SEA_PERC_FULL,
    dyn: 1.06,
  },
  { // 32: D7 -> breathes smoothly back into Bar 1 G Major
    arp: [N.D3, N.Fs3, N.C4, N.A3, N.Fs3, N.D3],
    bass: [[N.D3, 3], null, null, [N.A2, 3], null, null],
    lead: [[N.Fs5, 3], null, null, [N.D5, 2], null, [N.A4, 1]],
    counter: [[N.D5, 3], null, null, [N.A4, 3], null, null],
    pad: [N.D4, N.Fs4, N.C5],
    perc: SEA_PERC_LIGHT,
    dyn: 0.96,
  },
]);

// ============================================================================
// Track 2: "Sunlit Seville Quay" (32 bars, 4/4, A Minor / C Major Andalusian)
// Iconic Uncharted Waters II Lisbon / Seville / Mediterranean Harbor & Tavern:
// - Karplus-Strong nylon Spanish guitar + Mediterranean musette accordion
// - Classic Andalusian progression (Am -> G -> F -> E7) + sunny C Major market B-section
// - Part 2 weaves a sweet wooden flute counter-melody + warm strings + soft tambourine
// ============================================================================
const HARBOR_A_BARS: readonly BarSpec[] = [
  { // 1: Am
    arp: [N.A2, N.E3, N.A3, N.C4, N.E4, N.C4, N.A3, N.E3],
    bass: [[N.A2, 4], null, null, null, [N.E3, 4], null, null, null],
    lead: [[N.E5, 3], null, null, [N.F5, 1], [N.E5, 2], null, [N.C5, 2], null],
    grace: { 0: N.D5 },
    dyn: 0.9,
  },
  { // 2: G (Andalusian descent!)
    arp: [N.G2, N.D3, N.G3, N.B3, N.D4, N.B3, N.G3, N.D3],
    bass: [[N.G2, 4], null, null, null, [N.D3, 4], null, null, null],
    lead: [[N.D5, 3], null, null, [N.E5, 1], [N.D5, 2], null, [N.B4, 2], null],
    dyn: 0.92,
  },
  { // 3: F
    arp: [N.F2, N.C3, N.F3, N.A3, N.C4, N.A3, N.F3, N.C3],
    bass: [[N.F2, 4], null, null, null, [N.C3, 4], null, null, null],
    lead: [[N.C5, 3], null, null, [N.D5, 1], [N.C5, 2], null, [N.A4, 2], null],
    grace: { 0: N.B4 },
    dyn: 0.92,
  },
  { // 4: E7 (signature Iberian Phrygian dominant cadence!)
    arp: [N.E2, N.B2, N.E3, N.Gs3, N.B3, N.D4, N.B3, N.Gs3],
    bass: [[N.E2, 4], null, null, null, [N.B2, 4], null, null, null],
    lead: [[N.B4, 4], null, null, null, [N.Gs4, 2], null, [N.B4, 2], null],
    dyn: 0.9,
  },
  { // 5: Am
    arp: [N.A2, N.E3, N.A3, N.C4, N.E4, N.C4, N.A3, N.E3],
    bass: [[N.A2, 4], null, null, null, [N.E3, 4], null, null, null],
    lead: [[N.A4, 2], null, [N.C5, 2], null, [N.E5, 3], null, null, [N.G5, 1]],
    dyn: 0.95,
  },
  { // 6: G
    arp: [N.G2, N.D3, N.G3, N.B3, N.D4, N.B3, N.G3, N.D3],
    bass: [[N.G2, 4], null, null, null, [N.D3, 4], null, null, null],
    lead: [[N.G5, 2], null, [N.F5, 1], [N.E5, 1], [N.D5, 4], null, null, null],
    dyn: 0.96,
  },
  { // 7: F
    arp: [N.F2, N.C3, N.F3, N.A3, N.C4, N.A3, N.F3, N.C3],
    bass: [[N.F2, 4], null, null, null, [N.C3, 4], null, null, null],
    lead: [[N.C5, 2], null, [N.E5, 2], null, [N.D5, 2], null, [N.C5, 2], null],
    dyn: 0.94,
  },
  { // 8: E7
    arp: [N.E2, N.B2, N.E3, N.Gs3, N.D4, N.B3, N.Gs3, N.E3],
    bass: [[N.E2, 4], null, null, null, [N.B2, 4], null, null, null],
    lead: [[N.B4, 4], null, null, null, [N.E5, 2], null, [N.D5, 2], null],
    dyn: 0.9,
  },
];

const HARBOR_A2_COUNTERS: readonly (readonly (readonly [number, number] | null)[])[] = [
  [[N.C5, 4], null, null, null, [N.A4, 4], null, null, null],
  [[N.B4, 4], null, null, null, [N.G4, 4], null, null, null],
  [[N.A4, 4], null, null, null, [N.F4, 4], null, null, null],
  [[N.Gs4, 4], null, null, null, [N.E4, 2], null, [N.Gs4, 2], null],
  [[N.C5, 2], null, [N.E5, 2], null, [N.C5, 4], null, null, null],
  [[N.D5, 2], null, [N.B4, 2], null, [N.B4, 4], null, null, null],
  [[N.A4, 2], null, [N.C5, 2], null, [N.A4, 4], null, null, null],
  [[N.Gs4, 4], null, null, null, [N.B4, 4], null, null, null],
];

const HARBOR_A2_PADS: readonly (readonly number[])[] = [
  [N.A3, N.C4, N.E4],
  [N.G3, N.B3, N.D4],
  [N.F3, N.A3, N.C4],
  [N.E3, N.Gs3, N.B3],
  [N.A3, N.C4, N.E4],
  [N.G3, N.B3, N.D4],
  [N.F3, N.A3, N.C4],
  [N.E3, N.Gs3, N.D4],
];

const HARBOR_TRACK = buildTrack("harbor", 0.295, false, "nylon", "accordion", "flute", 0, [
  ...HARBOR_A_BARS,
  // Bars 9-16: Section B — Sunlit Mediterranean Market in C Major
  { // 9: C
    arp: [N.C3, N.G3, N.C4, N.E4, N.G4, N.E4, N.C4, N.G3],
    bass: [[N.C3, 4], null, null, null, [N.G2, 4], null, null, null],
    lead: [[N.E5, 2], null, [N.G5, 2], null, [N.G5, 2], null, [N.E5, 2], null],
    grace: { 0: N.D5 },
    perc: HARBOR_PERC_LIGHT,
    dyn: 0.98,
  },
  { // 10: G/B
    arp: [N.B2, N.G3, N.B3, N.D4, N.G4, N.D4, N.B3, N.G3],
    bass: [[N.B2, 4], null, null, null, [N.G2, 4], null, null, null],
    lead: [[N.D5, 3], null, null, [N.E5, 1], [N.D5, 2], null, [N.B4, 2], null],
    perc: HARBOR_PERC_LIGHT,
    dyn: 0.96,
  },
  { // 11: Am
    arp: [N.A2, N.E3, N.A3, N.C4, N.E4, N.C4, N.A3, N.E3],
    bass: [[N.A2, 4], null, null, null, [N.E3, 4], null, null, null],
    lead: [[N.C5, 2], null, [N.E5, 2], null, [N.A5, 2], null, [N.G5, 2], null],
    perc: HARBOR_PERC_LIGHT,
    dyn: 1.0,
  },
  { // 12: Em
    arp: [N.E2, N.B2, N.E3, N.G3, N.B3, N.G3, N.E3, N.B2],
    bass: [[N.E2, 4], null, null, null, [N.B2, 4], null, null, null],
    lead: [[N.G5, 2], null, [N.E5, 2], null, [N.B4, 4], null, null, null],
    perc: HARBOR_PERC_LIGHT,
    dyn: 0.95,
  },
  { // 13: F
    arp: [N.F2, N.C3, N.F3, N.A3, N.C4, N.A3, N.F3, N.C3],
    bass: [[N.F2, 4], null, null, null, [N.C3, 4], null, null, null],
    lead: [[N.C5, 2], null, [N.F5, 2], null, [N.E5, 2], null, [N.D5, 2], null],
    perc: HARBOR_PERC_LIGHT,
    dyn: 0.98,
  },
  { // 14: C/E
    arp: [N.E2, N.C3, N.G3, N.C4, N.E4, N.C4, N.G3, N.C3],
    bass: [[N.E2, 4], null, null, null, [N.C3, 4], null, null, null],
    lead: [[N.E5, 3], null, null, [N.D5, 1], [N.C5, 4], null, null, null],
    perc: HARBOR_PERC_LIGHT,
    dyn: 0.94,
  },
  { // 15: Dm7
    arp: [N.D3, N.A3, N.C4, N.F4, N.A3, N.C4, N.F4, N.A3],
    bass: [[N.D3, 4], null, null, null, [N.A2, 4], null, null, null],
    lead: [[N.D5, 2], null, [N.F5, 2], null, [N.E5, 2], null, [N.D5, 2], null],
    perc: HARBOR_PERC_LIGHT,
    dyn: 0.94,
  },
  { // 16: E7 (warm Iberian turn back to Am)
    arp: [N.E2, N.B2, N.E3, N.Gs3, N.B3, N.D4, N.B3, N.Gs3],
    bass: [[N.E2, 4], null, null, null, [N.B2, 4], null, null, null],
    lead: [[N.E5, 4], null, null, null, [N.Gs4, 2], null, [N.B4, 2], null],
    perc: HARBOR_PERC_LIGHT,
    dyn: 0.92,
  },
  // Bars 17-24: Section A' — Full Seville Quay Ensemble (Accordion + Flute counter + Strings + Tambourine)
  ...HARBOR_A_BARS.map((bar, idx) => ({
    ...bar,
    counter: HARBOR_A2_COUNTERS[idx],
    pad: HARBOR_A2_PADS[idx],
    perc: HARBOR_PERC_FULL,
    dyn: (bar.dyn ?? 1) * 1.07,
  })),
  // Bars 25-32: Section C — Golden Afternoon Quay Dialogue
  { // 25: Dm
    arp: [N.D3, N.A3, N.D4, N.F4, N.A3, N.D4, N.F4, N.A3],
    bass: [[N.D3, 4], null, null, null, [N.A2, 4], null, null, null],
    lead: [[N.F5, 3], null, null, [N.E5, 1], [N.D5, 2], null, [N.A4, 2], null],
    counter: [[N.D5, 2], null, [N.A4, 2], null, [N.F4, 4], null, null, null],
    pad: [N.D4, N.F4, N.A4],
    perc: HARBOR_PERC_FULL,
    dyn: 1.02,
  },
  { // 26: Am
    arp: [N.A2, N.E3, N.A3, N.C4, N.E4, N.C4, N.A3, N.E3],
    bass: [[N.A2, 4], null, null, null, [N.E3, 4], null, null, null],
    lead: [[N.E5, 3], null, null, [N.D5, 1], [N.C5, 2], null, [N.A4, 2], null],
    counter: [[N.C5, 2], null, [N.A4, 2], null, [N.E4, 4], null, null, null],
    pad: [N.A3, N.C4, N.E4],
    perc: HARBOR_PERC_FULL,
    dyn: 1.0,
  },
  { // 27: F
    arp: [N.F2, N.C3, N.F3, N.A3, N.C4, N.A3, N.F3, N.C3],
    bass: [[N.F2, 4], null, null, null, [N.C3, 4], null, null, null],
    lead: [[N.C5, 2], null, [N.D5, 2], null, [N.E5, 2], null, [N.F5, 2], null],
    counter: [[N.A4, 4], null, null, null, [N.C5, 4], null, null, null],
    pad: [N.F3, N.A3, N.C4],
    perc: HARBOR_PERC_FULL,
    dyn: 1.04,
  },
  { // 28: E7
    arp: [N.E2, N.B2, N.E3, N.Gs3, N.D4, N.B3, N.Gs3, N.E3],
    bass: [[N.E2, 4], null, null, null, [N.B2, 4], null, null, null],
    lead: [[N.E5, 4], null, null, null, [N.B4, 2], null, [N.D5, 2], null],
    counter: [[N.Gs4, 4], null, null, null, [N.E4, 4], null, null, null],
    pad: [N.E3, N.Gs3, N.D4],
    perc: HARBOR_PERC_FULL,
    dyn: 1.02,
  },
  { // 29: C
    arp: [N.C3, N.G3, N.C4, N.E4, N.G4, N.E4, N.C4, N.G3],
    bass: [[N.C3, 4], null, null, null, [N.G2, 4], null, null, null],
    lead: [[N.E5, 2], null, [N.G5, 2], null, [N.F5, 2], null, [N.E5, 2], null],
    counter: [[N.C5, 4], null, null, null, [N.C5, 4], null, null, null],
    pad: [N.C4, N.E4, N.G4],
    perc: HARBOR_PERC_LIGHT,
    dyn: 0.98,
  },
  { // 30: Dm
    arp: [N.D3, N.A3, N.D4, N.F4, N.A3, N.D4, N.F4, N.A3],
    bass: [[N.D3, 4], null, null, null, [N.A2, 4], null, null, null],
    lead: [[N.D5, 2], null, [N.F5, 2], null, [N.E5, 2], null, [N.D5, 2], null],
    counter: [[N.A4, 4], null, null, null, [N.A4, 4], null, null, null],
    pad: [N.D4, N.F4, N.A4],
    perc: HARBOR_PERC_LIGHT,
    dyn: 0.95,
  },
  { // 31: Am/E
    arp: [N.E2, N.A2, N.E3, N.C4, N.A3, N.E3, N.C4, N.A3],
    bass: [[N.E2, 4], null, null, null, [N.A2, 4], null, null, null],
    lead: [[N.C5, 4], null, null, null, [N.A4, 2], null, [N.C5, 2], null],
    counter: [[N.E4, 4], null, null, null, [N.E4, 4], null, null, null],
    pad: [N.A3, N.C4, N.E4],
    perc: HARBOR_PERC_LIGHT,
    dyn: 0.92,
  },
  { // 32: E7 -> settles smoothly back into Bar 1 Am
    arp: [N.E2, N.B2, N.E3, N.Gs3, N.B3, N.E4, N.B3, N.Gs3],
    bass: [[N.E2, 4], null, null, null, [N.E2, 4], null, null, null],
    lead: [[N.B4, 4], null, null, null, [N.Gs4, 2], null, [N.B4, 2], null],
    counter: [[N.E4, 4], null, null, null, [N.E4, 4], null, null, null],
    pad: [N.E3, N.Gs3, N.B3],
    dyn: 0.88,
  },
]);

// ============================================================================
// Track 3: "Fury of the Strait" (32 bars, 4/4, D Harmonic Minor — Ch. 8–10)
// Vivaldi / Uncharted Waters II Storm & Sea-Battle Baroque Concerto:
// - Driving harpsichord ostinato + dramatic Baroque pipe organ + tuned timpani
// - Part 2 adds soaring minor string ensemble counter-melody + intense timpani pulse
// ============================================================================
const STORM_A_BARS: readonly BarSpec[] = [
  { // 1: Dm
    arp: [N.D3, N.A3, N.F4, N.A3, N.D4, N.A3, N.F4, N.A3],
    bass: [[N.D3, 2], null, [N.D3, 2], null, [N.A2, 2], null, [N.D3, 2], null],
    lead: [[N.D5, 2], null, [N.F5, 1], [N.E5, 1], [N.D5, 2], null, [N.A4, 2], null],
    grace: { 0: N.Cs5 },
    perc: stormPerc(N.D2, false),
    dyn: 0.96,
  },
  { // 2: Bb
    arp: [N.Bb2, N.F3, N.D4, N.F3, N.Bb3, N.F3, N.D4, N.F3],
    bass: [[N.Bb2, 4], null, null, null, [N.F2, 4], null, null, null],
    lead: [[N.Bb4, 2], null, [N.D5, 2], null, [N.F5, 2], null, [N.D5, 2], null],
    perc: stormPerc(N.Bb2, false),
    dyn: 0.98,
  },
  { // 3: Gm
    arp: [N.G2, N.D3, N.Bb3, N.D3, N.G3, N.D3, N.Bb3, N.D3],
    bass: [[N.G2, 4], null, null, null, [N.D3, 4], null, null, null],
    lead: [[N.G5, 2], null, [N.F5, 1], [N.E5, 1], [N.D5, 2], null, [N.Bb4, 2], null],
    perc: stormPerc(N.G2, false),
    dyn: 1.0,
  },
  { // 4: A7
    arp: [N.A2, N.E3, N.Cs4, N.G3, N.E3, N.Cs4, N.E4, N.Cs4],
    bass: [[N.A2, 4], null, null, null, [N.E2, 4], null, null, null],
    lead: [[N.Cs5, 3], null, null, [N.E5, 1], [N.A4, 4], null, null, null],
    perc: stormPerc(N.A2, false),
    dyn: 1.02,
  },
  { // 5: Dm
    arp: [N.D3, N.A3, N.F4, N.A3, N.D4, N.F4, N.A4, N.F4],
    bass: [[N.D3, 2], null, [N.D3, 2], null, [N.A2, 2], null, [N.D3, 2], null],
    lead: [[N.D5, 2], null, [N.F5, 2], null, [N.A5, 3], null, null, [N.G5, 1]],
    perc: stormPerc(N.D2, false),
    dyn: 1.04,
  },
  { // 6: C
    arp: [N.C3, N.G3, N.E4, N.G3, N.C4, N.G3, N.E4, N.G3],
    bass: [[N.C3, 4], null, null, null, [N.G2, 4], null, null, null],
    lead: [[N.G5, 2], null, [N.E5, 2], null, [N.C5, 2], null, [N.E5, 2], null],
    perc: stormPerc(N.G2, false),
    dyn: 1.0,
  },
  { // 7: Bb
    arp: [N.Bb2, N.F3, N.D4, N.F3, N.Bb3, N.F3, N.D4, N.F3],
    bass: [[N.Bb2, 4], null, null, null, [N.F2, 4], null, null, null],
    lead: [[N.F5, 2], null, [N.D5, 2], null, [N.Bb4, 2], null, [N.D5, 2], null],
    perc: stormPerc(N.Bb2, false),
    dyn: 0.98,
  },
  { // 8: A7
    arp: [N.A2, N.E3, N.Cs4, N.A3, N.G3, N.E3, N.Cs4, N.E3],
    bass: [[N.A2, 4], null, null, null, [N.E2, 4], null, null, null],
    lead: [[N.E5, 4], null, null, null, [N.Cs5, 2], null, [N.A4, 2], null],
    perc: stormPerc(N.A2, false),
    dyn: 1.02,
  },
];

const STORM_A2_COUNTERS: readonly (readonly (readonly [number, number] | null)[])[] = [
  [[N.A4, 4], null, null, null, [N.F4, 4], null, null, null],
  [[N.D5, 4], null, null, null, [N.Bb4, 4], null, null, null],
  [[N.Bb4, 4], null, null, null, [N.G4, 4], null, null, null],
  [[N.A4, 4], null, null, null, [N.E4, 4], null, null, null],
  [[N.F5, 4], null, null, null, [N.D5, 4], null, null, null],
  [[N.E5, 4], null, null, null, [N.C5, 4], null, null, null],
  [[N.D5, 4], null, null, null, [N.Bb4, 4], null, null, null],
  [[N.Cs5, 4], null, null, null, [N.A4, 4], null, null, null],
];

const STORM_A2_PADS: readonly (readonly number[])[] = [
  [N.D3, N.F3, N.A3],
  [N.Bb2, N.D3, N.F3],
  [N.G3, N.Bb3, N.D4],
  [N.A3, N.Cs4, N.E4],
  [N.D3, N.F3, N.A3],
  [N.C3, N.E3, N.G3],
  [N.Bb2, N.D3, N.F3],
  [N.A3, N.Cs4, N.G4],
];

const STORM_TRACK = buildTrack("storm", 0.228, true, "harpsi", "organ", "strings", 0.052, [
  ...STORM_A_BARS,
  // Bars 9-16: Section B — Squall Surge
  { // 9: Gm
    arp: [N.G2, N.D3, N.Bb3, N.G3, N.D4, N.Bb3, N.G3, N.D3],
    bass: [[N.G2, 2], null, [N.G2, 2], null, [N.D3, 4], null, null, null],
    lead: [[N.Bb5, 2], null, [N.A5, 1], [N.G5, 1], [N.F5, 2], null, [N.D5, 2], null],
    pad: [N.G3, N.Bb3, N.D4],
    perc: stormPerc(N.G2, true),
    dyn: 1.06,
  },
  { // 10: C
    arp: [N.C3, N.G3, N.E4, N.C4, N.G3, N.E4, N.C4, N.G3],
    bass: [[N.C3, 4], null, null, null, [N.G2, 4], null, null, null],
    lead: [[N.G5, 2], null, [N.F5, 1], [N.E5, 1], [N.C5, 2], null, [N.G5, 2], null],
    pad: [N.C3, N.E3, N.G3],
    perc: stormPerc(N.G2, false),
    dyn: 1.04,
  },
  { // 11: F
    arp: [N.F2, N.C3, N.A3, N.F3, N.C4, N.A3, N.F3, N.C3],
    bass: [[N.F2, 4], null, null, null, [N.C3, 4], null, null, null],
    lead: [[N.A5, 2], null, [N.G5, 1], [N.F5, 1], [N.C5, 2], null, [N.F5, 2], null],
    pad: [N.F3, N.A3, N.C4],
    perc: stormPerc(N.F2, false),
    dyn: 1.06,
  },
  { // 12: Dm
    arp: [N.D3, N.A3, N.F4, N.D4, N.A3, N.F3, N.A3, N.D4],
    bass: [[N.D3, 4], null, null, null, [N.A2, 4], null, null, null],
    lead: [[N.F5, 2], null, [N.E5, 1], [N.D5, 1], [N.A4, 4], null, null, null],
    pad: [N.D3, N.F3, N.A3],
    perc: stormPerc(N.D2, false),
    dyn: 1.02,
  },
  { // 13: Gm
    arp: [N.G2, N.D3, N.Bb3, N.D4, N.G3, N.D4, N.Bb3, N.D3],
    bass: [[N.G2, 2], null, [N.G2, 2], null, [N.D3, 4], null, null, null],
    lead: [[N.G5, 2], null, [N.Bb5, 2], null, [N.A5, 2], null, [N.G5, 2], null],
    pad: [N.G3, N.Bb3, N.D4],
    perc: stormPerc(N.G2, true),
    dyn: 1.08,
  },
  { // 14: E half-dim
    arp: [N.E2, N.Bb2, N.G3, N.D4, N.E3, N.Bb3, N.G3, N.E3],
    bass: [[N.E2, 4], null, null, null, [N.Bb2, 4], null, null, null],
    lead: [[N.F5, 2], null, [N.E5, 2], null, [N.D5, 2], null, [N.Bb4, 2], null],
    pad: [N.E3, N.G3, N.Bb3],
    perc: stormPerc(N.E2, true),
    dyn: 1.08,
  },
  { // 15: A
    arp: [N.A2, N.E3, N.Cs4, N.E4, N.A3, N.E4, N.Cs4, N.E3],
    bass: [[N.A2, 2], null, [N.A2, 2], null, [N.E3, 4], null, null, null],
    lead: [[N.E5, 2], null, [N.A5, 2], null, [N.G5, 2], null, [N.F5, 2], null],
    pad: [N.A3, N.Cs4, N.E4],
    perc: stormPerc(N.A2, true),
    dyn: 1.12,
  },
  { // 16: A7
    arp: [N.A2, N.E3, N.G3, N.Cs4, N.E4, N.Cs4, N.G3, N.E3],
    bass: [[N.A2, 4], null, null, null, [N.E2, 4], null, null, null],
    lead: [[N.E5, 3], null, null, [N.Cs5, 1], [N.A4, 2], null, [N.Cs5, 2], null],
    pad: [N.A3, N.Cs4, N.G4],
    perc: stormPerc(N.A2, true),
    dyn: 1.1,
  },
  // Bars 17-24: Section A' — Full Tempest with String Counter-Melody & Thunder Timpani
  ...STORM_A_BARS.map((bar, idx) => ({
    ...bar,
    counter: STORM_A2_COUNTERS[idx],
    pad: STORM_A2_PADS[idx],
    perc: stormPerc([N.D2, N.Bb2, N.G2, N.A2, N.D2, N.G2, N.Bb2, N.A2][idx], true),
    dyn: (bar.dyn ?? 1) * 1.09,
  })),
  // Bars 25-32: Section C — Dramatic Baroque Concerto Climax
  { // 25: Bb
    arp: [N.Bb2, N.F3, N.D4, N.F4, N.Bb3, N.F4, N.D4, N.F3],
    bass: [[N.Bb2, 2], null, [N.Bb2, 2], null, [N.F2, 4], null, null, null],
    lead: [[N.F5, 2], null, [N.Bb5, 2], null, [N.A5, 2], null, [N.G5, 2], null],
    counter: [[N.D5, 4], null, null, null, [N.F5, 4], null, null, null],
    pad: [N.Bb2, N.D3, N.F3],
    perc: stormPerc(N.Bb2, true),
    dyn: 1.12,
  },
  { // 26: C
    arp: [N.C3, N.G3, N.E4, N.G4, N.C4, N.G4, N.E4, N.G3],
    bass: [[N.C3, 2], null, [N.C3, 2], null, [N.G2, 4], null, null, null],
    lead: [[N.G5, 2], null, [N.A5, 1], [N.G5, 1], [N.E5, 2], null, [N.C5, 2], null],
    counter: [[N.E5, 4], null, null, null, [N.C5, 4], null, null, null],
    pad: [N.C3, N.E3, N.G3],
    perc: stormPerc(N.G2, true),
    dyn: 1.12,
  },
  { // 27: Dm
    arp: [N.D3, N.A3, N.F4, N.A4, N.D4, N.A4, N.F4, N.A3],
    bass: [[N.D3, 2], null, [N.D3, 2], null, [N.A2, 4], null, null, null],
    lead: [[N.A5, 3], null, null, [N.G5, 1], [N.F5, 2], null, [N.D5, 2], null],
    counter: [[N.F5, 4], null, null, null, [N.D5, 4], null, null, null],
    pad: [N.D3, N.F3, N.A3],
    perc: stormPerc(N.D2, true),
    dyn: 1.14,
  },
  { // 28: Gm
    arp: [N.G2, N.D3, N.Bb3, N.D4, N.G3, N.D4, N.Bb3, N.D3],
    bass: [[N.G2, 2], null, [N.G2, 2], null, [N.D3, 4], null, null, null],
    lead: [[N.G5, 2], null, [N.F5, 2], null, [N.E5, 2], null, [N.D5, 2], null],
    counter: [[N.Bb4, 4], null, null, null, [N.G4, 4], null, null, null],
    pad: [N.G3, N.Bb3, N.D4],
    perc: stormPerc(N.G2, true),
    dyn: 1.1,
  },
  { // 29: Dm/A
    arp: [N.A2, N.D3, N.F3, N.A3, N.D4, N.A3, N.F3, N.D3],
    bass: [[N.A2, 4], null, null, null, [N.D3, 4], null, null, null],
    lead: [[N.D5, 2], null, [N.F5, 2], null, [N.A5, 2], null, [N.F5, 2], null],
    counter: [[N.A4, 4], null, null, null, [N.D5, 4], null, null, null],
    pad: [N.D3, N.F3, N.A3],
    perc: stormPerc(N.A2, false),
    dyn: 1.06,
  },
  { // 30: Bb
    arp: [N.Bb2, N.F3, N.D4, N.F3, N.Bb3, N.F3, N.D4, N.F3],
    bass: [[N.Bb2, 4], null, null, null, [N.F2, 4], null, null, null],
    lead: [[N.G5, 2], null, [N.F5, 2], null, [N.D5, 2], null, [N.Bb4, 2], null],
    counter: [[N.D5, 4], null, null, null, [N.Bb4, 4], null, null, null],
    pad: [N.Bb2, N.D3, N.F3],
    perc: stormPerc(N.Bb2, false),
    dyn: 1.04,
  },
  { // 31: A
    arp: [N.A2, N.E3, N.Cs4, N.E4, N.A3, N.E4, N.Cs4, N.E3],
    bass: [[N.A2, 4], null, null, null, [N.E2, 4], null, null, null],
    lead: [[N.E5, 2], null, [N.G5, 2], null, [N.F5, 2], null, [N.E5, 2], null],
    counter: [[N.Cs5, 4], null, null, null, [N.A4, 4], null, null, null],
    pad: [N.A3, N.Cs4, N.E4],
    perc: stormPerc(N.A2, true),
    dyn: 1.08,
  },
  { // 32: A7 -> plunges cleanly back into Bar 1 Dm
    arp: [N.A2, N.E3, N.G3, N.Cs4, N.E4, N.Cs4, N.G3, N.E3],
    bass: [[N.A2, 4], null, null, null, [N.E2, 4], null, null, null],
    lead: [[N.Cs5, 4], null, null, null, [N.E5, 2], null, [N.A4, 2], null],
    counter: [[N.A4, 4], null, null, null, [N.G4, 4], null, null, null],
    pad: [N.A3, N.Cs4, N.G4],
    perc: stormPerc(N.A2, true),
    dyn: 1.04,
  },
]);

// ============================================================================
// Track 4: "Voyage to the New World" (32 bars, 3/4, E-Flat Major — Ch. 11–14)
// Grand Uncharted Waters IV Symphonic Finale Anthem:
// - Shimmering Karplus-Strong orchestral harp + French horn & string ensemble
// - Part 2 adds soaring flute descant + majestic tuned timpani downbeats
// ============================================================================
const ENDLESS_A_BARS: readonly BarSpec[] = [
  { // 1: Eb
    arp: [N.Eb3, N.Bb3, N.G4, N.Eb4, N.Bb3, N.G4],
    bass: [[N.Eb2, 3], null, null, [N.Bb2, 3], null, null],
    lead: [[N.Bb4, 2], null, [N.Eb5, 1], [N.G5, 2], null, [N.F5, 1]],
    grace: { 0: N.Ab4 },
    pad: [N.Eb3, N.G3, N.Bb3],
    dyn: 0.94,
  },
  { // 2: Bb/D
    arp: [N.D3, N.Bb3, N.F4, N.D4, N.Bb3, N.F4],
    bass: [[N.D3, 3], null, null, [N.Bb2, 3], null, null],
    lead: [[N.F5, 3], null, null, [N.D5, 2], null, [N.Bb4, 1]],
    pad: [N.D3, N.F3, N.Bb3],
    dyn: 0.95,
  },
  { // 3: Cm
    arp: [N.C3, N.G3, N.Eb4, N.C4, N.G3, N.Eb4],
    bass: [[N.C3, 3], null, null, [N.G2, 3], null, null],
    lead: [[N.C5, 2], null, [N.Eb5, 1], [N.G5, 2], null, [N.F5, 1]],
    pad: [N.C3, N.Eb3, N.G3],
    dyn: 0.98,
  },
  { // 4: Gm
    arp: [N.G2, N.D3, N.Bb3, N.G3, N.D3, N.Bb3],
    bass: [[N.G2, 3], null, null, [N.D3, 3], null, null],
    lead: [[N.D5, 3], null, null, [N.Bb4, 2], null, [N.G4, 1]],
    pad: [N.G3, N.Bb3, N.D4],
    dyn: 0.92,
  },
  { // 5: Ab
    arp: [N.Ab2, N.Eb3, N.C4, N.Ab3, N.Eb3, N.C4],
    bass: [[N.Ab2, 3], null, null, [N.Eb3, 3], null, null],
    lead: [[N.Ab4, 2], null, [N.C5, 1], [N.Eb5, 2], null, [N.F5, 1]],
    pad: [N.Ab3, N.C4, N.Eb4],
    dyn: 1.0,
  },
  { // 6: Eb/G
    arp: [N.G2, N.Eb3, N.Bb3, N.G3, N.Eb3, N.Bb3],
    bass: [[N.G2, 3], null, null, [N.Eb3, 3], null, null],
    lead: [[N.G5, 3], null, null, [N.Eb5, 2], null, [N.Bb4, 1]],
    pad: [N.G3, N.Bb3, N.Eb4],
    dyn: 0.98,
  },
  { // 7: Fm7
    arp: [N.F2, N.C3, N.Ab3, N.Eb4, N.C4, N.Ab3],
    bass: [[N.F2, 3], null, null, [N.C3, 3], null, null],
    lead: [[N.C5, 2], null, [N.D5, 1], [N.Eb5, 2], null, [N.C5, 1]],
    pad: [N.F3, N.Ab3, N.C4],
    dyn: 0.96,
  },
  { // 8: Bb7
    arp: [N.Bb2, N.F3, N.D4, N.Ab3, N.F3, N.D4],
    bass: [[N.Bb2, 3], null, null, [N.F2, 3], null, null],
    lead: [[N.D5, 3], null, null, [N.F5, 2], null, [N.Bb4, 1]],
    pad: [N.Bb3, N.D4, N.F4],
    dyn: 0.94,
  },
];

const ENDLESS_A2_COUNTERS: readonly (readonly (readonly [number, number] | null)[])[] = [
  [[N.G5, 3], null, null, [N.Bb5, 2], null, [N.Ab5, 1]],
  [[N.Bb5, 3], null, null, [N.F5, 3], null, null],
  [[N.Eb5, 3], null, null, [N.Bb5, 2], null, [N.Ab5, 1]],
  [[N.G5, 3], null, null, [N.D5, 3], null, null],
  [[N.Eb5, 3], null, null, [N.Ab5, 2], null, [N.G5, 1]],
  [[N.Bb5, 3], null, null, [N.G5, 3], null, null],
  [[N.Ab5, 3], null, null, [N.G5, 2], null, [N.F5, 1]],
  [[N.F5, 3], null, null, [N.D5, 3], null, null],
];

const ENDLESS_TRACK = buildTrack("endless", 0.268, true, "harp", "strings", "flute", 0.032, [
  ...ENDLESS_A_BARS,
  // Bars 9-16: Section B — Grand Discovery Horizon
  { // 9: Cm
    arp: [N.C3, N.G3, N.Eb4, N.G4, N.Eb4, N.G3],
    bass: [[N.C3, 3], null, null, [N.G2, 3], null, null],
    lead: [[N.G5, 2], null, [N.Ab5, 1], [N.Bb5, 2], null, [N.G5, 1]],
    pad: [N.C3, N.Eb3, N.G3],
    perc: endlessPerc(N.C3),
    dyn: 1.06,
  },
  { // 10: Ab
    arp: [N.Ab2, N.Eb3, N.C4, N.Eb4, N.C4, N.Eb3],
    bass: [[N.Ab2, 3], null, null, [N.Eb3, 3], null, null],
    lead: [[N.Ab5, 2], null, [N.G5, 1], [N.F5, 2], null, [N.Eb5, 1]],
    pad: [N.Ab3, N.C4, N.Eb4],
    perc: endlessPerc(N.Ab2),
    dyn: 1.06,
  },
  { // 11: Bb
    arp: [N.Bb2, N.F3, N.D4, N.F4, N.D4, N.F3],
    bass: [[N.Bb2, 3], null, null, [N.F2, 3], null, null],
    lead: [[N.F5, 2], null, [N.G5, 1], [N.Ab5, 2], null, [N.F5, 1]],
    pad: [N.Bb3, N.D4, N.F4],
    perc: endlessPerc(N.Bb2),
    dyn: 1.08,
  },
  { // 12: Eb
    arp: [N.Eb3, N.Bb3, N.G4, N.Eb4, N.Bb3, N.G4],
    bass: [[N.Eb2, 3], null, null, [N.Bb2, 3], null, null],
    lead: [[N.G5, 3], null, null, [N.Eb5, 2], null, [N.Bb4, 1]],
    pad: [N.Eb3, N.G3, N.Bb3],
    perc: endlessPerc(N.Eb2),
    dyn: 1.04,
  },
  { // 13: Ab
    arp: [N.Ab2, N.Eb3, N.C4, N.Ab4, N.Eb4, N.C4],
    bass: [[N.Ab2, 3], null, null, [N.Eb3, 3], null, null],
    lead: [[N.C5, 2], null, [N.Eb5, 1], [N.Ab5, 2], null, [N.G5, 1]],
    pad: [N.Ab3, N.C4, N.Eb4],
    dyn: 1.04,
  },
  { // 14: Eb/G
    arp: [N.G2, N.Eb3, N.Bb3, N.G4, N.Eb4, N.Bb3],
    bass: [[N.G2, 3], null, null, [N.Eb3, 3], null, null],
    lead: [[N.G5, 2], null, [N.F5, 1], [N.Eb5, 2], null, [N.C5, 1]],
    pad: [N.G3, N.Bb3, N.Eb4],
    dyn: 1.02,
  },
  { // 15: Fm7
    arp: [N.F2, N.C3, N.Ab3, N.Eb4, N.C4, N.Ab3],
    bass: [[N.F2, 3], null, null, [N.C3, 3], null, null],
    lead: [[N.F5, 2], null, [N.Eb5, 1], [N.D5, 2], null, [N.C5, 1]],
    pad: [N.F3, N.Ab3, N.C4],
    dyn: 1.0,
  },
  { // 16: Bb7
    arp: [N.Bb2, N.F3, N.D4, N.Ab3, N.F3, N.Bb2],
    bass: [[N.Bb2, 3], null, null, [N.F2, 3], null, null],
    lead: [[N.D5, 3], null, null, [N.F5, 2], null, [N.Bb4, 1]],
    pad: [N.Bb3, N.D4, N.F4],
    perc: endlessPerc(N.Bb2),
    dyn: 1.0,
  },
  // Bars 17-24: Section A' — Full Orchestra with Soaring Flute Descant & Timpani
  ...ENDLESS_A_BARS.map((bar, idx) => ({
    ...bar,
    counter: ENDLESS_A2_COUNTERS[idx],
    perc: endlessPerc([N.Eb2, N.Bb2, N.C3, N.G2, N.Ab2, N.Eb2, N.F2, N.Bb2][idx]),
    dyn: (bar.dyn ?? 1) * 1.1,
  })),
  // Bars 25-32: Section C — New World / Orient Pentatonic-Tinted Finale
  { // 25: Ab
    arp: [N.Ab2, N.Eb3, N.C4, N.Ab4, N.Eb4, N.C4],
    bass: [[N.Ab2, 3], null, null, [N.Eb3, 3], null, null],
    lead: [[N.Eb5, 2], null, [N.F5, 1], [N.G5, 2], null, [N.Bb5, 1]],
    counter: [[N.C5, 3], null, null, [N.Eb5, 3], null, null],
    pad: [N.Ab3, N.C4, N.Eb4],
    perc: endlessPerc(N.Ab2),
    dyn: 1.12,
  },
  { // 26: Bb
    arp: [N.Bb2, N.F3, N.D4, N.Bb4, N.F4, N.D4],
    bass: [[N.Bb2, 3], null, null, [N.F2, 3], null, null],
    lead: [[N.Bb5, 2], null, [N.G5, 1], [N.F5, 2], null, [N.D5, 1]],
    counter: [[N.F5, 3], null, null, [N.D5, 3], null, null],
    pad: [N.Bb3, N.D4, N.F4],
    perc: endlessPerc(N.Bb2),
    dyn: 1.12,
  },
  { // 27: Cm
    arp: [N.C3, N.G3, N.Eb4, N.C5, N.G4, N.Eb4],
    bass: [[N.C3, 3], null, null, [N.G2, 3], null, null],
    lead: [[N.G5, 2], null, [N.F5, 1], [N.Eb5, 2], null, [N.C5, 1]],
    counter: [[N.Eb5, 3], null, null, [N.C5, 3], null, null],
    pad: [N.C3, N.Eb3, N.G3],
    perc: endlessPerc(N.C3),
    dyn: 1.1,
  },
  { // 28: Gm
    arp: [N.G2, N.D3, N.Bb3, N.G4, N.D4, N.Bb3],
    bass: [[N.G2, 3], null, null, [N.D3, 3], null, null],
    lead: [[N.D5, 3], null, null, [N.G5, 2], null, [N.F5, 1]],
    counter: [[N.Bb4, 3], null, null, [N.D5, 3], null, null],
    pad: [N.G3, N.Bb3, N.D4],
    dyn: 1.06,
  },
  { // 29: Ab
    arp: [N.Ab2, N.Eb3, N.C4, N.Ab4, N.Eb4, N.C4],
    bass: [[N.Ab2, 3], null, null, [N.Eb3, 3], null, null],
    lead: [[N.Eb5, 2], null, [N.C5, 1], [N.Ab5, 2], null, [N.G5, 1]],
    counter: [[N.C5, 3], null, null, [N.Eb5, 3], null, null],
    pad: [N.Ab3, N.C4, N.Eb4],
    perc: endlessPerc(N.Ab2),
    dyn: 1.08,
  },
  { // 30: Eb/G
    arp: [N.G2, N.Eb3, N.Bb3, N.G4, N.Eb4, N.Bb3],
    bass: [[N.G2, 3], null, null, [N.Eb3, 3], null, null],
    lead: [[N.G5, 3], null, null, [N.Eb5, 2], null, [N.C5, 1]],
    counter: [[N.Bb4, 3], null, null, [N.G4, 3], null, null],
    pad: [N.G3, N.Bb3, N.Eb4],
    dyn: 1.04,
  },
  { // 31: Fm7
    arp: [N.F2, N.C3, N.Ab3, N.Eb4, N.C4, N.Ab3],
    bass: [[N.F2, 3], null, null, [N.C3, 3], null, null],
    lead: [[N.F5, 2], null, [N.Eb5, 1], [N.D5, 2], null, [N.C5, 1]],
    counter: [[N.Ab4, 3], null, null, [N.C5, 3], null, null],
    pad: [N.F3, N.Ab3, N.C4],
    dyn: 1.0,
  },
  { // 32: Bb7 -> noble breath back to Bar 1 Eb Major
    arp: [N.Bb2, N.F3, N.D4, N.Ab3, N.F3, N.Bb2],
    bass: [[N.Bb2, 3], null, null, [N.F2, 3], null, null],
    lead: [[N.D5, 3], null, null, [N.F5, 2], null, [N.Bb4, 1]],
    counter: [[N.Bb4, 3], null, null, [N.D5, 3], null, null],
    pad: [N.Bb3, N.D4, N.F4],
    perc: endlessPerc(N.Bb2),
    dyn: 0.96,
  },
]);

export const TRACKS: Record<AudioScene, TrackDef> = {
  sea: SEA_TRACK,
  harbor: HARBOR_TRACK,
  isles: HARBOR_TRACK,
  storm: STORM_TRACK,
  endless: ENDLESS_TRACK,
  orient: ENDLESS_TRACK,
};

// ============================================================================
// Stereo Web Audio Engine (Karplus-Strong Pluck + Algorithmic Stereo Hall IR)
// ============================================================================
let prefs: AudioPrefs = loadPrefs();
let currentScene: AudioScene = "sea";
let activeEngine: AudioEngineKind = "synth";
let ctx: AudioContext | null = null;
let bgmBus: GainNode | null = null;
let sfBus: GainNode | null = null;
let sfxBus: GainNode | null = null;
let reverbSend: GainNode | null = null;
let surfGain: GainNode | null = null;
let noiseBuf: AudioBuffer | null = null;
const ksCache = new Map<string, AudioBuffer>();
const sfBuffers = new Map<AudioScene, AudioBuffer>();
const sfLoading = new Map<AudioScene, Promise<AudioBuffer | null>>();
let activeSfSource: AudioBufferSourceNode | null = null;
let activeSfGain: GainNode | null = null;
let activeSfScene: AudioScene | null = null;
let activeHtmlAudio: HTMLAudioElement | null = null;
let activeHtmlScene: AudioScene | null = null;
let sfGeneration = 0;
let schedulerId: ReturnType<typeof setInterval> | null = null;
let stepIndex = 0;
let nextNoteTime = 0;
let initialized = false;
let hiddenPaused = false;

// Stereo panning helper with graceful fallback if StereoPannerNode is absent.
function panConnect(audioCtx: AudioContext, src: AudioNode, dest: AudioNode, pan: number) {
  if (typeof audioCtx.createStereoPanner === "function") {
    const panner = audioCtx.createStereoPanner();
    panner.pan.value = Math.max(-1, Math.min(1, pan));
    src.connect(panner);
    panner.connect(dest);
  } else {
    src.connect(dest);
  }
}

// Generate warm stereo wooden-hall / stone-harbor impulse response for ConvolverNode.
function createStereoHallIR(audioCtx: AudioContext, durationSec = 1.65): AudioBuffer {
  const sr = audioCtx.sampleRate;
  const len = Math.floor(sr * durationSec);
  const ir = audioCtx.createBuffer(2, len, sr);
  for (let ch = 0; ch < 2; ch++) {
    const out = ir.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / len;
      // Early reflections + smooth exponential decay with progressive wooden high-frequency damping
      const env = Math.pow(1 - t, 2.75) * (i < sr * 0.025 ? i / (sr * 0.025) : 1);
      const raw = (Math.random() * 2 - 1) * env;
      const damp = 0.22 + 0.55 * (1 - t);
      lp = lp + damp * (raw - lp);
      out[i] = lp * 0.55;
    }
  }
  return ir;
}

// Shared short white-noise buffer for flute breath & tambourine shimmer.
function getNoiseBuffer(audioCtx: AudioContext): AudioBuffer {
  if (noiseBuf && noiseBuf.sampleRate === audioCtx.sampleRate) return noiseBuf;
  const len = Math.floor(audioCtx.sampleRate * 1.2);
  const b = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
  const data = b.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  noiseBuf = b;
  return b;
}

// Karplus-Strong physically modeled plucked string buffer (cached per style:midi).
function getKarplusBuffer(audioCtx: AudioContext, style: PluckStyle, midi: number): AudioBuffer {
  const key = `${style}:${midi}`;
  const cached = ksCache.get(key);
  if (cached && cached.sampleRate === audioCtx.sampleRate) return cached;

  const sr = audioCtx.sampleRate;
  const freq = midiToHz(midi);
  const durSec = style === "harp" ? 1.55 : style === "nylon" ? 1.25 : 0.95;
  const len = Math.floor(sr * durSec);
  const buf = audioCtx.createBuffer(1, len, sr);
  const out = buf.getChannelData(0);

  // Account for 0.5-sample phase delay of the 2-point averaging lowpass for dead-on tuning.
  const exactPeriod = Math.max(4, sr / freq - 0.5);
  const p = Math.floor(exactPeriod);
  const frac = exactPeriod - p;

  // Initial pluck burst tailored by instrument material:
  // nylon (warm woody smoothed noise), harpsi (bright quill transient), harp (lush silky sine+noise)
  const raw = new Float32Array(p + 2);
  for (let i = 0; i < p + 2; i++) {
    const rnd = Math.random() * 2 - 1;
    const body = Math.sin((2 * Math.PI * i) / exactPeriod);
    raw[i] = style === "harp" ? rnd * 0.45 + body * 0.55 : style === "nylon" ? rnd * 0.72 + body * 0.28 : rnd;
  }
  const smoothPasses = style === "nylon" ? 3 : style === "harp" ? 2 : 0;
  for (let pass = 0; pass < smoothPasses; pass++) {
    for (let i = 1; i < p + 1; i++) {
      raw[i] = 0.25 * raw[i - 1] + 0.5 * raw[i] + 0.25 * raw[i + 1];
    }
  }
  for (let i = 0; i <= p; i++) out[i] = raw[i];

  const decay = style === "harp" ? 0.9968 : style === "nylon" ? 0.9955 : 0.9928;
  const blend = style === "harpsi" ? 0.38 : style === "nylon" ? 0.54 : 0.5;
  const attackSamples = Math.min(p, Math.floor(sr * 0.002));

  for (let i = p + 1; i < len; i++) {
    const a = out[i - p];
    const b = out[i - p - 1];
    const c = i - p - 2 >= 0 ? out[i - p - 2] : b;
    const delayed = a + frac * (b - a);
    const delayedPrev = b + frac * (c - b);
    out[i] = decay * ((1 - blend) * delayed + blend * delayedPrev);
  }
  // Smooth anti-click 2ms attack & tail fade
  for (let i = 0; i < attackSamples; i++) out[i] *= i / attackSamples;
  const tail = Math.floor(sr * 0.06);
  for (let i = 0; i < tail && len - 1 - i >= 0; i++) out[len - 1 - i] *= i / tail;

  ksCache.set(key, buf);
  return buf;
}

function ensureContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;
  if (!ctx) {
    try {
      ctx = new AudioCtor();
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 2.6;
      comp.attack.value = 0.008;
      comp.release.value = 0.18;
      comp.connect(ctx.destination);

      bgmBus = ctx.createGain();
      bgmBus.gain.value = currentBgmGain();
      bgmBus.connect(comp);

      // Dedicated dry bus for pre-rendered SoundFont orchestral tracks (reverb already baked in)
      sfBus = ctx.createGain();
      sfBus.gain.value = currentSfGain();
      sfBus.connect(comp);

      sfxBus = ctx.createGain();
      sfxBus.gain.value = prefs.sfx ? 0.34 : 0;
      sfxBus.connect(comp);

      // Stereo Algorithmic Hall Convolution Reverb (wooden ship cabin / Mediterranean stone hall)
      reverbSend = ctx.createGain();
      reverbSend.gain.value = 0.34;
      if (typeof ctx.createConvolver === "function") {
        const convolver = ctx.createConvolver();
        convolver.buffer = createStereoHallIR(ctx, 1.65);
        const wetEq = ctx.createBiquadFilter();
        wetEq.type = "lowpass";
        wetEq.frequency.value = 2800;
        reverbSend.connect(convolver);
        convolver.connect(wetEq);
        wetEq.connect(comp);
      } else {
        const delay = ctx.createDelay(0.6);
        delay.delayTime.value = 0.23;
        const fb = ctx.createGain();
        fb.gain.value = 0.22;
        reverbSend.connect(delay);
        delay.connect(fb);
        fb.connect(delay);
        delay.connect(comp);
      }

      bgmBus.connect(reverbSend);
      sfxBus.connect(reverbSend);

      setupOceanSurf(ctx, bgmBus);
    } catch {
      ctx = null;
      return null;
    }
  }
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function setupOceanSurf(audioCtx: AudioContext, dest: GainNode) {
  try {
    const length = audioCtx.sampleRate * 3;
    const buffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 2.5;
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 340;
    filter.Q.value = 0.65;

    const lfo = audioCtx.createOscillator();
    lfo.frequency.value = 0.13;
    const lfoGain = audioCtx.createGain();
    lfoGain.gain.value = 120;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    surfGain = audioCtx.createGain();
    surfGain.gain.value = currentSurfTarget();

    noise.connect(filter);
    filter.connect(surfGain);
    surfGain.connect(dest);

    noise.start();
    lfo.start();
  } catch {
    // Optional ambience; ignore on minimal audio stubs.
  }
}

// Karplus-Strong physically modeled pluck (nylon guitar / harpsichord / harp)
function playKarplusPluck(
  audioCtx: AudioContext,
  dest: AudioNode,
  style: PluckStyle,
  midi: number,
  t: number,
  dur: number,
  vol: number,
  pan = -0.32,
) {
  const src = audioCtx.createBufferSource();
  src.buffer = getKarplusBuffer(audioCtx, style, midi);

  const tone = audioCtx.createBiquadFilter();
  tone.type = "lowpass";
  tone.frequency.value = style === "harpsi" ? 4400 : style === "nylon" ? 2600 : 3200;

  const g = audioCtx.createGain();
  const stopDur = Math.min(src.buffer.duration, Math.max(0.22, dur * 1.45));
  g.gain.setValueAtTime(vol, t);
  g.gain.setValueAtTime(vol * 0.85, Math.max(t + 0.02, t + stopDur - 0.12));
  g.gain.exponentialRampToValueAtTime(0.0008, t + stopDur);

  src.connect(tone);
  tone.connect(g);
  panConnect(audioCtx, g, dest, pan);

  src.start(t);
  src.stop(t + stopDur + 0.03);
}

// Breath Baroque Flute / Recorder with airy attack transient & expressive vibrato
function playFlute(
  audioCtx: AudioContext,
  dest: AudioNode,
  midi: number,
  t: number,
  dur: number,
  vol: number,
  pan = -0.06,
) {
  const freq = midiToHz(midi);
  const osc = audioCtx.createOscillator();
  const over = audioCtx.createOscillator();
  osc.type = "sine";
  over.type = "triangle";
  osc.frequency.setValueAtTime(freq, t);
  over.frequency.setValueAtTime(freq * 2, t);

  // Subtle delayed woodwind vibrato
  const vib = audioCtx.createOscillator();
  vib.frequency.value = 5.3;
  const vibDepth = audioCtx.createGain();
  vibDepth.gain.setValueAtTime(0, t);
  vibDepth.gain.linearRampToValueAtTime(freq * 0.0065, t + Math.min(0.2, dur * 0.42));
  vib.connect(vibDepth);
  vibDepth.connect(osc.frequency);

  const overGain = audioCtx.createGain();
  overGain.gain.value = 0.13;

  const filter = audioCtx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 2800;

  const g = audioCtx.createGain();
  const attack = Math.min(0.06, dur * 0.22);
  const release = Math.min(0.13, dur * 0.3);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + attack);
  g.gain.setValueAtTime(vol * 0.88, Math.max(t + attack, t + dur - release));
  g.gain.exponentialRampToValueAtTime(0.0008, t + dur);

  osc.connect(filter);
  over.connect(overGain);
  overGain.connect(filter);
  filter.connect(g);
  panConnect(audioCtx, g, dest, pan);

  // Soft chiff/breath transient at note onset
  const breath = audioCtx.createBufferSource();
  breath.buffer = getNoiseBuffer(audioCtx);
  const bFilt = audioCtx.createBiquadFilter();
  bFilt.type = "bandpass";
  bFilt.frequency.value = Math.min(3400, freq * 2.2);
  bFilt.Q.value = 2.4;
  const bGain = audioCtx.createGain();
  bGain.gain.setValueAtTime(0.0001, t);
  bGain.gain.linearRampToValueAtTime(vol * 0.14, t + 0.018);
  bGain.gain.exponentialRampToValueAtTime(0.0005, t + Math.min(0.09, dur * 0.45));
  breath.connect(bFilt);
  bFilt.connect(bGain);
  panConnect(audioCtx, bGain, dest, pan);

  const stopAt = t + dur + 0.04;
  osc.start(t);
  over.start(t);
  vib.start(t);
  breath.start(t);
  osc.stop(stopAt);
  over.stop(stopAt);
  vib.stop(stopAt);
  breath.stop(t + Math.min(0.12, dur + 0.02));
}

// Mediterranean Musette Accordion (Uncharted Waters II Lisbon/Seville harbor soul!)
function playAccordion(
  audioCtx: AudioContext,
  dest: AudioNode,
  midi: number,
  t: number,
  dur: number,
  vol: number,
  pan = -0.08,
) {
  const freq = midiToHz(midi);
  const reedA = audioCtx.createOscillator();
  const reedB = audioCtx.createOscillator();
  const reedSub = audioCtx.createOscillator();
  reedA.type = "sawtooth";
  reedB.type = "sawtooth";
  reedSub.type = "triangle";
  // Classic warm musette chorus detuning (+/- 3.8 cents)
  reedA.frequency.setValueAtTime(freq * 1.0022, t);
  reedB.frequency.setValueAtTime(freq * 0.9978, t);
  reedSub.frequency.setValueAtTime(freq * 0.5, t);

  const gB = audioCtx.createGain();
  gB.gain.value = 0.85;
  const gSub = audioCtx.createGain();
  gSub.gain.value = 0.32;

  // Warm reed-box formant filter
  const formant = audioCtx.createBiquadFilter();
  formant.type = "lowpass";
  formant.frequency.setValueAtTime(1150, t);
  formant.frequency.linearRampToValueAtTime(1950, t + Math.min(0.14, dur * 0.35));
  formant.frequency.exponentialRampToValueAtTime(1250, t + dur);
  formant.Q.value = 1.1;

  const g = audioCtx.createGain();
  const attack = Math.min(0.075, dur * 0.25);
  const release = Math.min(0.12, dur * 0.28);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + attack);
  g.gain.setValueAtTime(vol * 0.9, Math.max(t + attack, t + dur - release));
  g.gain.exponentialRampToValueAtTime(0.0008, t + dur);

  reedA.connect(formant);
  reedB.connect(gB);
  gB.connect(formant);
  reedSub.connect(gSub);
  gSub.connect(formant);
  formant.connect(g);
  panConnect(audioCtx, g, dest, pan);

  const stopAt = t + dur + 0.04;
  reedA.start(t);
  reedB.start(t);
  reedSub.start(t);
  reedA.stop(stopAt);
  reedB.stop(stopAt);
  reedSub.stop(stopAt);
}

// Baroque Oboe / Counter-Melody Reed (warm 1100 Hz nasal formant)
function playOboe(
  audioCtx: AudioContext,
  dest: AudioNode,
  midi: number,
  t: number,
  dur: number,
  vol: number,
  pan = 0.26,
) {
  const freq = midiToHz(midi);
  const osc = audioCtx.createOscillator();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(freq, t);

  const bp = audioCtx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = Math.max(900, Math.min(1850, freq * 1.9));
  bp.Q.value = 1.6;

  const lp = audioCtx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 2400;

  const g = audioCtx.createGain();
  const attack = Math.min(0.055, dur * 0.22);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + attack);
  g.gain.setValueAtTime(vol * 0.85, Math.max(t + attack, t + dur - 0.1));
  g.gain.exponentialRampToValueAtTime(0.0008, t + dur);

  osc.connect(bp);
  bp.connect(lp);
  lp.connect(g);
  panConnect(audioCtx, g, dest, pan);

  osc.start(t);
  osc.stop(t + dur + 0.04);
}

// Warm Bowed Cello / Violone bass foundation
function playCello(
  audioCtx: AudioContext,
  dest: AudioNode,
  midi: number,
  t: number,
  dur: number,
  vol: number,
  pan = 0.1,
) {
  const freq = midiToHz(midi);
  const osc = audioCtx.createOscillator();
  const bow = audioCtx.createOscillator();
  osc.type = "triangle";
  bow.type = "sawtooth";
  osc.frequency.setValueAtTime(freq, t);
  bow.frequency.setValueAtTime(freq, t);

  const bowGain = audioCtx.createGain();
  bowGain.gain.value = 0.18;

  const filter = audioCtx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 480;

  const g = audioCtx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.055);
  g.gain.setValueAtTime(vol * 0.82, Math.max(t + 0.055, t + dur - 0.13));
  g.gain.exponentialRampToValueAtTime(0.0008, t + dur);

  osc.connect(filter);
  bow.connect(bowGain);
  bowGain.connect(filter);
  filter.connect(g);
  panConnect(audioCtx, g, dest, pan);

  osc.start(t);
  bow.start(t);
  osc.stop(t + dur + 0.04);
  bow.stop(t + dur + 0.04);
}

// Baroque Pipe Organ & Minor Chamber Strings voice for Storm Strait
function playOrgan(
  audioCtx: AudioContext,
  dest: AudioNode,
  midi: number,
  t: number,
  dur: number,
  vol: number,
  pan = -0.05,
) {
  const freq = midiToHz(midi);
  const osc1 = audioCtx.createOscillator();
  const osc2 = audioCtx.createOscillator();
  const sub = audioCtx.createOscillator();
  osc1.type = "sawtooth";
  osc2.type = "triangle";
  sub.type = "sine";
  osc1.frequency.setValueAtTime(freq, t);
  osc2.frequency.setValueAtTime(freq * 2, t);
  sub.frequency.setValueAtTime(freq * 0.5, t);

  const g2 = audioCtx.createGain();
  g2.gain.value = 0.26;
  const gSub = audioCtx.createGain();
  gSub.gain.value = 0.34;

  const filter = audioCtx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1400, t);
  filter.frequency.linearRampToValueAtTime(2100, t + Math.min(0.14, dur * 0.35));
  filter.frequency.exponentialRampToValueAtTime(1200, t + dur);

  const g = audioCtx.createGain();
  const attack = Math.min(0.05, dur * 0.2);
  const release = Math.min(0.12, dur * 0.28);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + attack);
  g.gain.setValueAtTime(vol * 0.88, Math.max(t + attack, t + dur - release));
  g.gain.exponentialRampToValueAtTime(0.0008, t + dur);

  osc1.connect(filter);
  osc2.connect(g2);
  g2.connect(filter);
  sub.connect(gSub);
  gSub.connect(filter);
  filter.connect(g);
  panConnect(audioCtx, g, dest, pan);

  const stopAt = t + dur + 0.04;
  osc1.start(t);
  osc2.start(t);
  sub.start(t);
  osc1.stop(stopAt);
  osc2.stop(stopAt);
  sub.stop(stopAt);
}

// Noble String & French-Horn Ensemble voice for Endless Sea & Storm Strings
function playStrings(
  audioCtx: AudioContext,
  dest: AudioNode,
  midi: number,
  t: number,
  dur: number,
  vol: number,
  pan = -0.06,
) {
  const freq = midiToHz(midi);
  const osc1 = audioCtx.createOscillator();
  const osc2 = audioCtx.createOscillator();
  const horn = audioCtx.createOscillator();
  osc1.type = "sawtooth";
  osc2.type = "sawtooth";
  horn.type = "triangle";
  osc1.frequency.setValueAtTime(freq, t);
  osc2.frequency.setValueAtTime(freq * 1.0036, t);
  horn.frequency.setValueAtTime(freq * 0.5, t);

  const g2 = audioCtx.createGain();
  g2.gain.value = 0.7;
  const gHorn = audioCtx.createGain();
  gHorn.gain.value = 0.4;

  const filter = audioCtx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(880, t);
  filter.frequency.linearRampToValueAtTime(1880, t + Math.min(0.2, dur * 0.44));
  filter.frequency.exponentialRampToValueAtTime(1060, t + dur);

  const g = audioCtx.createGain();
  const attack = Math.min(0.11, dur * 0.34);
  const release = Math.min(0.16, dur * 0.32);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + attack);
  g.gain.setValueAtTime(vol * 0.88, Math.max(t + attack, t + dur - release));
  g.gain.exponentialRampToValueAtTime(0.0008, t + dur);

  osc1.connect(filter);
  osc2.connect(g2);
  g2.connect(filter);
  horn.connect(gHorn);
  gHorn.connect(filter);
  filter.connect(g);
  panConnect(audioCtx, g, dest, pan);

  const stopAt = t + dur + 0.05;
  osc1.start(t);
  osc2.start(t);
  horn.start(t);
  osc1.stop(stopAt);
  osc2.stop(stopAt);
  horn.stop(stopAt);
}

// Soft Orchestral String Pad for rich Part-2 ensemble warmth
function playWarmPad(
  audioCtx: AudioContext,
  dest: AudioNode,
  midis: readonly number[],
  t: number,
  dur: number,
  vol: number,
) {
  const perNote = vol / Math.max(1, midis.length);
  midis.forEach((m, idx) => {
    const osc = audioCtx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(midiToHz(m), t);

    const filt = audioCtx.createBiquadFilter();
    filt.type = "lowpass";
    filt.frequency.value = 920;

    const g = audioCtx.createGain();
    const fade = Math.min(0.28, dur * 0.3);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(perNote, t + fade);
    g.gain.setValueAtTime(perNote * 0.85, Math.max(t + fade, t + dur - fade));
    g.gain.exponentialRampToValueAtTime(0.0006, t + dur);

    osc.connect(filt);
    filt.connect(g);
    panConnect(audioCtx, g, dest, idx % 2 === 0 ? -0.24 : 0.24);

    osc.start(t);
    osc.stop(t + dur + 0.05);
  });
}

// Nautical Percussion (Bodhran frame drum, Mediterranean tambourine, orchestral timpani)
function playPerc(
  audioCtx: AudioContext,
  dest: AudioNode,
  kind: PercHit,
  t: number,
  vol: number,
  pitchMidi?: number,
) {
  if (kind === "bodhran") {
    const osc = audioCtx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(132, t);
    osc.frequency.exponentialRampToValueAtTime(68, t + 0.14);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0008, t + 0.22);
    osc.connect(g);
    panConnect(audioCtx, g, dest, 0.12);
    osc.start(t);
    osc.stop(t + 0.24);
    return;
  }
  if (kind === "tamb") {
    const src = audioCtx.createBufferSource();
    src.buffer = getNoiseBuffer(audioCtx);
    const hp = audioCtx.createBiquadFilter();
    hp.type = "bandpass";
    hp.frequency.value = 6200;
    hp.Q.value = 1.8;
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol * 0.52, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0006, t + 0.095);
    src.connect(hp);
    hp.connect(g);
    panConnect(audioCtx, g, dest, 0.34);
    src.start(t);
    src.stop(t + 0.11);
    return;
  }
  // Tuned Orchestral Timpani
  const f = midiToHz(pitchMidi ?? N.D2);
  const osc = audioCtx.createOscillator();
  const over = audioCtx.createOscillator();
  osc.type = "sine";
  over.type = "triangle";
  osc.frequency.setValueAtTime(f * 1.18, t);
  osc.frequency.exponentialRampToValueAtTime(f, t + 0.065);
  over.frequency.setValueAtTime(f * 1.5, t);
  const gOver = audioCtx.createGain();
  gOver.gain.value = 0.25;
  const g = audioCtx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol * 1.15, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0008, t + 0.48);
  osc.connect(g);
  over.connect(gOver);
  gOver.connect(g);
  panConnect(audioCtx, g, dest, -0.14);
  osc.start(t);
  over.start(t);
  osc.stop(t + 0.52);
  over.stop(t + 0.52);
}

// Brass / Ship Bell tone for fanfare & maritime signals
function playBrass(audioCtx: AudioContext, dest: AudioNode, midi: number, t: number, dur: number, vol: number) {
  const freq = midiToHz(midi);
  const osc = audioCtx.createOscillator();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(freq, t);

  const filter = audioCtx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(freq * 1.5, t);
  filter.frequency.linearRampToValueAtTime(Math.min(freq * 4.5, 3600), t + 0.06);
  filter.frequency.exponentialRampToValueAtTime(Math.max(freq * 1.8, 700), t + dur);

  const g = audioCtx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.03);
  g.gain.setValueAtTime(vol * 0.82, Math.max(t + 0.03, t + dur - 0.09));
  g.gain.exponentialRampToValueAtTime(0.0008, t + dur);

  osc.connect(filter);
  filter.connect(g);
  g.connect(dest);

  osc.start(t);
  osc.stop(t + dur + 0.04);
}

function playBell(audioCtx: AudioContext, dest: AudioNode, freq: number, t: number, vol: number) {
  const ratios = [1, 2.756, 5.404];
  const amps = [1, 0.42, 0.18];
  const durs = [0.65, 0.36, 0.18];
  ratios.forEach((r, idx) => {
    const osc = audioCtx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq * r, t);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol * amps[idx], t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0006, t + durs[idx]);
    osc.connect(g);
    g.connect(dest);
    osc.start(t);
    osc.stop(t + durs[idx] + 0.03);
  });
}

function playLeadVoice(
  audioCtx: AudioContext,
  dest: AudioNode,
  voice: LeadVoice,
  midi: number,
  t: number,
  dur: number,
  vol: number,
  pan = -0.06,
) {
  if (voice === "accordion") playAccordion(audioCtx, dest, midi, t, dur, vol, pan);
  else if (voice === "organ") playOrgan(audioCtx, dest, midi, t, dur, vol, pan);
  else if (voice === "strings") playStrings(audioCtx, dest, midi, t, dur, vol, pan);
  else playFlute(audioCtx, dest, midi, t, dur, vol, pan);
}

function currentBgmGain(): number {
  return hiddenPaused ? 0 : bgmGainFor(prefs.bgmLevel);
}

function currentSfGain(): number {
  if (hiddenPaused || prefs.bgmLevel === "mute") return 0;
  return prefs.bgmLevel === "low" ? 0.17 : 0.42;
}

function canFetchSoundFont(): boolean {
  return typeof window !== "undefined" && typeof fetch === "function" && window.location?.protocol !== "file:";
}

function loadSoundFontBuffer(audioCtx: AudioContext, scene: AudioScene): Promise<AudioBuffer | null> {
  const cached = sfBuffers.get(scene);
  if (cached) return Promise.resolve(cached);
  const existing = sfLoading.get(scene);
  if (existing) return existing;
  if (!canFetchSoundFont()) return Promise.resolve(null);

  const p = fetch(TRACK_AUDIO_URLS[scene])
    .then((res) => (res.ok ? res.arrayBuffer() : Promise.reject(new Error("HTTP " + res.status))))
    .then((arr) => audioCtx.decodeAudioData(arr))
    .then((decoded) => {
      sfBuffers.set(scene, decoded);
      sfLoading.delete(scene);
      return decoded;
    })
    .catch(() => {
      sfLoading.delete(scene);
      return null;
    });
  sfLoading.set(scene, p);
  return p;
}

function stopSoundFontPlayback(fadeSec = 0.25) {
  const prevSrc = activeSfSource;
  const prevGain = activeSfGain;
  activeSfSource = null;
  activeSfGain = null;
  activeSfScene = null;
  if (prevSrc && prevGain && ctx) {
    const now = ctx.currentTime;
    try {
      prevGain.gain.cancelScheduledValues(now);
      prevGain.gain.setValueAtTime(prevGain.gain.value, now);
      prevGain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
      prevSrc.stop(now + fadeSec + 0.04);
    } catch {
      // Source may already be stopped.
    }
  }
}

function startSoundFontBuffer(audioCtx: AudioContext, scene: AudioScene, buf: AudioBuffer) {
  if (!sfBus || prefs.bgmLevel === "mute" || hiddenPaused || currentScene !== scene) return;
  if (activeSfSource && activeSfScene === scene) return;

  // Crossfade out any previous orchestral track & silence synth fallback
  stopSoundFontPlayback(0.32);
  stopScheduler();
  if (bgmBus) {
    bgmBus.gain.cancelScheduledValues(audioCtx.currentTime);
    bgmBus.gain.setTargetAtTime(0, audioCtx.currentTime, 0.08);
  }
  if (surfGain) {
    surfGain.gain.cancelScheduledValues(audioCtx.currentTime);
    surfGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.15);
  }

  const src = audioCtx.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  src.loopStart = 0;
  src.loopEnd = Math.min(buf.duration, TRACK_LOOP_SEC[scene]);

  const fade = audioCtx.createGain();
  const now = audioCtx.currentTime;
  fade.gain.setValueAtTime(0.0001, now);
  fade.gain.linearRampToValueAtTime(1, now + 0.35);

  src.connect(fade);
  fade.connect(sfBus);
  sfBus.gain.cancelScheduledValues(now);
  sfBus.gain.setTargetAtTime(currentSfGain(), now, 0.12);

  src.start(now);
  activeSfSource = src;
  activeSfGain = fade;
  activeSfScene = scene;
  activeEngine = "soundfont";

  // Reflect engine state on header BGM toggle if present
  if (typeof document !== "undefined") {
    const btn = document.querySelector('[data-action="toggleBgm"]');
    if (btn) btn.setAttribute("data-audio-engine", "soundfont");
  }
}

function stopHtmlAudio() {
  if (activeHtmlAudio) {
    try {
      activeHtmlAudio.pause();
      activeHtmlAudio.currentTime = 0;
    } catch {
      // Ignore media pause errors.
    }
    activeHtmlAudio = null;
    activeHtmlScene = null;
  }
}

function playHtmlAudioScene(scene: AudioScene): boolean {
  if (typeof Audio === "undefined" || prefs.bgmLevel === "mute" || hiddenPaused) return false;
  if (activeHtmlAudio && activeHtmlScene === scene) {
    activeHtmlAudio.volume = currentSfGain();
    if (activeHtmlAudio.paused) activeHtmlAudio.play().catch(() => {});
    return true;
  }
  stopHtmlAudio();
  stopScheduler();
  try {
    const el = new Audio(TRACK_AUDIO_URLS[scene]);
    el.loop = true;
    el.volume = currentSfGain();
    el.addEventListener(
      "error",
      () => {
        if (activeHtmlAudio === el) {
          stopHtmlAudio();
          activeEngine = "synth";
          if (ctx && prefs.bgmLevel !== "mute" && !hiddenPaused) {
            if (bgmBus) bgmBus.gain.setTargetAtTime(currentBgmGain(), ctx.currentTime, 0.12);
            updateSurfGain();
            startScheduler();
          }
        }
      },
      { once: true },
    );
    activeHtmlAudio = el;
    activeHtmlScene = scene;
    activeEngine = "soundfont";
    if (typeof document !== "undefined") {
      const btn = document.querySelector('[data-action="toggleBgm"]');
      if (btn) btn.setAttribute("data-audio-engine", "soundfont");
    }
    el.play().catch(() => {
      // Autoplay blocked until next user gesture; unlockAudio() will resume cleanly.
    });
    return true;
  } catch {
    return false;
  }
}

function playCurrentScene(audioCtx: AudioContext) {
  if (prefs.bgmLevel === "mute" || hiddenPaused) return;
  const scene = currentScene;
  const gen = ++sfGeneration;

  // On file:// protocol, fetch() is blocked by browser CORS, but native HTMLAudioElement
  // plays local relative MP3 files seamlessly with real TimGM6mb SoundFont orchestration!
  if (!canFetchSoundFont()) {
    if (playHtmlAudioScene(scene)) return;
    activeEngine = "synth";
    if (bgmBus) bgmBus.gain.setTargetAtTime(currentBgmGain(), audioCtx.currentTime, 0.12);
    updateSurfGain();
    startScheduler();
    return;
  }

  stopHtmlAudio();
  const cached = sfBuffers.get(scene);
  if (cached) {
    startSoundFontBuffer(audioCtx, scene, cached);
    return;
  }

  void loadSoundFontBuffer(audioCtx, scene).then((buf) => {
    if (gen !== sfGeneration || currentScene !== scene || prefs.bgmLevel === "mute" || hiddenPaused) return;
    if (buf) {
      startSoundFontBuffer(audioCtx, scene, buf);
    } else if (!playHtmlAudioScene(scene)) {
      activeEngine = "synth";
      if (bgmBus) bgmBus.gain.setTargetAtTime(currentBgmGain(), audioCtx.currentTime, 0.12);
      updateSurfGain();
      startScheduler();
    }
  });
}

function currentSurfTarget(): number {
  if (hiddenPaused || prefs.bgmLevel === "mute" || activeEngine === "soundfont") return 0;
  const scale = prefs.bgmLevel === "low" ? 0.45 : 1;
  return TRACKS[currentScene].surfLevel * scale;
}

function schedulerTick() {
  if (!ctx || !bgmBus || prefs.bgmLevel === "mute" || hiddenPaused || ctx.state !== "running") return;
  const track = TRACKS[currentScene];
  const lookAhead = 0.2;
  while (nextNoteTime < ctx.currentTime + lookAhead) {
    const step = track.steps[stepIndex % track.steps.length];
    // Tiny organic timing humanization (+/- 4ms) so phrasing breathes naturally
    const jitter = ((stepIndex * 17) % 9 - 4) * 0.0009;
    const t = Math.max(ctx.currentTime + 0.002, nextNoteTime + jitter);
    const s = track.stepSec;
    const d = step.dyn;

    if (step.pad) {
      playWarmPad(ctx, bgmBus, step.pad[0], t, s * step.pad[1] * 1.02, 0.13 * d);
    }
    if (step.harp !== undefined) {
      const baseHarp = track.pluckStyle === "nylon" ? 0.22 : track.pluckStyle === "harp" ? 0.2 : 0.17;
      playKarplusPluck(ctx, bgmBus, track.pluckStyle, step.harp, t, s * 1.5, baseHarp * d, -0.34);
    }
    if (step.bass) {
      playCello(ctx, bgmBus, step.bass[0], t, s * step.bass[1] * 0.96, (currentScene === "storm" ? 0.26 : 0.22) * d, 0.1);
    }
    if (step.perc) {
      const percVol = step.perc[0] === "timpani" ? 0.22 : step.perc[0] === "bodhran" ? 0.15 : 0.12;
      playPerc(ctx, bgmBus, step.perc[0], t, percVol * d, step.perc[1]);
    }
    if (step.counter) {
      const cDur = s * step.counter[1] * 0.95;
      if (track.counterVoice === "oboe") {
        playOboe(ctx, bgmBus, step.counter[0], t, cDur, 0.12 * d, 0.26);
      } else if (track.counterVoice === "strings") {
        playStrings(ctx, bgmBus, step.counter[0], t, cDur, 0.14 * d, 0.26);
      } else {
        playFlute(ctx, bgmBus, step.counter[0], t, cDur, 0.14 * d, 0.26);
      }
    }
    if (step.lead) {
      const leadVol =
        track.leadVoice === "accordion"
          ? 0.19
          : track.leadVoice === "organ"
            ? 0.2
            : track.leadVoice === "strings"
              ? 0.2
              : 0.24;
      if (step.grace !== undefined) {
        const gStart = Math.max(ctx.currentTime + 0.001, t - 0.052);
        playLeadVoice(ctx, bgmBus, track.leadVoice, step.grace, gStart, 0.06, leadVol * 0.65 * d, -0.06);
      }
      playLeadVoice(ctx, bgmBus, track.leadVoice, step.lead[0], t, s * step.lead[1] * 0.96, leadVol * d, -0.06);
    }

    nextNoteTime += s;
    stepIndex = (stepIndex + 1) % track.steps.length;
  }
}

function startScheduler() {
  if (!ctx) return;
  if (nextNoteTime < ctx.currentTime) {
    nextNoteTime = ctx.currentTime + 0.05;
  }
  if (!schedulerId) {
    schedulerId = setInterval(schedulerTick, 45);
  }
}

function stopScheduler() {
  if (schedulerId) {
    clearInterval(schedulerId);
    schedulerId = null;
  }
}

function updateSurfGain() {
  if (!ctx || !surfGain) return;
  surfGain.gain.cancelScheduledValues(ctx.currentTime);
  surfGain.gain.setTargetAtTime(currentSurfTarget(), ctx.currentTime, 0.35);
}

export function initAudio() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;

  const unlock = () => {
    unlockAudio();
  };
  window.addEventListener("pointerdown", unlock, { passive: true, once: true });
  window.addEventListener("keydown", unlock, { passive: true, once: true });

  if (typeof document !== "undefined") {
    document.addEventListener("visibilitychange", () => {
      hiddenPaused = document.visibilityState === "hidden";
      if (activeHtmlAudio) {
        if (hiddenPaused || prefs.bgmLevel === "mute") activeHtmlAudio.pause();
        else {
          activeHtmlAudio.volume = currentSfGain();
          activeHtmlAudio.play().catch(() => {});
        }
      }
      if (ctx) {
        if (sfBus) sfBus.gain.setTargetAtTime(currentSfGain(), ctx.currentTime, 0.12);
        if (bgmBus && activeEngine === "synth") {
          bgmBus.gain.setTargetAtTime(currentBgmGain(), ctx.currentTime, 0.12);
        }
        updateSurfGain();
        if (!hiddenPaused && prefs.bgmLevel !== "mute") {
          if (activeEngine === "soundfont" && !activeSfSource && !activeHtmlAudio) {
            playCurrentScene(ctx);
          } else {
            nextNoteTime = ctx.currentTime + 0.08;
          }
        }
      }
    });
  }
}

export function unlockAudio() {
  const audioCtx = ensureContext();
  if (prefs.bgmLevel !== "mute" && !hiddenPaused) {
    if (audioCtx) playCurrentScene(audioCtx);
    else if (!canFetchSoundFont()) playHtmlAudioScene(currentScene);
  }
}

export function setAudioScene(scene: AudioScene) {
  if (currentScene === scene) return;
  currentScene = scene;
  stepIndex = 0;
  if (prefs.bgmLevel !== "mute" && !hiddenPaused) {
    if (ctx) playCurrentScene(ctx);
    else if (activeHtmlAudio) playHtmlAudioScene(scene);
  }
}

export function getAudioEngine(): AudioEngineKind {
  return activeEngine;
}

export function getBgmLevel(): BgmLevel {
  return prefs.bgmLevel;
}

export function isBgmEnabled(): boolean {
  return prefs.bgmLevel !== "mute";
}

export function isSfxEnabled(): boolean {
  return prefs.sfx;
}

export function getAudioScene(): AudioScene {
  return currentScene;
}

export function setBgmLevel(level: BgmLevel): BgmLevel {
  prefs = { ...prefs, bgmLevel: level };
  savePrefs(prefs);
  const audioCtx = ensureContext();
  if (level !== "mute") {
    if (activeHtmlAudio && activeHtmlScene === currentScene) {
      activeHtmlAudio.volume = currentSfGain();
      if (activeHtmlAudio.paused) activeHtmlAudio.play().catch(() => {});
    } else if (audioCtx) {
      const now = audioCtx.currentTime;
      if (sfBus) {
        sfBus.gain.cancelScheduledValues(now);
        sfBus.gain.setTargetAtTime(currentSfGain(), now, 0.12);
      }
      if (activeEngine === "soundfont" && activeSfSource && activeSfScene === currentScene) {
        // Already playing the orchestral buffer; gain ramp above handles volume smoothly.
      } else {
        playCurrentScene(audioCtx);
      }
    }
  } else {
    sfGeneration++;
    stopHtmlAudio();
    stopSoundFontPlayback(0.15);
    stopScheduler();
    if (audioCtx) {
      const now = audioCtx.currentTime;
      if (sfBus) {
        sfBus.gain.cancelScheduledValues(now);
        sfBus.gain.setTargetAtTime(0, now, 0.08);
      }
      if (bgmBus) {
        bgmBus.gain.cancelScheduledValues(now);
        bgmBus.gain.setTargetAtTime(0, now, 0.08);
      }
    }
  }
  updateSurfGain();
  return prefs.bgmLevel;
}

export function cycleBgmLevel(): BgmLevel {
  const next: BgmLevel =
    prefs.bgmLevel === "normal" ? "low" : prefs.bgmLevel === "low" ? "mute" : "normal";
  return setBgmLevel(next);
}

export function toggleBgm(): boolean {
  return setBgmLevel(prefs.bgmLevel === "mute" ? "normal" : "mute") !== "mute";
}

export function toggleSfx(): boolean {
  prefs = { ...prefs, sfx: !prefs.sfx };
  savePrefs(prefs);
  const audioCtx = ensureContext();
  if (audioCtx && sfxBus) {
    sfxBus.gain.setTargetAtTime(prefs.sfx ? 0.34 : 0, audioCtx.currentTime, 0.05);
  }
  if (prefs.sfx) playSfx("click");
  return prefs.sfx;
}

export function playSfx(kind: SfxKind) {
  if (!prefs.sfx) return;
  const audioCtx = ensureContext();
  const bus = sfxBus;
  if (!audioCtx || !bus) return;
  const t = audioCtx.currentTime + 0.005;

  switch (kind) {
    case "click": {
      playKarplusPluck(audioCtx, bus, "nylon", N.A5, t, 0.14, 0.22, 0);
      break;
    }
    case "sail": {
      // Twin brass ship's bell ding-ding + wooden hull drum tap
      playBell(audioCtx, bus, midiToHz(N.G5), t, 0.28);
      playBell(audioCtx, bus, midiToHz(N.G5), t + 0.18, 0.25);
      playKarplusPluck(audioCtx, bus, "harpsi", N.D5, t + 0.08, 0.3, 0.18, 0);
      break;
    }
    case "arrive": {
      // Warm harbor arrival nylon guitar strum + harbor bell
      playBell(audioCtx, bus, midiToHz(N.D5), t, 0.22);
      [N.D4, N.Fs4, N.A4, N.D5].forEach((m, i) => {
        playKarplusPluck(audioCtx, bus, "nylon", m, t + i * 0.045, 0.55, 0.24, (i - 1.5) * 0.12);
      });
      break;
    }
    case "lesson": {
      // Crisp parchment / quill chime when ready for concept quiz
      playKarplusPluck(audioCtx, bus, "harp", N.A4, t, 0.24, 0.24, -0.1);
      playKarplusPluck(audioCtx, bus, "harp", N.D5, t + 0.08, 0.36, 0.26, 0.1);
      break;
    }
    case "correct": {
      // Sparkling Age-of-Discovery gold-coin / discovery arpeggio
      [N.G5, N.B5, N.D6, N.G6].forEach((m, i) => {
        playKarplusPluck(audioCtx, bus, "harpsi", m, t + i * 0.055, 0.38, 0.24, (i - 1.5) * 0.14);
      });
      break;
    }
    case "wrong": {
      // Soft informative descending cello cadence (never harsh)
      playCello(audioCtx, bus, N.E4, t, 0.18, 0.28, 0);
      playCello(audioCtx, bus, N.Eb4, t + 0.14, 0.28, 0.26, 0);
      break;
    }
    case "deploy": {
      // Stately port upgrade chord progression
      const chord1 = [N.D4, N.Fs4, N.A4];
      const chord2 = [N.G4, N.B4, N.D5];
      const chord3 = [N.D4, N.A4, N.D5, N.Fs5];
      chord1.forEach((m) => playKarplusPluck(audioCtx, bus, "harpsi", m, t, 0.3, 0.2, -0.15));
      chord2.forEach((m) => playKarplusPluck(audioCtx, bus, "harpsi", m, t + 0.14, 0.3, 0.22, 0.15));
      chord3.forEach((m) => playBrass(audioCtx, bus, m, t + 0.28, 0.42, 0.16));
      break;
    }
    case "fanfare": {
      // Classic Koei port-discovery / chapter-cleared triumphant fanfare
      const motif: readonly [number, number, number][] = [
        [N.D5, 0.0, 0.14],
        [N.G5, 0.12, 0.14],
        [N.B5, 0.24, 0.14],
        [N.D6, 0.36, 0.26],
        [N.B5, 0.56, 0.14],
        [N.D6, 0.68, 0.55],
      ];
      for (const [m, dt, dur] of motif) {
        playBrass(audioCtx, bus, m, t + dt, dur, 0.2);
        playKarplusPluck(audioCtx, bus, "harpsi", m, t + dt, dur * 1.2, 0.18, 0);
      }
      playPerc(audioCtx, bus, "timpani", t + 0.68, 0.28, N.G2);
      [N.G3, N.D4, N.G4, N.B4].forEach((m) => playCello(audioCtx, bus, m, t + 0.68, 0.65, 0.18, 0));
      break;
    }
  }
}
