import type { Lesson } from "@/data/labs/types";

export type MathematicsPathway = "all" | "basic" | "core";

/**
 * Only lessons explicitly identified as Core-only are hidden from the Basic
 * view. Shared and not-yet-mapped lessons remain visible in both pathways
 * until the REB unit-by-unit mapping has been verified.
 */
export const CORE_ONLY_MATHEMATICS_LESSON_IDS = [
  "complex-numbers",
  "probability-distributions",
] as const;

const coreOnlyIds = new Set<string>(CORE_ONLY_MATHEMATICS_LESSON_IDS);

export function getMathematicsLessonsForPathway(
  lessons: readonly Lesson[],
  pathway: MathematicsPathway,
): Lesson[] {
  if (pathway !== "basic") return [...lessons];
  return lessons.filter((lesson) => !coreOnlyIds.has(lesson.id));
}


export function getHiddenMathematicsSimulationIds(
  pathway: MathematicsPathway,
): string[] {
  return pathway === "basic" ? ["complex-plane"] : [];
}
