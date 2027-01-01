/** Ion-product constant for water at 25 °C (mol² dm⁻⁶). */
export const KW = 1e-14;
/** Neutral pH at 25 °C from water autoionization. */
export const NEUTRAL_PH = 7;

function isValidNonNegative(value: number): boolean {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

/** pH from hydrogen-ion concentration in mol/dm³. Returns NaN for non-physical input. */
export function pHFromHydrogen(hPlus: number): number {
  if (!(hPlus > 0) || !Number.isFinite(hPlus)) return Number.NaN;
  return -Math.log10(hPlus);
}

/** pOH from hydroxide-ion concentration in mol/dm³. Returns NaN for non-physical input. */
export function pOHFromHydroxide(oh: number): number {
  if (!(oh > 0) || !Number.isFinite(oh)) return Number.NaN;
  return -Math.log10(oh);
}

/**
 * Exact hydrogen-ion concentration for a strong monoprotic acid of analytical
 * concentration C, including water autoionization:
 *   h = C + Kw/h  →  h = (C + √(C² + 4Kw)) / 2
 */
export function strongAcidHydrogen(concentration: number): number {
  if (!isValidNonNegative(concentration)) return Number.NaN;
  if (concentration === 0) return Math.sqrt(KW);
  return (concentration + Math.sqrt(concentration * concentration + 4 * KW)) / 2;
}

export function strongAcidPH(concentration: number): number {
  return pHFromHydrogen(strongAcidHydrogen(concentration));
}

/** Exact hydroxide-ion concentration for a strong monoprotic base including water. */
export function strongBaseHydroxide(concentration: number): number {
  if (!isValidNonNegative(concentration)) return Number.NaN;
  if (concentration === 0) return Math.sqrt(KW);
  return (concentration + Math.sqrt(concentration * concentration + 4 * KW)) / 2;
}

export function strongBasePH(concentration: number): number {
  const oh = strongBaseHydroxide(concentration);
  if (!Number.isFinite(oh)) return Number.NaN;
  return 14 - pOHFromHydroxide(oh);
}

export type WeakAcidResult = {
  hPlus: number;
  pH: number;
  degree: number;
  concentration: number;
  ka: number;
};

/**
 * Solve x = Ka·C/(Ka + x) + Kw/x where x is [H+] for a weak acid (or [OH−]
 * when solving a weak base with Kb). Water autoionization is included, so the
 * result tends to pH 7 in the infinitely dilute limit.
 */
function solveWeakEquilibrium(concentration: number, k: number): number {
  if (!isValidNonNegative(concentration) || !(k > 0) || !Number.isFinite(k)) {
    return Number.NaN;
  }
  if (concentration === 0) return Math.sqrt(KW);

  const residual = (x: number) => x - (k * concentration) / (k + x) - KW / x;
  let low = 1e-18;
  let high = Math.max(concentration, 1) + 1;
  // residual(low) is dominated by −Kw/low < 0; residual(high) > 0.
  for (let iteration = 0; iteration < 200; iteration += 1) {
    const middle = (low + high) / 2;
    if (residual(middle) > 0) high = middle;
    else low = middle;
  }
  return (low + high) / 2;
}

/** Solve a weak monoprotic acid (HA ⇌ H+ + A−) with Ka including water autoionization. */
export function weakAcidPH(concentration: number, ka: number): WeakAcidResult {
  if (!isValidNonNegative(concentration) || !(ka > 0) || !Number.isFinite(ka)) {
    return { hPlus: Number.NaN, pH: Number.NaN, degree: 0, concentration, ka };
  }
  const h = solveWeakEquilibrium(concentration, ka);
  if (!Number.isFinite(h)) {
    return { hPlus: Number.NaN, pH: Number.NaN, degree: 0, concentration, ka };
  }
  const dissociated = (ka * concentration) / (ka + h);
  return {
    hPlus: h,
    pH: pHFromHydrogen(h),
    degree: concentration > 0 ? dissociated / concentration : 0,
    concentration,
    ka,
  };
}

/** Solve a weak monoprotic base (B + H2O ⇌ BH+ + OH−) with Kb including water autoionization. */
export function weakBasePH(concentration: number, kb: number): WeakAcidResult & { pOH: number } {
  if (!isValidNonNegative(concentration) || !(kb > 0) || !Number.isFinite(kb)) {
    return {
      hPlus: Number.NaN,
      pH: Number.NaN,
      pOH: Number.NaN,
      degree: 0,
      concentration,
      ka: kb,
    };
  }
  const oh = solveWeakEquilibrium(concentration, kb);
  if (!Number.isFinite(oh)) {
    return {
      hPlus: Number.NaN,
      pH: Number.NaN,
      pOH: Number.NaN,
      degree: 0,
      concentration,
      ka: kb,
    };
  }
  const pOH = pOHFromHydroxide(oh);
  const protonated = (kb * concentration) / (kb + oh);
  return {
    hPlus: KW / oh,
    pH: 14 - pOH,
    pOH,
    degree: concentration > 0 ? protonated / concentration : 0,
    concentration,
    ka: kb,
  };
}

export function dilutionFinalConcentration(c1: number, v1: number, v2: number): number {
  if (!isValidNonNegative(c1) || !isValidNonNegative(v1) || !(v2 > 0) || !Number.isFinite(v2)) {
    return Number.NaN;
  }
  return (c1 * v1) / v2;
}

export function dilutionRequiredVolume(c1: number, c2: number, v2: number): number {
  if (!(c1 > 0) || !isValidNonNegative(c2) || !isValidNonNegative(v2) || !Number.isFinite(c1)) {
    return Number.NaN;
  }
  return (c2 * v2) / c1;
}

export type Indicator = {
  id: string;
  name: string;
  range: [number, number];
  lowColor: string;
  highColor: string;
  lowLabel: string;
  highLabel: string;
};

export const INDICATORS: Indicator[] = [
  {
    id: "methyl-orange",
    name: "Methyl orange",
    range: [3.1, 4.4],
    lowColor: "#ef4444",
    highColor: "#facc15",
    lowLabel: "red (acidic)",
    highLabel: "yellow (basic)",
  },
  {
    id: "bromothymol",
    name: "Bromothymol blue",
    range: [6.0, 7.6],
    lowColor: "#eab308",
    highColor: "#2563eb",
    lowLabel: "yellow (acidic)",
    highLabel: "blue (basic)",
  },
  {
    id: "phenolphthalein",
    name: "Phenolphthalein",
    range: [8.2, 10.0],
    lowColor: "#e2e8f0",
    highColor: "#ec4899",
    lowLabel: "colourless (acidic)",
    highLabel: "pink (basic)",
  },
  {
    id: "litmus",
    name: "Litmus",
    range: [5.0, 8.0],
    lowColor: "#dc2626",
    highColor: "#3b82f6",
    lowLabel: "red (acidic)",
    highLabel: "blue (basic)",
  },
];

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function mixColor(a: string, b: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(a);
  const [r2, g2, b2] = hexToRgb(b);
  const clamp = (value: number) => Math.max(0, Math.min(255, Math.round(value)));
  const r = clamp(r1 + (r2 - r1) * t);
  const g = clamp(g1 + (g2 - g1) * t);
  const bl = clamp(b1 + (b2 - b1) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

export function indicatorColor(
  indicator: Indicator,
  pH: number,
): { color: string; label: string; inRange: boolean } {
  if (!Number.isFinite(pH)) {
    return { color: indicator.lowColor, label: "pH unavailable", inRange: false };
  }
  const [low, high] = indicator.range;
  if (pH <= low) return { color: indicator.lowColor, label: indicator.lowLabel, inRange: false };
  if (pH >= high) return { color: indicator.highColor, label: indicator.highLabel, inRange: false };
  const t = (pH - low) / (high - low);
  return {
    color: mixColor(indicator.lowColor, indicator.highColor, t),
    label: `transition (${indicator.lowLabel.split(" ")[0]} → ${indicator.highLabel.split(" ")[0]})`,
    inRange: true,
  };
}

/** Approximate universal indicator colour across the 0–14 scale. */
export function universalIndicatorColor(pH: number): string {
  if (!Number.isFinite(pH)) return "#64748b";
  const stops: { pH: number; color: string }[] = [
    { pH: 0, color: "#dc2626" },
    { pH: 2, color: "#f97316" },
    { pH: 4, color: "#facc15" },
    { pH: 6, color: "#84cc16" },
    { pH: 7, color: "#22c55e" },
    { pH: 8, color: "#14b8a6" },
    { pH: 10, color: "#3b82f6" },
    { pH: 12, color: "#6366f1" },
    { pH: 14, color: "#7e22ce" },
  ];
  const clamped = Math.max(0, Math.min(14, pH));
  for (let i = 0; i < stops.length - 1; i += 1) {
    if (clamped >= stops[i].pH && clamped <= stops[i + 1].pH) {
      const t = (clamped - stops[i].pH) / (stops[i + 1].pH - stops[i].pH);
      return mixColor(stops[i].color, stops[i + 1].color, t);
    }
  }
  return stops[stops.length - 1].color;
}

/**
 * pH after mixing strong monoprotic acid and base. Water autoionization is
 * included exactly: with net strong-acid concentration d = (n_acid − n_base)/V,
 *   h = (d + √(d² + 4Kw)) / 2
 * The expression remains valid for negative d (excess base).
 */
export function calculateTitrationPH(
  acidMoles: number,
  baseMoles: number,
  totalVolume: number,
): number {
  if (
    !isValidNonNegative(acidMoles) ||
    !isValidNonNegative(baseMoles) ||
    !(totalVolume > 0) ||
    !Number.isFinite(totalVolume)
  ) {
    return Number.NaN;
  }
  const d = (acidMoles - baseMoles) / totalVolume;
  const discriminant = Math.sqrt(d * d + 4 * KW);
  const h = d >= 0 ? (d + discriminant) / 2 : (2 * KW) / (discriminant - d);
  return pHFromHydrogen(h);
}


export type BufferPHResult = {
  initialPH: number;
  finalPH: number;
  changePH: number;
  acidMolesAfter: number;
  conjugateBaseMolesAfter: number;
};

/**
 * Estimate the pH of an acidic buffer using the Henderson–Hasselbalch
 * relationship. Positive addedStrongAcidMoles adds strong acid; negative
 * values represent an equivalent addition of strong base. Returns null
 * when the buffer components are invalid or one component is exhausted.
 */
export function calculateBufferPH(
  pKa: number,
  acidMoles: number,
  conjugateBaseMoles: number,
  addedStrongAcidMoles = 0,
): BufferPHResult | null {
  if (
    !Number.isFinite(pKa) ||
    !Number.isFinite(acidMoles) ||
    !Number.isFinite(conjugateBaseMoles) ||
    !Number.isFinite(addedStrongAcidMoles) ||
    acidMoles <= 0 ||
    conjugateBaseMoles <= 0
  ) {
    return null;
  }

  const acidMolesAfter = acidMoles + addedStrongAcidMoles;
  const conjugateBaseMolesAfter = conjugateBaseMoles - addedStrongAcidMoles;
  if (acidMolesAfter <= 0 || conjugateBaseMolesAfter <= 0) return null;

  const initialPH = pKa + Math.log10(conjugateBaseMoles / acidMoles);
  const finalPH = pKa + Math.log10(conjugateBaseMolesAfter / acidMolesAfter);
  if (!Number.isFinite(initialPH) || !Number.isFinite(finalPH)) return null;

  return {
    initialPH,
    finalPH,
    changePH: finalPH - initialPH,
    acidMolesAfter,
    conjugateBaseMolesAfter,
  };
}


export type SaltHydrolysisType =
  | "strong-acid-strong-base"
  | "weak-acid-strong-base"
  | "strong-acid-weak-base";

export type SaltHydrolysisResult = {
  pH: number;
  classification: "acidic" | "neutral" | "alkaline";
  hydrolysisIonConcentration: number;
};

/**
 * Estimate salt-solution pH at 25 °C for common strong/weak acid-base pairs.
 * For weak-acid anions and weak-base cations, uses the simple quadratic
 * equilibrium approximation and neglects activity effects and water
 * autoionisation. Returns null for invalid inputs.
 */
export function calculateSaltHydrolysisPH(
  type: SaltHydrolysisType,
  concentration: number,
  pKaOrPKb = 4.76,
): SaltHydrolysisResult | null {
  const kw = 1e-14;
  if (
    !Number.isFinite(concentration) ||
    concentration <= 0 ||
    !Number.isFinite(pKaOrPKb) ||
    pKaOrPKb < 0 ||
    pKaOrPKb > 14
  ) {
    return null;
  }

  if (type === "strong-acid-strong-base") {
    return {
      pH: 7,
      classification: "neutral",
      hydrolysisIonConcentration: 0,
    };
  }

  if (type === "weak-acid-strong-base") {
    const ka = 10 ** -pKaOrPKb;
    const kb = kw / ka;
    const hydroxide = (-kb + Math.sqrt(kb * kb + 4 * kb * concentration)) / 2;
    if (!Number.isFinite(hydroxide) || hydroxide <= 0) return null;
    const pH = 14 + Math.log10(hydroxide);
    return {
      pH,
      classification: pH > 7 ? "alkaline" : "neutral",
      hydrolysisIonConcentration: hydroxide,
    };
  }

  if (type === "strong-acid-weak-base") {
    const kb = 10 ** -pKaOrPKb;
    const ka = kw / kb;
    const hydronium = (-ka + Math.sqrt(ka * ka + 4 * ka * concentration)) / 2;
    if (!Number.isFinite(hydronium) || hydronium <= 0) return null;
    const pH = -Math.log10(hydronium);
    return {
      pH,
      classification: pH < 7 ? "acidic" : "neutral",
      hydrolysisIonConcentration: hydronium,
    };
  }

  return null;
}
