// Optional side-quest progress. Kept separate from mastery/deployment state.
export type RelicProgress = { clues: number; solved: number[] };
export type TreasureLog = Record<number, RelicProgress>;
export const treasureChapters = Array.from({ length: 14 }, (_, i) => i + 1);
export const treasureCaseCount = (chapter: number) => chapter === 6 ? 3 : 2;
export function treasureProgress(log: TreasureLog, chapter: number): RelicProgress {
  return log[chapter] ?? { clues: 0, solved: Array(treasureCaseCount(chapter)).fill(-1) };
}
export function discoverClue(log: TreasureLog, chapter: number, clue: number): boolean {
  if (!treasureChapters.includes(chapter) || (clue !== 0 && clue !== 1)) return false;
  const p = treasureProgress(log, chapter);
  if (p.clues & (1 << clue)) return false;
  log[chapter] = { ...p, clues: p.clues | (1 << clue) };
  return true;
}
export const foundRelic = (log: TreasureLog, ch: number) => {
  const p = treasureProgress(log, ch);
  return p.clues === 3 && p.solved.length === treasureCaseCount(ch) && p.solved.every(i => i >= 0);
};
export const relicCount = (log: TreasureLog) => treasureChapters.filter(ch => foundRelic(log, ch)).length;

export function validTreasureLog(value: unknown): value is TreasureLog {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  return Object.entries(value).every(([key,p]) => {
    const ch = Number(key);
    return String(ch) === key && treasureChapters.includes(ch) && p && typeof p === "object" &&
      Number.isInteger(p.clues) && p.clues >= 0 && p.clues <= 3 &&
      Array.isArray(p.solved) && p.solved.length === treasureCaseCount(ch) &&
      p.solved.every((n: unknown) => typeof n === "number" && Number.isInteger(n) && n >= -1 && n < (ch === 6 ? 4 : 3)) &&
      (p.clues === 3 || p.solved.every((n: number) => n === -1));
  });
}
