import type {
  GrappleAnchor,
  UpgradeSpec,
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
  }
};

export const PARIS_BELL_POS = { x: 0, y: 7.4, z: -13.0 };
export const PARIS_HYDE_LEDGE = { x: 0, y: 3.1, z: -13.2 };
export const PARIS_HYDE_ARENA_SPAWN = { x: 0, y: 0, z: -7.8 };

export const PARIS_GRAPPLE_ANCHORS: readonly GrappleAnchor[] = [
  { id: "grapple_nw", zone: "paris_notre_dame", x: -8.0, y: 5.2, z: -6.0, landX: -5.4, landZ: -4.2 },
  { id: "grapple_ne", zone: "paris_notre_dame", x: 8.0, y: 5.2, z: -6.0, landX: 5.4, landZ: -4.2 },
  { id: "grapple_sw", zone: "paris_notre_dame", x: -8.0, y: 5.2, z: 6.0, landX: -5.4, landZ: 4.2 },
  { id: "grapple_se", zone: "paris_notre_dame", x: 8.0, y: 5.2, z: 6.0, landX: 5.4, landZ: 4.2 },
  { id: "grapple_belfry", zone: "paris_notre_dame", x: 0, y: 6.4, z: -12.6, landX: 0, landZ: -10.4 }
];

export const PARIS_CRATE_SPAWNS: readonly { id: string; x: number; z: number }[] = [
  { id: "paris_crate_1", x: -4.6, z: 2.2 },
  { id: "paris_crate_2", x: 4.6, z: 2.2 },
  { id: "paris_crate_3", x: -12.2, z: -1.8 },
  { id: "paris_crate_4", x: 12.2, z: -1.8 }
];

export const VATICAN_CONFESSION_POS = { x: -6.2, z: -10.0 };
export const VATICAN_ALTAR_POS = { x: 0, z: -15.2 };
export const VATICAN_CARL_POS = { x: -4.8, z: 10.6 };
export const VATICAN_GARGOYLE_POS = { x: 0, y: 2.15, z: 19.2 };
export const VATICAN_DEPART_POS = { x: -8.6, z: 18.2 };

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
    range: 40,
    damage: [11, 15, 20],
    adsCritMult: 1.45,
    drumSize: 24,
    reloadTime: 1.3,
    projectileSpeed: 105,
    colorHex: 0xfde68a
  },
  sunlight_bomb: {
    id: "sunlight_bomb",
    phase1Playable: false,
    cadence: 3.2,
    range: 20,
    damage: [36, 48, 64],
    adsCritMult: 1.0,
    drumSize: 0,
    reloadTime: 0,
    projectileSpeed: 24,
    colorHex: 0xfef08a
  },
  silver_stake: {
    id: "silver_stake",
    phase1Playable: false,
    cadence: 1.05,
    range: 44,
    damage: [62, 82, 108],
    adsCritMult: 1.85,
    drumSize: 0,
    reloadTime: 0,
    projectileSpeed: 115,
    colorHex: 0xcbd5e1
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
  { id: "vatican_rack_east", zone: "vatican_sanctuary", minX: 9.8, maxX: 11.4, minZ: 6.4, maxZ: 18.6, height: 2.0 }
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

export function resolveCircleWorldCollision(
  zone: ZoneId,
  x: number,
  z: number,
  radius: number,
  armoryUnlocked: boolean
): { x: number; z: number } {
  let nx = x;
  let nz = z;
  const cols = getActiveColliders(zone, armoryUnlocked);

  for (let pass = 0; pass < 2; pass += 1) {
    for (const c of cols) {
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
          // Inside AABB: push out along shallowest axis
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
