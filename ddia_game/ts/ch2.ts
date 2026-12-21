export type Ch2MissionId = "timelines" | "performance" | "reliability" | "scalability" | "maintainability";
export type Ch2Tab = Ch2MissionId | "synthesis";

export const ch2Missions: readonly Ch2MissionId[] = [
  "timelines",
  "performance",
  "reliability",
  "scalability",
  "maintainability",
];
export const ch2Summary = "sec_introduction_summary";
export const ch2Sidebars = [
  "sidebar_metastable",
  "sidebar_response_time_impact",
  "sidebar_percentiles",
  "sidebar_reliability_importance",
] as const;

// Every Chapter 2 leaf topic (15 total) in catalog.json maps to exactly one mission.
export const ch2MissionTopics: Record<Ch2MissionId, readonly string[]> = {
  timelines: ["id20", "sec_introduction_materializing"],
  performance: ["id23", "id24", "sec_introduction_slo_sla"],
  reliability: ["id27", "id29", "id30", "id31"],
  scalability: ["id33", "sec_introduction_shared_nothing", "id35"],
  maintainability: ["id37", "id38", "sec_introduction_evolvability"],
};

export const ch2LeafTopics: readonly string[] = ch2Missions.flatMap((m) => [...ch2MissionTopics[m]]);

export const ch2MissionCheckpoints: Record<Ch2MissionId, readonly string[]> = {
  timelines: ["cp2_polling", "cp2_celebrity"],
  performance: ["cp2_tail_amp", "cp2_metastable"],
  reliability: ["cp2_fault_vs_failure", "cp2_postmortem"],
  scalability: ["cp2_load_linear", "cp2_magic_sauce"],
  maintainability: ["cp2_abstraction", "cp2_irreversible"],
};

export const ch2CheckpointAnswers: Record<string, number> = {
  cp2_polling: 1,
  cp2_celebrity: 0,
  cp2_tail_amp: 1,
  cp2_metastable: 0,
  cp2_fault_vs_failure: 0,
  cp2_postmortem: 1,
  cp2_load_linear: 0,
  cp2_magic_sauce: 1,
  cp2_abstraction: 0,
  cp2_irreversible: 1,
};

export function topicToCh2Tab(anchor: string): Ch2Tab | undefined {
  if (anchor === "sec_introduction_twitter") return "timelines";
  if (
    anchor === "sec_introduction_percentiles" ||
    anchor === "sidebar_metastable" ||
    anchor === "sidebar_response_time_impact" ||
    anchor === "sidebar_percentiles"
  )
    return "performance";
  if (
    anchor === "sec_introduction_reliability" ||
    anchor === "sec_introduction_hardware_faults" ||
    anchor === "sidebar_reliability_importance"
  )
    return "reliability";
  if (anchor === "sec_introduction_scalability") return "scalability";
  if (anchor === "sec_introduction_maintainability") return "maintainability";
  if (anchor === ch2Summary) return "synthesis";
  for (const m of ch2Missions) {
    if (ch2MissionTopics[m].includes(anchor)) return m;
  }
  return undefined;
}

// Mission 1: Social Network Home Timelines (Fig 2-1, Fig 2-2)
export const timelineModes = ["pull_join", "fanout_write", "hybrid_celeb"] as const;
export type TimelineMode = (typeof timelineModes)[number];
export interface TimelinesConfig {
  mode: TimelineMode;
  pushOnline: boolean;
  celebSpike: boolean;
}
export const initialTimelines: TimelinesConfig = { mode: "pull_join", pushOnline: false, celebSpike: true };

