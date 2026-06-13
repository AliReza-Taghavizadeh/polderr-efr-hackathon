/**
 * Fairness engine.
 *
 * The spec is emphatic: the platform must NOT rank organizations by popularity,
 * donations, or traffic, and must avoid reinforcing visibility inequalities.
 * Directory/map ordering is therefore a rotating, semi-randomized, fairness-based
 * shuffle — never a metric sort.
 *
 * Approach: deterministic shuffle seeded by a daily-rotating salt (so the order
 * is stable within a day for caching/SSR consistency, but rotates over time so
 * every organization gets comparable top-of-list exposure across days).
 */

/** xmur3 string hash → 32-bit seed. */
function xmur3(str: string): () => number {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return h >>> 0;
  };
}

/** mulberry32 PRNG — fast, seeded, deterministic. */
function mulberry32(seed: number): () => number {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The salt that rotates the order. Defaults to the current UTC day. */
export function dailySalt(date = new Date()): string {
  return date.toISOString().slice(0, 10); // YYYY-MM-DD
}

/**
 * Deterministically shuffle items using a fairness salt. Same salt + same items
 * → same order (good for SSR/caching); changing the salt rotates exposure.
 *
 * @param items   items to order
 * @param keyOf   stable per-item key (e.g. org id) so the shuffle is reproducible
 * @param salt    rotation salt; defaults to the current day
 */
export function fairOrder<T>(
  items: readonly T[],
  keyOf: (item: T) => string,
  salt: string = dailySalt(),
): T[] {
  // Assign each item a seeded score derived from (salt + its key), then sort by it.
  // This is a stable, metric-free ordering that rotates with the salt.
  const scored = items.map((item) => {
    const seedFn = xmur3(`${salt}:${keyOf(item)}`);
    const rand = mulberry32(seedFn());
    return { item, score: rand() };
  });
  scored.sort((a, b) => a.score - b.score);
  return scored.map((s) => s.item);
}
