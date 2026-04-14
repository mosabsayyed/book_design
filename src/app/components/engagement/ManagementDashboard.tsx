import { useState } from "react";
import type { Highlight, Note, HighlightColor } from "../../types/engagement";
import { HIGHLIGHT_COLORS, NOTE_TYPE_LABELS } from "../../types/engagement";
import { BarChart3, Highlighter, MessageSquare, Layers, Trash2, ArrowRight, X, Search } from "lucide-react";

interface ManagementDashboardProps {
  highlights: Highlight[];
  notes: Note[];
  pageNames: string[];
  onNavigate: (pageIndex: number) => void;
  onDeleteHighlight: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onEditNote: (note: Note) => void;
  onOpenExport: () => void;
  onClose: () => void;
}

type TabId = "highlights" | "notes" | "stats";

interface StatItem {
  label: string;
  value: string | number;
}

export function ManagementDashboard({
  highlights,
  notes,
  pageNames,
  onNavigate,
  onDeleteHighlight,
  onDeleteNote,
  onEditNote,
  onOpenExport,
  onClose,
}: ManagementDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabId>("highlights");
  const [search, setSearch] = useState("");
  const [colorFilter, setColorFilter] = useState<HighlightColor | "all">("all");

  // ── Highlights tab ──────────────────────────────────────────────────────
  const filteredHighlights = highlights
    .filter((h) => {
      if (colorFilter !== "all" && h.color !== colorFilter) return false;
      if (search) return h.text.toLowerCase().includes(search.toLowerCase());
      return true;
    })
    .sort((a, b) => a.pageIndex - b.pageIndex);

  // ── Notes tab ───────────────────────────────────────────────────────────
  const filteredNotes = notes
    .filter((n) => {
      if (!search) return true;
      return (
        n.content.toLowerCase().includes(search.toLowerCase()) ||
        n.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
      );
    })
    .sort((a, b) => b.createdAt - a.createdAt);

  // ── Stats ───────────────────────────────────────────────────────────────
  const colorCounts = Object.keys(HIGHLIGHT_COLORS).map((c) => ({
    color: c as HighlightColor,
    count: highlights.filter((h) => h.color === c).length,
  }));

  const pageHighlightCounts = highlights.reduce<Record<number, number>>((acc, h) => {
    acc[h.pageIndex] = (acc[h.pageIndex] ?? 0) + 1;
    return acc;
  }, {});

  const topPages = Object.entries(pageHighlightCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  const stats: StatItem[] = [
    { label: "Total Highlights", value: highlights.length },
    { label: "Total Notes", value: notes.length },
    { label: "Pages Annotated", value: new Set([...highlights.map((h) => h.pageIndex), ...notes.map((n) => n.pageIndex)]).size },
    { label: "Questions", value: notes.filter((n) => n.type === "question").length },
  ];

  const tabs: { id: TabId; label: string; icon: React.ReactNode; count: number }[] = [
    { id: "highlights", label: "Highlights", icon: <Highlighter className="h-3 w-3" />, count: highlights.length },
    { id: "notes", label: "Notes", icon: <MessageSquare className="h-3 w-3" />, count: notes.length },
    { id: "stats", label: "Stats", icon: <BarChart3 className="h-3 w-3" />, count: 0 },
  ];

  return (
    <div className="flex flex-col h-full gap-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      {/* Header */}
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-[#6883ac]" />
          <span className="text-[12px] font-semibold text-[#e8edf4]">Highlights & Notes</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenExport}
            className="flex items-center gap-1 rounded bg-[#1a2b3c] px-2 py-1 text-[10px] text-[#6883ac] transition-colors hover:bg-[#27375A] hover:text-white"
          >
            Export
          </button>
          <button onClick={onClose} className="text-[#8ca0bc] transition-colors hover:text-[#e8edf4]">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-0.5 shrink-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 rounded px-3 py-1.5 text-[11px] font-medium transition-all ${
              activeTab === tab.id
                ? "bg-[#27375A] text-white ring-1 ring-[#6883ac]"
                : "text-[#8ca0bc] hover:bg-[#1a2b3c] hover:text-[#e8edf4]"
            }`}
          >
            {tab.icon}
            {tab.label}
            {tab.count > 0 && (
              <span className="rounded-full bg-[#6883ac]/20 px-1.5 py-0.5 text-[9px] text-[#6883ac]">
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Search (highlights + notes tabs) */}
      {activeTab !== "stats" && (
        <div className="relative shrink-0">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-[#8ca0bc]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={activeTab === "highlights" ? "Search highlighted text…" : "Search notes…"}
            className="w-full rounded bg-[#1a2b3c] py-1.5 pl-7 pr-2 text-[11px] text-[#e8edf4] placeholder:text-[#8ca0bc] outline-none focus:ring-1 focus:ring-[#6883ac]/50"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          />
        </div>
      )}

      {/* Color filter (highlights tab) */}
      {activeTab === "highlights" && (
        <div className="flex gap-1 shrink-0 flex-wrap">
          <button
            onClick={() => setColorFilter("all")}
            className={`rounded px-2 py-0.5 text-[10px] font-medium transition-all ${
              colorFilter === "all"
                ? "bg-[#27375A] text-white ring-1 ring-[#6883ac]"
                : "bg-[#1a2b3c] text-[#8ca0bc] hover:bg-[#27375A] hover:text-[#e8edf4]"
            }`}
          >
            All
          </button>
          {Object.entries(HIGHLIGHT_COLORS).map(([c, meta]) => (
            <button
              key={c}
              onClick={() => setColorFilter(c as HighlightColor)}
              className={`flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-medium transition-all ${
                colorFilter === c
                  ? "bg-[#27375A] text-white ring-1 ring-[#6883ac]"
                  : "bg-[#1a2b3c] text-[#8ca0bc] hover:bg-[#27375A] hover:text-[#e8edf4]"
              }`}
            >
              <span
                className="inline-block h-2.5 w-2.5 rounded-full shrink-0"
                style={{ backgroundColor: meta.hex }}
              />
              {meta.label}
            </button>
          ))}
        </div>
      )}

      {/* Content area */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1">
        {/* ── Highlights Tab ── */}
        {activeTab === "highlights" && (
          filteredHighlights.length === 0 ? (
            <p className="text-center text-[11px] text-[#8ca0bc] py-8">
              {highlights.length === 0 ? "No highlights yet. Select text on any page to highlight it." : "No highlights match your filter."}
            </p>
          ) : (
            filteredHighlights.map((highlight) => (
              <div
                key={highlight.id}
                className="flex gap-2 rounded bg-[#1a2b3c] p-2.5 group"
              >
                <span
                  className="mt-1 h-3 w-1 shrink-0 rounded-full"
                  style={{ backgroundColor: HIGHLIGHT_COLORS[highlight.color].hex }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] text-[#e8edf4] leading-relaxed line-clamp-2">
                    {highlight.text}
                  </p>
                  {highlight.note && (
                    <p className="mt-1 text-[10px] text-[#8ca0bc] italic line-clamp-1">
                      Note: {highlight.note}
                    </p>
                  )}
                  <div className="mt-1 flex items-center gap-2">
                    <span className="text-[9px] text-[#8ca0bc]">
                      {pageNames[highlight.pageIndex] ?? `Page ${highlight.pageIndex + 1}`}
                    </span>
                    <span className="text-[9px] text-[#8ca0bc]">·</span>
                    <span className="text-[9px] text-[#8ca0bc]">
                      {HIGHLIGHT_COLORS[highlight.color].label}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => onNavigate(highlight.pageIndex)}
                    className="text-[#8ca0bc] transition-colors hover:text-[#6883ac]"
                    title="Go to page"
                  >
                    <ArrowRight className="h-3 w-3" />
                  </button>
                  <button
                    onClick={() => onDeleteHighlight(highlight.id)}
                    className="text-[#8ca0bc] transition-colors hover:text-red-400"
                    title="Delete"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))
          )
        )}

        {/* ── Notes Tab ── */}
        {activeTab === "notes" && (
          filteredNotes.length === 0 ? (
            <p className="text-center text-[11px] text-[#8ca0bc] py-8">
              {notes.length === 0 ? "No notes yet." : "No notes match your filter."}
            </p>
          ) : (
            filteredNotes.map((note) => (
              <div key={note.id} className="rounded bg-[#1a2b3c] p-2.5 group">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-semibold text-[#6883ac]">
                      {NOTE_TYPE_LABELS[note.type]}
                    </span>
                    <span className="text-[#8ca0bc] text-[10px]">·</span>
                    <button
                      onClick={() => onNavigate(note.pageIndex)}
                      className="text-[10px] text-[#8ca0bc] transition-colors hover:text-[#6883ac] hover:underline"
                    >
                      {pageNames[note.pageIndex] ?? `Page ${note.pageIndex + 1}`}
                    </button>
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => onEditNote(note)} className="text-[#8ca0bc] transition-colors hover:text-[#e8edf4]">
                      <ArrowRight className="h-3 w-3" />
                    </button>
                    <button onClick={() => onDeleteNote(note.id)} className="text-[#8ca0bc] transition-colors hover:text-red-400">
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>
                <p className="text-[11px] text-[#e8edf4] line-clamp-2">{note.content}</p>
              </div>
            ))
          )
        )}

        {/* ── Stats Tab ── */}
        {activeTab === "stats" && (
          <div className="space-y-4 py-2">
            {/* Summary stats */}
            <div className="grid grid-cols-2 gap-2">
              {stats.map((s) => (
                <div key={s.label} className="rounded bg-[#1a2b3c] p-3 text-center">
                  <p className="text-[20px] font-bold text-[#6883ac]">{s.value}</p>
                  <p className="text-[10px] text-[#8ca0bc]">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Color distribution */}
            {highlights.length > 0 && (
              <div>
                <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.12em] text-[#6883ac]">
                  Highlight Colors
                </p>
                <div className="space-y-1.5">
                  {colorCounts.filter((c) => c.count > 0).map(({ color, count }) => (
                    <div key={color} className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: HIGHLIGHT_COLORS[color].hex }}
                      />
                      <span className="text-[10px] text-[#8ca0bc] w-20">{HIGHLIGHT_COLORS[color].label}</span>
                      <div className="flex-1 h-1.5 bg-[#1a2b3c] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${(count / highlights.length) * 100}%`,
                            backgroundColor: HIGHLIGHT_COLORS[color].hex,
                          }}
                        />
                      </div>
                      <span className="text-[10px] text-[#8ca0bc] w-4">{count}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Most active pages */}
            {topPages.length > 0 && (
              <div>
                <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.12em] text-[#6883ac]">
                  Most Annotated Pages
                </p>
                <div className="space-y-1">
                  {topPages.map(([pageIdx, count]) => (
                    <div key={pageIdx} className="flex items-center justify-between">
                      <button
                        onClick={() => onNavigate(Number(pageIdx))}
                        className="text-[11px] text-[#e8edf4] transition-colors hover:text-[#6883ac] hover:underline truncate max-w-[200px]"
                      >
                        {pageNames[Number(pageIdx)] ?? `Page ${Number(pageIdx) + 1}`}
                      </button>
                      <span className="text-[10px] text-[#8ca0bc]">{count} highlights</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
