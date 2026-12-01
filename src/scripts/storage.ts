/**
 * Small wrapper around localStorage for saving progress (checklists, quiz answers).
 * Never throws: if storage is blocked (private mode, disabled cookies) the page keeps
 * working, it just won't remember anything.
 */

export function loadProgress<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

export function saveProgress(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage unavailable: progress simply isn't kept.
  }
}
