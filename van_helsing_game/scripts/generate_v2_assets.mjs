import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const gameDir = path.resolve(__dirname, "..");
const assetsDir = path.join(gameDir, "assets");
const sfxDir = path.join(assetsDir, "audio/sfx");
const musicDir = path.join(assetsDir, "audio/music");

fs.mkdirSync(sfxDir, { recursive: true });
fs.mkdirSync(musicDir, { recursive: true });

const SR = 44100;

function makeRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function midiHz(m) {
  return 440 * Math.pow(2, (m - 69) / 12);
}

// Biquad filter helper (lowpass, bandpass, peaking)
function applyBiquad(buf, type, freq, q = 1.0, dbGain = 0) {
  const out = new Float32Array(buf.length);
  const w0 = (2 * Math.PI * clamp(freq, 20, SR * 0.45)) / SR;
  const cosw = Math.cos(w0);
  const sinw = Math.sin(w0);
  const alpha = sinw / (2 * Math.max(0.15, q));
  const A = Math.pow(10, dbGain / 40);
  let b0 = 1, b1 = 0, b2 = 0, a0 = 1, a1 = 0, a2 = 0;

  if (type === "lowpass") {
    b0 = (1 - cosw) * 0.5;
    b1 = 1 - cosw;
    b2 = (1 - cosw) * 0.5;
    a0 = 1 + alpha;
    a1 = -2 * cosw;
    a2 = 1 - alpha;
  } else if (type === "highpass") {
    b0 = (1 + cosw) * 0.5;
    b1 = -(1 + cosw);
    b2 = (1 + cosw) * 0.5;
    a0 = 1 + alpha;
    a1 = -2 * cosw;
    a2 = 1 - alpha;
  } else if (type === "bandpass") {
    b0 = alpha;
    b1 = 0;
    b2 = -alpha;
    a0 = 1 + alpha;
    a1 = -2 * cosw;
    a2 = 1 - alpha;
  } else {
    // peaking
    b0 = 1 + alpha * A;
    b1 = -2 * cosw;
    b2 = 1 - alpha * A;
    a0 = 1 + alpha / A;
    a1 = -2 * cosw;
    a2 = 1 - alpha / A;
  }

  const nb0 = b0 / a0, nb1 = b1 / a0, nb2 = b2 / a0;
  const na1 = a1 / a0, na2 = a2 / a0;
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < buf.length; i += 1) {
    const x0 = buf[i];
    const y0 = nb0 * x0 + nb1 * x1 + nb2 * x2 - na1 * y1 - na2 * y2;
    x2 = x1; x1 = x0;
    y2 = y1; y1 = y0;
    out[i] = y0;
  }
  return out;
}

// Stereo Schroeder/comb gothic hall reverb
function applyStereoHallReverb(left, right, wetMix = 0.28, roomScale = 1.0) {
  const n = left.length;
  const outL = new Float32Array(n);
  const outR = new Float32Array(n);
  const combDelaysL = [1557, 1617, 1491, 1422].map((d) => Math.max(64, Math.round(d * roomScale)));
  const combDelaysR = [1580, 1640, 1514, 1445].map((d) => Math.max(64, Math.round(d * roomScale)));
  const fb = 0.78;

  const runCombs = (input, delays) => {
    const sum = new Float32Array(n);
    for (const del of delays) {
      const cb = new Float32Array(del);
      let idx = 0;
      let lp = 0;
      for (let i = 0; i < n; i += 1) {
        const rd = cb[idx];
        lp = lp * 0.32 + rd * 0.68;
        cb[idx] = input[i] + lp * fb;
        idx = (idx + 1) % del;
        sum[i] += rd * 0.25;
      }
    }
    // 2 allpass diffusers
    for (const apDel of [225, 556]) {
      const ab = new Float32Array(apDel);
      let aIdx = 0;
      for (let i = 0; i < n; i += 1) {
        const bufOut = ab[aIdx];
        const x = sum[i];
        ab[aIdx] = x + bufOut * 0.5;
        sum[i] = -x + bufOut;
        aIdx = (aIdx + 1) % apDel;
      }
    }
    return sum;
  };

  const wetL = runCombs(left, combDelaysL);
  const wetR = runCombs(right, combDelaysR);
  const dry = 1 - wetMix * 0.45;
  for (let i = 0; i < n; i += 1) {
    outL[i] = left[i] * dry + wetL[i] * wetMix;
    outR[i] = right[i] * dry + wetR[i] * wetMix;
  }
  return [outL, outR];
}

