"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  Rocket,
  Zap,
  Waves,
  Sun,
  Thermometer,
  Magnet,
  Gauge,
  Scale,
  type LucideIcon,
} from "lucide-react";
import { SIMULATION_CATALOG } from "@/data/labs/simulationCatalog";
import SimulationWorkbench, {
  type SimulationItem,
  type SimulationSelectionProps,
} from "../SimulationWorkbench";
import { Control, FormulaBox, Note, SelectControl, SimCard, Stat } from "./SimUI";
import { CircularMotionLab, ShmWaveLab } from "./PhysicsTopicLabs";
import {
  CollisionsLab,
  EnergyLab,
  ForcesLab,
  LensMirrorLab,
  OhmLawLab,
  UnitsLab,
} from "./PhysicsExtraLabs";

const accent = "#5b6f8f";

function ProjectileLab() {
  const [speed, setSpeed] = useState(24);
  const [angle, setAngle] = useState(35);
  const [gravity, setGravity] = useState(9.8);
  const [running, setRunning] = useState(false);
  const [time, setTime] = useState(0);
  const timeRef = useRef(0);

  const theta = (angle * Math.PI) / 180;
  const ux = speed * Math.cos(theta);
  const uy = speed * Math.sin(theta);
  const flightTime = Math.max(0.1, (2 * uy) / gravity);
  const range = ux * flightTime;
  const maxHeight = (uy * uy) / (2 * gravity);

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      const next = Math.min(flightTime, timeRef.current + dt * 0.8);
      timeRef.current = next;
      setTime(next);
      if (next >= flightTime) {
        setRunning(false);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, flightTime]);

  function updateParameter(setter: (value: number) => void, value: number) {
    setter(value);
    timeRef.current = 0;
    setTime(0);
    setRunning(false);
  }

  const path = useMemo(() => {
    const points = 46;
    const list: string[] = [];
    for (let i = 0; i <= points; i += 1) {
      const t = (i / points) * flightTime;
      const x = ux * t;
      const y = uy * t - 0.5 * gravity * t * t;
      const px = 28 + (x / Math.max(1, range)) * 300;
      const py = 196 - (Math.max(0, y) / Math.max(1, maxHeight)) * 142;
      list.push(`${i === 0 ? "M" : "L"}${px.toFixed(1)},${py.toFixed(1)}`);
    }
    return list.join(" ");
  }, [flightTime, gravity, maxHeight, range, ux, uy]);

  const currentX = ux * time;
  const currentY = Math.max(0, uy * time - 0.5 * gravity * time * time);
  const ballX = 28 + (currentX / Math.max(1, range)) * 300;
  const ballY = 196 - (currentY / Math.max(1, maxHeight)) * 142;
  const vxNow = ux;
  const vyNow = uy - gravity * time;

  return (
    <SimCard
      title="Projectile motion lab"
      subtitle="Launch a projectile and explore how speed, angle and gravity determine the trajectory. Horizontal and vertical motions are independent; air resistance is ignored in this model."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <Control label="Launch speed" value={speed} display={`${speed} m/s`} min={5} max={40} onChange={(v) => updateParameter(setSpeed, v)} accent={accent} />
          <Control label="Launch angle" value={angle} display={`${angle}°`} min={10} max={80} onChange={(v) => updateParameter(setAngle, v)} accent={accent} />
          <SelectControl
            label="Gravity"
            value={String(gravity)}
            onChange={(value) => updateParameter(setGravity, Number(value))}
            options={[
              { value: "9.8", label: "Earth · 9.8 m/s²" },
              { value: "3.7", label: "Mars · 3.7 m/s²" },
              { value: "1.6", label: "Moon · 1.6 m/s²" },
              { value: "12", label: "Heavy planet · 12 m/s²" },
            ]}
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                if (time >= flightTime) {
                  timeRef.current = 0;
                  setTime(0);
                }
                setRunning((value) => !value);
              }}
              className="rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
              style={{ backgroundColor: accent }}
            >
              {running ? "Pause flight" : time > 0 && time < flightTime ? "Resume flight" : "Launch projectile"}
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                timeRef.current = 0;
                setTime(0);
              }}
              className="rounded-xl border border-[#e3ded3] bg-white px-4 py-2.5 text-xs font-semibold text-[#55564f]"
            >
              Reset
            </button>
          </div>
          <FormulaBox>
            uₓ = u cos θ = {ux.toFixed(1)} m/s · u_y = u sin θ = {uy.toFixed(1)} m/s
          </FormulaBox>
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          <svg viewBox="0 0 360 230" className="h-auto w-full" role="img" aria-label="Projectile trajectory graph">
            <rect x="8" y="8" width="344" height="214" rx="16" fill="#ffffff" stroke="#ebe5da" />
            {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
              const y = 196 - tick * 142;
              return <line key={tick} x1="28" x2="328" y1={y} y2={y} stroke="#f0ebe2" strokeDasharray="3 4" />;
            })}
            <line x1="28" y1="196" x2="328" y2="196" stroke="#bdb7aa" strokeWidth="1.5" />
            <line x1="628" y1="196" x2="328" y2="196" stroke="none" />
            <path d={path} fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
            <circle cx={ballX} cy={ballY} r="7" fill="#242722" stroke="#ffffff" strokeWidth="2.5" />
            <line x1={ballX} y1={ballY} x2={ballX + (vxNow / Math.max(1, speed)) * 34} y2={ballY} stroke="#5f7c5d" strokeWidth="2" />
            <line x1={ballX} y1={ballY} x2={ballX} y2={ballY - (vyNow / Math.max(1, speed)) * 34} stroke="#b9755f" strokeWidth="2" />
            <text x="28" y="218" fontSize="9" fill="#8a887f">Range: {range.toFixed(1)} m</text>
            <text x="328" y="218" textAnchor="end" fontSize="9" fill="#8a887f">Max height: {maxHeight.toFixed(1)} m</text>
          </svg>

          <div className="mt-4 grid gap-3 sm:grid-cols-4">
            <Stat label="Time of flight" value={`${flightTime.toFixed(2)} s`} accent={accent} />
            <Stat label="Range" value={`${range.toFixed(1)} m`} accent={accent} />
            <Stat label="Max height" value={`${maxHeight.toFixed(1)} m`} accent={accent} />
            <Stat label="Current speed" value={`${Math.hypot(vxNow, vyNow).toFixed(1)} m/s`} accent={accent} />
          </div>
          <p className="mt-3 text-xs leading-6 text-[#6d6d65]">
            Current components at t = {time.toFixed(2)} s: vₓ = {vxNow.toFixed(1)} m/s (constant), v_y ={" "}
            {vyNow.toFixed(1)} m/s. Notice that at maximum height v_y = 0 while vₓ continues unchanged.
          </p>
        </div>
      </div>
    </SimCard>
  );
}

