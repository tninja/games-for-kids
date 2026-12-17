import * as THREE from "three";
import {
  BALL_Z_SCALE,
  EYE_HEIGHT,
  normalizeAngle,
  pitchToWorldX,
  pitchToWorldZ,
  type PitchPlayer3D,
  type PitchSnapshot3D
} from "./types";

export type CameraMode = "fpv" | "overhead";

export interface ScanTelemetry {
  yaw: number;
  mode: CameraMode;
  overheadBlend: number;
  leftBlindCount: number;
  rightBlindCount: number;
  scannedKeys: string[];
  scannedComplete: boolean;
  totalTargets: number;
}

// Manages first-person pitch orientation, shoulder-checks, scanning awareness, ball-tracking, and Coach Overhead transition.
export class FpvCameraController {
  mode: CameraMode = "fpv";
  yaw = -Math.PI / 2; // Facing opponent goal (y=0 -> -Z)
  pitch = -0.05;
  overheadBlend = 0;

  private baseYaw = -Math.PI / 2;
  private hasMovedHead = false;
  private shoulderOffset = 0;
  private targetShoulderOffset = 0;
  private scannedSet = new Set<string>();
  private totalScanTargets = 0;
  private leftBlind = 0;
  private rightBlind = 0;
  private walkBob = 0;
  private lastYouX = 50;
  private lastYouY = 50;

  // Smart initial orientation: face attacking goal when on the ball, or face the ball carrier when off-ball.
  orientForMoment(snapshot: PitchSnapshot3D): void {
    const you = snapshot.players.find(p => p.isYou);
    this.scannedSet.clear();
    this.hasMovedHead = false;
    this.shoulderOffset = 0;
    this.targetShoulderOffset = 0;
    this.pitch = -0.04;
    if (!you) {
      this.yaw = -Math.PI / 2;
      this.baseYaw = this.yaw;
      return;
    }
    this.lastYouX = you.x;
    this.lastYouY = you.y;

    if (you.hasBall) {
      // Face toward the opponent's goal center (50, 0)
      const gx = pitchToWorldX(50) - pitchToWorldX(you.x);
      const gz = pitchToWorldZ(0) - pitchToWorldZ(you.y);
      this.yaw = Math.atan2(gz, gx);
    } else {
      // Off-ball: face toward the ball so the player reads the play immediately
      const bx = pitchToWorldX(snapshot.ball.x) - pitchToWorldX(you.x);
      const bz = pitchToWorldZ(snapshot.ball.y) - pitchToWorldZ(you.y);
      if (Math.hypot(bx, bz) > 0.5) {
        this.yaw = Math.atan2(bz, bx);
      } else {
        this.yaw = -Math.PI / 2;
      }
    }
    this.baseYaw = this.yaw;
    this.updateScanAwareness(snapshot, true);
  }

  turnBy(deltaYaw: number, deltaPitch = 0): void {
    this.yaw = normalizeAngle(this.yaw + deltaYaw);
    if (Math.abs(deltaYaw) > 0.04) this.hasMovedHead = true;
    this.pitch = Math.max(-0.42, Math.min(0.32, this.pitch + deltaPitch));
  }

  // Quick shoulder check (-1 = left shoulder, +1 = right shoulder, 0 = release back to center)
  setShoulderCheck(dir: -1 | 0 | 1): void {
    this.targetShoulderOffset = dir * 1.32;
  }

  // One-shot snap scan for touch/button users
  snapLookOffset(rad: number): void {
    this.yaw = normalizeAngle(this.yaw + rad);
    if (Math.abs(rad) > 0.1) this.hasMovedHead = true;
  }

  toggleMode(force?: CameraMode): CameraMode {
    this.mode = force ?? (this.mode === "fpv" ? "overhead" : "fpv");
    return this.mode;
  }

  get effectiveYaw(): number {
    return normalizeAngle(this.yaw + this.shoulderOffset);
  }

  private updateScanAwareness(snapshot: PitchSnapshot3D, initialOnly = false): void {
    const you = snapshot.players.find(p => p.isYou);
    if (!you) return;

    const yx = pitchToWorldX(you.x);
    const yz = pitchToWorldZ(you.y);
    const lookYaw = this.effectiveYaw;

    let left = 0;
    let right = 0;
    let relevantCount = 0;

    for (const p of snapshot.players) {
      if (p.isYou) continue;
      const wx = pitchToWorldX(p.x);
      const wz = pitchToWorldZ(p.y);
      const dist = Math.hypot(wx - yx, wz - yz);
      const isMate = p.team === "home";
      const isNearbyPresser = p.team === "away" && dist < 24;
      if (!isMate && !isNearbyPresser) continue;

      relevantCount++;
      const bearing = Math.atan2(wz - yz, wx - yx);
      const rel = normalizeAngle(bearing - lookYaw);

      if (Math.abs(rel) < 0.64) {
        if (!initialOnly) this.scannedSet.add(p.key);
      } else if (!this.scannedSet.has(p.key)) {
        if (rel < 0) left++;
        else right++;
      }
    }

    this.totalScanTargets = relevantCount;
    this.leftBlind = left;
    this.rightBlind = right;
  }

