import PageHeader from '../components/PageHeader'
import Card from '../components/Card'
import { rappers } from '../data/sampleData'

export default function SelectedRappers() {
  const selected = rappers.filter((r) => r.status === 'Selected')
  return (
    <div>
      <PageHeader title="Selected rappers" subtitle="Moving on to the next round" />
      <div className="max-w-6xl mx-auto px-4 py-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {selected.map((r) => (
          <Card key={r.id} title={r.name} subtitle={r.city} badge="Selected">
            {r.bio}
          </Card>
        ))}
      </div>
    </div>
  )
}