function CircuitLab() {
  const [voltage, setVoltage] = useState(12);
  const [r1, setR1] = useState(6);
  const [r2, setR2] = useState(12);
  const [mode, setMode] = useState<"series" | "parallel">("series");

  const series = mode === "series";
  const totalResistance = series ? r1 + r2 : (r1 * r2) / (r1 + r2);
  const totalCurrent = voltage / totalResistance;
  const totalPower = voltage * totalCurrent;
  const v1 = series ? totalCurrent * r1 : voltage;
  const v2 = series ? totalCurrent * r2 : voltage;
  const i1 = series ? totalCurrent : voltage / r1;
  const i2 = series ? totalCurrent : voltage / r2;
  const glow = Math.min(1, totalPower / 72);

  return (
    <SimCard
      title="Electric circuit lab"
      subtitle="Adjust supply voltage and two resistors in series or parallel. Observe equivalent resistance, branch currents, power and lamp brightness using Ohm's law."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <Control label="Supply voltage" value={voltage} display={`${voltage} V`} min={2} max={24} onChange={setVoltage} accent={accent} />
          <Control label="Resistor R₁" value={r1} display={`${r1} Ω`} min={2} max={40} onChange={setR1} accent={accent} />
          <Control label="Resistor R₂" value={r2} display={`${r2} Ω`} min={2} max={40} onChange={setR2} accent={accent} />
          <SelectControl
            label="Circuit arrangement"
            value={mode}
            onChange={(value) => setMode(value as "series" | "parallel")}
            options={[
              { value: "series", label: "Series · one path" },
              { value: "parallel", label: "Parallel · two branches" },
            ]}
          />
          <FormulaBox>
            {series ? "R_total = R₁ + R₂" : "1/R_total = 1/R₁ + 1/R₂"} = {totalResistance.toFixed(2)} Ω
          </FormulaBox>
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          <svg viewBox="0 0 360 220" className="h-auto w-full" role="img" aria-label="Circuit diagram">
            <rect x="8" y="8" width="344" height="204" rx="16" fill="#ffffff" stroke="#ebe5da" />
            <g fill="none" stroke="#4b5563" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M55 110 H92 M55 110 H56" />
              <path d="M55 72 V148" />
              <path d="M43 88 H67 M43 100 H67 M50 124 H60 M50 136 H60" />
              <path d="M55 72 H295 V110" />
              <path d="M55 148 H295 V110" />
              {series ? (
                <>
                  <rect x="135" y="58" width="74" height="28" rx="6" fill="#f6f2e8" />
                  <text x="172" y="76" textAnchor="middle" fontSize="11" fill="#55564f" fontWeight="700">R₁ = {r1} Ω</text>
                  <rect x="225" y="58" width="74" height="28" rx="6" fill="#f6f2e8" />
                  <text x="262" y="76" textAnchor="middle" fontSize="11" fill="#55564f" fontWeight="700">R₂ = {r2} Ω</text>
                </>
              ) : (
                <>
                  <path d="M170 72 V98 M170 122 V148" />
                  <rect x="135" y="94" width="74" height="28" rx="6" fill="#f6f2e8" />
                  <text x="172" y="112" textAnchor="middle" fontSize="11" fill="#55564f" fontWeight="700">R₁ = {r1} Ω</text>
                  <path d="M250 72 V98 M250 122 V148" />
                  <rect x="215" y="94" width="74" height="28" rx="6" fill="#f6f2e8" />
                  <text x="252" y="112" textAnchor="middle" fontSize="11" fill="#55564f" fontWeight="700">R₂ = {r2} Ω</text>
                </>
              )}
              <path d="M295 72 V148" />
              <circle cx="295" cy="110" r="19" fill="#fdf6e3" />
              <circle cx="295" cy="110" r="11" fill="#e8c97d" opacity={0.2 + glow * 0.8} />
              <path d="M283 98 L307 122 M307 98 L283 122" stroke="#b59b63" strokeWidth="1.8" />
            </g>
            <text x="55" y="168" textAnchor="middle" fontSize="9" fill="#7d7a70">DC supply</text>
            <text x="55" y="181" textAnchor="middle" fontSize="10" fill="#55564f" fontWeight="700">{voltage} V</text>
            <text x="172" y="192" textAnchor="middle" fontSize="10" fill={accent} fontWeight="700">
              Lamp brightness {Math.round(glow * 100)}%
            </text>
            <text x="172" y="207" textAnchor="middle" fontSize="9" fill="#8a887f">
              {series ? `Series current = ${totalCurrent.toFixed(2)} A` : `Total current = ${totalCurrent.toFixed(2)} A`}
            </text>
          </svg>

          <div className="mt-4 grid gap-3 sm:grid-cols-4">
            <Stat label="Total R" value={`${totalResistance.toFixed(2)} Ω`} accent={accent} />
            <Stat label="Total I" value={`${totalCurrent.toFixed(2)} A`} accent={accent} />
            <Stat label="Total power" value={`${totalPower.toFixed(1)} W`} accent={accent} />
            <Stat label="Branch currents" value={`${i1.toFixed(2)} A · ${i2.toFixed(2)} A`} accent={accent} />
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#ebe5da] bg-white p-3 text-xs leading-6 text-[#62635c]">
              <strong>R₁:</strong> {v1.toFixed(1)} V × {i1.toFixed(2)} A = {(v1 * i1).toFixed(1)} W
            </div>
            <div className="rounded-xl border border-[#ebe5da] bg-white p-3 text-xs leading-6 text-[#62635c]">
              <strong>R₂:</strong> {v2.toFixed(1)} V × {i2.toFixed(2)} A = {(v2 * i2).toFixed(1)} W
            </div>
          </div>
          <p className="mt-3 text-xs leading-6 text-[#6d6d65]">
            {series
              ? `In series, the same ${totalCurrent.toFixed(2)} A flows through both resistors and the voltages add: ${v1.toFixed(1)} V + ${v2.toFixed(1)} V = ${voltage} V.`
              : `In parallel, both branches have the full ${voltage} V across them, and branch currents add: ${i1.toFixed(2)} A + ${i2.toFixed(2)} A = ${totalCurrent.toFixed(2)} A.`}
          </p>
        </div>
      </div>
    </SimCard>
  );
}

