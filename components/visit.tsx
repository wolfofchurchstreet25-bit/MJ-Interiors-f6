import { ArrowUpRight } from 'lucide-react'
import { site } from '@/lib/site'
import { SectionHeading } from './section-heading'

export function Visit() {
  return (
    <section id="visit" aria-labelledby="visit-heading" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <SectionHeading id="visit-heading" eyebrow="Visit" title="Hours & location" />
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="text-sm font-medium uppercase tracking-[0.15em] text-muted-foreground">Opening hours</h3>
            <dl className="mt-5 divide-y divide-border">
              {site.hours.map((row) => (
                <div key={row.days} className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between">
                  <dt className="font-medium">{row.days}</dt>
                  <dd className="text-muted-foreground">{row.time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm text-muted-foreground">{site.hoursNote}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium uppercase tracking-[0.15em] text-muted-foreground">Studio</h3>
            <div className="relative mt-5 overflow-hidden rounded-2xl border border-border bg-muted">
              <iframe
                title="Map to MJ Interiors in Akshayanagar, Bengaluru"
                src={`https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`}
                className="block aspect-[4/3] w-full md:aspect-[16/10]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <ExternalLink className="absolute bottom-4 left-4 bg-background/95 shadow-sm backdrop-blur-sm" href={site.mapsUrl}>
                Open in Google Maps
              </ExternalLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ExternalLink({
  href,
  children,
  className = '',
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex h-11 items-center gap-2 rounded-full border border-foreground/20 px-5 text-sm font-medium transition-colors hover:border-foreground hover:bg-foreground hover:text-background ${className}`}
    >
      {children}
      <ArrowUpRight className="size-4" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
