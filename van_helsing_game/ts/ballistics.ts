import type {
  ActiveBoomerangBlade,
  CrossbowBoltKind,
  DifficultyMode,
  HitboxZone,
  WeaponId,
  WorldTarget,
  ZoneId
} from "./types";

export interface AnatomicalSphere {
  zone: HitboxZone;
  x: number;
  y: number;
  z: number;
  radius: number;
  damageMult: number;
  staggerMult: number;
}

export interface BallisticHit {
  target: WorldTarget;
  zone: HitboxZone;
  hitX: number;
  hitY: number;
  hitZ: number;
  distance: number;
  damageMult: number;
  staggerMult: number;
  affinityMult: number;
}

function clamp(v: number, lo: number, hi: number): number {
  if (v < lo) return lo;
  if (v > hi) return hi;
  return v;
}

/**
 * Returns anatomical 3D weak-point spheres in world space for a target.
 * Evaluates specific weak points (head, wings, heart, coil_core, armor_limb)
 * before the general torso sphere so precision shots are rewarded.
 */
export function getTargetHitboxes(
  t: WorldTarget,
  listenerX: number,
  listenerZ: number
): AnatomicalSphere[] {
  const toPlayerYaw = Math.atan2(listenerX - t.x, listenerZ - t.z);
  const rightX = Math.cos(toPlayerYaw);
  const rightZ = -Math.sin(toPlayerYaw);

  if (t.kind === "belfry_bell") {
    return [
      { zone: "coil_core", x: t.x, y: t.y, z: t.z, radius: t.radius * 1.15, damageMult: 1.0, staggerMult: 1.0 }
    ];
  }

  if (t.kind === "lightning_coil") {
    return [
      { zone: "coil_core", x: t.x, y: t.y + 0.35, z: t.z, radius: t.radius * 1.05, damageMult: 1.35, staggerMult: 1.2 }
    ];
  }

  if (t.kind === "supply_crate" || t.kind === "gargoyle_dummy") {
    return [
      { zone: "body", x: t.x, y: t.y, z: t.z, radius: t.radius * 1.15, damageMult: 1.0, staggerMult: 1.0 }
    ];
  }

  if (t.kind === "hyde_boss") {
    const boxes: AnatomicalSphere[] = [
      { zone: "head", x: t.x, y: t.y + 2.38, z: t.z, radius: 0.56, damageMult: 1.75, staggerMult: 1.85 }
    ];
    if (t.stunTimer > 0 || t.stagger >= t.maxStagger * 0.85) {
      boxes.push({
        zone: "heart",
        x: t.x,
        y: t.y + 1.62,
        z: t.z,
        radius: 0.68,
        damageMult: 2.1,
        staggerMult: 1.4
      });
    }
    if (t.hydeState === "stalk" && t.stunTimer <= 0) {
      boxes.push({
        zone: "armor_limb",
        x: t.x,
        y: t.y + 0.85,
        z: t.z,
        radius: 0.72,
        damageMult: 0.68,
        staggerMult: 0.6
      });
    }
    boxes.push({
      zone: "body",
      x: t.x,
      y: t.y + 1.55,
      z: t.z,
      radius: t.radius * 1.08,
      damageMult: 1.0,
      staggerMult: 1.0
    });
    return boxes;
  }

  const isFlyingVampire =
    t.kind === "marishka_boss" ||
    t.kind === "aleera_boss" ||
    t.kind === "verona_boss" ||
    t.kind === "vampire_brood";

  if (isFlyingVampire) {
    const wingSpan = t.kind === "vampire_brood" ? 0.75 : 1.25;
    const boxes: AnatomicalSphere[] = [
      { zone: "head", x: t.x, y: t.y + 0.62, z: t.z, radius: 0.44, damageMult: 1.65, staggerMult: 1.6 },
      {
        zone: "wings",
        x: t.x - rightX * wingSpan,
        y: t.y + 0.25,
        z: t.z - rightZ * wingSpan,
        radius: 0.68,
        damageMult: 1.25,
        staggerMult: 1.75
      },
      {
        zone: "wings",
        x: t.x + rightX * wingSpan,
        y: t.y + 0.25,
        z: t.z + rightZ * wingSpan,
        radius: 0.68,
        damageMult: 1.25,
        staggerMult: 1.75
      }
    ];
    if (t.groundedTimer > 0 || t.stunTimer > 0) {
      boxes.unshift({
        zone: "heart",
        x: t.x,
        y: t.y + 0.15,
        z: t.z,
        radius: 0.58,
        damageMult: 2.15,
        staggerMult: 1.5
      });
    }
    boxes.push({
      zone: "body",
      x: t.x,
      y: t.y,
      z: t.z,
      radius: t.radius * 1.12,
      damageMult: 1.0,
      staggerMult: 1.0
    });
    return boxes;
  }

  if (t.kind === "dracula_boss") {
    const boxes: AnatomicalSphere[] = [
      { zone: "head", x: t.x, y: t.y + 2.25, z: t.z, radius: 0.54, damageMult: 1.7, staggerMult: 1.7 }
    ];
    if (!t.aegisActive && (t.stunTimer > 0 || t.aegisVulnerableTimer > 0)) {
      boxes.unshift({
        zone: "heart",
        x: t.x,
        y: t.y + 1.58,
        z: t.z,
        radius: 0.68,
        damageMult: 2.2,
        staggerMult: 1.6
      });
    }
    boxes.push({
      zone: "body",
      x: t.x,
      y: t.y + 1.55,
      z: t.z,
      radius: t.radius * 1.1,
      damageMult: 1.0,
      staggerMult: 1.0
    });
    return boxes;
  }

  if (t.kind === "velkan_boss") {
    return [
      { zone: "head", x: t.x, y: t.y + 2.05, z: t.z, radius: 0.52, damageMult: 1.7, staggerMult: 1.8 },
      { zone: "body", x: t.x, y: t.y + 1.35, z: t.z, radius: t.radius * 1.08, damageMult: 1.0, staggerMult: 1.0 }
    ];
  }

  return [
    { zone: "head", x: t.x, y: t.y + 1.12, z: t.z, radius: 0.36, damageMult: 1.6, staggerMult: 1.5 },
    { zone: "body", x: t.x, y: t.y + 0.55, z: t.z, radius: t.radius * 1.1, damageMult: 1.0, staggerMult: 1.0 }
  ];
}