function WaveLab() {
  const [frequency, setFrequency] = useState(1.5);
  const [wavelength, setWavelength] = useState(2);
  const [amplitude, setAmplitude] = useState(1);
  const [phase, setPhase] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionPreference = (event: MediaQueryListEvent) => {
      if (event.matches) setIsPlaying(false);
    };
    motionPreference.addEventListener("change", handleMotionPreference);
    return () => motionPreference.removeEventListener("change", handleMotionPreference);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      // Advance by the fraction of a cycle elapsed in 50 ms.
      setPhase((value) => (value + 18 * frequency) % 360);
    }, 50);
    return () => window.clearInterval(interval);
  }, [frequency, isPlaying]);

  const speed = frequency * wavelength;
  const period = 1 / frequency;

  const points = useMemo(() => {
    const list: string[] = [];
    // Longer wavelengths produce fewer visible cycles across the graph.
    const pixelsPerWave = 76 * wavelength;
    const k = (Math.PI * 2) / pixelsPerWave;
    const ampPx = amplitude * 34;
    for (let x = 20; x <= 340; x += 2) {
      const y = 98 + ampPx * Math.sin(k * x - (phase * Math.PI) / 180);
      list.push(`${x === 20 ? "M" : "L"}${x},${y.toFixed(1)}`);
    }
    return list.join(" ");
  }, [amplitude, phase, wavelength]);

  return (
    <SimCard
      title="Wave generator"
      subtitle="Change frequency, wavelength and amplitude to see a travelling wave. The wave equation connects speed, frequency and wavelength."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <Control label="Frequency" value={frequency} display={`${frequency.toFixed(1)} Hz`} min={0.5} max={5} step={0.1} onChange={setFrequency} accent={accent} />
          <Control label="Wavelength" value={wavelength} display={`${wavelength.toFixed(1)} m`} min={0.5} max={4} step={0.1} onChange={setWavelength} accent={accent} />
          <Control label="Amplitude" value={amplitude} display={`${amplitude.toFixed(1)}`} min={0.2} max={1.5} step={0.1} onChange={setAmplitude} accent={accent} />
          <FormulaBox>v = f λ = {frequency.toFixed(1)} × {wavelength.toFixed(1)} = {speed.toFixed(2)} m/s</FormulaBox>
          <button
            type="button"
            onClick={() => setIsPlaying((playing) => !playing)}
            aria-pressed={isPlaying}
            className="rounded-xl border border-[#e3ded3] bg-white px-4 py-2.5 text-xs font-semibold text-[#55564f] transition hover:bg-[#f7f4ed] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b6f8f]"
          >
            {isPlaying ? "Pause wave motion" : "Play wave motion"}
          </button>
          <p className="text-xs leading-5 text-[#77766e]">
            The animation starts paused so you can inspect the model before choosing to play it. A reduced-motion preference also pauses it when enabled.
          </p>
        </div>

        <div className="rounded-2xl border border-[#29364a] bg-[#111d30] p-4">
          <svg viewBox="0 0 360 196" className="h-auto w-full" role="img" aria-label="Animated wave">
            {[0, 1, 2].map((line) => (
              <line key={line} x1="20" x2="340" y1={64 + line * 34} y2={64 + line * 34} stroke="#273a50" strokeDasharray="3 5" />
            ))}
            <line x1="20" x2="340" y1="98" y2="98" stroke="#31465f" />
            <path d={points} fill="none" stroke="#8fb3d9" strokeWidth="3" strokeLinecap="round" />
            <line x1="20" x2="96" y1="168" y2="168" stroke="#c7b48d" strokeWidth="1.5" markerEnd="url(#waveArrow)" markerStart="url(#waveArrowStart)" />
            <text x="58" y="184" textAnchor="middle" fontSize="9" fill="#c7b48d">one wavelength λ</text>
            <text x="330" y="24" textAnchor="end" fontSize="10" fill="#9fb6cf">
              period T = {period.toFixed(2)} s
            </text>
            <text x="20" y="24" fontSize="10" fill="#9fb6cf">
              v = {speed.toFixed(2)} m/s
            </text>
          </svg>

          <div className="mt-4 grid gap-3 sm:grid-cols-4">
            <Stat label="Frequency" value={`${frequency.toFixed(1)} Hz`} accent="#8fb3d9" />
            <Stat label="Wavelength" value={`${wavelength.toFixed(1)} m`} accent="#8fb3d9" />
            <Stat label="Wave speed" value={`${speed.toFixed(2)} m/s`} accent="#8fb3d9" />
            <Stat label="Period" value={`${period.toFixed(2)} s`} accent="#8fb3d9" />
          </div>
          <p className="mt-3 text-xs leading-6 text-slate-400">
            Increasing frequency with wavelength fixed increases wave speed. The amplitude affects the wave&apos;s energy, not its speed. The graph shows a transverse displacement-shaped representation; sound is a longitudinal wave, but its compressions and rarefactions can be represented similarly.
          </p>
        </div>
      </div>
    </SimCard>
  );
}

