import animData from "../../docs/ddia_game/animlabs.json";

type Pair = readonly string[];

export type AnimLabId =
  | "cp4_sstable_memtable"
  | "cp4_btree_wal"
  | "cp6_quorum_math"
  | "cp7_mod_n"
  | "cp8_write_skew_si"
  | "cp8_2pc_indoubt"
  | "cp9_fencing_token"
  | "cp10_consensus_vs_2pc"
  | "cp11_shuffle_secondary_sort"
  | "cp12_event_vs_proc_time";

export const ANIM_LAB_IDS: readonly AnimLabId[] = [
  "cp4_sstable_memtable",
  "cp4_btree_wal",
  "cp6_quorum_math",
  "cp7_mod_n",
  "cp8_write_skew_si",
  "cp8_2pc_indoubt",
  "cp9_fencing_token",
  "cp10_consensus_vs_2pc",
  "cp11_shuffle_secondary_sort",
  "cp12_event_vs_proc_time",
];

export const ANIM_LAB_ROUTES: Record<AnimLabId, { chapter: number; tab: string }> = {
  cp4_sstable_memtable: { chapter: 4, tab: "lsm_log" },
  cp4_btree_wal: { chapter: 4, tab: "btree_compare" },
  cp6_quorum_math: { chapter: 6, tab: "leaderless" },
  cp7_mod_n: { chapter: 7, tab: "hash_rebalance" },
  cp8_write_skew_si: { chapter: 8, tab: "write_skew" },
  cp8_2pc_indoubt: { chapter: 8, tab: "distributed_tx" },
  cp9_fencing_token: { chapter: 9, tab: "quorum_fencing" },
  cp10_consensus_vs_2pc: { chapter: 10, tab: "consensus_practice" },
  cp11_shuffle_secondary_sort: { chapter: 11, tab: "dataflow_shuffle" },
  cp12_event_vs_proc_time: { chapter: 12, tab: "stream_uses_time" },
};

export function animLabOpenLabel(zh: boolean): string {
  return (animData.ui.openLab as Pair)[zh ? 1 : 0];
}

interface LabState {
  step: number; // 0..4
  mode: 0 | 1; // 0 = naive/vulnerable, 1 = DDIA safe solution
}

const labStates: Record<AnimLabId, LabState> = {
  cp4_sstable_memtable: { step: 0, mode: 0 },
  cp4_btree_wal: { step: 0, mode: 0 },
  cp6_quorum_math: { step: 0, mode: 0 },
  cp7_mod_n: { step: 0, mode: 0 },
  cp8_write_skew_si: { step: 0, mode: 0 },
  cp8_2pc_indoubt: { step: 0, mode: 0 },
  cp9_fencing_token: { step: 0, mode: 0 },
  cp10_consensus_vs_2pc: { step: 0, mode: 0 },
  cp11_shuffle_secondary_sort: { step: 0, mode: 0 },
  cp12_event_vs_proc_time: { step: 0, mode: 0 },
};

export function isAnimLab(id: string): id is AnimLabId {
  return (ANIM_LAB_IDS as readonly string[]).includes(id);
}

export function getAnimLabState(id: AnimLabId): LabState {
  return { ...labStates[id] };
}

export function stepAnimLab(id: AnimLabId, delta: number) {
  const st = labStates[id];
  st.step = Math.max(0, Math.min(4, st.step + delta));
}

export function resetAnimLab(id: AnimLabId) {
  labStates[id].step = 0;
}

export function setAnimLabMode(id: AnimLabId, mode: 0 | 1) {
  labStates[id].mode = mode;
  labStates[id].step = 0;
}

