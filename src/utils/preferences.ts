export interface DisplayPreferences {
  compact: boolean;
  showTips: boolean;
}

export const DEFAULT_DISPLAY_PREFERENCES: DisplayPreferences = {
  compact: false,
  showTips: true,
};

const STORAGE_KEY = 'foxdev-projectflow-preferences';

export function loadDisplayPreferences(): DisplayPreferences {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return DEFAULT_DISPLAY_PREFERENCES;

  const value: unknown = JSON.parse(saved);
  if (!value || typeof value !== 'object') {
    throw new Error('Saved display preferences are invalid.');
  }

  const preferences = value as Record<string, unknown>;
  return {
    compact:
      typeof preferences.compact === 'boolean'
        ? preferences.compact
        : DEFAULT_DISPLAY_PREFERENCES.compact,
    showTips:
      typeof preferences.showTips === 'boolean'
        ? preferences.showTips
        : DEFAULT_DISPLAY_PREFERENCES.showTips,
  };
}

export function saveDisplayPreferences(preferences: DisplayPreferences): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
}
