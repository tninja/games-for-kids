export interface VoiceProfile {
  rate: number;
  pitch: number;
  catchphrase?: string;
}

export function getVoiceProfile(speaker: string): VoiceProfile {
  const s = speaker.toLowerCase();
  if (s.includes("santa")) return { rate: 0.9, pitch: 0.72, catchphrase: "Ho, ho, ho!" };
  if (s.includes("polar") || s.includes("train")) {
    return { rate: 0.92, pitch: 0.78, catchphrase: "Choo-choo! All aboard!" };
  }
  if (s.includes("mewtwo")) return { rate: 0.88, pitch: 0.78 };
  if (s.includes("hippo")) return { rate: 0.94, pitch: 0.76 };
  if (s.includes("grinch")) return { rate: 1.04, pitch: 0.84 };
  if (s.includes("pikachu")) return { rate: 1.14, pitch: 1.52, catchphrase: "Pika-pika!" };
  if (s.includes("eevee")) return { rate: 1.08, pitch: 1.44, catchphrase: "Eev-ee!" };
  if (s.includes("sonic")) return { rate: 1.18, pitch: 1.15, catchphrase: "Gotta go fast!" };
  if (
    s.includes("jigglypuff") ||
    s.includes("jerry") ||
    s.includes("tails") ||
    s.includes("amy")
  ) {
    return { rate: 1.06, pitch: 1.38 };
  }
  if (s.includes("saber")) return { rate: 1.02, pitch: 1.16, catchphrase: "ROAR-meow!" };
  return { rate: 0.98, pitch: 1.06 };
}

export function formatSpokenLine(
  speaker: string,
  text: string,
  bilingualCheer = false
): string {
  const profile = getVoiceProfile(speaker);
  const hasCatch =
    profile.catchphrase &&
    text.toLowerCase().includes(profile.catchphrase.slice(0, 5).toLowerCase());
  const prefix = profile.catchphrase && !hasCatch ? `${profile.catchphrase} ` : "";
  const suffix = bilingualCheer ? " Merry Christmas! Sheng Dan Kuai Le!" : "";
  return `${speaker} says: ${prefix}${text}${suffix}`;
}

export class HolidaySpeech {
  enabled = true;
  bilingualCheer = false;

  speak(speaker: string, text: string): void {
    if (!this.enabled) return;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (typeof SpeechSynthesisUtterance === "undefined") return;
    try {
      window.speechSynthesis.cancel();
      const profile = getVoiceProfile(speaker);
      const utter = new SpeechSynthesisUtterance(
        formatSpokenLine(speaker, text, this.bilingualCheer)
      );
      utter.lang = "en-US";
      utter.rate = profile.rate;
      utter.pitch = profile.pitch;
      window.speechSynthesis.speak(utter);
    } catch {
      // Safe no-op if speech synthesis is blocked or unsupported
    }
  }

  stop(): void {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
}
