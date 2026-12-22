import { build } from "esbuild";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const directory = fileURLToPath(new URL(".", import.meta.url));
const webDir = new URL("./web/", import.meta.url);
const output = new URL("../docs/agent_command/", import.meta.url);
const check = process.argv.includes("--check");

await mkdir(output, { recursive: true });

const bundleResult = await build({
  absWorkingDir: directory,
  entryPoints: ["ts/app.ts"],
  outdir: "../docs/agent_command",
  target: "es2020",
  bundle: true,
  minify: true,
  charset: "ascii",
  legalComments: "none",
  write: false,
});

async function publish(targetUrl, bytes) {
  if (check) {
    const existing = await readFile(targetUrl);
    if (!existing.equals(bytes)) {
      throw new Error(`Outdated output: ${targetUrl.pathname}`);
    }
  } else {
    await writeFile(targetUrl, bytes);
  }
}

const staticFiles = ["index.html", "style.css"];
for (const name of staticFiles) {
  const bytes = await readFile(new URL(name, webDir));
  await publish(new URL(name, output), bytes);
}

for (const file of bundleResult.outputFiles) {
  const bytes = Buffer.from(file.contents);
  for (let i = 0; i < bytes.length; i += 1) {
    if (bytes[i] > 127) {
      throw new Error(`Non-ASCII byte emitted in ${file.path} at offset ${i}`);
    }
  }
  await publish(new URL(file.path.split("/").pop(), output), bytes);
}

const cachedAssets = ["index.html", "style.css", "catalog.json", "app.js"];
const hash = createHash("sha256");
for (const asset of cachedAssets) {
  const bytes = await readFile(new URL(asset, output));
  hash.update(bytes);
}

const swTemplate = await readFile(new URL("sw.js", import.meta.url), "utf8");
const buildId = hash.update(swTemplate).digest("hex").slice(0, 16);
const swOutput = swTemplate
  .replace("BUILD_ID", buildId)
  .replace('"__ASSET_LIST__"', JSON.stringify(JSON.stringify(cachedAssets)));

await publish(new URL("sw.js", output), Buffer.from(swOutput, "utf8"));

process.stdout.write(
  check
    ? "AgentOps Command assets are in sync.\n"
    : `Built docs/agent_command (build ${buildId}).\n`,
);
