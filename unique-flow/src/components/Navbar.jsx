import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  ['/', 'Home'], ['/about', 'About'], ['/judges', 'Judges'], ['/rappers', 'Rappers'],
  ['/live', 'Live'], ['/rounds', 'Rounds'], ['/selected', 'Selected'],
  ['/announcements', 'News'], ['/gallery', 'Gallery'], ['/contact', 'Contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 bg-flow-black border-b border-flow-paper/10">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="font-display font-black text-3xl text-flow-yellow">Unique Flow</Link>
        <button className="lg:hidden font-extrabold" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav className={`${open ? 'flex' : 'hidden'} lg:flex flex-col lg:flex-row gap-1 absolute lg:static top-16 inset-x-0 bg-flow-black p-4 lg:p-0`}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `px-2.5 py-1 text-sm font-semibold ${isActive ? 'bg-flow-yellow text-flow-black' : 'text-flow-muted hover:text-flow-paper'}`}>
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
