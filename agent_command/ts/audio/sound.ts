// Multi-layer Web Audio adaptive Sci-Fi Orbital Command soundscape & physical foley synthesizer.
// Zero raw square-wave beeps and zero browser speechSynthesis robotic TTS.

export class OrbitalAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private ambientTimer: number | null = null;
  private musicVolume = 0.34;
  private sfxVolume = 0.65;
  private muted = false;
  private healthMood = 0.7; // 0..1 shifts harmonic color from alert Dorian to calm Lydian
  private stepIdx = 0;

  public configure(opts: { musicVolume: number; sfxVolume: number; muted: boolean }): void {
    this.musicVolume = Math.max(0, Math.min(1, opts.musicVolume));
    this.sfxVolume = Math.max(0, Math.min(1, opts.sfxVolume));
    this.muted = opts.muted;
    this.applyVolumes();
  }

  public setHealthMood(health01: number): void {
    this.healthMood = Math.max(0, Math.min(1, health01));
  }

  public unlock(): void {
    if (typeof window === "undefined") {
      return;
    }
    if (!this.ctx) {
      interface WebkitAudioWindow extends Window {
        AudioContext?: typeof AudioContext;
        webkitAudioContext?: typeof AudioContext;
      }
      const win: WebkitAudioWindow = window;
      const AudioCtor = win.AudioContext || win.webkitAudioContext;
      if (!AudioCtor) {
        return;
      }
      const ctx = new AudioCtor();
      this.ctx = ctx;
      this.masterGain = ctx.createGain();
      this.musicGain = ctx.createGain();
      this.sfxGain = ctx.createGain();
      this.musicGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(ctx.destination);
      this.applyVolumes();
      this.startAmbience();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
  }

  private applyVolumes(): void {
    if (!this.ctx || !this.masterGain || !this.musicGain || !this.sfxGain) {
      return;
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.setTargetAtTime(this.muted ? 0.0001 : 1, now, 0.05);
    this.musicGain.gain.setTargetAtTime(this.musicVolume * 0.34, now, 0.08);
    this.sfxGain.gain.setTargetAtTime(this.sfxVolume * 0.56, now, 0.04);
  }

  private startAmbience(): void {
    if (this.ambientTimer !== null || typeof window === "undefined") {
      return;
    }
    const tick = (): void => {
      if (!this.ctx || !this.musicGain || this.muted || this.ctx.state !== "running") {
        return;
      }
      const calmScale = [196.0, 246.94, 293.66, 329.63, 392.0, 440.0, 493.88, 587.33];
      const alertScale = [174.61, 207.65, 233.08, 261.63, 311.13, 349.23, 392.0, 466.16];
      const scale = this.healthMood >= 0.58 ? calmScale : alertScale;
      const pattern = [0, 3, 5, 4, 2, 6, 4, 1];
      const freq = scale[pattern[this.stepIdx % pattern.length]];
      this.stepIdx += 1;

      const now = this.ctx.currentTime;
      const oscA = this.ctx.createOscillator();
      const oscB = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();
      const subGain = this.ctx.createGain();

      oscA.type = "sine";
      oscB.type = "triangle";
      oscA.frequency.setValueAtTime(freq, now);
      oscB.frequency.setValueAtTime(freq * 1.5, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(520 + this.healthMood * 680, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.11, now + 0.14);
      env.gain.exponentialRampToValueAtTime(0.0006, now + 2.3);
      subGain.gain.setValueAtTime(0.16, now);

      oscA.connect(filter);
      oscB.connect(subGain);
      subGain.connect(filter);
      filter.connect(env);
      env.connect(this.musicGain);

      oscA.start(now);
      oscB.start(now);
      oscA.stop(now + 2.4);
      oscB.stop(now + 2.4);
    };
    this.ambientTimer = window.setInterval(tick, 1700);
  }

  // Crisp magnetic telemetry relay click
  public playRelayClick(): void {
    this.playToneLayer(520, 740, 0.09, "triangle", 0.16);
  }

  // Forensic trace inspect sonar ping
  public playInspectPing(): void {
    this.playToneLayer(640, 960, 0.18, "sine", 0.2);
  }

  // Calibration lock-in harmonic triad (Kappa / Judge TPR-TNR / RAG tuning)
  public playCalibrationLock(): void {
    this.playChord([440, 554.37, 659.25], 0.34, 0.16);
  }

  // Emergency Shunt mechanical heavy switch / Sandbox shield engage
  public playShieldEngage(): void {
    this.playToneLayer(180, 420, 0.22, "sawtooth", 0.13);
    this.playToneLayer(660, 880, 0.16, "sine", 0.14);
  }

  // Wave breach alert chord
  public playBreachAlert(): void {
    this.playChord([196, 233.08, 277.18], 0.45, 0.18);
  }

  // Mission mastered orbital fanfare
  public playMasteryChord(): void {
    this.playChord([293.66, 369.99, 440, 587.33], 0.72, 0.18);
  }

  private playToneLayer(
    startFreq: number,
    endFreq: number,
    dur: number,
    type: OscillatorType,
    peak: number,
  ): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== "running") {
      return;
    }
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + dur);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1600, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  private playChord(freqs: number[], dur: number, peak: number): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== "running") {
      return;
    }
    const now = this.ctx.currentTime;
    freqs.forEach((f, idx) => {
      if (!this.ctx || !this.sfxGain) {
        return;
      }
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = idx === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(f, now + idx * 0.03);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1400, now);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.03);
      gain.gain.linearRampToValueAtTime(peak / Math.sqrt(freqs.length), now + idx * 0.03 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + idx * 0.03);
      osc.stop(now + dur + 0.04);
    });
  }
}
