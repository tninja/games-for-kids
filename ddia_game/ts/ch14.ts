export type Ch14MissionId = "predictive_ethics" | "privacy_surveillance" | "toxic_assets_stewardship";
export type Ch14Tab = Ch14MissionId | "synthesis";

export const ch14Missions: readonly Ch14MissionId[] = [
  "predictive_ethics",
  "privacy_surveillance",
  "toxic_assets_stewardship",
];
export const ch14Summary = "id596";

// Every Chapter 14 leaf topic (9 total) in catalog.json maps to exactly one mission.
export const ch14MissionTopics: Record<Ch14MissionId, readonly string[]> = {
  predictive_ethics: ["id390", "id391", "id392"],
  privacy_surveillance: ["id394", "id395", "id460"],
  toxic_assets_stewardship: ["id396", "id397", "sec_future_legislation"],
};

export const ch14LeafTopics: readonly string[] = ch14Missions.flatMap((m) => [...ch14MissionTopics[m]]);

export const ch14MissionCheckpoints: Record<Ch14MissionId, readonly string[]> = {
  predictive_ethics: ["cp14_proxy_bias", "cp14_feedback_loops"],
  privacy_surveillance: ["cp14_privacy_definition", "cp14_meaningful_consent"],
  toxic_assets_stewardship: ["cp14_toxic_asset", "cp14_data_minimization"],
};

export const ch14CheckpointAnswers: Record<string, number> = {
  cp14_proxy_bias: 0,
  cp14_feedback_loops: 1,
  cp14_privacy_definition: 0,
  cp14_meaningful_consent: 1,
  cp14_toxic_asset: 0,
  cp14_data_minimization: 1,
};

export function topicToCh14Tab(anchor: string): Ch14Tab | undefined {
  if (anchor === "id389") return "predictive_ethics";
  if (anchor === "id393") return "privacy_surveillance";
  if (anchor === ch14Summary) return "synthesis";
  for (const m of ch14Missions) {
    if (ch14MissionTopics[m].includes(anchor)) return m;
  }
  return undefined;
}

// Mission 1: Predictive Analytics — Bias, Accountability & Feedback Loops
export const predictiveModes = ["opaque_blackbox_proxies", "drop_protected_col_only", "accountable_systems_audit"] as const;
export type PredictiveMode = (typeof predictiveModes)[number];
export interface PredictiveEthicsConfig {
  mode: PredictiveMode;
  humanAppealAndFeedbackCheck: boolean;
  historicalSkewInput: boolean;
}
export const initialPredictiveEthics: PredictiveEthicsConfig = {
  mode: "opaque_blackbox_proxies",
  humanAppealAndFeedbackCheck: false,
  historicalSkewInput: true,
};

// Mission 2: Privacy, Surveillance & Meaningful Consent
export const privacyModes = ["dark_pattern_surveillance", "buried_opt_out_notice", "user_controlled_consent"] as const;
export type PrivacyMode = (typeof privacyModes)[number];
export interface PrivacySurveillanceConfig {
  mode: PrivacyMode;
  revocableWithoutPenalty: boolean;
  networkEffectPressure: boolean;
}
export const initialPrivacySurveillance: PrivacySurveillanceConfig = {
  mode: "dark_pattern_surveillance",
  revocableWithoutPenalty: false,
  networkEffectPressure: true,
};

// Mission 3: Data as Toxic Assets, Industrial Analogy & Data Minimization
export const stewardModes = ["hoard_all_data_forever", "policy_only_no_purge", "minimize_purge_encrypt"] as const;
export type StewardMode = (typeof stewardModes)[number];
export interface ToxicAssetsConfig {
  mode: StewardMode;
  ttlPurgeAndDignityReview: boolean;
  breachOrSubpoenaEvent: boolean;
}
export const initialToxicAssets: ToxicAssetsConfig = {
  mode: "hoard_all_data_forever",
  ttlPurgeAndDignityReview: false,
  breachOrSubpoenaEvent: true,
};

export interface Ch14Deployments {
  predictive_ethics: PredictiveEthicsConfig | null;
  privacy_surveillance: PrivacySurveillanceConfig | null;
  toxic_assets_stewardship: ToxicAssetsConfig | null;
}

export function emptyCh14Deployments(): Ch14Deployments {
  return {
    predictive_ethics: null,
    privacy_surveillance: null,
    toxic_assets_stewardship: null,
  };
}

export interface PredictiveEthicsReport {
  unfairDenialsPct: number;
  humanRecourseOk: boolean;
  feedbackLoopGuarded: boolean;
}

export function simulatePredictiveEthics(config: PredictiveEthicsConfig): PredictiveEthicsReport {
  const skew = config.historicalSkewInput ? 1 : 0;
  const unfairDenialsPct =
    config.mode === "opaque_blackbox_proxies"
      ? 34 * skew
      : config.mode === "drop_protected_col_only"
        ? 21 * skew
        : config.humanAppealAndFeedbackCheck
          ? 0
          : 9 * skew;
  const humanRecourseOk = config.mode === "accountable_systems_audit" && config.humanAppealAndFeedbackCheck;
  const feedbackLoopGuarded = config.mode === "accountable_systems_audit" && config.humanAppealAndFeedbackCheck;
  return { unfairDenialsPct, humanRecourseOk, feedbackLoopGuarded };
}

export function qualifiesPredictiveEthics(
  config: PredictiveEthicsConfig,
  report = simulatePredictiveEthics(config),
) {
  return (
    config.historicalSkewInput &&
    report.unfairDenialsPct === 0 &&
    report.humanRecourseOk &&
    report.feedbackLoopGuarded
  );
}

