import { Clock, MapPin, Phone, Star } from 'lucide-react'
import { BUSINESS, IS_DEMO_CONTACT } from '@/lib/config'

export function BusinessInfo() {
  const items = [
    { icon: Phone, label: 'Telefone', value: BUSINESS.phone },
    { icon: MapPin, label: 'Endereço', value: BUSINESS.address },
    { icon: Clock, label: 'Horários', value: BUSINESS.hours },
  ].filter((item): item is { icon: typeof Phone; label: string; value: string } => Boolean(item.value))

  if (items.length === 0 && !BUSINESS.reviewsUrl) {
    return (
      <p className="rounded-lg border border-white/12 bg-white/5 p-4 text-sm leading-relaxed text-ink-foreground/65">
        {IS_DEMO_CONTACT
          ? 'Esta é uma página de demonstração. Telefone, endereço, horários e avaliações não são exibidos porque a empresa não existe.'
          : 'Dados de contato adicionais ainda não foram configurados.'}
      </p>
    )
  }

  return (
    <ul className="grid gap-3 text-sm text-ink-foreground/80">
      {items.map(({ icon: Icon, label, value }) => (
        <li key={label} className="flex items-start gap-3">
          <Icon className="mt-0.5 size-4 shrink-0 text-gold-bright" aria-hidden />
          <span>
            <span className="sr-only">{label}: </span>
            {value}
          </span>
        </li>
      ))}
      {BUSINESS.reviewsUrl && (
        <li className="flex items-start gap-3">
          <Star className="mt-0.5 size-4 shrink-0 text-gold-bright" aria-hidden />
          <a href={BUSINESS.reviewsUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
            Ver avaliações
          </a>
        </li>
      )}
    </ul>
  )
}
