# Handover Document - Interactive Multimedia Book Project

**Date:** 2026-04-10  
**Project:** National AI Operating System Digital Book  
**Status:** Foundation Complete, Ready for Phase 1  
**For:** Future AI Assistant Sessions or New Team Members

---

## Quick Start - What You Need to Know

### If You're Starting a New Session

**Read these files first (in order):**
1. ✅ **This file (HANDOVER.md)** - Overview and context
2. 📊 **PROJECT_STATUS.md** - Current state, what's built, what's not
3. 📋 **PHASE_0_OVERVIEW.md** - Master plan and strategy
4. 🎯 **PHASE_[X]_[NAME].md** - The specific phase you're working on

**Current phase:** Not started (ready to begin Phase 1)

---

## Context Summary

### What Is This Project?

A digital book reader for **"National AI Operating System - A Practical Handbook for Government in the Middle East"** by Mosab Sayyed. We're transforming it from a static 92-page reader into a comprehensive **interactive multimedia learning platform**.

**Think:** Kindle meets Khan Academy meets Interactive Textbook

### What's Been Accomplished?

✅ **All 92 pages integrated** (cover to back cover)  
✅ **Basic page navigation** (next/prev buttons)  
✅ **Professional design** (navy blue/gold, multiple fonts)  
✅ **All 19 figures present** (currently static images)  
✅ **Complete 7-phase implementation plan** (documented)

### What's Next?

🎯 **Phase 1: Enhanced Navigation & Core Infrastructure** (2-3 weeks)
- Interactive table of contents
- Search functionality
- Bookmarks and reading progress
- Data persistence

---

## Enhancement Execution Plan (Current Sprint)

This plan tracks the active enhancement stream already started in this repository (content inserts, typography fixes, and global page chrome behavior).

### Goal

Stabilize the enhanced reader experience while preserving the original book visual language.

### Scope (In Order)

1. **Typography fidelity hardening**
- Confirm all Figma font tokens resolve correctly in `src/styles/fonts.css`.
- Ensure emphasis semantics are preserved (`Bold`, `Black`, `Italic`, `Bold_Italic`).
- Validate key chapter pages for visible emphasis in headings and inline strong text.

2. **Global header/footer governance**
- Keep global overlay as the single source of header/footer rendering.
- Maintain exception rules for pages where chrome must be hidden:
  - Cover
  - Back Cover
  - Part divider pages
  - Part executive-brief pages
- Keep right-side header text mapped to chapter titles (not chapter/page labels).

3. **Inserted content normalization**
- Keep inserted directive pages integrated through `flowSection(...)` in `src/app/App.tsx`.
- Ensure inserted content uses book palette (blue family), not ad-hoc red/green styles.
- Keep body text justified across inserted manuscript-style pages.

4. **Appendix formatting convergence**
- Keep Appendix A collapsed to a single page unless content overflow is proven.
- Preserve manuscript-like table styling (book blues, serif body, restrained borders).

5. **Flow and numbering verification**
- Verify total page count and insert placement after each content update.
- Verify Source Notes and Back Cover indices after any inserted-page changes.

### Validation Checklist (Run Every Update)

1. Start app with `npm run dev`.
2. Verify no Vite transform/runtime errors.
3. Manually check representative pages:
  - Cover
  - One standard chapter page (e.g., Chapter 4)
  - One inserted page (Case Study)
  - Appendix A
  - Back Cover
4. Confirm header/footer behavior:
  - Visible where expected
  - Hidden on exception pages
5. Confirm emphasis behavior:
  - Bold and italic text visibly distinct on body and headings.

### Git / Release Discipline

1. Keep commits narrowly scoped (one visual/behavioral concern per commit).
2. Use explicit commit messages, e.g.:
  - `Fix Figma token bold/italic mapping`
  - `Adjust global chrome exceptions for part openers`
  - `Restyle Appendix A table to book palette`
3. Push to `main` only after manual validation checklist passes.

### Out of Scope for This Sprint

- New interactive feature development from Phase 1+ (search, bookmarks, etc.).
- Structural rewrite of imported Figma page components.
- Re-theming away from current book visual identity.

### Current Known Decisions (Single Source of Truth)

