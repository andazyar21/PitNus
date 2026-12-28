import React, { useEffect, useMemo, useState } from 'react';
import { Trash2, Play, Plus } from 'lucide-react';
import { TranslationDict } from '../data/i18n';
import { getPassagesByMode } from '../data/content';
import { GeneratedTextResult, generateUniqueText } from '../data/infiniteTexts';
import {
  AppPreferences,
  CustomTextSnippet,
  KeyboardLayoutDef,
  PracticeMode,
  TestResult,
} from '../types';
import { TypingSession } from './TypingSession';

interface PracticeWorkspaceProps {
  t: TranslationDict;
  preferences: AppPreferences;
  layout: KeyboardLayoutDef;
  profileId: string;
  profileName: string;
  customTexts: CustomTextSnippet[];
  onChangeDuration: (sec: number) => void;
  onUpdatePreferences?: (patch: Partial<AppPreferences>) => void;
  onSaveCustomText: (title: string, text: string) => void;
  onDeleteCustomText: (id: string) => void;
  onCompleteTest: (result: TestResult) => void;
  onPrintCertificate: (result: TestResult) => void;
}

const MODES: PracticeMode[] = ['speed', 'words', 'sentences', 'poetry', 'custom'];
const DURATIONS = [10, 15, 30, 45, 60, 90, 120, 180, 300];

