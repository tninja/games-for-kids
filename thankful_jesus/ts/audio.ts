import { AUDIO_ASSET_MANIFEST } from "./assets";
import { HARP_FULL_SPECS } from "./constants";
import { SoundEvent } from "./types";

interface AudioWindow extends Window {
  webkitAudioContext?: typeof AudioContext;
}

export type AudioChannel = "music" | "ambience" | "instruments" | "sfx" | "narration" | "ui";

interface PraiseChord {
  bass: number;
  mid: number;
  top: number;
}

const PRAISE_CHORDS: PraiseChord[] = [
  { bass: 130.81, mid: 261.63, top: 329.63 },
  { bass: 196.0, mid: 293.66, top: 392.0 },
  { bass: 220.0, mid: 261.63, top: 329.63 },
  { bass: 174.61, mid: 261.63, top: 349.23 }
];

const SFX_SAMPLE_BY_EVENT: Partial<Record<SoundEvent, string>> = {
  page_turn: "sfx_page_turn",
  dove_wings: "sfx_dove_wings",
  ui_tap: "sfx_ui_tap",
  good_catch: "sfx_food_collect",
  blessing_token: "sfx_food_deliver",
  turn_step: "sfx_footstep",
  prayer_hang: "sfx_leaf_open"
};

export class JourneyAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private channelGains: Record<AudioChannel, GainNode | null> = {
    music: null,
    ambience: null,
    instruments: null,
    sfx: null,
    narration: null,
    ui: null
  };
  private channelVolumes: Record<AudioChannel, number> = {
    music: 0.42,
    ambience: 0.28,
    instruments: 0.85,
    sfx: 0.72,
    narration: 0.92,
    ui: 0.60
  };
  private muted = false;
  private hiddenPaused = false;
  private ducked = false;
  private bgTimer: ReturnType<typeof setInterval> | null = null;
  private bgActive = false;
  private bgFast = false;
  private bgBeat = 0;

  private bufferCache = new Map<string, AudioBuffer>();
  private loadingBuffers = new Map<string, Promise<AudioBuffer | null>>();
  private failedBuffers = new Set<string>();
  private activeMusicSource: AudioBufferSourceNode | null = null;
  private activeMusicId: string | null = null;
  private activeAmbienceSource: AudioBufferSourceNode | null = null;
  private activeAmbienceId: string | null = null;
  private activeSfxCount = 0;
  private lastEventTime = new Map<string, number>();

  private ensureGraph(): boolean {
    if (typeof window === "undefined") {
      return false;
    }
    if (!this.ctx) {
      const Ctor = window.AudioContext || (window as AudioWindow).webkitAudioContext;
      if (!Ctor) {
        return false;
      }
      this.ctx = new Ctor();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted || this.hiddenPaused ? 0 : 1;
      this.masterGain.connect(this.ctx.destination);

      const channels: AudioChannel[] = ["music", "ambience", "instruments", "sfx", "narration", "ui"];
      for (let i = 0; i < channels.length; i++) {
        const ch = channels[i];
        const g = this.ctx.createGain();
        g.gain.value = this.channelVolumes[ch];
        g.connect(this.masterGain);
        this.channelGains[ch] = g;
      }
    }
    return true;
  }

  public unlock(): void {
    if (!this.ensureGraph() || !this.ctx) {
      return;
    }
    if (this.ctx.state === "suspended" && !this.hiddenPaused) {
      this.ctx.resume().catch(() => {});
    }
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (muted) {
      this.stopHarpAccompaniment();
      this.stopMusic();
      this.stopAmbience();
    }
    this.updateMixGains();
  }

  public setHiddenPaused(paused: boolean): void {
    this.hiddenPaused = paused;
    if (paused) {
      this.stopHarpAccompaniment();
      if (this.ctx && this.ctx.state === "running" && typeof this.ctx.suspend === "function") {
        this.ctx.suspend().catch(() => {});
      }
    } else if (this.ctx && this.ctx.state === "suspended" && !this.muted) {
      this.ctx.resume().catch(() => {});
    }
    this.updateMixGains();
  }

  public setChannelVolume(channel: AudioChannel, volume: number): void {
    this.channelVolumes[channel] = Math.max(0, Math.min(1, volume));
    this.updateMixGains();
  }

  public getChannelVolume(channel: AudioChannel): number {
    return this.channelVolumes[channel];
  }

  public setSpeechDucking(ducked: boolean): void {
    if (this.ducked === ducked) {
      return;
    }
    this.ducked = ducked;
    this.updateMixGains();
  }

  private updateMixGains(): void {
    if (!this.ctx || !this.masterGain) {
      return;
    }
    const now = this.ctx.currentTime;
    const masterTarget = this.muted || this.hiddenPaused ? 0 : 1;
    this.masterGain.gain.setTargetAtTime(masterTarget, now, 0.04);

    const duckFactor = this.ducked ? 0.30 : 1.0;
    const channels: AudioChannel[] = ["music", "ambience", "instruments", "sfx", "narration", "ui"];
    for (let i = 0; i < channels.length; i++) {
      const ch = channels[i];
      const g = this.channelGains[ch];
      if (!g) {
        continue;
      }
      const mult = ch === "music" || ch === "ambience" ? duckFactor : 1.0;
      g.gain.setTargetAtTime(this.channelVolumes[ch] * mult, now, 0.06);
    }
  }

  private getAssetSrc(id: string): string | null {
    for (let i = 0; i < AUDIO_ASSET_MANIFEST.length; i++) {
      if (AUDIO_ASSET_MANIFEST[i].id === id) {
        return AUDIO_ASSET_MANIFEST[i].src;
      }
    }
    return null;
  }

  public loadAudioBuffer(id: string): Promise<AudioBuffer | null> {
    if (this.bufferCache.has(id)) {
      return Promise.resolve(this.bufferCache.get(id) || null);
    }
    if (this.failedBuffers.has(id)) {
      return Promise.resolve(null);
    }
    const existing = this.loadingBuffers.get(id);
    if (existing) {
      return existing;
    }
    const src = this.getAssetSrc(id);
    if (!src || typeof fetch !== "function" || !this.ensureGraph() || !this.ctx) {
      return Promise.resolve(null);
    }
    const ctxRef = this.ctx;
    const p = fetch(src)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Audio HTTP " + String(res.status));
        }
        return res.arrayBuffer();
      })
      .then((arr) => ctxRef.decodeAudioData(arr))
      .then((buf) => {
        this.bufferCache.set(id, buf);
        this.loadingBuffers.delete(id);
        return buf;
      })
      .catch(() => {
        this.failedBuffers.add(id);
        this.loadingBuffers.delete(id);
        return null;
      });
    this.loadingBuffers.set(id, p);
    return p;
  }

  public playMusicCue(id: string, loop = true, gainScale = 1.0): void {
    if (this.muted || this.hiddenPaused || !this.ensureGraph() || !this.ctx) {
      return;
    }
    if (this.activeMusicId === id && this.activeMusicSource) {
      const musicGain = this.channelGains.music;
      if (musicGain) {
        const duckFactor = this.ducked ? 0.30 : 1.0;
        musicGain.gain.setTargetAtTime(this.channelVolumes.music * gainScale * duckFactor, this.ctx.currentTime, 0.12);
      }
      return;
    }
    this.activeMusicId = id;
    this.loadAudioBuffer(id).then((buf) => {
      if (!buf || !this.ctx || this.muted || this.hiddenPaused || this.activeMusicId !== id) {
        return;
      }
      this.stopMusic(false);
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = loop;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.01, this.ctx.currentTime);
      g.gain.linearRampToValueAtTime(gainScale, this.ctx.currentTime + 0.35);
      src.connect(g);
      g.connect(this.channelGains.music || this.ctx.destination);
      src.start();
      this.activeMusicSource = src;
    });
  }

  public stopMusic(clearId = true): void {
    if (clearId) {
      this.activeMusicId = null;
    }
    if (this.activeMusicSource) {
      try {
        this.activeMusicSource.stop();
        this.activeMusicSource.disconnect();
      } catch {
        // Ignore already stopped source
      }
      this.activeMusicSource = null;
    }
  }

  public playAmbienceCue(id: string): void {
    if (this.muted || this.hiddenPaused || !this.ensureGraph() || !this.ctx) {
      return;
    }
    if (this.activeAmbienceId === id && this.activeAmbienceSource) {
      return;
    }
    this.activeAmbienceId = id;
    this.loadAudioBuffer(id).then((buf) => {
      if (!buf || !this.ctx || this.muted || this.hiddenPaused || this.activeAmbienceId !== id) {
        return;
      }
      this.stopAmbience(false);
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.connect(this.channelGains.ambience || this.ctx.destination);
      src.start();
      this.activeAmbienceSource = src;
    });
  }

  public stopAmbience(clearId = true): void {
    if (clearId) {
      this.activeAmbienceId = null;
    }
    if (this.activeAmbienceSource) {
      try {
        this.activeAmbienceSource.stop();
        this.activeAmbienceSource.disconnect();
      } catch {
        // Ignore already stopped source
      }
      this.activeAmbienceSource = null;
    }
  }

  public isHarpAccompanimentPlaying(): boolean {
    return this.bgActive && !this.muted;
  }

  public setHarpAccompaniment(active: boolean, fastTempo: boolean): void {
    const shouldRun = active && !this.muted && !this.hiddenPaused;
    if (!shouldRun) {
      this.stopHarpAccompaniment();
      return;
    }
    if (this.bgActive && this.bgFast === fastTempo) {
      return;
    }
    this.stopHarpAccompaniment();
    this.stopMusic();
    this.bgActive = true;
    this.bgFast = fastTempo;
    this.bgBeat = 0;

    if (typeof setInterval !== "function") {
      return;
    }
    const beatMs = fastTempo ? 518 : 698;
    this.playAccompanimentBeat();
    this.bgTimer = setInterval(() => {
      if (!this.bgActive || this.muted || this.hiddenPaused) {
        this.stopHarpAccompaniment();
        return;
      }
      this.playAccompanimentBeat();
    }, beatMs);
  }

  public stopHarpAccompaniment(): void {
    this.bgActive = false;
    if (this.bgTimer !== null) {
      clearInterval(this.bgTimer);
      this.bgTimer = null;
    }
  }

  private playAccompanimentBeat(): void {
    if (this.muted || this.hiddenPaused || !this.ctx || this.ctx.state !== "running") {
      return;
    }
    const now = this.ctx.currentTime;
    const beatInBar = this.bgBeat % 4;
    const chord = PRAISE_CHORDS[Math.floor(this.bgBeat / 4) % PRAISE_CHORDS.length];
    this.bgBeat += 1;

    if (beatInBar === 0) {
      this.tone(chord.bass, chord.bass, 0.36, "sine", 0.065, now, "music");
      this.tone(chord.mid, chord.mid, 0.28, "triangle", 0.042, now + 0.02, "music");
      this.tone(chord.top, chord.top, 0.26, "sine", 0.036, now + 0.045, "music");
    } else if (beatInBar === 2) {
      this.tone(chord.bass * 1.5, chord.bass * 1.5, 0.22, "sine", 0.04, now, "music");
      this.tone(chord.top, chord.top, 0.22, "triangle", 0.036, now + 0.015, "music");
    } else {
      this.tone(chord.mid, chord.mid, 0.14, "sine", 0.028, now, "music");
      this.tone(880, 620, 0.045, "triangle", 0.024, now, "music");
    }
  }

  public playHarpPitch(freqHz: number, sampleId?: string): void {
    if (this.muted || this.hiddenPaused || !this.ctx || this.ctx.state !== "running") {
      return;
    }
    const buf = sampleId ? this.bufferCache.get(sampleId) : undefined;
    if (buf) {
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.connect(this.channelGains.instruments || this.ctx.destination);
      src.start();
      return;
    }
    if (sampleId) {
      void this.loadAudioBuffer(sampleId);
    }
    const now = this.ctx.currentTime;
    this.tone(freqHz, freqHz, 0.28, "triangle", 0.18, now, "instruments");
    this.tone(freqHz * 2, freqHz * 2, 0.16, "sine", 0.06, now, "instruments");
  }

  public play(event: SoundEvent): void {
    if (this.muted || this.hiddenPaused || !this.ctx || this.ctx.state !== "running") {
      return;
    }
    const nowMs = Date.now();
    const prevMs = this.lastEventTime.get(event) || 0;
    if (nowMs - prevMs < 45) {
      return;
    }
    this.lastEventTime.set(event, nowMs);

    if (event.startsWith("harp_")) {
      const idx = Number(event.slice(5));
      const spec = HARP_FULL_SPECS[idx] || HARP_FULL_SPECS[0];
      this.playHarpPitch(spec.freqHz, spec.sampleId);
      return;
    }

    const sampleId = SFX_SAMPLE_BY_EVENT[event];
    if (sampleId) {
      const buf = this.bufferCache.get(sampleId);
      if (buf && this.activeSfxCount < 6) {
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        const rateVar = 0.96 + Math.random() * 0.08;
        src.playbackRate.value = rateVar;
        const target = event === "ui_tap" || event === "page_turn" ? this.channelGains.ui : this.channelGains.sfx;
        src.connect(target || this.ctx.destination);
        this.activeSfxCount += 1;
        src.onended = () => {
          this.activeSfxCount = Math.max(0, this.activeSfxCount - 1);
          try {
            src.disconnect();
          } catch {
            // Ignore cleanup error
          }
        };
        src.start();
        return;
      }
      void this.loadAudioBuffer(sampleId);
    }

    const now = this.ctx.currentTime;
    switch (event) {
      case "page_turn":
        this.tone(360, 520, 0.10, "sine", 0.08, now, "ui");
        break;
      case "dove_wings":
        this.tone(420, 620, 0.12, "sine", 0.09, now, "sfx");
        break;
      case "ui_tap":
        this.tone(640, 640, 0.06, "sine", 0.08, now, "ui");
        break;
      case "pray_blessing":
        this.tone(392.0, 392.0, 0.16, "sine", 0.13, now, "sfx");
        this.tone(493.88, 493.88, 0.16, "sine", 0.13, now + 0.09, "sfx");
        this.tone(587.33, 587.33, 0.20, "sine", 0.14, now + 0.18, "sfx");
        this.tone(783.99, 783.99, 0.28, "sine", 0.15, now + 0.28, "sfx");
        break;
      case "good_catch":
        this.tone(523.25, 659.25, 0.11, "sine", 0.15, now, "sfx");
        break;
      case "blessing_token":
        this.tone(587.33, 659.25, 0.10, "triangle", 0.15, now, "sfx");
        this.tone(880.0, 880.0, 0.16, "sine", 0.15, now + 0.08, "sfx");
        break;
      case "gentle_bump":
        this.tone(240, 175, 0.12, "triangle", 0.10, now, "sfx");
        break;
      case "turn_step":
        this.tone(440, 587.33, 0.09, "triangle", 0.14, now, "sfx");
        break;
      case "tile_place":
        this.tone(523.25, 659.25, 0.11, "sine", 0.14, now, "sfx");
        this.tone(783.99, 783.99, 0.13, "sine", 0.13, now + 0.07, "sfx");
        break;
      case "tile_hint":
        this.tone(320, 280, 0.10, "sine", 0.09, now, "sfx");
        break;
      case "stage_win":
        this.tone(523.25, 523.25, 0.11, "triangle", 0.15, now, "sfx");
        this.tone(659.25, 659.25, 0.11, "triangle", 0.15, now + 0.10, "sfx");
        this.tone(783.99, 783.99, 0.20, "triangle", 0.17, now + 0.20, "sfx");
        break;
      case "prayer_hang":
        this.tone(587.33, 659.25, 0.14, "sine", 0.13, now, "sfx");
        this.tone(880.0, 880.0, 0.20, "sine", 0.13, now + 0.09, "sfx");
        break;
      case "journey_fanfare":
        this.tone(523.25, 523.25, 0.12, "triangle", 0.14, now, "sfx");
        this.tone(659.25, 659.25, 0.12, "triangle", 0.14, now + 0.11, "sfx");
        this.tone(783.99, 783.99, 0.15, "triangle", 0.15, now + 0.22, "sfx");
        this.tone(1046.5, 1046.5, 0.34, "sine", 0.17, now + 0.34, "sfx");
        break;
      case "jesus_chime":
        this.tone(523.25, 523.25, 0.14, "sine", 0.12, now, "sfx");
        this.tone(659.25, 659.25, 0.14, "sine", 0.12, now + 0.08, "sfx");
        this.tone(783.99, 783.99, 0.18, "sine", 0.13, now + 0.16, "sfx");
        this.tone(1046.5, 1046.5, 0.26, "sine", 0.12, now + 0.24, "sfx");
        break;
      case "tree_rustle":
        this.tone(698.46, 880.0, 0.10, "sine", 0.10, now, "sfx");
        this.tone(880.0, 1046.5, 0.12, "sine", 0.09, now + 0.07, "sfx");
        break;
    }
  }

  private tone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    startTime: number,
    channel: AudioChannel = "sfx"
  ): void {
    if (!this.ctx) {
      return;
    }
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, startTime);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), startTime + duration);
    }
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    osc.connect(gain);
    gain.connect(this.channelGains[channel] || this.ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }
}
