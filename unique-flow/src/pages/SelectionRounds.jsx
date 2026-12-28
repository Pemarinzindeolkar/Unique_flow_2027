import { Layers } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Card from '../components/Card'
import Reveal from '../components/Reveal'
import { rounds } from '../data/sampleData'

export default function SelectionRounds() {
  return (
    <div>
      <PageHeader title="Selection rounds" subtitle="Ongoing and upcoming rounds." />
      <Reveal>
        <div className="max-w-3xl mx-auto px-5 pb-10 space-y-4">
          {rounds.map((r) => (
            <Card key={r.id} icon={Layers} title={r.name} badge={r.status}>{r.note}</Card>
          ))}
        </div>
      </Reveal>
    </div>
  )
}
