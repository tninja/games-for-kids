import type {
  ActId,
  GrappleAnchor,
  UpgradeSpec,
  WalkableSurface,
  WeaponId,
  WeaponRackSpec,
  WeaponSpec,
  WorldCollider,
  ZoneId
} from "./types";

export const EYE_HEIGHT_HUMAN = 1.7;
export const EYE_HEIGHT_WOLF = 2.1;
export const PLAYER_RADIUS = 0.56;
export const PITCH_MIN = -0.78;
export const PITCH_MAX = 0.92;
export const VIEW_BLEND_DURATION = 0.22;
export const ADS_BLEND_DURATION = 0.16;

export interface ZoneBounds {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  spawnX: number;
  spawnZ: number;
  spawnYaw: number;
}

export const ZONE_BOUNDS: Record<ZoneId, ZoneBounds> = {
  prologue_1887: {
    minX: -14.5,
    maxX: 14.5,
    minZ: -14.5,
    maxZ: 14.5,
    spawnX: 0,
    spawnZ: 11.2,
    spawnYaw: 0
  },
  paris_notre_dame: {
    minX: -21.0,
    maxX: 21.0,
    minZ: -16.8,
    maxZ: 16.8,
    spawnX: 0,
    spawnZ: 10.8,
    spawnYaw: 0
  },
  vatican_sanctuary: {
    minX: -17.8,
    maxX: 17.8,
    minZ: -21.5,
    maxZ: 21.8,
    spawnX: 0,
    spawnZ: -3.0,
    spawnYaw: 0
  },
  transylvania_hub: {
    minX: -30.0,
    maxX: 30.0,
    minZ: -28.0,
    maxZ: 28.0,
    spawnX: 0,
    spawnZ: 14.0,
    spawnYaw: 0
  },
  windmill_lab: {
    minX: -25.0,
    maxX: 25.0,
    minZ: -25.0,
    maxZ: 25.0,
    spawnX: 0,
    spawnZ: 17.0,
    spawnYaw: 0
  },
  carriage_crypt: {
    minX: -29.0,
    maxX: 29.0,
    minZ: -15.5,
    maxZ: 15.5,
    spawnX: 0,
    spawnZ: 9.2,
    spawnYaw: 0
  },
  budapest_ballroom: {
    minX: -18.5,
    maxX: 18.5,
    minZ: -13.6,
    maxZ: 15.0,
    spawnX: 0,
    spawnZ: 11.5,
    spawnYaw: 0
  },
  castle_gallery: {
    minX: -28.0,
    maxX: 28.0,
    minZ: -24.0,
    maxZ: 24.0,
    spawnX: 0,
    spawnZ: 17.5,
    spawnYaw: 0
  },
  dracula_spire: {
    minX: -23.5,
    maxX: 23.5,
    minZ: -23.5,
    maxZ: 23.5,
    spawnX: 0,
    spawnZ: 15.0,
    spawnYaw: 0
  }
};

export const ACT_ORDER: readonly ActId[] = [
  "act0_paris",
  "vatican",
  "act1_village",
  "act2_windmill",
  "act3_carriage",
  "act3b_budapest",
  "act4_castle",
  "act5_spire"
];

// Act 0 Paris landmarks
export const PARIS_BELL_POS = { x: 0, y: 7.4, z: -13.0 };
export const PARIS_HYDE_LEDGE = { x: 0, y: 3.1, z: -13.2 };
export const PARIS_HYDE_ARENA_SPAWN = { x: 0, y: 0, z: -7.8 };

