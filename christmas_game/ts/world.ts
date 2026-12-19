import type {
  CollectibleSnowflake,
  ColliderCircle,
  FireworkLauncher,
  GiftBoxItem,
  GiftSurpriseKind,
  GingerbreadMan,
  InteractiveTarget,
  JumpSpring,
  LandmarkSpec,
  MinecraftMob,
  PawprintNode,
  RangeTarget,
  SecretLetter,
  SleighChimney,
  SnowmanBuildPad,
  SonicRing,
  ZoneId
} from "./types";

export const VILLAGE_RADIUS = 66;
export const POLAR_TRAIN_RADIUS = 14.6;
export const ICE_RINK_X = -14.5;
export const ICE_RINK_Z = 26.5;
export const ICE_RINK_RADIUS = 7.8;
export const ICE_SLIDE_X = -11.5;
export const ICE_SLIDE_TOP_Z = -38.0;
export const ICE_SLIDE_BOT_Z = -19.0;
export const ICE_SLIDE_TOP_Y = 6.2;
export const FOSTER_CITY_X = 34.0;
export const FOSTER_CITY_Z = -34.0;
export const FOSTER_LAGOON_RADIUS = 13.5;
export const FOSTER_BRIDGE_HALF_LEN = 11.8;
export const FOSTER_BRIDGE_HALF_WIDTH = 2.4;
export const FOSTER_DOCK_X = 24.2;
export const FOSTER_DOCK_Z = -25.5;
export const FOSTER_PARK_X = 24.5;
export const FOSTER_PARK_Z = -42.5;
export const FOSTER_SAFEWAY_X = 43.9;
export const FOSTER_SAFEWAY_Z = -21.9;
export const FOSTER_SOCCER_X = 28.5;
export const FOSTER_SOCCER_Z = -52.5;
export const FOSTER_SCOREBOARD_X = 28.5;
export const FOSTER_SCOREBOARD_Z = -56.2;
export const CHURCH_X = -38.0;
export const CHURCH_Z = 36.0;
export const CHURCH_BELL_X = -37.2;
export const CHURCH_BELL_Z = 33.2;
export const CHURCH_FOOSBALL_X = -32.2;
export const CHURCH_FOOSBALL_Z = 30.8;
export const CHURCH_CANDLE_X = -34.2;
export const CHURCH_CANDLE_Z = 38.6;
export const CHURCH_CHOIR_X = -29.8;
export const CHURCH_CHOIR_Z = 36.4;
export const CHURCH_NATIVITY_X = -43.5;
export const CHURCH_NATIVITY_Z = 30.5;
export const RUDOLPH_CARROT_X = -30.2;
export const RUDOLPH_CARROT_Z = -26.8;
export const SANTA_WRAPPER_X = 7.4;
export const SANTA_WRAPPER_Z = -49.6;
export const CABIN_CATAPULT_X = 36.2;
export const CABIN_CATAPULT_Z = 5.4;
export const CABIN_MILK_X = 41.2;
export const CABIN_MILK_Z = 2.6;
export const SNOW_FORT_X = -17.5;
export const SNOW_FORT_Z = -9.5;
export const SNOW_FORT_RADIUS = 7.5;
export const JUKEBOX_X = -10.5;
export const JUKEBOX_Z = 10.5;
export const PUPPY_BOX_X = 3.8;
export const PUPPY_BOX_Z = 10.2;
export const JOHN_HOUSE_X = 20.0;
export const JOHN_HOUSE_Z = 13.0;
export const JOHN_HOUSE_ROOF_Y = 5.4;
export const JOHN_HOUSE_HALF_W = 4.6;
export const JOHN_HOUSE_HALF_D = 3.1;
export const JOHN_HOUSE_MAILBOX_X = 16.5;
export const JOHN_HOUSE_MAILBOX_Z = 17.6;
export const JOHN_HOUSE_TRASH_X = 23.6;
export const JOHN_HOUSE_TRASH_Z = 17.6;
export const JOHN_HOUSE_BAKERY_X = 22.1;
export const JOHN_HOUSE_BAKERY_Z = 12.2;
export const JOHN_HOUSE_CLOCK_X = 20.0;
export const JOHN_HOUSE_CLOCK_Z = 16.4;
export const JOHN_HOUSE_LADDER_X = 14.5;
export const JOHN_HOUSE_LADDER_Z = 13.8;
export const PENGUIN_ZOO_X = -14.5;
export const PENGUIN_ZOO_Z = 26.5;
export const PENGUIN_FISH_X = -20.2;
export const PENGUIN_FISH_Z = 27.6;
export const PENGUIN_SLIDE_X = -14.5;
export const PENGUIN_SLIDE_Z = 19.6;
export const PENGUIN_EASEL_X = -22.2;
export const PENGUIN_EASEL_Z = 23.6;
export const PENGUIN_ZOO_TARGETS: readonly { id: string; x: number; y: number; z: number }[] = [
  { id: "pz_target_1", x: -18.5, y: 2.3, z: 32.5 },
  { id: "pz_target_2", x: -14.5, y: 2.8, z: 34.0 },
  { id: "pz_target_3", x: -10.5, y: 2.3, z: 32.5 }
];

