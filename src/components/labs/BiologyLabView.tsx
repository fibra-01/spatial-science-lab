"use client";

import { BookOpen, Microscope } from "lucide-react";
import LabWorkspace, { type VirtualLabRenderContext } from "@/components/labs/LabWorkspace";
import { biologyLab } from "@/data/labs/biology";
import BiologySimulations from "@/components/labs/simulations/BiologySims";
import CellViewer from "@/components/labs/biology/CellViewer";
import CellBiologyLessons from "@/components/labs/biology/CellBiologyLessons";
import BiologyDashboard from "@/components/labs/biology/BiologyDashboard";

export default function BiologyLabView() {
  return (
    <LabWorkspace
      lab={biologyLab}
      virtualLab={({ selectedSimulationId, onSimulationSelect }: VirtualLabRenderContext) => (
        <div className="space-y-8">
          <section className="overflow-hidden rounded-[2rem] border border-[#29364a] bg-[#111d30] p-5 sm:p-8">
            <CellViewer />
          </section>
          <BiologySimulations
            selectedSimulationId={selectedSimulationId}
            onSimulationSelect={onSimulationSelect}
          />
        </div>
      )}
      extraTabs={[
        {
          id: "cell-course",
          label: "Cell Biology Course",
          icon: BookOpen,
          element: (
            <section className="overflow-hidden rounded-[2rem] border border-[#29364a] bg-[#111d30] p-6 md:p-9">
              <CellBiologyLessons />
            </section>
          ),
        },
        {
          id: "biology-branches",
          label: "Biology Branches",
          icon: Microscope,
          element: <BiologyDashboard />,
        },
      ]}
    />
  );
}
