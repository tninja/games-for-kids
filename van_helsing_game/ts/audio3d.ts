import type { SimEvent, SimEventKind, ZoneId } from "./types";

type SfxClipId =
  | "revolver_shot"
  | "crossbow_bolt"
  | "tojo_whir"
  | "sunlight_blast"
  | "silver_stake"
  | "bell_cathedral"
  | "thunder_storm"
  | "hyde_roar"
  | "vampire_shriek"
  | "werewolf_howl"
  | "dodge_whoosh"
  | "weakpoint_crit";

interface SampleLayerSpec {
  clip: SfxClipId;
  gain: number;
  rate: number;
  jitter: number;
  spatial?: boolean;
}

const SFX_FILES: readonly SfxClipId[] = [
  "revolver_shot",
  "crossbow_bolt",
  "tojo_whir",
  "sunlight_blast",
  "silver_stake",
  "bell_cathedral",
  "thunder_storm",
  "hyde_roar",
  "vampire_shriek",
  "werewolf_howl",
  "dodge_whoosh",
  "weakpoint_crit"
];

const EVENT_FOLEY_MAP: Record<SimEventKind, readonly SampleLayerSpec[]> = {
  fire_revolvers: [{ clip: "revolver_shot", gain: 0.78, rate: 1.0, jitter: 0.055 }],
  fire_tojo: [{ clip: "tojo_whir", gain: 0.68, rate: 1.0, jitter: 0.04 }],
  blade_catch: [{ clip: "weakpoint_crit", gain: 0.64, rate: 1.32, jitter: 0.02 }],
  fire_crossbow: [{ clip: "crossbow_bolt", gain: 0.66, rate: 1.02, jitter: 0.06 }],
  ammo_switch: [{ clip: "crossbow_bolt", gain: 0.44, rate: 1.38, jitter: 0.02 }],
  fire_sunlight: [{ clip: "dodge_whoosh", gain: 0.52, rate: 1.25, jitter: 0.04 }],
  sunlight_burst: [{ clip: "sunlight_blast", gain: 0.86, rate: 1.0, jitter: 0.03, spatial: true }],
  fire_stake: [{ clip: "silver_stake", gain: 0.88, rate: 1.0, jitter: 0.04 }],
  stake_finisher: [
    { clip: "silver_stake", gain: 0.96, rate: 0.88, jitter: 0.02, spatial: true },
    { clip: "weakpoint_crit", gain: 0.82, rate: 0.92, jitter: 0.02, spatial: true }
  ],
  ally_shot: [{ clip: "crossbow_bolt", gain: 0.36, rate: 1.18, jitter: 0.05, spatial: true }],
  ally_synergy: [
    { clip: "sunlight_blast", gain: 0.72, rate: 1.18, jitter: 0.03, spatial: true },
    { clip: "crossbow_bolt", gain: 0.56, rate: 0.92, jitter: 0.03, spatial: true }
  ],
  relic_found: [{ clip: "bell_cathedral", gain: 0.62, rate: 1.48, jitter: 0.01 }],
  bridge_detonate: [
    { clip: "thunder_storm", gain: 0.96, rate: 0.86, jitter: 0.02, spatial: true },
    { clip: "sunlight_blast", gain: 0.88, rate: 0.78, jitter: 0.02, spatial: true }
  ],
  vampire_unmasked: [
    { clip: "vampire_shriek", gain: 0.78, rate: 1.08, jitter: 0.04, spatial: true },
    { clip: "weakpoint_crit", gain: 0.68, rate: 1.18, jitter: 0.02, spatial: true }
  ],
  mural_solved: [
    { clip: "sunlight_blast", gain: 0.76, rate: 1.15, jitter: 0.02 },
    { clip: "bell_cathedral", gain: 0.72, rate: 1.32, jitter: 0.01 }
  ],
  vampire_dissolve: [
    { clip: "vampire_shriek", gain: 0.65, rate: 0.76, jitter: 0.04, spatial: true },
    { clip: "sunlight_blast", gain: 0.52, rate: 1.34, jitter: 0.03, spatial: true }
  ],
  fire_surge: [
    { clip: "thunder_storm", gain: 0.68, rate: 1.25, jitter: 0.05 }
  ],
  werewolf_transform: [
    { clip: "werewolf_howl", gain: 0.88, rate: 0.92, jitter: 0.02 },
    { clip: "thunder_storm", gain: 0.55, rate: 1.15, jitter: 0.03 }
  ],
  werewolf_claw: [
    { clip: "dodge_whoosh", gain: 0.72, rate: 0.85, jitter: 0.06 },
    { clip: "hyde_roar", gain: 0.32, rate: 1.35, jitter: 0.06 }
  ],
  werewolf_pounce: [
    { clip: "dodge_whoosh", gain: 0.82, rate: 0.72, jitter: 0.04 },
    { clip: "hyde_roar", gain: 0.48, rate: 1.18, jitter: 0.04 }
  ],
  werewolf_howl: [{ clip: "werewolf_howl", gain: 0.92, rate: 1.0, jitter: 0.03 }],
  dodge_roll: [{ clip: "dodge_whoosh", gain: 0.66, rate: 1.05, jitter: 0.05 }],
  perfect_dodge: [
    { clip: "dodge_whoosh", gain: 0.74, rate: 0.82, jitter: 0.02 },
    { clip: "bell_cathedral", gain: 0.42, rate: 1.65, jitter: 0.01 }
  ],
  aegis_block: [{ clip: "bell_cathedral", gain: 0.44, rate: 1.85, jitter: 0.04, spatial: true }],
  aegis_shatter: [{ clip: "sunlight_blast", gain: 0.82, rate: 1.16, jitter: 0.04, spatial: true }],
  coil_shatter: [{ clip: "sunlight_blast", gain: 0.82, rate: 1.16, jitter: 0.04, spatial: true }],
  vampire_screech: [{ clip: "vampire_shriek", gain: 0.68, rate: 1.0, jitter: 0.07, spatial: true }],
  wing_cripple: [
    { clip: "vampire_shriek", gain: 0.78, rate: 0.82, jitter: 0.03, spatial: true },
    { clip: "weakpoint_crit", gain: 0.74, rate: 1.08, jitter: 0.03, spatial: true }
  ],
  target_stagger: [
    { clip: "bell_cathedral", gain: 0.52, rate: 1.35, jitter: 0.02, spatial: true },
    { clip: "weakpoint_crit", gain: 0.78, rate: 0.9, jitter: 0.02, spatial: true }
  ],
  clock_chime: [{ clip: "bell_cathedral", gain: 0.86, rate: 1.0, jitter: 0.015, spatial: true }],
  bell_toll: [{ clip: "bell_cathedral", gain: 0.86, rate: 1.0, jitter: 0.015, spatial: true }],
  cure_injected: [{ clip: "sunlight_blast", gain: 0.74, rate: 1.24, jitter: 0.02 }],
  reload_crossbow: [{ clip: "crossbow_bolt", gain: 0.45, rate: 0.78, jitter: 0.03 }],
  hit_enemy: [{ clip: "weakpoint_crit", gain: 0.48, rate: 0.76, jitter: 0.06, spatial: true }],
  hit_crit: [{ clip: "weakpoint_crit", gain: 0.78, rate: 1.12, jitter: 0.04, spatial: true }],
  headshot_crit: [{ clip: "weakpoint_crit", gain: 0.84, rate: 1.22, jitter: 0.03, spatial: true }],
  wall_ricochet: [{ clip: "weakpoint_crit", gain: 0.28, rate: 1.55, jitter: 0.08, spatial: true }],
  crate_break: [{ clip: "silver_stake", gain: 0.58, rate: 1.28, jitter: 0.05, spatial: true }],
  grapple_launch: [
    { clip: "crossbow_bolt", gain: 0.64, rate: 1.24, jitter: 0.03 },
    { clip: "tojo_whir", gain: 0.42, rate: 1.35, jitter: 0.03 }
  ],
  grapple_land: [{ clip: "dodge_whoosh", gain: 0.68, rate: 0.74, jitter: 0.04 }],
  thunder_crack: [{ clip: "thunder_storm", gain: 0.82, rate: 1.0, jitter: 0.06 }],
  hyde_roar: [{ clip: "hyde_roar", gain: 0.82, rate: 1.0, jitter: 0.05, spatial: true }],
  hyde_slam: [{ clip: "silver_stake", gain: 0.84, rate: 0.68, jitter: 0.04, spatial: true }],
  hyde_defeated: [{ clip: "bell_cathedral", gain: 0.78, rate: 1.12, jitter: 0.02, spatial: true }],
  player_hit: [{ clip: "silver_stake", gain: 0.66, rate: 0.62, jitter: 0.04 }],
  ward_reset: [{ clip: "bell_cathedral", gain: 0.68, rate: 0.84, jitter: 0.02 }],
  encounter_reset: [{ clip: "bell_cathedral", gain: 0.72, rate: 0.78, jitter: 0.02 }],
  view_toggle: [{ clip: "dodge_whoosh", gain: 0.34, rate: 1.4, jitter: 0.02 }],
  narration_chime: [{ clip: "bell_cathedral", gain: 0.46, rate: 1.25, jitter: 0.01 }],
  confession_chime: [{ clip: "bell_cathedral", gain: 0.46, rate: 1.25, jitter: 0.01 }],
  mission_scroll: [{ clip: "weakpoint_crit", gain: 0.42, rate: 1.18, jitter: 0.03 }],
  armory_equip: [{ clip: "weakpoint_crit", gain: 0.42, rate: 1.18, jitter: 0.03 }],
  upgrade_buy: [{ clip: "weakpoint_crit", gain: 0.46, rate: 1.26, jitter: 0.03 }],
  hint_pulse: [{ clip: "weakpoint_crit", gain: 0.38, rate: 1.32, jitter: 0.02 }],
  zone_transition: [{ clip: "bell_cathedral", gain: 0.5, rate: 0.94, jitter: 0.02 }]
};