// Mission 2: Describing Performance, Tail Latency & Metastable Failure (Fig 2-3 to 2-6)
export const overloadGuards = ["blind_retry", "backoff_shed", "hedged_backoff"] as const;
export type OverloadGuard = (typeof overloadGuards)[number];
export const fanoutCalls = [1, 5] as const;
export type FanoutCalls = (typeof fanoutCalls)[number];
export interface PerformanceConfig {
  guard: OverloadGuard;
  backendCalls: FanoutCalls;
  clientMeasure: boolean;
  overloadSpike: boolean;
}
export const initialPerformance: PerformanceConfig = {
  guard: "blind_retry",
  backendCalls: 5,
  clientMeasure: false,
  overloadSpike: true,
};

// Mission 3: Reliability & Fault Tolerance
export const redundancyModes = ["single_box", "single_az_raid", "multi_az_roll"] as const;
export type RedundancyMode = (typeof redundancyModes)[number];
export interface ReliabilityConfig {
  redundancy: RedundancyMode;
  chaosDrills: boolean;
  gradualRollback: boolean;
  azOutage: boolean;
}
export const initialReliability: ReliabilityConfig = {
  redundancy: "single_box",
  chaosDrills: false,
  gradualRollback: false,
  azOutage: true,
};

// Mission 4: Scalability Architectures
export const scaleModes = ["shared_memory", "shared_disk", "shared_nothing"] as const;
export type ScaleMode = (typeof scaleModes)[number];
export const loadMultipliers = [1, 10] as const;
export type LoadMultiplier = (typeof loadMultipliers)[number];
export interface ScalabilityConfig {
  arch: ScaleMode;
  loadX: LoadMultiplier;
  decoupleQueues: boolean;
}
export const initialScalability: ScalabilityConfig = {
  arch: "shared_memory",
  loadX: 10,
  decoupleQueues: false,
};

// Mission 5: Maintainability (Operability, Simplicity, Evolvability)
export const maintModes = ["ad_hoc_mud", "manual_strict", "clean_modular"] as const;
export type MaintMode = (typeof maintModes)[number];
export interface MaintainabilityConfig {
  style: MaintMode;
  observability: boolean;
  reversibleDeploy: boolean;
}
export const initialMaintainability: MaintainabilityConfig = {
  style: "ad_hoc_mud",
  observability: false,
  reversibleDeploy: false,
};

export interface Ch2Deployments {
  timelines: TimelinesConfig | null;
  performance: PerformanceConfig | null;
  reliability: ReliabilityConfig | null;
  scalability: ScalabilityConfig | null;
  maintainability: MaintainabilityConfig | null;
}

export function emptyCh2Deployments(): Ch2Deployments {
  return {
    timelines: null,
    performance: null,
    reliability: null,
    scalability: null,
    maintainability: null,
  };
}

function lcg(seed: number) {
  let state = seed >>> 0;
  return (range: number) => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return Math.floor((range * state) / 4294967296);
  };
}

export interface TimelinesReport {
  readP99: number;
  writeFanoutK: number;
  celebDelaySec: number;
  dbLookupsM: number;
}

export function simulateTimelines(config: TimelinesConfig, seed = 601): TimelinesReport {
  const rand = lcg(seed);
  const reads: number[] = [];
  for (let i = 0; i < 1000; i++) {
    let ms = 18 + rand(14);
    if (config.mode === "pull_join") {
      // 200-followee SQL merge per read + polling amplification
      ms = 140 + rand(220) + (config.pushOnline ? 0 : 95 + rand(85));
    } else if (config.mode === "fanout_write") {
      ms = 16 + rand(18) + (config.celebSpike && i % 12 === 0 ? 45 + rand(40) : 0);
    } else {
      // Hybrid: precomputed inbox + merge celebrity posts on read
      ms = 24 + rand(26) + (config.celebSpike ? 8 + rand(12) : 0);
    }
    reads.push(ms);
  }
  reads.sort((a, b) => a - b);

  const dbLookupsM = config.mode === "pull_join" ? (config.pushOnline ? 140 : 400) : config.mode === "fanout_write" ? 1 : 2;
  const writeFanoutK =
    config.mode === "pull_join"
      ? 6
      : config.mode === "fanout_write"
        ? config.celebSpike
          ? 24500
          : 1160
        : 1200;
  const celebDelaySec =
    config.mode === "pull_join"
      ? config.pushOnline
        ? 4
        : 9
      : config.mode === "fanout_write"
        ? config.celebSpike
          ? 38
          : 2
        : config.pushOnline
          ? 2
          : 6;

  return {
    readP99: reads[989],
    writeFanoutK,
    celebDelaySec,
    dbLookupsM,
  };
}

