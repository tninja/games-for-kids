// Multi-layered clockwork, steam, parchment & crystalline foley + separate evolving BGM engine.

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

const CALM_PROGRESSION = [
  [293.66, 349.23, 440.0, 523.25], // Dm7
  [233.08, 293.66, 349.23, 440.0], // Bbmaj7
  [261.63, 329.63, 392.0, 493.88], // Cmaj7
  [220.0, 261.63, 329.63, 392.0], // Am7
] as const;

const ALERT_PROGRESSION = [
  [293.66, 311.13, 440.0, 466.16], // D Phrygian tension
  [261.63, 311.13, 392.0, 466.16], // Cm7
  [233.08, 277.18, 349.23, 415.3], // Bbm7
  [220.0, 277.18, 329.63, 392.0], // A7
] as const;

export class FoundrySoundscape {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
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
    gain.connect(ctx.destination);
    src.start(when);
    src.stop(when + duration + 0.02);
  }

  private playHarmonicTone(
    ctx: AudioContext,
    when: number,
    duration: number,
    baseHz: number,
    partials: readonly { ratio: number; weight: number; type: OscillatorType }[],
    cutoffHz: number,
    peakGain: number,
  ): void {
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(cutoffHz, when);
    filter.frequency.exponentialRampToValueAtTime(Math.max(180, cutoffHz * 0.35), when + duration);

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, when);
    master.gain.linearRampToValueAtTime(peakGain, when + 0.015);
    master.gain.exponentialRampToValueAtTime(0.0001, when + duration);

    filter.connect(master);
    master.connect(ctx.destination);

    for (const p of partials) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = p.type;
      osc.frequency.setValueAtTime(baseHz * p.ratio, when);
      g.gain.setValueAtTime(p.weight, when);
      osc.connect(g);
      g.connect(filter);
      osc.start(when);
      osc.stop(when + duration + 0.02);
    }
  }

  public play(kind: SfxKind): void {
    const ctx = this.ensureContext(false);
    if (!ctx) return;
    const now = ctx.currentTime;

    switch (kind) {
      case "gear_slot": {
        this.playNoiseBurst(ctx, now, 0.055, "bandpass", 1450, 4.5, 0.16);
        this.playHarmonicTone(
          ctx,
          now,
          0.09,
          220,
          [
            { ratio: 1, weight: 0.6, type: "triangle" },
            { ratio: 2.41, weight: 0.35, type: "sine" },
          ],
          1800,
          0.11,
        );
        this.playNoiseBurst(ctx, now + 0.045, 0.07, "bandpass", 1920, 5.2, 0.12);
        break;
      }
      case "parchment_seal": {
        this.playNoiseBurst(ctx, now, 0.14, "lowpass", 620, 1.2, 0.22);
        this.playHarmonicTone(
          ctx,
          now,
          0.18,
          110,
          [
            { ratio: 1, weight: 0.8, type: "sine" },
            { ratio: 1.5, weight: 0.3, type: "triangle" },
          ],
          540,
          0.18,
        );
        break;
      }
      case "step_tick": {
        this.playNoiseBurst(ctx, now, 0.032, "bandpass", 2400, 7.0, 0.08);
        break;
      }
      case "anvil_strike": {
        this.playHarmonicTone(
          ctx,
          now,
          0.42,
          440,
          [
            { ratio: 1, weight: 0.55, type: "triangle" },
            { ratio: 2.76, weight: 0.32, type: "sine" },
            { ratio: 4.12, weight: 0.18, type: "sine" },
          ],
          3600,
          0.15,
        );
        this.playNoiseBurst(ctx, now + 0.03, 0.26, "highpass", 2600, 1.4, 0.09);
        break;
      }
      case "gate_pass": {
        const notes = [587.33, 880.0, 1174.66];
        notes.forEach((hz, idx) => {
          this.playHarmonicTone(
            ctx,
            now + idx * 0.065,
            0.48,
            hz,
            [
              { ratio: 1, weight: 0.65, type: "sine" },
              { ratio: 2, weight: 0.25, type: "triangle" },
              { ratio: 3.01, weight: 0.12, type: "sine" },
            ],
            4200,
            0.12,
          );
        });
        break;
      }
      case "forensic_solved": {
        const chord = [293.66, 440.0, 587.33, 739.99];
        chord.forEach((hz, idx) => {
          this.playHarmonicTone(
            ctx,
            now + idx * 0.045,
            0.62,
            hz,
            [
              { ratio: 1, weight: 0.6, type: "triangle" },
              { ratio: 2, weight: 0.28, type: "sine" },
            ],
            3200,
            0.11,
          );
        });
        break;
      }
      case "chaos_breach": {
        this.playNoiseBurst(ctx, now, 0.36, "bandpass", 780, 1.8, 0.22);
        const warning = [146.83, 155.56, 220.0];
        warning.forEach((hz) => {
          this.playHarmonicTone(
            ctx,
            now + 0.02,
            0.52,
            hz,
            [
              { ratio: 1, weight: 0.55, type: "sawtooth" },
              { ratio: 1.5, weight: 0.25, type: "triangle" },
            ],
            920,
            0.09,
          );
        });
        break;
      }
      case "deploy_fanfare": {
        const phrase = [293.66, 369.99, 440.0, 587.33];
        phrase.forEach((hz, idx) => {
          this.playHarmonicTone(
            ctx,
            now + idx * 0.085,
            0.72,
            hz,
            [
              { ratio: 1, weight: 0.58, type: "triangle" },
              { ratio: 2, weight: 0.3, type: "sine" },
              { ratio: 3, weight: 0.14, type: "sine" },
            ],
            3800,
            0.13,
          );
        });
        this.playNoiseBurst(ctx, now + 0.05, 0.22, "bandpass", 1800, 3.0, 0.08);
        break;
      }
      default:
        break;
    }
  }

  public startAmbient(): void {
    if (this.bgmTimer || !this.bgmEnabled || typeof window === "undefined") return;
    // 16-beat breathing 4-chord ambient atelier score (warm pad root + gentle celesta voicing)
    this.bgmTimer = window.setInterval(() => {
      if (!this.bgmEnabled || document.hidden) return;
      const ctx = this.ensureContext(true);
      if (!ctx) return;
      const prog = this.alertMood ? ALERT_PROGRESSION : CALM_PROGRESSION;
      const bar = Math.floor(this.bgmStep / 4) % prog.length;
      const beat = this.bgmStep % 4;
      const chord = prog[bar];
      const now = ctx.currentTime;

      if (beat === 0) {
        // Warm low bass pad on downbeat
        this.playHarmonicTone(
          ctx,
          now,
          2.6,
          chord[0] * 0.5,
          [
            { ratio: 1, weight: 0.7, type: "sine" },
            { ratio: 2, weight: 0.2, type: "triangle" },
          ],
          520,
          0.032,
        );
      }

      // Gentle melodic celesta note (rests on beat 3 for breathing room)
      if (beat !== 3) {
        const noteHz = chord[(beat + bar) % chord.length];
        this.playHarmonicTone(
          ctx,
          now,
          1.35,
          noteHz,
          [
            { ratio: 1, weight: 0.65, type: "sine" },
            { ratio: 2, weight: 0.16, type: "triangle" },
          ],
          1500,
          0.022,
        );
      }

      this.bgmStep = (this.bgmStep + 1) % 32;
    }, 850);
  }

  public stopAmbient(): void {
    if (this.bgmTimer && typeof window !== "undefined") {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = 0;
    }
  }
}
