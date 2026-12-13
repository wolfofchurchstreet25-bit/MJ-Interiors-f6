import { site } from '@/lib/site'
import { HeroSlideshow } from './hero-slideshow'
import { WhatsAppButton } from './whatsapp-button'

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate mx-auto flex min-h-[34rem] max-w-6xl flex-col justify-center overflow-hidden rounded-3xl px-6 py-16 md:min-h-[42rem] md:px-12 lg:px-16"
    >
      <HeroSlideshow images={site.projects} />
      <div className="relative z-0 max-w-3xl rounded-2xl border border-background/20 bg-foreground/15 p-5 text-background shadow-xl backdrop-blur-[2px] sm:p-8 md:p-10">
        <p className="mb-6 inline-flex rounded-full border border-background/50 bg-foreground/20 px-3 py-1 text-xs text-background">
          Sample design, not yet published
        </p>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-background/90">
          Interior Design · Akshayanagar, Bengaluru
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.05] tracking-tight text-balance sm:text-6xl md:text-8xl">
          {site.name}
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-background/90 text-pretty md:text-xl">
          {site.tagline}
        </p>
        <div className="mt-8">
          <WhatsAppButton size="sm" className="h-12 px-6 text-base" />
        </div>
      </div>
    </section>
  )
}
