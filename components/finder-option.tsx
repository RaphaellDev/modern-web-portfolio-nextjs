import { Check, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

type FinderOptionProps = {
  label: string
  hint?: string
  icon: LucideIcon
  selected: boolean
  onSelect: () => void
}

export function FinderOption({ label, hint, icon: Icon, selected, onSelect }: FinderOptionProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        'group flex min-h-16 w-full items-center gap-4 rounded-xl border p-3 pr-4 text-left transition-all duration-300 focus-visible:ring-2 focus-visible:ring-gold-bright focus-visible:ring-offset-2 focus-visible:ring-offset-ink focus-visible:outline-none active:scale-[0.99]',
        selected
          ? 'border-gold-bright bg-gold-fill/15'
          : 'border-white/12 bg-white/[0.03] hover:border-gold-bright/60 hover:bg-white/[0.07]',
      )}
    >
      <span
        className={cn(
          'flex size-11 shrink-0 items-center justify-center rounded-lg border transition-colors duration-300',
          selected
            ? 'border-transparent bg-gold-fill text-primary-foreground'
            : 'border-white/15 text-gold-bright group-hover:border-gold-bright/60',
        )}
      >
        <Icon className="size-5" aria-hidden />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-[0.95rem] leading-snug font-semibold">{label}</span>
        {hint && <span className="mt-0.5 text-xs text-ink-foreground/55">{hint}</span>}
      </span>
      <span
        className={cn(
          'flex size-6 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
          selected ? 'scale-100 border-gold-bright bg-gold-fill text-primary-foreground' : 'scale-90 border-white/20 text-transparent',
        )}
        aria-hidden
      >
        <Check className="size-3.5" />
      </span>
    </button>
  )
}
