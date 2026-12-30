import { cn } from '@/lib/utils'

type FinderProgressProps = {
  step: number
  total: number
}

export function FinderProgress({ step, total }: FinderProgressProps) {
  const done = step >= total
  return (
    <div>
      <div className="flex items-center justify-between text-[0.7rem] font-semibold tracking-[0.22em] text-ink-foreground/60 uppercase">
        <span>{done ? 'Sugestão pronta' : `Etapa ${step + 1} de ${total}`}</span>
        <span className="font-display text-base tracking-normal text-gold-bright normal-case" aria-hidden>
          {done ? total : step + 1}/{total}
        </span>
      </div>
      <div className="mt-3 flex gap-2" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={Math.min(step, total)} aria-label="Progresso do seletor">
        {Array.from({ length: total }, (_, index) => (
          <span key={index} className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/12">
            <span
              className={cn(
                'absolute inset-0 origin-left rounded-full bg-gold-fill transition-transform duration-700 ease-out',
                index <= step ? 'scale-x-100' : 'scale-x-0',
              )}
            />
          </span>
        ))}
      </div>
    </div>
  )
}
