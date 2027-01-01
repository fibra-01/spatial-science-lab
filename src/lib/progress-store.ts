"use client";

import { useSyncExternalStore } from "react";
import type { LessonLevel } from "@/data/labs/types";
import { LEGACY_CURRICULUM_ID_MAP } from "@/data/curriculum";
import {
  LEGACY_MASTER_PROGRESS_KEY,
  PROGRESS_STORAGE_KEY,
  createEmptyProgress,
  legacyLabLessonsKey,
  legacyLabQuizKey,
  migrateLegacyProgress,
  parseLessonKey,
  parseProgress,
  recordLessonComplete,
  recordLessonView,
  recordQuestionResult,
  recordQuizAttempt,
  resetLabProgress,
  type ProgressState,
  type QuizAttempt,
  type QuizAttemptAnswer,
} from "./progress";

const LAB_IDS = ["biology", "chemistry", "physics", "mathematics", "ai"] as const;
const EMPTY_PROGRESS = createEmptyProgress();

let stateCache: ProgressState | null = null;
let storageListenerAttached = false;
const listeners = new Set<() => void>();

function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage can be unavailable in private mode or blocked contexts.
  }
}

function safeRemove(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage failures.
  }
}

function emit(): void {
  for (const listener of listeners) listener();
}

function persistLegacyMirror(state: ProgressState): void {
  for (const labId of LAB_IDS) {
    const completed = Object.entries(state.completedLessons)
      .filter(([key]) => parseLessonKey(key)?.labId === labId)
      .map(([key]) => parseLessonKey(key)?.lessonId)
      .filter((id): id is string => Boolean(id));
    if (completed.length > 0) {
      safeSet(legacyLabLessonsKey(labId), JSON.stringify(completed));
    } else {
      safeRemove(legacyLabLessonsKey(labId));
    }

    const best = state.bestScores[labId];
    if (typeof best === "number") safeSet(legacyLabQuizKey(labId), String(best));
    else safeRemove(legacyLabQuizKey(labId));
  }
}

function persist(state: ProgressState): void {
  safeSet(PROGRESS_STORAGE_KEY, JSON.stringify(state));
  persistLegacyMirror(state);
}

function loadFromStorage(): ProgressState {
  const raw = safeGet(PROGRESS_STORAGE_KEY);
  if (raw !== null) {
    const parsed = parseProgress(raw);
    // A corrupt v2 payload falls back to an empty state instead of guessing.
    return parsed;
  }

  const labLessons: Record<string, string | null> = {};
  const labQuizBest: Record<string, string | null> = {};
  for (const labId of LAB_IDS) {
    labLessons[labId] = safeGet(legacyLabLessonsKey(labId));
    labQuizBest[labId] = safeGet(legacyLabQuizKey(labId));
  }
  const migrated = migrateLegacyProgress({
    labLessons,
    labQuizBest,
    masterCompleted: safeGet(LEGACY_MASTER_PROGRESS_KEY),
    legacyUnitMap: LEGACY_CURRICULUM_ID_MAP,
  });
  persist(migrated);
  return migrated;
}

function ensureState(): ProgressState {
  if (typeof window === "undefined") return EMPTY_PROGRESS;
  if (stateCache === null) {
    stateCache = loadFromStorage();
  }
  return stateCache;
}

function setState(next: ProgressState): void {
  stateCache = next;
  persist(next);
  emit();
}

function attachStorageListener(): void {
  if (storageListenerAttached || typeof window === "undefined") return;
  storageListenerAttached = true;
  window.addEventListener("storage", (event) => {
    if (
      event.key !== null &&
      event.key !== PROGRESS_STORAGE_KEY &&
      !LAB_IDS.some(
        (labId) =>
          event.key === legacyLabLessonsKey(labId) ||
          event.key === legacyLabQuizKey(labId),
      ) &&
      event.key !== LEGACY_MASTER_PROGRESS_KEY
    ) {
      return;
    }
    stateCache = loadFromStorage();
    emit();
  });
}

export function subscribeProgress(listener: () => void): () => void {
  listeners.add(listener);
  attachStorageListener();
  // Trigger hydration of the client cache after subscribing.
  if (typeof window !== "undefined" && stateCache === null) {
    stateCache = loadFromStorage();
    queueMicrotask(emit);
  }
  return () => {
    listeners.delete(listener);
  };
}

export function getProgressSnapshot(): ProgressState {
  return ensureState();
}

export function getProgressServerSnapshot(): ProgressState {
  return EMPTY_PROGRESS;
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(
    subscribeProgress,
    getProgressSnapshot,
    getProgressServerSnapshot,
  );
}

export function markLessonComplete(
  labId: string,
  lessonId: string,
  completed: boolean,
): void {
  const current = ensureState();
  if (typeof window === "undefined") return;
  setState(recordLessonComplete(current, labId, lessonId, completed));
}

export function markLessonViewed(labId: string, lessonId: string): void {
  const current = ensureState();
  if (typeof window === "undefined") return;
  setState(recordLessonView(current, labId, lessonId));
}

export function saveQuestionResult(input: {
  labId: string;
  lessonId: string;
  questionId: string;
  chosen: number;
  correct: boolean;
  difficulty: LessonLevel;
}): void {
  const current = ensureState();
  if (typeof window === "undefined") return;
  setState(recordQuestionResult(current, input));
}

export function saveQuizAttempt(
  attempt: Omit<QuizAttempt, "id" | "percent"> & { id?: string },
  options: { updateQuestionStats?: boolean } = {},
): void {
  const current = ensureState();
  if (typeof window === "undefined") return;
  const id =
    attempt.id ??
    `${attempt.labId}-${attempt.mode}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const total = Math.max(0, attempt.total);
  const score = Math.max(0, Math.min(attempt.score, total));
  const normalized: QuizAttempt = {
    ...attempt,
    id,
    score,
    total,
    percent: total > 0 ? Math.round((score / total) * 100) : 0,
    answers: attempt.answers as QuizAttemptAnswer[],
  };
  setState(recordQuizAttempt(current, normalized, options));
}

export function resetProgressForLab(
  labId: string,
  lessonIds: string[],
  questionIds: string[] = [],
): void {
  const current = ensureState();
  if (typeof window === "undefined") return;
  setState(resetLabProgress(current, labId, lessonIds, questionIds));
}

/** Test helper: clear in-memory cache so tests can re-read localStorage. */
export function __resetProgressStoreCache(): void {
  stateCache = null;
}
