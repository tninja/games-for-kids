import { validTreasureLog, type TreasureLog } from "./treasure_state";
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
import {
  ch4CheckpointAnswers,
  ch4LeafTopics,
  ch4MissionCheckpoints,
  ch4Missions,
  ch4MissionTopics,
  emptyCh4Deployments,
  isValidBtreeConfig,
  isValidColumnOlapConfig,
  isValidLsmConfig,
  isValidSearchVectorConfig,
  isValidSecondaryConfig,
  qualifiesBtree,
  qualifiesColumnOlap,
  qualifiesLsm,
  qualifiesSearchVector,
  qualifiesSecondary,
  runStorageAudit,
  type BtreeConfig,
  type Ch4Deployments,
  type Ch4MissionId,
  type ColumnOlapConfig,
  type LsmConfig,
  type SearchVectorConfig,
  type SecondaryConfig,
} from "./ch4";
import {
  ch5CheckpointAnswers,
  ch5LeafTopics,
  ch5MissionCheckpoints,
  ch5Missions,
  ch5MissionTopics,
  emptyCh5Deployments,
  isValidDataflowDbConfig,
  isValidFormatsJsonConfig,
  isValidProtobufAvroConfig,
  isValidServicesRpcConfig,
  isValidWorkflowsEventsConfig,
  qualifiesDataflowDb,
  qualifiesFormatsJson,
  qualifiesProtobufAvro,
  qualifiesServicesRpc,
  qualifiesWorkflowsEvents,
  runCodecAudit,
  type Ch5Deployments,
  type Ch5MissionId,
  type DataflowDbConfig,
  type FormatsJsonConfig,
  type ProtobufAvroConfig,
  type ServicesRpcConfig,
  type WorkflowsEventsConfig,
} from "./ch5";
import {
  ch6ExtraCheckpointAnswers,
  ch6ExtraLeafTopics,
  ch6MissionCheckpoints,
  ch6Missions,
  ch6MissionTopics,
  emptyCh6Deployments,
  isValidLagGuaranteesConfig,
  isValidLeaderlessConfig,
  isValidLeaderOpsConfig,
  isValidMultiLeaderConfig,
  qualifiesLagGuarantees,
  qualifiesLeaderless,
  qualifiesLeaderOps,
  qualifiesMultiLeader,
  runReplicationAudit,
  type Ch6Deployments,
  type Ch6MissionId,
  type LagGuaranteesConfig,
  type LeaderlessConfig,
  type LeaderOpsConfig,
  type MultiLeaderConfig,
} from "./ch6";
import {
  ch7CheckpointAnswers,
  ch7LeafTopics,
  ch7MissionCheckpoints,
  ch7Missions,
  ch7MissionTopics,
  emptyCh7Deployments,
  isValidHashRebalanceConfig,
  isValidRangeTenantConfig,
  isValidRoutingConfig,
  isValidSecondaryIdxConfig,
  qualifiesHashRebalance,
  qualifiesRangeTenant,
  qualifiesRouting,
  qualifiesSecondaryIdx,
  runShardingAudit,
  type Ch7Deployments,
  type Ch7MissionId,
  type HashRebalanceConfig,
  type RangeTenantConfig,
  type RoutingConfig,
  type SecondaryIdxConfig,
} from "./ch7";
import {
  ch8CheckpointAnswers,
  ch8LeafTopics,
  ch8MissionCheckpoints,
  ch8Missions,
  ch8MissionTopics,
  emptyCh8Deployments,
  isValidAcidReadSnapConfig,
  isValidDistributedTxConfig,
  isValidLostUpdateConfig,
  isValidSerializableConfig,
  isValidWriteSkewConfig,
  qualifiesAcidReadSnap,
  qualifiesDistributedTx,
  qualifiesLostUpdate,
  qualifiesSerializable,
  qualifiesWriteSkew,
  runTransactionAudit,
  type AcidReadSnapConfig,
  type Ch8Deployments,
  type Ch8MissionId,
  type DistributedTxConfig,
  type LostUpdateConfig,
  type SerializableConfig,
  type WriteSkewConfig,
} from "./ch8";
import {
  ch9CheckpointAnswers,
  ch9LeafTopics,
  ch9MissionCheckpoints,
  ch9Missions,
  ch9MissionTopics,
  emptyCh9Deployments,
  isValidByzantineModelsConfig,
  isValidClocksPausesConfig,
  isValidFormalDstConfig,
  isValidQuorumFencingConfig,
  isValidUnreliableNetConfig,
  qualifiesByzantineModels,
  qualifiesClocksPauses,
  qualifiesFormalDst,
  qualifiesQuorumFencing,
  qualifiesUnreliableNet,
  runFaultAudit,
  type ByzantineModelsConfig,
  type Ch9Deployments,
  type Ch9MissionId,
  type ClocksPausesConfig,
  type FormalDstConfig,
  type QuorumFencingConfig,
  type UnreliableNetConfig,
} from "./ch9";
import {
  ch10CheckpointAnswers,
  ch10LeafTopics,
  ch10MissionCheckpoints,
  ch10Missions,
  ch10MissionTopics,
  emptyCh10Deployments,
  isValidConsensusFacesConfig,
  isValidConsensusPracticeConfig,
  isValidCoordinationConfig,
  isValidLinearizabilityConfig,
  isValidLogicalClocksConfig,
  qualifiesConsensusFaces,
  qualifiesConsensusPractice,
  qualifiesCoordination,
  qualifiesLinearizability,
  qualifiesLogicalClocks,
  runConsensusAudit,
  type Ch10Deployments,
  type Ch10MissionId,
  type ConsensusFacesConfig,
  type ConsensusPracticeConfig,
  type CoordinationConfig,
  type LinearizabilityConfig,
  type LogicalClocksConfig,
} from "./ch10";
import {
  ch11CheckpointAnswers,
  ch11LeafTopics,
  ch11MissionCheckpoints,
  ch11Missions,
  ch11MissionTopics,
  emptyCh11Deployments,
  isValidBatchServingConfig,
  isValidDataflowShuffleConfig,
  isValidOrchestrationConfig,
  isValidUnixStorageConfig,
  qualifiesBatchServing,
  qualifiesDataflowShuffle,
  qualifiesOrchestration,
  qualifiesUnixStorage,
  runBatchAudit,
  type BatchServingConfig,
  type Ch11Deployments,
  type Ch11MissionId,
  type DataflowShuffleConfig,
  type OrchestrationConfig,
  type UnixStorageConfig,
} from "./ch11";
import {
  ch12CheckpointAnswers,
  ch12LeafTopics,
  ch12MissionCheckpoints,
  ch12Missions,
  ch12MissionTopics,
  emptyCh12Deployments,
  isValidCdcImmutabilityConfig,
  isValidMessagingLogsConfig,
  isValidStreamFaultsConfig,
  isValidStreamJoinsConfig,
  isValidStreamUsesTimeConfig,
  qualifiesCdcImmutability,
  qualifiesMessagingLogs,
  qualifiesStreamFaults,
  qualifiesStreamJoins,
  qualifiesStreamUsesTime,
  runStreamAudit,
  type CdcImmutabilityConfig,
  type Ch12Deployments,
  type Ch12MissionId,
  type MessagingLogsConfig,
  type StreamFaultsConfig,
  type StreamJoinsConfig,
  type StreamUsesTimeConfig,
} from "./ch12";
import {
  ch13CheckpointAnswers,
  ch13LeafTopics,
  ch13MissionCheckpoints,
  ch13Missions,
  ch13MissionTopics,
  emptyCh13Deployments,
  isValidE2eConstraintsConfig,
  isValidIntegrationUnifyConfig,
  isValidObservingStateConfig,
  isValidTrustVerifyConfig,
  isValidUnbundlingDataflowConfig,
  qualifiesE2eConstraints,
  qualifiesIntegrationUnify,
  qualifiesObservingState,
  qualifiesTrustVerify,
  qualifiesUnbundlingDataflow,
  runPhilosophyAudit,
  type Ch13Deployments,
  type Ch13MissionId,
  type E2eConstraintsConfig,
  type IntegrationUnifyConfig,
  type ObservingStateConfig,
  type TrustVerifyConfig,
  type UnbundlingDataflowConfig,
} from "./ch13";
import {
  ch14CheckpointAnswers,
  ch14LeafTopics,
  ch14MissionCheckpoints,
  ch14Missions,
  ch14MissionTopics,
  emptyCh14Deployments,
  isValidPredictiveEthicsConfig,
  isValidPrivacySurveillanceConfig,
  isValidToxicAssetsConfig,
  qualifiesPredictiveEthics,
  qualifiesPrivacySurveillance,
  qualifiesToxicAssets,
  runEthicsAudit,
  type Ch14Deployments,
  type Ch14MissionId,
  type PredictiveEthicsConfig,
  type PrivacySurveillanceConfig,
  type ToxicAssetsConfig,
} from "./ch14";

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

