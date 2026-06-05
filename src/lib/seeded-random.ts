/** Deterministic pseudo-random — same seed → same sequence. */
export function seededRandom(seed: number): number {
  const x = Math.sin(seed * 127.1 + seed * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function roundTo(value: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

export function seededRange(
  seed: number,
  min: number,
  max: number,
  decimals = 2
): number {
  const value = min + seededRandom(seed) * (max - min);
  return roundTo(value, decimals);
}

export function seededPick<T>(seed: number, items: readonly T[]): T {
  return items[Math.floor(seededRandom(seed) * items.length)]!;
}
