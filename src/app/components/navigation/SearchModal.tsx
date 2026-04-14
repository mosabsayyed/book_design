import { useMemo } from "react";
import type { SearchResult } from "../../types/bookReader";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Input } from "../ui/input";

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
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-white/15 bg-[linear-gradient(160deg,rgba(10,15,25,0.96),rgba(20,27,39,0.94))] text-neutral-100 shadow-[0_24px_70px_rgba(0,0,0,0.5)] sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="text-xl tracking-tight text-white">Search Book</DialogTitle>
          <DialogDescription className="text-neutral-300">
            Search across page titles, chapters, and key book concepts.
          </DialogDescription>
        </DialogHeader>

        <Input
          autoFocus
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search chapters, parts, or appendices"
          className="h-10 border-white/15 bg-white/10 text-neutral-100 placeholder:text-neutral-400"
        />

        {showRecent ? (
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.14em] text-neutral-400">Recent</p>
            <div className="flex flex-wrap gap-2">
              {recentTerms.length === 0 && (
                <p className="text-sm text-neutral-400">No recent searches yet.</p>
              )}
              {recentTerms.map((term) => (
                <Button
                  key={term}
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="border border-white/10 bg-white/10 text-neutral-100 hover:bg-white/20"
                  onClick={() => onUseTerm(term)}
                >
                  {term}
                </Button>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-h-[45vh] space-y-2 overflow-auto pr-1">
            {results.length === 0 ? (
              <p className="text-sm text-neutral-400">No results.</p>
            ) : (
              results.map((result) => (
                <Button
                  key={`${result.pageIndex}-${result.title}`}
                  type="button"
                  variant="ghost"
                  className="h-auto w-full justify-between border border-white/5 bg-white/[0.03] py-2 text-left hover:bg-white/[0.08]"
                  onClick={() => onSelectResult(result)}
                >
                  <span className="truncate text-sm text-neutral-100">{result.title}</span>
                  <span className="text-xs text-neutral-300">Page {result.pageIndex + 1}</span>
                </Button>
              ))
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
