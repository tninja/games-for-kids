import type { Mix } from "../../pokemon_fight/ts/music";
import type { FpsArenaGame } from "./game";

export type { Mix };
export const defaultMix: Mix = { music: 52, effects: 84, ambience: 28 };

type MusicTheme = "club" | "meadow" | "woods" | "quarry" | "boss" | "victory" | "retry";

interface TrackSpec {
  bpm: number;
  leadWave: OscillatorType;
  bassWave: OscillatorType;
  padChords: readonly (readonly number[])[];   // 4 bars, MIDI notes per chord
  bassPattern: readonly number[];             // 32 eighth-note steps (MIDI or 0 rest)
  melody: readonly number[];                  // 32 eighth-note steps (MIDI or 0 rest)
  arpOffsets: readonly number[];              // Semitone offsets from chord root
  loop: boolean;
}

const midiHz = (midi: number): number => 440 * 2 ** ((midi - 69) / 12);

// Rich multi-bar themes with distinct harmonic moods per stage & battle phase.
const TRACKS: Record<MusicTheme, TrackSpec> = {
  club: {
    bpm: 108,
    leadWave: "triangle",
    bassWave: "triangle",
    padChords: [
      [60, 64, 67, 71], // Cmaj7
      [57, 60, 64, 67], // Am7
      [53, 57, 60, 64], // Fmaj7
      [55, 59, 62, 67]  // G6
    ],
    bassPattern: [
      48,0,0,48, 0,48,55,0,  45,0,0,45, 0,45,52,0,
      41,0,0,41, 0,41,48,0,  43,0,47,0, 50,0,43,0
    ],
    melody: [
      76,0,79,84, 0,83,79,0,  76,0,72,76, 79,0,0,0,
      77,0,76,72, 0,74,76,0,  74,0,71,74, 79,0,74,0
    ],
    arpOffsets: [0, 7, 12, 16],
    loop: true
  },
  meadow: {
    bpm: 128,
    leadWave: "sawtooth",
    bassWave: "sawtooth",
    padChords: [
      [60, 64, 67, 72], // C
      [55, 59, 62, 67], // G
      [57, 60, 64, 69], // Am
      [53, 57, 60, 65]  // F
    ],
    bassPattern: [
      48,48,0,48, 55,0,48,50,  43,43,0,43, 50,0,47,43,
      45,45,0,45, 52,0,48,45,  41,41,0,41, 48,0,43,47
    ],
    melody: [
      72,0,76,79, 84,0,79,76,  74,0,79,83, 0,79,74,0,
      72,0,76,81, 84,0,81,76,  77,0,76,74, 79,0,74,0
    ],
    arpOffsets: [0, 4, 7, 12, 16, 12, 7, 4],
    loop: true
  },
  woods: {
    bpm: 118,
    leadWave: "triangle",
    bassWave: "sawtooth",
    padChords: [
      [57, 62, 65, 69], // Dm
      [55, 60, 64, 67], // C/G
      [53, 58, 62, 65], // Bbmaj7
      [57, 61, 64, 69]  // A
    ],
    bassPattern: [
      38,0,45,38, 0,38,45,41,  36,0,43,36, 0,36,43,40,
      34,0,41,34, 0,34,41,38,  33,0,40,33, 45,0,40,37
    ],
    melody: [
      74,0,77,81, 0,79,77,74,  72,0,76,79, 0,76,72,0,
      70,0,74,77, 81,0,77,74,  73,0,76,81, 0,79,76,0
    ],
    arpOffsets: [0, 3, 7, 10, 12, 10, 7, 3],
    loop: true
  },
  quarry: {
    bpm: 136,
    leadWave: "sawtooth",
    bassWave: "sawtooth",
    padChords: [
      [52, 59, 64, 67], // Em
      [55, 62, 67, 71], // G
      [57, 64, 69, 72], // Am
      [59, 63, 66, 71]  // B7
    ],
    bassPattern: [
      40,40,0,40, 47,40,43,40,  43,43,0,43, 50,43,47,43,
      45,45,0,45, 52,45,48,45,  47,47,0,47, 54,47,51,47
    ],
    melody: [
      76,0,79,83, 0,83,79,76,  79,0,83,86, 0,83,79,0,
      81,0,84,88, 0,84,81,79,  78,0,81,83, 86,0,83,78
    ],
    arpOffsets: [0, 7, 12, 15, 19, 15, 12, 7],
    loop: true
  },
  boss: {
    bpm: 150,
    leadWave: "sawtooth",
    bassWave: "sawtooth",
    padChords: [
      [57, 60, 64, 69], // Am
      [53, 57, 60, 65], // F
      [50, 53, 57, 62], // Dm
      [52, 56, 59, 64]  // E
    ],
    bassPattern: [
      45,45,57,45, 45,57,48,45,  41,41,53,41, 41,53,45,41,
      38,38,50,38, 38,50,41,38,  40,40,52,40, 44,47,52,40
    ],
    melody: [
      81,0,81,84, 88,0,84,81,  89,0,88,84, 81,0,76,0,
      86,0,86,89, 93,0,89,86,  88,0,83,80, 83,88,92,0
    ],
    arpOffsets: [0, 7, 12, 15, 12, 7, 12, 19],
    loop: true
  },
  victory: {
    bpm: 132,
    leadWave: "triangle",
    bassWave: "triangle",
    padChords: [
      [60, 64, 67, 72],
      [53, 57, 60, 65],
      [55, 59, 62, 67],
      [60, 64, 67, 74]
    ],
    bassPattern: [
      48,0,55,0, 48,0,55,0,  41,0,48,0, 43,0,50,0,
      48,0,0,0, 0,0,0,0,     0,0,0,0, 0,0,0,0
    ],
    melody: [
      72,76,79,84, 0,83,84,0,  81,0,84,86, 88,0,86,83,
      84,0,0,0, 0,0,0,0,       0,0,0,0, 0,0,0,0
    ],
    arpOffsets: [0, 4, 7, 12],
    loop: false
  },
  retry: {
    bpm: 96,
    leadWave: "triangle",
    bassWave: "triangle",
    padChords: [
      [57, 60, 64, 67],
      [53, 57, 60, 64],
      [55, 59, 62, 67],
      [60, 64, 67, 72]
    ],
    bassPattern: [
      45,0,0,0, 41,0,0,0,  43,0,0,0, 48,0,0,0,
      0,0,0,0, 0,0,0,0,    0,0,0,0, 0,0,0,0
    ],
    melody: [
      72,0,71,0, 69,0,67,0,  71,0,74,0, 72,0,0,0,
      0,0,0,0, 0,0,0,0,      0,0,0,0, 0,0,0,0
    ],
    arpOffsets: [0, 4, 7, 12],
    loop: false
  }
};

