import { LeafColor, StageId, StageSpec } from "./types";

export const PALETTE = {
  parchment: "#FFF3D8",
  warmSky: "#E8F4FA",
  galileeBlue: "#83C5D8",
  warmPanel: "#F9EBD3",
  sunGold: "#F6C453",
  warmGold: "#E5A93B",
  oliveGreen: "#78965B",
  oliveDark: "#4B6A42",
  terracotta: "#BD674A",
  terracottaDark: "#94462D",
  sandalwood: "#B87A4B",
  robeCream: "#FFF6E5",
  twilightPurple: "#726495",
  sashCrimson: "#C64B3B",
  ink: "#493326",
  mutedInk: "#6E5546",
  skyAccent: "#5A95B8"
} as const;

export const LEAF_COLORS: Record<LeafColor, { fill: string; vein: string }> = {
  gold: { fill: "#F6C453", vein: "#9C7516" },
  olive: { fill: "#78965B", vein: "#3F5D37" },
  crimson: { fill: "#BD674A", vein: "#823822" },
  sky: { fill: "#83C5D8", vein: "#3B6A85" }
};

export const LEAF_COLOR_ORDER: LeafColor[] = ["gold", "olive", "crimson", "sky"];

export const STAGE_SEQUENCE: StageId[] = [
  "loaves_and_fish",
  "run_back_to_jesus",
  "david_harp",
  "verse_builder"
];

export interface HarpStringSpec {
  index: number;
  noteLabel: string;
  solfege: string;
  midi: number;
  freqHz: number;
  sampleId: string;
  keyHint: string;
  color: string;
}

export const HARP_STRING_SPECS: HarpStringSpec[] = [
  { index: 0, noteLabel: "Do", solfege: "C5", midi: 72, freqHz: 523.25, sampleId: "harp_c5", keyHint: "1", color: "#BD674A" },
  { index: 1, noteLabel: "Re", solfege: "D4", midi: 62, freqHz: 293.66, sampleId: "harp_d4", keyHint: "2", color: "#E5A93B" },
  { index: 2, noteLabel: "Mi", solfege: "E4", midi: 64, freqHz: 329.63, sampleId: "harp_e4", keyHint: "3", color: "#78965B" },
  { index: 3, noteLabel: "Sol", solfege: "G4", midi: 67, freqHz: 392.0, sampleId: "harp_g4", keyHint: "4", color: "#5A95B8" }
];

export const HARP_FULL_SPECS: HarpStringSpec[] = [
  { index: 0, noteLabel: "C4", solfege: "Do", midi: 60, freqHz: 261.63, sampleId: "harp_c4", keyHint: "1", color: "#BD674A" },
  { index: 1, noteLabel: "D4", solfege: "Re", midi: 62, freqHz: 293.66, sampleId: "harp_d4", keyHint: "2", color: "#D68A3E" },
  { index: 2, noteLabel: "E4", solfege: "Mi", midi: 64, freqHz: 329.63, sampleId: "harp_e4", keyHint: "3", color: "#E5A93B" },
  { index: 3, noteLabel: "F4", solfege: "Fa", midi: 65, freqHz: 349.23, sampleId: "harp_f4", keyHint: "4", color: "#9EB05A" },
  { index: 4, noteLabel: "G4", solfege: "Sol", midi: 67, freqHz: 392.0, sampleId: "harp_g4", keyHint: "5", color: "#78965B" },
  { index: 5, noteLabel: "A4", solfege: "La", midi: 69, freqHz: 440.0, sampleId: "harp_a4", keyHint: "6", color: "#5A95B8" },
  { index: 6, noteLabel: "B4", solfege: "Ti", midi: 71, freqHz: 493.88, sampleId: "harp_b4", keyHint: "7", color: "#726495" },
  { index: 7, noteLabel: "C5", solfege: "Do+", midi: 72, freqHz: 523.25, sampleId: "harp_c5", keyHint: "8", color: "#BD674A" }
];

