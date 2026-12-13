import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { site } from '@/lib/site'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: `Privacy & Terms | ${site.name}`,
  description: `How ${site.name} handles your information and the terms for using this website.`,
}

const sections = [
  {
    heading: 'Privacy',
    items: [
      {
        title: 'What we collect',
        body: 'This website has no forms, accounts or sign-ups. We only receive the details you choose to send us on WhatsApp, such as your name, phone number and information about your project.',
      },
      {
        title: 'How we use it',
        body: 'We use the details you send on WhatsApp only to reply to your enquiry and to discuss your project. We do not sell, rent or share your information for marketing.',
      },
      {
        title: 'Third-party services',
        body: 'Links to WhatsApp and Google Maps open those services, which are governed by their own privacy policies. Our website host may keep standard technical logs (such as IP address and browser type) for security and performance.',
      },
      {
        title: 'Your choices',
        body: 'You can ask us at any time to delete our WhatsApp conversation with you or any project details you have shared. Just send us a message on WhatsApp.',
      },
    ],
  },
  {
    heading: 'Terms',
    items: [
      {
        title: 'Website content',
        body: 'The text and images on this website are for general information about our studio and services. Project photos are illustrative and may not represent finished client work.',
      },
      {
        title: 'Quotes and services',
        body: 'Nothing on this website is a binding offer. Scope, pricing and timelines are agreed with you in writing before any work begins.',
      },
      {
        title: 'Opening hours',
        body: 'Opening hours shown on this website are a guide and might differ. Please message us on WhatsApp before visiting.',
      },
      {
        title: 'Use of content',
        body: `Please do not copy or reuse images or text from this website without permission from ${site.name}.`,
      },
    ],
  },
]

export default function PrivacyPage() {
  return (
    <>
      <header className="border-b border-border/60">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5 md:px-8">
          <Link href="/" className="font-serif text-xl tracking-tight">
            {site.name}
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to home
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">Legal</p>
        <h1 className="mt-4 font-serif text-4xl tracking-tight md:text-6xl">Privacy & terms</h1>
        <p className="mt-5 leading-relaxed text-muted-foreground">
          {`A short, plain-language summary of how ${site.name} handles your information and the terms for using this website.`}
        </p>
        {sections.map((section) => (
          <section key={section.heading} aria-labelledby={`${section.heading}-heading`} className="mt-14">
            <h2 id={`${section.heading}-heading`} className="font-serif text-3xl tracking-tight">
              {section.heading}
            </h2>
            <dl className="mt-6 divide-y divide-border border-y border-border">
              {section.items.map((item) => (
                <div key={item.title} className="py-6">
                  <dt className="font-medium">{item.title}</dt>
                  <dd className="mt-2 leading-relaxed text-muted-foreground">{item.body}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        <p className="mt-14 text-sm text-muted-foreground">
          Questions?{' '}
          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Message us on WhatsApp
          </a>
          .
        </p>
      </main>
      <SiteFooter />
    </>
  )
}
