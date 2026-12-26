"use client";

import { useState } from "react";

type Species = {
  name: string;
  formula: string;
  coefficient: number;
  molarMass: number;
};

type Reaction = {
  id: string;
  name: string;
  equation: string;
  reactants: Species[];
  products: Species[];
};

const reactions: Reaction[] = [
  {
    id: "water",
    name: "Water synthesis",
    equation: "2 H₂ + O₂ → 2 H₂O",
    reactants: [
      { name: "Hydrogen", formula: "H₂", coefficient: 2, molarMass: 2.016 },
      { name: "Oxygen", formula: "O₂", coefficient: 1, molarMass: 31.998 },
    ],
    products: [
      { name: "Water", formula: "H₂O", coefficient: 2, molarMass: 18.015 },
    ],
  },
  {
    id: "methane",
    name: "Methane combustion",
    equation: "CH₄ + 2 O₂ → CO₂ + 2 H₂O",
    reactants: [
      { name: "Methane", formula: "CH₄", coefficient: 1, molarMass: 16.043 },
      { name: "Oxygen", formula: "O₂", coefficient: 2, molarMass: 31.998 },
    ],
    products: [
      { name: "Carbon dioxide", formula: "CO₂", coefficient: 1, molarMass: 44.009 },
      { name: "Water", formula: "H₂O", coefficient: 2, molarMass: 18.015 },
    ],
  },
  {
    id: "neutralisation",
    name: "Acid–base neutralisation",
    equation: "HCl + NaOH → NaCl + H₂O",
    reactants: [
      { name: "Hydrochloric acid", formula: "HCl", coefficient: 1, molarMass: 36.458 },
      { name: "Sodium hydroxide", formula: "NaOH", coefficient: 1, molarMass: 39.997 },
    ],
    products: [
      { name: "Sodium chloride", formula: "NaCl", coefficient: 1, molarMass: 58.44 },
      { name: "Water", formula: "H₂O", coefficient: 1, molarMass: 18.015 },
    ],
  },
  {
    id: "ammonia",
    name: "Ammonia synthesis",
    equation: "N₂ + 3 H₂ → 2 NH₃",
    reactants: [
      { name: "Nitrogen", formula: "N₂", coefficient: 1, molarMass: 28.014 },
      { name: "Hydrogen", formula: "H₂", coefficient: 3, molarMass: 2.016 },
    ],
    products: [
      { name: "Ammonia", formula: "NH₃", coefficient: 2, molarMass: 17.031 },
    ],
  },
];

function totalMass(species: Species, extent: number) {
  return species.coefficient * species.molarMass * extent;
}

export default function ReactionLab() {
  const [reactionId, setReactionId] = useState(reactions[0].id);
  const [masses, setMasses] = useState<Record<string, number>>({
    "H₂": 10,
    "O₂": 10,
  });
  const [progress, setProgress] = useState(100);
  const reaction = reactions.find((item) => item.id === reactionId) ?? reactions[0];
  const extents = reaction.reactants.map(
    (item) => (masses[item.formula] ?? 10) / item.molarMass / item.coefficient,
  );
  const extent = Math.min(...extents);
  const limitingIndex = extent > 0 ? extents.indexOf(extent) : -1;
  const completedExtent = extent * (progress / 100);

  function chooseReaction(id: string) {
    const next = reactions.find((item) => item.id === id);
    if (!next) return;
    setReactionId(next.id);
    setMasses(Object.fromEntries(next.reactants.map((item) => [item.formula, 10])));
    setProgress(100);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
      <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
        <label className="field-label" htmlFor="reaction-choice">
          Reaction model
        </label>
        <select
          id="reaction-choice"
          className="field-control"
          value={reactionId}
          onChange={(event) => chooseReaction(event.target.value)}
        >
          {reactions.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>

        <div className="my-5 rounded-xl border border-cyan-300/15 bg-cyan-300/[0.06] px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200/75">
            Balanced equation
          </p>
          <p className="mt-2 text-xl font-semibold text-white" aria-live="polite">
            {reaction.equation}
          </p>
        </div>

        <p className="mb-3 text-sm font-medium text-slate-200">Starting reactants</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {reaction.reactants.map((item) => (
            <label key={item.formula} className="text-sm text-slate-300">
              <span className="mb-1 block">
                {item.name} ({item.formula}), grams
              </span>
              <input
                className="field-control"
                type="number"
                min="0"
                max="100000"
                step="0.1"
                value={masses[item.formula] ?? 10}
                onChange={(event) => {
                  const value = Number(event.target.value);
                  setMasses((current) => ({
                    ...current,
                    [item.formula]: Number.isFinite(value) ? Math.max(0, value) : 0,
                  }));
                }}
              />
            </label>
          ))}
        </div>

        <label className="mt-5 block text-sm text-slate-300" htmlFor="reaction-progress">
          Reaction progress <span className="text-cyan-200">{progress}%</span>
        </label>
        <input
          id="reaction-progress"
          className="mt-3 w-full accent-cyan-300"
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={(event) => setProgress(Number(event.target.value))}
        />
        <p className="mt-4 text-xs leading-5 text-slate-500">
          Idealized model: assumes one complete reaction and does not predict whether
          the reaction is feasible in a real lab.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200/75">
          Stoichiometry snapshot
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="metric-tile">
            <span className="metric-label">Limiting reactant</span>
            <strong className="metric-value">
              {limitingIndex < 0 ? "Add reactants" : reaction.reactants[limitingIndex].formula}
            </strong>
          </div>
          <div className="metric-tile">
            <span className="metric-label">Reaction extent</span>
            <strong className="metric-value">{completedExtent.toFixed(3)} mol</strong>
          </div>
        </div>
        <h3 className="mt-6 text-lg font-semibold text-white">Products formed</h3>
        <div className="mt-3 space-y-3">
          {reaction.products.map((item) => (
            <div
              key={item.formula}
              className="flex items-center justify-between rounded-xl border border-white/8 bg-slate-950/40 px-4 py-3"
            >
              <div>
                <p className="font-medium text-slate-100">{item.name}</p>
                <p className="text-xs text-slate-500">{item.formula}</p>
              </div>
              <strong className="text-lg text-cyan-200">
                {totalMass(item, completedExtent).toFixed(2)} g
              </strong>
            </div>
          ))}
        </div>
        <h3 className="mt-6 text-lg font-semibold text-white">Reactants remaining</h3>
        <div className="mt-3 space-y-2">
          {reaction.reactants.map((item, index) => {
            const startingMass = masses[item.formula] ?? 10;
            const consumedMass = totalMass(item, completedExtent);
            return (
              <p key={item.formula} className="flex justify-between text-sm text-slate-400">
                <span>{item.formula}</span>
                <span>{Math.max(0, startingMass - consumedMass).toFixed(2)} g</span>
                {index === limitingIndex ? (
                  <span className="sr-only">limiting reactant</span>
                ) : null}
              </p>
            );
          })}
        </div>
        <p className="mt-5 text-xs text-slate-500">
          Product masses are theoretical estimates from the balanced mole ratios.
        </p>
      </div>
    </div>
  );
}
