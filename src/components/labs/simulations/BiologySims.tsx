"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  Droplets,
  Leaf,
  GitBranch,
  TrendingUp,
  Dna,
  Network,
  type LucideIcon,
} from "lucide-react";
import {
  SIMULATION_CATALOG,
} from "@/data/labs/simulationCatalog";
import SimulationWorkbench, {
  type SimulationItem,
  type SimulationSelectionProps,
} from "../SimulationWorkbench";
import { Control, FormulaBox, MeterBar, Note, SelectControl, SimCard, Stat } from "./SimUI";
import { ClassificationKeyLab } from "./BiologyTopicLabs";
import {
  BodyExplorerLab,
  CellDivisionLab,
  DnaLab,
  EcosystemLab,
} from "./BiologyExtraLabs";

const accent = "#5f7c5d";

function OsmosisSim() {
  const [cellType, setCellType] = useState<"animal" | "plant">("animal");
  const [external, setExternal] = useState(70);
  const [time, setTime] = useState(6);
  const inside = 40;

  const waterPotentialDifference = inside - external; // positive: water enters
  const progress = Math.min(1, time / 5);
  const effect = Math.max(-1, Math.min(1, (waterPotentialDifference / 50) * progress));

  const solutionType =
    Math.abs(waterPotentialDifference) <= 4
      ? "Isotonic"
      : waterPotentialDifference > 0
        ? "Hypotonic"
        : "Hypertonic";

  let stateLabel = "Normal";
  let stateDetail = "Water enters and leaves at equal rates; cell volume is stable.";

  if (cellType === "animal") {
    if (solutionType === "Hypotonic") {
      if (effect > 0.55) {
        stateLabel = "Lysed (burst)";
        stateDetail = "Too much water entered; the animal cell membrane ruptured because there is no cell wall.";
      } else {
        stateLabel = "Swelled";
        stateDetail = "Water enters by osmosis; the animal cell expands and may burst if the gradient is large.";
      }
    } else if (solutionType === "Hypertonic") {
      stateLabel = "Shrivelled (crenated)";
      stateDetail = "Water leaves by osmosis; the cell shrinks and becomes crinkled.";
    } else {
      stateLabel = "Stable";
    }
  } else {
    if (solutionType === "Hypotonic") {
      stateLabel = effect > 0.25 ? "Turgid" : "Slightly swollen";
      stateDetail = "Water enters the vacuole; the rigid cellulose cell wall stops the cell bursting and provides support.";
    } else if (solutionType === "Hypertonic") {
      stateLabel = effect < -0.25 ? "Plasmolysed" : "Starting to plasmolyse";
      stateDetail = "Water leaves the vacuole; the cell membrane pulls away from the cell wall.";
    } else {
      stateLabel = "Flaccid";
      stateDetail = "No net water movement; the cell is not fully turgid.";
    }
  }

  const animalRadius = Math.max(34, 68 + effect * 24);
  const lysed = cellType === "animal" && solutionType === "Hypotonic" && effect > 0.55;

  return (
    <SimCard
      title="Osmosis and cell water balance"
      subtitle="Place an animal or plant cell in a solution and observe how water moves across the selectively permeable membrane. Adjust concentration and time to see turgid, plasmolysed, shrivelled or lysed states."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-3">
          <SelectControl
            label="Cell type"
            value={cellType}
            onChange={(value) => setCellType(value as "animal" | "plant")}
            options={[
              { value: "animal", label: "Animal cell (no cell wall)" },
              { value: "plant", label: "Plant cell (cellulose cell wall)" },
            ]}
          />
          <Control
            label="External solute concentration"
            value={external}
            display={`${external} units`}
            min={0}
            max={100}
            step={1}
            onChange={setExternal}
            accent={accent}
            hint="Inside the cell: 40 units. Lower outside = higher water potential outside."
          />
          <Control
            label="Time in solution"
            value={time}
            display={`${time} min`}
            min={0}
            max={10}
            step={1}
            onChange={setTime}
            accent={accent}
          />
          <FormulaBox>
            Net water movement: low solute (high water potential) → high solute (low water potential)
          </FormulaBox>
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          <svg viewBox="0 0 360 250" className="h-auto w-full" role="img" aria-label="Osmosis cell diagram">
            <defs>
              <radialGradient id="cellGrad" cx="40%" cy="35%" r="70%">
                <stop offset="0%" stopColor="#f6fbf4" />
                <stop offset="100%" stopColor={cellType === "plant" ? "#a9c4a4" : "#e6b7a8"} />
              </radialGradient>
            </defs>
            <rect x="10" y="10" width="340" height="230" rx="18" fill="#eef3ec" stroke="#dfe8dc" />
            <text x="24" y="34" fontSize="11" fill="#6f7b6b" fontWeight="600">
              SOLUTION · {solutionType.toUpperCase()}
            </text>

            {Array.from({ length: 20 }).map((_, index) => {
              const x = 28 + ((index * 53) % 310);
              const y = 55 + ((index * 37) % 165);
              const size = 2.4 + ((index * 7) % 3);
              return <circle key={index} cx={x} cy={y} r={size} fill="#c7b48d" opacity={0.25 + external / 220} />;
            })}

            {cellType === "animal" ? (
              <g>
                <circle
                  cx="180"
                  cy="135"
                  r={animalRadius}
                  fill="url(#cellGrad)"
                  stroke={lysed ? "#b46a5d" : "#8aa585"}
                  strokeWidth="3"
                  strokeDasharray={lysed ? "7 6" : undefined}
                />
                <circle cx="158" cy="118" r="18" fill="#a98bb5" opacity="0.75" />
                <circle cx="158" cy="118" r="7" fill="#7f648c" opacity="0.8" />
                {!lysed && (
                  <>
                    <ellipse cx="205" cy="150" rx="17" ry="9" fill="#d18a54" opacity="0.8" transform="rotate(-25 205 150)" />
                    <ellipse cx="190" cy="102" rx="13" ry="7" fill="#d18a54" opacity="0.65" transform="rotate(20 190 102)" />
                  </>
                )}
                {lysed && (
                  <>
                    <path d="M140 105 L110 78 M220 105 L250 78 M140 165 L108 192 M222 165 L254 192" stroke="#b46a5d" strokeWidth="2.5" strokeLinecap="round" />
                    <text x="180" y="140" textAnchor="middle" fontSize="12" fill="#7f4338" fontWeight="700">
                      MEMBRANE RUPTURED
                    </text>
                  </>
                )}
                {solutionType === "Hypotonic" && !lysed && (
                  <g stroke="#5f7c5d" strokeWidth="2" fill="none">
                    <path d="M40 135 H78 M48 122 L80 132 M48 148 L80 138" markerEnd="url(#arrowGreen)" />
                    <path d="M282 135 H320 M312 122 L280 132 M312 148 L280 138" markerEnd="url(#arrowGreen)" />
                  </g>
                )}
                {solutionType === "Hypertonic" && (
                  <g stroke="#9a7a4c" strokeWidth="2" fill="none">
                    <path d="M82 135 H44 M52 122 L84 132 M52 148 L84 138" />
                    <path d="M278 135 H316 M308 122 L276 132 M308 148 L276 138" />
                  </g>
                )}
              </g>
            ) : (
              <g>
                <rect x="95" y="62" width="170" height="146" rx="18" fill="#f7f4e9" stroke="#9c8760" strokeWidth="5" />
                <rect
                  x={95 + 8 + Math.max(0, -effect) * 26}
                  y={62 + 8 + Math.max(0, -effect) * 22}
                  width={170 - 16 - Math.max(0, -effect) * 52}
                  height={146 - 16 - Math.max(0, -effect) * 44}
                  rx="22"
                  fill="url(#cellGrad)"
                  stroke="#7f9b7b"
                  strokeWidth="2.5"
                />
                <ellipse
                  cx="180"
                  cy="150"
                  rx={42 + Math.max(-0.2, effect) * 12}
                  ry={34 + Math.max(-0.2, effect) * 10}
                  fill="#c3d8cf"
                  opacity="0.75"
                  stroke="#8eb0a4"
                />
                <ellipse cx="180" cy="150" rx="15" ry="12" fill="#8fa7be" opacity="0.8" />
                <circle cx="148" cy="96" r="8" fill="#6f9c69" opacity="0.8" />
                <circle cx="212" cy="106" r="7" fill="#6f9c69" opacity="0.75" />
                {solutionType === "Hypotonic" && (
                  <text x="180" y="232" textAnchor="middle" fontSize="11" fill="#4c6348" fontWeight="700">
                    TURGID · cell wall resists bursting
                  </text>
                )}
                {solutionType === "Hypertonic" && (
                  <text x="180" y="232" textAnchor="middle" fontSize="11" fill="#7f5d35" fontWeight="700">
                    PLASMOLYSIS · membrane pulls away from wall
                  </text>
                )}
                {solutionType === "Isotonic" && (
                  <text x="180" y="232" textAnchor="middle" fontSize="11" fill="#6c6f65" fontWeight="700">
                    FLACCID · no net water movement
                  </text>
                )}
              </g>
            )}
          </svg>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Stat label="Solution" value={solutionType} accent={accent} />
            <Stat label="Cell state" value={stateLabel} accent={accent} />
            <Stat
              label="Water movement"
              value={
                solutionType === "Isotonic"
                  ? "Balanced"
                  : waterPotentialDifference > 0
                    ? "Into cell"
                    : "Out of cell"
              }
              accent={accent}
            />
          </div>
          <div className="mt-3">
            <Note tone="sage">{stateDetail}</Note>
          </div>
        </div>
      </div>
    </SimCard>
  );
}

