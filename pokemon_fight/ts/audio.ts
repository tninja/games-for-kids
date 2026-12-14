import { FORMS } from "./evolution";
import { defaultMix, Soundtrack, type Mix } from "./music";
import type { ArenaGame, ElementKind, GameEvent, Impact } from "./game";
import type { HeroId } from "./data";
import { SPECIAL_SOUNDS, type SpecialSound } from "./specials";

// The pitched part carries the character's voice. Filtered noise adds the rush or crack.
interface Timbre {
  wave: OscillatorType;
  launch: number[];
  hit: number[];
  sweep: number;
  band: number;
  decay: number;
}
const timbres: Record<ElementKind, Timbre> = {
  metal:   { wave: "triangle", launch: [230, 140], hit: [165, 817], sweep: 0.5, band: 2600, decay: 0.14 },
  ghost:   { wave: "sine", launch: [360, 540], hit: [494, 740], sweep: 1.4, band: 680, decay: 0.23 },
  water:   { wave: "sine", launch: [920, 1100, 1320], hit: [680, 1046], sweep: 0.68, band: 3500, decay: 0.08 },
  fire:    { wave: "sawtooth", launch: [155, 85], hit: [145, 92], sweep: 0.4, band: 430, decay: 0.21 },
  gust:    { wave: "triangle", launch: [300, 450, 600], hit: [350, 175], sweep: 0.6, band: 1450, decay: 0.16 },
  psychic: { wave: "sine", launch: [560, 840, 1120], hit: [880, 1319], sweep: 1.05, band: 2200, decay: 0.19 },
  meteor:  { wave: "triangle", launch: [200, 130, 260], hit: [110, 330], sweep: 0.45, band: 940, decay: 0.18 },
  bubble:  { wave: "sine", launch: [480, 720, 540], hit: [380, 760], sweep: 1.75, band: 1850, decay: 0.10 }
};
const tones: Record<Exclude<GameEvent, SpecialSound | ElementKind | "evolve" | "ultimate">, number[]> = {
  attack: [330], hurt: [140, 100], pickup: [620, 830], special: [440, 660, 880],
  combo: [523, 784, 1046, 1318], firefly: [784, 1046], moonlight: [392, 587, 784, 1175],
  crystal: [1046, 784, 1318], power: [523, 784, 1046, 1568],
  block: [750, 510], charge: [180, 230], upgrade: [523, 659, 880], objective: [523, 784, 1046],
  boss: [160, 200, 240], won: [523, 659, 784, 1046], lost: [330, 260, 220], rescue: [392, 523, 784]
};

export class Sounds {
  enabled = true;
  private context: AudioContext | null = null;
  private noise?: AudioBuffer;
  mix: Mix = { ...defaultMix };
  private background?: Soundtrack;
  private recent = new Map<string, number>();
  private voices = new Set<AudioScheduledSourceNode>();
  unlock(): void {
    if (!this.enabled) return;
    try {
      this.context ??= new AudioContext();
      void this.context.resume().catch(() => undefined);
    } catch { /* Audio is optional; the game remains playable without it. */ }
  }
  update(game: ArenaGame | null): void {
    if (!this.enabled || !this.context || this.context.state !== "running" || game?.phase === "paused") return;
    this.background ??= new Soundtrack(this.context);
    this.background.update(game, this.mix);
  }
  stop(reset = true): void {
    this.background?.stop(reset);
    this.stopEffects();
  }
  stopEffects(): void {
    for (const source of this.voices) source.stop();
    this.voices.clear();
    this.recent.clear();
  }
  private ready(key: string, interval: number): AudioContext | null {
    const ctx = this.context;
    if (!this.enabled || !this.mix.effects || !ctx || ctx.state !== "running") return null;
    if (ctx.currentTime - (this.recent.get(key) ?? -10) < interval) return null;
    this.recent.set(key, ctx.currentTime);
    return ctx;
  }

