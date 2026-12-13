'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { site } from '@/lib/site'
import { SectionHeading } from './section-heading'

export function Services() {
  const [isModelingExpanded, setIsModelingExpanded] = useState(false)

  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-16 bg-secondary">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <SectionHeading id="services-heading" eyebrow="Services" title="What we do" />
        <div className="mb-14 rounded-3xl bg-background p-5 md:mb-20 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">Interior modeling</p>
              <h3 className="mt-2 font-serif text-3xl tracking-tight md:text-4xl">See it before it is built.</h3>
            </div>
            <button
              type="button"
              aria-expanded={isModelingExpanded}
              aria-controls="modeling-details"
              onClick={() => setIsModelingExpanded((expanded) => !expanded)}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border px-3 py-2 text-xs font-medium md:hidden"
            >
              {isModelingExpanded ? 'Hide models' : 'View models'}
              <ChevronDown className={`size-4 transition-transform ${isModelingExpanded ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
          </div>
          <div
            id="modeling-details"
            className={`${isModelingExpanded ? 'mt-5' : 'hidden'} md:mt-7 md:block`}
          >
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              CAD and 3D visualisations help you make confident choices about layout, colour and materials.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              {site.modelingProjects.map((project) => (
                <figure key={project.src} className="overflow-hidden rounded-2xl bg-muted">
                  <img src={project.src} alt={project.title} className="aspect-[16/9] w-full object-cover" />
                  <figcaption className="px-4 py-3 text-sm font-medium">{project.title}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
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
