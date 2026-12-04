/** Shared, mutable probe state for the hero (read inside rAF loops, never rendered). */
export type Probe = {
  /** position relative to the hero element, px */
  x: number;
  y: number;
  /** 0..1, eases in when the pointer enters and out when it leaves */
  strength: number;
  target: number;
  /** "pointer" when following a real pointer, "auto" during the intro sweep */
  mode: "pointer" | "auto" | "idle";
  touch: boolean;
};

export const createProbe = (): Probe => ({
  x: -9999,
  y: -9999,
  strength: 0,
  target: 0,
  mode: "idle",
  touch: false,
});

/** Small deterministic PRNG so the node field looks the same between renders. */
export function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** What the hero can ask of the node field: flag the decoy nearest a click. */
export type FieldApi = {
  flagAt: (x: number, y: number, radius: number) => { hit: "new" | "again" | null; found: number; total: number };
};
