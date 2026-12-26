// Bilingual checkpoint encoding: prompt pair, N option pairs, N feedback pairs.
// Existing 10-string (two-option) cards keep their representation and answer keys.
export function checkpointChoices(cp: readonly string[]): number[] {
  return Array.from({ length: (cp.length - 2) / 4 }, (_, i) => i);
}

export function checkpointOption(cp: readonly string[], choice: number, zh: boolean): string {
  return cp[2 + 2 * choice + Number(zh)];
}

export function checkpointFeedback(cp: readonly string[], choice: number, zh: boolean): string {
  return cp[2 + 2 * checkpointChoices(cp).length + 2 * choice + Number(zh)];
}
