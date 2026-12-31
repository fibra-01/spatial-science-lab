"use client";

import { useMemo, useState } from "react";
import LabWorkspace, { type VirtualLabRenderContext } from "@/components/labs/LabWorkspace";
import { mathematicsLab } from "@/data/labs/mathematics";
import MathSimulations from "@/components/labs/simulations/MathSims";
import {
  getMathematicsLessonsForPathway,
  getHiddenMathematicsSimulationIds,
  type MathematicsPathway,
} from "@/lib/math-pathways";

const pathwayOptions: { id: MathematicsPathway; label: string }[] = [
  { id: "all", label: "All content" },
  { id: "basic", label: "Basic Mathematics" },
  { id: "core", label: "Core Mathematics" },
];

export default function MathematicsLabView() {
  const [pathway, setPathway] = useState<MathematicsPathway>("all");
  const pathwayLab = useMemo(
    () => ({
      ...mathematicsLab,
      lessons: getMathematicsLessonsForPathway(mathematicsLab.lessons, pathway),
    }),
    [pathway],
  );

  return (
    <div className="space-y-6">
      <section aria-labelledby="math-pathway-heading" className="rounded-2xl border border-[#e7e2d8] bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 id="math-pathway-heading" className="text-base font-semibold text-[#292d27]">Choose your Mathematics pathway</h2>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-[#77776f]">
              Switch between shared content and the Basic or Core view. Core-only lessons are explicitly identified; other topics remain visible until the REB unit mapping is fully verified.
            </p>
          </div>
          <div role="group" aria-label="Mathematics pathway" className="flex flex-wrap gap-2">
            {pathwayOptions.map((option) => {
              const selected = pathway === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setPathway(option.id)}
                  className={selected
                    ? "rounded-xl border border-[#667c5e] bg-[#eef3eb] px-3 py-2 text-sm font-semibold text-[#40583c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#667c5e]"
                    : "rounded-xl border border-[#e5e0d6] bg-white px-3 py-2 text-sm font-medium text-[#62645c] hover:bg-[#f8f7f3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#667c5e]"}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
        <p className="mt-3 text-xs text-[#85837b]" aria-live="polite">
          {pathway === "basic"
            ? "Basic view: shared and not-yet-mapped lessons are shown; explicitly Core-only lessons are hidden."
            : pathway === "core"
              ? "Core view: shared content and explicitly Core lessons are shown."
              : "All-content view: every Mathematics lesson is shown."}
        </p>
      </section>
      <LabWorkspace
        lab={pathwayLab}
        virtualLab={({ selectedSimulationId, onSimulationSelect }: VirtualLabRenderContext) => (
          <MathSimulations
            selectedSimulationId={selectedSimulationId}
            onSimulationSelect={onSimulationSelect}
            hiddenSimulationIds={getHiddenMathematicsSimulationIds(pathway)}
          />
        )}
      />
    </div>
  );
}
