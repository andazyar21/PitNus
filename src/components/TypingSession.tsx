import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  RotateCcw,
  RefreshCw,
  Award,
  Volume2,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { TranslationDict } from '../data/i18n';
import { findKeyForChar, getFingerForCode, getKeyOutput, LETTER_INFO_MAP } from '../data/layouts';
import {
  AppPreferences,
  KeyboardLayoutDef,
  LayerMode,
  PracticeMode,
  TestResult,
} from '../types';
import { playCompleteChime, playErrorTone, playKeySound, speakLetterOrText } from '../utils/audio';
import {
  charsMatch,
  computeAccuracy,
  computeGrade,
  computeRawWpm,
  computeWpm,
  generateVerificationCode,
} from '../utils/typing';
import { VirtualKeyboard } from './VirtualKeyboard';
import { HandGuide } from './HandGuide';

interface TypingSessionProps {
  t: TranslationDict;
  preferences: AppPreferences;
  layout: KeyboardLayoutDef;
  profileId: string;
  profileName: string;
  targetText: string;
  mode: PracticeMode | 'lesson';
  lessonId?: string;
  timedDurationSec?: number | null;
  titleLabel?: string;
  subtitleLabel?: string;
  targetAccuracy?: number;
  targetWpm?: number;
  onComplete: (result: TestResult) => void;
  onNewText?: () => void;
  onNextLesson?: () => void;
  onPrintCertificate?: (result: TestResult) => void;
  nextLessonLabel?: string;
}

