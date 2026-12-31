import type { LabData } from "@/data/labs/types";
import type { ProgressState } from "@/lib/progress";

export function buildProgressExport(
  progress: ProgressState,
  labs: LabData[],
  exportedAt = new Date().toISOString(),
) {
  const lessons = labs.flatMap((lab) =>
    lab.lessons.map((lesson) => {
      const key = `${lab.id}:${lesson.id}`;
      const completion = progress.completedLessons[key];
      return {
        labId: lab.id,
        laboratory: lab.name,
        lessonId: lesson.id,
        lesson: lesson.title,
        level: lesson.level,
        completed: Boolean(completion),
        completedAt: completion?.completedAt ?? null,
        lastViewedAt: progress.lessonViews[key] ?? null,
      };
    }),
  );

  return {
    product: "Spatial Science Lab",
    formatVersion: 1,
    exportedAt,
    storage: "This browser only; this file is not uploaded anywhere.",
    summary: {
      laboratories: labs.length,
      lessons: lessons.length,
      completedLessons: lessons.filter((lesson) => lesson.completed).length,
      quizAttempts: progress.quizAttempts.length,
    },
    lessons,
    bestScores: progress.bestScores,
    quizAttempts: progress.quizAttempts,
    questionStats: progress.questionStats,
    lastLesson: progress.lastLesson,
  };
}