function normalizeAndEncodeMp3(left, right, destPath, targetPeak = 0.9, seamlessLoop = false) {
  const n = left.length;
  if (seamlessLoop && n > 4410) {
    // Smooth short micro-fade at boundaries for click-free loop
    const fade = 600;
    for (let i = 0; i < fade; i += 1) {
      const w = i / fade;
      left[i] *= w;
      right[i] *= w;
      left[n - 1 - i] *= w;
      right[n - 1 - i] *= w;
    }
  }

  let peak = 0.001;
  for (let i = 0; i < n; i += 1) {
    const a = Math.max(Math.abs(left[i]), Math.abs(right[i]));
    if (a > peak) peak = a;
  }
  const scale = targetPeak / peak;

  const wavBytes = 44 + n * 4;
  const wav = Buffer.alloc(wavBytes);
  wav.write("RIFF", 0);
  wav.writeUInt32LE(wavBytes - 8, 4);
  wav.write("WAVE", 8);
  wav.write("fmt ", 12);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20); // PCM
  wav.writeUInt16LE(2, 22); // Stereo
  wav.writeUInt32LE(SR, 24);
  wav.writeUInt32LE(SR * 4, 28);
  wav.writeUInt16LE(4, 32);
  wav.writeUInt16LE(16, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(n * 4, 40);

  let off = 44;
  for (let i = 0; i < n; i += 1) {
    const sl = Math.round(clamp(Math.tanh(left[i] * scale * 1.08) / Math.tanh(1.08), -1, 1) * 32767);
    const sr = Math.round(clamp(Math.tanh(right[i] * scale * 1.08) / Math.tanh(1.08), -1, 1) * 32767);
    wav.writeInt16LE(sl, off);
    wav.writeInt16LE(sr, off + 2);
    off += 4;
  }

  const tmpWav = path.join(os.tmpdir(), `vh_${path.basename(destPath, ".mp3")}_${process.pid}.wav`);
  fs.writeFileSync(tmpWav, wav);
  try {
    execFileSync(
      "ffmpeg",
      ["-y", "-loglevel", "error", "-i", tmpWav, "-codec:a", "libmp3lame", "-qscale:a", "4", destPath],
      { stdio: "pipe" }
    );
  } finally {
    fs.rmSync(tmpWav, { force: true });
  }
  const stat = fs.statSync(destPath);
  return { bytes: stat.size, durationSec: Number((n / SR).toFixed(2)) };
}

// Karplus-Strong plucked string (acoustic guitar / harp / bowstring)
function synthPluckedString(freq, duration, brightness = 0.5, rand = makeRng(7)) {
  const n = Math.floor(SR * duration);
  const out = new Float32Array(n);
  const period = Math.max(8, Math.round(SR / freq));
  const ring = new Float32Array(period);
  for (let i = 0; i < period; i += 1) {
    ring[i] = (rand() * 2 - 1) * Math.sin((Math.PI * i) / period);
  }
  let idx = 0;
  let prev = 0;
  const decay = Math.pow(0.002, 1 / Math.max(1, duration * freq));
  for (let i = 0; i < n; i += 1) {
    const cur = ring[idx];
    const next = ring[(idx + 1) % period];
    const avg = cur * brightness + next * (1 - brightness);
    prev = avg * decay;
    ring[idx] = prev;
    idx = (idx + 1) % period;
    out[i] = cur;
  }
  return out;
}

// Bowed string ensemble note (8 detuned sawtooth/triangle voices + vibrato + wooden cello/violin body EQ)
function addBowedEnsembleNote(mixL, mixR, startSec, durSec, midi, amp, pan = 0, spiccato = false) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  const baseF = midiHz(midi);
  const detunes = [-0.09, -0.045, -0.018, 0.015, 0.048, 0.092];
  const attack = spiccato ? 0.018 : Math.min(0.16, durSec * 0.28);
  const release = spiccato ? Math.min(0.11, durSec * 0.45) : Math.min(0.26, durSec * 0.35);

  const mono = new Float32Array(len);
  const phases = detunes.map((_, k) => k * 1.13);

  for (let i = 0; i < len; i += 1) {
    const t = i / SR;
    let env = 1.0;
    if (t < attack) env = t / attack;
    else if (t > durSec - release) env = Math.max(0, (durSec - t) / release);
    if (spiccato) env *= Math.exp(-t * 5.2);

    const vib = 1 + Math.sin(2 * Math.PI * 5.4 * t) * 0.0038 * Math.min(1, t * 3.0);
    let sample = 0;
    for (let v = 0; v < detunes.length; v += 1) {
      const f = baseF * Math.pow(2, detunes[v] / 12) * vib;
      phases[v] = (phases[v] + f / SR) % 1.0;
      const p = phases[v];
      // Warm band-softened sawtooth + fundamental sine
      const saw = 2 * p - 1 - 0.18 * Math.sin(2 * Math.PI * p * 2);
      sample += saw * 0.14 + Math.sin(2 * Math.PI * p) * 0.08;
    }
    mono[i] = sample * env * amp;
  }

  // Wooden string body resonance + high bow harshness roll-off
  let shaped = applyBiquad(mono, "lowpass", spiccato ? 2900 : 2300, 0.85);
  shaped = applyBiquad(shaped, "peaking", baseF < 220 ? 240 : 480, 1.3, 4.5);

  const lGain = Math.cos(((pan + 1) * Math.PI) / 4);
  const rGain = Math.sin(((pan + 1) * Math.PI) / 4);
  for (let i = 0; i < len && start + i < mixL.length; i += 1) {
    mixL[start + i] += shaped[i] * lGain;
    mixR[start + i] += shaped[i] * rGain;
  }
}

