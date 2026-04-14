import type { Highlight, Note } from "../types/engagement";
import { HIGHLIGHT_COLORS, NOTE_TYPE_LABELS } from "../types/engagement";

// ─── Markdown Export ────────────────────────────────────────────────────────

function escapeMarkdown(text: string): string {
  return text.replace(/[*_`[\]]/g, "\\$&");
}

export function generateMarkdown(
  highlights: Highlight[],
  notes: Note[],
  pageNames: string[],
  options: {
    includeHighlights: boolean;
    includeNotes: boolean;
    includeTimestamps: boolean;
  },
): string {
  const lines: string[] = [
    "# Reading Notes Export",
    "",
    `> Exported on ${new Date().toLocaleDateString("en-GB", { dateStyle: "long" })}`,
    "",
  ];

  // Collect all page indices that have content
  const pageIndices = new Set<number>();
  if (options.includeHighlights) highlights.forEach((h) => pageIndices.add(h.pageIndex));
  if (options.includeNotes) notes.forEach((n) => pageIndices.add(n.pageIndex));

  const sorted = Array.from(pageIndices).sort((a, b) => a - b);

  for (const pageIndex of sorted) {
    const pageName = pageNames[pageIndex] ?? `Page ${pageIndex + 1}`;
    lines.push(`## ${pageName}`, "");

    if (options.includeHighlights) {
      const pageHighlights = highlights
        .filter((h) => h.pageIndex === pageIndex)
        .sort((a, b) => a.createdAt - b.createdAt);

      if (pageHighlights.length > 0) {
        lines.push("### Highlights", "");
        for (const h of pageHighlights) {
          const colorLabel = HIGHLIGHT_COLORS[h.color]?.label ?? h.color;
          lines.push(`> ${escapeMarkdown(h.text)}`);
          lines.push(`> \\[${colorLabel}\\]`);
          if (h.note) lines.push(`> *Note: ${escapeMarkdown(h.note)}*`);
          if (options.includeTimestamps) {
            lines.push(`> *${new Date(h.createdAt).toLocaleString()}*`);
          }
          lines.push("");
        }
      }
    }

    if (options.includeNotes) {
      const pageNotes = notes
        .filter((n) => n.pageIndex === pageIndex)
        .sort((a, b) => a.createdAt - b.createdAt);

      if (pageNotes.length > 0) {
        lines.push("### Notes", "");
        for (const n of pageNotes) {
          const typeLabel = NOTE_TYPE_LABELS[n.type] ?? n.type;
          lines.push(`**[${typeLabel}]** ${escapeMarkdown(n.content)}`);
          if (n.tags.length > 0) {
            lines.push(`*Tags: ${n.tags.map((t) => `#${t}`).join(", ")}*`);
          }
          if (options.includeTimestamps) {
            lines.push(`*${new Date(n.createdAt).toLocaleString()}*`);
          }
          lines.push("");
        }
      }
    }
  }

  return lines.join("\n");
}

// ─── JSON Export ─────────────────────────────────────────────────────────────

export interface ExportPayload {
  version: "1.0";
  exportedAt: number;
  highlights: Highlight[];
  notes: Note[];
}

export function generateJSON(highlights: Highlight[], notes: Note[]): string {
  const payload: ExportPayload = {
    version: "1.0",
    exportedAt: Date.now(),
    highlights,
    notes,
  };
  return JSON.stringify(payload, null, 2);
}

export function parseImportJSON(raw: string): ExportPayload | null {
  try {
    const parsed = JSON.parse(raw) as ExportPayload;
    if (parsed.version !== "1.0") return null;
    if (!Array.isArray(parsed.highlights) || !Array.isArray(parsed.notes)) return null;
    return parsed;
  } catch {
    return null;
  }
}

// ─── Download Helper ──────────────────────────────────────────────────────────

export function downloadText(content: string, filename: string, mime: string): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
