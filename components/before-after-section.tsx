import { ArrowUpRight } from 'lucide-react'
import { BeforeAfter } from '@/components/before-after'
import { ButtonLink } from '@/components/button-link'
import { Eyebrow } from '@/components/eyebrow'
import { Reveal } from '@/components/reveal'

export function BeforeAfterSection() {
  return (
    <section id="antes-depois" aria-labelledby="antes-depois-titulo" className="scroll-mt-20 bg-muted px-5 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Eyebrow>Comparador ilustrativo</Eyebrow>
            <h2 id="antes-depois-titulo" className="mt-4 font-display text-4xl leading-[1.05] font-medium text-balance sm:text-5xl">
              Veja o que o cuidado certo muda na superfície.
            </h2>
          </div>
          <ButtonLink variant="outline" href="#seletor">
            Descobrir o que meu carro precisa
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </ButtonLink>
        </Reveal>

        <Reveal className="mt-8" delay={100}>
          <BeforeAfter />
        </Reveal>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Comparação ilustrativa com edição digital. Não representa um resultado real de serviço.
        </p>
      </div>
    </section>
  )
}
