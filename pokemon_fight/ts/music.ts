import type { ArenaGame } from "./game";
import type { Stage } from "./stages";
import { makeAmbience } from "./ambience";

export interface Mix { music: number; effects: number; ambience: number }
export const defaultMix: Mix = { music: 45, effects: 80, ambience: 25 };

type Instrument = "pluck" | "reed" | "bell" | "bass" | "kick" | "tap";
type Theme = "club" | "adventure" | "boss" | "victory" | "retry";
interface Score { bpm: number; roots: number[]; melody: number[]; lead: Instrument }

// Original eight-note bars. 0 is a rest and adjacent bars share the same pulse.
const scores: Record<Theme, Score> = {
  club: {
    bpm: 100, lead: "pluck", roots: [48, 43, 45, 41, 48, 43, 41, 43],
    melody: [
      76,0,79,0, 72,0,0,74,   71,0,74,76, 79,0,0,0,
      76,0,72,0, 69,0,72,76,  77,0,0,76, 72,0,0,0,
      79,0,76,0, 84,0,83,0,   79,0,74,0, 71,0,0,74,
      72,0,69,72, 77,0,76,0,  74,0,0,71, 67,0,0,0
    ]
  },
  adventure: {
    bpm: 120, lead: "pluck", roots: [48, 45, 41, 43, 48, 40, 41, 43],
    melody: [
      72,0,76,79, 0,76,74,0,  69,0,72,0, 76,0,79,0,
      77,0,76,72, 0,69,0,72,  74,0,71,74, 79,0,0,0,
      84,0,79,76, 0,79,0,72,  71,0,76,79, 83,0,79,0,
      81,0,77,0, 72,74,76,0,  74,0,79,0, 71,0,0,74
    ]
  },
  boss: {
    bpm: 140, lead: "reed", roots: [45, 41, 38, 40, 45, 43, 41, 40],
    melody: [
      69,0,69,72, 76,0,72,0,  77,0,76,72, 69,0,0,0,
      74,0,74,77, 81,0,77,0,  76,0,71,0, 68,0,71,0,
      81,0,76,72, 0,69,72,76, 79,0,74,71, 0,67,71,74,
      77,0,72,0, 69,0,72,77,  76,0,0,71, 68,0,0,0
    ]
  },
  victory: {
    bpm: 128, lead: "bell", roots: [41, 43, 48],
    melody: [72,76,77,0, 81,0,77,0, 74,79,83,0, 79,0,83,0, 84,0,0,0, 0,0,0,0]
  },
  retry: { bpm: 96, lead: "pluck", roots: [48], melody: [67,0,64,0, 72,0,0,0] }
};

function instrument(ctx: AudioContext, name: Instrument): AudioBuffer {
  const rate = 22050;
  const life = { pluck: 0.56, reed: 0.43, bass: 0.38, bell: 1.45, tap: 0.085, kick: 0.23 }[name];
  const buffer = ctx.createBuffer(1, Math.ceil(rate * life), rate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) {
    const t = i / rate, p = t * 2 * Math.PI * 261.626;
    const attack = name === "reed" ? 0.033 : 0.006;
    const env = Math.min(1, t / attack) * (1 - i / samples.length) ** (name === "reed" ? 1.25 : 3);
    let wave: number;
    switch (name) {
      case "pluck": wave = Math.sin(p) + 0.36 * Math.sin(2 * p) + 0.28 * Math.sin(4.01 * p) * Math.exp(-24 * t); break;
      case "reed": wave = Math.sin(p) + 0.38 * Math.sin(2 * p) + 0.22 * Math.sin(3 * p); break;
      case "bell": wave = Math.sin(p) + 0.3 * Math.sin(2.78 * p) + 0.23 * Math.sin(4.05 * p); break;
      case "bass": wave = Math.sin(p) + 0.45 * Math.sin(2 * p) + 0.15 * Math.sin(3 * p); break;
      case "kick": wave = Math.sin(2 * Math.PI * (72 * t + 2.4 * (1 - Math.exp(-55 * t)))); break;
      case "tap": wave = Math.random() * 2 - 1; break;
    }
    samples[i] = wave * env * 0.58;
  }
  return buffer;
}

function themeFor(game: ArenaGame | null): Theme {
  if (!game || game.phase === "practice") return "club";
  if (game.phase === "won") return "victory";
  if (game.phase === "lost") return "retry";
  return game.bossArrived ? "boss" : "adventure";
}

export class Soundtrack {
  private readonly samples = new Map<Instrument, AudioBuffer>();
  private readonly notes = new Set<AudioBufferSourceNode>();
  private readonly music: GainNode;
  private readonly ambience: GainNode;
  private loop?: AudioBufferSourceNode;
  private habitat?: Stage["theme"];
  private bed?: AudioBuffer;
  private theme?: Theme;
  private step = 0;
  private nextNote = 0;
  private musicLevel = -1;
  private ambienceLevel = -1;
  private duckUntil = 0;

  constructor(private readonly ctx: AudioContext) {
    this.music = ctx.createGain(); this.ambience = ctx.createGain();
    for (const bus of [this.music, this.ambience]) {
      bus.gain.value = 0;
      bus.connect(ctx.destination);
    }
  }