function PhotosynthesisSim() {
  const [light, setLight] = useState(70);
  const [co2, setCo2] = useState(60);
  const [temperature, setTemperature] = useState(28);

  const tempFactor = useMemo(() => {
    if (temperature <= 30) return Math.max(0, 0.25 + 0.75 * (temperature / 30));
    return Math.max(0, 1 - (temperature - 30) / 18);
  }, [temperature]);

  const lightFactor = light / 100;
  const co2Factor = co2 / 100;
  const rate = Math.round(Math.min(lightFactor, co2Factor, tempFactor) * 100);

  const limiting =
    rate === 0
      ? "No photosynthesis"
      : tempFactor <= lightFactor && tempFactor <= co2Factor
        ? "Temperature"
        : lightFactor <= co2Factor
          ? "Light intensity"
          : "Carbon dioxide";

  const bubbleCount = Math.round(rate / 9);

  return (
    <SimCard
      title="Limiting factors of photosynthesis"
      subtitle="Change light intensity, carbon dioxide concentration and temperature to see how the relative rate of photosynthesis responds. Watch for the limiting factor!"
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-3">
          <Control label="Light intensity" value={light} display={`${light}%`} min={0} max={100} onChange={setLight} accent={accent} />
          <Control label="Carbon dioxide concentration" value={co2} display={`${co2}%`} min={0} max={100} onChange={setCo2} accent={accent} />
          <Control label="Temperature" value={temperature} display={`${temperature}°C`} min={5} max={45} onChange={setTemperature} accent={accent} hint="Enzymes work best near 30°C in this simplified model and denature at high temperature." />
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          <svg viewBox="0 0 360 260" className="h-auto w-full" role="img" aria-label="Photosynthesis virtual experiment">
            <rect x="10" y="10" width="340" height="240" rx="18" fill="#f2f6ef" stroke="#dfe8dc" />
            <circle cx="62" cy="58" r="24" fill="#e8c97d" opacity={0.35 + lightFactor * 0.6} />
            {Array.from({ length: 8 }).map((_, index) => {
              const angle = (index / 8) * Math.PI * 2;
              return (
                <line
                  key={index}
                  x1={62 + Math.cos(angle) * 30}
                  y1={58 + Math.sin(angle) * 30}
                  x2={62 + Math.cos(angle) * (40 + lightFactor * 10)}
                  y2={58 + Math.sin(angle) * (40 + lightFactor * 10)}
                  stroke="#d8b463"
                  strokeWidth="2"
                  opacity={0.2 + lightFactor * 0.7}
                />
              );
            })}
            <text x="62" y="104" textAnchor="middle" fontSize="10" fill="#91825d" fontWeight="600">
              LIGHT {light}%
            </text>

            {/* Beaker and plant */}
            <path d="M150 96 H278 V206 Q278 226 258 226 H170 Q150 226 150 206 Z" fill="#e6f1f4" stroke="#9db9bf" strokeWidth="2.5" opacity="0.9" />
            <path d="M150 150 H278 V206 Q278 226 258 226 H170 Q150 226 150 206 Z" fill="#cfe4e9" opacity="0.65" />
            <path d="M214 214 V140" stroke="#5d7d52" strokeWidth="4" strokeLinecap="round" />
            <path d="M214 160 C188 152 178 132 180 120 C198 124 210 140 214 160 Z" fill="#7fa373" />
            <path d="M214 150 C240 140 252 122 250 108 C232 114 220 130 214 150 Z" fill="#6b9161" />
            <path d="M214 180 C194 176 184 162 186 152 C200 156 210 168 214 180 Z" fill="#8cb17f" />

            {/* Rising oxygen bubbles */}
            {Array.from({ length: bubbleCount }).map((_, index) => {
              const x = 170 + ((index * 29) % 96);
              const r = 3 + (index % 3);
              return (
                <circle
                  key={index}
                  cx={x}
                  cy={204 - ((index * 37) % 120)}
                  r={r}
                  fill="none"
                  stroke="#78a9b6"
                  strokeWidth="1.6"
                  opacity="0.75"
                />
              );
            })}

            <text x="128" y="232" textAnchor="middle" fontSize="10" fill="#6d7d7f" fontWeight="600">
              CO₂ {co2}%
            </text>
            <rect x="286" y="70" width="12" height="130" rx="6" fill="#ece7dc" stroke="#d6cfc0" />
            <rect x="286" y={200 - rate * 1.3} width="12" height={rate * 1.3} rx="6" fill={accent} />
            <text x="292" y="58" textAnchor="middle" fontSize="10" fill="#5c6f59" fontWeight="700">
              {rate}%
            </text>
          </svg>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Stat label="Relative rate" value={`${rate}%`} accent={accent} />
            <Stat label="Limiting factor" value={limiting} accent={accent} />
            <Stat label="Temperature" value={`${temperature}°C`} accent={accent} />
          </div>
          <div className="mt-4">
            <MeterBar value={rate} color={accent} />
            <p className="mt-2 text-xs leading-6 text-[#6d6d65]">
              {temperature > 40
                ? "High temperature is denaturing enzymes, so the rate falls despite plenty of light and CO₂."
                : rate === 100
                  ? "At this point none of the three factors is limiting in this model."
                  : `The rate is currently limited mainly by ${limiting.toLowerCase()}. Increasing that factor should raise the rate until another factor becomes limiting.`}
            </p>
          </div>
        </div>
      </div>
    </SimCard>
  );
}

