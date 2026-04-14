import type { TocItem } from "../../types/bookReader";

interface TableOfContentsProps {
  tocItems: TocItem[];
  currentPage: number;
  onNavigate: (pageIndex: number) => void;
}

export function TableOfContents({
  tocItems,
  currentPage,
  onNavigate,
}: TableOfContentsProps) {
  return (
    <div className="max-h-[65vh] overflow-auto px-2.5 pb-4">
      <div className="space-y-px">
        {tocItems.map((item) => {
          const isActive = item.pageIndex === currentPage;

          if (item.kind === "part") {
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.pageIndex)}
                className={`mt-2 flex w-full items-center justify-between rounded px-2.5 py-1.5 text-left transition-colors first:mt-0 ${
                  isActive
                    ? "bg-[#1f3b63] text-[#d4af37]"
                    : "bg-[#1a2e4a] text-[#93afd4] hover:bg-[#1f3b63] hover:text-[#d4af37]"
                }`}
              >
                <span className="text-[10px] font-bold uppercase tracking-widest">
                  {item.title}
                </span>
                <span className="ml-2 shrink-0 text-[10px] opacity-40">{item.pageIndex + 1}</span>
              </button>
            );
          }

          if (item.kind === "chapter") {
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.pageIndex)}
                className={`flex w-full items-center justify-between rounded px-2.5 py-1 pl-4 text-left transition-colors ${
                  isActive
                    ? "bg-neutral-700/60 text-white"
                    : "text-neutral-400 hover:bg-neutral-800/60 hover:text-neutral-200"
                }`}
              >
                <span className="text-[11px]">{item.title}</span>
                <span className="ml-2 shrink-0 text-[10px] text-neutral-600">{item.pageIndex + 1}</span>
              </button>
            );
          }

          if (item.kind === "appendix") {
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.pageIndex)}
                className={`flex w-full items-center justify-between rounded px-2.5 py-1 pl-4 text-left transition-colors ${
                  isActive
                    ? "bg-neutral-700/60 text-white"
                    : "text-neutral-500 hover:bg-neutral-800/60 hover:text-neutral-300"
                }`}
              >
                <span className="text-[11px] italic">{item.title}</span>
                <span className="ml-2 shrink-0 text-[10px] text-neutral-600">{item.pageIndex + 1}</span>
              </button>
            );
          }

          // front / back matter
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.pageIndex)}
              className={`flex w-full items-center justify-between rounded px-2.5 py-1 text-left transition-colors ${
                isActive
                  ? "bg-neutral-700/60 text-white"
                  : "text-neutral-600 hover:bg-neutral-800/60 hover:text-neutral-400"
              }`}
            >
              <span className="text-[10px]">{item.title}</span>
              <span className="ml-2 shrink-0 text-[10px] text-neutral-700">{item.pageIndex + 1}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

