import { WhatsAppButton } from './whatsapp-button'

export function Enquire() {
  return (
    <section aria-labelledby="enquire-heading" className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-5 py-14 text-center md:px-8 md:py-28">
        <h2 id="enquire-heading" className="font-serif text-3xl tracking-tight text-balance md:text-6xl">
          Have a space in mind?
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-primary-foreground/70 text-pretty md:mt-4 md:text-base">
          Send us a message with a few photos and a little about your project.
        </p>
        <WhatsAppButton className="mt-10 w-full sm:w-auto" />
      </div>
    </section>
  )
}
