"use client";

import LabWorkspace from "@/components/labs/LabWorkspace";
import { chemistryLab } from "@/data/labs/chemistry";
import MoleculeViewer from "@/components/labs/MoleculeViewer";
import ChemistrySimulations from "@/components/labs/simulations/ChemistrySims";

export default function ChemistryLabView() {
  return (
    <LabWorkspace
      lab={chemistryLab}
      virtualLab={
        <div className="space-y-8">
          <section className="overflow-hidden rounded-[2rem] border border-[#29364a] bg-[#111d30] p-5 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d9c59a]">
              Original 3D experience
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Water molecule viewer
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
              Rotate and zoom the three-dimensional structure of H₂O. Oxygen
              sits at the centre with two hydrogen atoms bonded at a bent angle
              of about 104.5°.
            </p>
            <div className="mt-5">
              <MoleculeViewer />
            </div>
          </section>
          <ChemistrySimulations />
        </div>
      }
    />
  );
}
