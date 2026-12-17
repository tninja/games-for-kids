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

export const COMBO_LABELS: Record<1 | 2 | 3, string> = {
  1: "Combo 1: Charmander + Jigglypuff + Rudolph!",
  2: "Combo 2: Tom & Jerry + Hippo Surprise!",
  3: "Combo 3: Mewtwo + John, Luke & Saber Beam!"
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

  // Quest A
  qa_intro: {
    speaker: "Rudolph",
    text: "Uh-oh, John and Luke! The Grinch buried my 3 jingle bells in the snow mounds! John, dig them up with your Snow Shovel!",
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
    text: "Jolly Hippo Bounce! My red nose is glowing again! Take the Jingle Bell Heart - we are joining your squad!",
    portrait: "img/christmas_hippo.jpg",
    accent: "#ffd76a"
  },

  // Quest B
  qb_intro: {
    speaker: "Saber",
    text: "Whoa! Tom and Jerry are racing in circles! John, dig the snowy porch with your Snow Shovel to uncover Jerry's tracks!",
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
    text: "Nice shot! Tom is staring at the flying plush fish! Now let us share warm milk and cheese at the Peace Table!",
    portrait: "img/saber_side.jpg",
    accent: "#ffa63d"
  },
  qb_complete: {
    speaker: "Tom & Jerry",
    text: "Friends share on Christmas! Jerry unlocked the chest and Tom grabbed the Cozy Friendship Ribbon. Count us in!",
    portrait: "img/saber_closeup.jpg",
    accent: "#ffd76a"
  },

  // Quest C
  qc_intro: {
    speaker: "Charmander",
    text: "Char-char! The Grinch froze the cavern! Luke, hit the 3 frosted lanterns so my tail flame can melt the ice wall!",
    portrait: "img/saber_side.jpg",
    accent: "#52d6ff"
  },
  qc_ice_melted: {
    speaker: "Jigglypuff",
    text: "Jiggly-puff! The noisy Wind-Up Snow-Golem is blocking Mewtwo! John, scan the 3 music runes so I can sing it to sleep!",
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
    text: "Haha! That one is a silly green Grinch decoy! Let us scan another star pedestal to find the warm golden glow!",
    portrait: "img/saber_closeup.jpg",
    accent: "#6ce86a"
  },
  qc_real_star_revealed: {
    speaker: "Mewtwo",
    text: "That warm golden light is the true Star of Cheer! Step up and claim it - Charmander, Jigglypuff, and I stand with you!",
    portrait: "img/saber_closeup.jpg",
    accent: "#ffd76a"
  },
  qc_complete: {
    speaker: "Pokemon Trio",
    text: "You claimed the Star of Cheer! Charmander, Jigglypuff, and Mewtwo have joined your Holiday Squad!",
    portrait: "img/saber_closeup.jpg",
    accent: "#ffd76a"
  },

  // Plaza & Act 4: Santa's Workshop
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
    text: "Ho, ho, ho! All 3 village ornaments are shining! Come inside Santa's Workshop to fix the 3 Toy-Conveyor Gears!",
    portrait: "img/christmas_tree.jpg",
    accent: "#ff6f91"
  },
  act4_gears_done: {
    speaker: "Santa",
    text: "Splendid engineering, John! Now Luke, pop the 4 frosted sleigh latches with Cheer Snowballs while Rudolph hitches up!",
    portrait: "img/rudolph_jingle.jpg",
    accent: "#ff6f91"
  },
  act4_ready_takeoff: {
    speaker: "Santa",
    text: "My sleigh is ready and Luke now has the Super Cheer Snowball Launcher! Hop aboard (press E) to fly up to Mt. Grinch Peak!",
    portrait: "img/saber_closeup.jpg",
    accent: "#ffd76a"
  },

  // Act 5: Mt. Grinch Peak Festive Cheer Showdown
  act5_intro: {
    speaker: "The Grinch",
    text: "Bah humbug! Nobody invited ME to Christmas, so I am keeping this Sleigh Spark Crystal in my Grouch-O-Matic Snow Fort!",
    portrait: "img/saber_closeup.jpg",
    accent: "#6ce86a"
  },
  act5_combo1_ready: {
    speaker: "Charmander & Rudolph",
    text: "All 3 grumpy clouds popped! Press Combo 1 (key 1) for Charmander's Warm Cocoa Flame + Jigglypuff & Rudolph's Jingle Show!",
    portrait: "img/rudolph_jingle.jpg",
    accent: "#ff922b"
  },
  act5_round2_start: {
    speaker: "The Grinch",
    text: "Gah! Too cheerful! Too musical! Wait till you see my sneaky Snow-Cannon! John, scan that cannon and Luke pop the clouds!",
    portrait: "img/christmas_hippo.jpg",
    accent: "#6ce86a"
  },
  act5_combo2_ready: {
    speaker: "Tom, Jerry & Hippo",
    text: "We found the weak spot! Press Combo 2 (key 2) so Tom & Jerry gift-wrap the snow cannon and Hippo bounces a giant lollipop!",
    portrait: "img/christmas_hippo.jpg",
    accent: "#ffa63d"
  },
  act5_round3_start: {
    speaker: "The Grinch",
    text: "Hey - this lollipop actually tastes great... WAIT NO! I am supposed to be grumpy! Pop my last 4 mega snow-clouds!",
    portrait: "img/saber_side.jpg",
    accent: "#6ce86a"
  },
  act5_combo3_ready: {
    speaker: "Mewtwo & Saber",
    text: "Now, John and Luke! Press Combo 3 (key 3) to unleash Mewtwo's Psychic Starlight and our Golden Friendship Beam!",
    portrait: "img/saber_closeup.jpg",
    accent: "#ffd76a"
  },
  act5_victory: {
    speaker: "The Grinch",
    text: "Whoa... my heart just grew THREE sizes! You really wanted to invite me to the party? Here is the Sleigh Spark Crystal - Merry Christmas!",
    portrait: "img/christmas_tree.jpg",
    accent: "#ffd76a"
  }
};
