import { SoundStage, type ListenerPose } from "./spatialAudio";
import { THEMES } from "./themes";
import { Instruments } from "./instruments";
import type { ChristmasFpsSimulation } from "./game";
import { CHURCH_CHOIR_X, CHURCH_CHOIR_Z } from "./world";
import { BEAT } from "./symphony";
import type { MovementCue, SoundCue } from "./types";
import { MovementAudio } from "./movementAudio";

export class HolidayAudio {
  muted = false;
  readonly instruments = new Instruments();
  private stage?: SoundStage;
  private readonly movement = new MovementAudio();
  private output?: AudioNode;
  private nextAmbience = 0;
  private phrase?: GainNode;
  private lastPhase = "";

  update(sim: ChristmasFpsSimulation, ear: ListenerPose, limit: number,
         cues: readonly MovementCue[] = []): void {
    if (!this.ctx || !this.stage) return;
    this.stage.update(sim,ear,limit);
    const quiet = this.muted || sim.photoMode || sim.foosballOpen || sim.jukeboxOpen;
    this.movement.update(this.ctx,this.stage,quiet ? [] : cues);
    const t = this.ctx.currentTime;
    if (sim.phase !== this.lastPhase) {
      this.lastPhase = sim.phase;
      this.phrase?.gain.setTargetAtTime(0,t,0.012);
      this.nextAmbience = t;
    }
    if (this.muted || sim.phase !== "explore" || t<this.nextAmbience) return;
    this.nextAmbience = t+0.4;
    if (Math.hypot(ear.x-41,ear.z+3)<8) {
      this.output = this.stage.route({x:41,y:1,z:-3,range:8});
      this.tone(130+Math.random()*110,0.056,"triangle",0.036,t,65);
      this.tone(580,0.037,"triangle",0.019,t+0.14,270);
    } else if (sim.currentZone === "church_cupertino" && Math.hypot(ear.x-CHURCH_CHOIR_X,ear.z-CHURCH_CHOIR_Z)<14) {
      this.nextAmbience = t+2.4;
      this.output = this.stage.route({x:CHURCH_CHOIR_X,y:2,z:CHURCH_CHOIR_Z,range:14,important:true});
      this.instruments.play(this.ctx,this.output,"choir",392,t,2.2,0.027);
    } else if (sim.currentZone === "plaza" && Math.hypot(ear.x-sim.getPolarTrainPos().x,ear.z-sim.getPolarTrainPos().z)<12) {
      this.output = this.stage.route({...sim.getPolarTrainPos(),y:2,range:12,track:"train"});
      this.tone(94,0.1,"triangle",0.032,t,60);
    }
  }

