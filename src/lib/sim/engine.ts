export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const round = (value: number, digits = 2) => {
  if (!Number.isFinite(value)) return "—";
  const rounded = Number(value.toFixed(digits));
  return Object.is(rounded, -0) ? 0 : rounded;
};

export const fmt = (value: number, digits = 2): string => {
  if (!Number.isFinite(value)) return "—";
  const abs = Math.abs(value);
  if (abs !== 0 && (abs >= 1e6 || abs < 1e-3)) return value.toExponential(2);
  return Number(value.toFixed(digits)).toString();
};

export const DEG = Math.PI / 180;

export type ProjectileResult = {
  flightTime: number;
  range: number;
  maxHeight: number;
  vx: number;
  vy: number;
  impactSpeed: number;
  points: { t: number; x: number; y: number }[];
};

/** Ideal projectile launched from height h0 above ground. */
export function projectileMotion(
  speed: number,
  angleDeg: number,
  gravity: number,
  height = 0
): ProjectileResult {
  const rad = angleDeg * DEG;
  const vx = speed * Math.cos(rad);
  const vy = speed * Math.sin(rad);
  const flightTime = (vy + Math.sqrt(Math.max(0, vy * vy + 2 * gravity * Math.max(height, 0)))) / gravity;
  const range = vx * flightTime;
  const maxHeight = height + (vy * vy) / (2 * gravity);
  const impactSpeed = Math.hypot(vx, vy - gravity * flightTime);
  const points = Array.from({ length: 61 }, (_, index) => {
    const t = (flightTime * index) / 60;
    return { t, x: vx * t, y: height + vy * t - 0.5 * gravity * t * t };
  });
  return { flightTime, range, maxHeight, vx, vy, impactSpeed, points };
}

/** Series/parallel resistor network. */
export function seriesResistance(resistors: number[]): number {
  return resistors.reduce((sum, value) => sum + value, 0);
}

export function parallelResistance(resistors: number[]): number {
  const inverse = resistors.reduce((sum, value) => sum + (value > 0 ? 1 / value : 0), 0);
  return inverse > 0 ? 1 / inverse : 0;
}

export function makeSeries<T>(count: number, fn: (index: number) => T): T[] {
  return Array.from({ length: count }, (_, index) => fn(index));
}

/** Real-time simulation clock that stays deterministic before mount. */
export const SIM_DEFAULTS = {
  g: 9.81,
  c: 299792458,
  R: 8.314,
  NA: 6.02214076e23,
  kB: 1.380649e-23,
  h: 6.62607015e-34,
};
