import PageHeader from '../components/PageHeader'
import Card from '../components/Card'
import { judges } from '../data/sampleData'

export default function Judges() {
  return (
    <div>
      <PageHeader title="Judges" subtitle="The people behind the scores" />
      <div className="max-w-6xl mx-auto px-4 py-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {judges.map((j) => (
          <Card key={j.id} title={j.name} subtitle={j.role}>
            {j.bio}
          </Card>
        ))}
      </div>
    </div>
  )
}