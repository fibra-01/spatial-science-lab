import { describe, expect, it } from "vitest";
import {
  PROGRESS_VERSION,
  computeLabSummary,
  computeTopicMastery,
  createEmptyProgress,
  getLessonCompletion,
  getQuestionDifficulty,
  getRecentQuizAttempts,
  getResumeTarget,
  lessonKey,
  migrateLegacyProgress,
  parseProgress,
  recordLessonComplete,
  recordLessonView,
  recordQuestionResult,
  recordQuizAttempt,
  resetLabProgress,
  type QuizAttempt,
} from "@/lib/progress";

const lesson = {
  id: "cell-biology",
  title: "Cell Biology",
  level: "Foundation" as const,
  quiz: [{ id: "bio-cell-1" }, { id: "bio-cell-2" }],
};

describe("progress parsing, safety and migration", () => {
  it("returns a clean empty state for missing, corrupt or legacy-shaped data", () => {
    expect(parseProgress(null)).toEqual(createEmptyProgress());
    expect(parseProgress("")).toEqual(createEmptyProgress());
    expect(parseProgress("{not json")).toEqual(createEmptyProgress());
    expect(parseProgress(JSON.stringify({ completedLessons: ["x"] }))).toEqual(
      createEmptyProgress(),
    );
    expect(parseProgress(JSON.stringify({ version: 1, completed: ["x"] }))).toEqual(
      createEmptyProgress(),
    );
  });

  it("parses valid v2 data and discards malformed entries", () => {
    const raw = JSON.stringify({
      version: PROGRESS_VERSION,
      completedLessons: {
        "biology:cell-biology": { completedAt: "2026-01-01T00:00:00.000Z", source: "activity" },
        broken: { completedAt: "2026-01-01T00:00:00.000Z" },
      },
      lessonViews: { "biology:cell-biology": "2026-01-02T00:00:00.000Z", bad: 3 },
      lastLesson: {
        labId: "biology",
        lessonId: "cell-biology",
        viewedAt: "2026-01-02T00:00:00.000Z",
      },
      quizAttempts: [
        {
          id: "a1",
          labId: "biology",
          mode: "lesson",
          lessonId: "cell-biology",
          score: 2,
          total: 2,
          percent: 100,
          completedAt: "2026-01-03T00:00:00.000Z",
          answers: [],
        },
        { id: "bad", labId: "biology", mode: "lesson", score: 5, total: 2 },
      ],
      bestScores: { biology: 90, chemistry: 150, physics: "high" },
      questionStats: {
        "bio-cell-1": {
          attempts: 2,
          correct: 1,
          lastCorrect: false,
          lastChosen: 2,
          lastAttemptAt: "2026-01-03T00:00:00.000Z",
          difficulty: "Advanced",
        },
        broken: { attempts: 1, correct: 2 },
      },
    });
    const parsed = parseProgress(raw);
    expect(Object.keys(parsed.completedLessons)).toEqual(["biology:cell-biology"]);
    expect(parsed.quizAttempts).toHaveLength(1);
    expect(parsed.bestScores).toEqual({ biology: 90 });
    expect(parsed.questionStats["bio-cell-1"]?.difficulty).toBe("Advanced");
    expect(parsed.questionStats.broken).toBeUndefined();
    expect(getResumeTarget(parsed)?.lessonId).toBe("cell-biology");
  });

  it("migrates legacy lab lessons, master progress and quiz bests without inventing data", () => {
    const migrated = migrateLegacyProgress({
      labLessons: { biology: JSON.stringify(["cell-biology", "unknown"]) },
      masterCompleted: JSON.stringify(["mathematics-sequences-and-series", "unknown-id"]),
      labQuizBest: { biology: "85", chemistry: "120", physics: "bad" },
      legacyUnitMap: { "mathematics-sequences-and-series": "mathematics:sequences-series" },
      migratedAt: "2026-02-01T00:00:00.000Z",
    });
    expect(getLessonCompletion(migrated, "biology", "cell-biology")).toEqual({
      completedAt: "2026-02-01T00:00:00.000Z",
      source: "legacy",
    });
    expect(getLessonCompletion(migrated, "mathematics", "sequences-series")).not.toBeNull();
    expect(migrated.bestScores).toEqual({ biology: 85 });
    expect(migrated.quizAttempts).toEqual([]);
    expect(getLessonCompletion(migrated, "biology", "null")).toBeNull();
  });
});

