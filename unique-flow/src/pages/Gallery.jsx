import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { gallery } from '../data/sampleData'

export default function Gallery() {
  return (
    <div>
      <PageHeader title="Gallery" subtitle="Event photos and performance highlights." />
      <Reveal>
        <div className="max-w-6xl mx-auto px-5 pb-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery.map((g) => (
            <figure key={g.id} className="group overflow-hidden rounded-lg border border-line">
              <img src={g.src} alt={g.caption}
                className="w-full h-56 object-cover sepia-[.35] group-hover:sepia-0 group-hover:scale-105 transition duration-500" />
              <figcaption className="p-4 text-sm text-sand bg-ink-soft">{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      </Reveal>
    </div>
  )
}
