import { useState } from 'react'
import { format } from 'date-fns'
import type { LogEntry, Tag } from '../../types'
import { toDateKey } from '../../utils/dateHelpers'
import CounterInput from './CounterInput'
import TagSelector from './TagSelector'

interface Props {
  defaultDate: Date
  existingEntry?: LogEntry
  onSubmit: (entry: LogEntry) => void
  onCancel: () => void
  onDelete?: () => void
}

export default function LogForm({ defaultDate, existingEntry, onSubmit, onCancel, onDelete }: Props) {
  const [date, setDate] = useState(toDateKey(defaultDate))
  const [poopCount, setPoopCount] = useState(existingEntry?.poopCount ?? 0)
  const [peeCount, setPeeCount] = useState(existingEntry?.peeCount ?? 0)
  const [tags, setTags] = useState<Tag[]>(existingEntry?.tags ?? [])
  const [notes, setNotes] = useState(existingEntry?.notes ?? '')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSubmit({ date, poopCount, peeCount, tags, notes })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <label className="block text-sm font-medium text-stone-700 mb-1">Date</label>
        <input
          type="date"
          value={date}
          max={format(new Date(), 'yyyy-MM-dd')}
          onChange={(e) => setDate(e.target.value)}
          className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          required
        />
      </div>

      <div className="bg-stone-50 rounded-xl p-4 flex flex-col gap-4">
        <CounterInput label="💩 Poops" value={poopCount} onChange={setPoopCount} />
        <div className="border-t border-stone-200" />
        <CounterInput label="💧 Pees" value={peeCount} onChange={setPeeCount} />
      </div>

      <TagSelector selected={tags} onChange={setTags} />

      <div>
        <label className="block text-sm font-medium text-stone-700 mb-1">Notes</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any concerns or observations..."
          rows={3}
          className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm text-stone-800 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400 placeholder:text-stone-400"
        />
      </div>

      <div className="flex gap-2 pt-1">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-4 py-2 rounded-lg border border-stone-300 text-sm font-medium text-stone-700 hover:bg-stone-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors"
        >
          {existingEntry ? 'Update' : 'Save'}
        </button>
      </div>

      {onDelete && (
        <button
          type="button"
          onClick={onDelete}
          className="text-xs text-red-500 hover:text-red-700 text-center transition-colors"
        >
          Delete this entry
        </button>
      )}
    </form>
  )
}