export interface PrivacySurveillanceReport {
  coercedOptInPct: number;
  privacyDecisionRight: boolean;
  meaningfulConsentOk: boolean;
}

export function simulatePrivacySurveillance(config: PrivacySurveillanceConfig): PrivacySurveillanceReport {
  const net = config.networkEffectPressure ? 1 : 0;
  const coercedOptInPct =
    config.mode === "dark_pattern_surveillance"
      ? 88 * net
      : config.mode === "buried_opt_out_notice"
        ? 54 * net
        : config.revocableWithoutPenalty
          ? 0
          : 18 * net;
  const privacyDecisionRight = config.mode === "user_controlled_consent";
  const meaningfulConsentOk = config.mode === "user_controlled_consent" && config.revocableWithoutPenalty;
  return { coercedOptInPct, privacyDecisionRight, meaningfulConsentOk };
}

export function qualifiesPrivacySurveillance(
  config: PrivacySurveillanceConfig,
  report = simulatePrivacySurveillance(config),
) {
  return (
    config.networkEffectPressure &&
    report.coercedOptInPct === 0 &&
    report.privacyDecisionRight &&
    report.meaningfulConsentOk
  );
}

export interface ToxicAssetsReport {
  exposedPersonalRecordsK: number;
  dataMinimizedOk: boolean;
  ongoingEthicsCulture: boolean;
}

export function simulateToxicAssets(config: ToxicAssetsConfig): ToxicAssetsReport {
  const breach = config.breachOrSubpoenaEvent ? 1 : 0;
  const exposedPersonalRecordsK =
    config.mode === "hoard_all_data_forever"
      ? 4800 * breach
      : config.mode === "policy_only_no_purge"
        ? 1900 * breach
        : config.ttlPurgeAndDignityReview
          ? 0
          : 320 * breach;
  const dataMinimizedOk = config.mode === "minimize_purge_encrypt";
  const ongoingEthicsCulture = config.mode === "minimize_purge_encrypt" && config.ttlPurgeAndDignityReview;
  return { exposedPersonalRecordsK, dataMinimizedOk, ongoingEthicsCulture };
}

export function qualifiesToxicAssets(config: ToxicAssetsConfig, report = simulateToxicAssets(config)) {
  return (
    config.breachOrSubpoenaEvent &&
    report.exposedPersonalRecordsK === 0 &&
    report.dataMinimizedOk &&
    report.ongoingEthicsCulture
  );
}

export interface EthicsAuditReport {
  predictive_ethics: { ready: boolean; passed: boolean; report: PredictiveEthicsReport };
  privacy_surveillance: { ready: boolean; passed: boolean; report: PrivacySurveillanceReport };
  toxic_assets_stewardship: { ready: boolean; passed: boolean; report: ToxicAssetsReport };
  passed: boolean;
}

export function runEthicsAudit(deployments: Ch14Deployments): EthicsAuditReport {
  const pCfg: PredictiveEthicsConfig = { ...(deployments.predictive_ethics ?? initialPredictiveEthics), historicalSkewInput: true };
  const sCfg: PrivacySurveillanceConfig = { ...(deployments.privacy_surveillance ?? initialPrivacySurveillance), networkEffectPressure: true };
  const tCfg: ToxicAssetsConfig = { ...(deployments.toxic_assets_stewardship ?? initialToxicAssets), breachOrSubpoenaEvent: true };

  const pRep = simulatePredictiveEthics(pCfg);
  const sRep = simulatePrivacySurveillance(sCfg);
  const tRep = simulateToxicAssets(tCfg);

  const pPass = deployments.predictive_ethics !== null && qualifiesPredictiveEthics(pCfg, pRep);
  const sPass = deployments.privacy_surveillance !== null && qualifiesPrivacySurveillance(sCfg, sRep);
  const tPass = deployments.toxic_assets_stewardship !== null && qualifiesToxicAssets(tCfg, tRep);

  return {
    predictive_ethics: { ready: deployments.predictive_ethics !== null, passed: pPass, report: pRep },
    privacy_surveillance: { ready: deployments.privacy_surveillance !== null, passed: sPass, report: sRep },
    toxic_assets_stewardship: { ready: deployments.toxic_assets_stewardship !== null, passed: tPass, report: tRep },
    passed: pPass && sPass && tPass,
  };
}

export function isValidPredictiveEthicsConfig(v: unknown): v is PredictiveEthicsConfig {
  const c = v as PredictiveEthicsConfig;
  return (
    Boolean(c) &&
    predictiveModes.includes(c.mode) &&
    typeof c.humanAppealAndFeedbackCheck === "boolean" &&
    typeof c.historicalSkewInput === "boolean"
  );
}

export function isValidPrivacySurveillanceConfig(v: unknown): v is PrivacySurveillanceConfig {
  const c = v as PrivacySurveillanceConfig;
  return (
    Boolean(c) &&
    privacyModes.includes(c.mode) &&
    typeof c.revocableWithoutPenalty === "boolean" &&
    typeof c.networkEffectPressure === "boolean"
  );
}

export function isValidToxicAssetsConfig(v: unknown): v is ToxicAssetsConfig {
  const c = v as ToxicAssetsConfig;
  return (
    Boolean(c) &&
    stewardModes.includes(c.mode) &&
    typeof c.ttlPurgeAndDignityReview === "boolean" &&
    typeof c.breachOrSubpoenaEvent === "boolean"
  );
}
