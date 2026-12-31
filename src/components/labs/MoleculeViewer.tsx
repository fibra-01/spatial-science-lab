"use client";

import * as THREE from "three";
import { useCallback, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

type AtomData = {
  id: string;
  element: "H" | "C" | "N" | "O";
  position: [number, number, number];
};

type Molecule = {
  id: string;
  name: string;
  formula: string;
  shape: string;
  polarity: string;
  atoms: AtomData[];
  bonds: { a: string; b: string; order: 1 | 2 | 3 }[];
};

const molecules: Molecule[] = [
  {
    id: "water",
    name: "Water",
    formula: "H₂O",
    shape: "Bent · 104.5°",
    polarity: "Polar",
    atoms: [
      { id: "O1", element: "O", position: [0, 0, 0] },
      { id: "H1", element: "H", position: [0.759, 0, 0.588] },
      { id: "H2", element: "H", position: [-0.759, 0, 0.588] },
    ],
    bonds: [{ a: "O1", b: "H1", order: 1 }, { a: "O1", b: "H2", order: 1 }],
  },
  {
    id: "carbon-dioxide",
    name: "Carbon dioxide",
    formula: "CO₂",
    shape: "Linear · 180°",
    polarity: "Non-polar overall",
    atoms: [
      { id: "O1", element: "O", position: [-1.16, 0, 0] },
      { id: "C1", element: "C", position: [0, 0, 0] },
      { id: "O2", element: "O", position: [1.16, 0, 0] },
    ],
    bonds: [{ a: "C1", b: "O1", order: 2 }, { a: "C1", b: "O2", order: 2 }],
  },
  {
    id: "ammonia",
    name: "Ammonia",
    formula: "NH₃",
    shape: "Trigonal pyramidal · 107.8°",
    polarity: "Polar",
    atoms: [
      { id: "N1", element: "N", position: [0, 0, 0] },
      { id: "H1", element: "H", position: [0.945, 0, 0.361] },
      { id: "H2", element: "H", position: [-0.4725, 0.8185, 0.361] },
      { id: "H3", element: "H", position: [-0.4725, -0.8185, 0.361] },
    ],
    bonds: [{ a: "N1", b: "H1", order: 1 }, { a: "N1", b: "H2", order: 1 }, { a: "N1", b: "H3", order: 1 }],
  },
  {
    id: "methane",
    name: "Methane",
    formula: "CH₄",
    shape: "Tetrahedral · 109.5°",
    polarity: "Non-polar overall",
    atoms: [
      { id: "C1", element: "C", position: [0, 0, 0] },
      { id: "H1", element: "H", position: [0.63, 0.63, 0.63] },
      { id: "H2", element: "H", position: [-0.63, -0.63, 0.63] },
      { id: "H3", element: "H", position: [-0.63, 0.63, -0.63] },
      { id: "H4", element: "H", position: [0.63, -0.63, -0.63] },
    ],
    bonds: [{ a: "C1", b: "H1", order: 1 }, { a: "C1", b: "H2", order: 1 }, { a: "C1", b: "H3", order: 1 }, { a: "C1", b: "H4", order: 1 }],
  },
];

const atomicMass: Record<AtomData["element"], number> = {
  H: 1.008,
  C: 12.011,
  N: 14.007,
  O: 15.999,
};

const atomColor: Record<AtomData["element"], string> = {
  H: "#e2e8f0",
  C: "#94a3b8",
  N: "#60a5fa",
  O: "#ef4444",
};

function distanceBetween(first: AtomData, second: AtomData) {
  return Math.hypot(
    first.position[0] - second.position[0],
    first.position[1] - second.position[1],
    first.position[2] - second.position[2],
  );
}

function angleAt(first: AtomData, center: AtomData, last: AtomData) {
  const firstVector = first.position.map((coordinate, index) => coordinate - center.position[index]);
  const lastVector = last.position.map((coordinate, index) => coordinate - center.position[index]);
  const dot = firstVector.reduce((sum, coordinate, index) => sum + coordinate * lastVector[index], 0);
  const lengths = Math.hypot(...firstVector) * Math.hypot(...lastVector);
  return (Math.acos(Math.max(-1, Math.min(1, dot / lengths))) * 180) / Math.PI;
}

const LABEL_DISTANCE_FACTOR = 8;
const LABEL_VERTICAL_OFFSET = 0.16;
const ATOM_LABEL_STYLE = {
  transformOrigin: "0 0",
  transition: "color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease",
};

function atomRadius(element: AtomData["element"]) {
  return element === "H" ? 0.22 : 0.36;
}

function Atom({ atom, selected }: { atom: AtomData; selected: boolean }) {
  const radius = atomRadius(atom.element);
  return (
    <group position={atom.position}>
      <mesh>
        <sphereGeometry args={[radius, 32, 32]} />
        <meshStandardMaterial
          color={atomColor[atom.element]}
          roughness={0.35}
          emissive={selected ? "#22d3ee" : "#000000"}
          emissiveIntensity={selected ? 0.5 : 0}
        />
      </mesh>
    </group>
  );
}

type LabelElements = { current: Map<string, HTMLButtonElement> };

function LabelProjector({ atoms, labels }: { atoms: AtomData[]; labels: LabelElements }) {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const anchor = useMemo(() => new THREE.Vector3(), []);
  const delta = useMemo(() => new THREE.Vector3(), []);
  const cameraDirection = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    if (!(camera instanceof THREE.PerspectiveCamera)) return;
    camera.updateMatrixWorld();
    camera.getWorldDirection(cameraDirection);
    const fovScale = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);

    for (const atom of atoms) {
      const label = labels.current.get(atom.id);
      if (!label) continue;
      const radius = atomRadius(atom.element);
      anchor.set(
        atom.position[0],
        atom.position[1] + radius + LABEL_VERTICAL_OFFSET,
        atom.position[2],
      );
      delta.copy(anchor).sub(camera.position);
      const distance = delta.length();
      const inFront = delta.dot(cameraDirection) > 0;
      anchor.project(camera);

      if (!inFront || distance === 0) {
        label.style.visibility = "hidden";
        continue;
      }

      const screenX = (anchor.x * 0.5 + 0.5) * size.width;
      const screenY = (-anchor.y * 0.5 + 0.5) * size.height;
      const scale = LABEL_DISTANCE_FACTOR / (fovScale * distance);
      label.style.visibility = "visible";
      label.style.transform = `translate3d(${screenX}px, ${screenY}px, 0) scale(${scale})`;
    }
  });

  return null;
}

