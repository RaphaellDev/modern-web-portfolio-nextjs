import { CalendarCheck, Eye, Wrench } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { TRUST_POINTS } from '@/lib/site'

const ICONS = [CalendarCheck, Wrench, Eye]

export function TrustStrip() {
  return (
    <section aria-label="Resumo dos diferenciais" className="relative z-10 -mt-12 px-5">
      <Reveal className="mx-auto max-w-6xl">
        <ul className="grid divide-y divide-border overflow-hidden rounded-xl border border-border bg-card shadow-[0_24px_60px_-30px_oklch(0_0_0/0.45)] md:grid-cols-3 md:divide-x md:divide-y-0">
          {TRUST_POINTS.map((point, index) => {
            const Icon = ICONS[index]
            return (
              <li key={point.title} className="flex items-start gap-4 p-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-md border border-gold/40 text-gold">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <h2 className="text-sm font-semibold">{point.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{point.text}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </Reveal>
    </section>
  )
}
