import { describe, expect, it } from "vitest";
import {
  balanceEquation,
  splitEquation,
  splitSpeciesSide,
} from "@/lib/chemistry/balance";
import {
  compositionBreakdown,
  extractFormulaCharge,
  formatCharge,
  formatFormula,
  molarMass,
  normalizeFormulaText,
  parseFormula,
} from "@/lib/chemistry/formula";
import {
  KW,
  calculateTitrationPH,
  calculateBufferPH,
  calculateSaltHydrolysisPH,
  indicatorColor,
  INDICATORS,
  pHFromHydrogen,
  strongAcidPH,
  strongBasePH,
  weakAcidPH,
  weakBasePH,
} from "@/lib/chemistry/ph";
import {
  REACTION_ENERGIES,
  classifyReactionEnergy,
  energyPerMole,
  formatDeltaH,
  reactionEnergyById,
} from "@/lib/chemistry/thermochemistry";

describe("formula parsing and molar mass", () => {
  it("parses simple, bracketed and hydrated formulas", () => {
    const water = parseFormula("H2O");
    expect(water.counts).toEqual({ H: 2, O: 1 });
    expect(water.mass).toBeCloseTo(18.015, 2);
    expect(water.charge).toBe(0);

    const alumLike = parseFormula("Al2(SO4)3");
    expect(alumLike.counts).toEqual({ Al: 2, S: 3, O: 12 });

    const hydrate = parseFormula("CuSO4·5H2O");
    expect(hydrate.counts).toEqual({ Cu: 1, S: 1, O: 9, H: 10 });
    expect(hydrate.mass).toBeCloseTo(249.68, 1);
  });

  it("parses nested brackets and unicode subscripts", () => {
    const complexIon = parseFormula("[Fe(CN)6]^3-");
    expect(complexIon.counts).toEqual({ Fe: 1, C: 6, N: 6 });
    expect(complexIon.charge).toBe(-3);

    expect(normalizeFormulaText("SO₄²⁻")).toBe("SO4^2-");
    expect(parseFormula("SO₄²⁻")).toMatchObject({
      counts: { S: 1, O: 4 },
      charge: -2,
    });
    expect(parseFormula("Ca(OH)₂").counts).toEqual({ Ca: 1, O: 2, H: 2 });
  });

  it("handles ionic charges in caret and bare notation", () => {
    expect(parseFormula("NH4+")).toMatchObject({ counts: { N: 1, H: 4 }, charge: 1 });
    expect(parseFormula("NH4^+")).toMatchObject({ counts: { N: 1, H: 4 }, charge: 1 });
    expect(parseFormula("SO4^2-")).toMatchObject({ counts: { S: 1, O: 4 }, charge: -2 });
    expect(parseFormula("Fe3+")).toMatchObject({ counts: { Fe: 1 }, charge: 3 });
    expect(parseFormula("Ca2+")).toMatchObject({ counts: { Ca: 1 }, charge: 2 });
    expect(parseFormula("Cl-")).toMatchObject({ counts: { Cl: 1 }, charge: -1 });
    expect(parseFormula("Na+(aq)")).toMatchObject({ counts: { Na: 1 }, charge: 1 });
    expect(extractFormulaCharge("OH-")).toEqual({ body: "OH", charge: -1 });
  });

  it("formats formulas cleanly with subscripts and superscript charges", () => {
    expect(formatFormula("H2SO4")).toBe("H₂SO₄");
    expect(formatFormula("SO4^2-")).toBe("SO₄²⁻");
    expect(formatFormula("NH4+")).toBe("NH₄⁺");
    expect(formatCharge(1)).toBe("⁺");
    expect(formatCharge(-2)).toBe("²⁻");
    expect(formatCharge(0)).toBe("");
    expect(molarMass("NaCl")).toBeCloseTo(58.44, 1);
    expect(compositionBreakdown("H2O")[0].symbol).toBe("O");
  });

  it("rejects malformed formulas with clear errors", () => {
    for (const bad of ["", "H2O)", "(H2O", "H2()", "Xx2", "H2O·", "H0", "H2O^0+"]) {
      expect(() => parseFormula(bad), bad).toThrow();
    }
  });
});

