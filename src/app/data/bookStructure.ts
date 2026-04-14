import type { PageEntryLike, TocItem } from "../types/bookReader";
import { CHAPTER_TITLES, PART_TITLES } from "./chapterTitles";

const ROMAN_TO_NUM: Record<string, number> = {
  I: 1, II: 2, III: 3, IV: 4, V: 5,
};

function getKindFromName(name: string): TocItem["kind"] {
  if (/^cover$/i.test(name) || /table of contents|preface/i.test(name)) {
    return "front";
  }
  // Only "Part X - Divider" is a navigable part header
  if (/^part\s+[ivx]+\s+-\s+divider$/i.test(name)) {
    return "part";
  }
  // All other "Part X - ..." names (Executive Briefs, inserts, etc.) — skip
  if (/^part\s+[ivx]+/i.test(name)) {
    return "other";
  }
  if (/^chapter\s+\d+/i.test(name)) {
    return "chapter";
  }
  if (/appendix/i.test(name)) {
    return "appendix";
  }
  if (/source notes|back cover/i.test(name)) {
    return "back";
  }
  return "other";
}

function normalizeTitle(name: string): string {
  const base = name
    .replace(/\s+-\s+Page\s+\d+/i, "")
    .replace(/\s+\(\d+\/\d+\)$/i, "")
    .trim();

  // "Part I - Divider" → "Part I: The Illusion of Progress"
  const partDividerMatch = base.match(/^(Part\s+(I{1,3}V?|VI{0,3}|IV|V))\s+-\s+Divider$/i);
  if (partDividerMatch) {
    const partLabel = partDividerMatch[1];
    const roman = partDividerMatch[2].toUpperCase();
    const num = ROMAN_TO_NUM[roman];
    const title = num ? PART_TITLES[num] : undefined;
    return title ? `Part ${num}: ${title}` : partLabel;
  }

  const chapterMatch = base.match(/^chapter\s+(\d+)/i);
  if (chapterMatch) {
    const chapterNumber = Number(chapterMatch[1]);
    const title = CHAPTER_TITLES[chapterNumber];
    if (title) {
      return `Chapter ${chapterNumber}: ${title}`;
    }
  }

  return base;
}

export function buildTocFromPages(pages: PageEntryLike[]): TocItem[] {
  const seen = new Set<string>();
  const toc: TocItem[] = [];

  pages.forEach((page, pageIndex) => {
    const kind = getKindFromName(page.name);
    // Skip editorial inserts, executive briefs, callbacks, etc.
    if (kind === "other") return;

    const title = normalizeTitle(page.name);
    if (seen.has(title)) {
      return;
    }
    seen.add(title);
    toc.push({
      id: `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${pageIndex}`,
      title,
      pageIndex,
      kind,
    });
  });

  return toc;
}
