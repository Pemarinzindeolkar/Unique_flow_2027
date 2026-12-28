import { Megaphone } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Card from '../components/Card'
import Reveal from '../components/Reveal'
import { announcements } from '../data/sampleData'

export default function Announcements() {
  return (
    <div>
      <PageHeader title="Announcements" subtitle="Updates and important information." />
      <Reveal>
        <div className="max-w-3xl mx-auto px-5 pb-10 space-y-4">
          {announcements.map((a) => (
            <Card key={a.id} icon={Megaphone} title={a.title} subtitle={a.date}>{a.body}</Card>
          ))}
        </div>
      </Reveal>
    </div>
  )
}
