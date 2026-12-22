// Shared RendererAdapter interface and Bioluminescent Bio-Citadel visual palette
// consumed identically by the 2D (PixiJS 8) and 3D (Three.js) renderers.

import type { CitadelRenderState, EdgeKind, NodeKind } from "../types";

export interface RendererCallbacks {
  onSelectNode(nodeId: string): void;
  onSelectEdge(edgeId: string): void;
  onClearSelection(): void;
}

export interface RendererAdapter {
  readonly mode: "2d" | "3d";
  mount(container: HTMLElement): Promise<boolean>;
  update(state: CitadelRenderState): void;
  resize(): void;
  dispose(): void;
}

export const PALETTE = {
  deepSea: 0x061621,
  reefPanel: 0x0d2637,
  coralPearl: 0xf0d9c8,
  coralService: 0x4be3c1,
  coralMonolith: 0xd98a6c,
  coralGateway: 0x67b8ff,
  coralUi: 0xa799ff,
  rootDb: 0xe6a145,
  rootDataMesh: 0x46e0ff,
  cotsShell: 0xc29e70,
  legacyStone: 0x8b9eb0,
  sacrificialSprout: 0xc6f68d,
  sentinelEmerald: 0x3ef2a5,
  sentinelOff: 0x3b5869,
  crisisAmber: 0xffb347,
  dangerCrimson: 0xff4d6d,
  aclGold: 0xffd166,
  sidecarCyan: 0x7ef9ff,
  teamColors: [0x4be3c1, 0x67b8ff, 0xffb347, 0xc792ea, 0x9ef01a, 0xff758f],
};

export function colorForNodeKind(kind: NodeKind): number {
  switch (kind) {
    case "monolith":
      return PALETTE.coralMonolith;
    case "service":
      return PALETTE.coralService;
    case "ui":
      return PALETTE.coralUi;
    case "gateway":
      return PALETTE.coralGateway;
    case "database":
      return PALETTE.rootDb;
    case "data_product":
      return PALETTE.rootDataMesh;
    case "cots":
      return PALETTE.cotsShell;
    case "legacy":
      return PALETTE.legacyStone;
    case "sacrificial":
      return PALETTE.sacrificialSprout;
  }
}

export function colorForEdgeKind(kind: EdgeKind): number {
  switch (kind) {
    case "async_event":
      return PALETTE.sentinelEmerald;
    case "contract_cdc":
      return PALETTE.sidecarCyan;
    case "mesh_link":
      return 0x80ffdb;
    case "sync_rpc":
      return PALETTE.crisisAmber;
    case "contract_strict":
      return 0xff8c42;
    case "shared_db":
      return PALETTE.dangerCrimson;
    case "import":
      return 0x95b8d1;
  }
}

export function teamColor(teamId: string): number {
  let hash = 0;
  for (let i = 0; i < teamId.length; i += 1) {
    hash = (hash * 31 + teamId.charCodeAt(i)) >>> 0;
  }
  return PALETTE.teamColors[hash % PALETTE.teamColors.length];
}
