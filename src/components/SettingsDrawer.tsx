import React, { useRef, useState } from 'react';
import { X, Download, Upload, UserPlus, RotateCcw } from 'lucide-react';
import { TranslationDict } from '../data/i18n';
import { DEFAULT_CUSTOM_THEME, THEME_PRESETS } from '../data/themes';
import {
  AppPreferences,
  Profile,
  SwitchSoundType,
  ThemeTokens,
} from '../types';

interface SettingsDrawerProps {
  t: TranslationDict;
  preferences: AppPreferences;
  profiles: Profile[];
  activeProfile: Profile;
  onClose: () => void;
  onUpdatePreferences: (patch: Partial<AppPreferences>) => void;
  onUpdateCustomTheme: (tokens: ThemeTokens, isDark?: boolean) => void;
  onSelectProfile: (id: string) => void;
  onCreateProfile: (name: string) => void;
  onUpdateGoals: (minutes: number, words: number) => void;
  onExportJson: () => void;
  onImportJson: (raw: string) => boolean;
}

const TOKEN_FIELDS: Array<keyof Pick<ThemeTokens, 'bg' | 'surface' | 'chassis' | 'keycap' | 'keycapText' | 'accent' | 'correct' | 'error'>> = [
  'bg',
  'surface',
  'chassis',
  'keycap',
  'keycapText',
  'accent',
  'correct',
  'error',
];