export function TypingSession({
  t,
  preferences,
  layout,
  profileId,
  profileName,
  targetText,
  mode,
  lessonId,
  timedDurationSec = null,
  titleLabel,
  subtitleLabel,
  targetAccuracy,
  targetWpm,
  onComplete,
  onNewText,
  onNextLesson,
  onPrintCertificate,
  nextLessonLabel,
}: TypingSessionProps) {
  const [typed, setTyped] = useState<string>('');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [finished, setFinished] = useState<boolean>(false);
  const [failedReason, setFailedReason] = useState<'sudden-death' | null>(null);
  const [result, setResult] = useState<TestResult | null>(null);
  const [totalKeystrokes, setTotalKeystrokes] = useState<number>(0);
  const [correctKeystrokes, setCorrectKeystrokes] = useState<number>(0);
  const [errorCount, setErrorCount] = useState<number>(0);
  const [perKey, setPerKey] = useState<Record<string, { hits: number; misses: number }>>({});
  const [pressedCodes, setPressedCodes] = useState<Set<string>>(new Set());
  const [manualLayer, setManualLayer] = useState<LayerMode | null>(null);
  const [errorFlashCode, setErrorFlashCode] = useState<string | null>(null);
  const [stageShake, setStageShake] = useState<boolean>(false);
  const [isFocused, setIsFocused] = useState<boolean>(true);
  const [capsLock, setCapsLock] = useState<boolean>(false);
  const [notice, setNotice] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const completedRef = useRef<boolean>(false);
  const errorTimerRef = useRef<number | null>(null);
  const noticeTimerRef = useRef<number | null>(null);
  const textRef = useRef<string>(targetText);
  textRef.current = targetText;

  const isRtl = layout.direction === 'rtl';

  const showTransientNotice = useCallback((msg: string) => {
    setNotice(msg);
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => setNotice(null), 1600);
  }, []);

  const resetSession = useCallback(() => {
    setTyped('');
    setStartedAt(null);
    setElapsedSec(0);
    setFinished(false);
    setFailedReason(null);
    setResult(null);
    setTotalKeystrokes(0);
    setCorrectKeystrokes(0);
    setErrorCount(0);
    setPerKey({});
    setErrorFlashCode(null);
    setNotice(null);
    completedRef.current = false;
    window.setTimeout(() => inputRef.current?.focus(), 20);
  }, []);

  // Reset when target text or timed duration changes
  useEffect(() => {
    resetSession();
  }, [targetText, timedDurationSec, layout.id, resetSession]);

  const finishSession = useCallback(
    (
      finalTyped: string,
      finalElapsed: number,
      finalTotal: number,
      finalCorrectHits: number,
      finalErrors: number,
      finalPerKey: Record<string, { hits: number; misses: number }>,
      suddenDeath = false
    ) => {
      if (completedRef.current) return;
      completedRef.current = true;
      setFinished(true);

      let correctChars = 0;
      for (let i = 0; i < finalTyped.length && i < targetText.length; i++) {
        if (charsMatch(targetText[i], finalTyped[i])) {
          correctChars += 1;
        }
      }

      const safeElapsed = Math.max(finalElapsed, 1);
      const wpm = computeWpm(correctChars, safeElapsed);
      const rawWpm = computeRawWpm(finalTyped.length, safeElapsed);
      const accuracy = computeAccuracy(finalCorrectHits, Math.max(1, finalTotal));
      const grade = suddenDeath ? 'D' : computeGrade(wpm, accuracy);

      const sessionResult: TestResult = {
        id: `res-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        profileId,
        profileName,
        timestamp: new Date().toISOString(),
        mode,
        lessonId,
        language: layout.language,
        layoutId: layout.id,
        ruleMode: preferences.strictRule,
        durationSec: Math.round(safeElapsed),
        wpm,
        rawWpm,
        accuracy,
        errors: finalErrors,
        charCount: finalTyped.length,
        grade,
        verificationCode: generateVerificationCode(),
        perKey: finalPerKey,
      };

      setResult(sessionResult);
      if (suddenDeath) {
        setFailedReason('sudden-death');
      }
      if (preferences.soundEnabled && !suddenDeath) {
        playCompleteChime(preferences.soundVolume);
      }
      onComplete(sessionResult);
    },
    [
      targetText,
      profileId,
      profileName,
      mode,
      lessonId,
      layout.language,
      layout.id,
      preferences.strictRule,
      preferences.soundEnabled,
      preferences.soundVolume,
      onComplete,
    ]
  );

  // Timer loop
  useEffect(() => {
    if (!startedAt || finished) return;
    const interval = window.setInterval(() => {
      const nowElapsed = (Date.now() - startedAt) / 1000;
      if (timedDurationSec && nowElapsed >= timedDurationSec) {
        setElapsedSec(timedDurationSec);
        finishSession(
          typed,
          timedDurationSec,
          totalKeystrokes,
          correctKeystrokes,
          errorCount,
          perKey
        );
      } else {
        setElapsedSec(nowElapsed);
      }
    }, 100);
    return () => window.clearInterval(interval);
  }, [
    startedAt,
    finished,
    timedDurationSec,
    typed,
    totalKeystrokes,
    correctKeystrokes,
    errorCount,
    perKey,
    finishSession,
  ]);

  const handleCharacterInput = useCallback(
    (char: string, physicalCode: string) => {
      if (finished || !char) return;

      const currentStarted = startedAt ?? Date.now();
      if (!startedAt) setStartedAt(currentStarted);

      const expected = textRef.current[typed.length];
      if (expected === undefined) return;

      const isCorrect = charsMatch(expected, char);
      const hintForExpected = findKeyForChar(layout, expected);
      const statCode = hintForExpected?.code || physicalCode;

      const nextPerKey = { ...perKey };
      const prevStat = nextPerKey[statCode] ?? { hits: 0, misses: 0 };
      nextPerKey[statCode] = {
        hits: prevStat.hits + (isCorrect ? 1 : 0),
        misses: prevStat.misses + (isCorrect ? 0 : 1),
      };

      const nextTotal = totalKeystrokes + 1;
      const nextCorrectHits = correctKeystrokes + (isCorrect ? 1 : 0);
      const nextErrors = errorCount + (isCorrect ? 0 : 1);

      setTotalKeystrokes(nextTotal);
      setCorrectKeystrokes(nextCorrectHits);
      setErrorCount(nextErrors);
      setPerKey(nextPerKey);

      if (preferences.soundEnabled) {
        if (isCorrect) {
          playKeySound(preferences.switchType, preferences.soundVolume, char === ' ');
        } else if (preferences.errorBeep) {
          playErrorTone(preferences.soundVolume);
        } else {
          playKeySound(preferences.switchType, preferences.soundVolume, false);
        }
      }

      if (!isCorrect) {
        setErrorFlashCode(physicalCode || statCode);
        if (errorTimerRef.current) window.clearTimeout(errorTimerRef.current);
        errorTimerRef.current = window.setTimeout(() => setErrorFlashCode(null), 260);

        if (preferences.errorShake) {
          setStageShake(false);
          requestAnimationFrame(() => setStageShake(true));
        }

        if (preferences.strictRule === 'sudden-death') {
          const finalTyped = typed + char;
          setTyped(finalTyped);
          const nowElapsed = Math.max(0.5, (Date.now() - currentStarted) / 1000);
          finishSession(
            finalTyped,
            nowElapsed,
            nextTotal,
            nextCorrectHits,
            nextErrors,
            nextPerKey,
            true
          );
          return;
        }

        if (preferences.strictRule === 'stop-on-error') {
          showTransientNotice(t.practice.stopErrorNotice);
          return;
        }
      }

      const nextTyped = typed + char;
      setTyped(nextTyped);

      if (preferences.speechEnabled && isCorrect) {
        const nextExpected = textRef.current[nextTyped.length];
        if (nextExpected && nextExpected !== ' ' && nextExpected !== expected) {
          speakLetterOrText(nextExpected, layout.language);
        }
      }

      if (nextTyped.length >= textRef.current.length) {
        const nowElapsed = Math.max(0.5, (Date.now() - currentStarted) / 1000);
        finishSession(
          nextTyped,
          nowElapsed,
          nextTotal,
          nextCorrectHits,
          nextErrors,
          nextPerKey
        );
      }
    },
    [
      finished,
      startedAt,
      typed,
      layout,
      perKey,
      totalKeystrokes,
      correctKeystrokes,
      errorCount,
      preferences.soundEnabled,
      preferences.switchType,
      preferences.soundVolume,
      preferences.errorBeep,
      preferences.errorShake,
      preferences.strictRule,
      preferences.speechEnabled,
      showTransientNotice,
      t.practice.stopErrorNotice,
      finishSession,
    ]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (typeof e.getModifierState === 'function') {
        setCapsLock(e.getModifierState('CapsLock'));
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        resetSession();
        return;
      }

      setPressedCodes((prev) => {
        const next = new Set(prev);
        next.add(e.code);
        return next;
      });

      if (e.key === 'Backspace') {
        if (finished) {
          e.preventDefault();
          return;
        }
        if (preferences.strictRule === 'no-backspace') {
          e.preventDefault();
          showTransientNotice(t.practice.backspaceDisabled);
          return;
        }
        e.preventDefault();
        if (typed.length > 0) {
          setTyped((prev) => prev.slice(0, -1));
          if (preferences.soundEnabled) {
            playKeySound(preferences.switchType, preferences.soundVolume, true);
          }
        }
        return;
      }

      // Skip shortcut combos with Ctrl/Meta unless AltGr
      const isAltGr =
        e.getModifierState('AltGraph') || (e.ctrlKey && e.altKey);
      if ((e.ctrlKey || e.metaKey) && !isAltGr) {
        return;
      }

      if (
        e.key === 'Shift' ||
        e.key === 'Control' ||
        e.key === 'Alt' ||
        e.key === 'Meta' ||
        e.key === 'CapsLock' ||
        e.key === 'Tab' ||
        e.key === 'AltGraph'
      ) {
        return;
      }

      if (preferences.inputMode === 'automap') {
        const mapped = getKeyOutput(layout, e.code, e.shiftKey, isAltGr);
        if (mapped !== null && mapped !== '') {
          e.preventDefault();
          handleCharacterInput(mapped, e.code);
        }
      } else {
        // Native OS keyboard mode
        if (e.key.length === 1) {
          e.preventDefault();
          handleCharacterInput(e.key, e.code);
        }
      }
    },
    [
      finished,
      typed.length,
      preferences.strictRule,
      preferences.inputMode,
      preferences.soundEnabled,
      preferences.switchType,
      preferences.soundVolume,
      layout,
      resetSession,
      showTransientNotice,
      t.practice.backspaceDisabled,
      handleCharacterInput,
    ]
  );

  const handleKeyUp = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    setPressedCodes((prev) => {
      const next = new Set(prev);
      next.delete(e.code);
      return next;
    });
  }, []);

  // Clear stuck pressed keys when window blurs
  useEffect(() => {
    const clear = () => setPressedCodes(new Set());
    window.addEventListener('blur', clear);
    return () => window.removeEventListener('blur', clear);
  }, []);

  // Live metrics
  const correctCharsCount = useMemo(() => {
    let count = 0;
    for (let i = 0; i < typed.length && i < targetText.length; i++) {
      if (charsMatch(targetText[i], typed[i])) count++;
    }
    return count;
  }, [typed, targetText]);

  const liveWpm = computeWpm(correctCharsCount, elapsedSec);
  const liveAccuracy = computeAccuracy(correctKeystrokes, totalKeystrokes);
  const remainingSec = timedDurationSec ? Math.max(0, timedDurationSec - elapsedSec) : null;

  // Next character hint for VirtualKeyboard & HandGuide
  const nextChar = !finished ? targetText[typed.length] ?? '' : '';
  const nextHint = useMemo(() => findKeyForChar(layout, nextChar), [layout, nextChar]);

  const physicalShift = pressedCodes.has('ShiftLeft') || pressedCodes.has('ShiftRight');
  const physicalAltGr = pressedCodes.has('AltRight');
  const activeLayer: LayerMode =
    manualLayer ?? (physicalAltGr ? 'altGr' : physicalShift ? 'shift' : 'base');

  const letterInfo = nextChar ? LETTER_INFO_MAP[nextChar] : undefined;

  const weakestKeys = useMemo(() => {
    if (!result) return [];
    return Object.entries(result.perKey)
      .filter(([, v]) => v.misses > 0)
      .sort((a, b) => b[1].misses - a[1].misses)
      .slice(0, 5)
      .map(([code, v]) => ({
        code,
        char: layout.keys[code]?.base || code,
        misses: v.misses,
      }));
  }, [result, layout]);

  const lessonPassed =
    mode === 'lesson' && result && targetAccuracy && targetWpm
      ? result.accuracy >= targetAccuracy && result.wpm >= targetWpm
      : null;

  return (
    <div className="space-y-4">
      {/* Live Metric Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-1">
        <div className="min-w-0">
          {titleLabel && (
            <h2 className="font-display truncate text-base font-semibold" style={{ color: 'var(--text)' }}>
              {titleLabel}
            </h2>
          )}
          {subtitleLabel && (
            <p className="truncate text-xs" style={{ color: 'var(--text-muted)' }}>
              {subtitleLabel}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <div className="text-center">
            <div className="font-mono-num text-2xl font-semibold leading-none" style={{ color: 'var(--accent)' }}>
              {finished && result ? result.wpm : liveWpm}
            </div>
            <div className="mt-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
              {t.practice.wpm}
            </div>
          </div>
          <div className="text-center">
            <div className="font-mono-num text-2xl font-semibold leading-none" style={{ color: 'var(--text)' }}>
              {finished && result ? result.accuracy : liveAccuracy}%
            </div>
            <div className="mt-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
              {t.practice.accuracy}
            </div>
          </div>
          <div className="text-center">
            <div
              className="font-mono-num text-2xl font-semibold leading-none"
              style={{ color: errorCount > 0 ? 'var(--error)' : 'var(--text)' }}
            >
              {errorCount}
            </div>
            <div className="mt-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
              {t.practice.errors}
            </div>
          </div>
          <div className="text-center">
            <div className="font-mono-num text-2xl font-semibold leading-none" style={{ color: 'var(--text)' }}>
              {remainingSec !== null
                ? `${Math.ceil(remainingSec)}s`
                : `${Math.floor(elapsedSec)}s`}
            </div>
            <div className="mt-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
              {t.practice.time}
            </div>
          </div>
        </div>
      </div>

      {/* Typing Stage */}
      {!finished ? (
        <div
          onClick={() => inputRef.current?.focus()}
          onAnimationEnd={() => setStageShake(false)}
          className={`relative cursor-text rounded-2xl border p-6 transition-colors sm:p-8 ${
            stageShake ? 'animate-error-shake' : ''
          }`}
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: isFocused ? 'var(--accent)' : 'var(--border)',
          }}
        >
          {/* Hidden capture input */}
          <input
            ref={inputRef}
            type="text"
            autoFocus
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            value=""
            onChange={() => {}}
            onKeyDown={handleKeyDown}
            onKeyUp={handleKeyUp}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className="pointer-events-none absolute opacity-0"
            aria-label="Typing input capture"
          />

          {/* Progress hairline */}
          <div
            className="mb-5 h-1 w-full overflow-hidden rounded-full"
            style={{ backgroundColor: 'var(--surface-2)' }}
          >
            <div
              className="h-full transition-all duration-150"
              style={{
                width: `${Math.min(100, (typed.length / Math.max(1, targetText.length)) * 100)}%`,
                backgroundColor: 'var(--accent)',
              }}
            />
          </div>

          {/* Prompt text rendered with RTL/LTR matching active typing layout */}
          <div
            dir={isRtl ? 'rtl' : 'ltr'}
            className={`leading-[2.1] tracking-normal select-none break-words ${
              layout.language === 'en' || layout.language === 'kmr' ? 'font-mono-num' : 'font-script'
            }`}
            style={{
              fontSize: `calc(24px * var(--prompt-scale))`,
              minHeight: '96px',
            }}
          >
            {Array.from(targetText).map((char, idx) => {
              const isTyped = idx < typed.length;
              const isCurrent = idx === typed.length;
              const isRight = isTyped && charsMatch(char, typed[idx]);
              const isWrong = isTyped && !isRight;

              let color = 'var(--text-muted)';
              let bg = 'transparent';
              let decoration = 'none';

              if (isRight) {
                color = 'var(--correct)';
              } else if (isWrong) {
                color = 'var(--error)';
                bg = 'var(--error-soft)';
                decoration = 'underline';
              } else if (isCurrent) {
                color = 'var(--text)';
                bg = 'var(--accent-soft)';
              }

              return (
                <span
                  key={idx}
                  className={isCurrent ? 'rounded px-[1px] font-semibold' : 'rounded'}
                  style={{
                    color,
                    backgroundColor: bg,
                    textDecoration: decoration,
                    borderBottom: isCurrent ? '2.5px solid var(--accent)' : undefined,
                  }}
                >
                  {char === ' ' && isWrong ? '·' : char}
                </span>
              );
            })}
          </div>

          {/* Bottom helper line: focus prompt, Caps warning, notices, actions */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
            <div className="flex flex-wrap items-center gap-4 text-xs">
              {!isFocused ? (
                <span style={{ color: 'var(--accent)' }}>{t.practice.clickToFocus}</span>
              ) : !startedAt ? (
                <span style={{ color: 'var(--text-muted)' }}>{t.practice.pressToStart}</span>
              ) : (
                <span style={{ color: 'var(--text-muted)' }}>
                  {typed.length} / {targetText.length} {t.practice.chars}
                </span>
              )}

              {capsLock && (
                <span className="flex items-center gap-1 font-medium" style={{ color: 'var(--error)' }}>
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.practice.capsWarning}
                </span>
              )}

              {notice && (
                <span className="font-medium" style={{ color: 'var(--error)' }}>
                  {notice}
                </span>
              )}

              {/* Phonetic & Modifier Hint */}
              {nextChar && !notice && (
                <span className="flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
                  <span>·</span>
                  <span>
                    {t.practice.nextKey}:{' '}
                    <strong className="font-script text-sm" style={{ color: 'var(--accent)' }}>
                      {nextChar === ' ' ? t.practice.spaceKey : nextChar}
                    </strong>
                  </span>
                  {nextHint?.layer === 'shift' && (
                    <span className="font-semibold" style={{ color: 'var(--hint)' }}>
                      ({t.practice.shiftNeeded})
                    </span>
                  )}
                  {nextHint?.layer === 'altGr' && (
                    <span className="font-semibold" style={{ color: 'var(--hint)' }}>
                      ({t.practice.altGrNeeded})
                    </span>
                  )}
                  {preferences.showPhoneticHint && letterInfo && (
                    <span style={{ color: 'var(--text-muted)' }}>
                      — {letterInfo.name[preferences.uiLang]} ({letterInfo.phonetic})
                    </span>
                  )}
                  {nextChar !== ' ' && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakLetterOrText(nextChar, layout.language);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 transition-colors hover:opacity-80"
                      style={{ backgroundColor: 'var(--surface-2)', color: 'var(--text)' }}
                      title={t.practice.listen}
                    >
                      <Volume2 className="h-3 w-3" aria-hidden="true" />
                      <span>{t.practice.listen}</span>
                    </button>
                  )}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  resetSession();
                }}
                className="flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:opacity-85"
                style={{
                  backgroundColor: 'var(--bg)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.practice.restart}</span>
              </button>
              {onNewText && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onNewText();
                  }}
                  className="flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:opacity-85"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'var(--border)',
                    color: 'var(--text)',
                  }}
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.practice.newText}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Completion Result Summary */
        result && (
          <div
            className="rounded-2xl border p-6 sm:p-8"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: failedReason === 'sudden-death' ? 'var(--error)' : 'var(--accent)',
            }}
          >
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div>
                <div className="flex items-center gap-2">
                  {failedReason === 'sudden-death' ? (
                    <XCircle className="h-5 w-5" style={{ color: 'var(--error)' }} aria-hidden="true" />
                  ) : lessonPassed === false ? (
                    <AlertTriangle className="h-5 w-5" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="h-5 w-5" style={{ color: 'var(--correct)' }} aria-hidden="true" />
                  )}
                  <h3 className="font-display text-xl font-bold" style={{ color: 'var(--text)' }}>
                    {t.practice.resultTitle}
                  </h3>
                </div>
                <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
                  {failedReason === 'sudden-death'
                    ? t.practice.suddenDeathTriggered
                    : lessonPassed === true
                      ? t.lessons.passed
                      : lessonPassed === false
                        ? t.lessons.needsRetry
                        : t.practice.savedToBoard}
                </p>
              </div>

              <div className="text-center">
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {t.practice.grade}
                </div>
                <div
                  className="font-display text-4xl font-bold"
                  style={{ color: failedReason ? 'var(--error)' : 'var(--accent)' }}
                >
                  {result.grade}
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 border-y py-5 sm:grid-cols-4" style={{ borderColor: 'var(--border)' }}>
              <div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.practice.wpm}</div>
                <div className="font-mono-num mt-1 text-2xl font-semibold" style={{ color: 'var(--text)' }}>{result.wpm}</div>
              </div>
              <div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.practice.rawWpm}</div>
                <div className="font-mono-num mt-1 text-2xl font-semibold" style={{ color: 'var(--text)' }}>{result.rawWpm}</div>
              </div>
              <div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.practice.accuracy}</div>
                <div className="font-mono-num mt-1 text-2xl font-semibold" style={{ color: 'var(--correct)' }}>{result.accuracy}%</div>
              </div>
              <div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.practice.errors}</div>
                <div className="font-mono-num mt-1 text-2xl font-semibold" style={{ color: result.errors > 0 ? 'var(--error)' : 'var(--text)' }}>
                  {result.errors}
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                <span>{t.practice.weakKeys}: </span>
                {weakestKeys.length === 0 ? (
                  <span style={{ color: 'var(--correct)' }}>{t.practice.noneWeak}</span>
                ) : (
                  weakestKeys.map((wk, i) => (
                    <span key={wk.code}>
                      {i > 0 && ' · '}
                      <strong className="font-script text-sm" style={{ color: 'var(--error)' }}>
                        {wk.char}
                      </strong>{' '}
                      ({wk.misses})
                    </span>
                  ))
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={resetSession}
                  className="flex cursor-pointer items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'var(--border)',
                    color: 'var(--text)',
                  }}
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.retry}</span>
                </button>
                {onNewText && (
                  <button
                    type="button"
                    onClick={onNewText}
                    className="flex cursor-pointer items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors"
                    style={{
                      backgroundColor: 'var(--bg)',
                      borderColor: 'var(--border)',
                      color: 'var(--text)',
                    }}
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.practice.newText}</span>
                  </button>
                )}
                {onNextLesson && (
                  <button
                    type="button"
                    onClick={onNextLesson}
                    className="flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-text)',
                    }}
                  >
                    <span>{nextLessonLabel || t.next}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
                {onPrintCertificate && !failedReason && (
                  <button
                    type="button"
                    onClick={() => onPrintCertificate(result)}
                    className="flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: onNextLesson ? 'var(--surface-2)' : 'var(--accent)',
                      color: onNextLesson ? 'var(--text)' : 'var(--accent-text)',
                    }}
                  >
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.practice.printCert}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )
      )}

      {/* Layer Preview Toggle above Keyboard */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
          <span>{t.tester.layer}:</span>
          <div className="flex items-center gap-0.5 rounded-lg p-0.5" style={{ backgroundColor: 'var(--surface)' }}>
            {(['base', 'shift', 'altGr'] as LayerMode[]).map((layer) => {
              const active = (manualLayer ?? 'base') === layer && (manualLayer !== null || activeLayer === layer);
              return (
                <button
                  key={layer}
                  type="button"
                  onClick={() => setManualLayer(manualLayer === layer ? null : layer === 'base' ? null : layer)}
                  className="cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--surface-2)' : 'transparent',
                    color: active ? 'var(--text)' : 'var(--text-muted)',
                  }}
                >
                  {t.tester[layer]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
          {layout.name[preferences.uiLang]} · {preferences.inputMode === 'automap' ? t.toolbar.autoMap : t.toolbar.osKeyboard}
        </div>
      </div>

      {/* Live Mechanical Keyboard Deck */}
      <VirtualKeyboard
        layout={layout}
        activeLayer={activeLayer}
        pressedCodes={pressedCodes}
        targetCode={nextHint?.code ?? null}
        targetModifier={
          nextHint?.layer === 'shift' ? 'shift' : nextHint?.layer === 'altGr' ? 'altGr' : null
        }
        errorCode={errorFlashCode}
        showFingerZones={preferences.showFingerZones}
        showTrilingualLegends={preferences.showTrilingualLegends}
        onKeyClick={(code) => {
          const out = getKeyOutput(layout, code, activeLayer === 'shift', activeLayer === 'altGr');
          if (out) {
            handleCharacterInput(out, code);
            inputRef.current?.focus();
          }
        }}
      />

      {/* Illustrated Finger Placement Hand Guide */}
      {preferences.showHandGuide && (
        <HandGuide
          activeFinger={nextHint?.finger ?? null}
          secondaryFinger={
            nextHint?.layer === 'shift'
              ? getFingerForCode(nextHint.finger <= 3 ? 'ShiftRight' : 'ShiftLeft')
              : nextHint?.layer === 'altGr'
                ? getFingerForCode('AltRight')
                : null
          }
          uiLang={preferences.uiLang}
        />
      )}
    </div>
  );
}
