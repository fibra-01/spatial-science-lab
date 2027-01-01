"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  BrainCircuit,
  Network,
  MessageSquareText,
  Scale,
  Scan,
  RotateCcw,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { SIMULATION_CATALOG } from "@/data/labs/simulationCatalog";
import SimulationWorkbench, {
  type SimulationItem,
  type SimulationSelectionProps,
} from "../SimulationWorkbench";
import { Control, FormulaBox, MeterBar, Note, SelectControl, SimCard, Stat } from "./SimUI";
import {
  DatasetLab,
  ExperimentsLab,
  MlPlaygroundLab,
} from "./AiExtraLabs";

const accent = "#4f7c78";

function round(value: number, digits = 2) {
  return Number.isFinite(value) ? value.toFixed(digits) : "—";
}

function percent(value: number, digits = 1) {
  return Number.isFinite(value) ? `${(value * 100).toFixed(digits)}%` : "—";
}

/* ------------------------------------------------------------------ */
/* 1. Artificial neuron explorer                                       */
/* ------------------------------------------------------------------ */

type Activation = "relu" | "sigmoid" | "tanh";

function activate(kind: Activation, z: number) {
  if (kind === "relu") return Math.max(0, z);
  if (kind === "sigmoid") return 1 / (1 + Math.exp(-z));
  return Math.tanh(z);
}

