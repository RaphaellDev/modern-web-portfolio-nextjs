import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

type ButtonLinkProps = ComponentProps<'a'> & {
  variant?: 'gold' | 'outline' | 'light'
  size?: 'md' | 'lg'
}

export function ButtonLink({ variant = 'gold', size = 'md', className, ...props }: ButtonLinkProps) {
  return (
    <a
      className={cn(
        'group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-md text-sm font-semibold tracking-wide transition-all duration-200 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none',
        size === 'md' && 'min-h-12 px-6',
        size === 'lg' && 'min-h-14 px-8 text-[0.95rem]',
        variant === 'gold' &&
          'bg-gold-fill text-primary-foreground shadow-[0_8px_24px_-12px_oklch(0.79_0.115_85/0.65)] hover:-translate-y-0.5 hover:brightness-105',
        variant === 'outline' && 'border border-foreground/25 text-foreground hover:border-gold hover:text-gold',
        variant === 'light' &&
          'border border-white/30 bg-white/5 text-white hover:border-gold-bright hover:bg-white/10 hover:text-gold-bright',
        className,
      )}
      {...props}
    />
  )
}
