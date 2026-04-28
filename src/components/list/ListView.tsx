import { eachDayOfInterval, endOfMonth, startOfMonth } from 'date-fns'
import type { EntryMap } from '../../types'
import { toDateKey } from '../../utils/dateHelpers'
import MonthHeader from '../calendar/MonthHeader'
import DayRow from './DayRow'

interface Props {
  month: Date
  entries: EntryMap
  streakDates: Set<string>
  onPrev: () => void
  onNext: () => void
  onToday: () => void
  onDayClick: (date: Date) => void
}

export default function ListView({ month, entries, streakDates, onPrev, onNext, onToday, onDayClick }: Props) {
  const days = eachDayOfInterval({
    start: startOfMonth(month),
    end: endOfMonth(month),
  })

  return (
    <div>
      <MonthHeader month={month} onPrev={onPrev} onNext={onNext} onToday={onToday} />
      <div className="divide-y divide-stone-100">
        {days.map((date) => {
          const key = toDateKey(date)
          return (
            <DayRow
              key={key}
              date={date}
              entry={entries[key]}
              isStreakDay={streakDates.has(key)}
              onClick={() => onDayClick(date)}
            />
          )
        })}
      </div>
    </div>
  )
}
