// Procedural Web Audio soundtrack & nautical SFX inspired by Koei's
// Uncharted Waters II & IV (Baroque/Renaissance maritime chamber style).

export type AudioScene = "sea" | "harbor" | "storm" | "endless";
export type BgmLevel = "normal" | "low" | "mute";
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
  normal: 0.24,
  low: 0.1,
  mute: 0,
};

export function bgmGainFor(level: BgmLevel): number {
  return BGM_GAIN[level];
}

export function audioSceneFor(view: string, chapter: number): AudioScene {
  if (view === "map" || view === "port" || view === "lab") {
    if (chapter >= 8 && chapter <= 10) return "storm";
    if (chapter >= 11 && chapter <= 14) return "endless";
  }
  return view === "map" ? "sea" : "harbor";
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

// Note constants for crisp readable Baroque scores.
const N = {
  Eb2: 39, E2: 40, F2: 41, Fs2: 42, G2: 43, Ab2: 44, A2: 45, Bb2: 46, B2: 47,
  C3: 48, Cs3: 49, D3: 50, Eb3: 51, E3: 52, F3: 53, Fs3: 54, G3: 55, Gs3: 56, Ab3: 56, A3: 57, Bb3: 58, B3: 59,
  C4: 60, Cs4: 61, D4: 62, Eb4: 63, E4: 64, F4: 65, Fs4: 66, G4: 67, Gs4: 68, Ab4: 68, A4: 69, Bb4: 70, B4: 71,
  C5: 72, Cs5: 73, D5: 74, Eb5: 75, E5: 76, F5: 77, Fs5: 78, G5: 79, Gs5: 80, Ab5: 80, A5: 81, Bb5: 82, B5: 83,
  C6: 84, D6: 86, Eb6: 87, E6: 88, Fs6: 90, G6: 91,
} as const;

interface TrackStep {
  lead?: readonly [number, number]; // [midi, durationSteps]
  harp?: number; // harpsichord / lute pluck midi
  bass?: readonly [number, number]; // [midi, durationSteps]
}

interface TrackDef {
  id: AudioScene;
  stepSec: number;
  steps: readonly TrackStep[];
  surf: boolean;
  surfLevel: number;
  leadVoice: "flute" | "organ" | "strings";
}

// Helper: expand bar definitions into flat step arrays.
function buildTrack(
  id: AudioScene,
  stepSec: number,
  surf: boolean,
  bars: readonly {
    arp: readonly number[];
    bass: readonly (readonly [number, number] | null)[];
    lead: readonly (readonly [number, number] | null)[];
  }[],
  leadVoice: "flute" | "organ" | "strings" = "flute",
  surfLevel = surf ? 0.035 : 0,
): TrackDef {
  const steps: TrackStep[] = [];
  for (const bar of bars) {
    const len = bar.arp.length;
    for (let i = 0; i < len; i++) {
      const s: TrackStep = { harp: bar.arp[i] };
      if (bar.bass[i]) s.bass = bar.bass[i]!;
      if (bar.lead[i]) s.lead = bar.lead[i]!;
      steps.push(s);
    }
  }
  return { id, stepSec, steps, surf, surfLevel, leadVoice };
}

// Track 1: "Trade Winds of Lisbon" — 6/8 Open-Sea Sailing Waltz in G Major
// Evokes Uncharted Waters II / IV open-ocean exploration themes.
const SEA_TRACK = buildTrack("sea", 0.255, true, [
  // Bar 1: G
  {
    arp: [N.G3, N.D4, N.B3, N.G4, N.B3, N.D4],
    bass: [[N.G2, 3], null, null, [N.D3, 3], null, null],
    lead: [[N.D5, 2], null, [N.B4, 1], [N.D5, 2], null, [N.G5, 1]],
  },
  // Bar 2: D/F#
  {
    arp: [N.Fs3, N.D4, N.A3, N.Fs4, N.A3, N.D4],
    bass: [[N.Fs2, 3], null, null, [N.D3, 3], null, null],
    lead: [[N.Fs5, 2], null, [N.E5, 1], [N.D5, 2], null, [N.A4, 1]],
  },
  // Bar 3: Em
  {
    arp: [N.E3, N.B3, N.G3, N.E4, N.G3, N.B3],
    bass: [[N.E2, 3], null, null, [N.B2, 3], null, null],
    lead: [[N.B4, 2], null, [N.E5, 1], [N.D5, 1], [N.B4, 1], [N.G4, 1]],
  },
  // Bar 4: Bm
  {
    arp: [N.B2, N.Fs3, N.D4, N.Fs4, N.D4, N.Fs3],
    bass: [[N.B2, 3], null, null, [N.Fs3, 3], null, null],
    lead: [[N.Fs4, 3], null, null, [N.B4, 2], null, [N.D5, 1]],
  },
  // Bar 5: C
  {
    arp: [N.C3, N.G3, N.E4, N.G4, N.E4, N.G3],
    bass: [[N.C3, 3], null, null, [N.G2, 3], null, null],
    lead: [[N.E5, 2], null, [N.G5, 1], [N.Fs5, 1], [N.E5, 1], [N.C5, 1]],
  },
  // Bar 6: G/B
  {
    arp: [N.B2, N.G3, N.D4, N.G4, N.D4, N.G3],
    bass: [[N.B2, 3], null, null, [N.G2, 3], null, null],
    lead: [[N.D5, 2], null, [N.B4, 1], [N.G4, 2], null, [N.B4, 1]],
  },
  // Bar 7: Am
  {
    arp: [N.A2, N.E3, N.C4, N.E4, N.C4, N.E3],
    bass: [[N.A2, 3], null, null, [N.E3, 3], null, null],
    lead: [[N.C5, 2], null, [N.B4, 1], [N.A4, 2], null, [N.C5, 1]],
  },
  // Bar 8: D7 (half cadence)
  {
    arp: [N.D3, N.A3, N.Fs4, N.C4, N.A3, N.Fs3],
    bass: [[N.D3, 3], null, null, [N.A2, 3], null, null],
    lead: [[N.D5, 3], null, null, [N.A4, 2], null, [N.D5, 1]],
  },
  // Bar 9: Em (soaring B section)
  {
    arp: [N.E3, N.B3, N.G4, N.E4, N.B3, N.G3],
    bass: [[N.E2, 3], null, null, [N.B2, 3], null, null],
    lead: [[N.G5, 2], null, [N.Fs5, 1], [N.E5, 2], null, [N.B4, 1]],
  },
  // Bar 10: C
  {
    arp: [N.C3, N.G3, N.E4, N.C4, N.G3, N.E3],
    bass: [[N.C3, 3], null, null, [N.G2, 3], null, null],
    lead: [[N.E5, 2], null, [N.D5, 1], [N.C5, 2], null, [N.E5, 1]],
  },
  // Bar 11: D
  {
    arp: [N.D3, N.A3, N.Fs4, N.D4, N.A3, N.Fs3],
    bass: [[N.D3, 3], null, null, [N.A2, 3], null, null],
    lead: [[N.Fs5, 2], null, [N.G5, 1], [N.A5, 2], null, [N.Fs5, 1]],
  },
  // Bar 12: G
  {
    arp: [N.G3, N.D4, N.B3, N.G4, N.D4, N.B3],
    bass: [[N.G2, 3], null, null, [N.D3, 3], null, null],
    lead: [[N.G5, 3], null, null, [N.D5, 2], null, [N.B4, 1]],
  },
  // Bar 13: C
  {
    arp: [N.C3, N.G3, N.E4, N.G4, N.E4, N.G3],
    bass: [[N.C3, 3], null, null, [N.G2, 3], null, null],
    lead: [[N.E5, 2], null, [N.G5, 1], [N.E5, 2], null, [N.C5, 1]],
  },
  // Bar 14: Am
  {
    arp: [N.A2, N.E3, N.C4, N.E4, N.C4, N.E3],
    bass: [[N.A2, 3], null, null, [N.E3, 3], null, null],
    lead: [[N.A4, 2], null, [N.C5, 1], [N.E5, 2], null, [N.C5, 1]],
  },
  // Bar 15: D
  {
    arp: [N.D3, N.A3, N.Fs4, N.A4, N.Fs4, N.A3],
    bass: [[N.D3, 3], null, null, [N.A2, 3], null, null],
    lead: [[N.D5, 2], null, [N.Fs5, 1], [N.A5, 2], null, [N.G5, 1]],
  },
  // Bar 16: D7 -> resolves cleanly back to G
  {
    arp: [N.D3, N.Fs3, N.C4, N.A3, N.Fs3, N.D3],
    bass: [[N.D3, 3], null, null, [N.A2, 3], null, null],
    lead: [[N.Fs5, 3], null, null, [N.D5, 2], null, [N.A4, 1]],
  },
]);

// Track 2: "Sunlit Guild Quay" — 4/4 Renaissance Mediterranean Port & Study Theme in D Major
// Warm, calm, contemplative lute/guitar & flute counterpoint for reading and labs.
const HARBOR_TRACK = buildTrack("harbor", 0.31, false, [
  // Bar 1: D
  {
    arp: [N.D3, N.A3, N.D4, N.Fs4, N.A3, N.D4, N.Fs4, N.A3],
    bass: [[N.D3, 4], null, null, null, [N.A2, 4], null, null, null],
    lead: [[N.Fs5, 3], null, null, [N.E5, 1], [N.D5, 2], null, [N.A4, 2], null],
  },
  // Bar 2: A/C#
  {
    arp: [N.Cs3, N.A3, N.Cs4, N.E4, N.A3, N.Cs4, N.E4, N.A3],
    bass: [[N.Cs3, 4], null, null, null, [N.A2, 4], null, null, null],
    lead: [[N.E5, 3], null, null, [N.D5, 1], [N.Cs5, 2], null, [N.A4, 2], null],
  },
  // Bar 3: Bm
  {
    arp: [N.B2, N.Fs3, N.B3, N.D4, N.Fs3, N.B3, N.D4, N.Fs3],
    bass: [[N.B2, 4], null, null, null, [N.Fs2, 4], null, null, null],
    lead: [[N.D5, 3], null, null, [N.Cs5, 1], [N.B4, 2], null, [N.Fs4, 2], null],
  },
  // Bar 4: F#m
  {
    arp: [N.Fs2, N.Cs3, N.Fs3, N.A3, N.Cs3, N.Fs3, N.A3, N.Cs3],
    bass: [[N.Fs2, 4], null, null, null, [N.Cs3, 4], null, null, null],
    lead: [[N.A4, 4], null, null, null, [N.Cs5, 2], null, [N.A4, 2], null],
  },
  // Bar 5: G
  {
    arp: [N.G2, N.D3, N.G3, N.B3, N.D3, N.G3, N.B3, N.D3],
    bass: [[N.G2, 4], null, null, null, [N.D3, 4], null, null, null],
    lead: [[N.B4, 2], null, [N.D5, 2], null, [N.G5, 3], null, null, [N.Fs5, 1]],
  },
  // Bar 6: D/F#
  {
    arp: [N.Fs2, N.D3, N.A3, N.D4, N.A3, N.D4, N.Fs4, N.A3],
    bass: [[N.Fs2, 4], null, null, null, [N.D3, 4], null, null, null],
    lead: [[N.Fs5, 2], null, [N.D5, 2], null, [N.A4, 4], null, null, null],
  },
  // Bar 7: Em
  {
    arp: [N.E2, N.B2, N.E3, N.G3, N.B2, N.E3, N.G3, N.B2],
    bass: [[N.E2, 4], null, null, null, [N.B2, 4], null, null, null],
    lead: [[N.G4, 2], null, [N.B4, 2], null, [N.E5, 2], null, [N.D5, 2], null],
  },
  // Bar 8: A7
  {
    arp: [N.A2, N.E3, N.G3, N.Cs4, N.E3, N.G3, N.Cs4, N.E3],
    bass: [[N.A2, 4], null, null, null, [N.E3, 4], null, null, null],
    lead: [[N.Cs5, 4], null, null, null, [N.A4, 2], null, [N.Cs5, 2], null],
  },
  // Bar 9: G (warm lyrical lift)
  {
    arp: [N.G2, N.D3, N.G3, N.B3, N.D4, N.B3, N.G3, N.D3],
    bass: [[N.G2, 4], null, null, null, [N.D3, 4], null, null, null],
    lead: [[N.D5, 2], null, [N.G5, 2], null, [N.Fs5, 2], null, [N.E5, 2], null],
  },
  // Bar 10: A
  {
    arp: [N.A2, N.E3, N.A3, N.Cs4, N.E4, N.Cs4, N.A3, N.E3],
    bass: [[N.A2, 4], null, null, null, [N.E3, 4], null, null, null],
    lead: [[N.E5, 3], null, null, [N.D5, 1], [N.Cs5, 2], null, [N.E5, 2], null],
  },
  // Bar 11: F#m
  {
    arp: [N.Fs2, N.Cs3, N.Fs3, N.A3, N.Cs4, N.A3, N.Fs3, N.Cs3],
    bass: [[N.Fs2, 4], null, null, null, [N.Cs3, 4], null, null, null],
    lead: [[N.Fs5, 2], null, [N.E5, 2], null, [N.Cs5, 2], null, [N.A4, 2], null],
  },
  // Bar 12: Bm
  {
    arp: [N.B2, N.Fs3, N.B3, N.D4, N.Fs4, N.D4, N.B3, N.Fs3],
    bass: [[N.B2, 4], null, null, null, [N.Fs2, 4], null, null, null],
    lead: [[N.D5, 4], null, null, null, [N.B4, 2], null, [N.D5, 2], null],
  },
  // Bar 13: Em
  {
    arp: [N.E2, N.B2, N.E3, N.G3, N.B3, N.G3, N.E3, N.B2],
    bass: [[N.E2, 4], null, null, null, [N.B2, 4], null, null, null],
    lead: [[N.E5, 2], null, [N.G5, 2], null, [N.Fs5, 2], null, [N.E5, 2], null],
  },
  // Bar 14: A7
  {
    arp: [N.A2, N.E3, N.G3, N.Cs4, N.E4, N.Cs4, N.G3, N.E3],
    bass: [[N.A2, 4], null, null, null, [N.E3, 4], null, null, null],
    lead: [[N.Cs5, 2], null, [N.E5, 2], null, [N.G5, 2], null, [N.E5, 2], null],
  },
  // Bar 15: D -> Bm
  {
    arp: [N.D3, N.A3, N.D4, N.Fs4, N.B2, N.Fs3, N.B3, N.D4],
    bass: [[N.D3, 4], null, null, null, [N.B2, 4], null, null, null],
    lead: [[N.Fs5, 2], null, [N.D5, 2], null, [N.B4, 2], null, [N.D5, 2], null],
  },
  // Bar 16: Em -> A7 -> loops smoothly to D
  {
    arp: [N.E3, N.G3, N.B3, N.E4, N.A2, N.E3, N.G3, N.Cs4],
    bass: [[N.E2, 4], null, null, null, [N.A2, 4], null, null, null],
    lead: [[N.E5, 2], null, [N.D5, 2], null, [N.Cs5, 2], null, [N.E5, 2], null],
  },
]);

// Track 3: "Strait of Tempests" — 4/4 Dramatic D-Minor Baroque Organ & Strings Theme
// Plays in Storm Strait (Chapters 8-10: Transactions, Distributed Faults & Consensus).
const STORM_TRACK = buildTrack(
  "storm",
  0.242,
  true,
  [
    // Bar 1: Dm
    {
      arp: [N.D3, N.A3, N.F4, N.A3, N.D4, N.A3, N.F4, N.A3],
      bass: [[N.D3, 2], null, [N.D3, 2], null, [N.A2, 2], null, [N.D3, 2], null],
      lead: [[N.D5, 2], null, [N.F5, 1], [N.E5, 1], [N.D5, 2], null, [N.A4, 2], null],
    },
    // Bar 2: Bb
    {
      arp: [N.Bb2, N.F3, N.D4, N.F3, N.Bb3, N.F3, N.D4, N.F3],
      bass: [[N.Bb2, 4], null, null, null, [N.F2, 4], null, null, null],
      lead: [[N.Bb4, 2], null, [N.D5, 2], null, [N.F5, 2], null, [N.D5, 2], null],
    },
    // Bar 3: Gm
    {
      arp: [N.G2, N.D3, N.Bb3, N.D3, N.G3, N.D3, N.Bb3, N.D3],
      bass: [[N.G2, 4], null, null, null, [N.D3, 4], null, null, null],
      lead: [[N.G5, 2], null, [N.F5, 1], [N.E5, 1], [N.D5, 2], null, [N.Bb4, 2], null],
    },
    // Bar 4: A7 (Baroque harmonic minor tension)
    {
      arp: [N.A2, N.E3, N.Cs4, N.G3, N.E3, N.Cs4, N.E4, N.Cs4],
      bass: [[N.A2, 4], null, null, null, [N.E2, 4], null, null, null],
      lead: [[N.Cs5, 3], null, null, [N.E5, 1], [N.A4, 4], null, null, null],
    },
    // Bar 5: Dm
    {
      arp: [N.D3, N.A3, N.F4, N.A3, N.D4, N.F4, N.A4, N.F4],
      bass: [[N.D3, 2], null, [N.D3, 2], null, [N.A2, 2], null, [N.D3, 2], null],
      lead: [[N.D5, 2], null, [N.F5, 2], null, [N.A5, 3], null, null, [N.G5, 1]],
    },
    // Bar 6: C
    {
      arp: [N.C3, N.G3, N.E4, N.G3, N.C4, N.G3, N.E4, N.G3],
      bass: [[N.C3, 4], null, null, null, [N.G2, 4], null, null, null],
      lead: [[N.G5, 2], null, [N.E5, 2], null, [N.C5, 2], null, [N.E5, 2], null],
    },
    // Bar 7: Bb
    {
      arp: [N.Bb2, N.F3, N.D4, N.F3, N.Bb3, N.F3, N.D4, N.F3],
      bass: [[N.Bb2, 4], null, null, null, [N.F2, 4], null, null, null],
      lead: [[N.F5, 2], null, [N.D5, 2], null, [N.Bb4, 2], null, [N.D5, 2], null],
    },
    // Bar 8: A7
    {
      arp: [N.A2, N.E3, N.Cs4, N.A3, N.G3, N.E3, N.Cs4, N.E3],
      bass: [[N.A2, 4], null, null, null, [N.E2, 4], null, null, null],
      lead: [[N.E5, 4], null, null, null, [N.Cs5, 2], null, [N.A4, 2], null],
    },
    // Bar 9: Gm (soaring storm bridge)
    {
      arp: [N.G2, N.D3, N.Bb3, N.G3, N.D4, N.Bb3, N.G3, N.D3],
      bass: [[N.G2, 2], null, [N.G2, 2], null, [N.D3, 4], null, null, null],
      lead: [[N.Bb5, 2], null, [N.A5, 1], [N.G5, 1], [N.F5, 2], null, [N.D5, 2], null],
    },
    // Bar 10: C
    {
      arp: [N.C3, N.G3, N.E4, N.C4, N.G3, N.E4, N.C4, N.G3],
      bass: [[N.C3, 4], null, null, null, [N.G2, 4], null, null, null],
      lead: [[N.G5, 2], null, [N.F5, 1], [N.E5, 1], [N.C5, 2], null, [N.G5, 2], null],
    },
    // Bar 11: F
    {
      arp: [N.F2, N.C3, N.A3, N.F3, N.C4, N.A3, N.F3, N.C3],
      bass: [[N.F2, 4], null, null, null, [N.C3, 4], null, null, null],
      lead: [[N.A5, 2], null, [N.G5, 1], [N.F5, 1], [N.C5, 2], null, [N.F5, 2], null],
    },
    // Bar 12: Dm
    {
      arp: [N.D3, N.A3, N.F4, N.D4, N.A3, N.F3, N.A3, N.D4],
      bass: [[N.D3, 4], null, null, null, [N.A2, 4], null, null, null],
      lead: [[N.F5, 2], null, [N.E5, 1], [N.D5, 1], [N.A4, 4], null, null, null],
    },
    // Bar 13: Gm
    {
      arp: [N.G2, N.D3, N.Bb3, N.D4, N.G3, N.D4, N.Bb3, N.D3],
      bass: [[N.G2, 2], null, [N.G2, 2], null, [N.D3, 4], null, null, null],
      lead: [[N.G5, 2], null, [N.Bb5, 2], null, [N.A5, 2], null, [N.G5, 2], null],
    },
    // Bar 14: Gm6 / E half-dim tension
    {
      arp: [N.E2, N.Bb2, N.G3, N.D4, N.E3, N.Bb3, N.G3, N.E3],
      bass: [[N.E2, 4], null, null, null, [N.Bb2, 4], null, null, null],
      lead: [[N.F5, 2], null, [N.E5, 2], null, [N.D5, 2], null, [N.Bb4, 2], null],
    },
    // Bar 15: A
    {
      arp: [N.A2, N.E3, N.Cs4, N.E4, N.A3, N.E4, N.Cs4, N.E3],
      bass: [[N.A2, 2], null, [N.A2, 2], null, [N.E3, 4], null, null, null],
      lead: [[N.E5, 2], null, [N.A5, 2], null, [N.G5, 2], null, [N.F5, 2], null],
    },
    // Bar 16: A7 -> dramatic return to Dm
    {
      arp: [N.A2, N.E3, N.G3, N.Cs4, N.E4, N.Cs4, N.G3, N.E3],
      bass: [[N.A2, 4], null, null, null, [N.E2, 4], null, null, null],
      lead: [[N.E5, 3], null, null, [N.Cs5, 1], [N.A4, 2], null, [N.Cs5, 2], null],
    },
  ],
  "organ",
  0.055,
);

// Track 4: "Horizon of the Endless Sea" — 3/4 Majestic E-Flat Major Finale Anthem
// Plays in Endless Sea (Chapters 11-14: Batch, Stream, System Philosophy & Ethics).
const ENDLESS_TRACK = buildTrack(
  "endless",
  0.275,
  true,
  [
    // Bar 1: Eb
    {
      arp: [N.Eb3, N.Bb3, N.G4, N.Eb4, N.Bb3, N.G4],
      bass: [[N.Eb2, 3], null, null, [N.Bb2, 3], null, null],
      lead: [[N.Bb4, 2], null, [N.Eb5, 1], [N.G5, 2], null, [N.F5, 1]],
    },
    // Bar 2: Bb/D
    {
      arp: [N.D3, N.Bb3, N.F4, N.D4, N.Bb3, N.F4],
      bass: [[N.D3, 3], null, null, [N.Bb2, 3], null, null],
      lead: [[N.F5, 3], null, null, [N.D5, 2], null, [N.Bb4, 1]],
    },
    // Bar 3: Cm
    {
      arp: [N.C3, N.G3, N.Eb4, N.C4, N.G3, N.Eb4],
      bass: [[N.C3, 3], null, null, [N.G2, 3], null, null],
      lead: [[N.C5, 2], null, [N.Eb5, 1], [N.G5, 2], null, [N.F5, 1]],
    },
    // Bar 4: Gm
    {
      arp: [N.G2, N.D3, N.Bb3, N.G3, N.D3, N.Bb3],
      bass: [[N.G2, 3], null, null, [N.D3, 3], null, null],
      lead: [[N.D5, 3], null, null, [N.Bb4, 2], null, [N.G4, 1]],
    },
    // Bar 5: Ab
    {
      arp: [N.Ab2, N.Eb3, N.C4, N.Ab3, N.Eb3, N.C4],
      bass: [[N.Ab2, 3], null, null, [N.Eb3, 3], null, null],
      lead: [[N.Ab4, 2], null, [N.C5, 1], [N.Eb5, 2], null, [N.F5, 1]],
    },
    // Bar 6: Eb/G
    {
      arp: [N.G2, N.Eb3, N.Bb3, N.G3, N.Eb3, N.Bb3],
      bass: [[N.G2, 3], null, null, [N.Eb3, 3], null, null],
      lead: [[N.G5, 3], null, null, [N.Eb5, 2], null, [N.Bb4, 1]],
    },
    // Bar 7: Fm7
    {
      arp: [N.F2, N.C3, N.Ab3, N.Eb4, N.C4, N.Ab3],
      bass: [[N.F2, 3], null, null, [N.C3, 3], null, null],
      lead: [[N.C5, 2], null, [N.D5, 1], [N.Eb5, 2], null, [N.C5, 1]],
    },
    // Bar 8: Bb7 (noble half cadence)
    {
      arp: [N.Bb2, N.F3, N.D4, N.Ab3, N.F3, N.D4],
      bass: [[N.Bb2, 3], null, null, [N.F2, 3], null, null],
      lead: [[N.D5, 3], null, null, [N.F5, 2], null, [N.Bb4, 1]],
    },
    // Bar 9: Cm (grand discovery climax)
    {
      arp: [N.C3, N.G3, N.Eb4, N.G4, N.Eb4, N.G3],
      bass: [[N.C3, 3], null, null, [N.G2, 3], null, null],
      lead: [[N.G5, 2], null, [N.Ab5, 1], [N.Bb5, 2], null, [N.G5, 1]],
    },
    // Bar 10: Ab
    {
      arp: [N.Ab2, N.Eb3, N.C4, N.Eb4, N.C4, N.Eb3],
      bass: [[N.Ab2, 3], null, null, [N.Eb3, 3], null, null],
      lead: [[N.Ab5, 2], null, [N.G5, 1], [N.F5, 2], null, [N.Eb5, 1]],
    },
    // Bar 11: Bb
    {
      arp: [N.Bb2, N.F3, N.D4, N.F4, N.D4, N.F3],
      bass: [[N.Bb2, 3], null, null, [N.F2, 3], null, null],
      lead: [[N.F5, 2], null, [N.G5, 1], [N.Ab5, 2], null, [N.F5, 1]],
    },
    // Bar 12: Eb
    {
      arp: [N.Eb3, N.Bb3, N.G4, N.Eb4, N.Bb3, N.G4],
      bass: [[N.Eb2, 3], null, null, [N.Bb2, 3], null, null],
      lead: [[N.G5, 3], null, null, [N.Eb5, 2], null, [N.Bb4, 1]],
    },
    // Bar 13: Ab (noble reflective cadence)
    {
      arp: [N.Ab2, N.Eb3, N.C4, N.Ab4, N.Eb4, N.C4],
      bass: [[N.Ab2, 3], null, null, [N.Eb3, 3], null, null],
      lead: [[N.C5, 2], null, [N.Eb5, 1], [N.Ab5, 2], null, [N.G5, 1]],
    },
    // Bar 14: Eb/G
    {
      arp: [N.G2, N.Eb3, N.Bb3, N.G4, N.Eb4, N.Bb3],
      bass: [[N.G2, 3], null, null, [N.Eb3, 3], null, null],
      lead: [[N.G5, 2], null, [N.F5, 1], [N.Eb5, 2], null, [N.C5, 1]],
    },
    // Bar 15: Fm7
    {
      arp: [N.F2, N.C3, N.Ab3, N.Eb4, N.C4, N.Ab3],
      bass: [[N.F2, 3], null, null, [N.C3, 3], null, null],
      lead: [[N.F5, 2], null, [N.Eb5, 1], [N.D5, 2], null, [N.C5, 1]],
    },
    // Bar 16: Bb7 -> majestic return to Eb
    {
      arp: [N.Bb2, N.F3, N.D4, N.Ab3, N.F3, N.Bb2],
      bass: [[N.Bb2, 3], null, null, [N.F2, 3], null, null],
      lead: [[N.D5, 3], null, null, [N.F5, 2], null, [N.Bb4, 1]],
    },
  ],
  "strings",
  0.032,
);

export const TRACKS: Record<AudioScene, TrackDef> = {
  sea: SEA_TRACK,
  harbor: HARBOR_TRACK,
  storm: STORM_TRACK,
  endless: ENDLESS_TRACK,
};

let prefs: AudioPrefs = loadPrefs();
let currentScene: AudioScene = "sea";
let ctx: AudioContext | null = null;
let bgmBus: GainNode | null = null;
let sfxBus: GainNode | null = null;
let reverbSend: GainNode | null = null;
let surfGain: GainNode | null = null;
let schedulerId: ReturnType<typeof setInterval> | null = null;
let stepIndex = 0;
let nextNoteTime = 0;
let initialized = false;
let hiddenPaused = false;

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
      comp.threshold.value = -16;
      comp.ratio.value = 3;
      comp.connect(ctx.destination);

      bgmBus = ctx.createGain();
      bgmBus.gain.value = bgmGainFor(prefs.bgmLevel);
      bgmBus.connect(comp);

      sfxBus = ctx.createGain();
      sfxBus.gain.value = prefs.sfx ? 0.34 : 0;
      sfxBus.connect(comp);

      // Gentle stone-harbor / wooden-hull warm delay feedback echo
      const delay = ctx.createDelay(0.6);
      delay.delayTime.value = 0.23;
      const fb = ctx.createGain();
      fb.gain.value = 0.22;
      const damp = ctx.createBiquadFilter();
      damp.type = "lowpass";
      damp.frequency.value = 1750;

      reverbSend = ctx.createGain();
      reverbSend.gain.value = 0.24;
      reverbSend.connect(delay);
      delay.connect(damp);
      damp.connect(fb);
      fb.connect(delay);
      damp.connect(comp);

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
    filter.frequency.value = 360;
    filter.Q.value = 0.7;

    // Gentle wave breathing LFO
    const lfo = audioCtx.createOscillator();
    lfo.frequency.value = 0.14;
    const lfoGain = audioCtx.createGain();
    lfoGain.gain.value = 130;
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

// Harpsichord / Renaissance Lute pluck voice
function playPluck(audioCtx: AudioContext, dest: AudioNode, midi: number, t: number, dur: number, vol: number) {
  const freq = midiToHz(midi);
  const osc1 = audioCtx.createOscillator();
  const osc2 = audioCtx.createOscillator();
  osc1.type = "triangle";
  osc2.type = "sawtooth";
  osc1.frequency.setValueAtTime(freq, t);
  osc2.frequency.setValueAtTime(freq * 2, t);

  const filter = audioCtx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(Math.min(freq * 6, 4200), t);
  filter.frequency.exponentialRampToValueAtTime(Math.max(freq * 1.4, 420), t + dur * 0.85);

  const g = audioCtx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0008, t + dur);

  const g2 = audioCtx.createGain();
  g2.gain.value = 0.24;

  osc1.connect(filter);
  osc2.connect(g2);
  g2.connect(filter);
  filter.connect(g);
  g.connect(dest);

  osc1.start(t);
  osc2.start(t);
  osc1.stop(t + dur + 0.03);
  osc2.stop(t + dur + 0.03);
}

