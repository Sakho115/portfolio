/**
 * Deterministic pseudo-random number generation (Mulberry32).
 * Preserved from reference neural engine so geometry & cascade seeding remain reproducible.
 */

export type Rng = () => number;

export function makeRng(seed: number): Rng {
  let a = seed >>> 0;

  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function range(rng: Rng, min: number, max: number): number {
  return min + rng() * (max - min);
}

export function rangeInt(rng: Rng, min: number, max: number): number {
  return Math.floor(range(rng, min, max));
}

export function centered(rng: Rng, extent: number): number {
  return (rng() - 0.5) * extent;
}

export function pickIndex(rng: Rng, length: number): number {
  return Math.floor(rng() * length);
}