export function getJohnHouseRoofY(x: number, z: number, onRoof: boolean): number {
  if (!onRoof) return 0;
  if (
    Math.abs(x - JOHN_HOUSE_X) <= JOHN_HOUSE_HALF_W + 0.45 &&
    Math.abs(z - JOHN_HOUSE_Z) <= JOHN_HOUSE_HALF_D + 0.45
  ) {
    return JOHN_HOUSE_ROOF_Y;
  }
  return 0;
}

export function getFosterCityBridgeY(x: number, z: number): number {
  const dx = Math.abs(x - FOSTER_CITY_X);
  const dz = Math.abs(z - FOSTER_CITY_Z);
  if (dx <= FOSTER_BRIDGE_HALF_LEN && dz <= FOSTER_BRIDGE_HALF_WIDTH) {
    return Math.max(0, Math.cos((dx / FOSTER_BRIDGE_HALF_LEN) * (Math.PI / 2)) * 2.15);
  }
  return 0;
}

export const FIREWORK_LAUNCHERS: readonly FireworkLauncher[] = [
  { id: "fw_plaza", label: "Snowflake Plaza", x: -4.5, z: 9.8 },
  { id: "fw_seattle", label: "Seattle Waterfront", x: -5.5, z: 53.5 }
];

export const LANTERN_STANDS: readonly FireworkLauncher[] = [
  { id: "lantern_plaza", label: "Snowflake Village Plaza", x: 7.8, z: -8.6 },
  { id: "lantern_church", label: "Home of Christ Cupertino", x: -38.8, z: 27.2 }
];

export const SLEIGH_CHIMNEYS: readonly SleighChimney[] = [
  { id: "chim_japan", label: "Japan Pagoda Rooftop", x: Math.sin(0.6) * 34, z: Math.cos(0.6) * 34 },
  { id: "chim_cabin", label: "Cozy Cheese Cabin Chimney", x: Math.sin(1.6) * 34, z: Math.cos(1.6) * 34 },
  { id: "chim_foster", label: "Foster City Waterfront", x: Math.sin(2.6) * 34, z: Math.cos(2.6) * 34 },
  { id: "chim_jingle", label: "Jingle Bell Barn Chimney", x: Math.sin(3.65) * 34, z: Math.cos(3.65) * 34 },
  { id: "chim_mc", label: "Minecraft Snow Fort", x: Math.sin(4.7) * 34, z: Math.cos(4.7) * 34 },
  { id: "chim_church", label: "Home of Christ Courtyard", x: Math.sin(5.75) * 34, z: Math.cos(5.75) * 34 }
];
export const EYE_HEIGHT = 1.65;
export const PLAYER_RADIUS = 0.75;
export const MIN_PITCH = -0.32;
export const MAX_PITCH = 0.44;
export const AIM_ASSIST_CONE = 0.30;

// Mt. Grinch Peak summit battle arena bounds
export const GRINCH_ARENA_CENTER_X = 0;
export const GRINCH_ARENA_CENTER_Z = -94;
export const GRINCH_ARENA_RADIUS = 15;

