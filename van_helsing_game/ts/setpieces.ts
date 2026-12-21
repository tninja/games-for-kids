export interface CarriageChaseState {
  active: boolean;
  coachSpeed: number;
  distanceTraveled: number;
  decoyDistance: number;
  nitroArmed: boolean;
  bridgeDetonated: boolean;
  detonationFlash: number;
  wheelAngle: number;
  suspensionBob: number;
}

export interface BallroomGuest {
  id: string;
  isVampire: boolean;
  castsReflection: boolean;
  revealed: boolean;
  alive: boolean;
  orbitAngle: number;
  orbitRadius: number;
  centerX: number;
  centerZ: number;
  x: number;
  z: number;
  gownHex: number;
  hp: number;
  maxHp: number;
}

export interface BudapestMirrorState {
  active: boolean;
  stage: "recon" | "breakout" | "cleared";
  mirrorZ: number;
  guests: BallroomGuest[];
  vampiresUnmasked: number;
  vampiresTotal: number;
  humansHarmed: number;
  solarBreakoutTriggered: boolean;
}

export interface BurningWindmillState {
  active: boolean;
  fireY: number;
  fireRiseRate: number;
  beamTimer: number;
  escaped: boolean;
  highestTier: 0 | 1 | 2 | 3;
}

export function createInitialBurningWindmillState(): BurningWindmillState {
  return {
    active: false,
    fireY: -1.4,
    fireRiseRate: 0.36,
    beamTimer: 2.2,
    escaped: false,
    highestTier: 0
  };
}

export function stepBurningWindmill(
  state: BurningWindmillState,
  playerY: number,
  dt: number
): { spawnBeam: boolean; fireBurn: boolean } {
  if (!state.active || state.escaped) {
    return { spawnBeam: false, fireBurn: false };
  }
  state.fireY = Math.min(8.6, state.fireY + state.fireRiseRate * dt);
  if (playerY >= 8.5) state.highestTier = 3;
  else if (playerY >= 5.5 && state.highestTier < 2) state.highestTier = 2;
  else if (playerY >= 2.5 && state.highestTier < 1) state.highestTier = 1;

  state.beamTimer -= dt;
  let spawnBeam = false;
  if (state.beamTimer <= 0) {
    state.beamTimer = 2.8;
    spawnBeam = true;
  }
  const fireBurn = state.fireY >= playerY - 0.15;
  return { spawnBeam, fireBurn };
}

export interface MuralPuzzleState {
  active: boolean;
  solved: boolean;
  /** 3 concentric Latin cipher rings (0..5 positions each); solution is [0, 0, 0] */
  rings: [number, number, number];
  moves: number;
}

export const BALLROOM_MIRROR_Z = -14.8;

export function createInitialCarriageState(): CarriageChaseState {
  return {
    active: false,
    coachSpeed: 18.0,
    distanceTraveled: 0,
    decoyDistance: 24.0,
    nitroArmed: false,
    bridgeDetonated: false,
    detonationFlash: 0,
    wheelAngle: 0,
    suspensionBob: 0
  };
}

export function stepCarriageChase(state: CarriageChaseState, dt: number): {
  newlyArmedNitro: boolean;
} {
  if (!state.active) {
    return { newlyArmedNitro: false };
  }
  state.distanceTraveled += state.coachSpeed * dt;
  state.wheelAngle += (state.coachSpeed / 0.72) * dt;
  state.suspensionBob = Math.sin(state.distanceTraveled * 0.65) * 0.12;
  if (state.detonationFlash > 0) {
    state.detonationFlash = Math.max(0, state.detonationFlash - dt * 1.4);
  }
  let newlyArmedNitro = false;
  if (!state.nitroArmed && !state.bridgeDetonated && state.distanceTraveled >= 32.0) {
    state.nitroArmed = true;
    newlyArmedNitro = true;
  }
  return { newlyArmedNitro };
}

