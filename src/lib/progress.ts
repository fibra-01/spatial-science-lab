import type { LessonLevel } from "@/data/labs/types";

export const PROGRESS_VERSION = 2 as const;
export const PROGRESS_STORAGE_KEY = "ssl-progress-v2";
export const LEGACY_MASTER_PROGRESS_KEY = "spatial-science-lab-master-progress";

export function legacyLabLessonsKey(labId: string): string {
  return `ssl-lab-${labId}-lessons-v1`;
}

export function legacyLabQuizKey(labId: string): string {
  return `ssl-lab-${labId}-quiz-best-v1`;
}

export function lessonKey(labId: string, lessonId: string): string {
  return `${labId}:${lessonId}`;
}

export function parseLessonKey(key: string): { labId: string; lessonId: string } | null {
  const separator = key.indexOf(":");
  if (separator <= 0 || separator === key.length - 1) return null;
  return { labId: key.slice(0, separator), lessonId: key.slice(separator + 1) };
}

export type LessonCompletion = {
  completedAt: string;
  source?: "activity" | "legacy";
};

export type QuestionStat = {
  attempts: number;
  correct: number;
  lastCorrect: boolean;
  lastChosen: number | null;
  lastAttemptAt: string;
  difficulty: LessonLevel;
};

export type QuizAttemptAnswer = {
  questionId: string;
  lessonId: string;
  chosen: number;
  correct: boolean;
  difficulty: LessonLevel;
};

export type QuizAttemptMode = "arena" | "lesson";

export type QuizAttempt = {
  id: string;
  labId: string;
  mode: QuizAttemptMode;
  lessonId?: string;
  score: number;
  total: number;
  percent: number;
  completedAt: string;
  answers: QuizAttemptAnswer[];
};

export type ProgressState = {
  version: typeof PROGRESS_VERSION;
  completedLessons: Record<string, LessonCompletion>;
  lessonViews: Record<string, string>;
  lastLesson: { labId: string; lessonId: string; viewedAt: string } | null;
  quizAttempts: QuizAttempt[];
  bestScores: Record<string, number>;
  questionStats: Record<string, QuestionStat>;
};

const MAX_QUIZ_ATTEMPTS = 200;
const VALID_LEVELS: LessonLevel[] = ["Foundation", "Intermediate", "Advanced"];

