import { Settings } from 'lucide-react';
import { TranslationDict } from '../data/i18n';
import { WorkspaceTab } from '../types';

interface TopBarProps {
  t: TranslationDict;
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
  onOpenSettings: () => void;
}

const NAV_ITEMS: WorkspaceTab[] = ['practice', 'lessons', 'tester', 'games', 'stats'];

export function TopBar({ t, activeTab, onSelectTab, onOpenSettings }: TopBarProps) {
  return (
    <header
      className="no-print sticky top-0 z-30 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg) 90%, transparent)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('practice')}
          className="font-display shrink-0 cursor-pointer whitespace-nowrap text-lg font-bold tracking-tight transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4"
          style={{ color: 'var(--text)', outlineColor: 'var(--accent)' }}
        >
          {t.brand}
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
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

        {/* Zone 3: 1 primary action */}
        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={onOpenSettings}
            className="flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
              outlineColor: 'var(--accent)',
            }}
          >
            <Settings className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.settings}</span>
          </button>
        </div>
      </div>

      {/* Compact mobile tab row */}
      <nav
        className="flex items-center gap-1 overflow-x-auto border-t px-4 py-1.5 md:hidden"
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
