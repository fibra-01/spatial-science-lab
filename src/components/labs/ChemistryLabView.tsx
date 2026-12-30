"use client";

import ElementAndSubstanceExplorer from "./ElementAndSubstanceExplorer";

import ChemicalGallery3D from "./ChemicalGallery3D";

import LabWorkspace, { type VirtualLabRenderContext } from "@/components/labs/LabWorkspace";
import { chemistryLab } from "@/data/labs/chemistry";
import MoleculeViewer from "@/components/labs/MoleculeViewer";
import ChemistrySimulations from "@/components/labs/simulations/ChemistrySims";

export default function ChemistryLabView() {
  return (
    <LabWorkspace
      lab={chemistryLab}
      virtualLab={({ selectedSimulationId, onSimulationSelect }: VirtualLabRenderContext) => (
        <div className="space-y-8">
          <section className="overflow-hidden rounded-[2rem] border border-[#29364a] bg-[#111d30] p-5 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d9c59a]">
              Original 3D experience
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              3D Chemical Structure Gallery
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
              Explore the available chemical structures together in one interactive 3D space. Search for a chemical, rotate the gallery and zoom in to examine its atoms and bonds.
            </p>
            <div className="mt-5">
              <ElementAndSubstanceExplorer />
              <ChemicalGallery3D />
              <details className="mt-5 rounded-xl border border-white/10 bg-slate-950/40 p-4">
                <summary className="cursor-pointer text-sm font-semibold text-cyan-200">
                  Open detailed single-molecule viewer
                </summary>
                <div className="mt-4">
                  <MoleculeViewer />
                </div>
              </details>
            </div>
          </section>
          <ChemistrySimulations
            selectedSimulationId={selectedSimulationId}
            onSimulationSelect={onSimulationSelect}
          />
        </div>
      )}
    />
  );
}
