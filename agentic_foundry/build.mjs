import { build } from "esbuild";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const directory = fileURLToPath(new URL(".", import.meta.url));
const output = new URL("../docs/agentic_foundry/", import.meta.url);
await mkdir(output, { recursive: true });

const result = await build({
  absWorkingDir: directory,
  entryPoints: ["ts/app.ts"],
  outdir: "../docs/agentic_foundry",
  target: "es2020",
  bundle: true,
  minify: true,
  charset: "ascii",
  write: false,
});

const check = process.argv.includes("--check");
async function publish(path, bytes) {
  if (check) {
    const existing = await readFile(path);
    if (!existing.equals(bytes)) {
      throw new Error(`Outdated output ${String(path)}`);
    }
  } else {
    await writeFile(path, bytes);
  }
}

for (const file of result.outputFiles) {
  await publish(file.path, file.contents);
}

const assets = ["index.html", "style.css", "catalog.json", "app.js"];
const hash = createHash("sha256");
for (const asset of assets) {
  const bytes = await readFile(new URL(asset, output));
  hash.update(bytes);
}
const template = await readFile(new URL("sw.js", import.meta.url), "utf8");
const version = hash.update(template).digest("hex").slice(0, 16);
await publish(
  new URL("sw.js", output),
  Buffer.from(template.replace("BUILD_ID", version).replace("ASSET_LIST", JSON.stringify(assets))),
);
process.stdout.write(check ? "Agentic Foundry assets are in sync\n" : "Built docs/agentic_foundry\n");
