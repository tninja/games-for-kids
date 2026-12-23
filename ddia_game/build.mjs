import { build } from "esbuild";
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const directory = fileURLToPath(new URL(".", import.meta.url));
const output = new URL("../docs/ddia_game/", import.meta.url);
const result = await build({
  absWorkingDir: directory,
  entryPoints: ["ts/app.ts", "ts/worker.ts"],
  outdir: "../docs/ddia_game",
  target: "es2020",
  bundle: true,
  minify: true,
  charset: "ascii",
  write: false,
});
const check = process.argv.includes("--check");
async function publish(path, bytes) {
  if (check) {
    if (!(await readFile(path)).equals(bytes)) throw new Error("Outdated output " + path);
  } else await writeFile(path, bytes);
}
for (const file of result.outputFiles) await publish(file.path, file.contents);
const assets = [
  "index.html",
  "style.css",
  "app.js",
  "worker.js",
  "audio/sea.mp3",
  "audio/harbor.mp3",
  "audio/isles.mp3",
  "audio/storm.mp3",
  "audio/endless.mp3",
  "audio/orient.mp3",
];
const hash = createHash("sha256");
for (const asset of assets) hash.update(await readFile(new URL(asset, output)));
const template = await readFile(new URL("sw.js", import.meta.url), "utf8");
const version = hash.update(template).digest("hex").slice(0, 16);
await publish(
  new URL("sw.js", output),
  Buffer.from(template.replace("BUILD_ID", version).replace("ASSET_LIST", JSON.stringify(assets))),
);
console.log(check ? "Sea of Data assets are in sync" : "Built docs/ddia_game");
