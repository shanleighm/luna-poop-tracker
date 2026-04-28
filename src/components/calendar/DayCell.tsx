import { isToday } from 'date-fns'
import type { LogEntry } from '../../types'

interface Props {
  date: Date
  entry: LogEntry | undefined
  isCurrentMonth: boolean
  isStreakDay: boolean
  onClick: () => void
}

export default function DayCell({ date, entry, isCurrentMonth, isStreakDay, onClick }: Props) {
  const today = isToday(date)
  const hasEntry = entry !== undefined
  const poops = entry?.poopCount ?? 0
  const pees = entry?.peeCount ?? 0

  let cellClass = 'relative flex flex-col items-center justify-start pt-1 pb-2 rounded-xl cursor-pointer min-h-[72px] transition-all border '

  if (!isCurrentMonth) {
    cellClass += 'opacity-30 border-transparent'
  } else if (today) {
    cellClass += 'border-indigo-400 ring-2 ring-indigo-300 bg-white shadow-sm'
  } else if (isStreakDay && hasEntry && poops === 0) {
    cellClass += 'bg-orange-50 border-orange-200'
  } else if (isStreakDay && !hasEntry) {
    cellClass += 'bg-orange-50 border-orange-200'
  } else {
    cellClass += 'bg-white border-stone-100 hover:border-stone-200'
  }

  const poopDisplay = poops === 0 ? null : poops <= 3 ? '💩'.repeat(poops) : `💩×${poops}`
  const peeDisplay = pees === 0 ? null : pees <= 3 ? '💧'.repeat(pees) : `💧×${pees}`

  return (
    <button type="button" onClick={onClick} className={cellClass}>
      <span
        className={`text-xs font-semibold w-6 h-6 flex items-center justify-center rounded-full mb-1 ${
          today ? 'bg-indigo-600 text-white' : 'text-stone-600'
        }`}
      >
        {date.getDate()}
      </span>
      {poopDisplay && (
        <span className="text-[11px] leading-tight">{poopDisplay}</span>
      )}
      {peeDisplay && (
        <span className="text-[11px] leading-tight">{peeDisplay}</span>
      )}
      {isStreakDay && !hasEntry && isCurrentMonth && (
        <span className="text-[9px] text-orange-400 font-medium mt-auto">no log</span>
      )}
    </button>
  )
}
