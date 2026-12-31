import { describe, expect, it } from "vitest";
import { mathematicsLab } from "@/data/labs/mathematics";
import {
  CORE_ONLY_MATHEMATICS_LESSON_IDS,
  getMathematicsLessonsForPathway,
  getHiddenMathematicsSimulationIds,
} from "@/lib/math-pathways";

describe("Mathematics pathway selection", () => {
  it("keeps all lessons in the all-content and Core views", () => {
    expect(getMathematicsLessonsForPathway(mathematicsLab.lessons, "all")).toHaveLength(mathematicsLab.lessons.length);
    expect(getMathematicsLessonsForPathway(mathematicsLab.lessons, "core")).toHaveLength(mathematicsLab.lessons.length);
  });

  it("hides only explicitly Core-only lessons in the Basic view", () => {
    const basicLessons = getMathematicsLessonsForPathway(mathematicsLab.lessons, "basic");
    const basicIds = new Set(basicLessons.map((lesson) => lesson.id));

    for (const id of CORE_ONLY_MATHEMATICS_LESSON_IDS) {
      expect(basicIds.has(id)).toBe(false);
    }
    expect(basicIds.has("algebra-equations")).toBe(true);
    expect(basicIds.has("sets-counting")).toBe(true);
  });

  it("hides Core-only virtual experiments in the Basic view", () => {
    expect(getHiddenMathematicsSimulationIds("basic")).toContain("complex-plane");
    expect(getHiddenMathematicsSimulationIds("core")).toEqual([]);
    expect(getHiddenMathematicsSimulationIds("all")).toEqual([]);
  });

  it("does not mutate the source curriculum data", () => {
    const originalIds = mathematicsLab.lessons.map((lesson) => lesson.id);
    getMathematicsLessonsForPathway(mathematicsLab.lessons, "basic");
    expect(mathematicsLab.lessons.map((lesson) => lesson.id)).toEqual(originalIds);
  });
});
