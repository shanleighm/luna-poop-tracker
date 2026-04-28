import { useState } from 'react'
import { useEntriesContext } from '../context/EntriesContext'
import { useConsecutiveDays } from '../hooks/useConsecutiveDays'
import { useMonth } from '../hooks/useMonth'
import { toDateKey } from '../utils/dateHelpers'
import CalendarView from '../components/calendar/CalendarView'
import LogModal from '../components/log/LogModal'

export default function CalendarPage() {
  const { entries, saveEntry, deleteEntry } = useEntriesContext()
  const { streakDates } = useConsecutiveDays(entries)
  const { current, goToPrev, goToNext, goToToday } = useMonth()
  const [modalDate, setModalDate] = useState<Date | null>(null)

  const modalKey = modalDate ? toDateKey(modalDate) : null
  const existingEntry = modalKey ? entries[modalKey] : undefined

  return (
    <div className="pb-24">
      <CalendarView
        month={current}
        entries={entries}
        streakDates={streakDates}
        onPrev={goToPrev}
        onNext={goToNext}
        onToday={goToToday}
        onDayClick={setModalDate}
      />

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2">
        <button
          onClick={() => setModalDate(new Date())}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-full shadow-lg transition-colors text-sm"
        >
          <span className="text-base">💩</span>
          Log Today
        </button>
      </div>

      <LogModal
        isOpen={modalDate !== null}
        defaultDate={modalDate ?? new Date()}
        existingEntry={existingEntry}
        onClose={() => setModalDate(null)}
        onSave={saveEntry}
        onDelete={existingEntry && modalKey ? () => deleteEntry(modalKey) : undefined}
      />
    </div>
  )
}
