import {
  runTradeFair,
  simulateAnalytics,
  simulateCloud,
  simulateCompliance,
  simulateDistributed,
  type AnalyticsConfig,
  type Ch1Deployments,
  type CloudConfig,
  type ComplianceConfig,
  type DistributedConfig,
} from "./ch1";
import { benchmark, type Config } from "./engine";

type Request =
  | { id: number; kind?: "ch6"; config: Config }
  | { id: number; kind: "analytics"; config: AnalyticsConfig }
  | { id: number; kind: "cloud"; config: CloudConfig }
  | { id: number; kind: "distributed"; config: DistributedConfig }
  | { id: number; kind: "compliance"; config: ComplianceConfig; deployments: Ch1Deployments }
  | { id: number; kind: "synthesis"; deployments: Ch1Deployments };

self.onmessage = ({ data }: MessageEvent<Request>) => {
  if (!data.kind || data.kind === "ch6") {
    self.postMessage({ id: data.id, kind: "ch6", report: benchmark(data.config) });
  } else if (data.kind === "analytics") {
    self.postMessage({ id: data.id, kind: data.kind, report: simulateAnalytics(data.config) });
  } else if (data.kind === "cloud") {
    self.postMessage({ id: data.id, kind: data.kind, report: simulateCloud(data.config) });
  } else if (data.kind === "distributed") {
    self.postMessage({ id: data.id, kind: data.kind, report: simulateDistributed(data.config) });
  } else if (data.kind === "compliance") {
    self.postMessage({
      id: data.id,
      kind: data.kind,
      report: simulateCompliance(data.config, data.deployments),
    });
  } else if (data.kind === "synthesis") {
    self.postMessage({ id: data.id, kind: data.kind, report: runTradeFair(data.deployments) });
  }
};
