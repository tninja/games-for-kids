// Procedural Web Audio magical-school soundtrack and foley synthesizer.
// Zero external audio dependencies; adapts harmonic motifs to each Castle Wing.

export type SfxKind = "cast" | "success" | "error" | "page" | "gear" | "unlock" | "shift";

// Celesta / harp melody motifs per castle wing (MIDI note numbers).
const WING_MOTIFS: Record<string, { roots: number[]; melody: number[]; tempoMs: number }> = {
  "1": { roots: [50, 46, 53, 48], melody: [74, 77, 81, 79, 77, 74, 72, 74, 76, 79, 81, 84, 81, 79, 76, 74], tempoMs: 480 },
  "2": { roots: [45, 48, 50, 43], melody: [76, 81, 79, 76, 74, 72, 76, 79, 81, 84, 83, 81, 79, 76, 74, 72], tempoMs: 450 },
  "3": { roots: [43, 47, 50, 45], melody: [79, 83, 86, 84, 83, 79, 78, 79, 81, 83, 86, 88, 86, 83, 81, 79], tempoMs: 490 },
  "4": { roots: [52, 48, 50, 47], melody: [76, 79, 83, 81, 79, 76, 74, 76, 78, 79, 83, 86, 83, 81, 79, 76], tempoMs: 470 },
  "5": { roots: [48, 44, 46, 43], melody: [72, 75, 79, 84, 82, 79, 77, 75, 74, 77, 80, 84, 82, 79, 75, 72], tempoMs: 430 },
  "6": { roots: [53, 50, 48, 46], melody: [77, 81, 84, 86, 84, 81, 79, 77, 74, 77, 81, 82, 81, 79, 77, 74], tempoMs: 500 },
  "7": { roots: [47, 50, 54, 49], melody: [78, 81, 83, 86, 85, 83, 81, 78, 76, 78, 81, 85, 83, 81, 78, 74], tempoMs: 520 },
  "8": { roots: [50, 53, 55, 57], melody: [74, 78, 81, 86, 85, 81, 79, 78, 76, 79, 83, 86, 88, 86, 81, 74], tempoMs: 460 },
};

function midiToHz(n: number): number {
  return 440 * 2 ** ((n - 69) / 12);
}

export class ConservatoryAudio {
  private ctx: AudioContext | null = null;
  private bgmBus: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private timer: number | null = null;
  private beat = 0;
  private wing = "1";
  private musicEnabled = true;
  private sfxEnabled = true;
  private volume = 0.65;

  configure(opts: { music: boolean; sfx: boolean; volume: number; wing?: string }): void {
    this.musicEnabled = opts.music;
    this.sfxEnabled = opts.sfx;
    this.volume = Math.max(0, Math.min(1, opts.volume));
    if (opts.wing && opts.wing !== this.wing) {
      this.wing = opts.wing;
      if (this.timer !== null) this.restartLoop();
    }
    this.applyGains();
  }

  unlock(): void {
    if (typeof window === "undefined" || !window.AudioContext) return;
    if (!this.ctx) {
      this.ctx = new AudioContext();
      this.bgmBus = this.ctx.createGain();
      this.sfxBus = this.ctx.createGain();
      this.bgmBus.connect(this.ctx.destination);
      this.sfxBus.connect(this.ctx.destination);
      this.applyGains();
      this.restartLoop();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => {});
    }
  }

  private applyGains(): void {
    if (!this.ctx || !this.bgmBus || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    this.bgmBus.gain.setTargetAtTime(this.musicEnabled ? this.volume * 0.55 : 0, now, 0.08);
    this.sfxBus.gain.setTargetAtTime(this.sfxEnabled ? this.volume * 0.85 : 0, now, 0.03);
  }

  private restartLoop(): void {
    if (this.timer !== null) window.clearInterval(this.timer);
    const motif = WING_MOTIFS[this.wing] ?? WING_MOTIFS["1"];
    this.timer = window.setInterval(() => this.tick(), motif.tempoMs);
  }

  private tone(
    bus: AudioNode,
    midi: number,
    dur: number,
    type: OscillatorType,
    peak: number,
    attack = 0.03,
    delay = 0,
  ): void {
    if (!this.ctx) return;
    const start = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(midiToHz(midi), start);
    env.gain.setValueAtTime(0.0001, start);
    env.gain.linearRampToValueAtTime(peak, start + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(env).connect(bus);
    osc.start(start);
    osc.stop(start + dur + 0.02);
  }

  private tick(): void {
    if (!this.ctx || !this.bgmBus || !this.musicEnabled || document.hidden || this.ctx.state !== "running") return;
    const motif = WING_MOTIFS[this.wing] ?? WING_MOTIFS["1"];
    const step = this.beat % motif.melody.length;
    const root = motif.roots[Math.floor(step / 4) % motif.roots.length];
    const note = motif.melody[step];

    // Warm bowed strings pad every 4 beats
    if (step % 4 === 0) {
      this.tone(this.bgmBus, root - 12, 2.8, "triangle", 0.08, 0.45);
      this.tone(this.bgmBus, root, 2.9, "sine", 0.035, 0.6);
      this.tone(this.bgmBus, root + 7, 2.9, "sine", 0.025, 0.7);
    }
    // Harp arpeggio pluck on even beats
    if (step % 2 === 0) {
      this.tone(this.bgmBus, root + 12, 0.9, "triangle", 0.028, 0.015);
    }
    // Celesta bell melody with shimmering upper harmonic
    this.tone(this.bgmBus, note, 1.4, "sine", 0.042, 0.012);
    this.tone(this.bgmBus, note + 12, 0.55, "sine", 0.011, 0.008);
    this.beat++;
  }

  play(kind: SfxKind): void {
    this.unlock();
    if (!this.ctx || !this.sfxBus || !this.sfxEnabled) return;
    switch (kind) {
      case "cast":
        this.tone(this.sfxBus, 74, 0.28, "sine", 0.09, 0.01, 0);
        this.tone(this.sfxBus, 81, 0.35, "triangle", 0.07, 0.02, 0.06);
        this.tone(this.sfxBus, 86, 0.45, "sine", 0.06, 0.02, 0.12);
        break;
      case "success":
        [74, 78, 81, 86].forEach((n, idx) =>
          this.tone(this.sfxBus!, n, 0.55, "sine", 0.095, 0.01, idx * 0.075),
        );
        break;
      case "unlock":
        [62, 69, 74, 78, 86].forEach((n, idx) =>
          this.tone(this.sfxBus!, n, 0.9, "triangle", 0.08, 0.02, idx * 0.09),
        );
        break;
      case "shift":
        [72, 76, 80, 84].forEach((n, idx) =>
          this.tone(this.sfxBus!, n, 0.5, "sawtooth", 0.032, 0.02, idx * 0.07),
        );
        break;
      case "error":
        this.tone(this.sfxBus, 55, 0.22, "triangle", 0.08, 0.01, 0);
        this.tone(this.sfxBus, 51, 0.32, "sine", 0.07, 0.01, 0.09);
        break;
      case "gear":
        this.tone(this.sfxBus, 64, 0.08, "square", 0.035, 0.005, 0);
        this.tone(this.sfxBus, 71, 0.1, "triangle", 0.04, 0.005, 0.05);
        break;
      case "page":
        this.tone(this.sfxBus, 88, 0.07, "sine", 0.025, 0.005, 0);
        this.tone(this.sfxBus, 83, 0.09, "sine", 0.02, 0.005, 0.04);
        break;
    }
  }
}

export const conservatoryAudio = new ConservatoryAudio();