// Baroque Flute / Recorder lead voice with gentle vibrato
function playFlute(audioCtx: AudioContext, dest: AudioNode, midi: number, t: number, dur: number, vol: number) {
  const freq = midiToHz(midi);
  const osc = audioCtx.createOscillator();
  const overtone = audioCtx.createOscillator();
  osc.type = "sine";
  overtone.type = "triangle";
  osc.frequency.setValueAtTime(freq, t);
  overtone.frequency.setValueAtTime(freq * 2, t);

  // Subtle expressive woodwind vibrato
  const vib = audioCtx.createOscillator();
  vib.frequency.value = 5.4;
  const vibDepth = audioCtx.createGain();
  vibDepth.gain.setValueAtTime(0.0, t);
  vibDepth.gain.linearRampToValueAtTime(freq * 0.006, t + Math.min(0.22, dur * 0.4));
  vib.connect(vibDepth);
  vibDepth.connect(osc.frequency);

  const overGain = audioCtx.createGain();
  overGain.gain.value = 0.14;

  const filter = audioCtx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 2600;

  const g = audioCtx.createGain();
  const attack = Math.min(0.065, dur * 0.22);
  const release = Math.min(0.14, dur * 0.3);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + attack);
  g.gain.setValueAtTime(vol * 0.88, Math.max(t + attack, t + dur - release));
  g.gain.exponentialRampToValueAtTime(0.0008, t + dur);

  osc.connect(filter);
  overtone.connect(overGain);
  overGain.connect(filter);
  filter.connect(g);
  g.connect(dest);

  osc.start(t);
  overtone.start(t);
  vib.start(t);
  const stopAt = t + dur + 0.04;
  osc.stop(stopAt);
  overtone.stop(stopAt);
  vib.stop(stopAt);
}

