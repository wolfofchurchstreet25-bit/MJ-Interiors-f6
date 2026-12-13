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
          <p className="mb-4 inline-flex rounded-full border border-border bg-background/75 px-3 py-1 text-[11px] text-muted-foreground backdrop-blur-sm md:mb-6 md:text-xs">
            Sample design, not yet published
          </p>
          <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-accent sm:text-xs sm:tracking-[0.2em]">
            Interior Design · Akshayanagar, Bengaluru
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.05] tracking-tight text-balance sm:mt-4 sm:text-6xl md:text-8xl">
            {site.name}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-foreground/85 text-pretty md:mt-5 md:text-xl">
            {site.tagline}
          </p>
          <div className="mt-6 md:mt-8">
            <WhatsAppButton size="sm" iconOnlyOnMobile className="size-12 px-0 sm:h-12 sm:w-auto sm:px-6 sm:text-base" />
          </div>
        </div>
      </div>
    </section>
  )
}
