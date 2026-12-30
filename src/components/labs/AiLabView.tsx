"use client";

import LabWorkspace, { type VirtualLabRenderContext } from "@/components/labs/LabWorkspace";
import { aiLab } from "@/data/labs/ai";
import AiSimulations from "@/components/labs/simulations/AiSims";

export default function AiLabView() {
  return (
    <LabWorkspace
      lab={aiLab}
      virtualLab={({ selectedSimulationId, onSimulationSelect }: VirtualLabRenderContext) => (
        <AiSimulations
          selectedSimulationId={selectedSimulationId}
          onSimulationSelect={onSimulationSelect}
        />
      )}
    />
  );
}
