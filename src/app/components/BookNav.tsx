import {
  ChevronLeft,
  ChevronRight,
  Search,
  List,
  Bookmark,
  Type,
  BookOpen,
  Accessibility,
} from "lucide-react";

interface BookNavProps {
  variant: "top" | "bottom";
  currentPage: number;
  totalPages: number;
  isBookmarked: boolean;
  onNext: () => void;
  onPrev: () => void;
  onOpenContents: () => void;
  onOpenSearch: () => void;
  onToggleBookmark: () => void;
  onOpenAppearance: () => void;
  onOpenAccessibility: () => void;
  onOpenNotebook: () => void;
}

export function BookNav({
  variant,
  currentPage,
  totalPages,
  isBookmarked,
  onNext,
  onPrev,
  onOpenContents,
  onOpenSearch,
  onToggleBookmark,
  onOpenAppearance,
  onOpenAccessibility,
  onOpenNotebook,
}: BookNavProps) {
  const btn =
    "flex flex-1 h-7 appearance-none items-center justify-center gap-1.5 border-none bg-[#1f3b63] px-2 text-[10px] font-bold uppercase tracking-wider text-[#e6edf7] transition-colors hover:bg-[#15243b] hover:text-[#d4af37] disabled:cursor-not-allowed disabled:opacity-40";

  if (variant === "top") {
    return (
      <div className="w-[420px] max-w-full py-0.5" style={{ fontFamily: "Inter" }}>
        <div className="flex w-full gap-0.5">
          <button type="button" className={btn} onClick={onOpenAppearance}>
            <Type className="h-3.5 w-3.5" />
            Display
          </button>
          <button type="button" className={btn} onClick={onOpenAccessibility}>
            <Accessibility className="h-3.5 w-3.5" />
            Aids
          </button>
          <button type="button" className={btn} onClick={onOpenNotebook}>
            <BookOpen className="h-3.5 w-3.5" />
            Notebook
          </button>
          <button type="button" className={`${btn} ${isBookmarked ? "text-[#d4af37]" : ""}`} onClick={onToggleBookmark}>
            <Bookmark className="h-3.5 w-3.5" />
            {isBookmarked ? "Saved" : "Save"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-0 w-[420px] max-w-full py-0.5" style={{ fontFamily: "Inter" }}>
      <div className="flex w-full gap-0.5">
        <button
          type="button"
          className={btn}
          onClick={onPrev}
          disabled={currentPage === 0}
        >
          <ChevronLeft className="h-4 w-4" />
          Prev
        </button>
        <button type="button" className={btn} onClick={onOpenContents}>
          <List className="h-3.5 w-3.5" />
          Contents
        </button>
        <button type="button" className={btn} onClick={onOpenSearch}>
          <Search className="h-3.5 w-3.5" />
          Search
        </button>
        <button
          type="button"
          className={btn}
          onClick={onNext}
          disabled={currentPage === totalPages - 1}
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
