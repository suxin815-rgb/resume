export function SectionHeader({ index, title, subtitle }) {
  return (
    <div className="mb-7 flex items-baseline justify-between border-b border-[#E5DDD0] pb-3">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-xs tracking-widest text-[#8C5A3C]">
          {index}
        </span>
        <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#1F1D1A]">
          {title}
        </h2>
      </div>
      <span className="font-serif text-xs italic tracking-wider text-[#78716C]">
        {subtitle}
      </span>
    </div>
  )
}
