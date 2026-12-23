// Multi-layered foley SFX + sunlit F-Lydian / F-Major "Exploring New Territory" soundtrack.

export type SfxKind =
  | "gear_slot"
  | "parchment_seal"
  | "gate_pass"
  | "anvil_strike"
  | "chaos_breach"
  | "forensic_solved"
  | "deploy_fanfare"
  | "step_tick";

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}

const midiToHz = (midi: number): number => 440 * 2 ** ((midi - 69) / 12);

// 8-bar (64 eighth-note steps) calm, sunlit F-Lydian / F-Major study & discovery theme.
// Gentle 76 BPM pace with open rests so you can read and think comfortably while exploring.
export const EXPLORATION_SCORE = {
  bpm: 76,
  chords: [
    [53, 57, 60, 64], // Bar 0: Fmaj7  (F3 A3 C4 E4)
    [53, 55, 59, 62], // Bar 1: G/F    (F3 G3 B3 D4 — Lydian sunlit horizon!)
    [57, 60, 64, 67], // Bar 2: Am7    (A3 C4 E4 G4)
    [60, 62, 64, 67], // Bar 3: Cadd9  (C4 D4 E4 G4)
    [58, 62, 65, 69], // Bar 4: Bbmaj7 (Bb3 D4 F4 A4 — warm swell)
    [57, 60, 64, 67], // Bar 5: Am7    (A3 C4 E4 G4)
    [55, 58, 62, 65], // Bar 6: Gm7    (G3 Bb3 D4 F4)
    [60, 65, 67, 64], // Bar 7: Csus4 -> C (C4 F4 G4 E4 — soft turnaround)
  ],
  // Sparse, warm acoustic bass roots (only on beat 1 & soft beat 3)
  bass: [
    41, 0, 0, 0, 48, 0, 0, 0, // Bar 0 (F)
    41, 0, 0, 0, 47, 0, 0, 0, // Bar 1 (F -> B)
    45, 0, 0, 0, 52, 0, 0, 0, // Bar 2 (Am7)
    48, 0, 0, 0, 52, 0, 0, 0, // Bar 3 (C)
    46, 0, 0, 0, 53, 0, 0, 0, // Bar 4 (Bb)
    45, 0, 0, 0, 52, 0, 0, 0, // Bar 5 (Am7)
    43, 0, 0, 0, 50, 0, 0, 0, // Bar 6 (Gm7)
    48, 0, 0, 0, 55, 0, 0, 0, // Bar 7 (C)
  ],
  // Lyrical, spacious felt-piano melody with generous breathing space (24 graceful notes over 8 bars)
  melody: [
    72, 0, 0, 69, 76, 0, 0, 0, // Bar 0: C5 ... A4 E5 ...
    74, 0, 0, 71, 79, 0, 0, 0, // Bar 1: D5 ... B4 G5 ... (soft Lydian discovery!)
    76, 0, 0, 74, 72, 0, 0, 0, // Bar 2: E5 ... D5 C5 ...
    74, 0, 72, 0, 0, 0, 0, 0,  // Bar 3: D5 - C5 (long calm breath)
    74, 0, 0, 77, 81, 0, 0, 0, // Bar 4: D5 ... F5 A5 ...
    79, 0, 0, 76, 72, 0, 0, 0, // Bar 5: G5 ... E5 C5 ...
    74, 0, 0, 77, 79, 0, 0, 0, // Bar 6: D5 ... F5 G5 ...
    76, 0, 0, 74, 0, 0, 0, 0,  // Bar 7: E5 ... D5 (soft pause before loop)
  ],
  // Gentle quarter-note harp pluck indices (0, 2, 4, 6 only)
  arpPattern: [0, 1, 2, 3, 2, 3, 1, 2] as const,
} as const;

export class FoundrySoundscape {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private bgmBus: GainNode | null = null;
  private echoSend: GainNode | null = null;
  private sfxEnabled = true;
  private bgmEnabled = false;
  private alertMood = false;
  private bgmTimer = 0;
  private bgmStep = 0;

