import { useMemo, useState } from 'react';
import { Award, Flame, Trophy, Trash2 } from 'lucide-react';
import { TranslationDict } from '../data/i18n';
import { BADGE_DEFS } from '../data/content';
import {
  AppPreferences,
  KeyboardLayoutDef,
  LanguageCode,
  PerKeyTelemetry,
  Profile,
  TestResult,
} from '../types';
import { VirtualKeyboard } from './VirtualKeyboard';

interface StatsWorkspaceProps {
  t: TranslationDict;
  preferences: AppPreferences;
  layout: KeyboardLayoutDef;
  profile: Profile;
  history: TestResult[];
  keyStats: Record<string, PerKeyTelemetry>;
  onPrintCertificate: (result: TestResult) => void;
  onStartPractice: () => void;
  onResetStats: () => void;
}

export function StatsWorkspace({
  t,
  preferences,
  layout,
  profile,
  history,
  keyStats,
  onPrintCertificate,
  onStartPractice,
  onResetStats,
}: StatsWorkspaceProps) {
  const [boardFilter, setBoardFilter] = useState<'all' | LanguageCode>('all');

  const profileHistory = useMemo(
    () =>
      history
        .filter((h) => h.profileId === profile.id)
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()),
    [history, profile.id]
  );

  const bestWpm = useMemo(
    () => profileHistory.reduce((max, h) => Math.max(max, h.wpm), 0),
    [profileHistory]
  );

  const avgAccuracy = useMemo(() => {
    if (profileHistory.length === 0) return 0;
    const sum = profileHistory.reduce((acc, h) => acc + h.accuracy, 0);
    return Math.round(sum / profileHistory.length);
  }, [profileHistory]);

  const chartData = useMemo(
    () => [...profileHistory].slice(0, 14).reverse(),
    [profileHistory]
  );

  const weakestKeys = useMemo(() => {
    return Object.entries(keyStats)
      .filter(([, v]) => v.misses > 0)
      .map(([code, v]) => ({
        code,
        char: layout.keys[code]?.base || code,
        misses: v.misses,
        hits: v.hits,
        acc: Math.round((v.hits / Math.max(1, v.hits + v.misses)) * 100),
      }))
      .sort((a, b) => b.misses - a.misses)
      .slice(0, 8);
  }, [keyStats, layout]);

  const leaderboard = useMemo(() => {
    return history
      .filter((h) => (boardFilter === 'all' ? true : h.language === boardFilter))
      .sort((a, b) => b.wpm - a.wpm || b.accuracy - a.accuracy)
      .slice(0, 12);
  }, [history, boardFilter]);

  const minProgress = Math.min(100, Math.round((profile.todayMinutes / Math.max(1, profile.dailyGoalMinutes)) * 100));
  const wordProgress = Math.min(100, Math.round((profile.todayWords / Math.max(1, profile.dailyGoalWords)) * 100));

  // Build simple crisp SVG trend path
  const svgWidth = 600;
  const svgHeight = 160;
  const padX = 28;
  const padY = 20;
  const maxWpmChart = Math.max(40, ...chartData.map((d) => d.wpm));
  const xFor = (i: number) =>
    chartData.length <= 1
      ? svgWidth / 2
      : padX + (i / (chartData.length - 1)) * (svgWidth - padX * 2);
  const yForWpm = (w: number) =>
    svgHeight - padY - (w / maxWpmChart) * (svgHeight - padY * 2);
  const yForAcc = (a: number) =>
    svgHeight - padY - (a / 100) * (svgHeight - padY * 2);

  const wpmPath = chartData
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i).toFixed(1)} ${yForWpm(d.wpm).toFixed(1)}`)
    .join(' ');
  const accPath = chartData
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i).toFixed(1)} ${yForAcc(d.accuracy).toFixed(1)}`)
    .join(' ');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-xl font-bold sm:text-2xl" style={{ color: 'var(--text)' }}>
          {t.stats.heading}
        </h1>
        {profileHistory.length > 0 && (
          <button
            type="button"
            onClick={onResetStats}
            className="flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-opacity hover:opacity-80"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--error)',
            }}
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.stats.resetStats}</span>
          </button>
        )}
      </div>

      {/* Top KPI & Streak Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div
          className="rounded-2xl border p-5"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="flex items-center justify-between text-xs" style={{ color: 'var(--text-muted)' }}>
            <span>{t.stats.streak}</span>
            <Flame className="h-4 w-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
          </div>
          <div className="font-mono-num mt-2 text-3xl font-bold" style={{ color: 'var(--text)' }}>
            {profile.streakDays}{' '}
            <span className="text-sm font-normal" style={{ color: 'var(--text-muted)' }}>
              {t.stats.days}
            </span>
          </div>
        </div>

        <div
          className="rounded-2xl border p-5"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.stats.bestWpm}</div>
          <div className="font-mono-num mt-2 text-3xl font-bold" style={{ color: 'var(--accent)' }}>
            {bestWpm}
          </div>
        </div>

        <div
          className="rounded-2xl border p-5"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.stats.avgAccuracy}</div>
          <div className="font-mono-num mt-2 text-3xl font-bold" style={{ color: 'var(--correct)' }}>
            {avgAccuracy}%
          </div>
        </div>

        <div
          className="rounded-2xl border p-5"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.stats.testsCompleted}</div>
          <div className="font-mono-num mt-2 text-3xl font-bold" style={{ color: 'var(--text)' }}>
            {profileHistory.length}
          </div>
        </div>
      </div>

      {/* Daily Goal Bars + Progress Chart */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div
          className="space-y-4 rounded-2xl border p-5 lg:col-span-4"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <h2 className="font-display text-sm font-semibold" style={{ color: 'var(--text)' }}>
            {t.stats.dailyGoal}
          </h2>
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span style={{ color: 'var(--text-muted)' }}>{t.stats.minutesToday}</span>
              <span className="font-mono-num font-semibold" style={{ color: 'var(--text)' }}>
                {profile.todayMinutes.toFixed(1)} / {profile.dailyGoalMinutes}m
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--surface-2)' }}>
              <div
                className="h-full transition-all"
                style={{ width: `${minProgress}%`, backgroundColor: 'var(--accent)' }}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span style={{ color: 'var(--text-muted)' }}>{t.stats.wordsToday}</span>
              <span className="font-mono-num font-semibold" style={{ color: 'var(--text)' }}>
                {profile.todayWords} / {profile.dailyGoalWords}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--surface-2)' }}>
              <div
                className="h-full transition-all"
                style={{ width: `${wordProgress}%`, backgroundColor: 'var(--correct)' }}
              />
            </div>
          </div>

          <div className="border-t pt-3 text-xs" style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}>
            {t.stats.weakKeysList}:{' '}
            {weakestKeys.length === 0 ? (
              <span>—</span>
            ) : (
              weakestKeys.slice(0, 5).map((wk, i) => (
                <span key={wk.code}>
                  {i > 0 && ' · '}
                  <strong className="font-script text-sm" style={{ color: 'var(--error)' }}>
                    {wk.char}
                  </strong>{' '}
                  ({wk.acc}%)
                </span>
              ))
            )}
          </div>
        </div>

        <div
          className="rounded-2xl border p-5 lg:col-span-8"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-sm font-semibold" style={{ color: 'var(--text)' }}>
              {t.stats.progressChart}
            </h2>
            <div className="flex items-center gap-4 text-[11px]" style={{ color: 'var(--text-muted)' }}>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2 w-3 rounded-sm" style={{ backgroundColor: 'var(--accent)' }} />
                {t.practice.wpm}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2 w-3 rounded-sm" style={{ backgroundColor: 'var(--correct)' }} />
                {t.practice.accuracy}
              </span>
            </div>
          </div>

          {chartData.length === 0 ? (
            <div className="flex h-[160px] flex-col items-center justify-center gap-3 text-center">
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.stats.noData}</p>
              <button
                type="button"
                onClick={onStartPractice}
                className="cursor-pointer rounded-lg px-4 py-1.5 text-xs font-semibold"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-text)' }}
              >
                {t.stats.startFirstTest}
              </button>
            </div>
          ) : (
            <div dir="ltr">
            <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="h-[170px] w-full">
              {[0.25, 0.5, 0.75, 1].map((g) => (
                <line
                  key={g}
                  x1={padX}
                  x2={svgWidth - padX}
                  y1={padY + (1 - g) * (svgHeight - padY * 2)}
                  y2={padY + (1 - g) * (svgHeight - padY * 2)}
                  stroke="var(--border)"
                  strokeDasharray="3 4"
                  strokeWidth="1"
                />
              ))}
              {accPath && (
                <path
                  d={accPath}
                  fill="none"
                  stroke="var(--correct)"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  opacity="0.75"
                />
              )}
              {wpmPath && (
                <path
                  d={wpmPath}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
              )}
              {chartData.map((d, i) => (
                <circle
                  key={d.id}
                  cx={xFor(i)}
                  cy={yForWpm(d.wpm)}
                  r="3.5"
                  fill="var(--accent)"
                >
                  <title>{`${d.wpm} WPM · ${d.accuracy}%`}</title>
                </circle>
              ))}
            </svg>
            </div>
          )}
        </div>
      </div>

      {/* Weak-Key Accuracy Heatmap */}
      <section className="space-y-3">
        <div>
          <h2 className="font-display text-base font-semibold" style={{ color: 'var(--text)' }}>
            {t.stats.heatmapTitle}
          </h2>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            {t.stats.heatmapDesc}
          </p>
        </div>
        <VirtualKeyboard
          layout={layout}
          activeLayer="base"
          pressedCodes={new Set()}
          showFingerZones={false}
          showTrilingualLegends={false}
          heatmapStats={keyStats}
          compact
        />
      </section>

      {/* Achievement Badges */}
      <section className="space-y-3">
        <h2 className="font-display text-base font-semibold" style={{ color: 'var(--text)' }}>
          {t.stats.badgesTitle}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BADGE_DEFS.map((badge) => {
            const unlocked = profile.unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className="rounded-xl border p-4 transition-opacity"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: unlocked ? 'var(--accent)' : 'var(--border)',
                  opacity: unlocked ? 1 : 0.55,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-semibold" style={{ color: 'var(--text)' }}>
                    {badge.title[preferences.uiLang]}
                  </span>
                  <Trophy
                    className="h-4 w-4 shrink-0"
                    style={{ color: unlocked ? 'var(--accent)' : 'var(--text-muted)' }}
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                  {badge.description[preferences.uiLang]}
                </p>
                <div className="mt-2.5 flex items-center justify-between text-[11px]">
                  <span className="font-mono-num" style={{ color: 'var(--text-muted)' }}>
                    {badge.metric}
                  </span>
                  <span style={{ color: unlocked ? 'var(--correct)' : 'var(--text-muted)' }}>
                    {unlocked ? t.stats.unlocked : t.stats.locked}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Leaderboard & Session History */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Local Leaderboard */}
        <section
          className="overflow-x-auto rounded-2xl border lg:col-span-6"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3.5 sm:px-5 sm:py-4" style={{ borderColor: 'var(--border)' }}>
            <h2 className="font-display text-sm font-semibold" style={{ color: 'var(--text)' }}>
              {t.stats.leaderboardTitle}
            </h2>
            <div className="flex max-w-full items-center gap-0.5 overflow-x-auto rounded-lg p-0.5" style={{ backgroundColor: 'var(--bg)' }}>
              {(['all', 'ku', 'bad', 'kmr', 'ar', 'en'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setBoardFilter(f)}
                  className="shrink-0 cursor-pointer whitespace-nowrap rounded-md px-2 py-0.5 text-[11px] font-medium"
                  style={{
                    backgroundColor: boardFilter === f ? 'var(--surface-2)' : 'transparent',
                    color: boardFilter === f ? 'var(--text)' : 'var(--text-muted)',
                  }}
                >
                  {f === 'all' ? t.stats.filterAll : t.langName[f]}
                </button>
              ))}
            </div>
          </div>

          {leaderboard.length === 0 ? (
            <p className="px-5 py-8 text-center text-xs" style={{ color: 'var(--text-muted)' }}>
              {t.stats.noData}
            </p>
          ) : (
            <table className="w-full min-w-[360px] border-collapse text-xs">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}>
                  <th className="px-4 py-2.5 text-start font-semibold">{t.stats.rank}</th>
                  <th className="px-4 py-2.5 text-start font-semibold">{t.stats.player}</th>
                  <th className="px-4 py-2.5 text-end font-semibold">{t.practice.wpm}</th>
                  <th className="px-4 py-2.5 text-end font-semibold">{t.practice.accuracy}</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((row, idx) => (
                  <tr key={row.id} className="border-b last:border-b-0" style={{ borderColor: 'var(--border)' }}>
                    <td className="font-mono-num px-4 py-2.5" style={{ color: idx < 3 ? 'var(--accent)' : 'var(--text-muted)' }}>
                      #{idx + 1}
                    </td>
                    <td className="px-4 py-2.5 font-medium" style={{ color: 'var(--text)' }}>
                      {row.profileName}{' '}
                      <span className="font-normal" style={{ color: 'var(--text-muted)' }}>
                        · {t.langName[row.language]}
                      </span>
                    </td>
                    <td className="font-mono-num px-4 py-2.5 text-end font-semibold" style={{ color: 'var(--accent)' }}>
                      {row.wpm}
                    </td>
                    <td className="font-mono-num px-4 py-2.5 text-end" style={{ color: 'var(--correct)' }}>
                      {row.accuracy}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        {/* Recent History with Printable Certificates */}
        <section
          className="overflow-x-auto rounded-2xl border lg:col-span-6"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="border-b px-5 py-4" style={{ borderColor: 'var(--border)' }}>
            <h2 className="font-display text-sm font-semibold" style={{ color: 'var(--text)' }}>
              {t.stats.historyTitle}
            </h2>
          </div>

          {profileHistory.length === 0 ? (
            <p className="px-5 py-8 text-center text-xs" style={{ color: 'var(--text-muted)' }}>
              {t.stats.noData}
            </p>
          ) : (
            <table className="w-full min-w-[360px] border-collapse text-xs">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}>
                  <th className="px-4 py-2.5 text-start font-semibold">{t.stats.date}</th>
                  <th className="px-4 py-2.5 text-end font-semibold">{t.practice.wpm}</th>
                  <th className="px-4 py-2.5 text-end font-semibold">{t.practice.accuracy}</th>
                  <th className="px-4 py-2.5 text-end font-semibold">{t.stats.certificate}</th>
                </tr>
              </thead>
              <tbody>
                {profileHistory.slice(0, 10).map((row) => (
                  <tr key={row.id} className="border-b last:border-b-0" style={{ borderColor: 'var(--border)' }}>
                    <td className="px-4 py-2.5" style={{ color: 'var(--text-muted)' }}>
                      <span className="font-mono-num">
                        {new Date(row.timestamp).toLocaleDateString()}
                      </span>{' '}
                      · {t.langName[row.language]}
                    </td>
                    <td className="font-mono-num px-4 py-2.5 text-end font-semibold" style={{ color: 'var(--text)' }}>
                      {row.wpm}
                    </td>
                    <td className="font-mono-num px-4 py-2.5 text-end" style={{ color: 'var(--correct)' }}>
                      {row.accuracy}%
                    </td>
                    <td className="px-4 py-2.5 text-end">
                      <button
                        type="button"
                        onClick={() => onPrintCertificate(row)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded px-2 py-1 text-[11px] font-medium transition-opacity hover:opacity-80"
                        style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                      >
                        <Award className="h-3 w-3" aria-hidden="true" />
                        <span>{t.print}</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </div>
    </div>
  );
}
