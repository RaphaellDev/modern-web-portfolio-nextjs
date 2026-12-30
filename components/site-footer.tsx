import { BrandMark } from '@/components/brand-mark'
import { NAV_LINKS } from '@/lib/site'
import { BRAND } from '@/lib/config'

export function SiteFooter() {
  return (
    <footer className="bg-ink px-5 pt-12 pb-28 text-ink-foreground sm:pb-10">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12">
        <div className="md:col-span-6">
          <div className="flex items-center gap-3">
            <BrandMark className="border-gold-bright/60 text-gold-bright" />
            <p className="font-display text-2xl font-semibold">{BRAND.name}</p>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-foreground/60">
            Estética automotiva premium. Marca fictícia criada exclusivamente para demonstração.
          </p>
        </div>

        <nav aria-label="Rodapé" className="md:col-span-6">
          <p className="text-[0.7rem] font-semibold tracking-[0.28em] text-gold-bright uppercase">Navegação</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-ink-foreground/70">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-gold-bright">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {BRAND.isDemo && (
        <p className="mx-auto mt-10 max-w-6xl border-t border-white/10 pt-5 text-xs leading-relaxed text-ink-foreground/45">
          Projeto demonstrativo. Marca fictícia e fotografias ilustrativas.
        </p>
      )}
    </footer>
  )
}
