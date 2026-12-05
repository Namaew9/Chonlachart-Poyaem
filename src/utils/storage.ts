export function safeStorageGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function safeStorageSet<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private mode failures
  }
}

export function safeStorageRemove(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignore storage removal errors
  }
}

export const STORAGE_KEYS = {
  SESSION_USER: 'phichai_user',
  USERS_LIST: 'phichai_users_list',
  PROBLEMS: 'phichai_problems_v1',
  SHOWCASES: 'phichai_showcases_v1',
  LEARN_PROGRESS: 'phichai_learn_progress_v1',
  LIKED_SHOWCASES: 'phichai_liked_showcases_v1',
  ACCEPTED_CHALLENGES: 'phichai_accepted_challenges_v1',
} as const;
