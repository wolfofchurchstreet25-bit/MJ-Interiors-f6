import { site } from '@/lib/site'
import { WhatsAppButton } from './whatsapp-button'

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[22rem] w-full flex-col justify-center overflow-hidden px-5 py-6 md:min-h-[42rem] md:px-8 md:py-20"
    >
      <div className="relative z-0 mx-auto w-full max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-accent sm:text-xs sm:tracking-[0.2em]">
            Interior Design · Akshayanagar, Bengaluru
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.05] tracking-tight text-balance sm:mt-4 sm:text-6xl md:text-8xl">
            {site.name}
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
            {site.tagline}
          </p>
          <div className="mt-4 md:mt-8">
            <WhatsAppButton size="sm" iconOnlyOnMobile className="size-12 px-0 sm:h-12 sm:w-auto sm:px-6 sm:text-base" />
          </div>
        </div>
      </div>
    </section>
  )
}
