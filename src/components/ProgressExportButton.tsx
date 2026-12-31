"use client";

import { Download } from "lucide-react";
import type { LabData } from "@/data/labs/types";
import type { ProgressState } from "@/lib/progress";
import { buildProgressExport } from "@/lib/progress-export";

export default function ProgressExportButton({
  progress,
  labs,
}: {
  progress: ProgressState;
  labs: LabData[];
}) {
  function exportProgress() {
    const payload = buildProgressExport(progress, labs);

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `spatial-science-lab-progress-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <button
      type="button"
      onClick={exportProgress}
      className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#d9d2c5] bg-white px-5 py-3 text-sm font-semibold text-[#4c4d46] transition hover:border-[#a58a55] hover:bg-[#fbfaf7]"
      aria-label="Download a JSON backup of your learning progress"
    >
      <Download size={16} />
      Export my progress
    </button>
  );
}
