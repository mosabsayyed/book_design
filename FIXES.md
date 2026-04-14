# Book Design — Editorial & Layout Fixes

All changes applied to source components in `/src/imports/`.

---

## 1. Layout Fixes (12 pages)

### p55 — `InsertCallbackCh10/InsertCallbackCh10.tsx`
**Problem:** Large blank gap; content ended at ~360px with nothing below it.  
**Fix:** Added "End of Chapter Ten · Callback" end marker at `top:480px`.

### p61 — `P57Ch11P4/P57Ch11P4.tsx`
**Problem:** "End of Part Three" marker positioned at `top:240px` but text ran to ~275px — overlap.  
**Fix:** Moved end marker from `top:240px` → `top:320px`.

### p66 — `P62Ch12P4/P62Ch12P4.tsx`
**Problem:** Pull-quote at `top:380px` but body text ran to ~510px — only 57px remaining, pull-quote ~81px tall.  
**Fix:** Removed pull-quote entirely (no room to place without overlap).

### p67 — `P63Ch12P5/P63Ch12P5.tsx`
**Problem:** Pull-quote at `top:320px` while text ended at ~354px — 34px gap, pull-quote visually too high.  
**Fix:** Moved pull-quote from `top:320px` → `top:375px`.

### p68 — `P64Ch12P6/P64Ch12P6.tsx`
**Problem:** Pull-quote at `top:330px` while text ended at ~367px.  
**Fix:** Moved pull-quote from `top:330px` → `top:385px`.

### p75 — `P71Ch14P2/P71Ch14P2.tsx`
**Problem:** Pull-quote at `top:430px` but text ran to ~546px — only 21px remaining before footer.  
**Fix:** Removed pull-quote entirely (no room to place without overflow).

### p86 — `P80Ch15P5/P80Ch15P5.tsx`
**Problem:** "End of Chapter Fifteen" marker placed on wrong page (Chapter 15 continues through p90).  
**Fix:** Removed the end marker entirely from this page.

### p87 — `P81Ch15P6/P81Ch15P6.tsx`
**Problem:** Saudi Case content with `h-[468px]` container; blank gap at bottom (~529px→567px).  
**Fix:** Added a subtle "· continues ·" gold section separator at `top:535px` to fill the gap and signal continuation.

### p90 — `P82Ch15P7/P82Ch15P7.tsx`
**Problem:** Actual last page of Chapter 15 had no end marker.  
**Fix:** Added "End of Chapter Fifteen" end marker at `top:510px`.

### p94 — `P85Ch16P3/P85Ch16P3.tsx`
**Problem:** Reported as potentially tight.  
**Fix:** None — reviewed and confirmed text ends at ~558px, within the 567px footer boundary.

### p96 — `P87Ch16P5/P87Ch16P5.tsx`
**Problem:** Final two paragraphs on "cognitive sovereignty" overflowed past footer (~573px vs 567px limit).  
**Fix:** Condensed the two closing paragraphs into a single shorter paragraph to bring content within bounds.

### p99 — `P90Ch16P8/P90Ch16P8.tsx`
**Problem:** "End of Part Five" marker at `top:435px` buried inside body text running to ~511px.  
**Fix:** Moved end marker from `top:435px` → `top:515px`.

### p102 — `P91SourceNotes/P91SourceNotes.tsx`
**Problem:** Blue "note on terms" box at `top:320px` overlapping the last three source note items (text ran to ~403px).  
**Fix:** Moved box from `top:320px` → `top:415px`; note text from `top:323px` → `top:418px`.

---

## 2. Heading Style Fix

### p47 — `InsertDataJourney/InsertDataJourney.tsx`
**Problem:** An `<h2>` tag styled as a chapter title was used for insert/sidebar content — incorrect semantic and visual hierarchy.  
**Fix:** Changed the heading to use insert-style formatting: 13px bold text with a gold underline (matching other insert headings throughout the book).

---

## 3. Chapter Divider Spacing Fix

### p43 — `P41Ch7P1/P41Ch7P1.tsx`
**Problem:** Gap between chapter title and the first body paragraph was too large; the gold divider line was visually disconnected from the heading.  
**Fix:** Moved chapter divider from `top:102px` → `top:83px`; body text block from `top:114px` → `top:95px`.

---

## 4. Third-Person Rewrite

