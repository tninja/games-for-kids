import type { Stage } from "./stages";

const rate = 16000;
const seconds = 9;
const tau = Math.PI * 2;

// Bake one short mono loop for the current arena. The two smoothed noise
// bands make a breeze, rumble or running water underneath the local calls.
const beds: Record<Stage["theme"], [number, number, number]> = {
  meadow: [0.09, 0.005, 0.23], woods: [0.13, 0.018, 0.22],
  quarry: [0.025, 0.006, 0.30], ember: [0.043, 0.003, 0.85],
  sky: [0.075, 0.02, 0.32], orchard: [0.34, 0.18, 0.24],
  foundry: [0.15, 0.06, 0.24], marsh: [0.46, 0.12, 0.33],
  cliffs: [0.08, 0.002, 0.61], aurora: [0.035, 0.01, 0.25]
};

export function makeAmbience(ctx: AudioContext, theme: Stage["theme"]): AudioBuffer {
  const buffer = ctx.createBuffer(1, rate * seconds, rate);
  const samples = buffer.getChannelData(0);
  const [fast, slow, volume] = beds[theme];
  let high = 0, low = 0;
  for (let i = 0; i < samples.length; i++) {
    const noise = Math.random() * 2 - 1;
    high += fast * (noise - high);
    low += slow * (noise - low);
    const phase = tau * i / samples.length;
    const wind = 0.65 + 0.21 * Math.sin(phase * 3) + 0.14 * Math.sin(phase * 7);
    samples[i] = (high - low) * volume * wind;
  }

  // Chirps, drops and chimes share a swept oscillator with a soft attack.
  function call(at: number, duration: number, from: number, to: number, gain: number, attack = 0.012): void {
    const start = Math.round(at * rate);
    for (let i = 0; i < duration * rate && start + i < samples.length; i++) {
      const t = i / rate;
      const env = Math.min(1, t / attack) * (1 - t / duration) ** 2;
      samples[start + i] += gain * env * Math.sin(tau * t * (from + (to - from) * t / (2 * duration)));
    }
  }
  function bell(at: number, hz: number, length: number): void {
    call(at, length, hz, hz, 0.085);
    call(at, length * 0.42, hz * 2.72, hz * 2.72, 0.028);
  }
  switch (theme) {
    case "meadow":
      for (const at of [0.6, 5.7]) {
        call(at, 0.22, 1420, 2300, 0.085);
        call(at + 0.21, 0.35, 2110, 1280, 0.065);
      }
      break;
    case "woods":
      for (const at of [0.55, 1.12, 4.9, 7.6]) {
        for (let i = 0; i < 4; i++) call(at + i * 0.065, 0.058, 2640, 2890, 0.032);
      }
      call(3, 0.9, 425, 370, 0.11, 0.13);
      call(3.43, 0.85, 390, 332, 0.1, 0.12);
      break;
    case "quarry":
      for (const at of [1.1, 5.2]) {
        bell(at, 1046.5, 1.3); bell(at + 0.34, 1568, 1.1);
        call(at + 0.75, 1.8, 1046.5, 1046.5, 0.024);
      }
      break;
    case "ember":
      for (let i = 0; i < 38; i++) {
        const at = 0.1 + Math.random() * 8.6;
        call(at, 0.04, 1200 + 600 * Math.random(), 130, 0.13, 0.001);
        if (i % 5 === 0) call(at, 0.27, 165, 72, 0.23);
      }
      break;
    case "sky":
      [784, 1175, 988, 1568, 1318].forEach((hz, i) => bell([0.6, 1.21, 4.8, 5.03, 5.55][i], hz, 2.1));
      break;
    case "orchard":
      call(1.2, 0.19, 1770, 1350, 0.085);
      call(1.46, 0.25, 1350, 2300, 0.075);
      for (const at of [3.8, 7.2]) {
        call(at, 0.16, 340, 86, 0.24);
        call(at + 0.23, 0.1, 280, 95, 0.1);
      }
      break;
    case "foundry":
      for (let i = 0; i < 9; i++) {
        call(i + 0.12, 0.48, 102, 80, 0.17);
        call(i + 0.62, 0.17, 410, 397, 0.1);
        call(i + 0.62, 0.12, 1134, 1120, 0.045);
      }
      break;
    case "marsh":
      for (let i = 0; i < 22; i++) {
        const hz = 340 + Math.random() * 440;
        call(0.1 + Math.random() * 8.6, 0.16, hz, hz * 2.2, 0.1);
      }
      break;
    case "cliffs":
      call(0.6, 3.4, 240, 370, 0.095, 1.1);
      for (const at of [4.8, 5.1, 5.47]) call(at, 2.8, 103, 46, 0.20, 0.22);
      break;
    case "aurora":
      [392, 587.33, 784, 987.77].forEach((hz, i) => {
        call(0.2 + i * 0.88, 6, hz, hz + 1, 0.14, 1.6);
        call(0.2 + i * 0.88, 6, hz + 1.5, hz, 0.08, 1.6);
      });
      break;
  }
  // No step in the waveform where the loop wraps.
  for (let i = 0; i < rate / 16; i++) {
    samples[i] *= i * 16 / rate;
    samples[samples.length - 1 - i] *= i * 16 / rate;
  }
  return buffer;
}
