import type {
  CollectibleSnowflake,
  ColliderCircle,
  InteractiveTarget,
  LandmarkSpec,
  PawprintNode,
  ZoneId
} from "./types";

export const VILLAGE_RADIUS = 66;
export const EYE_HEIGHT = 1.65;
export const PLAYER_RADIUS = 0.75;
export const MIN_PITCH = -0.32;
export const MAX_PITCH = 0.42;
export const AIM_ASSIST_CONE = 0.28;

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
    name: "Crystal Ice Cavern",
    subtitle: "Charmander, Jigglypuff & Mewtwo",
    x: 26,
    z: 32,
    radius: 16,
    beaconColor: 0x52d6ff,
    beaconHex: "#52d6ff",
    accent: "cyan",
    hintText: "Head southeast to the blue Crystal Ice Cavern! Team up with Charmander, Jigglypuff, and Mewtwo!",
    greetingSpeaker: "Charmander",
    greetingText: "Char-char! Aim at the 3 frosted lanterns so my flame can thaw the icy wall!",
    portraitImg: "img/saber_side.jpg"
  },
  {
    id: "santas_workshop",
    name: "Santa's Workshop Gate",
    subtitle: "Candy-Cane North Arch",
    x: 0,
    z: -44,
    radius: 13,
    beaconColor: 0xff6f91,
    beaconHex: "#ff6f91",
    accent: "candy",
    hintText: "Head straight north to Santa's Workshop Gate! It opens as soon as all 3 village ornaments shine on our tree!",
    greetingSpeaker: "Santa",
    greetingText: "Ho, ho, ho! Bring back all 3 village ornaments to melt the blizzard gate and start Act 4!",
    portraitImg: "img/saber_side.jpg"
  },
  {
    id: "mt_grinch",
    name: "Mt. Grinch Peak",
    subtitle: "Distant Emerald Summit",
    x: 0,
    z: -78,
    radius: 10,
    beaconColor: 0x6ce86a,
    beaconHex: "#6ce86a",
    accent: "green",
    hintText: "Look high above Santa's Workshop—that green spotlight is Mt. Grinch Peak!",
    greetingSpeaker: "Saber",
    greetingText: "Once Santa's sleigh is ready, we will fly up to Mt. Grinch Peak and melt his grumpy heart!",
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
  { id: "santa_house", x: 0, z: -52, radius: 4.8 }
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
    // Quest A: 3 buried snow mounds (John scans) -> 3 hanging golden bells (Luke rings 1->2->3)
    { id: "qa_mound_1", zone: "jingle_square", questId: "jingle_bells", kind: "snow_mound", label: "Snow Mound 1", x: -29.5, y: 0.9, z: -16.5, radius: 1.4, visible: true, activated: false, revealed: true, pulseTimer: 0 },
    { id: "qa_mound_2", zone: "jingle_square", questId: "jingle_bells", kind: "snow_mound", label: "Snow Mound 2", x: -34.0, y: 0.9, z: -15.5, radius: 1.4, visible: true, activated: false, revealed: true, pulseTimer: 0 },
    { id: "qa_mound_3", zone: "jingle_square", questId: "jingle_bells", kind: "snow_mound", label: "Snow Mound 3", x: -37.5, y: 0.9, z: -19.5, radius: 1.4, visible: true, activated: false, revealed: true, pulseTimer: 0 },

    { id: "qa_bell_1", zone: "jingle_square", questId: "jingle_bells", kind: "bell", label: "Bell 1", orderIndex: 1, x: -31.8, y: 3.2, z: -19.8, radius: 1.35, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "qa_bell_2", zone: "jingle_square", questId: "jingle_bells", kind: "bell", label: "Bell 2", orderIndex: 2, x: -34.0, y: 3.7, z: -22.0, radius: 1.35, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "qa_bell_3", zone: "jingle_square", questId: "jingle_bells", kind: "bell", label: "Bell 3", orderIndex: 3, x: -36.2, y: 3.2, z: -24.2, radius: 1.35, visible: false, activated: false, revealed: false, pulseTimer: 0 },

    // Quest B: 2 porch tracks (John scans) -> candy-cane lever (Luke pops) -> Peace Table (Interact/Action)
    { id: "qb_track_1", zone: "cheese_cabin", questId: "tom_jerry", kind: "porch_track", label: "Jerry's Track 1", x: 33.5, y: 0.8, z: -7.5, radius: 1.5, visible: true, activated: false, revealed: true, pulseTimer: 0 },
    { id: "qb_track_2", zone: "cheese_cabin", questId: "tom_jerry", kind: "porch_track", label: "Jerry's Track 2", x: 34.5, y: 0.8, z: -0.5, radius: 1.5, visible: true, activated: false, revealed: true, pulseTimer: 0 },
    { id: "qb_lever", zone: "cheese_cabin", questId: "tom_jerry", kind: "trap_lever", label: "Candy-Cane Trap Lever", x: 38.2, y: 2.3, z: -8.2, radius: 1.45, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "qb_peace_table", zone: "cheese_cabin", questId: "tom_jerry", kind: "peace_table", label: "Milk & Cheese Peace Table", x: 36.8, y: 1.3, z: -3.5, radius: 1.7, visible: false, activated: false, revealed: false, pulseTimer: 0 },

    // Quest C: 3 frosted lanterns (Luke/Charmander) -> 3 music runes (John/Jigglypuff) -> 3 Star Pedestals (John/Mewtwo)
    { id: "qc_lantern_1", zone: "ice_cavern", questId: "pokemon_cavern", kind: "frosted_lantern", label: "Frosted Lantern 1", x: 21.5, y: 2.3, z: 28.5, radius: 1.4, visible: true, activated: false, revealed: true, pulseTimer: 0 },
    { id: "qc_lantern_2", zone: "ice_cavern", questId: "pokemon_cavern", kind: "frosted_lantern", label: "Frosted Lantern 2", x: 25.5, y: 2.6, z: 26.5, radius: 1.4, visible: true, activated: false, revealed: true, pulseTimer: 0 },
    { id: "qc_lantern_3", zone: "ice_cavern", questId: "pokemon_cavern", kind: "frosted_lantern", label: "Frosted Lantern 3", x: 29.5, y: 2.3, z: 28.5, radius: 1.4, visible: true, activated: false, revealed: true, pulseTimer: 0 },

    { id: "qc_rune_1", zone: "ice_cavern", questId: "pokemon_cavern", kind: "music_rune", label: "Music Rune 1", x: 22.8, y: 2.0, z: 33.0, radius: 1.45, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "qc_rune_2", zone: "ice_cavern", questId: "pokemon_cavern", kind: "music_rune", label: "Music Rune 2", x: 26.0, y: 2.4, z: 34.5, radius: 1.45, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "qc_rune_3", zone: "ice_cavern", questId: "pokemon_cavern", kind: "music_rune", label: "Music Rune 3", x: 29.2, y: 2.0, z: 33.0, radius: 1.45, visible: false, activated: false, revealed: false, pulseTimer: 0 },

    { id: "qc_star_decoy_1", zone: "ice_cavern", questId: "pokemon_cavern", kind: "star_pedestal", label: "Left Star Pedestal", isRealStar: false, x: 23.0, y: 1.9, z: 40.5, radius: 1.5, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "qc_star_real", zone: "ice_cavern", questId: "pokemon_cavern", kind: "star_pedestal", label: "Center Star Pedestal", isRealStar: true, x: 26.5, y: 2.1, z: 42.0, radius: 1.5, visible: false, activated: false, revealed: false, pulseTimer: 0 },
    { id: "qc_star_decoy_2", zone: "ice_cavern", questId: "pokemon_cavern", kind: "star_pedestal", label: "Right Star Pedestal", isRealStar: false, x: 30.0, y: 1.9, z: 40.5, radius: 1.5, visible: false, activated: false, revealed: false, pulseTimer: 0 }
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
