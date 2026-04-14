import { useCallback, useEffect, useState } from "react";
import type { Note, NoteType } from "../types/engagement";
import { noteService } from "../services/noteService";

export function useNotes(currentPage: number) {
  const [notes, setNotes] = useState<Note[]>(() => noteService.getAll());

  useEffect(() => {
    setNotes(noteService.getAll());
  }, [currentPage]);

  const pageNotes = notes.filter((n) => n.pageIndex === currentPage);

  const addNote = useCallback(
    (
      content: string,
      type: NoteType = "reflection",
      linkedHighlightId?: string,
      tags: string[] = [],
    ): Note | null => {
      const created = noteService.add(currentPage, content, type, linkedHighlightId, tags);
      if (created) setNotes((prev) => [...prev, created]);
      return created;
    },
    [currentPage],
  );

  const updateNote = useCallback(
    (id: string, patch: Partial<Pick<Note, "content" | "type" | "tags">>) => {
      const updated = noteService.update(id, patch);
      if (updated) {
        setNotes((prev) => prev.map((n) => (n.id === id ? updated : n)));
      }
    },
    [],
  );

  const removeNote = useCallback((id: string) => {
    noteService.remove(id);
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const allNotes = notes;

  const refreshNotes = useCallback(() => {
    setNotes(noteService.getAll());
  }, []);

  return {
    notes: pageNotes,
    allNotes,
    addNote,
    updateNote,
    removeNote,
    refreshNotes,
  };
}
