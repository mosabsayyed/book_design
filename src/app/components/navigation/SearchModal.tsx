import { useMemo } from "react";
import type { SearchResult } from "../../types/bookReader";

interface SearchModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  query: string;
  onQueryChange: (query: string) => void;
  results: SearchResult[];
  recentTerms: string[];
  onUseTerm: (query: string) => void;
  onSelectResult: (result: SearchResult) => void;
}

export function SearchModal({
  open,
  onOpenChange,
  query,
  onQueryChange,
  results,
  recentTerms,
  onUseTerm,
  onSelectResult,
}: SearchModalProps) {
  const showRecent = useMemo(() => query.trim().length === 0, [query]);

  return (
    <div className="flex flex-col h-full bg-[#0a1223] text-[#e6edf7]" style={{ fontFamily: "Inter" }}>
      {/* Header */}
      <div className="flex flex-col shrink-0 px-4 pt-4 pb-3 border-b border-[#1f3b63]/50">
         <div className="flex items-center justify-between mb-3">
             <span className="text-[14px] font-bold uppercase tracking-widest text-[#d4af37]">Search</span>
             <button onClick={() => onOpenChange(false)} className="p-1 text-[#8ca0bc] transition-colors hover:text-[#fff] hover:bg-[#1a2b3c] rounded-full">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
             </button>
         </div>
        
        <div className="relative">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6883ac]"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input
            autoFocus
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search chapters, parts, or concepts..."
            className="w-full rounded-md bg-[#15243b] py-2 pl-9 pr-3 text-[12px] text-[#e8edf4] placeholder:text-[#6883ac] outline-none border border-[#1f3b63] focus:border-[#d4af37]"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3">
        {showRecent ? (
          <div className="space-y-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#6883ac]">Recent Searches</p>
            <div className="flex flex-wrap gap-2">
              {recentTerms.length === 0 && (
                <p className="text-[11px] text-[#4a5568]">No recent searches yet.</p>
              )}
              {recentTerms.map((term) => (
                <button
                  key={term}
                  type="button"
                  className="rounded px-3 py-1.5 bg-[#15243b] text-[11px] text-[#8ca0bc] hover:bg-[#1f3b63] hover:text-[#d4af37] border border-[#1f3b63] transition-colors"
                  onClick={() => onUseTerm(term)}
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-1">
            {results.length === 0 ? (
              <p className="text-[11px] text-[#4a5568] py-4 text-center">No results found.</p>
            ) : (
              results.map((result) => (
                <button
                  key={`${result.pageIndex}-${result.title}`}
                  type="button"
                  className="group flex w-full items-start gap-3 rounded-md px-3 py-2 text-left transition-colors bg-[#15243b] hover:bg-[#1f3b63] border border-transparent hover:border-[#6883ac]"
                  onClick={() => onSelectResult(result)}
                >
                  <span className="min-w-0 flex-1">
                     <span className="block text-[12px] leading-tight text-[#e8edf4] group-hover:text-white">
                       {result.title}
                     </span>
                  </span>
                  <span className="mt-0.5 shrink-0 text-[10px] text-[#6883ac]">Page {result.pageIndex + 1}</span>
                </button>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
