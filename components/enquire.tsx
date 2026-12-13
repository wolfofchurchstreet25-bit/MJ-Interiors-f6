import { WhatsAppButton } from './whatsapp-button'

export function Enquire() {
  return (
    <section aria-labelledby="enquire-heading" className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-5 py-20 text-center md:px-8 md:py-28">
        <h2 id="enquire-heading" className="font-serif text-4xl tracking-tight text-balance md:text-6xl">
          Have a space in mind?
        </h2>
        <p className="mt-4 max-w-md leading-relaxed text-primary-foreground/70 text-pretty">
          Send us a message with a few photos and a little about your project. We usually reply within one working
          day.
        </p>
        <WhatsAppButton className="mt-10 w-full sm:w-auto" />
      </div>
    </section>
  )
}
