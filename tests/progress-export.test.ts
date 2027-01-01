import { describe, expect, it } from "vitest";
import { biologyLab } from "@/data/labs/biology";
import { chemistryLab } from "@/data/labs/chemistry";
import { createEmptyProgress, recordLessonComplete, recordLessonView, recordQuizAttempt } from "@/lib/progress";
import { buildProgressExport } from "@/lib/progress-export";

describe("student progress export", () => {
  it("includes lesson completion, viewing history and quiz records without changing the source state", () => {
    const initial = createEmptyProgress();
    const viewed = recordLessonView(initial, "biology", biologyLab.lessons[0].id);
    const completed = recordLessonComplete(viewed, "biology", biologyLab.lessons[0].id, true);
    const progress = recordQuizAttempt(completed, {
      id: "attempt-1",
      labId: "biology",
      mode: "lesson",
      lessonId: biologyLab.lessons[0].id,
      score: 1,
      total: 2,
      percent: 50,
      completedAt: "2026-12-31T12:00:00.000Z",
      answers: [],
    });

    const exported = buildProgressExport(progress, [biologyLab, chemistryLab], "2026-12-31T13:00:00.000Z");

    expect(exported.formatVersion).toBe(1);
    expect(exported.exportedAt).toBe("2026-12-31T13:00:00.000Z");
    expect(exported.summary).toEqual({
      laboratories: 2,
      lessons: biologyLab.lessons.length + chemistryLab.lessons.length,
      completedLessons: 1,
      quizAttempts: 1,
    });
    const completedLesson = exported.lessons.find((lesson) => lesson.lessonId === biologyLab.lessons[0].id);
    expect(completedLesson).toMatchObject({
      labId: "biology",
      completed: true,
    });
    expect(completedLesson?.completedAt).toEqual(expect.any(String));
    expect(Number.isNaN(Date.parse(completedLesson?.completedAt ?? ""))).toBe(false);
    expect(exported.quizAttempts).toHaveLength(1);
    expect(initial.completedLessons).toEqual({});
  });

  it("exports an honest empty record when a learner has not started", () => {
    const exported = buildProgressExport(createEmptyProgress(), [biologyLab], "2026-12-31T13:00:00.000Z");
    expect(exported.summary.completedLessons).toBe(0);
    expect(exported.summary.quizAttempts).toBe(0);
    expect(exported.lessons.every((lesson) => !lesson.completed && lesson.completedAt === null)).toBe(true);
  });
});
