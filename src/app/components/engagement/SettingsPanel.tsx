import type { ReadingSettings, FontSize } from "../../types/engagement";
import { Settings, RotateCcw, X } from "lucide-react";

interface SettingsPanelProps {
  settings: ReadingSettings;
  onChange: (patch: Partial<ReadingSettings>) => void;
  onReset: () => void;
  onClose: () => void;
}

const FONT_SIZES: FontSize[] = [80, 90, 100, 110, 120, 130];

// Design tokens — "Sovereign Architect" design system
// Navy: #111827  |  Slate: #27375A  |  Cyan accent: #6883ac  |  White: #F8F9FA
const DS = {
  bg: "bg-[#111827]",
  bgSurface: "bg-[#1a2b3c]",
  bgActive: "bg-[#27375A]",
  accent: "#6883ac",
  accentCls: "text-[#6883ac]",
  label: "text-[#6883ac]",
  text: "text-[#e8edf4]",
  muted: "text-[#8ca0bc]",
  border: "border-[rgba(104,131,172,0.15)]",
  font: "'Space Grotesk', sans-serif",
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="mb-2 text-[9px] font-bold uppercase tracking-[0.12em] text-[#6883ac]"
      style={{ fontFamily: DS.font }}
    >
      {children}
    </p>
  );
}

function OptionGroup<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={`rounded px-2.5 py-1 text-[10px] font-medium transition-all ${
            value === opt.value
              ? "bg-[#27375A] text-white ring-1 ring-[#6883ac]"
              : "bg-[#1a2b3c] text-[#8ca0bc] hover:bg-[#27375A] hover:text-[#e8edf4]"
          }`}
          style={{ fontFamily: DS.font }}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3">
      <span className="text-[11px] text-[#8ca0bc]" style={{ fontFamily: DS.font }}>
        {label}
      </span>
      {/* Fixed-size track — no overflow possible */}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className="relative shrink-0 rounded-full transition-colors duration-200"
        style={{
          width: 36,
          height: 20,
          backgroundColor: checked ? "#27375A" : "#1a2b3c",
          border: `1px solid ${checked ? "#6883ac" : "rgba(104,131,172,0.2)"}`,
        }}
      >
        <span
          className="absolute top-[2px] rounded-full bg-white transition-transform duration-200"
          style={{
            width: 14,
            height: 14,
            left: 2,
            transform: checked ? "translateX(16px)" : "translateX(0px)",
            backgroundColor: checked ? "#6883ac" : "#4a5568",
          }}
        />
      </button>
    </label>
  );
}

export function SettingsPanel({ settings, onChange, onReset, onClose }: SettingsPanelProps) {
  return (
    <div
      className="flex flex-col gap-5 bg-[#111827] p-5 text-[#e8edf4]"
      style={{ fontFamily: DS.font }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Settings className="h-4 w-4 text-[#6883ac]" />
          <span className="text-[13px] font-semibold tracking-wide text-[#e8edf4]">
            Reading Settings
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onReset}
            className="flex items-center gap-1 text-[10px] text-[#8ca0bc] transition-colors hover:text-[#e8edf4]"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
          <button
            type="button"
            onClick={onClose}
            className="text-[#8ca0bc] transition-colors hover:text-[#e8edf4]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px w-full bg-[rgba(104,131,172,0.12)]" />

      {/* Theme */}
      <div>
        <SectionLabel>Theme</SectionLabel>
        <OptionGroup
          value={settings.theme}
          onChange={(theme) => onChange({ theme })}
          options={[
            { value: "light", label: "Light" },
            { value: "dark", label: "Dark" },
            { value: "sepia", label: "Sepia" },
          ]}
        />
      </div>

      {/* Font Size */}
      <div>
        <SectionLabel>Font Size</SectionLabel>
        <div className="flex flex-wrap gap-1">
          {FONT_SIZES.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => onChange({ fontSize: size })}
              className={`rounded px-2 py-1 text-[10px] font-medium transition-all ${
                settings.fontSize === size
                  ? "bg-[#27375A] text-white ring-1 ring-[#6883ac]"
                  : "bg-[#1a2b3c] text-[#8ca0bc] hover:bg-[#27375A] hover:text-[#e8edf4]"
              }`}
              style={{ fontFamily: DS.font }}
            >
              {size}%
            </button>
          ))}
        </div>
      </div>

      {/* Line Height */}
      <div>
        <SectionLabel>Line Height</SectionLabel>
        <OptionGroup
          value={settings.lineHeight}
          onChange={(lineHeight) => onChange({ lineHeight })}
          options={[
            { value: "normal", label: "Normal" },
            { value: "relaxed", label: "Relaxed" },
            { value: "spacious", label: "Spacious" },
          ]}
        />
      </div>

      {/* Font Family */}
      <div>
        <SectionLabel>Font</SectionLabel>
        <OptionGroup
          value={settings.fontFamily}
          onChange={(fontFamily) => onChange({ fontFamily })}
          options={[
            { value: "original", label: "Original" },
            { value: "sans", label: "Sans" },
            { value: "serif", label: "Serif" },
          ]}
        />
      </div>

      {/* Reading Mode */}
      <div>
        <SectionLabel>Reading Mode</SectionLabel>
        <OptionGroup
          value={settings.readingMode}
          onChange={(readingMode) => onChange({ readingMode })}
          options={[
            { value: "normal", label: "Normal" },
            { value: "zen", label: "Zen" },
            { value: "study", label: "Study" },
          ]}
        />
      </div>

      {/* Divider */}
      <div className="h-px w-full bg-[rgba(104,131,172,0.12)]" />

      {/* Accessibility */}
      <div>
        <SectionLabel>Accessibility</SectionLabel>
        <div className="flex flex-col gap-3">
          <Toggle
            checked={settings.accessibility.highContrast}
            onChange={(v) =>
              onChange({ accessibility: { ...settings.accessibility, highContrast: v } })
            }
            label="High Contrast"
          />
          <Toggle
            checked={settings.accessibility.reducedMotion}
            onChange={(v) =>
              onChange({ accessibility: { ...settings.accessibility, reducedMotion: v } })
            }
            label="Reduced Motion"
          />
          <Toggle
            checked={settings.accessibility.dyslexiaFont}
            onChange={(v) =>
              onChange({ accessibility: { ...settings.accessibility, dyslexiaFont: v } })
            }
            label="Dyslexia-Friendly Font"
          />
        </div>
      </div>
    </div>
  );
}
