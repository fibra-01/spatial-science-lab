import { ELEMENT_BY_SYMBOL } from "@/data/chemistry/elements";

export type ParsedFormula = {
  /** Atom counts keyed by IUPAC element symbol. */
  counts: Record<string, number>;
  /** Molar mass in g/mol using IUPAC standard atomic weights. */
  mass: number;
  /** Net formal charge (e.g. SO4^2− → −2, NH4+ → +1). Neutral species have charge 0. */
  charge: number;
};

type Token =
  | { type: "element"; value: string }
  | { type: "open"; bracket: "(" | "[" }
  | { type: "close"; bracket: ")" | "]" }
  | { type: "number"; value: number };

const SUBSCRIPT_DIGITS = "₀₁₂₃₄₅₆₇₈₉";
const SUPERSCRIPT_DIGITS = "⁰¹²³⁴⁵⁶⁷⁸⁹";

function toAsciiSubscripts(text: string): string {
  return text.replace(/[₀-₉]/g, (char) => String(SUBSCRIPT_DIGITS.indexOf(char)));
}

function toAsciiSuperscripts(text: string): string {
  return text.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (char) =>
    String(SUPERSCRIPT_DIGITS.indexOf(char)),
  );
}

/**
 * Normalize common ways of typing a formula:
 * - Unicode subscripts (H₂O → H2O)
 * - Unicode superscript charges (SO₄²⁻ → SO4^2-, Fe³⁺ → Fe^3+)
 * - Unicode minus / hydrate dots
 */
export function normalizeFormulaText(input: string): string {
  let text = input.trim();
  text = toAsciiSubscripts(text);
  text = text.replace(
    new RegExp(`([${SUPERSCRIPT_DIGITS}]+)([⁺⁻])`, "g"),
    (_match, digits: string, sign: string) =>
      `^${toAsciiSuperscripts(digits)}${sign === "⁺" ? "+" : "-"}`,
  );
  text = text
    .replace(/⁺/g, "^+")
    .replace(/⁻/g, "^-")
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (char) => toAsciiSuperscripts(char))
    .replace(/[−–—]/g, "-")
    .replace(/[·•∙]/g, "·")
    .replace(/\s+/g, "");
  return text;
}

export type ChargeExtraction = { body: string; charge: number };

/**
 * Extract a trailing ionic charge from a formula body. Supported forms:
 * - caret notation: SO4^2-, NH4^+, Fe^3+, [Fe(CN)6]^3-
 * - monatomic bare notation: Na+, Cl-, Ca2+, Al3+, O2-
 * - polyatomic bare notation: NH4+, OH- (charge magnitude defaults to 1)
 * Bare trailing digits are treated as a charge only when the remaining body is a
 * single element symbol (so Ca2+ is Ca²⁺, while NH4+ is NH₄⁺).
 */
export function extractFormulaCharge(input: string): ChargeExtraction {
  let text = input.trim().replace(/\s+/g, "");
  // Strip trailing state labels such as (s), (l), (g), (aq).
  text = text.replace(/(\((?:s|l|g|aq)\))+$/i, "");
  if (!text) throw new Error("Enter a chemical formula.");

  const caretMatch = /\^(\d*)([+-])$/.exec(text);
  if (caretMatch) {
    const digits = caretMatch[1];
    const magnitude = digits ? Number(digits) : 1;
    if (!Number.isInteger(magnitude) || magnitude <= 0) {
      throw new Error(`Invalid ionic charge in formula "${input.trim()}".`);
    }
    const body = text.slice(0, caretMatch.index);
    if (!body) throw new Error(`Missing formula before charge in "${input.trim()}".`);
    return { body, charge: caretMatch[2] === "+" ? magnitude : -magnitude };
  }

  const bareMatch = /([+-])$/.exec(text);
  if (bareMatch) {
    const sign = bareMatch[1] === "+" ? 1 : -1;
    let digitStart = text.length - 1;
    while (digitStart > 0 && /[0-9]/.test(text[digitStart - 1])) digitStart -= 1;
    const digits = text.slice(digitStart, text.length - 1);
    const beforeDigits = text.slice(0, digitStart);
    const isMonatomicWithMagnitude = digits !== "" && /^[A-Z][a-z]?$/.test(beforeDigits);
    if (isMonatomicWithMagnitude) {
      const magnitude = Number(digits);
      if (!Number.isInteger(magnitude) || magnitude <= 0) {
        throw new Error(`Invalid ionic charge in formula "${input.trim()}".`);
      }
      return { body: beforeDigits, charge: sign * magnitude };
    }
    const body = text.slice(0, -1);
    if (!body) throw new Error(`Missing formula before charge in "${input.trim()}".`);
    return { body, charge: sign };
  }

  return { body: text, charge: 0 };
}

