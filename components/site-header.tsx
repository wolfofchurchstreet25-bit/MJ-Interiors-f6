import { site } from '@/lib/site'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#visit', label: 'Visit' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="font-serif text-xl tracking-tight">
          {site.name}
        </a>
        <nav aria-label="Main">
          <ul className="flex items-center gap-5 text-sm text-muted-foreground md:gap-8">
            {links.map((link) => (
              <li key={link.href} className={link.href === '#about' ? 'hidden sm:block' : undefined}>
                <a href={link.href} className="transition-colors hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
