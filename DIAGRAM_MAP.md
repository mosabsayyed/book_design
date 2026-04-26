# Diagram Insertion Map — 27 Diagrams (3 UPGRADE + 24 NEW)

**Source of truth.** Do not lose this. If a context summary tries to collapse this to "8 diagrams," reject it — the real number is **27**.

All source PNG images live in `pptx-diagrams/` with the filename pattern `<SourceFile>__<Image>` (e.g. `Architecting_the_AI_State_1__image11.png`).

Recovered from conversation transcript at `~/.claude/projects/-home-mosab-projects-Book-Design/3739ed4a-8698-46d6-805d-ddfd4ea1707f.jsonl` lines 1825, 1836, 1847, 1988, 2003.

---

## Master table (all 27 diagrams, with source + verdict + target chapter/page)

| # | Diagram | Source File | Image | Replaces | Verdict | Target chapter | Target page (where assigned) |
|---|---|---|---|---|---|---|---|
| 1 | Four-layer stack | Architecting_the_AI_State (1).pptx | image9.png | Figure 1 (p8) | UPGRADE | Ch1 | **p8** (existing Figure 1) |
| 2 | Lock-In Escalation Ladder | Architecting_the_AI_State (1).pptx | image7.png | Figure 4 (p18) | UPGRADE | Ch3 | **p18** (existing Figure 4) |
| 3 | Six Layers of the AI OS | Sovereign_AI_Architecture (1).pptx | image5.png | — | NEW | Ch4-5 | **P026** (proposed, p25 area) |
| 4 | Decade Horizon S-curve | The_National_AI_Operating_System.pptx | image8.png | — | NEW | Ch16 | **P094** (proposed, p84 area) |
| 5 | NAII Maturity Matrix | The_National_AI_Operating_System.pptx | image12.png | NAII on p90 | UPGRADE | Ch15 | **p90** (replace existing) |
| 6 | Composed Workflow (6-step) | The_Public_AI_Operating_System.pptx | image8.png | — | NEW | Ch9-10 | **P053** (proposed, p50 area) |
| 7 | Five Sources of Compounding Memory | The_Public_AI_Operating_System.pptx | image14.png | — | NEW | Ch11 | **P059** (proposed, p55 — page is full, may need adjustment) |
| 8 | Fragmented vs Shared Intelligence | The_National_AI_Operating_System.pptx | image2.png | — | NEW | Ch1-2 | **P014** (proposed, p13 area) |
| 9 | Hub-and-Spoke Tension | Architecting_the_AI_State (1).pptx | image3.png | — | NEW | Ch2 | **P015** (proposed — already has Figure 3, may need re-place) |
| 10 | Three Strategic Pillars | The_National_AI_Operating_System.pptx | image4.png | — | NEW | Ch15 | _unassigned_ — Ch15 area |
| 11 | Dashboard vs ATC analogy | Architecting_the_AI_State (1).pptx | image5.png | — | NEW | Ch2 | _unassigned_ — Ch2 area |
| 12 | Cross-Sector Coordination pentagon | The_Public_AI_Operating_System.pptx | image11.png | — | NEW | Ch5 | _unassigned_ — Ch5 area |
| 13 | Infrastructure vs Cognitive Sovereignty | Sovereign_AI_Architecture (1).pptx | image7.png | — | NEW | Ch15 | _unassigned_ — Ch15 area |
| 14 | Governance Paradigm Shift table | The_Public_AI_Operating_System.pptx | image3.png | — | NEW | Ch7 | **P044** (proposed, p42 area) |
| 15 | Thin Slice Proof | Public_Intelligence_Foundation.pptx | image5.png | — | NEW | _unassigned_ | _unassigned_ |
| 16 | Three Operational Disciplines (pillars) | Public_Intelligence_Foundation.pptx | image3.png | — | NEW | _unassigned_ | _unassigned_ |
| 17 | Procurement Shift table | Public_Intelligence_Foundation.pptx | image11.png | — | NEW | _unassigned_ | _unassigned_ (likely Ch14, procurement chapter) |
| 18 | AI Illusion vs Reality (isometric) | Public_Intelligence_Foundation.pptx | image2.png | — | NEW | _unassigned_ | _unassigned_ |
| 19 | Sovereign Resilience test | Sovereign_AI_Architecture (1).pptx | image9.png | — | NEW | _unassigned_ | _unassigned_ (likely Ch6 sovereignty) |
| 20 | Implementation Pitfalls vs Principles | Sovereign_AI_Architecture (1).pptx | image12.png | — | NEW | _unassigned_ | _unassigned_ |
| 21 | Redefining AI Value (Short vs Long term) | The_Public_AI_Operating_System.pptx | image15.png | — | NEW | _unassigned_ | _unassigned_ |
| 22 | One Truth Many Lenses | The_Public_AI_Operating_System.pptx | image9.png | — | NEW | _unassigned_ | _unassigned_ |
| 23 | Evidence Visibility & Workflows | The_Public_AI_Operating_System.pptx | image5.png | — | NEW | Ch7-8 | **P050** (proposed, p47 area) |
| 24 | Guided Acceleration Strategy Matrix | Architecting_the_AI_State (1).pptx | image11.png | — | NEW | _unassigned_ | _unassigned_ |
| 25 | Four Leadership Actions (pillars) | Architecting_the_AI_State (1).pptx | image13.png | — | NEW | _unassigned_ | _unassigned_ |
| 26 | Pillar 1: Semantic Architecture shift | The_National_AI_Operating_System.pptx | image5.png | — | NEW | _unassigned_ | _unassigned_ (likely Ch15 pillars) |
| 27 | Pillar 3: Procurement & Talent cycle | The_National_AI_Operating_System.pptx | image7.png | — | NEW | _unassigned_ | _unassigned_ (likely Ch15 pillars) |

