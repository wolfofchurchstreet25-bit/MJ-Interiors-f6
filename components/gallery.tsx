'use client'

import { useState } from 'react'
import { site } from '@/lib/site'
import { SectionHeading } from './section-heading'

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section id="work" aria-labelledby="work-heading" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-10 md:px-8 md:py-24">
      <SectionHeading id="work-heading" eyebrow="Selected work" title="Recent projects" />
      <div className="mb-4 flex items-center justify-center gap-2 md:hidden" role="group" aria-label="Choose a project">
        {site.projects.slice(0, 4).map((project, index) => (
          <button
            key={project.src}
            type="button"
            aria-label={`Show ${project.title}`}
            aria-current={index === activeIndex ? 'true' : undefined}
            onClick={() => setActiveIndex(index)}
            className={`h-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${index === activeIndex ? 'w-6 bg-accent' : 'w-2.5 bg-border hover:bg-muted-foreground'}`}
          />
        ))}
      </div>
      <ul aria-label="Selected interior projects" className="grid grid-cols-1 gap-5 md:grid-cols-4 md:gap-5">
        {site.projects.slice(0, 4).map((project, index) => (
          <li
            key={project.src}
            className={index === activeIndex ? 'block md:block' : 'hidden md:block'}
          >
            <figure>
              <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-muted md:aspect-[4/5]">
                <img
                  src={project.src}
                  alt={`${project.title} interior design project`}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <figcaption className="mt-3">
                <span className="block text-sm font-medium">{project.title}</span>
                {project.description && (
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </span>
                )}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
