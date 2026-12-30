import { describe, expect, it } from "vitest";
import {
  analyseSequence,
  circleMetrics,
  coneMetrics,
  cuboidMetrics,
  cylinderMetrics,
  determinant2x2,
  dotProduct2D,
  inverse2x2,
  numericalDerivative,
  solveLinearSystem2x2,
  solveQuadratic,
  sphereMetrics,
  summariseStatistics,
  triangleMetrics,
  vectorMagnitude,
} from "@/lib/math";

describe("equations and linear systems", () => {
  it("solves quadratic equations with real, repeated and complex roots", () => {
    const two = solveQuadratic(1, -5, 6);
    expect(two.kind).toBe("two-real");
    expect(two.roots[0]).toBeCloseTo(2);
    expect(two.roots[1]).toBeCloseTo(3);

    const repeated = solveQuadratic(1, -4, 4);
    expect(repeated.kind).toBe("one-real");
    expect(repeated.roots[0]).toBeCloseTo(2);

    const complex = solveQuadratic(1, 0, 1);
    expect(complex.kind).toBe("complex");
    expect(complex.roots).toEqual([]);
    expect(complex.complexRoots?.[0].imaginary).toBeCloseTo(1);
    expect(complex.complexRoots?.[1].imaginary).toBeCloseTo(-1);
  });

  it("handles linear, degenerate and invalid quadratics", () => {
    const linear = solveQuadratic(0, 2, -6);
    expect(linear.kind).toBe("one-real");
    expect(linear.roots[0]).toBeCloseTo(3);

    expect(solveQuadratic(0, 0, 5).kind).toBe("none");
    expect(solveQuadratic(0, 0, 0).kind).toBe("all-real");
    expect(solveQuadratic(Number.NaN, 1, 2).kind).toBe("invalid");
  });

  it("solves 2x2 linear systems including singular cases", () => {
    const unique = solveLinearSystem2x2(2, 1, 5, 1, -1, 1);
    expect(unique.kind).toBe("unique");
    if (unique.kind === "unique") {
      expect(unique.x).toBeCloseTo(2);
      expect(unique.y).toBeCloseTo(1);
    }

    expect(solveLinearSystem2x2(1, 2, 3, 2, 4, 6).kind).toBe("infinite");
    expect(solveLinearSystem2x2(1, 2, 3, 2, 4, 9).kind).toBe("none");
    expect(solveLinearSystem2x2(1, 2, 3, Number.NaN, 4, 9).kind).toBe("invalid");
  });
});

describe("statistics and sequences", () => {
  it("summarises datasets correctly", () => {
    const summary = summariseStatistics([4, 1, 3, 2, 4]);
    expect(summary).not.toBeNull();
    expect(summary?.count).toBe(5);
    expect(summary?.sum).toBe(14);
    expect(summary?.mean).toBeCloseTo(2.8);
    expect(summary?.median).toBe(3);
    expect(summary?.modes).toEqual([4]);
    expect(summary?.minimum).toBe(1);
    expect(summary?.maximum).toBe(4);
    expect(summary?.range).toBe(3);
    expect(summary?.variance).toBeCloseTo(1.36);
    expect(summary?.standardDeviation).toBeCloseTo(Math.sqrt(1.36));
  });

  it("reports no mode when all values are unique and handles invalid input", () => {
    expect(summariseStatistics([1, 2, 3])?.modes).toEqual([]);
    expect(summariseStatistics([])).toBeNull();
    expect(summariseStatistics([1, Number.NaN])).toBeNull();
  });

  it("analyses arithmetic and convergent geometric sequences", () => {
    const arithmetic = analyseSequence({
      type: "arithmetic",
      firstTerm: 7,
      differenceOrRatio: 4,
      terms: 12,
    });
    expect(arithmetic?.nth).toBe(51);
    expect(arithmetic?.sum).toBe(348);
    expect(arithmetic?.converges).toBe(false);

    const geometric = analyseSequence({
      type: "geometric",
      firstTerm: 18,
      differenceOrRatio: 1 / 3,
      terms: 4,
    });
    expect(geometric?.terms[1]).toBeCloseTo(6);
    expect(geometric?.converges).toBe(true);
    expect(geometric?.infiniteSum).toBeCloseTo(27);

    expect(
      analyseSequence({ type: "geometric", firstTerm: 1, differenceOrRatio: 2, terms: 4 })
        ?.converges
    ).toBe(false);
    expect(
      analyseSequence({ type: "arithmetic", firstTerm: 1, differenceOrRatio: 2, terms: 0 })
    ).toBeNull();
  });
});

describe("vectors, matrices and geometry", () => {
  it("computes vector and matrix quantities", () => {
    expect(vectorMagnitude(3, 4)).toBe(5);
    expect(vectorMagnitude(1, 2, 2)).toBe(3);
    expect(dotProduct2D(2, -1, 3, 6)).toBe(0);
    expect(determinant2x2(2, 1, 1, -1)).toBe(-3);
    expect(inverse2x2(2, 1, 1, -1)).toEqual({
      a: 1 / 3,
      b: 1 / 3,
      c: 1 / 3,
      d: -2 / 3,
    });
    expect(inverse2x2(1, 2, 2, 4)).toBeNull();
    expect(determinant2x2(Number.NaN, 1, 2, 3)).toBeNaN();
  });

  it("computes areas and volumes and rejects invalid dimensions", () => {
    expect(circleMetrics(2)?.area).toBeCloseTo(4 * Math.PI);
    expect(circleMetrics(2)?.perimeter).toBeCloseTo(4 * Math.PI);
    expect(triangleMetrics(3, 4, 5)?.area).toBeCloseTo(6);
    expect(triangleMetrics(1, 2, 5)).toBeNull();
    expect(cuboidMetrics(2, 3, 4)?.volume).toBe(24);
    expect(cylinderMetrics(2, 5)?.volume).toBeCloseTo(20 * Math.PI);
    expect(coneMetrics(3, 4)?.volume).toBeCloseTo(12 * Math.PI);
    expect(sphereMetrics(3)?.volume).toBeCloseTo(36 * Math.PI);
    expect(sphereMetrics(0)).toBeNull();
  });

  it("computes a central-difference derivative", () => {
    expect(numericalDerivative((x) => x * x, 3)).toBeCloseTo(6, 5);
    expect(numericalDerivative((x) => x * x, Number.NaN)).toBeNaN();
  });
});
