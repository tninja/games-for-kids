import {
  ch1LeafTopics,
  checkpointAnswers,
  decisionAnswers,
  emptyCh1Deployments,
  isValidAnalyticsConfig,
  isValidCloudConfig,
  isValidComplianceConfig,
  isValidDistributedConfig,
  missionCheckpoints,
  missions,
  missionTopics,
  qualifiesAnalytics,
  qualifiesCloud,
  qualifiesCompliance,
  qualifiesDistributed,
  runTradeFair,
  type AnalyticsConfig,
  type Ch1Deployments,
  type CloudConfig,
  type ComplianceConfig,
  type DistributedConfig,
  type MissionId,
} from "./ch1";
import {
  ch2CheckpointAnswers,
  ch2LeafTopics,
  ch2MissionCheckpoints,
  ch2Missions,
  ch2MissionTopics,
  emptyCh2Deployments,
  isValidMaintainabilityConfig,
  isValidPerformanceConfig,
  isValidReliabilityConfig,
  isValidScalabilityConfig,
  isValidTimelinesConfig,
  qualifiesMaintainability,
  qualifiesPerformance,
  qualifiesReliability,
  qualifiesScalability,
  qualifiesTimelines,
  runMarketDay,
  type Ch2Deployments,
  type Ch2MissionId,
  type MaintainabilityConfig,
  type PerformanceConfig,
  type ReliabilityConfig,
  type ScalabilityConfig,
  type TimelinesConfig,
} from "./ch2";
import {
  ch3CheckpointAnswers,
  ch3LeafTopics,
  ch3MissionCheckpoints,
  ch3Missions,
  ch3MissionTopics,
  emptyCh3Deployments,
  isValidDataFramesConfig,
  isValidEventSourcingConfig,
  isValidGraphConfig,
  isValidLocalityConfig,
  isValidRelDocConfig,
  qualifiesDataFrames,
  qualifiesEventSourcing,
  qualifiesGraph,
  qualifiesLocality,
  qualifiesRelDoc,
  runRegistryShowcase,
  type Ch3Deployments,
  type Ch3MissionId,
  type DataFramesConfig,
  type EventSourcingConfig,
  type GraphConfig,
  type LocalityConfig,
  type RelDocConfig,
} from "./ch3";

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

export type PlayableIsland = 1 | 2 | 3 | 6;
export const playableIslands: readonly PlayableIsland[] = [1, 2, 3, 6];
export const playableLeafTopics: readonly string[] = [...ch1LeafTopics, ...ch2LeafTopics, ...ch3LeafTopics, topic];
export const allCheckpointAnswers: Record<string, number> = {
  ...checkpointAnswers,
  ...ch2CheckpointAnswers,
  ...ch3CheckpointAnswers,
};

export interface World {
  version: 2;
  language: "zh" | "en";
  seconds: number;
  speed: number;
  location: PlayableIsland;
  sailingTo: PlayableIsland | null;
  voyage: number;
  backlog: number;
  delivered: number;
  ch1Backlog: number;
  ch1Delivered: number;
  ch2Backlog: number;
  ch2Delivered: number;
  ch3Backlog: number;
  ch3Delivered: number;
  prefaceSeen: boolean;
  exploredTopics: string[];
  masteredTopics: string[];
  witnessed: boolean;
  deployment: Config | null;
  ch1Checkpoints: string[];
  ch1Deployments: Ch1Deployments;
  ch1SynthesisPassed: boolean;
  ch2Deployments: Ch2Deployments;
  ch2SynthesisPassed: boolean;
  ch3Deployments: Ch3Deployments;
  ch3SynthesisPassed: boolean;
  decisionsSolved: number[];
}

export function freshWorld(): World {
  return {
    version: 2,
    language: "zh",
    seconds: 0,
    speed: 1,
    location: 1,
    sailingTo: null,
    voyage: 0,
    backlog: 12,
    delivered: 0,
    ch1Backlog: 16,
    ch1Delivered: 0,
    ch2Backlog: 18,
    ch2Delivered: 0,
    ch3Backlog: 18,
    ch3Delivered: 0,
    prefaceSeen: false,
    exploredTopics: [],
    masteredTopics: [],
    witnessed: false,
    deployment: null,
    ch1Checkpoints: [],
    ch1Deployments: emptyCh1Deployments(),
    ch1SynthesisPassed: false,
    ch2Deployments: emptyCh2Deployments(),
    ch2SynthesisPassed: false,
    ch3Deployments: emptyCh3Deployments(),
    ch3SynthesisPassed: false,
    decisionsSolved: [],
  };
}

