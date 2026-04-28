import { eachDayOfInterval, endOfMonth, getDay, isSameMonth, startOfMonth, subDays } from 'date-fns'
import type { EntryMap } from '../../types'
import { toDateKey } from '../../utils/dateHelpers'
import DayCell from './DayCell'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

interface Props {
  month: Date
  entries: EntryMap
  streakDates: Set<string>
  onDayClick: (date: Date) => void
}

export default function CalendarGrid({ month, entries, streakDates, onDayClick }: Props) {
  const start = startOfMonth(month)
  const end = endOfMonth(month)
  const days = eachDayOfInterval({ start, end })

  // Leading empty cells for weekday offset (0=Sun)
  const leadingOffset = getDay(start)
  const leadingDays = Array.from({ length: leadingOffset }, (_, i) =>
    subDays(start, leadingOffset - i)
  )

  const allDays = [...leadingDays, ...days]

  return (
    <div className="px-3 pb-4">
      <div className="grid grid-cols-7 mb-1">
        {WEEKDAYS.map((d) => (
          <div key={d} className="text-center text-[11px] font-medium text-stone-400 py-1">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {allDays.map((date) => {
          const key = toDateKey(date)
          return (
            <DayCell
              key={key}
              date={date}
              entry={entries[key]}
              isCurrentMonth={isSameMonth(date, month)}
              isStreakDay={streakDates.has(key)}
              onClick={() => onDayClick(date)}
            />
          )
        })}
      </div>
    </div>
  )
}
