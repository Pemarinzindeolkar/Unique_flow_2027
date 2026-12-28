export default function PageHeader({ title, subtitle }) {
    return (
      <div className="bg-flow-gray border-b-4 border-flow-yellow py-12 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-black text-flow-yellow uppercase">{title}</h1>
        {subtitle && <p className="text-flow-muted mt-2">{subtitle}</p>}
      </div>
    )
  }