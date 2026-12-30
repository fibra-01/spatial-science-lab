export type RegressionPoint = { x: number; y: number };

export type LinearRegressionResult = {
  slope: number;
  intercept: number;
  mse: number;
  rSquared: number;
};

export function meanSquaredError(
  points: RegressionPoint[],
  slope: number,
  intercept: number,
): number {
  if (points.length === 0) return Number.NaN;
  if (!Number.isFinite(slope) || !Number.isFinite(intercept)) return Number.NaN;
  let total = 0;
  for (const point of points) {
    if (!Number.isFinite(point.x) || !Number.isFinite(point.y)) return Number.NaN;
    total += (point.y - (slope * point.x + intercept)) ** 2;
  }
  return total / points.length;
}

/** Ordinary least-squares fit of y = slope·x + intercept. */
export function linearRegression(points: RegressionPoint[]): LinearRegressionResult | null {
  if (points.length < 2) return null;
  if (points.some((point) => !Number.isFinite(point.x) || !Number.isFinite(point.y))) {
    return null;
  }
  const n = points.length;
  const meanX = points.reduce((sum, point) => sum + point.x, 0) / n;
  const meanY = points.reduce((sum, point) => sum + point.y, 0) / n;
  let numerator = 0;
  let denominator = 0;
  for (const point of points) {
    numerator += (point.x - meanX) * (point.y - meanY);
    denominator += (point.x - meanX) ** 2;
  }
  const slope = denominator === 0 ? 0 : numerator / denominator;
  const intercept = meanY - slope * meanX;
  const mse = meanSquaredError(points, slope, intercept);
  const totalVariance = points.reduce((sum, point) => sum + (point.y - meanY) ** 2, 0);
  const rSquared = totalVariance === 0 ? (mse === 0 ? 1 : 0) : 1 - (mse * n) / totalVariance;
  return { slope, intercept, mse, rSquared };
}

/** Deterministic Fisher–Yates shuffle driven by a small seeded PRNG. */
export function shuffleDeterministic<T>(values: T[], seed = 42): T[] {
  const result = [...values];
  let state = seed >>> 0;
  const nextRandom = () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(nextRandom() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

export function splitDataset<T>(
  rows: T[],
  testFraction: number,
  seed = 42,
): { train: T[]; test: T[] } {
  if (!Number.isFinite(testFraction) || testFraction < 0 || testFraction > 1) {
    return { train: [...rows], test: [] };
  }
  const shuffled = shuffleDeterministic(rows, seed);
  const testCount = Math.min(
    shuffled.length,
    Math.max(0, Math.round(shuffled.length * testFraction)),
  );
  return {
    train: shuffled.slice(testCount),
    test: shuffled.slice(0, testCount),
  };
}

export type ClassificationMetrics = {
  truePositive: number;
  falsePositive: number;
  trueNegative: number;
  falseNegative: number;
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
};

export function classificationMetrics(
  labels: number[],
  predictions: number[],
): ClassificationMetrics | null {
  if (labels.length !== predictions.length || labels.length === 0) return null;
  let truePositive = 0;
  let falsePositive = 0;
  let trueNegative = 0;
  let falseNegative = 0;
  for (let index = 0; index < labels.length; index += 1) {
    const actual = labels[index];
    const predicted = predictions[index];
    if ((actual !== 0 && actual !== 1) || (predicted !== 0 && predicted !== 1)) {
      return null;
    }
    if (actual === 1 && predicted === 1) truePositive += 1;
    else if (actual === 1 && predicted === 0) falseNegative += 1;
    else if (actual === 0 && predicted === 1) falsePositive += 1;
    else trueNegative += 1;
  }
  const total = labels.length;
  const accuracy = (truePositive + trueNegative) / total;
  const precision =
    truePositive + falsePositive === 0 ? 0 : truePositive / (truePositive + falsePositive);
  const recall =
    truePositive + falseNegative === 0 ? 0 : truePositive / (truePositive + falseNegative);
  const f1 = precision + recall === 0 ? 0 : (2 * precision * recall) / (precision + recall);
  return {
    truePositive,
    falsePositive,
    trueNegative,
    falseNegative,
    accuracy,
    precision,
    recall,
    f1,
  };
}

/** One gradient-descent update for simple linear regression. */
export function gradientDescentStep(
  points: RegressionPoint[],
  slope: number,
  intercept: number,
  learningRate: number,
): { slope: number; intercept: number; mse: number } | null {
  if (
    points.length === 0 ||
    ![slope, intercept, learningRate].every(Number.isFinite) ||
    learningRate <= 0
  ) {
    return null;
  }
  let slopeGradient = 0;
  let interceptGradient = 0;
  for (const point of points) {
    if (!Number.isFinite(point.x) || !Number.isFinite(point.y)) return null;
    const error = slope * point.x + intercept - point.y;
    slopeGradient += (2 / points.length) * error * point.x;
    interceptGradient += (2 / points.length) * error;
  }
  const nextSlope = slope - learningRate * slopeGradient;
  const nextIntercept = intercept - learningRate * interceptGradient;
  return {
    slope: nextSlope,
    intercept: nextIntercept,
    mse: meanSquaredError(points, nextSlope, nextIntercept),
  };
}
