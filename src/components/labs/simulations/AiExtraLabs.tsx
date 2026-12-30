"use client";

import { useMemo, useState } from "react";
import { Network, Scale } from "lucide-react";
import {
  classificationMetrics,
  gradientDescentStep,
  linearRegression,
  meanSquaredError,
  splitDataset,
  type RegressionPoint,
} from "@/lib/ai";
import { Control, FormulaBox, Note, SelectControl, SimCard, Stat } from "./SimUI";

const accent = "#4f7c78";

function fmt(value: number, digits = 3) {
  return Number.isFinite(value) ? value.toFixed(digits) : "—";
}

/* ------------------------------------------------------------------ */
/* Dataset explorer and train/test split                               */
/* ------------------------------------------------------------------ */

const SCHOOL_DATASET = [
  { id: "S01", hours: 2.0, attendance: 72, passed: 0 },
  { id: "S02", hours: 3.5, attendance: 80, passed: 0 },
  { id: "S03", hours: 4.0, attendance: 85, passed: 1 },
  { id: "S04", hours: 5.5, attendance: 91, passed: 1 },
  { id: "S05", hours: 1.5, attendance: 65, passed: 0 },
  { id: "S06", hours: 6.0, attendance: 88, passed: 1 },
  { id: "S07", hours: 4.5, attendance: 78, passed: 0 },
  { id: "S08", hours: 7.0, attendance: 95, passed: 1 },
  { id: "S09", hours: 3.0, attendance: 84, passed: 0 },
  { id: "S10", hours: 5.0, attendance: 90, passed: 1 },
  { id: "S11", hours: 2.5, attendance: 70, passed: 0 },
  { id: "S12", hours: 6.5, attendance: 92, passed: 1 },
];

