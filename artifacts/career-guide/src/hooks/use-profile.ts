import { useCallback, useEffect, useState } from "react";
import type { Grade } from "@/data";

export type Profile = {
  name: string;
  grade: Grade | "";
  interest: string;
};

const PROFILE_KEY = "careerguide.profile.v1";
const STATS_KEY = "careerguide.stats.v1";
const PROGRESS_KEY = "careerguide.progress.v1";

const EMPTY_PROFILE: Profile = { name: "", grade: "", interest: "" };

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent("careerguide:storage", { detail: { key } }));
  } catch {
    /* ignore */
  }
}

export function useProfile() {
  const [profile, setProfileState] = useState<Profile>(EMPTY_PROFILE);

  useEffect(() => {
    setProfileState(readJson<Profile>(PROFILE_KEY, EMPTY_PROFILE));
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (!detail || detail.key === PROFILE_KEY) {
        setProfileState(readJson<Profile>(PROFILE_KEY, EMPTY_PROFILE));
      }
    };
    window.addEventListener("careerguide:storage", handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener("careerguide:storage", handler);
      window.removeEventListener("storage", handler);
    };
  }, []);

  const setProfile = useCallback((next: Profile) => {
    writeJson(PROFILE_KEY, next);
    setProfileState(next);
  }, []);

  const clear = useCallback(() => {
    writeJson(PROFILE_KEY, EMPTY_PROFILE);
    setProfileState(EMPTY_PROFILE);
  }, []);

  return { profile, setProfile, clear };
}

export type Stats = {
  actions: number;
  careersExplored: string[];
  guidesDownloaded: string[];
  recommendationsRun: number;
  lessonsCompleted: number;
};

const EMPTY_STATS: Stats = {
  actions: 0,
  careersExplored: [],
  guidesDownloaded: [],
  recommendationsRun: 0,
  lessonsCompleted: 0,
};

export type ActivityEvent =
  | { type: "career-opened"; id: string }
  | { type: "guide-downloaded"; id: string }
  | { type: "recommendation-run" }
  | { type: "lesson-completed" }
  | { type: "quiz-taken" }
  | { type: "coach-asked" }
  | { type: "pack-downloaded" }
  | { type: "path-viewed" };

export function trackActivity(event: ActivityEvent) {
  const stats = readJson<Stats>(STATS_KEY, EMPTY_STATS);
  const next: Stats = {
    ...stats,
    actions: stats.actions + 1,
    careersExplored: [...stats.careersExplored],
    guidesDownloaded: [...stats.guidesDownloaded],
  };
  if (event.type === "career-opened" && !next.careersExplored.includes(event.id)) {
    next.careersExplored.push(event.id);
  }
  if (event.type === "guide-downloaded" && !next.guidesDownloaded.includes(event.id)) {
    next.guidesDownloaded.push(event.id);
  }
  if (event.type === "recommendation-run") {
    next.recommendationsRun += 1;
  }
  if (event.type === "lesson-completed") {
    next.lessonsCompleted += 1;
  }
  writeJson(STATS_KEY, next);
}

export function useStats() {
  const [stats, setStats] = useState<Stats>(EMPTY_STATS);

  useEffect(() => {
    setStats(readJson<Stats>(STATS_KEY, EMPTY_STATS));
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (!detail || detail.key === STATS_KEY) {
        setStats(readJson<Stats>(STATS_KEY, EMPTY_STATS));
      }
    };
    window.addEventListener("careerguide:storage", handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener("careerguide:storage", handler);
      window.removeEventListener("storage", handler);
    };
  }, []);

  return stats;
}

export type ProgressMap = Record<string, number>;

export function useCourseProgress() {
  const [progress, setProgressState] = useState<ProgressMap>({});

  useEffect(() => {
    setProgressState(readJson<ProgressMap>(PROGRESS_KEY, {}));
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (!detail || detail.key === PROGRESS_KEY) {
        setProgressState(readJson<ProgressMap>(PROGRESS_KEY, {}));
      }
    };
    window.addEventListener("careerguide:storage", handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener("careerguide:storage", handler);
      window.removeEventListener("storage", handler);
    };
  }, []);

  const completeLesson = useCallback((careerId: string, totalLessons: number) => {
    const current = readJson<ProgressMap>(PROGRESS_KEY, {});
    const completed = current[careerId] ?? 0;
    if (completed >= totalLessons) return;
    const next = { ...current, [careerId]: Math.min(completed + 1, totalLessons) };
    writeJson(PROGRESS_KEY, next);
    setProgressState(next);
    trackActivity({ type: "lesson-completed" });
  }, []);

  const resetCourse = useCallback((careerId: string) => {
    const current = readJson<ProgressMap>(PROGRESS_KEY, {});
    const next = { ...current, [careerId]: 0 };
    writeJson(PROGRESS_KEY, next);
    setProgressState(next);
  }, []);

  return { progress, completeLesson, resetCourse };
}
