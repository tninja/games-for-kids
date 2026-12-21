import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const gameDir = path.resolve(__dirname, "..");
const voiceDir = path.join(gameDir, "assets/audio/voice");
const manifestPath = path.join(gameDir, "assets/asset-manifest.json");

fs.mkdirSync(voiceDir, { recursive: true });
const SR = 32000;
const midiHz = (m) => 440 * Math.pow(2, (m - 69) / 12);
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);

function applyLowpass(buf, freq) {
  const out = new Float32Array(buf.length);
  const alpha = Math.min(0.95, (2 * Math.PI * freq) / SR);
  let y = 0;
  for (let i = 0; i < buf.length; i += 1) {
    y += alpha * (buf[i] - y);
    out[i] = y;
  }
  return out;
}

function renderCue(id, chord, bellMidi, durSec, darkChoir = true) {
  const n = Math.floor(SR * durSec);
  const L = new Float32Array(n);
  const R = new Float32Array(n);

  // Cathedral pipe organ + warm choir swell
  for (let c = 0; c < chord.length; c += 1) {
    const f0 = midiHz(chord[c]);
    const pan = chord.length > 1 ? (c / (chord.length - 1)) * 0.7 - 0.35 : 0;
    const gL = Math.cos(((pan + 1) * Math.PI) / 4);
    const gR = Math.sin(((pan + 1) * Math.PI) / 4);
    for (let i = 0; i < n; i += 1) {
      const t = i / SR;
      const env =
        t < 0.45
          ? t / 0.45
          : t > durSec - 1.1
            ? Math.max(0, (durSec - t) / 1.1)
            : 1.0;
      const vib = 1 + Math.sin(2 * Math.PI * 4.8 * t + c) * 0.0025;
      const v =
        (Math.sin(2 * Math.PI * f0 * vib * t) * 0.48 +
          Math.sin(2 * Math.PI * f0 * 0.5 * t) * 0.28 +
          Math.sin(2 * Math.PI * f0 * 2.0 * vib * t) * (darkChoir ? 0.16 : 0.24) +
          Math.sin(2 * Math.PI * f0 * 3.0 * t) * 0.07) *
        env *
        (0.42 / chord.length);
      L[i] += v * gL;
      R[i] += v * gR;
    }
  }

  // Deep 5-partial gothic cathedral bell opening strike
  if (bellMidi > 0) {
    const bf = midiHz(bellMidi);
    const partials = [
      [0.5, 0.35, 1.1],
      [1.0, 0.72, 1.6],
      [1.183, 0.45, 2.2],
      [2.0, 0.42, 3.0],
      [2.51, 0.18, 4.4]
    ];
    for (let i = 0; i < n; i += 1) {
      const t = i / SR;
      let b = 0;
      for (const [ratio, gain, dec] of partials) {
        b += Math.sin(2 * Math.PI * bf * ratio * t) * gain * Math.exp(-t * dec);
      }
      L[i] += b * 0.28;
      R[i] += b * 0.26;
    }
  }

  const fL = applyLowpass(L, 2800);
  const fR = applyLowpass(R, 2800);
  let peak = 0.001;
  for (let i = 0; i < n; i += 1) {
    peak = Math.max(peak, Math.abs(fL[i]), Math.abs(fR[i]));
  }
  const sc = 0.86 / peak;
  const wav = Buffer.alloc(44 + n * 4);
  wav.write("RIFF", 0);
  wav.writeUInt32LE(36 + n * 4, 4);
  wav.write("WAVE", 8);
  wav.write("fmt ", 12);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(2, 22);
  wav.writeUInt32LE(SR, 24);
  wav.writeUInt32LE(SR * 4, 28);
  wav.writeUInt16LE(4, 32);
  wav.writeUInt16LE(16, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(n * 4, 40);
  let off = 44;
  for (let i = 0; i < n; i += 1) {
    wav.writeInt16LE(Math.round(clamp(fL[i] * sc, -1, 1) * 32767), off);
    wav.writeInt16LE(Math.round(clamp(fR[i] * sc, -1, 1) * 32767), off + 2);
    off += 4;
  }

  const outPath = path.join(voiceDir, `${id}.mp3`);
  const tmpWav = path.join(os.tmpdir(), `vh_nar_${id}_${process.pid}.wav`);
  fs.writeFileSync(tmpWav, wav);
  try {
    execFileSync(
      "ffmpeg",
      ["-y", "-loglevel", "error", "-i", tmpWav, "-codec:a", "libmp3lame", "-b:a", "96k", outPath],
      { stdio: "pipe" }
    );
  } finally {
    fs.rmSync(tmpWav, { force: true });
  }
  return { path: `assets/audio/voice/${id}.mp3`, bytes: fs.statSync(outPath).size, durationSec: durSec };
}

const specs = [
  ["nar_prologue_1887", [38, 45, 50, 53], 38, 3.6, true],
  ["nar_act0_paris", [38, 45, 50, 57, 62], 50, 3.4, true],
  ["nar_vatican", [36, 48, 55, 60, 63], 48, 3.6, true],
  ["nar_act1_transylvania", [33, 45, 52, 57, 60], 45, 3.4, true],
  ["nar_act2_windmill", [35, 47, 54, 59, 62], 47, 3.4, true],
  ["nar_act3_carriage", [38, 45, 53, 57, 62], 50, 3.2, true],
  ["nar_budapest_ball", [40, 47, 55, 59, 64], 52, 3.6, false],
  ["nar_act4_portal", [33, 46, 53, 58, 62], 45, 3.6, true],
  ["nar_act5_spire", [38, 45, 50, 56, 61], 38, 3.8, true],
  ["nar_epilogue", [38, 45, 50, 54, 62], 50, 4.0, false],
  ["nar_epilogue_redemption", [38, 45, 54, 57, 66], 62, 4.2, false]
];

const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
manifest.voice = {};
for (const [id, chord, bell, dur, dark] of specs) {
  manifest.voice[id] = renderCue(id, chord, bell, dur, dark);
}
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
console.log("Generated 11 gothic cathedral cinema narration cues:", Object.keys(manifest.voice).length);
