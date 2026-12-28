export default function PageHeader({ title, subtitle }) {
  return (
    <header className="max-w-6xl mx-auto px-4 pt-16 pb-6 border-b-8 border-flow-yellow">
      <h1 className="text-6xl md:text-8xl">{title}</h1>
      {subtitle && <p className="text-flow-muted text-lg mt-3">{subtitle}</p>}
    </header>
  )
}