export const LANDMARKS: readonly LandmarkSpec[] = [
  {
    id: "plaza",
    name: "Snowflake Village Plaza",
    subtitle: "Giant Family Christmas Tree",
    x: 0,
    z: 0,
    radius: 14,
    beaconColor: 0xffd76a,
    beaconHex: "#ffd76a",
    accent: "gold",
    hintText: "Look around the plaza! Follow my golden pawprints to rescue the 3 village ornaments.",
    greetingSpeaker: "Saber",
    greetingText: "ROAR-meow! Our family Christmas tree brightens with every ornament we bring home!",
    portraitImg: "img/christmas_tree.jpg"
  },
  {
    id: "jingle_square",
    name: "Jingle Bell Square",
    subtitle: "Rudolph & Christmas Hippo",
    x: -34,
    z: -22,
    radius: 15,
    beaconColor: 0xff4b5c,
    beaconHex: "#ff4b5c",
    accent: "red",
    hintText: "Head northwest to the red JINGLE BELLS arch! John scans 3 snow mounds, then Luke rings Bells 1, 2, 3.",
    greetingSpeaker: "Rudolph & Hippo",
    greetingText: "Welcome to Jingle Bell Square! Help us unearth and ring the 3 golden bells!",
    portraitImg: "img/rudolph_jingle.jpg"
  },
  {
    id: "cheese_cabin",
    name: "Cozy Cheese Cabin",
    subtitle: "Tom & Jerry's Snow Porch",
    x: 36,
    z: -4,
    radius: 15,
    beaconColor: 0xffa63d,
    beaconHex: "#ffa63d",
    accent: "amber",
    hintText: "Head east to the Cozy Cheese Cabin! John scans the porch tracks, Luke pops the lever, then share milk & cheese!",
    greetingSpeaker: "Tom & Jerry",
    greetingText: "Tom and Jerry are zooming around the cabin! Scan the porch to spot Jerry's tracks and the trap lever!",
    portraitImg: "img/saber_closeup.jpg"
  },
  {
    id: "ice_cavern",
    name: "Pokemon Japan - Crystal Cavern",
    subtitle: "Mt. Fuji, Torii Gate, Charmander, Jigglypuff & Mewtwo",
    x: 26,
    z: 32,
    radius: 16,
    beaconColor: 0x52d6ff,
    beaconHex: "#52d6ff",
    accent: "cyan",
    hintText: "Head southeast through the red Torii gate toward snowy Mt. Fuji to team up with Charmander, Jigglypuff, and Mewtwo!",
    greetingSpeaker: "Charmander",
    greetingText: "Char-char! Welcome to our snowy Mt. Fuji Japan sanctuary! Aim at the 3 frosted lanterns so my flame can thaw the icy wall!",
    portraitImg: "img/saber_side.jpg"
  },
  {
    id: "minecraft_park",
    name: "Minecraft Snowball Park",
    subtitle: "Steve, Creeper, Enderman & Friends",
    x: -24,
    z: 10,
    radius: 16,
    beaconColor: 0x4ade80,
    beaconHex: "#4ade80",
    accent: "green",
    hintText: "Look just west of the Giant Christmas Tree for the blocky green MINECRAFT SNOWBALL PARK! Hit them with snowballs!",
    greetingSpeaker: "Steve & Creeper",
    greetingText: "Welcome to Minecraft Snowball Park! Start the 30-second Snowball Challenge (press E) and score 10 hits to win the Golden Diamond Trophy!",
    portraitImg: "img/saber_closeup.jpg"
  },
  {
    id: "seattle_sonic",
    name: "Seattle Space Needle - Sonic Plaza",
    subtitle: "Sonic, Tails, Knuckles & Amy Rose",
    x: 0,
    z: 44,
    radius: 16,
    beaconColor: 0x38bdf8,
    beaconHex: "#38bdf8",
    accent: "cyan",
    hintText: "Head straight south past the Giant Tree to see Seattle's glowing Space Needle and race through Sonic's Golden Rings!",
    greetingSpeaker: "Sonic & Friends",
    greetingText: "Hey John and Luke! Welcome to snowy Seattle! Tails, Knuckles, Amy Rose, and I set up Golden Speed Rings around the Space Needle!",
    portraitImg: "img/saber_side.jpg"
  },
  {
    id: "foster_city",
    name: "Foster City, CA - Lagoon & Bridge",
    subtitle: "Famous Lagoon Lake, Arched Bridge & Bay Lights",
    x: 34,
    z: -34,
    radius: 17,
    beaconColor: 0x2dd4bf,
    beaconHex: "#2dd4bf",
    accent: "cyan",
    hintText: "Head northeast to sunny-starry Foster City, CA! Walk across the famous arched lagoon bridge, watch the holiday sailboats, and ring the bridge bell!",
    greetingSpeaker: "Saber",
    greetingText: "ROAR-meow! Welcome to Foster City, California! Walk right up onto the famous arched bridge over the sparkling lagoon and ring the harbor bell!",
    portraitImg: "img/saber_side.jpg"
  },
  {
    id: "church_cupertino",
    name: "Home of Christ Cupertino",
    subtitle: "Christmas Eve Sanctuary & Fellowship Foosball",
    x: CHURCH_X,
    z: CHURCH_Z,
    radius: 16,
    beaconColor: 0xffe082,
    beaconHex: "#ffe082",
    accent: "gold",
    hintText: "Head southwest to Home of Christ Cupertino! Ring the warm Christmas Eve church chimes and play a match at the Fellowship 3D Foosball Table!",
    greetingSpeaker: "Church Friends",
    greetingText: "Merry Christmas! Welcome to Home of Christ Cupertino! Walk to our Fellowship Foosball Table (press E) to play 3D Foosball or ring the Christmas chimes!",
    portraitImg: "img/christmas_tree.jpg"
  },
  {
    id: "john_painting_house",
    name: "John's Painting House",
    subtitle: "Pop-Up Art House, Rooftop & Secret Bakery",
    x: JOHN_HOUSE_X,
    z: JOHN_HOUSE_Z,
    radius: 12,
    beaconColor: 0xf97316,
    beaconHex: "#f97316",
    accent: "amber",
    hintText: "Head east-southeast to John's Painted Pop-Up House! Open the front flap, let John jump on the roof to throw snowballs, and let Luke bake bread inside!",
    greetingSpeaker: "John's Art House",
    greetingText: "Welcome to John's Painted House #2026! Open the hinged front wall to find the secret sunset snowman & bakery courtyard!",
    portraitImg: "img/john_house_front.jpg"
  },
  {
    id: "santas_workshop",
    name: "Santa's Workshop",
    subtitle: "Act 4: Toy Gears & Sleigh Launch",
    x: 0,
    z: -47,
    radius: 14,
    beaconColor: 0xff6f91,
    beaconHex: "#ff6f91",
    accent: "candy",
    hintText: "Head straight north to Santa's Workshop! Fix the 3 Toy Gears and 4 Sleigh Latches to fly to Mt. Grinch!",
    greetingSpeaker: "Santa",
    greetingText: "Ho, ho, ho! Bring back all 3 village ornaments to melt the blizzard gate and launch my sleigh!",
    portraitImg: "img/saber_side.jpg"
  },
  {
    id: "mt_grinch",
    name: "Mt. Grinch Peak",
    subtitle: "Act 5: Festive Cheer Showdown",
    x: 0,
    z: -102,
    radius: 18,
    beaconColor: 0x6ce86a,
    beaconHex: "#6ce86a",
    accent: "green",
    hintText: "Look high above Santa's Workshop - that green spotlight is Mt. Grinch Peak!",
    greetingSpeaker: "The Grinch",
    greetingText: "Pop my grumpy snow-clouds and unleash your Squad Combos to melt my grumpy snow fort!",
    portraitImg: "img/saber_closeup.jpg"
  }
];