function NeuronLab() {
  const [x1, setX1] = useState(2);
  const [x2, setX2] = useState(3);
  const [w1, setW1] = useState(0.5);
  const [w2, setW2] = useState(-0.2);
  const [bias, setBias] = useState(0.4);
  const [activation, setActivation] = useState<Activation>("relu");

  const z = w1 * x1 + w2 * x2 + bias;
  const output = activate(activation, z);
  const outputRange = activation === "relu" ? "0 to ∞" : activation === "sigmoid" ? "0 to 1" : "−1 to 1";

  return (
    <SimCard
      title="Artificial neuron explorer"
      subtitle="An artificial neuron multiplies each input by a weight, adds a bias, then applies a non-linear activation function. Adjust the inputs, weights, bias and activation to see the calculation."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="grid gap-3 sm:grid-cols-2">
          <Control label="Input x₁" value={x1} display={`${x1}`} min={-4} max={4} step={0.5} onChange={setX1} accent={accent} />
          <Control label="Input x₂" value={x2} display={`${x2}`} min={-4} max={4} step={0.5} onChange={setX2} accent={accent} />
          <Control label="Weight w₁" value={w1} display={`${w1}`} min={-2} max={2} step={0.1} onChange={setW1} accent={accent} />
          <Control label="Weight w₂" value={w2} display={`${w2}`} min={-2} max={2} step={0.1} onChange={setW2} accent={accent} />
          <Control label="Bias b" value={bias} display={`${bias}`} min={-2} max={2} step={0.1} onChange={setBias} accent={accent} />
          <SelectControl
            label="Activation function"
            value={activation}
            onChange={(value) => setActivation(value as Activation)}
            options={[
              { value: "relu", label: "ReLU · max(0, z)" },
              { value: "sigmoid", label: "Sigmoid · 1 / (1 + e⁻ᶻ)" },
              { value: "tanh", label: "Tanh · (−1 to 1)" },
            ]}
          />
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          <svg viewBox="0 0 360 220" className="h-auto w-full" role="img" aria-label="Artificial neuron diagram">
            <rect x="8" y="8" width="344" height="204" rx="16" fill="#ffffff" stroke="#ebe5da" />
            <defs>
              <marker id="neuronArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#8b9a98" />
              </marker>
            </defs>

            <circle cx="58" cy="72" r="26" fill="#eef4f3" stroke="#7ea6a1" strokeWidth="2" />
            <text x="58" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fill="#365a57">x₁</text>
            <text x="58" y="84" textAnchor="middle" fontSize="10" fill="#5c7774">{x1}</text>

            <circle cx="58" cy="148" r="26" fill="#eef4f3" stroke="#7ea6a1" strokeWidth="2" />
            <text x="58" y="146" textAnchor="middle" fontSize="11" fontWeight="700" fill="#365a57">x₂</text>
            <text x="58" y="160" textAnchor="middle" fontSize="10" fill="#5c7774">{x2}</text>

            <line x1="84" y1="72" x2="154" y2="102" stroke="#8b9a98" strokeWidth="2" markerEnd="url(#neuronArrow)" />
            <line x1="84" y1="148" x2="154" y2="118" stroke="#8b9a98" strokeWidth="2" markerEnd="url(#neuronArrow)" />
            <text x="116" y="76" textAnchor="middle" fontSize="9" fill="#5c7774" fontWeight="700">w₁ = {w1}</text>
            <text x="116" y="154" textAnchor="middle" fontSize="9" fill="#5c7774" fontWeight="700">w₂ = {w2}</text>

            <rect x="160" y="78" width="100" height="64" rx="18" fill="#f5f1e7" stroke="#b79f70" strokeWidth="2" />
            <text x="210" y="103" textAnchor="middle" fontSize="10" fill="#6f5a35" fontWeight="700">Σ + bias</text>
            <text x="210" y="122" textAnchor="middle" fontSize="12" fill="#2f3d3b" fontWeight="700">z = {round(z, 2)}</text>

            <line x1="260" y1="110" x2="292" y2="110" stroke="#8b9a98" strokeWidth="2" markerEnd="url(#neuronArrow)" />
            <text x="276" y="100" textAnchor="middle" fontSize="8" fill="#6f7774" fontWeight="700">{activation}</text>

            <circle cx="322" cy="110" r="28" fill="#edf4f3" stroke={accent} strokeWidth="2.5" />
            <text x="322" y="107" textAnchor="middle" fontSize="9" fill="#4f6f6b" fontWeight="700">output</text>
            <text x="322" y="121" textAnchor="middle" fontSize="12" fill="#243d3a" fontWeight="800">{round(output, 2)}</text>

            <text x="210" y="180" textAnchor="middle" fontSize="9" fill="#8a887f">
              bias b = {bias} (shifts the threshold)
            </text>
          </svg>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Stat label="Weighted sum z" value={round(z, 3)} accent={accent} />
            <Stat label="Activation output" value={round(output, 3)} accent={accent} />
            <Stat label="Output range" value={outputRange} accent={accent} />
          </div>
          <div className="mt-3 space-y-2">
            <FormulaBox>
              z = w₁x₁ + w₂x₂ + b = ({w1} × {x1}) + ({w2} × {x2}) + {bias} = {round(z, 3)}
            </FormulaBox>
            <Note tone="sage">
              {activation === "relu"
                ? "ReLU passes positive values unchanged and outputs zero for negative values. It is simple and helps deep networks train well, but its gradient is zero for negative inputs."
                : activation === "sigmoid"
                  ? "Sigmoid squashes any value into (0, 1), useful for probabilities, but it can saturate and slow learning when z is very large or small."
                  : "Tanh squashes values into (−1, 1) with zero centred around z = 0, which can make optimisation easier than sigmoid."}
            </Note>
          </div>
        </div>
      </div>
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Perceptron classifier trainer                                    */
/* ------------------------------------------------------------------ */

type Point = { x: number; y: number; label: 0 | 1 };

const TRAINING_POINTS: Point[] = [
  { x: 1.5, y: 1.2, label: 1 },
  { x: 2.1, y: 2.4, label: 1 },
  { x: 2.8, y: 1.8, label: 1 },
  { x: 3.2, y: 3.1, label: 1 },
  { x: 1.2, y: 2.8, label: 1 },
  { x: -1.4, y: -1.1, label: 0 },
  { x: -2.2, y: -2.3, label: 0 },
  { x: -2.8, y: -1.6, label: 0 },
  { x: -3.1, y: -3.0, label: 0 },
  { x: -1.2, y: -2.7, label: 0 },
];

function PerceptronTrainer() {
  const [learningRate, setLearningRate] = useState(0.2);
  const [w1, setW1] = useState(0);
  const [w2, setW2] = useState(0);
  const [bias, setBias] = useState(0);
  const [epochs, setEpochs] = useState(0);
  const [epochBudget, setEpochBudget] = useState(10);

  const predictions = TRAINING_POINTS.map((point) => (w1 * point.x + w2 * point.y + bias >= 0 ? 1 : 0));
  const correct = predictions.filter((prediction, index) => prediction === TRAINING_POINTS[index].label).length;
  const accuracy = correct / TRAINING_POINTS.length;

  function train(rounds: number) {
    let nextW1 = w1;
    let nextW2 = w2;
    let nextBias = bias;
    for (let epoch = 0; epoch < rounds; epoch += 1) {
      for (const point of TRAINING_POINTS) {
        const prediction = nextW1 * point.x + nextW2 * point.y + nextBias >= 0 ? 1 : 0;
        const error = point.label - prediction;
        if (error !== 0) {
          nextW1 += learningRate * error * point.x;
          nextW2 += learningRate * error * point.y;
          nextBias += learningRate * error;
        }
      }
    }
    setW1(nextW1);
    setW2(nextW2);
    setBias(nextBias);
    setEpochs((value) => value + rounds);
  }

  function reset() {
    setW1(0);
    setW2(0);
    setBias(0);
    setEpochs(0);
  }

  const px = (x: number) => 34 + ((x + 5) / 10) * 300;
  const py = (y: number) => 188 - ((y + 5) / 10) * 170;

  let boundary: { x1: number; y1: number; x2: number; y2: number } | null = null;
  if (Math.abs(w2) > 0.02) {
    boundary = {
      x1: px(-5),
      y1: py(-(w1 * -5 + bias) / w2),
      x2: px(5),
      y2: py(-(w1 * 5 + bias) / w2),
    };
  } else if (Math.abs(w1) > 0.02) {
    const x = -bias / w1;
    boundary = { x1: px(x), y1: py(-5), x2: px(x), y2: py(5) };
  }

  return (
    <SimCard
      title="Perceptron classifier trainer"
      subtitle="A perceptron draws a straight decision boundary and updates its weights whenever it misclassifies a point. Train it on two groups of data and watch the boundary move until the classes are separated."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <Control label="Learning rate η" value={learningRate} display={`${learningRate}`} min={0.05} max={1} step={0.05} onChange={setLearningRate} accent={accent} />
          <SelectControl
            label="Training run length"
            value={String(epochBudget)}
            onChange={(value) => setEpochBudget(Number(value))}
            options={[
              { value: "1", label: "1 epoch" },
              { value: "5", label: "5 epochs" },
              { value: "10", label: "10 epochs" },
              { value: "25", label: "25 epochs" },
            ]}
          />
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => train(1)}
              className="rounded-xl px-3 py-2.5 text-xs font-semibold text-white transition hover:opacity-90"
              style={{ backgroundColor: accent }}
            >
              Train 1 epoch
            </button>
            <button
              type="button"
              onClick={() => train(epochBudget)}
              className="rounded-xl bg-[#242722] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#3d443b]"
            >
              Train {epochBudget} epochs
            </button>
          </div>
          <button
            type="button"
            onClick={reset}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#e3ded3] bg-white px-3 py-2.5 text-xs font-semibold text-[#55564f]"
          >
            <RotateCcw size={13} /> Reset weights
          </button>
          <div className="grid grid-cols-3 gap-2">
            <Stat label="w₁" value={round(w1, 2)} accent={accent} />
            <Stat label="w₂" value={round(w2, 2)} accent={accent} />
            <Stat label="bias" value={round(bias, 2)} accent={accent} />
          </div>
          <FormulaBox>
            Prediction = 1 if w₁x + w₂y + b ≥ 0, else 0
          </FormulaBox>
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          <svg viewBox="0 0 368 220" className="h-auto w-full" role="img" aria-label="Perceptron decision boundary">
            <defs>
              <clipPath id="perceptronClip">
                <rect x="34" y="18" width="300" height="170" />
              </clipPath>
            </defs>
            <rect x="8" y="8" width="352" height="204" rx="16" fill="#ffffff" stroke="#ebe5da" />
            {[-5, -2.5, 0, 2.5, 5].map((tick) => (
              <g key={`grid-x-${tick}`}>
                <line x1={px(tick)} x2={px(tick)} y1="18" y2="188" stroke={tick === 0 ? "#bdb5a8" : "#efebe3"} strokeWidth={tick === 0 ? 1.4 : 1} />
                <line x1="34" x2="334" y1={py(tick)} y2={py(tick)} stroke={tick === 0 ? "#bdb5a8" : "#efebe3"} strokeWidth={tick === 0 ? 1.4 : 1} />
              </g>
            ))}
            <g clipPath="url(#perceptronClip)">
              {boundary && (
                <line
                  x1={boundary.x1}
                  y1={boundary.y1}
                  x2={boundary.x2}
                  y2={boundary.y2}
                  stroke="#242722"
                  strokeWidth="2.5"
                  strokeDasharray="7 5"
                />
              )}
              {TRAINING_POINTS.map((point, index) => {
                const isClassOne = point.label === 1;
                const isCorrect = predictions[index] === point.label;
                return (
                  <g key={index}>
                    <circle
                      cx={px(point.x)}
                      cy={py(point.y)}
                      r="6.5"
                      fill={isClassOne ? "#4f7c78" : "#c07e6a"}
                      stroke={isCorrect ? "#ffffff" : "#242722"}
                      strokeWidth={isCorrect ? 2 : 2.5}
                    />
                    {!isCorrect && (
                      <circle cx={px(point.x)} cy={py(point.y)} r="10.5" fill="none" stroke="#b4533f" strokeWidth="1.4" />
                    )}
                  </g>
                );
              })}
            </g>
            <text x="334" y="204" textAnchor="end" fontSize="8" fill="#8a887f">feature x</text>
            <text x="42" y="27" fontSize="8" fill="#8a887f">feature y</text>
          </svg>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Stat label="Training accuracy" value={percent(accuracy, 0)} sub={`${correct} of ${TRAINING_POINTS.length} points`} accent={accent} />
            <Stat label="Epochs trained" value={`${epochs}`} sub="one pass through the data" accent={accent} />
            <Stat label="Status" value={accuracy === 1 ? "Separated" : "Learning"} accent={accent} />
          </div>
          <div className="mt-3">
            <MeterBar value={accuracy * 100} color={accent} />
          </div>
          <div className="mt-3 flex flex-wrap gap-3 text-xs text-[#77766f]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#4f7c78]" /> Class 1
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#c07e6a]" /> Class 0
            </span>
            <span>Ring = currently misclassified</span>
          </div>
          <div className="mt-3">
            <Note tone="sage">
              {accuracy === 1
                ? "All training points are correctly classified. The perceptron update rule only changes weights when a point is misclassified; on a linearly separable dataset it is guaranteed to converge."
                : "Try training a few more epochs, or adjust the learning rate. A larger learning rate takes bigger steps but can overshoot; if the classes cannot be separated by a straight line, a single perceptron will never reach 100%."}
            </Note>
          </div>
        </div>
      </div>
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Tokenisation and next-token prediction                           */
/* ------------------------------------------------------------------ */

type BigramCandidate = { token: string; logit: number };

const NO_CANDIDATES: BigramCandidate[] = [];

const BIGRAM_TABLE: Record<string, BigramCandidate[]> = {
  the: [
    { token: "cat", logit: 2.1 },
    { token: "mat", logit: 1.6 },
    { token: "student", logit: 1.0 },
    { token: "plant", logit: 0.8 },
  ],
  cat: [
    { token: "sat", logit: 2.4 },
    { token: "slept", logit: 1.2 },
    { token: "ran", logit: 0.9 },
  ],
  sat: [
    { token: "on", logit: 2.5 },
    { token: "near", logit: 1.1 },
    { token: "by", logit: 0.8 },
  ],
  on: [
    { token: "the", logit: 2.2 },
    { token: "a", logit: 1.0 },
    { token: "its", logit: 0.7 },
  ],
  a: [
    { token: "mat", logit: 1.9 },
    { token: "student", logit: 1.4 },
    { token: "plant", logit: 1.2 },
    { token: "fraction", logit: 0.9 },
  ],
  mat: [
    { token: "and", logit: 1.8 },
    { token: "in", logit: 1.3 },
    { token: "quietly", logit: 0.7 },
  ],
  photosynthesis: [
    { token: "converts", logit: 2.5 },
    { token: "uses", logit: 1.5 },
    { token: "occurs", logit: 1.0 },
  ],
  converts: [
    { token: "light", logit: 2.4 },
    { token: "carbon", logit: 1.4 },
    { token: "solar", logit: 1.1 },
  ],
  light: [
    { token: "energy", logit: 2.5 },
    { token: "and", logit: 1.0 },
  ],
  energy: [
    { token: "into", logit: 2.3 },
    { token: "to", logit: 1.4 },
    { token: "and", logit: 0.8 },
  ],
  into: [
    { token: "chemical", logit: 2.4 },
    { token: "glucose", logit: 1.7 },
    { token: "sugar", logit: 1.1 },
  ],
  chemical: [
    { token: "energy", logit: 2.5 },
    { token: "bonds", logit: 1.2 },
  ],
  fraction: [
    { token: "represents", logit: 2.4 },
    { token: "has", logit: 1.3 },
    { token: "shows", logit: 1.0 },
  ],
  represents: [
    { token: "part", logit: 2.4 },
    { token: "a", logit: 1.2 },
    { token: "the", logit: 1.1 },
  ],
  part: [
    { token: "of", logit: 2.5 },
    { token: "whole", logit: 1.5 },
  ],
  of: [
    { token: "a", logit: 1.8 },
    { token: "the", logit: 1.7 },
    { token: "one", logit: 0.8 },
  ],
  machine: [
    { token: "learning", logit: 2.5 },
    { token: "models", logit: 1.2 },
  ],
  learning: [
    { token: "learns", logit: 2.2 },
    { token: "uses", logit: 1.7 },
    { token: "models", logit: 1.2 },
  ],
  learns: [
    { token: "patterns", logit: 2.5 },
    { token: "from", logit: 1.7 },
  ],
  patterns: [
    { token: "from", logit: 2.4 },
    { token: "in", logit: 1.5 },
  ],
  from: [
    { token: "data", logit: 2.5 },
    { token: "examples", logit: 1.9 },
    { token: "experience", logit: 1.0 },
  ],
  data: [
    { token: "and", logit: 1.6 },
    { token: "to", logit: 1.2 },
    { token: "with", logit: 0.9 },
  ],
};

const PROMPTS = [
  { id: "cat", label: "The cat sat on the", text: "The cat sat on the" },
  { id: "photosynthesis", label: "Photosynthesis converts light energy into", text: "Photosynthesis converts light energy into" },
  { id: "fraction", label: "A fraction represents part of a", text: "A fraction represents part of a" },
  { id: "ml", label: "Machine learning learns patterns from", text: "Machine learning learns patterns from" },
];

function tokenise(text: string) {
  return text
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function tokenId(token: string) {
  let hash = 7;
  for (let index = 0; index < token.length; index += 1) {
    hash = (hash * 31 + token.charCodeAt(index)) % 10000;
  }
  return hash;
}

function softmax(candidates: BigramCandidate[], temperature: number) {
  if (candidates.length === 0) return [];
  const safeTemperature = Math.max(0.1, temperature);
  const exps = candidates.map((candidate) => Math.exp(candidate.logit / safeTemperature));
  const total = exps.reduce((sum, value) => sum + value, 0);
  return candidates.map((candidate, index) => ({
    token: candidate.token,
    probability: exps[index] / total,
  }));
}

function LanguageModelLab() {
  const [promptId, setPromptId] = useState("cat");
  const [temperature, setTemperature] = useState(0.8);
  const [generated, setGenerated] = useState<string[]>([]);

  const prompt = PROMPTS.find((item) => item.id === promptId) ?? PROMPTS[0];
  const baseTokens = useMemo(() => tokenise(prompt.text), [prompt]);
  const allTokens = [...baseTokens, ...generated];
  const contextWord = (allTokens[allTokens.length - 1] ?? "").toLowerCase().replace(/[^a-z']/g, "");
  const distribution = softmax(
    BIGRAM_TABLE[contextWord] ?? NO_CANDIDATES,
    temperature,
  );
  const topCandidate = distribution.length > 0 ? [...distribution].sort((x, y) => y.probability - x.probability)[0] : null;

  function changePrompt(id: string) {
    setPromptId(id);
    setGenerated([]);
  }

  function sampleNext() {
    if (distribution.length === 0 || generated.length >= 8) return;
    let pick = Math.random();
    let chosen = distribution[distribution.length - 1].token;
    for (const item of distribution) {
      pick -= item.probability;
      if (pick <= 0) {
        chosen = item.token;
        break;
      }
    }
    setGenerated((old) => [...old, chosen]);
  }

  return (
    <SimCard
      title="Tokenisation and next-token prediction"
      subtitle="Language models turn text into tokens and predict a probability distribution for the next token. Explore a mini hand-built bigram model and see how temperature changes the distribution."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-3">
          <SelectControl
            label="Starting prompt"
            value={promptId}
            onChange={changePrompt}
            options={PROMPTS.map((item) => ({ value: item.id, label: item.text + " …" }))}
          />
          <Control
            label="Temperature"
            value={temperature}
            display={`T = ${temperature.toFixed(1)}`}
            min={0.2}
            max={1.5}
            step={0.1}
            onChange={setTemperature}
            accent={accent}
            hint="Low temperature sharpens probabilities (more predictable); high temperature flattens them (more varied)."
          />
          <div className="rounded-2xl border border-[#eee9df] bg-[#fbfaf7] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8a887f]">Tokens so far</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {allTokens.map((token, index) => (
                <span
                  key={`${token}-${index}`}
                  className={`inline-flex flex-col rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                    index < baseTokens.length
                      ? "border border-[#dfe4e3] bg-white text-[#3b4d4b]"
                      : "bg-[#dcebe9] text-[#2c5652]"
                  }`}
                  title={`Token ID ${tokenId(token)}`}
                >
                  {token}
                  <span className="text-[9px] font-normal opacity-60">#{tokenId(token)}</span>
                </span>
              ))}
            </div>
            <p className="mt-3 text-xs leading-5 text-[#77766f]">
              Green tokens were sampled by the model. Real tokenisers split words into subword pieces, so IDs and token counts differ from this simplified word-level demo.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={distribution.length === 0 || generated.length >= 8}
              onClick={sampleNext}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
              style={{ backgroundColor: accent }}
            >
              <Sparkles size={14} /> Sample next token
            </button>
            <button
              type="button"
              onClick={() => setGenerated([])}
              className="inline-flex items-center gap-2 rounded-xl border border-[#e3ded3] bg-white px-4 py-2.5 text-xs font-semibold text-[#55564f]"
            >
              <RotateCcw size={13} /> Reset continuation
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8a887f]">
            P(next token | “{contextWord || "…"}”)
          </p>
          {distribution.length === 0 ? (
            <div className="mt-4">
              <Note tone="rose">
                This mini model has no bigram entry after “{contextWord || "your prompt"}”. Try a preset prompt or reset the continuation.
              </Note>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {distribution.map((item) => (
                <div key={item.token}>
                  <div className="flex items-center justify-between text-xs text-[#55564f]">
                    <span className="font-semibold">{item.token}</span>
                    <span className="font-mono tabular-nums">{(item.probability * 100).toFixed(1)}%</span>
                  </div>
                  <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-[#eeeae2]">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${item.probability * 100}%`, backgroundColor: accent }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Stat label="Context token" value={contextWord || "—"} accent={accent} />
            <Stat
              label="Most likely next"
              value={topCandidate ? `${topCandidate.token} (${(topCandidate.probability * 100).toFixed(0)}%)` : "—"}
              accent={accent}
            />
          </div>
          <div className="mt-3">
            <Note tone="sage">
              This is a tiny hand-crafted bigram table, not a large language model. Real LLMs use attention over long contexts and learn probabilities from huge text corpora. Temperature rescales logits before softmax: at T → 0 the top token dominates; higher T lets less likely tokens be sampled more often.
            </Note>
          </div>
        </div>
      </div>
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Confusion matrix and fairness explorer                           */
/* ------------------------------------------------------------------ */

function ConfusionMatrixPanel() {
  const [tp, setTp] = useState(60);
  const [fp, setFp] = useState(20);
  const [fn, setFn] = useState(15);
  const [tn, setTn] = useState(105);

  const total = tp + fp + fn + tn;
  const accuracy = total > 0 ? (tp + tn) / total : NaN;
  const precision = tp + fp > 0 ? tp / (tp + fp) : NaN;
  const recall = tp + fn > 0 ? tp / (tp + fn) : NaN;
  const specificity = tn + fp > 0 ? tn / (tn + fp) : NaN;
  const f1 = Number.isFinite(precision) && Number.isFinite(recall) && precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : NaN;

  return (
    <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="space-y-3">
        <Control label="True positives (TP)" value={tp} display={`${tp}`} min={0} max={200} step={5} onChange={setTp} accent={accent} />
        <Control label="False positives (FP)" value={fp} display={`${fp}`} min={0} max={200} step={5} onChange={setFp} accent={accent} />
        <Control label="False negatives (FN)" value={fn} display={`${fn}`} min={0} max={200} step={5} onChange={setFn} accent={accent} />
        <Control label="True negatives (TN)" value={tn} display={`${tn}`} min={0} max={200} step={5} onChange={setTn} accent={accent} />
        <FormulaBox>
          Accuracy = (TP + TN) ÷ total · Precision = TP ÷ (TP + FP) · Recall = TP ÷ (TP + FN)
        </FormulaBox>
      </div>

      <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8a887f]">Confusion matrix · total {total} cases</p>
        <div className="mt-3 grid grid-cols-[86px_1fr_1fr] gap-2 text-center text-xs">
          <div />
          <div className="rounded-lg bg-[#f0ece4] px-2 py-1.5 font-semibold text-[#6f6b62]">Predicted positive</div>
          <div className="rounded-lg bg-[#f0ece4] px-2 py-1.5 font-semibold text-[#6f6b62]">Predicted negative</div>
          <div className="flex items-center justify-center rounded-lg bg-[#f0ece4] px-2 py-1.5 font-semibold text-[#6f6b62]">Actual positive</div>
          <div className="rounded-xl border border-[#cfe0dc] bg-[#e7f2ef] p-3">
            <p className="text-lg font-bold text-[#2f625c]">{tp}</p>
            <p className="text-[10px] uppercase tracking-wider text-[#5b7d78]">True positive</p>
          </div>
          <div className="rounded-xl border border-[#efd6cf] bg-[#fbefeb] p-3">
            <p className="text-lg font-bold text-[#9a5543]">{fn}</p>
            <p className="text-[10px] uppercase tracking-wider text-[#a37568]">False negative</p>
          </div>
          <div className="flex items-center justify-center rounded-lg bg-[#f0ece4] px-2 py-1.5 font-semibold text-[#6f6b62]">Actual negative</div>
          <div className="rounded-xl border border-[#efd6cf] bg-[#fbefeb] p-3">
            <p className="text-lg font-bold text-[#9a5543]">{fp}</p>
            <p className="text-[10px] uppercase tracking-wider text-[#a37568]">False positive</p>
          </div>
          <div className="rounded-xl border border-[#cfe0dc] bg-[#e7f2ef] p-3">
            <p className="text-lg font-bold text-[#2f625c]">{tn}</p>
            <p className="text-[10px] uppercase tracking-wider text-[#5b7d78]">True negative</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <Stat label="Accuracy" value={percent(accuracy)} accent={accent} />
          <Stat label="Precision" value={percent(precision)} accent={accent} />
          <Stat label="Recall" value={percent(recall)} accent={accent} />
          <Stat label="Specificity" value={percent(specificity)} accent={accent} />
          <Stat label="F1 score" value={round(f1, 3)} accent={accent} />
          <Stat label="Total cases" value={`${total}`} accent={accent} />
        </div>
        <div className="mt-3">
          <Note tone="sage">
            {!Number.isFinite(accuracy)
              ? "Add some cases to compute metrics."
              : !Number.isFinite(precision)
                ? "There are no predicted positives, so precision is undefined. The model never raises an alarm."
                : !Number.isFinite(recall)
                  ? "There are no actual positives, so recall is undefined in this dataset."
                  : recall < 0.7 && accuracy > 0.85
                    ? "Notice that accuracy can look high while recall is low: many real positive cases are being missed. Always inspect the confusion matrix and choose metrics that reflect the cost of each error."
                    : fp > tp
                      ? "There are more false positives than true positives, so precision is low. Many alarms are false—tighten the threshold or improve the features."
                      : "The choice of threshold trades precision against recall. Lowering the threshold usually finds more positives (higher recall) but creates more false alarms (lower precision)."}
          </Note>
        </div>
      </div>
    </div>
  );
}

function FairnessPanel() {
  const [sizeA, setSizeA] = useState(800);
  const [recallA, setRecallA] = useState(92);
  const [sizeB, setSizeB] = useState(200);
  const [recallB, setRecallB] = useState(65);

  const ra = recallA / 100;
  const rb = recallB / 100;
  const total = sizeA + sizeB;
  const overall = (sizeA * ra + sizeB * rb) / total;
  const gap = Math.abs(ra - rb);
  const missedA = sizeA * (1 - ra);
  const missedB = sizeB * (1 - rb);

  return (
    <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <Control label="Group A · people tested" value={sizeA} display={`${sizeA}`} min={100} max={1000} step={50} onChange={setSizeA} accent={accent} />
          <Control label="Group A · recall" value={recallA} display={`${recallA}%`} min={20} max={100} step={1} onChange={setRecallA} accent={accent} />
          <Control label="Group B · people tested" value={sizeB} display={`${sizeB}`} min={100} max={1000} step={50} onChange={setSizeB} accent={accent} />
          <Control label="Group B · recall" value={recallB} display={`${recallB}%`} min={20} max={100} step={1} onChange={setRecallB} accent={accent} />
        </div>
        <FormulaBox>
          Overall recall = (n_A · recall_A + n_B · recall_B) ÷ (n_A + n_B) = {percent(overall)}
        </FormulaBox>
      </div>

      <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8a887f]">Recall by group</p>
        <div className="mt-4 space-y-4">
          {[
            { name: "Group A", size: sizeA, recall: recallA, color: "#4f7c78" },
            { name: "Group B", size: sizeB, recall: recallB, color: "#b9755f" },
          ].map((group) => (
            <div key={group.name}>
              <div className="flex items-center justify-between text-xs text-[#55564f]">
                <span className="font-semibold">{group.name} · n = {group.size}</span>
                <span className="font-mono">{group.recall}%</span>
              </div>
              <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-[#eeeae2]">
                <div className="h-full rounded-full transition-all" style={{ width: `${group.recall}%`, backgroundColor: group.color }} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="Overall recall" value={percent(overall)} accent={accent} />
          <Stat label="Recall gap" value={`${(gap * 100).toFixed(1)} pp`} accent={gap > 0.05 ? "#b4533f" : accent} />
          <Stat label="Missed in A" value={`${missedA.toFixed(0)}`} accent={accent} />
          <Stat label="Missed in B" value={`${missedB.toFixed(0)}`} accent={accent} />
        </div>

        <div className="mt-3 space-y-2">
          {gap > 0.05 && (
            <Note tone="rose">
              The recall gap is {(gap * 100).toFixed(1)} percentage points. A single overall recall of {percent(overall)} hides this disparity, especially when one group is much larger. Investigate data representation, labels and thresholds, and report metrics for each group.
            </Note>
          )}
          {gap <= 0.05 && (
            <Note tone="sage">
              Recall is similar across the two groups in this simplified comparison (gap {(gap * 100).toFixed(1)} percentage points). Fairness is broader than one metric: also check precision, calibration, error rates and how the system is actually used.
            </Note>
          )}
        </div>
        <p className="mt-3 text-xs leading-6 text-[#6d6d65]">
          Try making Group A much larger than Group B while keeping recall lower for B. The overall score stays close to A because A dominates the total, which is why group-level evaluation matters.
        </p>
      </div>
    </div>
  );
}

function FairnessLab() {
  const [mode, setMode] = useState<"matrix" | "fairness">("matrix");
  return (
    <SimCard
      title="Confusion matrix and fairness evaluator"
      subtitle="Go beyond a single accuracy score. Inspect precision, recall and error types in a confusion matrix, then compare recall across two groups to see how overall metrics can hide unequal performance."
      accent={accent}
    >
      <div className="mb-5 max-w-md">
        <SelectControl
          label="Evaluation mode"
          value={mode}
          onChange={(value) => setMode(value as "matrix" | "fairness")}
          options={[
            { value: "matrix", label: "Confusion matrix and metrics" },
            { value: "fairness", label: "Fairness across two groups" },
          ]}
        />
      </div>
      {mode === "matrix" ? <ConfusionMatrixPanel /> : <FairnessPanel />}
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Convolution filter lab                                           */
/* ------------------------------------------------------------------ */

type PatternId = "vertical" | "horizontal" | "diagonal" | "blob";
type KernelId = "vertical" | "horizontal" | "blur" | "sharpen";

const KERNELS: Record<KernelId, { label: string; values: number[][] }> = {
  vertical: { label: "Vertical edge detector", values: [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]] },
  horizontal: { label: "Horizontal edge detector", values: [[-1, -2, -1], [0, 0, 0], [1, 2, 1]] },
  blur: { label: "Box blur", values: [[1 / 9, 1 / 9, 1 / 9], [1 / 9, 1 / 9, 1 / 9], [1 / 9, 1 / 9, 1 / 9]] },
  sharpen: { label: "Sharpen", values: [[0, -1, 0], [-1, 5, -1], [0, -1, 0]] },
};

const GRID_INDICES = [0, 1, 2, 3, 4, 5, 6];

const PATTERNS: Record<PatternId, { label: string; build: () => number[][] }> = {
  vertical: {
    label: "Vertical edge",
    build: () =>
      GRID_INDICES.map(() =>
        GRID_INDICES.map((c) => (c < 3 ? 0.15 : 0.85)),
      ),
  },
  horizontal: {
    label: "Horizontal edge",
    build: () =>
      GRID_INDICES.map((r) =>
        GRID_INDICES.map(() => (r < 3 ? 0.15 : 0.85)),
      ),
  },
  diagonal: {
    label: "Diagonal boundary",
    build: () =>
      GRID_INDICES.map((r) =>
        GRID_INDICES.map((c) => (c > r + 0.5 ? 0.85 : 0.15)),
      ),
  },
  blob: {
    label: "Bright blob",
    build: () =>
      GRID_INDICES.map((r) =>
        GRID_INDICES.map((c) =>
          Math.exp(-((r - 3) ** 2 + (c - 3) ** 2) / 3.2),
        ),
      ),
  },
};

function inputColor(value: number) {
  const x = Math.max(0, Math.min(1, value));
  const channel = Math.round(24 + x * 220);
  return `rgb(${channel}, ${channel - 4}, ${channel - 10})`;
}

function outputColor(value: number, maxAbs: number) {
  const scaled = maxAbs > 0 ? Math.max(-1, Math.min(1, value / maxAbs)) : 0;
  if (scaled >= 0) return `rgba(79, 124, 120, ${0.08 + scaled * 0.78})`;
  return `rgba(185, 117, 95, ${0.08 + Math.abs(scaled) * 0.78})`;
}

function ConvolutionLab() {
  const [patternId, setPatternId] = useState<PatternId>("vertical");
  const [kernelId, setKernelId] = useState<KernelId>("vertical");

  const input = useMemo(() => PATTERNS[patternId].build(), [patternId]);
  const kernel = KERNELS[kernelId].values;

  const output = useMemo(() => {
    const size = input.length - 2;
    const values: number[][] = [];
    for (let r = 0; r < size; r += 1) {
      const row: number[] = [];
      for (let c = 0; c < size; c += 1) {
        let sum = 0;
        for (let i = 0; i < 3; i += 1) {
          for (let j = 0; j < 3; j += 1) {
            sum += input[r + i][c + j] * kernel[i][j];
          }
        }
        row.push(sum);
      }
      values.push(row);
    }
    return values;
  }, [input, kernel]);

  const maxAbs = useMemo(() => {
    let max = 0;
    for (const row of output) for (const value of row) max = Math.max(max, Math.abs(value));
    return max;
  }, [output]);

  const peak = useMemo(() => {
    let best = { r: 0, c: 0, value: 0 };
    output.forEach((row, r) =>
      row.forEach((value, c) => {
        if (Math.abs(value) > Math.abs(best.value)) best = { r, c, value };
      })
    );
    return best;
  }, [output]);

  return (
    <SimCard
      title="Convolution filter lab"
      subtitle="A convolution slides a small kernel across an image and computes weighted sums at every position. Choose a simple input pattern and a filter to see how edge detectors and blur filters transform the pixels."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.75fr_1.25fr]">
        <div className="space-y-3">
          <SelectControl
            label="Input image pattern (7 × 7 pixels)"
            value={patternId}
            onChange={(value) => setPatternId(value as PatternId)}
            options={(Object.keys(PATTERNS) as PatternId[]).map((id) => ({ value: id, label: PATTERNS[id].label }))}
          />
          <SelectControl
            label="3 × 3 convolution kernel"
            value={kernelId}
            onChange={(value) => setKernelId(value as KernelId)}
            options={(Object.keys(KERNELS) as KernelId[]).map((id) => ({ value: id, label: KERNELS[id].label }))}
          />
          <div className="rounded-2xl border border-[#eee9df] bg-[#fbfaf7] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8a887f]">Kernel weights</p>
            <div className="mt-3 grid w-fit grid-cols-3 gap-1.5">
              {kernel.flat().map((value, index) => (
                <span
                  key={index}
                  className="flex h-11 w-12 items-center justify-center rounded-lg border border-[#e5ddd0] bg-white font-mono text-xs font-semibold text-[#4c4e47]"
                >
                  {Number.isInteger(value) ? value : value.toFixed(2)}
                </span>
              ))}
            </div>
            <p className="mt-3 text-xs leading-5 text-[#77766f]">
              Kernel sum = {round(kernel.flat().reduce((sum, value) => sum + value, 0), 2)}. Edge detectors sum to 0, so flat regions give zero; blur kernels preserve average brightness.
            </p>
          </div>
          <FormulaBox>
            G[r, c] = Σᵢ Σⱼ I[r + i, c + j] × K[i, j]
          </FormulaBox>
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Output size" value="5 × 5" sub="valid convolution (no padding)" accent={accent} />
            <Stat label="Peak response" value={round(peak.value, 2)} sub={`at row ${peak.r + 1}, col ${peak.c + 1}`} accent={accent} />
          </div>
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8a887f]">Input · 7 × 7</p>
              <div className="mt-3 grid grid-cols-7 gap-1">
                {input.flat().map((value, index) => (
                  <div
                    key={index}
                    className="flex aspect-square items-center justify-center rounded-md border border-black/10 text-[9px] font-semibold"
                    style={{
                      backgroundColor: inputColor(value),
                      color: value > 0.55 ? "#1f211e" : "#f4f1eb",
                    }}
                    title={`Pixel value ${value.toFixed(2)}`}
                  >
                    {value.toFixed(2)}
                  </div>
                ))}
              </div>
              <p className="mt-2 text-[11px] leading-5 text-[#77766f]">
                Dark pixels ≈ 0.15, bright pixels ≈ 0.85. Hover a pixel to read its value.
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8a887f]">Feature map · 5 × 5</p>
              <div className="mt-3 grid grid-cols-5 gap-1">
                {output.flat().map((value, index) => (
                  <div
                    key={index}
                    className="flex aspect-square items-center justify-center rounded-md border border-black/10 font-mono text-[10px] font-semibold text-[#25302e]"
                    style={{ backgroundColor: outputColor(value, maxAbs) }}
                    title={`Output value ${value.toFixed(3)}`}
                  >
                    {value.toFixed(2)}
                  </div>
                ))}
              </div>
              <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-[#77766f]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#4f7c78]/70" /> Positive response
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#b9755f]/70" /> Negative response
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <Note tone="sage">
              {kernelId === "vertical"
                ? patternId === "vertical"
                  ? "The vertical edge detector responds strongly along the vertical boundary, producing a bright column in the feature map. A horizontal edge would give little response here."
                  : "This kernel responds to left–right changes in brightness. If the pattern has no vertical boundary, the feature map stays relatively quiet."
                : kernelId === "horizontal"
                  ? patternId === "horizontal"
                    ? "The horizontal edge detector reacts strongly to the horizontal boundary, creating a bright band in the feature map."
                    : "This kernel responds to top–bottom changes in brightness. Compare its feature map with the vertical edge detector on the same input."
                  : kernelId === "blur"
                    ? "The box blur replaces each pixel with the average of its 3 × 3 neighbourhood. Sharp boundaries become softer and the output values vary over a narrower range."
                    : "The sharpen kernel boosts the centre pixel and subtracts its neighbours. Flat areas stay nearly unchanged while edges and fine detail are amplified."}
            </Note>
          </div>
          <p className="mt-3 text-xs leading-6 text-[#6d6d65]">
            In a convolutional neural network, filters are not hand-designed: their kernel weights are learned from data. Early layers tend to learn edge-like filters, while deeper layers combine them into textures, parts and objects.
          </p>
        </div>
      </div>
    </SimCard>
  );
}

type AiSimulationId = (typeof SIMULATION_CATALOG)["ai"][number]["id"];

const SIMULATION_CONTENT: Record<
  AiSimulationId,
  { icon: LucideIcon; element: ReactNode }
> = {
  neuron: { icon: BrainCircuit, element: <NeuronLab /> },
  classifier: { icon: Network, element: <PerceptronTrainer /> },
  nlp: { icon: MessageSquareText, element: <LanguageModelLab /> },
  fairness: { icon: Scale, element: <FairnessLab /> },
  vision: { icon: Scan, element: <ConvolutionLab /> },
  dataset: { icon: Network, element: <DatasetLab /> },
  "ml-playground": { icon: Sparkles, element: <MlPlaygroundLab /> },
  experiments: { icon: Scale, element: <ExperimentsLab /> },
};

export default function AiSimulations({
  selectedSimulationId,
  onSimulationSelect,
}: SimulationSelectionProps) {
  const items: SimulationItem[] = SIMULATION_CATALOG.ai.map((simulation) => ({
    ...simulation,
    ...SIMULATION_CONTENT[simulation.id],
  }));

  return (
    <SimulationWorkbench
      items={items}
      accent={accent}
      activeId={selectedSimulationId}
      onActiveChange={onSimulationSelect}
    />
  );
}
