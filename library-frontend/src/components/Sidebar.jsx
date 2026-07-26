import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Dashboard', icon: '▤' },
  { to: '/books', label: 'Books', icon: '📖' },
  { to: '/members', label: 'Members', icon: '🪪' },
  { to: '/borrow', label: 'Borrow Book', icon: '➜' },
  { to: '/return', label: 'Return Book', icon: '⟲' },
  { to: '/history', label: 'Borrow History', icon: '☰' },
]

export default function Sidebar() {
  return (
    <aside className="hidden w-60 shrink-0 bg-ink text-parchment md:flex md:flex-col">
      <div className="border-b border-white/10 px-6 py-5">
        <p className="font-display text-xl font-semibold tracking-tight text-paper">Athenaeum</p>
        <p className="text-xs uppercase tracking-widest text-brass-light">Library System</p>
      </div>

      <nav className="flex-1 px-3 py-4">
        <ul className="space-y-1">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-white/10 text-paper'
                      : 'text-parchment/70 hover:bg-white/5 hover:text-paper'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {/* Signature "catalog tab" indicator for the active page */}
                    {isActive && (
                      <span className="absolute -left-3 h-6 w-1.5 rounded-r-sm bg-brass" />
                    )}
                    <span aria-hidden="true">{link.icon}</span>
                    {link.label}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      
    </aside>
  )
}