// Multi-tier walkable stone galleries, ramps, and belfry ledges for true 3D verticality!
export const WALKABLE_SURFACES: readonly WalkableSurface[] = [
  // West & East Notre-Dame Elevated Gargoyle Balconies (y = 3.1m) + South Stone Ramps (y = 0 -> 3.1m)
  { id: "paris_west_gallery", zone: "paris_notre_dame", minX: -19.8, maxX: -13.6, minZ: -11.5, maxZ: 6.5, startY: 3.1, endY: 3.1, rampAxis: "flat" },
  { id: "paris_west_ramp", zone: "paris_notre_dame", minX: -19.2, maxX: -14.2, minZ: 6.5, maxZ: 13.5, startY: 3.1, endY: 0.0, rampAxis: "z" },
  { id: "paris_east_gallery", zone: "paris_notre_dame", minX: 13.6, maxX: 19.8, minZ: -11.5, maxZ: 6.5, startY: 3.1, endY: 3.1, rampAxis: "flat" },
  { id: "paris_east_ramp", zone: "paris_notre_dame", minX: 14.2, maxX: 19.2, minZ: 6.5, maxZ: 13.5, startY: 3.1, endY: 0.0, rampAxis: "z" },
  // Elevated North Belfry Dais (y = 3.1m) + flanking stone stairways
  { id: "paris_belfry_deck", zone: "paris_notre_dame", minX: -7.0, maxX: 7.0, minZ: -16.6, maxZ: -12.4, startY: 3.1, endY: 3.1, rampAxis: "flat" },
  { id: "paris_belfry_stairs_w", zone: "paris_notre_dame", minX: -13.6, maxX: -7.0, minZ: -15.8, maxZ: -12.6, startY: 3.1, endY: 3.1, rampAxis: "flat" },
  { id: "paris_belfry_stairs_e", zone: "paris_notre_dame", minX: 7.0, maxX: 13.6, minZ: -15.8, maxZ: -12.6, startY: 3.1, endY: 3.1, rampAxis: "flat" },
  // Moving Midnight Stagecoach Roof Deck (y = 3.1m) + boarding ramp in Act 3 Gorge!
  { id: "carriage_roof_deck", zone: "carriage_crypt", minX: -3.5, maxX: 3.5, minZ: -2.0, maxZ: 2.0, startY: 3.1, endY: 3.1, rampAxis: "flat" },
  { id: "carriage_board_ramp", zone: "carriage_crypt", minX: -2.2, maxX: 2.2, minZ: 2.0, maxZ: 5.5, startY: 3.1, endY: 0.0, rampAxis: "z" },
  // 1887 Monochrome Burning Windmill 3-Tier Spiral Escape Tower (y = 0 -> 3.0m -> 6.0m -> 9.0m!)
  { id: "pro_ramp_1", zone: "prologue_1887", minX: -12.0, maxX: -7.5, minZ: -2.0, maxZ: 9.0, startY: 3.0, endY: 0.0, rampAxis: "z" },
  { id: "pro_deck_1", zone: "prologue_1887", minX: -13.0, maxX: -6.5, minZ: -11.0, maxZ: -2.0, startY: 3.0, endY: 3.0, rampAxis: "flat" },
  { id: "pro_ramp_2", zone: "prologue_1887", minX: -6.5, maxX: 6.5, minZ: -12.5, maxZ: -7.5, startY: 3.0, endY: 6.0, rampAxis: "x" },
  { id: "pro_deck_2", zone: "prologue_1887", minX: 6.5, maxX: 13.0, minZ: -11.5, maxZ: 3.5, startY: 6.0, endY: 6.0, rampAxis: "flat" },
  { id: "pro_ramp_3", zone: "prologue_1887", minX: -3.5, maxX: 6.5, minZ: -2.5, maxZ: 3.5, startY: 9.0, endY: 6.0, rampAxis: "x" },
  { id: "pro_deck_3", zone: "prologue_1887", minX: -6.0, maxX: 6.0, minZ: -12.5, maxZ: -2.5, startY: 9.0, endY: 9.0, rampAxis: "flat" }
];

export const PROLOGUE_ESCAPE_POS = { x: 0, y: 9.0, z: -9.5 };
export const PROLOGUE_GRAPPLE_ANCHORS: readonly GrappleAnchor[] = [
  { id: "pro_grapple_t1", zone: "prologue_1887", x: -9.5, y: 4.8, z: -6.0, landX: -9.5, landZ: -6.0, landY: 3.0 },
  { id: "pro_grapple_t2", zone: "prologue_1887", x: 9.5, y: 7.8, z: -4.0, landX: 9.5, landZ: -4.0, landY: 6.0 },
  { id: "pro_grapple_t3", zone: "prologue_1887", x: 0, y: 10.8, z: -7.5, landX: 0, landZ: -7.5, landY: 9.0 }
];

