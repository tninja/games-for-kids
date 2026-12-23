// Civilization-style Era-Evolving Orchestral Web Audio BGM & Foley SFX engine.
// Calm, uplifting, study-friendly (~74 BPM, zero busy percussion, zero raw square beeps, zero TTS).
// Instruments: Concert Harp / Lute, Warm Chamber Strings & Cello Drone, Lyrical Flute with gentle vibrato,
// Noble French Horn swells, routed through a warm concert-hall dual-tap ambient space bus.

interface EraSuite {
  name: string;
  // Chord progression: 4 bars, each bar provides [bassHz, midHz, topHz]
  chords: Array<[number, number, number]>;
  // 16-beat lyrical flute/horn exploration melody (0 = breathing rest for calm spaciousness)
  melody: number[];
  // 4-step harp arpeggio pattern indices into [bass*2, mid, top, mid*2]
  harpOrder: number[];
  useHornAnswer: boolean;
}

// Concert pitch frequencies (Hz)
const N = {
  C2: 65.41, D2: 73.42, E2: 82.41, F2: 87.31, G2: 98.0, A2: 110.0, B2: 123.47,
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, Fs3: 185.0, G3: 196.0, A3: 220.0, Bb3: 233.08, B3: 246.94,
  C4: 261.63, Cs4: 277.18, D4: 293.66, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.0, A4: 440.0, Bb4: 466.16, B4: 493.88,
  C5: 523.25, Cs5: 554.37, D5: 587.33, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, A5: 880.0,
};

const ERA_SUITES: Record<number, EraSuite> = {
  // Era 1 (2016): Ancient Coastal Dawn — Pastoral F Major / Lydian (open, serene, new territory)
  1: {
    name: "Ancient Dawn (F Lydian)",
    chords: [
      [N.F2, N.C4, N.A4], // Fmaj
      [N.G2, N.D4, N.B4], // G/F Lydian lift
      [N.D2, N.A3, N.F4], // Dm7 warmth
      [N.C2, N.G3, N.E4], // Cmaj resolution
    ],
    melody: [
      N.F4, 0, N.A4, N.C5,
      N.D5, 0, N.C5, 0,
      N.A4, N.G4, N.F4, 0,
      N.G4, 0, N.E4, 0,
    ],
    harpOrder: [0, 1, 2, 1],
    useHornAnswer: false,
  },

  // Era 2 (2018-2019): Classical Expansion — Bright G Major Chamber Theme
  2: {
    name: "Classical Expansion (G Major)",
    chords: [
      [N.G2, N.D4, N.B4], // G
      [N.E2, N.B3, N.G4], // Em
      [N.C2, N.G3, N.E4], // C
      [N.D2, N.A3, N.Fs4], // D
    ],
    melody: [
      N.G4, N.B4, N.D5, 0,
      N.E5, 0, N.D5, N.B4,
      N.C5, 0, N.A4, N.G4,
      N.A4, 0, 0, 0,
    ],
    harpOrder: [0, 1, 2, 3],
    useHornAnswer: true,
  },

  // Era 3 (2020-2021): Age of Discovery — Noble D Major Horizon Suite
  3: {
    name: "Age of Discovery (D Major)",
    chords: [
      [N.D2, N.A3, N.Fs4], // D
      [N.G2, N.D4, N.B4], // G
      [N.B2, N.Fs3, N.D4], // Bm
      [N.A2, N.E4, N.Cs4], // A
    ],
    melody: [
      N.D4, 0, N.A4, N.B4,
      N.A4, N.Fs4, N.G4, 0,
      N.B4, 0, N.D5, N.Cs5,
      N.A4, 0, 0, 0,
    ],
    harpOrder: [0, 2, 1, 3],
    useHornAnswer: true,
  },

  // Era 4 (2022-2024): Enlightenment Citadel — Poised C Major / Lydian Orchestral Suite
  4: {
    name: "Enlightenment (C Lydian)",
    chords: [
      [N.C2, N.G3, N.E4], // C
      [N.G2, N.D4, N.B4], // G
      [N.A2, N.E4, N.C5], // Am
      [N.F2, N.C4, N.A4], // F
    ],
    melody: [
      N.E4, 0, N.G4, N.C5,
      N.B4, 0, N.G4, 0,
      N.A4, N.C5, N.E5, 0,
      N.D5, 0, N.C5, 0,
    ],
    harpOrder: [0, 1, 3, 2],
    useHornAnswer: true,
  },

  // Era 5 (2026): Modern Horizon — Luminous F Lydian Grand Serene Finale
  5: {
    name: "Modern Horizon (F Lydian Finale)",
    chords: [
      [N.F2, N.C4, N.A4], // Fmaj7
      [N.C2, N.G3, N.E4], // C
      [N.G2, N.D4, N.B4], // G (Lydian glow)
      [N.F2, N.C4, N.A4], // Fmaj7 home
    ],
    melody: [
      N.F4, 0, N.C5, N.B4,
      N.A4, 0, N.G4, 0,
      N.A4, N.B4, N.C5, N.E5,
      N.F5, 0, N.C5, 0,
    ],
    harpOrder: [0, 1, 2, 3],
    useHornAnswer: true,
  },
};