/**
 * Monster-Hunter elemental & silver weapon counterplay affinity table.
 */
export function computeMonsterAffinity(
  weapon: WeaponId,
  boltKind: CrossbowBoltKind,
  target: WorldTarget
): number {
  if (weapon === "revolvers" && target.kind === "velkan_boss") {
    return 1.45; // Pure silver rounds sear cursed werewolf blood
  }
  if (weapon === "tojo_blades" && (target.kind === "hyde_boss" || target.kind === "dwergi")) {
    return 1.35; // Serrated spinning iron cleaves brute flesh & armor
  }
  if (weapon === "gas_crossbow") {
    const isVampire =
      target.kind === "marishka_boss" ||
      target.kind === "aleera_boss" ||
      target.kind === "verona_boss" ||
      target.kind === "dracula_boss";
    if (boltKind === "holy_water" && isVampire) return 1.35;
    if (boltKind === "greek_fire" && (target.kind === "vampire_brood" || target.kind === "dwergi")) {
      return 1.4;
    }
  }
  if (weapon === "silver_stake" && target.kind === "lightning_coil") {
    return 1.45;
  }
  return 1.0;
}

function raySphereHit(
  ox: number,
  oy: number,
  oz: number,
  dx: number,
  dy: number,
  dz: number,
  cx: number,
  cy: number,
  cz: number,
  rawRadius: number,
  magPad: number,
  maxRange: number
): { t: number; exact: boolean; perpDist: number } | null {
  const vx = cx - ox;
  const vy = cy - oy;
  const vz = cz - oz;
  const proj = vx * dx + vy * dy + vz * dz;
  const effRadius = rawRadius + magPad;
  if (proj < 0.15 || proj > maxRange + effRadius) {
    return null;
  }

  const px = ox + dx * proj - cx;
  const py = oy + dy * proj - cy;
  const pz = oz + dz * proj - cz;
  const perpSq = px * px + py * py + pz * pz;
  if (perpSq > effRadius * effRadius) {
    return null;
  }
  const perpDist = Math.sqrt(perpSq);
  return {
    t: clamp(proj, 0.2, maxRange),
    exact: perpDist <= rawRadius,
    perpDist
  };
}

/**
 * Evaluates a 3D ballistic ray against anatomical hitboxes across active targets.
 * Supports single-target stopping or multi-target penetration (Silver Stake).
 */