### p30 — `P29Ch5P1/P29Ch5P1.tsx`
**Problem:** One paragraph described the author's reasoning in third person ("the author's construction", "this chapter treats", "This handbook treats", "What this handbook proposes").  
**Fix:** Rewrote to first person:
- "That is why this chapter treats sovereignty as more than hosting" → "That is why I treat sovereignty here as more than hosting"
- "This handbook treats digital capability as a sixth strategic dimension" → "I treat digital capability here as a sixth strategic dimension"
- "the author's construction" → "my own construction"
- "What this handbook proposes is not that the five pillars listed here" → "What I propose here is not that the five pillars listed below"

---

## 5. Global Phrase Rewrites ("This handbook / This chapter / This Part")

All occurrences in body-text chapters rewritten to first-person or neutral form. Preface and source-notes context retained as appropriate.

| File | Original | Rewritten |
|------|----------|-----------|
| `P30Ch5P2/P30Ch5P2.tsx` | "This handbook uses the label" | "I use the label" |
| `P30Ch5P2/P30Ch5P2.tsx` | "This handbook extends the concept to the state level" | "I extend the concept here to the state level" |
| `P25Ch4P3/P25Ch4P3.tsx` | "This handbook uses the phrase AI OS as a public-sector framing" | "I use the phrase AI OS here as a public-sector framing" |
| `P54Ch11P1/P54Ch11P1.tsx` | "This handbook calls it compounding intelligence." | "I call it compounding intelligence." |
| `P54Ch11P1/P54Ch11P1.tsx` | "This handbook applies the concept specifically to public-sector institutional memory" | "I apply the concept specifically to public-sector institutional memory" |
| `P83Ch16P1/P83Ch16P1.tsx` | "This chapter is intentionally forward-looking. …this chapter is a logical extrapolation" | "The argument ahead is intentionally forward-looking. …this final chapter is a logical extrapolation" |
| `P83Ch16P1/P83Ch16P1.tsx` | "described throughout this handbook" | "described in earlier chapters" |
| `P89Ch16P7/P89Ch16P7.tsx` | "This handbook has noted that an AI OS supports continuity during disruption." | "As noted in earlier chapters, an AI OS supports continuity during disruption." |
| `P90Ch16P8/P90Ch16P8.tsx` | "described in this handbook" | "described in these pages" |
| `P90Ch16P8/P90Ch16P8.tsx` | "That is why this decade-horizon chapter belongs at the end of the book." | "That is why this final chapter belongs at the end — as a horizon, not a prescription." |
| `P91SourceNotes/P91SourceNotes.tsx` | "This handbook is a practical synthesis." | "The present work is a practical synthesis." |

---

## Files Modified (complete list)

| Component File | Page | Change Category |
|---------------|------|-----------------|
| `InsertCallbackCh10.tsx` | p55 | Layout — added end marker |
| `P57Ch11P4.tsx` | p61 | Layout — moved end marker |
| `P62Ch12P4.tsx` | p66 | Layout — removed pull-quote |
| `P63Ch12P5.tsx` | p67 | Layout — moved pull-quote |
| `P64Ch12P6.tsx` | p68 | Layout — moved pull-quote |
| `P71Ch14P2.tsx` | p75 | Layout — removed pull-quote |
| `P80Ch15P5.tsx` | p86 | Layout — removed wrong end marker |
| `P81Ch15P6.tsx` | p87 | Layout — added continuation separator |
| `P82Ch15P7.tsx` | p90 | Layout — added end marker |
| `P87Ch16P5.tsx` | p96 | Layout — condensed overflowing paragraphs |
| `P90Ch16P8.tsx` | p99 | Layout — moved end marker |
| `P91SourceNotes.tsx` | p102 | Layout — moved note box + phrase rewrite |
| `P41Ch7P1.tsx` | p43 | Spacing — tightened chapter divider |
| `InsertDataJourney.tsx` | p47 | Style — fixed heading hierarchy |
| `P29Ch5P1.tsx` | p30 | Content — third-person → first-person |
| `P30Ch5P2.tsx` | p31 | Content — phrase rewrite |
| `P25Ch4P3.tsx` | p25 | Content — phrase rewrite |
| `P54Ch11P1.tsx` | p55 | Content — phrase rewrite |
| `P83Ch16P1.tsx` | p84 | Content — phrase rewrite |
| `P89Ch16P7.tsx` | p90 | Content — phrase rewrite |
| `P90Ch16P8.tsx` | p91 | Content — phrase rewrite |
