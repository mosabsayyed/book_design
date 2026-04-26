import { useState } from "react";
import type { Highlight, Note, HighlightColor } from "../../types/engagement";
import { HIGHLIGHT_COLORS, NOTE_TYPE_LABELS } from "../../types/engagement";
import { Highlighter, MessageSquare, Bookmark, Trash2, ArrowRight, X, Search, BookmarkPlus } from "lucide-react";

interface NotebookPanelProps {
  bookmarks: number[];
  highlights: Highlight[];
  notes: Note[];
  pageNames: string[];
  currentPage: number;
  onNavigate: (pageIndex: number) => void;
  onToggleBookmark: (pageIndex: number) => void;
  onDeleteHighlight: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onAddNote: () => void;
  onEditNote: (note: Note) => void;
  onClose: () => void;
}

type TabId = "saved" | "marks" | "notes";

export function NotebookPanel({
  bookmarks,
  highlights,
  notes,
  pageNames,
  currentPage,
  onNavigate,
  onToggleBookmark,
  onDeleteHighlight,
  onDeleteNote,
  onAddNote,
  onEditNote,
  onClose,
}: NotebookPanelProps) {
  const [activeTab, setActiveTab] = useState<TabId>("saved");
  const [search, setSearch] = useState("");
  const [colorFilter, setColorFilter] = useState<HighlightColor | "all">("all");

  const filteredHighlights = highlights
    .filter((h) => {
      if (colorFilter !== "all" && h.color !== colorFilter) return false;
      if (search) return h.text.toLowerCase().includes(search.toLowerCase());
      return true;
    })
    .sort((a, b) => a.pageIndex - b.pageIndex);

  const filteredNotes = notes
    .filter((n) => {
      if (!search) return true;
      return (
        n.content.toLowerCase().includes(search.toLowerCase()) ||
        n.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
      );
    })
    .sort((a, b) => b.createdAt - a.createdAt);

  const tabs: { id: TabId; label: string; icon: React.ReactNode; count: number }[] = [
    { id: "saved", label: "Saved", icon: <Bookmark className="h-3.5 w-3.5" />, count: bookmarks.length },
    { id: "marks", label: "Marks", icon: <Highlighter className="h-3.5 w-3.5" />, count: highlights.length },
    { id: "notes", label: "Notes", icon: <MessageSquare className="h-3.5 w-3.5" />, count: notes.length },
  ];

  const SG = "'Space Grotesk', sans-serif";

  return (
    <div className="flex flex-col h-full bg-[#0a1223] text-[#e6edf7] overflow-hidden shadow-2xl ring-1 ring-[#6883ac]/20" style={{ fontFamily: SG }}>
      {/* Header */}
      <div className="flex items-center justify-between shrink-0 px-4 pt-5 pb-3 border-b border-[#1f3b63]/50">
        <h2 className="text-[14px] font-bold tracking-widest uppercase text-[#d4af37]">Notebook</h2>
        <button onClick={onClose} className="p-1 text-[#8ca0bc] transition-colors hover:text-[#fff] hover:bg-[#1a2b3c] rounded-full">
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex shrink-0 border-b border-[#1f3b63]/50 bg-[#0d182b]">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex flex-col items-center justify-center gap-1 py-3 text-[10px] font-bold tracking-wider uppercase transition-all relative ${
              activeTab === tab.id
                ? "text-[#d4af37]"
                : "text-[#6883ac] hover:text-[#a0bacf] hover:bg-[#15243b]"
            }`}
          >
            <div className="flex items-center gap-1.5">
              {tab.icon}
              {tab.label}
              {tab.count > 0 && <span className="opacity-60">({tab.count})</span>}
            </div>
            {activeTab === tab.id && (
              <div className="absolute inset-x-0 bottom-0 h-[2px] bg-[#d4af37]" />
            )}
          </button>
        ))}
      </div>

      {/* Search / Filters (For marks and notes) */}
      {activeTab !== "saved" && (
        <div className="px-4 pt-3 pb-2 shrink-0 bg-[#0a1223]">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#6883ac]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${activeTab}...`}
              className="w-full rounded-md bg-[#15243b] py-2 pl-8 pr-3 text-[12px] text-[#e8edf4] placeholder:text-[#6883ac] outline-none border border-[#1f3b63] focus:border-[#d4af37]"
            />
          </div>
          {activeTab === "marks" && (
            <div className="flex gap-1.5 flex-wrap mt-3">
              <button
                onClick={() => setColorFilter("all")}
                className={`rounded px-2.5 py-1 text-[9px] font-bold tracking-wider uppercase transition-all ${
                  colorFilter === "all" ? "bg-[#d4af37] text-black" : "bg-[#15243b] text-[#6883ac] hover:bg-[#1f3b63]"
                }`}
              >
                All
              </button>
              {Object.entries(HIGHLIGHT_COLORS).map(([c, meta]) => (
                <button
                  key={c}
                  onClick={() => setColorFilter(c as HighlightColor)}
                  className={`flex items-center gap-1.5 rounded px-2 py-1 text-[9px] font-bold tracking-wider uppercase transition-all ${
                    colorFilter === c ? "bg-[#1f3b63] text-white ring-1 ring-[#d4af37]" : "bg-[#15243b] text-[#6883ac] hover:bg-[#1f3b63]"
                  }`}
                >
                  <span className="inline-block h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: meta.hex }} />
                  {meta.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 custom-scrollbar">
        
        {/* -- Saved Tab -- */}
        {activeTab === "saved" && (
          <div className="flex flex-col gap-3">
            <button
               onClick={() => onToggleBookmark(currentPage)}
               className="flex items-center justify-center gap-2 w-full py-3 rounded-lg border border-[#1f3b63] bg-[#15243b] text-[#8ca0bc] hover:bg-[#1f3b63] hover:text-[#d4af37] hover:border-[#d4af37] transition-all"
            >
              <BookmarkPlus className="h-4 w-4" />
              <span className="text-[11px] font-bold uppercase tracking-wider">
                {bookmarks.includes(currentPage) ? "Unsave Current Page" : "Save Current Page"}
              </span>
            </button>
            <div className="space-y-2 mt-2">
              {bookmarks.length === 0 ? (
                <p className="text-center text-[11px] text-[#6883ac] py-6">You have no saved pages.</p>
              ) : (
                [...bookmarks].sort((a,b) => a - b).map((pageIdx) => (
                  <div key={pageIdx} className="flex items-center justify-between rounded bg-[#15243b] p-3 group border border-[#1f3b63] hover:border-[#6883ac] transition-all">
                    <button onClick={() => onNavigate(pageIdx)} className="flex-1 text-left min-w-0">
                      <p className="text-[12px] font-medium text-[#e6edf7] truncate">{pageNames[pageIdx] ?? `Page ${pageIdx + 1}`}</p>
                    </button>
                    <button onClick={() => onToggleBookmark(pageIdx)} className="text-[#6883ac] hover:text-red-400 p-1 rounded hover:bg-[#0a1223] transition-colors ml-2" title="Remove">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* -- Marks Tab -- */}
        {activeTab === "marks" && (
          filteredHighlights.length === 0 ? (
            <p className="text-center text-[11px] text-[#6883ac] py-8">No marks found.</p>
          ) : (
            filteredHighlights.map((highlight) => (
              <div key={highlight.id} className="flex gap-3 rounded-lg bg-[#15243b] p-3 group border border-[#1f3b63] hover:border-[#6883ac] transition-all">
                <span className="mt-1 h-full w-1 shrink-0 rounded-full" style={{ backgroundColor: HIGHLIGHT_COLORS[highlight.color].hex }} />
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] text-[#e6edf7] leading-relaxed line-clamp-3">{highlight.text}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex gap-2 text-[10px] text-[#6883ac] font-medium">
                      <span>{pageNames[highlight.pageIndex] ?? `Page ${highlight.pageIndex + 1}`}</span>
                      <span>&bull;</span>
                      <span>{HIGHLIGHT_COLORS[highlight.color].label}</span>
                    </div>
                    <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => onNavigate(highlight.pageIndex)} className="text-[#8ca0bc] hover:text-[#d4af37] p-1 rounded bg-[#0a1223]"><ArrowRight className="h-3 w-3" /></button>
                      <button onClick={() => onDeleteHighlight(highlight.id)} className="text-[#8ca0bc] hover:text-red-400 p-1 rounded bg-[#0a1223]"><Trash2 className="h-3 w-3" /></button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )
        )}

        {/* -- Notes Tab -- */}
        {activeTab === "notes" && (
          <div className="flex flex-col gap-3">
             <button
               onClick={() => { onClose(); onAddNote(); }}
               className="flex items-center justify-center gap-2 w-full py-3 rounded-lg border border-[#1f3b63] bg-[#15243b] text-[#8ca0bc] hover:bg-[#1f3b63] hover:text-[#d4af37] hover:border-[#d4af37] transition-all"
             >
               <MessageSquare className="h-4 w-4" />
               <span className="text-[11px] font-bold uppercase tracking-wider">
                 Add Note to this Page
               </span>
             </button>
             
             {filteredNotes.length === 0 ? (
                <p className="text-center text-[11px] text-[#6883ac] py-6">No notes found.</p>
              ) : (
                filteredNotes.map((note) => (
                  <div key={note.id} className="rounded-lg bg-[#15243b] p-3 group border border-[#1f3b63] hover:border-[#6883ac] transition-all">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-1.5 bg-[#0a1223] rounded-full px-2 py-0.5">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-[#d4af37]">{NOTE_TYPE_LABELS[note.type]}</span>
                      </div>
                      <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => onNavigate(note.pageIndex)} className="text-[#8ca0bc] hover:text-[#d4af37] p-1 rounded bg-[#0a1223]"><ArrowRight className="h-3 w-3" /></button>
                          <button onClick={() => onEditNote(note)} className="text-[#8ca0bc] hover:text-[#d4af37] p-1 rounded bg-[#0a1223]"><MessageSquare className="h-3 w-3" /></button>
                          <button onClick={() => onDeleteNote(note.id)} className="text-[#8ca0bc] hover:text-red-400 p-1 rounded bg-[#0a1223]"><Trash2 className="h-3 w-3" /></button>
                      </div>
                    </div>
                    <p className="text-[12px] text-[#e6edf7] leading-relaxed line-clamp-4">{note.content}</p>
                    <div className="mt-2 flex items-center justify-between text-[10px] text-[#6883ac] font-medium">
                        <span>{pageNames[note.pageIndex] ?? `Page ${note.pageIndex + 1}`}</span>
                        <span>{new Date(note.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
