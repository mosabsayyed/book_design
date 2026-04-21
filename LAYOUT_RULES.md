# Book Layout Rules — Text Flow, Page Filling, and Reflow

**Read this before any text edit, paragraph reorder, or diagram insertion.**
This file documents the actual rules used across `src/imports/IAMNOTAPAGENUMBER###/IAMNOTAPAGENUMBER###.tsx`. Pages use **absolute positioning with fixed bounding boxes** — content does not reflow automatically. Every change must respect the geometry below.

---

## 1. Page Geometry (constant across all 105 pages)

| Element | Position | Notes |
|---|---|---|
| Page canvas | 420 × 595 px | `bg-[#f8f9fa]` |
| Side margins | left = 40px, right = 40px | content width = **340px** |
| Header text | top = 20–21px | running header + section header (`text-[#808080]`) |
| Header divider | top = 30px, h-px | `bg-[rgba(17,24,39,0.15)]` |
| Chapter label "Chapter X" | top = 40px | chapter openers only |
| Chapter title | top = 53px, font 15px, line-height 19px | chapter openers only |
| Chapter accent line | top = 83px | gold (`#d4af37`) or blue (`#3366B3`) |
| **Body content top** | **55px** (standard) **/ 95px** (chapter opener) | |
| **Footer divider** | **top = 567px**, h-px | hard ceiling for body content |
| Page number | top = 572px | `text-[#27375a] text-[8px]` |
| Body text | font 10px, **line-height 13px** | `font-['Inria_Serif:Regular']` |

**Usable body height:**
- Standard page: `567 − 55 = 512px` ≈ **39 lines**
- Chapter opener page: `567 − 95 = 472px` ≈ **36 lines**

**Paragraph spacing:** an empty `<p>&nbsp;</p>` with `leading-[13px]` consumes exactly 1 line (13px).

---

## 2. The Filling Target

> **Fill the page to its maximum, leaving exactly 2 empty lines (≈ 26px) above the footer divider.**

- **Body text bottom should land between `top:528px` and `top:541px`** (last visible text line baseline).
- Below that, leave ~26px of breathing room before the footer divider at `top:567px`.
- This 26px gap is **not** a stylistic preference — it is the visual rhythm that separates body text from the footer/page number block.

### 2a. Underflow (forbidden)

Text ending **above** `top:520px` is underflow. The page looks empty and unfinished. Common cause: an entire paragraph was pushed to the next page when it should have been broken across the boundary.

**Example of underflow:** P024 (chapter opener) ends with the setup line "A useful definition is this:" at ~`top:280px` — leaves ~287px of dead space because the definition that follows was moved to P025.

### 2b. Overflow (forbidden)

Text extending **below** `top:567px` (the footer divider) overlaps the divider, page number, or — worse — figures on the same page. **This is the P25/26/27 incident** that prompted these rules.

---

## 3. Paragraph Breaking Across Pages

When the body text reaches the bottom of a page mid-paragraph, you have two options:

### Option A — Break the paragraph across pages (PREFERRED)
- Continue the paragraph on the next page starting at the body content top.
- No special markup needed; just split the `<p>...</p>` into two `<p>...</p>` blocks across the two files.
- The reader recognizes continuation by the lack of paragraph spacing at the start of the next page.

### Option B — Push the whole paragraph to the next page
Only choose this when **all** of the following are true:
- The current page already fills to within 2 lines of the footer (no underflow created).
- Moving the paragraph leaves at least 4 lines of room on the next page for it.
- Breaking the paragraph would create an orphan or widow (see §4).

**Default to Option A.** Pushing whole paragraphs is the leading cause of underflow.

---

## 4. Orphan and Widow Rules

These prevent ugly fragments at page boundaries:

### 4a. Single-line widow at top of page — FORBIDDEN
If breaking a paragraph would leave only **1 line (with 1–4 words)** at the top of the next page, **pull a companion line back** so the next page starts with at least 2 lines of that paragraph. (Reduces previous page by 1 line.)

### 4b. Single-line orphan at bottom of page — FORBIDDEN
If a paragraph would start at the very last line of a page (only 1 line of it on the current page, rest on next), **push the entire paragraph forward** to the next page. The current page absorbs the underflow (≤ 1 line of dead space is acceptable here; 2+ lines is not — reflow earlier paragraphs).

