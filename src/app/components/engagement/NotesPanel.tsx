import { useState } from "react";
import type { Note, NoteType } from "../../types/engagement";
import { NOTE_TYPE_LABELS } from "../../types/engagement";
import { MessageSquare, Pencil, Trash2, X, Search, StickyNote } from "lucide-react";

interface NotesPanelProps {
  notes: Note[];
  /** Map of pageIndex → page display name */
  pageNames: string[];
  currentPage: number;
  onNavigate: (pageIndex: number) => void;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
  onAddPageNote: () => void;
  onClose: () => void;
}

const TYPE_COLORS: Record<NoteType, string> = {
  reflection: "text-blue-400",
  question: "text-yellow-400",
  reference: "text-green-400",
  resource: "text-purple-400",
};

export function NotesPanel({
  notes,
  pageNames,
  currentPage,
  onNavigate,
  onEdit,
  onDelete,
  onAddPageNote,
  onClose,
}: NotesPanelProps) {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<NoteType | "all">("all");
  const [sort, setSort] = useState<"page" | "date">("date");

  const filtered = notes
    .filter((n) => {
      if (filterType !== "all" && n.type !== filterType) return false;
      if (search) {
        const q = search.toLowerCase();
        return (
          n.content.toLowerCase().includes(q) ||
          n.tags.some((t) => t.includes(q)) ||
          (pageNames[n.pageIndex] ?? "").toLowerCase().includes(q)
        );
      }
      return true;
    })
    .sort((a, b) =>
      sort === "page" ? a.pageIndex - b.pageIndex : b.createdAt - a.createdAt,
    );

// Design system tokens
const SG = "'Space Grotesk', sans-serif";

  return (
    <div className="flex flex-col h-full gap-3" style={{ fontFamily: SG }}>
      {/* Header */}
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <StickyNote className="h-4 w-4 text-[#6883ac]" />
          <span className="text-[12px] font-semibold text-[#e8edf4]">
            Notes ({notes.length})
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onAddPageNote}
            className="flex items-center gap-1 rounded bg-[#1a2b3c] px-2 py-1 text-[10px] text-[#6883ac] transition-colors hover:bg-[#27375A] hover:text-white"
          >
            <MessageSquare className="h-3 w-3" />
            Add Note
          </button>
          <button onClick={onClose} className="text-[#8ca0bc] transition-colors hover:text-[#e8edf4]">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative shrink-0">
        <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-[#8ca0bc]" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search notes…"
          className="w-full rounded bg-[#1a2b3c] py-1.5 pl-7 pr-2 text-[11px] text-[#e8edf4] placeholder:text-[#8ca0bc] outline-none focus:ring-1 focus:ring-[#6883ac]/50"
          style={{ fontFamily: SG }}
        />
      </div>

      {/* Filters */}
      <div className="flex gap-1 flex-wrap shrink-0">
        {(["all", "reflection", "question", "reference", "resource"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setFilterType(t)}
            className={`rounded px-2 py-0.5 text-[10px] font-medium transition-all ${
              filterType === t
                ? "bg-[#27375A] text-white ring-1 ring-[#6883ac]"
                : "bg-[#1a2b3c] text-[#8ca0bc] hover:bg-[#27375A] hover:text-[#e8edf4]"
            }`}
          >
            {t === "all" ? "All" : NOTE_TYPE_LABELS[t]}
          </button>
        ))}
        <div className="ml-auto flex gap-1">
          {(["date", "page"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setSort(s)}
              className={`rounded px-2 py-0.5 text-[10px] font-medium transition-all ${
                sort === s
                  ? "bg-[#27375A] text-[#e8edf4]"
                  : "bg-[#1a2b3c] text-[#8ca0bc] hover:bg-[#27375A] hover:text-[#e8edf4]"
              }`}
            >
              By {s}
            </button>
          ))}
        </div>
      </div>

      {/* Notes list */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1">
        {filtered.length === 0 ? (
          <p className="py-8 text-center text-[11px] text-[#8ca0bc]">
            {notes.length === 0 ? "No notes yet. Add your first note!" : "No notes match your filter."}
          </p>
        ) : (
          filtered.map((note) => (
            <div
              key={note.id}
              className={`rounded bg-[#1a2b3c] p-3 text-[11px] border-l-2 ${
                note.pageIndex === currentPage ? "border-[#6883ac]" : "border-[rgba(104,131,172,0.15)]"
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <div className="flex items-center gap-1.5">
                  <span className={`text-[10px] font-semibold ${TYPE_COLORS[note.type]}`}>
                    {NOTE_TYPE_LABELS[note.type]}
                  </span>
                  <span className="text-[#8ca0bc]">·</span>
                  <button
                    onClick={() => onNavigate(note.pageIndex)}
                    className="text-[10px] text-[#8ca0bc] transition-colors hover:text-[#6883ac] hover:underline"
                  >
                    {pageNames[note.pageIndex] ?? `Page ${note.pageIndex + 1}`}
                  </button>
                </div>
                <div className="flex gap-1 shrink-0">
                  <button
                    onClick={() => onEdit(note)}
                    className="text-[#8ca0bc] transition-colors hover:text-[#e8edf4]"
                    title="Edit"
                  >
                    <Pencil className="h-3 w-3" />
                  </button>
                  <button
                    onClick={() => onDelete(note.id)}
                    className="text-[#8ca0bc] transition-colors hover:text-red-400"
                    title="Delete"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>

              <p className="text-[#e8edf4] leading-relaxed line-clamp-3">{note.content}</p>

              {note.tags.length > 0 && (
                <div className="mt-1.5 flex gap-1 flex-wrap">
                  {note.tags.map((tag) => (
                    <span key={tag} className="text-[#6883ac] text-[9px] font-medium">#{tag}</span>
                  ))}
                </div>
              )}

              <span className="mt-1 block text-[9px] text-[#8ca0bc]">
                {new Date(note.updatedAt).toLocaleDateString()}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
