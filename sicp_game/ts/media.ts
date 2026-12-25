export const points = [
  [21, 74],
  [50, 84],
  [80, 73],
  [78, 47],
  [50, 38],
];

// Draw the animated apprentice wizard, lit island beacon torches, and floating sparkles on Canvas 2D.
export function enchant(canvas: HTMLCanvasElement): Promise<void> {
  canvas.width = 960;
  canvas.height = 710;
  const ctx = canvas.getContext("2d");
  if (!ctx) return Promise.resolve();
  const c: CanvasRenderingContext2D = ctx;

  let mageX = 270;
  let mageY = 510;
  let last = performance.now();
  let time = 0;

  function drawStar(x: number, y: number, r: number, alpha: number) {
    c.save();
    c.translate(x, y);
    c.fillStyle = `rgba(255, 232, 138, ${alpha.toFixed(3)})`;
    c.beginPath();
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const rad = i % 2 === 0 ? r : r * 0.42;
      const px = Math.cos(ang) * rad;
      const py = Math.sin(ang) * rad;
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.closePath();
    c.fill();
    c.restore();
  }

  function drawWizard(x: number, y: number, bob: number) {
    c.save();
    c.translate(x, y + bob);

    c.fillStyle = "rgba(38, 86, 114, 0.25)";
    c.beginPath();
    c.ellipse(0, 6 - bob * 0.4, 18, 6, 0, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = "#e05a5a";
    c.strokeStyle = "#ffd97d";
    c.lineWidth = 2.5;
    c.beginPath();
    c.moveTo(-15, 0);
    c.lineTo(0, -32);
    c.lineTo(15, 0);
    c.closePath();
    c.fill();
    c.stroke();

    c.fillStyle = "#ffe0bd";
    c.beginPath();
    c.arc(0, -25, 9, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = "#2b3a55";
    c.beginPath();
    c.arc(-3, -25, 1.3, 0, Math.PI * 2);
    c.arc(3, -25, 1.3, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = "#2a6f97";
    c.strokeStyle = "#ffd97d";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-16, -29);
    c.lineTo(2, -50);
    c.lineTo(9, -48);
    c.lineTo(7, -42);
    c.lineTo(16, -29);
    c.closePath();
    c.fill();
    c.stroke();

    c.strokeStyle = "#9c6644";
    c.lineWidth = 2.5;
    c.beginPath();
    c.moveTo(10, -8);
    c.lineTo(22, -31);
    c.stroke();

    drawStar(22, -31, 8 + Math.sin(time * 4) * 1.4, 0.96);
    c.restore();
  }

  function drawTorch(x: number, y: number, phase: number) {
    c.save();
    c.translate(x, y);
    const pulse = 1 + 0.14 * Math.sin(time * 5 + phase);

    const grad = c.createRadialGradient(0, -14, 3, 0, -14, 42 * pulse);
    grad.addColorStop(0, "rgba(255, 245, 160, 0.9)");
    grad.addColorStop(0.45, "rgba(255, 180, 50, 0.45)");
    grad.addColorStop(1, "rgba(255, 160, 30, 0)");
    c.fillStyle = grad;
    c.beginPath();
    c.arc(0, -14, 42 * pulse, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = "#92400e";
    c.strokeStyle = "#fde68a";
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(-10, -2);
    c.lineTo(10, -2);
    c.lineTo(7, 8);
    c.lineTo(-7, 8);
    c.closePath();
    c.fill();
    c.stroke();

    const sway = Math.sin(time * 7 + phase) * 2.5;
    c.fillStyle = "#f97316";
    c.beginPath();
    c.moveTo(-9, -2);
    c.quadraticCurveTo(-11, -18, sway, -31 * pulse);
    c.quadraticCurveTo(11, -18, 9, -2);
    c.closePath();
    c.fill();

    c.fillStyle = "#fef08a";
    c.beginPath();
    c.moveTo(-5, -2);
    c.quadraticCurveTo(-6, -12, sway * 0.6, -21 * pulse);
    c.quadraticCurveTo(6, -12, 5, -2);
    c.closePath();
    c.fill();

    for (let k = 0; k < 4; k++) {
      const prog = (time * 0.9 + phase + k * 0.25) % 1;
      const ex = Math.sin(prog * 6 + k * 2) * 8;
      const ey = -18 - prog * 34;
      c.fillStyle = `rgba(255, 240, 140, ${(1 - prog).toFixed(2)})`;
      c.beginPath();
      c.arc(ex, ey, 2.2 * (1 - prog * 0.5), 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }

  function frame(now: number) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (canvas.hidden || !canvas.offsetWidth) return;
    time += dt;

    const idx = Math.max(0, Math.min(points.length - 1, Number(canvas.dataset.year || 1) - 1));
    const [tx, ty] = points[idx];
    mageX += (tx * 9.6 + 50 - mageX) * 0.09;
    mageY += (ty * 7.1 - 24 - mageY) * 0.09;

    c.clearRect(0, 0, 960, 710);

    const litList = (canvas.dataset.torches || "")
      .split(",")
      .map(Number)
      .filter((n) => n >= 1 && n <= points.length);
    for (const yNum of litList) {
      const [px, py] = points[yNum - 1];
      drawTorch(px * 9.6, py * 7.1 - 108, yNum * 1.4);
    }

    for (let i = 0; i < 42; i++) {
      const px = (i * 173 + 12 * Math.sin(i + time * 1.2)) % 960;
      const py = 700 - ((time * 14 + i * 83) % 700);
      const radius = 1.6 + (i % 3) * 0.9;
      const alpha = 0.35 + 0.35 * Math.sin(i * 1.7 + time * 2.2);
      if (i % 5 === 0) drawStar(px, py, radius * 2.2, alpha);
      else {
        c.fillStyle = `rgba(255, 245, 196, ${alpha.toFixed(3)})`;
        c.beginPath();
        c.arc(px, py, radius, 0, Math.PI * 2);
        c.fill();
      }
    }

    drawWizard(mageX, mageY, 3 * Math.sin(time * 2.4));
  }

  requestAnimationFrame(frame);
  return Promise.resolve();
}

export type SfxKind = "tap" | "page" | "chip" | "hint" | "run" | "correct" | "retry" | "shield" | "torch";

export interface IslandTheme {
  year: number;
  name: string;
  label: [string, string]; // [zh, en]
  bpm: number;
  lead: "marimba" | "celesta" | "flute" | "xylophone" | "bells";
  accompaniment: "kalimba" | "harp" | "pizz" | "detective" | "horn";
  woodblockSteps: number[]; // Optional ultra-light rhythmic wooden tap beats inside each 8-step bar
  chords: [number, number, number, number][]; // 8 bars of 4-note voicings (MIDI)
  bass: number[]; // 8 bars of root bass notes (MIDI)
  melody: number[]; // 64 eighth-note steps (0 = rest)
  counter: number[]; // 64 eighth-note secondary sparkle / harmony notes (0 = rest)
  arpOrder: number[]; // 8-step accompaniment pattern (-1 = rest)
}

// 5 unmistakably distinct, cheerful, study-friendly chapter BGMs crafted for 10-year-olds.
// Each chapter has its own key, tempo, lead instrument, accompaniment style, and counter-melody!
export const bgmThemes: IslandTheme[] = [
  {
    // Chapter 1 · Candlekeep: Sunny C-Major Morning Magic School (Bouncy Marimba + Kalimba)
    year: 1,
    name: "Candlekeep Morning (C Major)",
    label: ["第1章 · 烛光晨曲（欢快木琴）", "Ch.1 · Candlekeep Morning (Sunny Marimba)"],
    bpm: 84,
    lead: "marimba",
    accompaniment: "kalimba",
    woodblockSteps: [2, 6],
    chords: [
      [60, 64, 67, 72], // C
      [59, 62, 67, 71], // G/B
      [57, 60, 64, 67], // Am7
      [53, 57, 60, 64], // Fmaj7
      [60, 64, 67, 72], // C
      [50, 57, 60, 65], // Dm7
      [55, 59, 62, 67], // G
      [60, 64, 67, 72], // C
    ],
    bass: [48, 47, 45, 41, 48, 50, 43, 48],
    arpOrder: [0, -1, 1, 2, 3, -1, 2, -1],
    melody: [
      72, 0, 76, 79, 0, 76, 74, 0,
      79, 0, 74, 0, 71, 0, 0, 0,
      72, 0, 76, 72, 69, 0, 72, 0,
      74, 0, 72, 69, 65, 0, 0, 0,
      76, 0, 79, 84, 0, 81, 79, 0,
      77, 0, 74, 0, 72, 0, 74, 0,
      79, 0, 76, 74, 71, 0, 74, 0,
      72, 0, 0, 76, 72, 0, 0, 0,
    ],
    counter: [
      0, 0, 0, 0, 84, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 79, 0,
      0, 0, 0, 0, 0, 0, 76, 0,
      0, 0, 0, 0, 0, 77, 0, 0,
      0, 0, 0, 0, 88, 0, 0, 0,
      0, 0, 0, 0, 0, 81, 0, 0,
      0, 0, 0, 0, 0, 0, 79, 0,
      0, 0, 0, 0, 84, 0, 0, 0,
    ],
  },
  {
    // Chapter 2 · Star Archive: Sparkling F-Major Starlight Music Box + Flowing Harp
    year: 2,
    name: "Starlight Archive (F Major)",
    label: ["第2章 · 星图八音盒（水晶竖琴）", "Ch.2 · Starlight Archive (Music Box & Harp)"],
    bpm: 80,
    lead: "celesta",
    accompaniment: "harp",
    woodblockSteps: [],
    chords: [
      [53, 57, 60, 65], // F
      [52, 55, 60, 64], // C/E
      [50, 53, 57, 60], // Dm7
      [58, 62, 65, 69], // Bbmaj7
      [53, 57, 60, 65], // F
      [55, 58, 62, 65], // Gm7
      [60, 64, 67, 70], // C7
      [53, 57, 60, 65], // F
    ],
    bass: [41, 40, 38, 46, 41, 43, 48, 41],
    arpOrder: [0, 1, 2, 3, 2, 1, 3, -1],
    melody: [
      77, 0, 81, 0, 84, 0, 81, 79,
      76, 0, 79, 0, 72, 0, 0, 0,
      74, 0, 77, 81, 0, 79, 77, 0,
      74, 0, 77, 0, 81, 0, 0, 0,
      84, 0, 81, 77, 0, 79, 81, 0,
      79, 0, 74, 0, 77, 0, 0, 0,
      79, 0, 81, 79, 76, 0, 72, 0,
      77, 0, 0, 0, 81, 0, 0, 0,
    ],
    counter: [
      0, 0, 0, 89, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 84, 0, 0,
      0, 0, 0, 0, 86, 0, 0, 0,
      0, 0, 0, 0, 0, 89, 0, 0,
      0, 0, 0, 0, 89, 0, 0, 0,
      0, 0, 0, 0, 0, 86, 0, 0,
      0, 0, 0, 0, 0, 0, 84, 0,
      0, 0, 0, 0, 89, 0, 0, 0,
    ],
  },
  {
    // Chapter 3 · Echo Fort: Cozy G-Major Woodland Ocarina Flute + String Pizzicato
    year: 3,
    name: "Echo Woodland (G Major)",
    label: ["第3章 · 记忆林间笛（陶笛拨弦）", "Ch.3 · Echo Woodland (Ocarina & Pizzicato)"],
    bpm: 78,
    lead: "flute",
    accompaniment: "pizz",
    woodblockSteps: [4],
    chords: [
      [55, 59, 62, 67], // G
      [54, 57, 62, 66], // D/F#
      [52, 55, 59, 62], // Em7
      [60, 64, 67, 71], // Cmaj7
      [55, 59, 62, 67], // G
      [57, 60, 64, 67], // Am7
      [50, 57, 62, 66], // D
      [55, 59, 62, 67], // G
    ],
    bass: [43, 42, 40, 48, 43, 45, 50, 43],
    arpOrder: [0, -1, 2, -1, 1, 3, -1, 2],
    melody: [
      79, 0, 74, 0, 71, 74, 79, 0,
      78, 0, 74, 0, 69, 0, 0, 0,
      76, 0, 79, 76, 74, 0, 71, 0,
      72, 0, 76, 0, 79, 0, 0, 0,
      83, 0, 79, 0, 76, 79, 74, 0,
      72, 0, 76, 74, 72, 0, 69, 0,
      74, 0, 78, 0, 81, 0, 78, 0,
      79, 0, 0, 0, 0, 0, 0, 0,
    ],
    counter: [
      0, 0, 0, 0, 0, 0, 0, 83,
      0, 0, 0, 0, 0, 0, 78, 0,
      0, 0, 0, 0, 0, 0, 0, 79,
      0, 0, 0, 0, 0, 0, 84, 0,
      0, 0, 0, 0, 0, 0, 0, 86,
      0, 0, 0, 0, 0, 0, 0, 81,
      0, 0, 0, 0, 0, 0, 0, 86,
      0, 0, 0, 0, 83, 0, 0, 0,
    ],
  },
  {
    // Chapter 4 · Twin Spires: Playful D-Major Tiptoe Detective (Crisp Xylophone + Pizzicato + Soft Woodblock)
    year: 4,
    name: "Twin Spires Detective (D Major)",
    label: ["第4章 · 双塔小侦探（俏皮木琴）", "Ch.4 · Twin Spires Detective (Playful Xylophone)"],
    bpm: 88,
    lead: "xylophone",
    accompaniment: "detective",
    woodblockSteps: [0, 3, 6],
    chords: [
      [50, 54, 57, 62], // D
      [49, 57, 61, 64], // A/C#
      [59, 62, 66, 69], // Bm7
      [55, 59, 62, 66], // Gmaj7
      [50, 54, 57, 62], // D
      [52, 55, 59, 62], // Em7
      [57, 61, 64, 67], // A7
      [50, 54, 57, 62], // D
    ],
    bass: [38, 49, 47, 43, 38, 40, 45, 38],
    arpOrder: [0, -1, 1, 2, -1, 3, 1, -1],
    melody: [
      74, 0, 78, 0, 81, 78, 74, 0,
      76, 0, 81, 0, 73, 0, 0, 0,
      71, 0, 74, 78, 0, 76, 74, 0,
      79, 0, 74, 0, 71, 0, 0, 0,
      78, 0, 81, 86, 0, 83, 81, 0,
      79, 0, 76, 0, 74, 0, 71, 0,
      73, 0, 76, 81, 0, 79, 76, 0,
      74, 0, 0, 78, 74, 0, 0, 0,
    ],
    counter: [
      0, 0, 0, 81, 0, 0, 0, 0,
      0, 0, 0, 85, 0, 0, 0, 0,
      0, 0, 0, 0, 83, 0, 0, 0,
      0, 0, 0, 0, 0, 79, 0, 0,
      0, 0, 0, 0, 90, 0, 0, 0,
      0, 0, 0, 0, 0, 83, 0, 0,
      0, 0, 0, 0, 85, 0, 0, 0,
      0, 0, 0, 0, 86, 0, 0, 0,
    ],
  },
  {
    // Chapter 5 · Sky Citadel: Uplifting F-Lydian Sky-Island Adventure (Soaring Bells + Warm Horn + Harp)
    year: 5,
    name: "Sky Citadel Adventure (F Lydian)",
    label: ["第5章 · 天穹云端航行（圆号钟琴）", "Ch.5 · Sky Citadel Adventure (Horn & Bells)"],
    bpm: 84,
    lead: "bells",
    accompaniment: "horn",
    woodblockSteps: [0, 4],
    chords: [
      [53, 57, 60, 65], // F
      [53, 55, 59, 62], // G/F (Lydian sky lift!)
      [52, 55, 59, 64], // Em7
      [57, 60, 64, 67], // Am7
      [58, 62, 65, 69], // Bbmaj7
      [60, 64, 67, 72], // C
      [50, 57, 60, 65], // Dm7
      [53, 57, 60, 65], // F
    ],
    bass: [41, 41, 40, 45, 46, 48, 50, 41],
    arpOrder: [0, 1, 2, -1, 3, 2, 1, 3],
    melody: [
      77, 0, 81, 84, 0, 83, 81, 0,
      79, 0, 83, 0, 86, 0, 0, 0,
      84, 0, 79, 76, 0, 79, 83, 0,
      81, 0, 76, 0, 72, 0, 0, 0,
      74, 0, 77, 81, 0, 84, 81, 0,
      79, 0, 84, 0, 88, 0, 0, 0,
      86, 0, 84, 81, 79, 0, 77, 0,
      81, 0, 0, 84, 77, 0, 0, 0,
    ],
    counter: [
      65, 0, 0, 0, 69, 0, 0, 0,
      67, 0, 0, 0, 71, 0, 0, 0,
      64, 0, 0, 0, 67, 0, 0, 0,
      69, 0, 0, 0, 72, 0, 0, 0,
      70, 0, 0, 0, 74, 0, 0, 0,
      72, 0, 0, 0, 76, 0, 0, 0,
      69, 0, 0, 0, 72, 0, 0, 0,
      65, 0, 0, 0, 77, 0, 0, 0,
    ],
  },
];

export function themeForYear(year: number): IslandTheme {
  const idx = Math.max(0, Math.min(bgmThemes.length - 1, Math.round(year) - 1));
  return bgmThemes[idx];
}

function midiToHz(midi: number) {
  return 440 * 2 ** ((midi - 69) / 12);
}

let audioCtx: AudioContext | undefined;
let musicBus: GainNode | undefined;
let sfxBus: GainNode | undefined;
let echoSend: GainNode | undefined;
let noiseBuf: AudioBuffer | undefined;
let timer = 0;
let step = 0;
let activeYear = 1;
let musicOn = true;

function getNoiseBuffer(c: AudioContext): AudioBuffer {
  if (noiseBuf) return noiseBuf;
  const len = Math.floor(c.sampleRate * 0.35);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  noiseBuf = buf;
  return buf;
}

function playNoiseBurst(
  c: AudioContext,
  dest: AudioNode,
  start: number,
  dur: number,
  freq: number,
  q: number,
  peak: number,
) {
  const src = c.createBufferSource();
  src.buffer = getNoiseBuffer(c);
  const filter = c.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(freq, start);
  filter.Q.setValueAtTime(q, start);
  const env = c.createGain();
  env.gain.setValueAtTime(0.0001, start);
  env.gain.linearRampToValueAtTime(peak, start + Math.min(0.02, dur * 0.25));
  env.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  src.connect(filter).connect(env).connect(dest);
  src.start(start);
  src.stop(start + dur + 0.02);
}

function playVoice(
  c: AudioContext,
  dest: AudioNode,
  midi: number,
  start: number,
  dur: number,
  partials: { ratio: number; weight: number; wave: OscillatorType; detune?: number }[],
  cutoff: number,
  peak: number,
  attack: number,
  useEcho = false,
) {
  const hz = midiToHz(midi);
  const filter = c.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(cutoff, start);
  filter.frequency.exponentialRampToValueAtTime(Math.max(260, cutoff * 0.45), start + dur);

  const env = c.createGain();
  env.gain.setValueAtTime(0.0001, start);
  env.gain.linearRampToValueAtTime(peak, start + attack);
  env.gain.exponentialRampToValueAtTime(0.0001, start + dur);

  filter.connect(env);
  env.connect(dest);
  if (useEcho && echoSend) env.connect(echoSend);

  for (const p of partials) {
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = p.wave;
    osc.frequency.setValueAtTime(hz * p.ratio, start);
    if (p.detune) osc.detune.setValueAtTime(p.detune, start);
    g.gain.setValueAtTime(p.weight, start);
    osc.connect(g).connect(filter);
    osc.start(start);
    osc.stop(start + dur + 0.03);
  }
}

// Chapter 1 & SFX: Warm woody marimba / kalimba
function playMarimba(c: AudioContext, dest: AudioNode, midi: number, start: number, peak: number, echo = true) {
  playVoice(
    c,
    dest,
    midi,
    start,
    0.68,
    [
      { ratio: 1, weight: 0.78, wave: "sine" },
      { ratio: 4, weight: 0.16, wave: "sine" },
      { ratio: 2, weight: 0.06, wave: "triangle" },
    ],
    2200,
    peak,
    0.007,
    echo,
  );
}

// Chapter 2 & SFX: Sparkling storybook music-box celesta
function playCelesta(c: AudioContext, dest: AudioNode, midi: number, start: number, peak: number, echo = true) {
  playVoice(
    c,
    dest,
    midi,
    start,
    1.15,
    [
      { ratio: 1, weight: 0.7, wave: "sine", detune: -2 },
      { ratio: 2, weight: 0.22, wave: "sine", detune: 2 },
      { ratio: 3, weight: 0.08, wave: "triangle" },
    ],
    3600,
    peak,
    0.01,
    echo,
  );
}

// Chapter 3: Cozy woodland ocarina / flute (soft breath attack + gentle warmth)
function playFlute(c: AudioContext, dest: AudioNode, midi: number, start: number, peak: number, echo = true) {
  playNoiseBurst(c, dest, start, 0.08, midiToHz(midi) * 1.8, 3, peak * 0.12);
  playVoice(
    c,
    dest,
    midi,
    start,
    1.05,
    [
      { ratio: 1, weight: 0.76, wave: "sine", detune: -3 },
      { ratio: 1, weight: 0.16, wave: "triangle", detune: 3 },
      { ratio: 2, weight: 0.08, wave: "sine" },
    ],
    1850,
    peak,
    0.06,
    echo,
  );
}

// Chapter 4: Crisp, mischievous detective xylophone (snappy woody sparkle)
function playXylophone(c: AudioContext, dest: AudioNode, midi: number, start: number, peak: number, echo = true) {
  playVoice(
    c,
    dest,
    midi,
    start,
    0.4,
    [
      { ratio: 1, weight: 0.65, wave: "sine" },
      { ratio: 3, weight: 0.25, wave: "sine" },
      { ratio: 2, weight: 0.1, wave: "triangle" },
    ],
    3200,
    peak,
    0.004,
    echo,
  );
}

// Chapter 5: Soaring fairytale glockenspiel / adventure bells
function playBells(c: AudioContext, dest: AudioNode, midi: number, start: number, peak: number, echo = true) {
  playVoice(
    c,
    dest,
    midi,
    start,
    1.35,
    [
      { ratio: 1, weight: 0.64, wave: "sine", detune: -1.5 },
      { ratio: 2, weight: 0.22, wave: "sine", detune: 1.5 },
      { ratio: 2.756, weight: 0.09, wave: "sine" },
      { ratio: 4, weight: 0.05, wave: "triangle" },
    ],
    4200,
    peak,
    0.008,
    echo,
  );
}

// Chapter 5 warmth: Soft French-horn adventure harmony
function playWarmHorn(c: AudioContext, dest: AudioNode, midi: number, start: number, peak: number) {
  playVoice(
    c,
    dest,
    midi,
    start,
    1.55,
    [
      { ratio: 1, weight: 0.62, wave: "triangle", detune: -2 },
      { ratio: 2, weight: 0.26, wave: "sine", detune: 2 },
      { ratio: 3, weight: 0.12, wave: "sine" },
    ],
    1100,
    peak,
    0.14,
    true,
  );
}

// Chapter 2/5 accompaniment: Plucked storybook harp
function playHarp(c: AudioContext, dest: AudioNode, midi: number, start: number, peak: number) {
  playVoice(
    c,
    dest,
    midi,
    start,
    0.95,
    [
      { ratio: 1, weight: 0.8, wave: "triangle" },
      { ratio: 2, weight: 0.2, wave: "sine" },
    ],
    2100,
    peak,
    0.012,
    true,
  );
}

// Chapter 3/4 accompaniment: Bouncy string pizzicato
function playPizz(c: AudioContext, dest: AudioNode, midi: number, start: number, peak: number) {
  playVoice(
    c,
    dest,
    midi,
    start,
    0.34,
    [
      { ratio: 1, weight: 0.72, wave: "triangle" },
      { ratio: 2, weight: 0.28, wave: "sine" },
    ],
    1450,
    peak,
    0.005,
    false,
  );
}

// Ultra-light wooden tap for playful storybook rhythm
function playWoodblock(c: AudioContext, dest: AudioNode, start: number, high: boolean, peak: number) {
  const hz = high ? 940 : 720;
  const osc = c.createOscillator();
  const env = c.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(hz * 1.12, start);
  osc.frequency.exponentialRampToValueAtTime(hz, start + 0.045);
  env.gain.setValueAtTime(0.0001, start);
  env.gain.linearRampToValueAtTime(peak, start + 0.003);
  env.gain.exponentialRampToValueAtTime(0.0001, start + 0.075);
  osc.connect(env).connect(dest);
  osc.start(start);
  osc.stop(start + 0.085);
}

function tickBgm() {
  if (!audioCtx || !musicBus || !musicOn || document.hidden || audioCtx.state !== "running") return;
  const c = audioCtx;
  const theme = themeForYear(activeYear);
  const sIdx = step % 64;
  const bar = Math.floor(sIdx / 8);
  const beatInBar = sIdx % 8;
  const chord = theme.chords[bar];
  const now = c.currentTime + 0.02;

  // 1. Cozy sunrise pad + bass pulse on bar downbeat
  if (beatInBar === 0) {
    for (const midi of chord.slice(0, 3)) {
      playVoice(
        c,
        musicBus,
        midi,
        now,
        2.8,
        [
          { ratio: 1, weight: 0.75, wave: "sine", detune: -3 },
          { ratio: 1, weight: 0.25, wave: "sine", detune: 3 },
        ],
        780,
        0.015,
        0.35,
      );
    }
    playVoice(
      c,
      musicBus,
      theme.bass[bar],
      now,
      theme.accompaniment === "detective" ? 0.45 : 1.3,
      [
        { ratio: 1, weight: 0.85, wave: "sine" },
        { ratio: 2, weight: 0.15, wave: "triangle" },
      ],
      520,
      0.046,
      0.02,
    );
  } else if (beatInBar === 4) {
    playVoice(
      c,
      musicBus,
      theme.bass[bar] + 7,
      now,
      theme.accompaniment === "detective" ? 0.35 : 0.8,
      [{ ratio: 1, weight: 1, wave: "sine" }],
      460,
      0.028,
      0.02,
    );
  }

  // 2. Chapter-specific accompaniment groove
  const arpIdx = theme.arpOrder[beatInBar];
  if (arpIdx >= 0) {
    const note = chord[arpIdx];
    if (theme.accompaniment === "kalimba") playMarimba(c, musicBus, note, now, 0.024, true);
    else if (theme.accompaniment === "harp") playHarp(c, musicBus, note, now, 0.025);
    else if (theme.accompaniment === "pizz" || theme.accompaniment === "detective")
      playPizz(c, musicBus, note, now, 0.032);
    else playHarp(c, musicBus, note, now, 0.026);
  }

  // 3. Soft playful woodblock tick (chapters 1, 3, 4, 5)
  if (theme.woodblockSteps.includes(beatInBar)) {
    playWoodblock(c, musicBus, now, beatInBar % 4 !== 0, 0.015);
  }

  // 4. Secondary sparkle / warm horn counter-line
  const counterMidi = theme.counter[sIdx];
  if (counterMidi > 0) {
    if (theme.accompaniment === "horn") playWarmHorn(c, musicBus, counterMidi, now, 0.026);
    else playCelesta(c, musicBus, counterMidi, now, 0.018, true);
  }

  // 5. Chapter-specific lead melody
  const mel = theme.melody[sIdx];
  if (mel > 0) {
    if (theme.lead === "marimba") playMarimba(c, musicBus, mel, now, 0.05);
    else if (theme.lead === "celesta") playCelesta(c, musicBus, mel, now, 0.04);
    else if (theme.lead === "flute") playFlute(c, musicBus, mel, now, 0.038);
    else if (theme.lead === "xylophone") playXylophone(c, musicBus, mel, now, 0.044);
    else playBells(c, musicBus, mel, now, 0.036);
  }

  step = (step + 1) % 64;
}

function scheduleTimer() {
  if (timer) window.clearInterval(timer);
  const theme = themeForYear(activeYear);
  const stepMs = Math.round((60 / theme.bpm / 2) * 1000);
  timer = window.setInterval(tickBgm, stepMs);
}

// Rich, playful, kid-friendly acoustic & magical foley SFX (zero harsh beeps!)
function playNamedSfx(c: AudioContext, dest: AudioNode, kind: SfxKind) {
  const now = c.currentTime + 0.01;
  switch (kind) {
    case "tap":
      // Cozy wooden marimba button pop
      playWoodblock(c, dest, now, true, 0.07);
      playMarimba(c, dest, 72, now, 0.045, false);
      break;
    case "page":
      // Soft storybook page flip (airy paper swoosh + gentle high pluck)
      playNoiseBurst(c, dest, now, 0.11, 2100, 1.4, 0.055);
      playHarp(c, dest, 79, now + 0.02, 0.04);
      break;
    case "chip":
      // Playful LEGO-block snap (two crisp rising wooden clicks!)
      playWoodblock(c, dest, now, false, 0.065);
      playMarimba(c, dest, 76, now + 0.035, 0.06, false);
      break;
    case "hint":
      // Curious magic-lamp twinkle (two soft sparkling celesta chimes)
      playCelesta(c, dest, 79, now, 0.065, true);
      playCelesta(c, dest, 84, now + 0.085, 0.07, true);
      break;
    case "run":
      // Sparkling wand swirl when casting/running Scheme code
      playNoiseBurst(c, dest, now, 0.14, 3200, 2.2, 0.03);
      [72, 76, 79].forEach((m, i) => playHarp(c, dest, m, now + i * 0.035, 0.055));
      break;
    case "correct":
      // Joyful bouncy marimba + celesta reward chime!
      [72, 76, 79, 84].forEach((m, idx) => {
        playMarimba(c, dest, m, now + idx * 0.055, 0.06, false);
        playCelesta(c, dest, m, now + idx * 0.055 + 0.015, 0.075, true);
      });
      break;
    case "retry":
      // Encouraging, cartoonish soft wooden double-bonk ("oops, try again!")
      playMarimba(c, dest, 64, now, 0.072, false);
      playMarimba(c, dest, 60, now + 0.11, 0.068, false);
      break;
    case "shield":
      // Magical crystal shield ring & wand cast in Guardian Duel
      playHarp(c, dest, 69, now, 0.08);
      playBells(c, dest, 76, now + 0.045, 0.075, true);
      playBells(c, dest, 81, now + 0.095, 0.08, true);
      break;
    case "torch":
      // Grand Island Beacon Torch & Badge Unlock Celebration Fanfare!
      playNoiseBurst(c, dest, now, 0.24, 950, 1.1, 0.055);
      [65, 69, 72, 77, 81, 84].forEach((m, idx) => {
        playHarp(c, dest, m, now + idx * 0.06, 0.085);
        if (idx >= 2) playBells(c, dest, m, now + idx * 0.06 + 0.02, 0.072, true);
      });
      break;
  }
}

function ensureAudio(music: boolean, year?: number) {
  if (typeof window === "undefined" || !window.AudioContext) return null;
  const yearChanged = typeof year === "number" && year >= 1 && year <= 5 && year !== activeYear;
  if (yearChanged && typeof year === "number") {
    activeYear = year;
    step = 0;
  }
  musicOn = music;

  if (!audioCtx) {
    const c = (audioCtx = new AudioContext());
    musicBus = c.createGain();
    musicBus.gain.value = music ? 0.68 : 0;
    musicBus.connect(c.destination);

    sfxBus = c.createGain();
    sfxBus.gain.value = 0.85;
    sfxBus.connect(c.destination);

    const delay = c.createDelay(0.6);
    delay.delayTime.value = 0.26;
    const fb = c.createGain();
    fb.gain.value = 0.22;
    const echoFilter = c.createBiquadFilter();
    echoFilter.type = "lowpass";
    echoFilter.frequency.value = 1500;
    echoSend = c.createGain();
    echoSend.gain.value = 0.26;
    echoSend.connect(delay);
    delay.connect(echoFilter);
    echoFilter.connect(fb);
    fb.connect(delay);
    echoFilter.connect(musicBus);

    scheduleTimer();
  } else if (yearChanged) {
    scheduleTimer();
  }

  const c = audioCtx;
  void c.resume().catch(() => {});
  if (musicBus) {
    musicBus.gain.setTargetAtTime(music ? 0.68 : 0.0001, c.currentTime, 0.08);
  }
  return c;
}

export function sfx(music: boolean, kind: SfxKind, year?: number) {
  const c = ensureAudio(music, year);
  if (c && sfxBus) playNamedSfx(c, sfxBus, kind);
}

// Numeric compatibility wrapper mapping legacy effect codes to rich named kid SFX.
export function audio(music: boolean, effect: number, year?: number) {
  const c = ensureAudio(music, year);
  if (!c || !effect || !sfxBus) return;
  if (effect >= 90) playNamedSfx(c, sfxBus, "torch");
  else if (effect >= 80) playNamedSfx(c, sfxBus, "correct");
  else if (effect >= 72) playNamedSfx(c, sfxBus, "shield");
  else if (effect <= 52) playNamedSfx(c, sfxBus, "retry");
  else playNamedSfx(c, sfxBus, "tap");
}
