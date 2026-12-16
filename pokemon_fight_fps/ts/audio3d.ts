import type { HeroId, Point } from "../../pokemon_fight/ts/data";
import { FORMS } from "../../pokemon_fight/ts/evolution";
import type { ElementKind, FpsArenaGame, GameEvent, Impact } from "./game";
import { normalizeAngle } from "./game";
import { defaultMix, FpsSoundtrack, type Mix } from "./music3d";

export { defaultMix, type Mix };

// Synthesize a warm stereo hall impulse response for Web Audio ConvolverNode reverb.
function createReverbImpulse(ctx: AudioContext, duration = 1.25, decay = 2.8): AudioBuffer {
  const rate = ctx.sampleRate;
  const len = Math.ceil(rate * duration);
  const impulse = ctx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / len;
      const env = (1 - t) ** decay;
      const white = Math.random() * 2 - 1;
      lp += (white - lp) * (0.28 * (1 - t * 0.7));
      data[i] = lp * env;
    }
  }
  return impulse;
}

function createNoiseBuffer(ctx: AudioContext, seconds = 0.6): AudioBuffer {
  const len = Math.ceil(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  return buf;
}

interface SpatialPose {
  pan: number;  // -1 (left) to +1 (right)
  gain: number; // 0.25 to 1.0 distance falloff
}

export class FpsSounds {
  enabled = true;
  mix: Mix = { ...defaultMix };

  private ctx: AudioContext | null = null;
  private reverbSend: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private noise?: AudioBuffer;
  private soundtrack?: FpsSoundtrack;
  private recent = new Map<string, number>();
  private voices = new Set<AudioScheduledSourceNode>();

  unlock(): void {
    if (!this.enabled || typeof AudioContext === "undefined") return;
    try {
      if (!this.ctx) {
        const ctx = new AudioContext();
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -14;
        comp.knee.value = 18;
        comp.ratio.value = 5;
        comp.attack.value = 0.004;
        comp.release.value = 0.16;
        comp.connect(ctx.destination);

        const dry = ctx.createGain();
        dry.gain.value = 0.92;
        dry.connect(comp);

        const revSend = ctx.createGain();
        revSend.gain.value = 0.26;
        const convolver = ctx.createConvolver();
        convolver.buffer = createReverbImpulse(ctx, 1.2, 2.7);
        revSend.connect(convolver);
        convolver.connect(comp);

        const sfx = ctx.createGain();
        sfx.gain.value = 1;
        sfx.connect(dry);

        this.ctx = ctx;
        this.reverbSend = revSend;
        this.sfxBus = sfx;
        this.noise = createNoiseBuffer(ctx, 0.65);
        this.soundtrack = new FpsSoundtrack(ctx, dry, revSend);
      }
      void this.ctx.resume().catch(() => undefined);
    } catch {
      /* Audio is optional in restricted environments. */
    }
  }

  update(game: FpsArenaGame | null): void {
    if (!this.enabled || !this.ctx || this.ctx.state !== "running" || game?.phase === "paused") return;
    this.soundtrack?.update(game, this.mix);
  }

  stop(reset = true): void {
    this.soundtrack?.stop(reset);
    this.stopEffects();
  }

  stopEffects(): void {
    for (const node of this.voices) {
      try { node.stop(); } catch { /* Ignore. */ }
    }
    this.voices.clear();
    this.recent.clear();
  }

  // Compute true 3D FPS stereo pan & distance rolloff from a world point relative to the player's heading.
  spatialize(game: FpsArenaGame | null, point?: Point): SpatialPose {
    if (!game || !point) return { pan: 0, gain: 1 };
    const dx = point.x - game.player.x;
    const dy = point.y - game.player.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 18) return { pan: 0, gain: 1 };
    const bearing = Math.atan2(dy, dx);
    const rel = normalizeAngle(bearing - game.yaw);
    const pan = Math.max(-0.92, Math.min(0.92, Math.sin(rel)));
    const gain = Math.max(0.28, Math.min(1, 1 - (dist - 40) / 560));
    return { pan, gain };
  }

  private ready(key: string, interval: number): AudioContext | null {
    const ctx = this.ctx;
    if (!this.enabled || !this.mix.effects || !ctx || ctx.state !== "running") return null;
    if (ctx.currentTime - (this.recent.get(key) ?? -10) < interval) return null;
    this.recent.set(key, ctx.currentTime);
    return ctx;
  }

  private level(base: number): number {
    return base * (this.mix.effects / 84);
  }

  private scheduleNode(
    source: AudioScheduledSourceNode,
    start: number,
    duration: number,
    volume: number,
    pan = 0,
    wet = 0.25,
    filter?: BiquadFilterNode
  ): void {
    if (!this.ctx || !this.sfxBus || !this.reverbSend || this.voices.size > 26) return;
    const gain = this.ctx.createGain();
    const panner = this.ctx.createStereoPanner();
    panner.pan.setValueAtTime(pan, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(Math.max(0.0002, this.level(volume)), start + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    if (filter) {
      source.connect(filter);
      filter.connect(panner);
    } else {
      source.connect(panner);
    }
    panner.connect(gain);
    gain.connect(this.sfxBus);

    let wetGain: GainNode | null = null;
    if (wet > 0) {
      wetGain = this.ctx.createGain();
      wetGain.gain.value = wet;
      gain.connect(wetGain);
      wetGain.connect(this.reverbSend);
    }

    this.voices.add(source);
    source.onended = () => {
      this.voices.delete(source);
      source.disconnect();
      filter?.disconnect();
      panner.disconnect();
      gain.disconnect();
      wetGain?.disconnect();
    };
    source.start(start);
    source.stop(start + duration + 0.02);
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    wave: OscillatorType,
    start: number,
    duration: number,
    volume: number,
    pan = 0,
    wet = 0.25,
    filterHz?: number
  ): void {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    osc.type = wave;
    osc.frequency.setValueAtTime(Math.max(25, freqStart), start);
    osc.frequency.exponentialRampToValueAtTime(Math.max(25, freqEnd), start + duration);
    let filter: BiquadFilterNode | undefined;
    if (filterHz) {
      filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(filterHz, start);
      filter.frequency.exponentialRampToValueAtTime(Math.max(180, filterHz * 0.35), start + duration);
    }
    this.scheduleNode(osc, start, duration, volume, pan, wet, filter);
  }

  private playNoise(
    bandStart: number,
    bandEnd: number,
    type: BiquadFilterType,
    start: number,
    duration: number,
    volume: number,
    pan = 0,
    wet = 0.22,
    q = 1.6
  ): void {
    if (!this.ctx || !this.noise) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const filter = this.ctx.createBiquadFilter();
    filter.type = type;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(Math.max(80, bandStart), start);
    filter.frequency.exponentialRampToValueAtTime(Math.max(80, bandEnd), start + duration);
    this.scheduleNode(src, start, duration, volume, pan, wet, filter);
  }

  private playElemental(kind: ElementKind, hit: boolean, pose: SpatialPose, companion = false): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const scale = (companion ? 0.45 : 1) * pose.gain;
    const jitter = 0.96 + Math.random() * 0.08;

    // Visceral FPS sub-bass punch on every shot & impact
    this.playTone(hit ? 135 : 115, 38, "sine", now, hit ? 0.14 : 0.11, (hit ? 0.2 : 0.16) * scale, pose.pan, 0.05);

    switch (kind) {
      case "metal":
        // Golden tail metallic clang + resonant sweeping blade whoosh
        this.playTone(340 * jitter, hit ? 190 : 155, "sawtooth", now, 0.19, 0.09 * scale, pose.pan, 0.4, 2400);
        this.playTone(880 * jitter, hit ? 1240 : 620, "triangle", now + 0.015, 0.16, 0.08 * scale, pose.pan, 0.55);
        this.playNoise(2800 * jitter, 900, "bandpass", now, 0.18, 0.13 * scale, pose.pan, 0.3, 2.4);
        break;

      case "ghost":
        // Eerie detuned harmonic shimmer + ghostly whisper
        this.playTone(440 * jitter, 660 * jitter, "sine", now, 0.26, 0.09 * scale, pose.pan, 0.7);
        this.playTone(446 * jitter, 652 * jitter, "triangle", now + 0.02, 0.28, 0.06 * scale, pose.pan, 0.75);
        this.playNoise(900, 1800, "bandpass", now, 0.24, 0.08 * scale, pose.pan, 0.6, 3.2);
        break;

      case "water":
        // Razor-crisp aqua shuriken zip + liquid crystal splash
        this.playTone(1080 * jitter, 1520 * jitter, "sine", now, 0.085, 0.085 * scale, pose.pan, 0.45);
        this.playTone(720 * jitter, hit ? 1360 : 940, "triangle", now + 0.02, 0.1, 0.06 * scale, pose.pan, 0.5);
        this.playNoise(4200, hit ? 1600 : 6200, "bandpass", now, 0.11, 0.12 * scale, pose.pan, 0.35, 1.8);
        break;

      case "fire":
        // Deep roaring fireball burst + ember crackle
        this.playTone(185 * jitter, 64, "sawtooth", now, 0.25, 0.13 * scale, pose.pan, 0.35, 950);
        this.playNoise(780 * jitter, hit ? 180 : 340, "lowpass", now, hit ? 0.32 : 0.22, 0.22 * scale, pose.pan, 0.45, 1.4);
        if (hit) this.playNoise(3400, 1200, "bandpass", now + 0.04, 0.18, 0.09 * scale, pose.pan, 0.3, 2.2);
        break;

      case "gust":
        // Sweeping wind-blade air shear
        this.playTone(390 * jitter, 760 * jitter, "triangle", now, 0.18, 0.08 * scale, pose.pan, 0.5, 2200);
        this.playNoise(1200, 3200, "bandpass", now, 0.22, 0.15 * scale, pose.pan, 0.5, 2.8);
        break;

      case "psychic":
        // Crystalline FM-like triad chime + hypnotic sweep
        this.playTone(620 * jitter, 930 * jitter, "sine", now, 0.22, 0.085 * scale, pose.pan, 0.65);
        this.playTone(930 * jitter, 1395 * jitter, "sine", now + 0.03, 0.22, 0.065 * scale, pose.pan, 0.75);
        this.playNoise(2400, 4000, "bandpass", now, 0.16, 0.06 * scale, pose.pan, 0.5, 4.0);
        break;

      case "meteor":
        // Heavy orbital comet slam + metallic harmonic ring
        this.playTone(230 * jitter, 78, "sawtooth", now, 0.22, 0.14 * scale, pose.pan, 0.4, 1500);
        this.playTone(540 * jitter, 270, "triangle", now + 0.015, 0.19, 0.09 * scale, pose.pan, 0.5);
        this.playNoise(1500, 420, "lowpass", now, 0.21, 0.17 * scale, pose.pan, 0.35, 1.6);
        break;

      case "bubble":
        // Glossy upward pitch-pop bubble burst
        this.playTone(360 * jitter, 920 * jitter, "sine", now, 0.11, 0.095 * scale, pose.pan, 0.55);
        this.playTone(640 * jitter, 1280 * jitter, "sine", now + 0.035, 0.09, 0.065 * scale, pose.pan, 0.6);
        break;
    }
  }

  impacts(batch: readonly Impact[], game: FpsArenaGame | null = null): void {
    if (!batch.length) return;
    const breaking = batch.find(item => item.result === "break");
    const defeat = batch.find(item => item.result === "defeat");

    if (breaking) {
      const ctx = this.ready("break", 0.15);
      if (ctx) {
        const pose = this.spatialize(game, breaking);
        const now = ctx.currentTime;
        this.playTone(1560, 740, "triangle", now, 0.18, 0.11 * pose.gain, pose.pan, 0.6);
        this.playTone(1180, 520, "sawtooth", now + 0.03, 0.16, 0.08 * pose.gain, pose.pan, 0.5, 2200);
        this.playNoise(4200, 1400, "highpass", now, 0.18, 0.14 * pose.gain, pose.pan, 0.45);
      }
    }

    if (defeat) {
      const ctx = this.ready("defeat", 0.14);
      if (ctx) {
        const pose = this.spatialize(game, defeat);
        const now = ctx.currentTime;
        // Crisp celebratory kill-confirm double chime + sub-pop
        this.playTone(140, 48, "sine", now, 0.16, 0.18 * pose.gain, pose.pan, 0.1);
        this.playTone(660, 880, "triangle", now, 0.12, 0.09 * pose.gain, pose.pan, 0.55);
        this.playTone(988, 1318, "sine", now + 0.055, 0.18, 0.095 * pose.gain, pose.pan, 0.65);
      }
    }

    const hit = batch.find(item => !item.companion && (item.result === "hit" || item.result === "defeat"))
      ?? batch.find(item => item.result === "hit" || item.result === "defeat");
    if (!hit) return;

    const ctx = this.ready("contact", 0.07);
    if (!ctx) return;
    const pose = this.spatialize(game, hit);
    this.playElemental(hit.element, true, pose, hit.companion);
    // Crisp FPS hit-marker tick for player shots
    if (!hit.companion) {
      this.playTone(1950, 1250, "triangle", ctx.currentTime, 0.038, 0.075, pose.pan * 0.4, 0.15);
    }
  }

  play(event: GameEvent, character: HeroId = "steelix", game: FpsArenaGame | null = null): void {
    if (event === "charge" || event === "hurt" || event === "boss" || event.startsWith("special-")) {
      this.soundtrack?.duck(event === "boss" ? 1.1 : 0.6);
    }
    const ctx = this.ready(event, event === "block" ? 0.22 : 0.1);
    if (!ctx) return;
    const now = ctx.currentTime;

    // Elemental player attack launch
    if (event === "metal" || event === "ghost" || event === "water" || event === "fire" ||
        event === "gust" || event === "psychic" || event === "meteor" || event === "bubble") {
      this.playElemental(event, false, { pan: 0.18, gain: 1 }, false); // Slight right-hand stereo bias!
      return;
    }

    // Hero Full-Energy Special Move Fanfare
    if (event.startsWith("special-")) {
      const heroId = event.slice(8) as HeroId;
      const root = FORMS[heroId]?.note ?? 330;
      this.playTone(120, 36, "sine", now, 0.38, 0.26, 0, 0.2);
      const chord = [1, 1.25, 1.5, 2, 2.5];
      chord.forEach((ratio, idx) => {
        this.playTone(root * ratio, root * ratio * 1.03, idx % 2 ? "sawtooth" : "triangle", now + idx * 0.055, 0.36, 0.095, (idx - 2) * 0.28, 0.7, 3200);
      });
      this.playNoise(1800, 4800, "bandpass", now, 0.35, 0.13, 0, 0.55, 1.5);
      return;
    }

    // Super Evolution / Ultimate
    if (event === "evolve" || event === "ultimate") {
      const root = FORMS[character].note;
      const ratios = event === "evolve" ? [1, 1.25, 1.5, 2, 2.5, 3] : [1, 1.5, 2, 3];
      this.playTone(110, 40, "sine", now, 0.45, 0.24, 0, 0.25);
      ratios.forEach((r, i) => {
        this.playTone(root * r, root * r * 1.06, "triangle", now + i * 0.08, 0.48, 0.09, (i % 2 ? 0.35 : -0.35), 0.75);
      });
      return;
    }

    switch (event) {
      case "hurt":
        // Heavy low thud + sharp shield-warning buzz
        this.playTone(150, 42, "sawtooth", now, 0.26, 0.26, 0, 0.25, 650);
        this.playNoise(600, 160, "lowpass", now, 0.22, 0.2, 0, 0.2);
        break;
      case "charge": {
        // Spatialized charger windup turbine rise!
        const charger = game?.enemies.find(e => e.kind === "charger" && (e.windup ?? 0) > 0);
        const pose = this.spatialize(game, charger);
        this.playTone(170, 520, "sawtooth", now, 0.34, 0.11 * pose.gain, pose.pan, 0.45, 1600);
        break;
      }
      case "boss":
        // Dramatic deep horn + booming thunder rumble
        this.playTone(98, 74, "sawtooth", now, 0.72, 0.2, -0.2, 0.65, 900);
        this.playTone(147, 110, "sawtooth", now + 0.14, 0.68, 0.16, 0.2, 0.65, 1100);
        this.playNoise(420, 110, "lowpass", now, 0.65, 0.22, 0, 0.55);
        break;
      case "crystal":
        // Sparkling crystalline shatter cascade
        [1318, 1760, 2093, 2637].forEach((hz, i) => {
          this.playTone(hz, hz * 0.88, "sine", now + i * 0.04, 0.28, 0.09, (i - 1.5) * 0.35, 0.75);
        });
        this.playNoise(5500, 1800, "highpass", now, 0.26, 0.14, 0, 0.5);
        break;
      case "pickup":
      case "firefly":
        this.playTone(659, 988, "sine", now, 0.11, 0.09, 0, 0.55);
        this.playTone(988, 1318, "triangle", now + 0.055, 0.15, 0.085, 0, 0.6);
        break;
      case "upgrade":
      case "objective":
      case "combo":
      case "power":
      case "moonlight":
      case "rescue":
        [523, 659, 784, 1046].forEach((hz, i) => {
          this.playTone(hz, hz * 1.02, "triangle", now + i * 0.065, 0.28, 0.095, (i - 1.5) * 0.25, 0.65);
        });
        break;
      case "block":
        this.playTone(840, 480, "square", now, 0.12, 0.075, 0, 0.4, 1800);
        break;
      case "won":
        [523, 659, 784, 1046, 1318].forEach((hz, i) => {
          this.playTone(hz, hz, "triangle", now + i * 0.09, 0.45, 0.1, (i - 2) * 0.22, 0.7);
        });
        break;
      case "lost":
        [392, 349, 311, 261].forEach((hz, i) => {
          this.playTone(hz, hz * 0.96, "triangle", now + i * 0.14, 0.36, 0.09, 0, 0.55);
        });
        break;
      default:
        this.playTone(440, 330, "triangle", now, 0.12, 0.07, 0, 0.3);
        break;
    }
  }
}
