 "use client";

import { useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import {
  ELEMENTS,
  ELEMENT_CATEGORY_META,
  type ChemicalElement,
} from "@/data/chemistry/elements";
import {
  SUBSTANCES,
  SUBSTANCE_CATEGORY_META,
  type Substance,
} from "@/data/chemistry/substances";
import { STRUCTURE_BY_ID } from "@/data/chemistry/structures";

function AtomicModel({ shells }: { shells: number[] }) {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.32, 32, 32]} />
        <meshStandardMaterial color="#f59e0b" />
      </mesh>

      {shells.map((count, shellIndex) => {
        if (!count) return null;
        const radius = 0.75 + shellIndex * 0.43;

        return (
          <group key={shellIndex} rotation={[
            shellIndex * 0.35,
            shellIndex * 0.55,
            shellIndex * 0.2
          ]}>
            <mesh>
              <torusGeometry args={[radius, 0.012, 8, 96]} />
              <meshStandardMaterial color="#38bdf8" />
            </mesh>

            {Array.from({ length: count }, (_, i) => {
              const angle = (i / count) * Math.PI * 2;
              return (
                <mesh key={i} position={[
                  Math.cos(angle) * radius,
                  Math.sin(angle) * radius,
                  0
                ]}>
                  <sphereGeometry args={[0.065, 12, 12]} />
                  <meshStandardMaterial color="#e0f2fe" />
                </mesh>
              );
            })}
          </group>
        );
      })}
    </group>
  );
}