function tokenize(segment: string): Token[] {
  const tokens: Token[] = [];
  let index = 0;
  while (index < segment.length) {
    const char = segment[index];
    if (char === "^") {
      throw new Error(`Unexpected "^" inside "${segment}". Put ionic charge at the end of the species.`);
    }
    if (/[A-Z]/.test(char)) {
      let symbol = char;
      index += 1;
      if (index < segment.length && /[a-z]/.test(segment[index])) {
        symbol += segment[index];
        index += 1;
      }
      if (!ELEMENT_BY_SYMBOL[symbol]) {
        throw new Error(`Unknown element symbol "${symbol}" in formula "${segment}".`);
      }
      tokens.push({ type: "element", value: symbol });
      continue;
    }
    if (char === "(" || char === "[") {
      tokens.push({ type: "open", bracket: char });
      index += 1;
      continue;
    }
    if (char === ")" || char === "]") {
      tokens.push({ type: "close", bracket: char });
      index += 1;
      continue;
    }
    if (/[0-9]/.test(char)) {
      let digits = "";
      while (index < segment.length && /[0-9]/.test(segment[index])) {
        digits += segment[index];
        index += 1;
      }
      const value = Number(digits);
      if (!Number.isInteger(value) || value <= 0) {
        throw new Error(`Subscript must be a positive whole number in "${segment}".`);
      }
      tokens.push({ type: "number", value });
      continue;
    }
    if (char === "*" || char === ".") {
      // Hydrate separators are split before tokenization; any remaining one is unexpected.
      throw new Error(`Unexpected "${char}" in formula "${segment}".`);
    }
    throw new Error(`Unexpected character "${char}" in formula "${segment}".`);
  }
  return tokens;
}

function parseSegment(segment: string): Record<string, number> {
  if (!segment) throw new Error("Formula contains an empty hydrate part.");
  const tokens = tokenize(segment);
  let position = 0;

  function parseSequence(expectedClose: ")" | "]" | null): Record<string, number> {
    const counts: Record<string, number> = {};
    let sawContent = false;

    while (position < tokens.length) {
      const token = tokens[position];
      if (token.type === "close") {
        if (!expectedClose) {
          throw new Error(`Unmatched "${token.bracket}" in formula "${segment}".`);
        }
        if (token.bracket !== expectedClose) {
          throw new Error(`Mismatched bracket "${token.bracket}" in formula "${segment}".`);
        }
        break;
      }
      if (token.type === "number") {
        throw new Error(`Unexpected number in formula "${segment}".`);
      }
      if (token.type === "open") {
        const closeFor: ")" | "]" = token.bracket === "(" ? ")" : "]";
        position += 1;
        if (position < tokens.length && tokens[position].type === "close") {
          throw new Error(`Empty bracket group in formula "${segment}".`);
        }
        const inner = parseSequence(closeFor);
        if (position >= tokens.length || tokens[position].type !== "close") {
          throw new Error(`Missing closing "${closeFor}" in formula "${segment}".`);
        }
        position += 1;
        let multiplier = 1;
        if (position < tokens.length && tokens[position].type === "number") {
          multiplier = (tokens[position] as { type: "number"; value: number }).value;
          position += 1;
        }
        for (const [symbol, count] of Object.entries(inner)) {
          counts[symbol] = (counts[symbol] ?? 0) + count * multiplier;
        }
        sawContent = true;
        continue;
      }
      // Element token.
      position += 1;
      let count = 1;
      if (position < tokens.length && tokens[position].type === "number") {
        count = (tokens[position] as { type: "number"; value: number }).value;
        position += 1;
      }
      counts[token.value] = (counts[token.value] ?? 0) + count;
      sawContent = true;
    }

    if (expectedClose && position >= tokens.length) {
      throw new Error(`Missing closing "${expectedClose}" in formula "${segment}".`);
    }
    if (!sawContent) {
      throw new Error(`Empty bracket group in formula "${segment}".`);
    }
    return counts;
  }

  const result = parseSequence(null);
  if (position < tokens.length) {
    const token = tokens[position];
    throw new Error(
      token.type === "close"
        ? `Unmatched "${token.bracket}" in formula "${segment}".`
        : `Unbalanced brackets in formula "${segment}".`,
    );
  }
  return result;
}