function themeFor(game: FpsArenaGame | null): MusicTheme {
  if (!game || game.phase === "practice") return "club";
  if (game.phase === "won") return "victory";
  if (game.phase === "lost") return "retry";
  if (game.bossArrived) return "boss";
  if (game.level.theme === "woods") return "woods";
  if (game.level.theme === "quarry") return "quarry";
  return "meadow";
}

function makeNoiseBuffer(ctx: AudioContext, seconds = 1.2): AudioBuffer {
  const len = Math.ceil(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  }
  return buf;
}

function makeAmbienceLoop(ctx: AudioContext, theme: "meadow" | "woods" | "quarry"): AudioBuffer {
  const rate = ctx.sampleRate;
  const seconds = 4;
  const len = rate * seconds;
  const buf = ctx.createBuffer(2, len, rate);

  for (let ch = 0; ch < 2; ch++) {
    const out = buf.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / rate;
      const white = Math.random() * 2 - 1;
      const cutoff = theme === "quarry" ? 0.018 : theme === "woods" ? 0.032 : 0.055;
      lp += (white - lp) * cutoff;
      const swell = 0.65 + 0.35 * Math.sin((t / seconds) * Math.PI * 2 + ch * 1.1);
      let sample = lp * swell * (theme === "quarry" ? 0.45 : 0.32);

      if (theme === "woods") {
        // Subtle nocturnal cricket shimmer + soft forest air
        const pulse = Math.max(0, Math.sin(t * 22 * Math.PI)) * Math.max(0, Math.sin(t * 1.5 * Math.PI + ch));
        sample += Math.sin(t * 4250 * Math.PI * 2) * pulse * 0.018;
      } else if (theme === "quarry") {
        // Resonant crystal cavern hum
        sample += (Math.sin(t * 110 * Math.PI * 2) * 0.03 + Math.sin(t * 330 * Math.PI * 2) * 0.012) * swell;
      } else {
        // Gentle sunlit meadow breeze shimmer
        const chirpEnv = Math.exp(-(((t + ch * 1.7) % 2.0) * 14));
        const chirpFreq = 1950 + Math.sin(t * 48) * 280;
        sample += Math.sin(t * chirpFreq * Math.PI * 2) * chirpEnv * 0.016;
      }
      out[i] = sample;
    }
  }
  return buf;
}