export const speeds = [0, 1, 2, 5, 10];
export const crossing = 6;

export function addUnique(list: string[], ids: readonly string[]) {
  for (const id of ids) {
    if (!list.includes(id)) list.push(id);
  }
}

export function markExplored(world: World, ids: readonly string[]) {
  addUnique(world.exploredTopics, ids);
}

export function ch1DeployedCount(world: World) {
  return missions.filter((m) => world.ch1Deployments[m] !== null).length;
}

export function ch1Capacity(world: World) {
  return 1 + ch1DeployedCount(world) + (world.ch1SynthesisPassed ? 1 : 0);
}

export function ch2DeployedCount(world: World) {
  return ch2Missions.filter((m) => world.ch2Deployments[m] !== null).length;
}

export function ch2Capacity(world: World) {
  return 1 + ch2DeployedCount(world) + (world.ch2SynthesisPassed ? 1 : 0);
}

export function ch3DeployedCount(world: World) {
  return ch3Missions.filter((m) => world.ch3Deployments[m] !== null).length;
}

export function ch3Capacity(world: World) {
  return 1 + ch3DeployedCount(world) + (world.ch3SynthesisPassed ? 1 : 0);
}

export function isChapterFinished(world: World, chapter: number) {
  if (chapter === 1) return world.ch1SynthesisPassed;
  if (chapter === 2) return world.ch2SynthesisPassed;
  if (chapter === 3) return world.ch3SynthesisPassed;
  if (chapter === 6) return world.deployment !== null;
  return false;
}

export function finishedChapters(world: World) {
  return playableIslands.filter((n) => isChapterFinished(world, n));
}

export function isIslandScouted(world: World, chapter: number) {
  return !playableIslands.includes(chapter as PlayableIsland) && world.decisionsSolved.includes(chapter);
}

export function recordIslandDecision(world: World, chapter: number, choice: number) {
  if (!(chapter in decisionAnswers)) return false;
  const correct = decisionAnswers[chapter] === choice;
  if (correct && !world.decisionsSolved.includes(chapter)) {
    world.decisionsSolved.push(chapter);
  }
  return correct;
}

export function isDockedAt(world: World, island: PlayableIsland) {
  return world.sailingTo === null && world.location === island;
}

export function startVoyage(world: World, target: PlayableIsland) {
  if (world.sailingTo === target || isDockedAt(world, target)) return false;
  world.sailingTo = target;
  world.voyage = 1;
  if (!world.speed) world.speed = 1;
  return true;
}

export function advance(world: World, inLab: boolean) {
  if (inLab) return;
  for (let i = 0; i < world.speed; i++) {
    world.seconds++;
    if (world.sailingTo !== null) {
      if (world.voyage < crossing) world.voyage++;
      if (world.voyage >= crossing) {
        world.location = world.sailingTo;
        world.sailingTo = null;
        world.voyage = world.location === 6 ? crossing : 0;
      }
    }
    const ch6Arrivals = 2;
    const ch6Cap = world.deployment ? (world.deployment.second ? 5 : 3) : 1;
    const ch6Shipped = Math.min(world.backlog + ch6Arrivals, ch6Cap);
    world.backlog += ch6Arrivals - ch6Shipped;
    world.delivered += ch6Shipped;

    const ch1Arrivals = 2;
    const ch1Cap = ch1Capacity(world);
    const ch1Shipped = Math.min(world.ch1Backlog + ch1Arrivals, ch1Cap);
    world.ch1Backlog += ch1Arrivals - ch1Shipped;
    world.ch1Delivered += ch1Shipped;

    const ch2Arrivals = 2;
    const ch2Cap = ch2Capacity(world);
    const ch2Shipped = Math.min(world.ch2Backlog + ch2Arrivals, ch2Cap);
    world.ch2Backlog += ch2Arrivals - ch2Shipped;
    world.ch2Delivered += ch2Shipped;

    const ch3Arrivals = 2;
    const ch3Cap = ch3Capacity(world);
    const ch3Shipped = Math.min(world.ch3Backlog + ch3Arrivals, ch3Cap);
    world.ch3Backlog += ch3Arrivals - ch3Shipped;
    world.ch3Delivered += ch3Shipped;
  }
}

export function deploy(world: World, config: Config) {
  if (!isDockedAt(world, 6) || !world.witnessed || !qualifies(benchmark(config))) return false;
  world.deployment = { ...config };
  markExplored(world, [topic]);
  addUnique(world.masteredTopics, [topic]);
  return true;
}

