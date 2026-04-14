import { useCallback, useEffect, useState } from "react";
import type { Highlight, HighlightColor, HighlightRect, SerializedRange } from "../types/engagement";
import { highlightService } from "../services/highlightService";

export function useHighlight(currentPage: number) {
  const [highlights, setHighlights] = useState<Highlight[]>(() =>
    highlightService.getAll(),
  );

  // Reload whenever the page changes to keep state in sync with storage.
  useEffect(() => {
    setHighlights(highlightService.getAll());
  }, [currentPage]);

  const pageHighlights = highlights.filter((h) => h.pageIndex === currentPage);

  const addHighlight = useCallback(
    (
      color: HighlightColor,
      text: string,
      position: SerializedRange,
      rects: HighlightRect[],
    ): Highlight => {
      const created = highlightService.add(currentPage, color, text, position, rects);
      setHighlights((prev) => [...prev, created]);
      return created;
    },
    [currentPage],
  );

  const updateHighlight = useCallback(
    (id: string, patch: Partial<Pick<Highlight, "color" | "note">>) => {
      const updated = highlightService.update(id, patch);
      if (updated) {
        setHighlights((prev) => prev.map((h) => (h.id === id ? updated : h)));
      }
    },
    [],
  );

  const removeHighlight = useCallback((id: string) => {
    highlightService.remove(id);
    setHighlights((prev) => prev.filter((h) => h.id !== id));
  }, []);

  const allHighlights = highlights;

  const refreshHighlights = useCallback(() => {
    setHighlights(highlightService.getAll());
  }, []);

  return {
    highlights: pageHighlights,
    allHighlights,
    addHighlight,
    updateHighlight,
    removeHighlight,
    refreshHighlights,
  };
}