describe("recording activity, mastery and reset", () => {
  it("records completions, views and question statistics", () => {
    let state = createEmptyProgress();
    state = recordLessonComplete(state, "biology", "cell-biology", true, "2026-03-01T00:00:00.000Z");
    expect(getLessonCompletion(state, "biology", "cell-biology")?.completedAt).toBe(
      "2026-03-01T00:00:00.000Z",
    );

    const viewed = recordLessonView(state, "biology", "cell-biology", "2026-03-02T00:00:00.000Z");
    expect(getResumeTarget(viewed)).toEqual({
      labId: "biology",
      lessonId: "cell-biology",
      viewedAt: "2026-03-02T00:00:00.000Z",
    });

    let withStats = recordQuestionResult(viewed, {
      labId: "biology",
      lessonId: "cell-biology",
      questionId: "bio-cell-1",
      chosen: 0,
      correct: true,
      difficulty: "Foundation",
      at: "2026-03-03T00:00:00.000Z",
    });
    withStats = recordQuestionResult(withStats, {
      labId: "biology",
      lessonId: "cell-biology",
      questionId: "bio-cell-1",
      chosen: 1,
      correct: false,
      difficulty: "Foundation",
      at: "2026-03-04T00:00:00.000Z",
    });
    expect(withStats.questionStats["bio-cell-1"]).toMatchObject({
      attempts: 2,
      correct: 1,
      lastCorrect: false,
      lastChosen: 1,
    });

    const uncompleted = recordLessonComplete(withStats, "biology", "cell-biology", false);
    expect(getLessonCompletion(uncompleted, "biology", "cell-biology")).toBeNull();
  });

  it("records quiz attempts, best scores, history and mastery", () => {
    const attempt: QuizAttempt = {
      id: "attempt-1",
      labId: "biology",
      mode: "arena",
      score: 1,
      total: 2,
      percent: 50,
      completedAt: "2026-03-05T00:00:00.000Z",
      answers: [
        {
          questionId: "bio-cell-1",
          lessonId: "cell-biology",
          chosen: 0,
          correct: true,
          difficulty: "Foundation",
        },
        {
          questionId: "bio-cell-2",
          lessonId: "cell-biology",
          chosen: 1,
          correct: false,
          difficulty: "Intermediate",
        },
      ],
    };
    let state = createEmptyProgress();
    state = recordQuizAttempt(state, attempt);
    expect(state.bestScores.biology).toBe(50);
    expect(state.questionStats["bio-cell-1"]?.attempts).toBe(1);
    expect(state.questionStats["bio-cell-2"]?.lastCorrect).toBe(false);

    state = recordQuizAttempt(state, {
      ...attempt,
      id: "attempt-2",
      mode: "lesson",
      lessonId: "cell-biology",
      score: 2,
      percent: 100,
      completedAt: "2026-03-06T00:00:00.000Z",
    });
    // Lesson checks do not overwrite the Quiz Arena best.
    expect(state.bestScores.biology).toBe(50);
    expect(getRecentQuizAttempts(state, "biology", 1)[0].id).toBe("attempt-2");
    expect(state.quizAttempts).toHaveLength(2);

    const summary = computeLabSummary(state, "biology", [lesson]);
    expect(summary.completedLessons).toBe(0);
    expect(summary.bestScore).toBe(50);
    expect(summary.quizAttempts).toBe(2);
    expect(summary.averageQuizPercent).toBe(75);

    state = recordLessonComplete(state, "biology", "cell-biology", true);
    const mastery = computeTopicMastery(state, "biology", lesson);
    expect(mastery.completed).toBe(true);
    expect(mastery.attempts).toBe(4); // two attempts per question from two quiz attempts
    expect(mastery.accuracy).toBeCloseTo(0.5);
    expect(mastery.mastery).toBe(70);
    expect(mastery.label).toBe("Developing");
  });

  it("resets only the requested lab and keeps other subjects", () => {
    let state = createEmptyProgress();
    state = recordLessonComplete(state, "biology", "cell-biology", true);
    state = recordLessonComplete(state, "chemistry", "atomic-structure", true);
    state = recordQuizAttempt(state, {
      id: "a",
      labId: "biology",
      mode: "arena",
      score: 2,
      total: 2,
      percent: 100,
      completedAt: "2026-03-01T00:00:00.000Z",
      answers: [],
    });
    const reset = resetLabProgress(state, "biology", ["cell-biology"], ["bio-cell-1"]);
    expect(getLessonCompletion(reset, "biology", "cell-biology")).toBeNull();
    expect(getLessonCompletion(reset, "chemistry", "atomic-structure")).not.toBeNull();
    expect(reset.bestScores.biology).toBeUndefined();
    expect(reset.quizAttempts).toHaveLength(0);
  });

  it("falls back to lesson level for question difficulty", () => {
    expect(getQuestionDifficulty({}, "Advanced")).toBe("Advanced");
    expect(getQuestionDifficulty({ difficulty: "Foundation" }, "Advanced")).toBe("Foundation");
    expect(lessonKey("biology", "cell-biology")).toBe("biology:cell-biology");
  });
});
