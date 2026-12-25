export const points = [
  [21, 74],
  [50, 84],
  [80, 73],
  [78, 47],
  [50, 38],
];

// Draw the animated apprentice wizard and floating magic sparkles on Canvas 2D.
// Pure Canvas 2D keeps the bundle small, crisp, and reliable across all browsers.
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

    for (let i = 0; i < 42; i++) {
      const px = (i * 173 + 12 * Math.sin(i + time * 1.2)) % 960;
      const py = 700 - ((time * 14 + i * 83) % 700);
      const radius = 1.6 + (i % 3) * 0.9;
      const alpha = 0.35 + 0.35 * Math.sin(i * 1.7 + time * 2.2);
      if (i % 5 === 0) {
        drawStar(px, py, radius * 2.2, alpha);
      } else {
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

export interface IslandTheme {
  year: number;
  name: string;
  bpm: number;
  lead: "marimba" | "celesta" | "flute";
  chords: [number, number, number, number][]; // 8 bars of 4-note voicings (MIDI)
  bass: number[]; // 8 bars of root bass notes (MIDI)
  melody: number[]; // 64 eighth-note steps (0 = rest)
  arpOrder: number[]; // 8-step harp/kalimba pluck pattern (-1 = rest)
}

// 5 bright, playful, study-friendly storybook themes crafted for 10-year-olds (78–84 BPM).
// Warm major/Lydian harmony with wooden marimba, harp, music-box celesta, and soft flute — zero harsh buzz or busy drums.
export const bgmThemes: IslandTheme[] = [
  {
    // Year 1 · Candlekeep: Sunny C-Major Morning Magic School (cheerful kalimba & music box)
    year: 1,
    name: "Candlekeep Morning (C Major)",
    bpm: 82,
    lead: "marimba",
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
  },
  {
    // Year 2 · Star Archive: Sparkling F-Major Starlight Music Box & Harp
    year: 2,
    name: "Starlight Archive (F Major)",
    bpm: 80,
    lead: "celesta",
    chords: [
      [53, 57, 60, 65], // F
      [52, 55, 60, 64], // C/E
      [50, 53, 57, 60], // Dm7
      [58, 62, 65, 69], // Bbmaj7
      [53, 57, 60, 65], // F
      [55, 58, 62, 65], // Gm7
      [60, 64, 67, 70], // C7sus/C
      [53, 57, 60, 65], // F
    ],
    bass: [41, 40, 38, 46, 41, 43, 48, 41],
    arpOrder: [0, 2, -1, 3, 1, -1, 2, -1],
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
  },
  {
    // Year 3 · Echo Fort: Cozy G-Major Woodland Flute & Soft Marimba
    year: 3,
    name: "Echo Woodland (G Major)",
    bpm: 78,
    lead: "flute",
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
    arpOrder: [0, -1, 1, -1, 2, 3, -1, 1],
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
  },
  {
    // Year 4 · Twin Spires: Playful D-Major Curious Detective Pizzicato & Marimba
    year: 4,
    name: "Twin Spires Mystery (D Major)",
    bpm: 84,
    lead: "marimba",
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
    arpOrder: [0, 1, -1, 2, -1, 3, 2, -1],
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
  },
  {
    // Year 5 · Sky Citadel: Uplifting F-Lydian Cloud-Island Adventure (Celesta & Harp)
    year: 5,
    name: "Sky Citadel Flight (F Lydian)",
    bpm: 80,
    lead: "celesta",
    chords: [
      [53, 57, 60, 65], // F
      [53, 55, 59, 62], // G/F (Lydian lift!)
      [52, 55, 59, 64], // Em7
      [57, 60, 64, 67], // Am7
      [58, 62, 65, 69], // Bbmaj7
      [60, 64, 67, 72], // C
      [50, 57, 60, 65], // Dm7
      [53, 57, 60, 65], // F
    ],
    bass: [41, 41, 40, 45, 46, 48, 50, 41],
    arpOrder: [0, -1, 2, 1, 3, -1, 2, 1],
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
let timer = 0;
let step = 0;
let activeYear = 1;
let musicOn = true;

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

// Playful warm wooden marimba / kalimba (great for 10-year-olds!)
function playMarimba(c: AudioContext, dest: AudioNode, midi: number, start: number, peak: number, echo = true) {
  playVoice(
    c,
    dest,
    midi,
    start,
    0.72,
    [
      { ratio: 1, weight: 0.78, wave: "sine" },
      { ratio: 4, weight: 0.16, wave: "sine" },
      { ratio: 2, weight: 0.06, wave: "triangle" },
    ],
    2200,
    peak,
    0.008,
    echo,
  );
}

// Sparkling storybook music-box celesta
function playCelesta(c: AudioContext, dest: AudioNode, midi: number, start: number, peak: number, echo = true) {
  playVoice(
    c,
    dest,
    midi,
    start,
    1.15,
    [
      { ratio: 1, weight: 0.72, wave: "sine", detune: -2 },
      { ratio: 2, weight: 0.2, wave: "sine", detune: 2 },
      { ratio: 3, weight: 0.08, wave: "triangle" },
    ],
    3400,
    peak,
    0.012,
    echo,
  );
}

// Gentle airy storybook flute
function playFlute(c: AudioContext, dest: AudioNode, midi: number, start: number, peak: number, echo = true) {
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
    0.065,
    echo,
  );
}

// Soft plucked storybook harp
function playHarp(c: AudioContext, dest: AudioNode, midi: number, start: number, peak: number) {
  playVoice(
    c,
    dest,
    midi,
    start,
    0.95,
    [
      { ratio: 1, weight: 0.82, wave: "triangle" },
      { ratio: 2, weight: 0.18, wave: "sine" },
    ],
    1900,
    peak,
    0.015,
    true,
  );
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

  // 1. Cozy soft sunrise pad on bar downbeat (velvety low-pass)
  if (beatInBar === 0) {
    for (const midi of chord.slice(0, 3)) {
      playVoice(
        c,
        musicBus,
        midi,
        now,
        2.9,
        [
          { ratio: 1, weight: 0.75, wave: "sine", detune: -3 },
          { ratio: 1, weight: 0.25, wave: "sine", detune: 3 },
        ],
        780,
        0.016,
        0.38,
      );
    }
    // Gentle warm plucked bass on beat 1
    playVoice(
      c,
      musicBus,
      theme.bass[bar],
      now,
      1.35,
      [
        { ratio: 1, weight: 0.85, wave: "sine" },
        { ratio: 2, weight: 0.15, wave: "triangle" },
      ],
      520,
      0.045,
      0.03,
    );
  } else if (beatInBar === 4) {
    // Soft bouncy fifth-root bass pulse on beat 3
    playVoice(
      c,
      musicBus,
      theme.bass[bar] + 7,
      now,
      0.85,
      [{ ratio: 1, weight: 1, wave: "sine" }],
      460,
      0.026,
      0.025,
    );
  }

  // 2. Gentle storybook harp pluck
  const arpIdx = theme.arpOrder[beatInBar];
  if (arpIdx >= 0) {
    playHarp(c, musicBus, chord[arpIdx], now, 0.024);
  }

  // 3. Cheerful 10-year-old storybook lead melody
  const mel = theme.melody[sIdx];
  if (mel > 0) {
    if (theme.lead === "marimba") playMarimba(c, musicBus, mel, now, 0.048);
    else if (theme.lead === "celesta") playCelesta(c, musicBus, mel, now, 0.038);
    else playFlute(c, musicBus, mel, now, 0.036);
  }

  step = (step + 1) % 64;
}

function scheduleTimer() {
  if (timer) window.clearInterval(timer);
  const theme = themeForYear(activeYear);
  const stepMs = Math.round((60 / theme.bpm / 2) * 1000);
  timer = window.setInterval(tickBgm, stepMs);
}

function playSfx(c: AudioContext, dest: AudioNode, effect: number) {
  const now = c.currentTime + 0.01;
  if (effect >= 80) {
    // Joyful success sparkle fanfare (C5 -> E5 -> G5 -> C6)
    [72, 76, 79, 84].forEach((m, idx) => {
      playCelesta(c, dest, m, now + idx * 0.065, 0.085, true);
    });
  } else if (effect >= 72) {
    // Magical spell cast chime in Guardian Duel
    [69, 74, 81].forEach((m, idx) => {
      playHarp(c, dest, m, now + idx * 0.05, 0.08);
    });
  } else if (effect <= 52) {
    // Friendly, playful marimba "try again!" double-tap (never harsh!)
    playMarimba(c, dest, 64, now, 0.075, false);
    playMarimba(c, dest, 60, now + 0.11, 0.07, false);
  } else {
    // Crisp, cozy wooden page/button pop
    playMarimba(c, dest, 72, now, 0.055, false);
  }
}

export function audio(music: boolean, effect: number, year?: number) {
  if (typeof window === "undefined" || !window.AudioContext) return;
  const yearChanged = typeof year === "number" && year >= 1 && year <= 5 && year !== activeYear;
  if (yearChanged && typeof year === "number") {
    activeYear = year;
    step = 0;
  }
  musicOn = music;

  if (!audioCtx) {
    const c = (audioCtx = new AudioContext());
    musicBus = c.createGain();
    musicBus.gain.value = music ? 0.65 : 0;
    musicBus.connect(c.destination);

    sfxBus = c.createGain();
    sfxBus.gain.value = 0.8;
    sfxBus.connect(c.destination);

    // Gentle sunlit storybook echo send (soft filtered delay)
    const delay = c.createDelay(0.6);
    delay.delayTime.value = 0.28;
    const fb = c.createGain();
    fb.gain.value = 0.22;
    const echoFilter = c.createBiquadFilter();
    echoFilter.type = "lowpass";
    echoFilter.frequency.value = 1400;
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
    musicBus.gain.setTargetAtTime(music ? 0.65 : 0.0001, c.currentTime, 0.08);
  }
  if (effect && sfxBus) {
    playSfx(c, sfxBus, effect);
  }
}
