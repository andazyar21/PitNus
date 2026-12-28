export type LanguageCode = 'ku' | 'bad' | 'kmr' | 'ar' | 'en';

export type WorkspaceTab = 'practice' | 'lessons' | 'tester' | 'games' | 'stats';

export type PracticeMode = 'speed' | 'words' | 'sentences' | 'poetry' | 'custom';

export type InputMode = 'automap' | 'native';

export type StrictRule = 'standard' | 'no-backspace' | 'stop-on-error' | 'sudden-death';

export type SwitchSoundType = 'tactile' | 'clicky' | 'linear';

export type LayerMode = 'base' | 'shift' | 'altGr';

export type FingerId = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export interface LocalizedText {
  ku: string;
  bad: string;
  kmr: string;
  ar: string;
  en: string;
}

export interface KeyMapping {
  base: string;
  shift?: string;
  altGr?: string;
  label?: string;
}

export interface PhysicalKeyDef {
  code: string;
  width?: number; // in keycap units (1u default)
  isModifier?: boolean;
  finger: FingerId;
  defaultLabel?: string;
}

export interface KeyboardLayoutDef {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  language: LanguageCode;
  direction: 'rtl' | 'ltr';
  keys: Record<string, KeyMapping>;
  isCustom?: boolean;
}

export interface LetterInfo {
  char: string;
  name: LocalizedText;
  phonetic: string;
  note: LocalizedText;
}

export interface LessonDef {
  id: string;
  language: LanguageCode;
  tier: 'beginner' | 'intermediate' | 'advanced';
  order: number;
  title: LocalizedText;
  description: LocalizedText;
  focusChars: string[];
  targetAccuracy: number;
  targetWpm: number;
  drills: string[];
}

export interface PassageDef {
  id: string;
  language: LanguageCode;
  category: 'words' | 'sentences' | 'poetry';
  title: LocalizedText;
  author?: LocalizedText;
  text: string;
}

export interface CustomTextSnippet {
  id: string;
  title: string;
  language: LanguageCode;
  text: string;
  createdAt: string;
}

export interface PerKeyTelemetry {
  hits: number;
  misses: number;
  totalLatencyMs: number;
}

export interface TestResult {
  id: string;
  profileId: string;
  profileName: string;
  timestamp: string;
  mode: PracticeMode | 'lesson' | 'game-rain' | 'game-sprint';
  lessonId?: string;
  language: LanguageCode;
  layoutId: string;
  ruleMode: StrictRule;
  durationSec: number;
  wpm: number;
  rawWpm: number;
  accuracy: number;
  errors: number;
  charCount: number;
  score?: number;
  grade: string;
  verificationCode: string;
  perKey: Record<string, { hits: number; misses: number }>;
}

export interface Profile {
  id: string;
  name: string;
  createdAt: string;
  dailyGoalMinutes: number;
  dailyGoalWords: number;
  streakDays: number;
  lastActiveDate: string | null;
  todayMinutes: number;
  todayWords: number;
  completedLessons: string[];
  unlockedBadges: string[];
  gameHighScores: {
    rain: number;
    sprint: number;
  };
}

export interface ThemeTokens {
  bg: string;
  surface: string;
  surface2: string;
  border: string;
  text: string;
  textMuted: string;
  chassis: string;
  chassisBorder: string;
  keycap: string;
  keycapLip: string;
  keycapText: string;
  keycapSub: string;
  keycapMod: string;
  accent: string;
  accentText: string;
  correct: string;
  error: string;
  hint: string;
}

export interface ThemePreset {
  id: string;
  name: LocalizedText;
  isDark: boolean;
  tokens: ThemeTokens;
}

export interface PromptStyleOptions {
  textColor: string;
  correctColor: string;
  errorColor: string;
  fontWeight: '400' | '500' | '600' | '700';
  textAlign: 'auto' | 'start' | 'center' | 'end';
  lineHeight: 'compact' | 'normal' | 'relaxed';
}

export interface AppPreferences {
  uiLang: LanguageCode;
  typingLang: LanguageCode;
  activeLayoutId: string;
  inputMode: InputMode;
  soundEnabled: boolean;
  soundVolume: number;
  switchType: SwitchSoundType;
  errorBeep: boolean;
  errorShake: boolean;
  speechEnabled: boolean;
  showFingerZones: boolean;
  showHandGuide: boolean;
  showTrilingualLegends: boolean;
  showPhoneticHint: boolean;
  strictRule: StrictRule;
  speedDurationSec: number;
  themeId: string;
  customTheme: ThemeTokens;
  customThemeIsDark: boolean;
  promptFontScale: number;
  legendFontScale: number;
  promptStyle: PromptStyleOptions;
}

export interface BadgeDef {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  metric: string;
}

export interface AppStoreData {
  version: number;
  profiles: Profile[];
  activeProfileId: string;
  history: TestResult[];
  keyStats: Record<string, Record<string, PerKeyTelemetry>>; // profileId -> physical code -> telemetry
  customLayouts: KeyboardLayoutDef[];
  customTexts: CustomTextSnippet[];
  preferences: AppPreferences;
}