export function missionCheckpointsComplete(world: World, mission: MissionId) {
  return missionCheckpoints[mission].every((id) => world.ch1Checkpoints.includes(id));
}

export function ch2MissionCheckpointsComplete(world: World, mission: Ch2MissionId) {
  return ch2MissionCheckpoints[mission].every((id) => world.ch1Checkpoints.includes(id));
}

export function ch3MissionCheckpointsComplete(world: World, mission: Ch3MissionId) {
  return ch3MissionCheckpoints[mission].every((id) => world.ch1Checkpoints.includes(id));
}

export function recordCheckpoint(world: World, id: string, choice: number) {
  if (!(id in allCheckpointAnswers)) return false;
  const correct = allCheckpointAnswers[id] === choice;
  if (correct) addUnique(world.ch1Checkpoints, [id]);
  return correct;
}

export type Ch1MissionConfig =
  | { mission: "analytics"; config: AnalyticsConfig }
  | { mission: "cloud"; config: CloudConfig }
  | { mission: "distributed"; config: DistributedConfig }
  | { mission: "compliance"; config: ComplianceConfig };

export function deployCh1(world: World, payload: Ch1MissionConfig) {
  if (!isDockedAt(world, 1)) return false;
  if (!missionCheckpointsComplete(world, payload.mission)) return false;
  const nextDeployments: Ch1Deployments = { ...world.ch1Deployments };
  if (payload.mission === "analytics") {
    if (!qualifiesAnalytics(payload.config)) return false;
    nextDeployments.analytics = { ...payload.config };
  } else if (payload.mission === "cloud") {
    if (!qualifiesCloud(payload.config)) return false;
    nextDeployments.cloud = { ...payload.config };
  } else if (payload.mission === "distributed") {
    if (!qualifiesDistributed(payload.config)) return false;
    nextDeployments.distributed = { ...payload.config };
  } else {
    if (!qualifiesCompliance(payload.config, world.ch1Deployments)) return false;
    nextDeployments.compliance = { ...payload.config };
  }
  world.ch1Deployments = nextDeployments;
  if (
    payload.mission !== "compliance" &&
    world.ch1Deployments.compliance &&
    !qualifiesCompliance(world.ch1Deployments.compliance, world.ch1Deployments)
  ) {
    world.ch1Deployments.compliance = null;
    world.masteredTopics = world.masteredTopics.filter((id) => !missionTopics.compliance.includes(id));
    world.ch1SynthesisPassed = false;
  }
  if (world.ch1SynthesisPassed && !runTradeFair(world.ch1Deployments).passed) {
    world.ch1SynthesisPassed = false;
  }
  markExplored(world, missionTopics[payload.mission]);
  addUnique(world.masteredTopics, missionTopics[payload.mission]);
  return true;
}

export function completeCh1Synthesis(world: World) {
  if (!isDockedAt(world, 1)) return false;
  if (!runTradeFair(world.ch1Deployments).passed) return false;
  world.ch1SynthesisPassed = true;
  return true;
}

export type Ch2MissionConfig =
  | { mission: "timelines"; config: TimelinesConfig }
  | { mission: "performance"; config: PerformanceConfig }
  | { mission: "reliability"; config: ReliabilityConfig }
  | { mission: "scalability"; config: ScalabilityConfig }
  | { mission: "maintainability"; config: MaintainabilityConfig };

export function deployCh2(world: World, payload: Ch2MissionConfig) {
  if (!isDockedAt(world, 2)) return false;
  if (!ch2MissionCheckpointsComplete(world, payload.mission)) return false;
  const next: Ch2Deployments = { ...world.ch2Deployments };
  if (payload.mission === "timelines") {
    if (!qualifiesTimelines(payload.config)) return false;
    next.timelines = { ...payload.config };
  } else if (payload.mission === "performance") {
    if (!qualifiesPerformance(payload.config)) return false;
    next.performance = { ...payload.config };
  } else if (payload.mission === "reliability") {
    if (!qualifiesReliability(payload.config)) return false;
    next.reliability = { ...payload.config };
  } else if (payload.mission === "scalability") {
    if (!qualifiesScalability(payload.config)) return false;
    next.scalability = { ...payload.config };
  } else {
    if (!qualifiesMaintainability(payload.config)) return false;
    next.maintainability = { ...payload.config };
  }
  world.ch2Deployments = next;
  if (world.ch2SynthesisPassed && !runMarketDay(world.ch2Deployments).passed) {
    world.ch2SynthesisPassed = false;
  }
  markExplored(world, ch2MissionTopics[payload.mission]);
  addUnique(world.masteredTopics, ch2MissionTopics[payload.mission]);
  return true;
}

