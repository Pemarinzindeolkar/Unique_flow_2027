import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/judges', 'Judges'],
  ['/rappers', 'Rappers'],
  ['/live', 'Live'],
  ['/rounds', 'Rounds'],
  ['/selected', 'Selected'],
  ['/announcements', 'News'],
  ['/gallery', 'Gallery'],
  ['/contact', 'Contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="bg-flow-black border-b border-flow-yellow/30 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <span className="text-flow-yellow font-black text-xl tracking-widest">UNIQUE FLOW</span>
        <button className="md:hidden text-flow-yellow" onClick={() => setOpen(!open)}>Menu</button>
        <nav className={`${open ? 'flex' : 'hidden'} md:flex flex-col md:flex-row absolute md:static top-14 left-0 right-0 bg-flow-black md:bg-transparent p-4 md:p-0 gap-3 md:gap-5`}>
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-sm uppercase tracking-wide ${isActive ? 'text-flow-yellow' : 'text-white hover:text-flow-yellow'}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}