// Gothic Pipe Organ + Cathedral Choir pad
function addGothicOrganChoir(mixL, mixR, startSec, durSec, midiNotes, amp, withChoir = true) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  const mono = new Float32Array(len);
  const stops = [
    [0.5, 0.32],  // 16' Bourdon
    [1.0, 0.45],  // 8' Principal
    [2.0, 0.24],  // 4' Octave
    [2.996, 0.11], // 2 2/3' Nazard
    [4.0, 0.09]   // 2' Super Octave
  ];

  for (const midi of midiNotes) {
    const f0 = midiHz(midi);
    for (let i = 0; i < len; i += 1) {
      const t = i / SR;
      const env =
        t < 0.18
          ? t / 0.18
          : t > durSec - 0.28
            ? Math.max(0, (durSec - t) / 0.28)
            : 1.0;
      const windFlutter = 1 + Math.sin(2 * Math.PI * 4.2 * t + midi) * 0.0016;
      let val = 0;
      for (const [mult, g] of stops) {
        val += Math.sin(2 * Math.PI * f0 * mult * windFlutter * t) * g;
      }
      mono[i] += val * env * (amp / midiNotes.length);
    }
  }

  let out = applyBiquad(mono, "lowpass", 2600, 0.75);
  if (withChoir) {
    // Formant "Ahhh / Ooh" cathedral choir resonance (F1 ~ 720Hz, F2 ~ 1150Hz)
    const f1 = applyBiquad(mono, "bandpass", 720, 3.2);
    const f2 = applyBiquad(mono, "bandpass", 1150, 3.8);
    for (let i = 0; i < len; i += 1) {
      out[i] = out[i] * 0.72 + (f1[i] + f2[i] * 0.7) * 0.85;
    }
  }

  for (let i = 0; i < len && start + i < mixL.length; i += 1) {
    mixL[start + i] += out[i] * 0.94;
    mixR[start + i] += out[Math.max(0, i - 19)] * 0.94; // subtle stereo width
  }
}

// Orchestral Timpani / War Drum & Cymbal
function addOrchestralDrum(mixL, mixR, startSec, pitchHz, amp, rand) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.52 * SR);
  for (let i = 0; i < len && start + i < mixL.length; i += 1) {
    const t = i / SR;
    const f = pitchHz * (1 + 0.55 * Math.exp(-t * 28));
    const head = Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 6.8);
    const overtone = Math.sin(2 * Math.PI * f * 1.51 * t) * 0.32 * Math.exp(-t * 11);
    const mallet = (rand() * 2 - 1) * Math.exp(-t * 48) * 0.35;
    const v = (head + overtone + mallet) * amp;
    mixL[start + i] += v;
    mixR[start + i] += v;
  }
}

// Cathedral Bronze Bourdon Bell (authentic 7-partial strike)
function addCathedralBell(mixL, mixR, startSec, durSec, midi, amp) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  const f0 = midiHz(midi);
  const partials = [
    [0.5, 0.45, 1.4],   // Hum
    [1.0, 0.95, 2.1],   // Prime
    [1.183, 0.68, 2.8], // Minor-third tierce!
    [1.506, 0.42, 3.6], // Quint
    [2.0, 0.72, 4.4],   // Nominal
    [2.514, 0.28, 6.2], // Superquint
    [3.011, 0.2, 8.5]   // Octave nominal
  ];
  for (let i = 0; i < len && start + i < mixL.length; i += 1) {
    const t = i / SR;
    let s = 0;
    for (const [ratio, g, decay] of partials) {
      const beat = 1 + 0.08 * Math.sin(2 * Math.PI * 2.3 * t);
      s += Math.sin(2 * Math.PI * f0 * ratio * t) * g * Math.exp(-t * decay) * beat;
    }
    const clapper = Math.sin(2 * Math.PI * f0 * 4.7 * t) * Math.exp(-t * 38) * 0.35;
    const v = (s + clapper) * amp;
    mixL[start + i] += v * 0.92;
    mixR[start + i] += v * 0.88;
  }
}

// ============================================================================
// 1. GENERATE 12 LAYERED FOLEY & WEAPON SFX (.mp3)
// ============================================================================
const manifest = {
  generatedAt: "2026-12-20",
  license: "CC0-1.0 / Original Procedural Physical-Modeling DSP Synthesis (Zero external or GPL samples)",
  sfx: {},
  music: {}
};

