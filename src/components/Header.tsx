import { useState } from 'react'
import { Menu as MenuIcon, X, Calendar } from 'lucide-react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reserve', href: '#reserve' },
  { label: 'Contact', href: '#contact' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-30 border-b border-black/10 bg-[var(--color-paper)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-4">
        <p className="text-xl font-bold tracking-tight">THE URBAN PLATE</p>
        <nav className="ml-auto hidden items-center gap-7 sm:flex" aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium hover:text-[var(--color-accent)]">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#reserve"
          className="ml-auto hidden items-center gap-1.5 rounded-full bg-[var(--color-ink)] px-4 py-2 text-sm font-semibold text-white sm:ml-0 sm:flex"
        >
          <Calendar className="h-4 w-4" aria-hidden="true" /> Reserve a Table
        </a>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu" className="ml-auto sm:hidden">
          {open ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-black/10 px-5 py-4 sm:hidden" aria-label="Mobile">
          <ul className="space-y-3">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="text-sm font-medium">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
