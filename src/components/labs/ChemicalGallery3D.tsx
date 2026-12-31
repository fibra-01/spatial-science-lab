"use client";

import { useMemo, useState } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import {
  STRUCTURES,
  atomColor,
  atomRadius,
} from "@/data/chemistry/structures";
import { SUBSTANCES } from "@/data/chemistry/substances";

function Atom({ element, position }: {
  element: string;
  position: [number, number, number];
}) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[Math.max(0.10, atomRadius(element) * 0.55), 16, 16]} />
      <meshStandardMaterial color={atomColor(element)} roughness={0.32} />
    </mesh>
  );
}

function Bond({ start, end, order }: {
  start: [number, number, number];
  end: [number, number, number];
  order: 1 | 1.5 | 2 | 2.5 | 3;
}) {
  const from = new THREE.Vector3(...start);
  const to = new THREE.Vector3(...end);
  const direction = to.clone().sub(from);
  const unit = direction.clone().normalize();
  const reference = Math.abs(unit.y) < 0.9
    ? new THREE.Vector3(0, 1, 0)
    : new THREE.Vector3(1, 0, 0);
  const side = new THREE.Vector3().crossVectors(unit, reference).normalize();

  // Fractional bond orders are resonance-hybrid averages. A shortened
  // parallel line indicates the fractional component without implying a
  // single fixed Lewis contributor.
  const full = (key: string, offset: number) => ({
    key,
    offset,
    startFraction: 0,
    endFraction: 1,
  });
  const partial = (key: string, offset: number) => ({
    key,
    offset,
    startFraction: 0.2,
    endFraction: 0.8,
  });
  const lines = order === 1
    ? [full("single", 0)]
    : order === 1.5
      ? [full("single", 0), partial("fractional", 0.075)]
      : order === 2
        ? [full("double-a", -0.075), full("double-b", 0.075)]
        : order === 2.5
          ? [full("double-a", -0.075), full("double-b", 0.075), partial("fractional", 0)]
          : [full("triple-a", -0.11), full("triple-b", 0), full("triple-c", 0.11)];

  return (
    <group>
      {lines.map((line) => {
        const lineStart = from.clone().addScaledVector(direction, line.startFraction);
        const lineEnd = from.clone().addScaledVector(direction, line.endFraction);
        const lineDirection = lineEnd.clone().sub(lineStart);
        const position = lineStart.clone().add(lineEnd).multiplyScalar(0.5)
          .addScaledVector(side, line.offset);
        const quaternion = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          lineDirection.clone().normalize(),
        );
        return (
          <mesh key={line.key} position={position} quaternion={quaternion}>
            <cylinderGeometry args={[0.025, 0.025, lineDirection.length(), 8]} />
            <meshStandardMaterial color="#cbd5e1" />
          </mesh>
        );
      })}
    </group>
  );
}

function StructureModel({ structure, index }: {
  structure: (typeof STRUCTURES)[number];
  index: number;
}) {
  const model = useMemo(() => {
    const atoms = structure.atoms;
    const center: [number, number, number] = [0, 0, 0];

    for (const atom of atoms) {
      center[0] += atom.position[0] / atoms.length;
      center[1] += atom.position[1] / atoms.length;
      center[2] += atom.position[2] / atoms.length;
    }

    const extent = Math.max(
      1,
      ...atoms.map((atom) =>
        Math.hypot(
          atom.position[0] - center[0],
          atom.position[1] - center[1],
          atom.position[2] - center[2]
        )
      )
    );
    const scale = 1.15 / extent;

    const positions = atoms.map((atom) => ({
      id: atom.id,
      element: atom.element,
      position: [
        (atom.position[0] - center[0]) * scale,
        (atom.position[1] - center[1]) * scale,
        (atom.position[2] - center[2]) * scale,
      ] as [number, number, number],
    }));

    const byId = new Map(positions.map((atom) => [atom.id, atom]));

    return {
      atoms: positions,
      bonds: structure.bonds.flatMap((bond) => {
        const start = byId.get(bond.a);
        const end = byId.get(bond.b);
        return start && end
          ? [{ start: start.position, end: end.position, order: bond.order }]
          : [];
      }),
    };
  }, [structure]);

  const column = index % 8;
  const row = Math.floor(index / 8);
  const x = (column - 3.5) * 4.2;
  const z = (row - 3) * 4.2;

  return (
    <group position={[x, 0, z]}>
      {model.bonds.map((bond, i) => (
        <Bond key={i} start={bond.start} end={bond.end} order={bond.order} />
      ))}
      {model.atoms.map((atom) => (
        <Atom key={atom.id} element={atom.element} position={atom.position} />
      ))}
      <Html position={[0, 1.65, 0]} center distanceFactor={11}>
        <div className="pointer-events-none whitespace-nowrap rounded-md border border-white/10 bg-slate-950/90 px-2 py-1 text-center shadow-lg">
          <div className="text-xs font-semibold text-white">{structure.name}</div>
          <div className="text-[11px] text-cyan-200">{structure.formula}</div>
        </div>
      </Html>
    </group>
  );
}

export default function ChemicalGallery3D() {
  const [search, setSearch] = useState("");

  const visibleStructures = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return STRUCTURES;

    return STRUCTURES.filter((structure) =>
      [structure.name, structure.formula, structure.id, structure.shape]
        .some((value) => value.toLowerCase().includes(query))
    );
  }, [search]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-white">
            {visibleStructures.length} of {STRUCTURES.length} 3D structures displayed
          </p>
          <p className="text-xs text-slate-400">
            {SUBSTANCES.length} chemicals currently listed in the substance catalogue
          </p>
        </div>
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search chemicals or formulas..."
          aria-label="Search 3D chemical structures"
          className="w-full max-w-xs rounded-xl border border-white/15 bg-slate-900 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-300"
        />
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#080f1d]">
        <div className="h-[590px] w-full">
          <Canvas camera={{ position: [0, 17, 34], fov: 48 }}>
            <color attach="background" args={["#080f1d"]} />
            <ambientLight intensity={1.5} />
            <directionalLight position={[10, 15, 10]} intensity={2} />
            <directionalLight position={[-10, 5, -10]} intensity={0.8} />

            {visibleStructures.map((structure, index) => (
              <StructureModel
                key={structure.id}
                structure={structure}
                index={index}
              />
            ))}

            <OrbitControls enablePan enableZoom enableRotate />
          </Canvas>
        </div>
        <div className="border-t border-white/10 px-4 py-3 text-xs leading-5 text-slate-400">
          Drag to rotate the gallery · Scroll to zoom · Right-click and drag to pan.
          Atom colours represent the elements in each structure. Fractional bond lines indicate resonance-averaged bond order.
        </div>
      </div>

      <p className="text-xs leading-5 text-slate-400">
        Coverage note: this gallery displays the structures currently available
        in the 3D structure catalogue. Some substances require crystal lattices,
        extended networks or other specialised models instead of individual
        molecule models.
      </p>
    </div>
  );
}
