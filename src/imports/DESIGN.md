# Design System: National AI Editorial Framework

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Sovereign Architect."** 

This system transcends standard book layout to mirror the structural precision of a state-level operating system. It is designed to feel authoritative, high-tech, and deeply cerebral. By leveraging a high-contrast interplay between expansive white space and deep architectural navy, we move away from "static print" toward a "digital-first editorial" aesthetic. 

The design rejects the standard centered-column monotony. Instead, it utilizes intentional asymmetry—anchoring heavy display typography to the left and using wide, luxurious outer margins for secondary annotations and metadata. This creates a rhythm of tension and release that guides the reader through complex non-fiction concepts with the ease of a premium digital interface.

---

## 2. Colors
The palette is rooted in power and technical clarity. We utilize deep oceanic tones as the foundation, punctuated by "high-voltage" accents.

### Palette Strategy
*   **Primary Navy (`#111827`):** Use for chapter flood-pages and primary headings to establish immediate authority.
*   **Secondary Slate (`#27375A`):** Used for structural metadata, such as running headers and footers.
*   **Tertiary Cyan (`#6883ac`):** Reserved strictly for "system-active" elements: callout icons, data visualization nodes, and specific high-tech accents.
*   **Neutral White (`#F8F9FA`):** A neutral base color for backgrounds, surfaces, and non-chromatic elements.

### The "No-Line" Rule
To maintain a high-end feel, **do not use 1px solid black or grey lines** to section off content. Content blocks must be defined by:
1.  **Tonal Shifts:** Placing a `surface_container_low` callout box against a `surface` background.
2.  **Negative Space:** Using the spacing scale (e.g., `spacing-12`) to create a conceptual break.

### Glass & Gradient Rule
For digital companions or high-impact chapter openers, use a **Geometric Mesh Gradient**. Transition from `primary` (#111827) to `primary_container` (#1A2B3C) with a subtle mesh overlay at 10% opacity. This adds "visual soul" and depth, preventing the dark surfaces from feeling "flat" or "heavy."

---

## 3. Typography
The typographic system creates a dialogue between the "Technical" (Sans) and the "Narrative" (Serif).

*   **Display & Headlines (Space Grotesk):** This is our "System" font. It is utilitarian yet modern. 
    *   *Application:* Use `display-lg` for chapter numbers and `headline-lg` for section titles.
*   **Body & Titles (Newsreader):** A sophisticated serif that provides the necessary warmth and legibility for long-form reading.
    *   *Application:* `body-lg` for primary narrative text. The high x-height ensures readability even in dense paragraphs.
*   **Labels & Metadata (Public Sans):** A neutral workhorse for the "scaffolding" of the book.
    *   *Application:* `label-md` for page numbers and running headers.

---

## 4. Elevation & Depth
In an editorial context, depth is achieved through **Tonal Layering** rather than drop shadows.

*   **The Layering Principle:** Treat the page as a series of stacked sheets. A sidebar should be `surface_container_low`. If that sidebar contains a quote, that quote sits on a `surface_container_lowest` card. This creates a "soft lift."
*   **Ambient Shadows:** If a figure or image must "float" (e.g., a 3D AI model), use an ultra-diffused shadow: `blur: 40px`, `opacity: 6%`, color: `on_surface`.
*   **The Ghost Border:** For sidebars requiring a boundary, use a "Ghost Border": `outline_variant` at 15% opacity. It should be felt, not seen.
*   **Backdrop Blurs:** For digital overlays or "Information Overlays" within figures, use a `surface` color with 80% opacity and a `12px` backdrop blur to create a premium frosted-glass effect.

---

## 5. Components

### Chapter Openers
*   **Layout:** Full-bleed `primary` (#111827) background on the verso (left) page.
*   **Typography:** Large `display-lg` chapter number in `primary_fixed_dim`. 
*   **Accent:** A geometric mesh fragment in `tertiary` positioned in the lower third.

### Body Text & Margins
*   **Margins:** Use `spacing-16` for the outer margin. This is "dead space" used to let the typography breathe.
*   **Paragraphs:** `body-lg` (Newsreader). No indents on the first paragraph; `spacing-4` between blocks.

### Section Headers
*   **Style:** `headline-sm` (Space Grotesk) in `primary`. 
*   **Rule:** Precede with a `spacing-8` vertical gap to signal a thematic shift.

### Information Callouts (Sidebars)
*   **Container:** `surface_container_low` background, `rounded-md` (0.375rem).
*   **Border:** Ghost Border (15% `outline_variant`). 
*   **Typography:** `body-md` (Newsreader).

### Page Numbering & Running Headers
*   **Placement:** Outer top corners. 
*   **Style:** `label-sm` (Public Sans) in `secondary`. Use a `spacing-1.5` horizontal dash between the page number and the book title.

### Figure Captions
*   **Style:** `body-sm` (Newsreader) in `on_surface_variant`. 
*   **Alignment:** Always left-aligned to the edge of the image, never centered.

---

## 6. Do's and Don'ts

### Do
*   **DO** use extreme scale. Pair a massive `display-lg` number with a tiny `label-sm` caption for a high-end editorial feel.
*   **DO** respect the margins. The white space is as much a part of the "AI" aesthetic as the navy blue.
*   **DO** use `tertiary` (#6883ac) only for "Data" or "Insights"—it is a functional color, not a decorative one.

### Don't
*   **DON'T** use 100% black. Use `primary` (#111827) for text to maintain the sophisticated navy undertone.
*   **DON'T** use standard "drop shadows" on callout boxes. Stick to tonal background shifts.
*   **DON'T** justify text. Use "Flush Left, Ragged Right" for a modern, breathable reading experience that avoids awkward "rivers" of white space in long-form AI explanations.