import { initial, trace, type Frame, type NodeId } from "./engine";

// Teaching checkpoints use the same event times and replica snapshots as the lab.
function stop(frames: Frame[], event: Frame["event"], to?: NodeId) {
  const frame = frames.find((f) => f.event === event && (!to || f.to === to));
  if (!frame) throw new Error("Missing lesson event: " + event);
  return frame;
}
const calm = trace(initial).frames;
const storm = { ...initial, storm: true };
const delayed = trace(storm, 200).frames;
const routed = trace({ ...storm, policy: "position" }, 200).frames;
export const stops = [
  { frame: stop(calm, "submit"), role: "C", text: "first", next: "order" },
  { frame: stop(calm, "commit"), role: "L", text: "ledger", next: "takeReceipt" },
  { frame: stop(calm, "ack"), role: "C", text: "receipt", next: "tryRead" },
  { frame: stop(calm, "read"), role: "A", text: "predict", next: "predict" },
  { frame: stop(calm, "stale"), role: "A", text: "explainOld", next: "watchB" },
  { frame: stop(calm, "apply", "B"), role: "B", text: "firstCopy", next: "catchUp" },
  { frame: stop(calm, "apply", "A"), role: "A", text: "caught", next: "weather" },
  { frame: stop(delayed, "stale"), role: "A", text: "late", next: "choose" },
  { frame: stop(routed, "fresh"), role: "B", text: "takeaway", next: "applyCheck" },
  { frame: stop(routed, "fresh"), role: "C", text: "transferQuestion", next: "transfer" },
  { frame: stop(routed, "fresh"), role: "C", text: "applyIt", next: "trial" },
] as const;

export function canServe(frame: Frame, node: "L" | "A" | "B") {
  return frame.lsn[node] >= frame.lsn.C;
}

export const explanations = {
  submit: "eSubmit",
  commit: "eCommit",
  ack: "eAck",
  apply: "eApply",
  read: "eRead",
  hold: "eHold",
  fresh: "eFresh",
  stale: "eStale",
} as const satisfies Record<Frame["event"], string>;
