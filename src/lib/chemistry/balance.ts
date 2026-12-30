import { ELEMENT_BY_SYMBOL } from "@/data/chemistry/elements";
import { formatFormula, parseFormula } from "./formula";

type Fraction = { n: bigint; d: bigint };

function gcd(a: bigint, b: bigint): bigint {
  let x = a < 0n ? -a : a;
  let y = b < 0n ? -b : b;
  while (y !== 0n) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x === 0n ? 1n : x;
}

function makeFraction(n: bigint, d: bigint = 1n): Fraction {
  if (d === 0n) throw new Error("Division by zero.");
  if (d < 0n) {
    n = -n;
    d = -d;
  }
  if (n === 0n) return { n: 0n, d: 1n };
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}

const F = {
  add: (a: Fraction, b: Fraction) => makeFraction(a.n * b.d + b.n * a.d, a.d * b.d),
  sub: (a: Fraction, b: Fraction) => makeFraction(a.n * b.d - b.n * a.d, a.d * b.d),
  mul: (a: Fraction, b: Fraction) => makeFraction(a.n * b.n, a.d * b.d),
  div: (a: Fraction, b: Fraction) => makeFraction(a.n * b.d, a.d * b.n),
  neg: (a: Fraction) => makeFraction(-a.n, a.d),
  isZero: (a: Fraction) => a.n === 0n,
};

export type ReactionSide = "reactant" | "product";

export type Species = {
  input: string;
  formula: string;
  side: ReactionSide;
  charge: number;
  parseError?: string;
};

export type BalanceResult =
  | {
      ok: true;
      coefficients: number[];
      species: Species[];
      equation: string;
      elementTally: { symbol: string; left: number; right: number }[];
      chargeTally: { left: number; right: number };
      molarMasses: number[];
      warnings: string[];
    }
  | { ok: false; error: string; species: Species[] };

const ARROW_PATTERN = /\s*(?:<==>|<=>|<->|⇌|⇄|↔|⟷|->|→|⟶|=>|=)\s*/;
const CHARGE_PLUS = "\u0001";
const CHARGE_MINUS = "\u0002";

function cleanSpeciesTerm(raw: string): string {
  return raw
    .trim()
    .replace(/\s+/g, " ")
    .replace(/^(\d+)\s*/, "")
    .replace(/\s+/g, "");
}

function restoreChargeMarkers(text: string): string {
  return text.replaceAll(CHARGE_PLUS, "+").replaceAll(CHARGE_MINUS, "-");
}

/**
 * Split one side of an equation on "+" separators while keeping ionic charge
 * signs attached to their species (e.g. "Fe^2+ + Cl2" → ["Fe^2+", "Cl2"]).
 */
export function splitSpeciesSide(side: string): string[] {
  const withCaretMarkers = side.replace(/\^\s*(\d*)\s*([+-])/g, (_match, digits: string, sign: string) =>
    `^${digits}${sign === "+" ? CHARGE_PLUS : CHARGE_MINUS}`,
  );
  const parts: string[] = [];
  let current = "";
  for (let index = 0; index < withCaretMarkers.length; index += 1) {
    const char = withCaretMarkers[index];
    if (char === "+" || char === "-") {
      const previous = index > 0 ? withCaretMarkers[index - 1] : undefined;
      const next = index + 1 < withCaretMarkers.length ? withCaretMarkers[index + 1] : undefined;
      const previousIsBoundary = previous === undefined || /\s/.test(previous);
      const nextIsBoundary = next === undefined || /\s/.test(next) || next === "+";
      const followedByState = next === "(" && /^\((?:s|l|g|aq)\)/i.test(withCaretMarkers.slice(index + 1));
      const followedByClose = next === ")";
      // A sign attached to a formula and followed by whitespace/end/state is a charge.
      // A sign preceded by whitespace (or at the start) is a species separator.
      const isCharge = !previousIsBoundary && (nextIsBoundary || followedByState || followedByClose);
      if (isCharge) {
        current += char === "+" ? CHARGE_PLUS : CHARGE_MINUS;
      } else {
        parts.push(current);
        current = "";
      }
      continue;
    }
    current += char;
  }
  parts.push(current);
  return parts
    .map((part) => cleanSpeciesTerm(restoreChargeMarkers(part)))
    .filter(Boolean);
}

