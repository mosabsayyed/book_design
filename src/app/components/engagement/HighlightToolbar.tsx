import { useState } from "react";
import type { HighlightColor } from "../../types/engagement";
import { HIGHLIGHT_COLORS } from "../../types/engagement";
import { MessageSquarePlus, Trash2 } from "lucide-react";

interface HighlightToolbarProps {
  /** Position in pixels relative to the page container */
  position: { top: number; left: number };
  selectedColor: HighlightColor;
  /** If set, we are editing an existing highlight (show delete + note button) */
  existingHighlightId?: string;
  onColorSelect: (color: HighlightColor) => void;
  onAddNote: () => void;
  onDelete?: () => void;
  onClose: () => void;
}

export function HighlightToolbar({
  position,
  selectedColor,
  existingHighlightId,
  onColorSelect,
  onAddNote,
  onDelete,
  onClose,
}: HighlightToolbarProps) {
  const [hovered, setHovered] = useState<HighlightColor | null>(null);
  const colors = Object.entries(HIGHLIGHT_COLORS) as [HighlightColor, { bg: string; label: string; hex: string }][];

  // Keep toolbar within 420px page width
  const clampedLeft = Math.min(Math.max(position.left, 8), 380);

  return (
    <>
      {/* Click-away backdrop */}
      <div className="fixed inset-0 z-40" onMouseDown={onClose} />

      <div
        className="absolute z-50 flex items-center gap-1 rounded-full bg-[#111827] px-2 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.6)] ring-1 ring-[rgba(104,131,172,0.2)]"
        style={{
          top: Math.max(position.top - 44, 4),
          left: clampedLeft - 50,
          transform: "none",
        }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        {colors.map(([color, meta]) => (
          <button
            key={color}
            title={meta.label}
            className={`h-5 w-5 rounded-full border-2 transition-transform hover:scale-110 ${
              selectedColor === color ? "border-white scale-110" : "border-transparent"
            }`}
            style={{ backgroundColor: meta.hex }}
            onMouseDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onColorSelect(color);
            }}
            onMouseEnter={() => setHovered(color)}
            onMouseLeave={() => setHovered(null)}
          />
        ))}

        <div className="mx-1 h-4 w-px bg-white/20" />

        <button
          title="Add note"
          className="flex h-5 w-5 items-center justify-center rounded text-[#8ca0bc] hover:text-white"
          onMouseDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onAddNote();
          }}
        >
          <MessageSquarePlus className="h-3.5 w-3.5" />
        </button>

        {existingHighlightId && onDelete && (
          <button
            title="Remove highlight"
            className="flex h-5 w-5 items-center justify-center rounded text-red-400 hover:text-red-300"
            onMouseDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onDelete();
            }}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        )}

        {/* Tooltip */}
        {hovered && (
          <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-[#111827] px-1.5 py-0.5 text-[10px] text-[#e8edf4] ring-1 ring-[rgba(104,131,172,0.2)]">
            {HIGHLIGHT_COLORS[hovered].label}
          </span>
        )}
      </div>
    </>
  );
}
