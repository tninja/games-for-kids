import { run } from "./scheme";
import { chapterPrelude } from "./prelude";

self.onmessage = ({ data }: MessageEvent<{ source: string; chapter?: string; limit?: number }>) => {
  const prefix = data.chapter ? chapterPrelude(data.chapter) + "\n" : "";
  self.postMessage(run(prefix + data.source, data.limit ?? 150000));
};
