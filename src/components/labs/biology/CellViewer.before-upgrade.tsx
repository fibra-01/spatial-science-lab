
"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";

type Organelle = {
  id: string;
  name: string;
  function: string;
  description: string;
  color: string;
  position: [number, number, number];
  scale: [number, number, number];
};

const organelles: Organelle[] = [
  {
    id: "nucleus",
    name: "Nucleus",
    function: "Control center of the cell",
    description:
      "The nucleus contains most of the cell's genetic material (DNA). It regulates gene expression and coordinates many cellular activities.",
    color: "#8b5cf6",
    position: [0, 0, 0],
    scale: [0.85, 0.85, 0.85],
  },
  {
    id: "mitochondria1",
    name: "Mitochondrion",
    function: "Energy production",
    description:
      "Mitochondria are important sites of aerobic respiration. They produce most of the ATP used by the cell.",
    color: "#f97316",
    position: [1.2, 0.7, 0.4],
    scale: [0.65, 0.3, 0.35],
  },
  {
    id: "mitochondria2",
    name: "Mitochondrion",
    function: "Energy production",
    description:
      "Mitochondria have a double membrane. Their inner membrane forms folds called cristae.",
    color: "#f97316",
    position: [-1.1, -0.7, 0.3],
    scale: [0.6, 0.28, 0.35],
  },
  {
    id: "golgi",
    name: "Golgi apparatus",
    function: "Modifies and packages proteins",
    description:
      "The Golgi apparatus modifies, sorts and packages proteins and lipids into vesicles for transport.",
    color: "#eab308",
    position: [-1.2, 0.65, -0.4],
    scale: [0.65, 0.3, 0.4],
  },
  {
    id: "er",
    name: "Endoplasmic reticulum",
    function: "Protein and lipid synthesis",
    description:
      "Rough endoplasmic reticulum has ribosomes and helps process proteins. Smooth endoplasmic reticulum is involved in lipid synthesis.",
    color: "#06b6d4",
    position: [0.1, 1.25, -0.7],
    scale: [0.7, 0.25, 0.3],
  },
  {
    id: "lysosome",
    name: "Lysosome",
    function: "Intracellular digestion",
    description:
      "Lysosomes contain digestive enzymes that break down waste materials and worn-out cell components.",
    color: "#ec4899",
    position: [1.1, -0.7, -0.5],
    scale: [0.3, 0.3, 0.3],
  },
  {
    id: "ribosome",
    name: "Ribosomes",
    function: "Protein synthesis",
    description:
      "Ribosomes translate messenger RNA into proteins. They can be free in the cytoplasm or attached to rough ER.",
    color: "#f8fafc",
    position: [-0.3, -1.2, 0.6],
    scale: [0.2, 0.2, 0.2],
  },
  {
    id: "vesicle",
    name: "Transport vesicle",
    function: "Moves substances around the cell",
    description:
      "Vesicles are small membrane-bound sacs that transport materials between organelles and to the cell membrane.",
    color: "#22c55e",
    position: [1.25, 0.1, -0.7],
    scale: [0.25, 0.25, 0.25],
  },
];

function OrganelleModel({
  organelle,
  selected,
  onSelect,
}: {
  organelle: Organelle;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <group position={organelle.position}>
      <mesh
        scale={organelle.scale}
        onClick={(event) => {
          event.stopPropagation();
          onSelect();
        }}
      >
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color={organelle.color}
          emissive={organelle.color}
          emissiveIntensity={selected ? 0.55 : 0.12}
          roughness={0.35}
          metalness={0.1}
        />
      </mesh>

      {selected && (
        <mesh scale={organelle.scale.map((v) => v * 1.12) as [number, number, number]}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshBasicMaterial
            color="#ffffff"
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>
      )}
    </group>
  );
}

function CellScene({
  selectedId,
  onSelect,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 5, 5]} intensity={2} />
      <pointLight position={[-4, -3, 3]} intensity={1.5} color="#22d3ee" />

      <Stars radius={50} depth={30} count={500} factor={3} fade speed={0.5} />

      {/* Outer cell membrane */}
      <mesh>
        <sphereGeometry args={[2.15, 64, 64]} />
        <meshPhysicalMaterial
          color="#22d3ee"
          transparent
          opacity={0.13}
          roughness={0.25}
          metalness={0.1}
          side={2}
          depthWrite={false}
        />
      </mesh>

      {/* Inner cytoplasm */}
      <mesh>
        <sphereGeometry args={[2.02, 48, 48]} />
        <meshPhysicalMaterial
          color="#0891b2"
          transparent
          opacity={0.08}
          side={2}
          depthWrite={false}
        />
      </mesh>

      {/* Nucleolus */}
      <mesh position={[0.15, 0.1, 0.55]}>
        <sphereGeometry args={[0.23, 32, 32]} />
        <meshStandardMaterial color="#c084fc" roughness={0.4} />
      </mesh>

      {/* Interactive organelles */}
      {organelles.map((organelle) => (
        <OrganelleModel
          key={organelle.id}
          organelle={organelle}
          selected={selectedId === organelle.id}
          onSelect={() => onSelect(organelle.id)}
        />
      ))}

      <OrbitControls
        enableZoom
        enablePan
        minDistance={3}
        maxDistance={9}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </>
  );
}

export default function CellViewer() {
  const [selectedId, setSelectedId] = useState("nucleus");

  const selected =
    organelles.find((item) => item.id === selectedId) ?? organelles[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      {/* 3D visualization */}
      <div className="relative h-[480px] overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#030b16]">
        <div className="absolute left-5 top-5 z-10">
          <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">
            3D ANIMAL CELL
          </span>
        </div>

        <Canvas camera={{ position: [4, 3, 5], fov: 45 }}>
          <CellScene
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </Canvas>

        <div className="absolute bottom-4 left-4 text-xs text-slate-400">
          Drag to rotate · Scroll to zoom
        </div>
      </div>

      {/* Information panel */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
          Selected organelle
        </p>

        <div
          className="mt-5 h-2 w-12 rounded-full"
          style={{ backgroundColor: selected.color }}
        />

        <h3 className="mt-4 text-2xl font-bold text-white">
          {selected.name}
        </h3>

        <p className="mt-2 text-sm font-medium text-cyan-300">
          {selected.function}
        </p>

        <p className="mt-5 text-sm leading-7 text-slate-400">
          {selected.description}
        </p>

        <div className="mt-8 border-t border-white/10 pt-5">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Explore organelles
          </p>

          <div className="flex flex-wrap gap-2">
            {organelles.map((organelle) => (
              <button
                key={organelle.id}
                onClick={() => setSelectedId(organelle.id)}
                className={`rounded-lg border px-3 py-2 text-xs transition ${
                  selectedId === organelle.id
                    ? "border-cyan-400 bg-cyan-400/15 text-cyan-300"
                    : "border-white/10 bg-white/5 text-slate-400 hover:border-cyan-400/50"
                }`}
              >
                {organelle.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}