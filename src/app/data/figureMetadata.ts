export interface FigureMetadata {
  number: number;
  title: string;
  caption: string;
  pageIndex: number; // 0-based index in the pages array
  pageName: string;
}

export const FIGURES: FigureMetadata[] = [
  {
    number: 1,
    title: "Four Layers of Public-Sector AI",
    caption:
      "Four layers of public-sector AI: applications, data, governance, and the operating-system layer that provides shared context.",
    pageIndex: 7,
    pageName: "Chapter 1 - Page 2",
  },
  {
    number: 2,
    title: "Cross-System Context Gap",
    caption:
      "Urgency lives between systems: locally defensible recommendations can still conflict without cross-system context.",
    pageIndex: 10,
    pageName: "Chapter 1 - Page 4",
  },
  {
    number: 3,
    title: "Conditions for Intelligent Silos",
    caption:
      "The three conditions that create intelligent silos: fragmented data ownership, use-case procurement, and absent semantic alignment.",
    pageIndex: 14,
    pageName: "Chapter 2 - Page 3",
  },
  {
    number: 4,
    title: "Lock-in Dynamics Over Time",
    caption:
      "How delay creates lock-in: semantic, vendor, workflow, credibility, and resource lock-in reinforce fragmentation over time.",
    pageIndex: 17,
    pageName: "Chapter 3 - Page 1",
  },
  {
    number: 5,
    title: "The AI OS Architecture Stack",
    caption:
      "The AI OS architecture stack: six layers that connect systems, govern meaning, and deliver context-grounded intelligence.",
    pageIndex: 25,
    pageName: "Chapter 4 - Page 2",
  },
  {
    number: 6,
    title: "Core Functions of a Government AI OS",
    caption:
      "Five core functions of a government AI OS: common language, dependency visibility, policy enforcement, evidence quality, and institutional memory.",
    pageIndex: 28,
    pageName: "Chapter 4 - Page 5",
  },
  {
    number: 7,
    title: "Sovereignty Layers & the Binary Stack",
    caption:
      "Sovereignty layers and the Binary Stack: infrastructure, data, regulation, and the operating logic that protects cognitive independence.",
    pageIndex: 33,
    pageName: "Chapter 5 - Page 5",
  },
  {
    number: 8,
    title: "Shared Context Without Central Control",
    caption:
      "Shared context without central control: how a common reference model allows ministries to operate independently while reasoning from the same definitions.",
    pageIndex: 35,
    pageName: "Chapter 6 - Page 2",
  },
  {
    number: 9,
    title: "Seven Governance Control Domains",
    caption:
      "Seven governance control domains: identity, data, semantics, evidence, workflow, model/prompt, and accountability.",
    pageIndex: 43,
    pageName: "Chapter 7 - Page 2",
  },
  {
    number: 10,
    title: "The Intelligence Services Layer",
    caption:
      "The intelligence services layer: six capability families that turn shared context into decision support.",
    pageIndex: 49,
    pageName: "Chapter 8 - Page 3",
  },
  {
    number: 11,
    title: "One Truth, Many Lenses",
    caption:
      "One truth, many lenses: role-specific user surfaces drawing from a single governed intelligence foundation.",
    pageIndex: 52,
    pageName: "Chapter 9 - Page 2",
  },
  {
    number: 12,
    title: "Cross-Government Sector Examples",
    caption:
      "Where the AI OS shows up: sector examples linked by cross-government dependencies and shared entities.",
    pageIndex: 55,
    pageName: "Chapter 10 - Page 1",
  },
  {
    number: 13,
    title: "Compounding Intelligence Sources",
    caption:
      "Compounding intelligence: five sources through which a shared AI OS improves decision quality over time.",
    pageIndex: 59,
    pageName: "Chapter 11 - Page 3",
  },
  {
    number: 14,
    title: "Implementation: Disciplined Sequencing",
    caption:
      "Shared intelligence scales only when disciplined sequencing, institutional alignment, and coherence-preserving structures move in lockstep.",
    pageIndex: 63,
    pageName: "Chapter 12 - Page 1",
  },
  {
    number: 15,
    title: "Institutional Will & Leadership",
    caption:
      "Institutional will: leadership, culture, and a new capability mix that sustains the AI OS.",
    pageIndex: 70,
    pageName: "Chapter 13 - Page 3",
  },
  {
    number: 16,
    title: "Procurement as Governance",
    caption:
      "Procurement as governance: five questions that keep AI purchases compatible with shared context.",
    pageIndex: 75,
    pageName: "Chapter 14 - Page 3",
  },
  {
    number: 17,
    title: "A Ten-Point Agenda for Public-Sector AI",
    caption:
      "A ten-point agenda for public-sector AI: actions that shift from scattered tools to shared capability.",
    pageIndex: 83,
    pageName: "Chapter 15 - Page 2",
  },
  {
    number: 18,
    title: "Three Phases of AI OS Capability",
    caption:
      "A decade later: three phases of capability enabled by compounding intelligence inside a mature AI OS.",
    pageIndex: 93,
    pageName: "Chapter 16 - Page 3",
  },
  {
    number: 19,
    title: "Compounding Intelligence Curve",
    caption:
      "Compounding intelligence over time: how shared context and recorded decisions increase the state's effective reasoning capacity.",
    pageIndex: 96,
    pageName: "Chapter 16 - Page 6",
  },
];

