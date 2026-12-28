import { Radio } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Card from '../components/Card'
import Reveal from '../components/Reveal'
import { liveSessions } from '../data/sampleData'

export default function LiveSchedule() {
  return (
    <div>
      <PageHeader title="Live schedule" subtitle="Upcoming sessions on TikTok Live." />
      <Reveal>
        <div className="max-w-3xl mx-auto px-5 pb-10 space-y-4">
          {liveSessions.map((s) => (
            <Card key={s.id} icon={Radio} title={s.title} subtitle={`${s.date} at ${s.time}`} badge="TikTok Live">Hosted by {s.host}</Card>
          ))}
        </div>
      </Reveal>
    </div>
  )
}