export function createEmptyProgress(): ProgressState {
  return {
    version: PROGRESS_VERSION,
    completedLessons: {},
    lessonViews: {},
    lastLesson: null,
    quizAttempts: [],
    bestScores: {},
    questionStats: {},
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asNonNegativeInteger(value: unknown): number | null {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 ? value : null;
}

function asDifficulty(value: unknown): LessonLevel {
  return VALID_LEVELS.includes(value as LessonLevel) ? (value as LessonLevel) : "Foundation";
}

function normalizeAttempt(value: unknown): QuizAttempt | null {
  if (!isRecord(value)) return null;
  if (typeof value.id !== "string" || typeof value.labId !== "string") return null;
  if (value.mode !== "arena" && value.mode !== "lesson") return null;
  const score = asNonNegativeInteger(value.score);
  const total = asNonNegativeInteger(value.total);
  if (score === null || total === null || total === 0 || score > total) return null;
  if (typeof value.completedAt !== "string") return null;
  const answers: QuizAttemptAnswer[] = [];
  if (Array.isArray(value.answers)) {
    for (const raw of value.answers) {
      if (!isRecord(raw)) continue;
      if (
        typeof raw.questionId !== "string" ||
        typeof raw.lessonId !== "string" ||
        typeof raw.chosen !== "number" ||
        !Number.isInteger(raw.chosen) ||
        raw.chosen < 0 ||
        typeof raw.correct !== "boolean"
      ) {
        continue;
      }
      answers.push({
        questionId: raw.questionId,
        lessonId: raw.lessonId,
        chosen: raw.chosen,
        correct: raw.correct,
        difficulty: asDifficulty(raw.difficulty),
      });
    }
  }
  const normalized: QuizAttempt = {
    id: value.id,
    labId: value.labId,
    mode: value.mode,
    score,
    total,
    percent: Math.round((score / total) * 100),
    completedAt: value.completedAt,
    answers,
  };
  if (typeof value.lessonId === "string" && value.lessonId) {
    normalized.lessonId = value.lessonId;
  }
  return normalized;
}

/**
 * Parse persisted progress safely. Missing, corrupt or legacy-shaped JSON
 * yields an empty progress state rather than throwing or inventing scores.
 */
export function parseProgress(raw: string | null | undefined): ProgressState {
  if (typeof raw !== "string" || !raw.trim()) return createEmptyProgress();
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return createEmptyProgress();
  }
  if (!isRecord(parsed) || parsed.version !== PROGRESS_VERSION) {
    return createEmptyProgress();
  }

  const state = createEmptyProgress();

  if (isRecord(parsed.completedLessons)) {
    for (const [key, value] of Object.entries(parsed.completedLessons)) {
      if (!parseLessonKey(key)) continue;
      if (isRecord(value) && typeof value.completedAt === "string") {
        state.completedLessons[key] = {
          completedAt: value.completedAt,
          source: value.source === "legacy" ? "legacy" : "activity",
        };
      }
    }
  }

  if (isRecord(parsed.lessonViews)) {
    for (const [key, value] of Object.entries(parsed.lessonViews)) {
      if (parseLessonKey(key) && typeof value === "string") {
        state.lessonViews[key] = value;
      }
    }
  }

  if (isRecord(parsed.lastLesson)) {
    const { labId, lessonId, viewedAt } = parsed.lastLesson;
    if (
      typeof labId === "string" &&
      typeof lessonId === "string" &&
      typeof viewedAt === "string"
    ) {
      state.lastLesson = { labId, lessonId, viewedAt };
    }
  }

  if (Array.isArray(parsed.quizAttempts)) {
    state.quizAttempts = parsed.quizAttempts
      .map(normalizeAttempt)
      .filter((attempt): attempt is QuizAttempt => attempt !== null)
      .slice(-MAX_QUIZ_ATTEMPTS);
  }

  if (isRecord(parsed.bestScores)) {
    for (const [labId, value] of Object.entries(parsed.bestScores)) {
      if (
        typeof value === "number" &&
        Number.isFinite(value) &&
        value >= 0 &&
        value <= 100
      ) {
        state.bestScores[labId] = Math.round(value);
      }
    }
  }

  if (isRecord(parsed.questionStats)) {
    for (const [questionId, value] of Object.entries(parsed.questionStats)) {
      if (!isRecord(value)) continue;
      const attempts = asNonNegativeInteger(value.attempts);
      const correct = asNonNegativeInteger(value.correct);
      if (attempts === null || correct === null || correct > attempts) continue;
      if (typeof value.lastCorrect !== "boolean" || typeof value.lastAttemptAt !== "string") {
        continue;
      }
      state.questionStats[questionId] = {
        attempts,
        correct,
        lastCorrect: value.lastCorrect,
        lastChosen:
          typeof value.lastChosen === "number" && Number.isInteger(value.lastChosen)
            ? value.lastChosen
            : null,
        lastAttemptAt: value.lastAttemptAt,
        difficulty: asDifficulty(value.difficulty),
      };
    }
  }

  return state;
}

export type LegacyProgressInput = {
  /** Raw values keyed by lab ID from `ssl-lab-${labId}-lessons-v1`. */
  labLessons?: Record<string, string | null | undefined>;
  /** Raw values keyed by lab ID from `ssl-lab-${labId}-quiz-best-v1`. */
  labQuizBest?: Record<string, string | null | undefined>;
  /** Raw JSON array from `spatial-science-lab-master-progress`. */
  masterCompleted?: string | null;
  /** Map of legacy curriculum unit IDs to `labId:lessonId` keys. */
  legacyUnitMap?: Record<string, string>;
  migratedAt?: string;
};

function parseStringArray(raw: string | null | undefined): unknown[] {
  if (typeof raw !== "string" || !raw.trim()) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Migrate progress written by earlier versions into one store. Only real
 * recorded completions/scores are carried over; nothing is invented.
 */
export function migrateLegacyProgress(input: LegacyProgressInput): ProgressState {
  const state = createEmptyProgress();
  const migratedAt = input.migratedAt ?? new Date().toISOString();
  const map = input.legacyUnitMap ?? {};

  if (input.labLessons) {
    for (const [labId, raw] of Object.entries(input.labLessons)) {
      for (const item of parseStringArray(raw)) {
        if (typeof item !== "string" || !item.trim()) continue;
        const key = lessonKey(labId, item);
        state.completedLessons[key] = { completedAt: migratedAt, source: "legacy" };
      }
    }
  }

  if (input.masterCompleted) {
    for (const item of parseStringArray(input.masterCompleted)) {
      if (typeof item !== "string" || !item.trim()) continue;
      const mapped = map[item];
      if (mapped && parseLessonKey(mapped)) {
        state.completedLessons[mapped] = { completedAt: migratedAt, source: "legacy" };
      }
    }
  }

  if (input.labQuizBest) {
    for (const [labId, raw] of Object.entries(input.labQuizBest)) {
      if (typeof raw !== "string" || !raw.trim()) continue;
      const score = Number(raw);
      if (Number.isFinite(score) && score >= 0 && score <= 100) {
        state.bestScores[labId] = Math.round(score);
      }
    }
  }

  return state;
}

export function recordLessonComplete(
  state: ProgressState,
  labId: string,
  lessonId: string,
  completed: boolean,
  at: string = new Date().toISOString(),
): ProgressState {
  const key = lessonKey(labId, lessonId);
  const completedLessons = { ...state.completedLessons };
  if (completed) {
    completedLessons[key] = { completedAt: at, source: "activity" };
  } else {
    delete completedLessons[key];
  }
  return { ...state, completedLessons };
}

export function recordLessonView(
  state: ProgressState,
  labId: string,
  lessonId: string,
  at: string = new Date().toISOString(),
): ProgressState {
  const key = lessonKey(labId, lessonId);
  return {
    ...state,
    lessonViews: { ...state.lessonViews, [key]: at },
    lastLesson: { labId, lessonId, viewedAt: at },
  };
}

export function recordQuestionResult(
  state: ProgressState,
  input: {
    labId: string;
    lessonId: string;
    questionId: string;
    chosen: number;
    correct: boolean;
    difficulty: LessonLevel;
    at?: string;
  },
): ProgressState {
  const at = input.at ?? new Date().toISOString();
  const previous = state.questionStats[input.questionId];
  const stat: QuestionStat = {
    attempts: (previous?.attempts ?? 0) + 1,
    correct: (previous?.correct ?? 0) + (input.correct ? 1 : 0),
    lastCorrect: input.correct,
    lastChosen: input.chosen,
    lastAttemptAt: at,
    difficulty: input.difficulty,
  };
  return {
    ...state,
    questionStats: { ...state.questionStats, [input.questionId]: stat },
  };
}

export function recordQuizAttempt(
  state: ProgressState,
  attempt: QuizAttempt,
  options: { updateQuestionStats?: boolean } = {},
): ProgressState {
  const updateQuestionStats = options.updateQuestionStats ?? true;
  const attempts = [...state.quizAttempts, attempt].slice(-MAX_QUIZ_ATTEMPTS);
  const next: ProgressState = { ...state, quizAttempts: attempts };

  if (attempt.mode === "arena") {
    const previousBest = state.bestScores[attempt.labId] ?? -1;
    if (attempt.percent > previousBest) {
      next.bestScores = { ...state.bestScores, [attempt.labId]: attempt.percent };
    }
  }

  if (updateQuestionStats) {
    const stats = { ...state.questionStats };
    for (const answer of attempt.answers) {
      const previous = stats[answer.questionId];
      stats[answer.questionId] = {
        attempts: (previous?.attempts ?? 0) + 1,
        correct: (previous?.correct ?? 0) + (answer.correct ? 1 : 0),
        lastCorrect: answer.correct,
        lastChosen: answer.chosen,
        lastAttemptAt: attempt.completedAt,
        difficulty: answer.difficulty,
      };
    }
    next.questionStats = stats;
  }

  return next;
}

export function resetLabProgress(
  state: ProgressState,
  labId: string,
  lessonIds: string[],
  questionIds: string[] = [],
): ProgressState {
  const completedLessons = { ...state.completedLessons };
  const lessonViews = { ...state.lessonViews };
  for (const lessonId of lessonIds) {
    const key = lessonKey(labId, lessonId);
    delete completedLessons[key];
    delete lessonViews[key];
  }
  const questionStats = { ...state.questionStats };
  for (const questionId of questionIds) delete questionStats[questionId];
  const bestScores = { ...state.bestScores };
  delete bestScores[labId];
  return {
    ...state,
    completedLessons,
    lessonViews,
    lastLesson:
      state.lastLesson?.labId === labId ? null : state.lastLesson,
    quizAttempts: state.quizAttempts.filter((attempt) => attempt.labId !== labId),
    bestScores,
    questionStats,
  };
}

export function getLessonCompletion(
  state: ProgressState,
  labId: string,
  lessonId: string,
): LessonCompletion | null {
  return state.completedLessons[lessonKey(labId, lessonId)] ?? null;
}

export type LessonProgressInput = {
  id: string;
  title: string;
  level: LessonLevel;
  quiz: { id: string }[];
};

export type TopicMastery = {
  lessonId: string;
  title: string;
  completed: boolean;
  attempts: number;
  accuracy: number | null;
  mastery: number;
  label: "Not started" | "Starting" | "Developing" | "Strong";
};

export function computeTopicMastery(
  state: ProgressState,
  labId: string,
  lesson: LessonProgressInput,
): TopicMastery {
  const completed = Boolean(getLessonCompletion(state, labId, lesson.id));
  let attempts = 0;
  let correct = 0;
  for (const question of lesson.quiz) {
    const stat = state.questionStats[question.id];
    if (!stat) continue;
    attempts += stat.attempts;
    correct += stat.correct;
  }
  const accuracy = attempts > 0 ? correct / attempts : null;
  let mastery = 0;
  if (attempts > 0 || completed) {
    mastery = Math.round((completed ? 40 : 0) + (accuracy !== null ? 60 * accuracy : 0));
  }
  const label: TopicMastery["label"] =
    mastery === 0
      ? "Not started"
      : mastery >= 80
        ? "Strong"
        : mastery >= 50
          ? "Developing"
          : "Starting";
  return {
    lessonId: lesson.id,
    title: lesson.title,
    completed,
    attempts,
    accuracy,
    mastery,
    label,
  };
}

export type LabProgressSummary = {
  labId: string;
  totalLessons: number;
  completedLessons: number;
  percent: number;
  bestScore: number | null;
  quizAttempts: number;
  averageQuizPercent: number | null;
  topics: TopicMastery[];
};

export function computeLabSummary(
  state: ProgressState,
  labId: string,
  lessons: LessonProgressInput[],
): LabProgressSummary {
  const completedLessons = lessons.filter((lesson) =>
    Boolean(getLessonCompletion(state, labId, lesson.id)),
  ).length;
  const attempts = state.quizAttempts.filter((attempt) => attempt.labId === labId);
  const averageQuizPercent =
    attempts.length > 0
      ? Math.round(
          attempts.reduce((sum, attempt) => sum + attempt.percent, 0) / attempts.length,
        )
      : null;
  return {
    labId,
    totalLessons: lessons.length,
    completedLessons,
    percent: lessons.length ? Math.round((completedLessons / lessons.length) * 100) : 0,
    bestScore: state.bestScores[labId] ?? null,
    quizAttempts: attempts.length,
    averageQuizPercent,
    topics: lessons.map((lesson) => computeTopicMastery(state, labId, lesson)),
  };
}

export function getRecentQuizAttempts(
  state: ProgressState,
  labId?: string,
  limit = 10,
): QuizAttempt[] {
  return state.quizAttempts
    .filter((attempt) => !labId || attempt.labId === labId)
    .slice(-limit)
    .reverse();
}

export function getResumeTarget(
  state: ProgressState,
): { labId: string; lessonId: string; viewedAt: string } | null {
  return state.lastLesson;
}

export function getQuestionDifficulty(
  question: { difficulty?: LessonLevel },
  lessonLevel: LessonLevel,
): LessonLevel {
  return question.difficulty ?? lessonLevel;
}
