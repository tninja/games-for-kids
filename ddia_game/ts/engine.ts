export const topic = "sec_replication_ryw";
export const policies = ["near", "primary", "wait", "position"] as const;
export type Policy = (typeof policies)[number];
export interface Config {
  policy: Policy;
  lag: number;
  storm: boolean;
  second: boolean;
}
export const initial: Config = { policy: "near", lag: 160, storm: false, second: true };
export type NodeId = "C" | "L" | "A" | "B";
export interface Frame {
  time: number;
  event: "submit" | "commit" | "ack" | "apply" | "read" | "hold" | "fresh" | "stale";
  from: NodeId;
  to: NodeId;
  lsn: Record<NodeId, number>;
}

// Each trial starts at log position 40. The client keeps the acknowledged
// position, even if a later read serves an older snapshot.
export function trace(config: Config, think = 12, jitter = 0) {
  const frames: Frame[] = [];
  const queue: { time: number; run: () => void }[] = [];
  const lsn = { C: 40, L: 40, A: 40, B: 40 };
  const readAt = 10 + think;
  let time = 0;
  let result = { latency: 0, stale: false, leader: false };
  const at = (time: number, run: () => void) => queue.push({ time, run });
  const record = (event: Frame["event"], from: NodeId, to: NodeId) =>
    frames.push({ time, event, from, to, lsn: { ...lsn } });
  const applyA = 4 + config.lag + jitter + (config.storm ? 300 : 0);
  const applyB = 4 + Math.ceil((config.lag + jitter) / 2);
  at(0, () => record("submit", "C", "L"));
  at(4, () => {
    lsn.L++;
    record("commit", "L", "L");
  });
  at(10, () => {
    lsn.C = lsn.L;
    record("ack", "L", "C");
  });
  at(applyA, () => {
    lsn.A = lsn.L;
    record("apply", "L", "A");
  });
  if (config.second)
    at(applyB, () => {
      lsn.B = lsn.L;
      record("apply", "L", "B");
    });
  at(readAt, () => {
    let target: NodeId = "A";
    if (config.policy === "primary") target = "L";
    if (config.policy === "position" && lsn.A < lsn.C) target = config.second && lsn.B >= lsn.C ? "B" : "L";
    record("read", "C", target);
    const waiting = config.policy === "wait" && lsn.A < lsn.C;
    if (waiting) record("hold", "A", "A");
    at(waiting ? applyA : time, () => {
      const stale = lsn[target] < lsn.C;
      const cost = target === "L" ? 84 : target === "B" ? 36 : 12;
      at(time + cost, () => {
        result = { latency: time - readAt, stale, leader: target === "L" };
        record(stale ? "stale" : "fresh", target, "C");
      });
    });
  });
  while (queue.length) {
    // Stable sort gives already scheduled deliveries priority at equal times.
    queue.sort((a, b) => a.time - b.time);
    const next = queue.shift()!;
    time = next.time;
    next.run();
  }
  return { frames, ...result };
}

export function benchmark(config: Config, seed = 41) {
  const random = (range: number) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor((range * seed) / 4294967296);
  };
  const latency: number[] = [];
  let failures = 0,
    leaders = 0;
  for (let i = 0; i < 1000; i++) {
    const trial = trace(config, random(241), random(41));
    failures += Number(trial.stale);
    leaders += Number(trial.leader);
    latency.push(trial.latency);
  }
  latency.sort((a, b) => a - b);
  return { failures, p99: latency[989], leaderPercent: leaders / 10 };
}
export type Report = ReturnType<typeof benchmark>;

export function qualifies(report: Report) {
  return report.failures === 0 && report.p99 < 100 && report.leaderPercent <= 50;
}

export function freshWorld() {
  return {
    version: 1,
    language: "zh",
    seconds: 0,
    speed: 1,
    voyage: 0,
    backlog: 12,
    delivered: 0,
    explored: false,
    witnessed: false,
    mastered: false,
    deployment: null as Config | null,
  };
}
export type World = ReturnType<typeof freshWorld>;
export const speeds = [0, 1, 2, 5, 10];
export const crossing = 6;

export function advance(world: World, inLab: boolean) {
  if (inLab) return;
  for (let i = 0; i < world.speed; i++) {
    world.seconds++;
    if (world.voyage > 0 && world.voyage < crossing) world.voyage++;
    const arrivals = 2;
    const capacity = world.deployment ? (world.deployment.second ? 5 : 3) : 1;
    const shipped = Math.min(world.backlog + arrivals, capacity);
    world.backlog += arrivals - shipped;
    world.delivered += shipped;
  }
}

export function deploy(world: World, config: Config) {
  if (world.voyage !== crossing || !world.witnessed || !qualifies(benchmark(config))) return false;
  world.deployment = { ...config };
  world.mastered = true;
  return true;
}

export function restore(raw: string): World {
  const w = JSON.parse(raw);
  const d = w?.deployment;
  const validConfig =
    d &&
    policies.includes(d.policy) &&
    typeof d.storm === "boolean" &&
    typeof d.second === "boolean" &&
    Number.isInteger(d.lag) &&
    d.lag >= 20 &&
    d.lag <= 300 &&
    d.lag % 10 === 0;
  if (
    w?.version !== 1 ||
    !["zh", "en"].includes(w.language) ||
    !speeds.includes(w.speed) ||
    ![w.seconds, w.voyage, w.backlog, w.delivered].every((n) => Number.isSafeInteger(n) && n >= 0) ||
    w.voyage > crossing ||
    ![w.explored, w.witnessed, w.mastered].every((b) => typeof b === "boolean") ||
    (w.witnessed && !w.explored) ||
    w.mastered !== (d !== null) ||
    (d !== null && (!validConfig || !w.witnessed || w.voyage !== crossing || !qualifies(benchmark(d))))
  )
    throw new Error("Invalid voyage");
  return w;
}