1. **Global chrome policy**
- Global header/footer overlay is active for standard pages.
- Overlay is hidden for:
  - Cover
  - Back Cover
  - Part divider pages
  - Part executive-brief pages

2. **Header right label rule**
- Right-side header uses canonical chapter title text (not `Chapter X - Page Y`).

3. **Typography rule**
- `src/styles/fonts.css` maps Figma font tokens to project fonts.
- Bold/italic emphasis is preserved via explicit token-variant mapping.

4. **Inserted-content styling rule**
- Inserted sections use book blue palette (no red/green accents).
- Body text is justified for manuscript-style inserted pages.

5. **Appendix A pagination rule**
- Appendix A is currently one page (no continuation page in flow).

6. **Book flow rule**
- Inserted sections are integrated through `flowSection(...)` in `src/app/App.tsx`.
- Any future multi-page insert should be represented as one logical section with explicit sequence entries.

---

## Critical Information for Continuity

### 1. File & Asset Import Rules ⚠️

**CRITICAL:** Special import syntax for Figma assets

**Raster Images (PNG, JPG):**
```typescript
// ✅ CORRECT - No path prefix
import img from "figma:asset/abc123.png"

// ❌ WRONG - Don't add ./ or ../
import img from "../imports/figma:asset/abc123.png"
```

**SVG Files:**
```typescript
// ✅ CORRECT - Use relative paths
import svgPaths from "../imports/svg-wg56ef214f"
```

**Why this matters:** The `figma:asset` scheme is a virtual module, NOT a file path. Breaking this rule causes import failures.

### 2. Protected Files - DO NOT MODIFY

These files are system-managed:
- `/src/app/components/figma/ImageWithFallback.tsx`
- `/pnpm-lock.yaml`

**If you need image fallback:** Import and use the existing component, don't recreate it.

### 3. Styling Architecture

