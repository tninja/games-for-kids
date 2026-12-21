import type { CameraPose, FormId, TpsPreset, ViewMode, ZoneId } from "./types";
import {
  EYE_HEIGHT_HUMAN,
  EYE_HEIGHT_WOLF,
  ZONE_BOUNDS,
  getActiveColliders
} from "./world";

export interface TpsPresetSpec {
  followDist: number;
  wolfDist: number;
  height: number;
  wolfHeight: number;
  shoulderRight: number;
  fov: number;
}

export const CAMERA_PRESETS: Record<TpsPreset, TpsPresetSpec> = {
  close: {
    followDist: 3.8,
    wolfDist: 4.4,
    height: 2.55,
    wolfHeight: 2.95,
    shoulderRight: 0.65,
    fov: 68
  },
  normal: {
    followDist: 5.0,
    wolfDist: 5.8,
    height: 3.05,
    wolfHeight: 3.45,
    shoulderRight: 0.72,
    fov: 68
  },
  wide: {
    followDist: 7.2,
    wolfDist: 8.0,
    height: 4.25,
    wolfHeight: 4.65,
    shoulderRight: 0.6,
    fov: 68
  }
};

export const ADS_CAMERA_TARGET = {
  followDist: 2.45,
  height: 2.15,
  shoulderRight: 0.86,
  fov: 54
} as const;

export const FPV_FOV_HUMAN = 72;
export const FPV_FOV_WOLF = 80;
export const FPV_FOV_ADS = 54;

