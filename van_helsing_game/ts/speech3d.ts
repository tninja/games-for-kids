import { pickLang } from "./i18n";
import type { LocaleId, NarrationBeat } from "./types";

export interface GothicVoiceProfile {
  rate: number;
  pitch: number;
  preferFemale: boolean;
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
    return { rate: 1.0 + zhBoost, pitch: 1.22, preferFemale: true };
  }
  if (s.includes("carl") || speaker.includes(ZH_CARL)) {
    return { rate: 1.05 + zhBoost, pitch: 1.08, preferFemale: false };
  }
  if (s.includes("cardinal") || s.includes("jinette") || speaker.includes(ZH_CARDINAL)) {
    return { rate: 0.88 + zhBoost, pitch: 0.74, preferFemale: false };
  }
  if (s.includes("monster") || s.includes("frankenstein") || speaker.includes(ZH_MONSTER)) {
    return { rate: 0.8 + zhBoost, pitch: 0.62, preferFemale: false };
  }
  if (s.includes("dracula") || s.includes("hellbeast") || speaker.includes(ZH_DRACULA)) {
    return { rate: 0.87 + zhBoost, pitch: 0.68, preferFemale: false };
  }
  if (s.includes("van helsing") || s.includes("gabriel") || speaker.includes(ZH_VAN_HELSING)) {
    return { rate: 0.94 + zhBoost, pitch: 0.82, preferFemale: false };
  }
  // Default gothic chronicler / narrator
  return { rate: 0.91 + zhBoost, pitch: 0.78, preferFemale: false };
}

export function formatNarrationSpeech(beat: NarrationBeat, locale: LocaleId): string {
  const title = pickLang(locale, beat.title);
  const body = beat.lines.map((l) => pickLang(locale, l)).join(locale === "zh" ? " " : " ");
  return locale === "zh" ? `${title}\u3002${body}` : `${title}. ${body}`;
}

export class VanHelsingSpeech3D {
  enabled = true;
  audioMasterMuted = false;
  lastSpokenText = "";
  lastSpokenLang = "";
  lastSpeaker = "";

  get isAvailable(): boolean {
    return (
      typeof window !== "undefined" &&
      "speechSynthesis" in window &&
      typeof SpeechSynthesisUtterance !== "undefined"
    );
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) this.stop();
  }

  setAudioMasterMuted(muted: boolean): void {
    this.audioMasterMuted = muted;
    if (muted) this.stop();
  }

  private pickBrowserVoice(locale: LocaleId, preferFemale: boolean): SpeechSynthesisVoice | null {
    if (!this.isAvailable) return null;
    try {
      const voices = window.speechSynthesis.getVoices();
      if (!voices || voices.length === 0) return null;

      const targetPrefix = locale === "zh" ? "zh" : "en";
      const matching = voices.filter((v) => v.lang.toLowerCase().startsWith(targetPrefix));
      if (matching.length === 0) return null;

      if (locale === "zh") {
        const cn = matching.filter((v) => v.lang.toLowerCase().includes("cn") || v.lang.toLowerCase().includes("hans"));
        const pool = cn.length > 0 ? cn : matching;
        if (preferFemale) {
          const fem = pool.find((v) => /xiaoxiao|ting-?ting|mei-?jia|yaoyao|female|huihui/i.test(v.name));
          if (fem) return fem;
        } else {
          const male = pool.find((v) => /yunxi|kangkang|yunjian|male/i.test(v.name));
          if (male) return male;
        }
        return pool[0];
      }

      // English gothic flavor: prefer en-GB or clear en-US voices
      if (preferFemale) {
        const fem = matching.find((v) => /samantha|victoria|serena|kate|zira|aria|female|google uk english female/i.test(v.name));
        if (fem) return fem;
      } else {
        const ukMale = matching.find((v) => /daniel|arthur|george|ryan|guy|david|google uk english male/i.test(v.name));
        if (ukMale) return ukMale;
      }
      const gb = matching.find((v) => v.lang.toLowerCase().includes("gb"));
      return gb || matching[0];
    } catch {
      return null;
    }
  }

  speak(
    speaker: string,
    text: string,
    locale: LocaleId,
    onStart?: () => void
  ): boolean {
    if (!this.enabled || this.audioMasterMuted) return false;
    const cleaned = text.trim();
    if (!cleaned) return false;

    const langTag = locale === "zh" ? "zh-CN" : "en-US";
    const profile = getVanHelsingVoiceProfile(speaker, locale);
    this.lastSpeaker = speaker;
    this.lastSpokenText = cleaned;
    this.lastSpokenLang = langTag;

    if (!this.isAvailable) {
      return true;
    }

    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(cleaned);
      utter.lang = langTag;
      utter.rate = profile.rate;
      utter.pitch = profile.pitch;
      utter.volume = 0.96;

      const voice = this.pickBrowserVoice(locale, profile.preferFemale);
      if (voice) utter.voice = voice;

      if (onStart) onStart();
      window.speechSynthesis.speak(utter);
      return true;
    } catch {
      return false;
    }
  }

  speakNarration(beat: NarrationBeat, locale: LocaleId, onStart?: () => void): boolean {
    return this.speak("narrator", formatNarrationSpeech(beat, locale), locale, onStart);
  }

  stop(): void {
    if (!this.isAvailable) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
}
