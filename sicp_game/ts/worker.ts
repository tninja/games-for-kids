import { run } from "./scheme";
self.onmessage = ({ data }) => self.postMessage(run(data.source, data.normal));
