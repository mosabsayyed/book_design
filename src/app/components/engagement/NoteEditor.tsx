import { useEffect, useRef, useState } from "react";
import type { Note, NoteType } from "../../types/engagement";
import { NOTE_TYPE_LABELS } from "../../types/engagement";
import { X } from "lucide-react";

interface NoteEditorProps {
  /** Page index this note belongs to */
  pageIndex: number;
  /** If provided, editing existing note */
  existingNote?: Note;
  /** If provided, note will be linked to this highlight */
  linkedHighlightId?: string;
  onSave: (content: string, type: NoteType, tags: string[]) => void;
  onClose: () => void;
}

const TYPE_OPTIONS: NoteType[] = ["reflection", "question", "reference", "resource"];

export function NoteEditor({
  pageIndex,
  existingNote,
  linkedHighlightId,
  onSave,
  onClose,
}: NoteEditorProps) {
  const [content, setContent] = useState(existingNote?.content ?? "");
  const [type, setType] = useState<NoteType>(existingNote?.type ?? "reflection");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>(existingNote?.tags ?? []);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const addTag = () => {
    const trimmed = tagInput.trim().toLowerCase().replace(/\s+/g, "-");
    if (trimmed && !tags.includes(trimmed)) {
      setTags((prev) => [...prev, trimmed]);
    }
    setTagInput("");
  };

  const removeTag = (tag: string) => setTags((prev) => prev.filter((t) => t !== tag));

  const handleSave = () => {
    const trimmed = content.trim();
    if (!trimmed) return;
    onSave(trimmed, type, tags);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleSave();
  };

  return (
    <div className="flex flex-col gap-3 p-4 bg-[#111827] text-[#e8edf4] rounded w-full max-w-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-bold text-[#6883ac] uppercase tracking-[0.12em]">
          {existingNote ? "Edit Note" : "Add Note"} — Page {pageIndex + 1}
          {linkedHighlightId && " · Linked to highlight"}
        </span>
        <button onClick={onClose} className="text-[#8ca0bc] transition-colors hover:text-[#e8edf4]">
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Type selector */}
      <div className="flex gap-1 flex-wrap">
        {TYPE_OPTIONS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setType(t)}
            className={`rounded px-2 py-1 text-[10px] font-medium transition-all ${
              type === t
                ? "bg-[#27375A] text-white ring-1 ring-[#6883ac]"
                : "bg-[#1a2b3c] text-[#8ca0bc] hover:bg-[#27375A] hover:text-[#e8edf4]"
            }`}
          >
            {NOTE_TYPE_LABELS[t]}
          </button>
        ))}
      </div>

      {/* Content textarea */}
      <textarea
        ref={textareaRef}
        value={content}
        onChange={(e) => setContent(e.target.value.slice(0, 5000))}
        onKeyDown={handleKeyDown}
        placeholder="Write your note…"
        rows={5}
        className="w-full resize-none rounded bg-[#1a2b3c] p-2 text-[11px] leading-relaxed text-[#e8edf4] placeholder:text-[#8ca0bc] outline-none focus:ring-1 focus:ring-[#6883ac]/50"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      />
      <span className="text-right text-[9px] text-[#8ca0bc]">{content.length}/5000</span>

      {/* Tags */}
      <div>
        <div className="flex gap-1 flex-wrap mb-1">
          {tags.map((tag) => (
            <span
              key={tag}
              className="flex items-center gap-1 rounded bg-[#1a2b3c] px-2 py-0.5 text-[10px] text-[#6883ac]"
            >
              #{tag}
              <button onClick={() => removeTag(tag)} className="text-[#8ca0bc] transition-colors hover:text-red-400">
                <X className="h-2.5 w-2.5" />
              </button>
            </span>
          ))}
        </div>
        <input
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              addTag();
            }
          }}
          placeholder="Add tag (Enter to add)"
          className="w-full rounded bg-[#1a2b3c] px-2 py-1 text-[11px] text-[#e8edf4] placeholder:text-[#8ca0bc] outline-none focus:ring-1 focus:ring-[#6883ac]/50"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        />
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="rounded px-3 py-1 text-[11px] text-[#8ca0bc] transition-colors hover:text-[#e8edf4]"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSave}
          disabled={!content.trim()}
          className="rounded bg-[#1a2b3c] px-3 py-1 text-[11px] font-medium text-[#6883ac] transition-all hover:bg-[#27375A] hover:text-white disabled:opacity-40"
        >
          Save (⌘↵)
        </button>
      </div>
    </div>
  );
}
