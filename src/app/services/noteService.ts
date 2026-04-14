import type { Note, NoteType } from "../types/engagement";

const STORAGE_KEY = "book-notes-v1";
const MAX_NOTES = 200;
const MAX_NOTE_LENGTH = 5000;

function load(): Note[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as Note[];
  } catch {
    return [];
  }
}

function save(notes: Note[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch {
    // fail silently
  }
}

export const noteService = {
  getAll(): Note[] {
    return load();
  },

  getForPage(pageIndex: number): Note[] {
    return load().filter((n) => n.pageIndex === pageIndex);
  },

  add(
    pageIndex: number,
    content: string,
    type: NoteType = "reflection",
    linkedHighlightId?: string,
    tags: string[] = [],
  ): Note | null {
    const all = load();
    if (all.length >= MAX_NOTES) return null;

    const note: Note = {
      id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      pageIndex,
      content: content.slice(0, MAX_NOTE_LENGTH),
      type,
      linkedHighlightId,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      tags,
    };

    all.push(note);
    save(all);
    return note;
  },

  update(id: string, patch: Partial<Pick<Note, "content" | "type" | "tags">>): Note | null {
    const all = load();
    const index = all.findIndex((n) => n.id === id);
    if (index === -1) return null;

    const updated = {
      ...all[index],
      ...patch,
      ...(patch.content ? { content: patch.content.slice(0, MAX_NOTE_LENGTH) } : {}),
      updatedAt: Date.now(),
    };
    all[index] = updated;
    save(all);
    return updated;
  },

  remove(id: string): void {
    const all = load().filter((n) => n.id !== id);
    save(all);
  },

  removeAll(): void {
    save([]);
  },

  /** Merge imported notes — skips items whose IDs already exist. */
  importBatch(incoming: Note[]): void {
    const existing = load();
    const existingIds = new Set(existing.map((n) => n.id));
    const merged = [...existing, ...incoming.filter((n) => !existingIds.has(n.id))];
    save(merged);
  },
};
