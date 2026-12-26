"use client";

import { useMemo, useState } from "react";
import {
  LineChart,
  Triangle,
  Dices,
  TrendingUp,
  Search,
} from "lucide-react";
import SimulationWorkbench, { type SimulationItem } from "../SimulationWorkbench";
import { Control, FormulaBox, Note, SelectControl, SimCard, Stat } from "./SimUI";

const accent = "#7a6a94";

function round(value: number, digits = 2) {
  return Number.isFinite(value) ? value.toFixed(digits) : "—";
}

function signed(value: number, digits = 2) {
  if (!Number.isFinite(value)) return "—";
  const text = value.toFixed(digits);
  return value >= 0 ? `+ ${text}` : `− ${Math.abs(value).toFixed(digits)}`;
}

/* ------------------------------------------------------------------ */
/* 1. Function graph explorer                                          */
/* ------------------------------------------------------------------ */

type FunctionMode = "quadratic" | "linear" | "sine";

function FunctionGraphLab() {
  const [mode, setMode] = useState<FunctionMode>("quadratic");
  const [a, setA] = useState(1);
  const [b, setB] = useState(-2);
  const [c, setC] = useState(-3);

  function changeMode(next: FunctionMode) {
    setMode(next);
    if (next === "quadratic") {
      setA(1);
      setB(-2);
      setC(-3);
    } else if (next === "linear") {
      setA(2);
      setB(-1);
      setC(0);
    } else {
      setA(2);
      setB(1);
      setC(0);
    }
  }

  const evaluate = (x: number) => {
    if (mode === "quadratic") return a * x * x + b * x + c;
    if (mode === "linear") return a * x + b;
    return a * Math.sin(b * x) + c;
  };

  const px = (x: number) => 34 + ((x + 10) / 20) * 300;
  const py = (y: number) => 188 - ((y + 10) / 20) * 170;

  const path = useMemo(() => {
    const parts: string[] = [];
    for (let i = 0; i <= 240; i += 1) {
      const x = -10 + (i / 240) * 20;
      let y: number;
      if (mode === "quadratic") y = a * x * x + b * x + c;
      else if (mode === "linear") y = a * x + b;
      else y = a * Math.sin(b * x) + c;
      parts.push(`${i === 0 ? "M" : "L"}${px(x).toFixed(1)},${py(y).toFixed(1)}`);
    }
    return parts.join(" ");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, a, b, c]);

  const expression =
    mode === "quadratic"
      ? `y = ${a}x² ${signed(b)}x ${signed(c)}`
      : mode === "linear"
        ? `y = ${a}x ${signed(b)}`
        : `y = ${a} sin(${b}x) ${signed(c)}`;

  const discriminant = b * b - 4 * a * c;
  let summary = "";
  if (mode === "quadratic") {
    if (Math.abs(a) < 1e-9) {
      summary = "With a = 0 this is actually a straight line, not a quadratic.";
    } else {
      const vertexX = -b / (2 * a);
      const vertexY = a * vertexX * vertexX + b * vertexX + c;
      if (discriminant > 0) {
        const r1 = (-b - Math.sqrt(discriminant)) / (2 * a);
        const r2 = (-b + Math.sqrt(discriminant)) / (2 * a);
        summary = `Δ = b² − 4ac = ${round(discriminant)} > 0, so there are two distinct real roots at x = ${round(r1)} and x = ${round(r2)}. Vertex: (${round(vertexX)}, ${round(vertexY)}).`;
      } else if (Math.abs(discriminant) < 1e-9) {
        summary = `Δ = 0, so the curve touches the x-axis once at x = ${round(-b / (2 * a))}. Vertex: (${round(vertexX)}, ${round(vertexY)}).`;
      } else {
        summary = `Δ = ${round(discriminant)} < 0, so the graph never crosses the x-axis. Vertex: (${round(vertexX)}, ${round(vertexY)}), opening ${a > 0 ? "upwards" : "downwards"}.`;
      }
    }
  } else if (mode === "linear") {
    summary =
      Math.abs(a) < 1e-9
        ? `The gradient is 0, so this is the horizontal line y = ${b}.`
        : `Gradient = ${round(a)} and y-intercept = ${round(b)}. The x-intercept is x = ${round(-b / a)}.`;
  } else {
    const amplitude = Math.abs(a);
    const period = Math.abs(b) < 1e-9 ? null : (2 * Math.PI) / Math.abs(b);
    summary = period
      ? `Amplitude = ${round(amplitude)}, period = 2π ÷ |b| ≈ ${round(period)}, vertical shift = ${round(c)}.`
      : "When b = 0 the sine term is constant, so the graph is a horizontal line.";
  }

  return (
    <SimCard
      title="Function graph explorer"
      subtitle="Choose a family of functions and vary its parameters. Watch how the graph, roots, vertex, gradient or wave properties change together."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <SelectControl
            label="Function family"
            value={mode}
            onChange={(value) => changeMode(value as FunctionMode)}
            options={[
              { value: "quadratic", label: "Quadratic · y = ax² + bx + c" },
              { value: "linear", label: "Linear · y = ax + b" },
              { value: "sine", label: "Trigonometric · y = a sin(bx) + c" },
            ]}
          />
          <Control label="Parameter a" value={a} display={`${a}`} min={-5} max={5} step={0.5} onChange={setA} accent={accent} />
          {mode !== "sine" && (
            <Control label="Parameter b" value={b} display={`${b}`} min={-5} max={5} step={0.5} onChange={setB} accent={accent} />
          )}
          {mode === "sine" && (
            <Control label="Parameter b (frequency factor)" value={b} display={`${b}`} min={-3} max={3} step={0.5} onChange={setB} accent={accent} />
          )}
          {mode !== "linear" && (
            <Control label="Parameter c" value={c} display={`${c}`} min={-5} max={5} step={0.5} onChange={setC} accent={accent} />
          )}
          <FormulaBox>{expression}</FormulaBox>
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          <svg viewBox="0 0 368 208" className="h-auto w-full" role="img" aria-label="Function graph">
            <defs>
              <clipPath id="functionPlotClip">
                <rect x="34" y="18" width="300" height="170" />
              </clipPath>
            </defs>
            <rect x="8" y="8" width="352" height="192" rx="16" fill="#ffffff" stroke="#ebe5da" />
            {[-10, -5, 0, 5, 10].map((tick) => (
              <g key={`x-${tick}`}>
                <line x1={px(tick)} x2={px(tick)} y1="18" y2="188" stroke={tick === 0 ? "#bdb5a8" : "#efebe3"} strokeWidth={tick === 0 ? 1.4 : 1} />
              </g>
            ))}
            {[-10, -5, 0, 5, 10].map((tick) => (
              <g key={`y-${tick}`}>
                <line x1="34" x2="334" y1={py(tick)} y2={py(tick)} stroke={tick === 0 ? "#bdb5a8" : "#efebe3"} strokeWidth={tick === 0 ? 1.4 : 1} />
              </g>
            ))}
            <g clipPath="url(#functionPlotClip)">
              <path d={path} fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
            </g>
            <text x="334" y="202" textAnchor="end" fontSize="8" fill="#8a887f">x</text>
            <text x="42" y="26" fontSize="8" fill="#8a887f">y</text>
            <text x={px(-10)} y="201" textAnchor="middle" fontSize="8" fill="#a09d93">−10</text>
            <text x={px(0)} y="201" textAnchor="middle" fontSize="8" fill="#a09d93">0</text>
            <text x={px(10)} y="201" textAnchor="middle" fontSize="8" fill="#a09d93">10</text>
            <text x="28" y={py(10) + 3} textAnchor="end" fontSize="8" fill="#a09d93">10</text>
            <text x="28" y={py(-10) + 3} textAnchor="end" fontSize="8" fill="#a09d93">−10</text>
          </svg>
          <div className="mt-3">
            <Note tone="slate">{summary}</Note>
          </div>
          <p className="mt-3 text-xs leading-6 text-[#6d6d65]">
            The viewing window shows x from −10 to 10 and y from −10 to 10. Parts of a steep graph outside the window are clipped, so always check the formula as well as the picture.
          </p>
        </div>
      </div>
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Right-triangle trigonometry lab                                  */
/* ------------------------------------------------------------------ */

function TriangleLab() {
  const [angle, setAngle] = useState(35);
  const [hypotenuse, setHypotenuse] = useState(10);

  const theta = (angle * Math.PI) / 180;
  const opposite = hypotenuse * Math.sin(theta);
  const adjacent = hypotenuse * Math.cos(theta);
  const scale = 220;

  const originX = 62;
  const originY = 182;
  const cornerX = originX + Math.cos(theta) * scale;
  const topY = originY - Math.sin(theta) * scale;

  return (
    <SimCard
      title="Right-triangle trigonometry lab"
      subtitle="Change the angle and hypotenuse of a right-angled triangle to see how sine, cosine and tangent connect side lengths. This is the basis of resolving vectors and solving triangles."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <Control label="Angle θ at A" value={angle} display={`${angle}°`} min={5} max={85} onChange={setAngle} accent={accent} />
          <Control label="Hypotenuse c" value={hypotenuse} display={`${hypotenuse.toFixed(1)} cm`} min={3} max={20} step={0.5} onChange={setHypotenuse} accent={accent} />
          <FormulaBox>
            sin θ = opp ÷ hyp · cos θ = adj ÷ hyp · tan θ = opp ÷ adj
          </FormulaBox>
          <div className="grid grid-cols-3 gap-2">
            <Stat label="sin θ" value={round(Math.sin(theta), 3)} accent={accent} />
            <Stat label="cos θ" value={round(Math.cos(theta), 3)} accent={accent} />
            <Stat label="tan θ" value={round(Math.tan(theta), 3)} accent={accent} />
          </div>
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          <svg viewBox="0 0 360 240" className="h-auto w-full" role="img" aria-label="Right-angled triangle diagram">
            <rect x="8" y="8" width="344" height="224" rx="16" fill="#ffffff" stroke="#ebe5da" />
            <polygon
              points={`${originX},${originY} ${cornerX},${originY} ${cornerX},${topY}`}
              fill="#f2eff7"
              stroke={accent}
              strokeWidth="2.5"
            />
            <path
              d={`M ${cornerX - 16} ${originY} L ${cornerX - 16} ${originY - 16} L ${cornerX} ${originY - 16}`}
              fill="none"
              stroke="#8a7ba3"
              strokeWidth="1.8"
            />
            <path
              d={`M ${originX + 34} ${originY} A 34 34 0 0 0 ${originX + Math.cos(theta) * 34} ${originY - Math.sin(theta) * 34}`}
              fill="none"
              stroke="#b9755f"
              strokeWidth="2"
            />
            <text x={originX + 42} y={originY - 8} fontSize="10" fill="#8a5a48" fontWeight="700">{angle}°</text>
            <text x={originX - 2} y={originY + 14} fontSize="10" fill="#6d6b62" fontWeight="700">A</text>
            <text x={cornerX + 5} y={originY + 14} fontSize="10" fill="#6d6b62" fontWeight="700">C</text>
            <text x={cornerX + 5} y={Math.max(18, topY - 4)} fontSize="10" fill="#6d6b62" fontWeight="700">B</text>

            <text
              x={(originX + cornerX) / 2}
              y={originY + 24}
              textAnchor="middle"
              fontSize="10"
              fill={accent}
              fontWeight="700"
            >
              adjacent = {opposite >= 0 ? adjacent.toFixed(2) : "—"} cm
            </text>
            <text
              x={cornerX + 10}
              y={(originY + topY) / 2}
              fontSize="10"
              fill="#8a5a48"
              fontWeight="700"
            >
              opp = {opposite.toFixed(2)} cm
            </text>
            <text
              x={(originX + cornerX) / 2 - 22}
              y={(originY + topY) / 2 - 10}
              fontSize="10"
              fill="#5f566f"
              fontWeight="700"
              transform={`rotate(${-angle} ${(originX + cornerX) / 2 - 22} ${(originY + topY) / 2 - 10})`}
            >
              hyp = {hypotenuse.toFixed(1)} cm
            </text>
            <text x="24" y="30" fontSize="10" fill="#8a7ba3" fontWeight="700">Right angle at C</text>
          </svg>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Stat label="Opposite side" value={`${opposite.toFixed(2)} cm`} sub="hyp × sin θ" accent={accent} />
            <Stat label="Adjacent side" value={`${adjacent.toFixed(2)} cm`} sub="hyp × cos θ" accent={accent} />
            <Stat label="Hypotenuse" value={`${hypotenuse.toFixed(1)} cm`} sub="longest side" accent={accent} />
          </div>
          <div className="mt-3">
            <Note tone="slate">
              Check Pythagoras: {round(adjacent)}² + {round(opposite)}² = {round(adjacent ** 2 + opposite ** 2, 1)} ≈ {round(hypotenuse ** 2, 1)} = hyp². As θ increases, the opposite side grows and the adjacent side shrinks.
            </Note>
          </div>
        </div>
      </div>
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Probability dice lab                                             */
/* ------------------------------------------------------------------ */

function diceDistribution(dice: number) {
  let distribution = [1];
  for (let die = 0; die < dice; die += 1) {
    const next = new Array<number>(distribution.length + 6).fill(0);
    for (let sum = 0; sum < distribution.length; sum += 1) {
      if (!distribution[sum]) continue;
      for (let face = 1; face <= 6; face += 1) {
        next[sum + face] += distribution[sum];
      }
    }
    distribution = next;
  }
  return distribution;
}

function ProbabilityLab() {
  const [dice, setDice] = useState(2);
  const [target, setTarget] = useState(7);
  const [sampleCounts, setSampleCounts] = useState<number[] | null>(null);
  const [trials, setTrials] = useState(0);

  const distribution = useMemo(() => diceDistribution(dice), [dice]);
  const totalOutcomes = 6 ** dice;
  const minSum = dice;
  const maxSum = 6 * dice;
  const safeTarget = Math.max(minSum, Math.min(maxSum, target));

  const targetWays = distribution[safeTarget] ?? 0;
  const targetProbability = targetWays / totalOutcomes;
  const atLeastTarget = Array.from({ length: maxSum - safeTarget + 1 }, (_, index) => distribution[safeTarget + index] ?? 0).reduce((sum, value) => sum + value, 0) / totalOutcomes;
  const expected = dice * 3.5;

  const barLeft = 34;
  const barRight = 334;
  const barTop = 24;
  const barBottom = 166;
  const barSpace = (barRight - barLeft) / (maxSum - minSum + 1);

  function changeDice(next: number) {
    setDice(next);
    setTarget(Math.min(6 * next, Math.max(next, 7)));
    setSampleCounts(null);
    setTrials(0);
  }

  function changeTarget(next: number) {
    setTarget(next);
    setSampleCounts(null);
    setTrials(0);
  }

  function rollSample() {
    const rolls = 600;
    const counts = sampleCounts ? [...sampleCounts] : new Array(distribution.length).fill(0);
    for (let i = 0; i < rolls; i += 1) {
      let sum = 0;
      for (let die = 0; die < dice; die += 1) sum += 1 + Math.floor(Math.random() * 6);
      counts[sum] += 1;
    }
    setSampleCounts(counts);
    setTrials((value) => value + rolls);
  }

  const empirical = trials > 0 && sampleCounts ? (sampleCounts[safeTarget] ?? 0) / trials : null;
  const sampleTotal = sampleCounts ? sampleCounts.reduce((sum, value) => sum + value, 0) : 0;

  return (
    <SimCard
      title="Probability with dice"
      subtitle="Explore theoretical probability from a sample space, then compare it with experimental relative frequency. Change the number of dice and the target sum."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <div className="rounded-2xl border border-[#eee9df] bg-[#fbfaf7] p-4">
            <span className="block text-sm font-medium text-[#41443e]">Number of fair 6-sided dice</span>
            <div className="mt-2 flex gap-2">
              {[1, 2, 3].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => changeDice(value)}
                  className={`flex-1 rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                    dice === value
                      ? "border-transparent bg-[#242722] text-white"
                      : "border-[#e3ded3] bg-white text-[#55564f] hover:border-[#cbbd9f]"
                  }`}
                >
                  {value} {value === 1 ? "die" : "dice"}
                </button>
              ))}
            </div>
          </div>
          <Control
            label="Target sum"
            value={safeTarget}
            display={`sum = ${safeTarget}`}
            min={minSum}
            max={maxSum}
            step={1}
            onChange={changeTarget}
            accent={accent}
          />
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Theoretical P(sum)" value={`${(targetProbability * 100).toFixed(1)}%`} sub={`${targetWays} of ${totalOutcomes} outcomes`} accent={accent} />
            <Stat label="Expected sum" value={round(expected, 2)} sub={`${dice} × 3.5`} accent={accent} />
          </div>
          <FormulaBox>
            P(sum = {safeTarget}) = favourable outcomes ÷ total outcomes = {targetWays}/{totalOutcomes}
          </FormulaBox>
          <button
            type="button"
            onClick={rollSample}
            className="w-full rounded-xl px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: accent }}
          >
            Roll dice 600 times
          </button>
          {(sampleCounts || trials > 0) && (
            <button
              type="button"
              onClick={() => {
                setSampleCounts(null);
                setTrials(0);
              }}
              className="w-full rounded-xl border border-[#e3ded3] bg-white px-4 py-2.5 text-xs font-semibold text-[#55564f]"
            >
              Clear experimental results
            </button>
          )}
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          <svg viewBox="0 0 368 220" className="h-auto w-full" role="img" aria-label="Probability distribution of dice sums">
            <rect x="8" y="8" width="352" height="204" rx="16" fill="#ffffff" stroke="#ebe5da" />
            {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
              const y = barBottom - tick * (barBottom - barTop);
              return (
                <g key={tick}>
                  <line x1={barLeft} x2={barRight} y1={y} y2={y} stroke="#efebe3" strokeDasharray="3 4" />
                  <text x="30" y={y + 3} textAnchor="end" fontSize="8" fill="#9a978e">{Math.round(tick * 100)}%</text>
                </g>
              );
            })}
            {distribution.map((ways, sum) => {
              if (sum < minSum) return null;
              const probability = ways / totalOutcomes;
              const height = probability * (barBottom - barTop);
              const x = barLeft + (sum - minSum) * barSpace;
              const width = Math.max(4, barSpace - 4);
              const isTarget = sum === safeTarget;
              return (
                <g key={sum}>
                  <rect
                    x={x + 2}
                    y={barBottom - height}
                    width={width}
                    height={height}
                    rx="3"
                    fill={isTarget ? "#5c4d75" : "#b9add0"}
                  />
                  {sampleCounts && sampleTotal > 0 && (
                    <line
                      x1={x + 2 + width / 2}
                      x2={x + 2 + width / 2}
                      y1={barBottom}
                      y2={barBottom - ((sampleCounts[sum] ?? 0) / sampleTotal) * (barBottom - barTop)}
                      stroke="#b9755f"
                      strokeWidth="2"
                      strokeDasharray="2 2"
                    />
                  )}
                  <text
                    x={x + 2 + width / 2}
                    y={barBottom + 13}
                    textAnchor="middle"
                    fontSize={maxSum - minSum > 10 ? 7 : 9}
                    fontWeight={isTarget ? 700 : 400}
                    fill={isTarget ? "#5c4d75" : "#8a887f"}
                  >
                    {sum}
                  </text>
                </g>
              );
            })}
            <line x1={barLeft} x2={barRight} y1={barBottom} y2={barBottom} stroke="#c9c3b7" />
            <text x="184" y="202" textAnchor="middle" fontSize="9" fill="#8a887f">Possible sum (bars = theoretical probability; dashed red lines = experimental relative frequency)</text>
          </svg>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Stat label="Target sum" value={`${safeTarget}`} accent={accent} />
            <Stat label="P(sum ≥ target)" value={`${(atLeastTarget * 100).toFixed(1)}%`} accent={accent} />
            <Stat
              label="Experimental P(target)"
              value={empirical === null ? "—" : `${(empirical * 100).toFixed(1)}%`}
              sub={trials > 0 ? `${trials} simulated rolls` : "Roll the dice to compare"}
              accent="#b9755f"
            />
          </div>
          <div className="mt-3">
            <Note tone="slate">
              Theoretical probability comes from counting equally likely outcomes. Experimental relative frequency approaches the theoretical value as the number of trials grows, but small samples can differ noticeably by chance.
              {empirical !== null && ` In this run, the difference is ${(Math.abs(empirical - targetProbability) * 100).toFixed(1)} percentage points.`}
            </Note>
          </div>
        </div>
      </div>
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Calculus: tangent and derivative explorer                        */
/* ------------------------------------------------------------------ */

function CalculusLab() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-2);
  const [c, setC] = useState(0);
  const [x0, setX0] = useState(2);

  const f = (x: number) => a * x * x + b * x + c;
  const df = (x: number) => 2 * a * x + b;

  const px = (x: number) => 34 + ((x + 6) / 12) * 300;
  const py = (y: number) => 188 - ((y + 12) / 24) * 170;

  const fx0 = f(x0);
  const slope = df(x0);
  const second = 2 * a;
  const tangentAt = (x: number) => fx0 + slope * (x - x0);

  const curvePath = useMemo(() => {
    const parts: string[] = [];
    for (let i = 0; i <= 200; i += 1) {
      const x = -6 + (i / 200) * 12;
      parts.push(`${i === 0 ? "M" : "L"}${px(x).toFixed(1)},${py(a * x * x + b * x + c).toFixed(1)}`);
    }
    return parts.join(" ");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [a, b, c]);

  const tangentPath = `M ${px(x0 - 2.6).toFixed(1)} ${py(tangentAt(x0 - 2.6)).toFixed(1)} L ${px(x0 + 2.6).toFixed(1)} ${py(tangentAt(x0 + 2.6)).toFixed(1)}`;
  const sign = slope > 0.01 ? "increasing" : slope < -0.01 ? "decreasing" : "stationary";
  const curvature = second > 0.01 ? "concave up (cup-shaped)" : second < -0.01 ? "concave down (cap-shaped)" : "linear (zero curvature)";

  return (
    <SimCard
      title="Derivative and tangent explorer"
      subtitle="For f(x) = ax² + bx + c, move the point x₀ and change the coefficients. See the tangent line, its gradient f′(x₀) and the second derivative f″(x)."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <Control label="Coefficient a" value={a} display={`${a}`} min={-3} max={3} step={0.25} onChange={setA} accent={accent} />
          <Control label="Coefficient b" value={b} display={`${b}`} min={-6} max={6} step={0.5} onChange={setB} accent={accent} />
          <Control label="Coefficient c" value={c} display={`${c}`} min={-6} max={6} step={0.5} onChange={setC} accent={accent} />
          <Control label="Point x₀" value={x0} display={`x₀ = ${x0}`} min={-4} max={4} step={0.25} onChange={setX0} accent={accent} />
          <FormulaBox>
            f′(x) = 2ax + b = {round(2 * a)}x {signed(b)} · f′({x0}) = {round(slope)}
          </FormulaBox>
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          <svg viewBox="0 0 368 208" className="h-auto w-full" role="img" aria-label="Curve and tangent line">
            <defs>
              <clipPath id="calculusPlotClip">
                <rect x="34" y="18" width="300" height="170" />
              </clipPath>
            </defs>
            <rect x="8" y="8" width="352" height="192" rx="16" fill="#ffffff" stroke="#ebe5da" />
            {[-6, -3, 0, 3, 6].map((tick) => (
              <line key={`x-${tick}`} x1={px(tick)} x2={px(tick)} y1="18" y2="188" stroke={tick === 0 ? "#bdb5a8" : "#efebe3"} strokeWidth={tick === 0 ? 1.4 : 1} />
            ))}
            {[-12, -6, 0, 6, 12].map((tick) => (
              <line key={`y-${tick}`} x1="34" x2="334" y1={py(tick)} y2={py(tick)} stroke={tick === 0 ? "#bdb5a8" : "#efebe3"} strokeWidth={tick === 0 ? 1.4 : 1} />
            ))}
            <g clipPath="url(#calculusPlotClip)">
              <path d={curvePath} fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
              <path d={tangentPath} fill="none" stroke="#b9755f" strokeWidth="2.2" strokeLinecap="round" />
              <line x1={px(x0)} x2={px(x0)} y1="18" y2="188" stroke="#b9755f" strokeDasharray="4 4" strokeWidth="1.2" />
            </g>
            <circle cx={px(x0)} cy={py(fx0)} r="5.5" fill="#242722" stroke="#ffffff" strokeWidth="2" />
            <text x="16" y="24" fontSize="8" fill="#8a887f">y</text>
            <text x="334" y="202" textAnchor="end" fontSize="8" fill="#8a887f">x</text>
            <text x="24" y="26" textAnchor="end" fontSize="8" fill="#b9755f">tangent</text>
          </svg>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Stat label="Point" value={`(${round(x0)}, ${round(fx0)})`} accent={accent} />
            <Stat label="Gradient f′(x₀)" value={round(slope)} sub={sign} accent={accent} />
            <Stat label="Second derivative" value={round(second)} sub={curvature} accent={accent} />
          </div>
          <div className="mt-3 space-y-2">
            <FormulaBox>
              Tangent line: y = {round(slope)} (x − {round(x0)}) + {round(fx0)}
            </FormulaBox>
            <Note tone="slate">
              The derivative gives the instantaneous rate of change. At this point the function is {sign}: {slope > 0.01 ? "a small step to the right makes f(x) increase" : slope < -0.01 ? "a small step to the right makes f(x) decrease" : "the tangent is horizontal, so x₀ is a stationary point"}. The graph is {curvature}.
            </Note>
          </div>
        </div>
      </div>
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Numerical root finder                                            */
/* ------------------------------------------------------------------ */

type RootPreset = {
  id: string;
  label: string;
  expression: string;
  f: (x: number) => number;
  df: (x: number) => number;
  bracket: [number, number];
  guess: number;
};

const ROOT_PRESETS: RootPreset[] = [
  {
    id: "cubic",
    label: "x³ − x − 2",
    expression: "f(x) = x³ − x − 2",
    f: (x) => x ** 3 - x - 2,
    df: (x) => 3 * x * x - 1,
    bracket: [1, 2],
    guess: 1.5,
  },
  {
    id: "square",
    label: "x² − 2",
    expression: "f(x) = x² − 2",
    f: (x) => x * x - 2,
    df: (x) => 2 * x,
    bracket: [0, 2],
    guess: 1.5,
  },
  {
    id: "factored",
    label: "x³ − 6x² + 11x − 6",
    expression: "f(x) = x³ − 6x² + 11x − 6",
    f: (x) => x ** 3 - 6 * x * x + 11 * x - 6,
    df: (x) => 3 * x * x - 12 * x + 11,
    bracket: [0, 1.5],
    guess: 1.2,
  },
  {
    id: "cos",
    label: "cos(x) − x",
    expression: "f(x) = cos(x) − x",
    f: (x) => Math.cos(x) - x,
    df: (x) => -Math.sin(x) - 1,
    bracket: [0, 1],
    guess: 0.5,
  },
];

type RootRow = {
  n: number;
  x: number;
  fx: number;
  detail: string;
};

function computeRootRows(
  preset: RootPreset,
  method: "bisection" | "newton",
  lo: number,
  hi: number,
  guess: number
) {
  const rows: RootRow[] = [];
  let error: string | null = null;
  let converged = false;

  if (method === "bisection") {
    if (lo >= hi) return { rows, error: "The lower bound must be smaller than the upper bound.", converged };
    const fLo = preset.f(lo);
    const fHi = preset.f(hi);
    if (fLo === 0) return { rows: [{ n: 1, x: lo, fx: 0, detail: "f(lo) = 0, so lo is already a root." }], error: null, converged: true };
    if (fHi === 0) return { rows: [{ n: 1, x: hi, fx: 0, detail: "f(hi) = 0, so hi is already a root." }], error: null, converged: true };
    if (fLo * fHi > 0) return { rows, error: "f(lo) and f(hi) have the same sign. Choose an interval where the function changes sign (Intermediate Value Theorem).", converged };

    let left = lo;
    let right = hi;
    let fLeft = fLo;
    for (let n = 1; n <= 25; n += 1) {
      const mid = (left + right) / 2;
      const fMid = preset.f(mid);
      rows.push({
        n,
        x: mid,
        fx: fMid,
        detail: `[${left.toFixed(4)}, ${right.toFixed(4)}] → midpoint ${mid.toFixed(5)}`,
      });
      if (Math.abs(fMid) < 1e-7 || (right - left) / 2 < 1e-7) {
        converged = true;
        break;
      }
      if (fLeft * fMid < 0) {
        right = mid;
      } else {
        left = mid;
        fLeft = fMid;
      }
    }
  } else {
    let x = guess;
    for (let n = 1; n <= 25; n += 1) {
      const fx = preset.f(x);
      const dfx = preset.df(x);
      if (Math.abs(dfx) < 1e-10) {
        error = "The derivative is zero (or nearly zero) here, so Newton's method cannot take a step. Try a different starting guess.";
        break;
      }
      const next = x - fx / dfx;
      const fNext = preset.f(next);
      rows.push({
        n,
        x: next,
        fx: fNext,
        detail: `x${n} = ${x.toFixed(5)} − f(x)/f′(x) = ${next.toFixed(5)}`,
      });
      x = next;
      if (Math.abs(fNext) < 1e-7 || Math.abs(fx / dfx) < 1e-8) {
        converged = true;
        break;
      }
    }
  }

  return { rows, error, converged };
}

function RootFinderLab() {
  const [presetId, setPresetId] = useState("cubic");
  const [method, setMethod] = useState<"bisection" | "newton">("bisection");
  const [lo, setLo] = useState(1);
  const [hi, setHi] = useState(2);
  const [guess, setGuess] = useState(1.5);
  const [stepCount, setStepCount] = useState(0);

  const preset = ROOT_PRESETS.find((item) => item.id === presetId) ?? ROOT_PRESETS[0];

  function changePreset(id: string) {
    const next = ROOT_PRESETS.find((item) => item.id === id) ?? ROOT_PRESETS[0];
    setPresetId(id);
    setLo(next.bracket[0]);
    setHi(next.bracket[1]);
    setGuess(next.guess);
    setStepCount(0);
  }

  const computed = useMemo(
    () => computeRootRows(preset, method, lo, hi, guess),
    [preset, method, lo, hi, guess]
  );

  const visible = computed.rows.slice(0, stepCount);
  const last = visible[visible.length - 1];
  const currentX = last ? last.x : method === "newton" ? guess : (lo + hi) / 2;
  const currentFx = preset.f(currentX);
  const finished = computed.rows.length > 0 && stepCount >= computed.rows.length;

  const px = (x: number) => 34 + ((x + 4) / 8) * 300;
  const py = (y: number) => 188 - ((y + 10) / 20) * 170;

  const curvePath = useMemo(() => {
    const parts: string[] = [];
    for (let i = 0; i <= 200; i += 1) {
      const x = -4 + (i / 200) * 8;
      parts.push(`${i === 0 ? "M" : "L"}${px(x).toFixed(1)},${py(preset.f(x)).toFixed(1)}`);
    }
    return parts.join(" ");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset]);

  return (
    <SimCard
      title="Numerical root finder"
      subtitle="Many equations cannot be solved neatly by algebra. Step through the bisection method or Newton–Raphson iteration to approximate a root where f(x) = 0, and watch the error shrink."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <SelectControl
            label="Equation f(x) = 0"
            value={presetId}
            onChange={changePreset}
            options={ROOT_PRESETS.map((item) => ({ value: item.id, label: item.label }))}
          />
          <SelectControl
            label="Numerical method"
            value={method}
            onChange={(value) => {
              setMethod(value as "bisection" | "newton");
              setStepCount(0);
            }}
            options={[
              { value: "bisection", label: "Bisection · repeated halving" },
              { value: "newton", label: "Newton–Raphson · tangent steps" },
            ]}
          />
          {method === "bisection" ? (
            <>
              <Control
                label="Lower bound lo"
                value={lo}
                display={`${lo.toFixed(1)}`}
                min={-4}
                max={4}
                step={0.5}
                onChange={(value) => {
                  setLo(value);
                  setStepCount(0);
                }}
                accent={accent}
                hint={`f(lo) = ${round(preset.f(lo), 3)}`}
              />
              <Control
                label="Upper bound hi"
                value={hi}
                display={`${hi.toFixed(1)}`}
                min={-4}
                max={4}
                step={0.5}
                onChange={(value) => {
                  setHi(value);
                  setStepCount(0);
                }}
                accent={accent}
                hint={`f(hi) = ${round(preset.f(hi), 3)}`}
              />
            </>
          ) : (
            <Control
              label="Initial guess x₀"
              value={guess}
              display={`x₀ = ${guess.toFixed(1)}`}
              min={-4}
              max={4}
              step={0.5}
              onChange={(value) => {
                setGuess(value);
                setStepCount(0);
              }}
              accent={accent}
              hint="The method may diverge if the guess is near a stationary point or far from the root."
            />
          )}
          <FormulaBox>
            {method === "bisection"
              ? "Bisection: midpoint m = (lo + hi) ÷ 2; keep the half where f changes sign."
              : "Newton–Raphson: xₙ₊₁ = xₙ − f(xₙ) ÷ f′(xₙ)"}
          </FormulaBox>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={computed.rows.length === 0 || finished}
              onClick={() => setStepCount((value) => Math.min(computed.rows.length, value + 1))}
              className="rounded-xl px-4 py-2.5 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
              style={{ backgroundColor: accent }}
            >
              Step once
            </button>
            <button
              type="button"
              disabled={computed.rows.length === 0 || finished}
              onClick={() => setStepCount(computed.rows.length)}
              className="rounded-xl bg-[#242722] px-4 py-2.5 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              Solve to tolerance
            </button>
            <button
              type="button"
              onClick={() => setStepCount(0)}
              className="rounded-xl border border-[#e3ded3] bg-white px-4 py-2.5 text-xs font-semibold text-[#55564f]"
            >
              Reset steps
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          {computed.error && (
            <div className="mb-3">
              <Note tone="rose">{computed.error}</Note>
            </div>
          )}
          <svg viewBox="0 0 368 208" className="h-auto w-full" role="img" aria-label="Root finding graph">
            <defs>
              <clipPath id="rootPlotClip">
                <rect x="34" y="18" width="300" height="170" />
              </clipPath>
            </defs>
            <rect x="8" y="8" width="352" height="192" rx="16" fill="#ffffff" stroke="#ebe5da" />
            {[-4, -2, 0, 2, 4].map((tick) => (
              <line key={`x-${tick}`} x1={px(tick)} x2={px(tick)} y1="18" y2="188" stroke={tick === 0 ? "#bdb5a8" : "#efebe3"} strokeWidth={tick === 0 ? 1.4 : 1} />
            ))}
            {[-10, -5, 0, 5, 10].map((tick) => (
              <line key={`y-${tick}`} x1="34" x2="334" y1={py(tick)} y2={py(tick)} stroke={tick === 0 ? "#bdb5a8" : "#efebe3"} strokeWidth={tick === 0 ? 1.4 : 1} />
            ))}
            <g clipPath="url(#rootPlotClip)">
              <path d={curvePath} fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
              <line x1={px(currentX)} x2={px(currentX)} y1="18" y2="188" stroke="#b9755f" strokeDasharray="4 4" strokeWidth="1.5" />
              {visible.map((row) => (
                <circle
                  key={row.n}
                  cx={px(row.x)}
                  cy={py(preset.f(row.x))}
                  r="3.2"
                  fill="#ffffff"
                  stroke="#b9755f"
                  strokeWidth="1.5"
                />
              ))}
            </g>
            <circle cx={px(currentX)} cy={py(currentFx)} r="5" fill="#242722" stroke="#ffffff" strokeWidth="2" />
            <text x="16" y="24" fontSize="8" fill="#8a887f">y</text>
            <text x="334" y="202" textAnchor="end" fontSize="8" fill="#8a887f">x</text>
          </svg>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Stat label="Current x" value={visible.length === 0 ? "—" : round(currentX, 5)} accent={accent} />
            <Stat label="Residual |f(x)|" value={visible.length === 0 ? "—" : Math.abs(currentFx).toExponential(2)} accent={accent} />
            <Stat label="Iterations shown" value={`${visible.length}${finished ? " · converged" : ""}`} accent={accent} />
          </div>
          <div className="mt-4 max-h-52 overflow-y-auto rounded-xl border border-[#ebe5da] bg-white">
            <table className="w-full text-left text-xs">
              <thead className="sticky top-0 bg-[#f7f4ee] text-[10px] uppercase tracking-wider text-[#8a887f]">
                <tr>
                  <th className="px-3 py-2 font-semibold">n</th>
                  <th className="px-3 py-2 font-semibold">Approximation</th>
                  <th className="px-3 py-2 font-semibold">f(x)</th>
                  <th className="px-3 py-2 font-semibold">Working</th>
                </tr>
              </thead>
              <tbody>
                {visible.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-3 py-4 text-[#8a887f]">
                      Press “Step once” to perform the first iteration.
                    </td>
                  </tr>
                )}
                {visible.map((row) => (
                  <tr key={row.n} className="border-t border-[#f0ece4]">
                    <td className="px-3 py-2 font-semibold text-[#5c4d75]">{row.n}</td>
                    <td className="px-3 py-2 font-mono text-[#3d403a]">{row.x.toFixed(6)}</td>
                    <td className="px-3 py-2 font-mono text-[#6d6d65]">{row.fx.toExponential(2)}</td>
                    <td className="px-3 py-2 text-[#6d6d65]">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-6 text-[#6d6d65]">
            {method === "bisection"
              ? "Bisection is reliable when f is continuous and changes sign on the bracket, but it converges slowly (the interval halves each step)."
              : "Newton's method usually converges very quickly near a root, but it needs a differentiable function and a sensible starting guess; it can diverge or cycle."}
          </p>
        </div>
      </div>
    </SimCard>
  );
}

export default function MathSimulations() {
  const items: SimulationItem[] = [
    {
      id: "function-graph",
      label: "Function graph",
      blurb: "Quadratics, lines and waves with live parameters.",
      icon: LineChart,
      element: <FunctionGraphLab />,
    },
    {
      id: "triangle",
      label: "Triangle trig",
      blurb: "Sine, cosine and tangent in right triangles.",
      icon: Triangle,
      element: <TriangleLab />,
    },
    {
      id: "probability",
      label: "Probability dice",
      blurb: "Theoretical vs experimental probability.",
      icon: Dices,
      element: <ProbabilityLab />,
    },
    {
      id: "calculus",
      label: "Calculus tangent",
      blurb: "Derivatives, tangents and curvature.",
      icon: TrendingUp,
      element: <CalculusLab />,
    },
    {
      id: "root-finder",
      label: "Numerical roots",
      blurb: "Bisection and Newton–Raphson iteration.",
      icon: Search,
      element: <RootFinderLab />,
    },
  ];

  return <SimulationWorkbench items={items} accent={accent} />;
}
