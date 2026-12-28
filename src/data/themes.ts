import { ThemePreset, ThemeTokens } from '../types';

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'obsidian-tactile',
    name: {
      ku: 'ئۆبسیدیان تاریک',
      bad: 'ئۆبسیدیان تاری',
      kmr: 'Obsîdyan Tarî',
      ar: 'أوبسيديان داكن',
      en: 'Obsidian Tactile',
    },
    isDark: true,
    tokens: {
      bg: '#0e1116',
      surface: '#151a22',
      surface2: '#1c232e',
      border: '#27303f',
      text: '#f1f4f9',
      textMuted: '#8b95a7',
      chassis: '#11161e',
      chassisBorder: '#283242',
      keycap: '#202733',
      keycapLip: '#0b0e13',
      keycapText: '#eef2f7',
      keycapSub: '#7f8a9d',
      keycapMod: '#181f2a',
      accent: '#e5a03e',
      accentText: '#0e1116',
      correct: '#2fbf71',
      error: '#e85d5d',
      hint: '#4da3ff',
    },
  },
  {
    id: 'brass-slate',
    name: {
      ku: 'مس و سلێت',
      bad: 'سفر و سلێت',
      kmr: 'Sifir û Sîlet',
      ar: 'نحاس وأردواز',
      en: 'Brass Slate',
    },
    isDark: true,
    tokens: {
      bg: '#101620',
      surface: '#16202e',
      surface2: '#1e2a3c',
      border: '#2a394f',
      text: '#f3f1ea',
      textMuted: '#94a2b8',
      chassis: '#0c121a',
      chassisBorder: '#2f4058',
      keycap: '#233146',
      keycapLip: '#090e15',
      keycapText: '#f4f1e6',
      keycapSub: '#8c9cb3',
      keycapMod: '#1a2535',
      accent: '#d4af5f',
      accentText: '#101620',
      correct: '#3dc287',
      error: '#ea6c63',
      hint: '#6bb3ff',
    },
  },
  {
    id: 'forest-matcha',
    name: {
      ku: 'سەوزەی ماتچا',
      bad: 'کەسکێ ماتچا',
      kmr: 'Keskê Matça',
      ar: 'غابة ماتشا',
      en: 'Forest Matcha',
    },
    isDark: true,
    tokens: {
      bg: '#0f1512',
      surface: '#161e1a',
      surface2: '#1d2822',
      border: '#2a3a31',
      text: '#edf3ef',
      textMuted: '#8ca195',
      chassis: '#111814',
      chassisBorder: '#2b3d33',
      keycap: '#222e27',
      keycapLip: '#0a0f0c',
      keycapText: '#edf3ef',
      keycapSub: '#83988b',
      keycapMod: '#19231d',
      accent: '#6cc07e',
      accentText: '#0d140f',
      correct: '#5fd48e',
      error: '#e56f67',
      hint: '#5ab4e6',
    },
  },
  {
    id: 'nordic-pbt',
    name: {
      ku: 'نۆردیک ڕووناک',
      bad: 'نۆردیک ڕۆن',
      kmr: 'Nordîk Ronî',
      ar: 'نورديك فاتح',
      en: 'Nordic PBT',
    },
    isDark: false,
    tokens: {
      bg: '#f2f4f7',
      surface: '#ffffff',
      surface2: '#e8edf3',
      border: '#bcc6d4',
      text: '#0b0f17',
      textMuted: '#2d3748',
      chassis: '#dce2eb',
      chassisBorder: '#b8c3d1',
      keycap: '#ffffff',
      keycapLip: '#a9b5c7',
      keycapText: '#0b0f17',
      keycapSub: '#334155',
      keycapMod: '#e4eaf2',
      accent: '#0f5484',
      accentText: '#ffffff',
      correct: '#0e6f3d',
      error: '#a82020',
      hint: '#1455a8',
    },
  },
  {
    id: 'sandstone-paper',
    name: {
      ku: 'کاغەزی بەردەڕەنگ',
      bad: 'کاغەزێ بەرێ',
      kmr: 'Kaxezê Kevirî',
      ar: 'ورق حجري دافئ',
      en: 'Sandstone Paper',
    },
    isDark: false,
    tokens: {
      bg: '#f4efe6',
      surface: '#fffdfa',
      surface2: '#eae1d2',
      border: '#c4b49a',
      text: '#17120c',
      textMuted: '#3f3428',
      chassis: '#e0d5c3',
      chassisBorder: '#beaf95',
      keycap: '#fffdf9',
      keycapLip: '#b0a087',
      keycapText: '#17120c',
      keycapSub: '#4a3e30',
      keycapMod: '#e9e0d0',
      accent: '#7d4219',
      accentText: '#ffffff',
      correct: '#19613b',
      error: '#99241d',
      hint: '#1d5488',
    },
  },
  {
    id: 'monochrome-key',
    name: {
      ku: 'ڕەش و سپی ورد',
      bad: 'ڕەش و سپی',
      kmr: 'Reş û Spî',
      ar: 'أحادي التباين',
      en: 'Monochrome Key',
    },
    isDark: true,
    tokens: {
      bg: '#09090b',
      surface: '#121215',
      surface2: '#1a1a1f',
      border: '#2d2d35',
      text: '#fafafa',
      textMuted: '#9999a6',
      chassis: '#0c0c0f',
      chassisBorder: '#32323b',
      keycap: '#1d1d22',
      keycapLip: '#050507',
      keycapText: '#ffffff',
      keycapSub: '#8e8e9c',
      keycapMod: '#151519',
      accent: '#f5f5f5',
      accentText: '#09090b',
      correct: '#4ade80',
      error: '#f87171',
      hint: '#60a5fa',
    },
  },
];