function generateAllSfx() {
  const rand = makeRng(188804);

  // 1) revolver_shot.mp3: Gunpowder blast + mid crack + hammer click + brass casing clink + roof slapback
  {
    const dur = 0.72;
    const n = Math.floor(SR * dur);
    const L = new Float32Array(n);
    const R = new Float32Array(n);
    const noise = new Float32Array(n);
    for (let i = 0; i < n; i += 1) noise[i] = rand() * 2 - 1;
    const blastBody = applyBiquad(noise, "bandpass", 680, 0.75);
    const crack = applyBiquad(noise, "bandpass", 2450, 1.4);

    for (let i = 0; i < n; i += 1) {
      const t = i / SR;
      const subPunch = Math.sin(2 * Math.PI * (135 * Math.exp(-t * 26) + 38) * t) * Math.exp(-t * 19) * 1.1;
      const powder = blastBody[i] * Math.exp(-t * 14) * 1.25 + crack[i] * Math.exp(-t * 36) * 0.95;
      // Silver bullet supersonic whiz
      const whiz = t > 0.015 ? Math.sin(2 * Math.PI * (1950 - t * 1800) * t) * Math.exp(-(t - 0.015) * 18) * 0.16 : 0;
      // Brass shell casing clink at 0.26s & 0.36s
      let clink = 0;
      for (const ct of [0.26, 0.35]) {
        if (t >= ct) {
          const dt = t - ct;
          clink +=
            (Math.sin(2 * Math.PI * 4380 * dt) + 0.6 * Math.sin(2 * Math.PI * 6890 * dt)) *
            Math.exp(-dt * 48) *
            0.14;
        }
      }
      L[i] = subPunch + powder + whiz + clink * 0.7;
      R[i] = subPunch + powder * 0.96 + whiz * 0.8 + clink * 1.1;
    }
    const [rL, rR] = applyStereoHallReverb(L, R, 0.26, 0.85);
    manifest.sfx.revolver_shot = normalizeAndEncodeMp3(rL, rR, path.join(sfxDir, "revolver_shot.mp3"), 0.94);
  }

  // 2) crossbow_bolt.mp3: Pneumatic CO2 hiss + Karplus-Strong taut steel bowstring + brass drum ratchet
  {
    const dur = 0.42;
    const n = Math.floor(SR * dur);
    const L = new Float32Array(n);
    const R = new Float32Array(n);
    const stringSnap = synthPluckedString(195, dur, 0.68, rand);
    const hissRaw = new Float32Array(n);
    for (let i = 0; i < n; i += 1) hissRaw[i] = rand() * 2 - 1;
    const gasHiss = applyBiquad(hissRaw, "bandpass", 3900, 1.6);

    for (let i = 0; i < n; i += 1) {
      const t = i / SR;
      const piston = Math.sin(2 * Math.PI * (320 * Math.exp(-t * 35) + 75) * t) * Math.exp(-t * 28) * 0.75;
      const gas = gasHiss[i] * Math.exp(-t * 16) * 0.65;
      // Brass drum ratchet click at t=0.075s
      const rdt = Math.max(0, t - 0.075);
      const ratchet = t >= 0.075 ? Math.sin(2 * Math.PI * 2650 * rdt) * Math.exp(-rdt * 65) * 0.35 : 0;
      const v = piston + stringSnap[i] * 0.85 + gas + ratchet;
      L[i] = v;
      R[i] = v * 0.95;
    }
    const [rL, rR] = applyStereoHallReverb(L, R, 0.16, 0.65);
    manifest.sfx.crossbow_bolt = normalizeAndEncodeMp3(rL, rR, path.join(sfxDir, "crossbow_bolt.mp3"), 0.92);
  }

  // 3) tojo_whir.mp3: Spinning serrated steel disc modal ring + Doppler air slice
  {
    const dur = 0.58;
    const n = Math.floor(SR * dur);
    const L = new Float32Array(n);
    const R = new Float32Array(n);
    const noise = new Float32Array(n);
    for (let i = 0; i < n; i += 1) noise[i] = rand() * 2 - 1;
    const whoosh = applyBiquad(noise, "bandpass", 1650, 2.2);
    for (let i = 0; i < n; i += 1) {
      const t = i / SR;
      const spinMod = 0.55 + 0.45 * Math.sin(2 * Math.PI * 19 * t);
      const env = Math.sin((Math.PI * i) / n);
      const steel =
        (Math.sin(2 * Math.PI * 1180 * t) * 0.4 +
          Math.sin(2 * Math.PI * 2740 * t) * 0.3 +
          Math.sin(2 * Math.PI * 4190 * t) * 0.2) *
        Math.exp(-t * 3.8);
      const pan = Math.sin(2 * Math.PI * 3.2 * t) * 0.55;
      const mono = (steel + whoosh[i] * 0.95 * spinMod) * env;
      L[i] = mono * (0.7 - pan * 0.35);
      R[i] = mono * (0.7 + pan * 0.35);
    }
    manifest.sfx.tojo_whir = normalizeAndEncodeMp3(L, R, path.join(sfxDir, "tojo_whir.mp3"), 0.88);
  }

  // 4) sunlight_blast.mp3: Glass phial shatter + radiant solar choir chord + deep concussion wave
  {
    const dur = 1.05;
    const n = Math.floor(SR * dur);
    const L = new Float32Array(n);
    const R = new Float32Array(n);
    addGothicOrganChoir(L, R, 0.03, 0.95, [62, 69, 74, 78, 86], 0.65, true);
    const noise = new Float32Array(n);
    for (let i = 0; i < n; i += 1) noise[i] = rand() * 2 - 1;
    const flashBurst = applyBiquad(noise, "highpass", 2800, 1.1);
    for (let i = 0; i < n; i += 1) {
      const t = i / SR;
      const boom = Math.sin(2 * Math.PI * (150 * Math.exp(-t * 14) + 42) * t) * Math.exp(-t * 6.5) * 0.85;
      const shards =
        (Math.sin(2 * Math.PI * 5240 * t) + Math.sin(2 * Math.PI * 7610 * t)) * Math.exp(-t * 24) * 0.28;
      const sizzle = flashBurst[i] * Math.exp(-t * 7.2) * 0.65;
      L[i] += boom + shards + sizzle;
      R[i] += boom + shards * 0.9 + sizzle * 1.05;
    }
    const [rL, rR] = applyStereoHallReverb(L, R, 0.36, 1.1);
    manifest.sfx.sunlight_blast = normalizeAndEncodeMp3(rL, rR, path.join(sfxDir, "sunlight_blast.mp3"), 0.92);
  }

  // 5) silver_stake.mp3: Heavy pneumatic breech cannon + iron rail ring + supersonic stake punch
  {
    const dur = 0.82;
    const n = Math.floor(SR * dur);
    const L = new Float32Array(n);
    const R = new Float32Array(n);
    const noise = new Float32Array(n);
    for (let i = 0; i < n; i += 1) noise[i] = rand() * 2 - 1;
    const cannon = applyBiquad(noise, "lowpass", 950, 1.1);
    for (let i = 0; i < n; i += 1) {
      const t = i / SR;
      const sub = Math.sin(2 * Math.PI * (185 * Math.exp(-t * 22) + 34) * t) * Math.exp(-t * 9.5) * 1.3;
      const anvilRing =
        (Math.sin(2 * Math.PI * 890 * t) * 0.45 + Math.sin(2 * Math.PI * 1640 * t) * 0.3) *
        Math.exp(-t * 11);
      const body = cannon[i] * Math.exp(-t * 10.5) * 1.1;
      L[i] = sub + anvilRing + body;
      R[i] = sub + anvilRing * 0.92 + body * 1.04;
    }
    const [rL, rR] = applyStereoHallReverb(L, R, 0.3, 0.95);
    manifest.sfx.silver_stake = normalizeAndEncodeMp3(rL, rR, path.join(sfxDir, "silver_stake.mp3"), 0.95);
  }

  // 6) bell_cathedral.mp3: Deep Notre-Dame Bronze Bourdon Bell
  {
    const dur = 2.4;
    const n = Math.floor(SR * dur);
    const L = new Float32Array(n);
    const R = new Float32Array(n);
    addCathedralBell(L, R, 0.0, dur, 50, 0.95);
    const [rL, rR] = applyStereoHallReverb(L, R, 0.42, 1.25);
    manifest.sfx.bell_cathedral = normalizeAndEncodeMp3(rL, rR, path.join(sfxDir, "bell_cathedral.mp3"), 0.9);
  }

  // 7) thunder_storm.mp3: Jagged close lightning crack + deep rolling Carpathian thunder
  {
    const dur = 1.95;
    const n = Math.floor(SR * dur);
    const raw = new Float32Array(n);
    for (let i = 0; i < n; i += 1) raw[i] = rand() * 2 - 1;
    const crack = applyBiquad(raw, "bandpass", 1850, 0.9);
    const rumble = applyBiquad(raw, "lowpass", 175, 0.8);
    const L = new Float32Array(n);
    const R = new Float32Array(n);
    for (let i = 0; i < n; i += 1) {
      const t = i / SR;
      const swell = (Math.exp(-t * 18) * 0.9 + Math.sin(Math.min(Math.PI, t * 2.1)) * Math.exp(-t * 1.4) * 1.15);
      const mod = 0.65 + 0.35 * Math.sin(2 * Math.PI * 5.5 * t);
      L[i] = crack[i] * Math.exp(-t * 15) * 0.85 + rumble[i] * swell * mod * 1.45;
      R[i] = crack[Math.max(0, i - 35)] * Math.exp(-t * 15) * 0.85 + rumble[Math.max(0, i - 90)] * swell * 1.45;
    }
    const [rL, rR] = applyStereoHallReverb(L, R, 0.38, 1.3);
    manifest.sfx.thunder_storm = normalizeAndEncodeMp3(rL, rR, path.join(sfxDir, "thunder_storm.mp3"), 0.92);
  }

  // 8) hyde_roar.mp3: Vocal-tract formant-filtered guttural monster roar (NOT a beep!)
  {
    const dur = 0.92;
    const n = Math.floor(SR * dur);
    const glottal = new Float32Array(n);
    let phase = 0;
    for (let i = 0; i < n; i += 1) {
      const t = i / SR;
      const env = t < 0.09 ? t / 0.09 : Math.exp(-(t - 0.09) * 3.4);
      const f0 = (92 - t * 28) * (1 + Math.sin(2 * Math.PI * 29 * t) * 0.06); // vocal fry growl roughness
      phase = (phase + f0 / SR) % 1.0;
      const pulse = Math.tanh((2 * phase - 1) * 2.8) + (rand() * 2 - 1) * 0.42;
      glottal[i] = pulse * env;
    }
    const f1 = applyBiquad(glottal, "bandpass", 420, 2.4);
    const f2 = applyBiquad(glottal, "bandpass", 980, 2.8);
    const sub = applyBiquad(glottal, "lowpass", 150, 0.9);
    const L = new Float32Array(n);
    const R = new Float32Array(n);
    for (let i = 0; i < n; i += 1) {
      const v = sub[i] * 1.1 + f1[i] * 1.2 + f2[i] * 0.75;
      L[i] = v;
      R[i] = v * 0.96;
    }
    const [rL, rR] = applyStereoHallReverb(L, R, 0.32, 1.0);
    manifest.sfx.hyde_roar = normalizeAndEncodeMp3(rL, rR, path.join(sfxDir, "hyde_roar.mp3"), 0.92);
  }

  // 9) vampire_shriek.mp3: Breathy dissonant vocal-formant screech + leathery wing-beat
  {
    const dur = 0.68;
    const n = Math.floor(SR * dur);
    const src = new Float32Array(n);
    let p1 = 0, p2 = 0;
    for (let i = 0; i < n; i += 1) {
      const t = i / SR;
      const env = t < 0.05 ? t / 0.05 : Math.exp(-(t - 0.05) * 4.4);
      const fA = (880 - t * 310) * (1 + Math.sin(2 * Math.PI * 16 * t) * 0.03);
      const fB = fA * 1.06; // eerie minor-second vocal cord split
      p1 = (p1 + fA / SR) % 1;
      p2 = (p2 + fB / SR) % 1;
      src[i] = ((2 * p1 - 1) * 0.45 + (2 * p2 - 1) * 0.4 + (rand() * 2 - 1) * 0.55) * env;
    }
    const form1 = applyBiquad(src, "bandpass", 1650, 2.5);
    const form2 = applyBiquad(src, "bandpass", 3100, 3.0);
    const wing = applyBiquad(src, "lowpass", 260, 1.0);
    const L = new Float32Array(n);
    const R = new Float32Array(n);
    for (let i = 0; i < n; i += 1) {
      const v = form1[i] * 0.9 + form2[i] * 0.75 + wing[i] * 0.85;
      L[i] = v;
      R[i] = v;
    }
    const [rL, rR] = applyStereoHallReverb(L, R, 0.35, 1.1);
    manifest.sfx.vampire_shriek = normalizeAndEncodeMp3(rL, rR, path.join(sfxDir, "vampire_shriek.mp3"), 0.86);
  }

  // 10) werewolf_howl.mp3: Deep chest-resonant Silver Moon wolf howl with natural pitch rise & vibrato
  {
    const dur = 1.35;
    const n = Math.floor(SR * dur);
    const voice = new Float32Array(n);
    let ph = 0;
    for (let i = 0; i < n; i += 1) {
      const t = i / SR;
      const env =
        t < 0.22
          ? t / 0.22
          : t > dur - 0.38
            ? Math.max(0, (dur - t) / 0.38)
            : 1.0;
      const glide = t < 0.35 ? 195 + (t / 0.35) * 195 : 390 - (t - 0.35) * 52;
      const vib = 1 + Math.sin(2 * Math.PI * 5.8 * t) * 0.015;
      ph = (ph + (glide * vib) / SR) % 1;
      const harm =
        Math.sin(2 * Math.PI * ph) * 0.65 +
        Math.sin(4 * Math.PI * ph) * 0.35 +
        Math.sin(6 * Math.PI * ph) * 0.18 +
        (rand() * 2 - 1) * 0.16;
      voice[i] = harm * env;
    }
    const oohFormant = applyBiquad(voice, "peaking", 520, 2.2, 7.5);
    const L = new Float32Array(n);
    const R = new Float32Array(n);
    for (let i = 0; i < n; i += 1) {
      L[i] = oohFormant[i];
      R[i] = oohFormant[i];
    }
    const [rL, rR] = applyStereoHallReverb(L, R, 0.44, 1.35);
    manifest.sfx.werewolf_howl = normalizeAndEncodeMp3(rL, rR, path.join(sfxDir, "werewolf_howl.mp3"), 0.9);
  }

  // 11) dodge_whoosh.mp3: Heavy leather trenchcoat whip + boot slide
  {
    const dur = 0.38;
    const n = Math.floor(SR * dur);
    const raw = new Float32Array(n);
    for (let i = 0; i < n; i += 1) raw[i] = rand() * 2 - 1;
    const coat = applyBiquad(raw, "bandpass", 540, 1.3);
    const scrape = applyBiquad(raw, "bandpass", 2100, 1.8);
    const L = new Float32Array(n);
    const R = new Float32Array(n);
    for (let i = 0; i < n; i += 1) {
      const t = i / SR;
      const env = Math.sin((Math.PI * i) / n);
      const sub = Math.sin(2 * Math.PI * (110 - t * 60) * t) * Math.exp(-t * 14) * 0.45;
      const v = coat[i] * env * 1.1 + scrape[i] * Math.exp(-t * 11) * 0.45 + sub;
      L[i] = v * 0.95;
      R[i] = v * 1.05;
    }
    manifest.sfx.dodge_whoosh = normalizeAndEncodeMp3(L, R, path.join(sfxDir, "dodge_whoosh.mp3"), 0.86);
  }

  // 12) weakpoint_crit.mp3: Meaty impact punch + silver-burn sizzle + crystalline weak-point chime
  {
    const dur = 0.46;
    const n = Math.floor(SR * dur);
    const raw = new Float32Array(n);
    for (let i = 0; i < n; i += 1) raw[i] = rand() * 2 - 1;
    const sizzle = applyBiquad(raw, "bandpass", 3400, 1.8);
    const L = new Float32Array(n);
    const R = new Float32Array(n);
    for (let i = 0; i < n; i += 1) {
      const t = i / SR;
      const thud = Math.sin(2 * Math.PI * (165 * Math.exp(-t * 28) + 45) * t) * Math.exp(-t * 18) * 0.95;
      const chime =
        (Math.sin(2 * Math.PI * 1174.66 * t) * 0.45 + Math.sin(2 * Math.PI * 1760 * t) * 0.35) *
        Math.exp(-t * 11);
      const v = thud + chime + sizzle[i] * Math.exp(-t * 16) * 0.55;
      L[i] = v;
      R[i] = v * 0.96;
    }
    const [rL, rR] = applyStereoHallReverb(L, R, 0.24, 0.8);
    manifest.sfx.weakpoint_crit = normalizeAndEncodeMp3(rL, rR, path.join(sfxDir, "weakpoint_crit.mp3"), 0.9);
  }
}

