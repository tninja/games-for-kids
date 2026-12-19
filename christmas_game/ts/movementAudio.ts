import type { MovementCue } from "./types";
import type { SoundStage } from "./spatialAudio";

const RATE = 24000;
const TAU = 2*Math.PI;

// Generate small mono samples once. A low thump carries weight, a short
// resonant tail describes the floor and filtered grains give snow its crunch.
function sample(ctx: AudioContext, cue: MovementCue, variant: number): AudioBuffer {
  const {kind,surface} = cue;
  const sliding = kind==="slide" || kind==="skate";
  const landing = kind==="land", braking = kind==="brake";
  const duration = sliding ? 0.24 : landing ? 0.29 : braking ? 0.21 : 0.145;
  const buffer = ctx.createBuffer(1,Math.round(RATE*duration),RATE);
  const data = buffer.getChannelData(0);
  let seed = 173+variant*817;
  const random = () => ((seed = (Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  let bass = 0, mid = 0, high = 0, crunch = 0, peak = 0;
  for (let i=0;i<data.length;i++) {
    const t = i/RATE, progress = i/(data.length-1);
    const white = 2*random()-1;
    bass += (white-bass)*0.054;
    mid += (white-mid)*0.29;
    high += (white-high)*0.72;
    crunch = random()<0.005 ? random() : crunch*0.988;
    let sound: number;
    if (sliding) {
      const edge = kind==="skate" ? 0.55 : 0.16;
      sound = (mid-bass + edge*(high-mid) + (kind==="slide" ? 1.7 : 0.3)*bass) *
        Math.sin(Math.PI*progress);
    } else {
      const strike = Math.sin(TAU*t*((landing ? 133 : 179)-195*t))*Math.exp(-t*(landing ? 23 : 42));
      const knock = (hz: number,damping: number) => Math.sin(TAU*hz*t)*Math.exp(-damping*t);
      let texture: number;
      switch (surface) {
        case "wood":
          texture = knock(278,31)+0.45*knock(528,49)+mid*Math.exp(-64*t);
          break;
        case "stone":
          texture = (mid+high)*Math.exp(-71*t)+0.58*knock(625,47)+0.26*knock(1040,60);
          break;
        case "ice":
          texture = (high-mid)*Math.exp(-19*t)+0.34*knock(1340,24)+0.18*knock(2125,36);
          break;
        case "snow":
          texture = (mid-bass)*(0.8+crunch*3.4)*Math.exp(-13*t)+bass*Math.exp(-21*t);
          break;
      }
      const scrape = (mid-bass)*Math.exp(-11*t)*(1+crunch);
      sound = braking ? scrape+0.28*texture : texture+(landing ? 1.4 : 0.53)*strike;
      sound *= Math.min(1,t/0.003,(duration-t)/0.014);
    }
    data[i] = sound;
    peak = Math.max(peak,Math.abs(sound));
  }
  for (let i=0;i<data.length;i++) data[i] /= peak;
  return buffer;
}

export class MovementAudio {
  private readonly cache = new Map<string,AudioBuffer>();
  private readonly next = [0,0];
  private readonly sequence = [0,1];
  private readonly glide = ["",""];
  private readonly grains = [new Set<GainNode>(), new Set<GainNode>()];

  clear(): void {
    this.cache.clear();
    this.next.fill(0);
    this.glide.fill("");
    for (const grains of this.grains) grains.clear();
  }

  update(ctx: AudioContext, stage: SoundStage, cues: readonly MovementCue[]): void {
    const now = ctx.currentTime;
    for (const actor of [0,1]) {
      const cue = cues.find(c=>c.actor===actor);
      const gliding = cue?.kind==="skate" || cue?.kind==="slide";
      const mode = gliding ? cue.kind : "";
      const grains = this.grains[actor];
      if (mode!==this.glide[actor]) {
        // Release the last overlapping grains at takeoff instead of letting
        // an ice scrape linger through the airborne pose.
        for (const gain of grains) gain.gain.setTargetAtTime(0,now,0.008);
        grains.clear();
        this.next[actor] = now;
        this.glide[actor] = mode;
      }
      if (!cue || (gliding && now<this.next[actor])) continue;
      const strength = cue.strength;
      const variant = gliding ? this.sequence[actor]++%3 : Number(cue.foot==="right");
      const rate = gliding ? 0.8+0.44*strength :
        (actor ? 1.055 : 0.975)*(variant ? 1.04 : 0.97)*(0.95+strength*0.08);
      const peak = cue.kind==="land" ? 0.21 : gliding ? 0.095 : 0.14;
      const output = stage.movement(cue.position,actor);
      if (!output) continue;
      try {
        const key = cue.kind+"-"+cue.surface+"-"+variant;
        let buffer = this.cache.get(key);
        if (!buffer) {
          buffer = sample(ctx,cue,variant);
          this.cache.set(key,buffer);
        }
        const src = ctx.createBufferSource();
        const gain = ctx.createGain();
        gain.gain.value = peak*(gliding ? strength : 0.43+0.57*strength)*(actor ? 0.78 : 1);
        src.buffer = buffer;
        src.playbackRate.value = rate;
        src.connect(gain);
        gain.connect(output);
        src.start(now);
        // Half-overlap short grains. No looping node can survive a paused tab.
        if (gliding) {
          grains.add(gain);
          src.onended = () => grains.delete(gain);
          this.next[actor] = Math.max(now-0.035,this.next[actor])+buffer.duration/(2*rate);
        }
      } catch {
        // A device without buffer playback can still use the other tone cues.
      }
    }
  }
}