export const DEFAULT_CUSTOM_THEME: ThemeTokens = {
  ...THEME_PRESETS[0].tokens,
};

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return `rgba(229, 160, 62, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if ([r, g, b].some((n) => Number.isNaN(n))) return `rgba(229, 160, 62, ${alpha})`;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function resolveTheme(
  themeId: string,
  customTheme: ThemeTokens,
  customThemeIsDark: boolean
): { tokens: ThemeTokens; isDark: boolean } {
  if (themeId === 'custom') {
    return { tokens: customTheme, isDark: customThemeIsDark };
  }
  const preset =
    THEME_PRESETS.find((t) => t.id === themeId) ??
    THEME_PRESETS.find((t) => t.id === 'nordic-pbt') ??
    THEME_PRESETS[0];
  return { tokens: preset.tokens, isDark: preset.isDark };
}

export function applyThemeToDocument(
  tokens: ThemeTokens,
  isDark: boolean,
  promptFontScale: number,
  legendFontScale: number
): void {
  const root = document.documentElement;
  if (isDark) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  root.style.setProperty('--bg', tokens.bg);
  root.style.setProperty('--surface', tokens.surface);
  root.style.setProperty('--surface-2', tokens.surface2);
  root.style.setProperty('--border', tokens.border);
  root.style.setProperty('--text', tokens.text);
  root.style.setProperty('--text-muted', tokens.textMuted);
  root.style.setProperty('--chassis', tokens.chassis);
  root.style.setProperty('--chassis-border', tokens.chassisBorder);
  root.style.setProperty('--keycap', tokens.keycap);
  root.style.setProperty('--keycap-lip', tokens.keycapLip);
  root.style.setProperty('--keycap-text', tokens.keycapText);
  root.style.setProperty('--keycap-sub', tokens.keycapSub);
  root.style.setProperty('--keycap-mod', tokens.keycapMod);
  root.style.setProperty('--accent', tokens.accent);
  root.style.setProperty('--accent-soft', hexToRgba(tokens.accent, isDark ? 0.16 : 0.12));
  root.style.setProperty('--accent-text', tokens.accentText);
  root.style.setProperty('--correct', tokens.correct);
  root.style.setProperty('--correct-soft', hexToRgba(tokens.correct, isDark ? 0.16 : 0.12));
  root.style.setProperty('--error', tokens.error);
  root.style.setProperty('--error-soft', hexToRgba(tokens.error, isDark ? 0.18 : 0.12));
  root.style.setProperty('--hint', tokens.hint);
  root.style.setProperty('--hint-soft', hexToRgba(tokens.hint, isDark ? 0.18 : 0.12));
  root.style.setProperty('--prompt-scale', String(promptFontScale));
  root.style.setProperty('--legend-scale', String(legendFontScale));
}