**Fonts:** Add imports ONLY to `/src/styles/fonts.css`  
**Theme:** Tailwind v4 tokens in `/src/styles/theme.css`  
**Do NOT create:** `tailwind.config.js` (we're using Tailwind v4)

**Color Scheme:**
- Primary: Navy Blue (#1e3a5f variants)
- Accent: Gold (#d4af37 variants)
- Background: Gradient (neutral-800 → neutral-700 → neutral-900)

### 4. Current App Structure

**Main Entry:** `/src/app/App.tsx`

```typescript
// Current implementation (simplified)
export default function App() {
  const [currentPage, setCurrentPage] = useState(0);
  
  const pages = [
    { component: Coverpage, name: "Cover" },
    { component: P2Toc, name: "Table of Contents" },
    // ... 90 more pages
  ];
  
  const CurrentPageComponent = pages[currentPage].component;
  
  return (
    <div className="book-reader">
      <div className="page-container w-[420px] h-[595px]">
        <CurrentPageComponent />
      </div>
      <BookNav 
        currentPage={currentPage}
        totalPages={pages.length}
        onNext={() => setCurrentPage(currentPage + 1)}
        onPrev={() => setCurrentPage(currentPage - 1)}
      />
    </div>
  );
}
```

**Key Points:**
- Simple state management (useState)
- Fixed page size: 420px × 595px
- 92 pages in array
- Basic navigation only

---

## Phase Implementation Guidelines

### Starting Any Phase

**Before Writing Code:**
1. ✅ Read the phase document completely
2. ✅ Verify previous phase barrier tests passed (if applicable)
3. ✅ Check package.json for required dependencies
4. ✅ Review technical implementation section
5. ✅ Understand testing requirements

**Implementation Order:**
1. Create data structures first (types, interfaces)
2. Build services/utilities (pure functions)
3. Create hooks (state management)
4. Build components (UI)
5. Integrate into App.tsx
6. Test each feature
7. Run barrier tests

**Never Skip Barrier Tests:** They prevent building on unstable foundations

### Phase 1 Specific Guidance

**When implementing Phase 1, create these files first:**

```
/src/app/
├── types/
│   └── bookReader.ts          # TypeScript interfaces
├── data/
│   └── bookStructure.ts       # TOC data structure
├── services/
│   ├── searchService.ts       # Fuse.js search
│   └── storageService.ts      # localStorage wrapper
├── hooks/
│   ├── useBookReader.ts       # Main state hook
│   └── useLocalStorage.ts     # Storage hook
└── components/
    └── navigation/
        ├── TableOfContents.tsx
        ├── ChapterSidebar.tsx
        └── SearchModal.tsx
```

**Install dependencies first:**
```bash
npm install fuse.js react-use
```

**Key implementation:**
- Create `BookReaderProvider` context wrapping App
- Build `bookStructure.ts` with all 92 pages categorized
- Use Context API for state (not Redux, too heavy)

---

## Common Pitfalls & How to Avoid

### ❌ Pitfall 1: Import Path Confusion
**Problem:** Using `./figma:asset/...` instead of `figma:asset/...`  
**Solution:** Always check existing imports in page components as reference

### ❌ Pitfall 2: Modifying Protected Files
**Problem:** Editing ImageWithFallback.tsx or creating new version  
**Solution:** Import and use existing component

### ❌ Pitfall 3: Skipping Barrier Tests
**Problem:** Moving to next phase with failing tests  
**Solution:** All barrier tests must pass (marked 🚫 in phase docs)

### ❌ Pitfall 4: Over-Engineering
**Problem:** Adding unnecessary dependencies or complexity  
**Solution:** Follow phase plan exactly, don't add "nice-to-have" features

### ❌ Pitfall 5: Breaking Existing Features
**Problem:** Navigation breaks when adding new features  
**Solution:** Test core functionality after each change

---

## Testing Strategy

### During Development
```bash
# Run dev server
npm run dev

# Manual testing checklist for each feature:
1. Does it work as specified?
2. Does basic navigation still work?
3. Does it work on mobile (Chrome DevTools)?
4. No console errors?
5. Performance acceptable?
```

### Before Completing Phase
**Run ALL barrier tests for that phase**

Example for Phase 1:
- [ ] Navigation Accuracy (100% correct page jumps)
- [ ] Data Persistence (100% retention after refresh)
- [ ] Search Accuracy (>95% relevant results)
- [ ] Performance (< 300ms page transitions)
- [ ] Cross-Browser (Chrome, Firefox, Safari, Edge)

**If ANY barrier test fails:** Fix it before proceeding to next phase

---

## Key Dependencies

### Current (Installed)
- React 18.x
- TypeScript 5.x
- Vite 5.x
- Tailwind CSS 4.x
- Motion (for animations - use `import { motion } from "motion/react"`)

### To Install by Phase
See `PHASE_0_OVERVIEW.md` section "Technology Stack" for complete list

**Most Important:**
- Phase 1: `fuse.js` (search)
- Phase 2: `react-zoom-pan-pinch` (diagrams)
- Phase 4: `react-player` (video)
- Phase 6: `@react-three/fiber` (3D)

**Installation:**
```bash
# Always use the install_package tool
# The assistant has an install_package function
```

---

## Code Style & Conventions

### TypeScript
- ✅ Always use TypeScript (no .jsx files)
- ✅ Define interfaces for all data structures
- ✅ Use type inference where obvious
- ✅ Avoid `any` type

### React
- ✅ Functional components only (no class components)
- ✅ Hooks for state management
- ✅ Props destructuring
- ✅ Meaningful component names

### File Naming
- ✅ Components: PascalCase (`TableOfContents.tsx`)
- ✅ Hooks: camelCase with 'use' prefix (`useBookReader.ts`)
- ✅ Services: camelCase with 'Service' suffix (`searchService.ts`)
- ✅ Types: PascalCase (`BookReader.ts`)

### Comments
```typescript
// ✅ Good: Explain WHY, not WHAT
// Use XPath instead of DOM IDs because Figma components 
// don't have stable IDs across renders
const xpath = getXPath(node);

// ❌ Bad: Obvious
// Get the XPath
const xpath = getXPath(node);
```

---

## Communication with User

### When Clarification Needed
**Ask about:**
- Scope changes or additions
- Design decisions (colors, layouts)
- Content creation (who creates quiz questions?)
- Technical constraints (target browsers, performance needs)
- Budget/timeline pressures

### When Reporting Progress
**Include:**
- What was implemented
- Which tests passed
- Any blockers or issues
- Next steps
- Estimated completion

### When Problems Arise
**Report:**
- What failed (specific barrier test)
- Why it failed (root cause)
- Options to fix
- Recommended solution
- Impact on timeline

---

## Resuming After a Break

### If Returning After Days/Weeks

**Check these:**
1. ✅ Read PROJECT_STATUS.md - Has anything changed?
2. ✅ Review last phase document - Where did we leave off?
3. ✅ Check git log (if using version control) - What was last commit?
4. ✅ Run the app - Does it still work?
5. ✅ Ask user: "Have there been any changes or new requirements?"

### If Starting Mid-Phase

**Find out:**
- Which features are done?
- Which barrier tests passed?
- Any discovered issues?
- Any code already written?

**Then:**
- Review existing code
- Continue from next incomplete feature
- Don't rewrite working code

---

## Emergency Contacts / Resources

### If Stuck on Technical Issue

**Resources:**
1. Phase document has "Technical Implementation" section
2. Check existing code in similar components
3. React docs: https://react.dev
4. Tailwind CSS v4: https://tailwindcss.com
5. TypeScript docs: https://www.typescriptlang.org/docs

**Common Solutions:**
- Import errors → Check import syntax in similar files
- Type errors → Check `/src/app/types/` for interfaces
- Style not applying → Check theme.css for available tokens
- State not updating → Check if using Context API correctly

### If Unclear on Requirements

**Refer to:**
1. Specific phase document (PHASE_X_NAME.md)
2. Phase 0 overview for project-wide decisions
3. PROJECT_STATUS.md for current state
4. Ask user for clarification

---

## Success Criteria Reminder

### Phase Complete When:
✅ All features implemented  
✅ All barrier tests pass (100%)  
✅ 90%+ standard tests pass  
✅ Code documented  
✅ User approval

### Project Complete When:
✅ All 7 phases done  
✅ 44 barrier tests passed  
✅ Deployed to production  
✅ Real users can access  
✅ No critical bugs

---

## Final Checklist for New Session

**Before starting work:**
- [ ] Read HANDOVER.md (this file)
- [ ] Read PROJECT_STATUS.md
- [ ] Read PHASE_0_OVERVIEW.md
- [ ] Read the specific phase document you're working on
- [ ] Understand current state (what's built, what's not)
- [ ] Confirm with user which phase to start
- [ ] Check if dependencies are installed
- [ ] Run `npm run dev` to verify app works

**You're ready when:**
- [ ] You know what phase you're implementing
- [ ] You've read the phase requirements completely
- [ ] You understand the testing requirements
- [ ] You have the technical context
- [ ] You know the code style conventions

---

## Document Map

**Planning Documents:**
- `PHASE_0_OVERVIEW.md` - Master plan (READ FIRST for new projects)
- `PHASE_1_NAVIGATION.md` through `PHASE_7_OPTIMIZATION_POLISH.md` - Detailed phase plans

**Status Documents:**
- `PROJECT_STATUS.md` - Current state (READ FIRST for continuing work)
- `HANDOVER.md` - This file (READ FIRST for new sessions)

**Code:**
- `/src/app/App.tsx` - Main application
- `/src/imports/` - 92 page components
- `/src/styles/` - Styling

---

## Quick Reference

### Page Dimensions
- **Width:** 420px
- **Height:** 595px
- **Aspect Ratio:** Portrait (0.706)

### Color Palette
- **Navy Blue:** #1e3a5f (primary)
- **Gold:** #d4af37 (accent)
- **Background:** Gradient (dark gray/neutral)
- **Text:** Varies by page (see theme.css)

### Total Pages
- **92 pages** (0-indexed: 0-91)
- **Missing:** Pages 39-41 (Chapter 7, pages 1-2)

### Performance Targets
- **Page Load:** < 5s (3G)
- **Page Transition:** < 300ms
- **Search:** < 1s
- **Bundle:** < 500KB (gzipped)

---

## Contact & Questions

**For the User/Project Owner:**
- Any questions about scope, requirements, or priorities
- Design decisions
- Content creation responsibilities
- Budget and timeline

**For Future Assistant Sessions:**
- Follow this handover document
- Read all referenced files before starting
- When in doubt, ask the user

---

**Handover Complete. Ready to build! 🚀**

**Next Steps:**
1. Confirm current phase with user
2. Review phase document in detail  
3. Begin implementation following guidelines above
4. Track progress and run tests
5. Report completion when barrier tests pass