describe("equation balancing", () => {
  it("balances standard combustion and synthesis equations", () => {
    const water = balanceEquation("H2 + O2 -> H2O");
    expect(water.ok).toBe(true);
    if (!water.ok) return;
    expect(water.coefficients).toEqual([2, 1, 2]);
    expect(water.equation).toBe("2H₂ + O₂ → 2H₂O");
    expect(water.chargeTally).toEqual({ left: 0, right: 0 });

    const propane = balanceEquation("C3H8 + O2 -> CO2 + H2O");
    expect(propane.ok).toBe(true);
    if (propane.ok) expect(propane.coefficients).toEqual([1, 5, 3, 4]);
  });

  it("keeps ionic charge signs attached when splitting species", () => {
    expect(splitSpeciesSide("Fe^2+ + Cl2")).toEqual(["Fe^2+", "Cl2"]);
    expect(splitSpeciesSide("H+ + OH-")).toEqual(["H+", "OH-"]);
    expect(splitEquation("Fe2+ + Cl2 -> Fe3+ + Cl-")).toEqual({
      left: ["Fe2+", "Cl2"],
      right: ["Fe3+", "Cl-"],
    });
  });

  it("balances net ionic equations using charge conservation", () => {
    const redox = balanceEquation("Fe^2+ + Cl2 -> Fe^3+ + Cl-");
    expect(redox.ok).toBe(true);
    if (!redox.ok) return;
    expect(redox.coefficients).toEqual([2, 1, 2, 2]);
    expect(redox.species.map((item) => item.charge)).toEqual([2, 0, 3, -1]);
    expect(redox.chargeTally).toEqual({ left: 4, right: 4 });
    expect(redox.equation).toContain("Fe²⁺");
    expect(redox.equation).toContain("Cl⁻");

    const neutralisation = balanceEquation("H+(aq) + OH-(aq) -> H2O(l)");
    expect(neutralisation.ok).toBe(true);
    if (neutralisation.ok) expect(neutralisation.coefficients).toEqual([1, 1, 1]);
  });

  it("detects impossible charge or element balances", () => {
    const chargeFail = balanceEquation("Fe^2+ -> Fe^3+");
    expect(chargeFail.ok).toBe(false);
    if (!chargeFail.ok) expect(chargeFail.error).toMatch(/charge|balance/i);

    const missingElement = balanceEquation("H2 + O2 -> H2O2X");
    expect(missingElement.ok).toBe(false);

    const unknownSymbol = balanceEquation("H2 + Xx -> H2Xx");
    expect(unknownSymbol.ok).toBe(false);
    if (!unknownSymbol.ok) expect(unknownSymbol.error).toContain("Unknown element");

    expect(balanceEquation("H2 + O2 H2O").ok).toBe(false);
  });

  it("selects the smallest all-positive integer balance when several exist", () => {
    const partial = balanceEquation("C + O2 -> CO + CO2");
    expect(partial.ok).toBe(true);
    if (!partial.ok) return;
    expect(partial.coefficients).toEqual([3, 2, 2, 1]);
    expect(partial.warnings.length).toBeGreaterThan(0);
    expect(partial.equation).toBe("3C + 2O₂ → 2CO + CO₂");

    const invalidMultiple = balanceEquation("C + O2 -> CO + CO2 + H2O");
    expect(invalidMultiple.ok).toBe(false);
  });
});

