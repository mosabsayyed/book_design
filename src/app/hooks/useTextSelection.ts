import { useEffect, useRef, useCallback } from "react";

interface SelectionInfo {
  range: Range;
  text: string;
}

/**
 * Fires onSelect when the user finishes a text selection inside the container.
 * Fires onClear when the selection is collapsed (clicked away).
 */
export function useTextSelection(
  containerRef: React.RefObject<Element | null>,
  onSelect: (info: SelectionInfo) => void,
  onClear: () => void,
) {
  const onSelectRef = useRef(onSelect);
  const onClearRef = useRef(onClear);
  onSelectRef.current = onSelect;
  onClearRef.current = onClear;

  const handleMouseUp = useCallback(() => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) {
      onClearRef.current();
      return;
    }

    const text = selection.toString().trim();
    if (!text) {
      onClearRef.current();
      return;
    }

    const range = selection.getRangeAt(0);
    const container = containerRef.current;

    if (!container || !container.contains(range.commonAncestorContainer)) {
      onClearRef.current();
      return;
    }

    onSelectRef.current({ range, text });
  }, [containerRef]);

  useEffect(() => {
    document.addEventListener("mouseup", handleMouseUp);
    return () => document.removeEventListener("mouseup", handleMouseUp);
  }, [handleMouseUp]);
}
