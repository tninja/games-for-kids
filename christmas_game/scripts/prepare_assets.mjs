import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const gameRoot = path.resolve(scriptDir, "..");
const srcDir = path.join(gameRoot, "img");
const outDir = path.join(gameRoot, "web", "img");

const ASSETS = [
  { src: "ChristmasTree.jpeg", out: "christmas_tree.jpg", maxEdge: 1024 },
  { src: "SaberToothedCats.jpeg", out: "saber_side.jpg", maxEdge: 1024 },
  { src: "SaberToothedCats2.jpeg", out: "saber_closeup.jpg", maxEdge: 1024 },
  { src: "Rudolph_Rednose_Reindeer.jpg", out: "rudolph_jingle.jpg", maxEdge: 1024 },
  { src: "Hippopotamus.jpg", out: "christmas_hippo.jpg", maxEdge: 1024 },
  { src: "Puppy1.jpeg", out: "puppy_side.jpg", maxEdge: 1024 },
  { src: "Puppy2.jpeg", out: "puppy_belly.jpg", maxEdge: 1024 }
];

fs.mkdirSync(outDir, { recursive: true });

const pyScript = `
import json, os, sys
from PIL import Image, ImageOps

src_dir, out_dir, spec_json = sys.argv[1], sys.argv[2], sys.argv[3]
specs = json.loads(spec_json)
report = []

for item in specs:
    src_path = os.path.join(src_dir, item["src"])
    out_path = os.path.join(out_dir, item["out"])
    max_edge = int(item["maxEdge"])
    with Image.open(src_path) as im:
        im = ImageOps.exif_transpose(im)
        if im.mode != "RGB":
            im = im.convert("RGB")
        im.thumbnail((max_edge, max_edge), Image.Resampling.LANCZOS)
        # Re-create clean pixel buffer with zero EXIF/GPS/metadata
        clean = Image.new("RGB", im.size)
        clean.paste(im)
        clean.save(out_path, format="JPEG", quality=84, optimize=True, progressive=False)
        report.append({
            "src": item["src"],
            "out": item["out"],
            "width": clean.size[0],
            "height": clean.size[1],
            "bytes": os.path.getsize(out_path)
        })

print(json.dumps(report))
`;

const raw = execFileSync("python3", ["-c", pyScript, srcDir, outDir, JSON.stringify(ASSETS)], {
  encoding: "utf8"
});

const report = JSON.parse(raw);

// Verify zero EXIF APP1 (0xFF 0xE1) markers remain in emitted JPEGs
for (const entry of report) {
  const buf = fs.readFileSync(path.join(outDir, entry.out));
  let offset = 2; // Skip SOI (0xFF 0xD8)
  while (offset + 4 <= buf.length && buf[offset] === 0xff) {
    const marker = buf[offset + 1];
    if (marker === 0xda) break; // SOS: image scan data starts
    if (marker === 0xe1 || marker === 0xe2 || marker === 0xed) {
      throw new Error(`Metadata marker 0xFF 0x${marker.toString(16)} still present in ${entry.out}`);
    }
    const segLen = buf.readUInt16BE(offset + 2);
    offset += 2 + segLen;
  }
  console.log(
    `Prepared ${entry.out}: ${entry.width}x${entry.height}, ${(entry.bytes / 1024).toFixed(1)} KB (EXIF/GPS stripped)`
  );
}