// ============================================================================
// 2. GENERATE 6 LUSH GOTHIC ORCHESTRAL SOUNDTRACK STEMS (.mp3)
// ============================================================================
function renderOrchestralTrack({
  name,
  bpm,
  chords,
  bassSteps,
  melodySteps,
  arpOffsets,
  withChoir,
  withGuitar,
  percussion,
  bellMidi,
  seed
}) {
  const rand = makeRng(seed);
  const stepSec = 60 / bpm / 2; // eighth note
  const totalSteps = 32; // 4 bars of 4/4
  const totalSec = totalSteps * stepSec;
  const n = Math.floor(totalSec * SR);
  const L = new Float32Array(n);
  const R = new Float32Array(n);

  // 4-bar gothic organ + choir + warm string pad
  const barSec = stepSec * 8;
  for (let b = 0; b < 4; b += 1) {
    const chord = chords[b];
    addGothicOrganChoir(L, R, b * barSec, barSec, chord, 0.34, withChoir);
    // Warm sustained cello/viola harmony
    for (let c = 0; c < chord.length; c += 1) {
      addBowedEnsembleNote(
        L,
        R,
        b * barSec,
        barSec * 0.98,
        chord[c],
        0.16,
        -0.35 + c * 0.24,
        false
      );
    }
  }

  if (bellMidi) {
    addCathedralBell(L, R, 0.0, Math.min(totalSec * 0.9, 3.2), bellMidi, 0.32);
  }

  for (let s = 0; s < totalSteps; s += 1) {
    const t0 = s * stepSec;
    const barIdx = Math.floor(s / 8);
    const chord = chords[barIdx];

    // Driving spiccato cellos / double-bass ostinato
    const bMidi = bassSteps[s];
    if (bMidi > 0) {
      addBowedEnsembleNote(L, R, t0, stepSec * 1.35, bMidi, 0.42, -0.15, percussion === "driving");
    }

    // Lead solo violin / brass melody
    const mMidi = melodySteps[s];
    if (mMidi > 0) {
      addBowedEnsembleNote(L, R, t0, stepSec * 1.85, mMidi, 0.36, 0.22, false);
    }

    // Carpathian nylon/gypsy acoustic guitar or gothic harp arpeggio!
    const arpSemi = arpOffsets[s % arpOffsets.length];
    const pluckFreq = midiHz(chord[0] + 12 + arpSemi);
    const pluck = synthPluckedString(pluckFreq, stepSec * 1.6, withGuitar ? 0.58 : 0.42, rand);
    const pStart = Math.floor(t0 * SR);
    const pan = (s % 2 === 0 ? -0.35 : 0.35);
    const gL = (withGuitar ? 0.24 : 0.14) * (0.7 - pan * 0.3);
    const gR = (withGuitar ? 0.24 : 0.14) * (0.7 + pan * 0.3);
    for (let i = 0; i < pluck.length && pStart + i < n; i += 1) {
      L[pStart + i] += pluck[i] * gL;
      R[pStart + i] += pluck[i] * gR;
    }

    // Orchestral timpani & percussion
    if (percussion === "driving") {
      if (s % 4 === 0) addOrchestralDrum(L, R, t0, midiHz(chord[0] - 12), 0.48, rand);
      else if (s % 2 === 1) addOrchestralDrum(L, R, t0, 118, 0.22, rand);
    } else if (percussion === "light" && s % 8 === 0) {
      addOrchestralDrum(L, R, t0, midiHz(chord[0] - 12), 0.32, rand);
    }
  }

  const [rL, rR] = applyStereoHallReverb(L, R, 0.36, 1.15);
  manifest.music[name] = normalizeAndEncodeMp3(
    rL,
    rR,
    path.join(musicDir, `${name}.mp3`),
    0.88,
    true
  );
}

