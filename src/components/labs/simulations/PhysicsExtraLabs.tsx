"use client";

import { useState } from "react";
import { Gauge, Rocket, Thermometer, Waves } from "lucide-react";
import {
  collision1D,
  gravitationalPotentialEnergy,
  horizontalForces,
  kineticEnergy,
  ohmCurrent,
  ohmVoltage,
  thinLensImage,
} from "@/lib/physics";
import { Control, FormulaBox, Note, SelectControl, SimCard, Stat } from "./SimUI";

const accent = "#5b6f8f";

function fmt(value: number, digits = 2) {
  return Number.isFinite(value) ? value.toFixed(digits) : "—";
}

/* ------------------------------------------------------------------ */
/* Forces on a horizontal surface                                      */
/* ------------------------------------------------------------------ */

export function ForcesLab() {
  const [mass, setMass] = useState(5);
  const [applied, setApplied] = useState(30);
  const [mu, setMu] = useState(0.4);

  const result = horizontalForces({
    massKg: mass,
    appliedForce: applied,
    frictionCoefficient: mu,
  });

  if (!result) {
    return (
      <SimCard title="Forces and friction bench" accent={accent}>
        <Note tone="rose">Enter a positive mass and non-negative friction coefficient.</Note>
      </SimCard>
    );
  }

  const maxArrow = Math.max(result.weight, applied, result.maxStaticFriction, 1);
  const arrow = (force: number, color: string, y: number, label: string) => {
    const length = Math.max(4, (force / maxArrow) * 120);
    return (
      <g>
        <line x1="200" y1={y} x2={200 + length} y2={y} stroke={color} strokeWidth="3" />
        <polygon
          points={`${200 + length},${y} ${200 + length - 8},${y - 5} ${200 + length - 8},${y + 5}`}
          fill={color}
        />
        <text x="204" y={y - 7} fontSize="9" fill="#5f6059">
          {label} = {fmt(force, 1)} N
        </text>
      </g>
    );
  };

  return (
    <SimCard
      title="Forces, friction and Newton's second law"
      subtitle="Place a block on a horizontal surface and apply a horizontal force. The model checks whether static friction can hold the block before calculating the net force and acceleration."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <Control label="Mass m" value={mass} display={`${mass} kg`} min={0.5} max={20} step={0.5} onChange={setMass} accent={accent} />
          <Control label="Applied force F" value={applied} display={`${applied} N`} min={0} max={150} step={1} onChange={setApplied} accent={accent} />
          <Control
            label="Friction coefficient μ"
            value={mu}
            display={`${mu.toFixed(2)}`}
            min={0}
            max={0.8}
            step={0.02}
            onChange={setMu}
            accent={accent}
            hint="The same coefficient is used for static and kinetic friction in this simplified classroom model."
          />
          <FormulaBox>
            W = mg = {fmt(result.weight, 1)} N · f(max) = μN = {fmt(result.maxStaticFriction, 1)} N · a = F_net ÷ m = {fmt(result.acceleration)}
          </FormulaBox>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
            <svg viewBox="0 0 400 220" className="h-auto w-full" role="img" aria-label="Forces on a block">
              <rect x="8" y="8" width="384" height="204" rx="16" fill="#ffffff" stroke="#ebe5da" />
              <line x1="30" y1="172" x2="370" y2="172" stroke="#9aa6b5" strokeWidth="3" />
              {Array.from({ length: 18 }).map((_, index) => (
                <line key={index} x1={38 + index * 19} y1="180" x2="30 + index * 19" y2="190" stroke="#c2cad4" strokeWidth="1.5" />
              ))}
              <rect x="154" y="104" width="92" height="68" rx="9" fill="#dfe7f0" stroke={accent} strokeWidth="2.5" />
              <text x="200" y="142" textAnchor="middle" fontSize="11" fontWeight="700" fill="#3e4f6a">
                {mass} kg
              </text>
              <circle cx="200" cy="104" r="3" fill="#242722" />
              {applied > 0 && arrow(applied, "#9b8050", 76, "F applied")}
              {arrow(result.friction, result.moving ? "#b9755f" : "#5f7c5d", 146, "Friction")}
              <text x="200" y="194" textAnchor="middle" fontSize="9" fill="#7d838c">
                {result.moving ? "Block accelerates to the right" : "Static friction balances the applied force"}
              </text>
            </svg>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <Stat label="Normal reaction" value={`${fmt(result.normal, 1)} N`} accent={accent} />
            <Stat label="Friction" value={`${fmt(result.friction, 1)} N`} accent={accent} />
            <Stat label="Net force" value={`${fmt(result.netForce, 1)} N`} accent={accent} />
            <Stat label="Acceleration" value={`${fmt(result.acceleration)} m/s²`} accent={accent} />
          </div>
          <Note tone="sage">
            {result.moving
              ? `Because the applied force (${fmt(applied, 1)} N) exceeds the maximum static friction (${fmt(result.maxStaticFriction, 1)} N), the block moves. Newton's second law gives a = F_net / m = ${fmt(result.acceleration)} m/s².`
              : `The applied force (${fmt(applied, 1)} N) does not exceed the maximum static friction (${fmt(result.maxStaticFriction, 1)} N). The block stays at rest: net force = 0 and acceleration = 0, with friction equal and opposite to the applied force.`}
          </Note>
        </div>
      </div>
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* Work, energy and power                                              */
/* ------------------------------------------------------------------ */

export function EnergyLab() {
  const [mass, setMass] = useState(2);
  const [speed, setSpeed] = useState(6);
  const [height, setHeight] = useState(4);
  const gravity = 9.8;

  const ke = kineticEnergy(mass, speed);
  const gpe = gravitationalPotentialEnergy(mass, gravity, height);
  const total = ke + gpe;
  const maxBar = Math.max(ke, gpe, total, 1);

  return (
    <SimCard
      title="Mechanical energy explorer"
      subtitle="Set the mass, speed and height of an object to calculate kinetic energy, gravitational potential energy and total mechanical energy."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <Control label="Mass m" value={mass} display={`${mass} kg`} min={0.5} max={20} step={0.5} onChange={setMass} accent={accent} />
          <Control label="Speed v" value={speed} display={`${speed} m/s`} min={0} max={30} step={0.5} onChange={setSpeed} accent={accent} />
          <Control label="Height h" value={height} display={`${height} m`} min={0} max={20} step={0.5} onChange={setHeight} accent={accent} />
          <FormulaBox>
            KE = ½mv² = ½ × {mass} × {speed}² = {fmt(ke, 1)} J
            <br />
            GPE = mgh = {mass} × 9.8 × {height} = {fmt(gpe, 1)} J
          </FormulaBox>
          <Note tone="gold">
            Mechanical energy is conserved only when friction and air resistance are negligible. In real systems, some energy is transferred to the surroundings as heat and sound.
          </Note>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
            <svg viewBox="0 0 400 220" className="h-auto w-full" role="img" aria-label="Energy bar chart">
              <rect x="8" y="8" width="384" height="204" rx="16" fill="#ffffff" stroke="#ebe5da" />
              {[
                { label: "Kinetic", value: ke, color: "#5b6f8f" },
                { label: "Potential", value: gpe, color: "#7a9a78" },
                { label: "Total", value: total, color: "#9b8050" },
              ].map((bar, index) => {
                const x = 48 + index * 110;
                const heightPx = (bar.value / maxBar) * 130;
                return (
                  <g key={bar.label}>
                    <rect x={x} y={166 - heightPx} width="64" height={heightPx} rx="8" fill={bar.color} opacity="0.88" />
                    <text x={x + 32} y={184} textAnchor="middle" fontSize="10" fill="#5f6059" fontWeight="600">
                      {bar.label}
                    </text>
                    <text x={x + 32} y={Math.max(18, 158 - heightPx)} textAnchor="middle" fontSize="9" fill="#55564f">
                      {fmt(bar.value, 0)} J
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat label="Kinetic energy" value={`${fmt(ke, 1)} J`} accent={accent} />
            <Stat label="Gravitational PE" value={`${fmt(gpe, 1)} J`} accent={accent} />
            <Stat label="Total energy" value={`${fmt(total, 1)} J`} accent={accent} />
          </div>
        </div>
      </div>
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* Collisions and conservation                                         */
/* ------------------------------------------------------------------ */

export function CollisionsLab() {
  const [mass1, setMass1] = useState(2);
  const [velocity1, setVelocity1] = useState(4);
  const [mass2, setMass2] = useState(1);
  const [velocity2, setVelocity2] = useState(0);
  const [restitution, setRestitution] = useState(1);

  const result = collision1D({
    mass1,
    velocity1,
    mass2,
    velocity2,
    restitution,
  });
  const outcome =
    restitution >= 0.99
      ? "Perfectly elastic: kinetic energy is conserved."
      : restitution <= 0.01
        ? "Perfectly inelastic: the bodies move together after impact."
        : "Partially elastic: momentum is conserved, but some kinetic energy is converted to heat, sound and deformation.";

  if (!result) {
    return (
      <SimCard title="Collisions and conservation laws" accent={accent}>
        <Note tone="rose">Masses must be positive and restitution must be between 0 and 1.</Note>
      </SimCard>
    );
  }

  const x1 = 160;
  const x2 = 260;
  return (
    <SimCard
      title="One-dimensional collisions and conservation laws"
      subtitle="Change masses, velocities and the coefficient of restitution. Compare momentum and kinetic energy before and after the collision."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <Control label="Mass m₁" value={mass1} display={`${mass1} kg`} min={0.5} max={10} step={0.5} onChange={setMass1} accent={accent} />
          <Control label="Velocity u₁" value={velocity1} display={`${velocity1} m/s`} min={-10} max={10} step={0.5} onChange={setVelocity1} accent={accent} />
          <Control label="Mass m₂" value={mass2} display={`${mass2} kg`} min={0.5} max={10} step={0.5} onChange={setMass2} accent={accent} />
          <Control label="Velocity u₂" value={velocity2} display={`${velocity2} m/s`} min={-10} max={10} step={0.5} onChange={setVelocity2} accent={accent} />
          <Control
            label="Restitution e"
            value={restitution}
            display={restitution.toFixed(2)}
            min={0}
            max={1}
            step={0.05}
            onChange={setRestitution}
            accent={accent}
            hint="e = 1: elastic · e = 0: perfectly inelastic"
          />
          <FormulaBox>
            Σp before = m₁u₁ + m₂u₂ = {fmt(result.momentumBefore, 2)} kg·m/s
            <br />
            Σp after = m₁v₁ + m₂v₂ = {fmt(result.momentumAfter, 2)} kg·m/s
          </FormulaBox>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
            <svg viewBox="0 0 400 170" className="h-auto w-full" role="img" aria-label="Collision before and after">
              <rect x="8" y="8" width="384" height="154" rx="16" fill="#ffffff" stroke="#ebe5da" />
              <text x="24" y="32" fontSize="9" fontWeight="700" fill="#7b8088">BEFORE</text>
              <line x1="24" y1="72" x2="376" y2="72" stroke="#d6dbe2" strokeWidth="2" />
              <circle cx={x1} cy="58" r="15" fill="#5b6f8f" opacity="0.85" />
              <text x={x1} y="62" textAnchor="middle" fontSize="9" fill="#ffffff" fontWeight="700">m₁</text>
              <text x={x1} y="40" textAnchor="middle" fontSize="9" fill="#4e5d75">u₁ = {velocity1} m/s</text>
              <circle cx={x2} cy="58" r="13" fill="#7a9a78" opacity="0.9" />
              <text x={x2} y="62" textAnchor="middle" fontSize="9" fill="#ffffff" fontWeight="700">m₂</text>
              <text x={x2} y="40" textAnchor="middle" fontSize="9" fill="#4e5d75">u₂ = {velocity2} m/s</text>

              <text x="24" y="112" fontSize="9" fontWeight="700" fill="#7b8088">AFTER</text>
              <line x1="24" y1="148" x2="376" y2="148" stroke="#d6dbe2" strokeWidth="2" />
              <circle cx={x1} cy="132" r="15" fill="#5b6f8f" opacity="0.85" />
              <text x={x1} y="136" textAnchor="middle" fontSize="9" fill="#ffffff" fontWeight="700">m₁</text>
              <text x={x1} y="114" textAnchor="middle" fontSize="9" fill="#4e5d75">v₁ = {fmt(result.v1)} m/s</text>
              <circle cx={x2} cy="132" r="13" fill="#7a9a78" opacity="0.9" />
              <text x={x2} y="136" textAnchor="middle" fontSize="9" fill="#ffffff" fontWeight="700">m₂</text>
              <text x={x2} y="114" textAnchor="middle" fontSize="9" fill="#4e5d75">v₂ = {fmt(result.v2)} m/s</text>
            </svg>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <Stat label="v₁ after" value={`${fmt(result.v1)} m/s`} accent={accent} />
            <Stat label="v₂ after" value={`${fmt(result.v2)} m/s`} accent={accent} />
            <Stat label="Momentum after" value={`${fmt(result.momentumAfter, 2)} kg·m/s`} accent={accent} />
            <Stat label="KE lost" value={`${fmt(result.energyLost, 2)} J`} accent={accent} />
          </div>
          <Note tone="sage">
            {outcome} Total momentum before = {fmt(result.momentumBefore, 2)} kg·m/s and after ={" "}
            {fmt(result.momentumAfter, 2)} kg·m/s. The prototype assumes a head-on one-dimensional
            collision with no external horizontal forces.
          </Note>
        </div>
      </div>
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* Lenses and spherical mirrors                                        */
/* ------------------------------------------------------------------ */

export function LensMirrorLab() {
  const [device, setDevice] = useState<"converging-lens" | "diverging-lens" | "concave-mirror" | "convex-mirror">("converging-lens");
  const [focalMagnitude, setFocalMagnitude] = useState(10);
  const [objectDistance, setObjectDistance] = useState(30);
  const objectHeight = 20;

  const isLens = device.endsWith("lens");
  const converging =
    device === "converging-lens" || device === "concave-mirror";
  const focalLength = converging ? focalMagnitude : -focalMagnitude;
  const image = thinLensImage({
    objectDistance,
    focalLength,
    objectHeight,
  });

  const label =
    device === "converging-lens"
      ? "Converging (convex) lens"
      : device === "diverging-lens"
        ? "Diverging (concave) lens"
        : device === "concave-mirror"
          ? "Concave mirror"
          : "Convex mirror";

  const imageDesc = image?.atInfinity
    ? "No finite image forms: the rays leave parallel (image at infinity)."
    : image
      ? `${image.real ? "Real" : "Virtual"}, ${image.inverted ? "inverted" : "upright"}, magnification ${fmt(image.magnification, 2)}`
      : "Enter valid distances.";

  return (
    <SimCard
      title="Lens and mirror image bench"
      subtitle="Use the thin-lens / spherical-mirror equation with the real-is-positive convention. Change the device, focal length and object distance to see whether the image is real or virtual, magnified or reduced."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <SelectControl
            label="Optical device"
            value={device}
            onChange={(value) => setDevice(value as typeof device)}
            options={[
              { value: "converging-lens", label: "Converging (convex) lens · f > 0" },
              { value: "diverging-lens", label: "Diverging (concave) lens · f < 0" },
              { value: "concave-mirror", label: "Concave mirror · f > 0" },
              { value: "convex-mirror", label: "Convex mirror · f < 0" },
            ]}
          />
          <Control
            label="Focal length magnitude |f|"
            value={focalMagnitude}
            display={`${focalMagnitude} cm`}
            min={4}
            max={40}
            step={1}
            onChange={setFocalMagnitude}
            accent={accent}
          />
          <Control
            label="Object distance u"
            value={objectDistance}
            display={`${objectDistance} cm`}
            min={2}
            max={120}
            step={1}
            onChange={setObjectDistance}
            accent={accent}
          />
          <FormulaBox>
            1/f = 1/u + 1/v · f = {focalLength} cm · u = {objectDistance} cm · m = −v/u
          </FormulaBox>
          <Note tone="gold">
            This simulation uses the real-is-positive sign convention. For a mirror, positive image distance corresponds to a real image formed in front of the mirror.
          </Note>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
            <svg viewBox="0 0 420 230" className="h-auto w-full" role="img" aria-label={`${label} ray diagram`}>
              <rect x="8" y="8" width="404" height="214" rx="16" fill="#ffffff" stroke="#ebe5da" />
              <line x1="24" y1="125" x2="396" y2="125" stroke="#c8ced7" strokeWidth="1.5" />
              <line x1="210" y1="26" x2="210" y2="196" stroke="#8b98a8" strokeWidth="2" />
              <text x="218" y="36" fontSize="9" fill="#7d838c">
                {isLens ? "lens plane" : "mirror"}
              </text>
              <line x1="230" y1="125" x2="250" y2="125" stroke="#5b6f8f" strokeWidth="2" />
              <circle cx="230" cy="125" r="2.5" fill="#5b6f8f" />
              <text x="230" y="142" fontSize="8" fill="#5b6f8f">
                F
              </text>
              <line x1="150" y1="125" x2="175" y2="125" stroke="#8a7b62" strokeWidth="3" />
              <line x1="175" y1="125" x2="175" y2="125 - objectHeight" stroke="#8a7b62" strokeWidth="2.5" />
              <text x="175" y="98" textAnchor="middle" fontSize="8" fill="#8a7b62">
                object
              </text>
              {image && !image.atInfinity && Math.abs(image.imageDistance) < 1000 && (
                <g>
                  <line
                    x1="230"
                    y1="125"
                    x2={230 + Math.max(-180, Math.min(160, image.imageDistance * 3))}
                    y2={125 - Math.max(-70, Math.min(70, image.imageHeight * 3))}
                    stroke={image.real ? "#5f7c5d" : "#a56b5a"}
                    strokeWidth="2.5"
                    strokeDasharray={image.real ? undefined : "5 4"}
                  />
                  <text
                    x={230 + Math.max(-180, Math.min(160, image.imageDistance * 3))}
                    y="112"
                    textAnchor="middle"
                    fontSize="8"
                    fill={image.real ? "#466343" : "#8d584a"}
                  >
                    {image.real ? "real image" : "virtual image"}
                  </text>
                </g>
              )}
              <text x="24" y="212" fontSize="9" fill="#7d838c">
                schematic · not to scale
              </text>
            </svg>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <Stat
              label="Image distance v"
              value={image?.atInfinity ? "∞" : `${fmt(image?.imageDistance ?? Number.NaN, 1)} cm`}
              accent={accent}
            />
            <Stat
              label="Magnification"
              value={
                image?.atInfinity
                  ? "∞"
                  : fmt(image?.magnification ?? Number.NaN, 2)
              }
              accent={accent}
            />
            <Stat label="Image type" value={image?.atInfinity ? "At infinity" : image?.real ? "Real" : "Virtual"} accent={accent} />
            <Stat label="Orientation" value={image?.atInfinity ? "—" : image?.inverted ? "Inverted" : "Upright"} accent={accent} />
          </div>
          <Note tone="sage">
            {label}: {imageDesc}. {converging ? "Converging systems can form real or virtual images depending on object distance." : "Diverging systems produce upright, diminished virtual images for real objects."}
          </Note>
        </div>
      </div>
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* Ohm's law calculator                                                */
/* ------------------------------------------------------------------ */

export function OhmLawLab() {
  const [mode, setMode] = useState<"solve-current" | "solve-voltage">("solve-current");
  const [voltage, setVoltage] = useState(12);
  const [current, setCurrent] = useState(2);
  const [resistance, setResistance] = useState(6);

  const result =
    mode === "solve-current"
      ? {
          voltage,
          current: ohmCurrent(voltage, resistance),
          resistance,
          power: voltage * ohmCurrent(voltage, resistance),
        }
      : {
          voltage: ohmVoltage(current, resistance),
          current,
          resistance,
          power: ohmVoltage(current, resistance) * current,
        };

  return (
    <SimCard
      title="Ohm's law relationship explorer"
      subtitle="Choose which quantity to calculate. Ohm's law links potential difference, current and resistance; electrical power follows from P = VI."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-3">
          <SelectControl
            label="Solve for"
            value={mode}
            onChange={(value) => setMode(value as "solve-current" | "solve-voltage")}
            options={[
              { value: "solve-current", label: "Current I = V ÷ R" },
              { value: "solve-voltage", label: "Voltage V = I × R" },
            ]}
          />
          {mode === "solve-current" ? (
            <>
              <Control label="Voltage V" value={voltage} display={`${voltage} V`} min={0} max={48} step={1} onChange={setVoltage} accent={accent} />
              <Control label="Resistance R" value={resistance} display={`${resistance} Ω`} min={1} max={60} step={1} onChange={setResistance} accent={accent} />
            </>
          ) : (
            <>
              <Control label="Current I" value={current} display={`${current} A`} min={0} max={10} step={0.1} onChange={setCurrent} accent={accent} />
              <Control label="Resistance R" value={resistance} display={`${resistance} Ω`} min={1} max={60} step={1} onChange={setResistance} accent={accent} />
            </>
          )}
          <FormulaBox>
            {mode === "solve-current"
              ? `I = V ÷ R = ${voltage} ÷ ${resistance} = ${fmt(result.current, 3)} A · P = VI = ${fmt(result.power, 2)} W`
              : `V = I × R = ${current} × ${resistance} = ${fmt(result.voltage, 2)} V · P = VI = ${fmt(result.power, 2)} W`}
          </FormulaBox>
          <Note tone="gold">
            Resistance is assumed constant (ohmic conductor at steady temperature). Real lamps and diodes are non-ohmic: their resistance changes with temperature or voltage.
          </Note>
        </div>

        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-5">
          <div className="mb-4 flex items-center justify-between text-sm text-[#5f6059]">
            <span className="flex items-center gap-2">
              <Gauge size={16} style={{ color: accent }} /> Ohm&apos;s law triangle
            </span>
            <span className="font-mono text-xs">V = I × R</span>
          </div>
          <div className="relative mx-auto max-w-xs rounded-2xl border border-[#dfe6ef] bg-white p-5 text-center">
            <div className="text-xl font-semibold text-[#3e4f6a]">V</div>
            <div className="my-3 h-px bg-[#e3e9f1]" />
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#f2f5f9] py-3 text-lg font-semibold text-[#5b6f8f]">I</div>
              <div className="rounded-xl bg-[#f5f1e7] py-3 text-lg font-semibold text-[#8a6f43]">R</div>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-4">
            <Stat label="Voltage" value={`${fmt(result.voltage, 2)} V`} accent={accent} />
            <Stat label="Current" value={`${fmt(result.current, 3)} A`} accent={accent} />
            <Stat label="Resistance" value={`${result.resistance} Ω`} accent={accent} />
            <Stat label="Power" value={`${fmt(result.power, 2)} W`} accent={accent} />
          </div>
        </div>
      </div>
    </SimCard>
  );
}

/* ------------------------------------------------------------------ */
/* Units and conversions                                               */
/* ------------------------------------------------------------------ */

type UnitGroup = {
  label: string;
  units: Record<string, number>;
};

const UNIT_GROUPS: Record<string, UnitGroup> = {
  length: {
    label: "Length",
    units: { metre: 1, kilometre: 1000, centimetre: 0.01, millimetre: 0.001 },
  },
  mass: {
    label: "Mass",
    units: { kilogram: 1, gram: 0.001, milligram: 0.000001, tonne: 1000 },
  },
  time: {
    label: "Time",
    units: { second: 1, minute: 60, hour: 3600, day: 86400 },
  },
  speed: {
    label: "Speed",
    units: { "metre per second": 1, "kilometre per hour": 1000 / 3600 },
  },
  energy: {
    label: "Energy",
    units: { joule: 1, kilojoule: 1000, "kilowatt-hour": 3_600_000 },
  },
};

export function UnitsLab() {
  const [groupKey, setGroupKey] = useState("length");
  const [value, setValue] = useState(2.5);
  const [fromUnit, setFromUnit] = useState("kilometre");
  const [toUnit, setToUnit] = useState("metre");
  const [measuredLength, setMeasuredLength] = useState(10);
  const [absoluteUncertainty, setAbsoluteUncertainty] = useState(0.1);
  const [graphRise, setGraphRise] = useState(5);
  const [graphRun, setGraphRun] = useState(2);

  const group = UNIT_GROUPS[groupKey] ?? UNIT_GROUPS.length;
  const fromKeys = Object.keys(group.units);
  const safeFrom = fromKeys.includes(fromUnit) ? fromUnit : fromKeys[0];
  const safeTo = fromKeys.includes(toUnit) ? toUnit : fromKeys[fromKeys.length - 1];
  const base = value * group.units[safeFrom];
  const converted = base / group.units[safeTo];
  const factor = group.units[safeFrom] / group.units[safeTo];

  function changeGroup(next: string) {
    setGroupKey(next);
    const keys = Object.keys(UNIT_GROUPS[next].units);
    setFromUnit(keys[0]);
    setToUnit(keys[1] ?? keys[0]);
  }

  return (
    <SimCard
      title="Physical quantities and unit conversion"
      subtitle="Convert between common SI and everyday units. Check the conversion factor, then use it to show working in physics calculations."
      accent={accent}
    >
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-3">
          <SelectControl
            label="Quantity"
            value={groupKey}
            onChange={changeGroup}
            options={Object.entries(UNIT_GROUPS).map(([key, entry]) => ({
              value: key,
              label: entry.label,
            }))}
          />
          <label className="block rounded-2xl border border-[#eee9df] bg-[#fbfaf7] p-4">
            <span className="text-sm font-medium text-[#41443e]">Value to convert</span>
            <input
              type="number"
              value={Number.isFinite(value) ? value : ""}
              onChange={(event) => setValue(event.target.valueAsNumber)}
              className="mt-2 w-full rounded-xl border border-[#e3ded3] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#a58a55]"
            />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <SelectControl
              label="From unit"
              value={safeFrom}
              onChange={setFromUnit}
              options={fromKeys.map((key) => ({ value: key, label: key }))}
            />
            <SelectControl
              label="To unit"
              value={safeTo}
              onChange={setToUnit}
              options={fromKeys.map((key) => ({ value: key, label: key }))}
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8d8a81]">
              Conversion result
            </p>
            <p className="mt-2 text-3xl font-semibold tabular-nums text-[#3e4f6a]">
              {Number.isFinite(converted)
                ? `${Number(converted.toPrecision(10)).toLocaleString(undefined, { maximumFractionDigits: 8 })} ${safeTo}`
                : "—"}
            </p>
            <p className="mt-3 font-mono text-xs text-[#5f6059]">
              {Number.isFinite(value) ? `${value} ${safeFrom} × ${Number(factor.toPrecision(8))} = ${Number.isFinite(converted) ? Number(converted.toPrecision(10)) : "—"} ${safeTo}` : "Enter a valid number to convert."}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Stat label="Conversion factor" value={Number.isFinite(factor) ? `${Number(factor.toPrecision(6))} ${safeTo} per ${safeFrom}` : "—"} accent={accent} />
            <Stat label="Value in SI base unit" value={Number.isFinite(base) ? `${Number(base.toPrecision(8))}` : "—"} accent={accent} />
          </div>
          <Note tone="sage">
            Always write the unit with the number and check that unwanted units cancel. For example, km/h to m/s divides by 3.6 because 1 km = 1000 m and 1 h = 3600 s, so 1000 ÷ 3600 = 0.2778 m/s per km/h.
          </Note>
          <div className="flex flex-wrap gap-2 text-[#7d838c]">
            <Rocket size={15} />
            <Thermometer size={15} />
            <Waves size={15} />
            <span className="text-xs">Use consistent SI units before substituting into equations.</span>
          </div>
        </div>
      </div>

      <div className="mt-6 border-t border-[#eee9df] pt-5">
        <h3 className="text-sm font-semibold text-[#41443e]">Measurement uncertainty bench</h3>
        <p className="mt-1 text-xs leading-5 text-[#77776f]">Explore a measured value with an absolute uncertainty, then estimate a graph gradient and its units.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <Control label="Measured length" value={measuredLength} display={measuredLength.toFixed(1) + " cm"} min={1} max={100} step={0.5} onChange={setMeasuredLength} accent={accent} />
            <Control label="Absolute uncertainty" value={absoluteUncertainty} display={"±" + absoluteUncertainty.toFixed(2) + " cm"} min={0.01} max={1} step={0.01} onChange={setAbsoluteUncertainty} accent={accent} />
            <FormulaBox>
              Percentage uncertainty = (Δx ÷ x) × 100%
              <br />
              = ({absoluteUncertainty.toFixed(2)} ÷ {measuredLength.toFixed(1)}) × 100%
              <br />
              = {(absoluteUncertainty / measuredLength * 100).toFixed(2)}%
            </FormulaBox>
          </div>
          <div className="space-y-3">
            <Stat label="Measured interval" value={`${(measuredLength - absoluteUncertainty).toFixed(2)}–${(measuredLength + absoluteUncertainty).toFixed(2)} cm`} accent={accent} />
            <Stat label="Percentage uncertainty" value={(absoluteUncertainty / measuredLength * 100).toFixed(2) + "%"} accent={accent} />
            <Note tone="sage">Repeated readings help estimate random variation. A consistent calibration offset is a systematic error and is not removed simply by averaging.</Note>
          </div>
        </div>
        <div className="mt-5 border-t border-[#eee9df] pt-4">
          <h4 className="text-sm font-semibold text-[#41443e]">Graph gradient explorer</h4>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <Control label="Rise (change in y)" value={graphRise} display={graphRise.toFixed(1)} min={0.5} max={20} step={0.5} onChange={setGraphRise} accent={accent} />
            <Control label="Run (change in x)" value={graphRun} display={graphRun.toFixed(1)} min={0.5} max={10} step={0.5} onChange={setGraphRun} accent={accent} />
          </div>
          <div className="mt-3">
            <FormulaBox>
              Gradient = Δy ÷ Δx = {graphRise.toFixed(1)} ÷ {graphRun.toFixed(1)} = {(graphRise / graphRun).toFixed(3)}
              <br />
              Units = (vertical-axis unit) ÷ (horizontal-axis unit)
            </FormulaBox>
          </div>
        </div>
      </div>
    </SimCard>
  );
}
