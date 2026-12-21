import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const directory = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(directory, "../..");
const gameDir = path.resolve(directory, "..");
const webDir = path.join(gameDir, "web");
const assetsSrcDir = path.join(gameDir, "assets");
const destination = path.join(root, "docs/van_helsing_game");
const check = process.argv.includes("--check");

const result = await build({
  entryPoints: [path.join(directory, "app.ts")],
  bundle: true,
  format: "iife",
  globalName: "__VanHelsing3DGame",
  target: "es2020",
  charset: "ascii",
  write: false,
  legalComments: "none"
});

const bundle =
  '(function(root,factory){if(typeof module==="object"&&module.exports){module.exports=factory();}else{root.VanHelsing3DGame=factory();}})(typeof self!=="undefined"?self:this,function(){\n' +
  result.outputFiles[0].text +
  "\nreturn __VanHelsing3DGame;\n});\n";

for (let i = 0; i < bundle.length; i += 1) {
  if (bundle.charCodeAt(i) > 127) {
    throw new Error("Non-ASCII character emitted in bundle at offset " + i);
  }
}

const outputs = new Map([
  ["app.js", Buffer.from(bundle, "utf8")],
  ["index.html", fs.readFileSync(path.join(webDir, "index.html"))],
  ["style.css", fs.readFileSync(path.join(webDir, "style.css"))]
]);

function collectAssets(baseDir, relPrefix = "") {
  if (!fs.existsSync(baseDir)) {
    return;
  }
  const entries = fs.readdirSync(baseDir, { withFileTypes: true }).sort((a, b) =>
    a.name.localeCompare(b.name)
  );
  for (const entry of entries) {
    const absPath = path.join(baseDir, entry.name);
    const relPath = relPrefix ? path.posix.join(relPrefix, entry.name) : entry.name;
    if (entry.isDirectory()) {
      collectAssets(absPath, relPath);
    } else if (entry.isFile()) {
      outputs.set(path.posix.join("assets", relPath), fs.readFileSync(absPath));
    }
  }
}

collectAssets(assetsSrcDir);

for (const [name, content] of outputs) {
  const target = path.join(destination, name);
  if (check) {
    if (!fs.existsSync(target) || !fs.readFileSync(target).equals(content)) {
      throw new Error("Generated file is out of sync: " + path.relative(root, target));
    }
  } else {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
  }
}

console.log(
  check
    ? "Van Helsing 3D bundle, page, styles, and audio assets are in sync."
    : "Built docs/van_helsing_game (" + bundle.length + " bytes + " + (outputs.size - 3) + " static assets)."
);