/** Set of page indices that contain figures, for fast lookup */
export const FIGURE_PAGE_INDICES = new Set(FIGURES.map((f) => f.pageIndex));

/**
 * Bounding box of each figure within the natural 420×595 page coordinate space.
 * Used by FigureLightbox to crop-zoom the page to show only the figure area.
 */
export interface FigureBounds {
  top: number;
  left: number;
  width: number;
  height: number;
}

export const FIGURE_BOUNDS: Record<number, FigureBounds> = {
  1:  { top: 55,  left: 43, width: 334, height: 160 },
  2:  { top: 55,  left: 43, width: 334, height: 177 },
  3:  { top: 55,  left: 43, width: 334, height: 170 },
  4:  { top: 93,  left: 43, width: 334, height: 148 },
  5:  { top: 330, left: 41, width: 334, height: 184 },
  6:  { top: 277, left: 43, width: 334, height: 216 },
  7:  { top: 55,  left: 43, width: 334, height: 183 },
  8:  { top: 138, left: 40, width: 345, height: 186 },
  9:  { top: 55,  left: 43, width: 334, height: 150 },
  10: { top: 55,  left: 43, width: 334, height: 165 },
  11: { top: 55,  left: 43, width: 334, height: 182 },
  12: { top: 91,  left: 34, width: 351, height: 243 },
  13: { top: 55,  left: 43, width: 334, height: 159 },
  14: { top: 112, left: 43, width: 334, height: 128 },
  15: { top: 65,  left: 43, width: 334, height: 177 },
  16: { top: 53,  left: 43, width: 334, height: 163 },
  17: { top: 78,  left: 43, width: 334, height: 226 },
  18: { top: 55,  left: 43, width: 334, height: 165 },
  19: { top: 65,  left: 40, width: 340, height: 220 },
};

/** Get figure metadata for a given page index, if that page has a figure */
export function getFigureForPage(pageIndex: number): FigureMetadata | undefined {
  return FIGURES.find((f) => f.pageIndex === pageIndex);
}

// ── Extra zoomable images (non-numbered figures: preface photo, part dividers) ──

export interface ZoomableImage {
  pageIndex: number;
  bounds: FigureBounds;
  label: string;
}

export const EXTRA_ZOOMABLE_IMAGES: ZoomableImage[] = [
  // Preface page 2 — Visual Table of Contents photo
  { pageIndex: 3,  bounds: { top: 289, left: 34, width: 352, height: 197 }, label: "Visual Overview" },
  // Part dividers — full-page artwork
  { pageIndex: 4,  bounds: { top: 0, left: 0, width: 420, height: 595 }, label: "Part I" },
  { pageIndex: 22, bounds: { top: 0, left: 0, width: 420, height: 595 }, label: "Part II" },
  { pageIndex: 40, bounds: { top: 0, left: 0, width: 420, height: 595 }, label: "Part III" },
  { pageIndex: 61, bounds: { top: 0, left: 0, width: 420, height: 595 }, label: "Part IV" },
  { pageIndex: 80, bounds: { top: 0, left: 0, width: 420, height: 595 }, label: "Part V" },
];

export const EXTRA_ZOOM_PAGE_INDICES = new Set(EXTRA_ZOOMABLE_IMAGES.map((z) => z.pageIndex));
