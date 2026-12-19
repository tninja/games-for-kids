export const LEVELS = {
  high:   { ratio: 1.5, shadow: 2048, snow: [250,136,34], sources: 16, voices: 32 },
  medium: { ratio: 1.25, shadow: 1024, snow: [190,90,0], sources: 10, voices: 20 },
  low:    { ratio: 1, shadow: 0, snow: [100,40,0], sources: 6, voices: 12 }
};
export type Quality = keyof typeof LEVELS;
export type Preference = Quality | "auto";

export class QualityControl {
  preference: Preference = "auto";
  level: Quality = "high";
  private slow = 0;
  private heavy = 0;
  private stable = 0;
  private pausedShadows = false;
  get budget() { return LEVELS[this.level]; }
  get dropShadows() { return this.preference === "auto" && this.pausedShadows; }

  select(mode: Preference): void {
    this.preference = mode;
    this.level = mode === "auto" ? "high" : mode;
    this.slow = this.heavy = this.stable = 0;
    this.pausedShadows = false;
  }

  // Ignore pauses. Ease one tier at a time and require long headroom before recovery.
  frame(dt: number): boolean {
    if (this.preference !== "auto" || dt > 0.3 || dt <= 0) return false;
    this.slow = Math.max(0, this.slow + (dt > 0.036 ? 1 : -1));
    // Avoid switching the shadow shader every frame around the slow threshold.
    if (this.slow>=90) this.pausedShadows = true;
    else if (this.slow<=45) this.pausedShadows = false;
    this.heavy = Math.max(0, this.heavy + (dt > 0.023 ? 1 : -1));
    this.stable = dt < 0.019 ? this.stable + 1 : 0;
    if (this.level === "high" && this.heavy >= 45) {
      this.level = "medium";
      this.heavy = 0;
    } else if (this.level === "medium" && this.slow >= 120) {
      this.level = "low";
      this.slow = 0;
    } else if (this.level !== "high" && this.stable >= 900) {
      this.level = this.level === "low" ? "medium" : "high";
      this.stable = 0;
    } else return false;
    return true;
  }
}
