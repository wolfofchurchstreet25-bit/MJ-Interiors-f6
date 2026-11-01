import { About } from '@/components/about'
import { Enquire } from '@/components/enquire'
import { Gallery } from '@/components/gallery'
import { DesignQuote } from '@/components/design-quote'
import { Hero } from '@/components/hero'
import { Services } from '@/components/services'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Visit } from '@/components/visit'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Gallery />
        <Services />
        <About />
        <Visit />
        <Enquire />
        <DesignQuote />
      </main>
      <SiteFooter />
    </>
  )
}
