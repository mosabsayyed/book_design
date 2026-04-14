import { useState } from "react";
import { Download, Upload, X, FileText, Code, FileDown } from "lucide-react";
import type { Highlight, Note } from "../../types/engagement";
import {
  generateMarkdown,
  generateJSON,
  parseImportJSON,
  downloadText,
} from "../../services/exportService";

interface ExportModalProps {
  highlights: Highlight[];
  notes: Note[];
  pageNames: string[];
  onImport: (highlights: Highlight[], notes: Note[]) => void;
  onClose: () => void;
}

export function ExportModal({
  highlights,
  notes,
  pageNames,
  onImport,
  onClose,
}: ExportModalProps) {
  const [mode, setMode] = useState<"export" | "import">("export");
  const [includeHighlights, setIncludeHighlights] = useState(true);
  const [includeNotes, setIncludeNotes] = useState(true);
  const [includeTimestamps, setIncludeTimestamps] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [importSuccess, setImportSuccess] = useState(false);

  const handleExportMarkdown = () => {
    const md = generateMarkdown(highlights, notes, pageNames, {
      includeHighlights,
      includeNotes,
      includeTimestamps,
    });
    downloadText(md, "reading-notes.md", "text/markdown");
  };

  const handleExportJSON = () => {
    const json = generateJSON(
      includeHighlights ? highlights : [],
      includeNotes ? notes : [],
    );
    downloadText(json, "reading-notes.json", "application/json");
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const raw = event.target?.result as string;
      const parsed = parseImportJSON(raw);
      if (!parsed) {
        setImportError("Invalid file format. Please use a JSON file exported from this reader.");
        return;
      }
      onImport(parsed.highlights, parsed.notes);
      setImportSuccess(true);
      setImportError(null);
    };
    reader.readAsText(file);
    // Reset input so same file can be re-selected
    e.target.value = "";
  };

  const totalItems = (includeHighlights ? highlights.length : 0) + (includeNotes ? notes.length : 0);

  return (
    <div className="flex flex-col gap-4 p-4 bg-[#111827] text-[#e8edf4] w-full" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileDown className="h-4 w-4 text-[#6883ac]" />
          <span className="text-[12px] font-semibold">Export / Import</span>
        </div>
        <button onClick={onClose} className="text-[#8ca0bc] transition-colors hover:text-[#e8edf4]">
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Mode toggle */}
      <div className="flex gap-1">
        {(["export", "import"] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`flex items-center gap-1.5 rounded px-3 py-1.5 text-[11px] font-medium capitalize transition-all ${
              mode === m
                ? "bg-[#27375A] text-white ring-1 ring-[#6883ac]"
                : "text-[#8ca0bc] hover:bg-[#1a2b3c] hover:text-[#e8edf4]"
            }`}
          >
            {m === "export" ? <Download className="h-3 w-3" /> : <Upload className="h-3 w-3" />}
            {m}
          </button>
        ))}
      </div>

      {mode === "export" && (
        <>
          {/* Export options */}
          <div className="space-y-2">
            <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.12em] text-[#6883ac]">
              Include
            </p>
            {[
              { key: "highlights", label: `Highlights (${highlights.length})`, val: includeHighlights, set: setIncludeHighlights },
              { key: "notes", label: `Notes (${notes.length})`, val: includeNotes, set: setIncludeNotes },
              { key: "timestamps", label: "Timestamps", val: includeTimestamps, set: setIncludeTimestamps },
            ].map((opt) => (
              <label key={opt.key} className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={opt.val}
                  onChange={(e) => opt.set(e.target.checked)}
                  className="h-3.5 w-3.5 accent-[#6883ac]"
                />
                <span className="text-[11px] text-[#e8edf4]">{opt.label}</span>
              </label>
            ))}
          </div>

          <p className="text-[10px] text-[#8ca0bc]">
            {totalItems} item{totalItems !== 1 ? "s" : ""} will be exported.
          </p>

          {/* Format buttons */}
          <div className="flex gap-2">
            <button
              onClick={handleExportMarkdown}
              disabled={totalItems === 0}
              className="flex flex-1 items-center justify-center gap-1.5 rounded bg-[#1a2b3c] py-2 text-[11px] font-medium text-[#6883ac] transition-all hover:bg-[#27375A] hover:text-white disabled:opacity-40"
            >
              <FileText className="h-3.5 w-3.5" />
              Markdown
            </button>
            <button
              onClick={handleExportJSON}
              disabled={totalItems === 0}
              className="flex flex-1 items-center justify-center gap-1.5 rounded bg-[#1a2b3c] py-2 text-[11px] font-medium text-[#6883ac] transition-all hover:bg-[#27375A] hover:text-white disabled:opacity-40"
            >
              <Code className="h-3.5 w-3.5" />
              JSON
            </button>
          </div>
        </>
      )}

      {mode === "import" && (
        <div className="space-y-3">
          <p className="text-[11px] text-[#8ca0bc]">
            Import highlights and notes from a previously exported JSON file.
            Existing data will be merged (existing IDs are kept).
          </p>

          {importError && (
            <p className="rounded bg-red-900/30 border border-red-700/50 px-3 py-2 text-[11px] text-red-300">
              {importError}
            </p>
          )}
          {importSuccess && (
            <p className="rounded bg-[#1a2b3c] border border-[#6883ac]/30 px-3 py-2 text-[11px] text-[#6883ac]">
              Import successful!
            </p>
          )}

          <label className="flex cursor-pointer items-center justify-center gap-2 rounded border-2 border-dashed border-[rgba(104,131,172,0.2)] py-6 transition-colors hover:border-[#6883ac]">
            <Upload className="h-4 w-4 text-[#8ca0bc]" />
            <span className="text-[11px] text-[#8ca0bc]">Click to select JSON file</span>
            <input
              type="file"
              accept=".json"
              onChange={handleImportFile}
              className="sr-only"
            />
          </label>
        </div>
      )}
    </div>
  );
}
