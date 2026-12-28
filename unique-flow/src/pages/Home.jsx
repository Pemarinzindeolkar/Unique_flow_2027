import { Link } from 'react-router-dom'
import Card from '../components/Card'
import { announcements, liveSessions } from '../data/sampleData'

export default function Home() {
  return (
    <div>
      <section className="py-24 px-4 text-center bg-linear-to-b from-flow-gray to-flow-black">
        <p className="text-flow-yellow tracking-[0.4em] text-sm">ONLINE RAP COMPETITION</p>
        <h1 className="text-5xl md:text-7xl font-black mt-4">
          UNIQUE <span className="text-flow-yellow">FLOW</span>
        </h1>
        <p className="text-flow-muted max-w-xl mx-auto mt-6">
        YOUR VOICE. YOUR RHYTHM. YOUR LEGACY.</p>
        <p>Every dream deserves a stage. Every talent deserves a chance. Step up, own your moment, and let the world remember your flow.
        </p>
        <div className="mt-8 flex gap-4 justify-center">
          <Link to="/live" className="bg-flow-yellow text-flow-black font-bold px-6 py-3 rounded-lg hover:opacity-90">
            Live schedule
          </Link>
          <Link to="/about" className="border border-flow-yellow text-flow-yellow font-bold px-6 py-3 rounded-lg hover:bg-flow-yellow hover:text-flow-black">
            About us
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-flow-yellow mb-4">Upcoming live sessions</h2>
          <div className="space-y-4">
            {liveSessions.map((s) => (
              <Card key={s.id} title={s.title} subtitle={`${s.date} at ${s.time}`}>
                Hosted by {s.host}
              </Card>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-flow-yellow mb-4">Latest news</h2>
          <div className="space-y-4">
            {announcements.map((a) => (
              <Card key={a.id} title={a.title} subtitle={a.date}>
                {a.body}
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}