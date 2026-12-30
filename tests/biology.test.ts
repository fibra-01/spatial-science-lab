import { describe, expect, it } from "vitest";
import {
  MEIOSIS_STAGES,
  MITOSIS_STAGES,
  punnettCross,
  selectionStep,
  translateDna,
  trophicEnergy,
} from "@/lib/biology";

describe("DNA transcription and translation", () => {
  it("translates a coding strand from the first AUG to a stop codon", () => {
    const result = translateDna("ATGGCCTTTAAGTAA");
    expect("error" in result).toBe(false);
    if ("error" in result) return;
    expect(result.mrna).toBe("AUGGCCUUUAAGUAA");
    expect(result.complement).toBe("TACCGGAAATTCATT");
    expect(result.protein).toBe("MAFK");
    expect(result.stopFound).toBe(true);
    expect(result.startPosition).toBe(1);
    expect(result.gcPercent).toBe(33);
  });

  it("reports helpful errors for invalid or start-less sequences", () => {
    expect("error" in translateDna("")).toBe(true);
    expect("error" in translateDna("ATGB")).toBe(true);
    const noStart = translateDna("CCCCCC");
    expect("error" in noStart && noStart.error).toContain("No ATG start codon");
  });
});

describe("genetics and selection", () => {
  it("builds a complete Punnett cross with correct ratios", () => {
    const cross = punnettCross("Tt", "Tt");
    expect(cross).not.toBeNull();
    expect(cross?.total).toBe(4);
    expect(cross?.genotypeCounts).toEqual({ TT: 1, Tt: 2, tt: 1 });
    expect(cross?.dominantCount).toBe(3);
    expect(cross?.recessiveCount).toBe(1);

    const testCross = punnettCross("Tt", "tt");
    expect(testCross?.total).toBe(2);
    expect(testCross?.genotypeCounts).toEqual({ Tt: 1, tt: 1 });
    expect(testCross?.dominantCount).toBe(1);
    expect(testCross?.recessiveCount).toBe(1);
  });

  it("rejects malformed Punnett crosses", () => {
    expect(punnettCross("Tt", "Bb")).toBeNull();
    expect(punnettCross("T", "tt")).toBeNull();
    expect(punnettCross("TX", "Tt")).toBeNull();
  });

  it("updates allele frequencies under directional selection", () => {
    const next = selectionStep(0.3, 0.45);
    expect(next).toBeCloseTo(0.3 / (1 - 0.45 * 0.7 * 0.7));
    expect(selectionStep(0, 0.5)).toBe(0);
    expect(selectionStep(1, 0.5)).toBe(1);
    expect(selectionStep(1.2, 0.5)).toBeNull();
    expect(selectionStep(0.5, -0.1)).toBeNull();
  });
});

describe("ecology and division stage data", () => {
  it("calculates trophic energy with the 10% rule", () => {
    expect(trophicEnergy(10000, 0.1, 4)).toEqual([10000, 1000, 100, 10]);
    expect(trophicEnergy(500, 0.2, 2)).toEqual([500, 100]);
    expect(trophicEnergy(-1)).toBeNull();
    expect(trophicEnergy(100, 0, 3)).toBeNull();
    expect(trophicEnergy(100, 0.1, 0)).toBeNull();
  });

  it("documents both mitotic and meiotic chromosome outcomes", () => {
    expect(MITOSIS_STAGES.map((stage) => stage.id)).toContain("metaphase");
    expect(MITOSIS_STAGES.at(-1)?.chromosomeNumber).toContain("2n = 46");
    expect(MEIOSIS_STAGES.at(-1)?.chromosomeNumber).toContain("n = 23");
  });
});