export class FpsSoundtrack {
  private readonly musicBus: GainNode;
  private readonly ambienceBus: GainNode;
  private readonly noise: AudioBuffer;
  private theme?: MusicTheme;
  private step = 0;
  private nextNote = 0;
  private duckUntil = 0;
  private musicLevel = -1;
  private ambienceLevel = -1;
  private activeNodes = new Set<AudioScheduledSourceNode>();

  private habitat?: "meadow" | "woods" | "quarry";
  private ambienceLoop?: AudioBufferSourceNode;

  constructor(
    private readonly ctx: AudioContext,
    private readonly dryDest: AudioNode,
    private readonly reverbSend: AudioNode
  ) {
    this.musicBus = ctx.createGain();
    this.musicBus.gain.value = 0;
    this.musicBus.connect(this.dryDest);

    this.ambienceBus = ctx.createGain();
    this.ambienceBus.gain.value = 0;
    this.ambienceBus.connect(this.dryDest);

    this.noise = makeNoiseBuffer(ctx, 1.0);
  }

  duck(seconds = 0.55): void {
    this.duckUntil = Math.max(this.duckUntil, this.ctx.currentTime + seconds);
  }

  stop(reset = true): void {
    this.stopMusic();
    this.stopAmbience();
    this.duckUntil = 0;
    if (reset) {
      this.theme = undefined;
      this.step = 0;
    }
  }

  private stopMusic(): void {
    this.nextNote = 0;
    for (const node of this.activeNodes) {
      try { node.stop(); } catch { /* Already ended. */ }
    }
    this.activeNodes.clear();
  }

  private stopAmbience(): void {
    if (!this.ambienceLoop) return;
    try { this.ambienceLoop.stop(); } catch { /* Already ended. */ }
    this.ambienceLoop.disconnect();
    this.ambienceLoop = undefined;
    this.habitat = undefined;
  }

  private track(node: AudioScheduledSourceNode, end: number, cleanup: AudioNode[]): void {
    this.activeNodes.add(node);
    node.onended = () => {
      this.activeNodes.delete(node);
      for (const n of cleanup) {
        try { n.disconnect(); } catch { /* Ignore. */ }
      }
    };
    node.stop(end);
  }

  private scheduleKick(time: number, vol: number): void {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(145, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.14);
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(vol, time + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.22);
    osc.connect(gain);
    gain.connect(this.musicBus);
    osc.start(time);
    this.track(osc, time + 0.24, [osc, gain]);
  }

  private scheduleSnare(time: number, vol: number): void {
    // Crisp filtered noise burst + body tone
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.setValueAtTime(1100, time);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(vol * 0.85, time + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.15);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicBus);
    src.start(time);
    this.track(src, time + 0.17, [src, filter, gain]);

