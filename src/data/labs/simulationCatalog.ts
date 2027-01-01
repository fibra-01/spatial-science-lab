import type { LabId } from "./types";

export type SimulationDefinition = {
  id: string;
  label: string;
  blurb: string;
};

export const SIMULATION_CATALOG = {
  biology: [
    {
      id: "osmosis",
      label: "Osmosis lab",
      blurb: "Animal and plant cells in different solutions.",
    },
    {
      id: "photosynthesis",
      label: "Photosynthesis lab",
      blurb: "Light, CO₂ and temperature limiting factors.",
    },
    {
      id: "punnett",
      label: "Genetics lab",
      blurb: "Punnett squares and offspring sampling.",
    },
    {
      id: "selection",
      label: "Natural selection lab",
      blurb: "Allele frequency change across generations.",
    },
    {
      id: "cell-division",
      label: "Mitosis & meiosis",
      blurb: "Step through division stages and compare chromosome outcomes.",
    },
    {
      id: "dna",
      label: "DNA translation",
      blurb: "Transcribe a strand and translate codons into amino acids.",
    },
    {
      id: "body-explorer",
      label: "Body systems",
      blurb: "Organs, functions and homeostasis by organ system.",
    },
    {
      id: "classification-key",
      label: "Dichotomous key",
      blurb: "Identify broad organism groups through observable features.",
    },
    {
      id: "ecosystem",
      label: "Energy pyramid",
      blurb: "Trophic levels and the 10% energy rule.",
    },
  ],
  chemistry: [
    {
      id: "atom-builder",
      label: "Atom builder",
      blurb: "Protons, neutrons, electrons and shells.",
    },
    {
      id: "periodic-table",
      label: "Periodic table",
      blurb: "All 118 elements, groups, trends and substances.",
    },
    {
      id: "molecule-gallery",
      label: "3D molecules",
      blurb: "Shapes, bond angles and polarity.",
    },
    {
      id: "reaction-library",
      label: "Reaction library",
      blurb: "Explore 33 balanced equations and their chemistry.",
    },
    {
      id: "formula-lab",
      label: "Formula & molar mass",
      blurb: "Parse ions and hydrates; see composition by mass.",
    },
    {
      id: "equation-balancer",
      label: "Equation balancer",
      blurb: "Balance molecular and ionic equations with charge conservation.",
    },
    {
      id: "mole-bench",
      label: "Stoichiometry bench",
      blurb: "Limiting reagent, moles and yield.",
    },
    {
      id: "ph-lab",
      label: "pH & titration lab",
      blurb: "Mix acid and base safely.",
    },
    {
      id: "reaction-energy",
      label: "Reaction energy",
      blurb: "Exothermic vs endothermic enthalpy and energy diagrams.",
    },
    {
      id: "equilibrium",
      label: "Rates & equilibrium",
      blurb: "Haber process trade-offs.",
    },
    {
      id: "carbon",
      label: "Carbon footprint",
      blurb: "Environmental chemistry choices.",
    },
  ],
  physics: [
    {
      id: "projectile",
      label: "Projectile motion",
      blurb: "Vectors, gravity and trajectories.",
    },
    {
      id: "circuit",
      label: "Circuit lab",
      blurb: "Ohm's law, series and parallel.",
    },
    {
      id: "wave",
      label: "Wave generator",
      blurb: "Frequency, wavelength and speed.",
    },
    {
      id: "optics",
      label: "Optics bench",
      blurb: "Snell's law and total internal reflection.",
    },
    {
      id: "thermal",
      label: "Thermal lab",
      blurb: "Specific heat capacity and energy.",
    },
    {
      id: "magnet",
      label: "Magnetism lab",
      blurb: "Fields, compass and motor effect.",
    },
    {
      id: "forces",
      label: "Forces & friction",
      blurb: "Static friction, net force and Newton's second law.",
    },
    {
      id: "energy",
      label: "Energy & power",
      blurb: "Kinetic energy, potential energy and conservation.",
    },
    {
      id: "collisions",
      label: "Collisions",
      blurb: "Momentum and kinetic energy in 1D collisions.",
    },
    {
      id: "lens-mirror",
      label: "Lenses & mirrors",
      blurb: "Thin lens and spherical mirror image formation.",
    },
    {
      id: "ohm",
      label: "Ohm's law",
      blurb: "Relate voltage, current, resistance and power.",
    },
    {
      id: "circular-motion",
      label: "Circular motion & moments",
      blurb: "Centripetal force and rotational equilibrium.",
    },
    {
      id: "shm-interference",
      label: "SHM & wave interference",
      blurb: "Oscillation, superposition and diffraction.",
    },
    {
      id: "units",
      label: "Unit converter",
      blurb: "Convert length, mass, time, speed and energy.",
    },
  ],
  mathematics: [
    {
      id: "function-graph",
      label: "Function graph",
      blurb: "Quadratics, lines and waves with live parameters.",
    },
    {
      id: "vector-matrix",
      label: "Vectors & matrices",
      blurb: "2D vectors, dot products, determinants and inverses.",
    },
    {
      id: "triangle",
      label: "Triangle trig",
      blurb: "Sine, cosine and tangent in right triangles.",
    },
    {
      id: "probability",
      label: "Probability dice",
      blurb: "Theoretical vs experimental probability.",
    },
    {
      id: "calculus",
      label: "Calculus tangent",
      blurb: "Derivatives, tangents and curvature.",
    },
    {
      id: "root-finder",
      label: "Numerical roots",
      blurb: "Bisection and Newton–Raphson iteration.",
    },
    {
      id: "equation-solver",
      label: "Equation solver",
      blurb: "Quadratics, complex roots and 2 × 2 systems.",
    },
    {
      id: "geometry",
      label: "Geometry bench",
      blurb: "Area, surface area and volume of shapes.",
    },
    {
      id: "statistics",
      label: "Statistics explorer",
      blurb: "Mean, median, quartiles and frequency chart.",
    },
    {
      id: "complex-plane",
      label: "Complex plane",
      blurb: "Plot complex numbers, conjugates, modulus and argument.",
    },
    {
      id: "sequences",
      label: "Sequences & series",
      blurb: "Arithmetic and geometric progressions.",
    },
  ],
  ai: [
    {
      id: "neuron",
      label: "Neuron explorer",
      blurb: "Weights, bias and activation functions.",
    },
    {
      id: "classifier",
      label: "Perceptron trainer",
      blurb: "Train a linear classifier step by step.",
    },
    {
      id: "nlp",
      label: "Next-token lab",
      blurb: "Tokenisation, softmax and temperature.",
    },
    {
      id: "fairness",
      label: "Fairness evaluator",
      blurb: "Confusion matrix and group metrics.",
    },
    {
      id: "vision",
      label: "Convolution lab",
      blurb: "Filters, edges and feature maps.",
    },
    {
      id: "dataset",
      label: "Dataset explorer",
      blurb: "Inspect rows and make a reproducible train/test split.",
    },
    {
      id: "ml-playground",
      label: "ML playground",
      blurb: "Train linear regression with gradient descent.",
    },
    {
      id: "experiments",
      label: "Threshold experiment",
      blurb: "Trade-offs between precision and recall.",
    },
  ],
} as const satisfies Record<LabId, readonly SimulationDefinition[]>;

const LAB_IDS: readonly LabId[] = [
  "biology",
  "chemistry",
  "physics",
  "mathematics",
  "ai",
];

export function getSimulationCatalog(labId: LabId): readonly SimulationDefinition[] {
  return SIMULATION_CATALOG[labId];
}

export function getSimulationCount(labId: LabId): number {
  return SIMULATION_CATALOG[labId].length;
}

export function getTotalSimulationCount(): number {
  return LAB_IDS.reduce((total, labId) => total + getSimulationCount(labId), 0);
}

export function hasSimulation(labId: LabId, simulationId: string): boolean {
  return SIMULATION_CATALOG[labId].some((simulation) => simulation.id === simulationId);
}
