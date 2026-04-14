export type HighlightColor = "yellow" | "green" | "blue" | "red" | "purple";

export type NoteType = "reflection" | "question" | "reference" | "resource";

export type Theme = "light" | "dark" | "sepia";

export type ReadingMode = "normal" | "zen" | "study";

export type FontSize = 80 | 90 | 100 | 110 | 120 | 130;

export interface HighlightRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

/** Serialized DOM Range for storage and restoration */
export interface SerializedRange {
  /** Child-index path from page container root to start text node */
  startPath: number[];
  startOffset: number;
  /** Child-index path from page container root to end text node */
  endPath: number[];
  endOffset: number;
  /** The selected text (human-readable, used for fallback matching) */
  text: string;
}

export interface Highlight {
  id: string;
  pageIndex: number;
  color: HighlightColor;
  /** The highlighted text content */
  text: string;
  /** Serialized DOM Range for accurate restoration */
  position: SerializedRange;
  /** Pixel rects relative to page container used as fallback if Range fails */
  rects: HighlightRect[];
  /** Optional note linked to this highlight */
  note?: string;
  createdAt: number;
  updatedAt: number;
}

export interface Note {
  id: string;
  pageIndex: number;
  /** Optional — links note to a specific highlight */
  linkedHighlightId?: string;
  type: NoteType;
  /** Stored as plain text / markdown */
  content: string;
  createdAt: number;
  updatedAt: number;
  tags: string[];
}

export interface ReadingSettings {
  theme: Theme;
  fontSize: FontSize;
  lineHeight: "normal" | "relaxed" | "spacious";
  fontFamily: "original" | "sans" | "serif";
  accessibility: {
    highContrast: boolean;
    reducedMotion: boolean;
    dyslexiaFont: boolean;
  };
  readingMode: ReadingMode;
}

export const DEFAULT_READING_SETTINGS: ReadingSettings = {
  theme: "light",
  fontSize: 100,
  lineHeight: "normal",
  fontFamily: "original",
  accessibility: {
    highContrast: false,
    reducedMotion: false,
    dyslexiaFont: false,
  },
  readingMode: "normal",
};

export const HIGHLIGHT_COLORS: Record<HighlightColor, { bg: string; label: string; hex: string }> = {
  yellow: { bg: "bg-yellow-200", label: "General", hex: "#fef08a" },
  green: { bg: "bg-green-200", label: "Key Concept", hex: "#bbf7d0" },
  blue: { bg: "bg-blue-200", label: "Question", hex: "#bfdbfe" },
  red: { bg: "bg-red-200", label: "Important", hex: "#fecaca" },
  purple: { bg: "bg-purple-200", label: "Example", hex: "#e9d5ff" },
};

export const NOTE_TYPE_LABELS: Record<NoteType, string> = {
  reflection: "Reflection",
  question: "Question",
  reference: "Reference",
  resource: "Resource",
};