    const body = this.ctx.createOscillator();
    const bodyGain = this.ctx.createGain();
    body.type = "triangle";
    body.frequency.setValueAtTime(210, time);
    body.frequency.exponentialRampToValueAtTime(120, time + 0.08);
    bodyGain.gain.setValueAtTime(vol * 0.55, time);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.09);
    body.connect(bodyGain);
    bodyGain.connect(this.musicBus);
    body.start(time);
    this.track(body, time + 0.1, [body, bodyGain]);
  }

  private scheduleHat(time: number, vol: number, open = false): void {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.setValueAtTime(6800, time);
    const gain = this.ctx.createGain();
    const dur = open ? 0.14 : 0.045;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(vol, time + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicBus);
    src.start(time);
    this.track(src, time + dur + 0.02, [src, filter, gain]);
  }

  private scheduleBass(time: number, midi: number, dur: number, wave: OscillatorType, vol: number): void {
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(midiHz(midi), time);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(920, time);
    filter.frequency.exponentialRampToValueAtTime(240, time + dur);
    filter.Q.value = 3.2;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(vol, time + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicBus);
    osc.start(time);
    this.track(osc, time + dur + 0.02, [osc, filter, gain]);
  }

  private schedulePadChord(time: number, chord: readonly number[], dur: number, vol: number): void {
    for (let i = 0; i < chord.length; i++) {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const pan = this.ctx.createStereoPanner();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(midiHz(chord[i]), time);
      osc.detune.setValueAtTime((i % 2 === 0 ? -6 : 6), time);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1150, time);
      pan.pan.setValueAtTime(((i / Math.max(1, chord.length - 1)) - 0.5) * 0.7, time);
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(vol, time + Math.min(0.28, dur * 0.25));
      gain.gain.setValueAtTime(vol * 0.85, time + dur * 0.72);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);
      osc.connect(filter);
      filter.connect(pan);
      pan.connect(gain);
      gain.connect(this.musicBus);
      gain.connect(this.reverbSend);
      osc.start(time);
      this.track(osc, time + dur + 0.04, [osc, filter, pan, gain]);
    }
  }

  private scheduleLead(time: number, midi: number, dur: number, wave: OscillatorType, vol: number, shimmer = false): void {
    // Dual slightly detuned oscillators through resonant lowpass + reverb send for lush synth lead
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(shimmer ? 3800 : 2500, time);
    filter.frequency.exponentialRampToValueAtTime(1100, time + dur);
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(vol, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    filter.connect(gain);
    gain.connect(this.musicBus);
    gain.connect(this.reverbSend);

    const detunes = shimmer ? [-8, 8] : [-5, 5];
    for (const dt of detunes) {
      const osc = this.ctx.createOscillator();
      osc.type = wave;
      osc.frequency.setValueAtTime(midiHz(midi), time);
      osc.detune.setValueAtTime(dt, time);
      osc.connect(filter);
      osc.start(time);
      this.track(osc, time + dur + 0.03, [osc, filter, gain]);
    }
  }

  private scheduleStep(track: TrackSpec, step: number, time: number, intensity: number, stepDur: number): void {
    const bar = Math.floor(step / 8) % track.padChords.length;
    const beatInBar = step % 8;
    const chord = track.padChords[bar];

    // 1. Warm Stereo Pad Chord on bar downbeat
    if (beatInBar === 0) {
      this.schedulePadChord(time, chord, stepDur * 7.8, 0.045);
    }

    // 2. Punchy Bassline
    const bassMidi = track.bassPattern[step % track.bassPattern.length];
    if (bassMidi > 0) {
      this.scheduleBass(time, bassMidi, stepDur * 0.92, track.bassWave, 0.14);
    }

    // 3. Expressive Lead Melody
    const leadMidi = track.melody[step % track.melody.length];
    if (leadMidi > 0) {
      this.scheduleLead(time, leadMidi, stepDur * 1.75, track.leadWave, 0.082, intensity >= 2);
      // Octave sparkle harmony during intense Boss Phase 2 or Evolution
      if (intensity >= 2 && beatInBar % 2 === 0) {
        this.scheduleLead(time, leadMidi + 12, stepDur * 1.1, "sine", 0.035, true);
      }
    }

    // 4. Sparkling Arpeggio Layer (active in Round 2+, Boss, or Club)
    if (intensity >= 1 && track.loop) {
      const arpNote = chord[0] + 12 + track.arpOffsets[step % track.arpOffsets.length];
      this.scheduleLead(time, arpNote, stepDur * 0.65, "triangle", 0.032, true);
    }

    // 5. Crisp Multi-Piece Drum Kit
    if (track.loop && this.theme !== "club") {
      if (beatInBar === 0 || beatInBar === 4 || (intensity >= 2 && beatInBar === 6)) {
        this.scheduleKick(time, intensity >= 2 ? 0.24 : 0.2);
      }
      if (beatInBar === 2 || beatInBar === 6) {
        this.scheduleSnare(time, intensity >= 1 ? 0.12 : 0.09);
      }
      if (intensity >= 1 || beatInBar % 2 === 1) {
        this.scheduleHat(time, 0.045, beatInBar === 7);
      }
    } else if (this.theme === "club") {
      if (beatInBar === 0 || beatInBar === 4) this.scheduleKick(time, 0.12);
      if (beatInBar === 2 || beatInBar === 6) this.scheduleHat(time, 0.028);
    }
  }

  update(game: FpsArenaGame | null, mix: Mix): void {
    const theme = themeFor(game);
    const habitat: "meadow" | "woods" | "quarry" | undefined =
      game?.phase === "playing" && !game.evolution.intro
        ? (game.level.theme === "woods" ? "woods" : game.level.theme === "quarry" ? "quarry" : "meadow")
        : undefined;

    if (theme !== this.theme) {
      this.stopMusic();
      this.theme = theme;
      this.step = 0;
    }

    // Manage textured stereo habitat ambience loop
    if (!habitat || !mix.ambience || habitat !== this.habitat) {
      this.stopAmbience();
    }
    if (habitat && mix.ambience && !this.ambienceLoop) {
      this.habitat = habitat;
      const src = this.ctx.createBufferSource();
      src.buffer = makeAmbienceLoop(this.ctx, habitat);
      src.loop = true;
      src.connect(this.ambienceBus);
      src.start();
      this.ambienceLoop = src;
    }

    const now = this.ctx.currentTime;
    const warning = Boolean(game?.hazards.some(h => !h.fired && h.wait < 0.65));
    const duck = warning || now < this.duckUntil ? 0.42 : 1;
    const soft = game?.phase === "upgrade" || game?.phase === "practice" || Boolean(game?.evolution.intro);
    const targetMusic = (mix.music / 100) * 0.58 * duck * (soft ? 0.42 : 1);
    const targetAmbience = (mix.ambience / 100) * 0.36 * duck;

    if (Math.abs(targetMusic - this.musicLevel) > 0.002) {
      this.musicBus.gain.setTargetAtTime(targetMusic, now, targetMusic < this.musicLevel ? 0.03 : 0.14);
      this.musicLevel = targetMusic;
    }
    if (Math.abs(targetAmbience - this.ambienceLevel) > 0.002) {
      this.ambienceBus.gain.setTargetAtTime(targetAmbience, now, 0.08);
      this.ambienceLevel = targetAmbience;
    }

    if (!mix.music) {
      if (this.nextNote) this.stopMusic();
      return;
    }

    const track = TRACKS[theme];
    const stepDur = 30 / track.bpm; // Eighth-note duration
    if (this.nextNote < now || !this.nextNote) {
      this.nextNote = now + (this.step === 0 && (theme === "boss" || theme === "victory" || theme === "retry") ? 0.25 : 0.03);
    }

    while (this.nextNote < now + 0.14) {
      if (this.step >= track.melody.length) {
        if (!track.loop) return;
        this.step = 0;
      }
      const intensity = soft || !game || game.phase !== "playing"
        ? 0
        : game.bossEnraged || game.evolution.active > 0
          ? 2
          : game.elapsed >= 45 || game.bossArrived
            ? 1
            : 0;
      this.scheduleStep(track, this.step++, this.nextNote, intensity, stepDur);
      this.nextNote += stepDur;
    }
  }
}
