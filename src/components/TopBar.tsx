import { Moon, Settings, Sun } from 'lucide-react';
import { TranslationDict } from '../data/i18n';
import { WorkspaceTab } from '../types';

interface TopBarProps {
  t: TranslationDict;
  activeTab: WorkspaceTab;
  isDark: boolean;
  onSelectTab: (tab: WorkspaceTab) => void;
  onToggleThemeMode: () => void;
  onOpenSettings: () => void;
}

const NAV_ITEMS: WorkspaceTab[] = ['practice', 'lessons', 'tester', 'games', 'stats'];

export function TopBar({
  t,
  activeTab,
  isDark,
  onSelectTab,
  onToggleThemeMode,
  onOpenSettings,
}: TopBarProps) {
  return (
    <header
      className="no-print sticky top-0 z-30 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg) 90%, transparent)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto flex min-h-14 max-w-[1360px] items-center justify-between gap-2 px-3 py-2 sm:min-h-16 sm:gap-4 sm:px-6 lg:gap-6 lg:px-8">
        {/* Zone 1: Brand Wordmark & Developer Credit */}
        <button
          type="button"
          onClick={() => onSelectTab('practice')}
          className="font-display flex min-w-0 shrink cursor-pointer flex-col items-start gap-0.5 text-start transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 xl:flex-row xl:items-baseline xl:gap-2"
          style={{ color: 'var(--text)', outlineColor: 'var(--accent)' }}
        >
          <span className="truncate whitespace-nowrap text-base font-bold tracking-tight sm:text-lg">
            {t.brand}
          </span>
          <span
            dir="rtl"
            className="max-w-[200px] truncate text-[10px] font-medium leading-tight sm:max-w-none sm:text-[11px]"
            style={{ color: 'var(--text-muted)' }}
          >
            (گەشەی پێدراوە لەلایەن{' '}
            <span style={{ color: 'var(--accent)' }}>ئەندازیار کەیفی</span>)
          </span>
        </button>

        {/* Zone 2: 5 concise single-line text nav links (desktop/laptop) */}
        <nav className="hidden items-center gap-5 lg:flex xl:gap-6" aria-label="Primary navigation">
          {NAV_ITEMS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onSelectTab(tab)}
                className="relative shrink-0 cursor-pointer whitespace-nowrap py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
                style={{
                  color: isActive ? 'var(--text)' : 'var(--text-muted)',
                  outlineColor: 'var(--accent)',
                }}
              >
                {t.nav[tab]}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Quick theme toggle & settings */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onToggleThemeMode}
            title={isDark ? t.switchToLight : t.switchToDark}
            aria-label={isDark ? t.switchToLight : t.switchToDark}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
              outlineColor: 'var(--accent)',
            }}
          >
            {isDark ? (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label={t.settings}
            className="flex h-8 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 text-xs font-semibold transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 sm:gap-2 sm:px-3.5"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
              outlineColor: 'var(--accent)',
            }}
          >
            <Settings className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{t.settings}</span>
          </button>
        </div>
      </div>

      {/* Compact mobile & tablet tab row */}
      <nav
        className="flex items-center gap-1 overflow-x-auto border-t px-3 py-1.5 sm:px-6 lg:hidden"
        style={{ borderColor: 'var(--border)' }}
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => onSelectTab(tab)}
              className="shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors"
              style={{
                backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                color: isActive ? 'var(--accent)' : 'var(--text-muted)',
              }}
            >
              {t.nav[tab]}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