generateAllSfx();

renderOrchestralTrack({
  name: "title_overture",
  bpm: 94,
  chords: [
    [50, 57, 62, 65],
    [46, 53, 58, 62],
    [43, 50, 55, 58],
    [45, 52, 57, 61]
  ],
  bassSteps: [
    38, 0, 0, 38, 45, 0, 38, 0,  34, 0, 0, 34, 41, 0, 34, 0,
    31, 0, 0, 31, 38, 0, 34, 0,  33, 0, 40, 0, 45, 0, 37, 0
  ],
  melodySteps: [
    62, 0, 65, 69, 0, 70, 69, 0,  65, 0, 62, 58, 0, 62, 65, 0,
    67, 0, 70, 74, 0, 70, 67, 0,  69, 0, 64, 61, 0, 64, 69, 0
  ],
  arpOffsets: [0, 7, 12, 15, 12, 7, 3, 7],
  withChoir: true,
  withGuitar: true,
  percussion: "light",
  bellMidi: 50,
  seed: 101
});

renderOrchestralTrack({
  name: "paris_prowl",
  bpm: 112,
  chords: [
    [50, 57, 62, 65],
    [51, 58, 63, 67],
    [50, 57, 62, 65],
    [45, 52, 57, 61]
  ],
  bassSteps: [
    38, 0, 38, 45, 0, 38, 41, 0,  39, 0, 39, 46, 0, 39, 43, 0,
    38, 0, 38, 45, 0, 38, 41, 0,  33, 0, 37, 40, 45, 0, 40, 37
  ],
  melodySteps: [
    74, 0, 0, 77, 76, 0, 74, 0,  75, 0, 0, 70, 67, 0, 70, 0,
    74, 0, 77, 81, 0, 77, 74, 0,  73, 0, 0, 76, 81, 0, 0, 0
  ],
  arpOffsets: [0, 3, 7, 12, 15, 12, 7, 3],
  withChoir: false,
  withGuitar: false,
  percussion: "light",
  bellMidi: 50,
  seed: 202
});