function getAudioContextCtor(): (new () => AudioContext) | null {
  if (typeof globalThis === "undefined") {
    return null;
  }
  const g = globalThis as typeof globalThis & {
    AudioContext?: new () => AudioContext;
    webkitAudioContext?: new () => AudioContext;
  };
  return g.AudioContext ?? g.webkitAudioContext ?? null;
}

/**
 * V2 Multi-Layer Foley & 3D HRTF Spatial Acoustic Engine.
 * Zero raw OscillatorNode pitch-sweep beeps: plays physical-modeled stereo .mp3
 * foley samples under assets/audio/sfx/ with HRTF panning & gothic hall reverb.
 */
export class VanHelsingAudio3D {
  readonly usesOscillatorBeeps = false;
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private dryBus: GainNode | null = null;
  private wetBus: GainNode | null = null;
  private convolver: ConvolverNode | null = null;
  private buffers = new Map<SfxClipId, AudioBuffer>();
  private loadingStarted = false;
  private activeZone: ZoneId = "paris_notre_dame";
  private listenerX = 0;
  private listenerZ = 0;
  muted = false;

  unlock(): void {
    if (typeof window === "undefined") {
      return;
    }
    if (!this.ctx) {
      const AudioCtor = getAudioContextCtor();
      if (!AudioCtor) {
        return;
      }
      try {
        this.ctx = new AudioCtor();
        const comp = this.ctx.createDynamicsCompressor();
        comp.threshold.value = -14;
        comp.ratio.value = 3.2;
        comp.connect(this.ctx.destination);

        this.master = this.ctx.createGain();
        this.master.gain.value = this.muted ? 0 : 0.72;
        this.master.connect(comp);

        this.dryBus = this.ctx.createGain();
        this.dryBus.gain.value = 0.88;
        this.dryBus.connect(this.master);

        this.wetBus = this.ctx.createGain();
        this.wetBus.gain.value = 0.34;
        this.convolver = this.ctx.createConvolver();
        this.convolver.buffer = this.buildCathedralImpulse(this.ctx, 2.2);
        this.wetBus.connect(this.convolver);
        this.convolver.connect(this.master);

        this.buildFallbackFoleyBuffers(this.ctx);
        void this.preloadSfxAssets();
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
      this.master.gain.setTargetAtTime(muted ? 0 : 0.72, this.ctx.currentTime, 0.04);
    }
  }

  syncListener(x: number, y: number, z: number, yaw: number): void {
    this.listenerX = x;
    this.listenerZ = z;
    if (!this.ctx || !this.ctx.listener) {
      return;
    }
    const l = this.ctx.listener;
    if (l.positionX && l.forwardX) {
      const now = this.ctx.currentTime;
      l.positionX.setValueAtTime(x, now);
      l.positionY.setValueAtTime(y, now);
      l.positionZ.setValueAtTime(z, now);
      l.forwardX.setValueAtTime(-Math.sin(yaw), now);
      l.forwardY.setValueAtTime(0, now);
      l.forwardZ.setValueAtTime(-Math.cos(yaw), now);
    }
  }

  syncZone(zone: ZoneId): void {
    if (zone === this.activeZone) {
      return;
    }
    this.activeZone = zone;
    if (!this.wetBus || !this.ctx) {
      return;
    }
    let wet = 0.32;
    if (zone === "vatican_sanctuary") {
      wet = 0.48;
    } else if (zone === "castle_gallery" || zone === "dracula_spire") {
      wet = 0.4;
    }
    this.wetBus.gain.setTargetAtTime(wet, this.ctx.currentTime, 0.2);
  }

  private buildCathedralImpulse(ctx: AudioContext, seconds: number): AudioBuffer {
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch += 1) {
      const data = buf.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i += 1) {
        const decay = Math.pow(1 - i / len, 2.6);
        const white = (Math.random() * 2 - 1) * decay;
        lp = lp * 0.45 + white * 0.55;
        data[i] = lp * 0.52;
      }
    }
    return buf;
  }

  private buildFallbackFoleyBuffers(ctx: AudioContext): void {
    const sr = ctx.sampleRate;
    const makeTransient = (dur: number, bodyHz: number, snap: number): AudioBuffer => {
      const n = Math.floor(sr * dur);
      const b = ctx.createBuffer(1, n, sr);
      const d = b.getChannelData(0);
      let lp = 0;
      for (let i = 0; i < n; i += 1) {
        const t = i / sr;
        const sub = Math.sin(2 * Math.PI * (bodyHz * Math.exp(-t * 20) + 42) * t) * Math.exp(-t * 14);
        const nse = (Math.random() * 2 - 1) * Math.exp(-t * snap);
        lp = lp * 0.42 + nse * 0.58;
        d[i] = (sub * 0.72 + lp * 0.65) * 0.85;
      }
      return b;
    };
    this.buffers.set("revolver_shot", makeTransient(0.45, 140, 16));
    this.buffers.set("crossbow_bolt", makeTransient(0.32, 240, 24));
    this.buffers.set("tojo_whir", makeTransient(0.48, 420, 9));
    this.buffers.set("sunlight_blast", makeTransient(0.75, 160, 8));
    this.buffers.set("silver_stake", makeTransient(0.62, 110, 11));
    this.buffers.set("bell_cathedral", makeTransient(1.4, 293.66, 4));
    this.buffers.set("thunder_storm", makeTransient(1.4, 72, 3));
    this.buffers.set("hyde_roar", makeTransient(0.68, 92, 6));
    this.buffers.set("vampire_shriek", makeTransient(0.52, 620, 8));
    this.buffers.set("werewolf_howl", makeTransient(0.95, 260, 4));
    this.buffers.set("dodge_whoosh", makeTransient(0.32, 130, 14));
    this.buffers.set("weakpoint_crit", makeTransient(0.38, 340, 15));
  }

  private async preloadSfxAssets(): Promise<void> {
    if (this.loadingStarted || !this.ctx) {
      return;
    }
    this.loadingStarted = true;
    const ctx = this.ctx;
    await Promise.all(
      SFX_FILES.map(async (id) => {
        try {
          const res = await fetch(`assets/audio/sfx/${id}.mp3`);
          if (!res.ok) {
            return;
          }
          const decoded = await ctx.decodeAudioData(await res.arrayBuffer());
          this.buffers.set(id, decoded);
        } catch {
          // Retain sculpted AudioBuffer fallback
        }
      })
    );
  }

  private playLayer(spec: SampleLayerSpec, ev: SimEvent): void {
    if (!this.ctx || !this.dryBus || !this.wetBus || this.muted) {
      return;
    }
    const buf = this.buffers.get(spec.clip);
    if (!buf) {
      return;
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const jitter = 1 + (Math.random() * 2 - 1) * spec.jitter;
    src.playbackRate.value = Math.max(0.45, Math.min(2.2, spec.rate * jitter));

    const gain = this.ctx.createGain();
    gain.gain.value = spec.gain * (0.93 + Math.random() * 0.07);
    src.connect(gain);

    if (spec.spatial && ev.x !== undefined && ev.z !== undefined && this.ctx.createPanner) {
      const dist = Math.hypot(ev.x - this.listenerX, ev.z - this.listenerZ);
      if (dist > 1.2) {
        const panner = this.ctx.createPanner();
        panner.panningModel = "HRTF";
        panner.distanceModel = "inverse";
        panner.refDistance = 5.5;
        panner.maxDistance = 48;
        panner.rolloffFactor = 0.85;
        panner.positionX.value = ev.x;
        panner.positionY.value = ev.y ?? 1.5;
        panner.positionZ.value = ev.z;
        gain.connect(panner);
        panner.connect(this.dryBus);
        panner.connect(this.wetBus);
        src.start();
        return;
      }
    }

    gain.connect(this.dryBus);
    gain.connect(this.wetBus);
    src.start();
  }

  handleEvents(events: SimEvent[]): void {
    if (!this.ctx || this.muted) {
      return;
    }
    for (const ev of events) {
      const layers = EVENT_FOLEY_MAP[ev.kind];
      for (const layer of layers) {
        this.playLayer(layer, ev);
      }
    }
  }
}
