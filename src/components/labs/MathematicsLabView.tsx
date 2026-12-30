"use client";

import LabWorkspace, { type VirtualLabRenderContext } from "@/components/labs/LabWorkspace";
import { mathematicsLab } from "@/data/labs/mathematics";
import MathSimulations from "@/components/labs/simulations/MathSims";

export default function MathematicsLabView() {
  return (
    <LabWorkspace
      lab={mathematicsLab}
      virtualLab={({ selectedSimulationId, onSimulationSelect }: VirtualLabRenderContext) => (
        <MathSimulations
          selectedSimulationId={selectedSimulationId}
          onSimulationSelect={onSimulationSelect}
        />
      )}
    />
  );
}
