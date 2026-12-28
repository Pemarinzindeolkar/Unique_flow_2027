import { Link } from 'react-router-dom'
import { Mail, Camera, CirclePlay, Music2, Facebook } from 'lucide-react'

const quickLinks = [
  ['/about', 'About'], ['/judges', 'Judges'], ['/rappers', 'Rappers'],
  ['/live', 'Live schedule'], ['/rounds', 'Selection rounds'], ['/gallery', 'Gallery'],
]

const socials = [
  { label: 'TikTok', href: '#', icon: Music2 },
  { label: 'Instagram', href: '#', icon: Camera },
  { label: 'Facebook', href: '#', icon: Facebook },
  { label: 'YouTube', href: '#', icon: CirclePlay },
]

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-line mt-24 bg-ink-soft">
      <div className="max-w-6xl mx-auto px-5 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="" className="h-14 w-14 rounded-full object-cover" />
            <p className="font-display text-3xl">The Unique Flow</p>
          </div>
          <p className="text-sand text-sm mt-4 max-w-sm">
            An online rap competition for kids and adults. Watch live, follow the rounds and cheer on your favourite rapper.
          </p>
          <div className="flex gap-3 mt-6">
            {socials.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                className="h-10 w-10 grid place-items-center rounded-full border border-line text-sand hover:text-butter hover:border-gold transition-colors">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display text-xl mb-4">Explore</h2>
          <ul className="space-y-2 text-sm text-sand">
            {quickLinks.map(([to, label]) => (
              <li key={to}><Link to={to} className="hover:text-cream">{label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-xl mb-4">Get in touch</h2>
          <ul className="space-y-2 text-sm text-sand">
            <li>
              <a href="mailto:hello@uniqueflow.com" className="flex items-center gap-2 hover:text-cream">
                <Mail size={16} className="text-gold" /> hello@uniqueflow.com
              </a>
            </li>
            <li><Link to="/contact" className="hover:text-cream">Contact form</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="max-w-6xl mx-auto px-5 py-5 flex flex-col sm:flex-row gap-2 justify-between text-xs text-clay">
          <p>© {year} The Unique Flow. All rights reserved.</p>
          <p>Designed and built by young minds.</p>
        </div>
      </div>
    </footer>
  )
}
