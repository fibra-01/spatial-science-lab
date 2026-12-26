"use client";

import type { ReactNode } from "react";

export function SimCard({
  title,
  subtitle,
  children,
  accent = "#9b8050",
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  accent?: string;
}) {
  return (
    <section className="overflow-hidden rounded-3xl border border-[#e8e2d7] bg-white shadow-[0_8px_30px_rgba(36,39,34,0.04)]">
      <div className="h-1.5 w-full" style={{ backgroundColor: accent }} />
      <div className="p-5 sm:p-7">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight text-[#242722]">
            {title}
          </h3>
          {subtitle && (
            <p className="mt-2 max-w-3xl text-sm leading-6 text-[#77766f]">
              {subtitle}
            </p>
          )}
        </div>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}

export function Control({
  label,
  value,
  display,
  min,
  max,
  step = 1,
  onChange,
  accent = "#9b8050",
  hint,
}: {
  label: string;
  value: number;
  display?: string;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  accent?: string;
  hint?: string;
}) {
  return (
    <label className="block rounded-2xl border border-[#eee9df] bg-[#fbfaf7] p-4">
      <span className="flex items-baseline justify-between gap-3 text-sm font-medium text-[#41443e]">
        <span>{label}</span>
        <span className="font-mono text-sm font-semibold" style={{ color: accent }}>
          {display ?? value}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-3 w-full cursor-pointer"
        style={{ accentColor: accent }}
      />
      {hint && <span className="mt-2 block text-xs leading-5 text-[#8d8a81]">{hint}</span>}
    </label>
  );
}

export function SelectControl({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="block rounded-2xl border border-[#eee9df] bg-[#fbfaf7] p-4">
      <span className="block text-sm font-medium text-[#41443e]">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-xl border border-[#e3ded3] bg-white px-3 py-2.5 text-sm text-[#33352f] outline-none focus:border-[#a58a55]"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Stat({
  label,
  value,
  sub,
  accent = "#42583e",
}: {
  label: string;
  value: string;
  sub?: string;
  accent?: string;
}) {
  return (
    <div className="rounded-2xl border border-[#eee9df] bg-[#fbfaf7] p-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8d8a81]">
        {label}
      </p>
      <p className="mt-2 text-2xl font-semibold tabular-nums" style={{ color: accent }}>
        {value}
      </p>
      {sub && <p className="mt-1 text-xs leading-5 text-[#77766f]">{sub}</p>}
    </div>
  );
}

export function FormulaBox({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-[#e8e0cf] bg-[#f8f4ec] px-4 py-3 font-mono text-sm text-[#5c4c30]">
      {children}
    </div>
  );
}

export function Note({
  children,
  tone = "sage",
}: {
  children: ReactNode;
  tone?: "sage" | "gold" | "rose" | "slate";
}) {
  const tones: Record<string, string> = {
    sage: "border-[#d9e3d5] bg-[#f2f6f0] text-[#465b43]",
    gold: "border-[#eadfc9] bg-[#faf5ea] text-[#6b5837]",
    rose: "border-[#efd6cf] bg-[#fcf1ee] text-[#7d493e]",
    slate: "border-[#dfe4ea] bg-[#f3f5f8] text-[#4b5664]",
  };
  return (
    <div className={`rounded-2xl border px-4 py-3 text-sm leading-6 ${tones[tone]}`}>
      {children}
    </div>
  );
}

export function MeterBar({
  value,
  max = 100,
  color = "#879783",
}: {
  value: number;
  max?: number;
  color?: string;
}) {
  const percent = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className="h-2.5 overflow-hidden rounded-full bg-[#eeeae2]">
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${percent}%`, backgroundColor: color }}
      />
    </div>
  );
}
