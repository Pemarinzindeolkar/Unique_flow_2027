import { Link } from 'react-router-dom'
import Card from '../components/Card'
import { announcements, liveSessions } from '../data/sampleData'

export default function Home() {
  return (
    <div>
      <section className="bg-flow-yellow text-flow-black">
        <div className="max-w-6xl mx-auto px-4 pt-12 pb-10">
          <h1 className="uppercase text-[clamp(5rem,21vw,17rem)] leading-[0.82]">
            <span className="block">Unique</span>
            <span className="block text-right">Flow</span>
          </h1>
          <div className="mt-8 pt-6 border-t-4 border-flow-black flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="text-xl font-semibold max-w-md">Kids and adults, one mic. Bring your bars and battle your way to the final round.</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/live" className="bg-flow-black text-flow-yellow font-extrabold px-6 py-3 hover:bg-flow-gray">See live sessions</Link>
              <Link to="/rappers" className="border-2 border-flow-black font-extrabold px-6 py-3 hover:bg-flow-black hover:text-flow-yellow">Meet the rappers</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-5 gap-12">
        <div className="md:col-span-3">
          <h2 className="mb-6">Next on TikTok Live</h2>
          {liveSessions.map((s) => (
            <Card key={s.id} title={s.title} subtitle={`${s.date} at ${s.time}`}>Hosted by {s.host}</Card>
          ))}
        </div>
        <div className="md:col-span-2">
          <h2 className="mb-6">News</h2>
          {announcements.map((a) => (
            <Card key={a.id} title={a.title} subtitle={a.date}>{a.body}</Card>
          ))}
        </div>
      </section>
    </div>
  )
}