export const PARIS_GRAPPLE_ANCHORS: readonly GrappleAnchor[] = [
  { id: "grapple_nw", zone: "paris_notre_dame", x: -15.8, y: 5.4, z: -6.0, landX: -16.2, landZ: -5.5, landY: 3.1 },
  { id: "grapple_ne", zone: "paris_notre_dame", x: 15.8, y: 5.4, z: -6.0, landX: 16.2, landZ: -5.5, landY: 3.1 },
  { id: "grapple_sw", zone: "paris_notre_dame", x: -15.8, y: 5.2, z: 4.0, landX: -16.2, landZ: 3.5, landY: 3.1 },
  { id: "grapple_se", zone: "paris_notre_dame", x: 15.8, y: 5.2, z: 4.0, landX: 16.2, landZ: 3.5, landY: 3.1 },
  { id: "grapple_belfry", zone: "paris_notre_dame", x: 0, y: 6.4, z: -12.6, landX: 0, landZ: -14.2, landY: 3.1 }
];

export const PARIS_CRATE_SPAWNS: readonly { id: string; x: number; z: number }[] = [
  { id: "paris_crate_1", x: -4.6, z: 2.2 },
  { id: "paris_crate_2", x: 4.6, z: 2.2 },
  { id: "paris_crate_3", x: -12.2, z: -1.8 },
  { id: "paris_crate_4", x: 12.2, z: -1.8 }
];

// Physical 3D Collectible Sacred Relic Pedestals (explore & press [E] for +35 Essence + True Ending!)
export interface WorldRelicPedestal {
  key: "vaticanTornScroll" | "valeriousCrestShard" | "blessedRosarium";
  zone: ZoneId;
  x: number;
  z: number;
  accentHex: number;
}

export const WORLD_RELIC_PEDESTALS: readonly WorldRelicPedestal[] = [
  { key: "vaticanTornScroll", zone: "vatican_sanctuary", x: 8.2, z: -13.2, accentHex: 0xfacc15 },
  { key: "valeriousCrestShard", zone: "transylvania_hub", x: -13.2, z: -13.8, accentHex: 0xf43f5e },
  { key: "blessedRosarium", zone: "windmill_lab", x: -11.5, z: -15.5, accentHex: 0x38bdf8 }
];

// Vatican Sanctuary landmarks
export const VATICAN_CONFESSION_POS = { x: -6.2, z: -10.0 };
export const VATICAN_ALTAR_POS = { x: 0, z: -15.2 };
export const VATICAN_CARL_POS = { x: -4.8, z: 10.6 };
export const VATICAN_GARGOYLE_POS = { x: 0, y: 2.15, z: 19.2 };
export const VATICAN_DEPART_POS = { x: -8.6, z: 18.2 };

// Act 1 Transylvania Village Hub landmarks
export const VILLAGE_ANNA_POS = { x: 6.0, z: -4.0 };
export const VILLAGE_CARL_WORKSHOP_POS = { x: -10.0, z: 4.0 };
export const VILLAGE_COACH_POS = { x: 0, z: 19.5 };
export const VILLAGE_NORTH_GATE_POS = { x: 0, z: -24.0 };

export const VILLAGE_GRAPPLE_ANCHORS: readonly GrappleAnchor[] = [
  { id: "v_grapple_tavern", zone: "transylvania_hub", x: -15.5, y: 6.2, z: -6.0, landX: -12.0, landZ: -5.5 },
  { id: "v_grapple_cottage", zone: "transylvania_hub", x: 15.5, y: 6.0, z: -5.0, landX: 12.0, landZ: -4.5 },
  { id: "v_grapple_belltower", zone: "transylvania_hub", x: -14.0, y: 8.6, z: -16.0, landX: -10.5, landZ: -12.5 },
  { id: "v_grapple_manor", zone: "transylvania_hub", x: 14.0, y: 7.4, z: -16.0, landX: 10.5, landZ: -12.5 }
];

export const VILLAGE_CRATE_SPAWNS: readonly { id: string; x: number; z: number }[] = [
  { id: "village_crate_1", x: -6.4, z: 6.5 },
  { id: "village_crate_2", x: 6.8, z: 6.5 },
  { id: "village_crate_3", x: -10.5, z: -10.0 },
  { id: "village_crate_4", x: 10.5, z: -10.0 }
];

// Act 2 Frankenstein Windmill & Lab landmarks
export const WINDMILL_SWITCH_1_POS = { x: -7.5, z: -10.5 };
export const WINDMILL_SWITCH_2_POS = { x: 7.5, z: -10.5 };
export const WINDMILL_MONSTER_POS = { x: 0, z: -16.5 };
export const WINDMILL_EXIT_POS = { x: 0, z: 21.5 };
export const WINDMILL_CRATE_SPAWNS: readonly { id: string; x: number; z: number }[] = [
  { id: "windmill_crate_1", x: -6.2, z: 8.2 },
  { id: "windmill_crate_2", x: 6.2, z: 8.2 },
  { id: "windmill_crate_3", x: 0, z: -4.5 }
];