  duck(): void { this.duckUntil = this.ctx.currentTime + 0.55; }

  private play(name: Instrument, pitch: number, at: number, level: number): void {
    let sample = this.samples.get(name);
    if (!sample) { sample = instrument(this.ctx, name); this.samples.set(name, sample); }
    const source = this.ctx.createBufferSource(), gain = this.ctx.createGain();
    source.buffer = sample;
    source.playbackRate.value = 2 ** ((pitch - 60) / 12);
    gain.gain.value = level;
    source.connect(gain); gain.connect(this.music);
    this.notes.add(source);
    source.onended = () => { this.notes.delete(source); source.disconnect(); gain.disconnect(); };
    source.start(at);
  }

  private barStep(score: Score, step: number, at: number, intensity: number): void {
    const note = score.melody[step], root = score.roots[Math.floor(step / 8)], beat = step % 8;
    if (note) this.play(score.lead, note, at, 0.083);
    if (beat === 0 || beat === 4) this.play("bass", beat ? root + 7 : root, at, 0.084);
    if (this.theme === "club" && beat === 6) this.play("bell", root + 24, at, 0.029);
    if (this.theme === "victory" && beat === 0) this.play("reed", root + 19, at, 0.08);
    if (intensity >= 1) {
      if (beat === 0 || beat === 4) this.play("kick", 60, at, 0.105);
      if (beat === 2 || beat === 6) this.play("tap", 60, at, 0.051);
      if (beat === 3 || beat === 7) this.play("bass", root + 12, at, 0.046);
    }
    if (intensity >= 2 && beat % 2) this.play("bell", root + (beat === 3 ? 31 : 24), at, 0.041);
    if (intensity === 3 && beat % 2) this.play("tap", 66, at, 0.028);
  }

  private stopMusic(): void {
    for (const source of this.notes) source.stop();
    this.notes.clear(); this.nextNote = 0;
  }
  private stopBed(): void {
    this.loop?.stop(); this.loop?.disconnect(); this.loop = undefined;
  }
  stop(reset = true): void {
    this.stopMusic(); this.stopBed();
    this.duckUntil = 0;
    if (reset) { this.theme = undefined; this.step = 0; }
  }

  update(game: ArenaGame | null, mix: Mix): void {
    const theme = themeFor(game);
    const stage = game?.phase === "playing" && !game.evolution.intro ? game.level.theme : undefined;
    if (theme !== this.theme) {
      this.stopMusic();
      this.theme = theme;
      this.step = 0;
    }
    if (!stage || !mix.ambience || stage !== this.habitat) this.stopBed();
    if (stage && mix.ambience && !this.loop) {
      if (this.habitat !== stage || !this.bed) {
        this.bed = makeAmbience(this.ctx, stage);
        this.habitat = stage;
      }
      this.loop = this.ctx.createBufferSource();
      this.loop.buffer = this.bed; this.loop.loop = true;
      this.loop.connect(this.ambience); this.loop.start();
    }

    const now = this.ctx.currentTime;
    const warning = game?.hazards.some(mark => !mark.fired && mark.wait < 0.65);
    const duck = warning || now < this.duckUntil ? 0.35 : 1;
    const soft = game?.phase === "upgrade" || game?.phase === "practice" || !!game?.evolution.intro;
    const music = mix.music / 100 * duck * (soft ? 0.38 : 1);
    const ambience = mix.ambience / 100 * duck;
    if (music !== this.musicLevel) {
      this.music.gain.setTargetAtTime(music, now, music < this.musicLevel ? 0.025 : 0.12);
      this.musicLevel = music;
    }
    if (ambience !== this.ambienceLevel) {
      this.ambience.gain.setTargetAtTime(ambience, now, 0.055);
      this.ambienceLevel = ambience;
    }
    if (!mix.music) {
      if (this.nextNote) this.stopMusic();
      return;
    }

    // Schedule in audio time, never replay missed beats after a slow frame.
    const score = scores[theme];
    if (this.nextNote < now || !this.nextNote) {
      this.nextNote = now + (this.step === 0 && (theme === "boss" || theme === "victory" || theme === "retry") ? 0.42 : 0.025);
    }
    while (this.nextNote < now + 0.13) {
      if (this.step >= score.melody.length) {
        if (theme === "victory" || theme === "retry") return;
        this.step = 0;
      }
      const intense = game && game.bossEnraged;
      const boss = intense ? game.boss : undefined;
      const intensity = soft || !game || game.phase !== "playing" ? 0 :
        boss && boss.hp <= boss.maxHp / 4 ? 3 : intense ? 2 : game.elapsed >= 45 || game.bossArrived ? 1 : 0;
      if (game?.phase === "playing" && !soft && game.evolution.active && this.step % 2 === 0) {
        const root = score.roots[Math.floor(this.step / 8)];
        this.play("bell", root + [24, 31, 36, 31][(this.step % 8) / 2], this.nextNote, 0.054);
      }
      this.barStep(score, this.step++, this.nextNote, intensity);
      this.nextNote += 30 / score.bpm;
    }
  }
}
