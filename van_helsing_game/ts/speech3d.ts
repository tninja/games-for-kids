import { pickLang } from "./i18n";
import type { LocaleId, NarrationBeat } from "./types";

export interface GothicVoiceProfile {
  rate: number;
  pitch: number;
  preferFemale: boolean;
  timbreHz: number;
}

// ASCII-safe Chinese character keywords (\uXXXX) so source & bundle remain 100% ASCII
const ZH_ANNA = "\u5b89\u5a1c";
const ZH_CARL = "\u5361\u5c14";
const ZH_CARDINAL = "\u5409\u5185\u7279";
const ZH_MONSTER = "\u602a\u7269";
const ZH_DRACULA = "\u5fb7\u53e4\u62c9";
const ZH_VAN_HELSING = "\u8303\u6d77\u8f9b";

export function getVanHelsingVoiceProfile(speaker: string, locale: LocaleId): GothicVoiceProfile {
  const s = speaker.toLowerCase();
  const zhBoost = locale === "zh" ? 0.04 : 0;

  if (s.includes("anna") || speaker.includes(ZH_ANNA)) {
    return { rate: 1.0 + zhBoost, pitch: 1.22, preferFemale: true, timbreHz: 293.66 };
  }
  if (s.includes("carl") || speaker.includes(ZH_CARL)) {
    return { rate: 1.05 + zhBoost, pitch: 1.08, preferFemale: false, timbreHz: 246.94 };
  }
  if (s.includes("cardinal") || s.includes("jinette") || speaker.includes(ZH_CARDINAL)) {
    return { rate: 0.88 + zhBoost, pitch: 0.74, preferFemale: false, timbreHz: 146.83 };
  }
  if (s.includes("monster") || s.includes("frankenstein") || speaker.includes(ZH_MONSTER)) {
    return { rate: 0.8 + zhBoost, pitch: 0.62, preferFemale: false, timbreHz: 98.0 };
  }
  if (s.includes("dracula") || s.includes("hellbeast") || speaker.includes(ZH_DRACULA)) {
    return { rate: 0.87 + zhBoost, pitch: 0.68, preferFemale: false, timbreHz: 110.0 };
  }
  if (s.includes("van helsing") || s.includes("gabriel") || speaker.includes(ZH_VAN_HELSING)) {
    return { rate: 0.94 + zhBoost, pitch: 0.82, preferFemale: false, timbreHz: 164.81 };
  }
  return { rate: 0.91 + zhBoost, pitch: 0.78, preferFemale: false, timbreHz: 146.83 };
}

export function formatNarrationSpeech(beat: NarrationBeat, locale: LocaleId): string {
  const title = pickLang(locale, beat.title);
  const body = beat.lines.map((l) => pickLang(locale, l)).join(" ");
  return locale === "zh" ? `${title}\u3002${body}` : `${title}. ${body}`;
}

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
 * V2 Offline Cinema Voiceover & Atmospheric Cue Controller.
 * Browser OS robotic TTS is strictly removed; plays pre-rendered local voice
 * clips under assets/audio/voice/ when present and falls back to silent
 * cinema-subtitle presentation with BGM sidechain ducking.
 */
export class VanHelsingSpeech3D {
  readonly usesBrowserTts = false;
  enabled = true;
  audioMasterMuted = false;
  lastSpokenText = "";
  lastSpokenLang = "";
  lastSpeaker = "";

  private ctx: AudioContext | null = null;
  private activeSource: AudioBufferSourceNode | null = null;
  private clipCache = new Map<string, AudioBuffer | null>();

  get isAvailable(): boolean {
    return typeof window !== "undefined";
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.stop();
    }
  }

  setAudioMasterMuted(muted: boolean): void {
    this.audioMasterMuted = muted;
    if (muted) {
      this.stop();
    }
  }

  private ensureContext(): AudioContext | null {
    if (!this.ctx) {
      const Ctor = getAudioContextCtor();
      if (!Ctor) {
        return null;
      }
      try {
        this.ctx = new Ctor();
      } catch {
        this.ctx = null;
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playDecodedClip(ctx: AudioContext, buf: AudioBuffer | null, onStart?: () => void): void {
    if (!buf || !this.enabled || this.audioMasterMuted) {
      return;
    }
    this.stop();
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const gain = ctx.createGain();
    gain.gain.value = 0.92;
    src.connect(gain);
    gain.connect(ctx.destination);
    this.activeSource = src;
    if (onStart) {
      onStart();
    }
    src.start();
  }

  private async playOptionalVoiceClip(clipKey: string, onStart?: () => void): Promise<void> {
    if (!this.isAvailable || !clipKey.startsWith("nar_")) {
      return;
    }
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }
    const baseKey = clipKey.replace(/_(en|zh)$/, "");
    if (this.clipCache.has(baseKey)) {
      this.playDecodedClip(ctx, this.clipCache.get(baseKey) ?? null, onStart);
      return;
    }
    try {
      const res = await fetch(`assets/audio/voice/${baseKey}.mp3`);
      if (!res.ok) {
        this.clipCache.set(baseKey, null);
        return;
      }
      const decoded = await ctx.decodeAudioData(await res.arrayBuffer());
      this.clipCache.set(baseKey, decoded);
      this.playDecodedClip(ctx, decoded, onStart);
    } catch {
      this.clipCache.set(baseKey, null);
    }
  }

  speak(
    speaker: string,
    text: string,
    locale: LocaleId,
    onStart?: () => void
  ): boolean {
    if (!this.enabled || this.audioMasterMuted) {
      return false;
    }
    const cleaned = text.trim();
    if (!cleaned) {
      return false;
    }

    const langTag = locale === "zh" ? "zh-CN" : "en-US";
    getVanHelsingVoiceProfile(speaker, locale);
    this.lastSpeaker = speaker;
    this.lastSpokenText = cleaned;
    this.lastSpokenLang = langTag;

    if (onStart) {
      onStart();
    }
    return true;
  }

  speakNarration(beat: NarrationBeat, locale: LocaleId, onStart?: () => void): boolean {
    const ok = this.speak("narrator", formatNarrationSpeech(beat, locale), locale, onStart);
    if (ok) {
      void this.playOptionalVoiceClip(`${beat.id}_${locale}`, onStart);
    }
    return ok;
  }

  stop(): void {
    if (this.activeSource) {
      try {
        this.activeSource.stop();
      } catch {
        // Ignore already stopped buffer
      }
      this.activeSource = null;
    }
  }
}
