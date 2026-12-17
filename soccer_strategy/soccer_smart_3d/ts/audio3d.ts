// Rich procedural stadium Web Audio engine: stereo hall reverb, dynamics compressor,
// living stadium crowd bed, authentic pea-whistle trill, layered leather kick, net swish, and stereo panning.

export type StadiumSoundName =
  | "click"
  | "kick"
  | "loft"
  | "whistle"
  | "intercept"
  | "save"
  | "goal"
  | "good"
  | "risk"
  | "rewind"
  | "scan"
  | "tick"
  | "timeout"
  | "complete";

function createStadiumReverb(ctx: AudioContext, duration = 1.15, decay = 2.6): AudioBuffer {
  const rate = ctx.sampleRate;
  const len = Math.ceil(rate * duration);
  const buf = ctx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const out = buf.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / len;
      const env = (1 - t) ** decay;
      const w = Math.random() * 2 - 1;
      lp += (w - lp) * (0.26 * (1 - t * 0.65));
      out[i] = lp * env;
    }
  }
  return buf;
}

function createNoiseBuffer(ctx: AudioContext, seconds = 1.5): AudioBuffer {
  const len = Math.ceil(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  }
  return buf;
}

function createCrowdLoop(ctx: AudioContext): AudioBuffer {
  const rate = ctx.sampleRate;
  const seconds = 4;
  const len = rate * seconds;
  const buf = ctx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const out = buf.getChannelData(ch);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < len; i++) {
      const t = i / rate;
      const white = Math.random() * 2 - 1;
      // Warm pink-ish stadium crowd murmur
      b0 = 0.996 * b0 + white * 0.045;
      b1 = 0.98 * b1 + white * 0.065;
      b2 = 0.92 * b2 + white * 0.055;
      const swell = 0.72 + 0.28 * Math.sin((t / seconds) * Math.PI * 2 + ch * 1.4);
      out[i] = (b0 + b1 + b2) * swell * 0.22;
    }
  }
  return buf;
}

export class StadiumAudio3D {
  enabled = true;
  private ctx: AudioContext | null = null;
  private dryBus: GainNode | null = null;
  private reverbSend: GainNode | null = null;
  private crowdGain: GainNode | null = null;
  private crowdSource: AudioBufferSourceNode | null = null;
  private noise?: AudioBuffer;
  private crowdLevel = 0;

  private ensure(): AudioContext | null {
    if (!this.enabled || typeof window === "undefined") return null;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    try {
      if (!this.ctx) {
        const ctx = new AC();
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -14;
        comp.knee.value = 18;
        comp.ratio.value = 5;
        comp.connect(ctx.destination);

        const dry = ctx.createGain();
        dry.gain.value = 0.92;
        dry.connect(comp);

        const revSend = ctx.createGain();
        revSend.gain.value = 0.32;
        const convolver = ctx.createConvolver();
        convolver.buffer = createStadiumReverb(ctx, 1.15, 2.5);
        revSend.connect(convolver);
        convolver.connect(comp);

        const crowdGain = ctx.createGain();
        crowdGain.gain.value = 0;
        const crowdFilter = ctx.createBiquadFilter();
        crowdFilter.type = "bandpass";
        crowdFilter.frequency.value = 620;
        crowdFilter.Q.value = 0.7;
        crowdGain.connect(crowdFilter);
        crowdFilter.connect(dry);

        const crowdSrc = ctx.createBufferSource();
        crowdSrc.buffer = createCrowdLoop(ctx);
        crowdSrc.loop = true;
        crowdSrc.connect(crowdGain);
        crowdSrc.start();

        this.ctx = ctx;
        this.dryBus = dry;
        this.reverbSend = revSend;
        this.crowdGain = crowdGain;
        this.crowdSource = crowdSrc;
        this.noise = createNoiseBuffer(ctx, 1.4);
      }
      if (this.ctx.state === "suspended") void this.ctx.resume().catch(() => undefined);
      return this.ctx;
    } catch {
      return null;
    }
  }

  toggle(): boolean {
    this.enabled = !this.enabled;
    if (!this.enabled && this.crowdGain && this.ctx) {
      this.crowdGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
      this.crowdLevel = 0;
    } else if (this.enabled) {
      this.play("click");
    }
    return this.enabled;
  }

