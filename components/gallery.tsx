import { site } from '@/lib/site'
import { SectionHeading } from './section-heading'

export function Gallery() {
  return (
    <section id="work" aria-labelledby="work-heading" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-16 md:px-8 md:py-24">
      <SectionHeading id="work-heading" eyebrow="Selected work" title="Recent projects" />
      <ul
        aria-label="Selected interior projects"
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 sm:gap-5 md:grid md:grid-cols-4 md:overflow-visible md:pb-0"
      >
        {site.projects.slice(0, 4).map((project) => (
          <li key={project.src} className="w-[82%] shrink-0 snap-start sm:w-[70%] md:w-auto">
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-muted">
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