// Warm bowed Cello / Violone bass foundation
function playCello(audioCtx: AudioContext, dest: AudioNode, midi: number, t: number, dur: number, vol: number) {
  const freq = midiToHz(midi);
  const osc = audioCtx.createOscillator();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, t);

  const filter = audioCtx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 540;

  const g = audioCtx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.05);
  g.gain.setValueAtTime(vol * 0.8, Math.max(t + 0.05, t + dur - 0.12));
  g.gain.exponentialRampToValueAtTime(0.0008, t + dur);

  osc.connect(filter);
  filter.connect(g);
  g.connect(dest);

  osc.start(t);
  osc.stop(t + dur + 0.04);
}

// Baroque Pipe Organ & Minor Chamber Strings voice for Storm Strait
function playOrgan(audioCtx: AudioContext, dest: AudioNode, midi: number, t: number, dur: number, vol: number) {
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
  g2.gain.value = 0.28;
  const gSub = audioCtx.createGain();
  gSub.gain.value = 0.35;

  const filter = audioCtx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1450, t);
  filter.frequency.linearRampToValueAtTime(2150, t + Math.min(0.14, dur * 0.35));
  filter.frequency.exponentialRampToValueAtTime(1250, t + dur);

  const g = audioCtx.createGain();
  const attack = Math.min(0.055, dur * 0.2);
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
  g.connect(dest);

  const stopAt = t + dur + 0.04;
  osc1.start(t);
  osc2.start(t);
  sub.start(t);
  osc1.stop(stopAt);
  osc2.stop(stopAt);
  sub.stop(stopAt);
}

