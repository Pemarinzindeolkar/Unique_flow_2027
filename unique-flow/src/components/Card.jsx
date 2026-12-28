export default function Card({ title, subtitle, children, badge }) {
    return (
      <div className="bg-flow-gray border border-flow-yellow/20 hover:border-flow-yellow rounded-xl p-5 transition">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold text-white">{title}</h3>
          {badge && (
            <span className="text-xs bg-flow-yellow text-flow-black font-bold px-2 py-1 rounded-full whitespace-nowrap">
              {badge}
            </span>
          )}
        </div>
        {subtitle && <p className="text-flow-yellow text-sm mt-1">{subtitle}</p>}
        <div className="text-flow-muted text-sm mt-3">{children}</div>
      </div>
    )
  }