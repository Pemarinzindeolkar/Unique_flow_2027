import { Gavel } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Card from '../components/Card'
import Reveal from '../components/Reveal'
import { judges } from '../data/sampleData'

export default function Judges() {
  return (
    <div>
      <PageHeader title="Judges" subtitle="The people behind the scores." />
      <Reveal>
        <div className="max-w-6xl mx-auto px-5 pb-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {judges.map((j) => (
            <Card key={j.id} icon={Gavel} title={j.name} subtitle={j.role}>{j.bio}</Card>
          ))}
        </div>
      </Reveal>
    </div>
  )
}
