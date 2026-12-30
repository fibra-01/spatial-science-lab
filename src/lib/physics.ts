export type ProjectileMetrics = {
  vx: number;
  vy: number;
  flightTime: number;
  range: number;
  maxHeight: number;
};

function finite(...values: number[]): boolean {
  return values.every((value) => Number.isFinite(value));
}

export function kineticEnergy(massKg: number, speedMs: number): number {
  if (!finite(massKg, speedMs) || massKg < 0 || speedMs < 0) return Number.NaN;
  return 0.5 * massKg * speedMs * speedMs;
}

export function gravitationalPotentialEnergy(
  massKg: number,
  gravity: number,
  heightM: number,
): number {
  if (!finite(massKg, gravity, heightM) || massKg < 0 || gravity <= 0 || heightM < 0) {
    return Number.NaN;
  }
  return massKg * gravity * heightM;
}

export function netForce(massKg: number, accelerationMs2: number): number {
  if (!finite(massKg, accelerationMs2) || massKg < 0) return Number.NaN;
  return massKg * accelerationMs2;
}

export function frictionForce(coefficient: number, normalForce: number): number {
  if (!finite(coefficient, normalForce) || coefficient < 0 || normalForce < 0) {
    return Number.NaN;
  }
  return coefficient * normalForce;
}

export type ForcesResult = {
  weight: number;
  normal: number;
  maxStaticFriction: number;
  friction: number;
  netForce: number;
  acceleration: number;
  moving: boolean;
};

/**
 * Horizontal block on a flat surface. If the applied force does not exceed
 * maximum static friction, the block stays at rest and friction balances the
 * applied force exactly. Once it moves, kinetic friction uses the same
 * coefficient (a deliberately simplified classroom model).
 */
export function horizontalForces(input: {
  massKg: number;
  appliedForce: number;
  frictionCoefficient: number;
  gravity?: number;
}): ForcesResult | null {
  const gravity = input.gravity ?? 9.8;
  const { massKg, appliedForce, frictionCoefficient } = input;
  if (
    !finite(massKg, appliedForce, frictionCoefficient, gravity) ||
    massKg <= 0 ||
    frictionCoefficient < 0 ||
    gravity <= 0
  ) {
    return null;
  }
  const weight = massKg * gravity;
  const normal = weight;
  const maxStaticFriction = frictionCoefficient * normal;
  const moving = appliedForce > maxStaticFriction + 1e-9;
  const friction = moving ? maxStaticFriction : appliedForce;
  const net = moving ? appliedForce - friction : 0;
  return {
    weight,
    normal,
    maxStaticFriction,
    friction,
    netForce: net,
    acceleration: net / massKg,
    moving,
  };
}

export function projectileMetrics(
  speedMs: number,
  angleDeg: number,
  gravity: number,
): ProjectileMetrics | null {
  if (
    !finite(speedMs, angleDeg, gravity) ||
    speedMs < 0 ||
    angleDeg < 0 ||
    angleDeg > 90 ||
    gravity <= 0
  ) {
    return null;
  }
  const theta = (angleDeg * Math.PI) / 180;
  const vx = speedMs * Math.cos(theta);
  const vy = speedMs * Math.sin(theta);
  const flightTime = (2 * vy) / gravity;
  return {
    vx,
    vy,
    flightTime,
    range: vx * flightTime,
    maxHeight: (vy * vy) / (2 * gravity),
  };
}

export type CollisionResult = {
  v1: number;
  v2: number;
  momentumBefore: number;
  momentumAfter: number;
  energyBefore: number;
  energyAfter: number;
  energyLost: number;
};

/**
 * One-dimensional collision with coefficient of restitution e in [0, 1].
 * e = 1 is perfectly elastic (kinetic energy conserved); e = 0 is perfectly
 * inelastic (the bodies move together). Momentum is conserved in every case.
 */
