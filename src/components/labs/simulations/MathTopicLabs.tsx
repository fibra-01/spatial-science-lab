"use client";

import { useState } from "react";
import { Control, FormulaBox, Note, SimCard, Stat } from "./SimUI";

const accent = "#7a6a94";
const fmt = (value: number, digits = 2) => Number.isFinite(value) ? value.toFixed(digits) : "—";

export function ComplexPlaneLab() {
  const [real, setReal] = useState(3);
  const [imaginary, setImaginary] = useState(2);
  const modulus = Math.hypot(real, imaginary);
  const argument = Math.atan2(imaginary, real) * 180 / Math.PI;
  const conjugateArgument = Math.atan2(-imaginary, real) * 180 / Math.PI;
  const px = 170 + real * 22;
  const py = 130 - imaginary * 22;
  const cx = 170 + real * 22;
  const cy = 130 + imaginary * 22;
  const quadrant = real > 0 && imaginary > 0 ? "I" : real < 0 && imaginary > 0 ? "II" : real < 0 && imaginary < 0 ? "III" : real > 0 && imaginary < 0 ? "IV" : "on an axis";

  return (
    <SimCard title="Complex numbers on the Argand plane" subtitle="Move the real and imaginary parts and see the complex number, its conjugate, modulus and argument update together." accent={accent}>
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <Control label="Real part (a)" value={real} display={real.toFixed(1)} min={-5} max={5} step={0.5} onChange={setReal} accent={accent} />
          <Control label="Imaginary part (b)" value={imaginary} display={imaginary.toFixed(1)} min={-5} max={5} step={0.5} onChange={setImaginary} accent={accent} />
          <FormulaBox>
            z = a + bi = {real.toFixed(1)} {imaginary < 0 ? "−" : "+"} {Math.abs(imaginary).toFixed(1)}i
            <br />
            z̄ = {real.toFixed(1)} {imaginary < 0 ? "+" : "−"} {Math.abs(imaginary).toFixed(1)}i
            <br />
            |z| = √(a² + b²) = {fmt(modulus)}
            <br />
            arg(z) = {fmt(argument)}°
          </FormulaBox>
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Modulus" value={fmt(modulus)} accent={accent} />
            <Stat label="Argument" value={fmt(argument) + "°"} accent={accent} />
          </div>
          <Note tone="sage">
            The point z is in quadrant {quadrant}. Its conjugate reflects it across the real axis; both points have the same modulus and opposite arguments (except on the real axis).
          </Note>
        </div>
        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-3">
          <svg viewBox="0 0 340 270" className="h-auto w-full" role="img" aria-label="Argand plane plotting a complex number and its conjugate">
            <rect x="8" y="8" width="324" height="254" rx="16" fill="#fff" stroke="#ebe5da" />
            {[-5,-4,-3,-2,-1,1,2,3,4,5].map((n) => (
              <g key={n}>
                <line x1={170+n*22} y1="22" x2={170+n*22} y2="238" stroke="#f0ece5" />
                <line x1="62" y1={130+n*22} x2="278" y2={130+n*22} stroke="#f0ece5" />
              </g>
            ))}
            <line x1="48" y1="130" x2="292" y2="130" stroke="#8e8a80" strokeWidth="1.5" />
            <line x1="170" y1="244" x2="170" y2="20" stroke="#8e8a80" strokeWidth="1.5" />
            <text x="296" y="125" fontSize="10" fill="#6e6b63">Re</text>
            <text x="178" y="24" fontSize="10" fill="#6e6b63">Im</text>
            <line x1="170" y1="130" x2={px} y2={py} stroke="#7a6a94" strokeWidth="2.8" />
            <line x1="170" y1="130" x2={cx} y2={cy} stroke="#7a9a78" strokeWidth="2" strokeDasharray="5 4" />
            <circle cx={px} cy={py} r="6.5" fill="#7a6a94" stroke="#fff" strokeWidth="2" />
            <circle cx={cx} cy={cy} r="5.5" fill="#7a9a78" stroke="#fff" strokeWidth="2" />
            <text x={Math.min(286,Math.max(54,px+8))} y={Math.max(34,Math.min(232,py-9))} fontSize="10" fill="#5d4e78">z</text>
            <text x={Math.min(286,Math.max(54,cx+8))} y={Math.max(34,Math.min(232,cy+14))} fontSize="10" fill="#547451">z̄</text>
            <text x="20" y="250" fontSize="9" fill="#77776f">Solid: z · Dashed: conjugate</text>
          </svg>
          <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-[#6f6f67]">
            <span>z argument: {fmt(argument)}°</span>
            <span>Conjugate argument: {fmt(conjugateArgument)}°</span>
          </div>
        </div>
      </div>
    </SimCard>
  );
}
