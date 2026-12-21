import type { NarrationId } from "./types";

export interface StoryboardVisualSpec {
  id: NarrationId;
  imageUrl: string;
  monochrome: boolean;
  accentHex: string;
}

export type PortraitId =
  | "van_helsing"
  | "anna"
  | "carl"
  | "jinette"
  | "hyde"
  | "monster"
  | "dracula";

export interface SpeakerPortraitSpec {
  id: PortraitId;
  imageUrl: string;
  accentHex: string;
}

// ASCII-safe Chinese character keywords (\uXXXX)
const ZH_ANNA = "\u5b89\u5a1c";
const ZH_CARL = "\u5361\u5c14";
const ZH_CARDINAL = "\u5409\u5185\u7279";
const ZH_HYDE = "\u6d77\u5fb7";
const ZH_MONSTER = "\u602a\u7269";
const ZH_DRACULA = "\u5fb7\u53e4\u62c9";

export const STORYBOARD_FRAMES: Record<NarrationId, StoryboardVisualSpec> = {
  nar_prologue_1887: {
    id: "nar_prologue_1887",
    imageUrl: "assets/storyboards/sb_prologue_1887.jpg",
    monochrome: true,
    accentHex: "#e2e8f0"
  },
  nar_act0_paris: {
    id: "nar_act0_paris",
    imageUrl: "assets/storyboards/sb_act0_paris.jpg",
    monochrome: false,
    accentHex: "#93c5fd"
  },
  nar_vatican: {
    id: "nar_vatican",
    imageUrl: "assets/storyboards/sb_vatican.jpg",
    monochrome: false,
    accentHex: "#facc15"
  },
  nar_act1_transylvania: {
    id: "nar_act1_transylvania",
    imageUrl: "assets/storyboards/sb_act1_transylvania.jpg",
    monochrome: false,
    accentHex: "#f43f5e"
  },
  nar_act2_windmill: {
    id: "nar_act2_windmill",
    imageUrl: "assets/storyboards/sb_act2_windmill.jpg",
    monochrome: false,
    accentHex: "#38bdf8"
  },
  nar_act3_carriage: {
    id: "nar_act3_carriage",
    imageUrl: "assets/storyboards/sb_act3_carriage.jpg",
    monochrome: false,
    accentHex: "#f59e0b"
  },
  nar_budapest_ball: {
    id: "nar_budapest_ball",
    imageUrl: "assets/storyboards/sb_budapest_ball.jpg",
    monochrome: false,
    accentHex: "#e11d48"
  },
  nar_act4_portal: {
    id: "nar_act4_portal",
    imageUrl: "assets/storyboards/sb_act4_portal.jpg",
    monochrome: false,
    accentHex: "#60a5fa"
  },
  nar_act5_spire: {
    id: "nar_act5_spire",
    imageUrl: "assets/storyboards/sb_act5_spire.jpg",
    monochrome: false,
    accentHex: "#ef4444"
  },
  nar_epilogue: {
    id: "nar_epilogue",
    imageUrl: "assets/storyboards/sb_epilogue.jpg",
    monochrome: false,
    accentHex: "#fde68a"
  },
  nar_epilogue_redemption: {
    id: "nar_epilogue_redemption",
    imageUrl: "assets/storyboards/sb_epilogue.jpg",
    monochrome: false,
    accentHex: "#4ade80"
  }
};

export const SPEAKER_PORTRAITS: Record<PortraitId, SpeakerPortraitSpec> = {
  van_helsing: {
    id: "van_helsing",
    imageUrl: "assets/portraits/portrait_van_helsing.jpg",
    accentHex: "#93c5fd"
  },
  anna: {
    id: "anna",
    imageUrl: "assets/portraits/portrait_anna.jpg",
    accentHex: "#fb7185"
  },
  carl: {
    id: "carl",
    imageUrl: "assets/portraits/portrait_carl.jpg",
    accentHex: "#f59e0b"
  },
  jinette: {
    id: "jinette",
    imageUrl: "assets/portraits/portrait_jinette.jpg",
    accentHex: "#facc15"
  },
  hyde: {
    id: "hyde",
    imageUrl: "assets/portraits/portrait_hyde.jpg",
    accentHex: "#f97316"
  },
  monster: {
    id: "monster",
    imageUrl: "assets/portraits/portrait_monster.jpg",
    accentHex: "#38bdf8"
  },
  dracula: {
    id: "dracula",
    imageUrl: "assets/portraits/portrait_dracula.jpg",
    accentHex: "#ef4444"
  }
};

export function resolveSpeakerPortrait(speaker: string): SpeakerPortraitSpec {
  const s = speaker.toLowerCase();
  if (s.includes("anna") || speaker.includes(ZH_ANNA)) {
    return SPEAKER_PORTRAITS.anna;
  }
  if (s.includes("carl") || speaker.includes(ZH_CARL)) {
    return SPEAKER_PORTRAITS.carl;
  }
  if (s.includes("cardinal") || s.includes("jinette") || speaker.includes(ZH_CARDINAL)) {
    return SPEAKER_PORTRAITS.jinette;
  }
  if (s.includes("hyde") || speaker.includes(ZH_HYDE)) {
    return SPEAKER_PORTRAITS.hyde;
  }
  if (s.includes("monster") || s.includes("frankenstein") || speaker.includes(ZH_MONSTER)) {
    return SPEAKER_PORTRAITS.monster;
  }
  if (s.includes("dracula") || s.includes("hellbeast") || speaker.includes(ZH_DRACULA)) {
    return SPEAKER_PORTRAITS.dracula;
  }
  return SPEAKER_PORTRAITS.van_helsing;
}