function AtomLabel({
  atom,
  selected,
  onSelect,
  register,
}: {
  atom: AtomData;
  selected: boolean;
  onSelect: () => void;
  register: (id: string, node: HTMLButtonElement | null) => void;
}) {
  const setRef = useCallback(
    (node: HTMLButtonElement | null) => {
      register(atom.id, node);
    },
    [register, atom.id],
  );

  return (
    <button
      ref={setRef}
      type="button"
      aria-label={`Select atom ${atom.id}, ${atom.element}`}
      aria-pressed={selected}
      onClick={onSelect}
      style={ATOM_LABEL_STYLE}
      className={`invisible pointer-events-auto absolute left-0 top-0 rounded border px-2 py-1 text-xs font-semibold shadow-lg ${
        selected
          ? "border-cyan-200 bg-cyan-200 text-slate-950"
          : "border-white/10 bg-slate-900 text-white"
      }`}
    >
      {atom.id}
    </button>
  );
}

function Bond({ start, end, order }: {
  start: AtomData;
  end: AtomData;
  order: 1 | 2 | 3;
}) {
  const from = new THREE.Vector3(...start.position);
  const to = new THREE.Vector3(...end.position);
  const direction = to.clone().sub(from);
  const midpoint = from.clone().add(to).multiplyScalar(0.5);
  const unit = direction.clone().normalize();
  const reference = Math.abs(unit.y) < 0.9
    ? new THREE.Vector3(0, 1, 0)
    : new THREE.Vector3(1, 0, 0);
  const side = new THREE.Vector3().crossVectors(unit, reference).normalize();
  const offsets = order === 1 ? [0] : order === 2 ? [-0.075, 0.075] : [-0.11, 0, 0.11];

  return (
    <group>
      {offsets.map((offset) => (
        <mesh
          key={offset}
          position={midpoint.clone().addScaledVector(side, offset)}
          quaternion={new THREE.Quaternion().setFromUnitVectors(
            new THREE.Vector3(0, 1, 0),
            unit,
          )}
        >
          <cylinderGeometry args={[0.045, 0.045, direction.length(), 16]} />
          <meshStandardMaterial color="#cbd5e1" />
        </mesh>
      ))}
    </group>
  );
}