---

## State of placement assignments

**Assigned (10):** #1, #2, #3, #4, #5, #6, #7, #8, #14, #23 — these have proposed page numbers (UPGRADEs are firm; the 8 NEW were the priority batch the previous agent built SVGs for).

**Unassigned (17):** #9, #10, #11, #12, #13, #15, #16, #17, #18, #19, #20, #21, #22, #24, #25, #26, #27 — these have only chapter-level hints (or none). Need explicit page assignment from user before insertion.

**Note on #9 (Hub-and-Spoke):** Originally proposed for P015, but P015 already has Figure 3. Needs re-decision — replace, move alongside, or relocate.

**Note on #7 (Compounding Memory):** Originally proposed for P059 but the previous agent flagged it as "quite full with text + a pull quote" — placement may need to shift forward.

---

## Filename mapping in `pptx-diagrams/`
The PPTX names with spaces and parentheses in the table become underscored, no-paren in the filesystem:
- `Architecting_the_AI_State (1).pptx` → `Architecting_the_AI_State_1__<image>.png`
- `Public_Intelligence_Foundation.pptx` → `Public_Intelligence_Foundation__<image>.png`
- `Sovereign_AI_Architecture (1).pptx` → `Sovereign_AI_Architecture_1__<image>.png`
- `The_National_AI_Operating_System.pptx` → `The_National_AI_Operating_System__<image>.png`
- `The_Public_AI_Operating_System.pptx` → `The_Public_AI_Operating_System__<image>.png`

## SVGs already built (8 of 27)