export function collision1D(input: {
  mass1: number;
  velocity1: number;
  mass2: number;
  velocity2: number;
  restitution?: number;
}): CollisionResult | null {
  const e = input.restitution ?? 1;
  const { mass1, velocity1, mass2, velocity2 } = input;
  if (
    !finite(mass1, velocity1, mass2, velocity2, e) ||
    mass1 <= 0 ||
    mass2 <= 0 ||
    e < 0 ||
    e > 1
  ) {
    return null;
  }
  const totalMass = mass1 + mass2;
  const momentumBefore = mass1 * velocity1 + mass2 * velocity2;
  const energyBefore =
    0.5 * mass1 * velocity1 * velocity1 + 0.5 * mass2 * velocity2 * velocity2;
  const v1 =
    (mass1 * velocity1 + mass2 * velocity2 - mass2 * e * (velocity1 - velocity2)) /
    totalMass;
  const v2 =
    (mass1 * velocity1 + mass2 * velocity2 + mass1 * e * (velocity1 - velocity2)) /
    totalMass;
  const momentumAfter = mass1 * v1 + mass2 * v2;
  const energyAfter = 0.5 * mass1 * v1 * v1 + 0.5 * mass2 * v2 * v2;
  return {
    v1,
    v2,
    momentumBefore,
    momentumAfter,
    energyBefore,
    energyAfter,
    energyLost: energyBefore - energyAfter,
  };
}

export type LensImage = {
  imageDistance: number;
  magnification: number;
  real: boolean;
  inverted: boolean;
  imageHeight: number;
  atInfinity: boolean;
};

/**
 * Thin lens / spherical mirror equation using the real-is-positive sign
 * convention: 1/f = 1/do + 1/di. A positive focal length is converging; a
 * negative focal length is diverging. di > 0 is a real image, di < 0 virtual.
 */
export function thinLensImage(input: {
  objectDistance: number;
  focalLength: number;
  objectHeight?: number;
}): LensImage | null {
  const { objectDistance, focalLength } = input;
  const objectHeight = input.objectHeight ?? 1;
  if (
    !finite(objectDistance, focalLength, objectHeight) ||
    objectDistance <= 0 ||
    focalLength === 0 ||
    objectHeight <= 0
  ) {
    return null;
  }
  if (Math.abs(objectDistance - focalLength) < 1e-12) {
    return {
      imageDistance: Number.POSITIVE_INFINITY,
      magnification: Number.NEGATIVE_INFINITY,
      real: false,
      inverted: false,
      imageHeight: Number.POSITIVE_INFINITY,
      atInfinity: true,
    };
  }
  const imageDistance = (focalLength * objectDistance) / (objectDistance - focalLength);
  const magnification = -imageDistance / objectDistance;
  const real = imageDistance > 0;
  return {
    imageDistance,
    magnification,
    real,
    inverted: magnification < 0,
    imageHeight: objectHeight * magnification,
    atInfinity: false,
  };
}

export function waveSpeed(frequencyHz: number, wavelengthM: number): number {
  if (!finite(frequencyHz, wavelengthM) || frequencyHz < 0 || wavelengthM < 0) {
    return Number.NaN;
  }
  return frequencyHz * wavelengthM;
}

export function heatEnergy(massKg: number, specificHeat: number, deltaT: number): number {
  if (!finite(massKg, specificHeat, deltaT) || massKg < 0 || specificHeat < 0) {
    return Number.NaN;
  }
  return massKg * specificHeat * deltaT;
}

export function ohmVoltage(currentA: number, resistanceOhm: number): number {
  if (!finite(currentA, resistanceOhm) || resistanceOhm < 0) return Number.NaN;
  return currentA * resistanceOhm;
}

export function ohmCurrent(voltageV: number, resistanceOhm: number): number {
  if (!finite(voltageV, resistanceOhm) || resistanceOhm <= 0) return Number.NaN;
  return voltageV / resistanceOhm;
}

export function seriesResistance(values: number[]): number {
  if (values.length === 0 || values.some((value) => !Number.isFinite(value) || value < 0)) {
    return Number.NaN;
  }
  return values.reduce((sum, value) => sum + value, 0);
}

export function parallelResistance(values: number[]): number {
  if (values.length === 0 || values.some((value) => !Number.isFinite(value) || value <= 0)) {
    return Number.NaN;
  }
  return 1 / values.reduce((sum, value) => sum + 1 / value, 0);
}

export function magneticForceOnWire(
  fluxDensity: number,
  current: number,
  length: number,
  angleDeg = 90,
): number {
  if (
    !finite(fluxDensity, current, length, angleDeg) ||
    fluxDensity < 0 ||
    length < 0
  ) {
    return Number.NaN;
  }
  return fluxDensity * current * length * Math.sin((angleDeg * Math.PI) / 180);
}
