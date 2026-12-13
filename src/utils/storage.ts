import type { DistrictId, DistrictResult, GameProgress } from '../types/game';

const STORAGE_KEY = 'madinat_alnoor_progress_v1';

const DEFAULT_DISTRICTS: Record<DistrictId, DistrictResult> = {
  1: { completed: false, stars: 0, bestAccuracy: 0, gemsEarned: 0, attempts: 0, streakBadge: false },
  2: { completed: false, stars: 0, bestAccuracy: 0, gemsEarned: 0, attempts: 0, streakBadge: false },
  3: { completed: false, stars: 0, bestAccuracy: 0, gemsEarned: 0, attempts: 0, streakBadge: false },
  4: { completed: false, stars: 0, bestAccuracy: 0, gemsEarned: 0, attempts: 0, streakBadge: false },
  5: { completed: false, stars: 0, bestAccuracy: 0, gemsEarned: 0, attempts: 0, streakBadge: false },
  6: { completed: false, stars: 0, bestAccuracy: 0, gemsEarned: 0, attempts: 0, streakBadge: false },
};

export function createDefaultProgress(): GameProgress {
  return {
    profile: null,
    gems: 0,
    unlockedUpTo: 1,
    districts: structuredClone(DEFAULT_DISTRICTS),
    badges: [],
    notebook: [],
    classChallenge: {
      active: false,
      roomCode: '4236',
      teams: [],
      currentTeamIndex: 0,
    },
    mistakeStats: {},
    muted: false,
    storySeen: false,
  };
}

export function loadProgress(): GameProgress {
  const fallback = createDefaultProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<GameProgress>;
    return {
      ...fallback,
      ...parsed,
      districts: {
        ...structuredClone(DEFAULT_DISTRICTS),
        ...(parsed.districts ?? {}),
      },
      classChallenge: {
        ...fallback.classChallenge,
        ...(parsed.classChallenge ?? {}),
      },
      mistakeStats: parsed.mistakeStats ?? {},
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
      notebook: Array.isArray(parsed.notebook) ? parsed.notebook : [],
    };
  } catch {
    // Works seamlessly even if localStorage is blocked or unavailable
    return fallback;
  }
}

export function saveProgress(progress: GameProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Safe no-op if storage fails
  }
}

export function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
