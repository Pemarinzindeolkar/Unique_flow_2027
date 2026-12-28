import PageHeader from '../components/PageHeader'
import { gallery } from '../data/sampleData'

export default function Gallery() {
  return (
    <div>
      <PageHeader title="Gallery" subtitle="Event photos and performance highlights" />
      <div className="max-w-6xl mx-auto px-4 py-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {gallery.map((g) => (
          <figure key={g.id} className="bg-flow-gray rounded-xl overflow-hidden border border-flow-yellow/20 hover:border-flow-yellow transition">
            <img src={g.src} alt={g.caption} className="w-full h-48 object-cover" />
            <figcaption className="p-3 text-sm text-flow-muted">{g.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}