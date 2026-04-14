import {
  ChevronLeft,
  ChevronRight,
  Search,
  List,
  Bookmark,
  LayoutGrid,
  ZoomIn,
} from "lucide-react";

interface BookNavProps {
  variant: "top" | "bottom";
  currentPage: number;
  totalPages: number;
  isBookmarked: boolean;
  hasFigure?: boolean;
  onNext: () => void;
  onPrev: () => void;
  onOpenToc: () => void;
  onOpenSearch: () => void;
  onOpenGoTo: () => void;
  onToggleBookmark: () => void;
  onOpenFigures: () => void;
  onZoomFigure?: () => void;
}

export function BookNav({
  variant,
  currentPage,
  totalPages,
  isBookmarked,
  hasFigure = false,
  onNext,
  onPrev,
  onOpenToc,
  onOpenSearch,
  onOpenGoTo,
  onToggleBookmark,
  onOpenFigures,
  onZoomFigure,
}: BookNavProps) {
  const btn =
    "flex flex-1 h-7 appearance-none items-center justify-center gap-1 border-none bg-[#1f3b63] px-2 text-[10px] font-medium leading-none tracking-tight text-[#e6edf7] transition-colors hover:bg-[#193250] hover:text-[#d4af37] disabled:cursor-not-allowed disabled:opacity-40";

  if (variant === "top") {
    return (
      <div className="w-[420px] max-w-full py-0.5" style={{ fontFamily: "Inter" }}>
        <div className="flex w-full gap-0.5">
          <button type="button" className={btn} onClick={onToggleBookmark}>
            <Bookmark className="h-3 w-3" />
            {isBookmarked ? "Saved" : "Bookmark"}
          </button>
          <button type="button" className={btn} onClick={onOpenGoTo}>
            <Bookmark className="h-3 w-3" />
            Go To
          </button>
          <button type="button" className={btn} onClick={onOpenSearch}>
            <Search className="h-3 w-3" />
            Search
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-0 w-[420px] max-w-full py-0" style={{ fontFamily: "Inter" }}>
      <div className="flex w-full gap-0.5">
        <button
          type="button"
          className={btn}
          onClick={onPrev}
          disabled={currentPage === 0}
        >
          <ChevronLeft className="h-3 w-3" />
          Prev
        </button>
        <button type="button" className={btn} onClick={onOpenToc}>
          <List className="h-3 w-3" />
          TOC
        </button>
        <button
          type="button"
          className={btn}
          onClick={onZoomFigure}
          title="Zoom this page"
        >
          <ZoomIn className="h-3 w-3" />
          Zoom
        </button>
        <button type="button" className={btn} onClick={onOpenFigures}>
          <LayoutGrid className="h-3 w-3" />
          Media
        </button>
        <button
          type="button"
          className={btn}
          onClick={onNext}
          disabled={currentPage === totalPages - 1}
        >
          Next
          <ChevronRight className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
