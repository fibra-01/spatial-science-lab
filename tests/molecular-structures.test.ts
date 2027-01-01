import { describe, expect, it } from "vitest";
import { STRUCTURES } from "@/data/chemistry/structures";

describe("3D molecular structure catalogue", () => {
  it("uses unique structure identifiers and non-empty atom collections", () => {
    const ids = STRUCTURES.map((structure) => structure.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(STRUCTURES.length).toBeGreaterThan(0);

    for (const structure of STRUCTURES) {
      expect(structure.name, structure.id).toBeTruthy();
      expect(structure.formula, structure.id).toBeTruthy();
      expect(structure.atoms.length, structure.id).toBeGreaterThan(0);
    }
  });

  it("uses unique atom IDs and finite 3D coordinates", () => {
    for (const structure of STRUCTURES) {
      const atomIds = structure.atoms.map((atom) => atom.id);
      expect(new Set(atomIds).size, structure.id).toBe(atomIds.length);

      for (const atom of structure.atoms) {
        expect(atom.element, `${structure.id}/${atom.id}`).toMatch(/^[A-Z][a-z]?$/);
        expect(atom.position, `${structure.id}/${atom.id}`).toHaveLength(3);
        expect(atom.position.every(Number.isFinite), `${structure.id}/${atom.id}`).toBe(true);
      }
    }
  });

  it("connects every bond to existing atoms with a supported bond order", () => {
    for (const structure of STRUCTURES) {
      const atomIds = new Set(structure.atoms.map((atom) => atom.id));
      const seenBonds = new Set<string>();

      for (const item of structure.bonds) {
        expect(atomIds.has(item.a), `${structure.id}: missing atom ${item.a}`).toBe(true);
        expect(atomIds.has(item.b), `${structure.id}: missing atom ${item.b}`).toBe(true);
        expect(item.a).not.toBe(item.b);
        expect([1, 1.25, 1.33, 1.5, 2, 2.5, 3]).toContain(item.order);

        const key = [item.a, item.b].sort().join("--");
        expect(seenBonds.has(key), `${structure.id}: duplicate bond ${key}`).toBe(false);
        seenBonds.add(key);
      }
    }
  });

  it("does not report a bond angle for two-atom molecules", () => {
    const diatomicIds = [
      "hydrogen",
      "oxygen",
      "nitrogen",
      "fluorine",
      "chlorine",
      "hydrogen-chloride",
      "carbon-monoxide",
    ];
    for (const id of diatomicIds) {
      const structure = STRUCTURES.find((item) => item.id === id);
      expect(structure, id).toBeDefined();
      expect(structure?.atoms, id).toHaveLength(2);
      expect(
        structure?.bondAngles.some((angle) => /not applicable.*diatomic/i.test(angle)),
        id,
      ).toBe(true);
    }
  });

  it("labels simplified resonance depictions instead of presenting one contributor as the only structure", () => {
    for (const id of ["ozone", "sulfur-dioxide", "sulfur-trioxide", "nitrogen-dioxide", "nitrous-oxide"]) {
      const structure = STRUCTURES.find((item) => item.id === id);
      expect(structure, id).toBeDefined();
      expect(structure?.notes, id).toMatch(/resonance/i);
    }
  });

  it("represents resonance-hybrid bond orders in the structure data", () => {
    const byId = new Map(STRUCTURES.map((structure) => [structure.id, structure]));
    const orders = (id: string) => byId.get(id)?.bonds.map((item) => item.order);

    expect(orders("ozone")).toEqual([1.5, 1.5]);
    expect(orders("sulfur-dioxide")).toEqual([1.5, 1.5]);
    expect(orders("sulfur-trioxide")).toEqual([1.5, 1.5, 1.5]);
    expect(orders("nitrogen-dioxide")).toEqual([1.5, 1.5]);
    expect(orders("nitrous-oxide")).toEqual([2.5, 1.5]);
    expect(orders("benzene")?.slice(0, 6)).toEqual([1.5, 1.5, 1.5, 1.5, 1.5, 1.5]);
  });

  it("preserves fractional resonance orders in polyatomic ions and nitric acid", () => {
    const byId = new Map(STRUCTURES.map((structure) => [structure.id, structure]));
    const orders = (id: string) => byId.get(id)?.bonds.map((item) => item.order);

    expect(orders("carbonate")).toEqual([1.33, 1.33, 1.33]);
    expect(orders("nitrate")).toEqual([1.33, 1.33, 1.33]);
    expect(orders("sulfate")).toEqual([1.5, 1.5, 1.5, 1.5]);
    expect(orders("phosphate")).toEqual([1.25, 1.25, 1.25, 1.25]);
    expect(orders("nitric-acid")?.slice(0, 3)).toEqual([1.5, 1.5, 1]);
  });

  it("does not present the traditional SF6 sp3d2 shorthand as literal d-orbital hybridisation", () => {
    const sulfurHexafluoride = STRUCTURES.find((item) => item.id === "sulfur-hexafluoride");
    expect(sulfurHexafluoride).toBeDefined();
    expect(sulfurHexafluoride?.hybridization).not.toMatch(/sp³d²/i);
    expect(sulfurHexafluoride?.notes).toMatch(/not a literal d-orbital/i);
  });

  it("keeps ordinary single-bond molecules free of resonance-only fractional orders", () => {
    for (const id of ["carbon-tetrachloride", "ammonia", "phosphine", "sulfur-hexafluoride"]) {
      const structure = STRUCTURES.find((item) => item.id === id);
      expect(structure, id).toBeDefined();
      expect(structure?.bonds.every((item) => item.order === 1), id).toBe(true);
    }
  });

  it("does not contain zero-length bonds", () => {
    for (const structure of STRUCTURES) {
      const atoms = new Map(structure.atoms.map((atom) => [atom.id, atom]));
      for (const item of structure.bonds) {
        const start = atoms.get(item.a);
        const end = atoms.get(item.b);
        if (!start || !end) continue;
        const distance = Math.hypot(
          start.position[0] - end.position[0],
          start.position[1] - end.position[1],
          start.position[2] - end.position[2],
        );
        expect(distance, `${structure.id}: ${item.a}–${item.b}`).toBeGreaterThan(0);
      }
    }
  });
});