  public setEnabled(enabled: boolean): void {
    this.sfxEnabled = enabled;
  }

  public setBgmEnabled(enabled: boolean): void {
    this.bgmEnabled = enabled;
    if (enabled) {
      this.startAmbient();
    } else {
      this.stopAmbient();
    }
  }

  public setMood(alert: boolean): void {
    this.alertMood = alert;
  }

  public isEnabled(): boolean {
    return this.sfxEnabled;
  }

  public isBgmEnabled(): boolean {
    return this.bgmEnabled;
  }

  private ensureContext(allowBgmOnly = false): AudioContext | null {
    if ((!this.sfxEnabled && !allowBgmOnly) || typeof window === "undefined") return null;
    if (allowBgmOnly && !this.bgmEnabled) return null;
    const AudioCtor = window.AudioContext ?? window.webkitAudioContext;
    if (!AudioCtor) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtor();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    if (!this.noiseBuffer) {
      const len = Math.floor(this.ctx.sampleRate * 0.6);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      let s = 0x13579bdf;
      for (let i = 0; i < len; i++) {
        s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
        data[i] = (s / 2147483648 - 1) * 0.85;
      }
      this.noiseBuffer = buf;
    }
    if (!this.bgmBus) {
      // Quiet, warm study-friendly music bus + velvety echo send
      const bus = this.ctx.createGain();
      bus.gain.setValueAtTime(0.42, this.ctx.currentTime);
      bus.connect(this.ctx.destination);
      this.bgmBus = bus;

      const send = this.ctx.createGain();
      send.gain.setValueAtTime(0.24, this.ctx.currentTime);
      const delay = this.ctx.createDelay(1.0);
      delay.delayTime.setValueAtTime(0.56, this.ctx.currentTime); // relaxed open-air echo
      const damp = this.ctx.createBiquadFilter();
      damp.type = "lowpass";
      damp.frequency.setValueAtTime(1350, this.ctx.currentTime);
      const fb = this.ctx.createGain();
      fb.gain.setValueAtTime(0.26, this.ctx.currentTime);

      send.connect(delay);
      delay.connect(damp);
      damp.connect(bus);
      damp.connect(fb);
      fb.connect(delay);
      this.echoSend = send;
    }
    return this.ctx;
  }

  private playNoiseBurst(
    ctx: AudioContext,
    when: number,
    duration: number,
    filterType: BiquadFilterType,
    freq: number,
    q: number,
    gainPeak: number,
    dest?: AudioNode,
  ): void {
    if (!this.noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(freq, when);
    filter.Q.setValueAtTime(q, when);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.linearRampToValueAtTime(gainPeak, when + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(dest ?? ctx.destination);
    src.start(when);
    src.stop(when + duration + 0.02);
  }

  private playHarmonicTone(
    ctx: AudioContext,
    when: number,
    duration: number,
    baseHz: number,
    partials: readonly { ratio: number; weight: number; type: OscillatorType; detune?: number }[],
    cutoffHz: number,
    peakGain: number,
    options?: { attack?: number; dest?: AudioNode; sendEcho?: boolean },
  ): void {
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(cutoffHz, when);
    filter.frequency.exponentialRampToValueAtTime(Math.max(220, cutoffHz * 0.42), when + duration);

    const attack = options?.attack ?? 0.014;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, when);
    master.gain.linearRampToValueAtTime(peakGain, when + attack);
    master.gain.exponentialRampToValueAtTime(0.0001, when + duration);

    filter.connect(master);
    const out = options?.dest ?? ctx.destination;
    master.connect(out);
    if (options?.sendEcho && this.echoSend) {
      master.connect(this.echoSend);
    }

    for (const p of partials) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = p.type;
      osc.frequency.setValueAtTime(baseHz * p.ratio, when);
      if (p.detune) osc.detune.setValueAtTime(p.detune, when);
      g.gain.setValueAtTime(p.weight, when);
      osc.connect(g);
      g.connect(filter);
      osc.start(when);
      osc.stop(when + duration + 0.03);
    }
  }

