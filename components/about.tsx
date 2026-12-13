import { SectionHeading } from './section-heading'

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-10 md:px-8 md:py-24">
      <div className="grid gap-6 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <SectionHeading id="about-heading" eyebrow="About" title="A small studio with a slow approach" />
        </div>
        <div className="space-y-4 text-base leading-relaxed text-muted-foreground md:col-span-7 md:space-y-5 md:pt-8 md:text-lg">
          <p>
            MJ Interiors is an interior design studio in Akshayanagar, Bengaluru. We work with a handful of clients at
            a time so every project gets our full attention, from the first sketch to the last cushion.
          </p>
          <p>
            Our spaces are built around natural materials, soft light and the way you actually live. We favour pieces
            that age well, local makers, and rooms that feel calm long after the photographs are taken.
          </p>
        </div>
      </div>
    </section>
  )
}