export function completeCh2Synthesis(world: World) {
  if (!isDockedAt(world, 2)) return false;
  if (!runMarketDay(world.ch2Deployments).passed) return false;
  world.ch2SynthesisPassed = true;
  return true;
}

export type Ch3MissionConfig =
  | { mission: "relational_doc"; config: RelDocConfig }
  | { mission: "locality_schema"; config: LocalityConfig }
  | { mission: "graphs"; config: GraphConfig }
  | { mission: "event_sourcing"; config: EventSourcingConfig }
  | { mission: "dataframes"; config: DataFramesConfig };

export function deployCh3(world: World, payload: Ch3MissionConfig) {
  if (!isDockedAt(world, 3)) return false;
  if (!ch3MissionCheckpointsComplete(world, payload.mission)) return false;
  const next: Ch3Deployments = { ...world.ch3Deployments };
  if (payload.mission === "relational_doc") {
    if (!qualifiesRelDoc(payload.config)) return false;
    next.relational_doc = { ...payload.config };
  } else if (payload.mission === "locality_schema") {
    if (!qualifiesLocality(payload.config)) return false;
    next.locality_schema = { ...payload.config };
  } else if (payload.mission === "graphs") {
    if (!qualifiesGraph(payload.config)) return false;
    next.graphs = { ...payload.config };
  } else if (payload.mission === "event_sourcing") {
    if (!qualifiesEventSourcing(payload.config)) return false;
    next.event_sourcing = { ...payload.config };
  } else {
    if (!qualifiesDataFrames(payload.config)) return false;
    next.dataframes = { ...payload.config };
  }
  world.ch3Deployments = next;
  if (world.ch3SynthesisPassed && !runRegistryShowcase(world.ch3Deployments).passed) {
    world.ch3SynthesisPassed = false;
  }
  markExplored(world, ch3MissionTopics[payload.mission]);
  addUnique(world.masteredTopics, ch3MissionTopics[payload.mission]);
  return true;
}

export function completeCh3Synthesis(world: World) {
  if (!isDockedAt(world, 3)) return false;
  if (!runRegistryShowcase(world.ch3Deployments).passed) return false;
  world.ch3SynthesisPassed = true;
  return true;
}

function validCh6Config(d: unknown): d is Config {
  const c = d as Config;
  return (
    !!c &&
    policies.includes(c.policy) &&
    typeof c.storm === "boolean" &&
    typeof c.second === "boolean" &&
    Number.isInteger(c.lag) &&
    c.lag >= 20 &&
    c.lag <= 300 &&
    c.lag % 10 === 0
  );
}

function restoreV1(w: Record<string, unknown>): World {
  const d = w.deployment;
  const speed = w.speed as number;
  const seconds = w.seconds as number;
  const voyage = w.voyage as number;
  const backlog = w.backlog as number;
  const delivered = w.delivered as number;
  const explored = w.explored;
  const witnessed = w.witnessed;
  const mastered = w.mastered;
  const language = w.language;

  if (
    (language !== "zh" && language !== "en") ||
    !speeds.includes(speed) ||
    ![seconds, voyage, backlog, delivered].every((n) => Number.isSafeInteger(n) && n >= 0) ||
    voyage > crossing ||
    ![explored, witnessed, mastered].every((b) => typeof b === "boolean") ||
    (witnessed && !explored) ||
    mastered !== (d !== null) ||
    (d !== null && (!validCh6Config(d) || !witnessed || voyage !== crossing || !qualifies(benchmark(d))))
  )
    throw new Error("Invalid voyage");

  const next = freshWorld();
  next.language = language;
  next.seconds = seconds;
  next.speed = speed;
  next.location = voyage === crossing ? 6 : 1;
  next.sailingTo = voyage > 0 && voyage < crossing ? 6 : null;
  next.voyage = voyage;
  next.backlog = backlog;
  next.delivered = delivered;
  next.prefaceSeen = true;
  next.exploredTopics = explored ? [topic] : [];
  next.masteredTopics = mastered ? [topic] : [];
  next.witnessed = witnessed as boolean;
  next.deployment = d ? { ...(d as Config) } : null;
  return next;
}