export type PlayableIsland = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14;
export const playableIslands: readonly PlayableIsland[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
export const playableLeafTopics: readonly string[] = [
  ...ch1LeafTopics,
  ...ch2LeafTopics,
  ...ch3LeafTopics,
  ...ch4LeafTopics,
  ...ch5LeafTopics,
  topic,
  ...ch6ExtraLeafTopics,
  ...ch7LeafTopics,
  ...ch8LeafTopics,
  ...ch9LeafTopics,
  ...ch10LeafTopics,
  ...ch11LeafTopics,
  ...ch12LeafTopics,
  ...ch13LeafTopics,
  ...ch14LeafTopics,
];
export const allCheckpointAnswers: Record<string, number> = {
  ...checkpointAnswers,
  ...ch2CheckpointAnswers,
  ...ch3CheckpointAnswers,
  ...ch4CheckpointAnswers,
  ...ch5CheckpointAnswers,
  ...ch6ExtraCheckpointAnswers,
  ...ch7CheckpointAnswers,
  ...ch8CheckpointAnswers,
  ...ch9CheckpointAnswers,
  ...ch10CheckpointAnswers,
  ...ch11CheckpointAnswers,
  ...ch12CheckpointAnswers,
  ...ch13CheckpointAnswers,
  ...ch14CheckpointAnswers,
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
  ch4Backlog: number;
  ch4Delivered: number;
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
  ch4Deployments: Ch4Deployments;
  ch4SynthesisPassed: boolean;
  ch5Deployments: Ch5Deployments;
  ch5SynthesisPassed: boolean;
  ch6Deployments: Ch6Deployments;
  ch6SynthesisPassed: boolean;
  ch7Deployments: Ch7Deployments;
  ch7SynthesisPassed: boolean;
  ch8Deployments: Ch8Deployments;
  ch8SynthesisPassed: boolean;
  ch9Deployments: Ch9Deployments;
  ch9SynthesisPassed: boolean;
  ch10Deployments: Ch10Deployments;
  ch10SynthesisPassed: boolean;
  ch11Deployments: Ch11Deployments;
  ch11SynthesisPassed: boolean;
  ch12Deployments: Ch12Deployments;
  ch12SynthesisPassed: boolean;
  ch13Deployments: Ch13Deployments;
  ch13SynthesisPassed: boolean;
  ch14Deployments: Ch14Deployments;
  ch14SynthesisPassed: boolean;
  decisionsSolved: number[];
  missedCheckpoints: string[];
  treasureLog: TreasureLog;
  expeditionStamps: string[];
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
    ch4Backlog: 18,
    ch4Delivered: 0,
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
    ch4Deployments: emptyCh4Deployments(),
    ch4SynthesisPassed: false,
    ch5Deployments: emptyCh5Deployments(),
    ch5SynthesisPassed: false,
    ch6Deployments: emptyCh6Deployments(),
    ch6SynthesisPassed: false,
    ch7Deployments: emptyCh7Deployments(),
    ch7SynthesisPassed: false,
    ch8Deployments: emptyCh8Deployments(),
    ch8SynthesisPassed: false,
    ch9Deployments: emptyCh9Deployments(),
    ch9SynthesisPassed: false,
    ch10Deployments: emptyCh10Deployments(),
    ch10SynthesisPassed: false,
    ch11Deployments: emptyCh11Deployments(),
    ch11SynthesisPassed: false,
    ch12Deployments: emptyCh12Deployments(),
    ch12SynthesisPassed: false,
    ch13Deployments: emptyCh13Deployments(),
    ch13SynthesisPassed: false,
    ch14Deployments: emptyCh14Deployments(),
    ch14SynthesisPassed: false,
    decisionsSolved: [],
    missedCheckpoints: [],
    treasureLog: {},
    expeditionStamps: [],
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

export function ch4DeployedCount(world: World) {
  return ch4Missions.filter((m) => world.ch4Deployments[m] !== null).length;
}

export function ch4Capacity(world: World) {
  return 1 + ch4DeployedCount(world) + (world.ch4SynthesisPassed ? 1 : 0);
}

export function ch5DeployedCount(world: World) {
  return ch5Missions.filter((m) => world.ch5Deployments[m] !== null).length;
}

export function ch6DeployedCount(world: World) {
  return (world.deployment !== null ? 1 : 0) + ch6Missions.filter((m) => world.ch6Deployments[m] !== null).length;
}

export function ch7DeployedCount(world: World) {
  return ch7Missions.filter((m) => world.ch7Deployments[m] !== null).length;
}

export function ch8DeployedCount(world: World) {
  return ch8Missions.filter((m) => world.ch8Deployments[m] !== null).length;
}

export function ch9DeployedCount(world: World) {
  return ch9Missions.filter((m) => world.ch9Deployments[m] !== null).length;
}

export function ch10DeployedCount(world: World) {
  return ch10Missions.filter((m) => world.ch10Deployments[m] !== null).length;
}

export function ch11DeployedCount(world: World) {
  return ch11Missions.filter((m) => world.ch11Deployments[m] !== null).length;
}

export function ch12DeployedCount(world: World) {
  return ch12Missions.filter((m) => world.ch12Deployments[m] !== null).length;
}

export function ch13DeployedCount(world: World) {
  return ch13Missions.filter((m) => world.ch13Deployments[m] !== null).length;
}

export function ch14DeployedCount(world: World) {
  return ch14Missions.filter((m) => world.ch14Deployments[m] !== null).length;
}

export function isChapterFinished(world: World, chapter: number) {
  if (chapter === 1) return world.ch1SynthesisPassed;
  if (chapter === 2) return world.ch2SynthesisPassed;
  if (chapter === 3) return world.ch3SynthesisPassed;
  if (chapter === 4) return world.ch4SynthesisPassed;
  if (chapter === 5) return world.ch5SynthesisPassed;
  if (chapter === 6) return world.ch6SynthesisPassed;
  if (chapter === 7) return world.ch7SynthesisPassed;
  if (chapter === 8) return world.ch8SynthesisPassed;
  if (chapter === 9) return world.ch9SynthesisPassed;
  if (chapter === 10) return world.ch10SynthesisPassed;
  if (chapter === 11) return world.ch11SynthesisPassed;
  if (chapter === 12) return world.ch12SynthesisPassed;
  if (chapter === 13) return world.ch13SynthesisPassed;
  if (chapter === 14) return world.ch14SynthesisPassed;
  return false;
}

export function chapterLearningStats(world: World, chapter: PlayableIsland) {
  const topics =
    chapter === 1
      ? ch1LeafTopics
      : chapter === 2
        ? ch2LeafTopics
        : chapter === 3
          ? ch3LeafTopics
          : chapter === 4
            ? ch4LeafTopics
            : chapter === 5
              ? ch5LeafTopics
              : chapter === 6
                ? [topic, ...ch6ExtraLeafTopics]
                : chapter === 7
                  ? ch7LeafTopics
                  : chapter === 8
                    ? ch8LeafTopics
                    : chapter === 9
                      ? ch9LeafTopics
                      : chapter === 10
                        ? ch10LeafTopics
                        : chapter === 11
                          ? ch11LeafTopics
                          : chapter === 12
                            ? ch12LeafTopics
                            : chapter === 13
                              ? ch13LeafTopics
                              : ch14LeafTopics;
  const mastered = topics.filter((id) => world.masteredTopics.includes(id)).length;
  const pillarsDone =
    chapter === 1
      ? ch1DeployedCount(world)
      : chapter === 2
        ? ch2DeployedCount(world)
        : chapter === 3
          ? ch3DeployedCount(world)
          : chapter === 4
            ? ch4DeployedCount(world)
            : chapter === 5
              ? ch5DeployedCount(world)
              : chapter === 6
                ? ch6DeployedCount(world)
                : chapter === 7
                  ? ch7DeployedCount(world)
                  : chapter === 8
                    ? ch8DeployedCount(world)
                    : chapter === 9
                      ? ch9DeployedCount(world)
                      : chapter === 10
                        ? ch10DeployedCount(world)
                        : chapter === 11
                          ? ch11DeployedCount(world)
                          : chapter === 12
                            ? ch12DeployedCount(world)
                            : chapter === 13
                              ? ch13DeployedCount(world)
                              : ch14DeployedCount(world);
  const pillarsTotal = chapter === 14 ? 3 : chapter === 1 || chapter === 7 || chapter === 11 ? 4 : 5;
  return {
    mastered,
    totalTopics: topics.length,
    pillarsDone,
    pillarsTotal,
    finished: isChapterFinished(world, chapter),
  };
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

// Turn-based progression: each turn updates all harbor delivery queues once.
export function takeTurn(world: World) {
  world.seconds++;
  if (world.sailingTo !== null) {
    world.location = world.sailingTo;
    world.sailingTo = null;
    world.voyage = world.location === 6 ? crossing : 0;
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

  const ch4Arrivals = 2;
  const ch4Cap = ch4Capacity(world);
  const ch4Shipped = Math.min(world.ch4Backlog + ch4Arrivals, ch4Cap);
  world.ch4Backlog += ch4Arrivals - ch4Shipped;
  world.ch4Delivered += ch4Shipped;
}

// Turn-based travel: sailing to another playable island docks immediately in 1 turn.
export function startVoyage(world: World, target: PlayableIsland) {
  if (isDockedAt(world, target)) return false;
  world.location = target;
  world.sailingTo = null;
  world.voyage = target === 6 ? crossing : 0;
  takeTurn(world);
  return true;
}

export function advance(world: World, inLab: boolean) {
  if (inLab) return;
  for (let i = 0; i < world.speed; i++) {
    takeTurn(world);
  }
}

export function deploy(world: World, config: Config) {
  if (!isDockedAt(world, 6) || !world.witnessed || !qualifies(benchmark(config))) return false;
  world.deployment = { ...config };
  markExplored(world, [topic]);
  addUnique(world.masteredTopics, [topic]);
  takeTurn(world);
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

export function ch4MissionCheckpointsComplete(world: World, mission: Ch4MissionId) {
  return ch4MissionCheckpoints[mission].every((id) => world.ch1Checkpoints.includes(id));
}

export function ch5MissionCheckpointsComplete(world: World, mission: Ch5MissionId) {
  return ch5MissionCheckpoints[mission].every((id) => world.ch1Checkpoints.includes(id));
}

export function ch6MissionCheckpointsComplete(world: World, mission: Ch6MissionId) {
  return ch6MissionCheckpoints[mission].every((id) => world.ch1Checkpoints.includes(id));
}

export function ch7MissionCheckpointsComplete(world: World, mission: Ch7MissionId) {
  return ch7MissionCheckpoints[mission].every((id) => world.ch1Checkpoints.includes(id));
}

export function ch8MissionCheckpointsComplete(world: World, mission: Ch8MissionId) {
  return ch8MissionCheckpoints[mission].every((id) => world.ch1Checkpoints.includes(id));
}

export function ch9MissionCheckpointsComplete(world: World, mission: Ch9MissionId) {
  return ch9MissionCheckpoints[mission].every((id) => world.ch1Checkpoints.includes(id));
}

export function ch10MissionCheckpointsComplete(world: World, mission: Ch10MissionId) {
  return ch10MissionCheckpoints[mission].every((id) => world.ch1Checkpoints.includes(id));
}

export function ch11MissionCheckpointsComplete(world: World, mission: Ch11MissionId) {
  return ch11MissionCheckpoints[mission].every((id) => world.ch1Checkpoints.includes(id));
}

export function ch12MissionCheckpointsComplete(world: World, mission: Ch12MissionId) {
  return ch12MissionCheckpoints[mission].every((id) => world.ch1Checkpoints.includes(id));
}

export function ch13MissionCheckpointsComplete(world: World, mission: Ch13MissionId) {
  return ch13MissionCheckpoints[mission].every((id) => world.ch1Checkpoints.includes(id));
}

export function ch14MissionCheckpointsComplete(world: World, mission: Ch14MissionId) {
  return ch14MissionCheckpoints[mission].every((id) => world.ch1Checkpoints.includes(id));
}

export function recordCheckpoint(world: World, id: string, choice: number) {
  if (!(id in allCheckpointAnswers)) return false;
  const correct = allCheckpointAnswers[id] === choice;
  if (correct) addUnique(world.ch1Checkpoints, [id]);
  else addUnique(world.missedCheckpoints, [id]);
  return correct;
}

// Answering a card correctly in Review Mode clears it from missedCheckpoints and marks it mastered.
export function recordReviewAnswer(world: World, id: string, choice: number) {
  if (!(id in allCheckpointAnswers)) return false;
  const correct = allCheckpointAnswers[id] === choice;
  if (correct) {
    addUnique(world.ch1Checkpoints, [id]);
    world.missedCheckpoints = world.missedCheckpoints.filter((x) => x !== id);
  } else {
    addUnique(world.missedCheckpoints, [id]);
  }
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
  takeTurn(world);
  return true;
}

export function completeCh1Synthesis(world: World) {
  if (!isDockedAt(world, 1)) return false;
  if (!runTradeFair(world.ch1Deployments).passed) return false;
  world.ch1SynthesisPassed = true;
  takeTurn(world);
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
  takeTurn(world);
  return true;
}

export function completeCh2Synthesis(world: World) {
  if (!isDockedAt(world, 2)) return false;
  if (!runMarketDay(world.ch2Deployments).passed) return false;
  world.ch2SynthesisPassed = true;
  takeTurn(world);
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
  takeTurn(world);
  return true;
}

export function completeCh3Synthesis(world: World) {
  if (!isDockedAt(world, 3)) return false;
  if (!runRegistryShowcase(world.ch3Deployments).passed) return false;
  world.ch3SynthesisPassed = true;
  takeTurn(world);
  return true;
}

export type Ch4MissionConfig =
  | { mission: "lsm_log"; config: LsmConfig }
  | { mission: "btree_compare"; config: BtreeConfig }
  | { mission: "secondary_mem"; config: SecondaryConfig }
  | { mission: "column_olap"; config: ColumnOlapConfig }
  | { mission: "search_vector"; config: SearchVectorConfig };

export function deployCh4(world: World, payload: Ch4MissionConfig) {
  if (!isDockedAt(world, 4)) return false;
  if (!ch4MissionCheckpointsComplete(world, payload.mission)) return false;
  const next: Ch4Deployments = { ...world.ch4Deployments };
  if (payload.mission === "lsm_log") {
    if (!qualifiesLsm(payload.config)) return false;
    next.lsm_log = { ...payload.config };
  } else if (payload.mission === "btree_compare") {
    if (!qualifiesBtree(payload.config)) return false;
    next.btree_compare = { ...payload.config };
  } else if (payload.mission === "secondary_mem") {
    if (!qualifiesSecondary(payload.config)) return false;
    next.secondary_mem = { ...payload.config };
  } else if (payload.mission === "column_olap") {
    if (!qualifiesColumnOlap(payload.config)) return false;
    next.column_olap = { ...payload.config };
  } else {
    if (!qualifiesSearchVector(payload.config)) return false;
    next.search_vector = { ...payload.config };
  }
  world.ch4Deployments = next;
  if (world.ch4SynthesisPassed && !runStorageAudit(world.ch4Deployments).passed) {
    world.ch4SynthesisPassed = false;
  }
  markExplored(world, ch4MissionTopics[payload.mission]);
  addUnique(world.masteredTopics, ch4MissionTopics[payload.mission]);
  takeTurn(world);
  return true;
}

export function completeCh4Synthesis(world: World) {
  if (!isDockedAt(world, 4)) return false;
  if (!runStorageAudit(world.ch4Deployments).passed) return false;
  world.ch4SynthesisPassed = true;
  takeTurn(world);
  return true;
}

export type Ch5MissionConfig =
  | { mission: "formats_json"; config: FormatsJsonConfig }
  | { mission: "protobuf_avro"; config: ProtobufAvroConfig }
  | { mission: "dataflow_db"; config: DataflowDbConfig }
  | { mission: "services_rpc"; config: ServicesRpcConfig }
  | { mission: "workflows_events"; config: WorkflowsEventsConfig };

export function deployCh5(world: World, payload: Ch5MissionConfig) {
  if (!isDockedAt(world, 5)) return false;
  if (!ch5MissionCheckpointsComplete(world, payload.mission)) return false;
  const next: Ch5Deployments = { ...world.ch5Deployments };
  if (payload.mission === "formats_json") {
    if (!qualifiesFormatsJson(payload.config)) return false;
    next.formats_json = { ...payload.config };
  } else if (payload.mission === "protobuf_avro") {
    if (!qualifiesProtobufAvro(payload.config)) return false;
    next.protobuf_avro = { ...payload.config };
  } else if (payload.mission === "dataflow_db") {
    if (!qualifiesDataflowDb(payload.config)) return false;
    next.dataflow_db = { ...payload.config };
  } else if (payload.mission === "services_rpc") {
    if (!qualifiesServicesRpc(payload.config)) return false;
    next.services_rpc = { ...payload.config };
  } else {
    if (!qualifiesWorkflowsEvents(payload.config)) return false;
    next.workflows_events = { ...payload.config };
  }
  world.ch5Deployments = next;
  if (world.ch5SynthesisPassed && !runCodecAudit(world.ch5Deployments).passed) {
    world.ch5SynthesisPassed = false;
  }
  markExplored(world, ch5MissionTopics[payload.mission]);
  addUnique(world.masteredTopics, ch5MissionTopics[payload.mission]);
  takeTurn(world);
  return true;
}

export function completeCh5Synthesis(world: World) {
  if (!isDockedAt(world, 5)) return false;
  if (!runCodecAudit(world.ch5Deployments).passed) return false;
  world.ch5SynthesisPassed = true;
  takeTurn(world);
  return true;
}

export type Ch6ExtraMissionConfig =
  | { mission: "leader_ops"; config: LeaderOpsConfig }
  | { mission: "lag_guarantees"; config: LagGuaranteesConfig }
  | { mission: "multi_leader"; config: MultiLeaderConfig }
  | { mission: "leaderless"; config: LeaderlessConfig };

export function deployCh6Extra(world: World, payload: Ch6ExtraMissionConfig) {
  if (!isDockedAt(world, 6)) return false;
  if (!ch6MissionCheckpointsComplete(world, payload.mission)) return false;
  const next: Ch6Deployments = { ...world.ch6Deployments };
  if (payload.mission === "leader_ops") {
    if (!qualifiesLeaderOps(payload.config)) return false;
    next.leader_ops = { ...payload.config };
  } else if (payload.mission === "lag_guarantees") {
    if (!qualifiesLagGuarantees(payload.config)) return false;
    next.lag_guarantees = { ...payload.config };
  } else if (payload.mission === "multi_leader") {
    if (!qualifiesMultiLeader(payload.config)) return false;
    next.multi_leader = { ...payload.config };
  } else {
    if (!qualifiesLeaderless(payload.config)) return false;
    next.leaderless = { ...payload.config };
  }
  world.ch6Deployments = next;
  if (world.ch6SynthesisPassed && !runReplicationAudit(world.deployment !== null, world.ch6Deployments).passed) {
    world.ch6SynthesisPassed = false;
  }
  markExplored(world, ch6MissionTopics[payload.mission]);
  addUnique(world.masteredTopics, ch6MissionTopics[payload.mission]);
  takeTurn(world);
  return true;
}

export function completeCh6Synthesis(world: World) {
  if (!isDockedAt(world, 6)) return false;
  if (!runReplicationAudit(world.deployment !== null, world.ch6Deployments).passed) return false;
  world.ch6SynthesisPassed = true;
  takeTurn(world);
  return true;
}

export type Ch7MissionConfig =
  | { mission: "range_tenant"; config: RangeTenantConfig }
  | { mission: "hash_rebalance"; config: HashRebalanceConfig }
  | { mission: "routing"; config: RoutingConfig }
  | { mission: "secondary_idx"; config: SecondaryIdxConfig };

export function deployCh7(world: World, payload: Ch7MissionConfig) {
  if (!isDockedAt(world, 7)) return false;
  if (!ch7MissionCheckpointsComplete(world, payload.mission)) return false;
  const next: Ch7Deployments = { ...world.ch7Deployments };
  if (payload.mission === "range_tenant") {
    if (!qualifiesRangeTenant(payload.config)) return false;
    next.range_tenant = { ...payload.config };
  } else if (payload.mission === "hash_rebalance") {
    if (!qualifiesHashRebalance(payload.config)) return false;
    next.hash_rebalance = { ...payload.config };
  } else if (payload.mission === "routing") {
    if (!qualifiesRouting(payload.config)) return false;
    next.routing = { ...payload.config };
  } else {
    if (!qualifiesSecondaryIdx(payload.config)) return false;
    next.secondary_idx = { ...payload.config };
  }
  world.ch7Deployments = next;
  if (world.ch7SynthesisPassed && !runShardingAudit(world.ch7Deployments).passed) {
    world.ch7SynthesisPassed = false;
  }
  markExplored(world, ch7MissionTopics[payload.mission]);
  addUnique(world.masteredTopics, ch7MissionTopics[payload.mission]);
  takeTurn(world);
  return true;
}

export function completeCh7Synthesis(world: World) {
  if (!isDockedAt(world, 7)) return false;
  if (!runShardingAudit(world.ch7Deployments).passed) return false;
  world.ch7SynthesisPassed = true;
  takeTurn(world);
  return true;
}

export type Ch8MissionConfig =
  | { mission: "acid_read_snap"; config: AcidReadSnapConfig }
  | { mission: "lost_update"; config: LostUpdateConfig }
  | { mission: "write_skew"; config: WriteSkewConfig }
  | { mission: "serializable"; config: SerializableConfig }
  | { mission: "distributed_tx"; config: DistributedTxConfig };

export function deployCh8(world: World, payload: Ch8MissionConfig) {
  if (!isDockedAt(world, 8)) return false;
  if (!ch8MissionCheckpointsComplete(world, payload.mission)) return false;
  const next: Ch8Deployments = { ...world.ch8Deployments };
  if (payload.mission === "acid_read_snap") {
    if (!qualifiesAcidReadSnap(payload.config)) return false;
    next.acid_read_snap = { ...payload.config };
  } else if (payload.mission === "lost_update") {
    if (!qualifiesLostUpdate(payload.config)) return false;
    next.lost_update = { ...payload.config };
  } else if (payload.mission === "write_skew") {
    if (!qualifiesWriteSkew(payload.config)) return false;
    next.write_skew = { ...payload.config };
  } else if (payload.mission === "serializable") {
    if (!qualifiesSerializable(payload.config)) return false;
    next.serializable = { ...payload.config };
  } else {
    if (!qualifiesDistributedTx(payload.config)) return false;
    next.distributed_tx = { ...payload.config };
  }
  world.ch8Deployments = next;
  if (world.ch8SynthesisPassed && !runTransactionAudit(world.ch8Deployments).passed) {
    world.ch8SynthesisPassed = false;
  }
  markExplored(world, ch8MissionTopics[payload.mission]);
  addUnique(world.masteredTopics, ch8MissionTopics[payload.mission]);
  takeTurn(world);
  return true;
}

export function completeCh8Synthesis(world: World) {
  if (!isDockedAt(world, 8)) return false;
  if (!runTransactionAudit(world.ch8Deployments).passed) return false;
  world.ch8SynthesisPassed = true;
  takeTurn(world);
  return true;
}

export type Ch9MissionConfig =
  | { mission: "unreliable_networks"; config: UnreliableNetConfig }
  | { mission: "clocks_pauses"; config: ClocksPausesConfig }
  | { mission: "quorum_fencing"; config: QuorumFencingConfig }
  | { mission: "byzantine_models"; config: ByzantineModelsConfig }
  | { mission: "formal_dst"; config: FormalDstConfig };

export function deployCh9(world: World, payload: Ch9MissionConfig) {
  if (!isDockedAt(world, 9)) return false;
  if (!ch9MissionCheckpointsComplete(world, payload.mission)) return false;
  const next: Ch9Deployments = { ...world.ch9Deployments };
  if (payload.mission === "unreliable_networks") {
    if (!qualifiesUnreliableNet(payload.config)) return false;
    next.unreliable_networks = { ...payload.config };
  } else if (payload.mission === "clocks_pauses") {
    if (!qualifiesClocksPauses(payload.config)) return false;
    next.clocks_pauses = { ...payload.config };
  } else if (payload.mission === "quorum_fencing") {
    if (!qualifiesQuorumFencing(payload.config)) return false;
    next.quorum_fencing = { ...payload.config };
  } else if (payload.mission === "byzantine_models") {
    if (!qualifiesByzantineModels(payload.config)) return false;
    next.byzantine_models = { ...payload.config };
  } else {
    if (!qualifiesFormalDst(payload.config)) return false;
    next.formal_dst = { ...payload.config };
  }
  world.ch9Deployments = next;
  if (world.ch9SynthesisPassed && !runFaultAudit(world.ch9Deployments).passed) {
    world.ch9SynthesisPassed = false;
  }
  markExplored(world, ch9MissionTopics[payload.mission]);
  addUnique(world.masteredTopics, ch9MissionTopics[payload.mission]);
  takeTurn(world);
  return true;
}

export function completeCh9Synthesis(world: World) {
  if (!isDockedAt(world, 9)) return false;
  if (!runFaultAudit(world.ch9Deployments).passed) return false;
  world.ch9SynthesisPassed = true;
  takeTurn(world);
  return true;
}

export type Ch10MissionConfig =
  | { mission: "linearizability_cap"; config: LinearizabilityConfig }
  | { mission: "logical_clocks_ids"; config: LogicalClocksConfig }
  | { mission: "consensus_faces"; config: ConsensusFacesConfig }
  | { mission: "consensus_practice"; config: ConsensusPracticeConfig }
  | { mission: "coordination_services"; config: CoordinationConfig };

export function deployCh10(world: World, payload: Ch10MissionConfig) {
  if (!isDockedAt(world, 10)) return false;
  if (!ch10MissionCheckpointsComplete(world, payload.mission)) return false;
  const next: Ch10Deployments = { ...world.ch10Deployments };
  if (payload.mission === "linearizability_cap") {
    if (!qualifiesLinearizability(payload.config)) return false;
    next.linearizability_cap = { ...payload.config };
  } else if (payload.mission === "logical_clocks_ids") {
    if (!qualifiesLogicalClocks(payload.config)) return false;
    next.logical_clocks_ids = { ...payload.config };
  } else if (payload.mission === "consensus_faces") {
    if (!qualifiesConsensusFaces(payload.config)) return false;
    next.consensus_faces = { ...payload.config };
  } else if (payload.mission === "consensus_practice") {
    if (!qualifiesConsensusPractice(payload.config)) return false;
    next.consensus_practice = { ...payload.config };
  } else {
    if (!qualifiesCoordination(payload.config)) return false;
    next.coordination_services = { ...payload.config };
  }
  world.ch10Deployments = next;
  if (world.ch10SynthesisPassed && !runConsensusAudit(world.ch10Deployments).passed) {
    world.ch10SynthesisPassed = false;
  }
  markExplored(world, ch10MissionTopics[payload.mission]);
  addUnique(world.masteredTopics, ch10MissionTopics[payload.mission]);
  takeTurn(world);
  return true;
}

export function completeCh10Synthesis(world: World) {
  if (!isDockedAt(world, 10)) return false;
  if (!runConsensusAudit(world.ch10Deployments).passed) return false;
  world.ch10SynthesisPassed = true;
  takeTurn(world);
  return true;
}

export type Ch11MissionConfig =
  | { mission: "unix_storage"; config: UnixStorageConfig }
  | { mission: "orchestration_faults"; config: OrchestrationConfig }
  | { mission: "dataflow_shuffle"; config: DataflowShuffleConfig }
  | { mission: "batch_serving"; config: BatchServingConfig };

export function deployCh11(world: World, payload: Ch11MissionConfig) {
  if (!isDockedAt(world, 11)) return false;
  if (!ch11MissionCheckpointsComplete(world, payload.mission)) return false;
  const next: Ch11Deployments = { ...world.ch11Deployments };
  if (payload.mission === "unix_storage") {
    if (!qualifiesUnixStorage(payload.config)) return false;
    next.unix_storage = { ...payload.config };
  } else if (payload.mission === "orchestration_faults") {
    if (!qualifiesOrchestration(payload.config)) return false;
    next.orchestration_faults = { ...payload.config };
  } else if (payload.mission === "dataflow_shuffle") {
    if (!qualifiesDataflowShuffle(payload.config)) return false;
    next.dataflow_shuffle = { ...payload.config };
  } else {
    if (!qualifiesBatchServing(payload.config)) return false;
    next.batch_serving = { ...payload.config };
  }
  world.ch11Deployments = next;
  if (world.ch11SynthesisPassed && !runBatchAudit(world.ch11Deployments).passed) {
    world.ch11SynthesisPassed = false;
  }
  markExplored(world, ch11MissionTopics[payload.mission]);
  addUnique(world.masteredTopics, ch11MissionTopics[payload.mission]);
  takeTurn(world);
  return true;
}

export function completeCh11Synthesis(world: World) {
  if (!isDockedAt(world, 11)) return false;
  if (!runBatchAudit(world.ch11Deployments).passed) return false;
  world.ch11SynthesisPassed = true;
  takeTurn(world);
  return true;
}

export type Ch12MissionConfig =
  | { mission: "messaging_logs"; config: MessagingLogsConfig }
  | { mission: "cdc_immutability"; config: CdcImmutabilityConfig }
  | { mission: "stream_uses_time"; config: StreamUsesTimeConfig }
  | { mission: "stream_joins"; config: StreamJoinsConfig }
  | { mission: "stream_faults"; config: StreamFaultsConfig };

export function deployCh12(world: World, payload: Ch12MissionConfig) {
  if (!isDockedAt(world, 12)) return false;
  if (!ch12MissionCheckpointsComplete(world, payload.mission)) return false;
  const next: Ch12Deployments = { ...world.ch12Deployments };
  if (payload.mission === "messaging_logs") {
    if (!qualifiesMessagingLogs(payload.config)) return false;
    next.messaging_logs = { ...payload.config };
  } else if (payload.mission === "cdc_immutability") {
    if (!qualifiesCdcImmutability(payload.config)) return false;
    next.cdc_immutability = { ...payload.config };
  } else if (payload.mission === "stream_uses_time") {
    if (!qualifiesStreamUsesTime(payload.config)) return false;
    next.stream_uses_time = { ...payload.config };
  } else if (payload.mission === "stream_joins") {
    if (!qualifiesStreamJoins(payload.config)) return false;
    next.stream_joins = { ...payload.config };
  } else {
    if (!qualifiesStreamFaults(payload.config)) return false;
    next.stream_faults = { ...payload.config };
  }
  world.ch12Deployments = next;
  if (world.ch12SynthesisPassed && !runStreamAudit(world.ch12Deployments).passed) {
    world.ch12SynthesisPassed = false;
  }
  markExplored(world, ch12MissionTopics[payload.mission]);
  addUnique(world.masteredTopics, ch12MissionTopics[payload.mission]);
  takeTurn(world);
  return true;
}

export function completeCh12Synthesis(world: World) {
  if (!isDockedAt(world, 12)) return false;
  if (!runStreamAudit(world.ch12Deployments).passed) return false;
  world.ch12SynthesisPassed = true;
  takeTurn(world);
  return true;
}

export type Ch13MissionConfig =
  | { mission: "integration_unify"; config: IntegrationUnifyConfig }
  | { mission: "unbundling_dataflow"; config: UnbundlingDataflowConfig }
  | { mission: "observing_state"; config: ObservingStateConfig }
  | { mission: "e2e_constraints"; config: E2eConstraintsConfig }
  | { mission: "trust_verify"; config: TrustVerifyConfig };

export function deployCh13(world: World, payload: Ch13MissionConfig) {
  if (!isDockedAt(world, 13)) return false;
  if (!ch13MissionCheckpointsComplete(world, payload.mission)) return false;
  const next: Ch13Deployments = { ...world.ch13Deployments };
  if (payload.mission === "integration_unify") {
    if (!qualifiesIntegrationUnify(payload.config)) return false;
    next.integration_unify = { ...payload.config };
  } else if (payload.mission === "unbundling_dataflow") {
    if (!qualifiesUnbundlingDataflow(payload.config)) return false;
    next.unbundling_dataflow = { ...payload.config };
  } else if (payload.mission === "observing_state") {
    if (!qualifiesObservingState(payload.config)) return false;
    next.observing_state = { ...payload.config };
  } else if (payload.mission === "e2e_constraints") {
    if (!qualifiesE2eConstraints(payload.config)) return false;
    next.e2e_constraints = { ...payload.config };
  } else {
    if (!qualifiesTrustVerify(payload.config)) return false;
    next.trust_verify = { ...payload.config };
  }
  world.ch13Deployments = next;
  if (world.ch13SynthesisPassed && !runPhilosophyAudit(world.ch13Deployments).passed) {
    world.ch13SynthesisPassed = false;
  }
  markExplored(world, ch13MissionTopics[payload.mission]);
  addUnique(world.masteredTopics, ch13MissionTopics[payload.mission]);
  takeTurn(world);
  return true;
}

export function completeCh13Synthesis(world: World) {
  if (!isDockedAt(world, 13)) return false;
  if (!runPhilosophyAudit(world.ch13Deployments).passed) return false;
  world.ch13SynthesisPassed = true;
  takeTurn(world);
  return true;
}

export type Ch14MissionConfig =
  | { mission: "predictive_ethics"; config: PredictiveEthicsConfig }
  | { mission: "privacy_surveillance"; config: PrivacySurveillanceConfig }
  | { mission: "toxic_assets_stewardship"; config: ToxicAssetsConfig };

export function deployCh14(world: World, payload: Ch14MissionConfig) {
  if (!isDockedAt(world, 14)) return false;
  if (!ch14MissionCheckpointsComplete(world, payload.mission)) return false;
  const next: Ch14Deployments = { ...world.ch14Deployments };
  if (payload.mission === "predictive_ethics") {
    if (!qualifiesPredictiveEthics(payload.config)) return false;
    next.predictive_ethics = { ...payload.config };
  } else if (payload.mission === "privacy_surveillance") {
    if (!qualifiesPrivacySurveillance(payload.config)) return false;
    next.privacy_surveillance = { ...payload.config };
  } else {
    if (!qualifiesToxicAssets(payload.config)) return false;
    next.toxic_assets_stewardship = { ...payload.config };
  }
  world.ch14Deployments = next;
  if (world.ch14SynthesisPassed && !runEthicsAudit(world.ch14Deployments).passed) {
    world.ch14SynthesisPassed = false;
  }
  markExplored(world, ch14MissionTopics[payload.mission]);
  addUnique(world.masteredTopics, ch14MissionTopics[payload.mission]);
  takeTurn(world);
  return true;
}

export function completeCh14Synthesis(world: World) {
  if (!isDockedAt(world, 14)) return false;
  if (!runEthicsAudit(world.ch14Deployments).passed) return false;
  world.ch14SynthesisPassed = true;
  takeTurn(world);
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

  // Backfill newer fields for earlier v2 saves created before Chapters 2-4 or scout badges existed.
  if (w.ch2Backlog === undefined) w.ch2Backlog = 18;
  if (w.ch2Delivered === undefined) w.ch2Delivered = 0;
  if (w.ch2Deployments === undefined) w.ch2Deployments = emptyCh2Deployments();
  if (w.ch2SynthesisPassed === undefined) w.ch2SynthesisPassed = false;
  if (w.ch3Backlog === undefined) w.ch3Backlog = 18;
  if (w.ch3Delivered === undefined) w.ch3Delivered = 0;
  if (w.ch3Deployments === undefined) w.ch3Deployments = emptyCh3Deployments();
  if (w.ch3SynthesisPassed === undefined) w.ch3SynthesisPassed = false;
  if (w.ch4Backlog === undefined) w.ch4Backlog = 18;
  if (w.ch4Delivered === undefined) w.ch4Delivered = 0;
  if (w.ch4Deployments === undefined) w.ch4Deployments = emptyCh4Deployments();
  if (w.ch4SynthesisPassed === undefined) w.ch4SynthesisPassed = false;
  if (w.ch5Deployments === undefined) w.ch5Deployments = emptyCh5Deployments();
  if (w.ch5SynthesisPassed === undefined) w.ch5SynthesisPassed = false;
  if (w.ch6Deployments === undefined) w.ch6Deployments = emptyCh6Deployments();
  if (w.ch6SynthesisPassed === undefined) w.ch6SynthesisPassed = false;
  if (w.ch7Deployments === undefined) w.ch7Deployments = emptyCh7Deployments();
  if (w.ch7SynthesisPassed === undefined) w.ch7SynthesisPassed = false;
  if (w.ch8Deployments === undefined) w.ch8Deployments = emptyCh8Deployments();
  if (w.ch8SynthesisPassed === undefined) w.ch8SynthesisPassed = false;
  if (w.ch9Deployments === undefined) w.ch9Deployments = emptyCh9Deployments();
  if (w.ch9SynthesisPassed === undefined) w.ch9SynthesisPassed = false;
  if (w.ch10Deployments === undefined) w.ch10Deployments = emptyCh10Deployments();
  if (w.ch10SynthesisPassed === undefined) w.ch10SynthesisPassed = false;
  if (w.ch11Deployments === undefined) w.ch11Deployments = emptyCh11Deployments();
  if (w.ch11SynthesisPassed === undefined) w.ch11SynthesisPassed = false;
  if (w.ch12Deployments === undefined) w.ch12Deployments = emptyCh12Deployments();
  if (w.ch12SynthesisPassed === undefined) w.ch12SynthesisPassed = false;
  if (w.ch13Deployments === undefined) w.ch13Deployments = emptyCh13Deployments();
  if (w.ch13SynthesisPassed === undefined) w.ch13SynthesisPassed = false;
  if (w.ch14Deployments === undefined) w.ch14Deployments = emptyCh14Deployments();
  if (w.ch14SynthesisPassed === undefined) w.ch14SynthesisPassed = false;
  if (w.decisionsSolved === undefined) w.decisionsSolved = [];
  if (w.missedCheckpoints === undefined) w.missedCheckpoints = [];
  if (w.treasureLog === undefined) w.treasureLog = {};
  if (!validTreasureLog(w.treasureLog)) throw new Error("Invalid voyage");
  if (w.expeditionStamps === undefined) w.expeditionStamps = [];
  if (!Array.isArray(w.expeditionStamps) || w.expeditionStamps.some((s:unknown) => typeof s !== "string" || !/^[0-3]:(charted|frontier)$/.test(s)) ||
      new Set(w.expeditionStamps).size !== w.expeditionStamps.length) throw new Error("Invalid voyage");

  const d = w.deployment;
  const ch1 = w.ch1Deployments;
  const ch2 = w.ch2Deployments;
  const ch3 = w.ch3Deployments;
  const ch4 = w.ch4Deployments;
  const ch5 = w.ch5Deployments;
  const ch6 = w.ch6Deployments;
  const ch7 = w.ch7Deployments;
  const ch8 = w.ch8Deployments;
  const ch9 = w.ch9Deployments;
  const ch10 = w.ch10Deployments;
  const ch11 = w.ch11Deployments;
  const ch12 = w.ch12Deployments;
  const ch13 = w.ch13Deployments;
  const ch14 = w.ch14Deployments;
  const validIsland = (n: unknown): n is PlayableIsland =>
    n === 1 ||
    n === 2 ||
    n === 3 ||
    n === 4 ||
    n === 5 ||
    n === 6 ||
    n === 7 ||
    n === 8 ||
    n === 9 ||
    n === 10 ||
    n === 11 ||
    n === 12 ||
    n === 13 ||
    n === 14;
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
      w.ch4Backlog,
      w.ch4Delivered,
    ].every((n) => Number.isSafeInteger(n) && n >= 0) ||
    w.voyage > crossing ||
    !validIsland(w.location) ||
    !(w.sailingTo === null || (validIsland(w.sailingTo) && w.sailingTo !== w.location)) ||
    (w.sailingTo !== null && (w.voyage < 1 || w.voyage >= crossing)) ||
    (w.sailingTo === null &&
      ((w.location === 6 && w.voyage !== crossing) ||
        ((w.location === 1 ||
          w.location === 2 ||
          w.location === 3 ||
          w.location === 4 ||
          w.location === 5 ||
          w.location === 7 ||
          w.location === 8 ||
          w.location === 9 ||
          w.location === 10 ||
          w.location === 11 ||
          w.location === 12 ||
          w.location === 13 ||
          w.location === 14) &&
          w.voyage !== 0))) ||
    typeof w.prefaceSeen !== "boolean" ||
    typeof w.witnessed !== "boolean" ||
    typeof w.ch1SynthesisPassed !== "boolean" ||
    typeof w.ch2SynthesisPassed !== "boolean" ||
    typeof w.ch3SynthesisPassed !== "boolean" ||
    typeof w.ch4SynthesisPassed !== "boolean" ||
    typeof w.ch5SynthesisPassed !== "boolean" ||
    typeof w.ch6SynthesisPassed !== "boolean" ||
    typeof w.ch7SynthesisPassed !== "boolean" ||
    typeof w.ch8SynthesisPassed !== "boolean" ||
    typeof w.ch9SynthesisPassed !== "boolean" ||
    typeof w.ch10SynthesisPassed !== "boolean" ||
    typeof w.ch11SynthesisPassed !== "boolean" ||
    typeof w.ch12SynthesisPassed !== "boolean" ||
    typeof w.ch13SynthesisPassed !== "boolean" ||
    typeof w.ch14SynthesisPassed !== "boolean" ||
    !uniqueStrings(w.exploredTopics, playableLeafTopics) ||
    !uniqueStrings(w.masteredTopics, playableLeafTopics) ||
    !(w.masteredTopics as string[]).every((id) => (w.exploredTopics as string[]).includes(id)) ||
    !uniqueStrings(w.ch1Checkpoints, Object.keys(allCheckpointAnswers)) ||
    !uniqueStrings(w.missedCheckpoints, Object.keys(allCheckpointAnswers)) ||
    !validDecisions(w.decisionsSolved) ||
    (w.witnessed && !(w.exploredTopics as string[]).includes(topic)) ||
    !ch1 ||
    typeof ch1 !== "object" ||
    !ch2 ||
    typeof ch2 !== "object" ||
    !ch3 ||
    typeof ch3 !== "object" ||
    !ch4 ||
    typeof ch4 !== "object" ||
    !ch5 ||
    typeof ch5 !== "object" ||
    !ch6 ||
    typeof ch6 !== "object" ||
    !ch7 ||
    typeof ch7 !== "object" ||
    !ch8 ||
    typeof ch8 !== "object" ||
    !ch9 ||
    typeof ch9 !== "object" ||
    !ch10 ||
    typeof ch10 !== "object" ||
    !ch11 ||
    typeof ch11 !== "object" ||
    !ch12 ||
    typeof ch12 !== "object" ||
    !ch13 ||
    typeof ch13 !== "object" ||
    !ch14 ||
    typeof ch14 !== "object"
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

  if (ch4.lsm_log !== null && (!isValidLsmConfig(ch4.lsm_log) || !qualifiesLsm(ch4.lsm_log)))
    throw new Error("Invalid voyage");
  if (ch4.btree_compare !== null && (!isValidBtreeConfig(ch4.btree_compare) || !qualifiesBtree(ch4.btree_compare)))
    throw new Error("Invalid voyage");
  if (ch4.secondary_mem !== null && (!isValidSecondaryConfig(ch4.secondary_mem) || !qualifiesSecondary(ch4.secondary_mem)))
    throw new Error("Invalid voyage");
  if (ch4.column_olap !== null && (!isValidColumnOlapConfig(ch4.column_olap) || !qualifiesColumnOlap(ch4.column_olap)))
    throw new Error("Invalid voyage");
  if (ch4.search_vector !== null && (!isValidSearchVectorConfig(ch4.search_vector) || !qualifiesSearchVector(ch4.search_vector)))
    throw new Error("Invalid voyage");

  for (const m of ch4Missions) {
    const deployed = ch4[m] !== null;
    const allMastered = ch4MissionTopics[m].every((id) => (w.masteredTopics as string[]).includes(id));
    const anyMastered = ch4MissionTopics[m].some((id) => (w.masteredTopics as string[]).includes(id));
    if (deployed !== allMastered || anyMastered !== allMastered) throw new Error("Invalid voyage");
    if (deployed && !ch4MissionCheckpoints[m].every((id) => (w.ch1Checkpoints as string[]).includes(id)))
      throw new Error("Invalid voyage");
  }
  if (w.ch4SynthesisPassed && !runStorageAudit(ch4).passed) throw new Error("Invalid voyage");

  if (ch5.formats_json !== null && (!isValidFormatsJsonConfig(ch5.formats_json) || !qualifiesFormatsJson(ch5.formats_json)))
    throw new Error("Invalid voyage");
  if (ch5.protobuf_avro !== null && (!isValidProtobufAvroConfig(ch5.protobuf_avro) || !qualifiesProtobufAvro(ch5.protobuf_avro)))
    throw new Error("Invalid voyage");
  if (ch5.dataflow_db !== null && (!isValidDataflowDbConfig(ch5.dataflow_db) || !qualifiesDataflowDb(ch5.dataflow_db)))
    throw new Error("Invalid voyage");
  if (ch5.services_rpc !== null && (!isValidServicesRpcConfig(ch5.services_rpc) || !qualifiesServicesRpc(ch5.services_rpc)))
    throw new Error("Invalid voyage");
  if (
    ch5.workflows_events !== null &&
    (!isValidWorkflowsEventsConfig(ch5.workflows_events) || !qualifiesWorkflowsEvents(ch5.workflows_events))
  )
    throw new Error("Invalid voyage");

  for (const m of ch5Missions) {
    const deployed = ch5[m] !== null;
    const allMastered = ch5MissionTopics[m].every((id) => (w.masteredTopics as string[]).includes(id));
    const anyMastered = ch5MissionTopics[m].some((id) => (w.masteredTopics as string[]).includes(id));
    if (deployed !== allMastered || anyMastered !== allMastered) throw new Error("Invalid voyage");
    if (deployed && !ch5MissionCheckpoints[m].every((id) => (w.ch1Checkpoints as string[]).includes(id)))
      throw new Error("Invalid voyage");
  }
  if (w.ch5SynthesisPassed && !runCodecAudit(ch5).passed) throw new Error("Invalid voyage");

  if (ch6.leader_ops !== null && (!isValidLeaderOpsConfig(ch6.leader_ops) || !qualifiesLeaderOps(ch6.leader_ops)))
    throw new Error("Invalid voyage");
  if (
    ch6.lag_guarantees !== null &&
    (!isValidLagGuaranteesConfig(ch6.lag_guarantees) || !qualifiesLagGuarantees(ch6.lag_guarantees))
  )
    throw new Error("Invalid voyage");
  if (ch6.multi_leader !== null && (!isValidMultiLeaderConfig(ch6.multi_leader) || !qualifiesMultiLeader(ch6.multi_leader)))
    throw new Error("Invalid voyage");
  if (ch6.leaderless !== null && (!isValidLeaderlessConfig(ch6.leaderless) || !qualifiesLeaderless(ch6.leaderless)))
    throw new Error("Invalid voyage");

  for (const m of ch6Missions) {
    const deployed = ch6[m] !== null;
    const allMastered = ch6MissionTopics[m].every((id) => (w.masteredTopics as string[]).includes(id));
    const anyMastered = ch6MissionTopics[m].some((id) => (w.masteredTopics as string[]).includes(id));
    if (deployed !== allMastered || anyMastered !== allMastered) throw new Error("Invalid voyage");
    if (deployed && !ch6MissionCheckpoints[m].every((id) => (w.ch1Checkpoints as string[]).includes(id)))
      throw new Error("Invalid voyage");
  }
  if (w.ch6SynthesisPassed && !runReplicationAudit(d !== null, ch6).passed) throw new Error("Invalid voyage");

  if (ch7.range_tenant !== null && (!isValidRangeTenantConfig(ch7.range_tenant) || !qualifiesRangeTenant(ch7.range_tenant)))
    throw new Error("Invalid voyage");
  if (
    ch7.hash_rebalance !== null &&
    (!isValidHashRebalanceConfig(ch7.hash_rebalance) || !qualifiesHashRebalance(ch7.hash_rebalance))
  )
    throw new Error("Invalid voyage");
  if (ch7.routing !== null && (!isValidRoutingConfig(ch7.routing) || !qualifiesRouting(ch7.routing)))
    throw new Error("Invalid voyage");
  if (
    ch7.secondary_idx !== null &&
    (!isValidSecondaryIdxConfig(ch7.secondary_idx) || !qualifiesSecondaryIdx(ch7.secondary_idx))
  )
    throw new Error("Invalid voyage");

  for (const m of ch7Missions) {
    const deployed = ch7[m] !== null;
    const allMastered = ch7MissionTopics[m].every((id) => (w.masteredTopics as string[]).includes(id));
    const anyMastered = ch7MissionTopics[m].some((id) => (w.masteredTopics as string[]).includes(id));
    if (deployed !== allMastered || anyMastered !== allMastered) throw new Error("Invalid voyage");
    if (deployed && !ch7MissionCheckpoints[m].every((id) => (w.ch1Checkpoints as string[]).includes(id)))
      throw new Error("Invalid voyage");
  }
  if (w.ch7SynthesisPassed && !runShardingAudit(ch7).passed) throw new Error("Invalid voyage");

  if (
    ch8.acid_read_snap !== null &&
    (!isValidAcidReadSnapConfig(ch8.acid_read_snap) || !qualifiesAcidReadSnap(ch8.acid_read_snap))
  )
    throw new Error("Invalid voyage");
  if (ch8.lost_update !== null && (!isValidLostUpdateConfig(ch8.lost_update) || !qualifiesLostUpdate(ch8.lost_update)))
    throw new Error("Invalid voyage");
  if (ch8.write_skew !== null && (!isValidWriteSkewConfig(ch8.write_skew) || !qualifiesWriteSkew(ch8.write_skew)))
    throw new Error("Invalid voyage");
  if (
    ch8.serializable !== null &&
    (!isValidSerializableConfig(ch8.serializable) || !qualifiesSerializable(ch8.serializable))
  )
    throw new Error("Invalid voyage");
  if (
    ch8.distributed_tx !== null &&
    (!isValidDistributedTxConfig(ch8.distributed_tx) || !qualifiesDistributedTx(ch8.distributed_tx))
  )
    throw new Error("Invalid voyage");

  for (const m of ch8Missions) {
    const deployed = ch8[m] !== null;
    const allMastered = ch8MissionTopics[m].every((id) => (w.masteredTopics as string[]).includes(id));
    const anyMastered = ch8MissionTopics[m].some((id) => (w.masteredTopics as string[]).includes(id));
    if (deployed !== allMastered || anyMastered !== allMastered) throw new Error("Invalid voyage");
    if (deployed && !ch8MissionCheckpoints[m].every((id) => (w.ch1Checkpoints as string[]).includes(id)))
      throw new Error("Invalid voyage");
  }
  if (w.ch8SynthesisPassed && !runTransactionAudit(ch8).passed) throw new Error("Invalid voyage");

  if (
    ch9.unreliable_networks !== null &&
    (!isValidUnreliableNetConfig(ch9.unreliable_networks) || !qualifiesUnreliableNet(ch9.unreliable_networks))
  )
    throw new Error("Invalid voyage");
  if (
    ch9.clocks_pauses !== null &&
    (!isValidClocksPausesConfig(ch9.clocks_pauses) || !qualifiesClocksPauses(ch9.clocks_pauses))
  )
    throw new Error("Invalid voyage");
  if (
    ch9.quorum_fencing !== null &&
    (!isValidQuorumFencingConfig(ch9.quorum_fencing) || !qualifiesQuorumFencing(ch9.quorum_fencing))
  )
    throw new Error("Invalid voyage");
  if (
    ch9.byzantine_models !== null &&
    (!isValidByzantineModelsConfig(ch9.byzantine_models) || !qualifiesByzantineModels(ch9.byzantine_models))
  )
    throw new Error("Invalid voyage");
  if (ch9.formal_dst !== null && (!isValidFormalDstConfig(ch9.formal_dst) || !qualifiesFormalDst(ch9.formal_dst)))
    throw new Error("Invalid voyage");

  for (const m of ch9Missions) {
    const deployed = ch9[m] !== null;
    const allMastered = ch9MissionTopics[m].every((id) => (w.masteredTopics as string[]).includes(id));
    const anyMastered = ch9MissionTopics[m].some((id) => (w.masteredTopics as string[]).includes(id));
    if (deployed !== allMastered || anyMastered !== allMastered) throw new Error("Invalid voyage");
    if (deployed && !ch9MissionCheckpoints[m].every((id) => (w.ch1Checkpoints as string[]).includes(id)))
      throw new Error("Invalid voyage");
  }
  if (w.ch9SynthesisPassed && !runFaultAudit(ch9).passed) throw new Error("Invalid voyage");

  if (
    ch10.linearizability_cap !== null &&
    (!isValidLinearizabilityConfig(ch10.linearizability_cap) || !qualifiesLinearizability(ch10.linearizability_cap))
  )
    throw new Error("Invalid voyage");
  if (
    ch10.logical_clocks_ids !== null &&
    (!isValidLogicalClocksConfig(ch10.logical_clocks_ids) || !qualifiesLogicalClocks(ch10.logical_clocks_ids))
  )
    throw new Error("Invalid voyage");
  if (
    ch10.consensus_faces !== null &&
    (!isValidConsensusFacesConfig(ch10.consensus_faces) || !qualifiesConsensusFaces(ch10.consensus_faces))
  )
    throw new Error("Invalid voyage");
  if (
    ch10.consensus_practice !== null &&
    (!isValidConsensusPracticeConfig(ch10.consensus_practice) || !qualifiesConsensusPractice(ch10.consensus_practice))
  )
    throw new Error("Invalid voyage");
  if (
    ch10.coordination_services !== null &&
    (!isValidCoordinationConfig(ch10.coordination_services) || !qualifiesCoordination(ch10.coordination_services))
  )
    throw new Error("Invalid voyage");

  for (const m of ch10Missions) {
    const deployed = ch10[m] !== null;
    const allMastered = ch10MissionTopics[m].every((id) => (w.masteredTopics as string[]).includes(id));
    const anyMastered = ch10MissionTopics[m].some((id) => (w.masteredTopics as string[]).includes(id));
    if (deployed !== allMastered || anyMastered !== allMastered) throw new Error("Invalid voyage");
    if (deployed && !ch10MissionCheckpoints[m].every((id) => (w.ch1Checkpoints as string[]).includes(id)))
      throw new Error("Invalid voyage");
  }
  if (w.ch10SynthesisPassed && !runConsensusAudit(ch10).passed) throw new Error("Invalid voyage");

  if (
    ch11.unix_storage !== null &&
    (!isValidUnixStorageConfig(ch11.unix_storage) || !qualifiesUnixStorage(ch11.unix_storage))
  )
    throw new Error("Invalid voyage");
  if (
    ch11.orchestration_faults !== null &&
    (!isValidOrchestrationConfig(ch11.orchestration_faults) || !qualifiesOrchestration(ch11.orchestration_faults))
  )
    throw new Error("Invalid voyage");
  if (
    ch11.dataflow_shuffle !== null &&
    (!isValidDataflowShuffleConfig(ch11.dataflow_shuffle) || !qualifiesDataflowShuffle(ch11.dataflow_shuffle))
  )
    throw new Error("Invalid voyage");
  if (
    ch11.batch_serving !== null &&
    (!isValidBatchServingConfig(ch11.batch_serving) || !qualifiesBatchServing(ch11.batch_serving))
  )
    throw new Error("Invalid voyage");

  for (const m of ch11Missions) {
    const deployed = ch11[m] !== null;
    const allMastered = ch11MissionTopics[m].every((id) => (w.masteredTopics as string[]).includes(id));
    const anyMastered = ch11MissionTopics[m].some((id) => (w.masteredTopics as string[]).includes(id));
    if (deployed !== allMastered || anyMastered !== allMastered) throw new Error("Invalid voyage");
    if (deployed && !ch11MissionCheckpoints[m].every((id) => (w.ch1Checkpoints as string[]).includes(id)))
      throw new Error("Invalid voyage");
  }
  if (w.ch11SynthesisPassed && !runBatchAudit(ch11).passed) throw new Error("Invalid voyage");

  if (
    ch12.messaging_logs !== null &&
    (!isValidMessagingLogsConfig(ch12.messaging_logs) || !qualifiesMessagingLogs(ch12.messaging_logs))
  )
    throw new Error("Invalid voyage");
  if (
    ch12.cdc_immutability !== null &&
    (!isValidCdcImmutabilityConfig(ch12.cdc_immutability) || !qualifiesCdcImmutability(ch12.cdc_immutability))
  )
    throw new Error("Invalid voyage");
  if (
    ch12.stream_uses_time !== null &&
    (!isValidStreamUsesTimeConfig(ch12.stream_uses_time) || !qualifiesStreamUsesTime(ch12.stream_uses_time))
  )
    throw new Error("Invalid voyage");
  if (
    ch12.stream_joins !== null &&
    (!isValidStreamJoinsConfig(ch12.stream_joins) || !qualifiesStreamJoins(ch12.stream_joins))
  )
    throw new Error("Invalid voyage");
  if (
    ch12.stream_faults !== null &&
    (!isValidStreamFaultsConfig(ch12.stream_faults) || !qualifiesStreamFaults(ch12.stream_faults))
  )
    throw new Error("Invalid voyage");

  for (const m of ch12Missions) {
    const deployed = ch12[m] !== null;
    const allMastered = ch12MissionTopics[m].every((id) => (w.masteredTopics as string[]).includes(id));
    const anyMastered = ch12MissionTopics[m].some((id) => (w.masteredTopics as string[]).includes(id));
    if (deployed !== allMastered || anyMastered !== allMastered) throw new Error("Invalid voyage");
    if (deployed && !ch12MissionCheckpoints[m].every((id) => (w.ch1Checkpoints as string[]).includes(id)))
      throw new Error("Invalid voyage");
  }
  if (w.ch12SynthesisPassed && !runStreamAudit(ch12).passed) throw new Error("Invalid voyage");

  if (
    ch13.integration_unify !== null &&
    (!isValidIntegrationUnifyConfig(ch13.integration_unify) || !qualifiesIntegrationUnify(ch13.integration_unify))
  )
    throw new Error("Invalid voyage");
  if (
    ch13.unbundling_dataflow !== null &&
    (!isValidUnbundlingDataflowConfig(ch13.unbundling_dataflow) || !qualifiesUnbundlingDataflow(ch13.unbundling_dataflow))
  )
    throw new Error("Invalid voyage");
  if (
    ch13.observing_state !== null &&
    (!isValidObservingStateConfig(ch13.observing_state) || !qualifiesObservingState(ch13.observing_state))
  )
    throw new Error("Invalid voyage");
  if (
    ch13.e2e_constraints !== null &&
    (!isValidE2eConstraintsConfig(ch13.e2e_constraints) || !qualifiesE2eConstraints(ch13.e2e_constraints))
  )
    throw new Error("Invalid voyage");
  if (
    ch13.trust_verify !== null &&
    (!isValidTrustVerifyConfig(ch13.trust_verify) || !qualifiesTrustVerify(ch13.trust_verify))
  )
    throw new Error("Invalid voyage");

  for (const m of ch13Missions) {
    const deployed = ch13[m] !== null;
    const allMastered = ch13MissionTopics[m].every((id) => (w.masteredTopics as string[]).includes(id));
    const anyMastered = ch13MissionTopics[m].some((id) => (w.masteredTopics as string[]).includes(id));
    if (deployed !== allMastered || anyMastered !== allMastered) throw new Error("Invalid voyage");
    if (deployed && !ch13MissionCheckpoints[m].every((id) => (w.ch1Checkpoints as string[]).includes(id)))
      throw new Error("Invalid voyage");
  }
  if (w.ch13SynthesisPassed && !runPhilosophyAudit(ch13).passed) throw new Error("Invalid voyage");

  if (
    ch14.predictive_ethics !== null &&
    (!isValidPredictiveEthicsConfig(ch14.predictive_ethics) || !qualifiesPredictiveEthics(ch14.predictive_ethics))
  )
    throw new Error("Invalid voyage");
  if (
    ch14.privacy_surveillance !== null &&
    (!isValidPrivacySurveillanceConfig(ch14.privacy_surveillance) || !qualifiesPrivacySurveillance(ch14.privacy_surveillance))
  )
    throw new Error("Invalid voyage");
  if (
    ch14.toxic_assets_stewardship !== null &&
    (!isValidToxicAssetsConfig(ch14.toxic_assets_stewardship) || !qualifiesToxicAssets(ch14.toxic_assets_stewardship))
  )
    throw new Error("Invalid voyage");

  for (const m of ch14Missions) {
    const deployed = ch14[m] !== null;
    const allMastered = ch14MissionTopics[m].every((id) => (w.masteredTopics as string[]).includes(id));
    const anyMastered = ch14MissionTopics[m].some((id) => (w.masteredTopics as string[]).includes(id));
    if (deployed !== allMastered || anyMastered !== allMastered) throw new Error("Invalid voyage");
    if (deployed && !ch14MissionCheckpoints[m].every((id) => (w.ch1Checkpoints as string[]).includes(id)))
      throw new Error("Invalid voyage");
  }
  if (w.ch14SynthesisPassed && !runEthicsAudit(ch14).passed) throw new Error("Invalid voyage");

  return w as World;
}