// Act 3 Midnight Carriage & Two-Coach Decoy Bridge landmarks
export const CARRIAGE_COACH_POS = { x: 0, z: 0 };
export const CARRIAGE_NITRO_POS = { x: 13.5, y: 2.2, z: -1.5 };
export const CARRIAGE_EXIT_POS = { x: 0, z: -12.8 };

// Act 3B Budapest Vampire Masquerade Mirror Ballroom landmarks
export const BUDAPEST_MIRROR_POS = { x: 0, y: 3.5, z: -14.8 };
export const BUDAPEST_EXIT_POS = { x: 0, z: 13.6 };

// Valerious Mural 3-Ring Latin Cipher Shrine inside Castle Gallery Entry
export const CASTLE_MURAL_POS = { x: -6.8, z: 17.5 };
export const CARRIAGE_CRATE_SPAWNS: readonly { id: string; x: number; z: number }[] = [
  { id: "carriage_crate_1", x: -8.5, z: 4.5 },
  { id: "carriage_crate_2", x: 8.5, z: 4.5 },
  { id: "carriage_crate_3", x: 0, z: -6.0 }
];

// Act 4 Ice Mirror Portal & Castle Gallery landmarks
export const CASTLE_PORTAL_POS = { x: 0, z: 21.0 };
export const CASTLE_COIL_POSITIONS: readonly { id: string; x: number; y: number; z: number }[] = [
  { id: "castle_coil_1", x: -14.0, y: 2.4, z: -4.0 },
  { id: "castle_coil_2", x: 14.0, y: 2.4, z: -4.0 },
  { id: "castle_coil_3", x: 0, y: 2.8, z: -16.5 }
];
export const CASTLE_SPIRE_GATE_POS = { x: 0, z: -21.2 };
export const CASTLE_CRATE_SPAWNS: readonly { id: string; x: number; z: number }[] = [
  { id: "castle_crate_1", x: -7.5, z: 10.0 },
  { id: "castle_crate_2", x: 7.5, z: 10.0 },
  { id: "castle_crate_3", x: 0, z: -6.5 }
];

// Act 5 Castle Dracula Moonlit Spire landmarks
export const SPIRE_DRACULA_SPAWN = { x: 0, y: 0, z: -10.0 };
export const SPIRE_CURE_PEDESTAL_POS = { x: 0, z: -18.5 };
export const SPIRE_ANNA_POS = { x: -3.2, z: -17.6 };
export const SPIRE_CARL_POS = { x: 3.2, z: -17.6 };
export const SPIRE_CURE_DURATION = 20.0;

export const WEAPON_RACKS: readonly WeaponRackSpec[] = [
  { weaponId: "revolvers", x: -8.8, z: 7.6, facingYaw: -Math.PI * 0.5 },
  { weaponId: "tojo_blades", x: -8.8, z: 12.6, facingYaw: -Math.PI * 0.5 },
  { weaponId: "gas_crossbow", x: 8.8, z: 7.6, facingYaw: Math.PI * 0.5 },
  { weaponId: "sunlight_bomb", x: 8.8, z: 12.6, facingYaw: Math.PI * 0.5 },
  { weaponId: "silver_stake", x: 8.8, z: 17.2, facingYaw: Math.PI * 0.5 }
];

export const WEAPON_ORDER: readonly WeaponId[] = [
  "revolvers",
  "tojo_blades",
  "gas_crossbow",
  "sunlight_bomb",
  "silver_stake"
];

