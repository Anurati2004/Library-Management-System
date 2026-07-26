import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/books', label: 'Books' },
  { to: '/members', label: 'Members' },
  { to: '/borrow', label: 'Borrow Book' },
  { to: '/return', label: 'Return Book' },
  { to: '/history', label: 'Borrow History' },
]

export default function Navbar({ title }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-ink50 bg-paper/95 backdrop-blur">
      <div className="flex items-center justify-between px-4 py-3 md:px-8">
        <div className="flex items-center gap-3">
          <button
            className="text-xl text-ink md:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle navigation"
          >
            ☰
          </button>
          <h1 className="font-display text-xl font-semibold text-ink">{title}</h1>
        </div>
      
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <nav className="border-t border-ink50 bg-paper px-4 py-2 md:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-md px-3 py-2 text-sm font-medium ${
                      isActive ? 'bg-ink text-paper' : 'text-ink/70 hover:bg-ink50'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
