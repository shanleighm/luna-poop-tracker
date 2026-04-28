import { useMemo } from 'react';
import type { EntryMap } from '../types';
import { getPooplessStreak, getStreakDates } from '../utils/streakCalc';

export function useConsecutiveDays(entries: EntryMap) {
  return useMemo(
    () => ({
      streakDays: getPooplessStreak(entries),
      streakDates: getStreakDates(entries),
    }),
    [entries]
  );
}