export const WEAPON_SPECS: Record<WeaponId, WeaponSpec> = {
  revolvers: {
    id: "revolvers",
    phase1Playable: true,
    cadence: 0.28,
    range: 36,
    damage: [18, 24, 32],
    adsCritMult: 1.65,
    drumSize: 0,
    reloadTime: 0,
    projectileSpeed: 95,
    colorHex: 0xe2e8f0
  },
  tojo_blades: {
    id: "tojo_blades",
    phase1Playable: true,
    cadence: 0.68,
    range: 18,
    damage: [34, 45, 60],
    adsCritMult: 1.25,
    drumSize: 0,
    reloadTime: 0,
    projectileSpeed: 32,
    boomerang: true,
    colorHex: 0x93c5fd
  },
  gas_crossbow: {
    id: "gas_crossbow",
    phase1Playable: true,
    cadence: 0.13,
    range: 42,
    damage: [11, 15, 20],
    adsCritMult: 1.45,
    drumSize: 24,
    reloadTime: 1.3,
    projectileSpeed: 105,
    colorHex: 0xfde68a
  },
  sunlight_bomb: {
    id: "sunlight_bomb",
    phase1Playable: true,
    cadence: 3.2,
    range: 24,
    damage: [36, 48, 64],
    adsCritMult: 1.0,
    drumSize: 0,
    reloadTime: 0,
    projectileSpeed: 28,
    aoeRadius: [5.5, 6.8, 8.2],
    colorHex: 0xfef08a
  },
  silver_stake: {
    id: "silver_stake",
    phase1Playable: true,
    cadence: 1.05,
    range: 46,
    damage: [62, 82, 108],
    adsCritMult: 1.85,
    drumSize: 0,
    reloadTime: 0,
    projectileSpeed: 118,
    piercing: true,
    colorHex: 0xe0f2fe
  }
};

export const UPGRADE_SPECS: readonly UpgradeSpec[] = [
  { id: "silver_firepower", costs: [65, 130] },
  { id: "gadget_recharge", costs: [55, 115] },
  { id: "coat_ward", costs: [60, 120] },
  { id: "lunar_control", costs: [55, 110] }
];

