import { MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { site } from '@/lib/site'

export function WhatsAppButton({
  size = 'lg',
  className,
  iconOnlyMobile = false,
}: {
  size?: 'sm' | 'lg'
  className?: string
  iconOnlyMobile?: boolean
}) {
  return (
    <a
      href={site.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex items-center justify-center gap-3 rounded-full bg-accent font-medium text-accent-foreground transition-colors hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent',
        size === 'lg'
          ? iconOnlyMobile
            ? 'size-16 p-0 md:h-20 md:w-auto md:px-12 md:text-xl'
            : 'h-16 px-8 text-lg md:h-20 md:px-12 md:text-xl'
          : iconOnlyMobile
            ? 'size-12 p-0 md:h-12 md:w-auto md:px-6 md:text-base'
            : 'h-10 px-5 text-sm',
        className,
      )}
    >
      <MessageCircle className={size === 'lg' ? 'size-6' : 'size-4'} aria-hidden="true" />
      <span className={iconOnlyMobile ? 'sr-only md:not-sr-only' : undefined}>Enquire on WhatsApp</span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
