import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const directory = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(directory, "../..");
const destination = path.join(root, "docs/thankful_jesus_3d");
const check = process.argv.includes("--check");

const result = await build({
  entryPoints: [path.join(directory, "app.ts")],
  bundle: true,
  format: "iife",
  globalName: "__ThankfulJesus3D",
  target: "es2020",
  charset: "ascii",
  write: false,
  legalComments: "none"
});

const bundle =
  '(function(root,factory){if(typeof module==="object"&&module.exports){module.exports=factory();}else{root.ThankfulJesus3D=factory();}})(typeof self!=="undefined"?self:this,function(){\n' +
  result.outputFiles[0].text +
  "\nreturn __ThankfulJesus3D;\n});\n";

const outputs = new Map([
  ["app.js", Buffer.from(bundle)],
  ["index.html", fs.readFileSync(path.join(directory, "../web/index.html"))],
  ["style.css", fs.readFileSync(path.join(directory, "../web/style.css"))]
]);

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
    ? "Thankful Jesus 3D bundle, page, and styles are in sync."
    : "Built docs/thankful_jesus_3d (" + bundle.length + " bytes)."
);