export const WORLD_COLLIDERS: readonly WorldCollider[] = [
  // Paris Notre-Dame belfry roof pillars & north belfry ledge
  { id: "paris_pillar_nw", zone: "paris_notre_dame", minX: -9.4, maxX: -6.6, minZ: -7.4, maxZ: -4.6, height: 4.5 },
  { id: "paris_pillar_ne", zone: "paris_notre_dame", minX: 6.6, maxX: 9.4, minZ: -7.4, maxZ: -4.6, height: 4.5 },
  { id: "paris_pillar_sw", zone: "paris_notre_dame", minX: -9.4, maxX: -6.6, minZ: 4.6, maxZ: 7.4, height: 4.5 },
  { id: "paris_pillar_se", zone: "paris_notre_dame", minX: 6.6, maxX: 9.4, minZ: 4.6, maxZ: 7.4, height: 4.5 },
  { id: "paris_belfry_dais", zone: "paris_notre_dame", minX: -5.4, maxX: 5.4, minZ: -17.0, maxZ: -13.9, height: 3.1 },

  // Vatican Sanctuary Nave structures
  { id: "vatican_confession_booth", zone: "vatican_sanctuary", minX: -10.8, maxX: -7.7, minZ: -12.0, maxZ: -8.0, height: 3.4 },
  { id: "vatican_altar_block", zone: "vatican_sanctuary", minX: -3.4, maxX: 3.4, minZ: -19.2, maxZ: -16.8, height: 1.6 },
  { id: "vatican_col_nw", zone: "vatican_sanctuary", minX: -12.4, maxX: -10.0, minZ: -6.8, maxZ: -4.4, height: 8.0 },
  { id: "vatican_col_ne", zone: "vatican_sanctuary", minX: 10.0, maxX: 12.4, minZ: -6.8, maxZ: -4.4, height: 8.0 },
  { id: "vatican_col_sw", zone: "vatican_sanctuary", minX: -12.4, maxX: -10.0, minZ: -15.6, maxZ: -13.2, height: 8.0 },
  { id: "vatican_col_se", zone: "vatican_sanctuary", minX: 10.0, maxX: 12.4, minZ: -15.6, maxZ: -13.2, height: 8.0 },

  // Vatican dividing wall between Nave and Subterranean Secret Armory
  { id: "vatican_wall_left", zone: "vatican_sanctuary", minX: -18.5, maxX: -3.2, minZ: 2.5, maxZ: 4.3, height: 7.5 },
  { id: "vatican_wall_right", zone: "vatican_sanctuary", minX: 3.2, maxX: 18.5, minZ: 2.5, maxZ: 4.3, height: 7.5 },
  { id: "vatican_armory_gate", zone: "vatican_sanctuary", minX: -3.2, maxX: 3.2, minZ: 2.8, maxZ: 4.0, height: 4.6, armoryGate: true },

  // Armory side benches / pedestals
  { id: "vatican_rack_west", zone: "vatican_sanctuary", minX: -11.4, maxX: -9.8, minZ: 6.4, maxZ: 14.0, height: 2.0 },
  { id: "vatican_rack_east", zone: "vatican_sanctuary", minX: 9.8, maxX: 11.4, minZ: 6.4, maxZ: 18.6, height: 2.0 },

  // Act 1 Transylvania Village Square cottages, well & bell tower
  { id: "village_well", zone: "transylvania_hub", minX: -2.0, maxX: 2.0, minZ: -2.0, maxZ: 2.0, height: 1.5 },
  { id: "village_tavern_w", zone: "transylvania_hub", minX: -26.0, maxX: -16.0, minZ: -12.0, maxZ: 0.0, height: 7.5 },
  { id: "village_cottage_e", zone: "transylvania_hub", minX: 16.0, maxX: 26.0, minZ: -12.0, maxZ: 2.0, height: 7.0 },
  { id: "village_belltower_nw", zone: "transylvania_hub", minX: -22.0, maxX: -14.0, minZ: -24.0, maxZ: -16.0, height: 14.0 },
  { id: "village_manor_ne", zone: "transylvania_hub", minX: 14.0, maxX: 24.0, minZ: -24.0, maxZ: -16.0, height: 9.0 },

  // Act 2 Frankenstein Windmill & Lab Tesla pillars + central windmill tower base
  { id: "windmill_tower", zone: "windmill_lab", minX: -4.2, maxX: 4.2, minZ: -24.0, maxZ: -18.2, height: 15.0 },
  { id: "windmill_pillar_w", zone: "windmill_lab", minX: -14.0, maxX: -11.2, minZ: -2.0, maxZ: 0.8, height: 6.2 },
  { id: "windmill_pillar_e", zone: "windmill_lab", minX: 11.2, maxX: 14.0, minZ: -2.0, maxZ: 0.8, height: 6.2 },
  { id: "windmill_pillar_sw", zone: "windmill_lab", minX: -12.0, maxX: -9.4, minZ: 8.6, maxZ: 11.2, height: 4.5 },
  { id: "windmill_pillar_se", zone: "windmill_lab", minX: 9.4, maxX: 12.0, minZ: 8.6, maxZ: 11.2, height: 4.5 },

  // Act 3 Midnight Gorge & Armored Coach barricade
  { id: "carriage_coach_body", zone: "carriage_crypt", minX: -3.2, maxX: 3.2, minZ: -1.8, maxZ: 1.8, height: 3.2 },
  { id: "carriage_arch_w", zone: "carriage_crypt", minX: -17.0, maxX: -14.0, minZ: -4.5, maxZ: -1.5, height: 6.0 },
  { id: "carriage_arch_e", zone: "carriage_crypt", minX: 14.0, maxX: 17.0, minZ: -4.5, maxZ: -1.5, height: 6.0 },

  // Act 3B Budapest Masquerade Ballroom gilded columns
  { id: "ballroom_col_nw", zone: "budapest_ballroom", minX: -14.5, maxX: -12.5, minZ: -9.5, maxZ: -7.5, height: 9.0 },
  { id: "ballroom_col_ne", zone: "budapest_ballroom", minX: 12.5, maxX: 14.5, minZ: -9.5, maxZ: -7.5, height: 9.0 },
  { id: "ballroom_col_sw", zone: "budapest_ballroom", minX: -14.5, maxX: -12.5, minZ: 5.5, maxZ: 7.5, height: 9.0 },
  { id: "ballroom_col_se", zone: "budapest_ballroom", minX: 12.5, maxX: 14.5, minZ: 5.5, maxZ: 7.5, height: 9.0 },

  // Act 4 Castle Dracula Ice Gallery pillars
  { id: "castle_col_nw", zone: "castle_gallery", minX: -11.0, maxX: -8.4, minZ: -12.5, maxZ: -9.9, height: 9.5 },
  { id: "castle_col_ne", zone: "castle_gallery", minX: 8.4, maxX: 11.0, minZ: -12.5, maxZ: -9.9, height: 9.5 },
  { id: "castle_col_sw", zone: "castle_gallery", minX: -11.0, maxX: -8.4, minZ: 4.5, maxZ: 7.1, height: 9.5 },
  { id: "castle_col_se", zone: "castle_gallery", minX: 8.4, maxX: 11.0, minZ: 4.5, maxZ: 7.1, height: 9.5 },

  // Act 5 Castle Dracula Moonlit Spire 4 anti-clip gothic columns
  { id: "spire_col_nw", zone: "dracula_spire", minX: -11.5, maxX: -8.7, minZ: -10.5, maxZ: -7.7, height: 11.0 },
  { id: "spire_col_ne", zone: "dracula_spire", minX: 8.7, maxX: 11.5, minZ: -10.5, maxZ: -7.7, height: 11.0 },
  { id: "spire_col_sw", zone: "dracula_spire", minX: -11.5, maxX: -8.7, minZ: 6.7, maxZ: 9.5, height: 11.0 },
  { id: "spire_col_se", zone: "dracula_spire", minX: 8.7, maxX: 11.5, minZ: 6.7, maxZ: 9.5, height: 11.0 }
];