These exist in `pptx-diagrams/svg_*.svg` but have NOT been inserted into any page yet:
- `svg_composed_workflow.svg` (#6)
- `svg_compounding_memory.svg` (#7)
- `svg_decade_horizon.svg` (#4)
- `svg_evidence_visibility.svg` (#23)
- `svg_fragmented_vs_shared.svg` (#8)
- `svg_governance_paradigm.svg` (#14)
- `svg_hub_spoke_tension.svg` (#9)
- `svg_six_layers_ai_os.svg` (#3)

Plus 1 sample: `SAMPLE_SVG__lockin_escalation_ladder.svg` (#2).

## Format decision (FINAL)

**All 27 diagrams are SVG. No crop/PNG approach.** Reason: visual consistency with the book's existing Gartner-style figures (navy/steel-blue palette, Inter font, clean lines).

## SVG inventory

| Status | Count | Diagrams |
|---|---|---|
| **Built** | 9 | #2 (sample), #3, #4, #6, #7, #8, #9, #14, #23 |
| **Need to create** | 18 | #1, #5, #10, #11, #12, #13, #15, #16, #17, #18, #19, #20, #21, #22, #24, #25, #26, #27 |

Built SVGs are in `pptx-diagrams/svg_*.svg` and `pptx-diagrams/SAMPLE_SVG__lockin_escalation_ladder.svg`. The remaining 18 must be recreated in the same style — refer to `pptx-diagrams/SAMPLE_SVG__lockin_escalation_ladder.svg` and existing book figures (`src/imports/IAMNOTAPAGENUMBER008/...` Figure 1, etc.) for the pattern.

## Placement procedure (per LAYOUT_RULES.md §6)

**Page numbers in the table above are anchors — not absolutes.** Each insertion shifts subsequent pages, so after each diagram lands:

1. Use the table's target page as a starting neighborhood (±3 pages).
2. **Search the TSX pages in that neighborhood for the first sentence that introduces the figure's concept** (use Grep, not `HUMANIZED_TEXT.txt` — that file is stale).
3. Insert the figure on the page where that introducing sentence lives, positioned **above** the sentence.
4. Reflow displaced text **forward only**.
5. Update the table below with the **actual** placement page and mark **PLACED**.
6. Update **TOC** (`src/imports/IAMNOTAPAGENUMBER002/IAMNOTAPAGENUMBER002.tsx`) for any chapter whose start page shifted.
7. Update any in-text "(p<N>)" or "see Figure N" references.

## Caption format (mandatory)

Every figure has TWO parts: a "Figure N" label + a **descriptive sentence** (not a label, an explanation). See `LAYOUT_RULES.md §6c` for the canonical JSX pattern. Examples to mirror:
- P008 / Figure 1 — Four layers of public-sector AI: applications, data, governance, and the operating-system layer that provides shared context.
- P010 / Figure 2 — Urgency lives between systems: locally defensible recommendations can still conflict without cross-system context.
- P018 / Figure 4 — (existing Lock-In Escalation Ladder caption)

## TOC pages requiring sync after every reflow

- `src/imports/IAMNOTAPAGENUMBER002/IAMNOTAPAGENUMBER002.tsx` — primary TOC (used in book)
- `src/imports/P2Toc/P2Toc.tsx` — alternate (verify if still used)
- `src/imports/Group79/Group79.tsx` — TOC fragment (verify if still used)

Current TOC chapter starts (verify before/after each insertion):
| Chapter | Title | Page |
|---|---|---|
| Preface | — | 3 |
| 1 | The New Public-Sector AI Reality | 7 |
| 2 | The Rise of the Intelligent Silo | 12 |
| 3 | When Caution Becomes the Risk | 17 |
| 4 | A Nation's Operating System | 24 |
| 5 | The Sixth Pillar of National Independence | 29 |
| 6 | The Semantic Constitution of the State | 34 |
| 7 | Accountability Built In, Not Bolted On | 41 |
| 8 | Context: Legitimate Intelligence | 45 |
| 9 | One Truth, Many Lenses | 49 |
| 10 | When Sectors Speak to Each Other | 52 |
| 11 | The National Advantage of Compounding Intelligence | 54 |
| 12 | Guided Acceleration: Five Phases | 60 |
| 13 | Architecture Succeeds Through Institutional Will | 65 |
| 14 | Locking Strategy into Contract | 70 |
| 15 | A Ten-Point Agenda for Public-Sector AI | 77 |
| 16 | A Decade Later: What Becomes Possible | 83 |
| Appendix A | — | 91 |
| Appendix B | — | 92 |