export const LANDMARK_BY_ID: Record<ZoneId, LandmarkSpec> = LANDMARKS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<ZoneId, LandmarkSpec>
);

export const EXPLORABLE_VILLAGE_ZONES: readonly ZoneId[] = LANDMARKS.filter(
  (lm) => lm.id !== "mt_grinch"
).map((lm) => lm.id);

export const COLLIDERS: readonly ColliderCircle[] = [
  { id: "center_tree", x: 0, z: 0, radius: 4.1 },
  { id: "jingle_pillar_l", x: -30.5, z: -18.5, radius: 1.2 },
  { id: "jingle_pillar_r", x: -37.5, z: -25.5, radius: 1.2 },
  { id: "hippo_barn", x: -42.5, z: -25.5, radius: 3.4 },
  { id: "cheese_cabin_house", x: 43.5, z: -4, radius: 4.2 },
  { id: "cavern_crystal_l", x: 20.5, z: 36.5, radius: 2.0 },
  { id: "cavern_crystal_r", x: 32.5, z: 27.5, radius: 2.0 },
  { id: "santa_pillar_l", x: -5.2, z: -42, radius: 1.3 },
  { id: "santa_pillar_r", x: 5.2, z: -42, radius: 1.3 },
  { id: "santa_house", x: 0, z: -55, radius: 4.8 },
  // Minecraft Snowball Park blocky archway pillars & voxel fort
  { id: "mc_pillar_l", x: -16.5, z: 6.0, radius: 1.1 },
  { id: "mc_pillar_r", x: -16.5, z: 14.0, radius: 1.1 },
  { id: "mc_voxel_fort", x: -32.0, z: 10.0, radius: 3.4 },
  // Seattle Space Needle base tower
  { id: "space_needle_base", x: 0, z: 50.5, radius: 3.6 },
  // Home of Christ Cupertino sanctuary building
  { id: "church_sanctuary", x: -41.6, z: 39.6, radius: 4.8 }
];

export function createInitialSnowflakes(): CollectibleSnowflake[] {
  return [
    { id: "sf_plaza_n", zone: "plaza", x: 0, z: -11, y: 1.4, collected: false, revealed: true, hiddenUntilScan: false },
    { id: "sf_plaza_w", zone: "plaza", x: -11, z: -6, y: 1.4, collected: false, revealed: true, hiddenUntilScan: false },
    { id: "sf_jingle_1", zone: "jingle_square", x: -24, z: -16, y: 1.4, collected: false, revealed: true, hiddenUntilScan: false },
    { id: "sf_jingle_hidden", zone: "jingle_square", x: -35, z: -15, y: 1.35, collected: false, revealed: false, hiddenUntilScan: true },
    { id: "sf_cabin_1", zone: "cheese_cabin", x: 24, z: -3, y: 1.4, collected: false, revealed: true, hiddenUntilScan: false },
    { id: "sf_cabin_hidden", zone: "cheese_cabin", x: 33, z: 2.5, y: 1.35, collected: false, revealed: false, hiddenUntilScan: true },
    { id: "sf_cavern_1", zone: "ice_cavern", x: 18, z: 22, y: 1.4, collected: false, revealed: true, hiddenUntilScan: false },
    { id: "sf_santa_1", zone: "santas_workshop", x: 0, z: -33, y: 1.4, collected: false, revealed: true, hiddenUntilScan: false }
  ];
}

