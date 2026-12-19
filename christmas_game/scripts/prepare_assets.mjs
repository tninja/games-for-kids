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
  { src: "Puppy2.jpeg", out: "puppy_belly.jpg", maxEdge: 1024 },
  {
    src: "John_house_painting1.jpeg",
    out: "john_house_front.jpg",
    maxEdge: 1024,
    rotateDeg: 90,
    maskMailbox: [0.165, 0.625, 0.237, 0.664, "2026"]
  },
  {
    src: "John_house_painting2.jpeg",
    out: "john_house_inside.jpg",
    maxEdge: 1024,
    rotateDeg: 90
  },
  {
    src: "John_house_painting3.jpeg",
    out: "john_house_hinge.jpg",
    maxEdge: 1024,
    rotateDeg: 90,
    maskMailbox: [0.575, 0.525, 0.618, 0.568, "2026"]
  },
  {
    src: "Luke_penguin.jpeg",
    out: "luke_penguin.jpg",
    maxEdge: 1024,
    enhance: { brightness: 1.09, contrast: 1.14, color: 1.14 }
  }
];

fs.mkdirSync(outDir, { recursive: true });

const pyScript = `
import json, os, sys
from PIL import Image, ImageDraw, ImageEnhance, ImageFont, ImageOps

src_dir, out_dir, spec_json = sys.argv[1], sys.argv[2], sys.argv[3]
specs = json.loads(spec_json)
report = []

for item in specs:
    src_path = os.path.join(src_dir, item["src"])
    out_path = os.path.join(out_dir, item["out"])
    max_edge = int(item["maxEdge"])
    with Image.open(src_path) as im:
        im = ImageOps.exif_transpose(im)
        if item.get("rotateDeg"):
            im = im.rotate(int(item["rotateDeg"]), expand=True)
        if im.mode != "RGB":
            im = im.convert("RGB")
        enh = item.get("enhance")
        if enh:
            if enh.get("brightness"):
                im = ImageEnhance.Brightness(im).enhance(float(enh["brightness"]))
            if enh.get("contrast"):
                im = ImageEnhance.Contrast(im).enhance(float(enh["contrast"]))
            if enh.get("color"):
                im = ImageEnhance.Color(im).enhance(float(enh["color"]))
        im.thumbnail((max_edge, max_edge), Image.Resampling.LANCZOS)
        # Re-create clean pixel buffer with zero EXIF/GPS/metadata
        clean = Image.new("RGB", im.size)
        clean.paste(im)
        # Optionally replace painted mailbox digits for public-hosting privacy
        mask = item.get("maskMailbox")
        if mask:
            x0f, y0f, x1f, y1f, label = mask
            w, h = clean.size
            x0, y0, x1, y1 = int(w * x0f), int(h * y0f), int(w * x1f), int(h * y1f)
            draw = ImageDraw.Draw(clean)
            draw.rounded_rectangle([x0, y0, x1, y1], radius=6, fill=(182, 187, 194), outline=(92, 98, 106), width=2)
            box_w = max(8, x1 - x0)
            box_h = max(8, y1 - y0)
            font_size = max(10, int(min(box_h * 0.65, box_w * 0.36)))
            font = None
            for fp in [
                "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
                "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"
            ]:
                if os.path.exists(fp):
                    font = ImageFont.truetype(fp, font_size)
                    break
            if font is None:
                font = ImageFont.load_default()
            bbox = draw.textbbox((0, 0), label, font=font)
            tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
            tx = x0 + (box_w - tw) / 2 - bbox[0]
            ty = y0 + (box_h - th) / 2 - bbox[1]
            draw.text((tx, ty), label, fill=(28, 36, 48), font=font)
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
