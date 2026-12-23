import { build } from "esbuild";
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const outDir = new URL("../docs/sdf_game/", import.meta.url);
const checkOnly = process.argv.includes("--check");

async function publish(path, bytes) {
  if (checkOnly) {
    const existing = await readFile(path);
    if (!existing.equals(bytes)) throw Error("Stale build artifact: " + path);
  } else {
    await writeFile(path, bytes);
  }
}

const result = await build({
  absWorkingDir: fileURLToPath(new URL(".", import.meta.url)),
  entryPoints: ["ts/app.ts", "ts/worker.ts"],
  outdir: fileURLToPath(outDir),
  target: "es2020",
  bundle: true,
  minify: true,
  write: false,
  legalComments: "inline",
});

for (const file of result.outputFiles) {
  await publish(file.path, file.contents);
}

const assets = [
  "index.html",
  "style.css",
  "app.js",
  "worker.js",
  "icon.svg",
  "manifest.webmanifest",
  "labels.json",
  "book.json",
  "figures.json",
  "lessons.json",
  "exercises.json",
  "warmup.json",
  "credits.txt",
];

const hash = createHash("sha256");
for (const asset of assets) {
  hash.update(await readFile(new URL(asset, outDir)));
}
const swTemplate = await readFile(new URL("sw.js", import.meta.url), "utf8");
const buildId = hash.update(swTemplate).digest("hex").slice(0, 16);
const swBytes = Buffer.from(
  swTemplate.replace("BUILD_ID", buildId).replace("ASSET_LIST", JSON.stringify(assets)),
);
await publish(new URL("sw.js", outDir), swBytes);