  update(
    camera: THREE.PerspectiveCamera,
    snapshot: PitchSnapshot3D,
    dtSec: number,
    ballTracking: boolean,
    reducedMotion: boolean
  ): void {
    const dt = Math.min(0.05, Math.max(0, dtSec));
    const you: PitchPlayer3D | undefined = snapshot.players.find(p => p.isYou);
    const px = you ? you.x : 50;
    const py = you ? you.y : 65;

    // Track player movement for subtle grass running bob
    const moved = Math.hypot(px - this.lastYouX, py - this.lastYouY);
    this.lastYouX = px;
    this.lastYouY = py;
    if (moved > 0.05 && !reducedMotion) {
      this.walkBob += moved * 0.55;
    }

    // Smooth shoulder-check spring
    const spring = reducedMotion ? 1 : Math.min(1, dt * 11);
    this.shoulderOffset += (this.targetShoulderOffset - this.shoulderOffset) * spring;

    // Smooth Coach Overhead blend
    const targetOverhead = this.mode === "overhead" ? 1 : 0;
    const blendStep = reducedMotion ? 1 : Math.min(1, dt * 5.2);
    this.overheadBlend += (targetOverhead - this.overheadBlend) * blendStep;

    const youWX = pitchToWorldX(px);
    const youWZ = pitchToWorldZ(py);

    // During action replay in FPV, smoothly track the ball in flight!
    if (ballTracking && this.mode === "fpv") {
      const bwx = pitchToWorldX(snapshot.ball.x);
      const bwz = pitchToWorldZ(snapshot.ball.y);
      const dist = Math.hypot(bwx - youWX, bwz - youWZ);
      if (dist > 1.2) {
        const desiredYaw = Math.atan2(bwz - youWZ, bwx - youWX);
        const diff = normalizeAngle(desiredYaw - this.yaw);
        this.yaw = normalizeAngle(this.yaw + diff * Math.min(1, dt * 5.5));
        const ballH = 0.22 + snapshot.ball.z * BALL_Z_SCALE;
        const desiredPitch = Math.max(-0.2, Math.min(0.32, Math.atan2(ballH - EYE_HEIGHT, dist)));
        this.pitch += (desiredPitch - this.pitch) * Math.min(1, dt * 5.5);
      }
    }

    // Compute FPV eye position & look point
    const bobY = reducedMotion || this.overheadBlend > 0.3 ? 0 : Math.sin(this.walkBob * 2) * 0.045;
    const fpvPos = new THREE.Vector3(youWX, EYE_HEIGHT + bobY, youWZ);
    const effYaw = this.effectiveYaw;
    const fpvLook = new THREE.Vector3(
      youWX + Math.cos(effYaw) * 14,
      EYE_HEIGHT + Math.sin(this.pitch) * 14,
      youWZ + Math.sin(effYaw) * 14
    );

    // Compute Coach Overhead broadcast position & look point
    const ovPos = new THREE.Vector3(youWX * 0.35, 38, Math.min(64, youWZ + 30));
    const ovLook = new THREE.Vector3(youWX * 0.25, 0, youWZ - 10);

    // Smooth interpolation between FPV and Coach Overhead
    const b = this.overheadBlend;
    const smoothB = b * b * (3 - 2 * b);
    camera.position.lerpVectors(fpvPos, ovPos, smoothB);
    const lookTarget = new THREE.Vector3().lerpVectors(fpvLook, ovLook, smoothB);
    camera.lookAt(lookTarget);

    this.updateScanAwareness(snapshot, false);
    if (Math.abs(normalizeAngle(this.effectiveYaw - this.baseYaw)) > 0.35) {
      this.hasMovedHead = true;
    }
  }

  telemetry(): ScanTelemetry {
    const movedHead = this.hasMovedHead || Math.abs(normalizeAngle(this.effectiveYaw - this.baseYaw)) > 0.35;
    const scannedComplete = this.scannedSet.size >= Math.min(2, Math.max(1, this.totalScanTargets)) || (movedHead && (this.scannedSet.size >= 1 || this.totalScanTargets === 0));
    return {
      yaw: this.effectiveYaw,
      mode: this.mode,
      overheadBlend: this.overheadBlend,
      leftBlindCount: this.leftBlind,
      rightBlindCount: this.rightBlind,
      scannedKeys: Array.from(this.scannedSet),
      scannedComplete,
      totalTargets: this.totalScanTargets
    };
  }
}
