import type { Instrument } from "./instruments";
import type { SongId } from "./music3d";

export const THEMES = {
  john: [55,62,64,67],
  luke: [74,71,67,69],
  brothers: [62,67,67,71,69,67]
} as const;
export type Theme = keyof typeof THEMES;

export function leadVoice(song: SongId, mountain: boolean): Instrument | null {
  if (mountain) return "horn";
  switch (song) {
    case "voxel_snow": case "sonic_dash": return null;
    case "rudolph": case "jingle_bells": return "glock";
    case "frosty": case "hippo_song": case "santa_claus": return "pizz";
    case "silent_night": return "choir";
    default: return "celesta";
  }
}

// The opening bells and final sustained G remain exposed. Fit the brothers'
// answering phrases between them, under the existing 25-beat carol.
export const ANSWERS = [
  { beat: 6, notes: THEMES.john, voice: "horn" },
  { beat: 12, notes: THEMES.luke, voice: "pizz" },
  { beat: 18, notes: THEMES.brothers, voice: "strings" }
] as const;
