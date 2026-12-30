"use client";

import { useMemo, useState } from "react";
import {
  Leaf,
  Dna,
  Network,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import {
  MEIOSIS_STAGES,
  MITOSIS_STAGES,
  translateDna,
  trophicEnergy,
} from "@/lib/biology";
import { Control, FormulaBox, Note, SelectControl, SimCard, Stat } from "./SimUI";

const accent = "#5f7c5d";

/* ------------------------------------------------------------------ */
/* Mitosis and meiosis comparison                                      */
/* ------------------------------------------------------------------ */

export function CellDivisionLab() {
  const [mode, setMode] = useState<"mitosis" | "meiosis">("mitosis");
  const [stageIndex, setStageIndex] = useState(0);

  const stages = mode === "mitosis" ? MITOSIS_STAGES : MEIOSIS_STAGES;
  const safeIndex = Math.min(stageIndex, stages.length - 1);
  const stage = stages[safeIndex];
  const isLastStage = safeIndex === stages.length - 1;

  function chooseMode(next: "mitosis" | "meiosis") {
    setMode(next);
    setStageIndex(0);
  }

  function step(direction: number) {
    setStageIndex((current) =>
      Math.max(0, Math.min(stages.length - 1, current + direction)),
    );
  }

  const chromosomes = mode === "mitosis" ? 4 : 4;
  const daughterCount = mode === "mitosis" ? 2 : 4;
  const finalPloidy = mode === "mitosis" ? "2n (diploid)" : "n (haploid)";

  return (
    <SimCard
      title="Mitosis and meiosis stage explorer"
      subtitle="Step through nuclear division in animal cells. Compare chromosome behaviour, crossing over and the chromosome number in the daughter cells."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <SelectControl
            label="Division type"
            value={mode}
            onChange={(value) => chooseMode(value as "mitosis" | "meiosis")}
            options={[
              { value: "mitosis", label: "Mitosis — growth and repair (2n → 2n)" },
              { value: "meiosis", label: "Meiosis — gamete formation (2n → n)" },
            ]}
          />
          <div className="rounded-2xl border border-[#eee9df] bg-[#fbfaf7] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8d8a81]">
              Stage {safeIndex + 1} of {stages.length}
            </p>
            <p className="mt-2 text-base font-semibold text-[#2f322c]">{stage.name}</p>
            <p className="mt-2 text-sm leading-6 text-[#6b6c64]">{stage.summary}</p>
            <p className="mt-3 rounded-xl bg-white px-3 py-2 font-mono text-xs text-[#4c6348]">
              Chromosome number: {stage.chromosomeNumber}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={safeIndex === 0}
              className="rounded-xl border border-[#e3ded3] bg-white px-4 py-2 text-xs font-semibold text-[#55564f] disabled:opacity-40"
            >
              Previous stage
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={isLastStage}
              className="rounded-xl bg-[#42583e] px-4 py-2 text-xs font-semibold text-white disabled:opacity-40"
            >
              Next stage
            </button>
            <button
              type="button"
              onClick={() => setStageIndex(0)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#e3ded3] bg-white px-4 py-2 text-xs font-semibold text-[#55564f]"
            >
              <RotateCcw size={13} /> Restart
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
            <svg
              viewBox="0 0 420 220"
              className="h-auto w-full"
              role="img"
              aria-label={`${mode} ${stage.name} diagram`}
            >
              <defs>
                <radialGradient id="divisionCytoplasm" cx="45%" cy="35%" r="75%">
                  <stop offset="0%" stopColor="#f7fbf5" />
                  <stop offset="100%" stopColor="#dce9d7" />
                </radialGradient>
              </defs>
              <rect x="6" y="6" width="408" height="208" rx="18" fill="#ffffff" stroke="#ebe5da" />

              {isLastStage ? (
                <g>
                  {Array.from({ length: daughterCount }).map((_, index) => {
                    const columns = daughterCount === 2 ? 2 : 4;
                    const width = 340 / columns;
                    const cx = 40 + width * (index + 0.5);
                    const cy = 112;
                    const r = daughterCount === 2 ? 46 : 32;
                    return (
                      <g key={index}>
                        <circle
                          cx={cx}
                          cy={cy}
                          r={r}
                          fill="url(#divisionCytoplasm)"
                          stroke="#7fa27a"
                          strokeWidth="2.5"
                        />
                        <circle cx={cx} cy={cy} r={r * 0.4} fill="#b9a2c7" opacity="0.65" />
                        {Array.from({ length: mode === "mitosis" ? 2 : 1 }).map((__, cIndex) => (
                          <line
                            key={cIndex}
                            x1={cx - 12 + cIndex * 14}
                            y1={cy - 8}
                            x2={cx - 2 + cIndex * 14}
                            y2={cy + 10}
                            stroke="#536b9b"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                        ))}
                        <text
                          x={cx}
                          y={cy + r + 16}
                          textAnchor="middle"
                          fontSize="9"
                          fill="#5e6659"
                        >
                          {mode === "mitosis" ? "diploid 2n" : "haploid n"}
                        </text>
                      </g>
                    );
                  })}
                </g>
              ) : (
                <g>
                  <ellipse
                    cx="210"
                    cy="112"
                    rx={mode === "meiosis" && safeIndex >= 2 ? 150 : 125}
                    ry={mode === "meiosis" && safeIndex >= 2 ? 70 : 84}
                    fill="url(#divisionCytoplasm)"
                    stroke="#7fa27a"
                    strokeWidth="2.5"
                  />
                  {stageIndex >= 2 && mode === "meiosis" && (
                    <line
                      x1="210"
                      y1="38"
                      x2="210"
                      y2="186"
                      stroke="#b6c9b1"
                      strokeWidth="2"
                      strokeDasharray="5 5"
                    />
                  )}
                  {Array.from({ length: chromosomes }).map((_, index) => {
                    const separated = stage.name.toLowerCase().includes("anaphase");
                    const paired = stage.name.toLowerCase().includes("meiosis i") || stage.name.toLowerCase().includes("metaphase");
                    const column = index % 2;
                    const row = Math.floor(index / 2);
                    const baseX = separated
                      ? column === 0
                        ? 120
                        : 300
                      : paired
                        ? 170 + row * 45
                        : 155 + index * 30;
                    const baseY = separated ? 80 + row * 30 : 102 + (index % 2) * 24;
                    return (
                      <g key={index}>
                        <line
                          x1={baseX - 9}
                          y1={baseY - 8}
                          x2={baseX + 7}
                          y2={baseY + 10}
                          stroke={index % 2 === 0 ? "#536b9b" : "#a56b5a"}
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                        <circle cx={baseX} cy={baseY + 1} r="3" fill="#f7f4ea" stroke="#53564f" />
                      </g>
                    );
                  })}
                  {stage.name.toLowerCase().includes("crossing") ||
                  (mode === "meiosis" && safeIndex === 1) ? (
                    <text x="210" y="196" textAnchor="middle" fontSize="9" fill="#7a6a52">
                      Homologous chromosomes pair and may exchange segments (crossing over).
                    </text>
                  ) : null}
                </g>
              )}
              <text x="210" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fill="#5b6f58">
                {mode === "mitosis" ? "MITOSIS" : "MEIOSIS"} · {stage.name.toUpperCase()}
              </text>
            </svg>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <Stat label="Daughter cells" value={`${daughterCount}`} accent={accent} />
            <Stat label="Final chromosome set" value={finalPloidy} accent={accent} />
            <Stat
              label="Genetic outcome"
              value={mode === "mitosis" ? "Identical clones" : "Genetically varied"}
              accent={accent}
            />
          </div>
          <Note tone="sage">
            {mode === "mitosis"
              ? "Mitosis produces two genetically identical diploid cells for growth, tissue repair and asexual reproduction. DNA is replicated once before division."
              : "Meiosis has two divisions after a single round of DNA replication. Crossing over in meiosis I and independent assortment of homologous pairs create genetic variation, and the final gametes are haploid."}
          </Note>
        </div>
      </div>
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* DNA transcription and translation                                   */
/* ------------------------------------------------------------------ */

const DNA_EXAMPLES = [
  { label: "Short coding strand", sequence: "ATGGCCTTTAAGTAA" },
  { label: "Start without stop", sequence: "ATGTTTCCTTGA" },
  { label: "No start codon", sequence: "CCCTTTGGGAAA" },
];

export function DnaLab() {
  const [sequence, setSequence] = useState("ATGGCCTTTAAGTAA");
  const result = useMemo(() => translateDna(sequence), [sequence]);

  return (
    <SimCard
      title="DNA transcription and translation lab"
      subtitle="Enter a DNA coding strand (5′ → 3′). Build the complementary template strand, transcribe it to mRNA and translate codons from the first AUG start codon to a stop codon."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <label className="block">
            <span className="text-sm font-semibold text-[#41443e]">DNA coding strand</span>
            <textarea
              value={sequence}
              onChange={(event) => setSequence(event.target.value)}
              spellCheck={false}
              rows={4}
              aria-label="DNA coding strand"
              className="mt-2 w-full rounded-xl border border-[#e3ded3] bg-white px-4 py-3 font-mono text-sm uppercase tracking-[0.12em] text-[#33352f] outline-none focus:border-[#a58a55]"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            {DNA_EXAMPLES.map((example) => (
              <button
                key={example.label}
                type="button"
                onClick={() => setSequence(example.sequence)}
                className="rounded-full border border-[#e3ded3] bg-[#fbfaf7] px-3 py-1.5 text-xs font-medium text-[#5f6059] transition hover:border-[#c7b797]"
              >
                {example.label}
              </button>
            ))}
          </div>
          <FormulaBox>DNA coding strand → mRNA (T becomes U) → codon triplets → amino acids</FormulaBox>
          <Note tone="gold">
            This teaching model assumes a simple coding strand and translates from the first AUG in frame. Real genes include introns, regulatory sequences and sometimes non-standard start codons.
          </Note>
        </div>

        <div className="space-y-3">
          {"error" in result ? (
            <div className="rounded-2xl border border-[#efd6cf] bg-[#fcf1ee] p-4 text-sm leading-6 text-[#7d493e]">
              {result.error}
            </div>
          ) : (
            <>
              <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8d8a81]">
                  Complementary template strand (3′ → 5′ when written aligned)
                </p>
                <p className="mt-2 break-all font-mono text-sm tracking-[0.16em] text-[#4b5664]">
                  {result.complement}
                </p>
              </div>
              <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8d8a81]">
                  mRNA transcript
                </p>
                <p className="mt-2 break-all font-mono text-sm tracking-[0.16em] text-[#4c6348]">
                  {result.mrna}
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Stat
                  label="Start position"
                  value={`Base ${result.startPosition}`}
                  accent={accent}
                />
                <Stat label="GC content" value={`${result.gcPercent}%`} accent={accent} />
                <Stat
                  label="Stop codon found"
                  value={result.stopFound ? "Yes" : "No"}
                  accent={accent}
                />
                <Stat
                  label="Amino acids"
                  value={`${result.protein.length}`}
                  sub={result.protein || "—"}
                  accent={accent}
                />
              </div>
              <div className="overflow-x-auto rounded-2xl border border-[#e8e2d7] bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8d8a81]">
                  Codon table
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {result.codons.map((codon, index) => (
                    <span
                      key={`${codon}-${index}`}
                      className="rounded-lg border border-[#e6e0d3] bg-[#faf6ee] px-2.5 py-1 font-mono text-xs text-[#5c4c30]"
                    >
                      {codon}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* Human body organ-system explorer                                    */
/* ------------------------------------------------------------------ */

const BODY_SYSTEMS = [
  {
    id: "circulatory",
    name: "Circulatory system",
    icon: "heart",
    organs: ["Heart", "Arteries", "Veins", "Capillaries"],
    job: "Pumps blood to transport oxygen, nutrients, hormones and heat, and to remove carbon dioxide and other wastes.",
    homeostasis: "Baroreceptors and the brain adjust heart rate and vessel diameter to keep blood pressure and oxygen supply stable.",
    tip: "Arteries carry blood away from the heart; veins return blood to the heart. Capillaries have thin walls for exchange.",
  },
  {
    id: "respiratory",
    name: "Respiratory system",
    icon: "lungs",
    organs: ["Lungs", "Trachea", "Bronchi", "Alveoli", "Diaphragm"],
    job: "Ventilates the lungs and exchanges oxygen and carbon dioxide between air and blood across the alveoli.",
    homeostasis: "Breathing rate and depth increase during exercise to match oxygen demand and remove extra carbon dioxide.",
    tip: "Alveoli have a large surface area, thin walls and a rich blood supply — three features that speed up gas exchange.",
  },
  {
    id: "digestive",
    name: "Digestive system",
    icon: "gut",
    organs: ["Mouth", "Oesophagus", "Stomach", "Small intestine", "Liver", "Pancreas", "Large intestine"],
    job: "Breaks large food molecules into absorbable nutrients using mechanical action, enzymes and bile.",
    homeostasis: "The liver and pancreas help regulate blood glucose; the colon reabsorbs water to maintain fluid balance.",
    tip: "Villi in the small intestine increase surface area for absorption of glucose, amino acids and fatty acids.",
  },
  {
    id: "nervous",
    name: "Nervous system",
    icon: "nerve",
    organs: ["Brain", "Spinal cord", "Sensory neurones", "Motor neurones"],
    job: "Detects stimuli, processes information and coordinates rapid responses through electrical impulses and chemical synapses.",
    homeostasis: "The hypothalamus monitors blood temperature and triggers sweating or shivering to keep core temperature near 37 °C.",
    tip: "Reflex arcs allow rapid protective responses, such as pulling a hand away from a hot object, before conscious perception.",
  },
  {
    id: "excretory",
    name: "Excretory system",
    icon: "kidney",
    organs: ["Kidneys", "Ureters", "Bladder", "Urethra", "Skin", "Lungs"],
    job: "Removes metabolic wastes such as urea, excess salts and carbon dioxide, and regulates water and ion balance.",
    homeostasis: "ADH adjusts water reabsorption in kidney tubules so urine concentration matches the body's hydration needs.",
    tip: "Osmoregulation keeps blood water potential stable; the kidneys also help regulate blood pH and blood pressure.",
  },
  {
    id: "endocrine",
    name: "Endocrine system",
    icon: "gland",
    organs: ["Pituitary gland", "Thyroid", "Pancreas", "Adrenal glands", "Ovaries/Testes"],
    job: "Secretes hormones into the blood to coordinate slower, longer-lasting processes such as growth and metabolism.",
    homeostasis: "Insulin and glucagon form a negative-feedback loop that keeps blood glucose concentration within a narrow range.",
    tip: "Hormones act only on target cells with matching receptors — this is why the same hormone can affect different tissues differently.",
  },
  {
    id: "musculoskeletal",
    name: "Musculoskeletal system",
    icon: "bone",
    organs: ["Bones", "Skeletal muscles", "Tendons", "Ligaments", "Joints"],
    job: "Supports the body, protects organs, enables movement and stores calcium and minerals.",
    homeostasis: "Bones release or absorb calcium in response to hormones such as parathyroid hormone and calcitonin.",
    tip: "Muscles can only pull by contracting; antagonistic pairs move bones in opposite directions at a joint.",
  },
] as const;

export function BodyExplorerLab() {
  const [systemId, setSystemId] = useState<string>("circulatory");
  const system = BODY_SYSTEMS.find((item) => item.id === systemId) ?? BODY_SYSTEMS[0];

  return (
    <SimCard
      title="Human body organ-system explorer"
      subtitle="Choose an organ system to review its main organs, physiological job, a homeostasis example and a key exam idea. Use it to connect structure with function."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-2">
          {BODY_SYSTEMS.map((item) => {
            const selected = item.id === system.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSystemId(item.id)}
                className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${
                  selected
                    ? "border-transparent bg-[#242722] text-white"
                    : "border-[#eee9df] bg-[#fbfaf7] text-[#3f413b] hover:border-[#cbbd9f]"
                }`}
              >
                <span>{item.name}</span>
                <ArrowRight size={15} style={{ color: selected ? "#e5d3ab" : accent }} />
              </button>
            );
          })}
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8d8a81]">
              Selected system
            </p>
            <h4 className="mt-1 text-2xl font-semibold text-[#242722]">{system.name}</h4>
            <div className="mt-4 flex flex-wrap gap-2">
              {system.organs.map((organ) => (
                <span
                  key={organ}
                  className="rounded-full border border-[#dce5d8] bg-white px-3 py-1.5 text-xs font-medium text-[#4c6348]"
                >
                  {organ}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm leading-7 text-[#5f6059]">{system.job}</p>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-2xl border border-[#e8e2d7] bg-white p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#2f322c]">
                <Network size={16} style={{ color: accent }} /> Homeostasis link
              </p>
              <p className="mt-2 text-sm leading-6 text-[#6b6c64]">{system.homeostasis}</p>
            </div>
            <div className="rounded-2xl border border-[#e8e2d7] bg-white p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#2f322c]">
                <Dna size={16} style={{ color: accent }} /> Key exam idea
              </p>
              <p className="mt-2 text-sm leading-6 text-[#6b6c64]">{system.tip}</p>
            </div>
          </div>

          <Note tone="sage">
            Organ systems never work in isolation. During exercise, for example, the muscular, circulatory, respiratory and nervous systems coordinate to increase oxygen delivery while removing heat and carbon dioxide.
          </Note>
        </div>
      </div>
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* Ecosystem energy flow                                               */
/* ------------------------------------------------------------------ */

export function EcosystemLab() {
  const [producerEnergy, setProducerEnergy] = useState(20000);
  const [efficiencyPercent, setEfficiencyPercent] = useState(10);
  const [levels, setLevels] = useState(4);

  const efficiency = efficiencyPercent / 100;
  const energies = useMemo(
    () => trophicEnergy(producerEnergy, efficiency, levels) ?? [],
    [producerEnergy, efficiency, levels],
  );
  const levelNames = ["Producers", "Primary consumers", "Secondary consumers", "Tertiary consumers", "Quaternary consumers"];
  const maxEnergy = energies[0] || 1;

  return (
    <SimCard
      title="Ecosystem energy pyramid"
      subtitle="Model how energy transfers between trophic levels. Adjust producer energy, transfer efficiency and the number of levels to see why food chains rarely have many links."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <Control
            label="Energy captured by producers"
            value={producerEnergy}
            display={`${producerEnergy.toLocaleString()} kJ/m²/yr`}
            min={1000}
            max={50000}
            step={1000}
            onChange={setProducerEnergy}
            accent={accent}
          />
          <Control
            label="Transfer efficiency"
            value={efficiencyPercent}
            display={`${efficiencyPercent}%`}
            min={5}
            max={20}
            step={1}
            onChange={setEfficiencyPercent}
            accent={accent}
            hint="The 10% rule is a typical value; real ecosystems vary between about 5% and 20%."
          />
          <Control
            label="Trophic levels"
            value={levels}
            display={`${levels} levels`}
            min={2}
            max={5}
            step={1}
            onChange={setLevels}
            accent={accent}
          />
          <FormulaBox>
            Energy at level n = producer energy × ({efficiency.toFixed(2)})^(n − 1)
          </FormulaBox>
          <Note tone="gold">
            Energy is lost mainly as heat, through respiration and in uneaten or undigested material. Matter cycles through ecosystems, but energy flows one way and eventually leaves as heat.
          </Note>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
            <svg
              viewBox="0 0 400 240"
              className="h-auto w-full"
              role="img"
              aria-label="Trophic pyramid showing decreasing energy"
            >
              <rect x="6" y="6" width="388" height="228" rx="18" fill="#ffffff" stroke="#ebe5da" />
              {energies.map((energy, index) => {
                const width = 60 + (energy / maxEnergy) * 290;
                const y = 18 + index * 42;
                const label =
                  index < levelNames.length ? levelNames[index] : `Trophic level ${index + 1}`;
                return (
                  <g key={index}>
                    <rect
                      x={200 - width / 2}
                      y={y}
                      width={width}
                      height={30}
                      rx="9"
                      fill={index === 0 ? "#7fa27a" : index === 1 ? "#9cb593" : index === 2 ? "#b9c9ae" : "#d5dfc9"}
                      opacity={0.95}
                    />
                    <text
                      x="200"
                      y={y + 19}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="600"
                      fill={index < 2 ? "#ffffff" : "#3f513d"}
                    >
                      {label}: {Math.round(energy).toLocaleString()} kJ
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#e8e2d7] bg-white">
            <table className="w-full min-w-[300px] text-left text-sm">
              <thead className="bg-[#fbfaf7] text-xs uppercase tracking-wider text-[#8d8a81]">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Level</th>
                  <th className="px-4 py-2.5 font-semibold">Energy (kJ/m²/yr)</th>
                  <th className="px-4 py-2.5 font-semibold">Share of producers</th>
                </tr>
              </thead>
              <tbody>
                {energies.map((energy, index) => (
                  <tr key={index} className="border-t border-[#f0ece4]">
                    <td className="px-4 py-2.5 text-xs text-[#55564f]">
                      {index < levelNames.length ? levelNames[index] : `Level ${index + 1}`}
                    </td>
                    <td className="px-4 py-2.5 font-mono text-xs text-[#33352f]">
                      {energy.toLocaleString(undefined, { maximumFractionDigits: 1 })}
                    </td>
                    <td className="px-4 py-2.5 text-xs text-[#55564f]">
                      {((energy / (energies[0] || 1)) * 100).toFixed(2)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="flex items-start gap-2 text-xs leading-6 text-[#6d6d65]">
            <Leaf size={15} className="mt-1 shrink-0 text-[#5f7c5d]" />
            With 10% transfer, only about 0.1% of producer energy reaches the third consumer level. This is why top predators are few and why sustainable harvesting focuses on lower trophic levels.
          </p>
        </div>
      </div>
    </SimCard>
  );
}

