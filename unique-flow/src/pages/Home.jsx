import { Link } from 'react-router-dom'
import { CalendarDays, Megaphone, Mic2, Trophy } from 'lucide-react'
import Card from '../components/Card'
import Reveal from '../components/Reveal'
import { lazy, Suspense } from 'react'
import Typewriter from '../components/Typewriter'
import { announcements, liveSessions } from '../data/sampleData'

const MicScene = lazy(() => import('../components/MicScene'))

const facts = [
  [Mic2, 'Open to all ages', 'Kids and adults can take part.'],
  [Trophy, 'Three rounds', 'Judges select who moves forward.'],
  [CalendarDays, 'Live on TikTok', 'Watch every session as it happens.'],
]

export default function Home() {
  return (
    <div>
      <section className="max-w-6xl mx-auto px-5 pt-16 pb-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-gold text-sm mb-4">Online rap competition</p>
          <h1 className="text-6xl md:text-8xl min-h-[2.1em]"><Typewriter text="The Unique Flow" /></h1>
          <p className="text-sand text-lg mt-6 max-w-md page-in" style={{ animationDelay: '1.8s' }}>
            Kids and adults, one stage. Bring your bars, face the judges and rap your way to the final round.
          </p>
          <div className="flex flex-wrap gap-3 mt-8 page-in" style={{ animationDelay: '2.1s' }}>
            <Link to="/live" className="bg-cream text-ink font-medium px-6 py-3 rounded-full hover:bg-butter transition-colors">See live sessions</Link>
            <Link to="/rappers" className="border border-sand/50 px-6 py-3 rounded-full hover:border-gold transition-colors">Meet the rappers</Link>
          </div>
        </div>
        <div className="relative h-105 md:h-130 page-in" style={{ animationDelay: '0.4s' }}>
          <Suspense fallback={<img src="/logo.png" alt="The Unique Flow rap competition seal" className="w-64 mx-auto rounded-full" />}>
            <MicScene />
          </Suspense>
        </div>
      </section>

      <Reveal>
        <section className="border-y border-line bg-ink-soft">
          <div className="max-w-6xl mx-auto px-5 py-10 grid sm:grid-cols-3 gap-8 text-sm">
            {facts.map(([Icon, title, text]) => (
              <div key={title} className="flex gap-3">
                <Icon className="text-gold shrink-0" />
                <p><span className="block font-medium">{title}</span><span className="text-sand">{text}</span></p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="max-w-6xl mx-auto px-5 py-20 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl mb-6">Upcoming live sessions</h2>
            <div className="space-y-4">
              {liveSessions.map((s) => (
                <Card key={s.id} icon={CalendarDays} title={s.title} subtitle={`${s.date} at ${s.time}`}>Hosted by {s.host}</Card>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-4xl mb-6">Latest news</h2>
            <div className="space-y-4">
              {announcements.map((a) => (
                <Card key={a.id} icon={Megaphone} title={a.title} subtitle={a.date}>{a.body}</Card>
              ))}
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  )
}
