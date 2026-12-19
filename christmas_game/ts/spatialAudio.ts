import type { ChristmasFpsSimulation } from "./game";
import type { SoundCue } from "./types";

export interface ListenerPose {
  x: number; y: number; z: number;
  forwardX: number; forwardZ: number;
}
type Source = NonNullable<SoundCue["position"]>;

export function locate(ear: ListenerPose, source: Source) {
  const dx = source.x-ear.x, dz = source.z-ear.z;
  const distance = Math.hypot(dx,source.y-ear.y,dz);
  const dot = dz*ear.forwardX - dx*ear.forwardZ;
  const pan = 0.86*dot/(Math.max(1,distance)*Math.max(0.01, Math.hypot(ear.forwardX,ear.forwardZ)));
  // Local footsteps stay audible even when a shared co-op camera pulls back.
  const gain = Math.max(source.local ? 0.55 : 0,1-(distance/source.range)**2);
  return { pan, gain: source.important ? Math.max(0.42,gain) : gain };
}

interface Voice {
  volume: GainNode;
  pan?: StereoPannerNode;
  source: Source;
  end: number;
  actor?: number;
}

// Equal-power panning keeps direction cues in stereo and distance in mono.
// One short bank of room reflections is shared by all world sounds.
export class SoundStage {
  readonly master: GainNode;
  private readonly room: GainNode;
  private readonly reflections: DelayNode[] = [];
  private readonly wet: GainNode;
  private voices: Voice[] = [];
  private listener: ListenerPose = {x:0,y:2,z:12,forwardX:0,forwardZ:-1};
  private zone = "";
  private sim?: ChristmasFpsSimulation;
  private limit = 16;

  constructor(private ctx: AudioContext) {
    this.master = ctx.createGain();
    this.master.connect(ctx.destination);
    this.room = ctx.createGain();
    this.wet = ctx.createGain();
    this.wet.connect(this.master);
    this.wet.gain.value = 0;
    if (ctx.createDelay) for (let i=0;i<4;i++) {
      const delay = ctx.createDelay(1);
      const gain = ctx.createGain();
      gain.gain.value = 0.42/(i+1);
      this.room.connect(delay);
      delay.connect(gain);
      gain.connect(this.wet);
      this.reflections.push(delay);
    }
  }

  mute(silent: boolean): void {
    this.master.gain.setTargetAtTime(silent ? 0 : 1,this.ctx.currentTime,0.006);
  }

  private position(v: Voice, initial: boolean): void {
    const s = v.source;
    let moving;
    if (s.track === "train") moving = this.sim?.getPolarTrainPos();
    if (s.track === "puppy") moving = this.sim?.puppyPose;
    if (s.track === "sleigh") moving = this.sim;
    const p = locate(this.listener,moving ? {...s,x:moving.x,z:moving.z} : s);
    if (initial) {
      v.volume.gain.value = p.gain;
      if (v.pan) v.pan.pan.value = p.pan;
    } else {
      v.volume.gain.setTargetAtTime(p.gain,this.ctx.currentTime,0.03);
      v.pan?.pan.setTargetAtTime(p.pan,this.ctx.currentTime,0.03);
    }
  }

  update(sim: ChristmasFpsSimulation, ear: ListenerPose, limit: number): void {
    this.sim = sim;
    this.limit = limit;
    this.listener = ear;
    const zone = sim.currentZone;
    const change = zone !== this.zone;
    if (change) {
      this.zone = zone;
      const [time,mix] = zone === "church_cupertino" ? [0.17,0.6] :
        zone === "ice_cavern" ? [0.124,0.55] : zone === "cheese_cabin" ? [0.027,0.24] : [0.016,0.06];
      this.reflections.forEach((delay,i) => delay.delayTime.value = time*(1+i*0.9));
      this.wet.gain.setTargetAtTime(mix,this.ctx.currentTime,0.06);
    }
    this.voices = this.voices.filter(v => {
      if (change || v.end<=this.ctx.currentTime) {
        v.volume.disconnect();
        v.pan?.disconnect();
        return false;
      }
      this.position(v,false);
      return true;
    });
  }

  // Contacts and overlapping skate grains share at most one channel per
  // brother. They yield to story cues even under the smallest audio budget.
  movement(source: Source, actor: number): AudioNode | undefined {
    const voice = this.voices.find(v=>v.actor===actor);
    if (voice) {
      voice.source = source;
      voice.end = this.ctx.currentTime+0.4;
      this.position(voice,false);
      return voice.volume;
    }
    if (this.voices.length>=this.limit) return;
    return this.open(source,actor);
  }

  route(source?: Source): AudioNode {
    if (!source) return this.master;
    if (this.voices.length >= this.limit) {
      let index = this.voices.findIndex(v=>v.actor!==undefined);
      if (index===-1) index = this.voices.findIndex(v=>!v.source.important);
      if (index===-1) {
        if (source.important) return this.master;
        return this.ctx.createGain(); // Disconnected, no additional spatial voice.
      }
      const [old] = this.voices.splice(index,1);
      old.volume.disconnect();
      old.pan?.disconnect();
    }
    return this.open(source);
  }

  private open(source: Source,actor?: number): GainNode {
    const volume = this.ctx.createGain();
    const pan = this.ctx.createStereoPanner?.();
    if (pan) volume.connect(pan);
    (pan ?? volume).connect(this.master);
    (pan ?? volume).connect(this.room);
    const duration = actor!==undefined ? 0.4 : source.important ? 2.5 : 0.85;
    const voice = {volume,pan,source,actor,end:this.ctx.currentTime+duration};
    this.voices.push(voice);
    this.position(voice,true);
    return volume;
  }

  dispose(): void {
    this.master.disconnect();
    this.room.disconnect();
    this.wet.disconnect();
    for (const delay of this.reflections) delay.disconnect();
    this.voices = [];
  }
}