function OpticsLab() {
  const [incident, setIncident] = useState(35);
  const [n1, setN1] = useState(1.0);
  const [n2, setN2] = useState(1.5);

  const theta1 = (incident * Math.PI) / 180;
  const sinTheta2 = (n1 * Math.sin(theta1)) / n2;
  const totalInternalReflection = sinTheta2 > 1;
  const theta2 = totalInternalReflection ? NaN : Math.asin(sinTheta2);
  const criticalAngle =
    n1 > n2 ? Math.asin(n2 / n1) * (180 / Math.PI) : null;

  const originX = 180;
  const originY = 110;
  const incidentLength = 118;
  const startX = originX - Math.sin(theta1) * incidentLength;
  const startY = originY - Math.cos(theta1) * incidentLength;

  const reflectedEndX = originX + Math.sin(theta1) * 92;
  const reflectedEndY = originY - Math.cos(theta1) * 92;

  let refractedEndX = originX;
  let refractedEndY = originY;
  if (!totalInternalReflection) {
    const theta2Display = Math.min(Math.PI / 2, theta2);
    refractedEndX = originX + Math.sin(theta2Display) * 110;
    refractedEndY = originY + Math.cos(theta2Display) * 110;
  }

  const degree = (radians: number) => (radians * 180) / Math.PI;

  return (
    <SimCard
      title="Refraction and Snell's law"
      subtitle="Send a light ray from one transparent medium into another. Change the incident angle and refractive indices to observe bending towards or away from the normal, and total internal reflection."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <Control label="Angle of incidence" value={incident} display={`${incident}°`} min={0} max={85} onChange={setIncident} accent={accent} />
          <SelectControl
            label="Medium 1 (incident side)"
            value={String(n1)}
            onChange={(value) => setN1(Number(value))}
            options={[
              { value: "1", label: "Air · n = 1.00" },
              { value: "1.33", label: "Water · n = 1.33" },
              { value: "1.5", label: "Glass · n = 1.50" },
              { value: "2.42", label: "Diamond · n = 2.42" },
            ]}
          />
          <SelectControl
            label="Medium 2 (refracted side)"
            value={String(n2)}
            onChange={(value) => setN2(Number(value))}
            options={[
              { value: "1", label: "Air · n = 1.00" },
              { value: "1.33", label: "Water · n = 1.33" },
              { value: "1.5", label: "Glass · n = 1.50" },
              { value: "2.42", label: "Diamond · n = 2.42" },
            ]}
          />
          <FormulaBox>
            n₁ sin θ₁ = n₂ sin θ₂
          </FormulaBox>
          {criticalAngle !== null && (
            <Note tone="gold">
              Critical angle for this boundary: {criticalAngle.toFixed(1)}°. Beyond it, total internal reflection occurs.
            </Note>
          )}
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          <svg viewBox="0 0 360 240" className="h-auto w-full" role="img" aria-label="Ray diagram of refraction">
            <rect x="8" y="8" width="344" height="100" rx="12" fill="#f4f8fb" />
            <rect x="8" y="110" width="344" height="122" rx="12" fill="#eaf0f7" />
            <line x1="8" x2="352" y1="110" y2="110" stroke="#9aa8b8" strokeWidth="2.5" />
            <line x1={originX} y1="24" x2={originX} y2="218" stroke="#b8b2a5" strokeDasharray="5 5" />
            <text x="20" y="30" fontSize="10" fill="#6d7b8b" fontWeight="600">n₁ = {n1}</text>
            <text x="20" y="226" fontSize="10" fill="#6d7b8b" fontWeight="600">n₂ = {n2}</text>

            {/* Incident ray */}
            <line x1={startX} y1={startY} x2={originX} y2={originY} stroke="#b9755f" strokeWidth="2.5" markerEnd="url(#rayArrow)" />
            {/* Reflected ray */}
            <line x1={originX} y1={originY} x2={reflectedEndX} y2={reflectedEndY} stroke="#b9755f" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.5" />
            {/* Refracted ray */}
            {!totalInternalReflection ? (
              <line x1={originX} y1={originY} x2={refractedEndX} y2={refractedEndY} stroke={accent} strokeWidth="2.5" markerEnd="url(#rayArrowBlue)" />
            ) : (
              <line x1={originX} y1={originY} x2={originX + Math.sin(theta1) * 108} y2={originY + Math.cos(theta1) * 108} stroke={accent} strokeWidth="2.5" markerEnd="url(#rayArrowBlue)" />
            )}
            <circle cx={originX} cy={originY} r="3.5" fill="#242722" />
            <text x="192" y="62" fontSize="10" fill="#8a5a48">θ₁ = {incident}°</text>
            {!totalInternalReflection ? (
              <text x="192" y="170" fontSize="10" fill={accent}>
                θ₂ = {degree(theta2).toFixed(1)}°
              </text>
            ) : (
              <text x="192" y="170" fontSize="10" fill="#b9755f" fontWeight="700">
                Total internal reflection
              </text>
            )}
            <defs>
              <marker id="rayArrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#b9755f" />
              </marker>
              <marker id="rayArrowBlue" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill={accent} />
              </marker>
              <marker id="waveArrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#c7b48d" />
              </marker>
              <marker id="waveArrowStart" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                <path d="M8,0 L0,4 L8,8 Z" fill="#c7b48d" />
              </marker>
            </defs>
          </svg>

          <div className="mt-4 grid gap-3 sm:grid-cols-4">
            <Stat label="Incident angle" value={`${incident}°`} accent={accent} />
            <Stat
              label="Refracted angle"
              value={totalInternalReflection ? "None (TIR)" : `${degree(theta2).toFixed(1)}°`}
              accent={accent}
            />
            <Stat label="Critical angle" value={criticalAngle === null ? "None" : `${criticalAngle.toFixed(1)}°`} accent={accent} />
            <Stat label="Speed in medium 2" value={`${((3e8 / n2) / 1e8).toFixed(2)} × 10⁸ m/s`} accent={accent} />
          </div>
          <p className="mt-3 text-xs leading-6 text-[#6d6d65]">
            {totalInternalReflection
              ? "The angle would exceed 90° in the second medium, so no refraction occurs; all light reflects back inside the denser medium."
              : n2 > n1
                ? "Entering a denser medium (higher n), light slows down and bends towards the normal (θ₂ < θ₁)."
                : n2 < n1
                  ? "Entering a less dense medium (lower n), light speeds up and bends away from the normal (θ₂ > θ₁)."
                  : "The refractive indices are equal, so the ray continues straight without bending."}
          </p>
        </div>
      </div>
    </SimCard>
  );
}

