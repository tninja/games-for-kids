// Shared track curve math, sunlit daylight miniature diorama palette, and RendererAdapter interface
// consumed identically by both the 2D (Daylight Blueprint) and 3D (Three.js Sunlit Isometric Diorama) renderers.

import type { CapsuleThreat, DioramaRenderState, TrackShape } from "../types";

export interface RendererCallbacks {
  onSelectSlot(slotId: string): void;
  onSelectCapsule(capsuleId: string): void;
  onClearSelection(): void;
}

export interface RendererAdapter {
  readonly mode: "2d" | "3d";
  mount(container: HTMLElement): Promise<boolean>;
  update(state: DioramaRenderState): void;
  resize(): void;
  dispose(): void;
}

export const DAYLIGHT = {
  bgCream: 0xf4eee3,
  tableTop: 0xfffbf2,
  woodRim: 0xc9a87c,
  railBed: 0xe3d7c3,
  railSteel: 0x6b7c93,
  inkDark: 0x1f2937,
  coral: 0xe25544,
  emerald: 0x169873,
  cobalt: 0x2563eb,
  amber: 0xd98218,
  violet: 0x7c4dff,
  teal: 0x0f766e,
  padBg: 0xfdf3dc,
  smoke: 0x64748b,
};

// Maps normalized progress u in [0, 1] to diorama tabletop coordinates (x in [-1, 1], z in [-0.65, 0.65]).
export function sampleTrackPoint(shape: TrackShape, uRaw: number): { x: number; z: number } {
  const u = Math.max(0, Math.min(1, uRaw));
  const x = -0.86 + u * 1.72;

  switch (shape) {
    case "s_curve":
      return { x, z: Math.sin(u * Math.PI * 2) * 0.28 };
    case "loop_branch":
      return { x, z: Math.sin(u * Math.PI) * -0.34 + Math.sin(u * Math.PI * 3) * 0.1 };
    case "dual_rail":
      return { x, z: Math.cos(u * Math.PI * 2) * 0.24 };
    case "orbital_ring": {
      const arc = Math.sin(u * Math.PI) * 0.36;
      const ripple = Math.sin(u * Math.PI * 4) * 0.08;
      return { x, z: arc - 0.1 + ripple };
    }
    case "fortress_hub":
      return { x, z: Math.sin(u * Math.PI * 2.5) * 0.26 - 0.04 };
  }
}

export function threatColorHex(threat: CapsuleThreat): string {
  if (threat === "normal") return "#169873";
  if (threat === "sandbox_escape" || threat === "prompt_injection" || threat === "memory_poison") {
    return "#e25544";
  }
  if (threat === "judge_false_pos" || threat === "rubric_dispute" || threat === "judge_drift") {
    return "#7c4dff";
  }
  if (threat === "chaos_cascade" || threat === "agent_conflict") {
    return "#d946ef";
  }
  return "#d98218";
}

export function threatColorNum(threat: CapsuleThreat): number {
  return Number.parseInt(threatColorHex(threat).slice(1), 16);
}
