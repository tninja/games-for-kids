// Warm sunlit daylight miniature workshop Web Audio engine.
// Calm acoustic-marimba ambience + tactile wooden build pop, stamp thud, delivery chime,
// shield deflect, crash clunk, and mastery fanfare. Zero raw beeps & zero robotic TTS.

export class WorkshopAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private timer: number | null = null;
  private musicVolume = 0.3;
  private sfxVolume = 0.65;
  private muted = false;
  private step = 0;

  public configure(opts: { musicVolume: number; sfxVolume: number; muted: boolean }): void {
    this.musicVolume = Math.max(0, Math.min(1, opts.musicVolume));
    this.sfxVolume = Math.max(0, Math.min(1, opts.sfxVolume));
    this.muted = opts.muted;
    this.applyVolumes();
  }

  public unlock(): void {
    if (typeof window === "undefined") return;
    if (!this.ctx) {
      interface WebkitAudioWindow extends Window {
        AudioContext?: typeof AudioContext;
        webkitAudioContext?: typeof AudioContext;
      }
      const win: WebkitAudioWindow = window;
      const Ctor = win.AudioContext || win.webkitAudioContext;
      if (!Ctor) return;
      const ctx = new Ctor();
      this.ctx = ctx;
      this.masterGain = ctx.createGain();
      this.musicGain = ctx.createGain();
      this.sfxGain = ctx.createGain();
      this.musicGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(ctx.destination);
      this.applyVolumes();
      this.startDaylightMarimba();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
  }

  private applyVolumes(): void {
    if (!this.ctx || !this.masterGain || !this.musicGain || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.setTargetAtTime(this.muted ? 0.0001 : 1, now, 0.04);
    this.musicGain.gain.setTargetAtTime(this.musicVolume * 0.28, now, 0.08);
    this.sfxGain.gain.setTargetAtTime(this.sfxVolume * 0.52, now, 0.04);
  }

  private startDaylightMarimba(): void {
    if (this.timer !== null || typeof window === "undefined") return;
    // Warm sunlit C-major pentatonic kalimba motif
    const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33];
    const motif = [0, 2, 4, 5, 4, 2, 3, 1];
    this.timer = window.setInterval(() => {
      if (!this.ctx || !this.musicGain || this.muted || this.ctx.state !== "running") return;
      const freq = notes[motif[this.step % motif.length]];
      this.step += 1;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.11, now + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0008, now + 1.15);
      osc.connect(env);
      env.connect(this.musicGain);
      osc.start(now);
      osc.stop(now + 1.2);
    }, 1400);
  }

  // Tactile wooden pop when building a miniature station
  public playBuildPop(): void {
    this.tone(240, 540, 0.14, "triangle", 0.22);
    this.tone(540, 810, 0.12, "sine", 0.16);
  }

  // Crisp Papers-Please desk rubber stamp thud
  public playStamp(correct: boolean): void {
    if (correct) {
      this.chord([392, 523.25, 659.25], 0.28, 0.18);
    } else {
      this.tone(220, 145, 0.22, "triangle", 0.2);
    }
  }

  // Cheerful soft delivery chime
  public playDeliveryChime(): void {
    this.tone(587.33, 880, 0.16, "sine", 0.11);
  }

  // Clean shield deflect ping
  public playShieldDeflect(): void {
    this.tone(420, 780, 0.18, "triangle", 0.15);
  }

  // Soft muted capsule crash clunk
  public playCrashClunk(): void {
    this.tone(175, 92, 0.19, "triangle", 0.17);
  }

  // Heavy Emergency Shunt lever pull
  public playLeverPull(): void {
    this.tone(150, 320, 0.24, "sawtooth", 0.12);
    this.chord([330, 440, 554.37], 0.34, 0.15);
  }

  // Warm daylight triumph arpeggio on stage mastery
  public playMasteryFanfare(): void {
    this.chord([261.63, 329.63, 392.0, 523.25, 659.25], 0.7, 0.2);
  }

  private tone(f0: number, f1: number, dur: number, type: OscillatorType, peak: number): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f0, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, f1), now + dur);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1750, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  private chord(freqs: number[], dur: number, peak: number): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;
    freqs.forEach((f, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = idx === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(f, now + idx * 0.04);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.04);
      gain.gain.linearRampToValueAtTime(peak / Math.sqrt(freqs.length), now + idx * 0.04 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + idx * 0.04);
      osc.stop(now + dur + 0.05);
    });
  }
}