export function splitEquation(input: string): { left: string[]; right: string[] } | null {
  const arrowMatch = ARROW_PATTERN.exec(input);
  if (!arrowMatch) return null;
  const left = input.slice(0, arrowMatch.index);
  const right = input.slice(arrowMatch.index + arrowMatch[0].length);
  return { left: splitSpeciesSide(left), right: splitSpeciesSide(right) };
}

function lcm(a: bigint, b: bigint): bigint {
  return (a / gcd(a, b)) * b;
}

type BasisVector = Fraction[];

function toPrimitiveIntegerVector(vector: Fraction[]): number[] | null {
  let common = 1n;
  for (const value of vector) common = lcm(common, value.d);
  const ints = vector.map((value) => (value.n * common) / value.d);
  let divisor = 0n;
  for (const value of ints) divisor = gcd(divisor, value);
  if (divisor === 0n) return null;
  const primitive = ints.map((value) => Number(value / divisor));
  if (primitive.some((value) => !Number.isSafeInteger(value))) return null;
  return primitive;
}

function isAllPositive(vector: number[]): boolean {
  return vector.every((value) => value > 0);
}

function isAllNegative(vector: number[]): boolean {
  return vector.every((value) => value < 0);
}

function compareSolutions(a: number[], b: number[]): number {
  const sumA = a.reduce((sum, value) => sum + value, 0);
  const sumB = b.reduce((sum, value) => sum + value, 0);
  if (sumA !== sumB) return sumA - sumB;
  const maxA = Math.max(...a);
  const maxB = Math.max(...b);
  if (maxA !== maxB) return maxA - maxB;
  for (let index = 0; index < a.length; index += 1) {
    if (a[index] !== b[index]) return a[index] - b[index];
  }
  return 0;
}

/**
 * Search rational nullspace combinations for the smallest all-positive
 * integer balance. Free variables are integers; any rational solution yields
 * the same primitive integer vector after clearing denominators.
 */
function findMinimalPositiveBalance(basis: BasisVector[], speciesCount: number): number[] | null {
  if (basis.length === 1) {
    const primitive = toPrimitiveIntegerVector(basis[0]);
    if (!primitive) return null;
    if (isAllPositive(primitive)) return primitive;
    if (isAllNegative(primitive)) return primitive.map((value) => -value);
    return null;
  }

  // Keep the search bounded but large enough for textbook equations.
  const maxMagnitude = basis.length === 2 ? 8 : basis.length === 3 ? 5 : basis.length === 4 ? 3 : 2;
  let best: number[] | null = null;
  const coefficients: number[] = new Array(basis.length).fill(0);
  const seen = new Set<string>();

  const visit = (level: number) => {
    if (level === basis.length) {
      if (coefficients.every((value) => value === 0)) return;
      const combined: Fraction[] = Array.from({ length: speciesCount }, () => makeFraction(0n));
      for (let b = 0; b < basis.length; b += 1) {
        if (coefficients[b] === 0) continue;
        for (let i = 0; i < speciesCount; i += 1) {
          combined[i] = F.add(
            combined[i],
            F.mul(basis[b][i], makeFraction(BigInt(coefficients[b]))),
          );
        }
      }
      const ints = toPrimitiveIntegerVector(combined);
      if (!ints) return;
      const positive = isAllPositive(ints)
        ? ints
        : isAllNegative(ints)
          ? ints.map((value) => -value)
          : null;
      if (!positive || !isAllPositive(positive)) return;
      const key = positive.join(",");
      if (seen.has(key)) return;
      seen.add(key);
      if (!best || compareSolutions(positive, best) < 0) {
        best = positive;
      }
      return;
    }
    for (let value = -maxMagnitude; value <= maxMagnitude; value += 1) {
      coefficients[level] = value;
      visit(level + 1);
    }
  };
  visit(0);
  return best;
}

