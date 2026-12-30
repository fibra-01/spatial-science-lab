const BASES = ["U", "C", "A", "G"] as const;
const AMINO_ACIDS =
  "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG";

const CODON_TABLE: Record<string, string> = {};
{
  let index = 0;
  for (const first of BASES) {
    for (const second of BASES) {
      for (const third of BASES) {
        CODON_TABLE[`${first}${second}${third}`] = AMINO_ACIDS[index];
        index += 1;
      }
    }
  }
}

export type TranslationResult =
  | { error: string }
  | {
      dna: string;
      mrna: string;
      complement: string;
      codons: string[];
      protein: string;
      gcPercent: number;
      startPosition: number;
      stopFound: boolean;
    };

function complementBase(base: string): string {
  if (base === "A") return "T";
  if (base === "T") return "A";
  if (base === "C") return "G";
  if (base === "G") return "C";
  return base;
}

/**
 * Translate a DNA coding strand (5′ → 3′). The complementary template strand
 * is built with Watson–Crick base pairing, mRNA replaces T with U, and
 * translation starts at the first AUG and stops at the first in-frame stop.
 */
export function translateDna(sequence: string): TranslationResult {
  const dna = sequence.toUpperCase().replace(/\s+/g, "");
  if (!dna) return { error: "Enter a DNA coding strand to begin." };
  if (!/^[ACGT]+$/.test(dna)) {
    return { error: "Use only DNA bases A, C, G and T." };
  }
  const complement = [...dna].map(complementBase).join("");
  const mrna = dna.replace(/T/g, "U");
  const gcPercent = Math.round(
    (100 * [...dna].filter((base) => base === "G" || base === "C").length) / dna.length,
  );
  const start = mrna.indexOf("AUG");
  if (start < 0) {
    return { error: `GC content: ${gcPercent}%. No ATG start codon was found.` };
  }
  const codons: string[] = [];
  const peptide: string[] = [];
  let stopFound = false;
  for (let offset = start; offset + 2 < mrna.length; offset += 3) {
    const codon = mrna.slice(offset, offset + 3);
    codons.push(codon);
    const aminoAcid = CODON_TABLE[codon];
    if (!aminoAcid) break;
    if (aminoAcid === "*") {
      stopFound = true;
      break;
    }
    peptide.push(aminoAcid);
  }
  return {
    dna,
    mrna,
    complement,
    codons,
    protein: peptide.join(""),
    gcPercent,
    startPosition: start + 1,
    stopFound,
  };
}

function gametes(genotype: string): string[] {
  const normalized = genotype.trim();
  if (normalized.length !== 2 || !/^[A-Za-z]{2}$/.test(normalized)) return [];
  const first = normalized[0];
  const second = normalized[1];
  if (first.toLowerCase() !== second.toLowerCase()) return [];
  return first === second ? [first] : [first, second];
}

export type PunnettResult = {
  grid: string[][];
  genotypeCounts: Record<string, number>;
  total: number;
  dominantCount: number;
  recessiveCount: number;
};

/**
 * Complete dominance Punnett cross. Genotypes use the same letter pair
 * (e.g. Tt × Tt or Bb × bb); the uppercase allele is dominant.
 */
export function punnettCross(genotype1: string, genotype2: string): PunnettResult | null {
  const g1 = gametes(genotype1);
  const g2 = gametes(genotype2);
  if (g1.length === 0 || g2.length === 0) return null;
  const letter = genotype1[0].toUpperCase();
  if (genotype2[0].toUpperCase() !== letter) return null;
  const grid: string[][] = [];
  const genotypeCounts: Record<string, number> = {};
  let dominantCount = 0;
  let recessiveCount = 0;
  for (const allele1 of g1) {
    const row: string[] = [];
    for (const allele2 of g2) {
      const firstUpper = allele1 === allele1.toUpperCase();
      const secondUpper = allele2 === allele2.toUpperCase();
      const genotype =
        firstUpper && secondUpper
          ? `${allele1}${allele2}`
          : !firstUpper && !secondUpper
            ? `${allele1}${allele2}`
            : `${letter}${letter.toLowerCase()}`;
      row.push(genotype);
      genotypeCounts[genotype] = (genotypeCounts[genotype] ?? 0) + 1;
      if (genotype[0] === letter || genotype[1] === letter) dominantCount += 1;
      else recessiveCount += 1;
    }
    grid.push(row);
  }
  const total = g1.length * g2.length;
  return { grid, genotypeCounts, total, dominantCount, recessiveCount };
}

