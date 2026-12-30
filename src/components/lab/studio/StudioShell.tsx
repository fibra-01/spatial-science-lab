"use client";

import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { RotateCcw, Play, Pause, Maximize2, Minimize2, RotateCw } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export type StudioTab = {
  id: string;
  label: string;
  icon?: LucideIcon;
};

type StudioShellProps = {
  eyebrow: string;
  title: string;
  description?: string;
  accent?: string;
  tabs: StudioTab[];
  activeTab: string;
  onTabChange: (id: string) => void;
  libraryTitle?: string;
  library: ReactNode;
  workspace: ReactNode;
  controls?: ReactNode;
  measurements?: ReactNode;
  inspector: ReactNode;
  onReset?: () => void;
  resetLabel?: string;
  onReplay?: () => void;
  replayLabel?: string;
  footerNote?: string;
};

type MobilePane = "library" | "workspace" | "inspector";

export default function StudioShell({
  eyebrow,
  title,
  description,
  accent = "#22d3ee",
  tabs,
  activeTab,
  onTabChange,
  libraryTitle = "Library",
  library,
  workspace,
  controls,
  measurements,
  inspector,
  onReset,
  resetLabel = "Reset",
  onReplay,
  replayLabel = "Replay",
  footerNote,
}: StudioShellProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [pane, setPane] = useState<MobilePane>("workspace");

  useEffect(() => {
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  async function toggleFullscreen() {
    const node = rootRef.current;
    if (!node) return;
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await node.requestFullscreen();
    } catch {
      // Fullscreen may be blocked by an embedding browser; keep the workspace usable.
    }
  }

  const activeLabel = tabs.find((tab) => tab.id === activeTab)?.label ?? title;

  return (
    <section
      ref={rootRef}
      className="ss-shell ss-panel overflow-hidden rounded-[1.6rem]"
      aria-label={`${title} interactive studio`}
    >
      {/* Studio header */}
      <header className="relative overflow-hidden border-b border-[rgba(125,211,252,0.14)] bg-[linear-gradient(120deg,rgba(8,22,46,0.96),rgba(8,30,60,0.9)_55%,rgba(8,51,68,0.78))] px-4 py-5 sm:px-6">
        <div
          className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full opacity-30 blur-3xl"
          style={{ background: accent }}
        />
        <div className="relative flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div className="min-w-0">
            <p className="ss-eyebrow">{eyebrow}</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{title}</h2>
            {description && <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300/85">{description}</p>}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {onReplay && (
              <button type="button" onClick={onReplay} className="ss-btn" title={replayLabel}>
                <RotateCw size={14} /> {replayLabel}
              </button>
            )}
            {onReset && (
              <button type="button" onClick={onReset} className="ss-btn" title={resetLabel}>
                <RotateCcw size={14} /> {resetLabel}
              </button>
            )}
            <button
              type="button"
              onClick={toggleFullscreen}
              className="ss-btn"
              aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            >
              {fullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              <span className="hidden sm:inline">{fullscreen ? "Exit full screen" : "Full screen"}</span>
            </button>
          </div>
        </div>

        {/* Tool tabs */}
        <div className="ss-scroll-x relative mt-5 flex gap-1.5 pb-0.5" role="tablist" aria-label={`${title} tools`}>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const selected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  onTabChange(tab.id);
                  setPane("workspace");
                }}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  selected
                    ? "border-cyan-300/50 bg-cyan-400/15 text-cyan-50 shadow-[0_0_20px_rgba(34,211,238,0.14)]"
                    : "border-transparent text-slate-300/80 hover:border-sky-300/20 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {Icon && <Icon size={14} className={selected ? "text-cyan-300" : "text-sky-400/80"} />}
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Mobile pane switch */}
      <div className="flex gap-1 border-b border-[rgba(125,211,252,0.12)] bg-[#071326] p-2 lg:hidden" role="group" aria-label="Workspace panels">
        {(
          [
            ["library", libraryTitle],
            ["workspace", activeLabel],
            ["inspector", "Inspector"],
          ] as [MobilePane, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setPane(id)}
            className={`flex-1 rounded-lg px-2 py-2 text-[11px] font-semibold transition ${
              pane === id ? "bg-cyan-400/15 text-cyan-100" : "text-slate-400 hover:bg-white/5"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Desktop three-column workbench */}
      <div className="grid min-h-[560px] grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)_308px]">
        <aside
          className={`${pane === "library" ? "block" : "hidden"} min-w-0 border-b border-[rgba(125,211,252,0.12)] bg-[#071326]/70 p-3.5 lg:block lg:border-b-0 lg:border-r`}
          aria-label={libraryTitle}
        >
          <div className="mb-3 flex items-center justify-between px-1.5">
            <p className="ss-label">{libraryTitle}</p>
          </div>
          <div className="ss-scroll max-h-[640px] pr-1">{library}</div>
        </aside>

        <div className={`${pane === "workspace" ? "block" : "hidden"} min-w-0 lg:block`}>
          <div className="flex h-full min-w-0 flex-col gap-3 p-3 sm:p-4">
            <div className="min-w-0 flex-1">{workspace}</div>
            {measurements && <div className="min-w-0">{measurements}</div>}
            {controls && (
              <div className="ss-panel-soft min-w-0 p-3.5 sm:p-4">
                {controls}
              </div>
            )}
          </div>
        </div>

        <aside
          className={`${pane === "inspector" ? "block" : "hidden"} min-w-0 border-t border-[rgba(125,211,252,0.12)] bg-[#071326]/70 p-3.5 lg:block lg:border-l lg:border-t-0`}
          aria-label="Inspector and explanation"
        >
          <div className="ss-scroll max-h-[760px] space-y-3.5 pr-1">{inspector}</div>
        </aside>
      </div>

      {footerNote && (
        <footer className="border-t border-[rgba(125,211,252,0.12)] bg-[#050f1f] px-4 py-3 text-[11px] leading-5 text-slate-400/80 sm:px-6">
          {footerNote}
        </footer>
      )}
    </section>
  );
}

/** Simple play/pause control used by animated scenes. */
export function PlayButton({
  running,
  onToggle,
  children,
}: {
  running: boolean;
  onToggle: () => void;
  children?: ReactNode;
}) {
  return (
    <button type="button" onClick={onToggle} className="ss-btn" aria-pressed={running}>
      {running ? <Pause size={14} /> : <Play size={14} />}
      {children ?? (running ? "Pause" : "Play")}
    </button>
  );
}