export const STAGE_SPECS: Record<StageId, StageSpec> = {
  loaves_and_fish: {
    id: "loaves_and_fish",
    verseId: "john_6_11",
    explorerTarget: 6,
    adventurerTarget: 10,
    adventurerTimeSec: 26
  },
  run_back_to_jesus: {
    id: "run_back_to_jesus",
    verseId: "luke_17_15_16",
    explorerTarget: 6,
    adventurerTarget: 12,
    adventurerTimeSec: 24
  },
  david_harp: {
    id: "david_harp",
    verseId: "psalm_100_4",
    explorerTarget: 8,
    adventurerTarget: 14,
    adventurerTimeSec: 32
  },
  verse_builder: {
    id: "verse_builder",
    verseId: "thess_5_18",
    explorerTarget: 2,
    adventurerTarget: 2,
    adventurerTimeSec: 60
  }
};

export interface FoodSpawnPreset {
  id: string;
  kind: "loaf" | "fish";
  variantIndex: number;
  explorerX: number;
  explorerY: number;
  adventurerX: number;
  adventurerY: number;
}

export const STAGE1_FOOD_PRESETS: FoodSpawnPreset[] = [
  { id: "loaf_1", kind: "loaf", variantIndex: 0, explorerX: 0.18, explorerY: 0.62, adventurerX: 0.14, adventurerY: 0.58 },
  { id: "loaf_2", kind: "loaf", variantIndex: 1, explorerX: 0.34, explorerY: 0.68, adventurerX: 0.28, adventurerY: 0.72 },
  { id: "loaf_3", kind: "loaf", variantIndex: 2, explorerX: 0.50, explorerY: 0.61, adventurerX: 0.45, adventurerY: 0.56 },
  { id: "loaf_4", kind: "loaf", variantIndex: 3, explorerX: 0.67, explorerY: 0.67, adventurerX: 0.68, adventurerY: 0.62 },
  { id: "loaf_5", kind: "loaf", variantIndex: 4, explorerX: 0.83, explorerY: 0.62, adventurerX: 0.86, adventurerY: 0.71 },
  { id: "fish_1", kind: "fish", variantIndex: 0, explorerX: 0.26, explorerY: 0.78, adventurerX: 0.21, adventurerY: 0.83 },
  { id: "fish_2", kind: "fish", variantIndex: 1, explorerX: 0.75, explorerY: 0.78, adventurerX: 0.79, adventurerY: 0.84 }
];

export const REVEAL_BASKET_GRID: { xNorm: number; yNorm: number }[] = (() => {
  const out: { xNorm: number; yNorm: number }[] = [];
  const cols = 4;
  const rows = 3;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      out.push({
        xNorm: 0.20 + c * 0.20,
        yNorm: 0.66 + r * 0.105
      });
    }
  }
  return out;
})();

export interface TreeSlotCoord {
  x: number;
  y: number;
  tilt: number;
}

export const TREE_LEAF_SLOTS: TreeSlotCoord[] = [
  { x: 0.24, y: 0.34, tilt: -0.32 },
  { x: 0.50, y: 0.22, tilt: 0.10 },
  { x: 0.74, y: 0.34, tilt: 0.36 },
  { x: 0.34, y: 0.50, tilt: -0.20 },
  { x: 0.64, y: 0.49, tilt: 0.22 },
  { x: 0.19, y: 0.55, tilt: -0.40 },
  { x: 0.80, y: 0.53, tilt: 0.38 },
  { x: 0.49, y: 0.41, tilt: -0.08 },
  { x: 0.37, y: 0.29, tilt: -0.16 },
  { x: 0.62, y: 0.28, tilt: 0.19 },
  { x: 0.29, y: 0.66, tilt: -0.26 },
  { x: 0.69, y: 0.65, tilt: 0.25 }
];

export const MAX_CUSTOM_NOTE_LEN = 56;
export const MAX_PRAYERS = 12;
export const STAGE_LOGICAL_W = 420;
export const STAGE_LOGICAL_H = 440;
