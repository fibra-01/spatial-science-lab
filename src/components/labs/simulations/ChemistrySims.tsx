"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import {
  Atom as AtomIcon,
  FlaskConical,
  Scale,
  Droplets,
  Gauge,
  Leaf,
  Box,
  type LucideIcon,
} from "lucide-react";
import { calculateBufferPH, calculateSaltHydrolysisPH, calculateTitrationPH, type SaltHydrolysisType } from "@/lib/chemistry/ph";
import { SIMULATION_CATALOG } from "@/data/labs/simulationCatalog";
import { SUBSTANCES, SUBSTANCE_CATEGORY_META } from "@/data/chemistry/substances";
import { ELEMENTS as PERIODIC_ELEMENTS, ELEMENT_CATEGORY_META } from "@/data/chemistry/elements";
import { STRUCTURE_BY_ID, STRUCTURES, atomColor, atomRadius } from "@/data/chemistry/structures";
import { REACTION_PRESETS } from "@/data/chemistry/reactions";
import SimulationWorkbench, {
  type SimulationItem,
  type SimulationSelectionProps,
} from "../SimulationWorkbench";
import ElementAndSubstanceExplorer from "../ElementAndSubstanceExplorer";
import { Control, FormulaBox, MeterBar, Note, SelectControl, SimCard, Stat } from "./SimUI";
import {
  EquationBalancerLab,
  FormulaLab,
  ReactionEnergyLab,
} from "./ChemistryToolLabs";

const accent = "#9b8050";

const ELEMENTS = [
  { z: 1, symbol: "H", name: "Hydrogen" },
  { z: 2, symbol: "He", name: "Helium" },
  { z: 3, symbol: "Li", name: "Lithium" },
  { z: 4, symbol: "Be", name: "Beryllium" },
  { z: 5, symbol: "B", name: "Boron" },
  { z: 6, symbol: "C", name: "Carbon" },
  { z: 7, symbol: "N", name: "Nitrogen" },
  { z: 8, symbol: "O", name: "Oxygen" },
  { z: 9, symbol: "F", name: "Fluorine" },
  { z: 10, symbol: "Ne", name: "Neon" },
  { z: 11, symbol: "Na", name: "Sodium" },
  { z: 12, symbol: "Mg", name: "Magnesium" },
  { z: 13, symbol: "Al", name: "Aluminium" },
  { z: 14, symbol: "Si", name: "Silicon" },
  { z: 15, symbol: "P", name: "Phosphorus" },
  { z: 16, symbol: "S", name: "Sulfur" },
  { z: 17, symbol: "Cl", name: "Chlorine" },
  { z: 18, symbol: "Ar", name: "Argon" },
  { z: 19, symbol: "K", name: "Potassium" },
  { z: 20, symbol: "Ca", name: "Calcium" },
];

function electronShells(electrons: number) {
  const remaining = Math.max(0, Math.min(20, electrons));
  if (remaining <= 2) return [remaining];
  if (remaining <= 10) return [2, remaining - 2];
  if (remaining <= 18) return [2, 8, remaining - 10];
  return [2, 8, 8, remaining - 18];
}

function AtomBuilder() {
  const [protons, setProtons] = useState(11);
  const [neutrons, setNeutrons] = useState(12);
  const [electrons, setElectrons] = useState(11);

  const element = ELEMENTS.find((item) => item.z === protons) ?? ELEMENTS[0];
  const massNumber = protons + neutrons;
  const charge = protons - electrons;
  const shells = electronShells(electrons);
  const shellRadii = [46, 72, 98, 122];

  const nucleons = useMemo(() => {
    const particles: { type: "p" | "n"; x: number; y: number }[] = [];
    const total = protons + neutrons;
    for (let i = 0; i < total; i += 1) {
      const angle = i * 2.39996;
      const radius = 4 + Math.sqrt(i) * 4.2;
      const x = 150 + Math.cos(angle) * radius;
      const y = 122 + Math.sin(angle) * radius;
      particles.push({ type: i < protons ? "p" : "n", x, y });
    }
    return particles;
  }, [protons, neutrons]);

  return (
    <SimCard
      title="Build an atom"
      subtitle="Adjust protons, neutrons and electrons to see how atomic number, mass number, charge and electron shells change. Ions form when electrons are lost or gained."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <Control label="Protons (atomic number Z)" value={protons} display={`${protons}`} min={1} max={20} onChange={setProtons} accent={accent} />
          <Control label="Neutrons" value={neutrons} display={`${neutrons}`} min={0} max={25} onChange={setNeutrons} accent={accent} />
          <Control label="Electrons" value={electrons} display={`${electrons}`} min={0} max={20} onChange={setElectrons} accent={accent} />
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setElectrons(protons)}
              className="rounded-xl border border-[#e3ded3] bg-white px-3 py-2.5 text-xs font-semibold text-[#55564f] hover:border-[#cbbd9f]"
            >
              Make neutral atom
            </button>
            <button
              type="button"
              onClick={() => setElectrons(Math.max(0, protons - (protons <= 2 ? 0 : 1)))}
              className="rounded-xl border border-[#e3ded3] bg-white px-3 py-2.5 text-xs font-semibold text-[#55564f] hover:border-[#cbbd9f]"
            >
              Lose 1 electron
            </button>
          </div>
          <FormulaBox>
            A = Z + N = {protons} + {neutrons} = {massNumber}
          </FormulaBox>
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          <svg viewBox="0 0 300 244" className="h-auto w-full" role="img" aria-label="Atom model with electron shells">
            <rect x="4" y="4" width="292" height="236" rx="18" fill="#ffffff" stroke="#ebe5da" />
            {shellRadii.slice(0, Math.max(1, shells.length)).map((radius, index) => (
              <circle
                key={radius}
                cx="150"
                cy="122"
                r={radius}
                fill="none"
                stroke={index === shells.length - 1 ? "#c7ab77" : "#ded8cb"}
                strokeWidth={index === shells.length - 1 ? 1.6 : 1}
                strokeDasharray={index === shells.length - 1 ? "4 4" : undefined}
              />
            ))}

            {nucleons.map((particle, index) => (
              <circle
                key={index}
                cx={particle.x}
                cy={particle.y}
                r="6.5"
                fill={particle.type === "p" ? "#c47c6c" : "#90a0ac"}
                stroke="#ffffff"
                strokeWidth="1"
              />
            ))}
            <text x="150" y="126" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff">
              {element.symbol}
            </text>

            {shells.map((count, shellIndex) => {
              const radius = shellRadii[shellIndex];
              return Array.from({ length: count }).map((_, electronIndex) => {
                const angle = (electronIndex / Math.max(1, count)) * Math.PI * 2 - Math.PI / 2;
                const x = 150 + Math.cos(angle) * radius;
                const y = 122 + Math.sin(angle) * radius;
                return <circle key={`${shellIndex}-${electronIndex}`} cx={x} cy={y} r="3.6" fill={accent} />;
              });
            })}

            <text x="150" y="232" textAnchor="middle" fontSize="10" fill="#7d7465">
              Electron shells: {shells.join(", ") || "none"}
            </text>
          </svg>

          <div className="mt-4 grid gap-3 sm:grid-cols-4">
            <Stat label="Element" value={`${element.symbol} · ${element.name}`} accent={accent} />
            <Stat label="Mass number" value={`${massNumber}`} accent={accent} />
            <Stat
              label="Charge"
              value={charge === 0 ? "0 (neutral)" : `${charge > 0 ? "+" : ""}${charge}`}
              accent={accent}
            />
            <Stat label="Valence e⁻" value={`${shells[shells.length - 1] ?? 0}`} accent={accent} />
          </div>
          <div className="mt-3">
            <Note tone="gold">
              {charge === 0
                ? `${element.name} is neutral because electrons (${electrons}) equal protons (${protons}).`
                : charge > 0
                  ? `This is a cation with ${charge} more proton(s) than electrons. Metals often lose electrons to form positive ions.`
                  : `This is an anion with ${Math.abs(charge)} more electron(s) than protons. Non-metals often gain electrons to form negative ions.`}
            </Note>
          </div>
        </div>
      </div>
    </SimCard>
  );
}

