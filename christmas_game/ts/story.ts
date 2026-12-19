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
    text: "John, dig one mound at a time. Luke, ring each golden bell!",
    portrait: "img/rudolph_jingle.jpg",
    accent: "#ff4b5c"
  },
  qa_bells_found: {
    speaker: "Christmas Hippo",
    text: "All three bells are up! Luke, aim for the glowing one!",
    portrait: "img/christmas_hippo.jpg",
    accent: "#ff4b5c"
  },
  qa_bell_wrong: {
    speaker: "Rudolph",
    text: "So close! Your rings still count. Try the glowing bell!",
    portrait: "img/rudolph_jingle.jpg",
    accent: "#ff4b5c"
  },
  qa_complete: {
    speaker: "Rudolph & Hippo",
    text: "Jolly Hippo Bounce! My red nose is glowing again! Take the Jingle Bell Heart - we are joining your squad!",
    portrait: "img/christmas_hippo.jpg",
    accent: "#ffd76a"
  },

  milk_ready: {
    speaker: "John", text: "Milk is ready! Luke, hit the red lever to open the cheese chute!",
    portrait: "img/saber_side.jpg", accent: "#ffa63d"
  },
  cheese_ready: {
    speaker: "Luke", text: "Cheese delivered! John, bring the milk to the table!",
    portrait: "img/saber_side.jpg", accent: "#ffa63d"
  },
  invite_found: {
    speaker: "Saber", text: "The missing invitation! John, dig it out of the snow!",
    portrait: "img/saber_closeup.jpg", accent: "#ffd76a"
  },
  invite_sent: {
    speaker: "John", text: "We saved you a seat! Luke, ring the welcome bell!",
    portrait: "img/saber_side.jpg", accent: "#ffd76a"
  },

  // Quest B
  qb_intro: {
    speaker: "Saber",
    text: "Whoa! Tom and Jerry are racing in circles! John, dig the snowy porch with your Snow Shovel to uncover Jerry's tracks!",
    portrait: "img/saber_closeup.jpg",
    accent: "#ffa63d"
  },
  qb_tracks_found: {
    speaker: "Saber",
    text: "I found milk! John, serve it at the table. Luke, hit the red lever!",
    portrait: "img/saber_side.jpg",
    accent: "#ffa63d"
  },
  qb_lever_popped: {
    speaker: "Saber",
    text: "The cheese chute is open! Luke, hit the table with a snowball!",
    portrait: "img/saber_side.jpg",
    accent: "#ffa63d"
  },
  qb_complete: {
    speaker: "Saber",
    text: "Friends again! But who left an invitation on that empty chair?",
    portrait: "img/saber_closeup.jpg",
    accent: "#ffd76a"
  },

  // Quest C
  qc_intro: {
    speaker: "Saber",
    text: "Luke, thaw a lantern. John, light its matching rune to build the bridge!",
    portrait: "img/saber_side.jpg",
    accent: "#52d6ff"
  },
  qc_ice_melted: {
    speaker: "Saber",
    text: "All three lanterns are warm! John, light the remaining rings!",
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
    text: "The real star! Luke can light it with a snowball, or walk up and claim it!",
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
    text: "All gears are turning! Luke, free the last sleigh locks!",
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
    text: "Nobody invited me! John, mark the clouds. Luke, pop the golden ones!",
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
    text: "Wait... you saved me a seat? Clear the last four clouds!",
    portrait: "img/saber_side.jpg",
    accent: "#6ce86a"
  },
  act5_combo3_ready: {
    speaker: "John & Luke",
    text: "We saved a place for you! Tap Combo 3 to light our tree!",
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
