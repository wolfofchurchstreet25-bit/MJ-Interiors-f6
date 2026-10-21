import Image from 'next/image'
import { site } from '@/lib/site'
import { WhatsAppButton } from './whatsapp-button'

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-12 pb-16 md:px-8 md:pt-20 md:pb-24">
      <p className="mb-6 inline-flex rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
        Sample design, not yet published
      </p>
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
        Interior Design · Akshayanagar, Bengaluru
      </p>
      <h1 className="mt-4 font-serif text-5xl leading-[1.05] tracking-tight text-balance sm:text-6xl md:text-8xl">
        {site.name}
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty md:text-xl">
        {site.tagline}
      </p>
      <div className="mt-8">
        <WhatsAppButton size="sm" className="h-12 px-6 text-base" />
      </div>
      <div className="relative mt-12 aspect-[4/5] overflow-hidden rounded-lg sm:aspect-[16/10] md:mt-16">
        <Image
          src="/images/hero.png"
          alt="A calm living room with limewash walls, oak furniture and a linen sofa in soft morning light"
          fill
          priority
          sizes="(min-width: 1152px) 1088px, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  )
}