export default function MoleculeViewer() {
  const [moleculeId, setMoleculeId] = useState(molecules[0].id);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const labelRefs = useRef(new Map<string, HTMLButtonElement>());
  const registerLabel = useCallback((id: string, node: HTMLButtonElement | null) => {
    if (node) {
      labelRefs.current.set(id, node);
    } else {
      labelRefs.current.delete(id);
    }
  }, []);
  const molecule = molecules.find((item) => item.id === moleculeId) ?? molecules[0];
  const selectedAtoms = selectedIds
    .map((id) => molecule.atoms.find((atom) => atom.id === id))
    .filter((atom): atom is AtomData => atom !== undefined);
  const molarMass = molecule.atoms.reduce((total, atom) => total + atomicMass[atom.element], 0);
  const atomById = new Map(molecule.atoms.map((atom) => [atom.id, atom]));
  const dataUrl = `data:application/json;charset=utf-8,${encodeURIComponent(
    JSON.stringify({
      name: molecule.name,
      formula: molecule.formula,
      shape: molecule.shape,
      polarity: molecule.polarity,
      molarMass: Number(molarMass.toFixed(3)),
      atoms: molecule.atoms,
      bonds: molecule.bonds,
    }, null, 2),
  )}`;

  function chooseMolecule(id: string) {
    setMoleculeId(id);
    setSelectedIds([]);
  }

  function toggleAtom(id: string) {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((selectedId) => selectedId !== id)
        : current.length < 3
          ? [...current, id]
          : [current[1], current[2], id],
    );
  }

  const distance =
    selectedAtoms.length === 2 ? distanceBetween(selectedAtoms[0], selectedAtoms[1]) : null;
  const angle =
    selectedAtoms.length === 3
      ? angleAt(selectedAtoms[0], selectedAtoms[1], selectedAtoms[2])
      : null;

  return (
    <div className="warm-theme grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-4">
          <label className="field-label mb-0" htmlFor="molecule-choice">
            Explore a molecule
          </label>
          <select
            id="molecule-choice"
            className="field-control max-w-56"
            value={molecule.id}
            onChange={(event) => chooseMolecule(event.target.value)}
          >
            {molecules.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
        <div className="relative h-[380px] w-full">
          <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
            <ambientLight intensity={1.2} />
            <directionalLight position={[3, 4, 5]} intensity={2} />
            {molecule.bonds.map(({ a, b, order }) => {
              const start = atomById.get(a);
              const end = atomById.get(b);
              return start && end ? (
                <Bond key={`${a}-${b}`} start={start} end={end} order={order} />
              ) : null;
            })}
            {molecule.atoms.map((atom) => (
              <Atom
                key={atom.id}
                atom={atom}
                selected={selectedIds.includes(atom.id)}
              />
            ))}
            <LabelProjector atoms={molecule.atoms} labels={labelRefs} />
            <OrbitControls enableZoom enablePan />
          </Canvas>
          <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
            {molecule.atoms.map((atom) => (
              <AtomLabel
                key={atom.id}
                atom={atom}
                selected={selectedIds.includes(atom.id)}
                onSelect={() => toggleAtom(atom.id)}
                register={registerLabel}
              />
            ))}
          </div>
        </div>
        <p className="border-t border-white/10 px-4 py-3 text-xs leading-5 text-slate-400">
          Select up to three atom labels to measure. Drag to rotate; scroll to zoom.
          Distances use idealized coordinates and are shown in Å.
        </p>
      </div>

      <aside className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200/75">
              Molecular profile
            </p>
            <h3 className="mt-2 text-2xl font-bold text-white">{molecule.formula}</h3>
            <p className="mt-1 text-sm text-slate-400">{molecule.name}</p>
          </div>
          <a
            href={dataUrl}
            download={`${molecule.id}.json`}
            className="rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-cyan-100 transition hover:border-cyan-200/40 hover:bg-cyan-200/5"
          >
            Export JSON
          </a>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-3">
          <div className="metric-tile">
            <dt className="metric-label">Molar mass</dt>
            <dd className="metric-value">{molarMass.toFixed(3)} g/mol</dd>
          </div>
          <div className="metric-tile">
            <dt className="metric-label">Shape</dt>
            <dd className="metric-value">{molecule.shape}</dd>
          </div>
          <div className="metric-tile col-span-2">
            <dt className="metric-label">Molecular polarity</dt>
            <dd className="metric-value">{molecule.polarity}</dd>
          </div>
        </dl>

        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
            Measure atoms in order
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {molecule.atoms.map((atom) => (
              <button
                key={atom.id}
                type="button"
                aria-pressed={selectedIds.includes(atom.id)}
                onClick={() => toggleAtom(atom.id)}
                className={`rounded-full border px-3 py-1.5 text-sm transition ${
                  selectedIds.includes(atom.id)
                    ? "border-cyan-200 bg-cyan-200 text-slate-950"
                    : "border-white/10 bg-white/[0.035] text-slate-300 hover:border-cyan-200/40"
                }`}
              >
                <span className="mr-1.5" style={{ color: selectedIds.includes(atom.id) ? undefined : atomColor[atom.element] }}>
                  {atom.element}
                </span>
                {atom.id}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 min-h-20 rounded-xl border border-cyan-200/10 bg-cyan-200/[0.04] p-4" aria-live="polite">
          {distance !== null ? (
            <>
              <p className="text-xs uppercase tracking-wider text-slate-400">
                Distance · {selectedAtoms[0].id} to {selectedAtoms[1].id}
              </p>
              <p className="mt-2 text-2xl font-semibold text-cyan-100">{distance.toFixed(3)} Å</p>
            </>
          ) : angle !== null ? (
            <>
              <p className="text-xs uppercase tracking-wider text-slate-400">
                Angle · {selectedAtoms[0].id}–{selectedAtoms[1].id}–{selectedAtoms[2].id}
              </p>
              <p className="mt-2 text-2xl font-semibold text-cyan-100">{angle.toFixed(1)}°</p>
            </>
          ) : (
            <p className="text-sm leading-6 text-slate-400">
              {selectedAtoms.length === 1
                ? "Select one more atom for a distance, or one more after that for an angle."
                : "Select two atoms for a distance or three atoms for an angle."}
            </p>
          )}
        </div>
        <p className="mt-4 text-xs leading-5 text-slate-500">
          Geometry is an educational model, not an experimental measurement. Polarity reflects
          the molecule’s overall symmetry and bond arrangement.
        </p>
      </aside>
    </div>
  );
}
