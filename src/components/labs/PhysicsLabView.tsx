"use client";

import LabWorkspace from "@/components/labs/LabWorkspace";
import { physicsLab } from "@/data/labs/physics";
import PhysicsSimulations from "@/components/labs/simulations/PhysicsSims";

export default function PhysicsLabView() {
  return <LabWorkspace lab={physicsLab} virtualLab={<PhysicsSimulations />} />;
}
