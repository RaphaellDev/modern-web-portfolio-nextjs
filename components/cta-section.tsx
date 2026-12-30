import Image from 'next/image'
import { MessageCircle } from 'lucide-react'
import { BusinessInfo } from '@/components/business-info'
import { ButtonLink } from '@/components/button-link'
import { WhatsAppButtonLink } from '@/components/whatsapp-link'
import { Eyebrow } from '@/components/eyebrow'
import { Parallax } from '@/components/parallax'
import { Reveal } from '@/components/reveal'
import { PHOTOGRAPHS, QUOTE_STEPS } from '@/lib/site'
import { MESSAGES } from '@/lib/whatsapp'

export function CtaSection() {
  return (
    <section id="orcamento" aria-labelledby="orcamento-titulo" className="scroll-mt-20 px-5 py-14 md:py-20">
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative isolate overflow-hidden rounded-3xl bg-ink text-ink-foreground">
          <div className="absolute inset-0 -z-20">
            <Parallax distance={12}>
              <Image src={PHOTOGRAPHS.bodywork.src} alt="" fill sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover object-right" />
            </Parallax>
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/90 to-ink/50 md:bg-gradient-to-r md:from-ink md:via-ink/92 md:to-ink/30" />
          <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-bright/70 to-transparent" aria-hidden />

          <div className="px-6 py-14 sm:px-12 md:py-20">
            <div className="max-w-2xl">
              <Eyebrow className="text-gold-bright">Orçamento</Eyebrow>
              <h2 id="orcamento-titulo" className="mt-5 font-display text-4xl leading-[1.04] font-medium text-balance sm:text-5xl">
                Conte sobre o seu carro. Indicamos o cuidado certo.
              </h2>
            </div>

            <ol className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:max-w-3xl">
              {QUOTE_STEPS.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="font-display text-3xl leading-none text-gold-bright" aria-hidden>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-foreground/65">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:gap-10">
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <WhatsAppButtonLink size="lg" className="w-full sm:w-auto" message={MESSAGES.quote}>
                  <MessageCircle className="size-5" aria-hidden />
                  Solicitar orçamento
                </WhatsAppButtonLink>
                <ButtonLink size="lg" variant="light" className="w-full sm:w-auto" href="#seletor">
                  Usar o seletor
                </ButtonLink>
              </div>
              <div className="lg:max-w-xs">
                <BusinessInfo />
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
