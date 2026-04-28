import { createContext, useContext, useState, type ReactNode } from 'react'
import { storageAdapter } from '../storage'
import type { EntryMap, LogEntry } from '../types'

interface EntriesContextValue {
  entries: EntryMap
  saveEntry: (entry: LogEntry) => void
  deleteEntry: (date: string) => void
}

const EntriesContext = createContext<EntriesContextValue | null>(null)

export function EntriesProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<EntryMap>(() =>
    storageAdapter.getAllEntries()
  )

  function saveEntry(entry: LogEntry) {
    storageAdapter.saveEntry(entry)
    setEntries(storageAdapter.getAllEntries())
  }

  function deleteEntry(date: string) {
    storageAdapter.deleteEntry(date)
    setEntries(storageAdapter.getAllEntries())
  }

  return (
    <EntriesContext.Provider value={{ entries, saveEntry, deleteEntry }}>
      {children}
    </EntriesContext.Provider>
  )
}

export function useEntriesContext(): EntriesContextValue {
  const ctx = useContext(EntriesContext)
  if (!ctx) throw new Error('useEntriesContext must be used within EntriesProvider')
  return ctx
}
