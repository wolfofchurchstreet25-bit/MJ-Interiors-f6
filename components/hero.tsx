import Image from 'next/image'
import { site } from '@/lib/site'
import { WhatsAppButton } from './whatsapp-button'

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-12 pb-6 md:px-8 md:pt-20 md:pb-24">
      <h1 className="mt-0 font-serif text-5xl leading-[1.05] tracking-tight text-balance sm:text-6xl md:text-8xl">
        {site.name}
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty md:text-xl">
        {site.tagline}
      </p>
      <div className="mt-8">
        <WhatsAppButton size="sm" iconOnlyMobile className="md:h-12 md:px-6 md:text-base" />
      </div>
    </section>
  )
}
