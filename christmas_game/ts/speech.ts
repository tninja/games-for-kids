export class HolidaySpeech {
  enabled = true;

  speak(speaker: string, text: string): void {
    if (!this.enabled) return;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (typeof SpeechSynthesisUtterance === "undefined") return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(`${speaker} says: ${text}`);
      utter.lang = "en-US";
      utter.rate = 0.98;
      utter.pitch = 1.06;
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
