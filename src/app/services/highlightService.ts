import type { Highlight, HighlightColor, SerializedRange, HighlightRect } from "../types/engagement";

const STORAGE_KEY = "book-highlights-v1";

function load(): Highlight[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as Highlight[];
  } catch {
    return [];
  }
}

function save(highlights: Highlight[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(highlights));
  } catch {
    // Storage quota exceeded — fail silently.
  }
}

export const highlightService = {
  getAll(): Highlight[] {
    return load();
  },

  getForPage(pageIndex: number): Highlight[] {
    return load().filter((h) => h.pageIndex === pageIndex);
  },

  add(
    pageIndex: number,
    color: HighlightColor,
    text: string,
    position: SerializedRange,
    rects: HighlightRect[],
  ): Highlight {
    const highlight: Highlight = {
      id: `h-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      pageIndex,
      color,
      text,
      position,
      rects,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    const all = load();
    all.push(highlight);
    save(all);
    return highlight;
  },

  update(id: string, patch: Partial<Pick<Highlight, "color" | "note">>): Highlight | null {
    const all = load();
    const index = all.findIndex((h) => h.id === id);
    if (index === -1) return null;

    const updated = { ...all[index], ...patch, updatedAt: Date.now() };
    all[index] = updated;
    save(all);
    return updated;
  },

  remove(id: string): void {
    const all = load().filter((h) => h.id !== id);
    save(all);
  },

  removeAll(): void {
    save([]);
  },

  /** Merge imported highlights — skips items whose IDs already exist. */
  importBatch(incoming: Highlight[]): void {
    const existing = load();
    const existingIds = new Set(existing.map((h) => h.id));
    const merged = [...existing, ...incoming.filter((h) => !existingIds.has(h.id))];
    save(merged);
  },
};
