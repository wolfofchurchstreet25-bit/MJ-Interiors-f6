import { site } from '@/lib/site'
import { HeroSlideshow } from './hero-slideshow'
import { WhatsAppButton } from './whatsapp-button'

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[34rem] w-full flex-col justify-center overflow-hidden px-5 py-16 md:min-h-[42rem] md:px-8 md:py-20"
    >
      <HeroSlideshow images={site.projects.slice(1, 2)} />
      <div className="relative z-0 mx-auto w-full max-w-6xl">
        <div className="max-w-2xl">
          <p className="mb-6 inline-flex rounded-full border border-border bg-background/75 px-3 py-1 text-xs text-muted-foreground backdrop-blur-sm">
            Sample design, not yet published
          </p>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Interior Design · Akshayanagar, Bengaluru
          </p>
          <h1 className="mt-4 font-serif text-5xl leading-[1.05] tracking-tight text-balance sm:text-6xl md:text-8xl">
            {site.name}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground/85 text-pretty md:text-xl">
            {site.tagline}
          </p>
          <div className="mt-8">
            <WhatsAppButton size="sm" iconOnlyOnMobile className="size-12 px-0 sm:h-12 sm:w-auto sm:px-6 sm:text-base" />
          </div>
        </div>
      </div>
    </section>
  )
}