### 4c. Orphan headings/subtitles — FORBIDDEN
A bold subtitle or section header (`font-['Inria_Serif:Bold']`) **must always be followed by at least 2 lines of its body paragraph on the same page.** If the subtitle would be the last thing on a page, push the subtitle + paragraph forward together.

### 4d. End-of-chapter markers — FORBIDDEN to split
The "End of Chapter X" annotation, end-marker, ornament, or "Continued on next page" indicator must appear with **at least 2 lines of preceding paragraph text on the same page.** Never let the end-of-chapter annotation be the only content at the top of a page.

### 4e. Chapter openings — special rule
If a new chapter would open with only 1–4 lines of body text on the current page, push the entire chapter opener (label + title + accent + body) to the next page and let the previous page underflow (acceptable underflow exception: chapter boundary).

---

## 5. Reflow Direction (CRITICAL)

> **Text always flows FORWARD across pages. Never backward.**

When you add content (a diagram, a longer paragraph, an inserted sentence) to page N:
1. Content displaced from page N moves to page N+1.
2. Content displaced from page N+1 moves to page N+2.
3. …continue until a page absorbs the spillover within its 39-line budget.
4. If no page absorbs it, **add a new page** rather than cramming.

When you remove content (delete a paragraph, shorten a section), do the **reverse**:
1. Pull the next paragraph from page N+1 up to fill page N.
2. Pull from N+2 to N+1, and so on.
3. If a trailing page becomes empty, delete it and renumber.

**Why this matters:** Pages 25/26/27 broke because an agent dragged sentences *backward* (P27 content stuffed into P26). The absolute box on P26 could not expand, so the overflow overlapped Figure 5. The repair was painful. **Don't repeat it.**

---

## 6. Diagram / Figure Insertion

Diagrams (sourced from `pptx-diagrams/` per `DIAGRAM_MAP.md`) typically occupy **160–230px of vertical height** plus a caption (~20–30px). Total displacement: **180–260px ≈ 14–20 body lines.**

### 6a. Placement principle — "Figure first, then concept"

> **A figure is placed RIGHT BEFORE the first time its concept is mentioned in the body text. When the reader sees the figure, the very next paragraph below should be the topic the figure explains.**

This is a hard rule. Concretely:
1. Identify the **concept** the figure illustrates (e.g. "four-layer stack", "compounding memory").
2. Search the TSX page files (the source of truth — **never `HUMANIZED_TEXT.txt`**, which is stale) for the **first** sentence that introduces that concept.
3. Insert the figure on the same page, positioned **above** that sentence.
4. If the introducing sentence is in the first paragraph of a page, place the figure at `top:55px` (or `top:95px` on a chapter opener) and push the text down.
5. If the introducing sentence is mid-page, place the figure between the preceding paragraph and the introducing sentence, using vertical positioning that keeps the introducing sentence right below the figure caption.

### 6b. Page numbers in DIAGRAM_MAP are approximate

The placement table in `DIAGRAM_MAP.md` lists target pages, but **each diagram insertion shifts all subsequent pages**. The page numbers in the table are anchors, not absolutes:
- Use them to land in the **right neighborhood**.
- Then **search the TSX files in that neighborhood** (e.g. ±3 pages) for the introducing sentence.
- The actual insertion page is wherever the introducing sentence currently lives — not the number in the table.
- After insertion, **update the table** in `DIAGRAM_MAP.md` with the new actual page numbers and mark the entry "PLACED".

### 6c. Caption format (mandatory)

Every figure has TWO parts in the caption:
1. A "Figure N" label — Inria Serif, `text-[10px]`, italic.
2. A **descriptive sentence** that explains what the figure shows — Inria Serif, `text-[8px]`, italic, NOT just a label.

