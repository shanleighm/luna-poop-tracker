import { useEffect } from 'react'
import type { LogEntry } from '../../types'
import LogForm from './LogForm'

interface Props {
  isOpen: boolean
  defaultDate: Date
  existingEntry?: LogEntry
  onClose: () => void
  onSave: (entry: LogEntry) => void
  onDelete?: () => void
}

export default function LogModal({ isOpen, defaultDate, existingEntry, onClose, onSave, onDelete }: Props) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full sm:max-w-md mx-auto bg-white rounded-t-2xl sm:rounded-2xl shadow-xl p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-bold text-stone-900">
            {existingEntry ? 'Edit Entry' : 'Log Activity'}
          </h2>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-stone-700 text-xl leading-none transition-colors"
            aria-label="Close"
          >
            ✕
          </button>
        </div>
        <LogForm
          defaultDate={defaultDate}
          existingEntry={existingEntry}
          onSubmit={(entry) => { onSave(entry); onClose() }}
          onCancel={onClose}
          onDelete={onDelete ? () => { onDelete(); onClose() } : undefined}
        />
      </div>
    </div>
  )
}
