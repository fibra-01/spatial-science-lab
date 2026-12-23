"use client";

import { useMemo, useState } from "react";

const gravityOptions = [
  { name: "Earth", value: 9.81 },
  { name: "Mars", value: 3.72 },
  { name: "Moon", value: 1.62 },
];

export default function ProjectileLab() {
  const [speed, setSpeed] = useState(20);
  const [angle, setAngle] = useState(45);
  const [gravity, setGravity] = useState(9.81);

  const result = useMemo(() => {
    const angleRadians = (angle * Math.PI) / 180;
    const flightTime = (2 * speed * Math.sin(angleRadians)) / gravity;
    const range = (speed ** 2 * Math.sin(2 * angleRadians)) / gravity;
    const maximumHeight =
      (speed ** 2 * Math.sin(angleRadians) ** 2) / (2 * gravity);
    const samples = Array.from({ length: 61 }, (_, index) => {
      const time = (flightTime * index) / 60;
      return {
        distance: speed * Math.cos(angleRadians) * time,
        height: Math.max(
          0,
          speed * Math.sin(angleRadians) * time - (gravity * time ** 2) / 2,
        ),
      };
    });

    return { flightTime, range, maximumHeight, samples };
  }, [angle, gravity, speed]);

  const chartPoints = result.samples
    .map((sample, index) => {
      const x = 28 + (index / (result.samples.length - 1)) * 644;
      const y = 216 - (sample.height / Math.max(result.maximumHeight, 1)) * 174;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
      <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-200/75">
          Launch conditions
        </p>
        <label className="mt-6 block text-sm text-slate-300" htmlFor="launch-speed">
          Speed <span className="text-amber-200">{speed} m/s</span>
        </label>
        <input
          id="launch-speed"
          className="mt-3 w-full accent-amber-300"
          type="range"
          min="5"
          max="60"
          value={speed}
          onChange={(event) => setSpeed(Number(event.target.value))}
        />
        <label className="mt-6 block text-sm text-slate-300" htmlFor="launch-angle">
          Angle <span className="text-amber-200">{angle}°</span>
        </label>
        <input
          id="launch-angle"
          className="mt-3 w-full accent-amber-300"
          type="range"
          min="5"
          max="85"
          value={angle}
          onChange={(event) => setAngle(Number(event.target.value))}
        />
        <label className="field-label mt-6" htmlFor="gravity">
          World
        </label>
        <select
          id="gravity"
          className="field-control"
          value={gravity}
          onChange={(event) => setGravity(Number(event.target.value))}
        >
          {gravityOptions.map((option) => (
            <option key={option.name} value={option.value}>
              {option.name} · {option.value} m/s²
            </option>
          ))}
        </select>
        <p className="mt-5 text-xs leading-5 text-slate-500">
          Ideal model: level launch and landing, constant gravity, and no air resistance.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
        <div className="grid grid-cols-3 gap-3">
          <div className="metric-tile">
            <span className="metric-label">Flight time</span>
            <strong className="metric-value">{result.flightTime.toFixed(2)} s</strong>
          </div>
          <div className="metric-tile">
            <span className="metric-label">Range</span>
            <strong className="metric-value">{result.range.toFixed(1)} m</strong>
          </div>
          <div className="metric-tile">
            <span className="metric-label">Peak height</span>
            <strong className="metric-value">{result.maximumHeight.toFixed(1)} m</strong>
          </div>
        </div>
        <div className="mt-5 overflow-hidden rounded-xl border border-white/8 bg-slate-950/50 p-3">
          <svg
            viewBox="0 0 700 250"
            role="img"
            aria-label={`Projectile path. Range ${result.range.toFixed(1)} metres and maximum height ${result.maximumHeight.toFixed(1)} metres.`}
            className="h-auto w-full"
          >
            <path d="M28 216 H672 M28 42 V216" stroke="#334155" strokeWidth="1" />
            <polyline
              points={chartPoints}
              fill="none"
              stroke="#fbbf24"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="672" cy="216" r="5" fill="#67e8f9" />
            <text x="34" y="34" fill="#94a3b8" fontSize="12">
              height
            </text>
            <text x="615" y="239" fill="#94a3b8" fontSize="12">
              distance
            </text>
          </svg>
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-400">
          <span className="rounded-full border border-white/10 px-3 py-1">
            t = 2v sin(θ) / g
          </span>
          <span className="rounded-full border border-white/10 px-3 py-1">
            R = v² sin(2θ) / g
          </span>
          <span className="rounded-full border border-white/10 px-3 py-1">
            h = v² sin²(θ) / 2g
          </span>
        </div>
      </div>
    </div>
  );
}
