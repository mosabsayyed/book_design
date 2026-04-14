import { useCallback, useEffect, useState } from "react";
import type { ReadingSettings } from "../types/engagement";
import { DEFAULT_READING_SETTINGS } from "../types/engagement";

const STORAGE_KEY = "book-reading-settings-v1";

function loadSettings(): ReadingSettings {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_READING_SETTINGS;
    const parsed = JSON.parse(raw) as ReadingSettings;
    // Merge so new default keys are added gracefully
    return { ...DEFAULT_READING_SETTINGS, ...parsed, accessibility: { ...DEFAULT_READING_SETTINGS.accessibility, ...(parsed.accessibility ?? {}) } };
  } catch {
    return DEFAULT_READING_SETTINGS;
  }
}

function persistSettings(settings: ReadingSettings): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // fail silently
  }
}

export function useReadingSettings() {
  const [settings, setSettings] = useState<ReadingSettings>(() => loadSettings());

  useEffect(() => {
    persistSettings(settings);
  }, [settings]);

  const updateSettings = useCallback((patch: Partial<ReadingSettings>) => {
    setSettings((prev) => ({
      ...prev,
      ...patch,
      accessibility: {
        ...prev.accessibility,
        ...((patch.accessibility) ?? {}),
      },
    }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_READING_SETTINGS);
  }, []);

  return { settings, updateSettings, resetSettings };
}