describe("pH, titration and water autoionization", () => {
  it("handles strong acids and bases at normal and extreme dilution", () => {
    expect(strongAcidPH(0.1)).toBeCloseTo(1, 3);
    expect(strongBasePH(0.1)).toBeCloseTo(13, 3);
    expect(strongAcidPH(0)).toBeCloseTo(7, 6);
    expect(strongBasePH(0)).toBeCloseTo(7, 6);
    // At 1e-8 M, water contributes comparable [H+], so pH stays just below 7.
    const veryDiluteAcid = strongAcidPH(1e-8);
    expect(veryDiluteAcid).toBeGreaterThan(6.95);
    expect(veryDiluteAcid).toBeLessThan(7);
    const veryDiluteBase = strongBasePH(1e-8);
    expect(veryDiluteBase).toBeGreaterThan(7);
    expect(veryDiluteBase).toBeLessThan(7.05);
    expect(strongAcidPH(1e-12)).toBeCloseTo(7, 3);
  });

  it("solves weak acid and weak base equilibria including water", () => {
    const acetic = weakAcidPH(0.1, 1.8e-5);
    expect(acetic.pH).toBeGreaterThan(2.7);
    expect(acetic.pH).toBeLessThan(3.0);
    expect(acetic.degree).toBeGreaterThan(0.005);
    expect(acetic.degree).toBeLessThan(0.03);

    const diluteWeakAcid = weakAcidPH(1e-8, 1.8e-5);
    expect(diluteWeakAcid.pH).toBeGreaterThan(6.9);
    expect(diluteWeakAcid.pH).toBeLessThanOrEqual(7);

    const ammonia = weakBasePH(0.1, 1.8e-5);
    expect(ammonia.pH).toBeGreaterThan(11.0);
    expect(ammonia.pH).toBeLessThan(11.3);
    expect(ammonia.pOH).toBeCloseTo(14 - ammonia.pH, 9);

    expect(weakAcidPH(0, 1.8e-5).pH).toBeCloseTo(7, 5);
    expect(weakBasePH(0, 1.8e-5).pH).toBeCloseTo(7, 5);
  });

  it("calculates titration mixtures around neutralisation and at the equivalence point", () => {
    expect(calculateTitrationPH(0, 0, 1)).toBeCloseTo(7, 9);
    expect(calculateTitrationPH(0.001, 0.001, 0.1)).toBeCloseTo(7, 9);
    expect(calculateTitrationPH(0.002, 0.001, 0.1)).toBeCloseTo(2, 3);
    expect(calculateTitrationPH(0.001, 0.002, 0.1)).toBeCloseTo(12, 3);
    // Tiny excess acid at large volume stays near neutral due to water autoionization.
    const ultraDilute = calculateTitrationPH(1e-10, 0, 1);
    expect(ultraDilute).toBeGreaterThan(6.9);
    expect(ultraDilute).toBeLessThan(7);
    expect(2 * KW).toBeCloseTo(2e-14, 20);
  });


  it("calculates buffer pH and the effect of small acid or base additions", () => {
    const equalBuffer = calculateBufferPH(4.76, 0.5, 0.5);
    expect(equalBuffer?.initialPH).toBeCloseTo(4.76, 9);
    expect(equalBuffer?.finalPH).toBeCloseTo(4.76, 9);
    expect(equalBuffer?.changePH).toBeCloseTo(0, 9);

    const addedAcid = calculateBufferPH(4.76, 0.5, 0.5, 0.1);
    expect(addedAcid?.finalPH).toBeCloseTo(4.76 + Math.log10(0.4 / 0.6), 9);
    expect(addedAcid?.changePH).toBeLessThan(0);

    const addedBase = calculateBufferPH(4.76, 0.5, 0.5, -0.1);
    expect(addedBase?.finalPH).toBeCloseTo(4.76 + Math.log10(0.6 / 0.4), 9);
    expect(addedBase?.changePH).toBeGreaterThan(0);
  });

  it("rejects invalid or exhausted buffer components", () => {
    expect(calculateBufferPH(Number.NaN, 0.5, 0.5)).toBeNull();
    expect(calculateBufferPH(4.76, 0, 0.5)).toBeNull();
    expect(calculateBufferPH(4.76, 0.5, 0)).toBeNull();
    expect(calculateBufferPH(4.76, 0.5, 0.5, 0.5)).toBeNull();
    expect(calculateBufferPH(4.76, 0.5, 0.5, -0.5)).toBeNull();
  });


  it("models neutral, alkaline and acidic salt hydrolysis cases", () => {
    const neutralSalt = calculateSaltHydrolysisPH("strong-acid-strong-base", 0.1);
    const alkalineSalt = calculateSaltHydrolysisPH("weak-acid-strong-base", 0.1, 4.76);
    const acidicSalt = calculateSaltHydrolysisPH("strong-acid-weak-base", 0.1, 4.74);

    expect(neutralSalt?.pH).toBe(7);
    expect(neutralSalt?.classification).toBe("neutral");
    expect(alkalineSalt?.pH).toBeGreaterThan(7);
    expect(alkalineSalt?.classification).toBe("alkaline");
    expect(acidicSalt?.pH).toBeLessThan(7);
    expect(acidicSalt?.classification).toBe("acidic");
  });

  it("rejects invalid salt hydrolysis model inputs", () => {
    expect(calculateSaltHydrolysisPH("weak-acid-strong-base", 0, 4.76)).toBeNull();
    expect(calculateSaltHydrolysisPH("strong-acid-weak-base", 0.1, 20)).toBeNull();
    expect(calculateSaltHydrolysisPH("strong-acid-strong-base", Number.NaN)).toBeNull();
  });

  it("handles invalid inputs and indicator edge cases safely", () => {
    expect(Number.isNaN(pHFromHydrogen(0))).toBe(true);
    expect(Number.isNaN(pHFromHydrogen(-1))).toBe(true);
    expect(Number.isNaN(strongAcidPH(-0.1))).toBe(true);
    expect(Number.isNaN(strongAcidPH(Number.NaN))).toBe(true);
    expect(Number.isNaN(strongBasePH(-1))).toBe(true);
    expect(Number.isNaN(weakAcidPH(-1, 1.8e-5).pH)).toBe(true);
    expect(Number.isNaN(weakAcidPH(0.1, 0).pH)).toBe(true);
    expect(Number.isNaN(weakBasePH(0.1, -1).pH)).toBe(true);
    expect(Number.isNaN(calculateTitrationPH(0.1, 0.1, 0))).toBe(true);
    expect(Number.isNaN(calculateTitrationPH(-0.1, 0.1, 1))).toBe(true);

    const phenolphthalein = INDICATORS.find((item) => item.id === "phenolphthalein");
    expect(phenolphthalein).toBeDefined();
    if (!phenolphthalein) return;
    expect(indicatorColor(phenolphthalein, 7).color).toBe(phenolphthalein.lowColor);
    expect(indicatorColor(phenolphthalein, 12).inRange).toBe(false);
    expect(indicatorColor(phenolphthalein, 9).inRange).toBe(true);
    expect(indicatorColor(phenolphthalein, Number.NaN).label).toMatch(/unavailable/i);
  });
});