export interface CameraSimState {
  zone: ZoneId;
  x: number;
  y: number;
  z: number;
  yaw: number;
  pitch: number;
  form: FormId;
  viewMode: ViewMode;
  viewBlend: number;
  tpsPreset: TpsPreset;
  adsBlend: number;
  walkBob: number;
  recoilKick: number;
  cameraShake: number;
  elapsed: number;
  reducedMotion: boolean;
  armoryUnlocked: boolean;
  grappleActive?: boolean;
  dodgeActive?: boolean;
  dodgeStrafeDir?: number;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function resolveAntiClipCamera(
  zone: ZoneId,
  originX: number,
  originZ: number,
  desiredX: number,
  desiredZ: number,
  desiredY: number,
  armoryUnlocked: boolean
): { x: number; y: number; z: number; clipped: boolean } {
  const dx = desiredX - originX;
  const dz = desiredZ - originZ;
  const cols = getActiveColliders(zone, armoryUnlocked);
  const bounds = ZONE_BOUNDS[zone];
  const pad = 0.55;
  const samples = 12;
  let safeT = 1;
  let clipped = false;

  for (let i = 2; i <= samples; i += 1) {
    const t = i / samples;
    const sx = originX + dx * t;
    const sz = originZ + dz * t;
    let blocked =
      sx < bounds.minX + pad ||
      sx > bounds.maxX - pad ||
      sz < bounds.minZ + pad ||
      sz > bounds.maxZ - pad;

    if (!blocked) {
      for (const c of cols) {
        if (
          sx >= c.minX - pad &&
          sx <= c.maxX + pad &&
          sz >= c.minZ - pad &&
          sz <= c.maxZ + pad
        ) {
          blocked = true;
          break;
        }
      }
    }

    if (blocked) {
      safeT = Math.max(0.18, (i - 1) / samples);
      clipped = true;
      break;
    }
  }

  return {
    x: originX + dx * safeT,
    y: clipped ? desiredY + 0.25 : desiredY,
    z: originZ + dz * safeT,
    clipped
  };
}

export function computeDualViewCameraPose(sim: CameraSimState): CameraPose {
  const horizFwdX = -Math.sin(sim.yaw);
  const horizFwdZ = -Math.cos(sim.yaw);
  const rightX = Math.cos(sim.yaw);
  const rightZ = -Math.sin(sim.yaw);
  const cosP = Math.cos(sim.pitch);
  const sinP = Math.sin(sim.pitch);
  const fwd3X = horizFwdX * cosP;
  const fwd3Y = sinP;
  const fwd3Z = horizFwdZ * cosP;

  const clampedBlend = Math.max(0, Math.min(1, sim.viewBlend));
  const u = clampedBlend * clampedBlend * (3 - 2 * clampedBlend);

  const eyeH = sim.form === "werewolf" ? EYE_HEIGHT_WOLF : EYE_HEIGHT_HUMAN;
  const bobY = sim.reducedMotion ? 0 : Math.sin(sim.walkBob * 2) * 0.048 * (1 - u);

  // 1P eye-level camera (pokemon_fight_fps heritage + vertical pitch)
  const pos1X = sim.x;
  const pos1Y = sim.y + eyeH + bobY;
  const pos1Z = sim.z;
  const look1X = pos1X + fwd3X * 18;
  const look1Y = pos1Y + fwd3Y * 18 + (sim.reducedMotion ? 0 : sim.recoilKick * 0.14);
  const look1Z = pos1Z + fwd3Z * 18;
  const grappleFovBoost = !sim.reducedMotion && sim.grappleActive ? 9 : 0;
  const dodgeFovBoost = !sim.reducedMotion && sim.dodgeActive ? 5 : 0;
  const rollRad =
    !sim.reducedMotion && sim.dodgeActive ? (sim.dodgeStrafeDir ?? 1) * 0.14 : 0;
  const baseFov1 = sim.form === "werewolf" ? FPV_FOV_WOLF : FPV_FOV_HUMAN;
  const fov1 =
    lerp(baseFov1, FPV_FOV_ADS, sim.adsBlend) +
    (sim.reducedMotion ? 0 : sim.recoilKick * 1.4) +
    grappleFovBoost +
    dodgeFovBoost;

  // 3P over-the-shoulder back-follow camera (christmas_game / constantine_game heritage)
  const preset = CAMERA_PRESETS[sim.tpsPreset];
  const baseDist = sim.form === "werewolf" ? preset.wolfDist : preset.followDist;
  const baseHeight = sim.form === "werewolf" ? preset.wolfHeight : preset.height;
  const dist3 = lerp(baseDist, ADS_CAMERA_TARGET.followDist, sim.adsBlend);
  const height3 = lerp(baseHeight, ADS_CAMERA_TARGET.height, sim.adsBlend);
  const shoulder3 = lerp(preset.shoulderRight, ADS_CAMERA_TARGET.shoulderRight, sim.adsBlend);

  const desired3X = sim.x - horizFwdX * dist3 + rightX * shoulder3;
  const desired3Z = sim.z - horizFwdZ * dist3 + rightZ * shoulder3;
  const desired3Y = Math.max(1.5, sim.y + height3 - sinP * 2.2);
  const safe3 = resolveAntiClipCamera(
    sim.zone,
    sim.x,
    sim.z,
    desired3X,
    desired3Z,
    desired3Y,
    sim.armoryUnlocked
  );
  const look3X = sim.x + fwd3X * 18;
  const look3Y = sim.y + eyeH + fwd3Y * 18;
  const look3Z = sim.z + fwd3Z * 18;
  const fov3 = lerp(preset.fov, ADS_CAMERA_TARGET.fov, sim.adsBlend) + grappleFovBoost + dodgeFovBoost;

  // Camera shake (suppressed under reducedMotion)
  const shakeMag = sim.reducedMotion ? 0 : sim.cameraShake * 0.14;
  const shakeX = shakeMag > 0.001 ? Math.sin(sim.elapsed * 57) * shakeMag : 0;
  const shakeY = shakeMag > 0.001 ? Math.cos(sim.elapsed * 49) * shakeMag * 0.7 : 0;

  const posX = lerp(pos1X, safe3.x, u) + shakeX;
  const posY = lerp(pos1Y, safe3.y, u) + shakeY;
  const posZ = lerp(pos1Z, safe3.z, u);
  const lookX = lerp(look1X, look3X, u);
  const lookY = lerp(look1Y, look3Y, u);
  const lookZ = lerp(look1Z, look3Z, u);
  const fov = lerp(fov1, fov3, u);

  const distanceFromHero = Math.hypot(posX - sim.x, posZ - sim.z);
  const heroVisible = u > 0.25 && distanceFromHero > 1.1;
  const viewmodelVisible = u < 0.75;
  let viewmodelAlpha = 1;
  if (u >= 0.75) {
    viewmodelAlpha = 0;
  } else if (u > 0.35) {
    viewmodelAlpha = 1 - (u - 0.35) / 0.4;
  }

  return {
    posX,
    posY,
    posZ,
    lookX,
    lookY,
    lookZ,
    fov,
    viewBlend: u,
    heroVisible,
    viewmodelVisible,
    viewmodelAlpha,
    distanceFromHero,
    clipped: u > 0.15 && safe3.clipped,
    rollRad
  };
}
