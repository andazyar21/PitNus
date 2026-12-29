import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Play, RotateCcw, Heart, Zap } from 'lucide-react';
import { TranslationDict } from '../data/i18n';
import { GAME_WORDS } from '../data/content';
import { findKeyForChar, getKeyOutput } from '../data/layouts';
import { AppPreferences, KeyboardLayoutDef } from '../types';
import { playCompleteChime, playErrorTone, playKeySound } from '../utils/audio';
import { charsMatch } from '../utils/typing';
import { VirtualKeyboard } from './VirtualKeyboard';

interface GamesWorkspaceProps {
  t: TranslationDict;
  preferences: AppPreferences;
  layout: KeyboardLayoutDef;
  highScores: { rain: number; sprint: number };
  onGameOver: (game: 'rain' | 'sprint', score: number) => void;
}

interface FallingWord {
  id: number;
  text: string;
  xPct: number;
  yPct: number;
  speed: number;
}

type ActiveGame = 'rain' | 'sprint';

export function GamesWorkspace({
  t,
  preferences,
  layout,
  highScores,
  onGameOver,
}: GamesWorkspaceProps) {
  const [gameType, setGameType] = useState<ActiveGame>('rain');
  const [status, setStatus] = useState<'idle' | 'playing' | 'over'>('idle');
  const [score, setScore] = useState<number>(0);
  const [lives, setLives] = useState<number>(5);
  const [combo, setCombo] = useState<number>(0);
  const [level, setLevel] = useState<number>(1);
  const [timeLeft, setTimeLeft] = useState<number>(45);
  const [words, setWords] = useState<FallingWord[]>([]);
  const [sprintWord, setSprintWord] = useState<string>('');
  const [buffer, setBuffer] = useState<string>('');
  const [pressedCodes, setPressedCodes] = useState<Set<string>>(new Set());
  const [errorFlash, setErrorFlash] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextIdRef = useRef<number>(1);
  const lastSpawnRef = useRef<number>(0);
  const lastFrameRef = useRef<number>(0);
  const scoreRef = useRef<number>(0);
  const livesRef = useRef<number>(5);
  const levelRef = useRef<number>(1);
  const gameOverFiredRef = useRef<boolean>(false);

  const wordPool = useMemo(() => GAME_WORDS[layout.language] ?? GAME_WORDS.ku, [layout.language]);

  const pickWord = useCallback(() => {
    return wordPool[Math.floor(Math.random() * wordPool.length)];
  }, [wordPool]);

  const finishGame = useCallback(
    (finalScore: number) => {
      if (gameOverFiredRef.current) return;
      gameOverFiredRef.current = true;
      setStatus('over');
      if (preferences.soundEnabled) playCompleteChime(preferences.soundVolume);
      onGameOver(gameType, finalScore);
    },
    [gameType, preferences.soundEnabled, preferences.soundVolume, onGameOver]
  );

  const startGame = useCallback(() => {
    gameOverFiredRef.current = false;
    scoreRef.current = 0;
    livesRef.current = 5;
    levelRef.current = 1;
    setScore(0);
    setLives(5);
    setCombo(0);
    setLevel(1);
    setBuffer('');
    setTimeLeft(45);
    setErrorFlash(null);
    lastSpawnRef.current = 0;
    lastFrameRef.current = 0;

    if (gameType === 'rain') {
      const firstWord: FallingWord = {
        id: nextIdRef.current++,
        text: pickWord(),
        xPct: 18 + Math.random() * 64,
        yPct: 4,
        speed: 9,
      };
      setWords([firstWord]);
    } else {
      setWords([]);
      setSprintWord(pickWord());
    }

    setStatus('playing');
    window.setTimeout(() => inputRef.current?.focus(), 30);
  }, [gameType, pickWord]);

  // Reset when switching game or typing language
  useEffect(() => {
    setStatus('idle');
    setWords([]);
    setBuffer('');
  }, [gameType, layout.id]);

  // Word Rain animation loop
  useEffect(() => {
    if (status !== 'playing' || gameType !== 'rain') return;
    let rafId = 0;

    const tick = (now: number) => {
      if (!lastFrameRef.current) lastFrameRef.current = now;
      if (!lastSpawnRef.current) lastSpawnRef.current = now;

      const dt = Math.min(0.1, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;

      const spawnInterval = Math.max(1150, 2900 - levelRef.current * 240);
      const shouldSpawn = now - lastSpawnRef.current >= spawnInterval;
      if (shouldSpawn) {
        lastSpawnRef.current = now;
      }

      setWords((prev) => {
        let missed = 0;
        const next: FallingWord[] = [];
        for (const w of prev) {
          const ny = w.yPct + w.speed * dt;
          if (ny >= 92) {
            missed += 1;
          } else {
            next.push({ ...w, yPct: ny });
          }
        }
        if (shouldSpawn && next.length < 7) {
          next.push({
            id: nextIdRef.current++,
            text: pickWord(),
            xPct: 12 + Math.random() * 76,
            yPct: 2,
            speed: 8 + levelRef.current * 1.45 + Math.random() * 2.2,
          });
        }
        if (missed > 0) {
          livesRef.current = Math.max(0, livesRef.current - missed);
          setLives(livesRef.current);
          setCombo(0);
          if (preferences.soundEnabled && preferences.errorBeep) {
            playErrorTone(preferences.soundVolume);
          }
          if (livesRef.current <= 0) {
            window.setTimeout(() => finishGame(scoreRef.current), 0);
          }
        }
        return next;
      });

      if (livesRef.current > 0) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [status, gameType, pickWord, finishGame, preferences.soundEnabled, preferences.errorBeep, preferences.soundVolume]);

  // Reflex Sprint countdown timer
  useEffect(() => {
    if (status !== 'playing' || gameType !== 'sprint') return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          finishGame(scoreRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [status, gameType, finishGame]);

  const handleChar = useCallback(
    (ch: string, code: string) => {
      if (status !== 'playing') return;

      if (gameType === 'sprint') {
        const expected = sprintWord[buffer.length];
        if (!expected) return;
        if (charsMatch(expected, ch)) {
          if (preferences.soundEnabled) playKeySound(preferences.switchType, preferences.soundVolume);
          const nextBuf = buffer + ch;
          if (nextBuf.length >= sprintWord.length) {
            const newCombo = combo + 1;
            const gained = 10 + Math.min(20, newCombo * 2);
            scoreRef.current += gained;
            setScore(scoreRef.current);
            setCombo(newCombo);
            setBuffer('');
            setSprintWord(pickWord());
          } else {
            setBuffer(nextBuf);
          }
        } else {
          setCombo(0);
          setErrorFlash(code);
          window.setTimeout(() => setErrorFlash(null), 200);
          if (preferences.soundEnabled && preferences.errorBeep) playErrorTone(preferences.soundVolume);
        }
        return;
      }

      // Word Rain matching
      const nextBuf = buffer + ch;
      const matchesPrefix = words.some((w) => {
        if (nextBuf.length > w.text.length) return false;
        return Array.from(nextBuf).every((c, idx) => charsMatch(w.text[idx], c));
      });

      if (matchesPrefix) {
        if (preferences.soundEnabled) playKeySound(preferences.switchType, preferences.soundVolume);
        const exactMatch = words.find(
          (w) =>
            w.text.length === nextBuf.length &&
            Array.from(nextBuf).every((c, idx) => charsMatch(w.text[idx], c))
        );
        if (exactMatch) {
          setWords((prev) => prev.filter((w) => w.id !== exactMatch.id));
          setBuffer('');
          const newCombo = combo + 1;
          const gained = exactMatch.text.length * 5 + newCombo * 3;
          scoreRef.current += gained;
          setScore(scoreRef.current);
          setCombo(newCombo);
          const newLevel = 1 + Math.floor(scoreRef.current / 120);
          levelRef.current = newLevel;
          setLevel(newLevel);
        } else {
          setBuffer(nextBuf);
        }
      } else {
        setCombo(0);
        setErrorFlash(code);
        window.setTimeout(() => setErrorFlash(null), 200);
        if (preferences.soundEnabled && preferences.errorBeep) playErrorTone(preferences.soundVolume);
      }
    },
    [
      status,
      gameType,
      sprintWord,
      buffer,
      words,
      combo,
      pickWord,
      preferences.soundEnabled,
      preferences.switchType,
      preferences.soundVolume,
      preferences.errorBeep,
    ]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    setPressedCodes((prev) => {
      const next = new Set(prev);
      next.add(e.code);
      return next;
    });
    if (e.key === 'Backspace') {
      e.preventDefault();
      setBuffer((b) => b.slice(0, -1));
      return;
    }
    const isAltGr =
      (typeof e.getModifierState === 'function' && e.getModifierState('AltGraph')) ||
      (e.ctrlKey && e.altKey);
    if ((e.ctrlKey || e.metaKey) && !isAltGr) return;
    if (['Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'AltGraph'].includes(e.key)) return;

    if (preferences.inputMode === 'automap') {
      const out = getKeyOutput(layout, e.code, e.shiftKey, isAltGr);
      if (out) {
        e.preventDefault();
        handleChar(out, e.code);
      }
    } else if (e.key.length === 1) {
      e.preventDefault();
      handleChar(e.key, e.code);
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLInputElement>) => {
    setPressedCodes((prev) => {
      const next = new Set(prev);
      next.delete(e.code);
      return next;
    });
  };

  // Compute next key hint for keyboard highlight
  const targetWordForHint =
    gameType === 'sprint'
      ? sprintWord
      : words.find((w) =>
          buffer
            ? Array.from(buffer).every((c, idx) => charsMatch(w.text[idx], c))
            : true
        )?.text ?? '';

  const nextChar = status === 'playing' ? targetWordForHint[buffer.length] ?? '' : '';
  const nextHint = findKeyForChar(layout, nextChar);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-xl font-bold sm:text-2xl" style={{ color: 'var(--text)' }}>
          {t.games.heading}
        </h1>

        <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-xl p-1" style={{ backgroundColor: 'var(--surface)' }}>
          <button
            type="button"
            onClick={() => setGameType('rain')}
            className="cursor-pointer rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors"
            style={{
              backgroundColor: gameType === 'rain' ? 'var(--accent)' : 'transparent',
              color: gameType === 'rain' ? 'var(--accent-text)' : 'var(--text-muted)',
            }}
          >
            {t.games.rainTitle}
          </button>
          <button
            type="button"
            onClick={() => setGameType('sprint')}
            className="cursor-pointer rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors"
            style={{
              backgroundColor: gameType === 'sprint' ? 'var(--accent)' : 'transparent',
              color: gameType === 'sprint' ? 'var(--accent-text)' : 'var(--text-muted)',
            }}
          >
            {t.games.sprintTitle}
          </button>
        </div>
      </div>

      {/* Game HUD */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 sm:gap-4 sm:px-5 sm:py-3"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <div className="flex flex-wrap items-center gap-3 text-xs sm:gap-6">
          <div>
            <span style={{ color: 'var(--text-muted)' }}>{t.games.score}: </span>
            <strong className="font-mono-num text-base" style={{ color: 'var(--accent)' }}>
              {score}
            </strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>{t.games.highScore}: </span>
            <strong className="font-mono-num text-base" style={{ color: 'var(--text)' }}>
              {gameType === 'rain' ? highScores.rain : highScores.sprint}
            </strong>
          </div>
          <div className="flex items-center gap-1">
            <Zap className="h-3.5 w-3.5" style={{ color: 'var(--hint)' }} aria-hidden="true" />
            <span style={{ color: 'var(--text-muted)' }}>{t.games.combo}: </span>
            <strong className="font-mono-num" style={{ color: 'var(--hint)' }}>
              x{Math.max(1, combo)}
            </strong>
          </div>
          {gameType === 'rain' ? (
            <>
              <div className="flex items-center gap-1">
                <Heart className="h-3.5 w-3.5" style={{ color: 'var(--error)' }} aria-hidden="true" />
                <span className="font-mono-num font-semibold" style={{ color: 'var(--error)' }}>
                  {lives}
                </span>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>{t.games.level}: </span>
                <strong className="font-mono-num">{level}</strong>
              </div>
            </>
          ) : (
            <div>
              <span style={{ color: 'var(--text-muted)' }}>{t.games.timeLeft}: </span>
              <strong
                className="font-mono-num text-base"
                style={{ color: timeLeft <= 10 ? 'var(--error)' : 'var(--text)' }}
              >
                {timeLeft}s
              </strong>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={startGame}
          className="flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90"
          style={{
            backgroundColor: 'var(--accent)',
            color: 'var(--accent-text)',
          }}
        >
          {status === 'playing' ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.practice.restart}</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{status === 'over' ? t.games.playAgain : t.games.startGame}</span>
            </>
          )}
        </button>
      </div>

      {/* Play Stage */}
      <div
        onClick={() => inputRef.current?.focus()}
        className="relative h-[230px] w-full cursor-text overflow-hidden rounded-2xl border sm:h-[300px]"
        style={{
          backgroundColor: 'var(--chassis)',
          borderColor: status === 'playing' ? 'var(--accent)' : 'var(--border)',
        }}
      >
        <input
          ref={inputRef}
          type="text"
          value=""
          onChange={() => {}}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          className="pointer-events-none absolute opacity-0"
          aria-label="Game typing input"
        />

        {status === 'idle' && (
          <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
            <h2 className="font-display text-2xl font-bold" style={{ color: 'var(--text)' }}>
              {gameType === 'rain' ? t.games.rainTitle : t.games.sprintTitle}
            </h2>
            <p className="max-w-md text-sm" style={{ color: 'var(--text-muted)' }}>
              {gameType === 'rain' ? t.games.rainDesc : t.games.sprintDesc}
            </p>
            <button
              type="button"
              onClick={startGame}
              className="mt-2 flex cursor-pointer items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-text)' }}
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>{t.games.startGame}</span>
            </button>
          </div>
        )}

        {status === 'over' && (
          <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
            <div className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
              {t.games.gameOver}
            </div>
            <div className="font-mono-num text-5xl font-bold" style={{ color: 'var(--accent)' }}>
              {score}
            </div>
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {t.games.highScore}: {gameType === 'rain' ? highScores.rain : highScores.sprint}
            </div>
            <button
              type="button"
              onClick={startGame}
              className="mt-2 flex cursor-pointer items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-text)' }}
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{t.games.playAgain}</span>
            </button>
          </div>
        )}

        {status === 'playing' && gameType === 'rain' && (
          <div className="relative h-full w-full">
            {words.map((w) => {
              const isMatched =
                buffer.length > 0 &&
                buffer.length <= w.text.length &&
                Array.from(buffer).every((c, idx) => charsMatch(w.text[idx], c));

              return (
                <div
                  key={w.id}
                  dir={layout.direction}
                  className="font-script absolute -translate-x-1/2 whitespace-nowrap rounded-lg border px-2 py-0.5 text-sm font-semibold shadow-sm transition-colors sm:px-3 sm:py-1 sm:text-lg"
                  style={{
                    left: `${w.xPct}%`,
                    top: `${w.yPct}%`,
                    backgroundColor: isMatched ? 'var(--accent-soft)' : 'var(--surface)',
                    borderColor: isMatched ? 'var(--accent)' : 'var(--border)',
                    color: 'var(--text)',
                  }}
                >
                  {Array.from(w.text).map((ch, idx) => (
                    <span
                      key={idx}
                      style={{
                        color:
                          isMatched && idx < buffer.length ? 'var(--correct)' : 'var(--text)',
                      }}
                    >
                      {ch}
                    </span>
                  ))}
                </div>
              );
            })}

            {/* Current typed buffer */}
            <div
              className="font-script absolute inset-x-0 bottom-3 flex justify-center"
              dir={layout.direction}
            >
              <span
                className="min-w-[140px] rounded-lg border px-4 py-1 text-center text-sm"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                  color: buffer ? 'var(--accent)' : 'var(--text-muted)',
                }}
              >
                {buffer || t.games.typeHere}
              </span>
            </div>
          </div>
        )}

        {status === 'playing' && gameType === 'sprint' && (
          <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
            <div
              dir={layout.direction}
              className="font-script max-w-full break-all text-center text-3xl font-bold tracking-wide sm:text-5xl"
            >
              {Array.from(sprintWord).map((ch, idx) => (
                <span
                  key={idx}
                  style={{
                    color:
                      idx < buffer.length
                        ? 'var(--correct)'
                        : idx === buffer.length
                          ? 'var(--accent)'
                          : 'var(--text)',
                  }}
                >
                  {ch}
                </span>
              ))}
            </div>
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {t.games.typeHere}
            </div>
          </div>
        )}
      </div>

      {/* Live Keyboard Highlight */}
      <VirtualKeyboard
        layout={layout}
        activeLayer={nextHint?.layer === 'shift' ? 'shift' : nextHint?.layer === 'altGr' ? 'altGr' : 'base'}
        pressedCodes={pressedCodes}
        targetCode={nextHint?.code ?? null}
        targetModifier={
          nextHint?.layer === 'shift' ? 'shift' : nextHint?.layer === 'altGr' ? 'altGr' : null
        }
        errorCode={errorFlash}
        showFingerZones={preferences.showFingerZones}
        showTrilingualLegends={preferences.showTrilingualLegends}
        compact
      />
    </div>
  );
}