export function getActiveColliders(zone: ZoneId, armoryUnlocked: boolean): WorldCollider[] {
  const result: WorldCollider[] = [];
  for (const col of WORLD_COLLIDERS) {
    if (col.zone !== zone) continue;
    if (col.armoryGate && armoryUnlocked) continue;
    result.push(col);
  }
  return result;
}

export function clampToZoneBounds(zone: ZoneId, x: number, z: number, margin = 0): { x: number; z: number } {
  const b = ZONE_BOUNDS[zone];
  return {
    x: Math.max(b.minX + margin, Math.min(b.maxX - margin, x)),
    z: Math.max(b.minZ + margin, Math.min(b.maxZ - margin, z))
  };
}

export function getWalkableElevation(
  zone: ZoneId,
  x: number,
  z: number,
  currentY: number
): number {
  let bestY = 0;
  for (const s of WALKABLE_SURFACES) {
    if (s.zone !== zone) {
      continue;
    }
    if (x < s.minX || x > s.maxX || z < s.minZ || z > s.maxZ) {
      continue;
    }
    let surfY = s.startY;
    if (s.rampAxis === "x" && s.maxX > s.minX) {
      const t = (x - s.minX) / (s.maxX - s.minX);
      surfY = s.startY + (s.endY - s.startY) * t;
    } else if (s.rampAxis === "z" && s.maxZ > s.minZ) {
      const t = (z - s.minZ) / (s.maxZ - s.minZ);
      surfY = s.startY + (s.endY - s.startY) * t;
    }
    // Step up gently onto ramps/ledges within 1.15m of feet, or land from above
    if (surfY <= currentY + 1.15 && surfY > bestY) {
      bestY = surfY;
    }
  }
  return bestY;
}

export function resolveCircleWorldCollision(
  zone: ZoneId,
  x: number,
  z: number,
  radius: number,
  armoryUnlocked: boolean,
  entityY = 0
): { x: number; z: number } {
  let nx = x;
  let nz = z;
  const cols = getActiveColliders(zone, armoryUnlocked);

  for (let pass = 0; pass < 2; pass += 1) {
    for (const c of cols) {
      // Allow standing & traversing cleanly atop colliders when elevated above them
      if (entityY >= c.height - 0.35) {
        continue;
      }
      const closestX = Math.max(c.minX, Math.min(c.maxX, nx));
      const closestZ = Math.max(c.minZ, Math.min(c.maxZ, nz));
      const dx = nx - closestX;
      const dz = nz - closestZ;
      const distSq = dx * dx + dz * dz;
      if (distSq < radius * radius) {
        if (distSq > 1e-6) {
          const dist = Math.sqrt(distSq);
          const push = radius - dist;
          nx += (dx / dist) * push;
          nz += (dz / dist) * push;
        } else {
          const dl = Math.abs(nx - c.minX);
          const dr = Math.abs(c.maxX - nx);
          const dt = Math.abs(nz - c.minZ);
          const db = Math.abs(c.maxZ - nz);
          const m = Math.min(dl, dr, dt, db);
          if (m === dl) nx = c.minX - radius;
          else if (m === dr) nx = c.maxX + radius;
          else if (m === dt) nz = c.minZ - radius;
          else nz = c.maxZ + radius;
        }
      }
    }
  }

  return clampToZoneBounds(zone, nx, nz, radius);
}