export function createInitialTargets(): InteractiveTarget[] {
  return [
    // Quest A
    { id: "qa_mound_1", zone: "jingle_square", questId: "jingle_bells", kind: "snow_mound", label: "Snow Mound 1", x: -29.5, y: 0.9, z: -16.5, radius: 1.4, visible: true, activated: false, revealed: true, pulseTimer: 0 },
    { id: "qa_mound_2", zone: "jingle_square", questId: "jingle_bells", kind: "snow_mound", label: "Snow Mound 2", x: -34.0, y: 0.9, z: -15.5, radius: 1.4, visible: true, activated: false, revealed: true, pulseTimer: 0 },
    { id: "qa_mound_3", zone: "jingle_square", questId: "jingle_bells", kind: "snow_mound", label: "Snow Mound 3", x: -37.5, y: 0.9, z: -19.5, radius: 1.4, visible: true, activated: false, revealed: true, pulseTimer: 0 },
    { id: "qa_bell_1", zone: "jingle_square", questId: "jingle_bells", kind: "bell", label: "Bell 1", orderIndex: 1, x: -31.8, y: 3.2, z: -19.8, radius: 1.35, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "qa_bell_2", zone: "jingle_square", questId: "jingle_bells", kind: "bell", label: "Bell 2", orderIndex: 2, x: -34.0, y: 3.7, z: -22.0, radius: 1.35, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "qa_bell_3", zone: "jingle_square", questId: "jingle_bells", kind: "bell", label: "Bell 3", orderIndex: 3, x: -36.2, y: 3.2, z: -24.2, radius: 1.35, visible: false, activated: false, revealed: false, pulseTimer: 0 },

    // Quest B
    { id: "qb_track_1", zone: "cheese_cabin", questId: "tom_jerry", kind: "porch_track", label: "Jerry's Track 1", x: 33.5, y: 0.8, z: -7.5, radius: 1.5, visible: true, activated: false, revealed: true, pulseTimer: 0 },
    { id: "qb_track_2", zone: "cheese_cabin", questId: "tom_jerry", kind: "porch_track", label: "Jerry's Track 2", x: 34.5, y: 0.8, z: -0.5, radius: 1.5, visible: true, activated: false, revealed: true, pulseTimer: 0 },
    { id: "qb_lever", zone: "cheese_cabin", questId: "tom_jerry", kind: "trap_lever", label: "Candy-Cane Trap Lever", x: 38.2, y: 2.3, z: -8.2, radius: 1.45, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "qb_peace_table", zone: "cheese_cabin", questId: "tom_jerry", kind: "peace_table", label: "Milk & Cheese Peace Table", x: 36.8, y: 1.3, z: -3.5, radius: 1.7, visible: false, activated: false, revealed: false, pulseTimer: 0 },

    // Quest C
    { id: "qc_lantern_1", zone: "ice_cavern", questId: "pokemon_cavern", kind: "frosted_lantern", label: "Frosted Lantern 1", x: 21.5, y: 2.3, z: 28.5, radius: 1.4, visible: true, activated: false, revealed: true, pulseTimer: 0 },
    { id: "qc_lantern_2", zone: "ice_cavern", questId: "pokemon_cavern", kind: "frosted_lantern", label: "Frosted Lantern 2", x: 25.5, y: 2.6, z: 26.5, radius: 1.4, visible: true, activated: false, revealed: true, pulseTimer: 0 },
    { id: "qc_lantern_3", zone: "ice_cavern", questId: "pokemon_cavern", kind: "frosted_lantern", label: "Frosted Lantern 3", x: 29.5, y: 2.3, z: 28.5, radius: 1.4, visible: true, activated: false, revealed: true, pulseTimer: 0 },
    { id: "qc_rune_1", zone: "ice_cavern", questId: "pokemon_cavern", kind: "music_rune", label: "Music Rune 1", x: 22.8, y: 2.0, z: 33.0, radius: 1.45, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "qc_rune_2", zone: "ice_cavern", questId: "pokemon_cavern", kind: "music_rune", label: "Music Rune 2", x: 26.0, y: 2.4, z: 34.5, radius: 1.45, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "qc_rune_3", zone: "ice_cavern", questId: "pokemon_cavern", kind: "music_rune", label: "Music Rune 3", x: 29.2, y: 2.0, z: 33.0, radius: 1.45, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "qc_star_decoy_1", zone: "ice_cavern", questId: "pokemon_cavern", kind: "star_pedestal", label: "Left Star Pedestal", isRealStar: false, x: 23.0, y: 1.9, z: 40.5, radius: 1.5, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "qc_star_real", zone: "ice_cavern", questId: "pokemon_cavern", kind: "star_pedestal", label: "Center Star Pedestal", isRealStar: true, x: 26.5, y: 2.1, z: 42.0, radius: 1.5, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "qc_star_decoy_2", zone: "ice_cavern", questId: "pokemon_cavern", kind: "star_pedestal", label: "Right Star Pedestal", isRealStar: false, x: 30.0, y: 1.9, z: 40.5, radius: 1.5, visible: false, activated: false, revealed: false, pulseTimer: 0 },

    // Act 4: Santa's Workshop (3 Toy-Conveyor Gear Pillars -> 4 Frosted Sleigh Latches)
    { id: "a4_gear_1", zone: "santas_workshop", questId: "act4", kind: "toy_gear", label: "Tree Gear", x: -4.2, y: 1.9, z: -46.5, radius: 1.4, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "a4_gear_2", zone: "santas_workshop", questId: "act4", kind: "toy_gear", label: "Star Gear", x: 0.0, y: 1.9, z: -48.2, radius: 1.4, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "a4_gear_3", zone: "santas_workshop", questId: "act4", kind: "toy_gear", label: "Bell Gear", x: 4.2, y: 1.9, z: -46.5, radius: 1.4, visible: false, activated: false, revealed: false, pulseTimer: 0 },

    { id: "a4_latch_1", zone: "santas_workshop", questId: "act4", kind: "sleigh_latch", label: "Sleigh Latch 1", x: -3.2, y: 2.2, z: -45.2, radius: 1.35, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "a4_latch_2", zone: "santas_workshop", questId: "act4", kind: "sleigh_latch", label: "Sleigh Latch 2", x: -1.1, y: 2.6, z: -46.0, radius: 1.35, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "a4_latch_3", zone: "santas_workshop", questId: "act4", kind: "sleigh_latch", label: "Sleigh Latch 3", x: 1.1, y: 2.6, z: -46.0, radius: 1.35, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "a4_latch_4", zone: "santas_workshop", questId: "act4", kind: "sleigh_latch", label: "Sleigh Latch 4", x: 3.2, y: 2.2, z: -45.2, radius: 1.35, visible: false, activated: false, revealed: false, pulseTimer: 0 },

    // Act 5: Mt. Grinch Peak Festive Cheer Showdown targets
    { id: "a5_cloud_1", zone: "mt_grinch", questId: "act5", kind: "grinch_cloud", label: "Grumpy Cloud 1", x: -6.2, y: 3.3, z: -102.5, baseX: -6.2, baseY: 3.3, baseZ: -102.5, radius: 1.65, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "a5_cloud_2", zone: "mt_grinch", questId: "act5", kind: "grinch_cloud", label: "Grumpy Cloud 2", x: -2.2, y: 4.3, z: -103.6, baseX: -2.2, baseY: 4.3, baseZ: -103.6, radius: 1.65, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "a5_cloud_3", zone: "mt_grinch", questId: "act5", kind: "grinch_cloud", label: "Grumpy Cloud 3", x: 6.2, y: 3.3, z: -102.5, baseX: 6.2, baseY: 3.3, baseZ: -102.5, radius: 1.65, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "a5_cloud_4", zone: "mt_grinch", questId: "act5", kind: "grinch_cloud", label: "Grumpy Cloud 4", x: 2.2, y: 2.9, z: -101.8, baseX: 2.2, baseY: 2.9, baseZ: -101.8, radius: 1.65, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "a5_invite", zone: "mt_grinch", questId: "act5", kind: "invitation", label: "Lost invitation", x: -1.8, y: 1.8, z: -100, radius: 1.6, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "a5_welcome", zone: "mt_grinch", questId: "act5", kind: "welcome_bell", label: "Welcome bell", x: 1.8, y: 3, z: -100, radius: 1.7, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "a5_cannon", zone: "mt_grinch", questId: "act5", kind: "grinch_cannon", label: "Sneaky Snow-Cannon", x: 3.6, y: 2.2, z: -101.2, radius: 1.85, visible: false, activated: false, revealed: false, pulseTimer: 0 }
  ];
}

