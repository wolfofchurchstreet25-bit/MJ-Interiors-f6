import { site } from '@/lib/site'
import { SectionHeading } from './section-heading'

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-16 bg-secondary">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <SectionHeading id="services-heading" eyebrow="Services" title="What we do" />
        <ol className="divide-y divide-border border-y border-border">
          {site.services.map((service, index) => (
            <li key={service.title} className="grid gap-2 py-6 md:grid-cols-12 md:gap-6 md:py-8">
              <span className="text-sm text-muted-foreground tabular-nums md:col-span-1" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="font-serif text-2xl tracking-tight md:col-span-5">{service.title}</h3>
              <p className="leading-relaxed text-muted-foreground md:col-span-6">{service.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