renderOrchestralTrack({
  name: "paris_hyde",
  bpm: 140,
  chords: [
    [50, 57, 62, 65],
    [46, 53, 58, 62],
    [48, 55, 60, 64],
    [45, 52, 57, 61]
  ],
  bassSteps: [
    38, 38, 45, 38, 41, 38, 45, 38,  34, 34, 41, 34, 38, 34, 41, 34,
    36, 36, 43, 36, 40, 36, 43, 36,  33, 33, 40, 33, 45, 40, 37, 33
  ],
  melodySteps: [
    74, 0, 74, 77, 81, 0, 77, 74,  70, 0, 70, 74, 77, 0, 74, 70,
    72, 0, 72, 76, 79, 0, 76, 72,  73, 0, 76, 81, 85, 0, 81, 76
  ],
  arpOffsets: [0, 7, 12, 15, 19, 15, 12, 7],
  withChoir: true,
  withGuitar: false,
  percussion: "driving",
  bellMidi: 50,
  seed: 303
});

renderOrchestralTrack({
  name: "vatican_sanctum",
  bpm: 76,
  chords: [
    [48, 55, 60, 63],
    [44, 51, 56, 60],
    [41, 48, 53, 56],
    [43, 50, 55, 59]
  ],
  bassSteps: [
    36, 0, 0, 0, 43, 0, 0, 0,  32, 0, 0, 0, 39, 0, 0, 0,
    29, 0, 0, 0, 36, 0, 0, 0,  31, 0, 0, 0, 38, 0, 43, 0
  ],
  melodySteps: [
    67, 0, 0, 72, 70, 0, 67, 0,  68, 0, 0, 72, 75, 0, 72, 0,
    68, 0, 65, 68, 72, 0, 68, 0,  67, 0, 0, 71, 74, 0, 67, 0
  ],
  arpOffsets: [0, 7, 12, 15],
  withChoir: true,
  withGuitar: false,
  percussion: "none",
  bellMidi: 48,
  seed: 404
});

