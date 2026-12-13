import { MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { site } from '@/lib/site'

export function WhatsAppButton({
  size = 'lg',
  className,
  iconOnlyOnMobile = false,
}: {
  size?: 'sm' | 'lg'
  className?: string
  iconOnlyOnMobile?: boolean
}) {
  return (
    <a
      href={site.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex items-center justify-center gap-3 rounded-full bg-accent font-medium text-accent-foreground transition-colors hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent',
        size === 'lg' ? 'h-16 px-8 text-lg md:h-20 md:px-12 md:text-xl' : 'h-10 px-5 text-sm',
        className,
      )}
    >
      <MessageCircle className={cn(size === 'lg' ? 'size-6' : 'size-4', iconOnlyOnMobile && 'size-5 sm:size-4')} aria-hidden="true" />
      <span className={cn(iconOnlyOnMobile && 'sr-only sm:not-sr-only')}>Enquire on WhatsApp</span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
