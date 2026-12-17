import type { DialogueCard, OrnamentId, QuestId, SquadMemberId, ZoneId } from "./types";

export interface QuestMeta {
  id: QuestId;
  zone: ZoneId;
  title: string;
  ornamentId: OrnamentId;
  ornamentName: string;
  squadUnlocked: SquadMemberId[];
  accentHex: string;
}

export const QUEST_META: Record<QuestId, QuestMeta> = {
  jingle_bells: {
    id: "jingle_bells",
    zone: "jingle_square",
    title: "Rudolph's Lost Glow & Hippo's Feast",
    ornamentId: "ornament_bell",
    ornamentName: "Jingle Bell Heart",
    squadUnlocked: ["rudolph", "hippo"],
    accentHex: "#ff4b5c"
  },
  tom_jerry: {
    id: "tom_jerry",
    zone: "cheese_cabin",
    title: "Tom & Jerry's Silly Present Trap",
    ornamentId: "ornament_ribbon",
    ornamentName: "Cozy Friendship Ribbon",
    squadUnlocked: ["tom", "jerry"],
    accentHex: "#ffa63d"
  },
  pokemon_cavern: {
    id: "pokemon_cavern",
    zone: "ice_cavern",
    title: "The Pokemon Trio's Frozen Starlight",
    ornamentId: "ornament_star",
    ornamentName: "Star of Cheer",
    squadUnlocked: ["charmander", "jigglypuff", "mewtwo"],
    accentHex: "#52d6ff"
  }
};

export const SQUAD_LABELS: Record<SquadMemberId, string> = {
  rudolph: "Rudolph",
  hippo: "Hippo",
  tom: "Tom",
  jerry: "Jerry",
  charmander: "Charmander",
  jigglypuff: "Jigglypuff",
  mewtwo: "Mewtwo"
};

export const STORY_CARDS: Record<string, DialogueCard> = {
  prologue: {
    speaker: "Saber",
    text: "ROAR-meow! The Grinch stole 4 Christmas Spirit Ornaments from under our tree! Step through the snow portal with me!",
    portrait: "img/saber_side.jpg",
    accent: "#ffd76a"
  },
  village_welcome: {
    speaker: "Saber",
    text: "Welcome to Snowflake Village! Follow my golden pawprints to help Rudolph, Tom & Jerry, and the Pokemon trio!",
    portrait: "img/saber_closeup.jpg",
    accent: "#ffd76a"
  },

  // Quest A: Jingle Bell Square
  qa_intro: {
    speaker: "Rudolph",
    text: "Uh-oh, John and Luke! The Grinch buried my 3 jingle bells in the snow mounds! John, scan the glowing mounds!",
    portrait: "img/rudolph_jingle.jpg",
    accent: "#ff4b5c"
  },
  qa_bells_found: {
    speaker: "Christmas Hippo",
    text: "Ho-ho-hippo! You found all 3 bells! Now Luke, toss Cheer Snowballs at Bells 1, 2, and 3 in order!",
    portrait: "img/christmas_hippo.jpg",
    accent: "#ff4b5c"
  },
  qa_bell_wrong: {
    speaker: "Rudolph",
    text: "Close one! Try ringing Golden Bell 1 first, then Bell 2, then Bell 3 for our Jingle Bells song!",
    portrait: "img/rudolph_jingle.jpg",
    accent: "#ff4b5c"
  },
  qa_complete: {
    speaker: "Rudolph & Hippo",
    text: "Jolly Hippo Bounce! My red nose is glowing again! Take the Jingle Bell Heart—we are joining your squad!",
    portrait: "img/christmas_hippo.jpg",
    accent: "#ffd76a"
  },

  // Quest B: Cozy Cheese Cabin
  qb_intro: {
    speaker: "Saber",
    text: "Whoa! Tom and Jerry are racing in circles! John, scan the snowy porch with your Lantern to spot Jerry's tracks and Tom's trap!",
    portrait: "img/saber_closeup.jpg",
    accent: "#ffa63d"
  },
  qb_tracks_found: {
    speaker: "John",
    text: "Found Jerry's tiny golden tracks and the candy-cane trap lever! Luke, pop that red lever with a Cheer Snowball!",
    portrait: "img/saber_side.jpg",
    accent: "#ffa63d"
  },
  qb_lever_popped: {
    speaker: "Luke",
    text: "Nice shot! Tom is staring at the flying plush fish! Now let us share warm milk and cheddar cheese at the Peace Table!",
    portrait: "img/saber_side.jpg",
    accent: "#ffa63d"
  },
  qb_complete: {
    speaker: "Tom & Jerry",
    text: "Friends share on Christmas! Jerry unlocked the chest and Tom grabbed the Cozy Friendship Ribbon. Count us in!",
    portrait: "img/saber_closeup.jpg",
    accent: "#ffd76a"
  },

  // Quest C: Crystal Ice Cavern
  qc_intro: {
    speaker: "Charmander",
    text: "Char-char! The Grinch froze the cavern! Luke, aim Cheer Snowballs at the 3 frosted lanterns so my tail flame can melt the ice wall!",
    portrait: "img/saber_side.jpg",
    accent: "#52d6ff"
  },
  qc_ice_melted: {
    speaker: "Jigglypuff",
    text: "Jiggly-puff! The noisy Wind-Up Snow-Golem is blocking Mewtwo! John, scan the 3 glowing music runes so I can sing it to sleep!",
    portrait: "img/saber_side.jpg",
    accent: "#ff99cc"
  },
  qc_golem_asleep: {
    speaker: "Mewtwo",
    text: "Well done, young heroes. My psychic crystal bridge is open! John, scan the 3 stars ahead to expose the Grinch's decoys.",
    portrait: "img/saber_closeup.jpg",
    accent: "#b58cff"
  },
  qc_decoy_star: {
    speaker: "John",
    text: "Haha! That one is a silly green Grinch decoy! Let us scan the other star pedestals to find the warm golden glow!",
    portrait: "img/saber_closeup.jpg",
    accent: "#6ce86a"
  },
  qc_real_star_revealed: {
    speaker: "Mewtwo",
    text: "That warm golden light is the true Star of Cheer! Step up and claim it—Charmander, Jigglypuff, and I stand with you!",
    portrait: "img/saber_closeup.jpg",
    accent: "#ffd76a"
  },
  qc_complete: {
    speaker: "Pokemon Trio",
    text: "You claimed the Star of Cheer! Charmander, Jigglypuff, and Mewtwo have joined your Holiday Squad!",
    portrait: "img/saber_closeup.jpg",
    accent: "#ffd76a"
  },

  // Plaza Tree & Santa's Workshop Gate
  plaza_tree_progress: {
    speaker: "Saber",
    text: "Look how bright our family Christmas tree is getting! Follow my golden pawprints to find the next ornament!",
    portrait: "img/christmas_tree.jpg",
    accent: "#ffd76a"
  },
  santa_gate_locked: {
    speaker: "Santa",
    text: "Ho, ho, ho! The blizzard gate is still frozen tight. Return all 3 village ornaments to the Plaza Tree first!",
    portrait: "img/saber_side.jpg",
    accent: "#ff6f91"
  },
  santa_gate_unlocked: {
    speaker: "Santa",
    text: "Ho, ho, ho! All 3 village ornaments are shining! The blizzard gate is open—come visit Santa's Workshop to prepare for Act 4!",
    portrait: "img/christmas_tree.jpg",
    accent: "#ff6f91"
  }
};
