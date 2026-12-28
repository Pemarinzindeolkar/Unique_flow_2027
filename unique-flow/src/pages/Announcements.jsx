import PageHeader from '../components/PageHeader'
import Card from '../components/Card'
import { announcements } from '../data/sampleData'

export default function Announcements() {
  return (
    <div>
      <PageHeader title="Announcements" subtitle="Updates and important information" />
      <div className="max-w-3xl mx-auto px-4 py-12 space-y-4">
        {announcements.map((a) => (
          <Card key={a.id} title={a.title} subtitle={a.date}>
            {a.body}
          </Card>
        ))}
      </div>
    </div>
  )
}