/** Balance a chemical or net ionic equation using exact rational Gaussian elimination. */
export function balanceEquation(input: string): BalanceResult {
  const sides = splitEquation(input);
  if (!sides) {
    return { ok: false, error: 'Write an equation with "->" between reactants and products.', species: [] };
  }
  if (sides.left.length === 0 || sides.right.length === 0) {
    return { ok: false, error: "Provide at least one reactant and one product.", species: [] };
  }
  if (sides.left.length + sides.right.length > 10) {
    return { ok: false, error: "This balancer supports up to 10 species at a time.", species: [] };
  }

  const species: Species[] = [
    ...sides.left.map((formula) => ({
      input: formula,
      formula,
      side: "reactant" as const,
      charge: 0,
    })),
    ...sides.right.map((formula) => ({
      input: formula,
      formula,
      side: "product" as const,
      charge: 0,
    })),
  ];

  const elementSet = new Set<string>();
  const parsedCounts: Record<string, number>[] = [];
  const parsedCharges: number[] = [];
  const molarMasses: number[] = [];
  const parseErrors: string[] = [];

  species.forEach((item, index) => {
    try {
      const parsed = parseFormula(item.formula);
      parsedCounts[index] = parsed.counts;
      parsedCharges[index] = parsed.charge;
      species[index] = { ...item, charge: parsed.charge };
      molarMasses[index] = parsed.mass;
      Object.keys(parsed.counts).forEach((symbol) => elementSet.add(symbol));
    } catch (error) {
      parsedCounts[index] = {};
      parsedCharges[index] = 0;
      molarMasses[index] = 0;
      const message = error instanceof Error ? error.message : "Invalid formula";
      species[index] = { ...item, parseError: message };
      parseErrors.push(`${item.formula}: ${message}`);
    }
  });

  if (parseErrors.length > 0) {
    return { ok: false, error: parseErrors.join(" "), species };
  }

  // Check that every element occurs on both sides.
  const leftElements = new Set<string>();
  const rightElements = new Set<string>();
  species.forEach((item, index) => {
    const target = item.side === "reactant" ? leftElements : rightElements;
    Object.keys(parsedCounts[index]).forEach((symbol) => target.add(symbol));
  });
  const missingRight = [...leftElements].filter((symbol) => !rightElements.has(symbol));
  const missingLeft = [...rightElements].filter((symbol) => !leftElements.has(symbol));
  if (missingRight.length > 0 || missingLeft.length > 0) {
    const pieces: string[] = [];
    if (missingRight.length > 0) {
      pieces.push(
        `${missingRight.join(", ")} appear${missingRight.length === 1 ? "s" : ""} only on the reactant side`,
      );
    }
    if (missingLeft.length > 0) {
      pieces.push(
        `${missingLeft.join(", ")} appear${missingLeft.length === 1 ? "s" : ""} only on the product side`,
      );
    }
    return { ok: false, error: `Elements must be conserved: ${pieces.join("; ")}.`, species };
  }

  const elements = [...elementSet];
  const hasCharge = parsedCharges.some((charge) => charge !== 0);
  const rows = hasCharge ? [...elements, "__charge__"] : elements;
  const m = rows.length;
  const n = species.length;
  const matrix: Fraction[][] = Array.from({ length: m }, (_, row) =>
    Array.from({ length: n }, (_, col) => {
      const isChargeRow = rows[row] === "__charge__";
      const value = isChargeRow ? parsedCharges[col] : (parsedCounts[col][rows[row]] ?? 0);
      const sign = species[col].side === "reactant" ? -1n : 1n;
      return makeFraction(sign * BigInt(value));
    }),
  );

  // Reduced row echelon form.
  const pivotColumns: number[] = [];
  let pivotRow = 0;
  for (let col = 0; col < n && pivotRow < m; col += 1) {
    let selected = -1;
    for (let row = pivotRow; row < m; row += 1) {
      if (!F.isZero(matrix[row][col])) {
        selected = row;
        break;
      }
    }
    if (selected === -1) continue;
    [matrix[pivotRow], matrix[selected]] = [matrix[selected], matrix[pivotRow]];
    const pivot = matrix[pivotRow][col];
    for (let c = 0; c < n; c += 1) {
      matrix[pivotRow][c] = F.div(matrix[pivotRow][c], pivot);
    }
    for (let row = 0; row < m; row += 1) {
      if (row === pivotRow) continue;
      const factor = matrix[row][col];
      if (F.isZero(factor)) continue;
      for (let c = 0; c < n; c += 1) {
        matrix[row][c] = F.sub(matrix[row][c], F.mul(factor, matrix[pivotRow][c]));
      }
    }
    pivotColumns.push(col);
    pivotRow += 1;
  }

  const freeColumns: number[] = [];
  for (let col = 0; col < n; col += 1) {
    if (!pivotColumns.includes(col)) freeColumns.push(col);
  }
  if (freeColumns.length === 0) {
    return {
      ok: false,
      error: hasCharge
        ? "No non-zero balance exists: these species cannot conserve both atoms and charge as written."
        : "No non-zero solution exists — these formulas cannot be balanced as written. Check the products.",
      species,
    };
  }

  const basis: BasisVector[] = freeColumns.map((freeCol) => {
    const vector: Fraction[] = Array.from({ length: n }, () => makeFraction(0n));
    vector[freeCol] = makeFraction(1n);
    pivotColumns.forEach((pivotCol, row) => {
      vector[pivotCol] = F.neg(matrix[row][freeCol]);
    });
    return vector;
  });

  const solution = findMinimalPositiveBalance(basis, n);
  if (!solution) {
    return {
      ok: false,
      error:
        basis.length > 1
          ? "More than one independent balance is possible and no all-positive balance was found. Check the species or split the reaction."
          : "No valid balance with positive coefficients exists for these species. Check the formulas, products and ionic charges.",
      species,
    };
  }

  const coefficients = solution;
  const elementTally = elements.map((symbol) => {
    let left = 0;
    let right = 0;
    species.forEach((item, index) => {
      const count = parsedCounts[index][symbol] ?? 0;
      if (item.side === "reactant") left += count * coefficients[index];
      else right += count * coefficients[index];
    });
    return { symbol, left, right };
  });
  const invalid = elementTally.find((row) => row.left !== row.right);
  if (invalid) {
    return {
      ok: false,
      error: `Balancing failed for ${invalid.symbol} (${invalid.left} ≠ ${invalid.right}).`,
      species,
    };
  }

  let chargeLeft = 0;
  let chargeRight = 0;
  species.forEach((item, index) => {
    if (item.side === "reactant") chargeLeft += item.charge * coefficients[index];
    else chargeRight += item.charge * coefficients[index];
  });
  if (chargeLeft !== chargeRight) {
    return {
      ok: false,
      error: `Charge is not conserved (${chargeLeft > 0 ? "+" : ""}${chargeLeft} ≠ ${
        chargeRight > 0 ? "+" : ""
      }${chargeRight}).`,
      species,
    };
  }

  const warnings: string[] = [];
  if (basis.length > 1) {
    warnings.push("Multiple independent balances exist for these species; the smallest all-positive integer solution is shown.");
  }

  const formatSpecies = (index: number) => {
    const coefficient = coefficients[index];
    const display = `${coefficient === 1 ? "" : coefficient}${formatFormula(species[index].formula)}`;
    return display;
  };
  const equation = [
    species
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => item.side === "reactant")
      .map(({ index }) => formatSpecies(index))
      .join(" + "),
    species
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => item.side === "product")
      .map(({ index }) => formatSpecies(index))
      .join(" + "),
  ].join(" → ");

  return {
    ok: true,
    coefficients,
    species,
    equation,
    elementTally,
    chargeTally: { left: chargeLeft, right: chargeRight },
    molarMasses,
    warnings,
  };
}

/** Useful element list export for consumers that need symbols from a reaction. */
export function symbolsInEquation(input: string): string[] {
  const sides = splitEquation(input);
  if (!sides) return [];
  const symbols = new Set<string>();
  [...sides.left, ...sides.right].forEach((formula) => {
    try {
      Object.keys(parseFormula(formula).counts).forEach((symbol) => symbols.add(symbol));
    } catch {
      // Ignore invalid terms while previewing.
    }
  });
  return [...symbols].filter((symbol) => ELEMENT_BY_SYMBOL[symbol]);
}