type AtomData = {
  element: string;
  color: string;
  radius: number;
  position: [number, number, number];
};

type MoleculeSpec = {
  id: string;
  name: string;
  formula: string;
  shape: string;
  angle: string;
  polarity: string;
  note: string;
  atoms: AtomData[];
  bonds: [number, number][];
};


function BondMesh({
  start,
  end,
}: {
  start: [number, number, number];
  end: [number, number, number];
}) {
  const { midpoint, quaternion, length } = useMemo(() => {
    const a = new THREE.Vector3(...start);
    const b = new THREE.Vector3(...end);
    const mid = a.clone().add(b).multiplyScalar(0.5);
    const dir = b.clone().sub(a);
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.clone().normalize()
    );
    return { midpoint: mid, quaternion: quat, length: dir.length() };
  }, [start, end]);

  return (
    <mesh position={midpoint} quaternion={quaternion}>
      <cylinderGeometry args={[0.055, 0.055, length, 16]} />
      <meshStandardMaterial color="#cbd5e1" roughness={0.4} />
    </mesh>
  );
}

function MoleculeModel({ molecule }: { molecule: MoleculeSpec }) {
  return (
    <group>
      {molecule.bonds.map(([a, b], index) => (
        <BondMesh
          key={index}
          start={molecule.atoms[a].position}
          end={molecule.atoms[b].position}
        />
      ))}
      {molecule.atoms.map((atom, index) => (
        <mesh key={index} position={atom.position}>
          <sphereGeometry args={[atom.radius, 32, 32]} />
          <meshStandardMaterial color={atom.color} roughness={0.35} metalness={0.05} />
        </mesh>
      ))}
    </group>
  );
}

