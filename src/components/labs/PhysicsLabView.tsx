"use client";

import LabWorkspace, { type VirtualLabRenderContext } from "@/components/labs/LabWorkspace";
import { physicsLab } from "@/data/labs/physics";
import PhysicsSimulations from "@/components/labs/simulations/PhysicsSims";

export default function PhysicsLabView() {
  return (
    <LabWorkspace
      lab={physicsLab}
      virtualLab={({ selectedSimulationId, onSimulationSelect }: VirtualLabRenderContext) => (
        <PhysicsSimulations
          selectedSimulationId={selectedSimulationId}
          onSimulationSelect={onSimulationSelect}
        />
      )}
    />
  );
}
