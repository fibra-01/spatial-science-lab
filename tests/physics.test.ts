import { describe, expect, it } from "vitest";
import {
  collision1D,
  frictionForce,
  gravitationalPotentialEnergy,
  heatEnergy,
  horizontalForces,
  kineticEnergy,
  magneticForceOnWire,
  netForce,
  ohmCurrent,
  ohmVoltage,
  parallelResistance,
  projectileMetrics,
  seriesResistance,
  thinLensImage,
  waveSpeed,
} from "@/lib/physics";

describe("physics energy and force calculations", () => {
  it("computes kinetic, potential and heat energy", () => {
    expect(kineticEnergy(2, 2)).toBeCloseTo(4);
    expect(gravitationalPotentialEnergy(2, 9.8, 5)).toBeCloseTo(98);
    expect(heatEnergy(2, 4200, 10)).toBeCloseTo(84000);
    expect(kineticEnergy(-1, 2)).toBeNaN();
    expect(heatEnergy(1, 4200, Number.NaN)).toBeNaN();
  });

  it("models horizontal forces with static friction", () => {
    const stationary = horizontalForces({
      massKg: 5,
      appliedForce: 10,
      frictionCoefficient: 0.4,
    });
    expect(stationary).not.toBeNull();
    expect(stationary?.moving).toBe(false);
    expect(stationary?.friction).toBe(10);
    expect(stationary?.acceleration).toBe(0);

    const moving = horizontalForces({
      massKg: 5,
      appliedForce: 40,
      frictionCoefficient: 0.4,
    });
    expect(moving?.moving).toBe(true);
    expect(moving?.friction).toBeCloseTo(19.6);
    expect(moving?.netForce).toBeCloseTo(20.4);
    expect(moving?.acceleration).toBeCloseTo(4.08);

    expect(horizontalForces({ massKg: 0, appliedForce: 10, frictionCoefficient: 0.2 })).toBeNull();
    expect(horizontalForces({ massKg: 2, appliedForce: 10, frictionCoefficient: -1 })).toBeNull();
  });

  it("validates Newton's second law and friction helpers", () => {
    expect(netForce(4, 3)).toBe(12);
    expect(netForce(-4, 3)).toBeNaN();
    expect(frictionForce(0.5, 20)).toBe(10);
    expect(frictionForce(-0.5, 20)).toBeNaN();
  });
});

describe("projectile and wave calculations", () => {
  it("computes projectile metrics for a 45 degree launch", () => {
    const metrics = projectileMetrics(20, 45, 9.8);
    expect(metrics).not.toBeNull();
    expect(metrics?.flightTime).toBeCloseTo((2 * 20 * Math.sin(Math.PI / 4)) / 9.8);
    expect(metrics?.range).toBeCloseTo((400 * Math.sin(Math.PI / 2)) / 9.8);
    expect(metrics?.maxHeight).toBeCloseTo((400 * 0.5) / (2 * 9.8));
  });

  it("rejects invalid projectile inputs", () => {
    expect(projectileMetrics(20, -5, 9.8)).toBeNull();
    expect(projectileMetrics(20, 95, 9.8)).toBeNull();
    expect(projectileMetrics(20, 45, 0)).toBeNull();
    expect(projectileMetrics(Number.NaN, 45, 9.8)).toBeNull();
  });

  it("computes wave speed and rejects negative values", () => {
    expect(waveSpeed(2.5, 4)).toBeCloseTo(10);
    expect(waveSpeed(-2, 4)).toBeNaN();
  });
});

describe("collisions and conservation laws", () => {
  it("conserves momentum and kinetic energy for an elastic collision", () => {
    const result = collision1D({
      mass1: 2,
      velocity1: 4,
      mass2: 2,
      velocity2: 0,
      restitution: 1,
    });
    expect(result).not.toBeNull();
    expect(result?.v1).toBeCloseTo(0);
    expect(result?.v2).toBeCloseTo(4);
    expect(result?.momentumAfter).toBeCloseTo(result?.momentumBefore ?? Number.NaN);
    expect(result?.energyAfter).toBeCloseTo(result?.energyBefore ?? Number.NaN);
    expect(result?.energyLost).toBeCloseTo(0);
  });

  it("loses kinetic energy in a perfectly inelastic collision", () => {
    const result = collision1D({
      mass1: 2,
      velocity1: 4,
      mass2: 2,
      velocity2: 0,
      restitution: 0,
    });
    expect(result?.v1).toBeCloseTo(2);
    expect(result?.v2).toBeCloseTo(2);
    expect(result?.momentumAfter).toBeCloseTo(result?.momentumBefore ?? Number.NaN);
    expect(result?.energyLost).toBeGreaterThan(0);
  });

  it("rejects invalid collision inputs", () => {
    expect(
      collision1D({ mass1: 0, velocity1: 1, mass2: 1, velocity2: 0 })
    ).toBeNull();
    expect(
      collision1D({ mass1: 1, velocity1: 1, mass2: 1, velocity2: 0, restitution: 1.2 })
    ).toBeNull();
  });
});

describe("optics, electricity and magnetism", () => {
  it("uses the thin lens equation with sign conventions", () => {
    const converging = thinLensImage({ objectDistance: 30, focalLength: 10, objectHeight: 2 });
    expect(converging?.imageDistance).toBeCloseTo(15);
    expect(converging?.magnification).toBeCloseTo(-0.5);
    expect(converging?.real).toBe(true);
    expect(converging?.inverted).toBe(true);
    expect(converging?.imageHeight).toBeCloseTo(-1);

    const diverging = thinLensImage({ objectDistance: 20, focalLength: -10 });
    expect(diverging?.imageDistance).toBeCloseTo(-20 / 3);
    expect(diverging?.real).toBe(false);
    expect(diverging?.inverted).toBe(false);

    const atFocus = thinLensImage({ objectDistance: 10, focalLength: 10 });
    expect(atFocus?.atInfinity).toBe(true);
    expect(thinLensImage({ objectDistance: 0, focalLength: 10 })).toBeNull();
    expect(thinLensImage({ objectDistance: 10, focalLength: 0 })).toBeNull();
  });

  it("applies Ohm's law and resistor combinations", () => {
    expect(ohmVoltage(2, 6)).toBe(12);
    expect(ohmCurrent(12, 6)).toBe(2);
    expect(ohmCurrent(12, 0)).toBeNaN();
    expect(seriesResistance([2, 3, 5])).toBe(10);
    expect(parallelResistance([2, 2])).toBeCloseTo(1);
    expect(parallelResistance([2, 0])).toBeNaN();
  });

  it("computes the motor effect force with the sine factor", () => {
    expect(magneticForceOnWire(0.5, 4, 2, 90)).toBeCloseTo(4);
    expect(magneticForceOnWire(0.5, 4, 2, 30)).toBeCloseTo(2);
    expect(magneticForceOnWire(0.5, 4, 2, 0)).toBeCloseTo(0);
    expect(magneticForceOnWire(-0.5, 4, 2)).toBeNaN();
  });
});