function MoleculeGallery() {
  const [view, setView] = useState<"substances" | "elements">("substances");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [selectedId, setSelectedId] = useState("water");
  const [selectedElementId, setSelectedElementId] = useState("H");

  const filteredSubstances = useMemo(() => {
    const query = search.trim().toLowerCase();
    return SUBSTANCES.filter((item) => {
      const matchesCategory = category === "all" || item.category === category;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.formula.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  const filteredElements = useMemo(() => {
    const query = search.trim().toLowerCase();
    return PERIODIC_ELEMENTS.filter((item) =>
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.symbol.toLowerCase().includes(query) ||
      String(item.z).includes(query)
    );
  }, [search]);

  const selectedSubstance =
    SUBSTANCES.find((item) => item.id === selectedId) ?? SUBSTANCES[0];

  const selectedElement =
    PERIODIC_ELEMENTS.find((item) => item.symbol === selectedElementId) ??
    PERIODIC_ELEMENTS[0];

  const molecule = useMemo<MoleculeSpec | null>(() => {
    if (!selectedSubstance?.structureId) return null;

    const structure = STRUCTURE_BY_ID[selectedSubstance.structureId];
    if (!structure) return null;

    const atomIndices = new Map<string, number>();
    structure.atoms.forEach((atom, index) => atomIndices.set(atom.id, index));

    const bonds = structure.bonds.flatMap((bond) => {
      const a = atomIndices.get(bond.a);
      const b = atomIndices.get(bond.b);
      return a === undefined || b === undefined
        ? []
        : [[a, b] as [number, number]];
    });

    return {
      id: structure.id,
      name: structure.name,
      formula: structure.formula,
      shape: structure.shape,
      angle: structure.bondAngles.join(", ") || "Not listed",
      polarity: structure.polarity,
      note: structure.notes,
      atoms: structure.atoms.map((atom) => ({
        element: atom.element,
        color: atomColor(atom.element),
        radius: atomRadius(atom.element),
        position: atom.position,
      })),
      bonds,
    };
  }, [selectedSubstance]);

  return (
    <SimCard
      title="Chemical substance and element explorer"
      subtitle="Explore the complete substance collection and all 118 elements. Search, filter, inspect properties and rotate available 3D molecular structures."
      accent={accent}
    >
      <div className="space-y-5">
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-xl border border-[#e8e2d7] bg-[#fbfaf7] p-3">
            <p className="text-xl font-bold text-[#34372f]">{SUBSTANCES.length}</p>
            <p className="text-xs text-[#77766f]">Substances</p>
          </div>
          <div className="rounded-xl border border-[#e8e2d7] bg-[#fbfaf7] p-3">
            <p className="text-xl font-bold text-[#34372f]">{PERIODIC_ELEMENTS.length}</p>
            <p className="text-xs text-[#77766f]">Elements</p>
          </div>
          <div className="rounded-xl border border-[#e8e2d7] bg-[#fbfaf7] p-3">
            <p className="text-xl font-bold text-[#34372f]">{STRUCTURES.length}</p>
            <p className="text-xs text-[#77766f]">3D structures</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => { setView("substances"); setSearch(""); }}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${
              view === "substances"
                ? "bg-[#242722] text-white"
                : "border border-[#e5dfd3] bg-white text-[#5f6058]"
            }`}
          >
            All substances
          </button>
          <button
            type="button"
            onClick={() => { setView("elements"); setSearch(""); }}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${
              view === "elements"
                ? "bg-[#242722] text-white"
                : "border border-[#e5dfd3] bg-white text-[#5f6058]"
            }`}
          >
            Periodic table · 118 elements
          </button>
        </div>

        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={view === "substances" ? "Search name, formula or description..." : "Search element name, symbol or atomic number..."}
          className="w-full rounded-xl border border-[#e5dfd3] bg-white px-4 py-3 text-sm outline-none focus:border-[#9b8050]"
        />

        {view === "substances" ? (
          <>
            <div className="flex flex-wrap items-center gap-3">
              <label className="text-xs font-semibold text-[#65665e]">Category</label>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="min-w-0 flex-1 rounded-xl border border-[#e5dfd3] bg-white px-3 py-2.5 text-sm"
              >
                <option value="all">All categories</option>
                {Object.entries(SUBSTANCE_CATEGORY_META).map(([key, meta]) => (
                  <option key={key} value={key}>{meta.label}</option>
                ))}
              </select>
              <span className="text-xs text-[#77766f]">
                {filteredSubstances.length} found
              </span>
            </div>

            <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
              <div className="max-h-[390px] space-y-2 overflow-y-auto pr-1">
                {filteredSubstances.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full rounded-xl border p-3 text-left transition ${
                      selectedId === item.id
                        ? "border-[#9b8050] bg-[#f5f0e6]"
                        : "border-[#e8e2d7] bg-white hover:border-[#cbbd9f]"
                    }`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#34372f]">{item.name}</span>
                      <span className="text-xs text-[#77766f]">{item.formula}</span>
                    </span>
                    <span className="mt-1 block text-xs text-[#85847b]">
                      {SUBSTANCE_CATEGORY_META[item.category].label} · {item.state}
                    </span>
                    {item.structureId && STRUCTURE_BY_ID[item.structureId] && (
                      <span className="mt-1 inline-block text-[10px] font-semibold text-[#8b754d]">
                        3D MODEL AVAILABLE
                      </span>
                    )}
                  </button>
                ))}
                {filteredSubstances.length === 0 && (
                  <p className="rounded-xl bg-[#fbfaf7] p-4 text-sm text-[#77766f]">
                    No substances match your search.
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <div className="rounded-2xl border border-[#ece7dc] bg-[#fbfaf7] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#8b754d]">
                    {SUBSTANCE_CATEGORY_META[selectedSubstance.category].label}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-[#34372f]">
                    {selectedSubstance.name}
                  </h3>
                  <p className="mt-1 text-2xl font-semibold text-[#8b754d]">
                    {selectedSubstance.formula}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-[#5f6058]">
                    {selectedSubstance.description}
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <Stat label="Physical state" value={selectedSubstance.state} accent={accent} />
                    <Stat label="Category" value={SUBSTANCE_CATEGORY_META[selectedSubstance.category].label} accent={accent} />
                  </div>
                  <p className="mt-3 text-sm text-[#5f6058]">
                    <strong>Uses:</strong> {selectedSubstance.uses}
                  </p>
                  {selectedSubstance.safety && (
                    <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
                      <strong>Safety information:</strong> {selectedSubstance.safety}
                    </div>
                  )}
                </div>

                {molecule ? (
                  <>
                    <div className="h-[320px] overflow-hidden rounded-2xl border border-[#29364a] bg-[#111d30]">
                      <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }}>
                        <ambientLight intensity={1.1} />
                        <directionalLight position={[3, 4, 5]} intensity={2.1} />
                        <pointLight position={[-3, -2, -3]} intensity={0.8} color="#c7b48d" />
                        <MoleculeModel molecule={molecule} />
                        <OrbitControls enableZoom enablePan autoRotate autoRotateSpeed={0.8} />
                      </Canvas>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <Stat label="Molecular shape" value={molecule.shape} accent={accent} />
                      <Stat label="Bond angles" value={molecule.angle} accent={accent} />
                    </div>
                    <Note tone="gold">
                      Polarity: {molecule.polarity}. {molecule.note}
                      {" "}Drag to rotate and scroll to zoom.
                    </Note>
                  </>
                ) : (
                  <div className="rounded-xl border border-dashed border-[#d8cfbd] bg-[#fbfaf7] p-5 text-sm text-[#68685f]">
                    A 3D structure is not currently available for this substance in the structure database. Its chemical information is still available above.
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="mb-3 text-xs text-[#77766f]">
                Select an element to explore its properties. {filteredElements.length} results.
              </p>
              <div className="grid max-h-[390px] grid-cols-4 gap-2 overflow-y-auto pr-1 sm:grid-cols-6">
                {filteredElements.map((element) => (
                  <button
                    key={element.symbol}
                    type="button"
                    onClick={() => setSelectedElementId(element.symbol)}
                    className={`rounded-xl border p-2 text-center transition ${
                      selectedElementId === element.symbol
                        ? "border-[#9b8050] bg-[#f5f0e6]"
                        : "border-[#e8e2d7] bg-white hover:border-[#cbbd9f]"
                    }`}
                  >
                    <span className="block text-lg font-bold text-[#34372f]">{element.symbol}</span>
                    <span className="block text-[10px] text-[#77766f]">{element.z}</span>
                    <span className="block truncate text-[10px] text-[#77766f]">{element.name}</span>
                  </button>
                ))}
                {filteredElements.length === 0 && (
                  <p className="col-span-4 text-sm text-[#77766f]">No elements found.</p>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-[#ece7dc] bg-[#fbfaf7] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#8b754d]">
                Atomic number {selectedElement.z}
              </p>
              <h3 className="mt-2 text-2xl font-bold text-[#34372f]">
                {selectedElement.name}
              </h3>
              <p className="mt-1 text-4xl font-bold text-[#8b754d]">
                {selectedElement.symbol}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Stat label="Atomic mass (u)" value={String(selectedElement.mass)} accent={accent} />
                <Stat label="Category" value={ELEMENT_CATEGORY_META[selectedElement.category].label} accent={accent} />
                <Stat label="Group" value={String(selectedElement.group)} accent={accent} />
                <Stat label="Period" value={String(selectedElement.period)} accent={accent} />
                <Stat label="Block" value={selectedElement.block} accent={accent} />
                <Stat label="State" value={selectedElement.phase} accent={accent} />
              </div>
              <p className="mt-4 text-sm leading-6 text-[#5f6058]">
                {selectedElement.summary}
              </p>
              <div className="mt-3 rounded-xl border border-[#e7e0d2] bg-white p-3 text-sm text-[#5f6058]">
                <strong>Electron configuration:</strong> {selectedElement.config}
                <br />
                <strong>Electron shells:</strong> {selectedElement.shells.join(", ")}
                <br />
                <strong>Electronegativity:</strong> {selectedElement.electronegativity ?? "Unknown"}
              </div>
            </div>
          </div>
        )}
      </div>
    </SimCard>
  );
}

type ReactionPreset = {
  id: string;
  equation: string;
  reactantA: { name: string; formula: string; molarMass: number; coefficient: number };
  reactantB: { name: string; formula: string; molarMass: number; coefficient: number };
  product: { name: string; formula: string; molarMass: number; coefficient: number };
  maxA: number;
  maxB: number;
};

const REACTIONS: ReactionPreset[] = [
  {
    id: "water",
    equation: "2H₂ + O₂ → 2H₂O",
    reactantA: { name: "Hydrogen", formula: "H₂", molarMass: 2, coefficient: 2 },
    reactantB: { name: "Oxygen", formula: "O₂", molarMass: 32, coefficient: 1 },
    product: { name: "Water", formula: "H₂O", molarMass: 18, coefficient: 2 },
    maxA: 20,
    maxB: 100,
  },
  {
    id: "methane",
    equation: "CH₄ + 2O₂ → CO₂ + 2H₂O (tracking CO₂)",
    reactantA: { name: "Methane", formula: "CH₄", molarMass: 16, coefficient: 1 },
    reactantB: { name: "Oxygen", formula: "O₂", molarMass: 32, coefficient: 2 },
    product: { name: "Carbon dioxide", formula: "CO₂", molarMass: 44, coefficient: 1 },
    maxA: 40,
    maxB: 160,
  },
  {
    id: "ammonia",
    equation: "N₂ + 3H₂ ⇌ 2NH₃",
    reactantA: { name: "Nitrogen", formula: "N₂", molarMass: 28, coefficient: 1 },
    reactantB: { name: "Hydrogen", formula: "H₂", molarMass: 2, coefficient: 3 },
    product: { name: "Ammonia", formula: "NH₃", molarMass: 17, coefficient: 2 },
    maxA: 70,
    maxB: 30,
  },
];

function MoleBench() {
  const [reactionId, setReactionId] = useState("water");
  const [massA, setMassA] = useState(8);
  const [massB, setMassB] = useState(32);
  const [yieldPercent, setYieldPercent] = useState(85);

  const reaction = REACTIONS.find((item) => item.id === reactionId) ?? REACTIONS[0];
  const molesA = massA / reaction.reactantA.molarMass;
  const molesB = massB / reaction.reactantB.molarMass;
  const ratioA = molesA / reaction.reactantA.coefficient;
  const ratioB = molesB / reaction.reactantB.coefficient;
  const limitingIsA = ratioA <= ratioB;
  const limiting = limitingIsA ? reaction.reactantA : reaction.reactantB;
  const excess = limitingIsA ? reaction.reactantB : reaction.reactantA;
  const limitingRatio = Math.min(ratioA, ratioB);
  const productMoles = limitingRatio * reaction.product.coefficient;
  const theoreticalMass = productMoles * reaction.product.molarMass;
  const actualMass = theoreticalMass * (yieldPercent / 100);
  const limitingMoles = limitingIsA ? molesA : molesB;
  const excessMoles = limitingIsA ? molesB : molesA;
  const excessUsed = limitingRatio * excess.coefficient;
  const excessRemaining = Math.max(0, excessMoles - excessUsed);

  function changeReaction(id: string) {
    const next = REACTIONS.find((item) => item.id === id) ?? REACTIONS[0];
    setReactionId(id);
    setMassA(Math.round(next.maxA * 0.3));
    setMassB(Math.round(next.maxB * 0.3));
  }

  return (
    <SimCard
      title="Stoichiometry bench"
      subtitle="Choose a reaction, adjust reactant masses and percentage yield, then identify the limiting reagent and calculate the product mass."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-3">
          <SelectControl
            label="Reaction"
            value={reactionId}
            onChange={changeReaction}
            options={REACTIONS.map((item) => ({ value: item.id, label: item.equation }))}
          />
          <Control
            label={`${reaction.reactantA.name} (${reaction.reactantA.formula}) mass`}
            value={massA}
            display={`${massA} g`}
            min={1}
            max={reaction.maxA}
            onChange={setMassA}
            accent={accent}
            hint={`M = ${reaction.reactantA.molarMass} g/mol`}
          />
          <Control
            label={`${reaction.reactantB.name} (${reaction.reactantB.formula}) mass`}
            value={massB}
            display={`${massB} g`}
            min={1}
            max={reaction.maxB}
            onChange={setMassB}
            accent={accent}
            hint={`M = ${reaction.reactantB.molarMass} g/mol`}
          />
          <Control
            label="Percentage yield"
            value={yieldPercent}
            display={`${yieldPercent}%`}
            min={40}
            max={100}
            onChange={setYieldPercent}
            accent={accent}
            hint="Actual yield is usually lower than theoretical yield due to losses and side reactions."
          />
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          <FormulaBox>{reaction.equation}</FormulaBox>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Stat
              label={`Moles ${reaction.reactantA.formula}`}
              value={`${molesA.toFixed(2)} mol`}
              sub={`${massA} g ÷ ${reaction.reactantA.molarMass} g/mol`}
              accent={accent}
            />
            <Stat
              label={`Moles ${reaction.reactantB.formula}`}
              value={`${molesB.toFixed(2)} mol`}
              sub={`${massB} g ÷ ${reaction.reactantB.molarMass} g/mol`}
              accent={accent}
            />
          </div>

          <div className="mt-4 overflow-hidden rounded-2xl border border-[#e8e2d7] bg-white">
            <div className="flex items-center justify-between border-b border-[#eee9df] px-4 py-3 text-sm">
              <span className="text-[#77766f]">Limiting reagent</span>
              <strong className="text-[#7d6138]">
                {limiting.name} ({limiting.formula})
              </strong>
            </div>
            <div className="flex items-center justify-between border-b border-[#eee9df] px-4 py-3 text-sm">
              <span className="text-[#77766f]">Excess remaining</span>
              <strong className="text-[#4f6050]">
                {excessRemaining.toFixed(2)} mol {excess.formula}
              </strong>
            </div>
            <div className="flex items-center justify-between border-b border-[#eee9df] px-4 py-3 text-sm">
              <span className="text-[#77766f]">Theoretical {reaction.product.name} mass</span>
              <strong className="text-[#363831]">
                {theoreticalMass.toFixed(2)} g
              </strong>
            </div>
            <div className="flex items-center justify-between px-4 py-3 text-sm">
              <span className="text-[#77766f]">Actual {reaction.product.name} mass</span>
              <strong style={{ color: accent }}>
                {actualMass.toFixed(2)} g
              </strong>
            </div>
          </div>

          <div className="mt-4">
            <div className="mb-2 flex items-center justify-between text-xs text-[#77766f]">
              <span>Actual yield vs theoretical maximum</span>
              <span>{yieldPercent}%</span>
            </div>
            <MeterBar value={achievedPercent(actualMass, theoreticalMass)} color={accent} />
          </div>

          <p className="mt-4 text-xs leading-6 text-[#6d6d65]">
            Compare moles ÷ coefficient for each reactant: {reaction.reactantA.formula} gives{" "}
            {ratioA.toFixed(3)} and {reaction.reactantB.formula} gives {ratioB.toFixed(3)}. The
            smaller value identifies the limiting reagent, which controls how much product can
            form. {limitingMoles.toFixed(2)} mol of {limiting.formula} is available; the
            theoretical product amount is {productMoles.toFixed(2)} mol.
          </p>
        </div>
      </div>
    </SimCard>
  );
}

function achievedPercent(actual: number, theoretical: number) {
  if (theoretical <= 0) return 0;
  return Math.max(0, Math.min(100, (actual / theoretical) * 100));
}

function indicatorColor(ph: number) {
  if (ph < 4) return "#c65445";
  if (ph < 6) return "#d9954c";
  if (ph < 7.5) return "#7d9a6f";
  if (ph < 10) return "#4d7f9a";
  return "#6b5f9c";
}

function PhLab() {
  const [acidVolume, setAcidVolume] = useState(25);
  const [baseVolume, setBaseVolume] = useState(20);
  const [baseConcentration, setBaseConcentration] = useState(0.1);
  const [bufferPKa, setBufferPKa] = useState(4.76);
  const [bufferAcidMoles, setBufferAcidMoles] = useState(0.5);
  const [bufferBaseMoles, setBufferBaseMoles] = useState(0.5);
  const [bufferAddedAcidMoles, setBufferAddedAcidMoles] = useState(0.1);
  const [saltType, setSaltType] = useState<SaltHydrolysisType>("weak-acid-strong-base");
  const [saltConcentration, setSaltConcentration] = useState(0.1);
  const [saltPKaPKb, setSaltPKaPKb] = useState(4.76);
  const saltResult = calculateSaltHydrolysisPH(saltType, saltConcentration, saltPKaPKb);
  const bufferResult = calculateBufferPH(bufferPKa, bufferAcidMoles, bufferBaseMoles, bufferAddedAcidMoles);

  const acidConcentration = 0.1;
  const molesAcid = (acidVolume / 1000) * acidConcentration;
  const molesBase = (baseVolume / 1000) * baseConcentration;
  const totalVolume = Math.max(0.001, (acidVolume + baseVolume) / 1000);

  const ph = Math.max(
    0,
    Math.min(14, calculateTitrationPH(molesAcid, molesBase, totalVolume))
  );

  const color = indicatorColor(ph);
  const nature = ph < 6.5 ? "Acidic" : ph > 7.5 ? "Alkaline" : "Neutral";
  const equivalenceVolume = (molesAcid / baseConcentration) * 1000;
  const hConcentration = Math.pow(10, -ph);

  const titrationCurve = Array.from({ length: 51 }, (_, i) => {
    const volume = i;
    const acid = (acidVolume / 1000) * acidConcentration;
    const base = (volume / 1000) * baseConcentration;
    const total = Math.max(0.001, (acidVolume + volume) / 1000);
    const value = calculateTitrationPH(acid, base, total);
    return {
      x: 40 + (volume / 50) * 300,
      y: 180 - (value / 14) * 150,
    };
  });

  const titrationPath = titrationCurve
    .map((point, i) => `${i === 0 ? "M" : "L"}${point.x},${point.y}`)
    .join(" ");

  const currentX = 40 + (baseVolume / 50) * 300;
  const currentY = 180 - (ph / 14) * 150;


  const liquidHeight = 104 + Math.min(34, (acidVolume + baseVolume) * 0.45);
  const liquidColor = color;

  return (
    <SimCard
      title="Acid–base titration and pH"
      subtitle="Mix hydrochloric acid with sodium hydroxide in a virtual titration. Adjust volumes and base concentration to observe the pH curve, neutralisation point and indicator colour."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-3">
          <Control label="Hydrochloric acid volume (0.10 M)" value={acidVolume} display={`${acidVolume} mL`} min={0} max={50} onChange={setAcidVolume} accent={accent} />
          <Control label="Sodium hydroxide volume" value={baseVolume} display={`${baseVolume} mL`} min={0} max={50} onChange={setBaseVolume} accent={accent} />
          <Control label="Sodium hydroxide concentration" value={baseConcentration} display={`${baseConcentration.toFixed(2)} M`} min={0.05} max={0.2} step={0.01} onChange={setBaseConcentration} accent={accent} />
          <FormulaBox>
            Equivalence volume of NaOH = {equivalenceVolume.toFixed(1)} mL → pH jumps sharply near this point.
          </FormulaBox>
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          <svg viewBox="0 0 360 260" className="h-auto w-full" role="img" aria-label="Virtual titration apparatus">
            <rect x="10" y="10" width="340" height="240" rx="18" fill="#ffffff" stroke="#ebe5da" />
            {/* Burette */}
            <rect x="70" y="26" width="18" height="104" rx="6" fill="#eef3f4" stroke="#b9c9cc" />
            <rect x="70" y={130 - Math.min(96, baseVolume * 1.8)} width="18" height={Math.min(96, baseVolume * 1.8)} rx="5" fill="#bfd6db" />
            <path d="M79 130 V144" stroke="#9cb2b6" strokeWidth="4" />
            <text x="79" y="22" textAnchor="middle" fontSize="9" fill="#7d8a8b" fontWeight="600">
              NaOH
            </text>

            {/* Flask */}
            <path d="M210 92 H270 V132 L292 220 Q296 238 278 238 H202 Q184 238 188 220 L210 132 Z" fill="#fbfdfd" stroke="#9db9bf" strokeWidth="2.5" />
            <path
              d={`M200 ${238 - (liquidHeight - 80)} Q239 ${228 - (liquidHeight - 80)} 280 ${238 - (liquidHeight - 80)} L292 220 Q296 238 278 238 H202 Q184 238 188 220 Z`}
              fill={liquidColor}
              opacity="0.72"
            />
            <circle cx="233" cy="206" r="4" fill="#ffffff" opacity="0.35" />
            <circle cx="252" cy="184" r="3" fill="#ffffff" opacity="0.3" />
            <line x1="210" y1="110" x2="270" y2="110" stroke="#c7d6d9" strokeWidth="1.5" />
            <text x="240" y="88" textAnchor="middle" fontSize="9" fill="#77888b" fontWeight="600">
              HCl + NaOH
            </text>

            {/* pH scale */}
            <g transform="translate(42 168)">
              <text x="0" y="-6" fontSize="9" fill="#7d7a70" fontWeight="700">
                pH scale
              </text>
              {Array.from({ length: 15 }).map((_, index) => {
                const hueColor = indicatorColor(index);
                return (
                  <rect
                    key={index}
                    x={index * 17}
                    y={0}
                    width="16"
                    height="12"
                    fill={hueColor}
                    opacity={Math.abs(index - ph) < 0.6 ? 1 : 0.45}
                  />
                );
              })}
              <polygon
                points={`${Math.max(0, Math.min(14, ph)) * 17 + 8},20 ${Math.max(0, Math.min(14, ph)) * 17 + 3},29 ${Math.max(0, Math.min(14, ph)) * 17 + 13},29`}
                fill="#242722"
              />
              <text x="0" y="44" fontSize="8" fill="#8a887f">0</text>
              <text x="115" y="44" fontSize="8" fill="#8a887f">7</text>
              <text x="236" y="44" fontSize="8" fill="#8a887f">14</text>
            </g>
          </svg>

          <div className="mt-5 rounded-2xl border border-[#e8e2d7] bg-white p-4">
            <h3 className="text-sm font-semibold text-[#41443e]">
              Live titration curve
            </h3>
            <p className="mt-1 text-xs text-[#83817a]">
              pH changes as sodium hydroxide is added.
            </p>
            <svg viewBox="0 0 360 215" className="mt-3 w-full" role="img" aria-label="Graph of pH against sodium hydroxide volume">
              {[0, 2, 4, 6, 8, 10, 12, 14].map((v) => {
                const y = 180 - (v / 14) * 150;
                return (
                  <g key={v}>
                    <line x1="40" y1={y} x2="340" y2={y} stroke="#e8e2d7" strokeDasharray="3 4" />
                    <text x="30" y={y + 3} textAnchor="end" fontSize="9" fill="#83817a">{v}</text>
                  </g>
                );
              })}
              <line x1="40" y1="30" x2="40" y2="180" stroke="#8b887f" />
              <line x1="40" y1="180" x2="340" y2="180" stroke="#8b887f" />
              <path d={titrationPath} fill="none" stroke="#9b8050" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx={currentX} cy={currentY} r="5" fill="#2563eb" stroke="white" strokeWidth="2" />
              <text x="190" y="207" textAnchor="middle" fontSize="10" fill="#666">NaOH added (mL)</text>
              <text x="42" y="20" fontSize="10" fill="#666">pH</text>
            </svg>
            <p className="text-xs text-[#83817a]">
              Blue dot = current experiment setting.
            </p>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-4">
            <Stat label="pH" value={ph.toFixed(2)} accent={accent} />
            <Stat label="Nature" value={nature} accent={accent} />
            <Stat label="[H⁺]" value={`${hConcentration.toExponential(1)} M`} accent={accent} />
            <Stat label="Indicator" value={ph < 6.5 ? "Acid colour" : ph > 8.2 ? "Base colour" : "Near neutral"} accent={accent} />
          </div>
          <div className="mt-3">
            <Note tone="gold">
              {Math.abs(molesAcid - molesBase) < 0.00015
                ? "You are at the neutralisation point: moles of H⁺ equal moles of OH⁻, forming water and a neutral salt solution."
                : molesAcid > molesBase
                  ? "Acid is in excess, so the solution is acidic. Adding more base will move the pH towards 7."
                  : "Base is in excess, so the solution is alkaline. Reduce the base volume to approach the neutralisation point."}
            </Note>
          </div>
        </div>
      </div>

      <div className="mt-6 border-t border-[#eee9df] pt-5">
        <h3 className="text-sm font-semibold text-[#41443e]">Buffer capacity explorer</h3>
        <p className="mt-1 text-xs leading-5 text-[#77776f]">Model an acidic buffer using the Henderson–Hasselbalch equation. A positive addition is strong acid; a negative addition represents strong base. This is a simplified mole-ratio model.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <Control label="pKa of weak acid" value={bufferPKa} display={bufferPKa.toFixed(2)} min={3} max={6} step={0.05} onChange={setBufferPKa} accent={accent} />
            <Control label="Weak acid amount" value={bufferAcidMoles} display={bufferAcidMoles.toFixed(2) + " mol"} min={0.5} max={1.5} step={0.05} onChange={setBufferAcidMoles} accent={accent} />
          </div>
          <div className="space-y-3">
            <Control label="Conjugate base amount" value={bufferBaseMoles} display={bufferBaseMoles.toFixed(2) + " mol"} min={0.5} max={1.5} step={0.05} onChange={setBufferBaseMoles} accent={accent} />
            <Control label="Added strong acid / base" value={bufferAddedAcidMoles} display={(bufferAddedAcidMoles > 0 ? "+" : "") + bufferAddedAcidMoles.toFixed(2) + " mol"} min={-0.4} max={0.4} step={0.05} onChange={setBufferAddedAcidMoles} accent={accent} />
          </div>
        </div>
        {bufferResult ? (
          <>
            <div className="mt-4">
              <FormulaBox>
                pH = pKa + log₁₀([A⁻]/[HA])
                <br />
                Initial pH = {bufferResult.initialPH.toFixed(2)}
                <br />
                After addition = {bufferResult.finalPH.toFixed(2)}
              </FormulaBox>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <Stat label="Initial pH" value={bufferResult.initialPH.toFixed(2)} accent={accent} />
              <Stat label="Final pH" value={bufferResult.finalPH.toFixed(2)} accent={accent} />
              <Stat label="pH change" value={(bufferResult.changePH > 0 ? "+" : "") + bufferResult.changePH.toFixed(2)} accent={accent} />
            </div>
            <Note tone="sage">
              {Math.abs(bufferResult.changePH) < 0.3
                ? "The buffer limits the pH change in this model. Its capacity is finite and depends on the amounts of both buffer components."
                : "The pH changes noticeably. Increasing the amounts of both buffer components can increase buffer capacity while preserving their ratio."}
            </Note>
          </>
        ) : (
          <div className="mt-4">
            <Note tone="gold">The added acid or base has exhausted one buffer component. The Henderson–Hasselbalch buffer model is no longer valid for this setting.</Note>
          </div>
        )}
      </div>

      <div className="mt-6 border-t border-[#eee9df] pt-5">
        <h3 className="text-sm font-semibold text-[#41443e]">Salt hydrolysis explorer</h3>
        <p className="mt-1 text-xs leading-5 text-[#77776f]">Compare how ions from different acid/base combinations can change solution pH. This is a simplified equilibrium model at 25 °C.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <SelectControl
              label="Salt type"
              value={saltType}
              onChange={(value) => setSaltType(value as SaltHydrolysisType)}
              options={[
                { value: "strong-acid-strong-base", label: "Strong acid + strong base" },
                { value: "weak-acid-strong-base", label: "Weak acid + strong base" },
                { value: "strong-acid-weak-base", label: "Strong acid + weak base" },
              ]}
            />
            <Control label="Salt concentration" value={saltConcentration} display={saltConcentration.toFixed(2) + " mol/L"} min={0.01} max={1} step={0.01} onChange={setSaltConcentration} accent={accent} />
          </div>
          {saltType !== "strong-acid-strong-base" ? (
            <Control
              label={saltType === "weak-acid-strong-base" ? "pKa of parent weak acid" : "pKb of parent weak base"}
              value={saltPKaPKb}
              display={saltPKaPKb.toFixed(2)}
              min={3}
              max={8}
              step={0.05}
              onChange={setSaltPKaPKb}
              accent={accent}
            />
          ) : (
            <div className="rounded-2xl border border-[#eee9df] bg-[#fbfaf7] p-4 text-sm text-[#77776f]">
              A salt from a strong acid and strong base is approximately neutral at 25 °C in this idealised model.
            </div>
          )}
        </div>
        {saltResult ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Stat label="Estimated pH" value={saltResult.pH.toFixed(2)} accent={accent} />
            <Stat label="Solution character" value={saltResult.classification} accent={accent} />
          </div>
        ) : (
          <div className="mt-4"><Note tone="gold">The selected values are outside the model&apos;s valid range.</Note></div>
        )}
        <div className="mt-3">
          <Note tone="sage">The weak-ion calculation uses a simple equilibrium approximation and neglects activity effects and water autoionisation. It is for learning acid/base reasoning, not for predicting every real salt solution.</Note>
        </div>
      </div>
    </SimCard>
  );
}

function EquilibriumLab() {
  const [temperature, setTemperature] = useState(450);
  const [pressure, setPressure] = useState(200);
  const [catalyst, setCatalyst] = useState(true);

  // Haber reaction: N2(g) + 3H2(g) ⇌ 2NH3(g)
  // Standard reaction data at 298.15 K; ΔH and ΔS are treated as constant
  // over this teaching model's temperature range.
  const R = 8.314462618;
  const deltaH = -92_220; // J per reaction as written
  const deltaS = -198.1; // J K−1 per reaction as written
  const standardPressureBar = 1;
  // Ideal-gas equilibrium for a stoichiometric 1:3 N2:H2 feed.
  // Extent ξ ranges from 0 to 1 mol N2 reacted. Pressure is converted
  // from atm to bar so activities are dimensionless relative to 1 bar.
  function equilibriumConversion(tempC: number, pressureAtm: number) {
    const tempK = tempC + 273.15;
    const standardDeltaG = deltaH - tempK * deltaS;
    const equilibriumK = Math.exp(-standardDeltaG / (R * tempK));
    const totalPressureRatio = (pressureAtm * 1.01325) / standardPressureBar;

    function logReactionQuotient(extent: number) {
      const totalMoles = 4 - 2 * extent;
      const aN2 = ((1 - extent) / totalMoles) * totalPressureRatio;
      const aH2 = ((3 - 3 * extent) / totalMoles) * totalPressureRatio;
      const aNH3 = ((2 * extent) / totalMoles) * totalPressureRatio;
      return 2 * Math.log(aNH3) - Math.log(aN2) - 3 * Math.log(aH2);
    }

    const logK = Math.log(equilibriumK);
    let low = 1e-9;
    let high = 1 - 1e-9;
    for (let i = 0; i < 90; i += 1) {
      const mid = (low + high) / 2;
      if (logReactionQuotient(mid) < logK) low = mid;
      else high = mid;
    }
    return { conversion: ((low + high) / 2) * 100, equilibriumK };
  }

  const equilibrium = equilibriumConversion(temperature, pressure);
  const yieldPercent = equilibrium.conversion;
  const curve = Array.from({ length: 41 }, (_, index) => {
    const t = 200 + index * 10;
    return { t, y: equilibriumConversion(t, pressure).conversion };
  });
  const curvePath = curve
    .map((point, index) => {
      const x = 36 + ((point.t - 200) / 400) * 290;
      const y = 170 - (point.y / 100) * 140;
      return `${index === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  const pointX = 36 + ((temperature - 200) / 400) * 290;
  const pointY = 170 - (yieldPercent / 100) * 140;

  return (
    <SimCard
      title="Reaction rate and equilibrium (Haber process)"
      subtitle="Explore the equilibrium of N₂ + 3H₂ ⇌ 2NH₃. The model estimates ammonia formation as temperature and pressure change; the catalyst affects rate, not equilibrium."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-3">
          <Control label="Temperature" value={temperature} display={`${temperature}°C`} min={200} max={600} step={10} onChange={setTemperature} accent={accent} />
          <Control label="Pressure" value={pressure} display={`${pressure} atm`} min={50} max={300} step={10} onChange={setPressure} accent={accent} />
          <button
            type="button"
            onClick={() => setCatalyst((value) => !value)}
            className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${
              catalyst ? "border-[#cddcc9] bg-[#eef4ec]" : "border-[#eee9df] bg-[#fbfaf7]"
            }`}
          >
            <span>
              <span className="block text-sm font-medium text-[#41443e]">Iron catalyst</span>
              <span className="mt-1 block text-xs text-[#83817a]">
                Speeds up forward and reverse reactions; it does not change Kp or equilibrium composition.
              </span>
            </span>
            <span className={`ml-4 flex h-6 w-11 shrink-0 items-center rounded-full p-1 transition ${catalyst ? "bg-[#5f7c5d]" : "bg-[#d7d2c7]"}`}>
              <span className={`h-4 w-4 rounded-full bg-white transition ${catalyst ? "translate-x-5" : ""}`} />
            </span>
          </button>
          <FormulaBox>
            N₂ + 3H₂ ⇌ 2NH₃ · ΔH° = −92.2 kJ mol⁻¹
            <br />
            Higher pressure favours the side with fewer gas molecules.
          </FormulaBox>
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          <svg viewBox="0 0 360 200" className="h-auto w-full" role="img" aria-label="Calculated equilibrium ammonia conversion against temperature">
            <rect x="8" y="8" width="344" height="184" rx="16" fill="#ffffff" stroke="#ebe5da" />
            {[0, 25, 50, 75, 100].map((tick) => {
              const y = 170 - (tick / 100) * 140;
              return (
                <g key={tick}>
                  <line x1="36" x2="326" y1={y} y2={y} stroke="#eee9df" strokeDasharray="3 4" />
                  <text x="8" y={y + 3} fontSize="8" fill="#9a978e">{tick}%</text>
                </g>
              );
            })}
            <line x1="36" y1="30" x2="36" y2="170" stroke="#c9c3b7" />
            <line x1="36" y1="170" x2="326" y2="170" stroke="#c9c3b7" />
            <path d={curvePath} fill="none" stroke={accent} strokeWidth="2.5" />
            <circle cx={pointX} cy={pointY} r="5" fill="#242722" stroke="#ffffff" strokeWidth="2" />
            <text x="180" y="187" textAnchor="middle" fontSize="8" fill="#8a887f">Temperature (°C) · 200 to 600</text>
            <text x="48" y="24" fontSize="8" fill="#8b754d" fontWeight="700">Equilibrium conversion at {pressure} atm</text>
          </svg>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Stat label="NH₃ yield" value={`${yieldPercent.toFixed(1)}%`} accent={accent} />
            <Stat label="Equilibrium Kp" value={equilibrium.equilibriumK.toExponential(2)} accent={accent} />
            <Stat label="Catalyst" value={catalyst ? "Present" : "None"} accent={accent} />
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-xs text-[#77766f]">
              <span>Calculated equilibrium conversion</span>
              <span>{yieldPercent.toFixed(1)}%</span>
            </div>
            <MeterBar value={yieldPercent} color={accent} />
          </div>
          <div className="mt-4">
            <Note tone="gold">
              {temperature < 450
                ? "Lower temperature favours ammonia at equilibrium for this exothermic reaction, but the reaction proceeds more slowly. An iron catalyst improves the rate without changing the equilibrium position."
                : temperature > 450
                  ? "Higher temperature makes the reaction faster but reduces the equilibrium amount of ammonia for this exothermic reaction. Higher pressure favours ammonia because the product side has fewer gas molecules."
                  : "This illustrates the industrial compromise: moderate temperature, elevated pressure and an iron catalyst balance equilibrium yield with a practical reaction rate."}
            </Note>
          </div>
          <p className="mt-3 text-xs leading-5 text-[#8d8a81]">
            Model assumptions: ideal gases, an initial 1:3 N₂:H₂ feed, and standard reaction enthalpy and entropy treated as constant with temperature. This is an educational approximation, not an industrial process simulator. The catalyst does not change the calculated equilibrium yield.
          </p>
        </div>
      </div>
    </SimCard>
  );
}

function CarbonCalculator() {
  const [transportKm, setTransportKm] = useState(80);
  const [electricityKwh, setElectricityKwh] = useState(30);
  const [wasteKg, setWasteKg] = useState(4);

  const transport = transportKm * 4.33 * 0.17;
  const electricity = electricityKwh * 4.33 * 0.25;
  const waste = wasteKg * 4.33 * 0.45;
  const total = transport + electricity + waste;
  const trees = total / 1.75;
  const maxPart = Math.max(1, transport, electricity, waste);
  const biggest =
    transport >= electricity && transport >= waste
      ? "transport"
      : electricity >= waste
        ? "electricity"
        : "waste";

  return (
    <SimCard
      title="Everyday carbon footprint explorer"
      subtitle="Estimate monthly greenhouse gas emissions from travel, electricity and waste. Adjust the sliders to see which activity contributes most and how reductions add up."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-3">
          <Control label="Travel by car or motorbike" value={transportKm} display={`${transportKm} km/week`} min={0} max={500} step={10} onChange={setTransportKm} accent={accent} />
          <Control label="Grid electricity use" value={electricityKwh} display={`${electricityKwh} kWh/week`} min={0} max={200} step={5} onChange={setElectricityKwh} accent={accent} />
          <Control label="Household waste" value={wasteKg} display={`${wasteKg} kg/week`} min={0} max={30} step={1} onChange={setWasteKg} accent={accent} />
          <FormulaBox>Illustrative factors: travel 0.17, electricity 0.25, waste 0.45 kg CO₂e per unit</FormulaBox>
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat label="Estimated footprint" value={`${total.toFixed(0)} kg`} sub="CO₂e per month" accent={accent} />
            <Stat label="Largest source" value={biggest.charAt(0).toUpperCase() + biggest.slice(1)} accent={accent} />
            <Stat label="Trees to offset" value={`${trees.toFixed(1)}`} sub="tree-months (approx.)" accent={accent} />
          </div>

          <div className="mt-5 space-y-4">
            {[
              { label: "Travel", value: transport, color: "#b9755f" },
              { label: "Electricity", value: electricity, color: "#9b8050" },
              { label: "Waste", value: waste, color: "#5f7c5d" },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-1.5 flex items-center justify-between text-xs text-[#6d6d65]">
                  <span>{item.label}</span>
                  <span className="font-semibold tabular-nums">{item.value.toFixed(1)} kg CO₂e</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-[#eeeae2]">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${Math.min(100, (item.value / maxPart) * 100)}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <Note tone="gold">
              {biggest === "transport"
                ? "Travel is your largest modelled source. Sharing trips, walking or cycling short distances, or using public transport can reduce emissions."
                : biggest === "electricity"
                  ? "Electricity is your largest modelled source. Efficient lighting and appliances, switching things off, and using renewable sources reduce demand."
                  : "Waste is your largest modelled source. Reducing, reusing, composting organic waste and recycling can cut emissions."}
            </Note>
          </div>
          <p className="mt-3 text-xs leading-5 text-[#8d8a81]">
            This is a simplified educational estimate. Real footprints depend on fuel type, local electricity generation (much of Rwanda&apos;s grid is hydro-powered), transport load and waste handling.
          </p>
        </div>
      </div>
    </SimCard>
  );
}


function ReactionLibrary() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(REACTION_PRESETS[0]?.id ?? "");

  const filteredReactions = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return REACTION_PRESETS;
    return REACTION_PRESETS.filter((reaction) =>
      [reaction.name, reaction.equation, reaction.type, reaction.context]
        .some((value) => value.toLowerCase().includes(term)),
    );
  }, [query]);

  const selectedReaction =
    filteredReactions.find((reaction) => reaction.id === selectedId) ??
    filteredReactions[0];

  return (
    <SimCard
      title="Reaction library"
      subtitle={`${REACTION_PRESETS.length} balanced reaction models. Search by name, equation, type or context.`}
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-3">
          <label htmlFor="reaction-library-search" className="block text-sm font-medium text-[#55564f]">
            Search reactions
          </label>
          <input
            id="reaction-library-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="e.g. combustion, acid, photosynthesis..."
            className="w-full rounded-xl border border-[#e8e2d7] bg-white px-4 py-3 text-sm text-[#363831] outline-none focus:border-[#9b8050]"
          />
          <p className="text-xs text-[#77766f]" aria-live="polite">
            Showing {filteredReactions.length} of {REACTION_PRESETS.length} reactions
          </p>

          <div className="max-h-[28rem] space-y-2 overflow-y-auto pr-1">
            {filteredReactions.map((reaction) => (
              <button
                key={reaction.id}
                type="button"
                onClick={() => setSelectedId(reaction.id)}
                aria-pressed={selectedReaction?.id === reaction.id}
                className={`w-full rounded-xl border p-3 text-left transition ${
                  selectedReaction?.id === reaction.id
                    ? "border-[#9b8050] bg-[#9b8050]/10"
                    : "border-[#e8e2d7] bg-white hover:border-[#c8b99e]"
                }`}
              >
                <span className="block text-sm font-semibold text-[#363831]">{reaction.name}</span>
                <span className="mt-1 block text-xs text-[#77766f]">{reaction.type}</span>
                <span className="mt-2 block break-words font-mono text-xs text-[#7d6138]">
                  {reaction.equation.replaceAll("<=>", "⇌").replaceAll("->", "→")}
                </span>
              </button>
            ))}
            {filteredReactions.length === 0 && (
              <p className="rounded-xl border border-dashed border-[#d8d0c2] p-5 text-sm text-[#77766f]">
                No matching reactions. Try another search.
              </p>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-5 sm:p-6">
          {selectedReaction ? (
            <>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9b8050]">
                Reaction details
              </p>
              <h3 className="mt-2 text-xl font-semibold text-[#363831]">{selectedReaction.name}</h3>
              <p className="mt-2 text-sm text-[#77766f]">{selectedReaction.type}</p>

              <div className="my-5 rounded-xl border border-[#e8e2d7] bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#77766f]">
                  Balanced equation
                </p>
                <p className="mt-2 break-words font-mono text-base font-semibold text-[#7d6138]">
                  {selectedReaction.equation.replaceAll("<=>", "⇌").replaceAll("->", "→")}
                </p>
              </div>

              <div className="space-y-4 text-sm leading-6 text-[#55564f]">
                <section>
                  <h4 className="font-semibold text-[#363831]">Observations</h4>
                  <p className="mt-1">{selectedReaction.observations}</p>
                </section>
                <section>
                  <h4 className="font-semibold text-[#363831]">Chemical explanation</h4>
                  <p className="mt-1">{selectedReaction.explanation}</p>
                </section>
                <section>
                  <h4 className="font-semibold text-[#363831]">Real-world context</h4>
                  <p className="mt-1">{selectedReaction.context}</p>
                </section>
              </div>

              <p className="mt-5 rounded-xl border border-[#d9d2c5] bg-white px-4 py-3 text-xs leading-5 text-[#77766f]">
                Learning reference only. Observations are descriptions, not instructions for carrying out experiments.
              </p>
            </>
          ) : (
            <p className="text-sm text-[#77766f]">Select a reaction to explore it.</p>
          )}
        </div>
      </div>
    </SimCard>
  );
}

type ChemistrySimulationId = (typeof SIMULATION_CATALOG)["chemistry"][number]["id"];

const SIMULATION_CONTENT: Record<
  ChemistrySimulationId,
  { icon: LucideIcon; element: ReactNode }
> = {
  "atom-builder": { icon: AtomIcon, element: <AtomBuilder /> },
  "periodic-table": { icon: AtomIcon, element: <ElementAndSubstanceExplorer /> },
  "molecule-gallery": { icon: Box, element: <MoleculeGallery /> },
  "reaction-library": { icon: FlaskConical, element: <ReactionLibrary /> },
  "formula-lab": { icon: Scale, element: <FormulaLab /> },
  "equation-balancer": { icon: FlaskConical, element: <EquationBalancerLab /> },
  "mole-bench": { icon: Scale, element: <MoleBench /> },
  "ph-lab": { icon: Droplets, element: <PhLab /> },
  "reaction-energy": { icon: Gauge, element: <ReactionEnergyLab /> },
  equilibrium: { icon: Gauge, element: <EquilibriumLab /> },
  carbon: { icon: Leaf, element: <CarbonCalculator /> },
};

export default function ChemistrySimulations({
  selectedSimulationId,
  onSimulationSelect,
}: SimulationSelectionProps) {
  const items: SimulationItem[] = SIMULATION_CATALOG.chemistry.map((simulation) => ({
    ...simulation,
    ...SIMULATION_CONTENT[simulation.id],
  }));

  return (
    <SimulationWorkbench
      items={items}
      accent={accent}
      activeId={selectedSimulationId}
      onActiveChange={onSimulationSelect}
    />
  );
}
