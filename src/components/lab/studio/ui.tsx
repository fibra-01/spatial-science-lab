"use client";

import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export function Panel({
  title,
  eyebrow,
  right,
  children,
  className = "",
}: {
  title?: string;
  eyebrow?: string;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`ss-panel-soft p-4 ${className}`}>
      {(title || eyebrow || right) && (
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            {eyebrow && <p className="ss-label">{eyebrow}</p>}
            {title && <h3 className="mt-0.5 text-sm font-semibold text-slate-100">{title}</h3>}
          </div>
          {right}
        </div>
      )}
      {children}
    </section>
  );
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "",
  onChange,
  hint,
  digits = 2,
  disabled,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
  hint?: string;
  digits?: number;
  disabled?: boolean;
}) {
  const decimals = step < 0.01 ? 3 : step < 0.1 ? 2 : step < 1 ? 1 : 0;
  return (
    <label className={`block ${disabled ? "opacity-50" : ""}`}>
      <span className="flex items-center justify-between gap-2 text-[11px] font-medium text-slate-300/85">
        <span>{label}</span>
        <span className="font-mono text-[11px] tabular-nums text-cyan-200">
          {value.toFixed(Math.max(digits === 2 ? decimals : digits, decimals))}
          {unit && <span className="ml-0.5 text-slate-400">{unit}</span>}
        </span>
      </span>
      <input
        type="range"
        className="ss-range mt-2"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-label={label}
      />
      {hint && <span className="mt-1 block text-[10px] leading-4 text-slate-500">{hint}</span>}
    </label>
  );
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  label?: string;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-1.5">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          aria-pressed={value === option.value}
          className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition ${
            value === option.value
              ? "border-cyan-300/50 bg-cyan-400/15 text-cyan-100"
              : "border-[rgba(125,211,252,0.14)] bg-[rgba(5,14,30,0.5)] text-slate-300/80 hover:border-sky-300/30 hover:text-white"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function Metric({
  label,
  value,
  unit,
  accent,
}: {
  label: string;
  value: ReactNode;
  unit?: string;
  accent?: string;
}) {
  return (
    <div className="ss-metric">
      <p className="ss-metric-label">{label}</p>
      <p className="ss-metric-value" style={accent ? { color: accent } : undefined}>
        {value}
        {unit && <small className="ml-1">{unit}</small>}
      </p>
    </div>
  );
}

export function Callout({
  children,
  tone = "info",
  title,
}: {
  children: ReactNode;
  tone?: "info" | "warn" | "success";
  title?: string;
}) {
  const cls =
    tone === "warn"
      ? "ss-callout ss-callout-amber"
      : tone === "success"
        ? "ss-callout !border-emerald-400/25 !bg-emerald-500/10 !text-emerald-100"
        : "ss-callout";
  return (
    <div className={cls}>
      {title && <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.14em]">{title}</p>}
      {children}
    </div>
  );
}

export function Accordion({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl border border-[rgba(125,211,252,0.14)] bg-[rgba(5,14,30,0.45)]">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-xs font-semibold text-slate-200"
      >
        {title}
        <ChevronDown size={14} className={`shrink-0 text-cyan-300 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="border-t border-[rgba(125,211,252,0.1)] px-3 py-2.5 text-xs leading-6 text-slate-300/85">{children}</div>}
    </div>
  );
}

export function DataTable({
  columns,
  rows,
  caption,
}: {
  columns: string[];
  rows: (string | number | ReactNode)[][];
  caption?: string;
}) {
  return (
    <div className="ss-scroll-x rounded-xl border border-[rgba(125,211,252,0.12)]">
      <table className="ss-table">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Pill({ children, color }: { children: ReactNode; color?: string }) {
  return (
    <span
      className="inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold leading-4"
      style={{
        borderColor: color ? `${color}55` : "rgba(125,211,252,0.25)",
        background: color ? `${color}1a` : "rgba(13,29,58,0.7)",
        color: color ?? "#a5d8ff",
      }}
    >
      {children}
    </span>
  );
}
