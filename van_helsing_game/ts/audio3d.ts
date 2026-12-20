import type { SimEvent, ZoneId } from "./types";

export class VanHelsingAudio3D {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  muted = false;

  unlock(): void {
    if (typeof window === "undefined") return;
    if (!this.ctx) {
      const AudioCtor =
        window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtor) return;
      try {
        this.ctx = new AudioCtor();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.muted ? 0 : 0.44;
        this.master.connect(this.ctx.destination);
      } catch {
        this.ctx = null;
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.44, this.ctx.currentTime, 0.04);
    }
  }

  syncZone(_zone: ZoneId): void {
    // Background ambience & musical score are driven by VanHelsingSoundtrack3D.
  }

  private playTone(
    freq: number,
    endFreq: number,
    duration: number,
    type: OscillatorType,
    gainVal: number
  ): void {
    if (!this.ctx || !this.master || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    g.gain.setValueAtTime(gainVal, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + duration);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  private playNoiseBurst(duration: number, filterFreq: number, gainVal: number): void {
    if (!this.ctx || !this.master || this.muted) return;
    const sampleRate = this.ctx.sampleRate;
    const length = Math.max(1, Math.floor(sampleRate * duration));
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = filterFreq;
    const g = this.ctx.createGain();
    g.gain.value = gainVal;
    src.connect(filter);
    filter.connect(g);
    g.connect(this.master);
    src.start();
  }

  handleEvents(events: SimEvent[]): void {
    if (!this.ctx || this.muted) return;
    for (const ev of events) {
      switch (ev.kind) {
        case "fire_revolvers":
          this.playNoiseBurst(0.11, 1400, 0.42);
          this.playTone(210, 58, 0.14, "sawtooth", 0.24);
          break;
        case "fire_tojo":
          this.playTone(760, 1280, 0.22, "triangle", 0.2);
          this.playNoiseBurst(0.14, 2400, 0.18);
          break;
        case "fire_crossbow":
          this.playNoiseBurst(0.06, 2600, 0.25);
          this.playTone(520, 180, 0.08, "square", 0.16);
          break;
        case "fire_sunlight":
          this.playTone(580, 1120, 0.22, "sine", 0.2);
          break;
        case "sunlight_burst":
          this.playNoiseBurst(0.32, 2200, 0.34);
          this.playTone(880, 1760, 0.42, "triangle", 0.26);
          break;
        case "fire_stake":
          this.playNoiseBurst(0.18, 820, 0.48);
          this.playTone(180, 48, 0.24, "sawtooth", 0.34);
          break;
        case "ally_shot":
          this.playTone(620, 320, 0.07, "triangle", 0.11);
          break;
        case "werewolf_transform":
          this.playTone(165, 520, 0.55, "sawtooth", 0.32);
          this.playTone(520, 310, 0.72, "triangle", 0.28);
          break;
        case "werewolf_claw":
          this.playNoiseBurst(0.14, 1750, 0.36);
          this.playTone(340, 120, 0.14, "sawtooth", 0.22);
          break;
        case "werewolf_pounce":
          this.playNoiseBurst(0.22, 920, 0.38);
          this.playTone(220, 88, 0.26, "sawtooth", 0.28);
          break;
        case "werewolf_howl":
          this.playTone(220, 660, 0.45, "sawtooth", 0.32);
          this.playTone(660, 440, 0.65, "triangle", 0.28);
          break;
        case "aegis_block":
          this.playTone(980, 340, 0.18, "square", 0.22);
          break;
        case "aegis_shatter":
          this.playNoiseBurst(0.4, 2800, 0.44);
          this.playTone(1240, 220, 0.48, "triangle", 0.3);
          break;
        case "vampire_screech":
          this.playTone(1380, 740, 0.32, "sawtooth", 0.2);
          break;
        case "coil_shatter":
          this.playNoiseBurst(0.34, 1900, 0.42);
          this.playTone(720, 140, 0.38, "sawtooth", 0.26);
          break;
        case "clock_chime":
          this.playTone(146.83, 145.5, 1.5, "sine", 0.4);
          this.playTone(293.66, 292.0, 1.2, "triangle", 0.2);
          break;
        case "cure_injected":
          this.playTone(523.25, 1046.5, 0.65, "sine", 0.28);
          break;
        case "reload_crossbow":
          this.playTone(260, 440, 0.25, "sine", 0.14);
          break;
        case "hit_enemy":
          this.playTone(320, 140, 0.08, "triangle", 0.16);
          break;
        case "hit_crit":
          this.playTone(680, 980, 0.14, "triangle", 0.22);
          break;
        case "crate_break":
          this.playNoiseBurst(0.2, 620, 0.42);
          this.playTone(523.25, 783.99, 0.22, "triangle", 0.18);
          break;
        case "grapple_launch":
          this.playTone(940, 1680, 0.14, "sawtooth", 0.16);
          this.playNoiseBurst(0.18, 2200, 0.2);
          break;
        case "grapple_land":
          this.playNoiseBurst(0.14, 320, 0.32);
          this.playTone(120, 52, 0.16, "sine", 0.28);
          break;
        case "thunder_crack":
          this.playNoiseBurst(0.55, 190, 0.38);
          this.playTone(86, 34, 0.65, "sawtooth", 0.24);
          break;
        case "bell_toll":
          this.playTone(196, 194, 1.35, "sine", 0.35);
          this.playTone(392, 389, 1.1, "triangle", 0.18);
          break;
        case "hyde_roar":
          this.playTone(135, 58, 0.45, "sawtooth", 0.28);
          break;
        case "hyde_slam":
          this.playNoiseBurst(0.28, 220, 0.5);
          this.playTone(95, 32, 0.32, "sine", 0.38);
          break;
        case "hyde_defeated":
          this.playTone(293.66, 440, 0.65, "triangle", 0.28);
          break;
        case "player_hit":
          this.playTone(140, 62, 0.2, "sawtooth", 0.3);
          break;
        case "ward_reset":
          this.playTone(440, 880, 0.45, "sine", 0.24);
          break;
        case "view_toggle":
          this.playTone(420, 560, 0.1, "sine", 0.14);
          break;
        case "narration_chime":
        case "confession_chime":
          this.playTone(261.63, 261.63, 0.9, "sine", 0.2);
          this.playTone(329.63, 329.63, 0.85, "triangle", 0.12);
          break;
        case "mission_scroll":
        case "armory_equip":
        case "upgrade_buy":
          this.playTone(440, 659.25, 0.24, "triangle", 0.2);
          break;
        case "hint_pulse":
          this.playTone(587.33, 880, 0.22, "sine", 0.16);
          break;
        case "zone_transition":
          this.playTone(146.83, 220, 0.55, "sine", 0.18);
          break;
      }
    }
  }
}