  // Smoothly modulate ambient stadium crowd atmosphere (quieter in menu, alive on pitch).
  setMatchAmbience(inMatch: boolean): void {
    if (!this.enabled || !this.ctx || !this.crowdGain || this.ctx.state !== "running") return;
    const target = inMatch ? 0.14 : 0.03;
    if (Math.abs(target - this.crowdLevel) > 0.005) {
      this.crowdGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.35);
      this.crowdLevel = target;
    }
  }

  private route(node: AudioNode, pan: number, wet: number, start: number, dur: number, vol: number): void {
    if (!this.ctx || !this.dryBus || !this.reverbSend) return;
    const panner = this.ctx.createStereoPanner();
    panner.pan.setValueAtTime(Math.max(-0.9, Math.min(0.9, pan)), start);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(Math.max(0.0002, vol), start + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    node.connect(panner);
    panner.connect(gain);
    gain.connect(this.dryBus);
    if (wet > 0) {
      const wg = this.ctx.createGain();
      wg.gain.value = wet;
      gain.connect(wg);
      wg.connect(this.reverbSend);
    }
  }

  private tone(
    ctx: AudioContext,
    f0: number,
    f1: number,
    wave: OscillatorType,
    delay: number,
    dur: number,
    vol: number,
    pan = 0,
    wet = 0.25
  ): void {
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    osc.type = wave;
    osc.frequency.setValueAtTime(Math.max(30, f0), t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    this.route(osc, pan, wet, t, dur, vol);
    osc.start(t);
    osc.stop(t + dur + 0.03);
  }

  private noiseBurst(
    ctx: AudioContext,
    bandStart: number,
    bandEnd: number,
    type: BiquadFilterType,
    delay: number,
    dur: number,
    vol: number,
    pan = 0,
    wet = 0.3,
    q = 1.4
  ): void {
    if (!this.noise) return;
    const t = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(Math.max(80, bandStart), t);
    filter.frequency.exponentialRampToValueAtTime(Math.max(80, bandEnd), t + dur);
    src.connect(filter);
    this.route(filter, pan, wet, t, dur, vol);
    src.start(t);
    src.stop(t + dur + 0.03);
  }

  // Authentic referee pea-whistle with rapid 34Hz trill!
  private playPeaWhistle(ctx: AudioContext, pan: number): void {
    const t = ctx.currentTime;
    const carrier = ctx.createOscillator();
    carrier.type = "sine";
    carrier.frequency.setValueAtTime(2680, t);
    carrier.frequency.linearRampToValueAtTime(2820, t + 0.14);
    carrier.frequency.linearRampToValueAtTime(2720, t + 0.36);

    const lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 34;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 115;
    lfo.connect(lfoGain);
    lfoGain.connect(carrier.frequency);

    this.route(carrier, pan, 0.55, t, 0.36, 0.095);
    this.noiseBurst(ctx, 3200, 2600, "bandpass", 0, 0.32, 0.04, pan, 0.4, 3.0);

    carrier.start(t);
    lfo.start(t);
    carrier.stop(t + 0.38);
    lfo.stop(t + 0.38);
  }

  play(name: StadiumSoundName, pan = 0): void {
    const ctx = this.ensure();
    if (!ctx) return;

    switch (name) {
      case "kick":
        // Authentic leather ball boot strike: sub-bass punch + crisp snap + turf brush
        this.tone(ctx, 165, 42, "sine", 0, 0.14, 0.32, pan, 0.12);
        this.tone(ctx, 340, 110, "triangle", 0, 0.075, 0.15, pan, 0.2);
        this.noiseBurst(ctx, 1400, 480, "bandpass", 0, 0.09, 0.18, pan, 0.22, 1.2);
        break;

      case "loft":
        // Scooped aerial chip: deep boot thump + rising airy ball swoosh
        this.tone(ctx, 145, 46, "sine", 0, 0.15, 0.28, pan, 0.18);
        this.tone(ctx, 250, 620, "triangle", 0.015, 0.2, 0.095, pan, 0.45);
        this.noiseBurst(ctx, 900, 3200, "bandpass", 0.01, 0.24, 0.14, pan, 0.4, 1.8);
        break;

      case "whistle":
        this.playPeaWhistle(ctx, pan);
        break;

      case "goal":
        // Net swish + stadium crowd roar + jubilant brassy major-9th celebration chord!
        this.noiseBurst(ctx, 4200, 1800, "highpass", 0, 0.22, 0.18, pan, 0.45);
        this.noiseBurst(ctx, 680, 1150, "bandpass", 0.04, 1.05, 0.26, 0, 0.7, 0.8);
        [523.25, 659.25, 783.99, 1046.5, 1174.66].forEach((f, i) => {
          this.tone(ctx, f, f * 1.01, i % 2 ? "sawtooth" : "triangle", 0.05 + i * 0.065, 0.48, 0.085, (i - 2) * 0.28, 0.65);
        });
        if (this.crowdGain) {
          this.crowdGain.gain.setTargetAtTime(0.32, ctx.currentTime, 0.08);
          this.crowdGain.gain.setTargetAtTime(0.14, ctx.currentTime + 1.2, 0.5);
        }
        break;

      case "save":
        // Goalkeeper glove slap + crowd gasp
        this.tone(ctx, 220, 75, "triangle", 0, 0.12, 0.22, pan, 0.25);
        this.noiseBurst(ctx, 1800, 600, "bandpass", 0, 0.14, 0.2, pan, 0.35, 1.1);
        this.noiseBurst(ctx, 950, 480, "bandpass", 0.08, 0.45, 0.12, 0, 0.5, 1.0);
        break;

      case "intercept":
      case "risk":
        this.tone(ctx, 290, 165, "triangle", 0, 0.18, 0.14, pan, 0.3);
        this.noiseBurst(ctx, 1100, 380, "lowpass", 0, 0.16, 0.12, pan, 0.25);
        break;

      case "scan":
        // Crisp rewarding harmonic ping on completing shoulder-check
        this.tone(ctx, 880, 1318, "sine", 0, 0.11, 0.085, pan, 0.55);
        this.tone(ctx, 1318, 1760, "triangle", 0.045, 0.13, 0.06, pan, 0.6);
        break;

      case "tick":
        this.tone(ctx, 1180, 920, "sine", 0, 0.045, 0.06, 0, 0.15);
        break;

      case "timeout":
        this.tone(ctx, 420, 240, "sawtooth", 0, 0.24, 0.1, 0, 0.35);
        this.tone(ctx, 320, 180, "triangle", 0.08, 0.22, 0.09, 0, 0.35);
        break;

      case "good":
      case "complete":
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          this.tone(ctx, f, f, "triangle", i * 0.06, 0.26, 0.085, (i - 1.5) * 0.2, 0.55);
        });
        break;

      case "rewind":
        this.tone(ctx, 640, 320, "triangle", 0, 0.14, 0.09, 0, 0.35);
        break;

      default:
        this.tone(ctx, 680, 740, "sine", 0, 0.05, 0.06, 0, 0.2);
        break;
    }
  }

  // Expose active crowd status for diagnostics/tests
  hasCrowdLoop(): boolean {
    return Boolean(this.crowdSource);
  }
}
