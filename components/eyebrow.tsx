import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('flex items-center gap-3 text-[0.7rem] font-semibold tracking-[0.28em] text-gold uppercase', className)}>
      <span className="h-px w-8 bg-current" aria-hidden />
      {children}
    </p>
  )
}
