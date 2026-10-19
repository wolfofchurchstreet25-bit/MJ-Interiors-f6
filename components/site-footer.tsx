import { site } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between md:px-8">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <ul className="flex gap-6">
          <li>
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
              Instagram
            </a>
          </li>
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
        </ul>
      </div>
    </footer>
  )
}
