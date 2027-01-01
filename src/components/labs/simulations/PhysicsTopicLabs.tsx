"use client";

import { useState } from "react";
import { Control, FormulaBox, Note, SimCard, Stat } from "./SimUI";

const accent = "#5b6f8f";
const fmt = (value: number, digits = 2) => Number.isFinite(value) ? value.toFixed(digits) : "—";

export function CircularMotionLab() {
  const [mass, setMass] = useState(1.5);
  const [speed, setSpeed] = useState(6);
  const [radius, setRadius] = useState(3);
  const [leftForce, setLeftForce] = useState(80);
  const [leftDistance, setLeftDistance] = useState(0.4);
  const [rightForce, setRightForce] = useState(40);
  const [rightDistance, setRightDistance] = useState(0.8);
  const acceleration = speed * speed / radius;
  const centripetalForce = mass * acceleration;
  const period = 2 * Math.PI * radius / speed;
  const clockwise = leftForce * leftDistance;
  const anticlockwise = rightForce * rightDistance;
  const netMoment = anticlockwise - clockwise;

  return (
    <SimCard title="Circular motion and moments explorer" subtitle="Explore the inward resultant needed for circular motion, then compare clockwise and anticlockwise moments in a simplified beam model." accent={accent}>
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="space-y-3">
          <Control label="Mass" value={mass} display={mass.toFixed(1) + " kg"} min={0.5} max={10} step={0.5} onChange={setMass} accent={accent} />
          <Control label="Tangential speed" value={speed} display={speed.toFixed(1) + " m/s"} min={1} max={20} step={0.5} onChange={setSpeed} accent={accent} />
          <Control label="Orbit radius" value={radius} display={radius.toFixed(1) + " m"} min={0.5} max={10} step={0.5} onChange={setRadius} accent={accent} />
          <FormulaBox>
            a_c = v²/r = {fmt(acceleration)} m/s²
            <br />
            F_c = mv²/r = {fmt(centripetalForce)} N
            <br />
            T = 2πr/v = {fmt(period)} s
          </FormulaBox>
        </div>
        <div className="space-y-3">
          <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-3">
            <svg viewBox="0 0 340 220" className="h-auto w-full" role="img" aria-label="Circular path showing inward centripetal acceleration">
              <rect x="8" y="8" width="324" height="204" rx="16" fill="#fff" stroke="#ebe5da" />
              <circle cx="170" cy="105" r="76" fill="#f5f3ee" stroke="#9aa6b5" strokeWidth="2" strokeDasharray="5 5" />
              <circle cx="170" cy="105" r="5" fill="#9b8050" />
              <circle cx="246" cy="105" r="10" fill="#5b6f8f" stroke="#fff" strokeWidth="3" />
              <line x1="246" y1="105" x2="170" y2="105" stroke="#b9755f" strokeWidth="3" />
              <polygon points="178,99 166,105 178,111" fill="#b9755f" />
              <text x="180" y="94" fontSize="9" fill="#8b7048">Centre</text>
              <text x="170" y="193" textAnchor="middle" fontSize="10" fill="#6d6d65">Acceleration points towards the centre</text>
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Centripetal force" value={fmt(centripetalForce) + " N"} accent={accent} />
            <Stat label="Period" value={fmt(period) + " s"} accent={accent} />
          </div>
        </div>
      </div>
      <div className="mt-6 border-t border-[#eee9df] pt-5">
        <h4 className="text-sm font-semibold text-[#41443e]">Moment balance bench</h4>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <Control label="Clockwise force" value={leftForce} display={leftForce + " N"} min={0} max={200} step={5} onChange={setLeftForce} accent={accent} />
            <Control label="Perpendicular distance" value={leftDistance} display={leftDistance.toFixed(2) + " m"} min={0.1} max={1.5} step={0.05} onChange={setLeftDistance} accent={accent} />
          </div>
          <div className="space-y-3">
            <Control label="Anticlockwise force" value={rightForce} display={rightForce + " N"} min={0} max={200} step={5} onChange={setRightForce} accent={accent} />
            <Control label="Perpendicular distance" value={rightDistance} display={rightDistance.toFixed(2) + " m"} min={0.1} max={1.5} step={0.05} onChange={setRightDistance} accent={accent} />
          </div>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Stat label="Clockwise moment" value={fmt(clockwise) + " N m"} accent={accent} />
          <Stat label="Anticlockwise moment" value={fmt(anticlockwise) + " N m"} accent={accent} />
          <Stat label="Net moment" value={fmt(netMoment) + " N m"} accent={accent} />
        </div>
        <Note tone={Math.abs(netMoment) < 0.01 ? "sage" : "gold"}>
          {Math.abs(netMoment) < 0.01 ? "The moments balance. Rotational equilibrium is satisfied." : netMoment > 0 ? "The anticlockwise moment is larger; the beam tends to rotate anticlockwise." : "The clockwise moment is larger; the beam tends to rotate clockwise."}
        </Note>
      </div>
    </SimCard>
  );
}

