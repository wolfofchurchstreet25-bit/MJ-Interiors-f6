'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { site } from '@/lib/site'
import { SectionHeading } from './section-heading'

export function Services() {
  const [isServicesExpanded, setIsServicesExpanded] = useState(false)

  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-16 bg-secondary">
      <div className="mx-auto max-w-6xl px-5 py-6 md:px-8 md:py-24">
        <div className="sr-only md:not-sr-only">
          <SectionHeading id="services-heading" eyebrow="Services" title="What we do" />
        </div>
        <div className="mb-5 md:hidden">
          <button
            type="button"
            aria-expanded={isServicesExpanded}
            aria-controls="services-details"
            onClick={() => setIsServicesExpanded((expanded) => !expanded)}
            className="flex w-full items-center justify-between gap-4 rounded-xl border border-services-accent/50 bg-transparent px-4 py-3 text-left font-semibold text-services-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-services-accent"
          >
            <span>Interior modeling</span>
            <ChevronDown className={`size-4 shrink-0 transition-transform ${isServicesExpanded ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
        </div>
        <div id="services-details" className={isServicesExpanded ? 'block' : 'hidden md:block'}>
          <div className="mb-10 rounded-3xl border-2 border-primary/15 bg-background p-5 md:mb-14 md:p-8">
            <div className="mb-6 flex flex-col gap-2 md:mb-7 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent md:text-sm md:tracking-[0.18em]">Interior modeling</p>
                <h3 className="mt-2 font-serif text-2xl font-semibold tracking-tight md:text-4xl">See it before it is built.</h3>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">CAD and 3D visualisations help you make confident choices about layout, colour and materials.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {site.modelingProjects.map((project) => (
                <figure key={project.src} className="overflow-hidden rounded-2xl bg-muted">
                  <img src={project.src} alt={project.title} className="aspect-[16/9] w-full object-cover" />
                  <figcaption className="px-4 py-3 text-sm font-semibold">{project.title}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          <ol className="divide-y divide-border border-y border-border">
            {site.services.map((service, index) => (
              <li key={service.title} className="grid gap-2 py-5 md:grid-cols-12 md:gap-6 md:py-8">
                <span className="text-xs text-muted-foreground tabular-nums md:col-span-1 md:text-sm" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-serif text-xl font-semibold tracking-tight md:col-span-5 md:text-2xl">{service.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground md:col-span-6 md:text-base">{service.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
