import type { ReaderState } from "../types/bookReader";

const STORAGE_KEY = "book-reader-state-v1";

export function loadReaderState(): ReaderState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw) as ReaderState;
    if (typeof parsed.currentPage !== "number") {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveReaderState(state: ReaderState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage failures so reading can continue.
  }
}
