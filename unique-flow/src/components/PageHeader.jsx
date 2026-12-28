export default function PageHeader({ title, subtitle }) {
  return (
    <header className="max-w-6xl mx-auto px-5 pt-20 pb-10 page-in">
      <div className="h-px w-16 bg-gold mb-6" />
      <h1 className="text-5xl md:text-7xl">{title}</h1>
      {subtitle && <p className="text-sand text-lg mt-4 max-w-xl">{subtitle}</p>}
    </header>
  )
}