export function qualifiesTimelines(config: TimelinesConfig, report = simulateTimelines(config)) {
  return (
    config.celebSpike &&
    report.readP99 < 80 &&
    report.writeFanoutK <= 2000 &&
    report.celebDelaySec <= 5
  );
}

export interface PerformanceReport {
  meanMs: number;
  p50Ms: number;
  p99Ms: number;
  recovered: boolean;
  sloMet: boolean;
}

export function simulatePerformance(config: PerformanceConfig, seed = 602): PerformanceReport {
  const rand = lcg(seed);
  const samples: number[] = [];
  let sum = 0;

  for (let i = 0; i < 1000; i++) {
    let worst = 0;
    for (let call = 0; call < config.backendCalls; call++) {
      // Base service time + network latency + rare queueing outlier
      let ms = 14 + rand(22);
      const outlier = rand(100) < (config.overloadSpike ? 4 : 1);
      if (outlier) ms += config.guard === "blind_retry" ? 680 + rand(520) : config.guard === "backoff_shed" ? 130 + rand(70) : 65 + rand(45);
      if (config.overloadSpike && config.guard === "blind_retry" && i > 400) {
        // Metastable retry storm keeps queue saturated even after peak!
        ms += 520 + rand(380);
      }
      if (ms > worst) worst = ms;
    }
    samples.push(worst);
    sum += worst;
  }
  samples.sort((a, b) => a - b);
  const p99Ms = samples[989];
  const recovered = !config.overloadSpike || config.guard !== "blind_retry";
  const sloMet = config.clientMeasure && p99Ms < 200 && recovered;

  return {
    meanMs: Math.round(sum / samples.length),
    p50Ms: samples[499],
    p99Ms,
    recovered,
    sloMet,
  };
}

export function qualifiesPerformance(config: PerformanceConfig, report = simulatePerformance(config)) {
  return config.overloadSpike && config.backendCalls === 5 && report.sloMet;
}

export interface ReliabilityReport {
  availabilityPct: number;
  spofCount: number;
  rollbackMin: number;
  incidentsSurvived: number;
}

export function simulateReliability(config: ReliabilityConfig, seed = 603): ReliabilityReport {
  const rand = lcg(seed);
  let failures = 0;
  let survived = 0;

  // Simulate 1,000 fault events (disk/AZ outages, correlated software bugs, operator config errors)
  for (let i = 0; i < 1000; i++) {
    const kind = i % 3; // 0=hardware/AZ, 1=correlated software bug, 2=human config error
    let ok = false;
    if (kind === 0) {
      if (config.redundancy === "multi_az_roll") ok = config.chaosDrills || rand(100) < 92;
      else if (config.redundancy === "single_az_raid") ok = !config.azOutage && rand(100) < 88;
      else ok = false;
    } else if (kind === 1) {
      ok = config.chaosDrills && config.gradualRollback ? rand(100) < 98 : config.gradualRollback ? rand(100) < 84 : rand(100) < 50;
    } else {
      ok = config.gradualRollback ? rand(100) < 99 : rand(100) < 55;
    }
    if (ok) survived++;
    else failures++;
  }

  const availabilityPct = Number((100 - failures * 0.015).toFixed(2));
  const spofCount =
    config.redundancy === "single_box" ? 3 : config.redundancy === "single_az_raid" ? 1 : 0;
  const rollbackMin = config.gradualRollback ? 4 : 68;

  return {
    availabilityPct,
    spofCount,
    rollbackMin,
    incidentsSurvived: Math.round(survived / 10),
  };
}

