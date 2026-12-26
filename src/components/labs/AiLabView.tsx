"use client";

import LabWorkspace from "@/components/labs/LabWorkspace";
import { aiLab } from "@/data/labs/ai";
import AiSimulations from "@/components/labs/simulations/AiSims";

export default function AiLabView() {
  return <LabWorkspace lab={aiLab} virtualLab={<AiSimulations />} />;
}
