# Book Design — Per-Page QA Checklist

Apply this checklist to EVERY page after ANY edit. View page in browser before marking done.

## Typography
- [ ] Body text: Inria Serif Regular/Italic/Bold, 10px, leading-[13px], text-justify
- [ ] Chapter headings: Inria Serif Bold, 15px, leading-[19px], text-[#27375a]
- [ ] Running header left: Public Sans Bold, 6px, text-[#808080]
- [ ] Running header right: Inria Serif Italic, 6px, text-[#999] or [#808080]
- [ ] Page number: Public Sans Regular, 8px, text-[#27375a] or [#666]
- [ ] No wrong font families (e.g. Source Sans Pro in body text)
- [ ] No artificially shrunk font sizes in content blocks

## Layout / Overflow
- [ ] All content ends BEFORE top:567px (footer divider)
- [ ] No text or elements clipped at bottom edge
- [ ] No overlap between positioned elements
- [ ] No large blank gaps (underflow) — add end marker or separator if gap > ~60px
- [ ] Pull-quotes only placed where space permits (body text end + 10px + 81px < 567px)
- [ ] End-of-chapter markers ONLY on the actual last page of that chapter
- [ ] End-of-part markers ONLY on the actual last page of that part

## Images
- [ ] Figure image placed IMMEDIATELY before the paragraph that first references it
- [ ] Figure not truncated at bottom or right edge
- [ ] Figure has zoom feature (magnifying glass trigger)
- [ ] Zoom popup has white background (not transparent)
- [ ] Zoom scale does not exceed actual image dimensions (no pixelation)
- [ ] No broken image src paths

## Voice / Language
- [ ] No "This handbook …" in body text — use passive voice ("The phrase X is used here…")
- [ ] No "This chapter …" in body text — rewrite to "The pages ahead…" or passive
- [ ] No "This Part …" in body text
- [ ] No "the author's …" third-person references — rewrite to first person or passive
- [ ] No misplaced inline references that should be footnotes

## Numbering Style
- [ ] NO circled numbers (①②③ or CSS circle badges) — use plain numerals or em-dash lists
- [ ] Lists use consistent style (em dash or plain indent, not decorative icons)

## Color
- [ ] Brand palette only: #27375a (dark navy), #d4af37 (gold), #3366B3 (chapter blue), #111827 (near-black body), #808080/#999 (grey headers), #f8f9fa (page bg)
- [ ] No ad-hoc colors introduced (e.g. bright reds, oranges, purples outside palette)
- [ ] Divider lines use correct colors: footer rgba(17,24,39,0.15) or #ccc on white pages

## Header / Footer
- [ ] Header divider present at top:30px, full width (left:40px, w:340px)
- [ ] Footer divider present at top:567px
- [ ] Both running header texts present (left = book title, right = chapter/section title)
- [ ] Page number present at correct side and position

## Special Elements
- [ ] No "End of Chapter / Part" marker on continuation pages
- [ ] Section separator ("· continues ·") used on pages that continue to next spread
- [ ] Insert/sidebar headings use insert style (13px bold + gold underline), NOT chapter h2
- [ ] Pull-quote border: border-l-[3px] border-[#d4af37] bg-[rgba(212,175,55,0.06)]

## Post-Edit Verification
- [ ] Open page in browser after EVERY change
- [ ] Scroll / zoom to check edges (top, bottom, left, right)
- [ ] Check adjacent pages not broken by the edit

---

## Audit Log — April 13 2026

Full book audit against this checklist. All issues fixed and browser-verified.

| Page | File | Issue | Fix Applied |
|------|------|-------|-------------|
| p9 | InsertCaseStudy | h2 heading; `#1f3b63` border+bg color; `Inter` font; "Throughout this handbook" voice | Insert heading style; `#27375a` brand navy; Public Sans; passive rewrite |
| p40 | InsertCallbackCh6 | `#005a5a` teal callout border+bg | `border-[#27375a] bg-[rgba(39,55,90,0.04)]` |
| p55 | InsertCallbackCh10 | h2 heading remaining after prior session color fix | Insert heading style with gold underline |
| p79 | InsertCh14P1 | `text-[#555]` pull-quote; `Inter` label font | `text-[#808080]`; Public Sans |
| p80 | InsertCh14P2 | `Inter` label font | Public Sans |
| p88 | InsertRegionalAdvantage | `text-[#555]` footnote; `Inter` label font | `text-[#808080]`; Public Sans |
| p89 | InsertNAIIDiagnostic | Pioneer card `#1e6b2e`/`#edf7ef` green; `text-[#333]`; `text-[#444]`; `Inter` | Brand navy `#27375a`/`rgba(39,55,90,0.06)`; `#111827`; `#808080`; Public Sans |
| p100 | InsertAppendixA | h2 heading; `Inter` label font | Insert heading style; Public Sans |
| p101 | InsertAppendixB | h2 heading; `bg-[#f5f8fc]` blockquote; `Inter` label font | Insert heading style; `rgba(39,55,90,0.04)`; Public Sans |
| p102 | P91SourceNotes | `text-[#6b7280]` italic intro | `text-[#808080]` |

**Previously fixed (prior session):** p55 green callout (session 1), p71 circles, p87 font, p90 overlap, p91 h2, p102 gap, task-7 passive voice (P25Ch4P3, P30Ch5P2, P54Ch11P1)
