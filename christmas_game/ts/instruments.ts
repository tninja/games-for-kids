export type Instrument = "celesta" | "glock" | "pizz" | "horn" | "strings" | "choir" | "sleigh";
interface Sample {
  rate: number;
  hz: number;
  data: string;
  loopStart: number;
  loopEnd: number;
}
declare global {
  interface Window { villageInstruments?: Partial<Record<Instrument, Sample>>; }
}

// The optional script contains short, mono 16-bit WAVs. Decode only the voices
// actually played. No fetch, autoplay, decoder, or audio context during boot.
export class Instruments {
  private readonly cache = new Map<Instrument, AudioBuffer | null>();
  private ends: number[] = [];
  limit = 32;

  private buffer(ctx: AudioContext, name: Instrument, sample: Sample): AudioBuffer | null {
    if (this.cache.has(name)) return this.cache.get(name) ?? null;
    try {
      const raw = atob(sample.data);
      if (raw.slice(0,4)!=="RIFF" || raw.slice(36,40)!=="data" || raw.length<=44 ||
          (raw.length%2) || !(sample.hz>0)) throw new Error("Invalid PCM sample");
      const size = (raw.length-44)/2;
      const buf = ctx.createBuffer(1,size,sample.rate);
      const floats = buf.getChannelData(0);
      for (let i=0; i<size; i++) {
        const x = raw.charCodeAt(44+2*i) | (raw.charCodeAt(45+2*i)<<8);
        floats[i] = (x>=32768 ? x-65536 : x)/32768;
      }
      this.cache.set(name,buf);
      return buf;
    } catch {
      this.cache.set(name,null);
      return null;
    }
  }

  // False requests the oscillator fallback. Budgeted-out ornament voices
  // must stay silent rather than spawning extra oscillators.
  play(ctx: AudioContext, out: AudioNode, name: Instrument, hz: number, when: number,
       length: number, volume: number): boolean {
    const sample = typeof window !== "undefined" && window.villageInstruments?.[name];
    if (!sample || !ctx.createBufferSource) return false;
    const buf = this.buffer(ctx,name,sample);
    if (!buf) return false;
    this.ends = this.ends.filter(end=>end>ctx.currentTime);
    if (this.ends.length>=this.limit) return true;
    try {
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const rate = name==="sleigh" ? 0.36 : hz/sample.hz;
      src.playbackRate.setValueAtTime(rate,when);
      const sustained = name==="strings" || name==="horn" || name==="choir";
      src.loop = name!=="sleigh" && name!=="pizz";
      src.loopStart = sample.loopStart/sample.rate;
      src.loopEnd = sample.loopEnd/sample.rate;
      const gain = ctx.createGain();
      const end = when + (src.loop ? length : Math.min(length,buf.duration/rate));
      const attack = Math.min((end-when)*0.25, sustained ? 0.085 : 0.006);
      gain.gain.setValueAtTime(0.0001,when);
      gain.gain.linearRampToValueAtTime(volume,when+attack);
      if (sustained) gain.gain.linearRampToValueAtTime(volume*0.83,when+(end-when)*0.7);
      gain.gain.exponentialRampToValueAtTime(0.0001,end);
      src.connect(gain);
      gain.connect(out);
      src.start(when);
      src.stop(end+0.005);
      this.ends.push(end);
      return true;
    } catch { return false; }
  }

  clear(): void { this.cache.clear(); this.ends = []; }
}
