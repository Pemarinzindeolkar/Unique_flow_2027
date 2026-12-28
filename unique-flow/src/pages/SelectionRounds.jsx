import PageHeader from '../components/PageHeader'
import Card from '../components/Card'
import { rounds } from '../data/sampleData'

export default function SelectionRounds() {
  return (
    <div>
      <PageHeader title="Selection rounds" subtitle="Ongoing and upcoming rounds" />
      <div className="max-w-3xl mx-auto px-4 py-12 space-y-4">
        {rounds.map((r) => (
          <Card key={r.id} title={r.name} badge={r.status}>
            {r.note}
          </Card>
        ))}
      </div>
    </div>
  )
}