export function createInitialMinecraftMobs(): MinecraftMob[] {
  return [
    {
      id: "mc_creeper",
      name: "Creeper",
      homeX: -14.0,
      homeZ: 4.5,
      x: -14.0,
      z: 4.5,
      yaw: 0.9,
      patrolRadius: 2.8,
      speed: 1.05,
      phase: 0.2,
      radius: 1.2,
      hitTimer: 0,
      knockVx: 0,
      knockVz: 0,
      hitCount: 0,
      burstColor: 0x4ade80,
      reactionLine: "POOF! Creeper exploded into harmless Christmas confetti!"
    },
    {
      id: "mc_steve",
      name: "Steve",
      homeX: -20.5,
      homeZ: 6.5,
      x: -20.5,
      z: 6.5,
      yaw: 1.2,
      patrolRadius: 3.2,
      speed: 1.15,
      phase: 1.4,
      radius: 1.2,
      hitTimer: 0,
      knockVx: 0,
      knockVz: 0,
      hitCount: 0,
      burstColor: 0x38bdf8,
      reactionLine: "BONK! Steve got hit right in his blocky helmet!"
    },
    {
      id: "mc_enderman",
      name: "Enderman",
      homeX: -25.0,
      homeZ: 3.0,
      x: -25.0,
      z: 3.0,
      yaw: 0.8,
      patrolRadius: 3.6,
      speed: 0.9,
      phase: 2.3,
      radius: 1.3,
      hitTimer: 0,
      knockVx: 0,
      knockVz: 0,
      hitCount: 0,
      burstColor: 0xd946ef,
      reactionLine: "ZAP! Enderman giggled and teleported with his gift block!"
    },
    {
      id: "mc_snow_golem",
      name: "Pumpkin Golem",
      homeX: -23.5,
      homeZ: 14.5,
      x: -23.5,
      z: 14.5,
      yaw: 0.5,
      patrolRadius: 3.0,
      speed: 1.0,
      phase: 3.5,
      radius: 1.25,
      hitTimer: 0,
      knockVx: 0,
      knockVz: 0,
      hitCount: 0,
      burstColor: 0xfb923c,
      reactionLine: "SPLAT! Pumpkin Snow Golem loves trading snowballs!"
    },
    {
      id: "mc_zombie",
      name: "Santa Zombie",
      homeX: -28.0,
      homeZ: 10.5,
      x: -28.0,
      z: 10.5,
      yaw: 1.3,
      patrolRadius: 3.4,
      speed: 1.35,
      phase: 4.7,
      radius: 1.2,
      hitTimer: 0,
      knockVx: 0,
      knockVz: 0,
      hitCount: 0,
      burstColor: 0x86efac,
      reactionLine: "BONK! Santa Zombie's holiday hat spun right around!"
    },
    {
      id: "mc_skeleton",
      name: "Skeleton",
      homeX: -19.0,
      homeZ: 16.5,
      x: -19.0,
      z: 16.5,
      yaw: 0.4,
      patrolRadius: 3.2,
      speed: 1.1,
      phase: 5.5,
      radius: 1.2,
      hitTimer: 0,
      knockVx: 0,
      knockVz: 0,
      hitCount: 0,
      burstColor: 0xe2e8f0,
      reactionLine: "CLATTER! Skeleton did a silly snowball spin!"
    }
  ];
}

