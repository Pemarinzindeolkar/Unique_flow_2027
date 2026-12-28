import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const links = [
  ['/', 'Home'], ['/about', 'About'], ['/judges', 'Judges'], ['/rappers', 'Rappers'],
  ['/live', 'Live'], ['/rounds', 'Rounds'], ['/selected', 'Selected'],
  ['/announcements', 'News'], ['/gallery', 'Gallery'], ['/contact', 'Contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 bg-ink/90 backdrop-blur border-b border-line">
      <div className="max-w-6xl mx-auto px-5 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="The Unique Flow" className="h-12 w-12 rounded-full object-cover" />
          <span className="font-display text-2xl tracking-wide">The Unique Flow</span>
        </Link>
        <button className="lg:hidden p-2" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        <nav className={`${open ? 'flex' : 'hidden'} lg:flex flex-col lg:flex-row lg:items-center gap-1 lg:gap-5 absolute lg:static top-20 inset-x-0 bg-ink lg:bg-transparent border-b lg:border-0 border-line p-5 lg:p-0`}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-sm py-1 border-b ${isActive ? 'text-cream border-gold' : 'text-sand border-transparent hover:text-cream'}`}>
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
