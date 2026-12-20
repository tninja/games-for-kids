import type {
  AabbCollider,
  HellBridgeDef,
  LandmarkDef,
  UpgradeTrackSpec,
  WaterConduit
} from "./types";

export const EYE_HEIGHT = 1.72;
export const PLAYER_RADIUS = 0.62;
export const WORLD_RADIUS = 122;
export const DEFAULT_YAW = 0.42;

export const HUB_SPAWN = { x: 0, z: 8.5 };
export const BEEMAN_BENCH_POS = { x: -8.5, z: -3.5 };
export const CHAS_CAB_POS = { x: 9.5, z: 5.5 };
export const CHAS_NPC_POS = { x: 6.2, z: 6.8 };
export const ANGELA_ACT1_POS = { x: -37.5, z: -21.5 };
export const APARTMENT_MIRROR_POS = { x: -53.5, z: -22.0 };

export const LANDMARKS: LandmarkDef[] = [
  {
    id: "la_hub",
    name: "Beeman's Alley (LA Hub)",
    x: 0,
    z: 0,
    radius: 22,
    color: "#f6c95e",
    signText: "BEEMAN BOWL",
    phase1Active: true
  },
  {
    id: "act1_apartment",
    name: "Exorcism Apartment",
    x: -44,
    z: -22,
    radius: 18,
    color: "#5ed4f6",
    signText: "CONSTANCE APTS",
    phase1Active: true
  },
  {
    id: "act2_midnite",
    name: "Papa Midnite's Lounge",
    x: 46,
    z: -16,
    radius: 20,
    color: "#e664b8",
    signText: "MIDNITE CLUB",
    phase1Active: false
  },
  {
    id: "act3_subway",
    name: "Flooded Subway & Morgue",
    x: -32,
    z: 42,
    radius: 21,
    color: "#4da3ff",
    signText: "LA METRO",
    phase1Active: false
  },
  {
    id: "act4_cathedral",
    name: "Shadow Cathedral",
    x: 34,
    z: 40,
    radius: 22,
    color: "#b86bff",
    signText: "ST. JUDE",
    phase1Active: false
  },
  {
    id: "act5_hospital",
    name: "Ravenscar Hospital",
    x: 0,
    z: -102,
    radius: 26,
    color: "#ff9b54",
    signText: "RAVENSCAR",
    phase1Active: false
  }
];

export const WATER_CONDUITS: WaterConduit[] = [
  {
    id: "conduit_hub",
    label: "Alley Rainwater Basin",
    x: 6.5,
    z: -4.0,
    radius: 2.8,
    zoneId: "la_hub"
  },
  {
    id: "conduit_act1",
    label: "Apartment Water Basin",
    x: -41.5,
    z: -18.5,
    radius: 2.8,
    zoneId: "act1_apartment"
  }
];

export const HELL_BRIDGES: HellBridgeDef[] = [
  {
    id: "hell_bridge_act1",
    minX: -54.5,
    maxX: -48.0,
    minZ: -33.5,
    maxZ: -25.5,
    y: 0.14
  }
];