export function PracticeWorkspace({
  t,
  preferences,
  layout,
  profileId,
  profileName,
  customTexts,
  onChangeDuration,
  onUpdatePreferences,
  onSaveCustomText,
  onDeleteCustomText,
  onCompleteTest,
  onPrintCertificate,
}: PracticeWorkspaceProps) {
  const [mode, setMode] = useState<PracticeMode>('speed');
  const [passageIndex, setPassageIndex] = useState<number>(0);
  const [generatedPassage, setGeneratedPassage] = useState<GeneratedTextResult | null>(null);
  const [generatedCount, setGeneratedCount] = useState<number>(0);
  const [draftTitle, setDraftTitle] = useState<string>('');
  const [draftText, setDraftText] = useState<string>('');
  const [activeCustomText, setActiveCustomText] = useState<string>('');
  const [activeCustomTitle, setActiveCustomTitle] = useState<string>('');
  const [customSecondsInput, setCustomSecondsInput] = useState<string>(
    preferences.speedDurationSec > 0 && !DURATIONS.includes(preferences.speedDurationSec)
      ? String(preferences.speedDurationSec)
      : ''
  );

  const handleApplyCustomDuration = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const parsed = Math.round(Number(customSecondsInput));
    if (!Number.isFinite(parsed) || parsed <= 0) return;
    const clamped = Math.max(5, Math.min(3600, parsed));
    setCustomSecondsInput(String(clamped));
    onChangeDuration(clamped);
  };

  const isCustomDurationActive =
    preferences.speedDurationSec > 0 && !DURATIONS.includes(preferences.speedDurationSec);

  const availablePassages = useMemo(() => {
    if (mode === 'speed') {
      return [
        ...getPassagesByMode(layout.language, 'sentences'),
        ...getPassagesByMode(layout.language, 'words'),
      ];
    }
    if (mode === 'custom') return [];
    return getPassagesByMode(layout.language, mode);
  }, [layout.language, mode]);

  useEffect(() => {
    setGeneratedPassage(null);
    setPassageIndex(0);
  }, [layout.language]);

  const currentPassage = availablePassages.length > 0
    ? availablePassages[passageIndex % availablePassages.length]
    : null;

  const targetText =
    mode === 'custom'
      ? activeCustomText || draftText.trim()
      : generatedPassage?.text ?? currentPassage?.text ?? '';

  const titleLabel =
    mode === 'custom'
      ? activeCustomTitle || t.practice.modes.custom
      : generatedPassage?.label ?? currentPassage?.title[preferences.uiLang] ?? t.practice.modes[mode];

  const subtitleLabel =
    mode !== 'custom' && !generatedPassage && currentPassage?.author
      ? `${t.practice.byAuthor} ${currentPassage.author[preferences.uiLang]}`
      : undefined;

  const handleNextText = () => {
    if (mode === 'custom') return;
    const nextSeq = generatedCount + 1;
    const existingTexts = [
      ...availablePassages.map((p) => p.text),
      ...(generatedPassage ? [generatedPassage.text] : []),
    ];
    const next = generateUniqueText(layout.language, mode, existingTexts, nextSeq);
    setGeneratedCount(nextSeq);
    setGeneratedPassage(next);
  };

  const handleSaveSnippet = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftText.trim().replace(/\s+/g, ' ');
    if (!cleaned) return;
    const title = draftTitle.trim() || `${t.practice.modes.custom} ${customTexts.length + 1}`;
    onSaveCustomText(title, cleaned);
    setActiveCustomText(cleaned);
    setActiveCustomTitle(title);
    setDraftTitle('');
  };

  const relevantCustomTexts = customTexts;

  return (
    <div className="space-y-3">
      {/* Mode Selector & Duration Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-4">
        <div
          className="flex max-w-full items-center gap-1 overflow-x-auto rounded-xl p-1"
          style={{ backgroundColor: 'var(--surface)' }}
          role="tablist"
        >
          {MODES.map((m) => {
            const active = mode === m;
            return (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setMode(m);
                  setPassageIndex(0);
                  setGeneratedPassage(null);
                }}
                className="shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors sm:px-3.5 sm:text-xs"
                style={{
                  backgroundColor: active ? 'var(--accent)' : 'transparent',
                  color: active ? 'var(--accent-text)' : 'var(--text-muted)',
                }}
              >
                {t.practice.modes[m]}
              </button>
            );
          })}
        </div>

        {/* Speed Test Duration Picker */}
        {mode === 'speed' && (
          <div className="flex max-w-full flex-wrap items-center gap-1.5 text-xs sm:gap-2">
            <span className="whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
              {t.practice.duration}:
            </span>
            <div
              className="flex max-w-full items-center gap-0.5 overflow-x-auto rounded-lg p-0.5"
              style={{ backgroundColor: 'var(--surface)' }}
            >
              <button
                type="button"
                onClick={() => onChangeDuration(0)}
                className="shrink-0 cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors"
                style={{
                  backgroundColor: preferences.speedDurationSec === 0 ? 'var(--surface-2)' : 'transparent',
                  color: preferences.speedDurationSec === 0 ? 'var(--text)' : 'var(--text-muted)',
                }}
              >
                {t.practice.timerOff}
              </button>
              {DURATIONS.map((sec) => {
                const active = preferences.speedDurationSec === sec;
                return (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => onChangeDuration(sec)}
                    className="font-mono-num shrink-0 cursor-pointer whitespace-nowrap rounded-md px-2 py-1 text-xs font-medium transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--surface-2)' : 'transparent',
                      color: active ? 'var(--text)' : 'var(--text-muted)',
                    }}
                  >
                    {sec}{t.practice.seconds}
                  </button>
                );
              })}
            </div>
            <form onSubmit={handleApplyCustomDuration} className="flex items-center gap-1">
              <input
                type="number"
                min={5}
                max={3600}
                step={1}
                value={customSecondsInput}
                onChange={(e) => setCustomSecondsInput(e.target.value)}
                placeholder={t.practice.customTimerPlaceholder}
                aria-label={t.practice.duration}
                className="font-mono-num w-16 rounded-lg border px-2 py-1 text-center text-xs focus-visible:outline-2"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: isCustomDurationActive ? 'var(--accent)' : 'var(--border)',
                  color: 'var(--text)',
                  outlineColor: 'var(--accent)',
                }}
              />
              <button
                type="submit"
                className="shrink-0 cursor-pointer whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors"
                style={{
                  backgroundColor: isCustomDurationActive ? 'var(--accent)' : 'var(--surface)',
                  borderColor: isCustomDurationActive ? 'var(--accent)' : 'var(--border)',
                  color: isCustomDurationActive ? 'var(--accent-text)' : 'var(--text-muted)',
                }}
              >
                {t.apply}
              </button>
            </form>
          </div>
        )}

        {/* Passage Switcher for Poetry / Words / Sentences */}
        {mode !== 'speed' && mode !== 'custom' && availablePassages.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {availablePassages.map((p, idx) => {
              const active = !generatedPassage && idx === passageIndex % availablePassages.length;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setGeneratedPassage(null);
                    setPassageIndex(idx);
                  }}
                  className="cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--surface-2)' : 'var(--surface)',
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                    color: active ? 'var(--text)' : 'var(--text-muted)',
                  }}
                >
                  {p.title[preferences.uiLang]}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Custom Text Editor Panel */}
      {mode === 'custom' && (
        <div
          className="grid gap-5 rounded-2xl border p-5 lg:grid-cols-12"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
        >
          <form onSubmit={handleSaveSnippet} className="space-y-3 lg:col-span-7">
            <input
              type="text"
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              placeholder={t.practice.customTitlePlaceholder}
              className="w-full rounded-lg border px-3 py-2 text-sm focus-visible:outline-2"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
                outlineColor: 'var(--accent)',
              }}
            />
            <textarea
              rows={3}
              dir="auto"
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              placeholder={t.practice.customTextPlaceholder}
              className="font-script w-full resize-none rounded-lg border px-3 py-2 text-sm leading-relaxed focus-visible:outline-2"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
                outlineColor: 'var(--accent)',
              }}
            />
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const cleaned = draftText.trim().replace(/\s+/g, ' ');
                  if (cleaned) {
                    setActiveCustomText(cleaned);
                    setActiveCustomTitle(draftTitle.trim() || t.practice.modes.custom);
                  }
                }}
                className="flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-text)',
                }}
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.practice.useText}</span>
              </button>
              <button
                type="submit"
                className="flex cursor-pointer items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors hover:opacity-90"
                style={{
                  backgroundColor: 'var(--bg)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.practice.saveSnippet}</span>
              </button>
            </div>
          </form>

          <div className="space-y-2 lg:col-span-5 lg:border-s lg:ps-5" style={{ borderColor: 'var(--border)' }}>
            <h3 className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
              {t.practice.savedSnippets}
            </h3>
            {relevantCustomTexts.length === 0 ? (
              <p className="py-4 text-xs" style={{ color: 'var(--text-muted)' }}>
                {t.practice.noSnippets}
              </p>
            ) : (
              <div className="max-h-[160px] space-y-1.5 overflow-y-auto">
                {relevantCustomTexts.map((snippet) => (
                  <div
                    key={snippet.id}
                    className="flex items-center justify-between gap-2 rounded-lg border px-3 py-2"
                    style={{
                      backgroundColor: 'var(--bg)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCustomText(snippet.text);
                        setActiveCustomTitle(snippet.title);
                      }}
                      className="min-w-0 flex-1 cursor-pointer text-start"
                    >
                      <div className="truncate text-xs font-semibold" style={{ color: 'var(--text)' }}>
                        {snippet.title}
                      </div>
                      <div className="truncate text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        {snippet.text}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteCustomText(snippet.id)}
                      className="shrink-0 cursor-pointer rounded p-1 transition-colors hover:opacity-80"
                      style={{ color: 'var(--error)' }}
                      aria-label={t.delete}
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Active Typing Session */}
      {targetText ? (
        <TypingSession
          t={t}
          preferences={preferences}
          layout={layout}
          profileId={profileId}
          profileName={profileName}
          targetText={targetText}
          mode={mode}
          timedDurationSec={
            mode === 'speed' && preferences.speedDurationSec > 0
              ? preferences.speedDurationSec
              : null
          }
          titleLabel={titleLabel}
          subtitleLabel={subtitleLabel}
          onComplete={onCompleteTest}
          onNewText={mode !== 'custom' ? handleNextText : undefined}
          onPrintCertificate={onPrintCertificate}
          onUpdatePreferences={onUpdatePreferences}
        />
      ) : (
        <div
          className="rounded-2xl border p-12 text-center text-sm"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
            color: 'var(--text-muted)',
          }}
        >
          {t.practice.customTextPlaceholder}
        </div>
      )}
    </div>
  );
}
