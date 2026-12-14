import { LocalizedText } from "./types";

export interface SongNoteEvent {
  onsetBeat: number;
  durationBeats: number;
  midi: number;
  string4: 0 | 1 | 2 | 3;
  string8: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
  golden?: boolean;
  lyricEn?: string;
}

export interface HymnScore {
  id: string;
  title: LocalizedText;
  composerAttribution: string;
  rightsStatus: "public_domain" | "original";
  meter: "4/4" | "3/4";
  tempoBpm: number;
  backingTrackId: string;
  difficulty: "introductory" | "intermediate" | "advanced";
  notes: SongNoteEvent[];
  lyricsPublicDomain: LocalizedText;
}

function midiTo4Key(midi: number): 0 | 1 | 2 | 3 {
  // Map C-major pitches onto 4 guided Explorer keys (Do=C/0, Re=D/1, Mi=E/F/2, Sol=G/A/B/3)
  const pc = midi % 12;
  if (pc === 0) return 0; // C
  if (pc === 2) return 1; // D
  if (pc === 4 || pc === 5) return 2; // E, F
  return 3; // G, A, B
}

function midiTo8Key(midi: number): 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 {
  const map: Record<number, 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7> = {
    60: 0,
    62: 1,
    64: 2,
    65: 3,
    67: 4,
    69: 5,
    71: 6,
    72: 7
  };
  return map[midi] ?? 4;
}

function makeNotes(raw: [number, number, number, boolean?, string?][]): SongNoteEvent[] {
  return raw.map(([onsetBeat, durationBeats, midi, golden, lyricEn]) => ({
    onsetBeat,
    durationBeats,
    midi,
    string4: midiTo4Key(midi),
    string8: midiTo8Key(midi),
    golden: Boolean(golden),
    lyricEn
  }));
}

