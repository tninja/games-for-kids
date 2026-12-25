import { build } from "esbuild";
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
const out = new URL("../docs/sicp_game/", import.meta.url);
const check = process.argv.includes("--check");
async function publish(path, bytes) {
  if (check) {
    if (!(await readFile(path)).equals(bytes)) throw Error("Stale output: " + path);
  } else await writeFile(path, bytes);
}
const result = await build({
  absWorkingDir: fileURLToPath(new URL(".", import.meta.url)),
  entryPoints: ["ts/app.ts", "ts/worker.ts"],
  outdir: fileURLToPath(out),
  target: "es2020",
  bundle: true,
  minify: true,
  write: false,
  legalComments: "inline",
});
for (const file of result.outputFiles) await publish(file.path, file.contents);
const assets = [
  "index.html",
  "style.css",
  "app.js",
  "worker.js",
  "academy.svg",
  "professor.svg",
  "icon.svg",
  "icon-192.png",
  "icon-512.png",
  "manifest.webmanifest",
  "book.json",
  "lessons.json",
  "tutorial.json",
  "kids.json",
  "exercises.json",
  "labels.json",
  "kit.json",
  "solutions.json",
  "zh.json",
  "credits.txt",
  "GPL-3.txt",
];
const hash = createHash("sha256");
for (const asset of assets) hash.update(await readFile(new URL(asset, out)));
const sw = await readFile(new URL("sw.js", import.meta.url), "utf8");
const id = hash.update(sw).digest("hex").slice(0, 16);
await publish(
  new URL("sw.js", out),
  Buffer.from(sw.replace("BUILD_ID", id).replace("ASSET_LIST", JSON.stringify(assets))),
);
