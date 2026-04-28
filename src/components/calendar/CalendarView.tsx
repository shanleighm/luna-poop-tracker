import type { EntryMap } from '../../types'
import MonthHeader from './MonthHeader'
import CalendarGrid from './CalendarGrid'

interface Props {
  month: Date
  entries: EntryMap
  streakDates: Set<string>
  onPrev: () => void
  onNext: () => void
  onToday: () => void
  onDayClick: (date: Date) => void
}

export default function CalendarView({ month, entries, streakDates, onPrev, onNext, onToday, onDayClick }: Props) {
  return (
    <div className="pt-2">
      <MonthHeader month={month} onPrev={onPrev} onNext={onNext} onToday={onToday} />
      <CalendarGrid month={month} entries={entries} streakDates={streakDates} onDayClick={onDayClick} />
    </div>
  )
}
