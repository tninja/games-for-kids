// Multi-layer Web Audio dynamic Bio-Citadel soundscape and foley SFX synthesizer.
// Zero raw square-wave beeps and zero speechSynthesis robotic TTS.

export class BioAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private ambientTimer: number | null = null;
  private musicVolume = 0.35;
  private sfxVolume = 0.65;
  private muted = false;
  private healthMood = 0.72; // 0..1 shifts ambient harmony from tense minor to luminous Lydian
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
    if (!this.ctx || !this.masterGain || !this.musicGain || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.setTargetAtTime(this.muted ? 0.0001 : 1, now, 0.05);
    this.musicGain.gain.setTargetAtTime(this.musicVolume * 0.35, now, 0.08);
    this.sfxGain.gain.setTargetAtTime(this.sfxVolume * 0.55, now, 0.04);
  }

  private startAmbience(): void {
    if (this.ambientTimer !== null || typeof window === "undefined") return;
    const tick = (): void => {
      if (!this.ctx || !this.musicGain || this.muted || this.ctx.state !== "running") return;
      // Warm reef pentatonic / Lydian frequencies (healthy) vs moody Dorian (eroded)
      const brightScale = [261.63, 293.66, 329.63, 392.0, 440.0, 493.88, 523.25, 587.33];
      const tenseScale = [220.0, 246.94, 261.63, 329.63, 349.23, 392.0, 440.0, 493.88];
      const scale = this.healthMood >= 0.55 ? brightScale : tenseScale;
      const pattern = [0, 2, 4, 6, 4, 3, 5, 1];
      const freq = scale[pattern[this.stepIdx % pattern.length]];
      this.stepIdx += 1;

      const now = this.ctx.currentTime;
      // Soft marimba-like harmonic pluck
      const osc = this.ctx.createOscillator();
      const harmonic = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();

      osc.type = "sine";
      harmonic.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      harmonic.frequency.setValueAtTime(freq * 2, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(750 + this.healthMood * 650, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.14, now + 0.06);
      env.gain.exponentialRampToValueAtTime(0.0008, now + 1.9);

      const hGain = this.ctx.createGain();
      hGain.gain.setValueAtTime(0.18, now);

      osc.connect(filter);
      harmonic.connect(hGain);
      hGain.connect(filter);
      filter.connect(env);
      env.connect(this.musicGain);

      osc.start(now);
      harmonic.start(now);
      osc.stop(now + 2.0);
      harmonic.stop(now + 2.0);

      // Gentle deep-reef pad every 4th note
      if (this.stepIdx % 4 === 1) {
        const pad = this.ctx.createOscillator();
        const padEnv = this.ctx.createGain();
        const padFilter = this.ctx.createBiquadFilter();
        pad.type = "triangle";
        pad.frequency.setValueAtTime(freq * 0.5, now);
        padFilter.type = "lowpass";
        padFilter.frequency.setValueAtTime(320, now);
        padEnv.gain.setValueAtTime(0.0001, now);
        padEnv.gain.linearRampToValueAtTime(0.08, now + 0.8);
        padEnv.gain.exponentialRampToValueAtTime(0.0008, now + 4.4);
        pad.connect(padFilter);
        padFilter.connect(padEnv);
        padEnv.connect(this.musicGain);
        pad.start(now);
        pad.stop(now + 4.5);
      }
    };
    this.ambientTimer = window.setInterval(tick, 1450);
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
    filter.frequency.setValueAtTime(2200, now);
    filter.Q.setValueAtTime(1.2, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainPeak, now + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playInspect(): void {
    this.unlock();
    this.playTone(587.33, 0.28, "sine", 0.22, 0);
    this.playTone(880.0, 0.34, "triangle", 0.14, 0.06);
  }

  public playEdit(): void {
    this.unlock();
    this.playTone(440, 0.16, "sine", 0.18, 0, 523.25);
    this.playTone(659.25, 0.2, "triangle", 0.1, 0.04);
  }

  public playPrune(): void {
    this.unlock();
    this.playTone(740, 0.12, "triangle", 0.16, 0, 420);
    this.playTone(523.25, 0.22, "sine", 0.18, 0.07);
  }

  public playSentinel(): void {
    this.unlock();
    this.playTone(392.0, 0.32, "sine", 0.18, 0);
    this.playTone(587.33, 0.35, "triangle", 0.14, 0.06);
    this.playTone(783.99, 0.42, "sine", 0.12, 0.12);
  }

  public playDataStep(): void {
    this.unlock();
    this.playTone(329.63, 0.22, "sine", 0.16, 0);
    this.playTone(440.0, 0.24, "sine", 0.15, 0.07);
    this.playTone(659.25, 0.32, "triangle", 0.13, 0.14);
  }

  public playIntercept(): void {
    this.unlock();
    this.playTone(523.25, 0.25, "sine", 0.18, 0);
    this.playTone(783.99, 0.32, "triangle", 0.14, 0.05);
  }

  public playCorruption(): void {
    this.unlock();
    this.playTone(174.61, 0.42, "triangle", 0.22, 0, 123.47);
    this.playTone(146.83, 0.38, "sine", 0.18, 0.08, 110.0);
  }

  public playVictory(mastery: boolean): void {
    this.unlock();
    const notes = mastery
      ? [392.0, 493.88, 587.33, 739.99, 783.99]
      : [392.0, 493.88, 587.33, 783.99];
    for (let i = 0; i < notes.length; i += 1) {
      this.playTone(notes[i], 0.46, i % 2 === 0 ? "sine" : "triangle", 0.18, i * 0.085);
    }
  }

  public dispose(): void {
    if (this.ambientTimer !== null && typeof window !== "undefined") {
      window.clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
