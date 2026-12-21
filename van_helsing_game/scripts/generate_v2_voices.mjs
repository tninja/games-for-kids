import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "../..");
const gameDir = path.resolve(__dirname, "..");
const voiceDir = path.join(gameDir, "assets/audio/voice");
const manifestPath = path.join(gameDir, "assets/asset-manifest.json");

fs.mkdirSync(voiceDir, { recursive: true });

const require = createRequire(import.meta.url);
const { NARRATION_BEATS, formatNarrationSpeech } = require(
  path.join(rootDir, "docs/van_helsing_game/app.js")
);

const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
manifest.voice = {};

const profiles = [
  { locale: "en", voice: "Daniel", rate: "162" },
  { locale: "zh", voice: "Binbin (Enhanced)", rate: "168" }
];

// Cinematic baritone warmth + subtle gothic cathedral early-reflection ambience
const FFMPEG_CHAIN =
  "highpass=f=75,equalizer=f=185:t=o:w=1.2:g=3.2,equalizer=f=3200:t=o:w=1.0:g=1.4,acompressor=threshold=-18dB:ratio=2.8:attack=15:release=180,aecho=0.82:0.78:55|110:0.16|0.09,alimiter=limit=0.92";

let count = 0;
for (const [id, beat] of Object.entries(NARRATION_BEATS)) {
  for (const prof of profiles) {
    const key = `${id}_${prof.locale}`;
    const outPath = path.join(voiceDir, `${key}.mp3`);
    const tmpAiff = path.join(os.tmpdir(), `vh_voice_${key}_${process.pid}.aiff`);
    const text = formatNarrationSpeech(beat, prof.locale);

    try {
      execFileSync("say", ["-v", prof.voice, "-r", prof.rate, "-o", tmpAiff, text], {
        stdio: "pipe"
      });
      execFileSync(
        "ffmpeg",
        [
          "-y",
          "-loglevel",
          "error",
          "-i",
          tmpAiff,
          "-af",
          FFMPEG_CHAIN,
          "-ac",
          "1",
          "-ar",
          "24000",
          "-codec:a",
          "libmp3lame",
          "-b:a",
          "64k",
          outPath
        ],
        { stdio: "pipe" }
      );
      const stat = fs.statSync(outPath);
      manifest.voice[key] = {
        path: `assets/audio/voice/${key}.mp3`,
        bytes: stat.size,
        locale: prof.locale,
        voiceActor: prof.voice
      };
      count += 1;
    } finally {
      fs.rmSync(tmpAiff, { force: true });
    }
  }
}

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
console.log(`Generated ${count} offline dramatic voiceover clips into van_helsing_game/assets/audio/voice/.`);
