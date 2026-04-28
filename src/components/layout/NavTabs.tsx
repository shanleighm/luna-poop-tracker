import { Link, useLocation } from 'react-router-dom'

export default function NavTabs() {
  const { pathname } = useLocation()

  const tabs = [
    { to: '/calendar', label: '📅 Calendar' },
    { to: '/list', label: '📋 List' },
  ]

  return (
    <div className="flex border-b border-stone-200 bg-white">
      {tabs.map(({ to, label }) => {
        const active = pathname.startsWith(to)
        return (
          <Link
            key={to}
            to={to}
            className={`px-6 py-3 text-sm font-medium transition-colors ${
              active
                ? 'border-b-2 border-indigo-600 text-indigo-600'
                : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            {label}
          </Link>
        )
      })}
    </div>
  )
}
