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
            <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-muted">
              <iframe
                title="MJ Interiors on Google Maps"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`}
                className="aspect-[16/9] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="mt-3">
              <ExternalLink href={site.mapsUrl}>Open in Google Maps</ExternalLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-10 items-center gap-2 rounded-full border border-foreground/20 px-4 text-sm font-medium transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
    >
      {children}
      <ArrowUpRight className="size-4" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
