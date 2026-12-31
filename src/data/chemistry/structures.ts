export type StructureAtom = {
  id: string;
  element: string;
  position: [number, number, number];
};

export type StructureBond = {
  a: string;
  b: string;
  order: 1 | 1.25 | 1.33 | 1.5 | 2 | 2.5 | 3;
};

export type MoleculeStructure = {
  id: string;
  name: string;
  formula: string;
  shape: string;
  electronGeometry: string;
  bondAngles: string[];
  polarity: string;
  hybridization: string;
  charge?: string;
  notes: string;
  atoms: StructureAtom[];
  bonds: StructureBond[];
};

type V3 = [number, number, number];

const DEG = Math.PI / 180;

const v = {
  add: (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  sub: (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  scale: (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k],
  length: (a: V3) => Math.hypot(a[0], a[1], a[2]),
  norm: (a: V3): V3 => {
    const len = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / len, a[1] / len, a[2] / len];
  },
  cross: (a: V3, b: V3): V3 => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ],
  dot: (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  fromAngles: (thetaDeg: number, phiDeg = 0, length = 1): V3 => {
    const theta = thetaDeg * DEG;
    const phi = phiDeg * DEG;
    return [length * Math.sin(theta) * Math.cos(phi), length * Math.sin(theta) * Math.sin(phi), length * Math.cos(theta)];
  },
};

const TETRA_UNIT: V3[] = [
  [1, 1, 1],
  [1, -1, -1],
  [-1, 1, -1],
  [-1, -1, 1],
].map((point) => v.norm(point as V3));

function perpendicularUnit(ref: V3): V3 {
  const candidate: V3 = Math.abs(ref[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
  return v.norm(v.cross(ref, candidate));
}

/** Three directions tetrahedral around a bond pointing along refUnit (each 109.47° from ref). */
function aroundAxis(refUnit: V3, length: number, phaseDeg = 0, count = 3): V3[] {
  const p = perpendicularUnit(refUnit);
  const q = v.norm(v.cross(refUnit, p));
  const out: V3[] = [];
  for (let i = 0; i < count; i += 1) {
    const phi = (phaseDeg + (i * 360) / Math.max(count, 1)) * DEG;
    const cosA = -1 / 3;
    const sinA = Math.sqrt(1 - cosA * cosA);
    const dir = v.add(
      v.scale(refUnit, cosA),
      v.scale(v.add(v.scale(p, Math.cos(phi)), v.scale(q, Math.sin(phi))), sinA)
    );
    out.push(v.scale(v.norm(dir), length));
  }
  return out;
}

/** Remaining tetrahedral directions (as length vectors) for a central atom with `neighborUnits` already assigned. */
function remainingTetra(neighborUnits: V3[], hydrogenCount: number, length: number, phaseDeg = 0): V3[] {
  if (neighborUnits.length === 1) {
    return aroundAxis(neighborUnits[0], length, phaseDeg, 3);
  }
  if (neighborUnits.length === 2) {
    const [u1, u2] = neighborUnits;
    const s = v.scale(v.add(u1, u2), -1);
    const axis = v.norm(v.cross(u1, u2));
    const half = v.scale(s, 0.5);
    return [v.scale(v.norm(v.add(half, v.scale(axis, 0.8165))), length), v.scale(v.norm(v.sub(half, v.scale(axis, 0.8165))), length)];
  }
  if (neighborUnits.length === 3) {
    return [v.scale(v.norm(v.scale(v.add(v.add(neighborUnits[0], neighborUnits[1]), neighborUnits[2]), -1)), length)];
  }
  void hydrogenCount;
  return TETRA_UNIT.map((dir) => v.scale(dir, length));
}

/** Direction making `angleDeg` with refUnit, in the plane spanned by refUnit and a perpendicular. */
function bentDirection(refUnit: V3, angleDeg: number, length: number, flip = false): V3 {
  const perp = v.scale(perpendicularUnit(refUnit), flip ? -1 : 1);
  const cosA = Math.cos(angleDeg * DEG);
  const sinA = Math.sin(angleDeg * DEG);
  return v.scale(v.norm(v.add(v.scale(refUnit, cosA), v.scale(perp, sinA))), length);
}

function bentDirectionInPlane(refUnit: V3, angleDeg: number, length: number, planeNormal: V3, flip = false): V3 {
  let perp = v.norm(v.cross(planeNormal, refUnit));
  if (flip) perp = v.scale(perp, -1);
  const cosA = Math.cos(angleDeg * DEG);
  const sinA = Math.sin(angleDeg * DEG);
  return v.scale(v.norm(v.add(v.scale(refUnit, cosA), v.scale(perp, sinA))), length);
}

function atom(id: string, element: string, position: V3): StructureAtom {
  return { id, element, position };
}

function bond(a: string, b: string, order: 1 | 1.25 | 1.33 | 1.5 | 2 | 2.5 | 3 = 1): StructureBond {
  return { a, b, order };
}

function addHydrogens(
  atoms: StructureAtom[],
  bonds: StructureBond[],
  carbonId: string,
  carbonPos: V3,
  neighborUnits: V3[],
  count: number,
  length = 1.09,
  phaseDeg = 0
): void {
  const dirs = remainingTetra(neighborUnits, count, length, phaseDeg).slice(0, count);
  dirs.forEach((dir, index) => {
    const id = `${carbonId}-H${index + 1}`;
    atoms.push(atom(id, "H", v.add(carbonPos, dir)));
    bonds.push(bond(carbonId, id));
  });
}

function withMeta(
  meta: Omit<MoleculeStructure, "atoms" | "bonds">,
  atoms: StructureAtom[],
  bonds: StructureBond[]
): MoleculeStructure {
  return { ...meta, atoms, bonds };
}

function linearHomonuclear(meta: Omit<MoleculeStructure, "atoms" | "bonds">, element: string, bondLength: number, order: 1 | 2 | 3): MoleculeStructure {
  return withMeta(
    meta,
    [atom(`${element}1`, element, [-bondLength / 2, 0, 0]), atom(`${element}2`, element, [bondLength / 2, 0, 0])],
    [bond(`${element}1`, `${element}2`, order)]
  );
}

function bentAX2(
  meta: Omit<MoleculeStructure, "atoms" | "bonds">,
  center: string,
  terminal: string,
  length: number,
  angleDeg: number,
  order: 1 | 1.25 | 1.33 | 1.5 | 2 = 1
): MoleculeStructure {
  const half = (angleDeg / 2) * DEG;
  const x = length * Math.sin(half);
  const y = length * Math.cos(half);
  return withMeta(
    meta,
    [
      atom(`${center}1`, center, [0, 0, 0]),
      atom(`${terminal}1`, terminal, [x, y, 0]),
      atom(`${terminal}2`, terminal, [-x, y, 0]),
    ],
    [bond(`${center}1`, `${terminal}1`, order), bond(`${center}1`, `${terminal}2`, order)]
  );
}

function chainAlkane(
  meta: Omit<MoleculeStructure, "atoms" | "bonds">,
  carbons: number,
  ccLength = 1.53,
  chLength = 1.09
): MoleculeStructure {
  const atoms: StructureAtom[] = [];
  const bonds: StructureBond[] = [];
  const positions: V3[] = [];
  // Build a planar zig-zag chain with ideal 109.5° C–C–C angles.
  for (let i = 0; i < carbons; i += 1) {
    const x = (i - (carbons - 1) / 2) * ccLength * Math.sin(54.75 * DEG);
    const y = (i % 2 === 0 ? 1 : -1) * (i === 0 ? 0 : ccLength * Math.cos(54.75 * DEG) * 0.5);
    positions.push([x, carbons > 1 && i === 0 ? 0 : y, 0]);
  }
  // Recompute a cleaner zig-zag with equal bond lengths and 109.5° angles.
  const halfAngle = 109.47 * DEG;
  const stepX = ccLength * Math.sin(halfAngle / 2);
  const stepY = ccLength * Math.cos(halfAngle / 2);
  for (let i = 0; i < carbons; i += 1) {
    positions[i] = [(i - (carbons - 1) / 2) * stepX, (i % 2 === 0 ? 1 : -1) * (stepY / 2), 0];
  }
  const ids = positions.map((_, index) => `C${index + 1}`);
  positions.forEach((position, index) => {
    atoms.push(atom(ids[index], "C", position));
    if (index > 0) bonds.push(bond(ids[index - 1], ids[index]));
  });
  positions.forEach((position, index) => {
    const neighborUnits: V3[] = [];
    if (index > 0) neighborUnits.push(v.norm(v.sub(positions[index - 1], position)));
    if (index < carbons - 1) neighborUnits.push(v.norm(v.sub(positions[index + 1], position)));
    const hydrogenCount = 4 - neighborUnits.length;
    addHydrogens(atoms, bonds, ids[index], position, neighborUnits, hydrogenCount, chLength, index % 2 === 0 ? 0 : 60);
  });
  return withMeta(meta, atoms, bonds);
}

function benzeneRing(
  meta: Omit<MoleculeStructure, "atoms" | "bonds">,
  extra?: (atoms: StructureAtom[], bonds: StructureBond[], carbonPositions: V3[], ids: string[]) => void
): MoleculeStructure {
  const atoms: StructureAtom[] = [];
  const bonds: StructureBond[] = [];
  const ringRadius = 1.397;
  const carbonPositions: V3[] = [];
  const ids: string[] = [];
  for (let i = 0; i < 6; i += 1) {
    const angle = i * 60 * DEG;
    const pos: V3 = [ringRadius * Math.cos(angle), ringRadius * Math.sin(angle), 0];
    carbonPositions.push(pos);
    ids.push(`C${i + 1}`);
    atoms.push(atom(ids[i], "C", pos));
  }
  for (let i = 0; i < 6; i += 1) {
    bonds.push(bond(ids[i], ids[(i + 1) % 6], 1.5));
  }
  // Hydrogen on carbons not substituted by the extra callback.
  const substituted = new Set<number>();
  const before = atoms.length;
  extra?.(atoms, bonds, carbonPositions, ids);
  // Any bond from ring carbon to a non-ring atom marks it substituted.
  for (const item of bonds.slice(6)) {
    const ringIndex = ids.indexOf(item.a);
    if (ringIndex >= 0) substituted.add(ringIndex);
    const ringIndexB = ids.indexOf(item.b);
    if (ringIndexB >= 0) substituted.add(ringIndexB);
  }
  for (let i = 0; i < 6; i += 1) {
    if (substituted.has(i)) continue;
    const pos = carbonPositions[i];
    const outward = v.norm(pos);
    const id = `C${i + 1}-H`;
    atoms.push(atom(id, "H", v.add(pos, v.scale(outward, 1.087))));
    bonds.push(bond(ids[i], id));
  }
  void before;
  return withMeta(meta, atoms, bonds);
}

// ------------------------------ Structures ------------------------------

export const STRUCTURES: MoleculeStructure[] = [
  linearHomonuclear(
    {
      id: "hydrogen",
      name: "Hydrogen",
      formula: "H2",
      shape: "Linear",
      electronGeometry: "Linear",
      bondAngles: ["Not applicable (diatomic molecule)"],
      polarity: "Non-polar",
      hybridization: "Not applicable (1s–1s orbital overlap)",
      notes: "Two hydrogen atoms share a pair of electrons in a single σ bond. Bond length 0.74 Å.",
    },
    "H",
    0.74,
    1
  ),
  linearHomonuclear(
    {
      id: "oxygen",
      name: "Oxygen",
      formula: "O2",
      shape: "Linear",
      electronGeometry: "Linear",
      bondAngles: ["Not applicable (diatomic molecule)"],
      polarity: "Non-polar",
      hybridization: "Molecular orbital description (π* antibonding electrons)",
      notes: "A double bond (one σ and one π) joins the two oxygen atoms; bond length 1.208 Å.",
    },
    "O",
    1.208,
    2
  ),
  linearHomonuclear(
    {
      id: "nitrogen",
      name: "Nitrogen",
      formula: "N2",
      shape: "Linear",
      electronGeometry: "Linear",
      bondAngles: ["Not applicable (diatomic molecule)"],
      polarity: "Non-polar",
      hybridization: "sp",
      notes: "One σ bond and two π bonds give a very strong triple bond of length 1.098 Å.",
    },
    "N",
    1.098,
    3
  ),
  linearHomonuclear(
    {
      id: "fluorine",
      name: "Fluorine",
      formula: "F2",
      shape: "Linear",
      electronGeometry: "Linear",
      bondAngles: ["Not applicable (diatomic molecule)"],
      polarity: "Non-polar",
      hybridization: "Not applicable (p-orbital overlap)",
      notes: "A single covalent bond of length 1.412 Å between two fluorine atoms.",
    },
    "F",
    1.412,
    1
  ),
  linearHomonuclear(
    {
      id: "chlorine",
      name: "Chlorine",
      formula: "Cl2",
      shape: "Linear",
      electronGeometry: "Linear",
      bondAngles: ["Not applicable (diatomic molecule)"],
      polarity: "Non-polar",
      hybridization: "Not applicable (p-orbital overlap)",
      notes: "A single covalent bond of length 1.988 Å between two chlorine atoms.",
    },
    "Cl",
    1.988,
    1
  ),
  withMeta(
    {
      id: "ozone",
      name: "Ozone",
      formula: "O3",
      shape: "Bent",
      electronGeometry: "Trigonal planar (one lone pair on central O)",
      bondAngles: ["O–O–O 116.8°"],
      polarity: "Polar",
      hybridization: "sp²",
      notes: "The two O–O bonds are equivalent in the resonance hybrid (bond order 1.5, length 1.278 Å). One resonance form is drawn.",
    },
    [atom("O1", "O", [0, 0, 0]), atom("O2", "O", [1.278 * Math.sin(58.4 * DEG), 1.278 * Math.cos(58.4 * DEG), 0]), atom("O3", "O", [-1.278 * Math.sin(58.4 * DEG), 1.278 * Math.cos(58.4 * DEG), 0])],
    [bond("O1", "O2", 1.5), bond("O1", "O3", 1.5)]
  ),
  bentAX2(
    {
      id: "water",
      name: "Water",
      formula: "H2O",
      shape: "Bent",
      electronGeometry: "Tetrahedral (two lone pairs on O)",
      bondAngles: ["H–O–H 104.5°"],
      polarity: "Polar",
      hybridization: "sp³",
      notes: "Two O–H single bonds of length 0.958 Å. Lone pairs compress the bond angle below the tetrahedral 109.5°.",
    },
    "O",
    "H",
    0.958,
    104.45
  ),
  withMeta(
    {
      id: "hydrogen-chloride",
      name: "Hydrogen chloride",
      formula: "HCl",
      shape: "Linear (diatomic)",
      electronGeometry: "Linear",
      bondAngles: ["Not applicable (diatomic molecule)"],
      polarity: "Polar (dipole towards Cl)",
      hybridization: "Not applicable (1s–3p σ overlap)",
      notes: "A polar single bond of length 1.275 Å between hydrogen and chlorine.",
    },
    [atom("H1", "H", [0, 0, 0]), atom("Cl1", "Cl", [1.275, 0, 0])],
    [bond("H1", "Cl1")]
  ),
  bentAX2(
    {
      id: "hydrogen-sulfide",
      name: "Hydrogen sulfide",
      formula: "H2S",
      shape: "Bent",
      electronGeometry: "Tetrahedral (two lone pairs on S)",
      bondAngles: ["H–S–H 92.1°"],
      polarity: "Polar",
      hybridization: "Predominantly p-orbital bonding (simple hybridisation is limited)",
      notes: "S–H bonds are 1.336 Å. The angle is close to 90° because sulfur uses mainly p orbitals.",
    },
    "S",
    "H",
    1.336,
    92.1
  ),
  withMeta(
    {
      id: "hydrogen-cyanide",
      name: "Hydrogen cyanide",
      formula: "HCN",
      shape: "Linear",
      electronGeometry: "Linear",
      bondAngles: ["H–C≡N 180°"],
      polarity: "Polar",
      hybridization: "sp",
      notes: "H–C 1.064 Å and C≡N 1.156 Å; all three atoms lie on one line.",
    },
    [atom("H1", "H", [-1.064, 0, 0]), atom("C1", "C", [0, 0, 0]), atom("N1", "N", [1.156, 0, 0])],
    [bond("H1", "C1", 1), bond("C1", "N1", 3)]
  ),
  (() => {
    const o1: V3 = [-0.7375, 0, 0];
    const o2: V3 = [0.7375, 0, 0];
    const ref1 = v.norm(v.sub(o2, o1));
    const h1dir = bentDirectionInPlane(ref1, 94.8, 0.95, [0, 0, 1]);
    const ref2 = v.norm(v.sub(o1, o2));
    const perp2 = v.norm(v.cross([0, 0, 1], ref2));
    const h2dir = v.add(v.scale(ref2, Math.cos(94.8 * DEG)), v.scale(perp2, Math.sin(94.8 * DEG) * Math.cos(111.5 * DEG)));
    const h2dirZ = v.scale(v.cross(ref2, perp2), Math.sin(94.8 * DEG) * Math.sin(111.5 * DEG));
    const h2 = v.scale(v.norm(v.add(h2dir, h2dirZ)), 0.95);
    return withMeta(
      {
        id: "hydrogen-peroxide",
        name: "Hydrogen peroxide",
        formula: "H2O2",
        shape: "Non-planar (skew / book-like)",
        electronGeometry: "Tetrahedral at each O",
        bondAngles: ["O–O–H 94.8°", "H–O–O–H dihedral 111.5°"],
        polarity: "Polar",
        hybridization: "sp³",
        notes: "O–O 1.475 Å and O–H 0.95 Å. The two O–H bonds lie in different planes, giving a skewed structure.",
      },
      [atom("O1", "O", o1), atom("O2", "O", o2), atom("H1", "H", v.add(o1, h1dir)), atom("H2", "H", v.add(o2, h2))],
      [bond("O1", "O2"), bond("O1", "H1"), bond("O2", "H2")]
    );
  })(),
  withMeta(
    {
      id: "carbon-monoxide",
      name: "Carbon monoxide",
      formula: "CO",
      shape: "Linear (diatomic)",
      electronGeometry: "Linear",
      bondAngles: ["Not applicable (diatomic molecule)"],
      polarity: "Polar (small dipole)",
      hybridization: "Molecular orbital description is preferred for this diatomic molecule",
      notes: "A triple bond of length 1.128 Å with one lone pair on each atom.",
    },
    [atom("C1", "C", [-0.564, 0, 0]), atom("O1", "O", [0.564, 0, 0])],
    [bond("C1", "O1", 3)]
  ),
  withMeta(
    {
      id: "carbon-dioxide",
      name: "Carbon dioxide",
      formula: "CO2",
      shape: "Linear",
      electronGeometry: "Linear",
      bondAngles: ["O=C=O 180°"],
      polarity: "Non-polar overall (two opposite dipoles cancel)",
      hybridization: "sp",
      notes: "Two C=O double bonds of 1.16 Å point in opposite directions, so the bond dipoles cancel.",
    },
    [atom("O1", "O", [-1.16, 0, 0]), atom("C1", "C", [0, 0, 0]), atom("O2", "O", [1.16, 0, 0])],
    [bond("C1", "O1", 2), bond("C1", "O2", 2)]
  ),
  bentAX2(
    {
      id: "sulfur-dioxide",
      name: "Sulfur dioxide",
      formula: "SO2",
      shape: "Bent",
      electronGeometry: "Trigonal planar (one lone pair on S)",
      bondAngles: ["O–S–O 119.5°"],
      polarity: "Polar",
      hybridization: "sp²",
      notes: "Two equivalent S–O bonds of 1.431 Å (resonance; bond order 1.5). The lone pair gives a bent shape.",
    },
    "S",
    "O",
    1.431,
    119.5,
    1.5
  ),
  withMeta(
    {
      id: "sulfur-trioxide",
      name: "Sulfur trioxide",
      formula: "SO3",
      shape: "Trigonal planar",
      electronGeometry: "Trigonal planar",
      bondAngles: ["O–S–O 120°"],
      polarity: "Non-polar (symmetrical)",
      hybridization: "sp²",
      notes: "Three equivalent S–O bonds of 1.42 Å at 120° in a plane, represented by resonance contributors; the resonance hybrid has equivalent S–O bonds and the dipoles cancel.",
    },
    [
      atom("S1", "S", [0, 0, 0]),
      atom("O1", "O", [1.42, 0, 0]),
      atom("O2", "O", [1.42 * Math.cos(120 * DEG), 1.42 * Math.sin(120 * DEG), 0]),
      atom("O3", "O", [1.42 * Math.cos(240 * DEG), 1.42 * Math.sin(240 * DEG), 0]),
    ],
    [bond("S1", "O1", 1.5), bond("S1", "O2", 1.5), bond("S1", "O3", 1.5)]
  ),
  bentAX2(
    {
      id: "nitrogen-dioxide",
      name: "Nitrogen dioxide",
      formula: "NO2",
      shape: "Bent",
      electronGeometry: "Trigonal planar (one odd electron on N)",
      bondAngles: ["O–N–O 134.1°"],
      polarity: "Polar",
      hybridization: "sp²",
      notes: "A radical with an unpaired electron on nitrogen. N–O bonds are 1.193 Å (resonance, bond order ~1.5).",
    },
    "N",
    "O",
    1.193,
    134.1,
    1.5
  ),
  withMeta(
    {
      id: "nitrous-oxide",
      name: "Dinitrogen monoxide",
      formula: "N2O",
      shape: "Linear",
      electronGeometry: "Linear",
      bondAngles: ["N–N–O 180°"],
      polarity: "Polar (small dipole)",
      hybridization: "sp",
      notes: "Linear N–N–O arrangement (N–N 1.128 Å, N–O 1.184 Å). The bonding is a resonance hybrid of N≡N⁺–O⁻ and N⁻=N⁺=O.",
    },
    [atom("N1", "N", [-1.128, 0, 0]), atom("N2", "N", [0, 0, 0]), atom("O1", "O", [1.184, 0, 0])],
    [bond("N1", "N2", 2.5), bond("N2", "O1", 1.5)]
  ),
  (() => {
    // P4O10: tetrahedral P4 cage, six bridging O atoms, four terminal P=O groups.
    const a = 1.131;
    const signs: V3[] = [
      [1, 1, 1],
      [1, -1, -1],
      [-1, 1, -1],
      [-1, -1, 1],
    ];
    const pPositions = signs.map((s) => v.scale(s, a));
    const atoms: StructureAtom[] = pPositions.map((pos, index) => atom(`P${index + 1}`, "P", pos));
    const bonds: StructureBond[] = [];
    // Bridging oxygens at midpoints of the six P–P edges.
    let bridgeIndex = 1;
    for (let i = 0; i < 4; i += 1) {
      for (let j = i + 1; j < 4; j += 1) {
        const mid = v.scale(v.add(pPositions[i], pPositions[j]), 0.5);
        const id = `O${bridgeIndex}`;
        bridgeIndex += 1;
        atoms.push(atom(id, "O", mid));
        bonds.push(bond(`P${i + 1}`, id), bond(`P${j + 1}`, id));
      }
    }
    pPositions.forEach((pos, index) => {
      const outward = v.norm(signs[index]);
      const id = `O${bridgeIndex}`;
      bridgeIndex += 1;
      atoms.push(atom(id, "O", v.add(pos, v.scale(outward, 1.40))));
      bonds.push(bond(`P${index + 1}`, id, 2));
    });
    return withMeta(
      {
        id: "phosphorus-pentoxide",
        name: "Phosphorus pentoxide",
        formula: "P4O10",
        shape: "Cage (tetrahedral P4 core)",
        electronGeometry: "Tetrahedral at each P",
        bondAngles: ["P–O–P ≈ 180° (bridging)", "O=P–O ≈ 109°"],
        polarity: "Polar molecule overall (highly reactive with water)",
        hybridization: "sp³",
        notes: "The molecular formula is P4O10: four phosphorus atoms bridged by six oxygen atoms with four terminal P=O groups. Coordinates are idealised from the known cage structure.",
      },
      atoms,
      bonds
    );
  })(),
  withMeta(
    {
      id: "boron-trifluoride",
      name: "Boron trifluoride",
      formula: "BF3",
      shape: "Trigonal planar",
      electronGeometry: "Trigonal planar",
      bondAngles: ["F–B–F 120°"],
      polarity: "Non-polar (symmetrical)",
      hybridization: "sp²",
      notes: "B–F bonds are 1.307 Å. Boron has only six valence electrons (an incomplete octet), making BF3 a Lewis acid.",
    },
    [
      atom("B1", "B", [0, 0, 0]),
      atom("F1", "F", [1.307, 0, 0]),
      atom("F2", "F", [1.307 * Math.cos(120 * DEG), 1.307 * Math.sin(120 * DEG), 0]),
      atom("F3", "F", [1.307 * Math.cos(240 * DEG), 1.307 * Math.sin(240 * DEG), 0]),
    ],
    [bond("B1", "F1"), bond("B1", "F2"), bond("B1", "F3")]
  ),
  (() => {
    const atoms: StructureAtom[] = [atom("S1", "S", [0, 0, 0])];
    const bonds: StructureBond[] = [];
    const axes: V3[] = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1],
    ];
    axes.forEach((axis, index) => {
      const id = `F${index + 1}`;
      atoms.push(atom(id, "F", v.scale(axis, 1.561)));
      bonds.push(bond("S1", id));
    });
    return withMeta(
      {
        id: "sulfur-hexafluoride",
        name: "Sulfur hexafluoride",
        formula: "SF6",
        shape: "Octahedral",
        electronGeometry: "Octahedral",
        bondAngles: ["F–S–F 90° (adjacent)", "F–S–F 180° (opposite)"],
        polarity: "Non-polar (symmetrical)",
        hybridization: "Not assigned (octahedral molecular-orbital description)",
        notes: "Six equivalent S–F bonds of 1.561 Å point to the corners of an octahedron; all bond dipoles cancel. The traditional sp³d² label is a geometrical shorthand, not a literal d-orbital hybridisation model.",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    const atoms: StructureAtom[] = [atom("C1", "C", [0, 0, 0])];
    const bonds: StructureBond[] = [];
    const ligands = ["Cl", "Cl", "Cl", "Cl"];
    TETRA_UNIT.forEach((dir, index) => {
      const id = `Cl${index + 1}`;
      atoms.push(atom(id, ligands[index], v.scale(dir, 1.77)));
      bonds.push(bond("C1", id));
    });
    return withMeta(
      {
        id: "carbon-tetrachloride",
        name: "Tetrachloromethane",
        formula: "CCl4",
        shape: "Tetrahedral",
        electronGeometry: "Tetrahedral",
        bondAngles: ["Cl–C–Cl 109.5°"],
        polarity: "Non-polar (symmetrical)",
        hybridization: "sp³",
        notes: "Four C–Cl bonds of 1.77 Å point to the corners of a tetrahedron; identical bond dipoles cancel.",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    const atoms: StructureAtom[] = [atom("C1", "C", [0, 0, 0])];
    const bonds: StructureBond[] = [];
    const order: [string, number][] = [
      ["H", 1.09],
      ["Cl", 1.76],
      ["Cl", 1.76],
      ["Cl", 1.76],
    ];
    TETRA_UNIT.forEach((dir, index) => {
      const [el, len] = order[index];
      const id = `${el}${index + 1}`;
      atoms.push(atom(id, el, v.scale(dir, len)));
      bonds.push(bond("C1", id));
    });
    return withMeta(
      {
        id: "chloroform",
        name: "Trichloromethane (chloroform)",
        formula: "CHCl3",
        shape: "Tetrahedral",
        electronGeometry: "Tetrahedral",
        bondAngles: ["Cl–C–Cl 109.5°", "H–C–Cl 109.5°"],
        polarity: "Polar (C–H and C–Cl dipoles do not cancel)",
        hybridization: "sp³",
        notes: "A tetrahedral carbon bonded to one hydrogen (1.09 Å) and three chlorines (1.76 Å).",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    const atoms: StructureAtom[] = [atom("C1", "C", [0, 0, 0])];
    const bonds: StructureBond[] = [];
    const order: [string, number][] = [
      ["H", 1.09],
      ["H", 1.09],
      ["Cl", 1.77],
      ["Cl", 1.77],
    ];
    TETRA_UNIT.forEach((dir, index) => {
      const [el, len] = order[index];
      const id = `${el}${index + 1}`;
      atoms.push(atom(id, el, v.scale(dir, len)));
      bonds.push(bond("C1", id));
    });
    return withMeta(
      {
        id: "dichloromethane",
        name: "Dichloromethane",
        formula: "CH2Cl2",
        shape: "Tetrahedral",
        electronGeometry: "Tetrahedral",
        bondAngles: ["Cl–C–Cl 109.5°", "H–C–H 109.5°"],
        polarity: "Polar",
        hybridization: "sp³",
        notes: "Two C–H bonds (1.09 Å) and two C–Cl bonds (1.77 Å) arranged tetrahedrally around carbon.",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    const angle = 107.8;
    const atoms: StructureAtom[] = [atom("N1", "N", [0, 0, 0])];
    const bonds: StructureBond[] = [];
    const cosAlpha = Math.sqrt((Math.cos(angle * DEG) + 0.5) / 1.5);
    const polar = Math.acos(cosAlpha) / DEG;
    for (let i = 0; i < 3; i += 1) {
      const pos = v.fromAngles(polar, i * 120, 1.012);
      const id = `H${i + 1}`;
      atoms.push(atom(id, "H", [pos[0], pos[1], -pos[2]]));
      bonds.push(bond("N1", id));
    }
    return withMeta(
      {
        id: "ammonia",
        name: "Ammonia",
        formula: "NH3",
        shape: "Trigonal pyramidal",
        electronGeometry: "Tetrahedral (one lone pair on N)",
        bondAngles: ["H–N–H 107.8°"],
        polarity: "Polar (lone pair dipole)",
        hybridization: "sp³",
        notes: "N–H bonds are 1.012 Å. The lone pair compresses the H–N–H angle slightly below 109.5° and allows ammonia to accept a proton, forming NH4+.",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    const angle = 93.5;
    const atoms: StructureAtom[] = [atom("P1", "P", [0, 0, 0])];
    const bonds: StructureBond[] = [];
    // Trigonal pyramidal: three bonds at 93.5° to each other.
    const cosAlpha = Math.sqrt((Math.cos(angle * DEG) + 0.5) / 1.5);
    const polar = Math.acos(cosAlpha) / DEG;
    for (let i = 0; i < 3; i += 1) {
      const pos = v.fromAngles(polar, i * 120, 1.42);
      const id = `H${i + 1}`;
      atoms.push(atom(id, "H", [pos[0], pos[1], -pos[2]]));
      bonds.push(bond("P1", id));
    }
    return withMeta(
      {
        id: "phosphine",
        name: "Phosphine",
        formula: "PH3",
        shape: "Trigonal pyramidal",
        electronGeometry: "Tetrahedral (one lone pair on P)",
        bondAngles: ["H–P–H 93.5°"],
        polarity: "Polar (weakly)",
        hybridization: "Predominantly p-orbital bonding (simple hybridisation is limited)",
        notes: "P–H bonds are 1.42 Å. The bond angle is close to 90°, much smaller than ammonia's 107.8°.",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    const atoms: StructureAtom[] = [atom("C1", "C", [0, 0, 0])];
    const bonds: StructureBond[] = [];
    TETRA_UNIT.forEach((dir, index) => {
      const id = `H${index + 1}`;
      atoms.push(atom(id, "H", v.scale(dir, 1.087)));
      bonds.push(bond("C1", id));
    });
    return withMeta(
      {
        id: "methane",
        name: "Methane",
        formula: "CH4",
        shape: "Tetrahedral",
        electronGeometry: "Tetrahedral",
        bondAngles: ["H–C–H 109.5°"],
        polarity: "Non-polar (symmetrical)",
        hybridization: "sp³",
        notes: "Four equivalent C–H bonds of 1.087 Å point to the corners of a regular tetrahedron.",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    const atoms: StructureAtom[] = [];
    const bonds: StructureBond[] = [];
    const c1: V3 = [-0.767, 0, 0];
    const c2: V3 = [0.767, 0, 0];
    atoms.push(atom("C1", "C", c1), atom("C2", "C", c2));
    bonds.push(bond("C1", "C2"));
    addHydrogens(atoms, bonds, "C1", c1, [v.norm(v.sub(c2, c1))], 3, 1.09, 0);
    addHydrogens(atoms, bonds, "C2", c2, [v.norm(v.sub(c1, c2))], 3, 1.09, 60);
    return withMeta(
      {
        id: "ethane",
        name: "Ethane",
        formula: "C2H6",
        shape: "Two tetrahedral carbons (staggered conformation)",
        electronGeometry: "Tetrahedral at each C",
        bondAngles: ["H–C–H 109.5°", "H–C–C 109.5°"],
        polarity: "Non-polar",
        hybridization: "sp³",
        notes: "C–C bond 1.534 Å, C–H 1.09 Å. The staggered conformation minimises repulsion between the C–H bonds.",
      },
      atoms,
      bonds
    );
  })(),
  chainAlkane(
    {
      id: "propane",
      name: "Propane",
      formula: "C3H8",
      shape: "Zig-zag carbon chain, tetrahedral carbons",
      electronGeometry: "Tetrahedral at each C",
      bondAngles: ["C–C–C 109.5°", "H–C–H 109.5°"],
      polarity: "Non-polar",
      hybridization: "sp³",
      notes: "C–C bonds are about 1.526 Å and C–H bonds 1.09 Å. The three carbons form a bent zig-zag.",
    },
    3,
    1.526
  ),
  chainAlkane(
    {
      id: "butane",
      name: "Butane (n-butane)",
      formula: "C4H10",
      shape: "Zig-zag carbon chain (anti conformation), tetrahedral carbons",
      electronGeometry: "Tetrahedral at each C",
      bondAngles: ["C–C–C 109.5°", "H–C–H 109.5°"],
      polarity: "Non-polar (very weak dispersion forces)",
      hybridization: "sp³",
      notes: "Four carbons in a zig-zag with C–C bonds around 1.53 Å; the anti conformation is the most stable.",
    },
    4,
    1.531
  ),
  (() => {
    const half = 1.339 / 2;
    const c1: V3 = [-half, 0, 0];
    const c2: V3 = [half, 0, 0];
    const atoms: StructureAtom[] = [atom("C1", "C", c1), atom("C2", "C", c2)];
    const bonds: StructureBond[] = [bond("C1", "C2", 2)];
    const hLength = 1.087;
    for (const sign of [1, -1]) {
      atoms.push(atom(`H${sign === 1 ? 1 : 2}`, "H", v.add(c1, [hLength * Math.cos(120 * DEG), sign * hLength * Math.sin(120 * DEG), 0])));
      atoms.push(atom(`H${sign === 1 ? 3 : 4}`, "H", v.add(c2, [hLength * Math.cos(60 * DEG), sign * hLength * Math.sin(60 * DEG), 0])));
    }
    bonds.push(bond("C1", "H1"), bond("C1", "H2"), bond("C2", "H3"), bond("C2", "H4"));
    return withMeta(
      {
        id: "ethene",
        name: "Ethene",
        formula: "C2H4",
        shape: "Planar",
        electronGeometry: "Trigonal planar at each C",
        bondAngles: ["H–C–H 117.4°", "H–C=C 121.3°"],
        polarity: "Non-polar",
        hybridization: "sp²",
        notes: "C=C double bond 1.339 Å, C–H 1.087 Å. All six atoms lie in one plane with bond angles close to 120°.",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    const half = 1.203 / 2;
    const atoms: StructureAtom[] = [
      atom("H1", "H", [-(half + 1.063), 0, 0]),
      atom("C1", "C", [-half, 0, 0]),
      atom("C2", "C", [half, 0, 0]),
      atom("H2", "H", [half + 1.063, 0, 0]),
    ];
    return withMeta(
      {
        id: "ethyne",
        name: "Ethyne (acetylene)",
        formula: "C2H2",
        shape: "Linear",
        electronGeometry: "Linear at each C",
        bondAngles: ["H–C≡C 180°"],
        polarity: "Non-polar",
        hybridization: "sp",
        notes: "C≡C triple bond 1.203 Å and C–H 1.063 Å; all four atoms are linear.",
      },
      atoms,
      [bond("H1", "C1"), bond("C1", "C2", 3), bond("C2", "H2")]
    );
  })(),
  benzeneRing({
    id: "benzene",
    name: "Benzene",
    formula: "C6H6",
    shape: "Planar regular hexagon",
    electronGeometry: "Trigonal planar at each C",
    bondAngles: ["C–C–C 120°", "H–C–C 120°"],
    polarity: "Non-polar",
    hybridization: "sp²",
    notes: "All six C–C bonds are equal (1.397 Å) because six π electrons are delocalised around the ring (aromatic, bond order 1.5). C–H bonds are 1.087 Å.",
  }),
  benzeneRing(
    {
      id: "toluene",
      name: "Toluene (methylbenzene)",
      formula: "C7H8",
      shape: "Planar aromatic ring with tetrahedral methyl group",
      electronGeometry: "Trigonal planar ring C, tetrahedral methyl C",
      bondAngles: ["Ring C–C–C 120°", "H–C–H 109.5°"],
      polarity: "Non-polar / very weakly polar",
      hybridization: "sp² (ring), sp³ (methyl)",
      notes: "A methyl group replaces one hydrogen on benzene. The C(ring)–C(methyl) bond is about 1.51 Å; the methyl hydrogens are tetrahedral.",
    },
    (atoms, bonds, carbonPositions, ids) => {
      const pos = carbonPositions[0];
      const outward = v.norm(pos);
      const methylPos = v.add(pos, v.scale(outward, 1.51));
      atoms.push(atom("C7", "C", methylPos));
      bonds.push(bond(ids[0], "C7"));
      addHydrogens(atoms, bonds, "C7", methylPos, [v.norm(v.sub(pos, methylPos))], 3, 1.09, 0);
    }
  ),
  (() => {
    const c: V3 = [0, 0, 0];
    const o: V3 = [1.425, 0, 0];
    const atoms: StructureAtom[] = [atom("C1", "C", c), atom("O1", "O", o)];
    const bonds: StructureBond[] = [bond("C1", "O1")];
    addHydrogens(atoms, bonds, "C1", c, [v.norm(v.sub(o, c))], 3, 1.09, 0);
    const ohDir = bentDirectionInPlane(v.norm(v.sub(c, o)), 108.5, 0.96, [0, 0, 1]);
    atoms.push(atom("H-O", "H", v.add(o, ohDir)));
    bonds.push(bond("O1", "H-O"));
    return withMeta(
      {
        id: "methanol",
        name: "Methanol",
        formula: "CH3OH",
        shape: "Tetrahedral C, bent O",
        electronGeometry: "Tetrahedral at C; bent at O",
        bondAngles: ["C–O–H 108.5°", "H–C–H 109.5°"],
        polarity: "Polar (hydrogen bonding)",
        hybridization: "sp³",
        notes: "C–O bond 1.425 Å, O–H 0.96 Å, C–H 1.09 Å. The O–H group makes methanol a hydrogen-bonding solvent.",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    const c1: V3 = [-0.756, 0, 0];
    const c2: V3 = [0.756, 0, 0];
    const atoms: StructureAtom[] = [atom("C1", "C", c1), atom("C2", "C", c2)];
    const bonds: StructureBond[] = [bond("C1", "C2")];
    addHydrogens(atoms, bonds, "C1", c1, [v.norm(v.sub(c2, c1))], 3, 1.09, 60);
    const c2Remaining = aroundAxis(v.norm(v.sub(c1, c2)), 1.43, 0, 3);
    const oPos = v.add(c2, c2Remaining[0]);
    atoms.push(atom("O1", "O", oPos));
    bonds.push(bond("C2", "O1"));
    [1, 2].forEach((idx) => {
      const id = `H${idx}`;
      atoms.push(atom(id, "H", v.add(c2, c2Remaining[idx])));
      bonds.push(bond("C2", id));
    });
    const ohDir = bentDirectionInPlane(v.norm(v.sub(c2, oPos)), 108.5, 0.96, v.norm(v.cross(v.sub(c1, c2), v.sub(oPos, c2))));
    atoms.push(atom("H-O", "H", v.add(oPos, ohDir)));
    bonds.push(bond("O1", "H-O"));
    return withMeta(
      {
        id: "ethanol",
        name: "Ethanol",
        formula: "C2H5OH",
        shape: "Tetrahedral carbons, bent oxygen",
        electronGeometry: "Tetrahedral at C; bent at O",
        bondAngles: ["C–C–O 109.5°", "C–O–H 108.5°"],
        polarity: "Polar (hydrogen bonding)",
        hybridization: "sp³",
        notes: "C–C 1.512 Å, C–O 1.431 Å, O–H 0.96 Å. The hydroxyl group forms hydrogen bonds with water.",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    // Propan-1-ol: 3-carbon zig-zag chain ending with OH.
    const cc = 1.526;
    const ch = 1.09;
    const half = (109.47 * DEG) / 2;
    const stepX = cc * Math.sin(half);
    const stepY = cc * Math.cos(half);
    const c1: V3 = [-stepX, stepY / 2, 0];
    const c2: V3 = [0, -stepY / 2, 0];
    const c3: V3 = [stepX, stepY / 2, 0];
    const atoms: StructureAtom[] = [atom("C1", "C", c1), atom("C2", "C", c2), atom("C3", "C", c3)];
    const bonds: StructureBond[] = [bond("C1", "C2"), bond("C2", "C3")];
    addHydrogens(atoms, bonds, "C1", c1, [v.norm(v.sub(c2, c1))], 3, ch, 0);
    addHydrogens(atoms, bonds, "C2", c2, [v.norm(v.sub(c1, c2)), v.norm(v.sub(c3, c2))], 2, ch, 0);
    const c3Remaining = aroundAxis(v.norm(v.sub(c2, c3)), 1.43, 0, 3);
    const oPos = v.add(c3, c3Remaining[0]);
    atoms.push(atom("O1", "O", oPos));
    bonds.push(bond("C3", "O1"));
    [1, 2].forEach((idx) => {
      const id = `C3-H${idx}`;
      atoms.push(atom(id, "H", v.add(c3, c3Remaining[idx])));
      bonds.push(bond("C3", id));
    });
    const ohDir = bentDirectionInPlane(v.norm(v.sub(c3, oPos)), 108.5, 0.96, v.norm(v.cross(v.sub(c2, c3), v.sub(oPos, c3))));
    atoms.push(atom("H-O", "H", v.add(oPos, ohDir)));
    bonds.push(bond("O1", "H-O"));
    return withMeta(
      {
        id: "propan-1-ol",
        name: "Propan-1-ol",
        formula: "C3H7OH",
        shape: "Zig-zag chain with terminal C–OH",
        electronGeometry: "Tetrahedral at C; bent at O",
        bondAngles: ["C–C–C 109.5°", "C–O–H 108.5°"],
        polarity: "Polar",
        hybridization: "sp³",
        notes: "A primary alcohol: the OH group is attached to the end carbon of a three-carbon chain.",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    const c: V3 = [0, 0, 0];
    const atoms: StructureAtom[] = [atom("C2", "C", c)];
    const bonds: StructureBond[] = [];
    const dirs = v.scale(TETRA_UNIT[0], 0); // placeholder to keep structure explicit
    void dirs;
    const tetra = TETRA_UNIT;
    const methyl1 = v.scale(tetra[0], 1.53);
    const methyl2 = v.scale(tetra[1], 1.53);
    const oPos = v.scale(tetra[2], 1.43);
    const hPos = v.scale(tetra[3], 1.09);
    atoms.push(atom("C1", "C", methyl1), atom("C3", "C", methyl2), atom("O1", "O", oPos), atom("H-C2", "H", hPos));
    bonds.push(bond("C2", "C1"), bond("C2", "C3"), bond("C2", "O1"), bond("C2", "H-C2"));
    addHydrogens(atoms, bonds, "C1", methyl1, [v.norm(v.sub(c, methyl1))], 3, 1.09, 0);
    addHydrogens(atoms, bonds, "C3", methyl2, [v.norm(v.sub(c, methyl2))], 3, 1.09, 0);
    const ohDir = bentDirection(v.norm(v.sub(c, oPos)), 108.5, 0.96);
    atoms.push(atom("H-O", "H", v.add(oPos, ohDir)));
    bonds.push(bond("O1", "H-O"));
    return withMeta(
      {
        id: "propan-2-ol",
        name: "Propan-2-ol (isopropanol)",
        formula: "CH3CHOHCH3",
        shape: "Branched secondary alcohol",
        electronGeometry: "Tetrahedral at C; bent at O",
        bondAngles: ["C–C–C 109.5°", "C–O–H 108.5°"],
        polarity: "Polar",
        hybridization: "sp³",
        notes: "The OH group is attached to the middle carbon, which is bonded to two methyl groups and one hydrogen.",
      },
      atoms,
      bonds
    );
  })(),
  benzeneRing(
    {
      id: "phenol",
      name: "Phenol",
      formula: "C6H5OH",
      shape: "Planar ring with bent C–O–H",
      electronGeometry: "Trigonal planar ring C, bent O",
      bondAngles: ["C–C–O 120°", "C–O–H ≈ 109°"],
      polarity: "Polar (weakly acidic OH)",
      hybridization: "sp² (ring), sp³-like (O)",
      notes: "The oxygen lone pairs overlap with the aromatic ring, stabilising the phenoxide ion and making phenol weakly acidic.",
    },
    (atoms, bonds, carbonPositions, ids) => {
      const pos = carbonPositions[0];
      const outward = v.norm(pos);
      const oPos = v.add(pos, v.scale(outward, 1.36));
      atoms.push(atom("O1", "O", oPos));
      bonds.push(bond(ids[0], "O1"));
      const ref = v.norm(v.sub(pos, oPos));
      const perp = v.norm(v.cross([0, 0, 1], ref));
      const hDir = v.scale(v.norm(v.add(v.scale(ref, Math.cos(109 * DEG)), v.scale(perp, Math.sin(109 * DEG)))), 0.96);
      atoms.push(atom("H-O", "H", v.add(oPos, hDir)));
      bonds.push(bond("O1", "H-O"));
    }
  ),
  withMeta(
    {
      id: "formaldehyde",
      name: "Methanal (formaldehyde)",
      formula: "CH2O",
      shape: "Trigonal planar",
      electronGeometry: "Trigonal planar",
      bondAngles: ["H–C=O 121.9°", "H–C–H 116.2°"],
      polarity: "Polar",
      hybridization: "sp²",
      notes: "C=O bond 1.205 Å and C–H 1.111 Å in one plane; the polar carbonyl group makes methanal reactive.",
    },
    [
      atom("C1", "C", [0, 0, 0]),
      atom("O1", "O", [1.205, 0, 0]),
      atom("H1", "H", [1.111 * Math.cos(120 * DEG), 1.111 * Math.sin(120 * DEG), 0]),
      atom("H2", "H", [1.111 * Math.cos(240 * DEG), 1.111 * Math.sin(240 * DEG), 0]),
    ],
    [bond("C1", "O1", 2), bond("C1", "H1"), bond("C1", "H2")]
  ),
  (() => {
    const c: V3 = [0, 0, 0];
    const oPos: V3 = [0, 1.216, 0];
    const methylPos: V3 = [1.501 * Math.cos(210 * DEG), 1.501 * Math.sin(210 * DEG), 0];
    const hPos: V3 = [1.10 * Math.cos(330 * DEG), 1.10 * Math.sin(330 * DEG), 0];
    const atoms: StructureAtom[] = [atom("C1", "C", c), atom("O1", "O", oPos), atom("C2", "C", methylPos), atom("H-C1", "H", hPos)];
    const bonds: StructureBond[] = [bond("C1", "O1", 2), bond("C1", "C2"), bond("C1", "H-C1")];
    addHydrogens(atoms, bonds, "C2", methylPos, [v.norm(v.sub(c, methylPos))], 3, 1.09, 0);
    return withMeta(
      {
        id: "acetaldehyde",
        name: "Ethanal (acetaldehyde)",
        formula: "CH3CHO",
        shape: "Planar carbonyl group with tetrahedral methyl",
        electronGeometry: "Trigonal planar carbonyl C; tetrahedral methyl C",
        bondAngles: ["O=C–C 124.1°", "O=C–H 121.3°"],
        polarity: "Polar",
        hybridization: "sp² (carbonyl), sp³ (methyl)",
        notes: "C=O 1.216 Å, C–C 1.501 Å. Ethanal is the two-carbon aldehyde formed by oxidising ethanol.",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    const c: V3 = [0, 0, 0];
    const oPos: V3 = [0, 1.222, 0];
    const half = (116.5 / 2) * DEG;
    const leftPos: V3 = [1.52 * Math.sin(half) * -1, -1.52 * Math.cos(half), 0];
    const rightPos: V3 = [1.52 * Math.sin(half), -1.52 * Math.cos(half), 0];
    const atoms: StructureAtom[] = [atom("C2", "C", c), atom("O1", "O", oPos), atom("C1", "C", leftPos), atom("C3", "C", rightPos)];
    const bonds: StructureBond[] = [bond("C2", "O1", 2), bond("C2", "C1"), bond("C2", "C3")];
    addHydrogens(atoms, bonds, "C1", leftPos, [v.norm(v.sub(c, leftPos))], 3, 1.09, 0);
    addHydrogens(atoms, bonds, "C3", rightPos, [v.norm(v.sub(c, rightPos))], 3, 1.09, 60);
    return withMeta(
      {
        id: "acetone",
        name: "Propanone (acetone)",
        formula: "CH3COCH3",
        shape: "Planar carbonyl with two tetrahedral methyls",
        electronGeometry: "Trigonal planar carbonyl C; tetrahedral methyl C",
        bondAngles: ["C–C–C 116.5°", "O=C–C 121.8°"],
        polarity: "Polar",
        hybridization: "sp² (carbonyl), sp³ (methyls)",
        notes: "The simplest ketone: a carbonyl carbon bonded to two methyl groups, C=O 1.222 Å.",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    const c: V3 = [0, 0, 0];
    const atoms: StructureAtom[] = [atom("C1", "C", c)];
    const bonds: StructureBond[] = [];
    const oDouble = v.scale(v.fromAngles(90, 0), 1.202);
    const hPos = v.scale(v.fromAngles(90, 120), 1.097);
    const singleO = v.scale(v.fromAngles(90, 240), 1.343);
    atoms.push(atom("O1", "O", oDouble), atom("H1", "H", hPos), atom("O2", "O", singleO));
    bonds.push(bond("C1", "O1", 2), bond("C1", "H1"), bond("C1", "O2"));
    const ohDir = bentDirectionInPlane(v.norm(v.sub(c, singleO)), 106.3, 0.972, [0, 0, 1]);
    atoms.push(atom("H-O", "H", v.add(singleO, ohDir)));
    bonds.push(bond("O2", "H-O"));
    return withMeta(
      {
        id: "formic-acid",
        name: "Methanoic acid (formic acid)",
        formula: "HCOOH",
        shape: "Planar (except O–H hydrogen orientation)",
        electronGeometry: "Trigonal planar at C; bent at O",
        bondAngles: ["O=C–O 124.9°", "C–O–H 106.3°"],
        polarity: "Polar (hydrogen bonding)",
        hybridization: "sp²",
        notes: "C=O 1.202 Å, C–O 1.343 Å, C–H 1.097 Å. The carboxyl group is planar.",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    const c2: V3 = [0, 0, 0];
    const c1: V3 = [-1.52, 0, 0];
    const atoms: StructureAtom[] = [atom("C2", "C", c2), atom("C1", "C", c1)];
    const bonds: StructureBond[] = [bond("C1", "C2")];
    const oDouble: V3 = v.scale(v.fromAngles(90, 60), 1.214);
    const oSingle: V3 = v.scale(v.fromAngles(90, -60), 1.364);
    atoms.push(atom("O1", "O", oDouble), atom("O2", "O", oSingle));
    bonds.push(bond("C2", "O1", 2), bond("C2", "O2"));
    const ohDir = bentDirectionInPlane(v.norm(v.sub(c2, oSingle)), 106.0, 0.972, [0, 0, 1]);
    atoms.push(atom("H-O", "H", v.add(oSingle, ohDir)));
    bonds.push(bond("O2", "H-O"));
    addHydrogens(atoms, bonds, "C1", c1, [v.norm(v.sub(c2, c1))], 3, 1.09, 0);
    return withMeta(
      {
        id: "acetic-acid",
        name: "Ethanoic acid (acetic acid)",
        formula: "CH3COOH",
        shape: "Planar carboxyl group with tetrahedral methyl",
        electronGeometry: "Trigonal planar carboxyl C; tetrahedral methyl C",
        bondAngles: ["O=C–O 123.4°", "C–O–H 106°"],
        polarity: "Polar (hydrogen bonding; weak acid)",
        hybridization: "sp² (carboxyl), sp³ (methyl)",
        notes: "C=O 1.214 Å, C–O 1.364 Å, C–C 1.52 Å. The carboxyl group is planar and delocalises the negative charge in the ethanoate ion.",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    const s: V3 = [0, 0, 0];
    const atoms: StructureAtom[] = [atom("S1", "S", s)];
    const bonds: StructureBond[] = [];
    // Tetrahedral directions with S at the centre.
    const dirs = TETRA_UNIT;
    const doubles = [dirs[0], dirs[1]];
    const singles = [dirs[2], dirs[3]];
    doubles.forEach((dir, index) => {
      const id = `O${index + 1}`;
      atoms.push(atom(id, "O", v.scale(dir, 1.43)));
      bonds.push(bond("S1", id, 2));
    });
    singles.forEach((dir, index) => {
      const id = `O${index + 3}`;
      const oPos = v.scale(dir, 1.57);
      atoms.push(atom(id, "O", oPos));
      bonds.push(bond("S1", id));
      const ohDir = bentDirection(v.norm(v.sub(s, oPos)), 108, 0.97);
      atoms.push(atom(`H${index + 1}`, "H", v.add(oPos, ohDir)));
      bonds.push(bond(id, `H${index + 1}`));
    });
    return withMeta(
      {
        id: "sulfuric-acid",
        name: "Sulfuric acid",
        formula: "H2SO4",
        shape: "Tetrahedral at sulfur",
        electronGeometry: "Tetrahedral",
        bondAngles: ["O=S=O ≈ 109°", "S–O–H ≈ 108°"],
        polarity: "Polar (strong diprotic acid)",
        hybridization: "sp³",
        notes: "Two S=O groups (1.43 Å) and two S–O–H groups (S–O 1.57 Å, O–H 0.97 Å) around a tetrahedral sulfur atom.",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    const n: V3 = [0, 0, 0];
    const atoms: StructureAtom[] = [atom("N1", "N", n)];
    const bonds: StructureBond[] = [];
    const o1 = v.scale(v.fromAngles(90, 90), 1.21);
    const o2 = v.scale(v.fromAngles(90, 210), 1.21);
    const o3 = v.scale(v.fromAngles(90, 330), 1.41);
    atoms.push(atom("O1", "O", o1), atom("O2", "O", o2), atom("O3", "O", o3));
    bonds.push(bond("N1", "O1", 1.5), bond("N1", "O2", 1.5), bond("N1", "O3"));
    const ohDir = bentDirectionInPlane(v.norm(v.sub(n, o3)), 102, 0.97, [0, 0, 1]);
    atoms.push(atom("H1", "H", v.add(o3, ohDir)));
    bonds.push(bond("O3", "H1"));
    return withMeta(
      {
        id: "nitric-acid",
        name: "Nitric acid",
        formula: "HNO3",
        shape: "Planar (trigonal at nitrogen)",
        electronGeometry: "Trigonal planar",
        bondAngles: ["O=N–O 120°", "N–O–H ≈ 102°"],
        polarity: "Polar (strong acid)",
        hybridization: "sp²",
        notes: "The two terminal N–O bonds are equivalent in the resonance hybrid (about 1.21 Å; bond order 1.5); the N–O(H) bond is longer (about 1.41 Å).",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    const p: V3 = [0, 0, 0];
    const atoms: StructureAtom[] = [atom("P1", "P", p)];
    const bonds: StructureBond[] = [];
    const dirs = TETRA_UNIT;
    atoms.push(atom("O1", "O", v.scale(dirs[0], 1.48)));
    bonds.push(bond("P1", "O1", 2));
    for (let i = 1; i < 4; i += 1) {
      const oPos = v.scale(dirs[i], 1.57);
      const id = `O${i + 1}`;
      atoms.push(atom(id, "O", oPos));
      bonds.push(bond("P1", id));
      const ohDir = bentDirection(v.norm(v.sub(p, oPos)), 108, 0.97);
      atoms.push(atom(`H${i}`, "H", v.add(oPos, ohDir)));
      bonds.push(bond(id, `H${i}`));
    }
    return withMeta(
      {
        id: "phosphoric-acid",
        name: "Phosphoric acid",
        formula: "H3PO4",
        shape: "Tetrahedral at phosphorus",
        electronGeometry: "Tetrahedral",
        bondAngles: ["O=P–O ≈ 109°", "P–O–H ≈ 108°"],
        polarity: "Polar (triprotic acid)",
        hybridization: "sp³",
        notes: "One P=O group (1.48 Å) and three P–O–H groups (P–O 1.57 Å) arranged tetrahedrally around phosphorus.",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    const n: V3 = [0, 0, 0];
    const atoms: StructureAtom[] = [atom("N1", "N", n)];
    const bonds: StructureBond[] = [];
    TETRA_UNIT.forEach((dir, index) => {
      const id = `H${index + 1}`;
      atoms.push(atom(id, "H", v.scale(dir, 1.03)));
      bonds.push(bond("N1", id));
    });
    return withMeta(
      {
        id: "ammonium",
        name: "Ammonium ion",
        formula: "NH4+",
        shape: "Tetrahedral",
        electronGeometry: "Tetrahedral",
        bondAngles: ["H–N–H 109.5°"],
        polarity: "Charged ion (1+)",
        hybridization: "sp³",
        charge: "1+",
        notes: "A coordinate (dative) covalent bond from ammonia's lone pair to a proton gives a symmetrical tetrahedral ion with four equivalent N–H bonds (1.03 Å).",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    const c: V3 = [0, 0, 0];
    const atoms: StructureAtom[] = [atom("C1", "C", c)];
    const bonds: StructureBond[] = [];
    for (let i = 0; i < 3; i += 1) {
      const id = `O${i + 1}`;
      atoms.push(atom(id, "O", v.fromAngles(90, i * 120, 1.29)));
      bonds.push(bond("C1", id, 1.33));
    }
    return withMeta(
      {
        id: "carbonate",
        name: "Carbonate ion",
        formula: "CO3^2-",
        shape: "Trigonal planar",
        electronGeometry: "Trigonal planar",
        bondAngles: ["O–C–O 120°"],
        polarity: "Charged ion (2−)",
        hybridization: "sp²",
        charge: "2-",
        notes: "All three C–O bonds are equivalent (1.29 Å, bond order 1.33) because the π electrons are delocalised over the three oxygen atoms.",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    const n: V3 = [0, 0, 0];
    const atoms: StructureAtom[] = [atom("N1", "N", n)];
    const bonds: StructureBond[] = [];
    for (let i = 0; i < 3; i += 1) {
      const id = `O${i + 1}`;
      atoms.push(atom(id, "O", v.fromAngles(90, i * 120, 1.24)));
      bonds.push(bond("N1", id, 1.33));
    }
    return withMeta(
      {
        id: "nitrate",
        name: "Nitrate ion",
        formula: "NO3^-",
        shape: "Trigonal planar",
        electronGeometry: "Trigonal planar",
        bondAngles: ["O–N–O 120°"],
        polarity: "Charged ion (1−)",
        hybridization: "sp²",
        charge: "1-",
        notes: "Three equivalent N–O bonds of 1.24 Å (bond order 1.33) from resonance delocalisation.",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    const s: V3 = [0, 0, 0];
    const atoms: StructureAtom[] = [atom("S1", "S", s)];
    const bonds: StructureBond[] = [];
    TETRA_UNIT.forEach((dir, index) => {
      const id = `O${index + 1}`;
      atoms.push(atom(id, "O", v.scale(dir, 1.49)));
      bonds.push(bond("S1", id, 1.5));
    });
    return withMeta(
      {
        id: "sulfate",
        name: "Sulfate ion",
        formula: "SO4^2-",
        shape: "Tetrahedral",
        electronGeometry: "Tetrahedral",
        bondAngles: ["O–S–O 109.5°"],
        polarity: "Charged ion (2−)",
        hybridization: "sp³",
        charge: "2-",
        notes: "A tetrahedral ion with four equivalent S–O bonds of 1.49 Å (bond order 1.5 in the resonance description).",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    const p: V3 = [0, 0, 0];
    const atoms: StructureAtom[] = [atom("P1", "P", p)];
    const bonds: StructureBond[] = [];
    TETRA_UNIT.forEach((dir, index) => {
      const id = `O${index + 1}`;
      atoms.push(atom(id, "O", v.scale(dir, 1.54)));
      bonds.push(bond("P1", id, 1.25));
    });
    return withMeta(
      {
        id: "phosphate",
        name: "Phosphate ion",
        formula: "PO4^3-",
        shape: "Tetrahedral",
        electronGeometry: "Tetrahedral",
        bondAngles: ["O–P–O 109.5°"],
        polarity: "Charged ion (3−)",
        hybridization: "sp³",
        charge: "3-",
        notes: "A tetrahedral ion with four equivalent P–O bonds of about 1.54 Å (average bond order 1.25 in a simple resonance description); an important buffer and component of DNA and ATP.",
      },
      atoms,
      bonds
    );
  })(),
  (() => {
    const o: V3 = [0, 0, 0];
    const atoms: StructureAtom[] = [atom("O1", "O", o)];
    const bonds: StructureBond[] = [];
    const angle = 113;
    const cosAlpha = Math.sqrt((Math.cos(angle * DEG) + 0.5) / 1.5);
    const polar = Math.acos(cosAlpha) / DEG;
    for (let i = 0; i < 3; i += 1) {
      const pos = v.fromAngles(polar, i * 120, 0.98);
      const id = `H${i + 1}`;
      atoms.push(atom(id, "H", [pos[0], pos[1], -pos[2]]));
      bonds.push(bond("O1", id));
    }
    return withMeta(
      {
        id: "hydronium",
        name: "Hydronium ion",
        formula: "H3O+",
        shape: "Trigonal pyramidal",
        electronGeometry: "Tetrahedral (one lone pair on O)",
        bondAngles: ["H–O–H ≈ 113°"],
        polarity: "Charged ion (1+)",
        hybridization: "sp³",
        charge: "1+",
        notes: "The hydrated proton present in acidic aqueous solutions; O–H bonds are about 0.98 Å.",
      },
      atoms,
      bonds
    );
  })(),

  // Carbonic acid: planar molecular structure.
  (() => {
    const c: V3 = [0, 0, 0];
    const atoms: StructureAtom[] = [atom("C1", "C", c)];
    const bonds: StructureBond[] = [];
    const o1: V3 = [0, 1.23, 0];
    const o2: V3 = [1.135, -0.655, 0];
    const o3: V3 = [-1.135, -0.655, 0];

    atoms.push(atom("O1", "O", o1), atom("O2", "O", o2), atom("O3", "O", o3));
    bonds.push(bond("C1", "O1", 2), bond("C1", "O2"), bond("C1", "O3"));

    const h2 = v.add(o2, bentDirectionInPlane(v.norm(v.sub(c, o2)), 108, 0.97, [0, 0, 1]));
    const h3 = v.add(o3, bentDirectionInPlane(v.norm(v.sub(c, o3)), 108, 0.97, [0, 0, 1], true));
    atoms.push(atom("H1", "H", h2), atom("H2", "H", h3));
    bonds.push(bond("O2", "H1"), bond("O3", "H2"));

    return withMeta({
      id: "carbonic-acid",
      name: "Carbonic acid",
      formula: "H2CO3",
      shape: "Planar (trigonal at carbon)",
      electronGeometry: "Trigonal planar at carbon",
      bondAngles: ["O–C–O approximately 120°", "C–O–H approximately 108°"],
      polarity: "Polar",
      hybridization: "sp² at carbon",
      notes: "A simplified planar molecular representation with one C=O bond and two C–OH groups. In water, carbonic acid participates in acid-base equilibria.",
    }, atoms, bonds);
  })(),

  // Sulfurous acid: pyramidal molecular structure.
  (() => {
    const s: V3 = [0, 0, 0];
    const atoms: StructureAtom[] = [atom("S1", "S", s)];
    const bonds: StructureBond[] = [];
    const dirs = TETRA_UNIT.slice(0, 3);

    dirs.forEach((dir, index) => {
      const id = `O${index + 1}`;
      const length = index === 0 ? 1.43 : 1.57;
      const pos = v.scale(dir, length);
      atoms.push(atom(id, "O", pos));
      bonds.push(bond("S1", id, index === 0 ? 2 : 1));

      if (index > 0) {
        const hDir = bentDirection(v.norm(v.sub(s, pos)), 108, 0.97);
        atoms.push(atom(`H${index - 1}`, "H", v.add(pos, hDir)));
        bonds.push(bond(id, `H${index - 1}`));
      }
    });

    return withMeta({
      id: "sulfurous-acid",
      name: "Sulfurous acid",
      formula: "H2SO3",
      shape: "Trigonal pyramidal at sulfur",
      electronGeometry: "Approximately tetrahedral (one lone pair)",
      bondAngles: ["O–S–O approximately 106°"],
      polarity: "Polar",
      hybridization: "sp³ (school-level model)",
      notes: "Simplified molecular structure with one S=O bond and two S–OH groups. Aqueous sulfurous acid is associated with dissolved sulfur dioxide and its equilibria.",
    }, atoms, bonds);
  })(),

  // Nitrous acid: planar H–O–N=O representation.
  (() => {
    const n: V3 = [0, 0, 0];
    const o1: V3 = [1.20, 0, 0];
    const o2: V3 = [-1.20 * Math.cos(110 * DEG), 1.20 * Math.sin(110 * DEG), 0];
    const atoms: StructureAtom[] = [
      atom("N1", "N", n),
      atom("O1", "O", o1),
      atom("O2", "O", o2),
    ];
    const bonds: StructureBond[] = [
      bond("N1", "O1", 2),
      bond("N1", "O2"),
    ];

    const hDir = bentDirectionInPlane(v.norm(v.sub(n, o2)), 102, 0.97, [0, 0, 1]);
    atoms.push(atom("H1", "H", v.add(o2, hDir)));
    bonds.push(bond("O2", "H1"));

    return withMeta({
      id: "nitrous-acid",
      name: "Nitrous acid",
      formula: "HNO2",
      shape: "Planar (bent at nitrogen)",
      electronGeometry: "Approximately trigonal planar at nitrogen",
      bondAngles: ["O–N–O approximately 110°", "H–O–N approximately 102°"],
      polarity: "Polar",
      hybridization: "sp² (school-level model)",
      notes: "Simplified planar H–O–N=O structure. Nitrous acid is unstable and participates in aqueous chemical equilibria.",
    }, atoms, bonds);
  })(),

  // Citric acid: HOOC-CH2-C(OH)(COOH)-CH2-COOH.
  (() => {
    const atoms: StructureAtom[] = [
      atom("C1", "C", [0, 0, 0]),
      atom("C2", "C", [-0.77, 1.30, 0]),
      atom("C3", "C", [0.77, -1.30, 0]),
      atom("C4", "C", [-2.20, 1.30, 0]),
      atom("C5", "C", [2.20, -1.30, 0]),
      atom("C6", "C", [0, 0, -1.50]),

      atom("O1", "O", [-2.20, 2.53, 0]),
      atom("O2", "O", [-3.34, 0.64, 0]),
      atom("O3", "O", [2.20, -2.53, 0]),
      atom("O4", "O", [3.34, -0.64, 0]),
      atom("O5", "O", [0, 1.23, -1.50]),
      atom("O6", "O", [1.15, -0.66, -1.50]),
      atom("O7", "O", [0, 0, 1.43]),

      atom("H1", "H", [-0.77, 1.30, 1.09]),
      atom("H2", "H", [-0.77, 1.30, -1.09]),
      atom("H3", "H", [0.77, -1.30, 1.09]),
      atom("H4", "H", [0.77, -1.30, -1.09]),
      atom("H5", "H", [-2.20, 3.50, 0]),
      atom("H6", "H", [2.20, -3.50, 0]),
      atom("H7", "H", [0, 2.20, -1.50]),
      atom("H8", "H", [0, 0, 2.40]),
    ];

    const bonds: StructureBond[] = [
      bond("C1", "C2"), bond("C1", "C3"),
      bond("C1", "C6"), bond("C1", "O7"),
      bond("C2", "C4"), bond("C3", "C5"),

      bond("C4", "O1", 2), bond("C4", "O2"),
      bond("O2", "H5"),
      bond("C5", "O3", 2), bond("C5", "O4"),
      bond("O4", "H6"),
      bond("C6", "O5", 2), bond("C6", "O6"),
      bond("O6", "H7"),
      bond("O7", "H8"),

      bond("C2", "H1"), bond("C2", "H2"),
      bond("C3", "H3"), bond("C3", "H4"),
    ];

    return withMeta({
      id: "citric-acid",
      name: "Citric acid",
      formula: "C6H8O7",
      shape: "Flexible, branched molecular structure",
      electronGeometry: "Approximately tetrahedral at saturated carbon atoms",
      bondAngles: ["C–C–C approximately 109.5°", "Carboxyl groups approximately planar"],
      polarity: "Highly polar",
      hybridization: "sp³ at saturated carbon; sp² at carboxyl carbon",
      notes: "Educational 3D conformer showing the correct molecular formula and connectivity: three carboxyl groups and one hydroxyl group. Coordinates are schematic rather than an experimentally optimised conformation.",
    }, atoms, bonds);
  })(),

];

export const STRUCTURE_BY_ID: Record<string, MoleculeStructure> = Object.fromEntries(
  STRUCTURES.map((structure) => [structure.id, structure])
);

export const ATOM_COLORS: Record<string, string> = {
  H: "#f1f5f9",
  C: "#64748b",
  N: "#3b82f6",
  O: "#ef4444",
  F: "#22d3ee",
  Cl: "#4ade80",
  Br: "#b45309",
  I: "#a855f7",
  S: "#eab308",
  P: "#fb923c",
  B: "#fda4af",
  Si: "#94a3b8",
  Na: "#a78bfa",
  K: "#c084fc",
  Ca: "#34d399",
  Mg: "#4ade80",
  Fe: "#f97316",
  Cu: "#fb923c",
  Zn: "#94a3b8",
  Ag: "#cbd5e1",
  Al: "#bae6fd",
};

export function atomColor(element: string): string {
  return ATOM_COLORS[element] ?? "#93c5fd";
}

export function atomRadius(element: string): number {
  if (element === "H") return 0.23;
  if (element === "C") return 0.36;
  if (element === "N") return 0.35;
  if (element === "O") return 0.34;
  if (element === "F") return 0.32;
  if (element === "Cl") return 0.42;
  if (element === "S") return 0.44;
  if (element === "P") return 0.43;
  return 0.38;
}
