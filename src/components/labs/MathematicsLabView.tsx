"use client";

import LabWorkspace from "@/components/labs/LabWorkspace";
import { mathematicsLab } from "@/data/labs/mathematics";
import MathSimulations from "@/components/labs/simulations/MathSims";

export default function MathematicsLabView() {
  return <LabWorkspace lab={mathematicsLab} virtualLab={<MathSimulations />} />;
}
