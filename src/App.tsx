import { Navigate, Route, Routes } from 'react-router-dom'
import AppShell from './components/layout/AppShell'
import CalendarPage from './pages/CalendarPage'
import ListPage from './pages/ListPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AppShell />}>
        <Route index element={<Navigate to="/calendar" replace />} />
        <Route path="calendar" element={<CalendarPage />} />
        <Route path="list" element={<ListPage />} />
      </Route>
    </Routes>
  )
}
