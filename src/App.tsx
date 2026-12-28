import { useCallback, useEffect, useMemo, useState } from 'react';
import { I18N } from './data/i18n';
import {
  getAllLayouts,
  getDefaultLayoutForLanguage,
  getLayoutById,
} from './data/layouts';
import { applyThemeToDocument, resolveTheme } from './data/themes';
import {
  AppPreferences,
  AppStoreData,
  KeyboardLayoutDef,
  LanguageCode,
  TestResult,
  ThemeTokens,
  WorkspaceTab,
} from './types';
import {
  createDefaultProfile,
  loadStore,
  saveStore,
} from './utils/storage';
import { evaluateUnlockedBadges, updateProfileStreak } from './utils/typing';
import { TopBar } from './components/TopBar';
import { ControlStrip } from './components/ControlStrip';
import { PracticeWorkspace } from './components/PracticeWorkspace';
import { LessonsWorkspace } from './components/LessonsWorkspace';
import { TesterWorkspace } from './components/TesterWorkspace';
import { GamesWorkspace } from './components/GamesWorkspace';
import { StatsWorkspace } from './components/StatsWorkspace';
import { SettingsDrawer } from './components/SettingsDrawer';
import { CertificateModal } from './components/CertificateModal';

export default function App() {
  const [store, setStore] = useState<AppStoreData>(() => loadStore());
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('practice');
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [certResult, setCertResult] = useState<TestResult | null>(null);
  const [lastDarkThemeId, setLastDarkThemeId] = useState<string>('obsidian-tactile');
  const [lastLightThemeId, setLastLightThemeId] = useState<string>('nordic-pbt');

  const preferences = store.preferences;
  const t = I18N[preferences.uiLang];

  const resolvedTheme = useMemo(
    () =>
      resolveTheme(
        preferences.themeId,
        preferences.customTheme,
        preferences.customThemeIsDark
      ),
    [preferences.themeId, preferences.customTheme, preferences.customThemeIsDark]
  );

  const allLayouts = useMemo(
    () => getAllLayouts(store.customLayouts),
    [store.customLayouts]
  );

  const activeLayout = useMemo(
    () => getLayoutById(preferences.activeLayoutId, store.customLayouts),
    [preferences.activeLayoutId, store.customLayouts]
  );

  const activeProfile = useMemo(
    () => store.profiles.find((p) => p.id === store.activeProfileId) ?? store.profiles[0],
    [store.profiles, store.activeProfileId]
  );

  const activeKeyStats = useMemo(
    () => store.keyStats[activeProfile.id] ?? {},
    [store.keyStats, activeProfile.id]
  );

  // Persist to localStorage on every update
  useEffect(() => {
    saveStore(store);
  }, [store]);

  // Apply UI language & direction (RTL for Sorani, Badini & Arabic; LTR for Kurmanji & English)
  useEffect(() => {
    const html = document.documentElement;
    html.lang =
      preferences.uiLang === 'ku'
        ? 'ckb'
        : preferences.uiLang === 'bad'
          ? 'kmr-Arab'
          : preferences.uiLang === 'kmr'
            ? 'ku'
            : preferences.uiLang;
    html.dir = preferences.uiLang === 'en' || preferences.uiLang === 'kmr' ? 'ltr' : 'rtl';
  }, [preferences.uiLang]);

  // Apply active theme CSS tokens & font scales
  useEffect(() => {
    applyThemeToDocument(
      resolvedTheme.tokens,
      resolvedTheme.isDark,
      preferences.promptFontScale,
      preferences.legendFontScale
    );
    if (preferences.themeId !== 'custom') {
      if (resolvedTheme.isDark) {
        setLastDarkThemeId(preferences.themeId);
      } else {
        setLastLightThemeId(preferences.themeId);
      }
    }
  }, [
    resolvedTheme,
    preferences.themeId,
    preferences.promptFontScale,
    preferences.legendFontScale,
  ]);

  const updatePreferences = useCallback((patch: Partial<AppPreferences>) => {
    setStore((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, ...patch },
    }));
  }, []);

  const handleToggleThemeMode = useCallback(() => {
    updatePreferences({
      themeId: resolvedTheme.isDark ? lastLightThemeId : lastDarkThemeId,
    });
  }, [resolvedTheme.isDark, lastLightThemeId, lastDarkThemeId, updatePreferences]);

  const handleChangeTypingLang = useCallback((lang: LanguageCode) => {
    setStore((prev) => {
      const nextLayoutId = getDefaultLayoutForLanguage(lang);
      return {
        ...prev,
        preferences: {
          ...prev.preferences,
          typingLang: lang,
          activeLayoutId: nextLayoutId,
        },
      };
    });
  }, []);

  const handleChangeLayout = useCallback((layoutId: string) => {
    setStore((prev) => {
      const found = getLayoutById(layoutId, prev.customLayouts);
      return {
        ...prev,
        preferences: {
          ...prev.preferences,
          activeLayoutId: found.id,
          typingLang: found.language,
        },
      };
    });
  }, []);

  const handleRecordResult = useCallback((result: TestResult, passedLesson = false) => {
    setStore((prev) => {
      const nextHistory = [result, ...prev.history].slice(0, 300);

      // Merge per-key telemetry for weak-key heatmap
      const prevProfileKeys = prev.keyStats[result.profileId] ?? {};
      const nextProfileKeys = { ...prevProfileKeys };
      for (const [code, delta] of Object.entries(result.perKey)) {
        const cur = nextProfileKeys[code] ?? { hits: 0, misses: 0, totalLatencyMs: 0 };
        nextProfileKeys[code] = {
          hits: cur.hits + delta.hits,
          misses: cur.misses + delta.misses,
          totalLatencyMs: cur.totalLatencyMs,
        };
      }

      const wordsAdded = Math.max(1, Math.round(result.charCount / 5));
      const minutesAdded = Math.max(0.1, result.durationSec / 60);

      const nextProfiles = prev.profiles.map((p) => {
        if (p.id !== result.profileId) return p;
        let updated = updateProfileStreak(p, minutesAdded, wordsAdded);
        if (passedLesson && result.lessonId && !updated.completedLessons.includes(result.lessonId)) {
          updated = {
            ...updated,
            completedLessons: [...updated.completedLessons, result.lessonId],
          };
        }
        updated = {
          ...updated,
          unlockedBadges: evaluateUnlockedBadges(updated, nextHistory),
        };
        return updated;
      });

      return {
        ...prev,
        profiles: nextProfiles,
        history: nextHistory,
        keyStats: {
          ...prev.keyStats,
          [result.profileId]: nextProfileKeys,
        },
      };
    });
  }, []);

  const handleGameOver = useCallback((game: 'rain' | 'sprint', score: number) => {
    setStore((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) => {
        if (p.id !== prev.activeProfileId) return p;
        const currentBest = p.gameHighScores[game];
        const nextBest = Math.max(currentBest, score);
        const updated = updateProfileStreak(p, 0.75, Math.round(score / 8));
        return {
          ...updated,
          gameHighScores: {
            ...updated.gameHighScores,
            [game]: nextBest,
          },
        };
      }),
    }));
  }, []);

  const handleSaveCustomText = useCallback((title: string, text: string) => {
    setStore((prev) => ({
      ...prev,
      customTexts: [
        {
          id: `txt-${Date.now()}`,
          title,
          language: prev.preferences.typingLang,
          text,
          createdAt: new Date().toISOString(),
        },
        ...prev.customTexts,
      ],
    }));
  }, []);

  const handleDeleteCustomText = useCallback((id: string) => {
    setStore((prev) => ({
      ...prev,
      customTexts: prev.customTexts.filter((c) => c.id !== id),
    }));
  }, []);

  const handleCreateCustomLayout = useCallback((name: string, baseLayout: KeyboardLayoutDef) => {
    const newLayout: KeyboardLayoutDef = {
      id: `custom-${Date.now()}`,
      language: baseLayout.language,
      direction: baseLayout.direction,
      name: { ku: name, bad: name, kmr: name, ar: name, en: name },
      description: {
        ku: 'نەخشەی تایبەتی بەکارهێنەر',
        bad: 'نەخشێ تایبەت یێ بکارهێنەری',
        kmr: 'Nexşeya klavyeyê ya taybet',
        ar: 'تخطيط مخصص من المستخدم',
        en: 'User-customized keyboard mapping',
      },
      keys: JSON.parse(JSON.stringify(baseLayout.keys)) as KeyboardLayoutDef['keys'],
      isCustom: true,
    };
    setStore((prev) => ({
      ...prev,
      customLayouts: [...prev.customLayouts, newLayout],
      preferences: {
        ...prev.preferences,
        activeLayoutId: newLayout.id,
      },
    }));
  }, []);

  const handleUpdateCustomLayout = useCallback((updated: KeyboardLayoutDef) => {
    setStore((prev) => ({
      ...prev,
      customLayouts: prev.customLayouts.map((l) => (l.id === updated.id ? updated : l)),
    }));
  }, []);

  const handleDeleteCustomLayout = useCallback((id: string) => {
    setStore((prev) => {
      const remaining = prev.customLayouts.filter((l) => l.id !== id);
      const fallbackId = getDefaultLayoutForLanguage(prev.preferences.typingLang);
      return {
        ...prev,
        customLayouts: remaining,
        preferences: {
          ...prev.preferences,
          activeLayoutId: prev.preferences.activeLayoutId === id ? fallbackId : prev.preferences.activeLayoutId,
        },
      };
    });
  }, []);

  const handleCreateProfile = useCallback((name: string) => {
    const profile = createDefaultProfile(name);
    setStore((prev) => ({
      ...prev,
      profiles: [...prev.profiles, profile],
      activeProfileId: profile.id,
      keyStats: {
        ...prev.keyStats,
        [profile.id]: {},
      },
    }));
  }, []);

  const handleUpdateGoals = useCallback((dailyGoalMinutes: number, dailyGoalWords: number) => {
    setStore((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) =>
        p.id === prev.activeProfileId
          ? { ...p, dailyGoalMinutes, dailyGoalWords }
          : p
      ),
    }));
  }, []);

  const handleResetStats = useCallback(() => {
    setStore((prev) => ({
      ...prev,
      history: prev.history.filter((h) => h.profileId !== prev.activeProfileId),
      keyStats: {
        ...prev.keyStats,
        [prev.activeProfileId]: {},
      },
      profiles: prev.profiles.map((p) =>
        p.id === prev.activeProfileId
          ? {
              ...p,
              streakDays: 0,
              todayMinutes: 0,
              todayWords: 0,
              unlockedBadges: [],
              completedLessons: [],
            }
          : p
      ),
    }));
  }, []);

  const handleUpdateCustomTheme = useCallback((tokens: ThemeTokens, isDark?: boolean) => {
    setStore((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        themeId: 'custom',
        customTheme: tokens,
        customThemeIsDark: isDark ?? prev.preferences.customThemeIsDark,
      },
    }));
  }, []);

  const certLayout = certResult
    ? getLayoutById(certResult.layoutId, store.customLayouts)
    : activeLayout;

  return (
    <div className="flex min-h-screen flex-col" style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}>
      <TopBar
        t={t}
        activeTab={activeTab}
        isDark={resolvedTheme.isDark}
        onSelectTab={setActiveTab}
        onToggleThemeMode={handleToggleThemeMode}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <ControlStrip
        t={t}
        preferences={preferences}
        layouts={allLayouts}
        onChangeUiLang={(uiLang) => updatePreferences({ uiLang })}
        onChangeTypingLang={handleChangeTypingLang}
        onChangeLayout={handleChangeLayout}
        onToggleInputMode={() =>
          updatePreferences({
            inputMode: preferences.inputMode === 'automap' ? 'native' : 'automap',
          })
        }
        onChangeRule={(strictRule) => updatePreferences({ strictRule })}
        onToggleSound={() => updatePreferences({ soundEnabled: !preferences.soundEnabled })}
      />

      <main className="no-print mx-auto w-full max-w-[1360px] flex-1 px-3 py-3 sm:px-6 sm:py-4 lg:px-8">
        {activeTab === 'practice' && (
          <PracticeWorkspace
            t={t}
            preferences={preferences}
            layout={activeLayout}
            profileId={activeProfile.id}
            profileName={activeProfile.name}
            customTexts={store.customTexts}
            onChangeDuration={(sec) => updatePreferences({ speedDurationSec: sec })}
            onUpdatePreferences={updatePreferences}
            onSaveCustomText={handleSaveCustomText}
            onDeleteCustomText={handleDeleteCustomText}
            onCompleteTest={(res) => handleRecordResult(res, false)}
            onPrintCertificate={(res) => setCertResult(res)}
          />
        )}

        {activeTab === 'lessons' && (
          <LessonsWorkspace
            t={t}
            preferences={preferences}
            layout={activeLayout}
            profileId={activeProfile.id}
            profileName={activeProfile.name}
            completedLessons={activeProfile.completedLessons}
            onUpdatePreferences={updatePreferences}
            onCompleteLesson={(res, passed) => handleRecordResult(res, passed)}
            onPrintCertificate={(res) => setCertResult(res)}
          />
        )}

        {activeTab === 'tester' && (
          <TesterWorkspace
            t={t}
            preferences={preferences}
            layout={activeLayout}
            onCreateCustomLayout={handleCreateCustomLayout}
            onUpdateCustomLayout={handleUpdateCustomLayout}
            onDeleteCustomLayout={handleDeleteCustomLayout}
          />
        )}

        {activeTab === 'games' && (
          <GamesWorkspace
            t={t}
            preferences={preferences}
            layout={activeLayout}
            highScores={activeProfile.gameHighScores}
            onGameOver={handleGameOver}
          />
        )}

        {activeTab === 'stats' && (
          <StatsWorkspace
            t={t}
            preferences={preferences}
            layout={activeLayout}
            profile={activeProfile}
            history={store.history}
            keyStats={activeKeyStats}
            onPrintCertificate={(res) => setCertResult(res)}
            onStartPractice={() => setActiveTab('practice')}
            onResetStats={handleResetStats}
          />
        )}
      </main>

      {/* Quiet minimal footer */}
      <footer
        className="no-print border-t px-5 py-3 text-center text-xs sm:px-8"
        style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
      >
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <span>{t.brand}</span>
          <span aria-hidden="true">·</span>
          <span>{activeLayout.name[preferences.uiLang]}</span>
          <span aria-hidden="true">·</span>
          <span>{activeProfile.name}</span>
          <span aria-hidden="true">·</span>
          <span dir="rtl" className="font-medium" style={{ color: 'var(--text)' }}>
            گەشەی پێدراوە لەلایەن{' '}
            <span className="font-semibold" style={{ color: 'var(--accent)' }}>
              ئەندازیار کەیفی
            </span>
          </span>
        </div>
      </footer>

      {settingsOpen && (
        <SettingsDrawer
          t={t}
          preferences={preferences}
          profiles={store.profiles}
          activeProfile={activeProfile}
          onClose={() => setSettingsOpen(false)}
          onUpdatePreferences={updatePreferences}
          onUpdateCustomTheme={handleUpdateCustomTheme}
          onSelectProfile={(id) => setStore((prev) => ({ ...prev, activeProfileId: id }))}
          onCreateProfile={handleCreateProfile}
          onUpdateGoals={handleUpdateGoals}
        />
      )}

      {certResult && (
        <CertificateModal
          t={t}
          uiLang={preferences.uiLang}
          result={certResult}
          layout={certLayout}
          onClose={() => setCertResult(null)}
        />
      )}
    </div>
  );
}
