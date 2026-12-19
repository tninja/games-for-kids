import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const directory = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(directory, "../..");
const webDir = path.join(directory, "../web");
const webImgDir = path.join(webDir, "img");
const webModelsDir = path.join(webDir, "models");
const destination = path.join(root, "docs/christmas_game");
const check = process.argv.includes("--check");

const result = await build({
  entryPoints: [path.join(directory, "app.ts")],
  bundle: true,
  format: "iife",
  globalName: "__ChristmasFpsGame",
  target: "es2020",
  charset: "ascii",
  write: false,
  legalComments: "none"
});

const bundle =
  '(function(root,factory){if(typeof module==="object"&&module.exports){module.exports=factory();}else{root.ChristmasFpsGame=factory();}})(typeof self!=="undefined"?self:this,function(){\n' +
  result.outputFiles[0].text +
  "\nreturn __ChristmasFpsGame;\n});\n";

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

// Package PCM separately so opening index.html directly also works offline.
const sounds = path.join(webDir, "audio");
const bank = JSON.parse(fs.readFileSync(path.join(sounds,"bank.json"),"utf8")).instruments;
for (const file of ["bank.json","NOTICE.txt","COPYING.txt"]) {
  outputs.set("audio/"+file, fs.readFileSync(path.join(sounds,file)));
}
for (const name of ["celesta","glock","pizz","strings","horn","choir","sleigh"]) {
  const wav = fs.readFileSync(path.join(sounds,name+".wav"));
  outputs.set("audio/"+name+".wav",wav);
  bank[name].data = wav.toString("base64");
}
outputs.set("audio/bank.js", Buffer.from("// TimGM6mb extracts - GPL-2.0-only. See NOTICE.txt and COPYING.txt.\n" +
  "window.villageInstruments = " + JSON.stringify(bank) + ";\n"));
const bytes = [...outputs].reduce((sum,[key,value])=>sum+(key.startsWith("audio/") ? value.length : 0),0);
if (bytes > 1.5*1024*1024) throw new Error("Instrument bank exceeds 1.5 MiB");

const expectedImages = [
  "christmas_tree.jpg",
  "saber_side.jpg",
  "saber_closeup.jpg",
  "rudolph_jingle.jpg",
  "christmas_hippo.jpg",
  "puppy_side.jpg",
  "puppy_belly.jpg",
  "john_house_front.jpg",
  "john_house_inside.jpg",
  "john_house_hinge.jpg",
  "luke_penguin.jpg"
];

for (const imgName of expectedImages) {
  const srcPath = path.join(webImgDir, imgName);
  if (!fs.existsSync(srcPath)) {
    throw new Error("Missing sanitized image: " + path.relative(root, srcPath) + ". Run prepare_assets.mjs first.");
  }
  outputs.set(path.join("img", imgName), fs.readFileSync(srcPath));
}

if (fs.existsSync(webModelsDir)) {
  for (const modelEntry of fs.readdirSync(webModelsDir)) {
    const srcPath = path.join(webModelsDir, modelEntry);
    if (fs.statSync(srcPath).isFile()) {
      outputs.set(path.join("models", modelEntry), fs.readFileSync(srcPath));
    }
  }
}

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
    ? "Christmas FPS 3D bundle, page, styles, local instruments, and sanitized images are in sync."
    : "Built docs/christmas_game (" + bundle.length + " bytes + " + expectedImages.length + " images)."
);
