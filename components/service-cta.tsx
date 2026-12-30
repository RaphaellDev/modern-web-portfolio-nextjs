'use client'

import { ArrowUpRight } from 'lucide-react'
import { selectProblemInFinder } from '@/lib/finder-events'
import type { ProblemId } from '@/lib/site'
import { cn } from '@/lib/utils'

type ServiceCtaProps = {
  problemId: ProblemId
  label: string
  ink: boolean
}

export function ServiceCta({ problemId, label, ink }: ServiceCtaProps) {
  return (
    <button
      type="button"
      onClick={() => selectProblemInFinder(problemId)}
      className={cn(
        'relative mt-auto inline-flex min-h-12 w-full items-center justify-between gap-3 rounded-md border px-5 text-left text-sm font-semibold transition-all duration-300 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:outline-none sm:w-auto sm:justify-start',
        ink
          ? 'border-gold-bright/50 text-gold-bright hover:bg-gold-fill hover:text-primary-foreground focus-visible:ring-offset-ink'
          : 'border-gold/50 text-gold hover:bg-gold-fill hover:text-primary-foreground focus-visible:ring-offset-card',
      )}
    >
      {label}
      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
    </button>
  )
}
