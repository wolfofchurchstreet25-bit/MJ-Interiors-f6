import Image from 'next/image'
import { site } from '@/lib/site'
import { SectionHeading } from './section-heading'

export function Gallery() {
  return (
    <section id="work" aria-labelledby="work-heading" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-16 md:px-8 md:py-24">
      <SectionHeading id="work-heading" eyebrow="Selected work" title="Recent projects" />
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        {site.projects.map((project) => (
          <li key={project.src}>
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-muted">
                <Image
                  src={project.src || '/placeholder.svg'}
                  alt={`${project.title} project in ${project.location}`}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <figcaption className="mt-3">
                <span className="block text-sm font-medium">{project.title}</span>
                <span className="block text-xs text-muted-foreground">{project.location}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