  dispose(): void {
    this.stage?.dispose();
    this.instruments.clear();
    this.movement.clear();
    void this.ctx?.close?.().catch(()=>undefined);
    this.ctx = null;
  }
  private ctx: AudioContext | null = null;
  private bellStep = 0;
  private ambientGain: GainNode | null = null;
  private ambientStarted = false;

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
    if (this.ctx && !this.stage) this.stage = new SoundStage(this.ctx);
    this.ensureAmbientWind();
    this.syncMute();
    return this.ctx;
  }

  syncMute(): void {
    this.stage?.mute(this.muted);
    if (this.ambientGain && this.ctx) {
      this.ambientGain.gain.setTargetAtTime(this.muted ? 0.0001 : 0.018, this.ctx.currentTime, 0.15);
    }
  }

  private ensureAmbientWind(): void {
    if (this.ambientStarted || !this.ctx) return;
    try {
      const len = this.ctx.sampleRate * 2;
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      let prev = 0;
      for (let i = 0; i < len; i += 1) {
        const white = Math.random() * 2 - 1;
        prev = prev * 0.94 + white * 0.06;
        data[i] = prev;
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 380;

      const gain = this.ctx.createGain();
      gain.gain.value = this.muted ? 0.0001 : 0.018;

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.stage?.master ?? this.ctx.destination);
      src.start();
      this.ambientGain = gain;
      this.ambientStarted = true;
    } catch {
      // Ignore if AudioBuffer unavailable
    }
  }

  play(cue: SoundCue): void {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.output = this.stage?.route(cue.position) ?? this.ctx.destination;
    if (cue.theme) {
      this.phrase?.gain.setTargetAtTime(0,now,0.018);
      const bus = this.ctx.createGain();
      bus.connect(this.stage?.master ?? this.ctx.destination);
      this.phrase = bus;
      const voice = cue.theme==="john" ? "horn" : cue.theme==="luke" ? "pizz" : "celesta";
      const start = now+(cue.kind==="relay_last" ? 0.55 : cue.kind==="relay_low" ? 0.25 : 0);
      const output = this.output;
      this.output = bus;
      THEMES[cue.theme].forEach((midi,i)=>{
        const hz = 440*2**((midi-69)/12);
        const at = start+i*BEAT*0.5;
        if (!this.instruments.play(this.ctx!,bus,voice,hz,at,0.34,0.1)) {
          this.tone(hz,0.29,voice==="horn" ? "triangle" : "sine",0.062,at);
        }
      });
      this.output = output;
      if (cue.kind==="discover" || cue.kind==="quest_complete") return;
    }
    switch (cue.kind) {
      case "step":
        if (cue.surface==="ice") this.tone(820,0.09,"sine",0.045,now,1210);
        else if (cue.surface==="wood") this.tone(310,0.105,"triangle",0.07,now,125);
        else this.tone(180 + Math.random() * 40, 0.07, "triangle", 0.075, now);
        break;
      case "swap":
        this.tone(440, 0.08, "sine", 0.09, now);
        this.tone(660, 0.12, "sine", 0.09, now + 0.07);
        break;
      case "scan":
        this.tone(520, 0.16, "sine", 0.08, now);
        this.tone(784, 0.22, "triangle", 0.07, now + 0.08);
        break;
      case "shovel_dig":
        // Crunchy snow-shovel scoop + playful upward snow fling whoosh!
        this.tone(160, 0.09, "triangle", 0.11, now, 260);
        this.tone(340, 0.14, "sine", 0.09, now + 0.07, 620);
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
      case "relay_low":
      case "relay_high":
      case "relay_last": {
        const freq = cue.kind === "relay_low" ? 293.665 : 391.995;
        const last = cue.kind === "relay_last";
        if (!this.instruments.play(this.ctx,this.output,last ? "celesta" : "glock",freq,now,0.65,0.23)) {
          this.tone(freq,0.46,"sine",0.16,now);
          this.tone(freq*(last ? 3 : 2),0.23,"triangle",0.05,now);
        }
        break;
      }
      case "bell_oops":
        this.tone(310, 0.14, "triangle", 0.1, now, 220);
        break;
      case "fire_melt":
        this.tone(320, 0.14, "sawtooth", 0.055, now, 580);
        this.tone(640, 0.18, "sine", 0.08, now + 0.08, 880);
        break;
      case "lullaby":
        this.tone(523.25, 0.22, "sine", 0.11, now);
        this.tone(659.25, 0.22, "sine", 0.11, now + 0.2);
        this.tone(587.33, 0.22, "sine", 0.11, now + 0.4);
        this.tone(523.25, 0.36, "sine", 0.11, now + 0.6);
        break;
      case "saber_roar":
        // Playful cute plush ROAR-meow glide!
        this.tone(240, 0.14, "triangle", 0.11, now, 420);
        this.tone(580, 0.18, "sine", 0.1, now + 0.13, 390);
        break;
      case "puppy_yip":
        // Bouncy cute happy double-yip from John's 3D flexi Puppy!
        this.tone(520, 0.09, "triangle", 0.11, now, 790);
        this.tone(620, 0.11, "sine", 0.11, now + 0.11, 940);
        break;
      case "penguin_honk":
        // Playful waddling double-noot from Luke's Pink-Scarf Penguin & Zoo!
        this.tone(410, 0.1, "triangle", 0.11, now, 560);
        this.tone(470, 0.14, "sine", 0.11, now + 0.12, 690);
        break;
      case "hippo_boing":
        // Deep comical spring bounce!
        this.tone(135, 0.22, "sine", 0.14, now, 290);
        this.tone(220, 0.18, "triangle", 0.11, now + 0.16, 150);
        break;
      case "cartoon_zip":
        // Classic Tom & Jerry cartoon slide whistle + spring twang
        this.tone(420, 0.14, "sine", 0.11, now, 1180);
        this.tone(980, 0.14, "triangle", 0.09, now + 0.12, 340);
        break;
      case "psychic_hum":
        // Dreamy Mewtwo shimmering triad
        this.tone(440, 0.35, "sine", 0.09, now, 554.37);
        this.tone(659.25, 0.35, "sine", 0.08, now, 880);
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
      case "minecraft_bonk":
        // Crisp retro blocky pop + playful cartoon boing!
        this.tone(210, 0.07, "square", 0.08, now, 110);
        this.tone(520, 0.14, "triangle", 0.11, now + 0.06, 860);
        break;
      case "snow_pile_boom":
        // Joyful brothers' Snow-Pile Confetti Firework pop!
        this.tone(180, 0.14, "triangle", 0.14, now, 80);
        this.tone(659.25, 0.12, "sine", 0.12, now + 0.05);
        this.tone(987.77, 0.18, "sine", 0.12, now + 0.11);
        this.tone(1318.5, 0.28, "triangle", 0.12, now + 0.17);
        break;
      case "sonic_ring":
        // Classic bright two-tone shimmering Golden Ring chime!
        this.tone(1318.5, 0.11, "sine", 0.13, now);
        this.tone(1975.5, 0.24, "sine", 0.13, now + 0.075);
        break;
      case "train_whistle":
        // Warm festive two-puff Polar Express steam whistle ("Choo-Choo!")
        this.tone(587.33, 0.18, "triangle", 0.11, now);
        this.tone(739.99, 0.18, "sine", 0.09, now);
        this.tone(587.33, 0.34, "triangle", 0.12, now + 0.22);
        this.tone(739.99, 0.34, "sine", 0.1, now + 0.22);
        this.tone(880.0, 0.34, "sine", 0.08, now + 0.22);
        break;
      case "goose_honk":
        // Playful friendly Foster City Canada Goose double "HONK-HONK!"
        this.tone(330, 0.12, "sawtooth", 0.075, now, 285);
        this.tone(355, 0.16, "sawtooth", 0.08, now + 0.16, 295);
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
      gain.connect(this.output ?? this.ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.02);
    } catch {
      // Ignore Web Audio edge errors
    }
  }
}