export function traceBallisticRay(params: {
  zone: ZoneId;
  ox: number;
  oy: number;
  oz: number;
  dx: number;
  dy: number;
  dz: number;
  maxRange: number;
  weapon: WeaponId;
  boltKind: CrossbowBoltKind;
  difficulty: DifficultyMode;
  adsBlend: number;
  piercing: boolean;
  targets: readonly WorldTarget[];
}): BallisticHit[] {
  const magnetismRad = params.difficulty === "story_assist" ? 0.16 : 0.048;
  const scored: { hit: BallisticHit; exact: boolean; perpDist: number }[] = [];

  for (const t of params.targets) {
    if (t.zone !== params.zone || !t.alive || !t.visible) {
      continue;
    }
    const boxes = getTargetHitboxes(t, params.ox, params.oz);
    let bestForTarget: { hit: BallisticHit; exact: boolean; perpDist: number } | null = null;

    for (const box of boxes) {
      const distCenter = Math.hypot(box.x - params.ox, box.y - params.oy, box.z - params.oz);
      const magPad = Math.tan(magnetismRad) * Math.min(distCenter, 26);
      const res = raySphereHit(
        params.ox,
        params.oy,
        params.oz,
        params.dx,
        params.dy,
        params.dz,
        box.x,
        box.y,
        box.z,
        box.radius,
        magPad,
        params.maxRange
      );
      if (res === null) {
        continue;
      }

      const affinity = computeMonsterAffinity(params.weapon, params.boltKind, t);
      const candidate: BallisticHit = {
        target: t,
        zone: box.zone,
        hitX: params.ox + params.dx * res.t,
        hitY: params.oy + params.dy * res.t,
        hitZ: params.oz + params.dz * res.t,
        distance: res.t,
        damageMult: box.damageMult,
        staggerMult: box.staggerMult,
        affinityMult: affinity
      };

      // Prioritize anatomical weak points (head/heart/wings) over torso when ray pierces both
      if (
        !bestForTarget ||
        (bestForTarget.hit.zone === "body" && candidate.zone !== "body") ||
        (bestForTarget.hit.zone === "armor_limb" && candidate.zone !== "armor_limb")
      ) {
        bestForTarget = { hit: candidate, exact: res.exact, perpDist: res.perpDist };
      }
    }

    if (bestForTarget) {
      scored.push(bestForTarget);
    }
  }

  // Exact dead-center hits outrank off-axis magnetism grazes; close ties break by ray accuracy
  scored.sort((a, b) => {
    if (a.exact !== b.exact) {
      return a.exact ? -1 : 1;
    }
    if (Math.abs(a.hit.distance - b.hit.distance) < 1.2) {
      return a.perpDist - b.perpDist;
    }
    return a.hit.distance - b.hit.distance;
  });
  const hits = scored.map((s) => s.hit);
  if (params.piercing) {
    return hits.slice(0, 3);
  }
  return hits.length > 0 ? [hits[0]] : [];
}

/**
 * Evaluates a point along an active curved 3D Tojo Boomerang flight path.
 */
export function sampleBoomerangPosition(
  blade: ActiveBoomerangBlade,
  heroX: number,
  heroY: number,
  heroZ: number
): { x: number; y: number; z: number; returning: boolean } {
  const u = clamp(blade.elapsed / blade.duration, 0, 1);
  if (u <= 0.5) {
    const t = u * 2;
    const inv = 1 - t;
    const ctrlX = (blade.startX + blade.apexX) * 0.5 + blade.sideX * 2.6;
    const ctrlZ = (blade.startZ + blade.apexZ) * 0.5 + blade.sideZ * 2.6;
    return {
      x: inv * inv * blade.startX + 2 * inv * t * ctrlX + t * t * blade.apexX,
      y: blade.startY * (1 - t) + blade.apexY * t,
      z: inv * inv * blade.startZ + 2 * inv * t * ctrlZ + t * t * blade.apexZ,
      returning: false
    };
  }
  const t = (u - 0.5) * 2;
  const inv = 1 - t;
  const endY = heroY + 1.35;
  const ctrlX = (blade.apexX + heroX) * 0.5 - blade.sideX * 2.6;
  const ctrlZ = (blade.apexZ + heroZ) * 0.5 - blade.sideZ * 2.6;
  return {
    x: inv * inv * blade.apexX + 2 * inv * t * ctrlX + t * t * heroX,
    y: blade.apexY * (1 - t) + endY * t,
    z: inv * inv * blade.apexZ + 2 * inv * t * ctrlZ + t * t * heroZ,
    returning: true
  };
}
