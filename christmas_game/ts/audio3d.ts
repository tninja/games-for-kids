import type { SoundCue } from "./types";

export class HolidayAudio {
  muted = false;
  private ctx: AudioContext | null = null;
  private bellStep = 0;

  unlock(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtor) {
        try {
          this.ctx = new AudioCtor();
        } catch {
          this.ctx = null;
        }
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => undefined);
    }
    return this.ctx;
  }

  play(cue: SoundCue): void {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    switch (cue.kind) {
      case "step":
        this.tone(180 + Math.random() * 40, 0.05, "triangle", 0.035, now);
        break;
      case "swap":
        this.tone(440, 0.08, "sine", 0.09, now);
        this.tone(660, 0.12, "sine", 0.09, now + 0.07);
        break;
      case "scan":
        this.tone(520, 0.16, "sine", 0.08, now);
        this.tone(784, 0.22, "triangle", 0.07, now + 0.08);
        break;
      case "snowball":
        this.tone(360, 0.09, "sine", 0.08, now, 220);
        break;
      case "bell": {
        const melody = [659.25, 659.25, 659.25, 783.99, 523.25, 587.33, 659.25];
        const freq = melody[this.bellStep % melody.length];
        this.bellStep += 1;
        this.tone(freq, 0.34, "sine", 0.14, now);
        this.tone(freq * 2, 0.24, "triangle", 0.05, now);
        break;
      }
      case "bell_oops":
        this.tone(310, 0.14, "triangle", 0.1, now, 220);
        break;
      case "fire_melt":
        this.tone(320, 0.14, "sawtooth", 0.06, now, 580);
        this.tone(640, 0.18, "sine", 0.08, now + 0.08, 880);
        break;
      case "lullaby":
        this.tone(523.25, 0.22, "sine", 0.11, now);
        this.tone(659.25, 0.22, "sine", 0.11, now + 0.2);
        this.tone(587.33, 0.22, "sine", 0.11, now + 0.4);
        this.tone(523.25, 0.36, "sine", 0.11, now + 0.6);
        break;
      case "quest_complete":
        this.tone(523.25, 0.14, "triangle", 0.12, now);
        this.tone(659.25, 0.14, "triangle", 0.12, now + 0.12);
        this.tone(783.99, 0.14, "triangle", 0.12, now + 0.24);
        this.tone(1046.5, 0.38, "sine", 0.15, now + 0.36);
        break;
      case "sleigh_takeoff":
        this.tone(392, 0.14, "sine", 0.11, now, 587.33);
        this.tone(587.33, 0.18, "triangle", 0.12, now + 0.14, 880);
        this.tone(880, 0.34, "sine", 0.13, now + 0.3, 1174.66);
        break;
      case "combo_blast":
        this.tone(440, 0.12, "triangle", 0.13, now, 880);
        this.tone(659.25, 0.16, "sine", 0.14, now + 0.1, 1318.5);
        this.tone(1046.5, 0.32, "sine", 0.15, now + 0.22);
        break;
      case "grinch_giggle":
        this.tone(260, 0.08, "triangle", 0.1, now, 340);
        this.tone(310, 0.1, "triangle", 0.1, now + 0.09, 220);
        break;
      case "finale_fanfare":
        this.tone(523.25, 0.15, "triangle", 0.14, now);
        this.tone(659.25, 0.15, "triangle", 0.14, now + 0.14);
        this.tone(783.99, 0.15, "triangle", 0.14, now + 0.28);
        this.tone(1046.5, 0.22, "sine", 0.16, now + 0.42);
        this.tone(1318.5, 0.45, "sine", 0.16, now + 0.62);
        break;
      case "collect":
        this.tone(587.33, 0.1, "sine", 0.11, now);
        this.tone(880, 0.16, "sine", 0.11, now + 0.07);
        this.tone(1174.66, 0.22, "triangle", 0.09, now + 0.14);
        break;
      case "saber_hint":
        this.tone(392, 0.1, "triangle", 0.1, now);
        this.tone(523.25, 0.16, "triangle", 0.1, now + 0.09);
        break;
      case "discover":
        this.tone(523.25, 0.11, "triangle", 0.11, now);
        this.tone(659.25, 0.11, "triangle", 0.11, now + 0.09);
        this.tone(783.99, 0.2, "sine", 0.12, now + 0.18);
        break;
    }
  }

  private tone(
    freq: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    startTime: number,
    endFreq?: number
  ): void {
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);
      if (endFreq !== undefined) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), startTime + duration);
      }
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(volume, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.02);
    } catch {
      // Ignore Web Audio edge errors
    }
  }
}
