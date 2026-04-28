import { format } from 'date-fns'

interface Props {
  month: Date
  onPrev: () => void
  onNext: () => void
  onToday: () => void
}

export default function MonthHeader({ month, onPrev, onNext, onToday }: Props) {
  return (
    <div className="flex items-center justify-between px-4 py-3">
      <button
        onClick={onPrev}
        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-stone-100 text-stone-600 transition-colors"
        aria-label="Previous month"
      >
        ‹
      </button>
      <div className="text-center">
        <p className="font-semibold text-stone-900">{format(month, 'MMMM yyyy')}</p>
      </div>
      <div className="flex items-center gap-1">
        <button
          onClick={onToday}
          className="text-xs px-2 py-1 rounded text-indigo-600 hover:bg-indigo-50 transition-colors font-medium"
        >
          Today
        </button>
        <button
          onClick={onNext}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-stone-100 text-stone-600 transition-colors"
          aria-label="Next month"
        >
          ›
        </button>
      </div>
    </div>
  )
}