export function ShmWaveLab() {
  const [amplitude, setAmplitude] = useState(1);
  const [frequency, setFrequency] = useState(1.5);
  const [phase, setPhase] = useState(35);
  const [pathDifference, setPathDifference] = useState(0.5);
  const omega = 2 * Math.PI * frequency;
  const theta = phase * Math.PI / 180;
  const displacement = amplitude * Math.cos(theta);
  const velocity = -amplitude * omega * Math.sin(theta);
  const acceleration = -omega * omega * displacement;
  const phaseDifference = 2 * Math.PI * pathDifference;
  const signedResultantFactor = Math.cos(phaseDifference / 2);
  const resultantAmplitude = 2 * Math.abs(signedResultantFactor);
  const wavePath = (shift: number, scale = 1) => Array.from({ length: 81 }, (_, index) => {
    const x = index / 80;
    const y = 72 - 28 * scale * Math.sin(4 * Math.PI * x - shift);
    return (index === 0 ? "M" : "L") + (24 + x * 292).toFixed(1) + "," + y.toFixed(1);
  }).join(" ");

  return (
    <SimCard title="SHM and wave interference lab" subtitle="Change oscillator amplitude, frequency and phase, then compare two coherent waves as path difference changes." accent={accent}>
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <Control label="Amplitude" value={amplitude} display={amplitude.toFixed(1) + " m"} min={0.2} max={2} step={0.1} onChange={setAmplitude} accent={accent} />
          <Control label="Frequency" value={frequency} display={frequency.toFixed(1) + " Hz"} min={0.2} max={5} step={0.1} onChange={setFrequency} accent={accent} />
          <Control label="Oscillation phase" value={phase} display={phase + "°"} min={0} max={360} step={5} onChange={setPhase} accent={accent} />
          <FormulaBox>
            ω = 2πf = {fmt(omega)} rad/s
            <br />
            x = A cos θ = {fmt(displacement)} m
            <br />
            v = −Aω sin θ = {fmt(velocity)} m/s
            <br />
            a = −ω²x = {fmt(acceleration)} m/s²
          </FormulaBox>
        </div>
        <div className="space-y-3">
          <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-3">
            <svg viewBox="0 0 340 150" className="h-auto w-full" role="img" aria-label="Oscillator displacement from equilibrium">
              <rect x="8" y="8" width="324" height="134" rx="16" fill="#fff" stroke="#ebe5da" />
              <line x1="24" y1="75" x2="316" y2="75" stroke="#c8c1b4" />
              <line x1="170" y1="24" x2="170" y2="124" stroke="#e5dfd4" strokeDasharray="4 4" />
              <circle cx={170 + displacement * 48} cy="75" r="9" fill="#5b6f8f" stroke="#fff" strokeWidth="2" />
              <text x="24" y="132" fontSize="9" fill="#77776f">−A</text>
              <text x="316" y="132" textAnchor="end" fontSize="9" fill="#77776f">+A</text>
              <text x="170" y="20" textAnchor="middle" fontSize="9" fill="#77776f">Equilibrium</text>
            </svg>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <Stat label="Displacement" value={fmt(displacement) + " m"} accent={accent} />
            <Stat label="Velocity" value={fmt(velocity) + " m/s"} accent={accent} />
            <Stat label="Acceleration" value={fmt(acceleration) + " m/s²"} accent={accent} />
          </div>
        </div>
      </div>
      <div className="mt-6 border-t border-[#eee9df] pt-5">
        <h4 className="text-sm font-semibold text-[#41443e]">Two-wave interference</h4>
        <Control label="Path difference" value={pathDifference} display={pathDifference.toFixed(2) + " wavelengths"} min={0} max={1} step={0.05} onChange={setPathDifference} accent={accent} />
        <div className="mt-3 rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-3">
          <svg viewBox="0 0 340 150" className="h-auto w-full" role="img" aria-label="Two coherent waves and their resultant">
            <rect x="8" y="8" width="324" height="134" rx="16" fill="#fff" stroke="#ebe5da" />
            <line x1="24" y1="75" x2="316" y2="75" stroke="#c8c1b4" />
            <path d={wavePath(0)} fill="none" stroke="#5b6f8f" strokeWidth="1.8" />
            <path d={wavePath(phaseDifference)} fill="none" stroke="#7a9a78" strokeWidth="1.8" />
            <path d={wavePath(phaseDifference / 2, signedResultantFactor)} fill="none" stroke="#b9755f" strokeWidth="2.6" />
            <text x="24" y="132" fontSize="9" fill="#5b6f8f">Wave 1</text>
            <text x="104" y="132" fontSize="9" fill="#7a9a78">Wave 2</text>
            <text x="190" y="132" fontSize="9" fill="#b9755f">Resultant</text>
          </svg>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Stat label="Phase difference" value={fmt(phaseDifference * 180 / Math.PI, 0) + "°"} accent={accent} />
          <Stat label="Resultant amplitude" value={fmt(resultantAmplitude, 2)} accent={accent} />
        </div>
        <Note tone="sage">
          {resultantAmplitude > 1.99 ? "Constructive interference: the waves arrive in phase." : resultantAmplitude < 0.01 ? "Destructive interference: the waves arrive in antiphase." : "Partial interference: the phase difference produces an intermediate resultant amplitude."}
        </Note>
      </div>
    </SimCard>
  );
}
