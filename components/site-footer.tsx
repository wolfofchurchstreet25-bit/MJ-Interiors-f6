import Link from 'next/link'
import { site } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between md:px-8">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
              Google Maps
            </a>
          </li>
          <li>
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
              WhatsApp
            </a>
          </li>
          <li>
            <Link href="/privacy" className="hover:text-foreground">
              Privacy & terms
            </Link>
          </li>
        </ul>
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-8 text-xs text-muted-foreground md:px-8">
        We only use the details you send on WhatsApp to reply to your enquiry.
      </p>
    </footer>
  )
}
