export default function Card({ title, subtitle, children, badge, icon: Icon }) {
  return (
    <article className="bg-ink-soft border border-line hover:border-gold/60 rounded-lg p-6 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          {Icon && <Icon size={20} className="text-gold shrink-0" />}
          <h3 className="text-2xl">{title}</h3>
        </div>
        {badge && <span className="text-xs font-medium bg-butter text-ink px-2.5 py-1 rounded-full whitespace-nowrap">{badge}</span>}
      </div>
      {subtitle && <p className="text-sand text-sm mt-2">{subtitle}</p>}
      <div className="text-sand text-[15px] mt-3">{children}</div>
    </article>
  )
}