function PunnettSim() {
  const [parent1, setParent1] = useState("Tt");
  const [parent2, setParent2] = useState("Tt");
  const [sample, setSample] = useState<("TT" | "Tt" | "tt")[]>([]);

  const gametes = (genotype: string) => {
    if (genotype === "TT") return ["T", "T"];
    if (genotype === "tt") return ["t", "t"];
    return ["T", "t"];
  };

  const g1 = gametes(parent1);
  const g2 = gametes(parent2);

  const grid = useMemo(() => {
    const rows: string[][] = [];
    for (let row = 0; row < 2; row += 1) {
      for (let col = 0; col < 2; col += 1) {
        if (!rows[row]) rows[row] = [];
        rows[row][col] = [g1[row], g2[col]]
          .sort((a, b) => (a === b ? 0 : a === "T" ? -1 : 1))
          .join("");
      }
    }
    return rows;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [parent1, parent2]);

  const flat = grid.flat();
  const tallCount = flat.filter((genotype) => genotype.includes("T")).length;
  const shortCount = flat.length - tallCount;
  const dominantPercent = Math.round((tallCount / flat.length) * 100);

  const genotypeCounts = {
    TT: flat.filter((g) => g === "TT").length,
    Tt: flat.filter((g) => g === "Tt").length,
    tt: flat.filter((g) => g === "tt").length,
  };

  function simulateOffspring() {
    const options = flat;
    setSample(
      Array.from({ length: 20 }, () => options[Math.floor(Math.random() * options.length)] as "TT" | "Tt" | "tt")
    );
  }

  const sampleTall = sample.filter((g) => g.includes("T")).length;

  return (
    <SimCard
      title="Punnett square genetics lab"
      subtitle="In pea plants, tall (T) is dominant and short (t) is recessive. Choose genotypes of two parents to predict offspring ratios, then simulate a small random sample of 20 offspring."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-3">
          <SelectControl
            label="Parent 1 genotype"
            value={parent1}
            onChange={(value) => {
              setParent1(value);
              setSample([]);
            }}
            options={[
              { value: "TT", label: "TT — homozygous tall" },
              { value: "Tt", label: "Tt — heterozygous tall" },
              { value: "tt", label: "tt — homozygous short" },
            ]}
          />
          <SelectControl
            label="Parent 2 genotype"
            value={parent2}
            onChange={(value) => {
              setParent2(value);
              setSample([]);
            }}
            options={[
              { value: "TT", label: "TT — homozygous tall" },
              { value: "Tt", label: "Tt — heterozygous tall" },
              { value: "tt", label: "tt — homozygous short" },
            ]}
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <Stat label="Tall offspring" value={`${dominantPercent}%`} sub={`${tallCount} of 4 expected`} accent={accent} />
            <Stat label="Short offspring" value={`${100 - dominantPercent}%`} sub={`${shortCount} of 4 expected`} accent={accent} />
          </div>
          <FormulaBox>
            Expected phenotype ratio = {tallCount} tall : {shortCount} short
          </FormulaBox>
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8a887f]">
            Punnett square · {parent1} × {parent2}
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div />
            {g2.map((gamete, index) => (
              <div key={`top-${index}`} className="flex h-11 items-center justify-center rounded-xl bg-[#ece7dc] text-sm font-bold text-[#6b5a3d]">
                {gamete}
              </div>
            ))}
            {grid.map((row, rowIndex) => (
              <div key={`row-${rowIndex}`} className="contents">
                <div className="flex h-20 items-center justify-center rounded-xl bg-[#ece7dc] text-sm font-bold text-[#6b5a3d]">
                  {g1[rowIndex]}
                </div>
                {row.map((genotype, colIndex) => (
                  <div
                    key={`${rowIndex}-${colIndex}`}
                    className={`flex h-20 flex-col items-center justify-center rounded-xl border text-lg font-semibold ${
                      genotype.includes("T")
                        ? "border-[#cddcc9] bg-[#eaf2e7] text-[#40583d]"
                        : "border-[#e7d9c2] bg-[#f7efe0] text-[#7d6138]"
                    }`}
                  >
                    {genotype}
                    <span className="mt-0.5 text-[10px] font-medium uppercase tracking-wider opacity-70">
                      {genotype.includes("T") ? "Tall" : "Short"}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={simulateOffspring}
              className="rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition hover:opacity-90"
              style={{ backgroundColor: accent }}
            >
              Simulate 20 offspring
            </button>
            {sample.length > 0 && (
              <span className="text-xs text-[#6d6d65]">
                Sample result: {sampleTall} tall, {sample.length - sampleTall} short
              </span>
            )}
          </div>

          {sample.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {sample.map((genotype, index) => (
                <span
                  key={index}
                  className={`rounded-md px-2 py-1 font-mono text-[11px] font-semibold ${
                    genotype.includes("T")
                      ? "bg-[#e1ede0] text-[#42583e]"
                      : "bg-[#f3e7d2] text-[#7d6138]"
                  }`}
                >
                  {genotype}
                </span>
              ))}
            </div>
          )}

          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            {(["TT", "Tt", "tt"] as const).map((genotype) => (
              <div key={genotype} className="rounded-xl border border-[#ebe6dc] bg-white p-3">
                <p className="font-mono text-sm font-semibold text-[#3d403a]">{genotype}</p>
                <p className="mt-1 text-xs text-[#8a887f]">{genotypeCounts[genotype]} / 4</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-6 text-[#6d6d65]">
            A Punnett square shows expected probabilities, not guaranteed outcomes for a small family. Random sampling can differ from the expected ratio by chance.
          </p>
        </div>
      </div>
    </SimCard>
  );
}

function SelectionSim() {
  const [pressure, setPressure] = useState(45);
  const [startP, setStartP] = useState(30);
  const [generations, setGenerations] = useState(15);

  const points = useMemo(() => {
    const s = pressure / 100;
    let p = startP / 100;
    const values: number[] = [p];
    for (let i = 0; i < generations; i += 1) {
      const q = 1 - p;
      const meanFitness = 1 - s * q * q;
      p = meanFitness > 0 ? p / meanFitness : p;
      values.push(Math.max(0, Math.min(1, p)));
    }
    return values;
  }, [pressure, startP, generations]);

  const finalP = points[points.length - 1];
  const chartW = 300;
  const chartH = 160;
  const path = points
    .map((value, index) => {
      const x = 30 + (index / Math.max(1, points.length - 1)) * chartW;
      const y = 180 - value * chartH;
      return `${index === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <SimCard
      title="Natural selection and allele frequencies"
      subtitle="Model a population where allele A gives resistance and aa individuals have lower survival under a selection pressure. Watch how the beneficial allele spreads over generations."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-3">
          <Control
            label="Selection pressure against aa"
            value={pressure}
            display={`${pressure}%`}
            min={0}
            max={90}
            step={5}
            onChange={setPressure}
            accent={accent}
            hint="0% means no selection (Hardy–Weinberg-like baseline); higher values reduce survival of recessive homozygotes."
          />
          <Control
            label="Starting frequency of allele A"
            value={startP}
            display={`${startP}%`}
            min={5}
            max={95}
            step={5}
            onChange={setStartP}
            accent={accent}
          />
          <Control
            label="Generations"
            value={generations}
            display={`${generations}`}
            min={1}
            max={30}
            step={1}
            onChange={setGenerations}
            accent={accent}
          />
          <FormulaBox>p′ = p ÷ (1 − s·q²) · simplified directional selection model</FormulaBox>
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          <svg viewBox="0 0 360 220" className="h-auto w-full" role="img" aria-label="Allele frequency chart">
            <rect x="10" y="10" width="340" height="200" rx="16" fill="#ffffff" stroke="#ebe5da" />
            {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
              const y = 180 - tick * chartH;
              return (
                <g key={tick}>
                  <line x1="30" x2="330" y1={y} y2={y} stroke="#eee9df" strokeDasharray="3 4" />
                  <text x="8" y={y + 3} fontSize="8" fill="#9a978e">
                    {Math.round(tick * 100)}%
                  </text>
                </g>
              );
            })}
            <line x1="30" y1="20" x2="30" y2="180" stroke="#c9c3b7" />
            <line x1="30" y1="180" x2="330" y2="180" stroke="#c9c3b7" />
            <path d={path} fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
            {points.map((value, index) => {
              if (index % Math.max(1, Math.round(points.length / 8)) !== 0 && index !== points.length - 1) return null;
              const x = 30 + (index / Math.max(1, points.length - 1)) * chartW;
              const y = 180 - value * chartH;
              return <circle key={index} cx={x} cy={y} r="3.5" fill={accent} />;
            })}
            <text x="180" y="204" textAnchor="middle" fontSize="9" fill="#8a887f">
              Generation (0 to {generations})
            </text>
          </svg>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Stat label="Allele A (final)" value={`${Math.round(finalP * 100)}%`} accent={accent} />
            <Stat label="Allele a (final)" value={`${Math.round((1 - finalP) * 100)}%`} accent={accent} />
            <Stat label="Change in A" value={`${Math.round((finalP - startP / 100) * 100)}%`} accent={accent} />
          </div>
          <div className="mt-3">
            <Note tone="sage">
              Selection changes phenotype frequencies by acting on survival and reproduction. The resistant allele becomes more common when selection pressure is high. This model simplifies a single gene with complete dominance; real populations also experience mutation, migration, genetic drift and varying environments.
            </Note>
          </div>
        </div>
      </div>
    </SimCard>
  );
}

type BiologySimulationId = (typeof SIMULATION_CATALOG)["biology"][number]["id"];

const SIMULATION_CONTENT: Record<
  BiologySimulationId,
  { icon: LucideIcon; element: ReactNode }
> = {
  osmosis: { icon: Droplets, element: <OsmosisSim /> },
  photosynthesis: { icon: Leaf, element: <PhotosynthesisSim /> },
  punnett: { icon: GitBranch, element: <PunnettSim /> },
  selection: { icon: TrendingUp, element: <SelectionSim /> },
  "cell-division": { icon: GitBranch, element: <CellDivisionLab /> },
  dna: { icon: Dna, element: <DnaLab /> },
  "body-explorer": { icon: Network, element: <BodyExplorerLab /> },
  ecosystem: { icon: Leaf, element: <EcosystemLab /> },
  "classification-key": { icon: GitBranch, element: <ClassificationKeyLab /> },
};

export default function BiologySimulations({
  selectedSimulationId,
  onSimulationSelect,
}: SimulationSelectionProps) {
  const items: SimulationItem[] = SIMULATION_CATALOG.biology.map((simulation) => ({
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