/**
 * One generation of directional selection against recessive homozygotes in a
 * single-locus, complete-dominance model: p' = p / (1 − s q²).
 */
export function selectionStep(p: number, selectionCoefficient: number): number | null {
  if (
    !Number.isFinite(p) ||
    !Number.isFinite(selectionCoefficient) ||
    p < 0 ||
    p > 1 ||
    selectionCoefficient < 0 ||
    selectionCoefficient > 1
  ) {
    return null;
  }
  const q = 1 - p;
  const meanFitness = 1 - selectionCoefficient * q * q;
  if (meanFitness <= 0) return p;
  return p / meanFitness;
}

/** Approximate energy available at each trophic level using the 10% rule (configurable). */
export function trophicEnergy(
  producerEnergy: number,
  transferEfficiency = 0.1,
  levels = 4,
): number[] | null {
  if (
    !Number.isFinite(producerEnergy) ||
    producerEnergy < 0 ||
    !Number.isFinite(transferEfficiency) ||
    transferEfficiency <= 0 ||
    transferEfficiency > 1 ||
    !Number.isInteger(levels) ||
    levels < 1 ||
    levels > 10
  ) {
    return null;
  }
  const values: number[] = [];
  let current = producerEnergy;
  for (let level = 0; level < levels; level += 1) {
    values.push(current);
    current *= transferEfficiency;
  }
  return values;
}

export const MITOSIS_STAGES = [
  {
    id: "interphase",
    name: "Interphase (G1, S, G2)",
    chromosomeNumber: "2n = 46 (replicated)",
    summary:
      "The cell grows, performs its normal functions and replicates its DNA during S phase. Chromosomes are still in thread-like chromatin form, so individual chromosomes are not visible under a light microscope.",
  },
  {
    id: "prophase",
    name: "Prophase",
    chromosomeNumber: "2n = 46",
    summary:
      "Chromatin condenses into visible chromosomes, each made of two sister chromatids joined at a centromere. The nuclear envelope breaks down and spindle fibres begin to form.",
  },
  {
    id: "metaphase",
    name: "Metaphase",
    chromosomeNumber: "2n = 46",
    summary:
      "Spindle fibres attach to the centromeres and line the chromosomes up single-file along the metaphase plate at the cell equator.",
  },
  {
    id: "anaphase",
    name: "Anaphase",
    chromosomeNumber: "2n = 46 (temporarily 92 chromatids)",
    summary:
      "Sister chromatids separate and are pulled to opposite poles by shortening spindle fibres. Each separated chromatid is now considered an individual chromosome.",
  },
  {
    id: "telophase",
    name: "Telophase and cytokinesis",
    chromosomeNumber: "2n = 46 in each daughter cell",
    summary:
      "Nuclear membranes re-form around each set of chromosomes, chromosomes decondense, and the cytoplasm divides to produce two genetically identical diploid daughter cells.",
  },
] as const;

export const MEIOSIS_STAGES = [
  {
    id: "interphase",
    name: "Interphase before meiosis",
    chromosomeNumber: "2n = 46 (DNA replicated)",
    summary:
      "DNA is replicated once, producing sister chromatids. The cell then enters meiosis I, the reduction division.",
  },
  {
    id: "meiosis-i",
    name: "Meiosis I — homologous pairs separate",
    chromosomeNumber: "2n → n",
    summary:
      "Homologous chromosomes pair up (synapsis), exchange segments by crossing over and then separate to opposite poles. This halves the chromosome number from diploid (2n) to haploid (n).",
  },
  {
    id: "meiosis-ii",
    name: "Meiosis II — sister chromatids separate",
    chromosomeNumber: "n = 23",
    summary:
      "After a short interkinesis without DNA replication, spindle fibres separate sister chromatids in a division similar to mitosis. Four haploid cells are produced.",
  },
  {
    id: "gametes",
    name: "Four haploid gametes",
    chromosomeNumber: "n = 23 in each gamete",
    summary:
      "The resulting gametes are genetically varied because of crossing over and independent assortment. Fertilisation restores the diploid number (2n = 46).",
  },
] as const;
