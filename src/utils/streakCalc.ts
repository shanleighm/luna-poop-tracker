import { format, startOfDay, subDays } from 'date-fns';
import type { EntryMap } from '../types';

export function getPooplessStreak(
  entries: EntryMap,
  ref: Date = new Date(),
  maxLookback = 90
): number {
  let streak = 0;
  let cursor = startOfDay(ref);

  for (let i = 0; i < maxLookback; i++) {
    const key = format(cursor, 'yyyy-MM-dd');
    const entry = entries[key];
    if (entry && entry.poopCount > 0) break;
    streak++;
    cursor = subDays(cursor, 1);
  }

  return streak;
}

// Only returns dates when streak has reached the warning threshold (3+ days),
// so orange tinting only appears when it's actually a health concern.
const STREAK_WARNING_THRESHOLD = 3;

export function getStreakDates(
  entries: EntryMap,
  ref: Date = new Date()
): Set<string> {
  const streakLength = getPooplessStreak(entries, ref);
  const dates = new Set<string>();
  if (streakLength < STREAK_WARNING_THRESHOLD) return dates;
  for (let i = 0; i < streakLength; i++) {
    const d = subDays(startOfDay(ref), i);
    dates.add(format(d, 'yyyy-MM-dd'));
  }
  return dates;
}
