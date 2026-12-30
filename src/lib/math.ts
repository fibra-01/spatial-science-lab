export type QuadraticSolution = {
  kind: "none" | "one-real" | "two-real" | "complex" | "all-real" | "invalid";
  discriminant: number;
  roots: number[];
  complexRoots?: { real: number; imaginary: number }[];
};

/**
 * Solve ax² + bx + c = 0 over the real numbers. Complex roots are reported
 * separately using a ± bi form with b >= 0. Non-finite input returns an
 * explicit invalid result instead of NaN roots.
 */
export function solveQuadratic(a: number, b: number, c: number): QuadraticSolution {
  if (![a, b, c].every(Number.isFinite)) {
    return { kind: "invalid", discriminant: Number.NaN, roots: [] };
  }
  if (a === 0) {
    if (b === 0) {
      return c === 0
        ? { kind: "all-real", discriminant: 0, roots: [] }
        : { kind: "none", discriminant: Number.NaN, roots: [] };
    }
    return { kind: "one-real", discriminant: 0, roots: [-c / b] };
  }
  const discriminant = b * b - 4 * a * c;
  if (discriminant > 0) {
    const root = Math.sqrt(discriminant);
    const r1 = (-b - root) / (2 * a);
    const r2 = (-b + root) / (2 * a);
    return {
      kind: "two-real",
      discriminant,
      roots: [Math.min(r1, r2), Math.max(r1, r2)],
    };
  }
  if (discriminant === 0) {
    return { kind: "one-real", discriminant, roots: [-b / (2 * a)] };
  }
  const real = -b / (2 * a);
  const imaginary = Math.sqrt(-discriminant) / Math.abs(2 * a);
  return {
    kind: "complex",
    discriminant,
    roots: [],
    complexRoots: [
      { real, imaginary },
      { real, imaginary: -imaginary },
    ],
  };
}

export type LinearSystemSolution =
  | { kind: "unique"; x: number; y: number; determinant: number }
  | { kind: "none"; determinant: number }
  | { kind: "infinite"; determinant: number }
  | { kind: "invalid" };

/**
 * Solve a₁x + b₁y = c₁ and a₂x + b₂y = c₂ by elimination/Cramer's rule.
 */
export function solveLinearSystem2x2(
  a1: number,
  b1: number,
  c1: number,
  a2: number,
  b2: number,
  c2: number,
): LinearSystemSolution {
  if (![a1, b1, c1, a2, b2, c2].every(Number.isFinite)) return { kind: "invalid" };
  const determinant = a1 * b2 - a2 * b1;
  if (Math.abs(determinant) < 1e-12) {
    // Check consistency: the two equations represent the same line if
    // a1*c2 === a2*c1 and b1*c2 === b2*c1.
    const consistent =
      Math.abs(a1 * c2 - a2 * c1) < 1e-9 && Math.abs(b1 * c2 - b2 * c1) < 1e-9;
    return { kind: consistent ? "infinite" : "none", determinant: 0 };
  }
  return {
    kind: "unique",
    x: (c1 * b2 - c2 * b1) / determinant,
    y: (a1 * c2 - a2 * c1) / determinant,
    determinant,
  };
}

export type StatisticsSummary = {
  count: number;
  sum: number;
  mean: number;
  median: number;
  modes: number[];
  minimum: number;
  maximum: number;
  range: number;
  variance: number;
  standardDeviation: number;
  quartile1: number;
  quartile3: number;
};

function medianSorted(sorted: number[]): number {
  const middle = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) return sorted[middle];
  return (sorted[middle - 1] + sorted[middle]) / 2;
}

/** Quartiles using the median-of-halves (Tukey) convention. */
export function summariseStatistics(values: number[]): StatisticsSummary | null {
  if (values.length === 0) return null;
  if (values.some((value) => !Number.isFinite(value))) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const count = sorted.length;
  const sum = sorted.reduce((total, value) => total + value, 0);
  const mean = sum / count;
  const variance =
    sorted.reduce((total, value) => total + (value - mean) ** 2, 0) / count;
  const frequencies = new Map<number, number>();
  for (const value of sorted) frequencies.set(value, (frequencies.get(value) ?? 0) + 1);
  const highest = Math.max(...frequencies.values());
  const modes =
    highest > 1
      ? [...frequencies.entries()]
          .filter(([, frequency]) => frequency === highest)
          .map(([value]) => value)
          .sort((a, b) => a - b)
      : [];
  const lowerHalf = sorted.slice(0, Math.floor(count / 2));
  const upperHalf = sorted.slice(Math.ceil(count / 2));
  const quartile1 = lowerHalf.length ? medianSorted(lowerHalf) : sorted[0];
  const quartile3 = upperHalf.length ? medianSorted(upperHalf) : sorted[count - 1];
  return {
    count,
    sum,
    mean,
    median: medianSorted(sorted),
    modes,
    minimum: sorted[0],
    maximum: sorted[count - 1],
    range: sorted[count - 1] - sorted[0],
    variance,
    standardDeviation: Math.sqrt(variance),
    quartile1,
    quartile3,
  };
}