export function restore(raw: string): World {
  const w = JSON.parse(raw);
  if (!w || typeof w !== "object") throw new Error("Invalid voyage");
  if (w.version === 1) return restoreV1(w);
  if (w.version !== 2) throw new Error("Invalid voyage");

  // Backfill newer fields for earlier v2 saves created before Chapters 2-3 or scout badges existed.
  if (w.ch2Backlog === undefined) w.ch2Backlog = 18;
  if (w.ch2Delivered === undefined) w.ch2Delivered = 0;
  if (w.ch2Deployments === undefined) w.ch2Deployments = emptyCh2Deployments();
  if (w.ch2SynthesisPassed === undefined) w.ch2SynthesisPassed = false;
  if (w.ch3Backlog === undefined) w.ch3Backlog = 18;
  if (w.ch3Delivered === undefined) w.ch3Delivered = 0;
  if (w.ch3Deployments === undefined) w.ch3Deployments = emptyCh3Deployments();
  if (w.ch3SynthesisPassed === undefined) w.ch3SynthesisPassed = false;
  if (w.decisionsSolved === undefined) w.decisionsSolved = [];

  const d = w.deployment;
  const ch1 = w.ch1Deployments;
  const ch2 = w.ch2Deployments;
  const ch3 = w.ch3Deployments;
  const validIsland = (n: unknown): n is PlayableIsland => n === 1 || n === 2 || n === 3 || n === 6;
  const uniqueStrings = (arr: unknown, allowed: readonly string[]) =>
    Array.isArray(arr) &&
    arr.every((x) => typeof x === "string" && allowed.includes(x)) &&
    new Set(arr).size === arr.length;
  const validDecisions = (arr: unknown) =>
    Array.isArray(arr) &&
    arr.every((x) => Number.isInteger(x) && (x as number) in decisionAnswers) &&
    new Set(arr).size === arr.length;

  if (
    (w.language !== "zh" && w.language !== "en") ||
    !speeds.includes(w.speed) ||
    ![
      w.seconds,
      w.voyage,
      w.backlog,
      w.delivered,
      w.ch1Backlog,
      w.ch1Delivered,
      w.ch2Backlog,
      w.ch2Delivered,
      w.ch3Backlog,
      w.ch3Delivered,
    ].every((n) => Number.isSafeInteger(n) && n >= 0) ||
    w.voyage > crossing ||
    !validIsland(w.location) ||
    !(w.sailingTo === null || (validIsland(w.sailingTo) && w.sailingTo !== w.location)) ||
    (w.sailingTo !== null && (w.voyage < 1 || w.voyage >= crossing)) ||
    (w.sailingTo === null &&
      ((w.location === 6 && w.voyage !== crossing) ||
        ((w.location === 1 || w.location === 2 || w.location === 3) && w.voyage !== 0))) ||
    typeof w.prefaceSeen !== "boolean" ||
    typeof w.witnessed !== "boolean" ||
    typeof w.ch1SynthesisPassed !== "boolean" ||
    typeof w.ch2SynthesisPassed !== "boolean" ||
    typeof w.ch3SynthesisPassed !== "boolean" ||
    !uniqueStrings(w.exploredTopics, playableLeafTopics) ||
    !uniqueStrings(w.masteredTopics, playableLeafTopics) ||
    !(w.masteredTopics as string[]).every((id) => (w.exploredTopics as string[]).includes(id)) ||
    !uniqueStrings(w.ch1Checkpoints, Object.keys(allCheckpointAnswers)) ||
    !validDecisions(w.decisionsSolved) ||
    (w.witnessed && !(w.exploredTopics as string[]).includes(topic)) ||
    !ch1 ||
    typeof ch1 !== "object" ||
    !ch2 ||
    typeof ch2 !== "object" ||
    !ch3 ||
    typeof ch3 !== "object"
  )
    throw new Error("Invalid voyage");

  const ch6Mastered = (w.masteredTopics as string[]).includes(topic);
  if (ch6Mastered !== (d !== null)) throw new Error("Invalid voyage");
  if (d !== null && (!validCh6Config(d) || !w.witnessed || !qualifies(benchmark(d)))) throw new Error("Invalid voyage");

  if (ch1.analytics !== null && (!isValidAnalyticsConfig(ch1.analytics) || !qualifiesAnalytics(ch1.analytics)))
    throw new Error("Invalid voyage");
  if (ch1.cloud !== null && (!isValidCloudConfig(ch1.cloud) || !qualifiesCloud(ch1.cloud)))
    throw new Error("Invalid voyage");
  if (ch1.distributed !== null && (!isValidDistributedConfig(ch1.distributed) || !qualifiesDistributed(ch1.distributed)))
    throw new Error("Invalid voyage");
  if (
    ch1.compliance !== null &&
    (!isValidComplianceConfig(ch1.compliance) || !qualifiesCompliance(ch1.compliance, ch1))
  )
    throw new Error("Invalid voyage");

  for (const m of missions) {
    const deployed = ch1[m] !== null;
    const allMastered = missionTopics[m].every((id) => (w.masteredTopics as string[]).includes(id));
    const anyMastered = missionTopics[m].some((id) => (w.masteredTopics as string[]).includes(id));
    if (deployed !== allMastered || anyMastered !== allMastered) throw new Error("Invalid voyage");
    if (deployed && !missionCheckpoints[m].every((id) => (w.ch1Checkpoints as string[]).includes(id)))
      throw new Error("Invalid voyage");
  }
  if (w.ch1SynthesisPassed && !runTradeFair(ch1).passed) throw new Error("Invalid voyage");

  if (ch2.timelines !== null && (!isValidTimelinesConfig(ch2.timelines) || !qualifiesTimelines(ch2.timelines)))
    throw new Error("Invalid voyage");
  if (ch2.performance !== null && (!isValidPerformanceConfig(ch2.performance) || !qualifiesPerformance(ch2.performance)))
    throw new Error("Invalid voyage");
  if (ch2.reliability !== null && (!isValidReliabilityConfig(ch2.reliability) || !qualifiesReliability(ch2.reliability)))
    throw new Error("Invalid voyage");
  if (ch2.scalability !== null && (!isValidScalabilityConfig(ch2.scalability) || !qualifiesScalability(ch2.scalability)))
    throw new Error("Invalid voyage");
  if (
    ch2.maintainability !== null &&
    (!isValidMaintainabilityConfig(ch2.maintainability) || !qualifiesMaintainability(ch2.maintainability))
  )
    throw new Error("Invalid voyage");

  for (const m of ch2Missions) {
    const deployed = ch2[m] !== null;
    const allMastered = ch2MissionTopics[m].every((id) => (w.masteredTopics as string[]).includes(id));
    const anyMastered = ch2MissionTopics[m].some((id) => (w.masteredTopics as string[]).includes(id));
    if (deployed !== allMastered || anyMastered !== allMastered) throw new Error("Invalid voyage");
    if (deployed && !ch2MissionCheckpoints[m].every((id) => (w.ch1Checkpoints as string[]).includes(id)))
      throw new Error("Invalid voyage");
  }
  if (w.ch2SynthesisPassed && !runMarketDay(ch2).passed) throw new Error("Invalid voyage");

  if (ch3.relational_doc !== null && (!isValidRelDocConfig(ch3.relational_doc) || !qualifiesRelDoc(ch3.relational_doc)))
    throw new Error("Invalid voyage");
  if (
    ch3.locality_schema !== null &&
    (!isValidLocalityConfig(ch3.locality_schema) || !qualifiesLocality(ch3.locality_schema))
  )
    throw new Error("Invalid voyage");
  if (ch3.graphs !== null && (!isValidGraphConfig(ch3.graphs) || !qualifiesGraph(ch3.graphs)))
    throw new Error("Invalid voyage");
  if (
    ch3.event_sourcing !== null &&
    (!isValidEventSourcingConfig(ch3.event_sourcing) || !qualifiesEventSourcing(ch3.event_sourcing))
  )
    throw new Error("Invalid voyage");
  if (ch3.dataframes !== null && (!isValidDataFramesConfig(ch3.dataframes) || !qualifiesDataFrames(ch3.dataframes)))
    throw new Error("Invalid voyage");

  for (const m of ch3Missions) {
    const deployed = ch3[m] !== null;
    const allMastered = ch3MissionTopics[m].every((id) => (w.masteredTopics as string[]).includes(id));
    const anyMastered = ch3MissionTopics[m].some((id) => (w.masteredTopics as string[]).includes(id));
    if (deployed !== allMastered || anyMastered !== allMastered) throw new Error("Invalid voyage");
    if (deployed && !ch3MissionCheckpoints[m].every((id) => (w.ch1Checkpoints as string[]).includes(id)))
      throw new Error("Invalid voyage");
  }
  if (w.ch3SynthesisPassed && !runRegistryShowcase(ch3).passed) throw new Error("Invalid voyage");

  return w as World;
}