export class BioAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private hallBus: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private beatTimer: number | null = null;

  private musicVolume = 0.35;
  private sfxVolume = 0.65;
  private muted = false;
  private era = 1;
  private healthMood = 0.78;
  private beatIdx = 0;

  public configure(opts: { musicVolume: number; sfxVolume: number; muted: boolean }): void {
    this.musicVolume = Math.max(0, Math.min(1, opts.musicVolume));
    this.sfxVolume = Math.max(0, Math.min(1, opts.sfxVolume));
    this.muted = opts.muted;
    this.applyVolumes();
  }

  public setHealthMood(health01: number): void {
    this.healthMood = Math.max(0, Math.min(1, health01));
  }

  public setEra(era: number): void {
    this.era = Math.max(1, Math.min(5, Math.round(era)));
  }

  public unlock(): void {
    if (typeof window === "undefined") return;
    if (!this.ctx) {
      interface WebkitAudioWindow extends Window {
        AudioContext?: typeof AudioContext;
        webkitAudioContext?: typeof AudioContext;
      }
      const win: WebkitAudioWindow = window;
      const AudioCtor = win.AudioContext || win.webkitAudioContext;
      if (!AudioCtor) return;
      const ctx = new AudioCtor();
      this.ctx = ctx;

      this.masterGain = ctx.createGain();
      this.musicGain = ctx.createGain();
      this.sfxGain = ctx.createGain();

      // Warm concert-hall dual-tap damped ambient space bus (dry + soft stereo tail)
      this.hallBus = ctx.createGain();
      const delayL = ctx.createDelay(1.0);
      const delayR = ctx.createDelay(1.0);
      delayL.delayTime.value = 0.31;
      delayR.delayTime.value = 0.47;

      const damp = ctx.createBiquadFilter();
      damp.type = "lowpass";
      damp.frequency.value = 1080;

      const wetGain = ctx.createGain();
      wetGain.gain.value = 0.24;

      const fbGain = ctx.createGain();
      fbGain.gain.value = 0.22;

      this.hallBus.connect(this.musicGain); // Dry path
      this.hallBus.connect(delayL);
      this.hallBus.connect(delayR);
      delayL.connect(damp);
      delayR.connect(damp);
      damp.connect(wetGain);
      damp.connect(fbGain);
      fbGain.connect(delayL);
      wetGain.connect(this.musicGain);

      this.musicGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(ctx.destination);

      this.applyVolumes();
      this.startCivilizationScore();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
  }

  private applyVolumes(): void {
    if (!this.ctx || !this.masterGain || !this.musicGain || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.setTargetAtTime(this.muted ? 0.0001 : 1, now, 0.06);
    this.musicGain.gain.setTargetAtTime(this.musicVolume * 0.42, now, 0.12);
    this.sfxGain.gain.setTargetAtTime(this.sfxVolume * 0.55, now, 0.04);
  }

  // Warm concert harp / classical lute pluck
  private playHarpPluck(freq: number, startTime: number, peak = 0.11): void {
    if (!this.ctx || !this.hallBus) return;
    const osc = this.ctx.createOscillator();
    const over = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();
    const overGain = this.ctx.createGain();

    osc.type = "triangle";
    over.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);
    over.frequency.setValueAtTime(freq * 2, startTime);
    overGain.gain.setValueAtTime(0.26, startTime);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2200, startTime);
    filter.frequency.exponentialRampToValueAtTime(520, startTime + 1.8);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peak, startTime + 0.022);
    env.gain.exponentialRampToValueAtTime(0.0006, startTime + 2.3);

    osc.connect(filter);
    over.connect(overGain);
    overGain.connect(filter);
    filter.connect(env);
    env.connect(this.hallBus);

    osc.start(startTime);
    over.start(startTime);
    osc.stop(startTime + 2.4);
    over.stop(startTime + 2.4);
  }

  // Warm bowed chamber strings / cello chord pad (gentle detuned ensemble)
  private playStringChord(freqs: number[], startTime: number, duration: number, peak = 0.055): void {
    if (!this.ctx || !this.hallBus) return;
    for (const f of freqs) {
      for (const detuneCents of [-4, 4]) {
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const env = this.ctx.createGain();

        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(f, startTime);
        osc.detune.setValueAtTime(detuneCents, startTime);

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(480 + this.healthMood * 280, startTime);
        filter.Q.setValueAtTime(0.7, startTime);

        env.gain.setValueAtTime(0.0001, startTime);
        env.gain.linearRampToValueAtTime(peak / freqs.length, startTime + 0.95);
        env.gain.setValueAtTime(peak / freqs.length, startTime + Math.max(1.0, duration - 1.1));
        env.gain.exponentialRampToValueAtTime(0.0005, startTime + duration + 0.4);

        osc.connect(filter);
        filter.connect(env);
        env.connect(this.hallBus);

        osc.start(startTime);
        osc.stop(startTime + duration + 0.45);
      }
    }
  }

  // Lyrical wooden flute / chamber oboe melody with gentle delayed vibrato
  private playFluteNote(freq: number, startTime: number, duration: number, peak = 0.095): void {
    if (!this.ctx || !this.hallBus) return;
    const osc = this.ctx.createOscillator();
    const breath = this.ctx.createOscillator();
    const breathGain = this.ctx.createGain();
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = "sine";
    breath.type = "triangle";
    osc.frequency.setValueAtTime(freq, startTime);
    breath.frequency.setValueAtTime(freq * 2, startTime);
    breathGain.gain.setValueAtTime(0.12, startTime);

    // Subtle 4.6 Hz warm vibrato blooming after initial breath attack
    lfo.type = "sine";
    lfo.frequency.setValueAtTime(4.6, startTime);
    lfoGain.gain.setValueAtTime(0.001, startTime);
    lfoGain.gain.linearRampToValueAtTime(freq * 0.006, startTime + 0.35);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1750, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peak, startTime + 0.14);
    env.gain.setValueAtTime(peak * 0.86, startTime + Math.max(0.2, duration * 0.65));
    env.gain.exponentialRampToValueAtTime(0.0005, startTime + duration + 0.25);

    osc.connect(filter);
    breath.connect(breathGain);
    breathGain.connect(filter);
    filter.connect(env);
    env.connect(this.hallBus);

    osc.start(startTime);
    breath.start(startTime);
    lfo.start(startTime);
    osc.stop(startTime + duration + 0.3);
    breath.stop(startTime + duration + 0.3);
    lfo.stop(startTime + duration + 0.3);
  }

  // Noble warm French Horn counter-voice on phrase cadences
  private playHornSwell(freq: number, startTime: number, duration: number, peak = 0.07): void {
    if (!this.ctx || !this.hallBus) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(340, startTime);
    filter.frequency.linearRampToValueAtTime(680, startTime + duration * 0.45);
    filter.frequency.linearRampToValueAtTime(320, startTime + duration);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peak, startTime + 0.38);
    env.gain.exponentialRampToValueAtTime(0.0005, startTime + duration + 0.2);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.hallBus);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.25);
  }

  private startCivilizationScore(): void {
    if (this.beatTimer !== null || typeof window === "undefined") return;
    // Unhurried ~74 BPM (~810 ms per beat) — spacious, uplifting, study-friendly exploration score
    const beatMs = 810;

    const scheduleBeat = (): void => {
      if (!this.ctx || !this.hallBus || this.muted || this.ctx.state !== "running") return;
      const suite = ERA_SUITES[this.era] || ERA_SUITES[1];
      const step = this.beatIdx % 32; // 16 beats melody + 16 beats calm harp & strings interlude!
      const bar = Math.floor((step % 16) / 4);
      const beatInBar = step % 4;
      const chord = suite.chords[bar];
      const now = this.ctx.currentTime + 0.03;
      const barSec = (beatMs * 4) / 1000;

      // 1. Warm bowed chamber strings + cello bass on the downbeat of every 4-beat bar
      if (beatInBar === 0) {
        this.playStringChord([chord[0], chord[1], chord[2]], now, barSec, 0.068);
      }

      // 2. Delicate concert harp arpeggio on beats 0, 1, 2 (leaving beat 3 airy!)
      if (beatInBar < 3) {
        const harpPalette = [chord[0] * 2, chord[1], chord[2], chord[1] * 2];
        const noteHz = harpPalette[suite.harpOrder[beatInBar] % harpPalette.length];
        this.playHarpPluck(noteHz, now, beatInBar === 0 ? 0.1 : 0.072);
      }

      // 3. Lyrical flute melody during first 16 beats, then calm breathing interlude with soft horn answer!
      if (step < 16) {
        const melHz = suite.melody[step];
        if (melHz > 0) {
          const nextStep = step + 1 < 16 ? suite.melody[step + 1] : 0;
          const holdBeats = nextStep === 0 ? 1.85 : 0.95;
          this.playFluteNote(melHz, now, (holdBeats * beatMs) / 1000, 0.09);
        }
      } else if (suite.useHornAnswer && (step === 16 || step === 24)) {
        // Gentle noble French Horn phrase answering in the calm interlude
        this.playHornSwell(chord[1], now, (2.6 * beatMs) / 1000, 0.062);
      }

      this.beatIdx += 1;
    };

    scheduleBeat();
    this.beatTimer = window.setInterval(scheduleBeat, beatMs);
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType,
    gainPeak: number,
    delay = 0,
    endFreq?: number,
  ): void {
    if (!this.ctx || !this.sfxGain || this.muted) return;
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2100, now);
    filter.Q.setValueAtTime(1.1, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainPeak, now + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playInspect(): void {
    this.unlock();
    this.playTone(N.D5, 0.24, "sine", 0.19, 0);
    this.playTone(N.A5, 0.3, "triangle", 0.12, 0.06);
  }

  public playEdit(): void {
    this.unlock();
    this.playTone(N.A4, 0.16, "sine", 0.16, 0, N.C5);
    this.playTone(N.E5, 0.2, "triangle", 0.09, 0.04);
  }

  public playPrune(): void {
    this.unlock();
    this.playTone(N.Fs5, 0.12, "triangle", 0.15, 0, N.A4);
    this.playTone(N.C5, 0.22, "sine", 0.16, 0.07);
  }

  public playSentinel(): void {
    this.unlock();
    this.playTone(N.G4, 0.32, "sine", 0.16, 0);
    this.playTone(N.D5, 0.35, "triangle", 0.13, 0.06);
    this.playTone(N.G5, 0.42, "sine", 0.11, 0.12);
  }

  public playDataStep(): void {
    this.unlock();
    this.playTone(N.E4, 0.22, "sine", 0.15, 0);
    this.playTone(N.A4, 0.24, "sine", 0.14, 0.07);
    this.playTone(N.E5, 0.32, "triangle", 0.12, 0.14);
  }

  public playIntercept(): void {
    this.unlock();
    this.playTone(N.C5, 0.25, "sine", 0.16, 0);
    this.playTone(N.G5, 0.32, "triangle", 0.12, 0.05);
  }

  public playCorruption(): void {
    this.unlock();
    this.playTone(N.F3, 0.42, "triangle", 0.2, 0, N.D3);
    this.playTone(N.D3, 0.38, "sine", 0.16, 0.08, N.A2);
  }

  public playVictory(mastery: boolean): void {
    this.unlock();
    const notes = mastery
      ? [N.F4, N.A4, N.C5, N.E5, N.F5]
      : [N.F4, N.A4, N.C5, N.F5];
    for (let i = 0; i < notes.length; i += 1) {
      this.playTone(notes[i], 0.52, i % 2 === 0 ? "sine" : "triangle", 0.17, i * 0.09);
    }
  }

  // Classic Civilization-inspired noble Brass & Harp Technology Discovery chime!
  public playTechDiscovery(): void {
    this.unlock();
    const notes = [N.F4, N.C5, N.D5, N.F5, N.A5];
    for (let i = 0; i < notes.length; i += 1) {
      this.playTone(notes[i], 0.58, "triangle", 0.16, i * 0.075);
      this.playTone(notes[i] * 0.5, 0.62, "sine", 0.1, i * 0.075);
    }
  }

  // Majestic Civilization Wonder Built orchestral chord flourish!
  public playWonderBuilt(): void {
    this.unlock();
    const notes = [N.C4, N.G4, N.C5, N.E5, N.G5, N.A5];
    for (let i = 0; i < notes.length; i += 1) {
      this.playTone(notes[i], 0.8, i % 2 === 0 ? "triangle" : "sine", 0.16, i * 0.1);
    }
  }

  public dispose(): void {
    if (this.beatTimer !== null && typeof window !== "undefined") {
      window.clearInterval(this.beatTimer);
      this.beatTimer = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