renderOrchestralTrack({
  name: "transylvania_hunt",
  bpm: 126,
  chords: [
    [45, 52, 57, 60],
    [41, 48, 53, 57],
    [40, 47, 52, 56],
    [45, 52, 57, 60]
  ],
  bassSteps: [
    33, 33, 40, 33, 36, 33, 40, 33,  29, 29, 36, 29, 33, 29, 36, 29,
    28, 28, 35, 28, 32, 28, 35, 28,  33, 33, 40, 33, 45, 40, 36, 33
  ],
  melodySteps: [
    69, 0, 72, 76, 0, 77, 76, 72,  72, 0, 69, 65, 0, 69, 72, 0,
    71, 0, 68, 64, 0, 68, 71, 76,  69, 0, 76, 81, 0, 76, 72, 69
  ],
  arpOffsets: [0, 7, 12, 15, 12, 7, 3, 7],
  withChoir: true,
  withGuitar: true,
  percussion: "driving",
  bellMidi: 57,
  seed: 505
});

renderOrchestralTrack({
  name: "dracula_finale",
  bpm: 148,
  chords: [
    [50, 57, 62, 65],
    [48, 55, 60, 63],
    [46, 53, 58, 62],
    [45, 52, 57, 61]
  ],
  bassSteps: [
    38, 38, 45, 38, 50, 38, 45, 38,  36, 36, 43, 36, 48, 36, 43, 36,
    34, 34, 41, 34, 46, 34, 41, 34,  33, 33, 40, 33, 45, 40, 37, 33
  ],
  melodySteps: [
    74, 77, 81, 0, 86, 0, 81, 77,  75, 79, 84, 0, 79, 0, 75, 72,
    70, 74, 77, 0, 82, 0, 77, 74,  73, 76, 81, 85, 88, 0, 85, 81
  ],
  arpOffsets: [0, 7, 12, 15, 19, 24, 19, 12],
  withChoir: true,
  withGuitar: false,
  percussion: "driving",
  bellMidi: 50,
  seed: 606
});

fs.writeFileSync(path.join(assetsDir, "asset-manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log("Generated V2 audio assets:", {
  sfxCount: Object.keys(manifest.sfx).length,
  musicCount: Object.keys(manifest.music).length
});
