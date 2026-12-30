export type ReactionEnergyPreset = {
  id: string;
  name: string;
  equation: string;
  deltaH: number;
  type: "Exothermic" | "Endothermic";
  explanation: string;
  context: string;
  note?: string;
};

/**
 * Curated standard reaction enthalpy changes (kJ per equation as written at
 * 298 K, 1 bar). Values are consistent with standard enthalpies of formation
 * from IUPAC/NIST reference data, rounded for teaching.
 */
export const REACTION_ENERGIES: ReactionEnergyPreset[] = [
  {
    id: "water-synthesis",
    name: "Formation of liquid water",
    equation: "2H2(g) + O2(g) -> 2H2O(l)",
    deltaH: -571.7,
    type: "Exothermic",
    explanation:
      "Two moles of liquid water have a standard enthalpy of formation of 2 × (−285.83) = −571.66 kJ, so the reaction releases 571.7 kJ for the equation as written (285.8 kJ per mole of H2O).",
    context: "Hydrogen fuel cells and combustion release energy through this reaction.",
  },
  {
    id: "methane-combustion",
    name: "Complete combustion of methane (liquid water)",
    equation: "CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)",
    deltaH: -890.3,
    type: "Exothermic",
    explanation:
      "Using ΔHf°(CH4,g) = −74.9, ΔHf°(CO2,g) = −393.5 and ΔHf°(H2O,l) = −285.8 kJ/mol: products − reactants = [−393.5 + 2(−285.8)] − (−74.9) = −890.3 kJ per mole of methane.",
    context: "Natural gas (mainly methane) is used for cooking and heating; the energy released drives useful work and heating.",
  },
  {
    id: "methane-water-gas",
    name: "Methane combustion forming water vapour",
    equation: "CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)",
    deltaH: -802.3,
    type: "Exothermic",
    explanation:
      "Gaseous water has ΔHf° = −241.8 kJ/mol instead of −285.8 kJ/mol for liquid water. The difference (2 × 44.0 = 88.0 kJ) is the enthalpy needed to vaporise two moles of water, so less energy is released: −802.3 kJ.",
    context: "Flue gases leave hot appliances as water vapour, which is why condensation boilers recover extra heat.",
  },
  {
    id: "haber",
    name: "Haber process (ammonia synthesis)",
    equation: "N2(g) + 3H2(g) -> 2NH3(g)",
    deltaH: -92.2,
    type: "Exothermic",
    explanation:
      "From ΔHf°(NH3,g) = −46.1 kJ/mol, forming two moles of ammonia gives 2 × (−46.1) = −92.2 kJ. Because the reaction is exothermic and reduces gas moles, higher pressure and moderate temperature favour ammonia yield.",
    context: "Industrial ammonia production for fertilisers; linked to the equilibrium simulation in the chemistry lab.",
  },
  {
    id: "limestone-decomposition",
    name: "Thermal decomposition of limestone",
    equation: "CaCO3(s) -> CaO(s) + CO2(g)",
    deltaH: 178.3,
    type: "Endothermic",
    explanation:
      "Using ΔHf°(CaCO3,s) = −1206.9, ΔHf°(CaO,s) = −635.1 and ΔHf°(CO2,g) = −393.5 kJ/mol: [−635.1 − 393.5] − (−1206.9) = +178.3 kJ per mole of limestone. Heat must be supplied.",
    context: "Lime kilns produce quicklime for mortar and steelmaking; the reaction also releases carbon dioxide.",
  },
  {
    id: "neutralisation",
    name: "Strong acid–base neutralisation (net ionic)",
    equation: "H+(aq) + OH-(aq) -> H2O(l)",
    deltaH: -55.8,
    type: "Exothermic",
    explanation:
      "Forming liquid water from aqueous H+ and OH− releases about 55.8 kJ per mole of water at 25 °C (ΔHf° OH−(aq) = −230.0, H2O(l) = −285.8 kJ/mol). This is the net ionic process behind strong acid–base neutralisation.",
    context: "Explains why a neutralisation mixture warms up; the value is slightly different for weak acids because they must first ionise.",
  },
  {
    id: "respiration",
    name: "Aerobic respiration / glucose combustion",
    equation: "C6H12O6(s) + 6O2(g) -> 6CO2(g) + 6H2O(l)",
    deltaH: -2802.7,
    type: "Exothermic",
    explanation:
      "Glucose has ΔHf° ≈ −1273.3 kJ/mol. Products: 6(−393.5) + 6(−285.8) = −4075.8 kJ; reactants: −1273.3 kJ; ΔH = −2802.7 kJ per mole of glucose. Cells couple this energy release to ATP synthesis rather than releasing it all as heat.",
    context: "Links chemistry to biology: respiration is the controlled reverse of photosynthesis.",
  },
  {
    id: "photosynthesis",
    name: "Photosynthesis (reverse of respiration)",
    equation: "6CO2(g) + 6H2O(l) -> C6H12O6(s) + 6O2(g)",
    deltaH: 2802.7,
    type: "Endothermic",
    explanation:
      "This is the reverse of aerobic respiration, so ΔH = +2802.7 kJ per mole of glucose. Light energy absorbed by chlorophyll drives this endothermic reaction.",
    context: "The energy stored in glucose and other biomass originates from sunlight.",
  },
  {
    id: "ethene-hydrogenation",
    name: "Hydrogenation of ethene",
    equation: "C2H4(g) + H2(g) -> C2H6(g)",
    deltaH: -136.5,
    type: "Exothermic",
    explanation:
      "ΔHf°(C2H4,g) = +52.5 kJ/mol and ΔHf°(C2H6,g) = −84.0 kJ/mol, so ΔH = −84.0 − 52.5 = −136.5 kJ per mole of ethene. Converting a C=C double bond into C–C single bonds releases energy.",
    context: "Catalytic hydrogenation is used in food processing and in making saturated hydrocarbons.",
  },
];

export type EnergyClass = "exothermic" | "endothermic" | "thermoneutral";

export function classifyReactionEnergy(deltaH: number): EnergyClass {
  if (!Number.isFinite(deltaH)) return "thermoneutral";
  if (deltaH < 0) return "exothermic";
  if (deltaH > 0) return "endothermic";
  return "thermoneutral";
}

export function reactionEnergyById(id: string): ReactionEnergyPreset | null {
  return REACTION_ENERGIES.find((item) => item.id === id) ?? null;
}

export function formatDeltaH(deltaH: number): string {
  if (!Number.isFinite(deltaH)) return "—";
  const sign = deltaH > 0 ? "+" : deltaH < 0 ? "−" : "";
  return `${sign}${Math.abs(deltaH).toFixed(1)} kJ`;
}

/** Energy change per mole of a chosen product or reactant when its coefficient is known. */
export function energyPerMole(deltaH: number, coefficient: number): number {
  if (!Number.isFinite(deltaH) || !Number.isFinite(coefficient) || coefficient === 0) {
    return Number.NaN;
  }
  return deltaH / Math.abs(coefficient);
}