  public play(kind: SfxKind): void {
    const ctx = this.ensureContext(false);
    if (!ctx) return;
    const now = ctx.currentTime;

    switch (kind) {
      case "gear_slot": {
        this.playNoiseBurst(ctx, now, 0.055, "bandpass", 1450, 4.5, 0.14);
        this.playHarmonicTone(
          ctx,
          now,
          0.09,
          261.63,
          [
            { ratio: 1, weight: 0.6, type: "triangle" },
            { ratio: 2.0, weight: 0.3, type: "sine" },
          ],
          1900,
          0.1,
        );
        break;
      }
      case "parchment_seal": {
        this.playNoiseBurst(ctx, now, 0.12, "lowpass", 660, 1.2, 0.18);
        this.playHarmonicTone(
          ctx,
          now,
          0.16,
          174.61,
          [
            { ratio: 1, weight: 0.75, type: "sine" },
            { ratio: 1.5, weight: 0.3, type: "triangle" },
          ],
          700,
          0.14,
        );
        break;
      }
      case "step_tick": {
        this.playNoiseBurst(ctx, now, 0.03, "bandpass", 2400, 6.5, 0.075);
        break;
      }
      case "anvil_strike": {
        this.playHarmonicTone(
          ctx,
          now,
          0.38,
          523.25,
          [
            { ratio: 1, weight: 0.55, type: "triangle" },
            { ratio: 2.0, weight: 0.3, type: "sine" },
            { ratio: 3.0, weight: 0.16, type: "sine" },
          ],
          3600,
          0.13,
        );
        this.playNoiseBurst(ctx, now + 0.025, 0.2, "highpass", 2800, 1.4, 0.075);
        break;
      }
      case "gate_pass": {
        // Sparkling F-major rising chime
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((hz, idx) => {
          this.playHarmonicTone(
            ctx,
            now + idx * 0.055,
            0.48,
            hz,
            [
              { ratio: 1, weight: 0.65, type: "sine" },
              { ratio: 2, weight: 0.24, type: "triangle" },
            ],
            4400,
            0.11,
          );
        });
        break;
      }
      case "forensic_solved": {
        // Joyful discovery chord (Fmaj9)
        const chord = [349.23, 440.0, 523.25, 659.25, 783.99];
        chord.forEach((hz, idx) => {
          this.playHarmonicTone(
            ctx,
            now + idx * 0.045,
            0.62,
            hz,
            [
              { ratio: 1, weight: 0.6, type: "triangle" },
              { ratio: 2, weight: 0.25, type: "sine" },
            ],
            3600,
            0.1,
          );
        });
        break;
      }
      case "chaos_breach": {
        // Soft alert brass knock (clear warning without being jarring)
        this.playNoiseBurst(ctx, now, 0.26, "bandpass", 820, 1.8, 0.16);
        const warning = [220.0, 261.63, 311.13];
        warning.forEach((hz) => {
          this.playHarmonicTone(
            ctx,
            now + 0.015,
            0.42,
            hz,
            [
              { ratio: 1, weight: 0.52, type: "triangle" },
              { ratio: 1.5, weight: 0.25, type: "sine" },
            ],
            960,
            0.085,
          );
        });
        break;
      }
      case "deploy_fanfare": {
        // Triumphant adventure fanfare (F -> G -> A -> C -> F)
        const phrase = [349.23, 392.0, 440.0, 523.25, 698.46];
        phrase.forEach((hz, idx) => {
          this.playHarmonicTone(
            ctx,
            now + idx * 0.075,
            0.78,
            hz,
            [
              { ratio: 1, weight: 0.58, type: "triangle" },
              { ratio: 2, weight: 0.28, type: "sine" },
              { ratio: 3, weight: 0.12, type: "sine" },
            ],
            4200,
            0.12,
          );
        });
        break;
      }
      default:
        break;
    }
  }

