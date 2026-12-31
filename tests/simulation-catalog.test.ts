import { describe, expect, it } from "vitest";
import {
  SIMULATION_CATALOG,
  getSimulationCount,
  getTotalSimulationCount,
  hasSimulation,
} from "@/data/labs/simulationCatalog";
import { aiLab } from "@/data/labs/ai";
import { biologyLab } from "@/data/labs/biology";
import { chemistryLab } from "@/data/labs/chemistry";
import { mathematicsLab } from "@/data/labs/mathematics";
import { physicsLab } from "@/data/labs/physics";
import { parseLabHash, virtualLabHash } from "@/lib/lab-navigation";

const LABS = [biologyLab, chemistryLab, physicsLab, mathematicsLab, aiLab];

const EXPECTED_SIMULATION_IDS = {
  biology: [
    "osmosis",
    "photosynthesis",
    "punnett",
    "selection",
    "cell-division",
    "dna",
    "body-explorer",
    "classification-key",
    "ecosystem",
  ],
  chemistry: [
    "atom-builder",
    "periodic-table",
    "molecule-gallery",
    "reaction-library",
    "formula-lab",
    "equation-balancer",
    "mole-bench",
    "ph-lab",
    "reaction-energy",
    "equilibrium",
    "carbon",
  ],
  physics: [
    "projectile",
    "circuit",
    "wave",
    "optics",
    "thermal",
    "magnet",
    "forces",
    "energy",
    "collisions",
    "lens-mirror",
    "ohm",
    "circular-motion",
    "shm-interference",
    "units",
  ],
  mathematics: [
    "function-graph",
    "vector-matrix",
    "triangle",
    "probability",
    "calculus",
    "root-finder",
    "equation-solver",
    "geometry",
    "statistics",
    "complex-plane",
    "sequences",
  ],
  ai: [
    "neuron",
    "classifier",
    "nlp",
    "fairness",
    "vision",
    "dataset",
    "ml-playground",
    "experiments",
  ],
} as const;

describe("simulation catalog counts", () => {
  it("reports the exact per-lab and total experiment counts", () => {
    expect(getSimulationCount("chemistry")).toBe(11);
    expect(getSimulationCount("biology")).toBe(9);
    expect(getSimulationCount("physics")).toBe(14);
    expect(getSimulationCount("mathematics")).toBe(11);
    expect(getSimulationCount("ai")).toBe(8);
    expect(getTotalSimulationCount()).toBe(53);
  });

  it("maps the expected simulation IDs to each of the five laboratories", () => {
    for (const lab of LABS) {
      expect(
        SIMULATION_CATALOG[lab.id].map((simulation) => simulation.id),
        `${lab.id} simulation mapping`,
      ).toEqual(EXPECTED_SIMULATION_IDS[lab.id]);
    }
  });
});

describe("lesson to simulation mappings", () => {
  it("references an existing simulation in the same lab for every lesson simulationId", () => {
    for (const lab of LABS) {
      for (const lesson of lab.lessons) {
        if (!lesson.simulationId) continue;
        expect(
          hasSimulation(lab.id, lesson.simulationId),
          `${lab.id}/${lesson.id} -> ${lesson.simulationId}`,
        ).toBe(true);
      }
    }
  });
});

describe("lab hash navigation", () => {
  it("parses direct virtual-lab simulation links", () => {
    expect(
      parseLabHash("#virtual/osmosis", {
        labId: "biology",
        lessonIds: biologyLab.lessons.map((lesson) => lesson.id),
      }),
    ).toEqual({ type: "tab", tabId: "virtual", simulationId: "osmosis" });
  });

  it("uses the default virtual lab when a simulation id is unknown or absent", () => {
    expect(
      parseLabHash("#virtual", {
        labId: "biology",
        lessonIds: biologyLab.lessons.map((lesson) => lesson.id),
      }),
    ).toEqual({ type: "tab", tabId: "virtual" });
    expect(
      parseLabHash("#virtual/not-a-simulation", {
        labId: "biology",
        lessonIds: biologyLab.lessons.map((lesson) => lesson.id),
      }),
    ).toEqual({ type: "tab", tabId: "virtual" });
  });

  it("preserves lesson, tab, extra-tab and empty hash behavior", () => {
    const options = {
      labId: "biology" as const,
      lessonIds: biologyLab.lessons.map((lesson) => lesson.id),
      extraTabIds: ["cell-course"],
    };
    expect(parseLabHash("#genetics", options)).toEqual({
      type: "lesson",
      lessonId: "genetics",
    });
    expect(parseLabHash("#quiz", options)).toEqual({ type: "tab", tabId: "quiz" });
    expect(parseLabHash("#cell-course", options)).toEqual({
      type: "tab",
      tabId: "cell-course",
    });
    expect(parseLabHash("", options)).toEqual({ type: "empty" });
    expect(parseLabHash("#unknown", options)).toEqual({ type: "unknown" });
    expect(virtualLabHash("dna")).toBe("#virtual/dna");
    expect(virtualLabHash(null)).toBe("#virtual");
  });
});
