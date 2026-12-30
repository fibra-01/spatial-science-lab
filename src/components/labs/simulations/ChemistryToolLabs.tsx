"use client";

import { useMemo, useState } from "react";
import {
  balanceEquation,
  type BalanceResult,
} from "@/lib/chemistry/balance";
import {
  compositionBreakdown,
  formatFormula,
  formatMolarMass,
  parseFormula,
} from "@/lib/chemistry/formula";
import {
  REACTION_ENERGIES,
  classifyReactionEnergy,
  formatDeltaH,
} from "@/lib/chemistry/thermochemistry";
import { FormulaBox, Note, SelectControl, SimCard, Stat } from "./SimUI";

const accent = "#9b8050";

/* ------------------------------------------------------------------ */
/* Formula parser, molar mass and percentage composition               */
/* ------------------------------------------------------------------ */

const FORMULA_EXAMPLES = [
  { label: "Water", formula: "H2O" },
  { label: "Glucose", formula: "C6H12O6" },
  { label: "Copper sulfate crystals", formula: "CuSO4·5H2O" },
  { label: "Sulfate ion", formula: "SO4^2-" },
  { label: "Ferricyanide ion", formula: "[Fe(CN)6]^3-" },
];

export function FormulaLab() {
  const [input, setInput] = useState("CuSO4·5H2O");
  const [sampleMass, setSampleMass] = useState(25);

  const parsed = useMemo(() => {
    try {
      return { ok: true as const, value: parseFormula(input) };
    } catch (error) {
      return {
        ok: false as const,
        message: error instanceof Error ? error.message : "Could not parse formula.",
      };
    }
  }, [input]);

  const composition = useMemo(() => {
    if (!parsed.ok) return [];
    try {
      return compositionBreakdown(input);
    } catch {
      return [];
    }
  }, [input, parsed]);

  const sampleMoles =
    parsed.ok && Number.isFinite(sampleMass) && sampleMass >= 0
      ? sampleMass / parsed.value.mass
      : Number.NaN;

  return (
    <SimCard
      title="Formula, molar mass & composition lab"
      subtitle="Type a chemical formula or ion to inspect its atom count, molar mass, charge and percentage composition by mass. Supports brackets, hydrates (·) and charges such as SO4^2- or SO₄²⁻."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <label className="block">
            <span className="text-sm font-semibold text-[#41443e]">Chemical formula</span>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              spellCheck={false}
              aria-label="Chemical formula"
              placeholder="e.g. Ca(OH)2 or SO4^2-"
              className="mt-2 w-full rounded-xl border border-[#e3ded3] bg-white px-4 py-3 font-mono text-base text-[#33352f] outline-none focus:border-[#a58a55]"
            />
          </label>

          <div className="flex flex-wrap gap-2">
            {FORMULA_EXAMPLES.map((example) => (
              <button
                key={example.formula}
                type="button"
                onClick={() => setInput(example.formula)}
                className="rounded-full border border-[#e3ded3] bg-[#fbfaf7] px-3 py-1.5 text-xs font-medium text-[#5f6059] transition hover:border-[#c7b797]"
              >
                {example.label}
              </button>
            ))}
          </div>

          <label className="block">
            <span className="text-sm font-semibold text-[#41443e]">Sample mass for mole calculation (g)</span>
            <input
              type="number"
              min="0"
              step="0.1"
              value={sampleMass}
              onChange={(event) => setSampleMass(Number(event.target.value))}
              className="mt-2 w-full rounded-xl border border-[#e3ded3] bg-white px-4 py-3 text-sm text-[#33352f] outline-none focus:border-[#a58a55]"
            />
          </label>

          <Note tone="gold">
            Molar mass uses IUPAC standard atomic weights in g/mol. Charges are shown separately from atom counts; the electron mass is negligible in chemistry calculations.
          </Note>
        </div>

        <div className="space-y-4">
          {parsed.ok ? (
            <>
              <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9b8050]">
                  Parsed formula
                </p>
                <p className="mt-2 break-words text-2xl font-semibold text-[#242722]">
                  {formatFormula(input)}
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <Stat
                    label="Molar mass"
                    value={formatMolarMass(parsed.value.mass)}
                    accent={accent}
                  />
                  <Stat
                    label="Net charge"
                    value={parsed.value.charge === 0 ? "0 (neutral)" : `${parsed.value.charge > 0 ? "+" : ""}${parsed.value.charge}`}
                    accent={accent}
                  />
                  <Stat
                    label="Atoms in formula unit"
                    value={String(Object.values(parsed.value.counts).reduce((sum, count) => sum + count, 0))}
                    accent={accent}
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-[#e8e2d7] bg-white p-5">
                <h4 className="text-sm font-semibold text-[#2b2e29]">Percentage composition by mass</h4>
                <div className="mt-4 space-y-3">
                  {composition.map((row) => (
                    <div key={row.symbol}>
                      <div className="flex items-center justify-between gap-3 text-sm">
                        <span className="font-medium text-[#3d403a]">
                          {row.name} ({row.symbol}) × {row.count}
                        </span>
                        <span className="font-mono text-xs text-[#6f6f67]">
                          {row.mass.toFixed(3)} g/mol · {row.percent.toFixed(2)}%
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#eeeae2]">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${row.percent}%`, backgroundColor: accent }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <FormulaBox>
                n = m ÷ M = {Number.isFinite(sampleMoles) ? sampleMoles.toFixed(4) : "—"} mol
                {Number.isFinite(sampleMoles) && sampleMoles > 0
                  ? ` · ${(sampleMoles * 6.022e23).toExponential(3)} formula units`
                  : ""}
              </FormulaBox>
            </>
          ) : (
            <div role="alert" className="rounded-2xl border border-[#efd6cf] bg-[#fcf1ee] p-5 text-sm leading-6 text-[#7d493e]">
              <p className="font-semibold">Formula could not be parsed</p>
              <p className="mt-1">{parsed.message}</p>
              <p className="mt-3 text-xs">
                Check element symbols (capital letter, then optional lowercase), balanced brackets and any trailing charge.
              </p>
            </div>
          )}
        </div>
      </div>
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* Equation balancer (molecular and net ionic)                         */
/* ------------------------------------------------------------------ */

const EQUATION_EXAMPLES = [
  { label: "Propane combustion", equation: "C3H8 + O2 -> CO2 + H2O" },
  { label: "Water synthesis", equation: "H2 + O2 -> H2O" },
  { label: "Iron redox (ionic)", equation: "Fe^2+ + Cl2 -> Fe^3+ + Cl-" },
  { label: "Neutralisation (ionic)", equation: "H+(aq) + OH-(aq) -> H2O(l)" },
  { label: "Photosynthesis", equation: "CO2 + H2O -> C6H12O6 + O2" },
];

function renderBalanceResult(result: BalanceResult) {
  if (!result.ok) {
    return (
      <div role="alert" className="rounded-2xl border border-[#efd6cf] bg-[#fcf1ee] p-5 text-sm leading-6 text-[#7d493e]">
        <p className="font-semibold">This equation could not be balanced</p>
        <p className="mt-1">{result.error}</p>
        {result.species.length > 0 && (
          <p className="mt-3 text-xs text-[#8a5f55]">
            Species read: {result.species.map((item) => item.formula).join(", ")}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9b8050]">
          Balanced equation
        </p>
        <p className="mt-2 break-words font-mono text-lg font-semibold leading-8 text-[#3d3222]">
          {result.equation}
        </p>
        <p className="mt-2 text-xs leading-5 text-[#77766f]">
          Coefficients: {result.coefficients.join(" : ")}. Coefficients are the smallest positive whole-number ratio found by exact rational elimination.
        </p>
        {result.warnings.map((warning) => (
          <p key={warning} className="mt-2 rounded-xl border border-[#eadfc9] bg-[#faf5ea] px-3 py-2 text-xs leading-5 text-[#6b5837]">
            {warning}
          </p>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="overflow-hidden rounded-2xl border border-[#e8e2d7] bg-white">
          <table className="w-full text-left text-sm">
            <caption className="border-b border-[#eee9df] px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.14em] text-[#8d8a81]">
              Atom conservation
            </caption>
            <thead className="bg-[#fbfaf7] text-xs text-[#77766f]">
              <tr>
                <th className="px-4 py-2 font-medium">Element</th>
                <th className="px-4 py-2 text-right font-medium">Reactants</th>
                <th className="px-4 py-2 text-right font-medium">Products</th>
                <th className="px-4 py-2 text-right font-medium">Balanced?</th>
              </tr>
            </thead>
            <tbody>
              {result.elementTally.map((row) => (
                <tr key={row.symbol} className="border-t border-[#f0ece4]">
                  <td className="px-4 py-2 font-semibold text-[#33352f]">{row.symbol}</td>
                  <td className="px-4 py-2 text-right font-mono">{row.left}</td>
                  <td className="px-4 py-2 text-right font-mono">{row.right}</td>
                  <td className="px-4 py-2 text-right text-[#4f6a4b]">✓</td>
                </tr>
              ))}
              <tr className="border-t border-[#e8e2d7] bg-[#fbfaf7]">
                <td className="px-4 py-2 font-semibold text-[#33352f]">Net charge</td>
                <td className="px-4 py-2 text-right font-mono">
                  {result.chargeTally.left > 0 ? "+" : ""}
                  {result.chargeTally.left}
                </td>
                <td className="px-4 py-2 text-right font-mono">
                  {result.chargeTally.right > 0 ? "+" : ""}
                  {result.chargeTally.right}
                </td>
                <td className="px-4 py-2 text-right text-[#4f6a4b]">✓</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8d8a81]">
            Species read (coefficient × formula)
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {result.species.map((item, index) => (
              <li key={`${item.formula}-${index}`} className="flex items-center justify-between gap-3 rounded-xl bg-[#fbfaf7] px-3 py-2">
                <span className="font-mono text-[#4c3f2d]">
                  {result.coefficients[index]} × {formatFormula(item.formula)}
                </span>
                <span className="text-xs text-[#8d8a81]">
                  {item.side === "reactant" ? "reactant" : "product"}
                  {item.charge !== 0 ? ` · charge ${item.charge > 0 ? "+" : ""}${item.charge}` : ""}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function EquationBalancerLab() {
  const [equation, setEquation] = useState("C3H8 + O2 -> CO2 + H2O");

  const result = useMemo(() => balanceEquation(equation), [equation]);

  return (
    <SimCard
      title="Equation balancer"
      subtitle="Balance molecular and net ionic equations. The solver conserves every element and net charge, keeps ionic signs attached to their species, and selects the smallest all-positive integer coefficients."
      accent={accent}
    >
      <div className="space-y-4">
        <label className="block">
          <span className="text-sm font-semibold text-[#41443e]">
            Unbalanced equation (use + between species and {"->"} or = for the arrow)
          </span>
          <textarea
            value={equation}
            onChange={(event) => setEquation(event.target.value)}
            spellCheck={false}
            rows={2}
            aria-label="Unbalanced chemical equation"
            placeholder="e.g. Fe^2+ + Cl2 -> Fe^3+ + Cl-"
            className="mt-2 w-full resize-y rounded-xl border border-[#e3ded3] bg-white px-4 py-3 font-mono text-base text-[#33352f] outline-none focus:border-[#a58a55]"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {EQUATION_EXAMPLES.map((example) => (
            <button
              key={example.label}
              type="button"
              onClick={() => setEquation(example.equation)}
              className="rounded-full border border-[#e3ded3] bg-[#fbfaf7] px-3 py-1.5 text-xs font-medium text-[#5f6059] transition hover:border-[#c7b797]"
            >
              {example.label}
            </button>
          ))}
        </div>
        {renderBalanceResult(result)}
        <Note tone="slate">
          Enter species separated by + signs, with charges written as Fe^2+ or Fe2+ (monatomic ions), or H+ / OH- for polyatomic ions. State labels such as (aq), (s), (l) and (g) are accepted.
        </Note>
      </div>
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* Reaction energy and enthalpy explorer                               */
/* ------------------------------------------------------------------ */

export function ReactionEnergyLab() {
  const [reactionId, setReactionId] = useState(REACTION_ENERGIES[0].id);
  const [extent, setExtent] = useState(1);
  const selected =
    REACTION_ENERGIES.find((item) => item.id === reactionId) ?? REACTION_ENERGIES[0];
  const kind = classifyReactionEnergy(selected.deltaH);
  const scaled = selected.deltaH * (Number.isFinite(extent) ? extent : 0);
  const isExothermic = kind === "exothermic";
  const maxEnergy = 420;
  const reactantLevel = isExothermic ? 120 : 280;
  const productLevel = isExothermic ? 290 : 110;

  return (
    <SimCard
      title="Reaction energy & enthalpy explorer"
      subtitle="Compare exothermic and endothermic reactions using standard enthalpy changes at 25 °C and 1 bar. The energy diagram is schematic; the ΔH values are standard reference data for the equation as written."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-4">
          <SelectControl
            label="Reaction"
            value={reactionId}
            onChange={setReactionId}
            options={REACTION_ENERGIES.map((item) => ({
              value: item.id,
              label: `${item.name} (${formatDeltaH(item.deltaH)})`,
            }))}
          />
          <label className="block rounded-2xl border border-[#eee9df] bg-[#fbfaf7] p-4">
            <span className="flex items-baseline justify-between text-sm font-medium text-[#41443e]">
              <span>Amount of reaction</span>
              <span className="font-mono text-sm font-semibold" style={{ color: accent }}>
                {Number.isFinite(extent) ? extent.toFixed(2) : "—"} × equation
              </span>
            </span>
            <input
              type="range"
              min="0.25"
              max="4"
              step="0.25"
              value={Number.isFinite(extent) ? extent : 1}
              onChange={(event) => setExtent(Number(event.target.value))}
              className="mt-3 w-full cursor-pointer"
              style={{ accentColor: accent }}
            />
            <span className="mt-2 block text-xs leading-5 text-[#8d8a81]">
              Scaling multiplies the equation’s ΔH. It does not change the sign or the reaction type.
            </span>
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <Stat
              label="ΔH° (as written)"
              value={formatDeltaH(selected.deltaH)}
              sub={isExothermic ? "Exothermic: energy released" : "Endothermic: energy absorbed"}
              accent={isExothermic ? "#456b4c" : "#9b8050"}
            />
            <Stat
              label={`ΔH for ${Number.isFinite(extent) ? extent.toFixed(2) : "—"} × equation`}
              value={formatDeltaH(scaled)}
              sub={`${scaled < 0 ? "released" : "absorbed"} ${Math.abs(scaled).toFixed(1)} kJ`}
              accent={isExothermic ? "#456b4c" : "#9b8050"}
            />
          </div>
          <FormulaBox>ΔH° = ΣΔHf°(products) − ΣΔHf°(reactants)</FormulaBox>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9b8050]">
                  Standard reaction
                </p>
                <h4 className="mt-1 text-lg font-semibold text-[#2b2e29]">{selected.name}</h4>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  isExothermic ? "bg-[#e9f1e7] text-[#456b4c]" : "bg-[#f5ecd8] text-[#7a6132]"
                }`}
              >
                {selected.type}
              </span>
            </div>
            <p className="mt-3 break-words font-mono text-sm text-[#5c4c30]">
              {formatFormulaEquation(selected.equation)}
            </p>
            <svg viewBox="0 0 420 360" className="mt-3 h-auto w-full" role="img" aria-label="Reaction energy level diagram">
              <rect x="4" y="4" width="412" height="352" rx="16" fill="#ffffff" stroke="#ebe5da" />
              <line x1="44" y1="38" x2="44" y2="320" stroke="#c9c3b7" strokeWidth="2" />
              <text x="16" y="34" fontSize="10" fill="#8a887f">E</text>
              <text x="78" y="338" fontSize="10" fill="#8a887f">Reaction progress →</text>

              <line x1="78" y1={reactantLevel} x2="178" y2={reactantLevel} stroke="#5f8068" strokeWidth="5" strokeLinecap="round" />
              <line x1="242" y1={productLevel} x2="356" y2={productLevel} stroke="#9b8050" strokeWidth="5" strokeLinecap="round" />
              <path
                d={`M 178 ${reactantLevel} C 196 ${reactantLevel}, 206 ${isExothermic ? Math.max(30, productLevel - 150) : Math.max(30, reactantLevel - 150)}, 230 ${isExothermic ? Math.max(30, productLevel - 150) : Math.max(30, reactantLevel - 150)} C 242 ${isExothermic ? Math.max(30, productLevel - 150) : Math.max(30, reactantLevel - 150)}, 246 ${productLevel}, 242 ${productLevel}`}
                fill="none"
                stroke="#b9755f"
                strokeWidth="2.5"
                strokeDasharray="6 4"
              />
              <text x="104" y={reactantLevel - 12} fontSize="10" fill="#5f8068">reactants</text>
              <text x="266" y={productLevel - 12} fontSize="10" fill="#8c6d39">products</text>
              <text x="200" y={Math.max(24, Math.min(reactantLevel, productLevel) - 24)} textAnchor="middle" fontSize="9" fill="#b9755f">
                activation energy (schematic)
              </text>
              <line x1="250" y1={reactantLevel} x2="250" y2={productLevel} stroke="#242722" strokeWidth="1.2" />
              <text x="258" y={(reactantLevel + productLevel) / 2 + 4} fontSize="10" fill="#242722">
                ΔH = {formatDeltaH(selected.deltaH)}
              </text>
              <text x="210" y="318" textAnchor="middle" fontSize="9" fill="#8a887f">
                lower products = energy released to surroundings
              </text>
              <rect x="70" y="46" width="280" height="10" rx="5" fill="#f1ede6" />
              <rect
                x="70"
                y="46"
                width={Math.min(280, Math.max(6, (Math.abs(selected.deltaH) / maxEnergy) * 280))}
                height="10"
                rx="5"
                fill={isExothermic ? "#5f8068" : "#b9755f"}
              />
              <text x="210" y="72" textAnchor="middle" fontSize="9" fill="#8a887f">
                |ΔH| = {Math.abs(selected.deltaH).toFixed(1)} kJ per equation
              </text>
            </svg>
          </div>

          <div className="space-y-3 rounded-2xl border border-[#e8e2d7] bg-white p-5 text-sm leading-7 text-[#55564f]">
            <div>
              <h4 className="font-semibold text-[#2b2e29]">Where the value comes from</h4>
              <p className="mt-1">{selected.explanation}</p>
            </div>
            <div>
              <h4 className="font-semibold text-[#2b2e29]">Real-world connection</h4>
              <p className="mt-1">{selected.context}</p>
            </div>
          </div>
        </div>
      </div>
    </SimCard>
  );
}

function formatFormulaEquation(equation: string): string {
  return equation.replaceAll("<=>", "⇌").replaceAll("->", "→");
}
