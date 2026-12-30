"use client";

import { useMemo, useState } from "react";
import { Calculator, Triangle, TrendingUp, ChartBar } from "lucide-react";
import {
  analyseSequence,
  circleMetrics,
  coneMetrics,
  cuboidMetrics,
  cylinderMetrics,
  solveLinearSystem2x2,
  solveQuadratic,
  sphereMetrics,
  summariseStatistics,
  triangleMetrics,
} from "@/lib/math";
import { Note, SelectControl, SimCard, Stat } from "./SimUI";

const accent = "#7a6a94";

function fmt(value: number, digits = 3) {
  if (!Number.isFinite(value)) return "—";
  return Number(value.toFixed(digits)).toString();
}

/* ------------------------------------------------------------------ */
/* Quadratic and 2x2 linear system solver                              */
/* ------------------------------------------------------------------ */

export function EquationSolverLab() {
  const [mode, setMode] = useState<"quadratic" | "system">("quadratic");
  const [a, setA] = useState(1);
  const [b, setB] = useState(-5);
  const [c, setC] = useState(6);

  const [a1, setA1] = useState(2);
  const [b1, setB1] = useState(1);
  const [c1, setC1] = useState(5);
  const [a2, setA2] = useState(1);
  const [b2, setB2] = useState(-1);
  const [c2, setC2] = useState(1);

  const quadratic = useMemo(() => solveQuadratic(a, b, c), [a, b, c]);
  const system = useMemo(
    () => solveLinearSystem2x2(a1, b1, c1, a2, b2, c2),
    [a1, b1, c1, a2, b2, c2],
  );

  const numberField = (
    label: string,
    value: number,
    setValue: (next: number) => void,
  ) => (
    <label className="block">
      <span className="text-xs font-semibold text-[#5f6059]">{label}</span>
      <input
        type="number"
        step="any"
        value={Number.isFinite(value) ? value : ""}
        onChange={(event) => setValue(event.target.valueAsNumber)}
        aria-label={label}
        className="mt-1 w-full rounded-xl border border-[#e3ded3] bg-white px-3 py-2 text-sm outline-none focus:border-[#a58a55]"
      />
    </label>
  );

  return (
    <SimCard
      title="Equation and linear-system solver"
      subtitle="Solve ax² + bx + c = 0 (including discriminant analysis and complex roots) or a pair of simultaneous equations using Cramer's rule. Invalid inputs are flagged instead of returning misleading numbers."
      accent={accent}
    >
      <div className="mb-5 max-w-md">
        <SelectControl
          label="Problem type"
          value={mode}
          onChange={(value) => setMode(value as "quadratic" | "system")}
          options={[
            { value: "quadratic", label: "Quadratic equation ax² + bx + c = 0" },
            { value: "system", label: "Two simultaneous linear equations" },
          ]}
        />
      </div>

      {mode === "quadratic" ? (
        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              {numberField("a", a, setA)}
              {numberField("b", b, setB)}
              {numberField("c", c, setC)}
            </div>
            <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4 font-mono text-sm text-[#5c4c30]">
              {a}x² {b >= 0 ? "+" : "−"} {Math.abs(b)}x {c >= 0 ? "+" : "−"}{" "}
              {Math.abs(c)} = 0
            </div>
            <Note tone="gold">
              A quadratic with a = 0 is really linear. The solver handles that case explicitly instead of dividing by zero.
            </Note>
          </div>
          <div className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <Stat label="Discriminant Δ" value={fmt(quadratic.discriminant)} accent={accent} />
              <Stat
                label="Nature of roots"
                value={
                  quadratic.kind === "two-real"
                    ? "Two real roots"
                    : quadratic.kind === "one-real"
                      ? "One real root"
                      : quadratic.kind === "complex"
                        ? "Complex conjugates"
                        : quadratic.kind === "all-real"
                          ? "Every real x"
                          : quadratic.kind === "invalid"
                            ? "Invalid input"
                            : "No real solution"
                }
                accent={accent}
              />
            </div>
            <div className="rounded-2xl border border-[#e8e2d7] bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8d8a81]">
                Solution
              </p>
              {quadratic.kind === "two-real" && (
                <p className="mt-2 text-lg font-semibold text-[#2f322c]">
                  x = {fmt(quadratic.roots[0], 4)} or x = {fmt(quadratic.roots[1], 4)}
                </p>
              )}
              {quadratic.kind === "one-real" && (
                <p className="mt-2 text-lg font-semibold text-[#2f322c]">
                  {a === 0 ? "Linear equation: " : "Repeated root: "}x ={" "}
                  {fmt(quadratic.roots[0], 4)}
                </p>
              )}
              {quadratic.kind === "complex" && quadratic.complexRoots && (
                <p className="mt-2 text-lg font-semibold text-[#2f322c]">
                  x = {fmt(quadratic.complexRoots[0].real)} ±{" "}
                  {fmt(Math.abs(quadratic.complexRoots[0].imaginary))}i
                </p>
              )}
              {quadratic.kind === "all-real" && (
                <p className="mt-2 text-sm leading-6 text-[#5f6059]">
                  The equation is 0 = 0, so every real number satisfies it (identity).
                </p>
              )}
              {quadratic.kind === "none" && (
                <p className="mt-2 text-sm leading-6 text-[#5f6059]">
                  {a === 0 && b === 0
                    ? "a = 0 and b = 0 with c ≠ 0 gives a false statement: there is no solution."
                    : "No real value of x satisfies the equation."}
                </p>
              )}
              {quadratic.kind === "invalid" && (
                <p className="mt-2 text-sm leading-6 text-[#8b5a46]">
                  Enter finite numeric coefficients for a, b and c.
                </p>
              )}
              <p className="mt-4 font-mono text-xs leading-6 text-[#6d6d65]">
                x = (−b ± √(b² − 4ac)) ÷ 2a
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
              <p className="mb-3 text-sm font-semibold text-[#41443e]">Equation 1: a₁x + b₁y = c₁</p>
              <div className="grid grid-cols-3 gap-2">
                {numberField("a₁", a1, setA1)}
                {numberField("b₁", b1, setB1)}
                {numberField("c₁", c1, setC1)}
              </div>
            </div>
            <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
              <p className="mb-3 text-sm font-semibold text-[#41443e]">Equation 2: a₂x + b₂y = c₂</p>
              <div className="grid grid-cols-3 gap-2">
                {numberField("a₂", a2, setA2)}
                {numberField("b₂", b2, setB2)}
                {numberField("c₂", c2, setC2)}
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <Stat label="Determinant" value={system.kind === "invalid" ? "—" : fmt(system.determinant)} accent={accent} />
              <Stat
                label="Geometry"
                value={
                  system.kind === "unique"
                    ? "Lines intersect once"
                    : system.kind === "none"
                      ? "Parallel lines"
                      : system.kind === "infinite"
                        ? "Same line (coincident)"
                        : "Invalid input"
                }
                accent={accent}
              />
            </div>
            <div className="rounded-2xl border border-[#e8e2d7] bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8d8a81]">
                Solution
              </p>
              {system.kind === "unique" ? (
                <p className="mt-2 text-lg font-semibold text-[#2f322c]">
                  x = {fmt(system.x, 4)}, y = {fmt(system.y, 4)}
                </p>
              ) : system.kind === "none" ? (
                <p className="mt-2 text-sm leading-6 text-[#5f6059]">
                  The determinant is zero and the equations are inconsistent: the lines are parallel and never meet, so there is no solution.
                </p>
              ) : system.kind === "infinite" ? (
                <p className="mt-2 text-sm leading-6 text-[#5f6059]">
                  The two equations describe the same line. There are infinitely many solutions along that line.
                </p>
              ) : (
                <p className="mt-2 text-sm leading-6 text-[#8b5a46]">
                  Enter finite numeric coefficients for both equations.
                </p>
              )}
              <p className="mt-4 font-mono text-xs leading-6 text-[#6d6d65]">
                x = (c₁b₂ − c₂b₁) ÷ D · y = (a₁c₂ − a₂c₁) ÷ D · D = a₁b₂ − a₂b₁
              </p>
            </div>
          </div>
        </div>
      )}
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* Geometry mensuration bench                                          */
/* ------------------------------------------------------------------ */

type ShapeId = "circle" | "triangle" | "cuboid" | "cylinder" | "cone" | "sphere";

export function GeometryLab() {
  const [shape, setShape] = useState<ShapeId>("circle");
  const [radius, setRadius] = useState(4);
  const [sideA, setSideA] = useState(3);
  const [sideB, setSideB] = useState(4);
  const [sideC, setSideC] = useState(5);
  const [length, setLength] = useState(6);
  const [width, setWidth] = useState(3);
  const [height, setHeight] = useState(4);

  const metrics = useMemo(() => {
    switch (shape) {
      case "circle":
        return circleMetrics(radius);
      case "triangle":
        return triangleMetrics(sideA, sideB, sideC);
      case "cuboid":
        return cuboidMetrics(length, width, height);
      case "cylinder":
        return cylinderMetrics(radius, height);
      case "cone":
        return coneMetrics(radius, height);
      case "sphere":
        return sphereMetrics(radius);
    }
  }, [shape, radius, sideA, sideB, sideC, length, width, height]);

  const field = (label: string, value: number, setValue: (next: number) => void) => (
    <label className="block">
      <span className="text-xs font-semibold text-[#5f6059]">{label}</span>
      <input
        type="number"
        min="0"
        step="any"
        value={Number.isFinite(value) ? value : ""}
        onChange={(event) => setValue(event.target.valueAsNumber)}
        className="mt-1 w-full rounded-xl border border-[#e3ded3] bg-white px-3 py-2 text-sm outline-none focus:border-[#a58a55]"
      />
    </label>
  );

  return (
    <SimCard
      title="Geometry and mensuration bench"
      subtitle="Choose a plane shape or solid, enter its dimensions and inspect perimeter, area, surface area and volume. The triangle check rejects triples that cannot form a triangle."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-3">
          <SelectControl
            label="Shape"
            value={shape}
            onChange={(value) => setShape(value as ShapeId)}
            options={[
              { value: "circle", label: "Circle (radius r)" },
              { value: "triangle", label: "Triangle (sides a, b, c)" },
              { value: "cuboid", label: "Cuboid (l × w × h)" },
              { value: "cylinder", label: "Cylinder (radius r, height h)" },
              { value: "cone", label: "Cone (radius r, height h)" },
              { value: "sphere", label: "Sphere (radius r)" },
            ]}
          />
          {shape === "triangle" ? (
            <div className="grid grid-cols-3 gap-2">
              {field("Side a", sideA, setSideA)}
              {field("Side b", sideB, setSideB)}
              {field("Side c", sideC, setSideC)}
            </div>
          ) : shape === "cuboid" ? (
            <div className="grid grid-cols-3 gap-2">
              {field("Length", length, setLength)}
              {field("Width", width, setWidth)}
              {field("Height", height, setHeight)}
            </div>
          ) : shape === "cylinder" || shape === "cone" ? (
            <div className="grid grid-cols-2 gap-2">
              {field("Radius", radius, setRadius)}
              {field("Height", height, setHeight)}
            </div>
          ) : (
            field("Radius", radius, setRadius)
          )}
          <Note tone="gold">
            Results use π to full calculator precision and are displayed rounded. In an exam, use the value of π specified in the question (often 3.14 or 22/7).
          </Note>
        </div>

        <div className="space-y-3">
          {metrics ? (
            <>
              <div className="grid gap-3 sm:grid-cols-2">
                {metrics.perimeter !== undefined && (
                  <Stat label={shape === "circle" ? "Circumference" : "Perimeter"} value={fmt(metrics.perimeter)} accent={accent} />
                )}
                {metrics.area !== undefined && (
                  <Stat label="Area" value={fmt(metrics.area)} accent={accent} />
                )}
                {metrics.surfaceArea !== undefined && (
                  <Stat label="Surface area" value={fmt(metrics.surfaceArea)} accent={accent} />
                )}
                {metrics.volume !== undefined && (
                  <Stat label="Volume" value={fmt(metrics.volume)} accent={accent} />
                )}
              </div>
              <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4 text-xs leading-6 text-[#5f6059]">
                {shape === "circle" && "A = πr² and C = 2πr. Doubling the radius multiplies area by 4 and circumference by 2."}
                {shape === "triangle" && "Heron's formula: A = √(s(s − a)(s − b)(s − c)), where s = (a + b + c) ÷ 2. Valid triangles satisfy the triangle inequality."}
                {shape === "cuboid" && "SA = 2(lw + lh + wh) and V = lwh. Surface area is measured in square units and volume in cubic units."}
                {shape === "cylinder" && "SA = 2πr(r + h) and V = πr²h. The curved surface area is 2πrh."}
                {shape === "cone" && "SA = πr(r + ℓ) and V = ⅓πr²h, where slant height ℓ = √(r² + h²)."}
                {shape === "sphere" && "SA = 4πr² and V = ⁴⁄₃πr³. The ratio of surface area to volume falls as a sphere grows."}
              </div>
            </>
          ) : (
            <Note tone="rose">
              These dimensions cannot form a valid shape. All lengths must be positive, and for a triangle any two sides must add to more than the third side.
            </Note>
          )}
          <div className="flex items-center gap-2 text-xs text-[#8d8a81]">
            <Triangle size={15} /> Plane figures give perimeter and area; solids give surface area and volume.
          </div>
        </div>
      </div>
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* Descriptive statistics                                              */
/* ------------------------------------------------------------------ */

function parseDataset(raw: string): { error: string } | { values: number[] } {
  const tokens = raw
    .split(/[\s,;]+/)
    .map((token) => token.trim())
    .filter(Boolean);
  if (tokens.length === 0) {
    return { error: "Enter at least one number, separated by commas." };
  }
  const values: number[] = [];
  for (const token of tokens) {
    const value = Number(token);
    if (!Number.isFinite(value)) {
      return { error: `“${token}” is not a valid finite number.` };
    }
    values.push(value);
  }
  return { values };
}

export function StatisticsLab() {
  const [raw, setRaw] = useState("4, 1, 3, 2, 4, 6, 5, 4");
  const parseResult = parseDataset(raw);
  const parsedValues = "values" in parseResult ? parseResult.values : null;
  const stats = parsedValues ? summariseStatistics(parsedValues) : null;
  const values = parsedValues ?? [];

  const frequencyMap = new Map<number, number>();
  for (const value of values) {
    frequencyMap.set(value, (frequencyMap.get(value) ?? 0) + 1);
  }
  const frequencies = [...frequencyMap.entries()].sort((a, b) => a[0] - b[0]);
  const maxFrequency = Math.max(...frequencies.map(([, count]) => count), 1);

  return (
    <SimCard
      title="Descriptive statistics explorer"
      subtitle="Paste a dataset to inspect mean, median, mode, range, quartiles and population standard deviation. A frequency chart updates as you edit the values."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <label className="block">
            <span className="text-sm font-semibold text-[#41443e]">Dataset (comma or space separated)</span>
            <textarea
              value={raw}
              onChange={(event) => setRaw(event.target.value)}
              rows={5}
              aria-label="Dataset values"
              className="mt-2 w-full rounded-xl border border-[#e3ded3] bg-white px-4 py-3 font-mono text-sm text-[#33352f] outline-none focus:border-[#a58a55]"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setRaw("4, 1, 3, 2, 4, 6, 5, 4")}
              className="rounded-full border border-[#e3ded3] bg-[#fbfaf7] px-3 py-1.5 text-xs font-medium text-[#5f6059]"
            >
              Small dataset
            </button>
            <button
              type="button"
              onClick={() => setRaw("2, 4, 4, 4, 5, 5, 7, 9")}
              className="rounded-full border border-[#e3ded3] bg-[#fbfaf7] px-3 py-1.5 text-xs font-medium text-[#5f6059]"
            >
              Repeated values
            </button>
            <button
              type="button"
              onClick={() => setRaw("10, 12, 14, 16, 120")}
              className="rounded-full border border-[#e3ded3] bg-[#fbfaf7] px-3 py-1.5 text-xs font-medium text-[#5f6059]"
            >
              Outlier example
            </button>
          </div>
          <Note tone="gold">
            The standard deviation shown is the population standard deviation (dividing by n). For a sample drawn from a larger population, use n − 1 in the denominator.
          </Note>
        </div>

        <div className="space-y-4">
          {"error" in parseResult ? (
            <Note tone="rose">{parseResult.error}</Note>
          ) : stats ? (
            <>
              <div className="grid gap-3 sm:grid-cols-3">
                <Stat label="Count n" value={`${stats.count}`} accent={accent} />
                <Stat label="Mean" value={fmt(stats.mean)} accent={accent} />
                <Stat label="Median" value={fmt(stats.median)} accent={accent} />
                <Stat label="Mode" value={stats.modes.length ? stats.modes.map((mode) => fmt(mode)).join(", ") : "No mode"} accent={accent} />
                <Stat label="Range" value={fmt(stats.range)} accent={accent} />
                <Stat label="Std. deviation σ" value={fmt(stats.standardDeviation)} accent={accent} />
                <Stat label="Lower quartile Q1" value={fmt(stats.quartile1)} accent={accent} />
                <Stat label="Upper quartile Q3" value={fmt(stats.quartile3)} accent={accent} />
                <Stat label="Variance σ²" value={fmt(stats.variance)} accent={accent} />
              </div>
              <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8d8a81]">
                  Frequency chart
                </p>
                <div className="mt-3 space-y-2">
                  {frequencies.map(([value, count]) => (
                    <div key={value} className="flex items-center gap-3 text-xs">
                      <span className="w-12 shrink-0 text-right font-mono text-[#5f6059]">{fmt(value)}</span>
                      <div className="h-4 flex-1 overflow-hidden rounded-full bg-[#ece7dc]">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${(count / maxFrequency) * 100}%`,
                            backgroundColor: accent,
                          }}
                        />
                      </div>
                      <span className="w-6 shrink-0 font-mono text-[#5f6059]">{count}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-[#8d8a81]">
                  Sorted data: {[...values].sort((a, b) => a - b).map((value) => fmt(value)).join(", ")}
                </p>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* Sequences and series                                                */
/* ------------------------------------------------------------------ */

export function SequencesLab() {
  const [type, setType] = useState<"arithmetic" | "geometric">("arithmetic");
  const [firstTerm, setFirstTerm] = useState(7);
  const [differenceOrRatio, setDifferenceOrRatio] = useState(4);
  const [terms, setTerms] = useState(12);

  const analysis = analyseSequence({
    type,
    firstTerm,
    differenceOrRatio,
    terms,
  });

  return (
    <SimCard
      title="Sequences and series explorer"
      subtitle="Explore arithmetic progressions (constant difference) and geometric progressions (constant ratio). See the nth term, partial sum and, for convergent geometric series, the sum to infinity."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <SelectControl
            label="Sequence type"
            value={type}
            onChange={(value) => setType(value as "arithmetic" | "geometric")}
            options={[
              { value: "arithmetic", label: "Arithmetic · add a constant difference d" },
              { value: "geometric", label: "Geometric · multiply by a constant ratio r" },
            ]}
          />
          <label className="block">
            <span className="text-xs font-semibold text-[#5f6059]">First term a</span>
            <input
              type="number"
              step="any"
              value={firstTerm}
              onChange={(event) => setFirstTerm(event.target.valueAsNumber)}
              className="mt-1 w-full rounded-xl border border-[#e3ded3] bg-white px-3 py-2 text-sm outline-none focus:border-[#a58a55]"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-[#5f6059]">
              {type === "arithmetic" ? "Common difference d" : "Common ratio r"}
            </span>
            <input
              type="number"
              step="any"
              value={differenceOrRatio}
              onChange={(event) => setDifferenceOrRatio(event.target.valueAsNumber)}
              className="mt-1 w-full rounded-xl border border-[#e3ded3] bg-white px-3 py-2 text-sm outline-none focus:border-[#a58a55]"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-[#5f6059]">Number of terms (1–200)</span>
            <input
              type="number"
              min="1"
              max="200"
              step="1"
              value={terms}
              onChange={(event) => setTerms(Math.round(event.target.valueAsNumber))}
              className="mt-1 w-full rounded-xl border border-[#e3ded3] bg-white px-3 py-2 text-sm outline-none focus:border-[#a58a55]"
            />
          </label>
          <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4 font-mono text-xs leading-6 text-[#5c4c30]">
            {type === "arithmetic" ? (
              <>
                Tₙ = a + (n − 1)d
                <br />
                Sₙ = n/2 × [2a + (n − 1)d]
              </>
            ) : (
              <>
                Tₙ = arⁿ⁻¹
                <br />
                Sₙ = a(1 − rⁿ)/(1 − r), r ≠ 1 · S∞ = a/(1 − r) when |r| &lt; 1
              </>
            )}
          </div>
        </div>

        <div className="space-y-4">
          {analysis ? (
            <>
              <div className="grid gap-3 sm:grid-cols-3">
                <Stat label={`${terms}th term`} value={analysis.nth === null ? "—" : fmt(analysis.nth)} accent={accent} />
                <Stat label="Sum of terms" value={fmt(analysis.sum)} accent={accent} />
                <Stat
                  label="Converges?"
                  value={
                    type === "arithmetic"
                      ? "Only if d = 0"
                      : analysis.converges
                        ? "Yes"
                        : "No"
                  }
                  sub={
                    analysis.infiniteSum !== null
                      ? `S∞ = ${fmt(analysis.infiniteSum)}`
                      : undefined
                  }
                  accent={accent}
                />
              </div>
              <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8d8a81]">
                  First {Math.min(terms, 14)} terms
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {analysis.terms.slice(0, 14).map((value, index) => (
                    <span
                      key={index}
                      className="rounded-lg border border-[#e6e0d3] bg-white px-2.5 py-1 font-mono text-xs text-[#4d4b68]"
                    >
                      {fmt(value)}
                    </span>
                  ))}
                  {terms > 14 && (
                    <span className="px-2 py-1 text-xs text-[#8d8a81]">…</span>
                  )}
                </div>
              </div>
              <Note tone="sage">
                {type === "arithmetic"
                  ? "An arithmetic sequence adds the same difference each step, so consecutive terms differ by d and the nth term grows linearly with n."
                  : Math.abs(differenceOrRatio) < 1
                    ? "Because |r| < 1, each term is smaller in magnitude than the last and the infinite geometric series has a finite sum a/(1 − r)."
                    : "Because |r| ≥ 1, the terms do not tend to zero, so the infinite geometric series does not converge (unless a = 0)."}
              </Note>
            </>
          ) : (
            <Note tone="rose">
              Enter a finite first term and difference/ratio, and choose an integer number of terms from 1 to 200.
            </Note>
          )}
          <div className="flex flex-wrap gap-4 text-[#8d8a81]">
            <Calculator size={16} />
            <TrendingUp size={16} />
            <ChartBar size={16} />
            <Triangle size={16} />
          </div>
        </div>
      </div>
    </SimCard>
  );
}
