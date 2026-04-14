import { Button } from "../ui/button";

interface BookmarkItem {
  pageIndex: number;
  name: string;
}

interface BookmarksPanelProps {
  bookmarks: BookmarkItem[];
  onNavigate: (pageIndex: number) => void;
  onRemove: (pageIndex: number) => void;
}

export function BookmarksPanel({
  bookmarks,
  onNavigate,
  onRemove,
}: BookmarksPanelProps) {
  if (bookmarks.length === 0) {
    return <p className="text-sm text-neutral-400">No bookmarks yet.</p>;
  }

  return (
    <div className="max-h-[50vh] space-y-2 overflow-auto pr-1">
      {bookmarks.map((bookmark) => (
        <div
          key={`${bookmark.pageIndex}-${bookmark.name}`}
          className="flex items-center justify-between gap-2 rounded-md border border-neutral-700 bg-neutral-800 p-2"
        >
          <button
            type="button"
            onClick={() => onNavigate(bookmark.pageIndex)}
            className="min-w-0 flex-1 text-left"
          >
            <p className="truncate text-sm text-neutral-100">{bookmark.name}</p>
            <p className="text-xs text-neutral-400">Page {bookmark.pageIndex + 1}</p>
          </button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => onRemove(bookmark.pageIndex)}
          >
            Remove
          </Button>
        </div>
      ))}
    </div>
  );
}