export function SettingsDrawer({
  t,
  preferences,
  profiles,
  activeProfile,
  onClose,
  onUpdatePreferences,
  onUpdateCustomTheme,
  onSelectProfile,
  onCreateProfile,
  onUpdateGoals,
  onExportJson,
  onImportJson,
}: SettingsDrawerProps) {
  const [newName, setNewName] = useState<string>('');
  const [importStatus, setImportStatus] = useState<'idle' | 'ok' | 'err'>('idle');
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const ok = onImportJson(text);
      setImportStatus(ok ? 'ok' : 'err');
    } catch {
      setImportStatus('err');
    }
    e.target.value = '';
    window.setTimeout(() => setImportStatus('idle'), 2800);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col border-s shadow-2xl"
        style={{
          backgroundColor: 'var(--bg)',
          borderColor: 'var(--border)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between border-b px-5 py-4"
          style={{ borderColor: 'var(--border)' }}
        >
          <h2 className="font-display text-base font-bold" style={{ color: 'var(--text)' }}>
            {t.settingsDrawer.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border p-1.5 transition-opacity hover:opacity-80"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)' }}
            aria-label={t.close}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 text-xs">
          {/* 1. Profile & Daily Goal */}
          <section className="space-y-3">
            <h3 className="font-display text-sm font-semibold" style={{ color: 'var(--text)' }}>
              {t.settingsDrawer.profileSection}
            </h3>

            <select
              value={activeProfile.id}
              onChange={(e) => onSelectProfile(e.target.value)}
              className="w-full cursor-pointer rounded-lg border px-3 py-2 text-xs font-medium"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
              aria-label={t.settingsDrawer.activeProfile}
            >
              {profiles.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>

            <div className="flex gap-2">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder={t.settingsDrawer.newProfileName}
                className="flex-1 rounded-lg border px-3 py-1.5 text-xs"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              />
              <button
                type="button"
                onClick={() => {
                  const trimmed = newName.trim();
                  if (!trimmed) return;
                  onCreateProfile(trimmed);
                  setNewName('');
                }}
                className="flex shrink-0 cursor-pointer items-center gap-1 rounded-lg px-3 py-1.5 font-semibold"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-text)' }}
              >
                <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.add}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <label className="space-y-1">
                <span style={{ color: 'var(--text-muted)' }}>{t.settingsDrawer.dailyGoalMin}</span>
                <input
                  type="number"
                  min={5}
                  max={180}
                  value={activeProfile.dailyGoalMinutes}
                  onChange={(e) =>
                    onUpdateGoals(Math.max(5, Number(e.target.value) || 15), activeProfile.dailyGoalWords)
                  }
                  className="font-mono-num w-full rounded-lg border px-3 py-1.5"
                  style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)' }}
                />
              </label>
              <label className="space-y-1">
                <span style={{ color: 'var(--text-muted)' }}>{t.settingsDrawer.dailyGoalWords}</span>
                <input
                  type="number"
                  min={50}
                  max={5000}
                  step={50}
                  value={activeProfile.dailyGoalWords}
                  onChange={(e) =>
                    onUpdateGoals(activeProfile.dailyGoalMinutes, Math.max(50, Number(e.target.value) || 250))
                  }
                  className="font-mono-num w-full rounded-lg border px-3 py-1.5"
                  style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)' }}
                />
              </label>
            </div>
          </section>

          <hr style={{ borderColor: 'var(--border)' }} />

          {/* 2. Themes & Custom Theme Builder */}
          <section className="space-y-3">
            <h3 className="font-display text-sm font-semibold" style={{ color: 'var(--text)' }}>
              {t.settingsDrawer.themeSection}
            </h3>

            <div className="grid grid-cols-2 gap-2">
              {THEME_PRESETS.map((preset) => {
                const active = preferences.themeId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onUpdatePreferences({ themeId: preset.id })}
                    className="flex cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2 text-start transition-colors"
                    style={{
                      backgroundColor: preset.tokens.surface,
                      borderColor: active ? preset.tokens.accent : preset.tokens.border,
                      color: preset.tokens.text,
                    }}
                  >
                    <span className="truncate font-medium">{preset.name[preferences.uiLang]}</span>
                    <span className="flex shrink-0 gap-1" aria-hidden="true">
                      <span className="h-3 w-3 rounded-full border border-black/15" style={{ backgroundColor: preset.tokens.keycap }} />
                      <span className="h-3 w-3 rounded-full" style={{ backgroundColor: preset.tokens.accent }} />
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => onUpdatePreferences({ themeId: 'custom' })}
                className="col-span-2 flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 font-semibold"
                style={{
                  backgroundColor: preferences.themeId === 'custom' ? 'var(--accent-soft)' : 'var(--surface)',
                  borderColor: preferences.themeId === 'custom' ? 'var(--accent)' : 'var(--border)',
                  color: preferences.themeId === 'custom' ? 'var(--accent)' : 'var(--text)',
                }}
              >
                <span>{t.settingsDrawer.customThemeBuilder}</span>
                <span>{t.edit}</span>
              </button>
            </div>

            {preferences.themeId === 'custom' && (
              <div
                className="space-y-3 rounded-xl border p-3.5"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <div className="flex items-center justify-between">
                  <label className="flex cursor-pointer items-center gap-2 font-medium">
                    <input
                      type="checkbox"
                      checked={preferences.customThemeIsDark}
                      onChange={(e) =>
                        onUpdateCustomTheme(preferences.customTheme, e.target.checked)
                      }
                    />
                    <span>{t.settingsDrawer.darkBase}</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => onUpdateCustomTheme({ ...DEFAULT_CUSTOM_THEME }, true)}
                    className="flex cursor-pointer items-center gap-1 text-[11px]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>{t.settingsDrawer.resetCustomTheme}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {TOKEN_FIELDS.map((key) => (
                    <label key={key} className="flex items-center justify-between gap-2">
                      <span style={{ color: 'var(--text-muted)' }}>
                        {t.settingsDrawer.themeTokens[key]}
                      </span>
                      <input
                        type="color"
                        value={preferences.customTheme[key]}
                        onChange={(e) =>
                          onUpdateCustomTheme({
                            ...preferences.customTheme,
                            [key]: e.target.value,
                          })
                        }
                        className="h-6 w-10 cursor-pointer rounded border bg-transparent"
                        style={{ borderColor: 'var(--border)' }}
                      />
                    </label>
                  ))}
                </div>
              </div>
            )}
          </section>

          <hr style={{ borderColor: 'var(--border)' }} />

          {/* 3. Font Size Controls */}
          <section className="space-y-3">
            <h3 className="font-display text-sm font-semibold" style={{ color: 'var(--text)' }}>
              {t.settingsDrawer.fontSection}
            </h3>

            <label className="block space-y-1">
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-muted)' }}>{t.settingsDrawer.promptSize}</span>
                <span className="font-mono-num">{Math.round(preferences.promptFontScale * 100)}%</span>
              </div>
              <input
                type="range"
                min={0.75}
                max={1.45}
                step={0.05}
                value={preferences.promptFontScale}
                onChange={(e) =>
                  onUpdatePreferences({ promptFontScale: Number(e.target.value) })
                }
                className="w-full cursor-pointer accent-amber-500"
              />
            </label>

            <label className="block space-y-1">
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-muted)' }}>{t.settingsDrawer.legendSize}</span>
                <span className="font-mono-num">{Math.round(preferences.legendFontScale * 100)}%</span>
              </div>
              <input
                type="range"
                min={0.8}
                max={1.3}
                step={0.05}
                value={preferences.legendFontScale}
                onChange={(e) =>
                  onUpdatePreferences({ legendFontScale: Number(e.target.value) })
                }
                className="w-full cursor-pointer accent-amber-500"
              />
            </label>
          </section>

          <hr style={{ borderColor: 'var(--border)' }} />

          {/* 4. Audio & Error Feedback */}
          <section className="space-y-3">
            <h3 className="font-display text-sm font-semibold" style={{ color: 'var(--text)' }}>
              {t.settingsDrawer.audioSection}
            </h3>

            <label className="flex cursor-pointer items-center justify-between">
              <span>{t.settingsDrawer.enableSound}</span>
              <input
                type="checkbox"
                checked={preferences.soundEnabled}
                onChange={(e) => onUpdatePreferences({ soundEnabled: e.target.checked })}
              />
            </label>

            <div className="space-y-1">
              <div style={{ color: 'var(--text-muted)' }}>{t.settingsDrawer.switchProfile}</div>
              <div className="grid grid-cols-3 gap-1">
                {(['tactile', 'clicky', 'linear'] as SwitchSoundType[]).map((sw) => (
                  <button
                    key={sw}
                    type="button"
                    onClick={() => onUpdatePreferences({ switchType: sw })}
                    className="cursor-pointer rounded-lg border py-1.5 text-[11px] font-medium"
                    style={{
                      backgroundColor: preferences.switchType === sw ? 'var(--accent-soft)' : 'var(--surface)',
                      borderColor: preferences.switchType === sw ? 'var(--accent)' : 'var(--border)',
                      color: preferences.switchType === sw ? 'var(--accent)' : 'var(--text)',
                    }}
                  >
                    {t.settingsDrawer.switches[sw]}
                  </button>
                ))}
              </div>
            </div>

            <label className="block space-y-1">
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-muted)' }}>{t.settingsDrawer.volume}</span>
                <span className="font-mono-num">{Math.round(preferences.soundVolume * 100)}%</span>
              </div>
              <input
                type="range"
                min={0.1}
                max={1}
                step={0.05}
                value={preferences.soundVolume}
                onChange={(e) => onUpdatePreferences({ soundVolume: Number(e.target.value) })}
                className="w-full cursor-pointer accent-amber-500"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between">
              <span>{t.settingsDrawer.errorBeep}</span>
              <input
                type="checkbox"
                checked={preferences.errorBeep}
                onChange={(e) => onUpdatePreferences({ errorBeep: e.target.checked })}
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between">
              <span>{t.settingsDrawer.errorShake}</span>
              <input
                type="checkbox"
                checked={preferences.errorShake}
                onChange={(e) => onUpdatePreferences({ errorShake: e.target.checked })}
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between">
              <span>{t.settingsDrawer.speechPronunciation}</span>
              <input
                type="checkbox"
                checked={preferences.speechEnabled}
                onChange={(e) => onUpdatePreferences({ speechEnabled: e.target.checked })}
              />
            </label>
          </section>

          <hr style={{ borderColor: 'var(--border)' }} />

          {/* 5. Keyboard Aids */}
          <section className="space-y-3">
            <h3 className="font-display text-sm font-semibold" style={{ color: 'var(--text)' }}>
              {t.settingsDrawer.keyboardAids}
            </h3>

            <label className="flex cursor-pointer items-center justify-between">
              <span>{t.settingsDrawer.fingerZones}</span>
              <input
                type="checkbox"
                checked={preferences.showFingerZones}
                onChange={(e) => onUpdatePreferences({ showFingerZones: e.target.checked })}
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between">
              <span>{t.settingsDrawer.handGuide}</span>
              <input
                type="checkbox"
                checked={preferences.showHandGuide}
                onChange={(e) => onUpdatePreferences({ showHandGuide: e.target.checked })}
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between">
              <span>{t.settingsDrawer.trilingualLegends}</span>
              <input
                type="checkbox"
                checked={preferences.showTrilingualLegends}
                onChange={(e) => onUpdatePreferences({ showTrilingualLegends: e.target.checked })}
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between">
              <span>{t.settingsDrawer.phoneticHint}</span>
              <input
                type="checkbox"
                checked={preferences.showPhoneticHint}
                onChange={(e) => onUpdatePreferences({ showPhoneticHint: e.target.checked })}
              />
            </label>
          </section>

          <hr style={{ borderColor: 'var(--border)' }} />

          {/* 6. Backup & Portability */}
          <section className="space-y-3 pb-4">
            <h3 className="font-display text-sm font-semibold" style={{ color: 'var(--text)' }}>
              {t.settingsDrawer.backupSection}
            </h3>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onExportJson}
                className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 py-2 font-semibold"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.settingsDrawer.exportJson}</span>
              </button>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 py-2 font-semibold"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.settingsDrawer.importJson}</span>
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            {importStatus !== 'idle' && (
              <p
                className="text-center font-medium"
                style={{ color: importStatus === 'ok' ? 'var(--correct)' : 'var(--error)' }}
              >
                {importStatus === 'ok'
                  ? t.settingsDrawer.importSuccess
                  : t.settingsDrawer.importError}
              </p>
            )}
          </section>
        </div>
      </aside>
    </div>
  );
}
