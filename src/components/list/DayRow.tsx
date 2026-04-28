import { format, isToday } from 'date-fns'
import type { LogEntry } from '../../types'

interface Props {
  date: Date
  entry: LogEntry | undefined
  isStreakDay: boolean
  onClick: () => void
}

export default function DayRow({ date, entry, isStreakDay, onClick }: Props) {
  const today = isToday(date)
  const hasEntry = entry !== undefined
  const poops = entry?.poopCount ?? 0
  const pees = entry?.peeCount ?? 0
  const noPoopLogged = hasEntry && poops === 0
  const showWarning = isStreakDay && (!hasEntry || noPoopLogged)

  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left flex items-center gap-3 px-4 py-3 border-b border-stone-100 transition-colors hover:bg-stone-50 ${
        showWarning ? 'bg-orange-50' : today ? 'bg-indigo-50/50' : ''
      }`}
    >
      {/* Date badge */}
      <div className="flex-shrink-0 w-12 text-center">
        <div className={`text-xs font-medium ${today ? 'text-indigo-600' : 'text-stone-400'}`}>
          {format(date, 'EEE')}
        </div>
        <div
          className={`text-lg font-bold leading-tight ${
            today ? 'text-indigo-700' : 'text-stone-800'
          }`}
        >
          {format(date, 'd')}
        </div>
      </div>

      {/* Streak indicator bar */}
      <div
        className={`w-1 self-stretch rounded-full flex-shrink-0 ${
          showWarning ? 'bg-orange-400' : today ? 'bg-indigo-400' : 'bg-transparent'
        }`}
      />

      {/* Content */}
      <div className="flex-1 min-w-0">
        {hasEntry ? (
          <div className="flex flex-wrap items-center gap-2">
            {poops > 0 && (
              <span className="text-sm">
                {'💩'.repeat(Math.min(poops, 3))}{poops > 3 ? `×${poops}` : ''}
              </span>
            )}
            {pees > 0 && (
              <span className="text-sm">
                {'💧'.repeat(Math.min(pees, 3))}{pees > 3 ? `×${pees}` : ''}
              </span>
            )}
            {poops === 0 && pees === 0 && (
              <span className="text-xs text-stone-400">No output logged</span>
            )}
            {entry.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {entry.tags.map((tag) => (
                  <span key={tag} className="text-[10px] bg-stone-100 text-stone-600 px-2 py-0.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            )}
            {entry.notes && (
              <p className="w-full text-xs text-stone-400 truncate mt-0.5">{entry.notes}</p>
            )}
          </div>
        ) : (
          <span className="text-xs text-stone-300 italic">No entry</span>
        )}
      </div>

      {/* Warning badge */}
      {showWarning && (
        <span className="flex-shrink-0 text-orange-500 text-sm">⚠️</span>
      )}

      {/* Arrow */}
      <span className="flex-shrink-0 text-stone-300 text-sm">›</span>
    </button>
  )
}