export default function ElementAndSubstanceExplorer() {
  const [tab, setTab] = useState<"elements" | "substances">("elements");
  const [query, setQuery] = useState("");
  const [selectedElement, setSelectedElement] = useState<ChemicalElement | null>(
    ELEMENTS[0] ?? null
  );
  const [selectedSubstance, setSelectedSubstance] = useState<Substance | null>(null);

  const filteredElements = useMemo(() => ELEMENTS.filter(e =>
    `${e.name} ${e.symbol} ${e.z} ${e.category} ${e.config}`
      .toLowerCase().includes(query.toLowerCase())
  ), [query]);

  const filteredSubstances = useMemo(() => SUBSTANCES.filter(s =>
    `${s.name} ${s.formula} ${s.category} ${s.description ?? ""}`
      .toLowerCase().includes(query.toLowerCase())
  ), [query]);

  const structure = selectedSubstance?.structureId
    ? STRUCTURE_BY_ID[selectedSubstance.structureId]
    : undefined;

  return (
    <section className="my-8 rounded-2xl border border-cyan-400/20 bg-slate-950/80 p-4 sm:p-6">
      <div className="mb-5">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
          Interactive chemistry database
        </p>
        <h2 className="mt-2 text-2xl font-bold text-white">
          Elements & Chemical Substances
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Explore all catalogue elements and substances. Select an element
          to inspect its electron-shell model or a substance to inspect its
          chemical information and 3D structure availability.
        </p>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        <button
          onClick={() => { setTab("elements"); setQuery(""); }}
          className={`rounded-lg px-4 py-2 text-sm font-semibold ${
            tab === "elements" ? "bg-cyan-400 text-slate-950" : "bg-slate-800 text-white"
          }`}
        >
          Elements · {ELEMENTS.length}
        </button>
        <button
          onClick={() => { setTab("substances"); setQuery(""); }}
          className={`rounded-lg px-4 py-2 text-sm font-semibold ${
            tab === "substances" ? "bg-cyan-400 text-slate-950" : "bg-slate-800 text-white"
          }`}
        >
          Substances · {SUBSTANCES.length}
        </button>
      </div>

      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder={tab === "elements"
          ? "Search by element, symbol, atomic number or category..."
          : "Search by chemical name, formula or category..."}
        className="mb-4 w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
      />

      {tab === "elements" ? (
        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="grid max-h-[480px] grid-cols-3 gap-2 overflow-y-auto sm:grid-cols-4">
            {filteredElements.map(e => (
              <button
                key={e.symbol}
                onClick={() => setSelectedElement(e)}
                className={`rounded-xl border p-2 text-left ${
                  selectedElement?.z === e.z
                    ? "border-cyan-300 bg-cyan-950/60"
                    : "border-slate-700 bg-slate-900 hover:border-cyan-500"
                }`}
              >
                <span className="block text-xs text-slate-400">{e.z}</span>
                <span className="block text-2xl font-bold text-cyan-200">{e.symbol}</span>
                <span className="block truncate text-xs text-slate-300">{e.name}</span>
              </button>
            ))}
          </div>

          {selectedElement && (
            <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-900">
              <div className="h-[300px]">
                <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
                  <ambientLight intensity={1.5} />
                  <pointLight position={[5, 5, 5]} intensity={30} />
                  <AtomicModel shells={selectedElement.shells} />
                  <OrbitControls enablePan={false} />
                </Canvas>
              </div>
              <div className="border-t border-slate-700 p-4">
                <h3 className="text-xl font-bold text-white">
                  {selectedElement.name} ({selectedElement.symbol})
                </h3>
                <p className="mt-1 text-sm text-cyan-200">
                  Atomic number: {selectedElement.z}
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-300">
                  <p>Atomic mass: {selectedElement.mass} u</p>
                  <p>Group: {selectedElement.group}</p>
                  <p>Period: {selectedElement.period}</p>
                  <p>Block: {selectedElement.block}</p>
                  <p>Phase: {selectedElement.phase}</p>
                  <p>Density: {selectedElement.density ?? "Unknown"}</p>
                </div>
                <p className="mt-3 text-sm text-slate-300">
                  Category: {ELEMENT_CATEGORY_META[selectedElement.category as keyof typeof ELEMENT_CATEGORY_META]?.label ?? selectedElement.category}
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  Electron configuration: {selectedElement.config}
                </p>
                <p className="mt-2 text-sm text-cyan-200">
                  Shell distribution: {selectedElement.shells.join(" · ")}
                </p>
                <p className="mt-3 text-xs text-slate-500">
                  Simplified Bohr-style educational visualization using the
                  element&apos;s stored shell distribution. It is not a quantum
                  orbital or electron-density model.
                </p>
                <p className="mt-2 text-sm text-slate-400">
                  {selectedElement.summary}
                </p>
              </div>
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="grid max-h-[500px] gap-2 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3">
            {filteredSubstances.map((s, i) => (
              <button
                key={s.id ?? `${s.formula}-${i}`}
                onClick={() => setSelectedSubstance(s)}
                className={`rounded-xl border p-3 text-left ${
                  selectedSubstance === s
                    ? "border-cyan-300 bg-cyan-950/50"
                    : "border-slate-700 bg-slate-900 hover:border-cyan-500"
                }`}
              >
                <span className="block font-semibold text-white">{s.name}</span>
                <span className="mt-1 block text-sm text-cyan-200">{s.formula}</span>
                <span className="mt-2 block text-xs text-slate-400">
                  {SUBSTANCE_CATEGORY_META[s.category]?.label ?? s.category} · {
                    s.structureId && STRUCTURE_BY_ID[s.structureId]
                      ? "3D structure available"
                      : "Structure not yet available"
                  }
                </span>
              </button>
            ))}
          </div>

          {selectedSubstance && (
            <div className="mt-4 rounded-xl border border-slate-700 bg-slate-900 p-4">
              <h3 className="text-lg font-bold text-white">{selectedSubstance.name}</h3>
              <p className="mt-1 text-cyan-200">{selectedSubstance.formula}</p>
              <p className="mt-3 text-sm text-slate-300">
                {selectedSubstance.description}
              </p>
              <div className="mt-3 grid gap-2 text-sm text-slate-400 sm:grid-cols-2">
                <p>Physical state: {selectedSubstance.state}</p>
                <p>
                  Category:{" "}
                  {SUBSTANCE_CATEGORY_META[selectedSubstance.category]?.label ??
                    selectedSubstance.category}
                </p>
              </div>
              {selectedSubstance.uses && (
                <p className="mt-2 text-sm text-slate-300">
                  Uses: {selectedSubstance.uses}
                </p>
              )}
              <div className="mt-3 rounded-lg border border-slate-700 p-3">
                <p className="text-sm font-semibold text-white">
                  3D structure status
                </p>
                {structure ? (
                  <p className="mt-1 text-sm text-emerald-300">
                    {structure.name} is present in the existing structure database.
                    Find it in the 3D Chemical Structure Gallery.
                  </p>
                ) : (
                  <p className="mt-1 text-sm text-amber-200">
                    A structure has not yet been added to the database. Its
                    molecular or crystal geometry should be verified before
                    generating a 3D model.
                  </p>
                )}
              </div>
            </div>
          )}
        </>
      )}

      <p className="mt-4 text-xs text-slate-500">
        Search results: {tab === "elements"
          ? `${filteredElements.length} of ${ELEMENTS.length} elements`
          : `${filteredSubstances.length} of ${SUBSTANCES.length} substances`}
      </p>
    </section>
  );
}