describe("reaction energy reference data", () => {
  it("has consistent exothermic/endothermic presets and accurate known values", () => {
    expect(REACTION_ENERGIES.length).toBeGreaterThanOrEqual(8);
    for (const preset of REACTION_ENERGIES) {
      expect(Number.isFinite(preset.deltaH)).toBe(true);
      expect(preset.deltaH).not.toBe(0);
      expect(preset.type).toBe(preset.deltaH < 0 ? "Exothermic" : "Endothermic");
      expect(classifyReactionEnergy(preset.deltaH)).toBe(
        preset.deltaH < 0 ? "exothermic" : "endothermic",
      );
      expect(preset.equation).toContain("->");
    }
    expect(reactionEnergyById("haber")?.deltaH).toBeCloseTo(-92.2, 1);
    expect(reactionEnergyById("limestone-decomposition")?.deltaH).toBeCloseTo(178.3, 1);
    expect(reactionEnergyById("missing")).toBeNull();
    expect(formatDeltaH(-92.2)).toBe("−92.2 kJ");
    expect(formatDeltaH(178.3)).toBe("+178.3 kJ");
    expect(energyPerMole(-571.7, 2)).toBeCloseTo(-285.85, 2);
    expect(Number.isNaN(energyPerMole(-10, 0))).toBe(true);
  });

  it("keeps all standard-state reaction equations atom- and charge-balanced", () => {
    for (const preset of REACTION_ENERGIES) {
      const result = balanceEquation(preset.equation);
      expect(result.ok, `${preset.id}: ${result.ok ? "" : result.error}`).toBe(true);
      if (result.ok) {
        expect(result.coefficients.every((value) => value > 0)).toBe(true);
      }
    }
  });
});
