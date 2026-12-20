import type { SimEvent } from "./types";

export class ConstantineAudio3D {
  muted = false;
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private rainGain: GainNode | null = null;
  private hellWindGain: GainNode | null = null;
  private noirDroneGain: GainNode | null = null;
  private hellDroneGain: GainNode | null = null;
  private ambientInitialized = false;

  unlock(): void {
    if (typeof window === "undefined") return;
    if (!this.ctx) {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtor) {
        try {
          this.ctx = new AudioCtor();
          this.masterGain = this.ctx.createGain();
          this.masterGain.gain.value = this.muted ? 0 : 0.85;
          this.masterGain.connect(this.ctx.destination);
        } catch {
          this.ctx = null;
        }
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    if (this.ctx && this.masterGain && !this.ambientInitialized) {
      this.setupAmbientSoundscape();
    }
  }

  private setupAmbientSoundscape(): void {
    if (!this.ctx || !this.masterGain) return;
    this.ambientInitialized = true;

    // Shared 2-second looping noise buffer for LA Rain & Hell Windstorm
    const len = Math.floor(this.ctx.sampleRate * 2.0);
    const noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i += 1) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.04 * white) / 1.04;
      data[i] = last * 3.0;
    }

    // Rainy LA patter (bandpass hiss)
    const rainSrc = this.ctx.createBufferSource();
    rainSrc.buffer = noiseBuf;
    rainSrc.loop = true;
    const rainFilter = this.ctx.createBiquadFilter();
    rainFilter.type = "bandpass";
    rainFilter.frequency.value = 1550;
    rainFilter.Q.value = 0.6;
    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0;
    rainSrc.connect(rainFilter);
    rainFilter.connect(this.rainGain);
    this.rainGain.connect(this.masterGain);
    rainSrc.start();

    // Fiery Hell nuclear windstorm roar
    const hellSrc = this.ctx.createBufferSource();
    hellSrc.buffer = noiseBuf;
    hellSrc.loop = true;
    const hellFilter = this.ctx.createBiquadFilter();
    hellFilter.type = "lowpass";
    hellFilter.frequency.value = 340;
    hellFilter.Q.value = 2.4;
    this.hellWindGain = this.ctx.createGain();
    this.hellWindGain.gain.value = 0;
    hellSrc.connect(hellFilter);
    hellFilter.connect(this.hellWindGain);
    this.hellWindGain.connect(this.masterGain);
    hellSrc.start();

    // Haunting Constantine D-minor cathedral/noir drone (D2 + A2)
    this.noirDroneGain = this.ctx.createGain();
    this.noirDroneGain.gain.value = 0;
    const noirFilter = this.ctx.createBiquadFilter();
    noirFilter.type = "lowpass";
    noirFilter.frequency.value = 280;
    this.noirDroneGain.connect(noirFilter);
    noirFilter.connect(this.masterGain);
    for (const freq of [73.42, 110.0, 174.61]) {
      const osc = this.ctx.createOscillator();
      osc.type = "sawtooth";
      osc.frequency.value = freq;
      osc.connect(this.noirDroneGain);
      osc.start();
    }

    // Ominous Hell tritone sub-drone (D2 + Ab2)
    this.hellDroneGain = this.ctx.createGain();
    this.hellDroneGain.gain.value = 0;
    const hellDroneFilter = this.ctx.createBiquadFilter();
    hellDroneFilter.type = "lowpass";
    hellDroneFilter.frequency.value = 220;
    this.hellDroneGain.connect(hellDroneFilter);
    hellDroneFilter.connect(this.masterGain);
    for (const freq of [55.0, 77.78]) {
      const osc = this.ctx.createOscillator();
      osc.type = "sawtooth";
      osc.frequency.value = freq;
      osc.connect(this.hellDroneGain);
      osc.start();
    }
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.85, this.ctx.currentTime, 0.05);
    }
  }

  updateAtmosphere(realmBlend: number, inWorld: boolean): void {
    if (!this.ctx || !this.ambientInitialized) return;
    const now = this.ctx.currentTime;
    const active = inWorld && !this.muted ? 1 : 0;
    const b = Math.max(0, Math.min(1, realmBlend));

    if (this.rainGain) {
      this.rainGain.gain.setTargetAtTime(active * (1 - b) * 0.075, now, 0.12);
    }
    if (this.hellWindGain) {
      this.hellWindGain.gain.setTargetAtTime(active * b * 0.17, now, 0.12);
    }
    if (this.noirDroneGain) {
      this.noirDroneGain.gain.setTargetAtTime(active * (1 - b) * 0.022, now, 0.25);
    }
    if (this.hellDroneGain) {
      this.hellDroneGain.gain.setTargetAtTime(active * b * 0.036, now, 0.2);
    }
  }

  handleEvents(events: SimEvent[]): void {
    if (this.muted || !this.ctx || !this.masterGain || !events.length) return;
    for (const ev of events) {
      switch (ev.type) {
        case "fire_sidearm":
          this.playNoiseBurst(0.08, 0.2, 1800);
          this.playTone(540, 110, 0.11, "triangle", 0.16);
          this.playTone(1480, 1120, 0.14, "sine", 0.05);
          break;
        case "fire_shotgun":
          this.playNoiseBurst(0.24, 0.34, 760);
          this.playTone(135, 38, 0.28, "sawtooth", 0.22);
          // Golden crucifix chime echo
          this.playTone(988, 740, 0.36, "sine", 0.08);
          break;
        case "truesight_scan":
          // Metallic Zippo clink + harmonic golden Truesight resonance
          this.playTone(2150, 1720, 0.04, "square", 0.07);
          this.playTone(293.66, 587.33, 0.42, "sine", 0.12);
          this.playTone(440, 880, 0.38, "triangle", 0.07);
          break;
        case "hint_pulse":
          this.playTone(1950, 1480, 0.04, "square", 0.06);
          this.playTone(587.33, 880, 0.26, "sine", 0.09);
          break;
        case "lightning_thunder":
          this.playNoiseBurst(1.15, 0.22, 190);
          this.playTone(72, 34, 0.9, "sawtooth", 0.08);
          break;
        case "hit_target":
          this.playTone(700, 920, 0.06, "triangle", 0.09);
          break;
        case "crit_hit":
          this.playTone(960, 1520, 0.14, "sine", 0.14);
          this.playTone(1440, 1920, 0.12, "triangle", 0.08);
          break;
        case "destroy_chain":
          this.playNoiseBurst(0.22, 0.22, 1200);
          this.playTone(320, 960, 0.3, "sawtooth", 0.12);
          break;
        case "destroy_beacon":
          this.playTone(587.33, 1174.66, 0.32, "sine", 0.14);
          break;
        case "realm_shift_start":
          this.playNoiseBurst(0.85, 0.24, 420);
          this.playTone(220, 58, 0.8, "sawtooth", 0.15);
          break;
        case "banish_enemy":
        case "act1_complete":
          // Dark-gold gothic chord (D4 + F#4 + A4)
          this.playTone(293.66, 293.66, 0.65, "triangle", 0.12);
          this.playTone(369.99, 369.99, 0.65, "sine", 0.11);
          this.playTone(440.0, 587.33, 0.75, "sine", 0.12);
          break;
        case "player_hit":
        case "anchor_expired":
          this.playTone(160, 72, 0.24, "sawtooth", 0.18);
          break;
        case "upgrade_bought":
          this.playTone(440, 880, 0.28, "triangle", 0.12);
          break;
        default:
          break;
      }
    }
  }

  private playTone(
    startFreq: number,
    endFreq: number,
    duration: number,
    type: OscillatorType,
    volume: number
  ): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  private playNoiseBurst(duration: number, volume: number, cutoffHz: number): void {
    if (!this.ctx || !this.masterGain) return;
    const sampleCount = Math.max(1, Math.floor(this.ctx.sampleRate * duration));
    const buffer = this.ctx.createBuffer(1, sampleCount, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / sampleCount, 1.35);
    }
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = cutoffHz;
    const gain = this.ctx.createGain();
    gain.gain.value = volume;
    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    source.start();
  }
}
