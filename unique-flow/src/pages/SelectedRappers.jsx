import { BadgeCheck } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Card from '../components/Card'
import Reveal from '../components/Reveal'
import { rappers } from '../data/sampleData'

export default function SelectedRappers() {
  const selected = rappers.filter((r) => r.status === 'Selected')
  return (
    <div>
      <PageHeader title="Selected rappers" subtitle="Moving on to the next round." />
      <Reveal>
        <div className="max-w-6xl mx-auto px-5 pb-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {selected.map((r) => (
            <Card key={r.id} icon={BadgeCheck} title={r.name} subtitle={r.city}>{r.bio}</Card>
          ))}
        </div>
      </Reveal>
    </div>
  )
}