/**
 * Parse a chemical formula and compute its molar mass from IUPAC element data.
 * Supports nested brackets, hydrates (CuSO4·5H2O), state labels and ionic charges.
 */
export function parseFormula(formulaInput: string): ParsedFormula {
  if (typeof formulaInput !== "string" || !formulaInput.trim()) {
    throw new Error("Enter a chemical formula.");
  }
  const normalized = normalizeFormulaText(formulaInput);
  const { body, charge } = extractFormulaCharge(normalized);
  const parts = body.split(/[·.]/);
  if (parts.some((part) => part.trim() === "")) {
    throw new Error(`Incomplete hydrate formula "${formulaInput.trim()}".`);
  }

  const counts: Record<string, number> = {};
  for (const rawPart of parts) {
    const part = rawPart.trim();
    const match = /^(\d+)(.*)$/.exec(part);
    let multiplier = 1;
    let segment = part;
    if (match) {
      multiplier = Number(match[1]);
      if (!Number.isInteger(multiplier) || multiplier <= 0) {
        throw new Error(`Hydrate multiplier must be a positive whole number in "${formulaInput.trim()}".`);
      }
      segment = match[2];
      if (!segment) {
        throw new Error(`Hydrate part "${part}" is missing a formula after its multiplier.`);
      }
    }
    const inner = parseSegment(segment);
    for (const [symbol, count] of Object.entries(inner)) {
      counts[symbol] = (counts[symbol] ?? 0) + count * multiplier;
    }
  }

  let mass = 0;
  for (const [symbol, count] of Object.entries(counts)) {
    mass += ELEMENT_BY_SYMBOL[symbol].mass * count;
  }
  return { counts, mass, charge };
}

export function molarMass(formula: string): number {
  return parseFormula(formula).mass;
}

export type CompositionRow = {
  symbol: string;
  name: string;
  count: number;
  mass: number;
  percent: number;
};

export function compositionBreakdown(formula: string): CompositionRow[] {
  const parsed = parseFormula(formula);
  const rows: CompositionRow[] = Object.entries(parsed.counts).map(([symbol, count]) => {
    const element = ELEMENT_BY_SYMBOL[symbol];
    const mass = element.mass * count;
    return {
      symbol,
      name: element.name,
      count,
      mass,
      percent: parsed.mass > 0 ? (mass / parsed.mass) * 100 : 0,
    };
  });
  return rows.sort((a, b) => b.mass - a.mass);
}

export function formatCharge(charge: number): string {
  if (!Number.isFinite(charge) || charge === 0) return "";
  const magnitude = Math.abs(charge);
  const superscript = String(magnitude)
    .split("")
    .map((digit) => SUPERSCRIPT_DIGITS[Number(digit)] ?? digit)
    .join("");
  return `${magnitude === 1 ? "" : superscript}${charge > 0 ? "⁺" : "⁻"}`;
}

/** Convert ASCII formulas to readable subscripts and superscript charges. */
export function formatFormula(formula: string): string {
  const normalized = normalizeFormulaText(formula);
  let body = normalized;
  let charge = 0;
  try {
    const extracted = extractFormulaCharge(normalized);
    body = extracted.body;
    charge = extracted.charge;
  } catch {
    // Fall back to raw formatting so error messages can still render input.
  }
  const formattedBody = body
    .replace(/\^(\d*)([+-])/g, "")
    .replace(/([A-Za-z)\]\)])(\d+)/g, (match, before: string, digits: string) => {
      if (match === digits) return match;
      return (
        before +
        digits
          .split("")
          .map((digit) => SUBSCRIPT_DIGITS[Number(digit)] ?? digit)
          .join("")
      );
    });
  return `${formattedBody}${formatCharge(charge)}`;
}

export function formatMolarMass(value: number): string {
  if (!Number.isFinite(value)) return "—";
  return `${value.toFixed(value >= 100 ? 1 : 2)} g/mol`;
}
