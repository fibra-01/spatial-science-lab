// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  __resetProgressStoreCache,
  getProgressSnapshot,
  markLessonComplete,
  subscribeProgress,
} from "@/lib/progress-store";
import { PROGRESS_STORAGE_KEY } from "@/lib/progress";

beforeEach(() => {
  window.localStorage.clear();
  __resetProgressStoreCache();
});

afterEach(() => {
  vi.restoreAllMocks();
  __resetProgressStoreCache();
});

describe("browser progress storage", () => {
  it("persists lesson completion in the unified store", () => {
    markLessonComplete("biology", "cell-biology", true);
    const state = getProgressSnapshot();
    expect(state.completedLessons["biology:cell-biology"]).toBeDefined();
    const persisted = JSON.parse(window.localStorage.getItem(PROGRESS_STORAGE_KEY) ?? "{}");
    expect(persisted.completedLessons["biology:cell-biology"]).toBeDefined();
  });

  it("refreshes the current tab when another tab clears browser storage", () => {
    const unsubscribe = subscribeProgress(() => undefined);
    markLessonComplete("biology", "cell-biology", true);
    expect(getProgressSnapshot().completedLessons["biology:cell-biology"]).toBeDefined();

    window.localStorage.clear();
    window.dispatchEvent(new StorageEvent("storage", { key: null }));

    expect(getProgressSnapshot().completedLessons).toEqual({});
    unsubscribe();
  });

  it("falls back safely when browser storage reads and writes are blocked", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("Storage access denied");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage access denied");
    });
    vi.spyOn(Storage.prototype, "removeItem").mockImplementation(() => {
      throw new Error("Storage access denied");
    });

    markLessonComplete("physics", "kinematics", true);
    expect(getProgressSnapshot().completedLessons["physics:kinematics"]).toBeDefined();
  });

  it("uses an empty safe state when the stored v2 payload is corrupted", () => {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, "{broken json");
    __resetProgressStoreCache();
    expect(getProgressSnapshot().completedLessons).toEqual({});
    expect(getProgressSnapshot().quizAttempts).toEqual([]);
  });
});