function ThermalLab() {
  const [substance, setSubstance] = useState("water");
  const [mass, setMass] = useState(2);
  const [deltaT, setDeltaT] = useState(40);
  const [power, setPower] = useState(800);

  const substances = [
    { id: "water", name: "Water", c: 4200, color: "#6b9bb0" },
    { id: "aluminium", name: "Aluminium", c: 900, color: "#9aa1a8" },
    { id: "iron", name: "Iron", c: 450, color: "#8a7f78" },
    { id: "oil", name: "Cooking oil", c: 2000, color: "#c7a25f" },
  ];
  const selected = substances.find((item) => item.id === substance) ?? substances[0];
  const energy = mass * selected.c * deltaT;
  const timeSeconds = energy / power;

  return (
    <SimCard
      title="Specific heat capacity lab"
      subtitle="Heat a chosen mass of a substance and observe how much energy is needed. Compare materials with different specific heat capacities and calculate heating time at a given power."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <SelectControl
            label="Substance"
            value={substance}
            onChange={setSubstance}
            options={substances.map((item) => ({
              value: item.id,
              label: `${item.name} · c = ${item.c} J/kg°C`,
            }))}
          />
          <Control label="Mass" value={mass} display={`${mass.toFixed(1)} kg`} min={0.2} max={5} step={0.1} onChange={setMass} accent={accent} />
          <Control label="Temperature rise ΔT" value={deltaT} display={`${deltaT}°C`} min={5} max={80} step={1} onChange={setDeltaT} accent={accent} />
          <Control label="Heater power" value={power} display={`${power} W`} min={100} max={2000} step={50} onChange={setPower} accent={accent} />
          <FormulaBox>
            Q = m c ΔT = {mass.toFixed(1)} × {selected.c} × {deltaT} = {(energy / 1000).toFixed(1)} kJ
          </FormulaBox>
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          <svg viewBox="0 0 360 220" className="h-auto w-full" role="img" aria-label="Heating experiment diagram">
            <rect x="8" y="8" width="344" height="204" rx="16" fill="#ffffff" stroke="#ebe5da" />
            {/* Beaker */}
            <path d="M112 54 H226 V164 Q226 184 206 184 H132 Q112 184 112 164 Z" fill="#f8fbfc" stroke="#9db9bf" strokeWidth="2.5" />
            <path d="M112 98 H226 V164 Q226 184 206 184 H132 Q112 184 112 164 Z" fill={selected.color} opacity="0.35" />
            {/* Heater coil */}
            <path d="M142 178 Q152 168 162 178 Q172 168 182 178 Q192 168 202 178" fill="none" stroke="#b9755f" strokeWidth="3" strokeLinecap="round" />
            <path d="M172 182 V200" stroke="#8a8f95" strokeWidth="3" />
            {/* Thermometer */}
            <rect x="246" y="44" width="14" height="128" rx="7" fill="#f3f5f6" stroke="#b9c4c7" />
            <circle cx="253" cy="176" r="14" fill="#b9755f" />
            <rect
              x="250"
              y={164 - (deltaT / 80) * 104}
              width="6"
              height={(deltaT / 80) * 104 + 6}
              rx="3"
              fill="#b9755f"
            />
            <text x="253" y="36" textAnchor="middle" fontSize="10" fill="#7d7a70" fontWeight="700">
              +{deltaT}°C
            </text>
            {/* Energy bar */}
            <rect x="282" y="60" width="16" height="120" rx="8" fill="#f0ebe2" />
            <rect
              x="282"
              y={180 - Math.min(120, (energy / 1000 / 1680) * 120)}
              width="16"
              height={Math.min(120, (energy / 1000 / 1680) * 120)}
              rx="8"
              fill={accent}
            />
            <text x="290" y="50" textAnchor="middle" fontSize="9" fill="#7d7a70">Q</text>
            <text x="170" y="216" textAnchor="middle" fontSize="9" fill="#8a887f">
              {selected.name} · {mass.toFixed(1)} kg · heater {power} W
            </text>
          </svg>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Stat label="Energy required" value={`${(energy / 1000).toFixed(1)} kJ`} accent={accent} />
            <Stat label="Heating time" value={`${timeSeconds.toFixed(0)} s`} sub={`${(timeSeconds / 60).toFixed(1)} min`} accent={accent} />
            <Stat label="Specific heat capacity" value={`${selected.c} J/kg°C`} accent={accent} />
          </div>
          <p className="mt-3 text-xs leading-6 text-[#6d6d65]">
            Water has a much higher specific heat capacity than iron or aluminium, so it needs far more energy for the same temperature rise. That is why water is useful for cooling and why it heats up slowly. Real heating also loses energy to surroundings, so actual times would be longer.
          </p>
        </div>
      </div>
    </SimCard>
  );
}