export function resetAllAnimLabs() {
  for (const id of ANIM_LAB_IDS) {
    labStates[id] = { step: 0, mode: 0 };
  }
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function box(
  x: number,
  y: number,
  w: number,
  h: number,
  label: string,
  sub: string,
  tone: "idle" | "active" | "ok" | "bad" | "warn",
): string {
  const styles = {
    idle: { fill: "#fffdf6", stroke: "#b7b9a6", text: "#233c3e", sw: 1.3 },
    active: { fill: "#e4f4f1", stroke: "#0b6863", text: "#0b4946", sw: 2.4 },
    ok: { fill: "#dff3e6", stroke: "#1f7a4c", text: "#144d30", sw: 2.4 },
    bad: { fill: "#fdeae6", stroke: "#b8402e", text: "#701d12", sw: 2.5 },
    warn: { fill: "#fff3d1", stroke: "#c47c18", text: "#5c3906", sw: 2.3 },
  }[tone];
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${styles.fill}" stroke="${styles.stroke}" stroke-width="${styles.sw}"/>
  <text x="${x + w / 2}" y="${y + (sub ? h * 0.44 : h * 0.56)}" text-anchor="middle" font-size="11" font-weight="700" fill="${styles.text}">${esc(label)}</text>
  ${sub ? `<text x="${x + w / 2}" y="${y + h * 0.76}" text-anchor="middle" font-size="9.5" fill="#415a5c">${esc(sub)}</text>` : ""}`;
}

function pill(cx: number, cy: number, text: string, bg: string): string {
  const w = Math.max(54, text.length * 6.5 + 16);
  return `<rect x="${cx - w / 2}" y="${cy - 11}" width="${w}" height="22" rx="11" fill="${bg}"/>
  <text x="${cx}" y="${cy + 3.5}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fffbee">${esc(text)}</text>`;
}

function arrow(x1: number, y1: number, x2: number, y2: number, color: string, active: boolean, id: string): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${active ? 2.6 : 1.4}" stroke-dasharray="${active ? "" : "4 3"}" marker-end="url(#${id})"/>`;
}

function renderSvgForLab(id: AnimLabId, step: number, mode: 0 | 1, p: (x: Pair) => string): string {
  const nodes = animData.labs[id].nodes as unknown as Record<string, Pair>;
  const n = (k: string) => p(nodes[k]);
  const defs = `<defs>
    <marker id="al-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#0b6863"/></marker>
    <marker id="al-rust" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#b8402e"/></marker>
    <marker id="al-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#c47c18"/></marker>
    <marker id="al-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#7c8a85"/></marker>
  </defs>`;

  if (id === "cp4_sstable_memtable") {
    const hasBloom = mode === 1;
    const cTone = step === 0 || step === 3 ? "active" : "idle";
    const walTone = step === 0 ? "active" : "idle";
    const memTone = step === 0 ? "active" : step === 1 ? "warn" : "idle";
    const l0Tone = step === 1 ? "active" : step === 2 ? "warn" : step >= 3 && !hasBloom ? "bad" : "idle";
    const l1Tone = step === 2 ? "ok" : step >= 3 && !hasBloom ? "bad" : "idle";
    const blTone = !hasBloom ? "idle" : step >= 3 ? "ok" : step >= 1 ? "active" : "idle";
    const packet =
      step === 0
        ? pill(150, 44, "PUT tea#99", "#0b6863")
        : step === 1
          ? pill(306, 44, "Flush L0", "#c47c18")
          : step === 2
            ? pill(455, 68, "Compact", "#1f7a4c")
            : step === 3
              ? pill(210, 124, "GET ghost#404", hasBloom ? "#0b6863" : "#b8402e")
              : hasBloom
                ? pill(296, 124, "0 Disk I/O!", "#1f7a4c")
                : pill(430, 124, "3x Disk Scans!", "#b8402e");

    return `<svg class="lesson-svg anim-svg" viewBox="0 0 560 162" role="img" aria-label="${esc(p(animData.labs[id].title))}">
      ${defs}
      <rect x="4" y="4" width="552" height="154" rx="12" fill="#fbf9f1" stroke="#d5d3bd"/>
      ${box(16, 22, 92, 50, n("client"), step >= 3 ? "GET #404" : "PUT #99", cTone)}
      ${box(144, 14, 114, 40, n("mem"), "RAM Sorted", memTone)}
      ${box(144, 64, 114, 34, n("wal"), "Append-Only", walTone)}
      ${box(296, 14, 112, 46, n("l0"), "Immutable", l0Tone)}
      ${box(436, 14, 108, 46, n("l1"), "Merged", l1Tone)}
      ${box(212, 108, 170, 38, n("bloom"), hasBloom ? "ON · Bit Array" : "OFF", blTone)}
      ${arrow(108, 36, 140, 34, step === 0 ? "#0b6863" : "#7c8a85", step === 0, step === 0 ? "al-teal" : "al-slate")}
      ${arrow(108, 56, 140, 78, step === 0 ? "#0b6863" : "#7c8a85", step === 0, step === 0 ? "al-teal" : "al-slate")}
      ${arrow(258, 34, 292, 34, step === 1 ? "#c47c18" : "#7c8a85", step === 1, step === 1 ? "al-gold" : "al-slate")}
      ${arrow(408, 37, 432, 37, step === 2 ? "#0b6863" : "#7c8a85", step === 2, step === 2 ? "al-teal" : "al-slate")}
      ${arrow(62, 72, 208, 126, step >= 3 ? (hasBloom ? "#0b6863" : "#b8402e") : "#7c8a85", step >= 3, step >= 3 ? (hasBloom ? "al-teal" : "al-rust") : "al-slate")}
      ${!hasBloom && step >= 3 ? arrow(382, 122, 488, 64, "#b8402e", true, "al-rust") : ""}
      ${packet}
    </svg>`;
  }

  if (id === "cp4_btree_wal") {
    const useWal = mode === 1;
    const walTone = !useWal ? "idle" : step === 0 || step === 3 ? "active" : "ok";
    const walSub = !useWal ? "DISABLED" : step === 0 ? "fsync(334)" : step >= 3 ? "Replay OK" : "Durable";
    const pTone = step === 2 ? "warn" : step >= 3 ? (useWal ? "ok" : "bad") : "idle";
    const pSub = step >= 4 && useWal ? "Updated Ptr!" : step >= 2 ? "Stale Ptr!" : "Points Old";
    const l1Tone = step >= 1 ? (step >= 4 && !useWal ? "warn" : "active") : "idle";
    const l2Tone = step >= 1 ? (step >= 3 && !useWal ? "bad" : useWal && step >= 4 ? "ok" : "active") : "idle";
    const l2Sub = step >= 3 && !useWal ? "ORPHAN!" : step >= 1 ? "Written" : "Pending";
    const badge =
      step === 0
        ? pill(280, 142, useWal ? "1. fsync WAL first" : "Skip WAL!", useWal ? "#0b6863" : "#c47c18")
        : step === 1
          ? pill(280, 142, "Split 2 Leaf Pages", "#0b6863")
          : step === 2
            ? pill(280, 142, "POWER LOSS!", "#b8402e")
            : step === 3
              ? pill(280, 142, useWal ? "Reboot -> Replay WAL" : "Parent != Children!", useWal ? "#0b6863" : "#b8402e")
              : pill(280, 142, useWal ? "B-Tree 100% Intact" : "Orphan Page Corrupt!", useWal ? "#1f7a4c" : "#b8402e");

    return `<svg class="lesson-svg anim-svg" viewBox="0 0 560 162" role="img" aria-label="${esc(p(animData.labs[id].title))}">
      ${defs}
      <rect x="4" y="4" width="552" height="154" rx="12" fill="#fbf9f1" stroke="#d5d3bd"/>
      ${box(16, 20, 114, 46, n("client"), "Page Full", step === 0 ? "active" : "idle")}
      ${box(16, 82, 114, 46, n("wal"), walSub, walTone)}
      ${box(212, 14, 152, 44, n("parent"), pSub, pTone)}
      ${box(188, 78, 154, 46, n("leaf1"), step >= 1 ? "Written" : "Pending", l1Tone)}
      ${box(374, 78, 166, 46, n("leaf2"), l2Sub, l2Tone)}
      ${arrow(73, 66, 73, 80, useWal && step === 0 ? "#0b6863" : "#7c8a85", useWal && step === 0, useWal && step === 0 ? "al-teal" : "al-slate")}
      ${arrow(130, 42, 208, 36, step >= 1 ? "#c47c18" : "#7c8a85", step === 1, step >= 1 ? "al-gold" : "al-slate")}
      ${arrow(260, 58, 250, 74, step >= 1 ? "#0b6863" : "#7c8a85", step >= 1, step >= 1 ? "al-teal" : "al-slate")}
      ${arrow(318, 58, 434, 74, useWal && step >= 4 ? "#1f7a4c" : step >= 3 && !useWal ? "#b8402e" : "#7c8a85", (useWal && step >= 4) || (step >= 3 && !useWal), useWal && step >= 4 ? "al-teal" : step >= 3 && !useWal ? "al-rust" : "al-slate")}
      ${useWal && step >= 3 ? arrow(130, 102, 210, 46, "#0b6863", true, "al-teal") : ""}
      ${badge}
    </svg>`;
  }

  if (id === "cp6_quorum_math") {
    const strict = mode === 1;
    const r1Ver = step >= 1 ? "v7 (OK)" : "v6";
    const r2Ver = strict && step >= 1 ? "v7 (OK)" : "v6 (Stale)";
    const r3Ver = strict && step >= 4 ? "v7 (Repaired!)" : step === 1 ? "Offline (v6)" : "v6 (Stale)";
    const r1Tone = step >= 1 ? "ok" : "idle";
    const r2Tone = strict && step >= 1 ? "ok" : step >= 1 ? "warn" : "idle";
    const r3Tone = strict && step >= 4 ? "ok" : step === 1 ? "bad" : step >= 2 ? "warn" : "idle";
    const badge =
      step === 0
        ? pill(280, 142, strict ? "w=2, r=2, n=3" : "w=1, r=1, n=3", "#0b6863")
        : step === 1
          ? pill(280, 142, strict ? "Write v7 -> R1, R2" : "Write v7 -> R1 only", "#0b6863")
          : step === 2
            ? pill(280, 142, strict ? "Read R2 & R3" : "Read R3 only!", strict ? "#0b6863" : "#c47c18")
            : step === 3
              ? pill(280, 142, strict ? "v7 > v6 -> Return v7" : "Returns Stale v6!", strict ? "#1f7a4c" : "#b8402e")
              : pill(280, 142, strict ? "Read Repair -> R3=v7" : "Stale Read Bug!", strict ? "#1f7a4c" : "#b8402e");

    return `<svg class="lesson-svg anim-svg" viewBox="0 0 560 162" role="img" aria-label="${esc(p(animData.labs[id].title))}">
      ${defs}
      <rect x="4" y="4" width="552" height="154" rx="12" fill="#fbf9f1" stroke="#d5d3bd"/>
      ${box(16, 18, 122, 46, n("writer"), strict ? "PUT v7 (w=2)" : "PUT v7 (w=1)", step === 1 ? "active" : "idle")}
      ${box(16, 80, 122, 46, n("reader"), strict ? "GET (r=2)" : "GET (r=1)", step >= 2 ? (step >= 3 && !strict ? "bad" : "active") : "idle")}
      ${box(210, 14, 102, 46, n("r1"), r1Ver, r1Tone)}
      ${box(328, 14, 102, 46, n("r2"), r2Ver, r2Tone)}
      ${box(444, 14, 100, 46, n("r3"), r3Ver, r3Tone)}
      ${arrow(138, 36, 206, 36, step === 1 ? "#0b6863" : "#7c8a85", step === 1, step === 1 ? "al-teal" : "al-slate")}
      ${strict ? arrow(138, 44, 326, 44, step === 1 ? "#0b6863" : "#7c8a85", step === 1, step === 1 ? "al-teal" : "al-slate") : ""}
      ${strict ? arrow(138, 96, 364, 64, step >= 2 ? "#0b6863" : "#7c8a85", step === 2 || step === 3, step >= 2 ? "al-teal" : "al-slate") : ""}
      ${arrow(138, 106, 482, 64, step >= 2 ? (strict ? "#c47c18" : "#b8402e") : "#7c8a85", step >= 2, step >= 2 ? (strict ? "al-gold" : "al-rust") : "al-slate")}
      ${strict && step >= 4 ? arrow(380, 96, 488, 64, "#1f7a4c", true, "al-teal") : ""}
      ${badge}
    </svg>`;
  }

  if (id === "cp7_mod_n") {
    const fixed = mode === 1;
    const n1Sub = step < 2 ? (fixed ? "S0 S1 S2 S3" : "k0 k3 k6 k9") : fixed ? "S0 S1 S2 (Stay)" : "k0 k4 k8 (Churn!)";
    const n2Sub = step < 2 ? (fixed ? "S4 S5 S6 S7" : "k1 k4 k7 k10") : fixed ? "S4 S5 S6 (Stay)" : "k1 k5 k9 (Churn!)";
    const n3Sub = step < 2 ? (fixed ? "S8 S9 S10 S11" : "k2 k5 k8 k11") : fixed ? "S8 S9 S10 (Stay)" : "k2 k6 k10 (Churn!)";
    const n4Sub = step < 1 ? "Not Added" : step === 1 ? "Joining..." : fixed ? "S3 S7 S11 (25%)" : "k3 k7 k11 (+75% Move!)";
    const oldTone = step >= 2 ? (fixed ? "ok" : "bad") : "idle";
    const newTone = step < 1 ? "idle" : step === 1 ? "active" : fixed ? "ok" : "warn";
    const badge =
      step === 0
        ? pill(280, 142, fixed ? "12 Fixed Shards" : "hash(k) % 3", "#0b6863")
        : step === 1
          ? pill(280, 142, fixed ? "Add N4 (Map Unchanged)" : "Add N4 -> Switch % 4!", fixed ? "#0b6863" : "#c47c18")
          : step === 2
            ? pill(280, 142, fixed ? "Hand Off S3, S7, S11" : "Every Node Shuffles!", fixed ? "#0b6863" : "#b8402e")
            : step === 3
              ? pill(280, 142, fixed ? "Only 25% Moved!" : "75% Keys Cross Net!", fixed ? "#1f7a4c" : "#b8402e")
              : pill(280, 142, fixed ? "Smooth Scale-Out OK" : "Rebalance Storm!", fixed ? "#1f7a4c" : "#b8402e");

    return `<svg class="lesson-svg anim-svg" viewBox="0 0 560 162" role="img" aria-label="${esc(p(animData.labs[id].title))}">
      ${defs}
      <rect x="4" y="4" width="552" height="154" rx="12" fill="#fbf9f1" stroke="#d5d3bd"/>
      ${box(16, 18, 120, 48, n("n1"), n1Sub, oldTone)}
      ${box(152, 18, 120, 48, n("n2"), n2Sub, oldTone)}
      ${box(288, 18, 120, 48, n("n3"), n3Sub, oldTone)}
      ${box(424, 18, 122, 48, n("n4"), n4Sub, newTone)}
      ${step >= 2 ? arrow(76, 66, 466, 66, fixed ? "#0b6863" : "#b8402e", true, fixed ? "al-teal" : "al-rust") : ""}
      ${step >= 2 ? arrow(212, 66, 480, 66, fixed ? "#0b6863" : "#b8402e", true, fixed ? "al-teal" : "al-rust") : ""}
      ${step >= 2 ? arrow(348, 66, 494, 66, fixed ? "#0b6863" : "#b8402e", true, fixed ? "al-teal" : "al-rust") : ""}
      ${!fixed && step >= 2 ? arrow(212, 84, 78, 68, "#b8402e", true, "al-rust") : ""}
      ${!fixed && step >= 2 ? arrow(348, 92, 214, 68, "#b8402e", true, "al-rust") : ""}
      ${badge}
    </svg>`;
  }

  if (id === "cp8_2pc_indoubt") {
    const outbox = mode === 1;
    const cTone = step === 2 ? "bad" : outbox && step >= 3 ? "ok" : step === 0 ? "active" : "idle";
    const cSub = outbox
      ? step === 2
        ? "Crash & Retry #901"
        : step >= 3
          ? "Resent Safely"
          : "Async Relay"
      : step >= 2
        ? "CRASHED!"
        : step === 1
          ? "Sent PREPARE"
          : "XA Coord";
    const p1Tone = outbox ? (step >= 1 ? "ok" : "active") : step >= 3 ? "bad" : step >= 1 ? "warn" : "idle";
    const p1Sub = outbox ? (step >= 1 ? "Local Commit + Outbox" : "Local ACID Tx") : step >= 3 ? "IN-DOUBT LOCKED!" : step >= 1 ? "Voted YES (Locked)" : "Ready";
    const p2Tone = outbox ? (step >= 3 ? "ok" : step === 2 ? "warn" : "idle") : step >= 3 ? "bad" : step >= 1 ? "warn" : "idle";
    const p2Sub = outbox ? (step >= 3 ? "Dedup #901 (OK!)" : step === 2 ? "2x Event #901" : "Waiting") : step >= 3 ? "IN-DOUBT LOCKED!" : step >= 1 ? "Voted YES (Locked)" : "Ready";
    const badge =
      step === 0
        ? pill(280, 142, outbox ? "Local ACID Only" : "Start XA 2PC", "#0b6863")
        : step === 1
          ? pill(280, 142, outbox ? "Commit Order + Outbox" : "PREPARE -> Both Lock", outbox ? "#1f7a4c" : "#c47c18")
          : step === 2
            ? pill(280, 142, outbox ? "Relay Crash & Duplicate!" : "COORDINATOR CRASH!", "#b8402e")
            : step === 3
              ? pill(280, 142, outbox ? "Idempotency Key Dedup!" : "480 Rows Stuck Locked!", outbox ? "#1f7a4c" : "#b8402e")
              : pill(280, 142, outbox ? "0 Cross-Locks · Safe!" : "Blocking Outage!", outbox ? "#1f7a4c" : "#b8402e");

    return `<svg class="lesson-svg anim-svg" viewBox="0 0 560 162" role="img" aria-label="${esc(p(animData.labs[id].title))}">
      ${defs}
      <rect x="4" y="4" width="552" height="154" rx="12" fill="#fbf9f1" stroke="#d5d3bd"/>
      ${box(196, 14, 168, 46, n("coord"), cSub, cTone)}
      ${box(24, 78, 174, 48, n("p1"), p1Sub, p1Tone)}
      ${box(362, 78, 174, 48, n("p2"), p2Sub, p2Tone)}
      ${outbox ? arrow(198, 92, 240, 62, step >= 1 ? "#0b6863" : "#7c8a85", step >= 1, step >= 1 ? "al-teal" : "al-slate") : arrow(240, 60, 150, 76, step >= 1 ? "#c47c18" : "#7c8a85", step === 1, step >= 1 ? "al-gold" : "al-slate")}
      ${arrow(320, 60, 412, 76, step >= 2 ? (outbox ? "#0b6863" : "#b8402e") : "#7c8a85", step >= 2, step >= 2 ? (outbox ? "al-teal" : "al-rust") : "al-slate")}
      ${badge}
    </svg>`;
  }

  if (id === "cp11_shuffle_secondary_sort") {
    const shufMode = mode === 1;
    const uSub = shufMode ? "Immutable Snapshot" : step >= 2 ? "LIVE DB OVERLOAD!" : "Live Prod DB";
    const uTone = shufMode ? (step >= 1 ? "active" : "idle") : step >= 2 ? "bad" : "warn";
    const sSub = shufMode ? (step >= 2 ? "Sort (uid, tag)" : "Hash Partition") : step >= 1 ? "10M Random RPCs!" : "Direct Calls";
    const sTone = shufMode ? (step >= 2 ? "active" : "idle") : step >= 1 ? "bad" : "idle";
    const jSub = shufMode ? (step >= 3 ? "1 User in RAM -> OK" : "Co-Partitioned") : step >= 3 ? "185m + Non-Det!" : "Waiting RPC";
    const jTone = shufMode ? (step >= 3 ? "ok" : "idle") : step >= 3 ? "bad" : "idle";
    const badge =
      step === 0
        ? pill(280, 142, "Join 10M Clicks x Users", "#0b6863")
        : step === 1
          ? pill(280, 142, shufMode ? "Tag (uid, 0:U / 1:C)" : "Loop 10M Live RPCs!", shufMode ? "#0b6863" : "#b8402e")
          : step === 2
            ? pill(280, 142, shufMode ? "Deterministic Sort" : "Prod DB Saturated!", shufMode ? "#0b6863" : "#b8402e")
            : step === 3
              ? pill(280, 142, shufMode ? "Stream Merge O(1) RAM" : "Live Mutates -> Drift!", shufMode ? "#1f7a4c" : "#b8402e")
              : pill(280, 142, shufMode ? "0 RPCs · 100% Repeatable" : "185m RPC Storm!", shufMode ? "#1f7a4c" : "#b8402e");

    return `<svg class="lesson-svg anim-svg" viewBox="0 0 560 162" role="img" aria-label="${esc(p(animData.labs[id].title))}">
      ${defs}
      <rect x="4" y="4" width="552" height="154" rx="12" fill="#fbf9f1" stroke="#d5d3bd"/>
      ${box(16, 18, 134, 46, n("clicks"), "10M Rows", step === 0 || step === 1 ? "active" : "idle")}
      ${box(16, 80, 134, 46, n("users"), uSub, uTone)}
      ${box(204, 48, 148, 52, n("shuf"), sSub, sTone)}
      ${box(400, 48, 144, 52, n("join"), jSub, jTone)}
      ${arrow(150, 40, 200, 62, step >= 1 ? (shufMode ? "#0b6863" : "#b8402e") : "#7c8a85", step >= 1, step >= 1 ? (shufMode ? "al-teal" : "al-rust") : "al-slate")}
      ${arrow(150, 102, 200, 84, step >= 1 ? (shufMode ? "#0b6863" : "#b8402e") : "#7c8a85", step >= 1, step >= 1 ? (shufMode ? "al-teal" : "al-rust") : "al-slate")}
      ${arrow(352, 74, 396, 74, step >= 2 ? (shufMode ? "#1f7a4c" : "#b8402e") : "#7c8a85", step >= 2, step >= 2 ? (shufMode ? "al-teal" : "al-rust") : "al-slate")}
      ${badge}
    </svg>`;
  }

  if (id === "cp8_write_skew_si") {
    const safe = mode === 1;
    const countVal = step <= 2 ? "2" : step === 3 ? (safe ? "1" : "0!") : safe ? "1 (OK)" : "0 (BUG!)";
    const rowATone = step >= 2 ? "warn" : "idle";
    const rowBTone = step >= 2 ? (safe ? "ok" : "bad") : "idle";
    const ruleTone = step >= 4 ? (safe ? "ok" : "bad") : step === 1 ? "active" : "idle";
    const bobSub = safe && step >= 1 && step <= 3 ? "Locked / Wait" : safe && step === 4 ? "Aborted / Safe" : step >= 2 ? "Set Bob=off" : "Reads 2";
    const badge =
      step === 0
        ? pill(280, 142, "on_call = 2", "#0b6863")
        : step === 1
          ? pill(280, 142, safe ? "FOR UPDATE Lock" : "Both read 2!", safe ? "#0b6863" : "#c47c18")
          : step === 2
            ? pill(280, 142, safe ? "Alice commits" : "Different rows!", safe ? "#0b6863" : "#c47c18")
            : step === 3
              ? pill(280, 142, safe ? "Bob sees 1!" : "Both commit!", safe ? "#1f7a4c" : "#b8402e")
              : pill(280, 142, safe ? "Safe: 1 On Call" : "0 On Call · Skew!", safe ? "#1f7a4c" : "#b8402e");

    return `<svg class="lesson-svg anim-svg" viewBox="0 0 560 162" role="img" aria-label="${esc(p(animData.labs[id].title))}">
      ${defs}
      <rect x="4" y="4" width="552" height="154" rx="12" fill="#fbf9f1" stroke="#d5d3bd"/>
      ${box(18, 22, 134, 48, n("alice"), step >= 2 ? "Set Alice=off" : "Reads 2", step === 0 || step === 2 ? "active" : "idle")}
      ${box(18, 86, 134, 48, n("bob"), bobSub, step === 4 ? (safe ? "ok" : "bad") : step >= 1 ? "warn" : "idle")}
      ${box(212, 18, 136, 42, n("rule"), "Count: " + countVal, ruleTone)}
      ${box(406, 22, 136, 46, n("rowA"), step >= 2 ? "on_call = OFF" : "on_call = ON", rowATone)}
      ${box(406, 86, 136, 46, n("rowB"), !safe && step >= 2 ? "on_call = OFF" : "on_call = ON", rowBTone)}
      ${arrow(152, 46, 402, 46, step >= 2 ? "#c47c18" : "#7c8a85", step >= 2, step >= 2 ? "al-gold" : "al-slate")}
      ${arrow(152, 110, 402, 110, step >= 2 ? (safe ? "#0b6863" : "#b8402e") : "#7c8a85", step >= 2, step >= 2 ? (safe ? "al-teal" : "al-rust") : "al-slate")}
      ${badge}
    </svg>`;
  }

  if (id === "cp9_fencing_token") {
    const fenced = mode === 1;
    const c1Sub = step === 0 ? (fenced ? "Token #33" : "Lease OK") : step === 1 || step === 2 ? "GC PAUSE!" : "Zombie Write!";
    const c1Tone = step === 1 || step === 2 ? "warn" : step >= 3 ? "bad" : "active";
    const c2Sub = step >= 2 ? (fenced ? "Token #34" : "New Lease") : "Idle";
    const c2Tone = step === 2 ? "active" : step >= 3 ? "ok" : "idle";
    const stSub = step >= 4 ? (fenced ? "Rejected #33!" : "CORRUPTED!") : step >= 2 ? (fenced ? "max_token=34" : "Client 2 OK") : "Clean";
    const stTone = step === 4 ? (fenced ? "ok" : "bad") : step === 2 ? "active" : "idle";
    const badge =
      step === 0
        ? pill(280, 140, fenced ? "Issue #33" : "Issue Lease", "#0b6863")
        : step === 1
          ? pill(280, 140, "15s GC Freeze!", "#c47c18")
          : step === 2
            ? pill(280, 140, fenced ? "Write #34 OK" : "Client 2 Writes", "#0b6863")
            : step === 3
              ? pill(280, 140, fenced ? "Late Write #33" : "Late Zombie Write", "#b8402e")
              : pill(280, 140, fenced ? "33 < 34 BLOCKED" : "OVERWRITTEN!", fenced ? "#1f7a4c" : "#b8402e");

    return `<svg class="lesson-svg anim-svg" viewBox="0 0 560 162" role="img" aria-label="${esc(p(animData.labs[id].title))}">
      ${defs}
      <rect x="4" y="4" width="552" height="154" rx="12" fill="#fbf9f1" stroke="#d5d3bd"/>
      ${box(16, 48, 120, 52, n("lock"), fenced ? "Monotonic #" : "No Token", step === 0 || step === 2 ? "active" : "idle")}
      ${box(198, 16, 144, 48, n("c1"), c1Sub, c1Tone)}
      ${box(198, 80, 144, 48, n("c2"), c2Sub, c2Tone)}
      ${box(402, 46, 142, 56, n("store"), stSub, stTone)}
      ${arrow(136, 62, 194, 42, step === 0 ? "#0b6863" : "#7c8a85", step === 0, step === 0 ? "al-teal" : "al-slate")}
      ${arrow(136, 86, 194, 102, step === 2 ? "#0b6863" : "#7c8a85", step === 2, step === 2 ? "al-teal" : "al-slate")}
      ${arrow(342, 102, 398, 84, step >= 2 ? "#0b6863" : "#7c8a85", step === 2, step >= 2 ? "al-teal" : "al-slate")}
      ${arrow(342, 42, 398, 62, step >= 3 ? "#b8402e" : "#7c8a85", step >= 3, step >= 3 ? "al-rust" : "al-slate")}
      ${badge}
    </svg>`;
  }

  if (id === "cp10_consensus_vs_2pc") {
    const healed = mode === 1;
    const isCut = (!healed && step >= 1) || (healed && step >= 1 && step <= 2);
    const n1Tone = step === 0 ? "active" : healed && step >= 4 ? "ok" : step >= 3 ? "bad" : "warn";
    const n3Tone = step >= 2 ? "ok" : "idle";
    const n45Tone = step >= 2 ? "active" : "idle";
    const n1Sub = healed && step >= 4 ? "Follower T5" : isCut ? "T4 (2/5 Stuck)" : "Leader T4";
    const n3Sub = step >= 2 ? "Leader T5 (3/5)" : "Follower T4";
    const badge =
      step === 0
        ? pill(280, 142, "Quorum = 3 / 5", "#0b6863")
        : step === 1
          ? pill(280, 142, "Partition: 2 | 3", "#b8402e")
          : step === 2
            ? pill(280, 142, "N3 Elected Term 5", "#1f7a4c")
            : step === 3
              ? pill(280, 142, healed ? "Link Healed · T5" : "N3 Commits · N1 Blocked", healed ? "#0b6863" : "#1f7a4c")
              : pill(280, 142, healed ? "N1 Steps Down (T5>T4)" : "Zero Split-Brain!", "#1f7a4c");

    return `<svg class="lesson-svg anim-svg" viewBox="0 0 560 162" role="img" aria-label="${esc(p(animData.labs[id].title))}">
      ${defs}
      <rect x="4" y="4" width="552" height="154" rx="12" fill="#fbf9f1" stroke="#d5d3bd"/>
      ${box(24, 22, 118, 44, n("n1"), n1Sub, n1Tone)}
      ${box(24, 82, 118, 42, n("n2"), healed && step >= 4 ? "Synced #88" : "Minority", step >= 4 && healed ? "ok" : "idle")}
      ${
        isCut
          ? `<line x1="214" y1="12" x2="214" y2="128" stroke="#b8402e" stroke-width="3" stroke-dasharray="6 4"/>`
          : `<line x1="144" y1="44" x2="262" y2="44" stroke="#0b6863" stroke-width="2" stroke-dasharray="4 3"/>`
      }
      ${box(264, 18, 128, 46, n("n3"), n3Sub, n3Tone)}
      ${box(424, 18, 114, 44, n("n4"), step >= 3 ? "ACK #88" : "Vote T5", n45Tone)}
      ${box(344, 80, 124, 44, n("n5"), step >= 2 ? "Vote T5" : "Follower", n45Tone)}
      ${arrow(392, 40, 420, 40, step >= 2 ? "#0b6863" : "#7c8a85", step >= 2, step >= 2 ? "al-teal" : "al-slate")}
      ${arrow(342, 64, 378, 78, step >= 2 ? "#0b6863" : "#7c8a85", step >= 2, step >= 2 ? "al-teal" : "al-slate")}
      ${badge}
    </svg>`;
  }

  // cp12_event_vs_proc_time: Event Time vs Processing Time & Watermark Stragglers
  const evMode = mode === 1;
  const w0Sub = step >= 4 ? (evMode ? "Fixed +1 (True)" : "Missed (-1)") : step >= 1 ? "Initial Close" : "Open";
  const w3Sub = step >= 4 ? (evMode ? "Clean (0 Fake)" : "FAKE SPIKE!") : step >= 2 ? "Current 10:03" : "Future";
  const w0Tone = step >= 4 ? (evMode ? "ok" : "warn") : step === 1 ? "active" : "idle";
  const w3Tone = step >= 4 ? (evMode ? "ok" : "bad") : step === 2 ? "active" : "idle";
  const badge =
    step === 0
      ? pill(280, 142, "event_time = 10:00:15", "#0b6863")
      : step === 1
        ? pill(280, 142, "Offline 3 min...", "#c47c18")
        : step === 2
          ? pill(280, 142, "Arrives @ 10:03:20", "#c47c18")
          : step === 3
            ? pill(280, 142, evMode ? "Route -> 10:00" : "Dump -> 10:03!", evMode ? "#0b6863" : "#b8402e")
            : pill(280, 142, evMode ? "Retract/Fix 10:00 OK" : "Fake 10:03 Spike!", evMode ? "#1f7a4c" : "#b8402e");

  return `<svg class="lesson-svg anim-svg" viewBox="0 0 560 162" role="img" aria-label="${esc(p(animData.labs[id].title))}">
    ${defs}
    <rect x="4" y="4" width="552" height="154" rx="12" fill="#fbf9f1" stroke="#d5d3bd"/>
    ${box(18, 44, 120, 52, n("phone"), "Click 10:00:15", step === 0 ? "active" : "idle")}
    ${box(186, 44, 132, 52, n("net"), step >= 2 ? "Online 10:03:20" : "Tunnel Offline", step === 1 || step === 2 ? "warn" : "idle")}
    ${box(384, 16, 154, 48, n("w1000"), w0Sub, w0Tone)}
    ${box(384, 78, 154, 48, n("w1003"), w3Sub, w3Tone)}
    ${arrow(138, 70, 182, 70, step >= 1 ? "#c47c18" : "#7c8a85", step >= 1, step >= 1 ? "al-gold" : "al-slate")}
    ${arrow(318, 60, 380, 42, step >= 3 && evMode ? "#0b6863" : "#7c8a85", step >= 3 && evMode, step >= 3 && evMode ? "al-teal" : "al-slate")}
    ${arrow(318, 82, 380, 98, step >= 3 && !evMode ? "#b8402e" : "#7c8a85", step >= 3 && !evMode, step >= 3 && !evMode ? "al-rust" : "al-slate")}
    ${badge}
  </svg>`;
}

export function renderAnimLabHtml(firstCheckpointId: string, zh: boolean): string {
  if (!isAnimLab(firstCheckpointId)) return "";
  const id = firstCheckpointId;
  const st = labStates[id];
  const lab = animData.labs[id];
  const ui = animData.ui;
  const p = (pair: Pair) => pair[zh ? 1 : 0];

  const modeBtns = ([0, 1] as const)
    .map(
      (m) =>
        `<button data-action="animMode-${id}-${m}" class="${st.mode === m ? "active" : ""}">${esc(p(lab.modes[m] as unknown as Pair))}</button>`,
    )
    .join("");
  const stepText = p(ui.stepLabel as unknown as Pair)
    .replace("{i}", String(st.step + 1))
    .replace("{n}", "5");
  const narration = p(lab.steps[st.step][st.mode] as unknown as Pair);
  const svg = renderSvgForLab(id, st.step, st.mode, p);

  return `<section class="anim-lab" id="anim-${id}">
    <div class="anim-head">
      <span class="lesson-badge anim-badge">▶ ${esc(p(ui.badge as unknown as Pair))}</span>
      <span class="chip">${esc(stepText)}</span>
    </div>
    <h3>${esc(p(lab.title as unknown as Pair))}</h3>
    <div class="anim-modes">
      <span class="fine">${esc(p(ui.modeLabel as unknown as Pair))}</span>
      <div class="wb-tabs">${modeBtns}</div>
    </div>
    ${svg}
    <p class="anim-narration" aria-live="polite">${esc(narration)}</p>
    <div class="anim-controls">
      <button data-action="animPrev-${id}" ${st.step === 0 ? "disabled" : ""}>${esc(p(ui.prev as unknown as Pair))}</button>
      <button data-action="animNext-${id}" class="primary" ${st.step >= 4 ? "disabled" : ""}>${esc(p(ui.next as unknown as Pair))}</button>
      <button data-action="animReset-${id}">${esc(p(ui.reset as unknown as Pair))}</button>
    </div>
  </section>`;
}
