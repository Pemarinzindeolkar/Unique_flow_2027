import { useState } from 'react'
import { Search, MapPin } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Card from '../components/Card'
import { rappers } from '../data/sampleData'

export default function Rappers() {
  const [query, setQuery] = useState('')
  const shown = rappers.filter((r) => r.name.toLowerCase().includes(query.toLowerCase()))

  return (
    <div>
      <PageHeader title="Rappers" subtitle="Everyone who is in the competition." />
      <div className="max-w-6xl mx-auto px-5 pb-10 page-in">
        <div className="relative w-full md:w-80 mb-8">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-clay" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name"
            className="w-full bg-ink-soft border border-line focus:border-gold outline-none rounded-full pl-10 pr-4 py-2.5" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {shown.map((r) => (
            <Card key={r.id} icon={MapPin} title={r.name} subtitle={r.city} badge={r.status}>{r.bio}</Card>
          ))}
        </div>
        {shown.length === 0 && <p className="text-sand">No rapper matches that name.</p>}
      </div>
    </div>
  )
}
