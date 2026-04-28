import { Outlet } from 'react-router-dom'
import { useEntriesContext } from '../../context/EntriesContext'
import { useConsecutiveDays } from '../../hooks/useConsecutiveDays'
import NavTabs from './NavTabs'
import StreakAlert from '../alerts/StreakAlert'

export default function AppShell() {
  const { entries } = useEntriesContext()
  const { streakDays } = useConsecutiveDays(entries)

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col">
      <header className="bg-white shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-3">
          <span className="text-2xl">🐾</span>
          <div>
            <h1 className="text-lg font-bold text-stone-900 leading-tight">Luna's Poop Tracker</h1>
            <p className="text-xs text-stone-400">Daily health log</p>
          </div>
        </div>
      </header>
      <StreakAlert streakDays={streakDays} />
      <NavTabs />
      <main className="flex-1 max-w-2xl mx-auto w-full">
        <Outlet />
      </main>
    </div>
  )
}