Pattern (extracted from existing P010 Figure 2):
```jsx
<div className="absolute contents font-['Inria_Serif:Italic',sans-serif] italic left-[43px] text-black top-[<Y>px]" data-name="Figure_NN_caption">
  <div className="-translate-x-1/2 absolute leading-[0] left-[59px] text-[10px] text-center top-[<Y>px] whitespace-nowrap">
    <p className="leading-[normal] mb-0 whitespace-pre">{`Figure `}</p>
    <p className="leading-[normal] whitespace-pre">{`N `}</p>
  </div>
  <p className="absolute h-[20px] leading-[normal] left-[88px] text-[8px] top-[<Y>px] w-[292px]">
    <Descriptive sentence — e.g. "Urgency lives between systems: locally defensible recommendations can still conflict without cross-system context.">
  </p>
</div>
```

The descriptive sentence must:
- Be a **complete sentence** (with period)
- Explain the **insight** of the figure, not just name what it is
- Match the tone of existing captions (see P008/Figure 1, P010/Figure 2, P018/Figure 4 for canonical examples)

### 6d. Figure SVG container pattern

```jsx
<div className="absolute h-[<H>px] left-[43px] overflow-clip top-[<Y>px] w-[334px]" data-name="Figure_NN_svg">
  {/* SVG content */}
  <div className="absolute bg-[rgba(128,128,128,0.13)] border-[0.5px] border-black border-solid h-[<H>px] left-0 rounded-[6px] top-0 w-[334px]" />
</div>
```

Width = **334px** (slightly less than 340px content width to give visual breathing room).
Use the navy/steel-blue palette (`#1e3455`, `#2c4766`, `#3f5c7a`, `#5a7898`, `#728eaa`) and Inter font for SVG labels — see `pptx-diagrams/SAMPLE_SVG__lockin_escalation_ladder.svg` for the canonical style.

### 6e. Reflow + verify

1. **Reflow forward** all displaced text per §5.
2. **Verify visually** with the dev server or Playwright screenshot before declaring done.
3. **Update the TOC** (see §9) — every reflow shifts page numbers downstream.

---

## 9. TOC and Cross-Reference Tracking (CRITICAL after every reflow)

When a diagram insertion (or any reflow) shifts page numbers, the following must be updated in the same commit:

### 9a. Tables of Contents
- **`src/imports/IAMNOTAPAGENUMBER002/IAMNOTAPAGENUMBER002.tsx`** — main TOC. Uses `<TocEntry title=... page="..." y={...} />`. The `page` prop is the displayed page number and must match the actual book page where the chapter starts.
- **`src/imports/P2Toc/P2Toc.tsx`** and **`src/imports/Group79/Group79.tsx`** — verify whether these are still used; if so, update them too.

### 9b. In-text page references
Search the TSX pages for "(p<N>)" or "page <N>" or "Figure N (p<N>)" patterns and update any references whose target moved.

### 9c. Figure cross-references
If body text says "see Figure 5" or "as Figure 12 shows", verify the figure number is still correct after insertion (figures may shift if a new one is inserted earlier in the book).

### 9d. Procedure
After each diagram is placed:
1. Determine which subsequent pages shifted (and by how much).
2. Update the TOC entries for any chapter whose start page changed.
3. Grep for `(p<oldN>)` references and update.
4. Re-render and visually inspect the TOC + 2–3 affected pages.

---

## 7. Workflow Checklist (apply to every text/figure change)

Before saving a change, walk through:

- [ ] Did I keep body text within `top:55–541px` (or `top:95–541px` for chapter openers)?
- [ ] Is there ~2 empty lines (~26px) of breathing room above the footer divider at `top:567px`?
- [ ] No widows (1-line top of page)?
- [ ] No orphans (1-line bottom of page, or unaccompanied subtitle)?
- [ ] No end-of-chapter marker stranded alone at top of a page?
- [ ] Did I reflow forward only — never backward?
- [ ] Did I verify visually (dev server or Playwright screenshot)?

Skip any of these and pages 25/26/27 happen again.

---

## 8. Known Existing Issues (to fix during diagram pass)

These pages already violate the rules and should be repaired during the next reflow pass:

- **P024**: severe underflow — chapter opener ends at ~`top:280px`, leaves ~287px dead space.
- **P025/P026/P027**: text was dragged backward; P026 overlaps Figure 5.

When the reflow happens for diagram insertion, these naturally get repaired.