export const WORLD_COLLIDERS: AabbCollider[] = [
  // LA Hub flanking noir storefronts
  { id: "hub_beeman_building", minX: -18.5, maxX: -10.5, minZ: -11.0, maxZ: 2.0, height: 11.0 },
  { id: "hub_east_facade", minX: 14.5, maxX: 23.0, minZ: -10.5, maxZ: 3.5, height: 12.5 },
  { id: "hub_north_block", minX: -12.0, maxX: 11.0, minZ: -24.0, maxZ: -17.5, height: 14.0 },
  { id: "hub_chas_cab", minX: 8.2, maxX: 11.2, minZ: 3.4, maxZ: 7.6, height: 1.7 },
  // Street blocks along the west corridor to Act 1 Apartment
  { id: "west_alley_north", minX: -33.0, maxX: -22.0, minZ: -25.0, maxZ: -18.5, height: 10.5 },
  { id: "west_alley_south", minX: -32.0, maxX: -20.0, minZ: -8.5, maxZ: -2.0, height: 9.5 },
  // Act 1 Exorcism Apartment Courtyard walls (leaving clear entry from east)
  { id: "apt_west_wall", minX: -58.0, maxX: -55.0, minZ: -35.0, maxZ: -10.0, height: 11.5 },
  { id: "apt_north_wall", minX: -56.0, maxX: -35.0, minZ: -36.5, maxZ: -34.0, height: 10.0 },
  { id: "apt_south_wall", minX: -56.0, maxX: -36.0, minZ: -10.5, maxZ: -8.0, height: 10.0 },
  // Mortal-only rubble barrier blocking the Hell-only spirit alcove in LA realm
  {
    id: "apt_la_rubble_gate",
    minX: -54.0,
    maxX: -48.5,
    minZ: -27.2,
    maxZ: -25.4,
    height: 2.6,
    realmOnly: "la"
  }
];

export const UPGRADE_SPECS: UpgradeTrackSpec[] = [
  {
    id: "firepower",
    title: "Relic Firepower",
    description: "Boosts Silver Sidearm and Holy Shotgun banishment power.",
    costs: [60, 120]
  },
  {
    id: "truesight",
    title: "Truesight Reach",
    description: "Widens Gold Lighter scan range and adds reveal stun at Lv3.",
    costs: [50, 100]
  },
  {
    id: "soul_shield",
    title: "Soul Shield Ward",
    description: "Increases max Soul Shield capacity and out-of-combat regen.",
    costs: [55, 110]
  },
  {
    id: "soul_anchor",
    title: "Soul Anchor Timer",
    description: "Extends Hell dive duration and Hell Beacon time restoration.",
    costs: [50, 100]
  }
];

export function getForwardVector(yaw: number): { x: number; z: number } {
  return { x: -Math.sin(yaw), z: -Math.cos(yaw) };
}

export function getRightVector(yaw: number): { x: number; z: number } {
  return { x: Math.cos(yaw), z: -Math.sin(yaw) };
}

export function isPointOnHellBridge(x: number, z: number): boolean {
  for (const b of HELL_BRIDGES) {
    if (x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ) {
      return true;
    }
  }
  return false;
}

export function resolveCircleWorldCollision(
  x: number,
  z: number,
  radius: number,
  realm: "la" | "hell" | "merged"
): { x: number; z: number } {
  let nx = x;
  let nz = z;

  for (let pass = 0; pass < 2; pass += 1) {
    for (const box of WORLD_COLLIDERS) {
      if (box.realmOnly && box.realmOnly !== realm) continue;
      const closestX = Math.max(box.minX, Math.min(nx, box.maxX));
      const closestZ = Math.max(box.minZ, Math.min(nz, box.maxZ));
      const dx = nx - closestX;
      const dz = nz - closestZ;
      const distSq = dx * dx + dz * dz;
      if (distSq < radius * radius) {
        const dist = Math.sqrt(distSq);
        if (dist > 0.0001) {
          const push = radius - dist;
          nx += (dx / dist) * push;
          nz += (dz / dist) * push;
        } else {
          // Inside AABB fallback: push out along shortest axis
          const dl = Math.abs(nx - box.minX);
          const dr = Math.abs(box.maxX - nx);
          const dt = Math.abs(nz - box.minZ);
          const db = Math.abs(box.maxZ - nz);
          const m = Math.min(dl, dr, dt, db);
          if (m === dl) nx = box.minX - radius;
          else if (m === dr) nx = box.maxX + radius;
          else if (m === dt) nz = box.minZ - radius;
          else nz = box.maxZ + radius;
        }
      }
    }
  }

  // Clamp to city perimeter
  const r = Math.hypot(nx, nz);
  const maxR = WORLD_RADIUS - radius;
  if (r > maxR && r > 0.0001) {
    nx = (nx / r) * maxR;
    nz = (nz / r) * maxR;
  }

  return { x: nx, z: nz };
}