export const HYMN_SCORES: HymnScore[] = [
  {
    id: "jesus_loves_me",
    title: {
      en: "Jesus Loves Me",
      zh: "\u8036\u7a23\u7231\u6211"
    },
    composerAttribution: "William B. Bradbury (1862) / Anna B. Warner (1860) - Public Domain",
    rightsStatus: "public_domain",
    meter: "4/4",
    tempoBpm: 84,
    backingTrackId: "hymn_jesus_loves_me_backing",
    difficulty: "introductory",
    lyricsPublicDomain: {
      en: "Jesus loves me! This I know, for the Bible tells me so. Little ones to Him belong; they are weak, but He is strong.",
      zh: "\u4e3b\u8036\u7a23\u7231\u6211\uff0c\u56e0\u6709\u5723\u7ecf\u544a\u8bc9\u6211\uff1b\u5c0f\u5b69\u5b50\u90fd\u5c5e\u4e8e\u4ed6\uff0c\u6211\u867d\u8f6f\u5f31\u4ed6\u521a\u5f3a\u3002"
    },
    notes: makeNotes([
      [0, 1, 67, false, "Je-"],
      [1, 1, 64, false, "sus"],
      [2, 1, 64, false, "loves"],
      [3, 1, 62, false, "me!"],
      [4, 1, 64, false, "This"],
      [5, 1, 67, false, "I"],
      [6, 2, 67, true, "know,"],
      [8, 1, 69, false, "for"],
      [9, 1, 69, false, "the"],
      [10, 1, 72, false, "Bi-"],
      [11, 1, 69, false, "ble"],
      [12, 1, 69, false, "tells"],
      [13, 1, 67, false, "me"],
      [14, 2, 67, true, "so."]
    ])
  },
  {
    id: "amazing_grace",
    title: {
      en: "Amazing Grace",
      zh: "\u5947\u5f02\u6069\u5178"
    },
    composerAttribution: "New Britain (1829) / John Newton (1779) - Public Domain",
    rightsStatus: "public_domain",
    meter: "3/4",
    tempoBpm: 78,
    backingTrackId: "hymn_amazing_grace_backing",
    difficulty: "intermediate",
    lyricsPublicDomain: {
      en: "Amazing grace! How sweet the sound that saved a wretch like me! I once was lost, but now am found; was blind, but now I see.",
      zh: "\u5947\u5f02\u6069\u5178\uff0c\u4f55\u7b49\u7518\u751c\uff0c\u62ef\u6551\u50cf\u6211\u8fd9\u6837\u7684\u4eba\uff1b\u4ece\u524d\u8ff7\u5931\u4eca\u88ab\u5bfb\u56de\uff0c\u778e\u773c\u5982\u4eca\u5f97\u770b\u89c1\u3002"
    },
    notes: makeNotes([
      [0, 1, 60, false, "A-"],
      [1, 2, 64, false, "ma-"],
      [3, 1, 67, false, "zing"],
      [4, 2, 64, true, "grace!"],
      [6, 2, 67, false, "How"],
      [8, 1, 64, false, "sweet"],
      [9, 2, 62, false, "the"],
      [11, 1, 60, false, "sound"],
      [12, 2, 60, false, "that"],
      [14, 2, 64, true, "saved!"]
    ])
  },
  {
    id: "doxology",
    title: {
      en: "Praise God from Whom All Blessings Flow",
      zh: "\u4e09\u4e00\u9882\uff08\u8d5e\u7f8e\u771f\u795e\u4e07\u798f\u4e4b\u6e90\uff09"
    },
    composerAttribution: "Old Hundredth (1551) / Thomas Ken (1674) - Public Domain",
    rightsStatus: "public_domain",
    meter: "4/4",
    tempoBpm: 82,
    backingTrackId: "hymn_doxology_backing",
    difficulty: "intermediate",
    lyricsPublicDomain: {
      en: "Praise God, from whom all blessings flow; Praise Him, all creatures here below.",
      zh: "\u8d5e\u7f8e\u771f\u795e\u4e07\u798f\u4e4b\u6e90\uff0c\u4e16\u4e0a\u4e07\u6c11\u90fd\u5f53\u9882\u626c\u3002"
    },
    notes: makeNotes([
      [0, 2, 60, false, "Praise"],
      [2, 1, 60, false, "God"],
      [3, 1, 59, false, "from"],
      [4, 1, 57, false, "whom"],
      [5, 1, 55, false, "all"],
      [6, 1, 60, false, "bless-"],
      [7, 1, 62, false, "ings"],
      [8, 3, 64, true, "flow;"],
      [11, 1, 64, false, "Praise"],
      [12, 1, 64, false, "Him"],
      [13, 1, 62, false, "above"],
      [14, 2, 60, true, "now."]
    ])
  },
  {
    id: "what_a_friend",
    title: {
      en: "What a Friend We Have in Jesus",
      zh: "\u8036\u7a23\u6069\u53cb"
    },
    composerAttribution: "Charles C. Converse (1868) / Joseph M. Scriven (1855) - Public Domain",
    rightsStatus: "public_domain",
    meter: "4/4",
    tempoBpm: 80,
    backingTrackId: "hymn_what_a_friend_backing",
    difficulty: "advanced",
    lyricsPublicDomain: {
      en: "What a friend we have in Jesus, all our sins and griefs to bear! What a privilege to carry everything to God in prayer!",
      zh: "\u4f55\u7b49\u6069\u53cb\u6211\u4e3b\u8036\u7a23\uff0c\u8d1f\u62c5\u6211\u7f6a\u66ff\u6211\u5fe7\uff1b\u4f55\u7b49\u6743\u5229\u80fd\u5c06\u4e07\u4e8b\uff0c\u5e26\u5230\u4e3b\u6069\u5ea7\u524d\u6c42\u3002"
    },
    notes: makeNotes([
      [0, 1.5, 67, false, "What"],
      [1.5, 0.5, 67, false, "a"],
      [2, 1, 69, false, "friend"],
      [3, 1, 67, false, "we"],
      [4, 1.5, 64, false, "have"],
      [5.5, 0.5, 60, false, "in"],
      [6, 2, 60, true, "Je-sus,"],
      [8, 1.5, 60, false, "all"],
      [9.5, 0.5, 65, false, "our"],
      [10, 1, 69, false, "sins"],
      [11, 1, 67, false, "and"],
      [12, 1.5, 64, false, "griefs"],
      [13.5, 0.5, 62, false, "to"],
      [14, 2, 60, true, "bear!"]
    ])
  }
];

export function getHymnScore(songId: string): HymnScore {
  for (let i = 0; i < HYMN_SCORES.length; i++) {
    if (HYMN_SCORES[i].id === songId) {
      return HYMN_SCORES[i];
    }
  }
  return HYMN_SCORES[0];
}