function MagnetLab() {
  const [mode, setMode] = useState<"field" | "force">("field");
  const [current, setCurrent] = useState(8);
  const [distance, setDistance] = useState(8);
  const [flux, setFlux] = useState(0.4);
  const [wireLength, setWireLength] = useState(0.5);

  const fieldTesla = (2e-7 * current) / (distance / 100);
  const fieldMicroTesla = fieldTesla * 1e6;
  const compassAngle = Math.atan2(fieldMicroTesla, 50) * (180 / Math.PI);
  const force = flux * current * wireLength;
  const forceCurrent = current;

  return (
    <SimCard
      title="Magnetism and the motor effect"
      subtitle="Explore the magnetic field around a straight current-carrying wire, then switch to the motor effect to calculate the force on a conductor in a magnetic field."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <SelectControl
            label="Investigation"
            value={mode}
            onChange={(value) => setMode(value as "field" | "force")}
            options={[
              { value: "field", label: "Magnetic field around a wire" },
              { value: "force", label: "Force on a current in a field · F = BIL" },
            ]}
          />
          <Control label="Current" value={current} display={`${current} A`} min={0} max={20} onChange={setCurrent} accent={accent} />
          {mode === "field" ? (
            <>
              <Control label="Distance from wire" value={distance} display={`${distance} cm`} min={2} max={20} onChange={setDistance} accent={accent} />
              <FormulaBox>B = μ₀ I ÷ (2π r) = {fieldMicroTesla.toFixed(1)} µT</FormulaBox>
            </>
          ) : (
            <>
              <Control label="Magnetic flux density B" value={flux} display={`${flux.toFixed(2)} T`} min={0.1} max={1} step={0.05} onChange={setFlux} accent={accent} />
              <Control label="Length of wire in field L" value={wireLength} display={`${wireLength.toFixed(2)} m`} min={0.1} max={1} step={0.05} onChange={setWireLength} accent={accent} />
              <FormulaBox>F = B I L = {flux.toFixed(2)} × {current} × {wireLength.toFixed(2)} = {force.toFixed(2)} N</FormulaBox>
            </>
          )}
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          {mode === "field" ? (
            <svg viewBox="0 0 360 230" className="h-auto w-full" role="img" aria-label="Magnetic field around wire">
              <rect x="8" y="8" width="344" height="214" rx="16" fill="#ffffff" stroke="#ebe5da" />
              <circle cx="150" cy="115" r="88" fill="none" stroke="#c7d0da" strokeWidth="1.4" />
              <circle cx="150" cy="115" r="62" fill="none" stroke="#c7d0da" strokeWidth="1.4" />
              <circle cx="150" cy="115" r="36" fill="none" stroke="#c7d0da" strokeWidth="1.4" />
              <circle cx="150" cy="115" r="10" fill="#b9755f" />
              <text x="150" y="118" textAnchor="middle" fontSize="9" fill="#ffffff" fontWeight="800">×</text>
              <path d="M112 47 A88 88 0 0 1 188 47" fill="none" stroke={accent} strokeWidth="2.5" markerEnd="url(#magArrow)" />
              <text x="150" y="36" textAnchor="middle" fontSize="9" fill="#6d7b8b">current into page</text>
              {/* Compass */}
              <g transform={`translate(282 115) rotate(${compassAngle})`}>
                <circle cx="0" cy="0" r="32" fill="#fbfaf7" stroke="#b8b2a5" strokeWidth="2" />
                <polygon points="0,-22 6,0 -6,0" fill="#b9755f" />
                <polygon points="0,22 6,0 -6,0" fill="#5b6f8f" />
                <text x="0" y="-12" textAnchor="middle" fontSize="8" fill="#7d7a70">N</text>
              </g>
              <text x="282" y="168" textAnchor="middle" fontSize="9" fill="#8a887f">compass deflection</text>
              <text x="282" y="182" textAnchor="middle" fontSize="10" fill={accent} fontWeight="700">{compassAngle.toFixed(1)}°</text>
              <defs>
                <marker id="magArrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 Z" fill={accent} />
                </marker>
                <marker id="forceArrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 Z" fill="#b9755f" />
                </marker>
              </defs>
            </svg>
          ) : (
            <svg viewBox="0 0 360 230" className="h-auto w-full" role="img" aria-label="Motor effect diagram">
              <rect x="8" y="8" width="344" height="214" rx="16" fill="#ffffff" stroke="#ebe5da" />
              {Array.from({ length: 7 }).map((_, index) => (
                <line key={index} x1="30" x2="330" y1={36 + index * 26} y2={36 + index * 26} stroke="#dce3ea" strokeWidth="1.5" markerEnd="url(#fieldArrow)" />
              ))}
              <line x1="92" y1="115" x2="270" y2="115" stroke="#242722" strokeWidth="4.5" strokeLinecap="round" />
              <circle cx="92" cy="115" r="7" fill="#b9755f" />
              <text x="92" y="98" textAnchor="middle" fontSize="9" fill="#6d7b8b">current I = {forceCurrent} A</text>
              <line x1="180" y1="115" x2="180" y2={115 - Math.min(72, force * 24 + 10)} stroke="#b9755f" strokeWidth="3" markerEnd="url(#forceArrow)" />
              <text x="180" y={105 - Math.min(72, force * 24 + 10)} textAnchor="middle" fontSize="10" fill="#8a5a48" fontWeight="700">
                F = {force.toFixed(2)} N
              </text>
              <text x="28" y="207" fontSize="9" fill="#8a887f">Magnetic field B = {flux.toFixed(2)} T (left to right)</text>
              <defs>
                <marker id="fieldArrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                  <path d="M0,0 L6,3 L0,6 Z" fill="#b8c4d2" />
                </marker>
              </defs>
            </svg>
          )}

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {mode === "field" ? (
              <>
                <Stat label="Field strength" value={`${fieldMicroTesla.toFixed(1)} µT`} accent={accent} />
                <Stat label="Compass angle" value={`${compassAngle.toFixed(1)}°`} accent={accent} />
                <Stat label="Current" value={`${current} A`} accent={accent} />
              </>
            ) : (
              <>
                <Stat label="Force" value={`${force.toFixed(2)} N`} accent={accent} />
                <Stat label="Flux density" value={`${flux.toFixed(2)} T`} accent={accent} />
                <Stat label="Current × length" value={`${(current * wireLength).toFixed(1)} A·m`} accent={accent} />
              </>
            )}
          </div>
          <p className="mt-3 text-xs leading-6 text-[#6d6d65]">
            {mode === "field"
              ? "The field is stronger closer to the wire and increases with current. The circular field lines follow the right-hand grip rule: with the right thumb pointing along the conventional current, the fingers curl in the field direction."
              : "The force is maximum when the current is perpendicular to the magnetic field. Fleming's left-hand rule predicts its direction: first finger = field, second finger = current, thumb = force. Reversing either current or field reverses the force."}
          </p>
        </div>
      </div>
    </SimCard>
  );
}

