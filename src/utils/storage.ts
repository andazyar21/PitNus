import { AppPreferences, AppStoreData, Profile, PromptStyleOptions } from '../types';
import { DEFAULT_CUSTOM_THEME } from '../data/themes';

const STORAGE_KEY = 'kurdkey_studio_data_v1';

export function createDefaultProfile(name = 'نووسەری کورد'): Profile {
  return {
    id: `profile-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    createdAt: new Date().toISOString(),
    dailyGoalMinutes: 15,
    dailyGoalWords: 250,
    streakDays: 0,
    lastActiveDate: null,
    todayMinutes: 0,
    todayWords: 0,
    completedLessons: [],
    unlockedBadges: [],
    gameHighScores: {
      rain: 0,
      sprint: 0,
    },
  };
}

export const DEFAULT_PROMPT_STYLE: PromptStyleOptions = {
  textColor: '',
  correctColor: '',
  errorColor: '',
  fontWeight: '400',
  textAlign: 'auto',
  lineHeight: 'normal',
};

export const DEFAULT_PREFERENCES: AppPreferences = {
  uiLang: 'ku', // Default UI: Central Kurdish (Sorani)
  typingLang: 'ku', // Default typing language: Central Kurdish
  activeLayoutId: 'ku-win', // Default layout: Windows Central Kurdish Unicode
  inputMode: 'automap', // Works immediately without OS keyboard changes
  soundEnabled: false, // Default: No sound by default (per user preference)
  soundVolume: 0.65,
  switchType: 'tactile',
  errorBeep: true,
  errorShake: true,
  speechEnabled: false,
  showFingerZones: true,
  showHandGuide: true,
  showTrilingualLegends: true,
  showPhoneticHint: true,
  strictRule: 'standard',
  speedDurationSec: 30,
  themeId: 'nordic-pbt', // Default: crisp high-contrast light theme
  customTheme: DEFAULT_CUSTOM_THEME,
  customThemeIsDark: false,
  promptFontScale: 1,
  legendFontScale: 1,
  promptStyle: { ...DEFAULT_PROMPT_STYLE },
};

export function createDefaultStore(): AppStoreData {
  const defaultProfile = createDefaultProfile('نووسەری کورد');
  return {
    version: 1,
    profiles: [defaultProfile],
    activeProfileId: defaultProfile.id,
    history: [],
    keyStats: { [defaultProfile.id]: {} },
    customLayouts: [],
    customTexts: [],
    preferences: { ...DEFAULT_PREFERENCES },
  };
}

export function loadStore(): AppStoreData {
  if (typeof window === 'undefined') return createDefaultStore();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultStore();
    const parsed = JSON.parse(raw) as Partial<AppStoreData>;
    const fallback = createDefaultStore();
    if (!Array.isArray(parsed.profiles) || parsed.profiles.length === 0) {
      return fallback;
    }
    const LIGHT_DEFAULT_MIGRATED_KEY = 'pitnus_default_light_applied_v1';
    const mergedPrefs: AppPreferences = {
      ...DEFAULT_PREFERENCES,
      ...(parsed.preferences ?? {}),
      customTheme: {
        ...DEFAULT_CUSTOM_THEME,
        ...(parsed.preferences?.customTheme ?? {}),
      },
      promptStyle: {
        ...DEFAULT_PROMPT_STYLE,
        ...(parsed.preferences?.promptStyle ?? {}),
      },
    };
    if (!window.localStorage.getItem(LIGHT_DEFAULT_MIGRATED_KEY)) {
      window.localStorage.setItem(LIGHT_DEFAULT_MIGRATED_KEY, '1');
      if (mergedPrefs.themeId === 'obsidian-tactile') {
        mergedPrefs.themeId = 'nordic-pbt';
        mergedPrefs.customThemeIsDark = false;
      }
    }
    return {
      version: 1,
      profiles: parsed.profiles,
      activeProfileId:
        parsed.profiles.some((p) => p.id === parsed.activeProfileId)
          ? (parsed.activeProfileId as string)
          : parsed.profiles[0].id,
      history: Array.isArray(parsed.history) ? parsed.history : [],
      keyStats: parsed.keyStats && typeof parsed.keyStats === 'object' ? parsed.keyStats : {},
      customLayouts: Array.isArray(parsed.customLayouts) ? parsed.customLayouts : [],
      customTexts: Array.isArray(parsed.customTexts) ? parsed.customTexts : [],
      preferences: mergedPrefs,
    };
  } catch {
    return createDefaultStore();
  }
}

export function saveStore(data: AppStoreData): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage quota or private mode fallback
  }
}

export function exportStoreToJson(data: AppStoreData): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `pitnus-keyboard-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function validateImportedStore(raw: string): AppStoreData | null {
  try {
    const parsed = JSON.parse(raw) as Partial<AppStoreData>;
    if (!parsed || typeof parsed !== 'object') return null;
    if (!Array.isArray(parsed.profiles) || parsed.profiles.length === 0) return null;
    const base = createDefaultStore();
    return {
      version: 1,
      profiles: parsed.profiles,
      activeProfileId: parsed.activeProfileId && parsed.profiles.some((p) => p.id === parsed.activeProfileId)
        ? parsed.activeProfileId
        : parsed.profiles[0].id,
      history: Array.isArray(parsed.history) ? parsed.history : [],
      keyStats: parsed.keyStats && typeof parsed.keyStats === 'object' ? parsed.keyStats : {},
      customLayouts: Array.isArray(parsed.customLayouts) ? parsed.customLayouts : [],
      customTexts: Array.isArray(parsed.customTexts) ? parsed.customTexts : [],
      preferences: {
        ...base.preferences,
        ...(parsed.preferences ?? {}),
        customTheme: {
          ...DEFAULT_CUSTOM_THEME,
          ...(parsed.preferences?.customTheme ?? {}),
        },
        promptStyle: {
          ...DEFAULT_PROMPT_STYLE,
          ...(parsed.preferences?.promptStyle ?? {}),
        },
      },
    };
  } catch {
    return null;
  }
}