// Noble String & French-Horn Ensemble voice for Endless Sea finale
function playStrings(audioCtx: AudioContext, dest: AudioNode, midi: number, t: number, dur: number, vol: number) {
  const freq = midiToHz(midi);
  const osc1 = audioCtx.createOscillator();
  const osc2 = audioCtx.createOscillator();
  const horn = audioCtx.createOscillator();
  osc1.type = "sawtooth";
  osc2.type = "sawtooth";
  horn.type = "triangle";
  osc1.frequency.setValueAtTime(freq, t);
  osc2.frequency.setValueAtTime(freq * 1.0035, t); // warm orchestral chorus shimmer
  horn.frequency.setValueAtTime(freq * 0.5, t); // warm lower French-horn octave body

  const g2 = audioCtx.createGain();
  g2.gain.value = 0.72;
  const gHorn = audioCtx.createGain();
  gHorn.gain.value = 0.42;

  const filter = audioCtx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(920, t);
  filter.frequency.linearRampToValueAtTime(1950, t + Math.min(0.18, dur * 0.42));
  filter.frequency.exponentialRampToValueAtTime(1100, t + dur);

  const g = audioCtx.createGain();
  const attack = Math.min(0.11, dur * 0.32);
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
  g.connect(dest);

  const stopAt = t + dur + 0.05;
  osc1.start(t);
  osc2.start(t);
  horn.start(t);
  osc1.stop(stopAt);
  osc2.stop(stopAt);
  horn.stop(stopAt);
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

function currentBgmGain(): number {
  return hiddenPaused ? 0 : bgmGainFor(prefs.bgmLevel);
}

function currentSurfTarget(): number {
  if (hiddenPaused || prefs.bgmLevel === "mute") return 0;
  const scale = prefs.bgmLevel === "low" ? 0.45 : 1;
  return TRACKS[currentScene].surfLevel * scale;
}

function schedulerTick() {
  if (!ctx || !bgmBus || prefs.bgmLevel === "mute" || hiddenPaused || ctx.state !== "running") return;
  const track = TRACKS[currentScene];
  const lookAhead = 0.18;
  while (nextNoteTime < ctx.currentTime + lookAhead) {
    const step = track.steps[stepIndex % track.steps.length];
    const t = nextNoteTime;
    const s = track.stepSec;

    if (step.harp !== undefined) {
      playPluck(ctx, bgmBus, step.harp, t, s * 1.45, currentScene === "harbor" ? 0.15 : 0.18);
    }
    if (step.bass) {
      playCello(ctx, bgmBus, step.bass[0], t, s * step.bass[1] * 0.96, currentScene === "storm" ? 0.28 : 0.24);
    }
    if (step.lead) {
      if (track.leadVoice === "organ") {
        playOrgan(ctx, bgmBus, step.lead[0], t, s * step.lead[1] * 0.94, 0.21);
      } else if (track.leadVoice === "strings") {
        playStrings(ctx, bgmBus, step.lead[0], t, s * step.lead[1] * 0.98, 0.2);
      } else {
        playFlute(
          ctx,
          bgmBus,
          step.lead[0],
          t,
          s * step.lead[1] * 0.95,
          currentScene === "sea" ? 0.26 : 0.22,
        );
      }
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
      if (ctx && bgmBus) {
        bgmBus.gain.setTargetAtTime(currentBgmGain(), ctx.currentTime, 0.12);
        updateSurfGain();
        if (!hiddenPaused && prefs.bgmLevel !== "mute") {
          nextNoteTime = ctx.currentTime + 0.08;
        }
      }
    });
  }
}

