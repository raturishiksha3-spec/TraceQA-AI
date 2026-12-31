import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Requirements', to: '/requirements' },
  { label: 'Login', to: '/login' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location.pathname])

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-100 hover:text-ink'}`

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8" aria-label="Main navigation">
        <Link to="/" className="flex shrink-0 items-center gap-2.5 text-lg font-bold tracking-tight">
          <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-lg bg-brand-700 text-xl text-white">✓</span>
          TraceQA <span className="-ml-1 text-brand-700">AI</span>
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {links.map(({ label, to }) => <NavLink key={to} to={to} end={to === '/'} className={linkClass}>{label}</NavLink>)}
        </div>
        <Link to="/login" aria-label="Open account login" title="Account" className="hidden h-9 w-9 shrink-0 place-items-center rounded-full border border-slate-200 bg-slate-50 font-semibold text-brand-700 md:grid">T</Link>
        <button type="button" className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 md:hidden" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-controls="mobile-navigation">
          {open ? 'Close ✕' : 'Menu ☰'}
        </button>
      </nav>
      {open && (
        <div id="mobile-navigation" className="mx-auto flex max-w-6xl flex-col gap-1 border-t border-slate-100 px-5 pb-4 pt-2 md:hidden">
          {links.map(({ label, to }) => <NavLink key={to} to={to} end={to === '/'} className={linkClass} onClick={() => setOpen(false)}>{label}</NavLink>)}
        </div>
      )}
    </header>
  )
}
