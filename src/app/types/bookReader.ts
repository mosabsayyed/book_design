export interface PageEntryLike {
  name: string;
}

export interface TocItem {
  id: string;
  title: string;
  pageIndex: number;
  kind: "front" | "part" | "chapter" | "appendix" | "back" | "other";
}

export interface SearchResult {
  pageIndex: number;
  title: string;
  score?: number;
}

export interface ReaderState {
  currentPage: number;
  visitedPages: number[];
  lastReadAt: number;
  bookmarks: number[];
  searchHistory: string[];
}
