import { benchmark, type Config } from "./engine";

self.onmessage = ({ data }: MessageEvent<{ id: number; config: Config }>) => {
  self.postMessage({ id: data.id, report: benchmark(data.config) });
};
