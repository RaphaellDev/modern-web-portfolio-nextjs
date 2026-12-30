import { Eyebrow } from '@/components/eyebrow'
import { Reveal } from '@/components/reveal'
import { DIFFERENTIALS } from '@/lib/site'

export function Differentials() {
  return (
    <section id="diferenciais" aria-labelledby="diferenciais-titulo" className="scroll-mt-20 bg-ink px-5 py-14 text-ink-foreground md:py-20">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <Eyebrow className="text-gold-bright">Diferenciais</Eyebrow>
          <h2 id="diferenciais-titulo" className="mt-5 font-display text-4xl leading-[1.05] font-medium text-balance sm:text-5xl">
            O brilho que você vê começa no <span className="gold-text italic">processo.</span>
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-pretty text-ink-foreground/70">
            Um bom acabamento não depende de produto milagroso. Depende de avaliação, método e cuidado com cada superfície.
          </p>
        </Reveal>

        <ul className="lg:col-span-7">
          {DIFFERENTIALS.map((item) => (
            <li key={item.title} className="border-t border-white/12 last:border-b">
              <Reveal>
                <div className="py-7">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-foreground/65">{item.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
