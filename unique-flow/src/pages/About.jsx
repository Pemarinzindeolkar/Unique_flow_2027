import PageHeader from '../components/PageHeader'

export default function About() {
  return (
    <div>
      <PageHeader title="About us" subtitle="The story behind Unique Flow" />
      <div className="max-w-3xl mx-auto px-4 py-12 space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-flow-yellow">Background</h2>
          <p className="text-flow-muted mt-2">
            Unique Flow started as a rap competition on TikTok. Now it has a home of its own.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-flow-yellow">Purpose</h2>
          <p className="text-flow-muted mt-2">
            Give young and old voices a real stage, with fair judging and a clear path from first round to final.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-flow-yellow">Mission</h2>
          <p className="text-flow-muted mt-2">
            Grow rap talent, build community, and keep every performer visible and respected.
          </p>
        </section>
      </div>
    </div>
  )
}