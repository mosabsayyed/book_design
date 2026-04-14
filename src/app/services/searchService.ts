import Fuse from "fuse.js";
import type { SearchResult } from "../types/bookReader";

interface SearchablePage {
  pageIndex: number;
  title: string;
  keywords?: string;
}

export class SearchService {
  private readonly fuse: Fuse<SearchablePage>;
  private readonly items: SearchablePage[];

  constructor(items: SearchablePage[]) {
    this.items = items;
    this.fuse = new Fuse(items, {
      keys: ["title", "keywords"],
      threshold: 0.55,
      ignoreLocation: true,
      includeScore: true,
      minMatchCharLength: 1,
    });
  }

  search(query: string, limit = 10): SearchResult[] {
    const trimmed = query.trim();
    if (!trimmed) {
      return [];
    }

    const fuzzyResults = this.fuse
      .search(trimmed, { limit })
      .map((item) => ({
        pageIndex: item.item.pageIndex,
        title: item.item.title,
        score: item.score,
      }));

    if (fuzzyResults.length > 0) {
      return fuzzyResults;
    }

    const q = trimmed.toLowerCase();
    return this.items
      .filter((item) => {
        const haystack = `${item.title} ${item.keywords ?? ""}`.toLowerCase();
        return haystack.includes(q);
      })
      .slice(0, limit)
      .map((item) => ({
        pageIndex: item.pageIndex,
        title: item.title,
        score: 0,
      }));
  }
}
