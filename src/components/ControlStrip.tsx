import { Volume2, VolumeX, Keyboard, Globe } from 'lucide-react';
import { TranslationDict } from '../data/i18n';
import { AppPreferences, KeyboardLayoutDef, LanguageCode, StrictRule } from '../types';

interface ControlStripProps {
  t: TranslationDict;
  preferences: AppPreferences;
  layouts: KeyboardLayoutDef[];
  onChangeUiLang: (lang: LanguageCode) => void;
  onChangeTypingLang: (lang: LanguageCode) => void;
  onChangeLayout: (layoutId: string) => void;
  onToggleInputMode: () => void;
  onChangeRule: (rule: StrictRule) => void;
  onToggleSound: () => void;
}

const LANGS: LanguageCode[] = ['ku', 'bad', 'kmr', 'ar', 'en'];
const RULES: StrictRule[] = ['standard', 'no-backspace', 'stop-on-error', 'sudden-death'];

export function ControlStrip({
  t,
  preferences,
  layouts,
  onChangeUiLang,
  onChangeTypingLang,
  onChangeLayout,
  onToggleInputMode,
  onChangeRule,
  onToggleSound,
}: ControlStripProps) {
  return (
    <div
      className="no-print border-b"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-3 py-2 sm:px-6 lg:gap-x-5 lg:px-8">
        {/* Left group: Typing language + layout selector */}
        <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-3">
          {/* Website Language Switcher */}
          <div className="flex min-w-0 max-w-full flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-medium whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
              <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.toolbar.uiLang}</span>
            </span>
            <div
              className="flex max-w-full items-center gap-0.5 overflow-x-auto rounded-lg p-0.5"
              style={{ backgroundColor: 'var(--bg)' }}
              role="group"
              aria-label={t.toolbar.uiLang}
            >
              {LANGS.map((lang) => {
                const active = preferences.uiLang === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => onChangeUiLang(lang)}
                    className="shrink-0 cursor-pointer whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-medium transition-colors sm:px-2.5 sm:text-xs"
                    style={{
                      backgroundColor: active ? 'var(--accent)' : 'transparent',
                      color: active ? 'var(--accent-text)' : 'var(--text-muted)',
                    }}
                  >
                    {lang === 'ku'
                      ? 'سۆرانی'
                      : lang === 'bad'
                        ? 'بادینی'
                        : lang === 'kmr'
                          ? 'Kurmancî'
                          : lang === 'ar'
                            ? 'عربي'
                            : 'EN'}
                  </button>
                );
              })}
            </div>
          </div>

          <span className="hidden h-4 w-px sm:inline-block" style={{ backgroundColor: 'var(--border)' }} aria-hidden="true" />

          {/* Layout Selector */}
          <label className="flex min-w-0 max-w-full items-center gap-1.5 sm:gap-2">
            <Keyboard className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
            <select
              value={preferences.activeLayoutId}
              onChange={(e) => onChangeLayout(e.target.value)}
              className="min-w-0 max-w-[180px] cursor-pointer truncate rounded-lg border px-2 py-1 text-xs font-medium focus-visible:outline-2 sm:max-w-[230px] sm:px-2.5"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
                outlineColor: 'var(--accent)',
              }}
              aria-label={t.toolbar.layout}
            >
              {layouts.map((layout) => (
                <option key={layout.id} value={layout.id}>
                  {layout.name[preferences.uiLang]}
                  {layout.isCustom ? ` (${t.tester.customBadge})` : ''}
                </option>
              ))}
            </select>
          </label>

          {/* Input Mode Toggle */}
          <button
            type="button"
            onClick={onToggleInputMode}
            title={preferences.inputMode === 'automap' ? t.toolbar.autoMapHint : t.toolbar.osHint}
            className="flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors"
            style={{
              backgroundColor: preferences.inputMode === 'automap' ? 'var(--accent-soft)' : 'var(--bg)',
              borderColor: preferences.inputMode === 'automap' ? 'var(--accent)' : 'var(--border)',
              color: preferences.inputMode === 'automap' ? 'var(--accent)' : 'var(--text)',
            }}
          >
            <span>{preferences.inputMode === 'automap' ? t.toolbar.autoMap : t.toolbar.osKeyboard}</span>
          </button>

          {/* Strictness Rule Selector */}
          <label className="flex items-center gap-1.5">
            <span className="hidden text-xs whitespace-nowrap lg:inline" style={{ color: 'var(--text-muted)' }}>
              {t.toolbar.rule}
            </span>
            <select
              value={preferences.strictRule}
              onChange={(e) => onChangeRule(e.target.value as StrictRule)}
              className="cursor-pointer rounded-lg border px-2 py-1 text-xs font-medium focus-visible:outline-2 sm:px-2.5"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
                outlineColor: 'var(--accent)',
              }}
              aria-label={t.toolbar.rule}
            >
              {RULES.map((rule) => (
                <option key={rule} value={rule}>
                  {t.rules[rule]}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Right group: Typing Language + Sound toggle */}
        <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2 sm:gap-3">
          {/* Typing Language */}
          <div className="flex min-w-0 max-w-full flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="text-xs font-medium whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
              {t.toolbar.typingLang}
            </span>
            <div
              className="flex max-w-full items-center gap-0.5 overflow-x-auto rounded-lg p-0.5"
              style={{ backgroundColor: 'var(--bg)' }}
              role="group"
              aria-label={t.toolbar.typingLang}
            >
              {LANGS.map((lang) => {
                const active = preferences.typingLang === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => onChangeTypingLang(lang)}
                    className="shrink-0 cursor-pointer whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-medium transition-colors sm:px-2.5 sm:text-xs"
                    style={{
                      backgroundColor: active ? 'var(--accent)' : 'transparent',
                      color: active ? 'var(--accent-text)' : 'var(--text-muted)',
                    }}
                  >
                    {t.langName[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          <span className="hidden h-4 w-px sm:inline-block" style={{ backgroundColor: 'var(--border)' }} aria-hidden="true" />

          <button
            type="button"
            onClick={onToggleSound}
            className="flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors"
            style={{
              backgroundColor: preferences.soundEnabled ? 'var(--correct-soft)' : 'var(--bg)',
              borderColor: preferences.soundEnabled ? 'var(--correct)' : 'var(--border)',
              color: preferences.soundEnabled ? 'var(--correct)' : 'var(--text-muted)',
            }}
            aria-label={preferences.soundEnabled ? t.toolbar.soundOn : t.toolbar.soundOff}
          >
            {preferences.soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{preferences.soundEnabled ? t.toolbar.soundOn : t.toolbar.soundOff}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
