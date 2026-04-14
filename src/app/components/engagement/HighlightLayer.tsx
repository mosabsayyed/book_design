import { useCallback, useEffect, useRef, useState } from "react";
import type { Highlight, HighlightColor, HighlightRect } from "../../types/engagement";
import { HIGHLIGHT_COLORS } from "../../types/engagement";
import { useTextSelection } from "../../hooks/useTextSelection";
import { serializeRange, deserializeRange, getRangeRectsRelativeTo } from "../../services/textRangeService";
import { HighlightToolbar } from "./HighlightToolbar";

interface HighlightLayerProps {
  pageIndex: number;
  highlights: Highlight[];
  containerRef: React.RefObject<HTMLDivElement | null>;
  onAdd: (
    color: HighlightColor,
    text: string,
    position: ReturnType<typeof serializeRange>,
    rects: HighlightRect[],
  ) => void;
  onUpdateColor: (id: string, color: HighlightColor) => void;
  onDelete: (id: string) => void;
  onAddNote: (highlightId: string) => void;
}

interface ToolbarState {
  position: { top: number; left: number };
  mode: "new" | "existing";
  pendingRange?: Range;
  pendingText?: string;
  existingHighlightId?: string;
  selectedColor: HighlightColor;
}

export function HighlightLayer({
  pageIndex,
  highlights,
  containerRef,
  onAdd,
  onUpdateColor,
  onDelete,
  onAddNote,
}: HighlightLayerProps) {
  const [toolbar, setToolbar] = useState<ToolbarState | null>(null);
  const markRefs = useRef<Map<string, HTMLElement>>(new Map());

  // ── Text selection → show toolbar ────────────────────────────────────────
  useTextSelection(
    containerRef,
    useCallback(({ range, text }) => {
      const container = containerRef.current;
      if (!container) return;
      const rects = getRangeRectsRelativeTo(range, container);
      if (rects.length === 0) return;

      const first = rects[0];
      setToolbar({
        position: { top: first.top, left: first.left + first.width / 2 },
        mode: "new",
        pendingRange: range,
        pendingText: text,
        selectedColor: "yellow",
      });
    }, [containerRef]),
    useCallback(() => {
      setToolbar(null);
    }, []),
  );

  // ── Click on existing highlight mark ─────────────────────────────────────
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    function onClick(e: MouseEvent) {
      const target = e.target as HTMLElement;
      const mark = target.closest("[data-highlight-id]") as HTMLElement | null;
      if (!mark) return;

      const id = mark.dataset.highlightId!;
      const existing = highlights.find((h) => h.id === id);
      if (!existing) return;

      e.stopPropagation();
      const rect = mark.getBoundingClientRect();
      const containerRect = container!.getBoundingClientRect();

      setToolbar({
        position: {
          top: rect.top - containerRect.top,
          left: rect.left - containerRect.left + rect.width / 2,
        },
        mode: "existing",
        existingHighlightId: id,
        selectedColor: existing.color,
      });
    }

    container.addEventListener("click", onClick);
    return () => container.removeEventListener("click", onClick);
  }, [containerRef, highlights]);

  // ── Apply/update highlight mark <mark> elements ───────────────────────────
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Remove all existing mark elements
    container.querySelectorAll("[data-highlight-id]").forEach((el) => {
      const parent = el.parentNode;
      if (!parent) return;
      while (el.firstChild) parent.insertBefore(el.firstChild, el);
      parent.removeChild(el);
    });
    markRefs.current.clear();

    // Re-apply from stored highlights
    for (const highlight of highlights) {
      try {
        const range = deserializeRange(highlight.position, container);
        if (!range) continue;

        const mark = document.createElement("mark");
        mark.dataset.highlightId = highlight.id;
        mark.style.backgroundColor = HIGHLIGHT_COLORS[highlight.color].hex;
        mark.style.borderRadius = "2px";
        mark.style.cursor = "pointer";
        mark.style.opacity = "0.5";
        mark.style.mixBlendMode = "multiply";

        try {
          range.surroundContents(mark);
          markRefs.current.set(highlight.id, mark);
        } catch {
          // Range spans multiple elements — fall back to multi-rect overlay (handled below)
          console.warn("HighlightLayer: surroundContents failed for", highlight.id);
        }
      } catch {
        // Ignore individual failures
      }
    }
  }, [highlights, containerRef, pageIndex]);

  // ── Toolbar actions ───────────────────────────────────────────────────────
  const handleColorSelect = (color: HighlightColor) => {
    if (!toolbar) return;

    if (toolbar.mode === "new" && toolbar.pendingRange && toolbar.pendingText) {
      const container = containerRef.current;
      if (!container) return;

      const position = serializeRange(toolbar.pendingRange, container);
      const rects = getRangeRectsRelativeTo(toolbar.pendingRange, container);
      if (position) {
        onAdd(color, toolbar.pendingText, position, rects);
        window.getSelection()?.removeAllRanges();
      }
      setToolbar(null);
    } else if (toolbar.mode === "existing" && toolbar.existingHighlightId) {
      onUpdateColor(toolbar.existingHighlightId, color);
      setToolbar((prev) => prev ? { ...prev, selectedColor: color } : null);
    }
  };

  const handleAddNote = () => {
    if (!toolbar) return;

    if (toolbar.mode === "new" && toolbar.pendingRange && toolbar.pendingText) {
      // First save highlight with default color, then open note editor
      const container = containerRef.current;
      if (!container) return;
      const position = serializeRange(toolbar.pendingRange, container);
      const rects = getRangeRectsRelativeTo(toolbar.pendingRange, container);
      if (position) {
        onAdd(toolbar.selectedColor, toolbar.pendingText, position, rects);
        window.getSelection()?.removeAllRanges();
      }
    } else if (toolbar.mode === "existing" && toolbar.existingHighlightId) {
      onAddNote(toolbar.existingHighlightId);
    }
    setToolbar(null);
  };

  const handleDelete = () => {
    if (toolbar?.existingHighlightId) {
      onDelete(toolbar.existingHighlightId);
      setToolbar(null);
    }
  };

  return toolbar ? (
    <HighlightToolbar
      position={toolbar.position}
      selectedColor={toolbar.selectedColor}
      existingHighlightId={toolbar.existingHighlightId}
      onColorSelect={handleColorSelect}
      onAddNote={handleAddNote}
      onDelete={toolbar.mode === "existing" ? handleDelete : undefined}
      onClose={() => setToolbar(null)}
    />
  ) : null;
}
