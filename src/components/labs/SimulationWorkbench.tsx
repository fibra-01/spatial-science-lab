"use client";

import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { FlaskConical, ShieldCheck } from "lucide-react";

export type SimulationItem = {
  id: string;
  label: string;
  blurb: string;
  icon?: LucideIcon;
  element: React.ReactNode;
};

export type SimulationSelectionProps = {
  selectedSimulationId?: string | null;
  onSimulationSelect?: (simulationId: string) => void;
  hiddenSimulationIds?: string[];
};

export default function SimulationWorkbench({
  items,
  accent = "#9b8050",
  note,
  activeId,
  onActiveChange,
}: {
  items: SimulationItem[];
  accent?: string;
  note?: string;
  activeId?: string | null;
  onActiveChange?: (simulationId: string) => void;
}) {
  const [internalActiveId, setInternalActiveId] = useState(items[0]?.id ?? "");
  const requestedId = activeId ?? internalActiveId;
  const active = items.find((item) => item.id === requestedId) ?? items[0];

  function selectItem(id: string) {
    if (!items.some((item) => item.id === id)) return;
    if (activeId === undefined) setInternalActiveId(id);
    onActiveChange?.(id);
  }

  if (!active) return null;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-[#e7e2d7] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9b8050]">
              Safe virtual experiments
            </p>
            <h3 className="mt-1 text-2xl font-semibold tracking-tight text-[#242722]">
              Interactive model bench
            </h3>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d9e3d5] bg-[#f2f6f0] px-3 py-1.5 text-xs font-medium text-[#4c6348]">
            <ShieldCheck size={14} />
            Safe simulation · no equipment or chemicals required
          </span>
        </div>

        <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon ?? FlaskConical;
            const selected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectItem(item.id)}
                aria-pressed={selected}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                  selected
                    ? "border-transparent bg-[#242722] text-white shadow-sm"
                    : "border-[#ebe6dc] bg-[#fbfaf7] text-[#3f413b] hover:border-[#cbbd9f]"
                }`}
              >
                <Icon
                  size={18}
                  className="mt-0.5 shrink-0"
                  style={{ color: selected ? "#e5d3ab" : accent }}
                />
                <span>
                  <span className="block text-sm font-semibold">{item.label}</span>
                  <span
                    className={`mt-1 block text-xs leading-5 ${
                      selected ? "text-white/60" : "text-[#83817a]"
                    }`}
                  >
                    {item.blurb}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div key={active.id}>{active.element}</div>

      <p className="text-xs leading-5 text-[#8d8a81]">
        {note ??
          "These virtual experiments are simplified educational models designed for safe exploration. They do not replace supervised laboratory work or professional advice."}
      </p>
    </div>
  );
}
