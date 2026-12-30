import { Reveal } from '@/components/reveal'
import { Eyebrow } from '@/components/eyebrow'
import { ServiceFinder } from '@/components/service-finder'

export function FinderSection() {
  return (
    <section id="seletor" aria-labelledby="seletor-titulo" className="scroll-mt-20 px-5 py-14 md:py-20">
      <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:col-span-5">
          <Eyebrow>Comece por aqui</Eyebrow>
          <h2 id="seletor-titulo" className="mt-4 font-display text-5xl leading-[0.98] font-medium text-balance sm:text-6xl">
            Qual cuidado seu carro <span className="gold-text italic">precisa?</span>
          </h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-pretty text-muted-foreground">
            Responda a algumas perguntas e descubra por onde começar.
          </p>
          <ul className="mt-8 flex flex-col gap-3 text-sm text-foreground/80">
            {['Três perguntas rápidas', 'Sem cadastro', 'Mensagem pronta para o WhatsApp'].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="h-px w-6 bg-gold" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={120}>
          <ServiceFinder />
        </Reveal>
      </div>
    </section>
  )
}
