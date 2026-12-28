export default function Card({ title, subtitle, children, badge }) {
  return (
    <article className="border-t-2 border-flow-paper/20 hover:border-flow-yellow pt-4 pb-6 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-3xl">{title}</h3>
        {badge && <span className="text-xs font-extrabold bg-flow-yellow text-flow-black px-2 py-1 whitespace-nowrap">{badge}</span>}
      </div>
      {subtitle && <p className="text-flow-yellow font-semibold text-sm mt-1">{subtitle}</p>}
      <div className="text-flow-muted mt-2">{children}</div>
    </article>
  )
}
