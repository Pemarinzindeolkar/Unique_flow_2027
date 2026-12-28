import PageHeader from '../components/PageHeader'
import Card from '../components/Card'
import { liveSessions } from '../data/sampleData'

export default function LiveSchedule() {
  return (
    <div>
      <PageHeader title="Live schedule" subtitle="Upcoming TikTok live sessions" />
      <div className="max-w-3xl mx-auto px-4 py-12 space-y-4">
        {liveSessions.map((s) => (
          <Card key={s.id} title={s.title} subtitle={`${s.date} at ${s.time}`} badge="TikTok Live">
            Hosted by {s.host}
          </Card>
        ))}
      </div>
    </div>
  )
}