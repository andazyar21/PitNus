import { Profile, TestResult } from '../types';

export function computeWpm(correctChars: number, elapsedSec: number): number {
  if (elapsedSec <= 0) return 0;
  return Math.max(0, Math.round(correctChars / 5 / (elapsedSec / 60)));
}

export function computeRawWpm(totalTypedChars: number, elapsedSec: number): number {
  if (elapsedSec <= 0) return 0;
  return Math.max(0, Math.round(totalTypedChars / 5 / (elapsedSec / 60)));
}

export function computeAccuracy(correctHits: number, totalHits: number): number {
  if (totalHits <= 0) return 100;
  return Math.max(0, Math.min(100, Math.round((correctHits / totalHits) * 100)));
}

export function computeGrade(wpm: number, accuracy: number): string {
  if (accuracy >= 98 && wpm >= 70) return 'S+';
  if (accuracy >= 96 && wpm >= 55) return 'S';
  if (accuracy >= 94 && wpm >= 42) return 'A';
  if (accuracy >= 90 && wpm >= 30) return 'B';
  if (accuracy >= 84 && wpm >= 18) return 'C';
  return 'D';
}

export function generateVerificationCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let part1 = '';
  let part2 = '';
  for (let i = 0; i < 4; i++) {
    part1 += chars[Math.floor(Math.random() * chars.length)];
    part2 += chars[Math.floor(Math.random() * chars.length)];
  }
  return `KK-${part1}-${part2}`;
}

export function getTodayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function updateProfileStreak(profile: Profile, addMinutes: number, addWords: number): Profile {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();

  let streakDays = profile.streakDays;
  let todayMinutes = profile.todayMinutes;
  let todayWords = profile.todayWords;

  if (profile.lastActiveDate !== today) {
    if (profile.lastActiveDate === yesterday) {
      streakDays += 1;
    } else {
      streakDays = 1;
    }
    todayMinutes = 0;
    todayWords = 0;
  }

  return {
    ...profile,
    streakDays,
    lastActiveDate: today,
    todayMinutes: Number((todayMinutes + addMinutes).toFixed(2)),
    todayWords: todayWords + addWords,
  };
}

export function evaluateUnlockedBadges(
  profile: Profile,
  history: TestResult[]
): string[] {
  const earned = new Set(profile.unlockedBadges);
  const profileHistory = history.filter((h) => h.profileId === profile.id);

  if (profileHistory.length >= 1) earned.add('first-test');
  if (profileHistory.length >= 10) earned.add('ten-tests');
  if (profileHistory.some((h) => h.accuracy === 100 && h.charCount >= 10)) earned.add('perfect-acc');
  if (profileHistory.some((h) => h.wpm >= 40)) earned.add('speed-40');
  if (profileHistory.some((h) => h.wpm >= 70)) earned.add('speed-70');

  const langsUsed = new Set(profileHistory.map((h) => h.language));
  if (langsUsed.size >= 3) {
    earned.add('trilingual');
  }

  if (profile.streakDays >= 3) earned.add('streak-3');

  const kuLessonsDone = profile.completedLessons.filter((id) => id.startsWith('ku-')).length;
  if (kuLessonsDone >= 3) earned.add('sorani-scholar');

  const badLessonsDone = profile.completedLessons.filter((id) => id.startsWith('bad-')).length;
  if (badLessonsDone >= 3) earned.add('badini-scholar');

  const kmrLessonsDone = profile.completedLessons.filter((id) => id.startsWith('kmr-')).length;
  if (kmrLessonsDone >= 3) earned.add('kurmanji-scholar');

  return Array.from(earned);
}

export function charsMatch(expected: string, typed: string): boolean {
  if (expected === typed) return true;
  // Normalize common Kurdish/Arabic Yeh & Kaf variants for OS keyboard compatibility
  if ((expected === 'ی' && typed === 'ي') || (expected === 'ي' && typed === 'ی')) return true;
  if ((expected === 'ک' && typed === 'ك') || (expected === 'ك' && typed === 'ک')) return true;
  return false;
}