export function createInitialBudapestState(): BudapestMirrorState {
  // 8 waltzing masquerade guests: 4 Human nobles (visible in the giant mirror!) & 4 Vampire Courtiers (ZERO reflection!)
  const defs: {
    id: string;
    isVampire: boolean;
    cx: number;
    cz: number;
    r: number;
    a: number;
    hex: number;
  }[] = [
    { id: "ball_guest_human_1", isVampire: false, cx: -6.5, cz: -5.5, r: 2.2, a: 0.2, hex: 0x991b1b },
    { id: "ball_guest_vamp_1", isVampire: true, cx: 6.2, cz: -5.2, r: 2.4, a: 1.4, hex: 0x4c1d95 },
    { id: "ball_guest_human_2", isVampire: false, cx: 0.0, cz: -8.2, r: 1.8, a: 2.5, hex: 0x1d4ed8 },
    { id: "ball_guest_vamp_2", isVampire: true, cx: -8.4, cz: -1.5, r: 2.1, a: 3.7, hex: 0x881337 },
    { id: "ball_guest_human_3", isVampire: false, cx: 8.2, cz: -1.2, r: 2.0, a: 4.8, hex: 0x065f46 },
    { id: "ball_guest_vamp_3", isVampire: true, cx: -2.8, cz: -2.8, r: 2.5, a: 5.4, hex: 0x701a75 },
    { id: "ball_guest_human_4", isVampire: false, cx: 3.5, cz: 2.2, r: 2.1, a: 0.9, hex: 0x92400e },
    { id: "ball_guest_vamp_4", isVampire: true, cx: -5.2, cz: 3.0, r: 2.3, a: 2.1, hex: 0x9f1239 }
  ];

  const guests: BallroomGuest[] = defs.map((d) => ({
    id: d.id,
    isVampire: d.isVampire,
    castsReflection: !d.isVampire,
    revealed: false,
    alive: true,
    orbitAngle: d.a,
    orbitRadius: d.r,
    centerX: d.cx,
    centerZ: d.cz,
    x: d.cx + Math.cos(d.a) * d.r,
    z: d.cz + Math.sin(d.a) * d.r,
    gownHex: d.hex,
    hp: d.isVampire ? 85 : 100,
    maxHp: d.isVampire ? 85 : 100
  }));

  return {
    active: false,
    stage: "recon",
    mirrorZ: BALLROOM_MIRROR_Z,
    guests,
    vampiresUnmasked: 0,
    vampiresTotal: 4,
    humansHarmed: 0,
    solarBreakoutTriggered: false
  };
}

export function stepBudapestBallroom(state: BudapestMirrorState, dt: number): void {
  if (!state.active) {
    return;
  }
  for (let i = 0; i < state.guests.length; i += 1) {
    const g = state.guests[i];
    if (!g.alive) {
      continue;
    }
    const dir = i % 2 === 0 ? 1 : -1;
    const speed = g.revealed ? 1.35 : 0.62;
    g.orbitAngle += dir * speed * dt;
    g.x = g.centerX + Math.cos(g.orbitAngle) * g.orbitRadius;
    g.z = g.centerZ + Math.sin(g.orbitAngle) * g.orbitRadius;
  }
}

/**
 * Computes the reflected 3D world Z coordinate across the colossal gilded
 * ballroom mirror at z = BALLROOM_MIRROR_Z. Only human guests cast a reflection!
 */
export function computeMirrorReflectionZ(worldZ: number, mirrorZ = BALLROOM_MIRROR_Z): number {
  return mirrorZ - (worldZ - mirrorZ);
}

export function createInitialMuralState(): MuralPuzzleState {
  // Scrambled 3-ring Latin cipher ("IN NOMINE DEI / APERI PORTAM / LUPUS REX")
  return {
    active: false,
    solved: false,
    rings: [2, 4, 3],
    moves: 0
  };
}

export function rotateMuralRing(state: MuralPuzzleState, ringIdx: 0 | 1 | 2): boolean {
  if (state.solved) {
    return true;
  }
  state.rings[ringIdx] = (state.rings[ringIdx] + 1) % 6;
  // Rotating the middle ring also subtly nudges the inner ring by +1 on odd moves? Keep clean independent 6-step rings so puzzle is fair & intuitive!
  state.moves += 1;
  if (state.rings[0] === 0 && state.rings[1] === 0 && state.rings[2] === 0) {
    state.solved = true;
    return true;
  }
  return false;
}
