import { describe, expect, it } from "vitest";
import {
  classificationMetrics,
  gradientDescentStep,
  linearRegression,
  meanSquaredError,
  shuffleDeterministic,
  splitDataset,
} from "@/lib/ai";

describe("linear regression and gradient descent", () => {
  it("fits an exact linear dataset", () => {
    const fit = linearRegression([
      { x: 1, y: 3 },
      { x: 2, y: 5 },
      { x: 3, y: 7 },
    ]);
    expect(fit).not.toBeNull();
    expect(fit?.slope).toBeCloseTo(2);
    expect(fit?.intercept).toBeCloseTo(1);
    expect(fit?.mse).toBeCloseTo(0);
    expect(fit?.rSquared).toBeCloseTo(1);
  });

  it("reduces MSE after a small gradient descent step", () => {
    const data = [
      { x: 1, y: 2 },
      { x: 2, y: 4 },
      { x: 3, y: 6 },
    ];
    const before = meanSquaredError(data, 0, 0);
    const step = gradientDescentStep(data, 0, 0, 0.01);
    expect(step).not.toBeNull();
    expect(step?.mse).toBeLessThan(before);
  });

  it("handles edge and invalid regression inputs", () => {
    expect(linearRegression([{ x: 1, y: 2 }])).toBeNull();
    expect(linearRegression([{ x: 1, y: Number.NaN }])).toBeNull();
    expect(linearRegression([{ x: 1, y: 2 }, { x: 1, y: 4 }])?.slope).toBe(0);
    expect(meanSquaredError([], 1, 0)).toBeNaN();
    expect(gradientDescentStep([], 0, 0, 0.1)).toBeNull();
    expect(gradientDescentStep([{ x: 1, y: 2 }], 0, 0, 0)).toBeNull();
  });
});

describe("datasets and classification metrics", () => {
  it("splits datasets deterministically and validates fractions", () => {
    const rows = Array.from({ length: 10 }, (_, index) => index);
    const first = splitDataset(rows, 0.2, 7);
    const second = splitDataset(rows, 0.2, 7);
    expect(first).toEqual(second);
    expect(first.train).toHaveLength(8);
    expect(first.test).toHaveLength(2);
    expect(shuffleDeterministic(rows, 7)).toEqual(shuffleDeterministic(rows, 7));
    expect(splitDataset(rows, 2).test).toEqual([]);
    expect(splitDataset(rows, 0.2).train.length + splitDataset(rows, 0.2).test.length).toBe(10);
  });

  it("computes confusion-matrix metrics and edge cases", () => {
    const metrics = classificationMetrics([1, 1, 0, 0, 1], [1, 0, 0, 1, 1]);
    expect(metrics).toEqual({
      truePositive: 2,
      falsePositive: 1,
      trueNegative: 1,
      falseNegative: 1,
      accuracy: 0.6,
      precision: 2 / 3,
      recall: 2 / 3,
      f1: 2 / 3,
    });
  });

  it("returns zero precision/recall safely and rejects malformed data", () => {
    const allNegative = classificationMetrics([0, 0], [0, 0]);
    expect(allNegative?.precision).toBe(0);
    expect(allNegative?.recall).toBe(0);
    expect(allNegative?.f1).toBe(0);
    expect(classificationMetrics([1, 0], [1])).toBeNull();
    expect(classificationMetrics([2], [1])).toBeNull();
    expect(classificationMetrics([], [])).toBeNull();
  });
});