export function createInitialSecretLetters(): SecretLetter[] {
  return [
    {
      id: "letter_1",
      title: "Secret Christmas Letter #1",
      message:
        "Dear John & Luke: You two are the bravest, kindest brother team ever! Keep looking out for each other!",
      zone: "plaza",
      x: -9.5,
      z: -12.5,
      found: false
    },
    {
      id: "letter_2",
      title: "Secret Christmas Letter #2",
      message:
        "May 2026 bring endless giggles, snowy adventures, and cozy family memories around our Christmas tree!",
      zone: "cheese_cabin",
      x: 28.0,
      z: -13.5,
      found: false
    },
    {
      id: "letter_3",
      title: "Secret Christmas Letter #3",
      message:
        "Merry Christmas 2026, John & Luke! Dream big, stay curious, and keep spreading joy everywhere you go!",
      zone: "seattle_sonic",
      x: 11.5,
      z: 41.0,
      found: false
    }
  ];
}

export function createInitialSonicRings(): SonicRing[] {
  return [
    { id: "ring_1", x: 0, y: 1.5, z: 33.0, collected: false, respawnTimer: 0 },
    { id: "ring_2", x: -6.5, y: 1.5, z: 39.5, collected: false, respawnTimer: 0 },
    { id: "ring_3", x: 6.5, y: 1.5, z: 39.5, collected: false, respawnTimer: 0 },
    { id: "ring_4", x: -8.5, y: 1.5, z: 47.0, collected: false, respawnTimer: 0 },
    { id: "ring_5", x: 8.5, y: 1.5, z: 47.0, collected: false, respawnTimer: 0 },
    { id: "ring_6", x: 0, y: 1.5, z: 56.5, collected: false, respawnTimer: 0 }
  ];
}

