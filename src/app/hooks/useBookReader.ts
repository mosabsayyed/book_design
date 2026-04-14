import { useEffect, useMemo, useState } from "react";
import { loadReaderState, saveReaderState } from "../services/storageService";
import type { ReaderState } from "../types/bookReader";

function makeInitialState(): ReaderState {
  return {
    currentPage: 0,
    visitedPages: [0],
    lastReadAt: Date.now(),
    bookmarks: [],
    searchHistory: [],
  };
}

/** Read the `?page=N` query param (1-based printed page number). Returns null if absent/invalid. */
function getPageFromUrl(totalPages: number): number | null {
  try {
    const param = new URLSearchParams(window.location.search).get("page");
    if (param === null) return null;
    const n = parseInt(param, 10);
    if (isNaN(n)) return null;
    // URL param is 1-based printed page number; convert to 0-based array index
    return Math.max(0, Math.min(n - 1, totalPages - 1));
  } catch {
    return null;
  }
}

export function useBookReader(totalPages: number) {
  const [state, setState] = useState<ReaderState>(() => {
    if (typeof window === "undefined") {
      return makeInitialState();
    }
    const base = loadReaderState() ?? makeInitialState();
    const urlPage = getPageFromUrl(totalPages);
    if (urlPage !== null) {
      return {
        ...base,
        currentPage: urlPage,
        visitedPages: base.visitedPages.includes(urlPage)
          ? base.visitedPages
          : [...base.visitedPages, urlPage],
      };
    }
    return base;
  });

  useEffect(() => {
    saveReaderState(state);
  }, [state]);

  // Keep ?page= URL param in sync so navigation is shareable/linkable (1-based printed page number)
  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("page", String(state.currentPage + 1));
    window.history.replaceState(null, "", url.toString());
  }, [state.currentPage]);

  const currentPage = Math.max(0, Math.min(state.currentPage, totalPages - 1));

  const visitedCount = useMemo(() => {
    return new Set(state.visitedPages).size;
  }, [state.visitedPages]);

  const progressPercentage = useMemo(() => {
    if (totalPages <= 0) {
      return 0;
    }
    return Math.round((visitedCount / totalPages) * 100);
  }, [totalPages, visitedCount]);

  const goToPage = (pageIndex: number) => {
    const safeIndex = Math.max(0, Math.min(pageIndex, totalPages - 1));
    setState((prev) => ({
      ...prev,
      currentPage: safeIndex,
      lastReadAt: Date.now(),
      visitedPages: prev.visitedPages.includes(safeIndex)
        ? prev.visitedPages
        : [...prev.visitedPages, safeIndex],
    }));
  };

  const nextPage = () => goToPage(currentPage + 1);
  const prevPage = () => goToPage(currentPage - 1);

  const toggleBookmark = (pageIndex: number) => {
    setState((prev) => {
      const exists = prev.bookmarks.includes(pageIndex);
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((p) => p !== pageIndex)
          : [...prev.bookmarks, pageIndex],
      };
    });
  };

  const addSearchTerm = (query: string) => {
    const normalized = query.trim();
    if (!normalized) {
      return;
    }

    setState((prev) => {
      const withoutDuplicate = prev.searchHistory.filter((item) => item !== normalized);
      return {
        ...prev,
        searchHistory: [normalized, ...withoutDuplicate].slice(0, 10),
      };
    });
  };

  return {
    state,
    currentPage,
    progressPercentage,
    goToPage,
    nextPage,
    prevPage,
    toggleBookmark,
    addSearchTerm,
  };
}
