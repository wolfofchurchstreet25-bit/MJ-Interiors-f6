export function SectionHeading({ eyebrow, title, id }: { eyebrow: string; title: string; id: string }) {
  return (
    <div className="mb-10 md:mb-14">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      <h2 id={id} className="mt-3 font-serif text-3xl tracking-tight text-balance md:text-5xl">
        {title}
      </h2>
    </div>
  )
}
