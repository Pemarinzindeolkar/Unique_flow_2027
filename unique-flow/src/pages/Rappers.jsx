import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import Card from '../components/Card'
import { rappers } from '../data/sampleData'

export default function Rappers() {
  const [query, setQuery] = useState('')
  const shown = rappers.filter((r) =>
    r.name.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div>
      <PageHeader title="Rappers" subtitle="Everyone who is in the game" />
      <div className="max-w-6xl mx-auto px-4 py-12">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name"
          className="w-full md:w-80 bg-flow-gray border border-flow-yellow/30 focus:border-flow-yellow outline-none rounded-lg px-4 py-2 mb-8"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {shown.map((r) => (
            <Card key={r.id} title={r.name} subtitle={r.city} badge={r.status}>
              {r.bio}
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}