export function DatasetLab() {
  const [testFraction, setTestFraction] = useState(0.25);
  const [seed, setSeed] = useState(7);

  const split = useMemo(
    () => splitDataset(SCHOOL_DATASET, testFraction, seed),
    [testFraction, seed],
  );
  const trainPositives = split.train.filter((row) => row.passed === 1).length;
  const testPositives = split.test.filter((row) => row.passed === 1).length;

  const table = (title: string, rows: typeof SCHOOL_DATASET) => (
    <div className="overflow-hidden rounded-2xl border border-[#e8e2d7] bg-white">
      <div className="flex items-center justify-between bg-[#fbfaf7] px-4 py-2.5">
        <p className="text-sm font-semibold text-[#2f322c]">{title}</p>
        <p className="text-xs text-[#8d8a81]">{rows.length} rows</p>
      </div>
      <div className="max-h-56 overflow-auto">
        <table className="w-full min-w-[300px] text-left text-xs">
          <thead className="sticky top-0 bg-white text-[10px] uppercase tracking-wider text-[#8d8a81]">
            <tr>
              <th className="px-4 py-2 font-semibold">Student</th>
              <th className="px-4 py-2 font-semibold">Hours/week</th>
              <th className="px-4 py-2 font-semibold">Attendance %</th>
              <th className="px-4 py-2 font-semibold">Passed</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-t border-[#f0ece4] text-[#5f6059]">
                <td className="px-4 py-2 font-mono">{row.id}</td>
                <td className="px-4 py-2">{row.hours}</td>
                <td className="px-4 py-2">{row.attendance}</td>
                <td className="px-4 py-2">{row.passed}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-4 text-center text-[#8d8a81]">
                  No rows in this split.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <SimCard
      title="Dataset explorer and train/test split"
      subtitle="Inspect a small tabular dataset of 12 students and split it reproducibly into training and test sets. Notice how a small dataset can produce uneven class balance between splits."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.75fr_1.25fr]">
        <div className="space-y-3">
          <Control
            label="Test-set fraction"
            value={testFraction * 100}
            display={`${Math.round(testFraction * 100)}%`}
            min={10}
            max={50}
            step={5}
            onChange={(value) => setTestFraction(value / 100)}
            accent={accent}
          />
          <Control
            label="Random seed"
            value={seed}
            display={`${seed}`}
            min={1}
            max={99}
            step={1}
            onChange={(value) => setSeed(Math.round(value))}
            accent={accent}
          />
          <FormulaBox>
            Train = {split.train.length} rows · Test = {split.test.length} rows · Pass
            rate train = {split.train.length ? fmt(trainPositives / split.train.length, 2) : "—"} ·
            test = {split.test.length ? fmt(testPositives / split.test.length, 2) : "—"}
          </FormulaBox>
          <Note tone="gold">
            A random split is not always enough. With small or imbalanced data, one split can by chance contain mostly one class. Use stratified splitting, cross-validation and a separate validation set when tuning models.
          </Note>
          <div className="flex items-center gap-2 text-xs text-[#8d8a81]">
            <Network size={15} /> Features: study hours, attendance % · Label: passed (0/1)
          </div>
        </div>

        <div className="space-y-3">
          {table("Training set", split.train)}
          {table("Test set", split.test)}
        </div>
      </div>
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* Machine learning playground: gradient descent                       */
/* ------------------------------------------------------------------ */

const PLAYGROUND_DATASETS: Record<string, { label: string; points: RegressionPoint[] }> = {
  study: {
    label: "Study hours → test score",
    points: [
      { x: 1, y: 42 },
      { x: 2, y: 48 },
      { x: 3, y: 55 },
      { x: 4, y: 61 },
      { x: 5, y: 68 },
      { x: 6, y: 71 },
      { x: 7, y: 80 },
    ],
  },
  noisy: {
    label: "Noisy linear trend",
    points: [
      { x: 1, y: 2.2 },
      { x: 2, y: 3.1 },
      { x: 3, y: 5.4 },
      { x: 4, y: 5.2 },
      { x: 5, y: 7.6 },
      { x: 6, y: 8.1 },
    ],
  },
  inverse: {
    label: "Negative correlation",
    points: [
      { x: 1, y: 9 },
      { x: 2, y: 8 },
      { x: 3, y: 6 },
      { x: 4, y: 5 },
      { x: 5, y: 3 },
      { x: 6, y: 2 },
    ],
  },
};

export function MlPlaygroundLab() {
  const [datasetId, setDatasetId] = useState("study");
  const [learningRate, setLearningRate] = useState(0.01);
  const [iterations, setIterations] = useState(120);

  const dataset = PLAYGROUND_DATASETS[datasetId] ?? PLAYGROUND_DATASETS.study;

  const training = useMemo(() => {
    let slope = 0;
    let intercept = 0;
    for (let step = 0; step < iterations; step += 1) {
      const next = gradientDescentStep(
        dataset.points,
        slope,
        intercept,
        learningRate,
      );
      if (!next) break;
      slope = next.slope;
      intercept = next.intercept;
    }
    const mse = meanSquaredError(dataset.points, slope, intercept);
    const meanY =
      dataset.points.reduce((sum, point) => sum + point.y, 0) /
      dataset.points.length;
    const totalVariance = dataset.points.reduce(
      (sum, point) => sum + (point.y - meanY) ** 2,
      0,
    );
    const rSquared =
      totalVariance === 0
        ? mse === 0
          ? 1
          : 0
        : 1 -
          (dataset.points.reduce(
            (sum, point) =>
              sum + (point.y - (slope * point.x + intercept)) ** 2,
            0,
          ) /
            totalVariance);
    return { slope, intercept, mse, rSquared };
  }, [dataset, learningRate, iterations]);

  const optimum = useMemo(
    () => linearRegression(dataset.points),
    [dataset],
  );

  const maxX = Math.max(...dataset.points.map((point) => point.x), 1);
  const maxY = Math.max(...dataset.points.map((point) => point.y), 1);
  const minY = Math.min(...dataset.points.map((point) => point.y), 0);
  const ySpan = Math.max(maxY - minY, 1);
  const px = (x: number) => 40 + (x / maxX) * 280;
  const py = (y: number) => 190 - ((y - minY) / ySpan) * 150;

  return (
    <SimCard
      title="Machine learning playground: linear regression"
      subtitle="Fit a straight line y = wx + b by gradient descent. Adjust the learning rate, number of iterations and dataset, then compare the learned line with the ordinary least-squares solution."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-3">
          <SelectControl
            label="Dataset"
            value={datasetId}
            onChange={setDatasetId}
            options={Object.entries(PLAYGROUND_DATASETS).map(([key, entry]) => ({
              value: key,
              label: entry.label,
            }))}
          />
          <Control
            label="Learning rate η"
            value={learningRate}
            display={learningRate.toFixed(3)}
            min={0.005}
            max={0.05}
            step={0.005}
            onChange={setLearningRate}
            accent={accent}
            hint="Too large and the loss can overshoot or diverge; too small and learning is slow."
          />
          <Control
            label="Training iterations"
            value={iterations}
            display={`${iterations}`}
            min={0}
            max={400}
            step={10}
            onChange={(value) => setIterations(Math.round(value))}
            accent={accent}
          />
          <FormulaBox>
            error = wx + b − y · updates: w ← w − η·∂L/∂w, b ← b − η·∂L/∂b
          </FormulaBox>
          <Note tone="sage">
            The model learns by repeatedly nudging slope w and intercept b in the direction that reduces mean squared error. If the gradient descent line differs from the least-squares line, try more iterations or a suitable learning rate.
          </Note>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
            <svg
              viewBox="0 0 360 220"
              className="h-auto w-full"
              role="img"
              aria-label="Scatter plot with learned regression line"
            >
              <rect x="6" y="6" width="348" height="208" rx="16" fill="#ffffff" stroke="#ebe5da" />
              <line x1="40" y1="190" x2="320" y2="190" stroke="#c8ced7" strokeWidth="1.5" />
              <line x1="40" y1="30" x2="40" y2="190" stroke="#c8ced7" strokeWidth="1.5" />
              <text x="330" y="204" fontSize="9" fill="#8d8a81" textAnchor="end">x</text>
              <text x="32" y="26" fontSize="9" fill="#8d8a81" textAnchor="end">y</text>
              {[0, 0.5, 1].map((fraction) => (
                <line
                  key={fraction}
                  x1="40"
                  y1={py(minY + fraction * ySpan)}
                  x2="320"
                  y2={py(minY + fraction * ySpan)}
                  stroke="#f0ece4"
                  strokeWidth="1"
                />
              ))}
              {optimum && (
                <line
                  x1={px(0)}
                  y1={py(Math.max(minY, Math.min(maxY, optimum.intercept)))}
                  x2={px(maxX)}
                  y2={py(Math.max(minY, Math.min(maxY, optimum.slope * maxX + optimum.intercept)))}
                  stroke="#b9a06f"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
              )}
              <line
                x1={px(0)}
                y1={py(Math.max(minY, Math.min(maxY, training.intercept)))}
                x2={px(maxX)}
                y2={py(Math.max(minY, Math.min(maxY, training.slope * maxX + training.intercept)))}
                stroke={accent}
                strokeWidth="2.5"
              />
              {dataset.points.map((point, index) => (
                <circle
                  key={index}
                  cx={px(point.x)}
                  cy={py(point.y)}
                  r="4.5"
                  fill="#b9755f"
                  opacity="0.9"
                />
              ))}
              <text x="234" y="28" fontSize="9" fill="#8d8a81">
                solid: gradient descent · dashed: least squares
              </text>
            </svg>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <Stat label="Learned slope w" value={fmt(training.slope, 3)} accent={accent} />
            <Stat label="Learned intercept b" value={fmt(training.intercept, 3)} accent={accent} />
            <Stat label="MSE" value={fmt(training.mse, 3)} accent={accent} />
            <Stat label="R²" value={fmt(training.rSquared, 3)} accent={accent} />
          </div>
          {optimum && (
            <p className="text-xs leading-6 text-[#6d6d65]">
              Least-squares reference: w = {fmt(optimum.slope, 3)}, b ={" "}
              {fmt(optimum.intercept, 3)}, MSE = {fmt(optimum.mse, 3)}. Extrapolating
              far beyond the training x-range is risky: the linear model has not seen
              evidence there.
            </p>
          )}
        </div>
      </div>
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* Classification threshold experiment                                 */
/* ------------------------------------------------------------------ */

const SCREENING_PATIENTS = [
  { id: "P01", score: 12, positive: 0 },
  { id: "P02", score: 18, positive: 0 },
  { id: "P03", score: 22, positive: 0 },
  { id: "P04", score: 28, positive: 0 },
  { id: "P05", score: 33, positive: 0 },
  { id: "P06", score: 36, positive: 1 },
  { id: "P07", score: 41, positive: 0 },
  { id: "P08", score: 44, positive: 1 },
  { id: "P09", score: 47, positive: 0 },
  { id: "P10", score: 51, positive: 0 },
  { id: "P11", score: 55, positive: 1 },
  { id: "P12", score: 58, positive: 0 },
  { id: "P13", score: 61, positive: 1 },
  { id: "P14", score: 64, positive: 1 },
  { id: "P15", score: 68, positive: 1 },
  { id: "P16", score: 72, positive: 1 },
  { id: "P17", score: 75, positive: 0 },
  { id: "P18", score: 79, positive: 1 },
  { id: "P19", score: 83, positive: 1 },
  { id: "P20", score: 88, positive: 1 },
];

export function ExperimentsLab() {
  const [threshold, setThreshold] = useState(50);

  const labels = SCREENING_PATIENTS.map((patient) => patient.positive);
  const predictions = SCREENING_PATIENTS.map((patient) =>
    patient.score >= threshold ? 1 : 0,
  );
  const metrics = classificationMetrics(labels, predictions);

  return (
    <SimCard
      title="Classification threshold experiment"
      subtitle="A screening test produces a risk score. Moving the decision threshold changes false positives and false negatives. Inspect the confusion matrix and metrics as the threshold changes."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-3">
          <Control
            label="Decision threshold"
            value={threshold}
            display={`score ≥ ${threshold}`}
            min={10}
            max={90}
            step={1}
            onChange={setThreshold}
            accent={accent}
            hint="Lower threshold: more positive predictions (higher recall, more false alarms)."
          />
          <FormulaBox>
            Accuracy = (TP + TN) ÷ total · Precision = TP ÷ (TP + FP) · Recall = TP ÷ (TP + FN)
          </FormulaBox>
          <Note tone="gold">
            This is a synthetic teaching dataset, not real medical data. In real screening, the threshold also depends on disease prevalence, the cost of missed cases and the capacity to confirm positive results.
          </Note>
          <div className="flex items-center gap-2 text-xs text-[#8d8a81]">
            <Scale size={15} /> {SCREENING_PATIENTS.length} synthetic patients · {labels.filter((label) => label === 1).length} actual positives
          </div>
        </div>

        <div className="space-y-4">
          {metrics && (
            <>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-2xl border border-[#d9e3d5] bg-[#f2f6f0] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4c6348]">True positive</p>
                  <p className="mt-1 text-2xl font-semibold text-[#42583e]">{metrics.truePositive}</p>
                  <p className="mt-1 text-[11px] text-[#6b7b66]">Positive, predicted positive</p>
                </div>
                <div className="rounded-2xl border border-[#efd6cf] bg-[#fcf1ee] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8d584a]">False positive</p>
                  <p className="mt-1 text-2xl font-semibold text-[#7d493e]">{metrics.falsePositive}</p>
                  <p className="mt-1 text-[11px] text-[#9b7166]">Negative, predicted positive</p>
                </div>
                <div className="rounded-2xl border border-[#efd6cf] bg-[#fcf1ee] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8d584a]">False negative</p>
                  <p className="mt-1 text-2xl font-semibold text-[#7d493e]">{metrics.falseNegative}</p>
                  <p className="mt-1 text-[11px] text-[#9b7166]">Positive, predicted negative</p>
                </div>
                <div className="rounded-2xl border border-[#d9e3d5] bg-[#f2f6f0] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4c6348]">True negative</p>
                  <p className="mt-1 text-2xl font-semibold text-[#42583e]">{metrics.trueNegative}</p>
                  <p className="mt-1 text-[11px] text-[#6b7b66]">Negative, predicted negative</p>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-4">
                <Stat label="Accuracy" value={`${(metrics.accuracy * 100).toFixed(1)}%`} accent={accent} />
                <Stat label="Precision" value={`${(metrics.precision * 100).toFixed(1)}%`} sub={`${metrics.truePositive} ÷ ${metrics.truePositive + metrics.falsePositive}`} accent={accent} />
                <Stat label="Recall" value={`${(metrics.recall * 100).toFixed(1)}%`} sub={`${metrics.truePositive} ÷ ${metrics.truePositive + metrics.falseNegative}`} accent={accent} />
                <Stat label="F1 score" value={fmt(metrics.f1, 2)} accent={accent} />
              </div>
              <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8d8a81]">Patient score strip</p>
                <div className="relative mt-4 h-12">
                  <div className="absolute left-0 right-0 top-5 h-2 rounded-full bg-gradient-to-r from-[#d9e3d5] via-[#f0e7d4] to-[#efd6cf]" />
                  {SCREENING_PATIENTS.map((patient, index) => (
                    <div
                      key={patient.id}
                      className="absolute top-0 flex -translate-x-1/2 flex-col items-center"
                      style={{ left: `${8 + (patient.score / 100) * 84}%` }}
                      title={`${patient.id}: score ${patient.score}, actual ${patient.positive ? "positive" : "negative"}`}
                    >
                      <span
                        className="text-[10px] font-bold"
                        style={{ color: patient.positive ? "#8d584a" : "#4c6348" }}
                      >
                        {patient.positive ? "●" : "○"}
                      </span>
                      {index % 4 === 0 && (
                        <span className="text-[9px] text-[#8d8a81]">{patient.score}</span>
                      )}
                    </div>
                  ))}
                  <div
                    className="absolute top-2 h-8 w-0.5 bg-[#242722]"
                    style={{ left: `${8 + (threshold / 100) * 84}%` }}
                  />
                </div>
                <p className="mt-2 text-[11px] text-[#8d8a81]">
                  Filled dot: actual positive · open dot: actual negative · vertical line: current threshold.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </SimCard>
  );
}