  // Keep six slots free for alerts and signature moves, including scheduled notes.
  private voice(ctx: AudioContext, source: AudioScheduledSourceNode, start: number, duration: number,
                volume: number, filter?: BiquadFilterNode): void {
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume * this.mix.effects / 80, start + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    if (filter) { source.connect(filter); filter.connect(gain); }
    else source.connect(gain);
    gain.connect(ctx.destination);
    this.voices.add(source);
    source.onended = () => {
      this.voices.delete(source); source.disconnect(); filter?.disconnect(); gain.disconnect();
    };
    source.start(start); source.stop(start + duration + 0.01);
  }
  private notes(ctx: AudioContext, frequencies: readonly number[], wave: OscillatorType, spacing: number,
                duration: number, sweep: number, volume: number, limit = 16): void {
    const now = ctx.currentTime;
    for (let i = 0; i < frequencies.length && this.voices.size < limit; i++) {
      const osc = ctx.createOscillator(), start = now + i * spacing;
      osc.type = wave;
      osc.frequency.setValueAtTime(frequencies[i], start);
      osc.frequency.exponentialRampToValueAtTime(frequencies[i] * sweep, start + duration);
      this.voice(ctx, osc, start, duration, volume);
    }
  }
  private element(ctx: AudioContext, kind: ElementKind, hit: boolean, companion = false): void {
    const tone = timbres[kind], level = companion ? 0.46 : 1;
    const pitch = 0.96 + Math.random() * 0.08;
    this.notes(ctx, hit ? tone.hit : tone.launch, tone.wave, hit ? 0.022 : 0.048, tone.decay,
      tone.sweep * pitch, (hit ? 0.039 : 0.021) * level, 10);
    if (this.voices.size >= 10) return;
    if (!this.noise) {
      this.noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.26), ctx.sampleRate);
      const data = this.noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    const source = ctx.createBufferSource(), filter = ctx.createBiquadFilter();
    source.buffer = this.noise;
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(tone.band * pitch, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(tone.band * (hit ? 0.38 : 1.6), ctx.currentTime + tone.decay);
    this.voice(ctx, source, ctx.currentTime, tone.decay, (hit ? 0.055 : 0.03) * level, filter);
  }

  impacts(batch: readonly Impact[]): void {
    // One foreground contact and one accent per frame. Blocks and player damage
    // already have separate game cues. Prefer the player's hit over the buddy's.
    if (!batch.length) return;
    const breaking = batch.some(hit => hit.result === "break");
    const defeat = batch.some(hit => hit.result === "defeat");
    if (breaking || defeat) {
      const ctx = this.ready(breaking ? "break" : "defeat", 0.16);
      if (ctx) this.notes(ctx, breaking ? [1320, 830, 440] : [660, 988], "triangle", 0.045, 0.13, breaking ? 0.64 : 1.05, 0.036, 12);
    }
    const hit = batch.find(item => !item.companion && (item.result === "hit" || item.result === "defeat")) ??
      batch.find(item => item.result === "hit" || item.result === "defeat");
    if (!hit) return;
    const ctx = this.ready("contact", 0.08);
    if (ctx) this.element(ctx, hit.element, true, hit.companion);
  }
  play(event: GameEvent, character: HeroId = "steelix"): void {
    if (event === "charge" || event === "hurt" || event === "boss" || event.startsWith("special-")) this.background?.duck();
    const ctx = this.ready(event, event === "block" ? 0.25 : 0.12);
    if (!ctx) return;
    if (event === "evolve" || event === "ultimate") {
      const root = FORMS[character].note;
      const reveal = event === "evolve";
      const chord = reveal ? [1, 1.25, 1.5, 2, 2.5, 3] : [1, 1.5, 2, 3];
      this.notes(ctx, chord.map(ratio => root * ratio), reveal ? "sine" : "triangle",
        reveal ? 0.15 : 0.044, reveal ? 0.48 : 0.42, reveal ? 1.09 : 0.98, 0.044);
      return;
    }
    if (event in timbres) { this.element(ctx, event as ElementKind, false); return; }
    const signature = event.startsWith("special-") ? SPECIAL_SOUNDS[event.slice(8) as HeroId] : undefined;
    const frequencies = signature?.notes ?? tones[event as keyof typeof tones];
    this.notes(ctx, frequencies, signature?.wave ?? "triangle", signature?.spacing ?? 0.09,
      signature?.duration ?? 0.14, signature?.sweep ?? 0.85, 0.05);
  }
}