export function qualifiesReliability(config: ReliabilityConfig, report = simulateReliability(config)) {
  return (
    config.azOutage &&
    report.spofCount === 0 &&
    report.availabilityPct >= 99.5 &&
    report.rollbackMin <= 10 &&
    config.chaosDrills
  );
}

export interface ScalabilityReport {
  throughputK: number;
  costPerUnit: number;
  p99Ms: number;
  linearEfficiencyPct: number;
}

export function simulateScalability(config: ScalabilityConfig, seed = 604): ScalabilityReport {
  const rand = lcg(seed);
  const targetK = config.loadX === 10 ? 100 : 10;
  const samples: number[] = [];

  for (let i = 0; i < 1000; i++) {
    let ms = 16 + rand(12);
    if (config.loadX === 10) {
      if (config.arch === "shared_memory") ms = 190 + rand(240);
      else if (config.arch === "shared_disk") ms = 95 + rand(110); // NAS/SAN lock contention
      else ms = (config.decoupleQueues ? 26 : 58) + rand(34);
    } else {
      if (config.arch === "shared_memory") ms = 14 + rand(10);
      else if (config.arch === "shared_disk") ms = 22 + rand(16);
      else ms = 24 + rand(18);
    }
    samples.push(ms);
  }
  samples.sort((a, b) => a - b);

  const linearEfficiencyPct =
    config.loadX === 1
      ? config.arch === "shared_memory"
        ? 98
        : 86
      : config.arch === "shared_memory"
        ? 38
        : config.arch === "shared_disk"
          ? 64
          : config.decoupleQueues
            ? 94
            : 78;

  const costPerUnit =
    config.loadX === 1
      ? config.arch === "shared_memory"
        ? 10
        : 15
      : config.arch === "shared_memory"
        ? 34
        : config.arch === "shared_disk"
          ? 21
          : config.decoupleQueues
            ? 12
            : 16;

  return {
    throughputK: Math.round((targetK * linearEfficiencyPct) / 100),
    costPerUnit,
    p99Ms: samples[989],
    linearEfficiencyPct,
  };
}

export function qualifiesScalability(config: ScalabilityConfig, report = simulateScalability(config)) {
  return (
    config.loadX === 10 &&
    report.p99Ms < 100 &&
    report.linearEfficiencyPct >= 88 &&
    report.costPerUnit <= 15
  );
}

export interface MaintainabilityReport {
  onboardingDays: number;
  changeLeadHrs: number;
  incidentDiagnoseMin: number;
  rollbackSafe: boolean;
}

export function simulateMaintainability(config: MaintainabilityConfig, _seed = 605): MaintainabilityReport {
  const onboardingDays =
    config.style === "ad_hoc_mud" ? 45 : config.style === "manual_strict" ? 21 : 7;
  const changeLeadHrs =
    (config.style === "ad_hoc_mud" ? 56 : config.style === "manual_strict" ? 24 : 6) +
    (config.reversibleDeploy ? 0 : 12);
  const incidentDiagnoseMin =
    (config.observability ? 11 : 64) + (config.style === "ad_hoc_mud" ? 22 : 0);
  const rollbackSafe = config.reversibleDeploy && config.style !== "ad_hoc_mud";

  return {
    onboardingDays,
    changeLeadHrs,
    incidentDiagnoseMin,
    rollbackSafe,
  };
}

export function qualifiesMaintainability(
  config: MaintainabilityConfig,
  report = simulateMaintainability(config),
) {
  return (
    report.onboardingDays <= 10 &&
    report.changeLeadHrs <= 10 &&
    report.incidentDiagnoseMin <= 15 &&
    report.rollbackSafe
  );
}