  private playBgmStep(): void {
    if (!this.bgmEnabled || document.hidden) return;
    const ctx = this.ensureContext(true);
    if (!ctx || !this.bgmBus) return;

    const step = this.bgmStep % 64;
    const bar = Math.floor(step / 8);
    const beatInBar = step % 8;
    const chord = EXPLORATION_SCORE.chords[bar];
    const now = ctx.currentTime + 0.02;

    // 1. Ultra-soft warm air pad on bar downbeat (slow fade-in, velvety low-pass)
    if (beatInBar === 0) {
      const padVoicing = [chord[0], chord[1], chord[2]];
      for (const midi of padVoicing) {
        this.playHarmonicTone(
          ctx,
          now,
          3.4,
          midiToHz(midi),
          [
            { ratio: 1, weight: 0.78, type: "sine", detune: -3 },
            { ratio: 1, weight: 0.22, type: "sine", detune: 3 },
          ],
          820,
          0.022,
          { attack: 0.45, dest: this.bgmBus },
        );
      }
    }

    // 2. Gentle warm bass pulse (grounding without thumping)
    const bassMidi = EXPLORATION_SCORE.bass[step];
    if (bassMidi > 0) {
      this.playHarmonicTone(
        ctx,
        now,
        1.1,
        midiToHz(bassMidi),
        [
          { ratio: 1, weight: 0.85, type: "sine" },
          { ratio: 2, weight: 0.12, type: "triangle" },
        ],
        480,
        0.044,
        { attack: 0.04, dest: this.bgmBus },
      );
    }

    // 3. Soft quarter-note harp pluck ONLY on even steps (0, 2, 4, 6) for unhurried calm
    if (beatInBar % 2 === 0) {
      const arpIdx = EXPLORATION_SCORE.arpPattern[beatInBar];
      const arpMidi = chord[arpIdx];
      this.playHarmonicTone(
        ctx,
        now,
        0.85,
        midiToHz(arpMidi),
        [
          { ratio: 1, weight: 0.84, type: "sine" },
          { ratio: 2, weight: 0.12, type: "sine" },
        ],
        this.alertMood ? 1350 : 1200,
        0.022,
        { attack: 0.024, dest: this.bgmBus, sendEcho: true },
      );
    }

    // 4. Tender felt-piano / soft flute melody (warm, smooth, study-friendly)
    const melMidi = EXPLORATION_SCORE.melody[step];
    if (melMidi > 0) {
      this.playHarmonicTone(
        ctx,
        now,
        1.35,
        midiToHz(melMidi),
        [
          { ratio: 1, weight: 0.82, type: "sine", detune: -2 },
          { ratio: 1, weight: 0.18, type: "triangle", detune: 2 },
        ],
        1450,
        0.036,
        { attack: 0.05, dest: this.bgmBus, sendEcho: true },
      );
    }

    this.bgmStep = (step + 1) % 64;
  }

  public startAmbient(): void {
    if (this.bgmTimer || !this.bgmEnabled || typeof window === "undefined") return;
    const ctx = this.ensureContext(true);
    if (ctx && this.bgmBus) {
      this.bgmBus.gain.cancelScheduledValues(ctx.currentTime);
      this.bgmBus.gain.setValueAtTime(0.001, ctx.currentTime);
      this.bgmBus.gain.linearRampToValueAtTime(0.42, ctx.currentTime + 0.6);
    }
    // Calm 76 BPM eighth-note grid (~395 ms) — soft, spacious study atmosphere
    const stepMs = Math.round((60 / EXPLORATION_SCORE.bpm / 2) * 1000);
    this.playBgmStep();
    this.bgmTimer = window.setInterval(() => {
      this.playBgmStep();
    }, stepMs);
  }

  public stopAmbient(): void {
    if (this.bgmTimer && typeof window !== "undefined") {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = 0;
    }
    if (this.ctx && this.bgmBus) {
      const now = this.ctx.currentTime;
      this.bgmBus.gain.cancelScheduledValues(now);
      this.bgmBus.gain.setValueAtTime(Math.max(0.001, this.bgmBus.gain.value), now);
      this.bgmBus.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    }
  }
}
