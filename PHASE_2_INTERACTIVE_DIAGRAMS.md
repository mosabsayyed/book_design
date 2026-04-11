# Phase 2: Interactive Diagrams & Figures

**Duration:** 3-4 weeks  
**Status:** Pending Phase 1 Completion  
**Dependencies:** Phase 1 (Navigation infrastructure, modal system, state management)

---

## Phase Overview

### Goals
1. Transform all 19 static figures into interactive, explorable elements
2. Add zoom, pan, and detailed inspection capabilities
3. Implement hover states with contextual information
4. Create step-by-step walkthroughs for complex diagrams
5. Add educational overlays and annotations

### Why This Phase Second?
- Figures are core learning tools in the handbook
- Builds on navigation infrastructure from Phase 1
- Relatively self-contained (doesn't require multimedia assets)
- High visual impact for user engagement

### Target Figures (19 Total)
1. **Figure 1** - The Silo Problem (P9)
2. **Figure 2** - System of Record vs Intelligence Layer (P13)
3. **Figure 3** - Representative 7-Layer AI OS Stack (P18)
4. **Figure 4** - Internal Flow Architecture (P19)
5. **Figure 5** - External Flow Architecture (P20)
6. **Figure 6** - Six Coordination Points (P25)
7. **Figure 7** - Four Core Technical Capabilities (P30)
8. **Figure 8** - State Reasoning Engine Process (P31)
9. **Figure 9** - Twelve Pillars of AI OS Governance (P35)
10. **Figure 10** - Model Routing Logic (P42)
11. **Figure 11** - Question Decomposition Pattern (P43)
12. **Figure 12** - Output Synthesis Pattern (P44)
13. **Figure 13** - Implementation Pathways (P61)
14. **Figure 14** - Minimal Viable OS Core Modules (P62)
15. **Figure 15** - AI OS Scorecard (P67)
16. **Figure 16** - Key Stakeholder Concerns (P68)
17. **Figure 17** - Stakeholder Alignment Map (P69)
18. **Figure 18** - Three Phase Capability Roadmap (P86)
19. **Figure 19** - Compounding Intelligence Curve (P87)

---

## Features & Requirements

### 2.1 Interactive Figure Viewer
**Description:** Full-screen modal viewer for detailed diagram inspection

**Requirements:**
- Click any figure to open in full-screen modal
- High-resolution rendering (support 2x/3x displays)
- Zoom controls: +/- buttons, scroll wheel, pinch gesture
- Pan: drag to move, reset button to center
- Keyboard controls: arrow keys to pan, +/- to zoom, ESC to close
- Smooth animations for zoom/pan transitions
- Loading states for complex diagrams
- Download figure as PNG/SVG
- Share figure (copy link to specific figure)

**Technical Specs:**
- Use `react-zoom-pan-pinch` library
- Maximum zoom: 400%
- Minimum zoom: 100% (fit to screen)
- Animation duration: 300ms

**User Stories:**
- As a reader, I want to examine diagram details closely
- As a reader, I want to zoom into specific sections
- As a reader, I want to download figures for reference

---

### 2.2 Hover States & Tooltips
**Description:** Interactive hover states revealing additional context

**Requirements:**
- Hover over diagram elements shows tooltips with explanations
- Each major component/section of diagram has hover area
- Tooltips include:
  - Component name/title
  - Brief description (50-100 words)
  - Related page references
  - Related figures (if applicable)
- Tooltips positioned to avoid obscuring diagram
- Fade in/out animation (200ms)
- Touch-friendly: tap to show tooltip, tap outside to dismiss
- Support for complex shapes (not just rectangles)

**Example Implementations:**

**Figure 3 (7-Layer Stack):**
Each layer hoverable:
- Layer 1: Constitutional Layer → Shows principles, page ref
- Layer 2: Governance Layer → Shows oversight structure
- ... for all 7 layers

**Figure 6 (Six Coordination Points):**
Each coordination point hoverable with detailed explanation

**User Stories:**
- As a reader, I want to understand diagram components without leaving the page
- As a reader, I want quick definitions of technical terms
- As a reader, I want to know where to read more about components

---

### 2.3 Animated Diagram Reveals
**Description:** Step-by-step animated walkthroughs of complex processes

**Requirements:**
- "Walk Through" button for applicable figures
- Sequential reveal of diagram components
- Narration text for each step
- Progress indicator (Step 2 of 5)
- Play/Pause controls
- Speed control (0.5x, 1x, 2x)
- Auto-play option
- Manual step navigation (Next/Previous buttons)
- Highlight active component
- Dim inactive components

**Applicable Figures:**
- Figure 3 (7-Layer Stack) - Bottom-up layer reveal
- Figure 4 & 5 (Flow Architectures) - Follow data flow
- Figure 8 (State Reasoning Engine) - Process steps
- Figure 10, 11, 12 (Routing & Patterns) - Logic flow
- Figure 13 (Implementation Pathways) - Timeline progression
- Figure 18 (Three Phase Roadmap) - Phase evolution

**Technical Implementation:**
```typescript
interface DiagramStep {
  id: string;
  title: string;
  description: string;
  highlightElements: string[]; // Element IDs to highlight
  duration: number; // ms to display this step
}

const figure3Steps: DiagramStep[] = [
  {
    id: 'step-1',
    title: 'Constitutional Layer',
    description: 'The foundational layer defining principles...',
    highlightElements: ['layer-1'],
    duration: 3000,
  },
  // ... 7 steps total
];
```

**User Stories:**
- As a reader, I want to understand complex processes step-by-step
- As a reader, I want to control the pace of explanation
- As a learner, I want visual guidance through complex diagrams

---

### 2.4 Diagram Annotations
**Description:** Permanent educational annotations overlaid on diagrams

**Requirements:**
- Toggle annotations on/off
- Numbered callouts pointing to specific elements
- Click callout to expand full explanation
- Annotation categories:
  - Key Concept (blue)
  - Technical Detail (green)
  - Example (yellow)
  - Warning/Important (red)
- Annotations persist across sessions (user preference)
- Beginner/Advanced mode toggle (show different annotation sets)

**Example - Figure 3 (7-Layer Stack):**
- Callout 1: "Why bottom-up?" → Explains architectural decision
- Callout 2: "Constitutional Layer" → Defines purpose
- Callout 3: "Integration points" → Shows how layers connect

**User Stories:**
- As a beginner, I want additional context for technical concepts
- As an advanced reader, I want to hide basic explanations
- As a learner, I want to customize my learning experience

---

### 2.5 Comparative Diagram View
**Description:** Side-by-side comparison of related diagrams

**Requirements:**
- "Compare" button for related figures
- Split-screen view showing two diagrams
- Synchronized zoom/pan (optional toggle)
- Highlight differences
- Comparison guides/explanations

**Related Figure Pairs:**
- Figure 4 & 5 (Internal vs External Flow)
- Figure 10, 11, 12 (Three routing patterns together)
- Figure 13 & 18 (Implementation vs Capability timelines)

**User Stories:**
- As a reader, I want to compare related concepts visually
- As a learner, I want to see how concepts evolve or relate

---

### 2.6 Figure Index & Gallery
**Description:** Central gallery view of all 19 figures

**Requirements:**
- Grid layout showing all figure thumbnails
- Filter by:
  - Part (I-V)
  - Type (Architecture, Process, Timeline, Scorecard)
  - Complexity (Simple, Intermediate, Complex)
- Sort by page number or relevance
- Search figures by title/description
- Click to open in interactive viewer
- "Most viewed" tracking
- Related figures suggestions

**User Stories:**
- As a reader, I want to browse all diagrams in one place
- As a researcher, I want to find specific diagram types
- As a learner, I want to review key visuals together

---

## Technical Implementation

### Architecture

```
/src/app/
├── components/
│   ├── diagrams/
│   │   ├── FigureViewer.tsx (full-screen modal viewer)
│   │   ├── InteractiveFigure.tsx (wrapper for all figures)
│   │   ├── ZoomPanControls.tsx
│   │   ├── DiagramTooltip.tsx
│   │   ├── AnimatedWalkthrough.tsx
│   │   ├── DiagramAnnotations.tsx
│   │   ├── ComparativeView.tsx
│   │   └── FigureGallery.tsx
├── hooks/
│   ├── useDiagramInteraction.ts
│   ├── useAnimatedWalkthrough.ts
│   └── useFigureAnalytics.ts
├── data/
│   ├── figureMetadata.ts (all figure info)
│   ├── figureAnnotations.ts
│   └── figureWalkthroughs.ts
└── types/
    └── diagrams.ts
```

### Key Data Structures

```typescript
// figureMetadata.ts
interface FigureMetadata {
  id: string;
  number: number; // 1-19
  title: string;
  pageNumber: number;
  part: 'I' | 'II' | 'III' | 'IV' | 'V';
  type: 'architecture' | 'process' | 'timeline' | 'scorecard' | 'concept';
  complexity: 'simple' | 'intermediate' | 'complex';
  description: string;
  relatedFigures: string[]; // IDs of related figures
  hasWalkthrough: boolean;
  hasComparison: boolean;
  componentPath: string; // Path to React component
  interactiveElements: InteractiveElement[];
}

interface InteractiveElement {
  id: string;
  type: 'layer' | 'component' | 'flow' | 'node';
  boundingBox: { x: number; y: number; width: number; height: number };
  tooltip: {
    title: string;
    description: string;
    relatedPages: number[];
  };
  annotations?: Annotation[];
}

interface Annotation {
  id: string;
  position: { x: number; y: number };
  category: 'concept' | 'technical' | 'example' | 'warning';
  title: string;
  content: string;
  level: 'beginner' | 'advanced' | 'all';
}
```

### Interactive Figure Component

```typescript
interface InteractiveFigureProps {
  figureId: string;
  mode: 'inline' | 'modal';
  showAnnotations?: boolean;
  showWalkthrough?: boolean;
}

export function InteractiveFigure({ 
  figureId, 
  mode,
  showAnnotations = false,
  showWalkthrough = false 
}: InteractiveFigureProps) {
  const metadata = useFigureMetadata(figureId);
  const { activeElement, setActiveElement } = useDiagramInteraction();
  const [isWalkthroughActive, setIsWalkthroughActive] = useState(false);
  
  // Track figure views for analytics
  useEffect(() => {
    trackFigureView(figureId);
  }, [figureId]);
  
  return (
    <div className="interactive-figure">
      {/* Figure component */}
      <FigureComponent 
        figureId={figureId}
        onElementHover={setActiveElement}
      />
      
      {/* Tooltips */}
      {activeElement && (
        <DiagramTooltip element={activeElement} />
      )}
      
      {/* Annotations */}
      {showAnnotations && (
        <DiagramAnnotations 
          annotations={metadata.annotations}
        />
      )}
      
      {/* Walkthrough overlay */}
      {isWalkthroughActive && (
        <AnimatedWalkthrough 
          figureId={figureId}
          onComplete={() => setIsWalkthroughActive(false)}
        />
      )}
      
      {/* Controls */}
      <FigureControls
        onZoom={() => openFullscreen()}
        onWalkthrough={() => setIsWalkthroughActive(true)}
        onAnnotationToggle={() => setShowAnnotations(!showAnnotations)}
      />
    </div>
  );
}
```

### Zoom & Pan Implementation

```typescript
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';

export function ZoomableFigure({ children }) {
  return (
    <TransformWrapper
      initialScale={1}
      minScale={1}
      maxScale={4}
      centerOnInit
      limitToBounds
      panning={{ velocityDisabled: true }}
    >
      {({ zoomIn, zoomOut, resetTransform }) => (
        <>
          <ZoomControls 
            onZoomIn={zoomIn}
            onZoomOut={zoomOut}
            onReset={resetTransform}
          />
          <TransformComponent>
            {children}
          </TransformComponent>
        </>
      )}
    </TransformWrapper>
  );
}
```

---

## Figure-Specific Implementations

### High Priority (Complex, High-Value)

#### Figure 3: 7-Layer AI OS Stack
**Complexity:** High  
**Implementation:**
- Each layer as separate hoverable element
- Bottom-up animated walkthrough (7 steps)
- Annotations explaining layer purposes
- Show inter-layer dependencies on hover
- Comparison with traditional architecture (optional)

#### Figure 8: State Reasoning Engine Process
**Complexity:** High  
**Implementation:**
- Flow animation showing data progression
- Each step (1-6) clickable for details
- Hover states for process outputs
- Timeline scrubber to jump to specific steps

#### Figure 13: Implementation Pathways
**Complexity:** Medium  
**Implementation:**
- Timeline scrubber (Months 1-24)
- Each phase clickable for milestones
- Dependency visualization (what must complete before what)
- Success criteria tooltips

### Medium Priority (Moderate Complexity)

#### Figures 4 & 5: Flow Architectures
**Complexity:** Medium  
**Implementation:**
- Animated data flow paths
- Component hover states
- Side-by-side comparison mode
- Click components to see related pages

#### Figure 9: 12 Pillars of Governance
**Complexity:** Medium  
**Implementation:**
- Each pillar hoverable with description
- Group by category (highlight related pillars)
- Click to jump to relevant chapter

### Lower Priority (Simpler Diagrams)

#### Figures 1, 2, 15, 16, 17, 19
**Complexity:** Low-Medium  
**Implementation:**
- Basic hover tooltips
- Zoom capability
- Simple annotations where applicable

---

## Testing Plan

### 🚫 BARRIER TEST 1: Figure Interactivity
**Criticality:** CRITICAL - Must pass to proceed  
**Description:** All 19 figures must have functional interactive elements

**Test Cases:**
1. Open each of 19 figures in viewer → All open successfully
2. Hover over interactive elements in each figure → Tooltips appear
3. Click "Walk Through" on applicable figures → Animation plays
4. Zoom in/out on all figures → Smooth zoom to 400%, reset works
5. Pan around zoomed figures → No boundaries broken
6. Download each figure as PNG → File downloads successfully

**Pass Criteria:**
- 19/19 figures open in interactive viewer
- Hover tooltips work on 100% of interactive elements
- Walkthroughs play without errors on all applicable figures
- Zoom/pan smooth (60fps) on all figures

**Failure Impact:** Core feature unusable, diagrams remain static

---

### 🚫 BARRIER TEST 2: Performance with Complex Diagrams
**Criticality:** CRITICAL - Must pass to proceed  
**Description:** Complex diagrams must render and interact smoothly

**Test Cases:**
1. Open Figure 3 (most complex) → Renders in < 1 second
2. Hover over 20 elements rapidly → No lag in tooltip display
3. Play walkthrough on Figure 8 → Maintains 60fps
4. Zoom to 400% on high-res figure → No pixelation, smooth render
5. Open 3 figures in quick succession → No memory leak
6. Run animated walkthrough 5 times consecutively → Performance stable

**Pass Criteria:**
- Initial render: < 1 second per figure
- Tooltip response: < 100ms
- Animation frame rate: 60fps maintained
- Memory: < 50MB increase per figure opened

**Failure Impact:** Poor user experience, potential browser crashes

---

### 🚫 BARRIER TEST 3: Mobile Touch Interactions
**Criticality:** CRITICAL - Must pass to proceed  
**Description:** All interactions work on mobile touch devices

**Test Cases:**
1. Pinch to zoom on mobile → Zoom works smoothly
2. Two-finger pan → Panning works
3. Tap interactive element → Tooltip appears
4. Tap outside tooltip → Tooltip dismisses
5. Play walkthrough on mobile → Controls accessible
6. Rotate device → Layout adapts, maintains state

**Pass Criteria:**
- All gestures work as expected on iOS and Android
- Touch targets minimum 44x44px
- No accidental zooms or pans

**Failure Impact:** Mobile users cannot use interactive features

---

### 🚫 BARRIER TEST 4: Annotation Accuracy
**Criticality:** CRITICAL - Must pass to proceed  
**Description:** Annotations point to correct diagram elements

**Test Cases:**
1. Review all annotations for accuracy → Callouts point to correct elements
2. Verify annotation content → No factual errors
3. Test beginner/advanced toggle → Correct annotations show
4. Click all annotation callouts → Expansions work
5. Toggle annotations off/on → Preference persists

**Pass Criteria:**
- 100% accuracy in annotation positioning
- No factual errors in annotation content
- Toggle state persists across sessions

**Failure Impact:** Misleading educational content, user confusion

---

### 🚫 BARRIER TEST 5: Cross-Figure Navigation
**Criticality:** CRITICAL - Must pass to proceed  
**Description:** Related figure links and comparisons work correctly

**Test Cases:**
1. Click "Related Figures" links → Navigate to correct figures
2. Open comparative view (Figures 4 & 5) → Both load side-by-side
3. Synchronized zoom in comparison → Both zoom together
4. Figure gallery filter by type → Correct figures shown
5. Figure gallery search → Relevant results returned

**Pass Criteria:**
- All related figure links navigate correctly
- Comparative view works for all designated pairs
- Gallery filtering 100% accurate

**Failure Impact:** Users cannot discover related content

---

### 🚫 BARRIER TEST 6: Data Integrity
**Criticality:** CRITICAL - Must pass to proceed  
**Description:** All figure metadata and content is accurate

**Test Cases:**
1. Verify all 19 figures have complete metadata
2. Check page number references → All correct
3. Verify figure titles match book content
4. Validate interactive element bounding boxes → Accurate positioning
5. Review walkthrough steps for logical order

**Pass Criteria:**
- 100% metadata completeness
- 0 incorrect page references
- All bounding boxes accurately positioned

**Failure Impact:** Navigation errors, broken features

---

### 🚫 BARRIER TEST 7: Accessibility
**Criticality:** CRITICAL - Must pass to proceed  
**Description:** Interactive figures are accessible to screen readers and keyboard users

**Test Cases:**
1. Navigate figure viewer with keyboard only → All controls accessible
2. Test with screen reader (NVDA/JAWS) → Tooltips announced
3. Check color contrast on annotations → WCAG AA compliance
4. Verify alt text on all figures → Descriptive text present
5. Test keyboard shortcuts → All work as documented

**Pass Criteria:**
- 100% keyboard navigable
- All interactive elements have ARIA labels
- WCAG 2.1 AA compliance

**Failure Impact:** Excludes users with disabilities

---

### ✓ Standard Test 1: Visual Polish
**Description:** Interactive elements are visually polished

**Test Cases:**
- Tooltip styling consistent
- Animation easing feels natural
- Hover states have appropriate feedback
- Color scheme matches book design

**Pass Criteria:** Passes visual design review

---

### ✓ Standard Test 2: Walkthrough Narration Quality
**Description:** Walkthrough text is clear and educational

**Test Cases:**
- Review all walkthrough scripts for clarity
- Verify educational value
- Check for consistent tone

**Pass Criteria:** Content review approval

---

### ✓ Standard Test 3: Download Functionality
**Description:** Figure download produces quality images

**Test Cases:**
- Download at 1x, 2x, 3x resolution
- Verify PNG quality
- Test SVG export (where applicable)

**Pass Criteria:** Images usable for presentations

---

### ✓ Standard Test 4: Analytics Tracking
**Description:** Figure interactions are tracked for insights

**Test Cases:**
- Verify figure views logged
- Track most-interacted elements
- Measure walkthrough completion rates

**Pass Criteria:** Analytics data accurate

---

## Success Criteria

### Phase 2 Complete When:
1. ✅ All 7 barrier tests pass
2. ✅ All 19 figures have interactive elements
3. ✅ At least 12 figures have walkthroughs
4. ✅ At least 3/4 standard tests pass
5. ✅ User can explore, zoom, annotate, and understand all diagrams
6. ✅ Performance benchmarks met
7. ✅ Accessibility standards met

### Key Metrics:
- Figure interactivity: 19/19 figures (100%)
- Walkthrough coverage: >12 figures (>60%)
- Performance: <1s render, 60fps animations
- Accessibility: WCAG 2.1 AA compliant
- User engagement: >50% of users interact with figures

---

## Deliverables

1. **Code:**
   - 19 interactive figure components
   - Figure viewer modal system
   - Zoom/pan infrastructure
   - Walkthrough animation engine
   - Annotation system
   - Figure gallery

2. **Content:**
   - Complete figure metadata (figureMetadata.ts)
   - Walkthrough scripts for 12+ figures
   - Annotations for all figures
   - Tooltip content for all interactive elements

3. **Documentation:**
   - Figure interaction guide
   - Content authoring guide for annotations
   - Testing results report

---

## Dependencies for Next Phase

Phase 3 (Reader Engagement Tools) will require:
- ✅ Modal system (from Phase 1 & 2)
- ✅ State persistence (from Phase 1)
- ✅ Interactive element detection (from Phase 2)

---

## Risk Mitigation

**Risk:** Complex SVG diagrams perform poorly  
**Mitigation:** Pre-render at multiple resolutions, lazy load diagrams, use WebGL for complex animations

**Risk:** Annotation positioning breaks on different screen sizes  
**Mitigation:** Use relative positioning, test on multiple resolutions, implement responsive breakpoints

**Risk:** Content authoring becomes bottleneck  
**Mitigation:** Create templates, provide content authoring tools, prioritize high-value figures

---

**Phase Owner:** Development Team + Content Team  
**Estimated Completion:** 3-4 weeks  
**Next Phase:** Phase 3 - Reader Engagement Tools

---

## Ready to Start?

**Prerequisites:**
- ✅ Phase 1 completed and all barrier tests passed
- ✅ Figure metadata documented
- ✅ Content team ready to author annotations/walkthroughs

Once prerequisites are met, we'll begin with:
1. Creating figureMetadata.ts with all 19 figures
2. Implementing FigureViewer modal component
3. Adding zoom/pan with react-zoom-pan-pinch
4. Building tooltip system
5. Implementing walkthroughs for Figure 3 (proof of concept)
6. Rolling out to remaining figures