export type SequenceAnalysis = {
  terms: number[];
  nth: number | null;
  sum: number;
  converges: boolean;
  infiniteSum: number | null;
  type: "arithmetic" | "geometric";
};

export function analyseSequence(input: {
  type: "arithmetic" | "geometric";
  firstTerm: number;
  differenceOrRatio: number;
  terms: number;
}): SequenceAnalysis | null {
  const { type, firstTerm, differenceOrRatio, terms } = input;
  if (
    !Number.isFinite(firstTerm) ||
    !Number.isFinite(differenceOrRatio) ||
    !Number.isInteger(terms) ||
    terms < 1 ||
    terms > 200
  ) {
    return null;
  }
  const list: number[] = [];
  for (let index = 0; index < terms; index += 1) {
    list.push(
      type === "arithmetic"
        ? firstTerm + index * differenceOrRatio
        : firstTerm * differenceOrRatio ** index,
    );
  }
  const nth = list[terms - 1] ?? null;
  const sum = list.reduce((total, value) => total + value, 0);
  const converges = type === "geometric" && Math.abs(differenceOrRatio) < 1;
  return {
    terms: list,
    nth,
    sum,
    converges,
    infiniteSum: converges ? firstTerm / (1 - differenceOrRatio) : null,
    type,
  };
}

export function vectorMagnitude(x: number, y: number, z = 0): number {
  if (![x, y, z].every(Number.isFinite)) return Number.NaN;
  return Math.hypot(x, y, z);
}

export function dotProduct2D(ax: number, ay: number, bx: number, by: number): number {
  if (![ax, ay, bx, by].every(Number.isFinite)) return Number.NaN;
  return ax * bx + ay * by;
}

export function determinant2x2(a: number, b: number, c: number, d: number): number {
  if (![a, b, c, d].every(Number.isFinite)) return Number.NaN;
  return a * d - b * c;
}

export function inverse2x2(
  a: number,
  b: number,
  c: number,
  d: number,
): { a: number; b: number; c: number; d: number } | null {
  const determinant = determinant2x2(a, b, c, d);
  if (!Number.isFinite(determinant) || Math.abs(determinant) < 1e-12) return null;
  return {
    a: d / determinant,
    b: -b / determinant,
    c: -c / determinant,
    d: a / determinant,
  };
}

export type ShapeMetrics = {
  area?: number;
  perimeter?: number;
  surfaceArea?: number;
  volume?: number;
};

export function circleMetrics(radius: number): ShapeMetrics | null {
  if (!Number.isFinite(radius) || radius <= 0) return null;
  return {
    area: Math.PI * radius * radius,
    perimeter: 2 * Math.PI * radius,
  };
}

export function triangleMetrics(a: number, b: number, c: number): ShapeMetrics | null {
  if (![a, b, c].every(Number.isFinite) || a <= 0 || b <= 0 || c <= 0) return null;
  if (a + b <= c || a + c <= b || b + c <= a) return null;
  const s = (a + b + c) / 2;
  return {
    area: Math.sqrt(s * (s - a) * (s - b) * (s - c)),
    perimeter: a + b + c,
  };
}

export function cuboidMetrics(
  length: number,
  width: number,
  height: number,
): ShapeMetrics | null {
  if (![length, width, height].every(Number.isFinite) || length <= 0 || width <= 0 || height <= 0) {
    return null;
  }
  return {
    surfaceArea: 2 * (length * width + length * height + width * height),
    volume: length * width * height,
  };
}

export function cylinderMetrics(radius: number, height: number): ShapeMetrics | null {
  if (![radius, height].every(Number.isFinite) || radius <= 0 || height <= 0) return null;
  return {
    surfaceArea: 2 * Math.PI * radius * (radius + height),
    volume: Math.PI * radius * radius * height,
  };
}

export function coneMetrics(radius: number, height: number): ShapeMetrics | null {
  if (![radius, height].every(Number.isFinite) || radius <= 0 || height <= 0) return null;
  const slant = Math.hypot(radius, height);
  return {
    surfaceArea: Math.PI * radius * (radius + slant),
    volume: (Math.PI * radius * radius * height) / 3,
  };
}

export function sphereMetrics(radius: number): ShapeMetrics | null {
  if (!Number.isFinite(radius) || radius <= 0) return null;
  return {
    surfaceArea: 4 * Math.PI * radius * radius,
    volume: (4 / 3) * Math.PI * radius ** 3,
  };
}

/** Numerical derivative of a function at x using the central difference. */
export function numericalDerivative(
  fn: (x: number) => number,
  x: number,
  h = 1e-5,
): number {
  if (!Number.isFinite(x) || !Number.isFinite(h) || h <= 0) return Number.NaN;
  return (fn(x + h) - fn(x - h)) / (2 * h);
}
