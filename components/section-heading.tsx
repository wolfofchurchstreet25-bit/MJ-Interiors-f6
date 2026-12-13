export function SectionHeading({ eyebrow, title, id }: { eyebrow: string; title: string; id: string }) {
  return (
    <div className="mb-7 md:mb-14">
      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent md:text-xs md:tracking-[0.2em]">{eyebrow}</p>
      <h2 id={id} className="mt-2 font-serif text-2xl tracking-tight text-balance md:mt-3 md:text-5xl">
        {title}
      </h2>
    </div>
  )
}
