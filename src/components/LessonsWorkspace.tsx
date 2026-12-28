import { useMemo, useState } from 'react';
import { CheckCircle2, ArrowLeft, Volume2 } from 'lucide-react';
import { TranslationDict } from '../data/i18n';
import { LESSONS } from '../data/content';
import { LETTER_INFO_MAP } from '../data/layouts';
import { speakLetterOrText } from '../utils/audio';
import { AppPreferences, KeyboardLayoutDef, LessonDef, TestResult } from '../types';
import { TypingSession } from './TypingSession';

interface LessonsWorkspaceProps {
  t: TranslationDict;
  preferences: AppPreferences;
  layout: KeyboardLayoutDef;
  profileId: string;
  profileName: string;
  completedLessons: string[];
  onUpdatePreferences?: (patch: Partial<AppPreferences>) => void;
  onCompleteLesson: (result: TestResult, passed: boolean) => void;
  onPrintCertificate: (result: TestResult) => void;
}

const TIERS: Array<'beginner' | 'intermediate' | 'advanced'> = [
  'beginner',
  'intermediate',
  'advanced',
];

export function LessonsWorkspace({
  t,
  preferences,
  layout,
  profileId,
  profileName,
  completedLessons,
  onUpdatePreferences,
  onCompleteLesson,
  onPrintCertificate,
}: LessonsWorkspaceProps) {
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [drillIndex, setDrillIndex] = useState<number>(0);

  const langLessons = useMemo(
    () => LESSONS.filter((l) => l.language === layout.language).sort((a, b) => a.order - b.order),
    [layout.language]
  );

  const activeLesson: LessonDef | null = useMemo(
    () => langLessons.find((l) => l.id === selectedLessonId) ?? null,
    [langLessons, selectedLessonId]
  );

  const handleCompleteDrill = (res: TestResult) => {
    if (!activeLesson) return;
    const passed = res.accuracy >= activeLesson.targetAccuracy && res.wpm >= activeLesson.targetWpm;
    onCompleteLesson(res, passed);
  };

  const handleNext = () => {
    if (!activeLesson) return;
    if (drillIndex + 1 < activeLesson.drills.length) {
      setDrillIndex((d) => d + 1);
      return;
    }
    const idx = langLessons.findIndex((l) => l.id === activeLesson.id);
    const nextLesson = langLessons[idx + 1];
    if (nextLesson) {
      setSelectedLessonId(nextLesson.id);
      setDrillIndex(0);
    } else {
      setSelectedLessonId(null);
      setDrillIndex(0);
    }
  };

  if (activeLesson) {
    const drillText = activeLesson.drills[drillIndex % activeLesson.drills.length];
    return (
      <div className="space-y-4">
        {/* Breadcrumb / Back & Drill Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              setSelectedLessonId(null);
              setDrillIndex(0);
            }}
            className="flex cursor-pointer items-center gap-1.5 text-xs font-semibold transition-opacity hover:opacity-80"
            style={{ color: 'var(--text-muted)' }}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.lessons.backToList}</span>
          </button>

          <div className="flex flex-wrap items-center gap-1.5">
            {activeLesson.drills.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setDrillIndex(i)}
                className="cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium"
                style={{
                  backgroundColor: drillIndex === i ? 'var(--accent)' : 'var(--surface)',
                  borderColor: drillIndex === i ? 'var(--accent)' : 'var(--border)',
                  color: drillIndex === i ? 'var(--accent-text)' : 'var(--text-muted)',
                }}
              >
                {t.lessons.drill} {i + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Focus Letters Phonetic Card */}
        <div
          className="flex flex-wrap items-center gap-3 rounded-xl border px-4 py-3"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
        >
          <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
            {t.lessons.focusKeys}:
          </span>
          {activeLesson.focusChars.map((ch) => {
            const info = LETTER_INFO_MAP[ch];
            return (
              <button
                key={ch}
                type="button"
                onClick={() => speakLetterOrText(ch, layout.language)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs transition-colors hover:opacity-90"
                style={{
                  backgroundColor: 'var(--bg)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
                title={info ? `${info.name[preferences.uiLang]} — ${info.note[preferences.uiLang]}` : ch}
              >
                <span className="font-script text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                  {ch}
                </span>
                {info && (
                  <span style={{ color: 'var(--text-muted)' }}>{info.phonetic}</span>
                )}
                <Volume2 className="h-3 w-3 opacity-60" aria-hidden="true" />
              </button>
            );
          })}
          <span className="ms-auto text-xs" style={{ color: 'var(--text-muted)' }}>
            {t.lessons.target}: {activeLesson.targetWpm} {t.practice.wpm} · {activeLesson.targetAccuracy}%
          </span>
        </div>

        <TypingSession
          t={t}
          preferences={preferences}
          layout={layout}
          profileId={profileId}
          profileName={profileName}
          targetText={drillText}
          mode="lesson"
          lessonId={activeLesson.id}
          titleLabel={activeLesson.title[preferences.uiLang]}
          subtitleLabel={activeLesson.description[preferences.uiLang]}
          targetAccuracy={activeLesson.targetAccuracy}
          targetWpm={activeLesson.targetWpm}
          onComplete={handleCompleteDrill}
          onNextLesson={handleNext}
          nextLessonLabel={
            drillIndex + 1 < activeLesson.drills.length
              ? `${t.lessons.drill} ${drillIndex + 2}`
              : t.lessons.nextLesson
          }
          onPrintCertificate={onPrintCertificate}
          onUpdatePreferences={onUpdatePreferences}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-xl font-bold sm:text-2xl" style={{ color: 'var(--text)' }}>
          {t.lessons.heading}
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
          {t.lessons.subheading}
        </p>
      </div>

      {TIERS.map((tier) => {
        const tierLessons = langLessons.filter((l) => l.tier === tier);
        if (tierLessons.length === 0) return null;

        return (
          <section key={tier} className="space-y-3">
            <h2 className="text-sm font-semibold" style={{ color: 'var(--accent)' }}>
              {t.lessons.tiers[tier]}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {tierLessons.map((lesson) => {
                const isDone = completedLessons.includes(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => {
                      setSelectedLessonId(lesson.id);
                      setDrillIndex(0);
                    }}
                    className="flex cursor-pointer flex-col justify-between rounded-2xl border p-5 text-start transition-colors hover:opacity-95"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: isDone ? 'var(--correct)' : 'var(--border)',
                    }}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-base font-semibold" style={{ color: 'var(--text)' }}>
                          {lesson.title[preferences.uiLang]}
                        </h3>
                        {isDone && (
                          <CheckCircle2
                            className="h-4 w-4 shrink-0"
                            style={{ color: 'var(--correct)' }}
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        {lesson.description[preferences.uiLang]}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                        {lesson.focusChars.slice(0, 7).map((ch, i) => (
                          <span key={ch} className="font-script text-sm font-semibold" style={{ color: 'var(--text)' }}>
                            {ch}
                            {i < Math.min(lesson.focusChars.length, 7) - 1 ? ' ' : ''}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div
                      className="mt-5 flex items-center justify-between border-t pt-3 text-xs"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <span className="font-mono-num" style={{ color: 'var(--text-muted)' }}>
                        {lesson.targetWpm} WPM · {lesson.targetAccuracy}%
                      </span>
                      <span className="font-semibold" style={{ color: isDone ? 'var(--correct)' : 'var(--accent)' }}>
                        {isDone ? t.lessons.practiceAgain : t.lessons.startLesson}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