export function createInitialJumpSprings(): JumpSpring[] {
  return [
    { id: "spring_seattle_west", x: -10.5, z: 46.0, zone: "seattle_sonic", bounceTimer: 0 },
    { id: "spring_seattle_east", x: 10.5, z: 46.0, zone: "seattle_sonic", bounceTimer: 0 },
    { id: "spring_plaza_east", x: 8.8, z: 13.5, zone: "plaza", bounceTimer: 0 }
  ];
}

export function createInitialSnowmanPads(): SnowmanBuildPad[] {
  return [
    { id: "sm_pad_plaza", x: -8.8, z: 13.5, zone: "plaza", stage: 0 },
    { id: "sm_pad_cabin", x: 33.5, z: -10.0, zone: "cheese_cabin", stage: 0 },
    { id: "sm_pad_seattle", x: -9.2, z: 37.5, zone: "seattle_sonic", stage: 0 }
  ];
}

export function createInitialGiftBoxes(): GiftBoxItem[] {
  const colors = [0xd92638, 0x2b8a3e, 0x2b6cb0, 0xe89b1e, 0x9b5de5, 0xff5c8a, 0x0ea5e9, 0x16a34a];
  const surprises: GiftSurpriseKind[] = [
    "candy_boost",
    "giant_fireworks",
    "rainbow_snow",
    "giggle_jingle"
  ];
  const boxes: GiftBoxItem[] = [];
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2 + 0.35;
    const dist = 5.05 + (i % 2) * 0.45;
    boxes.push({
      id: `gift_${i + 1}`,
      x: Math.cos(a) * dist,
      z: Math.sin(a) * dist,
      angle: a,
      width: 0.72 + (i % 3) * 0.14,
      height: 0.62 + (i % 2) * 0.22,
      color: colors[i % colors.length],
      surprise: surprises[i % surprises.length],
      opened: false,
      openAnim: 0
    });
  }
  return boxes;
}

export function createInitialRangeTargets(): RangeTarget[] {
  return [
    {
      id: "range_target_1",
      baseX: 19.2,
      baseY: 1.9,
      baseZ: -13.0,
      x: 19.2,
      y: 1.9,
      z: -13.0,
      slideAmp: 1.8,
      slideSpeed: 1.4,
      phase: 0,
      radius: 0.95,
      spinTimer: 0
    },
    {
      id: "range_target_2",
      baseX: 19.2,
      baseY: 2.85,
      baseZ: -10.0,
      x: 19.2,
      y: 2.85,
      z: -10.0,
      slideAmp: 2.3,
      slideSpeed: 2.0,
      phase: 1.7,
      radius: 0.95,
      spinTimer: 0
    },
    {
      id: "range_target_3",
      baseX: 19.2,
      baseY: 2.05,
      baseZ: -7.0,
      x: 19.2,
      y: 2.05,
      z: -7.0,
      slideAmp: 1.9,
      slideSpeed: 1.65,
      phase: 3.3,
      radius: 0.95,
      spinTimer: 0
    }
  ];
}

export function createInitialGingerbreadMen(): GingerbreadMan[] {
  return [
    {
      id: "gb_seattle",
      label: "Seattle Space Needle",
      zone: "seattle_sonic",
      x: 10.5,
      z: 52.0,
      found: false
    },
    {
      id: "gb_japan",
      label: "Mt. Fuji Japan Sanctuary",
      zone: "ice_cavern",
      x: 32.0,
      z: 35.5,
      found: false
    },
    {
      id: "gb_minecraft",
      label: "Minecraft Snowball Park",
      zone: "minecraft_park",
      x: -28.5,
      z: 5.5,
      found: false
    },
    {
      id: "gb_cabin",
      label: "Cozy Cheese Cabin",
      zone: "cheese_cabin",
      x: 37.5,
      z: -10.5,
      found: false
    },
    {
      id: "gb_workshop",
      label: "Santa's Workshop",
      zone: "santas_workshop",
      x: -7.5,
      z: -49.5,
      found: false
    }
  ];
}

export function buildPawprintTrail(targetZone: ZoneId): PawprintNode[] {
  const landmark = LANDMARK_BY_ID[targetZone];
  const startX = 0;
  const startZ = 8;
  const dx = landmark.x - startX;
  const dz = landmark.z - startZ;
  const dist = Math.hypot(dx, dz);
  if (dist < 4) return [];

  const steps = Math.max(4, Math.min(12, Math.floor(dist / 3.8)));
  const nodes: PawprintNode[] = [];
  const angle = Math.atan2(dx, dz);

  for (let i = 1; i < steps; i += 1) {
    const t = i / steps;
    const curveOffset = Math.sin(t * Math.PI) * (landmark.x >= 0 ? 5.2 : -5.2);
    const perpX = -dz / dist;
    const perpZ = dx / dist;
    const x = startX + dx * t + perpX * curveOffset;
    const z = startZ + dz * t + perpZ * curveOffset;
    nodes.push({ x, z, angle, zone: targetZone });
  }
  return nodes;
}