type PhysicsSimulationId = (typeof SIMULATION_CATALOG)["physics"][number]["id"];

const SIMULATION_CONTENT: Record<
  PhysicsSimulationId,
  { icon: LucideIcon; element: ReactNode }
> = {
  projectile: { icon: Rocket, element: <ProjectileLab /> },
  circuit: { icon: Zap, element: <CircuitLab /> },
  wave: { icon: Waves, element: <WaveLab /> },
  optics: { icon: Sun, element: <OpticsLab /> },
  thermal: { icon: Thermometer, element: <ThermalLab /> },
  magnet: { icon: Magnet, element: <MagnetLab /> },
  forces: { icon: Gauge, element: <ForcesLab /> },
  energy: { icon: Zap, element: <EnergyLab /> },
  collisions: { icon: Rocket, element: <CollisionsLab /> },
  "lens-mirror": { icon: Sun, element: <LensMirrorLab /> },
  ohm: { icon: Zap, element: <OhmLawLab /> },
  units: { icon: Scale, element: <UnitsLab /> },
  "circular-motion": { icon: Gauge, element: <CircularMotionLab /> },
  "shm-interference": { icon: Waves, element: <ShmWaveLab /> },
};

export default function PhysicsSimulations({
  selectedSimulationId,
  onSimulationSelect,
}: SimulationSelectionProps) {
  const items: SimulationItem[] = SIMULATION_CATALOG.physics.map((simulation) => ({
    ...simulation,
    ...SIMULATION_CONTENT[simulation.id],
  }));

  return (
    <SimulationWorkbench
      items={items}
      accent={accent}
      activeId={selectedSimulationId}
      onActiveChange={onSimulationSelect}
    />
  );
}