export interface MarketDayReport {
  timelines: { ready: boolean; passed: boolean; report: TimelinesReport };
  performance: { ready: boolean; passed: boolean; report: PerformanceReport };
  reliability: { ready: boolean; passed: boolean; report: ReliabilityReport };
  scalability: { ready: boolean; passed: boolean; report: ScalabilityReport };
  maintainability: { ready: boolean; passed: boolean; report: MaintainabilityReport };
  passed: boolean;
}

export function runMarketDay(deployments: Ch2Deployments): MarketDayReport {
  const tCfg = deployments.timelines ?? initialTimelines;
  const pCfg = deployments.performance ?? initialPerformance;
  const rCfg = deployments.reliability ?? initialReliability;
  const sCfg = deployments.scalability ?? initialScalability;
  const mCfg = deployments.maintainability ?? initialMaintainability;

  const tStress: TimelinesConfig = { ...tCfg, celebSpike: true };
  const pStress: PerformanceConfig = { ...pCfg, backendCalls: 5, overloadSpike: true };
  const rStress: ReliabilityConfig = { ...rCfg, azOutage: true };
  const sStress: ScalabilityConfig = { ...sCfg, loadX: 10 };

  const tRep = simulateTimelines(tStress, 701);
  const pRep = simulatePerformance(pStress, 702);
  const rRep = simulateReliability(rStress, 703);
  const sRep = simulateScalability(sStress, 704);
  const mRep = simulateMaintainability(mCfg, 705);

  const tPass = deployments.timelines !== null && qualifiesTimelines(tStress, tRep);
  const pPass = deployments.performance !== null && qualifiesPerformance(pStress, pRep);
  const rPass = deployments.reliability !== null && qualifiesReliability(rStress, rRep);
  const sPass = deployments.scalability !== null && qualifiesScalability(sStress, sRep);
  const mPass = deployments.maintainability !== null && qualifiesMaintainability(mCfg, mRep);

  return {
    timelines: { ready: deployments.timelines !== null, passed: tPass, report: tRep },
    performance: { ready: deployments.performance !== null, passed: pPass, report: pRep },
    reliability: { ready: deployments.reliability !== null, passed: rPass, report: rRep },
    scalability: { ready: deployments.scalability !== null, passed: sPass, report: sRep },
    maintainability: { ready: deployments.maintainability !== null, passed: mPass, report: mRep },
    passed: tPass && pPass && rPass && sPass && mPass,
  };
}

export function isValidTimelinesConfig(v: unknown): v is TimelinesConfig {
  const c = v as TimelinesConfig;
  return (
    !!c &&
    timelineModes.includes(c.mode) &&
    typeof c.pushOnline === "boolean" &&
    typeof c.celebSpike === "boolean"
  );
}
export function isValidPerformanceConfig(v: unknown): v is PerformanceConfig {
  const c = v as PerformanceConfig;
  return (
    !!c &&
    overloadGuards.includes(c.guard) &&
    fanoutCalls.includes(c.backendCalls) &&
    typeof c.clientMeasure === "boolean" &&
    typeof c.overloadSpike === "boolean"
  );
}
export function isValidReliabilityConfig(v: unknown): v is ReliabilityConfig {
  const c = v as ReliabilityConfig;
  return (
    !!c &&
    redundancyModes.includes(c.redundancy) &&
    typeof c.chaosDrills === "boolean" &&
    typeof c.gradualRollback === "boolean" &&
    typeof c.azOutage === "boolean"
  );
}
export function isValidScalabilityConfig(v: unknown): v is ScalabilityConfig {
  const c = v as ScalabilityConfig;
  return (
    !!c &&
    scaleModes.includes(c.arch) &&
    loadMultipliers.includes(c.loadX) &&
    typeof c.decoupleQueues === "boolean"
  );
}
export function isValidMaintainabilityConfig(v: unknown): v is MaintainabilityConfig {
  const c = v as MaintainabilityConfig;
  return (
    !!c &&
    maintModes.includes(c.style) &&
    typeof c.observability === "boolean" &&
    typeof c.reversibleDeploy === "boolean"
  );
}