export function unlockAudio() {
  const audioCtx = ensureContext();
  if (!audioCtx) return;
  if (prefs.bgmLevel !== "mute" && !hiddenPaused) {
    if (bgmBus) bgmBus.gain.setTargetAtTime(currentBgmGain(), audioCtx.currentTime, 0.15);
    updateSurfGain();
    startScheduler();
  }
}

export function setAudioScene(scene: AudioScene) {
  if (currentScene === scene) return;
  currentScene = scene;
  stepIndex = 0;
  if (ctx && bgmBus && prefs.bgmLevel !== "mute" && !hiddenPaused) {
    const now = ctx.currentTime;
    const target = currentBgmGain();
    bgmBus.gain.cancelScheduledValues(now);
    bgmBus.gain.setTargetAtTime(Math.min(0.025, target * 0.2), now, 0.08);
    bgmBus.gain.setTargetAtTime(target, now + 0.22, 0.18);
    nextNoteTime = now + 0.22;
    updateSurfGain();
  }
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
  if (audioCtx && bgmBus) {
    const now = audioCtx.currentTime;
    bgmBus.gain.cancelScheduledValues(now);
    if (level !== "mute") {
      bgmBus.gain.setTargetAtTime(currentBgmGain(), now, 0.12);
      nextNoteTime = now + 0.06;
      startScheduler();
    } else {
      bgmBus.gain.setTargetAtTime(0, now, 0.08);
      stopScheduler();
    }
    updateSurfGain();
  }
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
      playPluck(audioCtx, bus, N.A5, t, 0.09, 0.18);
      break;
    }
    case "sail": {
      // Twin brass ship's bell ding-ding
      playBell(audioCtx, bus, midiToHz(N.G5), t, 0.28);
      playBell(audioCtx, bus, midiToHz(N.G5), t + 0.18, 0.25);
      playPluck(audioCtx, bus, N.D5, t + 0.08, 0.25, 0.16);
      break;
    }
    case "arrive": {
      // Warm harbor arrival lute strum + harbor bell
      playBell(audioCtx, bus, midiToHz(N.D5), t, 0.22);
      [N.D4, N.Fs4, N.A4, N.D5].forEach((m, i) => {
        playPluck(audioCtx, bus, m, t + i * 0.045, 0.45, 0.22);
      });
      break;
    }
    case "lesson": {
      // Crisp parchment / quill chime when ready for concept quiz
      playPluck(audioCtx, bus, N.A4, t, 0.18, 0.22);
      playPluck(audioCtx, bus, N.D5, t + 0.08, 0.28, 0.25);
      break;
    }
    case "correct": {
      // Sparkling Age-of-Discovery gold-coin / discovery triad
      [N.G5, N.B5, N.D6, N.G6].forEach((m, i) => {
        playPluck(audioCtx, bus, m, t + i * 0.055, 0.32, 0.24);
      });
      break;
    }
    case "wrong": {
      // Soft informative descending lute/cello cadence (never harsh)
      playCello(audioCtx, bus, N.E4, t, 0.18, 0.28);
      playCello(audioCtx, bus, N.Eb4, t + 0.14, 0.28, 0.26);
      break;
    }
    case "deploy": {
      // Stately port upgrade chord progression
      const chord1 = [N.D4, N.Fs4, N.A4];
      const chord2 = [N.G4, N.B4, N.D5];
      const chord3 = [N.D4, N.A4, N.D5, N.Fs5];
      chord1.forEach((m) => playPluck(audioCtx, bus, m, t, 0.26, 0.2));
      chord2.forEach((m) => playPluck(audioCtx, bus, m, t + 0.14, 0.26, 0.22));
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
        playPluck(audioCtx, bus, m, t + dt, dur * 1.1, 0.18);
      }
      [N.G3, N.D4, N.G4, N.B4].forEach((m) => playCello(audioCtx, bus, m, t + 0.68, 0.65, 0.18));
      break;
    }
  }
}
