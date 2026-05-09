import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Server, Settings } from 'lucide-react'

const tabs = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/backend', label: 'Backend Learning', icon: Server },
  { to: '/settings', label: 'Settings', icon: Settings }
]

export default function Nav() {
  return (
    <div className="flex gap-1 border-b border-border1 my-6 overflow-x-auto -mx-5 px-5">
      {tabs.map(t => {
        const Icon = t.icon
        return (
          <NavLink
            key={t.to}
            to={t.to}
            end={t.to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold border-b-2 -mb-px transition-colors whitespace-nowrap ${
                isActive
                  ? 'text-accent border-accent'
                  : 'text-muted border-transparent hover:text-text1'
              }`
            }
          >
            <Icon size={15} />
            {t.label}
          </NavLink>
        )
      })}
    </div>
  )
}
