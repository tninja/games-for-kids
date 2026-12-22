// Shared RendererAdapter contract and Sci-Fi Orbital Command visual palette
// consumed identically by both the 2D (Canvas 2D Blueprint) and 3D (Three.js Orbital Station) renderers.

import type { EdgeKind, HubRenderState, NodeKind, Stratum } from "../types";

export interface RendererCallbacks {
  onSelectNode(nodeId: string): void;
  onSelectEdge(edgeId: string): void;
  onClearSelection(): void;
}

export interface RendererAdapter {
  readonly mode: "2d" | "3d";
  mount(container: HTMLElement): Promise<boolean>;
  update(state: HubRenderState): void;
  resize(): void;
  dispose(): void;
}

export const PALETTE = {
  spaceVoid: 0x050b16,
  deckSlate: 0x0b1629,
  gridCyan: 0x16395c,
  cyanNeon: 0x38e8ff,
  emeraldGov: 0x34f5a8,
  indigoEval: 0x8f7bff,
  amberWarn: 0xffb84d,
  crimsonFault: 0xff4668,
  cobaltMem: 0x4da3ff,
  tealRag: 0x2dd4bf,
  goldTwin: 0xffd166,
  steelNeutral: 0x94a9c4,
};

export function colorForNodeKind(kind: NodeKind): number {
  switch (kind) {
    case "llm_core":
      return PALETTE.cobaltMem;
    case "agent_fsm":
      return PALETTE.cyanNeon;
    case "mcp_tool":
      return 0x5eead4;
    case "sandbox":
      return PALETTE.emeraldGov;
    case "memory_store":
      return 0x60a5fa;
    case "rag_index":
      return PALETTE.tealRag;
    case "eval_judge":
      return PALETTE.indigoEval;
    case "governance_gate":
      return PALETTE.goldTwin;
    case "signal_twin":
      return 0xc084fc;
  }
}

export function colorForEdgeKind(kind: EdgeKind): number {
  switch (kind) {
    case "control_flow":
      return PALETTE.cyanNeon;
    case "tool_call":
      return PALETTE.tealRag;
    case "retrieval_mem":
      return PALETTE.cobaltMem;
    case "telemetry_eval":
      return PALETTE.indigoEval;
    case "policy_guard":
      return PALETTE.emeraldGov;
    case "unbounded_link":
      return PALETTE.crimsonFault;
  }
}

export function stratumColor(stratum: Stratum): number {
  if (stratum === "governance") {
    return PALETTE.goldTwin;
  }
  if (stratum === "execution") {
    return PALETTE.cyanNeon;
  }
  return PALETTE.cobaltMem;
}
