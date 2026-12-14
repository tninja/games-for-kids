import { JourneyAudio } from "./audio";
import { JourneySpeech, SpeechSegment } from "./speech";
import { LangMode, LocalizedText } from "./types";

export type NarrationSpeaker = "narrator" | "scripture" | "direction" | "prayer";

export interface NarrationCue {
  id: string;
  speaker: NarrationSpeaker;
  text: LocalizedText;
}

export class NarrationController {
  private speech: JourneySpeech;
  private audio: JourneyAudio;
  private activeId: string | null = null;
  private duckTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(speech: JourneySpeech, audio: JourneyAudio) {
    this.speech = speech;
    this.audio = audio;
  }

  public isSupported(): boolean {
    return this.speech.isSupported();
  }

  public setMuted(muted: boolean): void {
    this.speech.setMuted(muted);
    if (muted) {
      this.endDuck();
    }
  }

  public stop(): void {
    this.activeId = null;
    this.speech.stop();
    this.endDuck();
  }

  private beginDuck(estimatedMs: number): void {
    this.audio.setSpeechDucking(true);
    if (this.duckTimer !== null && typeof clearTimeout === "function") {
      clearTimeout(this.duckTimer);
      this.duckTimer = null;
    }
    if (typeof setTimeout === "function") {
      this.duckTimer = setTimeout(() => {
        this.endDuck();
      }, Math.max(1200, Math.min(18000, estimatedMs)));
    }
  }

  private endDuck(): void {
    this.audio.setSpeechDucking(false);
    if (this.duckTimer !== null && typeof clearTimeout === "function") {
      clearTimeout(this.duckTimer);
      this.duckTimer = null;
    }
  }

  public speakCue(cue: NarrationCue, langMode: LangMode): boolean {
    this.activeId = cue.id;
    if (!this.speech.isSupported()) {
      this.endDuck();
      return false;
    }
    const textLen =
      langMode === "en"
        ? cue.text.en.length
        : langMode === "zh"
          ? cue.text.zh.length * 2
          : cue.text.en.length + cue.text.zh.length * 2;
    this.beginDuck(textLen * 75 + 900);
    const ok = this.speech.speakLocalized(cue.text, langMode);
    if (!ok) {
      this.endDuck();
    }
    return ok;
  }

  public speakSequence(id: string, segments: SpeechSegment[]): boolean {
    this.activeId = id;
    if (!this.speech.isSupported()) {
      this.endDuck();
      return false;
    }
    const totalChars = segments.reduce((acc, s) => acc + s.text.length, 0);
    this.beginDuck(totalChars * 85 + 1000);
    const ok = this.speech.speakSequence(segments);
    if (!ok) {
      this.endDuck();
    }
    return ok;
  }

  public getActiveCueId(): string | null {
    return this.activeId;
  }
}
